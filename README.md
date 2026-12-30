# Le livre de souvenirs de Leanna

Un scrapbook interactif pour son anniversaire, le 17 janvier.

En ligne : https://leanna-memory-book.vercel.app (QR code dans `qr-code/`)

## Lancer le site

```powershell
npm install
```
```powershell
npm run dev
```

Puis ouvrir http://localhost:3000.

## Tout modifier au même endroit

Tous les textes, photos, vidéos et musiques sont dans **`config/birthday.ts`**.

| Je veux changer… | Où |
| --- | --- |
| Son prénom, mon prénom | `herName`, `myName` en haut du fichier |
| La date | `dateLabel` |
| Les messages d'anniversaire | `celebration` |
| Les photos et leurs légendes | `memories.photos` |
| Les vidéos | `memories.clips` |
| Les blagues | `funny.jokes` |
| La pile de photos « Exhibit » | `funny.evidence` |
| La lettre | `letter` |
| Les vœux et les fleurs | `wishes` |
| Le cadeau et le message de fin | `finale` |
| La musique | `music` |

### Passer un mot au marqueur

Dans un titre ou un message d'anniversaire, entourer les mots d'étoiles : `"Our *Memory Wall*"`.

### Remplacer une photo

1. Mettre l'image dans `public/photos/`.
2. Dans la config, écrire `src: "/photos/mon-image.jpg"`.
3. Si le visage est mal cadré, ajuster `focus` : `"50% 20%"` montre plutôt le haut, `"50% 80%"` le bas.

`src: ""` affiche un cadre vide dessiné à la place de la photo.

### Remplacer la musique

Mettre un MP3 dans `public/music/`, puis changer `src` et `title` dans `music`.
Les deux morceaux fournis sont des boîtes à musique créées pour ce site.
`music: []` enlève complètement le lecteur.

## Mettre en ligne avec Vercel

```powershell
vercel login
```
```powershell
vercel --prod
```

Accepter les réponses proposées : Vercel reconnaît Next.js tout seul.

Toute personne qui a le lien peut voir le site. Il demande aux moteurs de recherche de ne pas l'indexer.
Le dossier `images/` (les originaux) n'est pas envoyé en ligne.

## D'où viennent les effets

| Effet | Source |
| --- | --- |
| Marqueur dessiné sur les mots, confettis et cœurs | Magic UI (adapté), avec `rough-notation` et `canvas-confetti` |
| Polaroids qui s'inclinent sous la souris, lettre qui s'écrit mot à mot | Aceternity UI (adapté) |
| Pile de photos à faire glisser | Idée de « Draggable Photo Stack » sur 21st.dev, code écrit pour ce site |
| Pages qui se tournent, apparitions | Motion |
| Cadeau et papillons | LottieFiles, Lottie Simple License, recolorés, lus par `lottie-web` : [cadeau](https://lottiefiles.com/free-animation/gift-box-yTuahLpi8q), [papillon](https://lottiefiles.com/free-animation/butterfly-lottie-animation-b6IeEGLFLF) |

## Organisation

```
app/                  page, polices, styles
config/birthday.ts    tout le contenu
components/book/      ouverture, pages qui se tournent, menu, musique
components/sections/  les 8 pages du livre
components/ui/        polaroid, visionneuse, gâteau, confettis, dessins
public/               photos, vidéos, musiques
```
