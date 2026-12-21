import { home } from '$lib/config/general'
import { news, people } from '$lib/server/data'
import { photoPath, STYLES } from '$lib/server/data/lab.js'
import { blockMd, inlineMd } from '$lib/server/data/md.js'

import type { PageServerLoad } from './$types'

interface Member {
  affiliation?: string
  avatar?: string
  github?: string
  name: string
  photo?: string
  role?: string
  scholar?: string
  website?: string
}

const links = (member: Member) =>
  [
    member.website ? { icon: 'lucide:globe', label: 'Website', link: member.website } : null,
    member.scholar ? { icon: 'lucide:graduation-cap', label: 'Google Scholar', link: member.scholar } : null,
    member.github ? { icon: 'lucide:github', label: 'GitHub', link: member.github } : null,
  ].filter(link => link !== null)

const card = (member: Member, photo: string) => ({
  links: links(member),
  name: member.name,
  photo,
  title: member.role ?? member.affiliation ?? '',
})

const pictured = (members: Member[]) =>
  members.filter(member => member.photo).map(member => card(member, `/assets/people/${member.photo}`))

export const load: PageServerLoad = () => {
  const { faculty, former, students } = people() as { faculty: Member[], former: Member[], students: Member[] }
  return {
    contact: home.contact?.body.trim() ? { html: blockMd(home.contact.body) as string, title: home.contact.title } : null,
    former: pictured(former),
    news: (news() as { date: string, text: string }[]).map(item => ({ date: item.date, html: inlineMd(item.text) as string })),
    people: [
      ...faculty
        .filter(member => member.avatar || member.photo)
        .map(member => card(member, member.avatar ? `/assets/people/${member.avatar}` : photoPath(member.photo, STYLES[0].id))),
      ...pictured(students),
    ],
    sections: (home.sections ?? [])
      .filter(section => section.body.trim())
      .map(section => ({ html: blockMd(section.body) as string, title: section.title })),
  }
}
