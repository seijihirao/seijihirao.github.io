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
    blurb: 'Do letreiro da Unicamp aos canais de Veneza: sua cartela é única. O telão sorteia, você marca.',
    how: ['Abra sua cartela antes do sorteio', 'Toque no momento quando ele aparecer no telão', 'Fechou uma linha? Aperte BINGO e mostre seu código'],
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
// Cada cartela usa 24 destes itens (o centro é livre). Mantenha pelo menos 30.
// `id` nunca deve mudar depois que os convidados gerarem as cartelas.
// ---------------------------------------------------------------------------
export const BINGO_ITEMS = [
  { id: 'unicamp', emoji: '🎓', label: 'Unicamp 2016', story: 'Os dois entraram na Unicamp em 2016 — e levaram mais de três anos para se conhecer de verdade.' },
  { id: 'letreiro', emoji: '🧗', label: 'Escalou o letreiro da Unicamp', story: '“Noivo é visto escalando o letreiro da Unicamp.” Testemunhas afirmam que ele subiu para ver se ela vinha.' },
  { id: 'comissao', emoji: '📋', label: 'Comissão de formatura', story: 'No fim de 2019, sem querer, o Seiji foi parar numa reunião da comissão de formatura… e ficou.' },
  { id: 'caos', emoji: '🌀', label: 'Vida caótica', story: 'Estudava de manhã, trabalhava à tarde, estudava à noite e trabalhava no tempo que sobrava.' },
  { id: 'calma', emoji: '🍃', label: 'A calma dela', story: 'No meio da loucura toda, a voz e o jeito da Fla faziam tudo parecer mais tranquilo.' },
  { id: 'aladdin', emoji: '🧞', label: 'Aladdin', story: 'Primeiro date: cinema, Aladdin.' },
  { id: 'fora', emoji: '💔', label: 'Um beijo e um fora', story: 'Pediu um beijo. Ganhou um beijo. E levou um fora. No mesmo date.' },
  { id: 'tresanos', emoji: '⏳', label: '3 anos sem esquecer', story: 'Passou os três anos seguintes tentando seguir a vida — e nunca esqueceu.' },
  { id: 'formatura', emoji: '🥂', label: 'Formatura', story: 'Da organização da festa de formatura… à organização do casamento.' },
  { id: 'topa', emoji: '💬', label: '“E agora, topa?”', story: '“E agora, topa?” — “Ano que vem, quem sabe!”… até o dia do “Agora sim!”' },
  { id: 'lisboa', emoji: '🇵🇹', label: 'Lisboa', story: 'A escolha que mudou tudo: ir morar em Lisboa.' },
  { id: 'denovo', emoji: '🔁', label: 'Tentar de novo', story: 'Um reencontro às vésperas da mudança para Portugal.' },
  { id: 'aranha', emoji: '🕷️', label: 'Homem-Aranha', story: 'Segundo date, já formados e em São Paulo: Homem-Aranha no cinema.' },
  { id: 'nada', emoji: '😶', label: '“E nada aconteceu”', story: 'Segundo date: nada aconteceu. Foi tranquilo. Tão tranquilo que teve terceiro.' },
  { id: 'sereia', emoji: '🧜‍♀️', label: 'A Pequena Sereia', story: 'Terceiro date, uma semana depois: A Pequena Sereia.' },
  { id: 'isso-e-date', emoji: '❓', label: '“Flavinha, isso é um date?”', story: 'A pergunta mais importante da história: “Flavinha, isso é um date?” E rolou um beijo rápido.' },
  { id: 'metro', emoji: '🚇', label: 'Beijo roubado no metrô', story: 'Depois do filme, no metrô, a Fla roubou outro beijo — e aceitou se ver de novo.' },
  { id: 'dia17', emoji: '📆', label: '17 de julho de 2023', story: '“Vaga ocupada desde 17 de julho de 2023.” Começa o namoro.' },
  { id: 'doismeses', emoji: '🗓️', label: 'Namoro 2 meses antes', story: 'A decisão mais louca: começar a namorar dois meses antes da mudança para Portugal.' },
  { id: 'km', emoji: '🌍', label: '7.950 km', story: 'São Paulo ↔ Lisboa: 7.950 km de distância máxima. Vencemos a distância!' },
  { id: 'saudade', emoji: '📱', label: '2 anos de saudade', story: 'Dois anos de namoro à distância. “Troca-se distância por convivência diária.”' },
  { id: 'volta', emoji: '🧳', label: 'Planejou a volta', story: 'Ele não aguentou: planejou a volta pro Brasil.' },
  { id: 'sagrada', emoji: '⛪', label: 'Antes da Sagrada Família', story: 'Casamos antes da Sagrada Família ficar pronta.' },
  { id: 'veneza', emoji: '🛶', label: 'Veneza', story: 'Veneza: o lugarzinho favorito do Seiji no mundo.' },
  { id: 'namorados', emoji: '💘', label: 'Dia dos Namorados', story: 'Sem saber de nada, ele marcou a viagem justamente para o Dia dos Namorados.' },
  { id: 'casanova', emoji: '🎭', label: '300 anos de Casanova', story: 'A cidade inteira em festa pelos 300 anos de Casanova. Coincidência? Destino.' },
  { id: 'pedido', emoji: '💍', label: 'Pedido nos canais', story: 'Um pedido nos canais de Veneza. E ela disse sim!' },
  { id: 'aliancas', emoji: '🧝', label: 'Alianças élficas', story: 'Alianças inspiradas no universo élfico.' },
  { id: 'dias', emoji: '💯', label: '1.237 dias de namoro', story: '1.237 dias de namoro, 4 anos de insistência, 2 anos de saudade e 1 sim para sempre.' },
  { id: 'bug', emoji: '🐞', label: 'Sem nenhum bug', story: 'Ela cuida de gente, ele cuida de código. O projeto: cuidar um do outro sem nenhum bug.' },
  { id: 'engenheiro', emoji: '🛠️', label: '“Confia no engenheiro!”', story: '“Não me derruba!” — “Confia no engenheiro!” (ensaio do levantamento da primeira dança)' },
  { id: 'terraco', emoji: '💃', label: 'Ensaio no terraço', story: '“Aqui ninguém vê a gente ensaiar.” — “Perfeito. Sem plateia!”' },
  { id: 'chinelo', emoji: '🩴', label: '“Chinelo não se negocia”', story: 'Regra número um da festa: chinelo não se negocia.' },
  { id: 'saintjardin', emoji: '🌿', label: 'Saint Jardin', story: 'Onde o sim acontece: Saint Jardin, Araçoiaba da Serra, 05.12.' },
  { id: 'taiko', emoji: '🥁', label: 'Taiko', story: 'Às 20h, taiko na festa. Segura o susto!' },
  { id: 'churros', emoji: '🥖', label: 'Churros às 22h', story: 'Às 22h tem churros. Fila organizada, por favor.' },
  { id: 'passaporte', emoji: '🛂', label: 'Passaporte do casamento', story: '“Válido até: para sempre.” Sete carimbos pra completar na festa.' },
  { id: 'campinas', emoji: '🌳', label: 'Campinas na alma', story: 'Um pouco de Campinas na alma.' },
  { id: 'espirito', emoji: '🎊', label: 'Espírito de comissão', story: 'E a comissão de formatura no espírito: uma festa tão divertida quanto a que organizaram juntos.' },
  { id: 'nagahama', emoji: '🏷️', label: 'Nagahama Hirao', story: 'A partir de agora, os dois são Nagahama Hirao.' },
  { id: 'apelidos', emoji: '🌸', label: 'Flávia, Flavinha, Fla', story: 'Flávia. Flavinha. Fla.' },
];

