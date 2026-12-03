// Conteúdo dos jogos — edite à vontade.
// Fontes: a nossa história + jornal "O Diário do Sim", tirinhas, passaporte e adesivos do casamento.

export const EVENT = {
  name: 'Pizzada rumo ao 05 · 12',
  wedding: 'Sábado, 05.12.2026 · Saint Jardin, Araçoiaba da Serra',
};

// Fotos (versões leves em assets/photos, geradas a partir de wedding/assets)
export const photo = (name) => new URL(`../assets/photos/${name}.jpg`, import.meta.url).href;
export const ART = {
  aquarela: photo('aquarela-sm'),
  monograma: new URL('../../assets/monograma-iniciais.png', import.meta.url).href,
  postmark: new URL('../../assets/postmark.svg', import.meta.url).href,
  mapa: photo('europe-map'),
};

// Mural de polaroides (catálogo e telão). `cap` = legenda escrita à mão.
export const GALLERY = [
  { src: 'together-3', cap: 'nós dois' },
  { src: 'marriage-2', cap: 'o pedido · Veneza' },
  { src: 'trip-barcelona', cap: 'Sagrada Família' },
  { src: 'together-1', cap: 'piquenique' },
  { src: 'trip-lisbon', cap: 'Lisboa' },
  { src: 'trip-venice', cap: 'Rialto' },
  { src: 'together-2', cap: 'sorrisos' },
  { src: 'trip-prague', cap: 'Praga' },
  { src: 'trip-lucerne2', cap: 'Lucerna' },
  { src: 'together-7', cap: 'jantar' },
  { src: 'trip-titlis2', cap: 'Titlis' },
  { src: 'marriage-ring', cap: 'sim!' },
  { src: 'together-4', cap: 'selfie' },
  { src: 'trip-prague2', cap: 'Praga de novo' },
  { src: 'together-8', cap: 'em casa' },
  { src: 'trip-lisbon-2', cap: 'Portugal' },
].map((g) => ({ ...g, url: photo(g.src) }));

// ---------------------------------------------------------------------------
// CATÁLOGO (página inicial dos jogos) — ordem = ordem de exibição
// mode: 'telao' (joga junto com o telão) ou 'livre' (no seu ritmo)
// ---------------------------------------------------------------------------
export const CATALOG = [
  {
    id: 'bingo', href: 'bingo.html', emoji: '🎱', cover: 'assets/covers/bingo.jpg',
    title: 'Bingo da Nossa História', mode: 'telao', time: '~20 min',
    blurb: 'Uma palavra para cada coisa que a gente viveu junto — da Unicamp à gôndola em Veneza. O telão sorteia, você marca.',
    how: ['Abra sua cartela antes do sorteio', 'Saiu “B · Unicamp”? Procure na coluna B e toque', 'Fechou uma linha? Aperte BINGO e mostre seu código'],
  },
  {
    id: 'quiz', href: 'quiz.html', emoji: '❓', cover: 'assets/covers/quiz.jpg',
    title: 'Quiz do Casal', mode: 'telao', time: '~10 min',
    blurb: 'Aladdin, 7.950 km, 1.237 dias de namoro… quanto você sabe da Fla e do Seiji?',
    how: ['Responda cada pergunta junto com o telão', 'Não dá pra trocar a resposta!', 'No final, digite o código do telão para ver sua nota'],
  },
  {
    id: 'flaouseiji', href: 'flaouseiji.html', emoji: '🙋', cover: 'assets/covers/flaouseiji.jpg',
    title: 'Fla ou Seiji?', mode: 'telao', time: '~10 min',
    blurb: 'Quem some pro Lord Bar? Quem pula no taiko? Seu celular vira plaquinha.',
    how: ['Leia a pergunta no telão', 'No “Levantem!”, escolha Fla ou Seiji e erga o celular', 'Acertou? Marque +1 no seu placar'],
  },
  {
    id: 'stop', href: 'stop.html', emoji: '✋', cover: 'assets/covers/stop.jpg',
    title: 'Stop do Casamento', mode: 'telao', time: '~15 min',
    blurb: 'Letra sorteada no telão, categorias com a nossa cara. Quem grita STOP primeiro?',
    how: ['Toque na letra que saiu no telão', 'Preencha as categorias antes do STOP', 'Confira com a mesa: 10, 5 ou 0 pontos'],
  },
  {
    id: 'linha', href: 'linha.html', emoji: '🧭', cover: 'assets/covers/linha.jpg',
    title: 'Linha do Tempo', mode: 'livre', time: '~3 min',
    blurb: 'A mesma rota, em ordem: da Unicamp ao Saint Jardin. Valendo tempo!',
    how: ['Comece quando quiser — o relógio liga no “Começar”', 'Troque os momentos de lugar até ficar na ordem', 'Só uma chance! Mostre o comprovante aos noivos'],
  },
];

