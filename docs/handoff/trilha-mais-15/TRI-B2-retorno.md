# TRI-B2 — retorno

- **Estado:** PARCIAL. As 20 aulas estão escritas nos três idiomas. O lint dos nove arquivos aguarda três diagramas da faixa A.
- **Pode prosseguir?** COM RESSALVAS. A TRI-A3 pode desenhar os diagramas. A integração do lote depende de repetir o lint com o registro atualizado.
- **Branch e PR:** `trilha/b2-unidades-m33-m35` → `trilha/a2-espanhol-atras-de-flag`, [PR #171 em rascunho](https://github.com/andersonsmelo/Radiant/pull/171).
- **Run do Loop:** `run-1798059476011-3444738f`, fechado com validação do projeto aprovada.

## Feito

M33 tem sete aulas de estatística da imagem, M34 tem sete de amostragem e M35 tem seis de coordenação da equipe. Cada aula tem conceito com visual, cinco interações, dois checkpoints e duas questões de recuperação. Há um explainer por unidade.

## Arquivos alterados

- Nove JSON em `docs/content/trilha-mais-15/unidades/{pt-BR,en-US,es}/m{33,34,35}.json`.
- Da B1 vieram `proposta.md` e os três JSON de `amostra/` em `docs/content/trilha-mais-15/`.
- Da C1 vieram `glossario-pt-en-es.md`, `guia-de-estilo-es.md` e `amostra/m01.json` em `docs/content/es/`.
- `docs/handoff/trilha-mais-15/TRI-B2-retorno.md`.

## Documentação atualizada

Os roteiros e as evidências estão neste retorno. As referências B1 e C1 foram importadas sem alteração.

## Verificação (comando e resultado, com números)

Contagem por idioma, sem multiplicar por três as mesmas atividades.

| Tipo | Total |
|---|---:|
| multiple-choice | 22 |
| conversation | 20 |
| matching | 19 |
| ordering | 16 |
| blitz | 10 |
| categorize | 4 |
| case-decision | 4 |
| explainer | 3 |
| comparison | 1 |
| risk-hunt | 1 |
| **Total** | **100** |

Formatos ricos somam **35%**. Múltipla escolha e verdadeiro ou falso somam **22%**. Há múltipla escolha nas 20 aulas.

```sh
for lang in pt-BR en-US es; do node scripts/content/rtg-lesson-lint.mjs docs/content/trilha-mais-15/unidades/$lang/m{33,34,35}.json --locale=$lang; done
```

```text
REPROVADO docs/content/trilha-mais-15/unidades/pt-BR/m33.json (1 erros)
  - lessons[0](m33-01).interactions[4]: diagrama fora do registro: mediana-em-fila
REPROVADO docs/content/trilha-mais-15/unidades/pt-BR/m34.json (1 erros)
  - lessons[3](m34-04).interactions[4]: diagrama fora do registro: aliasing-em-fase
REPROVADO docs/content/trilha-mais-15/unidades/pt-BR/m35.json (1 erros)
  - lessons[2](m35-03).interactions[4]: diagrama fora do registro: confirmacao-em-circuito
REPROVADO docs/content/trilha-mais-15/unidades/en-US/m33.json (1 erros)
  - lessons[0](m33-01).interactions[4]: diagrama fora do registro: mediana-em-fila
REPROVADO docs/content/trilha-mais-15/unidades/en-US/m34.json (1 erros)
  - lessons[3](m34-04).interactions[4]: diagrama fora do registro: aliasing-em-fase
REPROVADO docs/content/trilha-mais-15/unidades/en-US/m35.json (1 erros)
  - lessons[2](m35-03).interactions[4]: diagrama fora do registro: confirmacao-em-circuito
REPROVADO docs/content/trilha-mais-15/unidades/es/m33.json (1 erros)
  - lessons[0](m33-01).interactions[4]: diagrama fora do registro: mediana-em-fila
REPROVADO docs/content/trilha-mais-15/unidades/es/m34.json (1 erros)
  - lessons[3](m34-04).interactions[4]: diagrama fora do registro: aliasing-em-fase
REPROVADO docs/content/trilha-mais-15/unidades/es/m35.json (1 erros)
  - lessons[2](m35-03).interactions[4]: diagrama fora do registro: confirmacao-em-circuito
```

Paridade de chaves, ordem estrutural, IDs, gabaritos, categorias e valores numéricos das opções. O teste também confere os limites dos passos.

```sh
python3 - <<'PY'
import collections, json, pathlib, re
root=pathlib.Path('docs/content/trilha-mais-15/unidades')
fixed='id code role type speaker visual diagramId imageId sourceIds url use accessedAt'.split()
def shape(x,key=''):
 if type(x)==dict:
  if 'categories' in x:
   x={**x,'assignment':[x['categories'].index(i['category']) for i in x['items']]}
  return [(k,shape(v,k)) for k,v in x.items()]
 if type(x)==list:return [shape(v,key) for v in x]
 if type(x)!=str or key in fixed:return x
 return re.findall(r'\d+',x) if key in ['label','items','left','right'] else '*'
counts=collections.Counter()
for unit in ['m33','m34','m35']:
 docs=[json.loads((root/lang/(unit+'.json')).read_text()) for lang in ['pt-BR','en-US','es']]
 assert shape(docs[0])==shape(docs[1])==shape(docs[2]),unit
 for doc in docs:
  ex=[]
  for l in doc['lessons']:
   its=l['interactions']
   assert l['concept']['visual'] and len(its)==5 and any(i['type']=='multiple-choice' for i in its)
   for i in its:
    if i['type']=='explainer':
     ex.append(i['diagramId'])
     assert len(i['steps'])==3 and all(len(s['caption'].split())<=20 and len(s['description'].split())<=40 for s in i['steps'])
     assert len(i['options'])==4 and sum(o['correct'] for o in i['options'])==1
  assert len(ex)<=2
 counts.update(i['type'] for l in docs[0]['lessons'] for i in l['interactions'])
 print(unit,len(docs[0]['lessons']),ex,'OK')
print(counts)
PY
```

```text
m33 7 ['mediana-em-fila'] OK
m34 7 ['aliasing-em-fase'] OK
m35 6 ['confirmacao-em-circuito'] OK
Counter({'multiple-choice': 22, 'conversation': 20, 'matching': 19, 'ordering': 16, 'blitz': 10, 'categorize': 4, 'case-decision': 4, 'explainer': 3, 'comparison': 1, 'risk-hunt': 1})
```

Busca regional nos nove arquivos.

```sh
rg -ino 'R\$|US\$|€|£|\b(Brasil|Brazil|España|Spain|México|USA|UK|Estados Unidos|United States|NHS|FDA|CDC|HIPAA|LGPD|ANVISA|CONTER|CRTR|Medicare|Medicaid|ley|lei|law|conselho|consejo|council|dólar|dollar|peso|Siemens|Philips|Canon|inches|pulgadas|lb|rem|rad)\b|(?-i:\bSUS\b)' docs/content/trilha-mais-15/unidades | cut -d: -f3 | sort | uniq -c
```

```text
5 Usa
12 peso
8 usa
```

Os 13 usos de “usa” são formas verbais. Os 12 de “peso” tratam de ponderação estatística. Nenhuma ocorrência regional identificada. O espanhol usa tú e vírgula decimal. Os diálogos são entre colegas.

## Problemas encontrados

Na base `f74c6e28`, `scripts/content/rtg-lesson-lint.mjs:372–374` exige que o diagrama exista no registro. Cada JSON tem uma única recusa, pelo diagrama novo. O Loop valida o projeto, mas a aprovação dele não resolve essas nove recusas.

## Desvios do pedido e por quê

Usei comparison em M34.07 com dois cortes licenciados do acervo M29 e risk-hunt em M35.05 com a sala de riscos. Não usei bench ou parameter-lab. Os controles existentes de exposição, colimação, distância, blindagem e decaimento não simulam estatística, amostragem ou comunicação.

## Não feito ou não verificado

Sem desenho, teste dos movimentos no app, integração no manifesto ou merge. A paridade estrutural não substitui a revisão linguística.

## Decisões que esperam o dono

Nenhuma para iniciar os três diagramas.

## O que a próxima task precisa saber

Já existem em `radiant-app/src/ui/diagrams/diagramRegistry.ts` os sete visuais usados nos conceitos. São `histograma-e-lut`, `monitor-e-padrao-de-teste`, `realce-e-suavizacao`, `conferencia-de-identidade`, `fluxo-ris-pacs`, `transferencia-maca-mesa` e `sala-com-riscos`.

A faixa A precisa registrar os três IDs abaixo. Cada roteiro exige exatamente três movimentos, uma camada por terço do tempo, em modo `once`, sem texto ou imagem embutida.

| Aula e diagrama novo | Passo 1 | Passo 2 | Passo 3 |
|---|---|---|---|
| M33.01 `mediana-em-fila` | Revelar quatro colunas de pontos com alturas 2, 1, 1 e 1. | Deslocar o ponto superior da primeira coluna para o espaço ao lado, formando uma fila de cinco. | Fechar um anel sobre o terceiro ponto. A pergunta usa outros valores. |
| M34.04 `aliasing-em-fase` | Traçar três ciclos de uma senoide. | Revelar quatro amostras equidistantes em 0, ¼, ½ e ¾ do trecho. | Traçar um ciclo de fase invertida pelos mesmos pontos. A pergunta usa outra escala. |
| M35.03 `confirmacao-em-circuito` | Estender uma seta da esquerda para a direita entre dois círculos. | Estender a seta inferior de volta à esquerda. | Fechar um anel ao redor das setas. A pergunta troca a conferência dos freios pela da lista. |
