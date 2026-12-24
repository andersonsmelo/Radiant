// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { ProductionBatchV1 } from '../ProductionBatch';

export const RTG_2026_M37: ProductionBatchV1 = {
  "schemaVersion": 1,
  "state": "promoted",
  "batchId": "batch:rtg-2026:m37",
  "materialSha256": "bdb583a747514fca57656587391fa7768140cb1b2bc107d7d2646e83de800328",
  "trackId": "track:rtg-2026:m37",
  "unitId": "unit:rtg-2026:m37",
  "contentVersion": "rtg-2026-m37-v1",
  "competencyIds": [
    "competency:rtg-2026:m37:aula-01",
    "competency:rtg-2026:m37:aula-02",
    "competency:rtg-2026:m37:aula-03",
    "competency:rtg-2026:m37:aula-04",
    "competency:rtg-2026:m37:aula-05",
    "competency:rtg-2026:m37:aula-06"
  ],
  "sources": [
    {
      "id": "source:rtg-2026:m37:profile",
      "title": "DICOM PS3.15, Annex E, Attribute Confidentiality Profiles",
      "publisher": "DICOM",
      "url": "https://dicom.nema.org/medical/dicom/2026c/output/chtml/part15/chapter_E.html",
      "accessedAt": "2026-12-24",
      "use": "factual-reference",
      "licenseNote": "Consulta factual com exemplos autorais."
    },
    {
      "id": "source:rtg-2026:m37:options",
      "title": "DICOM PS3.15 E.3, Options",
      "publisher": "DICOM",
      "url": "https://dicom.nema.org/medical/dicom/2026c/output/chtml/part15/sect_E.3.html",
      "accessedAt": "2026-12-24",
      "use": "factual-reference",
      "licenseNote": "Consulta factual com exemplos autorais."
    }
  ],
  "activities": [
    {
      "id": "activity:rtg-2026:m37:aula-01",
      "competencyIds": [
        "competency:rtg-2026:m37:aula-01"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m37-v1",
        "sourceIds": [
          "source:rtg-2026:m37:profile",
          "source:rtg-2026:m37:options"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m37:aula-01:abertura",
          "role": "hook",
          "payload": {
            "title": "Original e derivado",
            "body": "Hoje você vai conseguir escolher onde aplicar a desidentificação.",
            "dialogue": {
              "setting": "Estação de ensino",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "Abri dois arquivos idênticos."
                },
                {
                  "speaker": "lia",
                  "text": "Confira o caminho antes de editar."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m37:aula-01:conceito",
          "role": "concept",
          "payload": {
            "title": "Original e derivado",
            "body": "O arquivo clínico mantém a versão original. Em uma área controlada, prepare uma cópia autorizada para ensino. Mesmo depois de tratar a cópia, mantenha o material sob controle até a revisão.",
            "keyPoints": [
              "A derivada permite editar sem afetar a fonte.",
              "O original conserva os dados usados no cuidado."
            ],
            "visual": "fluxo-ris-pacs"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m37:aula-01:i1",
            "competencyIds": [
              "competency:rtg-2026:m37:aula-01"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: No ensaio autorizado, qual arquivo recebe as alterações para ensino?"
            },
            "help": "Localize a duplicata isolada.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "A derivada permite editar sem afetar a fonte.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "No ensaio autorizado, qual arquivo recebe as alterações para ensino?",
              "options": [
                {
                  "id": "option:rtg-2026:m37:aula-01:i1:a",
                  "label": "A cópia de trabalho",
                  "explanation": "A derivada permite editar sem afetar a fonte."
                },
                {
                  "id": "option:rtg-2026:m37:aula-01:i1:b",
                  "label": "O original clínico",
                  "explanation": "A fonte continua disponível para assistência."
                },
                {
                  "id": "option:rtg-2026:m37:aula-01:i1:c",
                  "label": "A pasta restrita",
                  "explanation": "A permissão controla quem entra."
                },
                {
                  "id": "option:rtg-2026:m37:aula-01:i1:d",
                  "label": "A revisão final",
                  "explanation": "A revisão procura riscos que restaram."
                }
              ],
              "correctOptionId": "option:rtg-2026:m37:aula-01:i1:a"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m37:aula-01:i2",
            "competencyIds": [
              "competency:rtg-2026:m37:aula-01"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Completar a frase: Que destino registrar na tarefa de limpeza?"
            },
            "help": "Proteja o histórico assistencial.",
            "type": "cloze",
            "feedback": {
              "correct": "A duplicata fica separada do acervo.",
              "incorrect": "Editar a fonte mudaria a consulta clínica."
            },
            "payload": {
              "prompt": "Que destino registrar na tarefa de limpeza?",
              "segments": [
                "A limpeza será feita na ",
                "."
              ],
              "tokens": [
                {
                  "id": "token:rtg-2026:m37:aula-01:i2:3",
                  "label": "pasta pública"
                },
                {
                  "id": "token:rtg-2026:m37:aula-01:i2:2",
                  "label": "fonte assistencial"
                },
                {
                  "id": "token:rtg-2026:m37:aula-01:i2:1",
                  "label": "cópia isolada"
                }
              ],
              "blanks": [
                {
                  "id": "blank:rtg-2026:m37:aula-01:i2:1",
                  "correctTokenId": "token:rtg-2026:m37:aula-01:i2:1"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m37:aula-01:i3",
            "competencyIds": [
              "competency:rtg-2026:m37:aula-01"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Ordenação: Como preparar um pacote autorizado a partir do arquivo clínico?"
            },
            "help": "Confira a origem antes de duplicar.",
            "type": "ordering",
            "feedback": {
              "correct": "A conferência final usa a versão tratada.",
              "incorrect": "Sem duplicata, a edição ameaça o original."
            },
            "payload": {
              "prompt": "Como preparar um pacote autorizado a partir do arquivo clínico?",
              "items": [
                {
                  "id": "item:rtg-2026:m37:aula-01:i3:2",
                  "label": "Criar cópia restrita"
                },
                {
                  "id": "item:rtg-2026:m37:aula-01:i3:1",
                  "label": "Identificar a fonte"
                },
                {
                  "id": "item:rtg-2026:m37:aula-01:i3:3",
                  "label": "Tratar a cópia"
                },
                {
                  "id": "item:rtg-2026:m37:aula-01:i3:4",
                  "label": "Revisar a saída tratada"
                }
              ],
              "correctOrder": [
                "item:rtg-2026:m37:aula-01:i3:1",
                "item:rtg-2026:m37:aula-01:i3:2",
                "item:rtg-2026:m37:aula-01:i3:3",
                "item:rtg-2026:m37:aula-01:i3:4"
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m37:aula-01:i4",
            "competencyIds": [
              "competency:rtg-2026:m37:aula-01"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Duda encontrou nomes iguais. Como evitar editar a fonte?"
            },
            "help": "Use o diretório como pista.",
            "type": "conversation",
            "feedback": {
              "correct": "O caminho distingue arquivos com nomes iguais.",
              "incorrect": "O nome pode sobreviver à duplicação."
            },
            "payload": {
              "prompt": "Duda encontrou nomes iguais. Como evitar editar a fonte?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m37:aula-01:i4:1",
                  "line": "Escolho pelo nome?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m37:aula-01:i4:1a",
                      "label": "Use o primeiro da lista.",
                      "reply": "O primeiro é clínico."
                    },
                    {
                      "id": "option:rtg-2026:m37:aula-01:i4:1b",
                      "label": "Confira a rota.",
                      "reply": "Vejo duas pastas."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m37:aula-01:i4:1b"
                },
                {
                  "id": "turn:rtg-2026:m37:aula-01:i4:2",
                  "line": "Já posso projetar?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m37:aula-01:i4:2a",
                      "label": "Aguarde revisão.",
                      "reply": "Vou fechar o projetor."
                    },
                    {
                      "id": "option:rtg-2026:m37:aula-01:i4:2b",
                      "label": "Mostre só a primeira tela.",
                      "reply": "Há dados no canto."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m37:aula-01:i4:2a"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m37:aula-01:i5",
            "competencyIds": [
              "competency:rtg-2026:m37:aula-01"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: Qual a função de cada recurso na estação de ensino?"
            },
            "help": "Separe o arquivo do local de armazenamento.",
            "type": "matching",
            "feedback": {
              "correct": "A pasta restringe acesso ao material.",
              "incorrect": "A revisão examina conteúdo mesmo em área restrita."
            },
            "payload": {
              "prompt": "Qual a função de cada recurso na estação de ensino?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m37:aula-01:i5:1",
                  "left": "A revisão final",
                  "right": "avalia a saída"
                },
                {
                  "id": "pair:rtg-2026:m37:aula-01:i5:2",
                  "left": "A pasta restrita",
                  "right": "limita o acesso"
                },
                {
                  "id": "pair:rtg-2026:m37:aula-01:i5:3",
                  "left": "O original clínico",
                  "right": "preserva o histórico"
                },
                {
                  "id": "pair:rtg-2026:m37:aula-01:i5:4",
                  "left": "A cópia de trabalho",
                  "right": "recebe o tratamento"
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m37:aula-01:fecho",
          "role": "closing",
          "payload": {
            "title": "Estação de ensino",
            "body": "Ao sair da estação, confira se o pacote de ensino continua separado da fonte clínica.",
            "tone": "positive"
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:m37:aula-02",
      "competencyIds": [
        "competency:rtg-2026:m37:aula-02"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m37-v1",
        "sourceIds": [
          "source:rtg-2026:m37:profile",
          "source:rtg-2026:m37:options"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m37:aula-02:abertura",
          "role": "hook",
          "payload": {
            "title": "Atributos visíveis e privados",
            "body": "Hoje você vai conseguir reconhecer campos que exigem tratamento ou revisão.",
            "dialogue": {
              "setting": "Lista de atributos",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "O visor mostra só o nome."
                },
                {
                  "speaker": "lia",
                  "text": "Abra também a lista de atributos."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m37:aula-02:conceito",
          "role": "concept",
          "payload": {
            "title": "Atributos visíveis e privados",
            "body": "O visor apresenta uma seleção de campos. Um atributo privado pode carregar texto mesmo quando fica fora da tela. Só considere conservar um campo privado se a opção aplicada permitir e a segurança do conteúdo for conhecida.",
            "keyPoints": [
              "Um nome expõe a identidade na lista.",
              "Um campo particular exige saber o que seu criador guarda ali."
            ],
            "visual": "fluxo-ris-pacs"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m37:aula-02:i1",
            "competencyIds": [
              "competency:rtg-2026:m37:aula-02"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Na lista exportada, qual campo revela diretamente como a pessoa se chama?"
            },
            "help": "Busque a identificação nominal.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "Um nome expõe a identidade na lista.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Na lista exportada, qual campo revela diretamente como a pessoa se chama?",
              "options": [
                {
                  "id": "option:rtg-2026:m37:aula-02:i1:a",
                  "label": "O comentário livre",
                  "explanation": "Prosa admite detalhes inesperados."
                },
                {
                  "id": "option:rtg-2026:m37:aula-02:i1:b",
                  "label": "O nome",
                  "explanation": "Um nome expõe a identidade na lista."
                },
                {
                  "id": "option:rtg-2026:m37:aula-02:i1:c",
                  "label": "O campo privado",
                  "explanation": "A origem privada não garante segurança."
                },
                {
                  "id": "option:rtg-2026:m37:aula-02:i1:d",
                  "label": "O número de prontuário",
                  "explanation": "Um código pode permitir localizar a pessoa."
                }
              ],
              "correctOptionId": "option:rtg-2026:m37:aula-02:i1:b"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m37:aula-02:i2",
            "competencyIds": [
              "competency:rtg-2026:m37:aula-02"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Como orientar Duda diante de um atributo sem descrição?"
            },
            "help": "A origem do campo diz pouco sobre o valor.",
            "type": "conversation",
            "feedback": {
              "correct": "A retenção depende do perfil e do conteúdo.",
              "incorrect": "Desconhecer o valor impede afirmar segurança."
            },
            "payload": {
              "prompt": "Como orientar Duda diante de um atributo sem descrição?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m37:aula-02:i2:1",
                  "line": "Privado significa seguro?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m37:aula-02:i2:1a",
                      "label": "Veja o conteúdo.",
                      "reply": "Encontrei uma frase."
                    },
                    {
                      "id": "option:rtg-2026:m37:aula-02:i2:1b",
                      "label": "Mantenha sem conferir.",
                      "reply": "O valor ficou oculto."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m37:aula-02:i2:1a"
                },
                {
                  "id": "turn:rtg-2026:m37:aula-02:i2:2",
                  "line": "Falta documentação. Guardo?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m37:aula-02:i2:2a",
                      "label": "Conserve por precaução.",
                      "reply": "Ficou texto sem revisão."
                    },
                    {
                      "id": "option:rtg-2026:m37:aula-02:i2:2b",
                      "label": "Suspenda a retenção.",
                      "reply": "Vou consultar o perfil."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m37:aula-02:i2:2b"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m37:aula-02:i3",
            "competencyIds": [
              "competency:rtg-2026:m37:aula-02"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Classificação: Quais campos já identificam na ficha e quais dependem do texto encontrado?"
            },
            "help": "O código abre o prontuário.",
            "type": "categorize",
            "feedback": {
              "correct": "Nome e número apontam para a pessoa.",
              "incorrect": "Um comentário pode trazer ou omitir detalhes pessoais."
            },
            "payload": {
              "prompt": "Quais campos já identificam na ficha e quais dependem do texto encontrado?",
              "categories": [
                {
                  "id": "group:rtg-2026:m37:aula-02:i3:a",
                  "label": "Vínculo conhecido"
                },
                {
                  "id": "group:rtg-2026:m37:aula-02:i3:b",
                  "label": "Conteúdo a investigar"
                }
              ],
              "items": [
                {
                  "id": "item:rtg-2026:m37:aula-02:i3:4",
                  "label": "O comentário livre",
                  "categoryId": "group:rtg-2026:m37:aula-02:i3:b"
                },
                {
                  "id": "item:rtg-2026:m37:aula-02:i3:1",
                  "label": "O nome",
                  "categoryId": "group:rtg-2026:m37:aula-02:i3:a"
                },
                {
                  "id": "item:rtg-2026:m37:aula-02:i3:3",
                  "label": "O número de prontuário",
                  "categoryId": "group:rtg-2026:m37:aula-02:i3:a"
                },
                {
                  "id": "item:rtg-2026:m37:aula-02:i3:2",
                  "label": "O campo privado",
                  "categoryId": "group:rtg-2026:m37:aula-02:i3:b"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m37:aula-02:i4",
            "competencyIds": [
              "competency:rtg-2026:m37:aula-02"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: O que chama atenção em cada linha da ficha aberta por Duda?"
            },
            "help": "Distinga nome de chave de busca.",
            "type": "matching",
            "feedback": {
              "correct": "Cada campo oferece uma pista diferente.",
              "incorrect": "O atributo privado pode estar ausente do visor."
            },
            "payload": {
              "prompt": "O que chama atenção em cada linha da ficha aberta por Duda?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m37:aula-02:i4:1",
                  "left": "O número de prontuário",
                  "right": "liga à ficha clínica"
                },
                {
                  "id": "pair:rtg-2026:m37:aula-02:i4:2",
                  "left": "O campo privado",
                  "right": "exige avaliar o conteúdo"
                },
                {
                  "id": "pair:rtg-2026:m37:aula-02:i4:3",
                  "left": "O nome",
                  "right": "identifica diretamente"
                },
                {
                  "id": "pair:rtg-2026:m37:aula-02:i4:4",
                  "left": "O comentário livre",
                  "right": "pode conter pistas"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m37:aula-02:i5",
            "competencyIds": [
              "competency:rtg-2026:m37:aula-02"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Rodada rápida: Que afirmações sobre a lista exportada você manteria no relatório?"
            },
            "help": "Pense nos campos que o visor omite.",
            "type": "blitz",
            "feedback": {
              "correct": "Você conferiu limites da visualização.",
              "incorrect": "Um filtro visual pode esconder valores salvos."
            },
            "payload": {
              "prompt": "Que afirmações sobre a lista exportada você manteria no relatório?",
              "statements": [
                {
                  "id": "statement:rtg-2026:m37:aula-02:i5:1",
                  "text": "Ocultar apaga o valor.",
                  "isTrue": false,
                  "explanation": "O arquivo pode preservar o conteúdo."
                },
                {
                  "id": "statement:rtg-2026:m37:aula-02:i5:2",
                  "text": "O perfil orienta a limpeza.",
                  "isTrue": true,
                  "explanation": "Campos diferentes têm ações próprias."
                },
                {
                  "id": "statement:rtg-2026:m37:aula-02:i5:3",
                  "text": "Privado significa anônimo.",
                  "isTrue": false,
                  "explanation": "Um campo privado pode conter nomes."
                },
                {
                  "id": "statement:rtg-2026:m37:aula-02:i5:4",
                  "text": "Todo código é inofensivo.",
                  "isTrue": false,
                  "explanation": "Há códigos que permitem busca direta."
                },
                {
                  "id": "statement:rtg-2026:m37:aula-02:i5:5",
                  "text": "O visor seleciona campos.",
                  "isTrue": true,
                  "explanation": "A tela pode exibir só parte da lista."
                },
                {
                  "id": "statement:rtg-2026:m37:aula-02:i5:6",
                  "text": "Notas merecem leitura.",
                  "isTrue": true,
                  "explanation": "A escrita livre admite identificadores."
                }
              ],
              "passCount": 5
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m37:aula-02:fecho",
          "role": "closing",
          "payload": {
            "title": "Lista de atributos",
            "body": "Se faltar documentação de um campo privado, leve a dúvida à revisão antes de decidir mantê-lo.",
            "tone": "positive"
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:m37:aula-03",
      "competencyIds": [
        "competency:rtg-2026:m37:aula-03"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m37-v1",
        "sourceIds": [
          "source:rtg-2026:m37:profile",
          "source:rtg-2026:m37:options"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m37:aula-03:abertura",
          "role": "hook",
          "payload": {
            "title": "Texto gravado em pixels",
            "body": "Hoje você vai conseguir distinguir uma inscrição na matriz de um atributo.",
            "dialogue": {
              "setting": "Bancada digital",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "Removi o nome do cabeçalho."
                },
                {
                  "speaker": "lia",
                  "text": "Ainda vejo as letras na matriz."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m37:aula-03:conceito",
          "role": "concept",
          "payload": {
            "title": "Texto gravado em pixels",
            "body": "Um texto pode fazer parte dos próprios valores dos pixels. Alterar atributos deixa esses valores intactos. Inspecione a cópia decodificada sem elementos gráficos e verifique o resultado em todos os quadros afetados.",
            "keyPoints": [
              "A marca incorporada pertence aos dados visuais.",
              "O atributo nominal fica separado dos valores da matriz."
            ],
            "visual": "compressao-de-imagem"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m37:aula-03:i1",
            "competencyIds": [
              "competency:rtg-2026:m37:aula-03"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Onde investigar letras presentes nos valores da grade decodificada?"
            },
            "help": "Localize as células que formam os traços.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "A marca incorporada pertence aos dados visuais.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Onde investigar letras presentes nos valores da grade decodificada?",
              "options": [
                {
                  "id": "option:rtg-2026:m37:aula-03:i1:a",
                  "label": "A máscara visual",
                  "explanation": "Cobrir a tela mantém os valores por baixo."
                },
                {
                  "id": "option:rtg-2026:m37:aula-03:i1:b",
                  "label": "A inspeção final",
                  "explanation": "Reabrir a saída ajuda a detectar resíduos."
                },
                {
                  "id": "option:rtg-2026:m37:aula-03:i1:c",
                  "label": "A matriz",
                  "explanation": "A marca incorporada pertence aos dados visuais."
                },
                {
                  "id": "option:rtg-2026:m37:aula-03:i1:d",
                  "label": "O cabeçalho",
                  "explanation": "O nome pode ocupar um campo separado."
                }
              ],
              "correctOptionId": "option:rtg-2026:m37:aula-03:i1:c"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m37:aula-03:i2",
            "competencyIds": [
              "competency:rtg-2026:m37:aula-03"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Animação explicativa: O que fica na placa quando a etiqueta sai?"
            },
            "help": "Acompanhe o canto da grade.",
            "type": "explainer",
            "feedback": {
              "correct": "Uma marca pode variar entre quadros.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "O que fica na placa quando a etiqueta sai?",
              "videoId": "marca-na-matriz",
              "question": "Em outro arquivo com vários quadros, onde procurar inscrições incorporadas?",
              "options": [
                {
                  "id": "option:rtg-2026:m37:aula-03:i2:a",
                  "label": "Na lista de pastas",
                  "explanation": "O diretório informa localização."
                },
                {
                  "id": "option:rtg-2026:m37:aula-03:i2:b",
                  "label": "Nos pixels de cada quadro",
                  "explanation": "Uma marca pode variar entre quadros."
                },
                {
                  "id": "option:rtg-2026:m37:aula-03:i2:c",
                  "label": "Só no título da primeira série",
                  "explanation": "O título descreve a série inteira."
                },
                {
                  "id": "option:rtg-2026:m37:aula-03:i2:d",
                  "label": "Na data de criação",
                  "explanation": "A data situa o arquivo no tempo."
                }
              ],
              "correctOptionId": "option:rtg-2026:m37:aula-03:i2:b",
              "steps": [
                {
                  "id": "frame:rtg-2026:m37:aula-03:i2:1",
                  "caption": "A mesma marca ocupa dois lugares.",
                  "description": "Uma placa quadriculada inclinada tem um losango de células âmbar no alto, à esquerda. Presa à borda de cima, uma etiqueta azul traz outro losango âmbar."
                },
                {
                  "id": "frame:rtg-2026:m37:aula-03:i2:2",
                  "caption": "A etiqueta se solta.",
                  "description": "O prendedor da borda de cima está vazio, sem a etiqueta azul. O losango de células âmbar segue na placa."
                },
                {
                  "id": "frame:rtg-2026:m37:aula-03:i2:3",
                  "caption": "A segunda marca continua na grade.",
                  "description": "A placa aparece de frente e de perto, com o prendedor vazio. Treze células âmbar formam o losango, em linhas de 1, 3, 5, 3 e 1."
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m37:aula-03:i3",
            "competencyIds": [
              "competency:rtg-2026:m37:aula-03"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: Que efeito tem cada componente na bancada digital?"
            },
            "help": "Pense no que sai com a etiqueta.",
            "type": "matching",
            "feedback": {
              "correct": "Você separou armazenamento e exibição.",
              "incorrect": "A tarja fica por cima dos valores gravados."
            },
            "payload": {
              "prompt": "Que efeito tem cada componente na bancada digital?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m37:aula-03:i3:1",
                  "left": "A máscara visual",
                  "right": "encobre a inscrição"
                },
                {
                  "id": "pair:rtg-2026:m37:aula-03:i3:2",
                  "left": "A matriz",
                  "right": "guarda os pixels"
                },
                {
                  "id": "pair:rtg-2026:m37:aula-03:i3:3",
                  "left": "A inspeção final",
                  "right": "confere o resultado"
                },
                {
                  "id": "pair:rtg-2026:m37:aula-03:i3:4",
                  "left": "O cabeçalho",
                  "right": "reúne atributos"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m37:aula-03:i4",
            "competencyIds": [
              "competency:rtg-2026:m37:aula-03"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Duda cobriu as letras no visor. Como testar a cópia?"
            },
            "help": "Reabra sem a cobertura.",
            "type": "conversation",
            "feedback": {
              "correct": "Rever os dados revela marcas sob o filtro.",
              "incorrect": "A captura do visor mostra só o efeito da tarja."
            },
            "payload": {
              "prompt": "Duda cobriu as letras no visor. Como testar a cópia?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m37:aula-03:i4:1",
                  "line": "Basta a captura?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m37:aula-03:i4:1a",
                      "label": "Guarde apenas a captura.",
                      "reply": "O arquivo ficou fechado."
                    },
                    {
                      "id": "option:rtg-2026:m37:aula-03:i4:1b",
                      "label": "Veja a matriz.",
                      "reply": "As letras voltaram."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m37:aula-03:i4:1b"
                },
                {
                  "id": "turn:rtg-2026:m37:aula-03:i4:2",
                  "line": "Envio o pacote?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m37:aula-03:i4:2a",
                      "label": "Retenha.",
                      "reply": "Vou pedir revisão."
                    },
                    {
                      "id": "option:rtg-2026:m37:aula-03:i4:2b",
                      "label": "Envie com a tarja.",
                      "reply": "O filtro é local."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m37:aula-03:i4:2a"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m37:aula-03:i5",
            "competencyIds": [
              "competency:rtg-2026:m37:aula-03"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Completar a frase: Que detalhe falta na nota sobre o canto da placa?"
            },
            "help": "Observe de que é feito o losango.",
            "type": "cloze",
            "feedback": {
              "correct": "A figura persiste nas células coloridas.",
              "incorrect": "O suporte azul já saiu da placa."
            },
            "payload": {
              "prompt": "Que detalhe falta na nota sobre o canto da placa?",
              "segments": [
                "A marca restante integra ",
                "."
              ],
              "tokens": [
                {
                  "id": "token:rtg-2026:m37:aula-03:i5:3",
                  "label": "o nome da pasta"
                },
                {
                  "id": "token:rtg-2026:m37:aula-03:i5:2",
                  "label": "a etiqueta solta"
                },
                {
                  "id": "token:rtg-2026:m37:aula-03:i5:1",
                  "label": "a grade"
                }
              ],
              "blanks": [
                {
                  "id": "blank:rtg-2026:m37:aula-03:i5:1",
                  "correctTokenId": "token:rtg-2026:m37:aula-03:i5:1"
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m37:aula-03:fecho",
          "role": "closing",
          "payload": {
            "title": "Bancada digital",
            "body": "Reabra a derivada e examine também os quadros seguintes antes de encerrar a inspeção de pixels.",
            "tone": "positive"
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:m37:aula-04",
      "competencyIds": [
        "competency:rtg-2026:m37:aula-04"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m37-v1",
        "sourceIds": [
          "source:rtg-2026:m37:profile",
          "source:rtg-2026:m37:options"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m37:aula-04:abertura",
          "role": "hook",
          "payload": {
            "title": "Camadas e anotações",
            "body": "Hoje você vai conseguir localizar marcas após ocultar a legenda.",
            "dialogue": {
              "setting": "Estação de revisão",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "Desativei a legenda e sobrou uma seta."
                },
                {
                  "speaker": "lia",
                  "text": "Vamos testar as camadas separadamente."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m37:aula-04:conceito",
          "role": "concept",
          "payload": {
            "title": "Camadas e anotações",
            "body": "Uma seta pode vir de um gráfico independente. Mude uma camada por vez numa cópia de teste e observe a diferença. A aparência sozinha não determina onde a anotação está salva nem se identifica alguém.",
            "keyPoints": [
              "Uma seta pode ser um objeto separado.",
              "O visor compõe a legenda a partir de campos do arquivo."
            ],
            "visual": "monitor-e-padrao-de-teste"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m37:aula-04:i1",
            "competencyIds": [
              "competency:rtg-2026:m37:aula-04"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: A seta some ao desligar gráficos. Que camada investigar?"
            },
            "help": "Lembre qual controle mudou.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "Uma seta pode ser um objeto separado.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "A seta some ao desligar gráficos. Que camada investigar?",
              "options": [
                {
                  "id": "option:rtg-2026:m37:aula-04:i1:a",
                  "label": "A legenda do visor",
                  "explanation": "A legenda pode reproduzir atributos."
                },
                {
                  "id": "option:rtg-2026:m37:aula-04:i1:b",
                  "label": "A matriz decodificada",
                  "explanation": "Traços nas células persistem sem gráficos."
                },
                {
                  "id": "option:rtg-2026:m37:aula-04:i1:c",
                  "label": "O arquivo de apresentação",
                  "explanation": "Um objeto associado pode restaurar anotações."
                },
                {
                  "id": "option:rtg-2026:m37:aula-04:i1:d",
                  "label": "A camada gráfica",
                  "explanation": "Uma seta pode ser um objeto separado."
                }
              ],
              "correctOptionId": "option:rtg-2026:m37:aula-04:i1:d"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m37:aula-04:i2",
            "competencyIds": [
              "competency:rtg-2026:m37:aula-04"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Comparação: Em qual imagem de treino você vê letras nos cantos superiores?"
            },
            "help": "Amplie mentalmente as margens acima dos ombros.",
            "type": "comparison",
            "feedback": {
              "correct": "As letras nas margens pedem inspeção, sem revelar a camada de origem.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Em qual imagem de treino você vê letras nos cantos superiores?",
              "options": [
                {
                  "id": "option:rtg-2026:m37:aula-04:i2:a",
                  "label": "Vista frontal",
                  "explanation": "As letras nas margens pedem inspeção, sem revelar a camada de origem.",
                  "imageRef": "image:rtg-2026:m08:torax-pa-adulto-01",
                  "imageAlt": "Radiografia do tórax em tons de cinza, em formato vertical. Nos cantos superiores há as marcações de texto Dx, à esquerda de quem olha, e Sin, à direita."
                },
                {
                  "id": "option:rtg-2026:m37:aula-04:i2:b",
                  "label": "Vista lateral",
                  "explanation": "O contorno lateral chama atenção, mas procure letras na borda superior.",
                  "imageRef": "image:rtg-2026:m08:torax-perfil-adulto-01",
                  "imageAlt": "Radiografia do tórax em tons de cinza, em formato vertical. Não há marcações de texto visíveis."
                }
              ],
              "correctOptionId": "option:rtg-2026:m37:aula-04:i2:a"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m37:aula-04:i3",
            "competencyIds": [
              "competency:rtg-2026:m37:aula-04"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Ordenação: Como testar o efeito de desligar só a legenda na cópia?"
            },
            "help": "Preserve a vista inicial para comparar.",
            "type": "ordering",
            "feedback": {
              "correct": "Mudar um controle isola seu efeito visual.",
              "incorrect": "Se desligar tudo junto, perde a origem da mudança."
            },
            "payload": {
              "prompt": "Como testar o efeito de desligar só a legenda na cópia?",
              "items": [
                {
                  "id": "item:rtg-2026:m37:aula-04:i3:1",
                  "label": "Registrar a vista inicial"
                },
                {
                  "id": "item:rtg-2026:m37:aula-04:i3:2",
                  "label": "Ocultar só a legenda"
                },
                {
                  "id": "item:rtg-2026:m37:aula-04:i3:4",
                  "label": "Anotar diferenças observadas"
                },
                {
                  "id": "item:rtg-2026:m37:aula-04:i3:3",
                  "label": "Comparar com a vista inicial"
                }
              ],
              "correctOrder": [
                "item:rtg-2026:m37:aula-04:i3:1",
                "item:rtg-2026:m37:aula-04:i3:2",
                "item:rtg-2026:m37:aula-04:i3:3",
                "item:rtg-2026:m37:aula-04:i3:4"
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m37:aula-04:i4",
            "competencyIds": [
              "competency:rtg-2026:m37:aula-04"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Duda vê uma letra na margem. Até onde pode concluir?"
            },
            "help": "Distinga ver de identificar.",
            "type": "conversation",
            "feedback": {
              "correct": "A letra indica um ponto para inspecionar.",
              "incorrect": "A forma de uma letra não revela sua origem."
            },
            "payload": {
              "prompt": "Duda vê uma letra na margem. Até onde pode concluir?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m37:aula-04:i4:1",
                  "line": "É um nome?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m37:aula-04:i4:1a",
                      "label": "Ainda não sei.",
                      "reply": "Só vejo uma letra."
                    },
                    {
                      "id": "option:rtg-2026:m37:aula-04:i4:1b",
                      "label": "É uma assinatura.",
                      "reply": "Não há outras letras."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m37:aula-04:i4:1a"
                },
                {
                  "id": "turn:rtg-2026:m37:aula-04:i4:2",
                  "line": "Está nos pixels?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m37:aula-04:i4:2a",
                      "label": "Decida pela aparência.",
                      "reply": "Parece texto impresso."
                    },
                    {
                      "id": "option:rtg-2026:m37:aula-04:i4:2b",
                      "label": "Teste a base.",
                      "reply": "Vou isolar a imagem."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m37:aula-04:i4:2b"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m37:aula-04:i5",
            "competencyIds": [
              "competency:rtg-2026:m37:aula-04"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: Como ligar os recursos de exibição às pistas do teste de camadas?"
            },
            "help": "Pense no que uma apresentação restaura.",
            "type": "matching",
            "feedback": {
              "correct": "A apresentação pode recolocar anotações.",
              "incorrect": "Uma data no rodapé pode vir da legenda automática."
            },
            "payload": {
              "prompt": "Como ligar os recursos de exibição às pistas do teste de camadas?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m37:aula-04:i5:1",
                  "left": "A legenda do visor",
                  "right": "exibe campos na tela"
                },
                {
                  "id": "pair:rtg-2026:m37:aula-04:i5:2",
                  "left": "O arquivo de apresentação",
                  "right": "guarda instruções de exibição"
                },
                {
                  "id": "pair:rtg-2026:m37:aula-04:i5:3",
                  "left": "A camada gráfica",
                  "right": "pode conter setas"
                },
                {
                  "id": "pair:rtg-2026:m37:aula-04:i5:4",
                  "left": "A matriz decodificada",
                  "right": "revela marcas incorporadas"
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m37:aula-04:fecho",
          "role": "closing",
          "payload": {
            "title": "Estação de revisão",
            "body": "Quando uma marca desaparecer, registre qual controle mudou e confira o que permanece no arquivo.",
            "tone": "positive"
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:m37:aula-05",
      "competencyIds": [
        "competency:rtg-2026:m37:aula-05"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m37-v1",
        "sourceIds": [
          "source:rtg-2026:m37:profile",
          "source:rtg-2026:m37:options"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m37:aula-05:abertura",
          "role": "hook",
          "payload": {
            "title": "Séries ainda ligadas",
            "body": "Hoje você vai conseguir seguir referências após substituir identificadores.",
            "dialogue": {
              "setting": "Mapa de séries",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "A segunda série perdeu o destino."
                },
                {
                  "speaker": "lia",
                  "text": "Qual chave ela ainda procura?"
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m37:aula-05:conceito",
          "role": "concept",
          "payload": {
            "title": "Séries ainda ligadas",
            "body": "Quando o perfil exige substituir um identificador único, mantenha a substituição coerente em todas as referências ao mesmo objeto. Na cópia, teste se cada ligação prevista chega ao destino esperado sem expor o mapa de correspondência.",
            "keyPoints": [
              "A correspondência permite repetir a substituição.",
              "A referência contém a chave que leva ao outro objeto."
            ],
            "visual": "fluxo-ris-pacs"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m37:aula-05:i1",
            "competencyIds": [
              "competency:rtg-2026:m37:aula-05"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Que recurso reservado ajuda a repetir a troca da chave azul?"
            },
            "help": "Busque a correspondência anterior.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "A correspondência permite repetir a substituição.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Que recurso reservado ajuda a repetir a troca da chave azul?",
              "options": [
                {
                  "id": "option:rtg-2026:m37:aula-05:i1:a",
                  "label": "O mapa restrito",
                  "explanation": "A correspondência permite repetir a substituição."
                },
                {
                  "id": "option:rtg-2026:m37:aula-05:i1:b",
                  "label": "A referência",
                  "explanation": "O vínculo usa a chave de destino."
                },
                {
                  "id": "option:rtg-2026:m37:aula-05:i1:c",
                  "label": "A colisão",
                  "explanation": "Reusar a chave entre objetos distintos gera ambiguidade."
                },
                {
                  "id": "option:rtg-2026:m37:aula-05:i1:d",
                  "label": "A ligação quebrada",
                  "explanation": "Uma chave antiga pode ficar sem par."
                }
              ],
              "correctOptionId": "option:rtg-2026:m37:aula-05:i1:a"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m37:aula-05:i2",
            "competencyIds": [
              "competency:rtg-2026:m37:aula-05"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: Como interpretar os símbolos no mapa das séries?"
            },
            "help": "Uma seta precisa de destino.",
            "type": "matching",
            "feedback": {
              "correct": "Você distinguiu vínculo e falha de vínculo.",
              "incorrect": "Na colisão sobram destinos para uma mesma chave."
            },
            "payload": {
              "prompt": "Como interpretar os símbolos no mapa das séries?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m37:aula-05:i2:1",
                  "left": "A ligação quebrada",
                  "right": "perde o destino"
                },
                {
                  "id": "pair:rtg-2026:m37:aula-05:i2:2",
                  "left": "A colisão",
                  "right": "confunde destinos distintos"
                },
                {
                  "id": "pair:rtg-2026:m37:aula-05:i2:3",
                  "left": "A referência",
                  "right": "aponta para outro objeto"
                },
                {
                  "id": "pair:rtg-2026:m37:aula-05:i2:4",
                  "left": "O mapa restrito",
                  "right": "associa chaves antigas e novas"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m37:aula-05:i3",
            "competencyIds": [
              "competency:rtg-2026:m37:aula-05"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Completar a frase: A chave azul virou verde. Como atualizar a seta para o mesmo alvo?"
            },
            "help": "Siga a substituição já aplicada.",
            "type": "cloze",
            "feedback": {
              "correct": "A seta acompanha a nova chave do alvo.",
              "incorrect": "Uma terceira cor criaria uma referência órfã."
            },
            "payload": {
              "prompt": "A chave azul virou verde. Como atualizar a seta para o mesmo alvo?",
              "segments": [
                "A seta deve procurar a chave ",
                "."
              ],
              "tokens": [
                {
                  "id": "token:rtg-2026:m37:aula-05:i3:2",
                  "label": "azul original"
                },
                {
                  "id": "token:rtg-2026:m37:aula-05:i3:3",
                  "label": "laranja inédita"
                },
                {
                  "id": "token:rtg-2026:m37:aula-05:i3:1",
                  "label": "verde"
                }
              ],
              "blanks": [
                {
                  "id": "blank:rtg-2026:m37:aula-05:i3:1",
                  "correctTokenId": "token:rtg-2026:m37:aula-05:i3:1"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m37:aula-05:i4",
            "competencyIds": [
              "competency:rtg-2026:m37:aula-05"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Duda quer anexar a tabela à aula. Como preservar o vínculo interno?"
            },
            "help": "Separe mapa privado de ligação na cópia.",
            "type": "conversation",
            "feedback": {
              "correct": "Referências coerentes funcionam sem divulgar o mapa.",
              "incorrect": "A tabela pode reconectar a cópia à origem."
            },
            "payload": {
              "prompt": "Duda quer anexar a tabela à aula. Como preservar o vínculo interno?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m37:aula-05:i4:1",
                  "line": "Envio o mapa?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m37:aula-05:i4:1a",
                      "label": "Inclua na pasta da aula.",
                      "reply": "A turma verá os pares."
                    },
                    {
                      "id": "option:rtg-2026:m37:aula-05:i4:1b",
                      "label": "Mantenha restrito.",
                      "reply": "Ficou no cofre."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m37:aula-05:i4:1b"
                },
                {
                  "id": "turn:rtg-2026:m37:aula-05:i4:2",
                  "line": "Como confiro a seta?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m37:aula-05:i4:2a",
                      "label": "Siga o vínculo.",
                      "reply": "Abriu o alvo previsto."
                    },
                    {
                      "id": "option:rtg-2026:m37:aula-05:i4:2b",
                      "label": "Compare apenas cores.",
                      "reply": "Não testei a abertura."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m37:aula-05:i4:2a"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m37:aula-05:i5",
            "competencyIds": [
              "competency:rtg-2026:m37:aula-05"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Ordenação: Como reparar a referência no exercício usando o mapa já aprovado?"
            },
            "help": "Identifique a chave procurada antes da consulta.",
            "type": "ordering",
            "feedback": {
              "correct": "O teste de destino valida a troca na cópia.",
              "incorrect": "Uma busca pela nova chave depende da correspondência."
            },
            "payload": {
              "prompt": "Como reparar a referência no exercício usando o mapa já aprovado?",
              "items": [
                {
                  "id": "item:rtg-2026:m37:aula-05:i5:1",
                  "label": "Ler a referência antiga"
                },
                {
                  "id": "item:rtg-2026:m37:aula-05:i5:4",
                  "label": "Testar o vínculo atualizado"
                },
                {
                  "id": "item:rtg-2026:m37:aula-05:i5:2",
                  "label": "Consultar o par no mapa"
                },
                {
                  "id": "item:rtg-2026:m37:aula-05:i5:3",
                  "label": "Aplicar a nova chave"
                }
              ],
              "correctOrder": [
                "item:rtg-2026:m37:aula-05:i5:1",
                "item:rtg-2026:m37:aula-05:i5:2",
                "item:rtg-2026:m37:aula-05:i5:3",
                "item:rtg-2026:m37:aula-05:i5:4"
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m37:aula-05:fecho",
          "role": "closing",
          "payload": {
            "title": "Mapa de séries",
            "body": "Teste o percurso entre séries na própria cópia com a tabela privada fora do pacote.",
            "tone": "positive"
          }
        }
      ]
    },
    {
      "id": "activity:rtg-2026:m37:aula-06",
      "competencyIds": [
        "competency:rtg-2026:m37:aula-06"
      ],
      "provenance": {
        "contentVersion": "rtg-2026-m37-v1",
        "sourceIds": [
          "source:rtg-2026:m37:profile",
          "source:rtg-2026:m37:options"
        ]
      },
      "steps": [
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m37:aula-06:abertura",
          "role": "hook",
          "payload": {
            "title": "Risco residual",
            "body": "Hoje você vai conseguir reconhecer pistas indiretas antes de encaminhar uma cópia.",
            "dialogue": {
              "setting": "Fila de revisão",
              "lines": [
                {
                  "speaker": "duda",
                  "text": "O campo de nome está vazio."
                },
                {
                  "speaker": "lia",
                  "text": "Leia a descrição até o fim."
                }
              ]
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m37:aula-06:conceito",
          "role": "concept",
          "payload": {
            "title": "Risco residual",
            "body": "Uma ocupação rara combinada com um evento conhecido pode tornar alguém reconhecível mesmo sem o nome. Retenha a cópia para revisão do contexto e limite o conteúdo ao necessário para a aula.",
            "keyPoints": [
              "Poucas pessoas exercem essa função.",
              "Manter apenas o necessário reduz as pistas biográficas."
            ],
            "visual": "cadeia-de-custodia"
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m37:aula-06:i1",
            "competencyIds": [
              "competency:rtg-2026:m37:aula-06"
            ],
            "evidenceKind": "independent-recall",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Múltipla escolha: Qual pista ocupacional pode reduzir o grupo a uma pessoa?"
            },
            "help": "Pense em quantos exercem o ofício.",
            "type": "multiple-choice",
            "feedback": {
              "correct": "Poucas pessoas exercem essa função.",
              "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
            },
            "payload": {
              "prompt": "Qual pista ocupacional pode reduzir o grupo a uma pessoa?",
              "options": [
                {
                  "id": "option:rtg-2026:m37:aula-06:i1:a",
                  "label": "A retenção para análise",
                  "explanation": "Uma dúvida justifica adiar o envio."
                },
                {
                  "id": "option:rtg-2026:m37:aula-06:i1:b",
                  "label": "A profissão rara",
                  "explanation": "Poucas pessoas exercem essa função."
                },
                {
                  "id": "option:rtg-2026:m37:aula-06:i1:c",
                  "label": "A minimização",
                  "explanation": "Retirar excessos limita pistas."
                },
                {
                  "id": "option:rtg-2026:m37:aula-06:i1:d",
                  "label": "O evento conhecido",
                  "explanation": "A comunidade pode lembrar a ocasião."
                }
              ],
              "correctOptionId": "option:rtg-2026:m37:aula-06:i1:b"
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m37:aula-06:i2",
            "competencyIds": [
              "competency:rtg-2026:m37:aula-06"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Conversa: Duda encontrou uma biografia no fim da série. O que fazer?"
            },
            "help": "Considere a finalidade da aula.",
            "type": "conversation",
            "feedback": {
              "correct": "O texto excede a necessidade didática.",
              "incorrect": "O campo nominal vazio deixa outras pistas."
            },
            "payload": {
              "prompt": "Duda encontrou uma biografia no fim da série. O que fazer?",
              "speaker": "duda",
              "turns": [
                {
                  "id": "turn:rtg-2026:m37:aula-06:i2:1",
                  "line": "A história ajuda a aula?",
                  "options": [
                    {
                      "id": "option:rtg-2026:m37:aula-06:i2:1a",
                      "label": "Corte o excesso.",
                      "reply": "Guardei só o tema."
                    },
                    {
                      "id": "option:rtg-2026:m37:aula-06:i2:1b",
                      "label": "Mantenha a história toda.",
                      "reply": "Sobrou a profissão."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m37:aula-06:i2:1a"
                },
                {
                  "id": "turn:rtg-2026:m37:aula-06:i2:2",
                  "line": "Ainda reconheço a pessoa.",
                  "options": [
                    {
                      "id": "option:rtg-2026:m37:aula-06:i2:2a",
                      "label": "Envie sem o nome.",
                      "reply": "Ainda há pistas."
                    },
                    {
                      "id": "option:rtg-2026:m37:aula-06:i2:2b",
                      "label": "Peça revisão.",
                      "reply": "Pausei o envio."
                    }
                  ],
                  "correctOptionId": "option:rtg-2026:m37:aula-06:i2:2b"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m37:aula-06:i3",
            "competencyIds": [
              "competency:rtg-2026:m37:aula-06"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Classificação: Quais cartões trazem pistas e quais descrevem medidas de proteção?"
            },
            "help": "Procure ações que limitam a saída.",
            "type": "categorize",
            "feedback": {
              "correct": "As medidas reduzem exposição de detalhes.",
              "incorrect": "Um evento memorável ajuda a reconhecer alguém."
            },
            "payload": {
              "prompt": "Quais cartões trazem pistas e quais descrevem medidas de proteção?",
              "categories": [
                {
                  "id": "group:rtg-2026:m37:aula-06:i3:a",
                  "label": "Pista indireta"
                },
                {
                  "id": "group:rtg-2026:m37:aula-06:i3:b",
                  "label": "Medida de proteção"
                }
              ],
              "items": [
                {
                  "id": "item:rtg-2026:m37:aula-06:i3:2",
                  "label": "A minimização",
                  "categoryId": "group:rtg-2026:m37:aula-06:i3:b"
                },
                {
                  "id": "item:rtg-2026:m37:aula-06:i3:3",
                  "label": "O evento conhecido",
                  "categoryId": "group:rtg-2026:m37:aula-06:i3:a"
                },
                {
                  "id": "item:rtg-2026:m37:aula-06:i3:1",
                  "label": "A profissão rara",
                  "categoryId": "group:rtg-2026:m37:aula-06:i3:a"
                },
                {
                  "id": "item:rtg-2026:m37:aula-06:i3:4",
                  "label": "A retenção para análise",
                  "categoryId": "group:rtg-2026:m37:aula-06:i3:b"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m37:aula-06:i4",
            "competencyIds": [
              "competency:rtg-2026:m37:aula-06"
            ],
            "evidenceKind": "guided-practice",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Associação: Como os quatro elementos influem na revisão da biografia?"
            },
            "help": "Um deles suspende a entrega.",
            "type": "matching",
            "feedback": {
              "correct": "Você relacionou cada pista ao seu alcance.",
              "incorrect": "Retirar detalhes e suspender o envio têm efeitos distintos."
            },
            "payload": {
              "prompt": "Como os quatro elementos influem na revisão da biografia?",
              "pairs": [
                {
                  "id": "pair:rtg-2026:m37:aula-06:i4:1",
                  "left": "O evento conhecido",
                  "right": "permite cruzar informações"
                },
                {
                  "id": "pair:rtg-2026:m37:aula-06:i4:2",
                  "left": "A minimização",
                  "right": "reduz detalhes dispensáveis"
                },
                {
                  "id": "pair:rtg-2026:m37:aula-06:i4:3",
                  "left": "A profissão rara",
                  "right": "restringe o grupo"
                },
                {
                  "id": "pair:rtg-2026:m37:aula-06:i4:4",
                  "left": "A retenção para análise",
                  "right": "interrompe a saída"
                }
              ]
            }
          }
        },
        {
          "kind": "interaction",
          "interaction": {
            "id": "interaction:rtg-2026:m37:aula-06:i5",
            "competencyIds": [
              "competency:rtg-2026:m37:aula-06"
            ],
            "evidenceKind": "applied-transfer",
            "completionRule": "confirmed",
            "criticalSafety": false,
            "accessibility": {
              "label": "Rodada rápida: Quais notas da auditoria final respeitam o risco residual?"
            },
            "help": "Considere combinações de detalhes.",
            "type": "blitz",
            "feedback": {
              "correct": "O contexto muda o poder de identificação.",
              "incorrect": "Uma única limpeza não garante anonimato."
            },
            "payload": {
              "prompt": "Quais notas da auditoria final respeitam o risco residual?",
              "statements": [
                {
                  "id": "statement:rtg-2026:m37:aula-06:i5:1",
                  "text": "Cabe pedir outra revisão.",
                  "isTrue": true,
                  "explanation": "Uma segunda leitura detecta detalhes."
                },
                {
                  "id": "statement:rtg-2026:m37:aula-06:i5:2",
                  "text": "Descrições exigem atenção.",
                  "isTrue": true,
                  "explanation": "O texto livre pode citar pessoas."
                },
                {
                  "id": "statement:rtg-2026:m37:aula-06:i5:3",
                  "text": "Toda história é necessária.",
                  "isTrue": false,
                  "explanation": "A aula tem finalidade delimitada."
                },
                {
                  "id": "statement:rtg-2026:m37:aula-06:i5:4",
                  "text": "Uma tarja resolve tudo.",
                  "isTrue": false,
                  "explanation": "O dado coberto pode persistir."
                },
                {
                  "id": "statement:rtg-2026:m37:aula-06:i5:5",
                  "text": "Sem nome não há risco.",
                  "isTrue": false,
                  "explanation": "A ocupação ainda pode identificar."
                },
                {
                  "id": "statement:rtg-2026:m37:aula-06:i5:6",
                  "text": "Datas podem dar pistas.",
                  "isTrue": true,
                  "explanation": "Uma data liga fatos conhecidos."
                }
              ],
              "passCount": 5
            }
          }
        },
        {
          "kind": "presentation",
          "id": "step:rtg-2026:m37:aula-06:fecho",
          "role": "closing",
          "payload": {
            "title": "Fila de revisão",
            "body": "Leia a descrição do ponto de vista de alguém que conhece o contexto e encaminhe dúvidas à revisão.",
            "tone": "positive"
          }
        }
      ]
    }
  ],
  "checkpoint": {
    "id": "checkpoint:rtg-2026:m37",
    "targetScoreBasisPoints": 8000,
    "items": [
      {
        "id": "checkpoint-item:rtg-2026:m37:aula-01:c1",
        "competencyIds": [
          "competency:rtg-2026:m37:aula-01"
        ],
        "prompt": "Que versão fica disponível para consultas clínicas futuras?",
        "options": [
          {
            "id": "option:rtg-2026:m37:aula-01:c1:a",
            "label": "A pasta restrita"
          },
          {
            "id": "option:rtg-2026:m37:aula-01:c1:b",
            "label": "A revisão final"
          },
          {
            "id": "option:rtg-2026:m37:aula-01:c1:c",
            "label": "A cópia de trabalho"
          },
          {
            "id": "option:rtg-2026:m37:aula-01:c1:d",
            "label": "O original clínico"
          }
        ],
        "correctOptionId": "option:rtg-2026:m37:aula-01:c1:d",
        "feedback": {
          "correct": "O original conserva os dados usados no cuidado.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m37:profile",
          "source:rtg-2026:m37:options"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m37:aula-01:c2",
        "competencyIds": [
          "competency:rtg-2026:m37:aula-01"
        ],
        "prompt": "Qual detalhe mostra controle de acesso à pasta de saída?",
        "options": [
          {
            "id": "option:rtg-2026:m37:aula-01:c2:a",
            "label": "A equipe trata a duplicata isolada."
          },
          {
            "id": "option:rtg-2026:m37:aula-01:c2:b",
            "label": "O estudo permanece no arquivo clínico."
          },
          {
            "id": "option:rtg-2026:m37:aula-01:c2:c",
            "label": "Só revisores abrem o diretório."
          },
          {
            "id": "option:rtg-2026:m37:aula-01:c2:d",
            "label": "Lia inspeciona o pacote pronto."
          }
        ],
        "correctOptionId": "option:rtg-2026:m37:aula-01:c2:c",
        "feedback": {
          "correct": "A pasta restrita limita o acesso.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m37:profile",
          "source:rtg-2026:m37:options"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m37:aula-02:c1",
        "competencyIds": [
          "competency:rtg-2026:m37:aula-02"
        ],
        "prompt": "Qual atributo de uso particular pede avaliação antes de ser conservado?",
        "options": [
          {
            "id": "option:rtg-2026:m37:aula-02:c1:a",
            "label": "O campo privado"
          },
          {
            "id": "option:rtg-2026:m37:aula-02:c1:b",
            "label": "O número de prontuário"
          },
          {
            "id": "option:rtg-2026:m37:aula-02:c1:c",
            "label": "O comentário livre"
          },
          {
            "id": "option:rtg-2026:m37:aula-02:c1:d",
            "label": "O nome"
          }
        ],
        "correctOptionId": "option:rtg-2026:m37:aula-02:c1:a",
        "feedback": {
          "correct": "Um campo particular exige saber o que seu criador guarda ali.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m37:profile",
          "source:rtg-2026:m37:options"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m37:aula-02:c2",
        "competencyIds": [
          "competency:rtg-2026:m37:aula-02"
        ],
        "prompt": "Que teste mostra um vínculo por número de registro?",
        "options": [
          {
            "id": "option:rtg-2026:m37:aula-02:c2:a",
            "label": "A nota menciona uma ocupação rara."
          },
          {
            "id": "option:rtg-2026:m37:aula-02:c2:b",
            "label": "A ficha exibe um nome completo."
          },
          {
            "id": "option:rtg-2026:m37:aula-02:c2:c",
            "label": "Há texto em um atributo desconhecido."
          },
          {
            "id": "option:rtg-2026:m37:aula-02:c2:d",
            "label": "A busca pelo código abre a ficha."
          }
        ],
        "correctOptionId": "option:rtg-2026:m37:aula-02:c2:d",
        "feedback": {
          "correct": "O número de prontuário liga à ficha clínica.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m37:profile",
          "source:rtg-2026:m37:options"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m37:aula-03:c1",
        "competencyIds": [
          "competency:rtg-2026:m37:aula-03"
        ],
        "prompt": "Onde procurar o campo nominal separado dos pixels?",
        "options": [
          {
            "id": "option:rtg-2026:m37:aula-03:c1:a",
            "label": "A matriz"
          },
          {
            "id": "option:rtg-2026:m37:aula-03:c1:b",
            "label": "O cabeçalho"
          },
          {
            "id": "option:rtg-2026:m37:aula-03:c1:c",
            "label": "A máscara visual"
          },
          {
            "id": "option:rtg-2026:m37:aula-03:c1:d",
            "label": "A inspeção final"
          }
        ],
        "correctOptionId": "option:rtg-2026:m37:aula-03:c1:b",
        "feedback": {
          "correct": "O atributo nominal fica separado dos valores da matriz.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m37:profile",
          "source:rtg-2026:m37:options"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m37:aula-03:c2",
        "competencyIds": [
          "competency:rtg-2026:m37:aula-03"
        ],
        "prompt": "Que sinal mostra que uma tarja apenas ocultou o texto?",
        "options": [
          {
            "id": "option:rtg-2026:m37:aula-03:c2:a",
            "label": "Ao levantar a tarja, voltam as letras."
          },
          {
            "id": "option:rtg-2026:m37:aula-03:c2:b",
            "label": "Lia percorre a série exportada."
          },
          {
            "id": "option:rtg-2026:m37:aula-03:c2:c",
            "label": "As letras ocupam células da grade."
          },
          {
            "id": "option:rtg-2026:m37:aula-03:c2:d",
            "label": "O nome aparece na lista de atributos."
          }
        ],
        "correctOptionId": "option:rtg-2026:m37:aula-03:c2:a",
        "feedback": {
          "correct": "A máscara visual encobre a inscrição.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m37:profile",
          "source:rtg-2026:m37:options"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m37:aula-04:c1",
        "competencyIds": [
          "competency:rtg-2026:m37:aula-04"
        ],
        "prompt": "Que recurso mostra uma data lida do cabeçalho no rodapé?",
        "options": [
          {
            "id": "option:rtg-2026:m37:aula-04:c1:a",
            "label": "O arquivo de apresentação"
          },
          {
            "id": "option:rtg-2026:m37:aula-04:c1:b",
            "label": "A camada gráfica"
          },
          {
            "id": "option:rtg-2026:m37:aula-04:c1:c",
            "label": "A legenda do visor"
          },
          {
            "id": "option:rtg-2026:m37:aula-04:c1:d",
            "label": "A matriz decodificada"
          }
        ],
        "correctOptionId": "option:rtg-2026:m37:aula-04:c1:c",
        "feedback": {
          "correct": "O visor compõe a legenda a partir de campos do arquivo.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m37:profile",
          "source:rtg-2026:m37:options"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m37:aula-04:c2",
        "competencyIds": [
          "competency:rtg-2026:m37:aula-04"
        ],
        "prompt": "Que achado localiza um traço diretamente na matriz?",
        "options": [
          {
            "id": "option:rtg-2026:m37:aula-04:c2:a",
            "label": "Uma data some ao ocultar a legenda."
          },
          {
            "id": "option:rtg-2026:m37:aula-04:c2:b",
            "label": "O traço ocupa pixels da imagem base."
          },
          {
            "id": "option:rtg-2026:m37:aula-04:c2:c",
            "label": "Abrir a apresentação traz a seta de volta."
          },
          {
            "id": "option:rtg-2026:m37:aula-04:c2:d",
            "label": "A seta desaparece ao desligar gráficos."
          }
        ],
        "correctOptionId": "option:rtg-2026:m37:aula-04:c2:b",
        "feedback": {
          "correct": "A matriz decodificada revela marcas incorporadas.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m37:profile",
          "source:rtg-2026:m37:options"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m37:aula-05:c1",
        "competencyIds": [
          "competency:rtg-2026:m37:aula-05"
        ],
        "prompt": "Que elemento da segunda série aponta para a primeira?",
        "options": [
          {
            "id": "option:rtg-2026:m37:aula-05:c1:a",
            "label": "A colisão"
          },
          {
            "id": "option:rtg-2026:m37:aula-05:c1:b",
            "label": "A ligação quebrada"
          },
          {
            "id": "option:rtg-2026:m37:aula-05:c1:c",
            "label": "O mapa restrito"
          },
          {
            "id": "option:rtg-2026:m37:aula-05:c1:d",
            "label": "A referência"
          }
        ],
        "correctOptionId": "option:rtg-2026:m37:aula-05:c1:d",
        "feedback": {
          "correct": "A referência contém a chave que leva ao outro objeto.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m37:profile",
          "source:rtg-2026:m37:options"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m37:aula-05:c2",
        "competencyIds": [
          "competency:rtg-2026:m37:aula-05"
        ],
        "prompt": "Qual achado sugere colisão na troca de chaves?",
        "options": [
          {
            "id": "option:rtg-2026:m37:aula-05:c2:a",
            "label": "A tabela associa a chave azul à verde."
          },
          {
            "id": "option:rtg-2026:m37:aula-05:c2:b",
            "label": "Uma seta liga a segunda série à primeira."
          },
          {
            "id": "option:rtg-2026:m37:aula-05:c2:c",
            "label": "Dois alvos diferentes receberam a mesma chave."
          },
          {
            "id": "option:rtg-2026:m37:aula-05:c2:d",
            "label": "A busca pela chave antiga falha."
          }
        ],
        "correctOptionId": "option:rtg-2026:m37:aula-05:c2:c",
        "feedback": {
          "correct": "A colisão confunde destinos distintos.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m37:profile",
          "source:rtg-2026:m37:options"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m37:aula-06:c1",
        "competencyIds": [
          "competency:rtg-2026:m37:aula-06"
        ],
        "prompt": "Que princípio orienta cortar uma biografia sem interesse didático?",
        "options": [
          {
            "id": "option:rtg-2026:m37:aula-06:c1:a",
            "label": "A minimização"
          },
          {
            "id": "option:rtg-2026:m37:aula-06:c1:b",
            "label": "O evento conhecido"
          },
          {
            "id": "option:rtg-2026:m37:aula-06:c1:c",
            "label": "A retenção para análise"
          },
          {
            "id": "option:rtg-2026:m37:aula-06:c1:d",
            "label": "A profissão rara"
          }
        ],
        "correctOptionId": "option:rtg-2026:m37:aula-06:c1:a",
        "feedback": {
          "correct": "Manter apenas o necessário reduz as pistas biográficas.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m37:profile",
          "source:rtg-2026:m37:options"
        ]
      },
      {
        "id": "checkpoint-item:rtg-2026:m37:aula-06:c2",
        "competencyIds": [
          "competency:rtg-2026:m37:aula-06"
        ],
        "prompt": "Qual detalhe pode ser cruzado com uma comemoração pública?",
        "options": [
          {
            "id": "option:rtg-2026:m37:aula-06:c2:a",
            "label": "A cópia aguarda parecer em área restrita."
          },
          {
            "id": "option:rtg-2026:m37:aula-06:c2:b",
            "label": "A nota cita a única pessoa nessa função."
          },
          {
            "id": "option:rtg-2026:m37:aula-06:c2:c",
            "label": "A equipe retira uma biografia irrelevante."
          },
          {
            "id": "option:rtg-2026:m37:aula-06:c2:d",
            "label": "A descrição cita uma festa única."
          }
        ],
        "correctOptionId": "option:rtg-2026:m37:aula-06:c2:d",
        "feedback": {
          "correct": "O evento conhecido permite cruzar informações.",
          "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
        },
        "sourceIds": [
          "source:rtg-2026:m37:profile",
          "source:rtg-2026:m37:options"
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
      "claimId": "interaction:rtg-2026:m37:aula-01:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-01:i1:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-01:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-01:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-01:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-01:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-01:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-01:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "blank:rtg-2026:m37:aula-01:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "token:rtg-2026:m37:aula-01:i2:3",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "token:rtg-2026:m37:aula-01:i2:2",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "token:rtg-2026:m37:aula-01:i2:1",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-01:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-01:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-01:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "item:rtg-2026:m37:aula-01:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "item:rtg-2026:m37:aula-01:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "item:rtg-2026:m37:aula-01:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "item:rtg-2026:m37:aula-01:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-01:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-01:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-01:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-01:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m37:aula-01:i4:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-01:i4:1a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-01:i4:1b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m37:aula-01:i4:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-01:i4:2a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-01:i4:2b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-01:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-01:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-01:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m37:aula-01:i5:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m37:aula-01:i5:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m37:aula-01:i5:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m37:aula-01:i5:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-01:i5:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-01:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-01:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "step:rtg-2026:m37:aula-01:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "step:rtg-2026:m37:aula-01:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "step:rtg-2026:m37:aula-01:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-01:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-01:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-01:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-01:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-01:c1:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-01:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-01:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-01:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-01:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-01:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-01:c2:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-01:c2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-01:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-01:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-01:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-01:rg:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-01:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-01:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-01:rg:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-01:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-01:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-01:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-01:rt:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-01:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-01:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-01:rt:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-01:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-01:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-02:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-02:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-02:i1:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-02:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-02:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-02:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-02:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-02:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m37:aula-02:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-02:i2:1a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-02:i2:1b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "turn:rtg-2026:m37:aula-02:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-02:i2:2a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-02:i2:2b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-02:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-02:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-02:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "group:rtg-2026:m37:aula-02:i3:a",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "group:rtg-2026:m37:aula-02:i3:b",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "item:rtg-2026:m37:aula-02:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "item:rtg-2026:m37:aula-02:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "item:rtg-2026:m37:aula-02:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "item:rtg-2026:m37:aula-02:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-02:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-02:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-02:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-02:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m37:aula-02:i4:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m37:aula-02:i4:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m37:aula-02:i4:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m37:aula-02:i4:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-02:i4:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-02:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-02:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-02:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m37:aula-02:i5:1",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m37:aula-02:i5:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m37:aula-02:i5:3",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m37:aula-02:i5:4",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m37:aula-02:i5:5",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m37:aula-02:i5:6",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-02:i5:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-02:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-02:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "step:rtg-2026:m37:aula-02:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "step:rtg-2026:m37:aula-02:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "step:rtg-2026:m37:aula-02:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-02:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-02:c1:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-02:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-02:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-02:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-02:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-02:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-02:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-02:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-02:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-02:c2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-02:c2:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-02:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-02:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-02:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-02:rg:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-02:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-02:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-02:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-02:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-02:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-02:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-02:rt:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-02:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-02:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-02:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-02:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-02:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-03:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-03:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-03:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-03:i1:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-03:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-03:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-03:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-03:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "frame:rtg-2026:m37:aula-03:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "frame:rtg-2026:m37:aula-03:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "frame:rtg-2026:m37:aula-03:i2:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-03:i2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-03:i2:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-03:i2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-03:i2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-03:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-03:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-03:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m37:aula-03:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m37:aula-03:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m37:aula-03:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m37:aula-03:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-03:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-03:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-03:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-03:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m37:aula-03:i4:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-03:i4:1a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-03:i4:1b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m37:aula-03:i4:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-03:i4:2a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-03:i4:2b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-03:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-03:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-03:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "blank:rtg-2026:m37:aula-03:i5:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "token:rtg-2026:m37:aula-03:i5:3",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "token:rtg-2026:m37:aula-03:i5:2",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "token:rtg-2026:m37:aula-03:i5:1",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-03:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-03:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "step:rtg-2026:m37:aula-03:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "step:rtg-2026:m37:aula-03:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "step:rtg-2026:m37:aula-03:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-03:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-03:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-03:c1:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-03:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-03:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-03:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-03:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-03:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-03:c2:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-03:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-03:c2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-03:c2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-03:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-03:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-03:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-03:rg:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-03:rg:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-03:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-03:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-03:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-03:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-03:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-03:rt:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-03:rt:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-03:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-03:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-03:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-03:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-04:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-04:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-04:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-04:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-04:i1:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-04:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-04:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-04:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-04:i2:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-04:i2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-04:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-04:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-04:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "item:rtg-2026:m37:aula-04:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "item:rtg-2026:m37:aula-04:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "item:rtg-2026:m37:aula-04:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "item:rtg-2026:m37:aula-04:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-04:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-04:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-04:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-04:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m37:aula-04:i4:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-04:i4:1a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-04:i4:1b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "turn:rtg-2026:m37:aula-04:i4:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-04:i4:2a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-04:i4:2b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-04:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-04:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-04:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m37:aula-04:i5:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m37:aula-04:i5:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m37:aula-04:i5:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m37:aula-04:i5:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-04:i5:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-04:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-04:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "step:rtg-2026:m37:aula-04:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "step:rtg-2026:m37:aula-04:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "step:rtg-2026:m37:aula-04:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-04:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-04:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-04:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-04:c1:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-04:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-04:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-04:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-04:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-04:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-04:c2:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-04:c2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-04:c2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-04:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-04:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-04:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-04:rg:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-04:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-04:rg:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-04:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-04:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-04:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-04:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-04:rt:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-04:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-04:rt:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-04:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-04:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-04:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-05:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-05:i1:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-05:i1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-05:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-05:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-05:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-05:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-05:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m37:aula-05:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m37:aula-05:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m37:aula-05:i2:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m37:aula-05:i2:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-05:i2:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-05:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-05:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-05:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "blank:rtg-2026:m37:aula-05:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "token:rtg-2026:m37:aula-05:i3:2",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "token:rtg-2026:m37:aula-05:i3:3",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "token:rtg-2026:m37:aula-05:i3:1",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-05:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-05:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-05:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m37:aula-05:i4:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-05:i4:1a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-05:i4:1b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m37:aula-05:i4:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-05:i4:2a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-05:i4:2b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-05:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-05:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-05:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "item:rtg-2026:m37:aula-05:i5:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "item:rtg-2026:m37:aula-05:i5:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "item:rtg-2026:m37:aula-05:i5:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "item:rtg-2026:m37:aula-05:i5:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-05:i5:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-05:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-05:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "step:rtg-2026:m37:aula-05:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "step:rtg-2026:m37:aula-05:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "step:rtg-2026:m37:aula-05:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-05:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-05:c1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-05:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-05:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-05:c1:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-05:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-05:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-05:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-05:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-05:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-05:c2:c",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-05:c2:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-05:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-05:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-05:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-05:rg:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-05:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-05:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-05:rg:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-05:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-05:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-05:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-05:rt:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-05:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-05:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-05:rt:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-05:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-05:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-06:i1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-06:i1:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-06:i1:b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-06:i1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-06:i1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-06:i1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-06:i1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-06:i2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "turn:rtg-2026:m37:aula-06:i2:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-06:i2:1a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-06:i2:1b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "turn:rtg-2026:m37:aula-06:i2:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-06:i2:2a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-06:i2:2b",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-06:i2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-06:i2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-06:i3:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "group:rtg-2026:m37:aula-06:i3:a",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "group:rtg-2026:m37:aula-06:i3:b",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "item:rtg-2026:m37:aula-06:i3:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "item:rtg-2026:m37:aula-06:i3:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "item:rtg-2026:m37:aula-06:i3:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "item:rtg-2026:m37:aula-06:i3:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-06:i3:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-06:i3:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-06:i3:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-06:i4:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m37:aula-06:i4:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m37:aula-06:i4:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m37:aula-06:i4:3",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "pair:rtg-2026:m37:aula-06:i4:4",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-06:i4:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-06:i4:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-06:i4:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-06:i5:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m37:aula-06:i5:1",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m37:aula-06:i5:2",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "statement:rtg-2026:m37:aula-06:i5:3",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m37:aula-06:i5:4",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m37:aula-06:i5:5",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "statement:rtg-2026:m37:aula-06:i5:6",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-06:i5:answer",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-06:i5:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "interaction:rtg-2026:m37:aula-06:i5:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "step:rtg-2026:m37:aula-06:abertura:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "step:rtg-2026:m37:aula-06:conceito:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "step:rtg-2026:m37:aula-06:fecho:presentation",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-06:c1:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-06:c1:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-06:c1:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-06:c1:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-06:c1:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-06:c1:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-06:c1:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-06:c2:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-06:c2:a",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-06:c2:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-06:c2:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-06:c2:d",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-06:c2:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "checkpoint-item:rtg-2026:m37:aula-06:c2:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-06:guiada:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-06:rg:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-06:rg:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-06:rg:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-06:rg:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-06:guiada:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-06:guiada:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-06:transferencia:prompt",
      "claimKind": "prompt",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-06:rt:a",
      "claimKind": "correct-answer",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "option:rtg-2026:m37:aula-06:rt:b",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-06:rt:c",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "option:rtg-2026:m37:aula-06:rt:d",
      "claimKind": "distractor",
      "provenanceKind": "authorial-distractor",
      "sourceIds": []
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-06:transferencia:feedback:correct",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    },
    {
      "claimId": "recovery-item:rtg-2026:m37:aula-06:transferencia:feedback:incorrect",
      "claimKind": "feedback",
      "provenanceKind": "source-backed",
      "sourceIds": [
        "source:rtg-2026:m37:profile",
        "source:rtg-2026:m37:options"
      ]
    }
  ],
  "wide": {
    "schemaVersion": 1,
    "namespace": "rtg-2026",
    "recovery": [
      {
        "competencyId": "competency:rtg-2026:m37:aula-01",
        "hook": "O arquivo clínico mantém a versão original. Em uma área controlada, prepare uma cópia autorizada para ensino.",
        "guided": {
          "id": "recovery-item:rtg-2026:m37:aula-01:guiada",
          "competencyIds": [
            "competency:rtg-2026:m37:aula-01"
          ],
          "prompt": "O que mostra que alguém conferiu a exportação pronta?",
          "options": [
            {
              "id": "option:rtg-2026:m37:aula-01:rg:a",
              "label": "A equipe trata a duplicata isolada."
            },
            {
              "id": "option:rtg-2026:m37:aula-01:rg:b",
              "label": "O estudo permanece no arquivo clínico."
            },
            {
              "id": "option:rtg-2026:m37:aula-01:rg:c",
              "label": "Só revisores abrem o diretório."
            },
            {
              "id": "option:rtg-2026:m37:aula-01:rg:d",
              "label": "Lia inspeciona o pacote pronto."
            }
          ],
          "correctOptionId": "option:rtg-2026:m37:aula-01:rg:d",
          "feedback": {
            "correct": "A revisão final avalia a saída.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m37:profile",
            "source:rtg-2026:m37:options"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m37:aula-01:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m37:aula-01"
          ],
          "prompt": "Na estação de ensino, o que acontece com a cópia de trabalho?",
          "options": [
            {
              "id": "option:rtg-2026:m37:aula-01:rt:a",
              "label": "preserva o histórico"
            },
            {
              "id": "option:rtg-2026:m37:aula-01:rt:b",
              "label": "limita o acesso"
            },
            {
              "id": "option:rtg-2026:m37:aula-01:rt:c",
              "label": "avalia a saída"
            },
            {
              "id": "option:rtg-2026:m37:aula-01:rt:d",
              "label": "recebe o tratamento"
            }
          ],
          "correctOptionId": "option:rtg-2026:m37:aula-01:rt:d",
          "feedback": {
            "correct": "A equipe trata a duplicata isolada.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m37:profile",
            "source:rtg-2026:m37:options"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:m37:aula-02",
        "hook": "O visor apresenta uma seleção de campos. Um atributo privado pode carregar texto mesmo quando fica fora da tela.",
        "guided": {
          "id": "recovery-item:rtg-2026:m37:aula-02:guiada",
          "competencyIds": [
            "competency:rtg-2026:m37:aula-02"
          ],
          "prompt": "Que exemplo revela uma pista indireta no texto livre?",
          "options": [
            {
              "id": "option:rtg-2026:m37:aula-02:rg:a",
              "label": "A nota menciona uma ocupação rara."
            },
            {
              "id": "option:rtg-2026:m37:aula-02:rg:b",
              "label": "A ficha exibe um nome completo."
            },
            {
              "id": "option:rtg-2026:m37:aula-02:rg:c",
              "label": "Há texto em um atributo desconhecido."
            },
            {
              "id": "option:rtg-2026:m37:aula-02:rg:d",
              "label": "A busca pelo código abre a ficha."
            }
          ],
          "correctOptionId": "option:rtg-2026:m37:aula-02:rg:a",
          "feedback": {
            "correct": "O comentário livre pode conter pistas.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m37:profile",
            "source:rtg-2026:m37:options"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m37:aula-02:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m37:aula-02"
          ],
          "prompt": "No cartão de cadastro, qual o efeito de exibir o nome completo?",
          "options": [
            {
              "id": "option:rtg-2026:m37:aula-02:rt:a",
              "label": "identifica diretamente"
            },
            {
              "id": "option:rtg-2026:m37:aula-02:rt:b",
              "label": "exige avaliar o conteúdo"
            },
            {
              "id": "option:rtg-2026:m37:aula-02:rt:c",
              "label": "liga à ficha clínica"
            },
            {
              "id": "option:rtg-2026:m37:aula-02:rt:d",
              "label": "pode conter pistas"
            }
          ],
          "correctOptionId": "option:rtg-2026:m37:aula-02:rt:a",
          "feedback": {
            "correct": "A ficha exibe um nome completo.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m37:profile",
            "source:rtg-2026:m37:options"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:m37:aula-03",
        "hook": "Um texto pode fazer parte dos próprios valores dos pixels. Alterar atributos deixa esses valores intactos.",
        "guided": {
          "id": "recovery-item:rtg-2026:m37:aula-03:guiada",
          "competencyIds": [
            "competency:rtg-2026:m37:aula-03"
          ],
          "prompt": "Como reconhecer a revisão posterior à exportação?",
          "options": [
            {
              "id": "option:rtg-2026:m37:aula-03:rg:a",
              "label": "Ao levantar a tarja, voltam as letras."
            },
            {
              "id": "option:rtg-2026:m37:aula-03:rg:b",
              "label": "Lia percorre a série exportada."
            },
            {
              "id": "option:rtg-2026:m37:aula-03:rg:c",
              "label": "As letras ocupam células da grade."
            },
            {
              "id": "option:rtg-2026:m37:aula-03:rg:d",
              "label": "O nome aparece na lista de atributos."
            }
          ],
          "correctOptionId": "option:rtg-2026:m37:aula-03:rg:b",
          "feedback": {
            "correct": "A inspeção final confere o resultado.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m37:profile",
            "source:rtg-2026:m37:options"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m37:aula-03:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m37:aula-03"
          ],
          "prompt": "No arquivo decodificado, que função tem a matriz?",
          "options": [
            {
              "id": "option:rtg-2026:m37:aula-03:rt:a",
              "label": "confere o resultado"
            },
            {
              "id": "option:rtg-2026:m37:aula-03:rt:b",
              "label": "guarda os pixels"
            },
            {
              "id": "option:rtg-2026:m37:aula-03:rt:c",
              "label": "reúne atributos"
            },
            {
              "id": "option:rtg-2026:m37:aula-03:rt:d",
              "label": "encobre a inscrição"
            }
          ],
          "correctOptionId": "option:rtg-2026:m37:aula-03:rt:b",
          "feedback": {
            "correct": "As letras ocupam células da grade.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m37:profile",
            "source:rtg-2026:m37:options"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:m37:aula-04",
        "hook": "Uma seta pode vir de um gráfico independente. Mude uma camada por vez numa cópia de teste e observe a diferença.",
        "guided": {
          "id": "recovery-item:rtg-2026:m37:aula-04:guiada",
          "competencyIds": [
            "competency:rtg-2026:m37:aula-04"
          ],
          "prompt": "Qual pista sugere uma anotação ligada à apresentação salva?",
          "options": [
            {
              "id": "option:rtg-2026:m37:aula-04:rg:a",
              "label": "Uma data some ao ocultar a legenda."
            },
            {
              "id": "option:rtg-2026:m37:aula-04:rg:b",
              "label": "O traço ocupa pixels da imagem base."
            },
            {
              "id": "option:rtg-2026:m37:aula-04:rg:c",
              "label": "Abrir a apresentação traz a seta de volta."
            },
            {
              "id": "option:rtg-2026:m37:aula-04:rg:d",
              "label": "A seta desaparece ao desligar gráficos."
            }
          ],
          "correctOptionId": "option:rtg-2026:m37:aula-04:rg:c",
          "feedback": {
            "correct": "O arquivo de apresentação guarda instruções de exibição.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m37:profile",
            "source:rtg-2026:m37:options"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m37:aula-04:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m37:aula-04"
          ],
          "prompt": "Na estação, o que a camada gráfica pode acrescentar?",
          "options": [
            {
              "id": "option:rtg-2026:m37:aula-04:rt:a",
              "label": "revela marcas incorporadas"
            },
            {
              "id": "option:rtg-2026:m37:aula-04:rt:b",
              "label": "guarda instruções de exibição"
            },
            {
              "id": "option:rtg-2026:m37:aula-04:rt:c",
              "label": "pode conter setas"
            },
            {
              "id": "option:rtg-2026:m37:aula-04:rt:d",
              "label": "exibe campos na tela"
            }
          ],
          "correctOptionId": "option:rtg-2026:m37:aula-04:rt:c",
          "feedback": {
            "correct": "A seta desaparece ao desligar gráficos.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m37:profile",
            "source:rtg-2026:m37:options"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:m37:aula-05",
        "hook": "Quando o perfil exige substituir um identificador único, mantenha a substituição coerente em todas as referências ao mesmo objeto.",
        "guided": {
          "id": "recovery-item:rtg-2026:m37:aula-05:guiada",
          "competencyIds": [
            "competency:rtg-2026:m37:aula-05"
          ],
          "prompt": "Que sintoma indica uma referência sem destino?",
          "options": [
            {
              "id": "option:rtg-2026:m37:aula-05:rg:a",
              "label": "A tabela associa a chave azul à verde."
            },
            {
              "id": "option:rtg-2026:m37:aula-05:rg:b",
              "label": "Uma seta liga a segunda série à primeira."
            },
            {
              "id": "option:rtg-2026:m37:aula-05:rg:c",
              "label": "Dois alvos diferentes receberam a mesma chave."
            },
            {
              "id": "option:rtg-2026:m37:aula-05:rg:d",
              "label": "A busca pela chave antiga falha."
            }
          ],
          "correctOptionId": "option:rtg-2026:m37:aula-05:rg:d",
          "feedback": {
            "correct": "A ligação quebrada perde o destino.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m37:profile",
            "source:rtg-2026:m37:options"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m37:aula-05:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m37:aula-05"
          ],
          "prompt": "Ao transformar outra série do lote, para que serve o mapa restrito?",
          "options": [
            {
              "id": "option:rtg-2026:m37:aula-05:rt:a",
              "label": "aponta para outro objeto"
            },
            {
              "id": "option:rtg-2026:m37:aula-05:rt:b",
              "label": "confunde destinos distintos"
            },
            {
              "id": "option:rtg-2026:m37:aula-05:rt:c",
              "label": "perde o destino"
            },
            {
              "id": "option:rtg-2026:m37:aula-05:rt:d",
              "label": "associa chaves antigas e novas"
            }
          ],
          "correctOptionId": "option:rtg-2026:m37:aula-05:rt:d",
          "feedback": {
            "correct": "A tabela associa a chave azul à verde.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m37:profile",
            "source:rtg-2026:m37:options"
          ]
        }
      },
      {
        "competencyId": "competency:rtg-2026:m37:aula-06",
        "hook": "Uma ocupação rara combinada com um evento conhecido pode tornar alguém reconhecível mesmo sem o nome.",
        "guided": {
          "id": "recovery-item:rtg-2026:m37:aula-06:guiada",
          "competencyIds": [
            "competency:rtg-2026:m37:aula-06"
          ],
          "prompt": "Que ação mantém o pacote sob controle enquanto há dúvida?",
          "options": [
            {
              "id": "option:rtg-2026:m37:aula-06:rg:a",
              "label": "A cópia aguarda parecer em área restrita."
            },
            {
              "id": "option:rtg-2026:m37:aula-06:rg:b",
              "label": "A nota cita a única pessoa nessa função."
            },
            {
              "id": "option:rtg-2026:m37:aula-06:rg:c",
              "label": "A equipe retira uma biografia irrelevante."
            },
            {
              "id": "option:rtg-2026:m37:aula-06:rg:d",
              "label": "A descrição cita uma festa única."
            }
          ],
          "correctOptionId": "option:rtg-2026:m37:aula-06:rg:a",
          "feedback": {
            "correct": "A retenção para análise interrompe a saída.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m37:profile",
            "source:rtg-2026:m37:options"
          ]
        },
        "transfer": {
          "id": "recovery-item:rtg-2026:m37:aula-06:transferencia",
          "competencyIds": [
            "competency:rtg-2026:m37:aula-06"
          ],
          "prompt": "Em uma comunidade pequena, como uma profissão rara afeta a busca?",
          "options": [
            {
              "id": "option:rtg-2026:m37:aula-06:rt:a",
              "label": "restringe o grupo"
            },
            {
              "id": "option:rtg-2026:m37:aula-06:rt:b",
              "label": "reduz detalhes dispensáveis"
            },
            {
              "id": "option:rtg-2026:m37:aula-06:rt:c",
              "label": "permite cruzar informações"
            },
            {
              "id": "option:rtg-2026:m37:aula-06:rt:d",
              "label": "interrompe a saída"
            }
          ],
          "correctOptionId": "option:rtg-2026:m37:aula-06:rt:a",
          "feedback": {
            "correct": "A nota cita a única pessoa nessa função.",
            "incorrect": "Ainda não. Releia o enunciado e compare cada alternativa com o conceito da aula."
          },
          "sourceIds": [
            "source:rtg-2026:m37:profile",
            "source:rtg-2026:m37:options"
          ]
        }
      }
    ],
    "images": [
      {
        "id": "image:rtg-2026:m08:torax-pa-adulto-01",
        "file": "radiant-app/assets/content/rtg-2026/imagens/m08/torax-pa-adulto-01.jpg",
        "sourcePage": "https://commons.wikimedia.org/wiki/File:Normal_posteroanterior_(PA)_chest_radiograph_(X-ray).jpg",
        "author": "Mikael Häggström",
        "license": "CC0 1.0",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "retrievedAt": "2026-11-07",
        "sha256Original": "4cbbcf805291db949e4ff085ca3c7258b2823de21b2857ae684e6c91ff9a38a4",
        "sha256Asset": "4e6e2de058c5adb212e0427b1350d768eab04e02b564eeffdd3b86adb1737952",
        "modification": "redução",
        "alt": "Radiografia do tórax em tons de cinza, em formato vertical. Nos cantos superiores há as marcações de texto Dx, à esquerda de quem olha, e Sin, à direita.",
        "width": 1049,
        "height": 1200
      },
      {
        "id": "image:rtg-2026:m08:torax-perfil-adulto-01",
        "file": "radiant-app/assets/content/rtg-2026/imagens/m08/torax-perfil-adulto-01.jpg",
        "sourcePage": "https://commons.wikimedia.org/wiki/File:Normal_lateral_chest_radiograph_(X-ray).jpg",
        "author": "Mikael Häggström",
        "license": "CC0 1.0",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "retrievedAt": "2026-11-07",
        "sha256Original": "d22911286846412a02aa484ffb8140e46cd3f5a2aab4687b63645075fa4e793b",
        "sha256Asset": "734608cdfe8ce0f89d18392a838bbd7e76c340dbe3eddd5e8af2280915707c4a",
        "modification": "redução",
        "alt": "Radiografia do tórax em tons de cinza, em formato vertical. Não há marcações de texto visíveis.",
        "width": 865,
        "height": 1200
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
      "materialSha256": "bdb583a747514fca57656587391fa7768140cb1b2bc107d7d2646e83de800328"
    },
    {
      "schemaVersion": 1,
      "gate": "editorial",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "bdb583a747514fca57656587391fa7768140cb1b2bc107d7d2646e83de800328"
    },
    {
      "schemaVersion": 1,
      "gate": "accessibility",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "bdb583a747514fca57656587391fa7768140cb1b2bc107d7d2646e83de800328"
    },
    {
      "schemaVersion": 1,
      "gate": "rights",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "bdb583a747514fca57656587391fa7768140cb1b2bc107d7d2646e83de800328"
    },
    {
      "schemaVersion": 1,
      "gate": "schema",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "bdb583a747514fca57656587391fa7768140cb1b2bc107d7d2646e83de800328"
    },
    {
      "schemaVersion": 1,
      "gate": "product",
      "decision": "approved",
      "reviewerRole": "ai-review-delegated",
      "reviewerRef": "claude-fable-5.1:ADR-2026-11-05",
      "decidedAt": "2026-11-06T00:00:00.000Z",
      "materialSha256": "bdb583a747514fca57656587391fa7768140cb1b2bc107d7d2646e83de800328"
    }
  ],
  "promotedAt": "2026-11-06T00:00:00.000Z",
  "promotionRef": "ADR-2026-11-05-delegacao-de-decisao-e-producao-ampla"
};
