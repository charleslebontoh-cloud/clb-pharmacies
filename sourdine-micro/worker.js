// Sourdine Micro · moteur local (aucun son ne quitte l'appareil)
// Empreinte vocale : WavLM base plus SV. Transcription : Whisper (français).
import { env, pipeline, AutoProcessor, WavLMForXVector } from "https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2/dist/transformers.min.js";

env.allowLocalModels = false;
env.useBrowserCache = true;

const SV = "Xenova/wavlm-base-plus-sv";
const ASR = { rapide: "onnx-community/whisper-base", precise: "onnx-community/whisper-small" };
let svProc = null, svModel = null, asr = null, asrName = "";

// Phrases que Whisper invente sur du bruit ou du silence
const FANTOMES = /^(sous-titr|merci d'avoir regard|abonnez-vous|amara\.org|transcription|musique|\[|\(|♪)/i;

const post = (o) => self.postMessage(o);
const progress = (what) => (p) => {
  if (p && p.status === "progress" && p.file) post({ type: "progress", what, file: p.file, loaded: p.loaded || 0, total: p.total || 0 });
};

async function load(quality) {
  const name = ASR[quality] || ASR.rapide;
  if (!svModel) {
    svProc = await AutoProcessor.from_pretrained(SV, { progress_callback: progress("voix") });
    svModel = await WavLMForXVector.from_pretrained(SV, { dtype: "q8", device: "wasm", progress_callback: progress("voix") });
  }
  if (!asr || asrName !== name) {
    if (asr && asr.dispose) { try { await asr.dispose(); } catch (e) {} }
    asr = await pipeline("automatic-speech-recognition", name, {
      dtype: { encoder_model: "q8", decoder_model_merged: "q8" },
      device: "wasm",
      progress_callback: progress("texte"),
    });
    asrName = name;
  }
  post({ type: "ready", quality: quality in ASR ? quality : "rapide" });
}

async function embed(audio) {
  const inputs = await svProc(audio);
  const { embeddings } = await svModel(inputs);
  const v = Array.from(embeddings.data);
  let n = 0; for (const x of v) n += x * x; n = Math.sqrt(n) || 1;
  return v.map((x) => x / n);
}

async function transcribe(audio) {
  const out = await asr(audio, { language: "french", task: "transcribe", chunk_length_s: 30 });
  let t = String((out && out.text) || "").replace(/\s+/g, " ").trim();
  if (!/[a-zà-ÿ0-9]/i.test(t) || FANTOMES.test(t)) t = "";
  return t;
}

self.onmessage = async (e) => {
  const m = e.data || {};
  try {
    if (m.type === "load") await load(m.quality);
    else if (m.type === "embed") post({ type: "embedded", id: m.id, embedding: await embed(m.audio) });
    else if (m.type === "segment") {
      const text = await transcribe(m.audio);
      const embedding = text && m.audio.length >= 16000 * 0.9 ? await embed(m.audio) : null;
      post({ type: "segmented", id: m.id, text, embedding });
    }
  } catch (err) {
    post({ type: "error", id: m.id, what: m.type, message: String((err && err.message) || err) });
  }
};
