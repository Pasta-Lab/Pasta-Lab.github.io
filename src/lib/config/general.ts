import type { CollaboratorsConfig, DateConfig, FooterConfig, HeadConfig, HeaderConfig, HomeConfig, ProfileConfig, PublicationsConfig } from '$lib/types/general'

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
      heading: [{ text: 'Built with' }, { icon: 'lucide:heart' }, { text: 'and' }],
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
      heading: [{ text: 'Links' }],
      rows: [
        { icon: links.github.icon, parts: [{ link: links.github.link, text: links.github.text }] },
        { icon: links.dap.icon, parts: [{ link: links.dap.link, text: links.dap.text }] },
        { icon: links.tupl.icon, parts: [{ link: links.tupl.link, text: links.tupl.text }] },
      ],
    },
  ],
  note: 'Columbia University, Tufts University, and UCLA',
  slogan: site.subtitle,
}

export const profile: ProfileConfig = {
  line: 'Trying not to write spaghetti code',
  links: [links.github, links.dap, links.tupl],
  logo,
}

export const home: HomeConfig = {
  contact: {
    body: 'Contact test.',
    title: 'Contact Us',
  },
  former: 'Former Members',
  more: 'more news',
  news: 'News',
  people: 'People',
  sections: [
    {
      body: 'PASTA Lab is a multi institutional lab with 3 PIs from Columbia, Tufts, and UCLA that focuses on the intersection of PL, Security, and AI. In particular, we\'re interested in reasoning about software and systems security in a way that\'s actually practical to use (i.e. not just as research prototypes).\n\n- On the programming languages side, we build tools and foundations that are designed to let us reason about what programs actually do by studying semantics, type systems, program analysis, compilation, and verification.\n- On the security side, we use these foundational ideas and tools to analyze real software, including binaries, firmware, and smart contracts, in order to find vulnerabilities and understand how these systems can be exploited and defended, especially in today\'s AI accelerated world.\n- On the AI side, we build and evaluate models and agents for software engineering and security, and study how they can be used to integrate into our tools and workflows to make them more effective and usable in a practical manner, as well as studying the risks that come up when these systems become more widely deployed and trusted.\n\nMost of our work sits at the intersection of those three! We widely publish to top conferences in all three areas. Please check out our [publications](/publications/) and [projects](/research/) page for more details on our work, and [news](/news/) for the latest updates on our lab.\n\nIf you\'re interested in joining our lab or one of our projects, please check out our [join](/join/) page for more details on how to best contact us!',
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

export const collaborators: CollaboratorsConfig = {
  line: 'Thanks to our collaborators and all those we work with!',
  sections: [
    {
      items: [
        { link: 'https://daplab.cs.columbia.edu/', mark: 'DAP', name: 'DAP Lab', where: 'Columbia University' },
        { link: 'https://tupl.cs.tufts.edu/', mark: 'TuPL', name: 'Tufts PL Group', where: 'Tufts University' },
      ],
      title: 'Academic groups',
    },
    {
      items: [
        { link: 'https://www.perplexity.ai/', logo: { size: 30, src: '/assets/logos/perplexity.svg' }, name: 'Perplexity' },
        { link: 'https://vals.ai/', logo: { size: 24, src: '/assets/logos/vals.svg' }, name: 'Vals AI' },
        { link: 'https://ethereum.foundation/', logo: { size: 34, src: '/assets/logos/ethereum.svg' }, name: 'Ethereum Foundation' },
        { link: 'https://www.amazon.science/', logo: { size: 22, src: '/assets/logos/amazon.svg' }, name: 'Amazon' },
      ],
      title: 'Industry collaborators',
    },
  ],
}

export const publications: PublicationsConfig = {
  labels: {
    ai: 'AI',
    pl: 'Programming Languages',
    se: 'Software Engineering',
    sec: 'Security',
  },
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
