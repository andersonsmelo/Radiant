// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M08_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m08",
  "unitId": "unit:rtg-2026:m08",
  "contentVersion": "rtg-2026-m08-v1",
  "locale": "es",
  "materialSha256": "4e1422a8e820bfb065e92af984898b6799928ff24420b407174528a64aa149d2",
  "presentation": {
    "title": "Tórax, abdomen y cabeza",
    "description": "Conecta las estructuras del tórax, el abdomen y el cráneo con las proyecciones introductorias, los criterios de inspiración, rotación y cobertura y la adaptación segura, desde la solicitud hasta la revisión de la imagen.",
    "unitTitle": "Tórax, abdomen y cabeza",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Tórax, abdomen y cabeza."
    }
  },
  "activities": {
    "activity:rtg-2026:m08:aula-01": {
      "step:rtg-2026:m08:aula-01:abertura": {
        "kind": "presentation",
        "title": "El tórax y la respiración",
        "body": "Distinguir una radiografía de tórax PA de una lateral y explicar cómo la anatomía y la respiración influyen en la imagen PA.",
        "dialogue": {
          "setting": "Sala de rayos X del laboratorio de simulación",
          "lines": [
            {
              "text": "En el tórax en PA siempre decimos: \"Respire hondo y contenga el aire\". ¿Eso realmente cambia la imagen?"
            },
            {
              "text": "Sí, mucho. Al inspirar hondo, el diafragma desciende y se abren los campos pulmonares. Una inspiración escasa engaña hasta a un ojo entrenado."
            },
            {
              "text": "Antes de dar esas instrucciones, piensa qué hay dentro del tórax y qué se mueve al respirar."
            }
          ]
        }
      },
      "step:rtg-2026:m08:aula-01:conceito": {
        "kind": "presentation",
        "title": "Lo que muestra la inspiración",
        "body": "El mediastino queda entre los pulmones y aloja al corazón. Al inspirar, el diafragma se contrae y desciende, y los pulmones se expanden. En la proyección PA de referencia, el paciente está de pie, con el pecho contra el receptor y el mentón elevado. Rotar los hombros hacia adelante despeja las escápulas de los campos pulmonares. La persona contiene el aire tras inspirar. La cobertura va desde los vértices pulmonares hasta los ángulos costofrénicos. En la proyección lateral, el paciente está de lado con los brazos levantados, el haz cruza de lado a lado y se ve la columna torácica. Son ejemplos de estudio.",
        "keyPoints": [
          "Al inspirar, el diafragma desciende y los pulmones se expanden.",
          "Rotar los hombros hacia adelante despeja las escápulas de los campos pulmonares.",
          "La cobertura PA va de los vértices pulmonares a los ángulos costofrénicos. En lateral, el haz cruza de lado a lado."
        ]
      },
      "interaction:rtg-2026:m08:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Estás preparando una proyección PA de tórax en un maniquí de posicionamiento. ¿Por dónde entra y sale el haz?",
        "help": "Lee las letras en orden: la primera indica por dónde entra el haz.",
        "feedback": {
          "correct": "PA significa posteroanterior. El haz entra por la espalda y sale por el frente, donde el pecho apoya contra el receptor.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Estás preparando una proyección PA de tórax en un maniquí de posicionamiento. ¿Por dónde entra y sale el haz?",
        "options": {
          "option:rtg-2026:m08:aula-01:i1:a": {
            "label": "Entra por el frente y sale por la espalda",
            "explanation": "Ese trayecto corresponde a una proyección AP. Lee las letras de PA en orden."
          },
          "option:rtg-2026:m08:aula-01:i1:b": {
            "label": "Entra por la espalda y sale por el frente",
            "explanation": "PA significa posteroanterior. El haz entra por la espalda y sale por el frente, donde el pecho apoya contra el receptor."
          },
          "option:rtg-2026:m08:aula-01:i1:c": {
            "label": "Entra por un costado y sale por el otro",
            "explanation": "Un haz que cruza de lado a lado produce una proyección lateral. Revisa qué indica cada letra de PA."
          },
          "option:rtg-2026:m08:aula-01:i1:d": {
            "label": "Entra desde arriba y sale hacia los pies",
            "explanation": "Ninguna proyección de tórax de esta lección usa un haz de arriba hacia abajo. Revisa la dirección que indica PA."
          }
        }
      },
      "interaction:rtg-2026:m08:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Comparación: Te muestran dos radiografías de tórax. ¿Cuál corresponde a la proyección lateral?",
        "help": "Recuerda el trayecto del haz y la posición del paciente en cada proyección. Compara cómo se ve el tórax en ambas imágenes.",
        "feedback": {
          "correct": "El archivo la identifica como una radiografía lateral de tórax. El haz cruza el tórax de lado a lado, los brazos están elevados y se observa la columna torácica.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Te muestran dos radiografías de tórax. ¿Cuál corresponde a la proyección lateral?",
        "options": {
          "option:rtg-2026:m08:aula-01:i2:a": {
            "label": "Radiografía A",
            "explanation": "El archivo la identifica como posteroanterior: el paciente está de frente al receptor y el haz entra por la espalda. Piensa qué cambia cuando el haz cruza de lado a lado.",
            "imageAlt": "Radiografía de tórax en escala de grises, en formato vertical. En las esquinas superiores están las marcas de texto Dx, a la izquierda de quien mira, y Sin, a la derecha."
          },
          "option:rtg-2026:m08:aula-01:i2:b": {
            "label": "Radiografía B",
            "explanation": "El archivo la identifica como una radiografía lateral de tórax. El haz cruza el tórax de lado a lado, los brazos están elevados y se observa la columna torácica.",
            "imageAlt": "Radiografía de tórax en escala de grises, en formato vertical. No hay marcas de texto visibles."
          }
        }
      },
      "interaction:rtg-2026:m08:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena lo que ocurre después de dar las instrucciones de respiración en una proyección PA de tórax.",
        "help": "¿Qué debe ocurrir dentro del tórax para que entre el aire?",
        "feedback": {
          "correct": "Primero van las instrucciones, luego el diafragma desciende y los pulmones se expanden, y el paciente contiene el aire durante la exposición.",
          "incorrect": "Empieza por lo que escucha el paciente y termina con la pausa respiratoria durante la exposición."
        },
        "prompt": "Ordena lo que ocurre después de dar las instrucciones de respiración en una proyección PA de tórax.",
        "items": {
          "item:rtg-2026:m08:aula-01:i3:4": "El paciente contiene el aire durante la exposición",
          "item:rtg-2026:m08:aula-01:i3:1": "El paciente escucha las instrucciones e inspira hondo",
          "item:rtg-2026:m08:aula-01:i3:2": "El diafragma se contrae y desciende",
          "item:rtg-2026:m08:aula-01:i3:3": "Los pulmones se expanden y ocupan más espacio"
        }
      },
      "interaction:rtg-2026:m08:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué paso del posicionamiento de referencia faltó?",
        "help": "¿Qué paso del posicionamiento mueve la estructura mencionada en la descripción?",
        "feedback": {
          "correct": "Rotar los hombros hacia adelante despeja las escápulas de los campos pulmonares en la referencia. Informa lo que observaste a tu supervisión.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué paso del posicionamiento de referencia faltó?",
        "context": "En el laboratorio, la Profa. Lia describe una imagen de tórax en PA de un maniquí articulado. Se ven los vértices pulmonares y los ángulos costofrénicos, pero ambas escápulas se superponen a la parte externa de los campos pulmonares.",
        "options": {
          "option:rtg-2026:m08:aula-01:i4:a": {
            "label": "Elevar el mentón fuera del campo",
            "explanation": "Elevar el mentón evita superposiciones en la parte superior de la imagen. ¿Qué paso desplaza las escápulas?"
          },
          "option:rtg-2026:m08:aula-01:i4:b": {
            "label": "Pedir al paciente que contenga el aire",
            "explanation": "La inspiración modifica la altura del diafragma. Piensa cómo influyen los hombros en las escápulas."
          },
          "option:rtg-2026:m08:aula-01:i4:c": {
            "label": "Apoyar el pecho contra el receptor de imagen",
            "explanation": "Apoyar el pecho contra el receptor forma parte de la PA y coincide con la descripción. ¿Qué paso despeja las escápulas?"
          },
          "option:rtg-2026:m08:aula-01:i4:d": {
            "label": "Rotar los hombros hacia adelante",
            "explanation": "Rotar los hombros hacia adelante despeja las escápulas de los campos pulmonares en la referencia. Informa lo que observaste a tu supervisión."
          }
        }
      },
      "interaction:rtg-2026:m08:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Se tomó una imagen de tórax PA justo después de que el paciente simulado exhaló todo el aire. Comparada con una en inspiración, ¿qué mostraría?",
        "help": "¿Hacia dónde se mueve el diafragma al relajarse y cómo cambia el volumen del tórax?",
        "feedback": {
          "correct": "En la espiración, el diafragma se relaja y sube. El volumen torácico disminuye y queda menos campo pulmonar visible.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Se tomó una imagen de tórax PA justo después de que el paciente simulado exhaló todo el aire. Comparada con una en inspiración, ¿qué mostraría?",
        "options": {
          "option:rtg-2026:m08:aula-01:i5:a": {
            "label": "Un diafragma más alto y menos campos pulmonares visibles",
            "explanation": "En la espiración, el diafragma se relaja y sube. El volumen torácico disminuye y queda menos campo pulmonar visible."
          },
          "option:rtg-2026:m08:aula-01:i5:b": {
            "label": "Un diafragma más bajo y más campos pulmonares visibles",
            "explanation": "Eso ocurre durante la inspiración, cuando el diafragma se contrae y desciende. Piensa qué pasa cuando sale el aire."
          },
          "option:rtg-2026:m08:aula-01:i5:c": {
            "label": "Escápulas superpuestas sobre los campos pulmonares",
            "explanation": "La superposición escapular depende de la posición de los hombros. Revisa cómo afecta la espiración al diafragma."
          },
          "option:rtg-2026:m08:aula-01:i5:d": {
            "label": "Vértices pulmonares cortados en el borde superior",
            "explanation": "Cortar los vértices pulmonares es un problema de cobertura. Piensa hacia dónde se mueve el diafragma en la espiración."
          }
        }
      },
      "step:rtg-2026:m08:aula-01:fecho": {
        "kind": "presentation",
        "title": "De las instrucciones de respiración a la imagen",
        "body": "Ahora puedes distinguir una imagen de tórax PA de una lateral, ubicar los vértices pulmonares y los ángulos costofrénicos y explicar la posición de los hombros y la apnea en PA. Si falta un criterio, describe lo que observas e informa a tu supervisión.",
        "dialogue": {
          "lines": [
            {
              "text": "Las instrucciones de respiración forman parte del examen. Dalas con calma y comprueba que el paciente las entendió."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m08:aula-02": {
      "step:rtg-2026:m08:aula-02:abertura": {
        "kind": "presentation",
        "title": "Rotación y cobertura del tórax",
        "body": "Comparar descripciones de imágenes de tórax PA para distinguir si el problema es de rotación, inspiración o cobertura.",
        "dialogue": {
          "setting": "Estación de visualización de imágenes del laboratorio",
          "lines": [
            {
              "text": "Tengo dos imágenes de tórax del maniquí. En una, las clavículas se ven desiguales respecto a la columna. En la otra, se corta una esquina del pulmón."
            },
            {
              "text": "Yo diría que ambas \"salieron mal\", pero eso no le explica a nadie qué ocurrió."
            },
            {
              "text": "Pongámosle nombre a cada fallo. ¿Qué miras para comprobar rotación, inspiración y cobertura?"
            }
          ]
        }
      },
      "step:rtg-2026:m08:aula-02:conceito": {
        "kind": "presentation",
        "title": "Tres comprobaciones en el tórax PA",
        "body": "Evalúa un tórax PA con tres comprobaciones. Rotación: los extremos mediales de las clavículas deben estar a igual distancia de las apófisis espinosas y al mismo nivel. Inspiración: cuenta las costillas posteriores sobre el diafragma; las referencias de estudio usan diez como señal de inspiración plena. Cobertura: revisa desde los vértices pulmonares hasta los ángulos costofrénicos, sin superposición del mentón ni de los brazos. Una inspiración escasa altera el aspecto de la silueta cardíaca y mediastínica. Describe el problema técnico a tu supervisión; interpretar la imagen es una tarea distinta.",
        "keyPoints": [
          "Rotación: compara la distancia de cada clavícula hasta la línea media de la columna.",
          "Inspiración: cuenta las costillas posteriores por encima del diafragma.",
          "Cobertura: revisa desde los vértices pulmonares hasta los ángulos costofrénicos."
        ]
      },
      "interaction:rtg-2026:m08:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: ¿Cómo cambia una inspiración profunda los campos pulmonares en una imagen de tórax?",
        "help": "¿Hacia dónde se mueve el diafragma cuando el paciente inspira hondo?",
        "feedback": {
          "correct": "Al inspirar, el diafragma desciende y los pulmones se expanden, así que los campos pulmonares se ven más amplios.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo cambia una inspiración profunda los campos pulmonares en una imagen de tórax?",
        "options": {
          "option:rtg-2026:m08:aula-02:i1:a": {
            "label": "Reduce los campos pulmonares y eleva el diafragma",
            "explanation": "Campos menores y diafragma alto describen la espiración. Piensa qué ocurre cuando entra el aire."
          },
          "option:rtg-2026:m08:aula-02:i1:b": {
            "label": "Los campos no cambian, solo salen las escápulas",
            "explanation": "Rotar los hombros desplaza las escápulas. La inspiración sí cambia el tamaño de los campos pulmonares."
          },
          "option:rtg-2026:m08:aula-02:i1:c": {
            "label": "Amplía los campos pulmonares y desciende el diafragma",
            "explanation": "Al inspirar, el diafragma desciende y los pulmones se expanden, así que los campos pulmonares se ven más amplios."
          },
          "option:rtg-2026:m08:aula-02:i1:d": {
            "label": "Desplaza los campos pulmonares hacia un solo lado",
            "explanation": "La respiración cambia la altura del diafragma; los campos permanecen en su lado respectivo."
          }
        }
      },
      "interaction:rtg-2026:m08:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: Antes de ver la imagen, ¿qué esperas encontrar en las clavículas?",
        "help": "Imagina dos marcas simétricas al frente del tronco y una línea en la espalda. ¿Qué pasa al girar el tronco?",
        "feedback": {
          "correct": "Con el tronco rotado, una clavícula se aleja de las apófisis espinosas y la otra se acerca. La referencia usa esa asimetría para detectar rotación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Antes de ver la imagen, ¿qué esperas encontrar en las clavículas?",
        "context": "La Profa. Lia va a mostrar una imagen de tórax PA de un maniquí. El tronco quedó rotado, con el lado derecho más alejado del receptor que el lado izquierdo.",
        "options": {
          "option:rtg-2026:m08:aula-02:i2:a": {
            "label": "Distancias desiguales hasta la línea media de la columna",
            "explanation": "Con el tronco rotado, una clavícula se aleja de las apófisis espinosas y la otra se acerca. La referencia usa esa asimetría para detectar rotación."
          },
          "option:rtg-2026:m08:aula-02:i2:b": {
            "label": "Distancias iguales hasta la línea media de la columna",
            "explanation": "Las distancias iguales se esperan cuando el tronco está recto. Recuerda cómo se posicionó el maniquí."
          },
          "option:rtg-2026:m08:aula-02:i2:c": {
            "label": "Ambas clavículas por encima de los vértices pulmonares",
            "explanation": "La altura de las clavículas respecto a los vértices pulmonares depende de los hombros. Revisa el criterio de simetría para rotación."
          },
          "option:rtg-2026:m08:aula-02:i2:d": {
            "label": "Ambas clavículas completamente fuera de la imagen",
            "explanation": "La rotación altera la simetría de las clavículas frente a la columna, pero siguen apareciendo en la imagen."
          }
        }
      },
      "interaction:rtg-2026:m08:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada descripción de imagen de tórax PA con el problema técnico que indica.",
        "help": "Clasifica las pistas según simetría, cantidad de aire en los pulmones o límites del campo.",
        "feedback": {
          "correct": "Nombraste cada problema: rotación, inspiración, cobertura o posición de hombros. Así tu supervisión tiene un punto claro de partida.",
          "incorrect": "Revisa cada pareja. ¿La pista habla de simetría, de cuánto pulmón se ve o del borde del campo?"
        },
        "prompt": "Asocia cada descripción de imagen de tórax PA con el problema técnico que indica.",
        "pairs": {
          "pair:rtg-2026:m08:aula-02:i3:1": {
            "left": "Clavículas a distancias desiguales de la columna",
            "right": "Rotación del tronco"
          },
          "pair:rtg-2026:m08:aula-02:i3:2": {
            "left": "Pocas costillas posteriores sobre el diafragma",
            "right": "Inspiración insuficiente"
          },
          "pair:rtg-2026:m08:aula-02:i3:3": {
            "left": "Un ángulo costofrénico cortado",
            "right": "Cobertura incompleta en la parte inferior"
          },
          "pair:rtg-2026:m08:aula-02:i3:4": {
            "left": "Escápulas sobre los campos pulmonares",
            "right": "Hombros sin rotar hacia adelante"
          }
        }
      },
      "interaction:rtg-2026:m08:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cómo describirías cada problema técnico?",
        "help": "Lee cada descripción dos veces: primero revisa la simetría y después los límites del campo.",
        "feedback": {
          "correct": "Los vértices pulmonares ausentes en la A indican un problema de cobertura. En la B, las distancias desiguales de las clavículas indican rotación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo describirías cada problema técnico?",
        "context": "Hay dos imágenes de tórax PA del mismo maniquí lado a lado. En la A, las clavículas están al mismo nivel y a igual distancia de la columna, pero los vértices pulmonares quedan cortados. La B incluye vértices pulmonares y ángulos costofrénicos, pero una clavícula queda más lejos de la columna que la otra.",
        "options": {
          "option:rtg-2026:m08:aula-02:i4:a": {
            "label": "La A muestra rotación y la B tiene cobertura incompleta",
            "explanation": "Los problemas están invertidos. Las clavículas están simétricas en la A y asimétricas en la B."
          },
          "option:rtg-2026:m08:aula-02:i4:b": {
            "label": "La A tiene cobertura incompleta y la B muestra rotación",
            "explanation": "Los vértices pulmonares ausentes en la A indican un problema de cobertura. En la B, las distancias desiguales de las clavículas indican rotación."
          },
          "option:rtg-2026:m08:aula-02:i4:c": {
            "label": "Tanto la A como la B muestran inspiración insuficiente",
            "explanation": "Ninguna descripción menciona las costillas posteriores sobre el diafragma, que es el dato para comprobar la inspiración."
          },
          "option:rtg-2026:m08:aula-02:i4:d": {
            "label": "La A muestra rotación y la B cumple los criterios",
            "explanation": "Las clavículas simétricas en la A indican ausencia de rotación. Revisa de nuevo las distancias claviculares en la B."
          }
        }
      },
      "interaction:rtg-2026:m08:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué descripción técnica debes informar a tu supervisión?",
        "help": "Revisa las tres comprobaciones una por una. ¿Cuál no se cumple?",
        "feedback": {
          "correct": "Menos costillas posteriores sobre el diafragma indican poca inspiración, lo que puede cambiar el aspecto de la silueta cardíaca. Informa el hallazgo técnico a tu supervisión.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué descripción técnica debes informar a tu supervisión?",
        "context": "Caio describe una imagen de tórax PA del simulador. Las clavículas son simétricas, se ven ambos vértices pulmonares y ángulos costofrénicos y las escápulas están despejadas. Solo cuenta siete costillas posteriores sobre el diafragma, y la silueta cardíaca parece más ancha que en la imagen previa del mismo simulador.",
        "options": {
          "option:rtg-2026:m08:aula-02:i5:a": {
            "label": "Rotación, porque la silueta cardíaca se ve más ancha",
            "explanation": "Las clavículas están simétricas, así que no hay señal de rotación. Piensa qué indica el conteo de costillas."
          },
          "option:rtg-2026:m08:aula-02:i5:b": {
            "label": "Cobertura incompleta, porque faltan algunas costillas",
            "explanation": "Los vértices pulmonares y los ángulos costofrénicos están incluidos. Revisa qué criterio mide el conteo de costillas."
          },
          "option:rtg-2026:m08:aula-02:i5:c": {
            "label": "Imagen adecuada, sin nada técnico que informar",
            "explanation": "Siete costillas posteriores quedan por debajo de la referencia para inspiración plena. Conviene informarlo."
          },
          "option:rtg-2026:m08:aula-02:i5:d": {
            "label": "Inspiración insuficiente, según el conteo de costillas",
            "explanation": "Menos costillas posteriores sobre el diafragma indican poca inspiración, lo que puede cambiar el aspecto de la silueta cardíaca. Informa el hallazgo técnico a tu supervisión."
          }
        }
      },
      "step:rtg-2026:m08:aula-02:fecho": {
        "kind": "presentation",
        "title": "Nombrar el problema que ves",
        "body": "Ahora puedes distinguir rotación, inspiración y cobertura en la descripción de un tórax PA. Indica qué criterio falló e infórmalo a tu supervisión. La interpretación y la decisión de repetir la imagen corresponden al equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "\"La imagen se ve mal\" nos dice muy poco. Nombra el criterio, el lado del paciente y lo que observas."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m08:aula-03": {
      "step:rtg-2026:m08:aula-03:abertura": {
        "kind": "presentation",
        "title": "El abdomen y sus órganos",
        "body": "Ubicar los órganos abdominales por cuadrante y reconocer la cobertura necesaria en la proyección AP de abdomen de referencia.",
        "dialogue": {
          "setting": "Sala de rayos X del laboratorio de simulación",
          "lines": [
            {
              "text": "¿Van a tomar una imagen de todo mi abdomen? Es bastante grande. ¿Cabrá todo en una sola imagen?",
              "name": "Sr. Jorge"
            },
            {
              "text": "Buena pregunta, Sr. Jorge. El abdomen va desde justo debajo del diafragma hasta la pelvis. Comprobamos que la imagen cubra toda esa región."
            },
            {
              "text": "¿Qué cabe dentro de ese espacio? Ubiquemos primero los órganos y después revisemos el campo."
            }
          ]
        }
      },
      "step:rtg-2026:m08:aula-03:conceito": {
        "kind": "presentation",
        "title": "Cuadrantes, órganos y campo",
        "body": "Dos líneas cruzadas en el ombligo dividen el abdomen en cuatro cuadrantes, nombrados según el lado del paciente. El hígado está bajo el diafragma, en el cuadrante superior derecho. El páncreas queda detrás del estómago. Los riñones se ubican junto a la pared posterior, uno a cada lado de la columna; el hígado deja el derecho algo más bajo. En la proyección AP de abdomen de referencia, el paciente yace en decúbito supino, centrado en la línea media a la altura de las crestas ilíacas. La cobertura abarca del diafragma a las ramas inferiores del pubis e incluye ambas paredes laterales. Sin rotación, costillas y crestas ilíacas son simétricas.",
        "keyPoints": [
          "Usa la derecha y la izquierda del paciente para nombrar los cuadrantes.",
          "El hígado está en el cuadrante superior derecho; los riñones quedan a ambos lados de la columna.",
          "La cobertura va del diafragma al pubis e incluye ambas paredes laterales del abdomen."
        ]
      },
      "interaction:rtg-2026:m08:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Viste descender el diafragma al inspirar. ¿Qué dos cavidades del tronco separa este músculo?",
        "help": "Imagina qué queda justo arriba y justo debajo del diafragma.",
        "feedback": {
          "correct": "El diafragma forma el piso de la cavidad torácica y la separa de la cavidad abdominopélvica.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Viste descender el diafragma al inspirar. ¿Qué dos cavidades del tronco separa este músculo?",
        "options": {
          "option:rtg-2026:m08:aula-03:i1:a": {
            "label": "Las cavidades craneal y torácica",
            "explanation": "La cavidad craneal está en la cabeza. Piensa en dónde se ubica el diafragma dentro del tronco."
          },
          "option:rtg-2026:m08:aula-03:i1:b": {
            "label": "Las cavidades abdominal y pélvica",
            "explanation": "No hay un músculo que separe abdomen y pelvis como lo hace el diafragma. Mira justo por encima de él."
          },
          "option:rtg-2026:m08:aula-03:i1:c": {
            "label": "Las cavidades pleurales derecha e izquierda",
            "explanation": "Las cavidades pleurales están lado a lado, con el mediastino entre ellas."
          },
          "option:rtg-2026:m08:aula-03:i1:d": {
            "label": "Las cavidades torácica y abdominopélvica",
            "explanation": "El diafragma forma el piso de la cavidad torácica y la separa de la cavidad abdominopélvica."
          }
        }
      },
      "interaction:rtg-2026:m08:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada estructura con su ubicación en la referencia.",
        "help": "Una de estas estructuras es par y se ubica a ambos lados del cuerpo.",
        "feedback": {
          "correct": "Completaste el mapa anatómico: hígado arriba a la derecha del paciente, páncreas detrás del estómago, riñones junto a la pared posterior y diafragma en el límite superior.",
          "incorrect": "Empieza por la estructura que marca el límite con el tórax y luego ubica el órgano del cuadrante superior derecho."
        },
        "prompt": "Asocia cada estructura con su ubicación en la referencia.",
        "pairs": {
          "pair:rtg-2026:m08:aula-03:i2:1": {
            "left": "Hígado",
            "right": "Debajo del diafragma, en el cuadrante superior derecho"
          },
          "pair:rtg-2026:m08:aula-03:i2:2": {
            "left": "Riñones",
            "right": "Junto a la pared abdominal posterior, uno a cada lado de la columna"
          },
          "pair:rtg-2026:m08:aula-03:i2:3": {
            "left": "Páncreas",
            "right": "Detrás del estómago"
          },
          "pair:rtg-2026:m08:aula-03:i2:4": {
            "left": "Diafragma",
            "right": "Encima del abdomen, en el límite con el tórax"
          }
        }
      },
      "interaction:rtg-2026:m08:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena de arriba hacia abajo las referencias que cubre la proyección AP de abdomen.",
        "help": "El punto de centraje queda entre los límites superior e inferior.",
        "feedback": {
          "correct": "La cobertura va desde el diafragma, pasando por el hígado, los riñones y las crestas ilíacas, hasta las ramas inferiores del pubis.",
          "incorrect": "Empieza en el límite con el tórax y termina en la referencia pélvica más baja de la lista."
        },
        "prompt": "Ordena de arriba hacia abajo las referencias que cubre la proyección AP de abdomen.",
        "items": {
          "item:rtg-2026:m08:aula-03:i3:1": "Diafragma",
          "item:rtg-2026:m08:aula-03:i3:2": "Hígado y riñones",
          "item:rtg-2026:m08:aula-03:i3:4": "Ramas inferiores del pubis",
          "item:rtg-2026:m08:aula-03:i3:3": "Crestas ilíacas"
        }
      },
      "interaction:rtg-2026:m08:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué criterio de referencia no cumple esta imagen?",
        "help": "Revisa los cuatro límites: superior, inferior, izquierdo y derecho.",
        "feedback": {
          "correct": "La referencia exige cubrir hasta las ramas inferiores del pubis, pero la imagen termina justo bajo las crestas ilíacas. Informa la anatomía ausente a tu supervisión.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué criterio de referencia no cumple esta imagen?",
        "context": "En el laboratorio, la Profa. Lia describe una imagen AP de abdomen de un maniquí. Las crestas ilíacas están simétricas, ambas paredes laterales están incluidas y se ve el diafragma. El campo termina justo debajo de las crestas ilíacas y corta el pubis.",
        "options": {
          "option:rtg-2026:m08:aula-03:i4:a": {
            "label": "Cobertura inferior, incluyendo el pubis",
            "explanation": "La referencia exige cubrir hasta las ramas inferiores del pubis, pero la imagen termina justo bajo las crestas ilíacas. Informa la anatomía ausente a tu supervisión."
          },
          "option:rtg-2026:m08:aula-03:i4:b": {
            "label": "Cobertura superior, incluyendo el diafragma",
            "explanation": "El diafragma se ve arriba. Revisa dónde termina el campo en la parte inferior."
          },
          "option:rtg-2026:m08:aula-03:i4:c": {
            "label": "Simetría de crestas ilíacas, sin rotación",
            "explanation": "Las crestas ilíacas son simétricas, como corresponde sin rotación. Revisa los límites del campo."
          },
          "option:rtg-2026:m08:aula-03:i4:d": {
            "label": "Cobertura lateral hasta la pared abdominal",
            "explanation": "Ambas paredes laterales aparecen en la imagen. Revisa qué otro límite quedó fuera."
          }
        }
      },
      "interaction:rtg-2026:m08:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Una imagen AP de abdomen sin rotación muestra un riñón ligeramente más bajo que el otro. ¿Cuál es el más bajo y por qué?",
        "help": "Busca el órgano grande que ocupa uno de los cuadrantes superiores.",
        "feedback": {
          "correct": "El hígado está encima del riñón derecho, que queda ligeramente más bajo. Es anatomía esperada.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Una imagen AP de abdomen sin rotación muestra un riñón ligeramente más bajo que el otro. ¿Cuál es el más bajo y por qué?",
        "options": {
          "option:rtg-2026:m08:aula-03:i5:a": {
            "label": "El izquierdo, por el estómago",
            "explanation": "Piensa en el órgano grande ubicado sobre el riñón más bajo. El estómago no explica esta diferencia."
          },
          "option:rtg-2026:m08:aula-03:i5:b": {
            "label": "El izquierdo, por el corazón",
            "explanation": "El corazón está en el tórax, sobre el diafragma. Piensa en qué lado está el hígado."
          },
          "option:rtg-2026:m08:aula-03:i5:c": {
            "label": "El derecho, por el hígado",
            "explanation": "El hígado está encima del riñón derecho, que queda ligeramente más bajo. Es anatomía esperada."
          },
          "option:rtg-2026:m08:aula-03:i5:d": {
            "label": "El derecho, por el páncreas",
            "explanation": "El páncreas está detrás del estómago. Revisa qué órgano ocupa gran parte del cuadrante superior derecho."
          }
        }
      },
      "step:rtg-2026:m08:aula-03:fecho": {
        "kind": "presentation",
        "title": "De la ubicación de órganos a la cobertura",
        "body": "Ahora puedes ubicar el hígado, el páncreas y los riñones usando los cuadrantes del paciente y verificar la cobertura del abdomen AP del diafragma al pubis. Si queda anatomía cortada, nómbrala e informa a tu supervisión.",
        "dialogue": {
          "lines": [
            {
              "text": "En un abdomen grande, presta doble atención a la cobertura. Comprueba arriba, abajo y ambos lados."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m08:aula-04": {
      "step:rtg-2026:m08:aula-04:abertura": {
        "kind": "presentation",
        "title": "El cráneo y la cara",
        "body": "Relacionar referencias del cráneo y la cara con las proyecciones PA y lateral, y describir cómo se orienta la cabeza en cada una.",
        "dialogue": {
          "setting": "Laboratorio de anatomía con cráneo didáctico",
          "lines": [
            {
              "text": "Cráneo en PA, cráneo lateral. En el maniquí parece fácil, pero nunca encuentro el nasión."
            },
            {
              "text": "Toma el cráneo didáctico. Busca primero los huesos y las aberturas. Una vez que los reconoces, el punto de centraje resulta más fácil de hallar."
            },
            {
              "text": "De acuerdo, primero las referencias anatómicas. Después vemos qué pide cada proyección."
            }
          ]
        }
      },
      "step:rtg-2026:m08:aula-04:conceito": {
        "kind": "presentation",
        "title": "Referencias para posicionar la cabeza",
        "body": "El cráneo adulto tiene 22 huesos: 8 en la bóveda craneal y 14 en la cara; solo la mandíbula se mueve. De adelante hacia atrás, el contorno sigue frontal, parietales y occipital. El nasión es la depresión media entre los ojos, donde se unen el frontal y los huesos nasales. El conducto auditivo externo, abertura del oído, está en el temporal. En la proyección PA de referencia, frente y nariz apoyan en el receptor y el haz sale por el nasión. En la lateral, el plano sagital medio queda paralelo al receptor, se centra 4 cm arriba del conducto y las articulaciones temporomandibulares se superponen.",
        "keyPoints": [
          "El nasión se ubica en la línea media, entre los ojos.",
          "PA: frente y nariz apoyan contra el receptor.",
          "Lateral: el plano sagital medio queda paralelo al receptor."
        ]
      },
      "interaction:rtg-2026:m08:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: ¿Qué plano divide el cuerpo en mitades derecha e izquierda y sirve para alinear la cabeza?",
        "help": "Imagina un plano que atraviesa el centro de la frente y la nariz.",
        "feedback": {
          "correct": "El plano sagital medio recorre la línea media y divide el cuerpo en mitades derecha e izquierda. Úsalo para alinear la cabeza.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué plano divide el cuerpo en mitades derecha e izquierda y sirve para alinear la cabeza?",
        "options": {
          "option:rtg-2026:m08:aula-04:i1:a": {
            "label": "Plano sagital medio",
            "explanation": "El plano sagital medio recorre la línea media y divide el cuerpo en mitades derecha e izquierda. Úsalo para alinear la cabeza."
          },
          "option:rtg-2026:m08:aula-04:i1:b": {
            "label": "Plano coronal o frontal",
            "explanation": "El plano coronal separa la parte anterior de la posterior. Piensa qué plano recorre la línea media."
          },
          "option:rtg-2026:m08:aula-04:i1:c": {
            "label": "Plano transversal o axial",
            "explanation": "El plano transversal separa lo superior de lo inferior. Busca el plano que divide derecha e izquierda."
          },
          "option:rtg-2026:m08:aula-04:i1:d": {
            "label": "Un plano oblicuo del tronco",
            "explanation": "Un plano oblicuo cruza el cuerpo en ángulo y no lo divide en mitades derecha e izquierda iguales."
          }
        }
      },
      "interaction:rtg-2026:m08:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada referencia anatómica con su ubicación en la cabeza.",
        "help": "Solo una de estas referencias es una abertura y solo una es un hueso móvil.",
        "feedback": {
          "correct": "El nasión está en la línea media, el conducto auditivo se abre en el temporal, la mandíbula forma la parte inferior y los huesos nasales forman el puente de la nariz.",
          "incorrect": "Empieza separando la referencia ubicada en la línea media facial de la que está en el costado de la cabeza."
        },
        "prompt": "Asocia cada referencia anatómica con su ubicación en la cabeza.",
        "pairs": {
          "pair:rtg-2026:m08:aula-04:i2:1": {
            "left": "Nasión",
            "right": "En la línea media, entre los ojos"
          },
          "pair:rtg-2026:m08:aula-04:i2:2": {
            "left": "Conducto auditivo externo",
            "right": "La abertura del oído en el hueso temporal"
          },
          "pair:rtg-2026:m08:aula-04:i2:3": {
            "left": "Mandíbula",
            "right": "El hueso facial móvil que forma el maxilar inferior"
          },
          "pair:rtg-2026:m08:aula-04:i2:4": {
            "left": "Huesos nasales",
            "right": "Dos huesos pequeños en el puente de la nariz"
          }
        }
      },
      "interaction:rtg-2026:m08:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena de adelante hacia atrás los huesos que forman el contorno lateral del cráneo.",
        "help": "Empieza en la cara y termina en la parte posterior de la cabeza.",
        "feedback": {
          "correct": "El contorno va desde los huesos nasales hasta el frontal, los parietales y el occipital. Sigue ese recorrido al verificar la cobertura en un cráneo lateral.",
          "incorrect": "Empieza por la nariz, sube a la frente y termina en la parte posterior de la cabeza."
        },
        "prompt": "Ordena de adelante hacia atrás los huesos que forman el contorno lateral del cráneo.",
        "items": {
          "item:rtg-2026:m08:aula-04:i3:1": "Huesos nasales",
          "item:rtg-2026:m08:aula-04:i3:2": "Hueso frontal",
          "item:rtg-2026:m08:aula-04:i3:4": "Hueso occipital",
          "item:rtg-2026:m08:aula-04:i3:3": "Huesos parietales"
        }
      },
      "interaction:rtg-2026:m08:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué indica esto sobre la posición de la cabeza?",
        "help": "Imagina dos estructuras idénticas en lados opuestos de la cabeza vistas exactamente de lado.",
        "feedback": {
          "correct": "La proyección lateral exige el plano sagital medio paralelo al receptor y articulaciones superpuestas. Su separación sugiere rotación o inclinación de la cabeza.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué indica esto sobre la posición de la cabeza?",
        "context": "La Profa. Lia describe una imagen lateral de cráneo de un maniquí. Las articulaciones temporomandibulares aparecen separadas, una delante de la otra, en lugar de superponerse.",
        "options": {
          "option:rtg-2026:m08:aula-04:i4:a": {
            "label": "La frente y la nariz no tocaban el receptor",
            "explanation": "El apoyo de frente y nariz corresponde a la proyección PA. Piensa cómo debe quedar el plano sagital medio en una lateral."
          },
          "option:rtg-2026:m08:aula-04:i4:b": {
            "label": "El campo cortó el hueso occipital",
            "explanation": "Ambas articulaciones aparecen en el campo; la pista es su separación. Revisa el criterio de alineación."
          },
          "option:rtg-2026:m08:aula-04:i4:c": {
            "label": "El plano sagital medio no quedó paralelo",
            "explanation": "La proyección lateral exige el plano sagital medio paralelo al receptor y articulaciones superpuestas. Su separación sugiere rotación o inclinación de la cabeza."
          },
          "option:rtg-2026:m08:aula-04:i4:d": {
            "label": "La mandíbula se movió durante la exposición",
            "explanation": "El movimiento produciría borrosidad. Revisa cómo la posición de la cabeza hace que las dos articulaciones aparezcan separadas."
          }
        }
      },
      "interaction:rtg-2026:m08:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Una descripción dice: \"Frente y nariz contra el receptor, haz saliendo por el nasión\". ¿Qué proyección es y por dónde entró el haz?",
        "help": "Fíjate qué parte de la cabeza toca el receptor y dónde queda el receptor frente al tubo de rayos X.",
        "feedback": {
          "correct": "El apoyo de frente y nariz y la salida por el nasión describen un trayecto PA, de atrás hacia adelante.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Una descripción dice: \"Frente y nariz contra el receptor, haz saliendo por el nasión\". ¿Qué proyección es y por dónde entró el haz?",
        "options": {
          "option:rtg-2026:m08:aula-04:i5:a": {
            "label": "Lateral, entrando por un costado de la cabeza",
            "explanation": "En una proyección lateral el costado de la cabeza apoya contra el receptor. Compara eso con los puntos de apoyo descritos."
          },
          "option:rtg-2026:m08:aula-04:i5:b": {
            "label": "PA, entrando por la parte posterior de la cabeza",
            "explanation": "El apoyo de frente y nariz y la salida por el nasión describen un trayecto PA, de atrás hacia adelante."
          },
          "option:rtg-2026:m08:aula-04:i5:c": {
            "label": "AP, entrando a través de la frente",
            "explanation": "En una proyección AP el haz entra por adelante. Aquí el haz sale por el nasión, al frente."
          },
          "option:rtg-2026:m08:aula-04:i5:d": {
            "label": "PA, entrando a través del nasión",
            "explanation": "PA es correcto, pero en esta posición el haz sale por el nasión, no entra por él."
          }
        }
      },
      "step:rtg-2026:m08:aula-04:fecho": {
        "kind": "presentation",
        "title": "De las referencias a la posición de la cabeza",
        "body": "Ahora puedes ubicar el nasión, el conducto auditivo externo, la mandíbula y los huesos del contorno craneal, y describir la alineación de la cabeza en PA y lateral. Informa cualquier problema técnico a tu supervisión.",
        "dialogue": {
          "lines": [
            {
              "text": "Ubica la referencia en el cráneo didáctico antes de pasar al equipo. Así resulta mucho más fácil describir la imagen."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m08:aula-05": {
      "step:rtg-2026:m08:aula-05:abertura": {
        "kind": "presentation",
        "title": "Adaptarse al paciente y al entorno",
        "body": "Elegir adaptaciones seguras de posicionamiento y comunicación cuando la configuración habitual no sirve para el paciente.",
        "dialogue": {
          "setting": "Unidad de hospitalización simulada con equipo portátil",
          "lines": [
            {
              "text": "Hoy no puedo ponerme de pie. Además me pongo nerviosa cuando me piden que contenga el aire.",
              "name": "Sra. Marta"
            },
            {
              "text": "No se preocupe, Sra. Marta. Tomaremos la imagen con usted sentada en la cama. Primero ensayemos juntos las instrucciones de respiración."
            },
            {
              "text": "Cuando el estándar no sirve, ¿qué cambia en la imagen y en cómo lo explicamos?"
            }
          ]
        }
      },
      "step:rtg-2026:m08:aula-05:conceito": {
        "kind": "presentation",
        "title": "Adaptar el plan y mantener los criterios",
        "body": "Si el paciente no puede ponerse de pie, la referencia describe un tórax AP sentado lo más erguido posible, con la espalda contra el receptor y apoyo de almohadas si hace falta. Como el corazón queda más lejos del receptor, la silueta mediastínica se magnifica; el corazón no se ve del mismo tamaño en AP y en PA. Adapta también tus palabras: usa lenguaje sencillo, verifica la comprensión, ensaya la apnea y avisa cuándo volver a respirar. Un paciente grande puede requerir dos imágenes para cubrir el abdomen. Ante un posible embarazo, haz una pausa y avisa al equipo antes de exponer.",
        "keyPoints": [
          "Si el paciente no puede ponerse de pie, la referencia de tórax AP indica sentarlo lo más erguido posible.",
          "La geometría AP magnifica la silueta cardíaca.",
          "Si la paciente puede estar embarazada, haz una pausa y avisa al equipo."
        ]
      },
      "interaction:rtg-2026:m08:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la geometría: ¿qué pasa con la imagen de un objeto al alejarlo del receptor si lo demás no cambia?",
        "help": "El haz diverge desde el tubo. Piensa en una sombra cuando alejas un objeto de la pared.",
        "feedback": {
          "correct": "Alejar el objeto del receptor produce magnificación. Eso ocurre con el corazón en una proyección AP de tórax.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la geometría: ¿qué pasa con la imagen de un objeto al alejarlo del receptor si lo demás no cambia?",
        "options": {
          "option:rtg-2026:m08:aula-05:i1:a": {
            "label": "Se ve más pequeña",
            "explanation": "Piensa de nuevo en qué ocurre cuando un objeto se aleja del receptor de imagen."
          },
          "option:rtg-2026:m08:aula-05:i1:b": {
            "label": "Se ve más grande",
            "explanation": "Alejar el objeto del receptor produce magnificación. Eso ocurre con el corazón en una proyección AP de tórax."
          },
          "option:rtg-2026:m08:aula-05:i1:c": {
            "label": "Se ve del mismo tamaño",
            "explanation": "La distancia al receptor modifica el tamaño en la imagen. Recuerda la geometría del haz."
          },
          "option:rtg-2026:m08:aula-05:i1:d": {
            "label": "Se ve invertida",
            "explanation": "La distancia al receptor afecta el tamaño; la imagen mantiene su orientación."
          }
        }
      },
      "interaction:rtg-2026:m08:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada situación con la adaptación descrita en la referencia.",
        "help": "Una de las situaciones se resuelve únicamente mediante la conversación.",
        "feedback": {
          "correct": "Cada situación cuenta con una adaptación en la referencia. Informa al equipo lo observado y tu propuesta; el equipo decide cómo proceder.",
          "incorrect": "Separa cuáles casos tratan de posicionamiento, cuáles de tamaño de campo y cuáles de comunicación."
        },
        "prompt": "Asocia cada situación con la adaptación descrita en la referencia.",
        "pairs": {
          "pair:rtg-2026:m08:aula-05:i2:1": {
            "left": "El paciente no puede ponerse de pie",
            "right": "Tórax AP, sentado lo más erguido posible"
          },
          "pair:rtg-2026:m08:aula-05:i2:2": {
            "left": "El paciente no se sostiene sentado sin apoyo",
            "right": "Usar almohadas como soporte"
          },
          "pair:rtg-2026:m08:aula-05:i2:3": {
            "left": "Abdomen de un paciente grande",
            "right": "Dos imágenes para cubrir todo el abdomen"
          },
          "pair:rtg-2026:m08:aula-05:i2:4": {
            "left": "Las instrucciones de respiración ponen nervioso al paciente",
            "right": "Ensayar las instrucciones antes en lenguaje sencillo"
          }
        }
      },
      "interaction:rtg-2026:m08:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los pasos para dar las instrucciones de respiración según lo enseñado en esta lección.",
        "help": "Dale tiempo al paciente para comprender la indicación antes de pedirle que contenga el aire.",
        "feedback": {
          "correct": "Explicas y verificas la comprensión, pides la apnea para la exposición y avisas cuándo puede volver a respirar.",
          "incorrect": "Explica y comprueba la comprensión antes de dar la indicación. Avisar que puede respirar va al final."
        },
        "prompt": "Ordena los pasos para dar las instrucciones de respiración según lo enseñado en esta lección.",
        "items": {
          "item:rtg-2026:m08:aula-05:i3:5": "Avisar al paciente que ya puede respirar",
          "item:rtg-2026:m08:aula-05:i3:1": "Explicar el examen en lenguaje sencillo",
          "item:rtg-2026:m08:aula-05:i3:4": "Esperar la exposición mientras contiene el aire",
          "item:rtg-2026:m08:aula-05:i3:2": "Comprobar que el paciente entendió",
          "item:rtg-2026:m08:aula-05:i3:3": "Pedir al paciente que inspire y contenga el aire"
        }
      },
      "interaction:rtg-2026:m08:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué debes hacer ahora?",
        "help": "¿Quién necesita saber lo que dijo antes de continuar con el examen?",
        "feedback": {
          "correct": "El equipo debe conocer un posible embarazo antes de la exposición. Haz una pausa, informa lo que dijo la paciente y espera indicaciones según el protocolo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué debes hacer ahora?",
        "context": "En la simulación, la Sra. Marta está sentada en la cama para un tórax AP. Su historia clínica indica 34 años. Mientras Duda acomoda las almohadas, la Sra. Marta dice: \"Tengo retraso menstrual. ¿Hay algún problema?\". El equipo ya está listo y la unidad tiene mucha actividad.",
        "options": {
          "option:rtg-2026:m08:aula-05:i4:a": {
            "label": "Seguir porque el tórax queda lejos del abdomen",
            "explanation": "El equipo evalúa ese riesgo. Seguir adelante le quitaría la oportunidad de decidir."
          },
          "option:rtg-2026:m08:aula-05:i4:b": {
            "label": "Decirle que no hay riesgo y pedirle que se relaje",
            "explanation": "Tranquilizarla así sería emitir un juicio clínico. ¿Quién necesita conocer lo que te dijo?"
          },
          "option:rtg-2026:m08:aula-05:i4:c": {
            "label": "Cancelar el examen y enviarla a casa",
            "explanation": "La decisión de cancelar también corresponde al equipo. Haz una pausa, informa lo que dijo y pide apoyo."
          },
          "option:rtg-2026:m08:aula-05:i4:d": {
            "label": "Hacer una pausa y avisar al equipo antes de exponer",
            "explanation": "El equipo debe conocer un posible embarazo antes de la exposición. Haz una pausa, informa lo que dijo la paciente y espera indicaciones según el protocolo."
          }
        }
      },
      "interaction:rtg-2026:m08:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué plan coincide con lo que aprendiste?",
        "help": "Busca dos adaptaciones: una de posicionamiento y otra de comunicación.",
        "feedback": {
          "correct": "Sentarlo erguido es la adaptación de referencia si no puede ponerse de pie, y ensayar las instrucciones permite verificar la comprensión. Comparte la propuesta con el equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué plan coincide con lo que aprendiste?",
        "context": "En la simulación, el Sr. Jorge usa audífono y silla de ruedas y no puede ponerse de pie. La solicitud es para un examen de tórax. Caio te pide proponer una posición y una forma de dar las instrucciones; el equipo tomará la decisión final.",
        "options": {
          "option:rtg-2026:m08:aula-05:i5:a": {
            "label": "Sentarlo lo más erguido posible y ensayar antes las instrucciones",
            "explanation": "Sentarlo erguido es la adaptación de referencia si no puede ponerse de pie, y ensayar las instrucciones permite verificar la comprensión. Comparte la propuesta con el equipo."
          },
          "option:rtg-2026:m08:aula-05:i5:b": {
            "label": "Pedir a dos colegas que lo sostengan de pie y darle las instrucciones muy fuerte",
            "explanation": "Sostenerlo de pie implica riesgo de caída y hablar más fuerte no garantiza comprensión. Recuerda la adaptación sentado."
          },
          "option:rtg-2026:m08:aula-05:i5:c": {
            "label": "Sentarlo y omitir las instrucciones de respiración para no confundirlo",
            "explanation": "La imagen requiere apnea tras inspiración. Adapta la manera de explicar las instrucciones para que pueda seguirlas."
          },
          "option:rtg-2026:m08:aula-05:i5:d": {
            "label": "Colocarlo en decúbito prono y hacer gestos durante la exposición",
            "explanation": "La referencia indica posición sentada. Dar la indicación durante la exposición no deja tiempo para comprobar la comprensión."
          }
        }
      },
      "step:rtg-2026:m08:aula-05:fecho": {
        "kind": "presentation",
        "title": "Adaptar el plan y cuidar al paciente",
        "body": "Ahora puedes reconocer cuándo el estándar no sirve, explicar por qué un tórax AP magnifica la silueta cardíaca y adaptar las instrucciones de respiración. Si el paciente menciona un posible embarazo o tienes dudas, haz una pausa y avisa al equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "Adaptarse al paciente es parte del trabajo. Pregunta primero y mantén informado al equipo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m08:aula-06": {
      "step:rtg-2026:m08:aula-06:abertura": {
        "kind": "presentation",
        "title": "De la solicitud a la revisión de la imagen",
        "body": "Seguir un caso nuevo desde la solicitud hasta la revisión de la imagen, comprobando identidad, región y adecuación técnica.",
        "dialogue": {
          "setting": "Recepción y sala de rayos X del laboratorio",
          "lines": [
            {
              "text": "Hoy recorreremos un caso completo. Llegó una solicitud de tórax PA para el Sr. Jorge. ¿Por dónde empiezas?"
            },
            {
              "text": "Estaba por llamar \"¿Sr. Jorge?\" y hacerlo pasar. Entonces vi que hay dos Jorge en la lista."
            },
            {
              "text": "La primera verificación es la identidad del paciente. Después revisamos la solicitud. Recorramos todo el caso."
            }
          ]
        }
      },
      "step:rtg-2026:m08:aula-06:conceito": {
        "kind": "presentation",
        "title": "Cuatro verificaciones de principio a fin",
        "body": "Empieza por la persona: pídele su nombre completo y fecha de nacimiento y compáralos con la solicitud y la pulsera. Que el paciente diga sus propios datos; una pregunta de sí o no como \"¿Es usted el Sr. Jorge?\" no verifica la identidad. Luego comprueba que el examen, la región y el lado de la solicitud coincidan con la persona. Antes de exponer, confirma posición, marcador de lado e instrucciones de respiración. Por último, revisa cobertura, rotación e inspiración. Si algo no coincide en cualquier etapa, haz una pausa, describe la discrepancia y pide apoyo al equipo sin alterar el registro.",
        "keyPoints": [
          "Verifica paciente, solicitud, preparación e imagen.",
          "Pide al paciente que diga su nombre completo y fecha de nacimiento.",
          "Ante una discrepancia, haz una pausa, descríbela y pide apoyo."
        ]
      },
      "interaction:rtg-2026:m08:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la primera unidad: ¿cómo verificas la identidad de un paciente antes del examen?",
        "help": "Deja que el paciente aporte la información con sus propias palabras.",
        "feedback": {
          "correct": "El paciente dice ambos identificadores y tú los comparas con la solicitud y la pulsera.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la primera unidad: ¿cómo verificas la identidad de un paciente antes del examen?",
        "options": {
          "option:rtg-2026:m08:aula-06:i1:a": {
            "label": "Llamándolo por su primer nombre en la sala de espera",
            "explanation": "Más de una persona puede compartir el nombre y alguien podría responder por error. Pide al paciente dos identificadores."
          },
          "option:rtg-2026:m08:aula-06:i1:b": {
            "label": "Comprobando su número de cama o de habitación",
            "explanation": "La cama o la habitación indican una ubicación. ¿Qué datos debe proporcionar el propio paciente?"
          },
          "option:rtg-2026:m08:aula-06:i1:c": {
            "label": "Pidiéndole que diga su nombre completo y fecha de nacimiento",
            "explanation": "El paciente dice ambos identificadores y tú los comparas con la solicitud y la pulsera."
          },
          "option:rtg-2026:m08:aula-06:i1:d": {
            "label": "Preguntando \"¿Usted es el Sr. Jorge?\" y esperando respuesta",
            "explanation": "Una pregunta de sí o no puede inducir a asentir por error. Pídele que diga sus propios datos."
          }
        }
      },
      "interaction:rtg-2026:m08:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena las cuatro verificaciones en secuencia.",
        "help": "La primera verificación ocurre antes de que el paciente entre en la sala.",
        "feedback": {
          "correct": "Paciente, solicitud, preparación e imagen. Cada verificación ayuda a detectar fallos antes del paso siguiente.",
          "incorrect": "Verifica la identidad antes de revisar la solicitud en detalle. La revisión de la imagen va al final."
        },
        "prompt": "Ordena las cuatro verificaciones en secuencia.",
        "items": {
          "item:rtg-2026:m08:aula-06:i2:1": "Paciente: pedirle que diga sus identificadores",
          "item:rtg-2026:m08:aula-06:i2:4": "Imagen: cobertura, rotación e inspiración",
          "item:rtg-2026:m08:aula-06:i2:2": "Solicitud: examen, región y lado",
          "item:rtg-2026:m08:aula-06:i2:3": "Preparación: posición, marcador e instrucciones"
        }
      },
      "interaction:rtg-2026:m08:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada situación con la verificación que debe detectarla.",
        "help": "Uno de estos problemas solo puede verse después de tomar la imagen.",
        "feedback": {
          "correct": "Cada situación pertenece a una verificación distinta. Saber en qué paso detectaste el fallo facilita explicárselo al equipo.",
          "incorrect": "En cada caso, pregúntate si se refiere a la identidad, la solicitud, la preparación o la imagen terminada."
        },
        "prompt": "Asocia cada situación con la verificación que debe detectarla.",
        "pairs": {
          "pair:rtg-2026:m08:aula-06:i3:1": {
            "left": "Dos pacientes comparten el mismo nombre",
            "right": "Verificación de identidad del paciente"
          },
          "pair:rtg-2026:m08:aula-06:i3:2": {
            "left": "La solicitud dice tórax, pero el paciente dice rodilla",
            "right": "Verificación de la solicitud"
          },
          "pair:rtg-2026:m08:aula-06:i3:3": {
            "left": "Falta el marcador de lado durante la preparación",
            "right": "Verificación de la preparación"
          },
          "pair:rtg-2026:m08:aula-06:i3:4": {
            "left": "Un ángulo costofrénico quedó cortado",
            "right": "Revisión de la imagen"
          }
        }
      },
      "interaction:rtg-2026:m08:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cuál es el siguiente paso seguro?",
        "help": "Uno de los dos identificadores no coincide. ¿Quién puede resolverlo antes de iniciar el examen?",
        "feedback": {
          "correct": "Si uno de los identificadores no coincide, el examen no empieza. Informa lo encontrado al equipo para que aclare la identidad y el registro.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cuál es el siguiente paso seguro?",
        "context": "Llega una solicitud de abdomen AP para \"Marta Souza\", nacida en 1961 según la historia clínica simulada. La paciente dice el mismo nombre pero otra fecha de nacimiento. Tiene prisa. Un colega de recepción comenta: \"Seguro es un error de escritura. Cámbialo en el sistema y sigue\".",
        "options": {
          "option:rtg-2026:m08:aula-06:i4:a": {
            "label": "Cambiar la fecha en el sistema y seguir con el examen",
            "explanation": "Alterar el registro por tu cuenta oculta la discrepancia y deja la identidad sin confirmar."
          },
          "option:rtg-2026:m08:aula-06:i4:b": {
            "label": "Hacer una pausa, describir la discrepancia y pedir apoyo",
            "explanation": "Si uno de los identificadores no coincide, el examen no empieza. Informa lo encontrado al equipo para que aclare la identidad y el registro."
          },
          "option:rtg-2026:m08:aula-06:i4:c": {
            "label": "Seguir con el examen porque el nombre coincide",
            "explanation": "Un solo identificador no basta: dos personas pueden tener el mismo nombre y distinta fecha de nacimiento. ¿Qué exige la discrepancia?"
          },
          "option:rtg-2026:m08:aula-06:i4:d": {
            "label": "Pedirle que confirme la fecha que figura en la ficha",
            "explanation": "Leer la fecha convierte la verificación en una pregunta de sí o no. Haz una pausa y pide apoyo al equipo para aclarar la discrepancia."
          }
        }
      },
      "interaction:rtg-2026:m08:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cómo cierras la revisión de este caso?",
        "help": "Comprueba rotación, inspiración y cobertura. ¿Qué criterio no se cumple?",
        "feedback": {
          "correct": "Rotación e inspiración cumplen la referencia, pero falta un ángulo costofrénico. Informa la cobertura incompleta y el lado del paciente a tu supervisión, que decide cómo seguir.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo cierras la revisión de este caso?",
        "context": "En la simulación, se verificaron la identidad del Sr. Jorge y su solicitud de tórax PA. El equipo acordó la preparación y el marcador de lado. En la imagen del simulador, las clavículas están a igual distancia de la columna, hay diez costillas posteriores sobre el diafragma y se ven los vértices pulmonares, pero el ángulo costofrénico derecho del paciente está cortado.",
        "options": {
          "option:rtg-2026:m08:aula-06:i5:a": {
            "label": "Registrar la imagen como adecuada porque no hay rotación",
            "explanation": "Las clavículas cumplen el criterio de rotación, pero revisa también la cobertura de los ángulos costofrénicos."
          },
          "option:rtg-2026:m08:aula-06:i5:b": {
            "label": "Repetir la imagen por tu cuenta con un campo más amplio",
            "explanation": "Tu supervisión decide si se repite. Céntrate en informar el hallazgo técnico."
          },
          "option:rtg-2026:m08:aula-06:i5:c": {
            "label": "Informar inspiración insuficiente a tu supervisión",
            "explanation": "La referencia toma diez costillas posteriores sobre el diafragma como inspiración plena. Revisa qué otro criterio falla."
          },
          "option:rtg-2026:m08:aula-06:i5:d": {
            "label": "Informar cobertura incompleta a tu supervisión",
            "explanation": "Rotación e inspiración cumplen la referencia, pero falta un ángulo costofrénico. Informa la cobertura incompleta y el lado del paciente a tu supervisión, que decide cómo seguir."
          }
        }
      },
      "step:rtg-2026:m08:aula-06:fecho": {
        "kind": "presentation",
        "title": "El caso completo, de principio a fin",
        "body": "Ahora puedes abordar un caso nuevo en cuatro verificaciones: paciente, solicitud, preparación e imagen. Usa los criterios de tórax, abdomen y cráneo para describir lo que muestra la imagen. Si algo no coincide, haz una pausa, explica lo encontrado y pide apoyo.",
        "dialogue": {
          "lines": [
            {
              "text": "Cerraste la unidad verificando antes de actuar. Lleva ese hábito a la próxima unidad."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m08:aula-01:c1": {
      "prompt": "¿Qué hace el diafragma durante la inspiración profunda que se pide en una imagen de tórax PA?",
      "options": {
        "option:rtg-2026:m08:aula-01:c1:a": "Se relaja y asciende hacia el tórax",
        "option:rtg-2026:m08:aula-01:c1:b": "Permanece quieto mientras solo se mueven las costillas",
        "option:rtg-2026:m08:aula-01:c1:c": "Se contrae y desciende hacia el abdomen",
        "option:rtg-2026:m08:aula-01:c1:d": "Se contrae y asciende hacia los vértices pulmonares"
      },
      "feedback": {
        "correct": "Durante la inspiración, el diafragma se contrae y desciende. El tórax gana volumen y los pulmones se expanden.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m08:aula-01:c2": {
      "prompt": "¿Qué referencias marcan los límites superior e inferior de los campos pulmonares en un tórax PA?",
      "options": {
        "option:rtg-2026:m08:aula-01:c2:a": "De los vértices pulmonares a los ángulos costofrénicos",
        "option:rtg-2026:m08:aula-01:c2:b": "Desde las clavículas hasta el mediastino",
        "option:rtg-2026:m08:aula-01:c2:c": "Desde el mentón hasta las crestas ilíacas",
        "option:rtg-2026:m08:aula-01:c2:d": "Desde las escápulas hasta el centro del corazón"
      },
      "feedback": {
        "correct": "La referencia exige los campos pulmonares completos, desde los vértices pulmonares arriba hasta los ángulos costofrénicos abajo y a los lados.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m08:aula-02:c1": {
      "prompt": "¿Cómo quedan los extremos mediales de las clavículas respecto a las apófisis espinosas en un tórax PA sin rotación?",
      "options": {
        "option:rtg-2026:m08:aula-02:c1:a": "Superpuestos a ellas en la línea media",
        "option:rtg-2026:m08:aula-02:c1:b": "A igual distancia a ambos lados",
        "option:rtg-2026:m08:aula-02:c1:c": "Uno mucho más cerca de ellas que el otro",
        "option:rtg-2026:m08:aula-02:c1:d": "Por encima de ellas, fuera de los campos pulmonares"
      },
      "feedback": {
        "correct": "Sin rotación, ambos extremos mediales de las clavículas quedan a la misma distancia de las apófisis espinosas.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m08:aula-02:c2": {
      "prompt": "Una descripción de tórax PA dice: \"Clavículas simétricas. Diez costillas posteriores sobre el diafragma. El ángulo costofrénico izquierdo del paciente está cortado\". ¿Qué criterio falla?",
      "options": {
        "option:rtg-2026:m08:aula-02:c2:a": "Rotación",
        "option:rtg-2026:m08:aula-02:c2:b": "Inspiración",
        "option:rtg-2026:m08:aula-02:c2:c": "Posición de las escápulas",
        "option:rtg-2026:m08:aula-02:c2:d": "Cobertura"
      },
      "feedback": {
        "correct": "Un ángulo costofrénico cortado significa cobertura incompleta. Además, la descripción precisa el lado del paciente.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m08:aula-03:c1": {
      "prompt": "¿En qué cuadrante abdominal se ubica el hígado según la referencia?",
      "options": {
        "option:rtg-2026:m08:aula-03:c1:a": "Cuadrante superior derecho",
        "option:rtg-2026:m08:aula-03:c1:b": "Cuadrante superior izquierdo",
        "option:rtg-2026:m08:aula-03:c1:c": "Cuadrante inferior derecho",
        "option:rtg-2026:m08:aula-03:c1:d": "Cuadrante inferior izquierdo"
      },
      "feedback": {
        "correct": "El hígado se encuentra debajo del diafragma, en el cuadrante superior derecho del paciente.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m08:aula-03:c2": {
      "prompt": "¿Dónde se ubica el punto de centraje en la proyección AP de abdomen de referencia?",
      "options": {
        "option:rtg-2026:m08:aula-03:c2:a": "En la línea media, a la altura del diafragma",
        "option:rtg-2026:m08:aula-03:c2:b": "A la derecha del paciente, a la altura del hígado",
        "option:rtg-2026:m08:aula-03:c2:c": "En la línea media, a la altura de las crestas ilíacas",
        "option:rtg-2026:m08:aula-03:c2:d": "En la línea media, a la altura del pubis"
      },
      "feedback": {
        "correct": "La referencia centra la proyección AP de abdomen en la línea media, al nivel de las crestas ilíacas.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m08:aula-04:c1": {
      "prompt": "¿Qué partes de la cabeza tocan el receptor en la proyección PA de cráneo de referencia?",
      "options": {
        "option:rtg-2026:m08:aula-04:c1:a": "La nuca y la parte superior de la cabeza",
        "option:rtg-2026:m08:aula-04:c1:b": "Una oreja y la sien del mismo lado",
        "option:rtg-2026:m08:aula-04:c1:c": "El mentón y la punta de la nariz",
        "option:rtg-2026:m08:aula-04:c1:d": "La frente y la nariz"
      },
      "feedback": {
        "correct": "La frente y la nariz apoyan contra el receptor en la proyección PA de referencia.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m08:aula-04:c2": {
      "prompt": "En la proyección lateral de cráneo de referencia, el centraje queda unos 4 cm arriba de ¿qué referencia?",
      "options": {
        "option:rtg-2026:m08:aula-04:c2:a": "El nasión",
        "option:rtg-2026:m08:aula-04:c2:b": "El conducto auditivo externo",
        "option:rtg-2026:m08:aula-04:c2:c": "El ángulo de la mandíbula",
        "option:rtg-2026:m08:aula-04:c2:d": "El canto externo del ojo"
      },
      "feedback": {
        "correct": "La referencia centra unos 4 cm por encima del conducto auditivo externo en una lateral.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m08:aula-05:c1": {
      "prompt": "¿Por qué la silueta cardíaca se ve más grande en un tórax AP que en un PA?",
      "options": {
        "option:rtg-2026:m08:aula-05:c1:a": "Porque el paciente inspira menos estando sentado",
        "option:rtg-2026:m08:aula-05:c1:b": "Porque el examen portátil usa un haz de mayor energía",
        "option:rtg-2026:m08:aula-05:c1:c": "Porque el corazón queda más lejos del receptor",
        "option:rtg-2026:m08:aula-05:c1:d": "Porque las escápulas se superponen al mediastino"
      },
      "feedback": {
        "correct": "En AP, el corazón queda más alejado del receptor, por lo que la silueta mediastínica se ve magnificada.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m08:aula-05:c2": {
      "prompt": "En la simulación, la Sra. Marta no entendió \"inspire y contenga el aire\" la primera vez. ¿Qué haces antes de exponer?",
      "options": {
        "option:rtg-2026:m08:aula-05:c2:a": "Reformular las instrucciones y comprobar si entendió",
        "option:rtg-2026:m08:aula-05:c2:b": "Repetir exactamente las mismas palabras más fuerte",
        "option:rtg-2026:m08:aula-05:c2:c": "Omitir las instrucciones y seguir con el examen",
        "option:rtg-2026:m08:aula-05:c2:d": "Pedir al acompañante que sujete el tórax de la paciente"
      },
      "feedback": {
        "correct": "Usa lenguaje sencillo y comprueba la comprensión antes de dar la indicación, para que logre contener el aire en inspiración plena.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m08:aula-06:c1": {
      "prompt": "Al verificar la solicitud de examen, ¿qué debe coincidir con la persona que tienes delante?",
      "options": {
        "option:rtg-2026:m08:aula-06:c1:a": "Cobertura, rotación e inspiración",
        "option:rtg-2026:m08:aula-06:c1:b": "Examen, región anatómica y lado",
        "option:rtg-2026:m08:aula-06:c1:c": "Nombre de la madre y dirección",
        "option:rtg-2026:m08:aula-06:c1:d": "Peso, estatura y edad"
      },
      "feedback": {
        "correct": "Verifica que el examen solicitado, la región anatómica y el lado coincidan con la persona presente.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m08:aula-06:c2": {
      "prompt": "Al revisar una imagen AP de abdomen en el simulador, notas que falta el diafragma. ¿Cuál es tu siguiente paso como estudiante?",
      "options": {
        "option:rtg-2026:m08:aula-06:c2:a": "Borrar la imagen y repetirla sin avisar a nadie",
        "option:rtg-2026:m08:aula-06:c2:b": "Aceptar la imagen porque incluye todo el pubis",
        "option:rtg-2026:m08:aula-06:c2:c": "Anotar en la solicitud que el examen salió normal",
        "option:rtg-2026:m08:aula-06:c2:d": "Informar a tu supervisión qué límite quedó fuera"
      },
      "feedback": {
        "correct": "Informa que el diafragma quedó cortado. Tu supervisión decide cómo proceder.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m08:aula-01": {
      "hook": "Completa la frase: en el tórax PA, rotar los hombros hacia adelante despeja de los campos pulmonares las...",
      "guided": {
        "prompt": "¿Qué estructuras salen de los campos pulmonares al rotar los hombros hacia adelante en el tórax PA?",
        "options": {
          "option:rtg-2026:m08:aula-01:rg:a": "Las clavículas",
          "option:rtg-2026:m08:aula-01:rg:b": "Las costillas",
          "option:rtg-2026:m08:aula-01:rg:c": "Las vértebras",
          "option:rtg-2026:m08:aula-01:rg:d": "Las escápulas"
        },
        "feedback": {
          "correct": "Rotar los hombros hacia adelante desplaza las escápulas fuera de los campos pulmonares.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "La Sra. Marta pregunta por qué debe contener la respiración en el examen simulado de tórax. ¿Qué explicación corresponde a lo aprendido?",
        "options": {
          "option:rtg-2026:m08:aula-01:rt:a": "Contener el aire reduce la radiación que necesita el examen",
          "option:rtg-2026:m08:aula-01:rt:b": "Contener el aire mantiene los pulmones expandidos e inmóviles",
          "option:rtg-2026:m08:aula-01:rt:c": "Contener el aire aleja el corazón del receptor de imagen",
          "option:rtg-2026:m08:aula-01:rt:d": "Contener el aire aparta las escápulas del campo pulmonar"
        },
        "feedback": {
          "correct": "Después de inspirar hondo, contener el aire mantiene los pulmones expandidos y reduce la borrosidad por movimiento.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m08:aula-02": {
      "hook": "Completa la frase: para verificar la rotación en un tórax PA, comparas la distancia de cada clavícula hasta...",
      "guided": {
        "prompt": "¿Qué referencia usas para comparar las distancias de las clavículas al comprobar la rotación en tórax PA?",
        "options": {
          "option:rtg-2026:m08:aula-02:rg:a": "Las apófisis espinosas en la línea media de la columna",
          "option:rtg-2026:m08:aula-02:rg:b": "Los ángulos costofrénicos en la base de los pulmones",
          "option:rtg-2026:m08:aula-02:rg:c": "Las escápulas en los lados del tórax",
          "option:rtg-2026:m08:aula-02:rg:d": "El diafragma por debajo de los pulmones"
        },
        "feedback": {
          "correct": "La referencia compara la distancia desde cada clavícula hasta las apófisis espinosas a lo largo de la columna.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Duda describe una imagen de tórax PA de un maniquí en la que ambos brazos se superponen a las paredes laterales del tórax. ¿Qué criterio de referencia falla?",
        "options": {
          "option:rtg-2026:m08:aula-02:rt:a": "Rotación, comprobada con las clavículas",
          "option:rtg-2026:m08:aula-02:rt:b": "Inspiración, comprobada con las costillas",
          "option:rtg-2026:m08:aula-02:rt:c": "Cobertura, con campos libres de superposición",
          "option:rtg-2026:m08:aula-02:rt:d": "Apnea durante la exposición"
        },
        "feedback": {
          "correct": "La referencia exige campos pulmonares libres de superposición de los brazos en las paredes laterales del tórax.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m08:aula-03": {
      "hook": "Completa la frase: las líneas que forman los cuatro cuadrantes del abdomen se cruzan en el...",
      "guided": {
        "prompt": "¿En qué punto se cruzan las dos líneas que dividen el abdomen en cuatro cuadrantes?",
        "options": {
          "option:rtg-2026:m08:aula-03:rg:a": "En el diafragma",
          "option:rtg-2026:m08:aula-03:rg:b": "En el ombligo",
          "option:rtg-2026:m08:aula-03:rg:c": "En el pubis",
          "option:rtg-2026:m08:aula-03:rg:d": "En el esternón"
        },
        "feedback": {
          "correct": "Una línea horizontal y una vertical se cruzan en el ombligo para formar los cuatro cuadrantes.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En la simulación, el Sr. Jorge señala por encima del ombligo, del lado de su mano izquierda. ¿Qué cuadrante te está indicando?",
        "options": {
          "option:rtg-2026:m08:aula-03:rt:a": "Cuadrante superior derecho",
          "option:rtg-2026:m08:aula-03:rt:b": "Cuadrante inferior izquierdo",
          "option:rtg-2026:m08:aula-03:rt:c": "Cuadrante inferior derecho",
          "option:rtg-2026:m08:aula-03:rt:d": "Cuadrante superior izquierdo"
        },
        "feedback": {
          "correct": "Por encima del ombligo y en el lado izquierdo del paciente corresponde al cuadrante superior izquierdo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m08:aula-04": {
      "hook": "Completa la frase: en una proyección lateral de cráneo, el plano sagital medio queda... al receptor.",
      "guided": {
        "prompt": "¿Cómo se alinea el plano sagital medio con el receptor en una proyección lateral de cráneo?",
        "options": {
          "option:rtg-2026:m08:aula-04:rg:a": "Perpendicular al receptor",
          "option:rtg-2026:m08:aula-04:rg:b": "Con un ángulo de 45°",
          "option:rtg-2026:m08:aula-04:rg:c": "Paralelo al receptor",
          "option:rtg-2026:m08:aula-04:rg:d": "Apoyado contra el receptor"
        },
        "feedback": {
          "correct": "El plano sagital medio queda paralelo al receptor en la proyección lateral.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En la simulación, el Sr. Jorge pregunta en qué hueso está la abertura del oído que usaste como referencia. ¿Qué le respondes?",
        "options": {
          "option:rtg-2026:m08:aula-04:rt:a": "En el hueso temporal",
          "option:rtg-2026:m08:aula-04:rt:b": "En el hueso frontal",
          "option:rtg-2026:m08:aula-04:rt:c": "En el hueso occipital",
          "option:rtg-2026:m08:aula-04:rt:d": "En la mandíbula"
        },
        "feedback": {
          "correct": "El conducto auditivo externo, la abertura del oído, está en el hueso temporal, en el costado del cráneo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m08:aula-05": {
      "hook": "Completa la frase: si el paciente no puede ponerse de pie, la referencia de tórax AP indica sentarlo lo más... posible.",
      "guided": {
        "prompt": "¿Cómo se posiciona al paciente simulado para un tórax AP cuando no puede ponerse de pie?",
        "options": {
          "option:rtg-2026:m08:aula-05:rg:a": "Acostado de lado con los brazos levantados",
          "option:rtg-2026:m08:aula-05:rg:b": "Sentado lo más erguido posible",
          "option:rtg-2026:m08:aula-05:rg:c": "De pie con el pecho contra el receptor",
          "option:rtg-2026:m08:aula-05:rg:d": "Acostado en decúbito prono sobre el receptor"
        },
        "feedback": {
          "correct": "En la referencia, el paciente se sienta lo más erguido posible con la espalda contra el receptor.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En un abdomen AP simulado de un paciente grande, una sola imagen no abarca del diafragma al pubis. ¿Qué adaptación describe la referencia?",
        "options": {
          "option:rtg-2026:m08:aula-05:rt:a": "Aumentar la distancia hasta que quepa todo el campo",
          "option:rtg-2026:m08:aula-05:rt:b": "Aceptar la imagen aunque falte la parte inferior",
          "option:rtg-2026:m08:aula-05:rt:c": "Tomar dos imágenes para cubrir todo el abdomen",
          "option:rtg-2026:m08:aula-05:rt:d": "Cambiar el examen de abdomen por un tórax AP"
        },
        "feedback": {
          "correct": "La referencia indica dos imágenes para cubrir todo el abdomen en pacientes grandes. Confirma el plan con el equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m08:aula-06": {
      "hook": "Completa la frase: si algo no coincide, haces una pausa, describes la discrepancia y...",
      "guided": {
        "prompt": "Cuando detectas una discrepancia entre la solicitud y lo que observas, ¿qué sigue después de pausar y describirla?",
        "options": {
          "option:rtg-2026:m08:aula-06:rg:a": "Pedir apoyo al equipo",
          "option:rtg-2026:m08:aula-06:rg:b": "Corregir el registro",
          "option:rtg-2026:m08:aula-06:rg:c": "Seguir adelante con el examen",
          "option:rtg-2026:m08:aula-06:rg:d": "Despedir al paciente"
        },
        "feedback": {
          "correct": "Haz una pausa, describe la discrepancia y pide apoyo al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En el laboratorio, la solicitud simulada pide un cráneo lateral. Un compañero posiciona el maniquí con frente y nariz contra el receptor. ¿Cuándo debes detectarlo y qué haces?",
        "options": {
          "option:rtg-2026:m08:aula-06:rt:a": "En la revisión de la imagen, tras exponer, y luego repetirla",
          "option:rtg-2026:m08:aula-06:rt:b": "En la verificación de identidad, pidiendo otro dato",
          "option:rtg-2026:m08:aula-06:rt:c": "En la verificación de preparación, pausando antes de exponer",
          "option:rtg-2026:m08:aula-06:rt:d": "En la verificación de solicitud, cambiándola a PA"
        },
        "feedback": {
          "correct": "Frente y nariz contra el receptor corresponden a PA. Detecta la discrepancia en la preparación e infórmala antes de exponer.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
