export interface HeadConfig {
  custom?: (params: { dev: boolean, page?: Urara.Page }) => string[]
  me?: string[]
}

export interface HeaderConfig {
  affiliations?: {
    alt: string
    height: number
    link: string
    src: string
    width: number
  }[]
  github?: string
  logo?: {
    height: number
    src: string
    width: number
  }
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
  columns?: {
    heading?: string
    rows: {
      icon?: string
      parts: {
        link?: string
        text: string
      }[]
    }[]
  }[]
  note?: string
  since?: string
  slogan?: string
}

export interface ProfileConfig {
  links?: {
    icon?: string
    link: string
    text: string
  }[]
  logo?: {
    height: number
    src: string
    width: number
  }
}

export interface HomeConfig {
  contact?: {
    body: string
    title: string
  }
  former?: string
  people?: string
  sections?: {
    body: string
    title: string
  }[]
}

export interface DateConfig { locales: string, options: Intl.DateTimeFormatOptions }
