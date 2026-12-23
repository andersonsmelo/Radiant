# Roteiro de abertura em outros países (App Store)

Escrito em 2026-12-18. Parte do que o lançamento nos EUA já deixou pronto
([plano](../plans/2026-11-29-lancamento-eua.md),
[roteiro do console](eua/roteiro-app-store-connect.md)) e lista o que falta para
abrir o app em países de língua inglesa e portuguesa. **Nada aqui foi alterado no
console.** Cada abertura de território, mudança de preço ou de ficha depende de
ordem do dono.

Só iOS. O Android segue sem acesso de produção (D7 do plano dos EUA).

## 1. Estado medido em 2026-12-18

Lido pela API interna do App Store Connect, só com GET, na sessão do dono.

| Item | Valor |
| --- | --- |
| Idioma principal do app na loja | `pt-BR` |
| Fichas existentes | Português (Brasil) e Inglês (EUA) |
| Territórios com o app disponível | 1 de 175 (Brasil) |
| Territórios com as assinaturas disponíveis | Brasil e Estados Unidos |
| Novos territórios entram sozinhos | não (`availableInNewTerritories: false`) |
| Estado das duas assinaturas | `APPROVED` |

A 1.8.0 (24) foi liberada e o app abriu nos EUA em 2026-12-19
([`STATUS.md`](../STATUS.md)); a linha de territórios acima é de antes disso. A
execução segue o [plano de abertura internacional](../plans/2026-12-19-abertura-internacional.md).

### Preços que a Apple calculou a partir do real

São os que valeriam hoje se o território fosse aberto sem mexer no preço. Nos EUA
era este o caso (US$ 2.99 e US$ 22.99) até o dono fixar US$ 6.99 e US$ 49.99, que
valem a partir de 2026-12-19.

| Território | Moeda | Mensal | Anual |
| --- | --- | --- | --- |
| Brasil (base) | BRL | 19,90 | 149,90 |
| Estados Unidos (a partir de 2026-12-19) | USD | 6.99 | 49.99 |
| Canadá | CAD | 3.99 | 29.99 |
| Reino Unido | GBP | 2.99 | 22.99 |
| Austrália | AUD | 4.99 | 39.99 |
| Nova Zelândia | NZD | 4.99 | 39.99 |
| Filipinas | PHP | 199 | 1490 |
| Irlanda | EUR | 2.99 | 24.99 |
| Portugal | EUR | 2.99 | 24.99 |
| África do Sul | ZAR | 59.99 | 499.99 |
| Angola | USD | 2.99 | 22.99 |
| Moçambique | USD | 2.99 | 22.99 |
| Índia | INR | 299 | 2299 |
| Nigéria | NGN | 4900 | 39900 |

Canadá, Reino Unido, Austrália e Nova Zelândia estão em menos da metade do preço
americano novo. O preço por país é decisão do dono, como foi a D6.

### Preços aprovados pelo dono em 2026-12-19

Regra do dono: abaixo dos concorrentes, mas perto. O mensal fica um degrau abaixo
do concorrente mais barato da loja; o anual é cinco vezes o mensal. Se o valor não
existir na tabela da Apple, vale o degrau logo abaixo. **No console, em 2026-12-21:** os da Nova
Zelândia em vigor, e os de Canadá, Reino Unido, Austrália e Filipinas agendados
para 2026-12-23 (ver abaixo). Os demais países seguem no preço calculado pela Apple.

| Território | Moeda | Concorrente mais barato (mensal) | Mensal | Anual |
| --- | --- | --- | --- | --- |
| Nova Zelândia | NZD | 59.99 | 49.99 | 249.99 |
| Canadá | CAD | 49.99 | 39.99 | 199.99 |
| Reino Unido | GBP | 34.99 | 29.99 | 149.99 |
| Austrália | AUD | 59.99 | 49.99 | 249.99 |
| Filipinas | PHP | 1990 | 1490 | 7490 |
| Irlanda e Portugal | EUR | 39.99 | 34.99 | 169.99 |
| África do Sul | ZAR | 699.99 | 599.99 | 2999.99 |
| Índia | INR | 3499 | 2999 | 14999 |
| Nigéria | NGN | 59900 | 49900 | 249900 |
| Angola e Moçambique | USD | 34.99 | 29.99 | 149.99 |

