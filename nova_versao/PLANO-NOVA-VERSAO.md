# Nova versão do Arantes — avaliação inicial (01/12/2026)

Ponto de partida: o site publicado (`../index.html`) e o manual de marca
(`Factory-sites/documentacao/arantes/manual-de-marca.md`). A análise de movimento seguiu a skill
`find-animation-opportunities` (Emil Kowalski). Ela aceita poucas sugestões: cada uma precisa ter um propósito,
uma frequência de uso que justifique o movimento, caber no tempo e não atrapalhar a leitura.

## 1. O que o site original já faz (e deve ser mantido)

| Recurso | Onde | Valores |
|---|---|---|
| Entrada dos textos (sobem 16 px) | `[data-reveal]`, `index.html:658` | 700 ms, `--ease-out` |
| Título do hero entra palavra a palavra | script, `index.html:1240` em diante | 60 ms entre linhas |
| Cortina nas fotos (de baixo para cima e zoom de 1,08 para 1) | `[data-curtain]`, `index.html:671` | 1100 ms, `--ease-in-out` |
| Acordeão das dúvidas (fecha mais rápido do que abre) | `index.html:555` | 200 ms / 260 ms |
| Menu mobile em tela cheia | `index.html:249` | 160 ms / 240 ms |
| Botões encolhem ao toque | `.btn:active` | 97 %, 140 ms |
| Hover só em mouse | `@media (hover: hover) and (pointer: fine)` | 220 ms |
| CTA fixo no celular | `.sticky-cta` | some no hero e no agendamento |
| Menos movimento respeitado | `prefers-reduced-motion` | só desvanecimento de 200 ms |

Conclusão: o movimento do original já está bem calibrado. A nova versão não precisa de **mais** animação, e
sim de **recursos novos** com movimento que tenha função.

## 2. Oportunidades aprovadas no filtro

Ordenadas pelo ganho que trazem. Tokens existentes: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`,
`--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`. Token novo: `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`.

| # | Onde | Hoje | Propósito | Frequência | Movimento proposto |
|---|---|---|---|---|---|
| 1 | Botões "Agendar avaliação" | Levam à âncora `#agendar`; o botão final está desativado | Continuidade espacial + feedback | Ocasional | **Pré-agendamento em gaveta** (recurso novo). No celular, uma gaveta sobe de baixo: `translateY(100%)` → `0`, 400 ms `--ease-drawer`; fecha em 250 ms. Pode ser arrastada para fechar: fecha se passar de 30 % da altura ou se a velocidade passar de 0,11 px/ms, e volta com mola se não passar. No desktop, um painel lateral entra da direita, 360 ms `--ease-drawer`. São 3 passos (o que incomoda na pele → melhor período → nome), com troca `opacity` + `translateX(12px)`, 220 ms `--ease-out`. No fim, um ✓ desenhado com `stroke-dashoffset`, 400 ms. O ✓ é o único momento de "encanto", porque acontece uma vez. Com menos movimento: só desvanecimento de 200 ms. |
| 2 | Método (`index.html:798`) | Três passos estáticos | Explicação | Rara (página de apresentação) | **Linha do tempo de 12 meses guiada pela rolagem.** Um fio vertical em `--color-primary` preenche a lista: `scaleY(0)` → `1`, com `transform-origin: top` e `animation-timeline: view()` (CSS puro, sem JS). O número do passo passa de sálvia para petróleo quando o passo entra na tela (cor, 220 ms). Em navegadores sem suporte (`@supports not (animation-timeline: view())`) o fio aparece já cheio. Com menos movimento, também. |
| 3 | Tratamentos (`index.html:825`) | Seis linhas que levam todas a `#agendar` | Indicação de estado | Ocasional | **Linhas que abrem com os detalhes do tratamento**: para quem é, número de sessões e recuperação. Mesmo mecanismo do acordeão das dúvidas (`grid-template-rows` 0fr → 1fr, 260 ms ao abrir e 200 ms ao fechar), com a seta virando 90°. No desktop, a foto ao lado troca conforme a linha com mouse ou foco: desvanecimento de 220 ms e zoom de 1,02 para 1, só com `(hover: hover) and (pointer: fine)`. São necessárias 3 fotos, uma por família: injetáveis, tecnologias e skincare. |
| 4 | Navegação entre `index.html` e `privacidade.html` | Troca seca de página | Evitar mudança brusca | Rara | **View Transitions entre páginas**: `@view-transition { navigation: auto; }`. O cabeçalho fica parado (`view-transition-name: header`) e o conteúdo desvanece em 220 ms. São 10 linhas de CSS, e navegadores sem suporte simplesmente ignoram. |
| 5 | Hero (opcional) | Foto parada | Encanto (primeira visita) | Rara | **Vídeo curto em loop** no lugar da foto: 6 s, sem som, com movimento mínimo (luz da janela, cortina). Leva `poster` com a foto e botão de pausa, exigido pela WCAG 2.2.2 para movimento acima de 5 s. Com menos movimento, mostra só a foto. Tamanho máximo de 1,5 MB. Pode ser gerado no Google Flow a partir da foto do hero (prompt na seção 5). |

