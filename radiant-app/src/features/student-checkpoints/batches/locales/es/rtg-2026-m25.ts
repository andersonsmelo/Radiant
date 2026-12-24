// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M25_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m25",
  "unitId": "unit:rtg-2026:m25",
  "contentVersion": "rtg-2026-m25-v1",
  "locale": "es",
  "materialSha256": "c75a05f403647f39483b62726b3b916bd00613320ae5e4a5c7f52d729e182d89",
  "presentation": {
    "title": "Cráneo, huesos faciales, equipo portátil y trauma",
    "description": "Nombra los huesos, las líneas de referencia y los senos de la cabeza, distingue la radiografía frontal de la lateral y organiza exámenes portátiles y en trauma con el equipo al mando.",
    "unitTitle": "Cráneo, huesos faciales, equipo portátil y trauma",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Cráneo, huesos faciales, equipo portátil y trauma."
    }
  },
  "activities": {
    "activity:rtg-2026:m25:aula-01": {
      "step:rtg-2026:m25:aula-01:abertura": {
        "kind": "presentation",
        "title": "Huesos del cráneo y de la cara",
        "body": "Hoy aprenderás a nombrar los huesos del cráneo vistos de lado y a separar la bóveda craneal de los huesos faciales.",
        "dialogue": {
          "setting": "Laboratorio de anatomía",
          "lines": [
            {
              "text": "Tomé un modelo de cráneo y, de lado, no logro distinguir dónde termina un hueso y dónde empieza el siguiente."
            },
            {
              "text": "En vista lateral se pueden nombrar unos siete huesos. Cada uno tiene su propio territorio en el costado."
            },
            {
              "text": "¿Qué tal si empezamos por la bóveda craneal que cubre el cerebro y bajamos luego hasta la cara?"
            }
          ]
        }
      },
      "step:rtg-2026:m25:aula-01:conceito": {
        "kind": "presentation",
        "title": "Huesos del cráneo en vista lateral",
        "body": "En vista lateral, la bóveda craneal muestra el hueso frontal en la frente, el parietal que forma la mayor parte de la zona lateral superior, el temporal en la parte lateral inferior y el occipital atrás. El esfenoides se ve por su ala mayor, delante del temporal y, en este esquema, detrás de la órbita. Los huesos faciales incluyen el maxilar, que sostiene los dientes superiores; el hueso cigomático, el pómulo; y la mandíbula, que sostiene los dientes inferiores y tiene una rama mandibular que asciende atrás.",
        "keyPoints": [
          "Bóveda craneal: frontal, parietal, temporal, occipital y esfenoides.",
          "Huesos faciales: maxilar, hueso cigomático y mandíbula.",
          "En vista lateral, el esfenoides muestra su ala mayor."
        ]
      },
      "interaction:rtg-2026:m25:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la unidad M08. ¿Cuál es el único hueso móvil del cráneo?",
        "help": "Piensa en qué hueso se mueve cuando abres y cierras la boca.",
        "feedback": {
          "correct": "Sí: la mandíbula es el hueso móvil del cráneo, y por eso permite abrir y cerrar la boca.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la unidad M08. ¿Cuál es el único hueso móvil del cráneo?",
        "options": {
          "option:rtg-2026:m25:aula-01:i1:a": {
            "label": "El maxilar",
            "explanation": "El maxilar es fijo: sostiene los dientes superiores y forma parte de los huesos faciales inmóviles."
          },
          "option:rtg-2026:m25:aula-01:i1:b": {
            "label": "El temporal",
            "explanation": "El hueso temporal es fijo y forma parte de la bóveda craneal en el costado de la cabeza."
          },
          "option:rtg-2026:m25:aula-01:i1:c": {
            "label": "La mandíbula",
            "explanation": "Sí: la mandíbula es el hueso móvil del cráneo, y por eso permite abrir y cerrar la boca."
          },
          "option:rtg-2026:m25:aula-01:i1:d": {
            "label": "El occipital",
            "explanation": "El hueso occipital es fijo y cierra la parte posterior de la bóveda craneal."
          }
        }
      },
      "interaction:rtg-2026:m25:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Etiqueta seis huesos del cráneo en vista lateral, con la cara mirando a la izquierda, tocando la ficha y el punto.",
        "help": "Recorre el diagrama de arriba hacia abajo y de adelante hacia atrás.",
        "feedback": {
          "correct": "Exacto: cada hueso ocupa su propio territorio en la vista lateral, de la frente al mentón.",
          "incorrect": "Uno o más huesos quedaron fuera de lugar: repasa la ubicación de cada uno desde lo alto de la bóveda hasta los dientes."
        },
        "prompt": "Etiqueta seis huesos del cráneo en vista lateral, con la cara mirando a la izquierda, tocando la ficha y el punto.",
        "points": {
          "point:rtg-2026:m25:aula-01:i2:1": "parte alta anterior, sobre la cavidad ocular",
          "point:rtg-2026:m25:aula-01:i2:2": "centro superior de la bóveda, la zona más amplia",
          "point:rtg-2026:m25:aula-01:i2:3": "parte posterior, la curva que cierra la bóveda",
          "point:rtg-2026:m25:aula-01:i2:4": "bajo la parte alta, junto a la abertura del oído",
          "point:rtg-2026:m25:aula-01:i2:5": "bajo la cavidad ocular, sostiene los dientes superiores",
          "point:rtg-2026:m25:aula-01:i2:6": "abajo, el hueso oscuro que sostiene los dientes inferiores"
        },
        "labels": {
          "label:rtg-2026:m25:aula-01:i2:1": "Frontal",
          "label:rtg-2026:m25:aula-01:i2:4": "Temporal",
          "label:rtg-2026:m25:aula-01:i2:2": "Parietal",
          "label:rtg-2026:m25:aula-01:i2:3": "Occipital",
          "label:rtg-2026:m25:aula-01:i2:5": "Maxilar",
          "label:rtg-2026:m25:aula-01:i2:6": "Mandíbula"
        }
      },
      "interaction:rtg-2026:m25:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada hueso en el grupo al que pertenece.",
        "help": "Los huesos faciales sostienen los dientes y forman el pómulo y el mentón.",
        "feedback": {
          "correct": "Separaste los huesos que cubren el cerebro de los que dan forma a la cara.",
          "incorrect": "Para cada hueso, pregúntate si cubre el cerebro o si forma el pómulo, el mentón y la región de los dientes."
        },
        "prompt": "Clasifica cada hueso en el grupo al que pertenece.",
        "categories": {
          "group:rtg-2026:m25:aula-01:i3:a": "Bóveda craneal",
          "group:rtg-2026:m25:aula-01:i3:b": "Huesos faciales"
        },
        "items": {
          "item:rtg-2026:m25:aula-01:i3:2": "Maxilar",
          "item:rtg-2026:m25:aula-01:i3:6": "Mandíbula",
          "item:rtg-2026:m25:aula-01:i3:3": "Temporal",
          "item:rtg-2026:m25:aula-01:i3:1": "Parietal",
          "item:rtg-2026:m25:aula-01:i3:4": "Cigomático",
          "item:rtg-2026:m25:aula-01:i3:5": "Esfenoides"
        }
      },
      "interaction:rtg-2026:m25:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: Duda quiere señalar los dos huesos que sostienen los dientes. Toca ambos.",
        "help": "Busca una hilera de dientes arriba y otra abajo.",
        "feedback": {
          "correct": "Sí: el maxilar sostiene los dientes superiores y la mandíbula sostiene los inferiores.",
          "incorrect": "Esos huesos no sostienen dientes: busca los huesos superior e inferior que llevan una hilera de dientes."
        },
        "prompt": "Duda quiere señalar los dos huesos que sostienen los dientes. Toca ambos.",
        "regions": {
          "region:rtg-2026:m25:aula-01:i4:1": "Frontal",
          "region:rtg-2026:m25:aula-01:i4:2": "Maxilar",
          "region:rtg-2026:m25:aula-01:i4:3": "Occipital",
          "region:rtg-2026:m25:aula-01:i4:4": "Mandíbula",
          "region:rtg-2026:m25:aula-01:i4:5": "Temporal"
        }
      },
      "interaction:rtg-2026:m25:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Duda arma un modelo de cráneo y hace cuatro afirmaciones. Juzga cada una.",
        "help": "Pregúntate dónde se ubica cada hueso en el costado y si cubre el cerebro.",
        "feedback": {
          "correct": "Separaste las descripciones precisas de las que estaban intercambiadas en el modelo.",
          "incorrect": "Vuelve a leer el concepto: cada hueso tiene una ubicación y un grupo específicos, y algunos se intercambiaron."
        },
        "prompt": "Duda arma un modelo de cráneo y hace cuatro afirmaciones. Juzga cada una.",
        "statements": {
          "statement:rtg-2026:m25:aula-01:i5:1": {
            "text": "De lado, el esfenoides muestra su ala mayor delante del temporal.",
            "explanation": "Verdadero: la parte del esfenoides claramente visible en el costado del cráneo es su ala mayor, delante del temporal."
          },
          "statement:rtg-2026:m25:aula-01:i5:2": {
            "text": "El hueso parietal está en la parte lateral inferior, debajo del temporal.",
            "explanation": "Falso: el parietal forma la parte lateral superior de la bóveda y el temporal queda debajo."
          },
          "statement:rtg-2026:m25:aula-01:i5:3": {
            "text": "El hueso cigomático, o pómulo, pertenece a los huesos faciales.",
            "explanation": "Verdadero: el hueso cigomático forma el pómulo y pertenece a los huesos faciales, no a la bóveda craneal."
          },
          "statement:rtg-2026:m25:aula-01:i5:4": {
            "text": "La mandíbula es un hueso facial y sostiene los dientes inferiores.",
            "explanation": "Verdadero: la mandíbula pertenece a la cara y sostiene los dientes inferiores."
          }
        }
      },
      "step:rtg-2026:m25:aula-01:fecho": {
        "kind": "presentation",
        "title": "Siete huesos, dos grupos",
        "body": "Ya nombras los huesos del cráneo en vista lateral y separas la bóveda craneal de los huesos faciales.",
        "dialogue": {
          "lines": [
            {
              "text": "Ahora el costado del cráneo tiene nombre, hueso por hueso."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m25:aula-02": {
      "step:rtg-2026:m25:aula-02:abertura": {
        "kind": "presentation",
        "title": "Líneas y planos de referencia de la cabeza",
        "body": "Hoy aprenderás a nombrar las líneas y los planos de referencia que se usan para alinear la cabeza.",
        "dialogue": {
          "setting": "Sala de posicionamiento simulada",
          "lines": [
            {
              "text": "La cabeza del maniquí de posicionamiento se ve algo torcida y no sé qué usar como guía."
            },
            {
              "text": "Hay líneas imaginarias en la cabeza que organizan todo. Cada una responde a una pregunta concreta."
            },
            {
              "text": "¿Qué preguntas? Vamos a recorrerlas línea por línea."
            }
          ]
        }
      },
      "step:rtg-2026:m25:aula-02:conceito": {
        "kind": "presentation",
        "title": "Cuatro referencias para alinear la cabeza",
        "body": "La línea orbitomeatal (LOM) va del canto externo del ojo al centro del meato acústico externo. La línea infraorbitomeatal (LIOM) va del borde orbitario inferior al mismo meato. La línea interpupilar (LIP) une las pupilas; el plano sagital medio divide la cabeza en derecha e izquierda. En una proyección lateral, ese plano queda paralelo al receptor, la LIP queda perpendicular para la inclinación y la LIOM ajusta flexión o extensión. En una PA, la LOM queda perpendicular.",
        "keyPoints": [
          "Línea orbitomeatal (LOM): del canto externo del ojo al meato.",
          "Línea infraorbitomeatal (LIOM): del borde orbitario inferior al meato.",
          "La línea interpupilar (LIP) une las pupilas; el plano sagital medio separa derecha e izquierda."
        ]
      },
      "interaction:rtg-2026:m25:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la lección anterior. ¿Qué hueso forma la mayor parte de la zona lateral superior de la bóveda craneal?",
        "help": "Está justo encima del hueso temporal.",
        "feedback": {
          "correct": "Sí: el parietal forma la mayor parte de la zona lateral superior de la bóveda craneal.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la lección anterior. ¿Qué hueso forma la mayor parte de la zona lateral superior de la bóveda craneal?",
        "options": {
          "option:rtg-2026:m25:aula-02:i1:a": {
            "label": "El temporal",
            "explanation": "El temporal se ubica más abajo, en la parte lateral inferior."
          },
          "option:rtg-2026:m25:aula-02:i1:b": {
            "label": "El occipital",
            "explanation": "El occipital está atrás, no en la parte lateral superior."
          },
          "option:rtg-2026:m25:aula-02:i1:c": {
            "label": "El frontal",
            "explanation": "El frontal forma la frente, en la parte anterior."
          },
          "option:rtg-2026:m25:aula-02:i1:d": {
            "label": "El parietal",
            "explanation": "Sí: el parietal forma la mayor parte de la zona lateral superior de la bóveda craneal."
          }
        }
      },
      "interaction:rtg-2026:m25:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Etiqueta tres referencias de la cabeza tocando la ficha y el punto. A la izquierda está la vista lateral y a la derecha, la frontal.",
        "help": "Ambas líneas laterales terminan en el mismo punto junto al oído.",
        "feedback": {
          "correct": "Exacto: dos líneas terminan en el mismo meato, una une las pupilas y un plano divide la cabeza por la mitad.",
          "incorrect": "Una o más referencias quedaron fuera de lugar: recuerda dónde se juntan las dos líneas laterales y qué une cada referencia frontal."
        },
        "prompt": "Etiqueta tres referencias de la cabeza tocando la ficha y el punto. A la izquierda está la vista lateral y a la derecha, la frontal.",
        "points": {
          "point:rtg-2026:m25:aula-02:i2:1": "en la vista lateral, el pequeño anillo donde convergen",
          "point:rtg-2026:m25:aula-02:i2:2": "en la vista frontal, la marca horizontal por las órbitas",
          "point:rtg-2026:m25:aula-02:i2:3": "en la vista frontal, la marca vertical discontinua arriba"
        },
        "labels": {
          "label:rtg-2026:m25:aula-02:i2:1": "Meato acústico externo",
          "label:rtg-2026:m25:aula-02:i2:4": "Plano coronal",
          "label:rtg-2026:m25:aula-02:i2:3": "Plano sagital medio",
          "label:rtg-2026:m25:aula-02:i2:2": "Línea interpupilar"
        }
      },
      "interaction:rtg-2026:m25:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada referencia de la cabeza con su uso durante la alineación.",
        "help": "Empieza por la línea que conecta las pupilas.",
        "feedback": {
          "correct": "Relacionaste cada referencia con su función al alinear la cabeza.",
          "incorrect": "Vuelve a leer el concepto: cada referencia queda perpendicular, paralela o ajustada de una forma específica."
        },
        "prompt": "Relaciona cada referencia de la cabeza con su uso durante la alineación.",
        "pairs": {
          "pair:rtg-2026:m25:aula-02:i3:1": {
            "left": "Línea interpupilar",
            "right": "Perpendicular al receptor en una proyección lateral"
          },
          "pair:rtg-2026:m25:aula-02:i3:2": {
            "left": "Plano sagital medio",
            "right": "Paralelo al receptor en una proyección lateral"
          },
          "pair:rtg-2026:m25:aula-02:i3:3": {
            "left": "Línea orbitomeatal",
            "right": "Perpendicular al receptor en una proyección PA"
          },
          "pair:rtg-2026:m25:aula-02:i3:4": {
            "left": "Línea infraorbitomeatal",
            "right": "Se ajusta en la lateral flexionando o extendiendo la cabeza"
          }
        }
      },
      "interaction:rtg-2026:m25:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Juzga cada afirmación sobre las líneas y los planos de referencia de la cabeza.",
        "help": "Imagina los puntos de inicio y final de cada línea.",
        "feedback": {
          "correct": "Separaste lo que conecta cada línea de lo que divide el plano.",
          "incorrect": "Repasa dónde empieza y dónde termina cada línea."
        },
        "prompt": "Juzga cada afirmación sobre las líneas y los planos de referencia de la cabeza.",
        "statements": {
          "statement:rtg-2026:m25:aula-02:i4:1": {
            "text": "La línea infraorbitomeatal parte de un punto más bajo que la orbitomeatal.",
            "explanation": "Verdadero: la línea infraorbitomeatal parte del borde orbitario inferior, más abajo que el canto externo del ojo que usa la orbitomeatal."
          },
          "statement:rtg-2026:m25:aula-02:i4:2": {
            "text": "La línea interpupilar va del canto externo del ojo al meato acústico externo.",
            "explanation": "Falso: la línea orbitomeatal conecta el canto externo del ojo con el meato; la interpupilar une las pupilas."
          },
          "statement:rtg-2026:m25:aula-02:i4:3": {
            "text": "El plano sagital medio divide la cabeza en mitad derecha y mitad izquierda.",
            "explanation": "Verdadero: el plano sagital medio separa el lado derecho del izquierdo."
          },
          "statement:rtg-2026:m25:aula-02:i4:4": {
            "text": "La línea orbitomeatal parte del borde orbitario inferior.",
            "explanation": "Falso: la línea infraorbitomeatal parte del borde orbitario inferior; la orbitomeatal parte del canto externo del ojo."
          }
        }
      },
      "interaction:rtg-2026:m25:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Caio está alineando la cabeza del maniquí de posicionamiento para una proyección lateral y te pide ayuda para verificarla.",
        "help": "Una referencia verifica la inclinación; la otra es el plano que queda paralelo.",
        "feedback": {
          "correct": "Exacto: la línea interpupilar perpendicular verifica la inclinación, y el plano sagital medio queda paralelo al receptor.",
          "incorrect": "Repasa ambas verificaciones: en una proyección lateral, una referencia queda perpendicular al receptor y la otra queda paralela."
        },
        "prompt": "Caio está alineando la cabeza del maniquí de posicionamiento para una proyección lateral y te pide ayuda para verificarla.",
        "turns": {
          "turn:rtg-2026:m25:aula-02:i5:1": {
            "line": "La cabeza del maniquí parece inclinada hacia el hombro. ¿Qué referencia verifico primero?",
            "options": {
              "option:rtg-2026:m25:aula-02:i5:1a": {
                "label": "El plano sagital medio, que en una proyección lateral queda perpendicular al receptor.",
                "reply": "Bien, entonces miraré usando ese plano. Déjame revisar."
              },
              "option:rtg-2026:m25:aula-02:i5:1b": {
                "label": "La línea interpupilar, que queda perpendicular en una lateral.",
                "reply": "Entendido, verificaré la línea que une las pupilas."
              },
              "option:rtg-2026:m25:aula-02:i5:1c": {
                "label": "La línea orbitomeatal, que en una proyección lateral queda perpendicular al receptor.",
                "reply": "De acuerdo, entonces me guiaré por la línea del canto externo del ojo."
              }
            }
          },
          "turn:rtg-2026:m25:aula-02:i5:2": {
            "line": "Inclinación verificada. Ahora, ¿qué referencia debe quedar paralela al receptor en una lateral?",
            "options": {
              "option:rtg-2026:m25:aula-02:i5:2a": {
                "label": "El plano sagital medio, paralelo al receptor.",
                "reply": "Perfecto, alinearé el plano que divide la cabeza por la mitad."
              },
              "option:rtg-2026:m25:aula-02:i5:2b": {
                "label": "La línea interpupilar otra vez, ahora colocada paralela al receptor.",
                "reply": "Entonces giraré la cabeza hasta que esa línea quede paralela."
              }
            }
          }
        }
      },
      "step:rtg-2026:m25:aula-02:fecho": {
        "kind": "presentation",
        "title": "Referencias que organizan la cabeza",
        "body": "Ya nombras las líneas y los planos de referencia de la cabeza, indicas dónde empieza cada línea y explicas qué verifica cada una.",
        "dialogue": {
          "lines": [
            {
              "text": "Cuando sabes nombrar las referencias, alineas la cabeza sin adivinar."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m25:aula-03": {
      "step:rtg-2026:m25:aula-03:abertura": {
        "kind": "presentation",
        "title": "Cráneo frontal o lateral",
        "body": "Hoy aprenderás a reconocer una radiografía de cráneo frontal o lateral y a verificar la alineación en una lateral.",
        "dialogue": {
          "setting": "Sala de revisión de imágenes",
          "lines": [
            {
              "text": "Llegó una radiografía de cráneo sin la etiqueta de proyección. ¿Cómo sé si es frontal o lateral?"
            },
            {
              "text": "El propio cráneo te lo dice, en cuanto sabes qué observar."
            },
            {
              "text": "Busquemos las pistas que cambian de una proyección a la otra."
            }
          ]
        }
      },
      "step:rtg-2026:m25:aula-03:conceito": {
        "kind": "presentation",
        "title": "Pistas de la vista frontal y de la lateral",
        "body": "De frente, en una PA, el cráneo se ve simétrico: la línea media queda en el centro y los bordes laterales de las órbitas están a la misma distancia de los bordes del cráneo. En una proyección lateral, la cara gira hacia un lado y ambas mitades se superponen. Para verificar la lateral, observa dos pares: los techos de las órbitas superpuestos indican ausencia de inclinación, y las ramas mandibulares superpuestas indican ausencia de rotación. Un par separado señala ese error concreto de posicionamiento. Tú describes lo que ves y lo llevas a tu supervisión sin interpretar la imagen.",
        "keyPoints": [
          "PA: simétrico, línea media centrada, órbitas equidistantes de los bordes del cráneo.",
          "Lateral: cara vuelta hacia un lado, ambas mitades superpuestas.",
          "Techos de las órbitas superpuestos: sin inclinación. Ramas mandibulares superpuestas: sin rotación."
        ]
      },
      "interaction:rtg-2026:m25:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la lección anterior. En una proyección lateral, ¿qué referencia de la cabeza queda paralela al receptor?",
        "help": "Es el plano que divide la cabeza en derecha e izquierda.",
        "feedback": {
          "correct": "Sí: en una proyección lateral, el plano sagital medio queda paralelo al receptor.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la lección anterior. En una proyección lateral, ¿qué referencia de la cabeza queda paralela al receptor?",
        "options": {
          "option:rtg-2026:m25:aula-03:i1:a": {
            "label": "El plano sagital medio",
            "explanation": "Sí: en una proyección lateral, el plano sagital medio queda paralelo al receptor."
          },
          "option:rtg-2026:m25:aula-03:i1:b": {
            "label": "La línea interpupilar",
            "explanation": "En una proyección lateral, la línea interpupilar queda perpendicular al receptor, no paralela."
          },
          "option:rtg-2026:m25:aula-03:i1:c": {
            "label": "La línea orbitomeatal",
            "explanation": "La línea orbitomeatal se mantiene perpendicular al receptor en una proyección PA."
          },
          "option:rtg-2026:m25:aula-03:i1:d": {
            "label": "El plano coronal",
            "explanation": "El plano coronal no era una de las referencias de alineación de la cabeza en la lección anterior."
          }
        }
      },
      "interaction:rtg-2026:m25:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: Esta radiografía de cráneo es una proyección lateral. Toca la mitad de la imagen hacia donde apunta la cara.",
        "help": "Imagina hacia qué lado miraría una persona vista de costado.",
        "feedback": {
          "correct": "Sí: en esta proyección lateral, la cara apunta hacia la mitad izquierda de la imagen.",
          "incorrect": "Busca hacia dónde apunta la cara: en una vista lateral, la cabeza aparece de lado con la cara vuelta hacia una mitad."
        },
        "prompt": "Esta radiografía de cráneo es una proyección lateral. Toca la mitad de la imagen hacia donde apunta la cara.",
        "regions": {
          "region:rtg-2026:m25:aula-03:i2:1": "Mitad izquierda de la imagen",
          "region:rtg-2026:m25:aula-03:i2:2": "Mitad derecha de la imagen",
          "region:rtg-2026:m25:aula-03:i2:3": "Marcador de lado, abajo a la derecha"
        }
      },
      "interaction:rtg-2026:m25:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada pista de una radiografía de cráneo según la proyección que sugiere.",
        "help": "De lado las mitades se superponen; de frente quedan a ambos lados del centro.",
        "feedback": {
          "correct": "Separaste las pistas de cada proyección: superposición en una, simetría en la otra.",
          "incorrect": "Para cada pista, pregúntate si muestra mitades superpuestas o mitades simétricas alrededor del centro."
        },
        "prompt": "Clasifica cada pista de una radiografía de cráneo según la proyección que sugiere.",
        "categories": {
          "group:rtg-2026:m25:aula-03:i3:a": "Cráneo lateral",
          "group:rtg-2026:m25:aula-03:i3:b": "Cráneo frontal (PA)"
        },
        "items": {
          "item:rtg-2026:m25:aula-03:i3:1": "Cara vuelta hacia un lado de la imagen",
          "item:rtg-2026:m25:aula-03:i3:5": "Ramas mandibulares superpuestas una sobre otra",
          "item:rtg-2026:m25:aula-03:i3:4": "Bordes laterales de las órbitas equidistantes de los bordes",
          "item:rtg-2026:m25:aula-03:i3:2": "Línea media centrada, mitades simétricas",
          "item:rtg-2026:m25:aula-03:i3:3": "Ambas mitades del cráneo superpuestas"
        }
      },
      "interaction:rtg-2026:m25:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Juzga cada afirmación sobre la verificación de una radiografía lateral de cráneo.",
        "help": "Un par verifica la inclinación y el otro verifica la rotación.",
        "feedback": {
          "correct": "Asociaste cada par superpuesto con el error de posicionamiento que verifica.",
          "incorrect": "Vuelve a leer el concepto: el par de las órbitas verifica la inclinación y el par mandibular verifica la rotación."
        },
        "prompt": "Juzga cada afirmación sobre la verificación de una radiografía lateral de cráneo.",
        "statements": {
          "statement:rtg-2026:m25:aula-03:i4:1": {
            "text": "Los techos de las órbitas superpuestos indican ausencia de inclinación.",
            "explanation": "Verdadero: cuando los techos de las órbitas se superponen, la cabeza no está inclinada."
          },
          "statement:rtg-2026:m25:aula-03:i4:2": {
            "text": "Las ramas mandibulares superpuestas indican rotación de la cabeza.",
            "explanation": "Falso: las ramas superpuestas indican ausencia de rotación; cuando están separadas señalan rotación."
          },
          "statement:rtg-2026:m25:aula-03:i4:3": {
            "text": "Las ramas mandibulares superpuestas indican ausencia de rotación.",
            "explanation": "Verdadero: las ramas mandibulares superpuestas muestran que la cabeza no está rotada."
          },
          "statement:rtg-2026:m25:aula-03:i4:4": {
            "text": "Los techos de las órbitas superpuestos indican rotación de la cabeza.",
            "explanation": "Falso: los techos de las órbitas superpuestos muestran ausencia de inclinación, no rotación."
          }
        }
      },
      "interaction:rtg-2026:m25:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la descripción de una imagen lateral de cráneo.",
        "help": "¿Qué par aparece separado, los techos de las órbitas o las ramas mandibulares?",
        "feedback": {
          "correct": "Sí: las ramas mandibulares separadas señalan rotación aunque los techos de las órbitas estén superpuestos.",
          "incorrect": "Revisa qué par está separado: el par mandibular verifica la rotación, mientras que el par orbitario verifica la inclinación."
        },
        "prompt": "Completa la descripción de una imagen lateral de cráneo.",
        "segments": [
          "Los techos de las órbitas están superpuestos, pero las ramas mandibulares se ven separadas: la cabeza está ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m25:aula-03:i5:2": "inclinada",
          "token:rtg-2026:m25:aula-03:i5:3": "elevada",
          "token:rtg-2026:m25:aula-03:i5:4": "retraída",
          "token:rtg-2026:m25:aula-03:i5:1": "rotada"
        }
      },
      "step:rtg-2026:m25:aula-03:fecho": {
        "kind": "presentation",
        "title": "Frontal, lateral y alineación",
        "body": "Ya distingues la radiografía frontal de la lateral de cráneo y verificas por descripción la inclinación y la rotación en una lateral.",
        "dialogue": {
          "lines": [
            {
              "text": "Describe lo que ves y llévalo a tu supervisión: interpretar corresponde a quien está habilitado para ello."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m25:aula-04": {
      "step:rtg-2026:m25:aula-04:abertura": {
        "kind": "presentation",
        "title": "Senos paranasales y órbitas",
        "body": "Hoy aprenderás a localizar los cuatro grupos de senos paranasales y las órbitas.",
        "dialogue": {
          "setting": "Sala de estudio",
          "lines": [
            {
              "text": "Cuando una solicitud de examen menciona senos paranasales, ni siquiera sé dónde mirar."
            },
            {
              "text": "Son cuatro grupos y cada uno lleva el nombre del hueso donde se aloja."
            },
            {
              "text": "Puedes ubicar los cuatro por posición, de adelante hacia atrás."
            }
          ]
        }
      },
      "step:rtg-2026:m25:aula-04:conceito": {
        "kind": "presentation",
        "title": "Cuatro grupos de senos",
        "body": "Los senos paranasales son cavidades dentro de huesos del cráneo. El seno frontal está en el hueso frontal, sobre las cejas. Los senos etmoidales son celdillas del etmoides, junto a la nariz. Los senos maxilares están bajo las órbitas y son los más grandes. El seno esfenoidal está en la línea media, dentro del esfenoides, detrás de los ojos. La órbita es la cavidad ósea ocular. En el corte lateral, el frontal es azul y el esfenoidal es ámbar.",
        "keyPoints": [
          "Frontal, etmoidal, maxilar y esfenoidal.",
          "El frontal está sobre los ojos; el esfenoidal queda detrás, el más posterior.",
          "Senos maxilares: debajo de las órbitas, el grupo más grande."
        ]
      },
      "interaction:rtg-2026:m25:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la lección 1. ¿Qué hueso facial sostiene los dientes superiores?",
        "help": "Es el hueso superior de los dientes, que no se mueve.",
        "feedback": {
          "correct": "Sí: el maxilar sostiene los dientes superiores y da nombre al seno que aloja.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la lección 1. ¿Qué hueso facial sostiene los dientes superiores?",
        "options": {
          "option:rtg-2026:m25:aula-04:i1:a": {
            "label": "El frontal",
            "explanation": "El frontal forma la frente y pertenece a la bóveda craneal."
          },
          "option:rtg-2026:m25:aula-04:i1:b": {
            "label": "El maxilar",
            "explanation": "Sí: el maxilar sostiene los dientes superiores y da nombre al seno que aloja."
          },
          "option:rtg-2026:m25:aula-04:i1:c": {
            "label": "La mandíbula",
            "explanation": "La mandíbula sostiene los dientes inferiores."
          },
          "option:rtg-2026:m25:aula-04:i1:d": {
            "label": "El cigomático",
            "explanation": "El hueso cigomático forma el pómulo y no sostiene dientes."
          }
        }
      },
      "interaction:rtg-2026:m25:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Etiqueta tres partes del diagrama facial frontal tocando la ficha y el punto.",
        "help": "Empieza por el grupo situado arriba, sobre los ojos.",
        "feedback": {
          "correct": "Exacto: encontraste los tres grupos de senos visibles desde el frente.",
          "incorrect": "Uno o más puntos quedaron fuera de lugar: repasa dónde se ubica cada grupo de arriba hacia abajo."
        },
        "prompt": "Etiqueta tres partes del diagrama facial frontal tocando la ficha y el punto.",
        "points": {
          "point:rtg-2026:m25:aula-04:i2:1": "vista frontal, el lóbulo azul superior sobre el ojo",
          "point:rtg-2026:m25:aula-04:i2:2": "vista frontal, las celdillas cian junto a la nariz y el ojo",
          "point:rtg-2026:m25:aula-04:i2:3": "vista frontal, la masa azul inferior debajo del ojo"
        },
        "labels": {
          "label:rtg-2026:m25:aula-04:i2:2": "Seno etmoidal",
          "label:rtg-2026:m25:aula-04:i2:1": "Seno frontal",
          "label:rtg-2026:m25:aula-04:i2:3": "Seno maxilar"
        }
      },
      "interaction:rtg-2026:m25:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la frase usando palabras del banco.",
        "help": "Uno está sobre las cejas y el otro debajo de las órbitas.",
        "feedback": {
          "correct": "Sí: el seno frontal está sobre los ojos, en el hueso frontal, y el maxilar, debajo de las órbitas, es el más grande.",
          "incorrect": "Piensa qué grupo se aloja en el hueso de la frente y cuál está debajo de las órbitas siendo el más grande de los cuatro."
        },
        "prompt": "Completa la frase usando palabras del banco.",
        "segments": [
          "El seno ",
          " está sobre los ojos y el seno ",
          " es el más grande de los cuatro."
        ],
        "tokens": {
          "token:rtg-2026:m25:aula-04:i3:3": "etmoidal",
          "token:rtg-2026:m25:aula-04:i3:4": "esfenoidal",
          "token:rtg-2026:m25:aula-04:i3:2": "maxilar",
          "token:rtg-2026:m25:aula-04:i3:1": "frontal"
        }
      },
      "interaction:rtg-2026:m25:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Juzga cada afirmación sobre los senos paranasales.",
        "help": "Relaciona cada grupo de senos con su hueso y posición.",
        "feedback": {
          "correct": "Separaste las afirmaciones precisas de los grupos intercambiados.",
          "incorrect": "Vuelve a leer el concepto: cada grupo tiene su hueso, su ubicación y su tamaño."
        },
        "prompt": "Juzga cada afirmación sobre los senos paranasales.",
        "statements": {
          "statement:rtg-2026:m25:aula-04:i4:1": {
            "text": "El seno esfenoidal se ubica en la línea media, dentro del cuerpo del esfenoides.",
            "explanation": "Verdadero: se sitúa en el centro, dentro del cuerpo del esfenoides, detrás de los ojos."
          },
          "statement:rtg-2026:m25:aula-04:i4:2": {
            "text": "Los senos maxilares son los más pequeños de los cuatro grupos de senos.",
            "explanation": "Falso: los senos maxilares, ubicados debajo de las órbitas, son los más grandes de los cuatro."
          },
          "statement:rtg-2026:m25:aula-04:i4:3": {
            "text": "Los senos etmoidales son pequeñas celdillas a cada lado del etmoides.",
            "explanation": "Verdadero: el grupo etmoidal consta de varias celdillas pequeñas en lugar de una sola cavidad."
          },
          "statement:rtg-2026:m25:aula-04:i4:4": {
            "text": "El seno frontal está dentro del maxilar, debajo de las órbitas.",
            "explanation": "Falso: el seno frontal se aloja dentro del hueso frontal, sobre las cejas."
          }
        }
      },
      "interaction:rtg-2026:m25:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: Una solicitud de senos paranasales se enfoca en el grupo más grande de los cuatro. Duda quiere ver dónde está: toca uno en la vista frontal.",
        "help": "Recuerda cuál de los cuatro grupos señala el concepto como el más grande.",
        "feedback": {
          "correct": "Sí: los senos maxilares se encuentran debajo de las órbitas y son el grupo más grande de los cuatro.",
          "incorrect": "Ese grupo no es el más grande: recuerda cuál es el de mayor tamaño y dónde se ubica respecto a las órbitas."
        },
        "prompt": "Una solicitud de senos paranasales se enfoca en el grupo más grande de los cuatro. Duda quiere ver dónde está: toca uno en la vista frontal.",
        "regions": {
          "region:rtg-2026:m25:aula-04:i5:1": "Seno frontal",
          "region:rtg-2026:m25:aula-04:i5:2": "Seno etmoidal",
          "region:rtg-2026:m25:aula-04:i5:3": "Seno maxilar"
        }
      },
      "step:rtg-2026:m25:aula-04:fecho": {
        "kind": "presentation",
        "title": "El mapa de los senos",
        "body": "Ya localizas los senos frontal, etmoidal, maxilar y esfenoidal y la órbita en un esquema, de adelante hacia atrás.",
        "dialogue": {
          "lines": [
            {
              "text": "Saber dónde se ubica cada seno ya te ayuda a ver qué cubre una solicitud de examen."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m25:aula-05": {
      "step:rtg-2026:m25:aula-05:abertura": {
        "kind": "presentation",
        "title": "Radiografía portátil junto a la cama",
        "body": "Hoy aprenderás a organizar una radiografía portátil: quién se aleja, alineación, dónde te ubicas y el aviso de exposición.",
        "dialogue": {
          "setting": "Unidad de hospitalización simulada",
          "lines": [
            {
              "text": "Disculpe, ¿ese equipo de rayos X va a venir hasta la cama de mi vecino? Yo no puedo salir de la mía.",
              "name": "Sr. Jorge"
            },
            {
              "text": "Así es, y sin sala de imagen ni pared blindada. Aquí, la protección depende de la rutina de quien realiza el examen."
            },
            {
              "text": "¿Por dónde empiezas cuando el examen va hasta el paciente?"
            }
          ]
        }
      },
      "step:rtg-2026:m25:aula-05:conceito": {
        "kind": "presentation",
        "title": "Junto a la cama, tú organizas la protección",
        "body": "Junto a la cama no hay sala de imagen ni pared blindada. Primero, pide a los visitantes y al personal sin función que se alejen; quien deba permanecer cerca usa la protección definida por el protocolo del servicio. Quien no puede salir queda lo más lejos posible, con el haz apuntado hacia otro lado. Luego coloca el detector detrás del paciente y alinea el tubo. Colima el campo a la región solicitada. Aléjate del equipo y del haz usando la protección requerida: unos 2 m es una distancia habitual, según el protocolo del servicio. Por último, verifica que nadie esté en el haz y anuncia la exposición.",
        "keyPoints": [
          "Pide que se aleje quien no tiene función; protege a quien no puede salir.",
          "Coloca el detector detrás del paciente, alineado con el tubo.",
          "Verifica que nadie esté en el haz y solo entonces anuncia la exposición."
        ]
      },
      "interaction:rtg-2026:m25:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la unidad M08. Para una radiografía portátil de tórax en AP, ¿cómo se posiciona al paciente si no puede ponerse de pie?",
        "help": "Piensa en lo que el paciente puede hacer de forma segura y dónde queda su espalda.",
        "feedback": {
          "correct": "Sí: sentado lo más erguido que su condición permita, con la espalda apoyada en el receptor.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la unidad M08. Para una radiografía portátil de tórax en AP, ¿cómo se posiciona al paciente si no puede ponerse de pie?",
        "options": {
          "option:rtg-2026:m25:aula-05:i1:a": {
            "label": "En decúbito prono con el pecho apoyado contra el receptor",
            "explanation": "En decúbito prono el pecho queda contra el receptor como en una PA; en AP es la espalda la que se apoya."
          },
          "option:rtg-2026:m25:aula-05:i1:b": {
            "label": "De pie con apoyo y los brazos elevados sobre la cabeza",
            "explanation": "Este paciente no puede ponerse de pie, y los brazos elevados corresponden a una proyección lateral."
          },
          "option:rtg-2026:m25:aula-05:i1:c": {
            "label": "Sentado lo más erguido posible, con la espalda en el receptor",
            "explanation": "Sí: sentado lo más erguido que su condición permita, con la espalda apoyada en el receptor."
          },
          "option:rtg-2026:m25:aula-05:i1:d": {
            "label": "Acostado de lado con el haz cruzando de un lado al otro",
            "explanation": "Un haz de lado a lado corresponde a una proyección lateral, no a una AP."
          }
        }
      },
      "interaction:rtg-2026:m25:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Antes de una exposición portátil, clasifica a cada persona según lo que indica el concepto.",
        "help": "Quien tiene función o no puede salir permanece; los demás se alejan.",
        "feedback": {
          "correct": "Separaste a quien se aleja de quien permanece con protección: el protocolo del servicio define el blindaje para cada persona.",
          "incorrect": "Pregúntate por cada persona si tiene función o no puede salir: solo quienes permanecen necesitan protección."
        },
        "prompt": "Antes de una exposición portátil, clasifica a cada persona según lo que indica el concepto.",
        "categories": {
          "group:rtg-2026:m25:aula-05:i2:a": "Se aleja de la zona",
          "group:rtg-2026:m25:aula-05:i2:b": "Permanece, con protección"
        },
        "items": {
          "item:rtg-2026:m25:aula-05:i2:2": "Miembro del personal de paso sin función en el examen",
          "item:rtg-2026:m25:aula-05:i2:4": "Paciente de la cama vecina que no puede salir",
          "item:rtg-2026:m25:aula-05:i2:3": "Miembro del personal que debe quedar cerca de la cama",
          "item:rtg-2026:m25:aula-05:i2:1": "Familiar que está de visita con el paciente"
        }
      },
      "interaction:rtg-2026:m25:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los pasos del examen junto a la cama según lo enseñado en esta lección.",
        "help": "El aviso llega justo después de confirmar que nadie está en el haz.",
        "feedback": {
          "correct": "En orden: alejar a quien no tiene función, alinear, colimar, retroceder y solo entonces anunciar la exposición.",
          "incorrect": "Vuelve a leer el concepto: la verificación final y el aviso van al final, y la colimación ocurre antes de alejarte."
        },
        "prompt": "Ordena los pasos del examen junto a la cama según lo enseñado en esta lección.",
        "items": {
          "item:rtg-2026:m25:aula-05:i3:2": "Colocar el detector detrás del paciente y alinear el tubo",
          "item:rtg-2026:m25:aula-05:i3:1": "Pedir a visitantes y personal sin función que se alejen",
          "item:rtg-2026:m25:aula-05:i3:5": "Verificar que nadie esté en el haz y anunciar la exposición",
          "item:rtg-2026:m25:aula-05:i3:3": "Colimar el campo a la región solicitada",
          "item:rtg-2026:m25:aula-05:i3:4": "Alejarse del equipo y del haz con protección"
        }
      },
      "interaction:rtg-2026:m25:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Encuentra los riesgos: Toca todos los riesgos de seguridad que detectes junto a la cama en el momento de la exposición.",
        "help": "Busca a alguien de pie cerca del paciente sin necesidad o en la dirección hacia donde apunta el haz.",
        "feedback": {
          "correct": "Exacto: detectaste quién está demasiado cerca o en la trayectoria del haz y dejaste intacta la disposición adecuada.",
          "incorrect": "Revisa la escena: faltó señalar a alguien demasiado cerca o en la dirección del haz, o tocaste parte de la disposición adecuada."
        },
        "prompt": "Toca todos los riesgos de seguridad que detectes junto a la cama en el momento de la exposición.",
        "regions": {
          "region:rtg-2026:m25:aula-05:i4:1": {
            "label": "Tubo alineado con el detector",
            "explanation": "El tubo apunta a la región solicitada y al detector detrás del paciente: es la disposición esperada, no un riesgo."
          },
          "region:rtg-2026:m25:aula-05:i4:2": {
            "label": "Persona sin delantal en la cabecera",
            "explanation": "Esta persona está cerca del paciente sin protección, y las líneas discontinuas muestran que le llega radiación dispersa. Sin función, debe alejarse antes de exponer."
          },
          "region:rtg-2026:m25:aula-05:i4:3": {
            "label": "Operador con delantal tras el equipo",
            "explanation": "Lejos del equipo y del haz, con la protección exigida por el servicio, es donde debe estar el operador; unos 2 m es habitual según el protocolo."
          },
          "region:rtg-2026:m25:aula-05:i4:4": {
            "label": "Cama vecina en la dirección del haz",
            "explanation": "El paciente de la cama vecina no puede salir: pide apoyo al equipo para dar distancia, desviar el haz y usar barrera si lo exige el protocolo del servicio."
          },
          "region:rtg-2026:m25:aula-05:i4:5": {
            "label": "Detector detrás del paciente",
            "explanation": "El detector detrás del paciente, alineado con el tubo, forma parte de la disposición esperada y no es un riesgo."
          }
        }
      },
      "interaction:rtg-2026:m25:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: El Sr. Jorge está en la cama vecina junto con su hija. Conduce la conversación antes del examen del vecino.",
        "help": "Quien no puede salir y una visitante sin función reciben cuidados distintos.",
        "feedback": {
          "correct": "Exacto: explicaste cómo protegemos a quien no puede salir y pediste que la visitante sin función se alejara.",
          "incorrect": "Repasa la conversación: quien no puede salir se protege con apoyo del equipo, mientras que quien no tiene función se aleja."
        },
        "prompt": "El Sr. Jorge está en la cama vecina junto con su hija. Conduce la conversación antes del examen del vecino.",
        "name": "Sr. Jorge",
        "turns": {
          "turn:rtg-2026:m25:aula-05:i5:1": {
            "line": "Van a hacer una radiografía en la cama de al lado y no puedo salir de la mía. ¿Qué cambia para mí?",
            "options": {
              "option:rtg-2026:m25:aula-05:i5:1a": {
                "label": "No se preocupe, el haz nunca llega a la cama vecina en ningún caso.",
                "reply": "Ah, entonces supongo que no tengo que preocuparme por nada."
              },
              "option:rtg-2026:m25:aula-05:i5:1b": {
                "label": "Pido apoyo al equipo: desviamos el haz y usted queda lejos.",
                "reply": "Entiendo, entonces el equipo cuidará la posición del aparato."
              },
              "option:rtg-2026:m25:aula-05:i5:1c": {
                "label": "Usted recibirá la misma exposición que su vecino, sin ninguna diferencia.",
                "reply": "Eso me pone nervioso. ¿Qué hacemos ahora entonces?"
              }
            }
          },
          "turn:rtg-2026:m25:aula-05:i5:2": {
            "line": "Mi hija está sentada aquí conmigo. ¿Ella también tiene que salir?",
            "options": {
              "option:rtg-2026:m25:aula-05:i5:2a": {
                "label": "Sí, le pido que se aleje y le aviso al terminar.",
                "reply": "De acuerdo, ella esperará afuera hasta que usted nos avise."
              },
              "option:rtg-2026:m25:aula-05:i5:2b": {
                "label": "No, puede quedarse a su lado mientras le dé la espalda al equipo.",
                "reply": "Está bien, entonces se quedará aquí dándole la espalda al equipo."
              }
            }
          }
        }
      },
      "step:rtg-2026:m25:aula-05:fecho": {
        "kind": "presentation",
        "title": "De la cama al aviso",
        "body": "Ya organizas un examen portátil: alejas a quien no tiene función, proteges a quien no puede salir, alineas, colimas, retrocedes y anuncias antes de exponer.",
        "dialogue": {
          "lines": [
            {
              "text": "Sin sala blindada, tu rutina es tu barrera."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m25:aula-06": {
      "step:rtg-2026:m25:aula-06:abertura": {
        "kind": "presentation",
        "title": "Trauma: obtener la imagen sin mover",
        "body": "Hoy aprenderás a preparar la adquisición manteniendo el collarín y la tabla espinal en su lugar con el equipo al mando.",
        "dialogue": {
          "setting": "Sala de trauma simulada",
          "lines": [
            {
              "text": "Llegó un paciente de trauma sobre tabla espinal y con collarín cervical. El equipo médico coordina la atención."
            },
            {
              "text": "¿Ayudo a girar al paciente para que la imagen salga más nítida?"
            },
            {
              "text": "Antes de tocar nada, pregúntate quién toma esa decisión."
            },
            {
              "text": "¿Cuál es tu papel en esta escena, Duda?"
            }
          ]
        }
      },
      "step:rtg-2026:m25:aula-06:conceito": {
        "kind": "presentation",
        "title": "Mover el equipo, no al paciente",
        "body": "En trauma, el equipo médico coordina la atención y decide cuándo se puede mover al paciente. El collarín cervical y la tabla espinal permanecen en su lugar: no los retiras, y la imagen se adquiere a través de ellos. En lugar de girar al paciente, mueves el equipo: el tubo va de un lado con haz horizontal y el detector vertical va del otro, junto al hombro. El esquema muestra al paciente en decúbito supino en perspectiva: el collarín es el anillo claro alrededor del cuello y la tabla espinal está debajo. Antes de exponer, avisa en voz alta para que quien no sea indispensable se aleje.",
        "keyPoints": [
          "El equipo decide cuándo se puede mover al paciente.",
          "El collarín cervical y la tabla espinal permanecen en su lugar.",
          "Mueve el tubo y el detector, no al paciente."
        ]
      },
      "interaction:rtg-2026:m25:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la lección anterior. ¿Cómo se protege al paciente de una cama vecina que no puede salir?",
        "help": "Piensa en la dirección del haz y la distancia.",
        "feedback": {
          "correct": "Sí: se apunta el haz hacia otro lado y se mantiene la mayor distancia posible, con apoyo del equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la lección anterior. ¿Cómo se protege al paciente de una cama vecina que no puede salir?",
        "options": {
          "option:rtg-2026:m25:aula-06:i1:a": {
            "label": "Recibe un aviso y le da la espalda al tubo",
            "explanation": "Dar la espalda no es una medida de la lección; la protección se basa en la distancia y la dirección del haz."
          },
          "option:rtg-2026:m25:aula-06:i1:b": {
            "label": "El vecino sale solo de la habitación sin ayuda",
            "explanation": "Un paciente que no puede salir no se traslada solo; el cuidado se coordina con el equipo."
          },
          "option:rtg-2026:m25:aula-06:i1:c": {
            "label": "No cambia nada porque el haz es demasiado pequeño",
            "explanation": "Quien no puede salir sigue necesitando protección: desviar el haz y mantener la máxima distancia."
          },
          "option:rtg-2026:m25:aula-06:i1:d": {
            "label": "Desviar el haz y mantenerlo lo más lejos posible",
            "explanation": "Sí: se apunta el haz hacia otro lado y se mantiene la mayor distancia posible, con apoyo del equipo."
          }
        }
      },
      "interaction:rtg-2026:m25:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: En el esquema, el paciente está en decúbito supino sobre una tabla espinal con collarín cervical. Toca la parte que recibe el haz horizontal tras cruzar el cuello.",
        "help": "El haz sale del tubo; mira qué lo capta en el lado opuesto.",
        "feedback": {
          "correct": "Sí: el detector vertical queda en el lado opuesto al tubo y recibe el haz horizontal.",
          "incorrect": "Esa parte no recibe el haz después del cuello: busca el elemento vertical al otro lado del paciente."
        },
        "prompt": "En el esquema, el paciente está en decúbito supino sobre una tabla espinal con collarín cervical. Toca la parte que recibe el haz horizontal tras cruzar el cuello.",
        "regions": {
          "region:rtg-2026:m25:aula-06:i2:1": "Collarín cervical",
          "region:rtg-2026:m25:aula-06:i2:2": "Tubo de rayos X",
          "region:rtg-2026:m25:aula-06:i2:3": "Haz horizontal",
          "region:rtg-2026:m25:aula-06:i2:4": "Detector vertical"
        }
      },
      "interaction:rtg-2026:m25:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada elemento de la disposición en trauma con lo que sucede con él.",
        "help": "¿Qué elementos permanecen inmóviles y cuáles se mueven?",
        "feedback": {
          "correct": "Relacionaste cada parte con su función: el paciente permanece quieto mientras se mueve el equipo.",
          "incorrect": "Vuelve a leer el concepto: collarín y tabla espinal permanecen en su lugar, mientras el tubo y el detector se ajustan."
        },
        "prompt": "Relaciona cada elemento de la disposición en trauma con lo que sucede con él.",
        "pairs": {
          "pair:rtg-2026:m25:aula-06:i3:1": {
            "left": "Collarín cervical",
            "right": "Permanece en su lugar hasta que el equipo decida"
          },
          "pair:rtg-2026:m25:aula-06:i3:2": {
            "left": "Tabla espinal",
            "right": "Se mantiene debajo del paciente durante la adquisición"
          },
          "pair:rtg-2026:m25:aula-06:i3:3": {
            "left": "Tubo de rayos X",
            "right": "Se ubica a un lado con haz horizontal"
          },
          "pair:rtg-2026:m25:aula-06:i3:4": {
            "left": "Detector vertical",
            "right": "Se coloca en el lado opuesto para recibir el haz"
          }
        }
      },
      "interaction:rtg-2026:m25:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda está nerviosa en la sala de trauma. Conduce la conversación con cuidado.",
        "help": "En trauma, el equipo médico decide si se mueve al paciente.",
        "feedback": {
          "correct": "Exacto: el collarín y el movimiento del paciente corresponden al equipo, mientras tú ajustas el equipamiento y avisas antes de exponer.",
          "incorrect": "Repasa los tres puntos: retirar el collarín, mover al paciente y coordinar el aviso se manejan con el equipo, nunca improvisando solo."
        },
        "prompt": "Duda está nerviosa en la sala de trauma. Conduce la conversación con cuidado.",
        "turns": {
          "turn:rtg-2026:m25:aula-06:i4:1": {
            "line": "El paciente lleva collarín y la imagen podría verse más clara sin él. ¿Se lo quito?",
            "options": {
              "option:rtg-2026:m25:aula-06:i4:1a": {
                "label": "Quítalo solo un momento y vuélvelo a poner antes de exponer.",
                "reply": "Bien, lo quitaré rápido y enseguida se lo vuelvo a colocar."
              },
              "option:rtg-2026:m25:aula-06:i4:1b": {
                "label": "No: el collarín se queda, y el equipo decide sobre él.",
                "reply": "Entendido, el collarín se queda donde está."
              },
              "option:rtg-2026:m25:aula-06:i4:1c": {
                "label": "Aflójalo solo un poco para que el cuello se distinga con mayor claridad.",
                "reply": "De acuerdo, entonces lo aflojaré apenas un poquito."
              }
            }
          },
          "turn:rtg-2026:m25:aula-06:i4:2": {
            "line": "¿Y si su postura estorba para poner el detector? ¿Giro un poco al paciente?",
            "options": {
              "option:rtg-2026:m25:aula-06:i4:2a": {
                "label": "Gíralo despacio, solo un poco, y que el equipo revise luego para ahorrar tiempo.",
                "reply": "Está bien, entonces lo giraré despacio."
              },
              "option:rtg-2026:m25:aula-06:i4:2b": {
                "label": "Pídele al paciente que acomode su propia postura si siente que puede moverse.",
                "reply": "Bueno, entonces le pediré que se acomode un poco."
              },
              "option:rtg-2026:m25:aula-06:i4:2c": {
                "label": "No lo giramos: avisamos al equipo y movemos tubo y detector.",
                "reply": "De acuerdo, aviso al equipo y muevo el equipamiento."
              }
            }
          },
          "turn:rtg-2026:m25:aula-06:i4:3": {
            "line": "Y justo antes de exponer, ¿qué hacemos?",
            "options": {
              "option:rtg-2026:m25:aula-06:i4:3a": {
                "label": "Avisamos en voz alta para que se aleje quien no sea necesario.",
                "reply": "De acuerdo, lo anunciaré en voz alta para toda la sala."
              },
              "option:rtg-2026:m25:aula-06:i4:3b": {
                "label": "Exponemos de inmediato porque el equipo ya está alrededor de la camilla.",
                "reply": "Entonces expondré ahora mismo."
              },
              "option:rtg-2026:m25:aula-06:i4:3c": {
                "label": "Esperamos silencio absoluto en toda la sala sin avisar a nadie más.",
                "reply": "Bueno, entonces esperaré a que todos guarden silencio."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m25:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada acción de la sala de trauma: ¿te corresponde en simulación supervisada o corresponde al equipo?",
        "help": "Las decisiones sobre el cuerpo del paciente no corresponden al estudiante.",
        "feedback": {
          "correct": "Separaste las acciones que preparan la imagen de las decisiones sobre mover al paciente.",
          "incorrect": "Pregúntate por cada acción si prepara el equipo o toma una decisión sobre el cuerpo del paciente."
        },
        "prompt": "Clasifica cada acción de la sala de trauma: ¿te corresponde en simulación supervisada o corresponde al equipo?",
        "categories": {
          "group:rtg-2026:m25:aula-06:i5:a": "Rol del estudiante",
          "group:rtg-2026:m25:aula-06:i5:b": "Rol del equipo"
        },
        "items": {
          "item:rtg-2026:m25:aula-06:i5:1": "Avisar en voz alta antes de la exposición",
          "item:rtg-2026:m25:aula-06:i5:3": "Retirar el collarín cervical",
          "item:rtg-2026:m25:aula-06:i5:4": "Decidir cuándo se puede mover al paciente",
          "item:rtg-2026:m25:aula-06:i5:2": "Preparar tubo y detector manteniendo quieto al paciente"
        }
      },
      "step:rtg-2026:m25:aula-06:fecho": {
        "kind": "presentation",
        "title": "Imagen sin mover",
        "body": "Ya preparas una disposición con haz horizontal sin mover al paciente, mantienes collarín y tabla espinal en su lugar y avisas antes de exponer con el equipo al mando.",
        "dialogue": {
          "lines": [
            {
              "text": "En trauma, el paciente permanece quieto y el equipo lleva el mando."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m25:aula-01:c1": {
      "prompt": "¿Qué hueso forma la parte posterior de la bóveda craneal en vista lateral?",
      "options": {
        "option:rtg-2026:m25:aula-01:c1:a": "El occipital",
        "option:rtg-2026:m25:aula-01:c1:b": "El frontal",
        "option:rtg-2026:m25:aula-01:c1:c": "El cigomático",
        "option:rtg-2026:m25:aula-01:c1:d": "La mandíbula"
      },
      "feedback": {
        "correct": "Sí: el hueso occipital cierra la bóveda craneal en la parte posterior.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m25:aula-01:c2": {
      "prompt": "¿Cuál de estos huesos pertenece a la cara?",
      "options": {
        "option:rtg-2026:m25:aula-01:c2:a": "El temporal",
        "option:rtg-2026:m25:aula-01:c2:b": "El maxilar",
        "option:rtg-2026:m25:aula-01:c2:c": "El esfenoides",
        "option:rtg-2026:m25:aula-01:c2:d": "El parietal"
      },
      "feedback": {
        "correct": "Sí: el maxilar sostiene los dientes superiores y pertenece a los huesos faciales.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m25:aula-02:c1": {
      "prompt": "¿Qué línea va del canto externo del ojo al centro del meato acústico externo?",
      "options": {
        "option:rtg-2026:m25:aula-02:c1:a": "La línea interpupilar",
        "option:rtg-2026:m25:aula-02:c1:b": "La línea infraorbitomeatal",
        "option:rtg-2026:m25:aula-02:c1:c": "La línea orbitomeatal",
        "option:rtg-2026:m25:aula-02:c1:d": "El plano sagital medio"
      },
      "feedback": {
        "correct": "Sí: parte del canto externo del ojo y llega al meato acústico externo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m25:aula-02:c2": {
      "prompt": "¿Qué referencia conecta ambas pupilas?",
      "options": {
        "option:rtg-2026:m25:aula-02:c2:a": "La línea orbitomeatal",
        "option:rtg-2026:m25:aula-02:c2:b": "El plano sagital medio",
        "option:rtg-2026:m25:aula-02:c2:c": "La línea infraorbitomeatal",
        "option:rtg-2026:m25:aula-02:c2:d": "La línea interpupilar"
      },
      "feedback": {
        "correct": "Sí: la línea interpupilar conecta ambas pupilas.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m25:aula-03:c1": {
      "prompt": "Una radiografía de cráneo muestra ambas mitades superpuestas y la cara vuelta hacia un lado. ¿Qué proyección sugiere?",
      "options": {
        "option:rtg-2026:m25:aula-03:c1:a": "Frontal, proyección PA",
        "option:rtg-2026:m25:aula-03:c1:b": "Lateral, de lado a lado",
        "option:rtg-2026:m25:aula-03:c1:c": "Frontal, con la cabeza rotada",
        "option:rtg-2026:m25:aula-03:c1:d": "Imposible saberlo sin etiqueta"
      },
      "feedback": {
        "correct": "Sí: las mitades superpuestas y la cara vuelta hacia un lado sugieren una proyección lateral.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m25:aula-03:c2": {
      "prompt": "En la descripción de una lateral, los techos de las órbitas aparecen separados, uno sobre otro. ¿Qué indica esto?",
      "options": {
        "option:rtg-2026:m25:aula-03:c2:a": "Ausencia de rotación de la cabeza",
        "option:rtg-2026:m25:aula-03:c2:b": "Cabeza rotada",
        "option:rtg-2026:m25:aula-03:c2:c": "Cabeza inclinada",
        "option:rtg-2026:m25:aula-03:c2:d": "Ausencia de inclinación de la cabeza"
      },
      "feedback": {
        "correct": "Sí: los techos de las órbitas fuera de superposición indican inclinación de la cabeza.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m25:aula-04:c1": {
      "prompt": "¿Qué grupo de senos se ubica dentro del hueso frontal, sobre las cejas?",
      "options": {
        "option:rtg-2026:m25:aula-04:c1:a": "Los senos etmoidales",
        "option:rtg-2026:m25:aula-04:c1:b": "Los senos maxilares",
        "option:rtg-2026:m25:aula-04:c1:c": "El seno esfenoidal",
        "option:rtg-2026:m25:aula-04:c1:d": "El seno frontal"
      },
      "feedback": {
        "correct": "Sí: el seno frontal se aloja dentro del hueso frontal.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m25:aula-04:c2": {
      "prompt": "¿De qué estructura es cavidad ósea la órbita?",
      "options": {
        "option:rtg-2026:m25:aula-04:c2:a": "Del ojo",
        "option:rtg-2026:m25:aula-04:c2:b": "Del oído",
        "option:rtg-2026:m25:aula-04:c2:c": "De la nariz",
        "option:rtg-2026:m25:aula-04:c2:d": "De la lengua"
      },
      "feedback": {
        "correct": "Sí: la órbita es la cavidad ósea que aloja el ojo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m25:aula-05:c1": {
      "prompt": "Antes de exponer junto a la cama, ¿cuál es tu última verificación?",
      "options": {
        "option:rtg-2026:m25:aula-05:c1:a": "Que el campo esté abierto lo más amplio posible",
        "option:rtg-2026:m25:aula-05:c1:b": "Que el detector siga dentro de su funda de transporte",
        "option:rtg-2026:m25:aula-05:c1:c": "Que nadie esté en el haz y anunciar la exposición",
        "option:rtg-2026:m25:aula-05:c1:d": "Que los visitantes estén reunidos alrededor de la cama"
      },
      "feedback": {
        "correct": "Sí: la última verificación es confirmar que el haz esté libre y luego hacer el aviso.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m25:aula-05:c2": {
      "prompt": "¿Dónde se ubica el operador durante una exposición portátil?",
      "options": {
        "option:rtg-2026:m25:aula-05:c2:a": "Lejos del equipo y fuera del haz",
        "option:rtg-2026:m25:aula-05:c2:b": "Justo junto al tubo para ver el campo de cerca",
        "option:rtg-2026:m25:aula-05:c2:c": "Detrás del detector para sostenerlo firme en su lugar",
        "option:rtg-2026:m25:aula-05:c2:d": "Junto a la cama con una mano en el hombro del paciente"
      },
      "feedback": {
        "correct": "Sí: lejos del equipo y fuera del haz, con la protección y la distancia definidas por el protocolo del servicio.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m25:aula-06:c1": {
      "prompt": "En un examen de trauma con collarín cervical y tabla espinal, ¿qué haces con el collarín?",
      "options": {
        "option:rtg-2026:m25:aula-06:c1:a": "Lo retiras solo durante la exposición y lo recolocas",
        "option:rtg-2026:m25:aula-06:c1:b": "Lo dejas puesto; el equipo decide si se retira",
        "option:rtg-2026:m25:aula-06:c1:c": "Lo aflojas para que la imagen salga más nítida",
        "option:rtg-2026:m25:aula-06:c1:d": "Lo retiras si el paciente parece tranquilo"
      },
      "feedback": {
        "correct": "Sí: el collarín permanece en su lugar y el equipo decide cuándo puede retirarse.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m25:aula-06:c2": {
      "prompt": "Para adquirir la imagen sin girar al paciente, ¿cómo se dispone el equipo?",
      "options": {
        "option:rtg-2026:m25:aula-06:c2:a": "Paciente de lado, tubo arriba y detector bajo la tabla",
        "option:rtg-2026:m25:aula-06:c2:b": "Tubo arriba y detector vertical junto a la cabeza",
        "option:rtg-2026:m25:aula-06:c2:c": "Paciente de pie con el detector detrás de la espalda",
        "option:rtg-2026:m25:aula-06:c2:d": "Tubo a un lado en horizontal y detector vertical al otro"
      },
      "feedback": {
        "correct": "Sí: el equipamiento se acomoda alrededor del paciente inmóvil.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m25:aula-01": {
      "hook": "Completa la frase: el hueso que forma la frente es el...",
      "guided": {
        "prompt": "¿Qué hueso forma la frente?",
        "options": {
          "option:rtg-2026:m25:aula-01:rg:a": "El occipital",
          "option:rtg-2026:m25:aula-01:rg:b": "El temporal",
          "option:rtg-2026:m25:aula-01:rg:c": "El maxilar",
          "option:rtg-2026:m25:aula-01:rg:d": "El frontal"
        },
        "feedback": {
          "correct": "Sí: el hueso frontal forma la frente en la parte anterior de la bóveda craneal.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Caio retira la mandíbula del modelo de cráneo. ¿Qué hueso sigue sosteniendo los dientes que quedan?",
        "options": {
          "option:rtg-2026:m25:aula-01:rt:a": "El frontal",
          "option:rtg-2026:m25:aula-01:rt:b": "El maxilar",
          "option:rtg-2026:m25:aula-01:rt:c": "El cigomático",
          "option:rtg-2026:m25:aula-01:rt:d": "El parietal"
        },
        "feedback": {
          "correct": "Sí: sin la mandíbula, quedan los dientes superiores sujetos en el maxilar.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m25:aula-02": {
      "hook": "Completa la frase: el plano que divide la cabeza en derecha e izquierda es el...",
      "guided": {
        "prompt": "¿Qué plano divide la cabeza en mitad derecha y mitad izquierda?",
        "options": {
          "option:rtg-2026:m25:aula-02:rg:a": "El plano sagital medio",
          "option:rtg-2026:m25:aula-02:rg:b": "El plano coronal",
          "option:rtg-2026:m25:aula-02:rg:c": "El plano axial",
          "option:rtg-2026:m25:aula-02:rg:d": "La línea interpupilar"
        },
        "feedback": {
          "correct": "Sí: el plano sagital medio separa derecha e izquierda.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Caio describe una línea que parte del borde orbitario inferior y llega al meato. ¿Qué línea está nombrando?",
        "options": {
          "option:rtg-2026:m25:aula-02:rt:a": "La línea orbitomeatal",
          "option:rtg-2026:m25:aula-02:rt:b": "La línea interpupilar",
          "option:rtg-2026:m25:aula-02:rt:c": "La línea infraorbitomeatal",
          "option:rtg-2026:m25:aula-02:rt:d": "El plano sagital medio"
        },
        "feedback": {
          "correct": "Sí: la línea infraorbitomeatal parte del borde orbitario inferior.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m25:aula-03": {
      "hook": "Completa la frase: los techos de las órbitas superpuestos indican...",
      "guided": {
        "prompt": "En la descripción de una lateral, los techos de las órbitas están superpuestos. ¿Qué indica esto?",
        "options": {
          "option:rtg-2026:m25:aula-03:rg:a": "Cabeza sin rotación",
          "option:rtg-2026:m25:aula-03:rg:b": "Cabeza sin inclinación",
          "option:rtg-2026:m25:aula-03:rg:c": "Cabeza rotada",
          "option:rtg-2026:m25:aula-03:rg:d": "Cabeza flexionada"
        },
        "feedback": {
          "correct": "Sí: los techos de las órbitas superpuestos indican ausencia de inclinación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "La descripción de una imagen dice: línea media centrada y ambas órbitas simétricas. ¿Qué proyección sugiere?",
        "options": {
          "option:rtg-2026:m25:aula-03:rt:a": "Frontal, proyección PA",
          "option:rtg-2026:m25:aula-03:rt:b": "Lateral, con la cara de costado",
          "option:rtg-2026:m25:aula-03:rt:c": "Lateral, con inclinación de la cabeza",
          "option:rtg-2026:m25:aula-03:rt:d": "Lateral, con rotación de la cabeza"
        },
        "feedback": {
          "correct": "Sí: una línea media centrada y mitades simétricas sugieren una proyección frontal.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m25:aula-04": {
      "hook": "Completa la frase: el seno que está detrás de los ojos, en la línea media, se aloja dentro del hueso...",
      "guided": {
        "prompt": "¿Dentro de qué hueso se aloja el seno esfenoidal?",
        "options": {
          "option:rtg-2026:m25:aula-04:rg:a": "Del frontal",
          "option:rtg-2026:m25:aula-04:rg:b": "Del etmoides",
          "option:rtg-2026:m25:aula-04:rg:c": "Del esfenoides",
          "option:rtg-2026:m25:aula-04:rg:d": "Del maxilar"
        },
        "feedback": {
          "correct": "Sí: el seno esfenoidal se aloja dentro del cuerpo del esfenoides.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En el diagrama frontal, las pequeñas celdillas alineadas entre ambas órbitas junto a la línea media pertenecen a ¿qué grupo?",
        "options": {
          "option:rtg-2026:m25:aula-04:rt:a": "Etmoidal",
          "option:rtg-2026:m25:aula-04:rt:b": "Frontal",
          "option:rtg-2026:m25:aula-04:rt:c": "Maxilar",
          "option:rtg-2026:m25:aula-04:rt:d": "Esfenoidal"
        },
        "feedback": {
          "correct": "Sí: las pequeñas celdillas alineadas junto a la línea media son los senos etmoidales.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m25:aula-05": {
      "hook": "Completa la frase: quien no necesita quedarse cerca de la cama...",
      "guided": {
        "prompt": "¿Qué les pides a los visitantes antes de exponer junto a la cama?",
        "options": {
          "option:rtg-2026:m25:aula-05:rg:a": "Que sostengan el detector firme en su lugar",
          "option:rtg-2026:m25:aula-05:rg:b": "Que se alejen de la zona durante la exposición",
          "option:rtg-2026:m25:aula-05:rg:c": "Que se ubiquen junto al tubo de rayos X",
          "option:rtg-2026:m25:aula-05:rg:d": "Que se coloquen directamente detrás del detector"
        },
        "feedback": {
          "correct": "Sí: toda persona sin función se aleja de la zona durante la exposición.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un paciente de la cama vecina no puede salir. ¿Qué debe hacer el estudiante?",
        "options": {
          "option:rtg-2026:m25:aula-05:rt:a": "Nada, porque un paciente vecino no corre ningún riesgo",
          "option:rtg-2026:m25:aula-05:rt:b": "Pedirle que se dé la vuelta dando la espalda al tubo",
          "option:rtg-2026:m25:aula-05:rt:c": "Apresurar la exposición sin avisar al personal de la unidad",
          "option:rtg-2026:m25:aula-05:rt:d": "Pedir apoyo al equipo: desviar el haz y dar distancia"
        },
        "feedback": {
          "correct": "Sí: se desvía el haz, se da la mayor distancia posible y el equipo decide cualquier barrera adicional.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m25:aula-06": {
      "hook": "Completa la frase: quienes deciden cuándo puede moverse un paciente de trauma son...",
      "guided": {
        "prompt": "¿Quién decide cuándo se puede mover a un paciente de trauma?",
        "options": {
          "option:rtg-2026:m25:aula-06:rg:a": "El estudiante, si el paciente parece estable",
          "option:rtg-2026:m25:aula-06:rg:b": "El propio paciente, si dice que puede hacerlo",
          "option:rtg-2026:m25:aula-06:rg:c": "El equipo médico que coordina la atención",
          "option:rtg-2026:m25:aula-06:rg:d": "Quien esté más cerca de la tabla espinal"
        },
        "feedback": {
          "correct": "Sí: el equipo médico decide cuándo puede moverse al paciente.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "El detector vertical está frente al tubo, pero la alineación quedó un poco desviada. ¿Qué mueves?",
        "options": {
          "option:rtg-2026:m25:aula-06:rt:a": "El equipo, no al paciente",
          "option:rtg-2026:m25:aula-06:rt:b": "Al paciente, solo un poco",
          "option:rtg-2026:m25:aula-06:rt:c": "El collarín, para enderezar la cabeza",
          "option:rtg-2026:m25:aula-06:rt:d": "La tabla espinal, para mejorar la alineación"
        },
        "feedback": {
          "correct": "Sí: ajustas el equipamiento manteniendo quieto al paciente.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
