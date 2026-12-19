# INT-A1 — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** COM RESSALVAS — nada no app impede abrir os doze países, mas a política de privacidade em inglês diz que vale só para usuários nos Estados Unidos, e nenhuma tela foi vista em simulador ou aparelho.
- **Branch e PR:** `claude/int-a1-app-por-pais-a3e163`, cortada da branch da PR 138; PR contra `main`, que **depende da PR 138** (o número está na resposta ao dono, porque a PR abre depois deste arquivo).
- **Run do Loop:** `run-1797712229460-6dddc900`, dois arquivos declarados; o estado final está na resposta ao dono, porque a validação vem depois da última edição.

## Feito

Os seis itens da task, com tabela, estado e comando que remede:
[`a1-app-por-pais.md`](../../evidence/2026-12-19-abertura-internacional/a1-app-por-pais.md).

| Item | Resultado |
| --- | --- |
| 1. Idioma | As 14 listas resolvem certo: 11 em `en-US`, 3 em `pt-BR`. Nenhuma tem teste sozinha; três aparecem combinadas com outras |
| 2. Faixa etária | Nenhum caminho bloqueia ou degrada o uso. A resposta da Apple não é lida por ninguém |
| 3. Preço | As dez moedas formatam com valor e moeda certos, no Hermes e no Node, com resultado igual |
| 4. Links legais | As cinco URLs respondem 200. O texto em inglês se limita aos EUA; o texto em português cita só a LGPD |
| 5. Textos | Nenhuma citação de país, moeda, lei ou unidade na interface, nas notificações e no widget |
| 6. Datas e números | Seguem o idioma do app, não a região. A data em inglês é mês/dia/ano |

## Arquivos alterados

- `docs/evidence/2026-12-19-abertura-internacional/a1-app-por-pais.md` (novo)
- `docs/handoff/abertura-internacional/INT-A1-retorno.md` (novo)

Nenhuma linha de `radiant-app/` mudou.

## Documentação atualizada

Só os dois arquivos acima. O quadro do plano, `STATUS.md` e `FILA.md` são do controlador.

## Verificação (comando e resultado, com números)

- **Roteiro do apêndice da evidência**, extraído do próprio documento e rodado: saída 0.
  São 14 listas de idioma e 12 preços anuais em dois idiomas, no Hermes 0.81.5 (simulador,
  iOS 26.5) e no Node 20.20.2. Diferenças entre os dois: só a hora em inglês
  (`3:07 PM` e `03:07 PM`) e a ausência de `Intl.PluralRules` no Hermes, que o app já trata.
- `EXPO_NO_DOTENV=1 npx jest --runInBand` em idioma, faixa etária, tela de assinatura,
  semana da liga e `src/config`: 8 suítes, 114 testes, todos passam.
- `curl` nas cinco URLs legais: 200. Três das quatro páginas próprias têm o SHA-256 do
  repositório; o suporte em português não tem.

## Problemas encontrados

**Impede abrir, no app:** nada.

**Fora do app, resolver antes de abrir país de língua inglesa:**

- **L1** — `docs/legal/eua/publicacao/privacy-policy-en-US.md:18`: "This Policy applies to
  users in the United States." Corrige-se na página, sem build.

**Aspereza, em ordem de valor:**

1. **D4** — `radiant-app/src/localization/catalog.ts:107`: a renovação da assinatura em 5 de
   janeiro aparece como `01/05/2027`, que no Reino Unido, Austrália, Nova Zelândia,
   Irlanda, Índia e Nigéria se lê 1º de maio.
2. **D1** — `radiant-app/modules/radiant-widgets/targets/widget/RadiantWidgets.swift:108`:
   aparelho sem inglês nem português na lista (só `fr-CA`, só `fil-PH`) abre o app em
   inglês e o widget em português.
3. **L3** — o suporte em português no ar é de 29 de julho; o do repositório é de 19 de
   outubro. Nenhum dos dois cita o Backup no iCloud do app. Já vale para o Brasil.
4. **L2** — `docs/legal/politica-de-privacidade.md:28`, `154`, `188` e `214`: só a LGPD, para
   leitores de Portugal, Angola e Moçambique.
5. **D2** — `radiant-app/app.json`, `locales`: com `[pt-PT, en-GB]`, o sistema escolhe o nome
   "RadTech Daily" e o app abre em português.
6. **D3** — `radiant-app/src/features/subscription/screens/SubscriptionScreen.tsx:45`: o
   equivalente mensal sai `A$3.33`, `ZAR 41.67` ou `NGN 3,325.00`, e não no símbolo local.
7. Hora em 12 h e semana do perfil começando na segunda.

## Desvios do pedido e por quê

- O Hermes foi medido com um hospedeiro mínimo, compilado numa pasta temporária, e não com
  o app. Serve para medir a formatação sem build do produto. O roteiro está na evidência.
- Um simulador temporário foi criado e apagado. Nenhum dos existentes foi usado.
- A medição incluiu o idioma do widget e o nome do ícone, que não passam pelo resolvedor
  do app. Foi onde apareceram D1 e D2.

## Não feito ou não verificado

- Nenhuma tela aberta: planos com preço local, quebra de linha do equivalente, widget,
  ícone na tela de início.
- O preço que a Apple devolve, já formatado, em cada loja.
- A folha de faixa etária em aparelho, e em quais dos doze países a Apple diz que a regra
  vale.
- A hora com o ajuste "24 horas" do aparelho.
- O que a lei de cada país exige da política de privacidade: é da INT-B1.

## Decisões que esperam o dono

- **I7 (versão nova):** esta task não achou motivo para exigir uma. A recomendação é abrir
  com a 1.8.0 e levar D4 e D1 na próxima versão.
- **L1:** autorizar a troca da frase na página em inglês antes da primeira abertura em
  inglês, inclusive a sonda da Nova Zelândia.
- **L3:** autorizar a publicação do suporte em português atualizado, depois de ele citar o
  Backup no iCloud.

## O que a próxima task precisa saber

- **INT-A2:** nada é impeditivo, então ela se reduz aos testes do resolvedor, como o plano
  prevê. Se o dono quiser D4 e D1 juntos: D4 pede só um formato sem ambiguidade (mês por
  extenso) em `formatShortDate`, com cinco chamadas em quatro arquivos; D1 é trocar `"pt"`
  por `"en"` na linha 108, com teste do lado Swift ainda por criar.
- **INT-B1 e INT-B2:** L1, L2 e L3 são insumo direto. Corrigir a frase de L1 não resolve o
  que UK GDPR, GDPR ou PIPEDA possam pedir.
- **INT-K1 (sonda):** a página pública não mostra os defeitos do app. Com um aparelho na
  loja da Nova Zelândia, vale ler o preço e o equivalente na tela de planos.
