import { collaborators } from '$lib/config/general'
import { inlineMd } from '$lib/server/data/md.js'

import type { PageServerLoad } from './$types'

export const load: PageServerLoad = () => ({ contact: collaborators.contact ? inlineMd(collaborators.contact) as string : '' })
