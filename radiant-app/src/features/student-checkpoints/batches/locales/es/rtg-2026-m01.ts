// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M01_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m01",
  "unitId": "unit:rtg-2026:m01",
  "contentVersion": "rtg-2026-m01-v1",
  "locale": "es",
  "materialSha256": "e2907d2966dd98fdb88c91a0e84fd75558cf0fba379a3dbfdffaf5b6f4b2ded0",
  "presentation": {
    "title": "Entrar en la profesión y cuidar al paciente",
    "description": "Conoce el papel del profesional de imagen en el equipo y practica las verificaciones de seguridad previas a cualquier imagen: identificación, higiene, señales de pausa, privacidad y comunicación.",
    "unitTitle": "Entrar en la profesión y cuidar al paciente",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Entrar en la profesión y cuidar al paciente."
    }
  },
  "activities": {
    "activity:rtg-2026:m01:aula-01": {
      "step:rtg-2026:m01:aula-01:abertura": {
        "kind": "presentation",
        "title": "El papel del profesional de imagen",
        "body": "Hoy aprenderás a separar las tareas técnicas de las decisiones clínicas y a reconocer cuándo pedir apoyo al equipo.",
        "dialogue": {
          "setting": "Laboratorio didáctico, primer día de simulación",
          "lines": [
            {
              "text": "Primer día. La paciente de la simulación me preguntó si su examen mostrará algo malo. ¿Qué le respondo?"
            },
            {
              "text": "Buena pregunta para empezar. En la sala de imagen, la mitad del trabajo es saber qué te corresponde y qué corresponde a otra persona del equipo."
            },
            {
              "text": "Entonces separemos: ¿qué haces tú, qué no decides y qué llevas a otra persona?"
            }
          ]
        }
      },
      "step:rtg-2026:m01:aula-01:conceito": {
        "kind": "presentation",
        "title": "Tres tipos de situación",
        "body": "En diagnóstico por imagen, el profesional de imagen diagnóstica realiza la adquisición: opera el equipo, posiciona, verifica la calidad técnica y orienta al paciente y al acompañante. Indicar un examen, interpretar la imagen y emitir el informe son decisiones clínicas. La interpretación pertenece a quien el servicio habilita para ello, y el estudiante nunca interpreta ni da resultados. Cada equipo local define las tareas exactas. Existe una tercera situación: la duda. Cuando una indicación no está clara o algo no coincide, describe lo que observaste y pide apoyo antes de seguir. En esta ruta practicas como estudiante en simulación supervisada.",
        "keyPoints": [
          "Tarea técnica: adquirir una imagen de calidad y orientar al paciente.",
          "Decisión clínica: indicar, interpretar y emitir el informe quedan fuera de la adquisición.",
          "Duda: describir lo que no coincide y pedir apoyo antes de continuar."
        ]
      },
      "interaction:rtg-2026:m01:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En un restaurante, quien atiende las mesas nota que el plato que salió de la cocina no coincide con el pedido anotado. Antes de servirlo, ¿qué tiene más sentido hacer?",
        "help": "Piensa en quién puede aclarar la discrepancia antes de que el plato llegue a la mesa.",
        "feedback": {
          "correct": "Llevaste la discrepancia a quienes pueden aclararla antes de seguir. Ese es el hábito que entrena esta unidad.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En un restaurante, quien atiende las mesas nota que el plato que salió de la cocina no coincide con el pedido anotado. Antes de servirlo, ¿qué tiene más sentido hacer?",
        "options": {
          "option:rtg-2026:m01:aula-01:i1:a": {
            "label": "Servirlo de todos modos y esperar una queja.",
            "explanation": "Servirlo traslada el problema hacia adelante. Retoma la situación: la discrepancia se detectó antes de servir, y es antes cuando se resuelve."
          },
          "option:rtg-2026:m01:aula-01:i1:b": {
            "label": "Cambiar el pedido escrito por cuenta propia.",
            "explanation": "Cambiar el pedido sin consultar borra lo que realmente se solicitó. Revisa de nuevo quién puede aclarar la discrepancia."
          },
          "option:rtg-2026:m01:aula-01:i1:c": {
            "label": "Avisar a la cocina y verificar el pedido.",
            "explanation": "Llevaste la discrepancia a quienes pueden aclararla antes de seguir. Ese es el hábito que entrena esta unidad."
          },
          "option:rtg-2026:m01:aula-01:i1:d": {
            "label": "Preguntar al cliente de la mesa de al lado que lo vio todo.",
            "explanation": "La mesa de al lado no responde por el pedido. Revisa quién tomó la solicitud y quién preparó el plato."
          }
        }
      },
      "interaction:rtg-2026:m01:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada situación de la sala simulada en el grupo que le corresponde.",
        "help": "Para cada tarjeta pregúntate: ¿esto produce la imagen, la interpreta o muestra una discrepancia?",
        "feedback": {
          "correct": "Lo separaste con claridad: adquirir y orientar son tareas técnicas, interpretar e indicar son decisiones clínicas, y las discrepancias requieren apoyo del equipo.",
          "incorrect": "Revisa de nuevo: en cada tarjeta, pregúntate si la acción produce la imagen, concluye algo sobre ella, elige el examen o detecta una discrepancia."
        },
        "prompt": "Clasifica cada situación de la sala simulada en el grupo que le corresponde.",
        "categories": {
          "group:rtg-2026:m01:aula-01:i2:a": "Tarea técnica",
          "group:rtg-2026:m01:aula-01:i2:b": "Decisión clínica",
          "group:rtg-2026:m01:aula-01:i2:c": "Pedir apoyo"
        },
        "items": {
          "item:rtg-2026:m01:aula-01:i2:1": "Posicionar al paciente y verificar el encuadre",
          "item:rtg-2026:m01:aula-01:i2:4": "Elegir qué examen responde a los síntomas",
          "item:rtg-2026:m01:aula-01:i2:5": "La solicitud no coincide con el relato del paciente",
          "item:rtg-2026:m01:aula-01:i2:2": "Decir qué muestra la imagen",
          "item:rtg-2026:m01:aula-01:i2:3": "Orientar al paciente durante el examen"
        }
      },
      "interaction:rtg-2026:m01:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: La Sra. Marta pregunta si puedes decirle si su hueso está roto. Juzga cada respuesta según tu papel en esta simulación.",
        "help": "Busca la respuesta que oriente a la paciente sin decir qué muestra la imagen.",
        "feedback": {
          "correct": "Evaluaste las cuatro respuestas: solo la que explica quién revisa la imagen y de dónde llega el informe orienta sin interpretar.",
          "incorrect": "Relee cada respuesta y pregúntate: ¿interpreta la imagen, indica un nuevo examen, deja a la paciente sin guía o explica cómo se entregan los resultados?"
        },
        "prompt": "La Sra. Marta pregunta si puedes decirle si su hueso está roto. Juzga cada respuesta según tu papel en esta simulación.",
        "statements": {
          "statement:rtg-2026:m01:aula-01:i3:1": {
            "text": "Decir \"por la imagen, no parece haber nada roto\" entra dentro de tu papel.",
            "explanation": "Falso: decir qué muestra la imagen es interpretar, y la interpretación corresponde a quien el servicio habilita para emitir el informe."
          },
          "statement:rtg-2026:m01:aula-01:i3:2": {
            "text": "Explicar quién evalúa la imagen y que el resultado llega en el informe la orienta sin interpretar.",
            "explanation": "Verdadero: orientaste a la paciente sin interpretar, explicando quién evalúa la imagen y dónde aparece el resultado."
          },
          "statement:rtg-2026:m01:aula-01:i3:3": {
            "text": "Ofrecer repetir el examen ahora mismo para que se quede tranquila entra en tu papel.",
            "explanation": "Falso: repetir para tranquilizarla implicaría indicar una nueva exposición, y esa decisión queda fuera de la adquisición."
          },
          "statement:rtg-2026:m01:aula-01:i3:4": {
            "text": "Responder \"no puedo decir nada, pregunte después\" cumple tu tarea de orientar a la paciente.",
            "explanation": "Falso: esa respuesta evita interpretar, pero deja a la paciente sin orientación, y orientarla forma parte de tu tarea."
          }
        }
      },
      "interaction:rtg-2026:m01:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces ahora, antes de iniciar cualquier adquisición?",
        "help": "La solicitud y el relato del paciente no coinciden. ¿Quién puede aclarar cuál aplica?",
        "feedback": {
          "correct": "Hiciste una pausa antes de la adquisición y llevaste la discrepancia a quien puede aclarar la solicitud de examen.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces ahora, antes de iniciar cualquier adquisición?",
        "context": "En la simulación, la solicitud de examen ficticia dice \"radiografía de muñeca derecha\". Al entrar en la sala, el paciente simulado, el Sr. Jorge, levanta la muñeca izquierda y dice que es la que se lesionó. La Profa. Lia está en la sala contigua.",
        "options": {
          "option:rtg-2026:m01:aula-01:i4:a": {
            "label": "Hacer la radiografía de la muñeca derecha, como dice la solicitud.",
            "explanation": "Seguir la solicitud ignora lo que relató el paciente. Mientras la discrepancia siga abierta, la adquisición no comienza."
          },
          "option:rtg-2026:m01:aula-01:i4:b": {
            "label": "Hacer la radiografía de la muñeca izquierda, como él describió.",
            "explanation": "Cambiar la región anatómica por tu cuenta modifica el examen solicitado. Recuerda tu papel: esa decisión queda fuera de la adquisición."
          },
          "option:rtg-2026:m01:aula-01:i4:c": {
            "label": "Hacer la radiografía de ambas muñecas para estar seguro.",
            "explanation": "Adquirir ambas añade una exposición que nadie indicó. Revisa de nuevo qué exige una discrepancia."
          },
          "option:rtg-2026:m01:aula-01:i4:d": {
            "label": "Hacer una pausa, describir la discrepancia y llamar a Lia.",
            "explanation": "Hiciste una pausa antes de la adquisición y llevaste la discrepancia a quien puede aclarar la solicitud de examen."
          }
        }
      },
      "interaction:rtg-2026:m01:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la recepción simulada de TC, un familiar te pide un \"adelanto rápido\" sobre si el estudio de su padre salió normal. Viste la imagen durante la adquisición. ¿Cuál es tu papel?",
        "help": "Pregúntate: ¿esto es adquirir, interpretar u orientar sobre cómo llegan los resultados?",
        "feedback": {
          "correct": "Atendiste la consulta y explicaste cómo obtener los resultados sin interpretar la imagen.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la recepción simulada de TC, un familiar te pide un \"adelanto rápido\" sobre si el estudio de su padre salió normal. Viste la imagen durante la adquisición. ¿Cuál es tu papel?",
        "options": {
          "option:rtg-2026:m01:aula-01:i5:a": {
            "label": "Decir que parecía normal para tranquilizar a la familia.",
            "explanation": "Decir que parecía normal es interpretar la imagen. Recuerda la regla: haber visto la imagen no cambia tu papel."
          },
          "option:rtg-2026:m01:aula-01:i5:b": {
            "label": "Explicar que los resultados llegan en el informe.",
            "explanation": "Atendiste la consulta y explicaste cómo obtener los resultados sin interpretar la imagen."
          },
          "option:rtg-2026:m01:aula-01:i5:c": {
            "label": "Mostrar la imagen en pantalla para que ellos decidan.",
            "explanation": "Mostrar la pantalla expone el examen y traslada la interpretación a quien no puede hacerla. Revisa de nuevo tu papel."
          },
          "option:rtg-2026:m01:aula-01:i5:d": {
            "label": "Decirles que vuelvan otro día sin dar explicación.",
            "explanation": "Enviarlos de regreso sin explicar los deja sin orientación. Repasa lo que sí puedes informar."
          }
        }
      },
      "step:rtg-2026:m01:aula-01:fecho": {
        "kind": "presentation",
        "title": "Conocer tu papel",
        "body": "Ahora puedes separar las tareas técnicas de las decisiones clínicas y reconocer el momento de llevar una duda al equipo. En las próximas lecciones, este límite aparece en cada etapa del recorrido del paciente.",
        "dialogue": {
          "lines": [
            {
              "text": "Si tienes dudas, pregunta. Preferimos que nos llames ahora antes que descubrir un problema después."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m01:aula-02": {
      "step:rtg-2026:m01:aula-02:abertura": {
        "kind": "presentation",
        "title": "Identificación del paciente y comunicación",
        "body": "Hoy aprenderás a verificar la identidad de una persona sin inducir la respuesta y a explicar un paso en lenguaje sencillo.",
        "dialogue": {
          "setting": "Pasillo del servicio simulado de diagnóstico por imagen",
          "lines": [
            {
              "text": "Una vez llamé \"María\" en el pasillo y se pusieron de pie tres personas. Desde ese día, nunca confío solo en llamar un nombre."
            },
            {
              "text": "¿Pero qué pasa si la persona ya está en la sala correcta a la hora correcta?"
            },
            {
              "text": "La sala y el horario te dicen dónde está alguien. ¿Qué te dice quién es?"
            }
          ]
        }
      },
      "step:rtg-2026:m01:aula-02:conceito": {
        "kind": "presentation",
        "title": "Preguntar, comparar, explicar",
        "body": "Antes de cualquier paso, confirma con quién hablas. Pide a la persona que diga sus propios datos y compáralos con la pulsera o la historia clínica. La OMS recomienda dos identificadores, como nombre completo y fecha de nacimiento, nunca el número de habitación. Decir un nombre y esperar un sí induce la respuesta: alguien que escuchó mal puede asentir. El lugar en la fila, la sala o la cama nunca identifican a nadie. Si algo no coincide, haz una pausa y pide apoyo. Confirmada la identidad, explica el paso con palabras cotidianas y comprueba que comprendió. Aquí todas las historias clínicas y pulseras son simuladas.",
        "keyPoints": [
          "La persona dice sus datos; tú los comparas con el registro.",
          "Al menos dos identificadores, nunca la sala ni el orden en la fila.",
          "Explica sin jerga y verifica la comprensión."
        ]
      },
      "interaction:rtg-2026:m01:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior separaste tres tipos de situación. En simulación, el nombre que dice la persona difiere de la historia clínica. ¿En qué categoría encaja?",
        "help": "Recuerda la tercera situación de la lección anterior: ¿qué haces cuando algo no coincide?",
        "feedback": {
          "correct": "Algo no coincide, así que es una duda: describe lo que encontraste y pide apoyo antes de seguir.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior separaste tres tipos de situación. En simulación, el nombre que dice la persona difiere de la historia clínica. ¿En qué categoría encaja?",
        "options": {
          "option:rtg-2026:m01:aula-02:i1:a": {
            "label": "Tarea técnica: basta con ajustar el equipo.",
            "explanation": "Ajustar el equipo no resuelve una discrepancia de nombre. Retoma los tres tipos de situación."
          },
          "option:rtg-2026:m01:aula-02:i1:b": {
            "label": "Decisión clínica: interpretar y resolverlo.",
            "explanation": "Aquí no hay ninguna imagen que interpretar. Lo que tienes es un registro que no coincide."
          },
          "option:rtg-2026:m01:aula-02:i1:c": {
            "label": "Duda: describirlo y consultar al equipo.",
            "explanation": "Algo no coincide, así que es una duda: describe lo que encontraste y pide apoyo antes de seguir."
          },
          "option:rtg-2026:m01:aula-02:i1:d": {
            "label": "Rutina: seguir con el nombre de la historia clínica.",
            "explanation": "Elegir el nombre de la historia clínica descarta la discrepancia sin resolverla. Revisa la tercera categoría."
          }
        }
      },
      "interaction:rtg-2026:m01:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Antes de practicar, predice y completa la frase sobre verificación de identidad usando el banco de palabras.",
        "help": "Piensa en la diferencia entre pedir los datos y hacer una pregunta que se responde con un sí.",
        "feedback": {
          "correct": "Cuando la persona dice sus datos, aporta la información por sí misma. Un sí a un nombre que tú dijiste puede ser solo alguien que escuchó mal.",
          "incorrect": "Relee la consigna: si el nombre ya está en tu pregunta, la persona solo tiene que asentir. Pídele que diga su nombre completo y fecha de nacimiento."
        },
        "prompt": "Antes de practicar, predice y completa la frase sobre verificación de identidad usando el banco de palabras.",
        "segments": [
          "Al verificar la identidad, pide a la persona que ",
          " su nombre y fecha de nacimiento, no que solo responda ",
          " a un nombre que tú dijiste."
        ],
        "tokens": {
          "token:rtg-2026:m01:aula-02:i2:5": "oculte",
          "token:rtg-2026:m01:aula-02:i2:1": "diga",
          "token:rtg-2026:m01:aula-02:i2:2": "sí",
          "token:rtg-2026:m01:aula-02:i2:4": "inicial",
          "token:rtg-2026:m01:aula-02:i2:3": "no"
        }
      },
      "interaction:rtg-2026:m01:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena las cuatro tarjetas según la secuencia en que ocurren en esta simulación.",
        "help": "En cada tarjeta pregúntate: ¿qué debe estar confirmado antes de este paso?",
        "feedback": {
          "correct": "La verificación va antes que la explicación, y la comprensión va antes de avanzar. Esto aplica a este flujo; cada servicio define su propio procedimiento.",
          "incorrect": "Reconstruye la secuencia: cada tarjeta depende de lo confirmado antes. Sin identidad verificada, la explicación todavía no comienza."
        },
        "prompt": "Ordena las cuatro tarjetas según la secuencia en que ocurren en esta simulación.",
        "items": {
          "item:rtg-2026:m01:aula-02:i3:4": "Comprobar que la persona comprendió antes de continuar",
          "item:rtg-2026:m01:aula-02:i3:2": "Comparar la respuesta con la pulsera y la historia clínica simuladas",
          "item:rtg-2026:m01:aula-02:i3:1": "Pedir a la persona que diga su nombre completo y fecha de nacimiento",
          "item:rtg-2026:m01:aula-02:i3:3": "Cuando los datos coincidan, explicar el paso en lenguaje sencillo"
        }
      },
      "interaction:rtg-2026:m01:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces en este escenario antes de explicar el paso?",
        "help": "Dos registros no coinciden. ¿Te corresponde decidir cuál es el correcto?",
        "feedback": {
          "correct": "Una discrepancia detiene el flujo: hiciste una pausa y pediste apoyo en lugar de elegir entre fechas.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces en este escenario antes de explicar el paso?",
        "context": "En la simulación, el Sr. Jorge dice su nombre completo y coincide con la historia clínica simulada. Al dar su fecha de nacimiento, dice 12 de marzo de 1960. La pulsera simulada muestra 21 de marzo de 1960. Él comenta que \"debe haber sido un error de escritura\".",
        "options": {
          "option:rtg-2026:m01:aula-02:i4:a": {
            "label": "Continuar, ya que su nombre completo coincidió.",
            "explanation": "Un identificador que coincide no anula el otro. Con una discrepancia en la fecha de nacimiento, la identidad sigue sin confirmarse."
          },
          "option:rtg-2026:m01:aula-02:i4:b": {
            "label": "Escribir la fecha que él dijo sobre la pulsera.",
            "explanation": "Modificar el registro no es tu tarea en este ejercicio. Recuerda la regla: las discrepancias se llevan al equipo."
          },
          "option:rtg-2026:m01:aula-02:i4:c": {
            "label": "Quedarte con la fecha de la pulsera y seguir.",
            "explanation": "Elegir una de las dos fechas no establece cuál es la correcta. Revisa de nuevo qué exige una discrepancia."
          },
          "option:rtg-2026:m01:aula-02:i4:d": {
            "label": "Hacer una pausa y pedir apoyo al equipo.",
            "explanation": "Una discrepancia detiene el flujo: hiciste una pausa y pediste apoyo en lugar de elegir entre fechas."
          }
        }
      },
      "interaction:rtg-2026:m01:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: La Sra. Marta se hace su primera radiografía de tórax y su identidad ya está verificada. Juzga cada afirmación sobre cómo explicar el paso.",
        "help": "Lee cada frase como si nunca hubieras entrado antes en una sala de imagen.",
        "feedback": {
          "correct": "Separaste las explicaciones en lenguaje sencillo que comprueban la comprensión de la jerga o las órdenes que la omiten.",
          "incorrect": "Relee cada afirmación y pregúntate: ¿la paciente conoce estas palabras y la frase comprueba si entendió o solo exige obediencia?"
        },
        "prompt": "La Sra. Marta se hace su primera radiografía de tórax y su identidad ya está verificada. Juzga cada afirmación sobre cómo explicar el paso.",
        "statements": {
          "statement:rtg-2026:m01:aula-02:i5:1": {
            "text": "\"Colóquese aquí, respire hondo y contenga el aire\" usa palabras cotidianas.",
            "explanation": "Verdadero: la frase describe el paso con palabras sencillas, sin términos que la paciente desconozca."
          },
          "statement:rtg-2026:m01:aula-02:i5:2": {
            "text": "Términos como bipedestación y apnea inspiratoria máxima son ideales para explicarle el paso.",
            "explanation": "Falso: esos términos son precisos para el equipo, pero la paciente no los conoce. Explicar requiere lenguaje sencillo."
          },
          "statement:rtg-2026:m01:aula-02:i5:3": {
            "text": "Pedirle que muestre cómo se colocará comprueba si comprendió.",
            "explanation": "Verdadero: mostrar lo que hará hace visible su comprensión para que puedas ajustar antes de continuar."
          },
          "statement:rtg-2026:m01:aula-02:i5:4": {
            "text": "Decir \"no hace falta entender, solo siga mis indicaciones\" verifica la comprensión.",
            "explanation": "Falso: esa frase omite la comprensión en lugar de verificarla y deja a la paciente insegura sobre lo que va a ocurrir."
          }
        }
      },
      "step:rtg-2026:m01:aula-02:fecho": {
        "kind": "presentation",
        "title": "Verificar antes de avanzar",
        "body": "Ahora puedes pedir identificadores sin inducir la respuesta, comparar con el registro, hacer una pausa ante una discrepancia y explicar un paso en lenguaje sencillo. Cada servicio define su procedimiento; aquí una discrepancia significa pausa y apoyo.",
        "dialogue": {
          "lines": [
            {
              "text": "Con buenas preguntas nunca tienes que adivinar. A continuación veremos la higiene de las manos."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m01:aula-03": {
      "step:rtg-2026:m01:aula-03:abertura": {
        "kind": "presentation",
        "title": "Control de infecciones en el flujo",
        "body": "Hoy aprenderás a ubicar cuándo corresponden la higiene de las manos, las barreras y la limpieza entre pacientes en un flujo simulado.",
        "dialogue": {
          "setting": "Sala de rayos X simulada, entre dos exámenes",
          "lines": [
            {
              "text": "Ni siquiera toqué al paciente, solo el detector y la mesa. ¿Igual necesito hacer higiene de las manos?"
            },
            {
              "text": "La mesa lo tocó a él y tú tocaste la mesa. ¿Y dónde se va a recostar el próximo paciente?"
            },
            {
              "text": "¿Qué camino podría seguir un germen desde aquí hasta la siguiente persona?"
            }
          ]
        }
      },
      "step:rtg-2026:m01:aula-03:conceito": {
        "kind": "presentation",
        "title": "Romper la cadena",
        "body": "Los microorganismos pasan de una persona a otra a través de manos y superficies. La higiene de las manos rompe esa cadena en cinco momentos: antes de tocar al paciente, antes de un procedimiento limpio o aséptico, después del riesgo de exposición a líquidos corporales, después de tocar al paciente y después del contacto con el entorno del paciente. Los guantes, mascarillas y batas se usan cuando existe posibilidad de exposición. Los guantes nunca sustituyen la higiene de las manos: higienízalas apenas te los quites. La mesa, el apoyo para el mentón, el soporte del detector y los marcadores de lado se limpian entre pacientes según la rutina del servicio.",
        "keyPoints": [
          "Cinco momentos: dos antes y tres después.",
          "Los guantes son una barrera adicional; nunca sustituyen la higiene de las manos.",
          "Las superficies tocadas se limpian entre pacientes."
        ]
      },
      "interaction:rtg-2026:m01:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Antes de revisar las barreras, retoma la lección anterior. En simulación, ¿cuál es el primer paso al recibir a un paciente en la sala?",
        "help": "Recuerda la secuencia de la lección anterior: ¿qué viene antes de explicar el paso?",
        "feedback": {
          "correct": "La identificación abre el flujo: la persona dice sus datos y tú los comparas con el registro.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Antes de revisar las barreras, retoma la lección anterior. En simulación, ¿cuál es el primer paso al recibir a un paciente en la sala?",
        "options": {
          "option:rtg-2026:m01:aula-03:i1:a": {
            "label": "Explicar el paso en lenguaje sencillo.",
            "explanation": "La explicación llega después. Recuerda: antes de explicar debes confirmar con quién estás hablando."
          },
          "option:rtg-2026:m01:aula-03:i1:b": {
            "label": "Pedirle que diga sus propios identificadores.",
            "explanation": "La identificación abre el flujo: la persona dice sus datos y tú los comparas con el registro."
          },
          "option:rtg-2026:m01:aula-03:i1:c": {
            "label": "Posicionar al paciente y ajustar el equipo.",
            "explanation": "Posicionar antes de verificar la identidad omite un paso de seguridad. Repasa la secuencia de la última lección."
          },
          "option:rtg-2026:m01:aula-03:i1:d": {
            "label": "Verificar la sala programada y la hora de cita.",
            "explanation": "La sala y la hora indican dónde estaba programado alguien, no quién es."
          }
        }
      },
      "interaction:rtg-2026:m01:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada situación de la sala simulada según si la higiene de las manos ocurre antes o después del contacto.",
        "help": "En cada caso, ¿el contacto va a ocurrir o ya pasó? ¿Con persona, superficie o líquido?",
        "feedback": {
          "correct": "Dos momentos ocurren antes del contacto y tres después: tras tocar al paciente, tras tocar superficies cercanas y tras riesgo de líquidos corporales.",
          "incorrect": "Revisa de nuevo: en cada tarjeta pregúntate si el contacto está por ocurrir o ya ocurrió, y con qué: persona, superficie o líquido."
        },
        "prompt": "Clasifica cada situación de la sala simulada según si la higiene de las manos ocurre antes o después del contacto.",
        "categories": {
          "group:rtg-2026:m01:aula-03:i2:a": "Antes del contacto",
          "group:rtg-2026:m01:aula-03:i2:b": "Después del contacto"
        },
        "items": {
          "item:rtg-2026:m01:aula-03:i2:3": "Preparas un procedimiento limpio o aséptico",
          "item:rtg-2026:m01:aula-03:i2:2": "Acabas de posicionar el hombro del Sr. Jorge",
          "item:rtg-2026:m01:aula-03:i2:1": "Vas a ayudar a la Sra. Marta a subir a la mesa",
          "item:rtg-2026:m01:aula-03:i2:5": "Recogiste una sábana con líquido corporal simulado",
          "item:rtg-2026:m01:aula-03:i2:4": "Solo ajustaste la mesa donde estuvo el Sr. Jorge"
        }
      },
      "interaction:rtg-2026:m01:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena este flujo de simulación desde el primer paciente hasta dejar la sala lista para el siguiente.",
        "help": "Sigue las pistas de tiempo en cada tarjeta: antes de tocar, justo después, al salir, tras limpiar.",
        "feedback": {
          "correct": "La higiene de las manos enmarca cada contacto y las superficies se limpian antes del siguiente paciente. Cada servicio define su rutina de limpieza.",
          "incorrect": "Reconstruye el recorrido: cada contacto con el paciente o la superficie va acompañado de higiene de las manos. Revisa las pistas de tiempo."
        },
        "prompt": "Ordena este flujo de simulación desde el primer paciente hasta dejar la sala lista para el siguiente.",
        "items": {
          "item:rtg-2026:m01:aula-03:i3:2": "Ayudar al paciente a posicionarse y adquirir la imagen",
          "item:rtg-2026:m01:aula-03:i3:1": "Realizar higiene de las manos antes de tocar al paciente",
          "item:rtg-2026:m01:aula-03:i3:4": "Limpiar la mesa y los soportes cuando el paciente salga",
          "item:rtg-2026:m01:aula-03:i3:5": "Realizar higiene de las manos tras limpiar, antes del siguiente",
          "item:rtg-2026:m01:aula-03:i3:3": "Realizar higiene de las manos justo después del último contacto"
        }
      },
      "interaction:rtg-2026:m01:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cuál es el siguiente paso antes de recibir a la Sra. Marta?",
        "help": "¿Que las manos se vean limpias significa que estén limpias? Piensa en qué hacen y qué no hacen los guantes.",
        "feedback": {
          "correct": "Realizaste higiene de las manos apenas te quitaste los guantes, antes de tocar a la siguiente persona o la sala.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cuál es el siguiente paso antes de recibir a la Sra. Marta?",
        "context": "En simulación, te pusiste guantes para recoger una sábana con líquido corporal simulado. Desechaste la sábana y los guantes. La siguiente paciente, la Sra. Marta, ya está en la puerta y la agenda viene atrasada. Tus manos se ven limpias.",
        "options": {
          "option:rtg-2026:m01:aula-03:i4:a": {
            "label": "Recibirla: los guantes ya protegieron tus manos.",
            "explanation": "Los guantes se contaminan igual que las manos, y quitárselos también implica contacto. Revisa qué sigue al retirarlos."
          },
          "option:rtg-2026:m01:aula-03:i4:b": {
            "label": "Ponerte un par de guantes nuevos y recibirla.",
            "explanation": "Guantes nuevos sobre manos sin higienizar dejan la cadena abierta. Revisa de nuevo el papel de los guantes."
          },
          "option:rtg-2026:m01:aula-03:i4:c": {
            "label": "Hacer higiene de las manos antes de todo contacto.",
            "explanation": "Realizaste higiene de las manos apenas te quitaste los guantes, antes de tocar a la siguiente persona o la sala."
          },
          "option:rtg-2026:m01:aula-03:i4:d": {
            "label": "Secarte las manos en la bata y continuar.",
            "explanation": "Limpiar las manos en la bata no elimina gérmenes y contamina la bata. Repasa los cinco momentos."
          }
        }
      },
      "interaction:rtg-2026:m01:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: El paciente apoyó el mentón y las manos en el soporte del detector y salió; ya se llamó al siguiente paciente. Selecciona todas las acciones que deben ocurrir primero.",
        "help": "Haz la lista de qué tocó el paciente y qué tocarás tú a continuación.",
        "feedback": {
          "correct": "Rompiste ambas vías: la superficie que tocó el paciente y las manos que tocarán a la siguiente persona.",
          "incorrect": "Revisa ambas fuentes de riesgo: el soporte tocado y tus manos. Las señales visibles no deciden la limpieza, y ni guantes ni delantal plomado la reemplazan."
        },
        "prompt": "El paciente apoyó el mentón y las manos en el soporte del detector y salió; ya se llamó al siguiente paciente. Selecciona todas las acciones que deben ocurrir primero.",
        "options": {
          "option:rtg-2026:m01:aula-03:i5:a": {
            "label": "Esperar señales visibles de infección en el paciente.",
            "explanation": "La limpieza entre pacientes nunca depende de señales visibles. Recuerda: la superficie fue tocada."
          },
          "option:rtg-2026:m01:aula-03:i5:b": {
            "label": "Limpiar los soportes que tocó el paciente.",
            "explanation": "El apoyo para el mentón y el soporte del detector pueden contaminarse y se limpian entre pacientes."
          },
          "option:rtg-2026:m01:aula-03:i5:c": {
            "label": "Cubrir los soportes con un delantal plomado.",
            "explanation": "Un delantal plomado protege contra la radiación, no contra microorganismos. Revisa qué riesgo está en juego."
          },
          "option:rtg-2026:m01:aula-03:i5:d": {
            "label": "Hacer higiene de las manos antes del siguiente.",
            "explanation": "La higiene de las manos rompe la cadena de transmisión entre personas, y los guantes nunca la sustituyen."
          },
          "option:rtg-2026:m01:aula-03:i5:e": {
            "label": "Cambiar únicamente los guantes usados en el examen.",
            "explanation": "Cambiar los guantes no limpia el soporte ni sustituye la higiene de las manos."
          }
        }
      },
      "step:rtg-2026:m01:aula-03:fecho": {
        "kind": "presentation",
        "title": "Higiene de las manos y limpieza",
        "body": "Ahora puedes ubicar los momentos para la higiene de las manos, el papel de los guantes y la limpieza de superficies entre pacientes en un flujo simulado. Cada servicio define su rutina exacta de limpieza.",
        "dialogue": {
          "lines": [
            {
              "text": "Un atraso en la agenda se recupera. Exponer a alguien a gérmenes no se deshace."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m01:aula-04": {
      "step:rtg-2026:m01:aula-04:abertura": {
        "kind": "presentation",
        "title": "Seguridad antes de la imagen",
        "body": "Hoy aprenderás a reconocer una condición previa a la adquisición que exige hacer una pausa y verificar con el equipo.",
        "dialogue": {
          "setting": "Sala de imagen simulada, antes de la adquisición",
          "lines": [
            {
              "text": "Disculpe, una consulta rápida: tengo retraso menstrual. ¿Hay algún problema si me hacen la radiografía hoy?",
              "name": "Sra. Marta"
            },
            {
              "text": "La solicitud parece correcta, la sala está lista... y ahora no sé si debo continuar."
            },
            {
              "text": "¿Qué cambió entre la solicitud que leíste y lo que ella acaba de decirte?"
            }
          ]
        }
      },
      "step:rtg-2026:m01:aula-04:conceito": {
        "kind": "presentation",
        "title": "Cuándo hacer una pausa antes de seguir",
        "body": "Antes de adquirir, el equipo verifica persona correcta, examen correcto, lado correcto y si la historia clínica coincide con la solicitud. Ciertos datos exigen una pausa: discrepancia entre solicitud e historia clínica, posible embarazo antes de un examen con radiación ionizante, o un implante u objeto metálico en el paciente o acompañante antes de entrar en la sala de RM. Hacer una pausa no es cancelar. Un posible embarazo no prohíbe automáticamente el examen: el médico evalúa beneficio y riesgo. En RM, algunos implantes pueden estudiarse bajo condiciones específicas y el equipo necesita el tipo exacto. Tu papel es notar, pausar, informar lo escuchado y pedir apoyo.",
        "keyPoints": [
          "¿Persona, examen, lado e historia clínica coinciden con la solicitud?",
          "Posible embarazo o implante: hacer una pausa y verificar.",
          "Hacer una pausa no es cancelar: decide el equipo responsable."
        ]
      },
      "interaction:rtg-2026:m01:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Retoma la lección anterior: usaste guantes en un paso de simulación y acabas de quitártelos. ¿Qué viene ahora?",
        "help": "Recuerda la lección anterior: los guantes son una barrera adicional. ¿Sustituyen algo?",
        "feedback": {
          "correct": "La higiene de las manos va justo después de quitarse los guantes: los guantes nunca la sustituyen.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Retoma la lección anterior: usaste guantes en un paso de simulación y acabas de quitártelos. ¿Qué viene ahora?",
        "options": {
          "option:rtg-2026:m01:aula-04:i1:a": {
            "label": "Hacer higiene de las manos antes del próximo contacto.",
            "explanation": "La higiene de las manos va justo después de quitarse los guantes: los guantes nunca la sustituyen."
          },
          "option:rtg-2026:m01:aula-04:i1:b": {
            "label": "Continuar, porque los guantes mantuvieron limpias tus manos.",
            "explanation": "Los guantes se contaminan y las manos también pueden contaminarse al retirarlos. Repasa la regla anterior."
          },
          "option:rtg-2026:m01:aula-04:i1:c": {
            "label": "Guardar los guantes para el siguiente paso.",
            "explanation": "Los guantes usados trasladan contaminación al siguiente contacto. Revisa qué corresponde tras quitarlos."
          },
          "option:rtg-2026:m01:aula-04:i1:d": {
            "label": "Lavarte las manos solo si hay suciedad visible.",
            "explanation": "La contaminación no necesita ser visible. La higiene después de usar guantes nunca depende del aspecto."
          }
        }
      },
      "interaction:rtg-2026:m01:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: La Sra. Marta dijo que tiene retraso menstrual y la solicitud es para una radiografía de abdomen. Juzga cada afirmación sobre lo que ocurre ahora.",
        "help": "¿Hacer una pausa y cancelar son lo mismo? ¿Quién evalúa beneficio y riesgo?",
        "feedback": {
          "correct": "Viste que un dato nuevo exige pausa y evaluación médica, y que pausar no es cancelar ni seguir sin consultar.",
          "incorrect": "Repasa la regla: un posible embarazo no prohíbe el examen por sí solo y la solicitud no tenía ese dato. El equipo hace una pausa y el médico evalúa beneficio y riesgo."
        },
        "prompt": "La Sra. Marta dijo que tiene retraso menstrual y la solicitud es para una radiografía de abdomen. Juzga cada afirmación sobre lo que ocurre ahora.",
        "statements": {
          "statement:rtg-2026:m01:aula-04:i2:1": {
            "text": "Un posible embarazo prohíbe automáticamente el examen y se cancela en el acto.",
            "explanation": "Falso: un posible embarazo no prohíbe automáticamente un examen. El médico evalúa el beneficio y el riesgo."
          },
          "statement:rtg-2026:m01:aula-04:i2:2": {
            "text": "El equipo hace una pausa y el médico evalúa el caso.",
            "explanation": "Verdadero: el dato nuevo llega a quien decide, y determinar cómo seguir con el examen es una evaluación médica."
          },
          "statement:rtg-2026:m01:aula-04:i2:3": {
            "text": "Como la solicitud ya estaba emitida, el examen continúa sin más consulta.",
            "explanation": "Falso: la solicitud se emitió sin este dato. Algo cambió y el equipo debe saberlo primero."
          },
          "statement:rtg-2026:m01:aula-04:i2:4": {
            "text": "Hacer una pausa en un examen no equivale a cancelarlo.",
            "explanation": "Verdadero: pausar significa detenerse para verificar, y la decisión siguiente corresponde a quien responde por el examen."
          }
        }
      },
      "interaction:rtg-2026:m01:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada dato que surge antes de la adquisición simulada con lo que exige de tu parte.",
        "help": "Para cada dato, nombra en una palabra qué sigue sin confirmarse.",
        "feedback": {
          "correct": "En todos los casos hiciste una pausa y llevaste el dato a quien decide. Solo cambia qué falta aclarar: embarazo, dispositivo, lado o identidad.",
          "incorrect": "Revisa de nuevo: en cada dato pregúntate qué sigue sin confirmarse, si embarazo, dispositivo implantado, lateralidad o identidad."
        },
        "prompt": "Relaciona cada dato que surge antes de la adquisición simulada con lo que exige de tu parte.",
        "pairs": {
          "pair:rtg-2026:m01:aula-04:i3:1": {
            "left": "\"Creo que podría estar embarazada.\"",
            "right": "Pausar el examen con radiación y avisar al equipo"
          },
          "pair:rtg-2026:m01:aula-04:i3:2": {
            "left": "\"Tengo un marcapasos.\" (antes de RM)",
            "right": "Permanecer fuera de la sala; el equipo verifica el tipo"
          },
          "pair:rtg-2026:m01:aula-04:i3:3": {
            "left": "Solicitud: rodilla derecha. Dolor: izquierda.",
            "right": "Hacer una pausa y aclarar el lado con el equipo"
          },
          "pair:rtg-2026:m01:aula-04:i3:4": {
            "left": "El nombre dicho difiere de la historia clínica",
            "right": "Detenerse hasta confirmar la identidad del paciente"
          }
        }
      },
      "interaction:rtg-2026:m01:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces antes de cualquier otro paso?",
        "help": "Surgió un dato nuevo después del formulario. ¿Dónde debe permanecer el paciente mientras se verifica?",
        "feedback": {
          "correct": "Mantuviste al paciente fuera de la sala y comunicaste el dato nuevo al equipo que verifica la seguridad del implante.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces antes de cualquier otro paso?",
        "context": "Simulación en el área previa de seguridad de RM. El formulario simulado del Sr. Jorge tiene marcado \"no\" en todas las líneas. Camino hacia la puerta, comenta: \"Ah, me pusieron un clip en la cabeza en una cirugía hace unos veinte años. ¿Eso cuenta?\". La agenda está atrasada.",
        "options": {
          "option:rtg-2026:m01:aula-04:i4:a": {
            "label": "Continuar: lo que cuenta es el formulario firmado.",
            "explanation": "Lo que dijo no coincide con el formulario. Nadie entra en la sala de RM hasta que el equipo resuelva la discrepancia."
          },
          "option:rtg-2026:m01:aula-04:i4:b": {
            "label": "Hacerlo pasar y observar si siente algo.",
            "explanation": "Dentro de la sala, el campo magnético puede actuar sobre el implante. Recuerda: la verificación ocurre afuera."
          },
          "option:rtg-2026:m01:aula-04:i4:c": {
            "label": "Decirle que los clips antiguos no presentan riesgo.",
            "explanation": "Autorizar un implante no es tu papel, y el equipo necesita el tipo exacto. Revisa tu alcance."
          },
          "option:rtg-2026:m01:aula-04:i4:d": {
            "label": "Hacer una pausa fuera de la sala y avisar al equipo.",
            "explanation": "Mantuviste al paciente fuera de la sala y comunicaste el dato nuevo al equipo que verifica la seguridad del implante."
          }
        }
      },
      "interaction:rtg-2026:m01:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la frase que resuelve una discrepancia entre la solicitud y la historia clínica usando el banco de palabras.",
        "help": "Compara lo escrito en la solicitud con lo que relata el paciente.",
        "feedback": {
          "correct": "La solicitud y la historia clínica no coinciden, así que haces una pausa y llevas la discrepancia al equipo responsable en lugar de cambiar la región solo.",
          "incorrect": "Repasa las verificaciones previas: si el relato no coincide con la solicitud, el examen no comienza. Lo aclara el equipo, no tú por tu cuenta."
        },
        "prompt": "Completa la frase que resuelve una discrepancia entre la solicitud y la historia clínica usando el banco de palabras.",
        "segments": [
          "La solicitud es para una TC de tórax, pero el paciente habla de su columna: haces una ",
          " y lo aclaras con el ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m01:aula-04:i5:1": "pausa",
          "token:rtg-2026:m01:aula-04:i5:3": "cambio",
          "token:rtg-2026:m01:aula-04:i5:5": "tomógrafo",
          "token:rtg-2026:m01:aula-04:i5:4": "avance",
          "token:rtg-2026:m01:aula-04:i5:2": "equipo"
        }
      },
      "step:rtg-2026:m01:aula-04:fecho": {
        "kind": "presentation",
        "title": "Notar, pausar, informar",
        "body": "Ahora puedes reconocer datos que exigen una pausa antes de la adquisición e informarlos al equipo con las palabras del paciente. La decisión sobre el examen permanece en el equipo responsable.",
        "dialogue": {
          "lines": [
            {
              "text": "No necesitabas saber la respuesta. Necesitabas detectar la pregunta, y lo hiciste."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m01:aula-05": {
      "step:rtg-2026:m01:aula-05:abertura": {
        "kind": "presentation",
        "title": "Consentimiento, privacidad y respeto",
        "body": "Hoy aprenderás a elegir una comunicación respetuosa y a proteger la información personal de las personas bajo tu cuidado.",
        "dialogue": {
          "setting": "Pasillo del servicio, junto a la sala de espera",
          "lines": [
            {
              "text": "Caio, ¿viste el examen del Sr. Jorge? El de la sala 3 que vino con su hija..."
            },
            {
              "text": "Lo que veo es que estás hablando de él en el pasillo mientras toda la sala de espera escucha."
            },
            {
              "text": "Si ese fuera tu examen, ¿quién querrías que supiera de él?"
            }
          ]
        }
      },
      "step:rtg-2026:m01:aula-05:conceito": {
        "kind": "presentation",
        "title": "Respeto en tres hábitos",
        "body": "El trato respetuoso implica saludar por el nombre, explicar qué ocurrirá y escuchar. La Declaración de Lisboa de la Asociación Médica Mundial afirma la dignidad, la información clara y la autodeterminación. Llama al paciente según el método del servicio sin anunciar el examen. El consentimiento debe ser libre e informado: el paciente puede preguntar, negarse o cambiar de opinión. Si alguien se niega, haz una pausa y llama al equipo. Los datos que identifican al paciente son confidenciales: solo se comparten con consentimiento explícito o según las reglas locales, y únicamente con quienes participan en la atención. Nunca comentes casos en pasillos ni fotografíes pantallas o historias clínicas.",
        "keyPoints": [
          "Saludar por el nombre, explicar con claridad y escuchar.",
          "El consentimiento incluye el derecho a negarse: una negativa implica pausa y apoyo.",
          "Los datos de salud son sensibles: solo lo necesario y solo para quienes participan."
        ]
      },
      "interaction:rtg-2026:m01:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Retoma la lección anterior. Antes de una RM simulada, una persona menciona un implante que no figura en el formulario de seguridad. ¿Qué exige este dato?",
        "help": "Recuerda dónde debe esperar la persona mientras se verifican datos nuevos de seguridad en RM.",
        "feedback": {
          "correct": "La persona permanece fuera de la sala mientras el equipo verifica el tipo exacto de implante.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Retoma la lección anterior. Antes de una RM simulada, una persona menciona un implante que no figura en el formulario de seguridad. ¿Qué exige este dato?",
        "options": {
          "option:rtg-2026:m01:aula-05:i1:a": {
            "label": "Continuar si el formulario ya está firmado.",
            "explanation": "Su declaración contradice el formulario. Recuerda: los datos nuevos requieren verificación antes de entrar."
          },
          "option:rtg-2026:m01:aula-05:i1:b": {
            "label": "Hacer una pausa fuera de la sala y avisar al equipo.",
            "explanation": "La persona permanece fuera de la sala mientras el equipo verifica el tipo exacto de implante."
          },
          "option:rtg-2026:m01:aula-05:i1:c": {
            "label": "Cancelar definitivamente todo el examen.",
            "explanation": "Pausar no es cancelar: algunos implantes pueden estudiarse de forma segura, y el equipo los evalúa."
          },
          "option:rtg-2026:m01:aula-05:i1:d": {
            "label": "Dar un aviso rápido una vez dentro de la sala.",
            "explanation": "Dentro de la sala, el campo magnético puede actuar sobre el implante. Revisa dónde ocurre la verificación."
          }
        }
      },
      "interaction:rtg-2026:m01:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: La sala de espera simulada está llena. Juzga cada forma de llamar a la siguiente persona según respeto y confidencialidad.",
        "help": "¿Qué llamado podría escuchar un desconocido en la sala de espera sin enterarse de nada sobre la salud de esa persona?",
        "feedback": {
          "correct": "Viste que llamar según el método del servicio sin nombrar examen ni motivo protege la privacidad, mientras nombrar examen, aspecto o motivo expone la atención.",
          "incorrect": "Repasa la privacidad: el llamado no debe revelar examen ni motivo, y los identificadores se verifican en privado dentro de la sala."
        },
        "prompt": "La sala de espera simulada está llena. Juzga cada forma de llamar a la siguiente persona según respeto y confidencialidad.",
        "statements": {
          "statement:rtg-2026:m01:aula-05:i2:1": {
            "text": "Llamar \"¿Quién viene para la TC de cráneo?\" respeta la privacidad de la persona.",
            "explanation": "Falso: anunciar el examen revela a todos qué procedimiento se realizará la persona. Revisa formas respetuosas de llamar."
          },
          "statement:rtg-2026:m01:aula-05:i2:2": {
            "text": "Llamar según el método del servicio, sin nombrar el examen ni el motivo, protege la privacidad.",
            "explanation": "Verdadero: identifica a la persona sin exponer detalles de atención, y los identificadores se verifican en privado en la sala."
          },
          "statement:rtg-2026:m01:aula-05:i2:3": {
            "text": "Llamar \"el señor con muletas del fondo\" es una forma respetuosa de dirigirse a él.",
            "explanation": "Falso: señalar un rasgo físico expone a la persona en lugar de dirigirse a ella por su nombre."
          },
          "statement:rtg-2026:m01:aula-05:i2:4": {
            "text": "Llamar a alguien por el motivo de su consulta es un trato respetuoso.",
            "explanation": "Falso: el motivo revela información de salud a toda la sala. Comparte solo lo estrictamente necesario."
          }
        }
      },
      "interaction:rtg-2026:m01:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada situación de simulación con el hábito respetuoso que corresponde.",
        "help": "En cada caso, ¿qué pide la persona: compañía, información, privacidad o el derecho a decir no?",
        "feedback": {
          "correct": "Relacionaste cada situación con su resguardo: guía al acompañante, información clara, confidencialidad y consentimiento que incluye la negativa.",
          "incorrect": "Revisa de nuevo: en cada situación pregúntate qué resguardo está en juego: acompañante, información, confidencialidad o derecho a negarse."
        },
        "prompt": "Relaciona cada situación de simulación con el hábito respetuoso que corresponde.",
        "pairs": {
          "pair:rtg-2026:m01:aula-05:i3:1": {
            "left": "El paciente pide que pase su hija",
            "right": "El apoyo ayuda; el equipo indica si puede entrar y dónde estar"
          },
          "pair:rtg-2026:m01:aula-05:i3:2": {
            "left": "El paciente pregunta qué pasará en la sala",
            "right": "Explicar el paso en lenguaje sencillo y escuchar"
          },
          "pair:rtg-2026:m01:aula-05:i3:3": {
            "left": "Un compañero pide foto de pantalla \"para estudiar\"",
            "right": "Proteger los datos: sin fotos ni envíos personales"
          },
          "pair:rtg-2026:m01:aula-05:i3:4": {
            "left": "El paciente dice que ya no desea el examen",
            "right": "Respetar la negativa: hacer una pausa y llamar al equipo"
          }
        }
      },
      "interaction:rtg-2026:m01:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Un compañero pide una foto de la imagen de la Sra. Marta para un trabajo. Completa la frase con lo que protege los datos.",
        "help": "¿Para qué se adquirió esta imagen? ¿El trabajo de un compañero corresponde a ese fin?",
        "feedback": {
          "correct": "Mantuviste los datos donde corresponden y señalaste la vía correcta: el material de estudio se solicita a quien puede autorizarlo.",
          "incorrect": "Relee la regla: la imagen se obtuvo para la atención y los datos de salud son sensibles. Usa solo lo necesario para la tarea y nunca fotografíes pantallas."
        },
        "prompt": "Un compañero pide una foto de la imagen de la Sra. Marta para un trabajo. Completa la frase con lo que protege los datos.",
        "segments": [
          "Usa solo lo necesario para la ",
          "; el material de estudio se solicita al ",
          ", nunca fotografiando la pantalla."
        ],
        "tokens": {
          "token:rtg-2026:m01:aula-05:i4:5": "prisa",
          "token:rtg-2026:m01:aula-05:i4:1": "tarea",
          "token:rtg-2026:m01:aula-05:i4:2": "instructor",
          "token:rtg-2026:m01:aula-05:i4:3": "curiosidad",
          "token:rtg-2026:m01:aula-05:i4:4": "compañero"
        }
      },
      "interaction:rtg-2026:m01:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué respuesta respeta su decisión y tu papel en la simulación?",
        "help": "Relee lo que dijo. ¿Una agenda llena cambia la decisión que tomó el paciente?",
        "feedback": {
          "correct": "Reconociste su miedo, detuviste el paso y llevaste su negativa al equipo que puede conversar las opciones.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué respuesta respeta su decisión y tu papel en la simulación?",
        "context": "Examen simulado de TC. El Sr. Jorge ya está recostado en la mesa. Cuando explicas que debe quedarse quieto, dice: \"Mire, ya no quiero hacerme esto. Tengo miedo\". La agenda está llena y el equipo está en la sala contigua.",
        "options": {
          "option:rtg-2026:m01:aula-05:i5:a": {
            "label": "\"Es rápido, ya empezamos, ahora no podemos parar.\"",
            "explanation": "Eso niega su derecho a cambiar de opinión. Repasa qué incluye el consentimiento libre e informado."
          },
          "option:rtg-2026:m01:aula-05:i5:b": {
            "label": "\"Está bien. Hago una pausa aquí y llamo al equipo.\"",
            "explanation": "Reconociste su miedo, detuviste el paso y llevaste su negativa al equipo que puede conversar las opciones."
          },
          "option:rtg-2026:m01:aula-05:i5:c": {
            "label": "\"Si se va, pierde la cita y no podrá reprogramarla.\"",
            "explanation": "Amenazar con perder la cita presiona en vez de informar. Un consentimiento bajo presión no es libre."
          },
          "option:rtg-2026:m01:aula-05:i5:d": {
            "label": "\"Hagamos solo esta parte y después usted decide.\"",
            "explanation": "Avanzar un poco más sigue ignorando su negativa. Revisa de nuevo qué hacer cuando alguien se niega."
          }
        }
      },
      "step:rtg-2026:m01:aula-05:fecho": {
        "kind": "presentation",
        "title": "Cuidar también es proteger",
        "body": "Ahora puedes llamar y orientar a las personas con respeto, reconocer la negativa como motivo de pausa y limitar la información de atención a quienes la necesitan.",
        "dialogue": {
          "lines": [
            {
              "text": "Entendido. Hablaré sobre el Sr. Jorge con el equipo de atención en privado y compartiré solo lo necesario."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m01:aula-06": {
      "step:rtg-2026:m01:aula-06:abertura": {
        "kind": "presentation",
        "title": "Un flujo seguro",
        "body": "Hoy integrarás identificación, preparación y comunicación en un caso que no has visto antes.",
        "dialogue": {
          "setting": "Recepción simulada del servicio de diagnóstico por imagen",
          "lines": [
            {
              "text": "Hoy nadie te va a adelantar el siguiente paso. Llega el paciente simulado y el flujo es tuyo."
            },
            {
              "text": "Buenas tardes. Me indicaron venir aquí, pero no tengo muy claro qué me van a hacer.",
              "name": "Sr. Jorge"
            },
            {
              "text": "¿Por dónde empiezo siquiera? Hay tantas cosas que recordar..."
            },
            {
              "text": "¿Y si cada paso responde una pregunta: quién es, qué se solicita, qué cambió y si comprendió?"
            }
          ]
        }
      },
      "step:rtg-2026:m01:aula-06:conceito": {
        "kind": "presentation",
        "title": "Una pregunta por paso",
        "body": "Un flujo seguro reúne todo lo que practicaste en esta unidad. Primero, quién es: la persona dice sus datos y tú los comparas con el registro. Luego, qué se solicita: ¿el examen, la región y el lado coinciden con lo que relata? Después, qué pudo haber cambiado: ¿hay posible embarazo, un implante u otro dato nuevo? A continuación, la explicación: palabras sencillas, con espacio para preguntas y negativa. La higiene de las manos se realiza antes y después del contacto, y las superficies se limpian para la siguiente persona. En cualquier punto, si algo no coincide, el flujo hace una pausa y se llama al equipo.",
        "keyPoints": [
          "¿Quién es, qué se solicita, qué cambió y comprendió el paso?",
          "Higiene de las manos antes y después del contacto; superficies limpias.",
          "Cualquier discrepancia detiene el flujo."
        ]
      },
      "interaction:rtg-2026:m01:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Retoma la lección anterior. Un compañero pide una foto de pantalla donde se ve la imagen y el nombre simulado de un paciente. ¿Qué protege la información?",
        "help": "Recuerda para qué se adquirió la imagen y quién puede autorizar otro uso.",
        "feedback": {
          "correct": "La imagen permanece en el sistema y la consulta va a quien puede autorizar material de estudio.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Retoma la lección anterior. Un compañero pide una foto de pantalla donde se ve la imagen y el nombre simulado de un paciente. ¿Qué protege la información?",
        "options": {
          "option:rtg-2026:m01:aula-06:i1:a": {
            "label": "Negarte y remitirlo al instructor.",
            "explanation": "La imagen permanece en el sistema y la consulta va a quien puede autorizar material de estudio."
          },
          "option:rtg-2026:m01:aula-06:i1:b": {
            "label": "Enviarla siempre que sea solo para estudiar.",
            "explanation": "El trabajo de un compañero no es la finalidad asistencial. Repasa la regla de necesidad de conocer."
          },
          "option:rtg-2026:m01:aula-06:i1:c": {
            "label": "Enviarla después de recortar el apellido.",
            "explanation": "Recortar parte del nombre no cambia quién puede sacar imágenes del sistema. Revisa la última lección."
          },
          "option:rtg-2026:m01:aula-06:i1:d": {
            "label": "Enviarla y pedirle que guarde silencio.",
            "explanation": "Pedir reserva después de enviarla significa que la información ya salió de tu control."
          }
        }
      },
      "interaction:rtg-2026:m01:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los pasos de este flujo de simulación, desde la llegada de la persona hasta dejar la sala lista otra vez.",
        "help": "En cada tarjeta pregúntate: ¿qué debe estar confirmado antes de este paso?",
        "feedback": {
          "correct": "Cada paso se apoya en el anterior: identidad, solicitud, explicación y solo después adquisición. Cada servicio define su propio procedimiento.",
          "incorrect": "Reconstruye el flujo con las preguntas: quién es, qué se solicita, si comprendió y recién entonces adquisición. Revisa qué supone cada tarjeta."
        },
        "prompt": "Ordena los pasos de este flujo de simulación, desde la llegada de la persona hasta dejar la sala lista otra vez.",
        "items": {
          "item:rtg-2026:m01:aula-06:i2:5": "Completar la adquisición simulada y limpiar zonas tocadas",
          "item:rtg-2026:m01:aula-06:i2:4": "Explicar el paso en palabras sencillas y escuchar preguntas",
          "item:rtg-2026:m01:aula-06:i2:3": "Verificar que examen, región y lado coincidan con su relato",
          "item:rtg-2026:m01:aula-06:i2:1": "Higienizar las manos y saludar a la persona por su nombre",
          "item:rtg-2026:m01:aula-06:i2:2": "Pedir sus datos y comparar con la historia clínica simulada"
        }
      },
      "interaction:rtg-2026:m01:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada señal del flujo en la etapa donde aparece.",
        "help": "Lee cada señal y nombra qué pone en duda: identidad, solicitud, estado del paciente o consentimiento.",
        "feedback": {
          "correct": "Ubicaste cada señal en su etapa. En todos los casos la respuesta es la misma: hacer una pausa, describir y pedir apoyo.",
          "incorrect": "Revisa de nuevo: dos señales surgen al comparar lo que dice el paciente con el registro y la solicitud, y dos surgen de lo que cambió o de su elección."
        },
        "prompt": "Clasifica cada señal del flujo en la etapa donde aparece.",
        "categories": {
          "group:rtg-2026:m01:aula-06:i3:a": "Quién es y qué se solicita",
          "group:rtg-2026:m01:aula-06:i3:b": "Qué cambió y si acepta"
        },
        "items": {
          "item:rtg-2026:m01:aula-06:i3:3": "La solicitud indica rodilla derecha; duele la izquierda",
          "item:rtg-2026:m01:aula-06:i3:4": "El paciente dice que ya no desea el examen",
          "item:rtg-2026:m01:aula-06:i3:2": "La paciente menciona un retraso menstrual",
          "item:rtg-2026:m01:aula-06:i3:1": "La fecha de nacimiento difiere de la pulsera"
        }
      },
      "interaction:rtg-2026:m01:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cuál es tu siguiente acción en este flujo?",
        "help": "Recorre las cuatro preguntas. ¿En cuál apareció un dato que faltaba en la solicitud?",
        "feedback": {
          "correct": "Detectaste el dato nuevo, hiciste una pausa antes de la exposición y lo informaste a tu supervisora con las palabras de la paciente.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cuál es tu siguiente acción en este flujo?",
        "context": "Simulación de radiografía. La Sra. Marta dice su nombre y fecha de nacimiento, y ambos coinciden. La solicitud ficticia es de pelvis y ella confirma la región. Mientras explicas el paso, añade: \"Estoy intentando quedar embarazada y este mes no me hice prueba\". La sala está lista y Lia está en el pasillo.",
        "options": {
          "option:rtg-2026:m01:aula-06:i4:a": {
            "label": "Continuar: la identidad y la solicitud ya coincidieron.",
            "explanation": "Dos etapas coincidieron, pero la tercera pregunta trajo un dato nuevo. Revisa: ¿qué pudo haber cambiado?"
          },
          "option:rtg-2026:m01:aula-06:i4:b": {
            "label": "Continuar con un delantal plomado sobre el abdomen.",
            "explanation": "Elegir blindaje y seguir decide el examen por tu cuenta. Revisa de nuevo quién evalúa beneficio y riesgo."
          },
          "option:rtg-2026:m01:aula-06:i4:c": {
            "label": "Hacer una pausa y contarle a Lia lo que dijo.",
            "explanation": "Detectaste el dato nuevo, hiciste una pausa antes de la exposición y lo informaste a tu supervisora con las palabras de la paciente."
          },
          "option:rtg-2026:m01:aula-06:i4:d": {
            "label": "Preguntarle si quiere continuar de todos modos.",
            "explanation": "Devolver la decisión sin evaluación médica deja a la paciente decidiendo sin información suficiente."
          }
        }
      },
      "interaction:rtg-2026:m01:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: En una RM simulada de rodilla, identidad, solicitud, verificación previa y comprensión coincidieron sin dudas pendientes. Juzga cada afirmación sobre el siguiente paso.",
        "help": "Recorre las cuatro preguntas del flujo y comprueba si quedó alguna sin responder.",
        "feedback": {
          "correct": "Reconociste que la pausa responde a una señal: sin discrepancias el flujo avanza, y cualquier discrepancia lo detiene.",
          "incorrect": "Repasa las cuatro preguntas del flujo: cuando todo coincide no hay motivo para pausar ni repetir pasos. Solo una discrepancia detiene el flujo."
        },
        "prompt": "En una RM simulada de rodilla, identidad, solicitud, verificación previa y comprensión coincidieron sin dudas pendientes. Juzga cada afirmación sobre el siguiente paso.",
        "statements": {
          "statement:rtg-2026:m01:aula-06:i5:1": {
            "text": "Con todas las verificaciones confirmadas, el flujo avanza al siguiente paso.",
            "explanation": "Verdadero: identidad, solicitud, verificación previa y comprensión coincidieron, así que avanzar es lo esperado."
          },
          "statement:rtg-2026:m01:aula-06:i5:2": {
            "text": "Sin ninguna discrepancia, no hay motivo para pausar ni llamar al equipo.",
            "explanation": "Verdadero: una pausa responde a una señal, y aquí ninguna etapa mostró discrepancia alguna."
          },
          "statement:rtg-2026:m01:aula-06:i5:3": {
            "text": "Repetir toda la identificación desde cero añade seguridad incluso tras coincidir los datos.",
            "explanation": "Falso: los datos ya fueron dichos y comparados, así que repetir sin motivo no agrega verificación adicional."
          },
          "statement:rtg-2026:m01:aula-06:i5:4": {
            "text": "Cualquier discrepancia en cualquier punto detiene el flujo y llama al equipo.",
            "explanation": "Verdadero: esa regla rige en todo el flujo, desde identificación y solicitud hasta verificación previa y consentimiento."
          }
        }
      },
      "step:rtg-2026:m01:aula-06:fecho": {
        "kind": "presentation",
        "title": "Poner el flujo en práctica",
        "body": "Ahora puedes conducir un flujo simulado de principio a fin: identificar, verificar la solicitud, notar qué cambió, explicar, cuidar manos y superficies, y hacer una pausa cuando algo no coincide. En la próxima unidad, el cuerpo adquiere direcciones y nombres.",
        "dialogue": {
          "lines": [
            {
              "text": "Avanzar cuando todo coincide también es una decisión segura. Demostraste saber cuándo pausar y cuándo seguir."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m01:aula-01:c1": {
      "prompt": "En el laboratorio, Lia te entrega una imagen de práctica y pide: \"verifica si la región solicitada aparece completa y si el lado está marcado\". ¿Qué tipo de tarea es esta?",
      "options": {
        "option:rtg-2026:m01:aula-01:c1:a": "Una interpretación de lo que muestra la imagen.",
        "option:rtg-2026:m01:aula-01:c1:b": "Una verificación técnica de la adquisición.",
        "option:rtg-2026:m01:aula-01:c1:c": "Una elección del examen más adecuado.",
        "option:rtg-2026:m01:aula-01:c1:d": "Una decisión sobre cómo tratar el caso."
      },
      "feedback": {
        "correct": "Reconociste la tarea: comparar la imagen con criterios de evaluación técnica ya definidos.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m01:aula-01:c2": {
      "prompt": "Durante la simulación, el instructor da una indicación que entendiste a medias. El equipo ya está preparado. ¿Qué acción corresponde a pedir apoyo?",
      "options": {
        "option:rtg-2026:m01:aula-01:c2:a": "Seguir adelante y ver si el resultado queda aceptable.",
        "option:rtg-2026:m01:aula-01:c2:b": "Copiar lo que hace la pareja de al lado.",
        "option:rtg-2026:m01:aula-01:c2:c": "Esperar en silencio hasta que alguien se dé cuenta.",
        "option:rtg-2026:m01:aula-01:c2:d": "Indicar qué no quedó claro antes de continuar."
      },
      "feedback": {
        "correct": "Hiciste explícita la duda y te alineaste con el instructor antes de tocar el equipo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m01:aula-02:c1": {
      "prompt": "La historia clínica simulada muestra el nombre Rui Prado. Él ya está sentado en la sala de imagen simulada. ¿Qué pregunta verifica la identidad sin sugerir la respuesta?",
      "options": {
        "option:rtg-2026:m01:aula-02:c1:a": "\"Usted es Rui Prado, ¿verdad?\"",
        "option:rtg-2026:m01:aula-02:c1:b": "\"¿Viene para la sala 2, correcto?\"",
        "option:rtg-2026:m01:aula-02:c1:c": "\"¿Usted era a quien acaban de llamar?\"",
        "option:rtg-2026:m01:aula-02:c1:d": "\"¿Podría decirme su nombre completo?\""
      },
      "feedback": {
        "correct": "Pediste a la persona que proporcionara el identificador sin sugerir la respuesta.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m01:aula-02:c2": {
      "prompt": "La fecha de nacimiento coincide, pero la persona dice un apellido distinto al de la pulsera simulada. ¿Qué debes hacer en este escenario?",
      "options": {
        "option:rtg-2026:m01:aula-02:c2:a": "Continuar, porque la fecha coincidió.",
        "option:rtg-2026:m01:aula-02:c2:b": "Usar el apellido de la pulsera y continuar.",
        "option:rtg-2026:m01:aula-02:c2:c": "Hacer una pausa y pedir apoyo al equipo.",
        "option:rtg-2026:m01:aula-02:c2:d": "Explicar el paso y verificar después."
      },
      "feedback": {
        "correct": "Una discrepancia detiene el flujo: hiciste una pausa y pediste apoyo al equipo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m01:aula-03:c1": {
      "prompt": "Ajustaste la altura de la mesa donde estuvo recostado el paciente simulado, sin tocar al paciente, y estás por salir de la sala. ¿Qué momento de higiene de las manos aplica?",
      "options": {
        "option:rtg-2026:m01:aula-03:c1:a": "Ninguno, porque no tocaste al paciente.",
        "option:rtg-2026:m01:aula-03:c1:b": "Antes de un procedimiento limpio o aséptico.",
        "option:rtg-2026:m01:aula-03:c1:c": "Después del riesgo de líquidos corporales.",
        "option:rtg-2026:m01:aula-03:c1:d": "Después del contacto con el entorno del paciente."
      },
      "feedback": {
        "correct": "La mesa forma parte del entorno del paciente: tocarla exige higiene de las manos incluso sin tocar al paciente.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m01:aula-03:c2": {
      "prompt": "Un compañero dice: \"usé guantes durante todo el examen, así que no necesito higiene de las manos\". ¿Qué responde mejor a esa idea?",
      "options": {
        "option:rtg-2026:m01:aula-03:c2:a": "Los guantes se contaminan; higieniza tras quitarlos.",
        "option:rtg-2026:m01:aula-03:c2:b": "Cierto: los guantes la sustituyen si no se rompen.",
        "option:rtg-2026:m01:aula-03:c2:c": "Basta aplicar alcohol sobre los guantes y reusarlos.",
        "option:rtg-2026:m01:aula-03:c2:d": "Solo hace falta higiene si se ven sucios."
      },
      "feedback": {
        "correct": "Los guantes son una barrera adicional, no un sustituto: la higiene de las manos va justo después de retirarlos.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m01:aula-04:c1": {
      "prompt": "En una simulación de radiografía, la solicitud ficticia es de columna lumbar. Ya en la sala, la paciente pregunta: \"si estoy embarazada, ¿hay problema?\". ¿Cuál es tu acción?",
      "options": {
        "option:rtg-2026:m01:aula-04:c1:a": "Hacer una pausa e informar el dato al equipo.",
        "option:rtg-2026:m01:aula-04:c1:b": "Tranquilizarla: la dosis es baja, continuar.",
        "option:rtg-2026:m01:aula-04:c1:c": "Cancelar el examen y enviarla a su casa.",
        "option:rtg-2026:m01:aula-04:c1:d": "Pedirle que firme un descargo y continuar."
      },
      "feedback": {
        "correct": "El posible embarazo llegó a quien evalúa beneficio y riesgo antes de cualquier exposición.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m01:aula-04:c2": {
      "prompt": "Antes de entrar en la sala simulada de RM, el acompañante que permanecerá junto a un niño menciona que lleva un implante auditivo. ¿Qué exige esto?",
      "options": {
        "option:rtg-2026:m01:aula-04:c2:a": "Nada, ya que el examen no es para esa persona.",
        "option:rtg-2026:m01:aula-04:c2:b": "Pedirle que se quede lejos del centro del equipo.",
        "option:rtg-2026:m01:aula-04:c2:c": "Que el equipo verifique el implante antes de entrar.",
        "option:rtg-2026:m01:aula-04:c2:d": "Pedirle que se quite solo el reloj y las llaves."
      },
      "feedback": {
        "correct": "Toda persona que entra en la sala de RM pasa por verificación previa, y el equipo debe revisar el dispositivo exacto.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m01:aula-05:c1": {
      "prompt": "Un vecino de la Sra. Marta trabaja en el hospital simulado y te pregunta en la cafetería qué estaba haciendo ella en el servicio de imagen. ¿Qué respuesta protege su privacidad?",
      "options": {
        "option:rtg-2026:m01:aula-05:c1:a": "Compartir solo el tipo de examen, no el resultado.",
        "option:rtg-2026:m01:aula-05:c1:b": "Decirle que puede consultar el sistema por su cuenta.",
        "option:rtg-2026:m01:aula-05:c1:c": "Decir que no comentas visitas de pacientes.",
        "option:rtg-2026:m01:aula-05:c1:d": "Contárselo, ya que también trabaja en el hospital."
      },
      "feedback": {
        "correct": "Mantuviste la información dentro del equipo de atención sin confirmar ni negar su visita.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m01:aula-05:c2": {
      "prompt": "Un paciente simulado te pide que expliques el paso otra vez porque no entendió, y la fila es larga. ¿Qué actitud es respetuosa y mantiene el consentimiento informado?",
      "options": {
        "option:rtg-2026:m01:aula-05:c2:a": "Explicarlo de nuevo usando otras palabras.",
        "option:rtg-2026:m01:aula-05:c2:b": "Decir que el médico ya explicó todo antes.",
        "option:rtg-2026:m01:aula-05:c2:c": "Pedirle que firme primero y pregunte después.",
        "option:rtg-2026:m01:aula-05:c2:d": "Continuar, ya que aceptó venir al examen."
      },
      "feedback": {
        "correct": "Trataste su pregunta como parte del cuidado: sin comprender, no puede dar un consentimiento informado.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m01:aula-06:c1": {
      "prompt": "En una simulación de RM, el paciente confirma sus datos, la solicitud coincide con su relato y comprende la explicación. En la puerta de la sala, menciona llevar una bomba de medicación adherida al cuerpo. ¿Qué debes hacer?",
      "options": {
        "option:rtg-2026:m01:aula-06:c1:a": "Continuar, ya que los pasos previos coincidieron.",
        "option:rtg-2026:m01:aula-06:c1:b": "Pedirle que desconecte la bomba solo y continuar.",
        "option:rtg-2026:m01:aula-06:c1:c": "Hacer una pausa y avisar al equipo.",
        "option:rtg-2026:m01:aula-06:c1:d": "Anotarlo en la historia clínica y revisar después."
      },
      "feedback": {
        "correct": "El dato nuevo surgió antes de la puerta: mantuviste al paciente fuera de la sala y llamaste al equipo que evalúa el dispositivo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m01:aula-06:c2": {
      "prompt": "Terminaste la adquisición simulada y el paciente salió de la sala. Ya se llamó al siguiente paciente. ¿Qué cierra el flujo antes de recibirlo?",
      "options": {
        "option:rtg-2026:m01:aula-06:c2:a": "Limpiar superficies tocadas y hacer higiene de las manos.",
        "option:rtg-2026:m01:aula-06:c2:b": "Verificar la identidad de la persona que acaba de salir.",
        "option:rtg-2026:m01:aula-06:c2:c": "Dejar la limpieza de la sala para el final del turno.",
        "option:rtg-2026:m01:aula-06:c2:d": "Explicar el paso al siguiente paciente en el pasillo."
      },
      "feedback": {
        "correct": "Las superficies limpias y la higiene de las manos cierran un flujo y abren el siguiente.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m01:aula-01": {
      "hook": "Completa la frase: entendí el objetivo, pero necesito aclarar...",
      "guided": {
        "prompt": "La ficha de simulación indica el objetivo, pero usa un término que no reconoces. Antes de tocar los controles, ¿qué ayuda a definir tu tarea?",
        "options": {
          "option:rtg-2026:m01:aula-01:rg:a": "Repetir lo que hizo un compañero sin verificar antes.",
          "option:rtg-2026:m01:aula-01:rg:b": "Ajustar los controles por ensayo y error hasta que cambie la pantalla.",
          "option:rtg-2026:m01:aula-01:rg:c": "Tomar el silencio del instructor como aprobación.",
          "option:rtg-2026:m01:aula-01:rg:d": "Nombrar el término poco claro y pedir orientación."
        },
        "feedback": {
          "correct": "Describir qué no está claro te permite recibir orientación específica antes de actuar.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En otra simulación, el equipo ya eligió el examen y definió los criterios. Comparas el encuadre obtenido con esos criterios. ¿Qué comprueba esta verificación?",
        "options": {
          "option:rtg-2026:m01:aula-01:rt:a": "Si la adquisición cumple los criterios dados.",
          "option:rtg-2026:m01:aula-01:rt:b": "Si la hipótesis clínica queda confirmada.",
          "option:rtg-2026:m01:aula-01:rt:c": "Si el tratamiento actual debe cambiar.",
          "option:rtg-2026:m01:aula-01:rt:d": "Si otro examen debe reemplazar a este."
        },
        "feedback": {
          "correct": "La comparación verifica la adquisición: lo obtenido frente a lo definido.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m01:aula-02": {
      "hook": "Antes de responder, completa esta frase: solo continúo después de confirmar...",
      "guided": {
        "prompt": "El paciente simulado está en la primera silla de espera y un compañero dice que es el siguiente. Aún no se verificó la identidad. ¿Cuál es el siguiente paso?",
        "options": {
          "option:rtg-2026:m01:aula-02:rg:a": "Pedir sus datos y compararlos.",
          "option:rtg-2026:m01:aula-02:rg:b": "Llamar el nombre de la historia clínica y seguir.",
          "option:rtg-2026:m01:aula-02:rg:c": "Confiar en el orden de la sala de espera.",
          "option:rtg-2026:m01:aula-02:rg:d": "Explicar el paso y verificar al final."
        },
        "feedback": {
          "correct": "Pedir y comparar dos identificadores confirma la identidad sin depender del lugar en la fila.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En otra simulación, explicas el paso y la persona responde \"ajá\" mirando al suelo. ¿Qué ayuda a comprobar si comprendió?",
        "options": {
          "option:rtg-2026:m01:aula-02:rt:a": "Preguntar \"¿entendió?\" y aceptar otro \"ajá\".",
          "option:rtg-2026:m01:aula-02:rt:b": "Pedirle que te cuente qué hará a continuación.",
          "option:rtg-2026:m01:aula-02:rt:c": "Repetir la misma frase más fuerte y despacio.",
          "option:rtg-2026:m01:aula-02:rt:d": "Continuar, ya que no hizo ninguna pregunta."
        },
        "feedback": {
          "correct": "Cuando la persona describe el paso con sus propias palabras, ves qué quedó claro y qué conviene repetir.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m01:aula-03": {
      "hook": "Completa la frase: después de tocar al paciente o superficies cercanas, yo...",
      "guided": {
        "prompt": "Ayudaste al Sr. Jorge a bajar de la mesa y él salió de la sala simulada. Antes de escribir en el panel de control, ¿qué corresponde?",
        "options": {
          "option:rtg-2026:m01:aula-03:rg:a": "Hacer higiene de las manos: tocaste al paciente.",
          "option:rtg-2026:m01:aula-03:rg:b": "Ponerte guantes para mantener limpio el panel de control.",
          "option:rtg-2026:m01:aula-03:rg:c": "Nada todavía: la higiene espera al final del turno.",
          "option:rtg-2026:m01:aula-03:rg:d": "Limpiar solo el panel después de ingresar los datos."
        },
        "feedback": {
          "correct": "Después de tocar al paciente, la higiene de las manos va antes del siguiente contacto, incluido el panel de control.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En una radiografía portátil simulada, el detector se apoyó en la cama junto al paciente. No tocaste al paciente y vas a llevar el equipo a la siguiente cama. ¿Qué debe ocurrir entre ambas?",
        "options": {
          "option:rtg-2026:m01:aula-03:rt:a": "Avanzar directo, ya que no tocaste al paciente.",
          "option:rtg-2026:m01:aula-03:rt:b": "Cambiar solo la funda del colchón en la primera cama.",
          "option:rtg-2026:m01:aula-03:rt:c": "Colocar guantes nuevos sobre el par que ya usas.",
          "option:rtg-2026:m01:aula-03:rt:d": "Limpiar el detector y hacer higiene de las manos."
        },
        "feedback": {
          "correct": "Rompiste ambas vías entre camas: el equipo que tocó la cama y las manos que lo trasladan.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m01:aula-04": {
      "hook": "Completa la frase: la solicitud dice una cosa y el paciente dice otra, así que yo...",
      "guided": {
        "prompt": "La solicitud ficticia indica \"hombro izquierdo\". El paciente simulado señala su hombro derecho y dice que allí le duele. ¿Cuál es el siguiente paso?",
        "options": {
          "option:rtg-2026:m01:aula-04:rg:a": "Hacer una pausa y aclarar el lado con el equipo.",
          "option:rtg-2026:m01:aula-04:rg:b": "Seguir la solicitud, porque es el documento oficial.",
          "option:rtg-2026:m01:aula-04:rg:c": "Seguir al paciente, porque sabe dónde le duele.",
          "option:rtg-2026:m01:aula-04:rg:d": "Tachar la solicitud y escribir \"derecho\"."
        },
        "feedback": {
          "correct": "Con solicitud y relato en conflicto, hiciste una pausa y acudiste a quien puede aclarar el lado.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En la recepción simulada de TC, mientras guarda su bolso, una paciente comenta que ayer tuvo una prueba de embarazo positiva. La solicitud ficticia no menciona embarazo. ¿Cuál es tu papel?",
        "options": {
          "option:rtg-2026:m01:aula-04:rt:a": "Continuar, ya que no expresó ninguna molestia.",
          "option:rtg-2026:m01:aula-04:rt:b": "Colocarle un delantal plomado y realizar la TC.",
          "option:rtg-2026:m01:aula-04:rt:c": "Reprogramarla tú mismo para el próximo mes.",
          "option:rtg-2026:m01:aula-04:rt:d": "Avisar al equipo antes de iniciar cualquier paso."
        },
        "feedback": {
          "correct": "El dato ausente en la solicitud llegó a quienes deciden antes de cualquier exposición a radiación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m01:aula-05": {
      "hook": "Completa la frase: solo comparto información del paciente con...",
      "guided": {
        "prompt": "En el ascensor de la simulación, un compañero empieza a contar el nombre completo y los detalles del caso que acaba de terminar. Hay otras personas viajando allí. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m01:aula-05:rg:a": "Terminar el relato hablando en voz más baja.",
          "option:rtg-2026:m01:aula-05:rg:b": "Escuchar en silencio, ya que tú no lo iniciaste.",
          "option:rtg-2026:m01:aula-05:rg:c": "Sugerir continuar en un área privada.",
          "option:rtg-2026:m01:aula-05:rg:d": "Cambiar el nombre del paciente por un apodo."
        },
        "feedback": {
          "correct": "Detuviste la exposición sin avergonzar a tu compañero y llevaste la conversación al lugar adecuado.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En otra simulación, una persona adolescente llega para una radiografía y dice en voz baja el nombre por el que prefiere ser llamada, que también consta en la historia clínica simulada junto a sus identificadores. ¿Cómo te diriges a ella?",
        "options": {
          "option:rtg-2026:m01:aula-05:rt:a": "Por el nombre que usa su acompañante en la sala.",
          "option:rtg-2026:m01:aula-05:rt:b": "Por el nombre que te pidió utilizar.",
          "option:rtg-2026:m01:aula-05:rt:c": "Por el número de la solicitud de examen.",
          "option:rtg-2026:m01:aula-05:rt:d": "Como \"paciente\" para evitar cualquier error."
        },
        "feedback": {
          "correct": "Respetaste el nombre que pidió, mientras la identidad sigue verificada mediante los identificadores de la historia clínica.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m01:aula-06": {
      "hook": "Completa la frase: antes de explicar el paso, necesito saber...",
      "guided": {
        "prompt": "El paciente simulado entra en la sala y ya sabes qué examen está programado en ese horario. ¿Qué pregunta va primero en el flujo?",
        "options": {
          "option:rtg-2026:m01:aula-06:rg:a": "\"¿Se ha hecho alguna vez este examen en su vida?\"",
          "option:rtg-2026:m01:aula-06:rg:b": "\"¿Podría decirme su nombre y fecha de nacimiento?\"",
          "option:rtg-2026:m01:aula-06:rg:c": "\"¿Entendió claramente lo que vamos a hacer ahora?\"",
          "option:rtg-2026:m01:aula-06:rg:d": "\"Viene para la radiografía de las 14:00, ¿verdad?\""
        },
        "feedback": {
          "correct": "El flujo empieza por quién es: la persona dice sus datos y tú los comparas con el registro.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En la sala simulada de mamografía, la paciente confirma sus datos y la solicitud. Tras escuchar tu explicación, dice: \"No entiendo por qué debo quitarme la camisa\". ¿Qué sigue ahora?",
        "options": {
          "option:rtg-2026:m01:aula-06:rt:a": "Continuar, ya que sus datos y solicitud coincidieron.",
          "option:rtg-2026:m01:aula-06:rt:b": "Llamar al siguiente paciente y dejarla pensarlo.",
          "option:rtg-2026:m01:aula-06:rt:c": "Decir que es norma y que no está en discusión.",
          "option:rtg-2026:m01:aula-06:rt:d": "Explicarlo de nuevo usando otras palabras."
        },
        "feedback": {
          "correct": "Volviste al paso abierto: sin comprender, no puede otorgar un consentimiento informado.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
