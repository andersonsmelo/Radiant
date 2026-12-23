# Como o espanhol entra no app: proposta (TRI-A1)

- **Data:** 2026-12-23
- **Estado:** proposta. Nada aqui foi implementado.
- **Base lida:** `trilha/plano-mais-15` em `deac28d1`.
- **Decisão que a motiva:** [ADR 2026-12-23](../../adr/ADR-2026-12-23-trilha-mais-15.md), item 2.

## Resumo

1. O idioma entra como `'es'`, sem região, em `AppLocale`.
2. O compilador acusa 3 lugares que faltam. Outras 16 comparações de idioma ele não
   acusa, e 10 delas mostrariam texto em português ou a regra errada a quem lê
   espanhol. A lista está na seção 3.
3. O carregador de aulas passa a escolher a sobreposição por um mapa de idiomas, e só
   carrega a do idioma ativo.
4. O gerador troca o bloco fixo de `en-US` por um laço sobre os idiomas traduzidos.
5. O `es` só é ligado no resolvedor quando a interface e as 40 unidades estiverem
   traduzidas. Até lá, aparelho em espanhol continua em inglês.

## 1. Por que `'es'` e não `'es-ES'` ou `'es-419'`

O plano pede um espanhol neutro só. Uma etiqueta com região promete uma variante que
não existe, e `Intl` aplica a ela as regras daquele país. `es` sem região é aceito por
`Intl`, por `Locale` no iOS e pela pasta `es.lproj`.

## 2. Resolvedor

Em `radiant-app/src/localization/catalog.ts`:

```ts
export type AppLocale = 'pt-BR' | 'en-US' | 'es';

export function resolveLocale(locales) {
    for (const { languageTag } of locales) {
        const language = languageTag.split(/[-_]/, 1)[0].toLowerCase();
        if (language === 'pt') return 'pt-BR';
        if (language === 'en') return 'en-US';
        if (language === 'es') return 'es';
    }
    return 'en-US';
}
```

- A regra não muda: vale o primeiro idioma reconhecido da lista do aparelho. Quem usa
  `[es-MX, en-US]` hoje vê inglês e passará a ver espanhol.
- Catalão, galego e basco continuam caindo no inglês, se não houver outro idioma na
  lista do aparelho.
- `resolveAppName` precisa do ramo `es`. O nome em espanhol não foi decidido; a
  proposta é manter `RadTech Daily` até o dono dizer outra coisa.
- `defaultLocale` segue `pt-BR`, porque é o idioma-fonte.
- O teste "só es-MX" de `localization.test.tsx` hoje espera inglês e vai mudar.

### Chave de liga

O tipo pode ganhar `'es'` antes de o idioma ir ao ar. O `if (language === 'es')` é a
última linha a entrar, num commit próprio. Assim a tradução chega à `main` em pedaços
sem que ninguém veja a trilha misturada. Os roteiros E2E usam `radiantLocale: 'es'`:
`localeLaunchArgument.ts` hoje só aceita `pt` e `en`, e precisa aceitar `es` sem passar
pelo resolvedor enquanto o idioma estiver desligado.

## 3. O que muda na interface

### O compilador acusa (`Record<AppLocale, …>`)

| Lugar | O que falta |
| --- | --- |
| `localization/catalog.ts`, `catalogs` | o catálogo `es`, com `satisfies Record<CopyKey, string>` como o `en-US` |
| `config/legal.ts`, `urlsByLocale` | endereços de privacidade e suporte em espanhol; sem página própria, os do inglês |
| `rtgImageAlt.ts`, assinatura de `localizeImageResolver` | aceita só os dois idiomas |

### O compilador não acusa

São comparações `=== 'en-US'` ou `=== 'pt-BR'` com dois ramos. Com um terceiro idioma,
elas escolhem o ramo errado em silêncio.

| Lugar | O que o aluno em espanhol veria |
| --- | --- |
| `localization/diagramCopy.ts`, `diagramAlt` | descrição das figuras em **português** |
| `settings/screens/ImageCreditsScreen.tsx` (2 lugares) | créditos em **português** |
| `student-checkpoints/batches/rtgImageAlt.ts` | descrição das imagens em **português** |
| `student-checkpoints/batches/rtgBatchFactory.ts` (rótulo da família e recompensa) | "Múltipla escolha" e "Unidade concluída" em **português**, já gravados no lote |
| `localization/formats.ts`, `formatRank` | posição na liga como `2nd`; em espanhol é `2.º` |
| `localization/catalog.ts`, `formatShortDate` | `05/01/2027`, que muda de sentido entre países; a proposta é o mês por extenso, como no inglês |
| `bench/BenchControlRow.tsx` e `parameter-lab/labModels.ts` | decimal com ponto; ver "Decisões" |
| `progress/components/AccountSyncCard.tsx` (4 lugares) | nada de errado: a mensagem traduzida, como no inglês |
| `app/_layout.tsx`, tela de falha ao abrir | nada de errado, igual |
| `subscription/screens/SubscriptionScreen.tsx` | nada de errado, igual |

`correctAnswerText`, em `LessonFlowScreen.tsx`, escreve `certo`, `errado`, `verdadeiro`
e `falso` direto no código. Quem erra um verdadeiro ou falso em inglês já lê essas
palavras em português hoje. É um defeito anterior a esta task; o espanhol o herda.

**Guarda proposta:** um teste que lê a AST de `src/` e reprova comparação de idioma com
`'pt-BR'` ou `'en-US'` fora de uma lista julgada. É a única forma de a lista acima não
voltar a crescer.

