// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M29_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m29",
  "unitId": "unit:rtg-2026:m29",
  "contentVersion": "rtg-2026-m29-v1",
  "locale": "es",
  "materialSha256": "659d64bef92d455dd5ba60ee7a4ed1269744fff0b3dd37fff1f68654e9f8b3f0",
  "presentation": {
    "title": "Secuencias de RM, contraste y artefactos básicos",
    "description": "Profundiza en qué cambia en una imagen de RM: curvas T1 y T2, intervalos TR y TE, brillo de cada ponderación, supresión grasa y tres artefactos comunes con el equipo.",
    "unitTitle": "Secuencias de RM, contraste y artefactos básicos",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Secuencias de RM, contraste y artefactos básicos."
    }
  },
  "activities": {
    "activity:rtg-2026:m29:aula-01": {
      "step:rtg-2026:m29:aula-01:abertura": {
        "kind": "presentation",
        "title": "Dos curvas, dos tejidos",
        "body": "Hoy aprenderás a distinguir la recuperación T1 y el decaimiento T2 de dos tejidos en un gráfico.",
        "dialogue": {
          "setting": "Sala de estudio del servicio de RM",
          "lines": [
            {
              "text": "En nuestro cuestionario de práctica había un gráfico con dos curvas amarillas y dos azules, y lo leí todo al revés."
            },
            {
              "text": "Suele pasar. Antes de hacer cálculos, pregunta hacia dónde va la curva: ¿sube o baja?"
            },
            {
              "text": "Una sube y la otra baja. ¿Qué te está diciendo cada curva sobre el tejido?"
            }
          ]
        }
      },
      "step:rtg-2026:m29:aula-01:conceito": {
        "kind": "presentation",
        "title": "Subir y bajar, rápido y despacio",
        "body": "Tras el pulso de RF corren dos relojes, con el tiempo en el eje horizontal. A la izquierda la magnetización longitudinal se recupera: es T1 y la curva sube. A la derecha la señal transversal decae: es T2 y la curva baja. En ambos gráficos, la curva amarilla muestra un tejido de tiempo corto y la azul uno de tiempo largo, como el líquido. Este esquema simplifica: ambas suben hasta la misma meseta, lo que vale solo aquí.",
        "keyPoints": [
          "Curva ascendente: recuperación, T1. Curva descendente: pérdida de señal, T2.",
          "Tiempo corto: la curva llega rápido. Tiempo largo: tarda más.",
          "En el mismo intervalo, un T1 corto llega al siguiente pulso con más magnetización. Un T2 largo aún conserva señal al leer el eco."
        ]
      },
      "interaction:rtg-2026:m29:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la unidad de fundamentos de RM, la magnetización se divide en dos componentes tras el pulso de RF. ¿Cuál gira y es captada por la bobina como señal?",
        "help": "Piensa en la componente inclinada por el pulso que gira alrededor del campo magnético.",
        "feedback": {
          "correct": "La magnetización transversal gira e induce voltaje en la bobina: esa es la señal que mide el equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la unidad de fundamentos de RM, la magnetización se divide en dos componentes tras el pulso de RF. ¿Cuál gira y es captada por la bobina como señal?",
        "options": {
          "option:rtg-2026:m29:aula-01:i1:a": {
            "label": "La magnetización longitudinal, que se recupera a lo largo del campo",
            "explanation": "La magnetización longitudinal se recupera a lo largo del campo principal y no es lo que capta la bobina. Repasa qué componente gira."
          },
          "option:rtg-2026:m29:aula-01:i1:b": {
            "label": "El campo del imán principal, que permanece siempre encendido",
            "explanation": "El campo del imán principal es constante y no gira, por lo que no induce señal en la bobina. Repasa qué gira tras el pulso."
          },
          "option:rtg-2026:m29:aula-01:i1:c": {
            "label": "La magnetización transversal, que gira e induce voltaje",
            "explanation": "La magnetización transversal gira e induce voltaje en la bobina: esa es la señal que mide el equipo."
          },
          "option:rtg-2026:m29:aula-01:i1:d": {
            "label": "El helio líquido que enfría las bobinas del equipo",
            "explanation": "El helio líquido solo enfría el imán superconductor y no produce señal. Repasa qué gira después del pulso de RF."
          }
        }
      },
      "interaction:rtg-2026:m29:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Etiqueta cada curva del esquema según el tiempo de relajación que muestra, tocando la etiqueta y luego el punto.",
        "help": "Mira primero el gráfico: las curvas que suben muestran T1 y las que bajan muestran T2. Luego mira la rapidez.",
        "feedback": {
          "correct": "Así es: la curva que llega rápido a la meseta es T1 corto, y la que decae despacio es T2 largo.",
          "incorrect": "Al menos una etiqueta quedó fuera de lugar: revisa si la curva sube o baja, y si cambia rápido o despacio."
        },
        "prompt": "Etiqueta cada curva del esquema según el tiempo de relajación que muestra, tocando la etiqueta y luego el punto.",
        "points": {
          "point:rtg-2026:m29:aula-01:i2:1": "a la izquierda, la curva que sube rápido hasta arriba",
          "point:rtg-2026:m29:aula-01:i2:2": "a la izquierda, la curva que sube despacio por debajo",
          "point:rtg-2026:m29:aula-01:i2:3": "a la izquierda, la línea punteada en la parte superior",
          "point:rtg-2026:m29:aula-01:i2:4": "a la derecha, la curva que baja rápido cerca de cero",
          "point:rtg-2026:m29:aula-01:i2:5": "a la derecha, la curva que baja despacio y queda más alta"
        },
        "labels": {
          "label:rtg-2026:m29:aula-01:i2:3": "Meseta",
          "label:rtg-2026:m29:aula-01:i2:2": "T1 largo",
          "label:rtg-2026:m29:aula-01:i2:4": "T2 corto",
          "label:rtg-2026:m29:aula-01:i2:1": "T1 corto",
          "label:rtg-2026:m29:aula-01:i2:5": "T2 largo"
        }
      },
      "interaction:rtg-2026:m29:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada tiempo de relajación con lo que implica para la señal, según esta lección.",
        "help": "T1 es lo que sube entre pulsos. T2 es lo que baja hasta leer el eco.",
        "feedback": {
          "correct": "Exacto: T1 indica cuánta magnetización se recupera entre pulsos, y T2 cuánta señal queda en la lectura.",
          "incorrect": "Revisa de nuevo: T1 describe la recuperación entre pulsos, mientras T2 describe cuánta señal queda al leer el eco."
        },
        "prompt": "Relaciona cada tiempo de relajación con lo que implica para la señal, según esta lección.",
        "pairs": {
          "pair:rtg-2026:m29:aula-01:i3:1": {
            "left": "T1 corto",
            "right": "Llega al siguiente pulso con más magnetización"
          },
          "pair:rtg-2026:m29:aula-01:i3:2": {
            "left": "T1 largo",
            "right": "Llega al siguiente pulso con menos magnetización"
          },
          "pair:rtg-2026:m29:aula-01:i3:3": {
            "left": "T2 corto",
            "right": "Conserva poca señal al leer el eco"
          },
          "pair:rtg-2026:m29:aula-01:i3:4": {
            "left": "T2 largo",
            "right": "Aún conserva señal al leer el eco"
          }
        }
      },
      "interaction:rtg-2026:m29:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre ambos gráficos.",
        "help": "En cada afirmación, comprueba primero si habla de subir o de bajar.",
        "feedback": {
          "correct": "Separaste lo que sube de lo que baja y no tomaste la simplificación del dibujo por una regla universal.",
          "incorrect": "Relee el concepto: subir es T1, bajar es T2, y la meseta compartida pertenece solo al esquema."
        },
        "prompt": "Evalúa cada afirmación sobre ambos gráficos.",
        "statements": {
          "statement:rtg-2026:m29:aula-01:i4:1": {
            "text": "La curva ascendente muestra la recuperación de la magnetización longitudinal.",
            "explanation": "Verdadero: el ascenso representa la recuperación de la magnetización longitudinal y su constante es T1."
          },
          "statement:rtg-2026:m29:aula-01:i4:2": {
            "text": "La curva descendente muestra la pérdida de señal de la magnetización transversal.",
            "explanation": "Verdadero: el descenso representa la pérdida de señal transversal y su constante es T2."
          },
          "statement:rtg-2026:m29:aula-01:i4:3": {
            "text": "En un tejido con T2 largo, la señal transversal dura más tiempo.",
            "explanation": "Verdadero: un T2 largo significa que la curva baja despacio, así que la señal permanece más tiempo."
          },
          "statement:rtg-2026:m29:aula-01:i4:4": {
            "text": "La meseta compartida por ambas curvas es una regla válida para todos los tejidos.",
            "explanation": "Falso: la meseta compartida es una simplificación que vale solo para este dibujo."
          }
        }
      },
      "interaction:rtg-2026:m29:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Duda miró el gráfico izquierdo y dijo: \"La curva azul muestra la señal desvaneciéndose despacio\". ¿Qué hay que corregir en su frase?",
        "help": "Revisa primero la dirección de la curva de la izquierda antes de mirar su color.",
        "feedback": {
          "correct": "En el gráfico izquierdo la curva sube, mostrando recuperación, por lo que el tejido azul se recupera despacio. La pérdida de señal está a la derecha.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Duda miró el gráfico izquierdo y dijo: \"La curva azul muestra la señal desvaneciéndose despacio\". ¿Qué hay que corregir en su frase?",
        "options": {
          "option:rtg-2026:m29:aula-01:i5:a": {
            "label": "Nada: toda curva azul muestra señal que se desvanece",
            "explanation": "El color solo distingue ambos tejidos. La dirección de la curva indica recuperación o decaimiento, y el gráfico izquierdo sube."
          },
          "option:rtg-2026:m29:aula-01:i5:b": {
            "label": "El gráfico izquierdo es recuperación: azul recupera despacio",
            "explanation": "En el gráfico izquierdo la curva sube, mostrando recuperación, por lo que el tejido azul se recupera despacio. La pérdida de señal está a la derecha."
          },
          "option:rtg-2026:m29:aula-01:i5:c": {
            "label": "La azul es la curva rápida y la amarilla es la lenta",
            "explanation": "En ambos gráficos, la azul es lenta y la amarilla es rápida. El error es confundir recuperación ascendente con pérdida de señal."
          },
          "option:rtg-2026:m29:aula-01:i5:d": {
            "label": "El gráfico izquierdo muestra T2 en lugar de T1",
            "explanation": "El gráfico izquierdo muestra la recuperación T1 ascendente. T2 corresponde al gráfico derecho, donde las curvas bajan."
          }
        }
      },
      "step:rtg-2026:m29:aula-01:fecho": {
        "kind": "presentation",
        "title": "Ya sabes leer ambas curvas",
        "body": "Ahora distingues la curva ascendente (recuperación T1) de la descendente (decaimiento T2), y puedes decir qué tejido es rápido y cuál es lento. Recuerda que la meseta compartida es solo para este dibujo.",
        "dialogue": {
          "lines": [
            {
              "text": "En la próxima lección, esos dos relojes pasan a una línea de tiempo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m29:aula-02": {
      "step:rtg-2026:m29:aula-02:abertura": {
        "kind": "presentation",
        "title": "Los dos relojes: TR y TE",
        "body": "Hoy aprenderás a identificar qué marcan TR y TE en la línea de tiempo de una secuencia de pulsos.",
        "dialogue": {
          "setting": "Sala de estudio del servicio de RM",
          "lines": [
            {
              "text": "La línea de tiempo del material tiene dos llaves y siempre confundo cuál es cuál."
            },
            {
              "text": "Confúndelas menos: cada llave empieza en un punto y termina en otro. ¿Dónde están esos puntos?"
            },
            {
              "text": "Mira dónde empieza y dónde termina cada llave. Eso ayuda mucho más que memorizar su tamaño."
            }
          ]
        }
      },
      "step:rtg-2026:m29:aula-02:conceito": {
        "kind": "presentation",
        "title": "Dos intervalos contados desde el pulso",
        "body": "Cada repetición comienza con un pulso de excitación, mostrado como la barra amarilla. TE es el intervalo desde el pulso hasta el centro del eco: la llave corta. TR es el intervalo desde un pulso hasta el siguiente: la llave larga. En orden: pulso de excitación, inicio del decaimiento de señal, centro del eco cerrando TE y siguiente pulso cerrando TR. Ambos intervalos se cuentan desde el pulso. El tiempo avanza en horizontal y la intensidad en vertical.",
        "keyPoints": [
          "TE: del pulso al centro del eco. Es la llave corta.",
          "TR: de un pulso al siguiente pulso. Es la llave larga."
        ]
      },
      "interaction:rtg-2026:m29:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Según la unidad de fundamentos, ¿qué componente del equipo transmite los pulsos de radiofrecuencia que inician cada repetición?",
        "help": "Recuerda qué bobina transmite y recibe energía de radiofrecuencia.",
        "feedback": {
          "correct": "La bobina de RF transmite el pulso de excitación y también detecta la señal que regresa.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Según la unidad de fundamentos, ¿qué componente del equipo transmite los pulsos de radiofrecuencia que inician cada repetición?",
        "options": {
          "option:rtg-2026:m29:aula-02:i1:a": {
            "label": "La bobina de RF, que transmite el pulso y capta señal",
            "explanation": "La bobina de RF transmite el pulso de excitación y también detecta la señal que regresa."
          },
          "option:rtg-2026:m29:aula-02:i1:b": {
            "label": "Las bobinas de gradiente, que ubican la señal en el espacio",
            "explanation": "Las bobinas de gradiente varían el campo según la posición y producen el golpeteo. La bobina de RF transmite el pulso."
          },
          "option:rtg-2026:m29:aula-02:i1:c": {
            "label": "El imán principal, que mantiene el campo constante",
            "explanation": "El imán principal solo genera el campo intenso y constante. La bobina de RF transmite el pulso de excitación."
          },
          "option:rtg-2026:m29:aula-02:i1:d": {
            "label": "El helio líquido, que enfría el imán superconductor",
            "explanation": "El helio líquido enfría el imán y no transmite pulsos. Esa función es de la bobina de RF."
          }
        }
      },
      "interaction:rtg-2026:m29:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los eventos de una repetición en la secuencia vista en esta lección.",
        "help": "Sigue la línea de tiempo de izquierda a derecha, empezando por el primer pulso.",
        "feedback": {
          "correct": "Así es: el pulso abre la repetición, el eco cierra TE y el siguiente pulso cierra TR.",
          "incorrect": "Revisa la línea de tiempo: TE termina en el centro del eco, y TR solo termina en el siguiente pulso de excitación."
        },
        "prompt": "Ordena los eventos de una repetición en la secuencia vista en esta lección.",
        "items": {
          "item:rtg-2026:m29:aula-02:i2:1": "Pulso de excitación",
          "item:rtg-2026:m29:aula-02:i2:4": "Siguiente pulso, cerrando TR",
          "item:rtg-2026:m29:aula-02:i2:3": "Centro del eco, cerrando TE",
          "item:rtg-2026:m29:aula-02:i2:2": "La señal comienza a decaer"
        }
      },
      "interaction:rtg-2026:m29:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre la línea de tiempo.",
        "help": "En cada afirmación, comprueba dónde empieza el intervalo y dónde termina.",
        "feedback": {
          "correct": "Separaste bien el intervalo hasta el eco del intervalo de pulso a pulso.",
          "incorrect": "Relee el concepto: ambos intervalos empiezan en el pulso, pero terminan en puntos distintos."
        },
        "prompt": "Evalúa cada afirmación sobre la línea de tiempo.",
        "statements": {
          "statement:rtg-2026:m29:aula-02:i3:1": {
            "text": "TE se cuenta desde el pulso de excitación hasta el centro del eco.",
            "explanation": "Verdadero: TE empieza en el pulso y termina en el centro del eco."
          },
          "statement:rtg-2026:m29:aula-02:i3:2": {
            "text": "TR se cuenta desde el centro del eco hasta el siguiente pulso.",
            "explanation": "Falso: TR empieza en un pulso y llega hasta el siguiente pulso, abarcando también el eco."
          },
          "statement:rtg-2026:m29:aula-02:i3:3": {
            "text": "La llave larga marca el intervalo de un pulso al siguiente.",
            "explanation": "Verdadero: la llave larga va de pulso a pulso y ese intervalo es TR."
          },
          "statement:rtg-2026:m29:aula-02:i3:4": {
            "text": "TR y TE son simplemente dos nombres distintos para el mismo intervalo.",
            "explanation": "Falso: TE termina en el eco, mientras TR no termina hasta el siguiente pulso."
          }
        }
      },
      "interaction:rtg-2026:m29:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa los espacios usando los términos del banco.",
        "help": "¿Qué intervalo es la llave corta y cuál es la llave larga en el esquema?",
        "feedback": {
          "correct": "Así es: TE va hasta el eco y TR va de pulso a pulso.",
          "incorrect": "T1 y T2 son tiempos del tejido. Los intervalos de la línea de tiempo son TE (hasta el eco) y TR (entre pulsos)."
        },
        "prompt": "Completa los espacios usando los términos del banco.",
        "segments": [
          "",
          " va del pulso al centro del eco, y ",
          " va de un pulso al siguiente pulso."
        ],
        "tokens": {
          "token:rtg-2026:m29:aula-02:i4:1": "TE",
          "token:rtg-2026:m29:aula-02:i4:3": "T1",
          "token:rtg-2026:m29:aula-02:i4:2": "TR",
          "token:rtg-2026:m29:aula-02:i4:4": "T2"
        }
      },
      "interaction:rtg-2026:m29:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En un material, la línea de tiempo A tiene los pulsos mucho más separados que la línea B, pero el eco queda a la misma distancia del primer pulso en ambas. ¿Qué cambia entre A y B?",
        "help": "Revisa qué mide cada separación: de pulso a eco frente a de pulso a pulso.",
        "feedback": {
          "correct": "Pulsos más separados significan un TR mayor, y el eco a la misma distancia significa el mismo TE.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En un material, la línea de tiempo A tiene los pulsos mucho más separados que la línea B, pero el eco queda a la misma distancia del primer pulso en ambas. ¿Qué cambia entre A y B?",
        "options": {
          "option:rtg-2026:m29:aula-02:i5:a": {
            "label": "TR es mayor en A, y TE es igual en ambas",
            "explanation": "Pulsos más separados significan un TR mayor, y el eco a la misma distancia significa el mismo TE."
          },
          "option:rtg-2026:m29:aula-02:i5:b": {
            "label": "TE es mayor en A, y TR es igual en ambas",
            "explanation": "El eco está a la misma distancia del pulso en ambas, así que TE es igual. Cambia el espacio entre pulsos, TR."
          },
          "option:rtg-2026:m29:aula-02:i5:c": {
            "label": "Tanto TR como TE son mayores en la línea A",
            "explanation": "En A solo crece la separación entre pulsos. El eco sigue a la misma distancia, así que TE no cambia."
          },
          "option:rtg-2026:m29:aula-02:i5:d": {
            "label": "No cambia nada, porque el eco es igual en ambas",
            "explanation": "Un eco sin cambios solo mantiene igual a TE. Separar más los pulsos cambia TR."
          }
        }
      },
      "step:rtg-2026:m29:aula-02:fecho": {
        "kind": "presentation",
        "title": "Ya sabes leer TR y TE",
        "body": "Ahora sabes qué marca cada llave en la línea de tiempo: TE va del pulso al centro del eco y TR va de un pulso al siguiente. Tú solo lees estos intervalos; el protocolo los define.",
        "dialogue": {
          "lines": [
            {
              "text": "En la sala de control, eso es justo lo que reviso cuando la pantalla muestra dos valores de tiempo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m29:aula-03": {
      "step:rtg-2026:m29:aula-03:abertura": {
        "kind": "presentation",
        "title": "Reconocer la ponderación",
        "body": "Hoy aprenderás a reconocer una imagen ponderada en T1, una ponderada en T2 y una con supresión de líquido por el brillo del líquido y la grasa.",
        "dialogue": {
          "setting": "Sala de control",
          "lines": [
            {
              "text": "Tres imágenes del mismo corte de cabeza y no tengo idea de cuál es cuál."
            },
            {
              "text": "No mires todo a la vez. Elige una pista y compárala en las tres imágenes."
            },
            {
              "text": "El líquido dentro de la cabeza y la grasa alrededor cambian de brillo. ¿Qué más cambia?"
            }
          ]
        }
      },
      "step:rtg-2026:m29:aula-03:conceito": {
        "kind": "presentation",
        "title": "El brillo revela la ponderación",
        "body": "En esta actividad, el mismo corte de cabeza aparece en tres imágenes de RM. En la ponderada en T1, el líquido ventricular es oscuro, la grasa es brillante y la sustancia blanca es más clara que la gris. En la ponderada en T2, el líquido es brillante y la sustancia blanca es más oscura que la gris. La tercera tiene supresión de líquido (base T2): líquido oscuro y sustancia blanca más oscura que la gris. Aquí la grasa del cuero cabelludo también se ve oscura por supresión grasa, vista en la próxima lección. Tú reconoces la ponderación; el equipo decide qué significa la imagen.",
        "keyPoints": [
          "T1: líquido oscuro, grasa brillante, sustancia blanca más clara que la gris.",
          "T2: líquido brillante, sustancia blanca más oscura que la gris.",
          "Supresión de líquido (base T2): líquido oscuro y sustancia blanca más oscura que la gris."
        ]
      },
      "interaction:rtg-2026:m29:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la unidad de fundamentos viste que una combinación de tiempos favorece la ponderación en T2. ¿Cuál es?",
        "help": "Recuerda los dos intervalos de tiempo y qué ponderación favorece cada par.",
        "feedback": {
          "correct": "TR largo y TE largo favorecen la ponderación en T2, donde el líquido aparece brillante.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la unidad de fundamentos viste que una combinación de tiempos favorece la ponderación en T2. ¿Cuál es?",
        "options": {
          "option:rtg-2026:m29:aula-03:i1:a": {
            "label": "TR corto y TE corto",
            "explanation": "TR corto y TE corto favorecen la ponderación en T1. Repasa qué combinación hace brillar el líquido."
          },
          "option:rtg-2026:m29:aula-03:i1:b": {
            "label": "TR largo y TE corto",
            "explanation": "TR largo con TE corto no es la combinación T2 vista: T2 requiere también un TE largo."
          },
          "option:rtg-2026:m29:aula-03:i1:c": {
            "label": "Solo el pulso de RF fija la ponderación",
            "explanation": "La ponderación depende de los tiempos TR y TE, no solo de aplicar un pulso de RF. Repasa ambos intervalos."
          },
          "option:rtg-2026:m29:aula-03:i1:d": {
            "label": "TR largo y TE largo",
            "explanation": "TR largo y TE largo favorecen la ponderación en T2, donde el líquido aparece brillante."
          }
        }
      },
      "interaction:rtg-2026:m29:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: Toca los ventrículos en la imagen donde el líquido es oscuro y la sustancia blanca es más oscura que la sustancia gris.",
        "help": "Dos imágenes tienen líquido oscuro. Desempata comparando la sustancia blanca con la gris.",
        "feedback": {
          "correct": "Así es: el líquido oscuro con sustancia blanca más oscura que la gris identifica la imagen con supresión de líquido.",
          "incorrect": "Compara las dos imágenes con líquido oscuro: en una la sustancia blanca es más clara que la gris y en la otra es más oscura."
        },
        "prompt": "Toca los ventrículos en la imagen donde el líquido es oscuro y la sustancia blanca es más oscura que la sustancia gris.",
        "regions": {
          "region:rtg-2026:m29:aula-03:i2:1": "Ventrículos en la primera imagen",
          "region:rtg-2026:m29:aula-03:i2:2": "Ventrículos en la segunda imagen",
          "region:rtg-2026:m29:aula-03:i2:3": "Ventrículos en la tercera imagen"
        }
      },
      "interaction:rtg-2026:m29:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada descripción de imagen en el grupo de ponderación que le corresponde.",
        "help": "El líquido brillante señala T2. El líquido oscuro necesita una segunda pista.",
        "feedback": {
          "correct": "Así es: el brillo del líquido separa T2 de las demás, y la sustancia blanca separa T1 de la supresión de líquido.",
          "incorrect": "Mira primero el líquido. Si el líquido es oscuro, compara la sustancia blanca con la sustancia gris."
        },
        "prompt": "Clasifica cada descripción de imagen en el grupo de ponderación que le corresponde.",
        "categories": {
          "group:rtg-2026:m29:aula-03:i3:a": "Ponderada en T1",
          "group:rtg-2026:m29:aula-03:i3:b": "Ponderada en T2",
          "group:rtg-2026:m29:aula-03:i3:c": "Con supresión de líquido"
        },
        "items": {
          "item:rtg-2026:m29:aula-03:i3:2": "Sustancia blanca más clara que la sustancia gris",
          "item:rtg-2026:m29:aula-03:i3:5": "Líquido oscuro y sustancia blanca más oscura que la gris",
          "item:rtg-2026:m29:aula-03:i3:4": "Líquido brillante y sustancia gris más clara que la blanca",
          "item:rtg-2026:m29:aula-03:i3:1": "Líquido oscuro y grasa brillante",
          "item:rtg-2026:m29:aula-03:i3:3": "Ventrículos brillantes, casi blancos"
        }
      },
      "interaction:rtg-2026:m29:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: Selecciona todas las acciones que te corresponden cuando una serie en pantalla no coincide con la solicitud.",
        "help": "Pregunta por cada acción: ¿es describir y comprobar, o decidir e interpretar?",
        "feedback": {
          "correct": "Así es: describes, comparas y esperas, sin tocar el protocolo ni interpretar la imagen.",
          "incorrect": "Repasa qué le corresponde al estudiante: describir, comparar y esperar. Cambiar, repetir e interpretar corresponden al equipo."
        },
        "prompt": "Selecciona todas las acciones que te corresponden cuando una serie en pantalla no coincide con la solicitud.",
        "options": {
          "option:rtg-2026:m29:aula-03:i4:a": {
            "label": "Cambiar la ponderación en pantalla para igualar la solicitud",
            "explanation": "Cambiar la ponderación modifica el protocolo, lo cual no es tarea del estudiante."
          },
          "option:rtg-2026:m29:aula-03:i4:b": {
            "label": "Describir el brillo del líquido que ves al profesional de imagen",
            "explanation": "Describir lo que ves con palabras claras es exactamente tu papel."
          },
          "option:rtg-2026:m29:aula-03:i4:c": {
            "label": "Anotar en la historia clínica qué significa la diferencia",
            "explanation": "Decidir qué significa la imagen corresponde al equipo, no al estudiante. Tú describes."
          },
          "option:rtg-2026:m29:aula-03:i4:d": {
            "label": "Comparar lo que ves con lo que pide la hoja de protocolo",
            "explanation": "Comparar la imagen con la solicitud es una verificación, y cualquier discrepancia se lleva al equipo."
          },
          "option:rtg-2026:m29:aula-03:i4:e": {
            "label": "Repetir la serie por tu cuenta con un ajuste diferente",
            "explanation": "Decidir repetir y cambiar ajustes no depende del estudiante: decide el equipo."
          },
          "option:rtg-2026:m29:aula-03:i4:f": {
            "label": "Esperar al equipo antes de iniciar cualquier nueva serie",
            "explanation": "Esperar al equipo evita iniciar otra serie sin autorización."
          }
        }
      },
      "interaction:rtg-2026:m29:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces ante esta discrepancia?",
        "help": "Compara lo que pide la hoja de protocolo con lo que muestra la pantalla y piensa en quién decide.",
        "feedback": {
          "correct": "Describir la discrepancia y esperar mantiene la decisión en manos del equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces ante esta discrepancia?",
        "context": "En simulación, la Sra. Celina realiza una serie de cabeza. La hoja de protocolo pide una imagen con supresión de líquido, pero en pantalla los ventrículos se ven brillantes. El profesional de imagen está en la sala de control.",
        "options": {
          "option:rtg-2026:m29:aula-03:i5:a": {
            "label": "Cambiar la serie en pantalla a supresión de líquido tú mismo",
            "explanation": "Cambiar la serie modifica el protocolo, lo cual no es tarea del estudiante."
          },
          "option:rtg-2026:m29:aula-03:i5:b": {
            "label": "Dar la imagen por buena porque el líquido se ve con claridad",
            "explanation": "Ver el líquido no significa que se cumplió la solicitud: se pidió líquido oscuro."
          },
          "option:rtg-2026:m29:aula-03:i5:c": {
            "label": "Describir la diferencia al profesional de imagen y esperar",
            "explanation": "Describir la discrepancia y esperar mantiene la decisión en manos del equipo."
          },
          "option:rtg-2026:m29:aula-03:i5:d": {
            "label": "Suponer que la hoja está mal y editar la solicitud por tu cuenta",
            "explanation": "Modificar la solicitud por tu cuenta rompe la norma: cuando algo no coincide, lo describes y pides apoyo."
          }
        }
      },
      "step:rtg-2026:m29:aula-03:fecho": {
        "kind": "presentation",
        "title": "Ya sabes reconocer la ponderación",
        "body": "Ahora reconoces T1 por el líquido oscuro y la grasa brillante, T2 por el líquido brillante y la imagen de base T2 con supresión de líquido por el líquido oscuro con sustancia blanca más oscura que la gris. También sabes describir una discrepancia al equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "Describir con claridad es la mitad del trabajo. La otra mitad corresponde al equipo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m29:aula-04": {
      "step:rtg-2026:m29:aula-04:abertura": {
        "kind": "presentation",
        "title": "Apagar la señal de la grasa",
        "body": "Hoy aprenderás a explicar qué cambia la supresión grasa en una imagen y qué puede interferir con ella.",
        "dialogue": {
          "setting": "Sala de control",
          "lines": [
            {
              "text": "Esta serie salió con toda la grasa oscura. ¿Alguien arruinó la imagen?"
            },
            {
              "text": "¿La arruinó? Supuse que era a propósito, aunque no sé cómo se apaga la grasa."
            },
            {
              "text": "Comparen las dos imágenes de abdomen y describan qué cambió. Luego piensen qué puede interferir con ese cambio."
            }
          ]
        }
      },
      "step:rtg-2026:m29:aula-04:conceito": {
        "kind": "presentation",
        "title": "Grasa brillante, grasa anulada",
        "body": "En esta actividad, dos imágenes del mismo corte abdominal difieren solo por la supresión grasa. Sin supresión, la grasa bajo la piel es brillante. Con supresión grasa, la señal de la grasa se anula y se vuelve oscura. La supresión grasa por frecuencia depende de un campo magnético muy uniforme. El metal cercano distorsiona el campo, por lo que allí la grasa puede escapar a la supresión y dejar una banda brillante junto al objeto. Tú describes la banda y el objeto al equipo; no repites ni ajustas la serie.",
        "keyPoints": [
          "Supresión grasa: la señal de la grasa se anula y se vuelve oscura.",
          "El metal cercano distorsiona el campo y la supresión puede fallar allí.",
          "Banda brillante junto a un objeto: descríbela y avisa al equipo."
        ]
      },
      "interaction:rtg-2026:m29:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior, ¿cómo aparecían la grasa del cuero cabelludo y el líquido ventricular en la imagen ponderada en T1?",
        "help": "Piensa en la imagen donde el líquido era la parte oscura.",
        "feedback": {
          "correct": "En una imagen ponderada en T1, la grasa es brillante y el líquido es oscuro.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior, ¿cómo aparecían la grasa del cuero cabelludo y el líquido ventricular en la imagen ponderada en T1?",
        "options": {
          "option:rtg-2026:m29:aula-04:i1:a": {
            "label": "Grasa oscura y líquido brillante",
            "explanation": "Eso invierte T1: en T1 la grasa es brillante y el líquido es oscuro."
          },
          "option:rtg-2026:m29:aula-04:i1:b": {
            "label": "Grasa brillante y líquido oscuro",
            "explanation": "En una imagen ponderada en T1, la grasa es brillante y el líquido es oscuro."
          },
          "option:rtg-2026:m29:aula-04:i1:c": {
            "label": "Grasa brillante y líquido brillante",
            "explanation": "En T1 el líquido es oscuro. Solo la grasa es brillante."
          },
          "option:rtg-2026:m29:aula-04:i1:d": {
            "label": "Grasa oscura y líquido oscuro",
            "explanation": "En T1 la grasa es brillante. Repasa qué tejido muestra señal brillante."
          }
        }
      },
      "interaction:rtg-2026:m29:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa los espacios usando las palabras del banco.",
        "help": "Si la supresión falla, la grasa conserva su señal. ¿Cómo se ve en la imagen?",
        "feedback": {
          "correct": "Así es: la supresión anula la señal de la grasa y, cuando falla cerca de metal, deja una banda brillante.",
          "incorrect": "Piensa en qué hace la supresión con la grasa y qué queda donde falla: grasa que sigue dando señal."
        },
        "prompt": "Completa los espacios usando las palabras del banco.",
        "segments": [
          "La supresión grasa ",
          " la señal de la grasa. Cerca de metal, una supresión fallida deja una banda ",
          " de grasa."
        ],
        "tokens": {
          "token:rtg-2026:m29:aula-04:i2:5": "repite",
          "token:rtg-2026:m29:aula-04:i2:4": "oscura",
          "token:rtg-2026:m29:aula-04:i2:1": "anula",
          "token:rtg-2026:m29:aula-04:i2:3": "refuerza",
          "token:rtg-2026:m29:aula-04:i2:2": "brillante"
        }
      },
      "interaction:rtg-2026:m29:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: Toca la grasa bajo la piel en la imagen donde se aplicó supresión grasa.",
        "help": "Busca la imagen donde la banda de grasa bajo la piel se volvió oscura.",
        "feedback": {
          "correct": "Así es: con supresión grasa, la señal de la grasa bajo la piel se anula y se vuelve oscura.",
          "incorrect": "Compara la grasa bajo la piel en ambas imágenes: donde permanece brillante, no se usó supresión."
        },
        "prompt": "Toca la grasa bajo la piel en la imagen donde se aplicó supresión grasa.",
        "regions": {
          "region:rtg-2026:m29:aula-04:i3:1": "Grasa bajo la piel, imagen 1",
          "region:rtg-2026:m29:aula-04:i3:2": "Grasa bajo la piel, imagen 2",
          "region:rtg-2026:m29:aula-04:i3:3": "Columna, imagen 1",
          "region:rtg-2026:m29:aula-04:i3:4": "Columna, imagen 2"
        }
      },
      "interaction:rtg-2026:m29:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa qué debes hacer cuando aparece una banda brillante de grasa junto a un objeto en una serie con supresión grasa.",
        "help": "Pregunta por cada afirmación: ¿es describir y avisar, o decidir por tu cuenta?",
        "feedback": {
          "correct": "Así es: describes el hallazgo, consideras el metal cercano como posibilidad y dejas la decisión al equipo.",
          "incorrect": "Relee el final del concepto: describes la banda y el objeto, sin ajustar, repetir ni sacar conclusiones."
        },
        "prompt": "Evalúa qué debes hacer cuando aparece una banda brillante de grasa junto a un objeto en una serie con supresión grasa.",
        "statements": {
          "statement:rtg-2026:m29:aula-04:i4:1": {
            "text": "Describes al equipo la banda brillante y el objeto cercano.",
            "explanation": "Verdadero: describir la banda y el objeto da al equipo la información necesaria para evaluar."
          },
          "statement:rtg-2026:m29:aula-04:i4:2": {
            "text": "Repites la serie con otro ajuste hasta que la banda desaparezca.",
            "explanation": "Falso: ajustar y repetir la serie no es tarea del estudiante. Decide el equipo."
          },
          "statement:rtg-2026:m29:aula-04:i4:3": {
            "text": "Concluyes que el objeto es seguro porque la imagen se ve legible.",
            "explanation": "Falso: una imagen legible no demuestra que un objeto sea seguro. Solo el equipo evalúa la seguridad."
          },
          "statement:rtg-2026:m29:aula-04:i4:4": {
            "text": "El metal cercano es una causa posible de que la supresión grasa falle allí.",
            "explanation": "Verdadero: el metal distorsiona el campo magnético y puede hacer que la supresión grasa falle cerca."
          }
        }
      },
      "interaction:rtg-2026:m29:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: En una serie de columna con supresión grasa del Sr. Otavio, aparece una banda brillante de grasa alrededor de un tornillo ya registrado en su historia clínica. Selecciona todo lo que coincide con esta lección.",
        "help": "Un tornillo es metálico. ¿Qué dijo esta lección sobre el metal junto a la supresión grasa?",
        "feedback": {
          "correct": "Así es: relacionas la banda con el metal cercano y la describes, sin ajustar ni sacar conclusiones.",
          "incorrect": "Revisa qué te faltó o marcaste de más: el fallo cerca del metal y describirlo al equipo son las opciones que corresponden."
        },
        "prompt": "En una serie de columna con supresión grasa del Sr. Otavio, aparece una banda brillante de grasa alrededor de un tornillo ya registrado en su historia clínica. Selecciona todo lo que coincide con esta lección.",
        "options": {
          "option:rtg-2026:m29:aula-04:i5:a": {
            "label": "La banda brillante demuestra que el tornillo se aflojó",
            "explanation": "La banda brillante es grasa sin suprimir y no demuestra que el tornillo se haya aflojado."
          },
          "option:rtg-2026:m29:aula-04:i5:b": {
            "label": "El tornillo puede distorsionar el campo y hacer fallar la supresión",
            "explanation": "Un tornillo es metálico y la supresión grasa puede fallar cerca de metal."
          },
          "option:rtg-2026:m29:aula-04:i5:c": {
            "label": "Ajustas la supresión grasa hasta que desaparezca la banda",
            "explanation": "Ajustar la supresión modifica el protocolo, lo cual no es tarea del estudiante."
          },
          "option:rtg-2026:m29:aula-04:i5:d": {
            "label": "Describes dónde está la banda y dejas que el equipo evalúe",
            "explanation": "Describir la ubicación y el aspecto de la banda y esperar al equipo es tu papel."
          },
          "option:rtg-2026:m29:aula-04:i5:e": {
            "label": "Como el tornillo figura en la historia clínica, no hace falta avisar",
            "explanation": "Que el tornillo conste en la historia clínica no evita avisar: toda marca nueva en la imagen se comunica al equipo."
          }
        }
      },
      "step:rtg-2026:m29:aula-04:fecho": {
        "kind": "presentation",
        "title": "Ya sabes leer la supresión grasa",
        "body": "Ahora sabes qué cambia la supresión grasa al oscurecer la grasa bajo la piel, y reconoces una banda brillante cerca de metal en una serie descrita como posible fallo de supresión. Lo informas al equipo sin ajustar nada.",
        "dialogue": {
          "lines": [
            {
              "text": "Banda brillante junto a metal: describe dónde está y llama al profesional de imagen."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m29:aula-05": {
      "step:rtg-2026:m29:aula-05:abertura": {
        "kind": "presentation",
        "title": "Tres artefactos comunes",
        "body": "Hoy aprenderás a reconocer signos de artefactos por movimiento, metal y solapamiento, y sabrás a quién avisar.",
        "dialogue": {
          "setting": "Sala de control",
          "lines": [
            {
              "text": "Salieron tres imágenes extrañas en la práctica y quiero ponerle nombre a cada una enseguida."
            },
            {
              "text": "Describe el artefacto antes de nombrarlo: ¿dónde está y qué aspecto tiene?"
            },
            {
              "text": "Y cuando aparece una marca que nadie esperaba, ¿qué va antes de cualquier nombre?"
            }
          ]
        }
      },
      "step:rtg-2026:m29:aula-05:conceito": {
        "kind": "presentation",
        "title": "Tres signos, tres causas",
        "body": "El movimiento puede volver borrosos los contornos y dejar copias tenues repetidas de una estructura en el corte, llamadas artefacto fantasma. Quedarse quieto ayuda a reducir estos artefactos. El metal deja un vacío de señal negro con un borde brillante y deformado alrededor. El artefacto de solapamiento (aliasing) ocurre cuando anatomía fuera del campo de visión aparece en el lado opuesto de la imagen. El metal inesperado en una imagen exige detenerse y avisar al equipo. Tú describes el artefacto y su ubicación; el equipo evalúa la causa y decide los pasos siguientes. Nunca repites la serie por tu cuenta.",
        "keyPoints": [
          "Movimiento: contornos borrosos o copias tenues repetidas (artefacto fantasma).",
          "Metal: vacío de señal con borde brillante y deformado. Detente y avisa al equipo.",
          "Solapamiento: anatomía fuera del campo de visión aparece en el lado opuesto."
        ]
      },
      "interaction:rtg-2026:m29:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Según la lección anterior, ¿qué puede ocurrirle a la supresión grasa cerca de un objeto metálico?",
        "help": "Recuerda lo que indicó la lección anterior sobre la grasa brillante junto al metal.",
        "feedback": {
          "correct": "Cerca del metal, el campo magnético se distorsiona y la supresión grasa puede fallar, dejando grasa brillante.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Según la lección anterior, ¿qué puede ocurrirle a la supresión grasa cerca de un objeto metálico?",
        "options": {
          "option:rtg-2026:m29:aula-05:i1:a": {
            "label": "Puede anular también la señal del hueso vecino",
            "explanation": "La lección mostró un fallo de supresión que deja grasa brillante, no una anulación adicional."
          },
          "option:rtg-2026:m29:aula-05:i1:b": {
            "label": "Puede fallar y dejar una banda brillante de grasa",
            "explanation": "Cerca del metal, el campo magnético se distorsiona y la supresión grasa puede fallar, dejando grasa brillante."
          },
          "option:rtg-2026:m29:aula-05:i1:c": {
            "label": "Empieza a funcionar aún mejor, con más contraste",
            "explanation": "El metal interfiere con la supresión. El campo desigual permite que la grasa conserve señal."
          },
          "option:rtg-2026:m29:aula-05:i1:d": {
            "label": "No cambia nada: el metal no afecta la supresión",
            "explanation": "El metal sí interfiere: distorsiona el campo y la supresión puede fallar en la zona cercana."
          }
        }
      },
      "interaction:rtg-2026:m29:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Comparación: ¿Qué imagen muestra un vacío de señal oscuro con zonas muy brillantes alrededor junto a un implante?",
        "help": "Compara cómo se distribuyen las zonas claras y oscuras y observa qué aparece alrededor de cada una.",
        "feedback": {
          "correct": "Así es. En la Imagen B, el metal del implante distorsiona la imagen, con vacíos de señal en zonas oscuras y acumulación de señal en zonas brillantes.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué imagen muestra un vacío de señal oscuro con zonas muy brillantes alrededor junto a un implante?",
        "options": {
          "option:rtg-2026:m29:aula-05:i2:a": {
            "label": "Imagen A",
            "explanation": "En la Imagen A, el movimiento volvió borrosos los contornos. Busca un vacío de señal con brillo concentrado alrededor.",
            "imageAlt": "Corte axial del encéfalo en escala de grises, con contornos internos poco definidos y bandas difusas."
          },
          "option:rtg-2026:m29:aula-05:i2:b": {
            "label": "Imagen B",
            "explanation": "Así es. En la Imagen B, el metal del implante distorsiona la imagen, con vacíos de señal en zonas oscuras y acumulación de señal en zonas brillantes.",
            "imageAlt": "Corte sagital de RM de un hombro en escala de grises, con hueso, tejidos blandos y regiones localizadas de alto contraste cerca de la articulación."
          },
          "option:rtg-2026:m29:aula-05:i2:c": {
            "label": "Imagen C",
            "explanation": "En la Imagen C, partes de la esfera se proyectan sobre el borde opuesto al reducir el campo de visión. Eso es solapamiento.",
            "imageAlt": "Dos imágenes en escala de grises de una esfera de prueba. En la primera hay un único contorno redondeado. En la segunda, partes claras de la esfera aparecen en bordes opuestos."
          }
        }
      },
      "interaction:rtg-2026:m29:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada artefacto descrito según la causa con la que se relaciona.",
        "help": "Pregúntate qué produjo cada artefacto: ¿movimiento del paciente, un objeto o el campo de visión?",
        "feedback": {
          "correct": "Así es: las copias repetidas corresponden a movimiento, las manchas negras o bandas brillantes junto a objetos a metal, y reaparecer al otro lado a solapamiento.",
          "incorrect": "Relee los tres signos del concepto: copias tenues, vacío de señal con borde o banda brillante junto a un objeto y anatomía en el lado opuesto."
        },
        "prompt": "Clasifica cada artefacto descrito según la causa con la que se relaciona.",
        "categories": {
          "group:rtg-2026:m29:aula-05:i3:a": "Movimiento del paciente",
          "group:rtg-2026:m29:aula-05:i3:b": "Objeto metálico",
          "group:rtg-2026:m29:aula-05:i3:c": "Anatomía fuera del FOV"
        },
        "items": {
          "item:rtg-2026:m29:aula-05:i3:4": "Banda brillante de grasa pegada a un tornillo",
          "item:rtg-2026:m29:aula-05:i3:3": "Contorno del brazo reapareciendo al otro lado del tórax",
          "item:rtg-2026:m29:aula-05:i3:5": "Copias repetidas de la cabeza tras mover el cuello",
          "item:rtg-2026:m29:aula-05:i3:1": "Copias tenues del brazo repetidas fuera del cuerpo",
          "item:rtg-2026:m29:aula-05:i3:2": "Mancha negra con borde brillante junto a un clip"
        }
      },
      "interaction:rtg-2026:m29:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ronda rápida: Responde verdadero o falso para cada afirmación sobre los tres artefactos.",
        "help": "Lee con calma cada afirmación antes de responder.",
        "feedback": {
          "correct": "Así es: relacionaste cada artefacto con su causa y sabes a quién avisar.",
          "incorrect": "Repasa las afirmaciones: cada una explica el motivo en su retroalimentación."
        },
        "prompt": "Responde verdadero o falso para cada afirmación sobre los tres artefactos.",
        "statements": {
          "statement:rtg-2026:m29:aula-05:i4:1": {
            "text": "Las copias tenues repetidas de una estructura son señal de movimiento.",
            "explanation": "El movimiento durante la adquisición crea copias tenues repetidas llamadas artefacto fantasma."
          },
          "statement:rtg-2026:m29:aula-05:i4:2": {
            "text": "El metal cerca de la región puede dejar una zona negra sin señal.",
            "explanation": "El metal puede dejar un vacío de señal negro acompañado de distorsión alrededor."
          },
          "statement:rtg-2026:m29:aula-05:i4:3": {
            "text": "El solapamiento repite anatomía que ya estaba dentro del FOV.",
            "explanation": "El solapamiento proyecta en el lado opuesto anatomía que quedó fuera del campo de visión."
          },
          "statement:rtg-2026:m29:aula-05:i4:4": {
            "text": "Quedarse quieto ayuda a reducir el artefacto fantasma por movimiento.",
            "explanation": "Mantener al paciente inmóvil reduce el artefacto fantasma causado por movimiento."
          },
          "statement:rtg-2026:m29:aula-05:i4:5": {
            "text": "El solapamiento es señal de que el paciente se movió al explorar.",
            "explanation": "El solapamiento proviene de anatomía fuera del campo de visión, no del movimiento del paciente."
          },
          "statement:rtg-2026:m29:aula-05:i4:6": {
            "text": "Si aparece metal inesperado, debes repetir la serie por tu cuenta.",
            "explanation": "Ante metal inesperado te detienes y avisas al equipo. Repetir no depende de ti."
          },
          "statement:rtg-2026:m29:aula-05:i4:7": {
            "text": "Una mancha negra inesperada con borde brillante exige detenerse y avisar.",
            "explanation": "Un signo inesperado de metal exige detenerse y avisar al equipo para que evalúe."
          }
        }
      },
      "interaction:rtg-2026:m29:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: En una serie de pelvis descrita para la Sra. Zuleica, aparece una zona negra con borde brillante cerca de su cintura y no figura ningún objeto en su historia clínica. Selecciona todo lo que haces.",
        "help": "Aparece una mancha negra inesperada: ¿cuál es tu primer paso?",
        "feedback": {
          "correct": "Así es: te detienes, describes y esperas, dejando la causa en manos del equipo.",
          "incorrect": "Revisa qué te faltó o marcaste de más: detenerte, describir y esperar te corresponden; repetir, registrar una causa e interrogar son del equipo."
        },
        "prompt": "En una serie de pelvis descrita para la Sra. Zuleica, aparece una zona negra con borde brillante cerca de su cintura y no figura ningún objeto en su historia clínica. Selecciona todo lo que haces.",
        "options": {
          "option:rtg-2026:m29:aula-05:i5:a": {
            "label": "Repetir la serie usando otro campo de visión",
            "explanation": "Repetir la serie o cambiar el campo de visión no es tu tarea y no corrige un artefacto metálico."
          },
          "option:rtg-2026:m29:aula-05:i5:b": {
            "label": "Detenerte y decir al profesional de imagen qué ves y dónde",
            "explanation": "Detenerte y describir da al equipo tanto el aspecto como la ubicación exacta."
          },
          "option:rtg-2026:m29:aula-05:i5:c": {
            "label": "Anotar \"metal\" como causa confirmada de inmediato",
            "explanation": "Registrar una causa confirmada corresponde al equipo, no al estudiante."
          },
          "option:rtg-2026:m29:aula-05:i5:d": {
            "label": "Esperar a que el equipo decida cómo continuar",
            "explanation": "Esperar evita iniciar otra serie antes de que decida quien tiene autorización."
          },
          "option:rtg-2026:m29:aula-05:i5:e": {
            "label": "Interrogar a la paciente sobre si ocultó un objeto metálico",
            "explanation": "Interrogar a la paciente no es tu papel; la verificación de seguridad corresponde al equipo."
          }
        }
      },
      "step:rtg-2026:m29:aula-05:fecho": {
        "kind": "presentation",
        "title": "Ya reconoces tres artefactos",
        "body": "Ahora reconoces copias tenues como movimiento, vacío de señal con borde brillante como metal y anatomía del lado opuesto como solapamiento. También sabes que el metal inesperado exige detenerse y avisar al equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "Tu trabajo es describir la marca. Nombrar la causa y decidir cómo seguir corresponde al equipo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m29:aula-06": {
      "step:rtg-2026:m29:aula-06:abertura": {
        "kind": "presentation",
        "title": "Dentro del túnel del equipo de RM",
        "body": "Hoy aprenderás a preparar al paciente para el ruido, la duración y la inmovilidad, y a trasladar sus inquietudes al equipo.",
        "dialogue": {
          "setting": "Sala de preparación",
          "lines": [
            {
              "text": "¿Voy a estar mucho tiempo ahí adentro? Me preocupa no poder quedarme quieta.",
              "name": "Sra. Zuleica"
            },
            {
              "text": "Sé que el golpeteo puede ser molesto, pero no estoy segura de qué puedo decirle."
            },
            {
              "text": "Comparte lo que el equipo ya indicó y nunca prometas lo que no te corresponde prometer. Todo lo demás va al profesional de imagen."
            }
          ]
        }
      },
      "step:rtg-2026:m29:aula-06:conceito": {
        "kind": "presentation",
        "title": "Ruido, inmovilidad y tiempo",
        "body": "Dentro del túnel del equipo de RM, tres aspectos pesan en el paciente. El equipo produce golpeteos fuertes, por lo que se entrega protección auditiva. Moverse vuelve borrosa la imagen, por eso importa quedarse quieto. Algunas personas sienten encierro dentro del túnel; el profesional de imagen ve y escucha al paciente por el intercomunicador, y el paciente puede llamar al equipo con el timbre de llamada. Tú explicas solo lo que el equipo ya indicó, sin prometer duración ni resultados. Las dudas de duración van al profesional de imagen, y el equipo médico revisa y comunica los resultados.",
        "keyPoints": [
          "Ruido fuerte: se entrega protección auditiva.",
          "Quedarse quieto importa: moverse vuelve borrosa la imagen.",
          "Duración e imágenes: no prometes; responde el profesional de imagen."
        ]
      },
      "interaction:rtg-2026:m29:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Según la unidad de fundamentos, ¿qué elemento sostiene el paciente en la mano para llamar al equipo durante una serie?",
        "help": "Piensa en el elemento que se deja al alcance de la mano del paciente.",
        "feedback": {
          "correct": "El timbre de llamada queda en la mano del paciente para que pueda avisar al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Según la unidad de fundamentos, ¿qué elemento sostiene el paciente en la mano para llamar al equipo durante una serie?",
        "options": {
          "option:rtg-2026:m29:aula-06:i1:a": {
            "label": "La tarjeta del implante",
            "explanation": "La tarjeta del implante se usa en la verificación antes de entrar a la sala, no para llamar al equipo."
          },
          "option:rtg-2026:m29:aula-06:i1:b": {
            "label": "La bobina receptora",
            "explanation": "La bobina capta señal y va cerca de la región explorada; no sirve para llamar al equipo."
          },
          "option:rtg-2026:m29:aula-06:i1:c": {
            "label": "Los tapones auditivos",
            "explanation": "Los tapones auditivos atenúan el ruido, pero no avisan al equipo. Repasa qué va en la mano del paciente."
          },
          "option:rtg-2026:m29:aula-06:i1:d": {
            "label": "El timbre de llamada",
            "explanation": "El timbre de llamada queda en la mano del paciente para que pueda avisar al equipo."
          }
        }
      },
      "interaction:rtg-2026:m29:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Comparación: La Sra. Zuleica pregunta por qué debe quedarse quieta. ¿En qué imagen el movimiento restó nitidez a los contornos?",
        "help": "Compara la nitidez de los bordes y los pliegues cerebrales en ambas imágenes.",
        "feedback": {
          "correct": "Así es. En la Imagen B, el movimiento restó nitidez a los contornos.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "La Sra. Zuleica pregunta por qué debe quedarse quieta. ¿En qué imagen el movimiento restó nitidez a los contornos?",
        "options": {
          "option:rtg-2026:m29:aula-06:i2:a": {
            "label": "Imagen A",
            "explanation": "Mira con detalle el contorno cerebral en ambas imágenes. En la Imagen B está más borroso.",
            "imageAlt": "Corte sagital de RM del encéfalo en escala de grises, con los pliegues de la corteza y estructuras internas a lo largo del hemisferio cerebral."
          },
          "option:rtg-2026:m29:aula-06:i2:b": {
            "label": "Imagen B",
            "explanation": "Así es. En la Imagen B, el movimiento restó nitidez a los contornos.",
            "imageAlt": "Corte sagital de RM del encéfalo en escala de grises, al mismo nivel de la línea media, con los pliegues de la corteza y estructuras internas."
          }
        }
      },
      "interaction:rtg-2026:m29:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: La Sra. Zuleica está ansiosa antes de su examen. Ayúdala sin prometer lo que no te corresponde prometer.",
        "help": "Responde usando lo que el equipo ya indicó, sin prometer lo que no te corresponde.",
        "feedback": {
          "correct": "Así es: explicaste el ruido y el timbre de llamada, y dejaste la duración al profesional de imagen.",
          "incorrect": "Revisa la conversación: comparte solo lo indicado por el equipo, nunca prometas duración ni resultados y recuerda el timbre de llamada."
        },
        "prompt": "La Sra. Zuleica está ansiosa antes de su examen. Ayúdala sin prometer lo que no te corresponde prometer.",
        "name": "Sra. Zuleica",
        "turns": {
          "turn:rtg-2026:m29:aula-06:i3:1": {
            "line": "¿Todo ese ruido no me va a lastimar los oídos? Me dijeron que el equipo hace mucho ruido.",
            "options": {
              "option:rtg-2026:m29:aula-06:i3:1a": {
                "label": "Es solo un zumbido suave que apenas va a notar, así que quédese tranquila.",
                "reply": "¿Apenas notarlo? Todo el mundo me dijo que suena muy fuerte."
              },
              "option:rtg-2026:m29:aula-06:i3:1b": {
                "label": "Puede sonar fuerte, por eso el equipo le ofrece protección auditiva.",
                "reply": "Ah, entonces hay tapones auditivos. Eso me deja más tranquila."
              },
              "option:rtg-2026:m29:aula-06:i3:1c": {
                "label": "Usted se acostumbra en unos minutos, solo trate de no prestarle atención.",
                "reply": "¿En unos minutos? No estoy segura de poder acostumbrarme."
              }
            }
          },
          "turn:rtg-2026:m29:aula-06:i3:2": {
            "line": "¿Y cuánto tiempo voy a tener que quedarme quieta ahí adentro?",
            "options": {
              "option:rtg-2026:m29:aula-06:i3:2a": {
                "label": "Le preguntaré a la profesional de imagen cuánto dura.",
                "reply": "Está bien, prefiero escucharlo directamente de ella."
              },
              "option:rtg-2026:m29:aula-06:i3:2b": {
                "label": "Solo diez minutos rápidos, le prometo que pasa muy pronto.",
                "reply": "¿Solo diez minutos? De verdad espero que sea así."
              },
              "option:rtg-2026:m29:aula-06:i3:2c": {
                "label": "Depende de usted: si se queda quieta, termina antes.",
                "reply": "¿Depende de mí? Ahora me siento todavía más nerviosa."
              }
            }
          },
          "turn:rtg-2026:m29:aula-06:i3:3": {
            "line": "¿Y si ya no aguanto quedarme quieta?",
            "options": {
              "option:rtg-2026:m29:aula-06:i3:3a": {
                "label": "Aguante hasta el final y después conversamos con calma.",
                "reply": "¿Hasta el final? ¿Y si empiezo a sentirme mal?"
              },
              "option:rtg-2026:m29:aula-06:i3:3b": {
                "label": "Puede moverse un poco; la imagen se corrige sola después.",
                "reply": "¿Entonces puedo moverme? Creí que debía quedarme completamente quieta."
              },
              "option:rtg-2026:m29:aula-06:i3:3c": {
                "label": "Presione el timbre de llamada y el equipo acudirá.",
                "reply": "Ah, hay un timbre de llamada. Lo tendré bien sujeto."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m29:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada inquietud del paciente con lo que haces, según esta lección.",
        "help": "Separa lo que puedes explicar de lo que debe pasar al equipo.",
        "feedback": {
          "correct": "Así es: explicas lo que el equipo ya indicó y todo lo demás pasa al profesional de imagen.",
          "incorrect": "Revisa de nuevo: para el ruido hay protección auditiva, la duración corresponde al profesional de imagen, el temor al encierro requiere mencionar el timbre y los resultados son del equipo."
        },
        "prompt": "Relaciona cada inquietud del paciente con lo que haces, según esta lección.",
        "pairs": {
          "pair:rtg-2026:m29:aula-06:i4:1": {
            "left": "Preocupación por el ruido",
            "right": "Explicar que se entrega protección auditiva"
          },
          "pair:rtg-2026:m29:aula-06:i4:2": {
            "left": "Pregunta sobre la duración",
            "right": "Llevar la pregunta al profesional de imagen"
          },
          "pair:rtg-2026:m29:aula-06:i4:3": {
            "left": "Temor al espacio cerrado",
            "right": "Mencionar el timbre de llamada y avisar al equipo"
          },
          "pair:rtg-2026:m29:aula-06:i4:4": {
            "left": "Quiere saber qué muestran las imágenes",
            "right": "Decir que el equipo responsable comunica resultados"
          }
        }
      },
      "interaction:rtg-2026:m29:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: En simulación, el Sr. Otavio comenta que es su primera RM y que sintió ansiedad en un estudio anterior. Evalúa cada afirmación.",
        "help": "Pregunta por cada afirmación: ¿es trasladar al equipo o hacer una promesa?",
        "feedback": {
          "correct": "Escuchaste, mencionaste el timbre de llamada y evitaste promesas que no te corresponden.",
          "incorrect": "Relee el concepto: comparte lo indicado por el equipo, lleva inquietudes al profesional de imagen y evita promesas."
        },
        "prompt": "En simulación, el Sr. Otavio comenta que es su primera RM y que sintió ansiedad en un estudio anterior. Evalúa cada afirmación.",
        "statements": {
          "statement:rtg-2026:m29:aula-06:i5:1": {
            "text": "Lo escuchas y avisas al profesional de imagen antes de empezar.",
            "explanation": "Verdadero: comunicar su ansiedad al equipo antes de la serie ayuda a prepararse."
          },
          "statement:rtg-2026:m29:aula-06:i5:2": {
            "text": "Le aseguras que esta vez no sentirá ninguna molestia.",
            "explanation": "Falso: prometer cero molestias excede tu papel y puede no cumplirse."
          },
          "statement:rtg-2026:m29:aula-06:i5:3": {
            "text": "Le recuerdas que el timbre de llamada avisa al equipo si necesita ayuda.",
            "explanation": "Verdadero: el timbre de llamada es la forma de avisar al equipo durante la serie."
          },
          "statement:rtg-2026:m29:aula-06:i5:4": {
            "text": "Le dices que puede moverse con libertad porque la imagen se corrige sola.",
            "explanation": "Falso: moverse vuelve borrosa la imagen y el equipo no la corrige de forma automática."
          }
        }
      },
      "step:rtg-2026:m29:aula-06:fecho": {
        "kind": "presentation",
        "title": "Ya sabes preparar al paciente para el túnel",
        "body": "Ahora sabes explicar el ruido y la protección auditiva, por qué importa quedarse quieto y cómo funciona el timbre de llamada, sin prometer duración ni resultados. Todo lo demás va al profesional de imagen.",
        "dialogue": {
          "lines": [
            {
              "text": "Preparar a un paciente es compartir lo que sabes y trasladar el resto."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m29:aula-01:c1": {
      "prompt": "En el esquema, el tejido azul tiene la curva lenta en ambos gráficos: sube despacio a la izquierda y baja despacio a la derecha. ¿Qué par de tiempos le corresponde?",
      "options": {
        "option:rtg-2026:m29:aula-01:c1:a": "T1 largo y T2 largo",
        "option:rtg-2026:m29:aula-01:c1:b": "T1 corto y T2 corto",
        "option:rtg-2026:m29:aula-01:c1:c": "T1 largo y T2 corto",
        "option:rtg-2026:m29:aula-01:c1:d": "T1 corto y T2 largo"
      },
      "feedback": {
        "correct": "Subir despacio significa T1 largo y bajar despacio significa T2 largo, como el líquido en el esquema.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m29:aula-01:c2": {
      "prompt": "En el esquema, el tejido amarillo llega pronto a la meseta a la izquierda y pierde señal pronto a la derecha. ¿Qué lectura le corresponde?",
      "options": {
        "option:rtg-2026:m29:aula-01:c2:a": "T1 y T2 más largos que los del tejido azul",
        "option:rtg-2026:m29:aula-01:c2:b": "T1 y T2 más cortos que los del tejido azul",
        "option:rtg-2026:m29:aula-01:c2:c": "T1 más corto y T2 más largo que el tejido azul",
        "option:rtg-2026:m29:aula-01:c2:d": "T1 más largo y T2 más corto que el tejido azul"
      },
      "feedback": {
        "correct": "Recuperación rápida significa T1 corto y decaimiento rápido significa T2 corto, ambos menores que en el tejido azul.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m29:aula-02:c1": {
      "prompt": "En la línea de tiempo, ¿qué marca la llave que va del primer pulso al siguiente pulso?",
      "options": {
        "option:rtg-2026:m29:aula-02:c1:a": "TE, el intervalo desde el pulso hasta el eco",
        "option:rtg-2026:m29:aula-02:c1:b": "El T1 del tejido, tiempo de recuperación longitudinal",
        "option:rtg-2026:m29:aula-02:c1:c": "TR, el intervalo entre dos pulsos consecutivos",
        "option:rtg-2026:m29:aula-02:c1:d": "La duración del eco, desde su inicio hasta su fin"
      },
      "feedback": {
        "correct": "La llave de un pulso al siguiente marca el intervalo TR.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m29:aula-02:c2": {
      "prompt": "En el esquema, Duda midió desde el eco hasta el siguiente pulso y lo llamó TE. ¿Qué está mal en eso?",
      "options": {
        "option:rtg-2026:m29:aula-02:c2:a": "Nada: TE mide el tiempo restante después del eco",
        "option:rtg-2026:m29:aula-02:c2:b": "Ese tramo debe llamarse T1, tiempo de relajación",
        "option:rtg-2026:m29:aula-02:c2:c": "TE debe medirse de pulso a pulso, igual que TR",
        "option:rtg-2026:m29:aula-02:c2:d": "TE empieza en el pulso y termina en el centro del eco"
      },
      "feedback": {
        "correct": "TE comienza en el pulso de excitación y termina en el centro del eco, no después de él.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m29:aula-03:c1": {
      "prompt": "En una imagen de cabeza, los ventrículos son brillantes y la sustancia blanca es más oscura que la sustancia gris. ¿Qué ponderación corresponde?",
      "options": {
        "option:rtg-2026:m29:aula-03:c1:a": "Ponderada en T1, porque el líquido aparece brillante",
        "option:rtg-2026:m29:aula-03:c1:b": "Ponderada en T2, porque el líquido aparece brillante",
        "option:rtg-2026:m29:aula-03:c1:c": "Con supresión de líquido, pues la sustancia blanca es oscura",
        "option:rtg-2026:m29:aula-03:c1:d": "Ninguna: solo la grasa permite conocer la ponderación"
      },
      "feedback": {
        "correct": "El líquido brillante con sustancia blanca más oscura que la gris corresponde a la ponderación en T2.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m29:aula-03:c2": {
      "prompt": "En una imagen de cabeza, el líquido es oscuro y la grasa del cuero cabelludo es brillante. ¿Qué más esperas ver si es ponderada en T1?",
      "options": {
        "option:rtg-2026:m29:aula-03:c2:a": "Ventrículos tan brillantes como la grasa del cuero cabelludo",
        "option:rtg-2026:m29:aula-03:c2:b": "Sustancia blanca más oscura que la sustancia gris",
        "option:rtg-2026:m29:aula-03:c2:c": "Sustancia blanca más clara que la sustancia gris",
        "option:rtg-2026:m29:aula-03:c2:d": "Líquido brillante en todas las regiones del encéfalo"
      },
      "feedback": {
        "correct": "En las imágenes ponderadas en T1, la sustancia blanca es más clara que la sustancia gris.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m29:aula-04:c1": {
      "prompt": "En una imagen con supresión grasa, la grasa bajo la piel se ve oscura. ¿Qué indica esto?",
      "options": {
        "option:rtg-2026:m29:aula-04:c1:a": "El paciente carece de grasa corporal en esa zona",
        "option:rtg-2026:m29:aula-04:c1:b": "Hay metal situado cerca de la región explorada",
        "option:rtg-2026:m29:aula-04:c1:c": "El paciente se movió durante la adquisición",
        "option:rtg-2026:m29:aula-04:c1:d": "La señal de la grasa se anuló, como se esperaba"
      },
      "feedback": {
        "correct": "La supresión grasa anula la señal de la grasa y hace que aparezca oscura.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m29:aula-04:c2": {
      "prompt": "¿En qué situación puede fallar la supresión grasa en una zona local?",
      "options": {
        "option:rtg-2026:m29:aula-04:c2:a": "Cuando el metal cercano distorsiona el campo magnético",
        "option:rtg-2026:m29:aula-04:c2:b": "Cuando el paciente respira despacio y con calma",
        "option:rtg-2026:m29:aula-04:c2:c": "Cuando se alarga demasiado el intervalo TE",
        "option:rtg-2026:m29:aula-04:c2:d": "Cuando la bobina está bien colocada sobre el paciente"
      },
      "feedback": {
        "correct": "El metal cercano distorsiona el campo y la supresión grasa puede fallar en esa zona.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m29:aula-05:c1": {
      "prompt": "En una serie de abdomen, una forma brillante se superpone al borde del cuerpo con el contorno exacto del brazo que quedó fuera del campo de visión en el otro lado. ¿Qué describes al profesional de imagen?",
      "options": {
        "option:rtg-2026:m29:aula-05:c1:a": "Que la paciente movió el brazo durante la serie",
        "option:rtg-2026:m29:aula-05:c1:b": "Que hay un objeto metálico pegado al borde del cuerpo",
        "option:rtg-2026:m29:aula-05:c1:c": "Que la forma coincide con el brazo del lado opuesto",
        "option:rtg-2026:m29:aula-05:c1:d": "Nada, porque esa forma es anatomía abdominal normal"
      },
      "feedback": {
        "correct": "Describir la forma y de dónde proviene orienta al equipo hacia un solapamiento; el equipo decide qué hacer con la serie.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m29:aula-05:c2": {
      "prompt": "Una serie muestra una mancha negra inesperada con un borde brillante y deformado. ¿Qué haces primero?",
      "options": {
        "option:rtg-2026:m29:aula-05:c2:a": "Repetir la serie con un campo de visión más amplio",
        "option:rtg-2026:m29:aula-05:c2:b": "Anotar \"artefacto de movimiento\" y seguir el examen",
        "option:rtg-2026:m29:aula-05:c2:c": "Preguntar al paciente si ocultó algo metálico",
        "option:rtg-2026:m29:aula-05:c2:d": "Detenerte y describir la marca y su lugar al equipo"
      },
      "feedback": {
        "correct": "Un signo inesperado de metal exige detenerse y avisar al equipo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m29:aula-06:c1": {
      "prompt": "Un paciente pregunta cuánto va a durar la serie. ¿Qué respuesta te corresponde?",
      "options": {
        "option:rtg-2026:m29:aula-06:c1:a": "Decir que el profesional de imagen indica el tiempo y llamarlo",
        "option:rtg-2026:m29:aula-06:c1:b": "Dar una estimación aproximada para tranquilizar al paciente",
        "option:rtg-2026:m29:aula-06:c1:c": "Decir que solo depende de qué tan quieto se quede adentro",
        "option:rtg-2026:m29:aula-06:c1:d": "Decir que es mejor no preocuparse por el tiempo"
      },
      "feedback": {
        "correct": "El profesional de imagen indica la duración del examen y tú lo llamas.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m29:aula-06:c2": {
      "prompt": "¿Qué ayuda a prevenir el quedarse quieto en una imagen de RM?",
      "options": {
        "option:rtg-2026:m29:aula-06:c2:a": "El vacío de señal negro que suele dejar el metal",
        "option:rtg-2026:m29:aula-06:c2:b": "Borrosidad y copias tenues del artefacto fantasma",
        "option:rtg-2026:m29:aula-06:c2:c": "El solapamiento de anatomía fuera del campo de visión",
        "option:rtg-2026:m29:aula-06:c2:d": "El golpeteo fuerte que suena durante la serie"
      },
      "feedback": {
        "correct": "Moverse vuelve borrosa la imagen y crea copias tenues de artefacto fantasma; quedarse quieto ayuda a evitar ambos.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m29:aula-01": {
      "hook": "Completa la frase: si la curva del gráfico sube hacia arriba, muestra ...",
      "guided": {
        "prompt": "En un gráfico, la curva sube hacia una meseta. ¿Qué muestra?",
        "options": {
          "option:rtg-2026:m29:aula-01:rg:a": "Pérdida de señal transversal, descrita por T2",
          "option:rtg-2026:m29:aula-01:rg:b": "La frecuencia del pulso de radiofrecuencia",
          "option:rtg-2026:m29:aula-01:rg:c": "El ruido acústico que producen las bobinas de gradiente",
          "option:rtg-2026:m29:aula-01:rg:d": "Recuperación de la magnetización longitudinal (T1)"
        },
        "feedback": {
          "correct": "Una curva ascendente muestra la recuperación de la magnetización longitudinal, cuya constante es T1.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un artículo afirma: \"Cuanto más largo es el T2, más rápido desaparece la señal\". ¿Qué corrección alinea la frase con esta lección?",
        "options": {
          "option:rtg-2026:m29:aula-01:rt:a": "Cuanto más largo es el T2, más rápido recupera el tejido",
          "option:rtg-2026:m29:aula-01:rt:b": "Cuanto más largo es el T1, más rápido desaparece la señal",
          "option:rtg-2026:m29:aula-01:rt:c": "Cuanto más largo es el T2, más lento desaparece la señal",
          "option:rtg-2026:m29:aula-01:rt:d": "La frase es exacta tal como está escrita"
        },
        "feedback": {
          "correct": "Un T2 largo implica una curva que baja despacio, así que la señal transversal dura más.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m29:aula-02": {
      "hook": "Completa la frase: TE empieza en el pulso y termina en el ...",
      "guided": {
        "prompt": "¿Qué punto de la línea de tiempo cierra TE?",
        "options": {
          "option:rtg-2026:m29:aula-02:rg:a": "El siguiente pulso de excitación",
          "option:rtg-2026:m29:aula-02:rg:b": "El centro del eco",
          "option:rtg-2026:m29:aula-02:rg:c": "El primer pulso de excitación",
          "option:rtg-2026:m29:aula-02:rg:d": "El final de la meseta de recuperación"
        },
        "feedback": {
          "correct": "TE va desde el pulso hasta el centro del eco.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un compañero dice: \"Si el eco llega más tarde después del pulso, el intervalo que aumenta es TR\". ¿Qué corrección corresponde?",
        "options": {
          "option:rtg-2026:m29:aula-02:rt:a": "Aumenta TE; TR sigue yendo de pulso a pulso",
          "option:rtg-2026:m29:aula-02:rt:b": "Nada: un eco más tardío hace que aumente TR",
          "option:rtg-2026:m29:aula-02:rt:c": "Aumenta T1 porque el tejido se recupera más lento",
          "option:rtg-2026:m29:aula-02:rt:d": "Tanto TE como TR aumentan exactamente lo mismo"
        },
        "feedback": {
          "correct": "Un eco más tardío alarga el intervalo de pulso a eco, TE. TR sigue yendo de pulso a pulso.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m29:aula-03": {
      "hook": "Completa la frase: en una imagen ponderada en T2, el líquido en los ventrículos aparece ...",
      "guided": {
        "prompt": "¿Cómo aparece el líquido ventricular en una imagen ponderada en T2?",
        "options": {
          "option:rtg-2026:m29:aula-03:rg:a": "Brillante, destacando con claridad",
          "option:rtg-2026:m29:aula-03:rg:b": "Oscuro, igual que en T1",
          "option:rtg-2026:m29:aula-03:rg:c": "Ausente en la imagen",
          "option:rtg-2026:m29:aula-03:rg:d": "Del mismo tono que la sustancia gris"
        },
        "feedback": {
          "correct": "En una imagen ponderada en T2, el líquido aparece brillante.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En un corte de columna, el líquido dentro del conducto vertebral aparece brillante. ¿Qué ponderación corresponde?",
        "options": {
          "option:rtg-2026:m29:aula-03:rt:a": "Ponderada en T1, que hace brillante el líquido",
          "option:rtg-2026:m29:aula-03:rt:b": "Con supresión de líquido, que hace brillante el líquido",
          "option:rtg-2026:m29:aula-03:rt:c": "Imposible saberlo: cada región cambia la regla",
          "option:rtg-2026:m29:aula-03:rt:d": "Ponderada en T2, que hace brillante el líquido"
        },
        "feedback": {
          "correct": "El líquido brillante corresponde a la ponderación en T2.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m29:aula-04": {
      "hook": "Completa la frase: con supresión grasa, la grasa bajo la piel se vuelve ...",
      "guided": {
        "prompt": "¿Cómo aparece la grasa bajo la piel en una imagen con supresión grasa?",
        "options": {
          "option:rtg-2026:m29:aula-04:rg:a": "Más brillante que en la imagen sin supresión",
          "option:rtg-2026:m29:aula-04:rg:b": "Duplicada en el lado opuesto de la imagen",
          "option:rtg-2026:m29:aula-04:rg:c": "Oscura, porque su señal fue anulada",
          "option:rtg-2026:m29:aula-04:rg:d": "Igual que en la imagen sin supresión"
        },
        "feedback": {
          "correct": "La supresión grasa anula la señal de la grasa, por lo que se ve oscura.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En otra región del cuerpo, en una serie con supresión grasa, aparece una banda brillante de grasa justo al lado de un clip. ¿Qué debes describir al equipo?",
        "options": {
          "option:rtg-2026:m29:aula-04:rt:a": "Que el paciente acumuló más grasa en esa zona",
          "option:rtg-2026:m29:aula-04:rt:b": "La banda brillante, el clip y el posible fallo",
          "option:rtg-2026:m29:aula-04:rt:c": "Que el clip es seguro porque la imagen salió bien",
          "option:rtg-2026:m29:aula-04:rt:d": "Que la serie debe repetirse con un ajuste nuevo"
        },
        "feedback": {
          "correct": "Describir la banda, el clip y el posible fallo de supresión da al equipo lo que necesita.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m29:aula-05": {
      "hook": "Completa la frase: junto al vacío de señal causado por metal, el borde se ve ...",
      "guided": {
        "prompt": "Alrededor de un artefacto metálico, ¿cómo aparece el borde junto al vacío de señal?",
        "options": {
          "option:rtg-2026:m29:aula-05:rg:a": "Oscuro y recto, igual que el vacío de señal",
          "option:rtg-2026:m29:aula-05:rg:b": "Brillante y deformado, con acumulación de señal",
          "option:rtg-2026:m29:aula-05:rg:c": "Repetido en copias tenues a lo largo del corte",
          "option:rtg-2026:m29:aula-05:rg:d": "Desplazado al borde opuesto de la imagen"
        },
        "feedback": {
          "correct": "El metal quita señal en un punto y la acumula al lado, haciendo el borde brillante y deformado.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un material dice: \"El artefacto fantasma en RM indica metal dentro del cuerpo del paciente\". ¿Qué corrección coincide con esta lección?",
        "options": {
          "option:rtg-2026:m29:aula-05:rt:a": "Nada: el artefacto fantasma y el metal son lo mismo",
          "option:rtg-2026:m29:aula-05:rt:b": "El artefacto fantasma corresponde a solapamiento, no a metal",
          "option:rtg-2026:m29:aula-05:rt:c": "El artefacto fantasma es movimiento; el metal deja vacío",
          "option:rtg-2026:m29:aula-05:rt:d": "El artefacto fantasma siempre prueba que hay un implante"
        },
        "feedback": {
          "correct": "El artefacto fantasma proviene del movimiento. El metal deja un vacío de señal con distorsión.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m29:aula-06": {
      "hook": "Completa la frase: si un paciente siente incomodidad en un espacio cerrado, puede avisar al equipo usando el ...",
      "guided": {
        "prompt": "Un paciente dice que siente ansiedad en espacios cerrados. ¿Cómo puede avisar al equipo durante la serie?",
        "options": {
          "option:rtg-2026:m29:aula-06:rg:a": "Con los tapones auditivos, que atenúan el ruido",
          "option:rtg-2026:m29:aula-06:rg:b": "Con la bobina, que queda cerca del cuerpo",
          "option:rtg-2026:m29:aula-06:rg:c": "Con el timbre de llamada, en su mano",
          "option:rtg-2026:m29:aula-06:rg:d": "Con la puerta de la sala, empujándola"
        },
        "feedback": {
          "correct": "El timbre de llamada en la mano del paciente avisa al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En simulación, un niño pregunta si la RM va a doler. ¿Qué respuesta te corresponde?",
        "options": {
          "option:rtg-2026:m29:aula-06:rt:a": "Asegurar que no dolerá nada para que se relaje",
          "option:rtg-2026:m29:aula-06:rt:b": "Decirle que debe ser valiente y quedarse quieto",
          "option:rtg-2026:m29:aula-06:rt:c": "Responder que depende de lo que muestre la imagen",
          "option:rtg-2026:m29:aula-06:rt:d": "Explicar lo que sabes y consultar al profesional de imagen"
        },
        "feedback": {
          "correct": "Compartir lo que sabes y llevar el resto al profesional de imagen es tu papel.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
