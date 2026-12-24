// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M06_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m06",
  "unitId": "unit:rtg-2026:m06",
  "contentVersion": "rtg-2026-m06-v1",
  "locale": "es",
  "materialSha256": "45e1cffe1876ab2e88fb45f2ba65c459d24cba5b82ad1c873d5f3e1580eceb46",
  "presentation": {
    "title": "Geometría, técnica y calidad de imagen",
    "description": "De la geometría de fuente, objeto y detector a la evaluación de la imagen: cómo la distancia, la alineación, la exposición, el campo y el movimiento cambian la calidad y cuándo llamar al equipo.",
    "unitTitle": "Geometría, técnica y calidad de imagen",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Geometría, técnica y calidad de imagen."
    }
  },
  "activities": {
    "activity:rtg-2026:m06:aula-01": {
      "step:rtg-2026:m06:aula-01:abertura": {
        "kind": "presentation",
        "title": "Fuente, objeto y detector",
        "body": "Predice cómo las distancias entre fuente, objeto y detector cambian el tamaño proyectado y la intensidad del haz.",
        "dialogue": {
          "setting": "Laboratorio didáctico, estación de geometría de proyección",
          "lines": [
            {
              "text": "Subí el bloque de prueba lejos del detector y su sombra se agrandó. El bloque no creció, ¿verdad?"
            },
            {
              "text": "Es el mismo bloque. En la sala de imagen siempre vigilamos dónde están el tubo, el objeto y el detector."
            },
            {
              "text": "Tres posiciones, dos distancias. ¿Cuál cambiaste, Duda?"
            }
          ]
        }
      },
      "step:rtg-2026:m06:aula-01:conceito": {
        "kind": "presentation",
        "title": "Cómo se abre el haz",
        "body": "El haz de rayos X se abre desde una pequeña área del tubo llamada punto focal. Esa divergencia produce magnificación del objeto. Aumentar la distancia objeto-receptor de imagen (DORI) aumenta la magnificación. Aumentar la distancia foco-receptor de imagen (DFRI) la reduce si el objeto no se mueve. Un punto focal menor favorece los detalles finos. Para una fuente puntual, la intensidad del haz sigue la ley del inverso del cuadrado: disminuye con el cuadrado de la distancia. Usa este modelo simplificado para comparar montajes y sigue el protocolo del examen para técnica y dosis.",
        "keyPoints": [
          "Aleja el objeto del detector y su imagen se agranda.",
          "Aleja la fuente del detector y la magnificación disminuye.",
          "Para una fuente puntual, la intensidad sigue la ley del inverso del cuadrado."
        ]
      },
      "interaction:rtg-2026:m06:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la unidad anterior seguiste la imagen del detector al archivo. ¿En qué etapa se define la geometría de fuente, objeto y detector?",
        "help": "¿En qué etapa siguen interviniendo el tubo y el detector dentro de la sala de imagen?",
        "feedback": {
          "correct": "Las posiciones se fijan antes de la exposición. Las etapas siguientes trabajan sobre una proyección ya formada.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la unidad anterior seguiste la imagen del detector al archivo. ¿En qué etapa se define la geometría de fuente, objeto y detector?",
        "options": {
          "option:rtg-2026:m06:aula-01:i1:a": {
            "label": "En la adquisición, antes del procesamiento",
            "explanation": "Las posiciones se fijan antes de la exposición. Las etapas siguientes trabajan sobre una proyección ya formada."
          },
          "option:rtg-2026:m06:aula-01:i1:b": {
            "label": "En el procesamiento, al ajustar el contraste",
            "explanation": "El procesamiento ajusta tonos de imagen; la fuente, el objeto y el detector no cambian de sitio."
          },
          "option:rtg-2026:m06:aula-01:i1:c": {
            "label": "En la visualización, al elegir una ventana",
            "explanation": "La ventana cambia lo que se muestra en pantalla cuando la proyección ya existe."
          },
          "option:rtg-2026:m06:aula-01:i1:d": {
            "label": "En el archivo, al enviarla al sistema PACS",
            "explanation": "El archivo almacena y distribuye la imagen. Recuerda dónde se forma la proyección."
          }
        }
      },
      "interaction:rtg-2026:m06:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En el modelo, la fuente y el detector quedan fijos. Alejas el objeto del detector hacia la fuente. ¿Qué ocurre con la proyección?",
        "help": "Sigue los dos rayos que pasan por los bordes del objeto hasta llegar al detector.",
        "feedback": {
          "correct": "El haz se abre más después del objeto antes de llegar al detector, lo que agranda la proyección en este modelo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En el modelo, la fuente y el detector quedan fijos. Alejas el objeto del detector hacia la fuente. ¿Qué ocurre con la proyección?",
        "options": {
          "option:rtg-2026:m06:aula-01:i2:a": {
            "label": "La proyección se vuelve más pequeña",
            "explanation": "Acercar el objeto al detector la haría más pequeña. Comprueba hacia dónde se movió el objeto."
          },
          "option:rtg-2026:m06:aula-01:i2:b": {
            "label": "La proyección se vuelve más grande",
            "explanation": "El haz se abre más después del objeto antes de llegar al detector, lo que agranda la proyección en este modelo."
          },
          "option:rtg-2026:m06:aula-01:i2:c": {
            "label": "La proyección mantiene el mismo tamaño",
            "explanation": "Eso ocurriría con un haz paralelo. Aquí el haz diverge desde el punto focal."
          },
          "option:rtg-2026:m06:aula-01:i2:d": {
            "label": "La proyección solo se ve más oscura",
            "explanation": "Este modelo evalúa el tamaño proyectado. Fíjate en cómo diverge el haz después del objeto."
          }
        }
      },
      "interaction:rtg-2026:m06:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada cambio con su efecto en este modelo simplificado de fuente puntual.",
        "help": "¿Cada cambio modifica el tamaño, la nitidez del borde o la radiación que llega?",
        "feedback": {
          "correct": "Las distancias cambian el tamaño, el punto focal influye en la nitidez y la intensidad sigue la ley del inverso del cuadrado.",
          "incorrect": "Revisa qué efectos cambian tamaño, nitidez o intensidad. Ambas distancias influyen en la magnificación."
        },
        "prompt": "Relaciona cada cambio con su efecto en este modelo simplificado de fuente puntual.",
        "pairs": {
          "pair:rtg-2026:m06:aula-01:i3:1": {
            "left": "Alejar el objeto del detector",
            "right": "Mayor magnificación"
          },
          "pair:rtg-2026:m06:aula-01:i3:2": {
            "left": "Alejar la fuente del detector",
            "right": "Menor magnificación"
          },
          "pair:rtg-2026:m06:aula-01:i3:3": {
            "left": "Usar un punto focal más pequeño",
            "right": "Bordes más nítidos"
          },
          "pair:rtg-2026:m06:aula-01:i3:4": {
            "left": "Duplicar la distancia desde la fuente",
            "right": "La intensidad cae a un cuarto"
          }
        }
      },
      "interaction:rtg-2026:m06:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: En este modelo, ¿qué ocurre con la radiación que llega al detector?",
        "help": "Del tubo sale la misma radiación. ¿Qué pasa con el área cubierta al alejar el detector?",
        "feedback": {
          "correct": "El haz se reparte en un área mayor y llega menos radiación a cada punto. En la práctica, sigue el protocolo del servicio para ajustar la técnica.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En este modelo, ¿qué ocurre con la radiación que llega al detector?",
        "context": "En la estación del laboratorio, Caio aleja la fuente del detector para reducir la magnificación del bloque de prueba. El bloque y el detector quedan fijos y los factores de exposición no cambian.",
        "options": {
          "option:rtg-2026:m06:aula-01:i4:a": {
            "label": "Aumenta porque el haz llega menos abierto",
            "explanation": "Un haz menos divergente no implica más radiación. Repasa la relación entre intensidad y distancia."
          },
          "option:rtg-2026:m06:aula-01:i4:b": {
            "label": "Se mantiene igual porque no cambiaron los factores",
            "explanation": "Los factores fijan lo que sale del tubo, pero lo que llega al detector también depende de la distancia."
          },
          "option:rtg-2026:m06:aula-01:i4:c": {
            "label": "Disminuye porque la fuente quedó más lejos",
            "explanation": "El haz se reparte en un área mayor y llega menos radiación a cada punto. En la práctica, sigue el protocolo del servicio para ajustar la técnica."
          },
          "option:rtg-2026:m06:aula-01:i4:d": {
            "label": "Se duplica porque disminuyó la magnificación",
            "explanation": "Magnificación e intensidad cambian de forma distinta. Repasa la ley del inverso del cuadrado."
          }
        }
      },
      "interaction:rtg-2026:m06:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Dos objetos idénticos están en el mismo haz: uno apoyado sobre el detector y otro unos centímetros por encima. ¿Cómo aparecen proyectados?",
        "help": "Piensa en la distancia entre cada objeto y el detector.",
        "feedback": {
          "correct": "El objeto más alejado del detector se proyecta mayor. Por eso la profundidad dificulta juzgar tamaños en una radiografía.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Dos objetos idénticos están en el mismo haz: uno apoyado sobre el detector y otro unos centímetros por encima. ¿Cómo aparecen proyectados?",
        "options": {
          "option:rtg-2026:m06:aula-01:i5:a": {
            "label": "Iguales porque tienen el mismo tamaño real",
            "explanation": "Tienen el mismo tamaño, pero su posición dentro del haz cambia la proyección."
          },
          "option:rtg-2026:m06:aula-01:i5:b": {
            "label": "El objeto superior se ve más pequeño",
            "explanation": "Eso pasaría con un haz convergente. Este haz se abre desde el punto focal."
          },
          "option:rtg-2026:m06:aula-01:i5:c": {
            "label": "Solo aparece el objeto inferior",
            "explanation": "El haz atraviesa ambos objetos y proyecta los dos. Busca una diferencia de tamaño."
          },
          "option:rtg-2026:m06:aula-01:i5:d": {
            "label": "El objeto superior se ve más grande",
            "explanation": "El objeto más alejado del detector se proyecta mayor. Por eso la profundidad dificulta juzgar tamaños en una radiografía."
          }
        }
      },
      "step:rtg-2026:m06:aula-01:fecho": {
        "kind": "presentation",
        "title": "Revisa la geometría antes de exponer",
        "body": "Ya predices cómo mover la fuente, el objeto o el detector cambia el tamaño proyectado y la intensidad del haz, y por qué un punto focal menor mejora la nitidez de los bordes. Usa estas relaciones para comparar montajes y sigue el protocolo del servicio para elegir la técnica.",
        "dialogue": {
          "lines": [
            {
              "text": "Empieza revisando el montaje antes de mirar la imagen. Ya te cuenta la mitad de la historia."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m06:aula-02": {
      "step:rtg-2026:m06:aula-02:abertura": {
        "kind": "presentation",
        "title": "Proyección y distorsión",
        "body": "Compara la alineación de haz, objeto y detector para predecir si una proyección se alarga o se acorta.",
        "dialogue": {
          "setting": "Sala de simulación, mesa de examen",
          "lines": [
            {
              "text": "El mismo hueso de práctica se ve largo en una proyección y corto en la otra. ¿Alguien lo cambió?"
            },
            {
              "text": "Es el mismo hueso. Cambiamos su inclinación y el ángulo del tubo respecto al detector."
            },
            {
              "text": "Describe el montaje antes de mirar el resultado. ¿Qué partes estaban paralelas y cuáles perpendiculares?"
            }
          ]
        }
      },
      "step:rtg-2026:m06:aula-02:conceito": {
        "kind": "presentation",
        "title": "Paralelo y perpendicular",
        "body": "La distorsión altera el tamaño o la forma real de un objeto. La magnificación es la distorsión de tamaño de la lección anterior; la distorsión de forma nace de una desalineación. En el montaje de referencia, el objeto es paralelo al detector y el rayo central es perpendicular a ambos. Si inclinas el objeto manteniendo el haz perpendicular al detector, la proyección sufre acortamiento. Si angulas el tubo perpendicular al objeto inclinado con el detector fijo, tiende a sufrir elongación. La distorsión también crece en los bordes del haz, donde los rayos llegan más oblicuos. Usa estos modelos para comparar y sigue el protocolo.",
        "keyPoints": [
          "Montaje de referencia: objeto paralelo al detector y rayo central perpendicular a ambos.",
          "Objeto inclinado y haz perpendicular al detector: acortamiento.",
          "La distorsión de forma aumenta lejos del centro del haz."
        ]
      },
      "interaction:rtg-2026:m06:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior, ¿qué pasó con la proyección al alejar el objeto del detector?",
        "help": "Recuerda cómo el bloque de prueba de Duda proyectó una sombra mayor.",
        "feedback": {
          "correct": "Aumentar la distancia objeto-detector aumenta la magnificación, que es distorsión de tamaño.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior, ¿qué pasó con la proyección al alejar el objeto del detector?",
        "options": {
          "option:rtg-2026:m06:aula-02:i1:a": {
            "label": "Se volvió más pequeña que el objeto real",
            "explanation": "Eso exigiría un haz convergente. Este haz se abre desde el punto focal."
          },
          "option:rtg-2026:m06:aula-02:i1:b": {
            "label": "Se volvió más grande que el objeto real",
            "explanation": "Aumentar la distancia objeto-detector aumenta la magnificación, que es distorsión de tamaño."
          },
          "option:rtg-2026:m06:aula-02:i1:c": {
            "label": "Mantuvo el tamaño del objeto real",
            "explanation": "El tamaño proyectado se acerca al real cuando el objeto se apoya contra el detector."
          },
          "option:rtg-2026:m06:aula-02:i1:d": {
            "label": "Cambió al lado opuesto del centro",
            "explanation": "Esa distancia no invierte el lado. Piensa en su efecto sobre el tamaño."
          }
        }
      },
      "interaction:rtg-2026:m06:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Una varilla está inclinada respecto al detector. El rayo central sigue perpendicular al detector. ¿Qué ocurre con la longitud proyectada?",
        "help": "Imagina mirar desde arriba una regla con un extremo levantado.",
        "feedback": {
          "correct": "Con el rayo perpendicular al detector, la varilla inclinada proyecta una longitud menor en este modelo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Una varilla está inclinada respecto al detector. El rayo central sigue perpendicular al detector. ¿Qué ocurre con la longitud proyectada?",
        "options": {
          "option:rtg-2026:m06:aula-02:i2:a": {
            "label": "Es mayor que la varilla por elongación",
            "explanation": "La elongación ocurre al angular el tubo para seguir el objeto. Aquí el haz sigue perpendicular al detector."
          },
          "option:rtg-2026:m06:aula-02:i2:b": {
            "label": "Tiene la misma longitud sin distorsión",
            "explanation": "Conservar la longitud exigiría que la varilla estuviera paralela al detector."
          },
          "option:rtg-2026:m06:aula-02:i2:c": {
            "label": "Es menor que la varilla por acortamiento",
            "explanation": "Con el rayo perpendicular al detector, la varilla inclinada proyecta una longitud menor en este modelo."
          },
          "option:rtg-2026:m06:aula-02:i2:d": {
            "label": "Aparece duplicada en la imagen",
            "explanation": "Una sola exposición proyecta la varilla una vez; lo que cambia es su longitud."
          }
        }
      },
      "interaction:rtg-2026:m06:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada montaje con la proyección esperada.",
        "help": "Piensa en la sombra de una regla: ¿qué cambia al inclinar la regla y al inclinar la linterna?",
        "feedback": {
          "correct": "Asociaste cada montaje con su efecto. En el montaje de referencia, objeto y detector son paralelos.",
          "incorrect": "Revisa los ángulos: un haz sin angular acorta un objeto inclinado; angular el tubo hacia el objeto tiende a alargarlo."
        },
        "prompt": "Relaciona cada montaje con la proyección esperada.",
        "pairs": {
          "pair:rtg-2026:m06:aula-02:i3:1": {
            "left": "Objeto paralelo, rayo central perpendicular",
            "right": "Forma más fiel al objeto"
          },
          "pair:rtg-2026:m06:aula-02:i3:2": {
            "left": "Objeto inclinado, haz perpendicular al detector",
            "right": "Acortamiento"
          },
          "pair:rtg-2026:m06:aula-02:i3:3": {
            "left": "Rayo perpendicular al objeto inclinado",
            "right": "Elongación"
          },
          "pair:rtg-2026:m06:aula-02:i3:4": {
            "left": "Objeto cerca del borde del haz",
            "right": "Mayor distorsión de forma que en el centro"
          }
        }
      },
      "interaction:rtg-2026:m06:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces antes de cualquier exposición?",
        "help": "¿Coincide el montaje con la guía? ¿Quién decide cómo proceder cuando hay una diferencia?",
        "feedback": {
          "correct": "El montaje difiere de la guía. Describe qué impide la alineación y pide apoyo antes de continuar la simulación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces antes de cualquier exposición?",
        "context": "En la simulación, la guía de posicionamiento pide el antebrazo del maniquí de posicionamiento paralelo al detector. El codo está fijo en flexión y el antebrazo queda inclinado. Duda sugiere angular el tubo hasta dejar el haz perpendicular al antebrazo y realizar la exposición.",
        "options": {
          "option:rtg-2026:m06:aula-02:i4:a": {
            "label": "Exponer con el tubo sin angular y avisar después",
            "explanation": "Exponer primero omite la verificación de posicionamiento. Un haz sin angular tiende a acortar el antebrazo inclinado."
          },
          "option:rtg-2026:m06:aula-02:i4:b": {
            "label": "Seguir la sugerencia y estimar el ángulo del tubo",
            "explanation": "Angular el tubo por tu cuenta cambia la geometría indicada y tiende a elongar la proyección."
          },
          "option:rtg-2026:m06:aula-02:i4:c": {
            "label": "Forzar el codo hasta que el antebrazo quede plano",
            "explanation": "Forzar una articulación es inseguro. Haz una pausa y pide apoyo ante cualquier limitación de posicionamiento."
          },
          "option:rtg-2026:m06:aula-02:i4:d": {
            "label": "Pausar, describir la limitación y llamar a Lia",
            "explanation": "El montaje difiere de la guía. Describe qué impide la alineación y pide apoyo antes de continuar la simulación."
          }
        }
      },
      "interaction:rtg-2026:m06:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Se proyectan dos esferas idénticas: una en el centro del haz y otra cerca del borde del campo. ¿Qué pasa con la esfera del borde?",
        "help": "Compara la dirección de un rayo en el centro con uno cercano al borde.",
        "feedback": {
          "correct": "Los rayos cerca del borde llegan más oblicuos y distorsionan la forma más que los rayos del centro.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Se proyectan dos esferas idénticas: una en el centro del haz y otra cerca del borde del campo. ¿Qué pasa con la esfera del borde?",
        "options": {
          "option:rtg-2026:m06:aula-02:i5:a": {
            "label": "Su forma proyectada tiende a distorsionarse",
            "explanation": "Los rayos cerca del borde llegan más oblicuos y distorsionan la forma más que los rayos del centro."
          },
          "option:rtg-2026:m06:aula-02:i5:b": {
            "label": "Nada cambia porque las esferas son idénticas",
            "explanation": "Objetos idénticos se proyectan distinto según dónde estén dentro del haz."
          },
          "option:rtg-2026:m06:aula-02:i5:c": {
            "label": "Aparece como imagen reflejada en espejo",
            "explanation": "La divergencia del haz altera la forma proyectada sin invertir izquierda y derecha."
          },
          "option:rtg-2026:m06:aula-02:i5:d": {
            "label": "Indica cuánta dosis recibió",
            "explanation": "La forma proyectada no mide dosis. Compara el ángulo con que llegan los rayos."
          }
        }
      },
      "step:rtg-2026:m06:aula-02:fecho": {
        "kind": "presentation",
        "title": "Describe primero el montaje",
        "body": "Compara alineaciones para predecir si una proyección sufrirá acortamiento, elongación u otra distorsión. Si el montaje difiere de la guía de posicionamiento, describe la diferencia y pide apoyo antes de cambiar el ángulo.",
        "dialogue": {
          "lines": [
            {
              "text": "Cuando dudo, lo digo en voz alta: ¿paralelo a qué y perpendicular a qué?"
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m06:aula-03": {
      "step:rtg-2026:m06:aula-03:abertura": {
        "kind": "presentation",
        "title": "Factores de exposición",
        "body": "Predice cómo kVp y mAs influyen en la imagen y reconoce los límites del simulador.",
        "dialogue": {
          "setting": "Laboratorio didáctico, panel de control del simulador",
          "lines": [
            {
              "text": "Subí los mAs en el simulador y la imagen se ve excelente. ¿Siempre es mejor poner más?"
            },
            {
              "text": "El procesamiento digital puede hacer que la imagen se vea bien incluso cuando la exposición fue mayor que la necesaria."
            },
            {
              "text": "Si la imagen no te lo avisa, ¿dónde puedes comprobarlo?"
            }
          ]
        }
      },
      "step:rtg-2026:m06:aula-03:conceito": {
        "kind": "presentation",
        "title": "Qué modifican los controles",
        "body": "El kilovoltaje pico (kVp) controla la energía del haz: más kVp aumenta la penetración y suele reducir el contraste. El producto corriente-tiempo (mAs) controla cuánta radiación se produce: con pocos mAs, el ruido da aspecto granulado. Como el procesamiento ajusta el brillo, una imagen digital puede verse excelente aun con exceso de exposición. Revisa el índice de exposición del equipo y sigue la tabla de técnicas del servicio. Bajar el kVp suele exigir más mAs para mantener la señal en el detector. El simulador muestra tendencias; sigue el protocolo para técnica y dosis.",
        "keyPoints": [
          "El kVp afecta la energía del haz, la penetración y el contraste.",
          "Los mAs afectan la cantidad de radiación y el ruido de la imagen.",
          "Una imagen digital de buena apariencia puede ocultar exceso de exposición."
        ]
      },
      "interaction:rtg-2026:m06:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la unidad anterior distinguiste contraste, ruido y resolución. ¿Cuál describe el moteado de una imagen granulada?",
        "help": "¿Cuál de estas dimensiones describe puntos claros y oscuros sin patrón?",
        "feedback": {
          "correct": "El aspecto granulado es ruido. Esta lección lo vincula con la cantidad de radiación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la unidad anterior distinguiste contraste, ruido y resolución. ¿Cuál describe el moteado de una imagen granulada?",
        "options": {
          "option:rtg-2026:m06:aula-03:i1:a": {
            "label": "Contraste, la diferencia entre tonos vecinos",
            "explanation": "El contraste describe diferencias entre tonos. El moteado viene de variaciones aleatorias."
          },
          "option:rtg-2026:m06:aula-03:i1:b": {
            "label": "Resolución, que separa detalles finos",
            "explanation": "La resolución describe detalles pequeños y bordes. El aspecto granulado viene de variaciones en la señal."
          },
          "option:rtg-2026:m06:aula-03:i1:c": {
            "label": "Ruido, la variación aleatoria de la señal",
            "explanation": "El aspecto granulado es ruido. Esta lección lo vincula con la cantidad de radiación."
          },
          "option:rtg-2026:m06:aula-03:i1:d": {
            "label": "Geometría, la alineación de la proyección",
            "explanation": "La geometría cambia tamaño y forma. El aspecto granulado procede de la señal."
          }
        }
      },
      "interaction:rtg-2026:m06:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En el simulador mantienes fijo el kVp y reduces mucho los mAs. ¿Qué esperas ver?",
        "help": "Los mAs controlan la cantidad de radiación. ¿Cómo se ve una imagen cuando llega poca señal al detector?",
        "feedback": {
          "correct": "Llegan menos fotones al detector y destacan más las variaciones aleatorias. El simulador ilustra esta tendencia.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En el simulador mantienes fijo el kVp y reduces mucho los mAs. ¿Qué esperas ver?",
        "options": {
          "option:rtg-2026:m06:aula-03:i2:a": {
            "label": "Una imagen mucho más clara, como con película",
            "explanation": "La película se veía más clara con poca exposición. El procesamiento digital ajusta el brillo; busca otra pista."
          },
          "option:rtg-2026:m06:aula-03:i2:b": {
            "label": "Estructuras más grandes por magnificación",
            "explanation": "La magnificación depende de las distancias; cambiar los mAs no altera esas distancias."
          },
          "option:rtg-2026:m06:aula-03:i2:c": {
            "label": "Bordes más largos por distorsión de forma",
            "explanation": "La distorsión de forma depende de la alineación. Piensa qué controlan los mAs."
          },
          "option:rtg-2026:m06:aula-03:i2:d": {
            "label": "Una imagen más granulada con más ruido",
            "explanation": "Llegan menos fotones al detector y destacan más las variaciones aleatorias. El simulador ilustra esta tendencia."
          }
        }
      },
      "interaction:rtg-2026:m06:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada cambio en el simulador con su efecto esperado.",
        "help": "Para cada cambio, pregúntate si modifica la energía del haz o la cantidad de radiación.",
        "feedback": {
          "correct": "Separaste la energía del haz de la cantidad de radiación y recordaste que el procesamiento digital puede ocultar el exceso.",
          "incorrect": "Revisa qué cambios afectan la energía y cuáles la cantidad: el kVp regula la penetración y los mAs cuántos fotones llegan."
        },
        "prompt": "Relaciona cada cambio en el simulador con su efecto esperado.",
        "pairs": {
          "pair:rtg-2026:m06:aula-03:i3:1": {
            "left": "Aumentar el kVp",
            "right": "Mayor penetración y, en general, menor contraste"
          },
          "pair:rtg-2026:m06:aula-03:i3:2": {
            "left": "Aumentar los mAs",
            "right": "Llega más radiación al detector y baja el ruido"
          },
          "pair:rtg-2026:m06:aula-03:i3:3": {
            "left": "Reducir mucho los mAs",
            "right": "Imagen más granulada"
          },
          "pair:rtg-2026:m06:aula-03:i3:4": {
            "left": "El procesamiento ajusta el brillo",
            "right": "El exceso de exposición puede pasar inadvertido"
          }
        }
      },
      "interaction:rtg-2026:m06:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces con esa información?",
        "help": "¿Qué dato revela el exceso de exposición cuando la apariencia no avisa? ¿Quién debe saberlo?",
        "feedback": {
          "correct": "Una imagen digital puede ocultar exceso de exposición. Describe el índice fuera de rango e infórmalo al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces con esa información?",
        "context": "La imagen simulada de un maniquí se ve excelente. El índice de exposición en la consola está muy por encima del rango indicado en la tabla de técnicas del protocolo. Duda dice que no hace falta mencionarlo porque la imagen se ve bien.",
        "options": {
          "option:rtg-2026:m06:aula-03:i4:a": {
            "label": "Describir lo encontrado y avisar a tu supervisora",
            "explanation": "Una imagen digital puede ocultar exceso de exposición. Describe el índice fuera de rango e infórmalo al equipo."
          },
          "option:rtg-2026:m06:aula-03:i4:b": {
            "label": "Ignorarlo porque la imagen se ve excelente",
            "explanation": "Una buena apariencia digital no garantiza que la exposición haya sido adecuada."
          },
          "option:rtg-2026:m06:aula-03:i4:c": {
            "label": "Repetir la exposición con mAs mucho menores",
            "explanation": "Repetir por tu cuenta suma una exposición. La imagen ya existe y el equipo debe conocer ese índice."
          },
          "option:rtg-2026:m06:aula-03:i4:d": {
            "label": "Borrar la imagen para que desaparezca el índice",
            "explanation": "Borrar la imagen oculta información que el equipo necesita para revisar la técnica."
          }
        }
      },
      "interaction:rtg-2026:m06:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Un compañero propone bajar mucho el kVp en todos los protocolos del simulador para reducir la exposición. ¿Qué ajuste suele requerirse para mantener la misma señal en el detector?",
        "help": "¿Un haz de menor energía atraviesa el objeto con mayor o menor facilidad?",
        "feedback": {
          "correct": "Con menos penetración se necesitan más fotones para mantener la señal, lo que suele subir la exposición. Sigue la tabla de técnicas para elegir kVp.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Un compañero propone bajar mucho el kVp en todos los protocolos del simulador para reducir la exposición. ¿Qué ajuste suele requerirse para mantener la misma señal en el detector?",
        "options": {
          "option:rtg-2026:m06:aula-03:i5:a": {
            "label": "Menos mAs porque el haz se vuelve más intenso",
            "explanation": "Un kVp más bajo reduce la intensidad y penetración del haz, por lo que llega menos señal al detector."
          },
          "option:rtg-2026:m06:aula-03:i5:b": {
            "label": "Más mAs porque el haz penetra menos",
            "explanation": "Con menos penetración se necesitan más fotones para mantener la señal, lo que suele subir la exposición. Sigue la tabla de técnicas para elegir kVp."
          },
          "option:rtg-2026:m06:aula-03:i5:c": {
            "label": "Ningún ajuste porque el sistema digital compensa",
            "explanation": "El procesamiento ajusta el brillo, pero no puede crear señal que no llegó al detector."
          },
          "option:rtg-2026:m06:aula-03:i5:d": {
            "label": "Más distancia porque el haz diverge menos",
            "explanation": "El kVp no cambia la divergencia del haz. Piensa en su efecto sobre la penetración."
          }
        }
      },
      "step:rtg-2026:m06:aula-03:fecho": {
        "kind": "presentation",
        "title": "Tendencias, no una receta",
        "body": "Ya predices cómo kVp y mAs influyen en penetración, contraste y ruido, y sabes que una buena imagen digital puede ocultar exceso de exposición. Usa el simulador para ver tendencias y la tabla de técnicas del servicio para elegir factores.",
        "dialogue": {
          "lines": [
            {
              "text": "La imagen es solo el comienzo. Consulta el índice de exposición para ver el resto de la historia."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m06:aula-04": {
      "step:rtg-2026:m06:aula-04:abertura": {
        "kind": "presentation",
        "title": "Tamaño de campo, colimación y dispersión",
        "body": "Usa un modelo para ajustar el campo e incluir todo el objetivo con el menor margen extra posible.",
        "dialogue": {
          "setting": "Estación didáctica, detector de 27 × 33 cm",
          "lines": [
            {
              "text": "Este detector de práctica mide 27 × 33 cm. El rectángulo central es nuestro objetivo y la altura del campo queda fija."
            },
            {
              "text": "¿Podría abrir el campo al máximo y recortar la imagen después? ¿No sería lo mismo?"
            },
            {
              "text": "Antes de ajustarlo, predice qué pasará con el área. Luego comparamos."
            }
          ]
        }
      },
      "step:rtg-2026:m06:aula-04:conceito": {
        "kind": "presentation",
        "title": "Reduce el campo sin cortar el objetivo",
        "body": "La colimación limita el área expuesta al haz. Menos tejido en el haz primario genera menos radiación dispersa, lo que puede mejorar el contraste. Un campo demasiado ancho irradia tejido innecesario; uno demasiado estrecho corta parte del objetivo. El recorte electrónico tras la adquisición solo cambia la visualización: no deshace la exposición y puede ocultar el tamaño real del campo. Este modelo muestra solo área relativa; no calcula dosis ni dispersión ni define técnica para un paciente.",
        "keyPoints": [
          "Incluye todo el objetivo con el menor margen extra posible.",
          "La colimación reduce el área irradiada y la radiación dispersa.",
          "Recortar después no deshace una exposición."
        ]
      },
      "interaction:rtg-2026:m06:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior, ¿qué aprendiste sobre la apariencia de una imagen digital hecha con más exposición de la necesaria?",
        "help": "Recuerda lo que dijo Caio sobre las imágenes digitales con buena apariencia.",
        "feedback": {
          "correct": "Las imágenes digitales pueden ocultar el exceso de exposición y también cuánta área cubrió el haz.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior, ¿qué aprendiste sobre la apariencia de una imagen digital hecha con más exposición de la necesaria?",
        "options": {
          "option:rtg-2026:m06:aula-04:i1:a": {
            "label": "Se oscurece y delata el exceso de exposición",
            "explanation": "La película se oscurecía con exceso de exposición. El procesamiento digital ajusta el brillo."
          },
          "option:rtg-2026:m06:aula-04:i1:b": {
            "label": "Se ve granulada y exige repetirse",
            "explanation": "El aspecto granulado señala poca señal, justo lo contrario del exceso."
          },
          "option:rtg-2026:m06:aula-04:i1:c": {
            "label": "Se alarga y cambia de forma",
            "explanation": "La alineación cambia la forma; la cantidad de exposición es otro factor."
          },
          "option:rtg-2026:m06:aula-04:i1:d": {
            "label": "Puede verse muy bien sin aviso visible",
            "explanation": "Las imágenes digitales pueden ocultar el exceso de exposición y también cuánta área cubrió el haz."
          }
        }
      },
      "interaction:rtg-2026:m06:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: La altura queda fija. El objetivo cabe entero dentro del campo con margen a ambos lados. Estrechas el campo sin cortar el objetivo. ¿Qué pasa con el área del campo?",
        "help": "El área de un rectángulo depende de dos dimensiones. ¿Cuál cambiaste?",
        "feedback": {
          "correct": "Con altura fija, estrechar el campo disminuye su área. Este resultado aplica a este modelo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "La altura queda fija. El objetivo cabe entero dentro del campo con margen a ambos lados. Estrechas el campo sin cortar el objetivo. ¿Qué pasa con el área del campo?",
        "options": {
          "option:rtg-2026:m06:aula-04:i2:a": {
            "label": "Disminuye",
            "explanation": "Con altura fija, estrechar el campo disminuye su área. Este resultado aplica a este modelo."
          },
          "option:rtg-2026:m06:aula-04:i2:b": {
            "label": "Aumenta",
            "explanation": "El área aumentaría si abrieras más el campo."
          },
          "option:rtg-2026:m06:aula-04:i2:c": {
            "label": "Queda igual",
            "explanation": "Aunque la altura quede fija, el ancho sigue modificando el área."
          },
          "option:rtg-2026:m06:aula-04:i2:d": {
            "label": "Indica la dosis",
            "explanation": "Este modelo muestra área relativa y no calcula dosis."
          }
        }
      },
      "interaction:rtg-2026:m06:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los pasos para ajustar el campo en este modelo.",
        "help": "¿Qué debes saber antes de cambiar la abertura? ¿Qué verificas después de cada paso?",
        "feedback": {
          "correct": "Predijiste el efecto antes de ajustar y verificaste la cobertura en cada paso. Ese es el hábito que entrena este ejercicio.",
          "incorrect": "Recuerda predecir el efecto y revisar el objetivo: localizar, predecir, reducir, comprobar y confirmar."
        },
        "prompt": "Ordena los pasos para ajustar el campo en este modelo.",
        "items": {
          "item:rtg-2026:m06:aula-04:i3:4": "Comprobar que todo el objetivo siga en el campo",
          "item:rtg-2026:m06:aula-04:i3:1": "Localizar el objetivo y sus bordes",
          "item:rtg-2026:m06:aula-04:i3:5": "Confirmar el ajuste y leer el área relativa",
          "item:rtg-2026:m06:aula-04:i3:2": "Predecir qué pasará con el área",
          "item:rtg-2026:m06:aula-04:i3:3": "Reducir el ancho un paso a la vez"
        }
      },
      "interaction:rtg-2026:m06:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué ajuste tiene sentido en este modelo?",
        "help": "Cambia el ancho paso a paso y comprueba si el objetivo entero cabe dentro del campo.",
        "feedback": {
          "correct": "Incluye todo el objetivo sin abrir el campo más allá de lo necesario.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué ajuste tiene sentido en este modelo?",
        "context": "En la estación del laboratorio estrechaste el campo hasta dejar fuera el borde derecho del objetivo. El modelo muestra la menor área relativa de la sesión. Duda sugiere usar la herramienta de recorte para recuperar la parte faltante.",
        "options": {
          "option:rtg-2026:m06:aula-04:i4:a": {
            "label": "Estrechar más el campo para bajar aún más el área",
            "explanation": "Estrecharlo más dejaría todavía más parte del objetivo fuera del campo."
          },
          "option:rtg-2026:m06:aula-04:i4:b": {
            "label": "Abrir el campo hasta que quepa todo el objetivo",
            "explanation": "Incluye todo el objetivo sin abrir el campo más allá de lo necesario."
          },
          "option:rtg-2026:m06:aula-04:i4:c": {
            "label": "Dejarlo así porque el área es la menor",
            "explanation": "Un área más pequeña no sirve si falta parte del objetivo."
          },
          "option:rtg-2026:m06:aula-04:i4:d": {
            "label": "Usar luego el recorte para recuperar lo faltante",
            "explanation": "El recorte no recupera ninguna parte del objetivo que el haz no incluyó."
          }
        }
      },
      "interaction:rtg-2026:m06:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Otra imagen se adquiere con un campo mucho más ancho que el objetivo y luego se recortan los bordes. ¿Qué no puede saber alguien mirando solo la imagen recortada?",
        "help": "¿Qué revelan sobre la adquisición los bordes originales de la imagen?",
        "feedback": {
          "correct": "El recorte oculta los límites del campo. El haz cubrió un área mayor que la mostrada.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Otra imagen se adquiere con un campo mucho más ancho que el objetivo y luego se recortan los bordes. ¿Qué no puede saber alguien mirando solo la imagen recortada?",
        "options": {
          "option:rtg-2026:m06:aula-04:i5:a": {
            "label": "El ajuste de brillo usado al visualizarla",
            "explanation": "El brillo sigue visible y ajustable en la pantalla."
          },
          "option:rtg-2026:m06:aula-04:i5:b": {
            "label": "El nombre del protocolo utilizado",
            "explanation": "El protocolo queda en los datos del examen; los bordes no guardan esa información."
          },
          "option:rtg-2026:m06:aula-04:i5:c": {
            "label": "El tamaño real del campo expuesto",
            "explanation": "El recorte oculta los límites del campo. El haz cubrió un área mayor que la mostrada."
          },
          "option:rtg-2026:m06:aula-04:i5:d": {
            "label": "La posición del objetivo en el detector",
            "explanation": "El objetivo sigue visible. El recorte oculta los bordes del campo expuesto."
          }
        }
      },
      "step:rtg-2026:m06:aula-04:fecho": {
        "kind": "presentation",
        "title": "Menor área con cobertura completa",
        "body": "Ajustaste el campo para cubrir todo el objetivo con menos margen y distinguiste colimación de recorte. Este modelo muestra solo área relativa: no calcula dosis ni dispersión ni define técnica para un paciente.",
        "dialogue": {
          "lines": [
            {
              "text": "Controlas el haz con la colimación antes de exponer. Después solo puedes cambiar la visualización."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m06:aula-05": {
      "step:rtg-2026:m06:aula-05:abertura": {
        "kind": "presentation",
        "title": "Movimiento, nitidez y repeticiones",
        "body": "Reconoce la borrosidad por movimiento, identifica su causa probable y coordina con el equipo antes de repetir.",
        "dialogue": {
          "setting": "Sala de simulación, final del turno",
          "lines": [
            {
              "text": "Tosí justo cuando hicieron el disparo. ¿Se arruinó la radiografía?",
              "name": "Sr. Jorge"
            },
            {
              "text": "Los bordes salieron borrosos. Voy a tomar otra enseguida."
            },
            {
              "text": "Hagamos una pausa. Repetir implica otra exposición. Identifica primero por qué salió borrosa o volverá a pasar."
            }
          ]
        }
      },
      "step:rtg-2026:m06:aula-05:conceito": {
        "kind": "presentation",
        "title": "Encuentra la causa antes de repetir",
        "body": "El movimiento del paciente durante la exposición vuelve borrosos los bordes. Ayudan las instrucciones claras, un apoyo cómodo y un tiempo de exposición corto según el protocolo. Si el paciente tose, espera a que pase la tos. Como borrar y repetir imágenes digitales es fácil, una repetición sin registro puede pasar inadvertida, pero cada una añade exposición. El servicio realiza el análisis de imágenes rechazadas para hallar causas y mejorar técnica y formación. En esta simulación, describe la borrosidad, señala la causa probable y avisa a tu supervisora para que decida el equipo.",
        "keyPoints": [
          "El movimiento durante la exposición vuelve borrosos los bordes.",
          "Prevén el movimiento con instrucciones claras, apoyo y tiempo corto según protocolo.",
          "Repetir añade exposición: halla la causa y consulta al equipo."
        ]
      },
      "interaction:rtg-2026:m06:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la primera lección, ¿qué elemento del montaje ayudaba a obtener bordes más nítidos?",
        "help": "¿Qué le ocurre al borde cuando la fuente se acerca más a un punto?",
        "feedback": {
          "correct": "Una fuente más cercana a un punto genera menos borrosidad geométrica. Hoy verás otra borrosidad, causada por el movimiento.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la primera lección, ¿qué elemento del montaje ayudaba a obtener bordes más nítidos?",
        "options": {
          "option:rtg-2026:m06:aula-05:i1:a": {
            "label": "Un punto focal más pequeño",
            "explanation": "Una fuente más cercana a un punto genera menos borrosidad geométrica. Hoy verás otra borrosidad, causada por el movimiento."
          },
          "option:rtg-2026:m06:aula-05:i1:b": {
            "label": "Un campo más ancho",
            "explanation": "Abrir el campo aumenta el área irradiada y la radiación dispersa, pero no afina los bordes."
          },
          "option:rtg-2026:m06:aula-05:i1:c": {
            "label": "Alejar el objeto del detector",
            "explanation": "Alejar el objeto del detector magnifica la proyección, no la vuelve más nítida."
          },
          "option:rtg-2026:m06:aula-05:i1:d": {
            "label": "Un recorte más ajustado",
            "explanation": "El recorte cambia la visualización; el borde ya estaba formado."
          }
        }
      },
      "interaction:rtg-2026:m06:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: En la simulación, ordena los pasos ante una imagen con bordes borrosos.",
        "help": "¿Qué necesita saber el equipo antes de decidir otra exposición?",
        "feedback": {
          "correct": "Analizaste la causa antes de decidir. Repetir sin resolver la causa puede reproducir el mismo defecto.",
          "incorrect": "La decisión de repetir viene después de identificar la causa: pausar, describir, hallar la causa y avisar al equipo."
        },
        "prompt": "En la simulación, ordena los pasos ante una imagen con bordes borrosos.",
        "items": {
          "item:rtg-2026:m06:aula-05:i2:2": "Describir dónde y cómo se ve la borrosidad",
          "item:rtg-2026:m06:aula-05:i2:1": "Hacer una pausa antes de otra exposición",
          "item:rtg-2026:m06:aula-05:i2:3": "Identificar la causa probable de la borrosidad",
          "item:rtg-2026:m06:aula-05:i2:5": "Seguir la decisión del equipo sobre si repetir",
          "item:rtg-2026:m06:aula-05:i2:4": "Informar lo observado y la causa probable a la supervisora"
        }
      },
      "interaction:rtg-2026:m06:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada situación simulada con la medida preventiva vista en esta lección.",
        "help": "¿Qué ayudaría al paciente a permanecer quieto durante la exposición en cada caso?",
        "feedback": {
          "correct": "Cada causa tiene su propia medida preventiva. Haz una pausa y resuelve la causa antes de pensar en repetir.",
          "incorrect": "Revisa qué acción corresponde a cada causa. ¿Qué dificultó que el paciente se mantuviera inmóvil?"
        },
        "prompt": "Relaciona cada situación simulada con la medida preventiva vista en esta lección.",
        "pairs": {
          "pair:rtg-2026:m06:aula-05:i3:1": {
            "left": "El paciente no entendió cuándo quedarse quieto",
            "right": "Repetir la indicación con una frase corta y clara"
          },
          "pair:rtg-2026:m06:aula-05:i3:2": {
            "left": "La postura es inestable y difícil de mantener",
            "right": "Revisar apoyo y comodidad según el protocolo"
          },
          "pair:rtg-2026:m06:aula-05:i3:3": {
            "left": "El protocolo usa un tiempo de exposición largo",
            "right": "Pedir a la supervisora revisar la técnica"
          },
          "pair:rtg-2026:m06:aula-05:i3:4": {
            "left": "El paciente empieza a toser justo antes de exponer",
            "right": "Esperar a que pase la tos y acordar el momento"
          }
        }
      },
      "interaction:rtg-2026:m06:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces antes de que alguien repita la exposición?",
        "help": "¿Se resolvió la causa? ¿Quién decide si se hace otra exposición?",
        "feedback": {
          "correct": "Mientras el Sr. Jorge siga tosiendo puede repetirse la borrosidad. Mantén la primera imagen registrada y deja la decisión al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces antes de que alguien repita la exposición?",
        "context": "En la simulación, el Sr. Jorge tosió y su radiografía de tórax salió borrosa. Duda ya tiene la mano en el disparador para repetirla y dice que luego borrará la primera para que nadie se entere. El Sr. Jorge sigue tosiendo.",
        "options": {
          "option:rtg-2026:m06:aula-05:i4:a": {
            "label": "Dejar que repita porque puede borrar la primera imagen",
            "explanation": "Borrar la imagen no deshace la exposición y oculta la repetición del análisis del servicio."
          },
          "option:rtg-2026:m06:aula-05:i4:b": {
            "label": "Pedirle que haga una pausa y llamar a Caio",
            "explanation": "Mientras el Sr. Jorge siga tosiendo puede repetirse la borrosidad. Mantén la primera imagen registrada y deja la decisión al equipo."
          },
          "option:rtg-2026:m06:aula-05:i4:c": {
            "label": "Repetirla yo mientras el Sr. Jorge sigue tosiendo",
            "explanation": "La tos puede volver borrosa la nueva imagen, sumando exposición sin mejorar el resultado."
          },
          "option:rtg-2026:m06:aula-05:i4:d": {
            "label": "Sujetar su tórax para que no se mueva",
            "explanation": "Sujetar al paciente con tus manos te expone al haz y está fuera del protocolo. Haz una pausa y pide apoyo."
          }
        }
      },
      "interaction:rtg-2026:m06:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cómo debe usar ese informe el equipo?",
        "help": "¿Para qué registra y analiza un servicio las imágenes rechazadas?",
        "feedback": {
          "correct": "La meta es reducir repeticiones corrigiendo problemas técnicos y reforzando las habilidades del equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo debe usar ese informe el equipo?",
        "context": "Tu grupo recibe el informe mensual ficticio de análisis de imágenes rechazadas. El posicionamiento causa la mayoría de los rechazos y el movimiento una parte menor. Un compañero sugiere que todos repitan más rápido.",
        "options": {
          "option:rtg-2026:m06:aula-05:i5:a": {
            "label": "Ocultar los rechazos para que baje la tasa",
            "explanation": "Ocultar imágenes rechazadas quita al equipo información clave para mejorar."
          },
          "option:rtg-2026:m06:aula-05:i5:b": {
            "label": "Sancionar a quien tuvo más imágenes rechazadas",
            "explanation": "El análisis ayuda a corregir causas y fortalecer habilidades; culpar no resuelve ninguna de las dos."
          },
          "option:rtg-2026:m06:aula-05:i5:c": {
            "label": "Usar las causas para guiar formación y ajustes",
            "explanation": "La meta es reducir repeticiones corrigiendo problemas técnicos y reforzando las habilidades del equipo."
          },
          "option:rtg-2026:m06:aula-05:i5:d": {
            "label": "Hacer las repeticiones más rápido sin que se note",
            "explanation": "Una repetición más rápida sigue siendo una repetición; solo se vuelve menos visible para el equipo."
          }
        }
      },
      "step:rtg-2026:m06:aula-05:fecho": {
        "kind": "presentation",
        "title": "Primero la causa",
        "body": "Ya reconoces la borrosidad por movimiento, vinculas su causa con una medida preventiva y llevas esa información al equipo antes de cualquier repetición. Registrar las imágenes rechazadas ayuda al equipo a aprender de ellas.",
        "dialogue": {
          "lines": [
            {
              "text": "Repetir sin saber por qué salió borrosa es lanzar la misma moneda otra vez."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m06:aula-06": {
      "step:rtg-2026:m06:aula-06:abertura": {
        "kind": "presentation",
        "title": "Adecuación técnica de la imagen",
        "body": "Usa criterios técnicos explícitos para evaluar una imagen y explicar si puede avanzar o requiere revisión.",
        "dialogue": {
          "setting": "Estación de trabajo de la sala de simulación",
          "lines": [
            {
              "text": "Hay tres imágenes de práctica en pantalla. ¿Cuáles pueden avanzar? ¿Cuáles me traerías y por qué?"
            },
            {
              "text": "Esta me parece fea. ¿Eso cuenta como motivo?"
            },
            {
              "text": "Sé específica. ¿Qué revisaste exactamente en la imagen?"
            }
          ]
        }
      },
      "step:rtg-2026:m06:aula-06:conceito": {
        "kind": "presentation",
        "title": "Revisa los criterios uno a uno",
        "body": "La revisión técnica usa criterios explícitos; la interpretación clínica es otra tarea. En esta lección, empieza por la identificación y el marcador de lado. Comprueba si el campo colimado cubre toda la anatomía solicitada. Luego revisa alineación y distorsión, seguidas de nitidez, ruido y artefactos. Por último, compara el índice de exposición con el rango del protocolo. El procesamiento no recupera información de una zona saturada. Si un criterio falla, nómbralo y descríbelo a tu supervisora. El equipo decide si aceptar con reservas o repetir, sin que alteres el registro por tu cuenta.",
        "keyPoints": [
          "Nombra el criterio y describe lo que ves.",
          "Evalúa la calidad técnica; deja el diagnóstico a quien emite el informe.",
          "Informa cualquier criterio incumplido a tu supervisora sin alterar el registro por tu cuenta."
        ]
      },
      "interaction:rtg-2026:m06:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior, ¿qué iba antes de cualquier decisión de repetir una imagen borrosa?",
        "help": "Recuerda lo que dijo Caio sobre identificar la causa de la borrosidad.",
        "feedback": {
          "correct": "Primero la causa y luego la decisión con el equipo. Hoy aplicarás eso a todos los criterios.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior, ¿qué iba antes de cualquier decisión de repetir una imagen borrosa?",
        "options": {
          "option:rtg-2026:m06:aula-06:i1:a": {
            "label": "Borrar la primera imagen de la estación",
            "explanation": "Borrarla oculta la repetición del análisis del servicio."
          },
          "option:rtg-2026:m06:aula-06:i1:b": {
            "label": "Aumentar los mAs por seguridad",
            "explanation": "Más mAs aumenta la exposición y no resuelve el movimiento."
          },
          "option:rtg-2026:m06:aula-06:i1:c": {
            "label": "Hacer otra exposición lo más rápido posible",
            "explanation": "Si repites sin hallar la causa, el mismo defecto puede volver a ocurrir."
          },
          "option:rtg-2026:m06:aula-06:i1:d": {
            "label": "Describir lo observado y la causa probable",
            "explanation": "Primero la causa y luego la decisión con el equipo. Hoy aplicarás eso a todos los criterios."
          }
        }
      },
      "interaction:rtg-2026:m06:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena las verificaciones de la imagen de práctica según esta lección, empezando por la identificación.",
        "help": "¿De qué sirve una imagen nítida si no sabes de quién es ni qué lado muestra?",
        "feedback": {
          "correct": "Primero comprobaste el paciente y el lado, y luego evaluaste el resto.",
          "incorrect": "Empieza comprobando a quién pertenece la imagen y qué lado muestra; evalúa después la calidad."
        },
        "prompt": "Ordena las verificaciones de la imagen de práctica según esta lección, empezando por la identificación.",
        "items": {
          "item:rtg-2026:m06:aula-06:i2:2": "Toda la anatomía solicitada dentro del campo",
          "item:rtg-2026:m06:aula-06:i2:3": "Alineación sin distorsión evidente",
          "item:rtg-2026:m06:aula-06:i2:4": "Nitidez, ruido y artefactos",
          "item:rtg-2026:m06:aula-06:i2:1": "Identificación del paciente y marcador de lado",
          "item:rtg-2026:m06:aula-06:i2:5": "Índice de exposición dentro del rango del protocolo"
        }
      },
      "interaction:rtg-2026:m06:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada hallazgo con el criterio técnico que incumple.",
        "help": "Piensa en geometría, exposición, tamaño de campo y movimiento. ¿Cuál explica cada hallazgo?",
        "feedback": {
          "correct": "Identificaste el criterio de cada hallazgo. Nómbralo al describirlo al equipo.",
          "incorrect": "Revisa cada pareja. Recuerda el defecto específico que aprendiste a reconocer en cada lección."
        },
        "prompt": "Relaciona cada hallazgo con el criterio técnico que incumple.",
        "pairs": {
          "pair:rtg-2026:m06:aula-06:i3:1": {
            "left": "Bordes poco definidos en toda la imagen",
            "right": "Sin borrosidad visible"
          },
          "pair:rtg-2026:m06:aula-06:i3:2": {
            "left": "Aspecto granulado en toda la imagen",
            "right": "Ruido aceptable"
          },
          "pair:rtg-2026:m06:aula-06:i3:3": {
            "left": "Parte de la anatomía solicitada fuera de la imagen",
            "right": "Cobertura completa de la anatomía solicitada"
          },
          "pair:rtg-2026:m06:aula-06:i3:4": {
            "left": "Estructura visiblemente elongada",
            "right": "Alineación sin distorsión"
          }
        }
      },
      "interaction:rtg-2026:m06:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces antes de enviar la imagen?",
        "help": "¿Qué verificación falló la imagen? ¿Quién puede decidir cómo resolverlo?",
        "feedback": {
          "correct": "El marcador de lado forma parte de la identificación. Si no se registró al adquirir, tu supervisora verifica y decide.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces antes de enviar la imagen?",
        "context": "En la estación de trabajo, una imagen simulada de muñeca está nítida y bien expuesta, pero no tiene marcador de lado visible. La solicitud de práctica indica muñeca derecha. Duda sugiere escribir una \"D\" en la imagen antes de enviarla para ahorrar tiempo.",
        "options": {
          "option:rtg-2026:m06:aula-06:i4:a": {
            "label": "Hacer una pausa y avisar a la Profa. Lia que falta el marcador",
            "explanation": "El marcador de lado forma parte de la identificación. Si no se registró al adquirir, tu supervisora verifica y decide."
          },
          "option:rtg-2026:m06:aula-06:i4:b": {
            "label": "Escribir una \"D\" y enviarla porque la solicitud confirma el lado",
            "explanation": "Añadir un lado por tu cuenta modifica un registro no verificado. La solicitud también puede tener un error."
          },
          "option:rtg-2026:m06:aula-06:i4:c": {
            "label": "Enviarla sin marcador porque la imagen se ve bien",
            "explanation": "Una imagen nítida sin lateralidad verificada incumple un criterio básico de identificación."
          },
          "option:rtg-2026:m06:aula-06:i4:d": {
            "label": "Repetir la exposición para incluir el marcador",
            "explanation": "Repetir añade una exposición y el equipo decide si hace falta. Empieza describiendo lo que falta."
          }
        }
      },
      "interaction:rtg-2026:m06:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cómo explicas tu siguiente paso?",
        "help": "Recorre los criterios uno a uno. ¿Cuál incumplió esta imagen?",
        "feedback": {
          "correct": "Nombraste el criterio y describiste el hallazgo. El equipo decide si aceptar con reservas o repetirla.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo explicas tu siguiente paso?",
        "context": "Una imagen simulada de tórax tiene identificación, marcador, buena nitidez e índice de exposición en rango. En la base, el campo termina justo arriba del límite exigido por el protocolo de práctica. Duda cree que casi toda el área basta.",
        "options": {
          "option:rtg-2026:m06:aula-06:i5:a": {
            "label": "Aceptarla porque cumple la mayoría de los criterios",
            "explanation": "Cumplir otros criterios no compensa este. Identifica el criterio que la imagen incumplió."
          },
          "option:rtg-2026:m06:aula-06:i5:b": {
            "label": "Informarlo porque falta parte de la anatomía solicitada",
            "explanation": "Nombraste el criterio y describiste el hallazgo. El equipo decide si aceptar con reservas o repetirla."
          },
          "option:rtg-2026:m06:aula-06:i5:c": {
            "label": "Repetir porque cualquier fallo exige otra exposición",
            "explanation": "Algunos fallos pueden gestionarse sin repetir, y el equipo toma esa decisión en esta simulación."
          },
          "option:rtg-2026:m06:aula-06:i5:d": {
            "label": "Recortarla para que ya no se vea la base",
            "explanation": "Recortar ocultaría el problema y no puede recuperar anatomía fuera del campo."
          }
        }
      },
      "step:rtg-2026:m06:aula-06:fecho": {
        "kind": "presentation",
        "title": "Explica por qué avanza o requiere revisión",
        "body": "Usa los criterios para revisar una imagen y describir cualquiera que falle. Explica por qué puede avanzar o requiere revisión de tu supervisora. Tu papel aquí es la revisión técnica; el equipo decide sobre una repetición.",
        "dialogue": {
          "lines": [
            {
              "text": "Cuenta al equipo qué verificaste y qué viste. Esa es la parte más difícil de la conversación."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m06:aula-01:c1": {
      "prompt": "La fuente se aleja del detector mientras el objeto sigue a la misma distancia del detector. ¿Qué ocurre con la magnificación?",
      "options": {
        "option:rtg-2026:m06:aula-01:c1:a": "Disminuye porque el haz diverge menos en el objeto",
        "option:rtg-2026:m06:aula-01:c1:b": "Aumenta porque el haz recorre más distancia",
        "option:rtg-2026:m06:aula-01:c1:c": "Queda igual porque solo importa el objeto",
        "option:rtg-2026:m06:aula-01:c1:d": "Se duplica conforme se aleja la fuente"
      },
      "feedback": {
        "correct": "Con la fuente más lejos, los rayos que pasan por los bordes del objeto se separan menos hasta llegar al detector.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m06:aula-01:c2": {
      "prompt": "En el modelo de proyección, ¿qué produce bordes más nítidos manteniendo fijas las distancias?",
      "options": {
        "option:rtg-2026:m06:aula-01:c2:a": "Aumentar el tiempo de exposición",
        "option:rtg-2026:m06:aula-01:c2:b": "Seleccionar un punto focal menor",
        "option:rtg-2026:m06:aula-01:c2:c": "Abrir el campo de radiación",
        "option:rtg-2026:m06:aula-01:c2:d": "Recortar la imagen tras adquirirla"
      },
      "feedback": {
        "correct": "Una fuente más cercana a un punto produce menos borrosidad geométrica en los bordes.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m06:aula-02:c1": {
      "prompt": "Una estructura se ve más corta en la proyección que en la realidad. ¿Qué montaje explica eso en el modelo?",
      "options": {
        "option:rtg-2026:m06:aula-02:c1:a": "Estructura paralela al detector, haz perpendicular",
        "option:rtg-2026:m06:aula-02:c1:b": "Estructura inclinada, haz perpendicular al detector",
        "option:rtg-2026:m06:aula-02:c1:c": "Estructura lejos del detector, sin inclinación",
        "option:rtg-2026:m06:aula-02:c1:d": "Estructura apoyada y paralela al detector"
      },
      "feedback": {
        "correct": "El haz perpendicular al detector proyecta una longitud menor de la estructura inclinada.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m06:aula-02:c2": {
      "prompt": "¿En qué se diferencian la distorsión de tamaño y la distorsión de forma?",
      "options": {
        "option:rtg-2026:m06:aula-02:c2:a": "El ruido causa la de tamaño y el brillo la de forma",
        "option:rtg-2026:m06:aula-02:c2:b": "La de tamaño ocurre solo en película y la de forma solo en digital",
        "option:rtg-2026:m06:aula-02:c2:c": "La distancia cambia el tamaño y la alineación cambia la forma",
        "option:rtg-2026:m06:aula-02:c2:d": "El recorte corrige el tamaño y la ventana corrige la forma"
      },
      "feedback": {
        "correct": "Las distancias modifican la magnificación; inclinar el objeto, el tubo o el detector cambia la forma proyectada.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m06:aula-03:c1": {
      "prompt": "¿Por qué el exceso de exposición puede pasar inadvertido en radiografía digital?",
      "options": {
        "option:rtg-2026:m06:aula-03:c1:a": "El detector se apaga al llegar al límite",
        "option:rtg-2026:m06:aula-03:c1:b": "El exceso siempre oscurece la imagen",
        "option:rtg-2026:m06:aula-03:c1:c": "El procesamiento ajusta el brillo mostrado",
        "option:rtg-2026:m06:aula-03:c1:d": "El ruido sube al aumentar la exposición"
      },
      "feedback": {
        "correct": "El reescalado hace que las imágenes se vean bien en un rango amplio de exposiciones.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m06:aula-03:c2": {
      "prompt": "¿Qué ajuste cambia principalmente la penetración del haz en el simulador?",
      "options": {
        "option:rtg-2026:m06:aula-03:c2:a": "El tiempo de exposición en segundos",
        "option:rtg-2026:m06:aula-03:c2:b": "La corriente del tubo en mA",
        "option:rtg-2026:m06:aula-03:c2:c": "El recorte de la imagen mostrada",
        "option:rtg-2026:m06:aula-03:c2:d": "La tensión del tubo en kVp"
      },
      "feedback": {
        "correct": "La tensión del tubo determina la energía de los fotones y, con ella, la penetración.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m06:aula-04:c1": {
      "prompt": "Una imagen se adquiere con un campo demasiado ancho y luego se recortan los bordes. ¿Qué modifica el recorte?",
      "options": {
        "option:rtg-2026:m06:aula-04:c1:a": "El área alcanzada por el haz en la adquisición",
        "option:rtg-2026:m06:aula-04:c1:b": "La exposición, que también disminuye",
        "option:rtg-2026:m06:aula-04:c1:c": "Lo que muestra la imagen en pantalla",
        "option:rtg-2026:m06:aula-04:c1:d": "Nada, porque equivale a colimar"
      },
      "feedback": {
        "correct": "El recorte cambia solo lo visible en pantalla; el área expuesta no cambia.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m06:aula-04:c2": {
      "prompt": "¿Por qué un campo más pequeño que aún cubre el objetivo puede mejorar el contraste?",
      "options": {
        "option:rtg-2026:m06:aula-04:c2:a": "Aumenta la energía del haz",
        "option:rtg-2026:m06:aula-04:c2:b": "Magnifica el objetivo en el detector",
        "option:rtg-2026:m06:aula-04:c2:c": "Evita tener que revisar la cobertura",
        "option:rtg-2026:m06:aula-04:c2:d": "Produce menos radiación dispersa"
      },
      "feedback": {
        "correct": "Irradiar menos área genera menos radiación dispersa que pueda llegar al detector.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m06:aula-05:c1": {
      "prompt": "¿Por qué es un problema borrar una imagen borrosa y repetir la exposición sin registrarla?",
      "options": {
        "option:rtg-2026:m06:aula-05:c1:a": "La imagen borrada regresa al sistema PACS",
        "option:rtg-2026:m06:aula-05:c1:b": "El detector necesita enfriarse primero",
        "option:rtg-2026:m06:aula-05:c1:c": "La segunda imagen siempre sale peor",
        "option:rtg-2026:m06:aula-05:c1:d": "La repetición queda fuera del análisis"
      },
      "feedback": {
        "correct": "Una exposición sin registro queda oculta y el equipo pierde la oportunidad de corregir la causa o capacitarse.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m06:aula-05:c2": {
      "prompt": "¿Qué medida reduce directamente la borrosidad por movimiento del paciente?",
      "options": {
        "option:rtg-2026:m06:aula-05:c2:a": "Dar instrucciones claras y usar exposición corta",
        "option:rtg-2026:m06:aula-05:c2:b": "Abrir el campo para dejar más margen",
        "option:rtg-2026:m06:aula-05:c2:c": "Subir el brillo en la estación de visualización",
        "option:rtg-2026:m06:aula-05:c2:d": "Alejar al paciente del detector"
      },
      "feedback": {
        "correct": "Instrucciones claras ayudan al paciente a permanecer quieto y una exposición más corta deja menos tiempo al movimiento.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m06:aula-06:c1": {
      "prompt": "Una zona importante de una imagen de práctica está totalmente saturada. ¿Qué implica esto en la revisión técnica?",
      "options": {
        "option:rtg-2026:m06:aula-06:c1:a": "Se corrige oscureciendo la ventana en la estación",
        "option:rtg-2026:m06:aula-06:c1:b": "El ruido es demasiado alto en esa zona",
        "option:rtg-2026:m06:aula-06:c1:c": "La información de esa zona no se puede recuperar",
        "option:rtg-2026:m06:aula-06:c1:d": "El marcador de lado quedó invertido"
      },
      "feedback": {
        "correct": "La saturación pierde información. Describe el hallazgo y llévalo al equipo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m06:aula-06:c2": {
      "prompt": "¿Qué motivo para pedir revisión a tu supervisora nombra un criterio específico?",
      "options": {
        "option:rtg-2026:m06:aula-06:c2:a": "\"No me gusta cómo quedó\"",
        "option:rtg-2026:m06:aula-06:c2:b": "\"La imagen se ve fea y extraña\"",
        "option:rtg-2026:m06:aula-06:c2:c": "\"Creo que conviene repetir por si acaso\"",
        "option:rtg-2026:m06:aula-06:c2:d": "\"Parte de la anatomía solicitada quedó cortada\""
      },
      "feedback": {
        "correct": "Esa frase nombra el requisito de cobertura y describe lo que falta para que el equipo decida.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m06:aula-01": {
      "hook": "Completa la idea: cuanto más lejos está el objeto del detector, más ... se ve.",
      "guided": {
        "prompt": "Acercas el bloque hasta que toca el detector. ¿Qué ocurre con su proyección?",
        "options": {
          "option:rtg-2026:m06:aula-01:rg:a": "Se agranda porque se acercó al detector",
          "option:rtg-2026:m06:aula-01:rg:b": "Se duplica porque el bloque toca el detector",
          "option:rtg-2026:m06:aula-01:rg:c": "Se acerca al tamaño real del objeto",
          "option:rtg-2026:m06:aula-01:rg:d": "Desaparece porque el bloque sale del haz"
        },
        "feedback": {
          "correct": "En este modelo, la magnificación es mínima cuando el objeto queda apoyado sobre el detector.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Alejas una lámpara pequeña de la pared sin cambiar su potencia. ¿Qué ocurre con la iluminación en cada punto de la pared?",
        "options": {
          "option:rtg-2026:m06:aula-01:rt:a": "Aumenta porque crece el área iluminada",
          "option:rtg-2026:m06:aula-01:rt:b": "Queda igual porque la potencia no cambió",
          "option:rtg-2026:m06:aula-01:rt:c": "Se apaga porque la luz ya no llega",
          "option:rtg-2026:m06:aula-01:rt:d": "Disminuye porque la misma luz cubre más área"
        },
        "feedback": {
          "correct": "El haz de rayos X se comporta igual: a mayor distancia cubre más área y cae la intensidad en cada punto.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m06:aula-02": {
      "hook": "Completa la idea: en el montaje de referencia, el objeto es ... al detector y el rayo central es ... a ambos.",
      "guided": {
        "prompt": "El objeto está paralelo al detector y el rayo central es perpendicular a ambos. ¿Cómo se verá la forma proyectada?",
        "options": {
          "option:rtg-2026:m06:aula-02:rg:a": "El objeto se verá mucho más largo",
          "option:rtg-2026:m06:aula-02:rg:b": "El objeto se verá mucho más corto",
          "option:rtg-2026:m06:aula-02:rg:c": "El objeto se verá invertido de izquierda a derecha",
          "option:rtg-2026:m06:aula-02:rg:d": "El objeto se verá cercano a su forma real"
        },
        "feedback": {
          "correct": "Objeto paralelo y haz perpendicular es el montaje que mejor conserva la forma en este modelo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Al atardecer el sol está bajo y tu sombra es mucho más larga que tu estatura. ¿Qué lo explica?",
        "options": {
          "option:rtg-2026:m06:aula-02:rt:a": "La luz llega al suelo con un ángulo inclinado",
          "option:rtg-2026:m06:aula-02:rt:b": "El sol se acerca a la Tierra por la tarde",
          "option:rtg-2026:m06:aula-02:rt:c": "El suelo magnifica todo lo que lo toca",
          "option:rtg-2026:m06:aula-02:rt:d": "La sombra crece porque la luz es más débil"
        },
        "feedback": {
          "correct": "La luz que llega inclinada al suelo alarga la sombra. Angular el tubo produce un efecto parecido en el modelo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m06:aula-03": {
      "hook": "Completa la idea: el kVp regula la ... del haz y los mAs regulan la ... de radiación.",
      "guided": {
        "prompt": "La imagen simulada se ve granulada y el kVp está dentro de la tabla de técnicas. ¿Qué control se relaciona directamente con ese aspecto?",
        "options": {
          "option:rtg-2026:m06:aula-03:rg:a": "Los mAs, que regulan la cantidad de radiación",
          "option:rtg-2026:m06:aula-03:rg:b": "El punto focal, que regula la nitidez del borde",
          "option:rtg-2026:m06:aula-03:rg:c": "El ángulo del tubo, que regula la distorsión",
          "option:rtg-2026:m06:aula-03:rg:d": "La ventana, que regula el brillo mostrado"
        },
        "feedback": {
          "correct": "Cuando llega poca radiación al detector, aparece ruido en la imagen.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Una foto tomada de noche con el teléfono sin flash se ve moteada. ¿Qué tiene en común con una radiografía digital hecha con poca radiación?",
        "options": {
          "option:rtg-2026:m06:aula-03:rt:a": "Ambas muestran magnificación por distancia",
          "option:rtg-2026:m06:aula-03:rt:b": "Ambas tienen señal baja y ruido alto",
          "option:rtg-2026:m06:aula-03:rt:c": "Ambas se distorsionan por el ángulo",
          "option:rtg-2026:m06:aula-03:rt:d": "Ambas muestran exceso de exposición"
        },
        "feedback": {
          "correct": "Con poca luz o pocos fotones de rayos X en el detector, destacan las variaciones aleatorias.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m06:aula-04": {
      "hook": "Antes de responder, completa la idea: el objetivo debe quedar ... y el margen extra debe quedar ...",
      "guided": {
        "prompt": "Con la altura fija, el campo es demasiado estrecho y corta el borde izquierdo del objetivo. ¿Cuál es tu primer ajuste en este modelo?",
        "options": {
          "option:rtg-2026:m06:aula-04:rg:a": "Abrir el campo hasta que quepa el objetivo",
          "option:rtg-2026:m06:aula-04:rg:b": "Estrechar el campo un paso más",
          "option:rtg-2026:m06:aula-04:rg:c": "Mover el límite de recorte en pantalla",
          "option:rtg-2026:m06:aula-04:rg:d": "Mantenerlo porque el área es pequeña"
        },
        "feedback": {
          "correct": "Empieza incluyendo todo el objetivo y luego reduce cualquier margen sobrante.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En otro modelo, el objetivo es pequeño y el campo empieza mucho más ancho. ¿Qué ocurre si abres el campo aún más por si acaso?",
        "options": {
          "option:rtg-2026:m06:aula-04:rt:a": "Disminuye el área relativa del campo",
          "option:rtg-2026:m06:aula-04:rt:b": "Aumenta el área sin mejorar la cobertura",
          "option:rtg-2026:m06:aula-04:rt:c": "El modelo mide la dosis de cada órgano",
          "option:rtg-2026:m06:aula-04:rt:d": "Ya no hace falta revisar el objetivo"
        },
        "feedback": {
          "correct": "El campo más ancho añade área innecesaria para este objetivo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m06:aula-05": {
      "hook": "Completa la idea: antes de pensar en repetir, necesito saber ... salió borrosa la imagen.",
      "guided": {
        "prompt": "En la simulación, la imagen salió borrosa y el paciente dice que no supo cuándo contener la respiración. ¿Qué causa probable informas?",
        "options": {
          "option:rtg-2026:m06:aula-05:rg:a": "El punto focal del tubo era demasiado grande",
          "option:rtg-2026:m06:aula-05:rg:b": "Las instrucciones no quedaron claras",
          "option:rtg-2026:m06:aula-05:rg:c": "El campo se colimó demasiado estrecho",
          "option:rtg-2026:m06:aula-05:rg:d": "Hubo exceso de exposición en el detector"
        },
        "feedback": {
          "correct": "El paciente se movió por no entender la indicación. Eso es lo que debes informar al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Fotografías a un niño corriendo en una habitación con poca luz y sale borroso. ¿Qué ayudaría a obtener una imagen más nítida?",
        "options": {
          "option:rtg-2026:m06:aula-05:rt:a": "Acercar el teléfono a la cara del niño",
          "option:rtg-2026:m06:aula-05:rt:b": "Recortar la fotografía después",
          "option:rtg-2026:m06:aula-05:rt:c": "Usar un tiempo de disparo más corto",
          "option:rtg-2026:m06:aula-05:rt:d": "Subir el brillo de la pantalla al verla"
        },
        "feedback": {
          "correct": "Un tiempo de captura más corto deja menos margen al movimiento. El mismo principio aplica en radiografía.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m06:aula-06": {
      "hook": "Completa la idea: el criterio que incumplió esta imagen fue ... y lo que veo es ...",
      "guided": {
        "prompt": "Una imagen de práctica pasa los demás controles, pero los bordes óseos salen borrosos. ¿Qué frase describe lo que ves usando un criterio?",
        "options": {
          "option:rtg-2026:m06:aula-06:rg:a": "\"No estoy seguro con esta imagen\"",
          "option:rtg-2026:m06:aula-06:rg:b": "\"Este examen debe repetirse de inmediato\"",
          "option:rtg-2026:m06:aula-06:rg:c": "\"Los bordes borrosos reducen la nitidez\"",
          "option:rtg-2026:m06:aula-06:rg:d": "\"El paciente simulado está inquieto\""
        },
        "feedback": {
          "correct": "Nombraste el criterio y describiste el hallazgo. Ahora el equipo tiene datos concretos.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En un laboratorio de fotografía documental, una copia corta una esquina de la página y el resto es legible. ¿Cómo describiría el fallo un revisor con un criterio claro?",
        "options": {
          "option:rtg-2026:m06:aula-06:rt:a": "\"La copia se ve descuidada\"",
          "option:rtg-2026:m06:aula-06:rt:b": "\"El papel no era el mejor\"",
          "option:rtg-2026:m06:aula-06:rt:c": "\"Casi todo está bien, así que puede avanzar\"",
          "option:rtg-2026:m06:aula-06:rt:d": "\"La página completa no aparece en la imagen\""
        },
        "feedback": {
          "correct": "Aplica el mismo razonamiento que en radiografía: nombra el requisito y describe lo faltante.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
