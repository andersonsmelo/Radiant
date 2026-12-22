// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { ProductionBatchV1 } from '../ProductionBatch';

export const RTG_2026_S_RT: ProductionBatchV1 = {
  "schemaVersion": 1,
  "state": "promoted",
  "batchId": "batch:rtg-2026:s-rt",
  "materialSha256": "efa8826c19ac21873cc5f68f95b75f43a8d8c7c36a0bd3313aceb3f68aabf2d9",
  "trackId": "track:rtg-2026:s-rt",
  "unitId": "unit:rtg-2026:s-rt",
  "contentVersion": "rtg-2026-s-rt-v1",
  "competencyIds": [
    "competency:rtg-2026:s-rt:aula-01",
    "competency:rtg-2026:s-rt:aula-02",
    "competency:rtg-2026:s-rt:aula-03",
    "competency:rtg-2026:s-rt:aula-04",
    "competency:rtg-2026:s-rt:aula-05",
    "competency:rtg-2026:s-rt:aula-06",
    "competency:rtg-2026:s-rt:aula-07",
    "competency:rtg-2026:s-rt:aula-08"
  ],
  "sources": [
    {
      "id": "source:rtg-2026:s-rt:iaea-ssg46-2018",
      "title": "Radiation Protection and Safety in Medical Uses of Ionizing Radiation (IAEA Safety Standards Series No. SSG-46)",
      "publisher": "International Atomic Energy Agency (IAEA)",
      "url": "https://www-pub.iaea.org/MTCD/Publications/PDF/PUB1775_web.pdf",
      "accessedAt": "2026-11-18",
      "use": "factual-reference",
      "licenseNote": "Guia de segurança para radiologia, medicina nuclear e radioterapia: sala de tratamento, fonte selada, identificação, garantia da qualidade, auditoria e eventos; consulta para fatos, sem reprodução de texto."
    },
    {
      "id": "source:rtg-2026:s-rt:iaea-gsr-part3-2014",
      "title": "Radiation Protection and Safety of Radiation Sources: International Basic Safety Standards (IAEA Safety Standards Series No. GSR Part 3)",
      "publisher": "International Atomic Energy Agency (IAEA)",
      "url": "https://www-pub.iaea.org/MTCD/Publications/PDF/Pub1578_web-57265295.pdf",
      "accessedAt": "2026-11-18",
      "use": "factual-reference",
      "licenseNote": "Requisitos de proteção (justificação, otimização, limites, exposição médica, mulheres grávidas, área controlada, monitoração); consulta para fatos, sem reprodução de texto."
    },
    {
      "id": "source:rtg-2026:s-rt:who-identificacao-paciente-2007",
      "title": "Patient Identification (Patient Safety Solutions, volume 1, solution 2)",
      "publisher": "WHO Collaborating Centre for Patient Safety Solutions",
      "url": "https://cdn.who.int/media/docs/default-source/patient-safety/patient-safety-solutions/ps-solution2-patient-identification.pdf?sfvrsn=ff81d7f9_6",
      "accessedAt": "2026-11-18",
      "use": "factual-reference",
      "licenseNote": "Dois identificadores sem o número do quarto; consulta para fatos, sem reprodução de texto."
    },
    {
      "id": "source:rtg-2026:s-rt:inca-radioterapia",
      "title": "Radioterapia",
      "publisher": "Instituto Nacional de Câncer (INCA)",
      "url": "https://www.gov.br/inca/pt-br/assuntos/cancer/tratamento/radioterapia",
      "accessedAt": "2026-11-07",
      "use": "factual-reference",
      "licenseNote": "Página institucional; consultada para finalidade, modalidades, equipe, cartão, marcações e rotina, com redação própria."
    },
    {
      "id": "source:rtg-2026:s-rt:radiologyinfo-intro-onco",
      "title": "Introduction to Cancer Therapy (Radiation Oncology)",
      "publisher": "RadiologyInfo.org (ACR e RSNA)",
      "url": "https://www.radiologyinfo.org/en/info/intro_onco",
      "accessedAt": "2026-11-07",
      "use": "factual-reference",
      "licenseNote": "Página educativa; consultada para funções da equipe e simulação, com redação própria."
    },
    {
      "id": "source:rtg-2026:s-rt:radiologyinfo-linac",
      "title": "Linear Accelerator",
      "publisher": "RadiologyInfo.org (ACR e RSNA)",
      "url": "https://www.radiologyinfo.org/en/info/linac",
      "accessedAt": "2026-11-07",
      "use": "factual-reference",
      "licenseNote": "Página educativa; consultada para produção do feixe, componentes, blindagem e verificações, com redação própria."
    },
    {
      "id": "source:rtg-2026:s-rt:radiologyinfo-ebt",
      "title": "External Beam Therapy",
      "publisher": "RadiologyInfo.org (ACR e RSNA)",
      "url": "https://www.radiologyinfo.org/en/info/ebt",
      "accessedAt": "2026-11-07",
      "use": "factual-reference",
      "licenseNote": "Página educativa; consultada para simulação, marcas, planejamento e rotina do dia, com redação própria."
    },
    {
      "id": "source:rtg-2026:s-rt:radiologyinfo-igrt",
      "title": "Image-Guided Radiation Therapy (IGRT)",
      "publisher": "RadiologyInfo.org (ACR e RSNA)",
      "url": "https://www.radiologyinfo.org/en/info/igrt",
      "accessedAt": "2026-11-07",
      "use": "factual-reference",
      "licenseNote": "Página educativa; consultada para imagem do dia, comparação com a referência e movimento do tumor, com redação própria."
    },
    {
      "id": "source:rtg-2026:s-rt:radiologyinfo-imrt",
      "title": "Intensity-Modulated Radiation Therapy (IMRT)",
      "publisher": "RadiologyInfo.org (ACR e RSNA)",
      "url": "https://www.radiologyinfo.org/en/info/imrt",
      "accessedAt": "2026-11-07",
      "use": "factual-reference",
      "licenseNote": "Página educativa; consultada para IMRT, VMAT, funções e verificação com fantoma, com redação própria."
    },
    {
      "id": "source:rtg-2026:s-rt:radiologyinfo-brachy",
      "title": "Brachytherapy",
      "publisher": "RadiologyInfo.org (ACR e RSNA)",
      "url": "https://www.radiologyinfo.org/en/info/brachy",
      "accessedAt": "2026-11-07",
      "use": "factual-reference",
      "licenseNote": "Página educativa; consultada para alta e baixa taxa de dose, pós-carregamento e irídio-192, com redação própria."
    },
    {
      "id": "source:rtg-2026:s-rt:burnet-2004-volumes",
      "title": "Defining the tumour and target volumes for radiotherapy (Burnet e colaboradores, Cancer Imaging, 2004)",
      "publisher": "PubMed Central, NIH",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC1434601/",
      "accessedAt": "2026-11-07",
      "use": "factual-reference",
      "licenseNote": "Artigo de acesso aberto; consultado para as definições de GTV, CTV, PTV e órgãos de risco, com redação própria."
    },
    {
      "id": "source:rtg-2026:s-rt:boustani-2019-radiobiologia",
      "title": "The 6th R of Radiobiology: Reactivation of Anti-Tumor Immune Response (Boustani e colaboradores, Cancers, 2019)",
      "publisher": "PubMed Central, NIH",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6627091/",
      "accessedAt": "2026-11-07",
      "use": "factual-reference",
      "licenseNote": "Artigo de acesso aberto; consultado na introdução para os cinco Rs, lesão no DNA e radicais da água, com redação própria."
    }
  ],
  "activities": [
    {
      "id": "activity:rtg-2026:s-rt:aula-01",
      "competencyIds": [
        "competency:rtg-2026:s-rt:aula-01"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-s-rt-v1",
        "sourceIds": [
          "source:rtg-2026:s-rt:inca-radioterapia",
          "source:rtg-2026:s-rt:iaea-ssg46-2018"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:s-rt:aula-01:abertura",
          "role": "hook",
          "payload": {
            "title": "Paciente e equipe",
            "body": "Hoje você vai conseguir dizer quem faz o quê no setor e a quem levar o que o paciente conta.",
            "dialogue": {
              "setting": "Recepção do setor de radioterapia",
              "lines": [
                {
                  "speaker": "paciente",
                  "name": "Dona Marta",
                  "text": "É minha primeira sessão. Minha filha pode entrar comigo na sala?"
                },
                {
                  "speaker": "duda",
                  "text": "Profa. Lia, eu travei. Não sei o que posso responder e o que é da equipe."
                },
                {
                  "speaker": "lia",
                  "text": "Comece por aqui: quem faz o quê neste setor, e o que muda quando a pergunta vem da paciente?"
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:s-rt:aula-01:conceito",
          "role": "concept",
          "payload": {
            "title": "Cada função, uma parte do cuidado",
            "body": "Na radioterapia, o radio-oncologista consulta e define o tipo e o tempo do tratamento. A física médica calcula a dose e controla a qualidade dos aparelhos. Profissionais de radioterapia posicionam o paciente e operam o aparelho. A enfermagem orienta os cuidados. Com o feixe ligado, ninguém além do paciente fica na sala de tratamento, e a equipe o vê e fala com ele a partir do comando, por câmera e interfone. Você, estudante, não avalia nem minimiza o que o paciente conta. Sintoma relatado, dúvida sobre resultado ou vontade de faltar: escute, pare e leve à equipe.",
            "keyPoints": [
              "Definir, calcular e posicionar são funções diferentes.",
              "O paciente fica só na sala, visto e ouvido pelo comando.",
              "O relato do paciente vai para a equipe, com as palavras dele."
            ]
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-01:i1",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-01"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Recuperando a unidade M13: qual é o papel da radiação na radioterapia?"
            },
            "help": "Pense na diferença entre radiação para ver e radiação para tratar.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "Isso. Aqui a radiação ionizante é o tratamento: destrói células do tumor ou impede que se multipliquem.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Recuperando a unidade M13: qual é o papel da radiação na radioterapia?",
              "options": [
                {
                  "id": "option:rtg-2026:s-rt:aula-01:i1:a",
                  "label": "Formar a imagem que vai para o laudo",
                  "explanation": "Isso descreve a radiação no exame diagnóstico. Retome a diferença entre radiação para ver e radiação para tratar."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-01:i1:b",
                  "label": "Marcar a pele para guiar o alinhamento",
                  "explanation": "As marcas na pele são feitas com tinta ou tatuagem, sem feixe de tratamento. Confira de novo a finalidade do feixe."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-01:i1:c",
                  "label": "Agir sobre as células do próprio tumor",
                  "explanation": "Isso. Aqui a radiação ionizante é o tratamento: destrói células do tumor ou impede que se multipliquem."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-01:i1:d",
                  "label": "Medir quanto o tumor mudou de tamanho",
                  "explanation": "Medir mudança no tumor não é função do feixe de tratamento. Retome o que a radiação faz com as células."
                }
              ],
              "correctOptionId": "option:rtg-2026:s-rt:aula-01:i1:c"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-01:i2",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-01"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: Ligue cada função da equipe ao que ela faz neste setor."
            },
            "help": "Busque o verbo que descreve cada função antes de ligar os pares.",
            "type": "matching",
            "feedback": {
              "correct": "Definir, calcular, posicionar e orientar: saber isso diz a quem levar cada pergunta.",
              "incorrect": "Retome o conceito e procure o verbo de cada função. Atenção a quem calcula e a quem opera."
            },
            "payload": {
              "prompt": "Ligue cada função da equipe ao que ela faz neste setor.",
              "pairs": [
                {
                  "id": "pair:rtg-2026:s-rt:aula-01:i2:1",
                  "left": "Radio-oncologista",
                  "right": "Consulta e define o tipo e o tempo do tratamento"
                },
                {
                  "id": "pair:rtg-2026:s-rt:aula-01:i2:2",
                  "left": "Física médica",
                  "right": "Calcula a dose e controla a qualidade dos aparelhos"
                },
                {
                  "id": "pair:rtg-2026:s-rt:aula-01:i2:3",
                  "left": "Profissional de radioterapia",
                  "right": "Posiciona o paciente e opera o aparelho"
                },
                {
                  "id": "pair:rtg-2026:s-rt:aula-01:i2:4",
                  "left": "Enfermagem",
                  "right": "Orienta sobre cuidados, como os com a pele"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-01:i3",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-01"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Caso com decisão: O que você faz diante do pedido dela?"
            },
            "help": "Separe o que é regra do setor do que é acolher o medo, e pense em quem conduz a sessão.",
            "type": "case-decision",
            "feedback": {
              "correct": "Isso. A regra existe, e o medo dela merece atenção de quem conduz a sessão: o profissional de radioterapia explica como ela é vista e ouvida.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "context": "Na porta da sala, Dona Marta pergunta: 'Minha filha pode ficar aqui dentro comigo? Tenho medo de ficar sozinha.' O profissional de radioterapia está terminando de preparar a mesa, e você acompanha a cena como estudante.",
              "prompt": "O que você faz diante do pedido dela?",
              "options": [
                {
                  "id": "option:rtg-2026:s-rt:aula-01:i3:a",
                  "label": "Diz que a filha pode entrar até o feixe ser ligado",
                  "explanation": "Com o feixe ligado, só o paciente fica na sala, e quem entra antes é decisão do profissional de radioterapia. Retome a regra da sala de tratamento."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-01:i3:b",
                  "label": "Diz que só Marta fica e chama o profissional de radioterapia",
                  "explanation": "Isso. A regra existe, e o medo dela merece atenção de quem conduz a sessão: o profissional de radioterapia explica como ela é vista e ouvida."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-01:i3:c",
                  "label": "Diz que o medo passa e que é só deitar e ficar quieta",
                  "explanation": "Minimizar o medo deixa a paciente sem resposta. Confira de novo a quem levar o que ela contou."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-01:i3:d",
                  "label": "Leva a filha ao comando para acompanhar pelo monitor",
                  "explanation": "Levar alguém ao comando é decisão que não cabe ao estudante. Retome quem conduz a sessão e chame essa pessoa."
                }
              ],
              "correctOptionId": "option:rtg-2026:s-rt:aula-01:i3:b"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-01:i4",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-01"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": true,
            "accessibility": {
              "label": "Caso com decisão: Qual é a sua ação agora?"
            },
            "help": "Pergunte a si mesmo quem precisa dessa informação e em que momento.",
            "type": "case-decision",
            "feedback": {
              "correct": "Isso. Você não julga o sintoma: para, leva o relato como foi dito, e a equipe decide o que fazer.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "context": "Seu Jorge já está na mesa. Enquanto o profissional de radioterapia confere a ficha, ele cochicha para você: 'Desde ontem estou com uma tontura diferente, mas não conta para ninguém, senão param o tratamento.'",
              "prompt": "Qual é a sua ação agora?",
              "options": [
                {
                  "id": "option:rtg-2026:s-rt:aula-01:i4:a",
                  "label": "Guarda o segredo, porque ele pediu e a sessão é curta",
                  "explanation": "Guardar o relato deixa a equipe sem uma informação sobre o paciente. Retome: sintoma relatado vai para a equipe."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-01:i4:b",
                  "label": "Diz que tontura é comum e tenta tranquilizá-lo",
                  "explanation": "Isso é avaliar um sintoma, o que não cabe ao estudante. Retome a ação certa diante de um relato."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-01:i4:c",
                  "label": "Anota e combina de contar à equipe no fim do turno",
                  "explanation": "Deixar para o fim do turno leva a informação para depois da aplicação. Confira de novo quando a equipe precisa saber."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-01:i4:d",
                  "label": "Repete já ao profissional de radioterapia as palavras dele",
                  "explanation": "Isso. Você não julga o sintoma: para, leva o relato como foi dito, e a equipe decide o que fazer."
                }
              ],
              "correctOptionId": "option:rtg-2026:s-rt:aula-01:i4:d"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-01:i5",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-01"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: No corredor, outra paciente pergunta a você: 'Depois de tudo isso, eu vou ficar curada, não vou?' Qual resposta respeita o seu papel?"
            },
            "help": "Separe o que é escutar do que é prometer.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "Isso. Você escuta sem prometer, e a conversa sobre resultado fica com quem acompanha o tratamento dela.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "No corredor, outra paciente pergunta a você: 'Depois de tudo isso, eu vou ficar curada, não vou?' Qual resposta respeita o seu papel?",
              "options": [
                {
                  "id": "option:rtg-2026:s-rt:aula-01:i5:a",
                  "label": "Acolhe e leva a pergunta ao radio-oncologista",
                  "explanation": "Isso. Você escuta sem prometer, e a conversa sobre resultado fica com quem acompanha o tratamento dela."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-01:i5:b",
                  "label": "Garante que sim, para dar ânimo à paciente",
                  "explanation": "Uma promessa sobre resultado não cabe ao estudante e pode não se cumprir. Retome a quem levar essa pergunta."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-01:i5:c",
                  "label": "Explica o que costuma acontecer em casos assim",
                  "explanation": "Falar de resultado esperado já é prognóstico, e isso não é seu papel. Confira de novo o que fazer com a pergunta."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-01:i5:d",
                  "label": "Diz que não pode falar e segue pelo corredor",
                  "explanation": "Seguir andando deixa a paciente sem acolhimento. Retome: escutar e levar a pergunta à equipe."
                }
              ],
              "correctOptionId": "option:rtg-2026:s-rt:aula-01:i5:a"
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:s-rt:aula-01:fecho",
          "role": "closing",
          "payload": {
            "title": "Você já sabe a quem levar",
            "body": "Agora você consegue dizer o que cada função faz e levar à equipe o que o paciente conta, sem avaliar, minimizar ou prometer.",
            "tone": "positive",
            "dialogue": {
              "lines": [
                {
                  "speaker": "lia",
                  "text": "Escutar bem também é trabalho. O que você ouviu só ajuda quando chega a quem pode agir."
                }
              ]
            }
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:s-rt:aula-02",
      "competencyIds": [
        "competency:rtg-2026:s-rt:aula-02"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-s-rt-v1",
        "sourceIds": [
          "source:rtg-2026:s-rt:inca-radioterapia",
          "source:rtg-2026:s-rt:radiologyinfo-linac",
          "source:rtg-2026:s-rt:boustani-2019-radiobiologia",
          "source:rtg-2026:s-rt:iaea-ssg46-2018"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:s-rt:aula-02:abertura",
          "role": "hook",
          "payload": {
            "title": "Física, radiobiologia e proteção",
            "body": "Hoje você vai conseguir ordenar a produção do feixe, nomear os cinco Rs e reconhecer as barreiras da sala.",
            "dialogue": {
              "setting": "Corredor em frente à sala do acelerador",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "Essa parede é bem grossa. Por quê?"
                },
                {
                  "speaker": "caio",
                  "text": "Aqui o feixe é de alta energia. E a porta faz parte da segurança, ela não é só uma porta."
                },
                {
                  "speaker": "pixel",
                  "text": "Vamos seguir o caminho: de onde sai esse feixe, o que ele faz na célula e o que protege quem está do lado de fora?"
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:s-rt:aula-02:conceito",
          "role": "concept",
          "payload": {
            "title": "Do guia de onda à porta da sala",
            "body": "No acelerador linear, micro-ondas aceleram elétrons num guia de onda. Ao atingir um alvo de metal pesado, eles geram raios X de alta energia, e o feixe sai conformado. A radiação lesa o DNA, inclusive por radicais reativos formados a partir da água. Os cinco Rs nomeiam fatores biológicos da resposta ao tratamento fracionado. A proteção soma barreiras: paredes de chumbo e concreto, comando fora da sala, intertravamento na porta e botões de emergência. Acionado um dispositivo, a irradiação para na hora e só recomeça pelo painel. Com fonte selada, ela se recolhe ao cabeçote, inclusive em falta de energia.",
            "keyPoints": [
              "Reparo: consertar a lesão. Redistribuição: passar a uma fase mais sensível do ciclo.",
              "Repopulação: proliferar entre frações. Reoxigenação: mais oxigênio, mais sensibilidade. Radiossensibilidade: a resposta varia.",
              "Porta aberta ou botão acionado: a irradiação para."
            ]
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-02:i1",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-02"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Recuperando a unidade M13: na radioterapia externa, onde está a fonte da radiação?"
            },
            "help": "Pense no nome da modalidade: externa em relação a quem?",
            "type": "multiple-choice",
            "feedback": {
              "correct": "Isso. Na radioterapia externa o aparelho fica afastado, e hoje você vê como ele produz o feixe.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Recuperando a unidade M13: na radioterapia externa, onde está a fonte da radiação?",
              "options": [
                {
                  "id": "option:rtg-2026:s-rt:aula-02:i1:a",
                  "label": "No paciente, que recebeu um radiofármaco",
                  "explanation": "Essa é a lógica da medicina nuclear. Retome como o aparelho e o paciente ficam na radioterapia externa."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-02:i1:b",
                  "label": "No aparelho, afastado do paciente",
                  "explanation": "Isso. Na radioterapia externa o aparelho fica afastado, e hoje você vê como ele produz o feixe."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-02:i1:c",
                  "label": "Nas marcas feitas na pele do paciente",
                  "explanation": "As marcas só orientam o alinhamento e não emitem radiação. Confira de novo de onde sai o feixe."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-02:i1:d",
                  "label": "Nos aplicadores em contato com o tumor",
                  "explanation": "Aplicadores em contato com a região são da braquiterapia. Retome como é a modalidade externa."
                }
              ],
              "correctOptionId": "option:rtg-2026:s-rt:aula-02:i1:b"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-02:i2",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-02"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Ordenação: Ordene a produção do feixe de raios X no acelerador linear, na ordem ensinada nesta aula."
            },
            "help": "Ache o momento em que o elétron deixa de ser o protagonista.",
            "type": "ordering",
            "feedback": {
              "correct": "Essa é a cadeia: a energia acelera os elétrons, o alvo gera os raios X e o feixe sai conformado.",
              "incorrect": "Confira de novo: os raios X só existem depois que os elétrons batem no alvo, e dar forma ao feixe vem por último."
            },
            "payload": {
              "prompt": "Ordene a produção do feixe de raios X no acelerador linear, na ordem ensinada nesta aula.",
              "items": [
                {
                  "id": "item:rtg-2026:s-rt:aula-02:i2:4",
                  "label": "Formação de raios X de alta energia"
                },
                {
                  "id": "item:rtg-2026:s-rt:aula-02:i2:1",
                  "label": "Micro-ondas no guia de onda"
                },
                {
                  "id": "item:rtg-2026:s-rt:aula-02:i2:2",
                  "label": "Elétrons acelerados"
                },
                {
                  "id": "item:rtg-2026:s-rt:aula-02:i2:3",
                  "label": "Elétrons atingem o alvo de metal pesado"
                },
                {
                  "id": "item:rtg-2026:s-rt:aula-02:i2:5",
                  "label": "Feixe conformado ao sair do aparelho"
                }
              ],
              "correctOrder": [
                "item:rtg-2026:s-rt:aula-02:i2:1",
                "item:rtg-2026:s-rt:aula-02:i2:2",
                "item:rtg-2026:s-rt:aula-02:i2:3",
                "item:rtg-2026:s-rt:aula-02:i2:4",
                "item:rtg-2026:s-rt:aula-02:i2:5"
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-02:i3",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-02"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: Ligue cada um destes Rs da radiobiologia ao que ele nomeia."
            },
            "help": "Olhe a raiz de cada palavra: ela já aponta o fenômeno.",
            "type": "matching",
            "feedback": {
              "correct": "Esse é o vocabulário. Ele nomeia fatores biológicos, sem indicar dose para ninguém.",
              "incorrect": "Retome os pontos-chave: cada R diz, no próprio nome, de que trata. Comece pelo que você tem certeza."
            },
            "payload": {
              "prompt": "Ligue cada um destes Rs da radiobiologia ao que ele nomeia.",
              "pairs": [
                {
                  "id": "pair:rtg-2026:s-rt:aula-02:i3:1",
                  "left": "Reparo",
                  "right": "Capacidade de consertar a lesão no DNA"
                },
                {
                  "id": "pair:rtg-2026:s-rt:aula-02:i3:2",
                  "left": "Redistribuição",
                  "right": "Células passam a uma fase mais sensível do ciclo"
                },
                {
                  "id": "pair:rtg-2026:s-rt:aula-02:i3:3",
                  "left": "Repopulação",
                  "right": "Proliferação celular entre as frações"
                },
                {
                  "id": "pair:rtg-2026:s-rt:aula-02:i3:4",
                  "left": "Reoxigenação",
                  "right": "Mais sensibilidade em tecido bem oxigenado"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-02:i4",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-02"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": true,
            "accessibility": {
              "label": "Caso com decisão: O que você responde a ela?"
            },
            "help": "Pense em para que serve o intertravamento e em quem conduz a sessão.",
            "type": "case-decision",
            "feedback": {
              "correct": "Isso. Quem conduz a sessão decide quando a porta abre. O caderno espera, e a interrupção não vira atalho.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "context": "Duda esqueceu o caderno na sala de tratamento. O profissional de radioterapia já fechou a porta, e a aplicação está para começar. Ela pergunta: 'Dá para abrir rapidinho? Se abrir, a máquina para sozinha mesmo.'",
              "prompt": "O que você responde a ela?",
              "options": [
                {
                  "id": "option:rtg-2026:s-rt:aula-02:i4:a",
                  "label": "Abra, porque o intertravamento cuida de tudo",
                  "explanation": "O intertravamento interrompe a irradiação numa porta aberta, mas não é passagem de rotina. Retome de quem é o controle da sala."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-02:i4:b",
                  "label": "Entre logo, antes de o profissional de radioterapia perceber",
                  "explanation": "Entrar sem o profissional de radioterapia saber é justamente o que tira a segurança. Confira de novo a quem contar sobre o caderno."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-02:i4:c",
                  "label": "Deixe fechada e avise o profissional de radioterapia do caderno",
                  "explanation": "Isso. Quem conduz a sessão decide quando a porta abre. O caderno espera, e a interrupção não vira atalho."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-02:i4:d",
                  "label": "Espere o feixe ligar e então abra a porta",
                  "explanation": "Abrir durante o feixe interrompe a irradiação do paciente, e o reinício só ocorre pelo painel. Retome o papel da porta."
                }
              ],
              "correctOptionId": "option:rtg-2026:s-rt:aula-02:i4:c"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-02:i5",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-02"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Numa visita, você vê uma sala de teleterapia com fonte selada. O prédio fica sem energia durante uma aplicação. O que deve acontecer com a fonte?"
            },
            "help": "Pense no que a blindagem do aparelho faz quando não há feixe.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "Isso. Sem energia, a fonte volta sozinha ao cabeçote blindado e só sai por reativação no painel, como a irradiação também é interrompida na porta aberta e no botão de emergência.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Numa visita, você vê uma sala de teleterapia com fonte selada. O prédio fica sem energia durante uma aplicação. O que deve acontecer com a fonte?",
              "options": [
                {
                  "id": "option:rtg-2026:s-rt:aula-02:i5:a",
                  "label": "Permanecer exposta até a fração terminar",
                  "explanation": "A fonte não pode ficar exposta numa falta de energia. Retome o que o cabeçote blindado faz."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-02:i5:b",
                  "label": "Ser retirada da sala pela equipe de plantão",
                  "explanation": "Ninguém leva a fonte embora nessa hora. Confira de novo para onde ela vai sozinha."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-02:i5:c",
                  "label": "Ser coberta por um anteparo móvel na sala",
                  "explanation": "A proteção prevista não é um anteparo móvel. Retome onde a fonte fica blindada."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-02:i5:d",
                  "label": "Ser recolhida por completo ao cabeçote",
                  "explanation": "Isso. Sem energia, a fonte volta sozinha ao cabeçote blindado e só sai por reativação no painel, como a irradiação também é interrompida na porta aberta e no botão de emergência."
                }
              ],
              "correctOptionId": "option:rtg-2026:s-rt:aula-02:i5:d"
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:s-rt:aula-02:fecho",
          "role": "closing",
          "payload": {
            "title": "Feixe, célula e barreiras",
            "body": "Agora você consegue ordenar a produção do feixe, nomear os cinco Rs como vocabulário e dizer o que acontece quando um dispositivo de segurança é acionado.",
            "tone": "positive",
            "dialogue": {
              "lines": [
                {
                  "speaker": "caio",
                  "text": "A porta para o feixe, sim. Mas o que mantém a sala segura é quem respeita a porta."
                }
              ]
            }
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:s-rt:aula-03",
      "competencyIds": [
        "competency:rtg-2026:s-rt:aula-03"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-s-rt-v1",
        "sourceIds": [
          "source:rtg-2026:s-rt:radiologyinfo-linac",
          "source:rtg-2026:s-rt:inca-radioterapia",
          "source:rtg-2026:s-rt:radiologyinfo-brachy"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:s-rt:aula-03:abertura",
          "role": "hook",
          "payload": {
            "title": "Equipamentos e modalidades",
            "body": "Hoje você vai conseguir nomear as partes do acelerador e distinguir teleterapia de braquiterapia.",
            "dialogue": {
              "setting": "Visita guiada às salas de tratamento",
              "lines": [
                {
                  "speaker": "caio",
                  "text": "Nesta sala tem um braço enorme que gira. Na outra, uma caixa ligada a cateteres. Os dois são radioterapia."
                },
                {
                  "speaker": "duda",
                  "text": "E como eu digo para alguém qual é qual sem me enrolar?"
                },
                {
                  "speaker": "pixel",
                  "text": "Boa. Onde a fonte fica em relação ao paciente em cada sala?"
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:s-rt:aula-03:conceito",
          "role": "concept",
          "payload": {
            "title": "Longe do paciente ou junto do tumor",
            "body": "Na teleterapia, o aparelho fica afastado do paciente. No acelerador linear, o gantry gira em torno dele, o colimador multilâminas, no cabeçote, dá forma ao feixe, e a mesa se move, com lasers ajudando no alinhamento. Há também teleterapia com fonte selada em cabeçote blindado. Na braquiterapia, a fonte fica dentro ou junto do tumor. Em alta taxa de dose, um aparelho de pós-carregamento remoto guarda a fonte de irídio-192 e a envia a cateteres já colocados; o paciente fica só na sala, visto e ouvido pela equipe. Ao fim de um implante temporário, a fonte sai, e o paciente não transmite radiação.",
            "keyPoints": [
              "Gantry gira, multilâminas dão forma, mesa e lasers alinham.",
              "Teleterapia: a distância. Braquiterapia: dentro ou junto do tumor.",
              "O cartão traz aparelho, dia e hora. Se a agenda disser outra coisa, chame a equipe."
            ]
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-03:i1",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-03"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Da aula anterior: o que gera os raios X dentro do acelerador linear?"
            },
            "help": "Volte ao momento em que o elétron encontra algo pesado.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "Isso. Elétrons acelerados atingem um alvo de metal pesado, e daí saem os raios X de alta energia.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Da aula anterior: o que gera os raios X dentro do acelerador linear?",
              "options": [
                {
                  "id": "option:rtg-2026:s-rt:aula-03:i1:a",
                  "label": "A rotação do gantry em volta do paciente",
                  "explanation": "A rotação muda de onde o feixe vem, sem gerar os raios X. Retome a cadeia da aula anterior."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-03:i1:b",
                  "label": "O colimador, quando as lâminas se abrem",
                  "explanation": "O colimador dá forma a um feixe que já existe. Confira de novo onde os raios X nascem."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-03:i1:c",
                  "label": "Os lasers de alinhamento da sala",
                  "explanation": "Os lasers só ajudam a alinhar o paciente. Retome o que acontece no guia de onda."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-03:i1:d",
                  "label": "Elétrons acelerados atingindo um alvo",
                  "explanation": "Isso. Elétrons acelerados atingem um alvo de metal pesado, e daí saem os raios X de alta energia."
                }
              ],
              "correctOptionId": "option:rtg-2026:s-rt:aula-03:i1:d"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-03:i2",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-03"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: Ligue cada parte da sala do acelerador ao que ela faz."
            },
            "help": "Separe o que age sobre o feixe do que age sobre a posição do paciente.",
            "type": "matching",
            "feedback": {
              "correct": "Cada parte tem um verbo: girar, dar forma, deslocar e alinhar.",
              "incorrect": "Retome o conceito: duas partes mexem com o feixe, e duas com a posição do paciente."
            },
            "payload": {
              "prompt": "Ligue cada parte da sala do acelerador ao que ela faz.",
              "pairs": [
                {
                  "id": "pair:rtg-2026:s-rt:aula-03:i2:1",
                  "left": "Gantry",
                  "right": "Gira em volta do paciente, mudando a direção do feixe"
                },
                {
                  "id": "pair:rtg-2026:s-rt:aula-03:i2:2",
                  "left": "Colimador multilâminas",
                  "right": "Dá ao feixe a forma prevista"
                },
                {
                  "id": "pair:rtg-2026:s-rt:aula-03:i2:3",
                  "left": "Mesa de tratamento",
                  "right": "Desloca-se para cima, para baixo e para os lados"
                },
                {
                  "id": "pair:rtg-2026:s-rt:aula-03:i2:4",
                  "left": "Lasers",
                  "right": "Ajudam a conferir o alinhamento do paciente"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-03:i3",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-03"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Uma colega diz: 'Depois da braquiterapia com implante temporário, a paciente continua emitindo radiação em casa.' O que a aula sustenta?"
            },
            "help": "Pense no que a palavra temporário diz sobre a fonte.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "Isso. Ao fim do implante temporário, a fonte é retirada, e a paciente não transmite radiação a outras pessoas.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Uma colega diz: 'Depois da braquiterapia com implante temporário, a paciente continua emitindo radiação em casa.' O que a aula sustenta?",
              "options": [
                {
                  "id": "option:rtg-2026:s-rt:aula-03:i3:a",
                  "label": "Ela precisa ficar isolada por meses em casa",
                  "explanation": "Não há isolamento depois do implante temporário, porque a fonte já saiu. Retome o que acontece no fim."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-03:i3:b",
                  "label": "A fonte sai, e ela não transmite radiação",
                  "explanation": "Isso. Ao fim do implante temporário, a fonte é retirada, e a paciente não transmite radiação a outras pessoas."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-03:i3:c",
                  "label": "Só a equipe pode ter contato com ela depois",
                  "explanation": "Essa restrição não existe depois que a fonte é retirada. Confira de novo o fim da aplicação."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-03:i3:d",
                  "label": "A fonte fica com ela até perder a atividade",
                  "explanation": "A palavra temporário já diz outra coisa: a fonte não fica. Retome o conceito."
                }
              ],
              "correctOptionId": "option:rtg-2026:s-rt:aula-03:i3:b"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-03:i4",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-03"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": true,
            "accessibility": {
              "label": "Caso com decisão: O que você faz diante dessa diferença entre cartão e agenda?"
            },
            "help": "Pergunte a si mesmo se você tem como saber qual dos dois está certo.",
            "type": "case-decision",
            "feedback": {
              "correct": "Isso. Os dois registros não concordam, e não é você quem escolhe entre eles: pare e leve à equipe.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "context": "Seu Jorge mostra o cartão do tratamento, que indica o aparelho 2. A agenda de hoje o coloca no aparelho 1, e ele já está se levantando para ir à sala. O cartão informa local, aparelho, médico, dia e hora de cada paciente.",
              "prompt": "O que você faz diante dessa diferença entre cartão e agenda?",
              "options": [
                {
                  "id": "option:rtg-2026:s-rt:aula-03:i4:a",
                  "label": "Pede que espere e informa a diferença ao profissional de radioterapia",
                  "explanation": "Isso. Os dois registros não concordam, e não é você quem escolhe entre eles: pare e leve à equipe."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-03:i4:b",
                  "label": "Leva ao aparelho 1, porque a agenda é a mais recente",
                  "explanation": "Você não sabe qual é a mais recente, e escolher um dos dados não cabe a você. Retome o que fazer numa divergência."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-03:i4:c",
                  "label": "Leva ao aparelho 2, porque é o paciente que guarda o cartão",
                  "explanation": "Ficar com o paciente não torna o cartão a referência certa. Confira de novo quem resolve a diferença."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-03:i4:d",
                  "label": "Reescreve o cartão para ficar igual à agenda do dia",
                  "explanation": "Alterar o cartão esconde a divergência da equipe. Retome: você mostra os dois dados, sem mexer em nenhum."
                }
              ],
              "correctOptionId": "option:rtg-2026:s-rt:aula-03:i4:a"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-03:i5",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-03"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Caso com decisão: Que equipamento é esse, pelo que você aprendeu?"
            },
            "help": "Os cateteres dizem onde a fonte vai ficar em relação ao tumor.",
            "type": "case-decision",
            "feedback": {
              "correct": "Isso. Esse aparelho guarda a fonte e a envia a cateteres já colocados no paciente.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "context": "Numa visita a outro serviço, você entra numa sala sem gantry. Há um aparelho ligado por tubos a cateteres, e a colega do serviço conta que ele guarda uma fonte de irídio-192.",
              "prompt": "Que equipamento é esse, pelo que você aprendeu?",
              "options": [
                {
                  "id": "option:rtg-2026:s-rt:aula-03:i5:a",
                  "label": "Um acelerador linear de baixa energia",
                  "explanation": "O acelerador produz o feixe com elétrons e não guarda fonte de irídio. Retome o que há em cada modalidade."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-03:i5:b",
                  "label": "Um simulador de tomografia da radioterapia",
                  "explanation": "O tomógrafo de simulação adquire imagens e não envia fonte a cateteres. Confira de novo a função do aparelho."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-03:i5:c",
                  "label": "Um pós-carregador remoto de braquiterapia",
                  "explanation": "Isso. Esse aparelho guarda a fonte e a envia a cateteres já colocados no paciente."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-03:i5:d",
                  "label": "Um cabeçote blindado de teleterapia",
                  "explanation": "O cabeçote de teleterapia fica afastado do paciente, sem cateteres. Retome o conceito."
                }
              ],
              "correctOptionId": "option:rtg-2026:s-rt:aula-03:i5:c"
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:s-rt:aula-03:fecho",
          "role": "closing",
          "payload": {
            "title": "Duas salas, uma pergunta",
            "body": "Agora você consegue nomear as partes do acelerador, dizer onde a fonte fica em cada modalidade e reconhecer que cartão e agenda diferentes são assunto da equipe.",
            "tone": "positive",
            "dialogue": {
              "lines": [
                {
                  "speaker": "pixel",
                  "text": "Na dúvida sobre a sala, volte à pergunta: onde está a fonte em relação ao paciente?"
                }
              ]
            }
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:s-rt:aula-04",
      "competencyIds": [
        "competency:rtg-2026:s-rt:aula-04"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-s-rt-v1",
        "sourceIds": [
          "source:rtg-2026:s-rt:radiologyinfo-ebt",
          "source:rtg-2026:s-rt:radiologyinfo-imrt",
          "source:rtg-2026:s-rt:iaea-ssg46-2018",
          "source:rtg-2026:s-rt:inca-radioterapia"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:s-rt:aula-04:abertura",
          "role": "hook",
          "payload": {
            "title": "Posição e imobilização",
            "body": "Hoje você vai conseguir dizer como a posição se repete e o que fazer quando algo não bate na mesa.",
            "dialogue": {
              "setting": "Sala de tratamento, antes da entrada do paciente",
              "lines": [
                {
                  "speaker": "caio",
                  "text": "Aqui a meta é ficar igual todos os dias. Igual de verdade, não mais ou menos parecido."
                },
                {
                  "speaker": "paciente",
                  "name": "Seu Jorge",
                  "text": "Essa máscara é apertada mesmo? Parece que encaixa em cada pedacinho do rosto."
                },
                {
                  "speaker": "duda",
                  "text": "E se um dia não encaixar? Eu ajusto, ou como é?"
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:s-rt:aula-04:conceito",
          "role": "concept",
          "payload": {
            "title": "Repetir a mesma posição",
            "body": "A radioterapia repete a mesma posição a cada aplicação. Na simulação, a equipe a registra: máscara ou molde limitam o movimento, pequenas tatuagens ou tinta marcam a pele e fotos ficam de referência. A tatuagem é permanente. A tinta desbota, e o paciente a preserva até o fim do tratamento. No dia, na ordem desta aula, o profissional de radioterapia confere quem é o paciente, coloca os mesmos imobilizadores, alinha marcas e lasers e confirma que ele consegue ficar imóvel. Marca apagada, máscara que não encaixa, acessório diferente da ficha ou posição que o paciente não sustenta: você não adapta nem refaz. Pare e leve à equipe.",
            "keyPoints": [
              "Imobilizadores, marcas, lasers e fotos servem à repetição.",
              "Tatuagem é permanente; tinta desbota e precisa ser preservada.",
              "O que não bate na mesa vai para a equipe, sem ajuste seu."
            ]
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-04:i1",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-04"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Recuperando a unidade M13: para que servem a máscara ou o molde durante a aplicação?"
            },
            "help": "Pense no que muda se o paciente sai do lugar.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "Isso. Hoje você vê como esses recursos entram na repetição da posição, dia após dia.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Recuperando a unidade M13: para que servem a máscara ou o molde durante a aplicação?",
              "options": [
                {
                  "id": "option:rtg-2026:s-rt:aula-04:i1:a",
                  "label": "Limitar o movimento do paciente",
                  "explanation": "Isso. Hoje você vê como esses recursos entram na repetição da posição, dia após dia."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-04:i1:b",
                  "label": "Blindar o rosto contra o feixe",
                  "explanation": "Eles não são blindagem. Retome o que acontece se o paciente se mexe."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-04:i1:c",
                  "label": "Adquirir a imagem de referência",
                  "explanation": "A imagem vem do tomógrafo ou do aparelho, não da máscara. Confira de novo a função dela."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-04:i1:d",
                  "label": "Mostrar ao físico a dose do dia",
                  "explanation": "A máscara não mede nem mostra dose. Retome para que ela existe."
                }
              ],
              "correctOptionId": "option:rtg-2026:s-rt:aula-04:i1:a"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-04:i2",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-04"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Ordenação: Ordene o que você observa o profissional de radioterapia fazer na mesa, na ordem ensinada nesta aula."
            },
            "help": "Pergunte o que não faria sentido alinhar sem ter feito antes.",
            "type": "ordering",
            "feedback": {
              "correct": "Quem é, com o quê, onde e se ele sustenta: essa é a sequência ensinada.",
              "incorrect": "Retome o conceito: primeiro vem a pessoa, depois os recursos, depois o alinhamento e, por fim, a confirmação com o paciente."
            },
            "payload": {
              "prompt": "Ordene o que você observa o profissional de radioterapia fazer na mesa, na ordem ensinada nesta aula.",
              "items": [
                {
                  "id": "item:rtg-2026:s-rt:aula-04:i2:2",
                  "label": "Colocar os mesmos imobilizadores da simulação"
                },
                {
                  "id": "item:rtg-2026:s-rt:aula-04:i2:4",
                  "label": "Confirmar que o paciente consegue ficar imóvel"
                },
                {
                  "id": "item:rtg-2026:s-rt:aula-04:i2:1",
                  "label": "Conferir quem é o paciente"
                },
                {
                  "id": "item:rtg-2026:s-rt:aula-04:i2:3",
                  "label": "Alinhar as marcas da pele com os lasers"
                }
              ],
              "correctOrder": [
                "item:rtg-2026:s-rt:aula-04:i2:1",
                "item:rtg-2026:s-rt:aula-04:i2:2",
                "item:rtg-2026:s-rt:aula-04:i2:3",
                "item:rtg-2026:s-rt:aula-04:i2:4"
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-04:i3",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-04"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: Ligue cada recurso ao que a aula diz sobre ele."
            },
            "help": "Comece pelas duas marcas: qual dura para sempre?",
            "type": "matching",
            "feedback": {
              "correct": "Cada recurso sustenta a repetição de um jeito próprio, e todos foram registrados na simulação.",
              "incorrect": "Retome o conceito: duas marcas na pele têm durações diferentes, e os outros dois recursos seguram ou registram a posição."
            },
            "payload": {
              "prompt": "Ligue cada recurso ao que a aula diz sobre ele.",
              "pairs": [
                {
                  "id": "pair:rtg-2026:s-rt:aula-04:i3:1",
                  "left": "Máscara ou molde",
                  "right": "Limita o movimento do corpo"
                },
                {
                  "id": "pair:rtg-2026:s-rt:aula-04:i3:2",
                  "left": "Tatuagem pequena",
                  "right": "Marca permanente na pele"
                },
                {
                  "id": "pair:rtg-2026:s-rt:aula-04:i3:3",
                  "left": "Marca de tinta",
                  "right": "Desbota e deve ser preservada até o fim"
                },
                {
                  "id": "pair:rtg-2026:s-rt:aula-04:i3:4",
                  "left": "Foto da posição",
                  "right": "Fica como referência para a equipe"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-04:i4",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-04"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": true,
            "accessibility": {
              "label": "Caso com decisão: O que você faz diante da sugestão de Duda?"
            },
            "help": "Pergunte quem pode dizer onde a marca deve estar, com que registro.",
            "type": "case-decision",
            "feedback": {
              "correct": "Isso. A marca fica como está, e o profissional de radioterapia sabe antes de seguir. A decisão sobre refazer é da equipe.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "context": "Na mesa, a marca de tinta no tórax de Dona Marta está quase apagada. Duda cochicha: 'Eu lembro onde era. Dá para reforçar com a caneta antes de o profissional de radioterapia voltar.'",
              "prompt": "O que você faz diante da sugestão de Duda?",
              "options": [
                {
                  "id": "option:rtg-2026:s-rt:aula-04:i4:a",
                  "label": "Reforça a marca com cuidado, seguindo o traço",
                  "explanation": "Refazer marca muda a referência sem a equipe saber. Retome: você não refaz, leva à equipe."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-04:i4:b",
                  "label": "Pede que Duda reforce, já que ela se lembra",
                  "explanation": "Passar a tarefa a outra estudante mantém o mesmo problema. Confira de novo quem resolve isso."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-04:i4:c",
                  "label": "Sem mexer, diz ao profissional de radioterapia o que viu",
                  "explanation": "Isso. A marca fica como está, e o profissional de radioterapia sabe antes de seguir. A decisão sobre refazer é da equipe."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-04:i4:d",
                  "label": "Deixa como está e não comenta, para não atrasar",
                  "explanation": "Calar deixa a equipe sem saber de uma diferença na referência. Retome o que fazer com o que você viu."
                }
              ],
              "correctOptionId": "option:rtg-2026:s-rt:aula-04:i4:c"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-04:i5",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-04"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Caso com decisão: Qual é a sua ação diante do que falta na sala?"
            },
            "help": "Compare o que está registrado com o que está na sala e pense em quem resolve.",
            "type": "case-decision",
            "feedback": {
              "correct": "Isso. Ficha e sala não concordam, e quem resolve é a equipe. Você descreve a diferença e aguarda.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "context": "A ficha de Seu Jorge registra um apoio sob os joelhos, e esse apoio não está na sala. Ele diz, já deitado: 'Sem problema, ontem também não usaram, eu acho.'",
              "prompt": "Qual é a sua ação diante do que falta na sala?",
              "options": [
                {
                  "id": "option:rtg-2026:s-rt:aula-04:i5:a",
                  "label": "Pega um apoio parecido em outra sala",
                  "explanation": "Um substituto parecido é um ajuste seu sobre o que foi registrado. Retome o que fazer quando algo não bate."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-04:i5:b",
                  "label": "Aceita o que ele disse sobre ontem",
                  "explanation": "O paciente não pode ser a referência para esse dado, e ele mesmo diz 'eu acho'. Confira de novo quem resolve."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-04:i5:c",
                  "label": "Risca o apoio da ficha para que ela corresponda à montagem",
                  "explanation": "Alterar a ficha apaga a divergência, e o registro não é seu para corrigir. Retome a ação certa."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-04:i5:d",
                  "label": "Avisa o profissional de radioterapia da falta do apoio",
                  "explanation": "Isso. Ficha e sala não concordam, e quem resolve é a equipe. Você descreve a diferença e aguarda."
                }
              ],
              "correctOptionId": "option:rtg-2026:s-rt:aula-04:i5:d"
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:s-rt:aula-04:fecho",
          "role": "closing",
          "payload": {
            "title": "Igual todos os dias",
            "body": "Agora você consegue dizer o que cada recurso faz para repetir a posição e levar à equipe qualquer diferença de marca, acessório ou posição, sem adaptar nada.",
            "tone": "positive",
            "dialogue": {
              "lines": [
                {
                  "speaker": "caio",
                  "text": "Ser bom de sala aqui é perceber o que não está igual e falar antes do feixe."
                }
              ]
            }
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:s-rt:aula-05",
      "competencyIds": [
        "competency:rtg-2026:s-rt:aula-05"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-s-rt-v1",
        "sourceIds": [
          "source:rtg-2026:s-rt:radiologyinfo-ebt",
          "source:rtg-2026:s-rt:radiologyinfo-igrt",
          "source:rtg-2026:s-rt:radiologyinfo-intro-onco"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:s-rt:aula-05:abertura",
          "role": "hook",
          "payload": {
            "title": "Simulação, localização e verificação",
            "body": "Hoje você vai conseguir ordenar a conferência do dia e dizer quem compara as imagens.",
            "dialogue": {
              "setting": "Sala de comando do acelerador",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "Olha: duas imagens em cima uma da outra na tela. Parecem bem iguais. Dá para ligar, né?"
                },
                {
                  "speaker": "caio",
                  "text": "Calma lá. Olhar é ótimo, mas quem responde por essa comparação não é quem está no estágio."
                },
                {
                  "speaker": "lia",
                  "text": "Então me digam: de onde vem cada imagem, e quem olha para elas?"
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:s-rt:aula-05:conceito",
          "role": "concept",
          "payload": {
            "title": "Da referência à imagem do dia",
            "body": "A tomografia de simulação, na posição de tratamento, guia o planejamento e serve de referência. Sementes marcadoras facilitam a localização do alvo. No dia, os profissionais de radioterapia reposicionam o paciente com os mesmos recursos e adquirem a imagem. A equipe compara com a referência (um guia dos EUA cita médico e profissionais de radioterapia; o serviço define os responsáveis). Se preciso, reposicionam e repetem. O profissional de radioterapia sai e liga o feixe pelo comando. Tumores de pulmão, fígado, pâncreas e próstata, por exemplo, podem se mover. Às vezes, o paciente prende a respiração na aquisição. Você observa e relata, sem aprovar imagens nem mover a mesa.",
            "keyPoints": [
              "Simulação cria a referência. A imagem do dia confere a posição.",
              "A equipe compara, como o serviço define. O estudante observa e relata.",
              "Viu diferença? Diga o que viu, sem concluir."
            ]
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-05:i1",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-05"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Da aula anterior: para que ficam as fotos tiradas na simulação?"
            },
            "help": "Pense no que a equipe precisa repetir em toda aplicação.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "Isso. Hoje você vê a outra referência da simulação: a tomografia.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Da aula anterior: para que ficam as fotos tiradas na simulação?",
              "options": [
                {
                  "id": "option:rtg-2026:s-rt:aula-05:i1:a",
                  "label": "Para acompanhar o tamanho do tumor",
                  "explanation": "Uma foto externa não acompanha o tumor. Retome o que ela registra."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-05:i1:b",
                  "label": "Para a identificação do paciente no laudo final",
                  "explanation": "Não há laudo aqui. Confira de novo a função dessas fotos."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-05:i1:c",
                  "label": "Para servir de referência da posição",
                  "explanation": "Isso. Hoje você vê a outra referência da simulação: a tomografia."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-05:i1:d",
                  "label": "Para o paciente levar para casa",
                  "explanation": "Elas não são lembrança do paciente. Retome para que a equipe as usa."
                }
              ],
              "correctOptionId": "option:rtg-2026:s-rt:aula-05:i1:c"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-05:i2",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-05"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Ordenação: Ordene a conferência no dia da aplicação, na ordem ensinada nesta aula."
            },
            "help": "Ache o que depende de todos os outros passos e o que não depende de nenhum.",
            "type": "ordering",
            "feedback": {
              "correct": "Essa é a sequência da aula. O feixe vem depois de todas as conferências, com o profissional de radioterapia fora da sala.",
              "incorrect": "Retome o conceito: sem imagem do dia não há comparação, e o feixe é o último passo de todos."
            },
            "payload": {
              "prompt": "Ordene a conferência no dia da aplicação, na ordem ensinada nesta aula.",
              "items": [
                {
                  "id": "item:rtg-2026:s-rt:aula-05:i2:5",
                  "label": "Profissional de radioterapia sai e liga o feixe pelo comando"
                },
                {
                  "id": "item:rtg-2026:s-rt:aula-05:i2:2",
                  "label": "Adquirir a imagem do dia"
                },
                {
                  "id": "item:rtg-2026:s-rt:aula-05:i2:1",
                  "label": "Reposicionar com os mesmos imobilizadores, marcas e lasers"
                },
                {
                  "id": "item:rtg-2026:s-rt:aula-05:i2:4",
                  "label": "Reposicionar e repetir a imagem, se preciso"
                },
                {
                  "id": "item:rtg-2026:s-rt:aula-05:i2:3",
                  "label": "Comparar com a imagem de referência da simulação"
                }
              ],
              "correctOrder": [
                "item:rtg-2026:s-rt:aula-05:i2:1",
                "item:rtg-2026:s-rt:aula-05:i2:2",
                "item:rtg-2026:s-rt:aula-05:i2:3",
                "item:rtg-2026:s-rt:aula-05:i2:4",
                "item:rtg-2026:s-rt:aula-05:i2:5"
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-05:i3",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-05"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: Ligue cada termo ao que ele faz nesta etapa do tratamento."
            },
            "help": "Comece separando o que acontece antes do início do tratamento do que acontece a cada dia.",
            "type": "matching",
            "feedback": {
              "correct": "Referência, conferência, localização e um pedido durante a imagem: cada termo tem seu papel.",
              "incorrect": "Retome o conceito. Duas são imagens em momentos diferentes, e as outras duas acompanham a localização e a aquisição."
            },
            "payload": {
              "prompt": "Ligue cada termo ao que ele faz nesta etapa do tratamento.",
              "pairs": [
                {
                  "id": "pair:rtg-2026:s-rt:aula-05:i3:1",
                  "left": "Tomografia de simulação",
                  "right": "Cria a referência para planejar, na posição de tratamento"
                },
                {
                  "id": "pair:rtg-2026:s-rt:aula-05:i3:2",
                  "left": "Imagem do dia",
                  "right": "Permite conferir a posição antes do feixe"
                },
                {
                  "id": "pair:rtg-2026:s-rt:aula-05:i3:3",
                  "left": "Semente marcadora",
                  "right": "Ajuda a localizar o alvo nas imagens"
                },
                {
                  "id": "pair:rtg-2026:s-rt:aula-05:i3:4",
                  "left": "Prender a respiração",
                  "right": "Pode ser pedido enquanto se adquire a imagem"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-05:i4",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-05"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": true,
            "accessibility": {
              "label": "Caso com decisão: O que você faz antes de o profissional de radioterapia ligar o feixe?"
            },
            "help": "Separe duas coisas: comparar para decidir e dizer o que você notou.",
            "type": "case-decision",
            "feedback": {
              "correct": "Isso. Você não conclui nada sobre a imagem: descreve o que viu, e a comparação fica com quem responde por ela.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "context": "No comando, a imagem do dia de Dona Marta aparece sobre a de referência. Para você, um contorno parece deslocado. O profissional de radioterapia está olhando outra tela e diz: 'Vou ligar em um minuto.'",
              "prompt": "O que você faz antes de o profissional de radioterapia ligar o feixe?",
              "options": [
                {
                  "id": "option:rtg-2026:s-rt:aula-05:i4:a",
                  "label": "Diz agora o que viu e pede que ele confira",
                  "explanation": "Isso. Você não conclui nada sobre a imagem: descreve o que viu, e a comparação fica com quem responde por ela."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-05:i4:b",
                  "label": "Move a mesa alguns milímetros pelo painel",
                  "explanation": "Mover a mesa é agir sobre a posição sem autorização. Retome o que o estudante faz diante de uma diferença."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-05:i4:c",
                  "label": "Fica quieto, já que imagem não é sua função",
                  "explanation": "Não aprovar imagem não quer dizer calar. Confira de novo: falar o que viu é o seu papel."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-05:i4:d",
                  "label": "Diz ao profissional de radioterapia que a posição está aprovada",
                  "explanation": "Aprovar imagem não cabe ao estudante, e aqui você até viu uma dúvida. Retome quem compara as imagens."
                }
              ],
              "correctOptionId": "option:rtg-2026:s-rt:aula-05:i4:a"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-05:i5",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-05"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Uma colega do setor de tomografia pergunta se a tomografia de simulação é igual a um exame de rotina. O que você responde?"
            },
            "help": "Pense no que acontece com essa imagem depois de adquirida.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "Isso. A diferença está na finalidade e na posição: ela vira a referência do planejamento.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Uma colega do setor de tomografia pergunta se a tomografia de simulação é igual a um exame de rotina. O que você responde?",
              "options": [
                {
                  "id": "option:rtg-2026:s-rt:aula-05:i5:a",
                  "label": "É igual, só muda o nome no pedido do exame",
                  "explanation": "A finalidade e a posição mudam. Retome para que a imagem de simulação é feita."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-05:i5:b",
                  "label": "É um exame para o radiologista medir o tumor",
                  "explanation": "Essa tomografia não é feita para acompanhar o tumor. Confira de novo a finalidade dela."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-05:i5:c",
                  "label": "É feita sem paciente, só com um objeto de teste",
                  "explanation": "Na simulação o paciente está lá, na posição de tratamento. Retome o conceito."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-05:i5:d",
                  "label": "É feita para planejar, na posição de tratamento",
                  "explanation": "Isso. A diferença está na finalidade e na posição: ela vira a referência do planejamento."
                }
              ],
              "correctOptionId": "option:rtg-2026:s-rt:aula-05:i5:d"
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:s-rt:aula-05:fecho",
          "role": "closing",
          "payload": {
            "title": "Observar também é participar",
            "body": "Agora você consegue situar a simulação e a imagem do dia, ordenar a conferência e dizer o que viu sem aprovar imagem nem mexer na mesa.",
            "tone": "positive",
            "dialogue": {
              "lines": [
                {
                  "speaker": "lia",
                  "text": "Uma boa observação pode ser só isto: 'Notei este contorno, pode conferir?'"
                }
              ]
            }
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:s-rt:aula-06",
      "competencyIds": [
        "competency:rtg-2026:s-rt:aula-06"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-s-rt-v1",
        "sourceIds": [
          "source:rtg-2026:s-rt:inca-radioterapia",
          "source:rtg-2026:s-rt:burnet-2004-volumes",
          "source:rtg-2026:s-rt:radiologyinfo-ebt",
          "source:rtg-2026:s-rt:radiologyinfo-linac",
          "source:rtg-2026:s-rt:iaea-ssg46-2018",
          "source:rtg-2026:s-rt:radiologyinfo-imrt"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:s-rt:aula-06:abertura",
          "role": "hook",
          "payload": {
            "title": "Introdução ao planejamento e à dosimetria",
            "body": "Hoje você vai conseguir usar o vocabulário do planejamento e dizer para que cada etapa existe, sem calcular nada.",
            "dialogue": {
              "setting": "Sala de física médica, numa visita guiada",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "GTV, CTV, PTV... parece sopa de letrinhas. Eu preciso saber fazer isso?"
                },
                {
                  "speaker": "caio",
                  "text": "Fazer, não. Mas você vai ouvir isso o dia inteiro, e vale saber do que estão falando."
                },
                {
                  "speaker": "pixel",
                  "text": "Então a pergunta de hoje é outra: para que serve cada nome?"
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:s-rt:aula-06:conceito",
          "role": "concept",
          "payload": {
            "title": "Nomes e finalidades, sem conta",
            "body": "Sobre a tomografia de simulação, tumor e estruturas normais são contornados. O plano, feito em sistema computadorizado, é trabalho da física médica ou sai sob sua supervisão, e uma segunda pessoa o confere: a dupla conferência. Em muitos serviços, o dosimetrista ajuda no plano; em IMRT, a física verifica o plano no aparelho, com fantoma. Só então começam as aplicações. GTV é o que se vê, palpa ou mostra na imagem. CTV soma margem para doença microscópica. PTV soma margem para incertezas. Órgão de risco é tecido normal cuja sensibilidade pesa no plano. A dose aparece em gray (Gy), dividida em frações. Sem conta para paciente.",
            "keyPoints": [
              "Do GTV ao PTV, cada volume acrescenta uma margem com um motivo.",
              "O plano passa por conferência antes da primeira aplicação.",
              "Número diferente entre registros: mostre à equipe, sem escolher."
            ]
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-06:i1",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-06"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Recuperando a primeira aula desta unidade: qual função define o tipo e o tempo do tratamento?"
            },
            "help": "Volte ao verbo definir, na primeira aula.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "Isso. Hoje você vê como essa decisão vira um plano, com a física médica.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Recuperando a primeira aula desta unidade: qual função define o tipo e o tempo do tratamento?",
              "options": [
                {
                  "id": "option:rtg-2026:s-rt:aula-06:i1:a",
                  "label": "O profissional de radioterapia que opera o aparelho",
                  "explanation": "O profissional de radioterapia posiciona e opera conforme o plano. Retome quem define o tratamento."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-06:i1:b",
                  "label": "O estudante, com a supervisão",
                  "explanation": "Essa decisão nunca é do estudante. Confira de novo a função."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-06:i1:c",
                  "label": "A enfermagem, após a consulta",
                  "explanation": "A enfermagem orienta os cuidados. Retome qual função consulta e define."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-06:i1:d",
                  "label": "O radio-oncologista do serviço",
                  "explanation": "Isso. Hoje você vê como essa decisão vira um plano, com a física médica."
                }
              ],
              "correctOptionId": "option:rtg-2026:s-rt:aula-06:i1:d"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-06:i2",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-06"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: Ligue cada termo ao que ele nomeia no planejamento."
            },
            "help": "Arrume os três volumes do menor para o maior antes de ligar.",
            "type": "matching",
            "feedback": {
              "correct": "Esse é o vocabulário: volumes que crescem por motivos diferentes e tecidos que pesam no plano.",
              "incorrect": "Retome o conceito: os volumes vão do que é visível ao que considera incertezas, e o órgão de risco não é alvo."
            },
            "payload": {
              "prompt": "Ligue cada termo ao que ele nomeia no planejamento.",
              "pairs": [
                {
                  "id": "pair:rtg-2026:s-rt:aula-06:i2:1",
                  "left": "GTV",
                  "right": "O que se vê, palpa ou mostra na imagem"
                },
                {
                  "id": "pair:rtg-2026:s-rt:aula-06:i2:2",
                  "left": "CTV",
                  "right": "Soma margem para doença microscópica"
                },
                {
                  "id": "pair:rtg-2026:s-rt:aula-06:i2:3",
                  "left": "PTV",
                  "right": "Soma margem para incertezas de planejamento e entrega"
                },
                {
                  "id": "pair:rtg-2026:s-rt:aula-06:i2:4",
                  "left": "Órgão de risco",
                  "right": "Tecido normal cuja sensibilidade pesa no plano"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-06:i3",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-06"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Ordenação: Ordene o caminho até a primeira aplicação, na ordem ensinada nesta aula."
            },
            "help": "Pergunte o que cada etapa precisa ter em mãos para acontecer.",
            "type": "ordering",
            "feedback": {
              "correct": "Essa é a sequência da aula: imagem, contorno, plano, conferência e, por último, tratamento.",
              "incorrect": "Retome o conceito: não dá para contornar sem imagem, e nada começa antes da conferência do plano."
            },
            "payload": {
              "prompt": "Ordene o caminho até a primeira aplicação, na ordem ensinada nesta aula.",
              "items": [
                {
                  "id": "item:rtg-2026:s-rt:aula-06:i3:2",
                  "label": "Contorno do tumor e das estruturas normais"
                },
                {
                  "id": "item:rtg-2026:s-rt:aula-06:i3:1",
                  "label": "Tomografia de simulação na posição de tratamento"
                },
                {
                  "id": "item:rtg-2026:s-rt:aula-06:i3:3",
                  "label": "Elaboração do plano em sistema computadorizado"
                },
                {
                  "id": "item:rtg-2026:s-rt:aula-06:i3:5",
                  "label": "Início das aplicações"
                },
                {
                  "id": "item:rtg-2026:s-rt:aula-06:i3:4",
                  "label": "Dupla conferência do plano"
                }
              ],
              "correctOrder": [
                "item:rtg-2026:s-rt:aula-06:i3:1",
                "item:rtg-2026:s-rt:aula-06:i3:2",
                "item:rtg-2026:s-rt:aula-06:i3:3",
                "item:rtg-2026:s-rt:aula-06:i3:4",
                "item:rtg-2026:s-rt:aula-06:i3:5"
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-06:i4",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-06"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": true,
            "accessibility": {
              "label": "Caso com decisão: O que você faz com os dois números que encontrou?"
            },
            "help": "Pergunte quem pode dizer qual registro vale.",
            "type": "case-decision",
            "feedback": {
              "correct": "Isso. Divergência de plano vai para a equipe assim como está. Profissional de radioterapia, física e radio-oncologista resolvem.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "context": "No estágio, você vê que a folha impressa de Dona Marta traz um número de frações, e a tela do comando, outro. O profissional de radioterapia está ao telefone, e ela já chegou à recepção.",
              "prompt": "O que você faz com os dois números que encontrou?",
              "options": [
                {
                  "id": "option:rtg-2026:s-rt:aula-06:i4:a",
                  "label": "Segue o número da tela, que é o mais recente",
                  "explanation": "Você não tem como saber qual é o certo, e escolher um não é seu papel. Retome o que fazer com dois números."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-06:i4:b",
                  "label": "Mostra ambos ao profissional de radioterapia sem escolher",
                  "explanation": "Isso. Divergência de plano vai para a equipe assim como está. Profissional de radioterapia, física e radio-oncologista resolvem."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-06:i4:c",
                  "label": "Corrige a folha a caneta para ela bater com a tela",
                  "explanation": "Corrigir o registro apaga a pista da divergência. Confira de novo: o estudante mostra, não corrige."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-06:i4:d",
                  "label": "Faz a conta da dose total para ver qual faz sentido",
                  "explanation": "Cálculo de dose para paciente não cabe ao estudante. Retome a ação diante de um plano que não bate."
                }
              ],
              "correctOptionId": "option:rtg-2026:s-rt:aula-06:i4:b"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-06:i5",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-06"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Na sala de espera, um paciente pergunta: 'Por que o meu vizinho tem mais sessões do que eu? Minha dose está certa?' O que você faz?"
            },
            "help": "Pense em quem definiu esse tratamento e no que você pode dizer sem falar da ficha de ninguém.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "Isso. Dúvida sobre o próprio tratamento merece resposta de quem o definiu, e você a encaminha.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Na sala de espera, um paciente pergunta: 'Por que o meu vizinho tem mais sessões do que eu? Minha dose está certa?' O que você faz?",
              "options": [
                {
                  "id": "option:rtg-2026:s-rt:aula-06:i5:a",
                  "label": "Explica que a dose depende da idade dele",
                  "explanation": "A aula não ensinou isso, e explicar dose de um paciente não é seu papel. Retome a quem levar a pergunta."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-06:i5:b",
                  "label": "Compara a ficha dele com a do vizinho",
                  "explanation": "Comparar fichas expõe outro paciente e não responde à pergunta. Confira de novo o que fazer."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-06:i5:c",
                  "label": "Acolhe e leva a pergunta dele à equipe",
                  "explanation": "Isso. Dúvida sobre o próprio tratamento merece resposta de quem o definiu, e você a encaminha."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-06:i5:d",
                  "label": "Calcula a dose para mostrar que está certa",
                  "explanation": "Cálculo para paciente não cabe a você em nenhuma hipótese. Retome o seu papel."
                }
              ],
              "correctOptionId": "option:rtg-2026:s-rt:aula-06:i5:c"
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:s-rt:aula-06:fecho",
          "role": "closing",
          "payload": {
            "title": "Você entende a conversa",
            "body": "Agora você consegue acompanhar os nomes do planejamento, dizer para que serve cada etapa e mostrar à equipe qualquer número que não bate, sem calcular nem escolher.",
            "tone": "positive",
            "dialogue": {
              "lines": [
                {
                  "speaker": "caio",
                  "text": "Entender a conversa já ajuda muito. Fazer a conta é para quem tem essa responsabilidade."
                }
              ]
            }
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:s-rt:aula-07",
      "competencyIds": [
        "competency:rtg-2026:s-rt:aula-07"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-s-rt-v1",
        "sourceIds": [
          "source:rtg-2026:s-rt:radiologyinfo-linac",
          "source:rtg-2026:s-rt:iaea-ssg46-2018",
          "source:rtg-2026:s-rt:radiologyinfo-imrt"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:s-rt:aula-07:abertura",
          "role": "hook",
          "payload": {
            "title": "Técnicas, controles e desvios",
            "body": "Hoje você vai conseguir reconhecer técnicas e controles e dizer o que fazer quando um teste falha.",
            "dialogue": {
              "setting": "Sala do acelerador, antes do primeiro paciente",
              "lines": [
                {
                  "speaker": "caio",
                  "text": "Antes do primeiro paciente, o aparelho faz prova. Se não passar, a fila espera."
                },
                {
                  "speaker": "duda",
                  "text": "E se a fila estiver enorme? Ninguém dá um jeitinho?"
                },
                {
                  "speaker": "lia",
                  "text": "Boa pergunta para hoje. Quem decide o que acontece quando um controle não passa?"
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:s-rt:aula-07:conceito",
          "role": "concept",
          "payload": {
            "title": "Controles têm ritmo, e falha tem caminho",
            "body": "Técnicas: conformada tridimensional, IMRT e VMAT. Na IMRT, a intensidade do feixe é modulada. Na VMAT, as lâminas mudam com o gantry em rotação. Indicar a técnica é do radio-oncologista. O programa de qualidade do serviço define a frequência de cada teste: teste de segurança da fonte, dose absorvida na água em teleterapia, integridade do cabeçote de fonte selada e auditoria independente. Teste fora do aceito: pare e avise. Defeito de segurança ou desvio grande tira o equipamento de uso até o conserto e a liberação pela física. Tratamento diferente do planejado: registrar, investigar e comunicar pelo sistema; evento significativo vai ao regulador, e o paciente é informado.",
            "keyPoints": [
              "Nomes de técnicas são vocabulário: indicar não é papel do estudante.",
              "Teste de segurança, dose, fonte e auditoria: controles em camadas.",
              "Teste fora do aceito: pare e avise profissional de radioterapia e física."
            ]
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-07:i1",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-07"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Da aula anterior: o que acontece com o plano antes de começarem as aplicações?"
            },
            "help": "Volte ao penúltimo passo do caminho até a primeira aplicação.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "Isso. Hoje você vê que os aparelhos, além dos planos, também são conferidos com regularidade.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Da aula anterior: o que acontece com o plano antes de começarem as aplicações?",
              "options": [
                {
                  "id": "option:rtg-2026:s-rt:aula-07:i1:a",
                  "label": "Passa por uma dupla conferência",
                  "explanation": "Isso. Hoje você vê que os aparelhos, além dos planos, também são conferidos com regularidade."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-07:i1:b",
                  "label": "É reescrito pelo profissional de radioterapia a cada dia",
                  "explanation": "O profissional de radioterapia segue o plano, sem reescrevê-lo. Retome a etapa antes da primeira aplicação."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-07:i1:c",
                  "label": "É enviado ao paciente para aprovação",
                  "explanation": "A aula não trata disso, e o plano é da equipe. Confira de novo a etapa de conferência."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-07:i1:d",
                  "label": "É substituído pela imagem de referência",
                  "explanation": "Imagem e plano são coisas diferentes, e uma não substitui a outra. Retome a sequência."
                }
              ],
              "correctOptionId": "option:rtg-2026:s-rt:aula-07:i1:a"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-07:i2",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-07"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: Ligue cada controle ao que ele confere."
            },
            "help": "Comece pelo controle que protege toda sessão e pelo que vem de fora.",
            "type": "matching",
            "feedback": {
              "correct": "Essas são as camadas: o que protege toda sessão, o que confere a dose, o que cuida da fonte e o olhar de fora.",
              "incorrect": "Retome o conceito: cada controle existe para conferir uma coisa, e a frequência é a do programa de qualidade do serviço."
            },
            "payload": {
              "prompt": "Ligue cada controle ao que ele confere.",
              "pairs": [
                {
                  "id": "pair:rtg-2026:s-rt:aula-07:i2:1",
                  "left": "Teste de segurança de toda fonte",
                  "right": "Confirma, antes de tratar, que as proteções respondem"
                },
                {
                  "id": "pair:rtg-2026:s-rt:aula-07:i2:2",
                  "left": "Dose absorvida na água em teleterapia",
                  "right": "Mede o que o feixe entrega ao paciente"
                },
                {
                  "id": "pair:rtg-2026:s-rt:aula-07:i2:3",
                  "left": "Monitoração do cabeçote de fonte selada",
                  "right": "Confere se o invólucro está íntegro e blindado"
                },
                {
                  "id": "pair:rtg-2026:s-rt:aula-07:i2:4",
                  "left": "Auditoria externa e independente",
                  "right": "Avaliação feita por quem não trabalha no serviço"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-07:i3",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-07"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Você observa uma aplicação que a ficha descreve como VMAT. O que combina com o que a aula ensinou?"
            },
            "help": "Retome no conceito o que muda da IMRT para a VMAT.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "Isso. Na VMAT, a modulação acontece com o gantry em rotação. Você reconhece, sem indicar nem mudar nada.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Você observa uma aplicação que a ficha descreve como VMAT. O que combina com o que a aula ensinou?",
              "options": [
                {
                  "id": "option:rtg-2026:s-rt:aula-07:i3:a",
                  "label": "A mesa roda em volta do aparelho parado",
                  "explanation": "Quem gira em volta do paciente é o gantry, não a mesa. Retome o conceito."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-07:i3:b",
                  "label": "O colimador fica de fora nessa técnica",
                  "explanation": "As lâminas continuam fazendo parte da técnica. Confira de novo o que a VMAT faz."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-07:i3:c",
                  "label": "O gantry gira enquanto as lâminas mudam",
                  "explanation": "Isso. Na VMAT, a modulação acontece com o gantry em rotação. Você reconhece, sem indicar nem mudar nada."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-07:i3:d",
                  "label": "As lâminas ficam fixas em toda a rotação",
                  "explanation": "Na VMAT as lâminas mudam durante a rotação. Retome o que a aula diz sobre ela."
                }
              ],
              "correctOptionId": "option:rtg-2026:s-rt:aula-07:i3:c"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-07:i4",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-07"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": true,
            "accessibility": {
              "label": "Caso com decisão: O que você faz com esse resultado?"
            },
            "help": "Pense no que o teste de hoje diz, e quem responde por isso.",
            "type": "case-decision",
            "feedback": {
              "correct": "Isso. Teste que falhou significa parar e avisar. O que fazer com o aparelho é decisão de quem responde por ele.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "context": "Antes do primeiro paciente, você ajuda a ler em voz alta o resultado do teste diário. O valor está fora do que o formulário do serviço aceita. Alguém diz: 'Ontem estava bom, vamos começar, a fila está grande.'",
              "prompt": "O que você faz com esse resultado?",
              "options": [
                {
                  "id": "option:rtg-2026:s-rt:aula-07:i4:a",
                  "label": "Repete o teste até dar um valor aceitável",
                  "explanation": "Repetir em busca de outro número esconde o que apareceu. Retome o caminho de um teste que falha."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-07:i4:b",
                  "label": "Escreve o valor de ontem para não atrasar",
                  "explanation": "Escrever outro valor falsifica o registro. Confira de novo: o resultado é dito como apareceu."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-07:i4:c",
                  "label": "Chama o primeiro paciente, pois o teste passou ontem",
                  "explanation": "O resultado de ontem não responde pelo aparelho hoje. Retome o que um teste que falhou pede."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-07:i4:d",
                  "label": "Alerta o profissional de radioterapia e a física e espera",
                  "explanation": "Isso. Teste que falhou significa parar e avisar. O que fazer com o aparelho é decisão de quem responde por ele."
                }
              ],
              "correctOptionId": "option:rtg-2026:s-rt:aula-07:i4:d"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-07:i5",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-07"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Caso com decisão: O que você faz com o que notou na ficha?"
            },
            "help": "Separe o que você sabe do que você só não lembra de ter visto.",
            "type": "case-decision",
            "feedback": {
              "correct": "Isso. Sem julgar se houve desvio, você leva o que notou. Se houver, a investigação é da equipe.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "context": "No fim do turno, ao guardar fichas, você nota que a ficha de Seu Jorge registra um acessório que você não lembra de ter visto na mesa hoje. Ele já foi embora, e a próxima sessão é amanhã.",
              "prompt": "O que você faz com o que notou na ficha?",
              "options": [
                {
                  "id": "option:rtg-2026:s-rt:aula-07:i5:a",
                  "label": "Registra na ficha do paciente que o acessório foi usado",
                  "explanation": "Escrever o que você não viu cria um registro falso. Retome o que fazer quando a dúvida aparece depois."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-07:i5:b",
                  "label": "Avisa hoje o profissional de radioterapia sem mudar a ficha",
                  "explanation": "Isso. Sem julgar se houve desvio, você leva o que notou. Se houver, a investigação é da equipe."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-07:i5:c",
                  "label": "Risca o acessório da ficha para ela bater",
                  "explanation": "Riscar apaga a pista, e o registro não é seu para corrigir. Confira de novo a ação certa."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-07:i5:d",
                  "label": "Espera amanhã para ver se ele aparece",
                  "explanation": "Esperar atrasa uma informação que a equipe pode precisar hoje. Retome quando contar o que notou."
                }
              ],
              "correctOptionId": "option:rtg-2026:s-rt:aula-07:i5:b"
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:s-rt:aula-07:fecho",
          "role": "closing",
          "payload": {
            "title": "A fila espera",
            "body": "Agora você consegue reconhecer os nomes das técnicas, situar o ritmo dos controles e levar à equipe um teste falho ou um possível desvio, sem repetir nem reescrever nada.",
            "tone": "positive",
            "dialogue": {
              "lines": [
                {
                  "speaker": "lia",
                  "text": "Falha dita na hora faz parte de um serviço seguro. Ninguém perde por ter avisado."
                }
              ]
            }
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:s-rt:aula-08",
      "competencyIds": [
        "competency:rtg-2026:s-rt:aula-08"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-s-rt-v1",
        "sourceIds": [
          "source:rtg-2026:s-rt:iaea-ssg46-2018",
          "source:rtg-2026:s-rt:iaea-gsr-part3-2014",
          "source:rtg-2026:s-rt:radiologyinfo-ebt",
          "source:rtg-2026:s-rt:who-identificacao-paciente-2007",
          "source:rtg-2026:s-rt:inca-radioterapia"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:s-rt:aula-08:abertura",
          "role": "hook",
          "payload": {
            "title": "Verificação e comunicação",
            "body": "Hoje você vai conseguir reconhecer uma divergência entre registros e comunicá-la à equipe na ordem da aula.",
            "dialogue": {
              "setting": "Sala de comando, último dia do módulo",
              "lines": [
                {
                  "speaker": "lia",
                  "text": "Hoje juntamos tudo. Você vai ver casos em que algo não bate, e a sua parte é sempre a mesma."
                },
                {
                  "speaker": "duda",
                  "text": "Parar e avisar eu já entendi. Mas o que eu digo? Às vezes travo na hora de falar com o profissional de radioterapia."
                },
                {
                  "speaker": "pixel",
                  "text": "Então vamos treinar a frase, além da decisão: o que você viu, onde, e o que precisa da equipe."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:s-rt:aula-08:conceito",
          "role": "concept",
          "payload": {
            "title": "Cinco pontos e uma fala em ordem",
            "body": "Nesta aula, cinco pontos são conferidos antes de cada aplicação: identidade, plano, posição, acessórios e relato do paciente. O serviço identifica o paciente por mais de um método independente, como nome, data de nascimento e a foto do cadastro, quando houver. Se algo não bate, comunique na ordem ensinada aqui: pare; chame quem conduz a sessão; diga o fato que viu, sem interpretar; diga onde o dado apareceu; espere a resposta da equipe. A equipe resolve. Você não corrige registro nem escolhe entre dois dados. Quem trabalha na sala avisa quem responde pela proteção radiológica do serviço sobre qualquer evento que possa influir na exposição ou no risco.",
            "keyPoints": [
              "Identidade, plano, posição, acessórios e relato: os cinco pontos.",
              "Fale o fato e onde ele apareceu, sem concluir.",
              "Quem resolve é a equipe. Você mostra, sem corrigir."
            ]
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-08:i1",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-08"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Da aula anterior: o que um teste de controle que falhou pede de você?"
            },
            "help": "Volte ao caminho de um teste que falha, na aula anterior.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "Isso. Hoje você leva essa mesma atitude para os registros e o paciente, e treina como falar.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Da aula anterior: o que um teste de controle que falhou pede de você?",
              "options": [
                {
                  "id": "option:rtg-2026:s-rt:aula-08:i1:a",
                  "label": "Repetir até o resultado melhorar",
                  "explanation": "Repetir atrás de outro número esconde o que apareceu. Retome a regra da aula anterior."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-08:i1:b",
                  "label": "Escrever o valor do dia anterior",
                  "explanation": "Copiar outro valor falsifica o registro. Confira de novo o que fazer."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-08:i1:c",
                  "label": "Parar e avisar quem responde",
                  "explanation": "Isso. Hoje você leva essa mesma atitude para os registros e o paciente, e treina como falar."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-08:i1:d",
                  "label": "Esperar a próxima auditoria externa",
                  "explanation": "A auditoria é periódica e não substitui o aviso de agora. Retome a regra."
                }
              ],
              "correctOptionId": "option:rtg-2026:s-rt:aula-08:i1:c"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-08:i2",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-08"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: Ligue cada situação ao ponto de conferência que ela atinge."
            },
            "help": "Em cada situação, pergunte: o que não está igual, a pessoa, o número, o lugar ou o objeto?",
            "type": "matching",
            "feedback": {
              "correct": "Nomear o ponto ajuda você a dizer o fato com clareza, e em todos eles a ação é a mesma: levar à equipe.",
              "incorrect": "Retome os cinco pontos do conceito: pergunte, em cada situação, o que exatamente não concorda."
            },
            "payload": {
              "prompt": "Ligue cada situação ao ponto de conferência que ela atinge.",
              "pairs": [
                {
                  "id": "pair:rtg-2026:s-rt:aula-08:i2:1",
                  "left": "Foto do painel não parece a do paciente",
                  "right": "Identidade"
                },
                {
                  "id": "pair:rtg-2026:s-rt:aula-08:i2:2",
                  "left": "Ficha e tela trazem números de frações diferentes",
                  "right": "Plano"
                },
                {
                  "id": "pair:rtg-2026:s-rt:aula-08:i2:3",
                  "left": "Marcas da pele não coincidem com os lasers",
                  "right": "Posição"
                },
                {
                  "id": "pair:rtg-2026:s-rt:aula-08:i2:4",
                  "left": "Apoio da ficha não está sobre a mesa",
                  "right": "Acessórios"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-08:i3",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-08"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Ordenação: Ordene a comunicação de uma divergência, na ordem ensinada nesta aula."
            },
            "help": "Comece e termine pelos dois passos em que você não fala.",
            "type": "ordering",
            "feedback": {
              "correct": "Essa é a fala treinada na aula: pausa, chamada, fato, lugar e espera.",
              "incorrect": "Retome o conceito: primeiro você para e chama, a resposta da equipe é o último passo, e o fato vem antes do lugar onde apareceu."
            },
            "payload": {
              "prompt": "Ordene a comunicação de uma divergência, na ordem ensinada nesta aula.",
              "items": [
                {
                  "id": "item:rtg-2026:s-rt:aula-08:i3:4",
                  "label": "Dizer onde o dado apareceu"
                },
                {
                  "id": "item:rtg-2026:s-rt:aula-08:i3:1",
                  "label": "Parar o que está fazendo"
                },
                {
                  "id": "item:rtg-2026:s-rt:aula-08:i3:5",
                  "label": "Esperar a resposta da equipe"
                },
                {
                  "id": "item:rtg-2026:s-rt:aula-08:i3:3",
                  "label": "Dizer o fato que viu, sem interpretar"
                },
                {
                  "id": "item:rtg-2026:s-rt:aula-08:i3:2",
                  "label": "Chamar quem conduz a sessão"
                }
              ],
              "correctOrder": [
                "item:rtg-2026:s-rt:aula-08:i3:1",
                "item:rtg-2026:s-rt:aula-08:i3:2",
                "item:rtg-2026:s-rt:aula-08:i3:3",
                "item:rtg-2026:s-rt:aula-08:i3:4",
                "item:rtg-2026:s-rt:aula-08:i3:5"
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-08:i4",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-08"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": true,
            "accessibility": {
              "label": "Caso com decisão: O que você faz antes de o feixe ser ligado?"
            },
            "help": "Pense no ponto de conferência atingido e no momento em que o profissional de radioterapia precisa saber.",
            "type": "case-decision",
            "feedback": {
              "correct": "Isso. Antes do feixe, a divergência de identidade é dita com clareza, e a sessão não segue até a equipe resolver.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "context": "Na agenda de hoje há dois pacientes de nome parecido. Seu Jorge já está na mesa. A foto no painel mostra outro rosto, e o nome na tela é quase igual ao dele. O profissional de radioterapia está se preparando para ligar o feixe.",
              "prompt": "O que você faz antes de o feixe ser ligado?",
              "options": [
                {
                  "id": "option:rtg-2026:s-rt:aula-08:i4:a",
                  "label": "Pergunta o nome a ele e, se confirmar, segue",
                  "explanation": "Um nome parecido é justamente a dificuldade aqui, e seguir não é sua decisão. Retome o que fazer com a foto."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-08:i4:b",
                  "label": "Considera normal, pois a foto pode estar antiga",
                  "explanation": "Explicar a diferença é julgar o que você não pode avaliar. Confira de novo a ação certa."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-08:i4:c",
                  "label": "Troca para o cadastro do outro paciente no painel",
                  "explanation": "Mexer no cadastro é corrigir sozinho, sem saber qual é o certo. Retome: você mostra, a equipe resolve."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-08:i4:d",
                  "label": "Avisa já o profissional de radioterapia da foto diferente",
                  "explanation": "Isso. Antes do feixe, a divergência de identidade é dita com clareza, e a sessão não segue até a equipe resolver."
                }
              ],
              "correctOptionId": "option:rtg-2026:s-rt:aula-08:i4:d"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:s-rt:aula-08:i5",
            "competencyIds": [
              "competency:rtg-2026:s-rt:aula-08"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Caso com decisão: O que você faz ao ouvir a fala de Dona Marta?"
            },
            "help": "Pergunte quem está em condições de agir agora, e o que falta para essa pessoa saber.",
            "type": "case-decision",
            "feedback": {
              "correct": "Isso. Você não avalia o que ela sente: diz na hora o que ouviu, e o profissional de radioterapia conduz o que vem a seguir.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "context": "A aplicação está em curso. Pelo sistema de comunicação, Dona Marta diz: 'Não estou me sentindo bem.' O profissional de radioterapia está olhando outro monitor e parece não ter ouvido.",
              "prompt": "O que você faz ao ouvir a fala de Dona Marta?",
              "options": [
                {
                  "id": "option:rtg-2026:s-rt:aula-08:i5:a",
                  "label": "Responde que falta pouco e pede calma a ela",
                  "explanation": "Pedir calma sem avisar deixa a equipe de fora de um sintoma. Retome a quem levar o que ela disse."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-08:i5:b",
                  "label": "Avisa já o profissional de radioterapia, com as palavras dela",
                  "explanation": "Isso. Você não avalia o que ela sente: diz na hora o que ouviu, e o profissional de radioterapia conduz o que vem a seguir."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-08:i5:c",
                  "label": "Espera o feixe acabar para contar ao profissional de radioterapia",
                  "explanation": "Esperar atrasa uma informação de que a equipe precisa agora. Confira de novo quando falar."
                },
                {
                  "id": "option:rtg-2026:s-rt:aula-08:i5:d",
                  "label": "Responde a ela que isso é comum e passa logo",
                  "explanation": "Dizer que é comum é julgar um sintoma, e a aula não sustenta essa frase. Retome o seu papel."
                }
              ],
              "correctOptionId": "option:rtg-2026:s-rt:aula-08:i5:b"
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:s-rt:aula-08:fecho",
          "role": "closing",
          "payload": {
            "title": "Você sabe o que dizer",
            "body": "Agora você consegue reconhecer uma divergência nos cinco pontos e comunicá-la à equipe na ordem treinada. Esta unidade não forma para planejar, entregar tratamento nem atuar como dosimetrista: forma para perceber e avisar.",
            "tone": "positive",
            "dialogue": {
              "lines": [
                {
                  "speaker": "lia",
                  "text": "Quem para e avisa cuida do paciente. Essa é a sua parte na segurança desta sala."
                }
              ]
            }
          }
        }
      ]
    }
  ],
  "checkpoint": {
    "id": "checkpoint:rtg-2026:s-rt",
    "targetScoreBasisPoints": 8000,
    "items": [
      {
        "id": "checkpoint-item:rtg-2026:s-rt:aula-01:c1",
        "competencyIds": [
          "competency:rtg-2026:s-rt:aula-01"
        ],
        "prompt": "Uma colega quer saber quem responde pelo controle da qualidade dos aparelhos. O que você responde?",
        "options": [
          {
            "id": "option:rtg-2026:s-rt:aula-01:c1:a",
            "label": "A enfermagem, que orienta os cuidados"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-01:c1:b",
            "label": "A física médica, que também calcula a dose"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-01:c1:c",
            "label": "O radio-oncologista, que define o tratamento"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-01:c1:d",
            "label": "O profissional de radioterapia, que posiciona o paciente na mesa"
          }
        ],
        "correctOptionId": "option:rtg-2026:s-rt:aula-01:c1:b",
        "feedback": {
          "correct": "Isso. Calcular a dose e controlar a qualidade dos aparelhos são tarefas da física médica.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:s-rt:inca-radioterapia"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:s-rt:aula-01:c2",
        "competencyIds": [
          "competency:rtg-2026:s-rt:aula-01"
        ],
        "prompt": "Durante a aplicação, a paciente fica sozinha na sala. O que a equipe precisa ter para acompanhá-la?",
        "options": [
          {
            "id": "option:rtg-2026:s-rt:aula-01:c2:a",
            "label": "Um acompanhante treinado dentro da sala"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-01:c2:b",
            "label": "Um profissional de radioterapia ao lado da mesa durante o feixe"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-01:c2:c",
            "label": "Observar e falar com ela pelo comando"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-01:c2:d",
            "label": "Uma visita da enfermagem a cada fração"
          }
        ],
        "correctOptionId": "option:rtg-2026:s-rt:aula-01:c2:c",
        "feedback": {
          "correct": "Isso. A equipe precisa de dispositivos para observar a paciente e falar com ela a partir da sala de comando.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:s-rt:iaea-ssg46-2018"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:s-rt:aula-02:c1",
        "competencyIds": [
          "competency:rtg-2026:s-rt:aula-02"
        ],
        "prompt": "Um colega pergunta para que servem os cinco Rs nesta aula. O que você responde?",
        "options": [
          {
            "id": "option:rtg-2026:s-rt:aula-02:c1:a",
            "label": "Nomeiam fatores biológicos da resposta"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-02:c1:b",
            "label": "Indicam a dose a prescrever para cada paciente"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-02:c1:c",
            "label": "Listam as etapas de operação do acelerador"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-02:c1:d",
            "label": "Classificam as barreiras da sala de tratamento"
          }
        ],
        "correctOptionId": "option:rtg-2026:s-rt:aula-02:c1:a",
        "feedback": {
          "correct": "Isso. São vocabulário sobre a resposta ao tratamento fracionado, sem indicar dose para ninguém.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:s-rt:boustani-2019-radiobiologia"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:s-rt:aula-02:c2",
        "competencyIds": [
          "competency:rtg-2026:s-rt:aula-02"
        ],
        "prompt": "Um botão de emergência é acionado dentro da sala. O que deve acontecer com a irradiação?",
        "options": [
          {
            "id": "option:rtg-2026:s-rt:aula-02:c2:a",
            "label": "Continua até o fim da fração programada"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-02:c2:b",
            "label": "Diminui a taxa e dispara um alarme no comando"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-02:c2:c",
            "label": "Para e recomeça sozinha depois de um minuto"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-02:c2:d",
            "label": "Para na hora e só recomeça pelo painel"
          }
        ],
        "correctOptionId": "option:rtg-2026:s-rt:aula-02:c2:d",
        "feedback": {
          "correct": "Isso. A irradiação é interrompida de imediato, e o reinício só pode partir do painel de controle.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:s-rt:iaea-ssg46-2018"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:s-rt:aula-03:c1",
        "competencyIds": [
          "competency:rtg-2026:s-rt:aula-03"
        ],
        "prompt": "Você explica a sala a um colega. Que parte, no cabeçote, dá ao feixe a forma prevista?",
        "options": [
          {
            "id": "option:rtg-2026:s-rt:aula-03:c1:a",
            "label": "O gantry em rotação"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-03:c1:b",
            "label": "A mesa de tratamento da sala"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-03:c1:c",
            "label": "O colimador multilâminas"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-03:c1:d",
            "label": "O laser de alinhamento"
          }
        ],
        "correctOptionId": "option:rtg-2026:s-rt:aula-03:c1:c",
        "feedback": {
          "correct": "Isso. As lâminas do colimador, no cabeçote, dão forma ao feixe.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:s-rt:radiologyinfo-linac"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:s-rt:aula-03:c2",
        "competencyIds": [
          "competency:rtg-2026:s-rt:aula-03"
        ],
        "prompt": "Qual frase separa corretamente teleterapia e braquiterapia?",
        "options": [
          {
            "id": "option:rtg-2026:s-rt:aula-03:c2:a",
            "label": "Uma trata a distância; a outra, junto do tumor"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-03:c2:b",
            "label": "Uma usa raios X; a outra só usa elétrons"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-03:c2:c",
            "label": "Uma tem equipe; a outra, só o radio-oncologista"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-03:c2:d",
            "label": "Uma usa a sala de comando; a outra, não tem comando"
          }
        ],
        "correctOptionId": "option:rtg-2026:s-rt:aula-03:c2:a",
        "feedback": {
          "correct": "Isso. Na teleterapia o aparelho fica afastado; na braquiterapia a fonte fica dentro ou junto do tumor.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:s-rt:inca-radioterapia",
          "source:rtg-2026:s-rt:radiologyinfo-brachy"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:s-rt:aula-04:c1",
        "competencyIds": [
          "competency:rtg-2026:s-rt:aula-04"
        ],
        "prompt": "Um paciente pergunta se pode lavar bem a região para tirar a tinta, porque ela suja a roupa. O que está de acordo com a orientação?",
        "options": [
          {
            "id": "option:rtg-2026:s-rt:aula-04:c1:a",
            "label": "Retirar a tinta, porque ela é refeita a cada dia"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-04:c1:b",
            "label": "Trocar a tinta por uma tatuagem ainda nesta semana"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-04:c1:c",
            "label": "Passar um creme para a tinta durar até a consulta"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-04:c1:d",
            "label": "Preservar a marcação e levar a dúvida à equipe"
          }
        ],
        "correctOptionId": "option:rtg-2026:s-rt:aula-04:c1:d",
        "feedback": {
          "correct": "Isso. A marcação fica até o fim do tratamento, e a orientação sobre pele e roupa vem da equipe.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:s-rt:inca-radioterapia"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:s-rt:aula-04:c2",
        "competencyIds": [
          "competency:rtg-2026:s-rt:aula-04"
        ],
        "prompt": "Com o braço na posição registrada, Seu Jorge diz que sente dor no ombro esquerdo dele e não vai aguentar parado. O que você faz?",
        "options": [
          {
            "id": "option:rtg-2026:s-rt:aula-04:c2:a",
            "label": "Baixa o braço dele até a dor passar"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-04:c2:b",
            "label": "Avisa o profissional de radioterapia sem mexer na posição"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-04:c2:c",
            "label": "Pede que ele aguente, porque é rápido"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-04:c2:d",
            "label": "Coloca um apoio a mais sob o ombro esquerdo dele"
          }
        ],
        "correctOptionId": "option:rtg-2026:s-rt:aula-04:c2:b",
        "feedback": {
          "correct": "Isso. Sintoma e posição que ele não sustenta são assuntos da equipe, e você leva os dois na hora.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:s-rt:radiologyinfo-ebt",
          "source:rtg-2026:s-rt:inca-radioterapia"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:s-rt:aula-05:c1",
        "competencyIds": [
          "competency:rtg-2026:s-rt:aula-05"
        ],
        "prompt": "Segundo o guia citado nesta aula, quem compara a imagem do dia com a referência da simulação?",
        "options": [
          {
            "id": "option:rtg-2026:s-rt:aula-05:c1:a",
            "label": "Médico e profissionais de radioterapia"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-05:c1:b",
            "label": "A enfermagem, antes da sessão"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-05:c1:c",
            "label": "O estudante, para treinar a leitura"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-05:c1:d",
            "label": "O físico, em auditoria externa"
          }
        ],
        "correctOptionId": "option:rtg-2026:s-rt:aula-05:c1:a",
        "feedback": {
          "correct": "Isso. O guia cita médico e profissionais de radioterapia, e no estágio o protocolo do serviço define quem responde.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:s-rt:radiologyinfo-igrt"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:s-rt:aula-05:c2",
        "competencyIds": [
          "competency:rtg-2026:s-rt:aula-05"
        ],
        "prompt": "Por que a conferência por imagem pesa tanto em tumores como os de pulmão, fígado, pâncreas e próstata?",
        "options": [
          {
            "id": "option:rtg-2026:s-rt:aula-05:c2:a",
            "label": "Porque neles a dose é sempre a mais alta"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-05:c2:b",
            "label": "Porque só nesses órgãos se usa a máscara termoplástica"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-05:c2:c",
            "label": "Porque esses tumores podem mudar de lugar"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-05:c2:d",
            "label": "Porque neles não existe simulação prévia"
          }
        ],
        "correctOptionId": "option:rtg-2026:s-rt:aula-05:c2:c",
        "feedback": {
          "correct": "Isso. Esses alvos podem se mover, e a imagem ajuda a acompanhar onde eles estão.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:s-rt:radiologyinfo-igrt"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:s-rt:aula-06:c1",
        "competencyIds": [
          "competency:rtg-2026:s-rt:aula-06"
        ],
        "prompt": "Numa revisão, um colega confunde as margens. Qual termo traz a margem para as incertezas do planejamento e da entrega?",
        "options": [
          {
            "id": "option:rtg-2026:s-rt:aula-06:c1:a",
            "label": "O volume GTV"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-06:c1:b",
            "label": "O volume PTV"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-06:c1:c",
            "label": "O volume CTV"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-06:c1:d",
            "label": "O órgão de risco"
          }
        ],
        "correctOptionId": "option:rtg-2026:s-rt:aula-06:c1:b",
        "feedback": {
          "correct": "Isso. O PTV é a margem geométrica em torno do CTV para as incertezas de planejamento e entrega.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:s-rt:burnet-2004-volumes"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:s-rt:aula-06:c2",
        "competencyIds": [
          "competency:rtg-2026:s-rt:aula-06"
        ],
        "prompt": "Num caso de IMRT, você vê a física médica ligar o feixe com um fantoma sobre a mesa, sem paciente. Qual é a finalidade?",
        "options": [
          {
            "id": "option:rtg-2026:s-rt:aula-06:c2:a",
            "label": "Treinar o profissional de radioterapia na operação da mesa"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-06:c2:b",
            "label": "Testar a máscara antes da simulação"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-06:c2:c",
            "label": "Adquirir a imagem de referência do dia"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-06:c2:d",
            "label": "Conferir no aparelho a dose do plano"
          }
        ],
        "correctOptionId": "option:rtg-2026:s-rt:aula-06:c2:d",
        "feedback": {
          "correct": "Isso. O fantoma simula o corpo e mede o que o aparelho entrega, confirmando o plano antes do tratamento.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:s-rt:radiologyinfo-imrt"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:s-rt:aula-07:c1",
        "competencyIds": [
          "competency:rtg-2026:s-rt:aula-07"
        ],
        "prompt": "Uma colega pergunta se vocês, como estudantes, podem sugerir VMAT para um paciente em atendimento. O que você responde?",
        "options": [
          {
            "id": "option:rtg-2026:s-rt:aula-07:c1:a",
            "label": "Cabe ao estudante, se o físico autorizar"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-07:c1:b",
            "label": "Cabe ao profissional de radioterapia que opera o aparelho"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-07:c1:c",
            "label": "Cabe a quem vai posicionar o paciente"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-07:c1:d",
            "label": "Cabe ao radio-oncologista, que indica"
          }
        ],
        "correctOptionId": "option:rtg-2026:s-rt:aula-07:c1:d",
        "feedback": {
          "correct": "Isso. Indicar a técnica é do radio-oncologista, e o estudante só usa o nome como vocabulário.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:s-rt:radiologyinfo-imrt"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:s-rt:aula-07:c2",
        "competencyIds": [
          "competency:rtg-2026:s-rt:aula-07"
        ],
        "prompt": "Um incidente fez um tratamento sair diferente do planejado. O que se espera do serviço depois disso?",
        "options": [
          {
            "id": "option:rtg-2026:s-rt:aula-07:c2:a",
            "label": "Investigar e comunicar o desvio"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-07:c2:b",
            "label": "Apagar o registro e repetir a fração"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-07:c2:c",
            "label": "Comunicar só na próxima auditoria externa"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-07:c2:d",
            "label": "Não contar nada ao paciente, para poupá-lo"
          }
        ],
        "correctOptionId": "option:rtg-2026:s-rt:aula-07:c2:a",
        "feedback": {
          "correct": "Isso. Registra-se, investiga-se e comunica-se pelo sistema do serviço, e evento significativo vai ao regulador pelas regras locais, com o paciente informado.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:s-rt:iaea-ssg46-2018",
          "source:rtg-2026:s-rt:iaea-gsr-part3-2014"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:s-rt:aula-08:c1",
        "competencyIds": [
          "competency:rtg-2026:s-rt:aula-08"
        ],
        "prompt": "Antes do feixe, você nota que a data de nascimento na ficha difere da que está no documento do paciente. O que você faz?",
        "options": [
          {
            "id": "option:rtg-2026:s-rt:aula-08:c1:a",
            "label": "Corrige a data na ficha usando a que consta no documento"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-08:c1:b",
            "label": "Pergunta a ele qual é a certa e anota"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-08:c1:c",
            "label": "Para e mostra os dois dados ao profissional de radioterapia"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-08:c1:d",
            "label": "Segue, pois o nome e a foto estão iguais"
          }
        ],
        "correctOptionId": "option:rtg-2026:s-rt:aula-08:c1:c",
        "feedback": {
          "correct": "Isso. Identidade que não concorda vai para a equipe, com os dois dados como estão.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:s-rt:iaea-ssg46-2018",
          "source:rtg-2026:s-rt:who-identificacao-paciente-2007"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:s-rt:aula-08:c2",
        "competencyIds": [
          "competency:rtg-2026:s-rt:aula-08"
        ],
        "prompt": "Ao relatar uma divergência ao profissional de radioterapia, qual fala descreve o fato sem interpretar?",
        "options": [
          {
            "id": "option:rtg-2026:s-rt:aula-08:c2:a",
            "label": "Acho que o sistema trocou os pacientes"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-08:c2:b",
            "label": "A foto não parece a do paciente"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-08:c2:c",
            "label": "A posição dele está errada, tem de mudar"
          },
          {
            "id": "option:rtg-2026:s-rt:aula-08:c2:d",
            "label": "Deve ser só um errinho bobo do cadastro"
          }
        ],
        "correctOptionId": "option:rtg-2026:s-rt:aula-08:c2:b",
        "feedback": {
          "correct": "Isso. A fala diz o que você viu e onde apareceu, e deixa a conclusão com a equipe.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:s-rt:iaea-ssg46-2018"
        ]
      }
    ]
  },
  "reinforcement": {
    "cycles": [
      {
        "cycle": 1,
        "mode": "guided-recovery"
      },
      {
        "cycle": 2,
        "mode": "different-context-retry"
      }
    ]
  },
  "claimProvenance": [
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-01:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-01:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-01:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-01:i1:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-01:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-01:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-01:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-01:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "pair:rtg-2026:s-rt:aula-01:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "pair:rtg-2026:s-rt:aula-01:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "pair:rtg-2026:s-rt:aula-01:i2:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "pair:rtg-2026:s-rt:aula-01:i2:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-01:i2:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-01:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-01:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-01:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-01:i3:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-01:i3:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-01:i3:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-01:i3:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-01:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-01:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-01:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-01:i4:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-01:i4:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-01:i4:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-01:i4:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-01:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-01:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-01:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-01:i5:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-01:i5:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-01:i5:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-01:i5:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-01:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-01:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "step:rtg-2026:s-rt:aula-01:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "step:rtg-2026:s-rt:aula-01:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "step:rtg-2026:s-rt:aula-01:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-01:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-01:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-01:c1:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-01:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-01:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-01:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-01:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-01:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-01:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-01:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-01:c2:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-01:c2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-01:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-01:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-01:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-01:rg:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-01:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-01:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-01:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-01:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-01:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-01:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-01:rt:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-01:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-01:rt:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-01:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-01:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-01:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-02:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-02:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-02:i1:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-02:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-02:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-02:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-02:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-02:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "item:rtg-2026:s-rt:aula-02:i2:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "item:rtg-2026:s-rt:aula-02:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "item:rtg-2026:s-rt:aula-02:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "item:rtg-2026:s-rt:aula-02:i2:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "item:rtg-2026:s-rt:aula-02:i2:5",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-02:i2:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-02:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-02:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-02:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:boustani-2019-radiobiologia"
      ]
    },
    {
      "claimId": "pair:rtg-2026:s-rt:aula-02:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:boustani-2019-radiobiologia"
      ]
    },
    {
      "claimId": "pair:rtg-2026:s-rt:aula-02:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:boustani-2019-radiobiologia"
      ]
    },
    {
      "claimId": "pair:rtg-2026:s-rt:aula-02:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:boustani-2019-radiobiologia"
      ]
    },
    {
      "claimId": "pair:rtg-2026:s-rt:aula-02:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:boustani-2019-radiobiologia"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-02:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:boustani-2019-radiobiologia"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-02:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:boustani-2019-radiobiologia"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-02:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:boustani-2019-radiobiologia"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-02:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-02:i4:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-02:i4:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-02:i4:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-02:i4:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-02:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-02:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-02:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-02:i5:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-02:i5:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-02:i5:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-02:i5:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-02:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-02:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "step:rtg-2026:s-rt:aula-02:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:radiologyinfo-linac",
        "source:rtg-2026:s-rt:boustani-2019-radiobiologia",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "step:rtg-2026:s-rt:aula-02:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:radiologyinfo-linac",
        "source:rtg-2026:s-rt:boustani-2019-radiobiologia",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "step:rtg-2026:s-rt:aula-02:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:radiologyinfo-linac",
        "source:rtg-2026:s-rt:boustani-2019-radiobiologia",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-02:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:boustani-2019-radiobiologia"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-02:c1:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:boustani-2019-radiobiologia"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-02:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-02:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-02:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-02:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:boustani-2019-radiobiologia"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-02:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:boustani-2019-radiobiologia"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-02:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-02:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-02:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-02:c2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-02:c2:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-02:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-02:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-02:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-02:rg:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-02:rg:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-02:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-02:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-02:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-02:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-02:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:boustani-2019-radiobiologia"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-02:rt:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:boustani-2019-radiobiologia"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-02:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-02:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-02:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-02:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:boustani-2019-radiobiologia"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-02:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:boustani-2019-radiobiologia"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-03:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-03:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-03:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-03:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-03:i1:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-03:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-03:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-03:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "pair:rtg-2026:s-rt:aula-03:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "pair:rtg-2026:s-rt:aula-03:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "pair:rtg-2026:s-rt:aula-03:i2:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "pair:rtg-2026:s-rt:aula-03:i2:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-03:i2:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-03:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-03:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-03:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:radiologyinfo-brachy"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-03:i3:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-03:i3:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:radiologyinfo-brachy"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-03:i3:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-03:i3:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-03:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:radiologyinfo-brachy"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-03:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:radiologyinfo-brachy"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-03:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-03:i4:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-03:i4:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-03:i4:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-03:i4:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-03:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-03:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-03:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-brachy"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-03:i5:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-03:i5:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-03:i5:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-brachy"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-03:i5:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-03:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-brachy"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-03:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-brachy"
      ]
    },
    {
      "claimId": "step:rtg-2026:s-rt:aula-03:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac",
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:radiologyinfo-brachy"
      ]
    },
    {
      "claimId": "step:rtg-2026:s-rt:aula-03:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac",
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:radiologyinfo-brachy"
      ]
    },
    {
      "claimId": "step:rtg-2026:s-rt:aula-03:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac",
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:radiologyinfo-brachy"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-03:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-03:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-03:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-03:c1:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-03:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-03:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-03:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-03:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:radiologyinfo-brachy"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-03:c2:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:radiologyinfo-brachy"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-03:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-03:c2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-03:c2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-03:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:radiologyinfo-brachy"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-03:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:radiologyinfo-brachy"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-03:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-brachy"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-03:rg:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-03:rg:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-brachy"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-03:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-03:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-03:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-brachy"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-03:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-brachy"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-03:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-brachy",
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-03:rt:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-03:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-03:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-03:rt:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-brachy",
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-03:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-brachy",
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-03:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-brachy",
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-04:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:radiologyinfo-imrt"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-04:i1:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:radiologyinfo-imrt"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-04:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-04:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-04:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-04:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:radiologyinfo-imrt"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-04:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:radiologyinfo-imrt"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-04:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "item:rtg-2026:s-rt:aula-04:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "item:rtg-2026:s-rt:aula-04:i2:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "item:rtg-2026:s-rt:aula-04:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "item:rtg-2026:s-rt:aula-04:i2:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-04:i2:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-04:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-04:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-04:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "pair:rtg-2026:s-rt:aula-04:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "pair:rtg-2026:s-rt:aula-04:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "pair:rtg-2026:s-rt:aula-04:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "pair:rtg-2026:s-rt:aula-04:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-04:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-04:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-04:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-04:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-04:i4:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-04:i4:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-04:i4:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-04:i4:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-04:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-04:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-04:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-04:i5:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-04:i5:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-04:i5:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-04:i5:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-04:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-04:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "step:rtg-2026:s-rt:aula-04:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:radiologyinfo-imrt",
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "step:rtg-2026:s-rt:aula-04:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:radiologyinfo-imrt",
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "step:rtg-2026:s-rt:aula-04:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:radiologyinfo-imrt",
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-04:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-04:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-04:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-04:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-04:c1:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-04:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-04:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-04:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-04:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-04:c2:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-04:c2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-04:c2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-04:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-04:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-04:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-04:rg:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-04:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-04:rg:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-04:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-04:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-04:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-04:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-04:rt:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-04:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-04:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-04:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-04:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-04:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-05:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-05:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-05:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-05:i1:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-05:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-05:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-05:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-05:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt",
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "item:rtg-2026:s-rt:aula-05:i2:5",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt",
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "item:rtg-2026:s-rt:aula-05:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt",
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "item:rtg-2026:s-rt:aula-05:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt",
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "item:rtg-2026:s-rt:aula-05:i2:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt",
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "item:rtg-2026:s-rt:aula-05:i2:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt",
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-05:i2:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt",
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-05:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt",
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-05:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt",
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-05:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt",
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:radiologyinfo-intro-onco"
      ]
    },
    {
      "claimId": "pair:rtg-2026:s-rt:aula-05:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt",
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:radiologyinfo-intro-onco"
      ]
    },
    {
      "claimId": "pair:rtg-2026:s-rt:aula-05:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt",
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:radiologyinfo-intro-onco"
      ]
    },
    {
      "claimId": "pair:rtg-2026:s-rt:aula-05:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt",
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:radiologyinfo-intro-onco"
      ]
    },
    {
      "claimId": "pair:rtg-2026:s-rt:aula-05:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt",
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:radiologyinfo-intro-onco"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-05:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt",
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:radiologyinfo-intro-onco"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-05:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt",
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:radiologyinfo-intro-onco"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-05:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt",
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:radiologyinfo-intro-onco"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-05:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-05:i4:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-05:i4:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-05:i4:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-05:i4:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-05:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-05:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-05:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-intro-onco",
        "source:rtg-2026:s-rt:radiologyinfo-igrt"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-05:i5:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-05:i5:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-05:i5:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-05:i5:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-intro-onco",
        "source:rtg-2026:s-rt:radiologyinfo-igrt"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-05:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-intro-onco",
        "source:rtg-2026:s-rt:radiologyinfo-igrt"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-05:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-intro-onco",
        "source:rtg-2026:s-rt:radiologyinfo-igrt"
      ]
    },
    {
      "claimId": "step:rtg-2026:s-rt:aula-05:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:radiologyinfo-igrt",
        "source:rtg-2026:s-rt:radiologyinfo-intro-onco"
      ]
    },
    {
      "claimId": "step:rtg-2026:s-rt:aula-05:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:radiologyinfo-igrt",
        "source:rtg-2026:s-rt:radiologyinfo-intro-onco"
      ]
    },
    {
      "claimId": "step:rtg-2026:s-rt:aula-05:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:radiologyinfo-igrt",
        "source:rtg-2026:s-rt:radiologyinfo-intro-onco"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-05:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-05:c1:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-05:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-05:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-05:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-05:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-05:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-05:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-05:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-05:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-05:c2:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-05:c2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-05:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-05:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-05:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-05:rg:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-05:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-05:rg:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-05:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-05:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-05:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-05:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-05:rt:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-05:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-05:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-05:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-05:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-05:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-igrt"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-06:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-06:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-06:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-06:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-06:i1:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-06:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-06:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-06:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:burnet-2004-volumes"
      ]
    },
    {
      "claimId": "pair:rtg-2026:s-rt:aula-06:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:burnet-2004-volumes"
      ]
    },
    {
      "claimId": "pair:rtg-2026:s-rt:aula-06:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:burnet-2004-volumes"
      ]
    },
    {
      "claimId": "pair:rtg-2026:s-rt:aula-06:i2:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:burnet-2004-volumes"
      ]
    },
    {
      "claimId": "pair:rtg-2026:s-rt:aula-06:i2:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:burnet-2004-volumes"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-06:i2:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:burnet-2004-volumes"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-06:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:burnet-2004-volumes"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-06:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:burnet-2004-volumes"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-06:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:radiologyinfo-linac",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "item:rtg-2026:s-rt:aula-06:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:radiologyinfo-linac",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "item:rtg-2026:s-rt:aula-06:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:radiologyinfo-linac",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "item:rtg-2026:s-rt:aula-06:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:radiologyinfo-linac",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "item:rtg-2026:s-rt:aula-06:i3:5",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:radiologyinfo-linac",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "item:rtg-2026:s-rt:aula-06:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:radiologyinfo-linac",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-06:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:radiologyinfo-linac",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-06:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:radiologyinfo-linac",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-06:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:radiologyinfo-linac",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-06:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-06:i4:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-06:i4:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-06:i4:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-06:i4:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-06:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-06:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-06:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:radiologyinfo-imrt"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-06:i5:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-06:i5:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-06:i5:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:radiologyinfo-imrt"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-06:i5:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-06:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:radiologyinfo-imrt"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-06:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:radiologyinfo-imrt"
      ]
    },
    {
      "claimId": "step:rtg-2026:s-rt:aula-06:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:burnet-2004-volumes",
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:radiologyinfo-linac",
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:radiologyinfo-imrt"
      ]
    },
    {
      "claimId": "step:rtg-2026:s-rt:aula-06:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:burnet-2004-volumes",
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:radiologyinfo-linac",
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:radiologyinfo-imrt"
      ]
    },
    {
      "claimId": "step:rtg-2026:s-rt:aula-06:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:burnet-2004-volumes",
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:radiologyinfo-linac",
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:radiologyinfo-imrt"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-06:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:burnet-2004-volumes"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-06:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-06:c1:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:burnet-2004-volumes"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-06:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-06:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-06:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:burnet-2004-volumes"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-06:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:burnet-2004-volumes"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-06:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-imrt"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-06:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-06:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-06:c2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-06:c2:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-imrt"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-06:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-imrt"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-06:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-imrt"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-06:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:burnet-2004-volumes"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-06:rg:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-06:rg:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:burnet-2004-volumes"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-06:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-06:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-06:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:burnet-2004-volumes"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-06:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:burnet-2004-volumes"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-06:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-06:rt:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-06:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-06:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-06:rt:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-06:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-06:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:inca-radioterapia",
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-07:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-07:i1:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-07:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-07:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-07:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-07:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-07:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-07:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "pair:rtg-2026:s-rt:aula-07:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "pair:rtg-2026:s-rt:aula-07:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "pair:rtg-2026:s-rt:aula-07:i2:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "pair:rtg-2026:s-rt:aula-07:i2:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-07:i2:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-07:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-07:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-07:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-imrt"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-07:i3:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-07:i3:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-07:i3:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-imrt"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-07:i3:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-07:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-imrt"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-07:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-imrt"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-07:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-07:i4:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-07:i4:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-07:i4:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-07:i4:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-07:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-07:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:radiologyinfo-linac"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-07:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-07:i5:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-07:i5:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-07:i5:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-07:i5:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-07:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-07:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "step:rtg-2026:s-rt:aula-07:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac",
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:radiologyinfo-imrt"
      ]
    },
    {
      "claimId": "step:rtg-2026:s-rt:aula-07:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac",
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:radiologyinfo-imrt"
      ]
    },
    {
      "claimId": "step:rtg-2026:s-rt:aula-07:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-linac",
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:radiologyinfo-imrt"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-07:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-imrt"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-07:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-07:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-07:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-07:c1:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-imrt"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-07:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-imrt"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-07:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:radiologyinfo-imrt"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-07:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:iaea-gsr-part3-2014"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-07:c2:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:iaea-gsr-part3-2014"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-07:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-07:c2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-07:c2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-07:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:iaea-gsr-part3-2014"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-07:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:iaea-gsr-part3-2014"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-07:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-07:rg:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-07:rg:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-07:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-07:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-07:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-07:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-07:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-07:rt:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-07:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-07:rt:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-07:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-07:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-07:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-08:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:iaea-gsr-part3-2014"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-08:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-08:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-08:i1:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:iaea-gsr-part3-2014"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-08:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-08:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:iaea-gsr-part3-2014"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-08:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:iaea-gsr-part3-2014"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-08:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "pair:rtg-2026:s-rt:aula-08:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "pair:rtg-2026:s-rt:aula-08:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "pair:rtg-2026:s-rt:aula-08:i2:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "pair:rtg-2026:s-rt:aula-08:i2:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-08:i2:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-08:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-08:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:radiologyinfo-ebt"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-08:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "item:rtg-2026:s-rt:aula-08:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "item:rtg-2026:s-rt:aula-08:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "item:rtg-2026:s-rt:aula-08:i3:5",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "item:rtg-2026:s-rt:aula-08:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "item:rtg-2026:s-rt:aula-08:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-08:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-08:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-08:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-08:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:who-identificacao-paciente-2007"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-08:i4:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-08:i4:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-08:i4:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-08:i4:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:who-identificacao-paciente-2007"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-08:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:who-identificacao-paciente-2007"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-08:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:who-identificacao-paciente-2007"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-08:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-08:i5:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-08:i5:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-08:i5:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-08:i5:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-08:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:s-rt:aula-08:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "step:rtg-2026:s-rt:aula-08:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:iaea-gsr-part3-2014",
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:who-identificacao-paciente-2007",
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "step:rtg-2026:s-rt:aula-08:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:iaea-gsr-part3-2014",
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:who-identificacao-paciente-2007",
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "step:rtg-2026:s-rt:aula-08:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:iaea-gsr-part3-2014",
        "source:rtg-2026:s-rt:radiologyinfo-ebt",
        "source:rtg-2026:s-rt:who-identificacao-paciente-2007",
        "source:rtg-2026:s-rt:inca-radioterapia"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-08:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:who-identificacao-paciente-2007"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-08:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-08:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-08:c1:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:who-identificacao-paciente-2007"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-08:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-08:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:who-identificacao-paciente-2007"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-08:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018",
        "source:rtg-2026:s-rt:who-identificacao-paciente-2007"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-08:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-08:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-08:c2:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-08:c2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-08:c2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-08:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:s-rt:aula-08:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-08:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-08:rg:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-08:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-08:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-08:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-08:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-08:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-08:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-08:rt:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-08:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-08:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:s-rt:aula-08:rt:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-08:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:s-rt:aula-08:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:s-rt:iaea-ssg46-2018"
      ]
    }
  ],
  "wide": {
    "schemaVersion": 1,
    "namespace": "rtg-2026",
    "recovery": [
      {
        "competencyId": "competency:rtg-2026:s-rt:aula-01",
        "hook": "Complete a frase: o sintoma que o paciente me conta eu não avalio, eu levo à...",
        "guided": {
          "id": "recovery-item:rtg-2026:s-rt:aula-01:guiada",
          "competencyIds": [
            "competency:rtg-2026:s-rt:aula-01"
          ],
          "prompt": "Na mesa, Dona Marta conta que tem uma dor nova. O que você faz com essa informação?",
          "options": [
            {
              "id": "option:rtg-2026:s-rt:aula-01:rg:a",
              "label": "Leva à equipe agora, com as palavras dela"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-01:rg:b",
              "label": "Avalia se a dor é grave antes de avisar"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-01:rg:c",
              "label": "Sugere que ela comente na próxima semana"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-01:rg:d",
              "label": "Diz que a dor não tem relação com o feixe"
            }
          ],
          "correctOptionId": "option:rtg-2026:s-rt:aula-01:rg:a",
          "feedback": {
            "correct": "Isso. Relato de sintoma chega à equipe na hora e do jeito que foi dito.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:s-rt:inca-radioterapia"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:s-rt:aula-01:transferencia",
          "competencyIds": [
            "competency:rtg-2026:s-rt:aula-01"
          ],
          "prompt": "Um paciente diz que pensa em faltar às aplicações da semana que vem por causa do trabalho. O que você faz?",
          "options": [
            {
              "id": "option:rtg-2026:s-rt:aula-01:rt:a",
              "label": "Diz que pode faltar, porque basta reagendar"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-01:rt:b",
              "label": "Anota a falta na ficha para poupar a equipe"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-01:rt:c",
              "label": "Escuta e leva o que ele disse à equipe"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-01:rt:d",
              "label": "Avisa que ele será desligado se faltar"
            }
          ],
          "correctOptionId": "option:rtg-2026:s-rt:aula-01:rt:c",
          "feedback": {
            "correct": "Isso. Faltar pode prejudicar o tratamento, e é a equipe quem conversa com ele sobre isso.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:s-rt:inca-radioterapia"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:s-rt:aula-02",
        "hook": "Complete a frase: quando a porta da sala se abre durante a irradiação, o intertravamento faz a irradiação...",
        "guided": {
          "id": "recovery-item:rtg-2026:s-rt:aula-02:guiada",
          "competencyIds": [
            "competency:rtg-2026:s-rt:aula-02"
          ],
          "prompt": "O que o intertravamento da porta faz com a irradiação quando a porta se abre?",
          "options": [
            {
              "id": "option:rtg-2026:s-rt:aula-02:rg:a",
              "label": "Mantém o feixe e acende um aviso no painel"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-02:rg:b",
              "label": "Interrompe a irradiação naquele momento"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-02:rg:c",
              "label": "Reduz a dose programada para a próxima fração"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-02:rg:d",
              "label": "Fecha a porta de novo depois de alguns segundos"
            }
          ],
          "correctOptionId": "option:rtg-2026:s-rt:aula-02:rg:b",
          "feedback": {
            "correct": "Isso. Porta aberta interrompe a irradiação, e o reinício depende do painel.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:s-rt:iaea-ssg46-2018"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:s-rt:aula-02:transferencia",
          "competencyIds": [
            "competency:rtg-2026:s-rt:aula-02"
          ],
          "prompt": "Um colega de outro curso pergunta se a radiação só atinge o DNA de um único jeito. O que a aula sustenta?",
          "options": [
            {
              "id": "option:rtg-2026:s-rt:aula-02:rt:a",
              "label": "Também por radicais formados da água"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-02:rt:b",
              "label": "A radiação não alcança o DNA, só a membrana"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-02:rt:c",
              "label": "A lesão só aparece em células em repouso"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-02:rt:d",
              "label": "O DNA só é lesado quando há contraste"
            }
          ],
          "correctOptionId": "option:rtg-2026:s-rt:aula-02:rt:a",
          "feedback": {
            "correct": "Isso. Além de lesar o DNA, a radiação forma radicais reativos a partir da água, e eles também causam lesões.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:s-rt:boustani-2019-radiobiologia"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:s-rt:aula-03",
        "hook": "Complete a frase: na braquiterapia de alta taxa de dose, a fonte fica guardada no...",
        "guided": {
          "id": "recovery-item:rtg-2026:s-rt:aula-03:guiada",
          "competencyIds": [
            "competency:rtg-2026:s-rt:aula-03"
          ],
          "prompt": "Onde fica guardada a fonte de irídio-192 na braquiterapia de alta taxa de dose?",
          "options": [
            {
              "id": "option:rtg-2026:s-rt:aula-03:rg:a",
              "label": "No cabeçote do acelerador linear"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-03:rg:b",
              "label": "No aparelho de pós-carregamento remoto"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-03:rg:c",
              "label": "Nos cateteres, antes de o paciente chegar"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-03:rg:d",
              "label": "Na mesa, junto com os lasers da sala"
            }
          ],
          "correctOptionId": "option:rtg-2026:s-rt:aula-03:rg:b",
          "feedback": {
            "correct": "Isso. Esse aparelho guarda a fonte e a envia aos cateteres na hora da aplicação.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:s-rt:radiologyinfo-brachy"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:s-rt:aula-03:transferencia",
          "competencyIds": [
            "competency:rtg-2026:s-rt:aula-03"
          ],
          "prompt": "Um paciente da braquiterapia de alta taxa de dose diz que tem medo de ficar sozinho na sala. O que está correto dizer a ele?",
          "options": [
            {
              "id": "option:rtg-2026:s-rt:aula-03:rt:a",
              "label": "Um profissional de radioterapia fica ao lado dele durante a aplicação"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-03:rt:b",
              "label": "A aplicação é tão rápida que nem dá para sentir medo"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-03:rt:c",
              "label": "A família pode entrar, porque não há feixe externo"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-03:rt:d",
              "label": "A equipe o vê e o ouve, e ele pode falar com ela"
            }
          ],
          "correctOptionId": "option:rtg-2026:s-rt:aula-03:rt:d",
          "feedback": {
            "correct": "Isso. Ele fica só na sala, mas a equipe vê, ouve e conversa com ele por microfone.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:s-rt:radiologyinfo-brachy",
            "source:rtg-2026:s-rt:inca-radioterapia",
            "source:rtg-2026:s-rt:iaea-ssg46-2018"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:s-rt:aula-04",
        "hook": "Complete a frase: se a máscara não encaixa como na simulação, eu não adapto, eu...",
        "guided": {
          "id": "recovery-item:rtg-2026:s-rt:aula-04:guiada",
          "competencyIds": [
            "competency:rtg-2026:s-rt:aula-04"
          ],
          "prompt": "A máscara de Seu Jorge não fecha como de costume. Qual é a sua ação?",
          "options": [
            {
              "id": "option:rtg-2026:s-rt:aula-04:rg:a",
              "label": "Aperta as travas até ela fechar"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-04:rg:b",
              "label": "Afrouxa um pouco a máscara e segue com o preparo"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-04:rg:c",
              "label": "Para e chama o profissional de radioterapia para conferir"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-04:rg:d",
              "label": "Pede que ele fique bem parado"
            }
          ],
          "correctOptionId": "option:rtg-2026:s-rt:aula-04:rg:c",
          "feedback": {
            "correct": "Isso. O que não encaixa como na simulação vai para a equipe antes de qualquer outro passo.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:s-rt:radiologyinfo-ebt"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:s-rt:aula-04:transferencia",
          "competencyIds": [
            "competency:rtg-2026:s-rt:aula-04"
          ],
          "prompt": "Na sala de simulação, uma colega pergunta por que tiraram fotos de Dona Marta na posição de tratamento. O que você responde?",
          "options": [
            {
              "id": "option:rtg-2026:s-rt:aula-04:rt:a",
              "label": "As fotos ficam como referência da posição"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-04:rt:b",
              "label": "As fotos servem para o laudo da tomografia"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-04:rt:c",
              "label": "As fotos mostram quanto o tumor diminuiu"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-04:rt:d",
              "label": "As fotos substituem a tatuagem e a tinta"
            }
          ],
          "correctOptionId": "option:rtg-2026:s-rt:aula-04:rt:a",
          "feedback": {
            "correct": "Isso. Elas ajudam a equipe a repetir a mesma posição nas próximas aplicações.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:s-rt:radiologyinfo-ebt"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:s-rt:aula-05",
        "hook": "Complete a frase: se eu noto uma diferença na imagem do dia, eu digo o que vi e...",
        "guided": {
          "id": "recovery-item:rtg-2026:s-rt:aula-05:guiada",
          "competencyIds": [
            "competency:rtg-2026:s-rt:aula-05"
          ],
          "prompt": "Você nota uma diferença entre a imagem do dia e a de referência. O que completa a sua ação?",
          "options": [
            {
              "id": "option:rtg-2026:s-rt:aula-05:rg:a",
              "label": "Espero o fim da sessão para comentar"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-05:rg:b",
              "label": "Corrijo a posição do paciente pelo painel de controle"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-05:rg:c",
              "label": "Peço ao profissional de radioterapia que reveja a imagem"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-05:rg:d",
              "label": "Anoto na ficha que a imagem está errada"
            }
          ],
          "correctOptionId": "option:rtg-2026:s-rt:aula-05:rg:c",
          "feedback": {
            "correct": "Isso. Você não conclui: diz o que viu, e a comparação fica com quem responde por ela.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:s-rt:radiologyinfo-igrt"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:s-rt:aula-05:transferencia",
          "competencyIds": [
            "competency:rtg-2026:s-rt:aula-05"
          ],
          "prompt": "Durante a imagem do dia, o profissional de radioterapia pede pelo microfone que o paciente prenda a respiração. Duda pergunta o motivo. O que a aula sustenta?",
          "options": [
            {
              "id": "option:rtg-2026:s-rt:aula-05:rt:a",
              "label": "Esse pedido pode fazer parte da aquisição"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-05:rt:b",
              "label": "Prender o ar diminui a dose total prescrita"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-05:rt:c",
              "label": "Serve para saber se o paciente está ouvindo"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-05:rt:d",
              "label": "É o sinal de que a aplicação terminou"
            }
          ],
          "correctOptionId": "option:rtg-2026:s-rt:aula-05:rt:a",
          "feedback": {
            "correct": "Isso. Segurar a respiração pode ser pedido enquanto as imagens são adquiridas, e quem conduz é o profissional de radioterapia.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:s-rt:radiologyinfo-igrt"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:s-rt:aula-06",
        "hook": "Complete a frase: GTV é o que se vê; CTV soma margem para doença microscópica; PTV soma margem para...",
        "guided": {
          "id": "recovery-item:rtg-2026:s-rt:aula-06:guiada",
          "competencyIds": [
            "competency:rtg-2026:s-rt:aula-06"
          ],
          "prompt": "Qual palavra completa a frase sobre o PTV?",
          "options": [
            {
              "id": "option:rtg-2026:s-rt:aula-06:rg:a",
              "label": "Dose prescrita"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-06:rg:b",
              "label": "Incertezas"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-06:rg:c",
              "label": "Frações diárias"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-06:rg:d",
              "label": "Novas imagens"
            }
          ],
          "correctOptionId": "option:rtg-2026:s-rt:aula-06:rg:b",
          "feedback": {
            "correct": "Isso. A margem do PTV existe por causa das incertezas de planejamento e de entrega.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:s-rt:burnet-2004-volumes"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:s-rt:aula-06:transferencia",
          "competencyIds": [
            "competency:rtg-2026:s-rt:aula-06"
          ],
          "prompt": "Um colega pede ajuda: 'Faz para mim a conta da dose total da Dona Marta, é só multiplicar.' O que você faz?",
          "options": [
            {
              "id": "option:rtg-2026:s-rt:aula-06:rt:a",
              "label": "Faz a conta, porque é só uma multiplicação"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-06:rt:b",
              "label": "Faz a conta, mas confere com a do colega"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-06:rt:c",
              "label": "Pede o plano dela para olhar como é feito"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-06:rt:d",
              "label": "Não faz, e leva a dúvida à física médica"
            }
          ],
          "correctOptionId": "option:rtg-2026:s-rt:aula-06:rt:d",
          "feedback": {
            "correct": "Isso. Se há uma dúvida sobre dose, ela é da física médica. Aqui você usa os nomes, sem fazer conta.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:s-rt:inca-radioterapia",
            "source:rtg-2026:s-rt:iaea-ssg46-2018"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:s-rt:aula-07",
        "hook": "Complete a frase: teste de controle que falhou significa parar e...",
        "guided": {
          "id": "recovery-item:rtg-2026:s-rt:aula-07:guiada",
          "competencyIds": [
            "competency:rtg-2026:s-rt:aula-07"
          ],
          "prompt": "O teste diário de segurança falhou. Qual é a sua parte nisso?",
          "options": [
            {
              "id": "option:rtg-2026:s-rt:aula-07:rg:a",
              "label": "Refazer até o número ficar aceitável"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-07:rg:b",
              "label": "Avisar o profissional de radioterapia e a física médica"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-07:rg:c",
              "label": "Anotar para contar no fim do plantão"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-07:rg:d",
              "label": "Liberar a sala de tratamento após um intervalo"
            }
          ],
          "correctOptionId": "option:rtg-2026:s-rt:aula-07:rg:b",
          "feedback": {
            "correct": "Isso. Parar e avisar: quem responde pelo aparelho decide o próximo passo.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:s-rt:iaea-ssg46-2018"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:s-rt:aula-07:transferencia",
          "competencyIds": [
            "competency:rtg-2026:s-rt:aula-07"
          ],
          "prompt": "Durante um teste sem paciente, o profissional de radioterapia mostra que o botão de emergência de uma das paredes não interrompeu o aparelho. Um colega diz: 'Tem outros botões, dá para usar a sala.' O que a aula sustenta?",
          "options": [
            {
              "id": "option:rtg-2026:s-rt:aula-07:rt:a",
              "label": "Os outros botões bastam até a manutenção"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-07:rt:b",
              "label": "A anotação basta até a auditoria externa"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-07:rt:c",
              "label": "Fica sem uso até o conserto"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-07:rt:d",
              "label": "A porta fechada compensa o botão com defeito"
            }
          ],
          "correctOptionId": "option:rtg-2026:s-rt:aula-07:rt:c",
          "feedback": {
            "correct": "Isso. Defeito de segurança ou desvio grande tira o equipamento de uso até o conserto e a liberação pela física. Cabe à equipe conduzir.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:s-rt:iaea-ssg46-2018"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:s-rt:aula-08",
        "hook": "Complete a frase: se algo não bate, eu paro e chamo...",
        "guided": {
          "id": "recovery-item:rtg-2026:s-rt:aula-08:guiada",
          "competencyIds": [
            "competency:rtg-2026:s-rt:aula-08"
          ],
          "prompt": "Dentro da ordem ensinada, quem você chama logo depois de parar?",
          "options": [
            {
              "id": "option:rtg-2026:s-rt:aula-08:rg:a",
              "label": "Quem conduz a sessão"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-08:rg:b",
              "label": "Outro colega de turma"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-08:rg:c",
              "label": "O paciente na mesa"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-08:rg:d",
              "label": "A recepção do setor"
            }
          ],
          "correctOptionId": "option:rtg-2026:s-rt:aula-08:rg:a",
          "feedback": {
            "correct": "Isso. Quem conduz a sessão recebe a informação e aciona o restante da equipe, se preciso.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:s-rt:iaea-ssg46-2018"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:s-rt:aula-08:transferencia",
          "competencyIds": [
            "competency:rtg-2026:s-rt:aula-08"
          ],
          "prompt": "Um colega pede que você assine que viu uma conferência que você não acompanhou: 'É só para a ficha ficar completa.' O que você faz?",
          "options": [
            {
              "id": "option:rtg-2026:s-rt:aula-08:rt:a",
              "label": "Assina, porque confia no que o colega fez"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-08:rt:b",
              "label": "Assina a lápis para poder apagar a assinatura se precisar"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-08:rt:c",
              "label": "Pede para ele assinar no seu lugar"
            },
            {
              "id": "option:rtg-2026:s-rt:aula-08:rt:d",
              "label": "Não assina. Leva o pedido ao profissional de radioterapia"
            }
          ],
          "correctOptionId": "option:rtg-2026:s-rt:aula-08:rt:d",
          "feedback": {
            "correct": "Isso. Você não registra o que não viu, e o pedido fica às claras para quem responde pelo turno.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:s-rt:iaea-ssg46-2018"
          ]
        }
      }
    ]
  },
  "schemaRefs": {
    "activity": "learning-activity.v2",
    "checkpoint": "unit-checkpoint.v1",
    "batch": "production-batch.v1"
  },
  "media": [],
  "approvals": [
    {
      "schemaVersion": 1,
      "gate": "technical",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "efa8826c19ac21873cc5f68f95b75f43a8d8c7c36a0bd3313aceb3f68aabf2d9"
    },
    {
      "schemaVersion": 1,
      "gate": "editorial",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "efa8826c19ac21873cc5f68f95b75f43a8d8c7c36a0bd3313aceb3f68aabf2d9"
    },
    {
      "schemaVersion": 1,
      "gate": "accessibility",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "efa8826c19ac21873cc5f68f95b75f43a8d8c7c36a0bd3313aceb3f68aabf2d9"
    },
    {
      "schemaVersion": 1,
      "gate": "rights",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "efa8826c19ac21873cc5f68f95b75f43a8d8c7c36a0bd3313aceb3f68aabf2d9"
    },
    {
      "schemaVersion": 1,
      "gate": "schema",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "efa8826c19ac21873cc5f68f95b75f43a8d8c7c36a0bd3313aceb3f68aabf2d9"
    },
    {
      "schemaVersion": 1,
      "gate": "product",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "efa8826c19ac21873cc5f68f95b75f43a8d8c7c36a0bd3313aceb3f68aabf2d9"
    }
  ],
  "promotedAt": "2026-11-06T00:00:00.000Z",
  "promotionRef": "ADR-2026-11-05-delegacao-de-decisao-e-producao-ampla"
};
