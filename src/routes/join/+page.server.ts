import { join } from '$lib/config/general'
import { openings } from '$lib/server/data'
import { inlineMd } from '$lib/server/data/md.js'

import type { PageServerLoad } from './$types'

const section = ({ body, title }: { body: string, title: string }) => ({ html: inlineMd(body) as string, title })

export const load: PageServerLoad = () => ({
  apply: section(join.apply),
  faq: section(join.faq),
  openings: (openings() as { affiliation: string, description: string, role: string }[])
    .map(opening => ({ affiliation: opening.affiliation, html: inlineMd(opening.description) as string, role: opening.role })),
  positions: section(join.positions),
})