// ---------------------------------------------------------------------------
// BINGO DA NOSSA HISTÓRIA
// Uma palavra por casa: coisas que a gente fez. A frase (`story`) e a foto aparecem só no telão.
// Como no bingo de verdade, cada palavra é de uma letra (coluna): a cartela tem 5 de cada
// (4 no N, por causa do centro livre). Mantenha pelo menos 5 por letra.
export const BINGO_LETTERS = ['B', 'I', 'N', 'G', 'O'];
// `id` nunca deve mudar depois que os convidados gerarem as cartelas.
// ---------------------------------------------------------------------------
export const BINGO_ITEMS = [
  // B — o começo: Unicamp, comissão e os primeiros dates
  { col: 'B', id: 'unicamp', emoji: '🎓', label: 'Unicamp', story: '2016: entramos na Unicamp no mesmo ano… e nem nos conhecíamos.' },
  { col: 'B', id: 'comissao', emoji: '📋', label: 'Comissão', story: 'Fim de 2019: a comissão de formatura juntou os dois.' },
  { col: 'B', id: 'formatura', emoji: '🥂', label: 'Formatura', story: 'Organizamos juntos a nossa festa de formatura.' },
  { col: 'B', id: 'aladdin', emoji: '🧞', label: 'Aladdin', story: 'Primeiro date: Aladdin no cinema.' },
  { col: 'B', id: 'fora', emoji: '💔', label: 'Fora', story: 'No primeiro date: um beijo… e um fora.' },
  { col: 'B', id: 'aranha', emoji: '🕷️', label: 'Homem-Aranha', story: 'Segundo date, já em São Paulo: Homem-Aranha. E nada aconteceu.' },
  { col: 'B', id: 'sereia', emoji: '🧜‍♀️', label: 'Sereia', story: 'Terceiro date: A Pequena Sereia. “Flavinha, isso é um date?”' },
  // I — namoro, Lisboa e a distância
  { col: 'I', id: 'metro', emoji: '🚇', label: 'Metrô', story: 'Depois do filme, a Fla roubou um beijo no metrô.' },
  { col: 'I', id: 'namoro', emoji: '💑', label: 'Namoro', story: '17 de julho de 2023: começamos a namorar.' },
  { col: 'I', id: 'lisboa', emoji: '✈️', label: 'Lisboa', story: 'Dois meses depois, ele se mudou para Lisboa.' },
  { col: 'I', id: 'distancia', emoji: '🌍', label: 'Distância', story: 'Dois anos namorando a 7.950 km de distância.' },
  { col: 'I', id: 'saudade', emoji: '🥺', label: 'Saudade', story: 'Dois anos de saudade. Vencemos a distância!' },
  { col: 'I', id: 'volta', emoji: '🧳', label: 'Volta', story: 'Ele não aguentou e planejou a volta pro Brasil.' },
  { col: 'I', id: 'quebranozes', emoji: '🩰', label: 'Quebra-Nozes', story: 'Dezembro de 2024: O Quebra-Nozes, juntinhos.' },
  { col: 'I', id: 'selfies', emoji: '🤳', label: 'Selfies', story: 'Mil selfies juntos (e contando).' },
  // N — Veneza e o pedido
  { col: 'N', id: 'gondola', emoji: '🛶', label: 'Gôndola', story: 'Passeio de gôndola em Veneza.' },
  { col: 'N', id: 'rialto', emoji: '🌉', label: 'Rialto', story: 'A Ponte de Rialto, em Veneza.' },
  { col: 'N', id: 'pedido', emoji: '💍', label: 'Pedido', story: 'O pedido nos canais de Veneza. E ela disse sim!' },
  { col: 'N', id: 'namorados', emoji: '💘', label: 'Namorados', story: 'O pedido foi justo no Dia dos Namorados.' },
  { col: 'N', id: 'carnevale', emoji: '🎭', label: 'Carnevale', story: 'Máscaras e fantasias: Veneza em pleno Carnevale.' },
  // G — as viagens
  { col: 'G', id: 'barcelona', emoji: '⛪', label: 'Barcelona', story: 'A Sagrada Família — que ainda não ficou pronta.' },
  { col: 'G', id: 'praga', emoji: '🏰', label: 'Praga', story: 'Praga vista lá de cima.' },
  { col: 'G', id: 'lucerna', emoji: '💏', label: 'Lucerna', story: 'Um beijo na ponte de Lucerna.' },
  { col: 'G', id: 'titlis', emoji: '🏔️', label: 'Titlis', story: 'Neve lá no alto do Titlis.' },
  { col: 'G', id: 'munique', emoji: '🌳', label: 'Munique', story: 'Passeio pelos jardins de Munique.' },
  { col: 'G', id: 'inglaterra', emoji: '💂', label: 'Inglaterra', story: 'A viagem para a Inglaterra.' },
  { col: 'G', id: 'hofbrau', emoji: '🍺', label: 'Hofbräu', story: 'Outubro de 2024: canecas gigantes na Hofbräu.' },
  { col: 'G', id: 'portugal', emoji: '🌅', label: 'Portugal', story: 'Passeios por Portugal.' },
  // O — rumo ao casamento
  { col: 'O', id: 'piquenique', emoji: '🧺', label: 'Piquenique', story: 'Piquenique na grama.' },
  { col: 'O', id: 'jantar', emoji: '🍷', label: 'Jantar', story: 'Jantar a dois.' },
  { col: 'O', id: 'aliancas', emoji: '🧝', label: 'Alianças', story: 'Escolhemos alianças inspiradas no universo élfico.' },
  { col: 'O', id: 'aracoiaba', emoji: '🌿', label: 'Araçoiaba', story: 'Escolhemos o Saint Jardin, em Araçoiaba da Serra, para o sim.' },
  { col: 'O', id: 'danca', emoji: '💃', label: 'Dança', story: 'Ensaiamos a primeira dança.' },
  { col: 'O', id: 'jornal', emoji: '📰', label: 'Jornal', story: 'Fizemos o jornal do casamento: “O Diário do Sim”.' },
  { col: 'O', id: 'espresso', emoji: '☕', label: 'Espresso', story: 'O Seiji pegando o jeito de fazer espresso em casa.' },
  { col: 'O', id: 'focaccia', emoji: '🫓', label: 'Focaccia', story: 'Nota 10/10: as melhores focaccias que já comemos.' },
  { col: 'O', id: 'passaporte', emoji: '🛂', label: 'Passaporte', story: 'Criamos o passaporte da festa — válido para sempre.' },
];

