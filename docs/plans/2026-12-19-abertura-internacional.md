# Plano — abertura internacional do Radiant (App Store)

> **Aberto em 2026-12-19**, a pedido do dono. Três IAs executam em paralelo e um
> controlador distribui e confere:
>
> | Papel | Quem | Faixa |
> | --- | --- | --- |
> | Controlador | Claude (Fable 5.2), nesta conversa do dono | quadro, prompts, revisão, console |
> | Executor | Claude, modelo Opus 5.5 | **A** — app e código |
> | Executor | Antigravity, modelo "neon" | **B** — conformidade, marca e páginas legais |
> | Executor | Codex, modelo "6.3 sol" | **C** — mercado, terminologia e ficha de loja |
>
> Os nomes de modelo são os que o dono informou em 2026-12-19.
>
> **Objetivo:** abrir o app e as assinaturas nos doze países da seção 1, na ordem
> das ondas, sem piorar o que já funciona no Brasil e nos EUA.
>
> **Base:** o [roteiro de abertura](../store/ROTEIRO_ABERTURA_PAISES.md) traz o
> que foi medido no console em 2026-12-18 e o passo a passo de um território.
> O [plano dos EUA](2026-11-29-lancamento-eua.md) é o precedente de método.

## 1. Ponto de partida, medido em 2026-12-18 e 19

- **No ar:** 1.8.0 (24), no Brasil e nos EUA, só iOS. App aberto nos EUA em
  2026-12-19 ([`STATUS.md`](../STATUS.md)). Android fora: sem acesso de produção.
- **Idiomas do app:** `pt-BR` e `en-US`, pelo idioma do aparelho; qualquer inglês
  abre em `en-US`, qualquer português em `pt-BR`, o resto em inglês
  ([ADR](../adr/ADR-2026-11-29-localizacao-radiant.md)).
- **Ficha na loja:** Português (Brasil), que é o idioma principal, e Inglês (EUA).
- **Assinaturas:** disponíveis em 2 de 175 territórios; preço dos demais
  calculado pela Apple a partir do real (tabela no roteiro).
- **Privacidade:** "Dados não coletados", sem servidor de conta.

| Onda | Países | Código da loja |
| --- | --- | --- |
| 0 (sonda) | Nova Zelândia | NZL |
| 1 | Canadá, Filipinas, Reino Unido, Austrália | CAN, PHL, GBR, AUS |
| 2 | Irlanda, Portugal | IRL, PRT |
| 3 | África do Sul, Índia, Nigéria, Angola, Moçambique | ZAF, IND, NGA, AGO, MOZ |

**Não medido até aqui:** tamanho de mercado, marca fora dos EUA, lei de idioma em
Quebec, comportamento da faixa etária fora dos EUA, qual ficha cada loja mostra.
A rodada 1 existe para medir isso.

## 2. Decisões do dono

Nenhuma bloqueia a rodada 1. A recomendação do controlador vem em cada linha.

