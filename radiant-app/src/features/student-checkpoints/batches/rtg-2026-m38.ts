// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { ProductionBatchV1 } from '../ProductionBatch';

export const RTG_2026_M38: ProductionBatchV1 = {
  "schemaVersion": 1,
  "state": "promoted",
  "batchId": "batch:rtg-2026:m38",
  "materialSha256": "981d4dcf48380b13637148431c4401e19f8bd5bd591f778b188a7e2fd43e0616",
  "trackId": "track:rtg-2026:m38",
  "unitId": "unit:rtg-2026:m38",
  "contentVersion": "rtg-2026-m38-v1",
  "competencyIds": [
    "competency:rtg-2026:m38:aula-01",
    "competency:rtg-2026:m38:aula-02",
    "competency:rtg-2026:m38:aula-03",
    "competency:rtg-2026:m38:aula-04",
    "competency:rtg-2026:m38:aula-05",
    "competency:rtg-2026:m38:aula-06"
  ],
  "sources": [
    {
      "id": "source:rtg-2026:m38:equipment",
      "title": "Medical equipment maintenance programme overview",
      "publisher": "WHO",
      "url": "https://www.who.int/publications/i/item/9789241501538",
      "accessedAt": "2026-12-24",
      "use": "factual-reference",
      "licenseNote": "Consulta factual com exemplos autorais."
    },
    {
      "id": "source:rtg-2026:m38:inventory",
      "title": "Introduction to medical equipment inventory management",
      "publisher": "WHO",
      "url": "https://iris.who.int/bitstream/handle/10665/44561/9789241501392-eng.pdf",
      "accessedAt": "2026-12-24",
      "use": "factual-reference",
      "licenseNote": "Consulta factual com exemplos autorais."
    },
    {
      "id": "source:rtg-2026:m38:quality",
      "title": "Handbook of Basic Quality Control Tests for Diagnostic Radiology",
      "publisher": "IAEA",
      "url": "https://www-pub.iaea.org/MTCD/publications/PDF/PUB2021_web.pdf",
      "accessedAt": "2026-12-24",
      "use": "factual-reference",
      "licenseNote": "Consulta factual com exemplos autorais."
    }
  ],
  "activities": [
    {
      "id": "activity:rtg-2026:m38:aula-01",
      "competencyIds": [
        "competency:rtg-2026:m38:aula-01"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m38-v1",
        "sourceIds": [
          "source:rtg-2026:m38:equipment",
          "source:rtg-2026:m38:inventory",
          "source:rtg-2026:m38:quality"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m38:aula-01:abertura",
          "role": "hook",
          "payload": {
            "title": "Um ativo, um registro",
            "body": "Hoje você vai conseguir distinguir a chave do equipamento de modelo e localização.",
            "dialogue": {
              "setting": "Inventário",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "Há dois aparelhos iguais na sala."
                },
                {
                  "speaker": "lia",
                  "text": "Compare as etiquetas de patrimônio."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m38:aula-01:conceito",
          "role": "concept",
          "payload": {
            "title": "Um ativo, um registro",
            "body": "O modelo pode se repetir e a sala pode mudar. Uma chave estável liga cada aparelho às suas próprias intervenções. Confira a etiqueta física com o inventário antes de acrescentar um evento ao histórico.",
            "keyPoints": [
              "A etiqueta única distingue aparelhos iguais.",
              "Dois exemplares da mesma linha podem ter modelo idêntico."
            ],
            "visual": "cadeia-de-custodia"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m38:aula-01:i1",
            "competencyIds": [
              "competency:rtg-2026:m38:aula-01"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Que campo diferencia dois aparelhos iguais na mesma sala?"
            },
            "help": "Procure o código exclusivo do inventário.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "A etiqueta única distingue aparelhos iguais.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Que campo diferencia dois aparelhos iguais na mesma sala?",
              "options": [
                {
                  "id": "option:rtg-2026:m38:aula-01:i1:a",
                  "label": "A chave do ativo",
                  "explanation": "A etiqueta única distingue aparelhos iguais."
                },
                {
                  "id": "option:rtg-2026:m38:aula-01:i1:b",
                  "label": "O modelo",
                  "explanation": "A designação pode se repetir no lote."
                },
                {
                  "id": "option:rtg-2026:m38:aula-01:i1:c",
                  "label": "A localização",
                  "explanation": "A sala informa a posição atual."
                },
                {
                  "id": "option:rtg-2026:m38:aula-01:i1:d",
                  "label": "O histórico técnico",
                  "explanation": "A lista de serviços acompanha o aparelho."
                }
              ],
              "correctOptionId": "option:rtg-2026:m38:aula-01:i1:a"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m38:aula-01:i2",
            "competencyIds": [
              "competency:rtg-2026:m38:aula-01"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Como Duda identifica o aparelho com etiqueta gasta?"
            },
            "help": "Uma sala pode abrigar vários aparelhos.",
            "type": "conversation",
            "feedback": {
              "correct": "A identidade precisa de confirmação no inventário.",
              "incorrect": "Escolher pela proximidade mistura históricos."
            },
            "payload": {
              "prompt": "Como Duda identifica o aparelho com etiqueta gasta?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m38:aula-01:i2:1",
                  "line": "Uso o mais perto?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m38:aula-01:i2:1a",
                      "label": "Escolha pela distância.",
                      "reply": "Ambos estão ao lado."
                    },
                    {
                      "id": "option:rtg-2026:m38:aula-01:i2:1b",
                      "label": "Confirme a chave.",
                      "reply": "Um dígito sumiu."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m38:aula-01:i2:1b"
                },
                {
                  "id": "turn:rtg-2026:m38:aula-01:i2:2",
                  "line": "Adivinho o dígito?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m38:aula-01:i2:2a",
                      "label": "Peça apoio.",
                      "reply": "Vou chamar o responsável."
                    },
                    {
                      "id": "option:rtg-2026:m38:aula-01:i2:2b",
                      "label": "Complete pela sequência.",
                      "reply": "Existem duas opções."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m38:aula-01:i2:2a"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m38:aula-01:i3",
            "competencyIds": [
              "competency:rtg-2026:m38:aula-01"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: Que informação traz cada coluna do inventário da sala?"
            },
            "help": "Separe identidade de posição.",
            "type": "matching",
            "feedback": {
              "correct": "O código permanece mesmo quando a sala muda.",
              "incorrect": "O modelo pode aparecer em várias linhas."
            },
            "payload": {
              "prompt": "Que informação traz cada coluna do inventário da sala?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m38:aula-01:i3:1",
                  "left": "A localização",
                  "right": "indica onde procurar"
                },
                {
                  "id": "pair:rtg-2026:m38:aula-01:i3:2",
                  "left": "O modelo",
                  "right": "agrupa aparelhos semelhantes"
                },
                {
                  "id": "pair:rtg-2026:m38:aula-01:i3:3",
                  "left": "A chave do ativo",
                  "right": "individualiza o aparelho"
                },
                {
                  "id": "pair:rtg-2026:m38:aula-01:i3:4",
                  "left": "O histórico técnico",
                  "right": "reúne intervenções"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m38:aula-01:i4",
            "competencyIds": [
              "competency:rtg-2026:m38:aula-01"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Completar a frase: O que completa a etiqueta de busca do aparelho específico?"
            },
            "help": "A dupla compartilha modelo e sala.",
            "type": "cloze",
            "feedback": {
              "correct": "O código diferencia os dois itens.",
              "incorrect": "A posição atual pode mudar amanhã."
            },
            "payload": {
              "prompt": "O que completa a etiqueta de busca do aparelho específico?",
              "segments": [
                "Para achar um único registro, use ",
                "."
              ],
              "tokens": [
                {
                  "id": "token:rtg-2026:m38:aula-01:i4:2",
                  "label": "o modelo comum"
                },
                {
                  "id": "token:rtg-2026:m38:aula-01:i4:1",
                  "label": "a chave única"
                },
                {
                  "id": "token:rtg-2026:m38:aula-01:i4:3",
                  "label": "a sala compartilhada"
                }
              ],
              "blanks": [
                {
                  "id": "blank:rtg-2026:m38:aula-01:i4:1",
                  "correctTokenId": "token:rtg-2026:m38:aula-01:i4:1"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m38:aula-01:i5",
            "competencyIds": [
              "competency:rtg-2026:m38:aula-01"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Ordenação: Como lançar uma visita técnica começando pela etiqueta?"
            },
            "help": "A consulta depende da leitura do código.",
            "type": "ordering",
            "feedback": {
              "correct": "O lançamento segue a confirmação do ativo.",
              "incorrect": "Registrar antes de conferir pode atingir o vizinho."
            },
            "payload": {
              "prompt": "Como lançar uma visita técnica começando pela etiqueta?",
              "items": [
                {
                  "id": "item:rtg-2026:m38:aula-01:i5:3",
                  "label": "Confirmar a ficha encontrada"
                },
                {
                  "id": "item:rtg-2026:m38:aula-01:i5:2",
                  "label": "Buscar o código lido"
                },
                {
                  "id": "item:rtg-2026:m38:aula-01:i5:1",
                  "label": "Ler a etiqueta"
                },
                {
                  "id": "item:rtg-2026:m38:aula-01:i5:4",
                  "label": "Adicionar o evento à ficha"
                }
              ],
              "correctOrder": [
                "item:rtg-2026:m38:aula-01:i5:1",
                "item:rtg-2026:m38:aula-01:i5:2",
                "item:rtg-2026:m38:aula-01:i5:3",
                "item:rtg-2026:m38:aula-01:i5:4"
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m38:aula-01:fecho",
          "role": "closing",
          "payload": {
            "title": "Inventário",
            "body": "Antes de lançar uma visita, compare a chave com a etiqueta mesmo que reconheça o modelo à distância.",
            "tone": "positive"
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:m38:aula-02",
      "competencyIds": [
        "competency:rtg-2026:m38:aula-02"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m38-v1",
        "sourceIds": [
          "source:rtg-2026:m38:equipment",
          "source:rtg-2026:m38:inventory",
          "source:rtg-2026:m38:quality"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m38:aula-02:abertura",
          "role": "hook",
          "payload": {
            "title": "Mudança de sala",
            "body": "Hoje você vai conseguir atualizar a localização sem perder registros anteriores.",
            "dialogue": {
              "setting": "Transferência interna",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "O aparelho mudou de ala."
                },
                {
                  "speaker": "lia",
                  "text": "A ficha foi junto?"
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m38:aula-02:conceito",
          "role": "concept",
          "payload": {
            "title": "Mudança de sala",
            "body": "Ao mover o mesmo aparelho, registre origem, destino e data no histórico vinculado à chave que ele já possui. Confira a chegada antes de atualizar a localização atual e preserve os serviços da sala anterior.",
            "keyPoints": [
              "O local anterior explica a saída.",
              "O recebimento confirma onde procurar o aparelho agora."
            ],
            "visual": "cadeia-de-custodia"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m38:aula-02:i1",
            "competencyIds": [
              "competency:rtg-2026:m38:aula-02"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Que campo recupera a sala de onde saiu o aparelho?"
            },
            "help": "Volte ao começo do trajeto.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "O local anterior explica a saída.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Que campo recupera a sala de onde saiu o aparelho?",
              "options": [
                {
                  "id": "option:rtg-2026:m38:aula-02:i1:a",
                  "label": "A chave permanente",
                  "explanation": "O mesmo código reúne visitas antigas e novas."
                },
                {
                  "id": "option:rtg-2026:m38:aula-02:i1:b",
                  "label": "A origem",
                  "explanation": "O local anterior explica a saída."
                },
                {
                  "id": "option:rtg-2026:m38:aula-02:i1:c",
                  "label": "O destino confirmado",
                  "explanation": "A chegada define onde buscar agora."
                },
                {
                  "id": "option:rtg-2026:m38:aula-02:i1:d",
                  "label": "A data da mudança",
                  "explanation": "O dia separa os períodos em cada sala."
                }
              ],
              "correctOptionId": "option:rtg-2026:m38:aula-02:i1:b"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m38:aula-02:i2",
            "competencyIds": [
              "competency:rtg-2026:m38:aula-02"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Completar a frase: Que campo muda quando a chegada é confirmada?"
            },
            "help": "O aparelho continua sendo o mesmo.",
            "type": "cloze",
            "feedback": {
              "correct": "A nova sala passa a orientar buscas.",
              "incorrect": "Trocar a chave separaria as visitas antigas."
            },
            "payload": {
              "prompt": "Que campo muda quando a chegada é confirmada?",
              "segments": [
                "Após a chegada, atualize ",
                "."
              ],
              "tokens": [
                {
                  "id": "token:rtg-2026:m38:aula-02:i2:3",
                  "label": "o modelo original"
                },
                {
                  "id": "token:rtg-2026:m38:aula-02:i2:1",
                  "label": "a localização"
                },
                {
                  "id": "token:rtg-2026:m38:aula-02:i2:2",
                  "label": "a chave permanente"
                }
              ],
              "blanks": [
                {
                  "id": "blank:rtg-2026:m38:aula-02:i2:1",
                  "correctTokenId": "token:rtg-2026:m38:aula-02:i2:1"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m38:aula-02:i3",
            "competencyIds": [
              "competency:rtg-2026:m38:aula-02"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Ordenação: Como registrar uma mudança desde a saída até a conferência da ficha atualizada?"
            },
            "help": "Espere a confirmação do setor de destino.",
            "type": "ordering",
            "feedback": {
              "correct": "A atualização reflete a chegada observada.",
              "incorrect": "Um destino planejado pode mudar no caminho."
            },
            "payload": {
              "prompt": "Como registrar uma mudança desde a saída até a conferência da ficha atualizada?",
              "items": [
                {
                  "id": "item:rtg-2026:m38:aula-02:i3:1",
                  "label": "Registrar saída"
                },
                {
                  "id": "item:rtg-2026:m38:aula-02:i3:4",
                  "label": "Conferir ficha atualizada"
                },
                {
                  "id": "item:rtg-2026:m38:aula-02:i3:2",
                  "label": "Confirmar recebimento"
                },
                {
                  "id": "item:rtg-2026:m38:aula-02:i3:3",
                  "label": "Atualizar sala na ficha"
                }
              ],
              "correctOrder": [
                "item:rtg-2026:m38:aula-02:i3:1",
                "item:rtg-2026:m38:aula-02:i3:2",
                "item:rtg-2026:m38:aula-02:i3:3",
                "item:rtg-2026:m38:aula-02:i3:4"
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m38:aula-02:i4",
            "competencyIds": [
              "competency:rtg-2026:m38:aula-02"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Duda abriu outra ficha na ala nova. Como preservar a continuidade?"
            },
            "help": "Confira se houve troca de aparelho.",
            "type": "conversation",
            "feedback": {
              "correct": "Uma transferência mantém a identidade do bem.",
              "incorrect": "Duplicar a ficha fragmenta as inspeções."
            },
            "payload": {
              "prompt": "Duda abriu outra ficha na ala nova. Como preservar a continuidade?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m38:aula-02:i4:1",
                  "line": "Crio outro código?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m38:aula-02:i4:1a",
                      "label": "Use o atual.",
                      "reply": "Achei o histórico."
                    },
                    {
                      "id": "option:rtg-2026:m38:aula-02:i4:1b",
                      "label": "Numere pela ala nova.",
                      "reply": "Perdi as datas."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m38:aula-02:i4:1a"
                },
                {
                  "id": "turn:rtg-2026:m38:aula-02:i4:2",
                  "line": "Apago a sala antiga?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m38:aula-02:i4:2a",
                      "label": "Exclua toda referência.",
                      "reply": "A rota sumiu."
                    },
                    {
                      "id": "option:rtg-2026:m38:aula-02:i4:2b",
                      "label": "Guarde a origem.",
                      "reply": "Incluí na transferência."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m38:aula-02:i4:2b"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m38:aula-02:i5",
            "competencyIds": [
              "competency:rtg-2026:m38:aula-02"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: O que explica cada campo da ficha de transferência?"
            },
            "help": "Separe tempo, local e identidade.",
            "type": "matching",
            "feedback": {
              "correct": "O percurso pode ser refeito pelo histórico.",
              "incorrect": "A data situa a mudança, mas a chave liga as visitas."
            },
            "payload": {
              "prompt": "O que explica cada campo da ficha de transferência?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m38:aula-02:i5:1",
                  "left": "A data da mudança",
                  "right": "situa a transferência"
                },
                {
                  "id": "pair:rtg-2026:m38:aula-02:i5:2",
                  "left": "A origem",
                  "right": "indica o ponto de partida"
                },
                {
                  "id": "pair:rtg-2026:m38:aula-02:i5:3",
                  "left": "A chave permanente",
                  "right": "mantém o vínculo histórico"
                },
                {
                  "id": "pair:rtg-2026:m38:aula-02:i5:4",
                  "left": "O destino confirmado",
                  "right": "orienta a próxima visita"
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m38:aula-02:fecho",
          "role": "closing",
          "payload": {
            "title": "Transferência interna",
            "body": "Confira se a equipe da próxima visita encontra a sala nova e se a anterior continua no registro do traslado.",
            "tone": "positive"
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:m38:aula-03",
      "competencyIds": [
        "competency:rtg-2026:m38:aula-03"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m38-v1",
        "sourceIds": [
          "source:rtg-2026:m38:equipment",
          "source:rtg-2026:m38:inventory",
          "source:rtg-2026:m38:quality"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m38:aula-03:abertura",
          "role": "hook",
          "payload": {
            "title": "Programado ou corretivo?",
            "body": "Hoje você vai conseguir classificar intervenções pelo motivo que as iniciou.",
            "dialogue": {
              "setting": "Agenda técnica",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "O reparo foi marcado para amanhã."
                },
                {
                  "speaker": "lia",
                  "text": "Por que ele foi solicitado?"
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m38:aula-03:conceito",
          "role": "concept",
          "payload": {
            "title": "Programado ou corretivo?",
            "body": "Uma intervenção corretiva pode ter hora marcada. O motivo é uma falha já observada, mesmo com atendimento posterior. Procure o gatilho no chamado e diferencie a resposta à falha da rotina destinada a preveni-la.",
            "keyPoints": [
              "A perda de função motivou o serviço.",
              "Prevenir significa agir antes da falha que se quer evitar."
            ],
            "visual": "ciclo-de-testes"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m38:aula-03:i1",
            "competencyIds": [
              "competency:rtg-2026:m38:aula-03"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: O painel falhou ontem. Como classificar o reparo marcado para amanhã?"
            },
            "help": "Volte ao motivo da solicitação.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "A perda de função motivou o serviço.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "O painel falhou ontem. Como classificar o reparo marcado para amanhã?",
              "options": [
                {
                  "id": "option:rtg-2026:m38:aula-03:i1:a",
                  "label": "A reserva de horário",
                  "explanation": "Agendar informa quando haverá visita."
                },
                {
                  "id": "option:rtg-2026:m38:aula-03:i1:b",
                  "label": "O teste após o serviço",
                  "explanation": "Testar avalia o desempenho após intervenção."
                },
                {
                  "id": "option:rtg-2026:m38:aula-03:i1:c",
                  "label": "A manutenção corretiva",
                  "explanation": "A perda de função motivou o serviço."
                },
                {
                  "id": "option:rtg-2026:m38:aula-03:i1:d",
                  "label": "A manutenção preventiva",
                  "explanation": "O plano antecipa problemas futuros."
                }
              ],
              "correctOptionId": "option:rtg-2026:m38:aula-03:i1:c"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m38:aula-03:i2",
            "competencyIds": [
              "competency:rtg-2026:m38:aula-03"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Duda classificou tudo pela agenda. Que pergunta falta?"
            },
            "help": "Uma data cabe nos dois serviços.",
            "type": "conversation",
            "feedback": {
              "correct": "O motivo separa prevenção de correção.",
              "incorrect": "Agendar um reparo não muda sua finalidade."
            },
            "payload": {
              "prompt": "Duda classificou tudo pela agenda. Que pergunta falta?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m38:aula-03:i2:1",
                  "line": "Olho a hora?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m38:aula-03:i2:1a",
                      "label": "Use só o horário.",
                      "reply": "Caiu na sexta."
                    },
                    {
                      "id": "option:rtg-2026:m38:aula-03:i2:1b",
                      "label": "Veja a causa.",
                      "reply": "Houve uma parada."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m38:aula-03:i2:1b"
                },
                {
                  "id": "turn:rtg-2026:m38:aula-03:i2:2",
                  "line": "E a rotina sem falha?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m38:aula-03:i2:2a",
                      "label": "É preventiva.",
                      "reply": "Está no plano."
                    },
                    {
                      "id": "option:rtg-2026:m38:aula-03:i2:2b",
                      "label": "É outro reparo de falha.",
                      "reply": "Não achei defeito."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m38:aula-03:i2:2a"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m38:aula-03:i3",
            "competencyIds": [
              "competency:rtg-2026:m38:aula-03"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Marque todas as corretas: Quais ordens nasceram de falha já observada?"
            },
            "help": "Leia o que motivou a abertura.",
            "type": "multi-select",
            "feedback": {
              "correct": "A correção começa com uma função comprometida.",
              "incorrect": "O intervalo previsto aponta para prevenção."
            },
            "payload": {
              "prompt": "Quais ordens nasceram de falha já observada?",
              "options": [
                {
                  "id": "option:rtg-2026:m38:aula-03:i3:a",
                  "label": "Prevenção prevista no plano",
                  "explanation": "O plano antecipa uma falha possível."
                },
                {
                  "id": "option:rtg-2026:m38:aula-03:i3:b",
                  "label": "Reparo após apagão da tela",
                  "explanation": "A perda de imagem já ocorreu."
                },
                {
                  "id": "option:rtg-2026:m38:aula-03:i3:c",
                  "label": "Rotina anual sem queixa",
                  "explanation": "A visita decorre do calendário."
                },
                {
                  "id": "option:rtg-2026:m38:aula-03:i3:d",
                  "label": "Reparo após travamento",
                  "explanation": "O travamento já afetou a função."
                }
              ],
              "correctOptionIds": [
                "option:rtg-2026:m38:aula-03:i3:b",
                "option:rtg-2026:m38:aula-03:i3:d"
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m38:aula-03:i4",
            "competencyIds": [
              "competency:rtg-2026:m38:aula-03"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: Que papel cumpre cada etapa da agenda técnica?"
            },
            "help": "Distinga marcar de verificar.",
            "type": "matching",
            "feedback": {
              "correct": "O teste vem depois do serviço avaliado.",
              "incorrect": "A reserva distribui tempo entre visitas."
            },
            "payload": {
              "prompt": "Que papel cumpre cada etapa da agenda técnica?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m38:aula-03:i4:1",
                  "left": "A manutenção preventiva",
                  "right": "busca evitar falhas"
                },
                {
                  "id": "pair:rtg-2026:m38:aula-03:i4:2",
                  "left": "O teste após o serviço",
                  "right": "verifica o resultado"
                },
                {
                  "id": "pair:rtg-2026:m38:aula-03:i4:3",
                  "left": "A manutenção corretiva",
                  "right": "responde à falha"
                },
                {
                  "id": "pair:rtg-2026:m38:aula-03:i4:4",
                  "left": "A reserva de horário",
                  "right": "organiza a agenda"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m38:aula-03:i5",
            "competencyIds": [
              "competency:rtg-2026:m38:aula-03"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Completar a frase: Como completar a justificativa da visita periódica sem falha?"
            },
            "help": "Procure a finalidade preventiva.",
            "type": "cloze",
            "feedback": {
              "correct": "A rotina procura reduzir problemas futuros.",
              "incorrect": "Restaurar função exige perda anterior."
            },
            "payload": {
              "prompt": "Como completar a justificativa da visita periódica sem falha?",
              "segments": [
                "A visita de rotina busca ",
                "."
              ],
              "tokens": [
                {
                  "id": "token:rtg-2026:m38:aula-03:i5:3",
                  "label": "corrigir pane observada"
                },
                {
                  "id": "token:rtg-2026:m38:aula-03:i5:1",
                  "label": "evitar falhas"
                },
                {
                  "id": "token:rtg-2026:m38:aula-03:i5:2",
                  "label": "restaurar função perdida"
                }
              ],
              "blanks": [
                {
                  "id": "blank:rtg-2026:m38:aula-03:i5:1",
                  "correctTokenId": "token:rtg-2026:m38:aula-03:i5:1"
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m38:aula-03:fecho",
          "role": "closing",
          "payload": {
            "title": "Agenda técnica",
            "body": "Se aparecer uma falha em uma visita preventiva, registre separadamente o que motivou o reparo.",
            "tone": "positive"
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:m38:aula-04",
      "competencyIds": [
        "competency:rtg-2026:m38:aula-04"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m38-v1",
        "sourceIds": [
          "source:rtg-2026:m38:equipment",
          "source:rtg-2026:m38:inventory",
          "source:rtg-2026:m38:quality"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m38:aula-04:abertura",
          "role": "hook",
          "payload": {
            "title": "Abrir um chamado",
            "body": "Hoje você vai conseguir registrar identificação, sintoma e circunstâncias da falha.",
            "dialogue": {
              "setting": "Mesa de suporte",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "A tela apagou ao iniciar."
                },
                {
                  "speaker": "lia",
                  "text": "Vamos escrever só o que vimos."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m38:aula-04:conceito",
          "role": "concept",
          "payload": {
            "title": "Abrir um chamado",
            "body": "Um chamado útil identifica o aparelho e descreve o sintoma, quando apareceu e em que etapa ocorreu. Deixe o diagnóstico técnico para a equipe responsável e evite reproduzir uma falha para enriquecer a nota.",
            "keyPoints": [
              "O suporte precisa localizar o item exato.",
              "A tela escura é o que a equipe viu diretamente."
            ],
            "visual": "monitor-e-padrao-de-teste"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m38:aula-04:i1",
            "competencyIds": [
              "competency:rtg-2026:m38:aula-04"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Que dado ajuda o suporte a distinguir o monitor de outros iguais?"
            },
            "help": "Localize a etiqueta patrimonial.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "O suporte precisa localizar o item exato.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Que dado ajuda o suporte a distinguir o monitor de outros iguais?",
              "options": [
                {
                  "id": "option:rtg-2026:m38:aula-04:i1:a",
                  "label": "O sintoma observado",
                  "explanation": "Uma tela escura é uma observação direta."
                },
                {
                  "id": "option:rtg-2026:m38:aula-04:i1:b",
                  "label": "A etapa de uso",
                  "explanation": "O momento operacional ajuda a investigação."
                },
                {
                  "id": "option:rtg-2026:m38:aula-04:i1:c",
                  "label": "A hipótese técnica",
                  "explanation": "Uma causa provável ainda requer avaliação."
                },
                {
                  "id": "option:rtg-2026:m38:aula-04:i1:d",
                  "label": "O código do ativo",
                  "explanation": "O suporte precisa localizar o item exato."
                }
              ],
              "correctOptionId": "option:rtg-2026:m38:aula-04:i1:d"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m38:aula-04:i2",
            "competencyIds": [
              "competency:rtg-2026:m38:aula-04"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Duda quer confirmar a pane repetindo a partida. Como relatar?"
            },
            "help": "Use a observação disponível.",
            "type": "conversation",
            "feedback": {
              "correct": "O relato pode partir do primeiro episódio.",
              "incorrect": "Provocar nova falha acrescenta risco desnecessário."
            },
            "payload": {
              "prompt": "Duda quer confirmar a pane repetindo a partida. Como relatar?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m38:aula-04:i2:1",
                  "line": "Tento de novo?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m38:aula-04:i2:1a",
                      "label": "Relate já.",
                      "reply": "Tenho o horário."
                    },
                    {
                      "id": "option:rtg-2026:m38:aula-04:i2:1b",
                      "label": "Repita para filmar.",
                      "reply": "Teria de reiniciar."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m38:aula-04:i2:1a"
                },
                {
                  "id": "turn:rtg-2026:m38:aula-04:i2:2",
                  "line": "Cito a peça queimada?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m38:aula-04:i2:2a",
                      "label": "Confirme a peça queimada.",
                      "reply": "Nem vi a peça."
                    },
                    {
                      "id": "option:rtg-2026:m38:aula-04:i2:2b",
                      "label": "Descreva a tela.",
                      "reply": "Ficou escura."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m38:aula-04:i2:2b"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m38:aula-04:i3",
            "competencyIds": [
              "competency:rtg-2026:m38:aula-04"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: Como distribuir as notas da falha pelos campos do chamado?"
            },
            "help": "A fase de uso descreve a tarefa.",
            "type": "matching",
            "feedback": {
              "correct": "A ficha distingue sintoma e explicação possível.",
              "incorrect": "Uma hipótese exige evidência além da aparência."
            },
            "payload": {
              "prompt": "Como distribuir as notas da falha pelos campos do chamado?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m38:aula-04:i3:1",
                  "left": "A hipótese técnica",
                  "right": "propõe uma explicação"
                },
                {
                  "id": "pair:rtg-2026:m38:aula-04:i3:2",
                  "left": "A etapa de uso",
                  "right": "contextualiza a ocorrência"
                },
                {
                  "id": "pair:rtg-2026:m38:aula-04:i3:3",
                  "left": "O sintoma observado",
                  "right": "descreve a manifestação"
                },
                {
                  "id": "pair:rtg-2026:m38:aula-04:i3:4",
                  "left": "O código do ativo",
                  "right": "identifica a unidade"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m38:aula-04:i4",
            "competencyIds": [
              "competency:rtg-2026:m38:aula-04"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Completar a frase: Que expressão completa a nota sem supor a causa?"
            },
            "help": "Descreva o que os olhos captaram.",
            "type": "cloze",
            "feedback": {
              "correct": "A perda de imagem foi observada.",
              "incorrect": "Uma falha interna ainda precisa de exame técnico."
            },
            "payload": {
              "prompt": "Que expressão completa a nota sem supor a causa?",
              "segments": [
                "Ao iniciar, observei ",
                "."
              ],
              "tokens": [
                {
                  "id": "token:rtg-2026:m38:aula-04:i4:2",
                  "label": "placa interna queimada"
                },
                {
                  "id": "token:rtg-2026:m38:aula-04:i4:1",
                  "label": "tela escura"
                },
                {
                  "id": "token:rtg-2026:m38:aula-04:i4:3",
                  "label": "circuito rompido"
                }
              ],
              "blanks": [
                {
                  "id": "blank:rtg-2026:m38:aula-04:i4:1",
                  "correctTokenId": "token:rtg-2026:m38:aula-04:i4:1"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m38:aula-04:i5",
            "competencyIds": [
              "competency:rtg-2026:m38:aula-04"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Rodada rápida: Quais decisões tornam o chamado da tela útil ao suporte?"
            },
            "help": "Diferencie evidência e suposição técnica.",
            "type": "blitz",
            "feedback": {
              "correct": "O chamado permite localizar e contextualizar a falha.",
              "incorrect": "A equipe técnica precisa de fatos verificáveis."
            },
            "payload": {
              "prompt": "Quais decisões tornam o chamado da tela útil ao suporte?",
              "statements": [
                {
                  "id": "statement:rtg-2026:m38:aula-04:i5:1",
                  "text": "Basta dizer que quebrou.",
                  "isTrue": false,
                  "explanation": "Falta descrever o sintoma."
                },
                {
                  "id": "statement:rtg-2026:m38:aula-04:i5:2",
                  "text": "Vale citar a hora.",
                  "isTrue": true,
                  "explanation": "Horários ajudam a cruzar registros."
                },
                {
                  "id": "statement:rtg-2026:m38:aula-04:i5:3",
                  "text": "A etapa dá contexto.",
                  "isTrue": true,
                  "explanation": "A partida situa a ocorrência."
                },
                {
                  "id": "statement:rtg-2026:m38:aula-04:i5:4",
                  "text": "Convém inventar a causa.",
                  "isTrue": false,
                  "explanation": "Um palpite pode desviar a análise."
                },
                {
                  "id": "statement:rtg-2026:m38:aula-04:i5:5",
                  "text": "A etiqueta ajuda na busca.",
                  "isTrue": true,
                  "explanation": "Ela distingue unidades semelhantes."
                },
                {
                  "id": "statement:rtg-2026:m38:aula-04:i5:6",
                  "text": "É preciso abrir o painel.",
                  "isTrue": false,
                  "explanation": "A inspeção interna cabe aos responsáveis."
                }
              ],
              "passCount": 5
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m38:aula-04:fecho",
          "role": "closing",
          "payload": {
            "title": "Mesa de suporte",
            "body": "Uma boa nota permite localizar o aparelho e entender a ocorrência sem precisar provocar a falha de novo.",
            "tone": "positive"
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:m38:aula-05",
      "competencyIds": [
        "competency:rtg-2026:m38:aula-05"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m38-v1",
        "sourceIds": [
          "source:rtg-2026:m38:equipment",
          "source:rtg-2026:m38:inventory",
          "source:rtg-2026:m38:quality"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m38:aula-05:abertura",
          "role": "hook",
          "payload": {
            "title": "Intervenção registrada",
            "body": "Hoje você vai conseguir localizar evidências de verificação e liberação.",
            "dialogue": {
              "setting": "Pasta de serviço",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "A ordem diz que o reparo terminou."
                },
                {
                  "speaker": "lia",
                  "text": "Onde está a decisão de retorno?"
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m38:aula-05:conceito",
          "role": "concept",
          "payload": {
            "title": "Intervenção registrada",
            "body": "O registro da intervenção descreve o serviço realizado. Procure os testes aplicáveis, seus resultados e a decisão da equipe responsável. Se a documentação de retorno estiver incompleta, mantenha a restrição e solicite confirmação.",
            "keyPoints": [
              "A decisão registrada muda o estado de uso.",
              "O resultado registra a medida obtida e sua avaliação."
            ],
            "visual": "ciclo-de-testes"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m38:aula-05:i1",
            "competencyIds": [
              "competency:rtg-2026:m38:aula-05"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Qual registro formal confirma que o aparelho pode voltar ao uso?"
            },
            "help": "Procure a autorização dos responsáveis.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "A decisão registrada muda o estado de uso.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Qual registro formal confirma que o aparelho pode voltar ao uso?",
              "options": [
                {
                  "id": "option:rtg-2026:m38:aula-05:i1:a",
                  "label": "A liberação",
                  "explanation": "A decisão registrada muda o estado de uso."
                },
                {
                  "id": "option:rtg-2026:m38:aula-05:i1:b",
                  "label": "O resultado do teste",
                  "explanation": "Medidas permitem avaliar o comportamento."
                },
                {
                  "id": "option:rtg-2026:m38:aula-05:i1:c",
                  "label": "A nota de serviço",
                  "explanation": "A descrição informa o trabalho feito."
                },
                {
                  "id": "option:rtg-2026:m38:aula-05:i1:d",
                  "label": "A pendência",
                  "explanation": "Um campo em branco pede esclarecimento."
                }
              ],
              "correctOptionId": "option:rtg-2026:m38:aula-05:i1:a"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m38:aula-05:i2",
            "competencyIds": [
              "competency:rtg-2026:m38:aula-05"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Marque todas as corretas: Além do reparo, que evidências de verificação e retorno buscar na pasta?"
            },
            "help": "Procure uma medida avaliada e uma decisão.",
            "type": "multi-select",
            "feedback": {
              "correct": "O conjunto documenta desempenho e autorização.",
              "incorrect": "Uma agenda livre não substitui avaliação."
            },
            "payload": {
              "prompt": "Além do reparo, que evidências de verificação e retorno buscar na pasta?",
              "options": [
                {
                  "id": "option:rtg-2026:m38:aula-05:i2:a",
                  "label": "Resultado avaliado",
                  "explanation": "Mostra o desempenho conferido."
                },
                {
                  "id": "option:rtg-2026:m38:aula-05:i2:b",
                  "label": "Horário livre na agenda",
                  "explanation": "Disponibilidade de horário é logística."
                },
                {
                  "id": "option:rtg-2026:m38:aula-05:i2:c",
                  "label": "Liberação registrada",
                  "explanation": "Identifica a decisão sobre uso."
                },
                {
                  "id": "option:rtg-2026:m38:aula-05:i2:d",
                  "label": "Reserva para o próximo turno",
                  "explanation": "Reservar expressa uma intenção."
                }
              ],
              "correctOptionIds": [
                "option:rtg-2026:m38:aula-05:i2:a",
                "option:rtg-2026:m38:aula-05:i2:c"
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m38:aula-05:i3",
            "competencyIds": [
              "competency:rtg-2026:m38:aula-05"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Ordenação: Como ordenar a documentação desde o reparo até o retorno autorizado?"
            },
            "help": "A decisão considera os testes posteriores.",
            "type": "ordering",
            "feedback": {
              "correct": "A atualização segue a autorização formal.",
              "incorrect": "Avaliar o reparo exige concluir o serviço primeiro."
            },
            "payload": {
              "prompt": "Como ordenar a documentação desde o reparo até o retorno autorizado?",
              "items": [
                {
                  "id": "item:rtg-2026:m38:aula-05:i3:4",
                  "label": "Atualizar disponibilidade"
                },
                {
                  "id": "item:rtg-2026:m38:aula-05:i3:3",
                  "label": "Registrar decisão favorável após análise"
                },
                {
                  "id": "item:rtg-2026:m38:aula-05:i3:2",
                  "label": "Documentar testes posteriores"
                },
                {
                  "id": "item:rtg-2026:m38:aula-05:i3:1",
                  "label": "Registrar reparo concluído"
                }
              ],
              "correctOrder": [
                "item:rtg-2026:m38:aula-05:i3:1",
                "item:rtg-2026:m38:aula-05:i3:2",
                "item:rtg-2026:m38:aula-05:i3:3",
                "item:rtg-2026:m38:aula-05:i3:4"
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m38:aula-05:i4",
            "competencyIds": [
              "competency:rtg-2026:m38:aula-05"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Duda tem um teste favorável e a decisão em branco. Como agir?"
            },
            "help": "Localize quem autoriza o uso.",
            "type": "conversation",
            "feedback": {
              "correct": "O resultado apoia a decisão de retorno.",
              "incorrect": "Um teste isolado deixa a autorização em aberto."
            },
            "payload": {
              "prompt": "Duda tem um teste favorável e a decisão em branco. Como agir?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m38:aula-05:i4:1",
                  "line": "Libero a sala?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m38:aula-05:i4:1a",
                      "label": "Libere pelo resultado isolado.",
                      "reply": "A decisão ficou vazia."
                    },
                    {
                      "id": "option:rtg-2026:m38:aula-05:i4:1b",
                      "label": "Mantenha a restrição.",
                      "reply": "Bloqueei a agenda."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m38:aula-05:i4:1b"
                },
                {
                  "id": "turn:rtg-2026:m38:aula-05:i4:2",
                  "line": "Quem consulto?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m38:aula-05:i4:2a",
                      "label": "O responsável.",
                      "reply": "Pedi o registro."
                    },
                    {
                      "id": "option:rtg-2026:m38:aula-05:i4:2b",
                      "label": "O próximo da fila.",
                      "reply": "Ele só aguarda."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m38:aula-05:i4:2a"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m38:aula-05:i5",
            "competencyIds": [
              "competency:rtg-2026:m38:aula-05"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: Que papel cabe a cada documento na pasta do reparo?"
            },
            "help": "Identifique o que falta para mudar o estado.",
            "type": "matching",
            "feedback": {
              "correct": "Você ligou documentos às decisões correspondentes.",
              "incorrect": "Uma nota sobre peças descreve trabalho, sem liberar o uso."
            },
            "payload": {
              "prompt": "Que papel cabe a cada documento na pasta do reparo?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m38:aula-05:i5:1",
                  "left": "A nota de serviço",
                  "right": "descreve a intervenção"
                },
                {
                  "id": "pair:rtg-2026:m38:aula-05:i5:2",
                  "left": "O resultado do teste",
                  "right": "documenta o desempenho"
                },
                {
                  "id": "pair:rtg-2026:m38:aula-05:i5:3",
                  "left": "A liberação",
                  "right": "autoriza o retorno"
                },
                {
                  "id": "pair:rtg-2026:m38:aula-05:i5:4",
                  "left": "A pendência",
                  "right": "sinaliza falta de evidência"
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m38:aula-05:fecho",
          "role": "closing",
          "payload": {
            "title": "Pasta de serviço",
            "body": "Confira quem decidiu o retorno e em quais resultados se apoiou antes de atualizar a disponibilidade.",
            "tone": "positive"
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:m38:aula-06",
      "competencyIds": [
        "competency:rtg-2026:m38:aula-06"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m38-v1",
        "sourceIds": [
          "source:rtg-2026:m38:equipment",
          "source:rtg-2026:m38:inventory",
          "source:rtg-2026:m38:quality"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m38:aula-06:abertura",
          "role": "hook",
          "payload": {
            "title": "Tempo indisponível",
            "body": "Hoje você vai conseguir somar períodos de parada sem duplicar trechos comuns.",
            "dialogue": {
              "setting": "Quadro de paradas",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "Dois chamados para o mesmo aparelho!"
                },
                {
                  "speaker": "lia",
                  "text": "Vamos alinhar os horários."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m38:aula-06:conceito",
          "role": "concept",
          "payload": {
            "title": "Tempo indisponível",
            "body": "Marque os intervalos de indisponibilidade do mesmo ativo em um eixo comum. Una as faixas sobrepostas e some as durações resultantes. Se o aparelho voltou ao uso entre duas paradas, deixe esse intervalo livre fora da soma.",
            "keyPoints": [
              "O tempo comum entra uma vez na soma.",
              "O aparelho voltou a funcionar entre as duas paradas."
            ],
            "visual": "ciclo-de-testes"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m38:aula-06:i1",
            "competencyIds": [
              "competency:rtg-2026:m38:aula-06"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Que trecho dos chamados simultâneos pode ser contado em dobro?"
            },
            "help": "Busque minutos presentes nas duas barras.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "O tempo comum entra uma vez na soma.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Que trecho dos chamados simultâneos pode ser contado em dobro?",
              "options": [
                {
                  "id": "option:rtg-2026:m38:aula-06:i1:a",
                  "label": "A soma bruta",
                  "explanation": "Somar durações inteiras repete o trecho comum."
                },
                {
                  "id": "option:rtg-2026:m38:aula-06:i1:b",
                  "label": "A sobreposição",
                  "explanation": "O tempo comum entra uma vez na soma."
                },
                {
                  "id": "option:rtg-2026:m38:aula-06:i1:c",
                  "label": "O período em uso",
                  "explanation": "Um retorno ao uso abre uma lacuna."
                },
                {
                  "id": "option:rtg-2026:m38:aula-06:i1:d",
                  "label": "A união das faixas",
                  "explanation": "Unir preserva cada trecho indisponível."
                }
              ],
              "correctOptionId": "option:rtg-2026:m38:aula-06:i1:b"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m38:aula-06:i2",
            "competencyIds": [
              "competency:rtg-2026:m38:aula-06"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Animação explicativa: O que acontece ao baixar as barras sobre a régua?"
            },
            "help": "Observe a região compartilhada.",
            "type": "explainer",
            "feedback": {
              "correct": "A segunda cabe inteira na primeira.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "O que acontece ao baixar as barras sobre a régua?",
              "videoId": "tempo-em-comum",
              "question": "Outra parada vai de 0 a 5 min e a segunda de 2 a 4 min no mesmo aparelho. Quanto tempo ficou parado?",
              "options": [
                {
                  "id": "option:rtg-2026:m38:aula-06:i2:a",
                  "label": "2 min",
                  "explanation": "Só mede a parada mais curta."
                },
                {
                  "id": "option:rtg-2026:m38:aula-06:i2:b",
                  "label": "5 min",
                  "explanation": "A segunda cabe inteira na primeira."
                },
                {
                  "id": "option:rtg-2026:m38:aula-06:i2:c",
                  "label": "7 min",
                  "explanation": "A soma repete os dois minutos internos."
                },
                {
                  "id": "option:rtg-2026:m38:aula-06:i2:d",
                  "label": "3 min",
                  "explanation": "Subtrair a segunda abre uma falsa lacuna."
                }
              ],
              "correctOptionId": "option:rtg-2026:m38:aula-06:i2:b",
              "steps": [
                {
                  "id": "frame:rtg-2026:m38:aula-06:i2:1",
                  "caption": "Uma barra azul marca a primeira parada.",
                  "description": "Sobre uma régua de 0 a 6 min, uma barra azul cobre de 0 a 4 min. O último trecho, de 3 a 4, é mais baixo."
                },
                {
                  "id": "frame:rtg-2026:m38:aula-06:i2:2",
                  "caption": "A barra âmbar começa antes do fim da azul.",
                  "description": "Numa faixa mais alta, uma barra âmbar vai de 3 a 6 min. A azul segue de 0 a 4 min. Uma coluna clara liga as duas entre 3 e 4 min."
                },
                {
                  "id": "frame:rtg-2026:m38:aula-06:i2:3",
                  "caption": "O trecho comum ocupa uma única posição na régua.",
                  "description": "As barras estão apoiadas na régua, sem intervalo, de 0 a 6 min: azul até 3, âmbar a partir de 4. Entre 3 e 4 min, uma metade clara de cada barra se empilha."
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m38:aula-06:i3",
            "competencyIds": [
              "competency:rtg-2026:m38:aula-06"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Ordenação: Como calcular a parada de um aparelho em uma lista com vários ativos?"
            },
            "help": "Filtre antes de desenhar as barras.",
            "type": "ordering",
            "feedback": {
              "correct": "A soma usa faixas já reunidas por aparelho.",
              "incorrect": "Misturar aparelhos confunde simultaneidade com duplicação."
            },
            "payload": {
              "prompt": "Como calcular a parada de um aparelho em uma lista com vários ativos?",
              "items": [
                {
                  "id": "item:rtg-2026:m38:aula-06:i3:2",
                  "label": "Traçar seus intervalos"
                },
                {
                  "id": "item:rtg-2026:m38:aula-06:i3:3",
                  "label": "Unir sobreposições traçadas"
                },
                {
                  "id": "item:rtg-2026:m38:aula-06:i3:1",
                  "label": "Selecionar um ativo"
                },
                {
                  "id": "item:rtg-2026:m38:aula-06:i3:4",
                  "label": "Somar faixas resultantes"
                }
              ],
              "correctOrder": [
                "item:rtg-2026:m38:aula-06:i3:1",
                "item:rtg-2026:m38:aula-06:i3:2",
                "item:rtg-2026:m38:aula-06:i3:3",
                "item:rtg-2026:m38:aula-06:i3:4"
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m38:aula-06:i4",
            "competencyIds": [
              "competency:rtg-2026:m38:aula-06"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Duda encontrou uma pausa de 2 min dentro de outra de 8 min. Como contar?"
            },
            "help": "Confira se algum extremo ultrapassa a barra maior.",
            "type": "conversation",
            "feedback": {
              "correct": "Os dois minutos já estão nos oito.",
              "incorrect": "Somar dez minutos repetiria a pausa interna."
            },
            "payload": {
              "prompt": "Duda encontrou uma pausa de 2 min dentro de outra de 8 min. Como contar?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m38:aula-06:i4:1",
                  "line": "Somamos as duas?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m38:aula-06:i4:1a",
                      "label": "Ficam 8 min.",
                      "reply": "A menor está dentro."
                    },
                    {
                      "id": "option:rtg-2026:m38:aula-06:i4:1b",
                      "label": "Vamos somar 10 min.",
                      "reply": "A faixa ficou longa."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m38:aula-06:i4:1a"
                },
                {
                  "id": "turn:rtg-2026:m38:aula-06:i4:2",
                  "line": "Apago o chamado menor?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m38:aula-06:i4:2a",
                      "label": "Exclua o registro menor.",
                      "reply": "Perdi o detalhe."
                    },
                    {
                      "id": "option:rtg-2026:m38:aula-06:i4:2b",
                      "label": "Guarde os dois.",
                      "reply": "A soma ficou separada."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m38:aula-06:i4:2b"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m38:aula-06:i5",
            "competencyIds": [
              "competency:rtg-2026:m38:aula-06"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: O que cada elemento explica no quadro de paradas?"
            },
            "help": "Separe o tempo livre do tempo comum.",
            "type": "matching",
            "feedback": {
              "correct": "A união conserva os minutos de parada.",
              "incorrect": "O intervalo disponível fica entre barras separadas."
            },
            "payload": {
              "prompt": "O que cada elemento explica no quadro de paradas?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m38:aula-06:i5:1",
                  "left": "A união das faixas",
                  "right": "reúne o tempo coberto"
                },
                {
                  "id": "pair:rtg-2026:m38:aula-06:i5:2",
                  "left": "A sobreposição",
                  "right": "pertence a duas faixas"
                },
                {
                  "id": "pair:rtg-2026:m38:aula-06:i5:3",
                  "left": "A soma bruta",
                  "right": "pode duplicar minutos"
                },
                {
                  "id": "pair:rtg-2026:m38:aula-06:i5:4",
                  "left": "O período em uso",
                  "right": "separa paradas distintas"
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m38:aula-06:fecho",
          "role": "closing",
          "payload": {
            "title": "Quadro de paradas",
            "body": "Guarde os chamados individuais e calcule o tempo parado em uma linha separada por equipamento.",
            "tone": "positive"
          }
        }
      ]
    }
  ],
  "checkpoint": {
    "id": "checkpoint:rtg-2026:m38",
    "targetScoreBasisPoints": 8000,
    "items": [
      {
        "id": "checkpoint-item:rtg-2026:m38:aula-01:c1",
        "competencyIds": [
          "competency:rtg-2026:m38:aula-01"
        ],
        "prompt": "Qual campo pode coincidir nos dois equipamentos de uma mesma linha?",
        "options": [
          {
            "id": "option:rtg-2026:m38:aula-01:c1:a",
            "label": "A localização"
          },
          {
            "id": "option:rtg-2026:m38:aula-01:c1:b",
            "label": "O histórico técnico"
          },
          {
            "id": "option:rtg-2026:m38:aula-01:c1:c",
            "label": "A chave do ativo"
          },
          {
            "id": "option:rtg-2026:m38:aula-01:c1:d",
            "label": "O modelo"
          }
        ],
        "correctOptionId": "option:rtg-2026:m38:aula-01:c1:d",
        "feedback": {
          "correct": "Dois exemplares da mesma linha podem ter modelo idêntico.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m38:equipment",
          "source:rtg-2026:m38:inventory",
          "source:rtg-2026:m38:quality"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m38:aula-01:c2",
        "competencyIds": [
          "competency:rtg-2026:m38:aula-01"
        ],
        "prompt": "Que pista orienta a busca física pelo aparelho?",
        "options": [
          {
            "id": "option:rtg-2026:m38:aula-01:c2:a",
            "label": "Cada aparelho tem um código próprio."
          },
          {
            "id": "option:rtg-2026:m38:aula-01:c2:b",
            "label": "As duas placas trazem o mesmo modelo."
          },
          {
            "id": "option:rtg-2026:m38:aula-01:c2:c",
            "label": "A ficha aponta a sala lateral."
          },
          {
            "id": "option:rtg-2026:m38:aula-01:c2:d",
            "label": "Constam duas inspeções anteriores."
          }
        ],
        "correctOptionId": "option:rtg-2026:m38:aula-01:c2:c",
        "feedback": {
          "correct": "A localização indica onde procurar.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m38:equipment",
          "source:rtg-2026:m38:inventory",
          "source:rtg-2026:m38:quality"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m38:aula-02:c1",
        "competencyIds": [
          "competency:rtg-2026:m38:aula-02"
        ],
        "prompt": "Que dado de localização usar para planejar a visita após a chegada?",
        "options": [
          {
            "id": "option:rtg-2026:m38:aula-02:c1:a",
            "label": "O destino confirmado"
          },
          {
            "id": "option:rtg-2026:m38:aula-02:c1:b",
            "label": "A data da mudança"
          },
          {
            "id": "option:rtg-2026:m38:aula-02:c1:c",
            "label": "A chave permanente"
          },
          {
            "id": "option:rtg-2026:m38:aula-02:c1:d",
            "label": "A origem"
          }
        ],
        "correctOptionId": "option:rtg-2026:m38:aula-02:c1:a",
        "feedback": {
          "correct": "O recebimento confirma onde procurar o aparelho agora.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m38:equipment",
          "source:rtg-2026:m38:inventory",
          "source:rtg-2026:m38:quality"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m38:aula-02:c2",
        "competencyIds": [
          "competency:rtg-2026:m38:aula-02"
        ],
        "prompt": "Qual frase permite ordenar a mudança em relação à inspeção de quarta?",
        "options": [
          {
            "id": "option:rtg-2026:m38:aula-02:c2:a",
            "label": "As duas salas citam a mesma etiqueta."
          },
          {
            "id": "option:rtg-2026:m38:aula-02:c2:b",
            "label": "O aparelho saiu da sala central."
          },
          {
            "id": "option:rtg-2026:m38:aula-02:c2:c",
            "label": "O setor lateral confirmou o recebimento."
          },
          {
            "id": "option:rtg-2026:m38:aula-02:c2:d",
            "label": "A transferência ocorreu na terça."
          }
        ],
        "correctOptionId": "option:rtg-2026:m38:aula-02:c2:d",
        "feedback": {
          "correct": "A data da mudança situa a transferência.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m38:equipment",
          "source:rtg-2026:m38:inventory",
          "source:rtg-2026:m38:quality"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m38:aula-03:c1",
        "competencyIds": [
          "competency:rtg-2026:m38:aula-03"
        ],
        "prompt": "Qual serviço busca reduzir falhas antes que apareçam?",
        "options": [
          {
            "id": "option:rtg-2026:m38:aula-03:c1:a",
            "label": "A manutenção corretiva"
          },
          {
            "id": "option:rtg-2026:m38:aula-03:c1:b",
            "label": "A manutenção preventiva"
          },
          {
            "id": "option:rtg-2026:m38:aula-03:c1:c",
            "label": "A reserva de horário"
          },
          {
            "id": "option:rtg-2026:m38:aula-03:c1:d",
            "label": "O teste após o serviço"
          }
        ],
        "correctOptionId": "option:rtg-2026:m38:aula-03:c1:b",
        "feedback": {
          "correct": "Prevenir significa agir antes da falha que se quer evitar.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m38:equipment",
          "source:rtg-2026:m38:inventory",
          "source:rtg-2026:m38:quality"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m38:aula-03:c2",
        "competencyIds": [
          "competency:rtg-2026:m38:aula-03"
        ],
        "prompt": "Qual nota apenas reserva tempo para a equipe?",
        "options": [
          {
            "id": "option:rtg-2026:m38:aula-03:c2:a",
            "label": "A equipe reservou a manhã de sexta."
          },
          {
            "id": "option:rtg-2026:m38:aula-03:c2:b",
            "label": "A equipe avaliou a função restaurada."
          },
          {
            "id": "option:rtg-2026:m38:aula-03:c2:c",
            "label": "O reparo decorre de uma falha no painel."
          },
          {
            "id": "option:rtg-2026:m38:aula-03:c2:d",
            "label": "A rotina segue o intervalo previsto."
          }
        ],
        "correctOptionId": "option:rtg-2026:m38:aula-03:c2:a",
        "feedback": {
          "correct": "A reserva de horário organiza a agenda.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m38:equipment",
          "source:rtg-2026:m38:inventory",
          "source:rtg-2026:m38:quality"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m38:aula-04:c1",
        "competencyIds": [
          "competency:rtg-2026:m38:aula-04"
        ],
        "prompt": "Que campo recebe a descrição da tela escura?",
        "options": [
          {
            "id": "option:rtg-2026:m38:aula-04:c1:a",
            "label": "A hipótese técnica"
          },
          {
            "id": "option:rtg-2026:m38:aula-04:c1:b",
            "label": "O código do ativo"
          },
          {
            "id": "option:rtg-2026:m38:aula-04:c1:c",
            "label": "O sintoma observado"
          },
          {
            "id": "option:rtg-2026:m38:aula-04:c1:d",
            "label": "A etapa de uso"
          }
        ],
        "correctOptionId": "option:rtg-2026:m38:aula-04:c1:c",
        "feedback": {
          "correct": "A tela escura é o que a equipe viu diretamente.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m38:equipment",
          "source:rtg-2026:m38:inventory",
          "source:rtg-2026:m38:quality"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m38:aula-04:c2",
        "competencyIds": [
          "competency:rtg-2026:m38:aula-04"
        ],
        "prompt": "Qual nota informa a fase de uso em que houve perda de imagem?",
        "options": [
          {
            "id": "option:rtg-2026:m38:aula-04:c2:a",
            "label": "A tela perdeu toda a imagem."
          },
          {
            "id": "option:rtg-2026:m38:aula-04:c2:b",
            "label": "A perda ocorreu durante a inicialização."
          },
          {
            "id": "option:rtg-2026:m38:aula-04:c2:c",
            "label": "Lia suspeita de defeito interno."
          },
          {
            "id": "option:rtg-2026:m38:aula-04:c2:d",
            "label": "A nota inclui a etiqueta de inventário."
          }
        ],
        "correctOptionId": "option:rtg-2026:m38:aula-04:c2:b",
        "feedback": {
          "correct": "A etapa de uso contextualiza a ocorrência.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m38:equipment",
          "source:rtg-2026:m38:inventory",
          "source:rtg-2026:m38:quality"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m38:aula-05:c1",
        "competencyIds": [
          "competency:rtg-2026:m38:aula-05"
        ],
        "prompt": "Que campo informa como o equipamento se comportou na verificação?",
        "options": [
          {
            "id": "option:rtg-2026:m38:aula-05:c1:a",
            "label": "A nota de serviço"
          },
          {
            "id": "option:rtg-2026:m38:aula-05:c1:b",
            "label": "A pendência"
          },
          {
            "id": "option:rtg-2026:m38:aula-05:c1:c",
            "label": "A liberação"
          },
          {
            "id": "option:rtg-2026:m38:aula-05:c1:d",
            "label": "O resultado do teste"
          }
        ],
        "correctOptionId": "option:rtg-2026:m38:aula-05:c1:d",
        "feedback": {
          "correct": "O resultado registra a medida obtida e sua avaliação.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m38:equipment",
          "source:rtg-2026:m38:inventory",
          "source:rtg-2026:m38:quality"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m38:aula-05:c2",
        "competencyIds": [
          "competency:rtg-2026:m38:aula-05"
        ],
        "prompt": "Qual entrada mostra apenas o trabalho executado?",
        "options": [
          {
            "id": "option:rtg-2026:m38:aula-05:c2:a",
            "label": "A equipe autorizou o retorno por escrito."
          },
          {
            "id": "option:rtg-2026:m38:aula-05:c2:b",
            "label": "A medida ficou dentro do limite."
          },
          {
            "id": "option:rtg-2026:m38:aula-05:c2:c",
            "label": "A ordem detalha a troca realizada."
          },
          {
            "id": "option:rtg-2026:m38:aula-05:c2:d",
            "label": "Falta a decisão da equipe responsável."
          }
        ],
        "correctOptionId": "option:rtg-2026:m38:aula-05:c2:c",
        "feedback": {
          "correct": "A nota de serviço descreve a intervenção.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m38:equipment",
          "source:rtg-2026:m38:inventory",
          "source:rtg-2026:m38:quality"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m38:aula-06:c1",
        "competencyIds": [
          "competency:rtg-2026:m38:aula-06"
        ],
        "prompt": "Que trecho entre duas paradas corresponde a uso normal?",
        "options": [
          {
            "id": "option:rtg-2026:m38:aula-06:c1:a",
            "label": "O período em uso"
          },
          {
            "id": "option:rtg-2026:m38:aula-06:c1:b",
            "label": "A união das faixas"
          },
          {
            "id": "option:rtg-2026:m38:aula-06:c1:c",
            "label": "A soma bruta"
          },
          {
            "id": "option:rtg-2026:m38:aula-06:c1:d",
            "label": "A sobreposição"
          }
        ],
        "correctOptionId": "option:rtg-2026:m38:aula-06:c1:a",
        "feedback": {
          "correct": "O aparelho voltou a funcionar entre as duas paradas.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m38:equipment",
          "source:rtg-2026:m38:inventory",
          "source:rtg-2026:m38:quality"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m38:aula-06:c2",
        "competencyIds": [
          "competency:rtg-2026:m38:aula-06"
        ],
        "prompt": "Qual mudança no quadro elimina a duplicação sem perder cobertura?",
        "options": [
          {
            "id": "option:rtg-2026:m38:aula-06:c2:a",
            "label": "O mesmo minuto entrou duas vezes."
          },
          {
            "id": "option:rtg-2026:m38:aula-06:c2:b",
            "label": "Dois chamados cobrem o mesmo minuto."
          },
          {
            "id": "option:rtg-2026:m38:aula-06:c2:c",
            "label": "O aparelho funcionou entre as paradas."
          },
          {
            "id": "option:rtg-2026:m38:aula-06:c2:d",
            "label": "Duas barras sobrepostas viraram uma."
          }
        ],
        "correctOptionId": "option:rtg-2026:m38:aula-06:c2:d",
        "feedback": {
          "correct": "A união das faixas reúne o tempo coberto.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m38:equipment",
          "source:rtg-2026:m38:inventory",
          "source:rtg-2026:m38:quality"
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
      "claimId": "interaction:rtg-2026:m38:aula-01:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-01:i1:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-01:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-01:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-01:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-01:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-01:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-01:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m38:aula-01:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-01:i2:1a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-01:i2:1b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m38:aula-01:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-01:i2:2a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-01:i2:2b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-01:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-01:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-01:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m38:aula-01:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m38:aula-01:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m38:aula-01:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m38:aula-01:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-01:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-01:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-01:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-01:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "blank:rtg-2026:m38:aula-01:i4:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "token:rtg-2026:m38:aula-01:i4:2",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "token:rtg-2026:m38:aula-01:i4:1",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "token:rtg-2026:m38:aula-01:i4:3",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-01:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-01:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-01:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "item:rtg-2026:m38:aula-01:i5:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "item:rtg-2026:m38:aula-01:i5:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "item:rtg-2026:m38:aula-01:i5:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "item:rtg-2026:m38:aula-01:i5:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-01:i5:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-01:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-01:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "step:rtg-2026:m38:aula-01:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "step:rtg-2026:m38:aula-01:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "step:rtg-2026:m38:aula-01:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-01:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-01:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-01:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-01:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-01:c1:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-01:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-01:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-01:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-01:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-01:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-01:c2:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-01:c2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-01:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-01:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-01:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-01:rg:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-01:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-01:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-01:rg:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-01:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-01:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-01:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-01:rt:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-01:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-01:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-01:rt:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-01:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-01:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-02:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-02:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-02:i1:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-02:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-02:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-02:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-02:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-02:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "blank:rtg-2026:m38:aula-02:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "token:rtg-2026:m38:aula-02:i2:3",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "token:rtg-2026:m38:aula-02:i2:1",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "token:rtg-2026:m38:aula-02:i2:2",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-02:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-02:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-02:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "item:rtg-2026:m38:aula-02:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "item:rtg-2026:m38:aula-02:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "item:rtg-2026:m38:aula-02:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "item:rtg-2026:m38:aula-02:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-02:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-02:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-02:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-02:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m38:aula-02:i4:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-02:i4:1a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-02:i4:1b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "turn:rtg-2026:m38:aula-02:i4:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-02:i4:2a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-02:i4:2b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-02:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-02:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-02:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m38:aula-02:i5:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m38:aula-02:i5:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m38:aula-02:i5:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m38:aula-02:i5:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-02:i5:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-02:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-02:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "step:rtg-2026:m38:aula-02:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "step:rtg-2026:m38:aula-02:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "step:rtg-2026:m38:aula-02:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-02:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-02:c1:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-02:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-02:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-02:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-02:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-02:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-02:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-02:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-02:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-02:c2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-02:c2:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-02:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-02:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-02:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-02:rg:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-02:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-02:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-02:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-02:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-02:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-02:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-02:rt:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-02:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-02:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-02:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-02:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-02:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-03:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-03:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-03:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-03:i1:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-03:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-03:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-03:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-03:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m38:aula-03:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-03:i2:1a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-03:i2:1b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m38:aula-03:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-03:i2:2a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-03:i2:2b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-03:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-03:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-03:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-03:i3:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-03:i3:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-03:i3:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-03:i3:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-03:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-03:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-03:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m38:aula-03:i4:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m38:aula-03:i4:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m38:aula-03:i4:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m38:aula-03:i4:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-03:i4:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-03:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-03:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-03:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "blank:rtg-2026:m38:aula-03:i5:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "token:rtg-2026:m38:aula-03:i5:3",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "token:rtg-2026:m38:aula-03:i5:1",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "token:rtg-2026:m38:aula-03:i5:2",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-03:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-03:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "step:rtg-2026:m38:aula-03:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "step:rtg-2026:m38:aula-03:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "step:rtg-2026:m38:aula-03:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-03:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-03:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-03:c1:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-03:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-03:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-03:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-03:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-03:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-03:c2:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-03:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-03:c2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-03:c2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-03:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-03:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-03:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-03:rg:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-03:rg:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-03:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-03:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-03:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-03:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-03:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-03:rt:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-03:rt:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-03:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-03:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-03:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-03:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-04:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-04:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-04:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-04:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-04:i1:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-04:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-04:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-04:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m38:aula-04:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-04:i2:1a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-04:i2:1b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "turn:rtg-2026:m38:aula-04:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-04:i2:2a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-04:i2:2b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-04:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-04:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-04:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m38:aula-04:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m38:aula-04:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m38:aula-04:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m38:aula-04:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-04:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-04:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-04:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-04:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "blank:rtg-2026:m38:aula-04:i4:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "token:rtg-2026:m38:aula-04:i4:2",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "token:rtg-2026:m38:aula-04:i4:1",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "token:rtg-2026:m38:aula-04:i4:3",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-04:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-04:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-04:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m38:aula-04:i5:1",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m38:aula-04:i5:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m38:aula-04:i5:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m38:aula-04:i5:4",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m38:aula-04:i5:5",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m38:aula-04:i5:6",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-04:i5:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-04:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-04:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "step:rtg-2026:m38:aula-04:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "step:rtg-2026:m38:aula-04:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "step:rtg-2026:m38:aula-04:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-04:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-04:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-04:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-04:c1:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-04:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-04:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-04:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-04:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-04:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-04:c2:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-04:c2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-04:c2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-04:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-04:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-04:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-04:rg:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-04:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-04:rg:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-04:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-04:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-04:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-04:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-04:rt:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-04:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-04:rt:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-04:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-04:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-04:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-05:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-05:i1:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-05:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-05:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-05:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-05:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-05:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-05:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-05:i2:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-05:i2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-05:i2:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-05:i2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-05:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-05:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-05:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "item:rtg-2026:m38:aula-05:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "item:rtg-2026:m38:aula-05:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "item:rtg-2026:m38:aula-05:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "item:rtg-2026:m38:aula-05:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-05:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-05:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-05:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-05:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m38:aula-05:i4:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-05:i4:1a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-05:i4:1b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m38:aula-05:i4:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-05:i4:2a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-05:i4:2b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-05:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-05:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-05:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m38:aula-05:i5:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m38:aula-05:i5:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m38:aula-05:i5:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m38:aula-05:i5:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-05:i5:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-05:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-05:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "step:rtg-2026:m38:aula-05:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "step:rtg-2026:m38:aula-05:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "step:rtg-2026:m38:aula-05:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-05:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-05:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-05:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-05:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-05:c1:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-05:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-05:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-05:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-05:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-05:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-05:c2:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-05:c2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-05:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-05:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-05:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-05:rg:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-05:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-05:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-05:rg:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-05:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-05:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-05:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-05:rt:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-05:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-05:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-05:rt:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-05:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-05:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-06:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-06:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-06:i1:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-06:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-06:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-06:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-06:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-06:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "frame:rtg-2026:m38:aula-06:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "frame:rtg-2026:m38:aula-06:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "frame:rtg-2026:m38:aula-06:i2:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-06:i2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-06:i2:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-06:i2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-06:i2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-06:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-06:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-06:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "item:rtg-2026:m38:aula-06:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "item:rtg-2026:m38:aula-06:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "item:rtg-2026:m38:aula-06:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "item:rtg-2026:m38:aula-06:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-06:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-06:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-06:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-06:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m38:aula-06:i4:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-06:i4:1a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-06:i4:1b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "turn:rtg-2026:m38:aula-06:i4:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-06:i4:2a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-06:i4:2b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-06:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-06:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-06:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m38:aula-06:i5:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m38:aula-06:i5:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m38:aula-06:i5:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m38:aula-06:i5:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-06:i5:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-06:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m38:aula-06:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "step:rtg-2026:m38:aula-06:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "step:rtg-2026:m38:aula-06:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "step:rtg-2026:m38:aula-06:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-06:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-06:c1:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-06:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-06:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-06:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-06:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-06:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-06:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-06:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-06:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-06:c2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-06:c2:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-06:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m38:aula-06:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-06:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-06:rg:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-06:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-06:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-06:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-06:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-06:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-06:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-06:rt:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "option:rtg-2026:m38:aula-06:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-06:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m38:aula-06:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-06:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m38:aula-06:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m38:equipment",
        "source:rtg-2026:m38:inventory",
        "source:rtg-2026:m38:quality"
      ]
    }
  ],
  "wide": {
    "schemaVersion": 1,
    "namespace": "rtg-2026",
    "recovery": [
      {
        "competencyId": "competency:rtg-2026:m38:aula-01",
        "hook": "O modelo pode se repetir e a sala pode mudar. Uma chave estável liga cada aparelho às suas próprias intervenções.",
        "guided": {
          "id": "recovery-item:rtg-2026:m38:aula-01:guiada",
          "competencyIds": [
            "competency:rtg-2026:m38:aula-01"
          ],
          "prompt": "Qual anotação recupera serviços já executados?",
          "options": [
            {
              "id": "option:rtg-2026:m38:aula-01:rg:a",
              "label": "Cada aparelho tem um código próprio."
            },
            {
              "id": "option:rtg-2026:m38:aula-01:rg:b",
              "label": "As duas placas trazem o mesmo modelo."
            },
            {
              "id": "option:rtg-2026:m38:aula-01:rg:c",
              "label": "A ficha aponta a sala lateral."
            },
            {
              "id": "option:rtg-2026:m38:aula-01:rg:d",
              "label": "Constam duas inspeções anteriores."
            }
          ],
          "correctOptionId": "option:rtg-2026:m38:aula-01:rg:d",
          "feedback": {
            "correct": "O histórico técnico reúne intervenções.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m38:equipment",
            "source:rtg-2026:m38:inventory",
            "source:rtg-2026:m38:quality"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m38:aula-01:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m38:aula-01"
          ],
          "prompt": "Após uma transferência, que função a chave do ativo mantém?",
          "options": [
            {
              "id": "option:rtg-2026:m38:aula-01:rt:a",
              "label": "agrupa aparelhos semelhantes"
            },
            {
              "id": "option:rtg-2026:m38:aula-01:rt:b",
              "label": "indica onde procurar"
            },
            {
              "id": "option:rtg-2026:m38:aula-01:rt:c",
              "label": "reúne intervenções"
            },
            {
              "id": "option:rtg-2026:m38:aula-01:rt:d",
              "label": "individualiza o aparelho"
            }
          ],
          "correctOptionId": "option:rtg-2026:m38:aula-01:rt:d",
          "feedback": {
            "correct": "Cada aparelho tem um código próprio.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m38:equipment",
            "source:rtg-2026:m38:inventory",
            "source:rtg-2026:m38:quality"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:m38:aula-02",
        "hook": "Ao mover o mesmo aparelho, registre origem, destino e data no histórico vinculado à chave que ele já possui.",
        "guided": {
          "id": "recovery-item:rtg-2026:m38:aula-02:guiada",
          "competencyIds": [
            "competency:rtg-2026:m38:aula-02"
          ],
          "prompt": "Que pista liga os registros dos dois setores?",
          "options": [
            {
              "id": "option:rtg-2026:m38:aula-02:rg:a",
              "label": "As duas salas citam a mesma etiqueta."
            },
            {
              "id": "option:rtg-2026:m38:aula-02:rg:b",
              "label": "O aparelho saiu da sala central."
            },
            {
              "id": "option:rtg-2026:m38:aula-02:rg:c",
              "label": "O setor lateral confirmou o recebimento."
            },
            {
              "id": "option:rtg-2026:m38:aula-02:rg:d",
              "label": "A transferência ocorreu na terça."
            }
          ],
          "correctOptionId": "option:rtg-2026:m38:aula-02:rg:a",
          "feedback": {
            "correct": "A chave permanente mantém o vínculo histórico.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m38:equipment",
            "source:rtg-2026:m38:inventory",
            "source:rtg-2026:m38:quality"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m38:aula-02:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m38:aula-02"
          ],
          "prompt": "Ao rever a rota entre alas, que informação traz a origem?",
          "options": [
            {
              "id": "option:rtg-2026:m38:aula-02:rt:a",
              "label": "indica o ponto de partida"
            },
            {
              "id": "option:rtg-2026:m38:aula-02:rt:b",
              "label": "orienta a próxima visita"
            },
            {
              "id": "option:rtg-2026:m38:aula-02:rt:c",
              "label": "situa a transferência"
            },
            {
              "id": "option:rtg-2026:m38:aula-02:rt:d",
              "label": "mantém o vínculo histórico"
            }
          ],
          "correctOptionId": "option:rtg-2026:m38:aula-02:rt:a",
          "feedback": {
            "correct": "O aparelho saiu da sala central.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m38:equipment",
            "source:rtg-2026:m38:inventory",
            "source:rtg-2026:m38:quality"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:m38:aula-03",
        "hook": "Uma intervenção corretiva pode ter hora marcada. O motivo é uma falha já observada, mesmo com atendimento posterior.",
        "guided": {
          "id": "recovery-item:rtg-2026:m38:aula-03:guiada",
          "competencyIds": [
            "competency:rtg-2026:m38:aula-03"
          ],
          "prompt": "Que registro mostra avaliação do funcionamento após o reparo?",
          "options": [
            {
              "id": "option:rtg-2026:m38:aula-03:rg:a",
              "label": "A equipe reservou a manhã de sexta."
            },
            {
              "id": "option:rtg-2026:m38:aula-03:rg:b",
              "label": "A equipe avaliou a função restaurada."
            },
            {
              "id": "option:rtg-2026:m38:aula-03:rg:c",
              "label": "O reparo decorre de uma falha no painel."
            },
            {
              "id": "option:rtg-2026:m38:aula-03:rg:d",
              "label": "A rotina segue o intervalo previsto."
            }
          ],
          "correctOptionId": "option:rtg-2026:m38:aula-03:rg:b",
          "feedback": {
            "correct": "O teste após o serviço verifica o resultado.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m38:equipment",
            "source:rtg-2026:m38:inventory",
            "source:rtg-2026:m38:quality"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m38:aula-03:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m38:aula-03"
          ],
          "prompt": "No chamado por parada inesperada, o que caracteriza a manutenção corretiva?",
          "options": [
            {
              "id": "option:rtg-2026:m38:aula-03:rt:a",
              "label": "verifica o resultado"
            },
            {
              "id": "option:rtg-2026:m38:aula-03:rt:b",
              "label": "responde à falha"
            },
            {
              "id": "option:rtg-2026:m38:aula-03:rt:c",
              "label": "busca evitar falhas"
            },
            {
              "id": "option:rtg-2026:m38:aula-03:rt:d",
              "label": "organiza a agenda"
            }
          ],
          "correctOptionId": "option:rtg-2026:m38:aula-03:rt:b",
          "feedback": {
            "correct": "O reparo decorre de uma falha no painel.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m38:equipment",
            "source:rtg-2026:m38:inventory",
            "source:rtg-2026:m38:quality"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:m38:aula-04",
        "hook": "Um chamado útil identifica o aparelho e descreve o sintoma, quando apareceu e em que etapa ocorreu.",
        "guided": {
          "id": "recovery-item:rtg-2026:m38:aula-04:guiada",
          "competencyIds": [
            "competency:rtg-2026:m38:aula-04"
          ],
          "prompt": "Que trecho ainda depende de diagnóstico técnico?",
          "options": [
            {
              "id": "option:rtg-2026:m38:aula-04:rg:a",
              "label": "A tela perdeu toda a imagem."
            },
            {
              "id": "option:rtg-2026:m38:aula-04:rg:b",
              "label": "A perda ocorreu durante a inicialização."
            },
            {
              "id": "option:rtg-2026:m38:aula-04:rg:c",
              "label": "Lia suspeita de defeito interno."
            },
            {
              "id": "option:rtg-2026:m38:aula-04:rg:d",
              "label": "A nota inclui a etiqueta de inventário."
            }
          ],
          "correctOptionId": "option:rtg-2026:m38:aula-04:rg:c",
          "feedback": {
            "correct": "A hipótese técnica propõe uma explicação.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m38:equipment",
            "source:rtg-2026:m38:inventory",
            "source:rtg-2026:m38:quality"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m38:aula-04:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m38:aula-04"
          ],
          "prompt": "Na triagem de chamados, para que serve o código do ativo?",
          "options": [
            {
              "id": "option:rtg-2026:m38:aula-04:rt:a",
              "label": "contextualiza a ocorrência"
            },
            {
              "id": "option:rtg-2026:m38:aula-04:rt:b",
              "label": "propõe uma explicação"
            },
            {
              "id": "option:rtg-2026:m38:aula-04:rt:c",
              "label": "identifica a unidade"
            },
            {
              "id": "option:rtg-2026:m38:aula-04:rt:d",
              "label": "descreve a manifestação"
            }
          ],
          "correctOptionId": "option:rtg-2026:m38:aula-04:rt:c",
          "feedback": {
            "correct": "A nota inclui a etiqueta de inventário.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m38:equipment",
            "source:rtg-2026:m38:inventory",
            "source:rtg-2026:m38:quality"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:m38:aula-05",
        "hook": "O registro da intervenção descreve o serviço realizado. Procure os testes aplicáveis, seus resultados e a decisão da equipe responsável.",
        "guided": {
          "id": "recovery-item:rtg-2026:m38:aula-05:guiada",
          "competencyIds": [
            "competency:rtg-2026:m38:aula-05"
          ],
          "prompt": "Qual pista exige manter a restrição até esclarecer o retorno?",
          "options": [
            {
              "id": "option:rtg-2026:m38:aula-05:rg:a",
              "label": "A equipe autorizou o retorno por escrito."
            },
            {
              "id": "option:rtg-2026:m38:aula-05:rg:b",
              "label": "A medida ficou dentro do limite."
            },
            {
              "id": "option:rtg-2026:m38:aula-05:rg:c",
              "label": "A ordem detalha a troca realizada."
            },
            {
              "id": "option:rtg-2026:m38:aula-05:rg:d",
              "label": "Falta a decisão da equipe responsável."
            }
          ],
          "correctOptionId": "option:rtg-2026:m38:aula-05:rg:d",
          "feedback": {
            "correct": "A pendência sinaliza falta de evidência.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m38:equipment",
            "source:rtg-2026:m38:inventory",
            "source:rtg-2026:m38:quality"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m38:aula-05:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m38:aula-05"
          ],
          "prompt": "Na ficha de estado, que efeito tem a liberação pelo responsável?",
          "options": [
            {
              "id": "option:rtg-2026:m38:aula-05:rt:a",
              "label": "documenta o desempenho"
            },
            {
              "id": "option:rtg-2026:m38:aula-05:rt:b",
              "label": "descreve a intervenção"
            },
            {
              "id": "option:rtg-2026:m38:aula-05:rt:c",
              "label": "sinaliza falta de evidência"
            },
            {
              "id": "option:rtg-2026:m38:aula-05:rt:d",
              "label": "autoriza o retorno"
            }
          ],
          "correctOptionId": "option:rtg-2026:m38:aula-05:rt:d",
          "feedback": {
            "correct": "A equipe autorizou o retorno por escrito.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m38:equipment",
            "source:rtg-2026:m38:inventory",
            "source:rtg-2026:m38:quality"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:m38:aula-06",
        "hook": "Marque os intervalos de indisponibilidade do mesmo ativo em um eixo comum. Una as faixas sobrepostas e some as durações resultantes.",
        "guided": {
          "id": "recovery-item:rtg-2026:m38:aula-06:guiada",
          "competencyIds": [
            "competency:rtg-2026:m38:aula-06"
          ],
          "prompt": "Que erro denuncia a soma de durações sem conferir horários?",
          "options": [
            {
              "id": "option:rtg-2026:m38:aula-06:rg:a",
              "label": "O mesmo minuto entrou duas vezes."
            },
            {
              "id": "option:rtg-2026:m38:aula-06:rg:b",
              "label": "Dois chamados cobrem o mesmo minuto."
            },
            {
              "id": "option:rtg-2026:m38:aula-06:rg:c",
              "label": "O aparelho funcionou entre as paradas."
            },
            {
              "id": "option:rtg-2026:m38:aula-06:rg:d",
              "label": "Duas barras sobrepostas viraram uma."
            }
          ],
          "correctOptionId": "option:rtg-2026:m38:aula-06:rg:a",
          "feedback": {
            "correct": "A soma bruta pode duplicar minutos.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m38:equipment",
            "source:rtg-2026:m38:inventory",
            "source:rtg-2026:m38:quality"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m38:aula-06:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m38:aula-06"
          ],
          "prompt": "Na régua de um aparelho, como reconhecer a sobreposição?",
          "options": [
            {
              "id": "option:rtg-2026:m38:aula-06:rt:a",
              "label": "pertence a duas faixas"
            },
            {
              "id": "option:rtg-2026:m38:aula-06:rt:b",
              "label": "separa paradas distintas"
            },
            {
              "id": "option:rtg-2026:m38:aula-06:rt:c",
              "label": "reúne o tempo coberto"
            },
            {
              "id": "option:rtg-2026:m38:aula-06:rt:d",
              "label": "pode duplicar minutos"
            }
          ],
          "correctOptionId": "option:rtg-2026:m38:aula-06:rt:a",
          "feedback": {
            "correct": "Dois chamados cobrem o mesmo minuto.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m38:equipment",
            "source:rtg-2026:m38:inventory",
            "source:rtg-2026:m38:quality"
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
      "materialSha256": "981d4dcf48380b13637148431c4401e19f8bd5bd591f778b188a7e2fd43e0616"
    },
    {
      "schemaVersion": 1,
      "gate": "editorial",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "981d4dcf48380b13637148431c4401e19f8bd5bd591f778b188a7e2fd43e0616"
    },
    {
      "schemaVersion": 1,
      "gate": "accessibility",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "981d4dcf48380b13637148431c4401e19f8bd5bd591f778b188a7e2fd43e0616"
    },
    {
      "schemaVersion": 1,
      "gate": "rights",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "981d4dcf48380b13637148431c4401e19f8bd5bd591f778b188a7e2fd43e0616"
    },
    {
      "schemaVersion": 1,
      "gate": "schema",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "981d4dcf48380b13637148431c4401e19f8bd5bd591f778b188a7e2fd43e0616"
    },
    {
      "schemaVersion": 1,
      "gate": "product",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "981d4dcf48380b13637148431c4401e19f8bd5bd591f778b188a7e2fd43e0616"
    }
  ],
  "promotedAt": "2026-11-06T00:00:00.000Z",
  "promotionRef": "ADR-2026-11-05-delegacao-de-decisao-e-producao-ampla"
};
