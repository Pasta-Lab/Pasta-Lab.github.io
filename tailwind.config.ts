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
      { light: { ...themes.bumblebee, ...square, 'accent': 'oklch(59.02% 0.143 56.52)', 'secondary': 'oklch(58.39% 0.126 70.76)' } },
      { dark: { ...themes.forest, ...square } },
    ],
  },
  darkMode: ['selector', '[data-theme="dark"]'],
  plugins: [typography, daisyui],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Barlow', ...defaultTheme.fontFamily.sans],
      },
      maxWidth: {
        site: '70rem',
      },
    },
  },
} satisfies Config
