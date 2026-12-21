// @ts-nocheck
import { getIconData } from '@iconify/utils';
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import process from 'node:process';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const SETS = ['heroicons', 'lucide'];
export const OUT = 'data/generated/icons.json';

const require = createRequire(import.meta.url);
const NAME = new RegExp(`['"](${SETS.join('|')}):([a-z0-9-]+)['"]`, 'g');

const files = (dir) =>
  readdirSync(join(ROOT, dir), { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return files(path);
    return /\.(svelte|ts|js)$/.test(entry.name) ? [path] : [];
  });

export function collect() {
  const names = new Set();
  for (const file of files('src')) {
    for (const match of readFileSync(join(ROOT, file), 'utf8').matchAll(NAME)) names.add(`${match[1]}:${match[2]}`);
  }
  const icons = {};
  const problems = [];
  for (const name of [...names].sort()) {
    const [prefix, icon] = name.split(':');
    const data = getIconData(require(`@iconify-json/${prefix}/icons.json`), icon);
    if (!data) problems.push(`unknown icon ${name}`);
    else icons[name] = { body: data.body, height: data.height ?? 16, width: data.width ?? 16 };
  }
  return { icons, problems };
}

export function write(icons) {
  const path = join(ROOT, OUT);
  const text = `${JSON.stringify(icons, null, 2)}\n`;
  mkdirSync(dirname(path), { recursive: true });
  let old = '';
  try {
    old = readFileSync(path, 'utf8');
  } catch {}
  if (old !== text) writeFileSync(path, text);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { icons, problems } = collect();
  if (problems.length) {
    for (const problem of problems) console.error(problem);
    process.exit(1);
  }
  write(icons);
  console.log(`Wrote ${OUT} (${Object.keys(icons).length} icons)`);
}
