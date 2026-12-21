export interface HeadConfig {
  custom?: (params: { dev: boolean, page?: Urara.Page }) => string[]
  me?: string[]
}

export interface HeaderConfig {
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
      icon?: 'github'
      parts: {
        link?: string
        text: string
      }[]
    }[]
  }[]
  logo?: {
    height: number
    src: string
    width: number
  }
  note?: string
  since?: string
  slogan?: string
}

export interface DateConfig { locales: string, options: Intl.DateTimeFormatOptions }
