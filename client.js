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
        'schematic.title': '物理示意图',
        'table.title': '对比表格',
        'disk.title': '带电圆盘轴线上 P 点的电场',
        'disk.r': '圆环半径 r/R',
        'disk.z': 'P 点高度 z/R',
        'disk.distance': 'OP/R',
        'disk.caption': '将圆盘分割成无数个半径为 r、厚度为 dr 的同心圆环。',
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
        'settings.renderInteractive.desc': 'normal、critical、interval、plot、incline、gaussCylinder、unitCircle、triangle、chargedDisk、compareTable。',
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
        'settings.summary': 'v1.3.0 · 例图 / 表格 / 示意图 / 重点方框 · 可在插件页配置',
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
        'schematic.title': 'Physics schematic',
        'table.title': 'Comparison table',
        'disk.title': 'Electric field on the axis of a charged disk',
        'disk.r': 'Ring radius r/R',
        'disk.z': 'Height z/R',
        'disk.distance': 'OP/R',
        'disk.caption': 'Split the disk into concentric rings of radius r and thickness dr.',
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
        'settings.renderInteractive.desc': 'normal, critical, interval, plot, incline, gaussCylinder, unitCircle, triangle, chargedDisk, compareTable.',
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
        'settings.summary': 'v1.3.0 · figures, tables, schematics & keyboxes',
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

    const PLUGIN_VERSION = '1.3.0'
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
    /* 12. Key boxes                                                       */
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
      schematic: SchematicVisual,
      chargedDisk: ChargedDiskVisual,
      compareTable: CompareTableVisual,
      table: CompareTableVisual,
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
