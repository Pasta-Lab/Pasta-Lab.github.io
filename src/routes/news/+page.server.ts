import type { PageServerLoad } from './$types'

import { news } from '$lib/server/data'

export const load: PageServerLoad = () => ({ news: news() })
