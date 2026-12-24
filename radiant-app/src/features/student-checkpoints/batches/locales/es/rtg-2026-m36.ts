// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M36_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m36",
  "unitId": "unit:rtg-2026:m36",
  "contentVersion": "rtg-2026-m36-v1",
  "locale": "es",
  "materialSha256": "58b1efb0a457a6dfb7ba6820ac39921e3b5c262bf5a9bd89f90580bb79f66825",
  "presentation": {
    "title": "Del informe a la mejora",
    "description": "Sigue un intercambio detectado a tiempo hasta evaluar un cambio en el servicio.",
    "unitTitle": "Del informe a la mejora",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Del informe a la mejora."
    }
  },
  "activities": {
    "activity:rtg-2026:m36:aula-01": {
      "step:rtg-2026:m36:aula-01:abertura": {
        "kind": "presentation",
        "title": "Un intercambio interceptado",
        "body": "Hoy aprenderás a ubicar la barrera que detuvo un intercambio.",
        "dialogue": {
          "setting": "Recepción",
          "lines": [
            {
              "text": "Abrí la ficha contigua y me detuve al revisar la fecha."
            },
            {
              "text": "Veamos dónde cambió el recorrido."
            }
          ]
        }
      },
      "step:rtg-2026:m36:aula-01:conceito": {
        "kind": "presentation",
        "title": "Un intercambio interceptado",
        "body": "En recepción puede avanzar una ficha que pertenece a otra persona. La comprobación que frena el intercambio antes de que llegue al paciente permite estudiar un cuasi incidente.",
        "keyPoints": [
          "Comparar fechas reveló el intercambio a tiempo.",
          "Elegir la fila vecina abre la ficha de otra persona."
        ]
      },
      "interaction:rtg-2026:m36:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En recepción se retuvo la solicitud al comparar fechas. ¿Qué barrera funcionó?",
        "help": "Busca cuándo apareció la diferencia.",
        "feedback": {
          "correct": "Comparar fechas reveló el intercambio a tiempo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En recepción se retuvo la solicitud al comparar fechas. ¿Qué barrera funcionó?",
        "options": {
          "option:rtg-2026:m36:aula-01:i1:a": {
            "label": "La comprobación",
            "explanation": "Comparar fechas reveló el intercambio a tiempo."
          },
          "option:rtg-2026:m36:aula-01:i1:b": {
            "label": "La selección de ficha",
            "explanation": "El primer clic abrió la ficha contigua."
          },
          "option:rtg-2026:m36:aula-01:i1:c": {
            "label": "La disposición de la lista",
            "explanation": "La lista favorece la confusión visual."
          },
          "option:rtg-2026:m36:aula-01:i1:d": {
            "label": "El informe",
            "explanation": "El registro posterior permite revisar el caso."
          }
        }
      },
      "interaction:rtg-2026:m36:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Animación explicativa: ¿Dónde se detiene la pieza en la maqueta?",
        "help": "Fíjate en la forma de la abertura.",
        "feedback": {
          "correct": "La prueba separa formas antes de la entrega.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Dónde se detiene la pieza en la maqueta?",
        "question": "En otra cinta, ¿qué impediría que una pieza incompatible llegara a la caja?",
        "steps": {
          "frame:rtg-2026:m36:aula-01:i2:1": {
            "caption": "Dos piezas van hacia una caja.",
            "description": "En una cinta, una esfera azul está ante un aro y un cubo ámbar viene más atrás. Después del aro hay una caja vacía."
          },
          "frame:rtg-2026:m36:aula-01:i2:2": {
            "caption": "La esfera atraviesa el aro.",
            "description": "La esfera azul está dentro de la caja, después del aro. El cubo ámbar sigue en la cinta, antes de la abertura."
          },
          "frame:rtg-2026:m36:aula-01:i2:3": {
            "caption": "Las esquinas del cubo quedan retenidas.",
            "description": "El cubo ámbar está apoyado en el aro. Marcas amarillas destacan las dos esquinas de arriba, que no caben en la abertura, y el borde del aro brilla en ámbar. La esfera sigue en la caja."
          }
        },
        "options": {
          "option:rtg-2026:m36:aula-01:i2:a": {
            "label": "Contar piezas",
            "explanation": "El recuento mide volumen sin probar el ajuste."
          },
          "option:rtg-2026:m36:aula-01:i2:b": {
            "label": "Probar el ajuste",
            "explanation": "La prueba separa formas antes de la entrega."
          },
          "option:rtg-2026:m36:aula-01:i2:c": {
            "label": "Fotografiar la llegada",
            "explanation": "La foto documenta una entrega ya realizada."
          },
          "option:rtg-2026:m36:aula-01:i2:d": {
            "label": "Aumentar la distancia",
            "explanation": "La distancia retrasa todas las piezas."
          }
        }
      },
      "interaction:rtg-2026:m36:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: ¿Cómo puede Duda contar el intercambio en el turno?",
        "help": "Sigue el trayecto de la solicitud.",
        "feedback": {
          "correct": "La pausa precedió al contacto con el paciente.",
          "incorrect": "Un evento puede llegar a la persona sin causarle daño."
        },
        "prompt": "¿Cómo puede Duda contar el intercambio en el turno?",
        "turns": {
          "turn:rtg-2026:m36:aula-01:i3:1": {
            "line": "Nadie recibió la solicitud. ¿Omito el episodio?",
            "options": {
              "option:rtg-2026:m36:aula-01:i3:1a": {
                "label": "Borra el episodio.",
                "reply": "Perdemos el ejemplo."
              },
              "option:rtg-2026:m36:aula-01:i3:1b": {
                "label": "Cuenta la pausa.",
                "reply": "Citaré las fechas."
              }
            }
          },
          "turn:rtg-2026:m36:aula-01:i3:2": {
            "line": "¿Dónde termino la historia?",
            "options": {
              "option:rtg-2026:m36:aula-01:i3:2a": {
                "label": "En la pausa.",
                "reply": "Ahí se detuvo la fila."
              },
              "option:rtg-2026:m36:aula-01:i3:2b": {
                "label": "En la supuesta entrega.",
                "reply": "No hubo entrega."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m36:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: ¿Qué función tuvo cada parte del caso de la ficha?",
        "help": "Distingue la pantalla del clic.",
        "feedback": {
          "correct": "Separaste condición, acción, defensa y memoria.",
          "incorrect": "La lista acerca nombres antes de la selección."
        },
        "prompt": "¿Qué función tuvo cada parte del caso de la ficha?",
        "pairs": {
          "pair:rtg-2026:m36:aula-01:i4:1": {
            "left": "La selección de ficha",
            "right": "introduce el intercambio"
          },
          "pair:rtg-2026:m36:aula-01:i4:2": {
            "left": "El informe",
            "right": "conserva la secuencia"
          },
          "pair:rtg-2026:m36:aula-01:i4:3": {
            "left": "La comprobación",
            "right": "detecta la discrepancia"
          },
          "pair:rtg-2026:m36:aula-01:i4:4": {
            "left": "La disposición de la lista",
            "right": "acerca nombres parecidos"
          }
        }
      },
      "interaction:rtg-2026:m36:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: ¿Cómo reconstruyes el caso desde la lista hasta la reunión?",
        "help": "Empieza por la posición de los nombres.",
        "feedback": {
          "correct": "El registro siguió a la detección.",
          "incorrect": "El segundo nombre ya estaba al pasar el cursor."
        },
        "prompt": "¿Cómo reconstruyes el caso desde la lista hasta la reunión?",
        "items": {
          "item:rtg-2026:m36:aula-01:i5:3": "Detectar fechas distintas",
          "item:rtg-2026:m36:aula-01:i5:2": "Abrir la ficha contigua",
          "item:rtg-2026:m36:aula-01:i5:1": "Juntar nombres parecidos",
          "item:rtg-2026:m36:aula-01:i5:4": "Documentar la interrupción"
        }
      },
      "step:rtg-2026:m36:aula-01:fecho": {
        "kind": "presentation",
        "title": "Recepción",
        "body": "Si mañana cambia la lista, busca de nuevo la acción que detiene el intercambio antes de la entrega."
      }
    },
    "activity:rtg-2026:m36:aula-02": {
      "step:rtg-2026:m36:aula-02:abertura": {
        "kind": "presentation",
        "title": "¿Qué sabemos?",
        "body": "Hoy aprenderás a separar observaciones de hipótesis en el informe.",
        "dialogue": {
          "setting": "Revisión de pantalla",
          "lines": [
            {
              "text": "Leí dos veces el aviso. ¿Cansancio?"
            },
            {
              "text": "¿Qué puede comprobar otra persona?"
            }
          ]
        }
      },
      "step:rtg-2026:m36:aula-02:conceito": {
        "kind": "presentation",
        "title": "¿Qué sabemos?",
        "body": "La grabación muestra dos avisos, pero la causa de la demora sigue abierta. Marca la hipótesis como provisional y busca pruebas que permitan evaluarla.",
        "keyPoints": [
          "La imagen conserva el mensaje visible.",
          "La fatiga es una explicación que aún requiere pruebas."
        ]
      },
      "interaction:rtg-2026:m36:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: ¿Qué evidencia visual del aviso puede adjuntar Lia?",
        "help": "Busca el color en pantalla.",
        "feedback": {
          "correct": "La imagen conserva el mensaje visible.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué evidencia visual del aviso puede adjuntar Lia?",
        "options": {
          "option:rtg-2026:m36:aula-02:i1:a": {
            "label": "La laguna",
            "explanation": "Sin audio hay dudas sobre el diálogo."
          },
          "option:rtg-2026:m36:aula-02:i1:b": {
            "label": "La captura",
            "explanation": "La imagen conserva el mensaje visible."
          },
          "option:rtg-2026:m36:aula-02:i1:c": {
            "label": "La sospecha",
            "explanation": "El cansancio aún requiere investigación."
          },
          "option:rtg-2026:m36:aula-02:i1:d": {
            "label": "El registro de acceso",
            "explanation": "El historial permite fechar el acceso."
          }
        }
      },
      "interaction:rtg-2026:m36:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: ¿Cómo describe Duda la sala ruidosa?",
        "help": "Piensa en el alcance del micrófono.",
        "feedback": {
          "correct": "El audio respalda la presencia de ruido.",
          "incorrect": "Oír voces no demuestra distracción."
        },
        "prompt": "¿Cómo describe Duda la sala ruidosa?",
        "turns": {
          "turn:rtg-2026:m36:aula-02:i2:1": {
            "line": "Oigo risas. ¿Qué anoto?",
            "options": {
              "option:rtg-2026:m36:aula-02:i2:1a": {
                "label": "Hubo risas.",
                "reply": "Hallé el fragmento."
              },
              "option:rtg-2026:m36:aula-02:i2:1b": {
                "label": "El equipo se distrajo.",
                "reply": "No veo sus ojos."
              }
            }
          },
          "turn:rtg-2026:m36:aula-02:i2:2": {
            "line": "¿Y la distracción?",
            "options": {
              "option:rtg-2026:m36:aula-02:i2:2a": {
                "label": "Causa probada.",
                "reply": "Falta escuchar al equipo."
              },
              "option:rtg-2026:m36:aula-02:i2:2b": {
                "label": "Por explorar.",
                "reply": "Preguntaré."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m36:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: ¿Qué tarjetas aportan pruebas directas y cuáles dejan dudas?",
        "help": "¿Puedes reproducir algo?",
        "feedback": {
          "correct": "Puedes verificar la imagen y la entrada.",
          "incorrect": "Una laguna señala algo ausente."
        },
        "prompt": "¿Qué tarjetas aportan pruebas directas y cuáles dejan dudas?",
        "categories": {
          "group:rtg-2026:m36:aula-02:i3:a": "Prueba directa",
          "group:rtg-2026:m36:aula-02:i3:b": "Duda abierta"
        },
        "items": {
          "item:rtg-2026:m36:aula-02:i3:2": "La sospecha",
          "item:rtg-2026:m36:aula-02:i3:3": "El registro de acceso",
          "item:rtg-2026:m36:aula-02:i3:1": "La captura",
          "item:rtg-2026:m36:aula-02:i3:4": "La laguna"
        }
      },
      "interaction:rtg-2026:m36:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: ¿Qué aporta cada anexo o comentario al acta?",
        "help": "Vincula acceso e inicio de sesión.",
        "feedback": {
          "correct": "El acta separa lo visible de lo inferido.",
          "incorrect": "Una sospecha intenta explicar la captura."
        },
        "prompt": "¿Qué aporta cada anexo o comentario al acta?",
        "pairs": {
          "pair:rtg-2026:m36:aula-02:i4:1": {
            "left": "La laguna",
            "right": "limita el análisis"
          },
          "pair:rtg-2026:m36:aula-02:i4:2": {
            "left": "El registro de acceso",
            "right": "documenta la entrada"
          },
          "pair:rtg-2026:m36:aula-02:i4:3": {
            "left": "La sospecha",
            "right": "sugiere una causa"
          },
          "pair:rtg-2026:m36:aula-02:i4:4": {
            "left": "La captura",
            "right": "muestra el aviso"
          }
        }
      },
      "interaction:rtg-2026:m36:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: ¿Cómo completas la nota sobre el sueño con cautela?",
        "help": "Busca una expresión de duda.",
        "feedback": {
          "correct": "La reserva conserva la incertidumbre sobre el sueño.",
          "incorrect": "La demora admite varias explicaciones."
        },
        "prompt": "¿Cómo completas la nota sobre el sueño con cautela?",
        "segments": [
          "La somnolencia es ",
          " de la demora."
        ],
        "tokens": {
          "token:rtg-2026:m36:aula-02:i5:3": "un motivo confirmado",
          "token:rtg-2026:m36:aula-02:i5:2": "la única explicación",
          "token:rtg-2026:m36:aula-02:i5:1": "una posible causa"
        }
      },
      "step:rtg-2026:m36:aula-02:fecho": {
        "kind": "presentation",
        "title": "Revisión de pantalla",
        "body": "Al redactar el acta, separa lo observado de la duda que investigará el equipo."
      }
    },
    "activity:rtg-2026:m36:aula-03": {
      "step:rtg-2026:m36:aula-03:abertura": {
        "kind": "presentation",
        "title": "Antes y después del aviso",
        "body": "Hoy aprenderás a reconstruir una secuencia con un intervalo sin datos.",
        "dialogue": {
          "setting": "Reloj de sala",
          "lines": [
            {
              "text": "La cámara se detuvo a las nueve."
            },
            {
              "text": "Usemos las horas del panel."
            }
          ]
        }
      },
      "step:rtg-2026:m36:aula-03:conceito": {
        "kind": "presentation",
        "title": "Antes y después del aviso",
        "body": "Antes de combinar dos fuentes, comprueba que compartan una referencia temporal. Si hay una pausa en la grabación, delimita el intervalo sin atribuir acciones al personal.",
        "keyPoints": [
          "Las horas comparables permiten ordenar hechos.",
          "La última imagen válida marca el inicio de la pérdida."
        ]
      },
      "interaction:rtg-2026:m36:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: ¿Qué permite comparar las horas de cámara y panel?",
        "help": "Revisa la referencia de ambos relojes.",
        "feedback": {
          "correct": "Las horas comparables permiten ordenar hechos.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué permite comparar las horas de cámara y panel?",
        "options": {
          "option:rtg-2026:m36:aula-03:i1:a": {
            "label": "La reanudación del video",
            "explanation": "La imagen vuelve a estar disponible."
          },
          "option:rtg-2026:m36:aula-03:i1:b": {
            "label": "La señal sonora",
            "explanation": "El sonido sitúa la alerta incluso sin video."
          },
          "option:rtg-2026:m36:aula-03:i1:c": {
            "label": "El reloj común",
            "explanation": "Las horas comparables permiten ordenar hechos."
          },
          "option:rtg-2026:m36:aula-03:i1:d": {
            "label": "El último cuadro",
            "explanation": "La última imagen marca el inicio de la pérdida."
          }
        }
      },
      "interaction:rtg-2026:m36:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: ¿Cómo anotas el tramo perdido durante el pitido?",
        "help": "El audio no muestra las manos.",
        "feedback": {
          "correct": "El intervalo queda señalado para investigar.",
          "incorrect": "Un pitido no identifica quién tocó el panel."
        },
        "prompt": "¿Cómo anotas el tramo perdido durante el pitido?",
        "segments": [
          "Durante el pitido el gesto quedó ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m36:aula-03:i2:3": "registrado en detalle",
          "token:rtg-2026:m36:aula-03:i2:1": "sin imagen",
          "token:rtg-2026:m36:aula-03:i2:2": "confirmado en video"
        }
      },
      "interaction:rtg-2026:m36:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: ¿Cómo ordenas las notas de una cámara que falló durante la alarma?",
        "help": "El pitido cayó en el vacío visual.",
        "feedback": {
          "correct": "El sonido quedó entre pérdida y retorno de imagen.",
          "incorrect": "La revisión requiere recuperar el video."
        },
        "prompt": "¿Cómo ordenas las notas de una cámara que falló durante la alarma?",
        "items": {
          "item:rtg-2026:m36:aula-03:i3:4": "Revisión del video recuperado",
          "item:rtg-2026:m36:aula-03:i3:3": "Vuelve la imagen",
          "item:rtg-2026:m36:aula-03:i3:1": "Congelación",
          "item:rtg-2026:m36:aula-03:i3:2": "Pitido sin imagen"
        }
      },
      "interaction:rtg-2026:m36:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda vio un reloj adelantado. ¿Cómo concilias los registros?",
        "help": "Mide el desfase antes de ordenar.",
        "feedback": {
          "correct": "Guardar la hora original permite revisar el ajuste.",
          "incorrect": "Borrar la lectura impide repetir el cálculo."
        },
        "prompt": "Duda vio un reloj adelantado. ¿Cómo concilias los registros?",
        "turns": {
          "turn:rtg-2026:m36:aula-03:i4:1": {
            "line": "¿Borro la hora previa?",
            "options": {
              "option:rtg-2026:m36:aula-03:i4:1a": {
                "label": "Sustituye por el ajuste.",
                "reply": "Perdí el valor inicial."
              },
              "option:rtg-2026:m36:aula-03:i4:1b": {
                "label": "Guarda ambas.",
                "reply": "Abrí otra columna."
              }
            }
          },
          "turn:rtg-2026:m36:aula-03:i4:2": {
            "line": "Falta un minuto. ¿Lo lleno?",
            "options": {
              "option:rtg-2026:m36:aula-03:i4:2a": {
                "label": "Señala el vacío.",
                "reply": "Dejé la franja vacía."
              },
              "option:rtg-2026:m36:aula-03:i4:2b": {
                "label": "Repite la escena previa.",
                "reply": "Parece repetida."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m36:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: ¿Qué aporta cada marca a la cronología de la alarma?",
        "help": "Busca los bordes del vacío visual.",
        "feedback": {
          "correct": "Los límites del intervalo cumplen funciones opuestas.",
          "incorrect": "Un sonido en la laguna no recupera el video."
        },
        "prompt": "¿Qué aporta cada marca a la cronología de la alarma?",
        "pairs": {
          "pair:rtg-2026:m36:aula-03:i5:1": {
            "left": "La reanudación del video",
            "right": "cierra el intervalo"
          },
          "pair:rtg-2026:m36:aula-03:i5:2": {
            "left": "El último cuadro",
            "right": "abre la laguna"
          },
          "pair:rtg-2026:m36:aula-03:i5:3": {
            "left": "El reloj común",
            "right": "alinea las fuentes"
          },
          "pair:rtg-2026:m36:aula-03:i5:4": {
            "left": "La señal sonora",
            "right": "marca un evento"
          }
        }
      },
      "step:rtg-2026:m36:aula-03:fecho": {
        "kind": "presentation",
        "title": "Reloj de sala",
        "body": "Usa ambos límites de la falla para mostrar dónde se pierde el respaldo visual del relato."
      }
    },
    "activity:rtg-2026:m36:aula-04": {
      "step:rtg-2026:m36:aula-04:abertura": {
        "kind": "presentation",
        "title": "Más allá del último gesto",
        "body": "Hoy aprenderás a relacionar entorno, tarea y equipo en la investigación.",
        "dialogue": {
          "setting": "Sala de práctica",
          "lines": [
            {
              "text": "La puerta quedó abierta otra vez."
            },
            {
              "text": "¿Se ve el pasillo desde aquí?"
            }
          ]
        }
      },
      "step:rtg-2026:m36:aula-04:conceito": {
        "kind": "presentation",
        "title": "Más allá del último gesto",
        "body": "Una entrada fuera del campo visual dificulta la comprobación incluso para personal con experiencia. Observa la tarea en la sala y evalúa cómo influyen el entorno y los controles en cada paso.",
        "keyPoints": [
          "La posición de la mesa crea un punto ciego.",
          "Atender y vigilar a la vez divide la atención."
        ]
      },
      "interaction:rtg-2026:m36:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: ¿Qué factor investigas si una columna oculta la puerta?",
        "help": "Traza la línea visual hasta la salida.",
        "feedback": {
          "correct": "La posición de la mesa crea un punto ciego.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué factor investigas si una columna oculta la puerta?",
        "options": {
          "option:rtg-2026:m36:aula-04:i1:a": {
            "label": "La tarea",
            "explanation": "Dos demandas simultáneas compiten por atención."
          },
          "option:rtg-2026:m36:aula-04:i1:b": {
            "label": "La interfaz",
            "explanation": "Los botones contiguos favorecen un toque impreciso."
          },
          "option:rtg-2026:m36:aula-04:i1:c": {
            "label": "El acuerdo del equipo",
            "explanation": "Acordar funciones aclara quién verifica."
          },
          "option:rtg-2026:m36:aula-04:i1:d": {
            "label": "El entorno",
            "explanation": "La posición de la mesa crea un punto ciego."
          }
        }
      },
      "interaction:rtg-2026:m36:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda atribuye la puerta abierta a la prisa. ¿Cómo investigas?",
        "help": "Prueba la vista desde la mesa.",
        "feedback": {
          "correct": "Recrear la posición permite evaluar la visibilidad.",
          "incorrect": "Suponer prisa deja el punto ciego sin explorar."
        },
        "prompt": "Duda atribuye la puerta abierta a la prisa. ¿Cómo investigas?",
        "turns": {
          "turn:rtg-2026:m36:aula-04:i2:1": {
            "line": "¿Dónde me ubico?",
            "options": {
              "option:rtg-2026:m36:aula-04:i2:1a": {
                "label": "En la mesa.",
                "reply": "La columna tapa la manija."
              },
              "option:rtg-2026:m36:aula-04:i2:1b": {
                "label": "En medio del pasillo.",
                "reply": "Desde aquí veo todo."
              }
            }
          },
          "turn:rtg-2026:m36:aula-04:i2:2": {
            "line": "¿Movemos la silla?",
            "options": {
              "option:rtg-2026:m36:aula-04:i2:2a": {
                "label": "Cierra la investigación.",
                "reply": "Falta repetir la tarea."
              },
              "option:rtg-2026:m36:aula-04:i2:2b": {
                "label": "Prueba la vista.",
                "reply": "Ahora veo la puerta."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m36:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: ¿Qué completa la nota sobre el teléfono?",
        "help": "Cuenta las demandas simultáneas.",
        "feedback": {
          "correct": "La llamada coincidió con la vigilancia.",
          "incorrect": "La coincidencia revela competencia entre tareas."
        },
        "prompt": "¿Qué completa la nota sobre el teléfono?",
        "segments": [
          "La llamada durante la ronda generó ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m36:aula-04:i3:2": "una falla mecánica",
          "token:rtg-2026:m36:aula-04:i3:3": "una barrera física",
          "token:rtg-2026:m36:aula-04:i3:1": "atención dividida"
        }
      },
      "interaction:rtg-2026:m36:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Encuentra los riesgos: El objetivo es pequeño y el acompañante puede salir. ¿Qué riesgos requieren revisar la preparación antes de exponer?",
        "help": "Sigue la luz y busca accesos y personas sin protección.",
        "feedback": {
          "correct": "La preparación incluye acceso, campo y posición de las personas.",
          "incorrect": "La barrera protege al operador, pero queda alguien junto a la mesa."
        },
        "prompt": "El objetivo es pequeño y el acompañante puede salir. ¿Qué riesgos requieren revisar la preparación antes de exponer?",
        "regions": {
          "region:rtg-2026:m36:aula-04:i4:1": {
            "label": "Puerta abierta",
            "explanation": "La abertura interrumpe la barrera del pasillo."
          },
          "region:rtg-2026:m36:aula-04:i4:2": {
            "label": "Persona tras la barrera",
            "explanation": "El operador ya está detrás de la protección."
          },
          "region:rtg-2026:m36:aula-04:i4:3": {
            "label": "Campo luminoso",
            "explanation": "El campo supera el objetivo pequeño."
          },
          "region:rtg-2026:m36:aula-04:i4:4": {
            "label": "Acompañante",
            "explanation": "La persona junto a la mesa puede esperar fuera."
          },
          "region:rtg-2026:m36:aula-04:i4:5": {
            "label": "Delantal guardado",
            "explanation": "El delantal guardado no indica exposición."
          }
        }
      },
      "interaction:rtg-2026:m36:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: ¿Cómo relacionas cada factor con su efecto en el simulacro de la puerta?",
        "help": "Separa posición física y reparto de trabajo.",
        "feedback": {
          "correct": "Ubicaste cuatro puntos de intervención.",
          "incorrect": "Repartir funciones requiere una decisión grupal."
        },
        "prompt": "¿Cómo relacionas cada factor con su efecto en el simulacro de la puerta?",
        "pairs": {
          "pair:rtg-2026:m36:aula-04:i5:1": {
            "left": "La interfaz",
            "right": "agrupa controles"
          },
          "pair:rtg-2026:m36:aula-04:i5:2": {
            "left": "El entorno",
            "right": "limita la visibilidad"
          },
          "pair:rtg-2026:m36:aula-04:i5:3": {
            "left": "El acuerdo del equipo",
            "right": "reparte funciones"
          },
          "pair:rtg-2026:m36:aula-04:i5:4": {
            "left": "La tarea",
            "right": "divide la atención"
          }
        }
      },
      "step:rtg-2026:m36:aula-04:fecho": {
        "kind": "presentation",
        "title": "Sala de práctica",
        "body": "Prueba un cambio por vez para saber si mejora la vista de la puerta o reduce las demandas simultáneas."
      }
    },
    "activity:rtg-2026:m36:aula-05": {
      "step:rtg-2026:m36:aula-05:abertura": {
        "kind": "presentation",
        "title": "Un cambio evaluable",
        "body": "Hoy aprenderás a elegir una barrera y medir su aplicación.",
        "dialogue": {
          "setting": "Reunión de mejora",
          "lines": [
            {
              "text": "Pusimos una flecha. ¿Funcionó?"
            },
            {
              "text": "¿Qué cambió en la comprobación?"
            }
          ]
        }
      },
      "step:rtg-2026:m36:aula-05:conceito": {
        "kind": "presentation",
        "title": "Un cambio evaluable",
        "body": "Un equipo prueba una pausa antes de enviar solicitudes y cuenta cuántas veces ocurre entre los envíos elegibles. Compara periodos con los mismos criterios y mide también el tiempo de espera.",
        "keyPoints": [
          "Detenerse da tiempo para comparar datos.",
          "La base incluye cada envío que requería pausa."
        ]
      },
      "interaction:rtg-2026:m36:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: ¿Qué barrera da tiempo para revisar la fecha antes del envío?",
        "help": "Piensa en el momento previo al clic.",
        "feedback": {
          "correct": "Detenerse da tiempo para comparar datos.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué barrera da tiempo para revisar la fecha antes del envío?",
        "options": {
          "option:rtg-2026:m36:aula-05:i1:a": {
            "label": "La pausa",
            "explanation": "Detenerse da tiempo para comparar datos."
          },
          "option:rtg-2026:m36:aula-05:i1:b": {
            "label": "El denominador",
            "explanation": "Todos los envíos previstos forman la base."
          },
          "option:rtg-2026:m36:aula-05:i1:c": {
            "label": "El numerador",
            "explanation": "Aquí cuentan las verificaciones efectuadas."
          },
          "option:rtg-2026:m36:aula-05:i1:d": {
            "label": "El tiempo de espera",
            "explanation": "La fila puede crecer durante la prueba."
          }
        }
      },
      "interaction:rtg-2026:m36:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: ¿Qué función cumple cada parte de la prueba de pausa?",
        "help": "Busca la base de la fracción.",
        "feedback": {
          "correct": "La espera mide un efecto paralelo.",
          "incorrect": "Contar pausas exige separar oportunidades y acciones."
        },
        "prompt": "¿Qué función cumple cada parte de la prueba de pausa?",
        "pairs": {
          "pair:rtg-2026:m36:aula-05:i2:1": {
            "left": "El denominador",
            "right": "incluye los elegibles"
          },
          "pair:rtg-2026:m36:aula-05:i2:2": {
            "left": "El tiempo de espera",
            "right": "revela posibles demoras"
          },
          "pair:rtg-2026:m36:aula-05:i2:3": {
            "left": "La pausa",
            "right": "permite verificar"
          },
          "pair:rtg-2026:m36:aula-05:i2:4": {
            "left": "El numerador",
            "right": "cuenta pausas realizadas"
          }
        }
      },
      "interaction:rtg-2026:m36:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: ¿Qué cifras permiten calcular la adhesión a la pausa?",
        "help": "Forma una fracción de envíos.",
        "feedback": {
          "correct": "La fracción compara pausas reales y posibles.",
          "incorrect": "Minutos y carteles no cuentan oportunidades."
        },
        "prompt": "¿Qué cifras permiten calcular la adhesión a la pausa?",
        "options": {
          "option:rtg-2026:m36:aula-05:i3:a": {
            "label": "Envíos elegibles",
            "explanation": "Cada envío elegible ofrece una ocasión."
          },
          "option:rtg-2026:m36:aula-05:i3:b": {
            "label": "Minutos en fila",
            "explanation": "El tiempo indica posible demora."
          },
          "option:rtg-2026:m36:aula-05:i3:c": {
            "label": "Envíos con pausa",
            "explanation": "Ese grupo cumplió el paso."
          },
          "option:rtg-2026:m36:aula-05:i3:d": {
            "label": "Carteles en recepción",
            "explanation": "Un cartel guía muchos envíos."
          }
        }
      },
      "interaction:rtg-2026:m36:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda contó más pausas en el turno largo. ¿Cómo comparas?",
        "help": "El volumen también creció.",
        "feedback": {
          "correct": "Las proporciones consideran el volumen.",
          "incorrect": "Más envíos pueden explicar totales mayores."
        },
        "prompt": "Duda contó más pausas en el turno largo. ¿Cómo comparas?",
        "turns": {
          "turn:rtg-2026:m36:aula-05:i4:1": {
            "line": "Se duplicó la cifra. ¿Mejoramos?",
            "options": {
              "option:rtg-2026:m36:aula-05:i4:1a": {
                "label": "Celebra el aumento.",
                "reply": "Anunciaré el total."
              },
              "option:rtg-2026:m36:aula-05:i4:1b": {
                "label": "Mira la base.",
                "reply": "Se triplicaron los pedidos."
              }
            }
          },
          "turn:rtg-2026:m36:aula-05:i4:2": {
            "line": "¿Y la fila?",
            "options": {
              "option:rtg-2026:m36:aula-05:i4:2a": {
                "label": "Mide la espera.",
                "reply": "Tengo las horas."
              },
              "option:rtg-2026:m36:aula-05:i4:2b": {
                "label": "Ignórala en la prueba.",
                "reply": "Hay gente esperando."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m36:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: ¿Cómo organizas otra prueba desde la selección de envíos?",
        "help": "Define el grupo antes de medir.",
        "feedback": {
          "correct": "La medición inicial precede al cambio.",
          "incorrect": "Introducir la pausa altera la situación inicial."
        },
        "prompt": "¿Cómo organizas otra prueba desde la selección de envíos?",
        "items": {
          "item:rtg-2026:m36:aula-05:i5:2": "Medir la práctica actual",
          "item:rtg-2026:m36:aula-05:i5:3": "Introducir la pausa",
          "item:rtg-2026:m36:aula-05:i5:4": "Comparar con la medición inicial",
          "item:rtg-2026:m36:aula-05:i5:1": "Definir elegibilidad"
        }
      },
      "step:rtg-2026:m36:aula-05:fecho": {
        "kind": "presentation",
        "title": "Reunión de mejora",
        "body": "Anota cuántos envíos requerían la pausa antes de calcular en cuántos ocurrió."
      }
    },
    "activity:rtg-2026:m36:aula-06": {
      "step:rtg-2026:m36:aula-06:abertura": {
        "kind": "presentation",
        "title": "¿Más informes, más riesgo?",
        "body": "Hoy aprenderás a interpretar cambios en el número de notificaciones.",
        "dialogue": {
          "setting": "Panel mensual",
          "lines": [
            {
              "text": "Se duplicaron los informes."
            },
            {
              "text": "¿Cuándo se hizo más fácil notificar?"
            }
          ]
        }
      },
      "step:rtg-2026:m36:aula-06:conceito": {
        "kind": "presentation",
        "title": "¿Más informes, más riesgo?",
        "body": "Los registros dependen de los eventos y de la disposición y facilidad para informar. Antes de comparar meses, investiga el volumen de trabajo y los cambios en el canal de notificación.",
        "keyPoints": [
          "Menos campos reducen el esfuerzo.",
          "El volumen de visitas cambia las oportunidades de eventos."
        ]
      },
      "interaction:rtg-2026:m36:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: ¿Qué cambio de canal explica más informes sin más eventos?",
        "help": "Busca una reducción de esfuerzo.",
        "feedback": {
          "correct": "Menos campos reducen el esfuerzo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué cambio de canal explica más informes sin más eventos?",
        "options": {
          "option:rtg-2026:m36:aula-06:i1:a": {
            "label": "La revisión independiente",
            "explanation": "Una auditoría mira más allá del canal."
          },
          "option:rtg-2026:m36:aula-06:i1:b": {
            "label": "El formulario breve",
            "explanation": "Menos campos reducen el esfuerzo."
          },
          "option:rtg-2026:m36:aula-06:i1:c": {
            "label": "El volumen de la sala",
            "explanation": "Más visitas crean más oportunidades."
          },
          "option:rtg-2026:m36:aula-06:i1:d": {
            "label": "El recuento de informes",
            "explanation": "Solo se cuentan casos comunicados."
          }
        }
      },
      "interaction:rtg-2026:m36:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: ¿Qué titular puede usar Duda tras cambiar el formulario?",
        "help": "Limita el título al dato medido.",
        "feedback": {
          "correct": "El titular respeta los límites del panel.",
          "incorrect": "El panel omite eventos sin informar."
        },
        "prompt": "¿Qué titular puede usar Duda tras cambiar el formulario?",
        "turns": {
          "turn:rtg-2026:m36:aula-06:i2:1": {
            "line": "¿Digo que subió el riesgo?",
            "options": {
              "option:rtg-2026:m36:aula-06:i2:1a": {
                "label": "Subieron los informes.",
                "reply": "Es el eje del gráfico."
              },
              "option:rtg-2026:m36:aula-06:i2:1b": {
                "label": "Aumentó el riesgo de la sala.",
                "reply": "No medí el riesgo."
              }
            }
          },
          "turn:rtg-2026:m36:aula-06:i2:2": {
            "line": "¿Cito el cambio?",
            "options": {
              "option:rtg-2026:m36:aula-06:i2:2a": {
                "label": "Oculta la modificación.",
                "reply": "Los meses parecen iguales."
              },
              "option:rtg-2026:m36:aula-06:i2:2b": {
                "label": "Marca la fecha.",
                "reply": "Trazaré una línea."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m36:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: ¿Qué explica cada elemento del panel mensual?",
        "help": "Separa esfuerzo y carga de trabajo.",
        "feedback": {
          "correct": "Una revisión externa amplía la lectura.",
          "incorrect": "El volumen cuenta visitas incluso sin informe."
        },
        "prompt": "¿Qué explica cada elemento del panel mensual?",
        "pairs": {
          "pair:rtg-2026:m36:aula-06:i3:1": {
            "left": "La revisión independiente",
            "right": "aporta otra evidencia"
          },
          "pair:rtg-2026:m36:aula-06:i3:2": {
            "left": "El recuento de informes",
            "right": "mide registros"
          },
          "pair:rtg-2026:m36:aula-06:i3:3": {
            "left": "El volumen de la sala",
            "right": "cambia la exposición"
          },
          "pair:rtg-2026:m36:aula-06:i3:4": {
            "left": "El formulario breve",
            "right": "facilita el envío"
          }
        }
      },
      "interaction:rtg-2026:m36:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ronda rápida: ¿Qué conclusiones del boletín resisten la revisión?",
        "help": "Cuestiona qué omite el canal.",
        "feedback": {
          "correct": "Separaste comunicación y ocurrencia.",
          "incorrect": "El silencio puede ocultar problemas de acceso."
        },
        "prompt": "¿Qué conclusiones del boletín resisten la revisión?",
        "statements": {
          "statement:rtg-2026:m36:aula-06:i4:1": {
            "text": "Conviene fechar cambios.",
            "explanation": "La fecha separa condiciones de registro."
          },
          "statement:rtg-2026:m36:aula-06:i4:2": {
            "text": "La suma mide el riesgo real.",
            "explanation": "Faltan eventos omitidos y exposición."
          },
          "statement:rtg-2026:m36:aula-06:i4:3": {
            "text": "El personal puede informar más.",
            "explanation": "La capacitación fomenta registros."
          },
          "statement:rtg-2026:m36:aula-06:i4:4": {
            "text": "El acceso influye en los informes.",
            "explanation": "Perder una clave impide enviar."
          },
          "statement:rtg-2026:m36:aula-06:i4:5": {
            "text": "Cada evento genera ficha.",
            "explanation": "Un episodio puede pasar inadvertido."
          },
          "statement:rtg-2026:m36:aula-06:i4:6": {
            "text": "Cero fichas garantiza seguridad.",
            "explanation": "Hay eventos sin notificación."
          }
        }
      },
      "interaction:rtg-2026:m36:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: ¿Cómo preparas la reunión que compara meses antes y después del nuevo canal?",
        "help": "Ubica el cambio antes de dividir los datos.",
        "feedback": {
          "correct": "La agrupación respeta el cambio de canal.",
          "incorrect": "Concluir antes ignora diferencias de volumen."
        },
        "prompt": "¿Cómo preparas la reunión que compara meses antes y después del nuevo canal?",
        "items": {
          "item:rtg-2026:m36:aula-06:i5:2": "Separar meses por fecha",
          "item:rtg-2026:m36:aula-06:i5:1": "Fechar el cambio",
          "item:rtg-2026:m36:aula-06:i5:4": "Redactar una conclusión con límites",
          "item:rtg-2026:m36:aula-06:i5:3": "Verificar el volumen de cada grupo"
        }
      },
      "step:rtg-2026:m36:aula-06:fecho": {
        "kind": "presentation",
        "title": "Panel mensual",
        "body": "Al presentar el gráfico, ubica el cambio de formulario y explica qué omite el recuento."
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m36:aula-01:c1": {
      "prompt": "Con dos nombres similares, ¿qué acción abrió la ficha de otra persona?",
      "options": {
        "option:rtg-2026:m36:aula-01:c1:a": "La disposición de la lista",
        "option:rtg-2026:m36:aula-01:c1:b": "El informe",
        "option:rtg-2026:m36:aula-01:c1:c": "La comprobación",
        "option:rtg-2026:m36:aula-01:c1:d": "La selección de ficha"
      },
      "feedback": {
        "correct": "Elegir la fila vecina abre la ficha de otra persona.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m36:aula-01:c2": {
      "prompt": "¿Qué detalle visual favoreció elegir la fila contigua?",
      "options": {
        "option:rtg-2026:m36:aula-01:c2:a": "Difieren dos fechas de nacimiento.",
        "option:rtg-2026:m36:aula-01:c2:b": "El cursor abre la línea inferior.",
        "option:rtg-2026:m36:aula-01:c2:c": "Dos nombres casi iguales quedan juntos.",
        "option:rtg-2026:m36:aula-01:c2:d": "Lia anota la pausa y su motivo."
      },
      "feedback": {
        "correct": "La disposición de la lista acerca nombres parecidos.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m36:aula-02:c1": {
      "prompt": "¿Cómo clasificas la idea de que hubo cansancio?",
      "options": {
        "option:rtg-2026:m36:aula-02:c1:a": "La sospecha",
        "option:rtg-2026:m36:aula-02:c1:b": "El registro de acceso",
        "option:rtg-2026:m36:aula-02:c1:c": "La laguna",
        "option:rtg-2026:m36:aula-02:c1:d": "La captura"
      },
      "feedback": {
        "correct": "La fatiga es una explicación que aún requiere pruebas.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m36:aula-02:c2": {
      "prompt": "¿Qué nota indica cuándo se inició la sesión?",
      "options": {
        "option:rtg-2026:m36:aula-02:c2:a": "Falta la frase anterior al aviso.",
        "option:rtg-2026:m36:aula-02:c2:b": "La pantalla muestra una alerta amarilla.",
        "option:rtg-2026:m36:aula-02:c2:c": "Quizá el ruido distrajo al equipo.",
        "option:rtg-2026:m36:aula-02:c2:d": "La sesión comenzó a las ocho."
      },
      "feedback": {
        "correct": "El registro de acceso documenta la entrada.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m36:aula-03:c1": {
      "prompt": "¿Qué marca inicia el tramo perdido al congelarse la pantalla?",
      "options": {
        "option:rtg-2026:m36:aula-03:c1:a": "El reloj común",
        "option:rtg-2026:m36:aula-03:c1:b": "El último cuadro",
        "option:rtg-2026:m36:aula-03:c1:c": "La reanudación del video",
        "option:rtg-2026:m36:aula-03:c1:d": "La señal sonora"
      },
      "feedback": {
        "correct": "La última imagen válida marca el inicio de la pérdida.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m36:aula-03:c2": {
      "prompt": "¿Qué nota cierra la laguna visual?",
      "options": {
        "option:rtg-2026:m36:aula-03:c2:a": "La cámara muestra de nuevo la mesa.",
        "option:rtg-2026:m36:aula-03:c2:b": "El audio registra un pitido.",
        "option:rtg-2026:m36:aula-03:c2:c": "Las cámaras usan la hora del panel.",
        "option:rtg-2026:m36:aula-03:c2:d": "El video se congela a las nueve."
      },
      "feedback": {
        "correct": "La reanudación del video cierra el intervalo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m36:aula-04:c1": {
      "prompt": "¿Qué factor añade carga al atender y vigilar a la vez?",
      "options": {
        "option:rtg-2026:m36:aula-04:c1:a": "El acuerdo del equipo",
        "option:rtg-2026:m36:aula-04:c1:b": "El entorno",
        "option:rtg-2026:m36:aula-04:c1:c": "La tarea",
        "option:rtg-2026:m36:aula-04:c1:d": "La interfaz"
      },
      "feedback": {
        "correct": "Atender y vigilar a la vez divide la atención.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m36:aula-04:c2": {
      "prompt": "¿Qué hallazgo apunta al diseño de los mandos?",
      "options": {
        "option:rtg-2026:m36:aula-04:c2:a": "Hay que atender y vigilar la puerta.",
        "option:rtg-2026:m36:aula-04:c2:b": "Hay dos teclas iguales juntas.",
        "option:rtg-2026:m36:aula-04:c2:c": "Caio vigila la puerta y Lia atiende.",
        "option:rtg-2026:m36:aula-04:c2:d": "Un estante oculta la entrada."
      },
      "feedback": {
        "correct": "La interfaz agrupa controles.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m36:aula-05:c1": {
      "prompt": "¿Qué parte de la fracción incluye envíos sin pausa?",
      "options": {
        "option:rtg-2026:m36:aula-05:c1:a": "El numerador",
        "option:rtg-2026:m36:aula-05:c1:b": "El tiempo de espera",
        "option:rtg-2026:m36:aula-05:c1:c": "La pausa",
        "option:rtg-2026:m36:aula-05:c1:d": "El denominador"
      },
      "feedback": {
        "correct": "La base incluye cada envío que requería pausa.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m36:aula-05:c2": {
      "prompt": "¿Qué nota aporta el recuento de verificaciones realizadas?",
      "options": {
        "option:rtg-2026:m36:aula-05:c2:a": "Lia coteja la fecha antes del envío.",
        "option:rtg-2026:m36:aula-05:c2:b": "Hubo cien oportunidades de pausar.",
        "option:rtg-2026:m36:aula-05:c2:c": "Ochenta envíos tuvieron pausa.",
        "option:rtg-2026:m36:aula-05:c2:d": "La espera pasó de dos a tres minutos."
      },
      "feedback": {
        "correct": "El numerador cuenta pausas realizadas.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m36:aula-06:c1": {
      "prompt": "¿Qué factor varía al aumentar las visitas?",
      "options": {
        "option:rtg-2026:m36:aula-06:c1:a": "El volumen de la sala",
        "option:rtg-2026:m36:aula-06:c1:b": "El recuento de informes",
        "option:rtg-2026:m36:aula-06:c1:c": "La revisión independiente",
        "option:rtg-2026:m36:aula-06:c1:d": "El formulario breve"
      },
      "feedback": {
        "correct": "El volumen de visitas cambia las oportunidades de eventos.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m36:aula-06:c2": {
      "prompt": "¿Qué nota describe solo notificaciones recibidas?",
      "options": {
        "option:rtg-2026:m36:aula-06:c2:a": "Lia revisó una muestra de expedientes.",
        "option:rtg-2026:m36:aula-06:c2:b": "El registro cabe en una pantalla.",
        "option:rtg-2026:m36:aula-06:c2:c": "Llegó el doble de personas.",
        "option:rtg-2026:m36:aula-06:c2:d": "Llegaron doce fichas al servicio."
      },
      "feedback": {
        "correct": "El recuento de informes mide registros.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m36:aula-01": {
      "hook": "En recepción puede avanzar una ficha que pertenece a otra persona.",
      "guided": {
        "prompt": "Tras la pausa, ¿qué deja una pista para la reunión?",
        "options": {
          "option:rtg-2026:m36:aula-01:rg:a": "Difieren dos fechas de nacimiento.",
          "option:rtg-2026:m36:aula-01:rg:b": "El cursor abre la línea inferior.",
          "option:rtg-2026:m36:aula-01:rg:c": "Dos nombres casi iguales quedan juntos.",
          "option:rtg-2026:m36:aula-01:rg:d": "Lia anota la pausa y su motivo."
        },
        "feedback": {
          "correct": "El informe conserva la secuencia.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En la toma de muestras, ¿qué papel cumple cotejar etiqueta y solicitud?",
        "options": {
          "option:rtg-2026:m36:aula-01:rt:a": "introduce el intercambio",
          "option:rtg-2026:m36:aula-01:rt:b": "acerca nombres parecidos",
          "option:rtg-2026:m36:aula-01:rt:c": "conserva la secuencia",
          "option:rtg-2026:m36:aula-01:rt:d": "detecta la discrepancia"
        },
        "feedback": {
          "correct": "Difieren dos fechas de nacimiento.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m36:aula-02": {
      "hook": "La grabación muestra dos avisos, pero la causa de la demora sigue abierta.",
      "guided": {
        "prompt": "Con el micrófono apagado, ¿qué quedó sin registrar?",
        "options": {
          "option:rtg-2026:m36:aula-02:rg:a": "Falta la frase anterior al aviso.",
          "option:rtg-2026:m36:aula-02:rg:b": "La pantalla muestra una alerta amarilla.",
          "option:rtg-2026:m36:aula-02:rg:c": "Quizá el ruido distrajo al equipo.",
          "option:rtg-2026:m36:aula-02:rg:d": "La sesión comenzó a las ocho."
        },
        "feedback": {
          "correct": "La laguna limita el análisis.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En el panel bloqueado, ¿qué conserva la captura?",
        "options": {
          "option:rtg-2026:m36:aula-02:rt:a": "muestra el aviso",
          "option:rtg-2026:m36:aula-02:rt:b": "sugiere una causa",
          "option:rtg-2026:m36:aula-02:rt:c": "documenta la entrada",
          "option:rtg-2026:m36:aula-02:rt:d": "limita el análisis"
        },
        "feedback": {
          "correct": "La pantalla muestra una alerta amarilla.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m36:aula-03": {
      "hook": "Antes de combinar dos fuentes, comprueba que compartan una referencia temporal.",
      "guided": {
        "prompt": "¿Qué sitúa el aviso durante la falla de la cámara?",
        "options": {
          "option:rtg-2026:m36:aula-03:rg:a": "La cámara muestra de nuevo la mesa.",
          "option:rtg-2026:m36:aula-03:rg:b": "El audio registra un pitido.",
          "option:rtg-2026:m36:aula-03:rg:c": "Las cámaras usan la hora del panel.",
          "option:rtg-2026:m36:aula-03:rg:d": "El video se congela a las nueve."
        },
        "feedback": {
          "correct": "La señal sonora marca un evento.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Al revisar dos videos, ¿qué función tiene el reloj común?",
        "options": {
          "option:rtg-2026:m36:aula-03:rt:a": "marca un evento",
          "option:rtg-2026:m36:aula-03:rt:b": "alinea las fuentes",
          "option:rtg-2026:m36:aula-03:rt:c": "abre la laguna",
          "option:rtg-2026:m36:aula-03:rt:d": "cierra el intervalo"
        },
        "feedback": {
          "correct": "Las cámaras usan la hora del panel.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m36:aula-04": {
      "hook": "Una entrada fuera del campo visual dificulta la comprobación incluso para personal con experiencia.",
      "guided": {
        "prompt": "¿Qué cambio aclara quién vigila la entrada?",
        "options": {
          "option:rtg-2026:m36:aula-04:rg:a": "Hay que atender y vigilar la puerta.",
          "option:rtg-2026:m36:aula-04:rg:b": "Hay dos teclas iguales juntas.",
          "option:rtg-2026:m36:aula-04:rg:c": "Caio vigila la puerta y Lia atiende.",
          "option:rtg-2026:m36:aula-04:rg:d": "Un estante oculta la entrada."
        },
        "feedback": {
          "correct": "El acuerdo del equipo reparte funciones.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Si una división tapa la ventana, ¿cómo influye el entorno?",
        "options": {
          "option:rtg-2026:m36:aula-04:rt:a": "agrupa controles",
          "option:rtg-2026:m36:aula-04:rt:b": "reparte funciones",
          "option:rtg-2026:m36:aula-04:rt:c": "limita la visibilidad",
          "option:rtg-2026:m36:aula-04:rt:d": "divide la atención"
        },
        "feedback": {
          "correct": "Un estante oculta la entrada.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m36:aula-05": {
      "hook": "Un equipo prueba una pausa antes de enviar solicitudes y cuenta cuántas veces ocurre entre los envíos elegibles.",
      "guided": {
        "prompt": "¿Qué observación sugiere un costo para la fila?",
        "options": {
          "option:rtg-2026:m36:aula-05:rg:a": "Lia coteja la fecha antes del envío.",
          "option:rtg-2026:m36:aula-05:rg:b": "Hubo cien oportunidades de pausar.",
          "option:rtg-2026:m36:aula-05:rg:c": "Ochenta envíos tuvieron pausa.",
          "option:rtg-2026:m36:aula-05:rg:d": "La espera pasó de dos a tres minutos."
        },
        "feedback": {
          "correct": "El tiempo de espera revela posibles demoras.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En la prueba de recepción, ¿qué permite la pausa?",
        "options": {
          "option:rtg-2026:m36:aula-05:rt:a": "incluye los elegibles",
          "option:rtg-2026:m36:aula-05:rt:b": "cuenta pausas realizadas",
          "option:rtg-2026:m36:aula-05:rt:c": "revela posibles demoras",
          "option:rtg-2026:m36:aula-05:rt:d": "permite verificar"
        },
        "feedback": {
          "correct": "Lia coteja la fecha antes del envío.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m36:aula-06": {
      "hook": "Los registros dependen de los eventos y de la disposición y facilidad para informar.",
      "guided": {
        "prompt": "¿Qué permite contrastar los informes con otra fuente?",
        "options": {
          "option:rtg-2026:m36:aula-06:rg:a": "Lia revisó una muestra de expedientes.",
          "option:rtg-2026:m36:aula-06:rg:b": "El registro cabe en una pantalla.",
          "option:rtg-2026:m36:aula-06:rg:c": "Llegó el doble de personas.",
          "option:rtg-2026:m36:aula-06:rg:d": "Llegaron doce fichas al servicio."
        },
        "feedback": {
          "correct": "La revisión independiente aporta otra evidencia.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Al simplificar el panel, ¿qué efecto tiene el formulario breve?",
        "options": {
          "option:rtg-2026:m36:aula-06:rt:a": "facilita el envío",
          "option:rtg-2026:m36:aula-06:rt:b": "cambia la exposición",
          "option:rtg-2026:m36:aula-06:rt:c": "mide registros",
          "option:rtg-2026:m36:aula-06:rt:d": "aporta otra evidencia"
        },
        "feedback": {
          "correct": "El registro cabe en una pantalla.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
