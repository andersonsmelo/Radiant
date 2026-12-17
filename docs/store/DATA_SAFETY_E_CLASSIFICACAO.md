# Fichas de loja — Data Safety, Privacy Labels e Classificação

> Preparado em 2026-07-29 e **reconciliado em 2026-08-08**. A resposta da Apple
> foi publicada como **Dados não coletados**; a ficha do Play continua sendo um
> preenchimento separado. As respostas derivam do
> [contrato de telemetria D2](../legal/CONTRATO_TELEMETRIA.md) e válidas para a
> build de produção atual (Sentry desligado, sem analytics remoto, sem sync).
> A classificação etária Apple foi **atestada e persistida em 2026-08-05**:
> informação médica ou de tratamento `Pouco frequente`, com resultado `13+`
> global / `12+` no Brasil. O questionário IARC do Google Play continua sendo
> um contrato separado e não deve herdar essa resposta automaticamente.
> Se o relatório de falhas (Sentry) for ligado no beta, ver a seção "Se ligar o
> Sentry".

## 1. Google Play — Data safety

**Coleta ou compartilha algum dado do usuário?** → **NÃO.**

- O app é **local-first**: progresso, respostas e preferências ficam **no
  dispositivo** (AsyncStorage). Nada é enviado a servidor.
- Sem conta obrigatória, sem login para usar.
- Analytics remoto **inexistente**: nenhum adaptador de product analytics é
  registrado, e o `telemetry-privacy-contract.test.ts` reprova quem registrar;
  nenhum evento sai do device. *(Até 2026-09-23 este item citava
  `ENABLE_PRODUCT_ANALYTICS=false`, uma flag sem leitor, apagada nessa data.)*
- Notificações são **locais** (sem push token, sem servidor).
- Expo Updates entrega atualizações de código — processa metadados técnicos de
  infraestrutura, **não** dados do usuário coletados pelo app (não declarar como
  coleta).

**Preenchimento:** marcar **"No data collected"**. Segurança: pode declarar que os
dados ficam no dispositivo e que não há transmissão. **Account deletion:** não se
aplica (não há criação de conta / dados em servidor).

## 2. App Store — Privacy Nutrition Labels

**→ "Data Not Collected" — publicado em 2026-08-08.**

- Mesma base: nada coletado pelo app. Sem tracking (sem IDFA, sem analytics de
  terceiros).
- `usesNonExemptEncryption: false` já declarado no `app.json` (sem criptografia não
  isenta → sem burocracia de exportação).

## 3. Classificação etária / questionário de conteúdo

**Categoria recomendada: Educação** (não "Medicina" — evita escrutínio de app
médico regulado). App educacional de radiologia; **sem** aconselhamento clínico,
diagnóstico ou dado de paciente.

### App Store — decisão humana persistida em 2026-08-05

A [taxonomia vigente da
Apple](https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions)
define **Medical or Treatment Information** como conteúdo que fornece diagnóstico
ou orientação sobre manejo de condições médicas, incluindo informação de
tratamento. Ela atribui `13+` global / `A12` no Brasil quando esse descritor é
**infrequente** e `16+` global / `A16` no Brasil quando é **frequente**.

O texto anterior dizia ao mesmo tempo "referências médicas: sim" e "resultado
esperado: 4+". Essa combinação não pode mais ser copiada. O binário é educacional,
mas contém conteúdo radiológico, referências diagnósticas e menções técnicas a
tratamento. Anderson atestou a frequência como **Pouco frequente**; a automação
apenas transportou a decisão humana para o console.

Respostas tecnicamente sustentadas pelo binário:

| Tema | Resposta |
| --- | --- |
| Controles parentais / garantia de idade | Não |
| Acesso irrestrito à web | Não — há apenas links fixos de suporte e privacidade, abertos fora do app |
| Conteúdo gerado por usuário / rede social / chat | Não |
| Publicidade | Não |
| Violência (real/fantasia/gráfica) | Não |
| Conteúdo sexual / nudez | Não |
| Linguagem imprópria | Não |
| Drogas, álcool, tabaco | Não |
| Jogos de azar / apostas / loot boxes | Não |
| Conteúdo assustador / horror | Não |
| Competições entre usuários | Não — XP, sequência e meta são progresso individual. **Rever antes de enviar a 1.6:** ver a nota logo abaixo da tabela |
| Tópicos de saúde ou bem-estar | Não — o app não oferece autocuidado nem recomendações de estilo de vida |
| **Informações médicas ou de tratamento** | **Pouco frequente** — atestado pelo titular e persistido no App Store Connect em 2026-08-05 |