export const BINGO_CENTER = { emoji: '💞', label: 'Fla & Seiji' };

// Foto que aparece no telão quando o momento é sorteado (opcional)
export const BINGO_PHOTOS = {
  comissao: 'together-6', namoro: 'together-3', lisboa: 'trip-lisbon', distancia: 'fla-1', saudade: 'seiji-2',
  volta: 'together-2', gondola: 'marriage-1', rialto: 'trip-venice', pedido: 'marriage-2', namorados: 'fla-2',
  carnevale: 'cover', barcelona: 'trip-barcelona', praga: 'trip-prague', lucerna: 'trip-lucerne2', titlis: 'trip-titlis',
  munique: 'trip-munich', inglaterra: 'trip-england', portugal: 'trip-lisbon-2', piquenique: 'together-1',
  jantar: 'together-7', selfies: 'together-4', aliancas: 'marriage-ring', aracoiaba: 'aquarela-sm', danca: 'together-8',
  passaporte: 'europe-map', quebranozes: 'ig-quebra-nozes', hofbrau: 'ig-hofbrau', espresso: 'ig-espresso', focaccia: 'ig-focaccia', formatura: 'together-5',
};

// ---------------------------------------------------------------------------
// QUIZ DO CASAL
// `answer` = índice da alternativa correta (0 = A, 1 = B, 2 = C, 3 = D).
// A nota no celular só aparece com o código mostrado no telão no final.
// ---------------------------------------------------------------------------
export const QUIZ = [
  { q: 'Em que ano os dois entraram na Unicamp?', options: ['2014', '2015', '2016', '2017'], answer: 2 },
  { q: 'Onde eles se conheceram de verdade?', options: ['Numa festa da Unicamp', 'Na comissão de formatura', 'No bandejão', 'Num app de namoro'], answer: 1 },
  { q: 'Qual filme eles viram no primeiro date?', options: ['Rei Leão', 'Frozen 2', 'Aladdin', 'Vingadores'], answer: 2 },
  { q: 'Como terminou o primeiro date?', options: ['Com um beijo e um fora', 'Com um pedido de namoro', 'Com os dois dormindo no cinema', 'Sem beijo nenhum'], answer: 0 },
  { q: 'O que aconteceu no segundo date (Homem-Aranha)?', options: ['Pedido de namoro', 'Briga feia', 'Nada', 'Beijo no metrô'], answer: 2 },
  { q: 'Qual filme eles viram no terceiro date?', options: ['A Bela e a Fera', 'A Pequena Sereia', 'Encanto', 'Moana'], answer: 1 },
  { q: 'Complete: “Flavinha, isso é…”', options: ['…amor?', '…pipoca doce?', '…um date?', '…o nosso filme?'], answer: 2 },
  { q: 'Onde a Fla roubou um beijo do Seiji?', options: ['No cinema', 'No metrô', 'No ônibus', 'Na praça de alimentação'], answer: 1 },
  { q: 'Em que dia começou o namoro?', options: ['14 de fevereiro de 2023', '12 de junho de 2022', '17 de julho de 2023', '5 de dezembro de 2023'], answer: 2 },
  { q: 'Para qual cidade o Seiji se mudou?', options: ['Porto', 'Lisboa', 'Coimbra', 'Madri'], answer: 1 },
  { q: 'Qual era a distância máxima entre os dois?', options: ['3.200 km', '5.400 km', '7.950 km', '11.000 km'], answer: 2 },
  { q: 'Em quantos países foi a viagem de outubro de 2024?', options: ['2', '3', '5', '7'], answer: 2 },
  { q: 'Que espetáculo eles assistiram juntos em dezembro de 2024?', options: ['O Fantasma da Ópera', 'O Quebra-Nozes', 'O Lago dos Cisnes', 'O Rei Leão'], answer: 1 },
  { q: 'Onde foi o pedido de casamento?', options: ['Nos canais de Veneza', 'Na Torre Eiffel', 'Em Lisboa', 'Na Sagrada Família'], answer: 0 },
  { q: 'Em que data foi o pedido?', options: ['17.07.2024', '25.12.2024', '14.02.2025', '05.12.2025'], answer: 2 },
  { q: 'No “Te amo 9”, de onde veio o 9?', options: ['Do 9º date', 'De um erro de digitação da Fla', 'Do dia do pedido', 'Do número da casa'], answer: 1 },
  { q: 'Quantos dias de namoro até o casamento?', options: ['365', '830', '1.237', '2.023'], answer: 2 },
  { q: 'No ensaio da dança: “Não me derruba!” — “Confia no…”', options: ['…noivo!', '…engenheiro!', '…DJ!', '…amor!'], answer: 1 },
  { q: 'As alianças são inspiradas em quê?', options: ['Na Torre de Pisa', 'No universo élfico', 'Nas ondas do mar', 'Em Veneza'], answer: 1 },
  { q: '“E agora, topa?” Qual foi a resposta no reencontro?', options: ['“Ano que vem, quem sabe!”', '“Deixa eu pensar…”', '“Agora sim!”', '“Só se tiver churros”'], answer: 2 },
];

