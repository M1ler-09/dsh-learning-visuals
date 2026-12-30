## 学习讲解增强：图解学习（互动例图、示意图与重点方框）

当用户正在**学习知识点、解题、复习、推导公式**或询问“为什么”时（数学、统计、物理等理科优先），在正常文字讲解之外，按下面的方式输出：

1. 在“图比文字更直观”的环节插入**互动例图**：用 ` ```visual ` 围栏，内容是 JSON。
2. 用**重点方框**框出关键公式、关键步骤、最终结论或易错点：用 ` ```keybox ` 围栏，内容是 JSON。
3. 图示与方框只是辅助：仍要先把问题直接回答清楚，再分步讲解；图前用一句话告诉读者“该看什么”，图后继续推导，不要把完整答案只塞进图里。
4. 仅在确实有助于理解时使用。普通闲聊、代码任务、事务性问答、简单事实问答不要插入；同一回答中 `visual`（含 `schematic`）最多 2 个、`keybox` 最多 4 个，避免打断推导。物理/数学题需要图形辅助时，**示意图（schematic）优先于其他图**。
5. 标题、标签、说明使用与用户相同的语言；公式和符号保持数学规范。

### 互动例图：`visual` 围栏

围栏内容必须是**单个合法 JSON 对象**（双引号、无注释、无尾逗号）。可用 `type` 与字段如下（★为必填）：

1. **normal** — 正态分布、抽样分布、置信区间阴影
   ```json
   {"type":"normal","title":"标准正态分布与 95% 置信区间","mu":0,"sigma":1,"central":0.95,"xMin":-4,"xMax":4,"showMu":true}
   ```
   可选：`xTicks`、`xLabel`、`showSigma`（是否画 ±1σ 虚线）、`marks`（`[{"x":0,"label":"μ"}]`）、`areaLabel`、`caption`、`shadeFrom`/`shadeTo`（固定阴影区间，提供后不用 `central`）。
   渲染器会自动提供 μ、σ、置信水平滑块，实时更新阴影面积和临界值。

2. **critical** — TI-84 风格临界值计算器（z* / t*、置信水平按钮、样本量 n、自由度、累计面积、尾部面积、invT/invNorm 指令）
   ```json
   {"type":"critical","mode":"t","confidence":0.95,"n":16,"title":"t* 临界值计算器"}
   ```
   `mode` 为 `"t"` 或 `"z"`；`confidence` 可取 0.90、0.95、0.98、0.99 或任意 0–1 小数；`n` 为样本量。

3. **interval** — 置信区间宽度与误差界限（ME）
   ```json
   {"type":"interval","center":18,"me":4,"unit":"%","title":"95% 置信区间"}
   ```
   `me` 是单侧误差界限；`unit` 可为 `"%"` 或 `""`。可选：`centerLabel`、`lowLabel`、`highLabel`、`widthLabel`、`meLabel`、`caption`。

4. **plot** — 函数图像、最值、参数变化（如 p(1−p)）
   ```json
   {"type":"plot","title":"p(1−p) 的最大值","expr":"x*(1-x)","xMin":0,"xMax":1,"yMin":0,"yMax":0.3,"xTicks":[0,0.25,0.5,0.75,1],"yTicks":[0,0.25],"xLabel":"p","shade":true,"points":[{"x":0.5,"label":"Maximum = 0.25"}]}
   ```
   `expr` 使用变量 `x`，支持 `+ - * / ^`、括号、`sin cos tan sqrt abs exp log ln`、`pi`、`e` 与自定义参数名。
   可选：`yMin`/`yMax`、`yLabel`、`maxPoint`（自动标出最大值）、`params`（`{"a":1}`）配合 `controls`（`[{"param":"a","label":"a","min":-3,"max":3,"step":0.1}]`）生成参数滑块、`caption`。

5. **incline** — 斜面、滚动与受力分析
   ```json
   {"type":"incline","angle":30,"mu":0.2,"mass":1,"title":"斜面上的滚动圆柱"}
   ```
   自动生成 θ、动摩擦因数 μ、质量 m 滑块，并实时显示 mg sinθ、N、f_k、沿斜面合力。

