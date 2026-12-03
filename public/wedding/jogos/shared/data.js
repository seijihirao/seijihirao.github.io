// Conteúdo dos jogos — edite à vontade.
// Tudo aqui vem da nossa história (Fla & Seiji).

// Senha do telão (/jogos/admin/). É só uma trava pra ninguém abrir sem querer:
// qualquer pessoa que leia o código-fonte consegue ver.
export const ADMIN_PIN = '1402';

// ---------------------------------------------------------------------------
// CATÁLOGO (página inicial dos jogos) — ordem = ordem de exibição
// mode: 'telao' (joga junto com o telão) ou 'livre' (no seu ritmo)
// ---------------------------------------------------------------------------
export const CATALOG = [
  {
    id: 'bingo', href: 'bingo.html', emoji: '🎱', cover: 'assets/covers/bingo.jpg',
    title: 'Bingo da Nossa História', mode: 'telao', time: '~20 min',
    blurb: 'Sua cartela é única, com 24 momentos da nossa história. O telão sorteia — você marca.',
    how: ['Abra sua cartela antes do sorteio', 'Toque no momento quando ele aparecer no telão', 'Fechou uma linha? Aperte BINGO e mostre seu código'],
  },
  {
    id: 'quiz', href: 'quiz.html', emoji: '❓', cover: 'assets/covers/quiz.jpg',
    title: 'Quiz do Casal', mode: 'telao', time: '~10 min',
    blurb: 'Quanto você sabe sobre a Fla e o Seiji? Do Aladdin até Veneza.',
    how: ['Responda cada pergunta junto com o telão', 'Não dá pra trocar a resposta!', 'No final, digite o código do telão para ver sua nota'],
  },
  {
    id: 'flaouseiji', href: 'flaouseiji.html', emoji: '🙋', cover: 'assets/covers/flaouseiji.jpg',
    title: 'Fla ou Seiji?', mode: 'telao', time: '~10 min',
    blurb: 'Quem chega atrasado? Quem chora em filme? Seu celular vira plaquinha.',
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
    blurb: 'Coloque a nossa história em ordem, da Unicamp ao altar. Valendo tempo!',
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
  { id: 'comissao', emoji: '📋', label: 'Comissão de formatura', story: 'No fim de 2019, sem querer, o Seiji foi parar numa reunião da comissão de formatura… e ficou.' },
  { id: 'reuniao', emoji: '🚪', label: 'Entrou sem querer', story: 'Ninguém convidou. Ele só apareceu na reunião errada (ou certa).' },
  { id: 'caos', emoji: '🌀', label: 'Vida caótica', story: 'Estudava de manhã, trabalhava à tarde, estudava à noite e trabalhava no tempo que sobrava.' },
  { id: 'calma', emoji: '🍃', label: 'A calma dela', story: 'No meio da loucura toda, estar perto da Fla trazia uma calma impossível de explicar.' },
  { id: 'voz', emoji: '🎶', label: 'A voz da Fla', story: 'A voz, o jeito… alguma coisa nela fazia tudo parecer mais tranquilo.' },
  { id: 'aladdin', emoji: '🧞', label: 'Aladdin', story: 'Primeiro date: cinema, Aladdin.' },
  { id: 'pediubeijo', emoji: '🙏', label: 'Pediu um beijo', story: 'No fim do primeiro date, ele criou coragem e pediu um beijo.' },
  { id: 'fora', emoji: '💔', label: 'Levou um fora', story: 'Ganhou um beijo. E levou um fora. No mesmo date.' },
  { id: 'tresanos', emoji: '⏳', label: '3 anos sem esquecer', story: 'Passou os três anos seguintes tentando seguir a vida — e nunca esqueceu.' },
  { id: 'formatura', emoji: '🥂', label: 'Formatura', story: 'Se formaram. E ele aceitou que precisava seguir em frente.' },
  { id: 'portugal', emoji: '🇵🇹', label: 'Portugal', story: 'A escolha que mudou tudo: ir morar em Portugal.' },
  { id: 'denovo', emoji: '🔁', label: 'Tentar de novo', story: 'Justamente na época de ir embora, resolveram tentar de novo.' },
  { id: 'sampa', emoji: '🏙️', label: 'São Paulo', story: 'O segundo date foi quase uma repetição do primeiro — só que formados e em São Paulo.' },
  { id: 'aranha', emoji: '🕷️', label: 'Homem-Aranha', story: 'Segundo date: Homem-Aranha no cinema.' },
  { id: 'nada', emoji: '😶', label: '“E nada aconteceu”', story: 'Segundo date: nada aconteceu. Foi tranquilo. Tão tranquilo que teve terceiro.' },
  { id: 'umasemana', emoji: '📅', label: 'Uma semana depois', story: 'O terceiro date veio só uma semana depois do segundo.' },
  { id: 'sereia', emoji: '🧜‍♀️', label: 'A Pequena Sereia', story: 'Terceiro date: A Pequena Sereia.' },
  { id: 'isso-e-date', emoji: '❓', label: '“Flavinha, isso é um date?”', story: 'A pergunta mais importante da história: “Flavinha, isso é um date?”' },
  { id: 'beijorapido', emoji: '⚡', label: 'Beijo rápido', story: 'Depois da pergunta, rolou um beijo. Rápido. E depois, o filme.' },
  { id: 'metro', emoji: '🚇', label: 'Metrô', story: 'Depois do filme, no metrô…' },
  { id: 'roubou', emoji: '😘', label: 'Beijo roubado', story: '…a Fla roubou outro beijo dele e aceitou se ver de novo.' },
  { id: 'cinema', emoji: '🍿', label: 'Pipoca no cinema', story: 'Três dates, três filmes. Essa história tem muita pipoca.' },
  { id: 'doismeses', emoji: '🗓️', label: 'Namoro 2 meses antes', story: 'A decisão mais louca: começar a namorar apenas dois meses antes de ele ir para Portugal.' },
  { id: '3000km', emoji: '🌍', label: '+3.000 km', story: 'Mais de 3.000 quilômetros de distância entre os dois.' },
  { id: 'doisanos', emoji: '📱', label: 'Quase 2 anos à distância', story: 'Quase dois anos de namoro à distância. Até que ele não aguentou.' },
  { id: 'volta', emoji: '🧳', label: 'Planejou a volta', story: 'Ele planejou a volta pro Brasil.' },
  { id: 'viagem', emoji: '🎒', label: 'Viagem pela Europa', story: 'Antes de voltar, uma última viagem pela Europa.' },
  { id: 'veneza', emoji: '🛶', label: 'Veneza', story: 'Veneza: o lugarzinho favorito dele no mundo.' },
  { id: 'favorito', emoji: '📍', label: 'Lugar favorito no mundo', story: 'Ele queria mostrar pra Fla o lugar de que ele mais gosta no mundo.' },
  { id: 'namorados', emoji: '💘', label: 'Dia dos Namorados', story: 'Sem saber de nada, marcou a viagem justamente para o Dia dos Namorados.' },
  { id: 'casanova', emoji: '🎭', label: '300 anos de Casanova', story: 'No aniversário de 300 anos de Casanova, o maior conquistador de Veneza.' },
  { id: 'evento', emoji: '🎆', label: 'Festa na cidade toda', story: 'Um evento gigantesco tomando a cidade inteira.' },
  { id: 'destino', emoji: '✨', label: 'Destino', story: 'Talvez aquilo não fosse só coincidência. Parecia coisa do destino.' },
  { id: 'pedido', emoji: '💍', label: 'O pedido', story: 'Foi ali, em Veneza, que ele pediu a Fla em casamento. E ela disse sim!' },
  { id: 'campinas', emoji: '🌳', label: 'Campinas na alma', story: 'O casamento tem um pouco de Campinas na alma.' },
  { id: 'espirito', emoji: '🎊', label: 'Espírito de comissão', story: 'E a comissão de formatura no espírito: uma festa tão divertida quanto a que organizaram juntos.' },
  { id: 'jornada', emoji: '🚀', label: 'Nova jornada', story: 'O começo da vida juntos e de uma nova jornada.' },
  { id: 'apelidos', emoji: '🌸', label: 'Flávia, Flavinha, Fla', story: 'Flávia. Flavinha. Fla.' },
];

export const BINGO_CENTER = { emoji: '💞', label: 'Fla & Seiji' };

// ---------------------------------------------------------------------------
// QUIZ DO CASAL
// `answer` = índice da alternativa correta (0 = A, 1 = B, 2 = C, 3 = D).
// O celular dos convidados NÃO usa `answer`: ele só descobre o gabarito com o
// código mostrado no telão no final.
// ---------------------------------------------------------------------------
export const QUIZ = [
  { q: 'Em que ano os dois entraram na Unicamp?', options: ['2014', '2015', '2016', '2017'], answer: 2 },
  { q: 'Onde eles se conheceram de verdade?', options: ['Numa festa da Unicamp', 'Na comissão de formatura', 'No bandejão', 'No Tinder'], answer: 1 },
  { q: 'Qual filme eles viram no primeiro date?', options: ['Rei Leão', 'Frozen 2', 'Aladdin', 'Vingadores'], answer: 2 },
  { q: 'Como terminou o primeiro date?', options: ['Com um beijo e um fora', 'Com um pedido de namoro', 'Com os dois dormindo no cinema', 'Sem beijo nenhum'], answer: 0 },
  { q: 'Quanto tempo o Seiji passou sem conseguir esquecer a Fla?', options: ['Seis meses', 'Um ano', 'Três anos', 'Dez anos'], answer: 2 },
  { q: 'Qual filme eles viram no segundo date?', options: ['Homem-Aranha', 'Batman', 'Toy Story', 'Barbie'], answer: 0 },
  { q: 'O que aconteceu no segundo date?', options: ['Pedido de namoro', 'Briga feia', 'Nada', 'Beijo no metrô'], answer: 2 },
  { q: 'Qual filme eles viram no terceiro date?', options: ['A Bela e a Fera', 'A Pequena Sereia', 'Encanto', 'Moana'], answer: 1 },
  { q: 'Complete: “Flavinha, isso é…”', options: ['…amor?', '…pipoca doce?', '…um date?', '…o nosso filme?'], answer: 2 },
  { q: 'Onde a Fla roubou um beijo do Seiji?', options: ['No cinema', 'No metrô', 'No ônibus', 'Na praça de alimentação'], answer: 1 },
  { q: 'Quanto tempo antes da mudança para Portugal eles começaram a namorar?', options: ['Duas semanas', 'Dois meses', 'Seis meses', 'Um ano'], answer: 1 },
  { q: 'Quanta distância separou os dois durante o namoro?', options: ['+300 km', '+1.000 km', '+3.000 km', '+30.000 km'], answer: 2 },
  { q: 'Por quanto tempo namoraram à distância?', options: ['Quase seis meses', 'Quase um ano', 'Quase dois anos', 'Quase cinco anos'], answer: 2 },
  { q: 'Em que cidade foi o pedido de casamento?', options: ['Lisboa', 'Paris', 'Praga', 'Veneza'], answer: 3 },
  { q: 'Que aniversário a cidade comemorava no dia do pedido?', options: ['300 anos de Casanova', '500 anos da gôndola', '100 anos do Carnaval', '200 anos de Vivaldi'], answer: 0 },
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
  'Programa de date',
  'Presente de casamento',
  'Desculpa pra chegar atrasado',
  'Algo de Campinas ou da Unicamp',
];

// Letras que podem sair no sorteio (sem K, W, X, Y, Q…)
export const STOP_LETTERS = 'ABCDEFGHIJLMNOPRSTUV'.split('');
export const STOP_SECONDS = 90;

// ---------------------------------------------------------------------------
// FLA OU SEIJI? (plaquinhas)
// ---------------------------------------------------------------------------
export const PADDLE_PROMPTS = [
  'Quem chega atrasado?',
  'Quem chora em filme da Disney?',
  'Quem dorme primeiro no cinema?',
  'Quem é mais organizado?',
  'Quem cozinha melhor?',
  'Quem gasta mais?',
  'Quem pede desculpas primeiro depois de uma briga?',
  'Quem é mais ciumento?',
  'Quem esquece datas importantes?',
  'Quem planejou mais o casamento?',
  'Quem acorda de mau humor?',
  'Quem é mais romântico?',
  'Quem dança melhor?',
  'Quem é mais teimoso?',
  'Quem se perde mais fácil numa cidade nova?',
  'Quem manda mais mensagem no dia?',
  'Quem é o mais engraçado?',
  'Quem vai chorar primeiro no altar?',
  'Quem escolhe o filme?',
  'Quem disse “eu te amo” primeiro?',
];

export const COUPLE = {
  fla: { name: 'Fla', color: '#c2577a', photo: new URL('../../assets/fla-1.jpg', import.meta.url).href },
  seiji: { name: 'Seiji', color: '#3f6f8f', photo: new URL('../../assets/seiji-1.webp', import.meta.url).href },
};

// ---------------------------------------------------------------------------
// LINHA DO TEMPO — na ordem certa. O celular embaralha.
// ---------------------------------------------------------------------------
export const TIMELINE = [
  { emoji: '🎓', title: 'Entram na Unicamp', when: '2016', story: 'Mesma universidade, mesmo ano. E nenhum dos dois sabia.' },
  { emoji: '📋', title: 'Comissão de formatura', when: 'Fim de 2019', story: 'Uma reunião por acaso que virou rotina — e virou calma no meio do caos.' },
  { emoji: '🧞', title: 'Primeiro date: Aladdin', when: 'Logo depois', story: 'Pediu um beijo. Ganhou um beijo. E levou um fora.' },
  { emoji: '🥂', title: 'Formatura', when: 'Três anos depois', story: 'Hora de seguir em frente… e decidir ir para Portugal.' },
  { emoji: '🕷️', title: 'Segundo date: Homem-Aranha', when: 'Em São Paulo', story: 'E nada aconteceu. Foi tranquilo.' },
  { emoji: '🧜‍♀️', title: 'Terceiro date: A Pequena Sereia', when: 'Uma semana depois', story: '“Flavinha, isso é um date?” — beijo rápido, filme, e um beijo roubado no metrô.' },
  { emoji: '💑', title: 'Começam a namorar', when: 'Dois meses antes da mudança', story: 'A decisão mais louca das nossas vidas.' },
  { emoji: '✈️', title: 'Seiji vai para Portugal', when: '+3.000 km', story: 'Quase dois anos de namoro à distância.' },
  { emoji: '💍', title: 'Pedido em Veneza', when: 'Dia dos Namorados', story: 'Nos 300 anos de Casanova, no lugarzinho favorito dele no mundo.' },
  { emoji: '💒', title: 'O casamento!', when: 'Agora', story: 'Campinas na alma, comissão de formatura no espírito — e uma nova jornada.' },
];
