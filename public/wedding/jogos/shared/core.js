// Núcleo compartilhado dos jogos do pré-casamento.
// Tudo roda no navegador: identidade, estado e verificação ficam no localStorage.

const NS = 'flaseiji-jogos:';

export const store = {
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(NS + key);
      return raw == null ? fallback : JSON.parse(raw);
    } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(NS + key, JSON.stringify(value)); } catch { /* modo privado */ }
  },
  del(key) {
    try { localStorage.removeItem(NS + key); } catch { /* ignore */ }
  },
};

// ---------- hashing & aleatoriedade determinística ----------

// cyrb53: hash rápido de string → inteiro de 53 bits
export function hash(str, seed = 0) {
  let h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return 4294967296 * (2097151 & h2) + (h1 >>> 0);
}

export function rng(seed) {
  let a = typeof seed === 'string' ? hash(seed) % 4294967296 : seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle(list, random = Math.random) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Alfabeto sem caracteres ambíguos (sem 0/O, 1/I/L)
export const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

function encodeNum(n, len) {
  let s = '';
  for (let i = 0; i < len; i++) { s += ALPHABET[n % ALPHABET.length]; n = Math.floor(n / ALPHABET.length); }
  return s;
}

export function normalizeId(raw) {
  return String(raw || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
}

export function encodeBase(n, len) { return encodeNum(n, len); }

export function decodeBase(str) {
  let n = 0;
  const s = normalizeId(str);
  for (let i = s.length - 1; i >= 0; i--) {
    const d = ALPHABET.indexOf(s[i]);
    if (d < 0) return NaN;
    n = n * ALPHABET.length + d;
  }
  return n;
}

// ---------- identidade ----------

export function getPlayer() {
  return store.get('player');
}

export function createPlayer(name) {
  const bytes = new Uint32Array(1);
  (self.crypto || window.msCrypto).getRandomValues(bytes);
  const player = { name: name.trim().slice(0, 40), id: encodeNum(bytes[0], 5), createdAt: Date.now() };
  store.set('player', player);
  return player;
}

export function renamePlayer(name) {
  const p = getPlayer();
  if (!p) return null;
  p.name = name.trim().slice(0, 40);
  store.set('player', p);
  return p;
}

// Página de jogador: exige nome, senão volta pro hub
export function requirePlayer() {
  const p = getPlayer();
  if (!p) {
    const here = location.pathname.split('/').pop();
    location.replace('./?next=' + encodeURIComponent(here));
    throw new Error('redirecting');
  }
  return p;
}

// Código de comprovante: o telão recalcula e confere
export function proofCode(game, id, score) {
  return encodeNum(hash(`${game}|${normalizeId(id)}|${score}|fla&seiji`), 4);
}

// ---------- DOM helpers ----------

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

export function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k.startsWith('on')) el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'html') el.innerHTML = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat()) {
    if (c == null || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return el;
}

export function playerBadge(player) {
  return h('a', { class: 'badge-player', href: './', title: 'Voltar aos jogos' },
    h('span', { class: 'badge-name' }, player.name),
    h('span', { class: 'badge-id' }, player.id));
}

// ---------- som (Web Audio, sem arquivos) ----------

let ctx;
function audio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur = 0.08, type = 'sine', gain = 0.15, when = 0) {
  const a = audio(); if (!a) return;
  const t = a.currentTime + when;
  const o = a.createOscillator(); const g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination);
  o.start(t); o.stop(t + dur + 0.02);
}

export const sfx = {
  tick: () => tone(1200, 0.03, 'square', 0.05),
  pop: () => tone(660, 0.09, 'triangle', 0.2),
  ding: () => { tone(880, 0.25, 'sine', 0.2); tone(1320, 0.4, 'sine', 0.12, 0.08); },
  fanfare: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.35, 'triangle', 0.18, i * 0.12)),
  buzz: () => { tone(140, 0.5, 'sawtooth', 0.2); tone(147, 0.5, 'sawtooth', 0.15); },
  beep: () => tone(440, 0.12, 'square', 0.12),
  go: () => tone(880, 0.35, 'square', 0.14),
};

// ---------- confete ----------

let confettiLib;
export async function confetti(opts = {}) {
  try {
    if (!confettiLib) {
      await new Promise((res, rej) => {
        const s = document.createElement('script');
        s.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js';
        s.onload = res; s.onerror = rej; document.head.append(s);
      });
      confettiLib = window.confetti;
    }
    const colors = ['#c2577a', '#f3b6c8', '#e9c46a', '#8aa58a', '#ffffff'];
    const big = opts.big;
    confettiLib({ particleCount: big ? 220 : 90, spread: big ? 120 : 70, origin: { y: 0.65 }, colors, scalar: big ? 1.4 : 1 });
    if (big) {
      setTimeout(() => confettiLib({ particleCount: 120, angle: 60, spread: 70, origin: { x: 0 }, colors, scalar: 1.3 }), 250);
      setTimeout(() => confettiLib({ particleCount: 120, angle: 120, spread: 70, origin: { x: 1 }, colors, scalar: 1.3 }), 400);
    }
  } catch { /* sem rede: segue sem confete */ }
}

// ---------- utilidades ----------

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export function vibrate(pattern = 30) {
  try { navigator.vibrate && navigator.vibrate(pattern); } catch { /* ignore */ }
}

// Chave do telão: só uma trava de conveniência (não é segurança de verdade)
export function adminOk() {
  return store.get('admin-ok') === true;
}

export function requireAdmin() {
  if (!adminOk()) {
    location.replace('./?next=' + encodeURIComponent(location.pathname.split('/').pop()));
    throw new Error('redirecting');
  }
}

// Atalhos de teclado no telão (ignora quando está digitando)
export function onKey(map) {
  window.addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea, select')) return;
    if (document.querySelector('.modal')) return;
    const fn = map[e.key] || map[e.code];
    if (fn) { e.preventDefault(); fn(e); }
  });
}
