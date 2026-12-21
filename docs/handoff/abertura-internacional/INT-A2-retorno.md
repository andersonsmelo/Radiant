# INT-A2 — retorno
- **Estado:** CONCLUÍDA
- **Pode prosseguir?** COM RESSALVAS — o widget e a data no Hermes não foram vistos em simulador nem em aparelho.
- **Branch e PR:** `claude/int-a2-codigo-1-9-0-00233d` · PR contra `main` aberta desta branch (link na resposta ao dono)
- **Run do Loop:** `run-1797864138976-86ab1ae3`, validado e fechado por `fechar.mjs` (estado final confirmado na resposta ao dono)

## Feito
1. **Data em inglês:** `formatShortDate` escreve `Jan 5, 2027` em `en-US`; o `pt-BR`
   continua `05/01/2027`. Cinco chamadores de tela enumerados, nenhum depende do formato
   antigo.
2. **Widget no idioma do app:** a escolha de idioma do widget saiu, verbatim, para
   `WidgetLanguage.swift` (`widgetLanguage(_:)`), e o padrão sem `pt` nem `en` passou de
   `"pt"` para `"en"`, igual ao `resolveLocale`. Conserto de um token, sem mudar o retrato.
3. **Quatro frases** sem "tecnólogo"/"technologist": "profissional de imagem do plantão",
   "imaging professional on shift", "o dia a dia dos profissionais de bioimagem e imagem
   diagnóstica" e "the everyday work of a diagnostic imaging professional". Seis arquivos
   de teste que citavam o texto antigo foram atualizados.
4. **Resolvedor:** 14 casos novos, um por lista da INT-A1. Passaram de primeira.

## Arquivos alterados
- `radiant-app/src/localization/catalog.ts`
- `radiant-app/src/localization/pixelCopy.ts`
- `radiant-app/src/localization/firstRunCopy.ts`
- `radiant-app/modules/radiant-widgets/targets/widget/RadiantWidgets.swift`
- `radiant-app/modules/radiant-widgets/targets/widget/WidgetLanguage.swift` (novo)
- Testes: `src/localization/localization.test.tsx`,
  `src/features/first-run/screens/WelcomeFlowReentry.test.tsx`,
  `src/features/first-run/screens/WelcomeFlowScreen.flow.test.tsx`,
  `src/ui/characters/cast/castRegistry.test.ts`, `CastAvatar.test.tsx`,
  `castStandard.test.tsx`
- `docs/evidence/2026-12-19-abertura-internacional/a2-codigo-1-9-0.md` (novo)
- `docs/handoff/abertura-internacional/INT-A2-retorno.md` (este)

## Documentação atualizada
A evidência acima, com chamadores, execuções vermelhas e verdes e o harness Swift. O plano,
o `STATUS.md`, a `FILA.md`, o `README.md` e o roteiro não foram tocados (são do
controlador).

## Verificação (comando e resultado, com números)
- Data, vermelho antes do conserto (Node v20.20.2,
  `EXPO_NO_DOTENV=1 npx jest --runInBand src/localization/localization.test.tsx`):
  `Expected: "Jan 5, 2027" / Received: "01/05/2027"`, `Tests: 2 failed, 38 passed, 40 total`.
  Verde depois: `40 passed, 40 total`.
- Widget, harness `swiftc` sobre o arquivo real: vermelho `22 de 29 casos iguais ao app`,
  com `["fr-CA"] -> pt` e `["fil-PH"] -> pt`; verde `29 de 29`. Typecheck dos dois
  arquivos do alvo para iOS 17 no simulador: ok.
- Resolvedor: os 14 casos novos verdes na primeira execução.
- Gate, Node v20.20.2, `cd radiant-app && EXPO_NO_DOTENV=1 npm run quality`: `EXIT 0`;
  **305 suítes, 4707 testes**, todos passando; lint 0 erros (25 avisos, nenhum nos
  arquivos desta task); visual QA sem regressão.

## Problemas encontrados
- O teste do widget não entra no gate: o Jest não roda Swift e o CI é Ubuntu. O harness
  está na evidência para ser refeito à mão.

## Desvios do pedido e por quê
- Arquivo Swift novo (`WidgetLanguage.swift`) em vez de editar só a linha 108: a função
  pura é o que deixa o harness compilar o código real do widget fora do SwiftUI. O alvo é
  uma pasta sincronizada, então o arquivo entra sem mudar configuração.
- `castStandard.test.tsx` também foi atualizado, embora o rótulo ali seja entrada do
  próprio teste e não venha do catálogo, para o `grep` da interface ficar limpo.

## Não feito ou não verificado
- **Não verificado:** o widget na tela de início com o aparelho só em `fr-CA` ou
  `fil-PH`; a build do Xcode com o arquivo novo no alvo.
- **Não verificado:** a data `Jan 5, 2027` no Hermes do aparelho (só Node).
- Não feito, por regra: número da versão, build, lotes gerados, `content-manifest/`.

## Decisões que esperam o dono
Nenhuma.

## O que a próxima task precisa saber
- A INT-A3, ao regenerar os lotes, vai mudar os títulos de aula que ainda dizem
  "Technologist"/"tecnólogo" e quebrar `LocalizedCurriculumCatalog.test.ts:145`
  ("The Technologist's Role") e os roteiros `.maestro/eua-a9/progresso-en-us.yaml:30` e
  `progresso-pt-br.yaml:30`. Esses três citam conteúdo de lote, não a interface.
- A chave `castRoleTechnologist` manteve o nome; só o texto mudou.
- A sonda de build ou simulador da 1.9.0 deve olhar o widget com o aparelho só em `fr-CA`.
