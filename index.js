import { PROMPT } from './prompt.js'

export const name = 'learning-visuals'
export const inject = ['systemPrompt']

export function apply(ctx) {
  ctx.effect(
    () => ctx.systemPrompt.section({
      name: 'learning-visuals:style',
      order: 5800,
      text: PROMPT,
      interpolate: false,
      retirement: 'The learning-visuals diagram and key-box instructions no longer apply.',
    }),
    'learning-visuals: prompt section',
  )
}
