import { blockMd, inlineMd } from './md.js'

export interface Field {
  html?: string
  key: string
  text?: string
}

const show = (value: unknown): string =>
  Array.isArray(value)
    ? value.map(show).join(', ')
    : value && typeof value === 'object'
      ? Object.entries(value).map(([key, inner]) => `${key}: ${show(inner)}`).join(', ')
      : String(value ?? '')

export const blocks = (items: object[], md: Record<string, 'block' | 'inline'> = {}): Field[][] =>
  items.map(item =>
    Object.entries(item).map(([key, value]): Field =>
      md[key]
        ? { html: (md[key] === 'block' ? blockMd : inlineMd)(String(value ?? '')) as string, key }
        : { key, text: show(value) }))
