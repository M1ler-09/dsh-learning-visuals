/** Shared configuration defaults and prompt assembly for dsh-learning-visuals. */

export const DEFAULT_CONFIG = Object.freeze({
  promptEnabled: true,
  renderInteractive: true,
  renderSchematic: true,
  renderKeybox: true,
  maxVisuals: 2,
  maxKeyboxes: 4,
  preferSchematic: true,
  autoCheckUpdates: true,
})

/** Read a plain value or a schemastery Volatile box (`.get()`). */
export function readVolatile(value, fallback) {
  if (value && typeof value === 'object' && typeof value.get === 'function') {
    try {
      const current = value.get()
      return current === undefined || current === null ? fallback : current
    } catch {
      return fallback
    }
  }
  return value === undefined || value === null ? fallback : value
}

function boolOf(value, fallback) {
  const current = readVolatile(value, fallback)
  return typeof current === 'boolean' ? current : fallback
}

function intOf(value, fallback, min, max) {
  const n = Number(readVolatile(value, fallback))
  if (!Number.isFinite(n)) return fallback
  return Math.min(max, Math.max(min, Math.round(n)))
}

/** Normalize raw / volatile config into plain values used by Host and prompt builder. */
export function normalizeConfig(raw = {}) {
  const input = raw && typeof raw === 'object' ? raw : {}
  return {
    promptEnabled: boolOf(input.promptEnabled, DEFAULT_CONFIG.promptEnabled),
    renderInteractive: boolOf(input.renderInteractive, DEFAULT_CONFIG.renderInteractive),
    renderSchematic: boolOf(input.renderSchematic, DEFAULT_CONFIG.renderSchematic),
    renderKeybox: boolOf(input.renderKeybox, DEFAULT_CONFIG.renderKeybox),
    maxVisuals: intOf(input.maxVisuals, DEFAULT_CONFIG.maxVisuals, 1, 4),
    maxKeyboxes: intOf(input.maxKeyboxes, DEFAULT_CONFIG.maxKeyboxes, 1, 6),
    preferSchematic: boolOf(input.preferSchematic, DEFAULT_CONFIG.preferSchematic),
    autoCheckUpdates: boolOf(input.autoCheckUpdates, DEFAULT_CONFIG.autoCheckUpdates),
  }
}

/** Build the system prompt section from the base prompt and current live config. */
export function buildPrompt(base, rawConfig) {
  const cfg = normalizeConfig(rawConfig)
  if (!cfg.promptEnabled) return ''
  let text = String(base)
  text = text.replace(
    '同一回答中 `visual`（含 `schematic`）最多 2 个、`keybox` 最多 4 个',
    `同一回答中 \`visual\`（含 \`schematic\`）最多 ${cfg.maxVisuals} 个、\`keybox\` 最多 ${cfg.maxKeyboxes} 个`,
  )
  if (!cfg.preferSchematic) {
    text = text.replace(
      '物理/数学题需要图形辅助时，**示意图（schematic）优先于其他图**。',
      '物理/数学题需要图形辅助时，可以选择互动例图或示意图。',
    )
    text = text.replace(
      '若题目需要图形辅助理解（高斯面、积分微元、受力、电路、光路等），优先画一张 `schematic`，哪怕因此省略其他交互图。',
      '若题目需要图形辅助理解（高斯面、积分微元、受力、电路、光路等），也可以画一张 `schematic`。',
    )
  }
  const disabled = []
  if (!cfg.renderInteractive) disabled.push('互动例图与对比表格')
  if (!cfg.renderSchematic) disabled.push('静态示意图（schematic）')
  if (!cfg.renderKeybox) disabled.push('重点方框（keybox）')
  if (disabled.length) {
    const heading = '## 学习讲解增强：图解学习（互动例图、示意图与重点方框）'
    text = text.replace(
      heading,
      `${heading}\n\n> 用户已在插件设置中关闭以下输出：${disabled.join('、')}。请不要输出对应类型的代码块。`,
    )
  }
  return text
}
