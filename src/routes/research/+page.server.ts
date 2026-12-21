import { projects } from '$lib/server/data'
import { blocks } from '$lib/server/data/blocks'

import type { PageServerLoad } from './$types'

export const load: PageServerLoad = () => ({ blocks: blocks(projects(), { description: 'block', tagline: 'inline' }) })
