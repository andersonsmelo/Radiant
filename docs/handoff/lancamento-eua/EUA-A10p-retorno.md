# EUA-A10p — retorno
- **Estado:** PARCIAL
- **Pode prosseguir?** COM RESSALVAS — a tela de planos com produto e preço em dólar não foi obtida. O `loop validate` passou 15 de 15
- **Branch e PR:** `eua/a10p-acabamento-e-capturas`, saída de `origin/eua/a9-qa-do-app-em-ingles`. PR 122, em rascunho, contra `eua/a9-qa-do-app-em-ingles`.
- **Run do Loop:** `run-1796488213445-e22be93e`, fechado. Sessão do cérebro `brain-session-1796487489110-4f1ea58e`, só leitura.

## Feito

**Parte 1 — acabamento do inglês**

1. `Golden` virou `Gold Card` na tela de decorações, como o glossário e a tela de planos.
2. A mesma ação tem a mesma grafia no catálogo en-US: `Try Again` (4 chaves corrigidas), `Start Assessment`, `Start Review`, `Check Answer` e `Got It` (1 chave cada). **Regra adotada:** o guia de estilo (§ 4) dá os botões em Title Case (`Start Review`, `Check Answer`, `Restore Purchases`); onde o mesmo texto tinha duas grafias, valeu a Title Case. Uma guarda nova reprova qualquer rótulo en-US com duas grafias.
3. A seta de Privacy, Terms of Use e Support Center voltou para a linha do rótulo. **O defeito existia nos dois idiomas**, e o conserto vale para os dois; a evidência traz o antes e o depois de cada um. Causa: estilo em função num `Pressable` filho de `Link` com `asChild`, que o `Link` descarta.
4. O botão de fechar a aula se chama `Close lesson` para o leitor de tela em inglês. O português segue `Fechar quiz`.
5. "Content Updated" e "Four days. I counted." não foram tocados.

**Parte 2 — o que o QA não percorreu**

6. Cinco telas capturadas em inglês no simulador, com roteiros em `radiant-app/.maestro/eua-a10p/`: folha de vidas (errando cinco vezes), tela de conquista (marco bloqueado), escolha da meta diária, lembrete diário (com o pedido de permissão do sistema) e a rota antiga `/quiz`, onde moram as falas do Pixel. Nenhum texto em português, cortado, em chave crua ou em formato brasileiro.
7. Idioma pelo aparelho, sem `radiantLocale`: simulador em English (United States) abre em inglês; em Português (Brasil) abre em português; em Español (México) abre em **português**.
8. StoreKit dos EUA: arquivo de teste novo, `radiant-app/modules/radiant-storekit/testing/RadiantUnlimited-US.storekit` (loja `USA`, `en_US`, US$ 4.99 por mês e US$ 39.99 por ano), com o aviso de preço provisório (D6) no `README.md` da pasta e na guarda. O arquivo brasileiro não mudou. **A captura com produto e preço não saiu**; ver "Não feito".

**Parte 3 — capturas de loja**

9. Seis capturas em `docs/store/assets/en-US/`, 1242×2688, no iPhone 11 Pro Max simulado em English (United States): `01-path`, `02-lesson`, `03-quiz`, `04-formats`, `05-review`, `06-profile`. Sem selo de depuração, sem o link Developer Console, barra de status `9:41` com bateria cheia. Dados: uma aula concluída com três estrelas, 33 XP, sequência de 1 dia.
10. **Nenhuma das seis mostra o nome "Radiant".** Comando único que as refaz: `bash scripts/qa/eua-a10p-capturas-de-loja.sh`.

## Arquivos alterados

