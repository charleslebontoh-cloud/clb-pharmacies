/* Base partagée Music Fever.
   Laisser vide = mode démo (données dans le navigateur).
   Pour brancher Supabase : coller l'URL du projet et la clé publique « publishable » (sb_publishable_…) ou l'ancienne clé anon, dans Settings > API Keys. Jamais la clé secrète.
   La clé publique peut être visible : les règles de supabase.sql n'autorisent qu'à DÉPOSER une commande sans connexion. */
window.MF_CONFIG = { supabaseUrl: "", supabaseAnonKey: "" };
/* Numéro WhatsApp affiché aux clients (factice pour la démo). */
window.MF_PUBLIC = { wa: "2250000000000" };
