/* Base partagée Music Fever.
   Laisser vide = mode démo (données dans le navigateur).
   Pour brancher Supabase : coller l'URL du projet et la clé « anon public » (Settings > API).
   La clé anon peut être publique : les règles de supabase.sql n'autorisent qu'à DÉPOSER une commande sans connexion. */
window.MF_CONFIG = { supabaseUrl: "", supabaseAnonKey: "" };
/* Numéro WhatsApp affiché aux clients (factice pour la démo). */
window.MF_PUBLIC = { wa: "2250000000000" };
