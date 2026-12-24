// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { ProductionBatchV1 } from '../ProductionBatch';

export const RTG_2026_M35: ProductionBatchV1 = {
  "schemaVersion": 1,
  "state": "promoted",
  "batchId": "batch:rtg-2026:m35",
  "materialSha256": "452016f02d50de3d43d5cf6be7e5819bfcb1b0b3e88e4300b1ad9a356a2087e6",
  "trackId": "track:rtg-2026:m35",
  "unitId": "unit:rtg-2026:m35",
  "contentVersion": "rtg-2026-m35-v1",
  "competencyIds": [
    "competency:rtg-2026:m35:aula-01",
    "competency:rtg-2026:m35:aula-02",
    "competency:rtg-2026:m35:aula-03",
    "competency:rtg-2026:m35:aula-04",
    "competency:rtg-2026:m35:aula-05",
    "competency:rtg-2026:m35:aula-06"
  ],
  "sources": [
    {
      "id": "source:rtg-2026:m35:team",
      "title": "Patient Safety Curriculum Guide, topics 2–4",
      "publisher": "WHO",
      "url": "https://www.who.int/publications/i/item/9789241501958",
      "accessedAt": "2026-12-23",
      "use": "factual-reference",
      "licenseNote": "Consulta factual com exemplos autorais."
    },
    {
      "id": "source:rtg-2026:m35:check",
      "title": "Patient Safety Curriculum Guide, topic 4",
      "publisher": "WHO",
      "url": "https://iris.who.int/bitstream/10665/44091/1/9789241598316_eng.pdf",
      "accessedAt": "2026-12-23",
      "use": "factual-reference",
      "licenseNote": "Consulta factual com exemplos autorais."
    },
    {
      "id": "source:rtg-2026:m35:protection",
      "title": "Radiation Protection and Safety in Medical Uses of Ionizing Radiation",
      "publisher": "IAEA",
      "url": "https://www-pub.iaea.org/MTCD/Publications/PDF/PUB1775_web.pdf",
      "accessedAt": "2026-12-23",
      "use": "factual-reference",
      "licenseNote": "Consulta factual com exemplos autorais."
    },
    {
      "id": "source:rtg-2026:m35:identity",
      "title": "Patient Identification",
      "publisher": "WHO",
      "url": "https://cdn.who.int/media/docs/default-source/integrated-health-services-%28ihs%29/psf/patient-safety-solutions/ps-solution2-patient-identification.pdf",
      "accessedAt": "2026-12-23",
      "use": "factual-reference",
      "licenseNote": "Consulta factual com exemplos autorais."
    }
  ],
  "activities": [
    {
      "id": "activity:rtg-2026:m35:aula-01",
      "competencyIds": [
        "competency:rtg-2026:m35:aula-01"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m35-v1",
        "sourceIds": [
          "source:rtg-2026:m35:team",
          "source:rtg-2026:m35:check",
          "source:rtg-2026:m35:identity"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m35:aula-01:abertura",
          "role": "hook",
          "payload": {
            "title": "Duas tarefas ao mesmo tempo",
            "body": "Hoje você vai conseguir localizar a etapa vulnerável a uma interrupção.",
            "dialogue": {
              "setting": "Troca de turno",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "O telefone tocou entre a pulseira e o pedido. Onde parei?"
                },
                {
                  "speaker": "lia",
                  "text": "Antes de marcar a ficha, conte quais fontes você chegou a comparar."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m35:aula-01:conceito",
          "role": "concept",
          "payload": {
            "title": "Duas tarefas ao mesmo tempo",
            "body": "Uma interrupção separa o que você viu do que chegou a comparar. Ao conferir a identidade, diferencie leitura, confronto e registro. Se a tela mudar, mantenha a tarefa em pausa e volte à fonte com a equipe. A memória de um nome não prova que o pedido aberto é o mesmo.",
            "keyPoints": [
              "Ao conferir a identidade, diferencie leitura, confronto e registro.",
              "A memória de um nome não prova que o pedido aberto é o mesmo."
            ],
            "visual": "conferencia-de-identidade"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m35:aula-01:i1",
            "competencyIds": [
              "competency:rtg-2026:m35:aula-01"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Antes de abrir o pedido, Lia diz que leu os dados da pulseira. Qual etapa ela já cumpriu?"
            },
            "help": "Quantas fontes Lia consultou até agora?",
            "type": "multiple-choice",
            "feedback": {
              "correct": "Lia obteve os dados da pulseira e ainda vai confrontá-los.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Antes de abrir o pedido, Lia diz que leu os dados da pulseira. Qual etapa ela já cumpriu?",
              "options": [
                {
                  "id": "option:rtg-2026:m35:aula-01:i1:a",
                  "label": "Interrupção",
                  "explanation": "Nenhuma segunda tarefa desviou Lia da pulseira."
                },
                {
                  "id": "option:rtg-2026:m35:aula-01:i1:b",
                  "label": "Comparação",
                  "explanation": "Sem abrir o pedido, Lia ainda não tem uma segunda fonte."
                },
                {
                  "id": "option:rtg-2026:m35:aula-01:i1:c",
                  "label": "Leitura",
                  "explanation": "Lia obteve os dados da pulseira e ainda vai confrontá-los."
                },
                {
                  "id": "option:rtg-2026:m35:aula-01:i1:d",
                  "label": "Retomada",
                  "explanation": "Retomar exigiria uma pausa anterior que Lia não relatou."
                }
              ],
              "correctOptionId": "option:rtg-2026:m35:aula-01:i1:c"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m35:aula-01:i2",
            "competencyIds": [
              "competency:rtg-2026:m35:aula-01"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Uma ligação tirou Duda da tela de identificação. Como ajudá-la a voltar à tarefa?"
            },
            "help": "O pedido em tela pode ter mudado durante a chamada.",
            "type": "conversation",
            "feedback": {
              "correct": "Você localizou a quebra entre a leitura e o confronto.",
              "incorrect": "Depois da chamada, confirme qual pedido ficou aberto antes de usar os dados."
            },
            "payload": {
              "prompt": "Uma ligação tirou Duda da tela de identificação. Como ajudá-la a voltar à tarefa?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m35:aula-01:i2:1",
                  "line": "Lembro o nome. Posso seguir?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m35:aula-01:i2:1a",
                      "label": "Reinicie a conferência.",
                      "reply": "Vou abrir a ficha de novo e comparar com a pulseira."
                    },
                    {
                      "id": "option:rtg-2026:m35:aula-01:i2:1b",
                      "label": "Use o nome lembrado para concluir o registro.",
                      "reply": "O nome ficou na memória, mas a tela pode ter mudado."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m35:aula-01:i2:1a"
                },
                {
                  "id": "turn:rtg-2026:m35:aula-01:i2:2",
                  "line": "Quando atendi o telefone entre as leituras, o que aconteceu com a conferência?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m35:aula-01:i2:2a",
                      "label": "Atender já foi a retomada da conferência.",
                      "reply": "Mas ainda estou ao telefone e não voltei à ficha."
                    },
                    {
                      "id": "option:rtg-2026:m35:aula-01:i2:2b",
                      "label": "A chamada interrompeu a comparação.",
                      "reply": "A ligação desvia a atenção antes de confrontar as fontes."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m35:aula-01:i2:2b"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m35:aula-01:i3",
            "competencyIds": [
              "competency:rtg-2026:m35:aula-01"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Ordenação: Se o telefone tocar depois da leitura da pulseira, em que ordem você pausa e refaz a conferência?"
            },
            "help": "Volte às fontes antes de concluir o registro.",
            "type": "ordering",
            "feedback": {
              "correct": "Leia a pulseira e abra o pedido. Ao receber a chamada, sinalize a pausa.",
              "incorrect": "Ao voltar, recupere as fontes originais. Refaça a comparação antes de registrar."
            },
            "payload": {
              "prompt": "Se o telefone tocar depois da leitura da pulseira, em que ordem você pausa e refaz a conferência?",
              "items": [
                {
                  "id": "item:rtg-2026:m35:aula-01:i3:4",
                  "label": "Refaça a comparação antes de registrar."
                },
                {
                  "id": "item:rtg-2026:m35:aula-01:i3:1",
                  "label": "Leia a pulseira e abra o pedido."
                },
                {
                  "id": "item:rtg-2026:m35:aula-01:i3:2",
                  "label": "Ao receber a chamada, sinalize a pausa."
                },
                {
                  "id": "item:rtg-2026:m35:aula-01:i3:3",
                  "label": "Ao voltar, recupere as fontes originais."
                }
              ],
              "correctOrder": [
                "item:rtg-2026:m35:aula-01:i3:1",
                "item:rtg-2026:m35:aula-01:i3:2",
                "item:rtg-2026:m35:aula-01:i3:3",
                "item:rtg-2026:m35:aula-01:i3:4"
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m35:aula-01:i4",
            "competencyIds": [
              "competency:rtg-2026:m35:aula-01"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: Ao ouvir o relato do outro turno, que trecho indica cada etapa da identificação?"
            },
            "help": "Diferencie abrir a ficha de cruzar os dados.",
            "type": "matching",
            "feedback": {
              "correct": "Uma leitura coleta dados de uma única fonte. Uma demanda concorrente quebra a sequência iniciada.",
              "incorrect": "Recuperar a fonte marca o reinício depois da pausa. Duas fontes são confrontadas para verificar se os dados coincidem."
            },
            "payload": {
              "prompt": "Ao ouvir o relato do outro turno, que trecho indica cada etapa da identificação?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m35:aula-01:i4:1",
                  "left": "Leitura",
                  "right": "Copiei a identificação da tela."
                },
                {
                  "id": "pair:rtg-2026:m35:aula-01:i4:2",
                  "left": "Interrupção",
                  "right": "Outra equipe pediu ajuda nesse momento."
                },
                {
                  "id": "pair:rtg-2026:m35:aula-01:i4:3",
                  "left": "Retomada",
                  "right": "Voltei ao registro original para começar de novo."
                },
                {
                  "id": "pair:rtg-2026:m35:aula-01:i4:4",
                  "left": "Comparação",
                  "right": "Comparei o nome e a data de nascimento nas duas fontes."
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m35:aula-01:i5",
            "competencyIds": [
              "competency:rtg-2026:m35:aula-01"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Caso com decisão: Que evento na conferência Caio descreve ao dizer que outra equipe pediu ajuda naquele instante?"
            },
            "help": "Observe o que desviou a atenção de Caio.",
            "type": "case-decision",
            "feedback": {
              "correct": "O pedido de ajuda tirou Caio da comparação em andamento.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "context": "Caio estava comparando a pulseira com o pedido quando o chamaram da sala ao lado.",
              "prompt": "Que evento na conferência Caio descreve ao dizer que outra equipe pediu ajuda naquele instante?",
              "options": [
                {
                  "id": "option:rtg-2026:m35:aula-01:i5:a",
                  "label": "Interrupção",
                  "explanation": "O pedido de ajuda tirou Caio da comparação em andamento."
                },
                {
                  "id": "option:rtg-2026:m35:aula-01:i5:b",
                  "label": "Leitura",
                  "explanation": "Caio já tinha lido a pulseira quando foi chamado."
                },
                {
                  "id": "option:rtg-2026:m35:aula-01:i5:c",
                  "label": "Retomada",
                  "explanation": "O relato termina antes de Caio regressar à estação."
                },
                {
                  "id": "option:rtg-2026:m35:aula-01:i5:d",
                  "label": "Comparação",
                  "explanation": "Comparar era a tarefa que a chamada suspendeu."
                }
              ],
              "correctOptionId": "option:rtg-2026:m35:aula-01:i5:a"
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m35:aula-01:fecho",
          "role": "closing",
          "payload": {
            "title": "Duas tarefas ao mesmo tempo",
            "body": "Depois de uma interrupção, diga em voz alta até onde chegou. Se a tela mudou, recupere as fontes antes de concluir a conferência.",
            "tone": "positive"
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:m35:aula-02",
      "competencyIds": [
        "competency:rtg-2026:m35:aula-02"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m35-v1",
        "sourceIds": [
          "source:rtg-2026:m35:team",
          "source:rtg-2026:m35:check"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m35:aula-02:abertura",
          "role": "hook",
          "payload": {
            "title": "Retomada segura",
            "body": "Hoje você vai conseguir distinguir o último passo confirmado do próximo pendente.",
            "dialogue": {
              "setting": "Troca de turno",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "A tela voltou. O envio acabou?"
                },
                {
                  "speaker": "lia",
                  "text": "Quero ver o que a origem registrou e o que o destino respondeu."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m35:aula-02:conceito",
          "role": "concept",
          "payload": {
            "title": "Retomada segura",
            "body": "No fluxo entre pedido e arquivo, uma tela aberta só mostra onde você está. Procure a última etapa com evidência, identifique a próxima pendência e combine quem vai verificá-la. Se a confirmação não chegou, confira o destino antes de reenviar. Registre a resposta obtida.",
            "keyPoints": [
              "Procure a última etapa com evidência, identifique a próxima pendência e combine quem vai verificá-la.",
              "Registre a resposta obtida."
            ],
            "visual": "fluxo-ris-pacs"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m35:aula-02:i1",
            "competencyIds": [
              "competency:rtg-2026:m35:aula-02"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: No histórico da estação só consta que a série foi enviada. Que evento está comprovado?"
            },
            "help": "Veja de qual lado veio a mensagem.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "O registro de envio comprova que a série saiu da origem.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "No histórico da estação só consta que a série foi enviada. Que evento está comprovado?",
              "options": [
                {
                  "id": "option:rtg-2026:m35:aula-02:i1:a",
                  "label": "Resultado",
                  "explanation": "O resultado de entrega depende da resposta do arquivo."
                },
                {
                  "id": "option:rtg-2026:m35:aula-02:i1:b",
                  "label": "Pendência",
                  "explanation": "A chegada está pendente, mas a pergunta trata do evento já registrado."
                },
                {
                  "id": "option:rtg-2026:m35:aula-02:i1:c",
                  "label": "Atribuição",
                  "explanation": "O histórico da estação não escolhe quem fará a verificação."
                },
                {
                  "id": "option:rtg-2026:m35:aula-02:i1:d",
                  "label": "Saída",
                  "explanation": "O registro de envio comprova que a série saiu da origem."
                }
              ],
              "correctOptionId": "option:rtg-2026:m35:aula-02:i1:d"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m35:aula-02:i2",
            "competencyIds": [
              "competency:rtg-2026:m35:aula-02"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Duda perdeu a confirmação quando a tela travou. Como evitar um envio em duplicidade?"
            },
            "help": "Procure evidência fora da estação de origem.",
            "type": "conversation",
            "feedback": {
              "correct": "Você procurou a confirmação onde a série deveria chegar.",
              "incorrect": "Reenviar sem consultar o arquivo arrisca duplicar uma série já entregue."
            },
            "payload": {
              "prompt": "Duda perdeu a confirmação quando a tela travou. Como evitar um envio em duplicidade?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m35:aula-02:i2:1",
                  "line": "O envio saiu. Reenvio já?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m35:aula-02:i2:1a",
                      "label": "Envie outra cópia sem aguardar confirmação.",
                      "reply": "Eu poderia criar uma segunda cópia de uma série já recebida."
                    },
                    {
                      "id": "option:rtg-2026:m35:aula-02:i2:1b",
                      "label": "Consulte o destino.",
                      "reply": "Vou ligar para quem recebe as séries."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m35:aula-02:i2:1b"
                },
                {
                  "id": "turn:rtg-2026:m35:aula-02:i2:2",
                  "line": "Falta o recibo da série. Como marco isso na passagem de turno?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m35:aula-02:i2:2a",
                      "label": "Marque a chegada como pendente.",
                      "reply": "Falta evidência no destino, mesmo com uma saída registrada."
                    },
                    {
                      "id": "option:rtg-2026:m35:aula-02:i2:2b",
                      "label": "Anote que a busca já foi atribuída.",
                      "reply": "Ainda não combinei quem vai buscar o recibo."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m35:aula-02:i2:2a"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m35:aula-02:i3",
            "competencyIds": [
              "competency:rtg-2026:m35:aula-02"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Ordenação: Depois da falha de rede, como ordenar a investigação de um envio sem recibo?"
            },
            "help": "Descubra o que falta antes de distribuir a busca.",
            "type": "ordering",
            "feedback": {
              "correct": "Localize o último evento registrado. Identifique a confirmação que falta.",
              "incorrect": "Combine quem verificará o destino. Registre a resposta do destino."
            },
            "payload": {
              "prompt": "Depois da falha de rede, como ordenar a investigação de um envio sem recibo?",
              "items": [
                {
                  "id": "item:rtg-2026:m35:aula-02:i3:3",
                  "label": "Combine quem verificará o destino."
                },
                {
                  "id": "item:rtg-2026:m35:aula-02:i3:1",
                  "label": "Localize o último evento registrado."
                },
                {
                  "id": "item:rtg-2026:m35:aula-02:i3:4",
                  "label": "Registre a resposta do destino."
                },
                {
                  "id": "item:rtg-2026:m35:aula-02:i3:2",
                  "label": "Identifique a confirmação que falta."
                }
              ],
              "correctOrder": [
                "item:rtg-2026:m35:aula-02:i3:1",
                "item:rtg-2026:m35:aula-02:i3:2",
                "item:rtg-2026:m35:aula-02:i3:3",
                "item:rtg-2026:m35:aula-02:i3:4"
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m35:aula-02:i4",
            "competencyIds": [
              "competency:rtg-2026:m35:aula-02"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: A equipe trocou mensagens sobre um aviso. Que papel cada mensagem cumpre no acompanhamento?"
            },
            "help": "Uma solicitação ao colega ainda aguarda resposta.",
            "type": "matching",
            "feedback": {
              "correct": "O evento registrado comprova a saída, sem comprovar entrega. A falta de confirmação deixa a entrega em aberto.",
              "incorrect": "Um colega recebe a tarefa de consultar o destino. A resposta de quem recebeu comprova a chegada."
            },
            "payload": {
              "prompt": "A equipe trocou mensagens sobre um aviso. Que papel cada mensagem cumpre no acompanhamento?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m35:aula-02:i4:1",
                  "left": "Saída",
                  "right": "O histórico confirma que a mensagem saiu."
                },
                {
                  "id": "pair:rtg-2026:m35:aula-02:i4:2",
                  "left": "Pendência",
                  "right": "Não sabemos se a equipe recebeu a mensagem."
                },
                {
                  "id": "pair:rtg-2026:m35:aula-02:i4:3",
                  "left": "Atribuição",
                  "right": "Caio, consulte a equipe que recebe os avisos."
                },
                {
                  "id": "pair:rtg-2026:m35:aula-02:i4:4",
                  "left": "Resultado",
                  "right": "A equipe confirmou a chegada do aviso completo."
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m35:aula-02:i5",
            "competencyIds": [
              "competency:rtg-2026:m35:aula-02"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Caso com decisão: Se ninguém sabe se o aviso chegou, como classificar essa informação?"
            },
            "help": "Distingua uma dúvida aberta de uma entrega comprovada.",
            "type": "case-decision",
            "feedback": {
              "correct": "Sem recibo, confirmar a chegada ainda faz parte do trabalho.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "context": "A estação voltou a funcionar e o aviso aparece entre os enviados. Não há recibo no arquivo.",
              "prompt": "Se ninguém sabe se o aviso chegou, como classificar essa informação?",
              "options": [
                {
                  "id": "option:rtg-2026:m35:aula-02:i5:a",
                  "label": "Saída",
                  "explanation": "Ver o aviso nos enviados comprova a saída e deixa a chegada aberta."
                },
                {
                  "id": "option:rtg-2026:m35:aula-02:i5:b",
                  "label": "Pendência",
                  "explanation": "Sem recibo, confirmar a chegada ainda faz parte do trabalho."
                },
                {
                  "id": "option:rtg-2026:m35:aula-02:i5:c",
                  "label": "Resultado",
                  "explanation": "A falta do recibo não autoriza concluir que houve falha."
                },
                {
                  "id": "option:rtg-2026:m35:aula-02:i5:d",
                  "label": "Atribuição",
                  "explanation": "Para atribuir a busca seria preciso dizer quem consultará o arquivo."
                }
              ],
              "correctOptionId": "option:rtg-2026:m35:aula-02:i5:b"
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m35:aula-02:fecho",
          "role": "closing",
          "payload": {
            "title": "Retomada segura",
            "body": "Na passagem de turno, informe o último evento comprovado, o que falta verificar e quem vai buscar a resposta.",
            "tone": "positive"
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:m35:aula-03",
      "competencyIds": [
        "competency:rtg-2026:m35:aula-03"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m35-v1",
        "sourceIds": [
          "source:rtg-2026:m35:team",
          "source:rtg-2026:m35:check"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m35:aula-03:abertura",
          "role": "hook",
          "payload": {
            "title": "Mensagem em circuito fechado",
            "body": "Hoje você vai conseguir fechar uma mensagem com repetição e confirmação.",
            "dialogue": {
              "setting": "Troca de turno",
              "lines": [
                {
                  "speaker": "caio",
                  "text": "Respondi que ouvi. A equipe sabe o que entendi?"
                },
                {
                  "speaker": "lia",
                  "text": "Quero ouvir o que você vai conferir antes de movermos a maca."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m35:aula-03:conceito",
          "role": "concept",
          "payload": {
            "title": "Mensagem em circuito fechado",
            "body": "Antes de mover a maca, uma pessoa dirige o pedido a outra. Quem recebe repete a ação e o alvo. Quem pediu compara a repetição com a intenção e confirma ou corrige. Se corrigir, ouça a nova repetição. Entender uma tarefa e comunicar que foi executada são momentos distintos.",
            "keyPoints": [
              "Quem recebe repete a ação e o alvo.",
              "Entender uma tarefa e comunicar que foi executada são momentos distintos."
            ],
            "visual": "transferencia-maca-mesa"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m35:aula-03:i1",
            "competencyIds": [
              "competency:rtg-2026:m35:aula-03"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Ao lado da maca, Lia diz “Caio, confira os freios”. Que parte da comunicação ela inicia?"
            },
            "help": "Quem está dando a primeira instrução?",
            "type": "multiple-choice",
            "feedback": {
              "correct": "Lia chama Caio pelo nome e especifica a ação sobre os freios.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Ao lado da maca, Lia diz “Caio, confira os freios”. Que parte da comunicação ela inicia?",
              "options": [
                {
                  "id": "option:rtg-2026:m35:aula-03:i1:a",
                  "label": "Pedido",
                  "explanation": "Lia chama Caio pelo nome e especifica a ação sobre os freios."
                },
                {
                  "id": "option:rtg-2026:m35:aula-03:i1:b",
                  "label": "Repetição",
                  "explanation": "A repetição caberá a Caio depois de ouvir Lia."
                },
                {
                  "id": "option:rtg-2026:m35:aula-03:i1:c",
                  "label": "Confirmação",
                  "explanation": "Ainda não houve resposta de Caio para Lia validar."
                },
                {
                  "id": "option:rtg-2026:m35:aula-03:i1:d",
                  "label": "Ação feita",
                  "explanation": "Pedir a verificação não demonstra que os freios foram conferidos."
                }
              ],
              "correctOptionId": "option:rtg-2026:m35:aula-03:i1:a"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m35:aula-03:i2",
            "competencyIds": [
              "competency:rtg-2026:m35:aula-03"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Caio ouviu o pedido sobre os freios. Como fazer Lia perceber exatamente o que Caio entendeu?"
            },
            "help": "Inclua a ação e a parte da maca.",
            "type": "conversation",
            "feedback": {
              "correct": "A repetição permite corrigir um alvo trocado antes de agir.",
              "incorrect": "Um simples “ouvi” não informa se Caio entendeu quais freios verificar."
            },
            "payload": {
              "prompt": "Caio ouviu o pedido sobre os freios. Como fazer Lia perceber exatamente o que Caio entendeu?",
              "speaker": "caio",
              "turns": [
                {
                  "id": "turn:rtg-2026:m35:aula-03:i2:1",
                  "line": "Basta dizer que ouvi?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m35:aula-03:i2:1a",
                      "label": "Repita a tarefa.",
                      "reply": "Vou dizer em voz alta o que pretendo verificar."
                    },
                    {
                      "id": "option:rtg-2026:m35:aula-03:i2:1b",
                      "label": "Diga que ouviu e espere outra instrução.",
                      "reply": "Se eu só disser que ouvi, Lia não descobre qual tarefa entendi."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m35:aula-03:i2:1a"
                },
                {
                  "id": "turn:rtg-2026:m35:aula-03:i2:2",
                  "line": "Se eu responder “Vou conferir os freios da maca”, que parte do circuito fiz?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m35:aula-03:i2:2a",
                      "label": "Você confirmou a fala de quem recebeu.",
                      "reply": "Mas Lia ainda vai dizer se entendi o pedido dela."
                    },
                    {
                      "id": "option:rtg-2026:m35:aula-03:i2:2b",
                      "label": "Você repetiu o pedido.",
                      "reply": "Quem recebeu devolve a ação e o alvo antes de executar."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m35:aula-03:i2:2b"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m35:aula-03:i3",
            "competencyIds": [
              "competency:rtg-2026:m35:aula-03"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Ordenação: Sem divergência entre o pedido e o que Caio ouviu, em que ordem vêm as falas até a conclusão da tarefa?"
            },
            "help": "A confirmação de entendimento vem antes do relato do que foi feito.",
            "type": "ordering",
            "feedback": {
              "correct": "Dirija o pedido a um colega. Ouça a repetição do pedido.",
              "incorrect": "Confirme que a repetição corresponde ao pedido. Receba o relato após a execução."
            },
            "payload": {
              "prompt": "Sem divergência entre o pedido e o que Caio ouviu, em que ordem vêm as falas até a conclusão da tarefa?",
              "items": [
                {
                  "id": "item:rtg-2026:m35:aula-03:i3:2",
                  "label": "Ouça a repetição do pedido."
                },
                {
                  "id": "item:rtg-2026:m35:aula-03:i3:3",
                  "label": "Confirme que a repetição corresponde ao pedido."
                },
                {
                  "id": "item:rtg-2026:m35:aula-03:i3:4",
                  "label": "Receba o relato após a execução."
                },
                {
                  "id": "item:rtg-2026:m35:aula-03:i3:1",
                  "label": "Dirija o pedido a um colega."
                }
              ],
              "correctOrder": [
                "item:rtg-2026:m35:aula-03:i3:1",
                "item:rtg-2026:m35:aula-03:i3:2",
                "item:rtg-2026:m35:aula-03:i3:3",
                "item:rtg-2026:m35:aula-03:i3:4"
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m35:aula-03:i4",
            "competencyIds": [
              "competency:rtg-2026:m35:aula-03"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Rodada rápida: No exercício da porta, Lia repete a tarefa e depois informa o resultado. Quais classificações das falas se sustentam?"
            },
            "help": "Pergunte quem fala e se a ação já terminou.",
            "type": "blitz",
            "feedback": {
              "correct": "Quem recebe repete a ação e o alvo.",
              "incorrect": "Entender uma tarefa e comunicar que foi executada são momentos distintos."
            },
            "payload": {
              "prompt": "No exercício da porta, Lia repete a tarefa e depois informa o resultado. Quais classificações das falas se sustentam?",
              "statements": [
                {
                  "id": "statement:rtg-2026:m35:aula-03:i4:1",
                  "text": "“Vou verificar a porta da sala.” · Pedido.",
                  "isTrue": false,
                  "explanation": "A pessoa se compromete a agir em vez de pedir algo a outra."
                },
                {
                  "id": "statement:rtg-2026:m35:aula-03:i4:2",
                  "text": "“Vou verificar a porta da sala.” · Repetição.",
                  "isTrue": true,
                  "explanation": "A destinatária repete o que vai verificar na sala."
                },
                {
                  "id": "statement:rtg-2026:m35:aula-03:i4:3",
                  "text": "“Sim, é a porta da sala que pedi.” · Confirmação.",
                  "isTrue": true,
                  "explanation": "A pessoa que pediu reconhece a porta que mencionou."
                },
                {
                  "id": "statement:rtg-2026:m35:aula-03:i4:4",
                  "text": "“Lia, verifique a porta da sala.” · Ação feita.",
                  "isTrue": false,
                  "explanation": "A instrução a Lia deixa a verificação para depois."
                },
                {
                  "id": "statement:rtg-2026:m35:aula-03:i4:5",
                  "text": "“Sim, é a porta da sala que pedi.” · Repetição.",
                  "isTrue": false,
                  "explanation": "Quem diz que pediu a porta está validando a resposta recebida."
                },
                {
                  "id": "statement:rtg-2026:m35:aula-03:i4:6",
                  "text": "“Lia, verifique a porta da sala.” · Pedido.",
                  "isTrue": true,
                  "explanation": "Lia recebe uma tarefa específica sobre a porta da sala."
                }
              ],
              "passCount": 5
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m35:aula-03:i5",
            "competencyIds": [
              "competency:rtg-2026:m35:aula-03"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Animação explicativa: Como o robô azul confere se o robô âmbar entendeu o pedido?"
            },
            "help": "Compare a lista que vai com a que volta.",
            "type": "explainer",
            "feedback": {
              "correct": "Lia devolveu a mesma ação sobre a mesma lista.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Como o robô azul confere se o robô âmbar entendeu o pedido?",
              "videoId": "confirmacao-em-circuito",
              "question": "Após ouvir “Lia, confira a lista”, Lia diz “Vou conferir a lista”. Que etapa é essa?",
              "options": [
                {
                  "id": "option:rtg-2026:m35:aula-03:i5:a",
                  "label": "Pedido",
                  "explanation": "O pedido original partiu de quem chamou Lia, não da resposta dela."
                },
                {
                  "id": "option:rtg-2026:m35:aula-03:i5:b",
                  "label": "Ação feita",
                  "explanation": "O futuro em “vou conferir” mostra que a lista ainda será lida."
                },
                {
                  "id": "option:rtg-2026:m35:aula-03:i5:c",
                  "label": "Repetição",
                  "explanation": "Lia devolveu a mesma ação sobre a mesma lista."
                },
                {
                  "id": "option:rtg-2026:m35:aula-03:i5:d",
                  "label": "Confirmação",
                  "explanation": "Quem pediu ainda precisa validar o entendimento de Lia."
                }
              ],
              "correctOptionId": "option:rtg-2026:m35:aula-03:i5:c",
              "steps": [
                {
                  "id": "frame:rtg-2026:m35:aula-03:i5:1",
                  "caption": "O robô azul envia o pedido ao robô âmbar.",
                  "description": "Robô azul à esquerda e robô âmbar à direita. Um arco de pontos azuis passa por cima, e um balão com uma lista está junto do robô âmbar. Só a moeda 1 está acesa."
                },
                {
                  "id": "frame:rtg-2026:m35:aula-03:i5:2",
                  "caption": "Quem recebeu devolve o pedido para que o colega confira o que foi entendido.",
                  "description": "O balão com a lista está junto do robô azul. Pontos âmbar passam por baixo e completam um círculo com os azuis de cima. As moedas 1 e 2 estão acesas."
                },
                {
                  "id": "frame:rtg-2026:m35:aula-03:i5:3",
                  "caption": "O robô azul confirma a mensagem recebida de volta e fecha o circuito.",
                  "description": "Entre os robôs há um anel fechado, azul em cima e âmbar embaixo. No centro, a lista tem um selo com marca de confirmação. As moedas 1, 2 e 3 estão acesas."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m35:aula-03:fecho",
          "role": "closing",
          "payload": {
            "title": "Mensagem em circuito fechado",
            "body": "O circuito fecha quando quem pediu confere o que ouviu de volta. Depois da ação, ainda vale comunicar o resultado.",
            "tone": "positive"
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:m35:aula-04",
      "competencyIds": [
        "competency:rtg-2026:m35:aula-04"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m35-v1",
        "sourceIds": [
          "source:rtg-2026:m35:team",
          "source:rtg-2026:m35:check"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m35:aula-04:abertura",
          "role": "hook",
          "payload": {
            "title": "Quem ficou responsável?",
            "body": "Hoje você vai conseguir identificar uma tarefa sem aceite na troca de sala.",
            "dialogue": {
              "setting": "Troca de turno",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "Falei com todos. Quem vai verificar a porta?"
                },
                {
                  "speaker": "lia",
                  "text": "Vou esperar a resposta antes de sair da sala."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m35:aula-04:conceito",
          "role": "concept",
          "payload": {
            "title": "Quem ficou responsável?",
            "body": "Na troca de sala, um aviso geral pode deixar a porta sem responsável. Nomeie a pessoa, declare o que falta e aguarde o aceite explícito. Se houver recusa, redistribua e confira o novo aceite. Combine quando receberá o retorno. O aceite indica compromisso, enquanto o relato final informa o resultado.",
            "keyPoints": [
              "Nomeie a pessoa, declare o que falta e aguarde o aceite explícito.",
              "O aceite indica compromisso, enquanto o relato final informa o resultado."
            ],
            "visual": "sala-com-riscos"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m35:aula-04:i1",
            "competencyIds": [
              "competency:rtg-2026:m35:aula-04"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Na troca de sala alguém comenta “Precisamos conferir a porta”. Sem citar um colega, que tipo de mensagem deixou?"
            },
            "help": "Procure na frase quem assumiu a porta.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "A equipe ouviu a necessidade e ninguém foi indicado.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Na troca de sala alguém comenta “Precisamos conferir a porta”. Sem citar um colega, que tipo de mensagem deixou?",
              "options": [
                {
                  "id": "option:rtg-2026:m35:aula-04:i1:a",
                  "label": "Aceite",
                  "explanation": "Sem uma resposta em primeira pessoa ainda falta o aceite."
                },
                {
                  "id": "option:rtg-2026:m35:aula-04:i1:b",
                  "label": "Aviso geral",
                  "explanation": "A equipe ouviu a necessidade e ninguém foi indicado."
                },
                {
                  "id": "option:rtg-2026:m35:aula-04:i1:c",
                  "label": "Retorno final",
                  "explanation": "Para relatar o resultado precisaríamos saber como está a porta."
                },
                {
                  "id": "option:rtg-2026:m35:aula-04:i1:d",
                  "label": "Pedido dirigido",
                  "explanation": "Saber qual porta verificar não diz quem vai verificá-la."
                }
              ],
              "correctOptionId": "option:rtg-2026:m35:aula-04:i1:b"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m35:aula-04:i2",
            "competencyIds": [
              "competency:rtg-2026:m35:aula-04"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Duda chamou Lia e já marcou a tarefa como aceita. O que precisa ouvir antes de fazer essa marcação?"
            },
            "help": "Ouvir o próprio nome não obriga Lia a estar disponível.",
            "type": "conversation",
            "feedback": {
              "correct": "Você separou chamar pelo nome de ouvir o compromisso.",
              "incorrect": "Deixe a tarefa em aberto até ouvir quem se responsabiliza."
            },
            "payload": {
              "prompt": "Duda chamou Lia e já marcou a tarefa como aceita. O que precisa ouvir antes de fazer essa marcação?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m35:aula-04:i2:1",
                  "line": "Chamei Lia. Está resolvido?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m35:aula-04:i2:1a",
                      "label": "Marque a tarefa como aceita assim que chamar.",
                      "reply": "Lia pode estar ocupada e ainda não me respondeu."
                    },
                    {
                      "id": "option:rtg-2026:m35:aula-04:i2:1b",
                      "label": "Espere o aceite.",
                      "reply": "Vou aguardar o que Lia tem a dizer."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m35:aula-04:i2:1b"
                },
                {
                  "id": "turn:rtg-2026:m35:aula-04:i2:2",
                  "line": "Ao dizer “Duda, pode verificar a porta?”, o que Lia fez comigo?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m35:aula-04:i2:2a",
                      "label": "Ela dirigiu o pedido a você.",
                      "reply": "Duda foi chamada, mas ainda precisa responder ao pedido."
                    },
                    {
                      "id": "option:rtg-2026:m35:aula-04:i2:2b",
                      "label": "Ela já registrou que você aceitou.",
                      "reply": "Mas fui chamada e ainda nem disse se posso."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m35:aula-04:i2:2a"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m35:aula-04:i3",
            "competencyIds": [
              "competency:rtg-2026:m35:aula-04"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Ordenação: Lia recusou a conferência da porta por estar ocupada. Como reconstruir a troca de responsável desde o convite inicial?"
            },
            "help": "Caio entra na conversa depois da resposta de Lia.",
            "type": "ordering",
            "feedback": {
              "correct": "Pergunte a Lia se pode conferir a porta. Ouça Lia recusar por estar ocupada.",
              "incorrect": "Redirecione o pedido a Caio. Confirme que Caio aceitou."
            },
            "payload": {
              "prompt": "Lia recusou a conferência da porta por estar ocupada. Como reconstruir a troca de responsável desde o convite inicial?",
              "items": [
                {
                  "id": "item:rtg-2026:m35:aula-04:i3:2",
                  "label": "Ouça Lia recusar por estar ocupada."
                },
                {
                  "id": "item:rtg-2026:m35:aula-04:i3:3",
                  "label": "Redirecione o pedido a Caio."
                },
                {
                  "id": "item:rtg-2026:m35:aula-04:i3:4",
                  "label": "Confirme que Caio aceitou."
                },
                {
                  "id": "item:rtg-2026:m35:aula-04:i3:1",
                  "label": "Pergunte a Lia se pode conferir a porta."
                }
              ],
              "correctOrder": [
                "item:rtg-2026:m35:aula-04:i3:1",
                "item:rtg-2026:m35:aula-04:i3:2",
                "item:rtg-2026:m35:aula-04:i3:3",
                "item:rtg-2026:m35:aula-04:i3:4"
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m35:aula-04:i4",
            "competencyIds": [
              "competency:rtg-2026:m35:aula-04"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: Na revisão da lista, que falas deixam a tarefa em aberto e quais mostram compromisso ou resultado?"
            },
            "help": "Repare na diferença entre “pode?” e “eu assumo”.",
            "type": "matching",
            "feedback": {
              "correct": "Sem nome nem aceite, o grupo ainda não tem um responsável. Chamar alguém diretamente abre espaço para aceitar ou recusar.",
              "incorrect": "O compromisso em primeira pessoa define quem vai agir. A fala já traz um achado de uma tarefa concluída."
            },
            "payload": {
              "prompt": "Na revisão da lista, que falas deixam a tarefa em aberto e quais mostram compromisso ou resultado?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m35:aula-04:i4:1",
                  "left": "Aviso geral",
                  "right": "Precisamos de alguém para revisar a lista."
                },
                {
                  "id": "pair:rtg-2026:m35:aula-04:i4:2",
                  "left": "Pedido dirigido",
                  "right": "Lia, você pode revisar a lista?"
                },
                {
                  "id": "pair:rtg-2026:m35:aula-04:i4:3",
                  "left": "Aceite",
                  "right": "Eu fico com a revisão da lista."
                },
                {
                  "id": "pair:rtg-2026:m35:aula-04:i4:4",
                  "left": "Retorno final",
                  "right": "Revisei a lista e falta uma série."
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m35:aula-04:i5",
            "competencyIds": [
              "competency:rtg-2026:m35:aula-04"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Caso com decisão: Ao perguntar “Lia, pode revisar a lista?”, que passo Caio dá além de avisar o grupo?"
            },
            "help": "Identifique a pessoa a quem a pergunta foi feita.",
            "type": "case-decision",
            "feedback": {
              "correct": "Lia sabe que é dela que Caio espera uma resposta.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "context": "A lista de séries precisa de revisão antes da troca de turno. Lia ainda não respondeu.",
              "prompt": "Ao perguntar “Lia, pode revisar a lista?”, que passo Caio dá além de avisar o grupo?",
              "options": [
                {
                  "id": "option:rtg-2026:m35:aula-04:i5:a",
                  "label": "Retorno final",
                  "explanation": "Revisar a lista ainda é um convite sem resultado informado."
                },
                {
                  "id": "option:rtg-2026:m35:aula-04:i5:b",
                  "label": "Aceite",
                  "explanation": "A resposta de Lia ainda não veio para firmar compromisso."
                },
                {
                  "id": "option:rtg-2026:m35:aula-04:i5:c",
                  "label": "Aviso geral",
                  "explanation": "O nome de Lia tira a pergunta do âmbito geral."
                },
                {
                  "id": "option:rtg-2026:m35:aula-04:i5:d",
                  "label": "Pedido dirigido",
                  "explanation": "Lia sabe que é dela que Caio espera uma resposta."
                }
              ],
              "correctOptionId": "option:rtg-2026:m35:aula-04:i5:d"
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m35:aula-04:fecho",
          "role": "closing",
          "payload": {
            "title": "Quem ficou responsável?",
            "body": "Antes de sair da sala, saiba quem aceitou a tarefa e quando vai dar o retorno. Se a pessoa recusar, procure outro responsável.",
            "tone": "positive"
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:m35:aula-05",
      "competencyIds": [
        "competency:rtg-2026:m35:aula-05"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m35-v1",
        "sourceIds": [
          "source:rtg-2026:m35:team",
          "source:rtg-2026:m35:check",
          "source:rtg-2026:m35:protection"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m35:aula-05:abertura",
          "role": "hook",
          "payload": {
            "title": "Discordância na sala",
            "body": "Hoje você vai conseguir pedir uma pausa apoiada em uma observação concreta.",
            "dialogue": {
              "setting": "Troca de turno",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "Como interrompo o preparo sem acusar ninguém?"
                },
                {
                  "speaker": "lia",
                  "text": "Comece pelo que está vendo ao lado da mesa."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m35:aula-05:conceito",
          "role": "concept",
          "payload": {
            "title": "Discordância na sala",
            "body": "Ao notar um risco, peça a pausa necessária de imediato. Descreva o que vê, explique a preocupação e proponha uma verificação concreta. Se a equipe não responder, reitere a preocupação e acione a supervisão. Mantenha a pausa enquanto houver risco sem solução. A cena mostra o que procurar antes de uma exposição.",
            "keyPoints": [
              "Descreva o que vê, explique a preocupação e proponha uma verificação concreta.",
              "A cena mostra o que procurar antes de uma exposição."
            ],
            "visual": "sala-com-riscos"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m35:aula-05:i1",
            "competencyIds": [
              "competency:rtg-2026:m35:aula-05"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Diante da porta aberta, Lia pede “Vamos interromper o preparo agora”. O que ela solicita à equipe?"
            },
            "help": "Observe o efeito imediato da fala no trabalho.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "A palavra “agora” pede que a equipe suspenda a ação de imediato.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Diante da porta aberta, Lia pede “Vamos interromper o preparo agora”. O que ela solicita à equipe?",
              "options": [
                {
                  "id": "option:rtg-2026:m35:aula-05:i1:a",
                  "label": "Risco previsto",
                  "explanation": "A porta motivou a fala, mas Lia não descreveu uma consequência possível."
                },
                {
                  "id": "option:rtg-2026:m35:aula-05:i1:b",
                  "label": "Ação proposta",
                  "explanation": "Uma verificação específica viria depois de interromper o preparo."
                },
                {
                  "id": "option:rtg-2026:m35:aula-05:i1:c",
                  "label": "Pausa",
                  "explanation": "A palavra “agora” pede que a equipe suspenda a ação de imediato."
                },
                {
                  "id": "option:rtg-2026:m35:aula-05:i1:d",
                  "label": "Fato visível",
                  "explanation": "A posição da porta é visível, mas a frase pede uma interrupção."
                }
              ],
              "correctOptionId": "option:rtg-2026:m35:aula-05:i1:c"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m35:aula-05:i2",
            "competencyIds": [
              "competency:rtg-2026:m35:aula-05"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: A equipe não respondeu quando Duda apontou o perigo. Como sustentar o alerta sem perder a pausa?"
            },
            "help": "Quem pode ajudar se a primeira tentativa falhar?",
            "type": "conversation",
            "feedback": {
              "correct": "Você manteve a pausa e levou a observação a quem pode intervir.",
              "incorrect": "O primeiro alerta descreve a posição da pessoa. A equipe ainda precisa rever a proteção."
            },
            "payload": {
              "prompt": "A equipe não respondeu quando Duda apontou o perigo. Como sustentar o alerta sem perder a pausa?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m35:aula-05:i2:1",
                  "line": "Ninguém respondeu ao alerta. E agora?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m35:aula-05:i2:1a",
                      "label": "Mantenha a pausa e escale.",
                      "reply": "Vou chamar a supervisão sem retomar o preparo."
                    },
                    {
                      "id": "option:rtg-2026:m35:aula-05:i2:1b",
                      "label": "Retome a tarefa e discuta o risco no fim do turno.",
                      "reply": "O silêncio deixa o risco sem solução durante o preparo."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m35:aula-05:i2:1a"
                },
                {
                  "id": "turn:rtg-2026:m35:aula-05:i2:2",
                  "line": "Eu disse que vi uma pessoa junto à mesa. Que parte do alerta já dei?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m35:aula-05:i2:2a",
                      "label": "Você já previu o risco da exposição.",
                      "reply": "Eu ainda não contei o que pode acontecer com essa pessoa."
                    },
                    {
                      "id": "option:rtg-2026:m35:aula-05:i2:2b",
                      "label": "Você descreveu o que viu.",
                      "reply": "A posição é um fato visível que outra pessoa pode conferir."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m35:aula-05:i2:2b"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m35:aula-05:i3",
            "competencyIds": [
              "competency:rtg-2026:m35:aula-05"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: Na sala de raios X, que função tem cada fala sobre a pessoa ao lado da mesa?"
            },
            "help": "Separe o que todos podem ver do que pode acontecer.",
            "type": "matching",
            "feedback": {
              "correct": "Descreva o que vê, explique a preocupação e proponha uma verificação concreta.",
              "incorrect": "A cena mostra o que procurar antes de uma exposição."
            },
            "payload": {
              "prompt": "Na sala de raios X, que função tem cada fala sobre a pessoa ao lado da mesa?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m35:aula-05:i3:1",
                  "left": "Pausa",
                  "right": "Vamos interromper o preparo agora."
                },
                {
                  "id": "pair:rtg-2026:m35:aula-05:i3:2",
                  "left": "Fato visível",
                  "right": "Vejo uma pessoa junto à mesa."
                },
                {
                  "id": "pair:rtg-2026:m35:aula-05:i3:3",
                  "left": "Risco previsto",
                  "right": "Essa pessoa pode receber radiação espalhada."
                },
                {
                  "id": "pair:rtg-2026:m35:aula-05:i3:4",
                  "left": "Ação proposta",
                  "right": "Vamos revisar a proteção com a supervisão."
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m35:aula-05:i4",
            "competencyIds": [
              "competency:rtg-2026:m35:aula-05"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Encontre os riscos: O acompanhante pode sair da sala. Que pontos da cena exigem interromper o preparo e revisar a proteção antes de expor?"
            },
            "help": "Siga a luz do campo e examine as barreiras em volta da mesa.",
            "type": "risk-hunt",
            "feedback": {
              "correct": "A porta, o campo e a permanência do acompanhante pedem revisão.",
              "incorrect": "Observe a passagem para o corredor, o tamanho do campo e quem fica sem barreira."
            },
            "payload": {
              "prompt": "O acompanhante pode sair da sala. Que pontos da cena exigem interromper o preparo e revisar a proteção antes de expor?",
              "imageRef": "diagram:sala-com-riscos",
              "regions": [
                {
                  "id": "region:rtg-2026:m35:aula-05:i4:1",
                  "label": "Porta aberta",
                  "x": 0.02,
                  "y": 0.08,
                  "width": 0.15,
                  "height": 0.82,
                  "explanation": "Com a porta aberta, o corredor perde essa barreira. Peça o fechamento antes da exposição."
                },
                {
                  "id": "region:rtg-2026:m35:aula-05:i4:2",
                  "label": "Pessoa atrás do biombo",
                  "x": 0.7,
                  "y": 0.43,
                  "width": 0.17,
                  "height": 0.47,
                  "explanation": "O biombo separa o operador da área de espalhamento direto da mesa."
                },
                {
                  "id": "region:rtg-2026:m35:aula-05:i4:3",
                  "label": "Campo de luz",
                  "x": 0.18,
                  "y": 0.26,
                  "width": 0.33,
                  "height": 0.4,
                  "explanation": "A luz ultrapassa a pequena região de interesse. Peça revisão da colimação."
                },
                {
                  "id": "region:rtg-2026:m35:aula-05:i4:4",
                  "label": "Acompanhante",
                  "x": 0.56,
                  "y": 0.45,
                  "width": 0.1,
                  "height": 0.45,
                  "explanation": "Ao lado da mesa há exposição desnecessária ao espalhamento. Combine a saída antes de prosseguir."
                },
                {
                  "id": "region:rtg-2026:m35:aula-05:i4:5",
                  "label": "Avental guardado",
                  "x": 0.85,
                  "y": 0.17,
                  "width": 0.11,
                  "height": 0.24,
                  "explanation": "O avental no suporte está guardado. A pessoa junto à mesa é que exige atenção."
                }
              ],
              "riskRegionIds": [
                "region:rtg-2026:m35:aula-05:i4:1",
                "region:rtg-2026:m35:aula-05:i4:3",
                "region:rtg-2026:m35:aula-05:i4:4"
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m35:aula-05:i5",
            "competencyIds": [
              "competency:rtg-2026:m35:aula-05"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Ordenação: Se ninguém responder ao alerta na sala, em que ordem agir desde a pausa até envolver a supervisão?"
            },
            "help": "Uma segunda tentativa deve ocorrer com o trabalho ainda parado.",
            "type": "ordering",
            "feedback": {
              "correct": "Peça uma pausa imediata. Explique o risco observado.",
              "incorrect": "Sem resposta, reitere a preocupação. Se o silêncio persistir, acione a supervisão."
            },
            "payload": {
              "prompt": "Se ninguém responder ao alerta na sala, em que ordem agir desde a pausa até envolver a supervisão?",
              "items": [
                {
                  "id": "item:rtg-2026:m35:aula-05:i5:4",
                  "label": "Se o silêncio persistir, acione a supervisão."
                },
                {
                  "id": "item:rtg-2026:m35:aula-05:i5:3",
                  "label": "Sem resposta, reitere a preocupação."
                },
                {
                  "id": "item:rtg-2026:m35:aula-05:i5:1",
                  "label": "Peça uma pausa imediata."
                },
                {
                  "id": "item:rtg-2026:m35:aula-05:i5:2",
                  "label": "Explique o risco observado."
                }
              ],
              "correctOrder": [
                "item:rtg-2026:m35:aula-05:i5:1",
                "item:rtg-2026:m35:aula-05:i5:2",
                "item:rtg-2026:m35:aula-05:i5:3",
                "item:rtg-2026:m35:aula-05:i5:4"
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m35:aula-05:fecho",
          "role": "closing",
          "payload": {
            "title": "Discordância na sala",
            "body": "Peça a pausa, descreva o fato e diga qual risco preocupa você. Se o alerta ficar sem resposta, mantenha a pausa e procure a supervisão.",
            "tone": "positive"
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:m35:aula-06",
      "competencyIds": [
        "competency:rtg-2026:m35:aula-06"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m35-v1",
        "sourceIds": [
          "source:rtg-2026:m35:team",
          "source:rtg-2026:m35:check"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m35:aula-06:abertura",
          "role": "hook",
          "payload": {
            "title": "Reunião antes do turno",
            "body": "Hoje você vai conseguir distribuir funções e combinar uma alternativa para uma falha.",
            "dialogue": {
              "setting": "Troca de turno",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "Se o arquivo parar, quem avisa a equipe?"
                },
                {
                  "speaker": "lia",
                  "text": "Vamos simular uma falha antes de distribuir os postos."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m35:aula-06:conceito",
          "role": "concept",
          "payload": {
            "title": "Reunião antes do turno",
            "body": "Antes do turno, trace o fluxo do pedido ao arquivo. Declare a meta comum, distribua funções e combine um sinal observável para mudar de plano. Defina a resposta à falha e peça aos responsáveis que repitam o combinado. Reúna a equipe de novo quando as condições mudarem.",
            "keyPoints": [
              "Declare a meta comum, distribua funções e combine um sinal observável para mudar de plano.",
              "Reúna a equipe de novo quando as condições mudarem."
            ],
            "visual": "fluxo-ris-pacs"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m35:aula-06:i1",
            "competencyIds": [
              "competency:rtg-2026:m35:aula-06"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: A equipe abre o turno com “Queremos rastrear cada série até o destino”. O que acaba de definir?"
            },
            "help": "A frase fala do resultado de todos ou da tarefa de alguém?",
            "type": "multiple-choice",
            "feedback": {
              "correct": "Todos compartilham o resultado esperado de acompanhar cada série.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "A equipe abre o turno com “Queremos rastrear cada série até o destino”. O que acaba de definir?",
              "options": [
                {
                  "id": "option:rtg-2026:m35:aula-06:i1:a",
                  "label": "Sinal de ação",
                  "explanation": "Rastrear as séries é a intenção permanente, não um aviso de falha."
                },
                {
                  "id": "option:rtg-2026:m35:aula-06:i1:b",
                  "label": "Papel na equipe",
                  "explanation": "A frase não nomeia quem acompanhará os envios."
                },
                {
                  "id": "option:rtg-2026:m35:aula-06:i1:c",
                  "label": "Plano B",
                  "explanation": "Ainda falta definir a resposta se a fila parar."
                },
                {
                  "id": "option:rtg-2026:m35:aula-06:i1:d",
                  "label": "Meta comum",
                  "explanation": "Todos compartilham o resultado esperado de acompanhar cada série."
                }
              ],
              "correctOptionId": "option:rtg-2026:m35:aula-06:i1:d"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m35:aula-06:i2",
            "competencyIds": [
              "competency:rtg-2026:m35:aula-06"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Duda sabe a meta do turno, mas o arquivo pode parar. Como completar o plano antes do primeiro exame?"
            },
            "help": "Combine quem vigia a fila e quando mudar de plano.",
            "type": "conversation",
            "feedback": {
              "correct": "O turno começa com alguém acompanhando a fila e uma alternativa definida.",
              "incorrect": "Sem combinar as funções, o alerta pode chegar sem que alguém o acompanhe."
            },
            "payload": {
              "prompt": "Duda sabe a meta do turno, mas o arquivo pode parar. Como completar o plano antes do primeiro exame?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m35:aula-06:i2:1",
                  "line": "Definimos a meta. Já basta?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m35:aula-06:i2:1a",
                      "label": "Deixe as funções para decidir depois que ocorrer uma falha.",
                      "reply": "Na hora da falha, podemos ficar todos esperando alguém agir."
                    },
                    {
                      "id": "option:rtg-2026:m35:aula-06:i2:1b",
                      "label": "Defina funções e plano alternativo.",
                      "reply": "Vou pedir a cada colega que repita sua parte."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m35:aula-06:i2:1b"
                },
                {
                  "id": "turn:rtg-2026:m35:aula-06:i2:2",
                  "line": "Se Caio acompanha a fila de envios, o que já ficou definido para ele?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m35:aula-06:i2:2a",
                      "label": "Ele sabe qual é sua função.",
                      "reply": "A frase associa a tarefa de rotina a uma pessoa definida."
                    },
                    {
                      "id": "option:rtg-2026:m35:aula-06:i2:2b",
                      "label": "Ele já recebeu o sinal de falha.",
                      "reply": "Mas ainda não apareceu nenhum alerta no painel."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m35:aula-06:i2:2a"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m35:aula-06:i3",
            "competencyIds": [
              "competency:rtg-2026:m35:aula-06"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Ordenação: Lia quer terminar a reunião ouvindo a equipe repetir o plano. Como organizar a conversa desde a meta de rastreio?"
            },
            "help": "Defina o que será vigiado antes de combinar a reação à falha.",
            "type": "ordering",
            "feedback": {
              "correct": "Defina a meta de acompanhar cada série. Atribua a vigilância da fila.",
              "incorrect": "Combine como reagir ao aviso de falha. Peça que repitam o plano combinado."
            },
            "payload": {
              "prompt": "Lia quer terminar a reunião ouvindo a equipe repetir o plano. Como organizar a conversa desde a meta de rastreio?",
              "items": [
                {
                  "id": "item:rtg-2026:m35:aula-06:i3:1",
                  "label": "Defina a meta de acompanhar cada série."
                },
                {
                  "id": "item:rtg-2026:m35:aula-06:i3:3",
                  "label": "Combine como reagir ao aviso de falha."
                },
                {
                  "id": "item:rtg-2026:m35:aula-06:i3:4",
                  "label": "Peça que repitam o plano combinado."
                },
                {
                  "id": "item:rtg-2026:m35:aula-06:i3:2",
                  "label": "Atribua a vigilância da fila."
                }
              ],
              "correctOrder": [
                "item:rtg-2026:m35:aula-06:i3:1",
                "item:rtg-2026:m35:aula-06:i3:2",
                "item:rtg-2026:m35:aula-06:i3:3",
                "item:rtg-2026:m35:aula-06:i3:4"
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m35:aula-06:i4",
            "competencyIds": [
              "competency:rtg-2026:m35:aula-06"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: No plano para manter o corredor livre, como cada fala ajuda a equipe a se organizar?"
            },
            "help": "Uma passagem bloqueada é um sinal para agir, e a rota alternativa é uma resposta.",
            "type": "matching",
            "feedback": {
              "correct": "O objetivo expressa o resultado coletivo desejado. Uma pessoa fica encarregada da vigilância de rotina.",
              "incorrect": "A mudança observável é o sinal para rever o plano. A ação condicional indica como responder ao problema."
            },
            "payload": {
              "prompt": "No plano para manter o corredor livre, como cada fala ajuda a equipe a se organizar?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m35:aula-06:i4:1",
                  "left": "Meta comum",
                  "right": "Queremos manter o corredor livre."
                },
                {
                  "id": "pair:rtg-2026:m35:aula-06:i4:2",
                  "left": "Papel na equipe",
                  "right": "Duda acompanha a circulação no corredor."
                },
                {
                  "id": "pair:rtg-2026:m35:aula-06:i4:3",
                  "left": "Sinal de ação",
                  "right": "A passagem ficou bloqueada."
                },
                {
                  "id": "pair:rtg-2026:m35:aula-06:i4:4",
                  "left": "Plano B",
                  "right": "Se bloquear, Caio aciona a rota alternativa."
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m35:aula-06:i5",
            "competencyIds": [
              "competency:rtg-2026:m35:aula-06"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Caso com decisão: Ao anunciar que Duda acompanha a circulação no corredor, o que Lia especificou para o turno?"
            },
            "help": "Repare na ligação entre um nome e uma atividade habitual.",
            "type": "case-decision",
            "feedback": {
              "correct": "Duda fica responsável por observar o movimento no corredor.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "context": "O grupo já concordou em manter a passagem livre. Agora cada colega precisa saber sua parte.",
              "prompt": "Ao anunciar que Duda acompanha a circulação no corredor, o que Lia especificou para o turno?",
              "options": [
                {
                  "id": "option:rtg-2026:m35:aula-06:i5:a",
                  "label": "Plano B",
                  "explanation": "A circulação habitual é acompanhada antes de ser preciso mudar de rota."
                },
                {
                  "id": "option:rtg-2026:m35:aula-06:i5:b",
                  "label": "Papel na equipe",
                  "explanation": "Duda fica responsável por observar o movimento no corredor."
                },
                {
                  "id": "option:rtg-2026:m35:aula-06:i5:c",
                  "label": "Meta comum",
                  "explanation": "O grupo já tinha combinado a meta antes de indicar Duda."
                },
                {
                  "id": "option:rtg-2026:m35:aula-06:i5:d",
                  "label": "Sinal de ação",
                  "explanation": "A frase não relata nenhum bloqueio que exija mudar o plano."
                }
              ],
              "correctOptionId": "option:rtg-2026:m35:aula-06:i5:b"
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m35:aula-06:fecho",
          "role": "closing",
          "payload": {
            "title": "Reunião antes do turno",
            "body": "Termine a reunião ouvindo cada colega explicar sua tarefa e o sinal para mudar de plano. Assim dá tempo de esclarecer dúvidas antes da falha.",
            "tone": "positive"
          }
        }
      ]
    }
  ],
  "checkpoint": {
    "id": "checkpoint:rtg-2026:m35",
    "targetScoreBasisPoints": 8000,
    "items": [
      {
        "id": "checkpoint-item:rtg-2026:m35:aula-01:c1",
        "competencyIds": [
          "competency:rtg-2026:m35:aula-01"
        ],
        "prompt": "A reunião começou enquanto Duda ainda conferia os dados. Que quebra da rotina ela deve registrar?",
        "options": [
          {
            "id": "option:rtg-2026:m35:aula-01:c1:a",
            "label": "Retomada"
          },
          {
            "id": "option:rtg-2026:m35:aula-01:c1:b",
            "label": "Interrupção"
          },
          {
            "id": "option:rtg-2026:m35:aula-01:c1:c",
            "label": "Leitura"
          },
          {
            "id": "option:rtg-2026:m35:aula-01:c1:d",
            "label": "Comparação"
          }
        ],
        "correctOptionId": "option:rtg-2026:m35:aula-01:c1:b",
        "feedback": {
          "correct": "A reunião desviou Duda antes de terminar a conferência.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m35:team",
          "source:rtg-2026:m35:check",
          "source:rtg-2026:m35:identity"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m35:aula-01:c2",
        "competencyIds": [
          "competency:rtg-2026:m35:aula-01"
        ],
        "prompt": "Ao voltar da pausa, Lia recupera as duas fichas para recomeçar. Em que etapa está?",
        "options": [
          {
            "id": "option:rtg-2026:m35:aula-01:c2:a",
            "label": "Leitura"
          },
          {
            "id": "option:rtg-2026:m35:aula-01:c2:b",
            "label": "Interrupção"
          },
          {
            "id": "option:rtg-2026:m35:aula-01:c2:c",
            "label": "Retomada"
          },
          {
            "id": "option:rtg-2026:m35:aula-01:c2:d",
            "label": "Comparação"
          }
        ],
        "correctOptionId": "option:rtg-2026:m35:aula-01:c2:c",
        "feedback": {
          "correct": "O verbo recomeçar situa Lia de volta à tarefa suspensa.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m35:team",
          "source:rtg-2026:m35:check",
          "source:rtg-2026:m35:identity"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m35:aula-02:c1",
        "competencyIds": [
          "competency:rtg-2026:m35:aula-02"
        ],
        "prompt": "A sala de leitura ainda não acusou recebimento. O que a falta desse comprovante representa para o turno?",
        "options": [
          {
            "id": "option:rtg-2026:m35:aula-02:c1:a",
            "label": "Atribuição"
          },
          {
            "id": "option:rtg-2026:m35:aula-02:c1:b",
            "label": "Resultado"
          },
          {
            "id": "option:rtg-2026:m35:aula-02:c1:c",
            "label": "Pendência"
          },
          {
            "id": "option:rtg-2026:m35:aula-02:c1:d",
            "label": "Saída"
          }
        ],
        "correctOptionId": "option:rtg-2026:m35:aula-02:c1:c",
        "feedback": {
          "correct": "O turno ainda precisa verificar a chegada das imagens.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m35:team",
          "source:rtg-2026:m35:check"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m35:aula-02:c2",
        "competencyIds": [
          "competency:rtg-2026:m35:aula-02"
        ],
        "prompt": "Ao pedir que Duda verifique a outra estação, o que Lia faz com a tarefa?",
        "options": [
          {
            "id": "option:rtg-2026:m35:aula-02:c2:a",
            "label": "Resultado"
          },
          {
            "id": "option:rtg-2026:m35:aula-02:c2:b",
            "label": "Saída"
          },
          {
            "id": "option:rtg-2026:m35:aula-02:c2:c",
            "label": "Pendência"
          },
          {
            "id": "option:rtg-2026:m35:aula-02:c2:d",
            "label": "Atribuição"
          }
        ],
        "correctOptionId": "option:rtg-2026:m35:aula-02:c2:d",
        "feedback": {
          "correct": "Ao nomear Duda e a estação, Lia define quem faz o quê.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m35:team",
          "source:rtg-2026:m35:check"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m35:aula-03:c1",
        "competencyIds": [
          "competency:rtg-2026:m35:aula-03"
        ],
        "prompt": "Duda responde “Entendi que devo conferir a identificação da série”. Que etapa ela acabou de cumprir?",
        "options": [
          {
            "id": "option:rtg-2026:m35:aula-03:c1:a",
            "label": "Confirmação"
          },
          {
            "id": "option:rtg-2026:m35:aula-03:c1:b",
            "label": "Pedido"
          },
          {
            "id": "option:rtg-2026:m35:aula-03:c1:c",
            "label": "Ação feita"
          },
          {
            "id": "option:rtg-2026:m35:aula-03:c1:d",
            "label": "Repetição"
          }
        ],
        "correctOptionId": "option:rtg-2026:m35:aula-03:c1:d",
        "feedback": {
          "correct": "Duda explicita o que entendeu sobre a identificação da série.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m35:team",
          "source:rtg-2026:m35:check"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m35:aula-03:c2",
        "competencyIds": [
          "competency:rtg-2026:m35:aula-03"
        ],
        "prompt": "Quem fez o pedido diz “Foi essa mesma conferência que pedi”. O que essa pessoa acaba de dar à equipe?",
        "options": [
          {
            "id": "option:rtg-2026:m35:aula-03:c2:a",
            "label": "Confirmação"
          },
          {
            "id": "option:rtg-2026:m35:aula-03:c2:b",
            "label": "Ação feita"
          },
          {
            "id": "option:rtg-2026:m35:aula-03:c2:c",
            "label": "Pedido"
          },
          {
            "id": "option:rtg-2026:m35:aula-03:c2:d",
            "label": "Repetição"
          }
        ],
        "correctOptionId": "option:rtg-2026:m35:aula-03:c2:a",
        "feedback": {
          "correct": "O autor do pedido compara o que ouviu com sua intenção e valida a resposta.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m35:team",
          "source:rtg-2026:m35:check"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m35:aula-04:c1",
        "competencyIds": [
          "competency:rtg-2026:m35:aula-04"
        ],
        "prompt": "Quando Lia pergunta “Caio, pode conferir o acesso à sala?”, como ela encaminha a tarefa?",
        "options": [
          {
            "id": "option:rtg-2026:m35:aula-04:c1:a",
            "label": "Pedido dirigido"
          },
          {
            "id": "option:rtg-2026:m35:aula-04:c1:b",
            "label": "Aviso geral"
          },
          {
            "id": "option:rtg-2026:m35:aula-04:c1:c",
            "label": "Aceite"
          },
          {
            "id": "option:rtg-2026:m35:aula-04:c1:d",
            "label": "Retorno final"
          }
        ],
        "correctOptionId": "option:rtg-2026:m35:aula-04:c1:a",
        "feedback": {
          "correct": "Ao citar Caio, Lia escolheu a pessoa a quem pedir a tarefa.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m35:team",
          "source:rtg-2026:m35:check"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m35:aula-04:c2",
        "competencyIds": [
          "competency:rtg-2026:m35:aula-04"
        ],
        "prompt": "Caio responde “Eu assumo a conferência do acesso”. O que já pode ser assinalado na ficha?",
        "options": [
          {
            "id": "option:rtg-2026:m35:aula-04:c2:a",
            "label": "Aviso geral"
          },
          {
            "id": "option:rtg-2026:m35:aula-04:c2:b",
            "label": "Aceite"
          },
          {
            "id": "option:rtg-2026:m35:aula-04:c2:c",
            "label": "Pedido dirigido"
          },
          {
            "id": "option:rtg-2026:m35:aula-04:c2:d",
            "label": "Retorno final"
          }
        ],
        "correctOptionId": "option:rtg-2026:m35:aula-04:c2:b",
        "feedback": {
          "correct": "O compromisso de Caio identifica um responsável pelo acesso.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m35:team",
          "source:rtg-2026:m35:check"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m35:aula-05:c1",
        "competencyIds": [
          "competency:rtg-2026:m35:aula-05"
        ],
        "prompt": "Ao dizer “O cabo atravessa a passagem”, que parte do problema Duda descreve diretamente?",
        "options": [
          {
            "id": "option:rtg-2026:m35:aula-05:c1:a",
            "label": "Ação proposta"
          },
          {
            "id": "option:rtg-2026:m35:aula-05:c1:b",
            "label": "Fato visível"
          },
          {
            "id": "option:rtg-2026:m35:aula-05:c1:c",
            "label": "Pausa"
          },
          {
            "id": "option:rtg-2026:m35:aula-05:c1:d",
            "label": "Risco previsto"
          }
        ],
        "correctOptionId": "option:rtg-2026:m35:aula-05:c1:b",
        "feedback": {
          "correct": "Qualquer colega pode olhar para o chão e conferir a posição.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m35:team",
          "source:rtg-2026:m35:check",
          "source:rtg-2026:m35:protection"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m35:aula-05:c2",
        "competencyIds": [
          "competency:rtg-2026:m35:aula-05"
        ],
        "prompt": "O colega teme que alguém tropece no cabo. O que essa preocupação acrescenta à descrição da sala?",
        "options": [
          {
            "id": "option:rtg-2026:m35:aula-05:c2:a",
            "label": "Pausa"
          },
          {
            "id": "option:rtg-2026:m35:aula-05:c2:b",
            "label": "Ação proposta"
          },
          {
            "id": "option:rtg-2026:m35:aula-05:c2:c",
            "label": "Risco previsto"
          },
          {
            "id": "option:rtg-2026:m35:aula-05:c2:d",
            "label": "Fato visível"
          }
        ],
        "correctOptionId": "option:rtg-2026:m35:aula-05:c2:c",
        "feedback": {
          "correct": "Tropeçar é uma consequência possível da posição do cabo.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m35:team",
          "source:rtg-2026:m35:check",
          "source:rtg-2026:m35:protection"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m35:aula-06:c1",
        "competencyIds": [
          "competency:rtg-2026:m35:aula-06"
        ],
        "prompt": "Na reunião, Caio registra que Lia monitora o painel de avisos. Que parte do plano ele documentou?",
        "options": [
          {
            "id": "option:rtg-2026:m35:aula-06:c1:a",
            "label": "Meta comum"
          },
          {
            "id": "option:rtg-2026:m35:aula-06:c1:b",
            "label": "Sinal de ação"
          },
          {
            "id": "option:rtg-2026:m35:aula-06:c1:c",
            "label": "Papel na equipe"
          },
          {
            "id": "option:rtg-2026:m35:aula-06:c1:d",
            "label": "Plano B"
          }
        ],
        "correctOptionId": "option:rtg-2026:m35:aula-06:c1:c",
        "feedback": {
          "correct": "O nome de Lia fica ligado à vigilância do painel.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m35:team",
          "source:rtg-2026:m35:check"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m35:aula-06:c2",
        "competencyIds": [
          "competency:rtg-2026:m35:aula-06"
        ],
        "prompt": "O painel sinaliza perda de conexão. Se a equipe combinou mudar de fluxo nesse instante, o que o aviso representa?",
        "options": [
          {
            "id": "option:rtg-2026:m35:aula-06:c2:a",
            "label": "Papel na equipe"
          },
          {
            "id": "option:rtg-2026:m35:aula-06:c2:b",
            "label": "Meta comum"
          },
          {
            "id": "option:rtg-2026:m35:aula-06:c2:c",
            "label": "Plano B"
          },
          {
            "id": "option:rtg-2026:m35:aula-06:c2:d",
            "label": "Sinal de ação"
          }
        ],
        "correctOptionId": "option:rtg-2026:m35:aula-06:c2:d",
        "feedback": {
          "correct": "A falha visível marca a hora combinada de mudar de fluxo.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m35:team",
          "source:rtg-2026:m35:check"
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
      "claimId": "interaction:rtg-2026:m35:aula-01:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-01:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-01:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-01:i1:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-01:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-01:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-01:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-01:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m35:aula-01:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-01:i2:1a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-01:i2:1b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "turn:rtg-2026:m35:aula-01:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-01:i2:2a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-01:i2:2b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-01:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-01:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-01:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "item:rtg-2026:m35:aula-01:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "item:rtg-2026:m35:aula-01:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "item:rtg-2026:m35:aula-01:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "item:rtg-2026:m35:aula-01:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-01:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-01:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-01:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-01:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m35:aula-01:i4:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m35:aula-01:i4:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m35:aula-01:i4:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m35:aula-01:i4:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-01:i4:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-01:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-01:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-01:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-01:i5:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-01:i5:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-01:i5:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-01:i5:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-01:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-01:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "step:rtg-2026:m35:aula-01:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "step:rtg-2026:m35:aula-01:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "step:rtg-2026:m35:aula-01:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-01:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-01:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-01:c1:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-01:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-01:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-01:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-01:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-01:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-01:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-01:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-01:c2:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-01:c2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-01:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-01:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-01:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-01:rg:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-01:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-01:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-01:rg:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-01:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-01:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-01:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-01:rt:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-01:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-01:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-01:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-01:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-01:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:identity"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-02:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-02:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-02:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-02:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-02:i1:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-02:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-02:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-02:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m35:aula-02:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-02:i2:1a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-02:i2:1b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m35:aula-02:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-02:i2:2a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-02:i2:2b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-02:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-02:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-02:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "item:rtg-2026:m35:aula-02:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "item:rtg-2026:m35:aula-02:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "item:rtg-2026:m35:aula-02:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "item:rtg-2026:m35:aula-02:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-02:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-02:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-02:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-02:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m35:aula-02:i4:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m35:aula-02:i4:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m35:aula-02:i4:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m35:aula-02:i4:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-02:i4:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-02:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-02:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-02:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-02:i5:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-02:i5:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-02:i5:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-02:i5:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-02:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-02:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "step:rtg-2026:m35:aula-02:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "step:rtg-2026:m35:aula-02:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "step:rtg-2026:m35:aula-02:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-02:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-02:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-02:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-02:c1:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-02:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-02:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-02:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-02:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-02:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-02:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-02:c2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-02:c2:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-02:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-02:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-02:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-02:rg:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-02:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-02:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-02:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-02:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-02:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-02:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-02:rt:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-02:rt:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-02:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-02:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-02:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-02:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-03:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-03:i1:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-03:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-03:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-03:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-03:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-03:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-03:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m35:aula-03:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-03:i2:1a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-03:i2:1b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "turn:rtg-2026:m35:aula-03:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-03:i2:2a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-03:i2:2b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-03:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-03:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-03:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "item:rtg-2026:m35:aula-03:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "item:rtg-2026:m35:aula-03:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "item:rtg-2026:m35:aula-03:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "item:rtg-2026:m35:aula-03:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-03:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-03:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-03:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-03:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m35:aula-03:i4:1",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m35:aula-03:i4:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m35:aula-03:i4:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m35:aula-03:i4:4",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m35:aula-03:i4:5",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m35:aula-03:i4:6",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-03:i4:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-03:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-03:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-03:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "frame:rtg-2026:m35:aula-03:i5:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "frame:rtg-2026:m35:aula-03:i5:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "frame:rtg-2026:m35:aula-03:i5:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-03:i5:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-03:i5:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-03:i5:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-03:i5:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-03:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-03:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "step:rtg-2026:m35:aula-03:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "step:rtg-2026:m35:aula-03:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "step:rtg-2026:m35:aula-03:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-03:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-03:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-03:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-03:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-03:c1:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-03:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-03:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-03:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-03:c2:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-03:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-03:c2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-03:c2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-03:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-03:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-03:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-03:rg:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-03:rg:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-03:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-03:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-03:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-03:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-03:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-03:rt:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-03:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-03:rt:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-03:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-03:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-03:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-04:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-04:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-04:i1:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-04:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-04:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-04:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-04:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-04:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m35:aula-04:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-04:i2:1a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-04:i2:1b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m35:aula-04:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-04:i2:2a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-04:i2:2b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-04:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-04:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-04:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "item:rtg-2026:m35:aula-04:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "item:rtg-2026:m35:aula-04:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "item:rtg-2026:m35:aula-04:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "item:rtg-2026:m35:aula-04:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-04:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-04:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-04:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-04:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m35:aula-04:i4:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m35:aula-04:i4:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m35:aula-04:i4:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m35:aula-04:i4:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-04:i4:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-04:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-04:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-04:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-04:i5:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-04:i5:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-04:i5:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-04:i5:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-04:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-04:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "step:rtg-2026:m35:aula-04:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "step:rtg-2026:m35:aula-04:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "step:rtg-2026:m35:aula-04:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-04:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-04:c1:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-04:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-04:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-04:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-04:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-04:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-04:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-04:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-04:c2:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-04:c2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-04:c2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-04:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-04:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-04:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-04:rg:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-04:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-04:rg:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-04:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-04:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-04:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-04:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-04:rt:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-04:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-04:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-04:rt:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-04:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-04:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-05:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-05:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-05:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-05:i1:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-05:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-05:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-05:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-05:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m35:aula-05:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-05:i2:1a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-05:i2:1b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "turn:rtg-2026:m35:aula-05:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-05:i2:2a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-05:i2:2b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-05:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-05:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-05:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m35:aula-05:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m35:aula-05:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m35:aula-05:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m35:aula-05:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-05:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-05:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-05:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-05:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "region:rtg-2026:m35:aula-05:i4:1",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "region:rtg-2026:m35:aula-05:i4:2",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "region:rtg-2026:m35:aula-05:i4:3",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "region:rtg-2026:m35:aula-05:i4:4",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "region:rtg-2026:m35:aula-05:i4:5",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-05:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-05:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-05:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "item:rtg-2026:m35:aula-05:i5:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "item:rtg-2026:m35:aula-05:i5:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "item:rtg-2026:m35:aula-05:i5:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "item:rtg-2026:m35:aula-05:i5:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-05:i5:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-05:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-05:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "step:rtg-2026:m35:aula-05:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "step:rtg-2026:m35:aula-05:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "step:rtg-2026:m35:aula-05:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-05:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-05:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-05:c1:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-05:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-05:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-05:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-05:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-05:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-05:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-05:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-05:c2:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-05:c2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-05:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-05:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-05:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-05:rg:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-05:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-05:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-05:rg:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-05:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-05:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-05:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-05:rt:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-05:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-05:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-05:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-05:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-05:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check",
        "source:rtg-2026:m35:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-06:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-06:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-06:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-06:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-06:i1:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-06:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-06:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-06:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m35:aula-06:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-06:i2:1a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-06:i2:1b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m35:aula-06:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-06:i2:2a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-06:i2:2b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-06:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-06:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-06:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "item:rtg-2026:m35:aula-06:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "item:rtg-2026:m35:aula-06:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "item:rtg-2026:m35:aula-06:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "item:rtg-2026:m35:aula-06:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-06:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-06:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-06:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-06:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m35:aula-06:i4:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m35:aula-06:i4:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m35:aula-06:i4:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m35:aula-06:i4:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-06:i4:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-06:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-06:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-06:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-06:i5:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-06:i5:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-06:i5:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-06:i5:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-06:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m35:aula-06:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "step:rtg-2026:m35:aula-06:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "step:rtg-2026:m35:aula-06:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "step:rtg-2026:m35:aula-06:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-06:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-06:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-06:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-06:c1:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-06:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-06:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-06:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-06:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-06:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-06:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-06:c2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-06:c2:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-06:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m35:aula-06:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-06:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-06:rg:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-06:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-06:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-06:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-06:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-06:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-06:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-06:rt:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-06:rt:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "option:rtg-2026:m35:aula-06:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m35:aula-06:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-06:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m35:aula-06:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m35:team",
        "source:rtg-2026:m35:check"
      ]
    }
  ],
  "wide": {
    "schemaVersion": 1,
    "namespace": "rtg-2026",
    "recovery": [
      {
        "competencyId": "competency:rtg-2026:m35:aula-01",
        "hook": "Ao conferir a identidade, diferencie leitura, confronto e registro.",
        "guided": {
          "id": "recovery-item:rtg-2026:m35:aula-01:guiada",
          "competencyIds": [
            "competency:rtg-2026:m35:aula-01"
          ],
          "prompt": "Caio confrontou dois identificadores com o pedido. Que operação fez entre as fontes?",
          "options": [
            {
              "id": "option:rtg-2026:m35:aula-01:rg:a",
              "label": "Interrupção"
            },
            {
              "id": "option:rtg-2026:m35:aula-01:rg:b",
              "label": "Retomada"
            },
            {
              "id": "option:rtg-2026:m35:aula-01:rg:c",
              "label": "Leitura"
            },
            {
              "id": "option:rtg-2026:m35:aula-01:rg:d",
              "label": "Comparação"
            }
          ],
          "correctOptionId": "option:rtg-2026:m35:aula-01:rg:d",
          "feedback": {
            "correct": "Caio relacionou os identificadores ao que consta no pedido.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m35:team",
            "source:rtg-2026:m35:check",
            "source:rtg-2026:m35:identity"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m35:aula-01:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m35:aula-01"
          ],
          "prompt": "Na sala móvel, Lia apenas copiou a identificação da tela. Qual etapa isso documenta?",
          "options": [
            {
              "id": "option:rtg-2026:m35:aula-01:rt:a",
              "label": "Leitura"
            },
            {
              "id": "option:rtg-2026:m35:aula-01:rt:b",
              "label": "Interrupção"
            },
            {
              "id": "option:rtg-2026:m35:aula-01:rt:c",
              "label": "Retomada"
            },
            {
              "id": "option:rtg-2026:m35:aula-01:rt:d",
              "label": "Comparação"
            }
          ],
          "correctOptionId": "option:rtg-2026:m35:aula-01:rt:a",
          "feedback": {
            "correct": "Copiar o que está na tela documenta acesso a uma fonte.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m35:team",
            "source:rtg-2026:m35:check",
            "source:rtg-2026:m35:identity"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:m35:aula-02",
        "hook": "Procure a última etapa com evidência, identifique a próxima pendência e combine quem vai verificá-la.",
        "guided": {
          "id": "recovery-item:rtg-2026:m35:aula-02:guiada",
          "competencyIds": [
            "competency:rtg-2026:m35:aula-02"
          ],
          "prompt": "O arquivo confirmou que a série chegou inteira. Que parte da investigação você acaba de receber?",
          "options": [
            {
              "id": "option:rtg-2026:m35:aula-02:rg:a",
              "label": "Resultado"
            },
            {
              "id": "option:rtg-2026:m35:aula-02:rg:b",
              "label": "Atribuição"
            },
            {
              "id": "option:rtg-2026:m35:aula-02:rg:c",
              "label": "Saída"
            },
            {
              "id": "option:rtg-2026:m35:aula-02:rg:d",
              "label": "Pendência"
            }
          ],
          "correctOptionId": "option:rtg-2026:m35:aula-02:rg:a",
          "feedback": {
            "correct": "A confirmação de série completa encerra a dúvida sobre a entrega.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m35:team",
            "source:rtg-2026:m35:check"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m35:aula-02:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m35:aula-02"
          ],
          "prompt": "O histórico de mensagens comprova que o aviso partiu da sala. Qual evento você pode afirmar?",
          "options": [
            {
              "id": "option:rtg-2026:m35:aula-02:rt:a",
              "label": "Pendência"
            },
            {
              "id": "option:rtg-2026:m35:aula-02:rt:b",
              "label": "Saída"
            },
            {
              "id": "option:rtg-2026:m35:aula-02:rt:c",
              "label": "Resultado"
            },
            {
              "id": "option:rtg-2026:m35:aula-02:rt:d",
              "label": "Atribuição"
            }
          ],
          "correctOptionId": "option:rtg-2026:m35:aula-02:rt:b",
          "feedback": {
            "correct": "A marca no histórico identifica a saída da mensagem.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m35:team",
            "source:rtg-2026:m35:check"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:m35:aula-03",
        "hook": "Quem recebe repete a ação e o alvo.",
        "guided": {
          "id": "recovery-item:rtg-2026:m35:aula-03:guiada",
          "competencyIds": [
            "competency:rtg-2026:m35:aula-03"
          ],
          "prompt": "Depois de tocar nos freios, Caio diz “Acabei de verificar”. Que informação essa fala acrescenta?",
          "options": [
            {
              "id": "option:rtg-2026:m35:aula-03:rg:a",
              "label": "Confirmação"
            },
            {
              "id": "option:rtg-2026:m35:aula-03:rg:b",
              "label": "Ação feita"
            },
            {
              "id": "option:rtg-2026:m35:aula-03:rg:c",
              "label": "Repetição"
            },
            {
              "id": "option:rtg-2026:m35:aula-03:rg:d",
              "label": "Pedido"
            }
          ],
          "correctOptionId": "option:rtg-2026:m35:aula-03:rg:b",
          "feedback": {
            "correct": "A expressão “acabei de” situa a verificação no passado imediato.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m35:team",
            "source:rtg-2026:m35:check"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m35:aula-03:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m35:aula-03"
          ],
          "prompt": "Na sala ao lado, Caio abre a conversa com “Lia, verifique a porta”. Qual é a função dessa primeira fala?",
          "options": [
            {
              "id": "option:rtg-2026:m35:aula-03:rt:a",
              "label": "Confirmação"
            },
            {
              "id": "option:rtg-2026:m35:aula-03:rt:b",
              "label": "Repetição"
            },
            {
              "id": "option:rtg-2026:m35:aula-03:rt:c",
              "label": "Pedido"
            },
            {
              "id": "option:rtg-2026:m35:aula-03:rt:d",
              "label": "Ação feita"
            }
          ],
          "correctOptionId": "option:rtg-2026:m35:aula-03:rt:c",
          "feedback": {
            "correct": "Caio indica a destinatária e o objeto da verificação.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m35:team",
            "source:rtg-2026:m35:check"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:m35:aula-04",
        "hook": "Nomeie a pessoa, declare o que falta e aguarde o aceite explícito.",
        "guided": {
          "id": "recovery-item:rtg-2026:m35:aula-04:guiada",
          "competencyIds": [
            "competency:rtg-2026:m35:aula-04"
          ],
          "prompt": "Lia diz que verificou a porta e a encontrou fechada. Qual etapa traz essa condição observada?",
          "options": [
            {
              "id": "option:rtg-2026:m35:aula-04:rg:a",
              "label": "Aceite"
            },
            {
              "id": "option:rtg-2026:m35:aula-04:rg:b",
              "label": "Pedido dirigido"
            },
            {
              "id": "option:rtg-2026:m35:aula-04:rg:c",
              "label": "Retorno final"
            },
            {
              "id": "option:rtg-2026:m35:aula-04:rg:d",
              "label": "Aviso geral"
            }
          ],
          "correctOptionId": "option:rtg-2026:m35:aula-04:rg:c",
          "feedback": {
            "correct": "Saber que a porta está fechada conclui a verificação.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m35:team",
            "source:rtg-2026:m35:check"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m35:aula-04:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m35:aula-04"
          ],
          "prompt": "A equipe recebe “Alguém precisa revisar a lista”. Enquanto ninguém for nomeado, como fica esse aviso?",
          "options": [
            {
              "id": "option:rtg-2026:m35:aula-04:rt:a",
              "label": "Retorno final"
            },
            {
              "id": "option:rtg-2026:m35:aula-04:rt:b",
              "label": "Aceite"
            },
            {
              "id": "option:rtg-2026:m35:aula-04:rt:c",
              "label": "Pedido dirigido"
            },
            {
              "id": "option:rtg-2026:m35:aula-04:rt:d",
              "label": "Aviso geral"
            }
          ],
          "correctOptionId": "option:rtg-2026:m35:aula-04:rt:d",
          "feedback": {
            "correct": "A necessidade chegou ao grupo sem destinatário definido.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m35:team",
            "source:rtg-2026:m35:check"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:m35:aula-05",
        "hook": "Descreva o que vê, explique a preocupação e proponha uma verificação concreta.",
        "guided": {
          "id": "recovery-item:rtg-2026:m35:aula-05:guiada",
          "competencyIds": [
            "competency:rtg-2026:m35:aula-05"
          ],
          "prompt": "Lia sugere revisar a proteção com a supervisão. Que componente do alerta oferece um próximo passo?",
          "options": [
            {
              "id": "option:rtg-2026:m35:aula-05:rg:a",
              "label": "Pausa"
            },
            {
              "id": "option:rtg-2026:m35:aula-05:rg:b",
              "label": "Risco previsto"
            },
            {
              "id": "option:rtg-2026:m35:aula-05:rg:c",
              "label": "Fato visível"
            },
            {
              "id": "option:rtg-2026:m35:aula-05:rg:d",
              "label": "Ação proposta"
            }
          ],
          "correctOptionId": "option:rtg-2026:m35:aula-05:rg:d",
          "feedback": {
            "correct": "Consultar a supervisão é uma forma concreta de revisar a proteção.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m35:team",
            "source:rtg-2026:m35:check",
            "source:rtg-2026:m35:protection"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m35:aula-05:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m35:aula-05"
          ],
          "prompt": "Ao notar a roda solta, Caio diz “Parem a transferência um momento”. O que ele pede antes de explicar a causa?",
          "options": [
            {
              "id": "option:rtg-2026:m35:aula-05:rt:a",
              "label": "Pausa"
            },
            {
              "id": "option:rtg-2026:m35:aula-05:rt:b",
              "label": "Fato visível"
            },
            {
              "id": "option:rtg-2026:m35:aula-05:rt:c",
              "label": "Ação proposta"
            },
            {
              "id": "option:rtg-2026:m35:aula-05:rt:d",
              "label": "Risco previsto"
            }
          ],
          "correctOptionId": "option:rtg-2026:m35:aula-05:rt:a",
          "feedback": {
            "correct": "Caio quer deter o movimento antes de discutir a roda.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m35:team",
            "source:rtg-2026:m35:check",
            "source:rtg-2026:m35:protection"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:m35:aula-06",
        "hook": "Declare a meta comum, distribua funções e combine um sinal observável para mudar de plano.",
        "guided": {
          "id": "recovery-item:rtg-2026:m35:aula-06:guiada",
          "competencyIds": [
            "competency:rtg-2026:m35:aula-06"
          ],
          "prompt": "Quando o arquivo falhar, Lia acionará o fluxo alternativo. Que parte da reunião definiu essa resposta?",
          "options": [
            {
              "id": "option:rtg-2026:m35:aula-06:rg:a",
              "label": "Plano B"
            },
            {
              "id": "option:rtg-2026:m35:aula-06:rg:b",
              "label": "Meta comum"
            },
            {
              "id": "option:rtg-2026:m35:aula-06:rg:c",
              "label": "Papel na equipe"
            },
            {
              "id": "option:rtg-2026:m35:aula-06:rg:d",
              "label": "Sinal de ação"
            }
          ],
          "correctOptionId": "option:rtg-2026:m35:aula-06:rg:a",
          "feedback": {
            "correct": "Ativar o fluxo alternativo é a resposta preparada para a falha.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m35:team",
            "source:rtg-2026:m35:check"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m35:aula-06:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m35:aula-06"
          ],
          "prompt": "No início do plantão todos concordam em manter o corredor livre. O que já compartilham antes de dividir o trabalho?",
          "options": [
            {
              "id": "option:rtg-2026:m35:aula-06:rt:a",
              "label": "Sinal de ação"
            },
            {
              "id": "option:rtg-2026:m35:aula-06:rt:b",
              "label": "Meta comum"
            },
            {
              "id": "option:rtg-2026:m35:aula-06:rt:c",
              "label": "Papel na equipe"
            },
            {
              "id": "option:rtg-2026:m35:aula-06:rt:d",
              "label": "Plano B"
            }
          ],
          "correctOptionId": "option:rtg-2026:m35:aula-06:rt:b",
          "feedback": {
            "correct": "A passagem livre orienta o grupo antes mesmo da distribuição das tarefas.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m35:team",
            "source:rtg-2026:m35:check"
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
      "materialSha256": "452016f02d50de3d43d5cf6be7e5819bfcb1b0b3e88e4300b1ad9a356a2087e6"
    },
    {
      "schemaVersion": 1,
      "gate": "editorial",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "452016f02d50de3d43d5cf6be7e5819bfcb1b0b3e88e4300b1ad9a356a2087e6"
    },
    {
      "schemaVersion": 1,
      "gate": "accessibility",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "452016f02d50de3d43d5cf6be7e5819bfcb1b0b3e88e4300b1ad9a356a2087e6"
    },
    {
      "schemaVersion": 1,
      "gate": "rights",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "452016f02d50de3d43d5cf6be7e5819bfcb1b0b3e88e4300b1ad9a356a2087e6"
    },
    {
      "schemaVersion": 1,
      "gate": "schema",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "452016f02d50de3d43d5cf6be7e5819bfcb1b0b3e88e4300b1ad9a356a2087e6"
    },
    {
      "schemaVersion": 1,
      "gate": "product",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "452016f02d50de3d43d5cf6be7e5819bfcb1b0b3e88e4300b1ad9a356a2087e6"
    }
  ],
  "promotedAt": "2026-11-06T00:00:00.000Z",
  "promotionRef": "ADR-2026-11-05-delegacao-de-decisao-e-producao-ampla"
};
