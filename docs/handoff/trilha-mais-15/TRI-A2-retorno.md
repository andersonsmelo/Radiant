# TRI-A2 — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** COM RESSALVAS: o texto em espanhol não foi lido por falante nativo, e o widget e os recursos nativos não foram vistos em build.
- **Branch e PR:** `trilha/a2-espanhol-atras-de-flag`, PR em rascunho com base em `trilha/a1-explainer` (número na resposta ao controlador)
- **Run do Loop:** `run-1798047706595-750d6b8c` (estado final na resposta)

## Feito

- `es` em `AppLocale`, atrás de `ENABLE_SPANISH` (`EXPO_PUBLIC_ENABLE_SPANISH`), desligada por padrão. Desligada,
  aparelho em espanhol continua em inglês; ligada, usa `es`.
- Interface em espanhol: 1.005 chaves do catálogo, 90 diagramas, 22 imagens, 48 créditos, recursos nativos e widget.
  `tú` na interface, vírgula decimal, "Vidas".
- Carregador das aulas em `es`: a unidade sem arquivo em `aulas/es/` aparece inteira em inglês.
- Gerador com laço de idiomas. Os lotes em inglês não mudaram um byte.
- Verificador com `--locale=es`, pasta `aulas/es/` reconhecida, regras da § 7.8 do guia e paridade `es` contra `pt-BR`.
- `m01` em espanhol, cópia exata da amostra da TRI-C1, aberta no simulador.

## Arquivos alterados

- **Idioma:** `radiant-app/src/localization/` (19 catálogos, `catalog`, `formats`, `creditsMetadata`,
  `localization`, `localeLaunchArgument`, `native/es.json`, `spanish.test.tsx`), `config.ts` e `config/legal.ts`.
- **Telas:** créditos, HUD, bancada, laboratório e lembrete (separadores, datas e idioma).
- **Aulas:** `features/student-checkpoints/` (carregador, sobreposição, fábrica, imagens, `batches/locales/es/`) e
  `content-manifest/rtg-2026/aulas/es/m01.json`.
- **Nativo:** `app.json`, `plugins/with-spanish.js`, `modules/radiant-widgets/targets/widget/`.
- **Scripts:** `build-rtg-batches`, `rtg-lesson-lint`, `rtg-national-terms`, `rtg-profession-terms` e testes.

## Documentação atualizada

- `radiant-app/README.md` (a chave) e `docs/content/2026-11-05-guia-de-autoria-rtg-2026.md` (verificador em `es`)
- `docs/evidence/2026-12-23-trilha-mais-15/`: `tri-a2-espanhol.md`, `tri-a2-vermelho.txt`, `tri-a2-capturas/` (7 imagens)

## Verificação (comando e resultado, com números)

- `EXPO_NO_DOTENV=1 npm run quality`, Node 20.20.2: saída 0; 308 suítes e 4.797 testes.
- Testes de `scripts/content/`, com as três exclusões do CI: 533 de 533. `scripts/qa/`: 51 de 51.
- `node scripts/content/build-rtg-batches.mjs --check`: `ok: true`.
- 86 defeitos injetados, todos reprovados pelo teste que os cobre.
- Capturas com o aparelho em `es-MX`, com a chave ligada e desligada.

## Problemas encontrados

1. **Resposta certa em português dentro do app em espanhol.** `correctAnswerText`, em `LessonFlowScreen.tsx`, escreve
   `certo`, `errado`, `verdadeiro` e `falso` direto no código. Quem errar um verdadeiro ou falso lê isso. O inglês já
   tem o mesmo defeito (achado da TRI-A1). Não corrigi, porque mudaria o app em inglês. As chaves traduzidas já existem.
2. **Texto cortado nos Ajustes.** O cartão "Copia de seguridad en iCloud" aparece com o texto encostado no topo. Em
   inglês é igual, então é anterior a esta task.

## Desvios do pedido e por quê

- Os recursos nativos entram por um plugin, e não direto no `app.json`. Com `es` fixo ali, o iOS pediria a permissão
  de notificação em espanhol com o app em inglês, mesmo com a chave desligada.
- `resolveLocale` recebe a chave como argumento. O gerador carrega esse módulo sem `process.env`, e ler a chave ali o
  quebraria.
- Os termos regionais do espanhol não valem no bloco `sources`: o guia (§ 7.3) admite sociedades científicas ali.
- Moeda e unidade fora do SI só reprovam em espanhol. As aulas em inglês usam polegadas de propósito.

## Não feito ou não verificado

- Leitura por falante nativo.
- Nome sob o ícone, pedido de notificação e widget em espanhol: pedem build nova. O Swift só passou na checagem de tipos.
- Android: o nome e o canal de lembretes entram, mas o `es` não entra na lista de idiomas por app do sistema.
- Percurso da aula até o fim, tela de resumo, avaliação, liga e revisão em espanhol no simulador.
- Planos e preços em espanhol: a loja não respondeu no simulador.
- VoiceOver, texto ampliado e tela pequena.
- Regras do guia fora da § 7.8 (por exemplo, "celular", "reporte" e `vos`) não reprovam aula.

## Decisões que esperam o dono

1. **Nome do app em espanhol.** Hoje a chave `appName` repete o valor do inglês. `native/es.json` traz o mesmo nome, e
   um teste reprova se os dois divergirem.
2. **Páginas de privacidade e suporte em espanhol.** Até existirem, os links abrem as páginas em inglês.

## O que a próxima task precisa saber

- Para acrescentar uma unidade: ponha `aulas/es/<unidade>.json`, rode o gerador e declare no run
  `locales/es/rtg-2026-<unidade>.ts`, `locales/es/index.ts` e `locales/es/presentations.ts`. Não há mapa de nomes em
  espanhol: título e resumo vêm da aula.
- `app.json`, o plugin e o Swift devem mudar a impressão digital nativa (não medi). Se mudar, a próxima entrega depois do
  merge pede build, e não OTA.
- Para ver em espanhol no simulador: suba o Metro com `EXPO_PUBLIC_ENABLE_SPANISH=true` e abra o app com
  `AppleLanguages: '(es-MX)'` ou `radiantLocale: 'es'`.
