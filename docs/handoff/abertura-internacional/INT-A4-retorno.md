# INT-A4 — retorno
- **Estado:** CONCLUÍDA, com o objetivo mudado pelo dono no meio da task (ver Desvios)
- **Pode prosseguir?** SIM. O código e a versão 1.9.1 estão prontos para a build, que é do dono. O que só o aparelho mostra está na lista "Não verificado".
- **Branch e PR:** `claude/int-a4-nome-pt-pt-1-9-1-3af05c`, com PR contra `main` aberta desta branch (link na resposta ao controlador)
- **Run do Loop:** `run-1798036789773-80133e6f`, fechado por `fechar.mjs` (estado final na resposta ao controlador)

## Feito
1. **Levantamento** de onde o nome aparece em português:
   - **sob o ícone:** `native/pt-BR.json`, ligado pelo `app.json` (`expo.locales`,
     `supportedLocales`);
   - **nas telas:** `appName` do catálogo, com 17 usos de `{appName}`. Entre eles: preparação,
     aviso de migração, beta e o texto de compartilhamento da beta (`betaShare`), Home (3),
     Liga, decorações, assinatura (`'{appName} Ilimitado'`, 5 usos), boas-vindas (2) e
     backup no iCloud;
   - **no widget:** `RadiantWidgets.swift` lia o nome sempre da pasta `pt-BR.lproj`;
   - **notificações:** só o aviso de permissão (`NSUserNotificationUsageDescription`); os
     lembretes não citam o nome;
   - **"Radiant" escrito à mão:** `StorageMigrationService.ts:35` (`CLEAN_WARNING`, que a
     interface não mostra, porque o `_layout` usa a chave `appProgressRestarted` com
     `{appName}`) e `TelemetryDebugScreen.tsx:178` (tela de depuração). Nos lotes de aula,
     "Radiant" só aparece em URLs de crédito (`github.com/andersonsmelo/Radiant`);
   - **nome da assinatura na folha de compra:** vem do App Store Connect, não do código.
2. **Nome sob o ícone:** `native/pt-PT.json` novo, com `RadTech Daily`, ligado no `app.json`.
   O iOS escolhe a pasta `.lproj` pela lista de idiomas do aparelho. Todo português com
   região fora do Brasil cai em `pt-PT` (CLDR), e `pt-BR` e `pt` sem região continuam em
   `pt-BR`. Medido com `Bundle.preferredLocalizations` no macOS.
3. **Nome nas telas:** `resolveAppName` (`catalog.ts`) usa a mesma regra; o provedor grava o
   resultado, e todo `copyFor('pt-BR')('appName')` o devolve, inclusive nas 37 chamadas
   diretas de `copyFor`. O texto continua o do catálogo `pt-BR`; `AppLocale` e
   `resolveLocale` não mudaram.
4. **Widget:** a pasta do nome passa por `widgetPortugueseNameTag` (`WidgetLanguage.swift`),
   com a mesma regra do sistema. O texto e a data do widget continuam em pt-BR.
5. **Link legal:** `legal.ts` não mudou. `pt-PT` resolve para o catálogo `pt-BR` e abre
   `https://saudediagnostica.com/radiant/privacidade/` e `.../radiant/suporte/`. **O caminho
   público contém "radiant"**; trocá-lo é decisão do dono. Nenhuma URL nova.
6. **Versão 1.9.1** em `app.json`, `package.json` e nas duas raízes do `package-lock.json`.
   Os números de build não mudaram.