**Nota de 2026-11-16, para a 1.6 (ainda não enviada):** a liga semanal, atrás
de `ENABLE_LEAGUE`, compara o XP da semana entre alunos pelo Game Center da
Apple, no placar global e no de amigos. A resposta "Não" da linha de competições
foi dada antes de ela existir e **precisa ser revista pelo dono no questionário
de classificação antes do envio**; esta sessão não abriu o formulário vigente. A
pontuação vai à Apple pelo GameKit, sem servidor do Radiant; a leitura registrada
no [runbook da liga](../runbooks/2026-11-13-liga-game-center.md), seção 5, é que
a ficha de privacidade continua "Dados não coletados", e ela também não foi
conferida contra o texto atual da Apple. A política de privacidade já descreve a
liga na seção 4.3. Os widgets gravam só no aparelho (App Group), e a 1.6 não
acrescenta evento de telemetria.

O console calculou `13+` para 172 países ou regiões e `12+` para Brasil e Coreia
do Sul. Para sistemas anteriores à versão 26, exibiu classificação global `12+`
com exceções regionais. Não foi aplicada substituição para uma faixa maior.

### Google Play

O questionário IARC deve ser respondido separadamente com as definições exibidas
no próprio Play Console. Não transportar automaticamente a frequência escolhida
na Apple: os rótulos e efeitos de classificação são contratos distintos.

### Direitos de conteúdo — declaração separada

**Atestação refeita, salva e conferida após recarga em 2026-08-08:** o app
contém, exibe ou acessa conteúdo de terceiros e o titular confirmou deter os
direitos necessários. A seleção de 2026-08-05 não havia sobrevivido até a
primeira tentativa de envio e, por isso, não é usada como prova de persistência.

O App Store Connect pergunta se o app contém, exibe ou acessa conteúdo de
terceiros. O repositório registra fontes editoriais de terceiros e classes de
direitos, mas isso não substitui a atestação do titular para o subconjunto
publicado. Se houver conteúdo de terceiros no binário, selecionar "Sim" exige que
o titular confirme que detém os direitos necessários; sem essa confirmação, a
submissão fica bloqueada. Não selecionar "Não" apenas porque a experiência é
offline.

**Disclaimer educacional** (usar nos metadados e, idealmente, numa tela/rodapé):

> *Radiant é um aplicativo educacional de radiologia. O conteúdo tem finalidade de
> estudo e não substitui formação, julgamento clínico ou orientação médica
> profissional.*

## 4. Se/quando ligar o Sentry (crash reporting) no beta

Só então muda a ficha (hoje **não** ligar):

- **App Store:** declarar **Diagnostics → Crash Data**, *não vinculado à identidade*
  e *não usado para tracking*.
- **Google Play:** **App info and performance → Crash logs**, coletados, *não
  compartilhados*, com finalidade de *Analytics/estabilidade*. O adapter do Sentry já
  higieniza props (sem PII, `sendDefaultPii=false`, user só `id`).

## 5. Dependências

- **Política de privacidade:** hospedada e informada na ficha Apple em
  `https://saudediagnostica.com/radiant/privacidade/`.
- **Suporte e contato:** página pública configurada; não bloqueiam mais o lado
  Apple. O preenchimento do Play continua independente.

## 6. Estados Unidos (en-US) — o que muda para o público americano

> **EUA-B10, 2026-12-04. Leitura de documento, não parecer jurídico.** Cada
> resposta aponta a linha de
> [`docs/legal/eua/matriz-de-conformidade.md`](../legal/eua/matriz-de-conformidade.md)
> que a sustenta (o número é a linha do arquivo, na versão desta branch). O que
> depende do advogado dos EUA (D4) fica como **pergunta**, não como resposta.
> Nenhum formulário foi aberto nesta task; os passos de cadastro estão em
> [`eua/roteiro-app-store-connect.md`](eua/roteiro-app-store-connect.md) e
> [`eua/roteiro-play-console.md`](eua/roteiro-play-console.md) (segunda onda).

### 6.1 Privacidade — App Store e Play