| # | Decisão | Recomendação | Trava |
| --- | --- | --- | --- |
| I1 | Quais países entram e em que onda | **Decidido em 2026-12-19:** os doze países, nas quatro ondas da seção 1 | — |
| I2 | Ficha nas lojas que não listam Inglês (EUA) | **Decidido em 2026-12-19:** se a sonda vier em inglês, nada; se vier em português, o idioma principal passa a Inglês (EUA). Sem fichas por país | INT-K1 |
| I3 | Vocabulário das aulas | **Decidido em 2026-12-19:** termo genérico igual em todos os países, nos dois idiomas, sem variante por país. Tabela de troca na [ADR](../adr/ADR-2026-12-19-abertura-internacional-porta-p1.md) | INT-C2, INT-A3 |
| I4 | Preço por país | **Decidido em 2026-12-19:** um degrau abaixo do concorrente mais barato de cada loja, com o anual em cinco vezes o mensal. Tabela aprovada no [roteiro](../store/ROTEIRO_ABERTURA_PAISES.md#preços-aprovados-pelo-dono-em-2026-12-19). EUA e Brasil não mudam | INT-K1, INT-K2 |
| I5 | União Europeia: comerciante ou não | **Decidido em 2026-12-23:** abrir como não comerciante, com a declaração que já estava no console. [ADR](../adr/ADR-2026-12-23-abertura-internacional-ondas-2-e-3.md) | INT-K3 |
| I6 | Nome fora dos EUA | **Decidido em 2026-12-19:** `RadTech Daily` em inglês e "Radiant" em português; Portugal na P2 | Porta P2 |
| I7 | Versão nova do app | **Decidido em 2026-12-19:** 1.9.0 com a troca de termos, a data sem ambiguidade em inglês e o widget no idioma do app. A onda 1 não espera por ela | INT-A2, INT-A3 |
| I8 | Canadá: abrir sem francês | **Decidido em 2026-12-19:** abre em inglês | — |

## 3. Como as três IAs trabalham

Valem as regras 1, 3, 5 e 6 da
[seção 3 do plano dos EUA](2026-11-29-lancamento-eua.md#3-como-as-duas-ias-trabalham)
(ler `AGENTS.md`, uma branch e uma PR por task, nada para fora sem ordem do dono,
fato jurídico e de loja com fonte primária e data). O que muda aqui:

1. **Uma worktree por faixa**, criada da `main` atualizada com
   `git worktree add --no-track -b int/<id>-<slug> ../Radiant-int-<a|b|c> origin/main`.
   O checkout principal fica com o controlador. Diante de `PROJECT_BUSY`, pare e
   relate.
2. **Worktree nova não tem o que o git ignora.** Antes de abrir run, provisione
   `Conteúdo/extrações/*/pages.json` e `excerpts.json` e `radiant-api/node_modules`
   (lição de 2026-09-23 no `AGENTS.md`). Task só de `docs/` também valida.
3. **Arquivo compartilhado tem dono.** Só o controlador edita este plano,
   `docs/STATUS.md`, `docs/FILA.md`, `docs/README.md` e o roteiro. Só a faixa A
   mexe em `radiant-app/`. As faixas B e C escrevem em `docs/` nas pastas
   nomeadas na task.
4. **Console é do dono.** Nenhum executor abre o App Store Connect. Leitura pela
   API da página e cliques ficam com o controlador e o dono (tasks INT-K).
5. **Número tem comando ou fonte.** Mercado, preço de concorrente e parcela de
   iPhone entram com link e data de acesso, ou como "não verificado".
6. **Rodada 1 é só leitura do produto.** Nenhuma linha de `radiant-app/` muda.

### Retorno obrigatório

Arquivo `docs/handoff/abertura-internacional/<ID>-retorno.md`, incluído na PR e
colado na resposta ao dono, no
[modelo do plano dos EUA](2026-11-29-lancamento-eua.md#retorno-obrigatório-ao-fim-de-cada-task).

### Como o controlador avalia

Critérios de pronto com evidência; diff dentro do escopo; verificação refeita por
amostra (um número remedido, uma fonte aberta, um "X está ligado a Y" conferido no
código); nenhuma ação externa. Resultado: **aceita**, **devolvida** com prompt de
correção, ou **bloqueada à espera do dono**. O quadro da seção 5 é do controlador.

## 4. Rodadas

### Rodada 1 — levantar (as três em paralelo, sem arquivo em comum)

**INT-A1 · O app fora dos EUA (Claude Opus 5.5).** Só leitura do código; escrita em
`docs/evidence/2026-12-19-abertura-internacional/a1-app-por-pais.md`. Medir, com o
comando que remede cada item:

- o resolvedor de idioma para as listas de cada país (`en-GB`, `en-AU`, `en-NZ`,
  `en-CA`, `fr-CA`, `en-PH`, `fil-PH`, `en-IE`, `en-ZA`, `en-IN`, `en-NG`, `pt-PT`,
  `pt-AO`, `pt-MZ`) e se há teste para cada uma;
- a faixa etária (`src/features/age-assurance/`): o que o app faz quando a API da
  Apple não se aplica à região ou não responde; algum caminho bloqueia o uso?
- a tela de assinatura: formatação de `GBP`, `AUD`, `NZD`, `CAD`, `PHP`, `EUR`,
  `ZAR`, `INR`, `NGN` e `USD` no Hermes, incluindo o equivalente mensal do anual;
- os links legais (`src/config/legal.ts`): que página cada idioma abre e o que
  nelas é específico dos EUA ou do Brasil;
- textos de interface, notificação e widget em `en-US` e `pt-BR` que citam país,
  moeda, lei ou unidade dos EUA ou do Brasil;
- datas, números e primeiro dia da semana com o locale do aparelho.

*Pronto:* uma tabela por item com "funciona / defeito / não verificado"; cada
defeito tem arquivo e linha; a lista final diz o que impede abrir e o que é só
aspereza. Nenhuma linha de produto mudou.

**INT-B1 · Conformidade e marca por país (Antigravity).** Entregar
`docs/legal/internacional/matriz-de-conformidade.md`, no formato da
[matriz dos EUA](../legal/eua/matriz-de-conformidade.md): uma linha por norma e
país, com "aplica-se ao Radiant?", fonte primária, data, ação e dono da ação.
Cobrir os doze países em:

- privacidade (UK GDPR, GDPR, PIPEDA e Quebec Lei 25, Privacy Act da Austrália e
  da Nova Zelândia, DPA das Filipinas, POPIA, DPDP da Índia, NDPA da Nigéria, leis
  de Angola e Moçambique) frente a "Dados não coletados" e ao backup no iCloud;
- crianças e idade: código de design do Reino Unido, regras de idade em loja,
  classificação etária por região;
- assinatura e consumidor: renovação automática, direito de desistência, o que a
  Apple já cobre;
- União Europeia: status de comerciante no DSA para pessoa física com receita de
  assinatura, e o que é publicado na ficha;
- idioma: exigência de francês em Quebec para app vendido na loja do Canadá;
- imposto e cadastro: o que a Apple recolhe, formulários por país, retenção;
- marca: busca por `RadTech Daily`, "Radiant" e "RadiAnt" nos registros do Reino
  Unido, Canadá, Austrália, Nova Zelândia, União Europeia, Filipinas, África do
  Sul e Índia, e na App Store de cada país.

*Pronto:* cada linha tem fonte e data ou "não verificado"; há uma lista do que
impede abrir cada país e uma do que pede advogado; o documento diz que **não é
parecer jurídico**.

**INT-C1 · Mercado, terminologia e loja por país (Codex).** Entregar
`docs/research/internacional/2026-12-19-mercado-e-terminologia.md`. Por país:

- nome da profissão e do curso, órgão de registro e se há exame nacional;
- estimativa de estudantes e profissionais, com fonte; parcela de iPhone, com fonte;
- três a cinco apps concorrentes na App Store do país, com preço de assinatura
  lido na página pública e data;
- termos que mudam em relação ao `en-US` do app (por exemplo "radiographer",
  grafia britânica, unidades) e em relação ao `pt-BR` para Portugal, Angola e
  Moçambique, cada um com exemplo tirado de
  `radiant-app/src/features/student-checkpoints/batches/locales/en-US/` ou da
  fonte em português;
- palavras de busca prováveis na loja, para a ficha.

*Pronto:* toda estimativa tem link e data; a tabela final ordena os países por
público alcançável no iPhone e diz onde a diferença de vocabulário atrapalha a
compreensão e onde só soa estrangeira.

**INT-K1 · Sonda da Nova Zelândia (controlador e dono).** Não depende das outras.
Passos 1 a 4 do [roteiro](../store/ROTEIRO_ABERTURA_PAISES.md#5-passo-a-passo-de-um-território):
o dono define o preço em NZD e abre o território; o controlador lê a página
`apps.apple.com/nz/app/id6797078156` e registra idioma da ficha, nome e preço.
*Pronto:* a pergunta da decisão I2 tem resposta medida.

**Porta P1:** o dono lê os três retornos e a sonda e fecha I1, I2, I3, I6, I7 e I8.

### Rodada 2 — preparar (detalhada em 2026-12-19, depois da P1)

Três tasks em paralelo, sem arquivo em comum. A INT-A2 e a INT-C2 formam a 1.9.0;
a INT-B2 destrava a onda 1.

**INT-A2 · Código da 1.9.0 (Claude Opus 5.5).** Em `radiant-app/`:

- data sem ambiguidade em inglês: `formatShortDate` (`src/localization/catalog.ts`)
  deixa de devolver `01/05/2027` em `en-US` e passa a escrever o mês por extenso
  abreviado; o português não muda;
- widget no idioma do app: quando o aparelho não tem inglês nem português, o widget
  segue o mesmo idioma que o app resolveu (`RadiantWidgets.swift`), não o português;
- as quatro frases da interface que dizem "tecnólogo" ou "technologist"
  (`pixelCopy.ts`, `firstRunCopy.ts`) passam aos termos da I3, com os testes que as
  citam;
- testes do resolvedor para as catorze listas de idioma da INT-A1.

*Pronto:* cada correção tem um teste visto falhando com o defeito que nomeia, e a
execução vermelha está na evidência; `EXPO_NO_DOTENV=1 npm run quality` verde no
Node 20; o pt-BR fica idêntico fora das quatro frases. **Não toca em
`content-manifest/` nem nos lotes gerados**, não sobe o número da versão e não faz
build.

**INT-B2 · Páginas legais para fora dos EUA (Antigravity).** Em `docs/legal/`:

- política de privacidade em inglês: sai a frase que a limita aos Estados Unidos e
  entram os pontos da seção 5 da [matriz](../legal/internacional/matriz-de-conformidade.md)
  (idade de consentimento por região, responsável e canal de contato, direitos do
  titular e autoridades do Reino Unido e da Irlanda), sem mudar o que o app faz;
- página de suporte em inglês e em português alinhadas ao app atual, com o backup
  opcional no iCloud;
- respostas dos questionários de loja por região e o prazo da Apple para as duas
  perguntas novas de classificação etária, com a data conferida em fonte da Apple;
- palavras-chave sugeridas para a ficha em inglês que cubram "radiographer" e
  "medical imaging", dentro do limite de 100 caracteres.

*Pronto:* cada afirmação da política sobre o que o app faz tem o arquivo e a linha
que a sustenta; o texto fica em `docs/legal/` pronto para publicar. **Não publica
página, não muda a ficha.**

**INT-C2 · Troca de termos nas aulas (Codex).** Em `content-manifest/rtg-2026/aulas/`
(português) e `content-manifest/rtg-2026/aulas/en-US/` (inglês), aplicando a tabela
da I3. Em duas etapas:

1. **Amostra:** as unidades `m01` e `m07` nos dois idiomas, com antes e depois de
   cada trecho num arquivo de revisão. Para e espera o aceite do dono.
2. **Volume:** as outras 38 unidades, só depois do aceite.

*Pronto:* nenhum "técnico", "tecnólogo", "technologist", "technician" ou
"radiographer" referindo-se à profissão nas aulas-fonte, com o comando que conta;
nenhum identificador, gabarito, ordem de alternativa ou número mudou (diff só em
campos de texto); os verificadores de conteúdo passam; frase que estourou o limite
foi reescrita, e a lista delas está no retorno. **Replanejado em 2026-12-21:** a
INT-C2 também atualiza `content-manifest/rtg-2026/unidades-en-US.json` e regenera
os lotes com `scripts/content/build-rtg-batches.mjs`. O plano original deixava a
regeneração para a INT-A3, e isso não fecha: `RtgCatalog.test.ts` roda o `--check`
do gerador, então aula alterada sem lote regenerado reprova `app-test` e
`app-quality` (medido na amostra: `rtg-en-US-unit-label-mismatch:m01:summary`).

**INT-K1 · Sonda da Nova Zelândia** concluída em 2026-12-21: a ficha pública veio
em inglês, então, pela I2, o idioma principal da loja não muda.

**Porta P2:** o dono aceita a amostra da C2 (**aceita em 2026-12-21**), fecha I5
(União Europeia) e aprova o texto da política. A I4 (preço) foi fechada em 2026-12-19.

### Rodada 3 — onda 1

- **INT-K2 (controlador e dono):** Canadá, Filipinas, Reino Unido e Austrália pelo
  roteiro, um território por vez, com leitura de volta e página pública.
- **INT-A3 (Opus 5.5):** depois da INT-C2 mesclada (os lotes já vêm dela),
  acrescentar ao verificador de termos uma regra que reprova a volta de "tecnólogo"
  e "technologist" (vista falhando), subir a versão para 1.9.0 e parar antes do
  build.
- **INT-B3 (Antigravity):** respostas de suporte e plano de reversão por país.
- **INT-C3 (Codex):** conferência das páginas públicas das quatro lojas contra a
  ficha aprovada.

**Porta P3:** o dono decide a onda 2 com o resultado da onda 1.

### Rodada 4 — ondas 2 e 3

- **INT-K3:** feita em 2026-12-24: Irlanda, Portugal e a onda 3 abertos de uma vez, depois da 1.9.1.
- **INT-C4:** acompanhamento de duas semanas, no modelo de
  [`acompanhamento-duas-semanas.md`](../store/eua/acompanhamento-duas-semanas.md).

### Rodada 5 — fechar

O controlador atualiza `STATUS.md` e o roteiro com o que abriu, o preço e a data, e
registra as lições no `AGENTS.md`.

## 5. Quadro das tasks (só o controlador edita)

| Task | Faixa | Estado | Branch / PR | Observação |
| --- | --- | --- | --- | --- |
| INT-A1 | A — Opus 5.5 | **ACEITA** em 2026-12-19, com ressalvas | `claude/int-a1-app-por-pais-a3e163` / PR 143 | Nada no app impede abrir; nenhuma tela vista em aparelho |
| INT-B1 | B — Antigravity | **ACEITA** em 2026-12-19, com uma correção | `int/b1-conformidade-por-pais` / PR 145 | Os oito registros de marca ficaram "não verificado" (CAPTCHA ou login) |
| INT-C1 | C — Codex | **ACEITA COMO PARCIAL** em 2026-12-19 | `int/c1-mercado-e-terminologia` / PR 144 (rascunho) | Preços servem; o tamanho de mercado não serve para ordenar países |
| INT-K1 | Controlador e dono | **CONCLUÍDA** em 2026-12-21 | — | Ficha pública da Nova Zelândia em inglês (`RadTech Daily`, NZD 49.99 e 249.99); pela I2, nada a trocar. Lida pela web, não num iPhone de lá |
| INT-A2 | A — Opus 5.5 | **ACEITA** em 2026-12-21, com ressalvas | `claude/int-a2-codigo-1-9-0-00233d` / PR 147 | Widget e data no aparelho não vistos; fecham no build da 1.9.0 |
| INT-B2 | B — Antigravity | **ACEITA** em 2026-12-21, com ressalvas | `int/b2-paginas-legais-internacionais` / PR 149 (mesclada) | Conferida por amostra; os três HTMLs foram publicados em 2026-12-22, com hashes conferidos no servidor e pela URL (condição da onda 1 cumprida); sem revisão de advogado |
| INT-C2 | C — Codex | **ACEITA** em 2026-12-22, com ressalvas | `int/c2-termo-generico-nas-aulas` / PR 151 (mesclada) | 40 unidades nos dois idiomas, lotes regenerados; conferida campo a campo contra a `main` (só textos mudaram). Exceção aprovada pelo dono: `s-rt` em português usa "profissional de radioterapia". Validadores locais não refeitos pelo controlador; vale o CI |
| INT-A3 | A — Opus 5.5 | **ACEITA** em 2026-12-22, com ressalvas | `claude/int-a3-verificador-1-9-0-9fc3ec` / PR 153 (mesclada) | Regra conferida pelo controlador com os três defeitos injetados; versão 1.9.0; build não feito. "técnico" sozinho ficou fora da regra (falso positivo) |
| INT-K2 | Controlador e dono | **CONCLUÍDA** em 2026-12-23 | — | Canadá, Reino Unido, Austrália e Filipinas no ar, com a ficha em inglês, a 1.9.0 e os preços aprovados nas quatro páginas públicas. Não visto num iPhone com conta de lá |
| INT-B3 | B — Antigravity | **ACEITA** em 2026-12-22, com ressalvas | `int/b3-suporte-e-reversao-por-pais` / PR 156 (mesclada) | Conferida por amostra (um modelo de 31 lido inteiro); cita leis de consumo sem revisão de advogado |
| INT-C3 | C — Codex | **ACEITA** em 2026-12-23, com ressalvas | `int/c3-conferencia-das-lojas` / PR 159 | Cinco lojas conferem com a ficha; as seis diferenças são todas da consulta `lookup`, que fica atrás da página. Leituras do controlador batem por amostra |
| INT-K3 | Controlador e dono | CONCLUÍDA em 2026-12-24 | — | 1.9.1 liberada e os sete países abertos no console de uma vez, com ordem do dono: África do Sul, Índia, Nigéria, Irlanda, Portugal, Angola e Moçambique. Preços da tabela lidos na confirmação; assinaturas em 14 países; app em processamento nos sete novos. Páginas públicas ainda por ler ([evidência](../evidence/2026-12-19-abertura-internacional/k-envio-1-9-1-e-ondas-2-3.md)) |
| INT-B4 | B — Antigravity | ACEITA em 2026-12-23 | `int/b4-privacidade-pt-rgpd` / PR 162, mesclada em `dad8a153` | Política em português com RGPD, Lei 58/2019 e CNPD. Publicada pelo controlador em 2026-12-23, hash conferido no servidor e pela URL |
| INT-C5 | C — Codex | ACEITA em 2026-12-23 | `int/c5-ficha-pt-pt` / PR 163, mesclada em `f6248560` | Textos da ficha em `pt-PT`, com o nome `RadTech Daily`. Colados no console na versão 1.9.1; as novidades da 1.9.1 foram redigidas pelo controlador e aprovadas pelo dono |
| INT-A4 | A — Opus 5.5 | ACEITA em 2026-12-23 | `claude/int-a4-nome-pt-pt-1-9-1-3af05c` / PR 164, mesclada em `2376f559` | `RadTech Daily` sob o ícone, nas telas e no widget em todo português fora do Brasil (o dono escolheu em 2026-12-23, mudando a I6 para Angola e Moçambique); versão 1.9.1, build 26, aprovada e liberada em 2026-12-24. Escolha da pasta de idioma medida no macOS, não num iPhone |
| INT-C4 | C — Codex | ENTREGUE em 2026-12-24 (em rascunho) | `internacional/int-c4-acompanhamento` | Acompanhamento de duas semanas dos 12 países novos em [`acompanhamento-duas-semanas.md`](../store/internacional/acompanhamento-duas-semanas.md) |

### Rodada 1 — o que o controlador conferiu e o que vai à porta P1

Conferência de 2026-12-19, por amostra. As três PRs tocam só os dois arquivos
pedidos e dependem da PR 138.

| Task | Refeito pelo controlador | Resultado |
| --- | --- | --- |
| INT-A1 | Frase da política em inglês, `resolveLocale`, `formatShortDate`, `monthlyEquivalent` | Conferem com o código |
| INT-B1 | Busca na App Store de `RadTech Daily` e "Radiant" em `gb`, `au` e `pt`; registro `1412818` no WIPO | Zero app com `RadTech Daily` nas três; registro confere (`RadiAnt DICOM Viewer`, base na União Europeia `011826963`, designações CN, RU e US). **Correção:** `Radiant Radiology Patient` também aparece no Reino Unido, que o retorno não listava |
| INT-C1 | Preço do Prepry nas páginas públicas de `ca` e `gb` | Confere: mensal a CAD 69.99 e GBP 49.99 |

**Não reconferido:** faixa etária, widget e medições no Hermes (A1); as leis país a
país e os tratados de imposto (B1); as parcelas de iPhone e os números de
profissionais (C1).

Achados que mudam decisão:

- **I7 (versão nova):** não há impeditivo no app. Duas asperezas só saem com
  versão: a data em inglês em mês/dia/ano (`catalog.ts:107`) e o widget em
  português quando o aparelho não tem inglês nem português.
- **Antes da onda 1, fora do app:** a política de privacidade em inglês diz que
  vale para usuários nos Estados Unidos. Entra na INT-B2 como condição.
- **I4 (preço):** os concorrentes lidos cobram de dez a vinte vezes o valor que a
  Apple calculou para o Radiant (Reino Unido: GBP 2.99 contra GBP 39.99 a 49.99
  por mês). A equivalência com US$ 6.99 continua abaixo deles.
- **I5 e I6 (União Europeia e Portugal):** comerciante declarado publica endereço,
  telefone e e-mail; e há marca `RadiAnt DICOM Viewer` com base na União Europeia.
  A onda 2 segue parada até a P2.
- **I8 (Canadá):** o retorno lê a lei de Quebec como isentando software sem versão
  francesa, com risco residual na ficha e no site. Leitura do executor, sem
  advogado.
- **I3 (vocabulário):** "technologist" pode confundir a função no Reino Unido,
  Austrália, Irlanda, África do Sul, Nigéria e Índia; no Canadá, Nova Zelândia e
  Filipinas só soa estrangeiro. Avaliação de leitura, sem teste com alunos. O dono
  pediu em 2026-12-19 trocar "técnico" e "tecnólogo" nas aulas por termo genérico;
  a troca ainda não foi definida e, se sair, resolve esta decisão.
- **Prazo da Apple:** as duas perguntas novas de classificação etária. **2027-01-12**,
  conferido em 2026-12-21 no comunicado da Apple de 2026-11-02. O `STATUS.md` dizia
  2027-01-15 e foi corrigido.
- **Mercado:** a tabela da C1 mistura profissionais registrados, aprovados em uma
  prova e matrículas de uma escola. **Não usar para excluir país** (aviso do
  próprio executor).

## 6. Prompt de entrada de cada executor

O dono cola este texto na ferramenta, trocando `<ID>`:

```text
Você é o executor da task <ID> do plano
docs/plans/2026-12-19-abertura-internacional.md, no repositório Radiant.
Leia AGENTS.md inteiro, docs/STATUS.md e o plano antes de qualquer ação.
Siga a seção 3 do plano: worktree própria, uma branch e uma PR, run do Loop,
nada para fora sem ordem do dono. Faça só a task <ID>, cumpra o "Pronto" dela e
entregue o retorno em docs/handoff/abertura-internacional/<ID>-retorno.md.
Não faça merge. Diante de bloqueio, pare e relate.
```

## 7. O que este plano não cobre

- Android e Google Play: seguem sem acesso de produção.
- Idiomas novos (espanhol, francês): outro plano.
- Marketing e aquisição em cada país.
