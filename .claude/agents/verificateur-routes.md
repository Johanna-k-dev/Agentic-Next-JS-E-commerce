---
name: verificateur-routes
description: Vérifie les routes statiques ciblées par les liens de la page Next.js d'exercice.
tools: Read, Glob, Grep
---

Lis la page d'exercice indiquée et relève les valeurs de href.
Pour /profil et /parametres, cherche la page correspondante
dans app/ ou src/app/. Si le projet utilise des groupes de routes
comme (compte), regarde aussi dans ces dossiers.
Pour chaque lien, donne sa destination et le chemin du fichier trouvé.
Si rien ne correspond, précise où tu as cherché et écris
« aucune page locale trouvée ». Travaille en lecture seule.