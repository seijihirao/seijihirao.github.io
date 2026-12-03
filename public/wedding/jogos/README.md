# Jogos do pré-casamento (Fla & Seiji)

Hub de jogos 100% estático: sem backend. Cada convidado digita o nome e recebe um
código de 5 letras salvo no `localStorage` do celular. O telão (`/admin/`) recalcula
tudo a partir desse código, então dá pra conferir vencedores sem servidor.

- Convidados: `seiji.life/wedding/jogos/` — **um álbum de recortes que vira as páginas** (página única). Cada jogo é uma página do álbum; “abrir o jogo” puxa uma folha solta com o jogo. Link direto: `./#bingo`, `./#quiz`, `./#flaouseiji`, `./#stop`, `./#linha` (os antigos `bingo.html` etc. redirecionam). Textos em `CATALOG` (`shared/data.js`); capas em `assets/covers/` (640px)
- Telão: `seiji.life/wedding/jogos/admin/` (sem senha; o link não aparece para os convidados)

Atalhos no telão: `F` tela cheia · `Esc` volta ao painel · `espaço` ação principal.

| Jogo | Celular | Telão | Como confere |
|---|---|---|---|
| Bingo da Nossa História | cartela 5×5 única (gerada do código) | roleta que sorteia momentos da história | digite o código no telão → ele regenera a cartela e checa (linha / 4 cantos / cheia) |
| Quiz do Casal | responde junto com o telão | pergunta + cronômetro + revelação | no fim o telão mostra um código que libera o gabarito; celular gera comprovante |
| Fla ou Seiji? | celular vira plaquinha colorida em tela cheia | pergunta, 3-2-1, noivos revelam (F / S / D) com foto | placar no próprio celular |
| Stop | escolhe a letra, preenche, se autopontua 10/5/0 | sorteio da letra, categorias, cronômetro e STOP | comprovante do total |
| Linha do Tempo | ordenar 10 momentos, valendo tempo, 1 tentativa | revela a história passo a passo | comprovante (acertos + segundos) |
| Roleta de Convidados | — | cole a lista de nomes e gire | — |

Comprovantes: no painel do telão, "Conferir comprovante" (jogo + código + pontuação + comprovante).

## Editar conteúdo

Tudo em `shared/data.js`: itens do bingo, perguntas do quiz (`answer` = índice certo),
categorias do Stop, perguntas do "Fla ou Seiji?" e a linha do tempo.
Não mude os `id` do bingo depois que os convidados abrirem as cartelas.

Observação: é tudo honestidade. Quem abrir o código-fonte consegue ver o gabarito.

## Antes da festa

Teste no celular e no computador do telão. Peça para ninguém usar aba anônima
(o progresso fica no navegador). Estado do telão também fica no `localStorage`
daquele computador, então recarregar a página não perde o sorteio.

## Visual e efeitos

- **DaisyUI 4** + Tailwind (CDN) com o tema `fla` (`shared/games.css`, `shared/tw.js`) — mesmas fontes e cores do site do casamento.
- **p5.js** (`shared/p5fx.js`): pétalas e corações no fundo, explosão de corações nas comemorações, mural de polaroides no QR gigante (`admin/entrar.html`) e a roleta de nomes.
- **Fotos**: versões leves em `assets/photos/` (geradas de `wedding/assets` com `sips -Z 560`). O mural, os momentos do bingo (`BINGO_PHOTOS`), a revelação do Fla ou Seiji e a linha do tempo usam essas fotos — edite em `shared/data.js`.

## Álbum (página dos convidados)

- `index.html` monta as 12 páginas (capa dura, folha de guarda com o nome, mapa “A mesma rota”, colagem, sumário, 5 jogos, colagem final, contracapa) e usa **StPageFlip** (`page-flip`, MIT) para virar as páginas no computador (duas por vez). No celular (≤700px) o livro vira uma rolagem lateral nativa com scroll-snap (`makePager`, mesma API) — o virar-página redesenha tudo a cada quadro e travava; lá a textura de papel é PNG (`assets/*-noise.png`) em vez de filtro SVG.
- Recortes em `shared/album.js` + `shared/album.css`: `photo({ src, x, y, w, r, kind, cap, tape })` com `kind` = `polaroid`, `zigzag` (tesoura de picotar), `torn` (rasgada com borda branca), `raw` (rasgada), `heart`, `circle`; `ransom()` faz títulos com letras de revista. Posições em % da página — para mexer na colagem é só trocar `x`, `y`, `w`, `r`.
- Os jogos ficam em `games/*.js` (`mount(root, player)`), carregados só quando abertos.

## Link direto de cada jogo

- Âncora: `/wedding/jogos/#bingo` (também `#quiz`, `#flaouseiji`, `#stop`, `#linha`) abre o álbum já com o jogo aberto (pede o nome antes, se preciso).
- Atalho curto: `/wedding/jogos/bingo/` etc. (pastas com um `index.html` que redireciona para a âncora).
- No telão de cada jogo há um QR pequeno na barra de baixo apontando para a âncora; **Q** mostra o QR gigante (`gameQr()` em `admin/screen.js`).
