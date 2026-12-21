#!/usr/bin/env node
/* Validates everything under data/ using the site's own parsers, so the
   checker and the website can never disagree about what a file means.

   Run with `npm run check`. CI runs it on every push and pull request. */

import { existsSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import { parseBibtex } from '../src/lib/server/data/bibtex.js'
import { DOMAIN_IDS, domainsOf, venueDomains } from '../src/lib/server/data/domains.js'
import { BIB_FILES, PIS, STYLES } from '../src/lib/server/data/lab.js'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const read = p => readFileSync(join(ROOT, p), 'utf8')
const asset = p => existsSync(join(ROOT, p))

const problems = []
const notes = []
const fail = (file, message) => problems.push(`${file}: ${message}`)

/* --- Publications --------------------------------------------------------- */

const keys = new Map()
let paperCount = 0

for (const path of BIB_FILES) {
  let entries
  try {
    entries = parseBibtex(read(path))
  }
  catch (error) {
    fail(path, `could not be parsed (${error.message})`)
    continue
  }

  if (!entries.length)
    fail(path, 'contains no entries')

  for (const entry of entries) {
    const at = `${path} [${entry.key}]`
    paperCount += 1

    if (!entry.key)
      fail(path, 'an entry has no citation key')
    if (keys.has(entry.key)) {
      fail(at, `duplicate citation key, also in ${keys.get(entry.key)}`)
    }
    else {
      keys.set(entry.key, path)
    }

    if (!entry.title)
      fail(at, 'missing title')
    if (!entry.authors.length)
      fail(at, 'missing author')
    if (!entry.year)
      fail(at, 'missing or unparsable year')
    if (!entry.venue)
      fail(at, 'missing venue')

    if (entry.year && (entry.year < 1990 || entry.year > 2100)) {
      fail(at, `year ${entry.year} looks wrong`)
    }

    const explicit = (entry.domain || '')
      .split(/[,\s]+/)
      .map(d => d.trim().toLowerCase())
      .filter(Boolean)
    const unknown = explicit.filter(d => !DOMAIN_IDS.includes(d))
    if (unknown.length) {
      fail(at, `unknown domain ${unknown.join(', ')}, expected one of ${DOMAIN_IDS.join(', ')}`)
    }

    const domains = domainsOf(entry)
    if (!domains.length) {
      fail(
        at,
        `no research domain. Venue "${entry.venue}" is not in the table in `
        + 'src/lib/server/data/domains.js, so add it there or set domain = {…} on this entry',
      )
    }

    for (const link of entry.links) {
      if (!/^https?:\/\//i.test(link.href)) {
        fail(at, `link "${link.label}" is not an absolute http(s) URL: ${link.href}`)
      }
    }

    if (!entry.links.length)
      notes.push(`${at} has no links`)
    if (!explicit.length && entry.venue) {
      const fromVenue = venueDomains(entry.venue)
      if (fromVenue.length)
        notes.push(`${at} takes domain ${fromVenue.join('+')} from its venue`)
    }
  }
}

function readJson(path) {
  try {
    return JSON.parse(read(path))
  }
  catch (error) {
    fail(path, `is not valid JSON (${error.message})`)
    return null
  }
}

const isUrl = value => typeof value === 'string' && /^https?:\/\//i.test(value)

function checkFields(at, object, spec) {
  if (!object || typeof object !== 'object' || Array.isArray(object)) {
    fail(at, 'is not an object')
    return
  }
  for (const key of Object.keys(object)) {
    if (!(key in spec))
      fail(at, `unknown field "${key}", expected one of ${Object.keys(spec).join(', ')}`)
  }
  for (const [key, [type, required]] of Object.entries(spec)) {
    const value = object[key]
    if (value === undefined || value === '') {
      if (required)
        fail(at, `missing ${key}`)
      continue
    }
    const ok = {
      'array': () => Array.isArray(value),
      'boolean': () => typeof value === 'boolean',
      'links': () => Array.isArray(value) && value.every(l => l && typeof l.label === 'string' && isUrl(l.href)),
      'number': () => typeof value === 'number',
      'string': () => typeof value === 'string',
      'string[]': () => Array.isArray(value) && value.every(v => typeof v === 'string'),
      'url': () => isUrl(value),
    }[type]()
    if (!ok) {
      const expected = { links: 'a list of { "label", "href" } with absolute URLs', url: 'an absolute http(s) URL' }[type] || type
      fail(at, `${key} should be ${expected}`)
    }
  }
}

function checkInlineLinks(at, text) {
  if (typeof text !== 'string')
    return
  for (const link of text.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
    if (!isUrl(link[1]))
      fail(at, `link is not an absolute http(s) URL: ${link[1]}`)
  }
}

function checkList(path, value) {
  if (!Array.isArray(value)) {
    if (value !== null)
      fail(path, 'should be a JSON array')
    return []
  }
  if (!value.length)
    fail(path, 'is empty')
  return value
}

/* --- News ----------------------------------------------------------------- */

const news = checkList('data/news.md', readJson('data/generated/news.json'))
news.forEach((item, i) => {
  const at = `data/news.md [${item?.date ?? i}]`
  checkFields(at, item, { date: ['string', true], pinned: ['boolean', false], text: ['string', true] })
  const m = typeof item?.date === 'string' && item.date.match(/^(\d{4})-(\d{2})(?:-(\d{2}))?$/)
  if (item?.date && !m)
    fail(at, `date "${item.date}" should be YYYY-MM-DD or YYYY-MM`)
  if (m && (Number(m[2]) < 1 || Number(m[2]) > 12))
    fail(at, `month ${m[2]} is out of range`)
  if (m && m[3] && (Number(m[3]) < 1 || Number(m[3]) > 31))
    fail(at, `day ${m[3]} is out of range`)
  checkInlineLinks(at, item?.text)
})

/* --- Projects ------------------------------------------------------------- */

const projects = checkList('data/projects.md', readJson('data/generated/projects.json'))
projects.forEach((project, i) => {
  const at = `data/projects.md [${project?.title ?? i}]`
  checkFields(at, project, {
    description: ['string', true],
    links: ['links', false],
    partners: ['string[]', false],
    people: ['string[]', false],
    status: ['string', false],
    tagline: ['string', true],
    tags: ['string[]', false],
    title: ['string', true],
    year: ['number', false],
  })
  checkInlineLinks(at, project?.description)
})

/* --- People --------------------------------------------------------------- */

const peopleData = readJson('data/generated/people.json')
if (peopleData)
  checkFields('data/people.md', peopleData, { faculty: ['array', true], former: ['array', false], students: ['array', true] })
const faculty = checkList('data/people.md faculty', peopleData?.faculty)
const students = checkList('data/people.md students', peopleData?.students)

if (faculty.length !== PIS.length) {
  fail(
    'data/people.md',
    `${faculty.length} faculty but src/lib/server/data/lab.js lists ${PIS.length}, keep the two in step`,
  )
}

for (const person of faculty) {
  const at = `data/people.md [${person?.name}]`
  checkFields(at, person, {
    affiliation: ['string', true],
    avatar: ['string', false],
    department: ['string', false],
    github: ['url', false],
    interests: ['string', false],
    name: ['string', true],
    photo: ['string', true],
    role: ['string', true],
    scholar: ['url', false],
    website: ['url', true],
  })
  if (typeof person?.avatar === 'string' && !asset(`static/assets/people/${person.avatar}`)) {
    fail(at, `avatar not found: static/assets/people/${person.avatar}`)
  }
  if (typeof person?.photo !== 'string')
    continue
  for (const style of STYLES) {
    const path = `static/assets/people/${person.photo}-${style.id}.webp`
    if (!asset(path))
      fail(at, `portrait not found: ${path}`)
  }
}

const former = Array.isArray(peopleData?.former) ? peopleData.former : []
for (const student of [...students, ...former]) {
  const at = `data/people.md [${student?.name}]`
  checkFields(at, student, {
    affiliation: ['string', true],
    name: ['string', true],
    note: ['string', false],
    photo: ['string', false],
    website: ['url', false],
  })
  checkInlineLinks(at, student?.note)
  if (typeof student?.photo === 'string' && !asset(`static/assets/people/${student.photo}`)) {
    fail(at, `photo not found: static/assets/people/${student.photo}`)
  }
}

/* --- Openings ------------------------------------------------------------- */

const openings = checkList('data/openings.md', readJson('data/generated/openings.json'))
openings.forEach((opening, i) => {
  const at = `data/openings.md [${opening?.role ?? i}]`
  checkFields(at, opening, { affiliation: ['string', true], description: ['string', true], role: ['string', true] })
  checkInlineLinks(at, opening?.description)
})

/* --- Report --------------------------------------------------------------- */

console.log(
  `Checked ${paperCount} papers, ${news.length} news items, ${projects.length} projects, `
  + `${faculty.length} faculty, ${students.length} students, ${openings.length} openings.`,
)

if (process.env.VERBOSE && notes.length) {
  console.log('\nNotes:')
  for (const note of notes) console.log(`  ${note}`)
}

if (problems.length) {
  console.error(`\n${problems.length} problem${problems.length === 1 ? '' : 's'} found:\n`)
  for (const problem of problems) console.error(`  ${problem}`)
  console.error('')
  process.exit(1)
}

console.log('All data files are valid.')
