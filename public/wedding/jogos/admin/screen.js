// Utilidades das telas do telão
import { h } from '../shared/core.js';
import { ambient } from '../shared/p5fx.js';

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

// Modo telão: fundo animado (p5), Esc → painel, F → tela cheia
export function screenSetup({ petals = true } = {}) {
  document.body.classList.add('screen');
  if (petals) ambient({ count: 34 });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !document.querySelector('dialog[open]')) location.href = './';
    if (e.key === 'f' && !e.target.closest('input, textarea')) {
      document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
    }
  });
}

// Modal DaisyUI (<dialog class="modal">). Esc ou clique fora fecha.
export function modal(...children) {
  const dlg = h('dialog', { class: 'modal' },
    h('div', { class: 'modal-box' }, ...children),
    h('form', { method: 'dialog', class: 'modal-backdrop' }, h('button', {}, 'fechar')));
  document.body.append(dlg);
  dlg.addEventListener('close', () => dlg.remove());
  dlg.showModal();
  return { el: dlg, close: () => dlg.close() };
}
