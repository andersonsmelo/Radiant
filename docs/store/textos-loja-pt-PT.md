# Textos de loja — RadTech Daily (pt-PT)

Proposta para a App Store de Portugal, 23 de dezembro de 2026. Adaptada da [ficha brasileira](textos-loja-pt-BR.md), com o vocabulário da [decisão I3](../adr/ADR-2026-12-19-abertura-internacional-porta-p1.md) e as [novidades aprovadas da versão 1.9.0](../evidence/2026-12-19-abertura-internacional/k-envio-1-9-0.md). Copiar apenas o conteúdo dos onze blocos de texto. As notas de versão são um registo da 1.9.0 e devem ser revistas para a versão que for submetida.

## Nome da app

```text
RadTech Daily
```

## Subtítulo

```text
Radiologia em aulas curtas
```

## Palavras-chave

```text
radiografia,anatomia,posicionamento,tomografia,ressonância,ecografia,proteção,estudo,revisão
```

## Texto promocional

```text
O pedido é para o punho direito, mas o utente aponta para o esquerdo. O que faria? Explore situações de radiologia e descubra o porquê de cada resposta.
```

## Descrição longa

```text
O pedido indica uma radiografia do punho direito. O utente aponta para o esquerdo. Antes de fazer o exame, o que deve o profissional de imagem esclarecer?

Esta é uma das situações que vai encontrar na RadTech Daily. Escolha como agir e leia a explicação da sua resposta. Pode estudar ao seu ritmo, mesmo sem ligação à Internet e sem criar uma conta. O conteúdo em português segue a variante do Brasil.

O QUE VAI ESTUDAR

• Percorra 40 unidades com 253 aulas, desde a identificação do utente e a proteção radiológica até à tomografia computorizada, à ressonância magnética e à ecografia.
• Responda a perguntas de escolha múltipla, decida se uma afirmação é verdadeira ou falsa e associe conceitos.
• Volte aos temas nas revisões espaçadas e teste os seus conhecimentos nas avaliações.

NO IPHONE

• Consulte a sequência de dias de estudo, o objetivo diário e a próxima aula nos widgets do ecrã principal.
• Se quiser participar na Liga da semana, entre no Game Center e compare os pontos de experiência (XP) que ganhou durante a semana com os de outros estudantes.

ACESSO GRATUITO

Todas as aulas, revisões e avaliações estão disponíveis sem subscrição. Começa com 5 vidas e recupera uma a cada 30 minutos, até voltar a ter 5.

Quando ficar sem vidas, poderá ter a opção de experimentar vidas ilimitadas durante 30 minutos. Esta experiência gratuita só pode ser usada uma vez e não inicia uma subscrição.

SUBSCRIÇÃO OPCIONAL

Com a subscrição RadTech Daily Ilimitado, tem vidas ilimitadas e três decorações exclusivas para o perfil. Pode escolher uma subscrição mensal ou anual. O preço é apresentado antes da compra.

A compra é cobrada na sua conta Apple após a confirmação. A subscrição renova-se automaticamente até ser cancelada. A cobrança da renovação pode ocorrer nas 24 horas anteriores ao fim do período em curso.

PARA QUEM É

Para estudantes de radiologia e profissionais de bioimagem e imagem diagnóstica que queiram rever situações da prática diária.

A aplicação destina-se ao estudo. Não substitui a avaliação de um profissional de saúde nem deve ser utilizada para tomar decisões clínicas.

Termos de utilização (EULA): https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
```

## Novidades da versão 1.9.0

```text
RadTech Daily 1.9.0

• As aulas passam a usar a expressão «profissional de imagem».
• Os widgets do ecrã principal seguem a mesma regra de idioma da aplicação.
• A área de revisão indica quando não há revisões pendentes.
• Revimos as descrições de imagens para leitores de ecrã em perguntas de tomografia computorizada e ressonância magnética, para evitar que revelem a resposta.
• Corrigimos duas perguntas, uma na unidade 22 e outra na unidade 23.
```

## Subscrições

### Nome de apresentação do grupo

```text
RadTech Daily Ilimitado
```

