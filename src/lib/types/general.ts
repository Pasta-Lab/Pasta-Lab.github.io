export interface HeadConfig {
  custom?: (params: { dev: boolean, page?: Urara.Page }) => string[]
  me?: string[]
}

export interface HeaderConfig {
  nav?: {
    children?: {
      link: string
      text: string
    }[]
    link?: string
    text: string
  }[]
}

export interface FooterConfig {
  html?: string
  nav?: {
    link: string
    text: string
  }[]
  since?: string
}

export interface DateConfig { locales: string, options: Intl.DateTimeFormatOptions }
