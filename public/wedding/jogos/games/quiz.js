// Quiz do Casal — celular do convidado
import { store, h, sfx, vibrate, confetti } from '../shared/core.js';
import { checkQuizUnlock, proof } from '../shared/logic.js';
import { QUIZ } from '../shared/data.js';

export function mount(root, player, { onChange } = {}) {
  root.innerHTML = `
    <p class="hand text-center text-2xl mb-3">Responda junto com o telão. Não dá pra mudar depois!</p>
    <div class="flex flex-wrap justify-center gap-1.5" data-dots></div>
    <section class="flex flex-col gap-3 mt-4">
      <div class="bg-base-100 rounded-2xl p-4 shadow-md">
        <div class="text-xs font-extrabold opacity-60 tracking-wide" data-qnum></div>
        <div class="font-serif text-xl font-bold" data-qtext></div>
        <progress class="progress progress-primary w-full mt-2" data-qprog value="0" max="1"></progress>
      </div>
      <div class="opts" data-opts></div>
      <div class="join w-full">
        <button class="btn join-item flex-1" data-prev>‹ Anterior</button>
        <button class="btn join-item flex-1" data-next>Próxima ›</button>
      </div>
    </section>
    <section data-unlock class="bg-base-100 rounded-2xl p-4 shadow-md mt-5 flex flex-col gap-2">
      <h3 class="font-serif font-bold text-lg">Acabou? 🔓</h3>
      <p class="text-sm opacity-70">No final, o telão mostra um código. Digite aqui para ver quantas você acertou.</p>
      <form data-unlock-form class="join w-full">
        <input data-code class="input input-bordered join-item w-full code-input" maxlength="6" autocomplete="off" autocapitalize="characters" placeholder="CÓDIGO">
        <button class="btn btn-primary join-item" type="submit">Ver nota</button>
      </form>
      <div data-unlock-err role="alert" class="alert alert-error py-2 text-sm hidden">Código errado. Confira no telão!</div>
    </section>
    <section data-result class="mt-5 hidden">
      <div class="stats stats-vertical w-full bg-base-100 shadow-md text-center">
        <div class="stat"><div class="stat-title">Você acertou</div>
          <div class="stat-value text-primary font-serif text-6xl" data-score></div>
          <div class="stat-desc whitespace-normal" data-score-desc></div></div>
        <div class="stat"><div class="stat-title">Comprovante para os noivos</div>
          <div class="stat-value font-mono tracking-[.3em]" data-proof></div>
          <div class="stat-desc font-bold">${player.name} · ${player.id}</div></div>
      </div>
    </section>`;
  const $ = (s) => root.querySelector(s);
  const KEY = 'quiz:' + player.id;
  const SHAPES = ['▲', '◆', '●', '■'];
  const state = store.get(KEY, { answers: {}, cur: 0, unlocked: false });
  const save = () => { store.set(KEY, state); onChange?.(); };
  const score = () => QUIZ.reduce((s, q, i) => s + (state.answers[i] === q.answer ? 1 : 0), 0);
  let t;

  function render() {
    const i = state.cur;
    const q = QUIZ[i];
    const chosen = state.answers[i];
    $('[data-dots]').replaceChildren(...QUIZ.map((qq, k) => {
      let cls = 'btn btn-circle btn-xs';
      if (state.unlocked && state.answers[k] != null) cls += state.answers[k] === qq.answer ? ' btn-success' : ' btn-error';
      else if (state.answers[k] != null) cls += ' btn-primary';
      else cls += ' btn-outline';
      if (k === i) cls += ' ring-2 ring-offset-2 ring-neutral';
      return h('button', { class: cls, onclick: () => { state.cur = k; save(); render(); } }, k + 1);
    }));
    $('[data-qnum]').textContent = `PERGUNTA ${i + 1} DE ${QUIZ.length}`;
    $('[data-qtext]').textContent = q.q;
    $('[data-qprog]').value = Object.keys(state.answers).length; $('[data-qprog]').max = QUIZ.length;
    $('[data-opts]').replaceChildren(...q.options.map((txt, k) => {
      let cls = `opt o${k}`;
      if (chosen != null) cls += k === chosen ? ' chosen' : ' dim';
      if (state.unlocked && k === q.answer) cls = `opt o${k} chosen`;
      return h('button', { class: cls, onclick: () => answer(k) }, h('span', { class: 'shape' }, SHAPES[k]), h('span', {}, txt));
    }));
    $('[data-prev]').disabled = i === 0;
    $('[data-next]').disabled = i === QUIZ.length - 1;
    $('[data-unlock]').classList.toggle('hidden', state.unlocked);
    $('[data-result]').classList.toggle('hidden', !state.unlocked);
    if (state.unlocked) {
      const s = score();
      $('[data-score]').textContent = `${s}/${QUIZ.length}`;
      $('[data-score-desc]').textContent = s === QUIZ.length ? 'Gabaritou! Melhor amigo(a) do casal 🏆' : s >= QUIZ.length * 0.7 ? 'Conhece a gente de verdade 💕' : 'Bora ler o jornal do casamento 😅';
      $('[data-proof]').textContent = proof('quiz', player.id, s);
    }
  }

  function answer(k) {
    if (state.answers[state.cur] != null || state.unlocked) return;
    state.answers[state.cur] = k;
    save(); sfx.pop(); vibrate(20); render();
    t = setTimeout(() => {
      const nextOpen = QUIZ.findIndex((_, j) => j > state.cur && state.answers[j] == null);
      if (nextOpen >= 0) { state.cur = nextOpen; save(); render(); }
    }, 700);
  }

  $('[data-prev]').addEventListener('click', () => { state.cur = Math.max(0, state.cur - 1); save(); render(); });
  $('[data-next]').addEventListener('click', () => { state.cur = Math.min(QUIZ.length - 1, state.cur + 1); save(); render(); });
  $('[data-unlock-form]').addEventListener('submit', (e) => {
    e.preventDefault();
    if (checkQuizUnlock($('[data-code]').value)) {
      state.unlocked = true; save(); render();
      sfx.fanfare(); confetti({ big: score() >= QUIZ.length * 0.7 });
      $('[data-result]').scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      $('[data-unlock-err]').classList.remove('hidden'); sfx.buzz(); vibrate([80, 40, 80]);
    }
  });

  render();
  return () => clearTimeout(t);
}
