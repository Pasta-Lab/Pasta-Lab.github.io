import { news } from '$lib/server/data'
import { inlineMd } from '$lib/server/data/md.js'

import type { PageServerLoad } from './$types'

export const load: PageServerLoad = () => ({
  items: (news() as { date: string, pinned?: boolean, text: string }[])
    .toSorted((a, b) => b.date.localeCompare(a.date))
    .map(item => ({ date: item.date, html: inlineMd(item.text) as string, pinned: Boolean(item.pinned) })),
})
