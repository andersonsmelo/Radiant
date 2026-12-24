# TRI-A7 — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** SIM
- **Branch e PR:** `trilha/a7-espanhol-lote-2`, PR em rascunho com base em `trilha/a6-skia-2-2-20` (número na resposta ao controlador)
- **Run do Loop:** `run-1798117597015-96ba46dd` (estado final e CI na resposta)

## O que entrou

- **Espanhol da m15 à m27:** 13 unidades, 78 aulas e 390 interações, com os lotes gerados. Com o lote 1, são 27 das 40
  unidades.
- As aulas vêm de `docs/content/es/aulas/`, em `origin/trilha/c3-espanhol-lote-2` (commit `f25dbce2`). O hash de conteúdo
  do git é igual nos dois lados nas 13.
- Os lotes de pt-BR e en-US não mudaram. `ENABLE_SPANISH` continua desligada por padrão.
- O glossário e o retorno da TRI-C3 ficam na branch deles, como a TRI-A3 fez com o lote 1.

## Correções feitas no texto

Nenhuma. O verificador, a paridade e o contrato de estilo aceitaram as 13 unidades como vieram.

## Arquivos alterados

- `content-manifest/rtg-2026/aulas/es/` (`m15.json` a `m27.json`)
- `radiant-app/src/features/student-checkpoints/batches/locales/es/` (13 lotes, `index.ts` e `presentations.ts`)
- `docs/evidence/2026-12-23-trilha-mais-15/tri-a7-capturas/` (2 imagens) e este retorno

## Verificação (comando e resultado, com números)

Medido em 2026-12-24, no Node 20.20.2.

| Comando | Resultado |
| --- | --- |
| `node scripts/content/rtg-lesson-lint.mjs --locale=es` nas 13 unidades | 13 `OK`, saída 0 |
| `validateSourceParity`, de `scripts/content/rtg-parity.mjs`, contra pt-BR e en-US | 26 comparações, 0 erro; com um `id` trocado de propósito, a função acusou |
| `node scripts/content/build-rtg-batches.mjs --check` | `ok: true` |
| `node scripts/qa/figuras-no-simulador.mjs --check` | `ok: true`; nenhum roteiro mudou |
| `EXPO_NO_DOTENV=1 npm run quality` em `radiant-app` | saída 0; suíte inteira: 309 suítes, 4.786 testes, o mesmo total da TRI-A6 |
| `node --test scripts/content/*.test.mjs scripts/qa/*.test.mjs` | 590 de 591; falha só `register-source`, como nas TRI-A3 e TRI-A4 |

`rtg-parity.mjs` é um módulo sem linha de comando. O gerador o chama; aqui a função foi chamada direto, para ter o
resultado por unidade.

**`usted` com paciente:** li as opções de resposta das 11 conversas com paciente ou acompanhante. Nenhuma usa `tú`.

**Capturas:** simulador iPhone 17 (iOS 26.5) criado para a task e apagado no fim, com o dev client da TRI-A6 (Skia 2.2.20,
sem build novo), a flag ligada só no Metro e `radiantLocale: 'es'`. Aula 6 da m20, conversa com a Sra. Marta:
`es-m20-conversa.png` ("Respire como le resulte cómodo...") e `es-m20-conversa-resposta.png` ("Le avisaré cuándo empezar...").

## Problemas encontrados

- **A Sra. Marta aparece com o retrato de um homem idoso** na conversa (ver as capturas). O retrato não vem do texto em
  espanhol. Não conferi nos outros idiomas nem corrigi.

## Não verificado

- Leitura do espanhol por falante nativo. As 6 linhas do glossário que a TRI-C3 marcou "não verificado" seguem assim.
- No simulador, só a aula 6 da m20, até a primeira resposta da conversa. As outras 77 aulas têm só os testes.
- As figuras com rótulo em espanhol deste lote, na tela. A do fígado, na mesma aula, foi respondida pelo roteiro, sem
  captura.
- Android, aparelho físico, tela pequena, texto ampliado, VoiceOver e TalkBack.
- O aparelho configurado em `es-MX`: aqui o idioma veio do argumento de abertura.

## O que a próxima task precisa saber

- Faltam 13 unidades em espanhol: `m28` a `m32` e as oito `s-*`. Até lá, elas caem inteiras no inglês.
- O link direto no simulador em português pergunta "Abrir com Radiant?", e o menu do dev client fecha pelo `xmark`. O
  subflow `dismiss-dev-client.yaml` procura "Close" e falha ali.
