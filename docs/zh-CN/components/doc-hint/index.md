---
icon: info
order: 5
tab: 概览
parallel:
  - api
---

# 提示角标

`DocHint` 将补充说明收纳为紧凑的行内角标，悬停或点击后展开详情：桌面端使用 `m3e-rich-tooltip`，窄屏（`<= 640px`）弹出底部模态抽屉。属性、插槽、CSS 类、自定义属性与导出见接口页。

## 类型

内置 4 种类型，分别对应语义图标、配色容器与多语言默认标签：

- 细节：<DocHint kind="detail" text="默认读取实例根目录的 `docs.toml`。" />
- 提示：<DocHint kind="tip" label="快捷键" text="按 `Esc` 或点击空白处即可关闭。" />
- 规则：<DocHint kind="rule" title="标签优先级" text="显式传入 `label` 时会覆盖该类型的默认文案。" />
- 限制：<DocHint kind="limit" text="表格单元格内请使用自闭合写法并避免未转义竖线。" />

```html
<DocHint kind="detail" text="默认读取实例根目录的 `docs.toml`。" />
<DocHint kind="tip" label="快捷键" text="按 `Esc` 或点击空白处即可关闭。" />
<DocHint kind="rule" title="标签优先级" text="显式传入 `label` 时会覆盖该类型的默认文案。" />
<DocHint kind="limit" text="表格单元格内请使用自闭合写法并避免未转义竖线。" />
```

## 文本格式与插槽

`text` 属性支持行内代码、Markdown 链接与多段换行，不直接解析原始 HTML：

- 使用反引号包裹行内代码（例如 `` `~help` ``）。
- 使用 `[标签](地址)` 书写链接。相对 `.md` 链接会自动归一化为站点路由（含 `index.md`）；`http://`、`https://`、`mailto:` 与协议相对外链在新标签页打开并附带 `rel="noreferrer noopener"`；不安全协议会降级为纯文本。
- 使用真实换行或字面量 `\n` 分隔段落（行内代码中的 `\n` 会原样保留）。
- 默认插槽可在正文后追加自定义行内元素或组件。

## 交互、定位与动效

- 桌面端默认折叠为图标，悬停或聚焦时向内侧或外侧展开标签；靠近容器边缘时自动反向展开，避免把行尾文本挤到下一行。
- 悬停经短暂延迟后打开弹层，点击可固定打开；点击外部、按 `Esc` 或点击弹层内链接会关闭。同一时间仅保持一个角标处于打开状态。
- 移动端（`<= 640px`）点击后弹出底部模态抽屉，点击遮罩或向下拖动即可关闭。
- 弹层样式显式重置继承的 `white-space`、`text-align` 与字体属性，确保放在 `<th>` 表头内的长文案也能正常换行。
- 系统开启“减少动态效果”或处于 `html[data-akari-gpu-tier="bad"]` 时自动关闭过渡动画。
