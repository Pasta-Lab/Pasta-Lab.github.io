import { publications as config } from '$lib/config/general'
import { publications } from '$lib/server/data'

import type { PageServerLoad } from './$types'

interface Paper {
  authors: string[]
  award?: string
  domain?: string
  domains?: string[]
  links: { href: string, label: string }[]
  title: string
  venue?: string
  year: number
}

const label = (id: string) => config.labels?.[id] ?? id

export const load: PageServerLoad = () => {
  const papers = publications() as Paper[]
  const tags = papers.map(paper => [
    ...new Set([
      ...(paper.domain ?? '').split(',').map(value => value.trim()).filter(Boolean),
      ...(paper.domains ?? []),
    ]),
  ])
  return {
    categories: [...new Set(tags.flat())].sort().map(id => ({ id, label: label(id) })),
    papers: papers.map((paper, index) => ({
      authors: paper.authors.join(', '),
      award: paper.award ?? '',
      links: paper.links,
      tags: tags[index].map(label),
      title: paper.title,
      venue: paper.venue || String(paper.year),
    })),
    tags,
  }
}
