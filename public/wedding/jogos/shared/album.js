// Recortes do álbum: tudo vira HTML (string) posicionado em % da página.
import { rng } from './core.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const poly = (pts) => `polygon(${pts.map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(',')})`;

// Borda rasgada à mão (cada recorte tem a sua, mas sempre a mesma)
export function tornPath(seed, amp = 1.6, n = 16) {
  const r = rng('torn:' + seed);
  const pts = [];
  for (let i = 0; i <= n; i++) pts.push([(i / n) * 100, r() * amp]);
  for (let i = 1; i <= n; i++) pts.push([100 - r() * amp, (i / n) * 100]);
  for (let i = n - 1; i >= 0; i--) pts.push([(i / n) * 100, 100 - r() * amp]);
  for (let i = n - 1; i >= 1; i--) pts.push([r() * amp, (i / n) * 100]);
  return poly(pts);
}

// Tesoura de picotar (zigue-zague)
export function zigzagPath(n = 18, d = 2.4) {
  const pts = [];
  const step = (k) => (k / (2 * n)) * 100;
  for (let k = 0; k <= 2 * n; k++) pts.push([step(k), k % 2 ? d : 0]);
  for (let k = 1; k <= 2 * n; k++) pts.push([k % 2 ? 100 - d : 100, step(k)]);
  for (let k = 2 * n - 1; k >= 0; k--) pts.push([step(k), k % 2 ? 100 - d : 100]);
  for (let k = 2 * n - 1; k >= 1; k--) pts.push([k % 2 ? d : 0, step(k)]);
  return poly(pts);
}

const TAPES = ['rgba(243,182,200,.78)', 'rgba(233,196,106,.72)', 'rgba(138,165,138,.7)', 'rgba(160,190,220,.72)', 'rgba(255,255,255,.7)'];

export function stickStyle({ x, y, w, r = 0, z = 1, d = 0 }) {
  return `left:${x}%;top:${y}%;${w != null ? `width:${w}%;` : ''}--r:${r}deg;z-index:${z};--d:${d}s`;
}

function tapeHtml(tape, seed) {
  if (!tape) return '';
  const r = rng('tape:' + seed);
  const color = TAPES[Math.floor(r() * TAPES.length)];
  const list = tape === 'corners' ? ['tl', 'br'] : [tape];
  return list.map((t) => `<span class="tape ${t}" style="--tape:${color};--tr:${(r() * 10 - 5).toFixed(1)}deg"></span>`).join('');
}

// Foto colada. kind: polaroid | zigzag | torn (borda branca rasgada) | raw (rasgada sem borda) | heart | circle | framed
export function photo({ src, x, y, w, r = 0, kind = 'polaroid', cap = '', tape = null, z = 1, ratio = 1, d = 0, zoom = true }) {
  const seed = `${src}|${x}|${y}`;
  let clip = '';
  if (kind === 'zigzag') clip = zigzagPath(Math.round(w / 2.2));
  else if (kind === 'torn' || kind === 'raw') clip = tornPath(seed, kind === 'raw' ? 1.2 : 2);
  const cls = { torn: 'framed', zigzag: 'framed', raw: '' }[kind] ?? kind;
  const pad = kind === 'raw' ? 'padding:0;' : '';
  const inner = `<span class="shape" style="${pad}${clip ? `clip-path:${clip};` : ''}">
      <span style="display:block;aspect-ratio:1/${ratio}"><img src="${esc(src)}" alt="${esc(cap)}" loading="lazy" draggable="false"></span>
      ${kind === 'polaroid' ? `<span class="cap block">${esc(cap)}</span>` : ''}
    </span>`;
  const body = zoom
    ? `<button class="photo-btn" data-zoom="${esc(src)}" data-cap="${esc(cap)}" aria-label="${esc(cap || 'foto')}">${inner}</button>`
    : inner;
  return `<div class="stick cut ${cls}" style="${stickStyle({ x, y, w, r, z, d })}">${tapeHtml(tape, seed)}${body}</div>`;
}

const LETTER_STYLES = [
  'background:#fff;color:#3b2a30;font-family:"Playfair Display",serif;font-weight:700',
  'background:#c2577a;color:#fff;font-family:Nunito,sans-serif;font-weight:800',
  'background:#1f1a1c;color:#fbf6ec;font-family:"Special Elite",monospace',
  'background:#f3e1a8;color:#7d2f4a;font-family:"Great Vibes",cursive;font-size:calc(var(--fs,7.4cqw)*1.3)',
  'background:#dfe9e0;color:#2f4b3a;font-family:"Playfair Display",serif;font-style:italic;font-weight:700',
  'background:#fff;color:#c2577a;font-family:Caveat,cursive;font-weight:700;font-size:calc(var(--fs,7.4cqw)*1.2)',
  'background:#3f6f8f;color:#fff;font-family:Nunito,sans-serif;font-weight:800',
  'background:repeating-linear-gradient(0deg,#f1efe9 0 2px,#e2dfd6 2px 3px);color:#111;font-family:Georgia,serif;font-weight:700',
  'background:#e9c46a;color:#3b2a30;font-family:"Special Elite",monospace',
];

// Título com letras recortadas de revista
export function ransom(text, { cls = '' } = {}) {
  const r = rng('ransom:' + text);
  let last = -1;
  const words = String(text).split(' ').map((word) => `<span class="w">${[...word].map((ch, i) => {
    let s; do { s = Math.floor(r() * LETTER_STYLES.length); } while (s === last); last = s;
    const rot = (r() * 16 - 8).toFixed(1), dy = (r() * 1.4 - 0.7).toFixed(2);
    return `<span class="ch" style="${LETTER_STYLES[s]};--r:${rot}deg;--y:${dy}cqw;clip-path:${tornPath(text + i, 5, 3)}">${esc(ch)}</span>`;
  }).join('')}</span>`).join('');
  return `<div class="ransom ${cls}">${words}</div>`;
}

export function stick(html, pos, cls = '') {
  return `<div class="stick ${cls}" style="${stickStyle(pos)}">${html}</div>`;
}

export function note(html, pos, color = '') {
  return stick(`<div class="note ${color}" style="clip-path:${tornPath('note' + pos.x + pos.y, 1.2, 6)}">${html}</div>`, pos, 'cut');
}

export function scribble(text, pos, size = 5) {
  return stick(`<div class="scribble" style="font-size:${size}cqw;line-height:1.05">${text}</div>`, pos);
}
