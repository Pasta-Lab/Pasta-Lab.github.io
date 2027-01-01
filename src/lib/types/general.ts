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
  credit?: {
    link?: string
    text: string
  }[]
  columns?: {
    heading?: {
      icon?: string
      text?: string
    }[]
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
  line?: string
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
  more?: string
  news?: string
  people?: string
  sections?: {
    body: string
    title: string
  }[]
}

export interface CollaboratorsConfig {
  contact?: string
  line?: string
  sections?: {
    items: { link: string, logo?: { size: number, src: string }, mark?: string, name: string, where?: string }[]
    line?: string
    title: string
  }[]
}

export interface JoinConfig {
  apply: { body: string, title: string }
  faq: { body: string, title: string }
  positions: { body: string, title: string }
}

export interface PublicationsConfig {
  labels?: Record<string, string>
}

export interface DateConfig { locales: string, options: Intl.DateTimeFormatOptions }
