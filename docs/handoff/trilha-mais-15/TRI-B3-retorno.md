# TRI-B3 — retorno

- **Estado** · CONCLUÍDA para revisão editorial.
- **Pode prosseguir?** COM RESSALVAS. A integração depende do registro dos seis vídeos.
- **Branch e PR** · `trilha/b3-unidades-m36-m38` sobre `trilha/b2-unidades-m33-m35`, [PR #177 em rascunho](https://github.com/andersonsmelo/Radiant/pull/177). Sem merge.
- **Run do Loop** · `run-1798111701062-0d560564`. O resultado do fechamento consta na PR.

## Feito

Escrevi 18 aulas em pt-BR, en-US e es. Ajustei os vídeos de M33 a M35 no texto e mantive Caio como destinatário do pedido dos freios.

## Arquivos alterados

São 18 JSON de M33 a M38, três roteiros em `docs/content/trilha-mais-15/cenas/` e este retorno. Todos os 22 arquivos ficam em `docs/`.

## Documentação atualizada

Os roteiros de `barreira-na-triagem`, `marca-na-matriz` e `tempo-em-comum` descrevem três momentos cada. Os anexos incluem cinco trechos por unidade e os comandos reproduzíveis.

## Verificação

`rtg-lesson-lint` no Node 20.20.2 encontrou uma referência de vídeo fora do registro por arquivo e nenhum outro erro. Os scripts Python mediram zero divergências de paridade, 165/165 perguntas e 90/90 ajudas distintas por idioma nas unidades novas. Nenhuma frase normalizada apareceu mais de duas vezes. Foram 27/90 interações ricas e 18/90 de múltipla escolha ou verdadeiro/falso.

## Problemas encontrados

Uma tentativa excedeu o tempo de carregamento do contrato do app. A repetição integral completou os 18 arquivos. As dicas de M33.01 e M35.03 ainda citam os desenhos anteriores.

## Desvios do pedido e por quê

A PR foi aberta em rascunho enquanto o Maestro ocupava o simulador, para deixar os roteiros disponíveis à faixa A durante a espera.

## Não feito ou não verificado

Sem renderização, teste em aparelho, revisão nativa independente, build ou publicação em loja. Conferi os três quadros da mediana. Para aliasing e circuito, usei os momentos fornecidos.

## Decisões que esperam o dono

Avaliar as três cenas novas e o acabamento de aliasing e circuito. Autorizar a atualização das duas dicas fora do recorte de campos da parte 2.

## O que a próxima task precisa saber

Preservar os identificadores na integração e repetir o lint depois de registrar os vídeos.

## Anexo — escopo e resultados

- 18 JSON em `docs/content/trilha-mais-15/unidades/{pt-BR,en-US,es}/m{33,34,35,36,37,38}.json`, três roteiros em `docs/content/trilha-mais-15/cenas/` e este retorno. Os 22 arquivos são de documentação.
- M33.01 segue os três JPG de `origin/trilha/a5-explainer-em-video`. M34.04 e M35.03 seguem os momentos fornecidos. Caio recebe e repete o pedido dos freios. Os identificadores foram preservados.
- M36 a M38 somam 18 aulas novas, 90 interações por idioma, 36 itens de conferência e 36 de recuperação. As 18 aulas têm visual e múltipla escolha. O lote novo tem 27/90 interações ricas (30%) e 18/90 de múltipla escolha ou verdadeiro/falso (20%). A tabela considera um idioma.
- A inspeção de sala em M36.04 reutiliza os alvos de `sala-com-riscos`. Em M37.04, as duas imagens de M08 com licença CC0 permitem localizar letras sem deduzir onde foram armazenadas. Os demais exercícios trabalham com dados fictícios. As fontes internacionais constam em `sources` nos JSON.

| Tipo | Total |
|---|---:|
| multiple-choice | 18 |
| conversation | 18 |
| matching | 18 |
| ordering | 11 |
| cloze | 10 |
| blitz | 4 |
| explainer | 3 |
| categorize | 3 |
| multi-select | 3 |
| risk-hunt | 1 |
| comparison | 1 |

## Cenas solicitadas à faixa A

Cada roteiro tem três momentos para Blender. A cena usa objetos e dispensa palavras. A pergunta final muda a situação.

| Aula | Roteiro | Movimento |
|---|---|---|
| M36.01 | [barreira-na-triagem](../../content/trilha-mais-15/cenas/barreira-na-triagem.md) | A esteira avança, a esfera passa pelo aro e o cubo fica retido. |
| M37.03 | [marca-na-matriz](../../content/trilha-mais-15/cenas/marca-na-matriz.md) | A placa mostra duas marcas, a etiqueta se solta e a placa gira para mostrar a outra marca nas células. |
| M38.06 | [tempo-em-comum](../../content/trilha-mais-15/cenas/tempo-em-comum.md) | A barra azul cresce, a âmbar avança em paralelo e as duas descem para a mesma régua. |

## Cinco exemplos por unidade

Trechos da versão em português. Em M34.04, o enunciado original já se aplicava ao vídeo.

| Aula | Campo | Texto |
|---|---|---|
| M33.01 | enunciado | Como encontrar o cubo central ao desfazer a pilha sem perder uma leitura? |
| M33.01 | legenda 1 | O tom mais escuro aparece duas vezes. |
| M33.01 | legenda 2 | Na fila ordenada, cada cubo ocupa um lugar, inclusive o segundo 40. |
| M33.01 | legenda 3 | O 90 é a mediana. Há dois cubos de cada lado. |
| M33.01 | descrição final | Uma moldura âmbar destaca o cubo central e o disco 90. Duas chaves azuis, cada uma com o número 2, agrupam os pares laterais. |
| M34.04 | enunciado | Como duas ondas do simulador conseguem atravessar as mesmas quatro amostras? |
| M34.04 | legenda 1 | A fita azul completa três ciclos antes da coleta. |
| M34.04 | legenda 2 | Cada moeda acesa conta uma amostra. As quatro sondas têm o mesmo espaçamento. |
| M34.04 | legenda 3 | Os três ciclos viraram um ciclo aparente. As quatro moedas contam amostras, não ciclos. |
| M34.04 | descrição final | As sondas sobem e a fita azul escurece. Uma onda âmbar de um único ciclo passa pelos mesmos quatro pontos brancos. |
| M35.03 | enunciado | Como o robô azul confere se o robô âmbar entendeu o pedido? |
| M35.03 | legenda 1 | O robô azul envia o pedido ao robô âmbar. |
| M35.03 | legenda 2 | Quem recebeu devolve o pedido para que o colega confira o que foi entendido. |
| M35.03 | legenda 3 | O robô azul confirma a mensagem recebida de volta e fecha o circuito. |
| M35.03 | descrição final | Os caminhos formam um anel fechado, metade azul e metade âmbar. O robô azul carimba a lista com uma marca de confirmação. |
| M36.01 | i1 prompt | Na recepção, o pedido ficou retido ao comparar datas. Que barreira funcionou? |
| M36.02 | i2 help | Pense no alcance do microfone. |
| M36.03 | i1 prompt | O que permite comparar os horários da câmera e do painel? |
| M36.04 | i2 prompt | Duda atribui a porta aberta à pressa. Como investigar? |
| M36.05 | i1 prompt | Que barreira dá à equipe tempo para revisar a data antes do envio? |
| M37.01 | i1 prompt | No ensaio autorizado, qual arquivo recebe as alterações para ensino? |
| M37.02 | i2 help | A origem do campo diz pouco sobre o valor. |
| M37.03 | i1 prompt | Onde investigar letras presentes nos valores da grade decodificada? |
| M37.04 | i2 prompt | Em qual imagem de treino você vê letras nos cantos superiores? |
| M37.05 | i1 prompt | Que recurso reservado ajuda a repetir a troca da chave azul? |
| M38.01 | i1 prompt | Que campo diferencia dois aparelhos iguais na mesma sala? |
| M38.02 | i2 help | O aparelho continua sendo o mesmo. |
| M38.03 | i1 prompt | O painel falhou ontem. Como classificar o reparo marcado para amanhã? |
| M38.04 | i2 prompt | Duda quer confirmar a pane repetindo a partida. Como relatar? |
| M38.05 | i1 prompt | Qual registro formal confirma que o aparelho pode voltar ao uso? |

## Evidências

### Verificador nos 18 arquivos

Saída integral da execução final. Houve um timeout de 5 s em `load-app-contract.cjs` em uma tentativa anterior sob carga. A repetição completa chegou aos 18 arquivos sem alterar o verificador.

```sh
export PATH="$HOME/.nvm/versions/node/v20.20.2/bin:$PATH"
node --version
for lang in pt-BR en-US es; do node scripts/content/rtg-lesson-lint.mjs docs/content/trilha-mais-15/unidades/$lang/m{33,34,35,36,37,38}.json --locale=$lang; done
```

```text
v20.20.2
REPROVADO docs/content/trilha-mais-15/unidades/pt-BR/m33.json (1 erros)
  - lessons[0](m33-01).interactions[4]: diagrama fora do registro: mediana-em-fila
REPROVADO docs/content/trilha-mais-15/unidades/pt-BR/m34.json (1 erros)
  - lessons[3](m34-04).interactions[4]: diagrama fora do registro: aliasing-em-fase
REPROVADO docs/content/trilha-mais-15/unidades/pt-BR/m35.json (1 erros)
  - lessons[2](m35-03).interactions[4]: diagrama fora do registro: confirmacao-em-circuito
REPROVADO docs/content/trilha-mais-15/unidades/pt-BR/m36.json (1 erros)
  - lessons[0](m36-01).interactions[1]: diagrama fora do registro: barreira-na-triagem
REPROVADO docs/content/trilha-mais-15/unidades/pt-BR/m37.json (1 erros)
  - lessons[2](m37-03).interactions[1]: diagrama fora do registro: marca-na-matriz
REPROVADO docs/content/trilha-mais-15/unidades/pt-BR/m38.json (1 erros)
  - lessons[5](m38-06).interactions[1]: diagrama fora do registro: tempo-em-comum
REPROVADO docs/content/trilha-mais-15/unidades/en-US/m33.json (1 erros)
  - lessons[0](m33-01).interactions[4]: diagrama fora do registro: mediana-em-fila
REPROVADO docs/content/trilha-mais-15/unidades/en-US/m34.json (1 erros)
  - lessons[3](m34-04).interactions[4]: diagrama fora do registro: aliasing-em-fase
REPROVADO docs/content/trilha-mais-15/unidades/en-US/m35.json (1 erros)
  - lessons[2](m35-03).interactions[4]: diagrama fora do registro: confirmacao-em-circuito
REPROVADO docs/content/trilha-mais-15/unidades/en-US/m36.json (1 erros)
  - lessons[0](m36-01).interactions[1]: diagrama fora do registro: barreira-na-triagem
REPROVADO docs/content/trilha-mais-15/unidades/en-US/m37.json (1 erros)
  - lessons[2](m37-03).interactions[1]: diagrama fora do registro: marca-na-matriz
REPROVADO docs/content/trilha-mais-15/unidades/en-US/m38.json (1 erros)
  - lessons[5](m38-06).interactions[1]: diagrama fora do registro: tempo-em-comum
REPROVADO docs/content/trilha-mais-15/unidades/es/m33.json (1 erros)
  - lessons[0](m33-01).interactions[4]: diagrama fora do registro: mediana-em-fila
REPROVADO docs/content/trilha-mais-15/unidades/es/m34.json (1 erros)
  - lessons[3](m34-04).interactions[4]: diagrama fora do registro: aliasing-em-fase
REPROVADO docs/content/trilha-mais-15/unidades/es/m35.json (1 erros)
  - lessons[2](m35-03).interactions[4]: diagrama fora do registro: confirmacao-em-circuito
REPROVADO docs/content/trilha-mais-15/unidades/es/m36.json (1 erros)
  - lessons[0](m36-01).interactions[1]: diagrama fora do registro: barreira-na-triagem
REPROVADO docs/content/trilha-mais-15/unidades/es/m37.json (1 erros)
  - lessons[2](m37-03).interactions[1]: diagrama fora do registro: marca-na-matriz
REPROVADO docs/content/trilha-mais-15/unidades/es/m38.json (1 erros)
  - lessons[5](m38-06).interactions[1]: diagrama fora do registro: tempo-em-comum
```

### Paridade e contagem

A comparação confere chaves ordenadas, posições, identificadores, gabaritos, atribuição de categorias e números de alternativas. Os totais de tipos abrangem apenas M36 a M38.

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
for unit in ['m33','m34','m35','m36','m37','m38']:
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
 if unit>'m35':counts.update(i['type'] for l in docs[0]['lessons'] for i in l['interactions'])
 print(unit,len(docs[0]['lessons']),ex,'OK')
print('divergências: 0',counts)
PY
```

```text
m33 7 ['mediana-em-fila'] OK
m34 7 ['aliasing-em-fase'] OK
m35 6 ['confirmacao-em-circuito'] OK
m36 6 ['barreira-na-triagem'] OK
m37 6 ['marca-na-matriz'] OK
m38 6 ['tempo-em-comum'] OK
divergências: 0 Counter({'multiple-choice': 18, 'conversation': 18, 'matching': 18, 'ordering': 11, 'cloze': 10, 'blitz': 4, 'explainer': 3, 'categorize': 3, 'multi-select': 3, 'risk-hunt': 1, 'comparison': 1})
```

### Repetições nas unidades novas

A contagem inclui 90 enunciados, três perguntas dos vídeos e os 72 itens de conferência e recuperação. A frequência por frase inclui ainda ajudas, retornos, falas, reações e pistas de recuperação. Números viram N e a comparação ignora caixa e pontuação.

```sh
python3 - <<'PY'
import json,re,collections,pathlib
for lang in ['pt-BR','en-US','es']:
 q=[];h=[];c=collections.Counter()
 def visit(x):
  if isinstance(x,list):
   for v in x:visit(v)
  if isinstance(x,dict):
   for k,v in x.items():
    if k in ('prompt','question','help','feedback','feedbackCorrect','feedbackIncorrect','reply','line','hook') and isinstance(v,str):
     if k in ("prompt","question"):q.append(v)
     if k=="help":h.append(v)
     for s in re.split(r'(?<=[.!?])\s+',v):
      s=re.sub(r'\d+(?:[.,]\d+)?','N',s.casefold())
      s=' '.join(re.findall(r'\w+',s))
      if re.search('[a-záéíóúãõç]',s):c[s]+=1
    else:visit(v)
 for p in pathlib.Path('docs/content/trilha-mais-15/unidades',lang).glob('m3[678].json'):visit(json.loads(p.read_text())['lessons'])
 print(lang,'perguntas',len(set(q)),len(q),'ajudas',len(set(h)),len(h),'acima de 2',sum(n>2 for n in c.values()),'máximo',max(c.values()))
PY
```

```text
pt-BR perguntas 165 165 ajudas 90 90 acima de 2 0 máximo 2
en-US perguntas 165 165 ajudas 90 90 acima de 2 0 máximo 2
es perguntas 165 165 ajudas 90 90 acima de 2 0 máximo 2
```

### Termos regionais

Os 60 resultados são flexões de usar, o verbo conter e peso estatístico em M33. Nenhuma referência regional confirmada. A busca lexical complementa as regras de idioma do verificador.

```sh
rg -ino 'R\$|US\$|€|£|\b(Brasil|Brazil|España|Spain|México|USA|UK|Estados Unidos|United States|NHS|FDA|CDC|HIPAA|LGPD|ANVISA|CONTER|CRTR|Medicare|Medicaid|ley|lei|law|conselho|consejo|council|dólar|dollar|peso|Siemens|Philips|Canon|inches|pulgadas|lb|rem|rad)\b|(?-i:\bSUS\b)' docs/content/trilha-mais-15/unidades |cut -d: -f3 |sort|uniq -c
```

```text
  14 Usa
  10 conter
  17 peso
  19 usa
```

### Limites da edição anterior

A comparação contra a base restringe os nove arquivos anteriores às três aulas dos vídeos. O retorno em inglês de M35.03 já dispensava o nome da pessoa.

```sh
python3 - <<'PY'
import pathlib,json,subprocess,collections
root=pathlib.Path('docs/content/trilha-mais-15/unidades')
def delta(a,b,p=''):
 if isinstance(a,dict):
  assert list(a)==list(b)
  for k in a: yield from delta(a[k],b[k],p+'/'+k)
 elif isinstance(a,list):
  assert len(a)==len(b)
  for i,(x,y) in enumerate(zip(a,b)): yield from delta(x,y,p+'/'+str(i))
 elif a!=b:yield p
for lang in ['pt-BR','en-US','es']:
 for n,l in [(33,0),(34,3),(35,2)]:
  p=root/lang/f'm{n}.json'
  old=json.loads(subprocess.check_output(['git','show','c6dacc79:'+str(p)]))
  new=json.loads(p.read_text())
  diffs=list(delta(old,new))
  assert all(k.startswith(f'/lessons/{l}/') and k.split('/')[-1] in ('caption','description','prompt','speaker','feedbackIncorrect') for k in diffs)
  print(lang,n,dict(collections.Counter(k.split('/')[-1] for k in diffs)))
PY
```

```text
pt-BR 33 {'prompt': 1, 'caption': 3, 'description': 3}
pt-BR 34 {'caption': 3, 'description': 3}
pt-BR 35 {'speaker': 2, 'prompt': 2, 'feedbackIncorrect': 1, 'caption': 3, 'description': 3}
en-US 33 {'prompt': 1, 'caption': 3, 'description': 3}
en-US 34 {'caption': 3, 'description': 3}
en-US 35 {'speaker': 2, 'prompt': 2, 'caption': 3, 'description': 3}
es 33 {'prompt': 1, 'caption': 3, 'description': 3}
es 34 {'caption': 3, 'description': 3}
es 35 {'speaker': 2, 'prompt': 2, 'feedbackIncorrect': 1, 'caption': 3, 'description': 3}
```

## Loop

Run `run-1798111701062-0d560564` aberto com 22 caminhos pelo embrulho do projeto. O registro de validação e encerramento fica no Loop e na PR. Conferir o código de cada etapa antes de avançar.

```sh
export PATH="$HOME/.nvm/versions/node/v24.14.1/bin:$PATH"
caffeinate -i loop validate --run run-1798111701062-0d560564 | python3 -c 'import sys,json;x=json.load(sys.stdin);print(x["code"]);print([(e["validatorId"],e["status"]) for e in x["data"].get("evidence",[])])'
loop step finish --run run-1798111701062-0d560564
loop run close --run run-1798111701062-0d560564
loop brain session close --session brain-session-1798111667568-dd44b444
```

## Limites e decisões do dono

- A faixa A ainda precisa produzir as três cenas novas e integrar os vídeos. O dono avalia os roteiros e o acabamento de aliasing e circuito. Os três momentos desses dois vídeos vieram do briefing. Não conferi renders finais, reprodução, acessibilidade em aparelho nem adaptação de legenda à tela.
- Mantive `help` fora das alterações de M33 a M35 conforme o recorte de campos. Para retirar referências ao desenho antigo, proponho aprovar duas dicas nos três idiomas. Em M33.01 i5, “Siga os dois cubos escuros de valor 40.” Em M35.03 i5, “Compare a lista que vai com a que volta.”
- A paridade estrutural não certifica equivalência pedagógica ou revisão nativa. A busca regional não esgota os usos possíveis. Não houve publicação, build, alteração no app, envio à loja ou merge.
