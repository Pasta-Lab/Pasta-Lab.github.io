import type { PageServerLoad } from './$types'

import { projects } from '$lib/server/data'

export const load: PageServerLoad = () => ({ projects: projects() })
