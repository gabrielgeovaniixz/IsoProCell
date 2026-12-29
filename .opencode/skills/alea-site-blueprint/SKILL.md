---
name: alea-site-blueprint
description: Estrutura, coreografia de motion, drawer de ordem de serviço, tokens e checklist do site da IsoProCell. Use ao criar ou alterar qualquer seção deste site.
---

# Blueprint Alea — IsoProCell

Leia antes o `AGENTS.md` (paleta, voz, regras e pendências).

## Os 6 blocos
0. **Cabeçalho** (`Header.tsx`): marca, sub-rótulo em mono, 4 links com destaque deslizante, CTA. Progresso de leitura na borda.
1. **00 Hero** (`Hero.tsx`): 7/5, título e celular isométrico que se abre com a rolagem; ticker amarelo que pausa no hover.
2. **01 Como é** (`Method.tsx`): coluna fixa com placa numerada e três leituras. Em seguida, `Road.tsx`: cinco placas que passam pela van conforme a rolagem.
3. **02 Serviços** (`Services.tsx`): accordion em linhas. A peça do serviço sobe e fica amarela no `IsoPhone`. Em seguida, a foto em tela cheia (`Bench.tsx`).
4. **03 Técnicos** (`Team.tsx`): lista à esquerda, placa de prévia à direita com monograma.
5. **04 Regiões e rodapé** (`Regions.tsx`): polaridade invertida, abas com `layoutId`, rota pela BR-020 redesenhada com `pathLength`.

Inativos por falta de dado real: avaliações, horários.

## Coreografia
- `MaskTitle`: máscara por palavra. O gatilho `whileInView` fica no título, nunca na palavra escondida pela máscara.
- `Rule`: divisória com `scaleX`.
- `Road.tsx`: `INPUT` e `STOPS` controlam onde a van para. Com movimento reduzido, vira uma lista estática de placas.
- Desenhos novos usam `iso()` e `plate()` de `src/lib/iso.ts`, para manter a mesma perspectiva.

## Drawer (`Order.tsx`)
Serviço (sincronizado com o accordion), região, modalidade, aparelho, nome e defeito. A região define o técnico e o número. Ordem de serviço em mono em tempo real, com a estimativa. Envia por `https://wa.me/55...` com `encodeURIComponent`.

## Checklist técnico
- [ ] `npm run lint`, `npm run typecheck` e `npm run build` limpos
- [ ] Fontes nas variáveis `--font-display`, `--font-sans` e `--font-mono` do `<html>`
- [ ] Todo SVG com `viewBox` e tamanho definido
- [ ] 1440, 820 e 390 px sem rolagem horizontal
- [ ] Console sem erros e nenhum recurso 404
- [ ] Drawer: foco preso, Esc fecha, foco volta a quem abriu, campos com rótulo
- [ ] Com `prefers-reduced-motion: reduce`, todo o conteúdo continua visível
- [ ] Parallax ligado à rolagem usa a classe `parallax`, que o CSS neutraliza em movimento reduzido
