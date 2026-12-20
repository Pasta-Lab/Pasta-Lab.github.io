import adapterStatic from '@sveltejs/adapter-static'
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte'

/** @type {import("@sveltejs/kit").Config} */
export default {
  kit: {
    alias: {
      $data: 'data',
    },
    adapter: adapterStatic({
      assets: 'build',
      fallback: '404.html',
      pages: 'build',
    }),
    prerender: {
      handleMissingId: 'warn',
    },
  },
  preprocess: [vitePreprocess()],
}
