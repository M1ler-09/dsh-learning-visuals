import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'
import path from 'node:path'
import os from 'node:os'
import { PROMPT } from './prompt.js'
import { buildPrompt, DEFAULT_CONFIG } from './config.js'

/**
 * Resolve `@deepseek-ai/schemastery` in both normal profile installs and local
 * `link:` installs (where the plugin directory may live outside the profile).
 */
async function loadSchemastery() {
  try {
    const mod = await import('@deepseek-ai/schemastery')
    return mod.default || mod
  } catch { /* fall through to path-based lookup */ }
  const require = createRequire(import.meta.url)
  const profile = process.env.DSH_PROFILE || 'desktop'
  const candidates = [
    process.env.DSH_INSTALL_DIR,
    process.env.DSH_PROFILE_DIR,
    process.env.DSH_HOME && path.join(process.env.DSH_HOME, 'profiles', profile),
    process.env.USERPROFILE && path.join(process.env.USERPROFILE, '.dsh', 'profiles', profile),
    process.resourcesPath && path.join(process.resourcesPath, 'app', 'dsh'),
    path.dirname(process.execPath),
    path.join(os.homedir(), '.dsh', 'profiles', profile),
  ].filter(Boolean)
  for (const base of candidates) {
    try {
      const resolved = require.resolve('@deepseek-ai/schemastery', { paths: [base] })
      const mod = await import(pathToFileURL(resolved).href)
      return mod.default || mod
    } catch { /* try next candidate */ }
  }
  throw new Error('dsh-learning-visuals: cannot locate @deepseek-ai/schemastery; install DSH 0.4+ or run inside a DSH profile')
}

const z = await loadSchemastery()

export const name = 'learning-visuals'
export const inject = ['systemPrompt']

export const Config = z.object({
  promptEnabled: z.boolean()
    .default(DEFAULT_CONFIG.promptEnabled)
    .description('向模型注入图解学习提示词（关闭后不再自动输出 visual / keybox）')
    .volatile(),
  renderInteractive: z.boolean()
    .default(DEFAULT_CONFIG.renderInteractive)
    .description('渲染例图与对比表格（normal / critical / interval / plot / incline / gaussCylinder / unitCircle / triangle / chargedDisk / compareTable / substitution / riemannSum / numberLine / linearTransform / vectorDecompose / circuit / reactionEnergy / probabilityTree / arrayTrace / truthTable）')
    .volatile(),
  renderSchematic: z.boolean()
    .default(DEFAULT_CONFIG.renderSchematic)
    .description('渲染物理/数学静态示意图（schematic）')
    .volatile(),
  renderKeybox: z.boolean()
    .default(DEFAULT_CONFIG.renderKeybox)
    .description('渲染重点公式/步骤方框（keybox）')
    .volatile(),
  maxVisuals: z.number()
    .default(DEFAULT_CONFIG.maxVisuals)
    .min(1)
    .max(4)
    .description('每次回答最多使用多少张 visual（提示词约束）')
    .volatile(),
  maxKeyboxes: z.number()
    .default(DEFAULT_CONFIG.maxKeyboxes)
    .min(1)
    .max(6)
    .description('每次回答最多使用多少个 keybox（提示词约束）')
    .volatile(),
  preferSchematic: z.boolean()
    .default(DEFAULT_CONFIG.preferSchematic)
    .description('物理/数学题需要图形辅助时优先输出示意图')
    .volatile(),
  autoCheckUpdates: z.boolean()
    .default(DEFAULT_CONFIG.autoCheckUpdates)
    .description('打开设置页时自动检查 GitHub 更新')
    .volatile(),
})

export function apply(ctx, config = {}) {
  ctx.effect(
    () => ctx.systemPrompt.section({
      name: 'learning-visuals:style',
      order: 5800,
      text: () => buildPrompt(PROMPT, config),
      interpolate: false,
      retirement: 'The learning-visuals diagram and key-box instructions no longer apply.',
    }),
    'learning-visuals: prompt section',
  )
  if (typeof ctx.inject === 'function') {
    ctx.inject(['settings'], (scope) => {
      if (!scope || !scope.settings || typeof scope.settings.configure !== 'function' || typeof scope.effect !== 'function') return
      scope.effect(
        () => scope.settings.configure({ auto: false }, ctx.fiber),
        'learning-visuals: custom settings page',
      )
    })
  }
}
