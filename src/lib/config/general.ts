import type { DateConfig, FooterConfig, HeadConfig, HeaderConfig } from '$lib/types/general'

import { site } from '$lib/config/site'

export const head: HeadConfig = {}

export const header: HeaderConfig = {
  github: 'https://github.com/Pasta-Lab',
  logo: {
    height: 26,
    src: '/assets/brand/mark-128.webp',
    width: 38,
  },
  nav: [
    {
      link: '/research/',
      text: 'Research',
    },
    {
      link: '/publications/',
      text: 'Publications',
    },
    {
      link: '/people/',
      text: 'People',
    },
    {
      link: '/news/',
      text: 'News',
    },
    {
      link: '/collaborators/',
      text: 'Collaborators',
    },
    {
      link: '/join/',
      text: 'Join Us',
    },
  ],
}

export const footer: FooterConfig = {
  columns: [
    {
      heading: 'Built with',
      rows: [
        {
          parts: [
            { link: 'https://svelte.dev', text: 'Svelte' },
            { text: ', ' },
            { link: 'https://tailwindcss.com', text: 'Tailwind CSS' },
            { text: ', and ' },
            { link: 'https://daisyui.com', text: 'daisyUI' },
          ],
        },
      ],
    },
    {
      heading: 'Elsewhere',
      rows: [
        {
          icon: 'github',
          parts: [{ link: 'https://github.com/Pasta-Lab', text: 'Pasta-Lab' }],
        },
        {
          parts: [{ link: 'https://daplab.cs.columbia.edu/', text: 'DAP Lab' }],
        },
        {
          parts: [{ link: 'https://tupl.cs.tufts.edu/', text: 'TuPL' }],
        },
      ],
    },
  ],
  logo: {
    height: 26,
    src: '/assets/brand/mark-128.webp',
    width: 38,
  },
  note: 'Columbia University, Tufts University, and UCLA.',
  slogan: site.subtitle,
}

export const date: DateConfig = {
  locales: 'en-US',
  options: {
    day: 'numeric',
    month: 'short',
    weekday: 'long',
    year: 'numeric',
  },
}
