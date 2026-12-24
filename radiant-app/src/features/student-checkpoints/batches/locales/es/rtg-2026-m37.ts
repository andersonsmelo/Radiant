// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M37_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m37",
  "unitId": "unit:rtg-2026:m37",
  "contentVersion": "rtg-2026-m37-v1",
  "locale": "es",
  "materialSha256": "ee9ad90a85074f686a464a67bc1d74d3492bf79802b56d5248beea68438be923",
  "presentation": {
    "title": "Una copia para docencia",
    "description": "Inspecciona una exportación simulada antes de enviarla a revisión.",
    "unitTitle": "Una copia para docencia",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Una copia para docencia."
    }
  },
  "activities": {
    "activity:rtg-2026:m37:aula-01": {
      "step:rtg-2026:m37:aula-01:abertura": {
        "kind": "presentation",
        "title": "Original y derivado",
        "body": "Hoy aprenderás a elegir dónde aplicar la desidentificación.",
        "dialogue": {
          "setting": "Estación docente",
          "lines": [
            {
              "text": "Abrí dos archivos idénticos."
            },
            {
              "text": "Revisa la ruta antes de editar."
            }
          ]
        }
      },
      "step:rtg-2026:m37:aula-01:conceito": {
        "kind": "presentation",
        "title": "Original y derivado",
        "body": "El archivo clínico conserva el original. Prepara una copia autorizada para docencia en un espacio controlado. Incluso después del tratamiento, mantén la copia bajo control hasta la revisión.",
        "keyPoints": [
          "Editar el derivado protege la fuente.",
          "El original conserva los datos usados en la atención."
        ]
      },
      "interaction:rtg-2026:m37:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la práctica autorizada, ¿qué archivo se modifica para docencia?",
        "help": "Busca el duplicado aislado.",
        "feedback": {
          "correct": "Editar el derivado protege la fuente.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la práctica autorizada, ¿qué archivo se modifica para docencia?",
        "options": {
          "option:rtg-2026:m37:aula-01:i1:a": {
            "label": "La copia de trabajo",
            "explanation": "Editar el derivado protege la fuente."
          },
          "option:rtg-2026:m37:aula-01:i1:b": {
            "label": "El original clínico",
            "explanation": "La fuente sigue disponible para la atención."
          },
          "option:rtg-2026:m37:aula-01:i1:c": {
            "label": "La carpeta restringida",
            "explanation": "Los permisos regulan quién entra."
          },
          "option:rtg-2026:m37:aula-01:i1:d": {
            "label": "La revisión final",
            "explanation": "La revisión busca riesgos residuales."
          }
        }
      },
      "interaction:rtg-2026:m37:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: ¿Qué destino anotas en la tarea de limpieza?",
        "help": "Protege el historial clínico.",
        "feedback": {
          "correct": "El duplicado queda separado del archivo.",
          "incorrect": "Editar la fuente alteraría la consulta clínica."
        },
        "prompt": "¿Qué destino anotas en la tarea de limpieza?",
        "segments": [
          "La limpieza se hará en la ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m37:aula-01:i2:3": "carpeta pública",
          "token:rtg-2026:m37:aula-01:i2:2": "fuente asistencial",
          "token:rtg-2026:m37:aula-01:i2:1": "copia aislada"
        }
      },
      "interaction:rtg-2026:m37:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: ¿Cómo preparas un paquete autorizado desde el archivo clínico?",
        "help": "Revisa el origen antes de duplicar.",
        "feedback": {
          "correct": "La comprobación final usa la versión tratada.",
          "incorrect": "Sin duplicado, editar amenaza el original."
        },
        "prompt": "¿Cómo preparas un paquete autorizado desde el archivo clínico?",
        "items": {
          "item:rtg-2026:m37:aula-01:i3:2": "Crear copia restringida",
          "item:rtg-2026:m37:aula-01:i3:1": "Identificar fuente",
          "item:rtg-2026:m37:aula-01:i3:3": "Tratar la copia",
          "item:rtg-2026:m37:aula-01:i3:4": "Revisar la salida tratada"
        }
      },
      "interaction:rtg-2026:m37:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda halló nombres iguales. ¿Cómo evita editar la fuente?",
        "help": "Usa la ruta como pista.",
        "feedback": {
          "correct": "La ruta distingue archivos con nombres iguales.",
          "incorrect": "El nombre puede conservarse al copiar."
        },
        "prompt": "Duda halló nombres iguales. ¿Cómo evita editar la fuente?",
        "turns": {
          "turn:rtg-2026:m37:aula-01:i4:1": {
            "line": "¿Elijo por nombre?",
            "options": {
              "option:rtg-2026:m37:aula-01:i4:1a": {
                "label": "Usa el primero de la lista.",
                "reply": "Es clínico."
              },
              "option:rtg-2026:m37:aula-01:i4:1b": {
                "label": "Mira la ruta.",
                "reply": "Veo dos carpetas."
              }
            }
          },
          "turn:rtg-2026:m37:aula-01:i4:2": {
            "line": "¿Ya puedo proyectar?",
            "options": {
              "option:rtg-2026:m37:aula-01:i4:2a": {
                "label": "Espera la revisión.",
                "reply": "Apago el proyector."
              },
              "option:rtg-2026:m37:aula-01:i4:2b": {
                "label": "Muestra la primera pantalla.",
                "reply": "Hay datos en la esquina."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m37:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: ¿Qué función cumple cada recurso de la estación docente?",
        "help": "Distingue archivo y ubicación.",
        "feedback": {
          "correct": "La carpeta restringe el acceso al material.",
          "incorrect": "La revisión examina el contenido aun en áreas restringidas."
        },
        "prompt": "¿Qué función cumple cada recurso de la estación docente?",
        "pairs": {
          "pair:rtg-2026:m37:aula-01:i5:1": {
            "left": "La revisión final",
            "right": "evalúa el resultado"
          },
          "pair:rtg-2026:m37:aula-01:i5:2": {
            "left": "La carpeta restringida",
            "right": "limita el acceso"
          },
          "pair:rtg-2026:m37:aula-01:i5:3": {
            "left": "El original clínico",
            "right": "conserva el historial"
          },
          "pair:rtg-2026:m37:aula-01:i5:4": {
            "left": "La copia de trabajo",
            "right": "recibe el tratamiento"
          }
        }
      },
      "step:rtg-2026:m37:aula-01:fecho": {
        "kind": "presentation",
        "title": "Estación docente",
        "body": "Al salir de la estación, confirma que el paquete docente sigue separado de la fuente clínica."
      }
    },
    "activity:rtg-2026:m37:aula-02": {
      "step:rtg-2026:m37:aula-02:abertura": {
        "kind": "presentation",
        "title": "Atributos visibles y privados",
        "body": "Hoy aprenderás a reconocer campos que requieren tratamiento o revisión.",
        "dialogue": {
          "setting": "Lista de atributos",
          "lines": [
            {
              "text": "El visor solo muestra el nombre."
            },
            {
              "text": "Abre también la lista de atributos."
            }
          ]
        }
      },
      "step:rtg-2026:m37:aula-02:conceito": {
        "kind": "presentation",
        "title": "Atributos visibles y privados",
        "body": "El visor presenta campos seleccionados. Un atributo privado puede contener texto aunque quede fuera de pantalla. Considera conservar un campo privado solo si la opción lo permite y conoces la seguridad de su contenido.",
        "keyPoints": [
          "Un nombre expone la identidad en la lista.",
          "Un campo particular exige saber qué guarda allí su creador."
        ]
      },
      "interaction:rtg-2026:m37:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lista exportada, ¿qué campo revela directamente cómo se llama la persona?",
        "help": "Busca la identificación nominal.",
        "feedback": {
          "correct": "Un nombre expone la identidad en la lista.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lista exportada, ¿qué campo revela directamente cómo se llama la persona?",
        "options": {
          "option:rtg-2026:m37:aula-02:i1:a": {
            "label": "El comentario libre",
            "explanation": "La prosa admite detalles inesperados."
          },
          "option:rtg-2026:m37:aula-02:i1:b": {
            "label": "El nombre",
            "explanation": "Un nombre expone la identidad en la lista."
          },
          "option:rtg-2026:m37:aula-02:i1:c": {
            "label": "El campo privado",
            "explanation": "El origen privado no garantiza seguridad."
          },
          "option:rtg-2026:m37:aula-02:i1:d": {
            "label": "El número de historia",
            "explanation": "Un código permite localizar a la persona."
          }
        }
      },
      "interaction:rtg-2026:m37:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: ¿Cómo orientas a Duda ante un atributo sin descripción?",
        "help": "El origen dice poco sobre el valor.",
        "feedback": {
          "correct": "Conservarlo depende del perfil y del contenido.",
          "incorrect": "Un valor desconocido impide afirmar seguridad."
        },
        "prompt": "¿Cómo orientas a Duda ante un atributo sin descripción?",
        "turns": {
          "turn:rtg-2026:m37:aula-02:i2:1": {
            "line": "¿Privado significa seguro?",
            "options": {
              "option:rtg-2026:m37:aula-02:i2:1a": {
                "label": "Lee el valor.",
                "reply": "Hallé una frase."
              },
              "option:rtg-2026:m37:aula-02:i2:1b": {
                "label": "Consérvalo sin revisar.",
                "reply": "El valor quedó oculto."
              }
            }
          },
          "turn:rtg-2026:m37:aula-02:i2:2": {
            "line": "Sin documentación, ¿lo guardo?",
            "options": {
              "option:rtg-2026:m37:aula-02:i2:2a": {
                "label": "Conserva por precaución.",
                "reply": "Quedó texto sin revisar."
              },
              "option:rtg-2026:m37:aula-02:i2:2b": {
                "label": "Pausa la decisión.",
                "reply": "Consultaré el perfil."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m37:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: ¿Qué campos ya identifican y cuáles dependen del texto encontrado?",
        "help": "El código abre la historia.",
        "feedback": {
          "correct": "Nombre y número apuntan a la persona.",
          "incorrect": "Un comentario puede incluir u omitir datos personales."
        },
        "prompt": "¿Qué campos ya identifican y cuáles dependen del texto encontrado?",
        "categories": {
          "group:rtg-2026:m37:aula-02:i3:a": "Vínculo conocido",
          "group:rtg-2026:m37:aula-02:i3:b": "Contenido por investigar"
        },
        "items": {
          "item:rtg-2026:m37:aula-02:i3:4": "El comentario libre",
          "item:rtg-2026:m37:aula-02:i3:1": "El nombre",
          "item:rtg-2026:m37:aula-02:i3:3": "El número de historia",
          "item:rtg-2026:m37:aula-02:i3:2": "El campo privado"
        }
      },
      "interaction:rtg-2026:m37:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: ¿Qué destaca en cada fila abierta por Duda?",
        "help": "Separa nombre y clave de búsqueda.",
        "feedback": {
          "correct": "Cada campo aporta una pista diferente.",
          "incorrect": "El atributo privado puede faltar en el visor."
        },
        "prompt": "¿Qué destaca en cada fila abierta por Duda?",
        "pairs": {
          "pair:rtg-2026:m37:aula-02:i4:1": {
            "left": "El número de historia",
            "right": "enlaza con la ficha"
          },
          "pair:rtg-2026:m37:aula-02:i4:2": {
            "left": "El campo privado",
            "right": "exige evaluar el contenido"
          },
          "pair:rtg-2026:m37:aula-02:i4:3": {
            "left": "El nombre",
            "right": "identifica directamente"
          },
          "pair:rtg-2026:m37:aula-02:i4:4": {
            "left": "El comentario libre",
            "right": "puede contener pistas"
          }
        }
      },
      "interaction:rtg-2026:m37:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ronda rápida: ¿Qué afirmaciones sobre la lista exportada conservarías en el informe?",
        "help": "Piensa en campos omitidos por el visor.",
        "feedback": {
          "correct": "Revisaste los límites de la visualización.",
          "incorrect": "Un filtro visual puede ocultar valores guardados."
        },
        "prompt": "¿Qué afirmaciones sobre la lista exportada conservarías en el informe?",
        "statements": {
          "statement:rtg-2026:m37:aula-02:i5:1": {
            "text": "Ocultar borra el valor.",
            "explanation": "El archivo puede conservar el contenido."
          },
          "statement:rtg-2026:m37:aula-02:i5:2": {
            "text": "El perfil guía la limpieza.",
            "explanation": "Cada campo tiene acciones propias."
          },
          "statement:rtg-2026:m37:aula-02:i5:3": {
            "text": "Privado significa anónimo.",
            "explanation": "Un campo privado admite nombres."
          },
          "statement:rtg-2026:m37:aula-02:i5:4": {
            "text": "Todo código es inocuo.",
            "explanation": "Hay códigos que permiten buscar personas."
          },
          "statement:rtg-2026:m37:aula-02:i5:5": {
            "text": "El visor selecciona campos.",
            "explanation": "Puede mostrar solo parte de la lista."
          },
          "statement:rtg-2026:m37:aula-02:i5:6": {
            "text": "Conviene leer las notas.",
            "explanation": "El texto libre admite identificadores."
          }
        }
      },
      "step:rtg-2026:m37:aula-02:fecho": {
        "kind": "presentation",
        "title": "Lista de atributos",
        "body": "Si falta documentación de un campo privado, plantea la duda antes de decidir conservarlo."
      }
    },
    "activity:rtg-2026:m37:aula-03": {
      "step:rtg-2026:m37:aula-03:abertura": {
        "kind": "presentation",
        "title": "Texto grabado en píxeles",
        "body": "Hoy aprenderás a distinguir una inscripción en la matriz de un atributo.",
        "dialogue": {
          "setting": "Mesa digital",
          "lines": [
            {
              "text": "Quité el nombre del encabezado."
            },
            {
              "text": "Aún veo letras en la matriz."
            }
          ]
        }
      },
      "step:rtg-2026:m37:aula-03:conceito": {
        "kind": "presentation",
        "title": "Texto grabado en píxeles",
        "body": "El texto puede formar parte de los valores de los píxeles. Editar atributos deja intactos esos valores. Inspecciona la copia decodificada sin gráficos y comprueba el resultado en cada cuadro afectado.",
        "keyPoints": [
          "La marca integrada pertenece a los datos visuales.",
          "El atributo de nombre queda separado de la matriz."
        ]
      },
      "interaction:rtg-2026:m37:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: ¿Dónde investigas letras presentes en los valores decodificados?",
        "help": "Ubica las celdas que forman trazos.",
        "feedback": {
          "correct": "La marca integrada pertenece a los datos visuales.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Dónde investigas letras presentes en los valores decodificados?",
        "options": {
          "option:rtg-2026:m37:aula-03:i1:a": {
            "label": "La máscara visual",
            "explanation": "Cubrir la pantalla conserva los valores originales."
          },
          "option:rtg-2026:m37:aula-03:i1:b": {
            "label": "La inspección final",
            "explanation": "Reabrir la salida ayuda a detectar residuos."
          },
          "option:rtg-2026:m37:aula-03:i1:c": {
            "label": "La matriz",
            "explanation": "La marca integrada pertenece a los datos visuales."
          },
          "option:rtg-2026:m37:aula-03:i1:d": {
            "label": "El encabezado",
            "explanation": "El nombre puede ocupar un campo separado."
          }
        }
      },
      "interaction:rtg-2026:m37:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Animación explicativa: ¿Qué queda en la placa cuando sale la etiqueta?",
        "help": "Observa la esquina de la cuadrícula.",
        "feedback": {
          "correct": "La marca puede variar entre cuadros.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué queda en la placa cuando sale la etiqueta?",
        "question": "En otro archivo con varios cuadros, ¿dónde buscas inscripciones integradas?",
        "steps": {
          "frame:rtg-2026:m37:aula-03:i2:1": {
            "caption": "La misma marca ocupa dos lugares.",
            "description": "Una placa cuadriculada inclinada tiene un rombo de celdas ámbar arriba, a la izquierda. Sujeta al borde superior, una etiqueta azul lleva otro rombo ámbar."
          },
          "frame:rtg-2026:m37:aula-03:i2:2": {
            "caption": "La etiqueta se desprende.",
            "description": "El sujetador del borde superior está vacío, sin la etiqueta azul. El rombo de celdas ámbar sigue en la placa."
          },
          "frame:rtg-2026:m37:aula-03:i2:3": {
            "caption": "La segunda marca sigue en la cuadrícula.",
            "description": "La placa aparece de frente y de cerca, con el sujetador vacío. Trece celdas ámbar forman el rombo, en filas de 1, 3, 5, 3 y 1."
          }
        },
        "options": {
          "option:rtg-2026:m37:aula-03:i2:a": {
            "label": "En la lista de carpetas",
            "explanation": "El directorio indica ubicación."
          },
          "option:rtg-2026:m37:aula-03:i2:b": {
            "label": "En los píxeles de cada cuadro",
            "explanation": "La marca puede variar entre cuadros."
          },
          "option:rtg-2026:m37:aula-03:i2:c": {
            "label": "Solo en el título de la primera serie",
            "explanation": "El título describe toda la serie."
          },
          "option:rtg-2026:m37:aula-03:i2:d": {
            "label": "En la fecha de creación",
            "explanation": "La fecha sitúa el archivo en el tiempo."
          }
        }
      },
      "interaction:rtg-2026:m37:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: ¿Qué efecto tiene cada componente en la mesa digital?",
        "help": "Piensa qué sale con la etiqueta.",
        "feedback": {
          "correct": "Separaste almacenamiento y visualización.",
          "incorrect": "La franja queda encima de los valores guardados."
        },
        "prompt": "¿Qué efecto tiene cada componente en la mesa digital?",
        "pairs": {
          "pair:rtg-2026:m37:aula-03:i3:1": {
            "left": "La máscara visual",
            "right": "cubre la inscripción"
          },
          "pair:rtg-2026:m37:aula-03:i3:2": {
            "left": "La matriz",
            "right": "guarda los píxeles"
          },
          "pair:rtg-2026:m37:aula-03:i3:3": {
            "left": "La inspección final",
            "right": "comprueba el resultado"
          },
          "pair:rtg-2026:m37:aula-03:i3:4": {
            "left": "El encabezado",
            "right": "agrupa atributos"
          }
        }
      },
      "interaction:rtg-2026:m37:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda cubrió las letras en el visor. ¿Cómo prueba la copia?",
        "help": "Abre sin la cobertura.",
        "feedback": {
          "correct": "La revisión revela marcas bajo el filtro.",
          "incorrect": "La captura solo muestra el efecto de la franja."
        },
        "prompt": "Duda cubrió las letras en el visor. ¿Cómo prueba la copia?",
        "turns": {
          "turn:rtg-2026:m37:aula-03:i4:1": {
            "line": "¿Basta la captura?",
            "options": {
              "option:rtg-2026:m37:aula-03:i4:1a": {
                "label": "Guarda solo la captura.",
                "reply": "El archivo quedó cerrado."
              },
              "option:rtg-2026:m37:aula-03:i4:1b": {
                "label": "Mira la matriz.",
                "reply": "Volvieron las letras."
              }
            }
          },
          "turn:rtg-2026:m37:aula-03:i4:2": {
            "line": "¿Envío el paquete?",
            "options": {
              "option:rtg-2026:m37:aula-03:i4:2a": {
                "label": "Retenlo.",
                "reply": "Pediré revisión."
              },
              "option:rtg-2026:m37:aula-03:i4:2b": {
                "label": "Envía con la franja.",
                "reply": "El filtro es local."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m37:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: ¿Qué falta en la nota sobre la esquina de la placa?",
        "help": "Mira de qué está hecho el rombo.",
        "feedback": {
          "correct": "La figura persiste en las celdas coloreadas.",
          "incorrect": "El soporte azul ya salió de la placa."
        },
        "prompt": "¿Qué falta en la nota sobre la esquina de la placa?",
        "segments": [
          "La marca restante integra ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m37:aula-03:i5:3": "el nombre de carpeta",
          "token:rtg-2026:m37:aula-03:i5:2": "la etiqueta suelta",
          "token:rtg-2026:m37:aula-03:i5:1": "la cuadrícula"
        }
      },
      "step:rtg-2026:m37:aula-03:fecho": {
        "kind": "presentation",
        "title": "Mesa digital",
        "body": "Vuelve a abrir el derivado y examina también los cuadros siguientes antes de cerrar la revisión de píxeles."
      }
    },
    "activity:rtg-2026:m37:aula-04": {
      "step:rtg-2026:m37:aula-04:abertura": {
        "kind": "presentation",
        "title": "Capas y anotaciones",
        "body": "Hoy aprenderás a localizar marcas tras ocultar la leyenda.",
        "dialogue": {
          "setting": "Estación de revisión",
          "lines": [
            {
              "text": "Oculté la leyenda y quedó una flecha."
            },
            {
              "text": "Probemos las capas por separado."
            }
          ]
        }
      },
      "step:rtg-2026:m37:aula-04:conceito": {
        "kind": "presentation",
        "title": "Capas y anotaciones",
        "body": "Una flecha puede provenir de un gráfico independiente. Cambia una capa a la vez en una copia de prueba y observa la diferencia. La apariencia por sí sola no determina dónde se guarda la anotación ni si identifica a alguien.",
        "keyPoints": [
          "Una flecha puede ser un objeto separado.",
          "El visor forma la leyenda a partir de campos del archivo."
        ]
      },
      "interaction:rtg-2026:m37:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: La flecha desaparece al apagar gráficos. ¿Qué capa investigas?",
        "help": "Recuerda qué control cambió.",
        "feedback": {
          "correct": "Una flecha puede ser un objeto separado.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "La flecha desaparece al apagar gráficos. ¿Qué capa investigas?",
        "options": {
          "option:rtg-2026:m37:aula-04:i1:a": {
            "label": "La leyenda del visor",
            "explanation": "La leyenda puede reproducir atributos."
          },
          "option:rtg-2026:m37:aula-04:i1:b": {
            "label": "La matriz decodificada",
            "explanation": "Los trazos en celdas persisten sin gráficos."
          },
          "option:rtg-2026:m37:aula-04:i1:c": {
            "label": "El archivo de presentación",
            "explanation": "Un objeto asociado puede restaurar anotaciones."
          },
          "option:rtg-2026:m37:aula-04:i1:d": {
            "label": "La capa gráfica",
            "explanation": "Una flecha puede ser un objeto separado."
          }
        }
      },
      "interaction:rtg-2026:m37:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Comparación: ¿En qué imagen de práctica ves letras en las esquinas superiores?",
        "help": "Recorre los márgenes sobre los hombros.",
        "feedback": {
          "correct": "Las letras merecen revisión sin indicar la capa de origen.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿En qué imagen de práctica ves letras en las esquinas superiores?",
        "options": {
          "option:rtg-2026:m37:aula-04:i2:a": {
            "label": "Vista frontal",
            "explanation": "Las letras merecen revisión sin indicar la capa de origen.",
            "imageAlt": "Radiografía de tórax en escala de grises, en formato vertical. En las esquinas superiores están las marcas de texto Dx, a la izquierda de quien mira, y Sin, a la derecha."
          },
          "option:rtg-2026:m37:aula-04:i2:b": {
            "label": "Vista lateral",
            "explanation": "El contorno lateral destaca, pero busca letras en el borde superior.",
            "imageAlt": "Radiografía de tórax en escala de grises, en formato vertical. No hay marcas de texto visibles."
          }
        }
      },
      "interaction:rtg-2026:m37:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: ¿Cómo pruebas ocultar solo la leyenda en la copia?",
        "help": "Conserva la vista inicial para comparar.",
        "feedback": {
          "correct": "Cambiar un control aísla su efecto.",
          "incorrect": "Apagar todo junto oculta el origen del cambio."
        },
        "prompt": "¿Cómo pruebas ocultar solo la leyenda en la copia?",
        "items": {
          "item:rtg-2026:m37:aula-04:i3:1": "Registrar vista inicial",
          "item:rtg-2026:m37:aula-04:i3:2": "Ocultar solo la leyenda",
          "item:rtg-2026:m37:aula-04:i3:4": "Anotar diferencias observadas",
          "item:rtg-2026:m37:aula-04:i3:3": "Comparar con la vista inicial"
        }
      },
      "interaction:rtg-2026:m37:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda ve una letra al margen. ¿Qué puede concluir?",
        "help": "Distingue ver de identificar.",
        "feedback": {
          "correct": "La letra señala un punto para revisar.",
          "incorrect": "La forma de una letra no revela su origen."
        },
        "prompt": "Duda ve una letra al margen. ¿Qué puede concluir?",
        "turns": {
          "turn:rtg-2026:m37:aula-04:i4:1": {
            "line": "¿Es un nombre?",
            "options": {
              "option:rtg-2026:m37:aula-04:i4:1a": {
                "label": "Aún no sé.",
                "reply": "Solo veo una letra."
              },
              "option:rtg-2026:m37:aula-04:i4:1b": {
                "label": "Es una firma personal.",
                "reply": "No hay más letras."
              }
            }
          },
          "turn:rtg-2026:m37:aula-04:i4:2": {
            "line": "¿Está en los píxeles?",
            "options": {
              "option:rtg-2026:m37:aula-04:i4:2a": {
                "label": "Decide por apariencia.",
                "reply": "Parece impresa."
              },
              "option:rtg-2026:m37:aula-04:i4:2b": {
                "label": "Prueba la base.",
                "reply": "Aislaré la imagen."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m37:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: ¿Cómo vinculas recursos de visualización y pistas de la prueba?",
        "help": "Piensa qué restaura la presentación.",
        "feedback": {
          "correct": "La presentación puede reponer anotaciones.",
          "incorrect": "Una fecha al pie puede venir de la leyenda automática."
        },
        "prompt": "¿Cómo vinculas recursos de visualización y pistas de la prueba?",
        "pairs": {
          "pair:rtg-2026:m37:aula-04:i5:1": {
            "left": "La leyenda del visor",
            "right": "muestra campos en pantalla"
          },
          "pair:rtg-2026:m37:aula-04:i5:2": {
            "left": "El archivo de presentación",
            "right": "guarda instrucciones de visualización"
          },
          "pair:rtg-2026:m37:aula-04:i5:3": {
            "left": "La capa gráfica",
            "right": "puede contener flechas"
          },
          "pair:rtg-2026:m37:aula-04:i5:4": {
            "left": "La matriz decodificada",
            "right": "revela marcas integradas"
          }
        }
      },
      "step:rtg-2026:m37:aula-04:fecho": {
        "kind": "presentation",
        "title": "Estación de revisión",
        "body": "Cuando desaparezca una marca, anota qué control cambió y comprueba qué queda en el archivo."
      }
    },
    "activity:rtg-2026:m37:aula-05": {
      "step:rtg-2026:m37:aula-05:abertura": {
        "kind": "presentation",
        "title": "Series aún vinculadas",
        "body": "Hoy aprenderás a seguir referencias tras sustituir identificadores.",
        "dialogue": {
          "setting": "Mapa de series",
          "lines": [
            {
              "text": "La segunda serie perdió el destino."
            },
            {
              "text": "¿Qué clave busca todavía?"
            }
          ]
        }
      },
      "step:rtg-2026:m37:aula-05:conceito": {
        "kind": "presentation",
        "title": "Series aún vinculadas",
        "body": "Cuando el perfil exige sustituir un identificador único, mantén el mismo reemplazo en todas las referencias al objeto. En la copia, comprueba que cada vínculo previsto llegue a su destino sin exponer el mapa de correspondencias.",
        "keyPoints": [
          "La correspondencia permite repetir la sustitución.",
          "La referencia contiene la clave que lleva al otro objeto."
        ]
      },
      "interaction:rtg-2026:m37:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: ¿Qué recurso reservado ayuda a repetir el cambio de clave azul?",
        "help": "Busca la correspondencia anterior.",
        "feedback": {
          "correct": "La correspondencia permite repetir la sustitución.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué recurso reservado ayuda a repetir el cambio de clave azul?",
        "options": {
          "option:rtg-2026:m37:aula-05:i1:a": {
            "label": "El mapa restringido",
            "explanation": "La correspondencia permite repetir la sustitución."
          },
          "option:rtg-2026:m37:aula-05:i1:b": {
            "label": "La referencia",
            "explanation": "El vínculo usa la clave de destino."
          },
          "option:rtg-2026:m37:aula-05:i1:c": {
            "label": "La colisión",
            "explanation": "Repetir la clave entre objetos distintos crea ambigüedad."
          },
          "option:rtg-2026:m37:aula-05:i1:d": {
            "label": "El enlace interrumpido",
            "explanation": "Una clave antigua puede quedar sin pareja."
          }
        }
      },
      "interaction:rtg-2026:m37:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: ¿Cómo interpretas los símbolos del mapa de series?",
        "help": "Una flecha necesita destino.",
        "feedback": {
          "correct": "Distinguiste vínculo y falla del vínculo.",
          "incorrect": "En una colisión compiten destinos por una clave."
        },
        "prompt": "¿Cómo interpretas los símbolos del mapa de series?",
        "pairs": {
          "pair:rtg-2026:m37:aula-05:i2:1": {
            "left": "El enlace interrumpido",
            "right": "pierde el destino"
          },
          "pair:rtg-2026:m37:aula-05:i2:2": {
            "left": "La colisión",
            "right": "confunde destinos distintos"
          },
          "pair:rtg-2026:m37:aula-05:i2:3": {
            "left": "La referencia",
            "right": "apunta a otro objeto"
          },
          "pair:rtg-2026:m37:aula-05:i2:4": {
            "left": "El mapa restringido",
            "right": "asocia claves antiguas y nuevas"
          }
        }
      },
      "interaction:rtg-2026:m37:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: La clave azul pasó a verde. ¿Cómo actualizas la flecha al mismo destino?",
        "help": "Sigue el reemplazo ya aplicado.",
        "feedback": {
          "correct": "La flecha sigue la nueva clave del destino.",
          "incorrect": "Un tercer color crearía una referencia huérfana."
        },
        "prompt": "La clave azul pasó a verde. ¿Cómo actualizas la flecha al mismo destino?",
        "segments": [
          "La flecha debe buscar la clave ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m37:aula-05:i3:2": "azul original",
          "token:rtg-2026:m37:aula-05:i3:3": "naranja nueva",
          "token:rtg-2026:m37:aula-05:i3:1": "verde"
        }
      },
      "interaction:rtg-2026:m37:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda quiere adjuntar la tabla a la clase. ¿Cómo mantienes el vínculo interno?",
        "help": "Separa mapa privado y vínculo de la copia.",
        "feedback": {
          "correct": "Las referencias coherentes funcionan sin divulgar el mapa.",
          "incorrect": "La tabla puede reconectar la copia con su origen."
        },
        "prompt": "Duda quiere adjuntar la tabla a la clase. ¿Cómo mantienes el vínculo interno?",
        "turns": {
          "turn:rtg-2026:m37:aula-05:i4:1": {
            "line": "¿Envío el mapa?",
            "options": {
              "option:rtg-2026:m37:aula-05:i4:1a": {
                "label": "Añádelo a la carpeta docente.",
                "reply": "Verán las parejas."
              },
              "option:rtg-2026:m37:aula-05:i4:1b": {
                "label": "Resérvalo.",
                "reply": "Queda protegido."
              }
            }
          },
          "turn:rtg-2026:m37:aula-05:i4:2": {
            "line": "¿Cómo reviso la flecha?",
            "options": {
              "option:rtg-2026:m37:aula-05:i4:2a": {
                "label": "Síguela.",
                "reply": "Abrió el destino previsto."
              },
              "option:rtg-2026:m37:aula-05:i4:2b": {
                "label": "Compara solo colores.",
                "reply": "No probé abrirlo."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m37:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: ¿Cómo corriges la referencia del ejercicio con el mapa aprobado?",
        "help": "Identifica primero la clave buscada.",
        "feedback": {
          "correct": "Probar el destino valida el cambio en la copia.",
          "incorrect": "Buscar la nueva clave requiere la correspondencia."
        },
        "prompt": "¿Cómo corriges la referencia del ejercicio con el mapa aprobado?",
        "items": {
          "item:rtg-2026:m37:aula-05:i5:1": "Leer referencia antigua",
          "item:rtg-2026:m37:aula-05:i5:4": "Probar vínculo actualizado",
          "item:rtg-2026:m37:aula-05:i5:2": "Consultar pareja en el mapa",
          "item:rtg-2026:m37:aula-05:i5:3": "Aplicar clave nueva"
        }
      },
      "step:rtg-2026:m37:aula-05:fecho": {
        "kind": "presentation",
        "title": "Mapa de series",
        "body": "Prueba la navegación entre series en la propia copia con la tabla privada fuera del paquete."
      }
    },
    "activity:rtg-2026:m37:aula-06": {
      "step:rtg-2026:m37:aula-06:abertura": {
        "kind": "presentation",
        "title": "Riesgo residual",
        "body": "Hoy aprenderás a reconocer pistas indirectas antes de enviar una copia.",
        "dialogue": {
          "setting": "Cola de revisión",
          "lines": [
            {
              "text": "El campo de nombre está vacío."
            },
            {
              "text": "Lee toda la descripción."
            }
          ]
        }
      },
      "step:rtg-2026:m37:aula-06:conceito": {
        "kind": "presentation",
        "title": "Riesgo residual",
        "body": "Una ocupación rara junto con un evento conocido puede hacer reconocible a alguien incluso sin el nombre. Retén la copia para revisar el contexto y limita el contenido a lo necesario para la clase.",
        "keyPoints": [
          "Pocas personas ejercen esa función.",
          "Conservar solo lo necesario reduce las pistas biográficas."
        ]
      },
      "interaction:rtg-2026:m37:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: ¿Qué pista laboral puede reducir el grupo a una persona?",
        "help": "Piensa cuántos ejercen el oficio.",
        "feedback": {
          "correct": "Pocas personas ejercen esa función.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué pista laboral puede reducir el grupo a una persona?",
        "options": {
          "option:rtg-2026:m37:aula-06:i1:a": {
            "label": "La retención para análisis",
            "explanation": "Una duda justifica aplazar el envío."
          },
          "option:rtg-2026:m37:aula-06:i1:b": {
            "label": "La profesión rara",
            "explanation": "Pocas personas ejercen esa función."
          },
          "option:rtg-2026:m37:aula-06:i1:c": {
            "label": "La minimización",
            "explanation": "Eliminar excesos limita pistas."
          },
          "option:rtg-2026:m37:aula-06:i1:d": {
            "label": "El evento conocido",
            "explanation": "La comunidad puede recordar la ocasión."
          }
        }
      },
      "interaction:rtg-2026:m37:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda encontró una biografía al final de la serie. ¿Qué haces?",
        "help": "Considera la finalidad docente.",
        "feedback": {
          "correct": "El texto excede la necesidad docente.",
          "incorrect": "El campo de nombre vacío deja otras pistas."
        },
        "prompt": "Duda encontró una biografía al final de la serie. ¿Qué haces?",
        "turns": {
          "turn:rtg-2026:m37:aula-06:i2:1": {
            "line": "¿Ayuda la historia?",
            "options": {
              "option:rtg-2026:m37:aula-06:i2:1a": {
                "label": "Quita el exceso.",
                "reply": "Dejé solo el tema."
              },
              "option:rtg-2026:m37:aula-06:i2:1b": {
                "label": "Mantén toda la historia.",
                "reply": "Quedó la profesión."
              }
            }
          },
          "turn:rtg-2026:m37:aula-06:i2:2": {
            "line": "Aún reconozco a la persona.",
            "options": {
              "option:rtg-2026:m37:aula-06:i2:2a": {
                "label": "Envía sin el nombre.",
                "reply": "Quedan pistas."
              },
              "option:rtg-2026:m37:aula-06:i2:2b": {
                "label": "Pide revisión.",
                "reply": "Pausé el envío."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m37:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: ¿Qué tarjetas contienen pistas y cuáles describen medidas de protección?",
        "help": "Busca acciones que limiten la salida.",
        "feedback": {
          "correct": "Las medidas reducen la exposición de detalles.",
          "incorrect": "Un evento memorable facilita reconocer a alguien."
        },
        "prompt": "¿Qué tarjetas contienen pistas y cuáles describen medidas de protección?",
        "categories": {
          "group:rtg-2026:m37:aula-06:i3:a": "Pista indirecta",
          "group:rtg-2026:m37:aula-06:i3:b": "Medida protectora"
        },
        "items": {
          "item:rtg-2026:m37:aula-06:i3:2": "La minimización",
          "item:rtg-2026:m37:aula-06:i3:3": "El evento conocido",
          "item:rtg-2026:m37:aula-06:i3:1": "La profesión rara",
          "item:rtg-2026:m37:aula-06:i3:4": "La retención para análisis"
        }
      },
      "interaction:rtg-2026:m37:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: ¿Cómo influyen los cuatro elementos en la revisión de la biografía?",
        "help": "Uno suspende la entrega.",
        "feedback": {
          "correct": "Relacionaste cada pista con su alcance.",
          "incorrect": "Recortar detalles y retener el envío difieren."
        },
        "prompt": "¿Cómo influyen los cuatro elementos en la revisión de la biografía?",
        "pairs": {
          "pair:rtg-2026:m37:aula-06:i4:1": {
            "left": "El evento conocido",
            "right": "permite cruzar información"
          },
          "pair:rtg-2026:m37:aula-06:i4:2": {
            "left": "La minimización",
            "right": "reduce detalles innecesarios"
          },
          "pair:rtg-2026:m37:aula-06:i4:3": {
            "left": "La profesión rara",
            "right": "reduce el grupo"
          },
          "pair:rtg-2026:m37:aula-06:i4:4": {
            "left": "La retención para análisis",
            "right": "interrumpe la salida"
          }
        }
      },
      "interaction:rtg-2026:m37:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ronda rápida: ¿Qué notas de auditoría consideran el riesgo residual?",
        "help": "Considera combinaciones de detalles.",
        "feedback": {
          "correct": "El contexto cambia el poder de identificación.",
          "incorrect": "Una limpieza no garantiza anonimato."
        },
        "prompt": "¿Qué notas de auditoría consideran el riesgo residual?",
        "statements": {
          "statement:rtg-2026:m37:aula-06:i5:1": {
            "text": "Cabe pedir otra revisión.",
            "explanation": "Una segunda lectura detecta detalles."
          },
          "statement:rtg-2026:m37:aula-06:i5:2": {
            "text": "Las descripciones merecen atención.",
            "explanation": "El texto libre puede citar personas."
          },
          "statement:rtg-2026:m37:aula-06:i5:3": {
            "text": "Toda historia es necesaria.",
            "explanation": "La clase tiene una finalidad concreta."
          },
          "statement:rtg-2026:m37:aula-06:i5:4": {
            "text": "Una franja resuelve todo.",
            "explanation": "El dato cubierto puede persistir."
          },
          "statement:rtg-2026:m37:aula-06:i5:5": {
            "text": "Sin nombre no hay riesgo.",
            "explanation": "La ocupación aún puede identificar."
          },
          "statement:rtg-2026:m37:aula-06:i5:6": {
            "text": "Las fechas pueden dar pistas.",
            "explanation": "Una fecha une hechos conocidos."
          }
        }
      },
      "step:rtg-2026:m37:aula-06:fecho": {
        "kind": "presentation",
        "title": "Cola de revisión",
        "body": "Lee la descripción desde la perspectiva de alguien que conoce el contexto y envía las dudas a revisión."
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m37:aula-01:c1": {
      "prompt": "¿Qué versión queda para futuras consultas clínicas?",
      "options": {
        "option:rtg-2026:m37:aula-01:c1:a": "La carpeta restringida",
        "option:rtg-2026:m37:aula-01:c1:b": "La revisión final",
        "option:rtg-2026:m37:aula-01:c1:c": "La copia de trabajo",
        "option:rtg-2026:m37:aula-01:c1:d": "El original clínico"
      },
      "feedback": {
        "correct": "El original conserva los datos usados en la atención.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m37:aula-01:c2": {
      "prompt": "¿Qué detalle demuestra control de acceso a la carpeta de salida?",
      "options": {
        "option:rtg-2026:m37:aula-01:c2:a": "Se procesa el duplicado aislado.",
        "option:rtg-2026:m37:aula-01:c2:b": "El estudio sigue en el archivo clínico.",
        "option:rtg-2026:m37:aula-01:c2:c": "Solo los revisores abren la carpeta.",
        "option:rtg-2026:m37:aula-01:c2:d": "Lia inspecciona el paquete listo."
      },
      "feedback": {
        "correct": "La carpeta restringida limita el acceso.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m37:aula-02:c1": {
      "prompt": "¿Qué atributo de uso particular requiere evaluación antes de conservarlo?",
      "options": {
        "option:rtg-2026:m37:aula-02:c1:a": "El campo privado",
        "option:rtg-2026:m37:aula-02:c1:b": "El número de historia",
        "option:rtg-2026:m37:aula-02:c1:c": "El comentario libre",
        "option:rtg-2026:m37:aula-02:c1:d": "El nombre"
      },
      "feedback": {
        "correct": "Un campo particular exige saber qué guarda allí su creador.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m37:aula-02:c2": {
      "prompt": "¿Qué prueba muestra un vínculo por número de registro?",
      "options": {
        "option:rtg-2026:m37:aula-02:c2:a": "La nota menciona una ocupación rara.",
        "option:rtg-2026:m37:aula-02:c2:b": "La ficha muestra un nombre completo.",
        "option:rtg-2026:m37:aula-02:c2:c": "Hay texto en un atributo desconocido.",
        "option:rtg-2026:m37:aula-02:c2:d": "Buscar el código abre la ficha."
      },
      "feedback": {
        "correct": "El número de historia enlaza con la ficha.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m37:aula-03:c1": {
      "prompt": "¿Dónde buscas el campo de nombre separado de los píxeles?",
      "options": {
        "option:rtg-2026:m37:aula-03:c1:a": "La matriz",
        "option:rtg-2026:m37:aula-03:c1:b": "El encabezado",
        "option:rtg-2026:m37:aula-03:c1:c": "La máscara visual",
        "option:rtg-2026:m37:aula-03:c1:d": "La inspección final"
      },
      "feedback": {
        "correct": "El atributo de nombre queda separado de la matriz.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m37:aula-03:c2": {
      "prompt": "¿Qué muestra que una franja solo ocultó el texto?",
      "options": {
        "option:rtg-2026:m37:aula-03:c2:a": "Al levantar la franja vuelven las letras.",
        "option:rtg-2026:m37:aula-03:c2:b": "Lia recorre la serie exportada.",
        "option:rtg-2026:m37:aula-03:c2:c": "Las letras ocupan celdas de la cuadrícula.",
        "option:rtg-2026:m37:aula-03:c2:d": "El nombre aparece en la lista de atributos."
      },
      "feedback": {
        "correct": "La máscara visual cubre la inscripción.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m37:aula-04:c1": {
      "prompt": "¿Qué recurso muestra una fecha del encabezado al pie?",
      "options": {
        "option:rtg-2026:m37:aula-04:c1:a": "El archivo de presentación",
        "option:rtg-2026:m37:aula-04:c1:b": "La capa gráfica",
        "option:rtg-2026:m37:aula-04:c1:c": "La leyenda del visor",
        "option:rtg-2026:m37:aula-04:c1:d": "La matriz decodificada"
      },
      "feedback": {
        "correct": "El visor forma la leyenda a partir de campos del archivo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m37:aula-04:c2": {
      "prompt": "¿Qué hallazgo ubica un trazo en la matriz?",
      "options": {
        "option:rtg-2026:m37:aula-04:c2:a": "Una fecha se oculta con la leyenda.",
        "option:rtg-2026:m37:aula-04:c2:b": "El trazo ocupa píxeles de la imagen base.",
        "option:rtg-2026:m37:aula-04:c2:c": "Abrir la presentación devuelve la flecha.",
        "option:rtg-2026:m37:aula-04:c2:d": "La flecha desaparece al apagar gráficos."
      },
      "feedback": {
        "correct": "La matriz decodificada revela marcas integradas.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m37:aula-05:c1": {
      "prompt": "¿Qué elemento de la segunda serie apunta a la primera?",
      "options": {
        "option:rtg-2026:m37:aula-05:c1:a": "La colisión",
        "option:rtg-2026:m37:aula-05:c1:b": "El enlace interrumpido",
        "option:rtg-2026:m37:aula-05:c1:c": "El mapa restringido",
        "option:rtg-2026:m37:aula-05:c1:d": "La referencia"
      },
      "feedback": {
        "correct": "La referencia contiene la clave que lleva al otro objeto.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m37:aula-05:c2": {
      "prompt": "¿Qué hallazgo sugiere una colisión de claves?",
      "options": {
        "option:rtg-2026:m37:aula-05:c2:a": "La tabla asocia la clave azul con la verde.",
        "option:rtg-2026:m37:aula-05:c2:b": "Una flecha une la segunda serie con la primera.",
        "option:rtg-2026:m37:aula-05:c2:c": "Dos destinos diferentes recibieron la misma clave.",
        "option:rtg-2026:m37:aula-05:c2:d": "Falla la búsqueda con la clave antigua."
      },
      "feedback": {
        "correct": "La colisión confunde destinos distintos.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m37:aula-06:c1": {
      "prompt": "¿Qué principio guía eliminar una biografía sin valor docente?",
      "options": {
        "option:rtg-2026:m37:aula-06:c1:a": "La minimización",
        "option:rtg-2026:m37:aula-06:c1:b": "El evento conocido",
        "option:rtg-2026:m37:aula-06:c1:c": "La retención para análisis",
        "option:rtg-2026:m37:aula-06:c1:d": "La profesión rara"
      },
      "feedback": {
        "correct": "Conservar solo lo necesario reduce las pistas biográficas.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m37:aula-06:c2": {
      "prompt": "¿Qué detalle se puede cruzar con una celebración pública?",
      "options": {
        "option:rtg-2026:m37:aula-06:c2:a": "La copia espera revisión en un área restringida.",
        "option:rtg-2026:m37:aula-06:c2:b": "La nota cita a la única persona con esa función.",
        "option:rtg-2026:m37:aula-06:c2:c": "Se retira una biografía irrelevante.",
        "option:rtg-2026:m37:aula-06:c2:d": "La descripción cita una fiesta única."
      },
      "feedback": {
        "correct": "El evento conocido permite cruzar información.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m37:aula-01": {
      "hook": "El archivo clínico conserva el original. Prepara una copia autorizada para docencia en un espacio controlado.",
      "guided": {
        "prompt": "¿Qué muestra que alguien comprobó la exportación terminada?",
        "options": {
          "option:rtg-2026:m37:aula-01:rg:a": "Se procesa el duplicado aislado.",
          "option:rtg-2026:m37:aula-01:rg:b": "El estudio sigue en el archivo clínico.",
          "option:rtg-2026:m37:aula-01:rg:c": "Solo los revisores abren la carpeta.",
          "option:rtg-2026:m37:aula-01:rg:d": "Lia inspecciona el paquete listo."
        },
        "feedback": {
          "correct": "La revisión final evalúa el resultado.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En la estación docente, ¿qué ocurre con la copia de trabajo?",
        "options": {
          "option:rtg-2026:m37:aula-01:rt:a": "conserva el historial",
          "option:rtg-2026:m37:aula-01:rt:b": "limita el acceso",
          "option:rtg-2026:m37:aula-01:rt:c": "evalúa el resultado",
          "option:rtg-2026:m37:aula-01:rt:d": "recibe el tratamiento"
        },
        "feedback": {
          "correct": "Se procesa el duplicado aislado.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m37:aula-02": {
      "hook": "El visor presenta campos seleccionados. Un atributo privado puede contener texto aunque quede fuera de pantalla.",
      "guided": {
        "prompt": "¿Qué ejemplo revela una pista indirecta en texto libre?",
        "options": {
          "option:rtg-2026:m37:aula-02:rg:a": "La nota menciona una ocupación rara.",
          "option:rtg-2026:m37:aula-02:rg:b": "La ficha muestra un nombre completo.",
          "option:rtg-2026:m37:aula-02:rg:c": "Hay texto en un atributo desconocido.",
          "option:rtg-2026:m37:aula-02:rg:d": "Buscar el código abre la ficha."
        },
        "feedback": {
          "correct": "El comentario libre puede contener pistas.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En la ficha de ingreso, ¿qué efecto tiene mostrar el nombre completo?",
        "options": {
          "option:rtg-2026:m37:aula-02:rt:a": "identifica directamente",
          "option:rtg-2026:m37:aula-02:rt:b": "exige evaluar el contenido",
          "option:rtg-2026:m37:aula-02:rt:c": "enlaza con la ficha",
          "option:rtg-2026:m37:aula-02:rt:d": "puede contener pistas"
        },
        "feedback": {
          "correct": "La ficha muestra un nombre completo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m37:aula-03": {
      "hook": "El texto puede formar parte de los valores de los píxeles. Editar atributos deja intactos esos valores.",
      "guided": {
        "prompt": "¿Cómo reconoces la revisión posterior a la exportación?",
        "options": {
          "option:rtg-2026:m37:aula-03:rg:a": "Al levantar la franja vuelven las letras.",
          "option:rtg-2026:m37:aula-03:rg:b": "Lia recorre la serie exportada.",
          "option:rtg-2026:m37:aula-03:rg:c": "Las letras ocupan celdas de la cuadrícula.",
          "option:rtg-2026:m37:aula-03:rg:d": "El nombre aparece en la lista de atributos."
        },
        "feedback": {
          "correct": "La inspección final comprueba el resultado.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En el archivo decodificado, ¿qué función cumple la matriz?",
        "options": {
          "option:rtg-2026:m37:aula-03:rt:a": "comprueba el resultado",
          "option:rtg-2026:m37:aula-03:rt:b": "guarda los píxeles",
          "option:rtg-2026:m37:aula-03:rt:c": "agrupa atributos",
          "option:rtg-2026:m37:aula-03:rt:d": "cubre la inscripción"
        },
        "feedback": {
          "correct": "Las letras ocupan celdas de la cuadrícula.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m37:aula-04": {
      "hook": "Una flecha puede provenir de un gráfico independiente. Cambia una capa a la vez en una copia de prueba y observa la diferencia.",
      "guided": {
        "prompt": "¿Qué pista sugiere una anotación ligada a la presentación guardada?",
        "options": {
          "option:rtg-2026:m37:aula-04:rg:a": "Una fecha se oculta con la leyenda.",
          "option:rtg-2026:m37:aula-04:rg:b": "El trazo ocupa píxeles de la imagen base.",
          "option:rtg-2026:m37:aula-04:rg:c": "Abrir la presentación devuelve la flecha.",
          "option:rtg-2026:m37:aula-04:rg:d": "La flecha desaparece al apagar gráficos."
        },
        "feedback": {
          "correct": "El archivo de presentación guarda instrucciones de visualización.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En la estación, ¿qué puede añadir la capa gráfica?",
        "options": {
          "option:rtg-2026:m37:aula-04:rt:a": "revela marcas integradas",
          "option:rtg-2026:m37:aula-04:rt:b": "guarda instrucciones de visualización",
          "option:rtg-2026:m37:aula-04:rt:c": "puede contener flechas",
          "option:rtg-2026:m37:aula-04:rt:d": "muestra campos en pantalla"
        },
        "feedback": {
          "correct": "La flecha desaparece al apagar gráficos.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m37:aula-05": {
      "hook": "Cuando el perfil exige sustituir un identificador único, mantén el mismo reemplazo en todas las referencias al objeto.",
      "guided": {
        "prompt": "¿Qué síntoma indica una referencia sin destino?",
        "options": {
          "option:rtg-2026:m37:aula-05:rg:a": "La tabla asocia la clave azul con la verde.",
          "option:rtg-2026:m37:aula-05:rg:b": "Una flecha une la segunda serie con la primera.",
          "option:rtg-2026:m37:aula-05:rg:c": "Dos destinos diferentes recibieron la misma clave.",
          "option:rtg-2026:m37:aula-05:rg:d": "Falla la búsqueda con la clave antigua."
        },
        "feedback": {
          "correct": "El enlace interrumpido pierde el destino.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Al tratar otra serie, ¿para qué sirve el mapa restringido?",
        "options": {
          "option:rtg-2026:m37:aula-05:rt:a": "apunta a otro objeto",
          "option:rtg-2026:m37:aula-05:rt:b": "confunde destinos distintos",
          "option:rtg-2026:m37:aula-05:rt:c": "pierde el destino",
          "option:rtg-2026:m37:aula-05:rt:d": "asocia claves antiguas y nuevas"
        },
        "feedback": {
          "correct": "La tabla asocia la clave azul con la verde.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m37:aula-06": {
      "hook": "Una ocupación rara junto con un evento conocido puede hacer reconocible a alguien incluso sin el nombre.",
      "guided": {
        "prompt": "¿Qué acción mantiene el paquete bajo control ante la duda?",
        "options": {
          "option:rtg-2026:m37:aula-06:rg:a": "La copia espera revisión en un área restringida.",
          "option:rtg-2026:m37:aula-06:rg:b": "La nota cita a la única persona con esa función.",
          "option:rtg-2026:m37:aula-06:rg:c": "Se retira una biografía irrelevante.",
          "option:rtg-2026:m37:aula-06:rg:d": "La descripción cita una fiesta única."
        },
        "feedback": {
          "correct": "La retención para análisis interrumpe la salida.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En una comunidad pequeña, ¿cómo afecta una profesión rara a la búsqueda?",
        "options": {
          "option:rtg-2026:m37:aula-06:rt:a": "reduce el grupo",
          "option:rtg-2026:m37:aula-06:rt:b": "reduce detalles innecesarios",
          "option:rtg-2026:m37:aula-06:rt:c": "permite cruzar información",
          "option:rtg-2026:m37:aula-06:rt:d": "interrumpe la salida"
        },
        "feedback": {
          "correct": "La nota cita a la única persona con esa función.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
