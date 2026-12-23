# TRI-B2 — retorno da revisão TRI-B2R

- **Estado:** revisão editorial concluída. A integração aguarda três diagramas da faixa A.
- **Pode prosseguir?** SIM para revisão do controlador e trabalho da TRI-A3. Repetir o lint com os desenhos registrados antes de integrar.
- **Branch e PR:** `trilha/b2-unidades-m33-m35` → `trilha/a2-espanhol-atras-de-flag`, [PR #171 em rascunho](https://github.com/andersonsmelo/Radiant/pull/171).
- **Run do Loop:** `run-1798062321888-bf6cae88`, fechado com validação do projeto aprovada. A primeira entrega usou `run-1798059476011-3444738f`.

## Feito

Revisei as sete aulas de M33, as sete de M34 e as seis de M35 nos três idiomas, com M05, M22 e M32 como referências de voz. Reescrevi as perguntas de sala e laboratório, as dicas, os diálogos e os retornos por alternativa. Em M34.03, por exemplo, o aluno agora obtém a taxa a partir da distância e do número de intervalos. Antes, a própria pergunta informava a taxa.

Na M34.04, o terceiro painel de `artefatos-de-rm` introduz o dobramento espacial. A aula passa daí ao modelo de uma senoide, com o roteiro original do explainer. Na M34.07, a classificação dos pontos medidos A e D e dos interpolados B e C substitui a comparação de cortes de RM com movimento.

## Arquivos alterados

A revisão muda somente os nove JSON em `docs/content/trilha-mais-15/unidades/{pt-BR,en-US,es}/m{33,34,35}.json` e este retorno em `docs/handoff/trilha-mais-15/TRI-B2-retorno.md`. Os sete arquivos de referência B1 e C1 da primeira entrega continuam intactos.

## Documentação atualizada

### Cinco aulas antes e depois

Trechos de pt-BR comparados com `647f122f`. Cada linha traz o enunciado e o retorno de erro da mesma interação.

| Aula | Versão | Enunciado | Retorno |
|---|---|---|---|
| M33.01 i1 | Antes | Pixels (8, 4, 24, 4, 11). Qual é o valor pedido (Moda)? | Amplitude. Do maior ao menor há 24 − 4 = 20 unidades. O único valor repetido é 4. |
| M33.01 i1 | Depois | Na estação da M22, você lê 8, 4, 24, 4 e 11 em cinco pixels. Qual valor forma o pico do histograma se cada valor tem sua própria barra? | Subtrair 4 de 24 mede a dispersão, não a frequência. |
| M33.06 i1 | Antes | Média A (um pixel), média B (três pixels) (A = 4 · B = 20). Qual é o valor pedido (Média simples das duas médias)? | Soma apenas em B. Os três pixels de B contribuem com 3 × 20. Com um voto por grupo, (4 + 20) ÷ 2 dá 12. |
| M33.06 i1 | Depois | No teste de hoje A tem um pixel de valor 4 e B tem três com média 20. Se cada região contar uma vez, qual é a média das duas médias? | Multiplicar 20 por três recupera a soma de B apenas. |
| M34.03 i1 | Antes | Grade A em amostras por mm, B com o triplo da densidade linear (A = 8). Qual é o valor pedido (Amostras por mm em A)? | Nyquist de A em ciclos por mm. Em A, dividir 8 por dois dá 4 ciclos por mm. A grade original registra 8 pontos a cada mm. |
| M34.03 i1 | Depois | Na grade A do laboratório há 16 intervalos iguais em 2 mm. Qual é a taxa de amostragem por mm? | Ao reduzir a taxa à metade você já passou para Nyquist. |
| M34.07 i4 | Antes | Qual aquisição mostra perda de nitidez por movimento que o zoom sozinho não reverte? | Este corte é a referência. Compare os contornos mais definidos com os da outra aquisição. |
| M34.07 i4 | Depois | O detector mediu A e D lado a lado. A tela ampliada mostra A, B, C e D nessa ordem. Quais pontos foram medidos e quais foram interpolados? | A ampliação conservou as duas pontas. Só as posições internas precisaram de cálculo. |
| M35.04 i1 | Antes | “Alguém precisa conferir a porta.” Qual é a função dessa fala? | A pessoa assume a tarefa sem antecipar o resultado. Alguém deixa em aberto qual pessoa assume a verificação. |
| M35.04 i1 | Depois | Na troca de sala alguém comenta “Precisamos conferir a porta”. Sem citar um colega, que tipo de mensagem deixou? | Sem uma resposta em primeira pessoa ainda falta o aceite. |

## Verificação (comando e resultado, com números)

### Frases repetidas

A contagem separa frases por pontuação, ignora caixa e troca números por N. Inclui perguntas de conferência e recuperação, ajudas, retornos, falas dos turnos e reações. No commit anterior, 207 frases normalizadas ultrapassavam duas ocorrências em cada idioma. A frequência máxima caiu de 20 para 2.

```sh
python3 - <<'PY'
import json,re,collections,pathlib
for lang in ['pt-BR','en-US','es']:
 c=collections.Counter()
 def visit(x):
  if isinstance(x,list):
   for v in x:visit(v)
  if isinstance(x,dict):
   for k,v in x.items():
    if k in ('prompt','question','help','feedback','feedbackCorrect','feedbackIncorrect','reply','line','hook') and isinstance(v,str):
     for s in re.split(r'(?<=[.!?])\s+',v):
      s=re.sub(r'\d+(?:[.,]\d+)?','N',s.casefold())
      s=' '.join(re.findall(r'\w+',s))
      if re.search('[a-záéíóúãõç]',s):c[s]+=1
    else:visit(v)
 for p in pathlib.Path('docs/content/trilha-mais-15/unidades',lang).glob('m*.json'):visit(json.loads(p.read_text())['lessons'])
 print(lang,'acima de 2',sum(n>2 for n in c.values()),'máximo',max(c.values()))
PY
```

```text
pt-BR acima de 2 0 máximo 2
en-US acima de 2 0 máximo 2
es acima de 2 0 máximo 2
```

### Comparação com a entrega anterior

Comparei a estrutura com `647f122f`, preservando IDs, sequência, tipos, gabaritos e números das respostas. A exceção é a troca solicitada da i4 de M34.07, que conserva ID e papel. Os passos dos três explainer são comparados integralmente, incluindo as descrições.

```sh
python3 - <<'PY'
import json,pathlib,subprocess,re
root=pathlib.Path('docs/content/trilha-mais-15/unidades')
def fixed(obj,k=''):
 if isinstance(obj,list):return [fixed(v,k) for v in obj]
 if isinstance(obj,dict):
  out={key:fixed(v,key) for key,v in obj.items() if key not in ('sourceIds','sources','visual')}
  if 'categories' in obj:out['assignments']=[obj['categories'].index(i['category']) for i in obj['items']]
  return out
 if not isinstance(obj,str) or k in ('id','role','speaker','diagramId','type','code','imageId'):return obj
 return re.findall(r'\d+',obj) if k in ('items','label','left','right','text') else None
for lang in ('pt-BR','en-US','es'):
 for p in sorted((root/lang).glob('m*.json')):
  a=json.loads(subprocess.check_output(['git','show','647f122f:'+str(p)]));b=json.loads(p.read_text())
  for x,y in zip(a['lessons'],b['lessons']):
   for i,j in zip(x['interactions'],y['interactions']):
    if i['type']=='explainer':assert i['steps']==j['steps'] and i['diagramId']==j['diagramId']
    if i['type']=='comparison':
     assert x['id']=='m34-07' and j['type']=='categorize' and i['id']==j['id'] and i['role']==j['role']
     i.clear();j.clear()
   for l in (x,y):
    for line in l['scene']['lines']:line['text']=''
  assert fixed(a)==fixed(b),p
 print(lang,'OK')
PY
```

```text
pt-BR OK
en-US OK
es OK
```

### Contagem e lint

Contagem por idioma, sem multiplicar por três as mesmas atividades.

| Tipo | Total |
|---|---:|
| multiple-choice | 22 |
| conversation | 20 |
| matching | 19 |
| ordering | 16 |
| blitz | 10 |
| categorize | 5 |
| case-decision | 4 |
| explainer | 3 |
| comparison | 0 |
| risk-hunt | 1 |
| **Total** | **100** |

Formatos ricos somam **34%**. Múltipla escolha e verdadeiro ou falso somam **22%**. Há múltipla escolha nas 20 aulas.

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
Counter({'multiple-choice': 22, 'conversation': 20, 'matching': 19, 'ordering': 16, 'blitz': 10, 'categorize': 5, 'case-decision': 4, 'explainer': 3, 'risk-hunt': 1})
```

Busca regional nos nove arquivos.

```sh
rg -ino 'R\$|US\$|€|£|\b(Brasil|Brazil|España|Spain|México|USA|UK|Estados Unidos|United States|NHS|FDA|CDC|HIPAA|LGPD|ANVISA|CONTER|CRTR|Medicare|Medicaid|ley|lei|law|conselho|consejo|council|dólar|dollar|peso|Siemens|Philips|Canon|inches|pulgadas|lb|rem|rad)\b|(?-i:\bSUS\b)' docs/content/trilha-mais-15/unidades | cut -d: -f3 | sort | uniq -c
```

```text
8 Usa
17 peso
12 usa
```

Os 20 usos de “usa” são formas verbais. Os 17 de “peso” tratam de ponderação estatística. Nenhuma ocorrência regional identificada. O espanhol usa tú e vírgula decimal. Os diálogos são entre colegas.

## Problemas encontrados

Na base `f74c6e28`, `scripts/content/rtg-lesson-lint.mjs:372–374` exige que o diagrama exista no registro. Cada JSON tem uma única recusa, pelo diagrama novo. O Loop valida o projeto, mas a aprovação dele não resolve essas nove recusas.

## Desvios do pedido e por quê

O único tipo alterado foi o comparison de M34.07, substituído por categorize a pedido do controlador. M35.05 conserva risk-hunt. Não usei bench ou parameter-lab. Os controles existentes de exposição, colimação, distância, blindagem e decaimento não simulam estatística, amostragem ou comunicação.

## Não feito ou não verificado

Sem desenho, teste dos movimentos no app, integração no manifesto ou merge. A paridade estrutural não substitui a revisão linguística.

## Decisões que esperam o dono

Nenhuma para iniciar os três diagramas.

## O que a próxima task precisa saber

Já existem em `radiant-app/src/ui/diagrams/diagramRegistry.ts` os oito visuais usados nos conceitos. São `artefatos-de-rm`, `histograma-e-lut`, `monitor-e-padrao-de-teste`, `realce-e-suavizacao`, `conferencia-de-identidade`, `fluxo-ris-pacs`, `transferencia-maca-mesa` e `sala-com-riscos`.

A faixa A precisa registrar os três IDs abaixo. Cada roteiro exige exatamente três movimentos, uma camada por terço do tempo, em modo `once`, sem texto ou imagem embutida.

| Aula e diagrama novo | Passo 1 | Passo 2 | Passo 3 |
|---|---|---|---|
| M33.01 `mediana-em-fila` | Revelar quatro colunas de pontos com alturas 2, 1, 1 e 1. | Deslocar o ponto superior da primeira coluna para o espaço ao lado, formando uma fila de cinco. | Fechar um anel sobre o terceiro ponto. A pergunta usa outros valores. |
| M34.04 `aliasing-em-fase` | Traçar três ciclos de uma senoide. | Revelar quatro amostras equidistantes em 0, ¼, ½ e ¾ do trecho. | Traçar um ciclo de fase invertida pelos mesmos pontos. A pergunta usa outra escala. |
| M35.03 `confirmacao-em-circuito` | Estender uma seta da esquerda para a direita entre dois círculos. | Estender a seta inferior de volta à esquerda. | Fechar um anel ao redor das setas. A pergunta troca a conferência dos freios pela da lista. |
