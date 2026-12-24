// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M32_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m32",
  "unitId": "unit:rtg-2026:m32",
  "contentVersion": "rtg-2026-m32-v1",
  "locale": "es",
  "materialSha256": "7fd80f2d062e8f53f1cc43210587123958d0291d6c66eec536eaeabc3e8300f5",
  "presentation": {
    "title": "Control de calidad de equipos y NRD",
    "description": "Conoce qué se evalúa en un equipo de rayos X (haz, alineación, detector y monitor), qué hacer si una prueba falla y para qué sirven y para qué no sirven los niveles de referencia para diagnóstico.",
    "unitTitle": "Control de calidad de equipos y NRD",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Control de calidad de equipos y NRD."
    }
  },
  "activities": {
    "activity:rtg-2026:m32:aula-01": {
      "step:rtg-2026:m32:aula-01:abertura": {
        "kind": "presentation",
        "title": "Aceptar, vigilar, reparar",
        "body": "Hoy aprenderás a distinguir qué pregunta responde cada prueba del ciclo del equipo: aceptación, constancia y tras mantenimiento.",
        "dialogue": {
          "setting": "Sala de rayos X con un equipo recién instalado",
          "lines": [
            {
              "text": "Acaba de llegar el nuevo equipo de rayos X para la sala 2. La agenda de mañana ya tiene pacientes programados en él."
            },
            {
              "text": "Aún debe pasar las pruebas antes del primer paciente. Y las pruebas no terminan tras la instalación."
            },
            {
              "text": "Espera, si ya se probó una vez, ¿por qué repetirlo? Yo solo lo probaría de nuevo si algo se estropeara."
            }
          ]
        }
      },
      "step:rtg-2026:m32:aula-01:conceito": {
        "kind": "presentation",
        "title": "Tres etapas, tres preguntas",
        "body": "En la línea de tiempo, el marcador grande es la prueba de aceptación, hecha antes del uso clínico para verificar que el equipo instalado cumple las especificaciones y es seguro. También se fijan los valores de referencia antes del primer paciente. Los marcadores pequeños son pruebas de constancia, que repiten mediciones y las comparan con esos valores. La llave marca el mantenimiento, y el marcador mediano posterior es la prueba que confirma si el problema quedó resuelto.",
        "keyPoints": [
          "Aceptación: antes del uso clínico, cuando también se fijan los valores de referencia.",
          "Constancia: repite mediciones y las compara con los valores de referencia.",
          "Tras mantenimiento: confirma si el problema quedó resuelto."
        ]
      },
      "interaction:rtg-2026:m32:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda M14.01. Un resultado de control de calidad cae fuera de los estándares del servicio. ¿Quién realiza la acción correctiva?",
        "help": "¿Quién aborda la causa raíz de un resultado fuera de rango?",
        "feedback": {
          "correct": "Exacto: la acción correctiva aborda la causa raíz y la ejecuta el equipo responsable.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda M14.01. Un resultado de control de calidad cae fuera de los estándares del servicio. ¿Quién realiza la acción correctiva?",
        "options": {
          "option:rtg-2026:m32:aula-01:i1:a": {
            "label": "Quien hizo la prueba, ajustando el equipo hasta que vuelva el valor",
            "explanation": "Modificar ajustes hasta que el número vuelva oculta la causa, y quien prueba informa en lugar de reparar."
          },
          "option:rtg-2026:m32:aula-01:i1:b": {
            "label": "Quien esté en la sala, anotando un valor mejor en la hoja",
            "explanation": "Registrar un número que nunca se midió falsifica el registro y no resuelve nada."
          },
          "option:rtg-2026:m32:aula-01:i1:c": {
            "label": "El equipo responsable, que investiga la causa y la corrige",
            "explanation": "Exacto: la acción correctiva aborda la causa raíz y la ejecuta el equipo responsable."
          },
          "option:rtg-2026:m32:aula-01:i1:d": {
            "label": "Nadie: la próxima prueba programada compensará la desviación",
            "explanation": "Una desviación no se corrige sola: sin acción correctiva, sigue afectando los exámenes."
          }
        }
      },
      "interaction:rtg-2026:m32:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Rotula cuatro etapas en la línea de tiempo del equipo tocando una tarjeta y luego el punto correspondiente.",
        "help": "Empieza por el marcador que abre la línea de tiempo, antes de cualquier examen.",
        "feedback": {
          "correct": "Bien hecho: el marcador grande inicia el ciclo del equipo, los puntos pequeños lo vigilan y el cian sigue a la reparación.",
          "incorrect": "Al menos una etiqueta está mal ubicada: el tamaño del marcador refleja el alcance del control y el círculo cian va tras la llave."
        },
        "prompt": "Rotula cuatro etapas en la línea de tiempo del equipo tocando una tarjeta y luego el punto correspondiente.",
        "points": {
          "point:rtg-2026:m32:aula-01:i2:1": "a la izquierda, el círculo amarillo grande con marca",
          "point:rtg-2026:m32:aula-01:i2:2": "el primer punto azul pequeño tras el círculo grande",
          "point:rtg-2026:m32:aula-01:i2:3": "arriba a la derecha, la llave sobre la línea",
          "point:rtg-2026:m32:aula-01:i2:4": "al final de la línea, el círculo cian mediano"
        },
        "labels": {
          "label:rtg-2026:m32:aula-01:i2:3": "Mantenimiento",
          "label:rtg-2026:m32:aula-01:i2:4": "Tras mantenimiento",
          "label:rtg-2026:m32:aula-01:i2:1": "Aceptación",
          "label:rtg-2026:m32:aula-01:i2:2": "Constancia",
          "label:rtg-2026:m32:aula-01:i2:5": "Retiro del equipo"
        }
      },
      "interaction:rtg-2026:m32:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: ¿Qué etapa corresponde a cada situación? Clasifica cada tarjeta.",
        "help": "Fíjate en qué necesita verificar cada caso: especificaciones iniciales, estabilidad en el tiempo o una reparación.",
        "feedback": {
          "correct": "Separaste con claridad la prueba que inicia el ciclo del equipo, los controles periódicos y la prueba que confirma una reparación.",
          "incorrect": "Pregúntate en cada tarjeta: ¿el equipo es nuevo, está en uso clínico habitual o acaba de ser reparado?"
        },
        "prompt": "¿Qué etapa corresponde a cada situación? Clasifica cada tarjeta.",
        "categories": {
          "group:rtg-2026:m32:aula-01:i3:a": "Aceptación",
          "group:rtg-2026:m32:aula-01:i3:b": "Constancia",
          "group:rtg-2026:m32:aula-01:i3:c": "Tras mantenimiento"
        },
        "items": {
          "item:rtg-2026:m32:aula-01:i3:6": "Fallo reparado, y el servicio verifica si funcionó",
          "item:rtg-2026:m32:aula-01:i3:4": "Comparar el valor de hoy con los valores de referencia",
          "item:rtg-2026:m32:aula-01:i3:1": "Equipo recién instalado, aún sin pacientes atendidos",
          "item:rtg-2026:m32:aula-01:i3:3": "Repetir las mismas mediciones a intervalos definidos",
          "item:rtg-2026:m32:aula-01:i3:2": "Valores de referencia por fijar antes del primer uso clínico",
          "item:rtg-2026:m32:aula-01:i3:5": "Detector recalibrado por el servicio técnico"
        }
      },
      "interaction:rtg-2026:m32:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre las pruebas a lo largo del ciclo de vida de un equipo.",
        "help": "Piensa en la pregunta concreta que debe responder cada prueba.",
        "feedback": {
          "correct": "Distinguiste cuándo aplica cada prueba y qué corresponde a cada rol.",
          "incorrect": "Revisa el concepto: cada prueba responde una pregunta distinta y los estudiantes no ajustan equipos."
        },
        "prompt": "Evalúa cada afirmación sobre las pruebas a lo largo del ciclo de vida de un equipo.",
        "statements": {
          "statement:rtg-2026:m32:aula-01:i4:1": {
            "text": "Una prueba de constancia compara la lectura de hoy con los valores de referencia.",
            "explanation": "Verdadero: sin valores de referencia no hay con qué comparar, y la constancia parte de ellos."
          },
          "statement:rtg-2026:m32:aula-01:i4:2": {
            "text": "Una vez que un equipo pasa la prueba de aceptación, ya no hacen falta pruebas futuras.",
            "explanation": "Falso: el desempeño puede variar con el uso, por eso se repiten las mediciones."
          },
          "statement:rtg-2026:m32:aula-01:i4:3": {
            "text": "Después de un mantenimiento, una prueba confirma si el problema quedó resuelto.",
            "explanation": "Verdadero: una reparación solo se cierra cuando la prueba confirma que el fallo desapareció."
          },
          "statement:rtg-2026:m32:aula-01:i4:4": {
            "text": "Quien colabora en la prueba puede ajustar el equipo hasta que vuelva el valor.",
            "explanation": "Falso: los ajustes corresponden al equipo responsable; quienes observan registran e informan."
          }
        }
      },
      "interaction:rtg-2026:m32:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cómo interpretas esta situación?",
        "help": "¿Contra qué compara la lectura de hoy una prueba de constancia?",
        "feedback": {
          "correct": "Exacto: la constancia compara con los valores de referencia, y un desvío así se reporta al equipo responsable.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo interpretas esta situación?",
        "context": "Simulación, servicio de radiografía. La lectura de constancia de hoy coincide con la de la semana pasada, pero está muy lejos del valor de referencia. Un compañero dice que coincidir con la semana pasada basta.",
        "options": {
          "option:rtg-2026:m32:aula-01:i5:a": {
            "label": "Lo que cuenta es el valor de referencia: describir y avisar al equipo",
            "explanation": "Exacto: la constancia compara con los valores de referencia, y un desvío así se reporta al equipo responsable."
          },
          "option:rtg-2026:m32:aula-01:i5:b": {
            "label": "Coincidir con la semana pasada basta: registrar y seguir el turno",
            "explanation": "La lectura de la semana pasada ya podía estar desviada de la referencia, y la constancia compara contra la referencia."
          },
          "option:rtg-2026:m32:aula-01:i5:c": {
            "label": "Repetir la prueba hasta que una lectura se acerque a la referencia",
            "explanation": "Repetir hasta obtener un valor conveniente oculta la desviación y deja la causa sin resolver."
          },
          "option:rtg-2026:m32:aula-01:i5:d": {
            "label": "Ajustar el equipo por mi cuenta hasta alcanzar el valor de referencia",
            "explanation": "Ajustar el equipo está fuera del papel del estudiante: describe el desvío y deja que el equipo actúe."
          }
        }
      },
      "step:rtg-2026:m32:aula-01:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Puedes distinguir qué pregunta responde cada prueba: la aceptación verifica un equipo nuevo antes de usarlo y fija los valores de referencia, la constancia compara lecturas periódicas con ellos y la prueba tras mantenimiento confirma una reparación.",
        "dialogue": {
          "lines": [
            {
              "text": "Aceptar, vigilar, reparar: tres etapas y unos valores de referencia que unen las tres."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m32:aula-02": {
      "step:rtg-2026:m32:aula-02:abertura": {
        "kind": "presentation",
        "title": "Probar el haz",
        "body": "Hoy aprenderás a explicar qué verifican en el haz de rayos X las pruebas de tensión, tiempo, rendimiento y filtración.",
        "dialogue": {
          "setting": "Sala de rayos X, con física médica",
          "lines": [
            {
              "text": "Hoy vino el físico médico a medir el haz en la sala 2. Observemos y tomemos notas."
            },
            {
              "text": "¿Medir el haz? El panel de control ya muestra los valores que elegimos."
            },
            {
              "text": "El panel muestra lo que se pidió. La prueba nos dice qué salió realmente del tubo."
            }
          ]
        }
      },
      "step:rtg-2026:m32:aula-02:conceito": {
        "kind": "presentation",
        "title": "Lo que pides frente a lo que entrega el tubo",
        "body": "En el diagrama, el haz de rayos X baja desde el tubo, atraviesa láminas de filtro y llega a un medidor sobre la mesa conectado a una pantalla. Cada prueba compara lo solicitado con lo entregado por el tubo. Tensión: la tensión entregada debe coincidir con la seleccionada. Tiempo: el tiempo medido debe coincidir con el programado. Rendimiento: radiación emitida para una carga fija. Filtración: la capa hemirreductora (CHR), espesor de aluminio que reduce la lectura a la mitad, indica si la filtración basta; las láminas de filtro permiten hallarla. Poca filtración aumenta la exposición del paciente.",
        "keyPoints": [
          "El panel de control muestra lo solicitado; el medidor muestra lo que entregó el tubo.",
          "Tensión, tiempo, rendimiento y filtración: una prueba para cada uno.",
          "Las mediciones las realiza física médica o quien designe el servicio."
        ]
      },
      "interaction:rtg-2026:m32:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda M21.05. En este modelo simplificado, ¿qué hace una capa hemirreductora (CHR) con el haz que la atraviesa?",
        "help": "¿Cuánto del haz queda después de una capa en este modelo?",
        "feedback": {
          "correct": "Exacto: en este modelo simplificado, cada capa hemirreductora transmite la mitad del haz incidente.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda M21.05. En este modelo simplificado, ¿qué hace una capa hemirreductora (CHR) con el haz que la atraviesa?",
        "options": {
          "option:rtg-2026:m32:aula-02:i1:a": {
            "label": "Deja pasar la mitad del haz incidente",
            "explanation": "Exacto: en este modelo simplificado, cada capa hemirreductora transmite la mitad del haz incidente."
          },
          "option:rtg-2026:m32:aula-02:i1:b": {
            "label": "Deja pasar una cuarta parte del haz incidente",
            "explanation": "Una cuarta parte es lo que queda tras dos capas hemirreductoras, no tras una."
          },
          "option:rtg-2026:m32:aula-02:i1:c": {
            "label": "Deja pasar todo el haz sin modificarlo",
            "explanation": "Sin atenuar el haz, la capa no serviría para verificar la filtración."
          },
          "option:rtg-2026:m32:aula-02:i1:d": {
            "label": "Bloquea por completo todo el haz de rayos X",
            "explanation": "Una capa hemirreductora reduce el haz a la mitad, no lo detiene por completo."
          }
        }
      },
      "interaction:rtg-2026:m32:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Rotula las partes del diagrama de prueba del haz tocando una tarjeta y luego el punto correspondiente.",
        "help": "Empieza arriba y sigue el recorrido del haz hacia abajo.",
        "feedback": {
          "correct": "Exacto: el haz sale del tubo, atraviesa las láminas de filtro y llega al medidor, que envía la lectura a la pantalla.",
          "incorrect": "Sigue el haz de arriba hacia abajo: qué lo emite, qué lo limita, qué lo atenúa y qué lo mide."
        },
        "prompt": "Rotula las partes del diagrama de prueba del haz tocando una tarjeta y luego el punto correspondiente.",
        "points": {
          "point:rtg-2026:m32:aula-02:i2:1": "arriba, la caja con un punto amarillo dentro",
          "point:rtg-2026:m32:aula-02:i2:2": "justo bajo la caja superior, donde se abre el haz",
          "point:rtg-2026:m32:aula-02:i2:3": "a mitad del haz, tres tiras finas en un soporte",
          "point:rtg-2026:m32:aula-02:i2:4": "sobre la mesa, el dispositivo bajo alcanzado por el haz",
          "point:rtg-2026:m32:aula-02:i2:5": "a la derecha, el visor con tres barras de distinta altura"
        },
        "labels": {
          "label:rtg-2026:m32:aula-02:i2:4": "Medidor",
          "label:rtg-2026:m32:aula-02:i2:6": "Receptor de imagen",
          "label:rtg-2026:m32:aula-02:i2:1": "Tubo de rayos X",
          "label:rtg-2026:m32:aula-02:i2:5": "Pantalla",
          "label:rtg-2026:m32:aula-02:i2:2": "Colimador",
          "label:rtg-2026:m32:aula-02:i2:3": "Láminas de filtro"
        }
      },
      "interaction:rtg-2026:m32:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada prueba del haz con lo que verifica.",
        "help": "Dos pruebas comparan lo entregado con lo programado; las otras dos evalúan emisión y calidad del haz.",
        "feedback": {
          "correct": "Cada prueba conecta un parámetro que solicitas con lo que realmente entrega el tubo.",
          "incorrect": "Revisa el concepto: tensión y tiempo comparan lo entregado con lo pedido, rendimiento mide radiación emitida y filtración usa la CHR."
        },
        "prompt": "Relaciona cada prueba del haz con lo que verifica.",
        "pairs": {
          "pair:rtg-2026:m32:aula-02:i3:1": {
            "left": "Prueba de tensión",
            "right": "La tensión entregada coincide con el valor seleccionado"
          },
          "pair:rtg-2026:m32:aula-02:i3:2": {
            "left": "Prueba de tiempo",
            "right": "El tiempo medido coincide con el tiempo programado"
          },
          "pair:rtg-2026:m32:aula-02:i3:3": {
            "left": "Prueba de rendimiento",
            "right": "Radiación emitida para una carga fija"
          },
          "pair:rtg-2026:m32:aula-02:i3:4": {
            "left": "Prueba de filtración",
            "right": "Capa hemirreductora (CHR), que indica si la filtración basta"
          }
        }
      },
      "interaction:rtg-2026:m32:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre tu papel durante una prueba del haz.",
        "help": "Pregúntate quién mide y quién ajusta.",
        "feedback": {
          "correct": "Separaste medir de ajustar y mantuviste claro cada papel.",
          "incorrect": "Revisa el concepto: el panel no reemplaza la medición y los estudiantes nunca ajustan equipos."
        },
        "prompt": "Evalúa cada afirmación sobre tu papel durante una prueba del haz.",
        "statements": {
          "statement:rtg-2026:m32:aula-02:i4:1": {
            "text": "El panel muestra lo que se pidió, y el medidor muestra lo que entregó el tubo.",
            "explanation": "Verdadero: son dos lecturas distintas, y la prueba existe para compararlas."
          },
          "statement:rtg-2026:m32:aula-02:i4:2": {
            "text": "Si el panel de control muestra el valor esperado, la prueba de tensión puede omitirse.",
            "explanation": "Falso: el panel solo muestra lo solicitado; únicamente la medición indica qué salió del tubo."
          },
          "statement:rtg-2026:m32:aula-02:i4:3": {
            "text": "El estudiante observa la prueba y registra lo que el servicio indique.",
            "explanation": "Verdadero: observar y registrar corresponden al papel del estudiante, mientras la medición es del personal designado."
          },
          "statement:rtg-2026:m32:aula-02:i4:4": {
            "text": "El estudiante puede ajustar el tubo hasta que el medidor marque el valor deseado.",
            "explanation": "Falso: ajustar equipos está fuera del papel del estudiante; describe lo que ves e infórmalo."
          }
        }
      },
      "interaction:rtg-2026:m32:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la frase usando palabras del banco.",
        "help": "Una lectura es lo que se eligió; la otra es lo que ocurrió en realidad.",
        "feedback": {
          "correct": "Exacto: el panel muestra lo solicitado y el medidor lee lo que realmente salió del tubo.",
          "incorrect": "Piensa en qué indica cada lectura: el panel refleja lo elegido y el medidor refleja lo que produjo el tubo."
        },
        "prompt": "Completa la frase usando palabras del banco.",
        "segments": [
          "En la sala 5, el panel de control muestra lo que se ",
          " y el medidor sobre la mesa lee lo que el tubo ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m32:aula-02:i5:4": "calibró",
          "token:rtg-2026:m32:aula-02:i5:2": "entregó",
          "token:rtg-2026:m32:aula-02:i5:3": "archivó",
          "token:rtg-2026:m32:aula-02:i5:5": "apagó",
          "token:rtg-2026:m32:aula-02:i5:1": "solicitó"
        }
      },
      "step:rtg-2026:m32:aula-02:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Puedes explicar qué verifica cada prueba del haz y por qué el panel de control no sustituye la medición directa. Medir y ajustar corresponden a física médica o a quien designe el servicio.",
        "dialogue": {
          "lines": [
            {
              "text": "El panel te dice lo que pedimos. La medición te dice lo que hizo el tubo en realidad."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m32:aula-03": {
      "step:rtg-2026:m32:aula-03:abertura": {
        "kind": "presentation",
        "title": "¿Coinciden la luz y el haz?",
        "body": "Hoy aprenderás a reconocer cuándo el campo luminoso y el campo de radiación no coinciden, y a quién avisar.",
        "dialogue": {
          "setting": "Sala de rayos X, prueba del colimador",
          "lines": [
            {
              "text": "Mira el rectángulo de luz sobre el receptor de imagen: esa es el área que el equipo pretende irradiar."
            },
            {
              "text": "¿Y si el haz cae un poco corrido hacia un lado? Nadie lo notaría a simple vista."
            },
            {
              "text": "Por eso hacemos una prueba de alineación: la luz y la radiación deben caer en el mismo lugar."
            }
          ]
        }
      },
      "step:rtg-2026:m32:aula-03:conceito": {
        "kind": "presentation",
        "title": "Luz y radiación en el mismo lugar",
        "body": "El campo luminoso muestra el área que pretendes irradiar. El campo de radiación es el área donde realmente incide el haz de rayos X. Una prueba de alineación verifica si ambos campos y el receptor de imagen coinciden. En el diagrama, el contorno amarillo es el campo luminoso, el rectángulo azul es el campo de radiación y las marcas blancas señalan las esquinas y el centro de la luz. Si el haz se desplaza, una franja queda iluminada sin radiación y puede cortar anatomía, mientras otra se irradia fuera de la luz sin necesidad. Los estudiantes describen lo observado y avisan al equipo.",
        "keyPoints": [
          "Campo luminoso: donde pretendes irradiar.",
          "Campo de radiación: donde realmente incide el haz.",
          "Desalineación: describir y avisar, sin ajustar."
        ]
      },
      "interaction:rtg-2026:m32:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior, las pruebas del haz comparaban lo solicitado con otra cosa. ¿Con qué?",
        "help": "El medidor sobre la mesa lee algo. ¿Qué es?",
        "feedback": {
          "correct": "Exacto: la prueba compara lo solicitado contra lo que entregó el tubo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior, las pruebas del haz comparaban lo solicitado con otra cosa. ¿Con qué?",
        "options": {
          "option:rtg-2026:m32:aula-03:i1:a": {
            "label": "Con cómo se veía la imagen en el monitor",
            "explanation": "El aspecto en pantalla no es lo que miden las pruebas del haz."
          },
          "option:rtg-2026:m32:aula-03:i1:b": {
            "label": "Con lo que sintió el paciente durante el examen",
            "explanation": "La sensación del paciente no es lo que lee un medidor de radiación."
          },
          "option:rtg-2026:m32:aula-03:i1:c": {
            "label": "Con lo que el tubo entregó en realidad, medido",
            "explanation": "Exacto: la prueba compara lo solicitado contra lo que entregó el tubo."
          },
          "option:rtg-2026:m32:aula-03:i1:d": {
            "label": "Con lo que imprimió el fabricante en el manual",
            "explanation": "El manual da especificaciones, pero la prueba compara contra la medición directa."
          }
        }
      },
      "interaction:rtg-2026:m32:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: El campo de radiación se desplazó respecto al campo luminoso. Toca la franja donde la luz marca el área, pero la radiación no llega.",
        "help": "Compara franja por franja dónde cae la luz y dónde cae la radiación.",
        "feedback": {
          "correct": "Exacto: la luz señala esa franja como parte del campo, pero el haz nunca llega hasta ella.",
          "incorrect": "No es esa región: busca la franja que tiene luz sin haz, no haz sin luz."
        },
        "prompt": "El campo de radiación se desplazó respecto al campo luminoso. Toca la franja donde la luz marca el área, pero la radiación no llega.",
        "regions": {
          "region:rtg-2026:m32:aula-03:i2:1": "Franja amarillenta a la izquierda",
          "region:rtg-2026:m32:aula-03:i2:2": "Zona oscura arriba a la derecha",
          "region:rtg-2026:m32:aula-03:i2:3": "Zona azul en el centro",
          "region:rtg-2026:m32:aula-03:i2:4": "Franja azul a la derecha",
          "region:rtg-2026:m32:aula-03:i2:5": "Zona oscura abajo a la izquierda"
        }
      },
      "interaction:rtg-2026:m32:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre lo que muestra el diagrama.",
        "help": "Compara el contorno amarillo con el rectángulo azul en el diagrama.",
        "feedback": {
          "correct": "Leíste el diagrama con claridad: separar la luz y la radiación cambia lo que queda expuesto.",
          "incorrect": "Revisa el concepto: el campo luminoso es lo que pretendes y el campo de radiación es donde incide el haz."
        },
        "prompt": "Evalúa cada afirmación sobre lo que muestra el diagrama.",
        "statements": {
          "statement:rtg-2026:m32:aula-03:i3:1": {
            "text": "El campo luminoso muestra el área que se pretende irradiar.",
            "explanation": "Verdadero: es la guía visual del equipo sobre dónde debe caer el haz."
          },
          "statement:rtg-2026:m32:aula-03:i3:2": {
            "text": "Con un campo de radiación desplazado, parte de la región solicitada puede quedar fuera del haz.",
            "explanation": "Verdadero: donde hay luz sin haz, la anatomía puede quedar cortada en la imagen."
          },
          "statement:rtg-2026:m32:aula-03:i3:3": {
            "text": "La desalineación solo importa si el campo luminoso es más pequeño que el receptor de imagen.",
            "explanation": "Falso: cualquier desplazamiento separa la luz y la radiación sin importar el tamaño del campo."
          },
          "statement:rtg-2026:m32:aula-03:i3:4": {
            "text": "En el diagrama, el haz incide en una franja que la luz no muestra.",
            "explanation": "Verdadero: a la derecha, la radiación cae fuera del contorno amarillo donde nadie la esperaba."
          }
        }
      },
      "interaction:rtg-2026:m32:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Cuando aparece una desalineación, clasifica cada acción: ¿corresponde al estudiante o al equipo responsable?",
        "help": "El estudiante observa y avisa; ajustar equipos y autorizar salas corresponde al personal designado.",
        "feedback": {
          "correct": "Dejaste describir, avisar y registrar con el estudiante, y ajustar, investigar y decidir con el equipo.",
          "incorrect": "Pregúntate en cada acción: ¿documenta lo observado, o modifica el equipo y decide el estado de la sala?"
        },
        "prompt": "Cuando aparece una desalineación, clasifica cada acción: ¿corresponde al estudiante o al equipo responsable?",
        "categories": {
          "group:rtg-2026:m32:aula-03:i4:a": "Papel del estudiante",
          "group:rtg-2026:m32:aula-03:i4:b": "Papel del equipo responsable"
        },
        "items": {
          "item:rtg-2026:m32:aula-03:i4:5": "Investigar qué causó el desplazamiento",
          "item:rtg-2026:m32:aula-03:i4:6": "Decidir si la sala continúa en servicio",
          "item:rtg-2026:m32:aula-03:i4:3": "Registrar el hallazgo según indique el servicio",
          "item:rtg-2026:m32:aula-03:i4:1": "Describir qué lado y qué franja no coinciden",
          "item:rtg-2026:m32:aula-03:i4:2": "Avisar a tu supervisión sobre lo observado",
          "item:rtg-2026:m32:aula-03:i4:4": "Ajustar el colimador hasta alinear los bordes"
        }
      },
      "interaction:rtg-2026:m32:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: En otra sala de simulación, Duda revisa contigo una imagen de prueba de alineación. Ayúdala a interpretarla y actuar.",
        "help": "Compara dónde cayó la luz con dónde incidió el haz, y recuerda quién ajusta el equipo.",
        "feedback": {
          "correct": "Bien hecho: identificaste el desplazamiento como desalineación entre luz y haz, y avisaste a la supervisión sin tocar el equipo.",
          "incorrect": "Revisa los turnos: un rectángulo desplazado respecto a las marcas indica desalineación, y los estudiantes registran y avisan sin ajustar."
        },
        "prompt": "En otra sala de simulación, Duda revisa contigo una imagen de prueba de alineación. Ayúdala a interpretarla y actuar.",
        "turns": {
          "turn:rtg-2026:m32:aula-03:i5:1": {
            "line": "Las marcas de las esquinas de la luz están en un sitio, y el rectángulo expuesto cayó corrido a un lado. ¿Qué significa eso?",
            "options": {
              "option:rtg-2026:m32:aula-03:i5:1a": {
                "label": "El haz cayó fuera del área iluminada: ambos no coinciden.",
                "reply": "Entonces un lado se irradió fuera de la luz y el otro quedó sin recibir el haz."
              },
              "option:rtg-2026:m32:aula-03:i5:1b": {
                "label": "Nada: el rectángulo expuesto suele salir algo más grande que la luz.",
                "reply": "Hmm, pero no se agrandó. Todo el rectángulo se corrió hacia un lado."
              },
              "option:rtg-2026:m32:aula-03:i5:1c": {
                "label": "Es un fallo del detector, ya que la imagen de prueba debe verse lisa.",
                "reply": "No veo ninguna línea ni mancha, solo el rectángulo descentrado."
              }
            }
          },
          "turn:rtg-2026:m32:aula-03:i5:2": {
            "line": "¿Y ahora qué hacemos? La siguiente persona de la agenda está por entrar en esta sala.",
            "options": {
              "option:rtg-2026:m32:aula-03:i5:2a": {
                "label": "Seguir con la agenda: un desvío pequeño como ese no afectará el examen.",
                "reply": "Aun así, toda una franja se irradió donde nadie podía verla con la luz."
              },
              "option:rtg-2026:m32:aula-03:i5:2b": {
                "label": "Registrar lo que vi y avisar a la supervisión antes de pasar a nadie.",
                "reply": "Voy contigo y llevo la imagen de prueba para poder mostrarla."
              },
              "option:rtg-2026:m32:aula-03:i5:2c": {
                "label": "Ajustar el colimador rápido antes de que entre la siguiente persona a la sala.",
                "reply": "Espera, nunca toqué esa calibración. ¿Tú sabes cómo hacerla?"
              }
            }
          }
        }
      },
      "step:rtg-2026:m32:aula-03:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Puedes reconocer la desalineación entre luz y radiación en el diagrama: una franja queda iluminada sin radiación y otra se irradia fuera de la luz. La describes, avisas al equipo y les dejas los ajustes.",
        "dialogue": {
          "lines": [
            {
              "text": "La luz promete un área. La prueba verifica si el haz cumple esa promesa."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m32:aula-04": {
      "step:rtg-2026:m32:aula-04:abertura": {
        "kind": "presentation",
        "title": "El detector y el monitor",
        "body": "Hoy aprenderás a detectar qué rompe la uniformidad en una imagen de prueba del detector y a revisar un patrón de monitor sin calibrarlo.",
        "dialogue": {
          "setting": "Sala de rayos X, control de calidad de rutina",
          "lines": [
            {
              "text": "Estoy haciendo la prueba del detector: un haz de rayos X uniforme sin ningún paciente delante."
            },
            {
              "text": "¿Sin paciente? ¿Eso no va a dar simplemente una imagen vacía?"
            },
            {
              "text": "Vacía, sí, y lisa. Ese es el punto: cualquier cosa que no sea lisa viene del equipo."
            }
          ]
        }
      },
      "step:rtg-2026:m32:aula-04:conceito": {
        "kind": "presentation",
        "title": "Una imagen lisa y un patrón legible",
        "body": "Una prueba de uniformidad expone el detector a un haz uniforme sin paciente; como mucho, se coloca una placa plana uniforme en el haz. La imagen debe verse lisa y pareja en toda su extensión. Cualquier línea, banda o mancha no es anatomía, y la no uniformidad puede simular u ocultar un hallazgo clínico. Los resultados se comparan con los valores de referencia. En el monitor, un patrón de prueba verifica si los extremos de grises se distinguen, si los bordes blanco y negro son nítidos y si el texto es legible con iluminación adecuada. Observas e informas; calibrar corresponde a quien designe el servicio.",
        "keyPoints": [
          "Uniformidad: haz uniforme, sin paciente, imagen lisa.",
          "Cualquier marca en una imagen uniforme proviene del equipo.",
          "Monitor: revisar el patrón, informar fallos y nunca calibrar."
        ]
      },
      "interaction:rtg-2026:m32:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior, el campo de radiación se desplazó respecto al campo luminoso. ¿Quién ajusta el colimador?",
        "help": "¿Quién ajusta el equipo y quién observa e informa?",
        "feedback": {
          "correct": "Exacto: el estudiante describe y avisa, y el equipo responsable realiza el ajuste.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior, el campo de radiación se desplazó respecto al campo luminoso. ¿Quién ajusta el colimador?",
        "options": {
          "option:rtg-2026:m32:aula-04:i1:a": {
            "label": "El estudiante, hasta que los bordes vuelvan a coincidir",
            "explanation": "Ajustar el colimador no es tarea del estudiante; los estudiantes describen lo que ven."
          },
          "option:rtg-2026:m32:aula-04:i1:b": {
            "label": "El equipo responsable del equipamiento",
            "explanation": "Exacto: el estudiante describe y avisa, y el equipo responsable realiza el ajuste."
          },
          "option:rtg-2026:m32:aula-04:i1:c": {
            "label": "El paciente, cambiando su posición en la mesa",
            "explanation": "Reposicionar al paciente no corrige dónde incide el haz."
          },
          "option:rtg-2026:m32:aula-04:i1:d": {
            "label": "Nadie: recortar la imagen lo corrige después",
            "explanation": "Recortar tras la exposición no cambia dónde ya incidió el haz."
          }
        }
      },
      "interaction:rtg-2026:m32:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: Este diagrama de tórax incluye tres marcas del equipo. En una prueba de uniformidad sin paciente no hay anatomía. Toca la región que pertenece al cuerpo, no al equipo.",
        "help": "¿Qué rasgo aparece solo cuando hay un cuerpo en la trayectoria del haz?",
        "feedback": {
          "correct": "Exacto: esa región oscura es pulmón, que desaparece sin paciente; las demás marcas no provienen del cuerpo.",
          "incorrect": "Esa marca no depende de un paciente: busca la región que solo existe cuando hay un cuerpo en el haz."
        },
        "prompt": "Este diagrama de tórax incluye tres marcas del equipo. En una prueba de uniformidad sin paciente no hay anatomía. Toca la región que pertenece al cuerpo, no al equipo.",
        "regions": {
          "region:rtg-2026:m32:aula-04:i2:1": "Línea fina arriba a la derecha",
          "region:rtg-2026:m32:aula-04:i2:2": "Bandas brillantes en el borde izquierdo",
          "region:rtg-2026:m32:aula-04:i2:3": "Zona oscura en el centro, a la derecha",
          "region:rtg-2026:m32:aula-04:i2:4": "Contorno tenue abajo a la derecha"
        }
      },
      "interaction:rtg-2026:m32:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: Selecciona todo lo que corresponde a una prueba de uniformidad del detector.",
        "help": "Piensa en qué permite detectar un fallo del detector y qué queda fuera del papel del estudiante.",
        "feedback": {
          "correct": "Elegiste los tres pilares de la prueba y dejaste fuera todo lo que la arruina o sale de tu papel.",
          "incorrect": "Revisa el concepto: usa haz uniforme sin paciente, espera imagen lisa, compara con la referencia y nunca ajustes equipos."
        },
        "prompt": "Selecciona todo lo que corresponde a una prueba de uniformidad del detector.",
        "options": {
          "option:rtg-2026:m32:aula-04:i3:a": {
            "label": "Dejar una llave u otro objeto sobre el detector al exponer",
            "explanation": "Un objeto en el haz rompe la uniformidad por sí solo y arruina la prueba."
          },
          "option:rtg-2026:m32:aula-04:i3:b": {
            "label": "Exponer el detector a un haz uniforme sin paciente",
            "explanation": "La prueba requiere un haz parejo para que la imagen sea lisa si el detector está bien."
          },
          "option:rtg-2026:m32:aula-04:i3:c": {
            "label": "Esperar una imagen lisa y pareja en todo el campo",
            "explanation": "Una exposición uniforme debe producir una imagen muy pareja de borde a borde."
          },
          "option:rtg-2026:m32:aula-04:i3:d": {
            "label": "Borrar la imagen si sale una banda para no anotarla",
            "explanation": "Borrar oculta el fallo: toda banda debe describirse, registrarse e informarse."
          },
          "option:rtg-2026:m32:aula-04:i3:e": {
            "label": "Comparar el resultado con los valores de referencia",
            "explanation": "Comparar con los valores de referencia revela si el detector cambió con el tiempo."
          },
          "option:rtg-2026:m32:aula-04:i3:f": {
            "label": "Recalibrar el detector por tu cuenta si sale una mancha",
            "explanation": "Ajustar el detector está fuera del papel del estudiante: describe la mancha y avisa al equipo."
          }
        }
      },
      "interaction:rtg-2026:m32:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Caio realiza controles de calidad de rutina contigo. Ayúdalo a gestionar el informe.",
        "help": "En ambas situaciones, el papel del estudiante es describir y avisar.",
        "feedback": {
          "correct": "Bien hecho: describiste e informaste en ambos casos sin limpiar, borrar ni calibrar.",
          "incorrect": "Revisa los turnos: ni la banda ni la borrosidad se resuelven por cuenta propia; describe lo visto y avisa."
        },
        "prompt": "Caio realiza controles de calidad de rutina contigo. Ayúdalo a gestionar el informe.",
        "turns": {
          "turn:rtg-2026:m32:aula-04:i4:1": {
            "line": "En la imagen de uniformidad aparece una banda más brillante a un lado. Seguro es solo polvo. ¿Qué hacemos?",
            "options": {
              "option:rtg-2026:m32:aula-04:i4:1a": {
                "label": "Describir dónde está la banda y avisar al físico médico.",
                "reply": "Anotaré el lado y la forma de la banda y contactaré al físico médico ahora."
              },
              "option:rtg-2026:m32:aula-04:i4:1b": {
                "label": "Limpiar el detector con un paño y repetir la exposición de inmediato.",
                "reply": "Voy por un paño entonces, y veremos si la banda desaparece en el próximo disparo."
              },
              "option:rtg-2026:m32:aula-04:i4:1c": {
                "label": "Borrar la imagen: con polvo en el detector, esta prueba ni cuenta.",
                "reply": "La borro entonces y seguimos adelante sin registrar nada al respecto."
              }
            }
          },
          "turn:rtg-2026:m32:aula-04:i4:2": {
            "line": "En el patrón de prueba del monitor, los bordes entre blanco y negro se ven borrosos. ¿Puedo revisar una imagen ahí?",
            "options": {
              "option:rtg-2026:m32:aula-04:i4:2a": {
                "label": "Subir el brillo del monitor hasta que la borrosidad desaparezca de la pantalla.",
                "reply": "Ajustaré el brillo ahora mismo para ver si así se aclara."
              },
              "option:rtg-2026:m32:aula-04:i4:2b": {
                "label": "Seguir revisando así y compensarlo ajustando la ventana en la estación.",
                "reply": "De acuerdo, seguiré usándolo y ajustaré el ancho y el nivel de ventana."
              },
              "option:rtg-2026:m32:aula-04:i4:2c": {
                "label": "Describir lo que vi y avisar a quien designe el servicio.",
                "reply": "Anotaré la borrosidad en los bordes y llamaré a la persona designada para el monitor."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m32:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: En otra sala de simulación, evalúa cada afirmación sobre el patrón de prueba del monitor.",
        "help": "¿Qué verifica el patrón de prueba y quién realiza la calibración?",
        "feedback": {
          "correct": "Mantuviste la revisión del monitor enfocada en observar e informar, sin calibrar.",
          "incorrect": "Revisa el concepto: el patrón comprueba extremos de grises, bordes nítidos y texto legible, mientras otra persona calibra."
        },
        "prompt": "En otra sala de simulación, evalúa cada afirmación sobre el patrón de prueba del monitor.",
        "statements": {
          "statement:rtg-2026:m32:aula-04:i5:1": {
            "text": "El patrón verifica si los bordes entre blanco y negro se separan con nitidez sin borrosidad.",
            "explanation": "Verdadero: las transiciones borrosas entre blanco y negro son un hallazgo que debe informarse."
          },
          "statement:rtg-2026:m32:aula-04:i5:2": {
            "text": "El texto del patrón de prueba debe permanecer legible en la pantalla.",
            "explanation": "Verdadero: un texto ilegible indica que la pantalla no reproduce el detalle como corresponde."
          },
          "statement:rtg-2026:m32:aula-04:i5:3": {
            "text": "Si el patrón de prueba falla, el estudiante calibra el monitor en el momento.",
            "explanation": "Falso: la calibración corresponde a quien designe el servicio; los estudiantes observan e informan."
          },
          "statement:rtg-2026:m32:aula-04:i5:4": {
            "text": "Si el cuadro casi negro se confunde con el fondo negro, el patrón falló.",
            "explanation": "Verdadero: el patrón verifica que los extremos de la escala de grises se distingan, y ese tono desapareció."
          }
        }
      },
      "step:rtg-2026:m32:aula-04:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Sabes que sin un objeto en el haz, una imagen de prueba del detector debe ser lisa y cualquier marca proviene del equipo. En un monitor, revisas el patrón de prueba, informas lo que falla y dejas la calibración al personal designado.",
        "dialogue": {
          "lines": [
            {
              "text": "Una imagen lisa y un patrón legible. Todo lo que salga de ahí, lo describes y lo escalas."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m32:aula-05": {
      "step:rtg-2026:m32:aula-05:abertura": {
        "kind": "presentation",
        "title": "Niveles de referencia para diagnóstico",
        "body": "Hoy aprenderás a explicar qué es un nivel de referencia para diagnóstico (NRD) y qué no es.",
        "dialogue": {
          "setting": "Sala de reuniones del servicio, con el físico médico",
          "lines": [
            {
              "text": "El servicio comparó el valor típico de cada sala para el mismo examen. Echen un vistazo al gráfico."
            },
            {
              "text": "¿Entonces la barra más alta es la sala que lo hace mal? ¿Y qué pasa con un paciente que superó la línea?"
            },
            {
              "text": "Espera, Duda. Veamos qué responde este gráfico y qué no responde."
            }
          ]
        }
      },
      "step:rtg-2026:m32:aula-05:conceito": {
        "kind": "presentation",
        "title": "Una referencia para comparar salas",
        "body": "Un nivel de referencia para diagnóstico (NRD) ayuda a optimizar la protección radiológica en imagen médica. Se compara el valor típico de una sala o servicio, su mediana, en un examen estándar frente al NRD, nunca la dosis de un solo paciente. Un NRD no es un límite de dosis ni divide buenas y malas prácticas. En un estudio de radiografía, el valor típico de cada servicio fue su mediana de producto dosis-área (DAP). En el gráfico, cada barra representa una sala y su altura muestra el valor típico. La línea punteada deja tres cuartas partes debajo, y los valores por encima inician una investigación de causas.",
        "keyPoints": [
          "Compara el valor típico de una sala, nunca la dosis de un solo paciente.",
          "No es un límite de dosis.",
          "Por encima de la línea: investigar causas sin buscar culpables."
        ]
      },
      "interaction:rtg-2026:m32:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda M21.04. ¿Qué indicador del equipo multiplica la radiación del haz por el área del campo irradiado?",
        "help": "¿Qué indicador de dosis del equipo incluye el área del campo en su cálculo?",
        "feedback": {
          "correct": "Exacto: el producto dosis-área (DAP) combina la radiación del haz con el área del campo irradiado.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda M21.04. ¿Qué indicador del equipo multiplica la radiación del haz por el área del campo irradiado?",
        "options": {
          "option:rtg-2026:m32:aula-05:i1:a": {
            "label": "El dosímetro de control",
            "explanation": "El dosímetro de control registra la radiación de fondo, no el campo de rayos X."
          },
          "option:rtg-2026:m32:aula-05:i1:b": {
            "label": "La capa hemirreductora",
            "explanation": "La capa hemirreductora refleja la filtración del haz, no el área del campo."
          },
          "option:rtg-2026:m32:aula-05:i1:c": {
            "label": "El valor de píxel",
            "explanation": "Los valores de píxel pertenecen a la imagen digital, no al haz."
          },
          "option:rtg-2026:m32:aula-05:i1:d": {
            "label": "El producto dosis-área",
            "explanation": "Exacto: el producto dosis-área (DAP) combina la radiación del haz con el área del campo irradiado."
          }
        }
      },
      "interaction:rtg-2026:m32:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Rotula el gráfico: cada barra es el valor típico de una sala. Toca una tarjeta y luego el punto correspondiente.",
        "help": "Empieza por la línea punteada y el color de las barras que la superan.",
        "feedback": {
          "correct": "Exacto: la línea es el nivel de referencia y las barras son salas, no pacientes individuales ni un límite de dosis.",
          "incorrect": "Al menos una etiqueta está mal ubicada: la línea es una referencia de comparación y cada barra representa una sala."
        },
        "prompt": "Rotula el gráfico: cada barra es el valor típico de una sala. Toca una tarjeta y luego el punto correspondiente.",
        "points": {
          "point:rtg-2026:m32:aula-05:i2:1": "la línea punteada horizontal que cruza el gráfico",
          "point:rtg-2026:m32:aula-05:i2:2": "las tres barras amarillas del lado derecho",
          "point:rtg-2026:m32:aula-05:i2:3": "las barras azules del centro debajo de la línea",
          "point:rtg-2026:m32:aula-05:i2:4": "la primera barra a la izquierda, la más corta"
        },
        "labels": {
          "label:rtg-2026:m32:aula-05:i2:5": "Límite de dosis",
          "label:rtg-2026:m32:aula-05:i2:4": "Valor típico más bajo",
          "label:rtg-2026:m32:aula-05:i2:1": "Nivel de referencia",
          "label:rtg-2026:m32:aula-05:i2:2": "Salas sobre el nivel",
          "label:rtg-2026:m32:aula-05:i2:3": "Salas bajo el nivel",
          "label:rtg-2026:m32:aula-05:i2:6": "Dosis de un solo paciente"
        }
      },
      "interaction:rtg-2026:m32:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre un nivel de referencia para diagnóstico (NRD).",
        "help": "¿Qué se compara contra la línea: un paciente o una sala?",
        "feedback": {
          "correct": "Mantuviste claro el NRD como una referencia por sala, no como un límite ni un juicio sobre un paciente individual.",
          "incorrect": "Revisa el concepto: un NRD compara valores típicos de salas, no es un límite de dosis y no aplica a un solo paciente."
        },
        "prompt": "Evalúa cada afirmación sobre un nivel de referencia para diagnóstico (NRD).",
        "statements": {
          "statement:rtg-2026:m32:aula-05:i3:1": {
            "text": "Un NRD es un límite estricto de dosis que ninguna sala puede superar jamás.",
            "explanation": "Falso: no es un límite de dosis; es una referencia para investigación y optimización."
          },
          "statement:rtg-2026:m32:aula-05:i3:2": {
            "text": "El valor comparado es el valor típico de una sala en un examen estándar.",
            "explanation": "Verdadero: se compara la mediana de una sala o servicio, no el valor de un paciente individual."
          },
          "statement:rtg-2026:m32:aula-05:i3:3": {
            "text": "Un NRD se usa para juzgar si la dosis de un paciente individual fue adecuada.",
            "explanation": "Falso: un NRD no se aplica a un paciente individual."
          },
          "statement:rtg-2026:m32:aula-05:i3:4": {
            "text": "Una sala ubicada por encima de la línea es una señal para investigar las causas.",
            "explanation": "Verdadero: por encima de la línea, el equipo investiga qué explica ese valor sin asumir culpa."
          }
        }
      },
      "interaction:rtg-2026:m32:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ronda rápida: Marca verdadero o falso para cada afirmación sobre los niveles de referencia para diagnóstico.",
        "help": "Lee cada afirmación con atención: ¿habla de salas o de un paciente?",
        "feedback": {
          "correct": "Buen ritmo: separaste qué es un NRD de lo que no es durante toda la ronda.",
          "incorrect": "Revisa las afirmaciones: un NRD compara salas, no es un límite de dosis y no aplica a un solo paciente."
        },
        "prompt": "Marca verdadero o falso para cada afirmación sobre los niveles de referencia para diagnóstico.",
        "statements": {
          "statement:rtg-2026:m32:aula-05:i4:1": {
            "text": "Un NRD ayuda a optimizar la protección radiológica en la exposición médica.",
            "explanation": "Es una herramienta que apoya la optimización, no un fin en sí mismo."
          },
          "statement:rtg-2026:m32:aula-05:i4:2": {
            "text": "Todo paciente individual debe quedar por debajo del nivel de referencia para diagnóstico.",
            "explanation": "Un NRD no aplica a pacientes individuales; compara valores típicos de salas."
          },
          "statement:rtg-2026:m32:aula-05:i4:3": {
            "text": "En este gráfico, la línea deja tres cuartas partes de las salas por debajo.",
            "explanation": "Nueve de las doce barras quedan bajo la línea: tres cuartas partes del grupo."
          },
          "statement:rtg-2026:m32:aula-05:i4:4": {
            "text": "Estar por debajo de la línea demuestra que un servicio ofrece buena calidad de imagen.",
            "explanation": "Un NRD no separa buena y mala práctica; estar debajo no demuestra calidad."
          },
          "statement:rtg-2026:m32:aula-05:i4:5": {
            "text": "La línea se usa para decidir si un paciente necesita repetir un examen.",
            "explanation": "La línea es una referencia del servicio y nunca decide un examen individual."
          },
          "statement:rtg-2026:m32:aula-05:i4:6": {
            "text": "Por encima de la línea, el servicio investiga qué origina la diferencia.",
            "explanation": "Un NRD funciona como nivel de investigación: superarlo motiva a revisar causas."
          },
          "statement:rtg-2026:m32:aula-05:i4:7": {
            "text": "El valor de cada sala es la mediana de muchos exámenes, no una sola exposición.",
            "explanation": "Usar la mediana de muchos exámenes evita distorsiones por pocas lecturas extremas."
          }
        }
      },
      "interaction:rtg-2026:m32:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda vio el gráfico del servicio y volvió llena de preguntas. Ayuda a guiar la conversación.",
        "help": "Piensa en qué compara un NRD y qué no puede decirte.",
        "feedback": {
          "correct": "Bien hecho: los valores por encima de la línea motivan una investigación, y un NRD nunca responde por un paciente individual.",
          "incorrect": "Revisa los turnos: un NRD no es un límite, no demuestra error y no aplica a un solo paciente."
        },
        "prompt": "Duda vio el gráfico del servicio y volvió llena de preguntas. Ayuda a guiar la conversación.",
        "turns": {
          "turn:rtg-2026:m32:aula-05:i5:1": {
            "line": "Mi sala quedó por encima de la línea en este examen. ¿Significa que estoy haciendo algo mal?",
            "options": {
              "option:rtg-2026:m32:aula-05:i5:1a": {
                "label": "No necesariamente: por encima de la línea, el equipo investiga causas.",
                "reply": "Ah, entonces el objetivo es entender qué explica el valor, no señalar culpables."
              },
              "option:rtg-2026:m32:aula-05:i5:1b": {
                "label": "Sí: pasar la línea significa que la sala rompió un límite y debe cerrar.",
                "reply": "Vaya, ¿entonces debo avisar que la sala queda prohibida para exámenes?"
              },
              "option:rtg-2026:m32:aula-05:i5:1c": {
                "label": "No: la línea solo aplica a pacientes más grandes, no a tu sala de imagen.",
                "reply": "Hmm, ¿entonces la línea solo depende de la contextura de las personas?"
              }
            }
          },
          "turn:rtg-2026:m32:aula-05:i5:2": {
            "line": "Un familiar preguntó si el paciente de hoy superó el nivel de referencia. ¿Qué le digo?",
            "options": {
              "option:rtg-2026:m32:aula-05:i5:2a": {
                "label": "Que sí lo superó, ya que toda la sala está por encima de la línea en esto.",
                "reply": "Le diré entonces que el paciente de hoy superó el nivel."
              },
              "option:rtg-2026:m32:aula-05:i5:2b": {
                "label": "Que ese nivel no aplica a un paciente y el equipo puede responderle.",
                "reply": "Entendido: el nivel es para el servicio, y pasaré su pregunta al equipo."
              },
              "option:rtg-2026:m32:aula-05:i5:2c": {
                "label": "Que quedó por debajo, pues el paciente tiene contextura estándar y eso basta.",
                "reply": "¿Entonces puedo tranquilizarla basándome solo en el tamaño del paciente?"
              }
            }
          }
        }
      },
      "step:rtg-2026:m32:aula-05:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Puedes explicar que un nivel de referencia para diagnóstico ayuda a optimizar la protección comparando el valor típico de una sala con otras, y que no es un límite de dosis ni una regla para un paciente individual. Por encima de la línea, el equipo investiga.",
        "dialogue": {
          "lines": [
            {
              "text": "La línea compara salas. No dice nada sobre el paciente individual de hoy."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m32:aula-06": {
      "step:rtg-2026:m32:aula-06:abertura": {
        "kind": "presentation",
        "title": "Cuando falla una prueba",
        "body": "Hoy aprenderás a registrar una prueba fuera de rango, avisar al equipo y seguir las normas del servicio sin tocar ajustes del equipo.",
        "dialogue": {
          "setting": "Sala de rayos X, inicio del turno",
          "lines": [
            {
              "text": "La prueba de constancia de hoy salió fuera del rango en la hoja de registro. El primer paciente de la agenda ya llegó."
            },
            {
              "text": "¿Repito la prueba hasta que pase para no atrasar la agenda?"
            },
            {
              "text": "Piensa en qué puede decidir cada persona aquí y qué solo tú puedes reportar."
            }
          ]
        }
      },
      "step:rtg-2026:m32:aula-06:conceito": {
        "kind": "presentation",
        "title": "Registrar, avisar, seguir la norma",
        "body": "Cuando una prueba cae fuera de especificación, documenta lo observado en el registro que exige el servicio: qué prueba se hizo, el valor medido, el valor de referencia y la fecha. Luego avisa a tu supervisión o a quien responda por el equipo. El servicio define si un equipo sale de uso, cuándo y quién lo decide; los estudiantes nunca autorizan una sala ni ajustan equipos. El equipo responsable investiga la causa y el servicio técnico repara. Tras reparar, la prueba se repite y se registra. Ante cualquier duda, detente y pide apoyo.",
        "keyPoints": [
          "Registra lo que viste y avisa; las reparaciones corresponden al equipo.",
          "El servicio define la norma para sacar un equipo de uso.",
          "Repetir la prueba tras la reparación cierra el ciclo."
        ]
      },
      "interaction:rtg-2026:m32:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la lección de prueba del haz. El panel pidió un valor, pero el medidor mostró otro. ¿Qué sugiere eso?",
        "help": "¿Qué dos cosas compara la prueba: el panel y qué más?",
        "feedback": {
          "correct": "Exacto: la prueba compara lo pedido con lo entregado, y cualquier diferencia se informa al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la lección de prueba del haz. El panel pidió un valor, pero el medidor mostró otro. ¿Qué sugiere eso?",
        "options": {
          "option:rtg-2026:m32:aula-06:i1:a": {
            "label": "El medidor siempre varía un poco, así que solo cuenta el panel",
            "explanation": "El panel muestra lo solicitado, mientras la medición indica qué salió del tubo."
          },
          "option:rtg-2026:m32:aula-06:i1:b": {
            "label": "El tubo entregó algo distinto, y el equipo debe saberlo",
            "explanation": "Exacto: la prueba compara lo pedido con lo entregado, y cualquier diferencia se informa al equipo."
          },
          "option:rtg-2026:m32:aula-06:i1:c": {
            "label": "El próximo paciente recibirá el promedio de ambos valores",
            "explanation": "No existe un promedio entre lo pedido y lo emitido: importa lo que el tubo entrega realmente."
          },
          "option:rtg-2026:m32:aula-06:i1:d": {
            "label": "Nada: los valores distintos son habituales y no se registran",
            "explanation": "Una diferencia entre lo pedido y lo entregado es justo lo que la prueba busca detectar y registrar."
          }
        }
      },
      "interaction:rtg-2026:m32:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: El servicio técnico usó la llave hoy para reparar el equipo. Toca el marcador de prueba que confirma si la reparación resolvió el fallo.",
        "help": "Encuentra el marcador que aparece justo después de la reparación en la línea de tiempo.",
        "feedback": {
          "correct": "Exacto: el marcador justo después de la llave es la prueba que verifica que el problema quedó resuelto.",
          "incorrect": "Esa no es la prueba tras reparación: busca el marcador ubicado inmediatamente después de la llave."
        },
        "prompt": "El servicio técnico usó la llave hoy para reparar el equipo. Toca el marcador de prueba que confirma si la reparación resolvió el fallo.",
        "regions": {
          "region:rtg-2026:m32:aula-06:i2:1": "Círculo amarillo grande",
          "region:rtg-2026:m32:aula-06:i2:2": "Círculos azules pequeños",
          "region:rtg-2026:m32:aula-06:i2:3": "Llave",
          "region:rtg-2026:m32:aula-06:i2:4": "Círculo cian mediano"
        }
      },
      "interaction:rtg-2026:m32:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: Selecciona todo lo que corresponde incluir en el registro de una prueba fuera de rango.",
        "help": "¿Qué necesita el equipo en un registro para entender la desviación sin inventar datos?",
        "feedback": {
          "correct": "Registraste lo medido, observado e informado, dejando fuera suposiciones y cifras alteradas.",
          "incorrect": "Revisa el concepto: registra lo realmente medido y observado, nunca valores alterados ni causas supuestas."
        },
        "prompt": "Selecciona todo lo que corresponde incluir en el registro de una prueba fuera de rango.",
        "options": {
          "option:rtg-2026:m32:aula-06:i3:a": {
            "label": "Un valor modificado para que encaje dentro del rango",
            "explanation": "Registrar un valor que nunca se midió falsifica el registro y borra la desviación."
          },
          "option:rtg-2026:m32:aula-06:i3:b": {
            "label": "Qué prueba se realizó y en qué fecha",
            "explanation": "Sin el nombre de la prueba y la fecha, el equipo no puede situar la desviación en el tiempo."
          },
          "option:rtg-2026:m32:aula-06:i3:c": {
            "label": "El valor medido y el valor de referencia",
            "explanation": "Ver ambos valores juntos muestra al equipo qué tan grande es la desviación."
          },
          "option:rtg-2026:m32:aula-06:i3:d": {
            "label": "Tu suposición sobre la causa, escrita como un hecho",
            "explanation": "El equipo investiga la causa; anotar una suposición como hecho genera confusión."
          },
          "option:rtg-2026:m32:aula-06:i3:e": {
            "label": "Lo que observaste y a quién avisaste",
            "explanation": "Registrar a quién se avisó confirma que el hallazgo llegó a quienes deciden."
          },
          "option:rtg-2026:m32:aula-06:i3:f": {
            "label": "La prueba repetida tras la reparación, una vez hecha",
            "explanation": "La prueba tras mantenimiento cierra el ciclo y confirma que el problema quedó resuelto."
          }
        }
      },
      "interaction:rtg-2026:m32:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Caio y tú tienen una prueba fuera de rango y un paciente esperando. Ayúdalo a seguir los pasos.",
        "help": "En los tres pasos, decidir el estado de la sala no corresponde al estudiante.",
        "feedback": {
          "correct": "Bien hecho: buscar a quien cubre el turno, registrar las lecturas reales y esperar la prueba de confirmación y la autorización.",
          "incorrect": "Revisa los turnos: los estudiantes no repiten hasta aprobar, no alteran registros ni autorizan el uso de salas."
        },
        "prompt": "Caio y tú tienen una prueba fuera de rango y un paciente esperando. Ayúdalo a seguir los pasos.",
        "turns": {
          "turn:rtg-2026:m32:aula-06:i4:1": {
            "line": "La supervisora salió y no contesta el teléfono. El primer paciente ya llegó. ¿Lo hago pasar?",
            "options": {
              "option:rtg-2026:m32:aula-06:i4:1a": {
                "label": "Hazlo pasar: sin la supervisora presente, nosotros dos tomamos la decisión.",
                "reply": "De acuerdo entonces, lo haré pasar y seguiremos avanzando con la agenda."
              },
              "option:rtg-2026:m32:aula-06:i4:1b": {
                "label": "Primero, averigua quién cubre la sala mientras ella no está.",
                "reply": "Tiene sentido: debe haber alguien designado. Revisaré la lista del turno."
              },
              "option:rtg-2026:m32:aula-06:i4:1c": {
                "label": "Repite la prueba hasta que el valor vuelva al rango y luego hazlo pasar.",
                "reply": "¿Entonces puedo repetirla hasta que aparezca un número mejor?"
              }
            }
          },
          "turn:rtg-2026:m32:aula-06:i4:2": {
            "line": "La supervisora pidió servicio técnico. ¿Qué debo anotar en el registro?",
            "options": {
              "option:rtg-2026:m32:aula-06:i4:2a": {
                "label": "Solo el valor esperado, para que la hoja de control quede limpia y ordenada.",
                "reply": "Anotaré el valor esperado entonces y dejaré fuera el valor real."
              },
              "option:rtg-2026:m32:aula-06:i4:2b": {
                "label": "Solo anota que la prueba pasó al segundo intento y omite el resto de datos.",
                "reply": "Registraré que pasó al repetirla entonces y cerraré la hoja."
              },
              "option:rtg-2026:m32:aula-06:i4:2c": {
                "label": "La prueba, el valor medido, la referencia, la fecha y a quién se avisó.",
                "reply": "Anotaré todo eso ahora y dejaré espacio para la prueba tras reparación."
              }
            }
          },
          "turn:rtg-2026:m32:aula-06:i4:3": {
            "line": "El servicio técnico terminó la reparación. ¿El equipo ya puede atender pacientes?",
            "options": {
              "option:rtg-2026:m32:aula-06:i4:3a": {
                "label": "Sí, siempre que el equipo se vea normal a simple vista, igual que antes.",
                "reply": "Haré pasar al primer paciente entonces, ya que todo se ve normal."
              },
              "option:rtg-2026:m32:aula-06:i4:3b": {
                "label": "Solo tras la prueba de confirmación y la autorización del servicio.",
                "reply": "De acuerdo: esperaré la prueba y la autorización de quien designe el servicio."
              },
              "option:rtg-2026:m32:aula-06:i4:3c": {
                "label": "Sí, porque el servicio técnico ya vino y terminó todo su trabajo.",
                "reply": "Volveré a abrir la sala entonces, pues el servicio técnico ya pasó."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m32:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: En otro servicio de la simulación, evalúa cada afirmación sobre una prueba fallida.",
        "help": "¿Qué puede hacer el estudiante y qué solo decide el personal designado?",
        "feedback": {
          "correct": "Mantuviste claros los papeles del estudiante, el servicio y el equipo en un entorno nuevo.",
          "incorrect": "Revisa el concepto: los estudiantes registran y avisan, mientras el personal designado decide sobre la sala."
        },
        "prompt": "En otro servicio de la simulación, evalúa cada afirmación sobre una prueba fallida.",
        "statements": {
          "statement:rtg-2026:m32:aula-06:i5:1": {
            "text": "Si la lectura parece cercana al estándar, el estudiante puede autorizar la sala.",
            "explanation": "Falso: autorizar una sala corresponde a quien designe el servicio, sin importar cuán cerca esté el valor."
          },
          "statement:rtg-2026:m32:aula-06:i5:2": {
            "text": "Después de la reparación, la prueba se repite y el resultado se anota en el registro.",
            "explanation": "Verdadero: repetir la prueba confirma que el fallo se resolvió y queda en el registro."
          },
          "statement:rtg-2026:m32:aula-06:i5:3": {
            "text": "Quien designe el servicio decide si un equipo sale de uso.",
            "explanation": "Verdadero: el servicio fija la norma y designa quién decide; los estudiantes avisan."
          },
          "statement:rtg-2026:m32:aula-06:i5:4": {
            "text": "Un compañero puede borrar una lectura fuera de rango porque solo fue un mal día.",
            "explanation": "Falso: la lectura permanece en el registro y la analiza el equipo, no quien midió."
          }
        }
      },
      "step:rtg-2026:m32:aula-06:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Puedes documentar una prueba fuera de rango con lo medido, observado e informado, y seguir las normas del servicio. Autorizar la sala y ajustar el equipo corresponden al personal designado, y repetir la prueba cierra el ciclo.",
        "dialogue": {
          "lines": [
            {
              "text": "Registrar, avisar y esperar la decisión: así es como las pruebas cumplen su función de proteger a los pacientes."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m32:aula-01:c1": {
      "prompt": "Un servicio quiere saber si el desempeño de un equipo de rayos X cambió desde que fue aceptado. ¿Qué prueba responde esa pregunta?",
      "options": {
        "option:rtg-2026:m32:aula-01:c1:a": "Una prueba de aceptación, repetida en cada turno",
        "option:rtg-2026:m32:aula-01:c1:b": "Una prueba de constancia, comparada con la referencia",
        "option:rtg-2026:m32:aula-01:c1:c": "Una prueba tras mantenimiento, hecha cada mes",
        "option:rtg-2026:m32:aula-01:c1:d": "Ninguna: si no hay quejas, el desempeño sigue igual"
      },
      "feedback": {
        "correct": "Exacto: la constancia repite mediciones y las compara con los valores de referencia iniciales.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m32:aula-01:c2": {
      "prompt": "El servicio técnico acaba de recalibrar el detector en una sala de simulación. ¿Qué pregunta responde la prueba que se hace ahora?",
      "options": {
        "option:rtg-2026:m32:aula-01:c2:a": "¿Es el equipo nuevo y seguro para el primer uso clínico?",
        "option:rtg-2026:m32:aula-01:c2:b": "¿Debe cambiarse el valor de referencia por uno nuevo?",
        "option:rtg-2026:m32:aula-01:c2:c": "¿Está completa la hoja de registro de control de calidad?",
        "option:rtg-2026:m32:aula-01:c2:d": "¿Quedó resuelto el fallo que motivó el mantenimiento?"
      },
      "feedback": {
        "correct": "Exacto: la prueba tras mantenimiento confirma si el problema fue solucionado.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m32:aula-02:c1": {
      "prompt": "¿Qué prueba verifica si la duración real de la exposición coincide con el tiempo seleccionado en la consola?",
      "options": {
        "option:rtg-2026:m32:aula-02:c1:a": "La prueba de tiempo",
        "option:rtg-2026:m32:aula-02:c1:b": "La prueba de tensión",
        "option:rtg-2026:m32:aula-02:c1:c": "La prueba de rendimiento",
        "option:rtg-2026:m32:aula-02:c1:d": "La prueba de filtración"
      },
      "feedback": {
        "correct": "Exacto: la prueba de tiempo compara la duración medida con el tiempo programado.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m32:aula-02:c2": {
      "prompt": "Un compañero dice que si el panel de control muestra el valor correcto, la prueba de filtración sobra. ¿Qué respondes?",
      "options": {
        "option:rtg-2026:m32:aula-02:c2:a": "Tiene razón: el panel ya resume todo sobre el haz",
        "option:rtg-2026:m32:aula-02:c2:b": "La filtración solo cambia la imagen y no afecta al paciente",
        "option:rtg-2026:m32:aula-02:c2:c": "El panel no muestra filtración; solo la medición directa la verifica",
        "option:rtg-2026:m32:aula-02:c2:d": "La prueba de filtración solo importa cuando el equipo es nuevo"
      },
      "feedback": {
        "correct": "Exacto: la filtración no se lee en el panel, y una filtración insuficiente aumenta la exposición del paciente.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m32:aula-03:c1": {
      "prompt": "En una prueba de alineación, ¿qué representa el campo luminoso?",
      "options": {
        "option:rtg-2026:m32:aula-03:c1:a": "El área donde realmente incidió el haz de rayos X",
        "option:rtg-2026:m32:aula-03:c1:b": "El área del detector que almacena la imagen",
        "option:rtg-2026:m32:aula-03:c1:c": "El área que se pretende irradiar",
        "option:rtg-2026:m32:aula-03:c1:d": "La dosis que recibe el paciente"
      },
      "feedback": {
        "correct": "Exacto: es la guía del equipo sobre dónde debe caer el haz.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m32:aula-03:c2": {
      "prompt": "En el diagrama, el campo de radiación está desplazado respecto al campo luminoso. ¿Qué consecuencia coincide con lo mostrado?",
      "options": {
        "option:rtg-2026:m32:aula-03:c2:a": "Parte del área solicitada queda sin haz y otra cae fuera de la luz",
        "option:rtg-2026:m32:aula-03:c2:b": "La imagen siempre mejora porque el campo más ancho capta más anatomía",
        "option:rtg-2026:m32:aula-03:c2:c": "Nada cambia porque ambos campos conservan exactamente las mismas medidas",
        "option:rtg-2026:m32:aula-03:c2:d": "La radiación dispersa deja de producirse en la sala durante la exposición"
      },
      "feedback": {
        "correct": "Exacto: el desplazamiento deja una franja solo iluminada y otra irradiada fuera de la luz.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m32:aula-04:c1": {
      "prompt": "¿Cómo debe verse la imagen de una prueba de uniformidad del detector?",
      "options": {
        "option:rtg-2026:m32:aula-04:c1:a": "Con los pulmones y costillas de un paciente adulto estándar",
        "option:rtg-2026:m32:aula-04:c1:b": "Con una banda brillante repetida en cada columna de píxeles",
        "option:rtg-2026:m32:aula-04:c1:c": "Con un degradado suave que se desvanece del centro a los bordes",
        "option:rtg-2026:m32:aula-04:c1:d": "Como una imagen lisa y pareja en toda la superficie"
      },
      "feedback": {
        "correct": "Exacto: sin objetos en la trayectoria, la imagen debe verse pareja en toda el área.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m32:aula-04:c2": {
      "prompt": "¿Por qué una banda brillante en una imagen de uniformidad merece atención aunque no hubiera paciente?",
      "options": {
        "option:rtg-2026:m32:aula-04:c2:a": "Porque la prueba solo aprueba si la imagen final se ve estética",
        "option:rtg-2026:m32:aula-04:c2:b": "Porque podría simular u ocultar un hallazgo clínico real",
        "option:rtg-2026:m32:aula-04:c2:c": "Porque la banda aumenta la dosis de radiación del siguiente paciente",
        "option:rtg-2026:m32:aula-04:c2:d": "Porque sin paciente ninguna marca tiene importancia en la práctica"
      },
      "feedback": {
        "correct": "Exacto: esa misma marca superpuesta en la imagen de un paciente podría interferir en la interpretación.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m32:aula-05:c1": {
      "prompt": "¿Qué valor se compara contra un nivel de referencia para diagnóstico (NRD)?",
      "options": {
        "option:rtg-2026:m32:aula-05:c1:a": "El valor típico de una sala en un examen estándar",
        "option:rtg-2026:m32:aula-05:c1:b": "La dosis más alta medida jamás en un paciente del servicio",
        "option:rtg-2026:m32:aula-05:c1:c": "La dosis de cada paciente individual atendido en la sala",
        "option:rtg-2026:m32:aula-05:c1:d": "El límite de dosis ocupacional del personal del servicio"
      },
      "feedback": {
        "correct": "Exacto: se compara la mediana de una sala o servicio, nunca la dosis de un solo paciente.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m32:aula-05:c2": {
      "prompt": "Un compañero llama al NRD el límite de dosis del paciente. ¿Qué respondes?",
      "options": {
        "option:rtg-2026:m32:aula-05:c2:a": "Es un límite, aunque solo para pacientes pediátricos y jóvenes",
        "option:rtg-2026:m32:aula-05:c2:b": "Es un límite, y toda sala por encima debe cerrar de inmediato",
        "option:rtg-2026:m32:aula-05:c2:c": "No significa nada: solo adorna el informe anual",
        "option:rtg-2026:m32:aula-05:c2:d": "No es un límite: es un nivel de investigación entre salas"
      },
      "feedback": {
        "correct": "Exacto: un NRD apoya la optimización y no fija un límite de dosis para pacientes.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m32:aula-06:c1": {
      "prompt": "Tras una reparación del equipo en la simulación, ¿qué cierra el ciclo del fallo en el registro de control de calidad?",
      "options": {
        "option:rtg-2026:m32:aula-06:c1:a": "Una charla en el pasillo con el técnico de servicio",
        "option:rtg-2026:m32:aula-06:c1:b": "La prueba repetida, con su resultado registrado",
        "option:rtg-2026:m32:aula-06:c1:c": "El criterio propio del estudiante de que se ve bien",
        "option:rtg-2026:m32:aula-06:c1:d": "Cambiar el valor de referencia por la nueva lectura"
      },
      "feedback": {
        "correct": "Exacto: la prueba tras mantenimiento confirma que el fallo se resolvió y queda registrada.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m32:aula-06:c2": {
      "prompt": "¿Quién decide si un equipo con una prueba fuera de rango se retira de servicio?",
      "options": {
        "option:rtg-2026:m32:aula-06:c2:a": "El estudiante que realizó la prueba",
        "option:rtg-2026:m32:aula-06:c2:b": "El paciente que espera para el examen",
        "option:rtg-2026:m32:aula-06:c2:c": "Quien designe el servicio, según las normas",
        "option:rtg-2026:m32:aula-06:c2:d": "Quien tenga la agenda más llena en ese turno"
      },
      "feedback": {
        "correct": "Exacto: tanto la norma como la decisión corresponden al servicio, y los estudiantes informan.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m32:aula-01": {
      "hook": "Completa la idea: los valores de referencia se fijan antes de...",
      "guided": {
        "prompt": "¿De dónde salen los valores de referencia usados en las pruebas posteriores?",
        "options": {
          "option:rtg-2026:m32:aula-01:rg:a": "Del inicio, antes del primer uso clínico",
          "option:rtg-2026:m32:aula-01:rg:b": "De la prueba de constancia de la semana anterior",
          "option:rtg-2026:m32:aula-01:rg:c": "Del mantenimiento, justo cuando se va el técnico",
          "option:rtg-2026:m32:aula-01:rg:d": "De la anotación más antigua que haya en la hoja"
        },
        "feedback": {
          "correct": "Exacto: antes del primer paciente se fijan las lecturas iniciales como base para controles futuros.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En la sala de mamografía de la simulación, el equipo repite las mismas mediciones cada mes y las compara con los valores del primer día. ¿Qué prueba es?",
        "options": {
          "option:rtg-2026:m32:aula-01:rt:a": "Aceptación",
          "option:rtg-2026:m32:aula-01:rt:b": "Prueba tras mantenimiento",
          "option:rtg-2026:m32:aula-01:rt:c": "Constancia",
          "option:rtg-2026:m32:aula-01:rt:d": "Acción correctiva"
        },
        "feedback": {
          "correct": "Exacto: repetir las mismas mediciones y compararlas con la referencia es una prueba de constancia.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m32:aula-02": {
      "hook": "Completa la idea: el panel muestra lo solicitado, y el medidor muestra...",
      "guided": {
        "prompt": "En este diagrama, ¿qué muestra el medidor sobre la mesa?",
        "options": {
          "option:rtg-2026:m32:aula-02:rg:a": "Lo que pidió el panel",
          "option:rtg-2026:m32:aula-02:rg:b": "Lo que entregó el tubo",
          "option:rtg-2026:m32:aula-02:rg:c": "Lo que recibió el paciente",
          "option:rtg-2026:m32:aula-02:rg:d": "Lo que seleccionó el colimador"
        },
        "feedback": {
          "correct": "Exacto: el medidor mide el haz de rayos X que realmente llega hasta él.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En otra sala de simulación, el físico médico mide la capa hemirreductora (CHR) del haz. ¿Qué pregunta ayuda a responder esta prueba?",
        "options": {
          "option:rtg-2026:m32:aula-02:rt:a": "Si la consola muestra el tiempo real de exposición",
          "option:rtg-2026:m32:aula-02:rt:b": "Si el detector tiene una línea de píxeles defectuosa",
          "option:rtg-2026:m32:aula-02:rt:c": "Si el paciente está bien posicionado en la mesa",
          "option:rtg-2026:m32:aula-02:rt:d": "Si el haz cuenta con filtración suficiente"
        },
        "feedback": {
          "correct": "Exacto: la capa hemirreductora indica si la filtración del haz es suficiente.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m32:aula-03": {
      "hook": "Completa la idea: el campo luminoso muestra el área que pretendes...",
      "guided": {
        "prompt": "¿Qué campo muestra dónde incide realmente el haz de rayos X?",
        "options": {
          "option:rtg-2026:m32:aula-03:rg:a": "El campo luminoso",
          "option:rtg-2026:m32:aula-03:rg:b": "El campo de radiación",
          "option:rtg-2026:m32:aula-03:rg:c": "La marca de esquina",
          "option:rtg-2026:m32:aula-03:rg:d": "El receptor de imagen"
        },
        "feedback": {
          "correct": "Exacto: es el área donde realmente incide el haz de rayos X.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En otra sala de simulación, un profesional de imagen nota que el haz parece caer más a un lado que la luz. ¿Qué debe hacerse?",
        "options": {
          "option:rtg-2026:m32:aula-03:rt:a": "Girar el colimador hasta que la luz coincida",
          "option:rtg-2026:m32:aula-03:rt:b": "Abrir más el campo solo para ir sobre seguro",
          "option:rtg-2026:m32:aula-03:rt:c": "Seguir atendiendo pacientes porque la luz se ve bien",
          "option:rtg-2026:m32:aula-03:rt:d": "Describir lo observado y avisar al equipo responsable"
        },
        "feedback": {
          "correct": "Exacto: observar e informar corresponde al estudiante, y el ajuste al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m32:aula-04": {
      "hook": "Completa la idea: en una prueba de uniformidad, el detector se expone sin...",
      "guided": {
        "prompt": "¿Qué se permite en la trayectoria del haz durante una prueba de uniformidad?",
        "options": {
          "option:rtg-2026:m32:aula-04:rg:a": "Como mucho, una placa plana completamente uniforme",
          "option:rtg-2026:m32:aula-04:rg:b": "Un paciente simulado en posición estándar",
          "option:rtg-2026:m32:aula-04:rg:c": "Un objeto metálico pequeño puesto como comparación",
          "option:rtg-2026:m32:aula-04:rg:d": "Un guante plomado apoyado en el centro del panel"
        },
        "feedback": {
          "correct": "Exacto: con un haz uniforme, un detector en buen estado produce una imagen lisa.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Física médica compara la imagen de uniformidad de hoy con la imagen de referencia. ¿Cuál es el objetivo de esa comparación?",
        "options": {
          "option:rtg-2026:m32:aula-04:rt:a": "Elegir los factores técnicos para el próximo paciente",
          "option:rtg-2026:m32:aula-04:rt:b": "Omitir la próxima prueba de constancia programada",
          "option:rtg-2026:m32:aula-04:rt:c": "Ver si el detector cambió respecto a la referencia",
          "option:rtg-2026:m32:aula-04:rt:d": "Decidir qué detector se ve más limpio en pantalla"
        },
        "feedback": {
          "correct": "Exacto: comparar con la referencia revela desviaciones o fallos nuevos con el tiempo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m32:aula-05": {
      "hook": "Completa la idea: un nivel de referencia para diagnóstico no es un límite de...",
      "guided": {
        "prompt": "¿Qué NO es un nivel de referencia para diagnóstico?",
        "options": {
          "option:rtg-2026:m32:aula-05:rg:a": "Una herramienta de optimización",
          "option:rtg-2026:m32:aula-05:rg:b": "Un límite de dosis",
          "option:rtg-2026:m32:aula-05:rg:c": "Una referencia para comparar salas",
          "option:rtg-2026:m32:aula-05:rg:d": "Un nivel de investigación"
        },
        "feedback": {
          "correct": "Exacto: ayuda a los equipos a investigar y optimizar, en lugar de fijar un límite de dosis.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En la sala de TC de la simulación, el valor típico de la sala está por encima de la línea de NRD del servicio. ¿Cuál es la lectura adecuada?",
        "options": {
          "option:rtg-2026:m32:aula-05:rt:a": "La sala rompió un límite de dosis y debe dejar de operar",
          "option:rtg-2026:m32:aula-05:rt:b": "Todos los pacientes en esa sala recibieron una dosis inadecuada",
          "option:rtg-2026:m32:aula-05:rt:c": "Es señal de investigar causas, sin probar que haya error",
          "option:rtg-2026:m32:aula-05:rt:d": "El estudiante debe ajustar el equipo para bajar la línea"
        },
        "feedback": {
          "correct": "Exacto: estar por encima de la línea motiva una investigación sin demostrar automáticamente un error.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m32:aula-06": {
      "hook": "Completa la idea: la lectura que va al registro es el valor que se...",
      "guided": {
        "prompt": "La prueba de hoy arrojó una lectura fuera de rango. ¿Qué valor anotas en el registro?",
        "options": {
          "option:rtg-2026:m32:aula-06:rg:a": "El esperado, para que la hoja cuadre bien",
          "option:rtg-2026:m32:aula-06:rg:b": "El promedio entre el valor medido y el esperado",
          "option:rtg-2026:m32:aula-06:rg:c": "El valor medido, junto al valor de referencia",
          "option:rtg-2026:m32:aula-06:rg:d": "Ninguno, hasta que llegue el servicio técnico"
        },
        "feedback": {
          "correct": "Exacto: registrar el valor medido junto a la referencia muestra claramente la desviación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un compañero sugiere borrar una lectura fuera de rango de la planilla porque fue solo un mal día. ¿Qué respondes?",
        "options": {
          "option:rtg-2026:m32:aula-06:rt:a": "Por mí está bien, siempre que me avises antes",
          "option:rtg-2026:m32:aula-06:rt:b": "Bórrala, pero anota la causa que te parezca más probable",
          "option:rtg-2026:m32:aula-06:rt:c": "Déjala así hasta fin de mes y decidimos más adelante",
          "option:rtg-2026:m32:aula-06:rt:d": "El valor queda en el registro y el equipo lo revisa"
        },
        "feedback": {
          "correct": "Exacto: el registro conserva lo medido y el equipo lo evalúa.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
