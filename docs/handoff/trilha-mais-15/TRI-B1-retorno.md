# TRI-B1 — retorno

- **Estado:** CONCLUÍDA
- **Pode prosseguir?** SIM, para avaliação na P1. A produção em volume aguarda o dono.
- **Branch e PR:** `trilha/b1-lacunas-e-amostra` → `trilha/plano-mais-15`, [PR #168 em rascunho](https://github.com/andersonsmelo/Radiant/pull/168).
- **Run do Loop:** `run-1798046096847-692f0fbb`, fechado com validação aprovada.

## Feito

Comparei as 40 unidades com a ementa de novembro. Proponho acrescentar estatística da imagem, amostragem, coordenação sob interrupção, aprendizagem com incidentes, desidentificação de cópias e histórico de equipamentos. A única aula escrita foi M33.01, sobre a mediana dos valores de pixel.

## Arquivos alterados

- `docs/content/trilha-mais-15/proposta.md`
- `docs/content/trilha-mais-15/amostra/{pt-BR,en-US,es}.json`
- `docs/handoff/trilha-mais-15/TRI-B1-retorno.md`

## Documentação atualizada

A proposta contém o mapa, as fontes, as cinco interações por aula, o inventário de figuras e o comando Python de reprodução. Usei o glossário e o guia da faixa C em `f0114baa`. A aula usa tú com o estudante. O diálogo é entre colegas.

## Verificação (comando e resultado, com números)

Base de 253 aulas e 1.265 interações. M33 e M34 têm sete aulas cada. M35 a M38 têm seis cada. As 38 têm visual e múltipla escolha. São 38 diagramas novos propostos e nenhuma imagem real necessária.

| Tipo | Total |
|---|---:|
| multiple-choice | 38 |
| conversation | 34 |
| explainer | 31 |
| case-decision | 26 |
| matching | 23 |
| ordering | 16 |
| blitz | 6 |
| categorize | 6 |
| multi-select | 4 |
| cloze | 4 |
| true-false | 2 |
| **Total** | **190** |

Ricos somam **71/190 (37,4%)**, acima de 30%. Escolha e verdadeiro ou falso somam **40/190 (21,1%)**, abaixo de 35%.

```sh
node --input-type=module <<'JS'
import {readFileSync} from 'node:fs'
import {lintUnit} from './scripts/content/rtg-lesson-lint.mjs'
for (const locale of ['pt-BR','en-US','es']) {
  const doc=JSON.parse(readFileSync('docs/content/trilha-mais-15/amostra/'+locale+'.json'))
  const errors=lintUnit(doc,{locale})
  console.log(locale,JSON.stringify(errors))
  if(errors.some(e=>!['lessons: a unidade tem 1 aulas; o mínimo é 6','lessons[0](m33-01).interactions[1]: tipo inválido: explainer'].includes(e))) process.exitCode=1
}
JS
```

```text
pt-BR ["lessons: a unidade tem 1 aulas; o mínimo é 6","lessons[0](m33-01).interactions[1]: tipo inválido: explainer"]
en-US ["lessons: a unidade tem 1 aulas; o mínimo é 6","lessons[0](m33-01).interactions[1]: tipo inválido: explainer"]
es ["lessons: a unidade tem 1 aulas; o mínimo é 6","lessons[0](m33-01).interactions[1]: tipo inválido: explainer"]
```

Busca complementar nos três idiomas, sem ocorrências (saída 1 do rg).

```sh
rg -ino 'R\$|US\$|€|£|\b(Brasil|Brazil|España|Spain|México|UK|Estados Unidos|United States|SUS|NHS|FDA|CDC|HIPAA|LGPD|ANVISA|CONTER|CRTR|Medicare|Medicaid|ley|lei|law|conselho|consejo|council|dólar|dollar|peso|Siemens|Philips|Canon|inches|pulgadas|lb|rem|rad)\b' docs/content/trilha-mais-15/amostra
```

## Problemas encontrados

Somente as duas exceções autorizadas por idioma. O lint ignora o conteúdo do explainer. Conferi separadamente os três passos com descrição e a pergunta com uma única resposta correta (5). As legendas têm 5/8/9 palavras em português, 4/9/9 em inglês e 5/8/8 em espanhol. Estrutura, IDs e gabaritos coincidem.

## Desvios do pedido e por quê

Nenhum em relação ao critério corrigido pelo controlador.

## Não feito ou não verificado

Sem renderização, integração no app, produção em volume ou merge.

## Decisões que esperam o dono

Aprovar ou ajustar os seis temas, a posição após M32 e a amostra na P1.

## O que a próxima task precisa saber

O formato do `explainer` é provisório. A faixa A adapta `steps` e `check` e cria a figura da fila de pontos. O conceito reaproveita `histograma-e-lut`.