## Arquivos alterados
- `radiant-app/src/localization/catalog.ts`
- `radiant-app/src/localization/localization.tsx`
- `radiant-app/src/localization/localization.test.tsx`
- `radiant-app/src/localization/native/pt-PT.json` (novo)
- `radiant-app/app.json`, `radiant-app/package.json`, `radiant-app/package-lock.json`
- `radiant-app/modules/radiant-widgets/targets/widget/WidgetLanguage.swift`
- `radiant-app/modules/radiant-widgets/targets/widget/RadiantWidgets.swift`
- `docs/evidence/2026-12-19-abertura-internacional/a4-nome-pt-pt.md` (novo)
- `docs/plans/2026-12-19-abertura-internacional.md` (linha da INT-A4 no quadro, a pedido do prompt)
- `docs/handoff/abertura-internacional/INT-A4-retorno.md` (este)

## Documentação atualizada
A evidência acima traz a medida do iOS, as saídas vermelhas e verdes, o harness do widget e
o gate. `STATUS.md`, `FILA.md`, `README.md`, a ADR e o roteiro não foram tocados.

## Verificação (comando e resultado, com números)
- Vermelho, com a implementação retirada, no Node v20.20.2:
  `npx jest --runInBand src/localization/localization.test.tsx` deu **6 falham e 44 passam**.
  As telas mostravam "Vamos conhecer o Radiant." em `pt-PT`, `pt-AO` e `pt-MZ`; o
  `copyFor` direto devolvia "Radiant Ilimitado"; e o `app.json` não tinha `pt-PT`. Verde
  depois: **50 de 50**. Os controles `pt-BR`, `pt`, `pt-Latn-BR` e `en-US` passaram nos dois lados.
- Widget, `swiftc` com harness: com a regra antiga (tag fixa `"pt-BR"`), **4 falhas em 7**;
  com a nova, **7 de 7**.
- Gate, Node v20.20.2, `cd radiant-app && EXPO_NO_DOTENV=1 npm run quality`: saída 0.
  **305 suítes e 4717 testes**, todos passando; lint com 0 erros (25 avisos, nenhum nos
  arquivos desta task); typecheck ok; 18 contratos `node --test` com 247 testes; visual QA
  sem regressão.

## Não verificado (precisa de aparelho ou build)
- A escolha da pasta de idioma foi medida no CoreFoundation do **macOS 27.4**, não no iOS.
- O nome sob o ícone num iPhone em "Português (Portugal)" (`RadTech Daily`) e em
  "Português (Brasil)" ("Radiant").
- Um iPhone com região Angola ou Moçambique: o `languageTag` que o `expo-localization`
  devolve (`pt-PT` ou `pt-AO` dão o mesmo nome, mas o valor real não foi visto).
- O `Info.plist` gerado: `pt-PT.lproj/InfoPlist.strings` e `CFBundleLocalizations` com
  `pt-PT` depois do `expo prebuild`. Não houve prebuild.
- O widget em `pt-PT`. `RadiantWidgets.swift` não foi compilado aqui, só a função do harness.
- Na loja, a pasta `pt-PT` deve fazer o App Store Connect listar "Português (Portugal)"
  entre os idiomas do app.

## Problemas encontrados
- O prompt original não era cumprível: com o nome escolhido pela pasta de idioma, `pt-AO` e
  `pt-MZ` seguem o `pt-PT`. A sessão parou antes de editar e perguntou ao controlador.
- `CLEAN_WARNING` em `StorageMigrationService.ts` ainda escreve "O Radiant" à mão. A
  interface não o mostra hoje; ficou como está.

## Desvios do pedido e por quê
- **Objetivo mudado pelo dono:** em 2026-12-23 ele escolheu "RadTech Daily fora do Brasil
  (Recomendado)", repassado pelo controlador. Em vez de "só `pt-PT`", todo `pt-*` fora do
  Brasil mostra `RadTech Daily`. Isso muda a I6 de 2026-12-19 para Angola e Moçambique; a
  ADR fica com o controlador.
- O plano diz que só o controlador edita o quadro. A linha da INT-A4 entrou porque o prompt
  desta task pediu.

## Próximo passo sugerido
Registrar a mudança da I6 na ADR, depois build da 1.9.1 e conferência no aparelho da lista
"Não verificado". Ambos são do dono e do controlador.
