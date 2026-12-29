# 图解学习 · dsh-learning-visuals

让 DeepSeek Harness（DSH）在讲解知识点、解题和复习时，自动在回答里输出：

- **互动例图**：在 ` ```visual ` 代码块里写 JSON 规格，聊天页面渲染成可拖动、可点击的 SVG 图示。
- **物理 / 数学示意图**：用 `schematic` 自由绘制带标注的静态示意图，例如高斯面、受力分析、圆盘圆环分割、电路、光路。
- **重点方框**：用 ` ```keybox ` 代码块框出关键公式、步骤、最终结论或易错点。

![图解学习预览](docs/preview.svg)

## 工作原理

插件由两部分组成：

1. **Host 提示词段**：向模型说明何时以及如何输出 `visual` / `schematic` / `keybox` 块，并给出可用图示的 JSON 规格与示例。
2. **Client 渲染层**：接管聊天 Markdown 中语言为 `visual`、`schematic`、`keybox` 的代码围栏，替换为互动组件或示意图。普通代码块、数学块、diff 块不受影响。

安装并启用后自动生效，不需要修改 Agent 预设。关闭插件后，提示词段和渲染层会一起移除；历史消息中的围栏会回退为普通代码块。

## 支持的图示类型

| `type` | 用途 |
|---|---|
| `normal` | 正态分布、抽样分布、置信区间阴影；可调 μ、σ、中心面积 |
| `critical` | TI-84 风格临界值计算器；z* / t*、置信水平、样本量、自由度、累计/尾部面积、invT/invNorm 指令 |
| `interval` | 置信区间宽度与误差界限 ME |
| `plot` | 函数图像、最值、参数滑块（支持 `+ - * / ^`、常用函数和参数） |
| `incline` | 斜面、滚动圆柱、受力分析（mg、N、fₖ、v、α） |
| `gaussCylinder` | 带电圆柱、高斯面、对称性、电通量与结果（4 步） |
| `unitCircle` | 单位圆中的 sinθ、cosθ 与坐标 |
| `triangle` | 直角三角形、勾股定理、角度、面积与周长 |
| `schematic` | 自由绘制的物理 / 数学示意图：高斯面、受力图、圆盘分割、电路、光路、几何辅助线等（支持图例与说明文字） |
| `chargedDisk` | 带电圆盘轴线上 P 点电场的圆环分割示意图，可调 r/R 与 z/R |

互动图示都有标题、SVG 图形、交互控件（滑块 / 分段按钮 / 数字输入）和实时读数；静态示意图则提供带标注的 SVG 画面、图例与说明。解析失败时会显示可展开的源数据而不是让页面崩溃。

### 静态示意图 `schematic`

需要“画出示意图”时，模型可输出 `type: "schematic"`（或直接用 ` ```schematic ` 围栏省略 `type`）。它沿用同一套深色画板，支持以下图元：

`line`、`arrow`（含 `both` 双向箭头）、`rect`、`circle`、`ellipse`、`polygon`、`path`、`arc`、`text`、`dot`；颜色可用命名色或 `#rrggbb` / `rgba(...)`，并支持 `dash` 虚线、`legend` 图例与 `caption` 图下注释。详细字段见 [PROMPT.md](PROMPT.md)。

## 重点方框格式

```json
{"title":"关键结论","items":[{"label":"临界值","formula":"t* = invT(0.975, 15) ≈ 2.131","note":"自由度 df = n − 1 = 15"}]}
```

也支持 `steps` 字段或直接写数组。公式使用 Unicode / `^` / `_` 即可；渲染器内置轻量 TeX 子集（`\frac`、`\sqrt`、`\vec`、希腊字母等）。

## 安装

在 DSH 的 **Plugins** 页面点击 **Add plugin**，选择本仓库目录；或把本仓库克隆到本地后，对目录执行 `plugin_manager` 安装：

```bash
git clone https://github.com/M1ler-09/dsh-learning-visuals.git
```

安装后**完全退出并重新打开 DSH**，让 Host 提示词段加载完成。新建一个会话，问一道统计 / 物理 / 数学题即可看到效果；例如“解释 95% 置信区间并给个互动图”。

> 若之前装过旧包名 `@local/learning-visual`，请先禁用或卸载旧包，避免两个渲染层同时注册 `visual` / `keybox` / `schematic` 围栏。

## 目录

- `index.js` / `prompt.js` / `PROMPT.md`：Host 提示词段
- `client.js`：Client 渲染层与全部图示组件（无构建步骤）
- `locale/`、`icon.svg`、`docs/`：插件列表展示资源
- `test-math.cjs`：统计分布与表达式解析的单元测试（`npm test` 或 `node test-math.cjs`）

## 已知边界

- 图示规格由模型按提示词生成；若模型输出了非法 JSON，会显示“图示数据无法解析”并保留源数据。
- `plot` 使用内置的安全表达式解析器，不支持求和符号、分段函数等复杂语法；复杂图形建议用文字 + 多个简单图。
- 图形颜色使用自己的深色绘图板以保证可读性，外围卡片与控件跟随 DSH 主题。
- 开发环境为 DSH `0.4.0-rc.1`；其他版本请在安装前确认 `dsh.bundle` / `dsh.client` 扩展接口兼容。

## License

[MIT](LICENSE)
