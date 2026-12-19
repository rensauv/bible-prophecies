# Bible multilingue — version 1.5

## Essayer sur le PC
Extrayez le ZIP, puis ouvrez Ouvrir-le-lecteur.cmd. Python 3 est utilisé pour servir le lecteur depuis le PC. Le navigateur s'ouvre à http://127.0.0.1:8772/bible-app/index.html. Les traductions sont séparées et la première ouverture charge uniquement le catalogue, puis la traduction que vous choisissez. Gardez la fenêtre du lanceur ouverte pendant le test. Pour réinitialiser le choix, utilisez un profil de navigateur différent ou effacez les données de ce site local.

## Publier les fichiers sur 144000.ca
Copiez le dossier **bible-app** qui se trouve sous **hosting** directement à la racine du site (le dossier doit être accessible à l'adresse https://144000.ca/bible-app/). Il contient le catalogue, les trois fichiers JSON indépendants et une page de lecteur Web pour la prévisualisation. Ne changez pas les noms des fichiers. Vérifiez que https://144000.ca/bible-app/catalogue.json répond et que les trois fichiers JSON sont accessibles sans connexion. La version Android 1.5 télécharge à cette adresse en HTTPS.

## Traductions initiales
- Louis Segond 1910 (FR), le même texte que la version Android 1.4, source BibleCorps/UBS. https://ebible.org/details.php?id=fraLSG
- Reina-Valera 1909 (ES), données Scrollmapper. https://ebible.org/find/details.php?id=spaRV1909
- World English Bible (EN), texte OSIS du dépôt local bible-prophecies, converti en JSON. https://ebible.org/eng-web/webfaq.htm

Le fichier catalogue.json contient l'identifiant stable, la langue, le nom affiché, le fichier JSON, sa taille en octets et le lien de source. Un ajout au catalogue nécessite un fichier de données valide et des droits de redistribution vérifiés. Chaque traduction possède son historique, ses signets et sa position. Les anciennes données de Louis Segond sont réutilisées après le téléchargement de cette même édition. Les dates des anciennes entrées non datées restent inconnues. Les menus sont traduits en français, espagnol et anglais.

La version Android 1.5 nécessite Internet uniquement pour récupérer la liste et les traductions. Les données de lecture restent sur le téléphone. Le site peut enregistrer des journaux techniques de téléchargement (par exemple l'adresse IP), selon l'hébergement. Il faut en tenir compte dans la politique de confidentialité et les déclarations Google Play avant une diffusion publique.
