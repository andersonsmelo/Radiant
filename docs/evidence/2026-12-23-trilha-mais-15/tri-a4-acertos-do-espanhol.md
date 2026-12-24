# TRI-A4: quatro acertos do espanhol

Medido em 2026-12-23, na branch `trilha/a4-acertos-do-espanhol`, com testes e gate no Node 20.20.2. O espanhol continua
atrás de `ENABLE_SPANISH`, desligada por padrão.

## 1. A regra de jargão não vale para os lotes em espanhol

- **Quem usa a regra:** só `radiant-app/scripts/copy-style-contract.mjs`. Quem a roda é `test:copy-style-contract`, dentro
  de `npm run quality`.
- **Mudança:** a classe `jargon` ignora `batches/locales/es/`. Travessão e caixa alta continuam valendo ali.
- **en-US continua coberto, como antes.** A regra também pega "checkpoint", que é palavra inglesa.
- **O que a regra não vê:** os catálogos de `src/localization/`, em nenhum idioma. Com "jornada" posta em `journeyEs` numa
  cópia em memória, o contrato não acusou nada. Já era assim, e por isso os catálogos em espanhol não precisaram de isenção.

## 2. A m11 em espanhol

Cópia de `docs/content/es/aulas/m11.json`, em `origin/trilha/c2-espanhol-lote-1` (commit `14db5d50`). O hash de conteúdo do
git é igual nos dois lados: `788a1980027703674b89b9dc2a349d389c4c4c8c`. O gerador criou `locales/es/rtg-2026-m11.ts` e mudou
`locales/es/index.ts` e `locales/es/presentations.ts`. Os lotes de pt-BR e en-US não mudaram um byte.

## 3. "Unit complete" na trilha em espanhol

**Origem:** o título e a frase do marco de fim de unidade são gravados pelo gerador dentro do lote de cada unidade. A
unidade sem tradução cai inteira no inglês, e o marco ia junto, embora seja texto do app.

**Conserto:** o texto do marco saiu da fábrica de lotes para `rtgRewardCopy`, em `rtgLocaleOverlay.ts`, usado pela fábrica
e pelo catálogo. O catálogo aplica o marco no idioma do app a todas as unidades. A frase da tela de conquista também caía no
inglês ("You completed the unit...") e foi junto.

**Outros textos que caem no inglês.** Comparei, nó a nó, a trilha em `es` com a de `en-US`, nas 40 unidades:

| Texto igual ao inglês, depois do conserto | Quantidade |
| --- | ---: |
| Nome da unidade | 26 |
| Título de aula | 169 |
| Avaliação, marco de fim de unidade e descrições | 0 |

Os dois primeiros são conteúdo das 26 unidades sem tradução e somem quando ela chegar. No catálogo de interface, as chaves
iguais nos dois idiomas são só formatos ("{xp} XP"), o nome do app e "Aurora".

Fora da trilha, encontrados e **não** corrigidos:

- **Links legais:** com o app em espanhol, abrem as páginas em inglês (`src/config/legal.ts`, linha 20).
- **Home antiga** (`HomeDashboardService.ts`, linha 56): chama `resolveLocale` sem a flag, então `es` viraria inglês. Hoje
  não acontece, porque quem a cria fixa `pt-BR`. Essa tela só abre com a Learning Road desligada.
- **Widget:** usa esse mesmo serviço, então o título "revisar a aula X" sai em português em qualquer idioma. Os
  widgets estão desligados por padrão. Lido no código, não visto em build.

## 4. O cartão da unidade bloqueada

**Causa:** a coluna de texto não encolhia. O cartão tem largura máxima de 72%, e a coluna ocupava essa largura inteira além
do cadeado e do espaço ao lado dele, cerca de 22 pontos a mais.

**O defeito existia nos três idiomas,** não só em espanhol: ver as capturas de antes em inglês e português, na m06.

**Conserto:** `flexShrink: 1` na coluna. O título também perdeu o teto de duas linhas. Com a coluna mais estreita, uma
simulação com a fonte do app (tela de 402 pontos) mostrou que o teto passaria a cortar com reticências três nomes em pt-BR
(m28, s-tc e s-ir) e um em espanhol (m09). Sem o teto, também aparecem inteiros os que a simulação já dava como cortados
antes: m23 e m32 em pt-BR, e m13 em espanhol.

**pt-BR e en-US mudam no cartão bloqueado**, porque tinham o mesmo defeito: o texto quebra antes e fica dentro da borda, e
alguns cartões ganham uma linha. A largura, as cores e as fontes não mudam. O cartão sem cadeado só muda se o nome passar
de duas linhas.

## Capturas

Simulador `Radiant EUA-A2 local` (iOS 26.5), dev client com o JavaScript desta branch e a flag ligada. Pasta
`tri-a4-capturas/`:

| Arquivo | O que mostra |
| --- | --- |
| `es-cartao-bloqueado.png` | m06 em `es-MX`: "Unidad completada" no fim da m22, que ainda está em inglês, e o cartão sem estouro. Comparar com `tri-a3-capturas/es-trilha-2.png` |
| `es-fim-de-unidade.png` | "Unidad completada" no fim da m01 e o cartão da m17 |
| `es-aula-m11.png` | abertura da aula 1 da m11, aberta por link direto |
| `en-cartao-longo-antes.png`, `en-cartao-longo-depois.png` | o mesmo cartão da m06 em inglês |
| `pt-cartao-antes.png`, `pt-cartao-depois.png` | o cartão da m22 em português |

## Verificação

| Comando | Resultado |
| --- | --- |
| `EXPO_NO_DOTENV=1 npm run quality` em `radiant-app` | saída 0; suíte inteira: 308 suítes, 4.822 testes, todos aprovados |
| `node scripts/content/build-rtg-batches.mjs --check` | `ok: true` |
| `node --test scripts/content/*.test.mjs scripts/qa/*.test.mjs` | 587 de 588; falha só `register-source`, que depende do livro local, como na TRI-A3 |

Vermelho antes de cada conserto e cinco defeitos injetados depois: `tri-a4-vermelho.txt`.
