// Stop do Casamento — folha do convidado
import { store, h, sfx, vibrate } from '../shared/core.js';
import { proof } from '../shared/logic.js';
import { STOP_CATEGORIES, STOP_LETTERS, STOP_SECONDS } from '../shared/data.js';

export function mount(root, player, { onChange } = {}) {
  root.innerHTML = `
    <section data-pick class="flex flex-col gap-3 hidden">
      <p class="hand text-center text-2xl">Toque na letra que saiu no telão</p>
      <div class="grid grid-cols-5 gap-2" data-letters></div>
    </section>
    <section data-play class="flex flex-col gap-3 hidden">
      <div class="flex items-center justify-between">
        <div class="font-serif font-bold text-7xl text-primary leading-none" data-letter></div>
        <span class="badge badge-neutral badge-lg font-mono text-2xl h-auto py-2 px-4" data-timer></span>
      </div>
      <form data-form class="bg-base-100 rounded-2xl p-4 shadow-md flex flex-col gap-2" data-fields></form>
      <button class="btn btn-error btn-lg btn-block text-xl" data-stop>✋ STOP!</button>
      <p class="text-center text-xs opacity-60">Aperte quando o telão gritar STOP (ou quando terminar).</p>
    </section>
    <section data-score class="flex flex-col gap-3 hidden">
      <div role="alert" class="alert"><span>Hora de conferir com a sua mesa!<br><small>10 = só você escreveu · 5 = alguém repetiu · 0 = não vale</small></span></div>
      <div class="bg-base-100 rounded-2xl p-4 shadow-md flex flex-col gap-4" data-score-list></div>
      <button class="btn btn-accent btn-block" data-save>Salvar rodada</button>
    </section>
    <section class="mt-5 flex flex-col gap-2">
      <div class="stats stats-vertical w-full bg-base-100 shadow-md text-center">
        <div class="stat"><div class="stat-title">Total</div>
          <div class="stat-value text-primary font-serif text-5xl" data-total>0</div>
          <div class="stat-desc whitespace-normal" data-rounds></div></div>
        <div class="stat" data-proof-box><div class="stat-title">Comprovante para os noivos</div>
          <div class="stat-value font-mono tracking-[.3em]" data-proof></div>
          <div class="stat-desc font-bold">${player.name} · ${player.id}</div></div>
      </div>
      <button class="btn btn-ghost btn-sm" data-reset>Zerar meu Stop</button>
    </section>`;
  const $ = (s) => root.querySelector(s);
  const KEY = 'stop:' + player.id;
  const state = store.get(KEY, { rounds: [], current: null });
  const save = () => { store.set(KEY, state); onChange?.(); };
  let tick, pending, armed;
  const strip = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').trim().toUpperCase();
  const total = () => state.rounds.reduce((s, r) => s + r.points, 0);

  function render() {
    const cur = state.current;
    $('[data-pick]').classList.toggle('hidden', !!cur);
    $('[data-play]').classList.toggle('hidden', !cur || cur.phase !== 'play');
    $('[data-score]').classList.toggle('hidden', !cur || cur.phase !== 'score');
    clearInterval(tick);
    if (!cur) {
      const used = new Set(state.rounds.map((r) => r.letter));
      $('[data-letters]').replaceChildren(...STOP_LETTERS.map((L) =>
        h('button', { class: 'btn btn-lg font-serif text-2xl ' + (used.has(L) ? 'opacity-40' : 'bg-base-100'), onclick: () => start(L) }, L)));
    } else if (cur.phase === 'play') {
      $('[data-letter]').textContent = cur.letter;
      const fields = $('[data-fields]');
      if (fields.dataset.letter !== cur.letter) {
        fields.dataset.letter = cur.letter;
        fields.replaceChildren(...STOP_CATEGORIES.map((cat, i) => h('label', { class: 'form-control w-full' },
          h('div', { class: 'label py-1' }, h('span', { class: 'label-text font-bold' }, cat)),
          h('input', {
            'data-c': i, class: 'input input-bordered w-full', autocomplete: 'off', autocapitalize: 'words', placeholder: cur.letter + '…',
            value: cur.answers[i] || '', oninput: (e) => { cur.answers[i] = e.target.value; store.set(KEY, state); },
          }))));
      }
      const upd = () => {
        const left = Math.max(0, STOP_SECONDS - Math.floor((Date.now() - cur.startedAt) / 1000));
        $('[data-timer]').textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
        $('[data-timer]').classList.toggle('badge-error', left <= 10);
        if (left === 0) clearInterval(tick);
      };
      upd(); tick = setInterval(upd, 1000);
    } else {
      $('[data-score-list]').replaceChildren(...STOP_CATEGORIES.map((cat, i) => {
        const ans = (cur.answers[i] || '').trim();
        return h('div', { class: 'flex flex-col gap-1' },
          h('span', { class: 'text-xs font-bold opacity-60' }, cat),
          h('span', { class: 'font-bold text-lg ' + (ans ? '' : 'opacity-40') }, ans || '—'),
          ans ? h('div', { class: 'join w-full' }, ...[10, 5, 0].map((v) =>
            h('button', { class: 'btn btn-sm join-item flex-1 ' + (cur.scores[i] === v ? 'btn-primary' : ''), onclick: () => { cur.scores[i] = v; save(); render(); } }, v))) : null);
      }));
    }
    $('[data-total]').textContent = total();
    $('[data-rounds]').textContent = state.rounds.length
      ? `${state.rounds.length} rodada(s): ${state.rounds.map((r) => `${r.letter} ${r.points}`).join(' · ')}` : 'Nenhuma rodada ainda';
    $('[data-proof-box]').classList.toggle('hidden', !state.rounds.length);
    $('[data-proof]').textContent = state.rounds.length ? proof('stop', player.id, total()) : '';
  }

  function start(letter) {
    if (state.rounds.some((r) => r.letter === letter)) {
      if (pending !== letter) { pending = letter; setTimeout(() => { pending = null; }, 2500); vibrate(60); return; }
      pending = null;
    }
    state.current = { letter, startedAt: Date.now(), answers: {}, scores: {}, phase: 'play' };
    save(); sfx.go(); vibrate(30); render();
    setTimeout(() => root.querySelector('[data-c="0"]')?.focus(), 50);
  }

  $('[data-form]').addEventListener('submit', (e) => e.preventDefault());
  $('[data-stop]').addEventListener('click', () => {
    const cur = state.current;
    cur.phase = 'score';
    STOP_CATEGORIES.forEach((_, i) => {
      const a = strip(cur.answers[i] || '');
      if (a) cur.scores[i] = a.startsWith(cur.letter) ? 10 : 0;
    });
    save(); sfx.buzz(); vibrate([100, 50, 100]); render();
    root.scrollIntoView({ behavior: 'smooth' });
  });
  $('[data-save]').addEventListener('click', () => {
    const cur = state.current;
    const points = Object.values(cur.scores).reduce((a, b) => a + b, 0);
    state.rounds.push({ letter: cur.letter, points, answers: cur.answers });
    state.current = null;
    save(); sfx.ding(); render();
  });
  $('[data-reset]').addEventListener('click', (e) => {
    const btn = e.currentTarget;
    if (!armed) {
      btn.textContent = 'Toque de novo para zerar'; btn.classList.add('btn-error');
      armed = setTimeout(() => { armed = null; btn.textContent = 'Zerar meu Stop'; btn.classList.remove('btn-error'); }, 3000);
      return;
    }
    clearTimeout(armed); armed = null; btn.textContent = 'Zerar meu Stop'; btn.classList.remove('btn-error');
    state.rounds = []; state.current = null; save(); render();
  });

  render();
  return () => { clearInterval(tick); clearTimeout(armed); };
}
