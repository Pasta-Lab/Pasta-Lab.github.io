import type { DateConfig, FooterConfig, HeadConfig, HeaderConfig, HomeConfig, ProfileConfig } from '$lib/types/general'

import { site } from '$lib/config/site'

const links = {
  dap: { icon: 'lucide:globe', link: 'https://daplab.cs.columbia.edu/', text: 'DAP Lab' },
  github: { icon: 'lucide:github', link: 'https://github.com/Pasta-Lab', text: 'Pasta-Lab' },
  tupl: { icon: 'lucide:globe', link: 'https://tupl.cs.tufts.edu/', text: 'TuPL' },
}

const logo = {
  height: 26,
  src: '/assets/brand/mark-128.webp',
  width: 38,
}

export const head: HeadConfig = {}

export const header: HeaderConfig = {
  affiliations: [
    {
      alt: 'Columbia University',
      height: 26,
      link: 'https://www.columbia.edu/',
      src: '/assets/logos/columbia.svg',
      width: 170,
    },
    {
      alt: 'Tufts University',
      height: 26,
      link: 'https://www.tufts.edu/',
      src: '/assets/logos/tufts.svg',
      width: 60,
    },
    {
      alt: 'UCLA',
      height: 26,
      link: 'https://www.ucla.edu/',
      src: '/assets/logos/ucla.svg',
      width: 79,
    },
  ],
  github: links.github.link,
  logo,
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
      heading: 'Links',
      rows: [
        { icon: links.github.icon, parts: [{ link: links.github.link, text: links.github.text }] },
        { icon: links.dap.icon, parts: [{ link: links.dap.link, text: links.dap.text }] },
        { icon: links.tupl.icon, parts: [{ link: links.tupl.link, text: links.tupl.text }] },
      ],
    },
  ],
  note: 'Columbia University, Tufts University, and UCLA.',
  slogan: site.subtitle,
}

export const profile: ProfileConfig = {
  links: [links.github, links.dap, links.tupl],
  logo,
}

export const home: HomeConfig = {
  contact: {
    body: 'Contact test.',
    title: 'Contact Us',
  },
  former: 'Former Members',
  people: 'People',
  sections: [
    {
      body: 'Test **body** with $x^2$.',
      title: 'Our Work',
    },
    {
      body: '',
      title: 'Topics of Study',
    },
    {
      body: '',
      title: 'FAQ',
    },
  ],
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
