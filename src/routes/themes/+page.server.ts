import themes from 'daisyui/src/theming/themes'

import type { PageServerLoad } from './$types'

const keys = ['primary', 'secondary', 'accent', 'info', 'success', 'warning', 'error']

export const load: PageServerLoad = () => ({
  themes: Object.entries(themes as Record<string, Record<string, string>>)
    .map(([name, theme]) => ({ colors: keys.filter(key => theme[key]).map(key => ({ key, value: theme[key] })), name, scheme: theme['color-scheme'] })),
})
