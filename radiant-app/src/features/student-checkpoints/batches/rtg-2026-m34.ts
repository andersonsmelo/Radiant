// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { ProductionBatchV1 } from '../ProductionBatch';

export const RTG_2026_M34: ProductionBatchV1 = {
  "schemaVersion": 1,
  "state": "promoted",
  "batchId": "batch:rtg-2026:m34",
  "materialSha256": "a2088446e1b8fb15813ee8a1edec9b88f6fddddbf34b31b66adecfe5501150d9",
  "trackId": "track:rtg-2026:m34",
  "unitId": "unit:rtg-2026:m34",
  "contentVersion": "rtg-2026-m34-v1",
  "competencyIds": [
    "competency:rtg-2026:m34:aula-01",
    "competency:rtg-2026:m34:aula-02",
    "competency:rtg-2026:m34:aula-03",
    "competency:rtg-2026:m34:aula-04",
    "competency:rtg-2026:m34:aula-05",
    "competency:rtg-2026:m34:aula-06",
    "competency:rtg-2026:m34:aula-07"
  ],
  "sources": [
    {
      "id": "source:rtg-2026:m34:physics",
      "title": "Diagnostic Radiology Physics, chapters 4 and 7",
      "publisher": "IAEA",
      "url": "https://www-pub.iaea.org/MTCD/Publications/PDF/Pub1564webNew-74666420.pdf",
      "accessedAt": "2026-12-23",
      "use": "factual-reference",
      "licenseNote": "Consulta factual com exemplos autorais."
    },
    {
      "id": "source:rtg-2026:m34:qc",
      "title": "Handbook of Basic Quality Control Tests for Diagnostic Radiology",
      "publisher": "IAEA",
      "url": "https://www-pub.iaea.org/MTCD/publications/PDF/PUB2021_web.pdf",
      "accessedAt": "2026-12-23",
      "use": "factual-reference",
      "licenseNote": "Consulta factual com exemplos autorais."
    }
  ],
  "activities": [
    {
      "id": "activity:rtg-2026:m34:aula-01",
      "competencyIds": [
        "competency:rtg-2026:m34:aula-01"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m34-v1",
        "sourceIds": [
          "source:rtg-2026:m34:physics",
          "source:rtg-2026:m34:qc"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m34:aula-01:abertura",
          "role": "hook",
          "payload": {
            "title": "Entre dois pontos",
            "body": "Hoje você vai conseguir converter o passo de uma grade em amostras por mm.",
            "dialogue": {
              "setting": "Estação de análise",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "O dobro de pontos pede o dobro do passo?"
                },
                {
                  "speaker": "lia",
                  "text": "Vou desenhar um ponto em cada centro do detector."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m34:aula-01:conceito",
          "role": "concept",
          "payload": {
            "title": "Entre dois pontos",
            "body": "Imagine uma régua sobre as linhas do monitor. O passo é a distância entre centros consecutivos. A frequência de amostragem é um dividido pelo passo em mm. Por exemplo, 0,25 mm dá quatro amostras por mm. Em um trecho que inclui os dois centros extremos, conte um ponto a mais que o número de intervalos.",
            "keyPoints": [
              "O passo é a distância entre centros consecutivos.",
              "Em um trecho que inclui os dois centros extremos, conte um ponto a mais que o número de intervalos."
            ],
            "visual": "monitor-e-padrao-de-teste"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-01:i1",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-01"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: No padrão de teste, o passo é de 0,25 mm. Quantos intervalos cabem nos 3 mm da régua?"
            },
            "help": "Quantos quartos de milímetro formam um milímetro?",
            "type": "multiple-choice",
            "feedback": {
              "correct": "Cada milímetro exige quatro avanços e há três milímetros.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "No padrão de teste, o passo é de 0,25 mm. Quantos intervalos cabem nos 3 mm da régua?",
              "options": [
                {
                  "id": "option:rtg-2026:m34:aula-01:i1:a",
                  "label": "4",
                  "explanation": "Quatro intervalos cobrem apenas o primeiro milímetro."
                },
                {
                  "id": "option:rtg-2026:m34:aula-01:i1:b",
                  "label": "13",
                  "explanation": "Treze inclui o centro de partida, que não é um avanço."
                },
                {
                  "id": "option:rtg-2026:m34:aula-01:i1:c",
                  "label": "8",
                  "explanation": "Oito passos levam até 2 mm e falta mais um milímetro."
                },
                {
                  "id": "option:rtg-2026:m34:aula-01:i1:d",
                  "label": "12",
                  "explanation": "Cada milímetro exige quatro avanços e há três milímetros."
                }
              ],
              "correctOptionId": "option:rtg-2026:m34:aula-01:i1:d"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-01:i2",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-01"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Duda anotou mais centros do que intervalos. Como conferir a régua com ela?"
            },
            "help": "Antes do primeiro salto já há uma marca.",
            "type": "conversation",
            "feedback": {
              "correct": "Contar a origem resolve a diferença de uma marca.",
              "incorrect": "Um intervalo exige um ponto de partida e outro de chegada."
            },
            "payload": {
              "prompt": "Duda anotou mais centros do que intervalos. Como conferir a régua com ela?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m34:aula-01:i2:1",
                  "line": "Conto o primeiro centro?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m34:aula-01:i2:1a",
                      "label": "Conte só a ponta final de cada intervalo.",
                      "reply": "Se eu marcar só as chegadas, perco o ponto de partida."
                    },
                    {
                      "id": "option:rtg-2026:m34:aula-01:i2:1b",
                      "label": "Inclua as duas pontas.",
                      "reply": "Vou marcar o zero com um ponto também."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m34:aula-01:i2:1b"
                },
                {
                  "id": "turn:rtg-2026:m34:aula-01:i2:2",
                  "line": "Se minha grade avança 1/5 mm por vez, quantas amostras há por mm?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m34:aula-01:i2:2a",
                      "label": "5",
                      "reply": "Cinco passos de 1/5 mm fecham a primeira divisão da régua."
                    },
                    {
                      "id": "option:rtg-2026:m34:aula-01:i2:2b",
                      "label": "16",
                      "reply": "O centro inicial se soma aos 15 finais de intervalo."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m34:aula-01:i2:2a"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-01:i3",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-01"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: No trecho de 3 mm, Lia incluiu as pontas e usou passo de 1/7 mm. Como associar as contagens às medidas?"
            },
            "help": "Diferencie uma taxa por mm da contagem no trecho todo.",
            "type": "matching",
            "feedback": {
              "correct": "A grade tem 21 divisões delimitadas por 22 centros.",
              "incorrect": "Multiplique a densidade pelo trecho antes de incluir a origem."
            },
            "payload": {
              "prompt": "No trecho de 3 mm, Lia incluiu as pontas e usou passo de 1/7 mm. Como associar as contagens às medidas?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m34:aula-01:i3:1",
                  "left": "Intervalos em 3 mm",
                  "right": "21"
                },
                {
                  "id": "pair:rtg-2026:m34:aula-01:i3:2",
                  "left": "Amostras por mm",
                  "right": "7"
                },
                {
                  "id": "pair:rtg-2026:m34:aula-01:i3:3",
                  "left": "Centros nas duas pontas e no interior",
                  "right": "22"
                },
                {
                  "id": "pair:rtg-2026:m34:aula-01:i3:4",
                  "left": "Intervalos em 2 mm",
                  "right": "14"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-01:i4",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-01"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Rodada rápida: Caio marcou de 0 a 3 mm inclusive, a cada 1/8 mm. Quais registros descrevem a grade dele?"
            },
            "help": "Oito avanços levam a régua até a primeira marca inteira.",
            "type": "blitz",
            "feedback": {
              "correct": "A marca final fica três grupos de oito passos após o zero.",
              "incorrect": "Na leitura por mm importa o espaçamento, não o total de marcas."
            },
            "payload": {
              "prompt": "Caio marcou de 0 a 3 mm inclusive, a cada 1/8 mm. Quais registros descrevem a grade dele?",
              "statements": [
                {
                  "id": "statement:rtg-2026:m34:aula-01:i4:1",
                  "text": "Intervalos em 3 mm = 8.",
                  "isTrue": false,
                  "explanation": "Oito avanços só levam ao primeiro terço do trajeto."
                },
                {
                  "id": "statement:rtg-2026:m34:aula-01:i4:2",
                  "text": "Amostras por mm = 8.",
                  "isTrue": true,
                  "explanation": "O inverso de um oitavo dá oito amostras por mm."
                },
                {
                  "id": "statement:rtg-2026:m34:aula-01:i4:3",
                  "text": "Centros nas duas pontas e no interior = 25.",
                  "isTrue": true,
                  "explanation": "As posições vão do índice zero ao índice 24 inclusive."
                },
                {
                  "id": "statement:rtg-2026:m34:aula-01:i4:4",
                  "text": "Intervalos em 2 mm = 24.",
                  "isTrue": false,
                  "explanation": "O terceiro milímetro acrescenta oito intervalos aos 16 de dois."
                },
                {
                  "id": "statement:rtg-2026:m34:aula-01:i4:5",
                  "text": "Amostras por mm = 25.",
                  "isTrue": false,
                  "explanation": "Vinte e cinco é a contagem da régua inteira, com as pontas."
                },
                {
                  "id": "statement:rtg-2026:m34:aula-01:i4:6",
                  "text": "Intervalos em 3 mm = 24.",
                  "isTrue": true,
                  "explanation": "Dividir 3 mm por 1/8 mm produz 24 saltos."
                }
              ],
              "passCount": 5
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-01:i5",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-01"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Ordenação: A bancada oferece quatro passos em mm. Como ordenar as grades da menor para a maior densidade de amostragem?"
            },
            "help": "A grade mais espaçada coleta menos pontos por mm.",
            "type": "ordering",
            "feedback": {
              "correct": "Amostras por mm em ordem crescente · 4 < 6 < 9 < 12.",
              "incorrect": "Ordenar pelas frações em ordem crescente inverte a resposta. O menor passo permite mais coletas por mm."
            },
            "payload": {
              "prompt": "A bancada oferece quatro passos em mm. Como ordenar as grades da menor para a maior densidade de amostragem?",
              "items": [
                {
                  "id": "item:rtg-2026:m34:aula-01:i5:4",
                  "label": "1/12"
                },
                {
                  "id": "item:rtg-2026:m34:aula-01:i5:2",
                  "label": "1/6"
                },
                {
                  "id": "item:rtg-2026:m34:aula-01:i5:1",
                  "label": "1/4"
                },
                {
                  "id": "item:rtg-2026:m34:aula-01:i5:3",
                  "label": "1/9"
                }
              ],
              "correctOrder": [
                "item:rtg-2026:m34:aula-01:i5:1",
                "item:rtg-2026:m34:aula-01:i5:2",
                "item:rtg-2026:m34:aula-01:i5:3",
                "item:rtg-2026:m34:aula-01:i5:4"
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m34:aula-01:fecho",
          "role": "closing",
          "payload": {
            "title": "Entre dois pontos",
            "body": "Na próxima ficha de detector, leia o passo em mm e calcule seu inverso. Se a tarefa pedir centros em um trecho fechado, lembre de contar as duas pontas.",
            "tone": "positive"
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:m34:aula-02",
      "competencyIds": [
        "competency:rtg-2026:m34:aula-02"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m34-v1",
        "sourceIds": [
          "source:rtg-2026:m34:physics",
          "source:rtg-2026:m34:qc"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m34:aula-02:abertura",
          "role": "hook",
          "payload": {
            "title": "Um ciclo completo",
            "body": "Hoje você vai conseguir contar pares de linhas por mm em um padrão periódico.",
            "dialogue": {
              "setting": "Estação de análise",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "Cada faixa clara vale um ciclo inteiro sozinha?"
                },
                {
                  "speaker": "lia",
                  "text": "Passe a ponta do lápis de uma faixa clara até a próxima."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m34:aula-02:conceito",
          "role": "concept",
          "payload": {
            "title": "Um ciclo completo",
            "body": "No padrão do monitor, percorra as faixas na direção perpendicular às linhas. Uma faixa clara e uma escura formam um ciclo. Divida os ciclos completos pela extensão em mm para obter a frequência espacial. Entre faixas vizinhas há uma transição. Ignore as bordas externas do padrão.",
            "keyPoints": [
              "Uma faixa clara e uma escura formam um ciclo.",
              "Ignore as bordas externas do padrão."
            ],
            "visual": "monitor-e-padrao-de-teste"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-02:i1",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-02"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: No monitor há 16 faixas alternadas em 2 mm. Quantas mudanças de tom você cruza sem contar as bordas externas?"
            },
            "help": "Duas faixas vizinhas compartilham uma fronteira.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "Ao entrar na primeira faixa ainda não houve troca entre vizinhas. Sobram 15 passagens.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "No monitor há 16 faixas alternadas em 2 mm. Quantas mudanças de tom você cruza sem contar as bordas externas?",
              "options": [
                {
                  "id": "option:rtg-2026:m34:aula-02:i1:a",
                  "label": "15",
                  "explanation": "Ao entrar na primeira faixa ainda não houve troca entre vizinhas. Sobram 15 passagens."
                },
                {
                  "id": "option:rtg-2026:m34:aula-02:i1:b",
                  "label": "16",
                  "explanation": "Dezesseis inclui uma entrada pela borda externa."
                },
                {
                  "id": "option:rtg-2026:m34:aula-02:i1:c",
                  "label": "8",
                  "explanation": "Oito conta pares completos em vez das mudanças de tom."
                },
                {
                  "id": "option:rtg-2026:m34:aula-02:i1:d",
                  "label": "4",
                  "explanation": "Quatro é a frequência por mm após dividir os oito pares por dois."
                }
              ],
              "correctOptionId": "option:rtg-2026:m34:aula-02:i1:a"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-02:i2",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-02"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Duda marcou cada transição do alvo como um ciclo. O que falta na contagem?"
            },
            "help": "Siga uma faixa clara até o início da próxima clara.",
            "type": "conversation",
            "feedback": {
              "correct": "Você seguiu a sequência de claro a escuro e de volta a claro.",
              "incorrect": "Uma transição sozinha ainda deixa a cor invertida."
            },
            "payload": {
              "prompt": "Duda marcou cada transição do alvo como um ciclo. O que falta na contagem?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m34:aula-02:i2:1",
                  "line": "Cada borda é um par?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m34:aula-02:i2:1a",
                      "label": "Junte clara e escura.",
                      "reply": "Vou contar as duplas com o lápis."
                    },
                    {
                      "id": "option:rtg-2026:m34:aula-02:i2:1b",
                      "label": "Conte toda mudança de tom como um ciclo.",
                      "reply": "Duas mudanças de tom me levam de volta à fase inicial."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m34:aula-02:i2:1a"
                },
                {
                  "id": "turn:rtg-2026:m34:aula-02:i2:2",
                  "line": "Contei 20 faixas alternadas em 2 mm. Quantos pares por mm escrevo?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m34:aula-02:i2:2a",
                      "label": "10",
                      "reply": "Agrupar as faixas duas a duas dá 10 ciclos."
                    },
                    {
                      "id": "option:rtg-2026:m34:aula-02:i2:2b",
                      "label": "5",
                      "reply": "Vinte faixas dão dez pares em 2 mm, ou cinco por mm."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m34:aula-02:i2:2b"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-02:i3",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-02"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: O alvo tem 28 faixas iguais alternando tons em 2 mm. Que contagem corresponde a cada descrição?"
            },
            "help": "Um par inteiro ocupa duas larguras de faixa.",
            "type": "matching",
            "feedback": {
              "correct": "A mesma régua comporta 14 ciclos e 27 divisórias internas.",
              "incorrect": "Depois de formar pares, confira se a ficha pede o total ou a taxa."
            },
            "payload": {
              "prompt": "O alvo tem 28 faixas iguais alternando tons em 2 mm. Que contagem corresponde a cada descrição?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m34:aula-02:i3:1",
                  "left": "Transições internas",
                  "right": "27"
                },
                {
                  "id": "pair:rtg-2026:m34:aula-02:i3:2",
                  "left": "Pares de linhas por mm",
                  "right": "7"
                },
                {
                  "id": "pair:rtg-2026:m34:aula-02:i3:3",
                  "left": "Ciclos no trecho inteiro",
                  "right": "14"
                },
                {
                  "id": "pair:rtg-2026:m34:aula-02:i3:4",
                  "left": "Faixas individuais",
                  "right": "28"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-02:i4",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-02"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Rodada rápida: Na ampliação, Caio distingue 32 faixas alternadas nos 2 mm originais. Quais conclusões dele são válidas?"
            },
            "help": "A ampliação preserva o comprimento físico do alvo.",
            "type": "blitz",
            "feedback": {
              "correct": "A contagem física do alvo sobrevive à ampliação.",
              "incorrect": "Refaça o trajeto perpendicular às faixas, sem incluir a moldura."
            },
            "payload": {
              "prompt": "Na ampliação, Caio distingue 32 faixas alternadas nos 2 mm originais. Quais conclusões dele são válidas?",
              "statements": [
                {
                  "id": "statement:rtg-2026:m34:aula-02:i4:1",
                  "text": "Transições internas = 31.",
                  "isTrue": true,
                  "explanation": "A primeira faixa precisa de outras 31 para completar o desenho."
                },
                {
                  "id": "statement:rtg-2026:m34:aula-02:i4:2",
                  "text": "Pares de linhas por mm = 8.",
                  "isTrue": true,
                  "explanation": "Metade dos 16 ciclos cabe em cada milímetro."
                },
                {
                  "id": "statement:rtg-2026:m34:aula-02:i4:3",
                  "text": "Ciclos no trecho inteiro = 32.",
                  "isTrue": false,
                  "explanation": "Contar cada cor como ciclo duplica o total verdadeiro."
                },
                {
                  "id": "statement:rtg-2026:m34:aula-02:i4:4",
                  "text": "Faixas individuais = 31.",
                  "isTrue": false,
                  "explanation": "Há uma faixa a mais do que fronteiras internas."
                },
                {
                  "id": "statement:rtg-2026:m34:aula-02:i4:5",
                  "text": "Ciclos no trecho inteiro = 16.",
                  "isTrue": true,
                  "explanation": "Dezesseis duplas esgotam as 32 faixas."
                },
                {
                  "id": "statement:rtg-2026:m34:aula-02:i4:6",
                  "text": "Transições internas = 8.",
                  "isTrue": false,
                  "explanation": "A taxa de oito pares por mm não conta as bordas individuais."
                }
              ],
              "passCount": 5
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-02:i5",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-02"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Ordenação: As etiquetas indicam quantas faixas alternadas há em 2 mm. Em que ordem testar os alvos da menor à maior frequência espacial?"
            },
            "help": "Todos os alvos ocupam o mesmo trecho da régua.",
            "type": "ordering",
            "feedback": {
              "correct": "Pares de linhas por mm em ordem crescente · 4 < 6 < 9 < 12.",
              "incorrect": "Se você contou só faixas, divida por dois para formar pares e por dois novamente para passar de 2 mm a 1 mm."
            },
            "payload": {
              "prompt": "As etiquetas indicam quantas faixas alternadas há em 2 mm. Em que ordem testar os alvos da menor à maior frequência espacial?",
              "items": [
                {
                  "id": "item:rtg-2026:m34:aula-02:i5:4",
                  "label": "48"
                },
                {
                  "id": "item:rtg-2026:m34:aula-02:i5:1",
                  "label": "16"
                },
                {
                  "id": "item:rtg-2026:m34:aula-02:i5:2",
                  "label": "24"
                },
                {
                  "id": "item:rtg-2026:m34:aula-02:i5:3",
                  "label": "36"
                }
              ],
              "correctOrder": [
                "item:rtg-2026:m34:aula-02:i5:1",
                "item:rtg-2026:m34:aula-02:i5:2",
                "item:rtg-2026:m34:aula-02:i5:3",
                "item:rtg-2026:m34:aula-02:i5:4"
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m34:aula-02:fecho",
          "role": "closing",
          "payload": {
            "title": "Um ciclo completo",
            "body": "No padrão de linhas, comece contando pares claros e escuros. Divida pela extensão apenas quando precisar da frequência por mm.",
            "tone": "positive"
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:m34:aula-03",
      "competencyIds": [
        "competency:rtg-2026:m34:aula-03"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m34-v1",
        "sourceIds": [
          "source:rtg-2026:m34:physics",
          "source:rtg-2026:m34:qc"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m34:aula-03:abertura",
          "role": "hook",
          "payload": {
            "title": "Perto do limite",
            "body": "Hoje você vai conseguir calcular o limite de Nyquist e reconhecer o efeito da fase.",
            "dialogue": {
              "setting": "Estação de análise",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "Dois pontos por ciclo garantem que verei as faixas?"
                },
                {
                  "speaker": "lia",
                  "text": "Experimente mover a régua um pouco para a direita."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m34:aula-03:conceito",
          "role": "concept",
          "payload": {
            "title": "Perto do limite",
            "body": "O limite de Nyquist vale metade da frequência de amostragem. Uma senoide exatamente nesse limite pode desaparecer se todas as amostras caírem nos cruzamentos do nível médio. Deslocar a grade muda a fase observada. Para representar o padrão, mantenha a frequência do sinal abaixo do limite e considere a resposta do sistema.",
            "keyPoints": [
              "Uma senoide exatamente nesse limite pode desaparecer se todas as amostras caírem nos cruzamentos do nível médio.",
              "Para representar o padrão, mantenha a frequência do sinal abaixo do limite e considere a resposta do sistema."
            ],
            "visual": "monitor-e-padrao-de-teste"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-03:i1",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-03"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Na grade A do laboratório há 16 intervalos iguais em 2 mm. Qual é a taxa de amostragem por mm?"
            },
            "help": "Reduza o trecho de dois milímetros à metade.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "Distribuir os 16 intervalos por 2 mm dá oito por mm.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Na grade A do laboratório há 16 intervalos iguais em 2 mm. Qual é a taxa de amostragem por mm?",
              "options": [
                {
                  "id": "option:rtg-2026:m34:aula-03:i1:a",
                  "label": "12",
                  "explanation": "Doze seria o limite da grade três vezes mais densa, não a taxa de A."
                },
                {
                  "id": "option:rtg-2026:m34:aula-03:i1:b",
                  "label": "8",
                  "explanation": "Distribuir os 16 intervalos por 2 mm dá oito por mm."
                },
                {
                  "id": "option:rtg-2026:m34:aula-03:i1:c",
                  "label": "24",
                  "explanation": "Triplicar antes de responder muda a grade de referência."
                },
                {
                  "id": "option:rtg-2026:m34:aula-03:i1:d",
                  "label": "4",
                  "explanation": "Ao reduzir a taxa à metade você já passou para Nyquist."
                }
              ],
              "correctOptionId": "option:rtg-2026:m34:aula-03:i1:b"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-03:i2",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-03"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: A senoide sumiu na tela de Duda bem no limite de Nyquist. Como a posição da grade explica isso?"
            },
            "help": "Imagine os pontos coincidindo com a linha média.",
            "type": "conversation",
            "feedback": {
              "correct": "O deslocamento altera a altura observada sem alterar o passo.",
              "incorrect": "Nos cruzamentos da linha média a onda parece plana."
            },
            "payload": {
              "prompt": "A senoide sumiu na tela de Duda bem no limite de Nyquist. Como a posição da grade explica isso?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m34:aula-03:i2:1",
                  "line": "No limite, a fase importa?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m34:aula-03:i2:1a",
                      "label": "Não, dois pontos sempre mostram a oscilação.",
                      "reply": "Mas posso colher apenas cruzamentos do nível médio."
                    },
                    {
                      "id": "option:rtg-2026:m34:aula-03:i2:1b",
                      "label": "Sim, pode ocultar o sinal.",
                      "reply": "Vou deslocar a grade sem mexer na frequência."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m34:aula-03:i2:1b"
                },
                {
                  "id": "turn:rtg-2026:m34:aula-03:i2:2",
                  "line": "Minha grade A coleta 10 amostras por mm. Onde fica o limite em ciclos por mm?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m34:aula-03:i2:2a",
                      "label": "5",
                      "reply": "Com dez amostras, cinco ciclos por mm já ficam no limite."
                    },
                    {
                      "id": "option:rtg-2026:m34:aula-03:i2:2b",
                      "label": "15",
                      "reply": "Em B, metade de 30 dá o limite de 15 ciclos por mm."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m34:aula-03:i2:2a"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-03:i3",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-03"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: A coleta 14 amostras por mm e B coleta o triplo. Como ligar cada grade à taxa e ao limite dela?"
            },
            "help": "Para cada grade, escreva a taxa e depois sua metade.",
            "type": "matching",
            "feedback": {
              "correct": "Triplicar os pontos também triplicou o limite.",
              "incorrect": "Faça duas colunas, uma para amostras e outra para ciclos."
            },
            "payload": {
              "prompt": "A coleta 14 amostras por mm e B coleta o triplo. Como ligar cada grade à taxa e ao limite dela?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m34:aula-03:i3:1",
                  "left": "Amostras por mm em A",
                  "right": "14"
                },
                {
                  "id": "pair:rtg-2026:m34:aula-03:i3:2",
                  "left": "Nyquist de A em ciclos por mm",
                  "right": "7"
                },
                {
                  "id": "pair:rtg-2026:m34:aula-03:i3:3",
                  "left": "Nyquist de B em ciclos por mm",
                  "right": "21"
                },
                {
                  "id": "pair:rtg-2026:m34:aula-03:i3:4",
                  "left": "Amostras por mm em B",
                  "right": "42"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-03:i4",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-03"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Rodada rápida: No controle, A registra 16 pontos por mm e B triplica essa densidade. Que valores da ficha você aprovaria?"
            },
            "help": "Mudar a fase não altera o limite calculado.",
            "type": "blitz",
            "feedback": {
              "correct": "As duas grades mantêm a relação de dois pontos por ciclo no limite.",
              "incorrect": "O limite de cada grade vem da própria taxa."
            },
            "payload": {
              "prompt": "No controle, A registra 16 pontos por mm e B triplica essa densidade. Que valores da ficha você aprovaria?",
              "statements": [
                {
                  "id": "statement:rtg-2026:m34:aula-03:i4:1",
                  "text": "Amostras por mm em A = 16.",
                  "isTrue": true,
                  "explanation": "A grade inicial fornece 16 leituras por milímetro."
                },
                {
                  "id": "statement:rtg-2026:m34:aula-03:i4:2",
                  "text": "Nyquist de A em ciclos por mm = 24.",
                  "isTrue": false,
                  "explanation": "O limite de 24 pertence a B, depois da troca."
                },
                {
                  "id": "statement:rtg-2026:m34:aula-03:i4:3",
                  "text": "Nyquist de B em ciclos por mm = 48.",
                  "isTrue": false,
                  "explanation": "A coleta de 48 pontos só permite 24 ciclos por mm no limite."
                },
                {
                  "id": "statement:rtg-2026:m34:aula-03:i4:4",
                  "text": "Amostras por mm em B = 48.",
                  "isTrue": true,
                  "explanation": "As 16 amostras de A se tornam 48 na grade B."
                },
                {
                  "id": "statement:rtg-2026:m34:aula-03:i4:5",
                  "text": "Nyquist de A em ciclos por mm = 8.",
                  "isTrue": true,
                  "explanation": "A atinge o limite com oito ciclos em cada milímetro."
                },
                {
                  "id": "statement:rtg-2026:m34:aula-03:i4:6",
                  "text": "Amostras por mm em A = 8.",
                  "isTrue": false,
                  "explanation": "Oito conta ciclos máximos e não as amostras de A."
                }
              ],
              "passCount": 5
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-03:i5",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-03"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Ordenação: As fichas de A trazem amostras por mm. Como ordená-las pelo limite de Nyquist, começando pelo menor?"
            },
            "help": "A mesma fração da taxa vale para todas as fichas.",
            "type": "ordering",
            "feedback": {
              "correct": "Nyquist de A em ciclos por mm em ordem crescente · 4 < 6 < 9 < 12.",
              "incorrect": "A posição do primeiro ponto muda a fase, mas não a ordem dos limites. A maior taxa de amostragem dá o maior limite."
            },
            "payload": {
              "prompt": "As fichas de A trazem amostras por mm. Como ordená-las pelo limite de Nyquist, começando pelo menor?",
              "items": [
                {
                  "id": "item:rtg-2026:m34:aula-03:i5:4",
                  "label": "A = 24"
                },
                {
                  "id": "item:rtg-2026:m34:aula-03:i5:1",
                  "label": "A = 8"
                },
                {
                  "id": "item:rtg-2026:m34:aula-03:i5:2",
                  "label": "A = 12"
                },
                {
                  "id": "item:rtg-2026:m34:aula-03:i5:3",
                  "label": "A = 18"
                }
              ],
              "correctOrder": [
                "item:rtg-2026:m34:aula-03:i5:1",
                "item:rtg-2026:m34:aula-03:i5:2",
                "item:rtg-2026:m34:aula-03:i5:3",
                "item:rtg-2026:m34:aula-03:i5:4"
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m34:aula-03:fecho",
          "role": "closing",
          "payload": {
            "title": "Perto do limite",
            "body": "Nyquist dá uma referência numérica. Bem no limite, deslocar a grade pode mudar o que aparece mesmo sem alterar o alvo.",
            "tone": "positive"
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:m34:aula-04",
      "competencyIds": [
        "competency:rtg-2026:m34:aula-04"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m34-v1",
        "sourceIds": [
          "source:rtg-2026:m34:physics",
          "source:rtg-2026:m34:qc"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m34:aula-04:abertura",
          "role": "hook",
          "payload": {
            "title": "Padrão fantasma",
            "body": "Hoje você vai conseguir prever a frequência aparente de uma senoide subamostrada.",
            "dialogue": {
              "setting": "Estação de análise",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "Como surgiram faixas largas num alvo fino?"
                },
                {
                  "speaker": "lia",
                  "text": "Veja primeiro a dobra no terceiro painel e depois vamos testar uma onda."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m34:aula-04:conceito",
          "role": "concept",
          "payload": {
            "title": "Padrão fantasma",
            "body": "No terceiro painel de RM, parte do braço reaparece do lado oposto porque o campo amostrado é estreito. Esse dobramento é um exemplo de aliasing. Na bancada, vamos estudar a ambiguidade com uma senoide. Se a frequência dela estiver entre Nyquist e a taxa de amostragem, subtraia a frequência real da taxa de amostragem para achar a aparente. Duas ondas diferentes passam pelos mesmos pontos.",
            "keyPoints": [
              "Acima de Nyquist, duas frequências distintas podem dar as mesmas amostras.",
              "Só com os pontos coletados não dá para decidir qual das duas ondas chegou ao detector."
            ],
            "visual": "artefatos-de-rm"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-04:i1",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-04"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Na bancada, a grade coleta 16 amostras por mm de uma onda de 12 ciclos por mm. Qual limite de Nyquist, em ciclos por mm, foi ultrapassado?"
            },
            "help": "Use a taxa da grade, sem descontar a onda ainda.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "A grade de 16 pontos por mm tem limite de oito ciclos por mm.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Na bancada, a grade coleta 16 amostras por mm de uma onda de 12 ciclos por mm. Qual limite de Nyquist, em ciclos por mm, foi ultrapassado?",
              "options": [
                {
                  "id": "option:rtg-2026:m34:aula-04:i1:a",
                  "label": "4",
                  "explanation": "Quatro é a onda aparente obtida pela diferença entre 16 e 12."
                },
                {
                  "id": "option:rtg-2026:m34:aula-04:i1:b",
                  "label": "16",
                  "explanation": "Usar a taxa inteira dobra o limite de Nyquist."
                },
                {
                  "id": "option:rtg-2026:m34:aula-04:i1:c",
                  "label": "8",
                  "explanation": "A grade de 16 pontos por mm tem limite de oito ciclos por mm."
                },
                {
                  "id": "option:rtg-2026:m34:aula-04:i1:d",
                  "label": "12",
                  "explanation": "Doze descreve o alvo que ultrapassou o limite."
                }
              ],
              "correctOptionId": "option:rtg-2026:m34:aula-04:i1:c"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-04:i2",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-04"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: A tela de Duda mostra menos ciclos que o alvo. Como distinguir o padrão aparente do original?"
            },
            "help": "Verifique se outra curva passa pelas mesmas amostras.",
            "type": "conversation",
            "feedback": {
              "correct": "As curvas coincidem nos pontos e divergem entre eles.",
              "incorrect": "Os pontos da grade não registram as cristas que ficaram nos intervalos."
            },
            "payload": {
              "prompt": "A tela de Duda mostra menos ciclos que o alvo. Como distinguir o padrão aparente do original?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m34:aula-04:i2:1",
                  "line": "A onda lenta prova a entrada?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m34:aula-04:i2:1a",
                      "label": "Duas ondas podem coincidir.",
                      "reply": "Vou sobrepor os traçados aos pontos coletados."
                    },
                    {
                      "id": "option:rtg-2026:m34:aula-04:i2:1b",
                      "label": "Só a onda mais lenta atravessa os pontos.",
                      "reply": "Consigo traçar outra curva mais rápida pelos mesmos pontos."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m34:aula-04:i2:1a"
                },
                {
                  "id": "turn:rtg-2026:m34:aula-04:i2:2",
                  "line": "Coletei 20 pontos por mm de uma onda de 15 ciclos por mm. Quantos ciclos por mm vou ver?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m34:aula-04:i2:2a",
                      "label": "15",
                      "reply": "A entrada de 15 ciclos por mm ultrapassa o limite de 10."
                    },
                    {
                      "id": "option:rtg-2026:m34:aula-04:i2:2b",
                      "label": "5",
                      "reply": "O padrão observado tem 20 − 15 = 5 ciclos por mm."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m34:aula-04:i2:2b"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-04:i3",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-04"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: No ensaio são 28 amostras por mm para uma onda de 21 ciclos por mm. Onde entra cada número no relatório?"
            },
            "help": "Separe a leitura da tela da especificação do alvo.",
            "type": "matching",
            "feedback": {
              "correct": "O sinal de 21 aparece como sete ciclos por mm.",
              "incorrect": "Use 14 para separar o lado real do lado aparente neste ensaio."
            },
            "payload": {
              "prompt": "No ensaio são 28 amostras por mm para uma onda de 21 ciclos por mm. Onde entra cada número no relatório?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m34:aula-04:i3:1",
                  "left": "Nyquist em ciclos por mm",
                  "right": "14"
                },
                {
                  "id": "pair:rtg-2026:m34:aula-04:i3:2",
                  "left": "Ciclos aparentes por mm",
                  "right": "7"
                },
                {
                  "id": "pair:rtg-2026:m34:aula-04:i3:3",
                  "left": "Ciclos originais por mm",
                  "right": "21"
                },
                {
                  "id": "pair:rtg-2026:m34:aula-04:i3:4",
                  "left": "Pontos coletados por mm",
                  "right": "28"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-04:i4",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-04"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Classificação: A grade lê 32 pontos por mm e o padrão tem 24 ciclos por mm. Quais registros da simulação são compatíveis?"
            },
            "help": "A onda aparente fica abaixo da frequência de Nyquist.",
            "type": "categorize",
            "feedback": {
              "correct": "O padrão de 24 aparece oito ciclos abaixo do limite de 16.",
              "incorrect": "Só a taxa de 32 representa amostras em vez de ciclos."
            },
            "payload": {
              "prompt": "A grade lê 32 pontos por mm e o padrão tem 24 ciclos por mm. Quais registros da simulação são compatíveis?",
              "categories": [
                {
                  "id": "group:rtg-2026:m34:aula-04:i4:a",
                  "label": "Compatível"
                },
                {
                  "id": "group:rtg-2026:m34:aula-04:i4:b",
                  "label": "Divergente"
                }
              ],
              "items": [
                {
                  "id": "item:rtg-2026:m34:aula-04:i4:1",
                  "label": "Nyquist em ciclos por mm = 16",
                  "categoryId": "group:rtg-2026:m34:aula-04:i4:a"
                },
                {
                  "id": "item:rtg-2026:m34:aula-04:i4:3",
                  "label": "Ciclos originais por mm = 32",
                  "categoryId": "group:rtg-2026:m34:aula-04:i4:b"
                },
                {
                  "id": "item:rtg-2026:m34:aula-04:i4:2",
                  "label": "Ciclos aparentes por mm = 24",
                  "categoryId": "group:rtg-2026:m34:aula-04:i4:b"
                },
                {
                  "id": "item:rtg-2026:m34:aula-04:i4:4",
                  "label": "Pontos coletados por mm = 32",
                  "categoryId": "group:rtg-2026:m34:aula-04:i4:a"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-04:i5",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-04"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Animação explicativa: Como duas ondas do simulador conseguem atravessar as mesmas quatro amostras?"
            },
            "help": "Observe os cruzamentos e depois conte as cristas.",
            "type": "explainer",
            "feedback": {
              "correct": "Ao descontar 30 dos 40 pontos por mm, restam dez ciclos aparentes por mm.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Como duas ondas do simulador conseguem atravessar as mesmas quatro amostras?",
              "videoId": "aliasing-em-fase",
              "question": "Em outro alvo, a grade lê 40 pontos por mm e a onda tem 30 ciclos por mm. Quantos ciclos por mm aparecem?",
              "options": [
                {
                  "id": "option:rtg-2026:m34:aula-04:i5:a",
                  "label": "10",
                  "explanation": "Ao descontar 30 dos 40 pontos por mm, restam dez ciclos aparentes por mm."
                },
                {
                  "id": "option:rtg-2026:m34:aula-04:i5:b",
                  "label": "40",
                  "explanation": "Usar 40 confunde a densidade dos pontos com a frequência da curva."
                },
                {
                  "id": "option:rtg-2026:m34:aula-04:i5:c",
                  "label": "30",
                  "explanation": "A onda original de 30 está acima dos 20 que marcam Nyquist."
                },
                {
                  "id": "option:rtg-2026:m34:aula-04:i5:d",
                  "label": "20",
                  "explanation": "O 20 fica entre as duas frequências que coincidem nas amostras."
                }
              ],
              "correctOptionId": "option:rtg-2026:m34:aula-04:i5:a",
              "steps": [
                {
                  "id": "frame:rtg-2026:m34:aula-04:i5:1",
                  "caption": "A fita azul completa três ciclos antes da coleta.",
                  "description": "Uma fita azul em onda, com três cristas, passa sob quatro sondas recolhidas numa barra. Na base, quatro moedas numeradas de 1 a 4 estão apagadas."
                },
                {
                  "id": "frame:rtg-2026:m34:aula-04:i5:2",
                  "caption": "Cada moeda acesa conta uma amostra. As quatro sondas têm o mesmo espaçamento.",
                  "description": "As quatro sondas estão abaixadas e tocam a fita azul em pontos brancos: crista, subida, vale e descida. De cada ponto, um fio desce até uma moeda azul, de 1 a 4."
                },
                {
                  "id": "frame:rtg-2026:m34:aula-04:i5:3",
                  "caption": "Os três ciclos viraram um ciclo aparente. As quatro moedas contam amostras, não ciclos.",
                  "description": "As sondas estão recolhidas e a fita azul, escurecida. Uma onda âmbar mais larga, com uma crista e um vale, passa pelos mesmos quatro pontos brancos, ligados às moedas azuis."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m34:aula-04:fecho",
          "role": "closing",
          "payload": {
            "title": "Padrão fantasma",
            "body": "Agora você consegue prever a frequência aparente de uma senoide subamostrada. Só com os pontos coletados não dá para decidir qual das duas ondas chegou ao detector.",
            "tone": "positive"
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:m34:aula-05",
      "competencyIds": [
        "competency:rtg-2026:m34:aula-05"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m34-v1",
        "sourceIds": [
          "source:rtg-2026:m34:physics",
          "source:rtg-2026:m34:qc"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m34:aula-05:abertura",
          "role": "hook",
          "payload": {
            "title": "Área sensível",
            "body": "Hoje você vai conseguir distinguir abertura sensível e passo entre centros.",
            "dialogue": {
              "setting": "Estação de análise",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "Se a janela aumenta, os centros se afastam?"
                },
                {
                  "speaker": "lia",
                  "text": "Observe como uma borda fica suave quando integramos uma faixa maior."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m34:aula-05:conceito",
          "role": "concept",
          "payload": {
            "title": "Área sensível",
            "body": "Imagine janelas iguais sobre um perfil de linhas. Cada elemento integra sinal na largura sensível. Aumentar essa abertura pode suavizar variações finas sem mudar a distância entre centros. Em uma dimensão, o passo é a largura ativa mais a lacuna até a próxima janela. Duas janelas consecutivas incluem uma lacuna entre elas.",
            "keyPoints": [
              "Cada elemento integra sinal na largura sensível.",
              "Duas janelas consecutivas incluem uma lacuna entre elas."
            ],
            "visual": "realce-e-suavizacao"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-05:i1",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-05"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: O passo do detector é 16 µm e a lacuna mede 4 µm. Quantos µm ficam ativos em cada elemento?"
            },
            "help": "Retire do passo a parte que não integra sinal.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "Restam 12 µm para integrar sinal depois de retirar a lacuna.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "O passo do detector é 16 µm e a lacuna mede 4 µm. Quantos µm ficam ativos em cada elemento?",
              "options": [
                {
                  "id": "option:rtg-2026:m34:aula-05:i1:a",
                  "label": "28",
                  "explanation": "Vinte e oito inclui duas janelas e a lacuna entre elas."
                },
                {
                  "id": "option:rtg-2026:m34:aula-05:i1:b",
                  "label": "16",
                  "explanation": "O passo de 16 inclui a parte inativa do elemento."
                },
                {
                  "id": "option:rtg-2026:m34:aula-05:i1:c",
                  "label": "4",
                  "explanation": "Os 4 µm ficam justamente fora da área sensível."
                },
                {
                  "id": "option:rtg-2026:m34:aula-05:i1:d",
                  "label": "12",
                  "explanation": "Restam 12 µm para integrar sinal depois de retirar a lacuna."
                }
              ],
              "correctOptionId": "option:rtg-2026:m34:aula-05:i1:d"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-05:i2",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-05"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Duda abriu mais a janela sensível no desenho. O que precisa medir para saber se o passo mudou?"
            },
            "help": "Localize o meio de duas aberturas vizinhas.",
            "type": "conversation",
            "feedback": {
              "correct": "A abertura cresceu às custas do vão, com os centros fixos.",
              "incorrect": "Para medir passo, procure o mesmo marco em elementos consecutivos."
            },
            "payload": {
              "prompt": "Duda abriu mais a janela sensível no desenho. O que precisa medir para saber se o passo mudou?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m34:aula-05:i2:1",
                  "line": "Abrir a janela muda o passo?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m34:aula-05:i2:1a",
                      "label": "O passo cresce sempre com a abertura.",
                      "reply": "A janela pode ocupar parte da lacuna com os centros fixos."
                    },
                    {
                      "id": "option:rtg-2026:m34:aula-05:i2:1b",
                      "label": "Depende dos centros.",
                      "reply": "Vou marcar os centros antes de mexer nas bordas."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m34:aula-05:i2:1b"
                },
                {
                  "id": "turn:rtg-2026:m34:aula-05:i2:2",
                  "line": "A parte ativa mede 15 µm e a lacuna 5 µm. Que passo em µm marco na régua?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m34:aula-05:i2:2a",
                      "label": "20",
                      "reply": "De centro a centro cabem 15 + 5 = 20 µm."
                    },
                    {
                      "id": "option:rtg-2026:m34:aula-05:i2:2b",
                      "label": "35",
                      "reply": "Duas aberturas e uma lacuna somam 30 + 5 µm."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m34:aula-05:i2:2a"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-05:i3",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-05"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: No desenho da bancada, cada janela mede 21 µm e a lacuna 7 µm. Qual extensão em µm corresponde a cada trecho?"
            },
            "help": "De uma borda externa à outra há uma só lacuna.",
            "type": "matching",
            "feedback": {
              "correct": "O passo de 28 µm combina uma largura ativa e uma inativa.",
              "incorrect": "Compare a extensão externa das duas janelas com a distância entre centros."
            },
            "payload": {
              "prompt": "No desenho da bancada, cada janela mede 21 µm e a lacuna 7 µm. Qual extensão em µm corresponde a cada trecho?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m34:aula-05:i3:1",
                  "left": "Abertura em µm",
                  "right": "21"
                },
                {
                  "id": "pair:rtg-2026:m34:aula-05:i3:2",
                  "left": "Passo em µm",
                  "right": "28"
                },
                {
                  "id": "pair:rtg-2026:m34:aula-05:i3:3",
                  "left": "Extensão de duas janelas com a lacuna em µm",
                  "right": "49"
                },
                {
                  "id": "pair:rtg-2026:m34:aula-05:i3:4",
                  "left": "Lacuna em µm",
                  "right": "7"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-05:i4",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-05"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Rodada rápida: Para janelas de 24 µm separadas por 8 µm, que medidas de Caio conferem com a escala?"
            },
            "help": "Meio elemento de cada lado soma uma largura ativa.",
            "type": "blitz",
            "feedback": {
              "correct": "As duas bordas externas delimitam 56 µm no desenho.",
              "incorrect": "Desenhe uma janela, o vão e mais uma janela na sequência."
            },
            "payload": {
              "prompt": "Para janelas de 24 µm separadas por 8 µm, que medidas de Caio conferem com a escala?",
              "statements": [
                {
                  "id": "statement:rtg-2026:m34:aula-05:i4:1",
                  "text": "Abertura em µm = 24.",
                  "isTrue": true,
                  "explanation": "Os 24 µm correspondem à parte que recolhe sinal."
                },
                {
                  "id": "statement:rtg-2026:m34:aula-05:i4:2",
                  "text": "Passo em µm = 32.",
                  "isTrue": true,
                  "explanation": "A repetição começa a cada 24 mais 8 µm."
                },
                {
                  "id": "statement:rtg-2026:m34:aula-05:i4:3",
                  "text": "Extensão de duas janelas com a lacuna em µm = 8.",
                  "isTrue": false,
                  "explanation": "O vão de 8 µm não inclui nenhum dos dois elementos."
                },
                {
                  "id": "statement:rtg-2026:m34:aula-05:i4:4",
                  "text": "Lacuna em µm = 24.",
                  "isTrue": false,
                  "explanation": "A largura ativa é três vezes maior que o vão de 8 µm."
                },
                {
                  "id": "statement:rtg-2026:m34:aula-05:i4:5",
                  "text": "Extensão de duas janelas com a lacuna em µm = 56.",
                  "isTrue": true,
                  "explanation": "A distância total soma 24, mais 8, mais 24 µm."
                },
                {
                  "id": "statement:rtg-2026:m34:aula-05:i4:6",
                  "text": "Abertura em µm = 32.",
                  "isTrue": false,
                  "explanation": "Usar o passo como abertura inclui espaço inativo do detector."
                }
              ],
              "passCount": 5
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-05:i5",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-05"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Ordenação: Cada par na ficha indica abertura e lacuna em µm. Como ordenar os detectores pelo passo crescente?"
            },
            "help": "Uma lacuna grande pode mudar a ordem das aberturas.",
            "type": "ordering",
            "feedback": {
              "correct": "Passo em µm · 8 < 10 < 12 < 15.",
              "incorrect": "Some a lacuna à abertura. Uma abertura de 9 µm pode ter passo maior que outra de 11 µm."
            },
            "payload": {
              "prompt": "Cada par na ficha indica abertura e lacuna em µm. Como ordenar os detectores pelo passo crescente?",
              "items": [
                {
                  "id": "item:rtg-2026:m34:aula-05:i5:4",
                  "label": "9 · 6"
                },
                {
                  "id": "item:rtg-2026:m34:aula-05:i5:2",
                  "label": "6 · 4"
                },
                {
                  "id": "item:rtg-2026:m34:aula-05:i5:3",
                  "label": "11 · 1"
                },
                {
                  "id": "item:rtg-2026:m34:aula-05:i5:1",
                  "label": "7 · 1"
                }
              ],
              "correctOrder": [
                "item:rtg-2026:m34:aula-05:i5:1",
                "item:rtg-2026:m34:aula-05:i5:2",
                "item:rtg-2026:m34:aula-05:i5:3",
                "item:rtg-2026:m34:aula-05:i5:4"
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m34:aula-05:fecho",
          "role": "closing",
          "payload": {
            "title": "Área sensível",
            "body": "Use as bordas para medir a abertura e os centros para medir o passo. Uma janela maior pode suavizar o perfil mesmo com a grade na mesma posição.",
            "tone": "positive"
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:m34:aula-06",
      "competencyIds": [
        "competency:rtg-2026:m34:aula-06"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m34-v1",
        "sourceIds": [
          "source:rtg-2026:m34:physics",
          "source:rtg-2026:m34:qc"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m34:aula-06:abertura",
          "role": "hook",
          "payload": {
            "title": "Contraste que cai",
            "body": "Hoje você vai conseguir comparar a modulação preservada em duas frequências.",
            "dialogue": {
              "setting": "Estação de análise",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "Ver metade do contraste significa perder metade dos pixels?"
                },
                {
                  "speaker": "lia",
                  "text": "Mantenha a matriz e compare o contraste de duas faixas de frequência."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m34:aula-06:conceito",
          "role": "concept",
          "payload": {
            "title": "Contraste que cai",
            "body": "Para um sistema linear normalizado, a função de transferência de modulação compara a modulação de saída à de entrada em cada frequência. Uma resposta de 60% conserva 60% da modulação e perde 40%. Compare as respostas em pontos percentuais. Um padrão fino pode perder contraste mesmo com a mesma matriz.",
            "keyPoints": [
              "Uma resposta de 60% conserva 60% da modulação e perde 40%.",
              "Um padrão fino pode perder contraste mesmo com a mesma matriz."
            ],
            "visual": "monitor-e-padrao-de-teste"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-06:i1",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-06"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Na bancada, o padrão fino preservou 16% e o largo perdeu 14% da modulação de entrada. Que percentual o largo preservou?"
            },
            "help": "Perda e parcela preservada completam 100%.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "De 100% na entrada, sobram 86% depois da perda de 14%.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Na bancada, o padrão fino preservou 16% e o largo perdeu 14% da modulação de entrada. Que percentual o largo preservou?",
              "options": [
                {
                  "id": "option:rtg-2026:m34:aula-06:i1:a",
                  "label": "86",
                  "explanation": "De 100% na entrada, sobram 86% depois da perda de 14%."
                },
                {
                  "id": "option:rtg-2026:m34:aula-06:i1:b",
                  "label": "70",
                  "explanation": "A queda entre frequências não mede quanto resta na primeira."
                },
                {
                  "id": "option:rtg-2026:m34:aula-06:i1:c",
                  "label": "16",
                  "explanation": "Dezesseis é a resposta das linhas finas do segundo teste."
                },
                {
                  "id": "option:rtg-2026:m34:aula-06:i1:d",
                  "label": "84",
                  "explanation": "Para restarem 84%, teria de haver uma perda de 16%."
                }
              ],
              "correctOptionId": "option:rtg-2026:m34:aula-06:i1:a"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-06:i2",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-06"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Duda quer expressar a queda de contraste em pontos percentuais. Que conta cabe no relatório?"
            },
            "help": "Pontos percentuais medem uma diferença direta.",
            "type": "conversation",
            "feedback": {
              "correct": "A escala permite ler a queda por subtração direta.",
              "incorrect": "Dividir as respostas mediria uma fração da resposta inicial."
            },
            "payload": {
              "prompt": "Duda quer expressar a queda de contraste em pontos percentuais. Que conta cabe no relatório?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m34:aula-06:i2:1",
                  "line": "Meço a queda dividindo as leituras?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m34:aula-06:i2:1a",
                      "label": "Subtraia os percentuais.",
                      "reply": "Vou ler as duas alturas na mesma escala."
                    },
                    {
                      "id": "option:rtg-2026:m34:aula-06:i2:1b",
                      "label": "Divida a resposta alta pela resposta baixa.",
                      "reply": "Essa divisão me daria uma razão, não uma diferença em pontos."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m34:aula-06:i2:1a"
                },
                {
                  "id": "turn:rtg-2026:m34:aula-06:i2:2",
                  "line": "O gráfico caiu de 85% para 17%. Quantos pontos percentuais perdeu?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m34:aula-06:i2:2a",
                      "label": "17",
                      "reply": "No padrão fino ainda se preservam 17% da modulação."
                    },
                    {
                      "id": "option:rtg-2026:m34:aula-06:i2:2b",
                      "label": "68",
                      "reply": "Entre frequências a queda é 85 − 17 = 68 pontos."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m34:aula-06:i2:2b"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-06:i3",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-06"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: O padrão largo preserva 83% e o fino 19%. Que leitura da curva pertence a cada campo?"
            },
            "help": "Confira se o campo pede perda ou resposta mantida.",
            "type": "matching",
            "feedback": {
              "correct": "No padrão fino, a parte preservada e a perdida completam a entrada.",
              "incorrect": "A perda de 81% em alta é diferente da queda de 64 pontos no gráfico."
            },
            "payload": {
              "prompt": "O padrão largo preserva 83% e o fino 19%. Que leitura da curva pertence a cada campo?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m34:aula-06:i3:1",
                  "left": "Percentual mantido em baixa",
                  "right": "83"
                },
                {
                  "id": "pair:rtg-2026:m34:aula-06:i3:2",
                  "left": "Queda em pontos percentuais",
                  "right": "64"
                },
                {
                  "id": "pair:rtg-2026:m34:aula-06:i3:3",
                  "left": "Percentual mantido em alta",
                  "right": "19"
                },
                {
                  "id": "pair:rtg-2026:m34:aula-06:i3:4",
                  "left": "Percentual perdido em alta",
                  "right": "81"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-06:i4",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-06"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Rodada rápida: Com respostas de 82% em baixa e 20% em alta frequência, quais contas do laboratório fazem sentido?"
            },
            "help": "Diferencie a perda em alta da queda entre frequências.",
            "type": "blitz",
            "feedback": {
              "correct": "O mesmo traçado informa tanto a resposta final quanto sua variação.",
              "incorrect": "Identifique se a referência é a entrada ou a primeira leitura."
            },
            "payload": {
              "prompt": "Com respostas de 82% em baixa e 20% em alta frequência, quais contas do laboratório fazem sentido?",
              "statements": [
                {
                  "id": "statement:rtg-2026:m34:aula-06:i4:1",
                  "text": "Percentual mantido em baixa = 82.",
                  "isTrue": true,
                  "explanation": "A leitura inicial pertence ao padrão de baixa frequência."
                },
                {
                  "id": "statement:rtg-2026:m34:aula-06:i4:2",
                  "text": "Queda em pontos percentuais = 20.",
                  "isTrue": false,
                  "explanation": "Os 20% marcam a chegada, 62 pontos abaixo do início."
                },
                {
                  "id": "statement:rtg-2026:m34:aula-06:i4:3",
                  "text": "Percentual mantido em alta = 80.",
                  "isTrue": false,
                  "explanation": "Nas faixas finas, 80% se perderam e só 20% passaram."
                },
                {
                  "id": "statement:rtg-2026:m34:aula-06:i4:4",
                  "text": "Percentual perdido em alta = 80.",
                  "isTrue": true,
                  "explanation": "Cada quinta parte preservada deixa quatro quintos de perda."
                },
                {
                  "id": "statement:rtg-2026:m34:aula-06:i4:5",
                  "text": "Queda em pontos percentuais = 62.",
                  "isTrue": true,
                  "explanation": "Subtraia a altura final de 20 da inicial de 82."
                },
                {
                  "id": "statement:rtg-2026:m34:aula-06:i4:6",
                  "text": "Percentual mantido em baixa = 62.",
                  "isTrue": false,
                  "explanation": "A diferença de 62 pontos depende das duas leituras."
                }
              ],
              "passCount": 5
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-06:i5",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-06"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Ordenação: Cada ficha mostra a resposta em baixa e depois em alta. Como ordenar os testes da menor à maior queda em pontos percentuais?"
            },
            "help": "Compare as diferenças dentro dos pares.",
            "type": "ordering",
            "feedback": {
              "correct": "Queda em pontos percentuais · 10 < 20 < 35 < 50.",
              "incorrect": "Subtraia cada segunda leitura da primeira. O par que começa em 90% perde 35 pontos."
            },
            "payload": {
              "prompt": "Cada ficha mostra a resposta em baixa e depois em alta. Como ordenar os testes da menor à maior queda em pontos percentuais?",
              "items": [
                {
                  "id": "item:rtg-2026:m34:aula-06:i5:2",
                  "label": "60% · 40%"
                },
                {
                  "id": "item:rtg-2026:m34:aula-06:i5:3",
                  "label": "90% · 55%"
                },
                {
                  "id": "item:rtg-2026:m34:aula-06:i5:4",
                  "label": "70% · 20%"
                },
                {
                  "id": "item:rtg-2026:m34:aula-06:i5:1",
                  "label": "85% · 75%"
                }
              ],
              "correctOrder": [
                "item:rtg-2026:m34:aula-06:i5:1",
                "item:rtg-2026:m34:aula-06:i5:2",
                "item:rtg-2026:m34:aula-06:i5:3",
                "item:rtg-2026:m34:aula-06:i5:4"
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m34:aula-06:fecho",
          "role": "closing",
          "payload": {
            "title": "Contraste que cai",
            "body": "Ao comunicar uma queda, diga de onde partiu. Comparar com a entrada e comparar duas frequências são contas diferentes.",
            "tone": "positive"
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:m34:aula-07",
      "competencyIds": [
        "competency:rtg-2026:m34:aula-07"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m34-v1",
        "sourceIds": [
          "source:rtg-2026:m34:physics",
          "source:rtg-2026:m34:qc"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m34:aula-07:abertura",
          "role": "hook",
          "payload": {
            "title": "Zoom sem novos dados",
            "body": "Hoje você vai conseguir separar pixels interpolados de amostras adquiridas.",
            "dialogue": {
              "setting": "Estação de análise",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "A linha maior contém novas medições?"
                },
                {
                  "speaker": "lia",
                  "text": "Vou marcar as duas pontas da fila antes de aumentar o zoom."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m34:aula-07:conceito",
          "role": "concept",
          "payload": {
            "title": "Zoom sem novos dados",
            "body": "Amplie uma fila mantendo as duas pontas e inserindo dois valores entre vizinhos. Há um intervalo a menos que pontos originais. Cada intervalo ganha dois valores calculados. Some esses valores à contagem original para saber o tamanho da fila exibida. A interpolação não recupera detalhe perdido na aquisição.",
            "keyPoints": [
              "Há um intervalo a menos que pontos originais.",
              "A interpolação não recupera detalhe perdido na aquisição."
            ],
            "visual": "monitor-e-padrao-de-teste"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-07:i1",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-07"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: A estação vai ampliar uma fila de cinco amostras sem prolongar as pontas. Quantos espaços existem entre vizinhas?"
            },
            "help": "Trace um segmento ligando cada par vizinho.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "Comece no primeiro ponto e faça quatro saltos para alcançar o quinto.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "A estação vai ampliar uma fila de cinco amostras sem prolongar as pontas. Quantos espaços existem entre vizinhas?",
              "options": [
                {
                  "id": "option:rtg-2026:m34:aula-07:i1:a",
                  "label": "8",
                  "explanation": "Oito seria o total de inserções com duas em cada espaço."
                },
                {
                  "id": "option:rtg-2026:m34:aula-07:i1:b",
                  "label": "4",
                  "explanation": "Comece no primeiro ponto e faça quatro saltos para alcançar o quinto."
                },
                {
                  "id": "option:rtg-2026:m34:aula-07:i1:c",
                  "label": "13",
                  "explanation": "Treze já inclui os originais e os oito valores calculados."
                },
                {
                  "id": "option:rtg-2026:m34:aula-07:i1:d",
                  "label": "5",
                  "explanation": "Cinco conta as amostras que delimitam os espaços."
                }
              ],
              "correctOptionId": "option:rtg-2026:m34:aula-07:i1:b"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-07:i2",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-07"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: A fila cresceu depois do zoom. Como mostrar a Duda o que veio do detector?"
            },
            "help": "Separe o momento da aquisição do momento da exibição.",
            "type": "conversation",
            "feedback": {
              "correct": "Mais posições na tela não exigem uma nova exposição.",
              "incorrect": "As seis medições delimitam cinco intervalos para dez inserções."
            },
            "payload": {
              "prompt": "A fila cresceu depois do zoom. Como mostrar a Duda o que veio do detector?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m34:aula-07:i2:1",
                  "line": "O zoom mediu os pontos novos?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m34:aula-07:i2:1a",
                      "label": "Cada ponto novo veio de uma nova medição.",
                      "reply": "A tela cresceu, mas o detector não coletou outra fila."
                    },
                    {
                      "id": "option:rtg-2026:m34:aula-07:i2:1b",
                      "label": "São valores calculados.",
                      "reply": "Vou buscar a matriz guardada antes da ampliação."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m34:aula-07:i2:1b"
                },
                {
                  "id": "turn:rtg-2026:m34:aula-07:i2:2",
                  "line": "Parti de seis amostras e inseri dois pontos por espaço. Quantos pontos novos calculei?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m34:aula-07:i2:2a",
                      "label": "10",
                      "reply": "Em cinco espaços cabem cinco duplas, dez valores novos."
                    },
                    {
                      "id": "option:rtg-2026:m34:aula-07:i2:2b",
                      "label": "16",
                      "reply": "A tela reúne 6 originais e 10 calculados."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m34:aula-07:i2:2a"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-07:i3",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-07"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: O laboratório ampliou oito pontos com duas inserções por intervalo. Como distribuir as contagens entre os campos?"
            },
            "help": "A fila final reúne o que foi medido e o que foi calculado.",
            "type": "matching",
            "feedback": {
              "correct": "Oito pontos medidos e quatorze calculados ocupam a fila ampliada.",
              "incorrect": "Primeiro desconte uma unidade da contagem de pontos para achar os espaços."
            },
            "payload": {
              "prompt": "O laboratório ampliou oito pontos com duas inserções por intervalo. Como distribuir as contagens entre os campos?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m34:aula-07:i3:1",
                  "left": "Intervalos originais",
                  "right": "7"
                },
                {
                  "id": "pair:rtg-2026:m34:aula-07:i3:2",
                  "left": "Valores interpolados",
                  "right": "14"
                },
                {
                  "id": "pair:rtg-2026:m34:aula-07:i3:3",
                  "left": "Pontos exibidos",
                  "right": "22"
                },
                {
                  "id": "pair:rtg-2026:m34:aula-07:i3:4",
                  "left": "Medições após ampliar",
                  "right": "8"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-07:i4",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-07"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Classificação: O detector mediu A e D lado a lado. A tela ampliada mostra A, B, C e D nessa ordem. Quais pontos foram medidos e quais foram interpolados?"
            },
            "help": "Localize o par que já existia antes do zoom.",
            "type": "categorize",
            "feedback": {
              "correct": "Os extremos A e D vieram do detector. B e C preenchem o vão entre eles.",
              "incorrect": "A ampliação conservou as duas pontas. Só as posições internas precisaram de cálculo."
            },
            "payload": {
              "prompt": "O detector mediu A e D lado a lado. A tela ampliada mostra A, B, C e D nessa ordem. Quais pontos foram medidos e quais foram interpolados?",
              "categories": [
                {
                  "id": "group:rtg-2026:m34:aula-07:i4:a",
                  "label": "Medido"
                },
                {
                  "id": "group:rtg-2026:m34:aula-07:i4:b",
                  "label": "Interpolado"
                }
              ],
              "items": [
                {
                  "id": "item:rtg-2026:m34:aula-07:i4:2",
                  "label": "Ponto B",
                  "categoryId": "group:rtg-2026:m34:aula-07:i4:b"
                },
                {
                  "id": "item:rtg-2026:m34:aula-07:i4:1",
                  "label": "Ponto A",
                  "categoryId": "group:rtg-2026:m34:aula-07:i4:a"
                },
                {
                  "id": "item:rtg-2026:m34:aula-07:i4:4",
                  "label": "Ponto D",
                  "categoryId": "group:rtg-2026:m34:aula-07:i4:a"
                },
                {
                  "id": "item:rtg-2026:m34:aula-07:i4:3",
                  "label": "Ponto C",
                  "categoryId": "group:rtg-2026:m34:aula-07:i4:b"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m34:aula-07:i5",
            "competencyIds": [
              "competency:rtg-2026:m34:aula-07"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Ordenação: Cada etiqueta dá o tamanho inicial da fila. Se a estação inserir dois pontos por intervalo, como ordenar os arquivos da menor para a maior quantidade de pontos novos?"
            },
            "help": "Conte somente as inserções entre amostras.",
            "type": "ordering",
            "feedback": {
              "correct": "Valores interpolados em ordem crescente · 8 < 12 < 18 < 24.",
              "incorrect": "Uma fila de cinco medições abre quatro espaços, não cinco. Multiplique os espaços por dois para contar apenas os novos pontos."
            },
            "payload": {
              "prompt": "Cada etiqueta dá o tamanho inicial da fila. Se a estação inserir dois pontos por intervalo, como ordenar os arquivos da menor para a maior quantidade de pontos novos?",
              "items": [
                {
                  "id": "item:rtg-2026:m34:aula-07:i5:4",
                  "label": "13"
                },
                {
                  "id": "item:rtg-2026:m34:aula-07:i5:3",
                  "label": "10"
                },
                {
                  "id": "item:rtg-2026:m34:aula-07:i5:2",
                  "label": "7"
                },
                {
                  "id": "item:rtg-2026:m34:aula-07:i5:1",
                  "label": "5"
                }
              ],
              "correctOrder": [
                "item:rtg-2026:m34:aula-07:i5:1",
                "item:rtg-2026:m34:aula-07:i5:2",
                "item:rtg-2026:m34:aula-07:i5:3",
                "item:rtg-2026:m34:aula-07:i5:4"
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m34:aula-07:fecho",
          "role": "closing",
          "payload": {
            "title": "Zoom sem novos dados",
            "body": "O zoom ajuda a examinar a fila em uma escala maior. Para saber quanto detalhe foi medido, volte à matriz de aquisição.",
            "tone": "positive"
          }
        }
      ]
    }
  ],
  "checkpoint": {
    "id": "checkpoint:rtg-2026:m34",
    "targetScoreBasisPoints": 8000,
    "items": [
      {
        "id": "checkpoint-item:rtg-2026:m34:aula-01:c1",
        "competencyIds": [
          "competency:rtg-2026:m34:aula-01"
        ],
        "prompt": "No detector de reserva, a distância entre centros é 1/7 mm. Quantas amostras por mm isso representa?",
        "options": [
          {
            "id": "option:rtg-2026:m34:aula-01:c1:a",
            "label": "22"
          },
          {
            "id": "option:rtg-2026:m34:aula-01:c1:b",
            "label": "7"
          },
          {
            "id": "option:rtg-2026:m34:aula-01:c1:c",
            "label": "14"
          },
          {
            "id": "option:rtg-2026:m34:aula-01:c1:d",
            "label": "21"
          }
        ],
        "correctOptionId": "option:rtg-2026:m34:aula-01:c1:b",
        "feedback": {
          "correct": "Sete passos de um sétimo completam exatamente 1 mm.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m34:physics",
          "source:rtg-2026:m34:qc"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m34:aula-01:c2",
        "competencyIds": [
          "competency:rtg-2026:m34:aula-01"
        ],
        "prompt": "Uma varredura de 3 mm começa e acaba em centros, com passo de 1/9 mm. Quantos centros foram lidos?",
        "options": [
          {
            "id": "option:rtg-2026:m34:aula-01:c2:a",
            "label": "18"
          },
          {
            "id": "option:rtg-2026:m34:aula-01:c2:b",
            "label": "9"
          },
          {
            "id": "option:rtg-2026:m34:aula-01:c2:c",
            "label": "28"
          },
          {
            "id": "option:rtg-2026:m34:aula-01:c2:d",
            "label": "27"
          }
        ],
        "correctOptionId": "option:rtg-2026:m34:aula-01:c2:c",
        "feedback": {
          "correct": "Aos 27 pontos de chegada junte o centro onde começou.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m34:physics",
          "source:rtg-2026:m34:qc"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m34:aula-02:c1",
        "competencyIds": [
          "competency:rtg-2026:m34:aula-02"
        ],
        "prompt": "Um alvo fino reúne 48 faixas claras e escuras alternadas em 2 mm. Quantos pares de linhas por mm ele oferece?",
        "options": [
          {
            "id": "option:rtg-2026:m34:aula-02:c1:a",
            "label": "48"
          },
          {
            "id": "option:rtg-2026:m34:aula-02:c1:b",
            "label": "47"
          },
          {
            "id": "option:rtg-2026:m34:aula-02:c1:c",
            "label": "12"
          },
          {
            "id": "option:rtg-2026:m34:aula-02:c1:d",
            "label": "24"
          }
        ],
        "correctOptionId": "option:rtg-2026:m34:aula-02:c1:c",
        "feedback": {
          "correct": "Os 24 pares completos ocupam 2 mm, doze em cada um.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m34:physics",
          "source:rtg-2026:m34:qc"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m34:aula-02:c2",
        "competencyIds": [
          "competency:rtg-2026:m34:aula-02"
        ],
        "prompt": "Na foto do padrão há 32 faixas alternadas. Quantos ciclos completos aparecem no recorte inteiro?",
        "options": [
          {
            "id": "option:rtg-2026:m34:aula-02:c2:a",
            "label": "8"
          },
          {
            "id": "option:rtg-2026:m34:aula-02:c2:b",
            "label": "32"
          },
          {
            "id": "option:rtg-2026:m34:aula-02:c2:c",
            "label": "31"
          },
          {
            "id": "option:rtg-2026:m34:aula-02:c2:d",
            "label": "16"
          }
        ],
        "correctOptionId": "option:rtg-2026:m34:aula-02:c2:d",
        "feedback": {
          "correct": "As 16 claras encontram 16 escuras para fechar os ciclos.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m34:physics",
          "source:rtg-2026:m34:qc"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m34:aula-03:c1",
        "competencyIds": [
          "competency:rtg-2026:m34:aula-03"
        ],
        "prompt": "O detector A lê 16 amostras por mm. Em quantos ciclos por mm ele atinge Nyquist?",
        "options": [
          {
            "id": "option:rtg-2026:m34:aula-03:c1:a",
            "label": "24"
          },
          {
            "id": "option:rtg-2026:m34:aula-03:c1:b",
            "label": "48"
          },
          {
            "id": "option:rtg-2026:m34:aula-03:c1:c",
            "label": "16"
          },
          {
            "id": "option:rtg-2026:m34:aula-03:c1:d",
            "label": "8"
          }
        ],
        "correctOptionId": "option:rtg-2026:m34:aula-03:c1:d",
        "feedback": {
          "correct": "A metade de 16 dá oito ciclos por mm no limite.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m34:physics",
          "source:rtg-2026:m34:qc"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m34:aula-03:c2",
        "competencyIds": [
          "competency:rtg-2026:m34:aula-03"
        ],
        "prompt": "A nova grade B triplica as 14 amostras por mm de A. Qual é o limite de B em ciclos por mm?",
        "options": [
          {
            "id": "option:rtg-2026:m34:aula-03:c2:a",
            "label": "21"
          },
          {
            "id": "option:rtg-2026:m34:aula-03:c2:b",
            "label": "14"
          },
          {
            "id": "option:rtg-2026:m34:aula-03:c2:c",
            "label": "7"
          },
          {
            "id": "option:rtg-2026:m34:aula-03:c2:d",
            "label": "42"
          }
        ],
        "correctOptionId": "option:rtg-2026:m34:aula-03:c2:a",
        "feedback": {
          "correct": "B coleta 42 amostras por mm, com limite de 21 ciclos por mm.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m34:physics",
          "source:rtg-2026:m34:qc"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m34:aula-04:c1",
        "competencyIds": [
          "competency:rtg-2026:m34:aula-04"
        ],
        "prompt": "A bancada amostra 33 ciclos por mm a uma taxa de 44 pontos por mm. Que frequência aparente você prevê em ciclos por mm?",
        "options": [
          {
            "id": "option:rtg-2026:m34:aula-04:c1:a",
            "label": "11"
          },
          {
            "id": "option:rtg-2026:m34:aula-04:c1:b",
            "label": "22"
          },
          {
            "id": "option:rtg-2026:m34:aula-04:c1:c",
            "label": "33"
          },
          {
            "id": "option:rtg-2026:m34:aula-04:c1:d",
            "label": "44"
          }
        ],
        "correctOptionId": "option:rtg-2026:m34:aula-04:c1:a",
        "feedback": {
          "correct": "A dobra traz 33 para 11, à mesma distância de 22.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m34:physics",
          "source:rtg-2026:m34:qc"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m34:aula-04:c2",
        "competencyIds": [
          "competency:rtg-2026:m34:aula-04"
        ],
        "prompt": "Com 48 amostras por mm a tela mostra 12 ciclos por mm. Se o alvo estava entre Nyquist e a taxa de amostragem, quantos ciclos por mm ele tinha?",
        "options": [
          {
            "id": "option:rtg-2026:m34:aula-04:c2:a",
            "label": "24"
          },
          {
            "id": "option:rtg-2026:m34:aula-04:c2:b",
            "label": "36"
          },
          {
            "id": "option:rtg-2026:m34:aula-04:c2:c",
            "label": "48"
          },
          {
            "id": "option:rtg-2026:m34:aula-04:c2:d",
            "label": "12"
          }
        ],
        "correctOptionId": "option:rtg-2026:m34:aula-04:c2:b",
        "feedback": {
          "correct": "O alvo de 36 deixa uma diferença de 12 para a taxa de 48.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m34:physics",
          "source:rtg-2026:m34:qc"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m34:aula-05:c1",
        "competencyIds": [
          "competency:rtg-2026:m34:aula-05"
        ],
        "prompt": "A ficha técnica indica 27 µm de largura ativa e 9 µm de separação. Quantos µm separam os centros?",
        "options": [
          {
            "id": "option:rtg-2026:m34:aula-05:c1:a",
            "label": "27"
          },
          {
            "id": "option:rtg-2026:m34:aula-05:c1:b",
            "label": "36"
          },
          {
            "id": "option:rtg-2026:m34:aula-05:c1:c",
            "label": "9"
          },
          {
            "id": "option:rtg-2026:m34:aula-05:c1:d",
            "label": "63"
          }
        ],
        "correctOptionId": "option:rtg-2026:m34:aula-05:c1:b",
        "feedback": {
          "correct": "Duas meias janelas mais o vão somam 27 mais 9 µm.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m34:physics",
          "source:rtg-2026:m34:qc"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m34:aula-05:c2",
        "competencyIds": [
          "competency:rtg-2026:m34:aula-05"
        ],
        "prompt": "Na régua, duas aberturas de 24 µm têm 8 µm entre elas. Quantos µm cobrem juntas, incluindo a lacuna?",
        "options": [
          {
            "id": "option:rtg-2026:m34:aula-05:c2:a",
            "label": "32"
          },
          {
            "id": "option:rtg-2026:m34:aula-05:c2:b",
            "label": "24"
          },
          {
            "id": "option:rtg-2026:m34:aula-05:c2:c",
            "label": "56"
          },
          {
            "id": "option:rtg-2026:m34:aula-05:c2:d",
            "label": "8"
          }
        ],
        "correctOptionId": "option:rtg-2026:m34:aula-05:c2:c",
        "feedback": {
          "correct": "As janelas ocupam 48 µm e a separação completa os 56 µm.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m34:physics",
          "source:rtg-2026:m34:qc"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m34:aula-06:c1",
        "competencyIds": [
          "competency:rtg-2026:m34:aula-06"
        ],
        "prompt": "O traçado de Lia passa de 85% nas linhas largas para 17% nas finas. Qual é a queda em pontos percentuais?",
        "options": [
          {
            "id": "option:rtg-2026:m34:aula-06:c1:a",
            "label": "83"
          },
          {
            "id": "option:rtg-2026:m34:aula-06:c1:b",
            "label": "85"
          },
          {
            "id": "option:rtg-2026:m34:aula-06:c1:c",
            "label": "68"
          },
          {
            "id": "option:rtg-2026:m34:aula-06:c1:d",
            "label": "17"
          }
        ],
        "correctOptionId": "option:rtg-2026:m34:aula-06:c1:c",
        "feedback": {
          "correct": "A distância vertical entre 85 e 17 é de 68 pontos.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m34:physics",
          "source:rtg-2026:m34:qc"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m34:aula-06:c2",
        "competencyIds": [
          "competency:rtg-2026:m34:aula-06"
        ],
        "prompt": "Na bancada a resposta começa em 80% e cai 58 pontos percentuais. Qual percentual resta em alta frequência?",
        "options": [
          {
            "id": "option:rtg-2026:m34:aula-06:c2:a",
            "label": "80"
          },
          {
            "id": "option:rtg-2026:m34:aula-06:c2:b",
            "label": "58"
          },
          {
            "id": "option:rtg-2026:m34:aula-06:c2:c",
            "label": "78"
          },
          {
            "id": "option:rtg-2026:m34:aula-06:c2:d",
            "label": "22"
          }
        ],
        "correctOptionId": "option:rtg-2026:m34:aula-06:c2:d",
        "feedback": {
          "correct": "Retirar 58 pontos dos 80 iniciais deixa 22%.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m34:physics",
          "source:rtg-2026:m34:qc"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m34:aula-07:c1",
        "competencyIds": [
          "competency:rtg-2026:m34:aula-07"
        ],
        "prompt": "Uma linha de 11 amostras ganha dois valores entre vizinhas. Quantos valores interpolados o monitor acrescenta?",
        "options": [
          {
            "id": "option:rtg-2026:m34:aula-07:c1:a",
            "label": "31"
          },
          {
            "id": "option:rtg-2026:m34:aula-07:c1:b",
            "label": "10"
          },
          {
            "id": "option:rtg-2026:m34:aula-07:c1:c",
            "label": "11"
          },
          {
            "id": "option:rtg-2026:m34:aula-07:c1:d",
            "label": "20"
          }
        ],
        "correctOptionId": "option:rtg-2026:m34:aula-07:c1:d",
        "feedback": {
          "correct": "Dois novos pontos em dez intervalos acrescentam vinte valores.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m34:physics",
          "source:rtg-2026:m34:qc"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m34:aula-07:c2",
        "competencyIds": [
          "competency:rtg-2026:m34:aula-07"
        ],
        "prompt": "O visor conserva sete pontos originais e insere dois em cada intervalo. Quantos pontos ficam visíveis ao todo?",
        "options": [
          {
            "id": "option:rtg-2026:m34:aula-07:c2:a",
            "label": "19"
          },
          {
            "id": "option:rtg-2026:m34:aula-07:c2:b",
            "label": "7"
          },
          {
            "id": "option:rtg-2026:m34:aula-07:c2:c",
            "label": "6"
          },
          {
            "id": "option:rtg-2026:m34:aula-07:c2:d",
            "label": "12"
          }
        ],
        "correctOptionId": "option:rtg-2026:m34:aula-07:c2:a",
        "feedback": {
          "correct": "Os sete originais e as doze inserções formam 19 pontos.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m34:physics",
          "source:rtg-2026:m34:qc"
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
      "claimId": "interaction:rtg-2026:m34:aula-01:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-01:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-01:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-01:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-01:i1:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-01:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-01:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-01:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m34:aula-01:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-01:i2:1a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-01:i2:1b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m34:aula-01:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-01:i2:2a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-01:i2:2b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-01:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-01:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-01:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m34:aula-01:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m34:aula-01:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m34:aula-01:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m34:aula-01:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-01:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-01:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-01:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-01:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m34:aula-01:i4:1",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m34:aula-01:i4:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m34:aula-01:i4:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m34:aula-01:i4:4",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m34:aula-01:i4:5",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m34:aula-01:i4:6",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-01:i4:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-01:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-01:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-01:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "item:rtg-2026:m34:aula-01:i5:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "item:rtg-2026:m34:aula-01:i5:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "item:rtg-2026:m34:aula-01:i5:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "item:rtg-2026:m34:aula-01:i5:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-01:i5:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-01:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-01:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "step:rtg-2026:m34:aula-01:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "step:rtg-2026:m34:aula-01:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "step:rtg-2026:m34:aula-01:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-01:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-01:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-01:c1:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-01:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-01:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-01:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-01:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-01:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-01:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-01:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-01:c2:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-01:c2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-01:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-01:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-01:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-01:rg:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-01:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-01:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-01:rg:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-01:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-01:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-01:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-01:rt:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-01:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-01:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-01:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-01:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-01:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-02:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-02:i1:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-02:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-02:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-02:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-02:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-02:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-02:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m34:aula-02:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-02:i2:1a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-02:i2:1b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "turn:rtg-2026:m34:aula-02:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-02:i2:2a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-02:i2:2b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-02:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-02:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-02:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m34:aula-02:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m34:aula-02:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m34:aula-02:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m34:aula-02:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-02:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-02:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-02:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-02:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m34:aula-02:i4:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m34:aula-02:i4:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m34:aula-02:i4:3",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m34:aula-02:i4:4",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m34:aula-02:i4:5",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m34:aula-02:i4:6",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-02:i4:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-02:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-02:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-02:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "item:rtg-2026:m34:aula-02:i5:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "item:rtg-2026:m34:aula-02:i5:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "item:rtg-2026:m34:aula-02:i5:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "item:rtg-2026:m34:aula-02:i5:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-02:i5:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-02:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-02:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "step:rtg-2026:m34:aula-02:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "step:rtg-2026:m34:aula-02:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "step:rtg-2026:m34:aula-02:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-02:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-02:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-02:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-02:c1:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-02:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-02:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-02:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-02:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-02:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-02:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-02:c2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-02:c2:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-02:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-02:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-02:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-02:rg:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-02:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-02:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-02:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-02:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-02:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-02:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-02:rt:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-02:rt:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-02:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-02:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-02:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-02:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-03:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-03:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-03:i1:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-03:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-03:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-03:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-03:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-03:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m34:aula-03:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-03:i2:1a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-03:i2:1b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m34:aula-03:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-03:i2:2a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-03:i2:2b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-03:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-03:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-03:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m34:aula-03:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m34:aula-03:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m34:aula-03:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m34:aula-03:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-03:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-03:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-03:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-03:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m34:aula-03:i4:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m34:aula-03:i4:2",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m34:aula-03:i4:3",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m34:aula-03:i4:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m34:aula-03:i4:5",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m34:aula-03:i4:6",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-03:i4:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-03:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-03:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-03:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "item:rtg-2026:m34:aula-03:i5:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "item:rtg-2026:m34:aula-03:i5:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "item:rtg-2026:m34:aula-03:i5:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "item:rtg-2026:m34:aula-03:i5:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-03:i5:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-03:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-03:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "step:rtg-2026:m34:aula-03:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "step:rtg-2026:m34:aula-03:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "step:rtg-2026:m34:aula-03:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-03:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-03:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-03:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-03:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-03:c1:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-03:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-03:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-03:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-03:c2:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-03:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-03:c2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-03:c2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-03:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-03:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-03:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-03:rg:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-03:rg:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-03:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-03:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-03:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-03:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-03:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-03:rt:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-03:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-03:rt:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-03:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-03:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-03:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-04:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-04:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-04:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-04:i1:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-04:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-04:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-04:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-04:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m34:aula-04:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-04:i2:1a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-04:i2:1b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "turn:rtg-2026:m34:aula-04:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-04:i2:2a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-04:i2:2b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-04:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-04:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-04:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m34:aula-04:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m34:aula-04:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m34:aula-04:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m34:aula-04:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-04:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-04:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-04:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-04:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "group:rtg-2026:m34:aula-04:i4:a",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "group:rtg-2026:m34:aula-04:i4:b",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "item:rtg-2026:m34:aula-04:i4:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "item:rtg-2026:m34:aula-04:i4:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "item:rtg-2026:m34:aula-04:i4:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "item:rtg-2026:m34:aula-04:i4:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-04:i4:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-04:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-04:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-04:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "frame:rtg-2026:m34:aula-04:i5:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "frame:rtg-2026:m34:aula-04:i5:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "frame:rtg-2026:m34:aula-04:i5:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-04:i5:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-04:i5:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-04:i5:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-04:i5:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-04:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-04:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "step:rtg-2026:m34:aula-04:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "step:rtg-2026:m34:aula-04:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "step:rtg-2026:m34:aula-04:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-04:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-04:c1:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-04:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-04:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-04:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-04:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-04:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-04:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-04:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-04:c2:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-04:c2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-04:c2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-04:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-04:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-04:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-04:rg:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-04:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-04:rg:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-04:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-04:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-04:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-04:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-04:rt:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-04:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-04:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-04:rt:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-04:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-04:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-05:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-05:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-05:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-05:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-05:i1:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-05:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-05:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-05:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m34:aula-05:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-05:i2:1a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-05:i2:1b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m34:aula-05:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-05:i2:2a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-05:i2:2b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-05:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-05:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-05:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m34:aula-05:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m34:aula-05:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m34:aula-05:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m34:aula-05:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-05:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-05:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-05:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-05:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m34:aula-05:i4:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m34:aula-05:i4:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m34:aula-05:i4:3",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m34:aula-05:i4:4",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m34:aula-05:i4:5",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m34:aula-05:i4:6",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-05:i4:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-05:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-05:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-05:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "item:rtg-2026:m34:aula-05:i5:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "item:rtg-2026:m34:aula-05:i5:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "item:rtg-2026:m34:aula-05:i5:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "item:rtg-2026:m34:aula-05:i5:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-05:i5:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-05:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-05:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "step:rtg-2026:m34:aula-05:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "step:rtg-2026:m34:aula-05:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "step:rtg-2026:m34:aula-05:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-05:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-05:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-05:c1:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-05:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-05:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-05:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-05:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-05:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-05:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-05:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-05:c2:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-05:c2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-05:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-05:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-05:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-05:rg:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-05:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-05:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-05:rg:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-05:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-05:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-05:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-05:rt:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-05:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-05:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-05:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-05:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-05:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-06:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-06:i1:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-06:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-06:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-06:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-06:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-06:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-06:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m34:aula-06:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-06:i2:1a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-06:i2:1b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "turn:rtg-2026:m34:aula-06:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-06:i2:2a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-06:i2:2b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-06:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-06:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-06:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m34:aula-06:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m34:aula-06:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m34:aula-06:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m34:aula-06:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-06:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-06:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-06:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-06:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m34:aula-06:i4:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m34:aula-06:i4:2",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m34:aula-06:i4:3",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m34:aula-06:i4:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m34:aula-06:i4:5",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m34:aula-06:i4:6",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-06:i4:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-06:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-06:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-06:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "item:rtg-2026:m34:aula-06:i5:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "item:rtg-2026:m34:aula-06:i5:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "item:rtg-2026:m34:aula-06:i5:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "item:rtg-2026:m34:aula-06:i5:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-06:i5:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-06:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-06:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "step:rtg-2026:m34:aula-06:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "step:rtg-2026:m34:aula-06:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "step:rtg-2026:m34:aula-06:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-06:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-06:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-06:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-06:c1:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-06:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-06:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-06:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-06:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-06:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-06:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-06:c2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-06:c2:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-06:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-06:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-06:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-06:rg:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-06:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-06:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-06:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-06:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-06:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-06:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-06:rt:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-06:rt:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-06:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-06:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-06:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-06:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-07:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-07:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-07:i1:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-07:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-07:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-07:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-07:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-07:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m34:aula-07:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-07:i2:1a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-07:i2:1b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m34:aula-07:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-07:i2:2a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-07:i2:2b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-07:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-07:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-07:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m34:aula-07:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m34:aula-07:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m34:aula-07:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m34:aula-07:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-07:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-07:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-07:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-07:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "group:rtg-2026:m34:aula-07:i4:a",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "group:rtg-2026:m34:aula-07:i4:b",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "item:rtg-2026:m34:aula-07:i4:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "item:rtg-2026:m34:aula-07:i4:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "item:rtg-2026:m34:aula-07:i4:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "item:rtg-2026:m34:aula-07:i4:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-07:i4:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-07:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-07:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-07:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "item:rtg-2026:m34:aula-07:i5:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "item:rtg-2026:m34:aula-07:i5:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "item:rtg-2026:m34:aula-07:i5:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "item:rtg-2026:m34:aula-07:i5:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-07:i5:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-07:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m34:aula-07:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "step:rtg-2026:m34:aula-07:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "step:rtg-2026:m34:aula-07:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "step:rtg-2026:m34:aula-07:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-07:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-07:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-07:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-07:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-07:c1:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-07:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-07:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-07:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-07:c2:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-07:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-07:c2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-07:c2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-07:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m34:aula-07:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-07:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-07:rg:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-07:rg:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-07:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-07:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-07:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-07:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-07:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-07:rt:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-07:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m34:aula-07:rt:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "option:rtg-2026:m34:aula-07:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-07:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m34:aula-07:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m34:physics",
        "source:rtg-2026:m34:qc"
      ]
    }
  ],
  "wide": {
    "schemaVersion": 1,
    "namespace": "rtg-2026",
    "recovery": [
      {
        "competencyId": "competency:rtg-2026:m34:aula-01",
        "hook": "Desenhe a marca de partida antes de contar os intervalos em cada milímetro.",
        "guided": {
          "id": "recovery-item:rtg-2026:m34:aula-01:guiada",
          "competencyIds": [
            "competency:rtg-2026:m34:aula-01"
          ],
          "prompt": "Na régua de 3 mm desenhe 13 intervalos por mm. Incluindo o zero, quantas marcas haverá?",
          "options": [
            {
              "id": "option:rtg-2026:m34:aula-01:rg:a",
              "label": "39"
            },
            {
              "id": "option:rtg-2026:m34:aula-01:rg:b",
              "label": "13"
            },
            {
              "id": "option:rtg-2026:m34:aula-01:rg:c",
              "label": "26"
            },
            {
              "id": "option:rtg-2026:m34:aula-01:rg:d",
              "label": "40"
            }
          ],
          "correctOptionId": "option:rtg-2026:m34:aula-01:rg:d",
          "feedback": {
            "correct": "Três grupos de 13 avanços mais a origem dão 40 marcas.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m34:physics",
            "source:rtg-2026:m34:qc"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m34:aula-01:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m34:aula-01"
          ],
          "prompt": "O laboratório trocou o passo para 1/6 mm. Quantos avanços levam o sensor de 0 a 2 mm?",
          "options": [
            {
              "id": "option:rtg-2026:m34:aula-01:rt:a",
              "label": "12"
            },
            {
              "id": "option:rtg-2026:m34:aula-01:rt:b",
              "label": "18"
            },
            {
              "id": "option:rtg-2026:m34:aula-01:rt:c",
              "label": "19"
            },
            {
              "id": "option:rtg-2026:m34:aula-01:rt:d",
              "label": "6"
            }
          ],
          "correctOptionId": "option:rtg-2026:m34:aula-01:rt:a",
          "feedback": {
            "correct": "Seis passos em cada milímetro completam o trajeto em 12.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m34:physics",
            "source:rtg-2026:m34:qc"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:m34:aula-02",
        "hook": "Faça uma marca para cada dupla de faixas que você conseguir fechar.",
        "guided": {
          "id": "recovery-item:rtg-2026:m34:aula-02:guiada",
          "competencyIds": [
            "competency:rtg-2026:m34:aula-02"
          ],
          "prompt": "Na bancada você agrupou 52 faixas de duas em duas, uma clara e uma escura. Quantos ciclos formou?",
          "options": [
            {
              "id": "option:rtg-2026:m34:aula-02:rg:a",
              "label": "26"
            },
            {
              "id": "option:rtg-2026:m34:aula-02:rg:b",
              "label": "51"
            },
            {
              "id": "option:rtg-2026:m34:aula-02:rg:c",
              "label": "13"
            },
            {
              "id": "option:rtg-2026:m34:aula-02:rg:d",
              "label": "52"
            }
          ],
          "correctOptionId": "option:rtg-2026:m34:aula-02:rg:a",
          "feedback": {
            "correct": "Cada dupla consome duas das 52 faixas disponíveis.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m34:physics",
            "source:rtg-2026:m34:qc"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m34:aula-02:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m34:aula-02"
          ],
          "prompt": "A ficha de um novo alvo informa 6 pares por mm. Quantas faixas individuais há ao longo de 2 mm?",
          "options": [
            {
              "id": "option:rtg-2026:m34:aula-02:rt:a",
              "label": "12"
            },
            {
              "id": "option:rtg-2026:m34:aula-02:rt:b",
              "label": "24"
            },
            {
              "id": "option:rtg-2026:m34:aula-02:rt:c",
              "label": "6"
            },
            {
              "id": "option:rtg-2026:m34:aula-02:rt:d",
              "label": "23"
            }
          ],
          "correctOptionId": "option:rtg-2026:m34:aula-02:rt:b",
          "feedback": {
            "correct": "Cada um dos doze ciclos fornece duas faixas.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m34:physics",
            "source:rtg-2026:m34:qc"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:m34:aula-03",
        "hook": "Calcule a nova densidade antes de aplicar o fator de um meio.",
        "guided": {
          "id": "recovery-item:rtg-2026:m34:aula-03:guiada",
          "competencyIds": [
            "competency:rtg-2026:m34:aula-03"
          ],
          "prompt": "Caio multiplicou por três a taxa de 26 amostras por mm. Ao dividir a nova taxa por dois, que limite em ciclos por mm encontrou?",
          "options": [
            {
              "id": "option:rtg-2026:m34:aula-03:rg:a",
              "label": "78"
            },
            {
              "id": "option:rtg-2026:m34:aula-03:rg:b",
              "label": "39"
            },
            {
              "id": "option:rtg-2026:m34:aula-03:rg:c",
              "label": "13"
            },
            {
              "id": "option:rtg-2026:m34:aula-03:rg:d",
              "label": "26"
            }
          ],
          "correctOptionId": "option:rtg-2026:m34:aula-03:rg:b",
          "feedback": {
            "correct": "O novo limite usa metade das 78 amostras por mm.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m34:physics",
            "source:rtg-2026:m34:qc"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m34:aula-03:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m34:aula-03"
          ],
          "prompt": "Na troca de detector a densidade linear passa ao triplo das 12 amostras por mm iniciais. Quantas amostras por mm o novo registra?",
          "options": [
            {
              "id": "option:rtg-2026:m34:aula-03:rt:a",
              "label": "18"
            },
            {
              "id": "option:rtg-2026:m34:aula-03:rt:b",
              "label": "6"
            },
            {
              "id": "option:rtg-2026:m34:aula-03:rt:c",
              "label": "36"
            },
            {
              "id": "option:rtg-2026:m34:aula-03:rt:d",
              "label": "12"
            }
          ],
          "correctOptionId": "option:rtg-2026:m34:aula-03:rt:c",
          "feedback": {
            "correct": "Três conjuntos de doze pontos passam a ocupar cada mm.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m34:physics",
            "source:rtg-2026:m34:qc"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:m34:aula-04",
        "hook": "A metade de 52 marca a dobra em 26 ciclos por mm. Nessa faixa, subtraia a frequência real da frequência de amostragem.",
        "guided": {
          "id": "recovery-item:rtg-2026:m34:aula-04:guiada",
          "competencyIds": [
            "competency:rtg-2026:m34:aula-04"
          ],
          "prompt": "No primeiro dobramento, a grade lê 52 pontos por mm e vemos 13 ciclos por mm. Subtraindo a frequência aparente da taxa, quantos ciclos por mm recuperamos?",
          "options": [
            {
              "id": "option:rtg-2026:m34:aula-04:rg:a",
              "label": "52"
            },
            {
              "id": "option:rtg-2026:m34:aula-04:rg:b",
              "label": "26"
            },
            {
              "id": "option:rtg-2026:m34:aula-04:rg:c",
              "label": "39"
            },
            {
              "id": "option:rtg-2026:m34:aula-04:rg:d",
              "label": "13"
            }
          ],
          "correctOptionId": "option:rtg-2026:m34:aula-04:rg:c",
          "feedback": {
            "correct": "Retirar 13 de 52 recupera os 39 ciclos por mm do alvo.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m34:physics",
            "source:rtg-2026:m34:qc"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m34:aula-04:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m34:aula-04"
          ],
          "prompt": "Uma senoide de 18 ciclos por mm parece ter 6 após a primeira dobra. Quantas amostras por mm a grade coletou?",
          "options": [
            {
              "id": "option:rtg-2026:m34:aula-04:rt:a",
              "label": "18"
            },
            {
              "id": "option:rtg-2026:m34:aula-04:rt:b",
              "label": "12"
            },
            {
              "id": "option:rtg-2026:m34:aula-04:rt:c",
              "label": "6"
            },
            {
              "id": "option:rtg-2026:m34:aula-04:rt:d",
              "label": "24"
            }
          ],
          "correctOptionId": "option:rtg-2026:m34:aula-04:rt:d",
          "feedback": {
            "correct": "A grade deve satisfazer 24 menos 18 igual a 6.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m34:physics",
            "source:rtg-2026:m34:qc"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:m34:aula-05",
        "hook": "Percorra as duas aberturas de fora a fora e conte o vão apenas uma vez.",
        "guided": {
          "id": "recovery-item:rtg-2026:m34:aula-05:guiada",
          "competencyIds": [
            "competency:rtg-2026:m34:aula-05"
          ],
          "prompt": "Caio somou duas janelas de 39 µm. Ao incluir os 13 µm entre elas, que extensão total em µm ele obtém?",
          "options": [
            {
              "id": "option:rtg-2026:m34:aula-05:rg:a",
              "label": "13"
            },
            {
              "id": "option:rtg-2026:m34:aula-05:rg:b",
              "label": "39"
            },
            {
              "id": "option:rtg-2026:m34:aula-05:rg:c",
              "label": "52"
            },
            {
              "id": "option:rtg-2026:m34:aula-05:rg:d",
              "label": "91"
            }
          ],
          "correctOptionId": "option:rtg-2026:m34:aula-05:rg:d",
          "feedback": {
            "correct": "Somar 13 aos 78 das duas aberturas completa 91 µm.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m34:physics",
            "source:rtg-2026:m34:qc"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m34:aula-05:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m34:aula-05"
          ],
          "prompt": "No detector novo, o passo mede 24 µm e a região ativa ocupa 18 µm. Quantos µm sobram para a lacuna?",
          "options": [
            {
              "id": "option:rtg-2026:m34:aula-05:rt:a",
              "label": "6"
            },
            {
              "id": "option:rtg-2026:m34:aula-05:rt:b",
              "label": "42"
            },
            {
              "id": "option:rtg-2026:m34:aula-05:rt:c",
              "label": "24"
            },
            {
              "id": "option:rtg-2026:m34:aula-05:rt:d",
              "label": "18"
            }
          ],
          "correctOptionId": "option:rtg-2026:m34:aula-05:rt:a",
          "feedback": {
            "correct": "A diferença de 6 µm separa duas regiões sensíveis.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m34:physics",
            "source:rtg-2026:m34:qc"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:m34:aula-06",
        "hook": "Imagine a entrada inteira como uma barra de 100% e retire a parte perdida.",
        "guided": {
          "id": "recovery-item:rtg-2026:m34:aula-06:guiada",
          "competencyIds": [
            "competency:rtg-2026:m34:aula-06"
          ],
          "prompt": "A ficha informa perda de 75% nas linhas finas. Que percentual falta para completar 100% e representa a parte preservada?",
          "options": [
            {
              "id": "option:rtg-2026:m34:aula-06:rg:a",
              "label": "25"
            },
            {
              "id": "option:rtg-2026:m34:aula-06:rg:b",
              "label": "75"
            },
            {
              "id": "option:rtg-2026:m34:aula-06:rg:c",
              "label": "52"
            },
            {
              "id": "option:rtg-2026:m34:aula-06:rg:d",
              "label": "77"
            }
          ],
          "correctOptionId": "option:rtg-2026:m34:aula-06:rg:a",
          "feedback": {
            "correct": "Perder três quartos deixa um quarto da modulação.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m34:physics",
            "source:rtg-2026:m34:qc"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m34:aula-06:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m34:aula-06"
          ],
          "prompt": "O detector preserva 84% no padrão largo e 18% no fino. Que percentual perdeu no fino em relação à entrada?",
          "options": [
            {
              "id": "option:rtg-2026:m34:aula-06:rt:a",
              "label": "84"
            },
            {
              "id": "option:rtg-2026:m34:aula-06:rt:b",
              "label": "82"
            },
            {
              "id": "option:rtg-2026:m34:aula-06:rt:c",
              "label": "18"
            },
            {
              "id": "option:rtg-2026:m34:aula-06:rt:d",
              "label": "66"
            }
          ],
          "correctOptionId": "option:rtg-2026:m34:aula-06:rt:b",
          "feedback": {
            "correct": "A entrada representa 100% e só 18% permanecem nas linhas finas.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m34:physics",
            "source:rtg-2026:m34:qc"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:m34:aula-07",
        "hook": "Conserve os pontos que já estavam na fila e some só depois as inserções.",
        "guided": {
          "id": "recovery-item:rtg-2026:m34:aula-07:guiada",
          "competencyIds": [
            "competency:rtg-2026:m34:aula-07"
          ],
          "prompt": "Caio contou 14 amostras e marcou duas inserções em cada um dos 13 espaços. Qual é o tamanho final da fila?",
          "options": [
            {
              "id": "option:rtg-2026:m34:aula-07:rg:a",
              "label": "14"
            },
            {
              "id": "option:rtg-2026:m34:aula-07:rg:b",
              "label": "40"
            },
            {
              "id": "option:rtg-2026:m34:aula-07:rg:c",
              "label": "26"
            },
            {
              "id": "option:rtg-2026:m34:aula-07:rg:d",
              "label": "13"
            }
          ],
          "correctOptionId": "option:rtg-2026:m34:aula-07:rg:b",
          "feedback": {
            "correct": "Acrescente os 26 pontos calculados aos 14 já medidos.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m34:physics",
            "source:rtg-2026:m34:qc"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m34:aula-07:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m34:aula-07"
          ],
          "prompt": "A estação exibe 19 pontos após inserir dois por intervalo entre sete amostras. Quantas medições reais sustentam essa imagem?",
          "options": [
            {
              "id": "option:rtg-2026:m34:aula-07:rt:a",
              "label": "19"
            },
            {
              "id": "option:rtg-2026:m34:aula-07:rt:b",
              "label": "6"
            },
            {
              "id": "option:rtg-2026:m34:aula-07:rt:c",
              "label": "7"
            },
            {
              "id": "option:rtg-2026:m34:aula-07:rt:d",
              "label": "12"
            }
          ],
          "correctOptionId": "option:rtg-2026:m34:aula-07:rt:c",
          "feedback": {
            "correct": "As sete medições vieram da aquisição e continuam as mesmas.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m34:physics",
            "source:rtg-2026:m34:qc"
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
      "materialSha256": "a2088446e1b8fb15813ee8a1edec9b88f6fddddbf34b31b66adecfe5501150d9"
    },
    {
      "schemaVersion": 1,
      "gate": "editorial",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "a2088446e1b8fb15813ee8a1edec9b88f6fddddbf34b31b66adecfe5501150d9"
    },
    {
      "schemaVersion": 1,
      "gate": "accessibility",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "a2088446e1b8fb15813ee8a1edec9b88f6fddddbf34b31b66adecfe5501150d9"
    },
    {
      "schemaVersion": 1,
      "gate": "rights",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "a2088446e1b8fb15813ee8a1edec9b88f6fddddbf34b31b66adecfe5501150d9"
    },
    {
      "schemaVersion": 1,
      "gate": "schema",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "a2088446e1b8fb15813ee8a1edec9b88f6fddddbf34b31b66adecfe5501150d9"
    },
    {
      "schemaVersion": 1,
      "gate": "product",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "a2088446e1b8fb15813ee8a1edec9b88f6fddddbf34b31b66adecfe5501150d9"
    }
  ],
  "promotedAt": "2026-11-06T00:00:00.000Z",
  "promotionRef": "ADR-2026-11-05-delegacao-de-decisao-e-producao-ampla"
};
