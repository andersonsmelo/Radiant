# INT-C2 — retorno
- **Estado:** CONCLUÍDA para revisão.
- **Pode prosseguir?** SIM, para revisão da PR.
- **Branch e PR:** `int/c2-termo-generico-nas-aulas`, [PR 151](https://github.com/andersonsmelo/Radiant/pull/151) contra main.
- **Run do Loop:** amostra `run-1797885841751-8276db02` fechada com 15/15. Volume `run-1797887109916-43cbfd89`. O resultado final consta na PR após o fechamento.

## Feito

O dono aceitou a [amostra](INT-C2-amostra.md) em 2026-12-21. A revisão das outras 38 unidades removeu 311 ocorrências em 296 campos. Com m01 e m07, são 319 ocorrências em 304 campos de aula. Algumas frases usavam duas designações para a mesma função.

## Arquivos alterados

Volume em 86 arquivos. Em `content-manifest/rtg-2026/aulas/`, 20 em português e 22 em inglês. Em `unidades-en-US.json`, o título de s-us acompanha a aula. Não há espelho separado em português. Os 42 gerados em `radiant-app/src/features/student-checkpoints/batches/` incluem entries.ts e locales/en-US/presentations.ts. O último arquivo é este retorno.

A amostra já havia sincronizado o resumo inglês de m01. A única expectativa alterada na PR foi `LocalizedCurriculumCatalog.test.ts:145`, de “The Technologist's Role” para “The Imaging Professional's Role”. Nenhuma no volume. Permanecem `radiology-technologist` e `castRoleTechnologist`.

## Documentação atualizada

Cada célula mostra ocorrências removidas / campos alterados nas aulas, por idioma do arquivo. Os dois espelhos do catálogo ficam fora da contagem.

| Unidade | PT | EN |
|---|---:|---:|
| m01 | 3 / 3 | 3 / 3 |
| m02 | 0 / 0 | 0 / 0 |
| m03 | 0 / 0 | 0 / 0 |
| m04 | 20 / 19 | 20 / 18 |
| m05 | 0 / 0 | 0 / 0 |
| m06 | 0 / 0 | 0 / 0 |
| m07 | 1 / 1 | 1 / 1 |
| m08 | 0 / 0 | 0 / 0 |
| m09 | 1 / 1 | 2 / 2 |
| m10 | 0 / 0 | 0 / 0 |
| m11 | 16 / 16 | 24 / 24 |
| m12 | 0 / 0 | 2 / 2 |
| m13 | 13 / 9 | 4 / 4 |
| m14 | 2 / 2 | 2 / 2 |
| m15 | 1 / 1 | 1 / 1 |
| m16 | 9 / 9 | 9 / 9 |
| m17 | 1 / 1 | 1 / 1 |
| m18 | 0 / 0 | 0 / 0 |
| m19 | 0 / 0 | 0 / 0 |
| m20 | 0 / 0 | 0 / 0 |
| m21 | 0 / 0 | 1 / 1 |
| m22 | 0 / 0 | 0 / 0 |
| m23 | 0 / 0 | 1 / 1 |
| m24 | 0 / 0 | 0 / 0 |
| m25 | 0 / 0 | 0 / 0 |
| m26 | 2 / 2 | 2 / 2 |
| m27 | 0 / 0 | 0 / 0 |
| m28 | 0 / 0 | 0 / 0 |
| m29 | 23 / 22 | 23 / 22 |
| m30 | 2 / 2 | 2 / 2 |
| m31 | 2 / 2 | 2 / 2 |
| m32 | 1 / 1 | 1 / 1 |
| s-ir | 5 / 5 | 5 / 5 |
| s-md | 4 / 3 | 6 / 6 |
| s-mn | 5 / 5 | 5 / 5 |
| s-od | 0 / 0 | 0 / 0 |
| s-rm | 7 / 7 | 7 / 7 |
| s-rt | 69 / 64 | 0 / 0 |
| s-tc | 1 / 1 | 1 / 1 |
| s-us | 3 / 3 | 3 / 3 |
| Total | 191 / 179 | 128 / 125 |

## Verificação (comando e resultado, com números)

Node 20.20.2. Lint com termos nacionais em 80/80 arquivos, paridade em 40/40 pares e lotes sincronizados. Os dois catálogos passaram em 52/52 testes.

```bash
node scripts/content/build-rtg-batches.mjs --check
node scripts/content/rtg-lesson-lint.mjs content-manifest/rtg-2026/aulas/{,en-US/}*.json
(cd radiant-app && EXPO_NO_DOTENV=1 npx jest --runInBand LocalizedCurriculumCatalog RtgCatalog)
node --input-type=module <<'JS'
import {validateSourceParity} from './scripts/content/rtg-parity.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const dir='content-manifest/rtg-2026/aulas/'
const names=fs.readdirSync(dir).filter(f=>f.endsWith('.json'))
assert.equal(names.length,40)
for(const name of names) assert.deepEqual(validateSourceParity(...['','en-US/'].map(l=>JSON.parse(fs.readFileSync(dir+l+name)))),[])
JS
```

### Falsos positivos mantidos

A busca ampla encontrou 315 ocorrências. Após leitura contextual, **zero usos antigos para a profissão**.

- 286 usos de técnica, técnicas, técnico e técnicos para métodos, linguagem, qualidade, parâmetros, critérios, problemas, tarefas, suporte e descrições. Incluem “Técnico se confere” e “a ficha descreve o técnico”, sobre o aspecto técnico.
- 6 menções à manutenção em m11, s-md e s-mn nos dois idiomas. A última trata do conserto da câmara.
- 23 ocorrências em títulos e entidades. European Federation of Radiographer Societies (8), Society and College of Radiographers (2), Atualização em mamografia para técnicos e tecnólogos em radiologia (8), Radiographers’ decision-making processes (2), Assessment of image rejection in digital radiography (1) e Spatial Scattering Radiation to the Radiological Technologist (2).

O comando compara as aulas com a base da PR, inclusive chaves, ordem, gabaritos e números. A assinatura inclui caminho, campo, grafia e contexto das 315 ocorrências revisadas. Se o conjunto mudar, o comando interrompe a contagem para nova leitura.

```bash
python3 - <<'PY'
import subprocess,json,hashlib,re,collections
from pathlib import Path
root=Path('content-manifest/rtg-2026')
counts=collections.Counter(); tokens=collections.Counter();remain=[]
pat=re.compile(r'\b(?:tecnólog[oa]s?|técnic[oa]s?|technologists?|technicians?|radiographers?)\b',re.I)
def walk(a,b,k=''):
 if isinstance(a,(list,dict)):
  assert type(a)==type(b) and len(a)==len(b)
  if isinstance(a,dict):assert list(a)==list(b)
  for j in (a if isinstance(a,dict) else range(len(a))):walk(a[j],b[j],k+'/'+str(j))
 elif a!=b:
  assert isinstance(a,str) and isinstance(b,str) and re.findall(r'\d+',a)==re.findall(r'\d+',b)
  assert re.search(r'/(label|feedback|feedbackCorrect|feedbackIncorrect|body|context|prompt|title|text|competency|licenseNote|left|right|help|summary|keyPoints/\d+|\d+)$',k),k
  n=len(pat.findall(a))-len(pat.findall(b));assert n>0,(f,k)
  counts[f.stem,lang]+=1;tokens[f.stem,lang]+=n
 if isinstance(b,str):
  for m in pat.finditer(b):
   remain.append((str(f),k,m[0],b[max(0,m.start()-19):m.end()+19]))
for f in sorted((root/'aulas').rglob('*.json')):
 lang='EN' if f.parent.name=='en-US' else 'PT'
 old=json.loads(subprocess.check_output(['git','show','976c5fba:'+str(f)]))
 walk(old,json.loads(f.read_text()))
assert len(list((root/'aulas').rglob('*.json')))==80
assert hashlib.sha256(json.dumps(remain,ensure_ascii=False).encode()).hexdigest()=='7c8a6a56caf3b50ad93552d8302b9a41e6fb4e5258ccd1bf2d650c5a14eb4c9d'
print('Usos profissionais antigos:',len(remain)-315)
PY
```

## Problemas encontrados

A troca literal estourou limites e destacou respostas corretas pelo tamanho. A tabela registra reescritas por tamanho, concordância, clareza ou repetição, inclusive fusões de títulos equivalentes. Os caminhos são relativos ao JSON da unidade. Omitimos frases idênticas nas extremidades dos parágrafos.

| Unidade | Campo | Antes | Depois |
|---|---|---|---|
| m01 EN | `/lessons/0/title` | The Technologist's Role | The Imaging Professional's Role |
| m04 EN | `/lessons/4/interactions/3/context` | At the simulated facility, some rooms lack protective apparel, no radiation safety officer has been appointed, and a technologist spots a fault that could increase dose. | At the simulated facility, some rooms lack protective apparel, no radiation safety officer has been appointed, and an imaging professional spots a fault that could increase dose. |
| m04 EN | `/lessons/4/interactions/3/options/0/label` | Management provides resources and appoints the radiation safety officer. The technologist reports the fault. | Resources and radiation safety officer appointment: management. Fault report: the imaging professional. |
| m04 EN | `/lessons/4/interactions/3/options/1/label` | The technologist provides resources and appoints the radiation safety officer. The patient reports the fault. | Resources and radiation safety officer appointment: the imaging professional. Fault report: the patient. |
| m04 EN | `/lessons/4/checkpoint/1/prompt` | A technologist at the simulated facility learns she is pregnant. | An imaging professional at the simulated facility learns she is pregnant. |
| m11 EN | `/lessons/1/interactions/3/options/2/label` | Explain the noise and relay the request to the technologist | Explain the noise and tell the imaging professional the request |
| m11 EN | `/lessons/5/interactions/3/options/0/label` | Ask them to hold the table and tell the technologist what he said | Ask them to hold the table. Tell the imaging professional his words |
| m11 EN | `/lessons/5/interactions/4/options/3/label` | Tell the technologist that the coil and order show different sides | Tell the imaging professional the coil and order disagree on side |
| m14 EN | `/lessons/2/recovery/transfer/item/prompt` | In another public hospital simulation, one of two bone densitometry technologists leaves midmorning. | In another public hospital simulation, one of the two imaging professionals in bone densitometry leaves midmorning. |
| m17 EN | `/lessons/4/checkpoint/1/options/2/label` | Only the most senior technologist in the imaging room | Only the most senior imaging professional in the exam room |
| m29 EN | `/lessons/4/interactions/4/options/1/label` | Stop and describe the mark and site to the technologist | Stop. Tell the imaging professional what you see and where |
| m29 EN | `/lessons/5/interactions/2/turns/1/options/0/label` | The technologist gives the time; I'll get her. | I'll ask the imaging professional how long it takes. |
| m29 EN | `/lessons/5/interactions/4/statements/0/text` | You listen to his concern and tell the technologist before starting. | You listen and alert the imaging professional before starting. |
| m29 EN | `/lessons/5/recovery/transfer/item/options/3/label` | Share what you know and ask the technologist the rest | Explain what you know. Ask the imaging professional. |
| m32 EN | `/lessons/2/recovery/transfer/item/prompt` | In another simulation room, a technologist notices the beam seems to land farther to one side than the light. | In another simulation room, an imaging professional notices the beam seems to land farther to one side than the light. |
| s-ir EN | `/lessons/4/concept/body` | In the source, the physician makes the incision, the technologist obtains the images, and the radiologist interprets them and signs the report. At your facility, local protocol defines roles. | In the source, the physician makes the incision, the imaging professional obtains the images, and the radiologist interprets them and signs the report. Your facility’s protocol defines roles. |
| s-md EN | `/lessons/7/concept/body` | The order taught has five steps. Identify and welcome. Ask about pregnancy, implants, and metal. Check coverage: CC and MLO criteria and, for DXA, site and side. Document: deviations from routine, what the patient reported, skin residue, scars on the breast diagram, and prior exams with manufacturer and model. Take questions to the team. In digital mammography, the technologist enters the facility, patient, view, side, and their own initials; kVp and mAs come from the unit. | Follow these five steps. Identify and welcome. Ask about pregnancy, implants, and metal. Check coverage: CC and MLO criteria and, for DXA, site and side. Document: deviations from routine, what the patient reported, skin residue, scars on the breast diagram, and prior exams with manufacturer and model. Take questions to the team. In digital mammography, the imaging professional enters the facility, patient, view, side, and their own initials; kVp and mAs come from the unit. |
| s-mn EN | `/lessons/4/concept/body` | The order taught here: ask, note without interpreting, pass it to the team, and wait for instructions. The team decides; pregnancy goes to the nuclear medicine physician. Whole-body PET usually requires a few hours of fasting, water only, nothing sugary or caloric, because eating can change the material's distribution; patients with diabetes get special instructions. Jewelry and accessories come off, since they can interfere; the patient stays still; the camera may come very close. Fear of enclosed spaces goes to the technologist. | The sequence: ask, note without interpreting, pass it to the team, and wait for instructions. The team decides; pregnancy goes to the nuclear medicine physician. Whole-body PET usually requires a few hours of fasting, water only, nothing sugary or caloric, because eating can change the material's distribution; patients with diabetes get special instructions. Jewelry and accessories come off, since they can interfere; the patient stays still; the camera may come very close. Fear of enclosed spaces goes to the imaging professional. |
| s-rm EN | `/lessons/4/interactions/3/options/3/label` | Take her request to the technologist; do not change the series | Tell the imaging professional her request. Keep the series as is |
| s-us EN | `/lessons/5/concept/body` | In most countries, a sonographer or technologist performs the scan and a radiologist interprets it; local rules and facility policies define who scans and who signs the report, with duties shared across the team. | In most countries, a sonographer or another imaging professional performs the scan and a radiologist interprets it; local rules and facility policies define who scans and who signs the report, with duties shared across the team. |
| m01 PT | `/lessons/0/concept/body` | No serviço de imagem, o tecnólogo realiza a aquisição: opera o equipamento, posiciona, confere a qualidade técnica e orienta o paciente e o acompanhante. | No serviço, o profissional de imagem realiza a aquisição: opera o equipamento, posiciona, confere a qualidade técnica e orienta o paciente e o acompanhante. |
| m04 PT | `/lessons/3/interactions/3/options/1/label` | Acolher a dúvida e chamar o técnico para responder | Ouvir a dúvida e chamar o profissional de imagem |
| m04 PT | `/lessons/5/interactions/3/options/3/label` | Parar, avisar o técnico e descrever a situação | Parar e relatar o caso ao profissional de imagem |
| m04 PT | `/lessons/5/interactions/4/context` | Um equipamento móvel vai ser usado, e você acompanha o técnico. Um profissional da equipe cirúrgica, sem vestimenta de proteção, apoia a mão sobre o campo, perto do paciente, e diz que não vai sair dali. O técnico ainda ajusta o equipamento e não viu. | Um equipamento móvel vai ser usado, e você acompanha o profissional de imagem. Alguém da equipe cirúrgica, sem vestimenta de proteção, apoia a mão sobre o campo, perto do paciente, e diz que não vai sair dali. Quem ajusta o equipamento ainda não viu a mão no campo. |
| m04 PT | `/lessons/5/interactions/4/options/1/label` | Avisa o técnico agora sobre o que você observou | Relata já o que viu ao profissional de imagem |
| m04 PT | `/lessons/5/recovery/transfer/item/options/0/label` | Para e avisa o técnico: isso é proibido | Para e alerta o profissional: isso é proibido |
| m07 PT | `/lessons/1/interactions/4/options/0/feedback` | Nomear a lesão é diagnóstico, e isso não cabe ao estudante nem ao tecnólogo. | Nomear a lesão é diagnóstico, e isso não cabe ao estudante nem ao profissional de imagem. |
| m11 PT | `/lessons/0/interactions/3/options/0/label` | Interrompe o preparo e relata a fala à tecnóloga responsável | Para o preparo e relata a fala à profissional de imagem responsável |
| m11 PT | `/lessons/1/interactions/3/options/2/label` | Explica a origem do ruído e leva o pedido à tecnóloga | Explica o ruído e leva o pedido à profissional de imagem |
| m11 PT | `/lessons/5/interactions/4/options/3/label` | Diz ao tecnólogo que bobina e pedido indicam lados diferentes | Avisa o profissional de imagem: bobina e pedido indicam lados opostos |
| m13 PT | `/lessons/2/concept/body` | Na equipe, o radio-oncologista define e prescreve; a física médica calcula a dose e controla a qualidade dos aparelhos; o técnico ou tecnólogo posiciona o paciente e opera o aparelho; a enfermagem orienta os cuidados. | Na equipe, o radio-oncologista define e prescreve; a física médica calcula a dose e controla a qualidade dos aparelhos; o profissional de imagem posiciona o paciente e opera o aparelho; a enfermagem orienta os cuidados. |
| m13 PT | `/lessons/2/interactions/1/pairs/2/left` | Técnico ou tecnólogo | Profissional de imagem |
| m13 PT | `/lessons/4/concept/body` | O médico faz o ato invasivo; o técnico ou tecnólogo dirige o feixe e registra as imagens. | O médico faz o ato invasivo; o profissional de imagem dirige o feixe e registra as imagens. |
| m13 PT | `/lessons/5/concept/body` | O alcance da atuação do técnico ou tecnólogo varia entre países e serviços; o serviço define o que cada um faz. | O alcance da atuação do profissional de imagem varia entre países e serviços; o serviço define o que cada um faz. |
| m14 PT | `/lessons/2/recovery/transfer/item/prompt` | Em outra simulação, num hospital público, a densitometria perde uma das duas técnicas no meio da manhã, e há seis pessoas agendadas. | Em outra simulação, num hospital público, uma das duas profissionais de imagem da densitometria sai no meio da manhã, e há seis pessoas agendadas. |
| m16 PT | `/lessons/0/recovery/guided/item/options/0/feedback` | O tecnólogo produz a imagem; interpretar cabe a outro. | O profissional de imagem faz a aquisição; interpretar cabe a outro. |
| m16 PT | `/lessons/5/checkpoint/1/options/0/label` | O tecnólogo que fez a imagem. | O profissional de imagem que fez a aquisição. |
| m29 PT | `/lessons/2/interactions/3/options/1/label` | Descrever à tecnóloga o brilho que você vê no líquido | Descrever à profissional de imagem o brilho visto no líquido |
| m29 PT | `/lessons/4/interactions/4/options/1/label` | Para e descreve a marca e o lugar à tecnóloga | Para e relata à profissional de imagem a marca e o local |
| m29 PT | `/lessons/5/interactions/2/turns/1/options/0/label` | A tecnóloga diz a duração, vou chamá-la. | Chamo a profissional para dizer quanto dura. |
| m29 PT | `/lessons/5/checkpoint/0/options/0/label` | Dizer que a tecnóloga informa a duração e chamá-la | Chamar a profissional para informar a duração |
| m29 PT | `/lessons/5/recovery/transfer/item/options/3/label` | Explicar o que se sabe e levar o resto à tecnóloga | Explicar o que sabe e consultar a profissional de imagem |
| m29 PT | `/lessons/5/recovery/transfer/item/options/3/feedback` | Explicar o que se sabe e levar o resto à tecnóloga é o que cabe a você. | Explicar o que sabe e consultar a profissional de imagem é o que cabe a você. |
| s-md PT | `/lessons/4/recovery/guided/item/options/0/feedback` | O técnico e o tecnólogo experientes podem auxiliar, sem tomar a decisão. | Profissionais de imagem experientes podem auxiliar, sem tomar a decisão. |
| s-mn PT | `/lessons/4/concept/body` | A ordem ensinada aqui é: perguntar, anotar sem interpretar, passar à equipe e aguardar a orientação. Quem decide é a equipe; gravidez passa pelo médico nuclear. No PET de corpo inteiro, em geral há jejum de algumas horas, só com água, nada açucarado ou calórico, porque comer pode mudar a distribuição do material; quem tem diabetes recebe instrução especial. Joias e adornos saem, pois podem interferir; a pessoa fica parada; a câmara pode chegar bem perto. Medo de lugar fechado vai ao tecnólogo. | A sequência: perguntar, anotar sem interpretar, passar à equipe e aguardar a orientação. Quem decide é a equipe; gravidez passa pelo médico nuclear. No PET de corpo inteiro, em geral há jejum de algumas horas, só com água, nada açucarado ou calórico, porque comer pode mudar a distribuição do material; quem tem diabetes recebe instrução especial. Joias e adornos saem, pois podem interferir; a pessoa fica parada; a câmara pode chegar bem perto. Medo de lugar fechado vai ao profissional de imagem. |
| s-mn PT | `/lessons/4/checkpoint/1/options/3/label` | Avisa o tecnólogo agora e fica por perto | Avisa já o profissional e fica por perto |
| s-rm PT | `/lessons/4/interactions/3/options/3/label` | Leva o pedido dela à tecnóloga, sem alterar a série | Leva o pedido à profissional de imagem sem mudar a série |
| s-rm PT | `/lessons/7/interactions/3/options/0/label` | Avisa a tecnóloga já, com as palavras de Dona Rosa | Repete já à profissional as palavras de Dona Rosa |
| s-rt PT | `/lessons/0/concept/body` | Técnicos e tecnólogos posicionam o paciente e operam o aparelho. | Profissionais de imagem posicionam o paciente e operam o aparelho. |
| s-rt PT | `/lessons/0/interactions/1/pairs/2/left` | Técnico ou tecnólogo | Profissional de imagem |
| s-rt PT | `/lessons/0/interactions/3/options/3/label` | Avisa o técnico agora, com as palavras que ele usou | Repete já ao profissional de imagem as palavras dele |
| s-rt PT | `/lessons/3/interactions/3/options/2/label` | Deixa como está e conta ao técnico o que viu | Sem mexer, relata ao profissional de imagem o que viu |
| s-rt PT | `/lessons/3/interactions/4/options/3/label` | Avisa o técnico da falta do apoio | Informa ao profissional que falta o apoio |
| s-rt PT | `/lessons/3/recovery/guided/item/options/2/label` | Para e chama o técnico para ver | Para e chama o profissional para ver |
| s-rt PT | `/lessons/4/concept/body` | No dia, na ordem desta aula: o técnico reposiciona com os mesmos recursos; os técnicos adquirem a imagem; a equipe compara com a referência (um guia dos EUA cita médico e técnicos; o serviço define quem responde); se preciso, reposicionam e repetem; o técnico sai e liga o feixe pelo comando. | No dia, o profissional de imagem reposiciona com os mesmos recursos. Os profissionais fazem a aquisição. A equipe compara com a referência (um guia dos EUA cita médico e profissionais de imagem; o serviço define os responsáveis). Se preciso, reposicionam e repetem. O profissional sai e liga o feixe pelo comando. |
| s-rt PT | `/lessons/4/checkpoint/0/options/0/label` | O médico e os técnicos, em equipe | Médico e profissionais de imagem juntos |
| s-rt PT | `/lessons/4/recovery/guided/item/options/2/label` | Peço que o técnico confira a imagem | Peço ao profissional que confira a imagem |
| s-rt PT | `/lessons/6/interactions/4/options/1/label` | Conta hoje ao técnico, sem mexer na ficha | Avisa hoje o profissional sem alterar a ficha |
| s-rt PT | `/lessons/6/checkpoint/0/options/1/feedback` | O técnico opera o que foi planejado e não indica técnica. | O profissional de imagem opera o que foi planejado e não indica técnica. |
| s-rt PT | `/lessons/6/recovery/guided/item/options/1/label` | Avisar o técnico e a física médica | Avisar o profissional e a física médica |
| s-rt PT | `/lessons/7/interactions/3/options/3/label` | Avisa o técnico agora sobre a foto diferente | Avisa já o profissional de imagem da foto diferente |
| s-rt PT | `/lessons/7/checkpoint/0/options/2/label` | Para e mostra ao técnico os dois dados | Para e mostra os dois dados ao profissional |
| s-rt PT | `/lessons/7/recovery/transfer/item/options/3/label` | Não assina e leva o pedido ao técnico | Não assina. Leva o pedido ao profissional |

## Desvios do pedido e por quê

Nenhum. A revisão inclui referências à pessoa no feminino e no plural.

## Não feito ou não verificado

Sem merge, mudança de versão ou nova regra de verificação. Os resultados são locais.

## Decisões que esperam o dono

Nenhuma decisão de vocabulário pendente.

## O que a próxima task precisa saber

Os lotes já acompanham as aulas. A regra de verificação permanece com INT-A3.