Concorrentes lidos nas páginas públicas em 2026-12-19: Prepry, RadReady e
Radiologic Technologist Exam, os três preparatórios para exame. O controlador leu
as lojas dos EUA, Nova Zelândia, Canadá, Reino Unido, Austrália e Brasil; as demais
vêm da [pesquisa da INT-C1](../research/internacional/2026-12-19-mercado-e-terminologia.md).
Só o Prepry vende plano anual (NZD 399.99, CAD 249.99, GBP 199.99, AUD 299.99); nos
outros países o anual não tem concorrente para comparar.

**EUA e Brasil ficam em US$ 6.99 e R$ 19,90**, onde os mesmos concorrentes cobram
de US$ 34.99 a 49.99 e de R$ 199,90 a 299,90 por mês. O dono foi avisado de que a
regra, aplicada só aos países novos, deixa o Canadá em cerca de quatro vezes o
preço americano, e aprovou a tabela assim.

### Sonda da Nova Zelândia (medido em 2026-12-19 e 21)

Feito pelo agente no navegador interno, com a sessão e a ordem do dono; cada passo
lido de volta pela API da página.

| Passo | Estado | Medido em |
| --- | --- | --- |
| Preço mensal | NZD 49.99, com início em 2026-12-21; o anterior (NZD 4.99) fica preservado para assinantes ativos, que não existem | 2026-12-19 |
| Preço anual | NZD 249.99, com início em 2026-12-21; anterior NZD 39.99 | 2026-12-19 |
| Disponibilidade das assinaturas | Mensal e anual em Brasil, Estados Unidos e Nova Zelândia. A tela de confirmação já mostrava o preço novo | 2026-12-21 |
| Disponibilidade do app | Nova Zelândia em "De Em processamento para Disponível"; Brasil e Estados Unidos disponíveis | 2026-12-21 |
| Página pública | `itunes.apple.com/lookup?id=6797078156&country=nz` devolvia zero resultados e `apps.apple.com/nz/app/id6797078156`, 404. **Idioma da ficha ainda não lido** | 2026-12-21 |
| Página pública, horas depois | A página pública `apps.apple.com/nz/app/id6797078156`, lida em 2026-12-21 horas depois da abertura, mostra a ficha **em inglês**: nome `RadTech Daily`, subtítulo `Radiography Study & Review`, descrição em inglês, assinaturas a $49.99 e $249.99, página em `en-AU`. Pela I2, **o idioma principal da loja não muda**. A consulta `lookup` seguia devolvendo zero; lido pela web, não num iPhone com conta de lá | 2026-12-21 |

O que o console mostrou e o roteiro não sabia:

- **Preço não muda na hora.** Só existe "programar alteração de preço", e a primeira
  data aceita foi dois dias à frente. Para um país novo, agende o preço antes e abra
  a disponibilidade a partir da data, ou o país abre com o preço calculado pela Apple.
- **O valor anual não aparece na lista curta.** `249.99` deu "Nenhum resultado" até
  clicar em "Ver preços adicionais".
- **O diálogo pergunta sobre assinantes ativos.** Foi marcado "manter o preço atual
  para assinantes ativos"; sem assinante no país, não afeta ninguém.
- **Na assinatura anual o diálogo se chama "Disponibilidade de cobrança antecipada".**
  É a mesma lista de países.

### Preços das ondas 2 e 3 agendados (medido em 2026-12-23)

Com ordem do dono, agendados para **2026-12-24**, a primeira data que o diálogo
aceitou, e lidos de volta pela API da página. Nenhum desses países foi aberto.

| Território | Mensal | Anual |
| --- | --- | --- |
| África do Sul | ZAR 599.99 | ZAR 2999.99 |
| Índia | INR 2999 | INR 14999 |
| Nigéria | NGN 49900 | NGN 249900 |
| Angola e Moçambique | USD 29.99 | USD 149.99 |
| Irlanda e Portugal | EUR 34.99 | EUR 169.99 |

Com o dólar como referência, o console acertou os sete valores mensais e errou três
anuais: propôs INR 14900 e EUR 179.99 nos dois países do euro. Corrigidos à mão.

**O diálogo "Escolher país ou região" abre com todos os 175 países marcados.**
Clicar num país o desmarca. Use "Nenhum" primeiro, marque os que quer e leia a
lista de marcados antes de avançar.

### Onda 1 aberta (medido em 2026-12-23)

Com ordem do dono, depois de liberar a 1.9.0 no mesmo dia. Cada passo lido de volta
pela API da página.

