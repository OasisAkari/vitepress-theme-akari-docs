---
tab: API
---

# インラインヒント：API

`DocHint` は `m3e-rich-tooltip` と `m3e-icon` を基盤としたテーマコンポーネントです。`--md-sys-color-*`・`--md-sys-shape-*`・`--md-sys-motion-*` トークンを読み込み、現在の配色・コントラスト・モーション設定に追従します。

## DocHint

| プロパティ | 型 | デフォルト | 説明 |
| --- | --- | --- | --- |
| `label` | `string` | `""` | 展開時のバッジラベル。未指定時は `kind` の既定ラベル |
| `title` | `string` | `""` | デスクトップのツールチップ見出しとモバイルシートのタイトル（モバイル未指定時は `label`） |
| `text` | `string` | `""` | インラインコード・Markdown リンク・`\n` または改行区切りに対応する本文 |
| `kind` | `"detail" \| "tip" \| "rule" \| "limit"` | `"detail"` | アイコン・色・既定ラベルを決める種類 |
| `position` | `"above" \| "below" \| "above-after" \| "below-after"` | `"above"` | `m3e-rich-tooltip` に渡す希望表示位置 |

| スロット | 内容 |
| --- | --- |
| デフォルト | `text` の後ろに追加するカスタムインライン内容（デスクトップ・モバイル共通） |

| 出力 | 説明 |
| --- | --- |
| イベントなし | 開閉・固定・ホバー・シートのドラッグ状態は内部で管理 |

| CSS クラス / トークン | 役割 |
| --- | --- |
| `.doc-hint` | インラインルート要素（`.doc-hint--detail`、`--tip`、`--rule`、`--limit`、`--open`、`--align-end`） |
| `.doc-hint__trigger` | 円形／ピル型のトリガーボタン |
| `.doc-hint__tooltip` | 書式・折り返しを隔離した `<m3e-rich-tooltip>` |
| `.doc-hint-sheet` | モバイル用ボトムシート（`<= 640px`） |
| `--doc-hint-bg` | トリガー背景色トークン |
| `--doc-hint-fg` | トリガー前景色トークン |
| `--doc-hint-accent` | タイトルアイコン・フォーカスリングのアクセント色 |

## エクスポート

コンポーネントはグローバル登録されており、テーマエントリからもエクスポートされています：

```ts
import { DocHint } from "vitepress-akari-theme-docs";
```

## アクセシビリティ

- トリガーは `<button type="button">` で、`aria-expanded`・`aria-haspopup="dialog"`・`aria-controls`・`aria-describedby`（デスクトップ）・ローカライズ済み `aria-label`（`docHintOpenLabel`）を備えます。
- モバイルボトムシートは `role="dialog"`・`aria-modal="true"`・`aria-labelledby` を使用します。
- `Esc` を押すとヒントを閉じ、フォーカスをトリガーボタンへ戻します。
- トランジションは `prefers-reduced-motion: reduce` を尊重します。
