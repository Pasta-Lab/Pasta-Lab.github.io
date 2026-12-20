import type { PageServerLoad } from './$types'

import { people } from '$lib/server/data'

export const load: PageServerLoad = () => ({ people: people() })
