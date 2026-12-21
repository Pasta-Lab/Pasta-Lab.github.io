// @ts-nocheck
export function parseOpenings(source) {
  const section = source.split(/^##\s+Openings\s*$/m)[1] || ''
  return section
    .split('\n')
    .map(line => line.trim().match(/^-\s+(.+)$/))
    .filter(Boolean)
    .map((match) => {
      const parts = match[1].split('|').map(p => p.trim())
      return { about: parts[2] || '', role: parts[0] || '', where: parts[1] || '' }
    })
    .filter(opening => opening.role && opening.where)
}