- Catálogo en-US: `radiant-app/src/localization/{profileCopy,checkpointCopy,quizCopy,rewardsCopy,subscriptionCopy,homeCopy,lessonFlowCopy}.ts`
- Seta: `radiant-app/src/features/progress/components/LegalLinksCard.tsx` e o teste dela
- Testes: `radiant-app/src/localization/enUSLabelCase.test.ts` (novo), `QuizTopBar.test.tsx`, `storekitTestingConfig.contract.test.ts`
- StoreKit: `radiant-app/modules/radiant-storekit/testing/RadiantUnlimited-US.storekit` e `README.md` (novos)
- Roteiros: `scripts/qa/eua-a9-flows.mjs` e o teste dele; os 11 roteiros de `radiant-app/.maestro/eua-a9/` regenerados e o novo `loja.yaml`; 8 roteiros novos em `radiant-app/.maestro/eua-a10p/`
- `scripts/qa/eua-a10p-capturas-de-loja.sh` (novo)
- `docs/store/assets/en-US/` (6 capturas), `docs/evidence/2026-11-29-lancamento-eua/a10p/` (README, 11 pranchas, 1 leitura de acessibilidade), este retorno

## Documentação atualizada

`docs/evidence/2026-11-29-lancamento-eua/a10p/README.md` e `radiant-app/modules/radiant-storekit/testing/README.md`. `docs/STATUS.md`, `docs/FILA.md`, `docs/legal`, `docs/content/eua` e o plano não foram tocados. Em `docs/store` só entrou a pasta `assets/en-US/`.

## Verificação (comando e resultado, com números)

- **Testes novos vistos falhando:** com o catálogo e o componente anteriores, `npx jest` nos três arquivos novos ou alterados deu 9 asserções vermelhas em 27. Com o conserto, passam.
- **Suítes tocadas, Node 20.20.2:** `npx jest src/localization src/features/progress/components/LegalLinksCard.test.tsx src/features/quiz/components/QuizTopBar.test.tsx src/features/subscription` → 15 suítes, 226 testes, todos passam.
- **Gerador:** `node --test scripts/qa/eua-a9-flows.test.mjs` → 2 de 2.
- **Roteiros en-US no simulador (iPhone 17 Pro, iOS 26.5, binário Debug 1.7.0 (3), Maestro 2.7.0):** os 8 de `eua-a10p/` passaram na versão final. `vidas` 151 s, `ajustes-links` 88 s, `conquista` 44 s, `decoracoes` 48 s na última rodada.
- **Capturas de loja:** o script passou inteiro duas vezes seguidas; `normalize-screenshots.py --spec ios-65` aceitou as seis em 1242×2688.
- **Os dois fluxos pt-BR da EUA-A9**, por cópias temporárias, depois das mudanças: `boot-to-home.yaml` passou em 234 s e `rtg-2026/s-us-aula-01.yaml` passou em 260 s, até "A lição foi concluída". A máquina estava com carga média acima de 60.
- **`loop validate`:** 15 de 15 validadores, na segunda rodada. A primeira reprovou o `app-quality`: erro de tipo no teste de contrato do StoreKit desta task (o jest passava, o `tsc` não). Corrigida a anotação de tipo, `tsc --noEmit` deu zero erro e a validação passou.
- Metro encerrado (porta 8081 livre). Nenhum simulador ligado na hora da validação.

## Problemas encontrados

1. **Um aparelho só em espanhol abre o app em português.** `resolveLocale` cai no padrão pt-BR quando a lista de idiomas não tem português nem inglês. Nos EUA isso alcança quem usa o iPhone só em espanhol.
2. **Tela de conquista bloqueada se contradiz.** O topo diz `Unit complete` e `You made it here. Claim your milestone before moving on.`; logo abaixo, `Locked until the unit is complete`, `0 of 13`. É de lógica, não de idioma.
3. **O lembrete diário seguiu desligado depois do `Allow`**, sem aviso. No simulador não deu para separar defeito de limitação.
4. **As 20 falas do Pixel não aparecem em tela nenhuma.** Só a tela antiga de quiz as lê, e a rota `/quiz` mostra "Content Updated". Estão traduzidas e conferidas no catálogo, mas o aluno não as vê.
5. **Em modo dev, o link Developer Console aparece sempre** (`SHOW_DEV_TOOLS` é `__DEV__ || …`) e um aviso do `expo-notifications` cobre a tela no simulador. Captura de vitrine pede o Metro com `--no-dev`.
6. **Abrir o projeto no Xcode ligou o simulador "Radiant F6"**, que estava desligado no início da sessão. O modo automático negou duas vezes o comando para desligá-lo; desliguei depois que o dono autorizou, antes de validar.
7. A máquina teve carga média entre 30 e 140 por mais de uma hora (outro uso do computador). O driver do Maestro estourou o prazo três vezes e a primeira abertura do app passou de 3 minutos; por isso os prazos de abertura dos roteiros subiram para 4 minutos.

