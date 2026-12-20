import type { PageServerLoad } from './$types'

import { openings } from '$lib/server/data'

export const load: PageServerLoad = () => ({ openings: openings() })
