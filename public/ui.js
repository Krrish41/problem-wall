// Small helpers shared by the pages.
import { api } from './backend.js';

// h('a', { class: 'x', href: '#/' }, 'text', otherNode). Text is never read as HTML.
export function h(tag, props = {}, ...children) {
  const svg = ['svg', 'path', 'circle', 'g', 'rect', 'line', 'text', 'defs', 'marker', 'title'].includes(tag);
  const node = svg
    ? document.createElementNS('http://www.w3.org/2000/svg', tag)
    : document.createElement(tag);
  for (const [name, value] of Object.entries(props)) {
    if (name.startsWith('on')) node.addEventListener(name.slice(2), value);
    else if (value !== false && value !== null && value !== undefined) {
      node.setAttribute(name, value === true ? '' : value);
    }
  }
  node.append(...children.flat(Infinity).filter((c) => c !== null && c !== undefined && c !== false));
  return node;
}

// Where the ticks are kept is up to backend.js: they stay in this browser.
export { api, bring, example, files, firstDay } from './backend.js';

// Where one lesson or problem was opened from, and what was just solved there.
export const from = { hash: '#/', name: 'today', fresh: null };
export const backButton = () => h('a', { class: 'button back', href: from.hash }, `← Back to ${from.name}`);

export const resultWord = { solved: 'Solved', 'gave-up': 'Gave up', 'not-yet': 'Not yet' };

export function trouble(message) {
  const line = document.getElementById('trouble');
  line.textContent = message;
  line.hidden = !message;
}

export function clock(total) {
  const two = (n) => String(n).padStart(2, '0');
  const hours = Math.floor(total / 3600);
  return `${hours ? hours + ':' : ''}${two(Math.floor(total / 60) % 60)}:${two(total % 60)}`;
}

export function duration(minutes) {
  const hours = Math.floor(minutes / 60);
  return [hours ? `${hours} h` : '', minutes % 60 || !hours ? `${minutes % 60} min` : ''].join(' ').trim();
}

// Counts up in place while a timer runs, without asking the server.
export function ticking(node, seconds, running) {
  node.textContent = clock(seconds);
  if (!running) return node;
  const since = Date.now() - seconds * 1000;
  const timer = setInterval(() => {
    if (!node.isConnected) return clearInterval(timer);
    node.textContent = clock(Math.min(3 * 3600, Math.round((Date.now() - since) / 1000)));
  }, 500);
  return node;
}

const words = /(\/\/.*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])')|\b(abstract|boolean|break|case|char|class|continue|default|do|double|else|extends|final|for|if|import|instanceof|int|interface|long|new|null|private|public|record|return|static|switch|this|throw|true|false|var|void|while)\b|\b(\d+)\b/g;

// The source cut into [text, colour] pieces.
function pieces(source) {
  const out = [];
  let end = 0;
  for (const match of source.matchAll(words)) {
    const kind = match[1] ? 'comment' : match[2] ? 'string' : match[3] ? 'keyword' : 'number';
    out.push([source.slice(end, match.index), null], [match[0], kind]);
    end = match.index + match[0].length;
  }
  out.push([source.slice(end), null]);
  return out;
}

const piece = ([text, kind]) => (kind ? h('span', { class: 'j-' + kind }, text) : text);

export function javaCode(source) {
  return h('pre', { class: 'code', tabindex: 0 }, h('code', {}, pieces(source).map(piece)));
}

// The same code, line by line, with a note beside the lines that have one. A note names
// its line by what the line says.
export function javaNoted(source, notes) {
  const lines = [[]];
  for (const [text, kind] of pieces(source.trimEnd())) {
    text.split('\n').forEach((part, i) => {
      if (i) lines.push([]);
      if (part) lines.at(-1).push(piece([part, kind]));
    });
  }
  const said = source.split('\n').map((line) => line.trim());
  return h('div', { class: 'code noted' }, lines.map((nodes, i) => {
    const found = notes.find((n) => n.at === said[i]);
    return h('div', { class: found ? 'line told' : 'line' },
      h('code', {}, nodes.length ? nodes : ' '),
      found ? h('p', { class: 'note' }, found.note) : null);
  }));
}
