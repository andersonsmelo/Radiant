# TRI-A8 — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** SIM
- **Branch e PR:** `trilha/a8-espanhol-lote-3`, PR em rascunho com base em `trilha/a7-espanhol-lote-2` (número na resposta ao controlador)
- **Run do Loop:** `run-1798124592959-51ecd338` (estado final e CI na resposta)

## O que entrou

- **Espanhol da m28 à m32 e das oito `s-*`:** 13 unidades, 91 aulas e 455 interações, com os lotes gerados. Com os
  lotes 1 e 2, são **40 das 40 unidades**.
- As aulas vêm de `docs/content/es/aulas/`, em `origin/trilha/c4-espanhol-lote-3` (commit `a56612da`). O hash de conteúdo
  do git é igual nos dois lados nas 13.
- Os lotes de pt-BR e en-US não mudaram. `ENABLE_SPANISH` continua desligada por padrão.
- O glossário e o retorno da TRI-C4 ficam na branch deles, como nos lotes anteriores.

## Correções feitas no texto

Nenhuma. O verificador, a paridade e o contrato de estilo aceitaram as 13 unidades como vieram.

## O que acontece agora com uma unidade sem tradução

O mesmo de antes: **ela cai inteira no inglês**, com título e resumo, e só o marco de fim de unidade sai em espanhol.
Nenhuma lista enumera as unidades em espanhol; quem decide é o índice que o gerador escreve a partir da pasta `aulas/es/`.
Hoje nenhuma unidade cai. A regra fica para as próximas (`m33` a `m38`), e o código dela não mudou.

Um teste dependia de sobrar unidade sem tradução e quebrou com 40 de 40. Em `LocalizedCurriculumCatalog.test.ts`:

- um teste agora exige as 40 unidades em espanhol. O anterior passava mesmo com uma unidade fora do índice;
- outro tira a m01 do índice de propósito e confere a queda para o inglês.

Os dois foram vistos falhando com o defeito que nomeiam (`tri-a8-vermelho.txt`). **Consequência:** uma unidade nova que
entre na trilha sem espanhol reprova o primeiro teste. Quem integrar `m33` a `m38` traz o espanhol junto ou ajusta esse
teste, que já fixa o total em 40.

## Arquivos alterados

- `content-manifest/rtg-2026/aulas/es/` (13 aulas)
- `radiant-app/src/features/student-checkpoints/batches/locales/es/` (13 lotes, `index.ts` e `presentations.ts`)
- `radiant-app/src/features/student-checkpoints/LocalizedCurriculumCatalog.test.ts`
- `docs/evidence/2026-12-23-trilha-mais-15/` (`tri-a8-capturas/`, 2 imagens, e `tri-a8-vermelho.txt`) e este retorno

## Verificação (comando e resultado, com números)

Medido em 2026-12-24, no Node 20.20.2.

| Comando | Resultado |
| --- | --- |
| `node scripts/content/rtg-lesson-lint.mjs --locale=es` nas 13 unidades | 13 `OK`, saída 0 |
| `validateSourceParity`, de `scripts/content/rtg-parity.mjs`, contra pt-BR e en-US | 26 comparações, 0 erro; com um `id` trocado de propósito, a função acusou |
| `node scripts/content/build-rtg-batches.mjs --check` | `ok: true` |
| `node scripts/qa/figuras-no-simulador.mjs --check` | `ok: true`; nenhum roteiro mudou |
| `EXPO_NO_DOTENV=1 npm run quality` em `radiant-app` | saída 0; suíte inteira: 309 suítes, 4.787 testes (um a mais que na TRI-A7, o da queda para o inglês) |
| `node --test scripts/content/*.test.mjs scripts/qa/*.test.mjs` | 590 de 591; falha só `register-source`, como nas TRI-A3, TRI-A4 e TRI-A7 |

**Papel profissional na `s-rt`:** "profesional de radioterapia" aparece 31 vezes, e "profesional de imagen", nenhuma.

**Capturas:** simulador iPhone 17 (iOS 26.5) criado para a task e apagado no fim, com o dev client que já existia (sem
build novo), a flag ligada só no Metro e `radiantLocale: 'es'`:

- `es-s-rt-aula.png`: aula 1 da s-rt, passo 2. "Los profesionales de radioterapia posicionan al paciente y operan el equipo";
- `es-m30-toque.png`: aula 3 da m30, passo 4, figura de toque com as opções em espanhol.

## Problemas encontrados

Nenhum no conteúdo.

## Não verificado

- Leitura do espanhol por falante nativo. As 5 linhas do glossário que a TRI-C4 marcou "não verificado" seguem assim.
- No simulador, só o começo das aulas s-rt-01 e m30-03. As outras 89 aulas têm só os testes.
- O toque na figura da m30: a tela foi capturada, mas a pergunta não foi respondida.
- Android, aparelho físico, tela pequena, texto ampliado, VoiceOver e TalkBack.
- O aparelho configurado em `es-MX`: aqui o idioma veio do argumento de abertura.

## O que a próxima task precisa saber

- As 40 unidades têm espanhol. Ligar `ENABLE_SPANISH` é decisão do dono.
- No primeiro bundle do Metro, o menu do dev client abre depois dos 20 s que o subflow `dismiss-dev-client.yaml` espera.
  Rode de novo com o bundle já montado ou espere o menu por mais tempo.
