// Linha do Tempo — ordenar a nossa história
import { store, rng, shuffle, h, sfx, vibrate, confetti } from '../shared/core.js';
import { proof } from '../shared/logic.js';
import { TIMELINE } from '../shared/data.js';

export function mount(root, player, { onChange } = {}) {
  root.innerHTML = `
    <p class="hand text-center text-2xl mb-3" data-hint>Coloque a nossa história em ordem.<br><small>Toque em dois itens para trocar, ou use as setas.</small></p>
    <section data-intro class="text-center flex flex-col items-center gap-3 hidden">
      <p class="font-serif text-xl font-bold">Valendo tempo! ⏱</p>
      <p class="opacity-70">O relógio começa quando você tocar em começar. Você só tem uma chance.</p>
      <button class="btn btn-primary btn-block" data-begin>Começar</button>
    </section>
    <section data-game class="flex flex-col gap-2 hidden">
      <div class="flex justify-between items-center">
        <span class="badge badge-ghost font-bold">COMEÇO ↓</span>
        <span class="badge badge-neutral badge-lg font-mono" data-timer>0s</span>
      </div>
      <ol class="flex flex-col gap-2" data-list></ol>
      <span class="badge badge-ghost font-bold">FIM ↑</span>
      <button class="btn btn-secondary btn-block mt-2" data-done>Pronto! Conferir</button>
    </section>
    <section data-result class="mt-5 hidden">
      <div class="stats stats-vertical w-full bg-base-100 shadow-md text-center">
        <div class="stat"><div class="stat-title">Posições certas</div>
          <div class="stat-value text-primary font-serif text-6xl" data-score></div>
          <div class="stat-desc" data-time></div></div>
        <div class="stat"><div class="stat-title">Comprovante para os noivos</div>
          <div class="stat-value font-mono tracking-[.3em]" data-proof></div>
          <div class="stat-desc font-bold">${player.name} · ${player.id}</div></div>
      </div>
      <p class="text-center text-xs opacity-60 mt-3">Verde = posição certa. A história completa vai aparecer no telão 💕</p>
    </section>`;
  const $ = (s) => root.querySelector(s);
  const KEY = 'linha:' + player.id;
  const N = TIMELINE.length;
  const state = store.get(KEY, null) || { order: shuffle([...Array(N).keys()], rng('linha:' + player.id)), startedAt: null, finishedAt: null };
  const save = () => { store.set(KEY, state); onChange?.(); };
  let selected = null, tick, armed;
  const correctCount = () => state.order.filter((v, i) => v === i).length;
  const secs = () => Math.round(((state.finishedAt || Date.now()) - state.startedAt) / 1000);

  function render() {
    const phase = !state.startedAt ? 'intro' : state.finishedAt ? 'result' : 'game';
    $('[data-intro]').classList.toggle('hidden', phase !== 'intro');
    $('[data-game]').classList.toggle('hidden', phase === 'intro');
    $('[data-result]').classList.toggle('hidden', phase !== 'result');
    $('[data-done]').classList.toggle('hidden', phase === 'result');
    clearInterval(tick);
    const finished = phase === 'result';
    $('[data-list]').replaceChildren(...state.order.map((ev, pos) => {
      const e = TIMELINE[ev];
      let cls = 'tl-item flex bg-base-100 border border-base-300 rounded-xl shadow-sm items-center gap-2 px-2 py-2 font-bold';
      if (selected === pos) cls += ' sel';
      if (finished) cls += ev === pos ? ' right' : ' wrong';
      return h('li', { class: cls, onclick: finished ? null : () => tap(pos) },
        h('span', { class: 'badge badge-ghost w-8 h-8 rounded-full' }, pos + 1),
        h('span', { class: 'text-2xl w-9 text-center' }, e.emoji),
        h('span', { class: 'flex-1 text-sm leading-tight' }, e.title),
        finished ? h('span', { class: 'text-xs opacity-70 pr-1' }, ev === pos ? '✓' : `#${ev + 1}`)
          : h('span', { class: 'join join-vertical' },
            h('button', { class: 'btn btn-xs join-item', 'aria-label': 'subir', onclick: (x) => { x.stopPropagation(); move(pos, -1); } }, '▲'),
            h('button', { class: 'btn btn-xs join-item', 'aria-label': 'descer', onclick: (x) => { x.stopPropagation(); move(pos, 1); } }, '▼')));
    }));
    if (phase === 'game') {
      const upd = () => { $('[data-timer]').textContent = secs() + 's'; };
      upd(); tick = setInterval(upd, 1000);
    }
    if (finished) {
      const c = correctCount();
      $('[data-timer]').textContent = secs() + 's';
      $('[data-score]').textContent = `${c}/${N}`;
      $('[data-time]').textContent = `em ${secs()} segundos`;
      $('[data-proof]').textContent = proof('linha', player.id, `${c}-${secs()}`);
      $('[data-hint]').classList.add('hidden');
    }
  }

  function swap(a, b) {
    if (b < 0 || b >= N) return;
    [state.order[a], state.order[b]] = [state.order[b], state.order[a]];
    save(); sfx.tick(); vibrate(10);
  }
  function move(pos, d) { selected = null; swap(pos, pos + d); render(); }
  function tap(pos) {
    if (selected == null) { selected = pos; sfx.pop(); } else { if (selected !== pos) swap(selected, pos); selected = null; }
    render();
  }

  $('[data-begin]').addEventListener('click', () => { state.startedAt = Date.now(); save(); sfx.go(); render(); });
  $('[data-done]').addEventListener('click', (e) => {
    const btn = e.currentTarget;
    if (!armed) {
      btn.textContent = 'Tem certeza? Toque de novo';
      armed = setTimeout(() => { armed = null; btn.textContent = 'Pronto! Conferir'; }, 3000);
      return;
    }
    clearTimeout(armed); armed = null;
    state.finishedAt = Date.now(); save(); render();
    const c = correctCount();
    if (c === N) { sfx.fanfare(); confetti({ big: true }); } else { sfx.ding(); if (c >= N / 2) confetti(); }
    $('[data-result]').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  render();
  return () => { clearInterval(tick); clearTimeout(armed); };
}
