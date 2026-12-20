import type { Plugin } from 'vite'

import { sveltekit } from '@sveltejs/kit/vite'
import { relative } from 'node:path'
// @ts-expect-error ts(7016)
import LightningCSS from 'postcss-lightningcss'
import TailwindCSS from 'tailwindcss'
import { defineConfig } from 'vite'

import { convert, ROOT, SOURCES, write } from './scripts/md2json.mjs'
import tailwindConfig from './tailwind.config'

function md2json(): Plugin {
  const run = (log: (msg: string) => void) => {
    const { outputs, problems } = convert()
    write(outputs)
    for (const problem of problems) log(problem)
    return problems as string[]
  }
  let building = false
  return {
    buildStart() {
      const problems = run(msg => this.warn(msg))
      if (problems.length && building)
        this.error(`${problems.length} problem(s) in data/, see above`)
    },
    configResolved(config) {
      building = config.command === 'build'
    },
    configureServer(server) {
      server.watcher.add(SOURCES)
      server.watcher.on('change', (file) => {
        if (SOURCES.includes(relative(ROOT, file)))
          run(msg => server.config.logger.warn(`[md2json] ${msg}`))
      })
    },
    name: 'md2json',
  }
}

export default defineConfig({
  css: {
    postcss: {
      plugins: [TailwindCSS(tailwindConfig), LightningCSS()],
    },
  },
  envPrefix: 'URARA_',
  plugins: [
    md2json(),
    sveltekit(),
  ],
})