### Mensal — nome de apresentação

```text
Ilimitado mensal
```

### Mensal — descrição

```text
Vidas ilimitadas e 3 decorações exclusivas de perfil.
```

### Anual — nome de apresentação

```text
Ilimitado anual
```

### Anual — descrição

```text
Vidas ilimitadas e 3 decorações exclusivas de perfil.
```

## Contagem dos campos

| Campo | Caracteres | Limite |
|---|---:|---:|
| Nome | 13 | 30 |
| Subtítulo | 26 | 30 |
| Palavras-chave | 92 | 100 |
| Texto promocional | 152 | 170 |
| Descrição longa | 2206 | 4000 |
| Novidades 1.9.0 | 449 | 4000 |
| Grupo | 23 | 30 |
| Mensal · nome | 16 | 30 |
| Mensal · descrição | 53 | 55 |
| Anual · nome | 15 | 30 |
| Anual · descrição | 53 | 55 |

Palavras-chave em UTF-8 — 96 bytes.

O script lê os blocos na ordem da ficha. Conta pontos de código Unicode em NFC, incluindo espaços e quebras de linha internas. Exclui as marcas Markdown e a quebra final do bloco. Verifica também os bytes UTF-8 das palavras-chave. Os limites editoriais de 30 para o nome e 4 000 para as novidades são os usados nesta proposta.

```python
from pathlib import Path
import re, unicodedata
s = Path("docs/store/textos-loja-pt-PT.md").read_text(encoding="utf-8")
campos = re.findall(r"^`{3}text\n(.*?)\n`{3}$", s, re.M | re.S)
limites = [30, 30, 100, 170, 4000, 4000, 30, 30, 55, 30, 55]
assert len(campos) == len(limites) and campos[0] == "RadTech Daily"
for i, (campo, limite) in enumerate(zip(campos, limites), 1):
    assert campo == unicodedata.normalize("NFC", campo)
    assert 0 < len(campo) <= limite
    assert not re.search(r"radiant|\b(?:tecnólog|técnic)[oa]s?\b", campo, re.I)
    print(i, len(campo), limite)
assert len(campos[2].encode("utf-8")) <= 100
print("Bytes das palavras-chave", len(campos[2].encode("utf-8")))
```

## Evidência das afirmações

Verificação local sobre `22e585a6`, em 23/12/2026. Os caminhos abaixo são relativos a `radiant-app/`. As abreviaturas servem também para repetir os comandos na mesma sessão de terminal. A pesquisa mostra as linhas e os ficheiros com `grep -nH`. O catálogo conta uma atividade de aula por identificador único. Não soma versões traduzidas nem avaliações.

```sh
cd radiant-app
F=src/features
L=src/localization
B=$F/student-checkpoints/batches
W=modules/radiant-widgets/targets/widget
grep -hE '"unitId": "unit:rtg-2026:' "$B"/rtg-2026-*.ts | sort -u | wc -l
grep -hE '"id": "activity:rtg-2026:.*:aula-' "$B"/rtg-2026-*.ts | sort -u | wc -l
```

Resultados por ordem — **40** e **253**. A tabela indica o comando para cada afirmação, com as linhas mais relevantes. Os caminhos e identificadores internos não fazem parte dos campos da loja.

