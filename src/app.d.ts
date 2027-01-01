/// <reference types="@sveltejs/kit" />

interface ImportMetaEnv extends Readonly<Record<string, string>> {
  readonly URARA_SITE_DOMAIN?: string
  readonly URARA_SITE_PROTOCOL?: 'http://' | 'https://'
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

declare global {
  namespace Urara {
    interface Page { path: string, title?: string }
  }
}

export {}
