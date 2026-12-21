import { publications as config } from '$lib/config/general'
import { publications } from '$lib/server/data'
import { blocks } from '$lib/server/data/blocks'

import type { PageServerLoad } from './$types'

export const load: PageServerLoad = () => {
  const papers = publications() as { domain?: string, domains?: string[] }[]
  const tags = papers.map(paper => [
    ...new Set([
      ...(paper.domain ?? '').split(',').map(value => value.trim()).filter(Boolean),
      ...(paper.domains ?? []),
    ]),
  ])
  return {
    blocks: blocks(papers),
    categories: [...new Set(tags.flat())].sort().map(id => ({ id, label: config.labels?.[id] ?? id })),
    tags,
  }
}
