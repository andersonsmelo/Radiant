// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M19_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m19",
  "unitId": "unit:rtg-2026:m19",
  "contentVersion": "rtg-2026-m19-v1",
  "locale": "es",
  "materialSha256": "5a127ae729b9917d1fd2c064df41c1713caadacc76f6264fbe849b1f7f14dc90",
  "presentation": {
    "title": "Electricidad, tubo de rayos X y generador",
    "description": "Mira dentro del equipo: de dónde proviene la alta tensión, qué hacen el filamento y el ánodo dentro del tubo de rayos X, qué muestra el espectro y cómo cuidar el tubo.",
    "unitTitle": "Electricidad, tubo de rayos X y generador",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Electricidad, tubo de rayos X y generador."
    }
  },
  "activities": {
    "activity:rtg-2026:m19:aula-01": {
      "step:rtg-2026:m19:aula-01:abertura": {
        "kind": "presentation",
        "title": "De la red eléctrica al tubo",
        "body": "Hoy aprenderás a nombrar los bloques del generador y explicar qué hace cada uno entre la red eléctrica y el tubo de rayos X.",
        "dialogue": {
          "setting": "Laboratorio didáctico de equipos",
          "lines": [
            {
              "text": "Abrí el esquema del generador y parece un mapa de metro. ¿Por dónde entra la energía?"
            },
            {
              "text": "Por la red eléctrica, como en un enchufe. Todo lo demás prepara esa energía para el tubo."
            },
            {
              "text": "¿Seguimos el cable, bloque por bloque?"
            }
          ]
        }
      },
      "step:rtg-2026:m19:aula-01:conceito": {
        "kind": "presentation",
        "title": "De la red eléctrica al tubo de rayos X",
        "body": "La red eléctrica entrega tensión alterna relativamente baja. El transformador de alta tensión la eleva porque su devanado secundario tiene más espiras que el devanado primario. Después, el rectificador, un puente de diodos, hace que la corriente circule en un solo sentido. Recién entonces la alta tensión llega al tubo de rayos X, entre cátodo y ánodo. Un segundo transformador, más pequeño, suministra al filamento la corriente que lo calienta. La secuencia enseñada aquí es: red eléctrica, transformador de alta tensión, rectificador y tubo. Este esquema está simplificado: un generador real incluye más etapas.",
        "keyPoints": [
          "El transformador de alta tensión eleva la tensión alterna.",
          "El rectificador mantiene la corriente en un solo sentido.",
          "Un transformador más pequeño alimenta el filamento."
        ]
      },
      "interaction:rtg-2026:m19:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la M03 viste que un transformador depende de un campo magnético variable. ¿Qué tipo de tensión debe recibir su devanado primario?",
        "help": "Piensa en qué hace que el campo magnético varíe con el tiempo.",
        "feedback": {
          "correct": "Exacto: la tensión alterna cambia de forma continua, y el campo variable induce tensión en el secundario.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la M03 viste que un transformador depende de un campo magnético variable. ¿Qué tipo de tensión debe recibir su devanado primario?",
        "options": {
          "option:rtg-2026:m19:aula-01:i1:a": {
            "label": "Tensión continua estable, como la de una pila",
            "explanation": "Con tensión estable el campo magnético no varía, así que no se induce tensión en el devanado secundario."
          },
          "option:rtg-2026:m19:aula-01:i1:b": {
            "label": "Tensión alterna, que hace variar el campo",
            "explanation": "Exacto: la tensión alterna cambia de forma continua, y el campo variable induce tensión en el secundario."
          },
          "option:rtg-2026:m19:aula-01:i1:c": {
            "label": "Cualquier tensión, siempre que sea bastante alta",
            "explanation": "El valor alto no basta: inducir tensión en el secundario requiere un campo variable, no solo alta tensión."
          },
          "option:rtg-2026:m19:aula-01:i1:d": {
            "label": "Tensión nula, pues el campo hace todo el trabajo",
            "explanation": "Sin tensión en el devanado primario no hay corriente ni campo magnético, por lo que nada se induce."
          }
        }
      },
      "interaction:rtg-2026:m19:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena el recorrido de la energía eléctrica por el generador según lo enseñado en esta lección.",
        "help": "Empieza por lo que entra al generador y termina en el componente que usa la alta tensión.",
        "feedback": {
          "correct": "Así es: de la red eléctrica al tubo, cada bloque prepara la energía para el siguiente.",
          "incorrect": "Relee el concepto: la tensión se eleva antes de rectificarse y solo después llega al tubo."
        },
        "prompt": "Ordena el recorrido de la energía eléctrica por el generador según lo enseñado en esta lección.",
        "items": {
          "item:rtg-2026:m19:aula-01:i2:1": "La red eléctrica entrega tensión alterna baja",
          "item:rtg-2026:m19:aula-01:i2:2": "El transformador de alta tensión eleva la tensión",
          "item:rtg-2026:m19:aula-01:i2:4": "El tubo de rayos X recibe alta tensión entre cátodo y ánodo",
          "item:rtg-2026:m19:aula-01:i2:3": "El rectificador mantiene la corriente en un solo sentido"
        }
      },
      "interaction:rtg-2026:m19:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Etiqueta los cinco bloques del generador tocando una ficha y luego el punto correspondiente.",
        "help": "Sigue el cable desde la red eléctrica avanzando de izquierda a derecha.",
        "feedback": {
          "correct": "Buen trabajo: identificaste los cinco bloques del generador según su posición en el esquema.",
          "incorrect": "Al menos un bloque está mal ubicado: sigue el recorrido desde la red eléctrica al tubo y revisa el bloque pequeño de abajo."
        },
        "prompt": "Etiqueta los cinco bloques del generador tocando una ficha y luego el punto correspondiente.",
        "points": {
          "point:rtg-2026:m19:aula-01:i3:1": "a la izquierda, el círculo con una onda dentro",
          "point:rtg-2026:m19:aula-01:i3:2": "arriba a la izquierda, dos bobinas, más espiras a la derecha",
          "point:rtg-2026:m19:aula-01:i3:3": "arriba en el centro, el rombo con cuatro flechas",
          "point:rtg-2026:m19:aula-01:i3:4": "a la derecha, la cápsula con una espiral y una placa",
          "point:rtg-2026:m19:aula-01:i3:5": "abajo, el par pequeño de bobinas con pocas espiras"
        },
        "labels": {
          "label:rtg-2026:m19:aula-01:i3:3": "Rectificador",
          "label:rtg-2026:m19:aula-01:i3:2": "Transformador de alta tensión",
          "label:rtg-2026:m19:aula-01:i3:4": "Tubo de rayos X",
          "label:rtg-2026:m19:aula-01:i3:5": "Transformador del filamento",
          "label:rtg-2026:m19:aula-01:i3:1": "Red eléctrica",
          "label:rtg-2026:m19:aula-01:i3:6": "Colimador"
        }
      },
      "interaction:rtg-2026:m19:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada bloque del generador con su función.",
        "help": "Revisa qué bloque aparece primero en el recorrido y qué hace con la tensión.",
        "feedback": {
          "correct": "Bien relacionado: cada bloque cumple una función concreta y juntos alimentan el tubo.",
          "incorrect": "Hay al menos un par intercambiado: recuerda qué bloque eleva la tensión, cuál define el sentido y cuál alimenta el filamento."
        },
        "prompt": "Relaciona cada bloque del generador con su función.",
        "pairs": {
          "pair:rtg-2026:m19:aula-01:i4:1": {
            "left": "Red eléctrica",
            "right": "Suministra la tensión alterna de partida"
          },
          "pair:rtg-2026:m19:aula-01:i4:2": {
            "left": "Transformador de alta tensión",
            "right": "Eleva la tensión alterna"
          },
          "pair:rtg-2026:m19:aula-01:i4:3": {
            "left": "Rectificador",
            "right": "Mantiene la corriente en un solo sentido"
          },
          "pair:rtg-2026:m19:aula-01:i4:4": {
            "left": "Transformador del filamento",
            "right": "Entrega al filamento la corriente que lo calienta"
          }
        }
      },
      "interaction:rtg-2026:m19:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: En un esquema didáctico, el generador no tiene rectificador. Evalúa cada afirmación.",
        "help": "Recuerda qué bloque controla el sentido de la corriente y cuál alimenta solo el filamento.",
        "feedback": {
          "correct": "Buen trabajo: distinguiste la función de cada bloque incluso al faltar uno de ellos.",
          "incorrect": "Relee el concepto: el transformador de alta tensión eleva, el puente de diodos rectifica y el transformador pequeño calienta el filamento."
        },
        "prompt": "En un esquema didáctico, el generador no tiene rectificador. Evalúa cada afirmación.",
        "statements": {
          "statement:rtg-2026:m19:aula-01:i5:1": {
            "text": "Sin el rectificador, la tensión en el tubo sigue invirtiendo su sentido.",
            "explanation": "Verdadero: el transformador solo eleva la tensión alterna; el puente de diodos es lo que fija un solo sentido."
          },
          "statement:rtg-2026:m19:aula-01:i5:2": {
            "text": "El transformador del filamento pasa a elevar la tensión del tubo.",
            "explanation": "Falso: el transformador pequeño solo alimenta el filamento; la tensión del tubo la eleva el de alta tensión."
          },
          "statement:rtg-2026:m19:aula-01:i5:3": {
            "text": "El filamento sigue alimentado por el transformador pequeño.",
            "explanation": "Verdadero: en este esquema el transformador pequeño se conecta a la red y calienta el filamento sin pasar por el rectificador."
          },
          "statement:rtg-2026:m19:aula-01:i5:4": {
            "text": "La red eléctrica ya entrega la alta tensión que usa el tubo de rayos X.",
            "explanation": "Falso: la red entrega una tensión mucho menor; el transformador de alta tensión la eleva antes del tubo."
          }
        }
      },
      "step:rtg-2026:m19:aula-01:fecho": {
        "kind": "presentation",
        "title": "Sabes leer el generador",
        "body": "Ahora puedes nombrar los bloques del generador en orden (red eléctrica, transformador de alta tensión, rectificador y tubo de rayos X) y explicar la función de cada uno, incluido el transformador del filamento.",
        "dialogue": {
          "lines": [
            {
              "text": "Este mapa volverá en cada próxima lección. Ten siempre presente el orden."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m19:aula-02": {
      "step:rtg-2026:m19:aula-02:abertura": {
        "kind": "presentation",
        "title": "Elevar y rectificar",
        "body": "Hoy aprenderás a explicar por qué se eleva y se rectifica la tensión y qué muestra el rizado de tensión.",
        "dialogue": {
          "setting": "Mesa de laboratorio con osciloscopio didáctico",
          "lines": [
            {
              "text": "La pantalla muestra tres ondas apiladas. ¿Cuál de ellas es la tensión que realmente llega al tubo?"
            },
            {
              "text": "Depende del generador. Cada trazo muestra una etapa del recorrido, y la diferencia entre ellos tiene nombre."
            },
            {
              "text": "¿Listo para leer lo que nos dice cada onda?"
            }
          ]
        }
      },
      "step:rtg-2026:m19:aula-02:conceito": {
        "kind": "presentation",
        "title": "Elevar, rectificar y alisar",
        "body": "El transformador trabaja solo con tensión alterna, que invierte su sentido cada semiciclo, y la eleva según la relación de transformación. El puente de diodos rectifica: invierte el semiciclo negativo y fija un solo sentido, aunque cae a cero cada semiciclo. El rizado de tensión mide cuánto oscila la tensión entre picos y valles. Los generadores de alta frecuencia reducen el rizado y mantienen la tensión casi constante. El tiempo va en horizontal; la tensión, en vertical.",
        "keyPoints": [
          "Rectificar mantiene la tensión en un solo sentido.",
          "El rizado mide cuánto oscila la tensión.",
          "Generador de alta frecuencia: rizado muy bajo."
        ]
      },
      "interaction:rtg-2026:m19:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior, ¿qué bloque del generador va justo antes del rectificador?",
        "help": "Recuerda el orden: red eléctrica, transformador, rectificador y tubo.",
        "feedback": {
          "correct": "Exacto: primero se eleva la tensión y enseguida se rectifica.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior, ¿qué bloque del generador va justo antes del rectificador?",
        "options": {
          "option:rtg-2026:m19:aula-02:i1:a": {
            "label": "El transformador de alta tensión",
            "explanation": "Exacto: primero se eleva la tensión y enseguida se rectifica."
          },
          "option:rtg-2026:m19:aula-02:i1:b": {
            "label": "La red eléctrica de entrada",
            "explanation": "Entre la red eléctrica y el rectificador está el transformador de alta tensión."
          },
          "option:rtg-2026:m19:aula-02:i1:c": {
            "label": "El tubo de rayos X completo",
            "explanation": "El tubo es el último bloque: recibe la tensión ya rectificada."
          },
          "option:rtg-2026:m19:aula-02:i1:d": {
            "label": "El transformador del filamento",
            "explanation": "Ese bloque pequeño alimenta el filamento y no forma parte del circuito de alta tensión."
          }
        }
      },
      "interaction:rtg-2026:m19:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la frase sobre la tensión del generador usando las palabras del banco.",
        "help": "Una palabra trata sobre el sentido de la tensión y la otra sobre cuánto oscila.",
        "feedback": {
          "correct": "Exacto: rectificar mantiene un solo sentido y el rizado mide la oscilación.",
          "incorrect": "Piensa en qué hace el puente de diodos con el sentido de la tensión y cómo se llama la oscilación de la tensión."
        },
        "prompt": "Completa la frase sobre la tensión del generador usando las palabras del banco.",
        "segments": [
          "El puente de diodos ",
          " la tensión alterna, y el ",
          " mide cuánto oscila la tensión."
        ],
        "tokens": {
          "token:rtg-2026:m19:aula-02:i2:5": "frecuencia",
          "token:rtg-2026:m19:aula-02:i2:3": "eleva",
          "token:rtg-2026:m19:aula-02:i2:2": "rizado",
          "token:rtg-2026:m19:aula-02:i2:1": "rectifica",
          "token:rtg-2026:m19:aula-02:i2:4": "devanados"
        }
      },
      "interaction:rtg-2026:m19:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre la tensión que llega al tubo de rayos X.",
        "help": "En cada afirmación, pregúntate si habla del sentido de la tensión o de cuánto oscila.",
        "feedback": {
          "correct": "Muy bien: separaste elevar, rectificar y reducir el rizado de tensión.",
          "incorrect": "Relee el concepto: el transformador eleva, el puente de diodos rectifica y el tipo de generador define cuánto rizado queda."
        },
        "prompt": "Evalúa cada afirmación sobre la tensión que llega al tubo de rayos X.",
        "statements": {
          "statement:rtg-2026:m19:aula-02:i3:1": {
            "text": "Con un rizado alto, la tensión oscila más entre picos y valles.",
            "explanation": "Verdadero: el rizado de tensión es precisamente esa oscilación entre picos y valles."
          },
          "statement:rtg-2026:m19:aula-02:i3:2": {
            "text": "La rectificación de onda completa elimina por completo todo el rizado.",
            "explanation": "Falso: invertir el semiciclo negativo deja un solo sentido, pero la tensión sigue cayendo a cero cada semiciclo."
          },
          "statement:rtg-2026:m19:aula-02:i3:3": {
            "text": "El puente de diodos eleva la tensión alterna que viene de la red eléctrica.",
            "explanation": "Falso: el transformador eleva la tensión mediante su relación de espiras; el puente solo fija un sentido."
          },
          "statement:rtg-2026:m19:aula-02:i3:4": {
            "text": "Algunos generadores entregan tensión casi constante con rizado bajo.",
            "explanation": "Verdadero: los generadores de alta frecuencia, por ejemplo, mantienen la tensión casi constante con bajo rizado."
          }
        }
      },
      "interaction:rtg-2026:m19:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada onda o término con lo que muestra.",
        "help": "Revisa primero el sentido de la tensión y luego si el trazo cae hasta cero.",
        "feedback": {
          "correct": "Exacto: interpretaste correctamente qué representa cada trazo y cada término.",
          "incorrect": "Hay al menos un par intercambiado: comprueba qué trazo invierte su sentido y cuál cae a cero."
        },
        "prompt": "Relaciona cada onda o término con lo que muestra.",
        "pairs": {
          "pair:rtg-2026:m19:aula-02:i4:1": {
            "left": "Onda alterna",
            "right": "Invierte su sentido en cada semiciclo"
          },
          "pair:rtg-2026:m19:aula-02:i4:2": {
            "left": "Trazo rectificado de onda completa",
            "right": "Un solo sentido, cayendo a cero en cada semiciclo"
          },
          "pair:rtg-2026:m19:aula-02:i4:3": {
            "left": "Tensión casi constante",
            "right": "Un solo sentido con rizado muy pequeño"
          },
          "pair:rtg-2026:m19:aula-02:i4:4": {
            "left": "Rizado de tensión",
            "right": "Cuánto oscila la tensión entre picos y valles"
          }
        }
      },
      "interaction:rtg-2026:m19:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Dos generadores didácticos tienen la misma tensión pico. El generador A tiene rizado alto y el B tiene rizado bajo. ¿Qué afirmación se cumple?",
        "help": "Recuerda cómo se ve un rizado bajo en la forma de onda.",
        "feedback": {
          "correct": "Exacto: un rizado bajo significa que la tensión se mantiene casi constante, cerca de su valor pico.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Dos generadores didácticos tienen la misma tensión pico. El generador A tiene rizado alto y el B tiene rizado bajo. ¿Qué afirmación se cumple?",
        "options": {
          "option:rtg-2026:m19:aula-02:i5:a": {
            "label": "En A, la tensión se mantiene más estable durante la exposición.",
            "explanation": "Es al revés: un rizado alto implica oscilaciones mayores, por lo que la tensión es menos estable."
          },
          "option:rtg-2026:m19:aula-02:i5:b": {
            "label": "Ambos tienen la misma tensión en cada instante porque sus picos coinciden.",
            "explanation": "Tener el mismo pico no iguala el resto del trazo: la oscilación entre picos y valles es distinta."
          },
          "option:rtg-2026:m19:aula-02:i5:c": {
            "label": "En B, la tensión permanece más cerca del pico durante la exposición.",
            "explanation": "Exacto: un rizado bajo significa que la tensión se mantiene casi constante, cerca de su valor pico."
          },
          "option:rtg-2026:m19:aula-02:i5:d": {
            "label": "B tiene menos rizado porque su transformador tiene menos espiras.",
            "explanation": "Las espiras fijan el valor elevado de tensión, no el rizado, que depende de la rectificación y del generador."
          }
        }
      },
      "step:rtg-2026:m19:aula-02:fecho": {
        "kind": "presentation",
        "title": "Explicas la rectificación",
        "body": "Ahora puedes explicar por qué se eleva y rectifica la tensión, interpretar los tres trazos de onda y describir qué es el rizado de tensión y qué tipo de generador lo reduce.",
        "dialogue": {
          "lines": [
            {
              "text": "En la sala de imagen, eso diferencia a un generador que oscila mucho de uno más estable."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m19:aula-03": {
      "step:rtg-2026:m19:aula-03:abertura": {
        "kind": "presentation",
        "title": "El cátodo",
        "body": "Hoy aprenderás a relacionar el filamento calentado con la emisión de electrones y la corriente del tubo de rayos X.",
        "dialogue": {
          "setting": "Laboratorio didáctico",
          "lines": [
            {
              "text": "Si la alta tensión es lo que empuja los electrones, ¿para qué necesita un filamento el tubo?"
            },
            {
              "text": "La alta tensión solo empuja los electrones que ya salieron del cátodo. Algo debe liberarlos primero."
            },
            {
              "text": "¿Qué los libera y cómo se conecta eso con la corriente del tubo?"
            }
          ]
        }
      },
      "step:rtg-2026:m19:aula-03:conceito": {
        "kind": "presentation",
        "title": "Del filamento a la corriente del tubo",
        "body": "El cátodo contiene un filamento de tungsteno. La corriente del transformador del filamento lo calienta, y el alambre caliente libera electrones por emisión termoiónica. La alta tensión entre cátodo y ánodo acelera esos electrones hacia el blanco. La corriente del tubo, medida en mA, es ese flujo de electrones. Un filamento más caliente libera más electrones y aumenta la corriente del tubo. Sin filamento caliente, la alta tensión no tiene electrones que acelerar.",
        "keyPoints": [
          "El filamento calentado libera los electrones.",
          "La alta tensión acelera los electrones liberados.",
          "Filamento más caliente implica mayor corriente del tubo."
        ]
      },
      "interaction:rtg-2026:m19:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la primera lección viste un transformador más pequeño conectado al filamento. ¿Qué le entrega al filamento?",
        "help": "Piensa en qué alimenta el transformador más pequeño.",
        "feedback": {
          "correct": "Exacto: la corriente del transformador pequeño calienta el filamento.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la primera lección viste un transformador más pequeño conectado al filamento. ¿Qué le entrega al filamento?",
        "options": {
          "option:rtg-2026:m19:aula-03:i1:a": {
            "label": "Alta tensión que acelera los electrones",
            "explanation": "La alta tensión en el tubo proviene del transformador de alta tensión y del rectificador."
          },
          "option:rtg-2026:m19:aula-03:i1:b": {
            "label": "Rayos X que salen por la ventana",
            "explanation": "Los rayos X se producen en el ánodo, no provienen del transformador del filamento."
          },
          "option:rtg-2026:m19:aula-03:i1:c": {
            "label": "Corriente que calienta el filamento",
            "explanation": "Exacto: la corriente del transformador pequeño calienta el filamento."
          },
          "option:rtg-2026:m19:aula-03:i1:d": {
            "label": "Tensión alterna elevada al máximo",
            "explanation": "El transformador de alta tensión es el que eleva la tensión, no el transformador del filamento."
          }
        }
      },
      "interaction:rtg-2026:m19:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Etiqueta las partes del tubo de rayos X tocando una ficha y luego el punto correspondiente.",
        "help": "Empieza por la parte que libera los electrones.",
        "feedback": {
          "correct": "Buen trabajo: ubicaste el cátodo, el ánodo, la ventana de salida y la ampolla de vidrio.",
          "incorrect": "Al menos una parte está mal ubicada: el cátodo es de donde salen los electrones y el haz sale por la ventana de salida."
        },
        "prompt": "Etiqueta las partes del tubo de rayos X tocando una ficha y luego el punto correspondiente.",
        "points": {
          "point:rtg-2026:m19:aula-03:i2:1": "a la izquierda, la espiral dentro de la copa",
          "point:rtg-2026:m19:aula-03:i2:2": "a la derecha, el disco inclinado unido a un eje",
          "point:rtg-2026:m19:aula-03:i2:3": "abajo, la abertura redonda por donde sale el haz",
          "point:rtg-2026:m19:aula-03:i2:4": "la pared curva exterior que encierra el conjunto"
        },
        "labels": {
          "label:rtg-2026:m19:aula-03:i2:5": "Colimador",
          "label:rtg-2026:m19:aula-03:i2:1": "Cátodo con filamento",
          "label:rtg-2026:m19:aula-03:i2:2": "Ánodo",
          "label:rtg-2026:m19:aula-03:i2:4": "Ampolla de vidrio",
          "label:rtg-2026:m19:aula-03:i2:3": "Ventana de salida"
        }
      },
      "interaction:rtg-2026:m19:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada magnitud del cátodo con lo que es o hace en el tubo.",
        "help": "Hay dos corrientes aquí: pregúntate de dónde viene cada una y por dónde circula.",
        "feedback": {
          "correct": "Bien hecho: separaste ambas corrientes, la tensión del tubo y el efecto de un filamento más caliente.",
          "incorrect": "Hay al menos un par intercambiado: la corriente del filamento solo calienta el alambre, mientras que la corriente del tubo es el flujo hacia el ánodo."
        },
        "prompt": "Relaciona cada magnitud del cátodo con lo que es o hace en el tubo.",
        "pairs": {
          "pair:rtg-2026:m19:aula-03:i3:1": {
            "left": "Corriente del filamento",
            "right": "Viene del transformador pequeño y calienta el alambre"
          },
          "pair:rtg-2026:m19:aula-03:i3:2": {
            "left": "Corriente del tubo, en mA",
            "right": "Electrones que cruzan del cátodo al ánodo"
          },
          "pair:rtg-2026:m19:aula-03:i3:3": {
            "left": "Tensión del tubo, en kVp",
            "right": "Viene del transformador de alta tensión y acelera electrones"
          },
          "pair:rtg-2026:m19:aula-03:i3:4": {
            "left": "Filamento más caliente",
            "right": "Más electrones liberados desde el alambre"
          }
        }
      },
      "interaction:rtg-2026:m19:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre el cátodo.",
        "help": "Pregúntate qué parte realiza cada tarea: calentar, liberar o acelerar.",
        "feedback": {
          "correct": "Exacto: distinguiste qué calienta, qué libera y qué acelera.",
          "incorrect": "Relee el concepto: el filamento se calienta con su propia corriente, y la alta tensión solo empuja los electrones ya liberados."
        },
        "prompt": "Evalúa cada afirmación sobre el cátodo.",
        "statements": {
          "statement:rtg-2026:m19:aula-03:i4:1": {
            "text": "La alta tensión del tubo es lo que calienta el filamento del cátodo.",
            "explanation": "Falso: el filamento se calienta con la corriente del transformador pequeño; la alta tensión solo acelera los electrones liberados."
          },
          "statement:rtg-2026:m19:aula-03:i4:2": {
            "text": "Un filamento más caliente libera más electrones y sube la corriente.",
            "explanation": "Verdadero: más electrones liberados significan un mayor flujo electrónico del cátodo al ánodo."
          },
          "statement:rtg-2026:m19:aula-03:i4:3": {
            "text": "El filamento libera electrones antes de que la alta tensión los acelere.",
            "explanation": "Verdadero: primero el alambre caliente libera los electrones y luego la alta tensión los acelera."
          }
        }
      },
      "interaction:rtg-2026:m19:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En un esquema en papel, se apaga el transformador del filamento mientras la alta tensión sigue aplicada. ¿Qué predice el esquema para la corriente del tubo?",
        "help": "Piensa en qué libera los electrones antes de que puedan acelerarse.",
        "feedback": {
          "correct": "Exacto: sin electrones liberados, la alta tensión no tiene nada que acelerar.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En un esquema en papel, se apaga el transformador del filamento mientras la alta tensión sigue aplicada. ¿Qué predice el esquema para la corriente del tubo?",
        "options": {
          "option:rtg-2026:m19:aula-03:i5:a": {
            "label": "Sube, pues solo la alta tensión controla los electrones",
            "explanation": "La alta tensión acelera los electrones, pero solo un filamento caliente los libera."
          },
          "option:rtg-2026:m19:aula-03:i5:b": {
            "label": "Sigue igual, pues la alta tensión aporta electrones",
            "explanation": "La alta tensión no crea electrones: acelera los que libera el filamento."
          },
          "option:rtg-2026:m19:aula-03:i5:c": {
            "label": "Invierte su sentido y el ánodo actúa como cátodo",
            "explanation": "El ánodo no emite electrones: sin un filamento caliente, la corriente del tubo simplemente cae."
          },
          "option:rtg-2026:m19:aula-03:i5:d": {
            "label": "Cae, pues un filamento frío no libera electrones",
            "explanation": "Exacto: sin electrones liberados, la alta tensión no tiene nada que acelerar."
          }
        }
      },
      "step:rtg-2026:m19:aula-03:fecho": {
        "kind": "presentation",
        "title": "Relacionaste filamento y corriente",
        "body": "Ahora puedes explicar que el filamento calentado libera electrones, la alta tensión los acelera y la corriente del tubo en mA es ese flujo electrónico entre cátodo y ánodo.",
        "dialogue": {
          "lines": [
            {
              "text": "Un filamento caliente y la alta tensión trabajan en pareja. Sin alguno de los dos, el tubo no produce haz."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m19:aula-04": {
      "step:rtg-2026:m19:aula-04:abertura": {
        "kind": "presentation",
        "title": "El ánodo y el calor",
        "body": "Hoy aprenderás a explicar por qué gira el ánodo y cómo se relaciona el tamaño del punto focal con el calor.",
        "dialogue": {
          "setting": "Sala de control didáctica",
          "lines": [
            {
              "text": "Vi en el dibujo que el disco gira, aunque el haz de electrones se queda quieto. ¿Para qué hacerlo girar?"
            },
            {
              "text": "Piensa en qué le pasa a un solo punto diminuto que recibe calor sin parar."
            },
            {
              "text": "¿Comparamos un punto fijo con un anillo completo?"
            }
          ]
        }
      },
      "step:rtg-2026:m19:aula-04:conceito": {
        "kind": "presentation",
        "title": "El disco giratorio y el punto focal",
        "body": "Los electrones chocan contra una pista focal anular en el borde de un disco de tungsteno. Casi toda su energía se convierte en calor y solo una fracción pasa a rayos X. Como el disco gira, tramos nuevos de la pista pasan bajo el haz y reparten el calor por el anillo, no en un solo punto. La zona de impacto es el punto focal. Un punto focal menor concentra la misma energía en menos área, elevando el calor local.",
        "keyPoints": [
          "Casi toda la energía de los electrones se convierte en calor.",
          "El disco gira para repartir el calor por todo el anillo.",
          "Un punto focal menor concentra más el calor."
        ]
      },
      "interaction:rtg-2026:m19:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Según la lección del cátodo, ¿qué acelera a los electrones hacia el ánodo?",
        "help": "Recuerda qué empuja a los electrones después de liberarse.",
        "feedback": {
          "correct": "Exacto: la alta tensión acelera los electrones liberados por el filamento.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Según la lección del cátodo, ¿qué acelera a los electrones hacia el ánodo?",
        "options": {
          "option:rtg-2026:m19:aula-04:i1:a": {
            "label": "La corriente que calienta el filamento",
            "explanation": "Esa corriente solo calienta el alambre para que pueda liberar electrones."
          },
          "option:rtg-2026:m19:aula-04:i1:b": {
            "label": "El giro del disco del ánodo",
            "explanation": "El disco gira para repartir el calor, no para acelerar electrones."
          },
          "option:rtg-2026:m19:aula-04:i1:c": {
            "label": "El rizado de tensión del circuito",
            "explanation": "El rizado es la oscilación de la tensión, no lo que impulsa los electrones por el tubo."
          },
          "option:rtg-2026:m19:aula-04:i1:d": {
            "label": "La alta tensión entre cátodo y ánodo",
            "explanation": "Exacto: la alta tensión acelera los electrones liberados por el filamento."
          }
        }
      },
      "interaction:rtg-2026:m19:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada condición según lo que hace con el calor en la pista del ánodo.",
        "help": "Piensa en el tamaño del área de la pista que recibe la misma energía.",
        "feedback": {
          "correct": "Bien clasificado: girar el disco y usar un área mayor reparten el calor; un área menor o un punto fijo lo concentran.",
          "incorrect": "En cada tarjeta, pregúntate si la energía cae sobre un área más grande o más pequeña de la pista."
        },
        "prompt": "Clasifica cada condición según lo que hace con el calor en la pista del ánodo.",
        "categories": {
          "group:rtg-2026:m19:aula-04:i2:a": "Reparte el calor",
          "group:rtg-2026:m19:aula-04:i2:b": "Concentra el calor"
        },
        "items": {
          "item:rtg-2026:m19:aula-04:i2:2": "Punto focal más pequeño",
          "item:rtg-2026:m19:aula-04:i2:3": "Punto focal más grande",
          "item:rtg-2026:m19:aula-04:i2:1": "Disco del ánodo girando bajo el haz",
          "item:rtg-2026:m19:aula-04:i2:4": "Electrones chocando en un mismo punto fijo de la pista"
        }
      },
      "interaction:rtg-2026:m19:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ronda rápida: Responde verdadero o falso a cada afirmación sobre el ánodo.",
        "help": "Lee con cuidado cada afirmación: pregúntate si habla de la energía, del disco o del punto focal.",
        "feedback": {
          "correct": "Bien hecho: mantuviste claros la conversión de energía, el giro del disco y el tamaño del punto focal.",
          "incorrect": "Revisa el concepto: casi toda la energía pasa a calor, el disco lo reparte y un punto focal menor lo concentra."
        },
        "prompt": "Responde verdadero o falso a cada afirmación sobre el ánodo.",
        "statements": {
          "statement:rtg-2026:m19:aula-04:i3:1": {
            "text": "El disco gira para repartir el calor por un anillo en lugar de un punto.",
            "explanation": "Verdadero: tramos nuevos de la pista pasan bajo el haz, distribuyendo el calor por todo el anillo."
          },
          "statement:rtg-2026:m19:aula-04:i3:2": {
            "text": "El haz de electrones gira al mismo tiempo que el disco del ánodo.",
            "explanation": "Falso: el haz de electrones queda fijo dentro del tubo mientras el disco gira debajo."
          },
          "statement:rtg-2026:m19:aula-04:i3:3": {
            "text": "Casi toda la energía de los electrones que chocan en el blanco pasa a calor.",
            "explanation": "Verdadero: solo una fracción muy pequeña pasa a rayos X; el resto calienta el ánodo."
          },
          "statement:rtg-2026:m19:aula-04:i3:4": {
            "text": "El punto focal es la zona de la pista donde impactan los electrones.",
            "explanation": "Verdadero: allí se frenan los electrones y nace el haz de rayos X."
          },
          "statement:rtg-2026:m19:aula-04:i3:5": {
            "text": "La mayor parte de la energía electrónica sale por la ventana como rayos X.",
            "explanation": "Falso: casi toda la energía se convierte en calor en el ánodo; los rayos X llevan solo una pequeña fracción."
          },
          "statement:rtg-2026:m19:aula-04:i3:6": {
            "text": "Un punto focal menor concentra el calor en un área más pequeña.",
            "explanation": "Verdadero: la misma energía cae en un sector menor de la pista, concentrando más el calor."
          },
          "statement:rtg-2026:m19:aula-04:i3:7": {
            "text": "Si el disco gira, el calentamiento del tubo deja de importar por completo.",
            "explanation": "Falso: la rotación reparte el calor pero no lo elimina; el calentamiento y sus límites siguen al fabricante y al servicio."
          }
        }
      },
      "interaction:rtg-2026:m19:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la frase sobre el ánodo usando las palabras del banco.",
        "help": "Una palabra describe el movimiento del disco y la otra nombra la banda donde chocan los electrones.",
        "feedback": {
          "correct": "Exacto: el disco gira y el calor se reparte por la pista en forma de anillo.",
          "incorrect": "Piensa en cómo se mueve el disco y cómo se llama la franja en anillo donde impactan los electrones."
        },
        "prompt": "Completa la frase sobre el ánodo usando las palabras del banco.",
        "segments": [
          "El disco del ánodo ",
          " para que el calor se reparta por una ",
          " en anillo."
        ],
        "tokens": {
          "token:rtg-2026:m19:aula-04:i4:2": "pista",
          "token:rtg-2026:m19:aula-04:i4:4": "ventana",
          "token:rtg-2026:m19:aula-04:i4:3": "sube",
          "token:rtg-2026:m19:aula-04:i4:1": "gira",
          "token:rtg-2026:m19:aula-04:i4:5": "ampolla"
        }
      },
      "interaction:rtg-2026:m19:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En una cocina, la llama queda fija. Para no quemar un solo punto de una sartén ancha, Duda gira la sartén despacio sobre el fuego. ¿Qué parte del tubo cumple el papel de ese giro?",
        "help": "Dentro del tubo, ¿qué permanece fijo como la llama y qué se mueve como la sartén?",
        "feedback": {
          "correct": "Exacto: el haz queda fijo como la llama, y el disco gira para que el calor no se acumule en un punto.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En una cocina, la llama queda fija. Para no quemar un solo punto de una sartén ancha, Duda gira la sartén despacio sobre el fuego. ¿Qué parte del tubo cumple el papel de ese giro?",
        "options": {
          "option:rtg-2026:m19:aula-04:i5:a": {
            "label": "El filamento caliente del cátodo",
            "explanation": "El filamento libera electrones; no cambia qué tramo de la pista absorbe el calor."
          },
          "option:rtg-2026:m19:aula-04:i5:b": {
            "label": "El disco del ánodo girando bajo el haz",
            "explanation": "Exacto: el haz queda fijo como la llama, y el disco gira para que el calor no se acumule en un punto."
          },
          "option:rtg-2026:m19:aula-04:i5:c": {
            "label": "La ventana de salida del haz de rayos X",
            "explanation": "La ventana de salida solo deja salir los rayos X; no reparte el calor por la pista."
          },
          "option:rtg-2026:m19:aula-04:i5:d": {
            "label": "El transformador elevador de alta tensión",
            "explanation": "El transformador eleva la tensión; el calor se reparte al girar el disco del ánodo."
          }
        }
      },
      "step:rtg-2026:m19:aula-04:fecho": {
        "kind": "presentation",
        "title": "Explicas el disco y el calor",
        "body": "Ahora puedes explicar que casi toda la energía de los electrones se convierte en calor en el ánodo, que el disco gira para repartir el calor por la pista focal y que un punto focal menor concentra el calor.",
        "dialogue": {
          "lines": [
            {
              "text": "En la sala de imagen, respetar el calor del ánodo forma parte del cuidado diario del tubo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m19:aula-05": {
      "step:rtg-2026:m19:aula-05:abertura": {
        "kind": "presentation",
        "title": "El espectro del haz de rayos X",
        "body": "Hoy aprenderás a reconocer las partes del espectro de rayos X y predecir, solo en sentido, cómo lo cambian kVp, mAs y filtración.",
        "dialogue": {
          "setting": "Sala de estudio",
          "lines": [
            {
              "text": "Este gráfico del haz no tiene números en ningún eje. ¿Se puede leer algo así?"
            },
            {
              "text": "Sí: la forma dice mucho. Dónde termina la curva, cuánto sube y dónde están los picos."
            },
            {
              "text": "¿Leemos la forma antes de preocuparnos por los números?"
            }
          ]
        }
      },
      "step:rtg-2026:m19:aula-05:conceito": {
        "kind": "presentation",
        "title": "Leer la forma del espectro",
        "body": "Un haz de rayos X contiene una mezcla de energías. En el espectro, la energía va en horizontal y la cantidad de fotones, en vertical. La curva ancha es la radiación de frenado (bremsstrahlung), producida al frenarse los electrones en el blanco; termina en la energía máxima, fijada por el kVp. Los picos estrechos son la radiación característica, cuya posición depende del metal del blanco. La filtración elimina fotones de baja energía: reduce la cantidad y sube la energía media. Subir el mAs cambia la cantidad de fotones, no su energía. Subir el kVp eleva energía máxima y cantidad. Aquí importa solo el sentido: sube, baja o sigue igual.",
        "keyPoints": [
          "kVp: suben tanto la energía máxima como la cantidad de fotones.",
          "mAs: solo cambia la cantidad de fotones.",
          "Filtración: elimina bajas energías y sube la energía media."
        ]
      },
      "interaction:rtg-2026:m19:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección del cátodo, ¿la corriente del tubo en mA es el flujo de qué?",
        "help": "Recuerda qué viaja desde el cátodo hasta el ánodo.",
        "feedback": {
          "correct": "Exacto: ese flujo de electrones entre los electrodos determina la cantidad del haz.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección del cátodo, ¿la corriente del tubo en mA es el flujo de qué?",
        "options": {
          "option:rtg-2026:m19:aula-05:i1:a": {
            "label": "Electrones del cátodo al ánodo",
            "explanation": "Exacto: ese flujo de electrones entre los electrodos determina la cantidad del haz."
          },
          "option:rtg-2026:m19:aula-05:i1:b": {
            "label": "Fotones que salen por la ventana",
            "explanation": "Los fotones forman el haz de rayos X; la corriente del tubo es el flujo de electrones que lo genera."
          },
          "option:rtg-2026:m19:aula-05:i1:c": {
            "label": "Corriente alterna de la red eléctrica",
            "explanation": "La red eléctrica es la fuente; la corriente del tubo se mide entre cátodo y ánodo."
          },
          "option:rtg-2026:m19:aula-05:i1:d": {
            "label": "Calor entre el disco y la ampolla",
            "explanation": "El calor no es corriente eléctrica; la corriente del tubo es un flujo de electrones."
          }
        }
      },
      "interaction:rtg-2026:m19:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Etiqueta las cuatro partes del espectro de rayos X tocando una ficha y luego el punto correspondiente.",
        "help": "Empieza por la curva ancha, que concentra la mayor parte de los fotones.",
        "feedback": {
          "correct": "Buen trabajo: identificaste las cuatro partes del espectro por su forma.",
          "incorrect": "Al menos una ficha está mal ubicada: la curva ancha es continua, los picos son estrechos y la energía máxima cierra el eje."
        },
        "prompt": "Etiqueta las cuatro partes del espectro de rayos X tocando una ficha y luego el punto correspondiente.",
        "points": {
          "point:rtg-2026:m19:aula-05:i2:1": "la curva ancha que sube rápido y baja despacio",
          "point:rtg-2026:m19:aula-05:i2:2": "los dos picos estrechos sobre la curva",
          "point:rtg-2026:m19:aula-05:i2:3": "donde la curva ancha toca el eje horizontal",
          "point:rtg-2026:m19:aula-05:i2:4": "a la izquierda, la franja sombreada sobre la curva"
        },
        "labels": {
          "label:rtg-2026:m19:aula-05:i2:1": "Radiación de frenado",
          "label:rtg-2026:m19:aula-05:i2:3": "Energía máxima",
          "label:rtg-2026:m19:aula-05:i2:4": "Parte eliminada por filtración",
          "label:rtg-2026:m19:aula-05:i2:2": "Radiación característica",
          "label:rtg-2026:m19:aula-05:i2:5": "Corriente del filamento"
        }
      },
      "interaction:rtg-2026:m19:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada predicción sobre el espectro del haz, fijándote solo en el sentido del cambio.",
        "help": "En cada ajuste, pregúntate si cambia la energía, la cantidad o ambas.",
        "feedback": {
          "correct": "Muy bien: separaste qué hace cada uno entre kVp, mAs y filtración.",
          "incorrect": "Relee el concepto: el kVp desplaza la energía máxima, el mAs cambia solo la cantidad y la filtración elimina las bajas energías."
        },
        "prompt": "Evalúa cada predicción sobre el espectro del haz, fijándote solo en el sentido del cambio.",
        "statements": {
          "statement:rtg-2026:m19:aula-05:i3:1": {
            "text": "Subir el kVp desplaza la energía máxima del haz hacia la derecha.",
            "explanation": "Verdadero: la energía máxima sigue al kVp, así que se desplaza a la derecha en el gráfico."
          },
          "statement:rtg-2026:m19:aula-05:i3:2": {
            "text": "Subir el mAs desplaza la energía máxima del haz hacia la derecha.",
            "explanation": "Falso: el mAs cambia la cantidad de fotones, mientras que la energía máxima depende del kVp."
          },
          "statement:rtg-2026:m19:aula-05:i3:3": {
            "text": "Subir el mAs suma fotones sin desplazar la energía máxima.",
            "explanation": "Verdadero: el mAs eleva toda la curva, pero la energía máxima sigue fijada por el kVp."
          },
          "statement:rtg-2026:m19:aula-05:i3:4": {
            "text": "Añadir filtración hace que baje la energía media del haz.",
            "explanation": "Falso: la filtración elimina sobre todo fotones de baja energía, por lo que la energía media sube."
          }
        }
      },
      "interaction:rtg-2026:m19:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada ajuste con su efecto en sentido sobre el haz.",
        "help": "Separa lo que cambia la energía de lo que cambia solo la cantidad de fotones.",
        "feedback": {
          "correct": "Bien relacionado: cada ajuste deja su propia marca en el espectro.",
          "incorrect": "Hay al menos un par intercambiado: comprueba qué ajuste cambia solo la cantidad y cuál mueve los picos."
        },
        "prompt": "Relaciona cada ajuste con su efecto en sentido sobre el haz.",
        "pairs": {
          "pair:rtg-2026:m19:aula-05:i4:1": {
            "left": "Subir el kVp",
            "right": "Sube la energía máxima y también la cantidad de fotones"
          },
          "pair:rtg-2026:m19:aula-05:i4:2": {
            "left": "Subir el mAs",
            "right": "Sube la cantidad de fotones y sus energías siguen igual"
          },
          "pair:rtg-2026:m19:aula-05:i4:3": {
            "left": "Añadir filtración",
            "right": "Elimina bajas energías y sube la energía media"
          },
          "pair:rtg-2026:m19:aula-05:i4:4": {
            "left": "Cambiar el metal del blanco",
            "right": "Los picos característicos cambian de posición"
          }
        }
      },
      "interaction:rtg-2026:m19:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: En un esquema, solo sube el kVp. Clasifica cada elemento según lo que le sucede.",
        "help": "Solo cambió el kVp: los demás controles y piezas físicas permanecen igual.",
        "feedback": {
          "correct": "Exacto: el kVp eleva la energía máxima y la cantidad de fotones sin cambiar el mA ni el metal del blanco.",
          "incorrect": "En cada tarjeta, pregúntate si depende del kVp o corresponde a otro ajuste o componente del tubo."
        },
        "prompt": "En un esquema, solo sube el kVp. Clasifica cada elemento según lo que le sucede.",
        "categories": {
          "group:rtg-2026:m19:aula-05:i5:a": "Aumenta",
          "group:rtg-2026:m19:aula-05:i5:b": "Sigue igual"
        },
        "items": {
          "item:rtg-2026:m19:aula-05:i5:4": "Metal del blanco del ánodo",
          "item:rtg-2026:m19:aula-05:i5:1": "Energía máxima de los fotones",
          "item:rtg-2026:m19:aula-05:i5:2": "Cantidad de fotones en el haz",
          "item:rtg-2026:m19:aula-05:i5:3": "Corriente del tubo, en mA"
        }
      },
      "step:rtg-2026:m19:aula-05:fecho": {
        "kind": "presentation",
        "title": "Sabes leer el espectro",
        "body": "Ahora puedes reconocer la radiación de frenado, la radiación característica y la energía máxima, y predecir en sentido cómo cambian el haz el kVp, el mAs y la filtración.",
        "dialogue": {
          "lines": [
            {
              "text": "Sin números, solo por el sentido. Con eso ya basta para entender qué hace cada control."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m19:aula-06": {
      "step:rtg-2026:m19:aula-06:abertura": {
        "kind": "presentation",
        "title": "Cuidar el tubo de rayos X",
        "body": "Hoy aprenderás a reconocer señales de sobrecarga o fallo del tubo, detenerte y avisar al equipo.",
        "dialogue": {
          "setting": "Sala de imagen didáctica",
          "lines": [
            {
              "text": "El panel de control mostró un mensaje sobre el tubo y casi ni lo miré. Seguro no es nada grave, ¿verdad?"
            },
            {
              "text": "Espera. Antes de decidir, ¿qué señales de advertencia del tubo ya conoces?"
            },
            {
              "text": "¿Y cuál es tu primer paso siempre que algo parece fuera de lo habitual?"
            }
          ]
        }
      },
      "step:rtg-2026:m19:aula-06:conceito": {
        "kind": "presentation",
        "title": "Señales de alerta y qué hacer",
        "body": "Un tubo de rayos X con problemas puede dar señales inusuales: un ruido nuevo o una alerta de arco eléctrico o de calor en el panel de control. El calentamiento del tubo antes de usarlo sigue las pautas del fabricante y del servicio según el tiempo inactivo. Ante cualquier señal inusual, detente, anota lo observado y avisa al equipo. Como estudiante, nunca abras la carcasa, borres una alerta ni reinicies el equipo por tu cuenta.",
        "keyPoints": [
          "Señales inusuales: ruido nuevo, alerta de arco eléctrico o alerta de calor.",
          "Detente, anota lo observado y avisa al equipo.",
          "Calentar, borrar alertas o reiniciar no son decisiones de estudiante."
        ]
      },
      "interaction:rtg-2026:m19:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Según la lección del ánodo, ¿adónde va la mayor parte de la energía de los electrones que chocan contra el blanco?",
        "help": "Recuerda lo que indicó la lección del ánodo sobre la fracción que se vuelve rayos X.",
        "feedback": {
          "correct": "Exacto: casi toda la energía pasa a calor en el ánodo, por eso el calor del tubo requiere cuidado.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Según la lección del ánodo, ¿adónde va la mayor parte de la energía de los electrones que chocan contra el blanco?",
        "options": {
          "option:rtg-2026:m19:aula-06:i1:a": {
            "label": "Sale por la ventana como rayos X",
            "explanation": "Los rayos X se llevan solo una fracción diminuta; el resto queda en el ánodo."
          },
          "option:rtg-2026:m19:aula-06:i1:b": {
            "label": "Se convierte en calor en el ánodo",
            "explanation": "Exacto: casi toda la energía pasa a calor en el ánodo, por eso el calor del tubo requiere cuidado."
          },
          "option:rtg-2026:m19:aula-06:i1:c": {
            "label": "Regresa al filamento del cátodo",
            "explanation": "Los electrones van del cátodo al ánodo, y su energía se deposita donde impactan."
          },
          "option:rtg-2026:m19:aula-06:i1:d": {
            "label": "Desaparece cuando gira el disco",
            "explanation": "La rotación reparte el calor por la pista, pero no hace desaparecer la energía."
          }
        }
      },
      "interaction:rtg-2026:m19:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: Toca la parte del tubo de rayos X que absorbe el calor del impacto de los electrones.",
        "help": "Busca adónde se dirigen los electrones después de salir del filamento.",
        "feedback": {
          "correct": "Exacto: los electrones chocan contra el ánodo, y allí es donde se acumula el calor.",
          "incorrect": "Esa parte no recibe el impacto: busca dónde llegan los electrones que salen del cátodo."
        },
        "prompt": "Toca la parte del tubo de rayos X que absorbe el calor del impacto de los electrones.",
        "regions": {
          "region:rtg-2026:m19:aula-06:i2:1": "Cátodo con filamento",
          "region:rtg-2026:m19:aula-06:i2:2": "Ánodo",
          "region:rtg-2026:m19:aula-06:i2:3": "Ventana de salida",
          "region:rtg-2026:m19:aula-06:i2:4": "Ampolla de vidrio"
        }
      },
      "interaction:rtg-2026:m19:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda notó señales de alerta en el tubo durante un turno simulado. Ayúdala a manejar la situación.",
        "help": "Piensa en qué puede decidir un estudiante solo y qué corresponde al equipo.",
        "feedback": {
          "correct": "Muy bien: ante un ruido inusual o una alerta, te detienes, anotas lo sucedido y pides apoyo al equipo.",
          "incorrect": "Revisa el turno: un estudiante no abre la carcasa, no borra alertas ni reinicia solo; se detiene, anota y avisa."
        },
        "prompt": "Duda notó señales de alerta en el tubo durante un turno simulado. Ayúdala a manejar la situación.",
        "turns": {
          "turn:rtg-2026:m19:aula-06:i3:1": {
            "line": "Escucho un zumbido en el tubo que nunca había hecho antes. ¿Qué hago ahora?",
            "options": {
              "option:rtg-2026:m19:aula-06:i3:1a": {
                "label": "Detente, anota lo que oíste y avisa a Caio.",
                "reply": "Entendido, me detengo y anoto la hora para avisarle a Caio."
              },
              "option:rtg-2026:m19:aula-06:i3:1b": {
                "label": "Sigue adelante y avisa solo si el zumbido sube para no atrasarnos.",
                "reply": "Mmm, entonces sigo trabajando y me quedo atenta al ruido."
              },
              "option:rtg-2026:m19:aula-06:i3:1c": {
                "label": "Abre la carcasa del tubo y mira por dentro para buscar la causa sola.",
                "reply": "¿Abrir la carcasa? Ni siquiera sabría bien qué buscar ahí dentro."
              }
            }
          },
          "turn:rtg-2026:m19:aula-06:i3:2": {
            "line": "El panel de control mostró una alerta de arco eléctrico. ¿Puedo borrarla y seguir?",
            "options": {
              "option:rtg-2026:m19:aula-06:i3:2a": {
                "label": "Sí, bórrala, y si la alerta vuelve a aparecer, llamas a alguien.",
                "reply": "Está bien, la borro y veo si vuelve a aparecer."
              },
              "option:rtg-2026:m19:aula-06:i3:2b": {
                "label": "Bórrala y reinicia el equipo, porque eso suele arreglar el fallo.",
                "reply": "Reiniciar todo parece un paso grande, pero si suele ayudar..."
              },
              "option:rtg-2026:m19:aula-06:i3:2c": {
                "label": "No la borres: anota la alerta y llama al equipo.",
                "reply": "De acuerdo, dejo la alerta tal como está y llamo al equipo."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m19:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cómo respondes a la sugerencia de Duda?",
        "help": "El calentamiento del tubo lo definen el fabricante y el servicio técnico, no el estudiante.",
        "feedback": {
          "correct": "Exacto: el calentamiento sigue las pautas del fabricante y el protocolo del servicio, y cualquier duda va al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo respondes a la sugerencia de Duda?",
        "context": "Durante un turno simulado, el equipo estuvo apagado desde temprano y está programada la primera exposición. Duda sugiere pasar directo a la exposición sin la rutina de calentamiento del tubo del servicio para ahorrar tiempo. Caio está en otra sala.",
        "options": {
          "option:rtg-2026:m19:aula-06:i4:a": {
            "label": "Detenerse, recordar pautas del fabricante y llamar a Caio",
            "explanation": "Exacto: el calentamiento sigue las pautas del fabricante y el protocolo del servicio, y cualquier duda va al equipo."
          },
          "option:rtg-2026:m19:aula-06:i4:b": {
            "label": "Hacer la exposición y anotar después que se omitió el calentamiento",
            "explanation": "Omitir la rutina de calentamiento ignora la guía del fabricante, y anotarlo después no deshace la exposición."
          },
          "option:rtg-2026:m19:aula-06:i4:c": {
            "label": "Hacer una exposición corta de prueba por tu cuenta para calentar el tubo",
            "explanation": "El calentamiento sigue las pautas del fabricante y del servicio; improvisar una exposición de prueba no es decisión del estudiante."
          },
          "option:rtg-2026:m19:aula-06:i4:d": {
            "label": "Omitir el calentamiento solo esta vez porque es una simulación",
            "explanation": "La simulación entrena el hábito seguro; saltarse el calentamiento practica una rutina inadecuada."
          }
        }
      },
      "interaction:rtg-2026:m19:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: El tubo de un equipo simulado muestra una alerta de calor en el panel de control. Evalúa cada acción del estudiante.",
        "help": "En cada acción, pregúntate si deja la decisión en manos del equipo.",
        "feedback": {
          "correct": "Bien hecho: te detuviste, registraste y avisaste sin tomar decisiones sobre el equipo por tu cuenta.",
          "incorrect": "Relee el concepto: el estudiante se detiene, anota y avisa; abrir, borrar alertas y reiniciar están fuera de su rol."
        },
        "prompt": "El tubo de un equipo simulado muestra una alerta de calor en el panel de control. Evalúa cada acción del estudiante.",
        "statements": {
          "statement:rtg-2026:m19:aula-06:i5:1": {
            "text": "Anotar el texto exacto de la alerta y la hora, y avisar al equipo.",
            "explanation": "Verdadero: el mensaje exacto y la hora ayudan a quien evaluará el tubo, y el equipo debe saberlo."
          },
          "statement:rtg-2026:m19:aula-06:i5:2": {
            "text": "Reiniciar el equipo para borrar la alerta y continuar el turno.",
            "explanation": "Falso: reiniciar borra la alerta sin verificar la causa, y esa decisión no corresponde al estudiante."
          },
          "statement:rtg-2026:m19:aula-06:i5:3": {
            "text": "Calcular por tu cuenta cuánto calor resiste aún el tubo y seguir.",
            "explanation": "Falso: los límites del tubo los fijan el fabricante y el servicio, nunca una suposición del estudiante."
          },
          "statement:rtg-2026:m19:aula-06:i5:4": {
            "text": "Detener las exposiciones y esperar indicaciones del equipo.",
            "explanation": "Verdadero: detenerse evita sobrecargar el tubo mientras el equipo decide los pasos a seguir."
          }
        }
      },
      "step:rtg-2026:m19:aula-06:fecho": {
        "kind": "presentation",
        "title": "Sabes cuándo detenerte y avisar",
        "body": "Ahora puedes reconocer señales de sobrecarga o fallo del tubo, detenerte, anotar lo observado y avisar al equipo sin abrir la carcasa, borrar alertas ni reiniciar por tu cuenta.",
        "dialogue": {
          "lines": [
            {
              "text": "Avisar a tiempo evita daños mayores. Es el hábito más valioso que puedes construir."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m19:aula-01:c1": {
      "prompt": "¿Qué bloque del generador hace que la tensión circule en un solo sentido?",
      "options": {
        "option:rtg-2026:m19:aula-01:c1:a": "El rectificador, un puente de diodos",
        "option:rtg-2026:m19:aula-01:c1:b": "El transformador de alta tensión",
        "option:rtg-2026:m19:aula-01:c1:c": "El transformador del filamento",
        "option:rtg-2026:m19:aula-01:c1:d": "La red eléctrica de entrada"
      },
      "feedback": {
        "correct": "Exacto: el puente de diodos mantiene la corriente en un solo sentido antes de llegar al tubo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m19:aula-01:c2": {
      "prompt": "¿Qué bloque entrega la corriente que calienta el filamento?",
      "options": {
        "option:rtg-2026:m19:aula-01:c2:a": "El puente de diodos rectificador",
        "option:rtg-2026:m19:aula-01:c2:b": "El transformador del filamento",
        "option:rtg-2026:m19:aula-01:c2:c": "El transformador de alta tensión",
        "option:rtg-2026:m19:aula-01:c2:d": "El propio tubo de rayos X"
      },
      "feedback": {
        "correct": "Exacto: el bloque más pequeño en la parte inferior del esquema alimenta el filamento.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m19:aula-02:c1": {
      "prompt": "¿Por qué la tensión elevada pasa por el rectificador antes de llegar al tubo?",
      "options": {
        "option:rtg-2026:m19:aula-02:c1:a": "Para elevar aún más la tensión",
        "option:rtg-2026:m19:aula-02:c1:b": "Para llegar al tubo en un solo sentido",
        "option:rtg-2026:m19:aula-02:c1:c": "Para calentar el filamento de tungsteno",
        "option:rtg-2026:m19:aula-02:c1:d": "Para llevar a cero la corriente del tubo"
      },
      "feedback": {
        "correct": "Exacto: el rectificador mantiene la tensión en un solo sentido antes del tubo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m19:aula-02:c2": {
      "prompt": "Una onda mantiene un solo sentido, pero cae a cero en cada semiciclo. ¿Qué es grande en este trazo?",
      "options": {
        "option:rtg-2026:m19:aula-02:c2:a": "El número de espiras del devanado secundario",
        "option:rtg-2026:m19:aula-02:c2:b": "La corriente de calentamiento del filamento",
        "option:rtg-2026:m19:aula-02:c2:c": "La resistencia eléctrica del tubo de rayos X",
        "option:rtg-2026:m19:aula-02:c2:d": "El rizado, ya que la tensión oscila mucho"
      },
      "feedback": {
        "correct": "Exacto: caer a cero en cada semiciclo implica un rizado de tensión elevado.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m19:aula-03:c1": {
      "prompt": "¿Qué parte del tubo de rayos X libera electrones al calentarse?",
      "options": {
        "option:rtg-2026:m19:aula-03:c1:a": "El blanco del ánodo",
        "option:rtg-2026:m19:aula-03:c1:b": "El filamento calentado",
        "option:rtg-2026:m19:aula-03:c1:c": "La ventana de salida",
        "option:rtg-2026:m19:aula-03:c1:d": "La ampolla de vidrio"
      },
      "feedback": {
        "correct": "Exacto: el alambre caliente de tungsteno en el cátodo es la fuente de electrones.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m19:aula-03:c2": {
      "prompt": "¿Qué representa la corriente del tubo, medida en mA?",
      "options": {
        "option:rtg-2026:m19:aula-03:c2:a": "La energía de cada fotón emitido",
        "option:rtg-2026:m19:aula-03:c2:b": "La corriente que calienta el filamento",
        "option:rtg-2026:m19:aula-03:c2:c": "El flujo de electrones del cátodo al ánodo",
        "option:rtg-2026:m19:aula-03:c2:d": "La tensión entre cátodo y ánodo"
      },
      "feedback": {
        "correct": "Exacto: la corriente del tubo es el flujo de electrones entre ambos electrodos.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m19:aula-04:c1": {
      "prompt": "¿Por qué gira el disco del ánodo durante una exposición?",
      "options": {
        "option:rtg-2026:m19:aula-04:c1:a": "Para que el haz de electrones gire junto con él",
        "option:rtg-2026:m19:aula-04:c1:b": "Para liberar más electrones desde el filamento",
        "option:rtg-2026:m19:aula-04:c1:c": "Para elevar aún más la tensión del tubo",
        "option:rtg-2026:m19:aula-04:c1:d": "Para repartir el calor por toda la pista focal"
      },
      "feedback": {
        "correct": "Exacto: la rotación distribuye el calor por todo el anillo en lugar de un solo punto.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m19:aula-04:c2": {
      "prompt": "Dos tubos iguales reciben la misma energía en el blanco, pero uno tiene punto focal más pequeño. ¿Qué ocurre en ese tubo?",
      "options": {
        "option:rtg-2026:m19:aula-04:c2:a": "El calor se concentra más sobre la pista",
        "option:rtg-2026:m19:aula-04:c2:b": "El calor se reparte más ancho en la pista",
        "option:rtg-2026:m19:aula-04:c2:c": "Más energía se convierte en rayos X que en calor",
        "option:rtg-2026:m19:aula-04:c2:d": "El disco del ánodo ya no necesita girar"
      },
      "feedback": {
        "correct": "Exacto: la misma energía sobre un área más pequeña concentra más el calor.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m19:aula-05:c1": {
      "prompt": "¿Qué modifica el mAs en el haz de rayos X?",
      "options": {
        "option:rtg-2026:m19:aula-05:c1:a": "La energía máxima de los fotones",
        "option:rtg-2026:m19:aula-05:c1:b": "La posición de los picos característicos",
        "option:rtg-2026:m19:aula-05:c1:c": "La cantidad de fotones, no su energía",
        "option:rtg-2026:m19:aula-05:c1:d": "La parte eliminada por la filtración"
      },
      "feedback": {
        "correct": "Exacto: el mAs cambia la cantidad, mientras la energía depende del kVp y la filtración.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m19:aula-05:c2": {
      "prompt": "¿Qué le hace la filtración al haz de rayos X?",
      "options": {
        "option:rtg-2026:m19:aula-05:c2:a": "Eleva la energía máxima y la cantidad del haz",
        "option:rtg-2026:m19:aula-05:c2:b": "Quita fotones de baja energía y sube la media",
        "option:rtg-2026:m19:aula-05:c2:c": "Quita fotones de alta energía y baja la media",
        "option:rtg-2026:m19:aula-05:c2:d": "Cambia el metal del blanco y mueve los picos"
      },
      "feedback": {
        "correct": "Exacto: el haz queda con menos fotones en total, pero con una energía media mayor.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m19:aula-06:c1": {
      "prompt": "¿Qué señal del tubo debes anotar y comunicar al equipo?",
      "options": {
        "option:rtg-2026:m19:aula-06:c1:a": "Una alerta de arco eléctrico en el panel al exponer",
        "option:rtg-2026:m19:aula-06:c1:b": "El sonido habitual del ánodo al girar antes de exponer",
        "option:rtg-2026:m19:aula-06:c1:c": "El calentamiento previo normal del filamento del cátodo",
        "option:rtg-2026:m19:aula-06:c1:d": "La salida del haz de rayos X por la ventana del tubo"
      },
      "feedback": {
        "correct": "Exacto: una alerta de arco eléctrico es anormal y el equipo debe saberlo de inmediato.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m19:aula-06:c2": {
      "prompt": "¿Quién define la rutina de calentamiento del tubo antes de su uso?",
      "options": {
        "option:rtg-2026:m19:aula-06:c2:a": "El estudiante, según el tiempo disponible",
        "option:rtg-2026:m19:aula-06:c2:b": "El paciente citado para el examen",
        "option:rtg-2026:m19:aula-06:c2:c": "La última imagen tomada en el equipo",
        "option:rtg-2026:m19:aula-06:c2:d": "El fabricante y el protocolo del servicio"
      },
      "feedback": {
        "correct": "Exacto: el calentamiento sigue las pautas del fabricante y el protocolo del servicio, no el criterio del estudiante.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m19:aula-01": {
      "hook": "Completa la frase: la red eléctrica entrega tensión alterna, y el transformador de alta tensión...",
      "guided": {
        "prompt": "¿Cuál es la función del transformador de alta tensión en el generador?",
        "options": {
          "option:rtg-2026:m19:aula-01:rg:a": "Mantener la corriente en un solo sentido",
          "option:rtg-2026:m19:aula-01:rg:b": "Calentar el filamento de tungsteno",
          "option:rtg-2026:m19:aula-01:rg:c": "Almacenar tensión hasta la exposición",
          "option:rtg-2026:m19:aula-01:rg:d": "Elevar la tensión alterna de la red"
        },
        "feedback": {
          "correct": "Exacto: eleva la tensión alterna antes de que actúe el rectificador.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un compañero señala el transformador pequeño en el esquema y dice que eleva la tensión del tubo. ¿Cómo lo corriges?",
        "options": {
          "option:rtg-2026:m19:aula-01:rt:a": "Rectifica la tensión del tubo, igual que el puente de diodos",
          "option:rtg-2026:m19:aula-01:rt:b": "Conecta el tubo de rayos X directo a la red eléctrica",
          "option:rtg-2026:m19:aula-01:rt:c": "Alimenta el filamento; el de alta tensión eleva el voltaje",
          "option:rtg-2026:m19:aula-01:rt:d": "Tiene razón: ambos transformadores elevan la tensión del tubo"
        },
        "feedback": {
          "correct": "Exacto: el transformador pequeño alimenta el filamento, mientras que el otro eleva la tensión.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m19:aula-02": {
      "hook": "Completa la frase: rectificar mantiene la tensión circulando en un solo...",
      "guided": {
        "prompt": "¿Qué hace el puente de diodos con la tensión alterna?",
        "options": {
          "option:rtg-2026:m19:aula-02:rg:a": "Eleva la tensión mediante sus espiras",
          "option:rtg-2026:m19:aula-02:rg:b": "Calienta el filamento de tungsteno",
          "option:rtg-2026:m19:aula-02:rg:c": "Mantiene la tensión en un solo sentido",
          "option:rtg-2026:m19:aula-02:rg:d": "Almacena la tensión hasta la exposición"
        },
        "feedback": {
          "correct": "Exacto: el puente invierte el semiciclo negativo para dejar un solo sentido.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un trazo muestra tensión en un solo sentido, casi constante y con rizado muy bajo. ¿Qué generador la produce?",
        "options": {
          "option:rtg-2026:m19:aula-02:rt:a": "Un generador de alta frecuencia",
          "option:rtg-2026:m19:aula-02:rt:b": "Un generador con solo puente de diodos",
          "option:rtg-2026:m19:aula-02:rt:c": "Un generador sin ningún rectificador",
          "option:rtg-2026:m19:aula-02:rt:d": "Un generador con más espiras primarias"
        },
        "feedback": {
          "correct": "Exacto: un generador de alta frecuencia mantiene la tensión casi constante con bajo rizado.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m19:aula-03": {
      "hook": "Completa la frase: el alambre caliente dentro del cátodo libera...",
      "guided": {
        "prompt": "¿Qué sucede con los electrones después de que el filamento los libera?",
        "options": {
          "option:rtg-2026:m19:aula-03:rg:a": "La alta tensión los acelera hacia el ánodo",
          "option:rtg-2026:m19:aula-03:rg:b": "Salen por la ventana de salida como rayos X",
          "option:rtg-2026:m19:aula-03:rg:c": "Regresan al transformador del filamento",
          "option:rtg-2026:m19:aula-03:rg:d": "Calientan la ampolla de vidrio exterior"
        },
        "feedback": {
          "correct": "Exacto: la alta tensión impulsa los electrones directo hacia el blanco del ánodo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un esquema muestra un filamento más caliente con la misma alta tensión aplicada. ¿Qué cambia?",
        "options": {
          "option:rtg-2026:m19:aula-03:rt:a": "La energía máxima de los fotones sube por el mismo motivo",
          "option:rtg-2026:m19:aula-03:rt:b": "La tensión del tubo cae de inmediato a cero",
          "option:rtg-2026:m19:aula-03:rt:c": "Los electrones empiezan a salir desde el ánodo",
          "option:rtg-2026:m19:aula-03:rt:d": "Salen más electrones y sube la corriente del tubo"
        },
        "feedback": {
          "correct": "Exacto: un filamento más caliente libera más electrones y aumenta la corriente del tubo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m19:aula-04": {
      "hook": "Completa la frase: la zona de la pista donde chocan los electrones es el punto...",
      "guided": {
        "prompt": "¿Cómo se llama la zona de impacto sobre la pista del ánodo?",
        "options": {
          "option:rtg-2026:m19:aula-04:rg:a": "Foco del filamento",
          "option:rtg-2026:m19:aula-04:rg:b": "Punto focal",
          "option:rtg-2026:m19:aula-04:rg:c": "Eje del disco",
          "option:rtg-2026:m19:aula-04:rg:d": "Ventana de salida"
        },
        "feedback": {
          "correct": "Exacto: el punto focal es la zona de la pista donde impactan los electrones.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Dos tubos iguales hacen la misma exposición: en uno el disco gira y en el otro queda quieto. ¿En cuál se reparte más el calor?",
        "options": {
          "option:rtg-2026:m19:aula-04:rt:a": "En el disco quieto, por todo el anillo",
          "option:rtg-2026:m19:aula-04:rt:b": "En ambos igual, pues el punto focal coincide",
          "option:rtg-2026:m19:aula-04:rt:c": "En el disco giratorio, por todo el anillo",
          "option:rtg-2026:m19:aula-04:rt:d": "En ninguno, pues el calor sale por la ventana"
        },
        "feedback": {
          "correct": "Exacto: la rotación distribuye el calor por toda la pista focal.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m19:aula-05": {
      "hook": "Completa la frase: la filtración elimina fotones de...",
      "guided": {
        "prompt": "¿Qué fotones elimina la filtración del haz?",
        "options": {
          "option:rtg-2026:m19:aula-05:rg:a": "Los de energía máxima",
          "option:rtg-2026:m19:aula-05:rg:b": "Los de radiación característica",
          "option:rtg-2026:m19:aula-05:rg:c": "Todos los que salen por la ventana",
          "option:rtg-2026:m19:aula-05:rg:d": "Los de baja energía"
        },
        "feedback": {
          "correct": "Exacto: la filtración absorbe principalmente los fotones de baja energía.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un esquema muestra el mismo haz con filtración añadida. ¿Qué ocurre?",
        "options": {
          "option:rtg-2026:m19:aula-05:rt:a": "Sube la energía media y baja la cantidad",
          "option:rtg-2026:m19:aula-05:rt:b": "Baja la energía media y sube la cantidad",
          "option:rtg-2026:m19:aula-05:rt:c": "Sube la energía media y sube la cantidad",
          "option:rtg-2026:m19:aula-05:rt:d": "Nada cambia, pues solo el kVp cambia el haz"
        },
        "feedback": {
          "correct": "Exacto: al quitar fotones de baja energía quedan menos fotones y una energía media más alta.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m19:aula-06": {
      "hook": "Completa la frase: cuando noto una señal de alerta en el tubo, me detengo, anoto y...",
      "guided": {
        "prompt": "¿Cuál es el paso siguiente después de detenerte y anotar lo que viste?",
        "options": {
          "option:rtg-2026:m19:aula-06:rg:a": "Reiniciar el equipo de rayos X",
          "option:rtg-2026:m19:aula-06:rg:b": "Avisar al equipo",
          "option:rtg-2026:m19:aula-06:rg:c": "Abrir la carcasa del tubo",
          "option:rtg-2026:m19:aula-06:rg:d": "Borrar la alerta del panel"
        },
        "feedback": {
          "correct": "Exacto: después de detenerte y anotar, el equipo decide cómo continuar.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En una simulación, tras varias exposiciones seguidas, el panel bloquea la siguiente exposición y muestra una cuenta de enfriamiento. ¿Qué debe hacer el estudiante?",
        "options": {
          "option:rtg-2026:m19:aula-06:rt:a": "Reiniciar el equipo para desbloquear la exposición",
          "option:rtg-2026:m19:aula-06:rt:b": "Descartar la alerta y terminar la serie de imágenes",
          "option:rtg-2026:m19:aula-06:rt:c": "Esperar sin forzar, anotar y avisar al equipo",
          "option:rtg-2026:m19:aula-06:rt:d": "Cambiar el tubo de rayos X por su cuenta"
        },
        "feedback": {
          "correct": "Exacto: respeta el bloqueo, registra lo observado y deja la siguiente decisión al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