| Resposta | Muda nos EUA? | Por quê | Linha da matriz |
| --- | --- | --- | --- |
| **App Store: "Dados não coletados"** | **Não muda.** As respostas são do app inteiro, não por país | O binário de produção continua sem coleta: telemetria só local, Sentry desligado, notificações locais, StoreKit sem servidor próprio, backup no iCloud privado do usuário. A liga usa só o `gamePlayerID` escopado do GameKit, sem servidor do Radiant | 57 (fichas de privacidade); 130 a 144 (auditoria do código, seção 3) |
| **Game Center e "Dados não coletados"** | Não muda, **com conferência pendente** | A matriz marca a liga como tecnicamente compatível, mas pede a leitura do questionário vivo da Apple sobre conteúdo de jogo não vinculado à identidade | 143 |
| **Play: "Nenhum dado coletado"** | Não muda (segunda onda) | Mesma base; o Android não tem liga nem assinatura | 57 |
| **URL da política de privacidade** | **Muda:** a App Store aceita uma URL por idioma, e a en-US entra no lugar da pt-BR para o inglês. O Play aceita uma só por app | A política en-US existe só como rascunho (`docs/legal/eua/publicacao/privacy-policy-en-US.md`); nada publicado | 53 (CalOPPA: política conspícua, DNT, data de vigência); 56 (Seção 5 da FTC: paridade entre código, política e ficha) |
| **CCPA/CPRA** | Não se aplica hoje | Abaixo dos três limiares; o app não vende nem compartilha dado pessoal | 52 |
| **Outras leis estaduais abrangentes** | Não se aplicam hoje | Pisos de volume não atingidos | 54 |
| **Dados de saúde do consumidor (Washington MHMDA, Nevada)** | Não se aplicam, **enquanto a fronteira se mantiver** | O app é educacional e não coleta dado de saúde do usuário nem localização. Piso zero: qualquer coleta futura de dado de saúde muda a resposta | 55 |
| **Criptografia e exportação** | Não muda | `usesNonExemptEncryption: false` já declarado; só HTTPS/TLS do sistema | 126 |

**Perguntas para o advogado (D4):**

1. A política en-US precisa de seção própria de CalOPPA (resposta a *Do Not
   Track*) mesmo com "Dados não coletados", dado que o Expo Updates recebe IP
   técnico (linha 53)?
2. Para o Play, que aceita uma URL só: uma página bilíngue atende a CalOPPA e à
   lei brasileira ao mesmo tempo, ou cada público precisa da própria página?
3. O Game Center precisa aparecer na ficha da Apple como dado coletado, ou basta
   a menção na política (linhas 57 e 143)?

### 6.2 Classificação etária

| Resposta | Muda nos EUA? | Por quê | Linha da matriz |
| --- | --- | --- | --- |
| **App Store: questionário** | **Não por país:** o questionário é um só, e o resultado vale para os 175 países ou regiões, com exceção apenas para a Coreia do Sul | Hoje dá `13+` global (informação médica ou de tratamento "pouco frequente", atestada em 2026-08-05) | 43 |
| **Competições entre usuários** | **Rever antes do envio en-US** | A liga semanal compara XP entre alunos. A matriz registra que *Frequent Contests* gera `13+`, já coberto pela faixa atual. A resposta "Não" da seção 3 foi dada antes da liga existir. Decisão do dono, que responde o questionário | 43; nota de 2026-11-16 na seção 3 deste documento |
| **"Feito para crianças"** | Não marcar | O app é dirigido a estudantes adultos; marcar trava depois da aprovação | 36 (COPPA não se aplica diretamente; passaria a se aplicar se o app fosse dirigido a crianças) |
| **Garantia de idade (leis do Texas, Utah, Louisiana e Califórnia)** | **Decidido em 2026-12-17 (D11): integrar.** O app pede a faixa etária pela API Declared Age Range quando a Apple diz que a regra vale para o usuário; não grava nem envia. A resposta "Dados não coletados" não muda | O Texas SB 2420 está exigível desde a suspensão da liminar (2026-06-04; Suprema Corte negou o pedido em 2026-07-06). A Apple oferece `DeclaredAgeRange` e fluxos de consentimento; Utah, Louisiana e Califórnia têm datas em 2027 | 37, 38, 39, 40, 41 |
| **Play: IARC** | Primeira resposta, segunda onda | Questionário independente da Apple; gera a classificação ESRB nos EUA. Responder sem liga nem assinatura, que o Android não tem | 44 |

**Perguntas para o advogado (D4), sobre idade:**

4. Um app educacional `13+`, sem conta e sem coleta, que vende assinatura pela
   App Store, tem dever próprio de desenvolvedor pelo Texas SB 2420 (sinal de
   faixa etária, consentimento parental e aviso de "mudança significativa"), ou
   o dever recai só sobre a loja (linhas 37 e 41)?
5. Se tiver, integrar `DeclaredAgeRange` antes do lançamento é exigência, ou
   basta a classificação `13+` com a verificação da Apple (D11)?
