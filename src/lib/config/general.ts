import type { DateConfig, FooterConfig, HeadConfig, HeaderConfig } from '$lib/types/general'

export const head: HeadConfig = {}

export const header: HeaderConfig = {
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

export const footer: FooterConfig = {}

export const date: DateConfig = {
  locales: 'en-US',
  options: {
    day: 'numeric',
    month: 'short',
    weekday: 'long',
    year: 'numeric',
  },
}