## Desvios do pedido e por quê

- **`Gold` virou `Gold Frame`** na tela de decorações. O pedido citava só o cartão; a moldura tinha o mesmo defeito e o glossário a chama de `Gold Frame`.
- **A tela de conquista foi vista só bloqueada.** Liberá-la pede a unidade inteira (6 aulas e 6 avaliações).
- **As falas do Pixel não foram capturadas na tela**, porque a tela não existe mais para o aluno. A evidência é a rota e a leitura do catálogo.
- **O terceiro idioma foi espanhol do México.** O Maestro travou com o simulador em espanhol; a captura veio do `simctl`.
- **A conferência das telas da parte 2 foi a olho**, sem o OCR da EUA-A9.
- **Os roteiros da parte 2 foram escritos à mão**, não gerados; só o `loja.yaml` sai do gerador da EUA-A9, como pedido.

## Não feito ou não verificado

- **Tela de planos com produto e preço em dólar.** O arquivo e a guarda existem, mas o StoreKit Testing só vale com o app lançado pela janela do Xcode. Lancei o esquema local pelo AppleScript do Xcode (`debug … with skip building`): o app abriu e a tela mostrou `The store isn't responding right now`. O mesmo lançamento com o arquivo **brasileiro** deu o mesmo resultado, então a falha é do jeito de lançar, não do arquivo novo. O caminho que resta é manual (Product → Perform Action → Run Without Building) e pede um build Debug atual: o que existe em `ios/build/dd` é de setembro (1.3.1).
- `subscription-review.png` (captura de revisão da assinatura), pelo mesmo motivo.
- Conquista liberada e coletada; lembrete ligado.
- As seis capturas de 6,7" (1290×2796): o roteiro só as pede se a ficha en-US tiver esse conjunto.
- Nada no Android. Nada foi ouvido.
- Nenhuma conta, compra, console, EAS ou build.

## Decisões que esperam o dono

- **Idioma padrão para quem não tem português nem inglês no aparelho:** hoje é português. Para os EUA, o inglês pode fazer mais sentido; muda a ADR de idiomas.
- **D6 (preço):** os US$ 4.99 e US$ 39.99 do arquivo de teste são provisórios.
- **D2 (nome):** não obriga a refazer as seis capturas de loja; obriga a refazer a de revisão da assinatura, quando existir.
- **Tela de conquista bloqueada e falas do Pixel sem tela:** corrigir, ou retirar as falas.
- "Content Updated" na revisão sem item devido e "Four days. I counted." seguem esperando.

## O que a próxima task precisa saber

- **Capturas de vitrine:** Metro com `--no-dev` e as variáveis do perfil `production`; simulador em English (United States). O script lê as variáveis do `eas.json`.
- **StoreKit dos EUA:** siga o `README.md` de `radiant-app/modules/radiant-storekit/testing/`. Precisa de build Debug atual e da janela do Xcode; o AppleScript não aplica o arquivo.
- **Abrir o workspace no Xcode liga o simulador do último destino usado.** Confira `xcrun simctl list devices booted` depois.
- **O binário 1.7.0 (3) só existe instalado no simulador `DE34A492…`.** Para outro simulador, copie o `.app` de lá (`xcrun simctl install`); o de `ios/build/dd` é antigo.
- No script, `set -o pipefail` com `grep -q` dá falso negativo em comando de saída longa: `simctl listapps | grep -q` acusou app ausente com ele instalado.
- A EUA-B11p pode citar as seis capturas de `docs/store/assets/en-US/` no passo de mídia do roteiro do App Store Connect.
