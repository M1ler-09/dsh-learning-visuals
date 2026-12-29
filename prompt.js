import { readFileSync } from 'node:fs'

export const PROMPT = readFileSync(new URL('./PROMPT.md', import.meta.url), 'utf8').trim()
