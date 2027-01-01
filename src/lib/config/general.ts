import type { CollaboratorsConfig, DateConfig, FooterConfig, HeadConfig, HeaderConfig, HomeConfig, JoinConfig, ProfileConfig, PublicationsConfig } from '$lib/types/general'

import { site } from '$lib/config/site'

const links = {
  dap: { icon: 'lucide:globe', link: 'https://daplab.cs.columbia.edu/', text: 'DAP Lab' },
  github: { icon: 'lucide:github', link: 'https://github.com/Pasta-Lab', text: 'Pasta-Lab' },
  tupl: { icon: 'lucide:globe', link: 'https://tupl.cs.tufts.edu/', text: 'TuPL' },
}

const emails = '- Zhuo Zhang (zz@cs.columbia.edu)\n- Guannan Wei (guannan.wei@tufts.edu)\n- Yangruibo (Robin) Ding (yrbding@cs.ucla.edu)'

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
      link: '/projects/',
      text: 'Projects',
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
  credit: [
    { text: 'Inspired by the ' },
    { link: 'https://hexhive.epfl.ch', text: 'hexhive' },
    { text: ' and ' },
    { link: 'https://plum-umd.github.io', text: 'plum' },
    { text: ' sites' },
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
      body: 'PASTA Lab is a multi institutional lab with 3 PIs from Columbia, Tufts, and UCLA that focuses on the intersection of PL, Security, and AI. In particular, we\'re interested in reasoning about software and systems security in a way that\'s actually practical to use (i.e. not just as research prototypes).\n\n- On the programming languages side, we build tools and foundations that are designed to let us reason about what programs actually do by studying semantics, type systems, program analysis, compilation, and verification.\n- On the security side, we use these foundational ideas and tools to analyze real software, including binaries, firmware, and smart contracts, in order to find vulnerabilities and understand how these systems can be exploited and defended, especially in today\'s AI accelerated world.\n- On the AI side, we build and evaluate models and agents for software engineering and security, and study how they can be used to integrate into our tools and workflows to make them more effective and usable in a practical manner, as well as studying the risks that come up when these systems become more widely deployed and trusted.\n\nMost of our work sits at the intersection of those three! We widely publish to top conferences in all three areas. Please check out our [publications](/publications/) and [projects](/projects/) page for more details on our work, and [news](/news/) for the latest updates on our lab.\n\nIf you\'re interested in joining our lab or one of our projects, please check out our [join](/join/) page for more details on how to best contact us!',
      title: 'Our Work',
    },
    {
      body: '',
      title: 'Topics of Study',
    },
    {
      body: '**Where can I find your tools and benchmarks?** At our [Github](https://github.com/Pasta-Lab)!\n\n**How can I join?** Please see our [Join Us](/join/) page! Most often, it will be with the individual PI at a university.\n\n**How does this relate to PastaCTF? Can I compete for a particular team?** Each of our universities has it\'s own CTF scene, and you likely want to [check](https://cucyber.cs.columbia.edu/) [them](https://ctftime.org/team/285168/) [out](https://pbr.acmcyber.com/) at those links!',
      title: 'FAQ',
    },
  ],
}

export const collaborators: CollaboratorsConfig = {
  contact: `If you (group, researcher, or company) are interested in working with us, please email one of the PIs on the main page at these addresses:\n${emails}\n\nIf you are interested in working with us on PastaCTF, please instead contact [here](mailto:jt3709@columbia.edu)`,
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

export const join: JoinConfig = {
  apply: {
    body: 'Thanks for your interest in joining our lab! If you\'re interested, please send your CV and a few sentences on what exactly you want to work on, to whoever is closest to your domain of choice ([Zhuo Zhang](https://zzhang.xyz/), [Guannan Wei](https://continuation.passing.style/), [Robin Ding](https://robin-y-ding-columbia.github.io/)). Thereafter, apply to the graduate program of the school in question, and name the relevant PI on your application. Your email isn\'t an application! So please remember to submit an application.\n\nIf you are internal to the universities, please feel free to contact the relevant advisor in question with your CV and interests, or if you are interested in working with a specific PhD student who is open to mentoring please contact them.',
    title: 'How to Apply',
  },
  faq: {
    body: `**Where do I email?**\n${emails}\n\n**Do you take undergraduate students, master\'s students, or visiting scholars?** Please shoot us an email if you\'re interested!\n\n**Should I email before applying/will I get a reply?** It depends on each professor\'s preferences, but generally please tell us more about yourself.`,
    title: 'FAQ',
  },
  positions: {
    body: '',
    title: 'Positions',
  },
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
