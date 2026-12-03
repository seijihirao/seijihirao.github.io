// Utilidades das telas do telão
import { h } from '../shared/core.js';
import { ambient } from '../shared/p5fx.js';

export function joinUrl() {
  return new URL('../', location.href).href;
}

// Link direto para um jogo: âncora no álbum (sem redirecionamento)
export function gameUrl(id) {
  return new URL('../#' + id, location.href).href;
}
// Endereço curto para mostrar escrito (a pasta /<id>/ redireciona para a âncora)
export function gameShortUrl(id) {
  return new URL('../' + id, location.href).href.replace(/^https?:\/\//, '');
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

// QR do jogo no canto da barra de baixo; tecla Q mostra gigante
export function gameQr(id, title) {
  const bar = document.querySelector('.screen-bottom');
  const small = h('div', { class: 'bg-white rounded-[1vh] p-[.6vh] shrink-0' });
  const box = h('button', { class: 'game-qr', type: 'button', title: 'Mostrar QR grande (Q)', onclick: big },
    small,
    h('span', { class: 'game-qr-txt' },
      h('b', {}, 'Entre no jogo'), h('span', {}, gameShortUrl(id)),
      h('span', {}, h('kbd', { class: 'kbd kbd-sm' }, 'Q'), ' QR grande')));
  bar?.insertBefore(box, bar.lastElementChild);
  renderQr(small, Math.round(innerHeight * 0.085), gameUrl(id));

  function big() {
    if (document.querySelector('dialog[open]')) return;
    const el = h('div', { class: 'bg-white p-[2vh] rounded-[2vh] mx-auto w-fit' });
    const m = modal(
      h('div', { class: 'text-center font-script text-[#8f3555] leading-none mb-[1.5vh]', style: { fontSize: '8vh' } }, title || 'Entre no jogo'),
      el,
      h('div', { class: 'text-center font-bold mt-[2vh]', style: { fontSize: '3.2vh' } }, gameShortUrl(id)),
      h('div', { class: 'text-center opacity-60 mt-[1vh]', style: { fontSize: '2vh' } }, 'Aponte a câmera do celular · Q ou Esc fecha'));
    m.el.querySelector('.modal-box').style.cssText = 'max-width:none;width:auto;padding:4vh 5vw';
    renderQr(el, Math.round(innerHeight * 0.55), gameUrl(id));
    const onQ = (e) => { if (e.key === 'q' || e.key === 'Q') { e.preventDefault(); m.close(); } };
    addEventListener('keydown', onQ);
    m.el.addEventListener('close', () => removeEventListener('keydown', onQ));
  }
  addEventListener('keydown', (e) => {
    if ((e.key === 'q' || e.key === 'Q') && !e.target.closest('input, textarea') && !document.querySelector('dialog[open]')) big();
  });
}