// Tempo (segundos) que cada pergunta fica no telão
export const QUIZ_SECONDS = 20;

// ---------------------------------------------------------------------------
// STOP / ADEDONHA
// ---------------------------------------------------------------------------
export const STOP_CATEGORIES = [
  'Nome de gente',
  'Filme da Disney',
  'Cidade da Europa',
  'Comida de festa',
  'Drink do bar',
  'Programa de date',
  'Desculpa pra chegar atrasado',
  'Música pra pista',
];

// Letras que podem sair no sorteio (sem K, W, X, Y, Q…)
export const STOP_LETTERS = 'ABCDEFGHIJLMNOPRSTUV'.split('');
export const STOP_SECONDS = 90;

// ---------------------------------------------------------------------------
// FLA OU SEIJI? (plaquinhas) — diferentes do "Noiva ou noivo?" do jornal impresso
// ---------------------------------------------------------------------------
export const PADDLE_PROMPTS = [
  'Quem fica tonto primeiro na primeira dança?',
  'Quem vai sumir pro Lord Bar? (se sumir, procura no bar)',
  'Quem pula de susto no taiko?',
  'Quem chora primeiro no altar?',
  'Quem troca o sapato pelo chinelo primeiro?',
  'Quem chega primeiro na fila do churros?',
  'Quem fez mais planilha pro casamento?',
  'Quem diz “confia em mim” e erra o caminho?',
  'Quem sentiu mais saudade nos 7.950 km?',
  'Quem tirou mais fotos em Veneza?',
  'Quem escolhe o destino da próxima viagem?',
  'Quem perde o celular na festa?',
  'Quem pede “mais uma!” pra banda?',
  'Quem resolve o caça-palavras do jornal mais rápido?',
  'Quem dorme primeiro no avião?',
  'Quem manda áudio mais longo?',
  'Quem fica bravo com fome? (primeiro o lanche, depois o resto)',
  'Quem dança até as 2h da manhã?',
  'Quem subiria no letreiro da Unicamp de novo?',
  'Quem vai completar o passaporte primeiro?',
];

