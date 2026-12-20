// @ts-nocheck
import { parseLinkList } from './md.js';
export function parseProjects(source) {
  const blocks = source.split(/^##\s+/m).slice(1);
  return blocks.map((block) => {
    const newline = block.indexOf('\n');
    const title = block.slice(0, newline).trim();
    const rest = block.slice(newline + 1);

    const split = rest.indexOf('\n---');
    const head = split === -1 ? rest : rest.slice(0, split);
    const body = split === -1 ? '' : rest.slice(split + 4);

    const meta = {};
    head.split('\n').forEach((line) => {
      const at = line.indexOf(':');
      if (at === -1) return;
      const key = line.slice(0, at).trim().toLowerCase();
      const value = line.slice(at + 1).trim();
      if (key && value) meta[key] = value;
    });

    const list = (key) =>
      (meta[key] || '').split(',').map((part) => part.trim()).filter(Boolean);

    return {
      title,
      tagline: meta.tagline || '',
      status: meta.status || '',
      year: meta.year || '',
      tags: list('tags'),
      people: list('people'),
      partners: list('partners'),
      links: parseLinkList(meta.links || ''),
      body: body.trim(),
    };
  }).filter((project) => project.title && project.tagline);
}