| Passo | Estado |
| --- | --- |
| Preços em vigor | Os oito valores da tabela abaixo, com início em 2026-12-23 |
| Assinatura mensal | Disponível em BRA, USA, NZL, CAN, GBR, AUS e PHL; a tela de confirmação mostrou os sete preços certos |
| Assinatura anual | Idem, no diálogo "Disponibilidade de cobrança antecipada" |
| App | CAN, GBR, AUS e PHL em `PROCESSING_TO_AVAILABLE`; o diálogo avisou "mais 4 países ou regiões" e até 24 horas |
| Páginas públicas | Lidas pelo controlador em 2026-12-23, por volta das 10h30 (America/Bahia): as quatro respondem 200, com `RadTech Daily`, subtítulo `Radiography Study & Review`, versão 1.9.0 com as novidades aprovadas, e os preços da tabela (CAD 39.99/199.99, GBP 29.99/149.99, AUD 49.99/249.99, PHP 1,490/7,490). Idioma da página: `en-CA`, `en-GB`, `en-AU` e, nas Filipinas, `en-GB`. Brasil e Estados Unidos também mostravam a 1.9.0. A consulta `itunes.apple.com/lookup` ficou atrás da página (vazia nas quatro lojas novas, 1.8.0 e 12+ na Nova Zelândia): **não serve para medir disponibilidade, versão nem classificação nas primeiras horas** |

Ordem que funcionou: ler os preços, abrir a mensal, abrir a anual, abrir o app. Os
quatro países entram num diálogo só em cada uma das três telas.

### Preços da onda 1 agendados (medido em 2026-12-21)

Com ordem do dono, agendados no console para **2026-12-23**, a primeira data que o
diálogo aceitou, e lidos de volta pela API da página. **Nenhum desses países foi
aberto:** as duas assinaturas seguem disponíveis só em Brasil, Estados Unidos e
Nova Zelândia.

| Território | Mensal agendado | Anual agendado | Preço que sai |
| --- | --- | --- | --- |
| Canadá | CAD 39.99 | CAD 199.99 | 3.99 e 29.99 |
| Reino Unido | GBP 29.99 | GBP 149.99 | 2.99 e 22.99 |
| Austrália | AUD 49.99 | AUD 249.99 | 4.99 e 39.99 |
| Filipinas | PHP 1490 | PHP 7490 | 199 e 1490 |

Os quatro países entram num diálogo só por assinatura. O console calcula os outros
a partir do país de referência (aqui, o Canadá) e **erra o alvo em parte deles**:
propôs PHP 1990 no mensal e AUD 229.99 e PHP 9990 no anual. Cada linha tem a sua
lista e foi corrigida à mão antes de confirmar. Confira todas as linhas da tela
"Preço por país ou região", não só a do país de referência.

## 2. Qual ficha cada loja mostra

