// @ts-nocheck
import { parseBibtex } from './bibtex.js'
import { domainsOf } from './domains.js'

export function byRecency(a, b) {
  if (b.year !== a.year)
    return b.year - a.year
  if (b.month !== a.month)
    return b.month - a.month
  return a.title.localeCompare(b.title)
}

export function parsePublications(sources) {
  const seen = new Set()
  return sources
    .flatMap(parseBibtex)
    .filter((paper) => {
      if (!paper.title || seen.has(paper.key))
        return false
      seen.add(paper.key)
      return true
    })
    .map(paper => ({ ...paper, domains: domainsOf(paper) }))
    .sort(byRecency)
}