// Na revelação, o telão sorteia uma destas fotos
export const COUPLE = {
  fla: { name: 'Fla', color: '#c2577a', photos: ['fla-1', 'fla-2', 'fla-3', 'fla-4', 'fla-5'].map(photo) },
  seiji: { name: 'Seiji', color: '#3f6f8f', photos: ['seiji-1', 'seiji-2'].map(photo) },
};
export const BOTH_PHOTOS = ['together-3', 'together-4', 'together-2', 'trip-venice', 'trip-lisbon'].map(photo);

// ---------------------------------------------------------------------------
// LINHA DO TEMPO — na ordem certa. O celular embaralha.
// ---------------------------------------------------------------------------
export const TIMELINE = [
  { emoji: '🎓', title: 'Entram na Unicamp', when: '2016', story: 'Mesma universidade, mesmo ano. E nenhum dos dois sabia.' },
  { emoji: '📋', title: 'Comissão de formatura', when: 'Fim de 2019', story: 'Uma reunião por acaso que virou rotina — e virou calma no meio do caos.', photo: photo('together-6') },
  { emoji: '🧞', title: 'Primeiro date: Aladdin', when: 'Logo depois', story: 'Pediu um beijo. Ganhou um beijo. E levou um fora.' },
  { emoji: '🥂', title: 'Formatura', when: 'Anos depois', story: 'Hora de seguir em frente… e decidir morar em Lisboa.', photo: photo('seiji-2') },
  { emoji: '🕷️', title: 'Segundo date: Homem-Aranha', when: 'Em São Paulo', story: 'E nada aconteceu. Foi tranquilo.' },
  { emoji: '🧜‍♀️', title: 'Terceiro date: A Pequena Sereia', when: 'Uma semana depois', story: '“Flavinha, isso é um date?” — beijo rápido, filme, e um beijo roubado no metrô.', photo: photo('together-2') },
  { emoji: '💑', title: 'Começam a namorar', when: '17 de julho de 2023', story: '“E agora, topa?” — “Agora sim!”', photo: photo('together-3') },
  { emoji: '✈️', title: 'Seiji vai para Lisboa', when: '7.950 km', story: 'Dois anos de saudade. Vencemos a distância!', photo: photo('trip-lisbon') },
  { emoji: '🗺️', title: 'Eurotrip de outubro', when: 'Outubro de 2024', story: 'Portugal, Tchéquia, Alemanha, Suíça e Inglaterra — com caneca da Hofbräu no caminho.', photo: photo('ig-hofbrau') },
  { emoji: '🩰', title: 'O Quebra-Nozes', when: '07.12.2024', story: 'Uma noite de balé de Natal, juntinhos.', photo: photo('ig-quebra-nozes') },
  { emoji: '💍', title: 'Pedido em Veneza', when: '14.02.2025 · Dia dos Namorados', story: 'Em pleno Carnevale, nos canais do lugarzinho favorito dele no mundo. “SIIIIIM!”', photo: photo('marriage-2') },
  { emoji: '⛪', title: 'Um dia em Barcelona', when: '20.02.2025', story: 'Uma semana depois do pedido — e ficou um gostinho de quero mais.', photo: photo('trip-barcelona') },
  { emoji: '💒', title: 'O casamento!', when: '05.12.2026', story: 'Saint Jardin. Campinas na alma, comissão de formatura no espírito — e a mesma rota, agora para sempre.', photo: photo('aquarela-sm') },
];
