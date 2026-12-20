import type { PageServerLoad } from './$types'

import { publications } from '$lib/server/data'

export const load: PageServerLoad = () => ({ publications: publications() })
