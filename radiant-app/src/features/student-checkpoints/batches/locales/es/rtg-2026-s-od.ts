// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_S_OD_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:s-od",
  "unitId": "unit:rtg-2026:s-od",
  "contentVersion": "rtg-2026-s-od-v1",
  "locale": "es",
  "materialSha256": "b7caebad52e274ad9eddd9ee689bb475532dc69d826537330928fb925447db7c",
  "presentation": {
    "title": "Radiografía dental",
    "description": "Dientes y arcadas, equipos, radiografía dental intraoral, imagen panorámica, tomografía computarizada de haz cónico y protección radiológica dentro del alcance de quien está en formación.",
    "unitTitle": "Radiografía dental",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Radiografía dental."
    }
  },
  "activities": {
    "activity:rtg-2026:s-od:aula-01": {
      "step:rtg-2026:s-od:aula-01:abertura": {
        "kind": "presentation",
        "title": "Dientes y arcadas en la imagen",
        "body": "Hoy aprenderás a nombrar los grupos dentarios y las estructuras de soporte en una descripción de imagen.",
        "dialogue": {
          "setting": "Sala simulada de radiografía dental",
          "lines": [
            {
              "text": "Pedí ver una radiografía dental y solo vi manchas claras y oscuras. ¿Por dónde empiezo?"
            },
            {
              "text": "Por el vocabulario. Sin los nombres no puedes describir nada."
            },
            {
              "text": "Y describir es lo que hacemos. Decir lo que está ahí, sin inventar una historia."
            }
          ]
        }
      },
      "step:rtg-2026:s-od:aula-01:conceito": {
        "kind": "presentation",
        "title": "Nombres que organizan una descripción",
        "body": "Cada diente tiene una corona y una raíz. La punta de la raíz es el ápice, y el hueso que rodea la raíz sostiene el diente. La arcada superior pertenece al maxilar; la inferior, a la mandíbula. Adelante están los incisivos; en las esquinas de la boca, los caninos. Detrás de los caninos vienen los premolares y, al fondo de la boca, los molares. En la imagen describimos lo que aparece: qué grupo, qué arcada y qué lado del paciente. Decir qué significa para la salud de la persona no es papel de quien opera el equipo.",
        "keyPoints": [
          "El ápice es la punta de la raíz; el hueso que la rodea sostiene el diente.",
          "De adelante hacia atrás: incisivos, caninos, premolares y molares.",
          "Describe la imagen indicando el lado del paciente, sin interpretar."
        ]
      },
      "interaction:rtg-2026:s-od:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección de colimación (M06.04) viste qué hace la colimación. ¿Qué opción describe ese ajuste?",
        "help": "Colimar es limitar. ¿Limitar qué?",
        "feedback": {
          "correct": "Sí: la colimación limita el haz a la región de interés, y la dosis acompaña ese ajuste.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección de colimación (M06.04) viste qué hace la colimación. ¿Qué opción describe ese ajuste?",
        "options": {
          "option:rtg-2026:s-od:aula-01:i1:a": {
            "label": "Restringir el haz al área de interés.",
            "explanation": "Sí: la colimación limita el haz a la región de interés, y la dosis acompaña ese ajuste."
          },
          "option:rtg-2026:s-od:aula-01:i1:b": {
            "label": "Ampliar el haz para cubrir toda la cara.",
            "explanation": "Eso es lo opuesto a colimar. Repasa qué hace el ajuste sobre el área irradiada."
          },
          "option:rtg-2026:s-od:aula-01:i1:c": {
            "label": "Cambiar el receptor por otro más lento.",
            "explanation": "El receptor es otra pieza del sistema. La colimación actúa sobre el haz."
          },
          "option:rtg-2026:s-od:aula-01:i1:d": {
            "label": "Pedir al paciente que permanezca quieto.",
            "explanation": "Permanecer quieto ayuda a la nitidez, pero no es colimación. Piensa en el tamaño del haz."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada estructura con su descripción.",
        "help": "Dos de las estructuras son huesos. ¿Cuál está arriba?",
        "feedback": {
          "correct": "Asociaste cada nombre con su lugar, desde la raíz hasta las arcadas.",
          "incorrect": "Revisa de nuevo: ve de abajo hacia arriba, desde la punta de la raíz hasta los huesos de ambas arcadas."
        },
        "prompt": "Asocia cada estructura con su descripción.",
        "pairs": {
          "pair:rtg-2026:s-od:aula-01:i2:1": {
            "left": "Ápice",
            "right": "Punta de la raíz del diente"
          },
          "pair:rtg-2026:s-od:aula-01:i2:2": {
            "left": "Raíz",
            "right": "Parte del diente que queda dentro del hueso"
          },
          "pair:rtg-2026:s-od:aula-01:i2:3": {
            "left": "Mandíbula",
            "right": "Hueso de la arcada inferior"
          },
          "pair:rtg-2026:s-od:aula-01:i2:4": {
            "left": "Maxilar",
            "right": "Hueso de la arcada superior"
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la frase con palabras del banco.",
        "help": "¿Dónde termina la raíz? ¿Y qué hueso está abajo?",
        "feedback": {
          "correct": "El ápice es la punta de la raíz, y la mandíbula es el hueso inferior.",
          "incorrect": "Relee el concepto: una palabra nombra la punta de la raíz y la otra, el hueso de la arcada inferior. El maxilar es el superior."
        },
        "prompt": "Completa la frase con palabras del banco.",
        "segments": [
          "La punta de la raíz se llama ",
          ", y el hueso de la arcada inferior es la ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:s-od:aula-01:i3:4": "maxilar",
          "token:rtg-2026:s-od:aula-01:i3:6": "ligamento",
          "token:rtg-2026:s-od:aula-01:i3:3": "pulpa",
          "token:rtg-2026:s-od:aula-01:i3:2": "mandíbula",
          "token:rtg-2026:s-od:aula-01:i3:1": "ápice",
          "token:rtg-2026:s-od:aula-01:i3:5": "corona"
        }
      },
      "interaction:rtg-2026:s-od:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Una descripción simulada menciona los dientes detrás de los caninos en el lado derecho del paciente. ¿Qué grupos incluye?",
        "help": "Piensa en el orden de los grupos, de adelante hacia el fondo de la boca.",
        "feedback": {
          "correct": "Sí: detrás de los caninos vienen los premolares y, al fondo, los molares.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Una descripción simulada menciona los dientes detrás de los caninos en el lado derecho del paciente. ¿Qué grupos incluye?",
        "options": {
          "option:rtg-2026:s-od:aula-01:i4:a": {
            "label": "Solo los incisivos.",
            "explanation": "Los incisivos están adelante, antes de los caninos. Repasa el orden de los grupos."
          },
          "option:rtg-2026:s-od:aula-01:i4:b": {
            "label": "Premolares y molares.",
            "explanation": "Sí: detrás de los caninos vienen los premolares y, al fondo, los molares."
          },
          "option:rtg-2026:s-od:aula-01:i4:c": {
            "label": "Incisivos y premolares.",
            "explanation": "Los premolares están detrás de los caninos, pero los incisivos están adelante. Revisa de nuevo."
          },
          "option:rtg-2026:s-od:aula-01:i4:d": {
            "label": "Solo los ápices de los dientes.",
            "explanation": "El ápice es parte de un diente, no un grupo dentario. Busca los grupos."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: En una imagen ficticia hay un área oscura junto al ápice de un molar inferior del lado izquierdo del paciente. ¿Qué frase solo describe?",
        "help": "Describir es decir dónde y cómo aparece algo, no por qué.",
        "feedback": {
          "correct": "Describiste ubicación y aspecto sin sacar ninguna conclusión.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En una imagen ficticia hay un área oscura junto al ápice de un molar inferior del lado izquierdo del paciente. ¿Qué frase solo describe?",
        "context": "En la simulación, Lia muestra una imagen ficticia y te pide describirla en voz alta para practicar el vocabulario.",
        "options": {
          "option:rtg-2026:s-od:aula-01:i5:a": {
            "label": "El molar inferior izquierdo del paciente tiene una infección.",
            "explanation": "Eso es un diagnóstico y no te corresponde. Describe lo que ves."
          },
          "option:rtg-2026:s-od:aula-01:i5:b": {
            "label": "Este diente necesita un tratamiento de conducto ahora.",
            "explanation": "Indicar tratamiento no es función del operador. Vuelve a describir ubicación y aspecto."
          },
          "option:rtg-2026:s-od:aula-01:i5:c": {
            "label": "Este diente debe extraerse hoy mismo.",
            "explanation": "Decidir la conducta clínica no es tu papel. Revisa qué incluye una descripción."
          },
          "option:rtg-2026:s-od:aula-01:i5:d": {
            "label": "Área oscura junto al ápice del molar, lado izquierdo.",
            "explanation": "Describiste ubicación y aspecto sin sacar ninguna conclusión."
          }
        }
      },
      "step:rtg-2026:s-od:aula-01:fecho": {
        "kind": "presentation",
        "title": "Describir con los nombres correctos",
        "body": "Ahora nombras ápice, raíz, mandíbula y maxilar, ordenas los grupos dentarios de adelante hacia atrás y describes sin interpretar. Interpretar la imagen corresponde a quien tiene esa responsabilidad.",
        "dialogue": {
          "lines": [
            {
              "text": "El nombre correcto, el lado del paciente y ninguna conclusión. Eso ya es una buena descripción."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-od:aula-02": {
      "step:rtg-2026:s-od:aula-02:abertura": {
        "kind": "presentation",
        "title": "Equipos de imagen dental",
        "body": "Hoy aprenderás a distinguir los equipos intraoral, panorámico y de haz cónico por lo que produce cada uno.",
        "dialogue": {
          "setting": "Sala simulada de radiografía dental",
          "lines": [
            {
              "text": "Aquí hay tres equipos y todos son para odontología. ¿Por qué no usan siempre el mismo?"
            },
            {
              "text": "Porque cada uno entrega una imagen distinta. Cuidado: el servicio indica el examen, no nosotros."
            },
            {
              "text": "Entonces separemos qué produce cada equipo."
            }
          ]
        }
      },
      "step:rtg-2026:s-od:aula-02:conceito": {
        "kind": "presentation",
        "title": "Tres equipos, tres imágenes",
        "body": "El equipo intraoral usa un receptor dentro de la boca y muestra pocos dientes con detalle. El equipo panorámico es extraoral: gira alrededor de la cabeza y registra los dientes y los maxilares en una imagen plana. La tomografía computarizada de haz cónico (CBCT) produce una imagen tridimensional de la mandíbula y las estructuras faciales, usada en cirugía oral, ortodoncia y endodoncia. Qué equipo usar en cada paciente es decisión del servicio, no del estudiante.",
        "keyPoints": [
          "Intraoral: pocos dientes, con detalle.",
          "Panorámico: dientes y maxilares en una imagen plana.",
          "Haz cónico: una imagen tridimensional."
        ]
      },
      "interaction:rtg-2026:s-od:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección de geometría (M06.01) viste las partes del sistema. ¿Qué parte recibe la radiación que atraviesa al paciente y forma la imagen?",
        "help": "Piensa en qué queda del lado opuesto al haz.",
        "feedback": {
          "correct": "Sí: el receptor registra la radiación que atravesó al paciente.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección de geometría (M06.01) viste las partes del sistema. ¿Qué parte recibe la radiación que atraviesa al paciente y forma la imagen?",
        "options": {
          "option:rtg-2026:s-od:aula-02:i1:a": {
            "label": "El receptor de imagen.",
            "explanation": "Sí: el receptor registra la radiación que atravesó al paciente."
          },
          "option:rtg-2026:s-od:aula-02:i1:b": {
            "label": "El colimador.",
            "explanation": "El colimador limita el haz antes de llegar al paciente. El receptor está del otro lado."
          },
          "option:rtg-2026:s-od:aula-02:i1:c": {
            "label": "El cabezal del equipo.",
            "explanation": "El cabezal produce y emite el haz. No registra la imagen."
          },
          "option:rtg-2026:s-od:aula-02:i1:d": {
            "label": "El delantal plomado.",
            "explanation": "El delantal es protección, no captura de imagen. Repasa las partes del sistema."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada característica según el equipo que describe.",
        "help": "¿Qué equipo entrega un volumen en lugar de una imagen plana?",
        "feedback": {
          "correct": "Cada característica quedó con el equipo que la produce.",
          "incorrect": "Pregúntate sobre cada elemento: ¿la imagen es pequeña y detallada, plana y amplia o tridimensional?"
        },
        "prompt": "Clasifica cada característica según el equipo que describe.",
        "categories": {
          "group:rtg-2026:s-od:aula-02:i2:a": "Intraoral",
          "group:rtg-2026:s-od:aula-02:i2:b": "Panorámico",
          "group:rtg-2026:s-od:aula-02:i2:c": "Haz cónico"
        },
        "items": {
          "item:rtg-2026:s-od:aula-02:i2:2": "Muestra pocos dientes con detalle",
          "item:rtg-2026:s-od:aula-02:i2:5": "Imagen tridimensional de la cara",
          "item:rtg-2026:s-od:aula-02:i2:1": "Receptor dentro de la boca",
          "item:rtg-2026:s-od:aula-02:i2:4": "Gira alrededor de la cabeza, fuera de la boca",
          "item:rtg-2026:s-od:aula-02:i2:6": "Entrega un volumen en lugar de una imagen plana",
          "item:rtg-2026:s-od:aula-02:i2:3": "Imagen plana de dientes y maxilares juntos"
        }
      },
      "interaction:rtg-2026:s-od:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Una solicitud simulada pide una imagen tridimensional de la mandíbula y la cara. ¿Qué equipo produce este tipo de imagen?",
        "help": "Busca la palabra tridimensional.",
        "feedback": {
          "correct": "Sí: es el equipo que produce una imagen tridimensional.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Una solicitud simulada pide una imagen tridimensional de la mandíbula y la cara. ¿Qué equipo produce este tipo de imagen?",
        "options": {
          "option:rtg-2026:s-od:aula-02:i3:a": {
            "label": "El equipo intraoral.",
            "explanation": "El equipo intraoral muestra pocos dientes en una imagen plana. Revisa qué produce cada uno."
          },
          "option:rtg-2026:s-od:aula-02:i3:b": {
            "label": "El equipo panorámico.",
            "explanation": "El equipo panorámico hace una imagen amplia y plana. Busca el equipo que entrega un volumen."
          },
          "option:rtg-2026:s-od:aula-02:i3:c": {
            "label": "La TC de haz cónico.",
            "explanation": "Sí: es el equipo que produce una imagen tridimensional."
          },
          "option:rtg-2026:s-od:aula-02:i3:d": {
            "label": "Ningún equipo dental lo hace.",
            "explanation": "La tomografía de haz cónico existe justamente para esto. Repasa el concepto."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: En la simulación, el Sr. Jorge pregunta: \"¿Por qué no hacen directamente la tomografía para todo?\". ¿Qué respuesta es la más adecuada?",
        "help": "Tú explicas el equipo; otra persona solicita el examen.",
        "feedback": {
          "correct": "Informaste sin decidir: el odontólogo y el servicio eligen el examen.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la simulación, el Sr. Jorge pregunta: \"¿Por qué no hacen directamente la tomografía para todo?\". ¿Qué respuesta es la más adecuada?",
        "context": "El Sr. Jorge, paciente simulado, ve los tres equipos y se pregunta en qué se diferencian.",
        "options": {
          "option:rtg-2026:s-od:aula-02:i4:a": {
            "label": "Decir que la TC es siempre la mejor opción.",
            "explanation": "Eso no es cierto, y la elección no es tuya. Repasa qué produce cada equipo."
          },
          "option:rtg-2026:s-od:aula-02:i4:b": {
            "label": "Explicar qué hace cada uno y quién lo solicita.",
            "explanation": "Informaste sin decidir: el odontólogo y el servicio eligen el examen."
          },
          "option:rtg-2026:s-od:aula-02:i4:c": {
            "label": "Prometerle que mañana le harán la tomografía.",
            "explanation": "Tú no eliges el examen. El odontólogo lo solicita, a través del servicio."
          },
          "option:rtg-2026:s-od:aula-02:i4:d": {
            "label": "Decir que no sabes y cambiar de tema.",
            "explanation": "Evitar la pregunta no ayuda. Puedes explicar qué produce cada equipo."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: ¿Qué afirmación sobre el equipo panorámico es correcta?",
        "help": "Gira alrededor de la cabeza.",
        "feedback": {
          "correct": "Sí: el equipo panorámico queda fuera de la boca y muestra ambas arcadas en una imagen plana.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué afirmación sobre el equipo panorámico es correcta?",
        "options": {
          "option:rtg-2026:s-od:aula-02:i5:a": {
            "label": "Es intraoral y usa un receptor dentro de la boca del paciente.",
            "explanation": "El equipo intraoral es el que usa un receptor dentro de la boca. Repasa la diferencia."
          },
          "option:rtg-2026:s-od:aula-02:i5:b": {
            "label": "Produce una imagen tridimensional de la cara.",
            "explanation": "Esa es la tomografía computarizada de haz cónico. Revisa de nuevo."
          },
          "option:rtg-2026:s-od:aula-02:i5:c": {
            "label": "Muestra un solo diente, con mayor detalle y en volumen.",
            "explanation": "El volumen viene de la CBCT y pocos dientes con detalle, del intraoral. La panorámica es amplia y plana."
          },
          "option:rtg-2026:s-od:aula-02:i5:d": {
            "label": "Es extraoral y registra las arcadas en una imagen plana.",
            "explanation": "Sí: el equipo panorámico queda fuera de la boca y muestra ambas arcadas en una imagen plana."
          }
        }
      },
      "step:rtg-2026:s-od:aula-02:fecho": {
        "kind": "presentation",
        "title": "Qué produce cada equipo",
        "body": "Ahora distingues los equipos intraoral, panorámico y de haz cónico por lo que entrega cada uno, y sabes que la elección del equipo corresponde al servicio.",
        "dialogue": {
          "lines": [
            {
              "text": "Si sabes qué entrega cada equipo, puedes explicárselo mejor al paciente. Y dejas la decisión a los responsables."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-od:aula-03": {
      "step:rtg-2026:s-od:aula-03:abertura": {
        "kind": "presentation",
        "title": "Radiografía dental intraoral",
        "body": "Hoy aprenderás a diferenciar las radiografías periapical, interproximal y oclusal por finalidad y región.",
        "dialogue": {
          "setting": "Sala simulada de radiografía dental",
          "lines": [
            {
              "text": "La solicitud dice \"interproximal\". ¿Es lo mismo que periapical?"
            },
            {
              "text": "Mismo equipo, tipos distintos. ¿Qué muestra cada uno?"
            },
            {
              "text": "Separemos cada tipo por finalidad y región."
            }
          ]
        }
      },
      "step:rtg-2026:s-od:aula-03:conceito": {
        "kind": "presentation",
        "title": "Tres tipos, tres finalidades",
        "body": "En odontología, la radiografía interproximal muestra las superficies entre dientes vecinos, los lados que se tocan. Suele tomarse en los dientes posteriores. La radiografía periapical muestra el diente con la punta de la raíz y el hueso que lo rodea. La radiografía oclusal cubre un área de la arcada y puede usarse, por ejemplo, para localizar la posición de un diente. Qué tipo tomar en cada paciente es decisión del odontólogo y del servicio. Tú no cambias un tipo por otro.",
        "keyPoints": [
          "Interproximal: superficies entre dientes vecinos.",
          "Periapical: raíz y hueso que la rodea.",
          "Oclusal: localizar la posición de un diente."
        ]
      },
      "interaction:rtg-2026:s-od:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección de protección (M04.05) viste la idea de mantener la exposición tan baja como sea razonablemente alcanzable. ¿Qué acción encaja con ella?",
        "help": "La idea es recortar lo que no es necesario.",
        "feedback": {
          "correct": "Sí: ninguna imagen adicional por iniciativa propia.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección de protección (M04.05) viste la idea de mantener la exposición tan baja como sea razonablemente alcanzable. ¿Qué acción encaja con ella?",
        "options": {
          "option:rtg-2026:s-od:aula-03:i1:a": {
            "label": "Tomar solo las imágenes de la solicitud.",
            "explanation": "Sí: ninguna imagen adicional por iniciativa propia."
          },
          "option:rtg-2026:s-od:aula-03:i1:b": {
            "label": "Tomar una imagen más, solo por seguridad.",
            "explanation": "Una imagen adicional aumenta la exposición sin solicitud. Repasa la idea de la lección."
          },
          "option:rtg-2026:s-od:aula-03:i1:c": {
            "label": "Repetir la imagen hasta que se vea bonita.",
            "explanation": "Repetir por tu cuenta aumenta la dosis. Revisa el protocolo del servicio."
          },
          "option:rtg-2026:s-od:aula-03:i1:d": {
            "label": "Ampliar el haz para que nada se pierda.",
            "explanation": "Un haz más grande expone más tejido del necesario. Piensa en limitar."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada tipo de radiografía con su finalidad.",
        "help": "Una de ellas trata sobre superficies que se tocan.",
        "feedback": {
          "correct": "Asociaste cada tipo con la finalidad que cumple.",
          "incorrect": "Relee las tres finalidades en el concepto. La radiografía panorámica apareció en la lección anterior junto con lo que suele mostrar."
        },
        "prompt": "Asocia cada tipo de radiografía con su finalidad.",
        "pairs": {
          "pair:rtg-2026:s-od:aula-03:i2:1": {
            "left": "Interproximal",
            "right": "Mostrar las superficies entre dientes vecinos"
          },
          "pair:rtg-2026:s-od:aula-03:i2:2": {
            "left": "Periapical",
            "right": "Mostrar la punta de la raíz y el hueso que la rodea"
          },
          "pair:rtg-2026:s-od:aula-03:i2:3": {
            "left": "Oclusal",
            "right": "Localizar la posición de un diente"
          },
          "pair:rtg-2026:s-od:aula-03:i2:4": {
            "left": "Panorámica",
            "right": "Mostrar los dientes y maxilares en una imagen plana"
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: La solicitud simulada pide una imagen de las superficies entre dos dientes posteriores vecinos. ¿Qué tipo cumple esta finalidad?",
        "help": "Piensa en la vista usada para las superficies de contacto de los dientes posteriores.",
        "feedback": {
          "correct": "Sí: muestra las superficies entre dientes vecinos.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "La solicitud simulada pide una imagen de las superficies entre dos dientes posteriores vecinos. ¿Qué tipo cumple esta finalidad?",
        "options": {
          "option:rtg-2026:s-od:aula-03:i3:a": {
            "label": "Periapical.",
            "explanation": "La radiografía periapical muestra la punta de la raíz y el hueso. Repasa la finalidad de la interproximal."
          },
          "option:rtg-2026:s-od:aula-03:i3:b": {
            "label": "Oclusal.",
            "explanation": "La radiografía oclusal localiza la posición de un diente. Ese no es el enfoque aquí."
          },
          "option:rtg-2026:s-od:aula-03:i3:c": {
            "label": "Interproximal.",
            "explanation": "Sí: muestra las superficies entre dientes vecinos."
          },
          "option:rtg-2026:s-od:aula-03:i3:d": {
            "label": "Ninguno de ellos.",
            "explanation": "Uno de los tres cumple esta finalidad. Relee el concepto."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la frase con palabras del banco.",
        "help": "Una empieza con inter; la otra, con peri.",
        "feedback": {
          "correct": "Interproximal para las superficies entre dientes, periapical para la raíz y el hueso.",
          "incorrect": "Relee el concepto: una palabra trata sobre los lados que se tocan y la otra sobre la punta de la raíz."
        },
        "prompt": "Completa la frase con palabras del banco.",
        "segments": [
          "La radiografía ",
          " muestra las superficies entre dientes vecinos, y la ",
          " muestra la punta de la raíz y el hueso que la rodea."
        ],
        "tokens": {
          "token:rtg-2026:s-od:aula-03:i4:5": "oclusal",
          "token:rtg-2026:s-od:aula-03:i4:3": "panorámica",
          "token:rtg-2026:s-od:aula-03:i4:1": "interproximal",
          "token:rtg-2026:s-od:aula-03:i4:2": "periapical",
          "token:rtg-2026:s-od:aula-03:i4:4": "tomográfica"
        }
      },
      "interaction:rtg-2026:s-od:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: La solicitud simulada dice interproximal, pero la paciente señala una raíz que le molesta. ¿Qué haces?",
        "help": "Tú no eliges el examen, pero puedes transmitir la información.",
        "feedback": {
          "correct": "Sí: sigues la solicitud y llevas la queja a quien decide.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "La solicitud simulada dice interproximal, pero la paciente señala una raíz que le molesta. ¿Qué haces?",
        "context": "En la simulación, la Sra. Marta, paciente ficticia, llega con una solicitud de radiografía interproximal. Al sentarse, comenta que le molesta la raíz de un diente.",
        "options": {
          "option:rtg-2026:s-od:aula-03:i5:a": {
            "label": "Cambio a una periapical, pues señaló la raíz.",
            "explanation": "Cambiar el tipo significa elegir el examen. Ese no es tu papel."
          },
          "option:rtg-2026:s-od:aula-03:i5:b": {
            "label": "Hago lo solicitado y llevo su queja al odontólogo.",
            "explanation": "Sí: sigues la solicitud y llevas la queja a quien decide."
          },
          "option:rtg-2026:s-od:aula-03:i5:c": {
            "label": "Tomo ambas radiografías, solo por seguridad.",
            "explanation": "Una imagen adicional sin solicitud aumenta la exposición. Repasa los límites de tu papel."
          },
          "option:rtg-2026:s-od:aula-03:i5:d": {
            "label": "Descarto la queja y continúo sin avisar.",
            "explanation": "La queja es información que el equipo necesita recibir. Llévala al odontólogo."
          }
        }
      },
      "step:rtg-2026:s-od:aula-03:fecho": {
        "kind": "presentation",
        "title": "Cada tipo tiene su finalidad",
        "body": "Ahora distingues las radiografías interproximal, periapical y oclusal por su finalidad, y sabes que el odontólogo decide el tipo de radiografía, no tú.",
        "dialogue": {
          "lines": [
            {
              "text": "Cuando la solicitud nombra el tipo, sabes qué esperar de la imagen. Otra persona cambia el tipo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-od:aula-04": {
      "step:rtg-2026:s-od:aula-04:abertura": {
        "kind": "presentation",
        "title": "Imagen panorámica: posicionamiento y errores",
        "body": "Hoy aprenderás a relacionar un error de posición de la cabeza con el efecto que causa en la imagen panorámica.",
        "dialogue": {
          "setting": "Sala simulada de radiografía dental",
          "lines": [
            {
              "text": "La imagen panorámica salió con una sombra sobre los dientes superiores. ¿Está dañado el equipo?"
            },
            {
              "text": "Casi nunca. El posicionamiento del paciente explica mucho."
            },
            {
              "text": "¿Qué error de posicionamiento produce esa sombra? Eso es lo que vamos a aprender."
            }
          ]
        }
      },
      "step:rtg-2026:s-od:aula-04:conceito": {
        "kind": "presentation",
        "title": "El posicionamiento y su efecto en la imagen",
        "body": "En la imagen panorámica, la posición de la cabeza cambia la imagen. Mentón elevado: el paladar proyecta una sombra sobre las raíces de los dientes superiores. Lengua separada del paladar: aparece una banda oscura junto a las puntas de esas raíces. Cabeza girada hacia un lado: los dos lados salen distintos. Movimiento durante la exposición: áreas borrosas y escalones en el borde inferior de la mandíbula. Cabeza delante del pasillo focal: dientes anteriores borrosos y estrechos. Si la imagen sale así, la describes y la llevas al equipo; repetirla es decisión del servicio.",
        "keyPoints": [
          "Mentón elevado: sombra del paladar sobre las raíces superiores.",
          "Lengua separada del paladar: banda oscura en las puntas de las raíces.",
          "Si la imagen tiene un error, descríbela y llévala al equipo."
        ]
      },
      "interaction:rtg-2026:s-od:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección de movimiento y nitidez (M06.05) viste qué causa el movimiento. ¿Qué ocurre con la imagen si el paciente se mueve durante la exposición?",
        "help": "Piensa en una foto tomada con la mano temblorosa.",
        "feedback": {
          "correct": "Sí: el movimiento produce borrosidad en la imagen.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección de movimiento y nitidez (M06.05) viste qué causa el movimiento. ¿Qué ocurre con la imagen si el paciente se mueve durante la exposición?",
        "options": {
          "option:rtg-2026:s-od:aula-04:i1:a": {
            "label": "La imagen sale más clara, sin borrosidad.",
            "explanation": "Moverse no aclara la imagen. Repasa el efecto del movimiento."
          },
          "option:rtg-2026:s-od:aula-04:i1:b": {
            "label": "La imagen sale más nítida.",
            "explanation": "La nitidez baja cuando hay movimiento; no aumenta."
          },
          "option:rtg-2026:s-od:aula-04:i1:c": {
            "label": "Nada cambia en la imagen.",
            "explanation": "El movimiento durante la exposición altera la imagen. Repasa la lección."
          },
          "option:rtg-2026:s-od:aula-04:i1:d": {
            "label": "La imagen sale borrosa.",
            "explanation": "Sí: el movimiento produce borrosidad en la imagen."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada error de posicionamiento con su efecto en la imagen.",
        "help": "El paladar está arriba. ¿Qué error proyecta su sombra?",
        "feedback": {
          "correct": "Asociaste cada error de posicionamiento con el efecto que deja.",
          "incorrect": "Revisa de nuevo: cada error deja su marca, uno en la sombra, uno en la banda oscura, uno en la simetría y uno en la nitidez."
        },
        "prompt": "Asocia cada error de posicionamiento con su efecto en la imagen.",
        "pairs": {
          "pair:rtg-2026:s-od:aula-04:i2:1": {
            "left": "Mentón elevado",
            "right": "Sombra del paladar sobre las raíces superiores"
          },
          "pair:rtg-2026:s-od:aula-04:i2:2": {
            "left": "Lengua separada del paladar",
            "right": "Banda oscura en las puntas de las raíces superiores"
          },
          "pair:rtg-2026:s-od:aula-04:i2:3": {
            "left": "Cabeza girada hacia un lado",
            "right": "Los dos lados salen distintos"
          },
          "pair:rtg-2026:s-od:aula-04:i2:4": {
            "left": "Movimiento durante la exposición",
            "right": "Áreas borrosas y escalones en el borde mandibular"
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: La imagen simulada muestra la sombra del paladar sobre las raíces superiores. ¿Qué haces?",
        "help": "Describir y avisar no es lo mismo que decidir.",
        "feedback": {
          "correct": "Sí: describiste el hallazgo y lo llevaste al equipo, que decide qué sigue.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "La imagen simulada muestra la sombra del paladar sobre las raíces superiores. ¿Qué haces?",
        "context": "En la simulación aparece en pantalla la imagen panorámica de un paciente ficticio. Sobre las raíces de los dientes superiores hay una banda clara, como una sombra.",
        "options": {
          "option:rtg-2026:s-od:aula-04:i3:a": {
            "label": "Describo lo que veo y aviso al equipo.",
            "explanation": "Sí: describiste el hallazgo y lo llevaste al equipo, que decide qué sigue."
          },
          "option:rtg-2026:s-od:aula-04:i3:b": {
            "label": "Repito la imagen yo mismo de inmediato.",
            "explanation": "Repetir es decisión del servicio y vuelve a exponer al paciente. Avisa al equipo."
          },
          "option:rtg-2026:s-od:aula-04:i3:c": {
            "label": "Borro la imagen y continúo.",
            "explanation": "Borrar oculta el problema. Descríbelo y llévalo al equipo."
          },
          "option:rtg-2026:s-od:aula-04:i3:d": {
            "label": "Escribo el informe indicando qué hay en las raíces.",
            "explanation": "El informe no te corresponde, y la sombra puede estar ocultando la región."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la imagen simulada, los dientes anteriores aparecen borrosos y estrechos. ¿Qué error de posicionamiento es más probable?",
        "help": "Estrechos y borrosos: ¿la cabeza quedó delante o detrás del pasillo focal?",
        "feedback": {
          "correct": "Sí: en esa posición los dientes anteriores salen borrosos y estrechos.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la imagen simulada, los dientes anteriores aparecen borrosos y estrechos. ¿Qué error de posicionamiento es más probable?",
        "options": {
          "option:rtg-2026:s-od:aula-04:i4:a": {
            "label": "La cabeza quedó detrás del pasillo focal.",
            "explanation": "Detrás, los dientes anteriores salen ensanchados, no estrechos. Revisa el sentido."
          },
          "option:rtg-2026:s-od:aula-04:i4:b": {
            "label": "La lengua quedó separada del paladar.",
            "explanation": "Eso deja una banda oscura en las puntas de las raíces, no estrechamiento."
          },
          "option:rtg-2026:s-od:aula-04:i4:c": {
            "label": "La cabeza quedó delante del pasillo focal.",
            "explanation": "Sí: en esa posición los dientes anteriores salen borrosos y estrechos."
          },
          "option:rtg-2026:s-od:aula-04:i4:d": {
            "label": "El mentón quedó elevado.",
            "explanation": "El mentón elevado deja la sombra del paladar, no estrechamiento."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Decide si cada afirmación sobre errores en la panorámica simulada es verdadera o falsa.",
        "help": "¿Qué error vuelve un diente estrecho y cuál lo vuelve ancho?",
        "feedback": {
          "correct": "Separaste los efectos y recordaste que repetir no es tu decisión.",
          "incorrect": "Relee el concepto: cada error tiene su propio efecto, y la decisión de repetir corresponde al servicio."
        },
        "prompt": "Decide si cada afirmación sobre errores en la panorámica simulada es verdadera o falsa.",
        "statements": {
          "statement:rtg-2026:s-od:aula-04:i5:1": {
            "text": "La sombra del paladar sobre las raíces superiores puede deberse al mentón elevado.",
            "explanation": "Verdadero: con el mentón elevado, el paladar aparece sobre las raíces superiores."
          },
          "statement:rtg-2026:s-od:aula-04:i5:2": {
            "text": "Una banda oscura en las raíces superiores puede deberse a la lengua separada del paladar.",
            "explanation": "Verdadero: el aire entre la lengua y el paladar deja la banda oscura."
          },
          "statement:rtg-2026:s-od:aula-04:i5:3": {
            "text": "Con la cabeza detrás del pasillo focal, los dientes anteriores salen estrechos.",
            "explanation": "Falso: detrás, los dientes anteriores salen ensanchados. Estrechos es el efecto de quedar delante."
          },
          "statement:rtg-2026:s-od:aula-04:i5:4": {
            "text": "Si la imagen tiene un error, la repites por tu cuenta.",
            "explanation": "Falso: repetir es decisión del servicio, tras revisar el caso con el equipo."
          }
        }
      },
      "step:rtg-2026:s-od:aula-04:fecho": {
        "kind": "presentation",
        "title": "De la posición al efecto",
        "body": "Ahora relacionas mentón elevado, lengua separada del paladar, cabeza girada y movimiento con sus efectos en la imagen, y llevas el hallazgo al equipo en lugar de decidir solo.",
        "dialogue": {
          "lines": [
            {
              "text": "Posición y efecto van de la mano. Y la decisión de repetir queda con el equipo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-od:aula-05": {
      "step:rtg-2026:s-od:aula-05:abertura": {
        "kind": "presentation",
        "title": "Tomografía computarizada de haz cónico",
        "body": "Hoy aprenderás a explicar qué cambia el campo de visión en la dosis y en la imagen.",
        "dialogue": {
          "setting": "Sala simulada de radiografía dental",
          "lines": [
            {
              "text": "La solicitud tiene un campo de visión grande para un solo diente. ¿No es demasiado?"
            },
            {
              "text": "Buena pregunta, pero el servicio fija el protocolo. Lo que debes saber es qué cambia el campo."
            },
            {
              "text": "Entonces veamos qué cambia en la dosis y en la imagen."
            }
          ]
        }
      },
      "step:rtg-2026:s-od:aula-05:conceito": {
        "kind": "presentation",
        "title": "Campo de visión: cuánto cabe en el volumen",
        "body": "El campo de visión (FOV) es el tamaño del volumen que registra la tomografía computarizada de haz cónico. La dosis de este examen puede ir desde unas pocas hasta decenas de veces la de una panorámica común, y las guías odontológicas señalan la CBCT como una gran fuente de radiación diagnóstica en odontología. Por eso se usa el menor campo compatible con la aplicación clínica. Los campos grandes suelen reservarse para áreas más allá de los dientes y el hueso que los sostiene. Los rangos de dosis de campos pequeños y grandes se solapan: dependen del equipo. El servicio define el campo, no el estudiante.",
        "keyPoints": [
          "Menor campo compatible con la aplicación clínica.",
          "La dosis de la TC de haz cónico puede ser mucho mayor que la de una panorámica.",
          "El servicio define el campo."
        ]
      },
      "interaction:rtg-2026:s-od:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección de TC (M10) viste qué distingue la tomografía de la radiografía plana. ¿Qué opción lo describe?",
        "help": "Plana de un lado, volumen del otro.",
        "feedback": {
          "correct": "Sí: la TC entrega un volumen en lugar de una imagen plana.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección de TC (M10) viste qué distingue la tomografía de la radiografía plana. ¿Qué opción lo describe?",
        "options": {
          "option:rtg-2026:s-od:aula-05:i1:a": {
            "label": "La imagen es siempre bidimensional.",
            "explanation": "Dos dimensiones describe la radiografía plana. La TC entrega un volumen."
          },
          "option:rtg-2026:s-od:aula-05:i1:b": {
            "label": "La imagen es tridimensional.",
            "explanation": "Sí: la TC entrega un volumen en lugar de una imagen plana."
          },
          "option:rtg-2026:s-od:aula-05:i1:c": {
            "label": "No utiliza radiación ionizante.",
            "explanation": "Sí la utiliza. Repasa los fundamentos de la TC."
          },
          "option:rtg-2026:s-od:aula-05:i1:d": {
            "label": "Funciona sin paciente en la sala.",
            "explanation": "El paciente debe estar en la sala para que exista la imagen. Revisa de nuevo."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la frase con palabras del banco.",
        "help": "Cuanto menos volumen se registra, menos exposición innecesaria.",
        "feedback": {
          "correct": "El menor campo compatible con la aplicación reduce la dosis.",
          "incorrect": "Relee el concepto: el campo es lo más pequeño posible para la aplicación, y la meta es una dosis baja."
        },
        "prompt": "Completa la frase con palabras del banco.",
        "segments": [
          "En la TC de haz cónico se usa el ",
          " campo compatible con la aplicación clínica para ",
          " la dosis."
        ],
        "tokens": {
          "token:rtg-2026:s-od:aula-05:i2:3": "mayor",
          "token:rtg-2026:s-od:aula-05:i2:5": "igualar",
          "token:rtg-2026:s-od:aula-05:i2:4": "aumentar",
          "token:rtg-2026:s-od:aula-05:i2:2": "reducir",
          "token:rtg-2026:s-od:aula-05:i2:1": "menor"
        }
      },
      "interaction:rtg-2026:s-od:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: Selecciona todas las afirmaciones correctas sobre el campo de visión.",
        "help": "¿Qué afirmación promete algo \"en cualquier equipo\"?",
        "feedback": {
          "correct": "Seleccionaste lo correcto y dejaste fuera lo que no lo es.",
          "incorrect": "Relee el concepto: menor campo compatible, rangos de dosis solapados y dosis de CBCT mayor que una panorámica."
        },
        "prompt": "Selecciona todas las afirmaciones correctas sobre el campo de visión.",
        "options": {
          "option:rtg-2026:s-od:aula-05:i3:a": {
            "label": "Los campos grandes suelen reservarse para áreas más allá de los dientes.",
            "explanation": "Correcto: los campos grandes tienden a reservarse para áreas más allá de los dientes."
          },
          "option:rtg-2026:s-od:aula-05:i3:b": {
            "label": "Quien opera amplía el campo ante cualquier duda, por seguridad.",
            "explanation": "Ampliar el campo por duda expone más tejido. Las dudas van al equipo."
          },
          "option:rtg-2026:s-od:aula-05:i3:c": {
            "label": "Se usa el menor campo compatible con la aplicación.",
            "explanation": "Correcto: menor campo, menos exposición innecesaria."
          },
          "option:rtg-2026:s-od:aula-05:i3:d": {
            "label": "La dosis de la CBCT puede ser mucho mayor que la de una panorámica común.",
            "explanation": "Correcto: puede ser mucho mayor, por eso el campo importa."
          },
          "option:rtg-2026:s-od:aula-05:i3:e": {
            "label": "Un campo pequeño siempre da menor dosis, en cualquier equipo.",
            "explanation": "Los rangos de dosis se solapan entre tamaños de campo. Depende del equipo."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: En la simulación, la solicitud trae campo grande para un solo diente. Crees que el campo es excesivo. ¿Qué haces?",
        "help": "Las dudas sobre el protocolo van antes de la exposición.",
        "feedback": {
          "correct": "Sí: llevaste tu duda a quien define el protocolo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la simulación, la solicitud trae campo grande para un solo diente. Crees que el campo es excesivo. ¿Qué haces?",
        "context": "En la simulación, la solicitud ficticia de TC de haz cónico especifica un campo grande para evaluar un solo diente.",
        "options": {
          "option:rtg-2026:s-od:aula-05:i4:a": {
            "label": "Reduzco el campo por mi cuenta de inmediato.",
            "explanation": "Cambiar el protocolo sin orientación no es tu papel."
          },
          "option:rtg-2026:s-od:aula-05:i4:b": {
            "label": "Amplío el campo para asegurar la imagen.",
            "explanation": "Eso expone más tejido del que pide la solicitud. Lleva tu duda a quien supervisa."
          },
          "option:rtg-2026:s-od:aula-05:i4:c": {
            "label": "Hago el examen y luego comento mi duda.",
            "explanation": "Las dudas van antes de la exposición, porque después no puede deshacerse."
          },
          "option:rtg-2026:s-od:aula-05:i4:d": {
            "label": "Describo mi duda a la supervisora y espero.",
            "explanation": "Sí: llevaste tu duda a quien define el protocolo."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: La Sra. Marta pregunta si la tomografía da la misma dosis que la panorámica. ¿Qué respuesta es adecuada?",
        "help": "Sé honesto e informa sin decidir por el servicio.",
        "feedback": {
          "correct": "Sí: información precisa, sin promesas fuera del protocolo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "La Sra. Marta pregunta si la tomografía da la misma dosis que la panorámica. ¿Qué respuesta es adecuada?",
        "options": {
          "option:rtg-2026:s-od:aula-05:i5:a": {
            "label": "Decir que puede ser mucho mayor y que el servicio decide.",
            "explanation": "Sí: información precisa, sin promesas fuera del protocolo."
          },
          "option:rtg-2026:s-od:aula-05:i5:b": {
            "label": "Decir que es exactamente igual a la dosis panorámica.",
            "explanation": "La dosis puede ser mucho mayor. Repasa la diferencia."
          },
          "option:rtg-2026:s-od:aula-05:i5:c": {
            "label": "Decir que la tomografía nunca hace daño a nadie.",
            "explanation": "Ninguna exposición está libre de riesgo. Repasa el concepto."
          },
          "option:rtg-2026:s-od:aula-05:i5:d": {
            "label": "Decir que ella misma puede elegir el campo de la TC.",
            "explanation": "El servicio define el campo, no la paciente."
          }
        }
      },
      "step:rtg-2026:s-od:aula-05:fecho": {
        "kind": "presentation",
        "title": "Qué cambia el campo",
        "body": "Ahora explicas que el campo es el tamaño del volumen, que el menor campo compatible reduce la exposición y que el servicio define el protocolo.",
        "dialogue": {
          "lines": [
            {
              "text": "El campo de visión se consulta con quien fija el protocolo, no se ajusta por cuenta propia."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-od:aula-06": {
      "step:rtg-2026:s-od:aula-06:abertura": {
        "kind": "presentation",
        "title": "Protección en imagen dental",
        "body": "Hoy aprenderás a aplicar justificación, colimación y barreras, y a seguir el protocolo del servicio para el blindaje del paciente.",
        "dialogue": {
          "setting": "Sala simulada de radiografía dental",
          "lines": [
            {
              "text": "Leí que una organización recomienda delantal y protector de tiroides, y otra ya no. ¿A cuál le creo?"
            },
            {
              "text": "Ambas existen. En la sala rige el protocolo del servicio. Si alguna vez dudas, llámame."
            },
            {
              "text": "Veamos qué exige la justificación y dónde aplica cada medida."
            }
          ]
        }
      },
      "step:rtg-2026:s-od:aula-06:conceito": {
        "kind": "presentation",
        "title": "Justificar, limitar, proteger",
        "body": "Todo procedimiento exige justificación, optimización y limitación de dosis. Una exposición sin justificación no debe ocurrir, incluido exponer a un compañero para practicar. Las guías sobre delantal plomado y protector de tiroides varían: sigue el protocolo del servicio y, ante duda, llama al equipo. En imagen intraoral, el paciente sostiene el receptor, con posicionador si es posible; el operador no lo sostiene. Para inmovilizar, usa un dispositivo de inmovilización; si no basta, un adulto voluntario instruido y protegido, nunca una persona embarazada. Evita a un niño si otro puede ayudar. Orden: solicitud, blindaje, colimación al receptor, posición de disparo y exposición con supervisión.",
        "keyPoints": [
          "Una exposición sin justificación no debe ocurrir, ni siquiera para practicar.",
          "Blindaje del paciente: sigue el protocolo del servicio.",
          "Ayudante: un adulto voluntario instruido, nunca una persona embarazada."
        ]
      },
      "interaction:rtg-2026:s-od:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección de justificación (M04.05) viste una condición para cualquier exposición. ¿Cuál es?",
        "help": "Piensa en qué debe existir antes de exponer a alguien.",
        "feedback": {
          "correct": "Sí: sin justificación, la exposición no debe ocurrir.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección de justificación (M04.05) viste una condición para cualquier exposición. ¿Cuál es?",
        "options": {
          "option:rtg-2026:s-od:aula-06:i1:a": {
            "label": "Tener un paciente disponible.",
            "explanation": "Tener un paciente disponible no es una justificación. Repasa la condición."
          },
          "option:rtg-2026:s-od:aula-06:i1:b": {
            "label": "Tener el equipo encendido.",
            "explanation": "Un equipo encendido no justifica nada. La justificación va primero."
          },
          "option:rtg-2026:s-od:aula-06:i1:c": {
            "label": "Tener una justificación.",
            "explanation": "Sí: sin justificación, la exposición no debe ocurrir."
          },
          "option:rtg-2026:s-od:aula-06:i1:d": {
            "label": "Que un compañero lo pida.",
            "explanation": "El pedido de un compañero no justifica una exposición. Revisa la condición."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena la verificación según lo enseñado en esta lección.",
        "help": "La exposición es el último paso.",
        "feedback": {
          "correct": "Seguiste la verificación: solicitud, blindaje, colimación, posición y exposición. Vale para esta lección; cada servicio fija la suya.",
          "incorrect": "Reconstruye la secuencia: cada tarjeta depende de la anterior. La exposición va al final, bajo supervisión."
        },
        "prompt": "Ordena la verificación según lo enseñado en esta lección.",
        "items": {
          "item:rtg-2026:s-od:aula-06:i2:1": "Confirmar que la solicitud de examen está registrada",
          "item:rtg-2026:s-od:aula-06:i2:2": "Comprobar el blindaje del paciente según protocolo",
          "item:rtg-2026:s-od:aula-06:i2:4": "Ir a la posición de disparo definida por el servicio",
          "item:rtg-2026:s-od:aula-06:i2:5": "Exponer solo con la supervisora presente",
          "item:rtg-2026:s-od:aula-06:i2:3": "Verificar que el haz esté colimado al receptor"
        }
      },
      "interaction:rtg-2026:s-od:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: La Sra. Marta pregunta: \"En el otro consultorio me pusieron un protector en el cuello. ¿Aquí no me van a poner uno?\". ¿Qué respuesta es la más adecuada?",
        "help": "La respuesta remite al protocolo.",
        "feedback": {
          "correct": "Sí: las guías varían y tú sigues el protocolo del servicio.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "La Sra. Marta pregunta: \"En el otro consultorio me pusieron un protector en el cuello. ¿Aquí no me van a poner uno?\". ¿Qué respuesta es la más adecuada?",
        "context": "En la simulación, la Sra. Marta, paciente ficticia, compara este servicio con otro al que fue antes.",
        "options": {
          "option:rtg-2026:s-od:aula-06:i3:a": {
            "label": "Decir que el protector es obligatorio siempre en todo lugar.",
            "explanation": "Estarías fijando una regla por tu cuenta. Repasa la lección: aquí rige el protocolo del servicio."
          },
          "option:rtg-2026:s-od:aula-06:i3:b": {
            "label": "Decir que el servicio sigue un protocolo y llamar a la supervisora.",
            "explanation": "Sí: las guías varían y tú sigues el protocolo del servicio."
          },
          "option:rtg-2026:s-od:aula-06:i3:c": {
            "label": "Decir que el protector nunca hace falta en ningún lugar.",
            "explanation": "Eso también sería una regla dicha por ti. La respuesta remite al protocolo del servicio."
          },
          "option:rtg-2026:s-od:aula-06:i3:d": {
            "label": "Pedirle a ella que decida si quiere usarlo.",
            "explanation": "La decisión no es de la paciente ni tuya. Sigue el protocolo del servicio."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: En la simulación, la madre embarazada de un niño se ofrece a sostener a su hijo durante la radiografía. ¿Qué haces?",
        "help": "Piensa en quién no debe ayudar a mantener quieto al paciente.",
        "feedback": {
          "correct": "Sí: una persona embarazada no cumple ese papel, y el equipo define cómo proceder.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la simulación, la madre embarazada de un niño se ofrece a sostener a su hijo durante la radiografía. ¿Qué haces?",
        "context": "En la simulación, un paciente pediátrico ficticio necesita ayuda para quedarse quieto. La madre, que dice estar embarazada, quiere sostener al niño.",
        "options": {
          "option:rtg-2026:s-od:aula-06:i4:a": {
            "label": "La dejo, porque ella misma se ofreció a ayudar.",
            "explanation": "Su ofrecimiento no cambia la precaución: una persona embarazada no cumple ese papel."
          },
          "option:rtg-2026:s-od:aula-06:i4:b": {
            "label": "La dejo, siempre que use un delantal plomado.",
            "explanation": "El delantal no anula la precaución. Una persona embarazada no cumple ese papel."
          },
          "option:rtg-2026:s-od:aula-06:i4:c": {
            "label": "Pido al niño que sostenga el receptor solo.",
            "explanation": "Eso no resuelve el problema de mantenerlo quieto. Llama al equipo."
          },
          "option:rtg-2026:s-od:aula-06:i4:d": {
            "label": "No la dejo sostenerlo y llamo al equipo.",
            "explanation": "Sí: una persona embarazada no cumple ese papel, y el equipo define cómo proceder."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: Selecciona todas las medidas que reducen la exposición innecesaria.",
        "help": "¿Qué medida limita el haz al receptor?",
        "feedback": {
          "correct": "Seleccionaste lo que reduce la exposición y dejaste fuera lo que la aumenta.",
          "incorrect": "Relee el concepto: reducir exposición es limitar el haz, tomar solo lo solicitado y seguir el protocolo. Practicar en una persona y repetir solo aumentan la exposición."
        },
        "prompt": "Selecciona todas las medidas que reducen la exposición innecesaria.",
        "options": {
          "option:rtg-2026:s-od:aula-06:i5:a": {
            "label": "Colimar el haz al tamaño del receptor, cuando sea posible.",
            "explanation": "Correcto: un haz limitado significa menos tejido expuesto."
          },
          "option:rtg-2026:s-od:aula-06:i5:b": {
            "label": "Exponer a un compañero voluntario para practicar la técnica.",
            "explanation": "Una exposición solo para practicar no tiene justificación de examen. No se realiza."
          },
          "option:rtg-2026:s-od:aula-06:i5:c": {
            "label": "Tomar solo las imágenes de la solicitud, sin extras.",
            "explanation": "Correcto: una imagen extra sin solicitud es una exposición innecesaria."
          },
          "option:rtg-2026:s-od:aula-06:i5:d": {
            "label": "Repetir la imagen por tu cuenta, solo por seguridad.",
            "explanation": "Repetir por tu cuenta vuelve a exponer al paciente sin justificación. El servicio decide."
          },
          "option:rtg-2026:s-od:aula-06:i5:e": {
            "label": "Seguir el protocolo del servicio para el blindaje del paciente.",
            "explanation": "Correcto: las guías varían y el protocolo fija la regla."
          }
        }
      },
      "step:rtg-2026:s-od:aula-06:fecho": {
        "kind": "presentation",
        "title": "Protección según protocolo",
        "body": "Ahora compruebas la solicitud, el blindaje y la colimación antes de exponer, sigues el protocolo del servicio para el blindaje del paciente y llamas al equipo cuando dudas.",
        "dialogue": {
          "lines": [
            {
              "text": "Las guías cambian; el protocolo rige. Y cuando dudo, prefiero preguntar antes que adivinar."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-od:aula-07": {
      "step:rtg-2026:s-od:aula-07:abertura": {
        "kind": "presentation",
        "title": "Caso integrado",
        "body": "Hoy aprenderás a comprobar identificación, posicionamiento y protección en una atención simulada y a llamar al equipo cuando haga falta.",
        "dialogue": {
          "setting": "Sala simulada de radiografía dental",
          "lines": [
            {
              "text": "Hoy es una atención simulada completa. La Sra. Marta, paciente ficticia, tiene una solicitud de radiografía periapical."
            },
            {
              "text": "¿Y si surge algo extraño a mitad del camino?"
            },
            {
              "text": "Entonces lo describes, te detienes y me llamas. Empecemos."
            }
          ]
        }
      },
      "step:rtg-2026:s-od:aula-07:conceito": {
        "kind": "presentation",
        "title": "Hazlo bajo supervisión, lleva el resto al equipo",
        "body": "Quien opera el equipo necesita la formación y competencia para hacerlo, y el servicio y las normas locales definen quién puede hacerlo. Quien está en formación trabaja bajo supervisión directa de un profesional calificado del servicio. En la simulación, ese eres tú. Compruebas los datos del paciente frente a la historia clínica, y la colimación y el posicionamiento frente al protocolo. Todo lo que exija decidir pasa al equipo: cambiar el tipo de examen, cambiar el campo, repetir una imagen u omitir un blindaje. Y una exposición solo para practicar no tiene justificación de examen.",
        "keyPoints": [
          "En formación, trabajas bajo supervisión directa.",
          "Datos que no coinciden, imágenes con errores y dudas: llévalos al equipo.",
          "Ninguna exposición solo para practicar."
        ]
      },
      "interaction:rtg-2026:s-od:aula-07:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior viste qué ocurre con una exposición sin justificación. ¿Qué rige?",
        "help": "Piensa en qué exige la justificación.",
        "feedback": {
          "correct": "Sí: una exposición que no puede justificarse no debe ocurrir.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior viste qué ocurre con una exposición sin justificación. ¿Qué rige?",
        "options": {
          "option:rtg-2026:s-od:aula-07:i1:a": {
            "label": "No debe ocurrir.",
            "explanation": "Sí: una exposición que no puede justificarse no debe ocurrir."
          },
          "option:rtg-2026:s-od:aula-07:i1:b": {
            "label": "Está bien si el paciente acepta",
            "explanation": "La aceptación no la justifica. Repasa la regla."
          },
          "option:rtg-2026:s-od:aula-07:i1:c": {
            "label": "Sirve como práctica estudiantil",
            "explanation": "La práctica estudiantil no es una justificación de examen."
          },
          "option:rtg-2026:s-od:aula-07:i1:d": {
            "label": "Se acepta cuando es rápida",
            "explanation": "La rapidez no reemplaza la justificación."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-07:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: La Sra. Marta da un apellido distinto al de la historia clínica ficticia. ¿Qué haces?",
        "help": "Una discrepancia es motivo para detenerse.",
        "feedback": {
          "correct": "Sí: un dato que no coincide detiene la atención.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "La Sra. Marta da un apellido distinto al de la historia clínica ficticia. ¿Qué haces?",
        "context": "En la simulación, la historia clínica ficticia muestra un apellido y la Sra. Marta dice otro, con la misma fecha de nacimiento.",
        "options": {
          "option:rtg-2026:s-od:aula-07:i2:a": {
            "label": "Sigo adelante, porque el nombre coincidió.",
            "explanation": "Un dato que coincide no compensa el otro. Detente y llama al equipo."
          },
          "option:rtg-2026:s-od:aula-07:i2:b": {
            "label": "Corrijo la historia clínica con el apellido que dio.",
            "explanation": "Corregir el registro por tu cuenta no es tu papel."
          },
          "option:rtg-2026:s-od:aula-07:i2:c": {
            "label": "Me detengo y llamo al equipo, sin corregir el registro.",
            "explanation": "Sí: un dato que no coincide detiene la atención."
          },
          "option:rtg-2026:s-od:aula-07:i2:d": {
            "label": "Vuelvo a preguntar hasta que esté de acuerdo.",
            "explanation": "Insistir hasta que coincida induce la respuesta. Llama al equipo."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-07:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada situación de la atención simulada.",
        "help": "¿Quién decide sobre blindaje, repeticiones y cambio de examen?",
        "feedback": {
          "correct": "Separaste lo que haces bajo supervisión de lo que depende del equipo.",
          "incorrect": "Pregúntate sobre cada situación: ¿solo ejecuta el protocolo o requiere decidir algo?"
        },
        "prompt": "Clasifica cada situación de la atención simulada.",
        "categories": {
          "group:rtg-2026:s-od:aula-07:i3:a": "Lo hago, bajo supervisión",
          "group:rtg-2026:s-od:aula-07:i3:b": "Lo llevo al equipo"
        },
        "items": {
          "item:rtg-2026:s-od:aula-07:i3:1": "Comprobar nombre y fecha frente a la historia clínica",
          "item:rtg-2026:s-od:aula-07:i3:4": "Imagen con sombra del paladar sobre las raíces",
          "item:rtg-2026:s-od:aula-07:i3:5": "Solicitud de un tipo, queja sobre otra región",
          "item:rtg-2026:s-od:aula-07:i3:3": "Paciente pregunta si puede omitir el blindaje",
          "item:rtg-2026:s-od:aula-07:i3:2": "Ajustar el haz al tamaño del receptor"
        }
      },
      "interaction:rtg-2026:s-od:aula-07:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: Un compañero sugiere: \"Déjame hacer de paciente, solo para ver si tu posicionamiento quedó bien\". ¿Qué haces?",
        "help": "¿La práctica es una justificación de examen?",
        "feedback": {
          "correct": "Sí: una exposición solo para practicar no tiene justificación de examen.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Un compañero sugiere: \"Déjame hacer de paciente, solo para ver si tu posicionamiento quedó bien\". ¿Qué haces?",
        "context": "En la simulación, antes de llamar a la paciente ficticia, un compañero sugiere ensayar la técnica sobre sí mismo.",
        "options": {
          "option:rtg-2026:s-od:aula-07:i4:a": {
            "label": "Acepto, porque es rápido.",
            "explanation": "Que sea rápido no justifica la exposición."
          },
          "option:rtg-2026:s-od:aula-07:i4:b": {
            "label": "Rechazo y aviso a la supervisora.",
            "explanation": "Sí: una exposición solo para practicar no tiene justificación de examen."
          },
          "option:rtg-2026:s-od:aula-07:i4:c": {
            "label": "Acepto, con un delantal.",
            "explanation": "El delantal no vuelve justificada la exposición."
          },
          "option:rtg-2026:s-od:aula-07:i4:d": {
            "label": "Acepto, si la supervisora está lejos.",
            "explanation": "Ocultárselo a la supervisora empeora el problema."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-07:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: La solicitud de TC de haz cónico trae un campo grande y el paciente ficticio pregunta si puede ser más pequeño. ¿Qué haces?",
        "help": "El campo forma parte del protocolo del servicio.",
        "feedback": {
          "correct": "Sí: el servicio define el campo, y la consulta llegó a quien decide.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "La solicitud de TC de haz cónico trae un campo grande y el paciente ficticio pregunta si puede ser más pequeño. ¿Qué haces?",
        "options": {
          "option:rtg-2026:s-od:aula-07:i5:a": {
            "label": "Reduzco el campo, porque el paciente me lo pidió.",
            "explanation": "Cambiar el protocolo a pedido del paciente no es tu papel."
          },
          "option:rtg-2026:s-od:aula-07:i5:b": {
            "label": "Digo que el tamaño del campo no hace diferencia alguna.",
            "explanation": "Sí importa: el menor campo compatible reduce la exposición."
          },
          "option:rtg-2026:s-od:aula-07:i5:c": {
            "label": "Amplío el campo, solo para asegurar la imagen.",
            "explanation": "Eso aumenta la exposición. La duda va a quien supervisa."
          },
          "option:rtg-2026:s-od:aula-07:i5:d": {
            "label": "Explico que el servicio lo fija y consulto a supervisión.",
            "explanation": "Sí: el servicio define el campo, y la consulta llegó a quien decide."
          }
        }
      },
      "step:rtg-2026:s-od:aula-07:fecho": {
        "kind": "presentation",
        "title": "Una atención completa",
        "body": "Ahora integras identificación, posicionamiento y protección, trabajas bajo supervisión y llevas al equipo todo lo que exige decidir: discrepancias, repeticiones, cambio de examen, campo y blindaje.",
        "dialogue": {
          "lines": [
            {
              "text": "Haz bien tu parte y pregunta por lo que no te corresponde: eso protege al paciente y a ti."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:s-od:aula-01:c1": {
      "prompt": "En una descripción, ¿cómo se llama la punta de la raíz de un diente?",
      "options": {
        "option:rtg-2026:s-od:aula-01:c1:a": "Ápice",
        "option:rtg-2026:s-od:aula-01:c1:b": "Corona",
        "option:rtg-2026:s-od:aula-01:c1:c": "Maxilar",
        "option:rtg-2026:s-od:aula-01:c1:d": "Incisivo"
      },
      "feedback": {
        "correct": "Sí: el ápice es la punta de la raíz.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-od:aula-01:c2": {
      "prompt": "¿Qué dos grupos dentarios se ubican detrás de los caninos en la arcada?",
      "options": {
        "option:rtg-2026:s-od:aula-01:c2:a": "Incisivos y molares",
        "option:rtg-2026:s-od:aula-01:c2:b": "Incisivos y ápices",
        "option:rtg-2026:s-od:aula-01:c2:c": "Premolares y molares",
        "option:rtg-2026:s-od:aula-01:c2:d": "Mandíbula y maxilar"
      },
      "feedback": {
        "correct": "Sí: los premolares y los molares se ubican detrás de los caninos.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-od:aula-02:c1": {
      "prompt": "¿Qué equipo registra dientes y maxilares en una imagen plana mientras gira alrededor de la cabeza?",
      "options": {
        "option:rtg-2026:s-od:aula-02:c1:a": "El equipo intraoral",
        "option:rtg-2026:s-od:aula-02:c1:b": "El equipo panorámico",
        "option:rtg-2026:s-od:aula-02:c1:c": "El equipo de haz cónico",
        "option:rtg-2026:s-od:aula-02:c1:d": "Ninguno de los tres"
      },
      "feedback": {
        "correct": "Sí: es extraoral y registra ambas arcadas.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-od:aula-02:c2": {
      "prompt": "Se solicita una imagen tridimensional de las estructuras faciales. ¿Qué equipo la produce?",
      "options": {
        "option:rtg-2026:s-od:aula-02:c2:a": "El equipo intraoral",
        "option:rtg-2026:s-od:aula-02:c2:b": "El equipo panorámico",
        "option:rtg-2026:s-od:aula-02:c2:c": "El delantal plomado del paciente",
        "option:rtg-2026:s-od:aula-02:c2:d": "La TC de haz cónico"
      },
      "feedback": {
        "correct": "Sí: la tomografía computarizada de haz cónico entrega el volumen.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-od:aula-03:c1": {
      "prompt": "¿Qué tipo de radiografía muestra el diente con la punta de la raíz y el hueso que lo rodea?",
      "options": {
        "option:rtg-2026:s-od:aula-03:c1:a": "Interproximal",
        "option:rtg-2026:s-od:aula-03:c1:b": "Oclusal",
        "option:rtg-2026:s-od:aula-03:c1:c": "Periapical",
        "option:rtg-2026:s-od:aula-03:c1:d": "Ninguno sirve"
      },
      "feedback": {
        "correct": "Sí: incluye la punta de la raíz y el hueso.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-od:aula-03:c2": {
      "prompt": "¿Qué tipo muestra las superficies entre dientes vecinos, como las de los dientes posteriores?",
      "options": {
        "option:rtg-2026:s-od:aula-03:c2:a": "Interproximal",
        "option:rtg-2026:s-od:aula-03:c2:b": "Periapical",
        "option:rtg-2026:s-od:aula-03:c2:c": "Oclusal",
        "option:rtg-2026:s-od:aula-03:c2:d": "Panorámica amplia"
      },
      "feedback": {
        "correct": "Sí: muestra los lados que se tocan.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-od:aula-04:c1": {
      "prompt": "Una panorámica simulada muestra la sombra del paladar sobre las raíces superiores. ¿Qué error de posicionamiento suele causarla?",
      "options": {
        "option:rtg-2026:s-od:aula-04:c1:a": "Cabeza girada hacia un lado",
        "option:rtg-2026:s-od:aula-04:c1:b": "Movimiento durante la exposición",
        "option:rtg-2026:s-od:aula-04:c1:c": "Lengua apoyada en el paladar",
        "option:rtg-2026:s-od:aula-04:c1:d": "Mentón elevado"
      },
      "feedback": {
        "correct": "Sí: el paladar aparece sobre las raíces superiores.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-od:aula-04:c2": {
      "prompt": "Una panorámica simulada sale con áreas borrosas y escalones en el borde de la mandíbula. ¿Qué haces?",
      "options": {
        "option:rtg-2026:s-od:aula-04:c2:a": "Repito la imagen de inmediato para corregirla.",
        "option:rtg-2026:s-od:aula-04:c2:b": "La describo y aviso al equipo, sin repetirla.",
        "option:rtg-2026:s-od:aula-04:c2:c": "Guardo la imagen así, sin avisar a nadie.",
        "option:rtg-2026:s-od:aula-04:c2:d": "Corrijo la imagen en el programa de la sala."
      },
      "feedback": {
        "correct": "Sí: la describiste, y la decisión de repetir quedó en manos del servicio.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-od:aula-05:c1": {
      "prompt": "¿Qué regla guía la elección del campo en la TC de haz cónico?",
      "options": {
        "option:rtg-2026:s-od:aula-05:c1:a": "El menor campo compatible con la aplicación",
        "option:rtg-2026:s-od:aula-05:c1:b": "El mayor campo disponible, por seguridad",
        "option:rtg-2026:s-od:aula-05:c1:c": "El campo que pida el paciente en el momento",
        "option:rtg-2026:s-od:aula-05:c1:d": "Siempre el mismo campo, para cualquier solicitud"
      },
      "feedback": {
        "correct": "Sí: menor campo, menos exposición innecesaria.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-od:aula-05:c2": {
      "prompt": "¿Qué afirmación sobre la dosis de la TC de haz cónico es correcta?",
      "options": {
        "option:rtg-2026:s-od:aula-05:c2:a": "Siempre es menor que la de una panorámica común.",
        "option:rtg-2026:s-od:aula-05:c2:b": "Iguala a la de una imagen intraoral en todo caso.",
        "option:rtg-2026:s-od:aula-05:c2:c": "No existe dosis, porque es una imagen en 3D.",
        "option:rtg-2026:s-od:aula-05:c2:d": "Puede ser mucho mayor que una panorámica."
      },
      "feedback": {
        "correct": "Sí: puede ser mucho mayor que la de una radiografía convencional.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-od:aula-06:c1": {
      "prompt": "Según el principio de justificación, ¿qué ocurre con una exposición que no puede justificarse?",
      "options": {
        "option:rtg-2026:s-od:aula-06:c1:a": "Está bien si el estudiante usa un delantal",
        "option:rtg-2026:s-od:aula-06:c1:b": "No debe ocurrir.",
        "option:rtg-2026:s-od:aula-06:c1:c": "Se acepta si el paciente está de acuerdo",
        "option:rtg-2026:s-od:aula-06:c1:d": "Sirve como práctica para estudiantes"
      },
      "feedback": {
        "correct": "Sí: una exposición sin justificación no debe ocurrir.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-od:aula-06:c2": {
      "prompt": "Un paciente ficticio pregunta si usará protector de tiroides. ¿Qué respuesta coincide con esta lección?",
      "options": {
        "option:rtg-2026:s-od:aula-06:c2:a": "Siempre usamos uno, porque es regla general en todo servicio.",
        "option:rtg-2026:s-od:aula-06:c2:b": "Nunca usamos uno, porque es regla general en todo servicio.",
        "option:rtg-2026:s-od:aula-06:c2:c": "Seguimos el protocolo del servicio y, ante duda, llamo a la supervisora.",
        "option:rtg-2026:s-od:aula-06:c2:d": "Usted decide en el momento, como prefiera, sin protocolo."
      },
      "feedback": {
        "correct": "Sí: las guías varían y el protocolo fija la regla.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-od:aula-07:c1": {
      "prompt": "Según la lección, ¿bajo qué condición opera el equipo quien está en formación?",
      "options": {
        "option:rtg-2026:s-od:aula-07:c1:a": "Solo, si ya tiene mucha práctica",
        "option:rtg-2026:s-od:aula-07:c1:b": "Con un compañero al lado ayudando",
        "option:rtg-2026:s-od:aula-07:c1:c": "Solo, en un horario tranquilo del servicio",
        "option:rtg-2026:s-od:aula-07:c1:d": "Bajo supervisión directa de una persona calificada"
      },
      "feedback": {
        "correct": "Sí: la lección exige supervisión directa.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-od:aula-07:c2": {
      "prompt": "La imagen simulada sale con un error de posicionamiento. ¿Quién decide si se repetirá?",
      "options": {
        "option:rtg-2026:s-od:aula-07:c2:a": "El equipo del servicio",
        "option:rtg-2026:s-od:aula-07:c2:b": "Tú, en el momento",
        "option:rtg-2026:s-od:aula-07:c2:c": "El paciente, si lo pide",
        "option:rtg-2026:s-od:aula-07:c2:d": "El siguiente estudiante del turno"
      },
      "feedback": {
        "correct": "Sí: repetir es decisión del servicio.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:s-od:aula-01": {
      "hook": "Completa la frase: la arcada inferior pertenece a la...",
      "guided": {
        "prompt": "Los dientes se ubican en la arcada superior o en la inferior. ¿Qué hueso forma la arcada superior?",
        "options": {
          "option:rtg-2026:s-od:aula-01:rg:a": "La mandíbula",
          "option:rtg-2026:s-od:aula-01:rg:b": "El maxilar",
          "option:rtg-2026:s-od:aula-01:rg:c": "El ápice",
          "option:rtg-2026:s-od:aula-01:rg:d": "La pulpa"
        },
        "feedback": {
          "correct": "Sí: el maxilar forma la arcada superior.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En una descripción simulada, ¿qué frase nombra una ubicación sin interpretar?",
        "options": {
          "option:rtg-2026:s-od:aula-01:rt:a": "El hueso del lado derecho del paciente está enfermo.",
          "option:rtg-2026:s-od:aula-01:rt:b": "La raíz del molar necesita tratamiento.",
          "option:rtg-2026:s-od:aula-01:rt:c": "El molar del lado derecho del paciente se va a caer.",
          "option:rtg-2026:s-od:aula-01:rt:d": "Hueso alrededor de la raíz, lado derecho del paciente."
        },
        "feedback": {
          "correct": "Nombraste la ubicación sin sacar ninguna conclusión.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-od:aula-02": {
      "hook": "Completa la frase: el equipo intraoral muestra pocos dientes, con...",
      "guided": {
        "prompt": "¿Qué equipo usa el receptor dentro de la boca?",
        "options": {
          "option:rtg-2026:s-od:aula-02:rg:a": "El equipo intraoral",
          "option:rtg-2026:s-od:aula-02:rg:b": "El equipo panorámico",
          "option:rtg-2026:s-od:aula-02:rg:c": "El equipo de haz cónico",
          "option:rtg-2026:s-od:aula-02:rg:d": "Todos los tres equipos"
        },
        "feedback": {
          "correct": "Sí: el nombre lo dice todo, el receptor va dentro de la boca.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Llega hasta ti una pregunta de un paciente sobre qué examen hacerse. ¿Qué haces?",
        "options": {
          "option:rtg-2026:s-od:aula-02:rt:a": "Elijo el equipo que considero más adecuado.",
          "option:rtg-2026:s-od:aula-02:rt:b": "Cambio el equipo de la solicitud por otro que prefiero.",
          "option:rtg-2026:s-od:aula-02:rt:c": "Explico qué hace cada equipo y llevo la duda al odontólogo.",
          "option:rtg-2026:s-od:aula-02:rt:d": "Digo que cualquier equipo sirve para cualquier caso."
        },
        "feedback": {
          "correct": "Orientaste al paciente sin decidir y llevaste la elección a quien corresponde.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-od:aula-03": {
      "hook": "Completa la frase: una interproximal muestra las superficies entre...",
      "guided": {
        "prompt": "¿Qué finalidad corresponde a la radiografía oclusal?",
        "options": {
          "option:rtg-2026:s-od:aula-03:rg:a": "Ver las superficies entre dientes vecinos",
          "option:rtg-2026:s-od:aula-03:rg:b": "Localizar la posición de un diente",
          "option:rtg-2026:s-od:aula-03:rg:c": "Ver solo la punta de la raíz",
          "option:rtg-2026:s-od:aula-03:rg:d": "Reemplazar siempre la panorámica"
        },
        "feedback": {
          "correct": "Sí: ese es uno de los usos de la radiografía oclusal.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un compañero te pide cambiar el tipo de radiografía de la solicitud porque cree que otro es mejor. ¿Qué haces?",
        "options": {
          "option:rtg-2026:s-od:aula-03:rt:a": "Lo cambio, porque lleva más tiempo en la sala.",
          "option:rtg-2026:s-od:aula-03:rt:b": "Tomo ambas para complacer a mi compañero.",
          "option:rtg-2026:s-od:aula-03:rt:c": "Ignoro la sugerencia y no digo nada.",
          "option:rtg-2026:s-od:aula-03:rt:d": "Sigo la solicitud y llevo la sugerencia al odontólogo."
        },
        "feedback": {
          "correct": "Sí: cualquier cambio depende de quien solicita el examen.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-od:aula-04": {
      "hook": "Completa la frase: mentón elevado, sombra del...",
      "guided": {
        "prompt": "¿Qué error deja una banda oscura junto a las puntas de las raíces de los dientes superiores?",
        "options": {
          "option:rtg-2026:s-od:aula-04:rg:a": "El mentón inclinado hacia abajo",
          "option:rtg-2026:s-od:aula-04:rg:b": "Un delantal mal colocado",
          "option:rtg-2026:s-od:aula-04:rg:c": "La lengua separada del paladar",
          "option:rtg-2026:s-od:aula-04:rg:d": "Los ojos del paciente abiertos"
        },
        "feedback": {
          "correct": "Sí: el aire entre la lengua y el paladar deja la banda.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En una panorámica simulada, los dos lados del paciente salen distintos. ¿Qué error de posicionamiento coincide?",
        "options": {
          "option:rtg-2026:s-od:aula-04:rt:a": "La cabeza girada hacia un lado",
          "option:rtg-2026:s-od:aula-04:rt:b": "El mentón elevado",
          "option:rtg-2026:s-od:aula-04:rt:c": "La lengua apoyada en el paladar",
          "option:rtg-2026:s-od:aula-04:rt:d": "El paciente quieto durante el examen"
        },
        "feedback": {
          "correct": "Sí: girar la cabeza hace que ambos lados salgan distintos.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-od:aula-05": {
      "hook": "Completa la frase: menor campo compatible, menos...",
      "guided": {
        "prompt": "¿Quién define el campo de visión en la simulación?",
        "options": {
          "option:rtg-2026:s-od:aula-05:rg:a": "El estudiante, según su experiencia",
          "option:rtg-2026:s-od:aula-05:rg:b": "El servicio, según protocolo",
          "option:rtg-2026:s-od:aula-05:rg:c": "El paciente, según preferencia",
          "option:rtg-2026:s-od:aula-05:rg:d": "El fabricante, siempre"
        },
        "feedback": {
          "correct": "Sí: el estudiante no define el campo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "¿Qué debes hacer cuando un campo parece demasiado grande para la solicitud?",
        "options": {
          "option:rtg-2026:s-od:aula-05:rt:a": "Reducir el campo tú mismo de inmediato",
          "option:rtg-2026:s-od:aula-05:rt:b": "Exponer primero y comentar la duda después",
          "option:rtg-2026:s-od:aula-05:rt:c": "Describir la duda y esperar",
          "option:rtg-2026:s-od:aula-05:rt:d": "Ampliar el campo para capturar todo"
        },
        "feedback": {
          "correct": "Sí: la duda va al equipo antes de la exposición.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-od:aula-06": {
      "hook": "Completa la frase: las personas embarazadas no pueden ser...",
      "guided": {
        "prompt": "Según la lección, ¿quién no puede actuar como ayudante para sostener quieto a un paciente?",
        "options": {
          "option:rtg-2026:s-od:aula-06:rg:a": "El padre adulto, que se ofreció voluntario",
          "option:rtg-2026:s-od:aula-06:rg:b": "Una persona embarazada, aunque se ofrezca",
          "option:rtg-2026:s-od:aula-06:rg:c": "La abuela adulta, por decisión propia",
          "option:rtg-2026:s-od:aula-06:rg:d": "Un tío adulto, fuera de su trabajo"
        },
        "feedback": {
          "correct": "Sí: una persona embarazada no cumple ese papel, aunque se ofrezca.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un compañero se ofrece a recibir una pequeña exposición solo para ajustar el haz. ¿Qué haces?",
        "options": {
          "option:rtg-2026:s-od:aula-06:rt:a": "Acepto, porque es rápido.",
          "option:rtg-2026:s-od:aula-06:rt:b": "Acepto, si usa un delantal plomado.",
          "option:rtg-2026:s-od:aula-06:rt:c": "Acepto, si es solo una vez.",
          "option:rtg-2026:s-od:aula-06:rt:d": "Rechazo y aviso a la supervisora."
        },
        "feedback": {
          "correct": "Sí: una exposición solo para practicar no puede justificarse.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-od:aula-07": {
      "hook": "Completa la frase: todo lo que exija una decisión lo llevo al...",
      "guided": {
        "prompt": "El dato de la historia clínica no coincide con lo que dice el paciente ficticio. ¿Qué debes hacer?",
        "options": {
          "option:rtg-2026:s-od:aula-07:rg:a": "Quedarme con el dato de la historia clínica",
          "option:rtg-2026:s-od:aula-07:rg:b": "Quedarme con lo que dijo el paciente",
          "option:rtg-2026:s-od:aula-07:rg:c": "Detenerme y llamar al equipo",
          "option:rtg-2026:s-od:aula-07:rg:d": "Cambiar el dato en la historia clínica"
        },
        "feedback": {
          "correct": "Sí: una discrepancia detiene la atención.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un paciente ficticio pregunta si puede omitir el blindaje. ¿Qué haces?",
        "options": {
          "option:rtg-2026:s-od:aula-07:rt:a": "Le digo que puede omitir el blindaje",
          "option:rtg-2026:s-od:aula-07:rt:b": "Llevo la pregunta al equipo, según protocolo.",
          "option:rtg-2026:s-od:aula-07:rt:c": "Le digo que el blindaje es siempre obligatorio",
          "option:rtg-2026:s-od:aula-07:rt:d": "Le digo que la elección es solo suya"
        },
        "feedback": {
          "correct": "Sí: el blindaje sigue el protocolo del servicio.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
