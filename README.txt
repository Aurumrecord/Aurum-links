# AURUM LINKS

Mini-page Smart Link gratuite et réutilisable pour Aurum Records.

## Fichiers
- `index.html` : la page publique. Ne la modifie pas pour les sorties ordinaires.
- `data.js` : les informations de la sortie et les liens.
- `cover.jpg` : la pochette carrée de la sortie.

## Mettre en ligne avec GitHub Pages
1. Sur GitHub, crée un dépôt public nommé `aurum-links`.
2. Téléverse `index.html`, `data.js` et ta pochette `cover.jpg` à la racine du dépôt.
3. Dans le dépôt, ouvre **Settings → Pages**.
4. Dans **Build and deployment**, choisis **Deploy from a branch**.
5. Choisis la branche **main** et le dossier **/(root)**, puis **Save**.
6. Attends la publication. L'adresse sera normalement `https://TON-NOM.github.io/aurum-links/`.

## Modifier à chaque nouvelle sortie
Dans GitHub, ouvre `data.js`, appuie sur le crayon **Edit**, puis remplace :
- `title` par le nouveau titre ;
- `artist` par le nom de l'artiste ;
- `cover` par le nom du nouveau fichier image ;
- les URL des plateformes par les liens directs du morceau.

Pour remplacer la pochette, téléverse la nouvelle image dans le dépôt et nomme-la `cover.jpg` (remplace l'ancienne). Laisse les liens indisponibles sous forme de chaîne vide `""`.
Puis fais **Commit changes**. L'adresse publique ne change pas.

Important : utilise des liens directs vers le morceau, pas le profil général de l'artiste.
