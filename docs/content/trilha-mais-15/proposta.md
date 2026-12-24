# TRI-B1 • Seis percursos depois de M32

Proposta para P1 sobre `deac28d1`. Anexar M33–M38 nessa ordem ao fim do núcleo existente, mantendo a ordem relativa e os pontos de entrada dos oito ramos. Os pré-requisitos abaixo orientam a revisão, sem criar bloqueios de progresso.

## O que mudou desde a [ementa de novembro](../../plans/2026-11-13-rtg-2026-expansao-pela-ementa.md)

Comparei por domínio os títulos e objetivos do catálogo atual com o quadro da seção 1. Uma lacuna aqui significa uma tarefa que ainda não tem sequência própria. Há conceitos introdutórios compartilhados. Cada unidade aparece uma vez no mapa, pelo foco predominante.

| Domínio | Unidades atuais | Decisão |
|---|---|---|
| Anatomia, biologia, fisiologia e patologia aplicada | M02, M15, M16, M18, M20, M28 | M15 e M16 já respondem às duas lacunas de base daquela ementa. |
| Física, matemática, radiobiologia e proteção | M03, M04, M19, M21 | Proporções e grandezas já entram. Falta resumir a distribuição de uma medida (M33). |
| Formação, processamento e leitura técnica | M05, M06, M22, M23 | Matriz, filtros e artefatos aparecem. Falta prever a perda de informação ao amostrar um padrão (M34). |
| Técnicas e posicionamento | M07, M08, M24, M25 | Cobertura regional e adaptações já presentes. Usar troca de sala como contexto de equipe. |
| Preparo, contraste, cuidado e ética | M01, M09, M17, M26, M27 | Conferências e comunicação com pacientes já existem. Falta ensaiar como uma equipe mantém uma decisão sob interrupção (M35). |
| TC, RM, mamografia e densitometria | M10, M11, M12, M29, M30, S-TC, S-RM, S-MD | Evitar outra introdução por modalidade. |
| Medicina nuclear, radioterapia e intervenção | M13, S-MN, S-RT, S-IR | Os ramos tratam de desvios próprios. M36 acompanha o que acontece depois do relato. |
| Odontologia e ultrassom | S-OD, S-US | Ambos ganharam percurso desde novembro. |
| Gestão, qualidade, informática, pesquisa e outros campos | M14, M31, M32 | Da privacidade à inspeção de uma cópia (M37), do teste de qualidade ao histórico do ativo (M38). M36 fecha o ciclo de aprendizagem. |

Ficam fora o estágio, a regulamentação local e o ramo industrial, que pediria recorte profissional próprio. Objetos e peças já aparecem em M31.06.

## Fontes e leitura das tabelas

Cada linha indica o capítulo ou tema de consulta. Os códigos remetem às seguintes referências internacionais.

