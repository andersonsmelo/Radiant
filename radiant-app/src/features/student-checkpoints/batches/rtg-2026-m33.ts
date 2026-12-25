// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { ProductionBatchV1 } from '../ProductionBatch';

export const RTG_2026_M33: ProductionBatchV1 = {
  "schemaVersion": 1,
  "state": "promoted",
  "batchId": "batch:rtg-2026:m33",
  "materialSha256": "f3f5ca42552c8295af24e66f20cbc10343e7a0381086dee7e897d1a36e490e67",
  "trackId": "track:rtg-2026:m33",
  "unitId": "unit:rtg-2026:m33",
  "contentVersion": "rtg-2026-m33-v1",
  "competencyIds": [
    "competency:rtg-2026:m33:aula-01",
    "competency:rtg-2026:m33:aula-02",
    "competency:rtg-2026:m33:aula-03",
    "competency:rtg-2026:m33:aula-04",
    "competency:rtg-2026:m33:aula-05",
    "competency:rtg-2026:m33:aula-06",
    "competency:rtg-2026:m33:aula-07"
  ],
  "sources": [
    {
      "id": "source:rtg-2026:m33:hist",
      "title": "Introductory Statistics 2e, 2.2 Histograms, Frequency Polygons, and Time Series Graphs",
      "publisher": "OpenStax",
      "url": "https://openstax.org/books/introductory-statistics-2e/pages/2-2-histograms-frequency-polygons-and-time-series-graphs",
      "accessedAt": "2026-12-23",
      "use": "factual-reference",
      "licenseNote": "Consulta factual, exemplos próprios."
    },
    {
      "id": "source:rtg-2026:m33:center",
      "title": "Introductory Statistics 2e, 2.5 Measures of the Center of the Data",
      "publisher": "OpenStax",
      "url": "https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data",
      "accessedAt": "2026-12-23",
      "use": "factual-reference",
      "licenseNote": "Consulta factual, exemplos próprios."
    },
    {
      "id": "source:rtg-2026:m33:location",
      "title": "Introductory Statistics 2e, 2 3 measures of the location of the data",
      "publisher": "OpenStax",
      "url": "https://openstax.org/books/introductory-statistics-2e/pages/2-3-measures-of-the-location-of-the-data",
      "accessedAt": "2026-12-23",
      "use": "factual-reference",
      "licenseNote": "Consulta factual com exemplos autorais."
    },
    {
      "id": "source:rtg-2026:m33:spread",
      "title": "Introductory Statistics 2e, 2 7 measures of the spread of the data",
      "publisher": "OpenStax",
      "url": "https://openstax.org/books/introductory-statistics-2e/pages/2-7-measures-of-the-spread-of-the-data",
      "accessedAt": "2026-12-23",
      "use": "factual-reference",
      "licenseNote": "Consulta factual com exemplos autorais."
    }
  ],
  "activities": [
    {
      "id": "activity:rtg-2026:m33:aula-01",
      "competencyIds": [
        "competency:rtg-2026:m33:aula-01"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m33-v1",
        "sourceIds": [
          "source:rtg-2026:m33:hist",
          "source:rtg-2026:m33:center"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m33:aula-01:abertura",
          "role": "hook",
          "payload": {
            "title": "Onde está a mediana?",
            "body": "Hoje você vai conseguir localizar a mediana mesmo quando o pico do histograma fica longe dela.",
            "dialogue": {
              "setting": "Estação de análise",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "O pico sempre marca o meio?"
                },
                {
                  "speaker": "lia",
                  "text": "Vou abrir o histograma e a lista dos mesmos pixels lado a lado."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m33:aula-01:conceito",
          "role": "concept",
          "payload": {
            "title": "Onde está a mediana?",
            "body": "As barras contam pixels por faixa. Com uma barra por valor, a mais alta indica a moda. Para achar a mediana, ordene sem apagar repetições. Em 2, 2, 5, 7, 9, o terceiro valor é 5. Com duas posições centrais, tire a média delas. A amplitude é a diferença entre os extremos.",
            "keyPoints": [
              "Com uma barra por valor, a mais alta indica a moda.",
              "A amplitude é a diferença entre os extremos."
            ],
            "visual": "histograma-e-lut"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-01:i1",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-01"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Na estação da M22, você lê 8, 4, 24, 4 e 11 em cinco pixels. Qual valor forma o pico do histograma se cada valor tem sua própria barra?"
            },
            "help": "Procure a leitura que aparece duas vezes.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "O 4 aparece duas vezes e ganha em frequência.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Na estação da M22, você lê 8, 4, 24, 4 e 11 em cinco pixels. Qual valor forma o pico do histograma se cada valor tem sua própria barra?",
              "options": [
                {
                  "id": "option:rtg-2026:m33:aula-01:i1:a",
                  "label": "4",
                  "explanation": "O 4 aparece duas vezes e ganha em frequência."
                },
                {
                  "id": "option:rtg-2026:m33:aula-01:i1:b",
                  "label": "20",
                  "explanation": "Subtrair 4 de 24 mede a dispersão, não a frequência."
                },
                {
                  "id": "option:rtg-2026:m33:aula-01:i1:c",
                  "label": "24",
                  "explanation": "O 24 está mais à direita, mas só ocorre uma vez."
                },
                {
                  "id": "option:rtg-2026:m33:aula-01:i1:d",
                  "label": "8",
                  "explanation": "O 8 fica no centro da lista ordenada, mas não se repete."
                }
              ],
              "correctOptionId": "option:rtg-2026:m33:aula-01:i1:a"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-01:i2",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-01"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Duda está apagando entradas iguais da planilha. Como isso afeta o meio da fila?"
            },
            "help": "Dois pixels podem registrar o mesmo sinal.",
            "type": "conversation",
            "feedback": {
              "correct": "Você contou as duas ocorrências antes de achar o centro.",
              "incorrect": "Riscar uma repetição mudaria a posição de todos os pixels seguintes."
            },
            "payload": {
              "prompt": "Duda está apagando entradas iguais da planilha. Como isso afeta o meio da fila?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m33:aula-01:i2:1",
                  "line": "Posso apagar os repetidos?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m33:aula-01:i2:1a",
                      "label": "Conte cada pixel.",
                      "reply": "Então vou manter as cinco células da planilha."
                    },
                    {
                      "id": "option:rtg-2026:m33:aula-01:i2:1b",
                      "label": "Guarde só uma cópia de cada valor.",
                      "reply": "Se eu apagar um 2, a fila perde um pixel e muda de tamanho."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m33:aula-01:i2:1a"
                },
                {
                  "id": "turn:rtg-2026:m33:aula-01:i2:2",
                  "line": "Li 9, 5, 25, 5 e 12 na tela. Depois de ordenar, que valor fica no meio?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m33:aula-01:i2:2a",
                      "label": "25",
                      "reply": "O último lugar da fila ordenada cabe a 25."
                    },
                    {
                      "id": "option:rtg-2026:m33:aula-01:i2:2b",
                      "label": "9",
                      "reply": "Na ordem crescente, o terceiro pixel vale 9."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m33:aula-01:i2:2b"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-01:i3",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-01"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: O relatório mostra 11, 7, 27, 7 e 14. Que número vai em cada campo do resumo?"
            },
            "help": "Separe o mais frequente do último da fila.",
            "type": "matching",
            "feedback": {
              "correct": "Cada campo responde a uma pergunta diferente sobre a mesma fila.",
              "incorrect": "Compare o número mais comum com o que tem dois vizinhos de cada lado."
            },
            "payload": {
              "prompt": "O relatório mostra 11, 7, 27, 7 e 14. Que número vai em cada campo do resumo?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m33:aula-01:i3:1",
                  "left": "Moda",
                  "right": "7"
                },
                {
                  "id": "pair:rtg-2026:m33:aula-01:i3:2",
                  "left": "Mediana",
                  "right": "11"
                },
                {
                  "id": "pair:rtg-2026:m33:aula-01:i3:3",
                  "left": "Máximo",
                  "right": "27"
                },
                {
                  "id": "pair:rtg-2026:m33:aula-01:i3:4",
                  "left": "Amplitude",
                  "right": "20"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-01:i4",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-01"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Classificação: Ao conferir os pixels 12, 8, 28, 8 e 15, quais anotações de Lia você manteria e quais corrigiria?"
            },
            "help": "Confira a amplitude pela distância entre os extremos.",
            "type": "categorize",
            "feedback": {
              "correct": "O centro vale 12 mesmo com o pico em 8.",
              "incorrect": "Na fila 8, 8, 12, 15, 28, a amplitude é 28 menos 8."
            },
            "payload": {
              "prompt": "Ao conferir os pixels 12, 8, 28, 8 e 15, quais anotações de Lia você manteria e quais corrigiria?",
              "categories": [
                {
                  "id": "group:rtg-2026:m33:aula-01:i4:a",
                  "label": "Compatível"
                },
                {
                  "id": "group:rtg-2026:m33:aula-01:i4:b",
                  "label": "Divergente"
                }
              ],
              "items": [
                {
                  "id": "item:rtg-2026:m33:aula-01:i4:4",
                  "label": "Amplitude = 8",
                  "categoryId": "group:rtg-2026:m33:aula-01:i4:b"
                },
                {
                  "id": "item:rtg-2026:m33:aula-01:i4:3",
                  "label": "Máximo = 28",
                  "categoryId": "group:rtg-2026:m33:aula-01:i4:a"
                },
                {
                  "id": "item:rtg-2026:m33:aula-01:i4:2",
                  "label": "Mediana = 12",
                  "categoryId": "group:rtg-2026:m33:aula-01:i4:a"
                },
                {
                  "id": "item:rtg-2026:m33:aula-01:i4:1",
                  "label": "Moda = 12",
                  "categoryId": "group:rtg-2026:m33:aula-01:i4:b"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-01:i5",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-01"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Animação explicativa: Como encontrar o cubo central ao desfazer a pilha sem perder uma leitura?"
            },
            "help": "Siga os dois cubos escuros de valor 40.",
            "type": "explainer",
            "feedback": {
              "correct": "Entre os dois 10 e os valores 17 e 30 fica o 14.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Como encontrar o cubo central ao desfazer a pilha sem perder uma leitura?",
              "videoId": "mediana-em-fila",
              "question": "Outra região da imagem deu 14, 10, 30, 10 e 17. Qual é a mediana ali?",
              "options": [
                {
                  "id": "option:rtg-2026:m33:aula-01:i5:a",
                  "label": "30",
                  "explanation": "O 30 só chegaria ao centro se houvesse dois valores maiores."
                },
                {
                  "id": "option:rtg-2026:m33:aula-01:i5:b",
                  "label": "10",
                  "explanation": "O pico em 10 mostra a moda, mas o terceiro lugar ainda está livre."
                },
                {
                  "id": "option:rtg-2026:m33:aula-01:i5:c",
                  "label": "14",
                  "explanation": "Entre os dois 10 e os valores 17 e 30 fica o 14."
                },
                {
                  "id": "option:rtg-2026:m33:aula-01:i5:d",
                  "label": "20",
                  "explanation": "O intervalo mede 20, mas nenhum pixel do recorte tem esse valor."
                }
              ],
              "correctOptionId": "option:rtg-2026:m33:aula-01:i5:c",
              "steps": [
                {
                  "id": "frame:rtg-2026:m33:aula-01:i5:1",
                  "caption": "O tom mais escuro aparece duas vezes.",
                  "description": "Dois cubos escuros empilhados ficam atrás do disco 40. À direita, em fila, três cubos cada vez mais claros têm os discos 90, 150 e 220."
                },
                {
                  "id": "frame:rtg-2026:m33:aula-01:i5:2",
                  "caption": "Na fila ordenada, cada cubo ocupa um lugar, inclusive o segundo 40.",
                  "description": "Cinco cubos de bordas azuis em fila, do mais escuro ao mais claro. Cada um tem um disco à frente: 40, 40, 90, 150 e 220."
                },
                {
                  "id": "frame:rtg-2026:m33:aula-01:i5:3",
                  "caption": "O 90 é a mediana. Há dois cubos de cada lado.",
                  "description": "O cubo central e o disco 90 estão em âmbar, e uma moldura contorna o cubo. De cada lado, sob o número 2, uma chave azul reúne dois cubos: 40 e 40, 150 e 220."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m33:aula-01:fecho",
          "role": "closing",
          "payload": {
            "title": "Onde está a mediana?",
            "body": "A barra mais alta responde a “qual valor aparece mais?”. Para achar o meio, conte todos os pixels em ordem, inclusive os repetidos.",
            "tone": "positive"
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:m33:aula-02",
      "competencyIds": [
        "competency:rtg-2026:m33:aula-02"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m33-v1",
        "sourceIds": [
          "source:rtg-2026:m33:center"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m33:aula-02:abertura",
          "role": "hook",
          "payload": {
            "title": "Um extremo distante",
            "body": "Hoje você vai conseguir prever quanto a média muda ao deslocar o maior valor.",
            "dialogue": {
              "setting": "Estação de análise",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "Um pixel mudou. Preciso refazer todas as contas?"
                },
                {
                  "speaker": "lia",
                  "text": "Guarde a leitura anterior. Assim podemos ver quanto o grupo mudou."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m33:aula-02:conceito",
          "role": "concept",
          "payload": {
            "title": "Um extremo distante",
            "body": "Imagine três pixels iguais. Um sobe e continua no extremo superior do histograma. A soma ganha todo o aumento. A média ganha apenas um terço, pois dividimos a soma por três. A mediana fica no valor dos dois pixels intactos. Confira se a mudança preserva a ordem antes de generalizar.",
            "keyPoints": [
              "Uma alteração isolada muda a soma pelo valor inteiro da diferença.",
              "Confira se a mudança preserva a ordem antes de generalizar."
            ],
            "visual": "histograma-e-lut"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-02:i1",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-02"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Três pixels valiam 4 no teste de ontem. Hoje um saltou para 28 e os outros ficaram iguais. Qual máximo a estação mostra agora?"
            },
            "help": "Leia a ponta direita do histograma de hoje.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "A leitura de 28 ultrapassa as duas que ficaram em 4.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Três pixels valiam 4 no teste de ontem. Hoje um saltou para 28 e os outros ficaram iguais. Qual máximo a estação mostra agora?",
              "options": [
                {
                  "id": "option:rtg-2026:m33:aula-02:i1:a",
                  "label": "12",
                  "explanation": "A média de 12 dilui o pico entre três pixels."
                },
                {
                  "id": "option:rtg-2026:m33:aula-02:i1:b",
                  "label": "28",
                  "explanation": "A leitura de 28 ultrapassa as duas que ficaram em 4."
                },
                {
                  "id": "option:rtg-2026:m33:aula-02:i1:c",
                  "label": "4",
                  "explanation": "Quatro ainda é a mediana, mas perdeu o posto de máximo."
                },
                {
                  "id": "option:rtg-2026:m33:aula-02:i1:d",
                  "label": "8",
                  "explanation": "O aumento médio de 8 não é o novo sinal de pico."
                }
              ],
              "correctOptionId": "option:rtg-2026:m33:aula-02:i1:b"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-02:i2",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-02"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Duda viu um único pico se deslocar no teste. Como você explicaria o efeito na média?"
            },
            "help": "Distribua o acréscimo por todos os pixels da região.",
            "type": "conversation",
            "feedback": {
              "correct": "O pixel ganhou 30 e a média passou de 5 a 15.",
              "incorrect": "Some os dois sinais de 5 ao de 35 antes de repartir o total."
            },
            "payload": {
              "prompt": "Duda viu um único pico se deslocar no teste. Como você explicaria o efeito na média?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m33:aula-02:i2:1",
                  "line": "A média ganha todo o aumento?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m33:aula-02:i2:1a",
                      "label": "Some o aumento inteiro à média inicial.",
                      "reply": "O ganho inteiro iria para a soma. Há três pixels para dividir esse ganho."
                    },
                    {
                      "id": "option:rtg-2026:m33:aula-02:i2:1b",
                      "label": "Divida o ganho por três.",
                      "reply": "Vou repartir a diferença entre os três."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m33:aula-02:i2:1b"
                },
                {
                  "id": "turn:rtg-2026:m33:aula-02:i2:2",
                  "line": "Cada pixel valia 5 e um deles passou a 35. Que média escrevo agora?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m33:aula-02:i2:2a",
                      "label": "15",
                      "reply": "A soma final é 45. Dividida por três dá 15."
                    },
                    {
                      "id": "option:rtg-2026:m33:aula-02:i2:2b",
                      "label": "10",
                      "reply": "A média passa de 5 a 15, uma alta de 10."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m33:aula-02:i2:2a"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-02:i3",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-02"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: Na segunda leitura, um dos três pixels de valor 7 passou a 49. Como ficam os indicadores da bancada?"
            },
            "help": "Calcule a média nova antes de medir o aumento.",
            "type": "matching",
            "feedback": {
              "correct": "O pico saltou de 7 a 49 sem tirar o segundo 7 do centro.",
              "incorrect": "Cuidado com a diferença entre chegar a 21 e subir 14."
            },
            "payload": {
              "prompt": "Na segunda leitura, um dos três pixels de valor 7 passou a 49. Como ficam os indicadores da bancada?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m33:aula-02:i3:1",
                  "left": "Máximo final",
                  "right": "49"
                },
                {
                  "id": "pair:rtg-2026:m33:aula-02:i3:2",
                  "left": "Média final",
                  "right": "21"
                },
                {
                  "id": "pair:rtg-2026:m33:aula-02:i3:3",
                  "left": "Aumento da média",
                  "right": "14"
                },
                {
                  "id": "pair:rtg-2026:m33:aula-02:i3:4",
                  "left": "Mediana final",
                  "right": "7"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-02:i4",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-02"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Rodada rápida: Os três sensores marcavam 8. Só o último passou a 56. Quais conclusões do relatório resistem à conferência?"
            },
            "help": "Ainda há duas leituras no nível inicial.",
            "type": "blitz",
            "feedback": {
              "correct": "O extremo mudou a soma, mas a segunda posição resistiu.",
              "incorrect": "Refaça a fila com dois 8 e apenas um 56."
            },
            "payload": {
              "prompt": "Os três sensores marcavam 8. Só o último passou a 56. Quais conclusões do relatório resistem à conferência?",
              "statements": [
                {
                  "id": "statement:rtg-2026:m33:aula-02:i4:1",
                  "text": "Máximo final = 24.",
                  "isTrue": false,
                  "explanation": "A média de 24 fica abaixo do sinal isolado de 56."
                },
                {
                  "id": "statement:rtg-2026:m33:aula-02:i4:2",
                  "text": "Média final = 24.",
                  "isTrue": true,
                  "explanation": "As duas leituras de 8 e a de 56 somam 72 para três pixels."
                },
                {
                  "id": "statement:rtg-2026:m33:aula-02:i4:3",
                  "text": "Aumento da média = 16.",
                  "isTrue": true,
                  "explanation": "A média terminou 16 acima dos 8 originais."
                },
                {
                  "id": "statement:rtg-2026:m33:aula-02:i4:4",
                  "text": "Mediana final = 56.",
                  "isTrue": false,
                  "explanation": "Ordenar mantém o segundo 8 no meio, antes do 56."
                },
                {
                  "id": "statement:rtg-2026:m33:aula-02:i4:5",
                  "text": "Média final = 16.",
                  "isTrue": false,
                  "explanation": "Os 16 medem só a alta, falta somar a base de 8."
                },
                {
                  "id": "statement:rtg-2026:m33:aula-02:i4:6",
                  "text": "Máximo final = 56.",
                  "isTrue": true,
                  "explanation": "O sinal alterado passou a liderar a fila em valor."
                }
              ],
              "passCount": 5
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-02:i5",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-02"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Ordenação: Em cada ensaio da bancada, a seta separa as leituras antigas das novas. Como ficam os ensaios da menor para a maior média final?"
            },
            "help": "Compare as somas à direita das setas, todas com três parcelas.",
            "type": "ordering",
            "feedback": {
              "correct": "Média final · 6 < 8 < 9 < 12.",
              "incorrect": "Some os três valores finais e divida por três. O maior extremo isolado não determina a média."
            },
            "payload": {
              "prompt": "Em cada ensaio da bancada, a seta separa as leituras antigas das novas. Como ficam os ensaios da menor para a maior média final?",
              "items": [
                {
                  "id": "item:rtg-2026:m33:aula-02:i5:4",
                  "label": "5, 5, 5 → 5, 5, 26"
                },
                {
                  "id": "item:rtg-2026:m33:aula-02:i5:2",
                  "label": "2, 2, 2 → 2, 2, 20"
                },
                {
                  "id": "item:rtg-2026:m33:aula-02:i5:3",
                  "label": "7, 7, 7 → 7, 7, 13"
                },
                {
                  "id": "item:rtg-2026:m33:aula-02:i5:1",
                  "label": "4, 4, 4 → 4, 4, 10"
                }
              ],
              "correctOrder": [
                "item:rtg-2026:m33:aula-02:i5:1",
                "item:rtg-2026:m33:aula-02:i5:2",
                "item:rtg-2026:m33:aula-02:i5:3",
                "item:rtg-2026:m33:aula-02:i5:4"
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m33:aula-02:fecho",
          "role": "closing",
          "payload": {
            "title": "Um extremo distante",
            "body": "Um ponto distante mexeu na média e deixou a mediana no lugar. Na próxima leitura, procure qual posição mudou antes de interpretar o resumo.",
            "tone": "positive"
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:m33:aula-03",
      "competencyIds": [
        "competency:rtg-2026:m33:aula-03"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m33-v1",
        "sourceIds": [
          "source:rtg-2026:m33:spread",
          "source:rtg-2026:m33:center"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m33:aula-03:abertura",
          "role": "hook",
          "payload": {
            "title": "Mesma média, outra dispersão",
            "body": "Hoje você vai conseguir comparar amplitudes de regiões com média igual.",
            "dialogue": {
              "setting": "Estação de análise",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "As médias coincidem. E as larguras?"
                },
                {
                  "speaker": "lia",
                  "text": "Vamos alinhar os dois histogramas no mesmo eixo."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m33:aula-03:conceito",
          "role": "concept",
          "payload": {
            "title": "Mesma média, outra dispersão",
            "body": "Duas regiões podem ter o mesmo centro e ocupar larguras diferentes no histograma. Subtraia o mínimo do máximo em cada região. Compare as amplitudes pela diferença ou pela razão, se o divisor for positivo. Um único extremo pode alargar o intervalo.",
            "keyPoints": [
              "Subtraia o mínimo do máximo em cada região.",
              "Um único extremo pode alargar o intervalo."
            ],
            "visual": "histograma-e-lut"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-03:i1",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-03"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: No teste de ruído, A deu 46, 50 e 54 e B deu 38, 50 e 62. Quanto mede a amplitude de A?"
            },
            "help": "Cubra a coluna B e subtraia os extremos de A.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "De 46 a 54 cabem oito unidades de sinal.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "No teste de ruído, A deu 46, 50 e 54 e B deu 38, 50 e 62. Quanto mede a amplitude de A?",
              "options": [
                {
                  "id": "option:rtg-2026:m33:aula-03:i1:a",
                  "label": "3",
                  "explanation": "Três compara B com A por divisão, sem medir A."
                },
                {
                  "id": "option:rtg-2026:m33:aula-03:i1:b",
                  "label": "16",
                  "explanation": "Dezesseis é a folga de B além da largura de A."
                },
                {
                  "id": "option:rtg-2026:m33:aula-03:i1:c",
                  "label": "8",
                  "explanation": "De 46 a 54 cabem oito unidades de sinal."
                },
                {
                  "id": "option:rtg-2026:m33:aula-03:i1:d",
                  "label": "24",
                  "explanation": "Os 24 vêm da coluna B, que vai de 38 a 62."
                }
              ],
              "correctOptionId": "option:rtg-2026:m33:aula-03:i1:c"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-03:i2",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-03"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Duda quer encerrar o teste porque as médias coincidem. Que diferença ela pode ter perdido?"
            },
            "help": "Veja até onde vão as duas caudas.",
            "type": "conversation",
            "feedback": {
              "correct": "Mesmo centro e pontas diferentes explicam a dispersão.",
              "incorrect": "Medir de 50 até 65 cobre apenas metade de B."
            },
            "payload": {
              "prompt": "Duda quer encerrar o teste porque as médias coincidem. Que diferença ela pode ter perdido?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m33:aula-03:i2:1",
                  "line": "Basta comparar as médias?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m33:aula-03:i2:1a",
                      "label": "Compare os extremos.",
                      "reply": "Vou marcar as duas pontas de cada recorte."
                    },
                    {
                      "id": "option:rtg-2026:m33:aula-03:i2:1b",
                      "label": "Use apenas os dois valores centrais.",
                      "reply": "Olhei só para o meio e perdi a distância entre as pontas."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m33:aula-03:i2:1a"
                },
                {
                  "id": "turn:rtg-2026:m33:aula-03:i2:2",
                  "line": "A tela mostra 35, 50 e 65 em B. Que amplitude anoto?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m33:aula-03:i2:2a",
                      "label": "20",
                      "reply": "A diferença entre larguras é 30 − 10 = 20."
                    },
                    {
                      "id": "option:rtg-2026:m33:aula-03:i2:2b",
                      "label": "30",
                      "reply": "B se estende de 35 a 65, cobrindo 30."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m33:aula-03:i2:2b"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-03:i3",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-03"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: A ficha traz 43, 50 e 57 em A e 29, 50 e 71 em B. A que medida corresponde cada resultado?"
            },
            "help": "A razão responde a “quantas vezes?”.",
            "type": "matching",
            "feedback": {
              "correct": "Na ficha, 14 cabe três vezes em 42.",
              "incorrect": "A diferença conserva a unidade e a razão cancela a unidade."
            },
            "payload": {
              "prompt": "A ficha traz 43, 50 e 57 em A e 29, 50 e 71 em B. A que medida corresponde cada resultado?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m33:aula-03:i3:1",
                  "left": "Amplitude A",
                  "right": "14"
                },
                {
                  "id": "pair:rtg-2026:m33:aula-03:i3:2",
                  "left": "Amplitude B",
                  "right": "42"
                },
                {
                  "id": "pair:rtg-2026:m33:aula-03:i3:3",
                  "left": "Excesso de amplitude de B sobre A",
                  "right": "28"
                },
                {
                  "id": "pair:rtg-2026:m33:aula-03:i3:4",
                  "left": "Razão das amplitudes B/A",
                  "right": "3"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-03:i4",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-03"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Rodada rápida: Caio leu 42, 50 e 58 em A e 26, 50 e 74 em B. Quais contas dele fecham?"
            },
            "help": "Para comparar larguras, calcule as duas primeiro.",
            "type": "blitz",
            "feedback": {
              "correct": "Os dois trios têm centro 50 e larguras de 16 e 48.",
              "incorrect": "Volte aos pares 42 e 58, depois 26 e 74."
            },
            "payload": {
              "prompt": "Caio leu 42, 50 e 58 em A e 26, 50 e 74 em B. Quais contas dele fecham?",
              "statements": [
                {
                  "id": "statement:rtg-2026:m33:aula-03:i4:1",
                  "text": "A largura da região A é 16.",
                  "isTrue": true,
                  "explanation": "O trecho de 42 a 58 tem 16 unidades."
                },
                {
                  "id": "statement:rtg-2026:m33:aula-03:i4:2",
                  "text": "O intervalo de B mede 48.",
                  "isTrue": true,
                  "explanation": "As duas metades de B medem 24 cada."
                },
                {
                  "id": "statement:rtg-2026:m33:aula-03:i4:3",
                  "text": "A amplitude de B supera a de A em 3 unidades.",
                  "isTrue": false,
                  "explanation": "Três é o fator entre larguras, enquanto a sobra mede 32."
                },
                {
                  "id": "statement:rtg-2026:m33:aula-03:i4:4",
                  "text": "Em B a amplitude é 16 vezes a de A.",
                  "isTrue": false,
                  "explanation": "Os 16 de A dividem os 48 de B na razão pedida."
                },
                {
                  "id": "statement:rtg-2026:m33:aula-03:i4:5",
                  "text": "A diferença entre as amplitudes é 32.",
                  "isTrue": true,
                  "explanation": "B se estende 16 além de A de cada lado."
                },
                {
                  "id": "statement:rtg-2026:m33:aula-03:i4:6",
                  "text": "A amplitude de A chega a 48.",
                  "isTrue": false,
                  "explanation": "A faixa de 48 pertence ao trio com extremos 26 e 74."
                }
              ],
              "passCount": 5
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-03:i5",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-03"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Ordenação: Em que ordem você arquivaria os ensaios, começando pelo de menor amplitude em B?"
            },
            "help": "Dois máximos iguais podem esconder mínimos diferentes.",
            "type": "ordering",
            "feedback": {
              "correct": "Amplitude B · 4 < 6 < 10 < 14.",
              "incorrect": "Subtraia os extremos de B. Os dois casos que terminam em 13 começam em 7 e em 3."
            },
            "payload": {
              "prompt": "Em que ordem você arquivaria os ensaios, começando pelo de menor amplitude em B?",
              "items": [
                {
                  "id": "item:rtg-2026:m33:aula-03:i5:4",
                  "label": "A [6, 7, 8] · B [0, 7, 14]"
                },
                {
                  "id": "item:rtg-2026:m33:aula-03:i5:3",
                  "label": "A [7, 8, 9] · B [3, 8, 13]"
                },
                {
                  "id": "item:rtg-2026:m33:aula-03:i5:2",
                  "label": "A [9, 10, 11] · B [7, 10, 13]"
                },
                {
                  "id": "item:rtg-2026:m33:aula-03:i5:1",
                  "label": "A [1, 2, 3] · B [0, 2, 4]"
                }
              ],
              "correctOrder": [
                "item:rtg-2026:m33:aula-03:i5:1",
                "item:rtg-2026:m33:aula-03:i5:2",
                "item:rtg-2026:m33:aula-03:i5:3",
                "item:rtg-2026:m33:aula-03:i5:4"
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m33:aula-03:fecho",
          "role": "closing",
          "payload": {
            "title": "Mesma média, outra dispersão",
            "body": "Quando duas médias coincidem, vale olhar para os extremos. Na bancada, informe se a comparação pede uma diferença em unidades ou um fator.",
            "tone": "positive"
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:m33:aula-04",
      "competencyIds": [
        "competency:rtg-2026:m33:aula-04"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m33-v1",
        "sourceIds": [
          "source:rtg-2026:m33:location",
          "source:rtg-2026:m33:spread"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m33:aula-04:abertura",
          "role": "hook",
          "payload": {
            "title": "Quartis de uma série",
            "body": "Hoje você vai conseguir delimitar a metade central pelos quartis fornecidos.",
            "dialogue": {
              "setting": "Estação de análise",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "O maior valor entra na largura central?"
                },
                {
                  "speaker": "lia",
                  "text": "Vamos medir a caixa e depois a linha inteira."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m33:aula-04:conceito",
          "role": "concept",
          "payload": {
            "title": "Quartis de uma série",
            "body": "No eixo dos valores do histograma, Q1 e Q3 delimitam a metade central por posição. A mediana Q2 divide esse trecho em duas partes que podem ter larguras diferentes. A amplitude interquartil é Q3 menos Q1. A amplitude total usa os extremos.",
            "keyPoints": [
              "A mediana Q2 divide esse trecho em duas partes que podem ter larguras diferentes.",
              "A amplitude total usa os extremos."
            ],
            "visual": "histograma-e-lut"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-04:i1",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-04"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: O painel de qualidade mostra extremos 0 e 28 e quartis 4, 8 e 16. Quanto mede a faixa inteira?"
            },
            "help": "Inclua as leituras dos dois lados da caixa.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "A escala inteira começa em zero e termina em 28.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "O painel de qualidade mostra extremos 0 e 28 e quartis 4, 8 e 16. Quanto mede a faixa inteira?",
              "options": [
                {
                  "id": "option:rtg-2026:m33:aula-04:i1:a",
                  "label": "4",
                  "explanation": "O primeiro quartil deixa abaixo dele parte da série."
                },
                {
                  "id": "option:rtg-2026:m33:aula-04:i1:b",
                  "label": "8",
                  "explanation": "A mediana divide as posições em vez de limitar a série."
                },
                {
                  "id": "option:rtg-2026:m33:aula-04:i1:c",
                  "label": "12",
                  "explanation": "Do 4 ao 16 você mediu apenas o miolo."
                },
                {
                  "id": "option:rtg-2026:m33:aula-04:i1:d",
                  "label": "28",
                  "explanation": "A escala inteira começa em zero e termina em 28."
                }
              ],
              "correctOptionId": "option:rtg-2026:m33:aula-04:i1:d"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-04:i2",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-04"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Duda está desenhando a caixa do relatório. Que marcas delimitam o corpo dela?"
            },
            "help": "Localize os cortes de 25% e 75%.",
            "type": "conversation",
            "feedback": {
              "correct": "As bordas da caixa coincidem com os quartis externos.",
              "incorrect": "A caixa não começa no zero da régua."
            },
            "payload": {
              "prompt": "Duda está desenhando a caixa do relatório. Que marcas delimitam o corpo dela?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m33:aula-04:i2:1",
                  "line": "A caixa usa as pontas da série?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m33:aula-04:i2:1a",
                      "label": "Use o mínimo e o máximo da série.",
                      "reply": "Assim eu incluiria as duas caudas fora da caixa."
                    },
                    {
                      "id": "option:rtg-2026:m33:aula-04:i2:1b",
                      "label": "Use Q1 e Q3.",
                      "reply": "Vou deixar as caudas fora do retângulo."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m33:aula-04:i2:1b"
                },
                {
                  "id": "turn:rtg-2026:m33:aula-04:i2:2",
                  "line": "Na régua, Q1 fica em 5 e Q3 em 20. Quanto deve medir minha caixa?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m33:aula-04:i2:2a",
                      "label": "15",
                      "reply": "Entre os quartis externos há 20 − 5 = 15."
                    },
                    {
                      "id": "option:rtg-2026:m33:aula-04:i2:2b",
                      "label": "10",
                      "reply": "A parte superior da caixa mede 20 − 10 = 10."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m33:aula-04:i2:2a"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-04:i3",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-04"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: O gráfico vai de 0 a 49, com quartis 7, 14 e 28. Que medida de bancada pertence a cada trecho?"
            },
            "help": "Use a mediana para dividir a caixa em duas partes.",
            "type": "matching",
            "feedback": {
              "correct": "O corte em 14 separa trechos de 7 e 14.",
              "incorrect": "Metades por posição podem ter comprimentos distintos."
            },
            "payload": {
              "prompt": "O gráfico vai de 0 a 49, com quartis 7, 14 e 28. Que medida de bancada pertence a cada trecho?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m33:aula-04:i3:1",
                  "left": "Amplitude total",
                  "right": "49"
                },
                {
                  "id": "pair:rtg-2026:m33:aula-04:i3:2",
                  "left": "Amplitude interquartil",
                  "right": "21"
                },
                {
                  "id": "pair:rtg-2026:m33:aula-04:i3:3",
                  "left": "Distância de Q1 a Q2",
                  "right": "7"
                },
                {
                  "id": "pair:rtg-2026:m33:aula-04:i3:4",
                  "left": "Distância de Q2 a Q3",
                  "right": "14"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-04:i4",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-04"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Classificação: O arquivo vai de 0 a 56 e marca Q1 em 8, Q2 em 16 e Q3 em 32. Quais medidas de Lia combinam com ele?"
            },
            "help": "Distância e posição no eixo são leituras diferentes.",
            "type": "categorize",
            "feedback": {
              "correct": "A caixa cobre 24 das 56 unidades totais.",
              "incorrect": "Para conferir a largura interna, use 8 e 32 como bordas."
            },
            "payload": {
              "prompt": "O arquivo vai de 0 a 56 e marca Q1 em 8, Q2 em 16 e Q3 em 32. Quais medidas de Lia combinam com ele?",
              "categories": [
                {
                  "id": "group:rtg-2026:m33:aula-04:i4:a",
                  "label": "Compatível"
                },
                {
                  "id": "group:rtg-2026:m33:aula-04:i4:b",
                  "label": "Divergente"
                }
              ],
              "items": [
                {
                  "id": "item:rtg-2026:m33:aula-04:i4:4",
                  "label": "Distância de Q2 a Q3 = 56",
                  "categoryId": "group:rtg-2026:m33:aula-04:i4:b"
                },
                {
                  "id": "item:rtg-2026:m33:aula-04:i4:2",
                  "label": "Amplitude interquartil = 24",
                  "categoryId": "group:rtg-2026:m33:aula-04:i4:a"
                },
                {
                  "id": "item:rtg-2026:m33:aula-04:i4:3",
                  "label": "Distância de Q1 a Q2 = 8",
                  "categoryId": "group:rtg-2026:m33:aula-04:i4:a"
                },
                {
                  "id": "item:rtg-2026:m33:aula-04:i4:1",
                  "label": "Amplitude total = 24",
                  "categoryId": "group:rtg-2026:m33:aula-04:i4:b"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-04:i5",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-04"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: O novo lote vai de 0 a 70, com quartis 10, 20 e 40. Qual é a amplitude interquartil?"
            },
            "help": "Meça de uma borda da caixa à outra.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "A caixa começa em 10 e termina em 40, logo mede 30.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "O novo lote vai de 0 a 70, com quartis 10, 20 e 40. Qual é a amplitude interquartil?",
              "options": [
                {
                  "id": "option:rtg-2026:m33:aula-04:i5:a",
                  "label": "70",
                  "explanation": "O valor 70 inclui até as pontas do lote."
                },
                {
                  "id": "option:rtg-2026:m33:aula-04:i5:b",
                  "label": "30",
                  "explanation": "A caixa começa em 10 e termina em 40, logo mede 30."
                },
                {
                  "id": "option:rtg-2026:m33:aula-04:i5:c",
                  "label": "20",
                  "explanation": "Parar na mediana deixa de fora o trecho seguinte."
                },
                {
                  "id": "option:rtg-2026:m33:aula-04:i5:d",
                  "label": "10",
                  "explanation": "Essa conta vai de Q1 só até Q2, sem alcançar Q3."
                }
              ],
              "correctOptionId": "option:rtg-2026:m33:aula-04:i5:b"
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m33:aula-04:fecho",
          "role": "closing",
          "payload": {
            "title": "Quartis de uma série",
            "body": "Ao ler a caixa, localize primeiro os quartis. A mediana pode ficar mais perto de uma borda mesmo dividindo as posições ao meio.",
            "tone": "positive"
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:m33:aula-05",
      "competencyIds": [
        "competency:rtg-2026:m33:aula-05"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m33-v1",
        "sourceIds": [
          "source:rtg-2026:m33:hist"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m33:aula-05:abertura",
          "role": "hook",
          "payload": {
            "title": "Barras que se agrupam",
            "body": "Hoje você vai conseguir recalcular as alturas ao juntar classes vizinhas.",
            "dialogue": {
              "setting": "Estação de análise",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "Para onde foi o pico estreito?"
                },
                {
                  "speaker": "lia",
                  "text": "A imagem é a mesma. Vamos comparar as duas escalas."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m33:aula-05:conceito",
          "role": "concept",
          "payload": {
            "title": "Barras que se agrupam",
            "body": "Em um histograma de contagens com classes iguais, cada altura conta pixels. Una as quatro barras em dois pares vizinhos. Some as alturas de cada par. A quantidade total se conserva, mas a barra individual mais alta pode acabar no par menos populoso. A nova classe esconde onde ficava o pico fino.",
            "keyPoints": [
              "Una as quatro barras em dois pares vizinhos.",
              "A nova classe esconde onde ficava o pico fino."
            ],
            "video": "histograma-em-cubos"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-05:i1",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-05"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: No histograma da M22 as barras têm 20, 4, 16 e 16 pixels. Qual é a maior contagem antes de agrupar?"
            },
            "help": "Leia uma barra por vez, sem somar vizinhas.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "A primeira barra supera cada uma das duas de 16.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "No histograma da M22 as barras têm 20, 4, 16 e 16 pixels. Qual é a maior contagem antes de agrupar?",
              "options": [
                {
                  "id": "option:rtg-2026:m33:aula-05:i1:a",
                  "label": "20",
                  "explanation": "A primeira barra supera cada uma das duas de 16."
                },
                {
                  "id": "option:rtg-2026:m33:aula-05:i1:b",
                  "label": "24",
                  "explanation": "Somar 20 com 4 adianta o agrupamento da esquerda."
                },
                {
                  "id": "option:rtg-2026:m33:aula-05:i1:c",
                  "label": "32",
                  "explanation": "O 32 só aparece depois de juntar as duas barras de 16."
                },
                {
                  "id": "option:rtg-2026:m33:aula-05:i1:d",
                  "label": "56",
                  "explanation": "Os 56 pixels estão distribuídos pelas quatro barras."
                }
              ],
              "correctOptionId": "option:rtg-2026:m33:aula-05:i1:a"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-05:i2",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-05"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Duda reduziu de quatro para duas as barras da tela. Onde foram parar os pixels?"
            },
            "help": "A troca de escala conserva o total da região.",
            "type": "conversation",
            "feedback": {
              "correct": "As duas barras de 20 viraram uma de 40.",
              "incorrect": "Cada pixel precisa aparecer em um dos pares, uma única vez."
            },
            "payload": {
              "prompt": "Duda reduziu de quatro para duas as barras da tela. Onde foram parar os pixels?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m33:aula-05:i2:1",
                  "line": "Faço a média das alturas?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m33:aula-05:i2:1a",
                      "label": "Some os pixels do par.",
                      "reply": "Então ainda posso conferir o total pela soma."
                    },
                    {
                      "id": "option:rtg-2026:m33:aula-05:i2:1b",
                      "label": "Divida a soma das duas alturas por dois.",
                      "reply": "Se eu dividir por dois, a contagem total cai pela metade."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m33:aula-05:i2:1a"
                },
                {
                  "id": "turn:rtg-2026:m33:aula-05:i2:2",
                  "line": "Na tela vejo 25, 5, 20 e 20 pixels. Se juntar vizinhas aos pares, quanto terá a barra vencedora?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m33:aula-05:i2:2a",
                      "label": "30",
                      "reply": "À esquerda, a barra mais alta ganha só 5 e chega a 30."
                    },
                    {
                      "id": "option:rtg-2026:m33:aula-05:i2:2b",
                      "label": "40",
                      "reply": "O par direito soma 20 + 20 e supera o esquerdo."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m33:aula-05:i2:2b"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-05:i3",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-05"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: O detector contou 35, 7, 28 e 28 pixels em classes consecutivas. A que campo da ficha pertence cada soma ou leitura?"
            },
            "help": "Desenhe uma divisória entre a segunda e a terceira barra.",
            "type": "matching",
            "feedback": {
              "correct": "O pico de 35 passou para o par de 56.",
              "incorrect": "Confira se os novos grupos de 42 e 56 ainda somam 98."
            },
            "payload": {
              "prompt": "O detector contou 35, 7, 28 e 28 pixels em classes consecutivas. A que campo da ficha pertence cada soma ou leitura?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m33:aula-05:i3:1",
                  "left": "Altura máxima original",
                  "right": "35"
                },
                {
                  "id": "pair:rtg-2026:m33:aula-05:i3:2",
                  "left": "Altura máxima após unir pares",
                  "right": "56"
                },
                {
                  "id": "pair:rtg-2026:m33:aula-05:i3:3",
                  "left": "Contagem do par esquerdo",
                  "right": "42"
                },
                {
                  "id": "pair:rtg-2026:m33:aula-05:i3:4",
                  "left": "Total de pixels",
                  "right": "98"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-05:i4",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-05"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Rodada rápida: Antes da mudança de escala havia 40, 8, 32 e 32 pixels por barra. O que procede nas notas sobre os pares vizinhos?"
            },
            "help": "O pico pode mudar de lado quando as classes se alargam.",
            "type": "blitz",
            "feedback": {
              "correct": "O lado direito ganha mesmo sem ter a maior barra inicial.",
              "incorrect": "Compare o grupo de 48 com a soma das duas barras de 32."
            },
            "payload": {
              "prompt": "Antes da mudança de escala havia 40, 8, 32 e 32 pixels por barra. O que procede nas notas sobre os pares vizinhos?",
              "statements": [
                {
                  "id": "statement:rtg-2026:m33:aula-05:i4:1",
                  "text": "Altura máxima original = 64.",
                  "isTrue": false,
                  "explanation": "Para chegar a 64 você já juntou as duas barras finais."
                },
                {
                  "id": "statement:rtg-2026:m33:aula-05:i4:2",
                  "text": "Altura máxima após unir pares = 64.",
                  "isTrue": true,
                  "explanation": "Duas barras de 32 superam o par de 40 e 8."
                },
                {
                  "id": "statement:rtg-2026:m33:aula-05:i4:3",
                  "text": "Contagem do par esquerdo = 48.",
                  "isTrue": true,
                  "explanation": "A segunda barra acrescenta oito pixels aos 40 iniciais."
                },
                {
                  "id": "statement:rtg-2026:m33:aula-05:i4:4",
                  "text": "Total de pixels = 40.",
                  "isTrue": false,
                  "explanation": "Os 40 contam só a primeira classe de um total de 112."
                },
                {
                  "id": "statement:rtg-2026:m33:aula-05:i4:5",
                  "text": "Altura máxima após unir pares = 48.",
                  "isTrue": false,
                  "explanation": "A esquerda atinge 48, mas a direita alcança 64."
                },
                {
                  "id": "statement:rtg-2026:m33:aula-05:i4:6",
                  "text": "Altura máxima original = 40.",
                  "isTrue": true,
                  "explanation": "Antes de reagrupar, nenhuma barra ultrapassa os 40 da primeira."
                }
              ],
              "passCount": 5
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-05:i5",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-05"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Ordenação: Nos quatro testes, cada linha traz contagens de barras vizinhas. Depois de unir as barras aos pares, como ficam os testes em ordem crescente de pico?"
            },
            "help": "Compare apenas a dupla mais populosa de cada linha.",
            "type": "ordering",
            "feedback": {
              "correct": "Altura máxima após unir pares · 7 < 8 < 10 < 12.",
              "incorrect": "Some a primeira dupla e a segunda separadamente. Em cada linha conserve a soma maior."
            },
            "payload": {
              "prompt": "Nos quatro testes, cada linha traz contagens de barras vizinhas. Depois de unir as barras aos pares, como ficam os testes em ordem crescente de pico?",
              "items": [
                {
                  "id": "item:rtg-2026:m33:aula-05:i5:1",
                  "label": "4 · 3 · 2 · 4"
                },
                {
                  "id": "item:rtg-2026:m33:aula-05:i5:3",
                  "label": "6 · 4 · 3 · 3"
                },
                {
                  "id": "item:rtg-2026:m33:aula-05:i5:2",
                  "label": "2 · 3 · 5 · 3"
                },
                {
                  "id": "item:rtg-2026:m33:aula-05:i5:4",
                  "label": "5 · 4 · 6 · 6"
                }
              ],
              "correctOrder": [
                "item:rtg-2026:m33:aula-05:i5:1",
                "item:rtg-2026:m33:aula-05:i5:2",
                "item:rtg-2026:m33:aula-05:i5:3",
                "item:rtg-2026:m33:aula-05:i5:4"
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m33:aula-05:fecho",
          "role": "closing",
          "payload": {
            "title": "Barras que se agrupam",
            "body": "Mudar a largura das classes pode deslocar o pico sem mudar um único pixel. Confira a soma das barras antes e depois da troca.",
            "tone": "positive"
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:m33:aula-06",
      "competencyIds": [
        "competency:rtg-2026:m33:aula-06"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m33-v1",
        "sourceIds": [
          "source:rtg-2026:m33:center",
          "source:rtg-2026:m33:hist"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m33:aula-06:abertura",
          "role": "hook",
          "payload": {
            "title": "Uma região ou duas?",
            "body": "Hoje você vai conseguir ponderar médias pelo número de pixels de cada região.",
            "dialogue": {
              "setting": "Estação de análise",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "Posso dar o mesmo peso às duas regiões?"
                },
                {
                  "speaker": "lia",
                  "text": "Veja quantos pixels há sob cada seleção."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m33:aula-06:conceito",
          "role": "concept",
          "payload": {
            "title": "Uma região ou duas?",
            "body": "Uma região pequena e outra grande podem formar dois grupos no histograma. Registre as médias separadas para preservar a diferença. Se precisar da média conjunta, multiplique cada média pela sua contagem, some os produtos e divida pelo total de pixels. A média simples das duas médias dá peso igual aos grupos.",
            "keyPoints": [
              "Registre as médias separadas para preservar a diferença.",
              "A média simples das duas médias dá peso igual aos grupos."
            ],
            "visual": "histograma-e-lut"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-06:i1",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-06"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: No teste de hoje A tem um pixel de valor 4 e B tem três com média 20. Se cada região contar uma vez, qual é a média das duas médias?"
            },
            "help": "Há duas médias na ficha, apesar dos quatro pixels.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "Com pesos iguais para as regiões, 24 se divide por dois.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "No teste de hoje A tem um pixel de valor 4 e B tem três com média 20. Se cada região contar uma vez, qual é a média das duas médias?",
              "options": [
                {
                  "id": "option:rtg-2026:m33:aula-06:i1:a",
                  "label": "60",
                  "explanation": "Multiplicar 20 por três recupera a soma de B apenas."
                },
                {
                  "id": "option:rtg-2026:m33:aula-06:i1:b",
                  "label": "12",
                  "explanation": "Com pesos iguais para as regiões, 24 se divide por dois."
                },
                {
                  "id": "option:rtg-2026:m33:aula-06:i1:c",
                  "label": "16",
                  "explanation": "Contar cada pixel uma vez daria 16, mas aqui cada região tem um voto."
                },
                {
                  "id": "option:rtg-2026:m33:aula-06:i1:d",
                  "label": "64",
                  "explanation": "Você somou os quatro sinais sem calcular uma média."
                }
              ],
              "correctOptionId": "option:rtg-2026:m33:aula-06:i1:b"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-06:i2",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-06"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Ao juntar dois recortes de tamanhos diferentes, que peso Duda deve dar a cada um?"
            },
            "help": "Pense em refazer a conta pixel por pixel.",
            "type": "conversation",
            "feedback": {
              "correct": "Os três pixels juntos contribuíram com 75 dos 80 pontos.",
              "incorrect": "Dar metade do peso ao pixel de valor 5 puxa demais a média para baixo."
            },
            "payload": {
              "prompt": "Ao juntar dois recortes de tamanhos diferentes, que peso Duda deve dar a cada um?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m33:aula-06:i2:1",
                  "line": "Cada região ganha um voto?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m33:aula-06:i2:1a",
                      "label": "Dê um voto a cada média regional.",
                      "reply": "Assim cada pixel do grupo menor teria mais peso."
                    },
                    {
                      "id": "option:rtg-2026:m33:aula-06:i2:1b",
                      "label": "Cada pixel tem um voto.",
                      "reply": "Vou abrir a coluna das contagens também."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m33:aula-06:i2:1b"
                },
                {
                  "id": "turn:rtg-2026:m33:aula-06:i2:2",
                  "line": "Um pixel vale 5 e os outros três têm média 25. Quanto dá a média do recorte inteiro?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m33:aula-06:i2:2a",
                      "label": "20",
                      "reply": "Cada pixel pesa igual em (5 + 3 × 25) ÷ 4 = 20."
                    },
                    {
                      "id": "option:rtg-2026:m33:aula-06:i2:2b",
                      "label": "75",
                      "reply": "Os três pixels de B contribuem com 3 × 25."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m33:aula-06:i2:2a"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-06:i3",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-06"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: Lia separou um pixel de valor 7 e um trio com média 35. Que resultado pertence a cada conta do relatório?"
            },
            "help": "Recupere a soma do trio antes de incluir o pixel isolado.",
            "type": "matching",
            "feedback": {
              "correct": "Os três pixels de B deslocam a média conjunta para perto de 35.",
              "incorrect": "Separe a soma de 112 do resultado por pixel de 28."
            },
            "payload": {
              "prompt": "Lia separou um pixel de valor 7 e um trio com média 35. Que resultado pertence a cada conta do relatório?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m33:aula-06:i3:1",
                  "left": "Média simples das duas médias",
                  "right": "21"
                },
                {
                  "id": "pair:rtg-2026:m33:aula-06:i3:2",
                  "left": "Média dos quatro pixels",
                  "right": "28"
                },
                {
                  "id": "pair:rtg-2026:m33:aula-06:i3:3",
                  "left": "Soma apenas em B",
                  "right": "105"
                },
                {
                  "id": "pair:rtg-2026:m33:aula-06:i3:4",
                  "left": "Soma conjunta",
                  "right": "112"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-06:i4",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-06"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Rodada rápida: Na planilha A tem um pixel de valor 8 e B tem três com média 40. Que anotações sobre os recortes estão certas?"
            },
            "help": "A soma de B ainda precisa entrar no total de A e B.",
            "type": "blitz",
            "feedback": {
              "correct": "O grupo maior contribui com 120 das 128 unidades.",
              "incorrect": "A média de dois grupos e a de quatro pixels usam divisores diferentes."
            },
            "payload": {
              "prompt": "Na planilha A tem um pixel de valor 8 e B tem três com média 40. Que anotações sobre os recortes estão certas?",
              "statements": [
                {
                  "id": "statement:rtg-2026:m33:aula-06:i4:1",
                  "text": "Média simples das duas médias = 24.",
                  "isTrue": true,
                  "explanation": "A metade da soma de 8 e 40 vale 24."
                },
                {
                  "id": "statement:rtg-2026:m33:aula-06:i4:2",
                  "text": "Média dos quatro pixels = 32.",
                  "isTrue": true,
                  "explanation": "Os 128 pontos repartidos por quatro dão 32."
                },
                {
                  "id": "statement:rtg-2026:m33:aula-06:i4:3",
                  "text": "Soma apenas em B = 128.",
                  "isTrue": false,
                  "explanation": "Os 128 incluem oito pontos que pertencem a A."
                },
                {
                  "id": "statement:rtg-2026:m33:aula-06:i4:4",
                  "text": "Soma conjunta = 24.",
                  "isTrue": false,
                  "explanation": "O 24 é uma média e fica abaixo até da soma de B."
                },
                {
                  "id": "statement:rtg-2026:m33:aula-06:i4:5",
                  "text": "Soma apenas em B = 120.",
                  "isTrue": true,
                  "explanation": "Multiplicar 40 pela contagem de três recompõe o total de B."
                },
                {
                  "id": "statement:rtg-2026:m33:aula-06:i4:6",
                  "text": "Média simples das duas médias = 32.",
                  "isTrue": false,
                  "explanation": "Chegar a 32 exige dar três vezes mais peso a B."
                }
              ],
              "passCount": 5
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-06:i5",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-06"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Ordenação: Cada ficha mostra a média de A com um pixel e a de B com três. Como ordenar as fichas pela média conjunta, da menor para a maior?"
            },
            "help": "A região maior influencia mais o resultado final.",
            "type": "ordering",
            "feedback": {
              "correct": "Média dos quatro pixels · 4 < 5 < 7 < 10.",
              "incorrect": "B entra três vezes. Assim, 10 e 2 dão (10 + 6) ÷ 4, abaixo de (2 + 18) ÷ 4."
            },
            "payload": {
              "prompt": "Cada ficha mostra a média de A com um pixel e a de B com três. Como ordenar as fichas pela média conjunta, da menor para a maior?",
              "items": [
                {
                  "id": "item:rtg-2026:m33:aula-06:i5:4",
                  "label": "A = 4 · B = 12"
                },
                {
                  "id": "item:rtg-2026:m33:aula-06:i5:1",
                  "label": "A = 10 · B = 2"
                },
                {
                  "id": "item:rtg-2026:m33:aula-06:i5:2",
                  "label": "A = 2 · B = 6"
                },
                {
                  "id": "item:rtg-2026:m33:aula-06:i5:3",
                  "label": "A = 16 · B = 4"
                }
              ],
              "correctOrder": [
                "item:rtg-2026:m33:aula-06:i5:1",
                "item:rtg-2026:m33:aula-06:i5:2",
                "item:rtg-2026:m33:aula-06:i5:3",
                "item:rtg-2026:m33:aula-06:i5:4"
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m33:aula-06:fecho",
          "role": "closing",
          "payload": {
            "title": "Uma região ou duas?",
            "body": "Guarde a contagem junto da média de cada recorte. Com as duas informações você recupera as somas e consegue reunir regiões de tamanhos diferentes.",
            "tone": "positive"
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:m33:aula-07",
      "competencyIds": [
        "competency:rtg-2026:m33:aula-07"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m33-v1",
        "sourceIds": [
          "source:rtg-2026:m33:center",
          "source:rtg-2026:m33:spread"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m33:aula-07:abertura",
          "role": "hook",
          "payload": {
            "title": "Resumo para a equipe",
            "body": "Hoje você vai conseguir relatar contagem, centro e dispersão sem misturar unidades.",
            "dialogue": {
              "setting": "Estação de análise",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "Cinco é o tamanho da amostra ou uma medida em mm?"
                },
                {
                  "speaker": "lia",
                  "text": "Vou mostrar a coluna de contagem ao lado da de comprimento."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m33:aula-07:conceito",
          "role": "concept",
          "payload": {
            "title": "Resumo para a equipe",
            "body": "Na verificação de um padrão de linhas, registre quantas leituras foram feitas e em que unidade. Ordene as larguras em mm. Informe a mediana em mm e dê a amplitude na mesma unidade. O número de leituras é uma contagem, sem mm. Registre também o maior valor se a equipe pedir o extremo.",
            "keyPoints": [
              "Ordene as larguras em mm.",
              "Registre também o maior valor se a equipe pedir o extremo."
            ],
            "visual": "monitor-e-padrao-de-teste"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-07:i1",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-07"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: A régua do teste deu 9, 10, 11, 12 e 39 mm. Qual número entra no campo de quantidade de leituras?"
            },
            "help": "Conte as anotações, sem somar comprimentos.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "Há cinco marcas anotadas, cada uma valendo uma leitura.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "A régua do teste deu 9, 10, 11, 12 e 39 mm. Qual número entra no campo de quantidade de leituras?",
              "options": [
                {
                  "id": "option:rtg-2026:m33:aula-07:i1:a",
                  "label": "11",
                  "explanation": "Onze milímetros localiza o centro das larguras."
                },
                {
                  "id": "option:rtg-2026:m33:aula-07:i1:b",
                  "label": "39",
                  "explanation": "O 39 identifica a maior leitura da régua."
                },
                {
                  "id": "option:rtg-2026:m33:aula-07:i1:c",
                  "label": "5",
                  "explanation": "Há cinco marcas anotadas, cada uma valendo uma leitura."
                },
                {
                  "id": "option:rtg-2026:m33:aula-07:i1:d",
                  "label": "30",
                  "explanation": "Os 30 mm medem a separação entre 9 e 39."
                }
              ],
              "correctOptionId": "option:rtg-2026:m33:aula-07:i1:c"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-07:i2",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-07"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Duda está colocando unidades no relatório do padrão de linhas. Onde o símbolo mm faz sentido?"
            },
            "help": "Só as grandezas de comprimento vão para a régua.",
            "type": "conversation",
            "feedback": {
              "correct": "A mediana herda o milímetro das larguras medidas.",
              "incorrect": "Se anotar mm no campo de contagem, cinco leituras viram um comprimento."
            },
            "payload": {
              "prompt": "Duda está colocando unidades no relatório do padrão de linhas. Onde o símbolo mm faz sentido?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m33:aula-07:i2:1",
                  "line": "Escrevo mm depois da contagem?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m33:aula-07:i2:1a",
                      "label": "Conte sem unidade.",
                      "reply": "Vou separar a quantidade das larguras."
                    },
                    {
                      "id": "option:rtg-2026:m33:aula-07:i2:1b",
                      "label": "Use mm em todas as colunas do relatório.",
                      "reply": "Mas contar leituras não mede uma distância."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m33:aula-07:i2:1a"
                },
                {
                  "id": "turn:rtg-2026:m33:aula-07:i2:2",
                  "line": "Medi 10, 11, 12, 13 e 40 mm. Que largura em mm representa a mediana?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m33:aula-07:i2:2a",
                      "label": "30",
                      "reply": "O intervalo mede 40 − 10 = 30 mm."
                    },
                    {
                      "id": "option:rtg-2026:m33:aula-07:i2:2b",
                      "label": "12",
                      "reply": "A terceira largura deixa duas de cada lado e vale 12 mm."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m33:aula-07:i2:2b"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-07:i3",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-07"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: No padrão de linhas as larguras são 12, 13, 14, 15 e 42 mm. Como preencher os quatro campos da ficha?"
            },
            "help": "A largura central tem duas vizinhas de cada lado.",
            "type": "matching",
            "feedback": {
              "correct": "O relatório separa os cinco registros das medidas físicas.",
              "incorrect": "O extremo de 42 mm está 30 mm acima do menor valor."
            },
            "payload": {
              "prompt": "No padrão de linhas as larguras são 12, 13, 14, 15 e 42 mm. Como preencher os quatro campos da ficha?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m33:aula-07:i3:1",
                  "left": "Número de leituras",
                  "right": "5"
                },
                {
                  "id": "pair:rtg-2026:m33:aula-07:i3:2",
                  "left": "Mediana em mm",
                  "right": "14"
                },
                {
                  "id": "pair:rtg-2026:m33:aula-07:i3:3",
                  "left": "Amplitude em mm",
                  "right": "30"
                },
                {
                  "id": "pair:rtg-2026:m33:aula-07:i3:4",
                  "left": "Máximo em mm",
                  "right": "42"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-07:i4",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-07"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Classificação: Na inspeção da régua aparecem 13, 14, 15, 16 e 43 mm. Quais registros descrevem essas medidas e quais precisam de ajuste?"
            },
            "help": "Compare a maior leitura com a diferença entre as pontas.",
            "type": "categorize",
            "feedback": {
              "correct": "A terceira leitura de 15 mm divide a lista em duas partes iguais.",
              "incorrect": "Não confunda os 43 mm da última marca com os 30 mm entre pontas."
            },
            "payload": {
              "prompt": "Na inspeção da régua aparecem 13, 14, 15, 16 e 43 mm. Quais registros descrevem essas medidas e quais precisam de ajuste?",
              "categories": [
                {
                  "id": "group:rtg-2026:m33:aula-07:i4:a",
                  "label": "Compatível"
                },
                {
                  "id": "group:rtg-2026:m33:aula-07:i4:b",
                  "label": "Divergente"
                }
              ],
              "items": [
                {
                  "id": "item:rtg-2026:m33:aula-07:i4:3",
                  "label": "Amplitude em mm = 30",
                  "categoryId": "group:rtg-2026:m33:aula-07:i4:a"
                },
                {
                  "id": "item:rtg-2026:m33:aula-07:i4:1",
                  "label": "Número de leituras = 15",
                  "categoryId": "group:rtg-2026:m33:aula-07:i4:b"
                },
                {
                  "id": "item:rtg-2026:m33:aula-07:i4:4",
                  "label": "Máximo em mm = 5",
                  "categoryId": "group:rtg-2026:m33:aula-07:i4:b"
                },
                {
                  "id": "item:rtg-2026:m33:aula-07:i4:2",
                  "label": "Mediana em mm = 15",
                  "categoryId": "group:rtg-2026:m33:aula-07:i4:a"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m33:aula-07:i5",
            "competencyIds": [
              "competency:rtg-2026:m33:aula-07"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Um segundo instrumento indica 15, 16, 17, 18 e 45 mm. Qual mediana em mm você passaria à equipe?"
            },
            "help": "A leitura afastada continua ocupando só uma posição.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "A largura de 17 mm fica entre 16 e 18 mm na fila.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Um segundo instrumento indica 15, 16, 17, 18 e 45 mm. Qual mediana em mm você passaria à equipe?",
              "options": [
                {
                  "id": "option:rtg-2026:m33:aula-07:i5:a",
                  "label": "17",
                  "explanation": "A largura de 17 mm fica entre 16 e 18 mm na fila."
                },
                {
                  "id": "option:rtg-2026:m33:aula-07:i5:b",
                  "label": "5",
                  "explanation": "Existem cinco larguras e nenhuma delas mede 5 mm."
                },
                {
                  "id": "option:rtg-2026:m33:aula-07:i5:c",
                  "label": "45",
                  "explanation": "O 45 fica no fim da fila, longe do terceiro lugar."
                },
                {
                  "id": "option:rtg-2026:m33:aula-07:i5:d",
                  "label": "30",
                  "explanation": "Os 30 mm descrevem quanto as larguras variam no total."
                }
              ],
              "correctOptionId": "option:rtg-2026:m33:aula-07:i5:a"
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m33:aula-07:fecho",
          "role": "closing",
          "payload": {
            "title": "Resumo para a equipe",
            "body": "Um colega deve conseguir distinguir quantas leituras você fez, onde fica o centro e quanto as larguras variaram. Reserve mm para as duas últimas medidas.",
            "tone": "positive"
          }
        }
      ]
    }
  ],
  "checkpoint": {
    "id": "checkpoint:rtg-2026:m33",
    "targetScoreBasisPoints": 8000,
    "items": [
      {
        "id": "checkpoint-item:rtg-2026:m33:aula-01:c1",
        "competencyIds": [
          "competency:rtg-2026:m33:aula-01"
        ],
        "prompt": "Na amostra de controle, os valores são 13, 9, 29, 9 e 16. Que mediana entra no laudo técnico?",
        "options": [
          {
            "id": "option:rtg-2026:m33:aula-01:c1:a",
            "label": "9"
          },
          {
            "id": "option:rtg-2026:m33:aula-01:c1:b",
            "label": "13"
          },
          {
            "id": "option:rtg-2026:m33:aula-01:c1:c",
            "label": "20"
          },
          {
            "id": "option:rtg-2026:m33:aula-01:c1:d",
            "label": "29"
          }
        ],
        "correctOptionId": "option:rtg-2026:m33:aula-01:c1:b",
        "feedback": {
          "correct": "Dois valores ficam de cada lado de 13 quando você ordena.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m33:hist",
          "source:rtg-2026:m33:center"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m33:aula-01:c2",
        "competencyIds": [
          "competency:rtg-2026:m33:aula-01"
        ],
        "prompt": "O detector registrou 16, 12, 32, 12 e 19. Em que valor termina a escala se Lia a corta na maior leitura?",
        "options": [
          {
            "id": "option:rtg-2026:m33:aula-01:c2:a",
            "label": "12"
          },
          {
            "id": "option:rtg-2026:m33:aula-01:c2:b",
            "label": "20"
          },
          {
            "id": "option:rtg-2026:m33:aula-01:c2:c",
            "label": "32"
          },
          {
            "id": "option:rtg-2026:m33:aula-01:c2:d",
            "label": "16"
          }
        ],
        "correctOptionId": "option:rtg-2026:m33:aula-01:c2:c",
        "feedback": {
          "correct": "O maior sinal chega a 32, mesmo aparecendo uma só vez.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m33:hist",
          "source:rtg-2026:m33:center"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m33:aula-02:c1",
        "competencyIds": [
          "competency:rtg-2026:m33:aula-02"
        ],
        "prompt": "O controle de uniformidade passou de três leituras de 8 para 8, 8 e 56. Qual média o software deve indicar?",
        "options": [
          {
            "id": "option:rtg-2026:m33:aula-02:c1:a",
            "label": "8"
          },
          {
            "id": "option:rtg-2026:m33:aula-02:c1:b",
            "label": "16"
          },
          {
            "id": "option:rtg-2026:m33:aula-02:c1:c",
            "label": "24"
          },
          {
            "id": "option:rtg-2026:m33:aula-02:c1:d",
            "label": "56"
          }
        ],
        "correctOptionId": "option:rtg-2026:m33:aula-02:c1:c",
        "feedback": {
          "correct": "Dividir os 72 pontos de sinal pelos três pixels dá 24.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m33:center"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m33:aula-02:c2",
        "competencyIds": [
          "competency:rtg-2026:m33:aula-02"
        ],
        "prompt": "Na repetição do teste, um de três sinais iguais a 10 subiu para 70. Quanto a média aumentou?",
        "options": [
          {
            "id": "option:rtg-2026:m33:aula-02:c2:a",
            "label": "30"
          },
          {
            "id": "option:rtg-2026:m33:aula-02:c2:b",
            "label": "10"
          },
          {
            "id": "option:rtg-2026:m33:aula-02:c2:c",
            "label": "70"
          },
          {
            "id": "option:rtg-2026:m33:aula-02:c2:d",
            "label": "20"
          }
        ],
        "correctOptionId": "option:rtg-2026:m33:aula-02:c2:d",
        "feedback": {
          "correct": "O salto de 60 se reparte pelo trio, dando 20 de aumento médio.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m33:center"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m33:aula-03:c1",
        "competencyIds": [
          "competency:rtg-2026:m33:aula-03"
        ],
        "prompt": "A região B do fantoma registra 29, 50 e 71, contra 43, 50 e 57 em A. Que largura B ocupa no eixo de valores?",
        "options": [
          {
            "id": "option:rtg-2026:m33:aula-03:c1:a",
            "label": "3"
          },
          {
            "id": "option:rtg-2026:m33:aula-03:c1:b",
            "label": "28"
          },
          {
            "id": "option:rtg-2026:m33:aula-03:c1:c",
            "label": "14"
          },
          {
            "id": "option:rtg-2026:m33:aula-03:c1:d",
            "label": "42"
          }
        ],
        "correctOptionId": "option:rtg-2026:m33:aula-03:c1:d",
        "feedback": {
          "correct": "Os extremos de B ficam 21 abaixo e 21 acima de 50.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m33:spread",
          "source:rtg-2026:m33:center"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m33:aula-03:c2",
        "competencyIds": [
          "competency:rtg-2026:m33:aula-03"
        ],
        "prompt": "A vai de 41 a 59 e B de 23 a 77 na tela. Quanto a amplitude de B supera a de A?",
        "options": [
          {
            "id": "option:rtg-2026:m33:aula-03:c2:a",
            "label": "36"
          },
          {
            "id": "option:rtg-2026:m33:aula-03:c2:b",
            "label": "54"
          },
          {
            "id": "option:rtg-2026:m33:aula-03:c2:c",
            "label": "3"
          },
          {
            "id": "option:rtg-2026:m33:aula-03:c2:d",
            "label": "18"
          }
        ],
        "correctOptionId": "option:rtg-2026:m33:aula-03:c2:a",
        "feedback": {
          "correct": "A largura de B é 54 e a de A é 18, deixando 36 de excesso.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m33:spread",
          "source:rtg-2026:m33:center"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m33:aula-04:c1",
        "competencyIds": [
          "competency:rtg-2026:m33:aula-04"
        ],
        "prompt": "No controle de hoje as marcas são 0, 11, 22, 44 e 77, do mínimo ao máximo pelos quartis. Quanto mede a metade central?",
        "options": [
          {
            "id": "option:rtg-2026:m33:aula-04:c1:a",
            "label": "33"
          },
          {
            "id": "option:rtg-2026:m33:aula-04:c1:b",
            "label": "22"
          },
          {
            "id": "option:rtg-2026:m33:aula-04:c1:c",
            "label": "77"
          },
          {
            "id": "option:rtg-2026:m33:aula-04:c1:d",
            "label": "11"
          }
        ],
        "correctOptionId": "option:rtg-2026:m33:aula-04:c1:a",
        "feedback": {
          "correct": "Tirando 11 de 44, a caixa fica com 33 unidades.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m33:location",
          "source:rtg-2026:m33:spread"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m33:aula-04:c2",
        "competencyIds": [
          "competency:rtg-2026:m33:aula-04"
        ],
        "prompt": "No gráfico do turno, a caixa vai de 8 a 32 e a mediana está em 16. Quanto mede a parte abaixo da mediana?",
        "options": [
          {
            "id": "option:rtg-2026:m33:aula-04:c2:a",
            "label": "56"
          },
          {
            "id": "option:rtg-2026:m33:aula-04:c2:b",
            "label": "8"
          },
          {
            "id": "option:rtg-2026:m33:aula-04:c2:c",
            "label": "16"
          },
          {
            "id": "option:rtg-2026:m33:aula-04:c2:d",
            "label": "24"
          }
        ],
        "correctOptionId": "option:rtg-2026:m33:aula-04:c2:b",
        "feedback": {
          "correct": "Entre 8 e a mediana 16 há oito unidades.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m33:location",
          "source:rtg-2026:m33:spread"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m33:aula-05:c1",
        "competencyIds": [
          "competency:rtg-2026:m33:aula-05"
        ],
        "prompt": "Na estação, Lia agrupa 45 com 9 e 36 com 36. Quantos pixels ficam na barra mais alta?",
        "options": [
          {
            "id": "option:rtg-2026:m33:aula-05:c1:a",
            "label": "45"
          },
          {
            "id": "option:rtg-2026:m33:aula-05:c1:b",
            "label": "72"
          },
          {
            "id": "option:rtg-2026:m33:aula-05:c1:c",
            "label": "126"
          },
          {
            "id": "option:rtg-2026:m33:aula-05:c1:d",
            "label": "54"
          }
        ],
        "correctOptionId": "option:rtg-2026:m33:aula-05:c1:b",
        "feedback": {
          "correct": "Os dois grupos de 36 juntos superam os 54 da esquerda.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m33:hist"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m33:aula-05:c2",
        "competencyIds": [
          "competency:rtg-2026:m33:aula-05"
        ],
        "prompt": "O histograma exportado traz 50, 10, 40 e 40. Que altura terá a barra da esquerda ao unir as duas primeiras classes?",
        "options": [
          {
            "id": "option:rtg-2026:m33:aula-05:c2:a",
            "label": "140"
          },
          {
            "id": "option:rtg-2026:m33:aula-05:c2:b",
            "label": "80"
          },
          {
            "id": "option:rtg-2026:m33:aula-05:c2:c",
            "label": "60"
          },
          {
            "id": "option:rtg-2026:m33:aula-05:c2:d",
            "label": "50"
          }
        ],
        "correctOptionId": "option:rtg-2026:m33:aula-05:c2:c",
        "feedback": {
          "correct": "Às 50 ocorrências iniciais juntam-se as 10 seguintes.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m33:hist"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m33:aula-06:c1",
        "competencyIds": [
          "competency:rtg-2026:m33:aula-06"
        ],
        "prompt": "Na imagem de teste um pixel vale 12 e os outros três têm média 60. Que média deve aparecer ao selecionar os quatro?",
        "options": [
          {
            "id": "option:rtg-2026:m33:aula-06:c1:a",
            "label": "192"
          },
          {
            "id": "option:rtg-2026:m33:aula-06:c1:b",
            "label": "36"
          },
          {
            "id": "option:rtg-2026:m33:aula-06:c1:c",
            "label": "48"
          },
          {
            "id": "option:rtg-2026:m33:aula-06:c1:d",
            "label": "180"
          }
        ],
        "correctOptionId": "option:rtg-2026:m33:aula-06:c1:c",
        "feedback": {
          "correct": "O trio contribui com 180 e o pixel isolado com 12, dando 48 por pixel.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m33:center",
          "source:rtg-2026:m33:hist"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m33:aula-06:c2",
        "competencyIds": [
          "competency:rtg-2026:m33:aula-06"
        ],
        "prompt": "A estação mostra 7 no pixel de A e média 35 nos três de B. Quanto os pixels de B somam sozinhos?",
        "options": [
          {
            "id": "option:rtg-2026:m33:aula-06:c2:a",
            "label": "112"
          },
          {
            "id": "option:rtg-2026:m33:aula-06:c2:b",
            "label": "21"
          },
          {
            "id": "option:rtg-2026:m33:aula-06:c2:c",
            "label": "28"
          },
          {
            "id": "option:rtg-2026:m33:aula-06:c2:d",
            "label": "105"
          }
        ],
        "correctOptionId": "option:rtg-2026:m33:aula-06:c2:d",
        "feedback": {
          "correct": "Reverta a divisão por três multiplicando 35 por três.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m33:center",
          "source:rtg-2026:m33:hist"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m33:aula-07:c1",
        "competencyIds": [
          "competency:rtg-2026:m33:aula-07"
        ],
        "prompt": "No turno da manhã Lia mediu 11, 12, 13, 14 e 41 mm. Qual é a mediana em mm desse turno?",
        "options": [
          {
            "id": "option:rtg-2026:m33:aula-07:c1:a",
            "label": "30"
          },
          {
            "id": "option:rtg-2026:m33:aula-07:c1:b",
            "label": "5"
          },
          {
            "id": "option:rtg-2026:m33:aula-07:c1:c",
            "label": "41"
          },
          {
            "id": "option:rtg-2026:m33:aula-07:c1:d",
            "label": "13"
          }
        ],
        "correctOptionId": "option:rtg-2026:m33:aula-07:c1:d",
        "feedback": {
          "correct": "A sequência já está ordenada e 13 mm ocupa o terceiro lugar.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m33:center",
          "source:rtg-2026:m33:spread"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m33:aula-07:c2",
        "competencyIds": [
          "competency:rtg-2026:m33:aula-07"
        ],
        "prompt": "No ensaio de repetibilidade as larguras foram 17, 18, 19, 20 e 47 mm. Quantos mm separam os extremos?",
        "options": [
          {
            "id": "option:rtg-2026:m33:aula-07:c2:a",
            "label": "30"
          },
          {
            "id": "option:rtg-2026:m33:aula-07:c2:b",
            "label": "19"
          },
          {
            "id": "option:rtg-2026:m33:aula-07:c2:c",
            "label": "5"
          },
          {
            "id": "option:rtg-2026:m33:aula-07:c2:d",
            "label": "47"
          }
        ],
        "correctOptionId": "option:rtg-2026:m33:aula-07:c2:a",
        "feedback": {
          "correct": "O trecho de 17 até 47 cobre 30 mm.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m33:center",
          "source:rtg-2026:m33:spread"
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
      "claimId": "interaction:rtg-2026:m33:aula-01:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-01:i1:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-01:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-01:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-01:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-01:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-01:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-01:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m33:aula-01:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-01:i2:1a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-01:i2:1b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "turn:rtg-2026:m33:aula-01:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-01:i2:2a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-01:i2:2b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-01:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-01:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-01:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m33:aula-01:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m33:aula-01:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m33:aula-01:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m33:aula-01:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-01:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-01:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-01:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-01:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "group:rtg-2026:m33:aula-01:i4:a",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "group:rtg-2026:m33:aula-01:i4:b",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "item:rtg-2026:m33:aula-01:i4:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "item:rtg-2026:m33:aula-01:i4:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "item:rtg-2026:m33:aula-01:i4:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "item:rtg-2026:m33:aula-01:i4:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-01:i4:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-01:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-01:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-01:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "frame:rtg-2026:m33:aula-01:i5:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "frame:rtg-2026:m33:aula-01:i5:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "frame:rtg-2026:m33:aula-01:i5:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-01:i5:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-01:i5:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-01:i5:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-01:i5:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-01:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-01:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "step:rtg-2026:m33:aula-01:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "step:rtg-2026:m33:aula-01:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "step:rtg-2026:m33:aula-01:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-01:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-01:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-01:c1:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-01:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-01:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-01:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-01:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-01:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-01:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-01:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-01:c2:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-01:c2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-01:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-01:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-01:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-01:rg:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-01:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-01:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-01:rg:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-01:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-01:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-01:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-01:rt:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-01:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-01:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-01:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-01:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-01:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-02:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-02:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-02:i1:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-02:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-02:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-02:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-02:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-02:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m33:aula-02:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-02:i2:1a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-02:i2:1b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m33:aula-02:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-02:i2:2a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-02:i2:2b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-02:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-02:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-02:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m33:aula-02:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m33:aula-02:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m33:aula-02:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m33:aula-02:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-02:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-02:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-02:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-02:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m33:aula-02:i4:1",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m33:aula-02:i4:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m33:aula-02:i4:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m33:aula-02:i4:4",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m33:aula-02:i4:5",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m33:aula-02:i4:6",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-02:i4:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-02:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-02:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-02:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "item:rtg-2026:m33:aula-02:i5:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "item:rtg-2026:m33:aula-02:i5:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "item:rtg-2026:m33:aula-02:i5:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "item:rtg-2026:m33:aula-02:i5:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-02:i5:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-02:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-02:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "step:rtg-2026:m33:aula-02:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "step:rtg-2026:m33:aula-02:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "step:rtg-2026:m33:aula-02:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-02:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-02:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-02:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-02:c1:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-02:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-02:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-02:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-02:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-02:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-02:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-02:c2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-02:c2:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-02:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-02:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-02:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-02:rg:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-02:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-02:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-02:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-02:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-02:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-02:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-02:rt:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-02:rt:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-02:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-02:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-02:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-02:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-03:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-03:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-03:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-03:i1:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-03:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-03:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-03:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-03:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m33:aula-03:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-03:i2:1a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-03:i2:1b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "turn:rtg-2026:m33:aula-03:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-03:i2:2a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-03:i2:2b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-03:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-03:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-03:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m33:aula-03:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m33:aula-03:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m33:aula-03:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m33:aula-03:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-03:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-03:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-03:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-03:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m33:aula-03:i4:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m33:aula-03:i4:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m33:aula-03:i4:3",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m33:aula-03:i4:4",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m33:aula-03:i4:5",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m33:aula-03:i4:6",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-03:i4:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-03:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-03:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-03:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "item:rtg-2026:m33:aula-03:i5:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "item:rtg-2026:m33:aula-03:i5:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "item:rtg-2026:m33:aula-03:i5:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "item:rtg-2026:m33:aula-03:i5:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-03:i5:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-03:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-03:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "step:rtg-2026:m33:aula-03:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "step:rtg-2026:m33:aula-03:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "step:rtg-2026:m33:aula-03:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-03:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-03:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-03:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-03:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-03:c1:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-03:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-03:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-03:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-03:c2:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-03:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-03:c2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-03:c2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-03:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-03:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-03:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-03:rg:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-03:rg:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-03:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-03:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-03:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-03:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-03:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-03:rt:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-03:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-03:rt:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-03:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-03:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-03:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:spread",
        "source:rtg-2026:m33:center"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-04:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-04:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-04:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-04:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-04:i1:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-04:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-04:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-04:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m33:aula-04:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-04:i2:1a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-04:i2:1b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m33:aula-04:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-04:i2:2a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-04:i2:2b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-04:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-04:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-04:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m33:aula-04:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m33:aula-04:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m33:aula-04:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m33:aula-04:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-04:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-04:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-04:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-04:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "group:rtg-2026:m33:aula-04:i4:a",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "group:rtg-2026:m33:aula-04:i4:b",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "item:rtg-2026:m33:aula-04:i4:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "item:rtg-2026:m33:aula-04:i4:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "item:rtg-2026:m33:aula-04:i4:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "item:rtg-2026:m33:aula-04:i4:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-04:i4:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-04:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-04:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-04:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-04:i5:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-04:i5:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-04:i5:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-04:i5:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-04:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-04:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "step:rtg-2026:m33:aula-04:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "step:rtg-2026:m33:aula-04:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "step:rtg-2026:m33:aula-04:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-04:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-04:c1:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-04:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-04:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-04:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-04:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-04:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-04:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-04:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-04:c2:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-04:c2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-04:c2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-04:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-04:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-04:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-04:rg:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-04:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-04:rg:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-04:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-04:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-04:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-04:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-04:rt:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-04:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-04:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-04:rt:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-04:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-04:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:location",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-05:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-05:i1:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-05:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-05:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-05:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-05:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-05:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-05:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m33:aula-05:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-05:i2:1a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-05:i2:1b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "turn:rtg-2026:m33:aula-05:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-05:i2:2a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-05:i2:2b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-05:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-05:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-05:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m33:aula-05:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m33:aula-05:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m33:aula-05:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m33:aula-05:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-05:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-05:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-05:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-05:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m33:aula-05:i4:1",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m33:aula-05:i4:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m33:aula-05:i4:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m33:aula-05:i4:4",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m33:aula-05:i4:5",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m33:aula-05:i4:6",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-05:i4:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-05:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-05:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-05:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "item:rtg-2026:m33:aula-05:i5:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "item:rtg-2026:m33:aula-05:i5:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "item:rtg-2026:m33:aula-05:i5:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "item:rtg-2026:m33:aula-05:i5:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-05:i5:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-05:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-05:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "step:rtg-2026:m33:aula-05:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "step:rtg-2026:m33:aula-05:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "step:rtg-2026:m33:aula-05:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-05:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-05:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-05:c1:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-05:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-05:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-05:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-05:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-05:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-05:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-05:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-05:c2:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-05:c2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-05:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-05:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-05:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-05:rg:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-05:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-05:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-05:rg:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-05:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-05:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-05:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-05:rt:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-05:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-05:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-05:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-05:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-05:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-06:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-06:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-06:i1:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-06:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-06:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-06:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-06:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-06:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m33:aula-06:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-06:i2:1a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-06:i2:1b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m33:aula-06:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-06:i2:2a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-06:i2:2b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-06:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-06:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-06:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m33:aula-06:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m33:aula-06:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m33:aula-06:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m33:aula-06:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-06:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-06:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-06:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-06:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m33:aula-06:i4:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m33:aula-06:i4:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m33:aula-06:i4:3",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m33:aula-06:i4:4",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m33:aula-06:i4:5",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m33:aula-06:i4:6",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-06:i4:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-06:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-06:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-06:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "item:rtg-2026:m33:aula-06:i5:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "item:rtg-2026:m33:aula-06:i5:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "item:rtg-2026:m33:aula-06:i5:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "item:rtg-2026:m33:aula-06:i5:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-06:i5:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-06:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-06:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "step:rtg-2026:m33:aula-06:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "step:rtg-2026:m33:aula-06:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "step:rtg-2026:m33:aula-06:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-06:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-06:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-06:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-06:c1:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-06:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-06:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-06:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-06:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-06:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-06:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-06:c2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-06:c2:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-06:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-06:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-06:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-06:rg:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-06:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-06:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-06:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-06:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-06:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-06:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-06:rt:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-06:rt:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-06:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-06:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-06:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-06:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:hist"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-07:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-07:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-07:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-07:i1:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-07:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-07:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-07:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-07:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m33:aula-07:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-07:i2:1a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-07:i2:1b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "turn:rtg-2026:m33:aula-07:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-07:i2:2a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-07:i2:2b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-07:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-07:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-07:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m33:aula-07:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m33:aula-07:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m33:aula-07:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m33:aula-07:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-07:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-07:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-07:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-07:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "group:rtg-2026:m33:aula-07:i4:a",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "group:rtg-2026:m33:aula-07:i4:b",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "item:rtg-2026:m33:aula-07:i4:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "item:rtg-2026:m33:aula-07:i4:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "item:rtg-2026:m33:aula-07:i4:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "item:rtg-2026:m33:aula-07:i4:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-07:i4:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-07:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-07:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-07:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-07:i5:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-07:i5:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-07:i5:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-07:i5:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-07:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m33:aula-07:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "step:rtg-2026:m33:aula-07:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "step:rtg-2026:m33:aula-07:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "step:rtg-2026:m33:aula-07:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-07:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-07:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-07:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-07:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-07:c1:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-07:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-07:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-07:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-07:c2:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-07:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-07:c2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-07:c2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-07:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m33:aula-07:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-07:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-07:rg:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-07:rg:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-07:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-07:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-07:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-07:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-07:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-07:rt:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-07:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m33:aula-07:rt:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "option:rtg-2026:m33:aula-07:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-07:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m33:aula-07:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m33:center",
        "source:rtg-2026:m33:spread"
      ]
    }
  ],
  "wide": {
    "schemaVersion": 1,
    "namespace": "rtg-2026",
    "recovery": [
      {
        "competencyId": "competency:rtg-2026:m33:aula-01",
        "hook": "Leia a fila da esquerda para a direita e guarde o maior valor visto até agora.",
        "guided": {
          "id": "recovery-item:rtg-2026:m33:aula-01:guiada",
          "competencyIds": [
            "competency:rtg-2026:m33:aula-01"
          ],
          "prompt": "Na bancada, qual dos valores 17, 13, 33, 13 e 20 fica por último em ordem crescente?",
          "options": [
            {
              "id": "option:rtg-2026:m33:aula-01:rg:a",
              "label": "13"
            },
            {
              "id": "option:rtg-2026:m33:aula-01:rg:b",
              "label": "20"
            },
            {
              "id": "option:rtg-2026:m33:aula-01:rg:c",
              "label": "17"
            },
            {
              "id": "option:rtg-2026:m33:aula-01:rg:d",
              "label": "33"
            }
          ],
          "correctOptionId": "option:rtg-2026:m33:aula-01:rg:d",
          "feedback": {
            "correct": "Nenhuma das outras quatro leituras ultrapassa 33.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m33:hist",
            "source:rtg-2026:m33:center"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m33:aula-01:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m33:aula-01"
          ],
          "prompt": "Caio quer a distância do menor ao maior sinal no recorte com 10, 6, 26, 6 e 13. Quanto dá?",
          "options": [
            {
              "id": "option:rtg-2026:m33:aula-01:rt:a",
              "label": "20"
            },
            {
              "id": "option:rtg-2026:m33:aula-01:rt:b",
              "label": "10"
            },
            {
              "id": "option:rtg-2026:m33:aula-01:rt:c",
              "label": "6"
            },
            {
              "id": "option:rtg-2026:m33:aula-01:rt:d",
              "label": "26"
            }
          ],
          "correctOptionId": "option:rtg-2026:m33:aula-01:rt:a",
          "feedback": {
            "correct": "De 6 até 26 há uma distância de 20.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m33:hist",
            "source:rtg-2026:m33:center"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:m33:aula-02",
        "hook": "Descubra quanto o pixel ganhou antes de dividir esse ganho entre os três.",
        "guided": {
          "id": "recovery-item:rtg-2026:m33:aula-02:guiada",
          "competencyIds": [
            "competency:rtg-2026:m33:aula-02"
          ],
          "prompt": "No registro de Lia um pixel passou de 13 a 91 e dois continuaram em 13. Que parte desse salto aparece como aumento da média?",
          "options": [
            {
              "id": "option:rtg-2026:m33:aula-02:rg:a",
              "label": "26"
            },
            {
              "id": "option:rtg-2026:m33:aula-02:rg:b",
              "label": "13"
            },
            {
              "id": "option:rtg-2026:m33:aula-02:rg:c",
              "label": "39"
            },
            {
              "id": "option:rtg-2026:m33:aula-02:rg:d",
              "label": "91"
            }
          ],
          "correctOptionId": "option:rtg-2026:m33:aula-02:rg:a",
          "feedback": {
            "correct": "O pixel ganhou 78 e a média ganhou um terço disso, 26.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m33:center"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m33:aula-02:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m33:aula-02"
          ],
          "prompt": "Uma falha isolada levou o último sinal de 6 a 42. Os outros dois continuam em 6. Qual é a mediana do trio após a falha?",
          "options": [
            {
              "id": "option:rtg-2026:m33:aula-02:rt:a",
              "label": "12"
            },
            {
              "id": "option:rtg-2026:m33:aula-02:rt:b",
              "label": "6"
            },
            {
              "id": "option:rtg-2026:m33:aula-02:rt:c",
              "label": "42"
            },
            {
              "id": "option:rtg-2026:m33:aula-02:rt:d",
              "label": "18"
            }
          ],
          "correctOptionId": "option:rtg-2026:m33:aula-02:rt:b",
          "feedback": {
            "correct": "Na sequência 6, 6, 42, a segunda leitura continua em 6.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m33:center"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:m33:aula-03",
        "hook": "Meça a faixa de A e a de B separadamente. Quanto da maior fica fora da menor?",
        "guided": {
          "id": "recovery-item:rtg-2026:m33:aula-03:guiada",
          "competencyIds": [
            "competency:rtg-2026:m33:aula-03"
          ],
          "prompt": "No gráfico do laboratório, A cobre 37 a 63 e B cobre 11 a 89. Que diferença sobra ao descontar a largura de A da de B?",
          "options": [
            {
              "id": "option:rtg-2026:m33:aula-03:rg:a",
              "label": "78"
            },
            {
              "id": "option:rtg-2026:m33:aula-03:rg:b",
              "label": "52"
            },
            {
              "id": "option:rtg-2026:m33:aula-03:rg:c",
              "label": "26"
            },
            {
              "id": "option:rtg-2026:m33:aula-03:rg:d",
              "label": "3"
            }
          ],
          "correctOptionId": "option:rtg-2026:m33:aula-03:rg:b",
          "feedback": {
            "correct": "Retirar 26 de 78 deixa duas sobras de 26.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m33:spread",
            "source:rtg-2026:m33:center"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m33:aula-03:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m33:aula-03"
          ],
          "prompt": "Na exportação, os extremos são 44 e 56 para A e 32 e 68 para B. Quantas vezes a amplitude de A cabe na de B?",
          "options": [
            {
              "id": "option:rtg-2026:m33:aula-03:rt:a",
              "label": "24"
            },
            {
              "id": "option:rtg-2026:m33:aula-03:rt:b",
              "label": "12"
            },
            {
              "id": "option:rtg-2026:m33:aula-03:rt:c",
              "label": "3"
            },
            {
              "id": "option:rtg-2026:m33:aula-03:rt:d",
              "label": "36"
            }
          ],
          "correctOptionId": "option:rtg-2026:m33:aula-03:rt:c",
          "feedback": {
            "correct": "Três intervalos de 12 preenchem os 36 de B.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m33:spread",
            "source:rtg-2026:m33:center"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:m33:aula-04",
        "hook": "Ponha o zero da régua em Q1 e leia até a mediana.",
        "guided": {
          "id": "recovery-item:rtg-2026:m33:aula-04:guiada",
          "competencyIds": [
            "competency:rtg-2026:m33:aula-04"
          ],
          "prompt": "A caixa do teste começa em 13, cruza a mediana em 26 e termina em 52. Que distância separa o início da mediana?",
          "options": [
            {
              "id": "option:rtg-2026:m33:aula-04:rg:a",
              "label": "91"
            },
            {
              "id": "option:rtg-2026:m33:aula-04:rg:b",
              "label": "39"
            },
            {
              "id": "option:rtg-2026:m33:aula-04:rg:c",
              "label": "13"
            },
            {
              "id": "option:rtg-2026:m33:aula-04:rg:d",
              "label": "26"
            }
          ],
          "correctOptionId": "option:rtg-2026:m33:aula-04:rg:c",
          "feedback": {
            "correct": "Pare em 26 e desconte a borda inicial de 13.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m33:location",
            "source:rtg-2026:m33:spread"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m33:aula-04:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m33:aula-04"
          ],
          "prompt": "Caio marcou os quartis 6, 12 e 24 na ficha. Quanto falta da mediana até o terceiro quartil?",
          "options": [
            {
              "id": "option:rtg-2026:m33:aula-04:rt:a",
              "label": "42"
            },
            {
              "id": "option:rtg-2026:m33:aula-04:rt:b",
              "label": "18"
            },
            {
              "id": "option:rtg-2026:m33:aula-04:rt:c",
              "label": "6"
            },
            {
              "id": "option:rtg-2026:m33:aula-04:rt:d",
              "label": "12"
            }
          ],
          "correctOptionId": "option:rtg-2026:m33:aula-04:rt:d",
          "feedback": {
            "correct": "A metade superior vai da marca 12 à marca 24.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m33:location",
            "source:rtg-2026:m33:spread"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:m33:aula-05",
        "hook": "Cubra as barras da direita. Que contagens ainda estão visíveis?",
        "guided": {
          "id": "recovery-item:rtg-2026:m33:aula-05:guiada",
          "competencyIds": [
            "competency:rtg-2026:m33:aula-05"
          ],
          "prompt": "Caio junta as classes de 65 e 13 pixels e deixa as duas de 52 à direita. Quantos pixels ele agrupou à esquerda?",
          "options": [
            {
              "id": "option:rtg-2026:m33:aula-05:rg:a",
              "label": "182"
            },
            {
              "id": "option:rtg-2026:m33:aula-05:rg:b",
              "label": "104"
            },
            {
              "id": "option:rtg-2026:m33:aula-05:rg:c",
              "label": "65"
            },
            {
              "id": "option:rtg-2026:m33:aula-05:rg:d",
              "label": "78"
            }
          ],
          "correctOptionId": "option:rtg-2026:m33:aula-05:rg:d",
          "feedback": {
            "correct": "O par escolhido reúne 65 mais 13 pixels.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m33:hist"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m33:aula-05:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m33:aula-05"
          ],
          "prompt": "No recorte de controle há quatro contagens de 30, 6, 24 e 24. Quantos pixels devem continuar no recorte após agrupar?",
          "options": [
            {
              "id": "option:rtg-2026:m33:aula-05:rt:a",
              "label": "84"
            },
            {
              "id": "option:rtg-2026:m33:aula-05:rt:b",
              "label": "30"
            },
            {
              "id": "option:rtg-2026:m33:aula-05:rt:c",
              "label": "36"
            },
            {
              "id": "option:rtg-2026:m33:aula-05:rt:d",
              "label": "48"
            }
          ],
          "correctOptionId": "option:rtg-2026:m33:aula-05:rt:a",
          "feedback": {
            "correct": "As barras novas têm 36 e 48 e preservam os 84 pixels.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m33:hist"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:m33:aula-06",
        "hook": "Para desfazer uma média, multiplique pelo número de pixels que entraram nela.",
        "guided": {
          "id": "recovery-item:rtg-2026:m33:aula-06:guiada",
          "competencyIds": [
            "competency:rtg-2026:m33:aula-06"
          ],
          "prompt": "Na bancada B tem três pontos com média 65 e A um de valor 13. Que soma produziu a média de B?",
          "options": [
            {
              "id": "option:rtg-2026:m33:aula-06:rg:a",
              "label": "195"
            },
            {
              "id": "option:rtg-2026:m33:aula-06:rg:b",
              "label": "208"
            },
            {
              "id": "option:rtg-2026:m33:aula-06:rg:c",
              "label": "39"
            },
            {
              "id": "option:rtg-2026:m33:aula-06:rg:d",
              "label": "52"
            }
          ],
          "correctOptionId": "option:rtg-2026:m33:aula-06:rg:a",
          "feedback": {
            "correct": "Para três valores com média 65, a soma é 195.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m33:center",
            "source:rtg-2026:m33:hist"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m33:aula-06:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m33:aula-06"
          ],
          "prompt": "Para exportar a soma do recorte, Caio reúne um pixel de valor 6 e três com média 30. Qual total deve salvar?",
          "options": [
            {
              "id": "option:rtg-2026:m33:aula-06:rt:a",
              "label": "18"
            },
            {
              "id": "option:rtg-2026:m33:aula-06:rt:b",
              "label": "96"
            },
            {
              "id": "option:rtg-2026:m33:aula-06:rt:c",
              "label": "24"
            },
            {
              "id": "option:rtg-2026:m33:aula-06:rt:d",
              "label": "90"
            }
          ],
          "correctOptionId": "option:rtg-2026:m33:aula-06:rt:b",
          "feedback": {
            "correct": "Some o sinal 6 aos 90 do trio para exportar 96.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m33:center",
            "source:rtg-2026:m33:hist"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:m33:aula-07",
        "hook": "Na régua, marque a menor e a maior largura. Meça o espaço entre elas.",
        "guided": {
          "id": "recovery-item:rtg-2026:m33:aula-07:guiada",
          "competencyIds": [
            "competency:rtg-2026:m33:aula-07"
          ],
          "prompt": "No registro de 18, 19, 20, 21 e 48 mm, qual amplitude em mm resulta da subtração entre a última e a primeira marca?",
          "options": [
            {
              "id": "option:rtg-2026:m33:aula-07:rg:a",
              "label": "20"
            },
            {
              "id": "option:rtg-2026:m33:aula-07:rg:b",
              "label": "30"
            },
            {
              "id": "option:rtg-2026:m33:aula-07:rg:c",
              "label": "48"
            },
            {
              "id": "option:rtg-2026:m33:aula-07:rg:d",
              "label": "5"
            }
          ],
          "correctOptionId": "option:rtg-2026:m33:aula-07:rg:b",
          "feedback": {
            "correct": "Restam 30 mm depois de retirar 18 de 48.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m33:center",
            "source:rtg-2026:m33:spread"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m33:aula-07:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m33:aula-07"
          ],
          "prompt": "Entre as leituras de 11, 12, 13, 14 e 41 mm, que máximo em mm deve constar na etiqueta do ensaio?",
          "options": [
            {
              "id": "option:rtg-2026:m33:aula-07:rt:a",
              "label": "13"
            },
            {
              "id": "option:rtg-2026:m33:aula-07:rt:b",
              "label": "5"
            },
            {
              "id": "option:rtg-2026:m33:aula-07:rt:c",
              "label": "41"
            },
            {
              "id": "option:rtg-2026:m33:aula-07:rt:d",
              "label": "30"
            }
          ],
          "correctOptionId": "option:rtg-2026:m33:aula-07:rt:c",
          "feedback": {
            "correct": "A marca de 41 mm ultrapassa todas as outras da ficha.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m33:center",
            "source:rtg-2026:m33:spread"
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
      "materialSha256": "f3f5ca42552c8295af24e66f20cbc10343e7a0381086dee7e897d1a36e490e67"
    },
    {
      "schemaVersion": 1,
      "gate": "editorial",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "f3f5ca42552c8295af24e66f20cbc10343e7a0381086dee7e897d1a36e490e67"
    },
    {
      "schemaVersion": 1,
      "gate": "accessibility",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "f3f5ca42552c8295af24e66f20cbc10343e7a0381086dee7e897d1a36e490e67"
    },
    {
      "schemaVersion": 1,
      "gate": "rights",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "f3f5ca42552c8295af24e66f20cbc10343e7a0381086dee7e897d1a36e490e67"
    },
    {
      "schemaVersion": 1,
      "gate": "schema",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "f3f5ca42552c8295af24e66f20cbc10343e7a0381086dee7e897d1a36e490e67"
    },
    {
      "schemaVersion": 1,
      "gate": "product",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "f3f5ca42552c8295af24e66f20cbc10343e7a0381086dee7e897d1a36e490e67"
    }
  ],
  "promotedAt": "2026-11-06T00:00:00.000Z",
  "promotionRef": "ADR-2026-11-05-delegacao-de-decisao-e-producao-ampla"
};
