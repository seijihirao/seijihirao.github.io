// Regras compartilhadas entre o celular e o telão.
// Como não há servidor, o telão recalcula tudo a partir do código do convidado.
import { rng, shuffle, hash, encodeBase, normalizeId, proofCode } from './core.js';
import { BINGO_ITEMS, BINGO_LETTERS, QUIZ } from './data.js';

// ---------- bingo ----------

export const FREE = '__free__';

// A cartela sai do código do convidado: o telão gera exatamente a mesma.
// Coluna B só tem palavras da letra B, e assim por diante (índice = linha * 5 + coluna).
export function bingoCard(playerId) {
  const random = rng('bingo:' + normalizeId(playerId));
  const card = Array(25);
  BINGO_LETTERS.forEach((letter, c) => {
    const pool = shuffle(BINGO_ITEMS.filter((i) => i.col === letter).map((i) => i.id), random);
    const rows = c === 2 ? [0, 1, 3, 4] : [0, 1, 2, 3, 4];
    rows.forEach((r, k) => { card[r * 5 + c] = pool[k]; });
  });
  card[12] = FREE;
  return card;
}

const LINES = (() => {
  const L = [];
  for (let r = 0; r < 5; r++) L.push([0, 1, 2, 3, 4].map((c) => r * 5 + c));
  for (let c = 0; c < 5; c++) L.push([0, 1, 2, 3, 4].map((r) => r * 5 + c));
  L.push([0, 6, 12, 18, 24], [4, 8, 12, 16, 20]);
  return L;
})();

export const BINGO_MODES = {
  linha: { label: 'Uma linha', desc: 'linha, coluna ou diagonal' },
  cantos: { label: 'Quatro cantos', desc: 'os 4 cantos da cartela' },
  cheia: { label: 'Cartela cheia', desc: 'todas as casas' },
};

// isOn(index) → casa marcada/sorteada? Retorna as casas vencedoras ou null.
export function bingoWin(isOn, mode = 'linha') {
  if (mode === 'cheia') {
    const all = [...Array(25).keys()];
    return all.every(isOn) ? all : null;
  }
  if (mode === 'cantos') {
    const c = [0, 4, 20, 24];
    return c.every(isOn) ? c : null;
  }
  const hits = LINES.filter((l) => l.every(isOn));
  return hits.length ? [...new Set(hits.flat())] : null;
}

export const itemById = Object.fromEntries(BINGO_ITEMS.map((i) => [i.id, i]));

// ---------- quiz ----------

// Código que o telão mostra no final para liberar o gabarito nos celulares.
export function quizUnlockCode() {
  const key = QUIZ.map((q) => q.answer).join('');
  return encodeBase(hash('quiz-unlock|' + key) % 923521, 4); // 31^4
}

export function checkQuizUnlock(code) {
  return normalizeId(code) === quizUnlockCode();
}

// ---------- comprovantes ----------

// Normaliza a pontuação digitada ("10 acertos · 47s" → "10-47")
export function normalizeScore(raw) {
  return (String(raw).match(/\d+/g) || []).map(Number).join('-');
}

export function proof(game, playerId, score) {
  return proofCode(game, playerId, normalizeScore(score));
}

export const PROOF_GAMES = {
  quiz: 'Quiz do Casal',
  linha: 'Linha do Tempo',
  stop: 'Stop',
};