## 3. Rejeitadas (e por quê)

- **Parallax nas fotos da clínica** (`index.html:967`). Rejeitado por falta de propósito: seria só decoração, e as
  fotos já entram com cortina. Duas animações na mesma imagem ficam pesadas para uma marca sóbria.
- **Contadores animados** ("16 anos", "3 dermatologistas"). Rejeitado porque é um dado para ler e o número
  correndo não acrescenta nada. Além disso, destoa do tom editorial.
- **Carrossel automático de depoimentos.** Rejeitado porque atrapalha: o texto se move enquanto a paciente lê.
- **Cabeçalho que some ao rolar para baixo.** Rejeitado porque esconde o botão de agendar justamente no meio da leitura.
- **Antes e depois com arrasto.** Rejeitado pela regra do projeto. Num modelo fictício, mostrar "resultado" seria
  propaganda enganosa, e publicidade médica com antes e depois exige cuidado com as regras do CFM.
- **Foto que segue o mouse nos tratamentos.** Rejeitado porque o público (35 a 60 anos) usa mais o celular, onde
  não existe hover. A versão útil é a nº 3.

## 4. Imagens gratuitas (Unsplash, licença de uso comercial livre)

Conferidas visualmente em 01/12/2026. Só duas combinam com o manual (fundo claro e tons neutros).

