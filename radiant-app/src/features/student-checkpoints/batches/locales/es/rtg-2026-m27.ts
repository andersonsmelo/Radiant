// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M27_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m27",
  "unitId": "unit:rtg-2026:m27",
  "contentVersion": "rtg-2026-m27-v1",
  "locale": "es",
  "materialSha256": "cc71c700d1fe2432ad06364adbee31a484318bb2c8f3875c4aa1a96a1e4e354f",
  "presentation": {
    "title": "Pacientes pediátricos, adultos mayores y embarazadas",
    "description": "Cómo se adapta la sala para tres grupos: niños (habla clara, apoyo suave y colimación ajustada), adultos mayores (habla, piel y suelo seguros) y pacientes embarazadas con examen aprobado por el equipo.",
    "unitTitle": "Pacientes pediátricos, adultos mayores y embarazadas",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Pacientes pediátricos, adultos mayores y embarazadas."
    }
  },
  "activities": {
    "activity:rtg-2026:m27:aula-01": {
      "step:rtg-2026:m27:aula-01:abertura": {
        "kind": "presentation",
        "title": "Hablar con niños y acompañantes",
        "body": "Hoy aprenderás a adaptar tu explicación a la edad del niño y a coordinar con el equipo el papel de la madre, padre o tutor.",
        "dialogue": {
          "setting": "Sala de radiografía simulada",
          "lines": [
            {
              "text": "Mi hijo Teo tiene cuatro años y llegó llorando. No entiende por qué tiene que acostarse solo.",
              "name": "Sr. Jorge"
            },
            {
              "text": "Con un niño, el examen empieza con la conversación. El equipo viene después."
            },
            {
              "text": "¿Qué le digo a un niño de cuatro años? ¿Y dónde debería ubicarse su papá?"
            },
            {
              "text": "Dos preguntas: cómo hablar en cada edad y quién permanece en la sala con el niño."
            }
          ]
        }
      },
      "step:rtg-2026:m27:aula-01:conceito": {
        "kind": "presentation",
        "title": "Cada edad requiere su propia conversación",
        "body": "La forma de hablar cambia con la edad. Con un lactante, habla sobre todo con su madre, padre o tutor y explica cada paso. El niño pequeño entiende frases simples y concretas; evita preguntas de sí o no que invitan a negarse. Con preescolares, convertir el examen en un juego ayuda, siempre con explicaciones verdaderas. El adolescente escucha la explicación directamente y decide si quiere a su madre, padre o tutor cerca. El servicio y el equipo deciden quién permanece en la sala durante la exposición: esa persona usa protección y queda fuera del haz.",
        "keyPoints": [
          "La edad guía tus palabras: habla con la madre, padre o tutor de un lactante, y directo al adolescente.",
          "Niño pequeño: frases simples y concretas, sin preguntas de sí o no.",
          "Quién permanece en la sala: el equipo decide, con protección y fuera del haz."
        ]
      },
      "interaction:rtg-2026:m27:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección sobre dolor, ¿qué hacías antes de tocar al paciente?",
        "help": "Piensa en qué tranquiliza a alguien que siente dolor al ser tocado.",
        "feedback": {
          "correct": "Sí: explicar cada paso y avisar antes de tocar sirve con el dolor y también con pacientes pediátricos.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección sobre dolor, ¿qué hacías antes de tocar al paciente?",
        "options": {
          "option:rtg-2026:m27:aula-01:i1:a": {
            "label": "Tocarlo enseguida para terminar más rápido",
            "explanation": "Tocar sin avisar sobresalta al paciente y puede empeorar el dolor; la lección sobre dolor indicaba avisar antes."
          },
          "option:rtg-2026:m27:aula-01:i1:b": {
            "label": "Explicar cada paso y avisar antes de tocar",
            "explanation": "Sí: explicar cada paso y avisar antes de tocar sirve con el dolor y también con pacientes pediátricos."
          },
          "option:rtg-2026:m27:aula-01:i1:c": {
            "label": "Esperar a que el paciente pregunte qué sigue",
            "explanation": "Esperar una pregunta deja al paciente con incertidumbre; quien conduce el examen explica de antemano."
          },
          "option:rtg-2026:m27:aula-01:i1:d": {
            "label": "Explicar solo después de terminar el posicionamiento",
            "explanation": "Explicar después deja la sorpresa en medio del posicionamiento; la explicación va primero."
          }
        }
      },
      "interaction:rtg-2026:m27:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada grupo de edad con la forma de comunicación enseñada en esta lección.",
        "help": "Pregúntate quién entiende la explicación en cada edad.",
        "feedback": {
          "correct": "Cada edad exige su propio enfoque: del lactante, que depende de su madre, padre o tutor, al adolescente, que escucha directo.",
          "incorrect": "Vuelve a leer el concepto: el lactante depende de su madre, padre o tutor, el adolescente escucha directo y el niño pequeño necesita frases simples."
        },
        "prompt": "Relaciona cada grupo de edad con la forma de comunicación enseñada en esta lección.",
        "pairs": {
          "pair:rtg-2026:m27:aula-01:i2:1": {
            "left": "Lactante",
            "right": "Hablar sobre todo con la madre, padre o tutor, explicando cada paso"
          },
          "pair:rtg-2026:m27:aula-01:i2:2": {
            "left": "Niño pequeño",
            "right": "Usar frases simples y concretas, sin preguntas de sí o no"
          },
          "pair:rtg-2026:m27:aula-01:i2:3": {
            "left": "Preescolar",
            "right": "Convertir el examen en un juego con explicación verdadera"
          },
          "pair:rtg-2026:m27:aula-01:i2:4": {
            "left": "Adolescente",
            "right": "Explicarle directo y preguntar si quiere a su madre, padre o tutor cerca"
          }
        }
      },
      "interaction:rtg-2026:m27:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: Antes de la exposición, una persona en esta escena requiere que avises al equipo. Tócala.",
        "help": "Compara qué viste cada persona en la escena y dónde está ubicada.",
        "feedback": {
          "correct": "Sí: quien permanece en la sala durante la exposición usa la protección definida por el servicio y queda fuera del haz; sin protección, avisa al equipo antes de exponer.",
          "incorrect": "Esa zona no requiere aviso. Compara qué lleva puesto cada persona y quién queda al alcance de la radiación dispersa sin protección."
        },
        "prompt": "Antes de la exposición, una persona en esta escena requiere que avises al equipo. Tócala.",
        "regions": {
          "region:rtg-2026:m27:aula-01:i3:1": "Acompañante en la cabecera",
          "region:rtg-2026:m27:aula-01:i3:2": "Banda sobre las piernas",
          "region:rtg-2026:m27:aula-01:i3:3": "Persona junto a los pies de la mesa",
          "region:rtg-2026:m27:aula-01:i3:4": "Campo luminoso"
        }
      },
      "interaction:rtg-2026:m27:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: El Sr. Jorge es el padre de Teo, de cuatro años, y está angustiado. Ayuda a aclarar su papel sin prometer lo que decide el equipo.",
        "help": "¿Qué puedes explicar directamente y qué depende del equipo?",
        "feedback": {
          "correct": "Coordinaste el papel del padre con el equipo y lo orientaste para hablar con su hijo en frases simples y verdaderas.",
          "incorrect": "Vuelve a leer el concepto: el papel de quien permanece en la sala se confirma con el equipo y el niño escucha explicaciones simples y verdaderas."
        },
        "prompt": "El Sr. Jorge es el padre de Teo, de cuatro años, y está angustiado. Ayuda a aclarar su papel sin prometer lo que decide el equipo.",
        "name": "Sr. Jorge",
        "turns": {
          "turn:rtg-2026:m27:aula-01:i4:1": {
            "line": "Teo no quiere acostarse. ¿Me quedo con él o salgo? Haré lo que usted necesite.",
            "options": {
              "option:rtg-2026:m27:aula-01:i4:1a": {
                "label": "Quédese con él; un padre siempre puede estar dentro de la sala de imagen.",
                "reply": "De acuerdo, entonces me quedaré a su lado todo el tiempo."
              },
              "option:rtg-2026:m27:aula-01:i4:1b": {
                "label": "El equipo confirma si usted se queda y con qué protección.",
                "reply": "Está bien, esperaré a que el equipo me indique."
              },
              "option:rtg-2026:m27:aula-01:i4:1c": {
                "label": "Mejor salga; los niños se calman más rápido solos, sin sus padres.",
                "reply": "Se va a asustar muchísimo sin mí allí."
              }
            }
          },
          "turn:rtg-2026:m27:aula-01:i4:2": {
            "line": "¿Qué le digo? Me pregunta todo el tiempo si le va a doler.",
            "options": {
              "option:rtg-2026:m27:aula-01:i4:2a": {
                "label": "Dígale que no sentirá nada para que se calme lo antes posible.",
                "reply": "¿Entonces solo le digo eso y nada más?"
              },
              "option:rtg-2026:m27:aula-01:i4:2b": {
                "label": "Dígale que se quede quieto y callado, sin explicarle nada más.",
                "reply": "Va a llorar aún más fuerte si solo le doy órdenes."
              },
              "option:rtg-2026:m27:aula-01:i4:2c": {
                "label": "Cuéntele qué va a pasar con frases simples y verdaderas.",
                "reply": "Entiendo. Se lo explicaré de forma sencilla."
              }
            }
          },
          "turn:rtg-2026:m27:aula-01:i4:3": {
            "line": "¿Puedo sujetarle el brazo cuando se encienda el equipo?",
            "options": {
              "option:rtg-2026:m27:aula-01:i4:3a": {
                "label": "Sí, sujételo firme con las dos manos donde mejor alcance.",
                "reply": "De acuerdo, lo sujetaré firme donde alcance."
              },
              "option:rtg-2026:m27:aula-01:i4:3b": {
                "label": "Sujételo, pero sin delantal para que el niño no se asuste.",
                "reply": "Está bien, sin delantal entonces para que no sienta miedo."
              },
              "option:rtg-2026:m27:aula-01:i4:3c": {
                "label": "Si el equipo lo aprueba, con delantal y fuera del campo.",
                "reply": "De acuerdo, esperaré para hablar con el equipo."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m27:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Juzga cada afirmación sobre hablar con niños de distintas edades.",
        "help": "Piensa quién entiende la explicación y quién escucha la pregunta.",
        "feedback": {
          "correct": "Separaste las frases que invitan a la negativa de las explicaciones verdaderas adaptadas a cada edad.",
          "incorrect": "Vuelve a leer el concepto: frases simples y verdaderas para niños pequeños, pasos dirigidos a madre, padre o tutor en lactantes y trato directo con adolescentes."
        },
        "prompt": "Juzga cada afirmación sobre hablar con niños de distintas edades.",
        "statements": {
          "statement:rtg-2026:m27:aula-01:i5:1": {
            "text": "Con un niño pequeño, preguntarle si quiere empezar es una buena forma de invitarlo.",
            "explanation": "Las preguntas de sí o no invitan a negarse; en su lugar, dile en una frase simple qué va a pasar."
          },
          "statement:rtg-2026:m27:aula-01:i5:2": {
            "text": "Con un adolescente, dirige tu explicación a él y no solo a su madre, padre o tutor.",
            "explanation": "Verdadero: el adolescente es el paciente, escucha la explicación directo y decide si quiere a su madre, padre o tutor cerca."
          },
          "statement:rtg-2026:m27:aula-01:i5:3": {
            "text": "Con un lactante, hablas sobre todo con su madre, padre o tutor, paso a paso.",
            "explanation": "Verdadero: un lactante no puede seguir explicaciones verbales, así que su madre, padre o tutor recibe cada paso."
          },
          "statement:rtg-2026:m27:aula-01:i5:4": {
            "text": "Decirle a un preescolar que no pasará nada ayuda a mantenerlo tranquilo.",
            "explanation": "Incluso al hacerlo lúdico, mantén la explicación verdadera; las promesas falsas rompen la confianza."
          }
        }
      },
      "step:rtg-2026:m27:aula-01:fecho": {
        "kind": "presentation",
        "title": "Conversar antes de usar el equipo",
        "body": "Ya adaptas tus palabras a la edad del niño, incluyes a la madre, padre o tutor y confirmas con el equipo quién permanece en la sala y qué protección usa.",
        "dialogue": {
          "lines": [
            {
              "text": "Una buena conversación ahorra tiempo y evita exposiciones repetidas."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m27:aula-02": {
      "step:rtg-2026:m27:aula-02:abertura": {
        "kind": "presentation",
        "title": "Sujeción e inmovilización",
        "body": "Hoy aprenderás el orden de opciones para mantener quieto a un niño y los límites que la inmovilización nunca cruza.",
        "dialogue": {
          "setting": "Sala de radiografía simulada",
          "lines": [
            {
              "text": "Teo no se queda quieto. ¿Puedo apretar bien fuerte la banda de inmovilización para asegurarme?"
            },
            {
              "text": "Inmovilizar no es sujetar a la fuerza. La pregunta es: ¿cuál es el apoyo más suave que funciona?"
            },
            {
              "text": "Y en esa decisión, Duda, ¿cuál es tu papel?"
            },
            {
              "text": "Armemos la escala de opciones, de la más suave a la más restrictiva."
            }
          ]
        }
      },
      "step:rtg-2026:m27:aula-02:conceito": {
        "kind": "presentation",
        "title": "El apoyo más suave que funciona",
        "body": "Mantener quieto al niño evita repetir exposiciones, y se empieza por el apoyo menos restrictivo que funcione: primero explicar y tranquilizar, luego usar un soporte de espuma o una banda de inmovilización aprobados por el servicio, y recurrir a sujetar con las manos solo si hace falta. Si alguien sujeta al niño, rigen las mismas normas: adulto voluntario no embarazado, nunca otro paciente, con delantal plomado y todo su cuerpo fuera del haz. Nunca fijes una banda sobre una lesión, nunca limites la respiración o la circulación ni dejes solo al niño en un soporte. El equipo elige el recurso según el protocolo.",
        "keyPoints": [
          "De lo más suave a lo más restrictivo: conversación, soporte o banda, luego sujeción manual.",
          "Quien sujeta al niño: adulto voluntario no embarazado, protegido y fuera del haz.",
          "Inmovilizar nunca es fuerza: sin presión sobre lesiones, sin limitar la respiración y sin dejarlo solo."
        ]
      },
      "interaction:rtg-2026:m27:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Según la lección anterior, ¿qué forma de hablar corresponde a la edad de un niño pequeño?",
        "help": "Recuerda cómo entiende una explicación un niño pequeño.",
        "feedback": {
          "correct": "Sí: una frase simple, concreta y verdadera sobre lo que viene.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Según la lección anterior, ¿qué forma de hablar corresponde a la edad de un niño pequeño?",
        "options": {
          "option:rtg-2026:m27:aula-02:i1:a": {
            "label": "Una pregunta de sí o no para que pueda elegir",
            "explanation": "Las preguntas de sí o no invitan a negarse; un niño pequeño necesita una frase simple y concreta."
          },
          "option:rtg-2026:m27:aula-02:i1:b": {
            "label": "Una explicación larga solo para su madre, padre o tutor",
            "explanation": "La madre, padre o tutor participa, pero el niño pequeño también escucha frases simples dirigidas a él."
          },
          "option:rtg-2026:m27:aula-02:i1:c": {
            "label": "Una frase simple que diga qué va a suceder",
            "explanation": "Sí: una frase simple, concreta y verdadera sobre lo que viene."
          },
          "option:rtg-2026:m27:aula-02:i1:d": {
            "label": "Guardar silencio hasta que se calme por sí solo",
            "explanation": "El silencio no explica nada y puede aumentar el miedo."
          }
        }
      },
      "interaction:rtg-2026:m27:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: Toca los dos elementos de apoyo en esta escena que ayudan a mantener quieto al niño sin que nadie lo sujete con las manos.",
        "help": "Piensa qué permanece en su lugar aunque nadie toque al niño.",
        "feedback": {
          "correct": "La banda de inmovilización y el soporte de espuma mantienen la posición sin acercar manos al haz; son los apoyos más suaves que aprueba y elige el equipo.",
          "incorrect": "Busca objetos que apoyen o sujeten el cuerpo, no personas ni luz: dos recursos en la escena funcionan sin sujeción manual."
        },
        "prompt": "Toca los dos elementos de apoyo en esta escena que ayudan a mantener quieto al niño sin que nadie lo sujete con las manos.",
        "regions": {
          "region:rtg-2026:m27:aula-02:i2:1": "Mano del acompañante",
          "region:rtg-2026:m27:aula-02:i2:2": "Banda sobre las piernas",
          "region:rtg-2026:m27:aula-02:i2:3": "Campo luminoso",
          "region:rtg-2026:m27:aula-02:i2:4": "Soporte de espuma",
          "region:rtg-2026:m27:aula-02:i2:5": "Persona junto a los pies de la mesa"
        }
      },
      "interaction:rtg-2026:m27:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada acción según el orden de opciones enseñado en esta lección.",
        "help": "¿Qué viene primero: conversar y usar elementos de apoyo, o sujetar con las manos?",
        "feedback": {
          "correct": "Ordenaste las opciones de lo más suave a lo más restrictivo y separaste lo que está prohibido.",
          "incorrect": "Pregúntate por cada acción: ¿es la opción más suave, se usa solo si hace falta o es insegura y prohibida?"
        },
        "prompt": "Clasifica cada acción según el orden de opciones enseñado en esta lección.",
        "categories": {
          "group:rtg-2026:m27:aula-02:i3:a": "Primera opción",
          "group:rtg-2026:m27:aula-02:i3:b": "Solo si hace falta",
          "group:rtg-2026:m27:aula-02:i3:c": "Nunca"
        },
        "items": {
          "item:rtg-2026:m27:aula-02:i3:4": "Banda apretada fijada sobre la zona lesionada",
          "item:rtg-2026:m27:aula-02:i3:3": "Adulto voluntario con delantal plomado sujetando al niño",
          "item:rtg-2026:m27:aula-02:i3:2": "Soporte de espuma o banda aprobados por el servicio",
          "item:rtg-2026:m27:aula-02:i3:1": "Explicar y calmar al niño de antemano",
          "item:rtg-2026:m27:aula-02:i3:6": "Pedir a otro paciente que sujete al niño",
          "item:rtg-2026:m27:aula-02:i3:5": "Dejar al niño solo en un soporte"
        }
      },
      "interaction:rtg-2026:m27:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: Selecciona todas las acciones seguras si el niño sigue moviéndose aunque la banda ya está colocada.",
        "help": "¿Qué acciones describen, verifican o acompañan al niño en vez de forzar?",
        "feedback": {
          "correct": "Seleccionaste las acciones que protegen al niño y dejaste fuera la fuerza y las manos en el haz.",
          "incorrect": "Repasa los límites: nada de fuerza, nada de limitar la respiración, nunca dejar al niño solo, nada de manos en el haz ni usar a otro paciente."
        },
        "prompt": "Selecciona todas las acciones seguras si el niño sigue moviéndose aunque la banda ya está colocada.",
        "options": {
          "option:rtg-2026:m27:aula-02:i4:a": {
            "label": "Avisar al equipo y esperar su elección de apoyo",
            "explanation": "El equipo elige el recurso de inmovilización; tú describes lo que ves y esperas."
          },
          "option:rtg-2026:m27:aula-02:i4:b": {
            "label": "Apretar más la banda hasta que el niño deje de moverse",
            "explanation": "Apretar más usa fuerza y puede restringir la respiración o la circulación."
          },
          "option:rtg-2026:m27:aula-02:i4:c": {
            "label": "Verificar que respira bien y que la banda no aprieta",
            "explanation": "Ningún recurso de inmovilización puede interferir con la respiración ni la circulación."
          },
          "option:rtg-2026:m27:aula-02:i4:d": {
            "label": "Pedir a otro paciente de la zona que sujete las piernas",
            "explanation": "Otro paciente nunca sujeta al niño; hacerlo lo expone sin necesidad."
          },
          "option:rtg-2026:m27:aula-02:i4:e": {
            "label": "No dejar solo al niño en el soporte, ni por un segundo",
            "explanation": "Un niño en un soporte de inmovilización nunca queda solo; alguien permanece con él todo el tiempo."
          },
          "option:rtg-2026:m27:aula-02:i4:f": {
            "label": "Poner tu mano en el campo luminoso para fijar el brazo",
            "explanation": "Ninguna parte del cuerpo de quien ayuda entra jamás en el haz primario."
          }
        }
      },
      "interaction:rtg-2026:m27:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Un niño con dolor en el brazo llega para un examen. Juzga cada afirmación sobre mantener el brazo quieto.",
        "help": "¿Quién elige el dispositivo y qué no debe cubrir nunca una banda?",
        "feedback": {
          "correct": "Respetaste los límites de seguridad: nunca colocar bandas sobre una lesión ni dejar solo al niño.",
          "incorrect": "Vuelve a leer el concepto: el equipo elige el apoyo, las bandas nunca cruzan una lesión y el niño siempre queda acompañado."
        },
        "prompt": "Un niño con dolor en el brazo llega para un examen. Juzga cada afirmación sobre mantener el brazo quieto.",
        "statements": {
          "statement:rtg-2026:m27:aula-02:i5:1": {
            "text": "El equipo elige el recurso de inmovilización y tú describes lo que observas.",
            "explanation": "Verdadero: el equipo elige el dispositivo y tu papel es observar, describir y asistir."
          },
          "statement:rtg-2026:m27:aula-02:i5:2": {
            "text": "Puedes fijar la banda directamente sobre la zona dolorida para sujetar el brazo.",
            "explanation": "Nunca fijes una banda sobre una zona lesionada; la presión aumenta el dolor y el riesgo."
          },
          "statement:rtg-2026:m27:aula-02:i5:3": {
            "text": "Dejar solo al niño en el soporte mientras ajustas el panel es seguro.",
            "explanation": "Nunca se deja solo a un niño en un dispositivo de inmovilización, ni siquiera un instante."
          }
        }
      },
      "step:rtg-2026:m27:aula-02:fecho": {
        "kind": "presentation",
        "title": "Inmovilizar con cuidado",
        "body": "Ya conoces la escala de apoyos, quién puede sujetar al niño con protección y los límites que la inmovilización nunca cruza. El equipo elige el recurso.",
        "dialogue": {
          "lines": [
            {
              "text": "Apoyo suave, y la vista en el niño todo el tiempo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m27:aula-03": {
      "step:rtg-2026:m27:aula-03:abertura": {
        "kind": "presentation",
        "title": "Campo pequeño, tiempo corto",
        "body": "Hoy aprenderás a detectar un campo demasiado abierto en un niño y a verificar una colimación ajustada antes de exponer.",
        "dialogue": {
          "setting": "Sala de radiografía simulada",
          "lines": [
            {
              "text": "Abrí mucho el campo para que no se corte nada. ¿No es más seguro así?"
            },
            {
              "text": "Todo lo que entra en el campo fuera de lo que pide la solicitud recibe radiación innecesaria."
            },
            {
              "text": "Cuerpo pequeño, región pequeña. ¿Y quién define esa región?"
            },
            {
              "text": "Comparemos un campo abierto con un campo bien colimado."
            }
          ]
        }
      },
      "step:rtg-2026:m27:aula-03:conceito": {
        "kind": "presentation",
        "title": "El campo se ajusta a la anatomía",
        "body": "El cuerpo de un niño es pequeño, así que un campo abierto expone partes que la solicitud de examen no incluye. Antes de exponer, colima el campo a la región de interés definida por el protocolo del servicio y nunca más allá de esa anatomía. El estudiante no elige la región: la solicitud y el protocolo la definen. Tu tarea es verificar el campo luminoso sobre el niño. El tiempo corto también cuenta: cuando el niño está tranquilo y bien apoyado, obtienes la imagen a la primera en lugar de repetir la exposición.",
        "keyPoints": [
          "Colima el campo a la región definida por la solicitud y el protocolo.",
          "Verifica el campo luminoso antes de realizar la exposición.",
          "Obtener la imagen a la primera evita una exposición repetida."
        ]
      },
      "interaction:rtg-2026:m27:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior, ¿qué viene antes de sujetar a un niño con las manos?",
        "help": "Recuerda la escala desde el apoyo más suave al más restrictivo.",
        "feedback": {
          "correct": "Sí: un soporte o una banda de inmovilización aprobados preceden a la sujeción manual.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior, ¿qué viene antes de sujetar a un niño con las manos?",
        "options": {
          "option:rtg-2026:m27:aula-03:i1:a": {
            "label": "Pedir ayuda a otro paciente de la zona",
            "explanation": "Otro paciente nunca sujeta al niño."
          },
          "option:rtg-2026:m27:aula-03:i1:b": {
            "label": "Apretar más la banda hasta que se quede quieto",
            "explanation": "Apretar usa fuerza; elige el apoyo más suave que funcione."
          },
          "option:rtg-2026:m27:aula-03:i1:c": {
            "label": "Llamar a más personas a la sala de imagen",
            "explanation": "Traer más personas aumenta quién se expone; empieza por el apoyo más suave."
          },
          "option:rtg-2026:m27:aula-03:i1:d": {
            "label": "Un soporte o banda de inmovilización aprobados",
            "explanation": "Sí: un soporte o una banda de inmovilización aprobados preceden a la sujeción manual."
          }
        }
      },
      "interaction:rtg-2026:m27:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: Ambos niños tienen una solicitud de radiografía de tórax. Toca las partes del cuerpo que quedaron en el haz aunque la solicitud no las incluye.",
        "help": "Compara ambos rectángulos del campo luminoso con la anatomía solicitada.",
        "feedback": {
          "correct": "Sí: el campo abierto de la izquierda alcanza la cabeza y las piernas, que una solicitud de tórax no incluye. Esto aplica solo a este diagrama.",
          "incorrect": "Esa zona no fue expuesta fuera de la solicitud: o es el tórax solicitado o quedó fuera del haz. Mira el campo abierto que excede el tórax."
        },
        "prompt": "Ambos niños tienen una solicitud de radiografía de tórax. Toca las partes del cuerpo que quedaron en el haz aunque la solicitud no las incluye.",
        "regions": {
          "region:rtg-2026:m27:aula-03:i2:1": "Niño de la izquierda: piernas",
          "region:rtg-2026:m27:aula-03:i2:2": "Niño de la izquierda: cabeza",
          "region:rtg-2026:m27:aula-03:i2:3": "Niño de la derecha: tórax",
          "region:rtg-2026:m27:aula-03:i2:4": "Niño de la derecha: abdomen y pelvis"
        }
      },
      "interaction:rtg-2026:m27:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: La solicitud es de radiografía de tórax. Juzga cada afirmación sobre los dos campos del diagrama.",
        "help": "¿Quién define la región y qué añade un campo demasiado abierto?",
        "feedback": {
          "correct": "Distinguiste la colimación ajustada del campo abierto y dejaste la decisión de la región con la solicitud y el protocolo.",
          "incorrect": "Vuelve a leer el concepto: el campo se ajusta a la región solicitada y el estudiante lo verifica en lugar de elegir la región."
        },
        "prompt": "La solicitud es de radiografía de tórax. Juzga cada afirmación sobre los dos campos del diagrama.",
        "statements": {
          "statement:rtg-2026:m27:aula-03:i3:1": {
            "text": "Un campo de cabeza a pies expone partes que la solicitud no incluye.",
            "explanation": "Verdadero: un campo abierto alcanza anatomía fuera de la región de interés."
          },
          "statement:rtg-2026:m27:aula-03:i3:2": {
            "text": "El estudiante decide qué región radiografiar al ver al niño pequeño.",
            "explanation": "La región viene de la solicitud de examen y del protocolo del servicio; el estudiante colima el campo a ella."
          },
          "statement:rtg-2026:m27:aula-03:i3:3": {
            "text": "Es preferible un campo amplio porque evita recortar la región.",
            "explanation": "Un campo bien colimado ya cubre la región; un campo excesivo solo agrega exposición innecesaria."
          },
          "statement:rtg-2026:m27:aula-03:i3:4": {
            "text": "Verificar el campo luminoso antes de exponer forma parte de tu trabajo.",
            "explanation": "Verdadero: el campo luminoso muestra lo que cubrirá el campo de radiación, y lo verificas antes de exponer."
          }
        }
      },
      "interaction:rtg-2026:m27:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la frase usando palabras del banco.",
        "help": "El campo cubre una parte del cuerpo; ¿qué especifica qué parte es?",
        "feedback": {
          "correct": "Sí: el campo se ajusta a la región de interés definida por el protocolo.",
          "incorrect": "Piensa qué cubre el campo y qué lo define: no es el estudiante, sino el protocolo del servicio."
        },
        "prompt": "Completa la frase usando palabras del banco.",
        "segments": [
          "El campo se colima a la ",
          " de interés definida por el ",
          " antes de exponer."
        ],
        "tokens": {
          "token:rtg-2026:m27:aula-03:i4:5": "temporizador",
          "token:rtg-2026:m27:aula-03:i4:2": "protocolo",
          "token:rtg-2026:m27:aula-03:i4:1": "región",
          "token:rtg-2026:m27:aula-03:i4:4": "estudiante",
          "token:rtg-2026:m27:aula-03:i4:3": "niño"
        }
      },
      "interaction:rtg-2026:m27:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: A un niño de dos años le harán una radiografía de tórax. Selecciona todo lo que verificas antes de exponer.",
        "help": "¿Qué verificas en el campo, en quien ayuda y en el niño?",
        "feedback": {
          "correct": "Verificaste el campo luminoso, a quien ayuda y al niño, y dejaste fuera abrir el campo o cambiar el examen.",
          "incorrect": "Vuelve a leer el concepto: colima a la región del protocolo, mantén fuera del haz a quien ayuda y deja las decisiones de examen al equipo."
        },
        "prompt": "A un niño de dos años le harán una radiografía de tórax. Selecciona todo lo que verificas antes de exponer.",
        "options": {
          "option:rtg-2026:m27:aula-03:i5:a": {
            "label": "El campo luminoso cubre la región definida por protocolo",
            "explanation": "El campo luminoso coincide con la región de interés definida por el protocolo del servicio."
          },
          "option:rtg-2026:m27:aula-03:i5:b": {
            "label": "Ninguna parte de quien ayuda está dentro del haz",
            "explanation": "Quien colabora mantiene todo su cuerpo fuera del haz."
          },
          "option:rtg-2026:m27:aula-03:i5:c": {
            "label": "El campo queda abierto hasta los pies por si acaso",
            "explanation": "Un campo abierto expone partes que la solicitud de examen no incluye."
          },
          "option:rtg-2026:m27:aula-03:i5:d": {
            "label": "El niño está tranquilo, apoyado y vigilado todo el tiempo",
            "explanation": "Un niño tranquilo y apoyado ayuda a lograr la imagen a la primera sin repetir."
          },
          "option:rtg-2026:m27:aula-03:i5:e": {
            "label": "Cambiar el examen por otro si el campo parece grande",
            "explanation": "Cambiar el examen no es decisión del estudiante; colima a la región o avisa al equipo."
          }
        }
      },
      "step:rtg-2026:m27:aula-03:fecho": {
        "kind": "presentation",
        "title": "El campo se ajusta al niño",
        "body": "Ya detectas un campo demasiado abierto, verificas la colimación ajustada a la región del protocolo y preparas la sala para lograr la imagen a la primera.",
        "dialogue": {
          "lines": [
            {
              "text": "Campo ajustado, verificación rápida, niño tranquilo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m27:aula-04": {
      "step:rtg-2026:m27:aula-04:abertura": {
        "kind": "presentation",
        "title": "El adulto mayor",
        "body": "Hoy aprenderás a detectar riesgos de caída y a adaptar el habla y el apoyo para un adulto mayor durante el posicionamiento.",
        "dialogue": {
          "setting": "Sala de radiografía simulada",
          "lines": [
            {
              "text": "Por favor, hábleme de frente. Mi oído ya no es el de antes y la vista también se me cansa.",
              "name": "Sra. Marta"
            },
            {
              "text": "¿Entonces debo hablar más alto?"
            },
            {
              "text": "Gritar distorsiona tu voz. Piensa qué ayuda de verdad: ponte de frente, habla despacio y fíjate dónde pisa."
            },
            {
              "text": "Audición, visión, piel y equilibrio: cuatro aspectos para verificar antes de posicionar."
            }
          ]
        }
      },
      "step:rtg-2026:m27:aula-04:conceito": {
        "kind": "presentation",
        "title": "Posicionar teniendo en cuenta la edad",
        "body": "Con la edad, la audición y la visión suelen disminuir, el equilibrio se vuelve menos firme y la piel puede ser piel frágil. Al posicionar, convierte eso en acción: ponte de frente al paciente, habla despacio y claro sin gritar, usa palabras sencillas y confirma que entendió. Mantén la sala bien iluminada y el paso libre de alfombras sueltas u obstáculos. Toca y moviliza con suavidad, sin tirar de la piel, con ayuda del equipo según el protocolo. Si no puede mantener la posición estándar, nunca fuerces: describe lo que ves y pide apoyo al equipo.",
        "keyPoints": [
          "Audición: de frente, despacio, sin gritar y confirmando comprensión.",
          "Visión y equilibrio: sala bien iluminada y paso despejado.",
          "Piel frágil: movilizar con suavidad junto con el equipo."
        ]
      },
      "interaction:rtg-2026:m27:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección sobre dolor, ¿qué haces cuando a un paciente le duele al moverse?",
        "help": "Recuerda si fuerzas contra el dolor o preguntas primero.",
        "feedback": {
          "correct": "Sí: preguntar qué puede hacer el paciente y nunca forzar es la base del cuidado ante el dolor.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección sobre dolor, ¿qué haces cuando a un paciente le duele al moverse?",
        "options": {
          "option:rtg-2026:m27:aula-04:i1:a": {
            "label": "Preguntar qué puede hacer y nunca forzar",
            "explanation": "Sí: preguntar qué puede hacer el paciente y nunca forzar es la base del cuidado ante el dolor."
          },
          "option:rtg-2026:m27:aula-04:i1:b": {
            "label": "Mover la extremidad despacio a la posición estándar",
            "explanation": "Forzar contra el dolor es justo lo que la lección sobre dolor pide evitar."
          },
          "option:rtg-2026:m27:aula-04:i1:c": {
            "label": "Pedirle que aguante un poco porque es rápido",
            "explanation": "Pedir que aguante el dolor ignora sus límites y puede agravar una lesión."
          },
          "option:rtg-2026:m27:aula-04:i1:d": {
            "label": "Retirar el yeso para facilitar el posicionamiento",
            "explanation": "Nunca retiras un yeso ni una férula por tu cuenta."
          }
        }
      },
      "interaction:rtg-2026:m27:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada cambio asociado a la edad con la adaptación enseñada en esta lección.",
        "help": "Pregúntate a qué sentido o riesgo de seguridad responde cada adaptación.",
        "feedback": {
          "correct": "Convertiste cada cambio asociado a la edad en una acción concreta dentro de la sala de imagen.",
          "incorrect": "Vuelve a leer el concepto: la audición pide ponerse de frente y bajar el ritmo, la visión pide luz, la piel frágil pide trato suave y el equilibrio pide paso libre."
        },
        "prompt": "Relaciona cada cambio asociado a la edad con la adaptación enseñada en esta lección.",
        "pairs": {
          "pair:rtg-2026:m27:aula-04:i2:1": {
            "left": "Audición reducida",
            "right": "Ponerse de frente, hablar despacio sin gritar y confirmar comprensión"
          },
          "pair:rtg-2026:m27:aula-04:i2:2": {
            "left": "Visión reducida",
            "right": "Mantener bien iluminada la sala en el camino hacia el receptor"
          },
          "pair:rtg-2026:m27:aula-04:i2:3": {
            "left": "Piel frágil",
            "right": "Movilizar con suavidad sin tirar, con ayuda del equipo"
          },
          "pair:rtg-2026:m27:aula-04:i2:4": {
            "left": "Equilibrio inestable",
            "right": "Retirar alfombras sueltas y obstáculos del paso"
          }
        }
      },
      "interaction:rtg-2026:m27:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: Selecciona todas las acciones que ayudan a un adulto mayor con audición reducida a entender el examen.",
        "help": "¿Qué ayuda al paciente a oírte y verte a la vez, en lugar de subir el volumen?",
        "feedback": {
          "correct": "Elegiste lo que facilita la escucha clara y dejaste fuera gritar o hablar de espaldas.",
          "incorrect": "Vuelve a leer el concepto: ponte de frente, habla despacio sin gritar, usa lenguaje sencillo y confirma comprensión."
        },
        "prompt": "Selecciona todas las acciones que ayudan a un adulto mayor con audición reducida a entender el examen.",
        "options": {
          "option:rtg-2026:m27:aula-04:i3:a": {
            "label": "Ubicarte de frente para que pueda ver tu rostro",
            "explanation": "Ponerse de frente permite usar apoyos visuales para complementar lo que escucha."
          },
          "option:rtg-2026:m27:aula-04:i3:b": {
            "label": "Elevar la voz casi hasta gritar",
            "explanation": "Gritar suele distorsionar el habla para quien tiene audición reducida; habla despacio y claro."
          },
          "option:rtg-2026:m27:aula-04:i3:c": {
            "label": "Hablar despacio y hacer pausas entre ideas",
            "explanation": "Las pausas dan tiempo para procesar el mensaje, mientras que la prisa dificulta seguirlo."
          },
          "option:rtg-2026:m27:aula-04:i3:d": {
            "label": "Usar palabras sencillas en vez de términos técnicos",
            "explanation": "Los términos técnicos son lo primero que se pierde en la conversación."
          },
          "option:rtg-2026:m27:aula-04:i3:e": {
            "label": "Hablar de espaldas mientras preparas el equipo",
            "explanation": "De espaldas no puede ver tu rostro ni seguir tus palabras."
          },
          "option:rtg-2026:m27:aula-04:i3:f": {
            "label": "Invitarlo a avisar si algo no quedó claro",
            "explanation": "Pedir que avise abre espacio para repetir o reformular."
          }
        }
      },
      "interaction:rtg-2026:m27:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Encuentra los riesgos: La Sra. Marta va a ponerse de pie frente al receptor vertical. Toca cada peligro de la escena que aumenta su riesgo de caída.",
        "help": "Busca riesgos de tropiezo y lo que debería estar a su alcance.",
        "feedback": {
          "correct": "Sí: detectaste el escalón, la alfombra suelta y el andador fuera de alcance, y dejaste la barra de apoyo y el banco.",
          "incorrect": "Revisa la escena de nuevo: faltó señalar un obstáculo del suelo o el andador, o tocaste un apoyo útil como riesgo."
        },
        "prompt": "La Sra. Marta va a ponerse de pie frente al receptor vertical. Toca cada peligro de la escena que aumenta su riesgo de caída.",
        "regions": {
          "region:rtg-2026:m27:aula-04:i4:1": {
            "label": "Barra de apoyo junto al receptor",
            "explanation": "La barra de apoyo firme junto al receptor le da de dónde sujetarse; es un apoyo, no un peligro."
          },
          "region:rtg-2026:m27:aula-04:i4:2": {
            "label": "Escalón en el suelo",
            "explanation": "Un escalón en el suelo es un obstáculo para tropezar si hay equilibrio inestable; el equipo despeja el paso antes del examen."
          },
          "region:rtg-2026:m27:aula-04:i4:3": {
            "label": "Banco a un costado",
            "explanation": "El banco está a un lado, fuera del paso, así que aquí no es un obstáculo. Si necesita sentarse, el equipo verifica que esté firme."
          },
          "region:rtg-2026:m27:aula-04:i4:4": {
            "label": "Alfombra con esquina suelta",
            "explanation": "Una esquina doblada de alfombra puede enganchar un pie; el suelo irregular aumenta el riesgo de caída."
          },
          "region:rtg-2026:m27:aula-04:i4:5": {
            "label": "Andador fuera de alcance",
            "explanation": "Ella depende de su andador para afirmarse y quedó fuera de alcance; avisa al equipo antes de que camine hacia él y sigue el protocolo."
          }
        }
      },
      "interaction:rtg-2026:m27:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: La Sra. Marta, adulta mayor, está en una camilla, tiene audición reducida y piel frágil en los brazos. Guía su paso a la mesa de examen.",
        "help": "¿Cómo escucha mejor ella y qué evita que la piel fina se rasgue?",
        "feedback": {
          "correct": "Te pusiste de frente, hablaste despacio, cuidaste su piel frágil y coordinaste el movimiento con el equipo.",
          "incorrect": "Vuelve a leer el concepto: la audición reducida pide ponerse de frente y hablar despacio, y la piel frágil pide movimiento suave con el equipo."
        },
        "prompt": "La Sra. Marta, adulta mayor, está en una camilla, tiene audición reducida y piel frágil en los brazos. Guía su paso a la mesa de examen.",
        "name": "Sra. Marta",
        "turns": {
          "turn:rtg-2026:m27:aula-04:i5:1": {
            "line": "¿Qué dijo? No logré escucharlo bien; hay mucho ruido aquí.",
            "options": {
              "option:rtg-2026:m27:aula-04:i5:1a": {
                "label": "Se lo repetiré mucho más alto, casi gritando, hasta que logre oírme.",
                "reply": "Cuando la gente grita, escucho todavía peor porque el sonido se distorsiona."
              },
              "option:rtg-2026:m27:aula-04:i5:1b": {
                "label": "Me acerco, me pongo de frente y le hablo más despacio.",
                "reply": "Así puedo ver su rostro y seguirle mucho mejor."
              },
              "option:rtg-2026:m27:aula-04:i5:1c": {
                "label": "No importa, una compañera vendrá a explicarle todo un poco más tarde.",
                "reply": "Preferiría entender antes de que empiecen a moverme."
              }
            }
          },
          "turn:rtg-2026:m27:aula-04:i5:2": {
            "line": "Tengo la piel muy fina en los brazos y se rasga fácil. Tenga cuidado al moverme.",
            "options": {
              "option:rtg-2026:m27:aula-04:i5:2a": {
                "label": "Aviso al equipo y la moveremos despacio.",
                "reply": "Eso me deja mucho más tranquila, muchas gracias."
              },
              "option:rtg-2026:m27:aula-04:i5:2b": {
                "label": "No se preocupe, tiraré rápido de su brazo porque así es más ágil.",
                "reply": "Que tiren rápido de mi brazo de verdad me pone nerviosa."
              },
              "option:rtg-2026:m27:aula-04:i5:2c": {
                "label": "Entonces pásese usted sola para que nadie le toque la piel.",
                "reply": "No puedo sola; tengo miedo de caerme."
              }
            }
          }
        }
      },
      "step:rtg-2026:m27:aula-04:fecho": {
        "kind": "presentation",
        "title": "La persona completa antes que la posición",
        "body": "Consideras audición, visión, piel frágil y equilibrio como parte del posicionamiento, adaptas el habla y el apoyo y, cuando la posición estándar no es posible, describes lo que ves y pides ayuda al equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "Una buena posición es la que el paciente puede mantener con seguridad y sin lastimarse."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m27:aula-05": {
      "step:rtg-2026:m27:aula-05:abertura": {
        "kind": "presentation",
        "title": "La paciente embarazada con examen aprobado",
        "body": "Hoy aprenderás qué cambia en la sala de imagen una vez que el equipo aprueba un examen en una paciente embarazada.",
        "dialogue": {
          "setting": "Sala de radiografía simulada",
          "lines": [
            {
              "text": "El equipo me explicó que necesito este examen aunque esté embarazada. Aun así, no dejo de pensar en mi bebé.",
              "name": "Paula"
            },
            {
              "text": "Entonces la decisión ya está tomada. ¿Qué hago diferente ahora dentro de la sala?"
            },
            {
              "text": "El equipo tomó la decisión clínica. Tu trabajo empieza justo después."
            },
            {
              "text": "Mira el diagrama: ¿qué cubre el campo y qué deja afuera?"
            }
          ]
        }
      },
      "step:rtg-2026:m27:aula-05:conceito": {
        "kind": "presentation",
        "title": "Qué cambia después de la decisión",
        "body": "El equipo decide si realizar, posponer o cambiar el examen según el protocolo del servicio. Una vez aprobado, colima a la región solicitada para dejar el abdomen fuera del haz. El servicio define el blindaje de contacto. Explica cada paso con calma y sin promesas. Si el campo parece alcanzar el abdomen, detente y pide apoyo al equipo. En el diagrama, el campo sólido cubre solo el tórax; el discontinuo es demasiado amplio y llega al abdomen.",
        "keyPoints": [
          "El equipo decide si realizar, posponer o cambiar el examen.",
          "La colimación ajustada a la región solicitada deja el abdomen fuera del haz.",
          "El servicio define la política de blindaje de contacto."
        ]
      },
      "interaction:rtg-2026:m27:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior sobre embarazo, una paciente menciona un retraso menstrual. ¿Qué va antes de cualquier exposición?",
        "help": "Recuerda qué exige toda posibilidad de embarazo antes de exponer.",
        "feedback": {
          "correct": "Sí: hacer una pausa y avisar al equipo siempre va antes de cualquier exposición.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior sobre embarazo, una paciente menciona un retraso menstrual. ¿Qué va antes de cualquier exposición?",
        "options": {
          "option:rtg-2026:m27:aula-05:i1:a": {
            "label": "Exponer enseguida porque el examen está solicitado",
            "explanation": "Exponer sin detenerse ignora un posible embarazo, que debe consultarse antes con el equipo."
          },
          "option:rtg-2026:m27:aula-05:i1:b": {
            "label": "Hacer una pausa y avisar de inmediato al equipo",
            "explanation": "Sí: hacer una pausa y avisar al equipo siempre va antes de cualquier exposición."
          },
          "option:rtg-2026:m27:aula-05:i1:c": {
            "label": "Decidir por tu cuenta si conviene seguir adelante",
            "explanation": "Decidir realizar o posponer corresponde al equipo, no al estudiante."
          },
          "option:rtg-2026:m27:aula-05:i1:d": {
            "label": "Reescribir su respuesta de otro modo y continuar",
            "explanation": "Cambiar lo que dijo la paciente altera su registro y deja la duda sin resolver."
          }
        }
      },
      "interaction:rtg-2026:m27:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la frase usando palabras del banco.",
        "help": "¿Quién decide sobre el examen y quién fija la política de blindaje de contacto?",
        "feedback": {
          "correct": "Sí: el equipo decide sobre el examen y el servicio define la política de blindaje de contacto.",
          "incorrect": "Piensa quién toma cada decisión: no es el estudiante, ni la paciente, ni el acompañante, y el blindaje de contacto sigue la política del servicio."
        },
        "prompt": "Completa la frase usando palabras del banco.",
        "segments": [
          "El ",
          " decide si realizar, posponer o cambiar el examen, y el ",
          " define el blindaje de contacto."
        ],
        "tokens": {
          "token:rtg-2026:m27:aula-05:i2:3": "estudiante",
          "token:rtg-2026:m27:aula-05:i2:4": "paciente",
          "token:rtg-2026:m27:aula-05:i2:5": "acompañante",
          "token:rtg-2026:m27:aula-05:i2:1": "equipo",
          "token:rtg-2026:m27:aula-05:i2:2": "servicio"
        }
      },
      "interaction:rtg-2026:m27:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ronda rápida: Responde verdadero o falso a cada afirmación sobre una paciente embarazada con examen aprobado por el equipo.",
        "help": "En cada frase, pregúntate si corresponde al equipo, al servicio o a ti.",
        "feedback": {
          "correct": "Separaste lo que corresponde al equipo, lo que define el servicio y lo que manejas en la sala.",
          "incorrect": "Vuelve a leer el concepto: el equipo decide el examen, el servicio define el blindaje de contacto y tú cuidas el posicionamiento y la comunicación tranquila."
        },
        "prompt": "Responde verdadero o falso a cada afirmación sobre una paciente embarazada con examen aprobado por el equipo.",
        "statements": {
          "statement:rtg-2026:m27:aula-05:i3:1": {
            "text": "El equipo decide si realizar el examen, no el estudiante.",
            "explanation": "Decidir si realizar, posponer o cambiar el examen corresponde al equipo."
          },
          "statement:rtg-2026:m27:aula-05:i3:2": {
            "text": "El estudiante puede posponer el examen solo por precaución.",
            "explanation": "Posponer es decisión del equipo; el estudiante describe la inquietud y pide apoyo."
          },
          "statement:rtg-2026:m27:aula-05:i3:3": {
            "text": "Colimar a la región solicitada mantiene el abdomen fuera del haz.",
            "explanation": "El buen posicionamiento y la colimación ajustada dejan el abdomen fuera del haz."
          },
          "statement:rtg-2026:m27:aula-05:i3:4": {
            "text": "La política de blindaje de contacto es igual en todo servicio.",
            "explanation": "El blindaje de contacto lo define cada servicio, y las prácticas varían entre servicios."
          },
          "statement:rtg-2026:m27:aula-05:i3:5": {
            "text": "Explicar con calma qué sucederá forma parte del cuidado.",
            "explanation": "Una explicación tranquila acompaña a la paciente sin prometer fuera de tu papel."
          },
          "statement:rtg-2026:m27:aula-05:i3:6": {
            "text": "Puedes prometer a la paciente que el examen tiene riesgo cero.",
            "explanation": "Hacer esa promesa está fuera del papel del estudiante; lleva su inquietud al equipo."
          },
          "statement:rtg-2026:m27:aula-05:i3:7": {
            "text": "Si pregunta por su bebé, cambia el examen a uno sin radiación.",
            "explanation": "Cambiar la modalidad del examen es decisión del equipo, no del estudiante."
          }
        }
      },
      "interaction:rtg-2026:m27:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces como estudiante?",
        "help": "¿Quién verifica un campo que parece desviado y quién decide posponer un examen?",
        "feedback": {
          "correct": "Sí: detente antes de exponer, describe lo que ves y deja que el equipo verifique el campo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces como estudiante?",
        "context": "Paula está posicionada para una radiografía PA de tórax y el equipo aprobó el examen. Ella pregunta si el haz alcanzará su vientre. Al mirar el campo luminoso, parece cubrir parte de su abdomen.",
        "options": {
          "option:rtg-2026:m27:aula-05:i4:a": {
            "label": "Exponer tal como está porque el equipo ya aprobó el examen",
            "explanation": "La aprobación del examen nunca reemplaza verificar el campo luminoso antes de exponer."
          },
          "option:rtg-2026:m27:aula-05:i4:b": {
            "label": "Prometerle a Paula que el haz no llegará hasta su bebé",
            "explanation": "Hacer promesas está fuera del papel del estudiante, más aún si el campo luminoso parece cubrir el abdomen."
          },
          "option:rtg-2026:m27:aula-05:i4:c": {
            "label": "Hacer una pausa, describir el campo al equipo y esperar",
            "explanation": "Sí: detente antes de exponer, describe lo que ves y deja que el equipo verifique el campo."
          },
          "option:rtg-2026:m27:aula-05:i4:d": {
            "label": "Posponer el examen porque el vientre quedó en el campo",
            "explanation": "Posponer es decisión del equipo; tú describes el campo y pides apoyo."
          }
        }
      },
      "interaction:rtg-2026:m27:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Paula está embarazada, el equipo aprobó su examen y está preocupada por su bebé. Conduce la conversación sin prometer fuera de tu papel.",
        "help": "¿Qué debes evitar prometer y qué llevas al equipo?",
        "feedback": {
          "correct": "Tranquilizaste a la paciente con calma, derivaste la decisión del examen y el blindaje de contacto al equipo y no hiciste promesas fuera de tu papel.",
          "incorrect": "Vuelve a leer el concepto: el equipo decide el examen, el servicio define el blindaje de contacto y tú explicas sin prometer."
        },
        "prompt": "Paula está embarazada, el equipo aprobó su examen y está preocupada por su bebé. Conduce la conversación sin prometer fuera de tu papel.",
        "name": "Paula",
        "turns": {
          "turn:rtg-2026:m27:aula-05:i5:1": {
            "line": "¿Van a hacer el examen estando embarazada? ¿Eso no le hará daño a mi bebé?",
            "options": {
              "option:rtg-2026:m27:aula-05:i5:1a": {
                "label": "No hace ningún daño, quédese tranquila, se lo garantizo.",
                "reply": "¿Me lo garantiza así de rápido? Eso me inquieta todavía más."
              },
              "option:rtg-2026:m27:aula-05:i5:1b": {
                "label": "El equipo aprobó el examen; puedo explicarle cada paso.",
                "reply": "Está bien, por favor explíqueme qué va a suceder."
              },
              "option:rtg-2026:m27:aula-05:i5:1c": {
                "label": "Si usted siente preocupación, podemos cancelar el examen ahora.",
                "reply": "¿Cancelarlo así sin más? Solo quería entender cómo funciona."
              }
            }
          },
          "turn:rtg-2026:m27:aula-05:i5:2": {
            "line": "¿Me van a poner un delantal plomado sobre el abdomen?",
            "options": {
              "option:rtg-2026:m27:aula-05:i5:2a": {
                "label": "Sí, siempre ponemos un delantal plomado sobre el abdomen de toda embarazada.",
                "reply": "¿Siempre? ¿Entonces no existe ninguna excepción?"
              },
              "option:rtg-2026:m27:aula-05:i5:2b": {
                "label": "No, nunca usamos un delantal plomado sobre el abdomen de una embarazada.",
                "reply": "¿Nunca? Una amiga me contó que usó uno durante el suyo."
              },
              "option:rtg-2026:m27:aula-05:i5:2c": {
                "label": "El servicio fija esa política, así que consultaré al equipo.",
                "reply": "De acuerdo, esperaré a escuchar lo que indique el equipo."
              }
            }
          }
        }
      },
      "step:rtg-2026:m27:aula-05:fecho": {
        "kind": "presentation",
        "title": "Después de la decisión del equipo",
        "body": "Ya sabes qué cambia en la sala: mantener el abdomen fuera del haz con posicionamiento y colimación, seguir la política de blindaje de contacto del servicio y hablar con calma sin promesas.",
        "dialogue": {
          "lines": [
            {
              "text": "El equipo decide sobre el examen y tú cuidas todo lo que ocurre dentro de la sala."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m27:aula-06": {
      "step:rtg-2026:m27:aula-06:abertura": {
        "kind": "presentation",
        "title": "Tres pacientes, tres adaptaciones",
        "body": "Hoy aprenderás a asociar cada paciente con su adaptación adecuada y a reconocer qué sigue siendo decisión del equipo.",
        "dialogue": {
          "setting": "Sala de radiografía simulada",
          "lines": [
            {
              "text": "Turno de mañana: un niño de tres años, una mujer de ochenta y una paciente embarazada con examen aprobado."
            },
            {
              "text": "Tres pacientes, tres necesidades distintas. Confundo qué adaptación corresponde a quién."
            },
            {
              "text": "Haz una pregunta sobre cada adaptación: ¿qué problema resuelve?"
            },
            {
              "text": "Juntemos las cinco lecciones."
            }
          ]
        }
      },
      "step:rtg-2026:m27:aula-06:conceito": {
        "kind": "presentation",
        "title": "Cada paciente, un enfoque adaptado",
        "body": "Cada paciente transforma la sala de imagen a su manera. En un niño: adapta el habla a su edad, usa el apoyo más suave que funcione, nunca uses fuerza y colima a la región. En un adulto mayor: ponte de frente y habla despacio, cuida la piel frágil, ilumina bien la sala y despeja el paso. En una paciente embarazada: colima bien para dejar el abdomen fuera del haz. En todos los casos, el equipo decide si realizar, posponer o cambiar el examen, el servicio define el blindaje de contacto y ante la duda te detienes, describes y pides apoyo.",
        "keyPoints": [
          "Niño: habla según la edad, apoyo suave, colimación ajustada.",
          "Adulto mayor: habla de frente, cuidado de piel frágil, paso despejado.",
          "Paciente embarazada: abdomen fuera del haz; examen y blindaje de contacto no los decide el estudiante."
        ]
      },
      "interaction:rtg-2026:m27:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior, ¿quién define si se usa blindaje de contacto sobre el abdomen de una paciente embarazada?",
        "help": "Recuerda quién define la política de blindaje y quién decide sobre el examen.",
        "feedback": {
          "correct": "Sí: el blindaje de contacto lo define el protocolo del servicio.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior, ¿quién define si se usa blindaje de contacto sobre el abdomen de una paciente embarazada?",
        "options": {
          "option:rtg-2026:m27:aula-06:i1:a": {
            "label": "El estudiante, según cómo se ubique la paciente",
            "explanation": "El estudiante cuida el posicionamiento, pero no define la política de blindaje de contacto."
          },
          "option:rtg-2026:m27:aula-06:i1:b": {
            "label": "La paciente, justo al comenzar el examen",
            "explanation": "La paciente participa en la conversación, pero el blindaje de contacto no se elige sobre la marcha."
          },
          "option:rtg-2026:m27:aula-06:i1:c": {
            "label": "El acompañante, si permanece en la sala",
            "explanation": "Un acompañante apoya a la paciente y no define la política de blindaje."
          },
          "option:rtg-2026:m27:aula-06:i1:d": {
            "label": "El servicio, mediante su protocolo",
            "explanation": "Sí: el blindaje de contacto lo define el protocolo del servicio."
          }
        }
      },
      "interaction:rtg-2026:m27:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada práctica de cuidado en el grupo de pacientes al que más aplica.",
        "help": "Piensa qué problema resuelve cada acción y quién enfrenta ese riesgo.",
        "feedback": {
          "correct": "Asociaste cada práctica de cuidado con el grupo de pacientes cuya necesidad atiende.",
          "incorrect": "Pregúntate qué riesgo atiende cada práctica: movimiento, caída o exposición del abdomen."
        },
        "prompt": "Clasifica cada práctica de cuidado en el grupo de pacientes al que más aplica.",
        "categories": {
          "group:rtg-2026:m27:aula-06:i2:a": "Niño",
          "group:rtg-2026:m27:aula-06:i2:b": "Adulto mayor",
          "group:rtg-2026:m27:aula-06:i2:c": "Paciente embarazada"
        },
        "items": {
          "item:rtg-2026:m27:aula-06:i2:3": "Hablar de frente, despacio y sin gritar",
          "item:rtg-2026:m27:aula-06:i2:1": "Frases simples, sin preguntas de sí o no",
          "item:rtg-2026:m27:aula-06:i2:2": "Banda o soporte de espuma, nunca fuerza",
          "item:rtg-2026:m27:aula-06:i2:4": "Paso despejado sin alfombras sueltas y buena luz",
          "item:rtg-2026:m27:aula-06:i2:5": "Dejar el abdomen fuera del haz mediante colimación",
          "item:rtg-2026:m27:aula-06:i2:6": "Llevar las inquietudes sobre el bebé al equipo"
        }
      },
      "interaction:rtg-2026:m27:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: La Sra. Marta tiene equilibrio inestable y llegó con el apoyo que usa para caminar, que quedó fuera de alcance. Toca ese apoyo.",
        "help": "Separa los elementos fijos de la sala del apoyo que ella trajo consigo.",
        "feedback": {
          "correct": "Sí: su andador quedó fuera de alcance; avisa al equipo antes de que camine hacia él y sigue el protocolo del servicio.",
          "incorrect": "Ese elemento no es el apoyo para caminar que ella trajo consigo. Busca su propio apoyo fuera de alcance."
        },
        "prompt": "La Sra. Marta tiene equilibrio inestable y llegó con el apoyo que usa para caminar, que quedó fuera de alcance. Toca ese apoyo.",
        "regions": {
          "region:rtg-2026:m27:aula-06:i3:1": "Barra de apoyo",
          "region:rtg-2026:m27:aula-06:i3:2": "Banco",
          "region:rtg-2026:m27:aula-06:i3:3": "Escalón",
          "region:rtg-2026:m27:aula-06:i3:4": "Alfombra",
          "region:rtg-2026:m27:aula-06:i3:5": "Andador"
        }
      },
      "interaction:rtg-2026:m27:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Lia quiere escuchar cómo organizas lo que comunicas al equipo cuando llegan tres pacientes al mismo tiempo.",
        "help": "¿Qué coordinas con el equipo y qué decides por tu cuenta?",
        "feedback": {
          "correct": "Llevaste al equipo el orden de atención y el mareo de la acompañante en lugar de decidir por tu cuenta.",
          "incorrect": "Vuelve a leer el concepto: la prioridad y el papel de quien acompaña se coordinan con el equipo, y alguien mareado no sujeta a un niño sin aprobación del equipo."
        },
        "prompt": "Lia quiere escuchar cómo organizas lo que comunicas al equipo cuando llegan tres pacientes al mismo tiempo.",
        "turns": {
          "turn:rtg-2026:m27:aula-06:i4:1": {
            "line": "La paciente embarazada con examen aprobado llega junto con el niño de tres años que necesita apoyo. ¿Por dónde empiezas?",
            "options": {
              "option:rtg-2026:m27:aula-06:i4:1a": {
                "label": "Atiendo a quien entró primero y resuelvo el resto después.",
                "reply": "Entonces el orden depende solo de quién llegó primero."
              },
              "option:rtg-2026:m27:aula-06:i4:1b": {
                "label": "Consulto al equipo el orden y qué necesita cada caso.",
                "reply": "Así que coordinas con el equipo antes de empezar."
              },
              "option:rtg-2026:m27:aula-06:i4:1c": {
                "label": "Atiendo a ambos solo para no interrumpir al equipo ahora.",
                "reply": "¿Por tu cuenta? Cuéntame cómo manejarías eso."
              }
            }
          },
          "turn:rtg-2026:m27:aula-06:i4:2": {
            "line": "La abuela de ochenta años del niño quiere sujetarlo y se siente mareada. ¿Qué le dices al equipo?",
            "options": {
              "option:rtg-2026:m27:aula-06:i4:2a": {
                "label": "Aviso al equipo que está mareada y que ellos decidan.",
                "reply": "Entendido. Y mientras deciden, ¿dónde espera ella?"
              },
              "option:rtg-2026:m27:aula-06:i4:2b": {
                "label": "La dejo sujetarlo de pie y sin delantal para avanzar rápido.",
                "reply": "¿De pie y sin delantal solo para ahorrar tiempo?"
              },
              "option:rtg-2026:m27:aula-06:i4:2c": {
                "label": "Le pido que espere de pie en el pasillo sin ningún apoyo cerca.",
                "reply": "¿De pie sola en el pasillo? Piensa bien en eso."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m27:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Un abuelo de ochenta años quiere acompañar a su nieta de tres años. Juzga cada afirmación.",
        "help": "Él es a la vez acompañante y adulto mayor: ¿qué cuidados aplican a ambos papeles?",
        "feedback": {
          "correct": "Combinaste el papel acordado del acompañante, la protección plomada, la prevención de caídas y el habla adaptada.",
          "incorrect": "Vuelve a leer el concepto: confirma papel y protección, despeja el paso, exige delantal al sujetar y habla de frente y despacio."
        },
        "prompt": "Un abuelo de ochenta años quiere acompañar a su nieta de tres años. Juzga cada afirmación.",
        "statements": {
          "statement:rtg-2026:m27:aula-06:i5:1": {
            "text": "El equipo confirma su papel y su protección antes de permanecer en la sala.",
            "explanation": "Verdadero: toda persona que permanece tiene su papel y protección confirmados con el equipo."
          },
          "statement:rtg-2026:m27:aula-06:i5:2": {
            "text": "Si su equilibrio es inestable, mantén su paso libre de alfombras sueltas.",
            "explanation": "Verdadero: una alfombra suelta en el suelo es un riesgo de caída para alguien con equilibrio inestable."
          },
          "statement:rtg-2026:m27:aula-06:i5:3": {
            "text": "Puede sujetar a su nieta sin delantal plomado si es solo un momento.",
            "explanation": "Quien sujeta a un niño usa delantal plomado y mantiene su cuerpo fuera del haz, incluso un instante."
          },
          "statement:rtg-2026:m27:aula-06:i5:4": {
            "text": "Ponerse de frente y hablar despacio ayuda si tiene audición reducida.",
            "explanation": "Verdadero: ponerse de frente y hablar despacio sin gritar ayuda cuando la audición está reducida."
          }
        }
      },
      "step:rtg-2026:m27:aula-06:fecho": {
        "kind": "presentation",
        "title": "Tres pacientes, una sala",
        "body": "Ya asocias cada paciente con su adaptación adecuada y mantienes las decisiones del equipo con el equipo: decidir el examen y fijar el blindaje de contacto. Ante la duda, detente, describe y pide apoyo.",
        "dialogue": {
          "lines": [
            {
              "text": "Adaptar significa cuidar a la persona que tienes delante, dentro de lo que decidió el equipo."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m27:aula-01:c1": {
      "prompt": "Un niño de dos años se niega a acostarse en la mesa. ¿Qué frase coincide con lo enseñado en esta lección?",
      "options": {
        "option:rtg-2026:m27:aula-01:c1:a": "¿Quieres acostarte ahora?",
        "option:rtg-2026:m27:aula-01:c1:b": "Si no te acuestas, no vamos a terminar nunca.",
        "option:rtg-2026:m27:aula-01:c1:c": "Quédate quieto, es rápido, no hay nada que explicar.",
        "option:rtg-2026:m27:aula-01:c1:d": "Vamos a acostarnos en la mesa ahora y voy contando cada paso."
      },
      "feedback": {
        "correct": "Sí: una frase simple y concreta que explica cada paso a medida que ocurre.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m27:aula-01:c2": {
      "prompt": "Un adolescente llega con su madre para un examen. ¿A quién le explicas el procedimiento?",
      "options": {
        "option:rtg-2026:m27:aula-01:c2:a": "Directo a él, y le pregunto si quiere a su madre cerca.",
        "option:rtg-2026:m27:aula-01:c2:b": "Solo a la madre, porque el paciente es menor de edad.",
        "option:rtg-2026:m27:aula-01:c2:c": "A nadie, porque ya sabe cómo funcionan los exámenes.",
        "option:rtg-2026:m27:aula-01:c2:d": "A ambos, pero solo después de terminar la exposición."
      },
      "feedback": {
        "correct": "Sí: el adolescente es el paciente, recibe la explicación directamente y decide si quiere a su madre cerca.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m27:aula-02:c1": {
      "prompt": "¿Cuál de estas es la primera opción para mantener quieto a un niño?",
      "options": {
        "option:rtg-2026:m27:aula-02:c1:a": "Pedir a otro paciente que ayude a sujetar al niño",
        "option:rtg-2026:m27:aula-02:c1:b": "Apretar la banda hasta que el niño deje de resistirse",
        "option:rtg-2026:m27:aula-02:c1:c": "Tranquilizarlo y usar un soporte aprobado por el servicio",
        "option:rtg-2026:m27:aula-02:c1:d": "Sujetar al niño con las manos desde el comienzo"
      },
      "feedback": {
        "correct": "Sí: la conversación y un elemento de apoyo aprobado van antes de la sujeción manual.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m27:aula-02:c2": {
      "prompt": "¿Qué situación no permite nunca la inmovilización?",
      "options": {
        "option:rtg-2026:m27:aula-02:c2:a": "Una banda holgada sobre las piernas que no aprieta",
        "option:rtg-2026:m27:aula-02:c2:b": "Un soporte de espuma aprobado colocado junto al cuerpo",
        "option:rtg-2026:m27:aula-02:c2:c": "Una madre, padre o tutor con protección junto a la mesa, fuera del haz",
        "option:rtg-2026:m27:aula-02:c2:d": "Una banda en el tórax tan apretada que acorta la respiración"
      },
      "feedback": {
        "correct": "Sí: ningún apoyo puede interferir con la respiración; una banda apretada es uso de fuerza.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m27:aula-03:c1": {
      "prompt": "¿Qué ocurre cuando se abre el campo más allá de la región de interés en un niño?",
      "options": {
        "option:rtg-2026:m27:aula-03:c1:a": "Se exponen partes extra del cuerpo sin necesidad",
        "option:rtg-2026:m27:aula-03:c1:b": "La imagen sale más nítida en la región solicitada",
        "option:rtg-2026:m27:aula-03:c1:c": "Baja la probabilidad de repetir la imagen",
        "option:rtg-2026:m27:aula-03:c1:d": "Ya no se necesitan elementos de apoyo"
      },
      "feedback": {
        "correct": "Sí: un campo abierto expone anatomía que la solicitud de examen no incluye.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m27:aula-03:c2": {
      "prompt": "¿Qué define la región que debe cubrir el campo luminoso?",
      "options": {
        "option:rtg-2026:m27:aula-03:c2:a": "El estudiante, calculando a ojo sobre el niño",
        "option:rtg-2026:m27:aula-03:c2:b": "La madre, padre o tutor que acompaña al niño",
        "option:rtg-2026:m27:aula-03:c2:c": "La solicitud de examen y el protocolo del servicio",
        "option:rtg-2026:m27:aula-03:c2:d": "El niño, según dónde sienta molestia"
      },
      "feedback": {
        "correct": "Sí: la solicitud y el protocolo especifican la región y tú colimas a ella.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m27:aula-04:c1": {
      "prompt": "Un adulto mayor tiene dificultad para oír. ¿Qué enfoque ayuda más?",
      "options": {
        "option:rtg-2026:m27:aula-04:c1:a": "Ponerse de frente, hablar despacio y sin gritar",
        "option:rtg-2026:m27:aula-04:c1:b": "Hablar muy fuerte desde el otro extremo de la sala",
        "option:rtg-2026:m27:aula-04:c1:c": "Hablar rápido para que el examen termine pronto",
        "option:rtg-2026:m27:aula-04:c1:d": "Hablar solo con su acompañante sin mirarlo"
      },
      "feedback": {
        "correct": "Sí: ponte de frente al paciente, habla despacio sin gritar y confirma que entendió.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m27:aula-04:c2": {
      "prompt": "¿Qué condición de la sala aumenta el riesgo de caída en alguien con equilibrio inestable?",
      "options": {
        "option:rtg-2026:m27:aula-04:c2:a": "Una barra de apoyo firme junto al receptor",
        "option:rtg-2026:m27:aula-04:c2:b": "Una alfombra con una esquina suelta en el paso",
        "option:rtg-2026:m27:aula-04:c2:c": "Un banco fuera del paso junto al receptor",
        "option:rtg-2026:m27:aula-04:c2:d": "Buena iluminación en el camino hacia el receptor"
      },
      "feedback": {
        "correct": "Sí: una esquina suelta puede enganchar un pie y provocar una caída.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m27:aula-05:c1": {
      "prompt": "¿Quién decide si realizar, posponer o cambiar un examen en una paciente embarazada?",
      "options": {
        "option:rtg-2026:m27:aula-05:c1:a": "El equipo, siguiendo el protocolo del servicio",
        "option:rtg-2026:m27:aula-05:c1:b": "El estudiante, después de conversar con la paciente",
        "option:rtg-2026:m27:aula-05:c1:c": "La paciente sola justo al momento de exponer",
        "option:rtg-2026:m27:aula-05:c1:d": "El acompañante, si nota ansiosa a la paciente"
      },
      "feedback": {
        "correct": "Sí: la decisión corresponde al equipo según el protocolo del servicio.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m27:aula-05:c2": {
      "prompt": "Paula pregunta si el examen es seguro para su bebé. ¿Qué respuesta corresponde al papel del estudiante?",
      "options": {
        "option:rtg-2026:m27:aula-05:c2:a": "Garantizar que el examen no conlleva ningún riesgo",
        "option:rtg-2026:m27:aula-05:c2:b": "Decirle que el examen debería cancelarse",
        "option:rtg-2026:m27:aula-05:c2:c": "Explicar cada paso y avisar al equipo",
        "option:rtg-2026:m27:aula-05:c2:d": "Cambiar de tema hasta que se le olvide"
      },
      "feedback": {
        "correct": "Sí: explica con calma qué ocurrirá y lleva su consulta al equipo sin hacer promesas.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m27:aula-06:c1": {
      "prompt": "¿Qué regla aplica a los tres grupos de pacientes en esta unidad?",
      "options": {
        "option:rtg-2026:m27:aula-06:c1:a": "El estudiante cambia el examen cuando le parece mejor",
        "option:rtg-2026:m27:aula-06:c1:b": "El equipo decide si realizar, posponer o cambiar el examen",
        "option:rtg-2026:m27:aula-06:c1:c": "La política de blindaje de contacto es igual en todas partes",
        "option:rtg-2026:m27:aula-06:c1:d": "La fuerza es el apoyo más rápido si alguien no colabora"
      },
      "feedback": {
        "correct": "Sí: en los tres grupos, la decisión clínica sobre el examen corresponde al equipo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m27:aula-06:c2": {
      "prompt": "¿Qué par relaciona al paciente con la adaptación adecuada?",
      "options": {
        "option:rtg-2026:m27:aula-06:c2:a": "Adulto mayor con audición reducida: de frente, despacio",
        "option:rtg-2026:m27:aula-06:c2:b": "Niño pequeño: hacer una pregunta de sí o no para empezar",
        "option:rtg-2026:m27:aula-06:c2:c": "Paciente embarazada: abrir mucho el campo por si acaso",
        "option:rtg-2026:m27:aula-06:c2:d": "Adulto mayor con piel frágil: tirar de su brazo"
      },
      "feedback": {
        "correct": "Sí: ponerse de frente y hablar despacio sin gritar ayuda cuando la audición está reducida.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m27:aula-01": {
      "hook": "Completa la frase: con un lactante, hablo sobre todo con...",
      "guided": {
        "prompt": "Con un lactante, ¿con quién hablas principalmente y cómo?",
        "options": {
          "option:rtg-2026:m27:aula-01:rg:a": "Con el lactante, usando explicaciones técnicas largas",
          "option:rtg-2026:m27:aula-01:rg:b": "Con nadie, para que la sala de imagen quede en silencio",
          "option:rtg-2026:m27:aula-01:rg:c": "Con la madre, padre o tutor, explicando cada paso",
          "option:rtg-2026:m27:aula-01:rg:d": "Con la madre, padre o tutor, pero solo al final"
        },
        "feedback": {
          "correct": "Sí: la madre, padre o tutor recibe la explicación de cada paso.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Una abuela quiere entrar en la sala para calmar a su nieto. ¿Cómo debe responder el estudiante?",
        "options": {
          "option:rtg-2026:m27:aula-01:rt:a": "Pase; los abuelos siempre pueden quedarse adentro.",
          "option:rtg-2026:m27:aula-01:rt:b": "Confirmaré con el equipo su papel y su protección.",
          "option:rtg-2026:m27:aula-01:rt:c": "Mejor espere afuera sin consultar con el equipo.",
          "option:rtg-2026:m27:aula-01:rt:d": "Pase, pero espere hasta después de la primera exposición."
        },
        "feedback": {
          "correct": "Sí: toda persona que permanezca tiene su papel y protección confirmados con el equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m27:aula-02": {
      "hook": "Completa la frase: si el niño sigue moviéndose, primero...",
      "guided": {
        "prompt": "El niño sigue moviéndose incluso con la banda puesta. ¿Cuál es el primer paso del estudiante?",
        "options": {
          "option:rtg-2026:m27:aula-02:rg:a": "Apretar más la banda hasta que pare",
          "option:rtg-2026:m27:aula-02:rg:b": "Pedir a otro paciente que ayude a sujetarlo",
          "option:rtg-2026:m27:aula-02:rg:c": "Sujetar al niño dentro del campo luminoso",
          "option:rtg-2026:m27:aula-02:rg:d": "Describirlo al equipo y esperar indicaciones"
        },
        "feedback": {
          "correct": "Sí: describes lo que ves y esperas, porque el equipo elige el apoyo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un padre quiere sujetar a su hijo, no lleva delantal y acerca la mano al campo luminoso. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m27:aula-02:rt:a": "Dejarlo, porque es el padre y conoce bien a su hijo",
          "option:rtg-2026:m27:aula-02:rt:b": "Avisar antes al equipo: delantal y manos fuera del haz",
          "option:rtg-2026:m27:aula-02:rt:c": "Exponer rápido para que el examen termine cuanto antes",
          "option:rtg-2026:m27:aula-02:rt:d": "Enviarlo solo al pasillo sin avisar al equipo"
        },
        "feedback": {
          "correct": "Sí: el delantal plomado y mantener las manos fuera del haz se confirman con el equipo antes de exponer.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m27:aula-03": {
      "hook": "Completa la frase: colima el campo a la región de interés y nunca más allá de esa...",
      "guided": {
        "prompt": "¿Cuál es el objetivo de colimar el campo a la región de interés en un niño?",
        "options": {
          "option:rtg-2026:m27:aula-03:rg:a": "Mantener quieto al niño sin usar soportes",
          "option:rtg-2026:m27:aula-03:rg:b": "Exponer solo la región incluida en la solicitud",
          "option:rtg-2026:m27:aula-03:rg:c": "Evitar verificar el campo luminoso antes de exponer",
          "option:rtg-2026:m27:aula-03:rg:d": "Cambiar el examen solicitado por uno más corto"
        },
        "feedback": {
          "correct": "Sí: una colimación ajustada cubre únicamente la región de interés.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Duda abre mucho el campo \"por si acaso\" en un niño. ¿Qué le sugieres?",
        "options": {
          "option:rtg-2026:m27:aula-03:rt:a": "Dejarlo amplio, porque resulta más seguro",
          "option:rtg-2026:m27:aula-03:rt:b": "Cerrar tanto el campo que recorte la anatomía",
          "option:rtg-2026:m27:aula-03:rt:c": "Omitir la verificación del campo luminoso y exponer",
          "option:rtg-2026:m27:aula-03:rt:d": "Colimar el campo a la región del protocolo"
        },
        "feedback": {
          "correct": "Sí: colima a la región definida por el protocolo y verifícalo con el campo luminoso.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m27:aula-04": {
      "hook": "Completa la frase: para alguien con equilibrio inestable, mantén el paso libre de...",
      "guided": {
        "prompt": "¿Qué acción ayuda a un adulto mayor con equilibrio inestable?",
        "options": {
          "option:rtg-2026:m27:aula-04:rg:a": "Retirar alfombras sueltas y obstáculos del paso",
          "option:rtg-2026:m27:aula-04:rg:b": "Pedirle que se apure para que el examen dure menos",
          "option:rtg-2026:m27:aula-04:rg:c": "Alejar su apoyo para que se mantenga independiente",
          "option:rtg-2026:m27:aula-04:rg:d": "Dejar una alfombra suelta para acolchar el suelo"
        },
        "feedback": {
          "correct": "Sí: un paso despejado sin alfombras sueltas reduce el riesgo de caída.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un adulto mayor con piel frágil necesita cambiar de posición en la mesa. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m27:aula-04:rt:a": "Tirar rápido de su brazo para ahorrar tiempo",
          "option:rtg-2026:m27:aula-04:rt:b": "Decirle que se dé vuelta rápido por sí solo",
          "option:rtg-2026:m27:aula-04:rt:c": "Moverlo despacio y con suavidad junto con el equipo",
          "option:rtg-2026:m27:aula-04:rt:d": "Omitir el cambio de posición por tu cuenta"
        },
        "feedback": {
          "correct": "Sí: mover despacio y con suavidad con apoyo del equipo protege la piel frágil.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m27:aula-05": {
      "hook": "Completa la frase: una vez que el equipo aprueba el examen, mantengo el abdomen fuera del...",
      "guided": {
        "prompt": "Una vez aprobado el examen por el equipo, ¿qué exige proteger el abdomen en el posicionamiento y el campo?",
        "options": {
          "option:rtg-2026:m27:aula-05:rg:a": "Abrir mucho el campo para que no se corte nada",
          "option:rtg-2026:m27:aula-05:rg:b": "Omitir la verificación del campo luminoso al exponer",
          "option:rtg-2026:m27:aula-05:rg:c": "Mantener el abdomen fuera del haz con colimación ajustada",
          "option:rtg-2026:m27:aula-05:rg:d": "Cambiar el examen si el campo parece demasiado grande"
        },
        "feedback": {
          "correct": "Sí: un buen posicionamiento y la colimación ajustada dejan el abdomen fuera del haz.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Una compañera dice que pospondrá por precaución el examen de una paciente embarazada. ¿Qué señalas?",
        "options": {
          "option:rtg-2026:m27:aula-05:rt:a": "Buena idea; posponer es siempre la opción más segura",
          "option:rtg-2026:m27:aula-05:rt:b": "Posponer es decisión del equipo, no de un estudiante",
          "option:rtg-2026:m27:aula-05:rt:c": "Posponer funciona solo si la paciente está de acuerdo",
          "option:rtg-2026:m27:aula-05:rt:d": "Cambia tú mismo el examen para que ella no lo posponga"
        },
        "feedback": {
          "correct": "Sí: realizar, posponer o cambiar un examen siempre es decisión del equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m27:aula-06": {
      "hook": "Completa la frase: ante la duda, me detengo, describo y...",
      "guided": {
        "prompt": "Cuando tienes una duda sobre uno de estos pacientes, ¿cuál es el paso del estudiante?",
        "options": {
          "option:rtg-2026:m27:aula-06:rg:a": "Decidir por tu cuenta para ahorrar tiempo en la sala",
          "option:rtg-2026:m27:aula-06:rg:b": "Esperar a que la inquietud pase sin decirle a nadie",
          "option:rtg-2026:m27:aula-06:rg:c": "Hacer una pausa, describir lo que ves y pedir apoyo al equipo",
          "option:rtg-2026:m27:aula-06:rg:d": "Seguir adelante con el examen y anotar la duda luego"
        },
        "feedback": {
          "correct": "Sí: detenerse, describir y pedir apoyo es el paso del estudiante.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un lactante llega con su padre, quien aprieta mucho la banda \"por si acaso\". ¿Qué haces?",
        "options": {
          "option:rtg-2026:m27:aula-06:rt:a": "Dejarla así, porque el padre conoce mejor a su hijo",
          "option:rtg-2026:m27:aula-06:rt:b": "Apretarla más para que el lactante no se mueva nada",
          "option:rtg-2026:m27:aula-06:rt:c": "Pedirle que afloje la banda y avisar al equipo",
          "option:rtg-2026:m27:aula-06:rt:d": "Quitar la banda y sujetar al lactante sin delantal"
        },
        "feedback": {
          "correct": "Sí: pide que la afloje y avisa al equipo, porque una banda nunca debe apretar.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
