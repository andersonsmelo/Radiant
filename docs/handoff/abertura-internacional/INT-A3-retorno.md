# INT-A3 — retorno
- **Estado:** CONCLUÍDA
- **Pode prosseguir?** SIM — a regra e a versão estão prontas para a build da 1.9.0, que é do dono.
- **Branch e PR:** `claude/int-a3-verificador-1-9-0-9fc3ec` · PR contra `main` aberta desta branch (link na resposta ao dono)
- **Run do Loop:** `run-1797970562187-5af0055e`, validado e fechado por `fechar.mjs` (estado final na resposta ao dono). Um run anterior, `run-1797970323010-b4771e54`, foi fechado em `editing`, sem validação gasta, porque faltava um arquivo na lista (ver Desvios).

## Feito
1. **Regra no verificador.** `findProfessionTerms` (`scripts/content/rtg-profession-terms.mjs`),
   ligada no `lintUnit` de `rtg-lesson-lint.mjs`, reprova nas aulas:
   - em português, "tecnólogo/tecnóloga/tecnólogos" e "técnico(s) em/de/da radiologia,
     radioterapia, raio(s) X ou imagem";
   - em inglês, "technologist(s)";
   - na `s-rt` em português, também "profissional de imagem" e "profissionais de
     bioimagem".

   Varre todo texto de `unit` e `lessons`, menos `sources` (título, editora, licença),
   `competency` e os identificadores. Como o `lintUnit` roda dentro do
   `build-rtg-batches.mjs`, a regra vale também no `--check`, no `RtgCatalog.test.ts`, no
   gate do app e no CI de conteúdo.
2. **Passo vermelho registrado.** Os três defeitos pedidos ("tecnólogo" num `label` em
   português, "technologist" num `body` em inglês, "profissional de imagem" na `s-rt`)
   passaram sem erro antes da regra e reprovam depois, em teste e pela linha de comando
   com cópias das aulas reais. As 80 aulas da `main` passam.
3. **Testes**, no padrão dos vizinhos: seis em `rtg-lesson-lint.test.mjs` (três de defeito
   com `expectOnly`, três de controle) e 29 casos em tabela no novo
   `rtg-profession-terms.test.mjs`.
4. **Versão 1.9.0** nos quatro campos: `app.json` (`expo.version`), `package.json` e as
   duas raízes do `package-lock.json`. Número de build intocado.
5. **Lotes:** `build-rtg-batches.mjs --check` verde, sem regenerar.

## Arquivos alterados
- `scripts/content/rtg-profession-terms.mjs` (novo)
- `scripts/content/rtg-profession-terms.test.mjs` (novo)
- `scripts/content/rtg-lesson-lint.mjs`
- `scripts/content/rtg-lesson-lint.test.mjs`
- `scripts/content/build-rtg-batches.test.mjs` (título em inglês de um fixture)
- `radiant-app/app.json`, `radiant-app/package.json`, `radiant-app/package-lock.json`
- `docs/evidence/2026-12-19-abertura-internacional/a3-verificador-e-versao.md` (novo)
- `docs/plans/2026-12-19-abertura-internacional.md` (linha da INT-A3 no quadro, a pedido do controlador)
- `docs/handoff/abertura-internacional/INT-A3-retorno.md` (este)

## Documentação atualizada
A evidência acima, com as saídas vermelhas e verdes, a varredura que decidiu o que ficou
fora da regra e a conferência do `eas.json`. O `STATUS.md`, a `FILA.md`, o `README.md` e o
roteiro não foram tocados.

## Verificação (comando e resultado, com números)
- Testes da regra no verificador, Node v20.20.2,
  `node --test --test-name-pattern="termo de profissão" scripts/content/rtg-lesson-lint.test.mjs`:
  vermelho antes da regra **3 falham, 3 passam** ("o defeito passou sem erro" nos três
  defeitos); verde depois **6 de 6**.
- Linha de comando nas três cópias com defeito: antes `OK` nas três, saída 0; depois
  `REPROVADO` nas três, um erro cada, saída 1. Nas 80 aulas da `main`: **80 OK**, saída 0.
