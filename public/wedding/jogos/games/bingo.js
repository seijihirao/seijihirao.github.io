// Bingo da Nossa História — cartela do convidado (montada dentro do álbum)
import { store, h, sfx, vibrate, confetti } from '../shared/core.js';
import { bingoCard, bingoWin, FREE, itemById } from '../shared/logic.js';
import { BINGO_CENTER } from '../shared/data.js';

export function mount(root, player, { onChange } = {}) {
  root.innerHTML = `
    <p class="hand text-center text-2xl mb-3">Saiu “B · Unicamp” no telão? Procure na coluna B e toque.</p>
    <div class="bg-base-100 rounded-2xl p-1.5 shadow-md">
      <div class="grid grid-cols-5 gap-1 mb-1">
        ${'BINGO'.split('').map((l) => `<span class="font-script text-4xl text-center text-[#8f3555]">${l}</span>`).join('')}
      </div>
      <div class="bingo-grid" data-grid></div>
    </div>
    <div class="flex flex-col gap-2 mt-4">
      <button class="btn btn-secondary btn-lg btn-block" data-call>🎉 BINGO!</button>
      <button class="btn btn-ghost btn-sm" data-clear>Desmarcar tudo</button>
    </div>
    <p class="text-center text-xs opacity-60 mt-1">Cartela <b>${player.id}</b> · ela é só sua e o telão consegue conferir.</p>
    <dialog class="modal" data-win>
      <div class="modal-box text-center">
        <div class="font-script text-7xl text-[#8f3555] leading-none">Bingo!</div>
        <div class="font-serif text-2xl font-bold mt-2" data-win-name></div>
        <p class="opacity-70 mt-1">Mostre este código para os noivos conferirem:</p>
        <div class="badge badge-primary font-mono tracking-[.3em] text-5xl h-auto py-4 px-6 my-4">${player.id}</div>
        <form method="dialog"><button class="btn btn-ghost btn-block">Voltar para a cartela</button></form>
      </div>
      <form method="dialog" class="modal-backdrop"><button>fechar</button></form>
    </dialog>`;
  const $ = (s) => root.querySelector(s);

  const card = bingoCard(player.id);
  const key = 'bingo-marks:' + player.id;
  let marks = new Set(store.get(key, []));
  const grid = $('[data-grid]');
  const isOn = (i) => card[i] === FREE || marks.has(i);

  function render() {
    grid.replaceChildren(...card.map((id, i) => {
      const free = id === FREE;
      const item = free ? BINGO_CENTER : itemById[id];
      return h('button', {
        class: 'cell' + (free ? ' free' : '') + (marks.has(i) ? ' marked' : ''),
        'aria-pressed': String(isOn(i)),
        onclick: free ? null : () => toggle(i),
      }, h('span', { class: 'e' }, item.emoji), item.label);
    }));
    (bingoWin(isOn, 'linha') || []).forEach((i) => grid.children[i].classList.add('win'));
  }

  function toggle(i) {
    const before = !!bingoWin(isOn, 'linha');
    marks.has(i) ? marks.delete(i) : marks.add(i);
    store.set(key, [...marks]);
    sfx.pop(); vibrate(15);
    render(); onChange?.();
    if (!before && bingoWin(isOn, 'linha')) { vibrate([60, 40, 60]); confetti(); }
  }

  $('[data-call]').addEventListener('click', () => {
    $('[data-win-name]').textContent = player.name;
    $('[data-win]').showModal();
    sfx.fanfare(); confetti({ big: true }); vibrate([100, 50, 100]);
  });

  let armed;
  $('[data-clear]').addEventListener('click', (e) => {
    if (!marks.size) return;
    const btn = e.currentTarget;
    if (!armed) {
      btn.textContent = 'Toque de novo para desmarcar tudo';
      btn.classList.add('btn-error');
      armed = setTimeout(() => { armed = null; btn.textContent = 'Desmarcar tudo'; btn.classList.remove('btn-error'); }, 3000);
      return;
    }
    clearTimeout(armed); armed = null; btn.textContent = 'Desmarcar tudo'; btn.classList.remove('btn-error');
    marks = new Set(); store.set(key, []); render(); onChange?.();
  });

  render();
  return () => clearTimeout(armed);
}
