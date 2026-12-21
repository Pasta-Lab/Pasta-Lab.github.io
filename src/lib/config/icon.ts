import type { Icon } from '$lib/types/icon'

export const favicon: Icon = {
  sizes: '32x32',
  src: '/assets/brand/favicon-32.png',
  type: 'image/png',
}

export const any: { [key: number]: Icon } = {
  180: {
    sizes: '180x180',
    src: '/assets/brand/favicon-180.png',
    type: 'image/png',
  },
}

export const social: Icon = {
  src: '/assets/brand/social-card.png',
  type: 'image/png',
}
