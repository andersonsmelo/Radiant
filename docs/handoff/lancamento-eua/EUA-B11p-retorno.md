# EUA-B11p — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** COM RESSALVAS — os cinco documentos finais do lançamento nos EUA e a ordem de merge das 22 PRs (#100 a #121) estão entregues e validados; o lançamento continua travado nas decisões abertas do dono e de terceiros (D2, D4, D5, D6, D9, D10, D11) e nos itens não verificados em aparelho físico / StoreKit EUA.
- **Branch e PR:** `eua/b11p-lista-final-e-paginas`, criada de `origin/eua/b10-roteiro-dos-consoles` (`f535ce5c`); PR em rascunho contra `eua/b10-roteiro-dos-consoles` (número informado na resposta ao dono, após o push).
- **Run do Loop:** `run-1796487843054-5bbdb0b5` (6 arquivos declarados em `docs/`); validação e fechamento registrados na resposta ao dono. Sessão do cérebro na worktree: `brain-session-1796487842605-7af1d186`.

## Feito

1. **Lista final de lançamento e ordem de merge** ([`docs/store/eua/lista-final-de-lancamento.md`](../../store/eua/lista-final-de-lancamento.md)):
   - Cobriu todas as 11 frentes pedidas (conteúdo, interface, acessibilidade, loja, legal, preço e impostos, marca, idade, privacidade, versão e build, e suporte), com estado remedido hoje (2026-12-05) nas pontas reais da pilha (`origin/eua/a9-qa-do-app-em-ingles` e `origin/eua/b10-roteiro-dos-consoles`) e evidência por linha (`PRONTO`, `BLOQUEADO por D2/D4/D5/D6/D9/D10/D11` ou `NÃO VERIFICADO`).
   - Listou todas as **22 PRs (#100 a #121)** com branch, base no GitHub, se é rascunho, SHA da ponta, o que traz e relação de ancestralidade (`git merge-base --is-ancestor`).
   - Verificou via `git merge-tree` que as pontas (`origin/main` + `#100`, `#100` + `#121`, `#121` + `#120`) mesclam **sem conflito**, propondo a ordem recomendada de colapso em 3 merges na `main` (mais a alternativa PR por PR em ordem topológica), com comandos de conferência após cada passo. Nenhuma PR foi mesclada.
2. **Plano de reversão em 5 camadas** ([`docs/store/eua/plano-de-reversao.md`](../../store/eua/plano-de-reversao.md)):
   - Cobriu: (1) tirar disponibilidade dos EUA, (2) voltar preço em dólar, (3) remover localização `English (U.S.)`, (4) retirar/pausar a versão e (5) desligar o inglês no app via EAS Update OTA ou nova build.
   - Para cada camada: onde se faz, tempo para valer, o que não volta atrás, o que continua visível para quem já baixou e fonte oficial consultada em 2026-12-05 (com pontos sem confirmação oficial marcados como **não verificado**).
3. **Guia de publicação das páginas legais em inglês** ([`docs/legal/eua/publicacao/README.md`](../../legal/eua/publicacao/README.md)):
   - Confirmou que hoje `radiant-app/src/config/legal.ts:3-13` aponta `pt-BR` e `en-US` para `saudediagnostica.com/radiant/privacidade/` (HTTP 200), `saudediagnostica.com/radiant/suporte/` (HTTP 200) e o EULA padrão da Apple, hospedados como HTML estático via SSH em `sd-hostgator` (`public_html/radiant/...`, conforme `docs/legal/PROMPT_PUBLICACAO_PAGINAS.md`).
   - Documentou o passo a passo completo para publicar os 3 documentos web de `docs/legal/eua/publicacao/` (`privacy`, `terms`, `support`) no mesmo servidor (explicando que o 4º arquivo é texto de tela/loja), os critérios de aceite, o aviso sobre o slug da URL (D2) e o snippet exato da troca em `radiant-app/src/config/legal.ts` para a Faixa A. Nenhuma página publicada nem texto legal editado.
4. **Respostas de suporte em inglês** ([`docs/store/eua/suporte-respostas-en-US.md`](../../store/eua/suporte-respostas-en-US.md)):
   - Rascunho das 10 respostas em `en-US` (assinatura, cancelamento, reembolso pela Apple, restauração, dados/privacidade, exclusão de dados, não é preparo para exame/certificação, idioma, acessibilidade e contato), usando apenas marcadores `[US APP NAME]`, `[SELLER NAME]` e `[CONTACT EMAIL]`, cada uma com seção `Verified against:` citando arquivos exatos do código e dos documentos legais.
5. **Acompanhamento das duas primeiras semanas** ([`docs/store/eua/acompanhamento-duas-semanas.md`](../../store/eua/acompanhamento-duas-semanas.md)):
   - Rotina diária (Dia 0, Dias 1–3, Dias 4–7, Dias 8–14) usando apenas fontes reais do projeto (App Store Connect *Ratings and Reviews*, *App Analytics*, *Sales and Trends / Financial Reports*, Xcode Organizer e caixa `[CONTACT EMAIL]`).
   - Seção explícita listando o que **não é medido hoje** (Sentry desligado em produção, sem analytics remoto, `ConversionService` 100% local, sem taxa de conclusão por aula, API inativa).
   - Tabela de limites objetivos disparando cada camada de `plano-de-reversao.md`.
6. **Fila do dono (defeitos do português)** consolidada abaixo, sem editar `docs/FILA.md`.

## Fila do dono — defeitos do português achados durante o lançamento nos EUA (não tratados em `pt-BR`)

> `docs/FILA.md` não foi editado. Todos os itens abaixo foram conferidos diretamente no código/conteúdo em 2026-12-05.

| # | Defeito em `pt-BR` | Arquivo e localização | Correção sugerida |
| ---: | --- | --- | --- |
| 1 | **Texto alternativo entrega o plano coronal** (`m28-05 i5`): `"O tronco aparece de frente..."` entrega o gabarito ao leitor de tela. | `content-manifest/rtg-2026/imagens.json:110` (`image:rtg-2026:m28:tc-coronal-abdome-01`) | Reescrever o `alt` descrevendo os aspectos visuais da TC de tronco sem usar "de frente" / "coronal" (alinhado ao ajuste feito em `rtgImageAlt.ts` na PR #119). |
| 2 | **Texto alternativo ecoa o enunciado** (`m29-05 i2`): `"com áreas muito claras agrupadas ao redor de pontos escuros"` repete os termos da pergunta. | `content-manifest/rtg-2026/imagens.json:387` (`image:rtg-2026:m29:rm-artefato-metal-ombro-01`) | Reescrever o `alt` em `pt-BR` descrevendo o corte sagital do ombro sem repetir a fórmula do enunciado. |
| 3 | **Par de textos alternativos entrega qual imagem está borrada** (`m29-06 i2`): contraste direto `"se distinguem"` vs. `"se confundem"`. | `content-manifest/rtg-2026/imagens.json:429,450` (`rm-movimento-sagital-referencia-01` e `rm-movimento-sagital-artefato-01`) | Usar descrição neutra do corte sagital do encéfalo nas duas imagens sem revelar no `alt` qual apresenta artefato de movimento. |
| 4 | **Distrator sinônimo da resposta certa** (`m22-05 i2`): na lacuna sobre compressão sem perda vs. com perda, o distrator `"irreversível"` é sinônimo técnico de compressão com perda. | `content-manifest/rtg-2026/aulas/m22.json:1650` (`interactions[1].distractors[0]`) | Trocar `"irreversível"` por `"manual"` (como feito em `en-US` na PR #119) e regenerar o lote `pt-BR`. |
| 5 | **Pista aponta para o passo errado** (`m23-02 i1`): `"Lembre qual passo fecha a rotina."` induz ao último passo (distrator) em vez do 4º passo (artefatos). | `content-manifest/rtg-2026/aulas/m23.json:546` (`interactions[0].help`) | Reescrever a pista em `pt-BR` apontando para a etapa de conferir artefatos/objetos externos (sem indicar o último passo) e regenerar o lote `pt-BR`. |
| 6 | **Tela de revisão sem item devido mostra "Este conteúdo foi atualizado"** (também `"Content Updated"` em `en-US`), mensagem de troca de catálogo e não de fila vazia. | `radiant-app/src/features/content/components/ContentUpdatedScreen.tsx:12,28-31` e `radiant-app/src/localization/reviewCopy.ts:45-47,95-97` | Separar o estado "catálogo migrado" do estado "nenhuma revisão devida hoje" na rota `/review`, usando `reviewEmpty` / `reviewEmptyBody` (`"Nenhuma revisão pendente"` / `"No Reviews Due"`) quando o aluno apenas não tem itens devidos. |
| 7 | **Fala `"Quatro dias"` / `"Four days"` do Pixel é fixa**, embora `DIAS_PARA_AUSENCIA = 3` e o aluno possa voltar após 3, 5 ou 30 dias. | `radiant-app/src/localization/pixelCopy.ts:20,76` (`pixelBackCounted`) e `radiant-app/src/features/pixel-mood/pixelPhrases.ts:36` | Trocar o número fixo por uma frase sem contagem literal (ex.: `"Dias sem aparecer. Eu contei..."` / `"Days away. I counted..."`) ou interpolar a contagem real de dias de ausência. |
| 8 | **Três figuras têm duas URLs concatenadas por `" e "` em `sourcePage`**: antes da PR #121 o link falhava ao abrir; na PR #121 `ImageCreditsScreen.tsx` contornou quebrando por `" e "`, mas o dado de origem segue inválido como URL única. | `content-manifest/rtg-2026/figuras.json:49,82,126` (`coluna-regioes`, `ossos-do-pe`, `femur-proximal-e-quadril`) | Migrar o campo no esquema de `figuras.json` para suportar `sourcePages: string[]` (ou normalizar na fonte) e remover a exceção de separador `" e "` da guarda de textos em `copyBoundary.test.ts`. |

## Arquivos alterados

- `docs/store/eua/lista-final-de-lancamento.md` (novo)
- `docs/store/eua/plano-de-reversao.md` (novo)
- `docs/legal/eua/publicacao/README.md` (novo)
- `docs/store/eua/suporte-respostas-en-US.md` (novo)
- `docs/store/eua/acompanhamento-duas-semanas.md` (novo)
- `docs/handoff/lancamento-eua/EUA-B11p-retorno.md` (este arquivo)

Nenhum arquivo em `content-manifest/`, `radiant-app/`, `docs/STATUS.md`, `docs/FILA.md` ou nos textos legais em si foi alterado.

## Documentação atualizada

Os cinco documentos novos acima e este retorno. `docs/STATUS.md` e `docs/FILA.md` permaneceram intocados conforme o limite do pedido.

## Verificação (comando e resultado, com números)

- **PRs #100 a #121 (API GitHub via `curl`):** 22 PRs lidas com `base`, `head`, `draft` e `sha`; `git merge-base --is-ancestor` e `git merge-tree --write-tree` confirmaram 0 conflitos entre `origin/main` + `#100`, `#100` + `#121` e `#121` + `#120`.
- **Remedição no repositório (`origin/eua/a9-qa-do-app-em-ingles`):** 40 arquivos em `content-manifest/rtg-2026/aulas/en-US/`, `copyBoundaryPending.json` = `0`, `app.json` em `1.7.0 (3)` com `locales: { pt-BR, en-US }` e `CFBundleLocalizations: None`, `eas.json` `production` sem `SENTRY_DSN` e com `EXPO_PUBLIC_ENABLE_REMOTE_SYNC=false`, 15 arquivos em `docs/evidence/2026-11-29-lancamento-eua/a9/`.
- **URLs legais `pt-BR` (`curl`):** `https://saudediagnostica.com/radiant/privacidade/` → `200`, `https://saudediagnostica.com/radiant/suporte/` → `200`.
- **Varredura de dados pessoais e caminhos locais:** busca por nome/e-mail do dono e caminhos locais de máquina nos 5 documentos novos e neste retorno → `0` ocorrências.
- **`docs-contract` (Node 20.20.2):** `node --test scripts/qa/docs-contract.test.mjs` → `18/18` passando; `node scripts/qa/docs-contract.mjs` → `PASS documentation contract`.
- **`loop validate`:** executado na sequência sob `caffeinate -i` após checagem de carga; resultado e estado final do run registrados na resposta ao dono.

## Problemas encontrados

- **`gh` CLI bloqueado por TLS local:** `gh pr list` falhou com `x509: "api.github.com" certificate is not trusted` (mesmo ambiente observado na EUA-B7a). A leitura das 22 PRs foi feita via `curl` com TLS estrito na API pública do GitHub; a abertura da PR em rascunho dependerá de `gh` aceitar o certificado ou de o controlador/dono abrir a PR após o `git push` (verificado no passo de push).
- **`CFBundleLocalizations` ausente em `app.json` (`ios.infoPlist`):** medido como `None` em `origin/eua/a9-qa-do-app-em-ingles:radiant-app/app.json`; a Faixa A deve confirmar no prebuild da `EUA-A10` se `expo.locales` já gera o `CFBundleLocalizations` no `Info.plist` final ou se precisa declará-lo explicitamente.

## Desvios do pedido e por quê

- Nenhum desvio de escopo. A ordem de merge das 22 PRs foi incluída como seção 3 dedicada dentro de `docs/store/eua/lista-final-de-lancamento.md` para manter os cinco documentos exatos pedidos no critério de pronto.

## Não feito ou não verificado

- Nenhuma publicação de página, nenhum comando SSH, nenhuma alteração em App Store Connect ou Play Console, nenhum e-mail enviado e nenhum merge executado.
- No `plano-de-reversao.md`, permaneceram explicitamente marcados como **não verificado**: (a) se avaliações da loja dos EUA ficam ocultas durante retirada da venda e reaparecem ao republicar; (b) prazo exato em dias de aviso prévio da Apple para aumento de preço após redução já em vigor; (c) se exclusão da localização de assinatura/grupo vale sem nova revisão; (d) comportamento atual de atualização manual durante *Phased Release* pausado; (e) tempo de resposta de *Expedited App Review*; e (f) verificação direta da página `docs.expo.dev/eas-update/rollbacks/` (a busca retornou fontes secundárias).
- Os itens da lista final que dependem de aparelho físico, VoiceOver real, StoreKit EUA com preço real e `EUA-A10p` seguem marcados como `NÃO VERIFICADO` ou `BLOQUEADO por <decisão>`.

## Decisões que esperam o dono

- **D2** (nome nos EUA e slug das URLs legais), **D4** (advogado EUA / Porta P3), **D5** (tecnólogo EUA / Porta P2 + `exam room` + 23 divergências + título `m09`), **D6** (preço em dólar após contador + W-8BEN), **D9** (e-mail público `en-US`), **D10** (versão `1.8.0` e build EAS), **D11** (API `DeclaredAgeRange`).
- Ordem de merge das 22 PRs (#100 a #121): colapso em 3 merges (`#100`, `#121`, `#120`) vs. merge PR por PR.
- Priorização dos 8 defeitos do português da Fila do dono (acima).

## O que a próxima task precisa saber

- **Faixa A (`EUA-A10` / pós-publicação legal):** o diff exato de `radiant-app/src/config/legal.ts` está pronto em `docs/legal/eua/publicacao/README.md` §5; conferir também `CFBundleLocalizations` no `Info.plist` gerado pelo prebuild.
- **Rodada 11 final (após merge das PRs e decisões do dono):** `docs/STATUS.md`, `docs/FILA.md`, roadmap e ADR de lançamento ainda esperam o fechamento de D2/D4/D5/D6/D9/D10/D11 e a resolução da PR #99.
