// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { ProductionBatchV1 } from '../ProductionBatch';

export const RTG_2026_M36: ProductionBatchV1 = {
  "schemaVersion": 1,
  "state": "promoted",
  "batchId": "batch:rtg-2026:m36",
  "materialSha256": "219bd08d7f4d672c4dfaca2e8752fae237c6cce261c3a65aca78d460f5f9c771",
  "trackId": "track:rtg-2026:m36",
  "unitId": "unit:rtg-2026:m36",
  "contentVersion": "rtg-2026-m36-v1",
  "competencyIds": [
    "competency:rtg-2026:m36:aula-01",
    "competency:rtg-2026:m36:aula-02",
    "competency:rtg-2026:m36:aula-03",
    "competency:rtg-2026:m36:aula-04",
    "competency:rtg-2026:m36:aula-05",
    "competency:rtg-2026:m36:aula-06"
  ],
  "sources": [
    {
      "id": "source:rtg-2026:m36:report",
      "title": "Patient safety incident reporting and learning systems",
      "publisher": "WHO",
      "url": "https://tdr.who.int/home/our-work/global-engagement/9789240010338",
      "accessedAt": "2026-12-24",
      "use": "factual-reference",
      "licenseNote": "Consulta factual com exemplos autorais."
    },
    {
      "id": "source:rtg-2026:m36:learn",
      "title": "Patient safety curriculum guide, topics 3, 5–7",
      "publisher": "WHO",
      "url": "https://www.who.int/publications/i/item/9789241501958",
      "accessedAt": "2026-12-24",
      "use": "factual-reference",
      "licenseNote": "Consulta factual com exemplos autorais."
    },
    {
      "id": "source:rtg-2026:m36:protection",
      "title": "Radiation Protection and Safety in Medical Uses of Ionizing Radiation",
      "publisher": "IAEA",
      "url": "https://www-pub.iaea.org/MTCD/Publications/PDF/PUB1775_web.pdf",
      "accessedAt": "2026-12-23",
      "use": "factual-reference",
      "licenseNote": "Consulta factual com exemplos autorais."
    }
  ],
  "activities": [
    {
      "id": "activity:rtg-2026:m36:aula-01",
      "competencyIds": [
        "competency:rtg-2026:m36:aula-01"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m36-v1",
        "sourceIds": [
          "source:rtg-2026:m36:report",
          "source:rtg-2026:m36:learn"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m36:aula-01:abertura",
          "role": "hook",
          "payload": {
            "title": "Uma troca interceptada",
            "body": "Hoje você vai conseguir localizar a barreira que interrompeu uma troca.",
            "dialogue": {
              "setting": "Triagem",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "Abri a ficha vizinha e parei ao conferir a data."
                },
                {
                  "speaker": "lia",
                  "text": "Vamos marcar onde o percurso mudou."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m36:aula-01:conceito",
          "role": "concept",
          "payload": {
            "title": "Uma troca interceptada",
            "body": "Na triagem, uma ficha pode seguir pela fila sem pertencer à pessoa chamada. A conferência que detém a troca antes de atingir a pessoa permite estudar um quase incidente.",
            "keyPoints": [
              "Comparar datas revelou a troca a tempo.",
              "Escolher a linha vizinha muda de quem é a ficha."
            ],
            "visual": "conferencia-de-identidade"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m36:aula-01:i1",
            "competencyIds": [
              "competency:rtg-2026:m36:aula-01"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Na recepção, o pedido ficou retido ao comparar datas. Que barreira funcionou?"
            },
            "help": "Procure o instante em que a diferença apareceu.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "Comparar datas revelou a troca a tempo.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Na recepção, o pedido ficou retido ao comparar datas. Que barreira funcionou?",
              "options": [
                {
                  "id": "option:rtg-2026:m36:aula-01:i1:a",
                  "label": "A conferência",
                  "explanation": "Comparar datas revelou a troca a tempo."
                },
                {
                  "id": "option:rtg-2026:m36:aula-01:i1:b",
                  "label": "A seleção da ficha",
                  "explanation": "O clique inicial abriu o registro vizinho."
                },
                {
                  "id": "option:rtg-2026:m36:aula-01:i1:c",
                  "label": "A disposição da fila",
                  "explanation": "A lista cria uma condição para confusão."
                },
                {
                  "id": "option:rtg-2026:m36:aula-01:i1:d",
                  "label": "O relato",
                  "explanation": "O registro posterior permite rever o episódio."
                }
              ],
              "correctOptionId": "option:rtg-2026:m36:aula-01:i1:a"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m36:aula-01:i2",
            "competencyIds": [
              "competency:rtg-2026:m36:aula-01"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Animação explicativa: Na maquete, onde a peça perde passagem?"
            },
            "help": "Observe a forma do encaixe.",
            "type": "explainer",
            "feedback": {
              "correct": "O teste separa as formas antes da entrega.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Na maquete, onde a peça perde passagem?",
              "videoId": "barreira-na-triagem",
              "question": "Em outra esteira, o que impediria uma peça incompatível de chegar à caixa?",
              "options": [
                {
                  "id": "option:rtg-2026:m36:aula-01:i2:a",
                  "label": "Contar peças",
                  "explanation": "Contar mede volume sem testar o encaixe."
                },
                {
                  "id": "option:rtg-2026:m36:aula-01:i2:b",
                  "label": "Testar o encaixe",
                  "explanation": "O teste separa as formas antes da entrega."
                },
                {
                  "id": "option:rtg-2026:m36:aula-01:i2:c",
                  "label": "Fotografar a chegada",
                  "explanation": "A foto documenta uma entrega já feita."
                },
                {
                  "id": "option:rtg-2026:m36:aula-01:i2:d",
                  "label": "Aumentar a distância",
                  "explanation": "Mais espaço retarda qualquer peça."
                }
              ],
              "correctOptionId": "option:rtg-2026:m36:aula-01:i2:b",
              "steps": [
                {
                  "id": "frame:rtg-2026:m36:aula-01:i2:1",
                  "caption": "Duas peças seguem para a mesma caixa.",
                  "description": "Numa esteira, uma esfera azul está diante de um aro, e um cubo âmbar vem mais atrás. Depois do aro há uma caixa vazia."
                },
                {
                  "id": "frame:rtg-2026:m36:aula-01:i2:2",
                  "caption": "A esfera atravessa o arco.",
                  "description": "A esfera azul está dentro da caixa, depois do aro. O cubo âmbar continua na esteira, antes da abertura."
                },
                {
                  "id": "frame:rtg-2026:m36:aula-01:i2:3",
                  "caption": "Os cantos do cubo ficam retidos.",
                  "description": "O cubo âmbar está encostado no aro. Marcas amarelas destacam os dois cantos de cima, que não cabem na abertura, e a borda do aro brilha em âmbar. A esfera continua na caixa."
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m36:aula-01:i3",
            "competencyIds": [
              "competency:rtg-2026:m36:aula-01"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Como Duda pode contar a troca no plantão?"
            },
            "help": "Localize a pessoa no percurso.",
            "type": "conversation",
            "feedback": {
              "correct": "A pausa antecedeu o contato com o paciente.",
              "incorrect": "Ausência de dano também ocorre quando o evento alcança a pessoa."
            },
            "payload": {
              "prompt": "Como Duda pode contar a troca no plantão?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m36:aula-01:i3:1",
                  "line": "Ninguém recebeu o pedido. Omito?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m36:aula-01:i3:1a",
                      "label": "Apague o episódio.",
                      "reply": "Perdemos o exemplo."
                    },
                    {
                      "id": "option:rtg-2026:m36:aula-01:i3:1b",
                      "label": "Conte a pausa.",
                      "reply": "Vou citar as datas."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m36:aula-01:i3:1b"
                },
                {
                  "id": "turn:rtg-2026:m36:aula-01:i3:2",
                  "line": "Onde termino a história?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m36:aula-01:i3:2a",
                      "label": "Na retenção.",
                      "reply": "Ali a fila parou."
                    },
                    {
                      "id": "option:rtg-2026:m36:aula-01:i3:2b",
                      "label": "Na entrega presumida.",
                      "reply": "Não houve entrega."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m36:aula-01:i3:2a"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m36:aula-01:i4",
            "competencyIds": [
              "competency:rtg-2026:m36:aula-01"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: Que função teve cada parte do episódio da ficha?"
            },
            "help": "Separe a tela da ação do cursor.",
            "type": "matching",
            "feedback": {
              "correct": "Você distinguiu condição, ação, defesa e memória.",
              "incorrect": "A lista aproxima nomes antes de alguém escolher."
            },
            "payload": {
              "prompt": "Que função teve cada parte do episódio da ficha?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m36:aula-01:i4:1",
                  "left": "A seleção da ficha",
                  "right": "introduz a troca"
                },
                {
                  "id": "pair:rtg-2026:m36:aula-01:i4:2",
                  "left": "O relato",
                  "right": "preserva a sequência"
                },
                {
                  "id": "pair:rtg-2026:m36:aula-01:i4:3",
                  "left": "A conferência",
                  "right": "detecta a divergência"
                },
                {
                  "id": "pair:rtg-2026:m36:aula-01:i4:4",
                  "left": "A disposição da fila",
                  "right": "aproxima nomes parecidos"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m36:aula-01:i5",
            "competencyIds": [
              "competency:rtg-2026:m36:aula-01"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Ordenação: Como reconstituir a troca desde a montagem da fila até a reunião?"
            },
            "help": "Comece pela posição dos nomes.",
            "type": "ordering",
            "feedback": {
              "correct": "O registro veio após a detecção da diferença.",
              "incorrect": "O segundo nome já estava ali quando o cursor passou."
            },
            "payload": {
              "prompt": "Como reconstituir a troca desde a montagem da fila até a reunião?",
              "items": [
                {
                  "id": "item:rtg-2026:m36:aula-01:i5:3",
                  "label": "Perceber datas distintas"
                },
                {
                  "id": "item:rtg-2026:m36:aula-01:i5:2",
                  "label": "Abrir a ficha vizinha"
                },
                {
                  "id": "item:rtg-2026:m36:aula-01:i5:1",
                  "label": "Listar nomes semelhantes juntos"
                },
                {
                  "id": "item:rtg-2026:m36:aula-01:i5:4",
                  "label": "Documentar a interrupção"
                }
              ],
              "correctOrder": [
                "item:rtg-2026:m36:aula-01:i5:1",
                "item:rtg-2026:m36:aula-01:i5:2",
                "item:rtg-2026:m36:aula-01:i5:3",
                "item:rtg-2026:m36:aula-01:i5:4"
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m36:aula-01:fecho",
          "role": "closing",
          "payload": {
            "title": "Triagem",
            "body": "Se amanhã a lista mudar, procure de novo a ação que detém o engano antes da entrega.",
            "tone": "positive"
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:m36:aula-02",
      "competencyIds": [
        "competency:rtg-2026:m36:aula-02"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m36-v1",
        "sourceIds": [
          "source:rtg-2026:m36:report",
          "source:rtg-2026:m36:learn"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m36:aula-02:abertura",
          "role": "hook",
          "payload": {
            "title": "O que sabemos?",
            "body": "Hoje você vai conseguir separar observações de hipóteses no relato.",
            "dialogue": {
              "setting": "Revisão da tela",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "Li o aviso duas vezes. Será cansaço?"
                },
                {
                  "speaker": "lia",
                  "text": "O que outra pessoa consegue conferir?"
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m36:aula-02:conceito",
          "role": "concept",
          "payload": {
            "title": "O que sabemos?",
            "body": "A gravação mostra dois avisos, mas o motivo da demora continua em aberto. Marque a hipótese como provisória e procure a evidência que permitiria testá-la.",
            "keyPoints": [
              "A imagem preserva a mensagem visível.",
              "A fadiga é uma explicação que ainda pede evidência."
            ],
            "visual": "fluxo-de-pesquisa"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m36:aula-02:i1",
            "competencyIds": [
              "competency:rtg-2026:m36:aula-02"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Que evidência visual do aviso Lia pode anexar?"
            },
            "help": "Procure a cor na tela.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "A imagem preserva a mensagem visível.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Que evidência visual do aviso Lia pode anexar?",
              "options": [
                {
                  "id": "option:rtg-2026:m36:aula-02:i1:a",
                  "label": "A lacuna",
                  "explanation": "Sem áudio, a conversa fica incerta."
                },
                {
                  "id": "option:rtg-2026:m36:aula-02:i1:b",
                  "label": "A captura",
                  "explanation": "A imagem preserva a mensagem visível."
                },
                {
                  "id": "option:rtg-2026:m36:aula-02:i1:c",
                  "label": "A suspeita",
                  "explanation": "A fadiga ainda precisa ser investigada."
                },
                {
                  "id": "option:rtg-2026:m36:aula-02:i1:d",
                  "label": "O registro de acesso",
                  "explanation": "A trilha digital permite datar o acesso."
                }
              ],
              "correctOptionId": "option:rtg-2026:m36:aula-02:i1:b"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m36:aula-02:i2",
            "competencyIds": [
              "competency:rtg-2026:m36:aula-02"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Como Duda deve descrever a sala barulhenta?"
            },
            "help": "Pense no alcance do microfone.",
            "type": "conversation",
            "feedback": {
              "correct": "O áudio sustenta a presença de ruído.",
              "incorrect": "Ouvir vozes não prova perda de atenção."
            },
            "payload": {
              "prompt": "Como Duda deve descrever a sala barulhenta?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m36:aula-02:i2:1",
                  "line": "Ouço risos. Escrevo o quê?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m36:aula-02:i2:1a",
                      "label": "Houve risos.",
                      "reply": "Achei o trecho."
                    },
                    {
                      "id": "option:rtg-2026:m36:aula-02:i2:1b",
                      "label": "A equipe se distraiu.",
                      "reply": "Não vejo os olhos."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m36:aula-02:i2:1a"
                },
                {
                  "id": "turn:rtg-2026:m36:aula-02:i2:2",
                  "line": "E a distração?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m36:aula-02:i2:2a",
                      "label": "Causa comprovada.",
                      "reply": "Falta ouvir a equipe."
                    },
                    {
                      "id": "option:rtg-2026:m36:aula-02:i2:2b",
                      "label": "A investigar.",
                      "reply": "Vou perguntar."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m36:aula-02:i2:2b"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m36:aula-02:i3",
            "competencyIds": [
              "competency:rtg-2026:m36:aula-02"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Classificação: Que cartões da reunião trazem evidência direta e quais deixam dúvidas?"
            },
            "help": "Há algo que você possa reproduzir?",
            "type": "categorize",
            "feedback": {
              "correct": "A imagem e a entrada são verificáveis.",
              "incorrect": "A lacuna aponta para algo ainda ausente."
            },
            "payload": {
              "prompt": "Que cartões da reunião trazem evidência direta e quais deixam dúvidas?",
              "categories": [
                {
                  "id": "group:rtg-2026:m36:aula-02:i3:a",
                  "label": "Evidência direta"
                },
                {
                  "id": "group:rtg-2026:m36:aula-02:i3:b",
                  "label": "Questão aberta"
                }
              ],
              "items": [
                {
                  "id": "item:rtg-2026:m36:aula-02:i3:2",
                  "label": "A suspeita",
                  "categoryId": "group:rtg-2026:m36:aula-02:i3:b"
                },
                {
                  "id": "item:rtg-2026:m36:aula-02:i3:3",
                  "label": "O registro de acesso",
                  "categoryId": "group:rtg-2026:m36:aula-02:i3:a"
                },
                {
                  "id": "item:rtg-2026:m36:aula-02:i3:1",
                  "label": "A captura",
                  "categoryId": "group:rtg-2026:m36:aula-02:i3:a"
                },
                {
                  "id": "item:rtg-2026:m36:aula-02:i3:4",
                  "label": "A lacuna",
                  "categoryId": "group:rtg-2026:m36:aula-02:i3:b"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m36:aula-02:i4",
            "competencyIds": [
              "competency:rtg-2026:m36:aula-02"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: O que cada anexo ou comentário acrescenta à ata?"
            },
            "help": "Ligue o acesso ao início da sessão.",
            "type": "matching",
            "feedback": {
              "correct": "A ata separa o visível do inferido.",
              "incorrect": "Uma suspeita tenta explicar o que a captura mostra."
            },
            "payload": {
              "prompt": "O que cada anexo ou comentário acrescenta à ata?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m36:aula-02:i4:1",
                  "left": "A lacuna",
                  "right": "limita a análise"
                },
                {
                  "id": "pair:rtg-2026:m36:aula-02:i4:2",
                  "left": "O registro de acesso",
                  "right": "documenta a entrada"
                },
                {
                  "id": "pair:rtg-2026:m36:aula-02:i4:3",
                  "left": "A suspeita",
                  "right": "sugere uma causa"
                },
                {
                  "id": "pair:rtg-2026:m36:aula-02:i4:4",
                  "left": "A captura",
                  "right": "mostra o aviso"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m36:aula-02:i5",
            "competencyIds": [
              "competency:rtg-2026:m36:aula-02"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Completar a frase: Como completar a nota sobre o sono sem afirmar demais?"
            },
            "help": "Busque uma expressão de dúvida.",
            "type": "cloze",
            "feedback": {
              "correct": "A ressalva preserva a incerteza sobre o sono.",
              "incorrect": "A demora admite várias explicações."
            },
            "payload": {
              "prompt": "Como completar a nota sobre o sono sem afirmar demais?",
              "segments": [
                "A sonolência é ",
                " para a demora."
              ],
              "tokens": [
                {
                  "id": "token:rtg-2026:m36:aula-02:i5:3",
                  "label": "um motivo confirmado"
                },
                {
                  "id": "token:rtg-2026:m36:aula-02:i5:2",
                  "label": "a única explicação"
                },
                {
                  "id": "token:rtg-2026:m36:aula-02:i5:1",
                  "label": "uma hipótese"
                }
              ],
              "blanks": [
                {
                  "id": "blank:rtg-2026:m36:aula-02:i5:1",
                  "correctTokenId": "token:rtg-2026:m36:aula-02:i5:1"
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m36:aula-02:fecho",
          "role": "closing",
          "payload": {
            "title": "Revisão da tela",
            "body": "Ao escrever a ata, use uma frase para a observação e outra para a dúvida que a equipe vai investigar.",
            "tone": "positive"
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:m36:aula-03",
      "competencyIds": [
        "competency:rtg-2026:m36:aula-03"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m36-v1",
        "sourceIds": [
          "source:rtg-2026:m36:report",
          "source:rtg-2026:m36:learn"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m36:aula-03:abertura",
          "role": "hook",
          "payload": {
            "title": "Antes e depois do alerta",
            "body": "Hoje você vai conseguir reconstruir uma sequência com um intervalo sem dados.",
            "dialogue": {
              "setting": "Relógio da sala",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "A câmera parou às nove."
                },
                {
                  "speaker": "lia",
                  "text": "Vamos usar os horários do painel."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m36:aula-03:conceito",
          "role": "concept",
          "payload": {
            "title": "Antes e depois do alerta",
            "body": "Antes de combinar duas fontes, confira se usam a mesma referência de tempo. Se a gravação tem uma pausa, delimite o trecho sem atribuir ações a quem estava na sala.",
            "keyPoints": [
              "Horários comparáveis permitem ordenar fatos.",
              "A última imagem válida dá o limite inicial da perda."
            ],
            "visual": "cadeia-de-custodia"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m36:aula-03:i1",
            "competencyIds": [
              "competency:rtg-2026:m36:aula-03"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: O que permite comparar os horários da câmera e do painel?"
            },
            "help": "Confira a referência dos dois relógios.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "Horários comparáveis permitem ordenar fatos.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "O que permite comparar os horários da câmera e do painel?",
              "options": [
                {
                  "id": "option:rtg-2026:m36:aula-03:i1:a",
                  "label": "A retomada do vídeo",
                  "explanation": "A volta da imagem encerra a incerteza visual."
                },
                {
                  "id": "option:rtg-2026:m36:aula-03:i1:b",
                  "label": "O aviso sonoro",
                  "explanation": "O som situa o alerta mesmo sem vídeo."
                },
                {
                  "id": "option:rtg-2026:m36:aula-03:i1:c",
                  "label": "O relógio comum",
                  "explanation": "Horários comparáveis permitem ordenar fatos."
                },
                {
                  "id": "option:rtg-2026:m36:aula-03:i1:d",
                  "label": "O último quadro",
                  "explanation": "A última imagem delimita o início da perda."
                }
              ],
              "correctOptionId": "option:rtg-2026:m36:aula-03:i1:c"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m36:aula-03:i2",
            "competencyIds": [
              "competency:rtg-2026:m36:aula-03"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Completar a frase: Como registrar o trecho perdido durante o apito?"
            },
            "help": "O áudio não mostra as mãos.",
            "type": "cloze",
            "feedback": {
              "correct": "O intervalo fica marcado para investigação.",
              "incorrect": "Um apito não informa quem tocou no painel."
            },
            "payload": {
              "prompt": "Como registrar o trecho perdido durante o apito?",
              "segments": [
                "Durante o apito, o gesto ficou ",
                "."
              ],
              "tokens": [
                {
                  "id": "token:rtg-2026:m36:aula-03:i2:3",
                  "label": "descrito em detalhe"
                },
                {
                  "id": "token:rtg-2026:m36:aula-03:i2:1",
                  "label": "sem imagem"
                },
                {
                  "id": "token:rtg-2026:m36:aula-03:i2:2",
                  "label": "confirmado no vídeo"
                }
              ],
              "blanks": [
                {
                  "id": "blank:rtg-2026:m36:aula-03:i2:1",
                  "correctTokenId": "token:rtg-2026:m36:aula-03:i2:1"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m36:aula-03:i3",
            "competencyIds": [
              "competency:rtg-2026:m36:aula-03"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Ordenação: Como ordenar as notas de uma câmera que falhou durante o alarme?"
            },
            "help": "O apito veio no silêncio visual.",
            "type": "ordering",
            "feedback": {
              "correct": "O som caiu entre a perda e o retorno da imagem.",
              "incorrect": "A revisão só começa com a gravação recuperada."
            },
            "payload": {
              "prompt": "Como ordenar as notas de uma câmera que falhou durante o alarme?",
              "items": [
                {
                  "id": "item:rtg-2026:m36:aula-03:i3:4",
                  "label": "Revisão do vídeo recuperado"
                },
                {
                  "id": "item:rtg-2026:m36:aula-03:i3:3",
                  "label": "Volta da imagem"
                },
                {
                  "id": "item:rtg-2026:m36:aula-03:i3:1",
                  "label": "Congelamento"
                },
                {
                  "id": "item:rtg-2026:m36:aula-03:i3:2",
                  "label": "Apito sem imagem"
                }
              ],
              "correctOrder": [
                "item:rtg-2026:m36:aula-03:i3:1",
                "item:rtg-2026:m36:aula-03:i3:2",
                "item:rtg-2026:m36:aula-03:i3:3",
                "item:rtg-2026:m36:aula-03:i3:4"
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m36:aula-03:i4",
            "competencyIds": [
              "competency:rtg-2026:m36:aula-03"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Duda viu um relógio adiantado. Como conciliar os registros?"
            },
            "help": "Meça a diferença antes de ordenar.",
            "type": "conversation",
            "feedback": {
              "correct": "Preservar a hora original permite conferir o ajuste.",
              "incorrect": "Apagar a leitura antiga impede refazer a conta."
            },
            "payload": {
              "prompt": "Duda viu um relógio adiantado. Como conciliar os registros?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m36:aula-03:i4:1",
                  "line": "Apago a hora antiga?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m36:aula-03:i4:1a",
                      "label": "Substitua pelo ajuste.",
                      "reply": "Perdi o valor inicial."
                    },
                    {
                      "id": "option:rtg-2026:m36:aula-03:i4:1b",
                      "label": "Guarde as duas.",
                      "reply": "Abri outra coluna."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m36:aula-03:i4:1b"
                },
                {
                  "id": "turn:rtg-2026:m36:aula-03:i4:2",
                  "line": "Faltou um minuto. Preencho?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m36:aula-03:i4:2a",
                      "label": "Marque a falta.",
                      "reply": "Deixei a faixa vazia."
                    },
                    {
                      "id": "option:rtg-2026:m36:aula-03:i4:2b",
                      "label": "Repita a cena anterior.",
                      "reply": "Parece uma repetição."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m36:aula-03:i4:2a"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m36:aula-03:i5",
            "competencyIds": [
              "competency:rtg-2026:m36:aula-03"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: Que papel tem cada marco na linha do tempo do alarme?"
            },
            "help": "Identifique os limites do vazio visual.",
            "type": "matching",
            "feedback": {
              "correct": "As bordas do intervalo têm funções opostas.",
              "incorrect": "Um som dentro do intervalo não restaura o vídeo."
            },
            "payload": {
              "prompt": "Que papel tem cada marco na linha do tempo do alarme?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m36:aula-03:i5:1",
                  "left": "A retomada do vídeo",
                  "right": "fecha o intervalo"
                },
                {
                  "id": "pair:rtg-2026:m36:aula-03:i5:2",
                  "left": "O último quadro",
                  "right": "abre a lacuna"
                },
                {
                  "id": "pair:rtg-2026:m36:aula-03:i5:3",
                  "left": "O relógio comum",
                  "right": "alinha as fontes"
                },
                {
                  "id": "pair:rtg-2026:m36:aula-03:i5:4",
                  "left": "O aviso sonoro",
                  "right": "marca um evento"
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m36:aula-03:fecho",
          "role": "closing",
          "payload": {
            "title": "Relógio da sala",
            "body": "Use os dois limites da falha para mostrar onde o registro visual deixa de sustentar a narrativa.",
            "tone": "positive"
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:m36:aula-04",
      "competencyIds": [
        "competency:rtg-2026:m36:aula-04"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m36-v1",
        "sourceIds": [
          "source:rtg-2026:m36:report",
          "source:rtg-2026:m36:learn",
          "source:rtg-2026:m36:protection"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m36:aula-04:abertura",
          "role": "hook",
          "payload": {
            "title": "Além do último gesto",
            "body": "Hoje você vai conseguir relacionar ambiente, tarefa e equipamento na investigação.",
            "dialogue": {
              "setting": "Sala de treino",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "A porta ficou aberta outra vez."
                },
                {
                  "speaker": "lia",
                  "text": "Da bancada dá para ver o corredor?"
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m36:aula-04:conceito",
          "role": "concept",
          "payload": {
            "title": "Além do último gesto",
            "body": "Uma passagem fora do campo de visão pode tornar a conferência difícil mesmo para uma equipe experiente. Observe a tarefa no local e teste como o ambiente e os controles afetam cada etapa.",
            "keyPoints": [
              "A posição da bancada cria um ponto cego.",
              "Atender e vigiar ao mesmo tempo divide a atenção."
            ],
            "visual": "sala-com-riscos"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m36:aula-04:i1",
            "competencyIds": [
              "competency:rtg-2026:m36:aula-04"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Que fator investigar quando uma coluna esconde a porta?"
            },
            "help": "Trace a linha de visão até a saída.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "A posição da bancada cria um ponto cego.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Que fator investigar quando uma coluna esconde a porta?",
              "options": [
                {
                  "id": "option:rtg-2026:m36:aula-04:i1:a",
                  "label": "A tarefa",
                  "explanation": "Dois pedidos simultâneos disputam atenção."
                },
                {
                  "id": "option:rtg-2026:m36:aula-04:i1:b",
                  "label": "A interface",
                  "explanation": "Botões vizinhos facilitam um toque impreciso."
                },
                {
                  "id": "option:rtg-2026:m36:aula-04:i1:c",
                  "label": "O acordo da equipe",
                  "explanation": "Combinar papéis reduz dúvidas sobre a checagem."
                },
                {
                  "id": "option:rtg-2026:m36:aula-04:i1:d",
                  "label": "O ambiente",
                  "explanation": "A posição da bancada cria um ponto cego."
                }
              ],
              "correctOptionId": "option:rtg-2026:m36:aula-04:i1:d"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m36:aula-04:i2",
            "competencyIds": [
              "competency:rtg-2026:m36:aula-04"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Duda atribui a porta aberta à pressa. Como investigar?"
            },
            "help": "Experimente a vista da bancada.",
            "type": "conversation",
            "feedback": {
              "correct": "Reproduzir a posição testa a hipótese visual.",
              "incorrect": "Um palpite sobre pressa deixa o ponto cego intacto."
            },
            "payload": {
              "prompt": "Duda atribui a porta aberta à pressa. Como investigar?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m36:aula-04:i2:1",
                  "line": "De onde observo?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m36:aula-04:i2:1a",
                      "label": "Da bancada.",
                      "reply": "A coluna cobre a maçaneta."
                    },
                    {
                      "id": "option:rtg-2026:m36:aula-04:i2:1b",
                      "label": "Do meio do corredor.",
                      "reply": "Daqui vejo tudo."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m36:aula-04:i2:1a"
                },
                {
                  "id": "turn:rtg-2026:m36:aula-04:i2:2",
                  "line": "E se mudarmos a cadeira?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m36:aula-04:i2:2a",
                      "label": "Encerre a investigação.",
                      "reply": "Falta repetir a tarefa."
                    },
                    {
                      "id": "option:rtg-2026:m36:aula-04:i2:2b",
                      "label": "Teste a vista.",
                      "reply": "Agora vejo a porta."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m36:aula-04:i2:2b"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m36:aula-04:i3",
            "competencyIds": [
              "competency:rtg-2026:m36:aula-04"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Completar a frase: Que fator completa a nota sobre o telefone?"
            },
            "help": "Conte as demandas simultâneas.",
            "type": "cloze",
            "feedback": {
              "correct": "A chamada coincidiu com a vigilância.",
              "incorrect": "A coincidência mostra concorrência entre tarefas."
            },
            "payload": {
              "prompt": "Que fator completa a nota sobre o telefone?",
              "segments": [
                "A ligação durante a ronda criou ",
                "."
              ],
              "tokens": [
                {
                  "id": "token:rtg-2026:m36:aula-04:i3:2",
                  "label": "uma falha mecânica"
                },
                {
                  "id": "token:rtg-2026:m36:aula-04:i3:3",
                  "label": "uma barreira física"
                },
                {
                  "id": "token:rtg-2026:m36:aula-04:i3:1",
                  "label": "atenção dividida"
                }
              ],
              "blanks": [
                {
                  "id": "blank:rtg-2026:m36:aula-04:i3:1",
                  "correctTokenId": "token:rtg-2026:m36:aula-04:i3:1"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m36:aula-04:i4",
            "competencyIds": [
              "competency:rtg-2026:m36:aula-04"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Encontre os riscos: O alvo é pequeno e o acompanhante pode sair. Que riscos na sala exigem rever o preparo antes da exposição?"
            },
            "help": "Siga a luz e procure passagens e pessoas desprotegidas.",
            "type": "risk-hunt",
            "feedback": {
              "correct": "O preparo inclui acesso, campo e posição das pessoas.",
              "incorrect": "O biombo protege quem está atrás dele, mas deixe a mesa livre de presença desnecessária."
            },
            "payload": {
              "prompt": "O alvo é pequeno e o acompanhante pode sair. Que riscos na sala exigem rever o preparo antes da exposição?",
              "imageRef": "diagram:sala-com-riscos",
              "regions": [
                {
                  "id": "region:rtg-2026:m36:aula-04:i4:1",
                  "label": "Porta aberta",
                  "x": 0.02,
                  "y": 0.08,
                  "width": 0.15,
                  "height": 0.82,
                  "explanation": "A abertura compromete a barreira para o corredor."
                },
                {
                  "id": "region:rtg-2026:m36:aula-04:i4:2",
                  "label": "Pessoa atrás do biombo",
                  "x": 0.7,
                  "y": 0.43,
                  "width": 0.17,
                  "height": 0.47,
                  "explanation": "O operador já está atrás da proteção."
                },
                {
                  "id": "region:rtg-2026:m36:aula-04:i4:3",
                  "label": "Campo de luz",
                  "x": 0.18,
                  "y": 0.26,
                  "width": 0.33,
                  "height": 0.4,
                  "explanation": "O campo ultrapassa o alvo pequeno."
                },
                {
                  "id": "region:rtg-2026:m36:aula-04:i4:4",
                  "label": "Acompanhante",
                  "x": 0.56,
                  "y": 0.45,
                  "width": 0.1,
                  "height": 0.45,
                  "explanation": "A pessoa junto à mesa pode aguardar fora."
                },
                {
                  "id": "region:rtg-2026:m36:aula-04:i4:5",
                  "label": "Avental guardado",
                  "x": 0.85,
                  "y": 0.17,
                  "width": 0.11,
                  "height": 0.24,
                  "explanation": "O avental guardado não indica alguém exposto."
                }
              ],
              "riskRegionIds": [
                "region:rtg-2026:m36:aula-04:i4:1",
                "region:rtg-2026:m36:aula-04:i4:3",
                "region:rtg-2026:m36:aula-04:i4:4"
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m36:aula-04:i5",
            "competencyIds": [
              "competency:rtg-2026:m36:aula-04"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: Como ligar cada fator ao efeito visto na simulação da porta?"
            },
            "help": "Separe posição física de divisão de trabalho.",
            "type": "matching",
            "feedback": {
              "correct": "Você localizou quatro pontos para intervir.",
              "incorrect": "A distribuição de papéis depende de uma decisão em grupo."
            },
            "payload": {
              "prompt": "Como ligar cada fator ao efeito visto na simulação da porta?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m36:aula-04:i5:1",
                  "left": "A interface",
                  "right": "aproxima controles"
                },
                {
                  "id": "pair:rtg-2026:m36:aula-04:i5:2",
                  "left": "O ambiente",
                  "right": "limita a visibilidade"
                },
                {
                  "id": "pair:rtg-2026:m36:aula-04:i5:3",
                  "left": "O acordo da equipe",
                  "right": "distribui funções"
                },
                {
                  "id": "pair:rtg-2026:m36:aula-04:i5:4",
                  "left": "A tarefa",
                  "right": "exige atenção dividida"
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m36:aula-04:fecho",
          "role": "closing",
          "payload": {
            "title": "Sala de treino",
            "body": "Teste uma mudança de cada vez para descobrir se melhora a visão da porta ou reduz a disputa por atenção.",
            "tone": "positive"
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:m36:aula-05",
      "competencyIds": [
        "competency:rtg-2026:m36:aula-05"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m36-v1",
        "sourceIds": [
          "source:rtg-2026:m36:report",
          "source:rtg-2026:m36:learn",
          "source:rtg-2026:m36:protection"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m36:aula-05:abertura",
          "role": "hook",
          "payload": {
            "title": "Uma mudança testável",
            "body": "Hoje você vai conseguir escolher uma barreira e medir sua aplicação.",
            "dialogue": {
              "setting": "Reunião de melhoria",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "Colamos uma seta. Funcionou?"
                },
                {
                  "speaker": "lia",
                  "text": "O que mudou na conferência?"
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m36:aula-05:conceito",
          "role": "concept",
          "payload": {
            "title": "Uma mudança testável",
            "body": "Uma equipe testa uma pausa antes de enviar pedidos e conta quantas vezes ela ocorre entre os envios elegíveis. Compare períodos com os mesmos critérios e acompanhe também o tempo de espera.",
            "keyPoints": [
              "Parar cria tempo para comparar os dados.",
              "A base reúne todos os envios em que se esperava pausar."
            ],
            "visual": "ciclo-de-testes"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m36:aula-05:i1",
            "competencyIds": [
              "competency:rtg-2026:m36:aula-05"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Que barreira dá à equipe tempo para revisar a data antes do envio?"
            },
            "help": "Pense no instante anterior ao clique.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "Parar cria tempo para comparar os dados.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Que barreira dá à equipe tempo para revisar a data antes do envio?",
              "options": [
                {
                  "id": "option:rtg-2026:m36:aula-05:i1:a",
                  "label": "A pausa",
                  "explanation": "Parar cria tempo para comparar os dados."
                },
                {
                  "id": "option:rtg-2026:m36:aula-05:i1:b",
                  "label": "O denominador",
                  "explanation": "Todos os envios previstos entram na base."
                },
                {
                  "id": "option:rtg-2026:m36:aula-05:i1:c",
                  "label": "O numerador",
                  "explanation": "Só entram aqui conferências realizadas."
                },
                {
                  "id": "option:rtg-2026:m36:aula-05:i1:d",
                  "label": "O tempo de espera",
                  "explanation": "A fila pode crescer durante o teste."
                }
              ],
              "correctOptionId": "option:rtg-2026:m36:aula-05:i1:a"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m36:aula-05:i2",
            "competencyIds": [
              "competency:rtg-2026:m36:aula-05"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: Que função tem cada parte do teste de pausa?"
            },
            "help": "Procure a base da fração.",
            "type": "matching",
            "feedback": {
              "correct": "A espera mede uma consequência paralela.",
              "incorrect": "Contar pausas exige distinguir oportunidades de ações."
            },
            "payload": {
              "prompt": "Que função tem cada parte do teste de pausa?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m36:aula-05:i2:1",
                  "left": "O denominador",
                  "right": "inclui os elegíveis"
                },
                {
                  "id": "pair:rtg-2026:m36:aula-05:i2:2",
                  "left": "O tempo de espera",
                  "right": "revela possível atraso"
                },
                {
                  "id": "pair:rtg-2026:m36:aula-05:i2:3",
                  "left": "A pausa",
                  "right": "permite conferir"
                },
                {
                  "id": "pair:rtg-2026:m36:aula-05:i2:4",
                  "left": "O numerador",
                  "right": "conta as pausas feitas"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m36:aula-05:i3",
            "competencyIds": [
              "competency:rtg-2026:m36:aula-05"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Marque todas as corretas: Que números da planilha permitem calcular a adesão à pausa?"
            },
            "help": "Monte uma fração de envios.",
            "type": "multi-select",
            "feedback": {
              "correct": "A fração compara pausas feitas e possíveis.",
              "incorrect": "Minutos e cartazes não contam oportunidades."
            },
            "payload": {
              "prompt": "Que números da planilha permitem calcular a adesão à pausa?",
              "options": [
                {
                  "id": "option:rtg-2026:m36:aula-05:i3:a",
                  "label": "Envios elegíveis",
                  "explanation": "Cada envio previsto oferece uma chance."
                },
                {
                  "id": "option:rtg-2026:m36:aula-05:i3:b",
                  "label": "Minutos na fila",
                  "explanation": "Tempo indica atraso potencial."
                },
                {
                  "id": "option:rtg-2026:m36:aula-05:i3:c",
                  "label": "Envios com pausa",
                  "explanation": "Esse grupo cumpriu a etapa."
                },
                {
                  "id": "option:rtg-2026:m36:aula-05:i3:d",
                  "label": "Cartazes na recepção",
                  "explanation": "Um cartaz pode orientar muitos envios."
                }
              ],
              "correctOptionIds": [
                "option:rtg-2026:m36:aula-05:i3:a",
                "option:rtg-2026:m36:aula-05:i3:c"
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m36:aula-05:i4",
            "competencyIds": [
              "competency:rtg-2026:m36:aula-05"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Duda contou mais pausas no turno maior. Como comparar?"
            },
            "help": "O volume também cresceu.",
            "type": "conversation",
            "feedback": {
              "correct": "As proporções levam em conta o movimento.",
              "incorrect": "Totais maiores podem refletir mais envios."
            },
            "payload": {
              "prompt": "Duda contou mais pausas no turno maior. Como comparar?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m36:aula-05:i4:1",
                  "line": "Dobrou a contagem. Melhorou?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m36:aula-05:i4:1a",
                      "label": "Comemore o aumento.",
                      "reply": "Vou anunciar o total."
                    },
                    {
                      "id": "option:rtg-2026:m36:aula-05:i4:1b",
                      "label": "Veja a base.",
                      "reply": "Os pedidos triplicaram."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m36:aula-05:i4:1b"
                },
                {
                  "id": "turn:rtg-2026:m36:aula-05:i4:2",
                  "line": "E a fila?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m36:aula-05:i4:2a",
                      "label": "Meça a espera.",
                      "reply": "Tenho os horários."
                    },
                    {
                      "id": "option:rtg-2026:m36:aula-05:i4:2b",
                      "label": "Ignore durante o piloto.",
                      "reply": "Há gente esperando."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m36:aula-05:i4:2a"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m36:aula-05:i5",
            "competencyIds": [
              "competency:rtg-2026:m36:aula-05"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Ordenação: Como organizar um novo piloto desde a escolha dos envios?"
            },
            "help": "Defina o grupo antes da medição inicial.",
            "type": "ordering",
            "feedback": {
              "correct": "A linha de base precede a intervenção.",
              "incorrect": "Após introduzir a pausa, perde-se o retrato inicial."
            },
            "payload": {
              "prompt": "Como organizar um novo piloto desde a escolha dos envios?",
              "items": [
                {
                  "id": "item:rtg-2026:m36:aula-05:i5:2",
                  "label": "Medir a prática atual"
                },
                {
                  "id": "item:rtg-2026:m36:aula-05:i5:3",
                  "label": "Introduzir a pausa"
                },
                {
                  "id": "item:rtg-2026:m36:aula-05:i5:4",
                  "label": "Comparar com a medida inicial"
                },
                {
                  "id": "item:rtg-2026:m36:aula-05:i5:1",
                  "label": "Definir elegibilidade"
                }
              ],
              "correctOrder": [
                "item:rtg-2026:m36:aula-05:i5:1",
                "item:rtg-2026:m36:aula-05:i5:2",
                "item:rtg-2026:m36:aula-05:i5:3",
                "item:rtg-2026:m36:aula-05:i5:4"
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m36:aula-05:fecho",
          "role": "closing",
          "payload": {
            "title": "Reunião de melhoria",
            "body": "Anote quantos envios pediam a pausa antes de calcular em quantos ela aconteceu.",
            "tone": "positive"
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:m36:aula-06",
      "competencyIds": [
        "competency:rtg-2026:m36:aula-06"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m36-v1",
        "sourceIds": [
          "source:rtg-2026:m36:report",
          "source:rtg-2026:m36:learn",
          "source:rtg-2026:m36:protection"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m36:aula-06:abertura",
          "role": "hook",
          "payload": {
            "title": "Mais relatos, mais risco?",
            "body": "Hoje você vai conseguir interpretar mudanças na quantidade de notificações.",
            "dialogue": {
              "setting": "Painel mensal",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "Recebemos o dobro de relatos."
                },
                {
                  "speaker": "lia",
                  "text": "Quando ficou mais fácil notificar?"
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m36:aula-06:conceito",
          "role": "concept",
          "payload": {
            "title": "Mais relatos, mais risco?",
            "body": "Os registros dependem tanto dos eventos quanto da disposição e da facilidade de relatar. Antes de comparar meses, investigue o volume de trabalho e qualquer mudança no canal de notificação.",
            "keyPoints": [
              "Menos campos reduzem o esforço.",
              "O número de atendimentos muda as oportunidades de ocorrência."
            ],
            "visual": "fluxo-de-pesquisa"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m36:aula-06:i1",
            "competencyIds": [
              "competency:rtg-2026:m36:aula-06"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Que mudança no canal pode explicar mais relatos sem mais eventos?"
            },
            "help": "Procure uma redução de esforço.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "Menos campos reduzem o esforço.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Que mudança no canal pode explicar mais relatos sem mais eventos?",
              "options": [
                {
                  "id": "option:rtg-2026:m36:aula-06:i1:a",
                  "label": "A revisão independente",
                  "explanation": "Uma auditoria observa além do canal."
                },
                {
                  "id": "option:rtg-2026:m36:aula-06:i1:b",
                  "label": "O formulário curto",
                  "explanation": "Menos campos reduzem o esforço."
                },
                {
                  "id": "option:rtg-2026:m36:aula-06:i1:c",
                  "label": "O movimento da sala",
                  "explanation": "Mais atendimentos criam mais oportunidades."
                },
                {
                  "id": "option:rtg-2026:m36:aula-06:i1:d",
                  "label": "A contagem de relatos",
                  "explanation": "O total inclui apenas casos comunicados."
                }
              ],
              "correctOptionId": "option:rtg-2026:m36:aula-06:i1:b"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m36:aula-06:i2",
            "competencyIds": [
              "competency:rtg-2026:m36:aula-06"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Que manchete Duda pode usar após a troca de formulário?"
            },
            "help": "Restrinja o título ao dado medido.",
            "type": "conversation",
            "feedback": {
              "correct": "O título respeita os limites do painel.",
              "incorrect": "O painel não capta episódios silenciados."
            },
            "payload": {
              "prompt": "Que manchete Duda pode usar após a troca de formulário?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m36:aula-06:i2:1",
                  "line": "Escrevo que o risco subiu?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m36:aula-06:i2:1a",
                      "label": "Subiram os relatos.",
                      "reply": "É o eixo do gráfico."
                    },
                    {
                      "id": "option:rtg-2026:m36:aula-06:i2:1b",
                      "label": "Subiu o risco da sala.",
                      "reply": "Não medi o risco."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m36:aula-06:i2:1a"
                },
                {
                  "id": "turn:rtg-2026:m36:aula-06:i2:2",
                  "line": "Cito a troca?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m36:aula-06:i2:2a",
                      "label": "Esconda a alteração.",
                      "reply": "Os meses parecem iguais."
                    },
                    {
                      "id": "option:rtg-2026:m36:aula-06:i2:2b",
                      "label": "Marque a data.",
                      "reply": "Vou traçar uma linha."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m36:aula-06:i2:2b"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m36:aula-06:i3",
            "competencyIds": [
              "competency:rtg-2026:m36:aula-06"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: O que cada elemento do painel mensal ajuda a entender?"
            },
            "help": "Distinga esforço e volume de trabalho.",
            "type": "matching",
            "feedback": {
              "correct": "Uma revisão externa amplia a leitura.",
              "incorrect": "O movimento da sala conta atendimentos, mesmo sem relato."
            },
            "payload": {
              "prompt": "O que cada elemento do painel mensal ajuda a entender?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m36:aula-06:i3:1",
                  "left": "A revisão independente",
                  "right": "oferece outra evidência"
                },
                {
                  "id": "pair:rtg-2026:m36:aula-06:i3:2",
                  "left": "A contagem de relatos",
                  "right": "mede registros"
                },
                {
                  "id": "pair:rtg-2026:m36:aula-06:i3:3",
                  "left": "O movimento da sala",
                  "right": "altera a exposição"
                },
                {
                  "id": "pair:rtg-2026:m36:aula-06:i3:4",
                  "left": "O formulário curto",
                  "right": "facilita o envio"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m36:aula-06:i4",
            "competencyIds": [
              "competency:rtg-2026:m36:aula-06"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Rodada rápida: Que conclusões sobre o boletim resistem à revisão?"
            },
            "help": "Questione o que fica fora do canal.",
            "type": "blitz",
            "feedback": {
              "correct": "Você separou comunicação de ocorrência.",
              "incorrect": "O silêncio também pode esconder dificuldades de acesso."
            },
            "payload": {
              "prompt": "Que conclusões sobre o boletim resistem à revisão?",
              "statements": [
                {
                  "id": "statement:rtg-2026:m36:aula-06:i4:1",
                  "text": "Convém datar mudanças.",
                  "isTrue": true,
                  "explanation": "A data separa condições de coleta."
                },
                {
                  "id": "statement:rtg-2026:m36:aula-06:i4:2",
                  "text": "A soma mede risco real.",
                  "isTrue": false,
                  "explanation": "Faltam eventos omitidos e exposição."
                },
                {
                  "id": "statement:rtg-2026:m36:aula-06:i4:3",
                  "text": "A equipe pode relatar mais.",
                  "isTrue": true,
                  "explanation": "Treinamento pode estimular registros."
                },
                {
                  "id": "statement:rtg-2026:m36:aula-06:i4:4",
                  "text": "O acesso influencia relatos.",
                  "isTrue": true,
                  "explanation": "Uma senha perdida pode impedir o envio."
                },
                {
                  "id": "statement:rtg-2026:m36:aula-06:i4:5",
                  "text": "Todo evento gera ficha.",
                  "isTrue": false,
                  "explanation": "Um episódio pode passar despercebido."
                },
                {
                  "id": "statement:rtg-2026:m36:aula-06:i4:6",
                  "text": "Zero fichas garante segurança.",
                  "isTrue": false,
                  "explanation": "Há eventos sem notificação."
                }
              ],
              "passCount": 5
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m36:aula-06:i5",
            "competencyIds": [
              "competency:rtg-2026:m36:aula-06"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Ordenação: Como preparar a reunião que compara os meses antes e depois do novo canal?"
            },
            "help": "Localize a troca antes de dividir os dados.",
            "type": "ordering",
            "feedback": {
              "correct": "O recorte respeita a mudança de canal.",
              "incorrect": "Uma conclusão antecipada ignora diferenças de volume."
            },
            "payload": {
              "prompt": "Como preparar a reunião que compara os meses antes e depois do novo canal?",
              "items": [
                {
                  "id": "item:rtg-2026:m36:aula-06:i5:2",
                  "label": "Separar meses pela data"
                },
                {
                  "id": "item:rtg-2026:m36:aula-06:i5:1",
                  "label": "Datar a troca"
                },
                {
                  "id": "item:rtg-2026:m36:aula-06:i5:4",
                  "label": "Redigir conclusão com limites"
                },
                {
                  "id": "item:rtg-2026:m36:aula-06:i5:3",
                  "label": "Conferir volume de cada grupo"
                }
              ],
              "correctOrder": [
                "item:rtg-2026:m36:aula-06:i5:1",
                "item:rtg-2026:m36:aula-06:i5:2",
                "item:rtg-2026:m36:aula-06:i5:3",
                "item:rtg-2026:m36:aula-06:i5:4"
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m36:aula-06:fecho",
          "role": "closing",
          "payload": {
            "title": "Painel mensal",
            "body": "Ao apresentar o gráfico, situe a mudança de formulário e explique o que a contagem deixa de fora.",
            "tone": "positive"
          }
        }
      ]
    }
  ],
  "checkpoint": {
    "id": "checkpoint:rtg-2026:m36",
    "targetScoreBasisPoints": 8000,
    "items": [
      {
        "id": "checkpoint-item:rtg-2026:m36:aula-01:c1",
        "competencyIds": [
          "competency:rtg-2026:m36:aula-01"
        ],
        "prompt": "Na fila com dois nomes semelhantes, que ação abriu o prontuário de outra pessoa?",
        "options": [
          {
            "id": "option:rtg-2026:m36:aula-01:c1:a",
            "label": "A disposição da fila"
          },
          {
            "id": "option:rtg-2026:m36:aula-01:c1:b",
            "label": "O relato"
          },
          {
            "id": "option:rtg-2026:m36:aula-01:c1:c",
            "label": "A conferência"
          },
          {
            "id": "option:rtg-2026:m36:aula-01:c1:d",
            "label": "A seleção da ficha"
          }
        ],
        "correctOptionId": "option:rtg-2026:m36:aula-01:c1:d",
        "feedback": {
          "correct": "Escolher a linha vizinha muda de quem é a ficha.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m36:report",
          "source:rtg-2026:m36:learn"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m36:aula-01:c2",
        "competencyIds": [
          "competency:rtg-2026:m36:aula-01"
        ],
        "prompt": "Que detalhe da tela favoreceu um clique na linha vizinha?",
        "options": [
          {
            "id": "option:rtg-2026:m36:aula-01:c2:a",
            "label": "Duas datas de nascimento diferem."
          },
          {
            "id": "option:rtg-2026:m36:aula-01:c2:b",
            "label": "O cursor abre a linha de baixo."
          },
          {
            "id": "option:rtg-2026:m36:aula-01:c2:c",
            "label": "Dois nomes quase iguais ficam juntos."
          },
          {
            "id": "option:rtg-2026:m36:aula-01:c2:d",
            "label": "Lia documenta a pausa e seu motivo."
          }
        ],
        "correctOptionId": "option:rtg-2026:m36:aula-01:c2:c",
        "feedback": {
          "correct": "A disposição da fila aproxima nomes parecidos.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m36:report",
          "source:rtg-2026:m36:learn"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m36:aula-02:c1",
        "competencyIds": [
          "competency:rtg-2026:m36:aula-02"
        ],
        "prompt": "Em que categoria entra a ideia de que houve fadiga?",
        "options": [
          {
            "id": "option:rtg-2026:m36:aula-02:c1:a",
            "label": "A suspeita"
          },
          {
            "id": "option:rtg-2026:m36:aula-02:c1:b",
            "label": "O registro de acesso"
          },
          {
            "id": "option:rtg-2026:m36:aula-02:c1:c",
            "label": "A lacuna"
          },
          {
            "id": "option:rtg-2026:m36:aula-02:c1:d",
            "label": "A captura"
          }
        ],
        "correctOptionId": "option:rtg-2026:m36:aula-02:c1:a",
        "feedback": {
          "correct": "A fadiga é uma explicação que ainda pede evidência.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m36:report",
          "source:rtg-2026:m36:learn"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m36:aula-02:c2",
        "competencyIds": [
          "competency:rtg-2026:m36:aula-02"
        ],
        "prompt": "Qual trecho do diário indica quando alguém entrou no sistema?",
        "options": [
          {
            "id": "option:rtg-2026:m36:aula-02:c2:a",
            "label": "Falta a fala anterior ao aviso."
          },
          {
            "id": "option:rtg-2026:m36:aula-02:c2:b",
            "label": "A tela exibe um alerta amarelo."
          },
          {
            "id": "option:rtg-2026:m36:aula-02:c2:c",
            "label": "Talvez o ruído tenha distraído a equipe."
          },
          {
            "id": "option:rtg-2026:m36:aula-02:c2:d",
            "label": "A sessão começou às oito."
          }
        ],
        "correctOptionId": "option:rtg-2026:m36:aula-02:c2:d",
        "feedback": {
          "correct": "O registro de acesso documenta a entrada.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m36:report",
          "source:rtg-2026:m36:learn"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m36:aula-03:c1",
        "competencyIds": [
          "competency:rtg-2026:m36:aula-03"
        ],
        "prompt": "Que marco inicia o trecho perdido quando a tela congela?",
        "options": [
          {
            "id": "option:rtg-2026:m36:aula-03:c1:a",
            "label": "O relógio comum"
          },
          {
            "id": "option:rtg-2026:m36:aula-03:c1:b",
            "label": "O último quadro"
          },
          {
            "id": "option:rtg-2026:m36:aula-03:c1:c",
            "label": "A retomada do vídeo"
          },
          {
            "id": "option:rtg-2026:m36:aula-03:c1:d",
            "label": "O aviso sonoro"
          }
        ],
        "correctOptionId": "option:rtg-2026:m36:aula-03:c1:b",
        "feedback": {
          "correct": "A última imagem válida dá o limite inicial da perda.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m36:report",
          "source:rtg-2026:m36:learn"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m36:aula-03:c2",
        "competencyIds": [
          "competency:rtg-2026:m36:aula-03"
        ],
        "prompt": "Qual anotação permite fechar a lacuna visual?",
        "options": [
          {
            "id": "option:rtg-2026:m36:aula-03:c2:a",
            "label": "A câmera volta a mostrar a mesa."
          },
          {
            "id": "option:rtg-2026:m36:aula-03:c2:b",
            "label": "O áudio registra um apito breve."
          },
          {
            "id": "option:rtg-2026:m36:aula-03:c2:c",
            "label": "As câmeras usam a hora do painel."
          },
          {
            "id": "option:rtg-2026:m36:aula-03:c2:d",
            "label": "O vídeo congela às nove horas."
          }
        ],
        "correctOptionId": "option:rtg-2026:m36:aula-03:c2:a",
        "feedback": {
          "correct": "A retomada do vídeo fecha o intervalo.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m36:report",
          "source:rtg-2026:m36:learn"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m36:aula-04:c1",
        "competencyIds": [
          "competency:rtg-2026:m36:aula-04"
        ],
        "prompt": "Atender enquanto se vigia a entrada cria que fonte de carga?",
        "options": [
          {
            "id": "option:rtg-2026:m36:aula-04:c1:a",
            "label": "O acordo da equipe"
          },
          {
            "id": "option:rtg-2026:m36:aula-04:c1:b",
            "label": "O ambiente"
          },
          {
            "id": "option:rtg-2026:m36:aula-04:c1:c",
            "label": "A tarefa"
          },
          {
            "id": "option:rtg-2026:m36:aula-04:c1:d",
            "label": "A interface"
          }
        ],
        "correctOptionId": "option:rtg-2026:m36:aula-04:c1:c",
        "feedback": {
          "correct": "Atender e vigiar ao mesmo tempo divide a atenção.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m36:report",
          "source:rtg-2026:m36:learn"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m36:aula-04:c2",
        "competencyIds": [
          "competency:rtg-2026:m36:aula-04"
        ],
        "prompt": "Qual achado aponta para o desenho dos comandos do painel?",
        "options": [
          {
            "id": "option:rtg-2026:m36:aula-04:c2:a",
            "label": "É preciso atender e vigiar a porta."
          },
          {
            "id": "option:rtg-2026:m36:aula-04:c2:b",
            "label": "Duas teclas iguais ficam lado a lado."
          },
          {
            "id": "option:rtg-2026:m36:aula-04:c2:c",
            "label": "Caio assume a porta e Lia atende."
          },
          {
            "id": "option:rtg-2026:m36:aula-04:c2:d",
            "label": "A estante esconde a entrada."
          }
        ],
        "correctOptionId": "option:rtg-2026:m36:aula-04:c2:b",
        "feedback": {
          "correct": "A interface aproxima controles.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m36:report",
          "source:rtg-2026:m36:learn"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m36:aula-05:c1",
        "competencyIds": [
          "competency:rtg-2026:m36:aula-05"
        ],
        "prompt": "Qual parte da fração reúne até os envios sem pausa?",
        "options": [
          {
            "id": "option:rtg-2026:m36:aula-05:c1:a",
            "label": "O numerador"
          },
          {
            "id": "option:rtg-2026:m36:aula-05:c1:b",
            "label": "O tempo de espera"
          },
          {
            "id": "option:rtg-2026:m36:aula-05:c1:c",
            "label": "A pausa"
          },
          {
            "id": "option:rtg-2026:m36:aula-05:c1:d",
            "label": "O denominador"
          }
        ],
        "correctOptionId": "option:rtg-2026:m36:aula-05:c1:d",
        "feedback": {
          "correct": "A base reúne todos os envios em que se esperava pausar.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m36:report",
          "source:rtg-2026:m36:learn",
          "source:rtg-2026:m36:protection"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m36:aula-05:c2",
        "competencyIds": [
          "competency:rtg-2026:m36:aula-05"
        ],
        "prompt": "Que nota fornece a contagem de verificações feitas?",
        "options": [
          {
            "id": "option:rtg-2026:m36:aula-05:c2:a",
            "label": "Lia confere a data antes de enviar."
          },
          {
            "id": "option:rtg-2026:m36:aula-05:c2:b",
            "label": "Houve cem oportunidades de pausar."
          },
          {
            "id": "option:rtg-2026:m36:aula-05:c2:c",
            "label": "Oitenta envios tiveram pausa."
          },
          {
            "id": "option:rtg-2026:m36:aula-05:c2:d",
            "label": "A espera passou de dois para três minutos."
          }
        ],
        "correctOptionId": "option:rtg-2026:m36:aula-05:c2:c",
        "feedback": {
          "correct": "O numerador conta as pausas feitas.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m36:report",
          "source:rtg-2026:m36:learn",
          "source:rtg-2026:m36:protection"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m36:aula-06:c1",
        "competencyIds": [
          "competency:rtg-2026:m36:aula-06"
        ],
        "prompt": "Que fator varia ao ampliar o número de atendimentos?",
        "options": [
          {
            "id": "option:rtg-2026:m36:aula-06:c1:a",
            "label": "O movimento da sala"
          },
          {
            "id": "option:rtg-2026:m36:aula-06:c1:b",
            "label": "A contagem de relatos"
          },
          {
            "id": "option:rtg-2026:m36:aula-06:c1:c",
            "label": "A revisão independente"
          },
          {
            "id": "option:rtg-2026:m36:aula-06:c1:d",
            "label": "O formulário curto"
          }
        ],
        "correctOptionId": "option:rtg-2026:m36:aula-06:c1:a",
        "feedback": {
          "correct": "O número de atendimentos muda as oportunidades de ocorrência.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m36:report",
          "source:rtg-2026:m36:learn",
          "source:rtg-2026:m36:protection"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m36:aula-06:c2",
        "competencyIds": [
          "competency:rtg-2026:m36:aula-06"
        ],
        "prompt": "Que nota descreve apenas notificações recebidas?",
        "options": [
          {
            "id": "option:rtg-2026:m36:aula-06:c2:a",
            "label": "Lia examinou uma amostra de prontuários."
          },
          {
            "id": "option:rtg-2026:m36:aula-06:c2:b",
            "label": "O registro agora cabe em uma tela."
          },
          {
            "id": "option:rtg-2026:m36:aula-06:c2:c",
            "label": "A sala recebeu o dobro de pessoas."
          },
          {
            "id": "option:rtg-2026:m36:aula-06:c2:d",
            "label": "Chegaram doze fichas ao setor."
          }
        ],
        "correctOptionId": "option:rtg-2026:m36:aula-06:c2:d",
        "feedback": {
          "correct": "A contagem de relatos mede registros.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m36:report",
          "source:rtg-2026:m36:learn",
          "source:rtg-2026:m36:protection"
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
      "claimId": "interaction:rtg-2026:m36:aula-01:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-01:i1:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-01:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-01:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-01:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-01:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-01:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-01:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "frame:rtg-2026:m36:aula-01:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "frame:rtg-2026:m36:aula-01:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "frame:rtg-2026:m36:aula-01:i2:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-01:i2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-01:i2:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-01:i2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-01:i2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-01:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-01:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-01:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m36:aula-01:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-01:i3:1a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-01:i3:1b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m36:aula-01:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-01:i3:2a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-01:i3:2b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-01:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-01:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-01:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m36:aula-01:i4:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m36:aula-01:i4:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m36:aula-01:i4:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m36:aula-01:i4:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-01:i4:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-01:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-01:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-01:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "item:rtg-2026:m36:aula-01:i5:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "item:rtg-2026:m36:aula-01:i5:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "item:rtg-2026:m36:aula-01:i5:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "item:rtg-2026:m36:aula-01:i5:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-01:i5:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-01:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-01:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "step:rtg-2026:m36:aula-01:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "step:rtg-2026:m36:aula-01:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "step:rtg-2026:m36:aula-01:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-01:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-01:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-01:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-01:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-01:c1:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-01:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-01:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-01:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-01:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-01:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-01:c2:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-01:c2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-01:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-01:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-01:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-01:rg:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-01:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-01:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-01:rg:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-01:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-01:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-01:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-01:rt:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-01:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-01:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-01:rt:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-01:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-01:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-02:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-02:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-02:i1:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-02:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-02:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-02:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-02:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-02:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m36:aula-02:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-02:i2:1a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-02:i2:1b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "turn:rtg-2026:m36:aula-02:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-02:i2:2a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-02:i2:2b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-02:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-02:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-02:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "group:rtg-2026:m36:aula-02:i3:a",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "group:rtg-2026:m36:aula-02:i3:b",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "item:rtg-2026:m36:aula-02:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "item:rtg-2026:m36:aula-02:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "item:rtg-2026:m36:aula-02:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "item:rtg-2026:m36:aula-02:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-02:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-02:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-02:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-02:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m36:aula-02:i4:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m36:aula-02:i4:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m36:aula-02:i4:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m36:aula-02:i4:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-02:i4:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-02:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-02:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-02:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "blank:rtg-2026:m36:aula-02:i5:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "token:rtg-2026:m36:aula-02:i5:3",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "token:rtg-2026:m36:aula-02:i5:2",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "token:rtg-2026:m36:aula-02:i5:1",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-02:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-02:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "step:rtg-2026:m36:aula-02:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "step:rtg-2026:m36:aula-02:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "step:rtg-2026:m36:aula-02:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-02:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-02:c1:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-02:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-02:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-02:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-02:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-02:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-02:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-02:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-02:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-02:c2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-02:c2:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-02:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-02:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-02:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-02:rg:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-02:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-02:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-02:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-02:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-02:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-02:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-02:rt:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-02:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-02:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-02:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-02:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-02:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-03:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-03:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-03:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-03:i1:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-03:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-03:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-03:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-03:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "blank:rtg-2026:m36:aula-03:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "token:rtg-2026:m36:aula-03:i2:3",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "token:rtg-2026:m36:aula-03:i2:1",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "token:rtg-2026:m36:aula-03:i2:2",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-03:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-03:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-03:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "item:rtg-2026:m36:aula-03:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "item:rtg-2026:m36:aula-03:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "item:rtg-2026:m36:aula-03:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "item:rtg-2026:m36:aula-03:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-03:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-03:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-03:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-03:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m36:aula-03:i4:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-03:i4:1a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-03:i4:1b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m36:aula-03:i4:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-03:i4:2a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-03:i4:2b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-03:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-03:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-03:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m36:aula-03:i5:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m36:aula-03:i5:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m36:aula-03:i5:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m36:aula-03:i5:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-03:i5:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-03:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-03:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "step:rtg-2026:m36:aula-03:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "step:rtg-2026:m36:aula-03:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "step:rtg-2026:m36:aula-03:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-03:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-03:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-03:c1:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-03:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-03:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-03:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-03:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-03:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-03:c2:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-03:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-03:c2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-03:c2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-03:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-03:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-03:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-03:rg:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-03:rg:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-03:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-03:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-03:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-03:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-03:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-03:rt:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-03:rt:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-03:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-03:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-03:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-03:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-04:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-04:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-04:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-04:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-04:i1:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-04:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-04:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-04:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m36:aula-04:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-04:i2:1a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-04:i2:1b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "turn:rtg-2026:m36:aula-04:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-04:i2:2a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-04:i2:2b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-04:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-04:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-04:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "blank:rtg-2026:m36:aula-04:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "token:rtg-2026:m36:aula-04:i3:2",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "token:rtg-2026:m36:aula-04:i3:3",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "token:rtg-2026:m36:aula-04:i3:1",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-04:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-04:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-04:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "region:rtg-2026:m36:aula-04:i4:1",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "region:rtg-2026:m36:aula-04:i4:2",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "region:rtg-2026:m36:aula-04:i4:3",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "region:rtg-2026:m36:aula-04:i4:4",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "region:rtg-2026:m36:aula-04:i4:5",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-04:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-04:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-04:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m36:aula-04:i5:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m36:aula-04:i5:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m36:aula-04:i5:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m36:aula-04:i5:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-04:i5:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-04:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-04:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "step:rtg-2026:m36:aula-04:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "step:rtg-2026:m36:aula-04:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "step:rtg-2026:m36:aula-04:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-04:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-04:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-04:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-04:c1:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-04:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-04:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-04:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-04:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-04:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-04:c2:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-04:c2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-04:c2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-04:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-04:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-04:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-04:rg:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-04:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-04:rg:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-04:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-04:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-04:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-04:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-04:rt:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-04:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-04:rt:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-04:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-04:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-04:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-05:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-05:i1:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-05:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-05:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-05:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-05:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-05:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-05:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m36:aula-05:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m36:aula-05:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m36:aula-05:i2:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m36:aula-05:i2:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-05:i2:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-05:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-05:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-05:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-05:i3:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-05:i3:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-05:i3:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-05:i3:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-05:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-05:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-05:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m36:aula-05:i4:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-05:i4:1a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-05:i4:1b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m36:aula-05:i4:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-05:i4:2a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-05:i4:2b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-05:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-05:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-05:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "item:rtg-2026:m36:aula-05:i5:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "item:rtg-2026:m36:aula-05:i5:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "item:rtg-2026:m36:aula-05:i5:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "item:rtg-2026:m36:aula-05:i5:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-05:i5:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-05:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-05:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "step:rtg-2026:m36:aula-05:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "step:rtg-2026:m36:aula-05:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "step:rtg-2026:m36:aula-05:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-05:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-05:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-05:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-05:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-05:c1:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-05:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-05:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-05:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-05:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-05:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-05:c2:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-05:c2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-05:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-05:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-05:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-05:rg:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-05:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-05:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-05:rg:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-05:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-05:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-05:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-05:rt:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-05:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-05:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-05:rt:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-05:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-05:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-06:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-06:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-06:i1:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-06:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-06:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-06:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-06:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-06:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m36:aula-06:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-06:i2:1a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-06:i2:1b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "turn:rtg-2026:m36:aula-06:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-06:i2:2a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-06:i2:2b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-06:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-06:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-06:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m36:aula-06:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m36:aula-06:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m36:aula-06:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m36:aula-06:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-06:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-06:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-06:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-06:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m36:aula-06:i4:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m36:aula-06:i4:2",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m36:aula-06:i4:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m36:aula-06:i4:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m36:aula-06:i4:5",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m36:aula-06:i4:6",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-06:i4:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-06:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-06:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-06:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "item:rtg-2026:m36:aula-06:i5:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "item:rtg-2026:m36:aula-06:i5:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "item:rtg-2026:m36:aula-06:i5:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "item:rtg-2026:m36:aula-06:i5:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-06:i5:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-06:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m36:aula-06:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "step:rtg-2026:m36:aula-06:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "step:rtg-2026:m36:aula-06:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "step:rtg-2026:m36:aula-06:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-06:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-06:c1:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-06:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-06:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-06:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-06:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-06:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-06:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-06:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-06:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-06:c2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-06:c2:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-06:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m36:aula-06:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-06:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-06:rg:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-06:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-06:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-06:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-06:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-06:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-06:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-06:rt:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "option:rtg-2026:m36:aula-06:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-06:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m36:aula-06:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-06:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m36:aula-06:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m36:report",
        "source:rtg-2026:m36:learn",
        "source:rtg-2026:m36:protection"
      ]
    }
  ],
  "wide": {
    "schemaVersion": 1,
    "namespace": "rtg-2026",
    "recovery": [
      {
        "competencyId": "competency:rtg-2026:m36:aula-01",
        "hook": "Na triagem, uma ficha pode seguir pela fila sem pertencer à pessoa chamada.",
        "guided": {
          "id": "recovery-item:rtg-2026:m36:aula-01:guiada",
          "competencyIds": [
            "competency:rtg-2026:m36:aula-01"
          ],
          "prompt": "Depois da pausa, que ação deixa uma pista para a reunião?",
          "options": [
            {
              "id": "option:rtg-2026:m36:aula-01:rg:a",
              "label": "Duas datas de nascimento diferem."
            },
            {
              "id": "option:rtg-2026:m36:aula-01:rg:b",
              "label": "O cursor abre a linha de baixo."
            },
            {
              "id": "option:rtg-2026:m36:aula-01:rg:c",
              "label": "Dois nomes quase iguais ficam juntos."
            },
            {
              "id": "option:rtg-2026:m36:aula-01:rg:d",
              "label": "Lia documenta a pausa e seu motivo."
            }
          ],
          "correctOptionId": "option:rtg-2026:m36:aula-01:rg:d",
          "feedback": {
            "correct": "O relato preserva a sequência.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m36:report",
            "source:rtg-2026:m36:learn"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m36:aula-01:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m36:aula-01"
          ],
          "prompt": "Na coleta, que papel tem a conferência entre etiqueta e pedido?",
          "options": [
            {
              "id": "option:rtg-2026:m36:aula-01:rt:a",
              "label": "introduz a troca"
            },
            {
              "id": "option:rtg-2026:m36:aula-01:rt:b",
              "label": "aproxima nomes parecidos"
            },
            {
              "id": "option:rtg-2026:m36:aula-01:rt:c",
              "label": "preserva a sequência"
            },
            {
              "id": "option:rtg-2026:m36:aula-01:rt:d",
              "label": "detecta a divergência"
            }
          ],
          "correctOptionId": "option:rtg-2026:m36:aula-01:rt:d",
          "feedback": {
            "correct": "Duas datas de nascimento diferem.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m36:report",
            "source:rtg-2026:m36:learn"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:m36:aula-02",
        "hook": "A gravação mostra dois avisos, mas o motivo da demora continua em aberto.",
        "guided": {
          "id": "recovery-item:rtg-2026:m36:aula-02:guiada",
          "competencyIds": [
            "competency:rtg-2026:m36:aula-02"
          ],
          "prompt": "Com o microfone desligado, o que ficou sem registro?",
          "options": [
            {
              "id": "option:rtg-2026:m36:aula-02:rg:a",
              "label": "Falta a fala anterior ao aviso."
            },
            {
              "id": "option:rtg-2026:m36:aula-02:rg:b",
              "label": "A tela exibe um alerta amarelo."
            },
            {
              "id": "option:rtg-2026:m36:aula-02:rg:c",
              "label": "Talvez o ruído tenha distraído a equipe."
            },
            {
              "id": "option:rtg-2026:m36:aula-02:rg:d",
              "label": "A sessão começou às oito."
            }
          ],
          "correctOptionId": "option:rtg-2026:m36:aula-02:rg:a",
          "feedback": {
            "correct": "A lacuna limita a análise.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m36:report",
            "source:rtg-2026:m36:learn"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m36:aula-02:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m36:aula-02"
          ],
          "prompt": "No painel congelado, que informação a captura preserva?",
          "options": [
            {
              "id": "option:rtg-2026:m36:aula-02:rt:a",
              "label": "mostra o aviso"
            },
            {
              "id": "option:rtg-2026:m36:aula-02:rt:b",
              "label": "sugere uma causa"
            },
            {
              "id": "option:rtg-2026:m36:aula-02:rt:c",
              "label": "documenta a entrada"
            },
            {
              "id": "option:rtg-2026:m36:aula-02:rt:d",
              "label": "limita a análise"
            }
          ],
          "correctOptionId": "option:rtg-2026:m36:aula-02:rt:a",
          "feedback": {
            "correct": "A tela exibe um alerta amarelo.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m36:report",
            "source:rtg-2026:m36:learn"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:m36:aula-03",
        "hook": "Antes de combinar duas fontes, confira se usam a mesma referência de tempo.",
        "guided": {
          "id": "recovery-item:rtg-2026:m36:aula-03:guiada",
          "competencyIds": [
            "competency:rtg-2026:m36:aula-03"
          ],
          "prompt": "Que evidência localiza o alerta durante a falha da câmera?",
          "options": [
            {
              "id": "option:rtg-2026:m36:aula-03:rg:a",
              "label": "A câmera volta a mostrar a mesa."
            },
            {
              "id": "option:rtg-2026:m36:aula-03:rg:b",
              "label": "O áudio registra um apito breve."
            },
            {
              "id": "option:rtg-2026:m36:aula-03:rg:c",
              "label": "As câmeras usam a hora do painel."
            },
            {
              "id": "option:rtg-2026:m36:aula-03:rg:d",
              "label": "O vídeo congela às nove horas."
            }
          ],
          "correctOptionId": "option:rtg-2026:m36:aula-03:rg:b",
          "feedback": {
            "correct": "O aviso sonoro marca um evento.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m36:report",
            "source:rtg-2026:m36:learn"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m36:aula-03:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m36:aula-03"
          ],
          "prompt": "Na revisão de dois vídeos, que função tem o relógio comum?",
          "options": [
            {
              "id": "option:rtg-2026:m36:aula-03:rt:a",
              "label": "marca um evento"
            },
            {
              "id": "option:rtg-2026:m36:aula-03:rt:b",
              "label": "alinha as fontes"
            },
            {
              "id": "option:rtg-2026:m36:aula-03:rt:c",
              "label": "abre a lacuna"
            },
            {
              "id": "option:rtg-2026:m36:aula-03:rt:d",
              "label": "fecha o intervalo"
            }
          ],
          "correctOptionId": "option:rtg-2026:m36:aula-03:rt:b",
          "feedback": {
            "correct": "As câmeras usam a hora do painel.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m36:report",
            "source:rtg-2026:m36:learn"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:m36:aula-04",
        "hook": "Uma passagem fora do campo de visão pode tornar a conferência difícil mesmo para uma equipe experiente.",
        "guided": {
          "id": "recovery-item:rtg-2026:m36:aula-04:guiada",
          "competencyIds": [
            "competency:rtg-2026:m36:aula-04"
          ],
          "prompt": "Que mudança deixa explícito quem observa a entrada?",
          "options": [
            {
              "id": "option:rtg-2026:m36:aula-04:rg:a",
              "label": "É preciso atender e vigiar a porta."
            },
            {
              "id": "option:rtg-2026:m36:aula-04:rg:b",
              "label": "Duas teclas iguais ficam lado a lado."
            },
            {
              "id": "option:rtg-2026:m36:aula-04:rg:c",
              "label": "Caio assume a porta e Lia atende."
            },
            {
              "id": "option:rtg-2026:m36:aula-04:rg:d",
              "label": "A estante esconde a entrada."
            }
          ],
          "correctOptionId": "option:rtg-2026:m36:aula-04:rg:c",
          "feedback": {
            "correct": "O acordo da equipe distribui funções.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m36:report",
            "source:rtg-2026:m36:learn"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m36:aula-04:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m36:aula-04"
          ],
          "prompt": "Quando a divisória cobre a janela, como o ambiente afeta o trabalho?",
          "options": [
            {
              "id": "option:rtg-2026:m36:aula-04:rt:a",
              "label": "aproxima controles"
            },
            {
              "id": "option:rtg-2026:m36:aula-04:rt:b",
              "label": "distribui funções"
            },
            {
              "id": "option:rtg-2026:m36:aula-04:rt:c",
              "label": "limita a visibilidade"
            },
            {
              "id": "option:rtg-2026:m36:aula-04:rt:d",
              "label": "exige atenção dividida"
            }
          ],
          "correctOptionId": "option:rtg-2026:m36:aula-04:rt:c",
          "feedback": {
            "correct": "A estante esconde a entrada.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m36:report",
            "source:rtg-2026:m36:learn"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:m36:aula-05",
        "hook": "Uma equipe testa uma pausa antes de enviar pedidos e conta quantas vezes ela ocorre entre os envios elegíveis.",
        "guided": {
          "id": "recovery-item:rtg-2026:m36:aula-05:guiada",
          "competencyIds": [
            "competency:rtg-2026:m36:aula-05"
          ],
          "prompt": "Qual observação sugere um custo do teste para a fila?",
          "options": [
            {
              "id": "option:rtg-2026:m36:aula-05:rg:a",
              "label": "Lia confere a data antes de enviar."
            },
            {
              "id": "option:rtg-2026:m36:aula-05:rg:b",
              "label": "Houve cem oportunidades de pausar."
            },
            {
              "id": "option:rtg-2026:m36:aula-05:rg:c",
              "label": "Oitenta envios tiveram pausa."
            },
            {
              "id": "option:rtg-2026:m36:aula-05:rg:d",
              "label": "A espera passou de dois para três minutos."
            }
          ],
          "correctOptionId": "option:rtg-2026:m36:aula-05:rg:d",
          "feedback": {
            "correct": "O tempo de espera revela possível atraso.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m36:report",
            "source:rtg-2026:m36:learn",
            "source:rtg-2026:m36:protection"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m36:aula-05:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m36:aula-05"
          ],
          "prompt": "No piloto da recepção, o que a pausa torna possível?",
          "options": [
            {
              "id": "option:rtg-2026:m36:aula-05:rt:a",
              "label": "inclui os elegíveis"
            },
            {
              "id": "option:rtg-2026:m36:aula-05:rt:b",
              "label": "conta as pausas feitas"
            },
            {
              "id": "option:rtg-2026:m36:aula-05:rt:c",
              "label": "revela possível atraso"
            },
            {
              "id": "option:rtg-2026:m36:aula-05:rt:d",
              "label": "permite conferir"
            }
          ],
          "correctOptionId": "option:rtg-2026:m36:aula-05:rt:d",
          "feedback": {
            "correct": "Lia confere a data antes de enviar.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m36:report",
            "source:rtg-2026:m36:learn",
            "source:rtg-2026:m36:protection"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:m36:aula-06",
        "hook": "Os registros dependem tanto dos eventos quanto da disposição e da facilidade de relatar.",
        "guided": {
          "id": "recovery-item:rtg-2026:m36:aula-06:guiada",
          "competencyIds": [
            "competency:rtg-2026:m36:aula-06"
          ],
          "prompt": "O que permite contrastar os relatos com outra fonte?",
          "options": [
            {
              "id": "option:rtg-2026:m36:aula-06:rg:a",
              "label": "Lia examinou uma amostra de prontuários."
            },
            {
              "id": "option:rtg-2026:m36:aula-06:rg:b",
              "label": "O registro agora cabe em uma tela."
            },
            {
              "id": "option:rtg-2026:m36:aula-06:rg:c",
              "label": "A sala recebeu o dobro de pessoas."
            },
            {
              "id": "option:rtg-2026:m36:aula-06:rg:d",
              "label": "Chegaram doze fichas ao setor."
            }
          ],
          "correctOptionId": "option:rtg-2026:m36:aula-06:rg:a",
          "feedback": {
            "correct": "A revisão independente oferece outra evidência.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m36:report",
            "source:rtg-2026:m36:learn",
            "source:rtg-2026:m36:protection"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m36:aula-06:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m36:aula-06"
          ],
          "prompt": "Após a simplificação do painel, que efeito tem o formulário curto?",
          "options": [
            {
              "id": "option:rtg-2026:m36:aula-06:rt:a",
              "label": "facilita o envio"
            },
            {
              "id": "option:rtg-2026:m36:aula-06:rt:b",
              "label": "altera a exposição"
            },
            {
              "id": "option:rtg-2026:m36:aula-06:rt:c",
              "label": "mede registros"
            },
            {
              "id": "option:rtg-2026:m36:aula-06:rt:d",
              "label": "oferece outra evidência"
            }
          ],
          "correctOptionId": "option:rtg-2026:m36:aula-06:rt:a",
          "feedback": {
            "correct": "O registro agora cabe em uma tela.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m36:report",
            "source:rtg-2026:m36:learn",
            "source:rtg-2026:m36:protection"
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
      "materialSha256": "219bd08d7f4d672c4dfaca2e8752fae237c6cce261c3a65aca78d460f5f9c771"
    },
    {
      "schemaVersion": 1,
      "gate": "editorial",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "219bd08d7f4d672c4dfaca2e8752fae237c6cce261c3a65aca78d460f5f9c771"
    },
    {
      "schemaVersion": 1,
      "gate": "accessibility",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "219bd08d7f4d672c4dfaca2e8752fae237c6cce261c3a65aca78d460f5f9c771"
    },
    {
      "schemaVersion": 1,
      "gate": "rights",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "219bd08d7f4d672c4dfaca2e8752fae237c6cce261c3a65aca78d460f5f9c771"
    },
    {
      "schemaVersion": 1,
      "gate": "schema",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "219bd08d7f4d672c4dfaca2e8752fae237c6cce261c3a65aca78d460f5f9c771"
    },
    {
      "schemaVersion": 1,
      "gate": "product",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "219bd08d7f4d672c4dfaca2e8752fae237c6cce261c3a65aca78d460f5f9c771"
    }
  ],
  "promotedAt": "2026-11-06T00:00:00.000Z",
  "promotionRef": "ADR-2026-11-05-delegacao-de-decisao-e-producao-ampla"
};
