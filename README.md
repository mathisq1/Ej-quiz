# EJ Quiz

Quiz live pour l'EJ Community Meeting #11 (EJ Loop Kit), hébergé sur Vercel.

- `/` : page participant (téléphone ou PC), ouverte via le QR code.
- `/screen.html#key=CLÉ` : écran animateur à projeter (QR code, question, réponses en direct).
  Sans la clé, l'écran s'affiche en lecture seule.
- `/test.html` : test réseau (Vercel, WebSocket, services externes).

## Modifier les questions
Éditer `questions.js`, puis pousser sur `main` : Vercel redéploie automatiquement.

## Commandes de l'écran
Flèches ← → (ou boutons) pour changer de question, F plein écran, H masquer les commandes,
« Exporter » pour un CSV des réponses, « Réinitialiser » pour tout effacer.

## Technique
Fichiers statiques + fonctions `api/` (Node) ; stockage Upstash Redis (variables `KV_REST_API_*`),
clé animateur dans la variable `ADMIN_KEY`. Polices, images et générateur de QR code hébergés
sur le site lui-même pour passer les filtres réseau.
