import { projects } from '$lib/server/data'
import { blockMd, inlineMd } from '$lib/server/data/md.js'

import type { PageServerLoad } from './$types'

interface Project {
  description?: string
  links?: { href: string, label: string }[]
  partners?: string[]
  people?: string[]
  tagline: string
  tags?: string[]
  title: string
  year?: number
}

export const load: PageServerLoad = () => ({
  projects: (projects() as Project[])
    .toSorted((a, b) => (b.year ?? 0) - (a.year ?? 0))
    .map(project => ({
      authors: (project.people ?? []).join(', '),
      description: blockMd(project.description ?? '') as string,
      links: project.links ?? [],
      partners: (project.partners ?? []).join(', '),
      tagline: inlineMd(project.tagline) as string,
      tags: project.tags ?? [],
      title: project.title,
      year: project.year ? String(project.year) : '',
    })),
})