Cada `*Copy.ts` ganha um terceiro objeto (`lessonFlowEs`), ao lado dos dois atuais. O
texto vem da faixa C, com o glossário como contrato.

### Código nativo

- `app.json`: `locales` ganha `"es": "./src/localization/native/es.json"`, e
  `supportedLocales` do `expo-localization` ganha `"es"`.
- `modules/radiant-widgets/targets/widget/WidgetLanguage.swift` repete a regra do
  resolvedor e só conhece `pt` e `en`. `RadiantWidgets.swift` escolhe entre dois blocos
  de texto. Os dois precisam do terceiro ramo; sem ele, o widget fica em inglês com o
  app em espanhol.
- Tudo isto exige build nova. Não chega por OTA.

## 4. Carregador das sobreposições

Hoje `ProductionCurriculumCatalog.ts` importa `RTG_2026_EN_US_OVERLAYS` no topo do
módulo. Todo aparelho avalia a tradução inglesa, até o que está em português. Os
arquivos de `locales/en-US/` somam 3.592.683 bytes de fonte (675.726 com `gzip -9`), medidos em
2026-12-23 com `cat locales/en-US/*.ts | wc -c`. O espanhol deve ter tamanho parecido.

Proposta:

```ts
type LocaleOverlays = {
    overlays: Readonly<Record<string, RtgUnitLocaleOverlay>>;
    presentations: Readonly<Record<string, RtgPresentationOverlay>>;
};

// O require fica dentro da função: o Metro empacota os dois, e o app só avalia o do idioma ativo.
const OVERLAYS: Record<Exclude<AppLocale, 'pt-BR'>, () => LocaleOverlays> = {
    'en-US': () => require('./batches/locales/en-US/index').RTG_2026_LOCALE,
    es: () => require('./batches/locales/es/index').RTG_2026_LOCALE,
};
```

- O `Record` faz o compilador recusar idioma novo sem sobreposição.
- `applyRtgLocaleOverlay` não muda. Os campos `locale: 'en-US'` de
  `RtgUnitLocaleOverlay` e de `extractRtgUnitOverlay` passam a
  `Exclude<AppLocale, 'pt-BR'>`.
- O progresso do aluno não é tocado: a sobreposição só troca texto, e os `id` e o
  `contentVersion` vêm do lote em português.
- O pacote do app cresce mesmo assim. O ganho do `require` é de memória e de tempo de
  abertura, e **não foi medido**.

## 5. Gerador e verificador

- `build-rtg-batches.mjs` tem o bloco de `en-US` escrito por extenso: leitura,
  verificação, paridade, lote, `presentations.ts`, `index.ts`, arquivos sobrando. Ele
  vira um laço sobre `['en-US', 'es']`. A regra `ARRT|ASRT` continua só no inglês.
- **Prova de que o laço não mudou nada:** o `--check` do gerador precisa passar com os
  lotes de `en-US` iguais byte a byte, antes de existir qualquer arquivo em `aulas/es/`.
- Entradas novas: `aulas/es/<unidade>.json`, `unidades-es.json` e
  `RTG_IMAGE_ALT_ES`.
- `rtg-lesson-lint.mjs` deduz o idioma pela pasta `en-US` e trata o resto como
  português. Precisa reconhecer `es`, senão aplica a lista de palavras reservadas do
  português e não vê palavra de veredito em espanhol (`correcto`, `incorrecto`,
  `acertaste`) nas reações da conversa. O mesmo vale para "todas las anteriores".
- `rtg-profession-terms.mjs` e `rtg-national-terms.mjs` precisam da lista em espanhol,
  tirada do glossário da TRI-C1.
- `rtgBatchFactory.ts`: `FAMILY_LABEL`, `TRY_AGAIN_BY_LOCALE` e a recompensa viram um
  mapa por idioma.
- `rtg-parity.mjs` não muda: compara estrutura, e não idioma.

O tipo `explainer` já nasce pronto para isto. Legenda, descrição, pergunta e
alternativas passam pela sobreposição, e o diagrama não tem texto. O limite de 20
palavras por legenda vale por idioma. O espanhol costuma ficar mais longo que o inglês,
e a tradução da TRI-C1 dirá se o limite aperta.

## 6. Ordem de entrega sugerida

1. Laço de idiomas no gerador e carregador por mapa, sem arquivo novo. O `--check`
   prova que nada mudou.
2. `'es'` no tipo, com o catálogo da interface e os lugares da seção 3. Idioma ainda
   desligado no resolvedor.
3. `aulas/es/`, por lotes de unidades.
4. Código nativo e widget.
5. A linha do resolvedor, depois de percorrer a trilha em espanhol no simulador.

## 7. Decisões que esperam o dono

1. **Nome do app em espanhol.** Proposta: `RadTech Daily` até decisão em contrário.
2. **Separador decimal.** Espanha e boa parte da América do Sul usam vírgula; México e
   América Central usam ponto. O texto da aula e o do app precisam seguir a mesma
   escolha. Depende do guia de estilo da TRI-C1.
3. **Privacidade e suporte em espanhol.** Sem página traduzida, o link abre a versão em
   inglês. A tradução jurídica está fora do plano atual.

## O que não foi verificado

- `Intl` no Hermes com `es` (plural, data e número) em aparelho.
- O efeito do `require` tardio no tempo de abertura.
- Se há outros textos em português fixos no código além de `correctAnswerText`: a busca
  procurou comparações de idioma, e não frases soltas.
