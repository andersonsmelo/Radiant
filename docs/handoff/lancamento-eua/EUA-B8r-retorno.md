# EUA-B8r — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** SIM — todas as **20 unidades da Faixa A** (`m01`–`m16`, `s-ir`, `s-md`, `s-mn`, `s-od`, totalizando **127 aulas**), os **22 textos alternativos de imagem** (`rtgImageAlt.ts`), as **89 descrições de diagramas** (`diagramCopy.ts`) e as **9 sugestões da `m01`** (`EUA-A4b-retorno.md`) foram revisados integralmente em modo leitura, sem nenhuma edição em `content-manifest/`, `radiant-app/` ou no glossário. Os dois relatórios consolidados (`EUA-B8r-revisao-faixa-A.md` e `divergencias-entre-faixas.md`, com exatamente **23 linhas** prontas em inglês para o tecnólogo dos EUA) estão gravados em `docs/handoff/lancamento-eua/revisao/`.
- **Branch e PR:** `eua/b8r-revisao-faixa-a` — criada na worktree `../Radiant-eua-b` a partir de `origin/eua/a7-especialidades-e-figuras` (sem reescrever histórico da `eua/b7a-especialidades-e-creditos`); push efetuado para `origin/eua/b8r-revisao-faixa-a` e PR contra `eua/a7-especialidades-e-figuras` reportada na resposta final.
- **Run do Loop e sessão cerebral:** `run-1796313917361-702e33b5` e `brain-session-1796313915760-fdc022c1` (worktree `../Radiant-eua-b`, 3 arquivos declarados desde a abertura; validação 15/15 `VALIDATION_PASSED` e fechamento em comandos separados reportados na PR e na resposta final).

## Feito

- **Ambiente e alinhamento inicial:** lidas as memórias `core` e `lancamento-eua/estado` no Serena, `AGENTS.md`, `docs/content/eua/glossario-pt-en.md` (§§ 2, 3 e 5.1–5.9 na branch + § 5.10 via `git show origin/eua/b7a-especialidades-e-creditos:docs/content/eua/glossario-pt-en.md`), `docs/content/eua/guia-de-estilo-en-US.md`, `docs/handoff/lancamento-eua/EUA-A4b-retorno.md`, `docs/handoff/lancamento-eua/EUA-A7-retorno.md` e `presentations.ts`. Conferidos `radiant-app/node_modules` e `radiant-api/node_modules` presentes e `package-lock.json` idênticos aos do checkout principal (`cmp -s`), com `git status --porcelain` limpo antes da abertura do run.
- **Revisão integral das 20 unidades da Faixa A (`docs/handoff/lancamento-eua/revisao/EUA-B8r-revisao-faixa-A.md`):**
  - Lidas lado a lado (`pt-BR` × `en-US`) **127 aulas** (`m01`–`m16`: 96 aulas; `s-ir`: 8; `s-md`: 8; `s-mn`: 8; `s-od`: 7).
  - Contagem consolidada nas 20 unidades: **223 defeitos reais** — `(a)` fato/sentido: **62**; `(b)` gabarito/distrator/pista: **14**; `(c)` glossário/coerência interna: **44**; `(d)` inglês não americano/calque/gramática: **103**. A unidade `m09` teve **0 defeitos reais** nas 6 aulas lidas (declarado explicitamente no relatório).
  - Selecionadas e verificadas nos arquivos reais **as 10 correções mais graves** no topo do relatório (com destaque para gabarito quebrado em `m15-04 checkpoint[1]` [`Nervous tissue` como resposta certa de `"Which system..."`], erro físico-matemático em `m03-05` [`Doubling would require four times more breaths`], sentido invertido em `m06-02` [`Shape distortion comes from alignment`], negação da lei do inverso do quadrado em `m03-02` e dupla inversão em `m04-06`, falso cognato clínico `orthostasis` em `m01-02`, erro espacial `in charge` em `s-ir-05`, erro de segurança em `m06-06`, feedback trocado em `m15-04` e vazamentos/quebras de resposta em `rtgImageAlt.ts` e `s-od-03`).
- **Revisão dos 22 textos alternativos de imagem (`rtgImageAlt.ts`) e das 89 descrições de diagramas (`diagramCopy.ts`):**
  - `rtgImageAlt.ts`: **22/22** revisados contra `imagens.json` e contra as interações que usam cada imagem → **6 defeitos** (`1 (a)`, `3 (b)`, `1 (c)`, `1 (d)`), destacando **3 casos `(b)`** em que o texto alternativo entrega a resposta em itens `comparison` no leitor de tela (`m28-05 i5`, `m29-05 i2`, `m29-06 i2`).
  - `diagramCopy.ts`: **89/89** revisados contra `radiant-app/src/ui/diagrams/specs/*.ts` e contra os usos em `hotspot`/`label` → **10 defeitos** (`3 (a)`, `0 (b)`, `3 (c)`, `4 (d)`), com 0 spoilers entregando respostas.
  - **Total geral no relatório (`127 aulas + 111 textos visuais`):** **239 defeitos** — `(a)` **66**, `(b)` **17**, `(c)` **48**, `(d)` **108**.
