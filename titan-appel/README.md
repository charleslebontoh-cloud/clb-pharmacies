# TITAN t'appelle · serveur de notifications de CLB Voix (version 1.0.0)

Petit serveur Cloudflare Workers (offre gratuite) qui fait sonner CLB Voix par une notification « 📞 TITAN t'appelle ». En touchant la notification, CLB Voix s'ouvre et Djo dit pourquoi il appelle. Aucun coût de téléphone : la conversation passe par internet et utilise les minutes de l'offre ElevenLabs.

- `worker.js` : le serveur. Il crée lui-même ses clés de notification au premier usage et les garde dans la base KV. Aucune clé à copier.
- Adresses : `GET /cle`, `POST /abonner`, `POST /appeler`, `POST /programmer`, `POST /liste`, `POST /annuler` (toutes les POST demandent le code d'accès).
- Les appels programmés sont vérifiés chaque minute par le déclencheur Cron.

## Mise en place (une seule fois, sur dash.cloudflare.com)
1. Workers & Pages › Create › Worker « Hello World », nom `titan-appel`, Deploy.
2. Edit code : remplacer tout le code par le contenu de `worker.js`, puis Deploy.
3. Workers KV › Create instance, nom `TITAN`.
4. Le Worker › Bindings › Add binding › KV namespace, Variable name `TITAN`, choisir la base `TITAN`.
5. Le Worker › Settings › Variables and Secrets › Add, type Secret, nom `CODE`, valeur : un code d'accès choisi par Charles. Deploy.
6. Le Worker › Settings › Triggers › Cron Triggers : ajouter `* * * * *`.
7. Copier l'adresse du Worker (`https://titan-appel.xxxx.workers.dev`) et la coller dans CLB Voix, onglet Djo, carte « TITAN t'appelle », avec le code.

Sur iPhone, les notifications ne marchent que si CLB Voix est ouverte depuis son icône sur l'écran d'accueil (iOS 16.4 ou plus récent).
