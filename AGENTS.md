# IsoProCell

Assistência de celular móvel em Sobradinho e Planaltina, DF. A ideia do site: **a oficina estaciona na sua porta**. O visual junta o desenho isométrico (do próprio nome) com a sinalização das rodovias do DF.

## Stack
- Next.js (App Router), TypeScript, Tailwind CSS v4 e `framer-motion`.
- O app fica dentro de `<MotionConfig reducedMotion="user">` (`src/components/motion.tsx`).
- Exceção pedida pelo cliente: a estrada (`Road.tsx`) anda com a rolagem em todos os aparelhos, mesmo com "reduzir movimento" ligado.
- Tailwind v4: `@tailwindcss/postcss` em `postcss.config.mjs`; `@import "tailwindcss"` e `@theme inline` em `src/app/globals.css`.
- Todo dado da marca mora em `src/lib/site.ts`. Não escreva telefone, preço ou nome direto no componente.
- `vercel.json` fixa o framework como Next.js, porque o site anterior era HTML estático.

```
npm install
npm run dev      # http://localhost:4102
npm run lint && npm run typecheck && npm run build
```

## Tipografia
- `--font-display`: Overpass, derivada da Highway Gothic das placas de estrada. Contraste entre 200 e 900.
- `--font-sans`: Instrument Sans, corpo.
- `--font-mono`: Overpass Mono, para índices, preços, telefones, coordenadas e a ordem de serviço.

## Paleta
Cores medidas no logo e nas publicações do Instagram @isoprocell.

| Papel | Token | Valor |
|---|---|---|
| Fundo principal | `claro` | `#edf1fa` |
| Superfície secundária | `claro-2` | `#d5e0f3` |
| Texto principal | `grafite` | `#0b0d26` |
| Texto secundário | `cinza` | `#475070` |
| Azul do logo | `marca` | `#0d0a6d` |
| Placas e faixas | `azul` | `#0d1894` |
| Traço de apoio | `celeste` | `#376bb5` |
| Fundo inverso | `noite` | `#080649` |
| Acento primário | `verde` | `#51c712` |

Divisórias: grafite sólido, 2 px. O verde é fundo, traço ou texto sobre azul, nunca texto sobre claro.

## Logo
Redesenhado em vetor a partir do selo do Instagram, em `src/components/Logo.tsx`: `Seal` (completo, rodapé), `Badge` (sem textos, tamanhos pequenos e van) e `Logo` (cabeçalho). A engrenagem gira com a rolagem.

## Física de motion
Encaixe mecânico: percurso firme e parada seca, sem quicar. `ease [0.45, 0, 0.05, 1]`, 0,25 a 0,9 s. Abertura sutil em até 1,1 s; a estrada (`Road.tsx`) é o momento mais marcante.

## Regras anti-estética genérica
1. Nada de grids simétricos de cards iguais, arredondados, com sombra pesada e ícones em quadrados coloridos.
2. Nada de gradiente neon, roxo ou ciano, nem glow sem relação com a marca.
3. Nada de `Inter`, `Roboto` ou `Space Grotesk`.
4. Nada de copy genérica ("Transforme sua vida", "Excelência e inovação", "Agende já!"). Texto preciso, de quem conhece o ofício.
5. Nada de Lorem Ipsum, dado inventado, depoimento falso ou banco de imagens clichê. Faltou dado: fica fora da tela e entra em Pendências.
6. Nada de rótulo de rascunho na tela ("Pilar 1", "Card 2", "Título aqui").

## Voz
Prática e franca, de técnico que explica antes de abrir o aparelho. Frases curtas, preço e condição ditos sem rodeio.

## Pendências (dados que faltam ou precisam de confirmação)
- **Técnico de cada região.** A seção de contato antiga dizia Gustavo em Sobradinho, (61) 99412-1708, e Murillo em Planaltina, (61) 99654-4168; o botão flutuante trazia os nomes invertidos. O site segue a seção de contato.
- Confirmar os preços iniciais (tela R$ 150, bateria R$ 80, conector R$ 60, limpeza R$ 40), a entrada de 50% e o desconto por postagem.
- Película de brinde: uma parte do site antigo dizia "na troca de tela", outra "sempre". O site usa a versão mais restrita.
- "A primeira assistência móvel de Brasília" ficou fora da tela por falta de comprovação.
- Prazo de garantia, horário de atendimento, CNPJ, e fotos reais do carro e dos técnicos.
- `src/assets/bancada.jpg` veio do repositório antigo e parece ser de banco de imagens: confirmar a licença ou trocar por foto real.
- Detalhes redigidos a partir da descrição de cada serviço, para os técnicos revisarem: "quando pedir", teste de carga na troca de bateria, limpeza antes da troca do conector e diagnóstico antes de mexer no sistema (`src/lib/site.ts`).
- Logo: se os técnicos tiverem o arquivo original em vetor, trocar o redesenho por ele.
