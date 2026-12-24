// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M16_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m16",
  "unitId": "unit:rtg-2026:m16",
  "contentVersion": "rtg-2026-m16-v1",
  "locale": "es",
  "materialSha256": "a934479a658777fab313d52832d5125c40572a698436830386304933210c4bd3",
  "presentation": {
    "title": "La condición del paciente durante la adquisición",
    "description": "Practica cómo responder ante dolor, falta de aire, posible embarazo, aislamiento e imágenes fuera del estándar. Adapta lo que permite el protocolo y detente para pedir apoyo cuando tengas dudas.",
    "unitTitle": "La condición del paciente durante la adquisición",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad La condición del paciente durante la adquisición."
    }
  },
  "activities": {
    "activity:rtg-2026:m16:aula-01": {
      "step:rtg-2026:m16:aula-01:abertura": {
        "kind": "presentation",
        "title": "Historia clínica y diagnóstico",
        "body": "Hoy aprenderás a distinguir lo que informa una solicitud de examen de lo que deciden otros profesionales.",
        "dialogue": {
          "setting": "Sala de radiografía del servicio docente",
          "lines": [
            {
              "text": "Mi médica escribió que es por mi dolor de hombro. ¿Entonces usted ya sabe qué tengo, verdad?",
              "name": "Sra. Marta"
            },
            {
              "text": "La solicitud dice dolor de hombro tras una caída. Estaba a punto de decirle lo que creo que puede ser."
            },
            {
              "text": "Duda, la solicitud describe el síntoma del paciente. ¿A quién le corresponde dar un diagnóstico?"
            },
            {
              "text": "Separemos lo que nos informa la solicitud de lo que deciden otros profesionales."
            }
          ]
        }
      },
      "step:rtg-2026:m16:aula-01:conceito": {
        "kind": "presentation",
        "title": "Lo que informa una solicitud de examen",
        "body": "La solicitud de examen aporta la historia clínica disponible para el equipo: los síntomas del paciente, lo ocurrido y el motivo del examen. Usa esa información para comprender qué siente la persona y preparar la sala según sus necesidades. El radiólogo interpreta las imágenes y el médico tratante conversa sobre los resultados con el paciente. Cambiar el examen solicitado tampoco corresponde a tu papel. Si la solicitud y el relato del paciente no coinciden, describe la discrepancia y pide apoyo al equipo.",
        "keyPoints": [
          "Usa los síntomas y el motivo del examen para preparar la sala.",
          "Otros profesionales diagnostican, cambian el examen y explican los resultados.",
          "Si la solicitud y el relato no coinciden, describe la discrepancia y pide apoyo."
        ]
      },
      "interaction:rtg-2026:m16:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Durante la verificación previa de contraste, el paciente informó una alergia. ¿Cuál era tu papel?",
        "help": "Durante la verificación previa, ¿te corresponde registrar lo que escuchas o tomar la decisión?",
        "feedback": {
          "correct": "Exacto. Registras la alergia y avisas al equipo para que la evalúe antes de seguir.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Durante la verificación previa de contraste, el paciente informó una alergia. ¿Cuál era tu papel?",
        "options": {
          "option:rtg-2026:m16:aula-01:i1:a": {
            "label": "Decidir por tu cuenta que el examen no puede realizarse.",
            "explanation": "Esa decisión corresponde al equipo. En la verificación previa tu papel es registrar y avisar."
          },
          "option:rtg-2026:m16:aula-01:i1:b": {
            "label": "Autorizar al paciente para el examen sin consultar al equipo.",
            "explanation": "Autorizar al paciente sin evaluación también excede tu papel. Repasa en qué consiste la verificación previa."
          },
          "option:rtg-2026:m16:aula-01:i1:c": {
            "label": "Registrarlo con las palabras del paciente y avisar al equipo.",
            "explanation": "Exacto. Registras la alergia y avisas al equipo para que la evalúe antes de seguir."
          },
          "option:rtg-2026:m16:aula-01:i1:d": {
            "label": "Omitir el registro porque el equipo ya conoce al paciente.",
            "explanation": "Sin registro, el equipo podría pasar por alto ese dato. Repasa qué requiere la verificación previa."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada elemento según lo que informa la solicitud o lo que decide otro profesional.",
        "help": "La solicitud describe la situación. ¿Quién decide cada cosa?",
        "feedback": {
          "correct": "Separaste la información escrita en la solicitud de las decisiones de otros profesionales.",
          "incorrect": "Pregúntate sobre cada elemento: ¿describe al paciente o implica diagnosticar o cambiar el examen?"
        },
        "prompt": "Clasifica cada elemento según lo que informa la solicitud o lo que decide otro profesional.",
        "categories": {
          "group:rtg-2026:m16:aula-01:i2:a": "Dato de la solicitud",
          "group:rtg-2026:m16:aula-01:i2:b": "Decisión de otro profesional"
        },
        "items": {
          "item:rtg-2026:m16:aula-01:i2:5": "Sustituir el examen por otro estudio",
          "item:rtg-2026:m16:aula-01:i2:6": "Interpretar las imágenes y redactar el informe radiológico",
          "item:rtg-2026:m16:aula-01:i2:1": "Dolor de muñeca tras una caída por las escaleras",
          "item:rtg-2026:m16:aula-01:i2:4": "Comunicar el diagnóstico al paciente",
          "item:rtg-2026:m16:aula-01:i2:2": "Uso de anticoagulante anotado en el documento",
          "item:rtg-2026:m16:aula-01:i2:3": "Tos desde hace tres días anotada en el motivo"
        }
      },
      "interaction:rtg-2026:m16:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Decide si cada afirmación sobre la solicitud de examen y tu papel es verdadera o falsa.",
        "help": "¿Leer un síntoma te dice cuál es su causa?",
        "feedback": {
          "correct": "Distinguiste leer la solicitud de tomar decisiones sobre ella.",
          "incorrect": "Repasa el concepto. La solicitud describe la situación; otros profesionales diagnostican o cambian el examen."
        },
        "prompt": "Decide si cada afirmación sobre la solicitud de examen y tu papel es verdadera o falsa.",
        "statements": {
          "statement:rtg-2026:m16:aula-01:i3:1": {
            "text": "La solicitud puede incluir los síntomas del paciente y el motivo del examen.",
            "explanation": "Verdadero. El equipo registra los síntomas y la historia clínica para orientar el estudio."
          },
          "statement:rtg-2026:m16:aula-01:i3:2": {
            "text": "Quien lee la solicitud puede decirle al paciente qué tiene para tranquilizarlo.",
            "explanation": "Falso. Leer los síntomas no equivale a diagnosticar; el médico tratante explica los resultados."
          },
          "statement:rtg-2026:m16:aula-01:i3:3": {
            "text": "Si la solicitud y el relato no coinciden, describe la diferencia y pide apoyo.",
            "explanation": "Verdadero. Describe la discrepancia para que el equipo decida cómo proceder."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cómo le respondes al Sr. Jorge?",
        "help": "Puedes escuchar la inquietud del paciente con respeto; dar un diagnóstico está fuera de tu papel.",
        "feedback": {
          "correct": "Exacto. Reconoces su preocupación y lo orientas hacia el profesional que explicará los resultados.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo le respondes al Sr. Jorge?",
        "context": "El Sr. Jorge te entrega una solicitud de radiografía de tórax que indica \"tos y fiebre\". Se ve preocupado y pregunta: \"¿Es grave? ¿Puede decirme qué tengo?\".",
        "options": {
          "option:rtg-2026:m16:aula-01:i4:a": {
            "label": "Escucharlo con respeto y explicar que su médico hablará del resultado.",
            "explanation": "Exacto. Reconoces su preocupación y lo orientas hacia el profesional que explicará los resultados."
          },
          "option:rtg-2026:m16:aula-01:i4:b": {
            "label": "Decirle que seguro es algo leve solo para calmarlo.",
            "explanation": "Aventurar una causa equivale a dar un diagnóstico. Repasa a quién le corresponde."
          },
          "option:rtg-2026:m16:aula-01:i4:c": {
            "label": "Decirle que mirarás las imágenes y le contarás al terminar.",
            "explanation": "Comentar las imágenes equivale a interpretarlas, lo cual corresponde al radiólogo."
          },
          "option:rtg-2026:m16:aula-01:i4:d": {
            "label": "Guardar silencio y seguir con el examen sin responderle.",
            "explanation": "Su inquietud queda sin respuesta. Puedes escucharlo con respeto y explicarle quién hablará de los resultados."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: La solicitud es para una radiografía de muñeca e indica \"dolor tras una caída\". La paciente señala el tobillo como la zona que le duele. ¿Qué haces?",
        "help": "¿Quién decide cuando la solicitud y el relato del paciente no coinciden?",
        "feedback": {
          "correct": "Exacto. Cuando la solicitud y el relato del paciente no coinciden, informas la discrepancia para que el equipo decida.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "La solicitud es para una radiografía de muñeca e indica \"dolor tras una caída\". La paciente señala el tobillo como la zona que le duele. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m16:aula-01:i5:a": {
            "label": "Radiografiar el tobillo porque la paciente sabe dónde le duele.",
            "explanation": "Obtener imagen de otra región cambia el examen y está fuera de tu papel. Repasa el concepto."
          },
          "option:rtg-2026:m16:aula-01:i5:b": {
            "label": "Radiografiar la muñeca porque la solicitud es el documento oficial.",
            "explanation": "Eso pasaría por alto la discrepancia. Informa al equipo antes de realizar cualquier exposición."
          },
          "option:rtg-2026:m16:aula-01:i5:c": {
            "label": "Corregir la solicitud por tu cuenta y continuar con el examen.",
            "explanation": "Eso quita la decisión al equipo. Describe la discrepancia y pide apoyo."
          },
          "option:rtg-2026:m16:aula-01:i5:d": {
            "label": "Describir la discrepancia al equipo y esperar antes de exponer.",
            "explanation": "Exacto. Cuando la solicitud y el relato del paciente no coinciden, informas la discrepancia para que el equipo decida."
          }
        }
      },
      "step:rtg-2026:m16:aula-01:fecho": {
        "kind": "presentation",
        "title": "Leer la solicitud e involucrar al equipo",
        "body": "Ya distingues lo que informa la solicitud de lo que corresponde a otros profesionales: diagnosticar, cambiar el examen y explicar los resultados. Si la solicitud y el relato del paciente no coinciden, describe la discrepancia y avisa al equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "Saber dónde termina tu papel forma parte de brindar una buena atención."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m16:aula-02": {
      "step:rtg-2026:m16:aula-02:abertura": {
        "kind": "presentation",
        "title": "Dolor y movilidad limitada",
        "body": "Hoy aprenderás a adaptar el procedimiento cuando un paciente siente dolor, sin forzar la extremidad y con apoyo del equipo.",
        "dialogue": {
          "setting": "Sala de radiografía, con el paciente en una camilla",
          "lines": [
            {
              "text": "Me duele muchísimo el brazo. ¿Puede moverlo rápido hacia un lado y terminamos?",
              "name": "Sr. Jorge"
            },
            {
              "text": "Si el dolor aumenta, la persona se tensa y la imagen empeora. Siempre converso antes de mover una extremidad."
            },
            {
              "text": "Cuando un paciente siente dolor, ¿eliges lo más rápido o conversas primero?"
            }
          ]
        }
      },
      "step:rtg-2026:m16:aula-02:conceito": {
        "kind": "presentation",
        "title": "El dolor indica cuándo adaptar",
        "body": "El dolor intenso o la movilidad limitada cambian el abordaje. Evita mover una extremidad contra el dolor o ante sospecha de lesión, y no retires ninguna inmovilización por tu cuenta. Pregunta dónde duele y qué puede mover el paciente por sí mismo. Explica cada paso y avisa antes de tocarlo. Sigue el protocolo del servicio al ajustar la camilla, el tubo de rayos X, el detector o los elementos de apoyo. Si la posición estándar es imposible o el dolor aumenta, detente y llama al equipo, que decide cómo movilizar al paciente.",
        "keyPoints": [
          "No muevas una extremidad contra el dolor ni retires una inmovilización por tu cuenta.",
          "Ajusta el equipo y los elementos de apoyo según lo que permita el protocolo.",
          "Si el dolor aumenta o la posición es imposible, detente y llama al equipo."
        ]
      },
      "interaction:rtg-2026:m16:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la unidad de posicionamiento, el paciente no logra adoptar la posición estándar. ¿Qué haces primero?",
        "help": "¿Qué viene primero: detenerse o ajustar?",
        "feedback": {
          "correct": "Exacto. Detenerte y describir la limitación va antes de cualquier ajuste.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la unidad de posicionamiento, el paciente no logra adoptar la posición estándar. ¿Qué haces primero?",
        "options": {
          "option:rtg-2026:m16:aula-02:i1:a": {
            "label": "Forzar la posición poco a poco hasta que la tolere.",
            "explanation": "Forzar la posición está fuera de tu papel. Primero detente y describe la limitación."
          },
          "option:rtg-2026:m16:aula-02:i1:b": {
            "label": "Hacer una exposición de prueba para ver cómo queda la imagen.",
            "explanation": "Una exposición de prueba no resuelve la limitación y añade exposición innecesaria. Repasa el primer paso."
          },
          "option:rtg-2026:m16:aula-02:i1:c": {
            "label": "Ajustar el tubo de rayos X antes de hablar con el paciente.",
            "explanation": "Primero conversa con el paciente para saber qué movimientos puede realizar."
          },
          "option:rtg-2026:m16:aula-02:i1:d": {
            "label": "Detenerte, describir la limitación y pedir apoyo si hace falta.",
            "explanation": "Exacto. Detenerte y describir la limitación va antes de cualquier ajuste."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: Selecciona todas las acciones seguras ante un paciente con dolor intenso en el brazo.",
        "help": "¿Qué puedes mover sin tocar la zona que duele?",
        "feedback": {
          "correct": "Elegiste acciones que protegen la extremidad y evitan forzarla.",
          "incorrect": "Repasa el concepto. Deja la inmovilización en su sitio, evita mover contra el dolor, ajusta el equipo y comunícate con el equipo clínico."
        },
        "prompt": "Selecciona todas las acciones seguras ante un paciente con dolor intenso en el brazo.",
        "options": {
          "option:rtg-2026:m16:aula-02:i2:a": {
            "label": "Pedirle que gire el brazo hasta que empiece a doler un poco.",
            "explanation": "Pedirle que gire un brazo doloroso lo moviliza sin acuerdo clínico. El equipo decide cómo moverlo."
          },
          "option:rtg-2026:m16:aula-02:i2:b": {
            "label": "Explicar cada paso y avisar antes de tocarlo.",
            "explanation": "Exacto. Explicar y avisar reduce el sobresalto y la tensión del paciente."
          },
          "option:rtg-2026:m16:aula-02:i2:c": {
            "label": "Retirar la férula para posicionar el brazo con más facilidad.",
            "explanation": "Retirar una inmovilización por tu cuenta está fuera de tu papel. Llama al equipo."
          },
          "option:rtg-2026:m16:aula-02:i2:d": {
            "label": "Mover la camilla, el tubo y el detector en lugar del brazo.",
            "explanation": "Exacto. Adaptar el equipo protege la extremidad."
          },
          "option:rtg-2026:m16:aula-02:i2:e": {
            "label": "Preguntar dónde duele y qué puede mover por sí mismo.",
            "explanation": "Exacto. El paciente indica lo que tolera y eso orienta tus ajustes."
          },
          "option:rtg-2026:m16:aula-02:i2:f": {
            "label": "Sujetar el brazo con firmeza para que no se mueva.",
            "explanation": "Sujetar el brazo a la fuerza va contra el cuidado acordado. Pide apoyo al equipo."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la frase usando el banco de palabras.",
        "help": "¿Qué haces primero cuando el dolor empeora?",
        "feedback": {
          "correct": "Exacto. Si el dolor aumenta, te detienes y llamas al equipo.",
          "incorrect": "Piensa en la conducta segura: detente cuando el dolor aumente y deja las decisiones de movilización en manos del equipo."
        },
        "prompt": "Completa la frase usando el banco de palabras.",
        "segments": [
          "Si el dolor aumenta durante el posicionamiento, te ",
          " y llamas al ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m16:aula-02:i3:2": "equipo",
          "token:rtg-2026:m16:aula-02:i3:3": "insistes",
          "token:rtg-2026:m16:aula-02:i3:4": "apuras",
          "token:rtg-2026:m16:aula-02:i3:5": "familiar",
          "token:rtg-2026:m16:aula-02:i3:1": "detienes"
        }
      },
      "interaction:rtg-2026:m16:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué debes hacer ahora?",
        "help": "El dolor aumentó. ¿Qué paso sigue?",
        "feedback": {
          "correct": "Exacto. Te detienes, proteges la extremidad y llamas al equipo para que decida.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué debes hacer ahora?",
        "context": "La Sra. Marta llegó en silla de ruedas con el antebrazo enyesado. La solicitud es de radiografía de antebrazo. Al posicionarla, grita y dice que el yeso le aprieta y el dolor aumenta.",
        "options": {
          "option:rtg-2026:m16:aula-02:i4:a": {
            "label": "Detenerte, no tocar el yeso ni el brazo y llamar al equipo.",
            "explanation": "Exacto. Te detienes, proteges la extremidad y llamas al equipo para que decida."
          },
          "option:rtg-2026:m16:aula-02:i4:b": {
            "label": "Cortar el yeso para intentar aliviar la presión.",
            "explanation": "El equipo decide si corresponde cortar o abrir un yeso. Repasa el concepto."
          },
          "option:rtg-2026:m16:aula-02:i4:c": {
            "label": "Pedirle que aguante solo para una imagen más.",
            "explanation": "Eso ignora el aumento del dolor. Detente y llama al equipo."
          },
          "option:rtg-2026:m16:aula-02:i4:d": {
            "label": "Girar despacio el antebrazo hasta la posición del protocolo.",
            "explanation": "Eso mueve el brazo contra el dolor. Ajusta el equipo sin movilizar la extremidad."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: El Sr. Jorge tiene dolor de cadera y no puede girarse en la camilla. ¿Qué puedes adaptar sin mover su pierna?",
        "help": "¿Qué puedes ajustar: la extremidad o el equipo?",
        "feedback": {
          "correct": "Exacto. Ajustas el equipo, proteges la pierna y avisas al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "El Sr. Jorge tiene dolor de cadera y no puede girarse en la camilla. ¿Qué puedes adaptar sin mover su pierna?",
        "options": {
          "option:rtg-2026:m16:aula-02:i5:a": {
            "label": "Pedirle que se gire despacio de lado con ayuda de Duda.",
            "explanation": "Girarlo contra el dolor, incluso con ayuda, lo moviliza sin decisión del equipo."
          },
          "option:rtg-2026:m16:aula-02:i5:b": {
            "label": "Alinear su pierna tirando de ella hacia el detector de la mesa.",
            "explanation": "Mover su pierna la fuerza contra el dolor. Adapta el equipo."
          },
          "option:rtg-2026:m16:aula-02:i5:c": {
            "label": "Ajustar tubo y detector, usar elementos de apoyo y avisar al equipo.",
            "explanation": "Exacto. Ajustas el equipo, proteges la pierna y avisas al equipo."
          },
          "option:rtg-2026:m16:aula-02:i5:d": {
            "label": "Hacer la radiografía como está sin avisar a nadie del equipo.",
            "explanation": "Seguir sin avisar impide que el equipo conozca la limitación. Descríbela y pide apoyo."
          }
        }
      },
      "step:rtg-2026:m16:aula-02:fecho": {
        "kind": "presentation",
        "title": "Adaptar el equipo sin forzar la extremidad",
        "body": "Ya puedes preguntar por el dolor, explicar cada paso y ajustar el equipo dentro del protocolo. Si el dolor aumenta o el paciente no logra adoptar la posición, detente y llama al equipo. Evita mover la extremidad contra el dolor.",
        "dialogue": {
          "lines": [
            {
              "text": "Una buena imagen nunca vale causar más dolor."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m16:aula-03": {
      "step:rtg-2026:m16:aula-03:abertura": {
        "kind": "presentation",
        "title": "Falta de aire y dificultad para acostarse",
        "body": "Hoy aprenderás a reconocer cuándo la falta de aire impide la posición estándar y a avisar al equipo.",
        "dialogue": {
          "setting": "Sala de radiografía del servicio docente",
          "lines": [
            {
              "text": "No puedo acostarme. Cuando me acuesto, siento que me falta el aire.",
              "name": "Sra. Marta"
            },
            {
              "text": "Entonces no empecemos con la camilla horizontal. Primero veamos qué postura tolera."
            },
            {
              "text": "Pero la solicitud es de radiografía de tórax. ¿La pongo de pie de todos modos, verdad?"
            },
            {
              "text": "¿De todos modos, o lo acuerdas con ella y con el equipo?"
            }
          ]
        }
      },
      "step:rtg-2026:m16:aula-03:conceito": {
        "kind": "presentation",
        "title": "Acordar la posición",
        "body": "El posicionamiento estándar supone que el paciente tolera estar de pie, sentado o acostado según el protocolo. La falta de aire puede impedirlo. En radiografía de tórax, la referencia describe la bipedestación como habitual y prevé una alternativa cuando no es posible estar de pie. En M08 viste una opción: sentado lo más erguido posible. Pregunta en qué posición respira mejor, ofrece alternativas permitidas por el protocolo, registra la posición usada y avisa al equipo. Si la falta de aire empeora, detente y llama al equipo.",
        "keyPoints": [
          "Si la posición estándar no es posible, pregunta qué postura tolera el paciente.",
          "Usa una posición permitida por el protocolo y regístrala.",
          "Si la falta de aire empeora, detente y llama al equipo."
        ]
      },
      "interaction:rtg-2026:m16:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la unidad de tórax, ¿qué posición se describió para un paciente que no puede permanecer de pie?",
        "help": "Si el paciente no puede estar de pie, recuerda qué posición sentado aprendiste.",
        "feedback": {
          "correct": "Exacto. Sienta al paciente lo más erguido posible, con apoyo si hace falta.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la unidad de tórax, ¿qué posición se describió para un paciente que no puede permanecer de pie?",
        "options": {
          "option:rtg-2026:m16:aula-03:i1:a": {
            "label": "Acostado boca abajo, con el pecho apoyado en la mesa",
            "explanation": "Esa no fue la alternativa descrita para quien no puede estar de pie. Repasa M08."
          },
          "option:rtg-2026:m16:aula-03:i1:b": {
            "label": "De pie apoyado contra la pared pese a la dificultad",
            "explanation": "Eso fuerza al paciente a permanecer de pie. Repasa la alternativa sentado."
          },
          "option:rtg-2026:m16:aula-03:i1:c": {
            "label": "En cuclillas con el tórax inclinado hacia adelante",
            "explanation": "Esa postura no se describió. Repasa la posición sentado y erguido."
          },
          "option:rtg-2026:m16:aula-03:i1:d": {
            "label": "Sentado lo más erguido posible, espalda contra el receptor",
            "explanation": "Exacto. Sienta al paciente lo más erguido posible, con apoyo si hace falta."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Decide si cada afirmación sobre posicionar a un paciente con falta de aire es verdadera o falsa.",
        "help": "¿Quién sabe en qué posición respira mejor el paciente?",
        "feedback": {
          "correct": "Distinguiste acordar una posición de imponerla.",
          "incorrect": "Repasa el concepto. Acuerda la posición con el paciente y el equipo, y detente si la falta de aire empeora."
        },
        "prompt": "Decide si cada afirmación sobre posicionar a un paciente con falta de aire es verdadera o falsa.",
        "statements": {
          "statement:rtg-2026:m16:aula-03:i2:1": {
            "text": "Evita forzar al paciente a adoptar una posición que no tolera.",
            "explanation": "Verdadero. Acuerda la posición con el paciente dentro del protocolo."
          },
          "statement:rtg-2026:m16:aula-03:i2:2": {
            "text": "Pregunta en qué postura respira mejor antes de ajustarla.",
            "explanation": "Verdadero. Lo que tolera el paciente orienta cualquier ajuste permitido por el protocolo."
          },
          "statement:rtg-2026:m16:aula-03:i2:3": {
            "text": "Si la falta de aire empeora al posicionar, detente y llama al equipo.",
            "explanation": "Verdadero. Si empeora, detente y avisa al equipo antes de completar la imagen."
          },
          "statement:rtg-2026:m16:aula-03:i2:4": {
            "text": "Es aceptable pedirle que se acueste y soporte la falta de aire para terminar rápido.",
            "explanation": "Falso. La prisa no justifica forzar una posición. Detente y consulta al equipo."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada situación con la respuesta adecuada.",
        "help": "¿Qué permite el protocolo y qué corresponde derivar al equipo?",
        "feedback": {
          "correct": "Asociaste cada situación con una acción que respeta al paciente y al protocolo.",
          "incorrect": "Repasa las opciones. Acuerda y registra una postura permitida; informa al equipo si empeoran los síntomas o se pide algo fuera del protocolo."
        },
        "prompt": "Asocia cada situación con la respuesta adecuada.",
        "pairs": {
          "pair:rtg-2026:m16:aula-03:i3:1": {
            "left": "El paciente no tolera acostarse.",
            "right": "Acordar una posición permitida por el protocolo y registrarla."
          },
          "pair:rtg-2026:m16:aula-03:i3:2": {
            "left": "La falta de aire empeora durante el posicionamiento.",
            "right": "Detenerse y llamar al equipo."
          },
          "pair:rtg-2026:m16:aula-03:i3:3": {
            "left": "El paciente respira mejor incorporado con almohadas.",
            "right": "Usar el apoyo permitido por el servicio y registrarlo."
          },
          "pair:rtg-2026:m16:aula-03:i3:4": {
            "left": "El paciente pide una postura fuera del protocolo.",
            "right": "Describir la solicitud y dejar que el equipo decida."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué debes hacer ahora?",
        "help": "Su respiración empeoró. ¿Cómo cambia eso tu conducta?",
        "feedback": {
          "correct": "Exacto. Si la falta de aire empeora, te detienes, acompañas al paciente y llamas al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué debes hacer ahora?",
        "context": "El Sr. Jorge está en silla de ruedas, respira rápido y dice que no puede acostarse. La solicitud es de radiografía de tórax. Él dice: \"Siga, yo aguanto\". Mientras ajustas el detector, comenta que le cuesta cada vez más respirar.",
        "options": {
          "option:rtg-2026:m16:aula-03:i4:a": {
            "label": "Tomar la imagen rápido ya que él pidió comenzar.",
            "explanation": "Apresurarte mientras empeora la falta de aire lo pone en riesgo. Repasa el concepto."
          },
          "option:rtg-2026:m16:aula-03:i4:b": {
            "label": "Parar, quedarte con él y llamar al equipo por el canal indicado.",
            "explanation": "Exacto. Si la falta de aire empeora, te detienes, acompañas al paciente y llamas al equipo."
          },
          "option:rtg-2026:m16:aula-03:i4:c": {
            "label": "Acostarlo con cuidado para obtener la imagen estándar.",
            "explanation": "Acostarlo contradice lo que indicó que tolera. Detente y llama al equipo."
          },
          "option:rtg-2026:m16:aula-03:i4:d": {
            "label": "Dejarlo solo mientras buscas el protocolo en el pasillo.",
            "explanation": "Dejar solo al paciente aumenta el riesgo. Quédate con él y llama al equipo."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: La Sra. Marta puede sentarse, pero no permanecer de pie. El protocolo del servicio permite la posición sentada. ¿Qué haces?",
        "help": "¿La posición usada debe quedar solo en tu memoria?",
        "feedback": {
          "correct": "Exacto. Explicas la postura permitida, la aplicas y la registras.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "La Sra. Marta puede sentarse, pero no permanecer de pie. El protocolo del servicio permite la posición sentada. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m16:aula-03:i5:a": {
            "label": "Posicionarla de pie de todos modos para seguir el estándar del libro.",
            "explanation": "Forzarla a estar de pie ignora su limitación. Repasa el concepto."
          },
          "option:rtg-2026:m16:aula-03:i5:b": {
            "label": "Explicar el ajuste, sentarla con el apoyo permitido y registrarlo.",
            "explanation": "Exacto. Explicas la postura permitida, la aplicas y la registras."
          },
          "option:rtg-2026:m16:aula-03:i5:c": {
            "label": "Cambiar el examen por tu cuenta porque cambió la posición.",
            "explanation": "Cambió la postura, pero cambiar el examen está fuera de tu papel. Repasa el concepto."
          },
          "option:rtg-2026:m16:aula-03:i5:d": {
            "label": "Tomar la imagen sin anotar la postura porque es solo un detalle.",
            "explanation": "Debes registrar la posición para que quien interprete la imagen la considere."
          }
        }
      },
      "step:rtg-2026:m16:aula-03:fecho": {
        "kind": "presentation",
        "title": "Acordar una posición tolerable",
        "body": "Ya reconoces cuándo la falta de aire impide la posición estándar. Pregunta qué tolera el paciente, usa una postura permitida por el protocolo, regístrala y llama al equipo si empeora la respiración.",
        "dialogue": {
          "lines": [
            {
              "text": "Obtener la imagen nunca debe costarle al paciente respirar con más dificultad."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m16:aula-04": {
      "step:rtg-2026:m16:aula-04:abertura": {
        "kind": "presentation",
        "title": "Verificación de posible embarazo",
        "body": "Hoy aprenderás a realizar la verificación de posible embarazo y llevar cualquier duda al equipo que decide cómo continuar.",
        "dialogue": {
          "setting": "Recepción de radiografía",
          "lines": [
            {
              "text": "Tengo retraso menstrual, pero puede ser por estrés. No creo estar embarazada.",
              "name": "Carla"
            },
            {
              "text": "Ella misma dijo que no cree estarlo. Entonces puedo continuar, ¿verdad?"
            },
            {
              "text": "Duda, ¿qué tan seguro es un \"no creo\"?"
            },
            {
              "text": "¿Qué haces primero si la respuesta no es un \"no\" claro?"
            }
          ]
        }
      },
      "step:rtg-2026:m16:aula-04:conceito": {
        "kind": "presentation",
        "title": "Ante la duda, haz una pausa y avisa al equipo",
        "body": "Sigue el protocolo del servicio para preguntar sobre un posible embarazo antes de exámenes con radiación. Pregunta con respeto y en privado, y registra la respuesta con las palabras de la paciente. Si refiere posible embarazo, retraso menstrual o incertidumbre, haz una pausa antes de exponer y avisa al equipo. Las recomendaciones de referencia orientan considerar embarazada a quien presenta retraso menstrual hasta descartar el embarazo. El médico solicitante justifica el uso de radiación y el equipo decide cómo proceder. Deja en manos del equipo cambiar, cancelar o añadir blindaje. Sigue esta secuencia: preguntar, registrar, pausar, avisar y esperar la decisión.",
        "keyPoints": [
          "Pregunta en privado y registra las palabras de la paciente.",
          "Ante posible embarazo, retraso menstrual o duda, pausa antes de exponer y avisa al equipo.",
          "Deja al equipo decidir si cancelar, cambiar el examen o añadir blindaje."
        ]
      },
      "interaction:rtg-2026:m16:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la verificación previa de contraste, \"no sé\" era una respuesta válida. ¿Qué haces con ella?",
        "help": "Durante la verificación previa, ¿qué haces con una respuesta de \"no sé\"?",
        "feedback": {
          "correct": "Exacto. Registras \"no sé\" tal como lo dijo y lo comunicas al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la verificación previa de contraste, \"no sé\" era una respuesta válida. ¿Qué haces con ella?",
        "options": {
          "option:rtg-2026:m16:aula-04:i1:a": {
            "label": "Cambiarla por \"no\" para completar el formulario.",
            "explanation": "Cambiar la respuesta altera el registro. Repasa qué exige la verificación previa."
          },
          "option:rtg-2026:m16:aula-04:i1:b": {
            "label": "Volver a preguntar hasta que responda sí o no.",
            "explanation": "Presionar por una respuesta puede ocultar una duda real. Regístrala y avisa al equipo."
          },
          "option:rtg-2026:m16:aula-04:i1:c": {
            "label": "Registrar sus palabras y avisar al equipo primero.",
            "explanation": "Exacto. Registras \"no sé\" tal como lo dijo y lo comunicas al equipo."
          },
          "option:rtg-2026:m16:aula-04:i1:d": {
            "label": "Dar por autorizada a la paciente y continuar.",
            "explanation": "Darla por autorizada equivale a decidir por tu cuenta. El equipo evalúa el caso."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los pasos en la secuencia enseñada en esta lección.",
        "help": "¿Qué debe suceder antes de hacer una pausa?",
        "feedback": {
          "correct": "Ordenaste los pasos: preguntar, registrar, hacer una pausa, avisar al equipo y esperar su decisión.",
          "incorrect": "Repasa el orden: primero preguntar y registrar; después hacer una pausa y avisar al equipo; por último, esperar la decisión."
        },
        "prompt": "Ordena los pasos en la secuencia enseñada en esta lección.",
        "items": {
          "item:rtg-2026:m16:aula-04:i2:3": "Hacer una pausa antes de cualquier exposición.",
          "item:rtg-2026:m16:aula-04:i2:2": "Registrar la respuesta con las palabras de la paciente.",
          "item:rtg-2026:m16:aula-04:i2:1": "Preguntar con respeto y en privado sobre un posible embarazo.",
          "item:rtg-2026:m16:aula-04:i2:5": "Esperar la decisión del equipo y seguir sus indicaciones.",
          "item:rtg-2026:m16:aula-04:i2:4": "Avisar al equipo por el canal indicado por el servicio."
        }
      },
      "interaction:rtg-2026:m16:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: Selecciona todas las acciones adecuadas cuando una paciente dice: \"Tengo retraso menstrual\".",
        "help": "¿Tu papel es tomar una decisión o comunicar la información?",
        "feedback": {
          "correct": "Elegiste pausar, registrar y esperar al equipo en lugar de tomar decisiones por tu cuenta.",
          "incorrect": "Repasa el concepto. Un retraso menstrual requiere pausa, registro fiel y decisión del equipo. No decidas continuar, cancelar ni añadir blindaje por tu cuenta."
        },
        "prompt": "Selecciona todas las acciones adecuadas cuando una paciente dice: \"Tengo retraso menstrual\".",
        "options": {
          "option:rtg-2026:m16:aula-04:i3:a": {
            "label": "Continuar el examen porque el estrés podría explicar el retraso.",
            "explanation": "Continuar equivale a decidir por tu cuenta. Pausa y avisa al equipo sobre el retraso menstrual."
          },
          "option:rtg-2026:m16:aula-04:i3:b": {
            "label": "Hacer una pausa antes de exponer y avisar al equipo.",
            "explanation": "Exacto. Pausar permite que el equipo evalúe antes de cualquier exposición."
          },
          "option:rtg-2026:m16:aula-04:i3:c": {
            "label": "Registrar la respuesta con las palabras de la paciente.",
            "explanation": "Exacto. El equipo necesita un registro fiel de lo que expresó la paciente."
          },
          "option:rtg-2026:m16:aula-04:i3:d": {
            "label": "Cancelar el examen y enviar a la paciente a casa.",
            "explanation": "Cancelar también implica decidir por tu cuenta. Pausar mantiene la decisión en el equipo."
          },
          "option:rtg-2026:m16:aula-04:i3:e": {
            "label": "Esperar la decisión del equipo sin modificar la solicitud.",
            "explanation": "Exacto. El equipo decide cómo proceder."
          },
          "option:rtg-2026:m16:aula-04:i3:f": {
            "label": "Añadir blindaje por tu cuenta y seguir con el examen.",
            "explanation": "Añadir blindaje y continuar equivale a decidir por tu cuenta. El equipo define la conducta."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cómo debes actuar con Carla?",
        "help": "La paciente respondió \"no sé\". ¿Qué haces con esa respuesta?",
        "feedback": {
          "correct": "Exacto. Registras \"no sé\" y avisas al equipo antes de realizar una exposición.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo debes actuar con Carla?",
        "context": "En su formulario, Carla marcó \"no sé\" en la pregunta sobre embarazo. La radiografía solicitada incluye el abdomen. Dice que tiene prisa y te pide no complicar las cosas. Duda sugiere continuar porque Carla no afirmó estar embarazada.",
        "options": {
          "option:rtg-2026:m16:aula-04:i4:a": {
            "label": "Continuar porque solo dijo que no sabía, no que estuviera embarazada.",
            "explanation": "Seguir ignora la incertidumbre que expresó la paciente. Repasa el concepto."
          },
          "option:rtg-2026:m16:aula-04:i4:b": {
            "label": "Marcar \"no\" en el formulario para agilizar la atención.",
            "explanation": "Cambiar la respuesta altera el registro. Anota exactamente lo que dijo."
          },
          "option:rtg-2026:m16:aula-04:i4:c": {
            "label": "Registrar \"no sé\", hacer una pausa y avisar al equipo.",
            "explanation": "Exacto. Registras \"no sé\" y avisas al equipo antes de realizar una exposición."
          },
          "option:rtg-2026:m16:aula-04:i4:d": {
            "label": "Radiografiar otra región en lugar del abdomen sin avisar a nadie.",
            "explanation": "Cambiar la región modifica el examen y está fuera de tu papel."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Una paciente ya está posicionada cuando comenta que podría estar embarazada. ¿Qué haces?",
        "help": "La paciente ya está posicionada. ¿Eso cambia tu conducta?",
        "feedback": {
          "correct": "Exacto. Incluso con la paciente ya posicionada, la pausa va antes de la exposición.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Una paciente ya está posicionada cuando comenta que podría estar embarazada. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m16:aula-04:i5:a": {
            "label": "Detenerte antes de exponer y avisar al equipo.",
            "explanation": "Exacto. Incluso con la paciente ya posicionada, la pausa va antes de la exposición."
          },
          "option:rtg-2026:m16:aula-04:i5:b": {
            "label": "Tomar la imagen porque ya está posicionada.",
            "explanation": "Estar posicionada no elimina la necesidad de pausar. Repasa el concepto."
          },
          "option:rtg-2026:m16:aula-04:i5:c": {
            "label": "Terminar la atención sin avisar a nadie del equipo.",
            "explanation": "Finalizar sin avisar deja al equipo sin esta información. Comunícalo."
          },
          "option:rtg-2026:m16:aula-04:i5:d": {
            "label": "Tranquilizarla diciendo que no hay problema y seguir.",
            "explanation": "Asegurar que no hay problema equivale a decidir por tu cuenta. Detente y avisa al equipo."
          }
        }
      },
      "step:rtg-2026:m16:aula-04:fecho": {
        "kind": "presentation",
        "title": "Preguntar, registrar y hacer una pausa",
        "body": "Ya puedes realizar la verificación de posible embarazo preguntando, registrando las palabras de la paciente, haciendo una pausa antes de exponer y avisando al equipo. El equipo decide si cancelar, cambiar o continuar el examen.",
        "dialogue": {
          "lines": [
            {
              "text": "Hacer una pausa es parte del cuidado hacia una paciente que podría estar embarazada."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m16:aula-05": {
      "step:rtg-2026:m16:aula-05:abertura": {
        "kind": "presentation",
        "title": "Aislamiento y precauciones",
        "body": "Hoy aprenderás a elegir el equipo de protección según las precauciones indicadas y a preparar la sala en consecuencia.",
        "dialogue": {
          "setting": "Pasillo del servicio de radiología",
          "lines": [
            {
              "text": "Llegó un paciente con cartel de precauciones en la puerta. Su equipo clínico indicó qué precauciones aplicar."
            },
            {
              "text": "¿Entonces todos usamos mascarilla común? ¿O bata de aislamiento?"
            },
            {
              "text": "¿Quién determina qué precauciones usar y cómo lo verificas?"
            },
            {
              "text": "¿Quién indica las precauciones y qué cambia de un tipo a otro?"
            }
          ]
        }
      },
      "step:rtg-2026:m16:aula-05:conceito": {
        "kind": "presentation",
        "title": "Ajustar el equipo de protección a las precauciones",
        "body": "Las precauciones estándar aplican a todos los pacientes: higiene de las manos y equipo de protección acorde al contacto. El equipo clínico determina las precauciones basadas en la transmisión adicionales. En precauciones por contacto se colocan bata de aislamiento y guantes al entrar y se desechan antes de salir. En precauciones por gotículas se usa mascarilla quirúrgica al entrar, y el paciente lleva mascarilla fuera de la habitación si la tolera. En precauciones por vía aérea se coloca un respirador de alta eficiencia (N95/FFP2 o superior) antes de entrar, en habitación de aislamiento con puerta cerrada. Confirma la indicación, prepara la sala y pide apoyo si falta material.",
        "keyPoints": [
          "Contacto: bata de aislamiento y guantes al entrar, desechados antes de salir.",
          "Gotículas: mascarilla quirúrgica al entrar. Vía aérea: respirador de alta eficiencia antes de entrar.",
          "El equipo clínico indica las precauciones; confírmalas y pide apoyo si falta material."
        ]
      },
      "interaction:rtg-2026:m16:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la unidad de preparación para el examen, un campo del protocolo estaba en blanco. ¿Qué hacías?",
        "help": "El campo está vacío. ¿Lo completas, lo ignoras o lo informas?",
        "feedback": {
          "correct": "Exacto. Describes lo encontrado y pides verificación para que el equipo decida.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la unidad de preparación para el examen, un campo del protocolo estaba en blanco. ¿Qué hacías?",
        "options": {
          "option:rtg-2026:m16:aula-05:i1:a": {
            "label": "Completarlo con lo que se suele hacer habitualmente.",
            "explanation": "La costumbre no reemplaza el protocolo. Repasa M09."
          },
          "option:rtg-2026:m16:aula-05:i1:b": {
            "label": "Describir lo encontrado y pedir verificación al equipo.",
            "explanation": "Exacto. Describes lo encontrado y pides verificación para que el equipo decida."
          },
          "option:rtg-2026:m16:aula-05:i1:c": {
            "label": "Saltar el campo para no retrasar el turno.",
            "explanation": "Omitir el campo ignora la información faltante. Descríbelo y pide verificación."
          },
          "option:rtg-2026:m16:aula-05:i1:d": {
            "label": "Suspender el examen por tu cuenta.",
            "explanation": "Suspender el examen equivale a decidir por tu cuenta. Repasa cómo pedir verificación."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada medida según el tipo de precaución que la requiere.",
        "help": "Tacto, gotas o aire: ¿qué medida de protección corresponde?",
        "feedback": {
          "correct": "Asociaste cada medida de protección con la precaución correspondiente.",
          "incorrect": "Piensa en la vía de transmisión: por tacto, por gotas o por el aire. Cada vía exige barreras distintas."
        },
        "prompt": "Clasifica cada medida según el tipo de precaución que la requiere.",
        "categories": {
          "group:rtg-2026:m16:aula-05:i2:a": "Contacto",
          "group:rtg-2026:m16:aula-05:i2:b": "Gotículas",
          "group:rtg-2026:m16:aula-05:i2:c": "Vía aérea"
        },
        "items": {
          "item:rtg-2026:m16:aula-05:i2:3": "Colocar mascarilla quirúrgica al entrar en la habitación.",
          "item:rtg-2026:m16:aula-05:i2:1": "Colocar bata de aislamiento y guantes al entrar.",
          "item:rtg-2026:m16:aula-05:i2:5": "Colocar respirador N95/FFP2 o superior antes de entrar.",
          "item:rtg-2026:m16:aula-05:i2:4": "El paciente usa mascarilla fuera de la sala si la tolera.",
          "item:rtg-2026:m16:aula-05:i2:6": "Usar habitación de aislamiento y mantener puerta cerrada.",
          "item:rtg-2026:m16:aula-05:i2:2": "Desechar guantes y bata antes de salir de la habitación."
        }
      },
      "interaction:rtg-2026:m16:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la frase usando el banco de palabras.",
        "help": "¿Cuándo te colocas y cuándo te retiras el equipo de protección por contacto?",
        "feedback": {
          "correct": "Exacto. Colocas bata y guantes al entrar y los retiras antes de salir.",
          "incorrect": "En precauciones por contacto, colocas el equipo de protección al entrar y lo retiras antes de salir de la habitación."
        },
        "prompt": "Completa la frase usando el banco de palabras.",
        "segments": [
          "Con precauciones por contacto, coloca bata y ",
          " al entrar, y retíralos antes de ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m16:aula-05:i3:3": "gafas",
          "token:rtg-2026:m16:aula-05:i3:4": "entrar",
          "token:rtg-2026:m16:aula-05:i3:2": "salir",
          "token:rtg-2026:m16:aula-05:i3:5": "gorro",
          "token:rtg-2026:m16:aula-05:i3:1": "guantes"
        }
      },
      "interaction:rtg-2026:m16:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué debes hacer ahora?",
        "help": "El cartel indica precauciones por gotículas. ¿Qué equipo de protección exige?",
        "feedback": {
          "correct": "Exacto. Usas el equipo de protección indicado; si falta mascarilla, la pides antes de entrar.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué debes hacer ahora?",
        "context": "La Sra. Marta tiene programada una radiografía portátil. El cartel en la puerta indica precauciones por gotículas, pero solo hay guantes y bata disponibles. Duda comenta que los guantes bastan si hay prisa.",
        "options": {
          "option:rtg-2026:m16:aula-05:i4:a": {
            "label": "Entrar solo con guantes porque hay muy poco tiempo.",
            "explanation": "Los guantes solos no cumplen las precauciones por gotículas. Repasa el concepto."
          },
          "option:rtg-2026:m16:aula-05:i4:b": {
            "label": "Cambiar el cartel por el tipo de precaución que te parezca.",
            "explanation": "Cambiar el cartel implica decidir por tu cuenta. El equipo clínico define las precauciones."
          },
          "option:rtg-2026:m16:aula-05:i4:c": {
            "label": "Cancelar el examen sin avisar a nadie del servicio.",
            "explanation": "Cancelar sin avisar no resuelve la falta de material. Informa y solicita lo que falta."
          },
          "option:rtg-2026:m16:aula-05:i4:d": {
            "label": "Confirmar el cartel y pedir mascarilla antes de entrar.",
            "explanation": "Exacto. Usas el equipo de protección indicado; si falta mascarilla, la pides antes de entrar."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Un paciente con precauciones por vía aérea necesita una radiografía portátil. ¿Cómo te preparas antes de entrar?",
        "help": "¿Qué protección te colocas antes de entrar con precauciones por vía aérea?",
        "feedback": {
          "correct": "Exacto. Te colocas el respirador de alta eficiencia antes de entrar y mantienes la puerta cerrada.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Un paciente con precauciones por vía aérea necesita una radiografía portátil. ¿Cómo te preparas antes de entrar?",
        "options": {
          "option:rtg-2026:m16:aula-05:i5:a": {
            "label": "Colocar respirador N95/FFP2 o superior y mantener la puerta cerrada.",
            "explanation": "Exacto. Te colocas el respirador de alta eficiencia antes de entrar y mantienes la puerta cerrada."
          },
          "option:rtg-2026:m16:aula-05:i5:b": {
            "label": "Usar mascarilla común y dejar la puerta abierta para ventilar.",
            "explanation": "La mascarilla común y la puerta abierta no cumplen las precauciones por vía aérea. Repasa el concepto."
          },
          "option:rtg-2026:m16:aula-05:i5:c": {
            "label": "Usar solo bata y guantes, como en precauciones por contacto.",
            "explanation": "La bata y los guantes son la barrera de contacto. Repasa qué exigen las precauciones por vía aérea."
          },
          "option:rtg-2026:m16:aula-05:i5:d": {
            "label": "Omitir la preparación porque el examen será rápido y sencillo.",
            "explanation": "Incluso un examen breve requiere el equipo de protección completo. Repasa el concepto."
          }
        }
      },
      "step:rtg-2026:m16:aula-05:fecho": {
        "kind": "presentation",
        "title": "Elegir la barrera y preparar la sala",
        "body": "Ya puedes confirmar las precauciones, elegir el equipo de protección que requieren y preparar la sala. El equipo clínico define el tipo de precaución; pide apoyo si falta algún insumo.",
        "dialogue": {
          "lines": [
            {
              "text": "El cartel en la puerta es la indicación del equipo. Mi trabajo es cumplirla."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m16:aula-06": {
      "step:rtg-2026:m16:aula-06:abertura": {
        "kind": "presentation",
        "title": "Cuando la imagen sale fuera del estándar",
        "body": "Hoy aprenderás a seguir el protocolo e involucrar al equipo cuando una imagen resulta fuera del estándar.",
        "dialogue": {
          "setting": "Sala de radiografía",
          "lines": [
            {
              "text": "Esta imagen salió diferente al estándar. El paciente tiene un yeso en la muñeca."
            },
            {
              "text": "¿Debo aumentar la exposición hasta que se parezca a la del libro?"
            },
            {
              "text": "Duda, ¿qué define el ajuste: el libro, tu suposición o el protocolo?"
            },
            {
              "text": "Antes de tocar el equipo, ¿qué te indica esa diferencia en la imagen?"
            }
          ]
        }
      },
      "step:rtg-2026:m16:aula-06:conceito": {
        "kind": "presentation",
        "title": "Cuando la imagen se ve diferente",
        "body": "Las imágenes no siempre se ven como los ejemplos de estudio. La zona puede estar enyesada, el paciente puede no lograr la postura ideal y la anatomía varía. Consulta el protocolo del servicio, aplica solo los ajustes permitidos y describe al equipo lo que observaste. Deja yesos y férulas en su sitio salvo indicación del equipo. Repetir una imagen añade otra exposición, así que consulta antes de repetirla. Si el protocolo no resuelve el problema, detente y llama al equipo. Un aspecto diferente no equivale a un diagnóstico: el radiólogo interpreta la imagen.",
        "keyPoints": [
          "Si la imagen sale fuera del estándar, revisa el protocolo y no retires yesos ni férulas.",
          "Sigue la técnica del protocolo y consulta al equipo antes de repetir una imagen.",
          "Si el problema persiste, describe lo observado y llama al equipo."
        ]
      },
      "interaction:rtg-2026:m16:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la unidad de tórax notaste un problema técnico, como inspiración insuficiente. ¿Qué hacías?",
        "help": "¿Reconocer un problema técnico equivale a interpretar la imagen?",
        "feedback": {
          "correct": "Exacto. Describes el problema técnico y lo llevas a supervisión sin interpretar la imagen.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la unidad de tórax notaste un problema técnico, como inspiración insuficiente. ¿Qué hacías?",
        "options": {
          "option:rtg-2026:m16:aula-06:i1:a": {
            "label": "Decirle al paciente lo que muestra la imagen.",
            "explanation": "Decir lo que muestra la imagen equivale a interpretarla. En M08 aprendiste a describir el hallazgo técnico y avisar a supervisión."
          },
          "option:rtg-2026:m16:aula-06:i1:b": {
            "label": "Repetir la imagen de inmediato sin avisar a nadie.",
            "explanation": "Eso añade una exposición sin consultar al equipo. Repasa lo visto en M08."
          },
          "option:rtg-2026:m16:aula-06:i1:c": {
            "label": "Describir lo observado y avisar a la supervisión.",
            "explanation": "Exacto. Describes el problema técnico y lo llevas a supervisión sin interpretar la imagen."
          },
          "option:rtg-2026:m16:aula-06:i1:d": {
            "label": "Dejarla así para que el informe radiológico lo resuelva.",
            "explanation": "Eso oculta el problema técnico. Descríbelo y avisa a supervisión."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada situación con la respuesta que establece el protocolo.",
        "help": "¿Qué te corresponde a ti, qué cubre el protocolo y qué va al equipo?",
        "feedback": {
          "correct": "Asociaste cada situación con su conducta: consultar el protocolo, consultar al equipo, pedir apoyo y derivar la interpretación al radiólogo.",
          "incorrect": "Repasa las parejas. Consulta primero el protocolo, consulta antes de repetir y avisa si persiste el problema. El radiólogo interpreta la imagen."
        },
        "prompt": "Asocia cada situación con la respuesta que establece el protocolo.",
        "pairs": {
          "pair:rtg-2026:m16:aula-06:i2:1": {
            "left": "La imagen de una muñeca enyesada muestra poco detalle.",
            "right": "Consultar el protocolo y describir al equipo lo observado."
          },
          "pair:rtg-2026:m16:aula-06:i2:2": {
            "left": "Piensas en repetir la imagen según tu intuición.",
            "right": "Consultar al equipo antes de hacer otra exposición."
          },
          "pair:rtg-2026:m16:aula-06:i2:3": {
            "left": "El protocolo no resuelve el problema de la imagen.",
            "right": "Detenerte y llamar al equipo."
          },
          "pair:rtg-2026:m16:aula-06:i2:4": {
            "left": "El paciente pregunta qué muestra la imagen.",
            "right": "Explicar que el radiólogo interpreta las imágenes."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Decide si cada afirmación sobre una imagen fuera del estándar es verdadera o falsa.",
        "help": "¿Qué determina la técnica y quién interpreta la imagen?",
        "feedback": {
          "correct": "Distinguiste ajustar según el protocolo de interpretar la imagen o improvisar.",
          "incorrect": "Repasa el concepto. Sigue el protocolo para la técnica, consulta antes de repetir y deja la interpretación al radiólogo."
        },
        "prompt": "Decide si cada afirmación sobre una imagen fuera del estándar es verdadera o falsa.",
        "statements": {
          "statement:rtg-2026:m16:aula-06:i3:1": {
            "text": "Es correcto aumentar la exposición por tu cuenta hasta igualar el ejemplo del libro.",
            "explanation": "Falso. Sigue la técnica del protocolo y consulta al equipo antes de repetir o aplicar mayor exposición."
          },
          "statement:rtg-2026:m16:aula-06:i3:2": {
            "text": "El equipo decide si corresponde retirar un yeso para lograr la imagen estándar.",
            "explanation": "Verdadero. Deja yesos y férulas en su lugar salvo indicación del equipo, y sigue los ajustes del protocolo."
          },
          "statement:rtg-2026:m16:aula-06:i3:3": {
            "text": "Tu papel incluye interpretar o diagnosticar lo que muestra una imagen diferente.",
            "explanation": "Falso. El radiólogo interpreta la imagen; tú describes lo que observaste."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cuál es la respuesta más segura?",
        "help": "¿Qué decisiones debes dejar en manos del equipo?",
        "feedback": {
          "correct": "Exacto. Dejas el yeso en su sitio, consultas al equipo antes de repetir y dejas la interpretación al radiólogo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cuál es la respuesta más segura?",
        "context": "El Sr. Jorge siente dolor y tiene el antebrazo enyesado. La primera imagen del antebrazo muestra poco detalle. Duda sugiere quitar el yeso y repetir la toma. El Sr. Jorge pide ver la imagen para saber si el antebrazo está fracturado.",
        "options": {
          "option:rtg-2026:m16:aula-06:i4:a": {
            "label": "Cortar el yeso y repetir la imagen para que coincida con el estándar.",
            "explanation": "Retirar el yeso es decisión del equipo. Repasa el concepto."
          },
          "option:rtg-2026:m16:aula-06:i4:b": {
            "label": "Mostrarle la imagen y explicarle con calma lo que crees que se ve.",
            "explanation": "Decir qué parece verse equivale a interpretar la imagen; eso corresponde al radiólogo."
          },
          "option:rtg-2026:m16:aula-06:i4:c": {
            "label": "Repetir la imagen con mayor exposición sin avisar a nadie.",
            "explanation": "Eso implica otra exposición por intuición. Llama al equipo."
          },
          "option:rtg-2026:m16:aula-06:i4:d": {
            "label": "Dejar el yeso en su sitio, describir el problema y llamar al equipo.",
            "explanation": "Exacto. Dejas el yeso en su sitio, consultas al equipo antes de repetir y dejas la interpretación al radiólogo."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: Selecciona todas las acciones adecuadas cuando una imagen sale fuera del estándar.",
        "help": "¿Qué pasos puedes dar sin decidir por tu cuenta?",
        "feedback": {
          "correct": "Elegiste consultar el protocolo, describir el problema y llamar al equipo, descartando improvisar, interpretar o eliminar la imagen.",
          "incorrect": "Repasa el concepto. Revisa primero el protocolo, describe el problema y avisa al equipo si persiste. No improvises, interpretes ni descartes imágenes por tu cuenta."
        },
        "prompt": "Selecciona todas las acciones adecuadas cuando una imagen sale fuera del estándar.",
        "options": {
          "option:rtg-2026:m16:aula-06:i5:a": {
            "label": "Repetir la imagen con otros valores según tu intuición.",
            "explanation": "Repetir por intuición añade una exposición sin consultar al equipo. Revisa el protocolo."
          },
          "option:rtg-2026:m16:aula-06:i5:b": {
            "label": "Consultar el protocolo del servicio.",
            "explanation": "Exacto. El protocolo especifica qué ajustes están permitidos."
          },
          "option:rtg-2026:m16:aula-06:i5:c": {
            "label": "Describir al equipo lo que observaste.",
            "explanation": "Exacto. Tu descripción ayuda al equipo a decidir cómo proceder."
          },
          "option:rtg-2026:m16:aula-06:i5:d": {
            "label": "Explicarle al paciente qué significa el aspecto de la imagen.",
            "explanation": "Interpretar imágenes corresponde al radiólogo."
          },
          "option:rtg-2026:m16:aula-06:i5:e": {
            "label": "Llamar al equipo si el protocolo no resuelve el problema.",
            "explanation": "Exacto. Si el problema persiste, el equipo decide el paso siguiente."
          },
          "option:rtg-2026:m16:aula-06:i5:f": {
            "label": "Descartar la imagen sin dejar registro.",
            "explanation": "Descartarla sin registro borra la trazabilidad. Describe el problema al equipo."
          }
        }
      },
      "step:rtg-2026:m16:aula-06:fecho": {
        "kind": "presentation",
        "title": "Seguir el protocolo e involucrar al equipo",
        "body": "Cuando una imagen sale fuera del estándar, consulta el protocolo, describe lo observado y llama al equipo si el ajuste no resuelve el problema. Deja el yeso en su lugar, sigue la técnica indicada y deja la interpretación al radiólogo.",
        "dialogue": {
          "lines": [
            {
              "text": "Cuando una imagen se ve diferente, consulta el protocolo antes de hacer ajustes."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m16:aula-01:c1": {
      "prompt": "Una solicitud indica \"dolor de hombro tras una caída\". ¿Cómo utilizas esa información?",
      "options": {
        "option:rtg-2026:m16:aula-01:c1:a": "Le dices al paciente cuál es la causa probable del dolor.",
        "option:rtg-2026:m16:aula-01:c1:b": "La usas para preparar la sala sin aventurar la causa.",
        "option:rtg-2026:m16:aula-01:c1:c": "Sustituyes el estudio por el que te parezca más adecuado.",
        "option:rtg-2026:m16:aula-01:c1:d": "Ignoras el síntoma y revisas solo el nombre del examen."
      },
      "feedback": {
        "correct": "Exacto. El síntoma orienta cómo preparas la sala y cuidas al paciente.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m16:aula-01:c2": {
      "prompt": "La paciente pregunta por el resultado justo después de tomar la imagen. ¿Cómo debes responder?",
      "options": {
        "option:rtg-2026:m16:aula-01:c2:a": "Decir lo que parece verse en la imagen para tranquilizarla.",
        "option:rtg-2026:m16:aula-01:c2:b": "Dar tu suposición más probable sobre el diagnóstico con cautela.",
        "option:rtg-2026:m16:aula-01:c2:c": "Pedirle que regrese otro día sin explicarle el motivo.",
        "option:rtg-2026:m16:aula-01:c2:d": "Explicar que el radiólogo interpreta y su médico explica los resultados."
      },
      "feedback": {
        "correct": "Exacto. Explicas quién interpreta las imágenes y quién conversará con ella sobre los resultados.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m16:aula-02:c1": {
      "prompt": "Un paciente con dolor intenso de hombro no puede levantar el brazo. ¿Qué orienta tu conducta?",
      "options": {
        "option:rtg-2026:m16:aula-02:c1:a": "No forzarlo, adaptar el equipo y avisar al equipo clínico.",
        "option:rtg-2026:m16:aula-02:c1:b": "Ganar tiempo pidiéndole que levante el brazo hasta donde aguante.",
        "option:rtg-2026:m16:aula-02:c1:c": "Sostener y levantar su brazo desde abajo, solo esta vez.",
        "option:rtg-2026:m16:aula-02:c1:d": "Esperar a que ceda el dolor y pedirle de nuevo el mismo movimiento."
      },
      "feedback": {
        "correct": "Exacto. Proteges la extremidad y te comunicas con el equipo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m16:aula-02:c2": {
      "prompt": "¿Cuál es la actitud más segura antes de tocar a un paciente con dolor?",
      "options": {
        "option:rtg-2026:m16:aula-02:c2:a": "Tocar primero para ubicar el origen del dolor con las manos.",
        "option:rtg-2026:m16:aula-02:c2:b": "Pedirle silencio para concentrarte en el posicionamiento.",
        "option:rtg-2026:m16:aula-02:c2:c": "Explicar lo que vas a hacer y avisar antes de tocarlo.",
        "option:rtg-2026:m16:aula-02:c2:d": "Empezar por la zona que menos duele sin avisarle."
      },
      "feedback": {
        "correct": "Exacto. Explicas cada paso y avisas antes de tocar.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m16:aula-03:c1": {
      "prompt": "Llega un paciente para una radiografía y no tolera acostarse. ¿Qué haces primero?",
      "options": {
        "option:rtg-2026:m16:aula-03:c1:a": "Acostarlo muy despacio para que se vaya acostumbrando.",
        "option:rtg-2026:m16:aula-03:c1:b": "Elegir la postura que más se parezca a la del manual de estudio.",
        "option:rtg-2026:m16:aula-03:c1:c": "Preguntar en qué postura respira mejor y revisar el protocolo.",
        "option:rtg-2026:m16:aula-03:c1:d": "Esperar a que mejore antes de avisar al equipo."
      },
      "feedback": {
        "correct": "Exacto. Escuchas al paciente y revisas el protocolo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m16:aula-03:c2": {
      "prompt": "Durante el posicionamiento, el paciente dice que le cuesta más respirar. ¿Qué debes hacer?",
      "options": {
        "option:rtg-2026:m16:aula-03:c2:a": "Detenerte, quedarte con el paciente y llamar al equipo.",
        "option:rtg-2026:m16:aula-03:c2:b": "Terminar la imagen en unos segundos y avisar después.",
        "option:rtg-2026:m16:aula-03:c2:c": "Pedirle una inspiración profunda y seguir posicionando.",
        "option:rtg-2026:m16:aula-03:c2:d": "Anotarlo para avisar al equipo al final del turno."
      },
      "feedback": {
        "correct": "Exacto. Te detienes, permaneces con el paciente y pides ayuda.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m16:aula-04:c1": {
      "prompt": "¿Quién decide cómo proceder cuando una paciente informa un posible embarazo?",
      "options": {
        "option:rtg-2026:m16:aula-04:c1:a": "El profesional de imagen en la sala, por su cuenta",
        "option:rtg-2026:m16:aula-04:c1:b": "La paciente, al firmar el formulario del servicio",
        "option:rtg-2026:m16:aula-04:c1:c": "El colega que la atendió en la consulta anterior",
        "option:rtg-2026:m16:aula-04:c1:d": "El equipo responsable del examen y de su justificación"
      },
      "feedback": {
        "correct": "Exacto. El equipo toma la decisión.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m16:aula-04:c2": {
      "prompt": "¿Por qué haces una pausa antes de cualquier exposición?",
      "options": {
        "option:rtg-2026:m16:aula-04:c2:a": "La pausa forma parte de preparar la sala de imagen.",
        "option:rtg-2026:m16:aula-04:c2:b": "El equipo necesita evaluar antes de usar radiación.",
        "option:rtg-2026:m16:aula-04:c2:c": "La paciente necesita calmarse antes de la imagen.",
        "option:rtg-2026:m16:aula-04:c2:d": "El profesional de imagen debe calcular el riesgo fetal."
      },
      "feedback": {
        "correct": "Exacto. La evaluación ocurre antes de la exposición.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m16:aula-05:c1": {
      "prompt": "¿Quién indica qué precauciones necesita un paciente?",
      "options": {
        "option:rtg-2026:m16:aula-05:c1:a": "El profesional de imagen diagnóstica según el aspecto del paciente",
        "option:rtg-2026:m16:aula-05:c1:b": "El equipo clínico las indica y tú las confirmas.",
        "option:rtg-2026:m16:aula-05:c1:c": "El paciente, al elegir la habitación",
        "option:rtg-2026:m16:aula-05:c1:d": "El equipo de limpieza al preparar la habitación"
      },
      "feedback": {
        "correct": "Exacto. El equipo clínico indica las precauciones y tú las confirmas.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m16:aula-05:c2": {
      "prompt": "En precauciones por gotículas, ¿qué debe usar el paciente fuera de la habitación si lo tolera?",
      "options": {
        "option:rtg-2026:m16:aula-05:c2:a": "Bata de aislamiento y guantes",
        "option:rtg-2026:m16:aula-05:c2:b": "Respirador de alta eficiencia",
        "option:rtg-2026:m16:aula-05:c2:c": "Mascarilla",
        "option:rtg-2026:m16:aula-05:c2:d": "Protector de tiroides"
      },
      "feedback": {
        "correct": "Exacto. Una mascarilla, si la tolera.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m16:aula-06:c1": {
      "prompt": "Una imagen sale fuera del estándar y el protocolo no resuelve el problema. ¿Qué haces?",
      "options": {
        "option:rtg-2026:m16:aula-06:c1:a": "Detenerte y llamar al equipo.",
        "option:rtg-2026:m16:aula-06:c1:b": "Repetir con otros valores hasta que se vea bien.",
        "option:rtg-2026:m16:aula-06:c1:c": "Enviar la imagen tal como salió sin comentar nada.",
        "option:rtg-2026:m16:aula-06:c1:d": "Pedirle al paciente que se retire."
      },
      "feedback": {
        "correct": "Exacto. El equipo decide cuando el protocolo no contempla la situación.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m16:aula-06:c2": {
      "prompt": "¿Quién interpreta las diferencias que observas en la imagen?",
      "options": {
        "option:rtg-2026:m16:aula-06:c2:a": "El profesional de imagen diagnóstica que la adquirió",
        "option:rtg-2026:m16:aula-06:c2:b": "El paciente que realizó el examen",
        "option:rtg-2026:m16:aula-06:c2:c": "El colega que vio la imagen primero",
        "option:rtg-2026:m16:aula-06:c2:d": "El radiólogo"
      },
      "feedback": {
        "correct": "Exacto. El radiólogo interpreta la imagen.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m16:aula-01": {
      "hook": "Completa la frase: la solicitud describe los síntomas, y quien interpreta las imágenes es el...",
      "guided": {
        "prompt": "¿Quién interpreta las imágenes y envía el informe radiológico al médico tratante?",
        "options": {
          "option:rtg-2026:m16:aula-01:rg:a": "El profesional de imagen diagnóstica al hacer la exposición",
          "option:rtg-2026:m16:aula-01:rg:b": "El radiólogo",
          "option:rtg-2026:m16:aula-01:rg:c": "El propio paciente al mirar la pantalla",
          "option:rtg-2026:m16:aula-01:rg:d": "El colega que posicionó al paciente"
        },
        "feedback": {
          "correct": "Exacto. El radiólogo interpreta las imágenes y envía el informe al médico tratante.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Una solicitud de TC indica \"dolor abdominal desde hace dos días\". La paciente te pide que le digas qué tiene. ¿Cómo respondes?",
        "options": {
          "option:rtg-2026:m16:aula-01:rt:a": "Le dices que probablemente sea algo leve.",
          "option:rtg-2026:m16:aula-01:rt:b": "Escuchas su inquietud y la orientas hacia su médico tratante.",
          "option:rtg-2026:m16:aula-01:rt:c": "Sugieres cambiar la TC por otro examen diferente.",
          "option:rtg-2026:m16:aula-01:rt:d": "Le dices que no puedes comentarle nada y te das la vuelta."
        },
        "feedback": {
          "correct": "Exacto. Reconoces su preocupación y derivas la conversación al profesional responsable.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m16:aula-02": {
      "hook": "Completa la frase: cuando el paciente siente dolor intenso, ajusto el equipo y dejo inmóvil la...",
      "guided": {
        "prompt": "¿Qué ajustas primero cuando duele una extremidad?",
        "options": {
          "option:rtg-2026:m16:aula-02:rg:a": "La extremidad, hasta que encaje en la posición estándar",
          "option:rtg-2026:m16:aula-02:rg:b": "El nivel de dolor, pidiendo al paciente que lo ignore",
          "option:rtg-2026:m16:aula-02:rg:c": "El tubo, el detector y la camilla, sin mover la extremidad",
          "option:rtg-2026:m16:aula-02:rg:d": "El protocolo, descartando la posición estándar del servicio"
        },
        "feedback": {
          "correct": "Exacto. Mueves el equipo y dejas quieta la extremidad.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un adulto mayor con dolor de espalda no puede sentarse para una radiografía. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m16:aula-02:rt:a": "Dejar al paciente como está y pedir apoyo al equipo.",
          "option:rtg-2026:m16:aula-02:rt:b": "Ayudarlo a sentarse colocando almohadas detrás de su espalda.",
          "option:rtg-2026:m16:aula-02:rt:c": "Pedirle que gire el tronco apenas lo justo para la imagen.",
          "option:rtg-2026:m16:aula-02:rt:d": "Ganar tiempo pasando al paciente a una silla."
        },
        "feedback": {
          "correct": "Exacto. Evitas movilizarlo contra el dolor e involucras al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m16:aula-03": {
      "hook": "Completa la frase: la posición estándar no es posible, así que acuerdo una que el protocolo...",
      "guided": {
        "prompt": "El paciente no tolera acostarse. ¿Qué conducta cumple con el protocolo?",
        "options": {
          "option:rtg-2026:m16:aula-03:rg:a": "Acostarlo igualmente para mantener seguro el examen.",
          "option:rtg-2026:m16:aula-03:rg:b": "Cancelar el examen y enviarlo a casa sin consultarlo.",
          "option:rtg-2026:m16:aula-03:rg:c": "Inventar una posición nueva sin consultar con nadie.",
          "option:rtg-2026:m16:aula-03:rg:d": "Usar la alternativa prevista en el protocolo y registrarla."
        },
        "feedback": {
          "correct": "Exacto. Usas la alternativa permitida y la registras.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En la unidad de hospitalización, un paciente con falta de aire está sentado en la cama para una radiografía portátil y pide acostarse. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m16:aula-03:rt:a": "Consultar con el equipo antes de cambiar la posición.",
          "option:rtg-2026:m16:aula-03:rt:b": "Acostarlo y continuar porque él mismo lo pidió.",
          "option:rtg-2026:m16:aula-03:rt:c": "Mantenerlo sentado sin explicarle el motivo.",
          "option:rtg-2026:m16:aula-03:rt:d": "Esperar a que se calme y dejar todo igual."
        },
        "feedback": {
          "correct": "Exacto. Coordina cualquier cambio de posición con el equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m16:aula-04": {
      "hook": "Completa la frase: ante un posible embarazo, hago una pausa, aviso al equipo y dejo la decisión al...",
      "guided": {
        "prompt": "La paciente dice que podría estar embarazada. ¿Cuál es el primer paso seguro?",
        "options": {
          "option:rtg-2026:m16:aula-04:rg:a": "Acelerar el examen y tomar menos imágenes.",
          "option:rtg-2026:m16:aula-04:rg:b": "Elegir otro examen que no use radiación.",
          "option:rtg-2026:m16:aula-04:rg:c": "Preguntar al acompañante si se puede continuar.",
          "option:rtg-2026:m16:aula-04:rg:d": "Hacer una pausa antes de exponer y avisar al equipo."
        },
        "feedback": {
          "correct": "Exacto. Haz una pausa antes de la exposición y avisa al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En un examen de rutina, la pregunta sobre embarazo del formulario está en blanco. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m16:aula-04:rt:a": "Completar \"no\" como respuesta predeterminada del servicio.",
          "option:rtg-2026:m16:aula-04:rt:b": "Preguntar, registrar la respuesta y avisar al equipo ante cualquier duda.",
          "option:rtg-2026:m16:aula-04:rt:c": "Continuar sin preguntar porque nadie señaló nada.",
          "option:rtg-2026:m16:aula-04:rt:d": "Devolver el formulario sin decir nada a la paciente en recepción."
        },
        "feedback": {
          "correct": "Exacto. Preguntas, registras y avisas al equipo si la paciente tiene dudas.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m16:aula-05": {
      "hook": "Completa la frase: confirmo lo indicado, y el equipo clínico define el tipo de...",
      "guided": {
        "prompt": "Ves un cartel de precauciones en la puerta. ¿Qué haces primero?",
        "options": {
          "option:rtg-2026:m16:aula-05:rg:a": "Entrar rápido y ponerte el equipo de protección después.",
          "option:rtg-2026:m16:aula-05:rg:b": "Elegir el equipo de protección que te parezca más seguro.",
          "option:rtg-2026:m16:aula-05:rg:c": "Confirmar las precauciones y reunir el equipo requerido.",
          "option:rtg-2026:m16:aula-05:rg:d": "Pedirle al paciente que explique las precauciones."
        },
        "feedback": {
          "correct": "Exacto. Confirmas el tipo de precaución y reúnes el material necesario.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "No hay respiradores de alta eficiencia en el servicio y el paciente tiene precauciones por vía aérea. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m16:aula-05:rt:a": "Entrar con mascarilla común solo por esta vez.",
          "option:rtg-2026:m16:aula-05:rt:b": "Entrar sin equipo de protección porque será rápido.",
          "option:rtg-2026:m16:aula-05:rt:c": "Quedarte afuera y pedir el respirador al equipo.",
          "option:rtg-2026:m16:aula-05:rt:d": "Tomar la imagen desde afuera con la puerta abierta."
        },
        "feedback": {
          "correct": "Exacto. Permaneces afuera hasta contar con el insumo y avisas al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m16:aula-06": {
      "hook": "Completa la frase: cuando una imagen sale fuera del estándar, consulto el... y describo lo visto al equipo.",
      "guided": {
        "prompt": "Una imagen salió diferente al estándar. ¿Qué va antes de cualquier ajuste?",
        "options": {
          "option:rtg-2026:m16:aula-06:rg:a": "Repetir la imagen con mayor exposición.",
          "option:rtg-2026:m16:aula-06:rg:b": "Consultar el protocolo del servicio.",
          "option:rtg-2026:m16:aula-06:rg:c": "Pedir la opinión del paciente.",
          "option:rtg-2026:m16:aula-06:rg:d": "Borrar la imagen y tomar otra."
        },
        "feedback": {
          "correct": "Exacto. Consulta el protocolo antes de realizar ajustes.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En una radiografía portátil, el paciente no logró la postura ideal y la imagen sale fuera del estándar. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m16:aula-06:rt:a": "Aumentar la exposición y repetir sin avisar a nadie.",
          "option:rtg-2026:m16:aula-06:rt:b": "Seguir el protocolo y consultar al equipo.",
          "option:rtg-2026:m16:aula-06:rt:c": "Cancelar el examen por tu cuenta.",
          "option:rtg-2026:m16:aula-06:rt:d": "Forzar al paciente en la postura si hace falta."
        },
        "feedback": {
          "correct": "Exacto. Sigues el protocolo e involucras al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