| Afirmação na ficha | Ficheiro e linhas | Pesquisa |
|---|---|---|
| 40 unidades e 253 aulas no percurso | `$B/index.ts:46`, `$B/RtgCatalog.test.ts:33,41–49,88`, `$B/rtg-2026-m01.ts:11,97` | `grep -nH -e RTG_2026_BATCHES -e listLessonSummaries "$B/index.ts" "$B/RtgCatalog.test.ts"` e as duas contagens acima |
| Caso do punho, escolha múltipla e explicações | `$B/rtg-2026-m01.ts:160,331–352`, `$F/lesson-flow/screens/LessonFlowScreen.tsx:980` | `grep -nH -e 'punho direito' -e 'punho esquerdo' -e 'explanation' "$B/rtg-2026-m01.ts" "$F/lesson-flow/screens/LessonFlowScreen.tsx"` |
| Identificação, verdadeiro ou falso e associação | `$B/rtg-2026-m01.ts:275,471,1258` | `grep -nH -e true-false -e pulseira -e matching "$B/rtg-2026-m01.ts"` |
| Anatomia, posicionamento, proteção radiológica, tomografia, ressonância e ecografia | `$B/entries.ts:43,97–99,163,252,274,439` | `grep -nHi -e esqueleto -e posicionamento -e proteção -e tomografia -e ressonância -e ultrassom "$B/entries.ts"` |
| Estudo local sem conta ou rede | `$L/profileCopy.ts:5`, `$L/settingsCopy.ts:81` | `grep -nH -e profileLocalAccount -e settingsAccountOffline "$L/profileCopy.ts" "$L/settingsCopy.ts"` |
| Português do Brasil na aplicação | `$L/catalog.ts:22,83,85–93`, `app.json:48,53` | `grep -nH 'pt-BR' "$L/catalog.ts" app.json` |
| Continuidade local quando a nuvem está indisponível | `$F/progress-sync/CloudKitPrivateAdapter.test.ts:223,244` | `grep -nH "estudo seguir local" "$F/progress-sync/CloudKitPrivateAdapter.test.ts"` |
| Revisões espaçadas e fila de revisões | `$F/spaced-repetition/services/SpacedRepetitionService.ts:96,230`, `$F/review/hooks/useReview.ts:39–47` | `grep -nH -e dueAtMs -e getDueLessons -e loadQueue "$F/spaced-repetition/services/SpacedRepetitionService.ts" "$F/review/hooks/useReview.ts"` |
| Liga da semana opcional, XP e Game Center | `$L/leagueCopy.ts:2,5–7`, `$F/league/screens/LeagueScreen.tsx:105`, `$F/league/LeagueService.ts:161,212` | `grep -nH -e leagueJoinBody -e leagueTitle -e submitWeeklyXp "$L/leagueCopy.ts" "$F/league/screens/LeagueScreen.tsx" "$F/league/LeagueService.ts"` |
| Widgets de sequência, objetivo e próxima aula | `$F/widgets/widgetSnapshot.ts:24–30,66–67,77`, `$W/RadiantWidgets.swift:161–163,195,251–254` | `grep -nH -e streakDays -e goalCompleted -e nextLesson "$F/widgets/widgetSnapshot.ts" "$W/RadiantWidgets.swift"` |
| Aulas, revisões e avaliações gratuitas | `$L/subscriptionCopy.ts:32–33`, `$F/subscription/screens/SubscriptionScreen.tsx:299` | `grep -nH subscriptionFree "$L/subscriptionCopy.ts" "$F/subscription/screens/SubscriptionScreen.tsx"` |
| 5 vidas iniciais e limite de 5, reposição de uma a cada 30 minutos | `$F/hearts/HeartsService.ts:3–11,33–46` | `grep -nH -e MAX_HEARTS -e REFILL_MIN -e elapsedIntervals "$F/hearts/HeartsService.ts"` |
| Amostra única de 30 minutos, sem cobrança ou compra automática | `$F/conversion/ConversionService.ts:12,132–134,163–174`, `$L/heartsCopy.ts:24` | `grep -nH -e SAMPLE_MINUTES -e sampleTakenAt -e setUnlimited -e previewNoCharge "$F/conversion/ConversionService.ts" "$L/heartsCopy.ts"` |
| Dois períodos de subscrição e vidas ilimitadas enquanto o direito estiver ativo | `$F/subscription/subscriptionProducts.ts:12–15`, `$F/subscription/SubscriptionService.ts:232–235,294–296` | `grep -nH -e monthly -e annual -e store.purchase -e setUnlimited "$F/subscription/subscriptionProducts.ts" "$F/subscription/SubscriptionService.ts"` |
| Três decorações exclusivas de perfil | `$F/decorations/catalog.ts:39–40,48–49,55–56`, `$F/decorations/unlocks.ts:38` | `grep -nH "kind: 'assinante'" "$F/decorations/catalog.ts"` e `grep -nH subscriber "$F/decorations/unlocks.ts"` |
| Preço antes da compra, cobrança na conta Apple e renovação automática | `$F/subscription/StoreKit2Adapter.ts:81,105`, `$F/subscription/screens/SubscriptionScreen.tsx:141,313,331,333`, `$L/subscriptionCopy.ts:48` | `grep -nH -e displayPrice -e native.purchase -e service.purchase -e purchase.selectedProduct -e subscriptionRenewalDisclosure "$F/subscription/StoreKit2Adapter.ts" "$F/subscription/screens/SubscriptionScreen.tsx" "$L/subscriptionCopy.ts"` |
| Versão 1.9.0 e expressão profissional de imagem | `app.json:5`, `$B/rtg-2026-m01.ts:114,141` | `grep -nH -e 1.9.0 -e 'profissional de imagem' app.json "$B/rtg-2026-m01.ts"` |
| Idioma dos widgets | `$W/WidgetLanguage.swift:8–11`, `$W/RadiantWidgets.swift:106`, `$L/catalog.ts:85–93` | `grep -nH -e widgetLanguage -e resolveLocale "$W/WidgetLanguage.swift" "$W/RadiantWidgets.swift" "$L/catalog.ts"` |
| Aviso de revisão vazia | `$L/reviewCopy.ts:21`, `$F/review/screens/ReviewScreen.tsx:305–306` | `grep -nH reviewEmpty "$L/reviewCopy.ts" "$F/review/screens/ReviewScreen.tsx"` |
| Textos alternativos para leitores de ecrã | `$B/rtgImages.ts:76,232,256,268`, `$F/lesson-flow/renderers/InteractionFigure.tsx:38,55` | `grep -nH -e 'Tomografia em tons' -e 'Corte sagital' -e 'accessibilityLabel: label' "$B/rtgImages.ts" "$F/lesson-flow/renderers/InteractionFigure.tsx"` |
| Questões corrigidas nas unidades 22 e 23 | `$B/rtg-2026-m22.ts:1714`, `$B/rtg-2026-m23.ts:562` | `grep -nH -e '"manual"' -e 'Esse passo vem logo depois' "$B/rtg-2026-m22.ts" "$B/rtg-2026-m23.ts"` |

