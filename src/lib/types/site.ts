export interface SiteConfig {
  author: {
    name: string
  }
  /** site description. `<meta name="description" content={site.description}>` */
  description?: string
  /** site domain. for example: `example.com` */
  domain: string
  /** site keywords. `<meta name="keywords" content={site.keywords}>` */
  keywords?: string[]
  /** site lang. `<html lang={site.lang}>` */
  lang?: string
  /** site protocol. for example: `https://` */
  protocol: string
  /** site subtitle. */
  subtitle?: string
  /** site title. */
  title: string
}