| Uso sugerido | Foto | Autor | Observação |
|---|---|---|---|
| Hero (alternativa à atual) | [LpPlJjqSeVA](https://unsplash.com/photos/LpPlJjqSeVA) | Abigail Boone | Mulher de cabelo grisalho longo, rindo, sobre fundo branco. Combina com a paleta Papel; tem mais emoção que a foto atual. |
| Fundo/textura (gaveta, CTA claro) | [sFGj4Lj1un8](https://unsplash.com/photos/sFGj4Lj1un8) | Logan Voss | Linho bege-acinzentado, próximo de `#E9E7E1`. |

Descartadas na conferência: `yp8R_PT0wHU` e `FgUqjUJ141U` (fundos coloridos, fora da paleta), `NkYcVgLf1O8`
(idade acima do público), `P3uik17Dx-0` (cara de escritório), `oSHy8iUzMRk` e `xTaOPMa6wAE` (tom laranja/amarelo).

## 5. Prompts para o Google Flow

Se a imagem for gerada por IA, a documentação e as peças comerciais devem dizer isso. Não chame de "foto real".

**Hero, vertical 4:5 (celular e desktop):**

> Editorial portrait photograph of a Brazilian woman in her early fifties, natural salt-and-pepper hair loosely
> tied back, minimal makeup, real skin texture with fine lines visible, calm and confident expression, looking
> slightly away toward a tall window. She wears an ivory linen shirt. Quiet bright room with warm off-white
> plaster walls (#F5F3EE) and a hint of muted sage green (#8A9788) in the background. Soft diffused morning
> daylight from the left, gentle shadows, low contrast. 85mm lens, f/2.8, shallow depth of field, medium-format
> film look, subtle grain, desaturated neutral palette. Subject on the right third, empty wall on the left.
> No glamour retouching, no heavy jewelry, no text, no logos. Vertical 4:5.

**Variação horizontal 16:9 (og-image e desktop largo):** use o mesmo prompt e troque o final por
`Wide 16:9 composition, subject on the right, generous empty wall space on the left for a headline.`

**Detalhe de tratamentos (3 imagens, uma por família):**

> Minimal still life photograph on natural beige linen (#E9E7E1): [A] a small clear glass vial and a
> folded white towel / [B] a sleek matte white skincare device resting on linen / [C] a small amber glass
> bottle and a ceramic dish with a dab of white cream. Soft window light from the left, muted sage and deep
> petrol green (#1E3430) accents, editorial, calm, lots of negative space. No hands, no text, no brand labels.
> Vertical 3:4.

**Vídeo do hero (opcional, item 5), no Flow a partir da imagem do hero:**

> Subtle cinemagraph: the woman stays almost still, breathing gently; sheer curtain moves slightly in the
> breeze; window light shifts softly across the wall. Static camera, no zoom, no cuts. 6 seconds, seamless loop.

## 6. Situação (01/12/2026)

Aprovados pelo usuário: itens 1, 2 e 4, mantendo o manual de marca atual. Implementados em `nova_versao/index.html` e
`nova_versao/privacidade.html` (cópias do site publicado, com ícones e og-image):

- **1. Pré-agendamento:** `<dialog id="pre-agendamento">`, aberto pelos 5 botões "Agendar avaliação" (`data-open-sheet`;
  sem JS, continuam indo para `#agendar`). Gaveta de baixo no celular (abre em 900 ms com
  `--ease-sheet-in: cubic-bezier(0.33, 0.6, 0.35, 1)` e fecha em 300 ms com `--ease-drawer`), painel pela direita no
  desktop. O arrasto segue o dedo 1:1, com resistência para cima. A gaveta fecha se o arrasto passar de 40 % da altura
  ou se o gesto para baixo passar de 0,4 px/ms; caso contrário, volta em 380 ms. São 3 passos com 4 opções cada; o
  último mostra a mensagem pronta e o botão "Enviar pelo WhatsApp" abre o WhatsApp da **Zevro** (+55 21 99972-8205),
  com a mensagem precedida de "Olá, Zevro! Testei o pré-agendamento do modelo Arantes e quero um site assim." (decisão
  do usuário em 01/12/2026; o telefone da clínica é fictício). Um aviso na gaveta diz que o botão vai para a Zevro.
  O foco vai para a pergunta só depois que a gaveta para. Nada é guardado no site.
- **2. Linha do tempo do Método:** fio `::after` em `scaleY`, com `animation-timeline` (CSS puro). Os números passam
  de sálvia para petróleo. Cada passo ganhou um rótulo de tempo ("Primeira consulta · 90 minutos" etc.).
- **4. Transição entre páginas:** `@view-transition`, com a marca do cabeçalho parada.

**Testado em 01/12/2026** com Playwright e Chrome, em celular (390×844) e desktop (1440×900), sem erros no console. Passaram:
- os 3 passos, com o botão desativado até haver escolha, a mensagem montada e o "Voltar";
- o arrasto curto, que devolve a gaveta, e o arrasto longo, que a fecha;
- o Esc, que devolve o foco ao botão, a abertura pelo menu e o clique fora no desktop;
- a ida para a privacidade;
- a linha do tempo, preenchida em 12 %, 43 % e 78 % ao rolar, com os números mudando de cor.

Corrigido no teste: opções com texto de apoio que desalinhavam o círculo.

**Testado no celular em 01/12/2026** (Samsung A54 5G, Chrome): arrasto curto volta, arrasto longo e gesto rápido fecham,
resistência para cima, passos e linha do tempo funcionando. O teste revelou um defeito: a gaveta surgia a ~80 % do
caminho e tremia no fim. A causa era o foco automático do `<dialog>` no botão "Fechar" (ainda fora da tela), que rolava
o `.sheet` com `overflow: hidden`. Corrigido com `overflow: clip` (e `scrollTop = 0` de reserva). Com o percurso
inteiro, o usuário aprovou 900 ms.

## 7. Próximos passos sugeridos

1. Definir o escopo (redesenho do modelo com o mesmo manual ou identidade nova) e quais itens da seção 2 entram.
2. `/prototype` do hero (foto atual × foto nova × vídeo) e da seção de tratamentos.
3. Construir o pré-agendamento com `gestures` + `choreograph`, depois rodar `/break-ui` e `/mobile-native`.
4. Fechar com `/review-animations`.

## 8. /break-ui (01/12/2026)

Pior caso realista (conteúdo de outra clínica: marca com dois sobrenomes, médica com nome completo, dois RQE, nomes
técnicos de tratamento, e-mail de domínio longo, depoimento longo, nome de 63 caracteres na gaveta) e "clínica pequena"
(um tratamento, uma pessoa, um depoimento), em 320, 390, 768, 1440 e 1440 a 200 %. Ferramenta em `_dev/break-ui.html`
(seletor Demo / Worst case / One / Gaveta: nome longo e larguras), servida em `/_dev/break-ui.html`.
**`_dev/` é só de desenvolvimento: não vai para o site publicado nem para o projeto do cliente.**

Corrigido (todos os estados reverificados, sem estouro horizontal e sem erro no console):
1. E-mail longo no rodapé alargava a página e deslocava o CTA fixo e a gaveta: `overflow-wrap: anywhere` no rodapé.
2. Texto do CTA final dizia que o envio estava desativado: agora fala do WhatsApp da Zevro.
3. "Ainda não sei" gerava "O que mais me incomoda hoje: uma avaliação geral da pele.": frase própria.
4. Em 320×568 o botão principal da gaveta ficava abaixo da dobra: barra de ações presa ao pé (`position: sticky`),
   com "← Voltar" sem quebra de linha.
5. Registros profissionais quebravam entre sigla e número ou no hífen: `<span class="reg">` (`white-space: nowrap`).
   **Convenção de conteúdo:** todo CRM, RQE e COREN vai dentro de `.reg`.
6. Um único depoimento deixava meia seção vazia no desktop: a citação ocupa a linha (`:has()`).
7. Campo de nome passou de 60 para 80 caracteres.
8. "Vi o site da Arantes" estava fixo no JS: o nome vem do `og:site_name` (parte antes de " — "), que o roteiro de
   entrega já manda trocar.

Decisão em aberto: marca longa no celular ocupa 4 linhas no cabeçalho fixo (~100 px). Nada quebra; recomendação é
reduzir o espaçamento entre letras quando a marca tiver mais de 12 letras.

## 9. /mobile-native (01/12/2026)

Já estava certo: hover só com mouse (`(hover: hover) and (pointer: fine)`), campo de nome com 16 px e `enterkeyhint`,
hero em `svh`, `viewport-fit=cover` com `env(safe-area-inset-bottom)` no CTA fixo, no menu e na gaveta, rolagem contida
na gaveta, sem bloqueio de zoom. Puxar para atualizar foi mantido de propósito (é uma página de leitura).

Aplicado no fim do `<style>` das duas páginas (bloco "MOBILE NATIVO"):
- `-webkit-tap-highlight-color: transparent` (sem o flash no toque; o `:active` dos botões dá o retorno);
- `touch-action: manipulation` em links, botões, `summary` e `label` (toque sem espera, zoom de pinça mantido);
- `user-select: none` só em controles (botões, opções da gaveta, menu, alça), e sem menu de link longo nos `.btn`;
- celular deitado: `.wrap`, CTA fixo, menu e gaveta respeitam `env(safe-area-inset-left/right)`;
- menu em tela cheia com `overscroll-behavior: contain`;
- `index.html`: `interactive-widget=resizes-content` no viewport, para o teclado do Android empurrar a gaveta para cima
  em vez de cobrir o campo e o botão.

Precisa de celular: o teclado no passo do nome (o botão deve continuar visível acima dele), a ausência do flash
no toque e o celular deitado. Pendência para a entrega a cliente: o `theme-color` (#1E3430) combina com a faixa
de aviso do topo; quando o roteiro remove a faixa, o topo passa a ser o cabeçalho claro (#F5F3EE), e o
`theme-color` precisa mudar junto (o roteiro de entrega ainda não faz isso).

**Teste no A54 5G (01/12/2026):** com o teclado aberto no passo do nome, o botão ficava visível, mas o campo sumia
atrás da barra de botões presa ao pé (o navegador o considerava visível por estar dentro da área de rolagem).
Corrigido no JS da gaveta (`keepFieldVisible`): ao receber foco e a cada mudança de tamanho da tela (teclado abrindo),
o campo é rolado para 12 px acima da barra. Simulado com 430, 350, 300 e 260 px de altura visível; só em 260 px
(teclado tomando quase tudo) o topo do campo fica 8 px sob o cabeçalho da gaveta.

## 10. /review-animations (01/12/2026)

Veredito inicial: Block (leve). Corrigido:
1. Tocar na gaveta durante a subida (900 ms) fazia ela saltar para o topo: o arrasto agora começa da posição real
   (`DOMMatrix(...).m42`), medido sem salto (489,2 px antes, depois e no quadro seguinte).
2. Achado no teste da correção 1: tocar durante a subida e soltar parado fechava a gaveta. Agora só fecha se o dedo
   a levou para baixo (mais de 12 px) e passou de 40 % da altura ou de 0,11 px/ms; senão ela termina de abrir.
3. Segundo dedo no meio do arrasto é ignorado.
4. Fechar por velocidade: de 0,4 para 0,11 px/ms (puxada leve de 48 px fecha).
5. Movimento reduzido: fundo da gaveta em 200 ms, junto com o painel (antes ficava em 900 ms).
6. Opção marcada: o anel aparece por `scale(0.6→1)` + `opacity` num `::before`, em vez de animar `border-width`
   (mesmo visual).

Exceção mantida por decisão do usuário: abertura da gaveta em 900 ms (acima dos 500 ms do padrão), aprovada no A54 5G.

**Teste no A54 5G:** a gaveta não parava sob o dedo, porque o toque foi nas opções e só a alça segurava. Agora um
toque em qualquer ponto da gaveta durante a subida a segura; ao soltar, ela termina de abrir em 380 ms. Arrastar
continua sendo pela alça. Testado com toque real simulado (CDP): parada nas opções e na alça; tocar numa opção
continua marcando, com a gaveta aberta ou subindo.

No aparelho a gaveta ainda só parava até ~40 % da subida: depois disso o dedo caía na área rolável, o tremor natural
virava rolagem e o navegador cancelava o toque (`pointercancel`, reproduzido com CDP). Corrigido com a classe
`is-rising`: enquanto sobe, a gaveta inteira fica com `touch-action: none`; ao terminar de abrir, a rolagem volta.
Confirmado no A54 5G (com um modo de diagnóstico temporário, já removido).
