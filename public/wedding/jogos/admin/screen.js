// Utilidades das telas do telão
import { requireAdmin, h } from '../shared/core.js';

export function joinUrl() {
  return new URL('../', location.href).href;
}

let qrLoaded;
function loadQr() {
  qrLoaded ||= new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';
    s.onload = res; s.onerror = rej; document.head.append(s);
  });
  return qrLoaded;
}

export async function renderQr(el, size = 180, text = joinUrl()) {
  try {
    await loadQr();
    el.replaceChildren();
    // eslint-disable-next-line no-undef
    new QRCode(el, { text, width: size, height: size, colorDark: '#3b2a30', colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.M });
    el.title = text;
  } catch {
    el.replaceChildren(h('div', { style: { maxWidth: size + 'px', fontWeight: 800, wordBreak: 'break-all' } }, text));
  }
}

// Gate + atalho Esc → volta pro painel
export function screenSetup() {
  requireAdmin();
  document.body.classList.add('screen');
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !document.querySelector('.modal')) location.href = './';
    if (e.key === 'f' && !e.target.closest('input, textarea')) {
      document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
    }
  });
}

export function modal(...children) {
  const m = h('div', { class: 'modal' }, h('div', { class: 'panel' }, ...children));
  const close = () => m.remove();
  m.addEventListener('click', (e) => { if (e.target === m) close(); });
  const esc = (e) => { if (e.key === 'Escape') { close(); window.removeEventListener('keydown', esc, true); e.stopPropagation(); } };
  window.addEventListener('keydown', esc, true);
  document.body.append(m);
  return { el: m, close };
}
