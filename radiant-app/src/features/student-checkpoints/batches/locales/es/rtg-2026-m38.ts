// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M38_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m38",
  "unitId": "unit:rtg-2026:m38",
  "contentVersion": "rtg-2026-m38-v1",
  "locale": "es",
  "materialSha256": "8610120e598cd940fe013944e573c54b46ccabd5d7fbebe5603ab382db849726",
  "presentation": {
    "title": "Historial de un equipo",
    "description": "Sigue un equipo desde el inventario hasta su liberación documentada y calcula el tiempo de inactividad.",
    "unitTitle": "Historial de un equipo",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Historial de un equipo."
    }
  },
  "activities": {
    "activity:rtg-2026:m38:aula-01": {
      "step:rtg-2026:m38:aula-01:abertura": {
        "kind": "presentation",
        "title": "Un activo, un registro",
        "body": "Hoy aprenderás a distinguir la clave del equipo del modelo y la ubicación.",
        "dialogue": {
          "setting": "Inventario",
          "lines": [
            {
              "text": "Hay dos aparatos iguales en la sala."
            },
            {
              "text": "Compara las etiquetas de inventario."
            }
          ]
        }
      },
      "step:rtg-2026:m38:aula-01:conceito": {
        "kind": "presentation",
        "title": "Un activo, un registro",
        "body": "El modelo puede repetirse y la sala puede cambiar. Una clave estable vincula cada aparato con sus intervenciones. Coteja la etiqueta física con el inventario antes de añadir un evento al historial.",
        "keyPoints": [
          "Una etiqueta única distingue aparatos iguales.",
          "Dos aparatos de una línea pueden compartir modelo."
        ]
      },
      "interaction:rtg-2026:m38:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: ¿Qué campo distingue dos aparatos iguales en la misma sala?",
        "help": "Busca el código exclusivo del inventario.",
        "feedback": {
          "correct": "Una etiqueta única distingue aparatos iguales.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué campo distingue dos aparatos iguales en la misma sala?",
        "options": {
          "option:rtg-2026:m38:aula-01:i1:a": {
            "label": "La clave del activo",
            "explanation": "Una etiqueta única distingue aparatos iguales."
          },
          "option:rtg-2026:m38:aula-01:i1:b": {
            "label": "El modelo",
            "explanation": "La designación puede repetirse en el lote."
          },
          "option:rtg-2026:m38:aula-01:i1:c": {
            "label": "La ubicación",
            "explanation": "La sala indica la posición actual."
          },
          "option:rtg-2026:m38:aula-01:i1:d": {
            "label": "El historial técnico",
            "explanation": "La lista de servicios acompaña al aparato."
          }
        }
      },
      "interaction:rtg-2026:m38:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: ¿Cómo identifica Duda el aparato con etiqueta gastada?",
        "help": "Una sala admite varios aparatos.",
        "feedback": {
          "correct": "La identidad requiere confirmación en el inventario.",
          "incorrect": "Elegir por cercanía mezcla historiales."
        },
        "prompt": "¿Cómo identifica Duda el aparato con etiqueta gastada?",
        "turns": {
          "turn:rtg-2026:m38:aula-01:i2:1": {
            "line": "¿Uso el más cercano?",
            "options": {
              "option:rtg-2026:m38:aula-01:i2:1a": {
                "label": "Elige por distancia.",
                "reply": "Ambos están cerca."
              },
              "option:rtg-2026:m38:aula-01:i2:1b": {
                "label": "Verifica la clave.",
                "reply": "Falta un dígito."
              }
            }
          },
          "turn:rtg-2026:m38:aula-01:i2:2": {
            "line": "¿Adivino el dígito?",
            "options": {
              "option:rtg-2026:m38:aula-01:i2:2a": {
                "label": "Pide apoyo.",
                "reply": "Llamaré al responsable."
              },
              "option:rtg-2026:m38:aula-01:i2:2b": {
                "label": "Completa por secuencia.",
                "reply": "Hay dos opciones."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m38:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: ¿Qué aporta cada columna del inventario de sala?",
        "help": "Separa identidad y posición.",
        "feedback": {
          "correct": "El código permanece al cambiar de sala.",
          "incorrect": "El modelo puede aparecer en varias filas."
        },
        "prompt": "¿Qué aporta cada columna del inventario de sala?",
        "pairs": {
          "pair:rtg-2026:m38:aula-01:i3:1": {
            "left": "La ubicación",
            "right": "indica dónde buscar"
          },
          "pair:rtg-2026:m38:aula-01:i3:2": {
            "left": "El modelo",
            "right": "agrupa aparatos similares"
          },
          "pair:rtg-2026:m38:aula-01:i3:3": {
            "left": "La clave del activo",
            "right": "individualiza el aparato"
          },
          "pair:rtg-2026:m38:aula-01:i3:4": {
            "left": "El historial técnico",
            "right": "reúne intervenciones"
          }
        }
      },
      "interaction:rtg-2026:m38:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: ¿Qué completa la etiqueta de búsqueda de un aparato concreto?",
        "help": "Ambos comparten modelo y sala.",
        "feedback": {
          "correct": "El código distingue los dos elementos.",
          "incorrect": "La posición actual puede cambiar mañana."
        },
        "prompt": "¿Qué completa la etiqueta de búsqueda de un aparato concreto?",
        "segments": [
          "Para hallar un solo registro usa ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m38:aula-01:i4:2": "el modelo común",
          "token:rtg-2026:m38:aula-01:i4:1": "la clave única",
          "token:rtg-2026:m38:aula-01:i4:3": "la sala compartida"
        }
      },
      "interaction:rtg-2026:m38:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: ¿Cómo registras una visita técnica desde la etiqueta?",
        "help": "La consulta requiere leer el código.",
        "feedback": {
          "correct": "El registro sigue a la confirmación del activo.",
          "incorrect": "Anotar antes puede afectar al vecino."
        },
        "prompt": "¿Cómo registras una visita técnica desde la etiqueta?",
        "items": {
          "item:rtg-2026:m38:aula-01:i5:3": "Confirmar ficha encontrada",
          "item:rtg-2026:m38:aula-01:i5:2": "Buscar código leído",
          "item:rtg-2026:m38:aula-01:i5:1": "Leer etiqueta",
          "item:rtg-2026:m38:aula-01:i5:4": "Añadir evento a la ficha"
        }
      },
      "step:rtg-2026:m38:aula-01:fecho": {
        "kind": "presentation",
        "title": "Inventario",
        "body": "Antes de registrar una visita, coteja la clave con la etiqueta aunque reconozcas el modelo a distancia."
      }
    },
    "activity:rtg-2026:m38:aula-02": {
      "step:rtg-2026:m38:aula-02:abertura": {
        "kind": "presentation",
        "title": "Cambio de sala",
        "body": "Hoy aprenderás a actualizar la ubicación sin perder registros previos.",
        "dialogue": {
          "setting": "Traslado interno",
          "lines": [
            {
              "text": "El aparato cambió de sector."
            },
            {
              "text": "¿Lo acompañó la ficha?"
            }
          ]
        }
      },
      "step:rtg-2026:m38:aula-02:conceito": {
        "kind": "presentation",
        "title": "Cambio de sala",
        "body": "Al mover un aparato, registra origen, destino y fecha en el historial vinculado con su clave existente. Confirma la llegada antes de actualizar la ubicación actual y conserva los servicios de la sala anterior.",
        "keyPoints": [
          "El lugar anterior explica la salida.",
          "La recepción confirma dónde buscar el aparato ahora."
        ]
      },
      "interaction:rtg-2026:m38:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: ¿Qué campo recupera la sala de donde salió el aparato?",
        "help": "Vuelve al inicio del recorrido.",
        "feedback": {
          "correct": "El lugar anterior explica la salida.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué campo recupera la sala de donde salió el aparato?",
        "options": {
          "option:rtg-2026:m38:aula-02:i1:a": {
            "label": "La clave permanente",
            "explanation": "Un código reúne visitas previas y nuevas."
          },
          "option:rtg-2026:m38:aula-02:i1:b": {
            "label": "El origen",
            "explanation": "El lugar anterior explica la salida."
          },
          "option:rtg-2026:m38:aula-02:i1:c": {
            "label": "El destino confirmado",
            "explanation": "La llegada define dónde buscar ahora."
          },
          "option:rtg-2026:m38:aula-02:i1:d": {
            "label": "La fecha del traslado",
            "explanation": "El día separa los periodos de cada sala."
          }
        }
      },
      "interaction:rtg-2026:m38:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: ¿Qué campo cambia al confirmar la llegada?",
        "help": "Sigue siendo el mismo aparato.",
        "feedback": {
          "correct": "La nueva sala guía las búsquedas.",
          "incorrect": "Cambiar la clave separaría visitas previas."
        },
        "prompt": "¿Qué campo cambia al confirmar la llegada?",
        "segments": [
          "Tras la llegada actualiza ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m38:aula-02:i2:3": "el modelo original",
          "token:rtg-2026:m38:aula-02:i2:1": "la ubicación",
          "token:rtg-2026:m38:aula-02:i2:2": "la clave permanente"
        }
      },
      "interaction:rtg-2026:m38:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: ¿Cómo registras un traslado desde la salida hasta revisar la ficha actualizada?",
        "help": "Espera confirmación del destino.",
        "feedback": {
          "correct": "La actualización refleja la llegada observada.",
          "incorrect": "El destino previsto puede cambiar en camino."
        },
        "prompt": "¿Cómo registras un traslado desde la salida hasta revisar la ficha actualizada?",
        "items": {
          "item:rtg-2026:m38:aula-02:i3:1": "Anotar salida",
          "item:rtg-2026:m38:aula-02:i3:4": "Revisar ficha actualizada",
          "item:rtg-2026:m38:aula-02:i3:2": "Confirmar recepción",
          "item:rtg-2026:m38:aula-02:i3:3": "Actualizar sala en la ficha"
        }
      },
      "interaction:rtg-2026:m38:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda abrió otra ficha en el sector nuevo. ¿Cómo conservas la continuidad?",
        "help": "Comprueba si cambió el aparato.",
        "feedback": {
          "correct": "El traslado conserva la identidad del bien.",
          "incorrect": "Duplicar la ficha fragmenta inspecciones."
        },
        "prompt": "Duda abrió otra ficha en el sector nuevo. ¿Cómo conservas la continuidad?",
        "turns": {
          "turn:rtg-2026:m38:aula-02:i4:1": {
            "line": "¿Creo otro código?",
            "options": {
              "option:rtg-2026:m38:aula-02:i4:1a": {
                "label": "Usa el actual.",
                "reply": "Hallé el historial."
              },
              "option:rtg-2026:m38:aula-02:i4:1b": {
                "label": "Numera por sector.",
                "reply": "Perdí las fechas."
              }
            }
          },
          "turn:rtg-2026:m38:aula-02:i4:2": {
            "line": "¿Borro la sala previa?",
            "options": {
              "option:rtg-2026:m38:aula-02:i4:2a": {
                "label": "Elimina toda referencia.",
                "reply": "Perdí la ruta."
              },
              "option:rtg-2026:m38:aula-02:i4:2b": {
                "label": "Guarda el origen.",
                "reply": "Lo anoté en el traslado."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m38:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: ¿Qué explica cada campo de la ficha de traslado?",
        "help": "Separa tiempo, lugar e identidad.",
        "feedback": {
          "correct": "El historial permite reconstruir la ruta.",
          "incorrect": "La fecha sitúa el traslado y la clave vincula visitas."
        },
        "prompt": "¿Qué explica cada campo de la ficha de traslado?",
        "pairs": {
          "pair:rtg-2026:m38:aula-02:i5:1": {
            "left": "La fecha del traslado",
            "right": "sitúa el traslado"
          },
          "pair:rtg-2026:m38:aula-02:i5:2": {
            "left": "El origen",
            "right": "indica el punto de partida"
          },
          "pair:rtg-2026:m38:aula-02:i5:3": {
            "left": "La clave permanente",
            "right": "mantiene el vínculo histórico"
          },
          "pair:rtg-2026:m38:aula-02:i5:4": {
            "left": "El destino confirmado",
            "right": "orienta la próxima visita"
          }
        }
      },
      "step:rtg-2026:m38:aula-02:fecho": {
        "kind": "presentation",
        "title": "Traslado interno",
        "body": "Comprueba que el personal encuentre la sala nueva y que la anterior siga en el registro del traslado."
      }
    },
    "activity:rtg-2026:m38:aula-03": {
      "step:rtg-2026:m38:aula-03:abertura": {
        "kind": "presentation",
        "title": "¿Programado o correctivo?",
        "body": "Hoy aprenderás a clasificar intervenciones por el motivo que las inició.",
        "dialogue": {
          "setting": "Agenda técnica",
          "lines": [
            {
              "text": "La reparación quedó para mañana."
            },
            {
              "text": "¿Por qué se solicitó?"
            }
          ]
        }
      },
      "step:rtg-2026:m38:aula-03:conceito": {
        "kind": "presentation",
        "title": "¿Programado o correctivo?",
        "body": "Una intervención correctiva puede tener cita. La motiva una falla observada aunque la atención sea posterior. Busca el motivo en la solicitud y distingue la respuesta a una falla de la rutina destinada a prevenirla.",
        "keyPoints": [
          "La pérdida de función motivó el servicio.",
          "La prevención actúa antes de la falla que se busca evitar."
        ]
      },
      "interaction:rtg-2026:m38:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: El panel falló ayer. ¿Cómo clasificas la reparación de mañana?",
        "help": "Vuelve al motivo de la solicitud.",
        "feedback": {
          "correct": "La pérdida de función motivó el servicio.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "El panel falló ayer. ¿Cómo clasificas la reparación de mañana?",
        "options": {
          "option:rtg-2026:m38:aula-03:i1:a": {
            "label": "La reserva de horario",
            "explanation": "La cita informa cuándo habrá visita."
          },
          "option:rtg-2026:m38:aula-03:i1:b": {
            "label": "La prueba posterior",
            "explanation": "La prueba evalúa el desempeño tras intervenir."
          },
          "option:rtg-2026:m38:aula-03:i1:c": {
            "label": "El mantenimiento correctivo",
            "explanation": "La pérdida de función motivó el servicio."
          },
          "option:rtg-2026:m38:aula-03:i1:d": {
            "label": "El mantenimiento preventivo",
            "explanation": "El plan anticipa problemas futuros."
          }
        }
      },
      "interaction:rtg-2026:m38:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda clasificó por agenda. ¿Qué pregunta falta?",
        "help": "Ambos servicios admiten fecha.",
        "feedback": {
          "correct": "El motivo distingue prevención y corrección.",
          "incorrect": "Programar un arreglo conserva su finalidad."
        },
        "prompt": "Duda clasificó por agenda. ¿Qué pregunta falta?",
        "turns": {
          "turn:rtg-2026:m38:aula-03:i2:1": {
            "line": "¿Miro la hora?",
            "options": {
              "option:rtg-2026:m38:aula-03:i2:1a": {
                "label": "Usa solo la hora.",
                "reply": "Cayó en viernes."
              },
              "option:rtg-2026:m38:aula-03:i2:1b": {
                "label": "Mira la causa.",
                "reply": "Hubo una parada."
              }
            }
          },
          "turn:rtg-2026:m38:aula-03:i2:2": {
            "line": "¿Y la rutina sin falla?",
            "options": {
              "option:rtg-2026:m38:aula-03:i2:2a": {
                "label": "Es preventiva.",
                "reply": "Está en el plan."
              },
              "option:rtg-2026:m38:aula-03:i2:2b": {
                "label": "Es otra reparación por falla.",
                "reply": "No hallé defectos."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m38:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: ¿Qué órdenes nacieron de fallas observadas?",
        "help": "Lee el motivo de apertura.",
        "feedback": {
          "correct": "La corrección parte de una función afectada.",
          "incorrect": "El intervalo previsto apunta a prevención."
        },
        "prompt": "¿Qué órdenes nacieron de fallas observadas?",
        "options": {
          "option:rtg-2026:m38:aula-03:i3:a": {
            "label": "Prevención prevista en el plan",
            "explanation": "El plan anticipa una posible falla."
          },
          "option:rtg-2026:m38:aula-03:i3:b": {
            "label": "Reparación tras perder imagen",
            "explanation": "La pantalla ya perdió la imagen."
          },
          "option:rtg-2026:m38:aula-03:i3:c": {
            "label": "Rutina anual sin incidencias",
            "explanation": "El calendario motivó la visita."
          },
          "option:rtg-2026:m38:aula-03:i3:d": {
            "label": "Reparación tras bloqueo",
            "explanation": "El bloqueo ya afectó la función."
          }
        }
      },
      "interaction:rtg-2026:m38:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: ¿Qué función cumple cada entrada de la agenda técnica?",
        "help": "Distingue reservar y verificar.",
        "feedback": {
          "correct": "La prueba sigue al servicio evaluado.",
          "incorrect": "La reserva distribuye el tiempo de visitas."
        },
        "prompt": "¿Qué función cumple cada entrada de la agenda técnica?",
        "pairs": {
          "pair:rtg-2026:m38:aula-03:i4:1": {
            "left": "El mantenimiento preventivo",
            "right": "busca evitar fallas"
          },
          "pair:rtg-2026:m38:aula-03:i4:2": {
            "left": "La prueba posterior",
            "right": "verifica el resultado"
          },
          "pair:rtg-2026:m38:aula-03:i4:3": {
            "left": "El mantenimiento correctivo",
            "right": "responde a la falla"
          },
          "pair:rtg-2026:m38:aula-03:i4:4": {
            "left": "La reserva de horario",
            "right": "organiza la agenda"
          }
        }
      },
      "interaction:rtg-2026:m38:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: ¿Cómo completas el motivo de la visita periódica sin falla?",
        "help": "Busca la finalidad preventiva.",
        "feedback": {
          "correct": "La rutina busca reducir problemas futuros.",
          "incorrect": "Restaurar exige una pérdida previa."
        },
        "prompt": "¿Cómo completas el motivo de la visita periódica sin falla?",
        "segments": [
          "La visita de rutina busca ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m38:aula-03:i5:3": "corregir una avería observada",
          "token:rtg-2026:m38:aula-03:i5:1": "evitar fallas",
          "token:rtg-2026:m38:aula-03:i5:2": "restaurar la función perdida"
        }
      },
      "step:rtg-2026:m38:aula-03:fecho": {
        "kind": "presentation",
        "title": "Agenda técnica",
        "body": "Si aparece una falla en una visita preventiva, registra por separado el motivo de la reparación."
      }
    },
    "activity:rtg-2026:m38:aula-04": {
      "step:rtg-2026:m38:aula-04:abertura": {
        "kind": "presentation",
        "title": "Abrir una solicitud",
        "body": "Hoy aprenderás a registrar identificación, síntoma y circunstancias de la falla.",
        "dialogue": {
          "setting": "Mesa de soporte",
          "lines": [
            {
              "text": "La pantalla se apagó al iniciar."
            },
            {
              "text": "Anotemos lo observado."
            }
          ]
        }
      },
      "step:rtg-2026:m38:aula-04:conceito": {
        "kind": "presentation",
        "title": "Abrir una solicitud",
        "body": "Una solicitud útil identifica el aparato y describe el síntoma, cuándo apareció y en qué etapa ocurrió. Deja el diagnóstico al personal responsable y evita reproducir una falla para ampliar la nota.",
        "keyPoints": [
          "El soporte necesita ubicar el aparato exacto.",
          "El personal observó directamente la pantalla oscura."
        ]
      },
      "interaction:rtg-2026:m38:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: ¿Qué permite distinguir el monitor de otros iguales?",
        "help": "Busca la etiqueta del activo.",
        "feedback": {
          "correct": "El soporte necesita ubicar el aparato exacto.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué permite distinguir el monitor de otros iguales?",
        "options": {
          "option:rtg-2026:m38:aula-04:i1:a": {
            "label": "El síntoma observado",
            "explanation": "Una pantalla oscura es una observación directa."
          },
          "option:rtg-2026:m38:aula-04:i1:b": {
            "label": "La etapa de uso",
            "explanation": "La fase operativa ayuda a investigar."
          },
          "option:rtg-2026:m38:aula-04:i1:c": {
            "label": "La hipótesis técnica",
            "explanation": "Una causa probable aún requiere evaluación."
          },
          "option:rtg-2026:m38:aula-04:i1:d": {
            "label": "El código del activo",
            "explanation": "El soporte necesita ubicar el aparato exacto."
          }
        }
      },
      "interaction:rtg-2026:m38:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda quiere repetir el arranque para confirmar la falla. ¿Cómo informa?",
        "help": "Usa la observación disponible.",
        "feedback": {
          "correct": "El primer episodio permite informar.",
          "incorrect": "Provocar otra falla agrega riesgo innecesario."
        },
        "prompt": "Duda quiere repetir el arranque para confirmar la falla. ¿Cómo informa?",
        "turns": {
          "turn:rtg-2026:m38:aula-04:i2:1": {
            "line": "¿Repito?",
            "options": {
              "option:rtg-2026:m38:aula-04:i2:1a": {
                "label": "Informa ya.",
                "reply": "Tengo la hora."
              },
              "option:rtg-2026:m38:aula-04:i2:1b": {
                "label": "Repite para grabar.",
                "reply": "Tendría que reiniciar."
              }
            }
          },
          "turn:rtg-2026:m38:aula-04:i2:2": {
            "line": "¿Cito la pieza quemada?",
            "options": {
              "option:rtg-2026:m38:aula-04:i2:2a": {
                "label": "Confirma la pieza quemada.",
                "reply": "Ni vi la pieza."
              },
              "option:rtg-2026:m38:aula-04:i2:2b": {
                "label": "Describe la pantalla.",
                "reply": "Se oscureció."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m38:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: ¿Cómo distribuyes las notas entre los campos de la solicitud?",
        "help": "La etapa describe la tarea.",
        "feedback": {
          "correct": "La ficha distingue síntoma y posible explicación.",
          "incorrect": "Una hipótesis exige pruebas adicionales."
        },
        "prompt": "¿Cómo distribuyes las notas entre los campos de la solicitud?",
        "pairs": {
          "pair:rtg-2026:m38:aula-04:i3:1": {
            "left": "La hipótesis técnica",
            "right": "propone una explicación"
          },
          "pair:rtg-2026:m38:aula-04:i3:2": {
            "left": "La etapa de uso",
            "right": "contextualiza el evento"
          },
          "pair:rtg-2026:m38:aula-04:i3:3": {
            "left": "El síntoma observado",
            "right": "describe la manifestación"
          },
          "pair:rtg-2026:m38:aula-04:i3:4": {
            "left": "El código del activo",
            "right": "identifica la unidad"
          }
        }
      },
      "interaction:rtg-2026:m38:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: ¿Qué expresión completa la nota sin suponer la causa?",
        "help": "Describe lo que viste.",
        "feedback": {
          "correct": "La pérdida de imagen fue observable.",
          "incorrect": "Una falla interna requiere evaluación técnica."
        },
        "prompt": "¿Qué expresión completa la nota sin suponer la causa?",
        "segments": [
          "Al iniciar observé ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m38:aula-04:i4:2": "placa interna quemada",
          "token:rtg-2026:m38:aula-04:i4:1": "pantalla oscura",
          "token:rtg-2026:m38:aula-04:i4:3": "circuito roto"
        }
      },
      "interaction:rtg-2026:m38:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ronda rápida: ¿Qué decisiones hacen útil la solicitud sobre la pantalla?",
        "help": "Distingue evidencia y suposición técnica.",
        "feedback": {
          "correct": "La solicitud ubica y contextualiza la falla.",
          "incorrect": "El personal técnico necesita hechos verificables."
        },
        "prompt": "¿Qué decisiones hacen útil la solicitud sobre la pantalla?",
        "statements": {
          "statement:rtg-2026:m38:aula-04:i5:1": {
            "text": "Basta decir que se rompió.",
            "explanation": "Falta describir el síntoma."
          },
          "statement:rtg-2026:m38:aula-04:i5:2": {
            "text": "Conviene citar la hora.",
            "explanation": "Los horarios ayudan a cruzar registros."
          },
          "statement:rtg-2026:m38:aula-04:i5:3": {
            "text": "La etapa aporta contexto.",
            "explanation": "El arranque sitúa el evento."
          },
          "statement:rtg-2026:m38:aula-04:i5:4": {
            "text": "Conviene inventar la causa.",
            "explanation": "Una conjetura puede desviar el análisis."
          },
          "statement:rtg-2026:m38:aula-04:i5:5": {
            "text": "La etiqueta facilita la búsqueda.",
            "explanation": "Distingue unidades similares."
          },
          "statement:rtg-2026:m38:aula-04:i5:6": {
            "text": "Hay que abrir el panel.",
            "explanation": "La revisión interna corresponde al personal responsable."
          }
        }
      },
      "step:rtg-2026:m38:aula-04:fecho": {
        "kind": "presentation",
        "title": "Mesa de soporte",
        "body": "Una buena nota permite ubicar el aparato y entender el evento sin volver a provocar la falla."
      }
    },
    "activity:rtg-2026:m38:aula-05": {
      "step:rtg-2026:m38:aula-05:abertura": {
        "kind": "presentation",
        "title": "Intervención registrada",
        "body": "Hoy aprenderás a localizar pruebas de verificación y liberación.",
        "dialogue": {
          "setting": "Carpeta de servicio",
          "lines": [
            {
              "text": "La orden dice que terminó la reparación."
            },
            {
              "text": "¿Dónde está la decisión de retorno?"
            }
          ]
        }
      },
      "step:rtg-2026:m38:aula-05:conceito": {
        "kind": "presentation",
        "title": "Intervención registrada",
        "body": "El registro de intervención describe el trabajo realizado. Busca las pruebas aplicables, sus resultados y la decisión del personal responsable. Si falta documentación del retorno, mantén la restricción y pide confirmación.",
        "keyPoints": [
          "La decisión registrada cambia el estado de uso.",
          "El resultado registra la medida y su evaluación."
        ]
      },
      "interaction:rtg-2026:m38:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: ¿Qué registro formal confirma que el aparato puede volver al uso?",
        "help": "Busca la autorización del personal responsable.",
        "feedback": {
          "correct": "La decisión registrada cambia el estado de uso.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué registro formal confirma que el aparato puede volver al uso?",
        "options": {
          "option:rtg-2026:m38:aula-05:i1:a": {
            "label": "La liberación",
            "explanation": "La decisión registrada cambia el estado de uso."
          },
          "option:rtg-2026:m38:aula-05:i1:b": {
            "label": "El resultado de prueba",
            "explanation": "Las medidas permiten evaluar el comportamiento."
          },
          "option:rtg-2026:m38:aula-05:i1:c": {
            "label": "La nota de servicio",
            "explanation": "La descripción informa el trabajo realizado."
          },
          "option:rtg-2026:m38:aula-05:i1:d": {
            "label": "El punto pendiente",
            "explanation": "Un campo vacío requiere aclaración."
          }
        }
      },
      "interaction:rtg-2026:m38:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: Además de la reparación, ¿qué pruebas de verificación y retorno buscas?",
        "help": "Busca una medida evaluada y una decisión.",
        "feedback": {
          "correct": "El conjunto documenta desempeño y autorización.",
          "incorrect": "Una agenda libre no sustituye la evaluación."
        },
        "prompt": "Además de la reparación, ¿qué pruebas de verificación y retorno buscas?",
        "options": {
          "option:rtg-2026:m38:aula-05:i2:a": {
            "label": "Resultado evaluado",
            "explanation": "Muestra el desempeño comprobado."
          },
          "option:rtg-2026:m38:aula-05:i2:b": {
            "label": "Hora libre en la agenda",
            "explanation": "La disponibilidad horaria es logística."
          },
          "option:rtg-2026:m38:aula-05:i2:c": {
            "label": "Liberación registrada",
            "explanation": "Identifica la decisión de uso."
          },
          "option:rtg-2026:m38:aula-05:i2:d": {
            "label": "Reserva del turno siguiente",
            "explanation": "Reservar expresa una intención."
          }
        }
      },
      "interaction:rtg-2026:m38:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: ¿Cómo ordenas los registros desde la reparación hasta el retorno autorizado?",
        "help": "La decisión considera pruebas posteriores.",
        "feedback": {
          "correct": "La actualización sigue a la autorización formal.",
          "incorrect": "Evaluar la reparación requiere terminar el trabajo."
        },
        "prompt": "¿Cómo ordenas los registros desde la reparación hasta el retorno autorizado?",
        "items": {
          "item:rtg-2026:m38:aula-05:i3:4": "Actualizar disponibilidad",
          "item:rtg-2026:m38:aula-05:i3:3": "Anotar aprobación tras revisión",
          "item:rtg-2026:m38:aula-05:i3:2": "Documentar pruebas posteriores",
          "item:rtg-2026:m38:aula-05:i3:1": "Registrar reparación terminada"
        }
      },
      "interaction:rtg-2026:m38:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda tiene una prueba favorable y la decisión vacía. ¿Cómo procede?",
        "help": "Ubica a quien autoriza el uso.",
        "feedback": {
          "correct": "El resultado respalda la decisión de retorno.",
          "incorrect": "Una prueba aislada deja abierta la autorización."
        },
        "prompt": "Duda tiene una prueba favorable y la decisión vacía. ¿Cómo procede?",
        "turns": {
          "turn:rtg-2026:m38:aula-05:i4:1": {
            "line": "¿Habilito la sala?",
            "options": {
              "option:rtg-2026:m38:aula-05:i4:1a": {
                "label": "Habilita solo por el resultado.",
                "reply": "Falta la decisión."
              },
              "option:rtg-2026:m38:aula-05:i4:1b": {
                "label": "Mantén la restricción.",
                "reply": "Bloqueé la agenda."
              }
            }
          },
          "turn:rtg-2026:m38:aula-05:i4:2": {
            "line": "¿A quién consulto?",
            "options": {
              "option:rtg-2026:m38:aula-05:i4:2a": {
                "label": "Al responsable.",
                "reply": "Pedí el registro."
              },
              "option:rtg-2026:m38:aula-05:i4:2b": {
                "label": "Al siguiente de la fila.",
                "reply": "Solo espera."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m38:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: ¿Qué papel tiene cada documento de la reparación?",
        "help": "Identifica qué falta para cambiar el estado.",
        "feedback": {
          "correct": "Vinculaste registros y decisiones pertinentes.",
          "incorrect": "Una nota sobre piezas describe trabajo sin liberar el uso."
        },
        "prompt": "¿Qué papel tiene cada documento de la reparación?",
        "pairs": {
          "pair:rtg-2026:m38:aula-05:i5:1": {
            "left": "La nota de servicio",
            "right": "describe la intervención"
          },
          "pair:rtg-2026:m38:aula-05:i5:2": {
            "left": "El resultado de prueba",
            "right": "documenta el desempeño"
          },
          "pair:rtg-2026:m38:aula-05:i5:3": {
            "left": "La liberación",
            "right": "autoriza el retorno"
          },
          "pair:rtg-2026:m38:aula-05:i5:4": {
            "left": "El punto pendiente",
            "right": "señala falta de evidencia"
          }
        }
      },
      "step:rtg-2026:m38:aula-05:fecho": {
        "kind": "presentation",
        "title": "Carpeta de servicio",
        "body": "Confirma quién autorizó el retorno y con qué resultados antes de actualizar la disponibilidad."
      }
    },
    "activity:rtg-2026:m38:aula-06": {
      "step:rtg-2026:m38:aula-06:abertura": {
        "kind": "presentation",
        "title": "Tiempo de inactividad",
        "body": "Hoy aprenderás a sumar periodos de parada sin duplicar tramos comunes.",
        "dialogue": {
          "setting": "Panel de paradas",
          "lines": [
            {
              "text": "¡Dos solicitudes para un aparato!"
            },
            {
              "text": "Alineemos los horarios."
            }
          ]
        }
      },
      "step:rtg-2026:m38:aula-06:conceito": {
        "kind": "presentation",
        "title": "Tiempo de inactividad",
        "body": "Marca los intervalos de inactividad del mismo activo en un eje común. Une las franjas superpuestas y suma las duraciones resultantes. Si el aparato volvió al uso entre dos paradas, excluye ese intervalo disponible de la suma.",
        "keyPoints": [
          "El tiempo común entra una vez en la suma.",
          "El aparato volvió a funcionar entre las dos paradas."
        ]
      },
      "interaction:rtg-2026:m38:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: ¿Qué tramo de solicitudes simultáneas puede contarse dos veces?",
        "help": "Busca minutos presentes en ambas barras.",
        "feedback": {
          "correct": "El tiempo común entra una vez en la suma.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué tramo de solicitudes simultáneas puede contarse dos veces?",
        "options": {
          "option:rtg-2026:m38:aula-06:i1:a": {
            "label": "La suma bruta",
            "explanation": "Sumar duraciones completas repite el tramo común."
          },
          "option:rtg-2026:m38:aula-06:i1:b": {
            "label": "La superposición",
            "explanation": "El tiempo común entra una vez en la suma."
          },
          "option:rtg-2026:m38:aula-06:i1:c": {
            "label": "El tiempo libre",
            "explanation": "El retorno al uso abre una brecha."
          },
          "option:rtg-2026:m38:aula-06:i1:d": {
            "label": "La unión de franjas",
            "explanation": "Unir conserva cada tramo inactivo."
          }
        }
      },
      "interaction:rtg-2026:m38:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Animación explicativa: ¿Qué ocurre al bajar las barras a la escala?",
        "help": "Observa la región compartida.",
        "feedback": {
          "correct": "La segunda cabe entera en la primera.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué ocurre al bajar las barras a la escala?",
        "question": "Otra parada va de 0 a 5 min y la segunda de 2 a 4 min en el mismo aparato. ¿Cuánto tiempo estuvo parado?",
        "steps": {
          "frame:rtg-2026:m38:aula-06:i2:1": {
            "caption": "Una barra azul marca la primera parada.",
            "description": "Sobre una escala de 0 a 6 min, una barra azul cubre de 0 a 4 min. El último tramo, de 3 a 4, es más bajo."
          },
          "frame:rtg-2026:m38:aula-06:i2:2": {
            "caption": "La barra ámbar comienza antes del fin de la azul.",
            "description": "En una franja más alta, una barra ámbar va de 3 a 6 min. La azul sigue de 0 a 4 min. Una columna clara une las dos entre 3 y 4 min."
          },
          "frame:rtg-2026:m38:aula-06:i2:3": {
            "caption": "El tramo común ocupa una sola posición en la escala.",
            "description": "Las barras están apoyadas en la escala, sin huecos, de 0 a 6 min: azul hasta 3, ámbar desde 4. Entre 3 y 4 min se apila una mitad clara de cada barra."
          }
        },
        "options": {
          "option:rtg-2026:m38:aula-06:i2:a": {
            "label": "2 min",
            "explanation": "Solo mide la parada más corta."
          },
          "option:rtg-2026:m38:aula-06:i2:b": {
            "label": "5 min",
            "explanation": "La segunda cabe entera en la primera."
          },
          "option:rtg-2026:m38:aula-06:i2:c": {
            "label": "7 min",
            "explanation": "La suma repite los dos minutos internos."
          },
          "option:rtg-2026:m38:aula-06:i2:d": {
            "label": "3 min",
            "explanation": "Restar la segunda abre una brecha falsa."
          }
        }
      },
      "interaction:rtg-2026:m38:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: ¿Cómo calculas la parada de un aparato en una lista de varios activos?",
        "help": "Filtra antes de dibujar barras.",
        "feedback": {
          "correct": "La suma usa franjas ya unidas por aparato.",
          "incorrect": "Mezclar aparatos confunde simultaneidad y duplicación."
        },
        "prompt": "¿Cómo calculas la parada de un aparato en una lista de varios activos?",
        "items": {
          "item:rtg-2026:m38:aula-06:i3:2": "Trazar sus intervalos",
          "item:rtg-2026:m38:aula-06:i3:3": "Unir superposiciones trazadas",
          "item:rtg-2026:m38:aula-06:i3:1": "Elegir un activo",
          "item:rtg-2026:m38:aula-06:i3:4": "Sumar franjas resultantes"
        }
      },
      "interaction:rtg-2026:m38:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda encontró una pausa de 2 min dentro de otra de 8 min. ¿Cómo cuenta?",
        "help": "Comprueba si algún extremo sobresale.",
        "feedback": {
          "correct": "Los dos minutos ya están en los ocho.",
          "incorrect": "Sumar diez minutos repetiría la pausa interna."
        },
        "prompt": "Duda encontró una pausa de 2 min dentro de otra de 8 min. ¿Cómo cuenta?",
        "turns": {
          "turn:rtg-2026:m38:aula-06:i4:1": {
            "line": "¿Sumamos ambas?",
            "options": {
              "option:rtg-2026:m38:aula-06:i4:1a": {
                "label": "Quedan 8 min.",
                "reply": "La menor está dentro."
              },
              "option:rtg-2026:m38:aula-06:i4:1b": {
                "label": "Sumemos los 10 min.",
                "reply": "La franja se alargó."
              }
            }
          },
          "turn:rtg-2026:m38:aula-06:i4:2": {
            "line": "¿Borro la solicitud corta?",
            "options": {
              "option:rtg-2026:m38:aula-06:i4:2a": {
                "label": "Elimina el registro corto.",
                "reply": "Perdí el detalle."
              },
              "option:rtg-2026:m38:aula-06:i4:2b": {
                "label": "Guarda ambas.",
                "reply": "Separé la suma."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m38:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: ¿Qué explica cada elemento del panel de paradas?",
        "help": "Separa tiempo libre y tiempo común.",
        "feedback": {
          "correct": "La unión conserva los minutos de parada.",
          "incorrect": "El intervalo disponible queda entre barras separadas."
        },
        "prompt": "¿Qué explica cada elemento del panel de paradas?",
        "pairs": {
          "pair:rtg-2026:m38:aula-06:i5:1": {
            "left": "La unión de franjas",
            "right": "reúne el tiempo cubierto"
          },
          "pair:rtg-2026:m38:aula-06:i5:2": {
            "left": "La superposición",
            "right": "pertenece a dos franjas"
          },
          "pair:rtg-2026:m38:aula-06:i5:3": {
            "left": "La suma bruta",
            "right": "puede duplicar minutos"
          },
          "pair:rtg-2026:m38:aula-06:i5:4": {
            "left": "El tiempo libre",
            "right": "separa paradas distintas"
          }
        }
      },
      "step:rtg-2026:m38:aula-06:fecho": {
        "kind": "presentation",
        "title": "Panel de paradas",
        "body": "Conserva las solicitudes individuales y calcula el tiempo de parada en una línea separada por equipo."
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m38:aula-01:c1": {
      "prompt": "¿Qué campo puede coincidir en dos equipos de una línea?",
      "options": {
        "option:rtg-2026:m38:aula-01:c1:a": "La ubicación",
        "option:rtg-2026:m38:aula-01:c1:b": "El historial técnico",
        "option:rtg-2026:m38:aula-01:c1:c": "La clave del activo",
        "option:rtg-2026:m38:aula-01:c1:d": "El modelo"
      },
      "feedback": {
        "correct": "Dos aparatos de una línea pueden compartir modelo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m38:aula-01:c2": {
      "prompt": "¿Qué pista orienta la búsqueda física del aparato?",
      "options": {
        "option:rtg-2026:m38:aula-01:c2:a": "Cada aparato tiene un código propio.",
        "option:rtg-2026:m38:aula-01:c2:b": "Ambas placas indican el mismo modelo.",
        "option:rtg-2026:m38:aula-01:c2:c": "La ficha señala la sala lateral.",
        "option:rtg-2026:m38:aula-01:c2:d": "Figuran dos inspecciones previas."
      },
      "feedback": {
        "correct": "La ubicación indica dónde buscar.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m38:aula-02:c1": {
      "prompt": "¿Qué ubicación guía la visita tras la llegada?",
      "options": {
        "option:rtg-2026:m38:aula-02:c1:a": "El destino confirmado",
        "option:rtg-2026:m38:aula-02:c1:b": "La fecha del traslado",
        "option:rtg-2026:m38:aula-02:c1:c": "La clave permanente",
        "option:rtg-2026:m38:aula-02:c1:d": "El origen"
      },
      "feedback": {
        "correct": "La recepción confirma dónde buscar el aparato ahora.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m38:aula-02:c2": {
      "prompt": "¿Qué frase permite ordenar el traslado respecto a la inspección del miércoles?",
      "options": {
        "option:rtg-2026:m38:aula-02:c2:a": "Ambas salas citan la misma etiqueta.",
        "option:rtg-2026:m38:aula-02:c2:b": "El aparato salió de la sala central.",
        "option:rtg-2026:m38:aula-02:c2:c": "El sector lateral confirmó la recepción.",
        "option:rtg-2026:m38:aula-02:c2:d": "El traslado ocurrió el martes."
      },
      "feedback": {
        "correct": "La fecha del traslado sitúa el traslado.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m38:aula-03:c1": {
      "prompt": "¿Qué servicio busca reducir fallas antes de que aparezcan?",
      "options": {
        "option:rtg-2026:m38:aula-03:c1:a": "El mantenimiento correctivo",
        "option:rtg-2026:m38:aula-03:c1:b": "El mantenimiento preventivo",
        "option:rtg-2026:m38:aula-03:c1:c": "La reserva de horario",
        "option:rtg-2026:m38:aula-03:c1:d": "La prueba posterior"
      },
      "feedback": {
        "correct": "La prevención actúa antes de la falla que se busca evitar.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m38:aula-03:c2": {
      "prompt": "¿Qué nota solo reserva tiempo del personal?",
      "options": {
        "option:rtg-2026:m38:aula-03:c2:a": "El personal reservó la mañana del viernes.",
        "option:rtg-2026:m38:aula-03:c2:b": "Se evaluó la función restaurada.",
        "option:rtg-2026:m38:aula-03:c2:c": "La reparación se debe a una falla del panel.",
        "option:rtg-2026:m38:aula-03:c2:d": "La rutina sigue el intervalo previsto."
      },
      "feedback": {
        "correct": "La reserva de horario organiza la agenda.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m38:aula-04:c1": {
      "prompt": "¿Qué campo recibe la descripción de pantalla oscura?",
      "options": {
        "option:rtg-2026:m38:aula-04:c1:a": "La hipótesis técnica",
        "option:rtg-2026:m38:aula-04:c1:b": "El código del activo",
        "option:rtg-2026:m38:aula-04:c1:c": "El síntoma observado",
        "option:rtg-2026:m38:aula-04:c1:d": "La etapa de uso"
      },
      "feedback": {
        "correct": "El personal observó directamente la pantalla oscura.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m38:aula-04:c2": {
      "prompt": "¿Qué nota indica la fase de uso al perder la imagen?",
      "options": {
        "option:rtg-2026:m38:aula-04:c2:a": "La pantalla perdió toda la imagen.",
        "option:rtg-2026:m38:aula-04:c2:b": "La pérdida ocurrió durante el inicio.",
        "option:rtg-2026:m38:aula-04:c2:c": "Lia sospecha una avería interna.",
        "option:rtg-2026:m38:aula-04:c2:d": "La nota incluye la etiqueta de inventario."
      },
      "feedback": {
        "correct": "La etapa de uso contextualiza el evento.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m38:aula-05:c1": {
      "prompt": "¿Qué campo indica cómo funcionó el equipo en la verificación?",
      "options": {
        "option:rtg-2026:m38:aula-05:c1:a": "La nota de servicio",
        "option:rtg-2026:m38:aula-05:c1:b": "El punto pendiente",
        "option:rtg-2026:m38:aula-05:c1:c": "La liberación",
        "option:rtg-2026:m38:aula-05:c1:d": "El resultado de prueba"
      },
      "feedback": {
        "correct": "El resultado registra la medida y su evaluación.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m38:aula-05:c2": {
      "prompt": "¿Qué entrada solo muestra el trabajo realizado?",
      "options": {
        "option:rtg-2026:m38:aula-05:c2:a": "Se autorizó el retorno por escrito.",
        "option:rtg-2026:m38:aula-05:c2:b": "La medida quedó dentro del límite.",
        "option:rtg-2026:m38:aula-05:c2:c": "La orden detalla la sustitución realizada.",
        "option:rtg-2026:m38:aula-05:c2:d": "Falta la decisión del personal responsable."
      },
      "feedback": {
        "correct": "La nota de servicio describe la intervención.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m38:aula-06:c1": {
      "prompt": "¿Qué tramo entre paradas corresponde a uso normal?",
      "options": {
        "option:rtg-2026:m38:aula-06:c1:a": "El tiempo libre",
        "option:rtg-2026:m38:aula-06:c1:b": "La unión de franjas",
        "option:rtg-2026:m38:aula-06:c1:c": "La suma bruta",
        "option:rtg-2026:m38:aula-06:c1:d": "La superposición"
      },
      "feedback": {
        "correct": "El aparato volvió a funcionar entre las dos paradas.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m38:aula-06:c2": {
      "prompt": "¿Qué cambio elimina duplicación sin perder cobertura?",
      "options": {
        "option:rtg-2026:m38:aula-06:c2:a": "El mismo minuto entró dos veces.",
        "option:rtg-2026:m38:aula-06:c2:b": "Dos solicitudes cubren el mismo minuto.",
        "option:rtg-2026:m38:aula-06:c2:c": "El aparato funcionó entre paradas.",
        "option:rtg-2026:m38:aula-06:c2:d": "Dos barras superpuestas forman una."
      },
      "feedback": {
        "correct": "La unión de franjas reúne el tiempo cubierto.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m38:aula-01": {
      "hook": "El modelo puede repetirse y la sala puede cambiar. Una clave estable vincula cada aparato con sus intervenciones.",
      "guided": {
        "prompt": "¿Qué nota recupera servicios ya realizados?",
        "options": {
          "option:rtg-2026:m38:aula-01:rg:a": "Cada aparato tiene un código propio.",
          "option:rtg-2026:m38:aula-01:rg:b": "Ambas placas indican el mismo modelo.",
          "option:rtg-2026:m38:aula-01:rg:c": "La ficha señala la sala lateral.",
          "option:rtg-2026:m38:aula-01:rg:d": "Figuran dos inspecciones previas."
        },
        "feedback": {
          "correct": "El historial técnico reúne intervenciones.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Tras un traslado, ¿qué función conserva la clave del activo?",
        "options": {
          "option:rtg-2026:m38:aula-01:rt:a": "agrupa aparatos similares",
          "option:rtg-2026:m38:aula-01:rt:b": "indica dónde buscar",
          "option:rtg-2026:m38:aula-01:rt:c": "reúne intervenciones",
          "option:rtg-2026:m38:aula-01:rt:d": "individualiza el aparato"
        },
        "feedback": {
          "correct": "Cada aparato tiene un código propio.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m38:aula-02": {
      "hook": "Al mover un aparato, registra origen, destino y fecha en el historial vinculado con su clave existente.",
      "guided": {
        "prompt": "¿Qué pista vincula los registros de ambos sectores?",
        "options": {
          "option:rtg-2026:m38:aula-02:rg:a": "Ambas salas citan la misma etiqueta.",
          "option:rtg-2026:m38:aula-02:rg:b": "El aparato salió de la sala central.",
          "option:rtg-2026:m38:aula-02:rg:c": "El sector lateral confirmó la recepción.",
          "option:rtg-2026:m38:aula-02:rg:d": "El traslado ocurrió el martes."
        },
        "feedback": {
          "correct": "La clave permanente mantiene el vínculo histórico.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Al revisar el recorrido entre sectores, ¿qué indica el origen?",
        "options": {
          "option:rtg-2026:m38:aula-02:rt:a": "indica el punto de partida",
          "option:rtg-2026:m38:aula-02:rt:b": "orienta la próxima visita",
          "option:rtg-2026:m38:aula-02:rt:c": "sitúa el traslado",
          "option:rtg-2026:m38:aula-02:rt:d": "mantiene el vínculo histórico"
        },
        "feedback": {
          "correct": "El aparato salió de la sala central.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m38:aula-03": {
      "hook": "Una intervención correctiva puede tener cita. La motiva una falla observada aunque la atención sea posterior.",
      "guided": {
        "prompt": "¿Qué registro muestra evaluación tras la reparación?",
        "options": {
          "option:rtg-2026:m38:aula-03:rg:a": "El personal reservó la mañana del viernes.",
          "option:rtg-2026:m38:aula-03:rg:b": "Se evaluó la función restaurada.",
          "option:rtg-2026:m38:aula-03:rg:c": "La reparación se debe a una falla del panel.",
          "option:rtg-2026:m38:aula-03:rg:d": "La rutina sigue el intervalo previsto."
        },
        "feedback": {
          "correct": "La prueba posterior verifica el resultado.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Ante una parada inesperada, ¿qué caracteriza al mantenimiento correctivo?",
        "options": {
          "option:rtg-2026:m38:aula-03:rt:a": "verifica el resultado",
          "option:rtg-2026:m38:aula-03:rt:b": "responde a la falla",
          "option:rtg-2026:m38:aula-03:rt:c": "busca evitar fallas",
          "option:rtg-2026:m38:aula-03:rt:d": "organiza la agenda"
        },
        "feedback": {
          "correct": "La reparación se debe a una falla del panel.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m38:aula-04": {
      "hook": "Una solicitud útil identifica el aparato y describe el síntoma, cuándo apareció y en qué etapa ocurrió.",
      "guided": {
        "prompt": "¿Qué frase aún requiere diagnóstico técnico?",
        "options": {
          "option:rtg-2026:m38:aula-04:rg:a": "La pantalla perdió toda la imagen.",
          "option:rtg-2026:m38:aula-04:rg:b": "La pérdida ocurrió durante el inicio.",
          "option:rtg-2026:m38:aula-04:rg:c": "Lia sospecha una avería interna.",
          "option:rtg-2026:m38:aula-04:rg:d": "La nota incluye la etiqueta de inventario."
        },
        "feedback": {
          "correct": "La hipótesis técnica propone una explicación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Al clasificar solicitudes, ¿para qué sirve el código del activo?",
        "options": {
          "option:rtg-2026:m38:aula-04:rt:a": "contextualiza el evento",
          "option:rtg-2026:m38:aula-04:rt:b": "propone una explicación",
          "option:rtg-2026:m38:aula-04:rt:c": "identifica la unidad",
          "option:rtg-2026:m38:aula-04:rt:d": "describe la manifestación"
        },
        "feedback": {
          "correct": "La nota incluye la etiqueta de inventario.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m38:aula-05": {
      "hook": "El registro de intervención describe el trabajo realizado. Busca las pruebas aplicables, sus resultados y la decisión del personal responsable.",
      "guided": {
        "prompt": "¿Qué pista exige mantener la restricción hasta aclarar el retorno?",
        "options": {
          "option:rtg-2026:m38:aula-05:rg:a": "Se autorizó el retorno por escrito.",
          "option:rtg-2026:m38:aula-05:rg:b": "La medida quedó dentro del límite.",
          "option:rtg-2026:m38:aula-05:rg:c": "La orden detalla la sustitución realizada.",
          "option:rtg-2026:m38:aula-05:rg:d": "Falta la decisión del personal responsable."
        },
        "feedback": {
          "correct": "El punto pendiente señala falta de evidencia.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En la ficha de estado, ¿qué efecto tiene la liberación autorizada?",
        "options": {
          "option:rtg-2026:m38:aula-05:rt:a": "documenta el desempeño",
          "option:rtg-2026:m38:aula-05:rt:b": "describe la intervención",
          "option:rtg-2026:m38:aula-05:rt:c": "señala falta de evidencia",
          "option:rtg-2026:m38:aula-05:rt:d": "autoriza el retorno"
        },
        "feedback": {
          "correct": "Se autorizó el retorno por escrito.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m38:aula-06": {
      "hook": "Marca los intervalos de inactividad del mismo activo en un eje común. Une las franjas superpuestas y suma las duraciones resultantes.",
      "guided": {
        "prompt": "¿Qué error revela la suma sin comprobar horarios?",
        "options": {
          "option:rtg-2026:m38:aula-06:rg:a": "El mismo minuto entró dos veces.",
          "option:rtg-2026:m38:aula-06:rg:b": "Dos solicitudes cubren el mismo minuto.",
          "option:rtg-2026:m38:aula-06:rg:c": "El aparato funcionó entre paradas.",
          "option:rtg-2026:m38:aula-06:rg:d": "Dos barras superpuestas forman una."
        },
        "feedback": {
          "correct": "La suma bruta puede duplicar minutos.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En la escala de un aparato, ¿cómo reconoces la superposición?",
        "options": {
          "option:rtg-2026:m38:aula-06:rt:a": "pertenece a dos franjas",
          "option:rtg-2026:m38:aula-06:rt:b": "separa paradas distintas",
          "option:rtg-2026:m38:aula-06:rt:c": "reúne el tiempo cubierto",
          "option:rtg-2026:m38:aula-06:rt:d": "puede duplicar minutos"
        },
        "feedback": {
          "correct": "Dos solicitudes cubren el mismo minuto.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