- **Parecer sobre as 9 sugestões da `m01` (`EUA-A4b-retorno.md`):** registradas todas as 9 avaliações em tabela própria (`8 Concorda`, `1 Terceira forma` no item 4 — mantendo `"Good questions mean you never have to guess."` e trocando apenas a 2ª frase para `"Next, we'll look at hand hygiene."`), cada uma com motivo em uma linha.
- **Tabela única de divergências entre faixas (`docs/handoff/lancamento-eua/revisao/divergencias-entre-faixas.md`):**
  - Reunidas em inglês americano, prontas para anexar ao e-mail do tecnólogo dos EUA, as **23 divergências** (`11` da EUA-B6 + `11` da EUA-B7a + `manikin` vs. `mannequin` da EUA-A7), cada uma com termo em português, as duas formas, as aulas correspondentes, a forma recomendada e a referência dos EUA (Bontrager, Merrill's, Bushong, Fauber, ACR, AAPM, FDA, OpenStax, NEMA DICOM, ISCD, NCRP, AMA Manual of Style). Nenhuma alteração foi aplicada.

## Arquivos alterados

- `docs/handoff/lancamento-eua/revisao/EUA-B8r-revisao-faixa-A.md` (criado)
- `docs/handoff/lancamento-eua/revisao/divergencias-entre-faixas.md` (criado)
- `docs/handoff/lancamento-eua/EUA-B8r-retorno.md` (criado)

## Documentação atualizada

- Os três arquivos listados acima. `content-manifest/`, `radiant-app/`, `docs/content/eua/glossario-pt-en.md`, `docs/STATUS.md`, `docs/FILA.md`, `docs/store/` e `docs/legal/` **não foram tocados**.

## Verificação (comando e resultado, com números)

- **Auditoria aritmética e de cobertura dos relatórios (Node 20):**
  - `docs/handoff/lancamento-eua/revisao/EUA-B8r-revisao-faixa-A.md`: `20/20` unidades cobertas (`127` aulas), `10/10` correções mais graves verificadas verbatim nos JSONs, `9/9` pareceres das sugestões da `m01`, `22/22` imagens de `rtgImageAlt.ts`, `89/89` diagramas de `diagramCopy.ts`, soma exata por classe conferida por script (`66 (a) + 17 (b) + 48 (c) + 108 (d) = 239`).
  - `docs/handoff/lancamento-eua/revisao/divergencias-entre-faixas.md`: exatamente `23` linhas de divergências em inglês, sem aplicação no código e sem menção a `ARRT`/`ASRT`.
  - Higiene: `0` caminhos absolutos de máquina local e `0` dados pessoais do dono nos três arquivos.
- **Contrato de documentação:** `node scripts/qa/docs-contract.mjs` → `PASS`.
- **Integridade de escopo (`git status --short`):** exclusivamente os 3 arquivos declarados em `docs/handoff/lancamento-eua/`.
- **Validação completa do Loop (`loop validate --run run-1796313917361-702e33b5`, 15 validadores) e fechamento (`step finish` → `run close` → `brain session close`):** executados após a criação dos três arquivos e reportados com tempos exatos na resposta final e na PR.

## Problemas encontrados

- Durante a revisão paralela inicial, houve limite temporário de cota (`RESOURCE_EXHAUSTED 429`) após a conclusão de 6 unidades; a revisão das 14 unidades restantes foi concluída integralmente em seguida em 4 lotes paralelos, sem perda de cobertura (todas as 127 aulas lidas lado a lado).
- **Achados sistêmicos recorrentes na Faixa A:** (1) `mannequin` (22 ocorrências em `m02`, `m05`–`m08`) contra `manikin` do glossário; (2) uso de aspas simples (`en-GB`) em citações diretas (`m02-05`, `m03-01`, `m11-05`/`06`, `m12-04`/`06`); (3) calque de gênero gramatical do português (`a pessoa`/`a paciente` → `she`/`her`) após enunciados neutros em `m14` e `s-od-06`; (4) divergência de títulos das 3 especialidades `s-ir`, `s-md` e `s-mn` (`in Depth` / `Advanced ...`) frente a `presentations.ts` (`... Deep Dive`).

## Desvios do pedido e por quê

- Nenhum desvio. Nenhuma tradução, código do app ou entrada do glossário foi editada; apenas os dois relatórios em `docs/handoff/lancamento-eua/revisao/` e este retorno foram criados.

## Não feito ou não verificado

- Aplicação das correções levantadas (escopo reservado à rodada de correção após decisão do controlador/dono e parecer do tecnólogo em D5).
- Nenhum simulador, build EAS, console de loja ou e-mail foi acionado.

## Decisões que esperam o dono

1. **Priorizar a correção imediata dos defeitos graves** listados no Top 10 de `EUA-B8r-revisao-faixa-A.md` (especialmente o gabarito quebrado em `m15-04`, os erros físicos/matemáticos em `m03-02`/`m03-05`/`m04-06`/`m06-02`, o falso cognato `orthostasis` em `m01-02`, `in charge` em `s-ir-05`, e os 3 spoilers de acessibilidade em `rtgImageAlt.ts` + 2 pistas em `s-od-03`).
2. **Anexar `docs/handoff/lancamento-eua/revisao/divergencias-entre-faixas.md` ao e-mail do tecnólogo dos EUA (D5)** para arbitragem das 23 divergências entre faixas antes de uniformizar o corpus.
3. **Aprovar o parecer das 9 sugestões da `m01`** e realizar o merge da PR contra `eua/a7-especialidades-e-figuras`.

## O que a próxima task precisa saber

- **Rodada de correções pós-revisão (Faixa A / EUA-A9):**
  - `EUA-B8r-revisao-faixa-A.md` traz aula, campo exato, texto `pt-BR`, texto `en-US` e correção sugerida para todos os 239 achados, ordenados com o Top 10 no início.
  - Os 3 spoilers de acessibilidade em `rtgImageAlt.ts` (`m28-05 i5`, `m29-05 i2`, `m29-06 i2`) espelham a redação original em `content-manifest/rtg-2026/imagens.json`; corrigi-los em `rtgImageAlt.ts` exigirá regenerar os lotes `en-US` de `m28` e `m29` (pois o `materialSha256` inclui o texto alternativo).
  - Não aplicar ainda as recomendações de `divergencias-entre-faixas.md` até o retorno do tecnólogo (D5).