- **E** • [Introductory Statistics 2e](https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data), cap. 2, inclusive [histogramas](https://openstax.org/books/introductory-statistics-2e/pages/2-2-histograms-frequency-polygons-and-time-series-graphs).
- **F** • IAEA, [Diagnostic Radiology Physics](https://www-pub.iaea.org/MTCD/Publications/PDF/Pub1564webNew-74666420.pdf), capítulos de qualidade da imagem e radiografia digital.
- **Q** • IAEA, [Handbook of Basic Quality Control Tests for Diagnostic Radiology](https://www-pub.iaea.org/MTCD/publications/PDF/PUB2021_web.pdf), testes com objetos de ensaio e registro.
- **P** • OMS, [Patient Safety Curriculum Guide](https://www.who.int/publications/i/item/9789241501958), tópicos 2 a 7, fatores humanos, sistemas, equipes, erros, risco e melhoria.
- **R** • OMS, [Patient Safety Incident Reporting and Learning Systems](https://tdr.who.int/home/our-work/global-engagement/9789240010338), relato, análise e aprendizagem.
- **D** • [DICOM PS3.15, anexo E](https://dicom.nema.org/Medical/dicom/2022c/output/html/part15.html#chapter_E), perfil básico e opções de confidencialidade. Exercícios em cópias fictícias, sem promessa de anonimato.
- **I** • OMS, [Introduction to Medical Equipment Inventory Management](https://iris.who.int/bitstream/handle/10665/44561/9789241501392-eng.pdf), inventário e atualização.
- **M** • OMS, [Medical Equipment Maintenance Programme Overview](https://www.who.int/publications/i/item/9789241501538), planejamento, ordens de serviço e acompanhamento.

As cinco colunas finais correspondem a i1–i5 na ordem de apresentação. A primeira recupera um pré-requisito. A última transfere o objetivo para outro exemplo. A coluna visual especifica a figura do conceito. O roteiro de cada explainer anima essa figura, salvo a exceção indicada em M33.01. Cada título e objetivo delimita também o assunto das cinco atividades.


## M33 • Estatística da imagem

Da contagem de pixels à comparação de distribuições em regiões de teste. Revisão sugerida em M03 e M22.

| Aula | Objetivo | visual | Fonte | i1 | i2 | i3 | i4 | i5 |
|---|---|---|---|---|---|---|---|---|
| M33.01 Onde está a mediana? | Separar pico e centro em cinco pixels. | Histograma e fila | E 2.2 e 2.5 | multiple-choice | explainer | ordering | conversation | matching |
| M33.02 Um extremo distante | Prever o efeito de um valor extremo na média e na mediana. | Balança e fila | E 2.5–6 | multiple-choice | explainer | conversation | matching | case-decision |
| M33.03 Mesma média, outra dispersão | Comparar amplitudes de duas regiões com média igual. | Duas retas de pontos | E 2.7 | multiple-choice | matching | explainer | conversation | case-decision |
| M33.04 Quartis de uma série | Delimitar a metade central com os quartis dados. | Caixa e bigodes | E 2.3–4 | multiple-choice | explainer | ordering | matching | conversation |
| M33.05 Barras que se agrupam | Identificar o pico que some ao alargar classes iguais. | Barras reagrupáveis | E 2.2 | multiple-choice | multi-select | explainer | ordering | case-decision |
| M33.06 Uma região ou duas? | Justificar a separação de grupos antes de resumir valores. | Dois grupos sobrepostos | E 2.2 e 2.5 | multiple-choice | conversation | cloze | explainer | matching |
| M33.07 Resumo para a equipe | Relatar tamanho, centro e dispersão com a mesma unidade. | Painel de duas amostras | E 2.5 e 2.7 | multiple-choice | conversation | matching | true-false | case-decision |

## M34 • Amostragem e perda de detalhe

Acompanhar faixas de um objeto de teste desde a coleta até a exibição. Revisão sugerida em M05 e M22.

| Aula | Objetivo | visual | Fonte | i1 | i2 | i3 | i4 | i5 |
|---|---|---|---|---|---|---|---|---|
| M34.01 Entre dois pontos | Relacionar passo de amostragem em mm e amostras por mm. | Régua de pontos | F amostragem | multiple-choice | explainer | ordering | matching | conversation |
| M34.02 Um ciclo completo | Contar pares de faixas por mm sem contar bordas em dobro. | Faixas alternadas | F frequência espacial | multiple-choice | explainer | matching | conversation | case-decision |
| M34.03 Perto do limite | Calcular metade da frequência de amostragem e reconhecer a dependência da fase no limite. | Grade deslizante | F Nyquist | multiple-choice | multi-select | explainer | ordering | case-decision |
| M34.04 Padrão fantasma | Prever uma frequência aparente menor na subamostragem. | Duas grades sobrepostas | F aliasing | multiple-choice | explainer | conversation | matching | case-decision |
| M34.05 Área sensível | Distinguir integração na abertura de distância entre centros. | Janelas sobre faixas | F abertura do detector | multiple-choice | explainer | matching | cloze | blitz |
| M34.06 Contraste que cai | Ler a resposta relativa de modulação em duas frequências. | Curva de modulação | F MTF | multiple-choice | matching | explainer | conversation | case-decision |
| M34.07 Zoom sem novos dados | Explicar por que interpolar não recupera amostras ausentes. | Malha antes e depois | F interpolação | multiple-choice | conversation | matching | true-false | case-decision |

## M35 • Equipe sob interrupção

Ensaiar a coordenação entre colegas quando uma tarefa muda de mãos. Revisão sugerida em M01 e M17.

| Aula | Objetivo | visual | Fonte | i1 | i2 | i3 | i4 | i5 |
|---|---|---|---|---|---|---|---|---|
| M35.01 Duas tarefas ao mesmo tempo | Localizar o ponto em que uma interrupção quebra a sequência. | Linha interrompida | P 2 | multiple-choice | conversation | explainer | ordering | case-decision |
| M35.02 Retomada segura | Distinguir o último passo confirmado do próximo pendente. | Marcador de retomada | P 2–3 | multiple-choice | explainer | ordering | conversation | blitz |
| M35.03 Mensagem em circuito fechado | Ordenar pedido, repetição e confirmação entre colegas. | Triângulo de mensagens | P 4 | multiple-choice | conversation | ordering | matching | case-decision |
| M35.04 Quem ficou responsável? | Detectar tarefa sem destinatário em uma troca de sala. | Raias da equipe | P 4 | multiple-choice | conversation | cloze | explainer | case-decision |
| M35.05 Discordância na sala | Formular uma preocupação concreta e solicitar revisão. | Dois caminhos de fala | P 4 e 6 | multiple-choice | conversation | matching | explainer | case-decision |
| M35.06 Reunião antes do turno | Distribuir tarefas e combinar o que fazer se a sala parar. | Quadro de funções | P 3–4 | multiple-choice | conversation | categorize | ordering | blitz |

## M36 • Do relato à melhoria

Transformar um quase incidente fictício em uma mudança que a equipe possa avaliar. Revisão sugerida em M14 e M35.

| Aula | Objetivo | visual | Fonte | i1 | i2 | i3 | i4 | i5 |
|---|---|---|---|---|---|---|---|---|
| M36.01 Uma troca interceptada | Localizar onde a barreira impediu que a troca alcançasse o paciente. | Trajeto e barreira | R classificação + P5 | multiple-choice | explainer | matching | conversation | case-decision |
| M36.02 O que sabemos? | Separar observação, hipótese e dado ausente no relato. | Três colunas | R dados mínimos + P5 | multiple-choice | conversation | categorize | explainer | case-decision |
| M36.03 Antes e depois do alerta | Reconstruir a sequência sem preencher lacunas com suposições. | Linha com intervalo | R análise + P5 | multiple-choice | explainer | ordering | conversation | case-decision |
| M36.04 Além do último gesto | Relacionar fatores de ambiente, tarefa e equipamento. | Árvore de fatores | R investigação + P3 | multiple-choice | conversation | cloze | explainer | matching |
| M36.05 Uma mudança testável | Escolher uma barreira e uma medida de acompanhamento. | Ciclo de melhoria | R ação + P7 | multiple-choice | explainer | multi-select | conversation | case-decision |
| M36.06 Mais relatos, mais risco? | Explicar como mudanças na notificação limitam comparações. | Funil de notificação | R limites + P6 | multiple-choice | conversation | matching | ordering | case-decision |

## M37 • Uma cópia para ensino

Inspecionar uma exportação simulada em camadas antes de encaminhá-la para revisão. Revisão sugerida em M05, M14 e M31.

| Aula | Objetivo | visual | Fonte | i1 | i2 | i3 | i4 | i5 |
|---|---|---|---|---|---|---|---|---|
| M37.01 Original e derivado | Identificar qual cópia entra no fluxo de desidentificação. | Árvore de cópias | D E.2 | multiple-choice | explainer | ordering | conversation | case-decision |
| M37.02 Atributos visíveis e privados | Classificar campos que exigem tratamento ou revisão explícita. | Cartões de atributos | D E.2 e Retain Safe Private | multiple-choice | conversation | categorize | explainer | blitz |
| M37.03 Texto gravado em pixels | Distinguir inscrição incorporada de campo do cabeçalho. | Matriz sintética e cabeçalho | D Clean Pixel Data | multiple-choice | explainer | matching | conversation | case-decision |
| M37.04 Camadas e anotações | Localizar gráficos que permanecem ao ocultar a legenda. | Folhas transparentes | D Clean Graphics | multiple-choice | explainer | ordering | conversation | case-decision |
| M37.05 Séries ainda ligadas | Seguir referências entre identificadores substituídos de forma consistente. | Grafo de referências | D E.2, UID | multiple-choice | matching | explainer | conversation | case-decision |
| M37.06 Risco residual | Explicar por que uma cópia com descrições livres exige revisão antes de sair. | Portas de revisão | D Clean Descriptors | multiple-choice | conversation | categorize | matching | blitz |

## M38 • Histórico de um equipamento

Seguir um equipamento do inventário ao retorno documentado ao serviço, sem executar reparos. Revisão sugerida em M32.

| Aula | Objetivo | visual | Fonte | i1 | i2 | i3 | i4 | i5 |
|---|---|---|---|---|---|---|---|---|
| M38.01 Um ativo, um registro | Distinguir identificador do ativo, modelo e localização. | Ficha de inventário | M inventário + I | multiple-choice | conversation | categorize | explainer | matching |
| M38.02 Mudança de sala | Atualizar localização sem perder o histórico anterior. | Mapa de salas | M registros + I | multiple-choice | explainer | ordering | conversation | case-decision |
| M38.03 Programado ou corretivo? | Classificar intervenções pela finalidade e pelo evento que as motivou. | Calendário e evento | M estratégias + I | multiple-choice | conversation | categorize | multi-select | case-decision |
| M38.04 Abrir um chamado | Selecionar identificação, sintoma observado e circunstâncias da falha. | Ordem de serviço | M documentação + I | multiple-choice | conversation | matching | explainer | blitz |
| M38.05 Intervenção registrada | Localizar evidência de verificação e de liberação pela equipe responsável. | Fluxo de estados | M inspeção + Q | multiple-choice | explainer | ordering | conversation | case-decision |
| M38.06 Tempo indisponível | Somar intervalos de indisponibilidade sem contar sobreposições duas vezes. | Barras de tempo | M indicadores + I | multiple-choice | explainer | ordering | matching | case-decision |

## Inventário de figuras para a faixa A

Cada célula visual acima nomeia um diagrama novo de física, dados ou fluxo, com uma exceção. Em M33.01 o conceito reutiliza `histograma-e-lut` para ler os eixos. A fila dos cinco pontos é o diagrama novo do explainer. Assim há 38 propostas de diagrama, uma por aula, e zero imagens reais necessárias. As matrizes e fichas de M37 contêm só formas geométricas e dados inventados. Qualquer futura inclusão de anatomia ou exame exige imagem real licenciada CC0 ou CC BY. Nenhuma figura foi produzida nesta etapa.

## Contagem sobre as cinco interações principais

| Tipo | Quantidade |
|---|---:|
| multiple-choice | 38 |
| explainer | 31 |
| ordering | 16 |
| conversation | 34 |
| matching | 23 |
| case-decision | 26 |
| blitz | 6 |
| categorize | 6 |
| multi-select | 4 |
| true-false | 2 |
| cloze | 4 |
| Total | 190 |

Ricos 71/190 (37.4%, mínimo 30%). Escolha e verdadeiro ou falso 40/190 (21.1%, máximo 35%). Todas as 38 linhas começam com escolha e têm visual. Checkpoints, recuperação, turnos e pergunta interna não entram no denominador. Os demais formatos contam zero. A amostra é M33.01. Nenhuma outra aula foi redigida.

### Reprodução a partir da raiz

```sh
python3 - <<'PY'
import json,glob,collections,re
files=glob.glob('content-manifest/rtg-2026/aulas/*.json')
ls=[l for p in files for l in json.load(open(p))['lessons']]
print(len(files),len(ls),sum(len(l['interactions']) for l in ls))
d='docs/content/trilha-mais-15/'
rows=[[x.strip() for x in l.split('|')[1:-1]] for l in open(d+'proposta.md') if re.match(r'^\| M3[3-8]\.\d\d ',l)]
assert len(rows)==38 and all(len(r)==9 and r[2] and 'multiple-choice' in r[4:] for r in rows)
print(collections.Counter(r[0][:3] for r in rows),collections.Counter(t for r in rows for t in r[4:]))
def shape(x,key=''):
 if isinstance(x,dict):return {k:shape(v,k) for k,v in x.items()}
 if isinstance(x,list):return [shape(v,key) for v in x]
 return x if not isinstance(x,str) or key in ('id','code','type','speaker','visual','role','sourceIds','url') or x.isdigit() else '*'
ref=None
for loc in ['pt-BR','en-US','es']:
 doc=json.load(open(d+'amostra/'+loc+'.json'))
 assert not ref or ref==shape(doc)
 ref=shape(doc)
 its=doc['lessons'][0]['interactions']
 assert [i['type'] for i in its]==rows[0][4:]
 e=its[1];steps=e['steps']
 assert 3<=len(steps)<=6 and all(s['description'].strip() and 0<len(s['caption'].split())<=18 for s in steps)
 assert e['check']['prompt'] and [o['label'] for o in e['check']['options'] if o['correct']]==['5']
 print(loc,[len(s['caption'].split()) for s in steps])
PY
```