- Função, `node --test scripts/content/rtg-profession-terms.test.mjs`: **29 de 29**. Contra
  um módulo sem padrões, **14 falham** (os 13 "barra" e o idioma padrão); contra uma regra
  larga demais, **14 falham** (11 deles "libera").
- `node scripts/content/build-rtg-batches.mjs --check`: saída 0, `"ok": true`.
- As 24 suítes de `scripts/content/*.test.mjs` que o CI roda: **446 de 446**.
- Gate, Node v20.20.2, `cd radiant-app && EXPO_NO_DOTENV=1 npm run quality`: `EXIT 0`;
  **305 suítes, 4707 testes**, todos passando; lint 0 erros (25 avisos, nenhum nos
  arquivos desta task); typecheck ok; 18 contratos `node --test` com 247 testes; visual QA
  sem regressão.

## Problemas encontrados
- **Defeito anterior, fora de gate:** `scripts/qa/eua-a9-flows.test.mjs` reprova na `main`.
  O roteiro `radiant-app/.maestro/eua-a9/progresso-en-us.yaml` ainda espera "The
  Technologist's Role", e a INT-C2 trocou o título da aula para "The Imaging
  Professional's Role". Nenhum gate nem o CI rodam `scripts/qa/*.test.mjs`, por isso
  ninguém viu. A INT-A2 já tinha avisado. Corrige-se regenerando o roteiro
  (`scripts/qa/eua-a9-flows.mjs`); não fiz por estar fora da task.
- O comentário de `radiant-app/src/config/appVersion.contract.test.ts` diz que a
  `runtimeVersion` segue a versão (`policy: appVersion`); o `app.json` usa `fingerprint`.
  Só o comentário está velho.

## Desvios do pedido e por quê
- **`build-rtg-batches.test.mjs` mudou**, embora a task não o nomeasse: o fixture dele
  montava a aula em inglês com o título "The Technologist Role", e a regra nova o
  reprovou, como devia. O título virou "The Imaging Professional Role". Esse arquivo não
  estava na primeira lista do run; fechei o run em `editing` (sem validação gasta) e abri
  outro com a lista completa.
- **"técnico/técnica" sozinho ficou fora da regra.** Medido nas aulas: com artigo
  masculino, as quatro ocorrências em texto de aluno são do técnico da manutenção ou nem
  são pessoa ("Sua ficha descreve o técnico"), e "a técnica" é técnica de exposição em 61
  trechos. A regra barra só a forma com a área da profissão ao lado ("técnico em
  radiologia"), que não tem falso positivo.
- "radiographer" não entrou: a task pede "technologist", e o único uso em texto de aluno é
  a população de um estudo (`en-US/m23.json`).

## Não feito ou não verificado
- Não feito, por regra: build no EAS, envio à loja, App Store Connect, merge, texto de
  aula, lotes, `STATUS.md`.
- Não verificado: a 1.9.0 em aparelho; o `Info.plist` nativo, que o git ignora e o
  `check-native-version.mjs --sync` acerta no pré-build.
- "técnico/técnica" sozinho como profissão continua sem guarda.

## Decisões que esperam o dono
- Se quiser guarda também para "o técnico" sozinho, é preciso aceitar falso positivo (o
  técnico da manutenção) ou trocar essas quatro frases por "o profissional da
  manutenção". Sem essa decisão, a regra fica como está.

## O que a próxima task precisa saber
- **Build:** o EAS sobe o número sozinho (`appVersionSource: remote`,
  `production.autoIncrement: true`); a 1.8.0 foi a 24. Não mexa no `buildNumber` do
  `app.json`, que é ignorado.
- Texto novo de aula com "tecnólogo", "technologist" ou, na `s-rt`, "profissional de
  imagem" passa a reprovar o `build-rtg-batches.mjs`, o `--check` e o gate do app. A
  mensagem aponta a decisão I3.
- O roteiro `eua-a9/progresso-en-us.yaml` está defasado (seção Problemas); regenere antes
  de rodar a sonda EUA-A9.
