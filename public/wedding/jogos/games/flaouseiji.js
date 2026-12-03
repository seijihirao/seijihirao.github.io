// Fla ou Seiji? — o celular vira plaquinha
import { store, vibrate, sfx } from '../shared/core.js';
import { COUPLE } from '../shared/data.js';

export function mount(root, player, { onChange } = {}) {
  root.innerHTML = `
    <p class="hand text-center text-2xl mb-3">Leia a pergunta no telão. No “Levantem!”, escolha e <b>erga o celular</b>!</p>
    <div class="grid grid-cols-2 gap-3">
      ${Object.entries(COUPLE).map(([k, c]) => `
        <button class="paddle-btn relative overflow-hidden" data-pick="${k}" style="background:${c.color}">
          <img src="${c.photos[0]}" alt="" class="absolute inset-0 w-full h-full object-cover opacity-35">
          <span class="relative">${c.name}</span>
        </button>`).join('')}
    </div>
    <div class="stats w-full bg-base-100 shadow-md mt-5">
      <div class="stat place-items-center">
        <div class="stat-title">Seu placar (você mesmo conta)</div>
        <div class="stat-value font-serif text-5xl" data-pts>0</div>
        <div class="stat-actions join">
          <button class="btn btn-accent join-item" data-hit>Acertei! +1</button>
          <button class="btn join-item" data-undo>−1</button>
        </div>
      </div>
    </div>
    <div data-full class="paddle-full hidden">
      <div class="who" data-who></div>
      <div class="absolute bottom-7 font-bold opacity-80">toque para baixar a plaquinha</div>
    </div>`;
  const $ = (s) => root.querySelector(s);
  const KEY = 'paddle-pts:' + player.id;
  let pts = store.get(KEY, 0);

  root.querySelectorAll('[data-pick]').forEach((b) => b.addEventListener('click', async () => {
    const c = COUPLE[b.dataset.pick];
    $('[data-full]').style.background = c.color;
    $('[data-who]').textContent = c.name;
    $('[data-full]').classList.remove('hidden');
    vibrate(40); sfx.pop();
    try { await document.documentElement.requestFullscreen?.(); } catch { /* iOS */ }
    try { await navigator.wakeLock?.request('screen'); } catch { /* ok */ }
  }));
  $('[data-full]').addEventListener('click', () => {
    $('[data-full]').classList.add('hidden');
    if (document.fullscreenElement) document.exitFullscreen?.();
  });

  const show = () => { $('[data-pts]').textContent = pts; store.set(KEY, pts); onChange?.(); };
  $('[data-hit]').addEventListener('click', () => { pts++; show(); sfx.ding(); vibrate(20); });
  $('[data-undo]').addEventListener('click', () => { pts = Math.max(0, pts - 1); show(); });
  $('[data-pts]').textContent = pts;
}
