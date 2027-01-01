import type { SiteConfig } from '$lib/types/site'

export const site: SiteConfig = {
  author: {
    name: 'Pasta Lab',
  },
  description: 'Pasta Lab works on programming languages, AI, security, trust, and assurance across Columbia, Tufts, and UCLA.',
  domain: import.meta.env.URARA_SITE_DOMAIN ?? 'pasta-lab.github.io',
  lang: 'en-US',
  protocol: import.meta.env.URARA_SITE_PROTOCOL ?? import.meta.env.DEV ? 'http://' : 'https://',
  subtitle: '_P_rogramming languages, _A_I, _S_ecurity, _T_rust, and _A_ssurance',
  title: 'Pasta Lab',
}
