---
tab: 接口
---

# 提示角标：接口

`DocHint` 是基于 `m3e-rich-tooltip` 与 `m3e-icon` 构建的主题组件。它读取 `--md-sys-color-*`、`--md-sys-shape-*` 与 `--md-sys-motion-*` 令牌，跟随当前配色、对比度与动效设置。

## DocHint

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `label` | `string` | `""` | 角标展开后的标签文字，缺省使用 `kind` 对应的本地化默认值 |
| `title` | `string` | `""` | 桌面端弹层副标题与移动端抽屉标题（移动端缺省回退至 `label`） |
| `text` | `string` | `""` | 说明正文，支持行内代码、Markdown 链接以及 `\n` 或真实换行分段 |
| `kind` | `"detail" \| "tip" \| "rule" \| "limit"` | `"detail"` | 语义类型，决定图标、配色与默认标签 |
| `position` | `"above" \| "below" \| "above-after" \| "below-after"` | `"above"` | 传递给 `m3e-rich-tooltip` 的期望弹出位置 |

| 插槽 | 内容 |
| --- | --- |
| 默认 | 追加在 `text` 之后的自定义行内内容，同时用于桌面弹层与移动端抽屉 |

| 输出 | 说明 |
| --- | --- |
| 无事件 | 展开、固定、悬停与抽屉拖拽状态均由组件内部维护 |

| CSS 类 / 令牌 | 作用 |
| --- | --- |
| `.doc-hint` | 行内根容器（含 `.doc-hint--detail`、`--tip`、`--rule`、`--limit`、`--open`、`--align-end`） |
| `.doc-hint__trigger` | 圆形/胶囊形触发按钮 |
| `.doc-hint__tooltip` | `<m3e-rich-tooltip>` 浮层（含排版与换行隔离样式） |
| `.doc-hint-sheet` | 移动端底部模态抽屉容器（`<= 640px`） |
| `--doc-hint-bg` | 触发按钮背景色令牌 |
| `--doc-hint-fg` | 触发按钮前景色令牌 |
| `--doc-hint-accent` | 标题图标与焦点描边强调色令牌 |

## 导出

组件已全局注册，并从主题入口导出：

```ts
import { DocHint } from "vitepress-akari-theme-docs";
```

## 无障碍

- 触发器为 `<button type="button">`，携带 `aria-expanded`、`aria-haspopup="dialog"`、`aria-controls`、`aria-describedby`（桌面端）与本地化 `aria-label`（`docHintOpenLabel`）。
- 移动端底部抽屉使用 `role="dialog"`、`aria-modal="true"` 与 `aria-labelledby`。
- 按 `Esc` 会关闭当前角标并将焦点归还给触发按钮。
- 过渡动画遵循 `prefers-reduced-motion: reduce`。
