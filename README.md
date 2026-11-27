# Institut Sheikh Demba Wagué – Application de gestion

Application web (un seul fichier HTML) pour la gestion de l'Institut Sheikh Demba Wagué pour les Études Islamiques, Barouéli – Mali.

Fonctionnalités : élèves, guardians et paiements, présences, distribution des classes, emploi du temps, calendrier et affiches, dépenses et factures.

## Installation sur le téléphone ou l'ordinateur

- Ouvrir le lien de l'application dans Chrome (Android) ou Safari (iPhone).
- Ajouter à l'écran d'accueil : menu ⋮ puis « Installer l'application » (Android), ou bouton Partager puis « Sur l'écran d'accueil » (iPhone).

## Fonctionnement hors connexion

- L'application s'ouvre sans internet une fois qu'elle a été ouverte au moins une fois avec connexion.
- Les données sont conservées sur l'appareil (cache Firestore) et envoyées automatiquement dès que la connexion revient.
- La première connexion (e-mail et mot de passe) exige internet.

## Configuration Firebase

- Authentication : créer le compte administrateur, et ajouter le domaine `<utilisateur>.github.io` dans « Authorized domains ».
- Firestore : coller le contenu de `firestore.rules` dans l'onglet « Rules ».
