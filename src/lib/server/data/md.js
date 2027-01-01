// @ts-nocheck
/* Tiny Markdown subset used by the data files.
   Supports: **bold**, *italic*, `code`, [text](url). Everything else is
   escaped, so the data files can never inject markup into the page. */

import katex from 'katex'

export function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

const SAFE_LINK = /^(https?:\/\/|mailto:|\/|\.\/|#)/i

const MATH = /\$\$([\s\S]+?)\$\$|(?<![\\$])\$(?!\s)((?:\\.|[^$\\])+)(?<!\s)\$(?!\d)/g
const CODE_SPAN = /(`[^`]+`)/

function eachMath(text, fn) {
  return String(text)
    .split(CODE_SPAN)
    .map((part, i) => (i % 2
      ? part
      : part.replace(MATH, (m, display, inline) =>
          display !== undefined ? fn(display.trim(), true) : fn(inline, false))))
    .join('')
}

export function renderMath(tex, display) {
  return katex.renderToString(tex, { displayMode: display, output: 'mathml', throwOnError: true })
}

export function mathErrors(text) {
  const errors = []
  eachMath(text, (tex, display) => {
    try {
      renderMath(tex, display)
    }
    catch (error) {
      errors.push({ message: error.message, tex })
    }
    return ''
  })
  return errors
}

export function inlineMd(text) {
  const math = []
  const stash = html => `\u0000${math.push(html) - 1}\u0000`
  let out = eachMath(text, (tex, display) => stash(renderMath(tex, display)))
  out = escapeHtml(out).replace(/\\\$/g, '$')

  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label, href) => {
    if (!SAFE_LINK.test(href))
      return label
    const external = /^https?:/i.test(href)
    const rel = external ? ' target="_blank" rel="noopener noreferrer"' : ''
    return `<a href="${href}"${rel}>${label}</a>`
  })

  out = out.replace(/`([^`]+)`/g, '<code>$1</code>')
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  out = out.replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>')

  return out.replace(/\0(\d+)\0/g, (m, i) => math[Number(i)])
}

/* Block level: blank-line separated paragraphs, each rendered inline. */
export function blockMd(text) {
  return String(text)
    .trim()
    .split(/\n{2,}/)
    .filter(Boolean)
    .map(para => /^- /.test(para)
      ? `<ul>${para.split(/\n(?=- )/).map(item => `<li>${inlineMd(item.slice(2).replace(/\s*\n\s*/g, ' '))}</li>`).join('')}</ul>`
      : `<p>${inlineMd(para.replace(/\s*\n\s*/g, ' '))}</p>`)
    .join('')
}

/* Pull markdown links out of a one-line list such as
   "[Paper](https://...) [Code](https://...)" */
export function parseLinkList(text) {
  const links = []
  const re = /\[([^\]]+)\]\(([^)\s]+)\)/g
  let m
  while ((m = re.exec(text)) !== null) {
    if (SAFE_LINK.test(m[2]))
      links.push({ href: m[2], label: m[1] })
  }
  return links
}
