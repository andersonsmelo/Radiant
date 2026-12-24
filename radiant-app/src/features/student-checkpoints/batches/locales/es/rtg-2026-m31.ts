// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M31_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m31",
  "unitId": "unit:rtg-2026:m31",
  "contentVersion": "rtg-2026-m31-v1",
  "locale": "es",
  "materialSha256": "b6e96ac7ecf3a13073d83819d587581e81002d36d1f80a41de45da7138693657",
  "presentation": {
    "title": "Otros campos: veterinaria, forense e investigación",
    "description": "La misma técnica para otros fines: radiografía de animales, imágenes como evidencia, investigación con participantes y radiografía de objetos, y cómo cambia tu papel.",
    "unitTitle": "Otros campos: veterinaria, forense e investigación",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Otros campos: veterinaria, forense e investigación."
    }
  },
  "activities": {
    "activity:rtg-2026:m31:aula-01": {
      "step:rtg-2026:m31:aula-01:abertura": {
        "kind": "presentation",
        "title": "El paciente que no colabora",
        "body": "Hoy aprenderás a explicar qué cambia en el examen de un animal y a quién corresponde cada decisión.",
        "dialogue": {
          "setting": "Sala de radiografía veterinaria",
          "lines": [
            {
              "text": "Un perro no entiende \"quédate quieto\". ¿Cómo consigue el equipo la imagen sin que alguien sujete a Thor todo el tiempo?"
            },
            {
              "text": "Con elementos de apoyo. Y fíjate: sedar o sujetar al animal es decisión del veterinario, no nuestra."
            },
            {
              "text": "Hoy: ¿qué mantiene a Thor en su lugar y qué le corresponde a cada persona en la sala?"
            }
          ]
        }
      },
      "step:rtg-2026:m31:aula-01:conceito": {
        "kind": "presentation",
        "title": "Cuando el paciente no puede seguir indicaciones",
        "body": "Un animal no entiende la indicación de quedarse quieto, y el movimiento produce borrosidad en la imagen, una causa frecuente de repetición. Por eso el equipo prefiere elementos de apoyo: sacos de arena sobre las patas, una canaleta de espuma bajo el tronco y cinta, según indique el equipo. Mantienen al animal en su sitio sin que nadie quede junto al haz de rayos X. Si está agitado o con dolor, el veterinario decide sobre sedación y sujeción. Bajo supervisión, el estudiante avisa al equipo y tranquiliza al tutor, sin prometer nunca un buen resultado.",
        "keyPoints": [
          "Elementos de apoyo en lugar de manos: el animal queda quieto sin nadie cerca del haz.",
          "La sedación y la sujeción son decisiones del veterinario.",
          "El estudiante avisa al equipo y tranquiliza al tutor sin prometer resultados."
        ]
      },
      "interaction:rtg-2026:m31:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En M04 aprendiste cuándo alguien puede permanecer en la sala durante una exposición. ¿Cuál era la condición?",
        "help": "Piensa en quién es realmente necesario en la sala durante una exposición.",
        "feedback": {
          "correct": "Exacto: solo permanecen en la sala quienes son necesarios para el examen.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En M04 aprendiste cuándo alguien puede permanecer en la sala durante una exposición. ¿Cuál era la condición?",
        "options": {
          "option:rtg-2026:m31:aula-01:i1:a": {
            "label": "Cuando la persona lo pide y promete quedarse quieta",
            "explanation": "Una promesa no basta: permanecer en la sala solo se permite cuando la persona es necesaria para el examen."
          },
          "option:rtg-2026:m31:aula-01:i1:b": {
            "label": "Cuando no hay otros pacientes esperando en la sala",
            "explanation": "Los otros pacientes no son la regla; la regla es si la presencia de la persona es imprescindible."
          },
          "option:rtg-2026:m31:aula-01:i1:c": {
            "label": "Cuando la persona es imprescindible para el examen",
            "explanation": "Exacto: solo permanecen en la sala quienes son necesarios para el examen."
          },
          "option:rtg-2026:m31:aula-01:i1:d": {
            "label": "Cuando la persona ya se hizo el mismo examen antes",
            "explanation": "Haberse hecho el examen antes no convierte a alguien en imprescindible para esta exposición."
          }
        }
      },
      "interaction:rtg-2026:m31:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: Para mantener las manos fuera del haz, el equipo colocó elementos de apoyo alrededor del perro. Toca el apoyo que sostiene su tronco de lado.",
        "help": "Busca lo que toca el cuerpo del perro y no es una persona.",
        "feedback": {
          "correct": "Bien: la canaleta de espuma sostiene el tronco para que nadie tenga que quedarse junto al haz.",
          "incorrect": "Eso no es un elemento de apoyo: busca lo que está bajo el tronco del perro en lugar de una mano."
        },
        "prompt": "Para mantener las manos fuera del haz, el equipo colocó elementos de apoyo alrededor del perro. Toca el apoyo que sostiene su tronco de lado.",
        "regions": {
          "region:rtg-2026:m31:aula-01:i2:1": "Persona sin delantal junto a la mesa",
          "region:rtg-2026:m31:aula-01:i2:2": "Manos de la persona con delantal",
          "region:rtg-2026:m31:aula-01:i2:3": "Canaleta de espuma",
          "region:rtg-2026:m31:aula-01:i2:4": "Tubo de rayos X"
        }
      },
      "interaction:rtg-2026:m31:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: La Sra. Vera es la tutora de Thor y está inquieta en la puerta de la sala. Conduce la conversación sin prometer nada que decida el equipo.",
        "help": "¿Quién decide cómo se mantiene quieto el animal y qué puede prometer un estudiante?",
        "feedback": {
          "correct": "Bien manejado: tranquilizaste a la tutora, dejaste la sujeción al veterinario y no prometiste resultados.",
          "incorrect": "Revisa la conversación: la sujeción y la sedación corresponden al veterinario, y los estudiantes no prometen resultados a los tutores."
        },
        "prompt": "La Sra. Vera es la tutora de Thor y está inquieta en la puerta de la sala. Conduce la conversación sin prometer nada que decida el equipo.",
        "name": "Sra. Vera",
        "turns": {
          "turn:rtg-2026:m31:aula-01:i3:1": {
            "line": "¿Puedo quedarme sujetando a Thor? Conmigo está mucho más tranquilo.",
            "options": {
              "option:rtg-2026:m31:aula-01:i3:1a": {
                "label": "Claro, puede quedarse junto a él todo el tiempo, incluso sin delantal.",
                "reply": "Entonces me quedo bien cerca de él, sin problema."
              },
              "option:rtg-2026:m31:aula-01:i3:1b": {
                "label": "Entiendo. El veterinario decide cómo se sujeta; avisaré al equipo.",
                "reply": "De acuerdo. ¿Espero donde me indiquen?"
              },
              "option:rtg-2026:m31:aula-01:i3:1c": {
                "label": "No, aquí solo va a estorbar. Por favor, espere afuera de una vez.",
                "reply": "Vaya, yo solo quería ayudar a mi perro."
              }
            }
          },
          "turn:rtg-2026:m31:aula-01:i3:2": {
            "line": "¿Me puede garantizar que la imagen saldrá bien al primer intento?",
            "options": {
              "option:rtg-2026:m31:aula-01:i3:2a": {
                "label": "Se lo garantizo, este equipo casi nunca falla, no se preocupe en absoluto.",
                "reply": "Qué alivio, entonces puedo quedarme tranquila."
              },
              "option:rtg-2026:m31:aula-01:i3:2b": {
                "label": "Eso no me corresponde, por favor pregúntele a otra persona de la clínica.",
                "reply": "Entonces, ¿con quién debo hablar?"
              },
              "option:rtg-2026:m31:aula-01:i3:2c": {
                "label": "No puedo prometer resultados; el equipo hará lo posible y la orientará.",
                "reply": "Está bien, solo quería entender cómo funciona."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m31:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre la radiografía veterinaria.",
        "help": "En cada afirmación, pregúntate: ¿de quién es esta decisión?",
        "feedback": {
          "correct": "Separaste con claridad qué hacen los elementos de apoyo de las funciones del veterinario y del estudiante.",
          "incorrect": "Vuelve a leer el concepto: los elementos de apoyo sujetan al animal, el veterinario decide la sedación y nunca se prometen resultados."
        },
        "prompt": "Evalúa cada afirmación sobre la radiografía veterinaria.",
        "statements": {
          "statement:rtg-2026:m31:aula-01:i4:1": {
            "text": "Los elementos de apoyo mantienen quieto al animal sin dejar a una persona cerca del haz.",
            "explanation": "Verdadero: los sacos de arena y la canaleta de espuma mantienen la posición sin que nadie se acerque al haz."
          },
          "statement:rtg-2026:m31:aula-01:i4:2": {
            "text": "El estudiante decide si un animal agitado debe recibir sedación.",
            "explanation": "Falso: la sedación es decisión del veterinario; el estudiante avisa al equipo sobre la agitación."
          },
          "statement:rtg-2026:m31:aula-01:i4:3": {
            "text": "Tras una imagen borrosa, el estudiante garantiza al tutor que la siguiente saldrá nítida.",
            "explanation": "Falso: los estudiantes nunca prometen resultados; el equipo veterinario orienta al tutor."
          }
        }
      },
      "interaction:rtg-2026:m31:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: Llega una gata asustada para una radiografía. Selecciona todo lo que corresponde a tu papel como estudiante.",
        "help": "¿Qué es decisión del veterinario y qué es ayuda supervisada?",
        "feedback": {
          "correct": "Seleccionaste lo que corresponde al papel del estudiante y dejaste fuera las decisiones clínicas y las promesas.",
          "incorrect": "Revisa de nuevo: el estudiante avisa al equipo y ayuda con los elementos de apoyo, dejando fuera sedación y promesas."
        },
        "prompt": "Llega una gata asustada para una radiografía. Selecciona todo lo que corresponde a tu papel como estudiante.",
        "options": {
          "option:rtg-2026:m31:aula-01:i5:a": {
            "label": "Decidir si debe recibir un sedante",
            "explanation": "La sedación es decisión del veterinario; un estudiante nunca decide ni ofrece medicación."
          },
          "option:rtg-2026:m31:aula-01:i5:b": {
            "label": "Avisar al veterinario que está agitada",
            "explanation": "Avisar al equipo es tu papel para que el veterinario decida cómo manejar a la gata."
          },
          "option:rtg-2026:m31:aula-01:i5:c": {
            "label": "Prometer al tutor que la gata estará bien",
            "explanation": "Un estudiante no promete resultados ni estado clínico al tutor."
          },
          "option:rtg-2026:m31:aula-01:i5:d": {
            "label": "Ayudar con los elementos de apoyo indicados",
            "explanation": "Los elementos de apoyo mantienen a la gata en su lugar; ayudas a colocarlos bajo supervisión del equipo."
          }
        }
      },
      "step:rtg-2026:m31:aula-01:fecho": {
        "kind": "presentation",
        "title": "Ya sabes qué cambia con un animal",
        "body": "Ahora puedes señalar los elementos de apoyo que reemplazan las manos, reconocer que la sedación y la sujeción corresponden al veterinario y hablar con los tutores sin prometer resultados.",
        "dialogue": {
          "lines": [
            {
              "text": "Con un animal, los elementos de apoyo van antes que las manos. Y quien decide es el veterinario."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m31:aula-02": {
      "step:rtg-2026:m31:aula-02:abertura": {
        "kind": "presentation",
        "title": "Proteger a quien sujeta al animal",
        "body": "Hoy aprenderás a explicar quién puede quedarse cerca de un animal durante la exposición y cómo se protege esa persona.",
        "dialogue": {
          "setting": "Sala de radiografía veterinaria",
          "lines": [
            {
              "text": "Thor ya tiene elementos de apoyo, pero la Sra. Vera quiere quedarse junto a él. ¿Puede hacerlo?"
            },
            {
              "text": "Solo se quedan las personas necesarias. Y si alguien debe sujetar, el servicio lo designa y lo protege."
            },
            {
              "text": "Mira toda la sala: ¿quién está cerca del haz, quién está lejos y quién lleva delantal plomado?"
            }
          ]
        }
      },
      "step:rtg-2026:m31:aula-02:conceito": {
        "kind": "presentation",
        "title": "Quién sujeta y cómo se protege",
        "body": "Primero se intenta la imagen sin manos, con elementos de apoyo y, si el veterinario lo decide, sedación. Si aun así alguien debe sujetar al animal, el servicio designa quién puede quedarse y qué protección usa. Quien sujeta lleva delantal plomado y guantes plomados, y mantiene manos y cuerpo fuera del haz útil. Nadie sostiene el chasis con la mano, ni siquiera con guantes. Quien no es necesario para la exposición, como el tutor cuando los apoyos bastan, espera fuera de la sala, lejos de la radiación dispersa. Ante cualquier duda, detente y llama al equipo.",
        "keyPoints": [
          "Elementos de apoyo primero; el servicio decide quién puede quedarse y sujetar.",
          "Quien sujeta usa delantal y guantes plomados y mantiene manos y cuerpo fuera del haz útil.",
          "Quien no es necesario espera fuera de la sala, lejos de la radiación dispersa."
        ]
      },
      "interaction:rtg-2026:m31:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior, ¿qué usa el equipo para mantener quieto al animal sin una persona junto al haz?",
        "help": "Recuerda qué mantiene a Thor en su sitio sin usar manos.",
        "feedback": {
          "correct": "Exacto: los elementos de apoyo mantienen quieto al animal sin dejar a nadie junto al haz.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior, ¿qué usa el equipo para mantener quieto al animal sin una persona junto al haz?",
        "options": {
          "option:rtg-2026:m31:aula-02:i1:a": {
            "label": "Al tutor sujetándolo muy de cerca",
            "explanation": "Mantener al tutor cerca del haz es justo lo que evitan los elementos de apoyo."
          },
          "option:rtg-2026:m31:aula-02:i1:b": {
            "label": "Elementos de apoyo como sacos de arena y canaletas",
            "explanation": "Exacto: los elementos de apoyo mantienen quieto al animal sin dejar a nadie junto al haz."
          },
          "option:rtg-2026:m31:aula-02:i1:c": {
            "label": "Un sedante elegido solo por el estudiante",
            "explanation": "La sedación es siempre decisión del veterinario, nunca del estudiante."
          },
          "option:rtg-2026:m31:aula-02:i1:d": {
            "label": "Un compañero sin protección por un momento breve",
            "explanation": "Los elementos de apoyo existen para evitar exponer a nadie sin protección cerca del haz."
          }
        }
      },
      "interaction:rtg-2026:m31:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: Dos personas en esta escena no llevan delantal plomado. Toca a la que está más expuesta a la radiación dispersa.",
        "help": "Compara qué tan lejos del animal está cada persona sin delantal.",
        "feedback": {
          "correct": "Correcto: estar justo junto a la mesa sin delantal expone a esa persona a la radiación dispersa, mientras quien está en la puerta queda más lejos del animal.",
          "incorrect": "Esa región no es la más expuesta: busca a la persona sin delantal que está más cerca del animal."
        },
        "prompt": "Dos personas en esta escena no llevan delantal plomado. Toca a la que está más expuesta a la radiación dispersa.",
        "regions": {
          "region:rtg-2026:m31:aula-02:i2:1": "Persona sin delantal junto a la puerta",
          "region:rtg-2026:m31:aula-02:i2:2": "Persona sin delantal junto a la mesa",
          "region:rtg-2026:m31:aula-02:i2:3": "Manos de la persona con delantal",
          "region:rtg-2026:m31:aula-02:i2:4": "Canaleta de espuma"
        }
      },
      "interaction:rtg-2026:m31:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica a cada persona según las reglas de esta lección para sujetar a un animal.",
        "help": "Revisa cada caso: ¿es necesario, está protegido y queda fuera del haz?",
        "feedback": {
          "correct": "Aplicaste todas las condiciones: designado por el servicio, protegido y con manos y cuerpo fuera del haz útil.",
          "incorrect": "Revisa las reglas: quien sujeta debe ser necesario, designado, usar delantal y guantes plomados, y mantener las manos lejos del chasis y del haz."
        },
        "prompt": "Clasifica a cada persona según las reglas de esta lección para sujetar a un animal.",
        "categories": {
          "group:rtg-2026:m31:aula-02:i3:a": "Puede sujetar",
          "group:rtg-2026:m31:aula-02:i3:b": "No debe sujetar"
        },
        "items": {
          "item:rtg-2026:m31:aula-02:i3:3": "Tutor cuando los elementos de apoyo son suficientes",
          "item:rtg-2026:m31:aula-02:i3:1": "Compañero designado con delantal y guantes plomados",
          "item:rtg-2026:m31:aula-02:i3:2": "Compañero sin delantal ni guantes plomados",
          "item:rtg-2026:m31:aula-02:i3:4": "Compañero con guantes sosteniendo el chasis con la mano",
          "item:rtg-2026:m31:aula-02:i3:5": "Compañero designado y protegido, con manos fuera del haz"
        }
      },
      "interaction:rtg-2026:m31:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la frase con palabras del banco.",
        "help": "¿Qué protege las manos y dónde debe quedar el cuerpo respecto al haz?",
        "feedback": {
          "correct": "Correcto: delantal y guantes, con manos y cuerpo fuera del haz útil.",
          "incorrect": "Piensa en la protección de las manos y la posición del cuerpo: ninguna parte del cuerpo puede entrar en el haz útil."
        },
        "prompt": "Completa la frase con palabras del banco.",
        "segments": [
          "Quien deba sujetar al animal usa delantal y ",
          " y mantiene manos y cuerpo ",
          " del haz útil."
        ],
        "tokens": {
          "token:rtg-2026:m31:aula-02:i4:5": "cerca",
          "token:rtg-2026:m31:aula-02:i4:4": "dentro",
          "token:rtg-2026:m31:aula-02:i4:1": "guantes",
          "token:rtg-2026:m31:aula-02:i4:2": "fuera",
          "token:rtg-2026:m31:aula-02:i4:3": "gafas"
        }
      },
      "interaction:rtg-2026:m31:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Van a radiografiar a una gata asustada y la tutora se ofrece a ayudar. Evalúa cada afirmación.",
        "help": "Pregúntate en cada frase: ¿alguien entra en el haz o permanece cerca sin necesidad?",
        "feedback": {
          "correct": "Aplicaste las reglas de seguridad de la sujeción a un nuevo caso veterinario.",
          "incorrect": "Revisa la lección: los apoyos van primero, quienes no son necesarios salen y ninguna parte del cuerpo entra en el haz útil."
        },
        "prompt": "Van a radiografiar a una gata asustada y la tutora se ofrece a ayudar. Evalúa cada afirmación.",
        "statements": {
          "statement:rtg-2026:m31:aula-02:i5:1": {
            "text": "Los elementos de apoyo van primero, y el veterinario decide sobre la sedación.",
            "explanation": "Verdadero: los elementos de apoyo van primero y la sedación corresponde al veterinario."
          },
          "statement:rtg-2026:m31:aula-02:i5:2": {
            "text": "La tutora puede quedarse junto a la mesa durante la exposición si promete no moverse.",
            "explanation": "Falso: quien no es necesario para el examen espera fuera de la sala, lejos de la radiación dispersa."
          },
          "statement:rtg-2026:m31:aula-02:i5:3": {
            "text": "Si alguien debe sujetar a la gata, sus manos y su cuerpo quedan fuera del haz útil.",
            "explanation": "Verdadero: ninguna parte del cuerpo de quien sujeta entra jamás en el haz útil."
          },
          "statement:rtg-2026:m31:aula-02:i5:4": {
            "text": "Quien sujeta puede sostener el chasis con la mano si lleva guantes plomados.",
            "explanation": "Falso: nadie sostiene el chasis con la mano, ni siquiera con guantes plomados."
          }
        }
      },
      "step:rtg-2026:m31:aula-02:fecho": {
        "kind": "presentation",
        "title": "Ya sabes quién sujeta y quién sale",
        "body": "Ahora puedes explicar quién puede sujetar a un animal, cómo se protege esa persona y dónde espera el tutor.",
        "dialogue": {
          "lines": [
            {
              "text": "Apoyos primero, manos solo si hace falta. Y las manos siempre fuera del haz."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m31:aula-03": {
      "step:rtg-2026:m31:aula-03:abertura": {
        "kind": "presentation",
        "title": "La cadena de custodia",
        "body": "Hoy aprenderás a ordenar los eslabones que mantienen la trazabilidad de un material y a rotular cada uno en el diagrama.",
        "dialogue": {
          "setting": "Servicio de imagen, caso forense simulado",
          "lines": [
            {
              "text": "Acaba de llegar un objeto sellado del equipo forense para radiografiar. Antes de abrir nada, revisa la etiqueta."
            },
            {
              "text": "¿Por qué tanta formalidad? Es solo una radiografía."
            },
            {
              "text": "La imagen solo sirve si podemos demostrar por dónde pasó el objeto: quién lo manipuló y cuándo."
            }
          ]
        }
      },
      "step:rtg-2026:m31:aula-03:conceito": {
        "kind": "presentation",
        "title": "Rastrear por dónde pasó el material",
        "body": "En casos forenses, una imagen puede convertirse en evidencia, y solo es válida si se demuestra por dónde pasó el material. La cadena de custodia es el registro continuo de quién tuvo el objeto, cuándo y para qué, con firma de quien recibe en cada traspaso. En la secuencia de esta lección: el objeto llega sellado y etiquetado; quien recibe firma la entrega; se adquiere la imagen; se registra cada acción; y el objeto y la imagen original se guardan en un armario cerrado con llave y acceso restringido. Un eslabón faltante pone todo en duda. El servicio define los detalles.",
        "keyPoints": [
          "Cadena de custodia: registro continuo de quién tuvo el material.",
          "En este diagrama: sello, entrega firmada, imagen, registro y guarda bajo llave.",
          "Sello roto o eslabón faltante: detente y avisa al equipo."
        ]
      },
      "interaction:rtg-2026:m31:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior, ¿cuál era la regla sobre el chasis durante la exposición?",
        "help": "Recuerda la regla sobre las manos y el chasis.",
        "feedback": {
          "correct": "Exacto: las manos nunca sostienen el chasis durante una exposición.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior, ¿cuál era la regla sobre el chasis durante la exposición?",
        "options": {
          "option:rtg-2026:m31:aula-03:i1:a": {
            "label": "Puede sostenerse con la mano si se usan guantes",
            "explanation": "Ni siquiera con guantes: nadie sostiene el chasis con la mano."
          },
          "option:rtg-2026:m31:aula-03:i1:b": {
            "label": "Solo el tutor puede sostenerlo con el brazo extendido",
            "explanation": "El tutor espera afuera; nadie sostiene el chasis con la mano."
          },
          "option:rtg-2026:m31:aula-03:i1:c": {
            "label": "Nadie lo sostiene con la mano, ni siquiera con guantes",
            "explanation": "Exacto: las manos nunca sostienen el chasis durante una exposición."
          },
          "option:rtg-2026:m31:aula-03:i1:d": {
            "label": "El estudiante debe sostenerlo si lleva delantal",
            "explanation": "Los estudiantes tampoco sostienen nunca el chasis con la mano."
          }
        }
      },
      "interaction:rtg-2026:m31:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Rotula los cinco eslabones de la cadena de custodia tocando una tarjeta y su punto correspondiente.",
        "help": "Empieza por lo que llega sellado y termina por lo que queda bajo llave.",
        "feedback": {
          "correct": "Correcto: cinco eslabones, desde el envase sellado hasta el armario cerrado con llave, dejando constancia de quién tuvo el material.",
          "incorrect": "Al menos un eslabón está fuera de lugar: revisa qué registra cada bloque en el recorrido del material."
        },
        "prompt": "Rotula los cinco eslabones de la cadena de custodia tocando una tarjeta y su punto correspondiente.",
        "points": {
          "point:rtg-2026:m31:aula-03:i2:1": "arriba a la izquierda, la caja cerrada",
          "point:rtg-2026:m31:aula-03:i2:2": "arriba al centro, las dos manos estrechadas",
          "point:rtg-2026:m31:aula-03:i2:3": "arriba a la derecha, el marco ámbar con una línea",
          "point:rtg-2026:m31:aula-03:i2:4": "abajo a la derecha, el cuaderno con un bolígrafo",
          "point:rtg-2026:m31:aula-03:i2:5": "abajo al centro, la carpeta con un candado"
        },
        "labels": {
          "label:rtg-2026:m31:aula-03:i2:5": "Armario cerrado con llave",
          "label:rtg-2026:m31:aula-03:i2:4": "Libro de registro",
          "label:rtg-2026:m31:aula-03:i2:1": "Envase sellado",
          "label:rtg-2026:m31:aula-03:i2:6": "Conclusión del caso",
          "label:rtg-2026:m31:aula-03:i2:3": "Adquisición de la imagen",
          "label:rtg-2026:m31:aula-03:i2:2": "Entrega firmada"
        }
      },
      "interaction:rtg-2026:m31:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los eslabones de la cadena de custodia en la secuencia enseñada en esta lección.",
        "help": "¿Qué debe ocurrir antes de adquirir la imagen y qué viene justo después?",
        "feedback": {
          "correct": "Correcto: desde el sello hasta la guarda bajo llave, cada paso deja constancia del recorrido del material.",
          "incorrect": "Revisa la secuencia de la lección: llega el objeto, se firma la entrega, se adquiere la imagen, se registran las acciones y se guarda todo bajo llave."
        },
        "prompt": "Ordena los eslabones de la cadena de custodia en la secuencia enseñada en esta lección.",
        "items": {
          "item:rtg-2026:m31:aula-03:i3:1": "El objeto llega sellado y con etiqueta",
          "item:rtg-2026:m31:aula-03:i3:2": "Quien recibe firma la entrega",
          "item:rtg-2026:m31:aula-03:i3:4": "Se registra lo que se hizo",
          "item:rtg-2026:m31:aula-03:i3:5": "El material y la imagen se guardan bajo llave",
          "item:rtg-2026:m31:aula-03:i3:3": "Se adquiere la imagen"
        }
      },
      "interaction:rtg-2026:m31:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre la cadena de custodia.",
        "help": "En cada afirmación, pregúntate: ¿esto preserva o borra el rastro del material?",
        "feedback": {
          "correct": "Distinguiste lo que preserva la trazabilidad de lo que la rompe.",
          "incorrect": "Revisa la lección: registro continuo, imagen original sin alteraciones y acceso restringido."
        },
        "prompt": "Evalúa cada afirmación sobre la cadena de custodia.",
        "statements": {
          "statement:rtg-2026:m31:aula-03:i4:1": {
            "text": "La cadena de custodia registra quién tuvo el material, cuándo y con qué finalidad.",
            "explanation": "Verdadero: es el registro continuo de quién tuvo el material, cuándo y para qué."
          },
          "statement:rtg-2026:m31:aula-03:i4:2": {
            "text": "Un sello roto sin anotación puede arreglarse para continuar el examen.",
            "explanation": "Falso: un sello roto sin registro compromete la trazabilidad; detente y avisa al equipo."
          },
          "statement:rtg-2026:m31:aula-03:i4:3": {
            "text": "La imagen original debe conservarse sin alteraciones.",
            "explanation": "Verdadero: el original permanece intacto y cualquier trabajo se hace sobre una copia."
          },
          "statement:rtg-2026:m31:aula-03:i4:4": {
            "text": "Basta con guardar la imagen, sin importar quién tenga acceso a abrirla.",
            "explanation": "Falso: el acceso tanto a la imagen como al material debe restringirse al personal autorizado."
          }
        }
      },
      "interaction:rtg-2026:m31:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Caio recibió un objeto con la etiqueta suelta. Ayúdalo a decidir qué hacer.",
        "help": "¿Qué mantiene visible el recorrido del material de principio a fin?",
        "feedback": {
          "correct": "Bien hecho: una etiqueta suelta se documenta y se informa, y toda entrega queda registrada.",
          "incorrect": "Revisa la lección: los estudiantes no reparan sellos ni etiquetas, y cada entrega se anota en el libro de registro."
        },
        "prompt": "Caio recibió un objeto con la etiqueta suelta. Ayúdalo a decidir qué hacer.",
        "turns": {
          "turn:rtg-2026:m31:aula-03:i5:1": {
            "line": "La etiqueta de este objeto se despegó, aunque el sello parece intacto. ¿La vuelvo a pegar y sigo?",
            "options": {
              "option:rtg-2026:m31:aula-03:i5:1a": {
                "label": "Vuelve a pegar la etiqueta y continúa, ya que el sello sigue intacto.",
                "reply": "De acuerdo, entonces la pego de nuevo y empiezo el examen."
              },
              "option:rtg-2026:m31:aula-03:i5:1b": {
                "label": "No la toques: registra lo que ves y llama al equipo forense.",
                "reply": "Entendido, lo registro y llamo al equipo."
              },
              "option:rtg-2026:m31:aula-03:i5:1c": {
                "label": "Tira la etiqueta suelta y escribe una nueva con lo que recuerdes.",
                "reply": "De acuerdo, entonces escribo una nueva de memoria."
              }
            }
          },
          "turn:rtg-2026:m31:aula-03:i5:2": {
            "line": "El equipo forense vino a retirar la imagen. ¿Qué debo hacer antes de entregarla?",
            "options": {
              "option:rtg-2026:m31:aula-03:i5:2a": {
                "label": "Registra la entrega: quién la recibe, cuándo y qué se lleva.",
                "reply": "Lo anoto ahora antes de entregarla."
              },
              "option:rtg-2026:m31:aula-03:i5:2b": {
                "label": "Entrégala ahora y anótalo después, si te queda algo de tiempo libre.",
                "reply": "Entonces la entrego y la registro más tarde."
              },
              "option:rtg-2026:m31:aula-03:i5:2c": {
                "label": "Entrégala sin registrarla, porque el equipo ya sabe perfectamente quién es.",
                "reply": "De acuerdo, la entrego sin anotar nada."
              }
            }
          }
        }
      },
      "step:rtg-2026:m31:aula-03:fecho": {
        "kind": "presentation",
        "title": "Ya sabes seguir el rastro del material",
        "body": "Ahora puedes rotular y ordenar los eslabones que mantienen la trazabilidad de un material, y sabes detenerte y avisar al equipo si algún eslabón falla.",
        "dialogue": {
          "lines": [
            {
              "text": "Sello, firma, imagen, registro y guarda bajo llave: ningún eslabón desaparece sin constancia."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m31:aula-04": {
      "step:rtg-2026:m31:aula-04:abertura": {
        "kind": "presentation",
        "title": "Imagen forense: registrar sin interpretar",
        "body": "Hoy aprenderás a separar lo que registra quien adquiere la imagen de lo que concluye el equipo forense.",
        "dialogue": {
          "setting": "Servicio de imagen, caso forense simulado",
          "lines": [
            {
              "text": "Apareció la imagen del objeto y se ve una grieta. ¿Puedo decirle al agente que parece un golpe?"
            },
            {
              "text": "Detente ahí. Viste una imagen; decir qué causó esa marca es tarea de otra persona."
            },
            {
              "text": "Hoy: ¿qué registras y preservas tú, y qué queda a cargo del equipo forense?"
            }
          ]
        }
      },
      "step:rtg-2026:m31:aula-04:conceito": {
        "kind": "presentation",
        "title": "Registrar y preservar, sin concluir",
        "body": "Quien adquiere la imagen registra y preserva: anota la fecha, la hora, quién entregó el material y qué se hizo, y guarda el original sin alteraciones. No interpreta ni concluye sobre la causa, quién fue responsable o la antigüedad de lo que ve. Las conclusiones corresponden al equipo forense a cargo de la investigación, que combina esta imagen con otros hallazgos. Si alguien pregunta qué muestra la imagen, el estudiante responde que el registro pasa al equipo y no comenta hallazgos. Preservar la imagen permite que el equipo la revise después.",
        "keyPoints": [
          "Quien adquiere registra y preserva; nunca interpreta.",
          "La causa, la autoría y la antigüedad de un hallazgo son conclusiones del equipo forense.",
          "Si preguntan qué muestra la imagen: el registro pasa al equipo."
        ]
      },
      "interaction:rtg-2026:m31:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior, ¿qué eslabón viene justo antes de adquirir la imagen?",
        "help": "Sigue los eslabones desde el sello hasta la imagen.",
        "feedback": {
          "correct": "Exacto: la entrega firmada ocurre justo antes de adquirir la imagen.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior, ¿qué eslabón viene justo antes de adquirir la imagen?",
        "options": {
          "option:rtg-2026:m31:aula-04:i1:a": {
            "label": "Registrar lo que se hizo",
            "explanation": "Registrar lo realizado viene después de la adquisición."
          },
          "option:rtg-2026:m31:aula-04:i1:b": {
            "label": "Guardar en el armario cerrado con llave",
            "explanation": "La guarda bajo llave es el último eslabón de la cadena."
          },
          "option:rtg-2026:m31:aula-04:i1:c": {
            "label": "Devolver el objeto al equipo",
            "explanation": "Devolver el objeto no es un eslabón previo a la adquisición."
          },
          "option:rtg-2026:m31:aula-04:i1:d": {
            "label": "La entrega firmada por quien recibe",
            "explanation": "Exacto: la entrega firmada ocurre justo antes de adquirir la imagen."
          }
        }
      },
      "interaction:rtg-2026:m31:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: Toca los dos pasos posteriores a la adquisición: donde registras lo que se hizo y donde guardas el resultado.",
        "help": "¿Qué pasos suceden después de que la imagen ya existe?",
        "feedback": {
          "correct": "Correcto: el libro de registro y el armario cerrado con llave son donde se anota lo realizado y se resguarda el resultado.",
          "incorrect": "Ese paso ocurre antes o durante la adquisición: busca lo que deja registro escrito y resguardo seguro después."
        },
        "prompt": "Toca los dos pasos posteriores a la adquisición: donde registras lo que se hizo y donde guardas el resultado.",
        "regions": {
          "region:rtg-2026:m31:aula-04:i2:1": "Envase sellado",
          "region:rtg-2026:m31:aula-04:i2:2": "Libro de registro",
          "region:rtg-2026:m31:aula-04:i2:3": "Adquisición de la imagen",
          "region:rtg-2026:m31:aula-04:i2:4": "Armario cerrado con llave",
          "region:rtg-2026:m31:aula-04:i2:5": "Entrega firmada"
        }
      },
      "interaction:rtg-2026:m31:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre la adquisición de una imagen forense.",
        "help": "En cada afirmación, pregúntate: ¿esto es registrar o concluir?",
        "feedback": {
          "correct": "Separaste registrar de concluir.",
          "incorrect": "Vuelve a leer el concepto: quien adquiere registra y preserva, y las conclusiones corresponden al equipo forense."
        },
        "prompt": "Evalúa cada afirmación sobre la adquisición de una imagen forense.",
        "statements": {
          "statement:rtg-2026:m31:aula-04:i3:1": {
            "text": "Quien adquiere la imagen anota la fecha, la hora y quién entregó el material.",
            "explanation": "Verdadero: esos datos forman parte del registro de adquisición."
          },
          "statement:rtg-2026:m31:aula-04:i3:2": {
            "text": "Si la imagen muestra una grieta, el estudiante le dice al agente qué la causó.",
            "explanation": "Falso: determinar la causa es una conclusión del equipo forense, no de quien adquiere."
          },
          "statement:rtg-2026:m31:aula-04:i3:3": {
            "text": "El estudiante puede retocar la imagen original para que el hallazgo se vea mejor.",
            "explanation": "Falso: el original permanece intacto; cualquier ajuste se realiza solo en una copia."
          },
          "statement:rtg-2026:m31:aula-04:i3:4": {
            "text": "Concluir qué significa la imagen para el caso corresponde al equipo forense.",
            "explanation": "Verdadero: quien adquiere registra y preserva, mientras el equipo forense concluye."
          }
        }
      },
      "interaction:rtg-2026:m31:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada tarea en el grupo correcto.",
        "help": "¿Quién anota y preserva, y quién saca conclusiones?",
        "feedback": {
          "correct": "Separaste lo que se registra y preserva de lo que se concluye.",
          "incorrect": "Pregúntate en cada tarea: ¿anota y guarda, o saca una conclusión de lo que muestra la imagen?"
        },
        "prompt": "Clasifica cada tarea en el grupo correcto.",
        "categories": {
          "group:rtg-2026:m31:aula-04:i4:a": "Quien adquiere",
          "group:rtg-2026:m31:aula-04:i4:b": "Equipo forense"
        },
        "items": {
          "item:rtg-2026:m31:aula-04:i4:3": "Indicar qué causó la marca en el objeto",
          "item:rtg-2026:m31:aula-04:i4:5": "Entregar el registro a los investigadores a cargo",
          "item:rtg-2026:m31:aula-04:i4:2": "Guardar la imagen original sin alterarla",
          "item:rtg-2026:m31:aula-04:i4:4": "Determinar a quién pertenece el objeto",
          "item:rtg-2026:m31:aula-04:i4:1": "Anotar la hora exacta en que se tomó la imagen"
        }
      },
      "interaction:rtg-2026:m31:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Alguien del equipo de investigación pregunta a Duda qué muestra la imagen. Ayúdala a responder.",
        "help": "¿Qué puede decir quien adquiere la imagen y cómo se documenta una entrega?",
        "feedback": {
          "correct": "Bien hecho: registraste sin concluir y la entrega de una copia pasó por autorización y registro del equipo.",
          "incorrect": "Revisa la lección: los estudiantes no comentan hallazgos y toda entrega debe autorizarse y registrarse."
        },
        "prompt": "Alguien del equipo de investigación pregunta a Duda qué muestra la imagen. Ayúdala a responder.",
        "turns": {
          "turn:rtg-2026:m31:aula-04:i5:1": {
            "line": "Quiere saber si la marca de la pieza es antigua o reciente. ¿Le digo lo que me parece?",
            "options": {
              "option:rtg-2026:m31:aula-04:i5:1a": {
                "label": "Dile tu primera impresión, solo quiere hacerse una idea general del caso.",
                "reply": "De acuerdo, entonces le diré lo que me parece."
              },
              "option:rtg-2026:m31:aula-04:i5:1b": {
                "label": "Dile que tú registras y que las conclusiones son del equipo forense.",
                "reply": "Entendido, le avisaré que las conclusiones las da el equipo."
              },
              "option:rtg-2026:m31:aula-04:i5:1c": {
                "label": "Dile que depende del contraste de la imagen y solicita otra exposición hoy.",
                "reply": "De acuerdo, entonces le solicitaré otro examen."
              }
            }
          },
          "turn:rtg-2026:m31:aula-04:i5:2": {
            "line": "Ahora pidió una copia de la imagen para llevársela.",
            "options": {
              "option:rtg-2026:m31:aula-04:i5:2a": {
                "label": "Dásela sin más, al fin y al cabo es solo un archivo de imagen.",
                "reply": "Entonces la copio y se la entrego ahora."
              },
              "option:rtg-2026:m31:aula-04:i5:2b": {
                "label": "Edita la copia para que se vea más nítida antes de entregársela.",
                "reply": "Entonces ajusto la copia antes de dársela."
              },
              "option:rtg-2026:m31:aula-04:i5:2c": {
                "label": "Pide primero que el equipo autorice y registre la entrega.",
                "reply": "De acuerdo, consultaré con el equipo y registraré la entrega."
              }
            }
          }
        }
      },
      "step:rtg-2026:m31:aula-04:fecho": {
        "kind": "presentation",
        "title": "Registras y dejas las conclusiones al equipo",
        "body": "Ahora puedes separar lo que registra y preserva quien adquiere la imagen de lo que concluye el equipo forense, y responder sin comentar hallazgos.",
        "dialogue": {
          "lines": [
            {
              "text": "Tu parte es registrar con precisión y preservar el original. Las conclusiones corresponden al equipo forense."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m31:aula-05": {
      "step:rtg-2026:m31:aula-05:abertura": {
        "kind": "presentation",
        "title": "Imagen en investigación",
        "body": "Hoy aprenderás a seguir el recorrido de un estudio, desde el protocolo aprobado hasta los datos anonimizados.",
        "dialogue": {
          "setting": "Centro de investigación en imagen",
          "lines": [
            {
              "text": "Hoy viene un voluntario de un estudio. El equipo es el mismo que usamos en la rutina, ¿verdad?"
            },
            {
              "text": "El equipo es el mismo. Lo que cambia es todo lo que ocurre antes y después de la imagen."
            },
            {
              "text": "Sigue el recorrido: ¿qué debe estar listo antes de que el primer participante entre en la sala?"
            }
          ]
        }
      },
      "step:rtg-2026:m31:aula-05:conceito": {
        "kind": "presentation",
        "title": "El recorrido de un estudio",
        "body": "En investigación, la imagen responde a una pregunta de estudio y el flujo protege al participante. Primero, un comité de ética en investigación aprueba el protocolo, y cualquier cambio vuelve a ese comité. La participación es voluntaria, con consentimiento informado del participante. Solo entonces se adquiere la imagen, siguiendo el protocolo aprobado. En este diagrama, el ojo tachado señala la ficha con datos anonimizados y nombre oculto para proteger la privacidad, y el archivo se guarda bajo llave con acceso restringido. Los estudiantes nunca reclutan ni cambian el protocolo: ante dudas, avisa al equipo investigador.",
        "keyPoints": [
          "Un comité de ética en investigación aprueba el protocolo antes de empezar.",
          "Los participantes otorgan su consentimiento informado de forma voluntaria.",
          "Los estudiantes no reclutan participantes ni modifican el protocolo."
        ]
      },
      "interaction:rtg-2026:m31:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior, ¿qué hace el equipo forense que no hace quien adquiere la imagen?",
        "help": "Recuerda quién saca conclusiones y quién registra y preserva.",
        "feedback": {
          "correct": "Exacto: sacar conclusiones corresponde al equipo forense.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior, ¿qué hace el equipo forense que no hace quien adquiere la imagen?",
        "options": {
          "option:rtg-2026:m31:aula-05:i1:a": {
            "label": "Saca conclusiones sobre el caso",
            "explanation": "Exacto: sacar conclusiones corresponde al equipo forense."
          },
          "option:rtg-2026:m31:aula-05:i1:b": {
            "label": "Anota la hora exacta de la adquisición",
            "explanation": "Anotar la hora forma parte del papel de adquisición."
          },
          "option:rtg-2026:m31:aula-05:i1:c": {
            "label": "Guarda la imagen original sin alteraciones",
            "explanation": "Preservar el original forma parte del papel de adquisición."
          },
          "option:rtg-2026:m31:aula-05:i1:d": {
            "label": "Registra quién entregó el material",
            "explanation": "Registrar la entrega forma parte del papel de adquisición."
          }
        }
      },
      "interaction:rtg-2026:m31:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Rotula los cinco pasos del recorrido de un estudio tocando una tarjeta y su punto correspondiente.",
        "help": "Empieza por lo que debe existir antes de comenzar cualquier imagen.",
        "feedback": {
          "correct": "Correcto: desde la aprobación del comité hasta el archivo cerrado con llave, cada paso protege al participante.",
          "incorrect": "Al menos un paso está en el lugar equivocado: revisa el recorrido desde la aprobación hasta el archivo."
        },
        "prompt": "Rotula los cinco pasos del recorrido de un estudio tocando una tarjeta y su punto correspondiente.",
        "points": {
          "point:rtg-2026:m31:aula-05:i2:1": "arriba a la izquierda, la hoja con una marca",
          "point:rtg-2026:m31:aula-05:i2:2": "arriba al centro, la hoja con un bolígrafo",
          "point:rtg-2026:m31:aula-05:i2:3": "arriba a la derecha, el marco ámbar con una línea",
          "point:rtg-2026:m31:aula-05:i2:4": "abajo a la derecha, el ojo tachado",
          "point:rtg-2026:m31:aula-05:i2:5": "abajo al centro, la carpeta con un candado"
        },
        "labels": {
          "label:rtg-2026:m31:aula-05:i2:6": "Invitación al participante",
          "label:rtg-2026:m31:aula-05:i2:3": "Adquisición de la imagen",
          "label:rtg-2026:m31:aula-05:i2:5": "Archivo cerrado con llave",
          "label:rtg-2026:m31:aula-05:i2:2": "Consentimiento firmado",
          "label:rtg-2026:m31:aula-05:i2:1": "Aprobación del comité",
          "label:rtg-2026:m31:aula-05:i2:4": "Ficha con el nombre oculto"
        }
      },
      "interaction:rtg-2026:m31:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la frase con palabras del banco.",
        "help": "¿Quién aprueba el protocolo y qué otorga el participante?",
        "feedback": {
          "correct": "Correcto: el comité de ética aprueba el protocolo y el participante otorga su consentimiento.",
          "incorrect": "Piensa en quién aprueba el protocolo y qué otorga voluntariamente el participante antes de la imagen."
        },
        "prompt": "Completa la frase con palabras del banco.",
        "segments": [
          "Antes de adquirir cualquier imagen, un ",
          " de ética aprueba el protocolo y el participante da su ",
          " voluntario."
        ],
        "tokens": {
          "token:rtg-2026:m31:aula-05:i3:5": "sorteo",
          "token:rtg-2026:m31:aula-05:i3:2": "consentimiento",
          "token:rtg-2026:m31:aula-05:i3:3": "diagnóstico",
          "token:rtg-2026:m31:aula-05:i3:1": "comité",
          "token:rtg-2026:m31:aula-05:i3:4": "procedimiento"
        }
      },
      "interaction:rtg-2026:m31:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada tarea del estudio en el grupo correcto.",
        "help": "¿Quién toma decisiones sobre el estudio y quién sigue los pasos aprobados?",
        "feedback": {
          "correct": "Separaste lo que decide el equipo de investigación de lo que ejecuta el estudiante.",
          "incorrect": "Pregúntate en cada tarea: ¿decide el diseño del estudio o ejecuta lo que ya fue aprobado?"
        },
        "prompt": "Clasifica cada tarea del estudio en el grupo correcto.",
        "categories": {
          "group:rtg-2026:m31:aula-05:i4:a": "Equipo de investigación",
          "group:rtg-2026:m31:aula-05:i4:b": "Estudiante"
        },
        "items": {
          "item:rtg-2026:m31:aula-05:i4:2": "Enviar un cambio de protocolo al comité de ética",
          "item:rtg-2026:m31:aula-05:i4:3": "Seguir el protocolo aprobado durante la adquisición",
          "item:rtg-2026:m31:aula-05:i4:4": "Avisar cuando surge una duda sobre el estudio",
          "item:rtg-2026:m31:aula-05:i4:1": "Invitar a personas a participar en el estudio"
        }
      },
      "interaction:rtg-2026:m31:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: El Sr. Otavio es voluntario de un estudio y pregunta por sus datos. Conduce la conversación sin salir de tu papel.",
        "help": "¿Qué puede explicar un estudiante y qué pasa al equipo de investigación?",
        "feedback": {
          "correct": "Bien hecho: lo tranquilizaste sin prometer detalles que corresponden al equipo y no reclutaste a nadie.",
          "incorrect": "Revisa la lección: los estudiantes no reclutan, no cambian reglas del estudio y derivan las preguntas al equipo de investigación."
        },
        "prompt": "El Sr. Otavio es voluntario de un estudio y pregunta por sus datos. Conduce la conversación sin salir de tu papel.",
        "name": "Sr. Otavio",
        "turns": {
          "turn:rtg-2026:m31:aula-05:i5:1": {
            "line": "¿Aparecerá mi nombre en los resultados del estudio?",
            "options": {
              "option:rtg-2026:m31:aula-05:i5:1a": {
                "label": "No se preocupe en absoluto, su nombre nunca aparece en ningún registro.",
                "reply": "Ah, entonces no necesito preocuparme por eso."
              },
              "option:rtg-2026:m31:aula-05:i5:1b": {
                "label": "Sí, aparece en absolutamente todas las fichas del estudio sin excepción.",
                "reply": "Vaya, no tenía idea de que aparecería así."
              },
              "option:rtg-2026:m31:aula-05:i5:1c": {
                "label": "El estudio protege su privacidad; el equipo de investigación explica.",
                "reply": "Entiendo. ¿Puedo preguntarles entonces?"
              }
            }
          },
          "turn:rtg-2026:m31:aula-05:i5:2": {
            "line": "¿Puedo participar en otro estudio que vi en el cartel?",
            "options": {
              "option:rtg-2026:m31:aula-05:i5:2a": {
                "label": "Por supuesto, yo mismo puedo inscribirlo en un momento, es muy rápido.",
                "reply": "Estupendo, entonces inscríbame de una vez."
              },
              "option:rtg-2026:m31:aula-05:i5:2b": {
                "label": "El equipo de investigación gestiona la inscripción; les avisaré.",
                "reply": "Muy bien, esperaré a que me contacten."
              },
              "option:rtg-2026:m31:aula-05:i5:2c": {
                "label": "Mejor no, ese otro estudio la verdad es que no vale la pena en absoluto.",
                "reply": "Hmm, en realidad no sé mucho sobre ese otro estudio."
              }
            }
          }
        }
      },
      "step:rtg-2026:m31:aula-05:fecho": {
        "kind": "presentation",
        "title": "Ya sabes seguir el recorrido de un estudio",
        "body": "Ahora puedes seguir un estudio desde el protocolo aprobado hasta el archivo bajo llave, y sabes que reclutar y cambiar protocolos están fuera del papel del estudiante.",
        "dialogue": {
          "lines": [
            {
              "text": "Aprobación del comité y consentimiento primero, imagen después. Y la privacidad llega hasta el final."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m31:aula-06": {
      "step:rtg-2026:m31:aula-06:abertura": {
        "kind": "presentation",
        "title": "Objetos, obras de arte y piezas",
        "body": "Hoy aprenderás a reconocer la radiografía de objetos y la zona restringida a su alrededor.",
        "dialogue": {
          "setting": "Taller de conservación",
          "lines": [
            {
              "text": "¿Radiografiar un cuadro? Pensaba que los rayos X eran solo para hospitales."
            },
            {
              "text": "El principio es el mismo, solo que el paciente es un lienzo. Lo que más cambia es la zona alrededor."
            },
            {
              "text": "Mira la zona de radiografía: ¿quién puede estar dentro cuando se activa el haz?"
            }
          ]
        }
      },
      "step:rtg-2026:m31:aula-06:conceito": {
        "kind": "presentation",
        "title": "Otro objeto, el mismo principio",
        "body": "La radiografía de objetos usa el mismo principio que la del cuerpo: el material más denso absorbe más rayos X y se ve distinto del menos denso. En una pintura, la imagen puede revelar bocetos y capas ocultas bajo la pintura. Como nadie debe recibir radiación innecesaria, la zona alrededor se delimita con cordón de aislamiento y señal de advertencia, y se desaloja antes de exponer. Solo personal entrenado opera el equipo, desde fuera en el panel de control, porque la intensidad cae con la distancia. El estudiante no fija límites ni opera: observa bajo supervisión y avisa si alguien entra.",
        "keyPoints": [
          "Misma técnica, nuevo objeto: el material más denso absorbe más rayos X.",
          "Un cordón de aislamiento y una señal de advertencia marcan la zona, desalojada antes de exponer.",
          "Quien opera queda afuera; el estudiante avisa si alguien entra."
        ]
      },
      "interaction:rtg-2026:m31:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En M13 aprendiste que una sala de radiología intervencionista es zona controlada. ¿Quién puede entrar?",
        "help": "Piensa en la regla sobre quién puede estar presente durante la exposición.",
        "feedback": {
          "correct": "Exacto: en una zona controlada solo entra quien es necesario para el procedimiento.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En M13 aprendiste que una sala de radiología intervencionista es zona controlada. ¿Quién puede entrar?",
        "options": {
          "option:rtg-2026:m31:aula-06:i1:a": {
            "label": "Todo el personal del servicio en ese momento",
            "explanation": "Estar en el servicio no es la regla; el criterio es la necesidad."
          },
          "option:rtg-2026:m31:aula-06:i1:b": {
            "label": "Solo quienes son necesarios para el procedimiento",
            "explanation": "Exacto: en una zona controlada solo entra quien es necesario para el procedimiento."
          },
          "option:rtg-2026:m31:aula-06:i1:c": {
            "label": "Solo el personal con los delantales más nuevos",
            "explanation": "La antigüedad del delantal no decide quién puede entrar."
          },
          "option:rtg-2026:m31:aula-06:i1:d": {
            "label": "Quien llegue primero a la puerta",
            "explanation": "Llegar primero no hace que alguien sea necesario."
          }
        }
      },
      "interaction:rtg-2026:m31:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: Toca los dos elementos de la escena que advierten a las personas y marcan el límite de la zona restringida.",
        "help": "Busca lo que alerta a quien se acerca y lo que traza la línea de límite.",
        "feedback": {
          "correct": "Correcto: el cordón de aislamiento y el triángulo de advertencia marcan la zona que permanece restringida durante la exposición.",
          "incorrect": "Eso forma parte del montaje o del equipo, no del límite: busca lo que advierte a las personas y delimita el perímetro."
        },
        "prompt": "Toca los dos elementos de la escena que advierten a las personas y marcan el límite de la zona restringida.",
        "regions": {
          "region:rtg-2026:m31:aula-06:i2:1": "Tubo de rayos X",
          "region:rtg-2026:m31:aula-06:i2:2": "Triángulo de advertencia",
          "region:rtg-2026:m31:aula-06:i2:3": "Cuadro en el caballete",
          "region:rtg-2026:m31:aula-06:i2:4": "Cordón de aislamiento entre postes",
          "region:rtg-2026:m31:aula-06:i2:5": "Detector detrás del cuadro",
          "region:rtg-2026:m31:aula-06:i2:6": "Persona junto al panel de control"
        }
      },
      "interaction:rtg-2026:m31:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ronda rápida: Responde verdadero o falso para cada afirmación sobre la radiografía de objetos.",
        "help": "Lee cada afirmación con atención antes de elegir.",
        "feedback": {
          "correct": "Mantuviste bien separado lo que revela la técnica de la seguridad de la zona a buen ritmo.",
          "incorrect": "Revisa el concepto: la imagen revela capas ocultas, la zona se restringe y quien opera permanece afuera."
        },
        "prompt": "Responde verdadero o falso para cada afirmación sobre la radiografía de objetos.",
        "statements": {
          "statement:rtg-2026:m31:aula-06:i3:1": {
            "text": "Una radiografía de un cuadro puede revelar capas ocultas bajo la pintura.",
            "explanation": "Verdadero: los rayos X pueden mostrar alteraciones y capas debajo de la superficie pintada."
          },
          "statement:rtg-2026:m31:aula-06:i3:2": {
            "text": "Con el objeto en el haz, quien opera permanece dentro de la zona restringida.",
            "explanation": "Falso: quien opera permanece fuera de la zona restringida, junto al panel de control."
          },
          "statement:rtg-2026:m31:aula-06:i3:3": {
            "text": "El cordón de aislamiento y la señal de advertencia marcan la zona durante la exposición.",
            "explanation": "Verdadero: el cordón de aislamiento y la señal de advertencia delimitan la zona restringida."
          },
          "statement:rtg-2026:m31:aula-06:i3:4": {
            "text": "Cuanto más lejos estás de la fuente, menor es la intensidad de la radiación.",
            "explanation": "Verdadero: la intensidad disminuye con la distancia, por eso el operador se mantiene alejado."
          },
          "statement:rtg-2026:m31:aula-06:i3:5": {
            "text": "El estudiante decide por su cuenta cuándo retirar el cordón de aislamiento.",
            "explanation": "Falso: los estudiantes no fijan límites; el equipo responsable los controla."
          },
          "statement:rtg-2026:m31:aula-06:i3:6": {
            "text": "Los materiales con distintas densidades absorben rayos X en distintas proporciones.",
            "explanation": "Verdadero: por eso los materiales más densos se distinguen de los menos densos."
          }
        }
      },
      "interaction:rtg-2026:m31:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: El cuadro está en el haz y la exposición va a comenzar. Selecciona todo lo que usa el montaje para evitar que alguien se exponga.",
        "help": "¿Quién y qué quedan dentro de la zona, y quién queda afuera?",
        "feedback": {
          "correct": "Seleccionaste lo que aísla la zona y dejaste fuera lo que expone a las personas.",
          "incorrect": "Revisa de nuevo: la zona se marca con cordón y señal de advertencia, se desaloja y se opera desde fuera."
        },
        "prompt": "El cuadro está en el haz y la exposición va a comenzar. Selecciona todo lo que usa el montaje para evitar que alguien se exponga.",
        "options": {
          "option:rtg-2026:m31:aula-06:i4:a": {
            "label": "Una persona dentro de la zona sosteniendo el cuadro",
            "explanation": "Nadie permanece dentro de la zona durante la exposición; el caballete sostiene el cuadro."
          },
          "option:rtg-2026:m31:aula-06:i4:b": {
            "label": "Cordón de aislamiento marcando el perímetro restringido",
            "explanation": "El cordón delimita la zona restringida, que se desaloja antes de la exposición."
          },
          "option:rtg-2026:m31:aula-06:i4:c": {
            "label": "Señal de advertencia visible para quien se acerque",
            "explanation": "La señal de advertencia alerta a cualquier persona que se aproxime a la zona restringida."
          },
          "option:rtg-2026:m31:aula-06:i4:d": {
            "label": "Panel de control dentro de la zona junto al cuadro",
            "explanation": "El panel de control queda fuera de la zona porque la intensidad cae con la distancia."
          },
          "option:rtg-2026:m31:aula-06:i4:e": {
            "label": "Operador fuera de la zona en el panel de control",
            "explanation": "Quien opera permanece fuera de la zona restringida y acciona la exposición a distancia."
          }
        }
      },
      "interaction:rtg-2026:m31:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Un visitante del taller quiere entrar en la zona acordonada para ver la pieza de cerca. Ayuda a Caio a manejarlo.",
        "help": "¿Quién controla el acceso a la zona y qué debe decir un estudiante a un visitante?",
        "feedback": {
          "correct": "Bien manejado: la zona sigue restringida, las preguntas van al equipo y no se inventan cifras.",
          "incorrect": "Revisa la lección: nadie entra en la zona restringida y los estudiantes remiten las preguntas al equipo responsable."
        },
        "prompt": "Un visitante del taller quiere entrar en la zona acordonada para ver la pieza de cerca. Ayuda a Caio a manejarlo.",
        "turns": {
          "turn:rtg-2026:m31:aula-06:i5:1": {
            "line": "Un visitante quiere entrar en la zona para ver la pieza de cerca. ¿Lo dejo pasar solo un minuto?",
            "options": {
              "option:rtg-2026:m31:aula-06:i5:1a": {
                "label": "Déjalo pasar, un solo minuto así no marca ninguna diferencia aquí dentro.",
                "reply": "De acuerdo, entonces lo dejo pasar un minuto."
              },
              "option:rtg-2026:m31:aula-06:i5:1b": {
                "label": "No: es una zona restringida; llama a supervisión y pídele que espere.",
                "reply": "Entendido, llamaré a supervisión y le pediré que espere."
              },
              "option:rtg-2026:m31:aula-06:i5:1c": {
                "label": "Abre el cordón y pídele que se quede a un lado detrás del detector.",
                "reply": "De acuerdo, abriré el cordón y lo ubicaré allí."
              }
            }
          },
          "turn:rtg-2026:m31:aula-06:i5:2": {
            "line": "También quiere saber cuánta radiación recibe el cuadro. ¿Le doy una cifra?",
            "options": {
              "option:rtg-2026:m31:aula-06:i5:2a": {
                "label": "Dale cualquier cifra aproximada para que quede tranquilo y siga su camino.",
                "reply": "Entonces inventaré una cifra para que deje de preguntar."
              },
              "option:rtg-2026:m31:aula-06:i5:2b": {
                "label": "Dile que el cuadro no recibe ninguna radiación porque es solo un objeto.",
                "reply": "Entonces le diré que no recibe nada."
              },
              "option:rtg-2026:m31:aula-06:i5:2c": {
                "label": "No inventes: dile que el equipo le explicará y anota su pregunta.",
                "reply": "Así lo haré, no inventaré nada y anotaré su pregunta."
              }
            }
          }
        }
      },
      "step:rtg-2026:m31:aula-06:fecho": {
        "kind": "presentation",
        "title": "Reconoces la zona restringida",
        "body": "Ahora puedes explicar qué muestra la radiografía de objetos, identificar el cordón de aislamiento y la señal de advertencia, y saber dónde se ubica quien opera.",
        "dialogue": {
          "lines": [
            {
              "text": "Nuevo objeto, misma regla: la zona queda restringida y quien opera se mantiene alejado."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m31:aula-01:c1": {
      "prompt": "Un perro agitado no mantiene la posición. ¿Quién decide si recibe sedación?",
      "options": {
        "option:rtg-2026:m31:aula-01:c1:a": "El veterinario que atiende al animal",
        "option:rtg-2026:m31:aula-01:c1:b": "El estudiante que está junto a la mesa",
        "option:rtg-2026:m31:aula-01:c1:c": "El tutor, que conoce mejor al animal",
        "option:rtg-2026:m31:aula-01:c1:d": "El profesional de imagen que opera el equipo"
      },
      "feedback": {
        "correct": "Correcto: la sedación es decisión del veterinario.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m31:aula-01:c2": {
      "prompt": "¿Por qué el equipo prefiere elementos de apoyo antes que sujetar al animal con las manos?",
      "options": {
        "option:rtg-2026:m31:aula-01:c2:a": "Porque así todas las imágenes salen siempre sin movimiento",
        "option:rtg-2026:m31:aula-01:c2:b": "Porque el animal queda quieto sin nadie cerca del haz",
        "option:rtg-2026:m31:aula-01:c2:c": "Porque el animal no siente dolor mientras está sobre ellos",
        "option:rtg-2026:m31:aula-01:c2:d": "Porque así el tutor ya no necesita ir a la clínica"
      },
      "feedback": {
        "correct": "Correcto: los elementos de apoyo evitan que alguien deba permanecer junto al haz.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m31:aula-02:c1": {
      "prompt": "¿Quién puede sujetar al animal cuando los elementos de apoyo no bastan?",
      "options": {
        "option:rtg-2026:m31:aula-02:c1:a": "Cualquier persona en la sala que se ofrezca a ayudar",
        "option:rtg-2026:m31:aula-02:c1:b": "La tutora, porque conoce bien al animal",
        "option:rtg-2026:m31:aula-02:c1:c": "Un compañero protegido y designado por el servicio",
        "option:rtg-2026:m31:aula-02:c1:d": "Un compañero con guantes sujetando el chasis"
      },
      "feedback": {
        "correct": "Correcto: quien sujeta es designado por el servicio y usa delantal y guantes plomados.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m31:aula-02:c2": {
      "prompt": "¿Dónde espera el tutor durante la exposición, según esta lección?",
      "options": {
        "option:rtg-2026:m31:aula-02:c2:a": "Junto a la mesa, justo detrás del animal",
        "option:rtg-2026:m31:aula-02:c2:b": "En la puerta abierta, mirando el examen",
        "option:rtg-2026:m31:aula-02:c2:c": "Junto al tubo para ver el campo de luz",
        "option:rtg-2026:m31:aula-02:c2:d": "Fuera de la sala, lejos de la radiación dispersa"
      },
      "feedback": {
        "correct": "Correcto: quien no es necesario para el examen espera fuera de la sala.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m31:aula-03:c1": {
      "prompt": "Llega un objeto con el sello roto y sin ninguna nota que lo explique. ¿Qué debes hacer?",
      "options": {
        "option:rtg-2026:m31:aula-03:c1:a": "Volver a sellar el envase y seguir con el examen normal",
        "option:rtg-2026:m31:aula-03:c1:b": "Detenerte, documentar lo que ves y avisar al equipo",
        "option:rtg-2026:m31:aula-03:c1:c": "Seguir y anotar el problema solo al terminar todo el examen",
        "option:rtg-2026:m31:aula-03:c1:d": "Cambiar el envase por uno nuevo antes de empezar"
      },
      "feedback": {
        "correct": "Correcto: detente, documenta el hallazgo y avisa al equipo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m31:aula-03:c2": {
      "prompt": "¿Qué eslabón viene justo después de adquirir la imagen, en el orden de esta lección?",
      "options": {
        "option:rtg-2026:m31:aula-03:c2:a": "La entrega firmada",
        "option:rtg-2026:m31:aula-03:c2:b": "El sello y la etiqueta",
        "option:rtg-2026:m31:aula-03:c2:c": "Registrar lo que se hizo",
        "option:rtg-2026:m31:aula-03:c2:d": "La conclusión del equipo forense"
      },
      "feedback": {
        "correct": "Correcto: justo después de adquirir la imagen, se registra lo realizado.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m31:aula-04:c1": {
      "prompt": "¿Quién saca conclusiones sobre la causa de una marca vista en una imagen forense?",
      "options": {
        "option:rtg-2026:m31:aula-04:c1:a": "El estudiante que adquirió la imagen",
        "option:rtg-2026:m31:aula-04:c1:b": "El profesional de imagen que operó el equipo",
        "option:rtg-2026:m31:aula-04:c1:c": "El agente que entregó el material",
        "option:rtg-2026:m31:aula-04:c1:d": "El equipo forense a cargo del caso"
      },
      "feedback": {
        "correct": "Correcto: las conclusiones del caso corresponden al equipo forense.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m31:aula-04:c2": {
      "prompt": "¿Qué ocurre con la imagen original después de registrarla?",
      "options": {
        "option:rtg-2026:m31:aula-04:c2:a": "Se guarda sin alteraciones y con acceso restringido",
        "option:rtg-2026:m31:aula-04:c2:b": "Se retoca para destacar el hallazgo principal",
        "option:rtg-2026:m31:aula-04:c2:c": "Se entrega a cualquier persona que la pida",
        "option:rtg-2026:m31:aula-04:c2:d": "Se borra una vez que se anotan las observaciones"
      },
      "feedback": {
        "correct": "Correcto: el original permanece intacto con acceso restringido.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m31:aula-05:c1": {
      "prompt": "¿Cuál de estos pasos ocurre antes de la adquisición de la imagen en un estudio?",
      "options": {
        "option:rtg-2026:m31:aula-05:c1:a": "Aprobación del protocolo por un comité de ética",
        "option:rtg-2026:m31:aula-05:c1:b": "Publicación de los resultados finales del estudio",
        "option:rtg-2026:m31:aula-05:c1:c": "Archivo seguro de los datos anonimizados",
        "option:rtg-2026:m31:aula-05:c1:d": "Cambio del protocolo realizado por el estudiante"
      },
      "feedback": {
        "correct": "Correcto: el comité de ética en investigación aprueba el protocolo antes de iniciar el estudio.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m31:aula-05:c2": {
      "prompt": "Una participante pregunta si puede cambiar un paso del examen. ¿Cuál es el papel del estudiante?",
      "options": {
        "option:rtg-2026:m31:aula-05:c2:a": "Cambiar el paso si lo pide con mucha amabilidad",
        "option:rtg-2026:m31:aula-05:c2:b": "Rechazar su solicitud sin dar ninguna explicación",
        "option:rtg-2026:m31:aula-05:c2:c": "Preguntar a un compañero más antiguo y cambiarlo",
        "option:rtg-2026:m31:aula-05:c2:d": "Avisar al equipo de investigación sin alterarlo"
      },
      "feedback": {
        "correct": "Correcto: lleva la pregunta al equipo de investigación y sigue el protocolo aprobado.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m31:aula-06:c1": {
      "prompt": "Durante la exposición del cuadro, ¿dónde permanece quien opera el equipo?",
      "options": {
        "option:rtg-2026:m31:aula-06:c1:a": "Junto al caballete para vigilar la pieza",
        "option:rtg-2026:m31:aula-06:c1:b": "Fuera de la zona restringida en el panel de control",
        "option:rtg-2026:m31:aula-06:c1:c": "Detrás del detector dentro de la zona acordonada",
        "option:rtg-2026:m31:aula-06:c1:d": "Junto al tubo para ajustar parámetros al exponer"
      },
      "feedback": {
        "correct": "Correcto: el operador controla la exposición desde fuera de la zona.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m31:aula-06:c2": {
      "prompt": "¿Cuál es la función del cordón de aislamiento y la señal de advertencia?",
      "options": {
        "option:rtg-2026:m31:aula-06:c2:a": "Sostener el cuadro firme en el caballete al exponer",
        "option:rtg-2026:m31:aula-06:c2:b": "Ampliar el campo de luz sobre la superficie del lienzo",
        "option:rtg-2026:m31:aula-06:c2:c": "Marcar la zona restringida y advertir a quien se acerque",
        "option:rtg-2026:m31:aula-06:c2:d": "Registrar a todos los que pasaron por el taller ese día"
      },
      "feedback": {
        "correct": "Correcto: el cordón y la señal de advertencia definen la zona y alertan a quienes se acercan.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m31:aula-01": {
      "hook": "Completa la frase: quien decide la sedación de un animal agitado es...",
      "guided": {
        "prompt": "Un gato se resiste sobre la mesa. ¿Quién decide qué hacer a continuación con el animal?",
        "options": {
          "option:rtg-2026:m31:aula-01:rg:a": "El tutor, que conoce mejor al gato",
          "option:rtg-2026:m31:aula-01:rg:b": "El estudiante que está más cerca de él",
          "option:rtg-2026:m31:aula-01:rg:c": "El veterinario responsable",
          "option:rtg-2026:m31:aula-01:rg:d": "El compañero que llegó primero"
        },
        "feedback": {
          "correct": "Correcto: las decisiones de manejo y sedación corresponden al veterinario.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En otra clínica, una tutora te pide garantizar que la radiografía de su perro no fallará. ¿Cuál es tu papel?",
        "options": {
          "option:rtg-2026:m31:aula-01:rt:a": "Garantizar el resultado solo para ayudarla a calmarse",
          "option:rtg-2026:m31:aula-01:rt:b": "Decir que, si falla, será culpa del propio perro",
          "option:rtg-2026:m31:aula-01:rt:c": "Evitar responder y salir de la sala en silencio",
          "option:rtg-2026:m31:aula-01:rt:d": "Tranquilizarla sin promesas; el equipo la orienta"
        },
        "feedback": {
          "correct": "Correcto: tranquiliza a la tutora sin prometer resultados y remite al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m31:aula-02": {
      "hook": "Completa la frase: las manos de quien sujeta a un animal deben quedar siempre...",
      "guided": {
        "prompt": "Respecto al haz útil, ¿dónde deben quedar las manos de quien sujeta al animal?",
        "options": {
          "option:rtg-2026:m31:aula-02:rg:a": "Dentro de él, solo por unos segundos",
          "option:rtg-2026:m31:aula-02:rg:b": "Fuera de él, en todo momento",
          "option:rtg-2026:m31:aula-02:rg:c": "En su borde, llevando guantes",
          "option:rtg-2026:m31:aula-02:rg:d": "Dentro de él, sosteniendo el chasis"
        },
        "feedback": {
          "correct": "Correcto: manos y cuerpo permanecen siempre fuera del haz útil.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Durante el examen de un conejo, un compañero sin delantal plomado se ofrece a sujetarlo \"solo un segundo\". ¿Qué haces?",
        "options": {
          "option:rtg-2026:m31:aula-02:rt:a": "Detienes, avisas al equipo y dejas que designe a quien sujeta",
          "option:rtg-2026:m31:aula-02:rt:b": "Aceptas, porque es breve y el conejo es pequeño",
          "option:rtg-2026:m31:aula-02:rt:c": "Le prestas tu delantal y retrocedes hacia la puerta abierta",
          "option:rtg-2026:m31:aula-02:rt:d": "Le pides al tutor que sujete, ya que es mucho más rápido"
        },
        "feedback": {
          "correct": "Correcto: detente y llama al equipo siempre que la seguridad esté en duda.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m31:aula-03": {
      "hook": "Completa la frase: la cadena de custodia es el registro continuo de quién tuvo el material, cuándo y...",
      "guided": {
        "prompt": "¿Para qué registramos quién tuvo el material y cuándo?",
        "options": {
          "option:rtg-2026:m31:aula-03:rg:a": "Para acelerar el examen de imagen",
          "option:rtg-2026:m31:aula-03:rg:b": "Para demostrar por dónde pasó el material",
          "option:rtg-2026:m31:aula-03:rg:c": "Para prescindir del sello y la etiqueta",
          "option:rtg-2026:m31:aula-03:rg:d": "Para elegir los factores de exposición"
        },
        "feedback": {
          "correct": "Correcto: el registro permite demostrar el recorrido continuo del material.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un laboratorio recibe un frasco sellado para radiografiar y pierde el registro de entrega. ¿Qué afecta eso?",
        "options": {
          "option:rtg-2026:m31:aula-03:rt:a": "La nitidez del frasco en el monitor de la consola",
          "option:rtg-2026:m31:aula-03:rt:b": "El tiempo de exposición que recibirá el frasco",
          "option:rtg-2026:m31:aula-03:rt:c": "La trazabilidad: no se puede probar quién tuvo el frasco",
          "option:rtg-2026:m31:aula-03:rt:d": "El aspecto del frasco en la imagen final"
        },
        "feedback": {
          "correct": "Correcto: sin el registro de entrega, el recorrido de custodia del frasco queda en duda.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m31:aula-04": {
      "hook": "Completa la frase: quien adquiere una imagen forense registra y...",
      "guided": {
        "prompt": "¿Cuál de estas tareas corresponde a quien adquiere una imagen forense?",
        "options": {
          "option:rtg-2026:m31:aula-04:rg:a": "Indicar qué causó la marca en el objeto",
          "option:rtg-2026:m31:aula-04:rg:b": "Confirmar a quién pertenece el objeto",
          "option:rtg-2026:m31:aula-04:rg:c": "Registrar quién entregó el material y cuándo",
          "option:rtg-2026:m31:aula-04:rg:d": "Evaluar si la marca es antigua o reciente"
        },
        "feedback": {
          "correct": "Correcto: anotar la entrega y la hora forma parte del registro de adquisición.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Durante un caso, un estudiante nota algo inusual en la imagen. ¿Cuál es su papel?",
        "options": {
          "option:rtg-2026:m31:aula-04:rt:a": "Concluir qué significa la marca e informar al agente",
          "option:rtg-2026:m31:aula-04:rt:b": "Registrar, preservar y avisar al equipo sin concluir",
          "option:rtg-2026:m31:aula-04:rt:c": "Borrar la imagen para empezar de nuevo desde cero",
          "option:rtg-2026:m31:aula-04:rt:d": "Retocar la imagen hasta que desaparezca la marca inusual"
        },
        "feedback": {
          "correct": "Correcto: registra, preserva y avisa al equipo sin interpretar.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m31:aula-05": {
      "hook": "Completa la frase: un participante ingresa a un estudio mediante su...",
      "guided": {
        "prompt": "¿Qué otorga voluntariamente un participante antes de la adquisición de la imagen?",
        "options": {
          "option:rtg-2026:m31:aula-05:rg:a": "Un diagnóstico para los registros del estudio",
          "option:rtg-2026:m31:aula-05:rg:b": "Un informe de un examen anterior",
          "option:rtg-2026:m31:aula-05:rg:c": "Consentimiento para participar en el estudio",
          "option:rtg-2026:m31:aula-05:rg:d": "Nombres de otras personas para reclutar"
        },
        "feedback": {
          "correct": "Correcto: la participación es voluntaria y requiere consentimiento informado.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En un estudio en otro centro, el nombre completo de un participante aparece en una lista abierta. ¿Qué debe hacer el estudiante?",
        "options": {
          "option:rtg-2026:m31:aula-05:rt:a": "Copiar la lista para revisar los nombres",
          "option:rtg-2026:m31:aula-05:rt:b": "Editar la lista por su cuenta para corregirla",
          "option:rtg-2026:m31:aula-05:rt:c": "Comentárselo al participante en recepción",
          "option:rtg-2026:m31:aula-05:rt:d": "Mantenerlo en reserva y avisar al equipo"
        },
        "feedback": {
          "correct": "Correcto: no difundas la lista e informa el problema al equipo de investigación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m31:aula-06": {
      "hook": "Completa la frase: la intensidad de la radiación disminuye con...",
      "guided": {
        "prompt": "¿Qué ocurre con la intensidad de la radiación cuando alguien se aleja de la fuente?",
        "options": {
          "option:rtg-2026:m31:aula-06:rg:a": "Disminuye, por eso el operador se mantiene lejos del haz",
          "option:rtg-2026:m31:aula-06:rg:b": "Aumenta, por eso el cordón queda cerca del haz",
          "option:rtg-2026:m31:aula-06:rg:c": "Se mantiene igual y solo importa el tiempo de exposición",
          "option:rtg-2026:m31:aula-06:rg:d": "Desaparece de golpe más allá de una línea fija"
        },
        "feedback": {
          "correct": "Correcto: la intensidad disminuye con la distancia.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Se radiografiará una estatua de piedra en un taller. ¿Qué regla de esta lección sigue aplicando?",
        "options": {
          "option:rtg-2026:m31:aula-06:rt:a": "Una estatua no necesita zona restringida a su alrededor",
          "option:rtg-2026:m31:aula-06:rt:b": "El operador permanece junto a la estatua al exponer",
          "option:rtg-2026:m31:aula-06:rt:c": "El estudiante decide solo dónde poner el cordón",
          "option:rtg-2026:m31:aula-06:rt:d": "La zona alrededor se restringe y quien opera queda afuera"
        },
        "feedback": {
          "correct": "Correcto: aplica exactamente la misma regla de seguridad para otro objeto.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
