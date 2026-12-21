import type { Config } from 'tailwindcss'

import typography from '@tailwindcss/typography'
import daisyui from 'daisyui'
import themes from 'daisyui/src/theming/themes'
import defaultTheme from 'tailwindcss/defaultTheme'

const square = {
  '--rounded-badge': '0',
  '--rounded-box': '0',
  '--rounded-btn': '0',
  '--tab-radius': '0',
}

export default {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  daisyui: {
    themes: [
      { light: { ...themes.lofi, ...square } },
      { dark: { ...themes.black, ...square } },
    ],
  },
  darkMode: ['selector', '[data-theme="dark"]'],
  plugins: [typography, daisyui],
  theme: {
    extend: {
      maxWidth: {
        site: '70rem',
      },
      fontFamily: {
        sans: ['Barlow', ...defaultTheme.fontFamily.sans],
      },
    },
  },
} satisfies Config
