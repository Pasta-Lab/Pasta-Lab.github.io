import news_ from '$data/generated/news.json'
import openings_ from '$data/generated/openings.json'
import people_ from '$data/generated/people.json'
import projects_ from '$data/generated/projects.json'

import { BIB_FILES } from './lab.js'
import { parsePublications } from './publications.js'

const bib = import.meta.glob<string>('/data/publications/*.bib', { eager: true, import: 'default', query: '?raw' })

const read = (path: string): string => {
  const text = bib[path]
  if (text === undefined)
    throw new Error(`missing data file: ${path}`)
  return text
}

export const news = () => [...news_].sort((a, b) => b.date.localeCompare(a.date))
export const openings = () => openings_
export const people = () => people_
export const projects = () => projects_
export const publications = () => parsePublications(BIB_FILES.map(read))
