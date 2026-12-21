---
icon: info
order: 5
tab: Vue d'ensemble
parallel:
  - api
---

# Notes en ligne

`DocHint` replie les remarques complémentaires dans un badge en ligne compact qui s'ouvre au survol ou au clic : une info-bulle `m3e-rich-tooltip` sur ordinateur et un tiroir modal en bas d'écran sur mobile (`<= 640px`). Les propriétés, emplacements, classes CSS, propriétés personnalisées et exports figurent dans l'onglet API.

## Types

Quatre types intégrés associent une icône sémantique, une palette et un libellé localisé par défaut :

- Détail : <DocHint kind="detail" text="Lit par défaut `docs.toml` à la racine de l'instance." />
- Astuce : <DocHint kind="tip" label="Raccourci" text="Appuyez sur `Esc` ou cliquez en dehors pour fermer." />
- Règle : <DocHint kind="rule" title="Priorité des libellés" text="Un `label` explicite remplace le libellé par défaut du type." />
- Limite : <DocHint kind="limit" text="Dans une cellule de tableau, utilisez la forme auto-fermante sans barre verticale non échappée." />

```html
<DocHint kind="detail" text="Lit par défaut `docs.toml` à la racine de l'instance." />
<DocHint kind="tip" label="Raccourci" text="Appuyez sur `Esc` ou cliquez en dehors pour fermer." />
<DocHint kind="rule" title="Priorité des libellés" text="Un `label` explicite remplace le libellé par défaut du type." />
<DocHint kind="limit" text="Dans une cellule de tableau, utilisez la forme auto-fermante sans barre verticale non échappée." />
```

## Mise en forme et emplacement

La propriété `text` prend en charge le code en ligne, les liens Markdown et plusieurs paragraphes sans interpréter le HTML brut :

- Entourez le code en ligne d'accents graves (par exemple `` `~help` ``).
- Écrivez les liens sous la forme `[libellé](url)`. Les liens `.md` relatifs sont normalisés en routes du site (y compris `index.md`) ; les liens externes `http://`, `https://`, `mailto:` et relatifs au protocole s'ouvrent dans un nouvel onglet avec `rel="noreferrer noopener"`. Les schémas non sûrs sont affichés en texte brut.
- Séparez les paragraphes par un vrai saut de ligne ou un `\n` littéral (un `\n` dans du code en ligne est conservé).
- L'emplacement par défaut permet d'ajouter des éléments en ligne ou des composants après `text`.

## Interaction, placement et mouvement

- Sur ordinateur, le badge n'affiche d'abord que son icône, puis déploie son libellé au survol ou au focus. Près du bord d'un conteneur, il se déploie vers l'intérieur pour éviter de repousser le texte à la ligne suivante.
- Le survol ouvre l'info-bulle après un court délai ; le clic la fige ouverte. Cliquer en dehors, appuyer sur `Esc` ou suivre un lien interne la ferme. Une seule note reste ouverte à la fois.
- Sur mobile (`<= 640px`), un appui ouvre un tiroir modal en bas d'écran que l'on ferme en touchant l'arrière-plan ou en glissant vers le bas.
- Les styles de l'info-bulle réinitialisent `white-space`, `text-align` et la typographie héritée afin que le texte se renvoie correctement même dans un en-tête de tableau `<th>`.
- Les transitions sont désactivées lorsque `prefers-reduced-motion: reduce` ou `html[data-akari-gpu-tier="bad"]` est actif.
