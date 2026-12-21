// @ts-nocheck
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import process from 'node:process';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { mathErrors } from '../src/lib/server/data/md.js';
import { parseNews } from '../src/lib/server/data/news.js';
import { parseOpenings } from '../src/lib/server/data/openings.js';
import { parsePeople } from '../src/lib/server/data/people.js';
import { parseProjects } from '../src/lib/server/data/projects.js';

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const SOURCES = ['news', 'people', 'projects', 'openings'].map((name) => `data/${name}.md`);
export const OUT_DIR = 'data/generated';

const LINK = /^\[([^\]]+)\]\(([^)\s]+)\)$/;
const NEWS_ITEM = /^-\s*(\*\s*)?`(\d{4}-\d{2}(?:-\d{2})?)`\s*(.+)$/;

const bullets = (text) => text.split('\n').filter((line) => line.startsWith('- '));

function news(source, fail) {
  const items = [];
  for (const line of bullets(source)) {
    const m = line.trim().match(NEWS_ITEM);
    if (!m) {
      fail(`bullet has no \`YYYY-MM-DD\` date: ${line.trim().slice(0, 60)}`);
      continue;
    }
    items.push({ date: m[2], pinned: Boolean(m[1]), text: m[3].trim() });
  }
  if (items.length !== parseNews(source).length) fail('md2json and parseNews disagree on the item count');
  return items;
}

function people(source, fail) {
  const { faculty, students, former } = parsePeople(source);
  const headings = (source.match(/^###\s+(.+)$/gm) || []).length;
  if (headings !== faculty.length) {
    fail(`${headings} "###" faculty headings but only ${faculty.length} parsed, check that each has a photo`);
  }
  const member = (s) => {
    const m = s.name.match(LINK);
    return {
      name: m ? m[1] : s.name,
      ...(m ? { website: m[2] } : {}),
      affiliation: s.affiliation,
      ...(s.note ? { note: s.note } : {}),
      ...(s.photo ? { photo: s.photo } : {}),
    };
  };
  return {
    faculty,
    students: students.map(member),
    former: former.map(member),
  };
}

function projects(source, fail) {
  const parsed = parseProjects(source);
  const headings = (source.match(/^##\s+(.+)$/gm) || []).length;
  if (headings !== parsed.length) {
    fail(`${headings} "##" headings but only ${parsed.length} parsed, check that each has a tagline`);
  }
  return parsed.map((p) => ({
    title: p.title,
    tagline: p.tagline,
    ...(p.status ? { status: p.status } : {}),
    ...(p.year ? { year: Number(p.year) || p.year } : {}),
    tags: p.tags,
    links: p.links,
    people: p.people,
    partners: p.partners,
    description: p.body,
  }));
}

function openings(source, fail) {
  const section = source.split(/^##\s+Openings\s*$/m)[1] || '';
  const parsed = parseOpenings(source);
  const count = bullets(section).length;
  if (count !== parsed.length) {
    fail(`${count} bullets but only ${parsed.length} parsed, check that each has "Role | Affiliation | Description"`);
  }
  return parsed.map((o) => ({ role: o.role, affiliation: o.where, description: o.about }));
}

const CONVERTERS = { news, people, projects, openings };

const TEXT_FIELDS = {
  news: (v) => v.map((n) => [n.date, n.text]),
  people: (v) => [...v.students, ...v.former].map((s) => [s.name, s.note]),
  projects: (v) => v.flatMap((p) => [[p.title, p.tagline], [p.title, p.description]]),
  openings: (v) => v.map((o) => [o.role, o.description]),
};

export function convert(root = ROOT) {
  const outputs = {};
  const problems = [];
  for (const [name, fn] of Object.entries(CONVERTERS)) {
    const path = `data/${name}.md`;
    let source;
    try {
      source = readFileSync(join(root, path), 'utf8');
    } catch (error) {
      problems.push(`${path}: could not be read (${error.message})`);
      continue;
    }
    const fail = (message) => problems.push(`${path}: ${message}`);
    const value = fn(source, fail);
    for (const [where, text] of TEXT_FIELDS[name](value)) {
      for (const { message } of mathErrors(text ?? '')) fail(`[${where}] ${message}`);
    }
    outputs[`${OUT_DIR}/${name}.json`] = value;
  }
  return { outputs, problems };
}

export function write(outputs, root = ROOT) {
  mkdirSync(join(root, OUT_DIR), { recursive: true });
  for (const [path, value] of Object.entries(outputs)) {
    writeFileSync(join(root, path), `${JSON.stringify(value, null, 2)}\n`);
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { outputs, problems } = convert();
  write(outputs);
  if (problems.length) {
    console.error(`\n${problems.length} problem${problems.length === 1 ? '' : 's'} in data/:\n`);
    for (const problem of problems) console.error(`  ${problem}`);
    console.error('');
    process.exit(1);
  }
  console.log(`Wrote ${Object.keys(outputs).join(', ')}`);
}
