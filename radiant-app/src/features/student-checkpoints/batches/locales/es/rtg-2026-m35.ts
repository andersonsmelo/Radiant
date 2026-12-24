// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M35_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m35",
  "unitId": "unit:rtg-2026:m35",
  "contentVersion": "rtg-2026-m35-v1",
  "locale": "es",
  "materialSha256": "f872b1e5d4668de7959864dfb8fc977892a56a4da96479fce5b4c90ee7ae5576",
  "presentation": {
    "title": "Equipo ante interrupciones",
    "description": "Practica la reanudación de tareas, el diálogo y el reparto de responsabilidades en la sala.",
    "unitTitle": "Equipo ante interrupciones",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Equipo ante interrupciones."
    }
  },
  "activities": {
    "activity:rtg-2026:m35:aula-01": {
      "step:rtg-2026:m35:aula-01:abertura": {
        "kind": "presentation",
        "title": "Dos tareas a la vez",
        "body": "Hoy aprenderás a localizar el paso vulnerable a una interrupción.",
        "dialogue": {
          "setting": "Cambio de turno",
          "lines": [
            {
              "text": "Sonó el teléfono entre la pulsera y la solicitud. ¿Dónde me quedé?"
            },
            {
              "text": "Antes de marcar la ficha, dime qué fuentes llegaste a comparar."
            }
          ]
        }
      },
      "step:rtg-2026:m35:aula-01:conceito": {
        "kind": "presentation",
        "title": "Dos tareas a la vez",
        "body": "Una interrupción separa lo que viste de lo que llegaste a comparar. Al verificar la identidad distingue lectura, comparación y registro. Si cambia la pantalla, pausa la tarea y vuelve a la fuente con el equipo. Recordar un nombre no demuestra que siga abierta la misma solicitud.",
        "keyPoints": [
          "Al verificar la identidad distingue lectura, comparación y registro.",
          "Recordar un nombre no demuestra que siga abierta la misma solicitud."
        ]
      },
      "interaction:rtg-2026:m35:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Antes de abrir la solicitud Lia dice que leyó la pulsera. ¿Qué paso completó?",
        "help": "¿Cuántas fuentes ha consultado Lia hasta ahora?",
        "feedback": {
          "correct": "Lia obtuvo los datos de la pulsera y aún debe contrastarlos.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Antes de abrir la solicitud Lia dice que leyó la pulsera. ¿Qué paso completó?",
        "options": {
          "option:rtg-2026:m35:aula-01:i1:a": {
            "label": "Interrupción",
            "explanation": "Ninguna otra tarea apartó a Lia de la pulsera."
          },
          "option:rtg-2026:m35:aula-01:i1:b": {
            "label": "Comparación",
            "explanation": "Sin abrir la solicitud Lia aún no tiene una segunda fuente."
          },
          "option:rtg-2026:m35:aula-01:i1:c": {
            "label": "Lectura",
            "explanation": "Lia obtuvo los datos de la pulsera y aún debe contrastarlos."
          },
          "option:rtg-2026:m35:aula-01:i1:d": {
            "label": "Reanudación",
            "explanation": "Para reanudar tendría que haber una pausa previa que Lia no mencionó."
          }
        }
      },
      "interaction:rtg-2026:m35:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Una llamada apartó a Duda de la pantalla de identificación. ¿Cómo la ayudas a retomar la tarea?",
        "help": "La solicitud visible pudo cambiar durante la llamada.",
        "feedback": {
          "correct": "Localizaste el corte entre lectura y comparación.",
          "incorrect": "Tras la llamada confirma qué solicitud quedó abierta antes de usar los datos."
        },
        "prompt": "Una llamada apartó a Duda de la pantalla de identificación. ¿Cómo la ayudas a retomar la tarea?",
        "turns": {
          "turn:rtg-2026:m35:aula-01:i2:1": {
            "line": "Recuerdo el nombre. ¿Sigo?",
            "options": {
              "option:rtg-2026:m35:aula-01:i2:1a": {
                "label": "Reinicia la verificación.",
                "reply": "Volveré a abrir la ficha para compararla con la pulsera."
              },
              "option:rtg-2026:m35:aula-01:i2:1b": {
                "label": "Usa el nombre recordado para cerrar el registro.",
                "reply": "Recuerdo el nombre, pero la pantalla pudo cambiar."
              }
            }
          },
          "turn:rtg-2026:m35:aula-01:i2:2": {
            "line": "Al contestar entre las lecturas, ¿qué pasó con la verificación?",
            "options": {
              "option:rtg-2026:m35:aula-01:i2:2a": {
                "label": "Atender ya fue reanudar la verificación.",
                "reply": "Pero sigo al teléfono y aún no volví a la ficha."
              },
              "option:rtg-2026:m35:aula-01:i2:2b": {
                "label": "La llamada interrumpió la verificación.",
                "reply": "La llamada desvía la atención antes de comparar las fuentes."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m35:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Si suena el teléfono tras leer la pulsera, ¿en qué orden haces la pausa y repites la verificación?",
        "help": "Vuelve a las fuentes antes de cerrar el registro.",
        "feedback": {
          "correct": "Lee la pulsera y abre la solicitud. Al recibir la llamada, indica la pausa.",
          "incorrect": "Al volver, recupera las fuentes originales. Repite la comparación antes de registrar."
        },
        "prompt": "Si suena el teléfono tras leer la pulsera, ¿en qué orden haces la pausa y repites la verificación?",
        "items": {
          "item:rtg-2026:m35:aula-01:i3:4": "Repite la comparación antes de registrar.",
          "item:rtg-2026:m35:aula-01:i3:1": "Lee la pulsera y abre la solicitud.",
          "item:rtg-2026:m35:aula-01:i3:2": "Al recibir la llamada, indica la pausa.",
          "item:rtg-2026:m35:aula-01:i3:3": "Al volver, recupera las fuentes originales."
        }
      },
      "interaction:rtg-2026:m35:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: En el relato del otro turno, ¿qué fragmento indica cada paso de identificación?",
        "help": "Distingue abrir la ficha de contrastar los datos.",
        "feedback": {
          "correct": "La lectura recoge datos de una sola fuente. Una demanda simultánea rompe la secuencia iniciada.",
          "incorrect": "Recuperar la fuente marca el reinicio tras la pausa. Se contrastan dos fuentes para verificar si coinciden los datos."
        },
        "prompt": "En el relato del otro turno, ¿qué fragmento indica cada paso de identificación?",
        "pairs": {
          "pair:rtg-2026:m35:aula-01:i4:1": {
            "left": "Lectura",
            "right": "Copié los datos de la pantalla."
          },
          "pair:rtg-2026:m35:aula-01:i4:2": {
            "left": "Interrupción",
            "right": "Otro equipo pidió ayuda en ese instante."
          },
          "pair:rtg-2026:m35:aula-01:i4:3": {
            "left": "Reanudación",
            "right": "Volví al registro original para empezar de nuevo."
          },
          "pair:rtg-2026:m35:aula-01:i4:4": {
            "left": "Comparación",
            "right": "Comparé el nombre y la fecha de nacimiento en ambas fuentes."
          }
        }
      },
      "interaction:rtg-2026:m35:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué evento de la verificación describe Caio al decir que otro equipo pidió ayuda en ese instante?",
        "help": "Observa qué desvió la atención de Caio.",
        "feedback": {
          "correct": "La petición de ayuda apartó a Caio de la comparación en curso.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué evento de la verificación describe Caio al decir que otro equipo pidió ayuda en ese instante?",
        "context": "Caio comparaba la pulsera con la solicitud cuando lo llamaron de la sala vecina.",
        "options": {
          "option:rtg-2026:m35:aula-01:i5:a": {
            "label": "Interrupción",
            "explanation": "La petición de ayuda apartó a Caio de la comparación en curso."
          },
          "option:rtg-2026:m35:aula-01:i5:b": {
            "label": "Lectura",
            "explanation": "Caio ya había leído la pulsera cuando lo llamaron."
          },
          "option:rtg-2026:m35:aula-01:i5:c": {
            "label": "Reanudación",
            "explanation": "El relato termina antes de que Caio vuelva a la estación."
          },
          "option:rtg-2026:m35:aula-01:i5:d": {
            "label": "Comparación",
            "explanation": "La comparación era la tarea que suspendió la llamada."
          }
        }
      },
      "step:rtg-2026:m35:aula-01:fecho": {
        "kind": "presentation",
        "title": "Dos tareas a la vez",
        "body": "Tras una interrupción, di hasta dónde llegaste. Si cambió la pantalla, recupera las fuentes antes de terminar la verificación."
      }
    },
    "activity:rtg-2026:m35:aula-02": {
      "step:rtg-2026:m35:aula-02:abertura": {
        "kind": "presentation",
        "title": "Reanudación segura",
        "body": "Hoy aprenderás a distinguir el último paso confirmado del siguiente pendiente.",
        "dialogue": {
          "setting": "Cambio de turno",
          "lines": [
            {
              "text": "Volvió la pantalla. ¿Terminó el envío?"
            },
            {
              "text": "Veamos qué registró el origen y qué respondió el destino."
            }
          ]
        }
      },
      "step:rtg-2026:m35:aula-02:conceito": {
        "kind": "presentation",
        "title": "Reanudación segura",
        "body": "En el recorrido de la solicitud al archivo, una pantalla abierta solo indica dónde estás. Busca el último paso con evidencia, identifica lo pendiente y acuerda quién lo verificará. Si falta confirmación, comprueba el destino antes de reenviar. Registra la respuesta.",
        "keyPoints": [
          "Busca el último paso con evidencia, identifica lo pendiente y acuerda quién lo verificará.",
          "Si falta confirmación, comprueba el destino antes de reenviar."
        ]
      },
      "interaction:rtg-2026:m35:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: El historial de la estación solo indica que se envió la serie. ¿Qué evento quedó demostrado?",
        "help": "Mira de qué lado procede el mensaje.",
        "feedback": {
          "correct": "El registro de envío demuestra que la serie salió del origen.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "El historial de la estación solo indica que se envió la serie. ¿Qué evento quedó demostrado?",
        "options": {
          "option:rtg-2026:m35:aula-02:i1:a": {
            "label": "Resultado",
            "explanation": "El resultado de entrega depende de la respuesta del archivo."
          },
          "option:rtg-2026:m35:aula-02:i1:b": {
            "label": "Pendiente",
            "explanation": "La llegada está pendiente, pero se pregunta qué quedó registrado."
          },
          "option:rtg-2026:m35:aula-02:i1:c": {
            "label": "Asignación",
            "explanation": "El historial de la estación no elige quién hará la comprobación."
          },
          "option:rtg-2026:m35:aula-02:i1:d": {
            "label": "Salida",
            "explanation": "El registro de envío demuestra que la serie salió del origen."
          }
        }
      },
      "interaction:rtg-2026:m35:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda perdió la confirmación al bloquearse la pantalla. ¿Cómo evitas un envío duplicado?",
        "help": "Busca evidencia fuera de la estación de origen.",
        "feedback": {
          "correct": "Buscaste la confirmación donde debía llegar la serie.",
          "incorrect": "Reenviar sin consultar el archivo puede duplicar una serie entregada."
        },
        "prompt": "Duda perdió la confirmación al bloquearse la pantalla. ¿Cómo evitas un envío duplicado?",
        "turns": {
          "turn:rtg-2026:m35:aula-02:i2:1": {
            "line": "Ya salió. ¿Lo reenvío ya?",
            "options": {
              "option:rtg-2026:m35:aula-02:i2:1a": {
                "label": "Envía otra copia sin esperar confirmación.",
                "reply": "Podría duplicar una serie que ya llegó."
              },
              "option:rtg-2026:m35:aula-02:i2:1b": {
                "label": "Consulta el destino.",
                "reply": "Llamaré al equipo que recibe las series."
              }
            }
          },
          "turn:rtg-2026:m35:aula-02:i2:2": {
            "line": "Me falta el comprobante de la serie. ¿Cómo lo marco en el relevo?",
            "options": {
              "option:rtg-2026:m35:aula-02:i2:2a": {
                "label": "Marca la recepción como pendiente.",
                "reply": "Falta evidencia en el destino aunque figure la salida."
              },
              "option:rtg-2026:m35:aula-02:i2:2b": {
                "label": "Anota que la búsqueda ya fue asignada.",
                "reply": "Aún no acordé quién buscará el comprobante."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m35:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Tras un fallo de red, ¿en qué orden investigas un envío sin comprobante?",
        "help": "Identifica qué falta antes de repartir la búsqueda.",
        "feedback": {
          "correct": "Localiza el último evento registrado. Identifica la confirmación que falta.",
          "incorrect": "Acuerda quién verificará el destino. Registra la respuesta del destino."
        },
        "prompt": "Tras un fallo de red, ¿en qué orden investigas un envío sin comprobante?",
        "items": {
          "item:rtg-2026:m35:aula-02:i3:3": "Acuerda quién verificará el destino.",
          "item:rtg-2026:m35:aula-02:i3:1": "Localiza el último evento registrado.",
          "item:rtg-2026:m35:aula-02:i3:4": "Registra la respuesta del destino.",
          "item:rtg-2026:m35:aula-02:i3:2": "Identifica la confirmación que falta."
        }
      },
      "interaction:rtg-2026:m35:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: El equipo intercambió mensajes sobre un aviso. ¿Qué papel cumple cada uno en el seguimiento?",
        "help": "Una petición al compañero aún espera respuesta.",
        "feedback": {
          "correct": "El evento registrado demuestra la salida sin demostrar la entrega. La falta de confirmación deja pendiente la entrega.",
          "incorrect": "Un compañero recibe la tarea de consultar el destino. La respuesta de quien recibió acredita la llegada."
        },
        "prompt": "El equipo intercambió mensajes sobre un aviso. ¿Qué papel cumple cada uno en el seguimiento?",
        "pairs": {
          "pair:rtg-2026:m35:aula-02:i4:1": {
            "left": "Salida",
            "right": "El historial confirma que salió el mensaje."
          },
          "pair:rtg-2026:m35:aula-02:i4:2": {
            "left": "Pendiente",
            "right": "No sabemos si el equipo recibió el mensaje."
          },
          "pair:rtg-2026:m35:aula-02:i4:3": {
            "left": "Asignación",
            "right": "Caio, consulta al equipo que recibe los avisos."
          },
          "pair:rtg-2026:m35:aula-02:i4:4": {
            "left": "Resultado",
            "right": "El equipo confirmó la recepción del aviso completo."
          }
        }
      },
      "interaction:rtg-2026:m35:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: Si nadie sabe si llegó el aviso, ¿cómo clasificas esa información?",
        "help": "Distingue una duda abierta de una entrega demostrada.",
        "feedback": {
          "correct": "Sin comprobante aún queda por verificar la llegada.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Si nadie sabe si llegó el aviso, ¿cómo clasificas esa información?",
        "context": "La estación vuelve a funcionar y el aviso figura entre los enviados. El archivo no muestra comprobante.",
        "options": {
          "option:rtg-2026:m35:aula-02:i5:a": {
            "label": "Salida",
            "explanation": "Ver el aviso en enviados demuestra la salida y deja abierta la llegada."
          },
          "option:rtg-2026:m35:aula-02:i5:b": {
            "label": "Pendiente",
            "explanation": "Sin comprobante aún queda por verificar la llegada."
          },
          "option:rtg-2026:m35:aula-02:i5:c": {
            "label": "Resultado",
            "explanation": "La falta de comprobante no permite concluir que hubo un fallo."
          },
          "option:rtg-2026:m35:aula-02:i5:d": {
            "label": "Asignación",
            "explanation": "Para asignar la búsqueda habría que decir quién consultará el archivo."
          }
        }
      },
      "step:rtg-2026:m35:aula-02:fecho": {
        "kind": "presentation",
        "title": "Reanudación segura",
        "body": "En el relevo, informa del último evento comprobado, de lo que falta verificar y de quién buscará la respuesta."
      }
    },
    "activity:rtg-2026:m35:aula-03": {
      "step:rtg-2026:m35:aula-03:abertura": {
        "kind": "presentation",
        "title": "Comunicación en circuito cerrado",
        "body": "Hoy aprenderás a cerrar un mensaje con repetición y confirmación.",
        "dialogue": {
          "setting": "Cambio de turno",
          "lines": [
            {
              "text": "Dije que escuché. ¿Sabe el equipo qué entendí?"
            },
            {
              "text": "Dime qué vas a comprobar antes de mover la camilla."
            }
          ]
        }
      },
      "step:rtg-2026:m35:aula-03:conceito": {
        "kind": "presentation",
        "title": "Comunicación en circuito cerrado",
        "body": "Antes de mover la camilla, una persona dirige la petición a otra. Quien la recibe repite la acción y el objeto. Quien la hizo compara la repetición con la intención y confirma o corrige. Si corrige, escucha otra repetición. Entender la tarea y comunicar que se hizo son momentos distintos.",
        "keyPoints": [
          "Quien la recibe repite la acción y el objeto.",
          "Entender la tarea y comunicar que se hizo son momentos distintos."
        ]
      },
      "interaction:rtg-2026:m35:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Junto a la camilla Lia dice «Caio, comprueba los frenos». ¿Qué parte del intercambio inicia?",
        "help": "¿Quién da la primera instrucción?",
        "feedback": {
          "correct": "Lia llama a Caio por su nombre y especifica la acción sobre los frenos.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Junto a la camilla Lia dice «Caio, comprueba los frenos». ¿Qué parte del intercambio inicia?",
        "options": {
          "option:rtg-2026:m35:aula-03:i1:a": {
            "label": "Petición",
            "explanation": "Lia llama a Caio por su nombre y especifica la acción sobre los frenos."
          },
          "option:rtg-2026:m35:aula-03:i1:b": {
            "label": "Repetición",
            "explanation": "Caio repetirá la petición después de escuchar a Lia."
          },
          "option:rtg-2026:m35:aula-03:i1:c": {
            "label": "Confirmación",
            "explanation": "Aún no hay respuesta de Caio que Lia pueda validar."
          },
          "option:rtg-2026:m35:aula-03:i1:d": {
            "label": "Tarea hecha",
            "explanation": "Pedir la verificación no demuestra que se comprobaron los frenos."
          }
        }
      },
      "interaction:rtg-2026:m35:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Caio oyó la petición sobre los frenos. ¿Cómo puede saber Lia qué entendió Caio?",
        "help": "Incluye la acción y la parte de la camilla.",
        "feedback": {
          "correct": "La repetición permite corregir el objeto antes de actuar.",
          "incorrect": "Un simple «escuché» no aclara qué frenos entendió Caio que debía verificar."
        },
        "prompt": "Caio oyó la petición sobre los frenos. ¿Cómo puede saber Lia qué entendió Caio?",
        "turns": {
          "turn:rtg-2026:m35:aula-03:i2:1": {
            "line": "¿Basta decir que escuché?",
            "options": {
              "option:rtg-2026:m35:aula-03:i2:1a": {
                "label": "Repite la tarea.",
                "reply": "Diré en voz alta qué pienso comprobar."
              },
              "option:rtg-2026:m35:aula-03:i2:1b": {
                "label": "Di que escuchaste y espera otra instrucción.",
                "reply": "Si solo digo que escuché, Lia no sabrá qué tarea entendí."
              }
            }
          },
          "turn:rtg-2026:m35:aula-03:i2:2": {
            "line": "Si respondo «Voy a comprobar los frenos de la camilla», ¿qué parte del circuito hice?",
            "options": {
              "option:rtg-2026:m35:aula-03:i2:2a": {
                "label": "Confirmaste la frase de quien recibió.",
                "reply": "Pero Lia aún debe decirme si entendí su petición."
              },
              "option:rtg-2026:m35:aula-03:i2:2b": {
                "label": "Repetiste la petición.",
                "reply": "Quien recibe repite la acción y el objeto antes de actuar."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m35:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Si Caio oyó bien la petición, ¿en qué orden van las frases hasta completar la tarea?",
        "help": "La confirmación de lo entendido precede al informe de ejecución.",
        "feedback": {
          "correct": "Dirige la petición a un compañero. Escucha la repetición de la petición.",
          "incorrect": "Confirma que la repetición coincide con la petición. Recibe el informe tras la ejecución."
        },
        "prompt": "Si Caio oyó bien la petición, ¿en qué orden van las frases hasta completar la tarea?",
        "items": {
          "item:rtg-2026:m35:aula-03:i3:2": "Escucha la repetición de la petición.",
          "item:rtg-2026:m35:aula-03:i3:3": "Confirma que la repetición coincide con la petición.",
          "item:rtg-2026:m35:aula-03:i3:4": "Recibe el informe tras la ejecución.",
          "item:rtg-2026:m35:aula-03:i3:1": "Dirige la petición a un compañero."
        }
      },
      "interaction:rtg-2026:m35:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ronda rápida: En el ejercicio de la puerta Lia repite la tarea y luego informa del resultado. ¿Qué clasificaciones encajan?",
        "help": "Piensa quién habla y si la acción ya terminó.",
        "feedback": {
          "correct": "Quien la recibe repite la acción y el objeto.",
          "incorrect": "Entender la tarea y comunicar que se hizo son momentos distintos."
        },
        "prompt": "En el ejercicio de la puerta Lia repite la tarea y luego informa del resultado. ¿Qué clasificaciones encajan?",
        "statements": {
          "statement:rtg-2026:m35:aula-03:i4:1": {
            "text": "“Voy a comprobar la puerta de la sala.” · Petición.",
            "explanation": "La persona se dispone a actuar en vez de pedir algo a otra."
          },
          "statement:rtg-2026:m35:aula-03:i4:2": {
            "text": "“Voy a comprobar la puerta de la sala.” · Repetición.",
            "explanation": "La destinataria repite qué comprobará en la sala."
          },
          "statement:rtg-2026:m35:aula-03:i4:3": {
            "text": "“Sí, pedí la puerta de la sala.” · Confirmación.",
            "explanation": "Quien lo pidió reconoce la puerta que mencionó."
          },
          "statement:rtg-2026:m35:aula-03:i4:4": {
            "text": "“Lia, comprueba la puerta de la sala.” · Tarea hecha.",
            "explanation": "La instrucción a Lia deja la comprobación para después."
          },
          "statement:rtg-2026:m35:aula-03:i4:5": {
            "text": "“Sí, pedí la puerta de la sala.” · Repetición.",
            "explanation": "Quien pidió comprobar la puerta está validando la respuesta."
          },
          "statement:rtg-2026:m35:aula-03:i4:6": {
            "text": "“Lia, comprueba la puerta de la sala.” · Petición.",
            "explanation": "Lia recibe una tarea concreta sobre la puerta de la sala."
          }
        }
      },
      "interaction:rtg-2026:m35:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Animación explicativa: ¿Cómo comprueba el robot azul que el robot ámbar entendió la petición?",
        "help": "Compara la lista que va con la que vuelve.",
        "feedback": {
          "correct": "Lia repitió la misma acción sobre la misma lista.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo comprueba el robot azul que el robot ámbar entendió la petición?",
        "question": "Tras oír «Lia, comprueba la lista», Lia dice «Voy a comprobar la lista». ¿Qué paso es?",
        "steps": {
          "frame:rtg-2026:m35:aula-03:i5:1": {
            "caption": "El robot azul envía la petición al robot ámbar.",
            "description": "Robot azul a la izquierda y robot ámbar a la derecha. Un arco de puntos azules pasa por arriba, y un globo con una lista está junto al robot ámbar. Solo la moneda 1 está encendida."
          },
          "frame:rtg-2026:m35:aula-03:i5:2": {
            "caption": "Quien recibió la petición la devuelve para que el compañero compruebe lo entendido.",
            "description": "El globo con la lista está junto al robot azul. Puntos ámbar pasan por debajo y completan un círculo con los azules de arriba. Las monedas 1 y 2 están encendidas."
          },
          "frame:rtg-2026:m35:aula-03:i5:3": {
            "caption": "El robot azul confirma el mensaje devuelto y cierra el circuito.",
            "description": "Entre los robots hay un anillo cerrado, azul arriba y ámbar abajo. En el centro, la lista tiene un sello con una marca de confirmación. Las monedas 1, 2 y 3 están encendidas."
          }
        },
        "options": {
          "option:rtg-2026:m35:aula-03:i5:a": {
            "label": "Petición",
            "explanation": "La petición inicial vino de quien llamó a Lia, no de su respuesta."
          },
          "option:rtg-2026:m35:aula-03:i5:b": {
            "label": "Tarea hecha",
            "explanation": "«Voy a comprobar» indica que la lista aún está por revisar."
          },
          "option:rtg-2026:m35:aula-03:i5:c": {
            "label": "Repetición",
            "explanation": "Lia repitió la misma acción sobre la misma lista."
          },
          "option:rtg-2026:m35:aula-03:i5:d": {
            "label": "Confirmación",
            "explanation": "Quien hizo la petición aún debe validar lo que entendió Lia."
          }
        }
      },
      "step:rtg-2026:m35:aula-03:fecho": {
        "kind": "presentation",
        "title": "Comunicación en circuito cerrado",
        "body": "El circuito se cierra cuando quien hizo la petición verifica la repetición. Tras actuar, recuerda comunicar también el resultado."
      }
    },
    "activity:rtg-2026:m35:aula-04": {
      "step:rtg-2026:m35:aula-04:abertura": {
        "kind": "presentation",
        "title": "¿Quién asumió la tarea?",
        "body": "Hoy aprenderás a identificar una tarea sin aceptación en el relevo.",
        "dialogue": {
          "setting": "Cambio de turno",
          "lines": [
            {
              "text": "Se lo dije a todos. ¿Quién comprobará la puerta?"
            },
            {
              "text": "Esperaré la respuesta antes de salir de la sala."
            }
          ]
        }
      },
      "step:rtg-2026:m35:aula-04:conceito": {
        "kind": "presentation",
        "title": "¿Quién asumió la tarea?",
        "body": "En el relevo, un aviso general puede dejar la puerta sin responsable. Nombra a la persona, indica lo pendiente y espera una aceptación explícita. Si rechaza la tarea, reasígnala y verifica la nueva aceptación. Acuerda cuándo recibirás el informe. La aceptación indica compromiso y el informe final comunica el resultado.",
        "keyPoints": [
          "Nombra a la persona, indica lo pendiente y espera una aceptación explícita.",
          "La aceptación indica compromiso y el informe final comunica el resultado."
        ]
      },
      "interaction:rtg-2026:m35:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En el relevo alguien comenta «Hay que comprobar la puerta». Sin nombrar a nadie, ¿qué tipo de mensaje dejó?",
        "help": "Busca en la frase quién asumió la tarea.",
        "feedback": {
          "correct": "El equipo oyó la necesidad sin que se nombrara a nadie.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En el relevo alguien comenta «Hay que comprobar la puerta». Sin nombrar a nadie, ¿qué tipo de mensaje dejó?",
        "options": {
          "option:rtg-2026:m35:aula-04:i1:a": {
            "label": "Aceptación",
            "explanation": "Sin respuesta en primera persona aún falta la aceptación."
          },
          "option:rtg-2026:m35:aula-04:i1:b": {
            "label": "Aviso general",
            "explanation": "El equipo oyó la necesidad sin que se nombrara a nadie."
          },
          "option:rtg-2026:m35:aula-04:i1:c": {
            "label": "Resultado final",
            "explanation": "Para informar del resultado habría que saber cómo está la puerta."
          },
          "option:rtg-2026:m35:aula-04:i1:d": {
            "label": "Petición directa",
            "explanation": "Saber qué puerta comprobar no indica quién va a comprobarla."
          }
        }
      },
      "interaction:rtg-2026:m35:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda llamó a Lia y marcó la tarea como aceptada. ¿Qué necesita oír antes de marcarla?",
        "help": "Oír su nombre no significa que Lia esté disponible.",
        "feedback": {
          "correct": "Distinguiste llamar por el nombre de oír el compromiso.",
          "incorrect": "Mantén la tarea abierta hasta oír quién se responsabiliza."
        },
        "prompt": "Duda llamó a Lia y marcó la tarea como aceptada. ¿Qué necesita oír antes de marcarla?",
        "turns": {
          "turn:rtg-2026:m35:aula-04:i2:1": {
            "line": "Llamé a Lia. ¿Está resuelto?",
            "options": {
              "option:rtg-2026:m35:aula-04:i2:1a": {
                "label": "Marca la tarea como aceptada al llamar.",
                "reply": "Lia puede estar ocupada y aún no respondió."
              },
              "option:rtg-2026:m35:aula-04:i2:1b": {
                "label": "Espera la aceptación.",
                "reply": "Esperaré a que Lia responda."
              }
            }
          },
          "turn:rtg-2026:m35:aula-04:i2:2": {
            "line": "Cuando Lia preguntó «Duda, ¿puedes comprobar la puerta?», ¿qué hizo al nombrarme?",
            "options": {
              "option:rtg-2026:m35:aula-04:i2:2a": {
                "label": "Te dirigió la petición.",
                "reply": "Duda recibió la petición, pero todavía debe responder."
              },
              "option:rtg-2026:m35:aula-04:i2:2b": {
                "label": "Ya registró que aceptaste la tarea.",
                "reply": "Pero me lo pidieron y todavía no dije si puedo."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m35:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Lia rechazó comprobar la puerta por estar ocupada. ¿Cómo reconstruyes el cambio de responsable desde la primera petición?",
        "help": "Caio interviene después de la respuesta de Lia.",
        "feedback": {
          "correct": "Pregunta a Lia si puede comprobar la puerta. Escucha a Lia rechazar la tarea por estar ocupada.",
          "incorrect": "Redirige la petición a Caio. Confirma que Caio aceptó."
        },
        "prompt": "Lia rechazó comprobar la puerta por estar ocupada. ¿Cómo reconstruyes el cambio de responsable desde la primera petición?",
        "items": {
          "item:rtg-2026:m35:aula-04:i3:2": "Escucha a Lia rechazar la tarea por estar ocupada.",
          "item:rtg-2026:m35:aula-04:i3:3": "Redirige la petición a Caio.",
          "item:rtg-2026:m35:aula-04:i3:4": "Confirma que Caio aceptó.",
          "item:rtg-2026:m35:aula-04:i3:1": "Pregunta a Lia si puede comprobar la puerta."
        }
      },
      "interaction:rtg-2026:m35:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: En la revisión de la lista, ¿qué frases dejan la tarea abierta y cuáles muestran compromiso o resultado?",
        "help": "Fíjate en la diferencia entre «¿puedes?» y «me encargo».",
        "feedback": {
          "correct": "Sin nombre ni aceptación, la tarea sigue sin responsable. Dirigirse a alguien permite que acepte o rechace la tarea.",
          "incorrect": "El compromiso en primera persona define quién actuará. La frase aporta un hallazgo de una tarea terminada."
        },
        "prompt": "En la revisión de la lista, ¿qué frases dejan la tarea abierta y cuáles muestran compromiso o resultado?",
        "pairs": {
          "pair:rtg-2026:m35:aula-04:i4:1": {
            "left": "Aviso general",
            "right": "Necesitamos a alguien para revisar la lista."
          },
          "pair:rtg-2026:m35:aula-04:i4:2": {
            "left": "Petición directa",
            "right": "Lia, ¿puedes revisar la lista?"
          },
          "pair:rtg-2026:m35:aula-04:i4:3": {
            "left": "Aceptación",
            "right": "Asumo la revisión de la lista."
          },
          "pair:rtg-2026:m35:aula-04:i4:4": {
            "left": "Resultado final",
            "right": "Revisé la lista y falta una serie."
          }
        }
      },
      "interaction:rtg-2026:m35:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: Al preguntar «Lia, ¿puedes revisar la lista?», ¿qué paso da Caio además de avisar al grupo?",
        "help": "Identifica a quién va dirigida la pregunta.",
        "feedback": {
          "correct": "Lia sabe que Caio espera una respuesta de ella.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Al preguntar «Lia, ¿puedes revisar la lista?», ¿qué paso da Caio además de avisar al grupo?",
        "context": "La lista de series requiere revisión antes del relevo. Lia aún no respondió.",
        "options": {
          "option:rtg-2026:m35:aula-04:i5:a": {
            "label": "Resultado final",
            "explanation": "Revisar la lista sigue siendo una petición sin resultado comunicado."
          },
          "option:rtg-2026:m35:aula-04:i5:b": {
            "label": "Aceptación",
            "explanation": "Falta la respuesta de Lia para que haya compromiso."
          },
          "option:rtg-2026:m35:aula-04:i5:c": {
            "label": "Aviso general",
            "explanation": "Nombrar a Lia convierte el aviso general en una petición concreta."
          },
          "option:rtg-2026:m35:aula-04:i5:d": {
            "label": "Petición directa",
            "explanation": "Lia sabe que Caio espera una respuesta de ella."
          }
        }
      },
      "step:rtg-2026:m35:aula-04:fecho": {
        "kind": "presentation",
        "title": "¿Quién asumió la tarea?",
        "body": "Antes de salir de la sala, confirma quién aceptó la tarea y cuándo dará el informe. Si la persona se niega, busca otro responsable."
      }
    },
    "activity:rtg-2026:m35:aula-05": {
      "step:rtg-2026:m35:aula-05:abertura": {
        "kind": "presentation",
        "title": "Desacuerdo en la sala",
        "body": "Hoy aprenderás a pedir una pausa basada en una observación concreta.",
        "dialogue": {
          "setting": "Cambio de turno",
          "lines": [
            {
              "text": "¿Cómo detengo la preparación sin culpar a nadie?"
            },
            {
              "text": "Empieza por lo que ves junto a la mesa."
            }
          ]
        }
      },
      "step:rtg-2026:m35:aula-05:conceito": {
        "kind": "presentation",
        "title": "Desacuerdo en la sala",
        "body": "Si detectas un riesgo, pide una pausa de inmediato. Describe lo que ves, explica la preocupación y propone una comprobación concreta. Si el equipo no responde, reitera la preocupación y avisa a la supervisión. Mantén la pausa mientras persista el riesgo. La escena muestra qué buscar antes de una exposición.",
        "keyPoints": [
          "Describe lo que ves, explica la preocupación y propone una comprobación concreta.",
          "La escena muestra qué buscar antes de una exposición."
        ]
      },
      "interaction:rtg-2026:m35:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Al ver la puerta abierta Lia dice «Detengamos la preparación ahora». ¿Qué pide al equipo?",
        "help": "Observa el efecto inmediato de la frase en el trabajo.",
        "feedback": {
          "correct": "«Ahora» pide al equipo que suspenda la acción de inmediato.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Al ver la puerta abierta Lia dice «Detengamos la preparación ahora». ¿Qué pide al equipo?",
        "options": {
          "option:rtg-2026:m35:aula-05:i1:a": {
            "label": "Riesgo previsto",
            "explanation": "La puerta motivó la frase, pero Lia no anticipó una consecuencia."
          },
          "option:rtg-2026:m35:aula-05:i1:b": {
            "label": "Acción propuesta",
            "explanation": "Una comprobación concreta vendría después de detener la preparación."
          },
          "option:rtg-2026:m35:aula-05:i1:c": {
            "label": "Pausa",
            "explanation": "«Ahora» pide al equipo que suspenda la acción de inmediato."
          },
          "option:rtg-2026:m35:aula-05:i1:d": {
            "label": "Hecho visible",
            "explanation": "La posición de la puerta es visible, pero la frase pide una pausa."
          }
        }
      },
      "interaction:rtg-2026:m35:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: El equipo no respondió cuando Duda señaló el peligro. ¿Cómo mantener el aviso sin levantar la pausa?",
        "help": "¿Quién puede ayudar si falla el primer intento?",
        "feedback": {
          "correct": "Mantuviste la pausa y llevaste la observación a quien puede intervenir.",
          "incorrect": "El primer aviso describe la posición de la persona. El equipo aún debe revisar la protección."
        },
        "prompt": "El equipo no respondió cuando Duda señaló el peligro. ¿Cómo mantener el aviso sin levantar la pausa?",
        "turns": {
          "turn:rtg-2026:m35:aula-05:i2:1": {
            "line": "Nadie respondió a mi aviso. ¿Y ahora?",
            "options": {
              "option:rtg-2026:m35:aula-05:i2:1a": {
                "label": "Mantén la pausa y pide apoyo.",
                "reply": "Avisaré a la supervisión sin reanudar la preparación."
              },
              "option:rtg-2026:m35:aula-05:i2:1b": {
                "label": "Retoma la tarea y comenta el riesgo al final del turno.",
                "reply": "El silencio deja el riesgo sin resolver durante la preparación."
              }
            }
          },
          "turn:rtg-2026:m35:aula-05:i2:2": {
            "line": "Dije que vi a alguien junto a la mesa. ¿Qué parte del aviso ya di?",
            "options": {
              "option:rtg-2026:m35:aula-05:i2:2a": {
                "label": "Ya anticipaste el riesgo de exposición.",
                "reply": "Todavía no dije qué podría pasarle a esa persona."
              },
              "option:rtg-2026:m35:aula-05:i2:2b": {
                "label": "Describiste lo que viste.",
                "reply": "La posición es un hecho visible que otra persona puede comprobar."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m35:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: En la sala de rayos X, ¿qué función cumple cada frase sobre la persona junto a la mesa?",
        "help": "Distingue lo que todos pueden ver de lo que podría ocurrir.",
        "feedback": {
          "correct": "Describe lo que ves, explica la preocupación y propone una comprobación concreta.",
          "incorrect": "La escena muestra qué buscar antes de una exposición."
        },
        "prompt": "En la sala de rayos X, ¿qué función cumple cada frase sobre la persona junto a la mesa?",
        "pairs": {
          "pair:rtg-2026:m35:aula-05:i3:1": {
            "left": "Pausa",
            "right": "Detengamos la preparación ahora."
          },
          "pair:rtg-2026:m35:aula-05:i3:2": {
            "left": "Hecho visible",
            "right": "Veo a una persona junto a la mesa."
          },
          "pair:rtg-2026:m35:aula-05:i3:3": {
            "left": "Riesgo previsto",
            "right": "Esa persona podría recibir radiación dispersa."
          },
          "pair:rtg-2026:m35:aula-05:i3:4": {
            "left": "Acción propuesta",
            "right": "Revisemos la protección con la supervisión."
          }
        }
      },
      "interaction:rtg-2026:m35:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Encuentra los riesgos: El acompañante puede salir de la sala. ¿Qué puntos de la escena exigen detener la preparación y revisar la protección antes de exponer?",
        "help": "Sigue el campo luminoso y examina las barreras alrededor de la mesa.",
        "feedback": {
          "correct": "La puerta, el campo y la presencia del acompañante requieren revisión.",
          "incorrect": "Observa el paso al pasillo, el tamaño del campo y quién queda sin barrera."
        },
        "prompt": "El acompañante puede salir de la sala. ¿Qué puntos de la escena exigen detener la preparación y revisar la protección antes de exponer?",
        "regions": {
          "region:rtg-2026:m35:aula-05:i4:1": {
            "label": "Puerta abierta",
            "explanation": "La puerta abierta deja el pasillo sin esa barrera. Pide que la cierren antes de exponer."
          },
          "region:rtg-2026:m35:aula-05:i4:2": {
            "label": "Persona tras la barrera",
            "explanation": "La barrera protege al operador de la radiación dispersa procedente de la mesa."
          },
          "region:rtg-2026:m35:aula-05:i4:3": {
            "label": "Campo luminoso",
            "explanation": "La luz rebasa la pequeña región de interés. Pide revisar la colimación."
          },
          "region:rtg-2026:m35:aula-05:i4:4": {
            "label": "Acompañante",
            "explanation": "Junto a la mesa hay riesgo innecesario de radiación dispersa. Acuerda la salida antes de seguir."
          },
          "region:rtg-2026:m35:aula-05:i4:5": {
            "label": "Delantal guardado",
            "explanation": "El delantal está guardado. La persona junto a la mesa requiere atención."
          }
        }
      },
      "interaction:rtg-2026:m35:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Si nadie responde al aviso en la sala, ¿en qué orden actúas desde la pausa hasta avisar a la supervisión?",
        "help": "Haz el segundo intento mientras el trabajo siga detenido.",
        "feedback": {
          "correct": "Pide una pausa inmediata. Explica el riesgo observado.",
          "incorrect": "Sin respuesta, reitera la preocupación. Si persiste el silencio, avisa a la supervisión."
        },
        "prompt": "Si nadie responde al aviso en la sala, ¿en qué orden actúas desde la pausa hasta avisar a la supervisión?",
        "items": {
          "item:rtg-2026:m35:aula-05:i5:4": "Si persiste el silencio, avisa a la supervisión.",
          "item:rtg-2026:m35:aula-05:i5:3": "Sin respuesta, reitera la preocupación.",
          "item:rtg-2026:m35:aula-05:i5:1": "Pide una pausa inmediata.",
          "item:rtg-2026:m35:aula-05:i5:2": "Explica el riesgo observado."
        }
      },
      "step:rtg-2026:m35:aula-05:fecho": {
        "kind": "presentation",
        "title": "Desacuerdo en la sala",
        "body": "Pide una pausa, describe el hecho y explica el riesgo que te preocupa. Si nadie responde, mantén la pausa y avisa a la supervisión."
      }
    },
    "activity:rtg-2026:m35:aula-06": {
      "step:rtg-2026:m35:aula-06:abertura": {
        "kind": "presentation",
        "title": "Reunión antes del turno",
        "body": "Hoy aprenderás a repartir funciones y acordar una alternativa ante un fallo.",
        "dialogue": {
          "setting": "Cambio de turno",
          "lines": [
            {
              "text": "Si se detiene el archivo, ¿quién avisa al equipo?"
            },
            {
              "text": "Simulemos un fallo antes de repartir los puestos."
            }
          ]
        }
      },
      "step:rtg-2026:m35:aula-06:conceito": {
        "kind": "presentation",
        "title": "Reunión antes del turno",
        "body": "Antes del turno sigue el recorrido de la solicitud al archivo. Indica la meta común, reparte funciones y acuerda una señal observable para cambiar de plan. Define la respuesta al fallo y pide a cada responsable que repita lo acordado. Reúne de nuevo al equipo si cambian las condiciones.",
        "keyPoints": [
          "Indica la meta común, reparte funciones y acuerda una señal observable para cambiar de plan.",
          "Reúne de nuevo al equipo si cambian las condiciones."
        ]
      },
      "interaction:rtg-2026:m35:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: El equipo abre el turno con «Queremos seguir cada serie hasta el destino». ¿Qué acaba de definir?",
        "help": "¿La frase habla del resultado de todos o de la tarea de alguien?",
        "feedback": {
          "correct": "Todos comparten el objetivo de seguir cada serie.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "El equipo abre el turno con «Queremos seguir cada serie hasta el destino». ¿Qué acaba de definir?",
        "options": {
          "option:rtg-2026:m35:aula-06:i1:a": {
            "label": "Señal de acción",
            "explanation": "Seguir las series es una intención permanente y no una alerta de fallo."
          },
          "option:rtg-2026:m35:aula-06:i1:b": {
            "label": "Rol del equipo",
            "explanation": "La frase no nombra a quien vigilará los envíos."
          },
          "option:rtg-2026:m35:aula-06:i1:c": {
            "label": "Plan alternativo",
            "explanation": "Aún falta definir la respuesta si se detiene la cola."
          },
          "option:rtg-2026:m35:aula-06:i1:d": {
            "label": "Meta común",
            "explanation": "Todos comparten el objetivo de seguir cada serie."
          }
        }
      },
      "interaction:rtg-2026:m35:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda conoce la meta del turno, pero el archivo puede fallar. ¿Cómo completar el plan antes del primer examen?",
        "help": "Acuerda quién vigila la cola y cuándo cambiar de plan.",
        "feedback": {
          "correct": "El turno empieza con alguien vigilando la cola y una alternativa definida.",
          "incorrect": "Sin funciones acordadas la alerta puede pasar inadvertida."
        },
        "prompt": "Duda conoce la meta del turno, pero el archivo puede fallar. ¿Cómo completar el plan antes del primer examen?",
        "turns": {
          "turn:rtg-2026:m35:aula-06:i2:1": {
            "line": "Ya fijamos la meta. ¿Basta?",
            "options": {
              "option:rtg-2026:m35:aula-06:i2:1a": {
                "label": "Deja las funciones sin decidir hasta que ocurra un fallo.",
                "reply": "Al producirse el fallo podríamos quedarnos esperando que alguien actúe."
              },
              "option:rtg-2026:m35:aula-06:i2:1b": {
                "label": "Asigna funciones y una alternativa.",
                "reply": "Pediré a cada compañero que repita su parte."
              }
            }
          },
          "turn:rtg-2026:m35:aula-06:i2:2": {
            "line": "Si Caio vigila la cola de envíos, ¿qué hemos definido para él?",
            "options": {
              "option:rtg-2026:m35:aula-06:i2:2a": {
                "label": "Conoce su función.",
                "reply": "La frase vincula una tarea habitual a una persona concreta."
              },
              "option:rtg-2026:m35:aula-06:i2:2b": {
                "label": "Ya recibió la señal de fallo.",
                "reply": "Pero aún no apareció ninguna alerta en el panel."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m35:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Lia quiere cerrar la reunión escuchando al equipo repetir el plan. ¿Cómo organizar la conversación desde la meta de seguimiento?",
        "help": "Define qué se vigilará antes de acordar la respuesta al fallo.",
        "feedback": {
          "correct": "Fija la meta de seguir cada serie. Asigna la vigilancia de la cola.",
          "incorrect": "Acuerda cómo responder al aviso de fallo. Pide al equipo que repita el plan acordado."
        },
        "prompt": "Lia quiere cerrar la reunión escuchando al equipo repetir el plan. ¿Cómo organizar la conversación desde la meta de seguimiento?",
        "items": {
          "item:rtg-2026:m35:aula-06:i3:1": "Fija la meta de seguir cada serie.",
          "item:rtg-2026:m35:aula-06:i3:3": "Acuerda cómo responder al aviso de fallo.",
          "item:rtg-2026:m35:aula-06:i3:4": "Pide al equipo que repita el plan acordado.",
          "item:rtg-2026:m35:aula-06:i3:2": "Asigna la vigilancia de la cola."
        }
      },
      "interaction:rtg-2026:m35:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: En el plan para mantener el pasillo libre, ¿cómo ayuda cada frase a organizar al equipo?",
        "help": "Un bloqueo indica cuándo actuar y la ruta alternativa es una respuesta.",
        "feedback": {
          "correct": "El objetivo expresa el resultado colectivo deseado. Una persona se encarga de la vigilancia habitual.",
          "incorrect": "El cambio observable señala la necesidad de revisar el plan. La acción condicional indica cómo responder al problema."
        },
        "prompt": "En el plan para mantener el pasillo libre, ¿cómo ayuda cada frase a organizar al equipo?",
        "pairs": {
          "pair:rtg-2026:m35:aula-06:i4:1": {
            "left": "Meta común",
            "right": "Queremos mantener el pasillo despejado."
          },
          "pair:rtg-2026:m35:aula-06:i4:2": {
            "left": "Rol del equipo",
            "right": "Duda vigila el tránsito en el pasillo."
          },
          "pair:rtg-2026:m35:aula-06:i4:3": {
            "left": "Señal de acción",
            "right": "El paso está bloqueado."
          },
          "pair:rtg-2026:m35:aula-06:i4:4": {
            "left": "Plan alternativo",
            "right": "Si se bloquea, Caio activa la ruta alternativa."
          }
        }
      },
      "interaction:rtg-2026:m35:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: Al anunciar que Duda vigila el tránsito en el pasillo, ¿qué especificó Lia para el turno?",
        "help": "Observa el vínculo entre un nombre y una actividad habitual.",
        "feedback": {
          "correct": "Duda se encarga de observar el movimiento en el pasillo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Al anunciar que Duda vigila el tránsito en el pasillo, ¿qué especificó Lia para el turno?",
        "context": "El grupo acordó mantener libre el paso. Ahora cada compañero debe conocer su parte.",
        "options": {
          "option:rtg-2026:m35:aula-06:i5:a": {
            "label": "Plan alternativo",
            "explanation": "El tránsito habitual se vigila antes de necesitar un desvío."
          },
          "option:rtg-2026:m35:aula-06:i5:b": {
            "label": "Rol del equipo",
            "explanation": "Duda se encarga de observar el movimiento en el pasillo."
          },
          "option:rtg-2026:m35:aula-06:i5:c": {
            "label": "Meta común",
            "explanation": "El grupo acordó la meta antes de nombrar a Duda."
          },
          "option:rtg-2026:m35:aula-06:i5:d": {
            "label": "Señal de acción",
            "explanation": "La frase no comunica ningún bloqueo que exija cambiar el plan."
          }
        }
      },
      "step:rtg-2026:m35:aula-06:fecho": {
        "kind": "presentation",
        "title": "Reunión antes del turno",
        "body": "Cierra la reunión escuchando a cada compañero explicar su tarea y la señal para cambiar de plan. Así puedes aclarar dudas antes del fallo."
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m35:aula-01:c1": {
      "prompt": "La reunión empezó mientras Duda verificaba los datos. ¿Qué cambio en la rutina debe registrar?",
      "options": {
        "option:rtg-2026:m35:aula-01:c1:a": "Reanudación",
        "option:rtg-2026:m35:aula-01:c1:b": "Interrupción",
        "option:rtg-2026:m35:aula-01:c1:c": "Lectura",
        "option:rtg-2026:m35:aula-01:c1:d": "Comparación"
      },
      "feedback": {
        "correct": "La reunión interrumpió a Duda antes de terminar la verificación.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m35:aula-01:c2": {
      "prompt": "Tras la pausa Lia recupera las dos fichas para empezar de nuevo. ¿En qué etapa está?",
      "options": {
        "option:rtg-2026:m35:aula-01:c2:a": "Lectura",
        "option:rtg-2026:m35:aula-01:c2:b": "Interrupción",
        "option:rtg-2026:m35:aula-01:c2:c": "Reanudación",
        "option:rtg-2026:m35:aula-01:c2:d": "Comparación"
      },
      "feedback": {
        "correct": "Volver a empezar sitúa a Lia en la tarea suspendida.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m35:aula-02:c1": {
      "prompt": "La sala de lectura aún no confirma la recepción. ¿Qué representa para el turno la falta del comprobante?",
      "options": {
        "option:rtg-2026:m35:aula-02:c1:a": "Asignación",
        "option:rtg-2026:m35:aula-02:c1:b": "Resultado",
        "option:rtg-2026:m35:aula-02:c1:c": "Pendiente",
        "option:rtg-2026:m35:aula-02:c1:d": "Salida"
      },
      "feedback": {
        "correct": "El turno aún debe verificar la llegada de las imágenes.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m35:aula-02:c2": {
      "prompt": "Al pedir a Duda que compruebe la otra estación, ¿qué hace Lia con la tarea?",
      "options": {
        "option:rtg-2026:m35:aula-02:c2:a": "Resultado",
        "option:rtg-2026:m35:aula-02:c2:b": "Salida",
        "option:rtg-2026:m35:aula-02:c2:c": "Pendiente",
        "option:rtg-2026:m35:aula-02:c2:d": "Asignación"
      },
      "feedback": {
        "correct": "Al nombrar a Duda y la estación, Lia define quién hace qué.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m35:aula-03:c1": {
      "prompt": "Duda responde «Entiendo que debo comprobar el identificador de la serie». ¿Qué paso acaba de completar?",
      "options": {
        "option:rtg-2026:m35:aula-03:c1:a": "Confirmación",
        "option:rtg-2026:m35:aula-03:c1:b": "Petición",
        "option:rtg-2026:m35:aula-03:c1:c": "Tarea hecha",
        "option:rtg-2026:m35:aula-03:c1:d": "Repetición"
      },
      "feedback": {
        "correct": "Duda expresa lo que entendió sobre la identificación de la serie.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m35:aula-03:c2": {
      "prompt": "Quien hizo la petición dice «Esa es la verificación que pedí». ¿Qué acaba de dar al equipo?",
      "options": {
        "option:rtg-2026:m35:aula-03:c2:a": "Confirmación",
        "option:rtg-2026:m35:aula-03:c2:b": "Tarea hecha",
        "option:rtg-2026:m35:aula-03:c2:c": "Petición",
        "option:rtg-2026:m35:aula-03:c2:d": "Repetición"
      },
      "feedback": {
        "correct": "Quien hizo la petición coteja lo oído con su intención y lo valida.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m35:aula-04:c1": {
      "prompt": "Cuando Lia pregunta «Caio, ¿puedes comprobar el acceso a la sala?», ¿cómo encamina la tarea?",
      "options": {
        "option:rtg-2026:m35:aula-04:c1:a": "Petición directa",
        "option:rtg-2026:m35:aula-04:c1:b": "Aviso general",
        "option:rtg-2026:m35:aula-04:c1:c": "Aceptación",
        "option:rtg-2026:m35:aula-04:c1:d": "Resultado final"
      },
      "feedback": {
        "correct": "Al nombrar a Caio, Lia eligió a quién pedir la tarea.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m35:aula-04:c2": {
      "prompt": "Caio responde «Asumo la verificación del acceso». ¿Qué se puede marcar ya en la ficha?",
      "options": {
        "option:rtg-2026:m35:aula-04:c2:a": "Aviso general",
        "option:rtg-2026:m35:aula-04:c2:b": "Aceptación",
        "option:rtg-2026:m35:aula-04:c2:c": "Petición directa",
        "option:rtg-2026:m35:aula-04:c2:d": "Resultado final"
      },
      "feedback": {
        "correct": "El compromiso de Caio identifica al responsable del acceso.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m35:aula-05:c1": {
      "prompt": "Al decir «El cable cruza el paso», ¿qué parte del problema describe Duda directamente?",
      "options": {
        "option:rtg-2026:m35:aula-05:c1:a": "Acción propuesta",
        "option:rtg-2026:m35:aula-05:c1:b": "Hecho visible",
        "option:rtg-2026:m35:aula-05:c1:c": "Pausa",
        "option:rtg-2026:m35:aula-05:c1:d": "Riesgo previsto"
      },
      "feedback": {
        "correct": "Cualquier compañero puede mirar el suelo y comprobar la posición.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m35:aula-05:c2": {
      "prompt": "Un compañero teme que alguien tropiece con el cable. ¿Qué añade esa preocupación a la descripción de la sala?",
      "options": {
        "option:rtg-2026:m35:aula-05:c2:a": "Pausa",
        "option:rtg-2026:m35:aula-05:c2:b": "Acción propuesta",
        "option:rtg-2026:m35:aula-05:c2:c": "Riesgo previsto",
        "option:rtg-2026:m35:aula-05:c2:d": "Hecho visible"
      },
      "feedback": {
        "correct": "Tropezar es una consecuencia posible de la posición del cable.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m35:aula-06:c1": {
      "prompt": "En la reunión Caio anota que Lia vigila el panel de avisos. ¿Qué parte del plan documentó?",
      "options": {
        "option:rtg-2026:m35:aula-06:c1:a": "Meta común",
        "option:rtg-2026:m35:aula-06:c1:b": "Señal de acción",
        "option:rtg-2026:m35:aula-06:c1:c": "Rol del equipo",
        "option:rtg-2026:m35:aula-06:c1:d": "Plan alternativo"
      },
      "feedback": {
        "correct": "El nombre de Lia queda vinculado a la vigilancia del panel.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m35:aula-06:c2": {
      "prompt": "El panel indica pérdida de conexión. Si el equipo acordó cambiar de procedimiento en ese momento, ¿qué representa el aviso?",
      "options": {
        "option:rtg-2026:m35:aula-06:c2:a": "Rol del equipo",
        "option:rtg-2026:m35:aula-06:c2:b": "Meta común",
        "option:rtg-2026:m35:aula-06:c2:c": "Plan alternativo",
        "option:rtg-2026:m35:aula-06:c2:d": "Señal de acción"
      },
      "feedback": {
        "correct": "El fallo visible marca el momento acordado para cambiar de procedimiento.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m35:aula-01": {
      "hook": "Al verificar la identidad distingue lectura, comparación y registro.",
      "guided": {
        "prompt": "Caio contrastó dos identificadores con la solicitud. ¿Qué operación realizó entre las fuentes?",
        "options": {
          "option:rtg-2026:m35:aula-01:rg:a": "Interrupción",
          "option:rtg-2026:m35:aula-01:rg:b": "Reanudación",
          "option:rtg-2026:m35:aula-01:rg:c": "Lectura",
          "option:rtg-2026:m35:aula-01:rg:d": "Comparación"
        },
        "feedback": {
          "correct": "Caio relacionó los identificadores con la solicitud.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En la unidad móvil Lia solo copió la identificación de la pantalla. ¿Qué etapa quedó documentada?",
        "options": {
          "option:rtg-2026:m35:aula-01:rt:a": "Lectura",
          "option:rtg-2026:m35:aula-01:rt:b": "Interrupción",
          "option:rtg-2026:m35:aula-01:rt:c": "Reanudación",
          "option:rtg-2026:m35:aula-01:rt:d": "Comparación"
        },
        "feedback": {
          "correct": "Copiar lo que muestra la pantalla documenta acceso a una fuente.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m35:aula-02": {
      "hook": "Busca el último paso con evidencia, identifica lo pendiente y acuerda quién lo verificará.",
      "guided": {
        "prompt": "El archivo confirmó que llegó toda la serie. ¿Qué parte de la investigación acabas de recibir?",
        "options": {
          "option:rtg-2026:m35:aula-02:rg:a": "Resultado",
          "option:rtg-2026:m35:aula-02:rg:b": "Asignación",
          "option:rtg-2026:m35:aula-02:rg:c": "Salida",
          "option:rtg-2026:m35:aula-02:rg:d": "Pendiente"
        },
        "feedback": {
          "correct": "La confirmación de la serie completa resuelve la duda sobre la entrega.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "El historial demuestra que el aviso salió de la sala. ¿Qué evento puedes afirmar?",
        "options": {
          "option:rtg-2026:m35:aula-02:rt:a": "Pendiente",
          "option:rtg-2026:m35:aula-02:rt:b": "Salida",
          "option:rtg-2026:m35:aula-02:rt:c": "Resultado",
          "option:rtg-2026:m35:aula-02:rt:d": "Asignación"
        },
        "feedback": {
          "correct": "La marca en el historial identifica la salida del mensaje.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m35:aula-03": {
      "hook": "Quien la recibe repite la acción y el objeto.",
      "guided": {
        "prompt": "Tras tocar los frenos Caio dice «Acabo de comprobarlos». ¿Qué añade esa frase?",
        "options": {
          "option:rtg-2026:m35:aula-03:rg:a": "Confirmación",
          "option:rtg-2026:m35:aula-03:rg:b": "Tarea hecha",
          "option:rtg-2026:m35:aula-03:rg:c": "Repetición",
          "option:rtg-2026:m35:aula-03:rg:d": "Petición"
        },
        "feedback": {
          "correct": "«Acabo de» sitúa la comprobación en el pasado inmediato.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En la sala vecina Caio empieza con «Lia, comprueba la puerta». ¿Qué función cumple esa primera frase?",
        "options": {
          "option:rtg-2026:m35:aula-03:rt:a": "Confirmación",
          "option:rtg-2026:m35:aula-03:rt:b": "Repetición",
          "option:rtg-2026:m35:aula-03:rt:c": "Petición",
          "option:rtg-2026:m35:aula-03:rt:d": "Tarea hecha"
        },
        "feedback": {
          "correct": "Caio indica la destinataria y el objeto de la comprobación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m35:aula-04": {
      "hook": "Nombra a la persona, indica lo pendiente y espera una aceptación explícita.",
      "guided": {
        "prompt": "Lia dice que comprobó la puerta y la encontró cerrada. ¿Qué etapa comunica esa observación?",
        "options": {
          "option:rtg-2026:m35:aula-04:rg:a": "Aceptación",
          "option:rtg-2026:m35:aula-04:rg:b": "Petición directa",
          "option:rtg-2026:m35:aula-04:rg:c": "Resultado final",
          "option:rtg-2026:m35:aula-04:rg:d": "Aviso general"
        },
        "feedback": {
          "correct": "Saber que la puerta está cerrada completa la verificación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "El equipo recibe «Alguien debe revisar la lista». Mientras no se nombre a nadie, ¿qué tipo de aviso es?",
        "options": {
          "option:rtg-2026:m35:aula-04:rt:a": "Resultado final",
          "option:rtg-2026:m35:aula-04:rt:b": "Aceptación",
          "option:rtg-2026:m35:aula-04:rt:c": "Petición directa",
          "option:rtg-2026:m35:aula-04:rt:d": "Aviso general"
        },
        "feedback": {
          "correct": "La necesidad llegó al grupo sin destinatario definido.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m35:aula-05": {
      "hook": "Describe lo que ves, explica la preocupación y propone una comprobación concreta.",
      "guided": {
        "prompt": "Lia sugiere revisar la protección con la supervisión. ¿Qué componente del aviso ofrece un paso siguiente?",
        "options": {
          "option:rtg-2026:m35:aula-05:rg:a": "Pausa",
          "option:rtg-2026:m35:aula-05:rg:b": "Riesgo previsto",
          "option:rtg-2026:m35:aula-05:rg:c": "Hecho visible",
          "option:rtg-2026:m35:aula-05:rg:d": "Acción propuesta"
        },
        "feedback": {
          "correct": "Consultar a la supervisión es una forma concreta de revisar la protección.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Al ver una rueda suelta Caio dice «Detengan el traslado un momento». ¿Qué pide antes de explicar la causa?",
        "options": {
          "option:rtg-2026:m35:aula-05:rt:a": "Pausa",
          "option:rtg-2026:m35:aula-05:rt:b": "Hecho visible",
          "option:rtg-2026:m35:aula-05:rt:c": "Acción propuesta",
          "option:rtg-2026:m35:aula-05:rt:d": "Riesgo previsto"
        },
        "feedback": {
          "correct": "Caio quiere detener el movimiento antes de hablar de la rueda.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m35:aula-06": {
      "hook": "Indica la meta común, reparte funciones y acuerda una señal observable para cambiar de plan.",
      "guided": {
        "prompt": "Si falla el archivo, Lia activará el procedimiento alternativo. ¿Qué parte de la reunión definió esa respuesta?",
        "options": {
          "option:rtg-2026:m35:aula-06:rg:a": "Plan alternativo",
          "option:rtg-2026:m35:aula-06:rg:b": "Meta común",
          "option:rtg-2026:m35:aula-06:rg:c": "Rol del equipo",
          "option:rtg-2026:m35:aula-06:rg:d": "Señal de acción"
        },
        "feedback": {
          "correct": "Activar el procedimiento alternativo es la respuesta prevista para el fallo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Al empezar el turno todos acuerdan mantener libre el pasillo. ¿Qué comparten antes de repartir el trabajo?",
        "options": {
          "option:rtg-2026:m35:aula-06:rt:a": "Señal de acción",
          "option:rtg-2026:m35:aula-06:rt:b": "Meta común",
          "option:rtg-2026:m35:aula-06:rt:c": "Rol del equipo",
          "option:rtg-2026:m35:aula-06:rt:d": "Plan alternativo"
        },
        "feedback": {
          "correct": "Mantener el paso libre guía al grupo incluso antes de repartir tareas.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
