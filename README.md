# 图解学习 · dsh-learning-visuals

**让 DeepSeek Harness（DSH）在讲知识点、解题和复习时，自动在回答里画出可拖动的例图、可以自由绘制的示意图，并用重点方框框出关键公式。**

![Version](https://img.shields.io/badge/version-1.3.0-5b8cff.svg)
![License](https://img.shields.io/badge/license-MIT-3ecf8e.svg)
![DSH Plugin](https://img.shields.io/badge/DSH-plugin-6f9dff.svg)
![Diagram types](https://img.shields.io/badge/diagrams-11%20types-9b6dff.svg)
![Fences](https://img.shields.io/badge/fences-visual%20%7C%20schematic%20%7C%20keybox-ffb454.svg)
![Build](https://img.shields.io/badge/build-no%20build-8c96aa.svg)
![Settings](https://img.shields.io/badge/settings-custom%20page-9b6dff.svg)

<p align="center">
  <img src="docs/preview.svg" width="860" alt="图解学习介绍图：正态分布互动曲线、重点方框与物理示意图">
</p>
<p align="center">
  <sub><code>visual</code> 互动例图 · <code>keybox</code> 重点方框 · <code>schematic</code> 自由示意图</sub>
</p>

## 这是什么

`dsh-learning-visuals` 是一个 DeepSeek Harness 插件。启用后，模型在适合“用图讲清楚”的环节，会在正常文字讲解之外输出三类代码围栏；插件把它们替换成可交互的 SVG 图示或有样式的重点方框：

| 围栏 | 写什么 | 渲染成什么 |
|---|---|---|
| `visual` | 单个 JSON 对象，`type` 为下文 11 种图示之一 | 带标题、深色 SVG 画板、交互控件（滑块 / 分段按钮 / 数字输入）与实时读数的卡片；`compareTable` 渲染为对比表格 |
| `schematic` | JSON（可省略 `type`，直接用 `schematic` 围栏） | 可自由绘制的静态示意图，带图例与图下注释 |
| `keybox` | JSON 对象、数组或纯文本行 | GPT 风格的细边框公式重点框：居中、透明底、数学字体，用来强调最关键的公式与结论 |

- **互动例图**：拖动滑块或点击按钮，曲线、阴影、向量和读数实时更新，适合在对话里演示“参数一变，结论怎么变”。
- **自由示意图**：用 `line` / `arrow` / `polygon` / `arc` / `text` 等十种图元画出受力分析、高斯面、圆盘分割、电路、光路或几何辅助线。
- **重点方框**：模仿 ChatGPT 的公式重点标注——居中细边框、透明底、数学衬线字体；支持 Unicode 上下标与轻量 TeX 子集。
- **开箱即用**：渲染层只有单个 `client.js`，无构建步骤；Host 提示词段自动注入，安装启用即生效，不需要修改 Agent 预设。关闭插件后提示词段和渲染层会一起移除，历史消息中的围栏会回退为普通代码块。
- **不会炸页面**：JSON 非法或类型未知时显示“图示数据无法解析 / 不支持的图示类型”卡片并保留源数据，而不是让整个回答崩溃。

## 预览一览

下面所有 SVG 都由本仓库的 `client.js` 在 jsdom + React 18 中实际渲染后导出（`keybox.svg`、`compareTable.svg` 按组件最终样式绘制/导出）。每张图自带 `#0b0f17` 深色画板背景，在 GitHub 浅色 / 深色主题下都能直接显示。点击图片可跳到对应说明。

<table>
  <tr>
    <td width="50%" align="center">
      <a href="#normal"><img src="docs/gallery/normal.svg" width="100%" alt="normal 示例：标准正态分布与 95% 置信区间"></a><br>
      <sub><code>normal</code> · 正态分布与置信区间</sub>
    </td>
    <td width="50%" align="center">
      <a href="#critical"><img src="docs/gallery/critical.svg" width="100%" alt="critical 示例：t* 临界值计算器"></a><br>
      <sub><code>critical</code> · t* / z* 临界值计算器</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <a href="#interval"><img src="docs/gallery/interval.svg" width="100%" alt="interval 示例：18% ± 4% 的 95% 置信区间"></a><br>
      <sub><code>interval</code> · 置信区间与误差界限 ME</sub>
    </td>
    <td width="50%" align="center">
      <a href="#plot"><img src="docs/gallery/plot.svg" width="100%" alt="plot 示例：p(1-p) 的最大值"></a><br>
      <sub><code>plot</code> · 函数图像与最值</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <a href="#incline"><img src="docs/gallery/incline.svg" width="100%" alt="incline 示例：斜面上的滚动圆柱受力分析"></a><br>
      <sub><code>incline</code> · 斜面与受力分析</sub>
    </td>
    <td width="50%" align="center">
      <a href="#gaussCylinder"><img src="docs/gallery/gaussCylinder.svg" width="100%" alt="gaussCylinder 示例：带电圆柱的高斯定理"></a><br>
      <sub><code>gaussCylinder</code> · 带电圆柱与高斯定理</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <a href="#unitCircle"><img src="docs/gallery/unitCircle.svg" width="100%" alt="unitCircle 示例：单位圆中的 sin 与 cos"></a><br>
      <sub><code>unitCircle</code> · 单位圆与三角函数</sub>
    </td>
    <td width="50%" align="center">
      <a href="#triangle"><img src="docs/gallery/triangle.svg" width="100%" alt="triangle 示例：6-8-10 直角三角形"></a><br>
      <sub><code>triangle</code> · 直角三角形与勾股定理</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <a href="#chargedDisk"><img src="docs/gallery/chargedDisk.svg" width="100%" alt="chargedDisk 示例：带电圆盘轴线上 P 点的电场"></a><br>
      <sub><code>chargedDisk</code> · 带电圆盘的圆环分割</sub>
    </td>
    <td width="50%" align="center">
      <a href="#schematic"><img src="docs/gallery/schematic.svg" width="100%" alt="schematic 示例：小车沿斜面下滑的受力示意图"></a><br>
      <sub><code>schematic</code> · 自由示意图（小车受力）</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <a href="#schematic"><img src="docs/gallery/schematic-gauss.svg" width="100%" alt="schematic 示例：带电圆柱的高斯面"></a><br>
      <sub><code>schematic</code> · 高斯面示意图</sub>
    </td>
    <td width="50%" align="center">
      <a href="#keybox"><img src="docs/gallery/keybox.svg" width="100%" alt="keybox 示例：GPT 风格公式重点框"></a><br>
      <sub><code>keybox</code> · 重点方框</sub>
    </td>
  </tr>
  <tr>
    <td colspan="2" width="100%" align="center">
      <a href="#compareTable"><img src="docs/gallery/compareTable.svg" width="72%" alt="compareTable 示例：圆柱内部与外部对比表格"></a><br>
      <sub><code>compareTable</code> · 对比表格（圆柱内部与外部）</sub>
    </td>
  </tr>
</table>

## 图示类型详解

所有互动图示都接受 `title`、`caption` 等通用字段；下面每节给出用途、交互方式、教学场景和最小示例。

### <a name="normal"></a>`normal` · 正态分布与置信区间

在深色画板上画出钟形曲线和中心阴影，自动标出临界值 ±z、阴影面积百分比与均值 μ。拖动 μ、σ 和中心面积滑块，曲线、阴影、`z*` 与区间读数会一起更新。

- **交互**：均值 μ、标准差 σ、中心面积三个滑块（给定固定阴影区间时中心面积滑块不出现），以及“重置”。
- **读数**：阴影面积、临界值 z*、区间 `[a, b]`。
- **适合讲**：95% 置信区间、经验法则、σ 对分布形状的影响、面积即概率、分位数与临界值。
- **可选字段**：`xTicks`、`xLabel`、`showSigma`（画出 ±1σ 虚线）、`marks`（`[{x, label}]` 标记点）、`areaLabel`、`caption`；同时给出 `shadeFrom` 与 `shadeTo` 时改为固定区间阴影。

```json
{"type":"normal","title":"标准正态分布与 95% 置信区间","mu":0,"sigma":1,"central":0.95,"xMin":-4,"xMax":4,"showMu":true,"xLabel":"z"}
```

### <a name="critical"></a>`critical` · t* / z* 临界值计算器

一个 TI-84 风格的临界值计算器：图上是分布曲线与中心面积，下方是分段切换、置信水平按钮、样本量输入、自由度和可复制的计算器指令。

- **交互**：`z*` / `t*` 分段切换；90% / 95% / 98% / 99% 置信水平按钮；`t` 模式下可输入样本量 n 并实时看到自由度 `df = n − 1`；一键复制 `invT(...)` / `invNorm(...)` 指令。
- **读数**：左侧累计面积、单侧尾部面积、临界值、`invT(0.975, 15)` 或 `invNorm(0.975)`。
- **适合讲**：查表与计算器互验、自由度如何影响 t 分布尾部、置信水平与临界值的对应关系。
- **字段**：`mode`（`"t"` 或 `"z"`）、`confidence`（0.90 / 0.95 / 0.98 / 0.99 或任意 0–1 小数）、`n`（样本量，2–500）、`title`、`caption`。

```json
{"type":"critical","mode":"t","confidence":0.95,"n":16,"title":"t* 临界值计算器"}
```

### <a name="interval"></a>`interval` · 置信区间与误差界限 ME

用一条横向区间条展示“点估计 ± 误差界限”：中心圆点、两侧端点、区间宽度和左右两段 ME 一目了然。

- **交互**：ME 滑块（可在初始值的 0.2×–2.5× 之间拖动）与“重置”。
- **读数**：下限、中心、上限；图上同步显示区间宽度 `2 × ME`。
- **适合讲**：置信区间 = 点估计 ± ME、区间宽度与 ME 的倍增关系、样本量对 ME 的直观影响。
- **字段**：`center`、`me`（单侧误差界限）、`unit`（`"%"` 或 `""`）、可选 `centerLabel` / `lowLabel` / `highLabel` / `widthLabel` / `meLabel` / `caption`。

```json
{"type":"interval","center":18,"me":4,"unit":"%","title":"95% 置信区间"}
```

### <a name="plot"></a>`plot` · 函数图像与最值

绘制任意一元函数，支持网格、坐标轴、曲线下阴影、标记点、最大值自动标注，以及由 `controls` 生成的参数滑块。

- **交互**：每个参数生成一个滑块（例如 `a`），并带“重置”；拖动时曲线与标注实时重算。
- **读数**：下方显示函数表达式 `f(x)` 与当前参数值。
- **表达式**：`+ - * / ^`、括号、`sin cos tan sqrt abs exp log ln`、`pi`、`e` 与自定义参数；支持隐式乘法（如 `2x`）。使用内置安全解析器，**不支持**求和符号、分段函数等复杂语法。
- **字段**：`expr`、`xMin` / `xMax`、可选 `yMin` / `yMax`、`xTicks` / `yTicks`、`xLabel` / `yLabel`、`shade`（0 在 y 范围内时填充曲线下方）、`points`（`[{x, y?, label}]`）、`maxPoint` / `maxLabel`、`params` + `controls`（`[{param, label, min, max, step}]`）、`caption`。
- **小提示**：自定义刻度按步长保留小数位，例如 `0.25` 步长会显示为 `0 / 0.25 / 0.5 / 0.75 / 1`。

```json
{"type":"plot","title":"p(1−p) 的最大值","expr":"x*(1-x)","xMin":0,"xMax":1,"yMin":0,"yMax":0.3,"xTicks":[0,0.2,0.4,0.6,0.8,1],"yTicks":[0,0.1,0.2,0.3],"xLabel":"p","yLabel":"p(1 − p)","shade":true,"points":[{"x":0.5,"label":"最大值 = 0.25"}]}
```

### <a name="incline"></a>`incline` · 斜面与受力分析

画出斜面上的滚动圆柱与完整受力图：重力 `mg`、支持力 `N`、动摩擦力 `fₖ`、速度 `v` 与角加速度 `α`。图中速度沿斜面向上，因此动摩擦力沿斜面向下。

- **交互**：倾角 θ（5–35°）、动摩擦因数 μₖ（0–1）、质量 m（0.5–2 kg）三个滑块与“重置”。
- **读数**：重力 mg、支持力 N、摩擦力 fₖ、沿斜面向下的合力（g 取 9.8 m/s²）。
- **适合讲**：受力分解、`N = mg cosθ`、`fₖ = μₖN`，以及倾角、质量、摩擦因数对受力的影响。
- **字段**：`angle`、`mu`、`mass`、`title`、`caption`。

```json
{"type":"incline","angle":30,"mu":0.2,"mass":1,"title":"斜面上的滚动圆柱"}
```

### <a name="gaussCylinder"></a>`gaussCylinder` · 带电圆柱与高斯定理

把高斯定理的推理过程拆成 4 步，用分段按钮逐步展开：原带电圆柱 → 取同轴圆柱形高斯面 → 轴对称性分析 → 电通量与结果。

- **交互**：4 个步骤按钮（原带电圆柱 / 高斯面 / 对称性 / 通量与结果）；r/R 滑块（0.15–1）调整高斯面大小；重置。
- **图形与公式**：电荷分布 `+`、虚线高斯面、径向 E 箭头、侧面 E 与 dA 的 90° 关系、`∮ E·dA = E(2πrL)`；第 4 步显示结果 `E(r) = k r² / (3ε₀)`（r ≤ R）。
- **适合讲**：高斯定理的完整推理链——对称性 → 选高斯面 → 通量 → 结果，以及 r/R 变化时高斯面的变化。
- **字段**：`step`（1–4，预览图为第 4 步）、`radiusRatio`（0.15–1）、`chargeLaw`（默认 `ρ(r) = k r`）、`title`、`caption`。

```json
{"type":"gaussCylinder","step":4,"radiusRatio":0.6,"chargeLaw":"ρ(r) = k r","title":"带电圆柱的高斯定理"}
```

### <a name="unitCircle"></a>`unitCircle` · 单位圆与三角函数

单位圆定义的可视化：拖动角度 θ，圆上的点、θ 弧、蓝色 `cos θ` 邻边与绿色 `sin θ` 对边同步变化。

- **交互**：θ 滑块（0–360°）与“重置”。
- **读数**：`cos θ`、`sin θ`、点坐标 `(cos θ, sin θ)`。
- **适合讲**：单位圆定义、特殊角、三角函数符号与周期性、坐标与 cos/sin 的对应。
- **字段**：`angle`（0–360）、`title`、`caption`。

```json
{"type":"unitCircle","angle":45,"title":"单位圆中的 sinθ 与 cosθ"}
```

### <a name="triangle"></a>`triangle` · 直角三角形与勾股定理

按给定两条直角边 a、b 实时绘制直角三角形，标出直角符号、角 θ、三条边与数值读数。

- **交互**：直角边 a、b 滑块（1–10）与“重置”。
- **读数**：斜边 c、角 θ、面积、周长。
- **适合讲**：勾股定理 `a² + b² = c²`、锐角三角函数、面积与周长。
- **字段**：`a`、`b`、`title`、`caption`。上面预览图用 6-8-10 让三角形铺满画布；下面是最常见的 3-4-5 入门例子。

```json
{"type":"triangle","a":3,"b":4,"title":"勾股定理"}
```

### <a name="chargedDisk"></a>`chargedDisk` · 带电圆盘的圆环分割

把带电圆盘分割成半径为 r、厚度为 dr 的同心细圆环，画出圆盘轴线上的 P 点、场强 E、距离 `√(z² + r²)` 与各几何量。

- **交互**：圆环半径 r/R（0.15–0.92）、P 点高度 z/R（0.4–1.8）两个滑块与“重置”。
- **读数**：r/R、z/R、OP/R；图下注释说明同心圆环分割法。
- **适合讲**：连续带电体的微元法、圆环分割与电场叠加、距离如何随 r 与 z 变化。
- **字段**：`r`、`z`（均为相对 R 的比值）、`title`、`caption`（可覆盖默认图下注释）。

```json
{"type":"chargedDisk","r":0.62,"z":1.1,"title":"带电圆盘轴线上 P 点的电场"}
```

### <a name="schematic"></a>`schematic` · 自由示意图

需要“画出示意图”时使用：静态、带标注，沿用同一套深色画板。既可以在 `visual` 围栏里写 `"type": "schematic"`，也可以直接用 `schematic` 围栏并省略 `type`。

- **坐标系**：SVG viewBox，左上角为原点，x 向右、y 向下；`width` / `height` 默认 900×620（限制 320–1400 / 200–1200），元素建议离边缘至少留 30 个单位。
- **图元**：`line`、`arrow`（`both: true` 双向箭头）、`rect`、`circle`、`ellipse`、`polygon`、`path`、`arc`、`text`、`dot`，最多 160 个。
- **样式**：命名色（`white` `blue` `green` `red` `orange` `purple` `gray` `yellow` `cyan` `pink` `teal` `lightgray` 等）或 `#rrggbb` / `rgba(...)`；`dash` 虚线、`opacity` 透明度；`fill: "none"` 不填充。
- **标注**：`text` 的 y 为文字垂直中心，`anchor` 取 `start` / `middle` / `end`；`arc` 使用角度制，0° 向右、逆时针为正；`legend` 显示图例，`caption` 显示图下注释。图例和说明由卡片渲染，不占画布。
- **适合讲**：受力分析、高斯面、圆盘 / 圆环分割、电路、光路、几何辅助线。**物理 / 数学题需要图形辅助时，优先用 schematic。**
- **配色提示**：`text` / `arrow` 这类图元用 `color` 字段；`line` / `rect` / `circle` / `ellipse` / `polygon` / `path` 用 `stroke` / `fill`；`dot` 用 `fill`。

```json
{"type":"schematic","title":"斜面上物体的受力示意","width":900,"height":620,"caption":"重力与支持力的方向。","legend":[{"color":"red","label":"重力 mg"},{"color":"blue","label":"支持力 N"}],"elements":[{"kind":"polygon","points":[110,470,590,470,590,108],"fill":"rgba(160,175,200,.07)","stroke":"white","strokeWidth":4},{"kind":"dot","x":381,"y":231,"r":5,"fill":"white"},{"kind":"arrow","x1":381,"y1":231,"x2":381,"y2":351,"color":"red","width":5,"head":16},{"kind":"arrow","x1":381,"y1":231,"x2":324,"y2":154,"color":"blue","width":5,"head":16},{"kind":"text","x":398,"y":338,"text":"mg","size":26,"color":"red","anchor":"start"},{"kind":"text","x":312,"y":144,"text":"N","size":26,"color":"blue","anchor":"end"}]}
```

更完整的粒子与坐标示例（小车受力图、带电圆柱的高斯面）见 [`PROMPT.md`](PROMPT.md)。

### <a name="compareTable"></a>`compareTable` · 对比表格

把两个（或多个）并列对象放在一张表里逐行对比，例如“圆柱内部 vs 外部”“串联 vs 并联”“动量 vs 角动量”。第一列是行标签，其余列居中显示，公式单元格自动切换数学字体。

![compareTable 示例：圆柱内部与外部对比](docs/gallery/compareTable.svg)

- **字段**：`columns`（表头数组，第一列可留空或写“物理量”，最多 6 列）、`rows`（二维数组，每行长度与表头一致，最多 14 行）、可选 `title`、`caption`。若省略 `columns`，则把 `rows` 第一行当作表头。
- **单元格**：默认写字符串；含 `π μ θ ω α β γ λ ρ σ Δ ∝ √ ∫ ∑ ^ _ = · × ± ∞` 等数学记号时自动用数学衬线字体，也可写成 `{"text":"...","math":true}` 强制数学样式，或 `{"formula":"..."}`。
- **适合讲**：内部 / 外部、匀强 / 非匀强、理想 / 真实、定义式 / 决定式这类成对概念；单元格保持关键词或公式，不要把长段落塞进表格。

```json
{"type":"compareTable","title":"圆柱内部与外部对比","columns":["","内部 r < R","外部 r > R"],"rows":[["包围面积","πr²","πR²"],["包围电流","Jπr²","JπR²"],["磁场","μ₀Ir/(2πR²)","μ₀I/(2πr)"],["变化关系","B ∝ r","B ∝ 1/r"]],"caption":"内部 B 与 r 成正比，外部 B 与 r 成反比，在 r = R 处连续。"}
```

### <a name="keybox"></a>`keybox` · 公式重点框（GPT 风格）

模仿 ChatGPT 输出公式时的重点标注：**细边框、居中、透明底、数学衬线字体**。一个方框只放最核心的公式，少而精，比正文更醒目。

![keybox 示例：GPT 风格公式重点框](docs/gallery/keybox.svg)

- **格式**：JSON 对象 `{ "title": "...", "items": [...] }`（或 `steps`），也可以直接写数组；每项可含 `label`、`formula`、`note`，其中 `formula` 和 `note` 至少有一个。建议一个方框只放 1 个核心公式（同组最多 2–3 项，组件最多渲染 8 项）；非 JSON 的纯文本会按行回退为公式行。
- **风格**：不再使用琥珀色左边条和编号；标题可省略，`label`、`note` 保持简短并居中弱化显示。框内不要再写 Markdown 标题或粗体。
- **公式**：优先用 Unicode 记号（`≈ ≤ ≥ ≠ π θ α μ σ ρ λ ω Δ ∮ ∫ √ × · ± ∞ →`）与 `^` / `_` 上下标（如 `t^*`、`x^2`、`f_k`）；渲染器也内置了轻量 TeX 子集（`\frac`、`\sqrt`、`\vec`、希腊字母等），但 JSON 里写反斜杠 LaTeX 容易转义出错，能不用就不用。
- **适合讲**：最关键的一条公式、核心结论、最终答案或高频易错关系。同一回答最多 4 个方框，普通中间步骤用正文说明即可。

```json
{"items":[{"formula":"t* = invT(0.975, 15) ≈ 2.131","note":"自由度 df = n − 1 = 15"}]}
```

同组公式（例如刚体定轴转动的三个核心式子）可以放在同一个方框里：

```json
{"items":[{"formula":"v_CM = ωR"},{"formula":"a_CM = αR"},{"formula":"L = Iω"}]}
```

## 组合示例：讲清 95% 置信区间

先看标准正态分布下 95% 的面积落在哪里：

```visual
{"type":"normal","title":"标准正态分布与 95% 置信区间","mu":0,"sigma":1,"central":0.95,"xMin":-4,"xMax":4,"showMu":true}
```

由对称性，两侧各留 2.5% 的尾部面积，因此查表或计算得到临界值：

```keybox
{"title":"关键结论","items":[{"label":"临界值","formula":"z* ≈ 1.960","note":"对应 95% 双侧置信水平，单侧尾部面积 α/2 = 0.025"},{"label":"置信区间","formula":"x̄ ± z* · s/√n","note":"其中 s/√n 是样本均值的标准误"}]}
```

如果样本量较小且总体标准差未知，就把 `z*` 换成自由度 `df = n − 1` 的 `t*`，可以用计算器图核对：

```visual
{"type":"critical","mode":"t","confidence":0.95,"n":16,"title":"t* 临界值计算器"}
```

在对话里也可以直接点名要哪种图，例如“用 normal 图解释 95% 置信区间”“画一张斜面受力的 schematic”“用 keybox 总结这题的关键公式”。模型会按 Host 提示词判断何时、用哪种图示最合适。

## 快速开始

### 安装

1. 打开 DSH 的 **Plugins** 页面，点击 **Add plugin**，选择本仓库目录。
2. 或者先把仓库克隆到本地，再在 Plugins 页面添加该目录（或对目录执行 `plugin_manager` 安装）：

   ```bash
   git clone https://github.com/M1ler-09/dsh-learning-visuals.git
   ```

3. 安装并启用后**新建一个会话**，让 Host 提示词段进入新会话；如果新会话里没有生效，完全退出并重新打开 DSH 再试。
4. 问一道统计 / 物理 / 数学题即可看到效果，例如：“解释 95% 置信区间并给个互动图”。

> **从旧包升级？** 如果之前装过旧包名 `@local/learning-visual`，请先禁用或卸载旧包，避免两个渲染层同时注册 `visual` / `keybox` / `schematic` 围栏。

### 环境

- 开发与验证环境：DSH `0.4.0-rc.1`。
- 其他 DSH 版本请在安装前确认 `dsh.bundle` / `dsh.client` 扩展接口兼容（见 `package.json` 的 `dsh` 字段与 `cordis.patch.yml`）。
- Client 渲染层依赖宿主提供的 React 与 `window.__ModuleLoader__`，本仓库不额外打包 React，也没有构建步骤。

## 工作原理

插件由三部分组成：

1. **Host 提示词段**（`index.js` → `config.js` / `prompt.js` / `PROMPT.md`）：通过 `systemPrompt.section` 把图示规格、JSON 字段与组合示例注入系统提示词，告诉模型何时以及如何输出 `visual`（含 `compareTable` 表格）/ `schematic` / `keybox` 围栏；`maxVisuals`、`maxKeyboxes`、`preferSchematic` 和渲染开关会动态改写提示词。
2. **Client 渲染层**（`client.js`）：通过 `window.__ModuleLoader__` 注册，向 `conversation.chat.markdown.fence` 槽位注册 `visual`、`keybox`、`schematic` 三个围栏渲染器；`visual` 下支持 10 种互动图示与 `compareTable` 对比表格。围栏内 JSON 合法时渲染对应组件；否则显示解析错误卡片并保留源数据。关闭某类渲染后，对应围栏自动回退为普通代码块。
3. **设置页与更新检查**（`client.js` 内）：向 `plugins.row.config` 与 `plugins.bundle.config` 注册自定义设置页面，通过 DSH 的 `configForms` 读写 `.volatile()` 配置；页面内置 GitHub Releases 更新检查。

普通代码块、数学块、diff 块和其他语言的围栏不受影响。图示颜色使用自带的深色绘图板（`#0b0f17` 舞台）以保证可读性，外围卡片、标题和控件颜色跟随 DSH 主题变量。

## 目录结构

```text
dsh-learning-visuals/
├─ index.js              # Host 入口：Config schema + learning-visuals:style 提示词段
├─ config.js             # 配置默认值、归一化与动态提示词拼装
├─ prompt.js             # 读取 PROMPT.md 并导出 PROMPT 文本
├─ PROMPT.md             # 给模型的 visual / schematic / compareTable / keybox 规格说明与示例
├─ client.js             # Client 渲染层：10 种互动图示 + 对比表格 + keybox + 设置页 + 更新检查（无构建步骤）
├─ cordis.patch.yml      # DSH bundle 声明（insert: learning-visuals）
├─ package.json          # exports / dsh.bundle / dsh.client 声明
├─ locale/
│  ├─ zh.json            # 插件列表中文文案
│  └─ en.json            # 插件列表英文文案
├─ icon.svg              # 插件图标
├─ docs/
│  ├─ DETAIL.md          # 插件详情页展示（引用 preview.svg）
│  ├─ DETAIL.zh.md       # 中文详情页展示
│  ├─ preview.svg        # 插件详情页预览图
│  └─ gallery/           # README 展示图（13 张独立 SVG）
├─ test-math.cjs         # 统计分布与表达式解析单元测试
├─ LICENSE               # MIT
└─ README.md
```

## 测试

仓库自带统计与表达式解析的单元测试：

```bash
npm test
# 等价于：node test-math.cjs
```

测试会从 `client.js` 的 `<lv-math-block>` 与 `<lv-expr-block>` 中提取纯函数并验证：

- 正态分布：`normCdf(0)`、`invNorm(0.975) ≈ 1.959964`、`invNorm(0.995) ≈ 2.575829` 等；
- t 分布：`tCdf(2.1314495, 15) ≈ 0.975`、`invT(0.975, 15) ≈ 2.1314495`、`invT(0.975, 1) ≈ 12.7062` 等；
- 表达式解析：`x*(1-x)`、`a*x^2 + sin(pi*x) - 2`、隐式乘法 `2x + 3(x-1)`，以及非法输入的错误处理。

修改 `client.js` 的渲染或数学逻辑后，建议再做一次 DOM 冒烟测试：在 jsdom + React 18 中通过 `window.__ModuleLoader__` 加载 `client.js`，逐类型渲染并断言关键标签、滑块交互与错误卡片。本 README 的 `docs/gallery/*.svg` 即由该流程从真实组件渲染导出（`keybox.svg`、`compareTable.svg` 为按组件最终样式绘制的静态展示图），可用于人工对照。

## 设置与更新检查

在 DSH 的 **Plugins** 页面打开「图解学习」的包详情 / 行配置（行 id：`learning-visuals`），即可进入插件设置页。设置通过 DSH 配置表单写入当前 profile 的补丁层；字段全部声明为 `.volatile()`，保存后**立即生效，无需重启**。

| 设置项 | 作用 |
|---|---|
| 注入学习提示词 | Host 是否向模型注入图解学习提示词；关闭后模型不再自动输出新图 |
| 渲染例图与表格 | 控制 `normal` / `critical` / `interval` / `plot` / `incline` / `gaussCylinder` / `unitCircle` / `triangle` / `chargedDisk` / `compareTable` |
| 渲染静态示意图 | 控制 `schematic` 类型与 schematic 简写围栏 |
| 渲染重点方框 | 控制 `keybox` 围栏 |
| 每次最多图示数 | 1–4，写入提示词约束（默认 2） |
| 每次最多方框数 | 1–6，写入提示词约束（默认 4） |
| 物理题优先示意图 | 开启时提示词要求物理 / 数学题优先使用 `schematic` |
| 自动检查更新 | 打开设置页时自动查询 GitHub Releases |

关闭某类渲染后，已有或新输出的对应围栏会回退为普通代码块（源 JSON 仍可查看）。点“恢复默认”会清除用户覆盖值，恢复 schema 默认配置。

**自检更新**：设置页会显示当前版本（`v1.3.0`）。开启自动检查或点击“检查更新”后，前端会请求
`https://api.github.com/repos/M1ler-09/dsh-learning-visuals/releases/latest`，比较最新 tag 与当前版本，并显示以下状态之一：

- 已是最新版本
- 发现新版本 `vX.Y.Z`，并显示 Release 链接
- 检查失败（例如离线或触发 GitHub API 限流）

更新检查只读取版本信息，**不会自动下载或安装**；更新仍通过 DSH 插件管理器（重新安装本地目录）或 `git pull` 完成。

> 设置写入 DSH profile 的配置补丁层；若想回退，可在设置页点击“恢复默认”，或在 DSH 的 Plugins 页面禁用 / 卸载插件。不要手工修改 profile 的 `cordis.patch.yml` 来改本插件配置——用设置页即可。

## 已知边界

- 图示规格由模型按提示词生成；若模型输出了非法 JSON，会显示“图示数据无法解析”并保留源数据；`type` 缺失或未知时显示“不支持的图示类型”。
- `plot` 使用内置的安全表达式解析器，不支持求和符号、分段函数等复杂语法；复杂图形建议拆成文字 + 多个简单图。
- 图形颜色使用自己的深色绘图板以保证可读性；外围卡片与控件跟随 DSH 主题。
- 提示词约定同一回答最多 `maxVisuals`（默认 2）个 `visual`（含 `schematic`）、最多 `maxKeyboxes`（默认 4）个 `keybox`，避免刷屏；渲染层本身不做数量限制。
- 自定义 `xTicks` / `yTicks` 的刻度标签按步长保留小数位（例如 `0.25` 步长会显示为 `0 / 0.25 / 0.5 / 0.75 / 1`）。
- 更新检查依赖 GitHub Releases API；无网络或 API 限流时会显示错误信息，不影响插件其他功能。
- 开发环境为 DSH `0.4.0-rc.1`；其他版本请在安装前确认 `dsh.bundle` / `dsh.client` 扩展接口兼容。

## License

[MIT](LICENSE)
