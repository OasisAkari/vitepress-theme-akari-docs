---
tab: API
---

# Notes en ligne : API

`DocHint` est un composant du thème bâti sur `m3e-rich-tooltip` et `m3e-icon`. Il lit les jetons `--md-sys-color-*`, `--md-sys-shape-*` et `--md-sys-motion-*` pour suivre le thème, le contraste et le mouvement actifs.

## DocHint

| Propriété | Type | Défaut | Description |
| --- | --- | --- | --- |
| `label` | `string` | `""` | Texte affiché sur le badge déployé ; utilise sinon le libellé localisé de `kind` |
| `title` | `string` | `""` | Sous-titre optionnel de l'info-bulle et titre du tiroir mobile (repli sur `label` sur mobile) |
| `text` | `string` | `""` | Contenu texte avec code en ligne, liens Markdown et paragraphes séparés par `\n` ou saut de ligne |
| `kind` | `"detail" \| "tip" \| "rule" \| "limit"` | `"detail"` | Variante sémantique déterminant l'icône, les couleurs et le libellé par défaut |
| `position` | `"above" \| "below" \| "above-after" \| "below-after"` | `"above"` | Position souhaitée transmise à `m3e-rich-tooltip` |

| Emplacement | Contenu |
| --- | --- |
| Défaut | Contenu en ligne supplémentaire affiché après `text` (ordinateur et mobile) |

| Sortie | Description |
| --- | --- |
| Aucun événement | L'état d'ouverture, d'épinglage, de survol et de glissement est géré en interne |

| Classe CSS / jeton | Rôle |
| --- | --- |
| `.doc-hint` | Conteneur racine en ligne (`.doc-hint--detail`, `--tip`, `--rule`, `--limit`, `--open`, `--align-end`) |
| `.doc-hint__trigger` | Bouton déclencheur rond/pilule |
| `.doc-hint__tooltip` | Info-bulle `<m3e-rich-tooltip>` avec isolation typographique |
| `.doc-hint-sheet` | Tiroir modal mobile en bas d'écran (`<= 640px`) |
| `--doc-hint-bg` | Couleur d'arrière-plan du déclencheur |
| `--doc-hint-fg` | Couleur de premier plan du déclencheur |
| `--doc-hint-accent` | Couleur d'accent de l'icône de titre et de l'anneau de focus |

## Exports

Le composant est enregistré globalement et exporté depuis l'entrée du thème :

```ts
import { DocHint } from "vitepress-akari-theme-docs";
```

## Accessibilité

- Le déclencheur est un `<button type="button">` muni de `aria-expanded`, `aria-haspopup="dialog"`, `aria-controls`, `aria-describedby` (ordinateur) et d'un `aria-label` localisé (`docHintOpenLabel`).
- Le tiroir mobile utilise `role="dialog"`, `aria-modal="true"` et `aria-labelledby`.
- La touche `Esc` ferme la note et rend le focus au bouton déclencheur.
- Les transitions respectent `prefers-reduced-motion: reduce`.