export const BINGO_CENTER = { emoji: '💞', label: 'Fla & Seiji' };

// Foto que aparece no telão quando o momento é sorteado (opcional)
export const BINGO_PHOTOS = {
  veneza: 'trip-venice', pedido: 'marriage-2', aliancas: 'marriage-ring', sagrada: 'trip-barcelona',
  lisboa: 'trip-lisbon', km: 'fla-1', saudade: 'trip-lisbon-2', namorados: 'marriage-1', casanova: 'cover',
  saintjardin: 'aquarela-sm', passaporte: 'europe-map', denovo: 'together-2', calma: 'together-6',
  campinas: 'together-1', apelidos: 'fla-4', volta: 'trip-munich', dia17: 'together-3', dias: 'together-5',
  bug: 'together-4', terraco: 'together-8', engenheiro: 'trip-titlis2', espirito: 'together-7',
  tresanos: 'seiji-2', nagahama: 'trip-lucerne2', topa: 'trip-prague', doismeses: 'trip-england',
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
  { q: 'Onde foi o pedido de casamento?', options: ['Nos canais de Veneza', 'Na Torre Eiffel', 'Em Lisboa', 'Na Sagrada Família'], answer: 0 },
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
  { emoji: '💍', title: 'Pedido em Veneza', when: 'Dia dos Namorados', story: 'Nos 300 anos de Casanova, nos canais do lugarzinho favorito dele no mundo.', photo: photo('marriage-2') },
  { emoji: '💒', title: 'O casamento!', when: '05.12.2026', story: 'Saint Jardin. Campinas na alma, comissão de formatura no espírito — e a mesma rota, agora para sempre.', photo: photo('aquarela-sm') },
];
