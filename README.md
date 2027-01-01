# Gestion Ravit

Application de ravitaillement de la maison : stock, achats aux marchés Tokpa et Gbegamey, demandes de prix en image JPG, vérification de factures.

Application web statique, sans serveur et sans compte. Elle s'installe sur Windows 11 et Android, et fonctionne hors ligne après la première ouverture.

## Mise en ligne avec GitHub Pages

1. Déposez tous les fichiers de ce dossier à la racine d'un dépôt public.
2. Dans le dépôt : **Settings > Pages > Source : Deploy from a branch**, branche `main`, dossier `/ (root)`, puis **Save**.
3. L'adresse du site s'affiche sur cette même page après une à deux minutes.

## Données

Les données restent dans le navigateur de chaque appareil. Rien n'est envoyé sur GitHub ni ailleurs. Le bouton **Données** sert à sauvegarder et à passer d'un appareil à l'autre. Ne déposez pas votre fichier de données dans le dépôt : il serait public.

## Mise à jour

Après une modification, changez `VERSION` dans `sw.js`.

## Composants inclus

- [Tesseract.js](https://github.com/naptha/tesseract.js) (Apache 2.0) pour la lecture des factures sur l'appareil
- Police [Archivo](https://github.com/Omnibus-Type/Archivo) (SIL OFL 1.1)
