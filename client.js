window.__ModuleLoader__.load({
  id: 'dsh-learning-visuals',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useState, useMemo, useEffect, useRef, useCallback } = React

    const NS = 'learning-visuals'

    const DICTS = {
      zh: {
        'badge.figure': '互动例图',
        'badge.keybox': '重点方框',
        'badge.key': '重点',
        'reset': '重置',
        'copy': '复制',
        'copied': '已复制',
        'error.title': '图示数据无法解析',
        'error.hint': '请查看源数据；模型下一次应输出合法的 JSON。',
        'error.source': '查看源数据',
        'error.unknownType': '不支持的图示类型：',
        'error.render': '这张图渲染失败，已保留说明文字。',
        'figure.missing': '缺少有效的 type 字段',
        'normal.title': '正态分布',
        'normal.mu': '均值 μ',
        'normal.sigma': '标准差 σ',
        'normal.confidence': '中心面积',
        'normal.area': '阴影面积',
        'normal.zstar': '临界值 z*',
        'normal.interval': '区间',
        'critical.title': '临界值计算器',
        'critical.z': 'z* 临界值',
        'critical.t': 't* 临界值',
        'critical.confidence': '置信水平',
        'critical.sample': '样本量 n',
        'critical.df': '自由度',
        'critical.left': '左侧累计面积',
        'critical.tail': '单侧尾部面积',
        'critical.command': 'TI-84 输入指令',
        'critical.result': '临界值',
        'critical.noDf': '标准正态分布不需要自由度。',
        'critical.tDist': 't 分布',
        'critical.normalDist': '标准正态分布',
        'interval.title': '置信区间与误差界限',
        'interval.width': '区间宽度',
        'interval.me': '误差界限 ME',
        'interval.center': '中心',
        'interval.lower': '下限',
        'interval.upper': '上限',
        'plot.title': '函数图像',
        'plot.expr': '函数',
        'plot.error': '函数表达式无法解析',
        'plot.max': '最大值',
        'plot.param': '参数',
        'incline.title': '斜面与受力分析',
        'incline.angle': '倾角 θ',
        'incline.mu': '动摩擦因数 μₖ',
        'incline.mass': '质量 m (kg)',
        'incline.normal': '支持力 N',
        'incline.gravity': '重力 mg',
        'incline.friction': '摩擦力 fₖ',
        'incline.net': '沿斜面向下的合力',
        'incline.note': '图中速度 v 沿斜面向上，因此动摩擦力 fₖ 沿斜面向下。',
        'gauss.title': '带电圆柱的高斯定理',
        'gauss.step1': '原带电圆柱',
        'gauss.step2': '高斯面',
        'gauss.step3': '对称性',
        'gauss.step4': '通量与结果',
        'gauss.ratio': '高斯面半径比 r/R',
        'gauss.law': '电荷密度',
        'gauss.desc1': '圆柱内电荷按 ρ(r) = k r 分布；先确定电荷分布和圆柱半径 R。',
        'gauss.desc2': '取与圆柱同轴、半径为 r、长为 L 的圆柱形高斯面（r ≤ R）。',
        'gauss.desc3': '由轴对称性，电场沿径向；圆柱两端的端面上 E 与 dA 垂直。',
        'gauss.desc4': '只有侧面有电通量：∮E·dA = E(2πrL)。代入高斯定律得到 E(r) = k r² / (3ε₀)。',
        'gauss.radial': 'E 沿径向（轴对称）',
        'gauss.result': '结果（r ≤ R）',
        'uc.title': '单位圆与三角函数',
        'uc.angle': '角度 θ',
        'uc.cos': 'cos θ',
        'uc.sin': 'sin θ',
        'uc.point': '坐标',
        'tri.title': '直角三角形与勾股定理',
        'tri.a': '直角边 a',
        'tri.b': '直角边 b',
        'tri.c': '斜边 c',
        'tri.angle': '角 θ',
        'tri.area': '面积',
        'tri.perimeter': '周长',
        'circuit.title': '串联与并联电路',
        'circuit.series': '串联',
        'circuit.parallel': '并联',
        'circuit.mode': '连接方式',
        'circuit.voltage': '电源电压 U',
        'circuit.r1': '电阻 R1',
        'circuit.r2': '电阻 R2',
        'circuit.req': '等效电阻 Req',
        'circuit.itotal': '总电流 I',
        'circuit.u1': 'R1 分压 U1',
        'circuit.u2': 'R2 分压 U2',
        'circuit.i1': 'R1 支路电流 I1',
        'circuit.i2': 'R2 支路电流 I2',
        'circuit.power': '总功率 P',
        'circuit.noteSeries': '串联：电流处处相等，电压按电阻正比分配（U1/U2 = R1/R2）。',
        'circuit.noteParallel': '并联：各支路电压相同，电流按电阻反比分配（I1/I2 = R2/R1）。',
        'schematic.title': '物理示意图',
        'table.title': '对比表格',
        'disk.title': '带电圆盘轴线上 P 点的电场',
        'disk.r': '圆环半径 r/R',
        'disk.z': 'P 点高度 z/R',
        'disk.distance': 'OP/R',
        'disk.caption': '将圆盘分割成无数个半径为 r、厚度为 dr 的同心圆环。',
        'nl.title': '数轴与区间解集',
        'nl.a': '左端点 a',
        'nl.b': '右端点 b',
        'nl.interval': '解集',
        'nl.length': '区间长度',
        'nl.endpoints': '端点',
        'nl.type': '区间类型',
        'nl.legendClosed': '实心端点 = 闭（包含该值）',
        'nl.legendOpen': '空心端点 = 开（不包含该值）',
        'lt.title': '矩阵线性变换',
        'lt.a': 'a（左上）',
        'lt.b': 'b（右上）',
        'lt.c': 'c（左下）',
        'lt.d': 'd（右下）',
        'lt.vx': '向量 x 分量',
        'lt.vy': '向量 y 分量',
        'lt.det': 'det = ad − bc',
        'lt.areaScale': '面积缩放 |det|',
        'lt.image': 'A·v',
        'lt.status': '状态',
        'lt.singular': '奇异（不可逆）',
        'lt.reversible': '可逆',
        'lt.flip': '可逆 · 翻转定向',
        'lt.le1': 'A·e₁（矩阵第 1 列）',
        'lt.le2': 'A·e₂（矩阵第 2 列）',
        'lt.lav': 'A·v（变换后的向量）',
        'lt.lv': 'v（原向量）',
        'lt.lsq': 'A（单位正方形）',
        'vd.title': '平面向量的正交分解',
        'vd.magnitude': '模长 |v|',
        'vd.angle': '方向角 θ',
        'vd.check': 'vx² + vy² = |v|²',
        'pt.title': '概率树与贝叶斯',
        'pt.total': '总体',
        'pt.prior': '先验 P(A)',
        'pt.sensitivity': '灵敏度 P(+|A)',
        'pt.falsePositive': '假阳性 P(+|¬A)',
        'pt.posterior': 'P(A|+)',
        'pt.posRate': 'P(+)',
        'pt.negPosterior': 'P(A|−)',
        'pt.joint': '联合概率',
        'pt.truePos': '真阳性',
        'pt.falsePos': '假阳性',
        'pt.falseNeg': '假阴性',
        'pt.trueNeg': '真阴性',
        'pt.widthLegend': '线宽 ∝ 分支概率',
        'key.defaultTitle': '关键结论',
        'key.step': '步骤',
        'settings.title': '图解学习',
        'settings.subtitle': '在回答里自动生成互动例图、物理 / 数学示意图和重点方框。',
        'settings.section.output': '输出内容',
        'settings.section.prompt': '提示词与数量限制',
        'settings.section.update': '更新检查',
        'settings.promptEnabled.label': '注入学习提示词',
        'settings.promptEnabled.desc': '开启后，模型会在讲解和解题时自动输出 visual / schematic / keybox 块。',
        'settings.renderInteractive.label': '渲染例图与表格',
        'settings.renderInteractive.desc': 'normal、critical、interval、plot、incline、gaussCylinder、unitCircle、triangle、chargedDisk、compareTable，以及 substitution、riemannSum、numberLine、linearTransform、vectorDecompose、circuit、reactionEnergy、probabilityTree、arrayTrace、truthTable。',
        'settings.renderSchematic.label': '渲染静态示意图',
        'settings.renderSchematic.desc': 'schematic / ```schematic：高斯面、受力图、圆盘分割、电路、光路等。',
        'settings.renderKeybox.label': '渲染重点方框',
        'settings.renderKeybox.desc': 'keybox：突出关键公式、步骤、结论与易错点。',
        'settings.maxVisuals.label': '每次最多图示数',
        'settings.maxVisuals.desc': '写入提示词，约束模型每次回答的 visual 数量。',
        'settings.maxKeyboxes.label': '每次最多方框数',
        'settings.maxKeyboxes.desc': '写入提示词，约束模型每次回答的 keybox 数量。',
        'settings.preferSchematic.label': '物理题优先示意图',
        'settings.preferSchematic.desc': '需要画图理解时，优先输出带标注的 schematic。',
        'settings.autoCheck.label': '自动检查更新',
        'settings.autoCheck.desc': '打开设置页时自动访问 GitHub Releases 检查新版本。',
        'settings.save': '保存设置',
        'settings.saving': '保存中…',
        'settings.reset': '恢复默认',
        'settings.saved': '设置已保存',
        'settings.dirty': '有未保存的修改',
        'settings.saveFailed': '保存失败：',
        'settings.rejected': '保存被拒绝，请刷新后重试。',
        'settings.loading': '正在读取配置…',
        'settings.unavailable': '当前版本没有提供配置服务，无法编辑设置。',
        'settings.readonly': '当前配置为只读。',
        'settings.currentVersion': '当前版本',
        'settings.latestVersion': '最新版本',
        'settings.checkUpdate': '检查更新',
        'settings.checking': '正在检查…',
        'settings.latest': '已是最新版本',
        'settings.updateAvailable': '发现新版本',
        'settings.checkFailed': '检查失败：',
        'settings.noRelease': '暂未找到 Release 信息',
        'settings.releasePage': 'Release 页面',
        'settings.githubRepo': 'GitHub 仓库',
        'settings.checkedAt': '上次检查：',
        'settings.footnote': '设置会写入 DSH profile 配置，提示词与渲染层即时生效，无需重启。',
        'settings.summary': 'v1.4.0 · 21 种图示 / 表格 / 示意图 / 重点方框 · 可在插件页配置',
        'sub.title': '定积分换元：换限对照',
        'sub.wrong': '错误写法',
        'sub.correct': '正确写法',
        'sub.mapping': 'x → u 映射',
        'sub.layout': '布局',
        'sub.layoutStack': '上下对照',
        'sub.layoutSide': '左右并排',
        'sub.hideCorrect': '遮住正确写法',
        'sub.showCorrect': '显示正确写法',
        'sub.hideHint': '先自己写出换限后的上下限，再点「显示正确写法」核对。',
        'sub.quiz': '自测',
        'sub.quizHidden': '已遮住',
        'sub.quizShown': '显示答案',
        'sub.pairs': '映射',
        'sub.pairUnit': '组',
        'sub.selected': '当前核对',
        'sub.pickHint': '点选一行核对',
        'sub.noPairs': '未提供 x → u 的对应值',
      },
      en: {
        'badge.figure': 'Interactive figure',
        'badge.keybox': 'Key box',
        'badge.key': 'Key',
        'reset': 'Reset',
        'copy': 'Copy',
        'copied': 'Copied',
        'error.title': 'Could not parse figure data',
        'error.hint': 'Open the source below; the next answer should use valid JSON.',
        'error.source': 'Show source',
        'error.unknownType': 'Unsupported figure type: ',
        'error.render': 'This figure failed to render.',
        'figure.missing': 'Missing a valid type field',
        'normal.title': 'Normal distribution',
        'normal.mu': 'Mean μ',
        'normal.sigma': 'Standard deviation σ',
        'normal.confidence': 'Central area',
        'normal.area': 'Shaded area',
        'normal.zstar': 'Critical value z*',
        'normal.interval': 'Interval',
        'critical.title': 'Critical value calculator',
        'critical.z': 'z* critical value',
        'critical.t': 't* critical value',
        'critical.confidence': 'Confidence level',
        'critical.sample': 'Sample size n',
        'critical.df': 'Degrees of freedom',
        'critical.left': 'Left cumulative area',
        'critical.tail': 'One-tail area',
        'critical.command': 'TI-84 command',
        'critical.result': 'Critical value',
        'critical.noDf': 'The standard normal needs no degrees of freedom.',
        'critical.tDist': 't distribution',
        'critical.normalDist': 'Standard normal',
        'interval.title': 'Confidence interval and margin of error',
        'interval.width': 'Width',
        'interval.me': 'Margin of error ME',
        'interval.center': 'Center',
        'interval.lower': 'Lower',
        'interval.upper': 'Upper',
        'plot.title': 'Function plot',
        'plot.expr': 'Function',
        'plot.error': 'Could not parse the function expression',
        'plot.max': 'Maximum',
        'plot.param': 'Parameter',
        'incline.title': 'Inclined plane and forces',
        'incline.angle': 'Angle θ',
        'incline.mu': 'Kinetic friction μₖ',
        'incline.mass': 'Mass m (kg)',
        'incline.normal': 'Normal N',
        'incline.gravity': 'Weight mg',
        'incline.friction': 'Friction fₖ',
        'incline.net': 'Down-slope force',
        'incline.note': 'The velocity v points up the slope, so kinetic friction fₖ points down the slope.',
        'gauss.title': 'Gauss’s law for a charged cylinder',
        'gauss.step1': 'Charged cylinder',
        'gauss.step2': 'Gaussian surface',
        'gauss.step3': 'Symmetry',
        'gauss.step4': 'Flux and result',
        'gauss.ratio': 'Gaussian radius ratio r/R',
        'gauss.law': 'Charge density',
        'gauss.desc1': 'Charge is distributed as ρ(r) = k r; start with the charge distribution and radius R.',
        'gauss.desc2': 'Choose a coaxial cylindrical Gaussian surface of radius r and length L (r ≤ R).',
        'gauss.desc3': 'By axial symmetry E is radial; on both end caps E is perpendicular to dA.',
        'gauss.desc4': 'Only the curved side contributes: ∮E·dA = E(2πrL). Gauss’s law gives E(r) = k r² / (3ε₀).',
        'gauss.radial': 'E is radial (axial symmetry)',
        'gauss.result': 'Result (r ≤ R)',
        'uc.title': 'Unit circle and trigonometry',
        'uc.angle': 'Angle θ',
        'uc.cos': 'cos θ',
        'uc.sin': 'sin θ',
        'uc.point': 'Point',
        'tri.title': 'Right triangle and Pythagoras',
        'tri.a': 'Leg a',
        'tri.b': 'Leg b',
        'tri.c': 'Hypotenuse c',
        'tri.angle': 'Angle θ',
        'tri.area': 'Area',
        'tri.perimeter': 'Perimeter',
        'circuit.title': 'Series and parallel circuits',
        'circuit.series': 'Series',
        'circuit.parallel': 'Parallel',
        'circuit.mode': 'Connection',
        'circuit.voltage': 'Voltage U',
        'circuit.r1': 'Resistor R1',
        'circuit.r2': 'Resistor R2',
        'circuit.req': 'Equivalent resistance Req',
        'circuit.itotal': 'Total current I',
        'circuit.u1': 'Voltage across R1 U1',
        'circuit.u2': 'Voltage across R2 U2',
        'circuit.i1': 'Branch current I1',
        'circuit.i2': 'Branch current I2',
        'circuit.power': 'Total power P',
        'circuit.noteSeries': 'In series, the current is the same everywhere and voltage divides in proportion to resistance (U1/U2 = R1/R2).',
        'circuit.noteParallel': 'In parallel, both branches share the same voltage and current divides inversely with resistance (I1/I2 = R2/R1).',
        'schematic.title': 'Physics schematic',
        'table.title': 'Comparison table',
        'disk.title': 'Electric field on the axis of a charged disk',
        'disk.r': 'Ring radius r/R',
        'disk.z': 'Height z/R',
        'disk.distance': 'OP/R',
        'disk.caption': 'Split the disk into concentric rings of radius r and thickness dr.',
        'nl.title': 'Number line and interval solution',
        'nl.a': 'Left endpoint a',
        'nl.b': 'Right endpoint b',
        'nl.interval': 'Solution set',
        'nl.length': 'Interval length',
        'nl.endpoints': 'Endpoints',
        'nl.type': 'Interval type',
        'nl.legendClosed': 'Filled endpoint = closed (included)',
        'nl.legendOpen': 'Hollow endpoint = open (excluded)',
        'lt.title': 'Linear transformation (2×2 matrix)',
        'lt.a': 'a (top-left)',
        'lt.b': 'b (top-right)',
        'lt.c': 'c (bottom-left)',
        'lt.d': 'd (bottom-right)',
        'lt.vx': 'Vector x-component',
        'lt.vy': 'Vector y-component',
        'lt.det': 'det = ad − bc',
        'lt.areaScale': 'Area scale |det|',
        'lt.image': 'A·v',
        'lt.status': 'Status',
        'lt.singular': 'Singular (not invertible)',
        'lt.reversible': 'Invertible',
        'lt.flip': 'Invertible · orientation reversed',
        'lt.le1': 'A·e₁ (column 1)',
        'lt.le2': 'A·e₂ (column 2)',
        'lt.lav': 'A·v (image of v)',
        'lt.lv': 'v (original vector)',
        'lt.lsq': 'A (unit square)',
        'vd.title': 'Orthogonal decomposition of a vector',
        'vd.magnitude': 'Magnitude |v|',
        'vd.angle': 'Direction angle θ',
        'vd.check': 'vx² + vy² = |v|²',
        'pt.title': 'Probability tree & Bayes',
        'pt.total': 'Population',
        'pt.prior': 'Prior P(A)',
        'pt.sensitivity': 'Sensitivity P(+|A)',
        'pt.falsePositive': 'False positive P(+|¬A)',
        'pt.posterior': 'P(A|+)',
        'pt.posRate': 'P(+)',
        'pt.negPosterior': 'P(A|−)',
        'pt.joint': 'Joint probability',
        'pt.truePos': 'True positive',
        'pt.falsePos': 'False positive',
        'pt.falseNeg': 'False negative',
        'pt.trueNeg': 'True negative',
        'pt.widthLegend': 'Line width ∝ branch probability',
        'key.defaultTitle': 'Key takeaway',
        'key.step': 'Step',
        'settings.title': 'Learning Visuals',
        'settings.subtitle': 'Interactive figures, physics / math schematics and key boxes for answers.',
        'settings.section.output': 'Outputs',
        'settings.section.prompt': 'Prompt & limits',
        'settings.section.update': 'Updates',
        'settings.promptEnabled.label': 'Inject learning prompt',
        'settings.promptEnabled.desc': 'Let the model automatically emit visual / schematic / keybox blocks in explanations and solutions.',
        'settings.renderInteractive.label': 'Render figures & tables',
        'settings.renderInteractive.desc': 'normal, critical, interval, plot, incline, gaussCylinder, unitCircle, triangle, chargedDisk, compareTable, substitution, riemannSum, numberLine, linearTransform, vectorDecompose, circuit, reactionEnergy, probabilityTree, arrayTrace, truthTable.',
        'settings.renderSchematic.label': 'Render schematics',
        'settings.renderSchematic.desc': 'schematic / ```schematic: Gaussian surfaces, force diagrams, disk rings, circuits, optics and more.',
        'settings.renderKeybox.label': 'Render key boxes',
        'settings.renderKeybox.desc': 'keybox: highlight key formulas, steps, answers and pitfalls.',
        'settings.maxVisuals.label': 'Max figures per answer',
        'settings.maxVisuals.desc': 'Written into the prompt as a limit for visual blocks.',
        'settings.maxKeyboxes.label': 'Max key boxes per answer',
        'settings.maxKeyboxes.desc': 'Written into the prompt as a limit for keybox blocks.',
        'settings.preferSchematic.label': 'Prefer schematics for physics',
        'settings.preferSchematic.desc': 'When a diagram helps, prioritize annotated schematic drawings.',
        'settings.autoCheck.label': 'Check updates automatically',
        'settings.autoCheck.desc': 'Check GitHub Releases when opening this settings page.',
        'settings.save': 'Save settings',
        'settings.saving': 'Saving…',
        'settings.reset': 'Reset to defaults',
        'settings.saved': 'Settings saved',
        'settings.dirty': 'Unsaved changes',
        'settings.saveFailed': 'Save failed: ',
        'settings.rejected': 'The save was rejected; refresh and try again.',
        'settings.loading': 'Loading configuration…',
        'settings.unavailable': 'The configuration service is unavailable in this host.',
        'settings.readonly': 'Configuration is read-only.',
        'settings.currentVersion': 'Current version',
        'settings.latestVersion': 'Latest version',
        'settings.checkUpdate': 'Check for updates',
        'settings.checking': 'Checking…',
        'settings.latest': 'You are on the latest version',
        'settings.updateAvailable': 'Update available',
        'settings.checkFailed': 'Check failed: ',
        'settings.noRelease': 'No release information found',
        'settings.releasePage': 'Release page',
        'settings.githubRepo': 'GitHub repository',
        'settings.checkedAt': 'Last checked: ',
        'settings.footnote': 'Settings are saved to the DSH profile; prompt and renderers update live without restarting.',
        'settings.summary': 'v1.4.0 · 21 visual types, schematics & keyboxes',
        'sub.title': 'Integration by substitution: changing the limits',
        'sub.wrong': 'Incorrect',
        'sub.correct': 'Correct',
        'sub.mapping': 'x → u mapping',
        'sub.layout': 'Layout',
        'sub.layoutStack': 'Stacked',
        'sub.layoutSide': 'Side by side',
        'sub.hideCorrect': 'Hide correct form',
        'sub.showCorrect': 'Show correct form',
        'sub.hideHint': 'Work out the new limits yourself, then reveal the correct form.',
        'sub.quiz': 'Self-test',
        'sub.quizHidden': 'Hidden',
        'sub.quizShown': 'Answer shown',
        'sub.pairs': 'Mappings',
        'sub.pairUnit': 'pairs',
        'sub.selected': 'Checking',
        'sub.pickHint': 'Click a row',
        'sub.noPairs': 'No x → u pairs provided',
      },
    }

    function L(t, key) {
      try {
        if (typeof t === 'function') {
          const s = t(key)
          if (typeof s === 'string' && s !== '' && s !== key) return s
        }
      } catch (e) { /* fall through */ }
      return DICTS.zh[key] || key
    }

    const PLUGIN_VERSION = '1.4.0'
    const PACKAGE_NAME = 'dsh-learning-visuals'
    const ROW_ID = 'learning-visuals'
    const ROW_CONFIG_KEY = PACKAGE_NAME + '#' + ROW_ID
    const UPDATE_REPO = 'M1ler-09/dsh-learning-visuals'
    const SETTING_KEYS = [
      'promptEnabled', 'renderInteractive', 'renderSchematic', 'renderKeybox',
      'maxVisuals', 'maxKeyboxes', 'preferSchematic', 'autoCheckUpdates',
    ]

    function normalizeSettings(value) {
      const src = value && typeof value === 'object' && !Array.isArray(value) ? value : {}
      const bool = (key, fallback) => (typeof src[key] === 'boolean' ? src[key] : fallback)
      const int = (key, fallback, min, max) => {
        const n = Number(src[key])
        return Number.isFinite(n) ? Math.min(max, Math.max(min, Math.round(n))) : fallback
      }
      return {
        promptEnabled: bool('promptEnabled', true),
        renderInteractive: bool('renderInteractive', true),
        renderSchematic: bool('renderSchematic', true),
        renderKeybox: bool('renderKeybox', true),
        maxVisuals: int('maxVisuals', 2, 1, 4),
        maxKeyboxes: int('maxKeyboxes', 4, 1, 6),
        preferSchematic: bool('preferSchematic', true),
        autoCheckUpdates: bool('autoCheckUpdates', true),
      }
    }

    function makeConfigState() {
      const state = {
        value: normalizeSettings({}),
        listeners: new Set(),
        form: null,
        unsubscribe: null,
        getSnapshot() { return state.value },
        subscribe(listener) {
          state.listeners.add(listener)
          return () => { state.listeners.delete(listener) }
        },
      }
      return state
    }
    const configState = makeConfigState()

    function attachConfigForm(form) {
      if (!form || typeof form.getSnapshot !== 'function') return
      if (configState.unsubscribe) {
        try { configState.unsubscribe() } catch (e) { /* ignore */ }
        configState.unsubscribe = null
      }
      configState.form = form
      const sync = () => {
        let snap
        try { snap = form.getSnapshot() } catch (e) { return }
        if (!snap || snap.status === 'loading') return
        const next = normalizeSettings(snap.value)
        if (JSON.stringify(next) === JSON.stringify(configState.value)) return
        configState.value = next
        configState.listeners.forEach((listener) => {
          try { listener() } catch (e) { /* ignore */ }
        })
      }
      sync()
      if (typeof form.subscribe === 'function') configState.unsubscribe = form.subscribe(sync)
    }

    const useSyncExternalStore = typeof React.useSyncExternalStore === 'function'
      ? (subscribe, getSnapshot, getServerSnapshot) => React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
      : (subscribe, getSnapshot) => {
          const [snap, setSnap] = useState(getSnapshot)
          useEffect(() => subscribe(() => setSnap(getSnapshot())), [subscribe, getSnapshot])
          return snap
        }
    function useConfigSettings() {
      return useSyncExternalStore(configState.subscribe, configState.getSnapshot, configState.getSnapshot)
    }

    const CSS = `
.lv-card{margin:16px 0;border:1px solid var(--dsw-alias-border-l1,rgba(140,160,200,.22));border-radius:16px;background:var(--dsw-alias-bg-layer-1,#181b22);color:var(--dsw-alias-label-primary,#eef2f8);overflow:hidden;box-shadow:0 1px 2px rgba(0,0,0,.12);font-size:13px;line-height:1.55}
.lv-card *{box-sizing:border-box}
.lv-head{display:flex;flex-direction:column;gap:5px;padding:14px 16px 0}
.lv-badge{display:inline-flex;align-items:center;gap:6px;align-self:flex-start;padding:3px 9px;border-radius:999px;background:rgba(91,140,255,.14);color:var(--dsw-alias-brand-primary,#6f9dff);font-size:11px;font-weight:650;letter-spacing:.04em;line-height:1.5}
.lv-badge svg{display:block}
.lv-title{font-size:16px;font-weight:650;letter-spacing:.005em}
.lv-caption{font-size:12.5px;color:var(--dsw-alias-label-secondary,#98a4bb)}
.lv-stage{margin:12px 14px 0;border-radius:12px;border:1px solid rgba(118,146,214,.22);overflow:hidden;background:#0b0f17}
.lv-stage svg{display:block;width:100%;height:auto}
.lv-stage-error{padding:20px 18px;background:rgba(229,72,77,.08);border-color:rgba(229,72,77,.28)}
.lv-stage-error .lv-error-title{font-size:14px;font-weight:650;color:var(--dsw-alias-label-primary,#eef2f8)}
.lv-stage-error .lv-error-hint{margin-top:4px;font-size:12.5px;color:var(--dsw-alias-label-secondary,#98a4bb);font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;word-break:break-word}
.lv-controls{display:flex;flex-direction:column;gap:10px;padding:12px 16px 4px}
.lv-row{display:grid;grid-template-columns:132px minmax(0,1fr) 68px;align-items:center;gap:10px}
.lv-label{font-size:12.5px;color:var(--dsw-alias-label-secondary,#98a4bb);line-height:1.35}
.lv-value{font-size:12.5px;text-align:right;color:var(--dsw-alias-label-primary,#eef2f8);font-variant-numeric:tabular-nums;white-space:nowrap}
.lv-slider{width:100%;height:18px;margin:0;appearance:none;-webkit-appearance:none;background:transparent;cursor:pointer}
.lv-slider::-webkit-slider-runnable-track{height:4px;border-radius:999px;background:rgba(130,150,195,.28)}
.lv-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:16px;height:16px;margin-top:-6px;border-radius:50%;background:var(--dsw-alias-brand-primary,#6f9dff);border:2px solid var(--dsw-alias-bg-layer-1,#181b22);box-shadow:0 0 0 1px rgba(111,157,255,.6)}
.lv-slider::-moz-range-track{height:4px;border-radius:999px;background:rgba(130,150,195,.28)}
.lv-slider::-moz-range-thumb{width:13px;height:13px;border-radius:50%;background:var(--dsw-alias-brand-primary,#6f9dff);border:2px solid var(--dsw-alias-bg-layer-1,#181b22)}
.lv-slider:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#6f9dff);outline-offset:3px;border-radius:6px}
.lv-btn-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.lv-btn{appearance:none;border:1px solid var(--dsw-alias-border-l1,rgba(140,160,200,.28));background:var(--dsw-alias-bg-layer-2,rgba(130,150,195,.08));color:var(--dsw-alias-label-primary,#eef2f8);border-radius:9px;padding:6px 11px;font:inherit;font-size:12.5px;font-weight:560;line-height:1.35;cursor:pointer;transition:background .15s ease,border-color .15s ease,color .15s ease}
.lv-btn:hover{background:rgba(111,157,255,.14);border-color:rgba(111,157,255,.45)}
.lv-btn:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#6f9dff);outline-offset:2px}
.lv-btn[data-active="true"]{background:rgba(111,157,255,.2);border-color:rgba(111,157,255,.6);color:var(--dsw-alias-label-primary,#eef2f8)}
.lv-btn.lv-reset{color:var(--dsw-alias-label-secondary,#98a4bb)}
.lv-tabs{display:inline-flex;flex-wrap:wrap;gap:3px;padding:3px;border-radius:11px;border:1px solid var(--dsw-alias-border-l1,rgba(140,160,200,.18));background:rgba(130,150,195,.08);align-self:flex-start;max-width:100%}
.lv-tab{appearance:none;border:0;background:transparent;color:var(--dsw-alias-label-secondary,#98a4bb);border-radius:8px;padding:6px 11px;font:inherit;font-size:12.5px;font-weight:600;line-height:1.35;cursor:pointer;white-space:nowrap}
.lv-tab:hover{color:var(--dsw-alias-label-primary,#eef2f8)}
.lv-tab[data-active="true"]{background:rgba(111,157,255,.22);color:var(--dsw-alias-label-primary,#eef2f8);box-shadow:inset 0 0 0 1px rgba(111,157,255,.48)}
.lv-tab:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#6f9dff);outline-offset:2px}
.lv-readout{display:flex;flex-wrap:wrap;gap:8px;padding:6px 16px 14px}
.lv-chip{display:inline-flex;align-items:baseline;gap:6px;padding:5px 9px;border-radius:9px;border:1px solid rgba(130,150,195,.18);background:rgba(130,150,195,.07);font-size:12px;color:var(--dsw-alias-label-secondary,#98a4bb);line-height:1.45}
.lv-chip strong{font-weight:650;color:var(--dsw-alias-label-primary,#eef2f8);font-variant-numeric:tabular-nums}
.lv-note{margin:2px 16px 14px;padding:10px 12px;border-radius:10px;background:rgba(130,150,195,.07);border:1px solid rgba(130,150,195,.14);font-size:12.5px;color:var(--dsw-alias-label-secondary,#98a4bb)}
.lv-formula-strip{margin:0 16px 14px;padding:11px 13px;border-radius:11px;border:1px solid rgba(255,180,84,.42);background:rgba(255,180,84,.07);font-size:15px;line-height:1.65;color:var(--dsw-alias-label-primary,#eef2f8)}
.lv-input-row{display:flex;flex-direction:column;gap:5px}
.lv-input{width:100%;padding:9px 12px;border-radius:10px;border:1px solid var(--dsw-alias-border-l1,rgba(140,160,200,.28));background:var(--dsw-alias-bg-layer-2,rgba(130,150,195,.08));color:var(--dsw-alias-label-primary,#eef2f8);font:inherit;font-size:14px;line-height:1.4;outline:none}
.lv-input:focus{border-color:var(--dsw-alias-brand-primary,#6f9dff);box-shadow:0 0 0 2px rgba(111,157,255,.18)}
.lv-kv{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:8px 0;border-top:1px solid var(--dsw-alias-border-l1,rgba(140,160,200,.14));font-size:12.5px;color:var(--dsw-alias-label-secondary,#98a4bb)}
.lv-kv strong{font-weight:650;color:var(--dsw-alias-label-primary,#eef2f8);font-variant-numeric:tabular-nums}
.lv-metrics{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 18px;padding-top:4px}
.lv-metric{display:flex;flex-direction:column;gap:2px}
.lv-metric-label{font-size:11.5px;color:var(--dsw-alias-label-secondary,#98a4bb)}
.lv-metric-value{font-size:21px;font-weight:650;letter-spacing:-.01em;font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-primary,#eef2f8)}
.lv-result-row{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;padding-top:2px}
.lv-result-label{font-size:12.5px;color:var(--dsw-alias-label-secondary,#98a4bb)}
.lv-result{font-size:24px;font-weight:700;letter-spacing:-.01em;font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-primary,#eef2f8)}
.lv-command{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:11px;border:1px solid var(--dsw-alias-border-l1,rgba(140,160,200,.24));background:var(--dsw-alias-bg-layer-2,rgba(130,150,195,.06))}
.lv-command-label{font-size:11px;color:var(--dsw-alias-label-secondary,#98a4bb);margin-bottom:2px}
.lv-command-code{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:16px;font-weight:600;color:var(--dsw-alias-label-primary,#eef2f8);word-break:break-all}
.lv-keybox{margin:14px 0;display:flex;flex-direction:column;align-items:center;gap:10px}
.lv-keybox-head{display:flex;align-items:center;justify-content:center;gap:6px;font-size:11.5px;font-weight:600;letter-spacing:.04em;color:var(--dsw-alias-label-secondary,#98a4bb)}
.lv-keybox-item{display:flex;flex-direction:column;align-items:center;text-align:center;max-width:100%;border:1px solid var(--dsw-alias-border-l2,rgba(178,192,220,.52));border-radius:8px;padding:8px 18px;background:transparent;box-shadow:none}
.lv-keybox-label{font-size:10.5px;font-weight:650;letter-spacing:.06em;color:var(--dsw-alias-label-secondary,#98a4bb);line-height:1.4;margin-bottom:2px}
.lv-keybox-formula{font-family:"Cambria Math","STIX Two Math","Times New Roman",Georgia,serif;font-size:19px;line-height:1.55;color:var(--dsw-alias-label-primary,#eef2f8);padding:1px 0}
.lv-keybox-note{font-size:12px;line-height:1.5;color:var(--dsw-alias-label-secondary,#98a4bb);margin-top:3px}
.lv-error-card{margin:16px 0;padding:12px 14px;border-radius:14px;border:1px solid rgba(229,72,77,.35);background:rgba(229,72,77,.07)}
.lv-error-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px}
.lv-error-title{font-size:14px;font-weight:650;color:var(--dsw-alias-label-primary,#eef2f8)}
.lv-error-hint{font-size:12.5px;color:var(--dsw-alias-label-secondary,#98a4bb)}
.lv-error-details{margin-top:8px;font-size:12px;color:var(--dsw-alias-label-secondary,#98a4bb)}
.lv-error-details summary{cursor:pointer;user-select:none}
.lv-error-details pre{margin:8px 0 0;padding:10px;border-radius:9px;background:rgba(0,0,0,.25);color:var(--dsw-alias-label-primary,#eef2f8);white-space:pre-wrap;word-break:break-word;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;max-height:220px;overflow:auto}
.lv-math{font-family:"Cambria Math","STIX Two Math","Times New Roman",Georgia,serif;font-size:1em;line-height:1.35;white-space:normal}
.lv-math sup,.lv-math sub{font-size:.68em;line-height:0}
.lv-math .lv-frac{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 .18em;line-height:1.12;font-size:.92em}
.lv-math .lv-frac-n{border-bottom:1px solid currentColor;padding:0 .22em .06em}
.lv-math .lv-frac-d{padding:.06em .22em 0}
.lv-math .lv-sqrt{display:inline-flex;align-items:baseline;gap:.04em}
.lv-math .lv-sqrt-x{border-top:1px solid currentColor;padding:0 .12em;margin-top:.05em}
.lv-math .lv-vec{position:relative;display:inline-block}
.lv-math .lv-vec::after{content:"→";position:absolute;left:0;right:0;top:-.72em;text-align:center;font-size:.72em;line-height:1}
.lv-legend{display:flex;flex-wrap:wrap;gap:10px 16px;padding:0 16px 12px;font-size:12px;color:var(--dsw-alias-label-secondary,#98a4bb)}
.lv-legend span{display:inline-flex;align-items:center;gap:6px}
.lv-dot{display:inline-block;width:9px;height:9px;border-radius:50%}
.lv-figure-foot{display:flex;flex-direction:column;gap:8px;padding:12px 16px 14px}
.lv-figure-legend{display:flex;flex-wrap:wrap;gap:8px 16px;font-size:12.5px;color:var(--dsw-alias-label-secondary,#98a4bb)}
.lv-figure-legend span{display:inline-flex;align-items:center;gap:6px}
.lv-figure-legend .lv-dot{width:10px;height:10px;border-radius:3px}
.lv-figure-caption{font-size:13px;line-height:1.55;color:var(--dsw-alias-label-secondary,#98a4bb)}
.lv-table-stage{margin:12px 14px 0;border-radius:12px;border:1px solid rgba(118,146,214,.22);background:#0b0f17;overflow:hidden;padding:6px 6px 4px}
.lv-table-scroll{overflow-x:auto;width:100%}
.lv-table{width:100%;border-collapse:collapse;min-width:460px;color:#eef2f6;font-size:13.5px;line-height:1.45}
.lv-table th,.lv-table td{padding:12px 16px;text-align:center;vertical-align:middle;border-bottom:1px solid rgba(160,175,200,.14)}
.lv-table thead th{font-size:14px;font-weight:650;color:#f4f7fd;border-bottom:1px solid rgba(160,175,200,.28);white-space:nowrap}
.lv-table th:first-child,.lv-table td:first-child{text-align:left;color:#d8e1f0;font-weight:500;width:28%}
.lv-table tbody tr:last-child td{border-bottom:0}
.lv-table .lv-math{font-size:16px}
.lv-table-stage .lv-figure-foot{padding:8px 10px 8px}
@media (max-width:560px){
  .lv-row{grid-template-columns:92px minmax(0,1fr) 56px;gap:8px}
  .lv-controls,.lv-head{padding-left:12px;padding-right:12px}
  .lv-readout{padding-left:12px;padding-right:12px}
  .lv-stage,.lv-note,.lv-formula-strip{margin-left:10px;margin-right:10px}
  .lv-title{font-size:15px}
  .lv-result{font-size:21px}
}
@media (prefers-reduced-motion:reduce){
  .lv-card *{transition:none !important;animation:none !important}
}
.lv-sub-stage{padding:22px 24px 20px;display:flex;flex-direction:column;gap:16px;background:radial-gradient(130% 120% at 50% -10%,rgba(91,140,255,.10),rgba(11,15,23,0) 58%)}
.lv-sub-compare{display:flex;flex-direction:column}
.lv-sub-compare[data-layout="side"]{display:grid;grid-template-columns:minmax(0,1fr) 1px minmax(0,1fr);gap:22px;align-items:stretch}
.lv-sub-block{display:flex;flex-direction:column;align-items:center;gap:9px;min-width:0;text-align:center}
.lv-sub-kicker{display:inline-flex;align-items:center;gap:7px;font-size:12.5px;font-weight:700;letter-spacing:.09em;line-height:1.4}
.lv-sub-kicker::before{content:"";width:7px;height:7px;border-radius:50%;background:currentColor}
.lv-sub-wrong .lv-sub-kicker{color:#e56b6f}
.lv-sub-wrong .lv-sub-kicker::before{box-shadow:0 0 0 3px rgba(229,107,111,.16)}
.lv-sub-correct .lv-sub-kicker{color:#3ecf8e}
.lv-sub-correct .lv-sub-kicker::before{box-shadow:0 0 0 3px rgba(62,207,142,.16)}
.lv-sub-formula{display:flex;align-items:center;justify-content:center;max-width:100%;min-height:62px;padding:8px 22px;border-radius:16px;border:1px solid transparent}
.lv-sub-wrong .lv-sub-formula{background:rgba(229,107,111,.055);border-color:rgba(229,107,111,.20)}
.lv-sub-correct .lv-sub-formula{background:rgba(62,207,142,.055);border-color:rgba(62,207,142,.22)}
.lv-sub-formula .lv-math{display:block;font-size:30px;line-height:1.45;color:#eef2f8;white-space:normal;font-weight:500;text-align:center}
.lv-sub-sep{background:rgba(140,160,200,.22)}
.lv-sub-compare[data-layout="stack"] .lv-sub-sep{height:1px;margin:12px 4px;background:linear-gradient(90deg,rgba(140,160,200,0),rgba(140,160,200,.36) 18%,rgba(140,160,200,.36) 82%,rgba(140,160,200,0))}
.lv-sub-compare[data-layout="side"] .lv-sub-sep{width:1px;height:auto;margin:10px 0;background:linear-gradient(180deg,rgba(140,160,200,0),rgba(140,160,200,.36) 18%,rgba(140,160,200,.36) 82%,rgba(140,160,200,0))}
.lv-sub-quiz{display:flex;align-items:center;justify-content:center;max-width:100%;min-height:62px;padding:8px 22px;border-radius:16px;border:1px dashed rgba(62,207,142,.42);background:rgba(62,207,142,.035);color:#93a0b9;font-size:13px;line-height:1.55;text-align:center}
.lv-sub-map{display:flex;flex-direction:column;gap:8px;width:100%;max-width:660px;margin:0 auto}
.lv-sub-map-head{display:flex;align-items:center;justify-content:center;gap:12px;font-size:11.5px;font-weight:650;letter-spacing:.14em;color:#7f8da6;line-height:1.5}
.lv-sub-map-head::before,.lv-sub-map-head::after{content:"";flex:0 0 42px;height:1px;background:rgba(140,160,200,.24)}
.lv-sub-pair{display:grid;grid-template-columns:minmax(96px,150px) minmax(120px,1fr) minmax(96px,150px);align-items:center;gap:12px;padding:7px 10px;border-radius:14px;border:1px solid transparent;cursor:pointer;outline:none;transition:background .15s ease,border-color .15s ease}
.lv-sub-pair:hover{background:rgba(130,150,195,.05);border-color:rgba(140,160,200,.22)}
.lv-sub-pair[data-active="true"]{background:rgba(91,140,255,.10);border-color:rgba(91,140,255,.42)}
.lv-sub-pair:focus-visible{outline:2px solid #6f9dff;outline-offset:2px}
.lv-sub-box{display:flex;align-items:center;justify-content:center;min-width:0;min-height:46px;padding:8px 16px;border-radius:12px;border:1px solid rgba(140,160,200,.45);background:rgba(130,150,195,.06);overflow:hidden}
.lv-sub-box .lv-math{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;font-size:20px;line-height:1.4;color:#eef2f8}
.lv-sub-to{border-color:rgba(62,207,142,.55);background:rgba(62,207,142,.08)}
.lv-sub-to .lv-math{color:#63dfa6;font-weight:600}
.lv-sub-arrow{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;min-width:0;width:100%}
.lv-sub-arrow-label{display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#cbd6ea;line-height:1.4}
.lv-sub-arrow-label .lv-math{font-size:14px;line-height:1.4;color:#cbd6ea}
.lv-sub-arrow-svg{display:block;width:100%;max-width:300px;height:auto}
.lv-sub-empty{display:flex;align-items:center;justify-content:center;min-height:46px;border-radius:12px;border:1px dashed rgba(140,160,200,.3);color:#93a0b9;font-size:12.5px}
.lv-sub-toolbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px}
.lv-sub-tools{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
@media (max-width:560px){
  .lv-sub-stage{padding:16px 12px 14px;gap:12px}
  .lv-sub-compare[data-layout="side"]{gap:12px}
  .lv-sub-formula,.lv-sub-quiz{min-height:54px;padding:7px 12px}
  .lv-sub-formula .lv-math{font-size:23px}
  .lv-sub-pair{grid-template-columns:minmax(72px,96px) minmax(80px,1fr) minmax(72px,96px);gap:8px;padding:6px 4px}
  .lv-sub-box{padding:7px 8px;min-height:42px}
  .lv-sub-box .lv-math{font-size:17px}
  .lv-sub-arrow-label .lv-math{font-size:12px}
}
.lv-riemann-formula{display:flex;align-items:center;justify-content:space-between;gap:10px 16px;flex-wrap:wrap;margin:10px 14px 0;padding:9px 14px;border-radius:11px;border:1px solid rgba(130,150,195,.18);background:rgba(130,150,195,.06);color:var(--dsw-alias-label-primary,#eef2f8)}
.lv-riemann-formula .lv-math{font-size:20px;line-height:1.45}
.lv-riemann-approx{font-size:15px;font-weight:650;color:var(--dsw-alias-state-warn-primary,#ffb454);font-variant-numeric:tabular-nums;white-space:nowrap}
.lv-riemann-empty{padding:28px 18px;text-align:center;font-size:13px;color:var(--dsw-alias-label-secondary,#98a4bb)}
.lv-riemann-swatch{border-radius:3px}
.lv-riemann-swatch-area{background:rgba(91,140,255,.62);box-shadow:inset 0 0 0 1px rgba(122,162,255,.95)}
.lv-riemann-swatch-curve{background:#3ecf8e}
.lv-riemann-swatch-point{background:#ffb454}
.lv-numberline-legend{display:flex;flex-wrap:wrap;align-items:center;gap:6px 18px;padding:9px 16px 0;font-size:12px;line-height:1.5;color:var(--dsw-alias-label-secondary,#98a4bb)}
.lv-numberline-legend span{display:inline-flex;align-items:center;gap:6px}
.lv-numberline-dot{display:inline-block;width:11px;height:11px;border-radius:50%;border:2.5px solid #6f9dff;background:#0b0f17;box-sizing:border-box}
.lv-numberline-dot[data-closed="true"]{background:#6f9dff;border-color:#a9c1ff}
@media (max-width:560px){
  .lv-numberline-legend{padding-left:12px;padding-right:12px}
}
.lv-linearTransform-legend{padding:8px 16px 0}
.lv-linearTransform-legend .lv-dot{width:10px;height:10px;border-radius:2px;flex:0 0 auto}
.lv-linearTransform-legend .lv-dot.lv-linearTransform-round{border-radius:50%}
.lv-linearTransform-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 18px}
.lv-linearTransform-grid .lv-row{grid-template-columns:88px minmax(0,1fr) 52px;gap:8px}
@media (max-width:560px){
  .lv-linearTransform-grid{grid-template-columns:minmax(0,1fr)}
  .lv-linearTransform-legend{padding-left:12px;padding-right:12px}
}
.lv-vd-formula{display:flex;flex-wrap:wrap;gap:6px 20px;margin:10px 16px 0;padding:9px 12px;border-radius:10px;border:1px solid rgba(130,150,195,.18);background:rgba(130,150,195,.06);font-size:12.5px;line-height:1.5;color:var(--dsw-alias-label-secondary,#98a4bb)}
.lv-vd-eq{display:flex;align-items:center;gap:7px;min-width:0;font-variant-numeric:tabular-nums}
.lv-vd-eq strong{font-weight:650;color:var(--dsw-alias-label-primary,#eef2f8)}
.lv-vd-eq-x strong{color:#8fb1ff}
.lv-vd-eq-y strong{color:#6fe0aa}
.lv-vd-dot{display:inline-block;width:9px;height:9px;border-radius:50%;flex:0 0 auto}
.lv-vd-check{border-color:rgba(62,207,142,.36);background:rgba(62,207,142,.08)}
.lv-vd-check strong{color:#7fe3b8}
@media (max-width:560px){
  .lv-vd-formula{margin-left:10px;margin-right:10px}
  .lv-vd-eq{flex-wrap:wrap}
}
.lv-circuit-note{margin:2px 16px 14px;padding:10px 12px;border-radius:10px;background:rgba(130,150,195,.07);border:1px solid rgba(130,150,195,.14);font-size:12.5px;color:var(--dsw-alias-label-secondary,#98a4bb);line-height:1.6}
.lv-circuit-formula{color:var(--dsw-alias-label-primary,#eef2f8);font-variant-numeric:tabular-nums;margin-bottom:3px}
.lv-circuit-rule{font-size:12.5px}
.lv-reactionEnergy-legend{display:flex;flex-wrap:wrap;gap:6px 16px;padding:10px 16px 0;font-size:12px;line-height:1.4;color:var(--dsw-alias-label-secondary,#98a4bb)}
.lv-reactionEnergy-legend span{display:inline-flex;align-items:center;gap:6px}
.lv-reactionEnergy-legend .lv-dot{width:10px;height:10px;border-radius:3px}
.lv-reactionEnergy-hint{font-size:12px;line-height:1.5;color:var(--dsw-alias-label-secondary,#98a4bb)}
.lv-reactionEnergy-note{font-size:12.5px;line-height:1.55;color:var(--dsw-alias-label-secondary,#98a4bb);padding:8px 11px;border-radius:9px;border:1px solid rgba(62,207,142,.26);background:rgba(62,207,142,.07)}
.lv-reactionEnergy-note strong{color:#6fe0aa;font-weight:650}
.lv-probabilityTree-derive{margin:2px 16px 12px;padding:10px 13px 11px;border-radius:11px;border:1px solid rgba(91,140,255,.26);background:linear-gradient(180deg,rgba(91,140,255,.085),rgba(91,140,255,.035));display:flex;flex-direction:column;gap:3px}
.lv-probabilityTree-formula{font-size:15px;line-height:1.65;color:var(--dsw-alias-label-primary,#eef2f8);overflow-x:auto}
.lv-probabilityTree-formula .lv-math{font-size:16px}
.lv-probabilityTree-sub{font-size:12.5px;line-height:1.55;color:var(--dsw-alias-label-secondary,#98a4bb);font-variant-numeric:tabular-nums;word-break:break-word}
@media (max-width:560px){.lv-probabilityTree-derive{margin-left:10px;margin-right:10px}}
.lv-arrayTrace-step{margin:12px 14px 0;padding:10px 12px;border-radius:10px;border:1px solid rgba(130,150,195,.18);border-left:3px solid #ffb454;background:rgba(130,150,195,.07);display:flex;align-items:flex-start;gap:10px;font-size:13px;line-height:1.55}
.lv-arrayTrace-step[data-state="found"]{border-left-color:#3ecf8e;background:rgba(62,207,142,.07)}
.lv-arrayTrace-step[data-state="miss"]{border-left-color:#e56b6f;background:rgba(229,107,111,.07)}
.lv-arrayTrace-k{flex:0 0 auto;padding:1px 8px;border-radius:999px;background:rgba(255,180,84,.16);color:#ffb454;font-size:11.5px;font-weight:650;line-height:1.6;white-space:nowrap}
.lv-arrayTrace-step[data-state="found"] .lv-arrayTrace-k{background:rgba(62,207,142,.16);color:#3ecf8e}
.lv-arrayTrace-step[data-state="miss"] .lv-arrayTrace-k{background:rgba(229,107,111,.16);color:#e56b6f}
.lv-arrayTrace-text{min-width:0;color:#eef2f8;overflow-wrap:anywhere}
.lv-arrayTrace-legend{padding-top:10px}
.lv-arrayTrace-prev,.lv-arrayTrace-next{min-width:74px}
.lv-arrayTrace-next{background:rgba(91,140,255,.16);border-color:rgba(91,140,255,.45);color:#dbe7ff}
.lv-arrayTrace-next:hover:not(:disabled){background:rgba(91,140,255,.25);border-color:rgba(91,140,255,.65)}
.lv-arrayTrace-prev:disabled,.lv-arrayTrace-next:disabled{opacity:.42;cursor:default}
.lv-arrayTrace-next:disabled:hover{background:rgba(91,140,255,.08);border-color:rgba(91,140,255,.22)}
.lv-arrayTrace-prev:disabled:hover{background:var(--dsw-alias-bg-layer-2,rgba(130,150,195,.08));border-color:var(--dsw-alias-border-l1,rgba(140,160,200,.28))}
.lv-arrayTrace-result .lv-chip strong{color:#3ecf8e}
.lv-arrayTrace-result[data-found="false"] .lv-chip strong{color:#e56b6f}
@media (max-width:560px){
  .lv-arrayTrace-step{margin-left:10px;margin-right:10px}
}
.lv-truthtable-tabs{display:flex;max-width:100%}
.lv-truthtable-controls-row{display:flex;flex-wrap:wrap;align-items:center;gap:10px 22px}
.lv-truthtable-inputs{display:flex;flex-wrap:wrap;align-items:center;gap:10px 22px;flex:1;min-width:0}
.lv-truthtable-input-row{display:flex;align-items:center;gap:8px}
.lv-truthtable-input-row .lv-label{min-width:42px;font-weight:600;color:var(--dsw-alias-label-secondary,#b8c4da)}
.lv-truthtable-toggle{display:inline-flex;gap:3px;padding:3px;border-radius:10px;border:1px solid rgba(140,160,200,.22);background:rgba(130,150,195,.07)}
.lv-truthtable-bit{min-width:40px;padding:4px 12px;border-color:transparent;border-radius:8px;background:transparent;font-variant-numeric:tabular-nums;line-height:1.35}
.lv-truthtable-bit:hover{background:rgba(111,157,255,.14)}
.lv-truthtable-bit[data-active="true"]{background:rgba(111,157,255,.26);border-color:rgba(111,157,255,.62);color:var(--dsw-alias-label-primary,#f2f6ff);box-shadow:inset 0 0 0 1px rgba(111,157,255,.3)}
.lv-truthtable-input-note{font-size:12px;color:var(--dsw-alias-label-secondary,#98a4bb);padding:6px 10px;border-radius:8px;border:1px dashed rgba(130,150,195,.28);background:rgba(130,150,195,.04)}
.lv-truthtable-reset{margin-left:auto}
.lv-truthtable-legend{display:flex;flex-wrap:wrap;gap:6px 16px;padding:9px 16px 0;font-size:12px;color:var(--dsw-alias-label-secondary,#98a4bb)}
.lv-truthtable-legend span{display:inline-flex;align-items:center;gap:6px}
.lv-truthtable-swatch{display:inline-block;width:10px;height:10px;border-radius:3px}
.lv-truthtable-swatch.is-row{background:rgba(111,157,255,.32);border:1px solid rgba(111,157,255,.68)}
.lv-truthtable-swatch.is-one{background:rgba(62,207,142,.30);border:1px solid rgba(62,207,142,.72);border-radius:50%}
@media (max-width:560px){
  .lv-truthtable-legend{padding-left:12px;padding-right:12px}
  .lv-truthtable-inputs{gap:8px 14px}
  .lv-truthtable-reset{margin-left:0}
}
`

    const SETTINGS_CSS = `
.lv-set-page{display:flex;flex-direction:column;gap:16px;max-width:900px;width:100%;margin:0 auto;padding:6px 2px 28px;color:var(--dsw-alias-label-primary,#eef2f8);font-size:13px;line-height:1.55}
.lv-set-page *{box-sizing:border-box}
.lv-set-hero{display:flex;align-items:flex-start;gap:14px}
.lv-set-logo{width:48px;height:48px;border-radius:14px;display:flex;align-items:center;justify-content:center;flex:0 0 auto;background:rgba(91,140,255,.15);border:1px solid rgba(91,140,255,.24)}
.lv-set-hero-main{min-width:0;flex:1}
.lv-set-title-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.lv-set-title{margin:0;font-size:21px;font-weight:700;letter-spacing:-.01em}
.lv-set-version{font-size:11.5px;font-weight:650;padding:2px 8px;border-radius:999px;background:rgba(130,150,195,.13);border:1px solid rgba(130,150,195,.25);color:var(--dsw-alias-label-secondary,#98a4bb);font-variant-numeric:tabular-nums}
.lv-set-subtitle{margin:4px 0 0;font-size:13px;line-height:1.55;color:var(--dsw-alias-label-secondary,#98a4bb)}
.lv-set-section{border:1px solid var(--dsw-alias-border-l1,rgba(140,160,200,.22));border-radius:14px;background:var(--dsw-alias-bg-layer-1,#181b22);overflow:hidden}
.lv-set-section-head{padding:12px 16px;border-bottom:1px solid var(--dsw-alias-border-l1,rgba(140,160,200,.16));font-size:12.5px;font-weight:700;letter-spacing:.04em;color:var(--dsw-alias-label-secondary,#98a4bb);display:flex;align-items:center;justify-content:space-between;gap:10px}
.lv-set-row{display:flex;align-items:center;justify-content:space-between;gap:18px;padding:12px 16px;border-top:1px solid var(--dsw-alias-border-l1,rgba(140,160,200,.12))}
.lv-set-section .lv-set-row:first-of-type{border-top:0}
.lv-set-copy{min-width:0;flex:1}
.lv-set-label{font-size:13.5px;font-weight:600;line-height:1.4}
.lv-set-desc{margin-top:2px;font-size:12px;line-height:1.5;color:var(--dsw-alias-label-secondary,#98a4bb)}
.lv-set-switch{position:relative;flex:0 0 auto;width:42px;height:24px;border-radius:999px;border:1px solid var(--dsw-alias-border-l2,rgba(140,160,200,.34));background:rgba(130,150,195,.2);padding:0;cursor:pointer;transition:background .15s ease,border-color .15s ease}
.lv-set-switch[data-on="true"]{background:var(--dsw-alias-brand-primary,#5b8cff);border-color:transparent}
.lv-set-switch:disabled{opacity:.5;cursor:default}
.lv-set-switch:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#5b8cff);outline-offset:2px}
.lv-set-knob{position:absolute;top:2px;left:2px;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.28);transition:transform .15s ease}
.lv-set-switch[data-on="true"] .lv-set-knob{transform:translateX(18px)}
.lv-select{appearance:auto;min-width:96px;border-radius:9px;border:1px solid var(--dsw-alias-border-l1,rgba(140,160,200,.28));background:var(--dsw-alias-bg-layer-2,rgba(130,150,195,.08));color:var(--dsw-alias-label-primary,#eef2f8);font:inherit;font-size:13px;padding:6px 8px;cursor:pointer}
.lv-select:disabled{opacity:.5;cursor:default}
.lv-select:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#5b8cff);outline-offset:2px}
.lv-set-actions{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:2px 0 0}
.lv-set-btn{appearance:none;border:1px solid var(--dsw-alias-border-l1,rgba(140,160,200,.28));background:var(--dsw-alias-bg-layer-2,rgba(130,150,195,.08));color:var(--dsw-alias-label-primary,#eef2f8);border-radius:10px;padding:8px 14px;font:inherit;font-size:13px;font-weight:600;line-height:1.35;cursor:pointer;transition:background .15s ease,border-color .15s ease}
.lv-set-btn:hover:not(:disabled){background:rgba(111,157,255,.14);border-color:rgba(111,157,255,.45)}
.lv-set-btn:disabled{opacity:.5;cursor:default}
.lv-set-btn.primary{background:var(--dsw-alias-brand-primary,#4f7cff);border-color:transparent;color:#fff}
.lv-set-btn.primary:hover:not(:disabled){filter:brightness(1.08);background:var(--dsw-alias-brand-primary,#4f7cff)}
.lv-set-btn:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#5b8cff);outline-offset:2px}
.lv-set-msg{font-size:12.5px;color:var(--dsw-alias-label-secondary,#98a4bb)}
.lv-set-msg.ok{color:var(--dsw-alias-state-success-primary,#3ecf8e)}
.lv-set-msg.err{color:var(--dsw-alias-state-error-primary,#ff6b6b)}
.lv-set-note{font-size:12px;color:var(--dsw-alias-label-secondary,#98a4bb);line-height:1.55;padding:10px 16px;background:rgba(130,150,195,.06);border-top:1px solid var(--dsw-alias-border-l1,rgba(140,160,200,.12))}
.lv-set-update{padding:12px 16px;display:flex;flex-direction:column;gap:8px;border-top:1px solid var(--dsw-alias-border-l1,rgba(140,160,200,.12))}
.lv-set-update-row{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.lv-set-update-status{font-size:13px;font-weight:600;line-height:1.45}
.lv-set-update-status.ok{color:var(--dsw-alias-state-success-primary,#3ecf8e)}
.lv-set-update-status.warn{color:var(--dsw-alias-state-warn-primary,#ffb454)}
.lv-set-update-status.err{color:var(--dsw-alias-state-error-primary,#ff6b6b)}
.lv-set-update-meta{font-size:12px;color:var(--dsw-alias-label-secondary,#98a4bb);line-height:1.55}
.lv-set-links{display:flex;flex-wrap:wrap;gap:14px;font-size:12.5px}
.lv-set-link{color:var(--dsw-alias-brand-primary,#6f9dff);text-decoration:none}
.lv-set-link:hover{text-decoration:underline}
.lv-set-summary{font-size:12.5px;color:var(--dsw-alias-label-secondary,#98a4bb);padding:2px 0;line-height:1.5}
.lv-set-loading{padding:28px 16px;text-align:center;color:var(--dsw-alias-label-secondary,#98a4bb);font-size:13px}
.lv-set-spinner{display:inline-block;width:12px;height:12px;margin-right:6px;border-radius:50%;border:2px solid currentColor;border-right-color:transparent;vertical-align:-2px;animation:lv-spin .8s linear infinite}
@keyframes lv-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.lv-set-spinner{animation:none}.lv-set-switch,.lv-set-knob,.lv-set-btn{transition:none}}
@media (max-width:560px){.lv-set-row{align-items:flex-start;gap:12px}.lv-set-title{font-size:19px}}
`

    /* ------------------------------------------------------------------ */
    /* Small utilities                                                     */
    /* ------------------------------------------------------------------ */

    const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
    const num = (v, fallback) => {
      if (typeof v === 'number' && Number.isFinite(v)) return v
      if (typeof v === 'string' && v.trim() !== '' && Number.isFinite(Number(v))) return Number(v)
      return fallback
    }
    function fmt(v, digits) {
      if (!Number.isFinite(v)) return '—'
      const d = digits == null ? 3 : digits
      const r = Number(v.toFixed(d))
      return Object.is(r, -0) ? '0' : String(r)
    }
    function fmtAxis(v, digits) {
      return fmt(v, digits).replace('-', '−')
    }
    function pct(v, digits) {
      return (v * 100).toFixed(digits == null ? 1 : digits) + '%'
    }
    function niceTicks(min, max, count) {
      const span = max - min
      if (!(span > 0)) return [min]
      const step0 = span / Math.max(1, count || 6)
      const mag = Math.pow(10, Math.floor(Math.log10(step0)))
      const norm = step0 / mag
      const step = (norm >= 5 ? 10 : norm >= 2 ? 5 : norm >= 1 ? 2 : 1) * mag
      const start = Math.ceil(min / step - 1e-9) * step
      const out = []
      for (let v = start; v <= max + step * 1e-6 && out.length < 60; v += step) {
        out.push(Number(v.toPrecision(12)))
      }
      return out
    }
    function tickDigits(step) {
      const s = Math.abs(step)
      if (!(s > 0)) return 0
      if (s >= 1) return 0
      for (let d = 1; d <= 6; d++) {
        const scaled = s * Math.pow(10, d)
        if (Math.abs(scaled - Math.round(scaled)) < 1e-8) return d
      }
      return 4
    }
    function safeParse(code) {
      if (typeof code !== 'string') return null
      const s = code.trim().replace(/^\uFEFF/, '')
      if (!s) return null
      try { return JSON.parse(s) } catch (e) { /* try slicing */ }
      const a = s.indexOf('{'), b = s.lastIndexOf('}')
      if (a >= 0 && b > a) {
        try { return JSON.parse(s.slice(a, b + 1)) } catch (e) { /* ignore */ }
      }
      const c = s.indexOf('['), d = s.lastIndexOf(']')
      if (c >= 0 && d > c) {
        try { return JSON.parse(s.slice(c, d + 1)) } catch (e) { /* ignore */ }
      }
      return null
    }

    /* ------------------------------------------------------------------ */
    /* Probability / statistics                                            */
    /* ------------------------------------------------------------------ */

    // <lv-math-block>
    function erf(x) {
      const sign = x < 0 ? -1 : 1
      const ax = Math.abs(x)
      const p = 0.3275911
      const t = 1 / (1 + p * ax)
      const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-ax * ax)
      return sign * y
    }
    function normCdf(z) {
      return 0.5 * (1 + erf(z / Math.SQRT2))
    }
    function normPdf(z) {
      return Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI)
    }
    function invNorm(p) {
      if (p <= 0) return -Infinity
      if (p >= 1) return Infinity
      const a = [-3.969683028665376e+01, 2.209460984245205e+02, -2.759285104469687e+02, 1.383577518672690e+02, -3.066479806614716e+01, 2.506628277459239e+00]
      const b = [-5.447609879822406e+01, 1.615858368580409e+02, -1.556989798598866e+02, 6.680131188771972e+01, -1.328068155288572e+01]
      const c = [-7.784894002430293e-03, -3.223964580411365e-01, -2.400758277161838e+00, -2.549732539343734e+00, 4.374664141464968e+00, 2.938163982698783e+00]
      const d = [7.784695709041462e-03, 3.224671290700398e-01, 2.445134137142996e+00, 3.754408661907416e+00]
      const pl = 0.02425
      const ph = 1 - pl
      let q, r
      if (p < pl) {
        q = Math.sqrt(-2 * Math.log(p))
        return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
      }
      if (p <= ph) {
        q = p - 0.5
        r = q * q
        return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1)
      }
      q = Math.sqrt(-2 * Math.log(1 - p))
      return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
    }
    function logGamma(z) {
      const p = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7]
      if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z)
      z -= 1
      let x = p[0]
      for (let i = 1; i < 9; i++) x += p[i] / (z + i)
      const t = z + 7.5
      return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x)
    }
    function betacf(a, b, x) {
      const MAXIT = 200
      const EPS = 3e-14
      const FPMIN = 1e-300
      const qab = a + b
      const qap = a + 1
      const qam = a - 1
      let c = 1
      let d = 1 - qab * x / qap
      if (Math.abs(d) < FPMIN) d = FPMIN
      d = 1 / d
      let h = d
      for (let m = 1; m <= MAXIT; m++) {
        const m2 = 2 * m
        let aa = m * (b - m) * x / ((qam + m2) * (a + m2))
        d = 1 + aa * d
        if (Math.abs(d) < FPMIN) d = FPMIN
        c = 1 + aa / c
        if (Math.abs(c) < FPMIN) c = FPMIN
        d = 1 / d
        h *= d * c
        aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2))
        d = 1 + aa * d
        if (Math.abs(d) < FPMIN) d = FPMIN
        c = 1 + aa / c
        if (Math.abs(c) < FPMIN) c = FPMIN
        d = 1 / d
        const del = d * c
        h *= del
        if (Math.abs(del - 1) < EPS) break
      }
      return h
    }
    function ibeta(x, a, b) {
      if (x <= 0) return 0
      if (x >= 1) return 1
      const bt = Math.exp(logGamma(a + b) - logGamma(a) - logGamma(b) + a * Math.log(x) + b * Math.log(1 - x))
      if (x < (a + 1) / (a + b + 2)) return bt * betacf(a, b, x) / a
      return 1 - bt * betacf(b, a, 1 - x) / b
    }
    function tCdf(t, df) {
      if (!(df > 0)) return NaN
      if (!Number.isFinite(t)) return t > 0 ? 1 : 0
      const x = df / (df + t * t)
      const p = 0.5 * ibeta(x, df / 2, 0.5)
      return t >= 0 ? 1 - p : p
    }
    function tPdf(t, df) {
      if (!(df > 0)) return NaN
      const logp = logGamma((df + 1) / 2) - logGamma(df / 2) - 0.5 * Math.log(df * Math.PI) - ((df + 1) / 2) * Math.log(1 + t * t / df)
      return Math.exp(logp)
    }
    function invT(p, df) {
      if (p <= 0) return -Infinity
      if (p >= 1) return Infinity
      if (!(df > 0)) return NaN
      let lo = -80
      let hi = 80
      for (let i = 0; i < 110; i++) {
        const mid = (lo + hi) / 2
        if (tCdf(mid, df) < p) lo = mid
        else hi = mid
      }
      return (lo + hi) / 2
    }
    // </lv-math-block>

    /* ------------------------------------------------------------------ */
    /* Safe math expression parser                                         */
    /* ------------------------------------------------------------------ */

    // <lv-expr-block>
    function compileExpression(src) {
      try {
        if (typeof src !== 'string' || !src.trim()) return { error: 'empty expression' }
        const tokens = []
        let i = 0
        while (i < src.length) {
          const c = src[i]
          if (/\s/.test(c)) { i++; continue }
          if (/[0-9.]/.test(c)) {
            let j = i
            while (j < src.length && /[0-9.]/.test(src[j])) j++
            const raw = src.slice(i, j)
            if ((raw.match(/\./g) || []).length > 1) throw new Error('bad number')
            const v = Number(raw)
            if (!Number.isFinite(v)) throw new Error('bad number')
            tokens.push({ t: 'num', v })
            i = j
            continue
          }
          if (/[A-Za-z_]/.test(c)) {
            let j = i
            while (j < src.length && /[A-Za-z0-9_]/.test(src[j])) j++
            tokens.push({ t: 'id', v: src.slice(i, j) })
            i = j
            continue
          }
          if ('+-*/^(),'.includes(c)) {
            tokens.push({ t: c })
            i++
            continue
          }
          throw new Error('unexpected character "' + c + '"')
        }
        tokens.push({ t: 'eof' })
        let pos = 0
        const peek = () => tokens[pos]
        const take = () => tokens[pos++]
        const expect = (t) => {
          if (!peek() || peek().t !== t) throw new Error('expected ' + t)
          return take()
        }
        const FUNCS = {
          sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan,
          sqrt: Math.sqrt, abs: Math.abs, exp: Math.exp, log: Math.log, ln: Math.log,
          floor: Math.floor, ceil: Math.ceil, round: Math.round, sign: Math.sign,
          min: Math.min, max: Math.max, pow: Math.pow,
        }
        const mul = (a, b) => (s) => a(s) * b(s)
        const div = (a, b) => (s) => a(s) / b(s)
        const add = (a, b) => (s) => a(s) + b(s)
        const sub = (a, b) => (s) => a(s) - b(s)
        const pow = (a, b) => (s) => Math.pow(a(s), b(s))
        function parseExpr() {
          let left = parseTerm()
          while (peek() && (peek().t === '+' || peek().t === '-')) {
            const op = take().t
            const right = parseTerm()
            left = op === '+' ? add(left, right) : sub(left, right)
          }
          return left
        }
        function parseTerm() {
          let left = parseUnary()
          while (peek()) {
            const tk = peek().t
            if (tk === '*') { take(); left = mul(left, parseUnary()); continue }
            if (tk === '/') { take(); left = div(left, parseUnary()); continue }
            if (tk === 'id' || tk === 'num' || tk === '(') { left = mul(left, parseUnary()); continue }
            break
          }
          return left
        }
        function parseUnary() {
          if (peek() && peek().t === '+') { take(); return parseUnary() }
          if (peek() && peek().t === '-') { take(); const v = parseUnary(); return (s) => -v(s) }
          return parsePower()
        }
        function parsePower() {
          const base = parsePrimary()
          if (peek() && peek().t === '^') {
            take()
            return pow(base, parseUnary())
          }
          return base
        }
        function parsePrimary() {
          const tk = peek()
          if (!tk) throw new Error('unexpected end')
          if (tk.t === 'num') { take(); const v = tk.v; return () => v }
          if (tk.t === 'id') {
            take()
            const name = tk.v
            if (peek() && peek().t === '(') {
              if (!Object.prototype.hasOwnProperty.call(FUNCS, name)) throw new Error('unknown function "' + name + '"')
              take()
              const args = []
              if (peek() && peek().t !== ')') {
                args.push(parseExpr())
                while (peek() && peek().t === ',') { take(); args.push(parseExpr()) }
              }
              expect(')')
              const fn = FUNCS[name]
              return (s) => fn.apply(null, args.map((a) => a(s)))
            }
            if (name === 'pi') return () => Math.PI
            if (name === 'e') return () => Math.E
            return (s) => (s && typeof s[name] === 'number' ? s[name] : NaN)
          }
          if (tk.t === '(') {
            take()
            const v = parseExpr()
            expect(')')
            return v
          }
          throw new Error('unexpected token')
        }
        const fn = parseExpr()
        if (!peek() || peek().t !== 'eof') throw new Error('unexpected trailing input')
        return { fn: (scope) => fn(scope || {}) }
      } catch (err) {
        return { error: String(err && err.message ? err.message : err) }
      }
    }
    // </lv-expr-block>

    /* ------------------------------------------------------------------ */
    /* UI primitives                                                       */
    /* ------------------------------------------------------------------ */

    function SparkIcon() {
      return h('svg', { width: 12, height: 12, viewBox: '0 0 12 12', 'aria-hidden': true },
        h('path', { d: 'M6 0.7l1.35 3.4L11 5.5 7.35 6.9 6 10.6 4.65 6.9 1 5.5l3.65-1.4z', fill: 'currentColor', opacity: 0.9 }))
    }
    function KeyIcon() {
      return h('svg', { width: 13, height: 13, viewBox: '0 0 13 13', 'aria-hidden': true },
        h('path', { d: 'M3 1.6h7.2a1.2 1.2 0 011.2 1.2v7.4a1.2 1.2 0 01-1.2 1.2H3a1.2 1.2 0 01-1.2-1.2V2.8A1.2 1.2 0 013 1.6z', fill: 'none', stroke: 'currentColor', strokeWidth: 1.2 }),
        h('path', { d: 'M4 4.4h4.8M4 6.5h3M4 8.6h4', stroke: 'currentColor', strokeWidth: 1.15, strokeLinecap: 'round' }))
    }
    function CardShell({ title, caption, badge, t, children }) {
      return h('section', { className: 'lv-card' },
        h('style', null, CSS),
        h('header', { className: 'lv-head' },
          h('span', { className: 'lv-badge' }, h(SparkIcon), h('span', null, badge || L(t, 'badge.figure'))),
          title ? h('div', { className: 'lv-title' }, title) : null,
          caption ? h('div', { className: 'lv-caption' }, caption) : null,
        ),
        children,
      )
    }
    function SvgFrame({ w, hh, label, children }) {
      return h('svg', { viewBox: `0 0 ${w} ${hh}`, role: 'img', 'aria-label': label, xmlns: 'http://www.w3.org/2000/svg', preserveAspectRatio: 'xMidYMid meet' }, children)
    }
    function Txt({ x, y, children, fill, size, anchor, weight, opacity, rotate, mono, italic }) {
      return h('text', {
        x, y,
        fill: fill || '#dfe6f5',
        fontSize: size == null ? 14 : size,
        textAnchor: anchor || 'middle',
        fontWeight: weight == null ? 500 : weight,
        fontStyle: italic ? 'italic' : undefined,
        opacity: opacity == null ? 1 : opacity,
        dominantBaseline: 'middle',
        fontFamily: mono ? 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace' : 'Inter, "PingFang SC", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif',
        transform: rotate ? `rotate(${rotate} ${x} ${y})` : undefined,
      }, children)
    }
    function Arrow({ x1, y1, x2, y2, color, width, head, dash, opacity, both }) {
      const dx = x2 - x1
      const dy = y2 - y1
      const len = Math.hypot(dx, dy) || 1
      const ux = dx / len
      const uy = dy / len
      const rawHead = head == null ? 10 : head
      const hd = both ? Math.min(rawHead, len / 2.6) : Math.min(rawHead, len)
      const bx = x2 - ux * hd
      const by = y2 - uy * hd
      const hw = hd * 0.48
      const pxn = -uy * hw
      const pyn = ux * hw
      const sx = x1 + (both ? ux * hd : 0)
      const sy = y1 + (both ? uy * hd : 0)
      const base = color || '#eef3ff'
      return h('g', { opacity: opacity == null ? 1 : opacity },
        h('line', { x1: sx, y1: sy, x2: bx, y2: by, stroke: base, strokeWidth: width == null ? 3 : width, strokeLinecap: 'round', strokeDasharray: dash }),
        h('polygon', { points: `${x2},${y2} ${bx + pxn},${by + pyn} ${bx - pxn},${by - pyn}`, fill: base }),
        both ? h('polygon', { points: `${x1},${y1} ${sx - pxn},${sy - pyn} ${sx + pxn},${sy + pyn}`, fill: base }) : null,
      )
    }
    function SliderRow({ label, value, min, max, step, onChange, display, disabled }) {
      return h('label', { className: 'lv-row' },
        h('span', { className: 'lv-label' }, label),
        h('input', {
          className: 'lv-slider', type: 'range', min, max, step, value, disabled,
          onChange: (e) => onChange(Number(e.target.value)),
          'aria-label': label,
        }),
        h('span', { className: 'lv-value' }, display == null ? fmt(value, 3) : display),
      )
    }
    function Tabs({ items, value, onChange, label }) {
      return h('div', { className: 'lv-tabs', role: 'tablist', 'aria-label': label },
        items.map((it) => h('button', {
          key: it.value, type: 'button', role: 'tab', className: 'lv-tab',
          'data-active': String(value === it.value), 'aria-selected': value === it.value,
          onClick: () => onChange(it.value),
        }, it.label)))
    }
    function Chip({ label, children }) {
      return h('span', { className: 'lv-chip' }, label ? h('span', null, label) : null, h('strong', null, children))
    }
    function Readout({ children }) {
      return h('div', { className: 'lv-readout' }, children)
    }
    function ResetButton({ onClick, t }) {
      return h('button', { type: 'button', className: 'lv-btn lv-reset', onClick }, L(t, 'reset'))
    }
    function CopyButton({ text, t }) {
      const [done, setDone] = useState(false)
      const timer = useRef(null)
      useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])
      const copy = async () => {
        try {
          if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(text)
          } else if (typeof document !== 'undefined') {
            const ta = document.createElement('textarea')
            ta.value = text
            ta.style.position = 'fixed'
            ta.style.opacity = '0'
            document.body.appendChild(ta)
            ta.select()
            try { document.execCommand('copy') } catch (e) { /* ignore */ }
            ta.remove()
          }
          setDone(true)
          if (timer.current) clearTimeout(timer.current)
          timer.current = setTimeout(() => setDone(false), 1500)
        } catch (e) { /* clipboard denied */ }
      }
      return h('button', { type: 'button', className: 'lv-btn', onClick: copy, 'aria-label': L(t, 'copy') }, done ? L(t, 'copied') : L(t, 'copy'))
    }

    /* ------------------------------------------------------------------ */
    /* Settings page + self-check updates                                  */
    /* ------------------------------------------------------------------ */

    function SettingsLogo() {
      return h('svg', { width: 30, height: 30, viewBox: '0 0 36 36', 'aria-hidden': true },
        h('path', { d: 'M18 9.1C14.3 6.7 9.7 6.6 5.4 8.1v19.2c4.3-1.5 8.9-1.4 12.6 1z', fill: '#4567c9' }),
        h('path', { d: 'M18 9.1c3.7-2.4 8.3-2.5 12.6-1v19.2c-4.3-1.5-8.9-1.4-12.6 1z', fill: '#5b8cff' }),
        h('path', { d: 'M18 9.1v19.2', fill: 'none', stroke: '#dbe6ff', strokeWidth: 1.5, strokeLinecap: 'round' }),
        h('path', { d: 'M21.2 21.4c1.9-3.3 3.5-3.7 4.6-2.1 1.2 1.7 2.2-2.4 3.6-4.2', fill: 'none', stroke: '#ffcc66', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }),
      )
    }

    function parseVersionParts(v) {
      const core = String(v || '').trim().replace(/^v/i, '').split('-')[0].split('+')[0]
      return core.split('.').map((part) => {
        const n = Number.parseInt(part, 10)
        return Number.isFinite(n) ? n : 0
      })
    }
    function compareVersions(a, b) {
      const x = parseVersionParts(a)
      const y = parseVersionParts(b)
      for (let i = 0; i < 3; i++) {
        const d = (x[i] || 0) - (y[i] || 0)
        if (d !== 0) return d > 0 ? 1 : -1
      }
      return 0
    }
    async function fetchLatestRelease() {
      const url = `https://api.github.com/repos/${UPDATE_REPO}/releases/latest`
      const res = await fetch(url, { headers: { Accept: 'application/vnd.github+json' }, cache: 'no-store' })
      if (res.status === 404) {
        return { latest: null, url: `https://github.com/${UPDATE_REPO}/releases`, name: '', body: '', publishedAt: null }
      }
      if (!res.ok) throw new Error('GitHub API HTTP ' + res.status)
      const data = await res.json()
      return {
        latest: String(data.tag_name || data.name || '').replace(/^v/i, ''),
        url: data.html_url || `https://github.com/${UPDATE_REPO}/releases`,
        name: data.name || data.tag_name || '',
        body: typeof data.body === 'string' ? data.body : '',
        publishedAt: data.published_at || null,
      }
    }

    function SettingToggle({ label, desc, checked, disabled, onChange }) {
      return h('div', { className: 'lv-set-row' },
        h('div', { className: 'lv-set-copy' },
          h('div', { className: 'lv-set-label' }, label),
          desc ? h('div', { className: 'lv-set-desc' }, desc) : null,
        ),
        h('button', {
          type: 'button', role: 'switch', className: 'lv-set-switch',
          'aria-checked': checked === true, 'aria-label': label,
          'data-on': String(checked === true), disabled: disabled === true,
          onClick: () => { if (!disabled) onChange(!checked) },
        }, h('span', { className: 'lv-set-knob' })),
      )
    }
    function SettingSelect({ label, desc, value, options, disabled, onChange }) {
      return h('div', { className: 'lv-set-row' },
        h('div', { className: 'lv-set-copy' },
          h('div', { className: 'lv-set-label' }, label),
          desc ? h('div', { className: 'lv-set-desc' }, desc) : null,
        ),
        h('select', {
          className: 'lv-select', value: String(value), disabled: disabled === true,
          'aria-label': label,
          onChange: (e) => { if (!disabled) onChange(Number(e.target.value)) },
        }, options.map((opt) => h('option', { key: String(opt.value), value: String(opt.value) }, opt.label))),
      )
    }

    function LearningVisualSettings({ view, form: formProp, fallbackForm, t }) {
      const subscribeFallback = useCallback((cb) => {
        if (fallbackForm && typeof fallbackForm.subscribe === 'function') return fallbackForm.subscribe(cb)
        return () => {}
      }, [fallbackForm])
      const getFallbackSnapshot = useCallback(() => {
        if (fallbackForm && typeof fallbackForm.getSnapshot === 'function') return fallbackForm.getSnapshot()
        return null
      }, [fallbackForm])
      const fallbackSnap = useSyncExternalStore(subscribeFallback, getFallbackSnapshot, getFallbackSnapshot)
      const propState = formProp && formProp.state ? formProp.state : null
      const state = fallbackSnap && (!propState || (Number(fallbackSnap.revision) || 0) >= (Number(propState.revision) || 0))
        ? fallbackSnap
        : propState
      const status = state && state.status ? state.status : (state ? 'ready' : 'loading')
      const writable = state ? state.writable !== false : false
      const saved = normalizeSettings(state && state.value)
      const savedJson = JSON.stringify(saved)

      const [draft, setDraft] = useState(saved)
      const [dirty, setDirty] = useState(false)
      const dirtyRef = useRef(false)
      const [saving, setSaving] = useState(false)
      const [message, setMessage] = useState(null)
      const [updateState, setUpdateState] = useState({ status: 'idle' })

      useEffect(() => {
        if (dirtyRef.current) return
        setDraft(saved)
      }, [savedJson])

      const markDirty = (value) => {
        dirtyRef.current = value
        setDirty(value)
      }
      const patch = (key, value) => {
        setDraft((prev) => normalizeSettings(Object.assign({}, prev, { [key]: value })))
        markDirty(true)
        setMessage(null)
      }
      const busy = saving || !writable
      const mutate = formProp && typeof formProp.mutate === 'function'
        ? formProp.mutate.bind(formProp)
        : (fallbackForm && typeof fallbackForm.mutate === 'function' ? fallbackForm.mutate.bind(fallbackForm) : null)

      const checkUpdate = useCallback(async () => {
        setUpdateState({ status: 'checking' })
        try {
          const release = await fetchLatestRelease()
          const newer = release.latest ? compareVersions(release.latest, PLUGIN_VERSION) > 0 : false
          setUpdateState({ status: 'done', ...release, newer, checkedAt: new Date().toISOString() })
        } catch (err) {
          setUpdateState({
            status: 'error',
            message: String(err && err.message ? err.message : err),
            checkedAt: new Date().toISOString(),
          })
        }
      }, [])

      useEffect(() => {
        if (view === 'page' && status === 'ready' && draft.autoCheckUpdates && updateState.status === 'idle') {
          checkUpdate()
        }
      }, [view, status, draft.autoCheckUpdates, updateState.status, checkUpdate])

      const save = async () => {
        if (!mutate || busy) return
        const ops = []
        for (const key of SETTING_KEYS) {
          if (draft[key] !== saved[key]) ops.push({ op: 'set', path: [key], value: draft[key] })
        }
        if (!ops.length) {
          markDirty(false)
          setMessage({ kind: 'ok', text: L(t, 'settings.saved') })
          return
        }
        setSaving(true)
        setMessage(null)
        try {
          const ok = await mutate(ops, state ? state.revision : undefined)
          if (ok) {
            markDirty(false)
            setMessage({ kind: 'ok', text: L(t, 'settings.saved') })
          } else {
            setMessage({ kind: 'err', text: L(t, 'settings.rejected') })
          }
        } catch (err) {
          setMessage({ kind: 'err', text: L(t, 'settings.saveFailed') + String(err && err.message ? err.message : err) })
        } finally {
          setSaving(false)
        }
      }

      const resetDefaults = async () => {
        if (!mutate || busy) return
        setSaving(true)
        setMessage(null)
        try {
          const ops = SETTING_KEYS.map((key) => ({ op: 'unset', path: [key] }))
          const ok = await mutate(ops, state ? state.revision : undefined)
          if (ok) {
            setDraft(normalizeSettings({}))
            markDirty(false)
            setMessage({ kind: 'ok', text: L(t, 'settings.saved') })
          } else {
            setMessage({ kind: 'err', text: L(t, 'settings.rejected') })
          }
        } catch (err) {
          setMessage({ kind: 'err', text: L(t, 'settings.saveFailed') + String(err && err.message ? err.message : err) })
        } finally {
          setSaving(false)
        }
      }

      if (view === 'summary') {
        return h('div', { className: 'lv-set-summary' }, h('style', null, SETTINGS_CSS), L(t, 'settings.summary'))
      }

      const hero = h('div', { className: 'lv-set-hero' },
        h('div', { className: 'lv-set-logo' }, h(SettingsLogo)),
        h('div', { className: 'lv-set-hero-main' },
          h('div', { className: 'lv-set-title-row' },
            h('h2', { className: 'lv-set-title' }, L(t, 'settings.title')),
            h('span', { className: 'lv-set-version' }, 'v' + PLUGIN_VERSION),
          ),
          h('p', { className: 'lv-set-subtitle' }, L(t, 'settings.subtitle')),
        ),
      )

      if (status === 'loading') {
        return h('div', { className: 'lv-set-page' },
          h('style', null, SETTINGS_CSS),
          hero,
          h('div', { className: 'lv-set-section' }, h('div', { className: 'lv-set-loading' }, h('span', { className: 'lv-set-spinner' }), L(t, 'settings.loading'))),
        )
      }
      if (!state || status === 'unavailable' || !mutate) {
        return h('div', { className: 'lv-set-page' },
          h('style', null, SETTINGS_CSS),
          hero,
          h('div', { className: 'lv-set-section' }, h('div', { className: 'lv-set-loading' }, L(t, 'settings.unavailable'))),
        )
      }

      const updateStatus = (() => {
        const st = updateState
        if (st.status === 'checking') {
          return h('div', { className: 'lv-set-update-status' }, h('span', { className: 'lv-set-spinner' }), L(t, 'settings.checking'))
        }
        if (st.status === 'done') {
          if (!st.latest) return h('div', { className: 'lv-set-update-status warn' }, L(t, 'settings.noRelease'))
          if (st.newer) return h('div', { className: 'lv-set-update-status warn' }, L(t, 'settings.updateAvailable') + ' · v' + st.latest)
          return h('div', { className: 'lv-set-update-status ok' }, L(t, 'settings.latest'))
        }
        if (st.status === 'error') {
          return h('div', { className: 'lv-set-update-status err' }, L(t, 'settings.checkFailed') + st.message)
        }
        return h('div', { className: 'lv-set-update-status' }, L(t, 'settings.currentVersion') + ' v' + PLUGIN_VERSION)
      })()

      const releaseLink = updateState.status === 'done' && updateState.latest
        ? (updateState.newer ? updateState.url : updateState.url)
        : `https://github.com/${UPDATE_REPO}/releases`
      const updateMetaParts = []
      if (updateState.status === 'done' && updateState.latest) updateMetaParts.push(L(t, 'settings.latestVersion') + ' v' + updateState.latest)
      if (updateState.checkedAt) updateMetaParts.push(L(t, 'settings.checkedAt') + new Date(updateState.checkedAt).toLocaleTimeString())

      return h('div', { className: 'lv-set-page' },
        h('style', null, SETTINGS_CSS),
        hero,
        writable ? null : h('div', { className: 'lv-set-section' }, h('div', { className: 'lv-set-note', style: { borderTop: 0 } }, L(t, 'settings.readonly'))),
        h('section', { className: 'lv-set-section' },
          h('div', { className: 'lv-set-section-head' },
            h('span', null, L(t, 'settings.section.output')),
            h('span', { className: 'lv-set-version' }, 'v' + PLUGIN_VERSION),
          ),
          h(SettingToggle, {
            label: L(t, 'settings.promptEnabled.label'), desc: L(t, 'settings.promptEnabled.desc'),
            checked: draft.promptEnabled, disabled: busy, onChange: (v) => patch('promptEnabled', v),
          }),
          h(SettingToggle, {
            label: L(t, 'settings.renderInteractive.label'), desc: L(t, 'settings.renderInteractive.desc'),
            checked: draft.renderInteractive, disabled: busy, onChange: (v) => patch('renderInteractive', v),
          }),
          h(SettingToggle, {
            label: L(t, 'settings.renderSchematic.label'), desc: L(t, 'settings.renderSchematic.desc'),
            checked: draft.renderSchematic, disabled: busy, onChange: (v) => patch('renderSchematic', v),
          }),
          h(SettingToggle, {
            label: L(t, 'settings.renderKeybox.label'), desc: L(t, 'settings.renderKeybox.desc'),
            checked: draft.renderKeybox, disabled: busy, onChange: (v) => patch('renderKeybox', v),
          }),
        ),
        h('section', { className: 'lv-set-section' },
          h('div', { className: 'lv-set-section-head' }, L(t, 'settings.section.prompt')),
          h(SettingSelect, {
            label: L(t, 'settings.maxVisuals.label'), desc: L(t, 'settings.maxVisuals.desc'),
            value: draft.maxVisuals, disabled: busy,
            options: [1, 2, 3, 4].map((n) => ({ value: n, label: String(n) })),
            onChange: (v) => patch('maxVisuals', v),
          }),
          h(SettingSelect, {
            label: L(t, 'settings.maxKeyboxes.label'), desc: L(t, 'settings.maxKeyboxes.desc'),
            value: draft.maxKeyboxes, disabled: busy,
            options: [1, 2, 3, 4, 5, 6].map((n) => ({ value: n, label: String(n) })),
            onChange: (v) => patch('maxKeyboxes', v),
          }),
          h(SettingToggle, {
            label: L(t, 'settings.preferSchematic.label'), desc: L(t, 'settings.preferSchematic.desc'),
            checked: draft.preferSchematic, disabled: busy, onChange: (v) => patch('preferSchematic', v),
          }),
        ),
        h('section', { className: 'lv-set-section' },
          h('div', { className: 'lv-set-section-head' }, L(t, 'settings.section.update')),
          h(SettingToggle, {
            label: L(t, 'settings.autoCheck.label'), desc: L(t, 'settings.autoCheck.desc'),
            checked: draft.autoCheckUpdates, disabled: busy, onChange: (v) => patch('autoCheckUpdates', v),
          }),
          h('div', { className: 'lv-set-update' },
            h('div', { className: 'lv-set-update-row' },
              updateStatus,
              h('button', {
                type: 'button', className: 'lv-set-btn',
                disabled: updateState.status === 'checking',
                onClick: checkUpdate,
              }, updateState.status === 'checking' ? L(t, 'settings.checking') : L(t, 'settings.checkUpdate')),
            ),
            updateMetaParts.length ? h('div', { className: 'lv-set-update-meta' }, updateMetaParts.join(' · ')) : null,
            h('div', { className: 'lv-set-links' },
              h('a', { className: 'lv-set-link', href: releaseLink, target: '_blank', rel: 'noopener noreferrer' }, L(t, 'settings.releasePage')),
              h('a', { className: 'lv-set-link', href: `https://github.com/${UPDATE_REPO}`, target: '_blank', rel: 'noopener noreferrer' }, L(t, 'settings.githubRepo')),
            ),
          ),
        ),
        h('div', { className: 'lv-set-actions' },
          h('button', { type: 'button', className: 'lv-set-btn primary', disabled: busy || !dirty, onClick: save },
            saving ? L(t, 'settings.saving') : L(t, 'settings.save')),
          h('button', { type: 'button', className: 'lv-set-btn', disabled: busy, onClick: resetDefaults },
            L(t, 'settings.reset')),
          message ? h('span', { className: 'lv-set-msg ' + (message.kind || '') }, message.text) : (dirty ? h('span', { className: 'lv-set-msg' }, L(t, 'settings.dirty')) : null),
        ),
        h('div', { className: 'lv-set-note', style: { border: '1px solid var(--dsw-alias-border-l1,rgba(140,160,200,.16))', borderRadius: 12 } }, L(t, 'settings.footnote')),
      )
    }

    /* ------------------------------------------------------------------ */
    /* Inline math text (lightweight TeX subset)                           */
    /* ------------------------------------------------------------------ */

    const SYMBOLS = {
      alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', varepsilon: 'ε',
      zeta: 'ζ', eta: 'η', theta: 'θ', vartheta: 'ϑ', iota: 'ι', kappa: 'κ', lambda: 'λ',
      mu: 'μ', nu: 'ν', xi: 'ξ', pi: 'π', rho: 'ρ', sigma: 'σ', tau: 'τ', upsilon: 'υ',
      phi: 'φ', varphi: 'φ', chi: 'χ', psi: 'ψ', omega: 'ω',
      Gamma: 'Γ', Delta: 'Δ', Theta: 'Θ', Lambda: 'Λ', Xi: 'Ξ', Pi: 'Π', Sigma: 'Σ',
      Phi: 'Φ', Psi: 'Ψ', Omega: 'Ω',
      approx: '≈', le: '≤', leq: '≤', ge: '≥', geq: '≥', ne: '≠', neq: '≠',
      times: '×', cdot: '·', pm: '±', mp: '∓', to: '→', rightarrow: '→',
      leftarrow: '←', infty: '∞', partial: '∂', int: '∫', oint: '∮', sum: '∑',
      prod: '∏', in: '∈', notin: '∉', subset: '⊂', cup: '∪', cap: '∩',
    }
    function readBrace(s, i) {
      let depth = 0
      let j = i
      for (; j < s.length; j++) {
        if (s[j] === '\\') { j++; continue }
        if (s[j] === '{') depth++
        else if (s[j] === '}') {
          depth--
          if (depth === 0) return { inner: s.slice(i + 1, j), next: j + 1 }
        }
      }
      return { inner: s.slice(i + 1), next: s.length }
    }
    function readArg(s, i) {
      while (s[i] === ' ') i++
      if (s[i] === '{') return readBrace(s, i)
      if (s[i] === '\\') {
        let j = i + 1
        while (j < s.length && /[A-Za-z]/.test(s[j])) j++
        if (j === i + 1) j = Math.min(s.length, i + 2)
        return { inner: s.slice(i, j), next: j }
      }
      return { inner: s[i] || '', next: Math.min(s.length, i + 1) }
    }
    function mathNodes(src, prefix) {
      const out = []
      let i = 0
      let k = 0
      let buf = ''
      const flush = () => { if (buf) { out.push(buf); buf = '' } }
      while (i < src.length) {
        const ch = src[i]
        if (ch === '\\') {
          let j = i + 1
          if (j < src.length && /[A-Za-z]/.test(src[j])) {
            while (j < src.length && /[A-Za-z]/.test(src[j])) j++
          } else {
            j = Math.min(src.length, i + 2)
          }
          const cmd = src.slice(i + 1, j)
          if (cmd === 'frac' || cmd === 'dfrac' || cmd === 'tfrac') {
            const a = readArg(src, j)
            const b = readArg(src, a.next)
            flush()
            out.push(h('span', { key: `${prefix}-${k++}`, className: 'lv-frac' },
              h('span', { className: 'lv-frac-n' }, mathNodes(a.inner, `${prefix}-fn${k}`)),
              h('span', { className: 'lv-frac-d' }, mathNodes(b.inner, `${prefix}-fd${k}`)),
            ))
            i = b.next
            continue
          }
          if (cmd === 'sqrt') {
            const a = readArg(src, j)
            flush()
            out.push(h('span', { key: `${prefix}-${k++}`, className: 'lv-sqrt' }, '√',
              h('span', { className: 'lv-sqrt-x' }, mathNodes(a.inner, `${prefix}-sq${k}`)),
            ))
            i = a.next
            continue
          }
          if (cmd === 'vec') {
            const a = readArg(src, j)
            flush()
            out.push(h('span', { key: `${prefix}-${k++}`, className: 'lv-vec' }, mathNodes(a.inner, `${prefix}-vec${k}`)))
            i = a.next
            continue
          }
          if (cmd === 'text' || cmd === 'mathrm' || cmd === 'operatorname' || cmd === 'mathbf') {
            const a = readArg(src, j)
            flush()
            out.push(a.inner)
            i = a.next
            continue
          }
          if (cmd === 'left' || cmd === 'right') {
            i = j
            if (src[i] === '\\') {
              let q = i + 1
              while (q < src.length && /[A-Za-z]/.test(src[q])) q++
              i = q
            } else if (src[i]) {
              i++
            }
            continue
          }
          if (cmd === 'quad' || cmd === 'qquad') { buf += ' '; i = j; continue }
          if (cmd === ',' || cmd === ';' || cmd === ':' || cmd === '!') { buf += ' '; i = j; continue }
          if (SYMBOLS[cmd]) { buf += SYMBOLS[cmd]; i = j; continue }
          buf += cmd
          i = j
          continue
        }
        if (ch === '^' || ch === '_') {
          const a = readArg(src, i + 1)
          flush()
          out.push(h(ch === '^' ? 'sup' : 'sub', { key: `${prefix}-${k++}` }, mathNodes(a.inner, `${prefix}-u${k}`)))
          i = a.next
          continue
        }
        if (ch === '{') {
          const a = readBrace(src, i)
          flush()
          out.push(h(React.Fragment, { key: `${prefix}-${k++}` }, mathNodes(a.inner, `${prefix}-g${k}`)))
          i = a.next
          continue
        }
        if (ch === '-') { buf += '−'; i++; continue }
        if (ch === '~') { buf += ' '; i++; continue }
        buf += ch
        i++
      }
      flush()
      return out
    }
    function MathText({ children }) {
      return h('span', { className: 'lv-math' }, mathNodes(String(children == null ? '' : children), 'm'))
    }

    /* ------------------------------------------------------------------ */
    /* Error cards / boundary                                              */
    /* ------------------------------------------------------------------ */

    function ParseErrorCard({ code, t, message }) {
      return h('div', { className: 'lv-error-card' },
        h('style', null, CSS),
        h('div', { className: 'lv-error-head' },
          h('span', { className: 'lv-badge' }, h(SparkIcon), h('span', null, L(t, 'badge.figure'))),
          h('span', { className: 'lv-error-title' }, L(t, 'error.title')),
        ),
        h('div', { className: 'lv-error-hint' }, message || L(t, 'error.hint')),
        h('details', { className: 'lv-error-details' },
          h('summary', null, L(t, 'error.source')),
          h('pre', null, typeof code === 'string' ? code : ''),
        ),
      )
    }
    class VisualBoundary extends React.Component {
      constructor(props) {
        super(props)
        this.state = { failed: false }
      }
      static getDerivedStateFromError() { return { failed: true } }
      render() {
        if (this.state.failed) {
          return h('div', { className: 'lv-error-card' },
            h('style', null, CSS),
            h('div', { className: 'lv-error-title' }, L(this.props.t, 'error.render')),
          )
        }
        return this.props.children
      }
    }

    /* ------------------------------------------------------------------ */
    /* 1. Normal distribution                                              */
    /* ------------------------------------------------------------------ */

    function NormalVisual({ spec, t }) {
      const mu0 = num(spec.mu, 0)
      const sigma0 = Math.max(0.01, num(spec.sigma, 1))
      const fixed = typeof spec.shadeFrom === 'number' && typeof spec.shadeTo === 'number'
      const central0 = fixed ? 0.95 : clamp(num(spec.central, 0.95), 0.001, 0.999)
      const [mu, setMu] = useState(mu0)
      const [sigma, setSigma] = useState(sigma0)
      const [central, setCentral] = useState(central0)

      const xMinRaw = num(spec.xMin, mu0 - 4 * sigma0)
      const xMaxRaw = num(spec.xMax, mu0 + 4 * sigma0)
      const viewMin = Math.min(xMinRaw, xMaxRaw - 1e-9)
      const viewMax = Math.max(xMaxRaw, xMinRaw + 1e-9)

      const z = useMemo(() => invNorm(1 - (1 - central) / 2), [central])
      let a = fixed ? spec.shadeFrom : mu - z * sigma
      let b = fixed ? spec.shadeTo : mu + z * sigma
      if (a > b) { const tmp = a; a = b; b = tmp }
      const area = clamp(normCdf((b - mu) / sigma) - normCdf((a - mu) / sigma), 0, 1)
      const areaText = typeof spec.areaLabel === 'string' && spec.areaLabel ? spec.areaLabel : pct(area, area >= 0.1 ? 1 : 2)

      const W = 760
      const H = 360
      const padL = 34
      const padR = 34
      const top = 48
      const baseY = H - 54
      const peak = 1 / (sigma * Math.sqrt(2 * Math.PI))
      const yMax = peak * 1.18
      const px = (x) => padL + (x - viewMin) / (viewMax - viewMin) * (W - padL - padR)
      const py = (y) => baseY - (y / yMax) * (baseY - top)
      const pdf = (x) => Math.exp(-0.5 * Math.pow((x - mu) / sigma, 2)) / (sigma * Math.sqrt(2 * Math.PI))

      const N = 280
      let curveD = ''
      for (let i = 0; i <= N; i++) {
        const x = viewMin + (viewMax - viewMin) * i / N
        curveD += (i === 0 ? 'M' : 'L') + px(x).toFixed(2) + ' ' + py(pdf(x)).toFixed(2) + ' '
      }
      const aa = clamp(a, viewMin, viewMax)
      const bb = clamp(b, viewMin, viewMax)
      let areaD = ''
      if (bb > aa) {
        const M = 180
        areaD = 'M' + px(aa).toFixed(2) + ' ' + py(pdf(aa)).toFixed(2) + ' '
        for (let i = 1; i <= M; i++) {
          const x = aa + (bb - aa) * i / M
          areaD += 'L' + px(x).toFixed(2) + ' ' + py(pdf(x)).toFixed(2) + ' '
        }
        areaD += 'L' + px(bb).toFixed(2) + ' ' + baseY + ' L' + px(aa).toFixed(2) + ' ' + baseY + ' Z'
      }

      const tickVals = Array.isArray(spec.xTicks) && spec.xTicks.length
        ? spec.xTicks.filter((v) => Number.isFinite(v))
        : niceTicks(viewMin, viewMax, 6)
      const tickStep = tickVals.length > 1 ? Math.abs(tickVals[1] - tickVals[0]) : (viewMax - viewMin) / 6
      const boundaryList = [a, b].filter((v) => v >= viewMin && v <= viewMax)
      const tickNodes = []
      tickVals.forEach((v, i) => {
        if (v < viewMin - 1e-9 || v > viewMax + 1e-9) return
        const X = px(v)
        if (boundaryList.some((bv) => Math.abs(px(bv) - X) < 30)) return
        tickNodes.push(h('g', { key: 'tick' + i },
          h('line', { x1: X, y1: baseY, x2: X, y2: baseY + 5, stroke: '#5f6c86', strokeWidth: 1 }),
          h(Txt, { x: X, y: baseY + 21, size: 12, fill: '#93a0b9' }, fmtAxis(v, tickDigits(tickStep))),
        ))
      })

      const boundaryNodes = []
      ;[a, b].forEach((v, i) => {
        if (v < viewMin || v > viewMax) return
        const X = px(v)
        const Y = py(pdf(v))
        boundaryNodes.push(h('g', { key: 'bound' + i },
          h('line', { x1: X, y1: baseY, x2: X, y2: Y, stroke: '#7aa2ff', strokeWidth: 2, strokeDasharray: '5 5' }),
          h('circle', { cx: X, cy: Y, r: 4, fill: '#7aa2ff' }),
          h('rect', { x: X - 26, y: baseY + 10, width: 52, height: 23, rx: 6, fill: '#0b0f17', opacity: 0.85 }),
          h(Txt, { x: X, y: baseY + 22, size: 13, fill: '#dfe6f5', weight: 600 }, fmtAxis(v, 3)),
        ))
      })

      const sigmaNodes = []
      if (spec.showSigma) {
        ;[-1, 1].forEach((s, i) => {
          const v = mu + s * sigma
          if (v < viewMin || v > viewMax) return
          sigmaNodes.push(h('line', { key: 'sig' + i, x1: px(v), y1: baseY, x2: px(v), y2: py(pdf(v)), stroke: '#7aa2ff', strokeWidth: 1.5, strokeDasharray: '3 6', opacity: 0.75 }))
        })
      }

      const markNodes = []
      if (Array.isArray(spec.marks)) {
        spec.marks.slice(0, 6).forEach((m, i) => {
          if (!m || !Number.isFinite(m.x)) return
          const v = m.x
          if (v < viewMin || v > viewMax) return
          const X = px(v)
          const Y = py(pdf(v))
          markNodes.push(h('g', { key: 'mark' + i },
            h('line', { x1: X, y1: baseY, x2: X, y2: Y, stroke: '#c9a2ff', strokeWidth: 1.5, strokeDasharray: '2 5', opacity: 0.85 }),
            m.label ? h(Txt, { x: clamp(X, padL + 24, W - padR - 24), y: Math.max(22, Y - 12), size: 13, fill: '#c9a2ff', weight: 600 }, String(m.label)) : null,
          ))
        })
      }

      const centerX = clamp(px((aa + bb) / 2), padL + 44, W - padR - 44)
      const areaLabelY = baseY - 78
      const areaFont = areaText.length > 7 ? 24 : 31
      const muX = clamp(px(mu), padL + 46, W - padR - 46)
      const showMu = spec.showMu !== false

      const aria = (spec.title || L(t, 'normal.title')) + ' · ' + L(t, 'normal.area') + ' ' + areaText

      return h(CardShell, { title: spec.title || L(t, 'normal.title'), caption: spec.caption, t },
        h('div', { className: 'lv-stage' },
          h(SvgFrame, { w: W, hh: H, label: aria },
            h('path', { d: areaD, fill: 'rgba(91,140,255,.30)' }),
            h('path', { d: curveD, fill: 'none', stroke: '#eef3ff', strokeWidth: 3.2, strokeLinecap: 'round', strokeLinejoin: 'round' }),
            h('line', { x1: padL, y1: baseY, x2: W - padR, y2: baseY, stroke: '#46516a', strokeWidth: 1.5 }),
            sigmaNodes,
            markNodes,
            boundaryNodes,
            tickNodes,
            h(Txt, { x: centerX, y: areaLabelY, size: areaFont, fill: '#6f9dff', weight: 700 }, areaText),
            showMu ? h(Txt, { x: muX, y: Math.max(20, top - 24), size: 16, fill: '#f0f4ff', weight: 600 }, 'μ = ' + fmt(mu, 2)) : null,
            spec.xLabel ? h(Txt, { x: W - padR, y: baseY + 40, size: 14, fill: '#93a0b9', anchor: 'end' }, String(spec.xLabel)) : null,
          ),
        ),
        h('div', { className: 'lv-controls' },
          h(SliderRow, {
            label: L(t, 'normal.mu'), value: mu, min: mu0 - 2 * sigma0, max: mu0 + 2 * sigma0, step: sigma0 / 40,
            onChange: setMu, display: fmt(mu, 2),
          }),
          h(SliderRow, {
            label: L(t, 'normal.sigma'), value: sigma, min: sigma0 * 0.3, max: sigma0 * 2.5, step: sigma0 / 60,
            onChange: setSigma, display: fmt(sigma, 2),
          }),
          !fixed ? h(SliderRow, {
            label: L(t, 'normal.confidence'), value: central, min: 0.5, max: 0.999, step: 0.001,
            onChange: setCentral, display: pct(central, 1),
          }) : null,
          h('div', { className: 'lv-btn-row' },
            h(ResetButton, { t, onClick: () => { setMu(mu0); setSigma(sigma0); setCentral(central0) } }),
          ),
        ),
        h(Readout, null,
          h(Chip, { label: L(t, 'normal.area') }, areaText),
          !fixed ? h(Chip, { label: L(t, 'normal.zstar') }, fmt(z, 3)) : null,
          h(Chip, { label: L(t, 'normal.interval') }, '[' + fmt(a, 2) + ', ' + fmt(b, 2) + ']'),
        ),
      )
    }

    /* ------------------------------------------------------------------ */
    /* 2. Critical value calculator                                        */
    /* ------------------------------------------------------------------ */

    function CriticalVisual({ spec, t }) {
      const initialMode = spec.mode === 'z' ? 'z' : 't'
      const initialConf = clamp(num(spec.confidence, 0.95), 0.5, 0.9995)
      const initialN = clamp(Math.round(num(spec.n, 16)), 2, 500)
      const [mode, setMode] = useState(initialMode)
      const [conf, setConf] = useState(initialConf)
      const [n, setN] = useState(initialN)

      const df = Math.max(1, Math.round(n) - 1)
      const alpha = 1 - conf
      const tail = alpha / 2
      const left = 1 - tail
      const cv = useMemo(() => {
        if (mode === 't') return invT(left, df)
        return invNorm(left)
      }, [mode, left, df])

      const confOptions = [0.90, 0.95, 0.98, 0.99]
      const W = 760
      const H = 250
      const padL = 30
      const padR = 30
      const baseY = H - 42
      const topY = 30
      const xLimit = Math.max(5.2, Math.min(90, Math.abs(cv) * 1.25 + 0.8))
      const pdf = (x) => (mode === 't' ? tPdf(x, df) : normPdf(x))
      let peak = 0
      for (let i = 0; i <= 80; i++) {
        const x = -xLimit + (2 * xLimit) * i / 80
        const y = pdf(x)
        if (Number.isFinite(y) && y > peak) peak = y
      }
      if (!(peak > 0)) peak = 1
      const yMax = peak * 1.12
      const px = (x) => padL + (x + xLimit) / (2 * xLimit) * (W - padL - padR)
      const py = (y) => baseY - (y / yMax) * (baseY - topY)
      const N = 320
      let curveD = ''
      for (let i = 0; i <= N; i++) {
        const x = -xLimit + 2 * xLimit * i / N
        const y = pdf(x)
        if (!Number.isFinite(y)) continue
        curveD += (curveD ? 'L' : 'M') + px(x).toFixed(2) + ' ' + py(y).toFixed(2) + ' '
      }
      const cut = clamp(cv, 0, xLimit)
      const areaD = (() => {
        const M = 180
        let d = 'M' + px(-cut).toFixed(2) + ' ' + py(pdf(-cut)).toFixed(2) + ' '
        for (let i = 1; i <= M; i++) {
          const x = -cut + 2 * cut * i / M
          d += 'L' + px(x).toFixed(2) + ' ' + py(pdf(x)).toFixed(2) + ' '
        }
        d += 'L' + px(cut).toFixed(2) + ' ' + baseY + ' L' + px(-cut).toFixed(2) + ' ' + baseY + ' Z'
        return d
      })()
      const cvText = cv.toFixed(3)
      const leftText = left.toFixed(4)
      const tailText = tail.toFixed(4)
      const cmd = mode === 't' ? `invT(${fmt(left, 4)}, ${df})` : `invNorm(${fmt(left, 4)})`
      const resultLabel = mode === 't' ? 't*' : 'z*'
      const aria = (spec.title || L(t, 'critical.title')) + ' · ' + resultLabel + ' = ' + cvText

      return h(CardShell, { title: spec.title || L(t, 'critical.title'), caption: spec.caption, t },
        h('div', { className: 'lv-stage' },
          h(SvgFrame, { w: W, hh: H, label: aria },
            h('path', { d: areaD, fill: 'rgba(91,140,255,.30)' }),
            h('path', { d: curveD, fill: 'none', stroke: '#eef3ff', strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' }),
            h('line', { x1: padL, y1: baseY, x2: W - padR, y2: baseY, stroke: '#46516a', strokeWidth: 1.5 }),
            h('line', { x1: px(-cut), y1: baseY, x2: px(-cut), y2: py(pdf(-cut)), stroke: '#7aa2ff', strokeWidth: 2, strokeDasharray: '5 5' }),
            h('line', { x1: px(cut), y1: baseY, x2: px(cut), y2: py(pdf(cut)), stroke: '#7aa2ff', strokeWidth: 2, strokeDasharray: '5 5' }),
            h('circle', { cx: px(-cut), cy: py(pdf(-cut)), r: 4, fill: '#7aa2ff' }),
            h('circle', { cx: px(cut), cy: py(pdf(cut)), r: 4, fill: '#7aa2ff' }),
            h(Txt, { x: px(-cut), y: baseY + 22, size: 13, fill: '#dfe6f5', weight: 600 }, '−' + cvText),
            h(Txt, { x: px(cut), y: baseY + 22, size: 13, fill: '#dfe6f5', weight: 600 }, '+' + cvText),
            h(Txt, { x: W / 2, y: baseY - 66, size: 25, fill: '#6f9dff', weight: 700 }, pct(conf, 1)),
            h(Txt, { x: W / 2, y: 20, size: 13, fill: '#93a0b9' }, mode === 't' ? L(t, 'critical.tDist') + ' · df = ' + df : L(t, 'critical.normalDist')),
          ),
        ),
        h('div', { className: 'lv-controls' },
          h(Tabs, {
            label: L(t, 'critical.title'),
            value: mode,
            onChange: (v) => setMode(v),
            items: [{ value: 'z', label: L(t, 'critical.z') }, { value: 't', label: L(t, 'critical.t') }],
          }),
          h('div', { className: 'lv-btn-row', role: 'group', 'aria-label': L(t, 'critical.confidence') },
            confOptions.map((c) => h('button', {
              key: c, type: 'button', className: 'lv-btn',
              'data-active': String(Math.abs(conf - c) < 1e-9),
              onClick: () => setConf(c),
            }, Math.round(c * 100) + '%')),
          ),
          mode === 't' ? h('div', { className: 'lv-input-row' },
            h('span', { className: 'lv-label' }, L(t, 'critical.sample')),
            h('input', {
              className: 'lv-input', type: 'number', min: 2, max: 500, step: 1, value: n,
              inputMode: 'numeric', 'aria-label': L(t, 'critical.sample'),
              onChange: (e) => {
                const v = Number(e.target.value)
                if (Number.isFinite(v)) setN(clamp(Math.round(v), 2, 500))
              },
            }),
          ) : null,
          mode === 't'
            ? h('div', { className: 'lv-kv' }, h('span', null, L(t, 'critical.df')), h('strong', null, String(df)))
            : h('div', { className: 'lv-note', style: { margin: '2px 0 0' } }, L(t, 'critical.noDf')),
          h('div', { className: 'lv-metrics' },
            h('div', { className: 'lv-metric' },
              h('span', { className: 'lv-metric-label' }, L(t, 'critical.left')),
              h('span', { className: 'lv-metric-value' }, leftText),
            ),
            h('div', { className: 'lv-metric' },
              h('span', { className: 'lv-metric-label' }, L(t, 'critical.tail')),
              h('span', { className: 'lv-metric-value' }, tailText),
            ),
          ),
          h('div', { className: 'lv-result-row' },
            h('span', { className: 'lv-result-label' }, L(t, 'critical.result')),
            h('span', { className: 'lv-result', 'aria-live': 'polite' }, resultLabel + ' = ' + cvText),
          ),
          h('div', { className: 'lv-command' },
            h('div', null,
              h('div', { className: 'lv-command-label' }, L(t, 'critical.command')),
              h('div', { className: 'lv-command-code' }, cmd),
            ),
            h(CopyButton, { text: cmd, t }),
          ),
        ),
      )
    }

    /* ------------------------------------------------------------------ */
    /* 3. Confidence interval / margin of error                            */
    /* ------------------------------------------------------------------ */

    function IntervalVisual({ spec, t }) {
      const center = num(spec.center, 18)
      const unit = typeof spec.unit === 'string' ? spec.unit : '%'
      const me0 = Math.max(1e-6, num(spec.me, 4))
      const [me, setMe] = useState(me0)
      const lower = center - me
      const upper = center + me
      const width = 2 * me
      const labelOf = (v) => (unit === '%' ? fmt(v, 1) + '%' : fmt(v, 3) + unit)
      const lowText = typeof spec.lowLabel === 'string' && spec.lowLabel ? spec.lowLabel : labelOf(lower)
      const centerText = typeof spec.centerLabel === 'string' && spec.centerLabel ? spec.centerLabel : labelOf(center)
      const highText = typeof spec.highLabel === 'string' && spec.highLabel ? spec.highLabel : labelOf(upper)
      const widthText = typeof spec.widthLabel === 'string' && spec.widthLabel ? spec.widthLabel : L(t, 'interval.width') + ' = ' + labelOf(width)
      const meText = typeof spec.meLabel === 'string' && spec.meLabel ? spec.meLabel : 'ME = ' + labelOf(me)

      const W = 760
      const H = 232
      const padX = 62
      const halfDomain = 2 * me0
      const px = (v) => padX + (v - (center - halfDomain)) / (2 * halfDomain) * (W - 2 * padX)
      const X0 = px(center - me)
      const X1 = px(center + me)
      const XC = px(center)
      const XmidL = (X0 + XC) / 2
      const XmidR = (XC + X1) / 2
      const barY = 98
      const axisY = 160
      const aria = (spec.title || L(t, 'interval.title')) + ' · ' + widthText + ' · ' + meText

      return h(CardShell, { title: spec.title || L(t, 'interval.title'), caption: spec.caption, t },
        h('div', { className: 'lv-stage' },
          h(SvgFrame, { w: W, hh: H, label: aria },
            h(Txt, { x: W / 2, y: 38, size: 24, fill: '#6f9dff', weight: 700 }, widthText),
            h(Txt, { x: XmidL, y: 78, size: 16, fill: '#e6ecfa', weight: 600 }, meText),
            h(Txt, { x: XmidR, y: 78, size: 16, fill: '#e6ecfa', weight: 600 }, meText),
            h('line', { x1: padX, y1: axisY, x2: W - padX, y2: axisY, stroke: '#5c6880', strokeWidth: 1.5 }),
            h('line', { x1: X0, y1: 78, x2: X0, y2: axisY + 12, stroke: '#5b8cff', strokeWidth: 1.8, strokeDasharray: '4 4' }),
            h('line', { x1: XC, y1: 78, x2: XC, y2: axisY + 12, stroke: '#5b8cff', strokeWidth: 1.8, strokeDasharray: '4 4' }),
            h('line', { x1: X1, y1: 78, x2: X1, y2: axisY + 12, stroke: '#5b8cff', strokeWidth: 1.8, strokeDasharray: '4 4' }),
            h('rect', { x: X0, y: barY - 6, width: Math.max(2, X1 - X0), height: 12, rx: 6, fill: '#5b8cff' }),
            h('circle', { cx: XC, cy: barY, r: 11, fill: '#6f9dff', stroke: '#a9c1ff', strokeWidth: 2 }),
            h(Txt, { x: X0, y: 202, size: 18, fill: '#eef3ff', weight: 600 }, lowText),
            h(Txt, { x: XC, y: 202, size: 18, fill: '#eef3ff', weight: 600 }, centerText),
            h(Txt, { x: X1, y: 202, size: 18, fill: '#eef3ff', weight: 600 }, highText),
          ),
        ),
        h('div', { className: 'lv-controls' },
          h(SliderRow, {
            label: L(t, 'interval.me'), value: me, min: me0 * 0.2, max: me0 * 2.5, step: me0 / 40,
            onChange: setMe, display: labelOf(me),
          }),
          h('div', { className: 'lv-btn-row' },
            h(ResetButton, { t, onClick: () => setMe(me0) }),
          ),
        ),
        h(Readout, null,
          h(Chip, { label: L(t, 'interval.lower') }, lowText),
          h(Chip, { label: L(t, 'interval.center') }, centerText),
          h(Chip, { label: L(t, 'interval.upper') }, highText),
        ),
      )
    }

    /* ------------------------------------------------------------------ */
    /* 4. Function plot                                                    */
    /* ------------------------------------------------------------------ */

    function PlotVisual({ spec, t }) {
      const ctrlDefs = Array.isArray(spec.controls)
        ? spec.controls.filter((c) => c && typeof c.param === 'string' && c.param !== 'x')
        : []
      const initialParams = useMemo(() => {
        const p = {}
        if (spec.params && typeof spec.params === 'object') {
          Object.keys(spec.params).forEach((k) => {
            const v = num(spec.params[k], NaN)
            if (Number.isFinite(v)) p[k] = v
          })
        }
        ctrlDefs.forEach((c) => {
          if (!(c.param in p)) {
            const v = num(c.value, num(c.min, 0))
            if (Number.isFinite(v)) p[c.param] = v
          }
        })
        return p
      }, [spec.params, spec.controls])
      const [params, setParams] = useState(initialParams)
      const expr = typeof spec.expr === 'string' ? spec.expr : 'x'
      const compiled = useMemo(() => compileExpression(expr), [expr])
      const xMin = num(spec.xMin, -5)
      const xMaxRaw = num(spec.xMax, 5)
      const xMax = xMaxRaw > xMin ? xMaxRaw : xMin + 1
      const fn = compiled.fn || null
      const evalX = (x) => {
        if (!fn) return NaN
        try { return fn(Object.assign({ x }, params)) } catch (e) { return NaN }
      }

      const sampleCount = 320
      const sampled = []
      for (let i = 0; i <= sampleCount; i++) {
        const x = xMin + (xMax - xMin) * i / sampleCount
        sampled.push({ x, y: evalX(x) })
      }
      const finiteYs = sampled.map((s) => s.y).filter((y) => Number.isFinite(y)).sort((a, b) => a - b)
      let yMin = spec.yMin !== undefined ? num(spec.yMin, -1) : NaN
      let yMax = spec.yMax !== undefined ? num(spec.yMax, 1) : NaN
      if (!Number.isFinite(yMin) || !Number.isFinite(yMax)) {
        if (finiteYs.length) {
          const lo = finiteYs[Math.floor(finiteYs.length * 0.02)]
          const hi = finiteYs[Math.floor((finiteYs.length - 1) * 0.98)]
          const span = Math.max(Math.abs(hi - lo), 1)
          yMin = Number.isFinite(yMin) ? yMin : lo - span * 0.15
          yMax = Number.isFinite(yMax) ? yMax : hi + span * 0.15
        } else {
          yMin = Number.isFinite(yMin) ? yMin : -1
          yMax = Number.isFinite(yMax) ? yMax : 1
        }
      }
      if (!(yMax > yMin)) yMax = yMin + 1

      const W = 760
      const H = 380
      const padL = 64
      const padR = 28
      const padT = 34
      const padB = 50
      const px = (x) => padL + (x - xMin) / (xMax - xMin) * (W - padL - padR)
      const py = (y) => H - padB - (y - yMin) / (yMax - yMin) * (H - padB - padT)

      const rawXTicks = Array.isArray(spec.xTicks) && spec.xTicks.length
        ? spec.xTicks.filter((v) => Number.isFinite(v))
        : niceTicks(xMin, xMax, 6)
      const rawYTicks = Array.isArray(spec.yTicks) && spec.yTicks.length
        ? spec.yTicks.filter((v) => Number.isFinite(v))
        : niceTicks(yMin, yMax, 5)
      const xStep = rawXTicks.length > 1 ? Math.abs(rawXTicks[1] - rawXTicks[0]) : (xMax - xMin) / 6
      const yStep = rawYTicks.length > 1 ? Math.abs(rawYTicks[1] - rawYTicks[0]) : (yMax - yMin) / 5

      const gridNodes = []
      rawXTicks.forEach((v, i) => {
        if (v < xMin - 1e-9 || v > xMax + 1e-9) return
        const X = px(v)
        gridNodes.push(h('line', { key: 'gx' + i, x1: X, y1: padT, x2: X, y2: H - padB, stroke: 'rgba(130,150,190,.09)', strokeWidth: 1 }))
        gridNodes.push(h(Txt, { key: 'tx' + i, x: X, y: H - padB + 20, size: 12.5, fill: '#93a0b9' }, fmtAxis(v, tickDigits(xStep))))
      })
      rawYTicks.forEach((v, i) => {
        if (v < yMin - 1e-9 || v > yMax + 1e-9) return
        const Y = py(v)
        gridNodes.push(h('line', { key: 'gy' + i, x1: padL, y1: Y, x2: W - padR, y2: Y, stroke: 'rgba(130,150,190,.09)', strokeWidth: 1 }))
        gridNodes.push(h(Txt, { key: 'ty' + i, x: padL - 10, y: Y, size: 12.5, fill: '#93a0b9', anchor: 'end' }, fmtAxis(v, tickDigits(yStep))))
      })
      const axisY0 = (yMin <= 0 && yMax >= 0) ? py(0) : H - padB
      const axisX0 = (xMin <= 0 && xMax >= 0) ? px(0) : padL
      const axes = h('g', null,
        h('line', { x1: padL, y1: axisY0, x2: W - padR, y2: axisY0, stroke: '#5c6880', strokeWidth: 1.5 }),
        h('line', { x1: axisX0, y1: padT, x2: axisX0, y2: H - padB, stroke: '#5c6880', strokeWidth: 1.5 }),
      )

      let curveD = ''
      let pen = false
      const shadeParts = []
      let shadeD = ''
      const zeroInRange = yMin <= 0 && yMax >= 0
      for (let i = 0; i <= 420; i++) {
        const x = xMin + (xMax - xMin) * i / 420
        const y = evalX(x)
        if (!Number.isFinite(y) || y < yMin - (yMax - yMin) * 2 || y > yMax + (yMax - yMin) * 2) {
          pen = false
          continue
        }
        const X = px(x)
        const Y = py(clamp(y, yMin - (yMax - yMin), yMax + (yMax - yMin)))
        curveD += (pen ? 'L' : 'M') + X.toFixed(2) + ' ' + Y.toFixed(2) + ' '
        pen = true
        if (spec.shade && zeroInRange) shadeParts.push([X, Y])
      }
      if (spec.shade && zeroInRange && shadeParts.length > 1) {
        shadeD = 'M' + shadeParts[0][0].toFixed(2) + ' ' + py(0).toFixed(2) + ' '
        shadeParts.forEach(([X, Y]) => { shadeD += 'L' + X.toFixed(2) + ' ' + Y.toFixed(2) + ' ' })
        shadeD += 'L' + shadeParts[shadeParts.length - 1][0].toFixed(2) + ' ' + py(0).toFixed(2) + ' Z'
      }

      const pointList = []
      if (Array.isArray(spec.points)) {
        spec.points.slice(0, 6).forEach((p) => {
          if (!p || !Number.isFinite(Number(p.x))) return
          const x = Number(p.x)
          const y = Number.isFinite(Number(p.y)) ? Number(p.y) : evalX(x)
          if (Number.isFinite(y)) pointList.push({ x, y, label: typeof p.label === 'string' ? p.label : '' })
        })
      }
      if (spec.maxPoint) {
        let best = null
        for (let i = 0; i <= 400; i++) {
          const x = xMin + (xMax - xMin) * i / 400
          const y = evalX(x)
          if (Number.isFinite(y) && (!best || y > best.y)) best = { x, y }
        }
        if (best && !pointList.some((p) => Math.abs(p.x - best.x) < 1e-6)) {
          pointList.push({ x: best.x, y: best.y, label: typeof spec.maxLabel === 'string' ? spec.maxLabel : L(t, 'plot.max') + ' = ' + fmt(best.y, 3) })
        }
      }
      const pointNodes = pointList.map((p, i) => {
        if (p.x < xMin || p.x > xMax || p.y < yMin || p.y > yMax) return null
        const X = px(p.x)
        const Y = py(p.y)
        const base = zeroInRange ? py(0) : H - padB
        const anchor = X > W - 190 ? 'end' : X < 130 ? 'start' : 'middle'
        const lx = anchor === 'middle' ? X : anchor === 'end' ? X - 12 : X + 12
        return h('g', { key: 'pt' + i },
          h('line', { x1: X, y1: Y, x2: X, y2: base, stroke: '#7aa2ff', strokeWidth: 1.5, strokeDasharray: '3 5', opacity: 0.8 }),
          h('circle', { cx: X, cy: Y, r: 5.5, fill: '#6f9dff', stroke: '#0b0f17', strokeWidth: 2 }),
          p.label ? h(Txt, { x: lx, y: Y - 18, size: 14.5, fill: '#eef3ff', weight: 600, anchor }, p.label) : null,
        )
      })

      const aria = (spec.title || L(t, 'plot.title')) + ' · f(x) = ' + expr
      const controls = ctrlDefs.map((c, idx) => {
        const key = c.param
        const cur = Number.isFinite(params[key]) ? params[key] : 0
        const min = num(c.min, cur - 2)
        const max0 = num(c.max, cur + 2)
        const max = max0 > min ? max0 : min + 1
        const step = Math.max(1e-6, num(c.step, (max - min) / 100))
        return h(SliderRow, {
          key: key + idx,
          label: c.label || key,
          value: cur, min, max, step,
          onChange: (v) => setParams((prev) => Object.assign({}, prev, { [key]: v })),
          display: fmt(cur, 3),
        })
      })

      return h(CardShell, { title: spec.title || L(t, 'plot.title'), caption: spec.caption, t },
        compiled.error
          ? h('div', { className: 'lv-stage lv-stage-error' },
              h('div', { className: 'lv-error-title' }, L(t, 'plot.error')),
              h('div', { className: 'lv-error-hint' }, compiled.error + ' · ' + expr),
            )
          : h('div', { className: 'lv-stage' },
              h(SvgFrame, { w: W, hh: H, label: aria },
                gridNodes,
                axes,
                shadeD ? h('path', { d: shadeD, fill: 'rgba(91,140,255,.26)' }) : null,
                curveD ? h('path', { d: curveD, fill: 'none', stroke: '#6f9dff', strokeWidth: 3.4, strokeLinecap: 'round', strokeLinejoin: 'round' }) : null,
                pointNodes,
                spec.xLabel ? h(Txt, { x: W - padR, y: H - padB + 38, size: 14, fill: '#b9c6e0', anchor: 'end' }, String(spec.xLabel)) : null,
                spec.yLabel ? h(Txt, { x: padL, y: 18, size: 14, fill: '#b9c6e0', anchor: 'start' }, String(spec.yLabel)) : null,
              ),
            ),
        h('div', { className: 'lv-controls' },
          controls,
          h('div', { className: 'lv-btn-row' },
            h(ResetButton, { t, onClick: () => setParams(initialParams) }),
          ),
        ),
        h(Readout, null,
          h(Chip, { label: 'f(x)' }, expr),
          Object.keys(params).length
            ? h(Chip, null, Object.keys(params).map((k) => k + ' = ' + fmt(params[k], 3)).join(' · '))
            : null,
        ),
      )
    }

    /* ------------------------------------------------------------------ */
    /* 5. Incline / forces                                                 */
    /* ------------------------------------------------------------------ */

    function InclineVisual({ spec, t }) {
      const angle0 = clamp(num(spec.angle, 30), 5, 35)
      const mu0 = clamp(num(spec.mu, 0.2), 0, 1)
      const mass0 = clamp(num(spec.mass, 1), 0.5, 2)
      const [angle, setAngle] = useState(angle0)
      const [mu, setMu] = useState(mu0)
      const [mass, setMass] = useState(mass0)

      const th = angle * Math.PI / 180
      const cos = Math.cos(th)
      const sin = Math.sin(th)
      const g = 9.8
      const weight = mass * g
      const normal = weight * cos
      const friction = mu * normal
      const downForce = weight * sin + friction

      const W = 760
      const H = 450
      const ox = 100
      const oy = 380
      const base = 480
      const tx = ox + base
      const ty = oy - base * Math.tan(th)
      const hypLen = base / cos
      const s = hypLen * 0.54
      const contactX = ox + cos * s
      const contactY = oy - sin * s
      const nX = -sin
      const nY = -cos
      const R = 46
      const cx = contactX + nX * R
      const cy = contactY + nY * R
      const pxPerN = 7

      const arcR = 60
      const angleArc = h('path', {
        d: `M ${ox + arcR} ${oy} A ${arcR} ${arcR} 0 0 0 ${(ox + arcR * cos).toFixed(2)} ${(oy - arcR * sin).toFixed(2)}`,
        fill: 'none', stroke: '#ffb454', strokeWidth: 2.2,
      })
      const thetaLabelX = ox + 86 * Math.cos(th / 2)
      const thetaLabelY = oy - 86 * Math.sin(th / 2)

      const mgLen = weight * pxPerN
      const nLen = normal * pxPerN
      const fLen = friction * pxPerN

      const normalEndX = cx + nX * nLen
      const normalEndY = cy + nY * nLen
      const frictionEndX = contactX - cos * fLen
      const frictionEndY = contactY + sin * fLen

      const vStartX = cx + cos * R * 1.15 + nX * R * 1.55
      const vStartY = cy - sin * R * 1.15 + nY * R * 1.55
      const vEndX = vStartX + cos * 98
      const vEndY = vStartY - sin * 98

      const alphaR = R + 20
      const aStart = 150 * Math.PI / 180
      const aEnd = 60 * Math.PI / 180
      const aSX = cx + alphaR * Math.cos(aStart)
      const aSY = cy - alphaR * Math.sin(aStart)
      const aEX = cx + alphaR * Math.cos(aEnd)
      const aEY = cy - alphaR * Math.sin(aEnd)
      const aHeadX = aEX + 10 * Math.sin(aEnd)
      const aHeadY = aEY + 10 * Math.cos(aEnd)
      const alphaLabelX = cx + (alphaR + 28) * Math.cos(105 * Math.PI / 180)
      const alphaLabelY = cy - (alphaR + 28) * Math.sin(105 * Math.PI / 180)

      const aria = (spec.title || L(t, 'incline.title')) + ' · ' + 'θ = ' + fmt(angle, 1) + '° · mg = ' + fmt(weight, 1) + ' N'

      return h(CardShell, { title: spec.title || L(t, 'incline.title'), caption: spec.caption, t },
        h('div', { className: 'lv-stage' },
          h(SvgFrame, { w: W, hh: H, label: aria },
            h('polygon', { points: `${ox},${oy} ${tx},${oy} ${tx},${ty}`, fill: 'rgba(150,170,210,.10)', stroke: '#d5dcea', strokeWidth: 2.4, strokeLinejoin: 'round' }),
            h('line', { x1: 60, y1: oy, x2: tx + 38, y2: oy, stroke: '#8591a8', strokeWidth: 1.6 }),
            angleArc,
            h(Txt, { x: thetaLabelX, y: thetaLabelY, size: 16, fill: '#ffb454', weight: 600, anchor: 'start' }, 'θ = ' + fmt(angle, 1) + '°'),
            h('circle', { cx, cy, r: R, fill: '#111723', stroke: '#eef2fa', strokeWidth: 4.2 }),
            h('circle', { cx, cy, r: R * 0.68, fill: 'none', stroke: '#5c6577', strokeWidth: 2 }),
            h('line', { x1: cx, y1: cy, x2: cx + R * 0.68 * Math.cos(-0.7), y2: cy - R * 0.68 * Math.sin(-0.7), stroke: '#6b7588', strokeWidth: 2 }),
            h('circle', { cx, cy, r: 4, fill: '#ffffff' }),
            h(Arrow, { x1: cx, y1: cy, x2: cx, y2: cy + mgLen, color: '#e5484d', width: 4, head: 11 }),
            h(Txt, { x: cx + 16, y: cy + mgLen - 10, size: 17, fill: '#e5484d', weight: 600, anchor: 'start' }, 'mg'),
            nLen > 2 ? h(Arrow, { x1: cx, y1: cy, x2: normalEndX, y2: normalEndY, color: '#5b8cff', width: 4, head: 11 }) : null,
            nLen > 2 ? h(Txt, { x: normalEndX + nX * 20, y: normalEndY + nY * 20, size: 17, fill: '#6f9dff', weight: 600 }, 'N') : null,
            fLen > 2 ? h(Arrow, { x1: contactX, y1: contactY, x2: frictionEndX, y2: frictionEndY, color: '#e5484d', width: 4, head: 10 }) : null,
            fLen > 2 ? h(Txt, { x: frictionEndX - cos * 20 + 4, y: frictionEndY + sin * 20 + 8, size: 16, fill: '#e5484d', weight: 600, anchor: 'end' }, 'fₖ') : null,
            h(Arrow, { x1: vStartX, y1: vStartY, x2: vEndX, y2: vEndY, color: '#3ecf8e', width: 4, head: 12 }),
            h(Txt, { x: vEndX + 8, y: vEndY - 16, size: 17, fill: '#3ecf8e', weight: 600, anchor: 'start' }, 'v'),
            h('path', {
              d: `M ${aSX.toFixed(2)} ${aSY.toFixed(2)} A ${alphaR} ${alphaR} 0 0 1 ${aEX.toFixed(2)} ${aEY.toFixed(2)}`,
              fill: 'none', stroke: '#9b6dff', strokeWidth: 3, strokeLinecap: 'round',
            }),
            h('polygon', {
              points: `${aHeadX.toFixed(2)},${aHeadY.toFixed(2)} ${(aEX - 7).toFixed(2)},${(aEY + 2).toFixed(2)} ${(aEX + 5).toFixed(2)},${(aEY - 6).toFixed(2)}`,
              fill: '#9b6dff',
            }),
            h(Txt, { x: alphaLabelX, y: alphaLabelY, size: 18, fill: '#b090ff', weight: 600 }, 'α'),
          ),
        ),
        h('div', { className: 'lv-controls' },
          h(SliderRow, { label: L(t, 'incline.angle'), value: angle, min: 5, max: 35, step: 1, onChange: setAngle, display: fmt(angle, 0) + '°' }),
          h(SliderRow, { label: L(t, 'incline.mu'), value: mu, min: 0, max: 1, step: 0.02, onChange: setMu, display: fmt(mu, 2) }),
          h(SliderRow, { label: L(t, 'incline.mass'), value: mass, min: 0.5, max: 2, step: 0.1, onChange: setMass, display: fmt(mass, 1) + ' kg' }),
          h('div', { className: 'lv-btn-row' },
            h(ResetButton, { t, onClick: () => { setAngle(angle0); setMu(mu0); setMass(mass0) } }),
          ),
        ),
        h('div', { className: 'lv-note' }, L(t, 'incline.note')),
        h(Readout, null,
          h(Chip, { label: L(t, 'incline.gravity') }, fmt(weight, 1) + ' N'),
          h(Chip, { label: L(t, 'incline.normal') }, fmt(normal, 1) + ' N'),
          h(Chip, { label: L(t, 'incline.friction') }, fmt(friction, 1) + ' N'),
          h(Chip, { label: L(t, 'incline.net') }, fmt(downForce, 1) + ' N'),
        ),
      )
    }

    /* ------------------------------------------------------------------ */
    /* 6. Gauss cylinder                                                   */
    /* ------------------------------------------------------------------ */

    function GaussCylinderVisual({ spec, t }) {
      const initialStep = clamp(Math.round(num(spec.step, 1)), 1, 4)
      const [step, setStep] = useState(initialStep)
      const ratio0 = clamp(num(spec.radiusRatio, 0.6), 0.15, 1)
      const [ratio, setRatio] = useState(ratio0)
      const law = typeof spec.chargeLaw === 'string' && spec.chargeLaw ? spec.chargeLaw : 'ρ(r) = k r'

      const W = 760
      const H = 444
      const cy = 200
      const cx = 380
      const halfLen = 230
      const rx = 32
      const ry = 74
      const x1 = cx - halfLen
      const x2 = cx + halfLen
      const gHalf = 150
      const gx1 = cx - gHalf
      const gx2 = cx + gHalf
      const gr = ry * ratio
      const grx = rx * ratio

      const chargeNodes = []
      ;[162, 238].forEach((y, row) => {
        ;[-160, -80, 0, 80, 160].forEach((dx, col) => {
          chargeNodes.push(h(Txt, { key: 'chg' + row + '-' + col, x: cx + dx, y, size: 19, fill: '#5b8cff', weight: 600, opacity: 0.75 }, '+'))
        })
      })

      const cylinderNodes = h('g', null,
        h('rect', { x: x1, y: cy - ry, width: x2 - x1, height: ry * 2, fill: 'rgba(120,145,200,.06)' }),
        h('ellipse', { cx: x1, cy, rx, ry, fill: 'rgba(120,145,200,.06)', stroke: '#c8d0dd', strokeWidth: 2.2 }),
        h('ellipse', { cx: x2, cy, rx, ry, fill: 'rgba(120,145,200,.06)', stroke: '#c8d0dd', strokeWidth: 2.2 }),
        h('line', { x1: x1, y1: cy - ry, x2: x2, y2: cy - ry, stroke: '#c8d0dd', strokeWidth: 2.2 }),
        h('line', { x1: x1, y1: cy + ry, x2: x2, y2: cy + ry, stroke: '#c8d0dd', strokeWidth: 2.2 }),
      )

      const gaussNodes = step >= 2 ? h('g', null,
        h('rect', { x: gx1, y: cy - gr, width: gx2 - gx1, height: gr * 2, fill: 'rgba(70,110,255,.17)', stroke: 'none' }),
        h('ellipse', { cx: gx1, cy, rx: grx, ry: gr, fill: 'rgba(70,110,255,.10)', stroke: '#5b8cff', strokeWidth: 2.2, strokeDasharray: '7 5' }),
        h('ellipse', { cx: gx2, cy, rx: grx, ry: gr, fill: 'rgba(70,110,255,.10)', stroke: '#5b8cff', strokeWidth: 2.2, strokeDasharray: '7 5' }),
        h('line', { x1: gx1, y1: cy - gr, x2: gx2, y2: cy - gr, stroke: '#5b8cff', strokeWidth: 2.2, strokeDasharray: '7 5' }),
        h('line', { x1: gx1, y1: cy + gr, x2: gx2, y2: cy + gr, stroke: '#5b8cff', strokeWidth: 2.2, strokeDasharray: '7 5' }),
        h(Txt, { x: cx, y: cy + Math.max(gr * 0.42, 0), size: 16, fill: '#8fb1ff', weight: 600 }, L(t, 'gauss.step2')),
        step !== 4 ? h('line', { x1: gx1, y1: 376, x2: gx2, y2: 376, stroke: '#6f9dff', strokeWidth: 2 }) : null,
        step !== 4 ? h('line', { x1: gx1, y1: 368, x2: gx1, y2: 384, stroke: '#6f9dff', strokeWidth: 2 }) : null,
        step !== 4 ? h('line', { x1: gx2, y1: 368, x2: gx2, y2: 384, stroke: '#6f9dff', strokeWidth: 2 }) : null,
        step !== 4 ? h(Txt, { x: cx, y: 400, size: 18, fill: '#8fb1ff', weight: 600 }, 'L') : null,
      ) : null

      const symmetryNodes = step === 3 ? h('g', null,
        ...[300, 360, 420, 480].flatMap((x, i) => [
          h(Arrow, { key: 'eu' + i, x1: x, y1: cy - gr, x2: x, y2: cy - gr - 68, color: '#3ecf8e', width: 3.4, head: 11 }),
          h(Arrow, { key: 'ed' + i, x1: x, y1: cy + gr, x2: x, y2: cy + gr + 68, color: '#3ecf8e', width: 3.4, head: 11 }),
        ]),
        h(Txt, { x: cx, y: 46, size: 16, fill: '#3ecf8e', weight: 600 }, L(t, 'gauss.radial')),
      ) : null

      const fluxNodes = step === 4 ? h('g', null,
        h(Arrow, { x1: 362, y1: cy - gr, x2: 362, y2: cy - gr - 76, color: '#3ecf8e', width: 3.4, head: 11 }),
        h(Arrow, { x1: 398, y1: cy - gr, x2: 398, y2: cy - gr - 76, color: '#ff9f5a', width: 3.4, head: 11 }),
        h(Txt, { x: 344, y: cy - gr - 88, size: 15, fill: '#3ecf8e', weight: 600, anchor: 'end' }, 'E'),
        h(Txt, { x: 414, y: cy - gr - 88, size: 15, fill: '#ff9f5a', weight: 600, anchor: 'start' }, 'dA'),
        h(Arrow, { x1: gx2, y1: cy, x2: gx2 + 86, y2: cy, color: '#ff9f5a', width: 3.4, head: 11 }),
        h(Arrow, { x1: gx2, y1: cy, x2: gx2, y2: cy - 76, color: '#3ecf8e', width: 3.4, head: 11 }),
        h('path', { d: `M ${gx2} ${cy - 18} L ${gx2 + 18} ${cy - 18} L ${gx2 + 18} ${cy}`, fill: 'none', stroke: '#eef3ff', strokeWidth: 1.8 }),
        h(Txt, { x: gx2 + 30, y: cy - 36, size: 14, fill: '#eef3ff', weight: 600, anchor: 'start' }, '90°'),
        h(Txt, { x: gx2 + 96, y: cy, size: 15, fill: '#ff9f5a', weight: 600, anchor: 'start' }, 'dA'),
        h(Txt, { x: gx2 - 16, y: cy - 88, size: 15, fill: '#3ecf8e', weight: 600, anchor: 'end' }, 'E'),
        h(Txt, { x: cx, y: 404, size: 20, fill: '#eef3ff', weight: 600 }, '∮ E·dA = E(2πrL)'),
      ) : null

      const desc = L(t, 'gauss.desc' + step)
      const aria = (spec.title || L(t, 'gauss.title')) + ' · ' + L(t, 'gauss.step' + step)

      return h(CardShell, { title: spec.title || L(t, 'gauss.title'), caption: spec.caption, t },
        h('div', { className: 'lv-stage' },
          h(SvgFrame, { w: W, hh: H, label: aria },
            h('line', { x1: 82, y1: cy, x2: 678, y2: cy, stroke: '#8894ab', strokeWidth: 1.5, strokeDasharray: '7 7', opacity: 0.75 }),
            chargeNodes,
            cylinderNodes,
            h('line', { x1: x1, y1: cy, x2: x1, y2: cy - ry, stroke: '#eef2fa', strokeWidth: 2 }),
            h(Txt, { x: x1 + 30, y: cy - 44, size: 19, fill: '#eef2fa', weight: 600 }, 'R'),
            gaussNodes,
            symmetryNodes,
            fluxNodes,
            h(Txt, { x: cx, y: 430, size: 20, fill: '#eef3ff', weight: 600 }, law),
          ),
        ),
        h('div', { className: 'lv-controls' },
          h(Tabs, {
            label: L(t, 'gauss.title'),
            value: step,
            onChange: setStep,
            items: [1, 2, 3, 4].map((s) => ({ value: s, label: L(t, 'gauss.step' + s) })),
          }),
          step >= 2 ? h(SliderRow, {
            label: L(t, 'gauss.ratio'), value: ratio, min: 0.15, max: 1, step: 0.01,
            onChange: setRatio, display: fmt(ratio, 2),
          }) : null,
          h('div', { className: 'lv-btn-row' },
            h(ResetButton, { t, onClick: () => { setStep(initialStep); setRatio(ratio0) } }),
          ),
        ),
        h('div', { className: 'lv-note' }, desc),
        step === 4 ? h('div', { className: 'lv-formula-strip' },
          h(MathText, null, 'E(r) = k r² / (3ε₀)'),
          h('span', { style: { marginLeft: 8, fontSize: 12, opacity: 0.75 } }, L(t, 'gauss.result')),
        ) : null,
      )
    }

    /* ------------------------------------------------------------------ */
    /* 7. Unit circle                                                      */
    /* ------------------------------------------------------------------ */

    function UnitCircleVisual({ spec, t }) {
      const angle0 = clamp(num(spec.angle, 45), 0, 360)
      const [angle, setAngle] = useState(angle0)
      const rad = angle * Math.PI / 180
      const ca = Math.cos(rad)
      const sa = Math.sin(rad)

      const W = 560
      const H = 520
      const cx = 280
      const cy = 260
      const R = 180
      const PX = cx + R * ca
      const PY = cy - R * sa

      const arcR = 62
      let angleArc = null
      if (angle >= 359.99) {
        angleArc = h('circle', { cx, cy, r: arcR, fill: 'none', stroke: '#ffb454', strokeWidth: 2.4 })
      } else if (angle > 0.01) {
        const ex = cx + arcR * ca
        const ey = cy - arcR * sa
        angleArc = h('path', {
          d: `M ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 ${angle > 180 ? 1 : 0} 0 ${ex.toFixed(2)} ${ey.toFixed(2)}`,
          fill: 'none', stroke: '#ffb454', strokeWidth: 2.4, strokeLinecap: 'round',
        })
      }
      const mid = rad / 2
      const thetaLabelX = cx + 86 * Math.cos(mid)
      const thetaLabelY = cy - 86 * Math.sin(mid)

      const aria = (spec.title || L(t, 'uc.title')) + ' · θ = ' + fmt(angle, 0) + '° · cos = ' + fmt(ca, 3) + ' · sin = ' + fmt(sa, 3)

      return h(CardShell, { title: spec.title || L(t, 'uc.title'), caption: spec.caption, t },
        h('div', { className: 'lv-stage' },
          h(SvgFrame, { w: W, hh: H, label: aria },
            h(Arrow, { x1: cx, y1: cy, x2: cx, y2: 32, color: '#5c6880', width: 1.5, head: 8 }),
            h(Arrow, { x1: cx, y1: cy, x2: 532, y2: cy, color: '#5c6880', width: 1.5, head: 8 }),
            h(Txt, { x: 536, y: cy - 18, size: 14, fill: '#8d9ab2', weight: 500, anchor: 'end' }, 'x'),
            h(Txt, { x: cx + 12, y: 22, size: 14, fill: '#8d9ab2', weight: 500, anchor: 'start' }, 'y'),
            h('circle', { cx, cy, r: R, fill: 'rgba(91,140,255,.06)', stroke: '#dfe6f5', strokeWidth: 2.5 }),
            h(Txt, { x: cx + R + 14, y: cy + 18, size: 13, fill: '#93a0b9' }, '1'),
            h(Txt, { x: cx - R - 14, y: cy + 18, size: 13, fill: '#93a0b9' }, '−1'),
            h(Txt, { x: cx + 14, y: cy - R - 12, size: 13, fill: '#93a0b9' }, '1'),
            h(Txt, { x: cx + 16, y: cy + R + 12, size: 13, fill: '#93a0b9' }, '−1'),
            angleArc,
            angle > 0.01 ? h(Txt, { x: thetaLabelX, y: thetaLabelY, size: 18, fill: '#ffb454', weight: 600 }, 'θ') : null,
            h('line', { x1: PX, y1: PY, x2: PX, y2: cy, stroke: '#7aa2ff', strokeWidth: 1.6, strokeDasharray: '4 5', opacity: 0.85 }),
            h('line', { x1: PX, y1: PY, x2: cx, y2: PY, stroke: '#3ecf8e', strokeWidth: 1.6, strokeDasharray: '4 5', opacity: 0.85 }),
            h('line', { x1: cx, y1: cy, x2: PX, y2: cy, stroke: '#5b8cff', strokeWidth: 4.5, strokeLinecap: 'round' }),
            h('line', { x1: cx, y1: cy, x2: cx, y2: PY, stroke: '#3ecf8e', strokeWidth: 4.5, strokeLinecap: 'round' }),
            Math.abs(PX - cx) > 26 ? h(Txt, { x: (cx + PX) / 2, y: cy + 24, size: 14, fill: '#8fb1ff', weight: 600 }, 'cos θ') : null,
            Math.abs(PY - cy) > 26 ? h(Txt, { x: cx - 12, y: (cy + PY) / 2, size: 14, fill: '#6fe0aa', weight: 600, anchor: 'end' }, 'sin θ') : null,
            h('circle', { cx: PX, cy: PY, r: 7, fill: '#6f9dff', stroke: '#ffffff', strokeWidth: 2.4 }),
            h('circle', { cx, cy, r: 3, fill: '#eef3ff' }),
          ),
        ),
        h('div', { className: 'lv-controls' },
          h(SliderRow, { label: L(t, 'uc.angle'), value: angle, min: 0, max: 360, step: 1, onChange: setAngle, display: fmt(angle, 0) + '°' }),
          h('div', { className: 'lv-btn-row' },
            h(ResetButton, { t, onClick: () => setAngle(angle0) }),
          ),
        ),
        h(Readout, null,
          h(Chip, { label: L(t, 'uc.cos') }, fmt(ca, 3)),
          h(Chip, { label: L(t, 'uc.sin') }, fmt(sa, 3)),
          h(Chip, { label: L(t, 'uc.point') }, '(' + fmt(ca, 3) + ', ' + fmt(sa, 3) + ')'),
        ),
      )
    }

    /* ------------------------------------------------------------------ */
    /* 8. Right triangle                                                   */
    /* ------------------------------------------------------------------ */

    function TriangleVisual({ spec, t }) {
      const a0 = clamp(num(spec.a, 3), 0.5, 20)
      const b0 = clamp(num(spec.b, 4), 0.5, 20)
      const [a, setA] = useState(a0)
      const [b, setB] = useState(b0)
      const c = Math.hypot(a, b)
      const theta = Math.atan2(b, a)

      const W = 620
      const H = 430
      const scale = Math.min(360 / Math.max(a, 0.1), 290 / Math.max(b, 0.1), 48)
      const ax = 100
      const ay = 360
      const bx = ax + a * scale
      const by = ay
      const cx = bx
      const cyy = ay - b * scale
      const thetaDeg = theta * 180 / Math.PI
      const arcR = 48
      const arcEX = ax + arcR * Math.cos(theta)
      const arcEY = ay - arcR * Math.sin(theta)
      const thetaLabelX = ax + 74 * Math.cos(theta / 2)
      const thetaLabelY = ay - 74 * Math.sin(theta / 2)

      const aria = (spec.title || L(t, 'tri.title')) + ' · a = ' + fmt(a, 2) + ', b = ' + fmt(b, 2) + ', c = ' + fmt(c, 2)
      const perim = a + b + c
      const area = (a * b) / 2

      return h(CardShell, { title: spec.title || L(t, 'tri.title'), caption: spec.caption, t },
        h('div', { className: 'lv-stage' },
          h(SvgFrame, { w: W, hh: H, label: aria },
            h('polygon', { points: `${ax},${ay} ${bx},${by} ${cx},${cyy}`, fill: 'rgba(91,140,255,.10)', stroke: '#dfe6f5', strokeWidth: 2.6, strokeLinejoin: 'round' }),
            h('path', { d: `M ${bx - 16} ${by} L ${bx - 16} ${by - 16} L ${bx} ${by - 16}`, fill: 'none', stroke: '#93a0b9', strokeWidth: 1.8 }),
            h('path', { d: `M ${ax + arcR} ${ay} A ${arcR} ${arcR} 0 0 0 ${arcEX.toFixed(2)} ${arcEY.toFixed(2)}`, fill: 'none', stroke: '#ffb454', strokeWidth: 2.2 }),
            h(Txt, { x: thetaLabelX, y: thetaLabelY, size: 15, fill: '#ffb454', weight: 600, anchor: 'start' }, 'θ = ' + fmt(thetaDeg, 1) + '°'),
            h(Txt, { x: (ax + bx) / 2, y: ay + 24, size: 16, fill: '#eef3ff', weight: 600 }, 'a = ' + fmt(a, 2)),
            h(Txt, { x: bx + 16, y: (by + cyy) / 2, size: 16, fill: '#eef3ff', weight: 600, anchor: 'start' }, 'b = ' + fmt(b, 2)),
            h(Txt, { x: (ax + cx) / 2 - 12, y: (ay + cyy) / 2 - 14, size: 16, fill: '#8fb1ff', weight: 600, anchor: 'end' }, 'c = ' + fmt(c, 2)),
          ),
        ),
        h('div', { className: 'lv-controls' },
          h(SliderRow, { label: L(t, 'tri.a'), value: a, min: 1, max: 10, step: 0.1, onChange: setA, display: fmt(a, 2) }),
          h(SliderRow, { label: L(t, 'tri.b'), value: b, min: 1, max: 10, step: 0.1, onChange: setB, display: fmt(b, 2) }),
          h('div', { className: 'lv-btn-row' },
            h(ResetButton, { t, onClick: () => { setA(a0); setB(b0) } }),
          ),
        ),
        h(Readout, null,
          h(Chip, { label: L(t, 'tri.c') }, fmt(c, 3)),
          h(Chip, { label: L(t, 'tri.angle') }, fmt(thetaDeg, 1) + '°'),
          h(Chip, { label: L(t, 'tri.area') }, fmt(area, 2)),
          h(Chip, { label: L(t, 'tri.perimeter') }, fmt(perim, 2)),
        ),
      )
    }

    /* ------------------------------------------------------------------ */
    /* 9. Static schematics                                                */
    /* ------------------------------------------------------------------ */

    const SVG_COLORS = {
      white: '#eef2fa', blue: '#5b8cff', indigo: '#7c8cff', green: '#3ecf8e', red: '#e5484d',
      orange: '#ff9f5a', purple: '#9b6dff', gray: '#8c96aa', grey: '#8c96aa', yellow: '#ffd166',
      cyan: '#4dd0e1', pink: '#ff7ab6', teal: '#2bb8a8', black: '#0b0f17', lightgray: '#c9d2e3',
    }
    function svgColor(value, fallback) {
      if (typeof value !== 'string' || value.trim() === '') return fallback
      const v = value.trim()
      if (v === 'none' || v === 'transparent') return v
      const named = SVG_COLORS[v.toLowerCase()]
      if (named) return named
      if (/^#[0-9a-fA-F]{3,8}$/u.test(v)) return v
      if (/^rgba?\([\d.,\s%]+\)$/u.test(v)) return v
      return fallback
    }
    function dashOf(value) {
      if (Array.isArray(value)) return value.map((v) => Number(v)).filter((v) => Number.isFinite(v)).join(' ') || undefined
      if (typeof value === 'string' && value.trim() !== '') return value
      return undefined
    }
    function renderSchematicElement(el, i) {
      if (!el || typeof el !== 'object') return null
      const kind = typeof el.kind === 'string' ? el.kind.toLowerCase() : ''
      const key = 'se' + i
      const nv = (v, d) => {
        const n = Number(v)
        return Number.isFinite(n) ? n : d
      }
      const dash = dashOf(el.dash)
      const op = nv(el.opacity, 1)
      const sw = nv(el.strokeWidth, nv(el.lineWidth, 2))
      switch (kind) {
        case 'line': {
          const stroke = svgColor(el.stroke || el.color, '#eef2fa')
          return h('line', {
            key, x1: nv(el.x1, 0), y1: nv(el.y1, 0), x2: nv(el.x2, 0), y2: nv(el.y2, 0),
            stroke, strokeWidth: nv(el.width, 3), strokeDasharray: dash, strokeLinecap: 'round', opacity: op,
          })
        }
        case 'arrow': {
          const color = svgColor(el.color || el.stroke, '#eef2fa')
          return h(Arrow, {
            key, x1: nv(el.x1, 0), y1: nv(el.y1, 0), x2: nv(el.x2, 0), y2: nv(el.y2, 0),
            color, width: nv(el.width, 3.4), head: nv(el.head, 12), dash, opacity: op, both: el.both === true,
          })
        }
        case 'rect': {
          const w = nv(el.w, nv(el.width, 0))
          const hh = nv(el.h, nv(el.height, 0))
          if (!(w > 0) || !(hh > 0)) return null
          return h('rect', {
            key, x: nv(el.x, 0), y: nv(el.y, 0), width: w, height: hh, rx: nv(el.rx, 0),
            fill: svgColor(el.fill, 'none'), stroke: svgColor(el.stroke, 'none'),
            strokeWidth: sw, strokeDasharray: dash, opacity: op,
          })
        }
        case 'circle': {
          return h('circle', {
            key, cx: nv(el.cx, 0), cy: nv(el.cy, 0), r: Math.max(0, nv(el.r, 5)),
            fill: svgColor(el.fill, 'none'), stroke: svgColor(el.stroke, 'none'), strokeWidth: sw,
            strokeDasharray: dash, opacity: op,
          })
        }
        case 'ellipse': {
          const cx = nv(el.cx, 0)
          const cy = nv(el.cy, 0)
          const rot = nv(el.rotate, 0)
          return h('ellipse', {
            key, cx, cy, rx: Math.max(0, nv(el.rx, 10)), ry: Math.max(0, nv(el.ry, 10)),
            fill: svgColor(el.fill, 'none'), stroke: svgColor(el.stroke, 'none'), strokeWidth: sw,
            strokeDasharray: dash, opacity: op,
            transform: rot ? `rotate(${rot} ${cx} ${cy})` : undefined,
          })
        }
        case 'polygon': {
          const pts = Array.isArray(el.points) ? el.points : []
          let points = ''
          if (pts.length && Array.isArray(pts[0])) {
            points = pts.filter((p) => Array.isArray(p) && p.length >= 2)
              .map((p) => Number(p[0]).toFixed(2) + ',' + Number(p[1]).toFixed(2)).join(' ')
          } else if (pts.length >= 6) {
            const chunks = []
            for (let j = 0; j + 1 < pts.length; j += 2) {
              const x = Number(pts[j])
              const y = Number(pts[j + 1])
              if (Number.isFinite(x) && Number.isFinite(y)) chunks.push(x + ',' + y)
            }
            points = chunks.join(' ')
          }
          if (!points) return null
          return h('polygon', {
            key, points, fill: svgColor(el.fill, 'none'), stroke: svgColor(el.stroke, 'none'),
            strokeWidth: sw, strokeDasharray: dash, strokeLinejoin: 'round', opacity: op,
          })
        }
        case 'path': {
          if (typeof el.d !== 'string' || !el.d.trim()) return null
          return h('path', {
            key, d: el.d, fill: svgColor(el.fill, 'none'), stroke: svgColor(el.stroke, 'none'),
            strokeWidth: sw, strokeDasharray: dash, strokeLinecap: 'round', strokeLinejoin: 'round', opacity: op,
          })
        }
        case 'arc': {
          const cx = nv(el.cx, 0)
          const cy = nv(el.cy, 0)
          const r = Math.max(1, nv(el.r, 20))
          const start = nv(el.start, 0)
          const end = nv(el.end, 90)
          const rad = (deg) => deg * Math.PI / 180
          const sx = cx + r * Math.cos(rad(start))
          const sy = cy - r * Math.sin(rad(start))
          const ex = cx + r * Math.cos(rad(end))
          const ey = cy - r * Math.sin(rad(end))
          const delta = end - start
          const large = Math.abs(delta) > 180 ? 1 : 0
          const sweep = delta >= 0 ? 0 : 1
          const d = `M ${sx.toFixed(2)} ${sy.toFixed(2)} A ${r} ${r} 0 ${large} ${sweep} ${ex.toFixed(2)} ${ey.toFixed(2)}`
          return h('path', {
            key, d, fill: 'none', stroke: svgColor(el.stroke || el.color, '#eef2fa'),
            strokeWidth: sw, strokeDasharray: dash, strokeLinecap: 'round', opacity: op,
          })
        }
        case 'text': {
          if (el.text == null) return null
          return h(Txt, {
            key, x: nv(el.x, 0), y: nv(el.y, 0), size: nv(el.size, 20),
            fill: svgColor(el.color || el.fill, '#eef2fa'),
            anchor: el.anchor === 'start' || el.anchor === 'end' ? el.anchor : 'middle',
            weight: nv(el.weight, 500), opacity: op, rotate: nv(el.rotate, undefined),
            italic: el.italic === true, mono: el.mono === true,
          }, String(el.text))
        }
        case 'dot': {
          return h('circle', {
            key, cx: nv(el.x, 0), cy: nv(el.y, 0), r: Math.max(0, nv(el.r, 5)),
            fill: svgColor(el.fill || el.color, '#eef2fa'),
            stroke: svgColor(el.stroke, 'none'), strokeWidth: sw, opacity: op,
          })
        }
        default:
          return null
      }
    }
    function SchematicVisual({ spec, t }) {
      const W = clamp(Math.round(num(spec.width, 900)), 320, 1400)
      const H = clamp(Math.round(num(spec.height, 620)), 200, 1200)
      const rawElements = Array.isArray(spec.elements) ? spec.elements.slice(0, 160) : []
      const nodes = rawElements.map((el, i) => renderSchematicElement(el, i))
      const legend = Array.isArray(spec.legend) ? spec.legend.slice(0, 8) : []
      const legendNodes = legend.map((item, i) => {
        if (!item || typeof item !== 'object') return null
        const label = item.label == null ? '' : String(item.label)
        if (!label) return null
        return h('span', { key: 'lg' + i },
          h('i', { className: 'lv-dot', style: { background: svgColor(item.color, '#eef2fa') } }),
          h('span', null, label),
        )
      }).filter(Boolean)
      const title = spec.title || L(t, 'schematic.title')
      const caption = typeof spec.caption === 'string' ? spec.caption : ''
      const aria = title + (caption ? ' · ' + caption : '')
      return h(CardShell, { title, t },
        h('div', { className: 'lv-stage' },
          h(SvgFrame, { w: W, hh: H, label: aria }, nodes),
        ),
        (legendNodes.length || caption)
          ? h('div', { className: 'lv-figure-foot' },
              legendNodes.length ? h('div', { className: 'lv-figure-legend' }, legendNodes) : null,
              caption ? h('div', { className: 'lv-figure-caption' }, caption) : null,
            )
          : null,
      )
    }

    /* ------------------------------------------------------------------ */
    /* 10. Charged disk ring integration                                   */
    /* ------------------------------------------------------------------ */

    function ChargedDiskVisual({ spec, t }) {
      const r0 = clamp(num(spec.r, 0.62), 0.15, 0.92)
      const z0 = clamp(num(spec.z, 1.1), 0.4, 1.8)
      const [ratio, setRatio] = useState(r0)
      const [zRatio, setZRatio] = useState(z0)

      const W = 900
      const H = 640
      const cx = 450
      const cy = 458
      const RX = 350
      const RY = 112
      const rx = RX * ratio
      const ry = RY * ratio
      const zPx = zRatio * 172
      const py = cy - zPx
      const dist = Math.sqrt(zRatio * zRatio + ratio * ratio)
      const ringStroke = clamp(7 + 7 * ratio, 9, 15)
      const cap = typeof spec.caption === 'string' && spec.caption ? spec.caption : L(t, 'disk.caption')
      const aria = (spec.title || L(t, 'disk.title')) + ' · r/R = ' + fmt(ratio, 2) + ' · z/R = ' + fmt(zRatio, 2)
      const diagLabelX = cx + rx * 0.72 + 16
      const diagLabelY = (py + cy) / 2 - 16

      return h(CardShell, { title: spec.title || L(t, 'disk.title'), t },
        h('div', { className: 'lv-stage' },
          h(SvgFrame, { w: W, hh: H, label: aria },
            h('ellipse', { cx, cy, rx: RX, ry: RY, fill: 'rgba(160,176,204,.055)', stroke: '#eef2fa', strokeWidth: 3.4 }),
            h('line', { x1: cx, y1: cy, x2: cx + RX, y2: cy, stroke: '#eef2fa', strokeWidth: 3 }),
            h(Txt, { x: cx + RX - 34, y: cy - 34, size: 30, fill: '#eef2fa', weight: 600 }, 'R'),
            h('ellipse', { cx, cy, rx, ry, fill: 'none', stroke: '#5b8cff', strokeWidth: ringStroke, opacity: 0.92 }),
            h('line', { x1: cx, y1: cy, x2: cx + rx, y2: cy, stroke: '#5b8cff', strokeWidth: 4 }),
            h(Txt, { x: cx + rx * 0.52, y: cy + 36, size: 30, fill: '#6f9dff', weight: 600 }, 'r'),
            h(Txt, { x: cx + rx * 0.64, y: cy - ry - 24, size: 25, fill: '#6f9dff', weight: 600 }, 'dr'),
            h('line', { x1: cx, y1: cy, x2: cx, y2: py, stroke: '#eef2fa', strokeWidth: 2.4, strokeDasharray: '10 10', opacity: 0.88 }),
            h(Txt, { x: cx - 30, y: (cy + py) / 2, size: 30, fill: '#eef2fa', weight: 500, anchor: 'end' }, 'z'),
            h('line', { x1: cx + rx, y1: cy, x2: cx, y2: py, stroke: '#cbd4e6', strokeWidth: 2.4, strokeDasharray: '8 8', opacity: 0.8 }),
            h(Txt, { x: diagLabelX, y: diagLabelY, size: 26, fill: '#eef2fa', weight: 500, anchor: 'start' }, '√(z² + r²)'),
            h('circle', { cx, cy, r: 6, fill: '#eef2fa' }),
            h('circle', { cx, cy: py, r: 8, fill: '#eef2fa' }),
            h(Txt, { x: cx + 24, y: py, size: 30, fill: '#eef2fa', weight: 500, anchor: 'start' }, 'P'),
            h(Arrow, { x1: cx, y1: py, x2: cx, y2: py - 100, color: '#3ecf8e', width: 5, head: 16 }),
            h(Txt, { x: cx + 24, y: py - 84, size: 30, fill: '#3ecf8e', weight: 600, anchor: 'start' }, 'E'),
          ),
        ),
        h('div', { className: 'lv-controls' },
          h(SliderRow, {
            label: L(t, 'disk.r'), value: ratio, min: 0.15, max: 0.92, step: 0.01,
            onChange: setRatio, display: fmt(ratio, 2),
          }),
          h(SliderRow, {
            label: L(t, 'disk.z'), value: zRatio, min: 0.4, max: 1.8, step: 0.02,
            onChange: setZRatio, display: fmt(zRatio, 2),
          }),
          h('div', { className: 'lv-btn-row' },
            h(ResetButton, { t, onClick: () => { setRatio(r0); setZRatio(z0) } }),
          ),
        ),
        h(Readout, null,
          h(Chip, { label: L(t, 'disk.r') }, fmt(ratio, 2)),
          h(Chip, { label: L(t, 'disk.z') }, fmt(zRatio, 2)),
          h(Chip, { label: L(t, 'disk.distance') }, fmt(dist, 3)),
        ),
        h('div', { className: 'lv-figure-foot', style: { paddingTop: 0 } },
          h('div', { className: 'lv-figure-caption' }, cap),
        ),
      )
    }

    /* ------------------------------------------------------------------ */
    /* 11. Comparison table                                                */
    /* ------------------------------------------------------------------ */

    function isMathCell(text) {
      const s = String(text == null ? '' : text)
      if (/[\\^_=∝√∫∑πμθωαβγλρσΔ∞·×±]/.test(s)) return true
      if (/[\u3400-\u9fff]/.test(s)) return false
      return /[A-Za-z0-9]/.test(s)
    }
    function TableCell({ cell }) {
      const isObj = cell && typeof cell === 'object' && !Array.isArray(cell)
      const raw = isObj
        ? (cell.formula != null ? cell.formula : (cell.text != null ? cell.text : (cell.value != null ? cell.value : '')))
        : cell
      const text = raw == null ? '' : String(raw)
      const math = isObj && typeof cell.math === 'boolean' ? cell.math : isMathCell(text)
      return math ? h(MathText, null, text) : text
    }
    function CompareTableVisual({ spec, t }) {
      let columns = Array.isArray(spec.columns) ? spec.columns.slice(0, 6) : []
      let rows = Array.isArray(spec.rows) ? spec.rows.slice(0, 14).filter((r) => Array.isArray(r)) : []
      if (!columns.length && rows.length) {
        columns = rows[0].slice(0, 6)
        rows = rows.slice(1)
      }
      if (!columns.length) return h(ParseErrorCard, { code: JSON.stringify(spec), t })
      const title = spec.title || L(t, 'table.title')
      const caption = typeof spec.caption === 'string' ? spec.caption : ''
      const head = h('tr', null, columns.map((cell, i) =>
        h('th', { key: 'h' + i, scope: 'col' }, h(TableCell, { cell }))))
      const body = rows.map((row, ri) => h('tr', { key: 'r' + ri },
        columns.map((_, ci) => {
          const cell = row[ci] != null ? row[ci] : ''
          return ci === 0
            ? h('th', { key: 'c' + ci, scope: 'row' }, h(TableCell, { cell }))
            : h('td', { key: 'c' + ci }, h(TableCell, { cell }))
        }),
      ))
      return h(CardShell, { title, t },
        h('div', { className: 'lv-table-stage' },
          h('div', { className: 'lv-table-scroll' },
            h('table', { className: 'lv-table', 'aria-label': title },
              h('thead', null, head),
              h('tbody', null, body),
            ),
          ),
          caption ? h('div', { className: 'lv-figure-foot' }, h('div', { className: 'lv-figure-caption' }, caption)) : null,
        ),
      )
    }

    /* ------------------------------------------------------------------ */
    /* 15. Plane vector orthogonal decomposition                           */
    /* ------------------------------------------------------------------ */

    function VectorDecomposeVisual({ spec, t }) {
      const m0 = clamp(num(spec.magnitude, 5), 1, 10)
      const angle0 = clamp(num(spec.angle, 37), 0, 360)
      const [m, setM] = useState(m0)
      const [angle, setAngle] = useState(angle0)

      const unit = typeof spec.unit === 'string' ? spec.unit.trim().slice(0, 12) : ''
      const u = unit ? ' ' + unit : ''
      const rad = angle * Math.PI / 180
      const ca = Math.cos(rad)
      const sa = Math.sin(rad)
      const vx = Math.abs(m * ca) < 1e-9 ? 0 : m * ca
      const vy = Math.abs(m * sa) < 1e-9 ? 0 : m * sa

      const W = 640
      const H = 480
      const cx = 320
      const cy = 240
      const scale = Math.min(30, 200 / Math.max(m, 1))
      const PX = cx + vx * scale
      const PY = cy - vy * scale
      const vpx = PX - cx
      const vpy = PY - cy
      const ax = Math.abs(vpx)
      const ay = Math.abs(vpy)
      const vecLen = Math.hypot(vpx, vpy) || 1
      const signX = vx < -1e-9 ? -1 : 1
      const signY = vy < -1e-9 ? -1 : 1

      /* Grid: one unit per line, every other line a little stronger. */
      const gridNodes = []
      const kx = Math.floor((cx - 26) / scale)
      const kyUp = Math.floor((cy - 26) / scale)
      const kyDn = Math.floor((H - 26 - cy) / scale)
      for (let k = -kx; k <= kx; k++) {
        if (k === 0) continue
        const X = cx + k * scale
        gridNodes.push(h('line', {
          key: 'gx' + k, x1: X, y1: 22, x2: X, y2: H - 22, strokeWidth: 1,
          stroke: k % 2 === 0 ? 'rgba(130,150,190,.12)' : 'rgba(130,150,190,.06)',
        }))
      }
      for (let k = -kyDn; k <= kyUp; k++) {
        if (k === 0) continue
        const Y = cy - k * scale
        gridNodes.push(h('line', {
          key: 'gy' + k, x1: 22, y1: Y, x2: W - 22, y2: Y, strokeWidth: 1,
          stroke: k % 2 === 0 ? 'rgba(130,150,190,.12)' : 'rgba(130,150,190,.06)',
        }))
      }

      /* Tick numbers every 2 units, always on the side away from the vector. */
      const tickNodes = []
      const xTickY = cy + signY * 15
      const yTickX = cx - signX * 8
      const kxT = Math.min(kx, Math.floor(250 / scale))
      for (let k = -kxT; k <= kxT; k++) {
        if (k === 0 || k % 2 !== 0) continue
        tickNodes.push(h(Txt, { key: 'tx' + k, x: cx + k * scale, y: xTickY, size: 11.5, fill: '#8491aa', weight: 500 }, fmtAxis(k, 0)))
      }
      for (let k = -kyDn; k <= kyUp; k++) {
        if (k === 0 || k % 2 !== 0 || Math.abs(k * scale) > 190) continue
        tickNodes.push(h(Txt, { key: 'ty' + k, x: yTickX, y: cy - k * scale, size: 11.5, fill: '#8491aa', weight: 500, anchor: signX > 0 ? 'end' : 'start' }, fmtAxis(k, 0)))
      }

      /* Decomposition geometry. */
      const showVxArrow = ax >= 6
      const showVyArrow = ay >= 6
      const showVxLabel = ax >= 36 && ay >= 44
      const showVyLabel = ay >= 36 && ax >= 44
      const showRightAngle = ax >= 14 && ay >= 14
      const markS = clamp(Math.min(ax, ay) * 0.35, 5, 10)

      const arcR = clamp(vecLen * 0.3, 24, 54)
      const midRad = rad / 2
      const labelR = arcR + 15
      let arcNode = null
      if (angle >= 359.99) {
        arcNode = h('circle', { cx, cy, r: arcR, fill: 'none', stroke: '#ffb454', strokeWidth: 2.2 })
      } else if (angle > 0.01) {
        arcNode = h('path', {
          d: `M ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 ${angle > 180 ? 1 : 0} 0 ${(cx + arcR * ca).toFixed(2)} ${(cy - arcR * sa).toFixed(2)}`,
          fill: 'none', stroke: '#ffb454', strokeWidth: 2.2, strokeLinecap: 'round',
        })
      }

      /* Where to put the θ glyph: outside the arc, nudged away from axes and ticks. */
      let tgx = cx + 25
      let tgy = cy + 17
      if (angle > 0.01) {
        if (angle > 330) {
          tgx = cx - labelR + 2
          tgy = cy - signY * 18
        } else if (angle < 180 && labelR * Math.abs(Math.sin(midRad)) < 13) {
          tgx = cx + 25
          tgy = cy + 17
        } else {
          tgx = cx + labelR * Math.cos(midRad)
          tgy = cy - labelR * Math.sin(midRad)
          if (Math.abs(Math.cos(midRad)) < 0.14) tgx += signX > 0 ? 20 : -20
        }
        if (angle <= 330 && Math.abs(tgy - xTickY) < 13) {
          const tickStep = 2 * scale
          const nearTickX = cx + Math.round((tgx - cx) / tickStep) * tickStep
          if (Math.abs(nearTickX - cx) <= kxT * scale && Math.abs(tgx - nearTickX) < 22) {
            tgy = cy - signY * 18
          }
        }
      }

      const sumSq = vx * vx + vy * vy
      const magSq = m * m
      const vLabelX = PX + (vpx / vecLen) * 17
      const vLabelY = PY + (vpy / vecLen) * 17
      const unitSuffix = unit ? ' (' + unit + ')' : ''
      const aria = (spec.title || L(t, 'vd.title'))
        + ' · |v| = ' + fmt(m, 2) + u
        + ' · θ = ' + fmt(angle, 0) + '°'
        + ' · vx = ' + fmt(vx, 3) + u
        + ' · vy = ' + fmt(vy, 3) + u

      return h(CardShell, { title: spec.title || L(t, 'vd.title'), caption: spec.caption, t },
        h('div', { className: 'lv-stage' },
          h(SvgFrame, { w: W, hh: H, label: aria },
            h('g', null, gridNodes),
            h(Arrow, { x1: 22, y1: cy, x2: W - 22, y2: cy, color: '#5c6880', width: 1.5, head: 8 }),
            h(Arrow, { x1: cx, y1: H - 22, x2: cx, y2: 22, color: '#5c6880', width: 1.5, head: 8 }),
            h(Txt, { x: W - 28, y: cy - 16, size: 14, fill: '#8d9ab2', weight: 600, anchor: 'end' }, 'x'),
            h(Txt, { x: cx + 12, y: 24, size: 14, fill: '#8d9ab2', weight: 600, anchor: 'start' }, 'y'),
            h(Txt, { x: cx - 12, y: cy + 14, size: 12.5, fill: '#8d9ab2', weight: 500, anchor: 'end' }, 'O'),
            h('g', null, tickNodes),
            ax >= 3 && ay >= 3 ? h('polygon', {
              points: `${cx},${cy} ${PX},${cy} ${PX},${PY} ${cx},${PY}`,
              fill: 'rgba(255,180,84,.045)',
            }) : null,
            arcNode,
            angle > 0.01 ? h(Txt, { x: tgx, y: tgy, size: 15, fill: '#ffb454', weight: 650, italic: true }, 'θ') : null,
            ay >= 3 ? h('line', { x1: PX, y1: PY, x2: PX, y2: cy, stroke: '#7aa2ff', strokeWidth: 1.6, strokeDasharray: '4 5', opacity: 0.8 }) : null,
            ax >= 3 ? h('line', { x1: PX, y1: PY, x2: cx, y2: PY, stroke: '#3ecf8e', strokeWidth: 1.6, strokeDasharray: '4 5', opacity: 0.8 }) : null,
            showRightAngle ? h('path', {
              d: `M ${(PX - signX * markS).toFixed(2)} ${cy} L ${(PX - signX * markS).toFixed(2)} ${(cy - signY * markS).toFixed(2)} L ${PX.toFixed(2)} ${(cy - signY * markS).toFixed(2)}`,
              fill: 'none', stroke: 'rgba(160,175,205,.72)', strokeWidth: 1.5,
            }) : null,
            showVxArrow ? h(Arrow, { x1: cx, y1: cy, x2: PX, y2: cy, color: '#5b8cff', width: 4.5, head: 9 }) : null,
            showVyArrow ? h(Arrow, { x1: cx, y1: cy, x2: cx, y2: PY, color: '#3ecf8e', width: 4.5, head: 9 }) : null,
            h(Arrow, { x1: cx, y1: cy, x2: PX, y2: PY, color: '#ffb454', width: 4.5, head: 11 }),
            ax >= 6 ? h('circle', { cx: PX, cy, r: 4, fill: '#5b8cff', stroke: '#0b0f17', strokeWidth: 1.5 }) : null,
            ay >= 6 ? h('circle', { cx, cy: PY, r: 4, fill: '#3ecf8e', stroke: '#0b0f17', strokeWidth: 1.5 }) : null,
            h('circle', { cx: PX, cy: PY, r: 6, fill: '#ffb454', stroke: '#ffffff', strokeWidth: 2.2 }),
            h('circle', { cx, cy, r: 3, fill: '#eef3ff' }),
            h(Txt, { x: vLabelX, y: vLabelY, size: 16, fill: '#ffb454', weight: 700, italic: true }, 'v'),
            showVxLabel ? h(Txt, { x: cx + vpx * 0.72, y: cy - signY * 17, size: 13.5, fill: '#8fb1ff', weight: 600 }, 'vx') : null,
            showVyLabel ? h(Txt, { x: cx + signX * 17, y: cy + vpy * 0.72, size: 13.5, fill: '#6fe0aa', weight: 600 }, 'vy') : null,
          ),
        ),
        h('div', { className: 'lv-vd-formula' },
          h('div', { className: 'lv-vd-eq lv-vd-eq-x' },
            h('span', { className: 'lv-vd-dot', style: { background: '#5b8cff' } }),
            h('span', null, 'vx = |v| cos θ = ' + fmt(m, 2) + ' cos ' + fmt(angle, 0) + '° = '),
            h('strong', null, fmt(vx, 3) + u),
          ),
          h('div', { className: 'lv-vd-eq lv-vd-eq-y' },
            h('span', { className: 'lv-vd-dot', style: { background: '#3ecf8e' } }),
            h('span', null, 'vy = |v| sin θ = ' + fmt(m, 2) + ' sin ' + fmt(angle, 0) + '° = '),
            h('strong', null, fmt(vy, 3) + u),
          ),
        ),
        h('div', { className: 'lv-controls' },
          h(SliderRow, {
            label: L(t, 'vd.magnitude') + unitSuffix, value: m, min: 1, max: 10, step: 0.1, onChange: setM,
            display: fmt(m, 2),
          }),
          h(SliderRow, {
            label: L(t, 'vd.angle'), value: angle, min: 0, max: 360, step: 1, onChange: setAngle,
            display: fmt(angle, 0) + '°',
          }),
          h('div', { className: 'lv-btn-row' },
            h(ResetButton, { t, onClick: () => { setM(m0); setAngle(angle0) } }),
          ),
        ),
        h(Readout, null,
          h(Chip, { label: '|v|' }, fmt(m, 2) + u),
          h(Chip, { label: 'θ' }, fmt(angle, 0) + '°'),
          h(Chip, { label: 'vx' }, fmt(vx, 3) + u),
          h(Chip, { label: 'vy' }, fmt(vy, 3) + u),
          h('span', { className: 'lv-chip lv-vd-check' },
            h('span', null, L(t, 'vd.check')),
            h('strong', null, fmt(sumSq, 3) + ' = ' + fmt(magSq, 3) + ' ✓'),
          ),
        ),
      )
    }

    /* ------------------------------------------------------------------ */
    /* 12. Truth table and logic gates                                     */
    /* ------------------------------------------------------------------ */

    const TRUTH_TABLE_GATES = [
      { key: 'and', label: '与 AND', name: 'AND', zh: '与', expr: 'A ∧ B', binary: true, rule: '两个输入都为 1，输出才为 1。' },
      { key: 'or', label: '或 OR', name: 'OR', zh: '或', expr: 'A ∨ B', binary: true, rule: '只要有一个输入为 1，输出就为 1。' },
      { key: 'not', label: '非 NOT', name: 'NOT', zh: '非', expr: '¬A', binary: false, rule: '把输入取反：0 变 1，1 变 0。' },
      { key: 'xor', label: '异或 XOR', name: 'XOR', zh: '异或', expr: 'A ⊕ B', binary: true, rule: '两个输入不同时，输出为 1。' },
      { key: 'nand', label: '与非 NAND', name: 'NAND', zh: '与非', expr: '¬(A ∧ B)', binary: true, rule: '先与再取反：两个输入都为 1 时输出 0。' },
      { key: 'nor', label: '或非 NOR', name: 'NOR', zh: '或非', expr: '¬(A ∨ B)', binary: true, rule: '先或再取反：两个输入都为 0 时输出 1。' },
      { key: 'imply', label: '蕴含 →', name: 'IMPLY', zh: '蕴含', expr: 'A → B', binary: true, rule: '只有 A = 1 且 B = 0 时，A → B 才为 0。' },
      { key: 'equiv', label: '等价 ↔', name: 'XNOR', zh: '等价', expr: 'A ↔ B', binary: true, rule: '两个输入相同时，输出为 1。' },
    ]
    function truthTableGateMeta(key) {
      for (let i = 0; i < TRUTH_TABLE_GATES.length; i++) {
        if (TRUTH_TABLE_GATES[i].key === key) return TRUTH_TABLE_GATES[i]
      }
      return TRUTH_TABLE_GATES[0]
    }
    function truthTableBit(value, fallback) {
      if (value === true || value === 1 || value === '1') return 1
      if (value === false || value === 0 || value === '0') return 0
      return fallback === 1 ? 1 : 0
    }
    function truthTableEval(gate, a, b) {
      const A = a === 1
      const B = b === 1
      switch (gate) {
        case 'or': return A || B ? 1 : 0
        case 'not': return A ? 0 : 1
        case 'xor': return A !== B ? 1 : 0
        case 'nand': return A && B ? 0 : 1
        case 'nor': return A || B ? 0 : 1
        case 'imply': return !A || B ? 1 : 0
        case 'equiv': return A === B ? 1 : 0
        case 'and':
        default: return A && B ? 1 : 0
      }
    }
    function truthTableRows(gate) {
      if (gate === 'not') {
        return [0, 1].map((a) => ({ a, b: 0, y: truthTableEval('not', a, 0) }))
      }
      const rows = []
      ;[0, 1].forEach((a) => {
        ;[0, 1].forEach((b) => {
          rows.push({ a, b, y: truthTableEval(gate, a, b) })
        })
      })
      return rows
    }

    function TruthTableVisual({ spec, t }) {
      const src = spec && typeof spec === 'object' && !Array.isArray(spec) ? spec : {}
      const rawGate = typeof src.gate === 'string' ? src.gate.trim().toLowerCase() : 'and'
      const gate0 = TRUTH_TABLE_GATES.some((g) => g.key === rawGate) ? rawGate : 'and'
      const a0 = truthTableBit(src.a, 0)
      const b0 = truthTableBit(src.b, 0)
      const [gate, setGate] = useState(gate0)
      const [a, setA] = useState(a0)
      const [b, setB] = useState(b0)

      const meta = truthTableGateMeta(gate)
      const binary = meta.binary
      const y = truthTableEval(gate, a, b)
      const rows = truthTableRows(gate)
      const yText = fmt(y, 0)
      const inputText = binary
        ? 'A = ' + fmt(a, 0) + ' · B = ' + fmt(b, 0)
        : 'A = ' + fmt(a, 0)
      const exprText = meta.expr + ' = ' + yText
      const title = typeof src.title === 'string' && src.title.trim() ? src.title : '真值表与逻辑门'
      const caption = typeof src.caption === 'string' && src.caption.trim() ? src.caption : undefined
      const reset = () => { setGate(gate0); setA(a0); setB(b0) }
      const changeGate = (next) => setGate(TRUTH_TABLE_GATES.some((g) => g.key === next) ? next : 'and')

      const W = 900
      const H = 430
      const gateCy = 196
      const yA = binary ? 168 : 196
      const yB = 224
      const lampCx = 504
      const lampCy = gateCy
      const lampR = 24
      const wireEnd = lampCx - lampR - 2
      const bodyFill = 'rgba(91,140,255,.14)'
      const bodyStroke = '#8fb1ff'
      const bubbleFill = '#0d1320'

      const isAnd = gate === 'and' || gate === 'nand'
      const isOr = gate === 'or' || gate === 'nor' || gate === 'imply'
      const isXor = gate === 'xor' || gate === 'equiv'
      const outBubble = gate === 'nand' || gate === 'nor' || gate === 'equiv' || gate === 'not'
      const attachX = isAnd ? 292 : (isOr ? 301 : (isXor ? 282 : 296))
      const rawRight = isAnd ? 392 : (gate === 'not' ? 394 : 430)
      const wireColor = (bit) => (bit === 1 ? '#6f9dff' : '#5b6880')
      const outColor = y === 1 ? '#3ecf8e' : '#5b6880'
      const gateLabelX = gate === 'not' ? 345 : (isOr || isXor ? 352 : 342)

      const inputPill = (name, bit, yy) => h('g', {
        key: 'input-node-' + name,
        className: 'lv-truthtable-input-node', 'data-role': 'input-node',
        'data-input': name, 'data-value': String(bit),
      },
        h('rect', {
          x: 48, y: yy - 19, width: 68, height: 38, rx: 10,
          fill: bit === 1 ? 'rgba(91,140,255,.20)' : 'rgba(130,150,195,.07)',
          stroke: bit === 1 ? '#7aa2ff' : '#5b6880', strokeWidth: 1.8,
        }),
        h(Txt, { x: 82, y: yy, size: 14, fill: bit === 1 ? '#eef2ff' : '#bcc8dc', weight: 650 }, name + ' = ' + fmt(bit, 0)),
      )

      const inputNodes = binary
        ? [inputPill('A', a, yA), inputPill('B', b, yB)]
        : [inputPill('A', a, yA)]

      const gateShapeNodes = []
      if (isXor) {
        gateShapeNodes.push(h('path', {
          key: 'xor-back', d: 'M 272 144 Q 296 196 272 248', fill: 'none',
          stroke: bodyStroke, strokeWidth: 3.2, strokeLinecap: 'round',
        }))
      }
      if (isAnd) {
        gateShapeNodes.push(h('path', {
          key: 'and-body', d: 'M 292 144 L 340 144 A 52 52 0 0 1 340 248 L 292 248 Z',
          fill: bodyFill, stroke: bodyStroke, strokeWidth: 3.2, strokeLinejoin: 'round',
        }))
      } else if (isOr || isXor) {
        gateShapeNodes.push(h('path', {
          key: 'or-body',
          d: 'M 292 144 Q 328 144 360 150 Q 410 165 430 196 Q 410 227 360 242 Q 328 248 292 248 Q 316 196 292 144 Z',
          fill: bodyFill, stroke: bodyStroke, strokeWidth: 3.2, strokeLinejoin: 'round',
        }))
      } else if (gate === 'not') {
        gateShapeNodes.push(h('path', {
          key: 'not-body', d: 'M 296 148 L 296 244 L 394 196 Z',
          fill: bodyFill, stroke: bodyStroke, strokeWidth: 3.2, strokeLinejoin: 'round',
        }))
      }
      if (gate === 'imply') {
        gateShapeNodes.push(h('line', {
          key: 'imply-join', x1: 285, y1: yA, x2: 301, y2: yA,
          stroke: wireColor(a), strokeWidth: 2.5, strokeLinecap: 'round',
        }))
        gateShapeNodes.push(h('circle', {
          key: 'imply-bubble', cx: 276, cy: yA, r: 9,
          fill: bubbleFill, stroke: bodyStroke, strokeWidth: 2.8,
        }))
      }
      if (outBubble) {
        gateShapeNodes.push(h('circle', {
          key: 'out-bubble', cx: rawRight + 9, cy: gateCy, r: 9,
          fill: bubbleFill, stroke: bodyStroke, strokeWidth: 2.8,
        }))
      }

      const rowTop0 = binary ? 132 : 146
      const rowH = binary ? 44 : 48
      const rowGap = binary ? 6 : 8
      const cellA = binary ? 629 : 664
      const cellB = 695
      const cellY = binary ? 794 : 792
      const tableLeft = 596
      const tableWidth = 264
      const headLabels = binary
        ? [{ x: cellA, text: 'A' }, { x: cellB, text: 'B' }, { x: cellY, text: 'Y' }]
        : [{ x: cellA, text: 'A' }, { x: cellY, text: 'Y' }]
      const headDividers = binary ? [662, 728] : [724]

      const tableRows = rows.map((row, idx) => {
        const active = binary ? (row.a === a && row.b === b) : (row.a === a)
        const top = rowTop0 + idx * (rowH + rowGap)
        const mid = top + rowH / 2
        const one = row.y === 1
        return h('g', {
          key: 'truth-row-' + idx,
          className: 'lv-truthtable-row',
          'data-active': String(active),
          'data-index': String(idx),
          'data-a': String(row.a),
          'data-b': binary ? String(row.b) : '',
          'data-y': String(row.y),
        },
          h('rect', {
            x: tableLeft, y: top, width: tableWidth, height: rowH, rx: 10,
            fill: active ? 'rgba(91,140,255,.20)' : 'rgba(130,150,195,.035)',
            stroke: active ? 'rgba(111,157,255,.70)' : 'rgba(130,150,195,.09)',
            strokeWidth: active ? 1.6 : 1,
          }),
          active ? h('rect', {
            x: tableLeft + 2, y: top + 10, width: 4, height: rowH - 20, rx: 2, fill: '#6f9dff',
          }) : null,
          h(Txt, { x: cellA, y: mid, size: 15, fill: active ? '#eef2ff' : '#c6d0e2', weight: active ? 700 : 550 }, fmt(row.a, 0)),
          binary ? h(Txt, { x: cellB, y: mid, size: 15, fill: active ? '#eef2ff' : '#c6d0e2', weight: active ? 700 : 550 }, fmt(row.b, 0)) : null,
          h('circle', {
            cx: cellY, cy: mid, r: 14,
            fill: one ? 'rgba(62,207,142,.18)' : 'rgba(130,150,195,.06)',
            stroke: one ? 'rgba(62,207,142,.62)' : 'rgba(130,150,195,.22)', strokeWidth: 1.2,
          }),
          h(Txt, { x: cellY, y: mid, size: 15, fill: one ? '#3ecf8e' : '#aab6ca', weight: 700 }, fmt(row.y, 0)),
        )
      })

      const noteNodes = binary
        ? [
            h(Txt, { key: 'note-1', x: 728, y: 356, size: 12, fill: '#98a4bb' }, '高亮行 = 当前输入'),
            h(Txt, { key: 'note-2', x: 728, y: 380, size: 12, fill: '#7f8ca6' }, 'Y 灯亮 ⇔ 输出为 1'),
          ]
        : [
            h(Txt, { key: 'note-1', x: 728, y: 288, size: 12.5, fill: '#98a4bb' }, 'NOT 只有一个输入 A'),
            h(Txt, { key: 'note-2', x: 728, y: 312, size: 12.5, fill: '#98a4bb' }, '真值表只有 2 行'),
            h(Txt, { key: 'note-3', x: 728, y: 356, size: 12, fill: '#98a4bb' }, '高亮行 = 当前输入'),
            h(Txt, { key: 'note-4', x: 728, y: 380, size: 12, fill: '#7f8ca6' }, 'Y 灯亮 ⇔ 输出为 1'),
          ]

      const aria = title + ' · ' + meta.name + '（' + meta.zh + '） · ' + inputText + ' · Y = ' + yText

      const bitToggle = (name, value, onChange) => h('div', {
        className: 'lv-truthtable-input-row', 'data-input-group': name,
      },
        h('span', { className: 'lv-label' }, '输入 ' + name),
        h('div', { className: 'lv-truthtable-toggle', role: 'group', 'aria-label': '输入 ' + name },
          [0, 1].map((bit) => h('button', {
            key: bit, type: 'button', className: 'lv-btn lv-truthtable-bit',
            'data-active': String(value === bit), 'data-input': name, 'data-bit': String(bit),
            'aria-pressed': value === bit,
            onClick: () => onChange(bit),
          }, String(bit))),
        ),
      )

      return h(CardShell, { title, caption, t },
        h('div', { className: 'lv-stage lv-truthtable-stage' },
          h(SvgFrame, { w: W, hh: H, label: aria },
            h('rect', {
              x: 24, y: 24, width: 536, height: 378, rx: 16,
              fill: 'rgba(130,150,195,.045)', stroke: 'rgba(130,150,195,.18)', strokeWidth: 1,
            }),
            h('rect', {
              x: 580, y: 24, width: 296, height: 378, rx: 16,
              fill: 'rgba(130,150,195,.045)', stroke: 'rgba(130,150,195,.18)', strokeWidth: 1,
            }),
            h(Txt, { x: 48, y: 50, size: 13, fill: '#98a4bb', weight: 650, anchor: 'start' }, '逻辑门'),
            h(Txt, { x: 536, y: 50, size: 13, fill: '#8fb1ff', weight: 650, anchor: 'end' }, meta.name),
            h(Txt, { x: 48, y: 92, size: 12, fill: '#7f8ca6', anchor: 'start' }, '输入'),
            h(Txt, { x: lampCx, y: 92, size: 12, fill: '#7f8ca6' }, '输出'),
            binary
              ? h('line', { x1: 116, y1: yA, x2: attachX, y2: yA, stroke: wireColor(a), strokeWidth: 2.5, strokeLinecap: 'round' })
              : h('line', { x1: 116, y1: yA, x2: attachX, y2: yA, stroke: wireColor(a), strokeWidth: 2.5, strokeLinecap: 'round' }),
            binary
              ? h('line', {
                  x1: 116, y1: yB, x2: gate === 'imply' ? 301 : attachX, y2: yB,
                  stroke: wireColor(b), strokeWidth: 2.5, strokeLinecap: 'round',
                })
              : null,
            h('line', { x1: rawRight, y1: gateCy, x2: wireEnd, y2: gateCy, stroke: outColor, strokeWidth: 2.8, strokeLinecap: 'round' }),
            h('g', { 'data-role': 'gate-symbol', 'data-gate': gate, className: 'lv-truthtable-gate' }, gateShapeNodes),
            inputNodes,
            h('g', { 'data-role': 'output-lamp', 'data-value': String(y) },
              h('circle', {
                cx: lampCx, cy: lampCy, r: 31,
                fill: y === 1 ? 'rgba(62,207,142,.12)' : 'rgba(130,150,195,.04)',
                stroke: y === 1 ? 'rgba(62,207,142,.24)' : 'transparent', strokeWidth: 1.5,
              }),
              h('circle', {
                cx: lampCx, cy: lampCy, r: lampR,
                fill: y === 1 ? 'rgba(62,207,142,.24)' : 'rgba(130,150,195,.08)',
                stroke: y === 1 ? '#3ecf8e' : '#5b6880', strokeWidth: 2.6,
              }),
              h(Txt, { x: lampCx, y: lampCy, size: 18, fill: y === 1 ? '#8df0c3' : '#aab6ca', weight: 700 }, 'Y'),
              h(Txt, { x: lampCx, y: lampCy + 52, size: 16, fill: y === 1 ? '#3ecf8e' : '#98a4bb', weight: 650 }, 'Y = ' + yText),
            ),
            h('line', { x1: 64, y1: 272, x2: 520, y2: 272, stroke: 'rgba(130,150,195,.14)', strokeWidth: 1 }),
            h(Txt, { x: gateLabelX, y: 292, size: 18, fill: '#eef2ff', weight: 650 }, meta.name + ' · ' + meta.zh),
            h(Txt, { x: gateLabelX, y: 322, size: 16, fill: '#8fb1ff', weight: 600 }, 'Y = ' + meta.expr),
            h(Txt, { x: 292, y: 352, size: 13, fill: '#98a4bb' }, meta.rule),

            h(Txt, { x: 604, y: 50, size: 13, fill: '#98a4bb', weight: 650, anchor: 'start' }, '真值表'),
            h(Txt, { x: 852, y: 50, size: 12, fill: '#93a0b9', anchor: 'end' }, fmt(rows.length, 0) + ' 行'),
            h('rect', {
              x: tableLeft, y: 82, width: tableWidth, height: 40, rx: 10,
              fill: 'rgba(130,150,195,.10)', stroke: 'rgba(130,150,195,.16)', strokeWidth: 1,
            }),
            headDividers.map((dx) => h('line', {
              key: 'hdiv-' + dx, x1: dx, y1: 91, x2: dx, y2: 113,
              stroke: 'rgba(130,150,195,.18)', strokeWidth: 1,
            })),
            headLabels.map((item) => h(Txt, {
              key: 'head-' + item.text, x: item.x, y: 102, size: 14, fill: '#dfe6f5', weight: 700,
            }, item.text)),
            tableRows,
            noteNodes,
          ),
        ),
        h('div', { className: 'lv-truthtable-legend' },
          h('span', null, h('i', { className: 'lv-truthtable-swatch is-row' }), '蓝框 = 当前输入所在行'),
          h('span', null, h('i', { className: 'lv-truthtable-swatch is-one' }), '绿灯 = 输出 1'),
        ),
        h('div', { className: 'lv-controls' },
          h('div', { className: 'lv-truthtable-tabs' },
            h(Tabs, {
              label: '选择逻辑门',
              value: gate,
              onChange: changeGate,
              items: TRUTH_TABLE_GATES.map((g) => ({ value: g.key, label: g.label })),
            }),
          ),
          h('div', { className: 'lv-truthtable-controls-row' },
            h('div', { className: 'lv-truthtable-inputs' },
              bitToggle('A', a, setA),
              binary
                ? bitToggle('B', b, setB)
                : h('div', { className: 'lv-truthtable-input-note' }, 'NOT 只有一个输入 A，B 不参与运算。'),
            ),
            h('div', { className: 'lv-truthtable-reset' }, h(ResetButton, { t, onClick: reset })),
          ),
        ),
        h(Readout, null,
          h(Chip, { label: '逻辑门' }, meta.name + '（' + meta.zh + '）'),
          h(Chip, { label: '当前输入' }, inputText),
          h(Chip, { label: '输出 Y' }, yText),
          h(Chip, { label: '表达式' }, exprText),
        ),
      )
    }

    /* ------------------------------------------------------------------ */
    /* 13. Key boxes                                                       */
    /* ------------------------------------------------------------------ */

    function normalizeKeyBox(raw) {
      if (Array.isArray(raw)) return { title: '', items: raw }
      if (raw && typeof raw === 'object') {
        const items = Array.isArray(raw.items) ? raw.items : (Array.isArray(raw.steps) ? raw.steps : null)
        if (items) return { title: typeof raw.title === 'string' ? raw.title : '', items }
      }
      return null
    }
    function KeyBoxView({ raw, t }) {
      const box = useMemo(() => {
        const parsed = safeParse(raw)
        let b = parsed ? normalizeKeyBox(parsed) : null
        if (!b) {
          const trimmed = String(raw || '').trim()
          if (trimmed && !/^[\[{]/.test(trimmed)) {
            const lines = trimmed.split(/\n+/).map((s) => s.trim()).filter(Boolean)
            if (lines.length) b = { title: '', items: lines.map((line) => ({ formula: line })) }
          }
        }
        return b
      }, [raw])
      if (!box || !box.items || !box.items.length) return h(ParseErrorCard, { code: raw, t })
      const items = box.items.slice(0, 8).map((it) => {
        if (typeof it === 'string') return { formula: it }
        if (!it || typeof it !== 'object') return null
        return {
          label: it.label != null ? String(it.label) : '',
          formula: it.formula != null ? String(it.formula) : '',
          note: it.note != null ? String(it.note) : '',
        }
      }).filter((it) => it && (it.formula || it.note))
      if (!items.length) return h(ParseErrorCard, { code: raw, t })
      return h('div', { className: 'lv-keybox' },
        h('style', null, CSS),
        box.title ? h('div', { className: 'lv-keybox-head' }, h('span', null, box.title)) : null,
        items.map((it, i) => h('div', { className: 'lv-keybox-item', key: i },
          it.label ? h('div', { className: 'lv-keybox-label' }, it.label) : null,
          it.formula ? h('div', { className: 'lv-keybox-formula' }, h(MathText, null, it.formula)) : null,
          it.note ? h('div', { className: 'lv-keybox-note' }, h(MathText, null, it.note)) : null,
        )),
      )
    }

    /* ------------------------------------------------------------------ */
    /* 12. Integration by substitution — changing the limits               */
    /* ------------------------------------------------------------------ */

    const SUB_DEFAULT_SUBSTITUTION = 'u = f(x)'
    const SUB_DEFAULT_WRONG = '1/8 ∫_{0}^{1} u² du'
    const SUB_DEFAULT_CORRECT = '1/8 ∫_{1}^{3} u² du'
    const SUB_DEFAULT_PAIRS = [
      { from: 'x = 1', to: 'u = 3' },
      { from: 'x = 0', to: 'u = 1' },
    ]
    function subText(value) {
      if (typeof value === 'string') return value.trim()
      if (typeof value === 'number' && Number.isFinite(value)) return String(value)
      return ''
    }
    function subSideLabel(side, fallback) {
      if (side && typeof side === 'object' && !Array.isArray(side)) {
        const label = subText(side.label)
        if (label) return label
      }
      return fallback
    }
    function subSideFormula(side, fallback) {
      if (typeof side === 'string' && side.trim()) return side.trim()
      if (side && typeof side === 'object' && !Array.isArray(side)) {
        const formula = subText(side.formula)
        if (formula) return formula
      }
      return fallback
    }
    function subPairList(spec) {
      const src = Array.isArray(spec.pairs) ? spec.pairs : SUB_DEFAULT_PAIRS
      const out = []
      for (let i = 0; i < src.length && out.length < 4; i++) {
        const item = src[i]
        if (!item || typeof item !== 'object' || Array.isArray(item)) continue
        const from = subText(item.from)
        const to = subText(item.to)
        if (!from && !to) continue
        out.push({ from: from || '—', to: to || '—', label: subText(item.label) })
      }
      return out
    }
    function SubstitutionVisual({ spec, t }) {
      const src = spec && typeof spec === 'object' && !Array.isArray(spec) ? spec : {}
      const initialLayout = src.layout === 'side' ? 'side' : 'stack'
      const [layout, setLayout] = useState(initialLayout)
      const [hidden, setHidden] = useState(false)
      const [active, setActive] = useState(-1)

      const title = subText(src.title) || L(t, 'sub.title')
      const substitution = subText(src.substitution) || SUB_DEFAULT_SUBSTITUTION
      const wrongLabel = subSideLabel(src.wrong, L(t, 'sub.wrong'))
      const correctLabel = subSideLabel(src.correct, L(t, 'sub.correct'))
      const wrongFormula = subSideFormula(src.wrong, SUB_DEFAULT_WRONG)
      const correctFormula = subSideFormula(src.correct, SUB_DEFAULT_CORRECT)
      const pairs = subPairList(src)
      const activePair = active >= 0 && active < pairs.length ? pairs[active] : null
      const selectedText = activePair
        ? activePair.from + ' → ' + activePair.to
        : L(t, 'sub.pickHint')

      const pickPair = (index) => {
        setActive((cur) => (cur === index ? -1 : index))
      }
      const onPairKey = (event, index) => {
        if (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar') {
          event.preventDefault()
          pickPair(index)
        }
      }
      const reset = () => {
        setLayout(initialLayout)
        setHidden(false)
        setActive(-1)
      }

      return h(CardShell, { title, caption: subText(src.caption) || undefined, t },
        h('div', { className: 'lv-stage' },
          h('div', { className: 'lv-sub-stage', role: 'group', 'aria-label': title },
            h('div', { className: 'lv-sub-compare', 'data-layout': layout },
              h('div', { className: 'lv-sub-block lv-sub-wrong' },
                h('div', { className: 'lv-sub-kicker' }, wrongLabel),
                h('div', { className: 'lv-sub-formula' }, h(MathText, null, wrongFormula)),
              ),
              h('div', { className: 'lv-sub-sep', 'aria-hidden': 'true' }),
              h('div', { className: 'lv-sub-block lv-sub-correct' },
                h('div', { className: 'lv-sub-kicker' }, correctLabel),
                hidden
                  ? h('div', { className: 'lv-sub-quiz' }, L(t, 'sub.hideHint'))
                  : h('div', { className: 'lv-sub-formula' }, h(MathText, null, correctFormula)),
              ),
            ),
            h('div', { className: 'lv-sub-map' },
              h('div', { className: 'lv-sub-map-head' }, h('span', null, L(t, 'sub.mapping'))),
              pairs.length
                ? pairs.map((pair, index) => h('div', {
                    key: 'sub-pair-' + index,
                    className: 'lv-sub-pair',
                    role: 'button',
                    tabIndex: 0,
                    'data-active': String(active === index),
                    'aria-pressed': active === index,
                    'aria-label': pair.from + ' → ' + pair.to,
                    onClick: () => pickPair(index),
                    onKeyDown: (event) => onPairKey(event, index),
                  },
                    h('span', { className: 'lv-sub-box lv-sub-from' }, h(MathText, null, pair.from)),
                    h('span', { className: 'lv-sub-arrow' },
                      h('span', { className: 'lv-sub-arrow-label', title: pair.label || substitution },
                        h(MathText, null, pair.label || substitution)),
                      h('svg', {
                        className: 'lv-sub-arrow-svg', viewBox: '0 0 180 16',
                        'aria-hidden': 'true', preserveAspectRatio: 'xMidYMid meet',
                      },
                        h('line', { x1: 2, y1: 8, x2: 160, y2: 8, stroke: '#eef2f8', strokeWidth: 2.4, strokeLinecap: 'round' }),
                        h('polygon', { points: '178,8 160,1.5 160,14.5', fill: '#eef2f8' }),
                      ),
                    ),
                    h('span', { className: 'lv-sub-box lv-sub-to' }, h(MathText, null, pair.to)),
                  ))
                : h('div', { className: 'lv-sub-empty' }, L(t, 'sub.noPairs')),
            ),
          ),
        ),
        h('div', { className: 'lv-controls' },
          h('div', { className: 'lv-sub-toolbar' },
            h(Tabs, {
              items: [
                { value: 'stack', label: L(t, 'sub.layoutStack') },
                { value: 'side', label: L(t, 'sub.layoutSide') },
              ],
              value: layout,
              onChange: setLayout,
              label: L(t, 'sub.layout'),
            }),
            h('div', { className: 'lv-sub-tools' },
              h('button', {
                type: 'button',
                className: 'lv-btn',
                'data-active': String(hidden),
                'aria-pressed': hidden,
                onClick: () => setHidden((value) => !value),
              }, hidden ? L(t, 'sub.showCorrect') : L(t, 'sub.hideCorrect')),
              h(ResetButton, { t, onClick: reset }),
            ),
          ),
        ),
        h(Readout, null,
          h(Chip, { label: L(t, 'sub.pairs') }, pairs.length + ' ' + L(t, 'sub.pairUnit')),
          h(Chip, { label: L(t, 'sub.layout') }, layout === 'side' ? L(t, 'sub.layoutSide') : L(t, 'sub.layoutStack')),
          h(Chip, { label: L(t, 'sub.quiz') }, hidden ? L(t, 'sub.quizHidden') : L(t, 'sub.quizShown')),
          h(Chip, { label: L(t, 'sub.selected') }, selectedText),
        ),
      )
    }

    /* ------------------------------------------------------------------ */
    /* 12. Riemann sum & trapezoidal approximation                         */
    /* ------------------------------------------------------------------ */

    const RIEMANN_RULE_LABELS = {
      mid: '中点',
      left: '左端点',
      right: '右端点',
      trap: '梯形',
    }
    const RIEMANN_RULE_ITEMS = [
      { value: 'mid', label: '中点' },
      { value: 'left', label: '左端点' },
      { value: 'right', label: '右端点' },
      { value: 'trap', label: '梯形' },
    ]
    function riemannSimpson(evalAt, lo, hi, steps) {
      const M = steps % 2 === 0 ? steps : steps + 1
      const h = (hi - lo) / M
      let sum = 0
      for (let i = 0; i <= M; i++) {
        const y = evalAt(lo + i * h)
        if (!Number.isFinite(y)) continue
        const w = (i === 0 || i === M) ? 1 : (i % 2 === 1 ? 4 : 2)
        sum += w * y
      }
      const out = (sum * h) / 3
      return Number.isFinite(out) ? out : NaN
    }

    function RiemannSumVisual({ spec, t }) {
      const expr = typeof spec.expr === 'string' && spec.expr.trim() ? spec.expr : 'x^2'
      const compiled = useMemo(() => compileExpression(expr), [expr])
      const fn = compiled.fn || null
      const a0 = num(spec.a, 0)
      const b0 = num(spec.b, 2)
      const n0 = clamp(Math.round(num(spec.n, 8)), 1, 80)
      const rule0 = Object.prototype.hasOwnProperty.call(RIEMANN_RULE_LABELS, spec.rule) ? spec.rule : 'mid'
      const [n, setN] = useState(n0)
      const [rule, setRule] = useState(rule0)
      const title = spec.title || '黎曼和与定积分'
      const ruleLabel = RIEMANN_RULE_LABELS[rule]

      const evalAt = (x) => {
        if (!fn) return NaN
        try {
          const y = fn({ x })
          return typeof y === 'number' && Number.isFinite(y) ? y : NaN
        } catch (e) { return NaN }
      }

      if (compiled.error) {
        return h(CardShell, { title, caption: spec.caption, t },
          h('div', { className: 'lv-stage lv-stage-error' },
            h('div', { className: 'lv-error-title' }, '函数表达式无法解析'),
            h('div', { className: 'lv-error-hint' }, compiled.error + ' · ' + expr),
          ),
        )
      }

      const low = Math.min(a0, b0)
      const high = Math.max(a0, b0)
      const orient = b0 < a0 ? -1 : 1
      const span = high - low

      if (!(span > 1e-9)) {
        return h(CardShell, { title, caption: spec.caption, t },
          h('div', { className: 'lv-stage' },
            h('div', { className: 'lv-riemann-empty' }, '积分区间长度为 0：a 与 b 相等，定积分为 0。'),
          ),
          h(Readout, null,
            h(Chip, { label: '近似值' }, '0'),
            h(Chip, { label: '精确值（Simpson）' }, '0'),
            h(Chip, { label: '绝对误差' }, '0'),
          ),
        )
      }

      const dx = span / n
      const cells = []
      let sumRaw = 0
      for (let i = 0; i < n; i++) {
        const xl = low + i * dx
        const xr = i === n - 1 ? high : low + (i + 1) * dx
        const xm = (xl + xr) / 2
        const yl = evalAt(xl)
        const yr = evalAt(xr)
        const ym = rule === 'mid' ? evalAt(xm) : NaN
        let ok = false
        let yTop = NaN
        if (rule === 'left') {
          if (Number.isFinite(yl)) { ok = true; yTop = yl; sumRaw += yl * dx }
        } else if (rule === 'right') {
          if (Number.isFinite(yr)) { ok = true; yTop = yr; sumRaw += yr * dx }
        } else if (rule === 'mid') {
          if (Number.isFinite(ym)) { ok = true; yTop = ym; sumRaw += ym * dx }
        } else if (Number.isFinite(yl) && Number.isFinite(yr)) {
          ok = true
          yTop = (yl + yr) / 2
          sumRaw += ((yl + yr) / 2) * dx
        }
        cells.push({ xl, xr, xm, yl, yr, ym, ok, yTop })
      }
      const approx = orient * sumRaw
      const exact = orient * riemannSimpson(evalAt, low, high, 2000)
      const error = Math.abs(approx - exact)

      const padX = span * 0.14
      const xMin = low - padX
      const xMax = high + padX
      const ys = []
      for (let i = 0; i <= 300; i++) {
        const x = xMin + (xMax - xMin) * i / 300
        const y = evalAt(x)
        if (Number.isFinite(y)) ys.push(y)
      }
      cells.forEach((c) => {
        if (Number.isFinite(c.yl)) ys.push(c.yl)
        if (Number.isFinite(c.yr)) ys.push(c.yr)
        if (Number.isFinite(c.ym)) ys.push(c.ym)
      })
      let yMin = -1
      let yMax = 1
      if (ys.length) {
        ys.sort((p, q) => p - q)
        const loQ = ys[Math.floor((ys.length - 1) * 0.005)]
        const hiQ = ys[Math.min(ys.length - 1, Math.ceil((ys.length - 1) * 0.995))]
        yMin = Math.min(0, loQ)
        yMax = Math.max(0, hiQ)
        if (!(yMax > yMin)) { yMin -= 1; yMax += 1 }
        const yPad = (yMax - yMin) * 0.12
        yMin -= yPad
        yMax += yPad
        if (!Number.isFinite(yMin) || !Number.isFinite(yMax) || !(yMax > yMin)) { yMin = -1; yMax = 1 }
      }

      const W = 760
      const H = 430
      const padL = 58
      const padR = 26
      const padT = 40
      const padB = 52
      const plotW = W - padL - padR
      const plotH = H - padT - padB
      const px = (x) => padL + (x - xMin) / (xMax - xMin) * plotW
      const py = (y) => padT + (yMax - y) / (yMax - yMin) * plotH
      const clampY = (y) => clamp(py(y), padT, padT + plotH)
      const baseY = py(0)

      const xTicks = niceTicks(xMin, xMax, 8)
      const yTicks = niceTicks(yMin, yMax, 8)
      const xStep = xTicks.length > 1 ? Math.abs(xTicks[1] - xTicks[0]) : (xMax - xMin) / 6
      const yStep = yTicks.length > 1 ? Math.abs(yTicks[1] - yTicks[0]) : (yMax - yMin) / 5
      const gridNodes = []
      xTicks.forEach((v, i) => {
        if (v < xMin - 1e-9 || v > xMax + 1e-9) return
        const X = px(v)
        gridNodes.push(h('line', { key: 'rgx' + i, x1: X, y1: padT, x2: X, y2: padT + plotH, stroke: 'rgba(130,150,190,.10)', strokeWidth: 1 }))
        gridNodes.push(h(Txt, { key: 'rtx' + i, x: X, y: padT + plotH + 20, size: 12.5, fill: '#93a0b9' }, fmtAxis(v, tickDigits(xStep))))
      })
      yTicks.forEach((v, i) => {
        if (v < yMin - 1e-9 || v > yMax + 1e-9) return
        const Y = py(v)
        gridNodes.push(h('line', { key: 'rgy' + i, x1: padL, y1: Y, x2: W - padR, y2: Y, stroke: 'rgba(130,150,190,.10)', strokeWidth: 1 }))
        gridNodes.push(h(Txt, { key: 'rty' + i, x: padL - 10, y: Y, size: 12.5, fill: '#93a0b9', anchor: 'end' }, fmtAxis(v, tickDigits(yStep))))
      })

      const axisX = (xMin <= 0 && xMax >= 0) ? px(0) : padL
      const axes = h('g', null,
        h('line', { x1: padL, y1: baseY, x2: W - padR, y2: baseY, stroke: '#5c6880', strokeWidth: 1.5 }),
        h('line', { x1: axisX, y1: padT, x2: axisX, y2: padT + plotH, stroke: '#5c6880', strokeWidth: 1.5 }),
        h(Txt, { x: W - padR - 2, y: baseY - 14, size: 14, fill: '#8d9ab2', anchor: 'end' }, 'x'),
        h(Txt, { x: axisX - 10, y: padT - 16, size: 14, fill: '#8d9ab2', anchor: 'end' }, 'y'),
      )

      const leftTag = b0 < a0 ? 'b' : 'a'
      const rightTag = b0 < a0 ? 'a' : 'b'
      const boundNodes = [{ v: low, tag: leftTag }, { v: high, tag: rightTag }].map((bd, i) => {
        const X = px(bd.v)
        const anchor = X > W - 70 ? 'end' : 'start'
        const lx = anchor === 'end' ? X - 5 : X + 5
        return h('g', { key: 'rbound' + i },
          h('line', { x1: X, y1: padT, x2: X, y2: padT + plotH, stroke: 'rgba(255,180,84,.30)', strokeWidth: 1.3, strokeDasharray: '3 5' }),
          h(Txt, { x: lx, y: padT - 16, size: 13, fill: '#ffb454', anchor, weight: 600 }, bd.tag),
        )
      })

      const cellNodes = []
      cells.forEach((c, i) => {
        if (!c.ok) return
        const X1 = px(c.xl)
        const X2 = px(c.xr)
        if (rule === 'trap') {
          const Y1 = clampY(c.yl)
          const Y2 = clampY(c.yr)
          cellNodes.push(h('polygon', {
            key: 'rcell' + i,
            points: `${X1.toFixed(2)},${baseY.toFixed(2)} ${X1.toFixed(2)},${Y1.toFixed(2)} ${X2.toFixed(2)},${Y2.toFixed(2)} ${X2.toFixed(2)},${baseY.toFixed(2)}`,
            fill: 'rgba(91,140,255,.24)', stroke: 'rgba(122,162,255,.78)', strokeWidth: 1.2, strokeLinejoin: 'round',
          }))
        } else {
          const Y = clampY(c.yTop)
          cellNodes.push(h('rect', {
            key: 'rcell' + i,
            x: Number(X1.toFixed(2)),
            y: Number(Math.min(Y, baseY).toFixed(2)),
            width: Number(Math.max(X2 - X1, 0.8).toFixed(2)),
            height: Number(Math.max(Math.abs(Y - baseY), 0.4).toFixed(2)),
            fill: 'rgba(91,140,255,.24)', stroke: 'rgba(122,162,255,.78)', strokeWidth: 1.2,
          }))
        }
      })

      const markerNodes = []
      if (n <= 32 && rule !== 'trap') {
        cells.forEach((c, i) => {
          if (!c.ok) return
          let mx = c.xm
          let my = c.ym
          if (rule === 'left') { mx = c.xl; my = c.yl }
          else if (rule === 'right') { mx = c.xr; my = c.yr }
          if (!Number.isFinite(my)) return
          markerNodes.push(h('circle', { key: 'rmark' + i, cx: Number(px(mx).toFixed(2)), cy: Number(clampY(my).toFixed(2)), r: 3.2, fill: '#ffb454', stroke: '#0b0f17', strokeWidth: 1.2 }))
        })
      }

      let curveD = ''
      let pen = false
      for (let i = 0; i <= 420; i++) {
        const x = xMin + (xMax - xMin) * i / 420
        const y = evalAt(x)
        if (!Number.isFinite(y)) { pen = false; continue }
        const Yraw = py(y)
        if (Yraw < padT - plotH || Yraw > padT + plotH * 2) { pen = false; continue }
        const Y = clamp(Yraw, padT - 2, padT + plotH + 2)
        curveD += (pen ? 'L' : 'M') + px(x).toFixed(2) + ' ' + Y.toFixed(2) + ' '
        pen = true
      }

      const aria = title + ' · f(x) = ' + expr + ' · ' + ruleLabel + ' · n = ' + n + ' · 近似值 ' + fmt(approx, 4)
      const legendArea = rule === 'trap' ? '梯形法（n = ' + n + '）' : '黎曼和（' + ruleLabel + '，n = ' + n + '）'

      return h(CardShell, { title, caption: spec.caption, t },
        h('div', { className: 'lv-stage' },
          h(SvgFrame, { w: W, hh: H, label: aria },
            gridNodes,
            axes,
            boundNodes,
            cellNodes,
            markerNodes,
            curveD ? h('path', { d: curveD, fill: 'none', stroke: '#3ecf8e', strokeWidth: 3.2, strokeLinecap: 'round', strokeLinejoin: 'round' }) : null,
            ys.length === 0 ? h(Txt, { x: W / 2, y: padT + plotH / 2, size: 15, fill: '#93a0b9' }, '当前区间内没有可绘制的有限函数值') : null,
          ),
        ),
        h('div', { className: 'lv-riemann-formula' },
          h(MathText, null, '∫_{' + fmtAxis(a0, 2) + '}^{' + fmtAxis(b0, 2) + '} ' + expr + ' dx'),
          h('span', { className: 'lv-riemann-approx' }, '≈ ' + fmt(approx, 4)),
        ),
        h('div', { className: 'lv-legend' },
          h('span', null, h('i', { className: 'lv-dot lv-riemann-swatch lv-riemann-swatch-area' }), legendArea),
          h('span', null, h('i', { className: 'lv-dot lv-riemann-swatch lv-riemann-swatch-curve' }), 'f(x) = ' + expr),
          markerNodes.length ? h('span', null, h('i', { className: 'lv-dot lv-riemann-swatch lv-riemann-swatch-point' }), '取样点') : null,
        ),
        h('div', { className: 'lv-controls' },
          h(SliderRow, { label: '等分数 n', value: n, min: 1, max: 80, step: 1, onChange: (v) => setN(clamp(Math.round(v), 1, 80)), display: String(n) }),
          h(Tabs, { label: '黎曼和法则', items: RIEMANN_RULE_ITEMS, value: rule, onChange: setRule }),
          h('div', { className: 'lv-btn-row' },
            h(ResetButton, { t, onClick: () => { setN(n0); setRule(rule0) } }),
          ),
        ),
        h(Readout, null,
          h(Chip, { label: '近似值' }, fmt(approx, 4)),
          h(Chip, { label: '精确值（Simpson）' }, fmt(exact, 3)),
          h(Chip, { label: '绝对误差' }, fmt(error, 4)),
          h(Chip, { label: '法则' }, ruleLabel + ' · n = ' + n),
        ),
      )
    }

    /* ------------------------------------------------------------------ */
    /* 12. Number line and interval solution set                           */
    /* ------------------------------------------------------------------ */

    function NumberLineVisual({ spec, t }) {
      const rawMin = num(spec.min, -5)
      const rawMax = num(spec.max, 5)
      const lo = Math.min(rawMin, rawMax)
      const hi = Math.max(rawMin, rawMax)
      const min = lo
      const max = hi > lo ? hi : lo + 1
      const clampV = (v) => clamp(v, min, max)
      let a0 = clampV(num(spec.a, -1))
      let b0 = clampV(num(spec.b, 2))
      if (a0 > b0) { const tmp = a0; a0 = b0; b0 = tmp }
      const left0 = typeof spec.leftClosed === 'boolean' ? spec.leftClosed : true
      const right0 = typeof spec.rightClosed === 'boolean' ? spec.rightClosed : false

      const [a, setA] = useState(a0)
      const [b, setB] = useState(b0)
      const [leftClosed, setLeftClosed] = useState(left0)
      const [rightClosed, setRightClosed] = useState(right0)

      const snap = (v) => Math.round(v * 10) / 10
      const changeA = (v) => {
        const na = clampV(snap(v))
        setA(na)
        setB((prev) => (na > prev ? na : prev))
      }
      const changeB = (v) => {
        const nb = clampV(snap(v))
        setB(nb)
        setA((prev) => (nb < prev ? nb : prev))
      }
      const reset = () => {
        setA(a0)
        setB(b0)
        setLeftClosed(left0)
        setRightClosed(right0)
      }

      const rawPoints = Array.isArray(spec.points) ? spec.points.slice(0, 8) : []
      const points = rawPoints
        .map((p) => {
          if (p == null) return null
          const px0 = typeof p === 'object' ? num(p.x, NaN) : num(p, NaN)
          if (!Number.isFinite(px0) || px0 < min || px0 > max) return null
          const label = p && typeof p === 'object' && p.label != null && String(p.label).trim() !== ''
            ? String(p.label)
            : fmtAxis(px0, 3)
          return { x: px0, label }
        })
        .filter(Boolean)

      const length = Math.max(0, b - a)
      const lb = leftClosed ? '[' : '('
      const rb = rightClosed ? ']' : ')'
      const intervalText = lb + fmtAxis(a, 3) + ', ' + fmtAxis(b, 3) + rb
      const notation = 'x ∈ ' + intervalText
      const endsText = (leftClosed ? '含 ' : '不含 ') + fmtAxis(a, 3) + ' · ' + (rightClosed ? '含 ' : '不含 ') + fmtAxis(b, 3)
      const activeType = (leftClosed ? '[' : '(') + (rightClosed ? ']' : ')')

      const W = 760
      const H = 336
      const xL = 62
      const xR = 698
      const axisY = 208
      const px = (v) => xL + (v - min) / (max - min) * (xR - xL)
      const XA = px(a)
      const XB = px(b)

      const tickVals = niceTicks(min, max, 12)
      const tickStep = tickVals.length > 1 ? Math.abs(tickVals[1] - tickVals[0]) : (max - min) / 12
      const tickEvery = Math.max(1, Math.ceil(tickVals.length / 12))
      const tickNodes = []
      tickVals.forEach((v, i) => {
        if (v < min - 1e-9 || v > max + 1e-9) return
        const X = px(v)
        tickNodes.push(h('line', { key: 'nlt' + i, x1: X, y1: axisY - 6, x2: X, y2: axisY + 6, stroke: '#5f6c86', strokeWidth: 1.4 }))
        if (i % tickEvery === 0) {
          tickNodes.push(h(Txt, { key: 'nltl' + i, x: X, y: axisY + 28, size: 12.5, fill: '#93a0b9' }, fmtAxis(v, tickDigits(tickStep))))
        }
      })

      const closeEnds = XB - XA < 74
      const labelAy = axisY - 68
      const ax = closeEnds ? Math.max(52, XA - 12) : clamp(XA, 36, W - 36)
      const bx = closeEnds ? Math.min(W - 52, XB + 12) : clamp(XB, 36, W - 36)
      const anchorA = closeEnds ? 'end' : 'middle'
      const anchorB = closeEnds ? 'start' : 'middle'

      const endpointFill = (closed) => (closed ? '#6f9dff' : '#0b0f17')

      let topLastX = -Infinity
      let bottomLastX = -Infinity
      const pointNodes = []
      points.forEach((p, i) => {
        const X = px(p.x)
        const topOk = Math.abs(X - topLastX) >= 54
        const bottomOk = Math.abs(X - bottomLastX) >= 54
        const row = topOk ? 'top' : (bottomOk ? 'bottom' : 'top')
        if (row === 'top') topLastX = X
        else bottomLastX = X
        const ly = row === 'top' ? axisY - 36 : axisY + 50
        pointNodes.push(h('g', { key: 'nlp' + i },
          h('circle', { cx: X, cy: axisY, r: 5.5, fill: '#ffb454', stroke: '#0b0f17', strokeWidth: 2 }),
          h(Txt, { x: clamp(X, 32, W - 32), y: ly, size: 13.5, fill: '#ffb454', weight: 600 }, p.label),
        ))
      })

      const dimY = axisY + 62
      const showDim = XB - XA >= 24
      const dimLabel = XB - XA >= 74 ? '长度 = ' + fmt(length, 3) : ''

      const notationFont = notation.length > 24 ? 24 : 32
      const aria = (spec.title || L(t, 'nl.title')) + ' · ' + notation + ' · ' + L(t, 'nl.length') + ' ' + fmt(length, 3)

      return h(CardShell, { title: spec.title || L(t, 'nl.title'), caption: spec.caption, t },
        h('div', { className: 'lv-stage' },
          h(SvgFrame, { w: W, hh: H, label: aria },
            h(Txt, { x: W / 2, y: 26, size: 12.5, fill: '#93a0b9', weight: 600 }, L(t, 'nl.interval')),
            h(Txt, { x: W / 2, y: 62, size: notationFont, fill: '#6f9dff', weight: 700 }, notation),
            h('rect', {
              x: XA, y: axisY - 18, width: Math.max(1, XB - XA), height: 36, rx: 8,
              fill: 'rgba(91,140,255,.18)', stroke: 'rgba(91,140,255,.45)', strokeWidth: 1.2,
            }),
            h(Arrow, { x1: xL - 26, y1: axisY, x2: xR + 40, y2: axisY, color: '#7c88a0', width: 2.2, head: 12 }),
            tickNodes,
            XB - XA >= 2 ? h('line', { x1: XA, y1: axisY, x2: XB, y2: axisY, stroke: '#5b8cff', strokeWidth: 5.5, strokeLinecap: 'round' }) : null,
            pointNodes,
            h('circle', {
              className: 'lv-numberline-endpoint', 'data-endpoint': 'left', 'data-closed': String(leftClosed),
              cx: XA, cy: axisY, r: 9.5, fill: endpointFill(leftClosed), stroke: leftClosed ? '#eef2ff' : '#6f9dff', strokeWidth: leftClosed ? 2.5 : 3.2,
            }),
            h('circle', {
              className: 'lv-numberline-endpoint', 'data-endpoint': 'right', 'data-closed': String(rightClosed),
              cx: XB, cy: axisY, r: 9.5, fill: endpointFill(rightClosed), stroke: rightClosed ? '#eef2ff' : '#6f9dff', strokeWidth: rightClosed ? 2.5 : 3.2,
            }),
            h(Txt, { x: ax, y: labelAy, size: 15, fill: '#8fb1ff', weight: 600, anchor: anchorA }, 'a = ' + fmtAxis(a, 3)),
            h(Txt, { x: bx, y: labelAy, size: 15, fill: '#8fb1ff', weight: 600, anchor: anchorB }, 'b = ' + fmtAxis(b, 3)),
            showDim ? h('g', null,
              h('line', { x1: XA, y1: dimY, x2: XB, y2: dimY, stroke: '#5b8cff', strokeWidth: 1.4, opacity: 0.8 }),
              h('line', { x1: XA, y1: dimY - 5, x2: XA, y2: dimY + 5, stroke: '#5b8cff', strokeWidth: 1.4, opacity: 0.8 }),
              h('line', { x1: XB, y1: dimY - 5, x2: XB, y2: dimY + 5, stroke: '#5b8cff', strokeWidth: 1.4, opacity: 0.8 }),
              dimLabel ? h(Txt, { x: (XA + XB) / 2, y: dimY + 21, size: 14, fill: '#8fb1ff', weight: 600 }, dimLabel) : null,
            ) : null,
          ),
        ),
        h('div', { className: 'lv-numberline-legend' },
          h('span', null, h('i', { className: 'lv-numberline-dot', 'data-closed': 'true' }), L(t, 'nl.legendClosed')),
          h('span', null, h('i', { className: 'lv-numberline-dot', 'data-closed': 'false' }), L(t, 'nl.legendOpen')),
        ),
        h('div', { className: 'lv-controls' },
          h(SliderRow, { label: L(t, 'nl.a'), value: a, min, max, step: 0.1, onChange: changeA, display: fmt(a, 2) }),
          h(SliderRow, { label: L(t, 'nl.b'), value: b, min, max, step: 0.1, onChange: changeB, display: fmt(b, 2) }),
          h(Tabs, {
            label: L(t, 'nl.type'),
            value: activeType,
            onChange: (v) => { setLeftClosed(v[0] === '['); setRightClosed(v[1] === ']') },
            items: [
              { value: '[]', label: '[a,b]' },
              { value: '[)', label: '[a,b)' },
              { value: '(]', label: '(a,b]' },
              { value: '()', label: '(a,b)' },
            ],
          }),
          h('div', { className: 'lv-btn-row' },
            h(ResetButton, { t, onClick: reset }),
          ),
        ),
        h(Readout, null,
          h(Chip, { label: L(t, 'nl.interval') }, notation),
          h(Chip, { label: L(t, 'nl.length') }, fmt(length, 3)),
          h(Chip, { label: L(t, 'nl.endpoints') }, endsText),
        ),
      )
    }

    /* ------------------------------------------------------------------ */
    /* 11. 2×2 matrix linear transformation                                */
    /* ------------------------------------------------------------------ */

    function LinearTransformVisual({ spec, t }) {
      const span = clamp(Math.round(num(spec.span, 3)), 1, 8)
      const mat = Array.isArray(spec.matrix) ? spec.matrix : []
      const row0 = Array.isArray(mat[0]) ? mat[0] : []
      const row1 = Array.isArray(mat[1]) ? mat[1] : []
      const snap = (v, step) => Math.round(v / step) * step
      const a0 = clamp(snap(num(row0[0], 1), 0.1), -2, 2)
      const b0 = clamp(snap(num(row0[1], 0.5), 0.1), -2, 2)
      const c0 = clamp(snap(num(row1[0], 0.5), 0.1), -2, 2)
      const d0 = clamp(snap(num(row1[1], 1), 0.1), -2, 2)
      const vec = Array.isArray(spec.vector) ? spec.vector : []
      const vx0 = clamp(snap(num(vec[0], 1), 0.25), -span, span)
      const vy0 = clamp(snap(num(vec[1], 1), 0.25), -span, span)
      const initial = { a: a0, b: b0, c: c0, d: d0, x: vx0, y: vy0 }
      const [state, setState] = useState(initial)
      const setField = (key) => (value) => setState((prev) => Object.assign({}, prev, { [key]: value }))
      const a = state.a
      const b = state.b
      const c = state.c
      const d = state.d
      const vx = state.x
      const vy = state.y

      const det = a * d - b * c
      const singular = Math.abs(det) < 1e-6
      const avx = a * vx + b * vy
      const avy = c * vx + d * vy

      const W = 700
      const H = 560
      const cx = W / 2
      const cy = H / 2
      // 自动缩放：让原网格、变换后的网格、v 与 Av 都落在画布内
      let extent = span
      const consider = (px, py) => {
        const ax = Math.abs(px)
        const ay = Math.abs(py)
        if (ax > extent) extent = ax
        if (ay > extent) extent = ay
      }
      for (let sx = -1; sx <= 1; sx += 2) {
        for (let sy = -1; sy <= 1; sy += 2) {
          consider(a * span * sx + b * span * sy, c * span * sx + d * span * sy)
        }
      }
      consider(vx, vy)
      consider(avx, avy)
      const safeExtent = Math.max(extent, 0.5)
      const scale = Math.min((W / 2 - 42) / safeExtent, (H / 2 - 42) / safeExtent)
      const toScreen = (x, y) => [cx + x * scale, cy - y * scale]

      // 原网格（很淡）+ 变换后的网格（用 A 作用在每条网格线的两端）
      const gridLines = []
      for (let k = -span; k <= span; k++) {
        const zero = k === 0
        const [ox1, oy1] = toScreen(k, -span)
        const [ox2, oy2] = toScreen(k, span)
        const [ox3, oy3] = toScreen(-span, k)
        const [ox4, oy4] = toScreen(span, k)
        gridLines.push(
          h('line', { key: 'lt-ogv' + k, x1: ox1, y1: oy1, x2: ox2, y2: oy2, stroke: zero ? 'rgba(130,150,190,.30)' : 'rgba(130,150,190,.12)', strokeWidth: zero ? 1.3 : 1 }),
          h('line', { key: 'lt-ogh' + k, x1: ox3, y1: oy3, x2: ox4, y2: oy4, stroke: zero ? 'rgba(130,150,190,.30)' : 'rgba(130,150,190,.12)', strokeWidth: zero ? 1.3 : 1 }),
        )
        const [ix1, iy1] = toScreen(a * k - b * span, c * k - d * span)
        const [ix2, iy2] = toScreen(a * k + b * span, c * k + d * span)
        const [ix3, iy3] = toScreen(-a * span + b * k, -c * span + d * k)
        const [ix4, iy4] = toScreen(a * span + b * k, c * span + d * k)
        gridLines.push(
          h('line', { key: 'lt-igv' + k, x1: ix1, y1: iy1, x2: ix2, y2: iy2, stroke: zero ? 'rgba(142,166,222,.52)' : 'rgba(136,158,205,.26)', strokeWidth: zero ? 1.5 : 1.1 }),
          h('line', { key: 'lt-igh' + k, x1: ix3, y1: iy3, x2: ix4, y2: iy4, stroke: zero ? 'rgba(142,166,222,.52)' : 'rgba(136,158,205,.26)', strokeWidth: zero ? 1.5 : 1.1 }),
        )
      }

      // 原单位正方形（虚线）与它的像：顶点 A·(0,0), A·(1,0), A·(1,1), A·(0,1)
      const [u0x, u0y] = toScreen(0, 0)
      const [u1x, u1y] = toScreen(1, 0)
      const [u2x, u2y] = toScreen(1, 1)
      const [u3x, u3y] = toScreen(0, 1)
      const [p1x, p1y] = toScreen(a, c)
      const [p2x, p2y] = toScreen(a + b, c + d)
      const [p3x, p3y] = toScreen(b, d)

      // 标签放置：按候选方向依次尝试，避开已放置的标签框（奇异矩阵时多个箭头共线）
      const placedBoxes = []
      const anchorFor = (dx, thresh) => (dx > thresh ? 'start' : dx < -thresh ? 'end' : 'middle')
      const boxAt = (text, x, y, anchor) => {
        const w = text.length * 8.6 + 2
        const left = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2
        return { left: left - 2, right: left + w + 2, top: y - 10, bottom: y + 10 }
      }
      const overlapsPlaced = (box) => placedBoxes.some((p) => box.left < p.right && box.right > p.left && box.top < p.bottom && box.bottom > p.top)
      const placeLabel = (wx, wy, text, perpFirst) => {
        const [px, py] = toScreen(wx, wy)
        const dx = px - cx
        const dy = py - cy
        const len = Math.hypot(dx, dy)
        if (len < 2) return null
        const ux = dx / len
        const uy = dy / len
        const radial = [[ux, uy, 18], [ux, uy, 32], [ux, uy, 48]]
        const side = [[-uy, ux, 17], [uy, -ux, 17], [-uy, ux, 31], [uy, -ux, 31], [-uy, ux, 46], [uy, -ux, 46]]
        const candidates = perpFirst ? side.concat(radial) : radial.concat(side)
        for (let i = 0; i < candidates.length; i++) {
          const dx2 = candidates[i][0]
          const dy2 = candidates[i][1]
          const off = candidates[i][2]
          const x = px + dx2 * off
          const y = py + dy2 * off
          const anchor = anchorFor(dx2, 0.45)
          const box = boxAt(text, x, y, anchor)
          if (box.left >= 8 && box.right <= W - 8 && box.top >= 8 && box.bottom <= H - 8 && !overlapsPlaced(box)) {
            placedBoxes.push(box)
            return { x, y, anchor }
          }
        }
        const x = clamp(px + ux * 18, 40, W - 40)
        const y = clamp(py + uy * 18, 20, H - 20)
        const anchor = anchorFor(ux, 0.45)
        placedBoxes.push(boxAt(text, x, y, anchor))
        return { x, y, anchor }
      }
      const vLabel = placeLabel(vx, vy, 'v', true)
      const e1Label = placeLabel(a, c, 'Ae₁', false)
      const e2Label = placeLabel(b, d, 'Ae₂', false)
      const avLabel = placeLabel(avx, avy, 'Av', false)

      const arrowEls = []
      const addArrow = (key, wx, wy, props) => {
        if (Math.hypot(wx, wy) < 0.02) return
        const [px, py] = toScreen(wx, wy)
        arrowEls.push(h(Arrow, Object.assign({ key: 'lt-arrow-' + key, x1: cx, y1: cy, x2: px, y2: py }, props)))
      }
      addArrow('v', vx, vy, { color: '#9aa7bd', width: 2.2, head: 9, dash: '6 6', opacity: 0.9 })
      addArrow('e1', a, c, { color: '#5b8cff', width: 3.6, head: 12 })
      addArrow('e2', b, d, { color: '#3ecf8e', width: 3.6, head: 12 })
      addArrow('av', avx, avy, { color: '#ffb454', width: 3.4, head: 12 })

      const dotEls = []
      const addDot = (key, wx, wy, fill) => {
        if (Math.hypot(wx, wy) < 0.02) return
        const [px, py] = toScreen(wx, wy)
        dotEls.push(h('circle', { key: 'lt-dot-' + key, cx: px, cy: py, r: 4.4, fill, stroke: '#0b0f17', strokeWidth: 1.6 }))
      }
      addDot('v', vx, vy, '#b6c2d6')
      addDot('e1', a, c, '#7aa2ff')
      addDot('e2', b, d, '#6fe0aa')
      addDot('av', avx, avy, '#ffb454')

      const vecLabels = [
        { key: 'e1', p: e1Label, text: 'Ae₁', fill: '#7aa2ff', weight: 650 },
        { key: 'e2', p: e2Label, text: 'Ae₂', fill: '#6fe0aa', weight: 650 },
        { key: 'av', p: avLabel, text: 'Av', fill: '#ffc27a', weight: 650 },
        { key: 'v', p: vLabel, text: 'v', fill: '#b6c2d6', weight: 600 },
      ]
      const labelEls = vecLabels.filter((l) => l.p).map((l) => h('text', {
        key: 'lt-label-' + l.key, x: l.p.x, y: l.p.y, fill: l.fill, fontSize: 14, fontWeight: l.weight,
        textAnchor: l.p.anchor, dominantBaseline: 'middle', paintOrder: 'stroke',
        stroke: '#0b0f17', strokeWidth: 3.2, strokeLinejoin: 'round',
        fontFamily: 'Inter, "PingFang SC", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif',
      }, l.text))

      const axisLabel = (x, y, text, anchor, size) => h('text', {
        key: 'lt-axis-' + text, x, y, fill: '#8d9ab2', fontSize: size, fontWeight: 600,
        textAnchor: anchor, dominantBaseline: 'middle', paintOrder: 'stroke',
        stroke: '#0b0f17', strokeWidth: 3, strokeLinejoin: 'round',
        fontFamily: 'Inter, "PingFang SC", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif',
      }, text)

      const title = spec.title || L(t, 'lt.title')
      const statusText = singular ? L(t, 'lt.singular') : (det < 0 ? L(t, 'lt.flip') : L(t, 'lt.reversible'))
      const aria = title + ' · det = ' + fmt(det, 3) + ' · A·v = (' + fmt(avx, 3) + ', ' + fmt(avy, 3) + ') · ' + statusText

      const sliderDefs = [
        { k: 'a', label: L(t, 'lt.a'), value: a, min: -2, max: 2, step: 0.1 },
        { k: 'b', label: L(t, 'lt.b'), value: b, min: -2, max: 2, step: 0.1 },
        { k: 'c', label: L(t, 'lt.c'), value: c, min: -2, max: 2, step: 0.1 },
        { k: 'd', label: L(t, 'lt.d'), value: d, min: -2, max: 2, step: 0.1 },
        { k: 'x', label: L(t, 'lt.vx'), value: vx, min: -span, max: span, step: 0.25 },
        { k: 'y', label: L(t, 'lt.vy'), value: vy, min: -span, max: span, step: 0.25 },
      ]
      const renderSlider = (s) => h(SliderRow, {
        key: s.k, label: s.label, value: s.value, min: s.min, max: s.max, step: s.step,
        onChange: setField(s.k), display: fmt(s.value, 2),
      })

      return h(CardShell, { title, caption: spec.caption, t },
        h('div', { className: 'lv-stage' },
          h(SvgFrame, { w: W, hh: H, label: aria },
            gridLines,
            h('polygon', {
              key: 'lt-unit0', points: `${u0x},${u0y} ${u1x},${u1y} ${u2x},${u2y} ${u3x},${u3y}`,
              fill: 'rgba(238,242,248,.03)', stroke: 'rgba(238,242,248,.26)', strokeWidth: 1.2, strokeDasharray: '4 4',
            }),
            h('polygon', {
              key: 'lt-unit1', points: `${u0x},${u0y} ${p1x},${p1y} ${p2x},${p2y} ${p3x},${p3y}`,
              fill: 'rgba(165,139,255,.16)', stroke: '#a58bff', strokeWidth: 1.7, strokeLinejoin: 'round',
            }),
            arrowEls,
            dotEls,
            h('circle', { key: 'lt-origin', cx, cy, r: 3.4, fill: '#eef2f8', stroke: '#0b0f17', strokeWidth: 1.4 }),
            labelEls,
            axisLabel(cx + 11, 16, 'y', 'start', 13),
            axisLabel(W - 11, cy - 14, 'x', 'end', 13),
            axisLabel(cx - 9, cy + 13, 'O', 'end', 12),
          ),
        ),
        h('div', { className: 'lv-legend lv-linearTransform-legend' },
          h('span', null, h('span', { className: 'lv-dot lv-linearTransform-round', style: { background: '#5b8cff' } }), L(t, 'lt.le1')),
          h('span', null, h('span', { className: 'lv-dot lv-linearTransform-round', style: { background: '#3ecf8e' } }), L(t, 'lt.le2')),
          h('span', null, h('span', { className: 'lv-dot lv-linearTransform-round', style: { background: '#ffb454' } }), L(t, 'lt.lav')),
          h('span', null, h('span', { className: 'lv-dot lv-linearTransform-round', style: { background: '#9aa7bd' } }), L(t, 'lt.lv')),
          h('span', null, h('span', { className: 'lv-dot', style: { background: '#a58bff' } }), L(t, 'lt.lsq')),
        ),
        h('div', { className: 'lv-controls' },
          h('div', { className: 'lv-linearTransform-grid' }, sliderDefs.slice(0, 4).map(renderSlider)),
          h('div', { className: 'lv-linearTransform-grid' }, sliderDefs.slice(4).map(renderSlider)),
          h('div', { className: 'lv-btn-row' },
            h(ResetButton, { t, onClick: () => setState(initial) }),
          ),
        ),
        h(Readout, null,
          h(Chip, { label: L(t, 'lt.det') }, fmt(det, 3)),
          h(Chip, { label: L(t, 'lt.areaScale') }, fmt(Math.abs(det), 3)),
          h(Chip, { label: L(t, 'lt.image') }, '(' + fmt(avx, 3) + ', ' + fmt(avy, 3) + ')'),
          h(Chip, { label: L(t, 'lt.status') }, statusText),
        ),
      )
    }

    /* ------------------------------------------------------------------ */
    /* 12. Circuit: series and parallel                                    */
    /* ------------------------------------------------------------------ */

    function circuitCalc(mode, U, r1, r2) {
      const isParallel = mode === 'parallel'
      if (isParallel) {
        const req = (r1 * r2) / Math.max(1e-9, r1 + r2)
        const i1 = U / r1
        const i2 = U / r2
        return { isParallel, req, I: i1 + i2, i1, i2, u1: U, u2: U, P: U * (i1 + i2) }
      }
      const req = r1 + r2
      const I = U / req
      return { isParallel, req, I, i1: I, i2: I, u1: I * r1, u2: I * r2, P: U * I }
    }

    function CircuitVisual({ spec, t }) {
      const mode0 = spec.mode === 'parallel' ? 'parallel' : 'series'
      const U0 = clamp(num(spec.voltage, 12), 1, 24)
      const r10 = clamp(num(spec.r1, 4), 1, 20)
      const r20 = clamp(num(spec.r2, 6), 1, 20)
      const [mode, setMode] = useState(mode0)
      const [U, setU] = useState(U0)
      const [r1, setR1] = useState(r10)
      const [r2, setR2] = useState(r20)

      const c = circuitCalc(mode, U, r1, r2)
      const { req, i1, i2, u1, u2, P } = c
      const I = c.I
      const isParallel = c.isParallel

      const W = 760
      const H = 380
      const wireColor = '#cfd8ea'
      const green = '#3ecf8e'
      const greenText = '#6fe0aa'
      const orange = '#ffb454'
      const blue = '#7aa2ff'

      const title = spec.title || L(t, 'circuit.title')
      const aria = title + ' · ' + (isParallel ? '并联' : '串联')
        + ' · Req = ' + fmt(req, 2) + ' Ω · I = ' + fmt(I, 2) + ' A'

      const wire = (key, x1, y1, x2, y2) => h('line', {
        key, x1, y1, x2, y2, stroke: wireColor, strokeWidth: 2.6, strokeLinecap: 'round',
      })
      const resistorBox = (key, x, y, w, hh, label) => h('g', { key },
        h('rect', { x, y, width: w, height: hh, rx: 7, fill: 'rgba(91,140,255,.16)', stroke: blue, strokeWidth: 2.2 }),
        h(Txt, { x: x + w / 2, y: y + hh / 2, size: 15, fill: '#eef2f8', weight: 650 }, label),
      )
      const battery = h('g', { key: 'battery' },
        wire('b-up', 110, 110, 110, 192),
        wire('b-dn', 110, 208, 110, 310),
        h('line', { x1: 86, y1: 192, x2: 134, y2: 192, stroke: '#eef2f8', strokeWidth: 3.4, strokeLinecap: 'round' }),
        h('line', { x1: 98, y1: 208, x2: 122, y2: 208, stroke: '#eef2f8', strokeWidth: 3.4, strokeLinecap: 'round' }),
        h(Txt, { x: 142, y: 184, size: 15, fill: orange, weight: 700, anchor: 'start' }, '+'),
        h(Txt, { x: 142, y: 219, size: 16, fill: '#93a0b9', weight: 700, anchor: 'start' }, '−'),
        h(Txt, { x: 160, y: 201, size: 13.5, fill: orange, weight: 600, anchor: 'start' }, 'U = ' + fmt(U, 2) + ' V'),
      )

      const seriesNode = h('g', { key: 'series' },
        wire('s-top1', 110, 110, 210, 110),
        wire('s-top2', 330, 110, 430, 110),
        wire('s-top3', 550, 110, 650, 110),
        wire('s-right', 650, 110, 650, 310),
        wire('s-bottom', 650, 310, 110, 310),
        resistorBox('sr1', 210, 92, 120, 36, 'R1'),
        resistorBox('sr2', 430, 92, 120, 36, 'R2'),
        h(Txt, { x: 270, y: 68, size: 14, fill: '#eef2f8', weight: 600 }, 'R1 = ' + fmt(r1, 2) + ' Ω'),
        h(Txt, { x: 490, y: 68, size: 14, fill: '#eef2f8', weight: 600 }, 'R2 = ' + fmt(r2, 2) + ' Ω'),
        h(Txt, { x: 270, y: 152, size: 14, fill: orange, weight: 600 }, 'U1 = ' + fmt(u1, 2) + ' V'),
        h(Txt, { x: 490, y: 152, size: 14, fill: orange, weight: 600 }, 'U2 = ' + fmt(u2, 2) + ' V'),
        h(Arrow, { x1: 142, y1: 110, x2: 190, y2: 110, color: green, width: 3, head: 9 }),
        h(Txt, { x: 166, y: 84, size: 13, fill: greenText, weight: 600 }, 'I = ' + fmt(I, 2) + ' A'),
        h(Arrow, { x1: 350, y1: 110, x2: 410, y2: 110, color: green, width: 3, head: 9 }),
        h(Txt, { x: 380, y: 84, size: 13, fill: greenText, weight: 600 }, 'I'),
        h(Arrow, { x1: 570, y1: 110, x2: 630, y2: 110, color: green, width: 3, head: 9 }),
        h(Txt, { x: 600, y: 84, size: 13, fill: greenText, weight: 600 }, 'I'),
        h(Arrow, { x1: 540, y1: 310, x2: 480, y2: 310, color: green, width: 3, head: 9 }),
        h(Txt, { x: 510, y: 336, size: 13, fill: greenText, weight: 600 }, 'I'),
        h(Arrow, { x1: 110, y1: 154, x2: 110, y2: 122, color: green, width: 3, head: 9 }),
        h(Txt, { x: 88, y: 138, size: 13, fill: greenText, weight: 600, anchor: 'end' }, 'I'),
        h(Txt, { x: 380, y: 344, size: 13.5, fill: orange, weight: 600 }, 'U = U1 + U2 = ' + fmt(U, 2) + ' V'),
      )

      const parallelNode = h('g', { key: 'parallel' },
        wire('p-top', 110, 110, 530, 110),
        wire('p-bottom', 110, 310, 530, 310),
        wire('p-br1a', 330, 110, 330, 152),
        wire('p-br1b', 330, 248, 330, 310),
        wire('p-br2a', 530, 110, 530, 152),
        wire('p-br2b', 530, 248, 530, 310),
        resistorBox('pr1', 312, 152, 36, 96, 'R1'),
        resistorBox('pr2', 512, 152, 36, 96, 'R2'),
        h('circle', { cx: 330, cy: 110, r: 4.5, fill: '#eef2f8' }),
        h('circle', { cx: 330, cy: 310, r: 4.5, fill: '#eef2f8' }),
        h(Txt, { x: 356, y: 152, size: 14, fill: '#eef2f8', weight: 600, anchor: 'start' }, 'R1 = ' + fmt(r1, 2) + ' Ω'),
        h(Txt, { x: 356, y: 198, size: 14, fill: greenText, weight: 600, anchor: 'start' }, 'I1 = ' + fmt(i1, 2) + ' A'),
        h(Txt, { x: 356, y: 244, size: 14, fill: orange, weight: 600, anchor: 'start' }, 'U1 = ' + fmt(u1, 2) + ' V'),
        h(Txt, { x: 556, y: 152, size: 14, fill: '#eef2f8', weight: 600, anchor: 'start' }, 'R2 = ' + fmt(r2, 2) + ' Ω'),
        h(Txt, { x: 556, y: 198, size: 14, fill: greenText, weight: 600, anchor: 'start' }, 'I2 = ' + fmt(i2, 2) + ' A'),
        h(Txt, { x: 556, y: 244, size: 14, fill: orange, weight: 600, anchor: 'start' }, 'U2 = ' + fmt(u2, 2) + ' V'),
        h(Arrow, { x1: 142, y1: 110, x2: 190, y2: 110, color: green, width: 3, head: 9 }),
        h(Txt, { x: 166, y: 84, size: 13, fill: greenText, weight: 600 }, 'I = ' + fmt(I, 2) + ' A'),
        h(Arrow, { x1: 330, y1: 118, x2: 330, y2: 148, color: green, width: 3, head: 8 }),
        h(Arrow, { x1: 530, y1: 118, x2: 530, y2: 148, color: green, width: 3, head: 8 }),
        h(Arrow, { x1: 530, y1: 264, x2: 530, y2: 300, color: green, width: 3, head: 8 }),
        h(Arrow, { x1: 330, y1: 264, x2: 330, y2: 300, color: green, width: 3, head: 8 }),
        h(Arrow, { x1: 470, y1: 310, x2: 410, y2: 310, color: green, width: 3, head: 9 }),
        h(Arrow, { x1: 240, y1: 310, x2: 180, y2: 310, color: green, width: 3, head: 9 }),
        h(Arrow, { x1: 110, y1: 154, x2: 110, y2: 122, color: green, width: 3, head: 9 }),
        h(Txt, { x: 88, y: 138, size: 13, fill: greenText, weight: 600, anchor: 'end' }, 'I'),
        h(Txt, { x: 320, y: 344, size: 13.5, fill: greenText, weight: 600 }, 'I = I1 + I2 = ' + fmt(I, 2) + ' A'),
      )

      const formula = isParallel
        ? ('Req = R1R2 / (R1 + R2) = ' + fmt(r1, 2) + ' × ' + fmt(r2, 2) + ' / (' + fmt(r1, 2) + ' + ' + fmt(r2, 2) + ') = ' + fmt(req, 2) + ' Ω；I = U / Req = ' + fmt(U, 2) + ' / ' + fmt(req, 2) + ' = ' + fmt(I, 2) + ' A')
        : ('Req = R1 + R2 = ' + fmt(r1, 2) + ' + ' + fmt(r2, 2) + ' = ' + fmt(req, 2) + ' Ω；I = U / Req = ' + fmt(U, 2) + ' / ' + fmt(req, 2) + ' = ' + fmt(I, 2) + ' A')

      return h(CardShell, { title, caption: spec.caption, t },
        h('div', { className: 'lv-stage' },
          h(SvgFrame, { w: W, hh: H, label: aria },
            h(Txt, { x: 30, y: 30, size: 15, fill: '#eef2f8', weight: 650, anchor: 'start' }, isParallel ? '并联电路' : '串联电路'),
            h(Txt, { x: W - 30, y: 30, size: 13.5, fill: '#93a0b9', weight: 500, anchor: 'end' },
              isParallel
                ? ('Req = R1R2/(R1+R2) = ' + fmt(req, 2) + ' Ω')
                : ('Req = R1 + R2 = ' + fmt(req, 2) + ' Ω')),
            battery,
            isParallel ? parallelNode : seriesNode,
          ),
        ),
        h('div', { className: 'lv-controls' },
          h(Tabs, {
            items: [
              { value: 'series', label: L(t, 'circuit.series') },
              { value: 'parallel', label: L(t, 'circuit.parallel') },
            ],
            value: mode, onChange: setMode, label: L(t, 'circuit.mode'),
          }),
          h(SliderRow, { label: L(t, 'circuit.voltage'), value: U, min: 1, max: 24, step: 0.5, onChange: setU, display: fmt(U, 2) + ' V' }),
          h(SliderRow, { label: L(t, 'circuit.r1'), value: r1, min: 1, max: 20, step: 0.5, onChange: setR1, display: fmt(r1, 2) + ' Ω' }),
          h(SliderRow, { label: L(t, 'circuit.r2'), value: r2, min: 1, max: 20, step: 0.5, onChange: setR2, display: fmt(r2, 2) + ' Ω' }),
          h('div', { className: 'lv-btn-row' },
            h(ResetButton, { t, onClick: () => { setMode(mode0); setU(U0); setR1(r10); setR2(r20) } }),
          ),
        ),
        h(Readout, null,
          h(Chip, { label: L(t, 'circuit.req') }, fmt(req, 2) + ' Ω'),
          h(Chip, { label: L(t, 'circuit.itotal') }, fmt(I, 2) + ' A'),
          isParallel
            ? h(Chip, { label: L(t, 'circuit.i1') }, fmt(i1, 2) + ' A')
            : h(Chip, { label: L(t, 'circuit.u1') }, fmt(u1, 2) + ' V'),
          isParallel
            ? h(Chip, { label: L(t, 'circuit.i2') }, fmt(i2, 2) + ' A')
            : h(Chip, { label: L(t, 'circuit.u2') }, fmt(u2, 2) + ' V'),
          h(Chip, { label: L(t, 'circuit.power') }, fmt(P, 2) + ' W'),
        ),
        h('div', { className: 'lv-circuit-note' },
          h('div', { className: 'lv-circuit-formula' }, formula),
          h('div', { className: 'lv-circuit-rule' }, isParallel ? L(t, 'circuit.noteParallel') : L(t, 'circuit.noteSeries')),
        ),
      )
    }

    /* ------------------------------------------------------------------ */
    /* 10. Reaction energy profile (exothermic / endothermic)              */
    /* ------------------------------------------------------------------ */

    function reactionEnergyFlag(v, fallback) {
      if (typeof v === 'boolean') return v
      if (v === 'true') return true
      if (v === 'false') return false
      return fallback
    }
    function reactionEnergyStep(span) {
      const target = Math.max(1e-6, span) / 5
      const cands = [1, 2, 5, 10, 20, 25, 50, 100]
      let best = cands[0]
      let bestDiff = Infinity
      for (let i = 0; i < cands.length; i++) {
        const diff = Math.abs(cands[i] - target)
        if (diff < bestDiff) { best = cands[i]; bestDiff = diff }
      }
      return best
    }

    function ReactionEnergyVisual({ spec, t }) {
      const exoInit = reactionEnergyFlag(spec.exothermic, true)
      const catInit = reactionEnergyFlag(spec.catalyst, false)
      const eaSpec = clamp(num(spec.ea, 60), 20, 150)
      const dhInit = clamp(num(spec.enthalpy, 40), 10, 120)
      // 吸热反应要求 Ea(逆) = Ea − |ΔH| > 0；Ea 不够时只抬高 Ea，保留 ΔH。
      const eaInit = exoInit ? eaSpec : Math.max(eaSpec, dhInit + 4)
      const [exo, setExo] = useState(exoInit)
      const [ea, setEa] = useState(eaInit)
      const [dh, setDh] = useState(dhInit)
      const [cat, setCat] = useState(catInit)

      const deltaH = exo ? -dh : dh
      const hText = (exo ? '−' : '+') + fmt(dh, 0) + ' kJ/mol'
      const eaCat = 0.6 * ea

      const changeType = (v) => {
        const nextExo = v !== 'endothermic'
        setExo(nextExo)
        if (!nextExo) setEa((cur) => Math.max(cur, dh + 4))
      }
      const changeEa = (v) => {
        const raw = clamp(v, 20, 150)
        setEa(exo ? raw : Math.max(raw, Math.min(150, dh + 4)))
      }
      const changeDh = (v) => {
        const raw = clamp(v, 10, 120)
        setDh(exo ? raw : Math.min(raw, ea - 4))
      }
      const reset = () => {
        setExo(exoInit)
        setEa(eaInit)
        setDh(dhInit)
        setCat(catInit)
      }

      const W = 860
      const H = 430
      const padL = 72
      const padR = 34
      const padT = 46
      const padB = 58
      const plotW = W - padL - padR
      const plotH = H - padT - padB
      const x0 = 0.05
      const xr = 0.30
      const xpk = 0.50
      const xp = 0.70
      const x1 = 0.95
      const E0 = 0
      const Ep = deltaH
      const Epk = ea
      const lo = Math.min(E0, Ep)
      const hi = Math.max(Epk, lo + 1)
      const span = Math.max(hi - lo, 1)
      const yMin = lo - span * 0.12
      const yMax = hi + span * 0.14
      const px = (p) => padL + p * plotW
      const py = (e) => padT + (yMax - e) / (yMax - yMin) * plotH

      const step = reactionEnergyStep(yMax - yMin)
      const tickNodes = []
      const tickStart = Math.ceil(yMin / step - 1e-9) * step
      for (let v = tickStart, i = 0; v <= yMax + 1e-9 && i < 40; v += step, i++) {
        const val = Number(v.toFixed(6))
        const Y = py(val)
        tickNodes.push(h('line', { key: 'rg' + i, x1: padL, y1: Y, x2: W - padR, y2: Y, stroke: 'rgba(130,150,190,.11)', strokeWidth: 1 }))
        tickNodes.push(h('line', { key: 'tk' + i, x1: padL - 5, y1: Y, x2: padL, y2: Y, stroke: '#5c6880', strokeWidth: 1.2 }))
        tickNodes.push(h(Txt, { key: 'tl' + i, x: padL - 10, y: Y, size: 12.5, fill: '#93a0b9', anchor: 'end' }, fmtAxis(val, 0)))
      }

      const barrier = (peakE) => {
        const a = px(xr)
        const b = px(0.36)
        const c = px(0.44)
        const d = px(xpk)
        const e = px(0.56)
        const f = px(0.64)
        const g = px(xp)
        const y0 = py(E0)
        const yk = py(peakE)
        const yp = py(Ep)
        const n = (v) => v.toFixed(2)
        return 'M ' + n(a) + ' ' + n(y0)
          + ' C ' + n(b) + ' ' + n(y0) + ' ' + n(c) + ' ' + n(yk) + ' ' + n(d) + ' ' + n(yk)
          + ' C ' + n(e) + ' ' + n(yk) + ' ' + n(f) + ' ' + n(yp) + ' ' + n(g) + ' ' + n(yp)
      }

      const peakY = py(Epk)
      const midY = py((E0 + Ep) / 2)
      // |ΔH| 很小时，把 ΔH 标签整体挪到平台外侧，避免文字压住平台线。
      const dhLabelY = exo ? Math.max(midY, py(E0) + 18) : Math.min(midY, py(E0) - 18)
      const dhX = px(0.115)
      const eaX = px(0.25)
      const catX = px(xpk)
      const tagText = exo ? '放热反应' : '吸热反应'
      const tagW = 28 + tagText.length * 14
      const tagX = W - padR - tagW
      const tagColor = exo ? '#f0979a' : '#9db9ff'
      const tagBg = exo ? 'rgba(229,107,111,.15)' : 'rgba(91,140,255,.16)'
      const tagBorder = exo ? 'rgba(229,107,111,.48)' : 'rgba(91,140,255,.5)'

      const aria = (spec.title || '化学反应能量图') + ' · ' + (exo ? '放热' : '吸热')
        + ' · Ea = ' + fmt(ea, 0) + ' kJ/mol · ΔH = ' + hText
        + (cat ? ' · 已加入催化剂，Ea′ = ' + fmt(eaCat, 1) + ' kJ/mol' : '')

      return h(CardShell, { title: spec.title || '化学反应能量图', caption: spec.caption, t },
        h('div', { className: 'lv-stage' },
          h(SvgFrame, { w: W, hh: H, label: aria },
            tickNodes,
            h('g', { className: 'lv-reactionEnergy-axes' },
              h('line', { x1: padL, y1: padT - 6, x2: padL, y2: H - padB, stroke: '#4d5a75', strokeWidth: 1.4 }),
              h('line', { x1: padL, y1: H - padB, x2: W - padR, y2: H - padB, stroke: '#4d5a75', strokeWidth: 1.4 }),
            ),
            h('line', { x1: dhX, y1: py(Ep), x2: px(xr), y2: py(Ep), stroke: '#ffb454', strokeWidth: 1.2, strokeDasharray: '4 5', opacity: 0.32 }),
            h('line', { className: 'lv-reactionEnergy-peakline', x1: px(0.25), y1: peakY, x2: px(0.72), y2: peakY, stroke: '#9aa7c0', strokeWidth: 1.2, strokeDasharray: '5 6', opacity: 0.5 }),
            h('line', { className: 'lv-reactionEnergy-plateau', x1: px(x0), y1: py(E0), x2: px(xr), y2: py(E0), stroke: '#c9d4ea', strokeWidth: 5, strokeLinecap: 'round' }),
            h('line', { className: 'lv-reactionEnergy-plateau', x1: px(xp), y1: py(Ep), x2: px(x1), y2: py(Ep), stroke: '#c9d4ea', strokeWidth: 5, strokeLinecap: 'round' }),
            cat ? h('g', { className: 'lv-reactionEnergy-catalyst-group' },
              h('path', { className: 'lv-reactionEnergy-catalyst', d: barrier(eaCat), fill: 'none', stroke: '#3ecf8e', strokeWidth: 2.8, strokeLinecap: 'round', strokeLinejoin: 'round', strokeDasharray: '9 6' }),
              h('circle', { cx: catX, cy: py(eaCat), r: 4.2, fill: '#3ecf8e', stroke: '#0b0f17', strokeWidth: 2 }),
              h(Arrow, { x1: catX, y1: py(E0), x2: catX, y2: py(eaCat), color: '#3ecf8e', width: 2.2, head: 8, dash: '5 4', both: true }),
              h(Txt, { x: catX - 10, y: py(0.25 * ea) - 8, size: 14, fill: '#6fe0aa', weight: 600, anchor: 'end' }, 'Ea′'),
              h(Txt, { x: catX - 10, y: py(0.25 * ea) + 8, size: 11.5, fill: '#6fe0aa', anchor: 'end' }, fmt(eaCat, 1) + ' kJ/mol'),
            ) : null,
            h('path', { className: 'lv-reactionEnergy-curve', d: barrier(Epk), fill: 'none', stroke: '#6f9dff', strokeWidth: 3.8, strokeLinecap: 'round', strokeLinejoin: 'round' }),
            h('circle', { className: 'lv-reactionEnergy-peak', cx: px(xpk), cy: peakY, r: 4.6, fill: '#7aa2ff', stroke: '#0b0f17', strokeWidth: 2 }),
            h('g', { className: 'lv-reactionEnergy-ea' },
              h(Arrow, { x1: eaX, y1: py(E0), x2: eaX, y2: peakY, color: '#e56b6f', width: 2.6, head: 9, both: true }),
              h(Txt, { x: eaX + 12, y: py(0.66 * ea) - 8, size: 14, fill: '#e56b6f', weight: 600, anchor: 'start' }, 'Ea'),
              h(Txt, { x: eaX + 12, y: py(0.66 * ea) + 8, size: 11.5, fill: '#e58a8d', anchor: 'start' }, fmt(ea, 0) + ' kJ/mol'),
            ),
            h('g', { className: 'lv-reactionEnergy-dh' },
              h(Arrow, { x1: dhX, y1: py(E0), x2: dhX, y2: py(Ep), color: '#ffb454', width: 2.6, head: 9, both: true }),
              h(Txt, { x: dhX - 10, y: dhLabelY - 8, size: 14, fill: '#ffb454', weight: 600, anchor: 'end' }, 'ΔH'),
              h(Txt, { x: dhX - 10, y: dhLabelY + 8, size: 11.5, fill: '#ffc988', anchor: 'end' }, hText),
            ),
            h(Txt, { x: px(0.20), y: py(E0) - 17, size: 14, fill: '#c3cfe6', anchor: 'middle' }, '反应物'),
            h(Txt, { x: px(0.825), y: py(Ep) - 17, size: 14, fill: '#c3cfe6', anchor: 'middle' }, '生成物'),
            h(Txt, { x: px(xpk), y: peakY - 19, size: 14, fill: '#eef2f8', weight: 600, anchor: 'middle' }, '过渡态'),
            h('rect', { x: tagX, y: 9, width: tagW, height: 24, rx: 12, fill: tagBg, stroke: tagBorder, strokeWidth: 1 }),
            h(Txt, { x: tagX + tagW / 2, y: 21.5, size: 13, fill: tagColor, weight: 650, anchor: 'middle' }, tagText),
            h(Txt, { x: padL, y: 22, size: 13.5, fill: '#93a0b9', anchor: 'start' }, '能量 (kJ/mol)'),
            h(Txt, { x: W - padR, y: H - 23, size: 13.5, fill: '#93a0b9', anchor: 'end' }, '反应进程 →'),
          ),
        ),
        h('div', { className: 'lv-reactionEnergy-legend' },
          h('span', null, h('i', { className: 'lv-dot', style: { background: '#6f9dff' } }), '反应历程'),
          h('span', null, h('i', { className: 'lv-dot', style: { background: '#3ecf8e' } }), '催化剂历程（虚线）'),
          h('span', null, h('i', { className: 'lv-dot', style: { background: '#e56b6f' } }), '活化能 Ea'),
          h('span', null, h('i', { className: 'lv-dot', style: { background: '#ffb454' } }), '焓变 ΔH'),
        ),
        h('div', { className: 'lv-controls' },
          h(Tabs, {
            items: [{ value: 'exothermic', label: '放热' }, { value: 'endothermic', label: '吸热' }],
            value: exo ? 'exothermic' : 'endothermic',
            onChange: changeType,
            label: '反应类型',
          }),
          h(SliderRow, { label: '活化能 Ea (kJ/mol)', value: ea, min: 20, max: 150, step: 1, onChange: changeEa, display: fmt(ea, 0) }),
          h(SliderRow, { label: '焓变 |ΔH| (kJ/mol)', value: dh, min: 10, max: 120, step: 1, onChange: changeDh, display: fmt(dh, 0) }),
          h('div', { className: 'lv-btn-row' },
            h('button', { type: 'button', className: 'lv-btn', 'data-active': String(!cat), 'aria-pressed': !cat, onClick: () => setCat(false) }, '不加催化剂'),
            h('button', { type: 'button', className: 'lv-btn', 'data-active': String(cat), 'aria-pressed': cat, onClick: () => setCat(true) }, '加催化剂'),
            h(ResetButton, { t, onClick: reset }),
          ),
          h('div', { className: 'lv-reactionEnergy-hint' },
            exo ? '放热反应：ΔH < 0，Ea(逆) = Ea + |ΔH|。'
              : '吸热反应：ΔH > 0，且 Ea(逆) = Ea − ΔH > 0，所以 |ΔH| 必须小于 Ea。'),
          cat ? h('div', { className: 'lv-reactionEnergy-note' },
            '催化剂已加入：活化能降为 ',
            h('strong', null, 'Ea′ = ' + fmt(eaCat, 1) + ' kJ/mol'),
            '（0.6 Ea），ΔH 仍为 ' + hText + '。',
            (!exo && eaCat < dh) ? ' 0.6Ea 低于 ΔH 时逆反应活化能为负，催化剂峰按规格仍标在 0.6Ea，仅作示意。' : '',
          ) : null,
        ),
        h(Readout, null,
          h(Chip, { label: '反应类型' }, exo ? '放热' : '吸热'),
          h(Chip, { label: '活化能 Ea' }, fmt(ea, 0) + ' kJ/mol'),
          h(Chip, { label: 'ΔH' }, hText),
          h(Chip, { label: '催化剂后 Ea′ = 0.6 Ea' }, fmt(eaCat, 1) + ' kJ/mol'),
          h(Chip, { label: '催化剂' }, cat ? '已加入' : '未加入'),
        ),
      )
    }

    /* ------------------------------------------------------------------ */
    /* probabilityTree — 概率树与贝叶斯                                    */
    /* ------------------------------------------------------------------ */

    function ptLabel(raw, fallback, maxChars) {
      const s = typeof raw === 'string' ? raw.replace(/\s+/g, ' ').trim() : ''
      return Array.from(s || fallback).slice(0, maxChars).join('')
    }
    function ptWeight(s) {
      let w = 0
      for (const ch of Array.from(String(s == null ? '' : s))) {
        if (/[\u3400-\u9fff]/.test(ch)) w += 2
        else if (/[A-Za-z0-9]/.test(ch)) w += 1
        else w += 0.8
      }
      return w
    }
    function ProbabilityTreeVisual({ spec, t }) {
      const prior0 = clamp(num(spec.prior, 0.01), 0.01, 0.5)
      const sens0 = clamp(num(spec.sensitivity, 0.95), 0.5, 1)
      const fpr0 = clamp(num(spec.falsePositive, 0.05), 0, 0.5)
      const [prior, setPrior] = useState(prior0)
      const [sens, setSens] = useState(sens0)
      const [fpr, setFpr] = useState(fpr0)

      const rawLabels = spec.labels && typeof spec.labels === 'object' && !Array.isArray(spec.labels)
        ? spec.labels
        : {}
      const labels = {
        A: ptLabel(rawLabels.A, 'A', 4),
        notA: ptLabel(rawLabels.notA, '¬A', 4),
        pos: ptLabel(rawLabels.pos, '+', 3),
        neg: ptLabel(rawLabels.neg, '−', 3),
      }

      const pA = clamp(prior, 0.01, 0.5)
      const pNA = 1 - pA
      const pSens = clamp(sens, 0.5, 1)
      const pNegA = 1 - pSens
      const pFpr = clamp(fpr, 0, 0.5)
      const pNegNA = 1 - pFpr

      const jAP = pA * pSens
      const jAN = pA * pNegA
      const jNP = pNA * pFpr
      const jNN = pNA * pNegNA
      const pPos = jAP + jNP
      const pNeg = jAN + jNN
      const posterior = pPos > 1e-12 ? jAP / pPos : NaN
      const posteriorNeg = pNeg > 1e-12 ? jAN / pNeg : NaN
      const postOk = Number.isFinite(posterior)

      const W = 840
      const H = 520
      const ROOT_X = 64
      const ROOT_Y = 260
      const L1_X = 302
      const L2_X = 544
      const A_Y = 150
      const NA_Y = 370
      const CARD_X = 562
      const CARD_W = 264
      const CARD_H = 58
      const edgeW = (p) => 2 + 5.5 * clamp(p, 0, 1)

      const wA = clamp(Array.from(labels.A).length * 15 + 24, 46, 92)
      const wNA = clamp(Array.from(labels.notA).length * 15 + 24, 46, 92)

      const rootALabel = 'P(' + labels.A + ') = ' + fmt(pA, 2)
      const rootNALabel = 'P(' + labels.notA + ') = ' + fmt(pNA, 2)
      const condAP = 'P(' + labels.pos + '|' + labels.A + ') = ' + fmt(pSens, 2)
      const condAN = 'P(' + labels.neg + '|' + labels.A + ') = ' + fmt(pNegA, 2)
      const condNP = 'P(' + labels.pos + '|' + labels.notA + ') = ' + fmt(pFpr, 2)
      const condNN = 'P(' + labels.neg + '|' + labels.notA + ') = ' + fmt(pNegNA, 2)
      const branchSize = (s) => (ptWeight(s) > 26 ? 11.2 : 13)

      const edges = [
        { key: 'root-a', x1: ROOT_X, y1: ROOT_Y, x2: L1_X, y2: A_Y, p: pA, stroke: '#5b8cff', opacity: 0.95 },
        { key: 'root-na', x1: ROOT_X, y1: ROOT_Y, x2: L1_X, y2: NA_Y, p: pNA, stroke: '#7c889e', opacity: 0.8 },
        { key: 'a-p', x1: L1_X, y1: A_Y, x2: L2_X, y2: 75, p: pSens, stroke: '#3ecf8e', opacity: 1 },
        { key: 'a-n', x1: L1_X, y1: A_Y, x2: L2_X, y2: 215, p: pNegA, stroke: '#5f6c84', opacity: 0.58 },
        { key: 'na-p', x1: L1_X, y1: NA_Y, x2: L2_X, y2: 305, p: pFpr, stroke: '#ffb454', opacity: 1 },
        { key: 'na-n', x1: L1_X, y1: NA_Y, x2: L2_X, y2: 445, p: pNegNA, stroke: '#5f6c84', opacity: 0.58 },
      ]

      const leafDefs = [
        {
          key: 'ap', y: 75, p: pSens, joint: jAP, edge: '#3ecf8e', edgeOp: 1,
          formula: 'P(' + labels.A + ')P(' + labels.pos + '|' + labels.A + ')',
          badge: L(t, 'pt.truePos'),
          fill: 'rgba(62,207,142,.075)', stroke: 'rgba(62,207,142,.4)',
          formulaFill: '#9be8c8', valueFill: '#f0fff9', pctFill: '#9be8c8',
          badgeFill: 'rgba(62,207,142,.16)', badgeStroke: 'rgba(62,207,142,.45)', badgeText: '#9be8c8',
        },
        {
          key: 'an', y: 215, p: pNegA, joint: jAN, edge: '#5f6c84', edgeOp: 0.58,
          formula: 'P(' + labels.A + ')P(' + labels.neg + '|' + labels.A + ')',
          badge: L(t, 'pt.falseNeg'),
          fill: 'rgba(120,137,165,.045)', stroke: 'rgba(130,150,190,.18)',
          formulaFill: '#aab6ca', valueFill: '#e7edf8', pctFill: '#9aa7bd',
          badgeFill: 'rgba(130,150,195,.1)', badgeStroke: 'rgba(130,150,195,.26)', badgeText: '#b6c1d5',
        },
        {
          key: 'nap', y: 305, p: pFpr, joint: jNP, edge: '#ffb454', edgeOp: 1,
          formula: 'P(' + labels.notA + ')P(' + labels.pos + '|' + labels.notA + ')',
          badge: L(t, 'pt.falsePos'),
          fill: 'rgba(255,180,84,.075)', stroke: 'rgba(255,180,84,.4)',
          formulaFill: '#ffd39c', valueFill: '#fff7eb', pctFill: '#ffd39c',
          badgeFill: 'rgba(255,180,84,.15)', badgeStroke: 'rgba(255,180,84,.45)', badgeText: '#ffd39c',
        },
        {
          key: 'nan', y: 445, p: pNegNA, joint: jNN, edge: '#5f6c84', edgeOp: 0.58,
          formula: 'P(' + labels.notA + ')P(' + labels.neg + '|' + labels.notA + ')',
          badge: L(t, 'pt.trueNeg'),
          fill: 'rgba(120,137,165,.045)', stroke: 'rgba(130,150,190,.18)',
          formulaFill: '#aab6ca', valueFill: '#e7edf8', pctFill: '#9aa7bd',
          badgeFill: 'rgba(130,150,195,.1)', badgeStroke: 'rgba(130,150,195,.26)', badgeText: '#b6c1d5',
        },
      ]

      const leafNodes = leafDefs.map((leaf) => {
        const badgeW = clamp(Array.from(leaf.badge).reduce((sum, ch) => sum + (/[\u3400-\u9fff]/.test(ch) ? 10.5 : 5.8), 0) + 16, 40, 100)
        const formulaAvail = CARD_W - 24 - badgeW - 10
        const formulaSize = clamp(formulaAvail / (Math.max(ptWeight(leaf.formula), 1) * 0.56), 7.6, 12.3)
        return h('g', { key: leaf.key, className: 'lv-probabilityTree-leaf' },
          h('line', {
            x1: L2_X + 5, y1: leaf.y, x2: CARD_X, y2: leaf.y,
            stroke: leaf.edge, strokeWidth: 2.2, opacity: Math.max(leaf.edgeOp, 0.7), strokeLinecap: 'round',
          }),
          h('circle', { cx: L2_X, cy: leaf.y, r: 6, fill: leaf.edge, stroke: '#0b0f17', strokeWidth: 2, opacity: Math.max(leaf.edgeOp, 0.82) }),
          h('rect', { x: CARD_X, y: leaf.y - CARD_H / 2, width: CARD_W, height: CARD_H, rx: 10, fill: leaf.fill, stroke: leaf.stroke, strokeWidth: 1.3 }),
          h(Txt, {
            x: CARD_X + 12, y: leaf.y - 11, size: formulaSize, fill: leaf.formulaFill,
            anchor: 'start', weight: 550,
          }, leaf.formula),
          h('rect', {
            x: CARD_X + CARD_W - 12 - badgeW, y: leaf.y - 22, width: badgeW, height: 18, rx: 9,
            fill: leaf.badgeFill, stroke: leaf.badgeStroke, strokeWidth: 1,
          }),
          h(Txt, {
            x: CARD_X + CARD_W - 12 - badgeW / 2, y: leaf.y - 12.5, size: 10.3,
            fill: leaf.badgeText, anchor: 'middle', weight: 600,
          }, leaf.badge),
          h(Txt, {
            x: CARD_X + 12, y: leaf.y + 12, size: 16.5, fill: leaf.valueFill,
            anchor: 'start', weight: 650,
          }, fmt(leaf.joint, 4)),
          h(Txt, {
            x: CARD_X + CARD_W - 12, y: leaf.y + 12, size: 12.5, fill: leaf.pctFill,
            anchor: 'end', weight: 600,
          }, pct(leaf.joint, 2)),
        )
      })

      const aria = (spec.title || L(t, 'pt.title'))
        + ' · P(A) = ' + fmt(pA, 2)
        + ' · P(+|A) = ' + fmt(pSens, 2)
        + ' · P(+|¬A) = ' + fmt(pFpr, 2)
        + ' · P(A|+) = ' + (postOk ? fmt(posterior, 3) + '（' + pct(posterior, 1) + '）' : '—')

      const posteriorChip = postOk ? fmt(posterior, 3) + ' · ' + pct(posterior, 1) : '—'
      const posRateChip = fmt(pPos, 4) + ' · ' + pct(pPos, 1)
      const negPostChip = Number.isFinite(posteriorNeg) ? fmt(posteriorNeg, 4) + ' · ' + pct(posteriorNeg, 1) : '—'
      const deriveSub = postOk
        ? '= ' + fmt(jAP, 4) + ' ÷ (' + fmt(jAP, 4) + ' + ' + fmt(jNP, 4) + ') = ' + fmt(jAP, 4) + ' ÷ ' + fmt(pPos, 4) + ' ≈ ' + fmt(posterior, 3) + '（' + pct(posterior, 1) + '）'
        : '检测阳性的总概率为 0，后验概率无定义。'

      return h(CardShell, { title: spec.title || L(t, 'pt.title'), caption: spec.caption, t },
        h('div', { className: 'lv-stage' },
          h(SvgFrame, { w: W, hh: H, label: aria },
            edges.map((e) => h('line', {
              key: e.key, x1: e.x1, y1: e.y1, x2: e.x2, y2: e.y2,
              stroke: e.stroke, strokeWidth: edgeW(e.p), opacity: e.opacity, strokeLinecap: 'round',
            })),
            h('circle', { cx: ROOT_X, cy: ROOT_Y, r: 9, fill: '#0b0f17', stroke: '#eef2f8', strokeWidth: 2.5 }),
            h('circle', { cx: ROOT_X, cy: ROOT_Y, r: 3.5, fill: '#eef2f8' }),
            h(Txt, { x: ROOT_X, y: ROOT_Y - 26, size: 12, fill: '#93a0b9' }, L(t, 'pt.total')),
            h(Txt, { x: 185, y: 184, size: branchSize(rootALabel), fill: '#a9c2ff', weight: 600 }, rootALabel),
            h(Txt, { x: 185, y: 338, size: branchSize(rootNALabel), fill: '#c3ccdb', weight: 550 }, rootNALabel),
            h(Txt, { x: 423, y: 92, size: branchSize(condAP), fill: '#8ee6c0', weight: 600 }, condAP),
            h(Txt, { x: 423, y: 205, size: branchSize(condAN), fill: '#9ca8bc', weight: 500 }, condAN),
            h(Txt, { x: 423, y: 317, size: branchSize(condNP), fill: '#ffd39c', weight: 600 }, condNP),
            h(Txt, { x: 423, y: 431, size: branchSize(condNN), fill: '#9ca8bc', weight: 500 }, condNN),
            h(Txt, { x: CARD_X + CARD_W, y: 25, size: 11.5, fill: '#7f8ca3', anchor: 'end', weight: 600 }, L(t, 'pt.joint')),
            h('rect', {
              x: L1_X - wA / 2, y: A_Y - 18, width: wA, height: 36, rx: 12,
              fill: '#121e33', stroke: '#5b8cff', strokeWidth: 2,
            }),
            h(Txt, { x: L1_X, y: A_Y + 1, size: 15.5, fill: '#dbe8ff', weight: 650 }, labels.A),
            h('rect', {
              x: L1_X - wNA / 2, y: NA_Y - 18, width: wNA, height: 36, rx: 12,
              fill: '#171e2b', stroke: '#7c889e', strokeWidth: 2,
            }),
            h(Txt, { x: L1_X, y: NA_Y + 1, size: 15.5, fill: '#d7dfed', weight: 650 }, labels.notA),
            leafNodes,
            h('line', { x1: 34, y1: 502, x2: 66, y2: 502, stroke: '#98a4bb', strokeWidth: 4, strokeLinecap: 'round' }),
            h(Txt, { x: 76, y: 502, size: 12, fill: '#93a0b9', anchor: 'start', weight: 500 }, L(t, 'pt.widthLegend')),
          ),
        ),
        h('div', { className: 'lv-controls' },
          h(SliderRow, {
            label: L(t, 'pt.prior'), value: pA, min: 0.01, max: 0.5, step: 0.01,
            onChange: setPrior, display: fmt(pA, 2),
          }),
          h(SliderRow, {
            label: L(t, 'pt.sensitivity'), value: pSens, min: 0.5, max: 1, step: 0.01,
            onChange: setSens, display: fmt(pSens, 2),
          }),
          h(SliderRow, {
            label: L(t, 'pt.falsePositive'), value: pFpr, min: 0, max: 0.5, step: 0.01,
            onChange: setFpr, display: fmt(pFpr, 2),
          }),
          h('div', { className: 'lv-btn-row' },
            h(ResetButton, { t, onClick: () => { setPrior(prior0); setSens(sens0); setFpr(fpr0) } }),
          ),
        ),
        h(Readout, null,
          h(Chip, { label: L(t, 'pt.posterior') }, posteriorChip),
          h(Chip, { label: L(t, 'pt.posRate') }, posRateChip),
          h(Chip, { label: L(t, 'pt.negPosterior') }, negPostChip),
        ),
        h('div', { className: 'lv-probabilityTree-derive' },
          h('div', { className: 'lv-probabilityTree-formula' },
            h(MathText, null, 'P(A|+) = \\frac{P(A)P(+|A)}{P(A)P(+|A) + P(¬A)P(+|¬A)}'),
          ),
          h('div', { className: 'lv-probabilityTree-sub' }, deriveSub),
        ),
      )
    }

    /* ------------------------------------------------------------------ */
    /* 13. Array trace (binary search)                                     */
    /* ------------------------------------------------------------------ */

    const ARRAY_TRACE_DEFAULT = [1, 3, 5, 7, 9, 11, 13]

    function arrayTraceValue(v) {
      if (typeof v === 'number') return Number.isFinite(v) ? v : 0
      if (typeof v === 'string') {
        const s = v.trim()
        return s.length > 8 ? s.slice(0, 7) + '…' : s
      }
      if (typeof v === 'boolean') return String(v)
      if (v == null) return '?'
      const s = String(v)
      return s.length > 8 ? s.slice(0, 7) + '…' : s
    }
    function arrayTraceTarget(v) {
      if (typeof v === 'number') return Number.isFinite(v) ? v : 11
      if (typeof v === 'string') {
        const s = v.trim()
        return s === '' ? 11 : arrayTraceValue(s)
      }
      if (v == null) return 11
      return arrayTraceValue(v)
    }
    function arrayTraceText(v) {
      return typeof v === 'number' ? fmt(v, 3) : String(v)
    }
    function arrayTraceCmp(a, b) {
      const sa = String(a).trim()
      const sb = String(b).trim()
      const na = Number(sa)
      const nb = Number(sb)
      const aNum = sa !== '' && Number.isFinite(na)
      const bNum = sb !== '' && Number.isFinite(nb)
      if (aNum && bNum) return na < nb ? -1 : na > nb ? 1 : 0
      const ta = String(a)
      const tb = String(b)
      return ta < tb ? -1 : ta > tb ? 1 : 0
    }
    function buildArrayTrace(array, target) {
      const steps = []
      let lo = 0
      let hi = array.length - 1
      let foundIndex = -1
      let guard = 0
      while (lo <= hi && guard < 80) {
        guard++
        const mid = Math.floor((lo + hi) / 2)
        const value = array[mid]
        const cmp = arrayTraceCmp(value, target)
        const found = cmp === 0
        let nextLo = lo
        let nextHi = hi
        if (found) foundIndex = mid
        else if (cmp < 0) nextLo = mid + 1
        else nextHi = mid - 1
        steps.push({ k: steps.length + 1, lo, hi, mid, value, cmp, found, nextLo, nextHi })
        if (found) break
        lo = nextLo
        hi = nextHi
      }
      return { steps, total: steps.length, foundIndex, found: foundIndex >= 0 }
    }
    function arrayTraceStepText(step, target) {
      const val = arrayTraceText(step.value)
      const tgt = arrayTraceText(target)
      const rel = step.cmp < 0 ? '<' : step.cmp > 0 ? '>' : '='
      const head = '第 ' + step.k + ' 步：mid=' + step.mid + '，a[' + step.mid + ']=' + val + ' ' + rel + ' ' + tgt
      if (step.found) return head + ' → 找到 ' + tgt + '，索引 ' + step.mid
      const dir = step.cmp < 0 ? 'low=' + (step.mid + 1) : 'high=' + (step.mid - 1)
      const empty = step.nextLo > step.nextHi
      return head + ' → ' + dir + (empty ? '，区间为空，未找到 ' + tgt : '')
    }
    function ArrayTraceVisual({ spec, t }) {
      const rawArray = Array.isArray(spec.array) && spec.array.length ? spec.array.slice(0, 14) : ARRAY_TRACE_DEFAULT
      const array = rawArray.map(arrayTraceValue)
      const target = arrayTraceTarget(spec.target)
      const traceKey = array.join('\u0001') + '|' + String(target)
      const trace = useMemo(() => buildArrayTrace(array, target), [traceKey])
      const total = trace.total
      const [cursor, setCursor] = useState(1)
      useEffect(() => { setCursor(1) }, [traceKey])
      const cur = clamp(cursor, 1, Math.max(1, total))
      const step = trace.steps[cur - 1] || trace.steps[0]
      const title = spec.title || '二分查找追踪'
      const caption = typeof spec.caption === 'string' ? spec.caption : undefined
      const targetText = arrayTraceText(target)
      const outcome = trace.found
        ? '找到 ' + targetText + '，索引 ' + trace.foundIndex
        : '未找到 ' + targetText
      const stepText = arrayTraceStepText(step, target)
      const stateKind = step.found ? 'found' : (cur === total ? 'miss' : 'search')
      const aria = title + ' · target = ' + targetText + ' · 第 ' + cur + ' / ' + total + ' 步：' + stepText

      const W = 860
      const H = 360
      const n = array.length
      const gap = n > 10 ? 5 : 8
      const usable = W - 64
      const cellW = Math.max(30, Math.min(70, Math.floor((usable - gap * (n - 1)) / n)))
      const totalW = n * cellW + (n - 1) * gap
      const startX = (W - totalW) / 2
      const cellTop = 124
      const cellH = 64
      const cellBottom = cellTop + cellH
      const cellX = (i) => startX + i * (cellW + gap)
      const cellCX = (i) => cellX(i) + cellW / 2
      const bracketY = 84
      const rangeX1 = cellX(step.lo)
      const rangeX2 = cellX(step.hi) + cellW
      const rangeLabelX = clamp((rangeX1 + rangeX2) / 2, 76, W - 76)

      const cells = array.map((v, i) => {
        const inRange = i >= step.lo && i <= step.hi
        const isMid = i === step.mid
        const state = isMid && step.found ? 'found' : isMid ? 'mid' : inRange ? 'active' : 'out'
        const fill = state === 'found' ? 'rgba(62,207,142,.22)'
          : state === 'mid' ? 'rgba(255,180,84,.22)'
            : state === 'active' ? 'rgba(91,140,255,.16)'
              : 'rgba(130,150,195,.035)'
        const stroke = state === 'found' ? '#3ecf8e'
          : state === 'mid' ? '#ffb454'
            : state === 'active' ? 'rgba(91,140,255,.62)'
              : 'rgba(140,160,200,.16)'
        const idxFill = state === 'found' ? '#3ecf8e'
          : state === 'mid' ? '#ffb454'
            : state === 'active' ? '#9db7f5'
              : '#5f6b84'
        const txt = arrayTraceText(v)
        const fitSize = Math.max(8.5, Math.min(18, (cellW - 8) / Math.max(1, txt.length) / 0.62))
        return h('g', { key: 'cell' + i },
          h(Txt, { x: cellCX(i), y: cellTop - 12, size: 11.5, fill: idxFill, weight: 600, mono: true, opacity: state === 'out' ? 0.65 : 1 }, String(i)),
          h('rect', {
            className: 'lv-arrayTrace-cell',
            'data-state': state,
            'data-index': i,
            x: cellX(i), y: cellTop, width: cellW, height: cellH, rx: 10,
            fill, stroke, strokeWidth: state === 'mid' || state === 'found' ? 2.4 : 1.4,
          }),
          h(Txt, {
            x: cellCX(i), y: cellTop + cellH / 2 + 0.5, size: fitSize,
            fill: '#eef2f8', weight: 650, mono: true, opacity: state === 'out' ? 0.38 : 1,
          }, txt),
        )
      })

      const lanes = [
        { key: 'low', idx: step.lo, y: 269, color: '#7aa2ff' },
        { key: 'mid', idx: step.mid, y: 235, color: step.found ? '#3ecf8e' : '#ffb454' },
        { key: 'high', idx: step.hi, y: 303, color: '#5b8cff' },
      ]
      const pointerLines = lanes.map((p) => {
        const x = cellCX(p.idx)
        return h('g', { key: 'pl-' + p.key },
          h('polygon', { points: `${x},${cellBottom + 3} ${x - 5},${cellBottom + 11} ${x + 5},${cellBottom + 11}`, fill: p.color }),
          h('line', { x1: x, y1: cellBottom + 10, x2: x, y2: p.y - 12, stroke: p.color, strokeWidth: 1.4, opacity: 0.6 }),
        )
      })
      const pointerPills = lanes.map((p) => {
        const x = cellCX(p.idx)
        return h('g', { key: 'pp-' + p.key, className: 'lv-arrayTrace-ptr', 'data-ptype': p.key, 'data-index': p.idx },
          h('rect', { x: x - 31, y: p.y - 11, width: 62, height: 22, rx: 7, fill: '#0e141f', stroke: p.color, strokeWidth: 1.3 }),
          h(Txt, { x, y: p.y + 0.5, size: 11.5, fill: p.color, weight: 650, mono: true }, p.key + '=' + p.idx),
        )
      })

      return h(CardShell, { title, caption, t },
        h('div', { className: 'lv-stage' },
          h(SvgFrame, { w: W, hh: H, label: aria },
            h(Txt, { x: 34, y: 30, size: 14, fill: '#7aa2ff', weight: 650, anchor: 'start' }, 'target = ' + targetText),
            h(Txt, { x: W - 34, y: 30, size: 12.5, fill: '#98a4bb', weight: 550, anchor: 'end' }, '第 ' + cur + ' / ' + total + ' 步'),
            h('path', {
              d: `M ${rangeX1} ${bracketY + 7} L ${rangeX1} ${bracketY} L ${rangeX2} ${bracketY} L ${rangeX2} ${bracketY + 7}`,
              fill: 'none', stroke: '#5b8cff', strokeWidth: 1.8, strokeLinecap: 'round', opacity: 0.9,
            }),
            h(Txt, { x: rangeLabelX, y: 60, size: 12.5, fill: '#7aa2ff', weight: 600 }, '搜索区间 [' + step.lo + ', ' + step.hi + ']'),
            cells,
            pointerLines,
            pointerPills,
          ),
        ),
        h('div', { className: 'lv-legend lv-arrayTrace-legend' },
          h('span', null, h('i', { className: 'lv-dot', style: { background: '#5b8cff' } }), '当前搜索区间'),
          h('span', null, h('i', { className: 'lv-dot', style: { background: '#ffb454' } }), '中间元素 mid'),
          h('span', null, h('i', { className: 'lv-dot', style: { background: '#3ecf8e' } }), '已找到'),
          h('span', null, h('i', { className: 'lv-dot', style: { background: 'rgba(140,160,200,.35)' } }), '已排除'),
        ),
        h('div', { className: 'lv-arrayTrace-step', 'data-state': stateKind },
          h('span', { className: 'lv-arrayTrace-k' }, '第 ' + cur + ' / ' + total + ' 步'),
          h('span', { className: 'lv-arrayTrace-text' }, stepText),
        ),
        h('div', { className: 'lv-controls' },
          h(SliderRow, {
            label: '步骤', value: cur, min: 1, max: Math.max(1, total), step: 1,
            onChange: (v) => setCursor(clamp(Math.round(v), 1, total)),
            display: cur + ' / ' + total, disabled: total <= 1,
          }),
          h('div', { className: 'lv-btn-row' },
            h('button', {
              type: 'button', className: 'lv-btn lv-arrayTrace-prev', disabled: cur <= 1,
              onClick: () => setCursor((c) => Math.max(1, clamp(c, 1, total) - 1)),
            }, '上一步'),
            h('button', {
              type: 'button', className: 'lv-btn lv-arrayTrace-next', disabled: cur >= total,
              onClick: () => setCursor((c) => Math.min(total, clamp(c, 1, total) + 1)),
            }, '下一步'),
            h(ResetButton, { t, onClick: () => setCursor(1) }),
          ),
        ),
        h(Readout, null,
          h(Chip, { label: '比较次数' }, step.k + ' / ' + total),
          h(Chip, { label: 'low' }, String(step.lo)),
          h(Chip, { label: 'mid' }, String(step.mid)),
          h(Chip, { label: 'high' }, String(step.hi)),
          h('span', { className: 'lv-arrayTrace-result', 'data-found': String(trace.found) },
            h(Chip, { label: '结果' }, outcome),
          ),
        ),
      )
    }

    /* ------------------------------------------------------------------ */
    /* Fence layers                                                        */
    /* ------------------------------------------------------------------ */

    const VISUAL_COMPONENTS = {
      normal: NormalVisual,
      critical: CriticalVisual,
      interval: IntervalVisual,
      plot: PlotVisual,
      incline: InclineVisual,
      gaussCylinder: GaussCylinderVisual,
      unitCircle: UnitCircleVisual,
      triangle: TriangleVisual,
      vectorDecompose: VectorDecomposeVisual,
      schematic: SchematicVisual,
      chargedDisk: ChargedDiskVisual,
      linearTransform: LinearTransformVisual,
      compareTable: CompareTableVisual,
      substitution: SubstitutionVisual,
      circuit: CircuitVisual,
      table: CompareTableVisual,
      riemannSum: RiemannSumVisual,
      numberLine: NumberLineVisual,
      reactionEnergy: ReactionEnergyVisual,
      probabilityTree: ProbabilityTreeVisual,
      arrayTrace: ArrayTraceVisual,
      truthTable: TruthTableVisual,
    }

    function VisualFenceLayer(props) {
      const { code, streaming, children, t, lang } = props
      const cfg = useConfigSettings()
      const spec = useMemo(() => {
        if (streaming) return null
        const parsed = safeParse(code)
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed) && lang === 'schematic' && !parsed.type) {
          return Object.assign({ type: 'schematic' }, parsed)
        }
        return parsed
      }, [code, streaming, lang])
      if (streaming) return children
      if (!spec || typeof spec !== 'object' || Array.isArray(spec)) {
        return h(ParseErrorCard, { code, t })
      }
      const Comp = VISUAL_COMPONENTS[spec.type]
      if (!Comp) {
        return h(ParseErrorCard, { code, t, message: L(t, 'error.unknownType') + String(spec.type == null ? L(t, 'figure.missing') : spec.type) })
      }
      const allowed = spec.type === 'schematic' ? cfg.renderSchematic : cfg.renderInteractive
      if (!allowed) return children
      return h(VisualBoundary, { t }, h(Comp, { spec, t }))
    }
    function KeyBoxFenceLayer(props) {
      const { code, streaming, children, t } = props
      const cfg = useConfigSettings()
      const raw = useMemo(() => (streaming ? '' : code), [code, streaming])
      if (streaming) return children
      if (!cfg.renderKeybox) return children
      return h(VisualBoundary, { t }, h(KeyBoxView, { raw, t }))
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => {
          const d1 = ctx.locale.register(NS, 'zh', DICTS.zh)
          const d2 = ctx.locale.register(NS, 'en', DICTS.en)
          return () => { d1(); d2() }
        }, 'learning-visuals: locale dictionaries')
        if (typeof ctx.inject === 'function') {
          ctx.inject(['configForms'], (scope) => {
            const forms = (scope && typeof scope.get === 'function' ? scope.get('configForms') : null)
              || (scope && scope.configForms ? scope.configForms : null)
            if (!forms || typeof forms.get !== 'function') return
            const form = forms.get(ROW_ID)
            if (!form) return
            attachConfigForm(form)
            if (typeof scope.effect === 'function') {
              scope.effect(() => () => {
                if (configState.unsubscribe) {
                  try { configState.unsubscribe() } catch (e) { /* ignore */ }
                  configState.unsubscribe = null
                }
                if (configState.form === form) configState.form = null
              }, 'learning-visuals: config form')
            }
          })
        }
        ctx.slots.inject('conversation.chat.markdown.fence', () => ctx.slots.register({
          name: 'conversation.chat.markdown.fence',
          key: 'visual',
          id: 'dsh-learning-visuals/fence/visual',
          order: 5,
          locale: NS,
        }, VisualFenceLayer))
        ctx.slots.inject('conversation.chat.markdown.fence', () => ctx.slots.register({
          name: 'conversation.chat.markdown.fence',
          key: 'keybox',
          id: 'dsh-learning-visuals/fence/keybox',
          order: 5,
          locale: NS,
        }, KeyBoxFenceLayer))
        ctx.slots.inject('conversation.chat.markdown.fence', () => ctx.slots.register({
          name: 'conversation.chat.markdown.fence',
          key: 'schematic',
          id: 'dsh-learning-visuals/fence/schematic',
          order: 5,
          locale: NS,
        }, VisualFenceLayer))
        const SettingsSurface = (props) => h(LearningVisualSettings, Object.assign({}, props, { fallbackForm: configState.form }))
        ctx.slots.inject('plugins.row.config', () => ctx.slots.register({
          name: 'plugins.row.config',
          key: ROW_CONFIG_KEY,
          locale: NS,
        }, SettingsSurface))
        ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register({
          name: 'plugins.bundle.config',
          key: PACKAGE_NAME,
          locale: NS,
        }, SettingsSurface))
      },
    }
  },
})
