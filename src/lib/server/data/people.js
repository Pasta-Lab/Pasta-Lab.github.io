// @ts-nocheck
export function parsePeople(source) {
  const faculty = []
  const students = []

  const facultyBlocks = source.split(/^###\s+/m).slice(1)
  facultyBlocks.forEach((block) => {
    const newline = block.indexOf('\n')
    const name = block.slice(0, newline).trim()
    const meta = {}
    block.slice(newline + 1).split('\n').forEach((line) => {
      const trimmed = line.trim()
      if (!trimmed || trimmed.startsWith('#') || trimmed.startsWith('-'))
        return
      const at = trimmed.indexOf(':')
      if (at === -1)
        return
      const key = trimmed.slice(0, at).trim().toLowerCase()
      const value = trimmed.slice(at + 1).trim()
      if (key && value)
        meta[key] = value
    })
    if (name && meta.photo)
      faculty.push({ name, ...meta })
  })

  const section = title =>
    (source.split(new RegExp(`^##\\s+${title}\\s*$`, 'm'))[1] || '').split(/^##\s+/m)[0]
  const members = (text) => {
    const list = []
    text.split('\n').forEach((line) => {
      const match = line.trim().match(/^-\s+(.+)$/)
      if (!match)
        return
      const parts = match[1].split('|').map(part => part.trim())
      list.push({
        affiliation: parts[1] || '',
        name: parts[0] || '',
        note: parts[2] || '',
        photo: parts[3] || '',
      })
    })
    return list
  }

  students.push(...members(section('Students')))
  const former = members(section('Former Members'))

  return { faculty, former, students }
}