Para distinguir as correções do texto que já existia, consultar na raiz do repositório `git show -U0 70993eab -- content-manifest/rtg-2026/aulas/m22.json content-manifest/rtg-2026/aulas/m23.json content-manifest/rtg-2026/imagens.json`. O histórico mostra a opção da unidade 22, a pista da 23 e quatro descrições de imagem.

## O que falta confirmar em Portugal

- **Nome após a instalação.** A proposta altera apenas a ficha. O nome nativo e o grupo existente não mudam com este documento. A [verificação de idiomas](../evidence/2026-12-19-abertura-internacional/a1-app-por-pais.md) registou resultados diferentes em dispositivos com mais de um idioma. Confirmar o nome no ecrã principal, nos widgets e na gestão das subscrições antes da abertura.
- **Privacidade.** O endereço português da ficha brasileira contém a marca excluída. Não foi copiado para a descrição. Falta confirmar um endereço português sem essa marca e a publicação da secção do RGPD da INT-B4. Mantém-se a ligação aos termos padrão da Apple usada na ficha de origem.
- **Compras.** Não se verificaram o preço efetivo em euros, o nome apresentado na folha de compra, a cobrança ou o cancelamento numa conta portuguesa. O código mostra o preço recebido da loja e a informação de renovação apresentada ao utilizador. Não comprova uma transação.
- **Vocabulário e experiência local.** Falta uma leitura por estudantes e profissionais em Portugal. A designação do público segue a I3 e não afirma equivalência com um título profissional ou curso português. Não foram testados o Game Center, os widgets nem a leitura por VoiceOver num dispositivo configurado para Portugal.
- **Publicação.** A versão 1.9.0 serve de base à redação. A ficha portuguesa aguarda uma nova submissão pelo responsável. Não se confirmou a apresentação pública dos campos, a indexação das palavras-chave ou a aceitação pela Apple.