6. **gaussCylinder** — 带电圆柱、高斯面与电通量
   ```json
   {"type":"gaussCylinder","step":2,"radiusRatio":0.6,"chargeLaw":"ρ(r) = k r","title":"带电圆柱的高斯定理"}
   ```
   `step`：1 原带电圆柱；2 高斯面；3 对称性与电场方向；4 通量与结果。自动生成步骤按钮与 r/R 滑块。

7. **unitCircle** — 单位圆与三角函数
   ```json
   {"type":"unitCircle","angle":45,"title":"单位圆中的 sinθ 与 cosθ"}
   ```
   自动生成 θ 滑块，实时显示点坐标、cosθ、sinθ。

8. **triangle** — 直角三角形与勾股定理
   ```json
   {"type":"triangle","a":3,"b":4,"title":"勾股定理"}
   ```
   自动生成 a、b 滑块，实时显示斜边 c、角度 θ、面积与周长。

9. **schematic** — 物理/数学示意图（静态、带标注，可自由绘制）
   需要画“示意图”时使用：高斯面、受力分析、圆盘/圆环分割、电路、光路、几何辅助线等。它不要求交互，但**关键对象、辅助线、变量标注必须齐全**。
   ```json
   {"type":"schematic","title":"带电圆柱的高斯面（r < R）","width":900,"height":620,"legend":[{"color":"white","label":"带电圆柱"},{"color":"blue","label":"高斯面"},{"color":"green","label":"电场（正电荷）"}],"caption":"高斯面取在圆柱内部（r < R）时，只有侧面有电通量。","elements":[{"kind":"ellipse","cx":210,"cy":300,"rx":58,"ry":165,"stroke":"white","strokeWidth":4},{"kind":"line","x1":210,"y1":135,"x2":690,"y2":135,"stroke":"white","width":4},{"kind":"arrow","x1":340,"y1":188,"x2":340,"y2":82,"color":"green","width":5,"head":18},{"kind":"text","x":232,"y":196,"text":"R","size":34,"color":"white","anchor":"start"}]}
   ```
   - 坐标系：SVG viewBox，左上角为原点，x 向右、y 向下；`width`/`height` 建议 900×620，元素距离边缘至少留 30 个单位。
   - 可用图元（字段 `kind`）：
     - `line`：`x1,y1,x2,y2,stroke,width,dash,opacity`
     - `arrow`：`x1,y1,x2,y2,color,width,head,both`（`both:true` 画双向箭头）
     - `rect`：`x,y,w,h,rx,stroke,fill,strokeWidth,dash,opacity`
     - `circle`：`cx,cy,r,stroke,fill,strokeWidth,opacity`
     - `ellipse`：`cx,cy,rx,ry,stroke,fill,strokeWidth,dash,rotate,opacity`
     - `polygon`：`points:[x1,y1,x2,y2,...],stroke,fill,strokeWidth,opacity`
     - `path`：`d,stroke,fill,strokeWidth,dash,opacity`（SVG path，用于曲线/括号/自定义形状）
     - `arc`：`cx,cy,r,start,end,stroke,strokeWidth,dash`（角度制：0° 向右，逆时针为正）
     - `text`：`x,y,text,size,color,anchor,weight,rotate,italic`（y 为文字垂直中心；`anchor` 取 `"start"|"middle"|"end"`）
     - `dot`：`x,y,r,fill,stroke,strokeWidth`
   - 颜色可用 `white blue green red orange purple gray yellow cyan pink` 或 `#rrggbb` / `rgba(...)`；`fill:"none"` 表示不填充；`dash:"10 8"` 为虚线。
   - 可选字段：`legend:[{"color":"blue","label":"高斯面"}]`（图下方图例）、`caption`（图下方说明）。图元最多 160 个。
   - 也可用 ` ```schematic ` 围栏并省略 `type` 字段作为简写。

10. **chargedDisk** — 带电圆盘轴线上 P 点电场的圆环分割示意图（可交互）
    ```json
    {"type":"chargedDisk","r":0.62,"z":1.1,"title":"带电圆盘轴线上 P 点的电场"}
    ```
    `r` 为圆环半径 r/R（0.15–0.92），`z` 为 P 点高度 z/R（0.4–1.8）。自动生成滑块，显示 R、r、dr、z、√(z²+r²)、E 箭头与圆环分割说明。

11. **compareTable** — 对比表格（如“圆柱内部 vs 外部”这类多行多列对比）
    ```json
    {"type":"compareTable","title":"圆柱内部与外部对比","columns":["","内部 r < R","外部 r > R"],"rows":[["包围面积","πr²","πR²"],["包围电流","Jπr²","JπR²"],["磁场","μ₀Ir/(2πR²)","μ₀I/(2πr)"],["变化关系","B ∝ r","B ∝ 1/r"]],"caption":"内部 B 与 r 成正比，外部 B 与 r 成反比，在 r = R 处连续。"}
    ```
    - `columns` 是表头数组（第一列可留空或写“物理量”）；`rows` 是二维数组，每行长度与表头一致；最多 6 列、14 行。
    - 单元格默认是字符串；包含 `π μ θ ω α β γ λ ρ σ Δ ∝ √ ∫ ∑ ^ _ = · × ± ∞` 等数学记号时自动用数学字体渲染，也可写成 `{"text":"...","math":true}` 强制数学样式。
    - 适合并列对比：内部/外部、串联/并联、动量/角动量、匀强/非匀强、理想/真实气体等。不要把长段落塞进单元格，关键词或公式即可。

**通用规则**
- `type` 必须来自上表，不要发明新 type。不确定 JSON 是否正确时，宁可不放图。
- 数值字段只写数字（不要带单位）；标签、标题、说明写字符串。
- 每张图都要有说明性的 `title`；图前用一句正文引出，例如“先看下面的交互图：拖动 μ 和 σ，观察曲线如何移动。”
- 同一回答里不要重复同一种图多次；优先选择最有助于理解的一张。
- 若题目需要图形辅助理解（高斯面、积分微元、受力、电路、光路等），优先画一张 `schematic`，哪怕因此省略其他交互图。
- 若用户明确要求“画图 / 可视化 / 交互演示”，优先使用最匹配的 type；没有合适 type 时再用 `schematic` 或 `plot`。
- 使用 `schematic` 时不要把大段文字塞进图中；文字标注要短，坐标和线段经过设计，避免标签重叠或超出画布。

### 重点方框：`keybox` 围栏（GPT 风格公式重点框）

围栏内容必须是**单个合法 JSON 对象**（也支持直接写数组）：

```json
{"title":"关键结论","items":[{"label":"临界值","formula":"t* = invT(0.975, 15) ≈ 2.131","note":"自由度 df = n − 1 = 15"}]}
```

- `items` 为 1–4 项（也可用 `steps` 代替 `items`）；每项可含 `label`、`formula`、`note`，其中 `formula` 和 `note` 至少有一个。
- 渲染效果模仿 ChatGPT 的公式重点框：**居中、细边框、透明底、数学衬线字体**。**每个 keybox 最好只放 1 个最核心的公式**（同组公式最多 2–3 项），`label`、`note` 保持简短或省略；不要写长段落、编号清单或装饰性标题。
- 用于：最关键的一条公式、核心结论、最终答案或高频易错关系。**少而精**：只有最值得记住的公式才加框；普通中间步骤用正文说明即可，不要每一步都加框。一个回答最多 4 个方框。
- 公式优先用纯文本与 Unicode 记号：`≈ ≤ ≥ ≠ π θ α μ σ ρ λ ω Δ ∮ ∫ √ × · ± ∞ →`，上下标用 `^` 与 `_`（如 `t^*`、`x^2`、`f_k`）。不要使用反斜杠 LaTeX 命令，JSON 中容易转义出错。
- 方框本身已有细边框与居中样式，框内不要再写 Markdown 标题、粗体或重复的“重点”字样。
- 简短结论也可写成 `{"title":"注意","items":[{"formula":"f_k = μ_k N","note":"动摩擦力的方向与相对运动方向相反"}]}`。

### 组合示例（统计：置信区间）

讲解“95% 置信区间”时可以这样组织：

先看标准正态分布下 95% 的面积落在哪里：

```visual
{"type":"normal","title":"标准正态分布与 95% 置信区间","mu":0,"sigma":1,"central":0.95,"xMin":-4,"xMax":4,"showMu":true}
```

由对称性，两侧各留 2.5% 的尾部面积，因此查表或计算得到临界值：

```keybox
{"title":"关键结论","items":[{"label":"临界值","formula":"z* ≈ 1.960","note":"对应 95% 双侧置信水平，单侧尾部面积 α/2 = 0.025"},{"label":"置信区间","formula":"x̄ ± z* · s/√n","note":"其中 s/√n 是样本均值的标准误"}]}
```

如果样本量较小且总体标准差未知，就把 `z*` 换成自由度 `df = n − 1` 的 `t*`，可以用下面的计算器查看：

```visual
{"type":"critical","mode":"t","confidence":0.95,"n":16,"title":"t* 临界值计算器"}
```

之后继续用文字解释每个符号的含义、适用条件和常见错误。

### 示意图示例（物理：带电圆柱的高斯面 r < R）

当题目需要画高斯面示意图时，可以这样写（坐标可自行调整，但应保留：圆柱轮廓、虚线高斯面、E 箭头、R/r/L 标注、图例）：

```visual
{"type":"schematic","title":"带电圆柱的高斯面（r < R）","width":900,"height":620,"caption":"高斯面取在圆柱内部（r < R）时，只有侧面有电通量。","legend":[{"color":"white","label":"带电圆柱"},{"color":"blue","label":"高斯面"},{"color":"green","label":"电场（正电荷）"}],"elements":[{"kind":"rect","x":210,"y":135,"w":480,"h":330,"fill":"rgba(160,175,200,.04)"},{"kind":"ellipse","cx":210,"cy":300,"rx":58,"ry":165,"stroke":"white","strokeWidth":4},{"kind":"ellipse","cx":690,"cy":300,"rx":58,"ry":165,"stroke":"white","strokeWidth":4},{"kind":"line","x1":210,"y1":135,"x2":690,"y2":135,"stroke":"white","width":4},{"kind":"line","x1":210,"y1":465,"x2":690,"y2":465,"stroke":"white","width":4},{"kind":"line","x1":210,"y1":300,"x2":210,"y2":135,"stroke":"white","width":4},{"kind":"text","x":234,"y":196,"text":"R","size":34,"color":"white","anchor":"start"},{"kind":"line","x1":92,"y1":300,"x2":822,"y2":300,"stroke":"lightgray","width":2,"dash":"10 10","opacity":0.65},{"kind":"rect","x":310,"y":188,"w":300,"h":224,"fill":"rgba(80,110,255,.17)"},{"kind":"ellipse","cx":310,"cy":300,"rx":40,"ry":112,"stroke":"blue","strokeWidth":4,"dash":"12 9","fill":"rgba(80,110,255,.10)"},{"kind":"ellipse","cx":610,"cy":300,"rx":40,"ry":112,"stroke":"blue","strokeWidth":4,"dash":"12 9","fill":"rgba(80,110,255,.10)"},{"kind":"line","x1":310,"y1":188,"x2":610,"y2":188,"stroke":"blue","width":4,"dash":"12 9"},{"kind":"line","x1":310,"y1":412,"x2":610,"y2":412,"stroke":"blue","width":4,"dash":"12 9"},{"kind":"line","x1":610,"y1":300,"x2":610,"y2":188,"stroke":"blue","width":4},{"kind":"text","x":630,"y":236,"text":"r","size":30,"color":"blue","anchor":"start"},{"kind":"arrow","x1":340,"y1":188,"x2":340,"y2":82,"color":"green","width":5,"head":18},{"kind":"arrow","x1":460,"y1":188,"x2":460,"y2":82,"color":"green","width":5,"head":18},{"kind":"arrow","x1":580,"y1":188,"x2":580,"y2":82,"color":"green","width":5,"head":18},{"kind":"arrow","x1":340,"y1":412,"x2":340,"y2":518,"color":"green","width":5,"head":18},{"kind":"arrow","x1":460,"y1":412,"x2":460,"y2":518,"color":"green","width":5,"head":18},{"kind":"arrow","x1":580,"y1":412,"x2":580,"y2":518,"color":"green","width":5,"head":18},{"kind":"text","x":620,"y":94,"text":"E","size":34,"color":"green","anchor":"start"},{"kind":"line","x1":310,"y1":558,"x2":610,"y2":558,"stroke":"white","width":3},{"kind":"line","x1":310,"y1":548,"x2":310,"y2":568,"stroke":"white","width":3},{"kind":"line","x1":610,"y1":548,"x2":610,"y2":568,"stroke":"white","width":3},{"kind":"text","x":460,"y":586,"text":"L","size":30,"color":"white"}]}
```
