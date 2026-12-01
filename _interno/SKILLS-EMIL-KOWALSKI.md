# Skills do Emil Kowalski — guia para a nova versão do Arantes

As 20 skills de design e animação do Emil Kowalski (repositório `emilkowalski/skills`, licença MIT) foram instaladas em 01/12/2026.

## Onde estão e como usar

- **Conteúdo:** `D:\Users\Hans\Ferramentas-IA\skills\emilkowalski\skills\<nome>`.
- **Atalhos:** em `C:\Users\Hans\.claude\skills\<nome>` (junções). É por eles que o Claude Code encontra as skills.
- **Disponibilidade:** são globais. Funcionam em qualquer sessão, inclusive aberta nesta pasta, sem instalar nada aqui.
- **Como chamar:**
  - pelo nome, digitando `/prototype`, `/break-ui`, `/mobile-native` e assim por diante;
  - ou só descrevendo o pedido ("faça três versões do hero", "teste com os piores dados"), e o Claude escolhe a skill.
- **Atualizar todas:** `git -C D:\Users\Hans\Ferramentas-IA\skills\emilkowalski pull`.
- **Não sabe qual usar?** `/ask-emil` indica a skill certa para a situação.

## As mais úteis para este site

| Skill | O que faz | Exemplo de pedido |
|---|---|---|
| `prototype` | Cria várias versões bem diferentes de uma parte da página, com um seletor para comparar ao vivo e escolher. | "/prototype três versões do hero da nova versão" |
| `emil-design-eng` | Acabamento de interface: estados de toque e hover, origem de popovers, tempo de tooltips, detalhes que dão sensação de qualidade. | "revise o acabamento dos botões e do menu" |
| `mobile-native` | Faz o site parecer app no celular: hover preso, flash ao tocar, bug do 100vh, zoom em campos, área do entalhe. | "/mobile-native revise a página para celular" |
| `break-ui` | Testa a interface com dados extremos (nome enorme, e-mail sem quebra, lista vazia, emoji) e lista o que quebrou, com a correção. | "/break-ui no card das profissionais" |
| `animate` | Cria uma animação do zero, decidindo se deve animar, a curva, a duração e a saída. | "anime a entrada da seção de tratamentos" |
| `choreograph` | Coordena vários elementos animando juntos (cascata, entrada do hero, troca de conteúdo). | "/choreograph a entrada do hero" |
| `find-animation-opportunities` | Só lê o código: aponta onde caberia animação e onde não, com valores exatos. | "onde vale animar nesta página?" |
| `review-animations` | Revisa as animações com critério exigente. | "/review-animations" |
| `improve-animations` | Auditoria completa das animações, com planos priorizados. | "audite o movimento do site inteiro" |
| `remove-animations` | Tira a animação que atrapalha ou deixa o site lento. | "o site parece lento, tire o excesso de animação" |
| `animation-performance` | Diagnostica animação que trava ou perde quadros. | "a rolagem do hero está travando" |
| `apple-design` | Movimento físico, molas, transparências e tipografia no estilo da Apple, adaptados para a web. | "deixe a galeria com sensação de app da Apple" |
| `gestures` | Arrastar, deslizar, gavetas e sheets que seguem o dedo. | "carrossel de antes e depois com arrasto" |
| `animation-vocabulary` | Traduz a descrição de um efeito para o nome técnico. | "como se chama aquele efeito de quando o menu abre quicando?" |
| `pick-ui-library` | Lista curada de bibliotecas por tipo de componente. | "qual biblioteca usar para o agendamento?" |
| `learn-taste` | Transforma as suas correções de design da sessão em regras escritas (DESIGN.md ou skill do projeto). | "/learn-taste" no fim de uma sessão de ajustes |

## Para outros tipos de projeto (não se aplicam a este site estático)

| Skill | Uso |
|---|---|
| `animate-expo` | Animações em apps React Native / Expo. |
| `write-swift` | Código Swift (apps iOS/macOS). |
| `ask-sonner` | Biblioteca de notificações Sonner (React). |

## Sugestão de fluxo para a nova versão

1. `/prototype` para as seções principais (hero, tratamentos, profissionais) e escolher a melhor versão de cada uma.
2. `/break-ui` nos blocos com textos variáveis.
3. `/mobile-native` para a revisão no celular, já que o público (mulheres de 35 a 60 anos) usa muito o telefone.
4. `/find-animation-opportunities`, depois `/animate` ou `/choreograph` para o movimento, e por fim `/review-animations`.
5. `/learn-taste` ao final de cada rodada de ajustes, para não repetir as mesmas correções.