Lido em 2026-12-18 na
[referência de localizações da App Store](https://developer.apple.com/help/app-store-connect/reference/app-store-localizations/)
e em
[Localize app information](https://developer.apple.com/help/app-store-connect/manage-app-information/localize-app-information),
por um subagente; as páginas vieram truncadas e a tabela abaixo é o resumo dele,
não cópia literal.

| Loja | Idioma padrão | Outro idioma aceito |
| --- | --- | --- |
| Canadá | Inglês (Canadá) | Francês (Canadá) |
| Reino Unido | Inglês (Reino Unido) | — |
| Austrália | Inglês (Austrália) | Inglês (Reino Unido) |
| Nova Zelândia | Inglês (Austrália) | Inglês (Reino Unido) |
| Filipinas, Irlanda, África do Sul, Angola, Moçambique | Inglês (Reino Unido) | — |
| Portugal | Português (Portugal) | Inglês (Reino Unido) |

**Nenhuma dessas lojas lista Inglês (EUA) nem Português (Brasil).** A documentação
diz que, sem localização que case, "a próxima mais relevante" é usada, e que no
resto dos casos a ficha aparece no idioma principal — que hoje é `pt-BR`. Ela
**não diz** se Inglês (EUA) conta como "mais relevante" para uma loja de Inglês
(Reino Unido), nem se Português (Brasil) serve a Portugal. Risco concreto: a loja
do Reino Unido mostrar "Radiant — Radiologia" com descrição em português.

Três saídas, da mais barata para a mais cara:

1. **Medir com um país-sonda.** Abrir só a Nova Zelândia e ler a página pública
   (`https://apps.apple.com/nz/app/id6797078156`). Se vier a ficha em inglês, o
   problema não existe.
2. **Trocar o idioma principal para Inglês (EUA).** Toda loja sem ficha própria
   passa a cair no inglês; o Brasil continua com a ficha em português. Não foi
   conferido se a troca pede versão nova.
3. **Criar as fichas Inglês (Reino Unido), (Austrália) e (Canadá)** copiando a
   americana. Texto de versão só entra com uma versão editável, ou seja, na
   próxima depois da 1.8.0.

## 3. Ordem recomendada

| Onda | Países | O que falta |
| --- | --- | --- |
| 0 (sonda) | Nova Zelândia | Preço; ler a página pública depois de abrir |
| 1 | Canadá, Filipinas | Preço. A profissão se chama "technologist" e, nas Filipinas, "RadTech", como no nome americano |
| 1 | Reino Unido, Austrália | Preço. A profissão é "radiographer": nome e texto soam americanos, mas funcionam |
| 2 | Irlanda, Portugal | União Europeia: ver seção 4. Em Portugal, também texto brasileiro e o nome "Radiant" |
| Livre | Angola, Moçambique, África do Sul, Índia, Nigéria | Só preço. Mercados de Android; retorno pequeno no iOS |

Tamanho de mercado e número de estudantes por país **não foram medidos**.

O app em si não muda: o idioma segue o do aparelho, qualquer inglês abre em
`en-US`, qualquer português em `pt-BR` e o resto cai em inglês
([ADR de idiomas](../adr/ADR-2026-11-29-localizacao-radiant.md)). O conteúdo não
cita lei nem conselho de um país desde a 1.7
([ADR da trilha internacional](../adr/ADR-2026-11-18-trilha-internacional-e-dobrada.md)).

## 4. Pendências que não são de console

- **União Europeia, status de comerciante (DSA).** A
  [página da Apple](https://developer.apple.com/help/app-store-connect/manage-compliance-information/manage-european-union-digital-services-act-trader-requirements/)
  diz que quem se declara comerciante publica na ficha endereço ou caixa postal,
  telefone e e-mail, e que receita do app é um dos critérios. Quem decide se é
  comerciante é o próprio desenvolvedor. O dono evitou publicar endereço e
  telefone nos EUA (D4); é a mesma escolha aqui, e por isso a União Europeia fica
  na onda 2.
- **Marca.** A triagem de `RadTech Daily` cobriu só o USPTO
  ([nomes candidatos](eua/nomes-candidatos.md)). Nenhuma busca foi feita no Reino
  Unido, Canadá, Austrália ou União Europeia. Em português o nome segue "Radiant",
  e o visualizador RadiAnt é de empresa europeia: Portugal pede essa conferência.
- **Quebec.** A loja do Canadá aceita francês e o app não tem. A exigência legal
  de francês em Quebec para um app não foi verificada.
- **Imposto.** A retenção para pessoa física no Brasil não foi verificada nem
  para os EUA (D6); vale o mesmo para cada país novo.
- **Suporte.** As páginas de privacidade e suporte em inglês já existem e servem
  a qualquer país de língua inglesa.

## 5. Passo a passo de um território

O dono clica; o agente lê de volta pela API da página (lição de 2026-10-10 no
`AGENTS.md`).

1. **Preço.** Em cada assinatura, Preços da assinatura → alterar o território.
   O console mostra o valor antes de salvar. Conferir depois:
   `/iris/v1/subscriptions/<id>/prices?filter[territory]=<AAA>&include=subscriptionPricePoint`.
   Mensal `6812298965`, anual `6812340573`.
2. **Disponibilidade das assinaturas.** Nas duas, incluir o território. Conferir:
   `/iris/v1/subscriptions/<id>/subscriptionAvailability?include=availableTerritories`.
3. **Disponibilidade do app.** Preços e disponibilidade → incluir o território.
   Conferir: `/iris/v2/appAvailabilities/6797078156?include=territoryAvailabilities`.
4. **Página pública.** Abrir `https://apps.apple.com/<país>/app/id6797078156` e
   conferir idioma da ficha, nome e preço exibido.
5. **Registrar** em [`STATUS.md`](../STATUS.md) o território, o preço e a data.

Para desfazer, tire o território da disponibilidade do app; o
[plano de reversão dos EUA](eua/plano-de-reversao.md) descreve o resto.
