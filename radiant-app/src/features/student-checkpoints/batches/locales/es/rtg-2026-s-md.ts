// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_S_MD_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:s-md",
  "unitId": "unit:rtg-2026:s-md",
  "contentVersion": "rtg-2026-s-md-v1",
  "locale": "es",
  "materialSha256": "523f3a58eda5f8b2d6be9f005163f4cdf26e03d1462d8c49f7efcf1f932a6a71",
  "presentation": {
    "title": "Profundización en mamografía y densitometría",
    "description": "Profundiza anatomía mamaria, física, posicionamiento, criterios, tecnologías y DXA en simulación supervisada. Entrena cobertura y registro sin interpretar, y no acredita operación real.",
    "unitTitle": "Profundización en mamografía y densitometría",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Profundización en mamografía y densitometría."
    }
  },
  "activities": {
    "activity:rtg-2026:s-md:aula-01": {
      "step:rtg-2026:s-md:aula-01:abertura": {
        "kind": "presentation",
        "title": "Anatomía mamaria y comunicación con el paciente",
        "body": "Hoy ubicarás los límites de la mama e iniciarás el examen con respeto, consentimiento y una señal acordada para pausar.",
        "dialogue": {
          "setting": "Sala de mamografía del servicio docente",
          "lines": [
            {
              "text": "Sé señalar la mama en una imagen. Pero al momento de tocar a alguien, me bloqueé hasta con el maniquí."
            },
            {
              "text": "La última vez nadie me explicó nada. Solo apretaron y listo. Me dio miedo volver.",
              "name": "Sra. Celia"
            },
            {
              "text": "¿Qué le dirías antes de tocarla? ¿Y qué haces si te pide que te detengas?"
            }
          ]
        }
      },
      "step:rtg-2026:s-md:aula-01:conceito": {
        "kind": "presentation",
        "title": "Hay una persona aquí, no solo una mama",
        "body": "La mama descansa sobre el pectoral mayor y cubre más área de lo que parece: del borde del esternón a la línea axilar anterior, de la segunda a la sexta costilla. La grasa posterior en la imagen indica movilización sin perder glándula. Por eso posicionar requiere contacto, y el contacto requiere consentimiento. Orden enseñado: confirmar el nombre, preguntar por embarazo e implantes, explicar la compresión, acordar señal de dolor y pedir permiso para tocar. Sin falsa familiaridad; un paciente en la sala a la vez. Si pide detenerse, te detienes. Implantes, posible embarazo o dolor que no cede: detente, avisa al equipo y sigue el protocolo.",
        "keyPoints": [
          "Límites: esternón, línea axilar anterior, segunda y sexta costillas.",
          "Explicar, acordar una señal de dolor y pedir permiso antes de tocar.",
          "El pedido de detenerse se respeta. Las dudas van al equipo."
        ]
      },
      "interaction:rtg-2026:s-md:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Ya viste cómo comienza la atención en mamografía. ¿Qué debe ocurrir antes de tocar a la persona?",
        "help": "Piensa qué necesita saber la persona para poder decir que sí.",
        "feedback": {
          "correct": "Sí. La persona entiende qué ocurrirá y puede dar su acuerdo antes del primer contacto.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Ya viste cómo comienza la atención en mamografía. ¿Qué debe ocurrir antes de tocar a la persona?",
        "options": {
          "option:rtg-2026:s-md:aula-01:i1:a": {
            "label": "Iniciar la compresión muy despacio",
            "explanation": "Comprimir despacio ayuda, pero ya implica tocar. Repasa qué viene antes del primer contacto."
          },
          "option:rtg-2026:s-md:aula-01:i1:b": {
            "label": "Explicar el examen y pedir permiso",
            "explanation": "Sí. La persona entiende qué ocurrirá y puede dar su acuerdo antes del primer contacto."
          },
          "option:rtg-2026:s-md:aula-01:i1:c": {
            "label": "Ajustar la altura del equipo a ella",
            "explanation": "Ajustar el equipo es parte de la técnica, pero no sustituye la conversación. Repasa la secuencia de acogida."
          },
          "option:rtg-2026:s-md:aula-01:i1:d": {
            "label": "Revisar la imagen del examen previo",
            "explanation": "Un examen previo puede ayudar al equipo, pero no autoriza el contacto. Quien debe aceptar es el paciente."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada límite de la mama con su referencia en el tórax.",
        "help": "Medial apunta hacia el centro del cuerpo. Lateral apunta hacia el brazo.",
        "feedback": {
          "correct": "La mama abarca más área de lo que sugiere su superficie. Saberlo explica por qué traccionar y elevar forman parte del posicionamiento.",
          "incorrect": "Algún límite quedó invertido. Repasa el concepto: medial es el lado del esternón y lateral es el lado de la axila."
        },
        "prompt": "Relaciona cada límite de la mama con su referencia en el tórax.",
        "pairs": {
          "pair:rtg-2026:s-md:aula-01:i2:1": {
            "left": "Límite medial",
            "right": "Borde del esternón"
          },
          "pair:rtg-2026:s-md:aula-01:i2:2": {
            "left": "Límite lateral",
            "right": "Línea axilar anterior"
          },
          "pair:rtg-2026:s-md:aula-01:i2:3": {
            "left": "Límite superior",
            "right": "Segunda costilla, cerca de la clavícula"
          },
          "pair:rtg-2026:s-md:aula-01:i2:4": {
            "left": "Límite inferior",
            "right": "Sexta costilla"
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: En el orden enseñado en esta lección, organiza el inicio del examen simulado.",
        "help": "Si algo impide continuar, conviene saberlo antes de explicar la compresión.",
        "feedback": {
          "correct": "Primero quién es la persona y si algo modifica el examen. Luego qué va a ocurrir. El contacto queda al final.",
          "incorrect": "El contacto llegó demasiado pronto o la identificación demasiado tarde. Repasa la secuencia en el concepto."
        },
        "prompt": "En el orden enseñado en esta lección, organiza el inicio del examen simulado.",
        "items": {
          "item:rtg-2026:s-md:aula-01:i3:2": "Preguntar por posible embarazo e implantes",
          "item:rtg-2026:s-md:aula-01:i3:1": "Confirmar el nombre completo del paciente",
          "item:rtg-2026:s-md:aula-01:i3:4": "Acordar cómo avisará si siente dolor",
          "item:rtg-2026:s-md:aula-01:i3:3": "Explicar la compresión y cuánto dura",
          "item:rtg-2026:s-md:aula-01:i3:5": "Pedir permiso para tocar"
        }
      },
      "interaction:rtg-2026:s-md:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces en este instante?",
        "help": "¿Qué puede cambiar esta información en el examen y quién responde por ese cambio?",
        "feedback": {
          "correct": "Haces una pausa, transmites la información y dejas la técnica a quienes responden por ella. Luego documentas lo que informó el paciente.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces en este instante?",
        "context": "En la simulación ya estás ajustando la altura del equipo cuando la Sra. Celia dice: \"Olvidé mencionar que tengo implantes en ambas mamas\". La solicitud no incluía ese dato.",
        "options": {
          "option:rtg-2026:s-md:aula-01:i4:a": {
            "label": "Comprimir como siempre y seguir con el examen",
            "explanation": "Eso implica decidir la técnica por tu cuenta. Los implantes modifican el examen y la conducta está en el protocolo del servicio."
          },
          "option:rtg-2026:s-md:aula-01:i4:b": {
            "label": "Desplazar el implante solo antes de comprimir",
            "explanation": "Existe una maniobra para ello, pero no es decisión tuya en la simulación. Detente y lleva el dato al equipo."
          },
          "option:rtg-2026:s-md:aula-01:i4:c": {
            "label": "Detenerte, avisar al equipo y seguir protocolo",
            "explanation": "Haces una pausa, transmites la información y dejas la técnica a quienes responden por ella. Luego documentas lo que informó el paciente."
          },
          "option:rtg-2026:s-md:aula-01:i4:d": {
            "label": "Decirle que no podrá hacerse el examen",
            "explanation": "Las personas con implantes sí se hacen mamografías, con rutina propia. Decir que no puede es decidir por el equipo."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces en la simulación?",
        "help": "¿Qué acordaron antes de empezar? Acaba de usar ese acuerdo.",
        "feedback": {
          "correct": "El pedido de detenerse vale siempre. Tras escucharlo, el equipo decide cómo seguir y se documenta lo que quedó limitado.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces en la simulación?",
        "context": "El Sr. Renato acudió para una mamografía y se ve claramente incómodo. En medio de la compresión dice: \"Por favor, deténgase, no lo soporto\". La exposición aún no comenzó.",
        "options": {
          "option:rtg-2026:s-md:aula-01:i5:a": {
            "label": "Detenerte, escucharlo y llamar al equipo",
            "explanation": "El pedido de detenerse vale siempre. Tras escucharlo, el equipo decide cómo seguir y se documenta lo que quedó limitado."
          },
          "option:rtg-2026:s-md:aula-01:i5:b": {
            "label": "Mantener la presión, pues solo falta disparar",
            "explanation": "Continuar contra su pedido rompe el acuerdo con él. La compresión debe ser tolerable."
          },
          "option:rtg-2026:s-md:aula-01:i5:c": {
            "label": "Decirle que los hombres no necesitan este examen",
            "explanation": "La mama masculina también se examina. Ese comentario lo incomoda y no atiende su pedido."
          },
          "option:rtg-2026:s-md:aula-01:i5:d": {
            "label": "Aumentar la fuerza para terminar más rápido",
            "explanation": "Más fuerza implica más dolor, lo opuesto a lo que pidió. Repasa lo acordado sobre la señal de dolor."
          }
        }
      },
      "step:rtg-2026:s-md:aula-01:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Puedes ubicar los límites de la mama, iniciar el examen en un orden claro y sabes que el pedido de detenerse se respeta. Implantes, posible embarazo o dolor que no cede van al equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "Un paciente que se siente escuchado se relaja. Y un paciente relajado es más fácil de posicionar, sin apretar más."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-md:aula-02": {
      "step:rtg-2026:s-md:aula-02:abertura": {
        "kind": "presentation",
        "title": "Equipo, física y protección radiológica",
        "body": "Hoy predecirás cómo el espesor, la compresión y la energía cambian dosis y nitidez, e indicarás cuándo no usar el equipo.",
        "dialogue": {
          "setting": "Laboratorio de física del servicio docente",
          "lines": [
            {
              "text": "Si bajo la energía para ganar más contraste, la dosis también baja, ¿verdad? Menos energía, menos radiación."
            },
            {
              "text": "Esa cuenta engaña a mucha gente. Y revisa la paleta antes de pensar en energía. Hay días en que es lo primero en tu lista."
            },
            {
              "text": "Sigamos el haz. ¿Qué ocurre con lo que llega al detector cuando cambia la energía?"
            }
          ]
        }
      },
      "step:rtg-2026:s-md:aula-02:conceito": {
        "kind": "presentation",
        "title": "Relaciones, no recetas",
        "body": "Efecto talón anódico: más fotones del lado del cátodo, junto a la pared torácica. El filtro retira fotones de baja energía y la paleta uniformiza el espesor. Menos espesor implica menos exposición y dosis. Compresión insuficiente alarga la exposición y causa borrosidad. Bajar el kVp por contraste exige más mAs y dosis. La dosis glandular media es un indicador probado en PMMA, no un cálculo por paciente. El rango de 150 N a 200 N es la fuerza máxima probada de compresión motorizada, no meta clínica. Paleta fisurada o fallo del CAE: detente y avisa. Durante la exposición, todos detrás del vidrio plomado. Personal capacitado hace la evaluación diaria.",
        "keyPoints": [
          "Menos espesor significa menos exposición y menos dosis.",
          "Bajar el kVp para ganar contraste exige más mAs y más dosis.",
          "La dosis glandular media es un indicador del sistema, no un cálculo por paciente."
        ]
      },
      "interaction:rtg-2026:s-md:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Ya viste la función de la compresión en mamografía. Cuando reduce el espesor de la mama, ¿qué ocurre con la dosis?",
        "help": "Piensa cuánto tejido debe atravesar el haz para llegar al detector.",
        "feedback": {
          "correct": "Menos espesor exige menos exposición y, con ello, menor dosis absorbida en el tejido glandular.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Ya viste la función de la compresión en mamografía. Cuando reduce el espesor de la mama, ¿qué ocurre con la dosis?",
        "options": {
          "option:rtg-2026:s-md:aula-02:i1:a": {
            "label": "Sube, porque la mama se vuelve más densa",
            "explanation": "Es al revés. Menos tejido por atravesar requiere menos exposición."
          },
          "option:rtg-2026:s-md:aula-02:i1:b": {
            "label": "Sigue igual, porque el kVp la determina",
            "explanation": "La técnica importa, pero el espesor también incide en la exposición necesaria. Repasa la función de la compresión."
          },
          "option:rtg-2026:s-md:aula-02:i1:c": {
            "label": "Depende solo del tamaño de la paleta",
            "explanation": "La paleta es el medio, no la causa. Lo que importa es cuánto tejido atraviesa el haz."
          },
          "option:rtg-2026:s-md:aula-02:i1:d": {
            "label": "Tiende a bajar, con menos exposición",
            "explanation": "Menos espesor exige menos exposición y, con ello, menor dosis absorbida en el tejido glandular."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En un esquema didáctico se reduce el kVp para mejorar el contraste y la cantidad de fotones que llega al detector debe mantenerse igual. ¿Qué predices?",
        "help": "¿Un fotón de menor energía atraviesa la mama con mayor o menor facilidad?",
        "feedback": {
          "correct": "Con menos energía, la mama atenúa más. Para mantener los fotones en el detector se necesita más mAs, y la dosis acompaña.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En un esquema didáctico se reduce el kVp para mejorar el contraste y la cantidad de fotones que llega al detector debe mantenerse igual. ¿Qué predices?",
        "options": {
          "option:rtg-2026:s-md:aula-02:i2:a": {
            "label": "El mAs sube y la dosis también sube",
            "explanation": "Con menos energía, la mama atenúa más. Para mantener los fotones en el detector se necesita más mAs, y la dosis acompaña."
          },
          "option:rtg-2026:s-md:aula-02:i2:b": {
            "label": "El mAs baja y la dosis también baja",
            "explanation": "Este es el error frecuente: parece que menos energía equivale a menos radiación. Con más atenuación, la exposición debe subir."
          },
          "option:rtg-2026:s-md:aula-02:i2:c": {
            "label": "El mAs sigue igual y solo baja la dosis",
            "explanation": "Si nada compensa, llegan menos fotones al detector. El escenario exige compensación."
          },
          "option:rtg-2026:s-md:aula-02:i2:d": {
            "label": "El mAs baja, pero la dosis termina subiendo",
            "explanation": "La dosis subiría solo con más exposición, y aquí bajaste el mAs. Repasa el sentido de la compensación."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada parte de la cadena de imagen con su efecto en el examen.",
        "help": "Empieza por el elemento cuyo efecto explicas con más seguridad.",
        "feedback": {
          "correct": "Conectaste cada parte con lo que cambia en el examen. Ese razonamiento explica el protocolo sin memorizar valores.",
          "incorrect": "Un par no encaja. Repasa el concepto siguiendo el trayecto del haz desde el tubo hasta la mama."
        },
        "prompt": "Relaciona cada parte de la cadena de imagen con su efecto en el examen.",
        "pairs": {
          "pair:rtg-2026:s-md:aula-02:i3:1": {
            "left": "Compresión insuficiente",
            "right": "Exposición más larga y borrosidad por movimiento"
          },
          "pair:rtg-2026:s-md:aula-02:i3:2": {
            "left": "Filtro metálico",
            "right": "Retira fotones de baja energía que solo sumarían dosis"
          },
          "pair:rtg-2026:s-md:aula-02:i3:3": {
            "left": "Paleta de compresión",
            "right": "Uniformiza el espesor de la parte examinada"
          },
          "pair:rtg-2026:s-md:aula-02:i3:4": {
            "left": "Efecto talón anódico",
            "right": "Más fotones del lado del cátodo, junto a la pared torácica"
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces durante esta verificación?",
        "help": "¿El problema es la imagen o la condición del equipo?",
        "feedback": {
          "correct": "La lista de verificación de seguridad del mamógrafo incluye fisuras en la paleta de compresión. Te detienes e informas.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces durante esta verificación?",
        "context": "Durante la verificación antes del primer turno simulado notas una fisura fina en la paleta de compresión. Hay pacientes esperando y un compañero dice que la fisura ni siquiera sale en la imagen.",
        "options": {
          "option:rtg-2026:s-md:aula-02:i4:a": {
            "label": "Usar la paleta con cuidado hasta la pausa",
            "explanation": "Una paleta dañada no puede usarse y tener cuidado no cambia eso. La rutina es detenerse e informar."
          },
          "option:rtg-2026:s-md:aula-02:i4:b": {
            "label": "No usar la paleta y avisar a la supervisión",
            "explanation": "La lista de verificación de seguridad del mamógrafo incluye fisuras en la paleta de compresión. Te detienes e informas."
          },
          "option:rtg-2026:s-md:aula-02:i4:c": {
            "label": "Tomar una imagen de prueba y decidir por ella",
            "explanation": "Una imagen no demuestra que la paleta sea segura. No puedes sortear este defecto con una prueba propia."
          },
          "option:rtg-2026:s-md:aula-02:i4:d": {
            "label": "Reducir la fuerza para cuidar la paleta",
            "explanation": "Comprimir menos perjudica el examen y no resuelve el defecto. Repasa qué inhabilita el equipo."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cómo respondes en la simulación?",
        "help": "¿De dónde salieron los números de esa planilla?",
        "feedback": {
          "correct": "El valor es un indicador de calidad probado por espesor. La pregunta de la Sra. Marta va al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo respondes en la simulación?",
        "context": "Duda encuentra la planilla del físico médico con valores de dosis glandular media para varios espesores de PMMA y propone: \"Usemos la fila de 4 cm para decirle a la Sra. Marta cuánta dosis recibió hoy\".",
        "options": {
          "option:rtg-2026:s-md:aula-02:i5:a": {
            "label": "De acuerdo, si su mama comprimida mide 4 cm",
            "explanation": "La planilla describe maniquíes y el sistema, no a la paciente. Aquí no se calcula la dosis de una persona."
          },
          "option:rtg-2026:s-md:aula-02:i5:b": {
            "label": "Solo si sumamos sus cuatro proyecciones",
            "explanation": "Sumarlas no convierte un indicador en dosis del paciente. El error está en usar la tabla para eso."
          },
          "option:rtg-2026:s-md:aula-02:i5:c": {
            "label": "La planilla evalúa el sistema, no a la Sra. Marta",
            "explanation": "El valor es un indicador de calidad probado por espesor. La pregunta de la Sra. Marta va al equipo."
          },
          "option:rtg-2026:s-md:aula-02:i5:d": {
            "label": "Solo tras aplicar la tolerancia de la tabla",
            "explanation": "La tolerancia sirve para evaluar el desempeño del equipo. No se convierte en un cálculo para una persona."
          }
        }
      },
      "step:rtg-2026:s-md:aula-02:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Puedes predecir el sentido de las relaciones entre compresión, espesor, energía, dosis y borrosidad, reconocer qué inhabilita el equipo y saber que los parámetros provienen del protocolo aprobado. Esta lección no acredita operación real del equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "Aquí aprendiste a explicar relaciones. Operar el equipo es otra etapa, con supervisión, en el servicio."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-md:aula-03": {
      "step:rtg-2026:s-md:aula-03:abertura": {
        "kind": "presentation",
        "title": "Posicionamiento mamográfico",
        "body": "Hoy ordenarás los pasos de la MLO en simulación y explicarás cómo la postura cambia la imagen.",
        "dialogue": {
          "setting": "Sala de mamografía con maniquí de entrenamiento",
          "lines": [
            {
              "text": "He visto una MLO borrosa con compresión excelente. El problema estaba en los pies de la paciente."
            },
            {
              "text": "¿En los pies? Pero si la mama ni siquiera toca el suelo."
            },
            {
              "text": "Antes de responder, recorre la secuencia en el maniquí. ¿Por dónde empiezas?"
            }
          ]
        }
      },
      "step:rtg-2026:s-md:aula-03:conceito": {
        "kind": "presentation",
        "title": "De la postura al pliegue inframamario",
        "body": "En la CC, el haz va de cabeza a pies y cubre tejido lateral y medial, sin la porción axilar: pliegue inframamario elevado, pezón de perfil, tú del lado medial. Orden enseñado en la MLO: girar el tubo con el soporte paralelo al pectoral mayor; ubicar la esquina del Bucky en el tercio posterior axilar; elevar el brazo sin superar el hombro y relajarlo; elevar y traccionar la mama con mano plana; abrir el pliegue y comprimir gradualmente. El ángulo varía según el cuerpo. Puntas de dedos crean pliegues. Pies atrás, rodillas flexionadas, cadera girada o talón levantado causan borrosidad. Si no es posible, detente, documenta y avisa.",
        "keyPoints": [
          "El soporte queda paralelo al pectoral mayor del paciente.",
          "Usa la mano plana. Las puntas de los dedos crean pliegues.",
          "Pies, rodillas y cadera también cambian la imagen."
        ]
      },
      "interaction:rtg-2026:s-md:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Ya revisaste criterios de cobertura. ¿En qué proyección el músculo pectoral debe extenderse hasta el nivel del pezón?",
        "help": "Compara lo que debe mostrar cada proyección estándar.",
        "feedback": {
          "correct": "Sí. Al girar el tubo en la MLO se sigue el músculo pectoral, y por eso es criterio de esta proyección.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Ya revisaste criterios de cobertura. ¿En qué proyección el músculo pectoral debe extenderse hasta el nivel del pezón?",
        "options": {
          "option:rtg-2026:s-md:aula-03:i1:a": {
            "label": "Mediolateral oblicua (MLO)",
            "explanation": "Sí. Al girar el tubo en la MLO se sigue el músculo pectoral, y por eso es criterio de esta proyección."
          },
          "option:rtg-2026:s-md:aula-03:i1:b": {
            "label": "Craneocaudal (CC), siempre",
            "explanation": "En la proyección CC el músculo pectoral aparece solo en parte de las imágenes. El requisito del nivel del pezón pertenece a otra proyección."
          },
          "option:rtg-2026:s-md:aula-03:i1:c": {
            "label": "En ambas, con la misma medida",
            "explanation": "Cada proyección tiene sus propios criterios. Repasa qué debe mostrar cada una."
          },
          "option:rtg-2026:s-md:aula-03:i1:d": {
            "label": "En ninguna: no es un criterio",
            "explanation": "Sí es un criterio. Repasa la lista de una de las proyecciones estándar."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: En el orden enseñado en esta lección, organiza la MLO en el maniquí.",
        "help": "Sin el equipo en el ángulo correcto, ninguno de los pasos siguientes se sostiene.",
        "feedback": {
          "correct": "Primero el equipo sigue al cuerpo, luego el cuerpo se acomoda y se trae la mama. La compresión completa la secuencia.",
          "incorrect": "Algo está fuera de lugar: la compresión va al final y el giro del tubo al principio. Repasa el concepto."
        },
        "prompt": "En el orden enseñado en esta lección, organiza la MLO en el maniquí.",
        "items": {
          "item:rtg-2026:s-md:aula-03:i2:1": "Girar el tubo hasta que el soporte quede paralelo al pectoral mayor",
          "item:rtg-2026:s-md:aula-03:i2:3": "Elevar el brazo sin superar el hombro y relajarlo",
          "item:rtg-2026:s-md:aula-03:i2:2": "Colocar la esquina del Bucky en el tercio posterior de la axila",
          "item:rtg-2026:s-md:aula-03:i2:4": "Elevar y traccionar la mama con la mano plana",
          "item:rtg-2026:s-md:aula-03:i2:5": "Abrir el pliegue inframamario y comprimir gradualmente"
        }
      },
      "interaction:rtg-2026:s-md:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada elemento con lo que enseña la lección sobre él.",
        "help": "Separa los efectos en la imagen de las referencias de posición en el cuerpo.",
        "feedback": {
          "correct": "Cada detalle en la sala tiene un efecto o una referencia. Saber cuál te ayuda a buscar la causa antes de culpar al equipo.",
          "incorrect": "Un par no encaja. Repasa el concepto: qué provocan manos y pies y dónde van el Bucky y el brazo."
        },
        "prompt": "Relaciona cada elemento con lo que enseña la lección sobre él.",
        "pairs": {
          "pair:rtg-2026:s-md:aula-03:i3:1": {
            "left": "Traccionar con las puntas de los dedos",
            "right": "Pliegues no deseados en la imagen"
          },
          "pair:rtg-2026:s-md:aula-03:i3:2": {
            "left": "Talón levantado durante la exposición",
            "right": "Falta de estabilidad e imagen borrosa"
          },
          "pair:rtg-2026:s-md:aula-03:i3:3": {
            "left": "Esquina del Bucky en la MLO",
            "right": "Tercio posterior de la axila"
          },
          "pair:rtg-2026:s-md:aula-03:i3:4": {
            "left": "Brazo en la MLO",
            "right": "Elevado, sin superar la altura del hombro"
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cuál es tu paso siguiente?",
        "help": "¿Qué te indica su dolor sobre continuar ahora mismo?",
        "feedback": {
          "correct": "La limitación queda registrada y el equipo decide cómo seguir. No fuerzas ni cambias el examen por tu cuenta.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cuál es tu paso siguiente?",
        "context": "En la simulación, la Sra. Dalva comenta que no puede levantar el brazo derecho desde una cirugía de hombro. Intentas posicionar el brazo para la MLO derecha y hace un gesto de dolor.",
        "options": {
          "option:rtg-2026:s-md:aula-03:i4:a": {
            "label": "Seguir intentando despacio hasta que suba",
            "explanation": "Forzar un brazo limitado causa lesión y no es decisión tuya. El dolor es señal para detenerse."
          },
          "option:rtg-2026:s-md:aula-03:i4:b": {
            "label": "Cambiar a otra proyección por tu cuenta",
            "explanation": "Cambiar proyecciones forma parte de la rutina, pero la decisión corresponde al equipo y al protocolo, no a ti."
          },
          "option:rtg-2026:s-md:aula-03:i4:c": {
            "label": "Omitir la MLO sin decir nada al respecto",
            "explanation": "Lo que limitó el examen debe documentarse y llegar al equipo. Omitirlo priva de información a quien informa."
          },
          "option:rtg-2026:s-md:aula-03:i4:d": {
            "label": "Detenerte, documentar y avisar al equipo",
            "explanation": "La limitación queda registrada y el equipo decide cómo seguir. No fuerzas ni cambias el examen por tu cuenta."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Una MLO simulada se describió como borrosa, incluso con la mama bien sujeta. Antes de sospechar del equipo, ¿qué verificas en la paciente?",
        "help": "Piensa qué parte del paciente podría moverse durante la exposición.",
        "feedback": {
          "correct": "Pies lejos del equipo, rodilla flexionada o talón levantado quitan estabilidad y el cuerpo se mueve durante la exposición.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Una MLO simulada se describió como borrosa, incluso con la mama bien sujeta. Antes de sospechar del equipo, ¿qué verificas en la paciente?",
        "options": {
          "option:rtg-2026:s-md:aula-03:i5:a": {
            "label": "Si lleva el cabello recogido",
            "explanation": "El cabello puede interponerse en el haz, pero no vuelve borrosa la imagen. Busca qué mueve el cuerpo."
          },
          "option:rtg-2026:s-md:aula-03:i5:b": {
            "label": "Sus pies, rodillas y cadera",
            "explanation": "Pies lejos del equipo, rodilla flexionada o talón levantado quitan estabilidad y el cuerpo se mueve durante la exposición."
          },
          "option:rtg-2026:s-md:aula-03:i5:c": {
            "label": "Si el pezón quedó de perfil",
            "explanation": "Ese es un criterio de imagen, pero no hace mover el cuerpo. Busca qué sostiene al paciente."
          },
          "option:rtg-2026:s-md:aula-03:i5:d": {
            "label": "El color de la bata que lleva",
            "explanation": "Una bata no cambia la estabilidad. Repasa qué mantiene firme a una persona de pie."
          }
        }
      },
      "step:rtg-2026:s-md:aula-03:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Puedes ordenar los pasos de la MLO en el maniquí, explicar por qué importan la mano plana y los pies firmes y reconocer cuándo detenerte. Lo que no logras hacer se convierte en registro y conversación con el equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "La próxima vez que una imagen salga borrosa, mira el suelo antes de mirar el equipo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-md:aula-04": {
      "step:rtg-2026:s-md:aula-04:abertura": {
        "kind": "presentation",
        "title": "Criterios técnicos",
        "body": "Hoy revisarás una CC y una MLO descritas frente a los criterios e indicarás cuál falló.",
        "dialogue": {
          "setting": "Estación de revisión de imágenes del servicio docente",
          "lines": [
            {
              "text": "Esta CC no muestra nada de músculo pectoral. Entonces reprobó, ¿verdad?"
            },
            {
              "text": "Si fuera así, reprobaría más de la mitad de mis proyecciones CC. Hay otra forma de saberlo."
            },
            {
              "text": "¿Qué puede decirte una segunda imagen sobre cuánta profundidad entró en la primera?"
            }
          ]
        }
      },
      "step:rtg-2026:s-md:aula-04:conceito": {
        "kind": "presentation",
        "title": "Verificar es comparar contra una lista",
        "body": "CC: tejido lateral y medial sin cortar glándula, capa de grasa posterior y simetría. El músculo pectoral aparece solo en 30 % a 40 % de estas imágenes. Sin él, compara la distancia del pezón al borde posterior: MLO menos CC no debe superar 1 cm. MLO: pectoral mayor hasta el nivel del pezón o por debajo, pliegue inframamario, pezón de perfil, sin borrosidad, ángulos simétricos y sin pectoral menor. El tejido faltante en MLO suele ser del cuadrante inferior interno. También cuentan pliegues cutáneos, mentón, cabello o mano sobre la imagen. Si falla un criterio, descríbelo y llévalo al equipo. Lo que muestra la imagen corresponde al médico.",
        "keyPoints": [
          "Una CC sin músculo pectoral no falla por sí sola: compara la profundidad.",
          "MLO menos CC: no más de 1 cm.",
          "Tú nombras el criterio. El equipo decide qué hacer."
        ]
      },
      "interaction:rtg-2026:s-md:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior, ¿por qué se acerca la mama con la mano plana en lugar de usar las puntas de los dedos?",
        "help": "Piensa qué hace la piel cuando se tracciona desde unos pocos puntos.",
        "feedback": {
          "correct": "Las puntas de los dedos crean pliegues, y la verificación de hoy los trata como problema técnico.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior, ¿por qué se acerca la mama con la mano plana en lugar de usar las puntas de los dedos?",
        "options": {
          "option:rtg-2026:s-md:aula-04:i1:a": {
            "label": "Porque acorta el tiempo de exposición",
            "explanation": "Tu mano no cambia el tiempo de exposición. El efecto recae sobre la piel y lo que aparece en la imagen."
          },
          "option:rtg-2026:s-md:aula-04:i1:b": {
            "label": "Porque el servicio prohíbe tocar con los dedos",
            "explanation": "La lección no citó esa regla. El motivo es técnico: lo que hacen las puntas de los dedos sobre la piel."
          },
          "option:rtg-2026:s-md:aula-04:i1:c": {
            "label": "Porque evita pliegues no deseados en la imagen",
            "explanation": "Las puntas de los dedos crean pliegues, y la verificación de hoy los trata como problema técnico."
          },
          "option:rtg-2026:s-md:aula-04:i1:d": {
            "label": "Porque aumenta la fuerza sobre la mama",
            "explanation": "La fuerza proviene de la paleta. Repasa qué cambia tu mano en la superficie de la piel."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En una simulación con valores ficticios, la CC no muestra músculo pectoral. Del pezón al borde posterior la medida es 9,5 cm en la MLO y 9,0 cm en la CC. ¿Qué indica la comparación?",
        "help": "Resta en el orden dado en el concepto y compara con el límite.",
        "feedback": {
          "correct": "Son 0,5 cm, por debajo del límite de 1 cm. La ausencia del pectoral por sí sola no reprueba esta CC.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En una simulación con valores ficticios, la CC no muestra músculo pectoral. Del pezón al borde posterior la medida es 9,5 cm en la MLO y 9,0 cm en la CC. ¿Qué indica la comparación?",
        "options": {
          "option:rtg-2026:s-md:aula-04:i2:a": {
            "label": "Diferencia de 1,5 cm, fuera del criterio",
            "explanation": "Vuelve a hacer la resta: 9,5 menos 9,0. Quizá sumaste algo de más."
          },
          "option:rtg-2026:s-md:aula-04:i2:b": {
            "label": "Diferencia de 0,5 cm, dentro del criterio",
            "explanation": "Son 0,5 cm, por debajo del límite de 1 cm. La ausencia del pectoral por sí sola no reprueba esta CC."
          },
          "option:rtg-2026:s-md:aula-04:i2:c": {
            "label": "Diferencia de 0,5 cm, fuera del criterio",
            "explanation": "La resta está bien, pero la lectura no: el límite es 1 cm y 0,5 cm está por debajo."
          },
          "option:rtg-2026:s-md:aula-04:i2:d": {
            "label": "Sin músculo pectoral no se puede comparar",
            "explanation": "Justamente para ese caso sirve esta comparación. Repasa el concepto."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada descripción con el criterio técnico al que apunta.",
        "help": "Pregúntate qué falta o qué sobra en cada imagen.",
        "feedback": {
          "correct": "Nombraste el criterio sin mencionar hallazgos. Esa es la descripción que necesita el equipo para decidir.",
          "incorrect": "Un par conecta una descripción con el criterio equivocado. Repasa las listas de CC y MLO en el concepto."
        },
        "prompt": "Relaciona cada descripción con el criterio técnico al que apunta.",
        "pairs": {
          "pair:rtg-2026:s-md:aula-04:i3:1": {
            "left": "MLO sin pliegue inframamario",
            "right": "Falta la parte inferior en la cobertura de la MLO"
          },
          "pair:rtg-2026:s-md:aula-04:i3:2": {
            "left": "CC sin capa de grasa posterior",
            "right": "Puede haber quedado tejido posterior fuera"
          },
          "pair:rtg-2026:s-md:aula-04:i3:3": {
            "left": "Dos MLO con ángulos diferentes",
            "right": "No se cumplió la angulación simétrica"
          },
          "pair:rtg-2026:s-md:aula-04:i3:4": {
            "left": "Mentón proyectado sobre la mama",
            "right": "Otra parte del cuerpo sobre la imagen"
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cuál es tu conducta?",
        "help": "Haz primero la resta. Luego piensa qué significa una nueva CC para la paciente.",
        "feedback": {
          "correct": "La diferencia es 1,5 cm, sobre el límite. Repetir es otra exposición: tú describes y el equipo decide.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cuál es tu conducta?",
        "context": "En la simulación, la CC de la Sra. Marta no muestra músculo pectoral ni grasa posterior. La distancia del pezón al borde posterior es 10,0 cm en la MLO y 8,5 cm en la CC. Ella sigue en la sala y un compañero sugiere repetir la CC enseguida para no perder tiempo.",
        "options": {
          "option:rtg-2026:s-md:aula-04:i4:a": {
            "label": "Describir el criterio y llevarlo al equipo",
            "explanation": "La diferencia es 1,5 cm, sobre el límite. Repetir es otra exposición: tú describes y el equipo decide."
          },
          "option:rtg-2026:s-md:aula-04:i4:b": {
            "label": "Repetir la CC y avisar al equipo después",
            "explanation": "Repetir significa otra exposición para la paciente. Esa decisión viene primero, con el equipo."
          },
          "option:rtg-2026:s-md:aula-04:i4:c": {
            "label": "Borrar la CC para no confundir el informe",
            "explanation": "Borrar oculta lo ocurrido y daña el registro. El camino es describir el criterio que falló."
          },
          "option:rtg-2026:s-md:aula-04:i4:d": {
            "label": "Aceptarla, pues el pectoral es raro en CC",
            "explanation": "Que falte el pectoral es común, pero aquí también fallaron la grasa posterior y la medida. Revisa la resta."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Un compañero de otro servicio escribe: \"Una CC sin músculo pectoral es siempre un error de posicionamiento\". ¿Cómo respondes según lo aprendido hoy?",
        "help": "Repasa qué sustituye al músculo pectoral al verificar la CC.",
        "feedback": {
          "correct": "Que falte el músculo pectoral es común. La adecuación se verifica comparando la distancia en la MLO y la CC.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Un compañero de otro servicio escribe: \"Una CC sin músculo pectoral es siempre un error de posicionamiento\". ¿Cómo respondes según lo aprendido hoy?",
        "options": {
          "option:rtg-2026:s-md:aula-04:i5:a": {
            "label": "Coincido: toda CC debe mostrar el pectoral",
            "explanation": "El músculo pectoral aparece solo en parte de las CC por diferencias anatómicas. Esa exigencia no se sostiene."
          },
          "option:rtg-2026:s-md:aula-04:i5:b": {
            "label": "Coincido, salvo en mamas más grandes",
            "explanation": "La lección no incluyó esa excepción. La respuesta viene de otra comparación."
          },
          "option:rtg-2026:s-md:aula-04:i5:c": {
            "label": "Discrepo: sin él, la CC siempre se acepta",
            "explanation": "Sin el pectoral, la verificación continúa. Aún falta decir cómo se comprueba."
          },
          "option:rtg-2026:s-md:aula-04:i5:d": {
            "label": "Discrepo: se compara profundidad con la MLO",
            "explanation": "Que falte el músculo pectoral es común. La adecuación se verifica comparando la distancia en la MLO y la CC."
          }
        }
      },
      "step:rtg-2026:s-md:aula-04:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Puedes verificar proyecciones CC y MLO contra una lista, comparar la profundidad entre ellas y nombrar el criterio que falló. Repetir e interpretar no son decisiones tuyas: describes y lo llevas al equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "Una buena descripción técnica evita una exposición innecesaria. Ese es un aporte real."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-md:aula-05": {
      "step:rtg-2026:s-md:aula-05:abertura": {
        "kind": "presentation",
        "title": "Tecnologías e imágenes complementarias",
        "body": "Hoy distinguirás sistemas de imagen, tomosíntesis e imágenes complementarias, e indicarás quién solicita cada una.",
        "dialogue": {
          "setting": "Pasillo del servicio de diagnóstico por imagen",
          "lines": [
            {
              "text": "Mi vecina se hizo algo llamado tomosíntesis. ¿Es mejor? ¿Con eso me evito la compresión?",
              "name": "Sra. Marta"
            },
            {
              "text": "¿Y cuando llaman a alguien para otra imagen? ¿Soy yo quien la solicita?"
            },
            {
              "text": "Dos buenas preguntas. ¿Qué cambia con cada tecnología y a quién le corresponde elegir?"
            }
          ]
        }
      },
      "step:rtg-2026:s-md:aula-05:conceito": {
        "kind": "presentation",
        "title": "Conocer no es indicar",
        "body": "El receptor puede ser pantalla-película, una placa leída en lector (CR) o detector directo (DR). En tomosíntesis, el tubo describe un arco sobre la mama comprimida y las proyecciones forman cortes finos. Complementa la mamografía y puede usar más dosis que 2D, según el sistema, dentro de valores de referencia. El sistema CAD marca áreas para revisión del radiólogo. Ecografía y RM no usan radiación ionizante. Una proyección complementaria estudia un área específica, como CC exagerada lateral o medial, o axilar. Una maniobra cambia técnica, como la compresión focalizada. La magnificación geométrica es nueva exposición; la digital en monitor no. El radiólogo indica complementos.",
        "keyPoints": [
          "La tomosíntesis mantiene la compresión y complementa la mamografía.",
          "La magnificación geométrica implica otra exposición; la digital no.",
          "El radiólogo indica las imágenes complementarias."
        ]
      },
      "interaction:rtg-2026:s-md:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior revisaste una MLO sin pliegue inframamario. ¿Qué ocurre después de tu verificación?",
        "help": "Era un problema técnico y la respuesta es la misma que en la lección anterior.",
        "feedback": {
          "correct": "Ese patrón continúa hoy: conoces la herramienta y la decisión de usarla corresponde a quien responde por ella.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior revisaste una MLO sin pliegue inframamario. ¿Qué ocurre después de tu verificación?",
        "options": {
          "option:rtg-2026:s-md:aula-05:i1:a": {
            "label": "Repites la proyección y la documentas luego",
            "explanation": "Repetir implica otra exposición y no es decisión tuya. Repasa el orden: describes y lo llevas al equipo."
          },
          "option:rtg-2026:s-md:aula-05:i1:b": {
            "label": "La describes y el equipo decide qué hacer",
            "explanation": "Ese patrón continúa hoy: conoces la herramienta y la decisión de usarla corresponde a quien responde por ella."
          },
          "option:rtg-2026:s-md:aula-05:i1:c": {
            "label": "Solicitas de inmediato una complementaria",
            "explanation": "Solicitar una imagen complementaria es indicarla. Repasa a quién corresponde eso."
          },
          "option:rtg-2026:s-md:aula-05:i1:d": {
            "label": "Envías a la paciente a casa sin decir nada",
            "explanation": "Las imágenes deben revisarse antes de que se retire la paciente. Repasa la función del equipo."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada técnica, que realizas solo con el equipo, con lo que muestra o hace.",
        "help": "Lee con cuidado el nombre de cada técnica: casi todas nombran la región.",
        "feedback": {
          "correct": "Reconociste qué hace cada técnica. Elegir cuándo usarla sigue siendo decisión del radiólogo.",
          "incorrect": "Una técnica quedó con la función de otra. Los propios nombres ayudan: lateral, medial, axilar y focalizada."
        },
        "prompt": "Relaciona cada técnica, que realizas solo con el equipo, con lo que muestra o hace.",
        "pairs": {
          "pair:rtg-2026:s-md:aula-05:i2:1": {
            "left": "CC exagerada lateral",
            "right": "Muestra más de los cuadrantes laterales"
          },
          "pair:rtg-2026:s-md:aula-05:i2:2": {
            "left": "CC exagerada medial",
            "right": "Cuadrantes mediales, incluido el surco intermamario"
          },
          "pair:rtg-2026:s-md:aula-05:i2:3": {
            "left": "Proyección axilar",
            "right": "Imagen dirigida a la región axilar"
          },
          "pair:rtg-2026:s-md:aula-05:i2:4": {
            "left": "Compresión focalizada",
            "right": "Extiende el tejido en un área pequeña"
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En una simulación se comparan dos formas de magnificar: una con el dispositivo en el mamógrafo y otra en el monitor. ¿Cuál vuelve a exponer a la paciente?",
        "help": "¿Cuál de las dos necesita encender el haz otra vez?",
        "feedback": {
          "correct": "La magnificación geométrica es una nueva adquisición. Por eso también requiere indicación médica.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En una simulación se comparan dos formas de magnificar: una con el dispositivo en el mamógrafo y otra en el monitor. ¿Cuál vuelve a exponer a la paciente?",
        "options": {
          "option:rtg-2026:s-md:aula-05:i3:a": {
            "label": "La magnificación en el monitor",
            "explanation": "En el monitor trabajas sobre la imagen ya existente. No hay un nuevo haz."
          },
          "option:rtg-2026:s-md:aula-05:i3:b": {
            "label": "Ambas, en la misma medida",
            "explanation": "Justamente en eso se diferencian. Pregunta dónde ocurre cada una."
          },
          "option:rtg-2026:s-md:aula-05:i3:c": {
            "label": "Ninguna vuelve a exponer al paciente",
            "explanation": "Usar el dispositivo en el equipo exige una nueva adquisición. Repasa el concepto."
          },
          "option:rtg-2026:s-md:aula-05:i3:d": {
            "label": "La magnificación con el dispositivo",
            "explanation": "La magnificación geométrica es una nueva adquisición. Por eso también requiere indicación médica."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces con lo que notaste?",
        "help": "¿Quién puede indicar y quién puede clasificar? ¿Dónde entras tú en esa cadena?",
        "feedback": {
          "correct": "Las imágenes se muestran al médico antes de liberar a la paciente, y cualquier complemento lo indica el médico.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces con lo que notaste?",
        "context": "En la simulación, al terminar las cuatro proyecciones notas en la pantalla un área que te llama la atención. Duda susurra: \"Haz una compresión focalizada allí para adelantar. O anota una categoría en el formulario\". La paciente espera en la sala.",
        "options": {
          "option:rtg-2026:s-md:aula-05:i4:a": {
            "label": "Hacer la compresión focalizada para ganar tiempo",
            "explanation": "Es una nueva exposición indicada por ti. Esa indicación corresponde al radiólogo."
          },
          "option:rtg-2026:s-md:aula-05:i4:b": {
            "label": "Anotar una categoría BI-RADS en el formulario",
            "explanation": "Una categoría es una clasificación de informe. Tu formulario lleva datos técnicos y lo informado por el paciente."
          },
          "option:rtg-2026:s-md:aula-05:i4:c": {
            "label": "Mostrar las imágenes al médico responsable",
            "explanation": "Las imágenes se muestran al médico antes de liberar a la paciente, y cualquier complemento lo indica el médico."
          },
          "option:rtg-2026:s-md:aula-05:i4:d": {
            "label": "Sugerir una ecografía a la paciente, por si acaso",
            "explanation": "Sugerir un examen es decisión médica y además asusta al paciente. Lleva lo que notaste al equipo."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: La Sra. Marta pregunta si con la tomosíntesis puede hacerse el examen sin compresión. ¿Qué dato técnico puedes darle sin recomendar un examen?",
        "help": "Recuerda cómo ocurre la adquisición, desde el tubo hasta la mama.",
        "feedback": {
          "correct": "El tubo se desplaza en arco sobre la mama comprimida. Si se hará ese examen o no lo decide el médico.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "La Sra. Marta pregunta si con la tomosíntesis puede hacerse el examen sin compresión. ¿Qué dato técnico puedes darle sin recomendar un examen?",
        "options": {
          "option:rtg-2026:s-md:aula-05:i5:a": {
            "label": "Con ella también se comprime la mama",
            "explanation": "El tubo se desplaza en arco sobre la mama comprimida. Si se hará ese examen o no lo decide el médico."
          },
          "option:rtg-2026:s-md:aula-05:i5:b": {
            "label": "No hay compresión, porque usa cortes",
            "explanation": "Los cortes surgen de la reconstrucción tras la adquisición. La mama sigue comprimiéndose."
          },
          "option:rtg-2026:s-md:aula-05:i5:c": {
            "label": "Solo comprime si la mama es muy densa",
            "explanation": "Esa condición no se enseñó ni la describe la fuente. La compresión forma parte del método."
          },
          "option:rtg-2026:s-md:aula-05:i5:d": {
            "label": "Reemplaza por completo a la mamografía",
            "explanation": "La tomosíntesis complementa la mamografía en vez de sustituirla, y esa frase además suena a recomendación."
          }
        }
      },
      "step:rtg-2026:s-md:aula-05:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Puedes distinguir sistemas de imagen, tomosíntesis e imágenes complementarias y sabes cuáles implican otra exposición. También sabes dónde termina tu función: reconocerlas y realizarlas con el equipo. Indicar y clasificar corresponden al radiólogo.",
        "dialogue": {
          "lines": [
            {
              "text": "Conocer los nombres ayuda a preparar la sala. La indicación viene de quien responde por ella."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-md:aula-06": {
      "step:rtg-2026:s-md:aula-06:abertura": {
        "kind": "presentation",
        "title": "Principios e instrumentación en densitometría ósea",
        "body": "Hoy explicarás cómo las regiones medidas, el maniquí y la precisión respaldan una medición confiable de densitometría ósea.",
        "dialogue": {
          "setting": "Sala de densitometría ósea del servicio docente",
          "lines": [
            {
              "text": "Lunes por la mañana, antes que nadie: el maniquí va a la mesa. Es como comprobar una balanza antes de pesar a alguien."
            },
            {
              "text": "¿Y la precisión? El folleto del fabricante trae un número excelente. ¿No podemos usar ese?"
            },
            {
              "text": "Buena pregunta. ¿Quién hace el posicionamiento en el folleto? ¿Y quién lo hace aquí?"
            }
          ]
        }
      },
      "step:rtg-2026:s-md:aula-06:conceito": {
        "kind": "presentation",
        "title": "Una medición depende de lo que viene antes",
        "body": "Un densitómetro central DXA (absorciometría de rayos X de energía dual, también llamada DEXA) mide columna y cadera; los periféricos, muñeca, talón o dedo. En adultos, la referencia pide L1 a L4 en PA y cadera. El antebrazo, en radio 33 % del lado no dominante, se agrega si lo indica el equipo. Control de calidad: al menos semanalmente, escanea el maniquí, grafícalo, compáralo con el límite local y, si sale fuera, avisa al equipo para llamar a servicio técnico. Revisa el maniquí tras cada reparación. Cada servicio mide su precisión con consentimiento: 15 personas 3 veces o 30 personas 2 veces, reposicionando. Los puntajes van al informe.",
        "keyPoints": [
          "La columna de L1 a L4 y la cadera son las regiones de referencia en adultos.",
          "Escanea el maniquí al menos una vez por semana y tras cada reparación.",
          "La precisión proviene de tu servicio, nunca del folleto."
        ]
      },
      "interaction:rtg-2026:s-md:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Ya viste la exploración de columna en densitometría ósea. ¿Por qué se elevan las piernas del paciente sobre un bloque?",
        "help": "Piensa en la curvatura lumbar cuando alguien se acuesta con las piernas estiradas.",
        "feedback": {
          "correct": "El bloque acolchado sostiene las piernas y aplana la zona medida. Hoy verás qué respalda la medición más allá del posicionamiento.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Ya viste la exploración de columna en densitometría ósea. ¿Por qué se elevan las piernas del paciente sobre un bloque?",
        "options": {
          "option:rtg-2026:s-md:aula-06:i1:a": {
            "label": "Para aplanar la pelvis y la columna lumbar",
            "explanation": "El bloque acolchado sostiene las piernas y aplana la zona medida. Hoy verás qué respalda la medición más allá del posicionamiento."
          },
          "option:rtg-2026:s-md:aula-06:i1:b": {
            "label": "Solo para que el paciente esté más cómodo",
            "explanation": "La comodidad ayuda, pero el bloque cumple una función técnica. Repasa qué le hace a la pelvis."
          },
          "option:rtg-2026:s-md:aula-06:i1:c": {
            "label": "Para rotar hacia adentro la cadera",
            "explanation": "Rotar la cadera corresponde a la exploración de fémur, con el pie en el posicionador. Repasa la columna."
          },
          "option:rtg-2026:s-md:aula-06:i1:d": {
            "label": "Para acercar las vértebras al detector",
            "explanation": "La función enseñada aquí es distinta. Repasa qué cambia en la pelvis y la zona lumbar."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada elemento con la referencia enseñada en esta lección.",
        "help": "Separa primero las regiones del cuerpo. Luego revisa qué queda para la rutina.",
        "feedback": {
          "correct": "Regiones, rutina y método están conectados. Conocer estas referencias te ayuda a seguir el protocolo del servicio.",
          "incorrect": "Un par mezcló una región con una rutina. Repasa el concepto: dos filas tratan sobre dónde medir y dos sobre cómo controlar."
        },
        "prompt": "Relaciona cada elemento con la referencia enseñada en esta lección.",
        "pairs": {
          "pair:rtg-2026:s-md:aula-06:i2:1": {
            "left": "Región de columna en adultos",
            "right": "L1 a L4, en proyección PA"
          },
          "pair:rtg-2026:s-md:aula-06:i2:2": {
            "left": "Región de antebrazo, si se indica",
            "right": "Radio 33 % del lado no dominante del paciente"
          },
          "pair:rtg-2026:s-md:aula-06:i2:3": {
            "left": "Maniquí del densitómetro",
            "right": "Al menos una vez por semana"
          },
          "pair:rtg-2026:s-md:aula-06:i2:4": {
            "left": "Repeticiones para medir precisión",
            "right": "15 personas 3 veces o 30 personas 2 veces"
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: En el orden enseñado en esta lección, organiza la rutina del maniquí.",
        "help": "Para comparar necesitas primero un valor registrado.",
        "feedback": {
          "correct": "Una medición se vuelve información solo cuando pasa a la gráfica y se compara con un límite fijado de antemano.",
          "incorrect": "Un paso quedó antes de tener algo que usar. Repasa: medir, registrar, comparar y actuar."
        },
        "prompt": "En el orden enseñado en esta lección, organiza la rutina del maniquí.",
        "items": {
          "item:rtg-2026:s-md:aula-06:i3:1": "Escanear el maniquí",
          "item:rtg-2026:s-md:aula-06:i3:2": "Graficar el valor en la gráfica de control",
          "item:rtg-2026:s-md:aula-06:i3:4": "Si queda fuera del límite, avisar al equipo para llamar a servicio técnico",
          "item:rtg-2026:s-md:aula-06:i3:3": "Compararlo con el límite fijado por el servicio"
        }
      },
      "interaction:rtg-2026:s-md:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué respondes en la simulación?",
        "help": "El paciente vino por su propio examen. ¿Para quién es esa repetición?",
        "feedback": {
          "correct": "Una evaluación de precisión exige consentimiento de quienes participan, y el equipo la organiza según protocolo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué respondes en la simulación?",
        "context": "El servicio docente va a medir la precisión del equipo. Un compañero sugiere usar pacientes que vinieron a su examen y repetir el barrido reposicionando sin avisarles, \"porque es rápido y la dosis es baja\".",
        "options": {
          "option:rtg-2026:s-md:aula-06:i4:a": {
            "label": "Está bien, pues la dosis realmente es muy baja",
            "explanation": "Una dosis baja no anula el derecho a saber y aceptar. La repetición tiene otro fin y el paciente debe saberlo."
          },
          "option:rtg-2026:s-md:aula-06:i4:b": {
            "label": "Solo con consentimiento de quienes participen",
            "explanation": "Una evaluación de precisión exige consentimiento de quienes participan, y el equipo la organiza según protocolo."
          },
          "option:rtg-2026:s-md:aula-06:i4:c": {
            "label": "Está bien, siempre que sea el mismo equipo",
            "explanation": "Usar el mismo equipo forma parte del método, pero no resuelve si el paciente sabe y acepta."
          },
          "option:rtg-2026:s-md:aula-06:i4:d": {
            "label": "Solo lo repetiré si no hay nadie más en la sala",
            "explanation": "Sin testigos el problema sigue igual: el paciente no fue informado. Repasa qué exige la referencia."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Una clínica nueva compra un densitómetro DXA y el manual trae un valor excelente de precisión. Para el seguimiento de pacientes, ¿qué valor rige?",
        "help": "¿El trabajo de quién debe representar este número?",
        "feedback": {
          "correct": "Cada servicio determina su propia precisión, porque debe reflejar el densitómetro y el equipo de trabajo de ese lugar.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Una clínica nueva compra un densitómetro DXA y el manual trae un valor excelente de precisión. Para el seguimiento de pacientes, ¿qué valor rige?",
        "options": {
          "option:rtg-2026:s-md:aula-06:i5:a": {
            "label": "El del manual, pues proviene del fabricante",
            "explanation": "La referencia indica no usar la precisión del fabricante. No mide el trabajo del equipo local."
          },
          "option:rtg-2026:s-md:aula-06:i5:b": {
            "label": "El valor publicado por una clínica cercana",
            "explanation": "Otro equipo y otro personal producen otra precisión. Busca quién debe medirla."
          },
          "option:rtg-2026:s-md:aula-06:i5:c": {
            "label": "El promedio del manual y la clínica cercana",
            "explanation": "Promediar dos valores ajenos no da la medición de este equipo. Repasa la referencia."
          },
          "option:rtg-2026:s-md:aula-06:i5:d": {
            "label": "El valor que mide la propia clínica",
            "explanation": "Cada servicio determina su propia precisión, porque debe reflejar el densitómetro y el equipo de trabajo de ese lugar."
          }
        }
      },
      "step:rtg-2026:s-md:aula-06:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Puedes explicar por qué columna y cadera son las regiones de referencia, cómo el maniquí protege la medición y por qué la precisión pertenece al servicio. Leer puntajes y clasificar corresponden al informe del médico.",
        "dialogue": {
          "lines": [
            {
              "text": "Antes de discutir un número, pregunta si el densitómetro y el equipo pueden respaldarlo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-md:aula-07": {
      "step:rtg-2026:s-md:aula-07:abertura": {
        "kind": "presentation",
        "title": "Posicionamiento y calidad en densitometría ósea",
        "body": "Hoy prepararás y posicionarás a un paciente en simulación y dirás qué impide comparar dos densitometrías óseas.",
        "dialogue": {
          "setting": "Sala de densitometría ósea, recibiendo al paciente",
          "lines": [
            {
              "text": "Traje mi examen de hace 2 años, de otra clínica. ¿Hoy me puede decir si perdí masa ósea?",
              "name": "Sra. Neide"
            },
            {
              "text": "Solo se ponen los dos números lado a lado, ¿no? Parece sencillo."
            },
            {
              "text": "Antes de los números, dime: ¿qué equipo hizo el primero? ¿Y qué tomó o qué exámenes se hizo en los últimos días?"
            }
          ]
        }
      },
      "step:rtg-2026:s-md:aula-07:conceito": {
        "kind": "presentation",
        "title": "Medir igual para poder comparar",
        "body": "Preparación: retirar metal, joyas y gafas; preguntar por posible embarazo, calcio en las últimas 24 horas y exámenes recientes con contraste, bario o radioisótopos, que pueden exigir espera. Las dudas van al equipo. Orden para columna: preparar, acostar al paciente, piernas en el bloque acolchado de posicionamiento, pedir quietud y documentar limitaciones. Para fémur, el pie va en el posicionador de pie que rota la cadera adentro. Comparar exige el mismo densitómetro o calibración cruzada; sin ella, solo nueva línea de base. El informe cita estudio y sitio comparados y omite cambios bajo el mínimo cambio significativo. Estudio externo: anotar fabricante y modelo. Documentar deformidad, cirugía espinal o fractura.",
        "keyPoints": [
          "Metal, calcio, contraste y posible embarazo forman parte de la preparación.",
          "Piernas sobre el bloque acolchado para la columna; pie en el posicionador de pie para el fémur.",
          "Sin calibración cruzada no hay comparación numérica."
        ]
      },
      "interaction:rtg-2026:s-md:aula-07:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior, ¿qué escanea el servicio al menos una vez por semana para verificar el densitómetro?",
        "help": "Es un objeto que no cambia de una semana a la siguiente.",
        "feedback": {
          "correct": "El maniquí muestra si el densitómetro sigue estable, y eso respalda las comparaciones entre exámenes.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior, ¿qué escanea el servicio al menos una vez por semana para verificar el densitómetro?",
        "options": {
          "option:rtg-2026:s-md:aula-07:i1:a": {
            "label": "A una persona voluntaria del equipo",
            "explanation": "Exponer a alguien para verificar el equipo no es la rutina enseñada aquí. Repasa qué va en la mesa."
          },
          "option:rtg-2026:s-md:aula-07:i1:b": {
            "label": "El folleto de calibración del fabricante",
            "explanation": "Un folleto no va en la mesa ni mide tu equipo. Repasa la rutina."
          },
          "option:rtg-2026:s-md:aula-07:i1:c": {
            "label": "Un maniquí, con seguimiento de su valor",
            "explanation": "El maniquí muestra si el densitómetro sigue estable, y eso respalda las comparaciones entre exámenes."
          },
          "option:rtg-2026:s-md:aula-07:i1:d": {
            "label": "La columna de un examen anterior",
            "explanation": "Reprocesar un examen no prueba el equipo hoy. Repasa la rutina de la lección."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-07:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada punto de la preparación con lo que haces en la simulación.",
        "help": "Separa lo que resuelves en el momento de lo que debe decidir otra persona.",
        "feedback": {
          "correct": "Relacionaste cada punto con la acción correcta. Algunos se resuelven en el momento; el resto va al equipo.",
          "incorrect": "Un elemento quedó con la acción de otro. Repasa la preparación en el concepto."
        },
        "prompt": "Relaciona cada punto de la preparación con lo que haces en la simulación.",
        "pairs": {
          "pair:rtg-2026:s-md:aula-07:i2:1": {
            "left": "Collar y gafas",
            "right": "Retirar antes de posicionar"
          },
          "pair:rtg-2026:s-md:aula-07:i2:2": {
            "left": "Suplemento de calcio",
            "right": "Preguntar: al menos 24 horas sin tomarlo"
          },
          "pair:rtg-2026:s-md:aula-07:i2:3": {
            "left": "Examen reciente con contraste o bario",
            "right": "Avisar al equipo, pues puede exigir espera"
          },
          "pair:rtg-2026:s-md:aula-07:i2:4": {
            "left": "Posible embarazo",
            "right": "Detenerte y avisar antes de cualquier exposición"
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-07:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: En el orden enseñado en esta lección, organiza la exploración de columna en la simulación.",
        "help": "Solo puedes documentar lo que limitó el examen después de la adquisición.",
        "feedback": {
          "correct": "La preparación va primero, porque el metal debe retirarse antes de adquirir. La documentación va al final, con lo que ocurrió realmente.",
          "incorrect": "Un paso quedó fuera de lugar. Repasa la secuencia en el concepto, de la preparación a la documentación."
        },
        "prompt": "En el orden enseñado en esta lección, organiza la exploración de columna en la simulación.",
        "items": {
          "item:rtg-2026:s-md:aula-07:i3:4": "Pedir quietud durante la adquisición",
          "item:rtg-2026:s-md:aula-07:i3:2": "Acostar al paciente en la mesa",
          "item:rtg-2026:s-md:aula-07:i3:3": "Apoyar las piernas sobre el bloque acolchado",
          "item:rtg-2026:s-md:aula-07:i3:5": "Documentar lo que limitó el examen",
          "item:rtg-2026:s-md:aula-07:i3:1": "Completar la preparación y escuchar lo que informa el paciente"
        }
      },
      "interaction:rtg-2026:s-md:aula-07:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cómo respondes a la Sra. Neide?",
        "help": "En esta pregunta, ¿qué es técnico y qué es un resultado?",
        "feedback": {
          "correct": "No lees puntajes ni clasificas. Documentas el examen previo, incluido el equipo si se conoce, y llevas la pregunta al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo respondes a la Sra. Neide?",
        "context": "En la simulación, la Sra. Neide te muestra la hoja de la otra clínica, señala un número y pregunta: \"Comparado con el de hoy, ¿perdí hueso? ¿Es osteoporosis?\". El valor de hoy se ve en la pantalla.",
        "options": {
          "option:rtg-2026:s-md:aula-07:i4:a": {
            "label": "El médico compara e informa; yo documento el estudio",
            "explanation": "No lees puntajes ni clasificas. Documentas el examen previo, incluido el equipo si se conoce, y llevas la pregunta al equipo."
          },
          "option:rtg-2026:s-md:aula-07:i4:b": {
            "label": "Comparar los dos números y responder su duda",
            "explanation": "Comparar valores de equipos distintos puede no ser válido y responder sería interpretar. Eso corresponde al informe."
          },
          "option:rtg-2026:s-md:aula-07:i4:c": {
            "label": "Decirle que el valor se ve bien para tranquilizarla",
            "explanation": "Tranquilizarla con una lectura que no puedes hacer sigue siendo dar un resultado. Repasa tu función."
          },
          "option:rtg-2026:s-md:aula-07:i4:d": {
            "label": "Explicar qué significa el puntaje en su caso",
            "explanation": "Explicar el puntaje en su caso es interpretarlo para un paciente. Esa conversación corresponde al médico."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-07:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué llevas al equipo?",
        "help": "¿Qué debe existir entre los dos equipos para que sus valores sean comparables?",
        "feedback": {
          "correct": "No se informa cambio entre equipos sin calibración cruzada. El nuevo densitómetro inicia una nueva línea de base.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué llevas al equipo?",
        "context": "Un servicio reemplaza su densitómetro DXA por uno de otro fabricante. Por un error de planificación no se realizó calibración cruzada. Un compañero quiere mostrar en el informe de seguimiento la diferencia respecto al equipo antiguo.",
        "options": {
          "option:rtg-2026:s-md:aula-07:i5:a": {
            "label": "La diferencia vale si es el mismo paciente",
            "explanation": "El mismo paciente en equipos no calibrados entre sí no garantiza una comparación. Repasa la condición."
          },
          "option:rtg-2026:s-md:aula-07:i5:b": {
            "label": "Sin calibración cruzada no hay comparación",
            "explanation": "No se informa cambio entre equipos sin calibración cruzada. El nuevo densitómetro inicia una nueva línea de base."
          },
          "option:rtg-2026:s-md:aula-07:i5:c": {
            "label": "La diferencia vale si el maniquí está bien",
            "explanation": "El maniquí verifica un solo equipo. El problema aquí es vincular ambos equipos."
          },
          "option:rtg-2026:s-md:aula-07:i5:d": {
            "label": "Basta sumar la precisión de ambos equipos",
            "explanation": "Esa suma no se enseñó y no sustituye la calibración cruzada entre los equipos."
          }
        }
      },
      "step:rtg-2026:s-md:aula-07:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Puedes preparar y posicionar a un paciente en simulación, sabes por qué cambiar de equipo sin calibración cruzada impide comparar y documentas lo que limitó el examen. Comparar resultados y clasificar corresponden al médico.",
        "dialogue": {
          "lines": [
            {
              "text": "Un número sin contexto engaña. Tu documentación es el contexto de ese número."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-md:aula-08": {
      "step:rtg-2026:s-md:aula-08:abertura": {
        "kind": "presentation",
        "title": "Caso integrado",
        "body": "Hoy evaluarás la cobertura técnica y la documentación en un caso simulado y llevarás tus dudas al equipo.",
        "dialogue": {
          "setting": "Simulación final en el servicio docente",
          "lines": [
            {
              "text": "La ficha de hoy es de la Sra. Ivone, paciente ficticia, con solicitudes de mamografía y densitometría ósea. Tú conduces el razonamiento."
            },
            {
              "text": "Vine a hacerme los dos de una vez. Cuando terminemos, ¿me puede decir si todo salió bien?",
              "name": "Sra. Ivone"
            },
            {
              "text": "¿Qué parte de esa pregunta te corresponde responder? ¿Y qué puedes verificar, paso a paso?"
            }
          ]
        }
      },
      "step:rtg-2026:s-md:aula-08:conceito": {
        "kind": "presentation",
        "title": "Técnica y documentación, de principio a fin",
        "body": "Sigue estos cinco pasos. Identifica y recibe con respeto. Pregunta por embarazo, implantes y metal. Verifica cobertura: criterios de CC y MLO y, en DXA, sitio y lado. Documenta: desvíos de rutina, lo informado por el paciente, residuos en la piel, cicatrices en el esquema mamario y estudios previos con fabricante y modelo. Lleva las dudas al equipo. En mamografía digital, el profesional de imagen ingresa el servicio, paciente, proyección, lado y sus iniciales; kVp y mAs vienen del equipo. Un sitio sin validez técnica queda fuera del informe indicando el motivo. Evalúas técnica y documentación; no clasificas hallazgos ni indicas exámenes. Esta unidad no acredita operación real.",
        "keyPoints": [
          "Identificar, preguntar, verificar, documentar y llevar al equipo.",
          "Describes lo técnico y lo que limitó el examen.",
          "Los resultados y la clasificación corresponden al médico."
        ]
      },
      "interaction:rtg-2026:s-md:aula-08:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior, ¿por qué importa registrar el fabricante y el modelo de una densitometría ósea hecha en otro servicio?",
        "help": "¿Qué debe existir entre dos equipos para que sus valores sean comparables?",
        "feedback": {
          "correct": "Sin saber qué densitómetro hizo el examen, no hay forma de saber si ambos valores son comparables.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior, ¿por qué importa registrar el fabricante y el modelo de una densitometría ósea hecha en otro servicio?",
        "options": {
          "option:rtg-2026:s-md:aula-08:i1:a": {
            "label": "Para cobrar el examen a la clínica anterior",
            "explanation": "El cobro no es el tema aquí. Piensa qué dicen esos datos sobre la medición."
          },
          "option:rtg-2026:s-md:aula-08:i1:b": {
            "label": "Para elegir el densitómetro más moderno",
            "explanation": "La pregunta no trata de preferencia. Trata sobre qué se puede hacer con ambos valores."
          },
          "option:rtg-2026:s-md:aula-08:i1:c": {
            "label": "Para calcular la pérdida ósea de inmediato",
            "explanation": "Ese cálculo sería interpretar y no te corresponde. Los datos sirven a quien evalúa la comparación."
          },
          "option:rtg-2026:s-md:aula-08:i1:d": {
            "label": "Para que el equipo sepa si comparar es válido",
            "explanation": "Sin saber qué densitómetro hizo el examen, no hay forma de saber si ambos valores son comparables."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-08:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: En el orden enseñado en esta lección, organiza el caso de la Sra. Ivone.",
        "help": "Solo puedes verificar después de realizar y solo derivas después de saber qué llevar.",
        "feedback": {
          "correct": "Fuiste desde quién es el paciente hasta quién decide el paso siguiente, sin omitir la documentación.",
          "incorrect": "Un paso quedó fuera de lugar. Repasa los cinco pasos en el concepto."
        },
        "prompt": "En el orden enseñado en esta lección, organiza el caso de la Sra. Ivone.",
        "items": {
          "item:rtg-2026:s-md:aula-08:i2:4": "Documentar lo que limitó el examen",
          "item:rtg-2026:s-md:aula-08:i2:3": "Verificar cobertura y sitio en las imágenes",
          "item:rtg-2026:s-md:aula-08:i2:2": "Preguntar por embarazo, implantes y metal",
          "item:rtg-2026:s-md:aula-08:i2:5": "Llevar las dudas al equipo",
          "item:rtg-2026:s-md:aula-08:i2:1": "Identificar y recibir con respeto al paciente"
        }
      },
      "interaction:rtg-2026:s-md:aula-08:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada situación con la documentación que requiere.",
        "help": "Pregunta qué necesitaría saber quien informa sobre cada situación.",
        "feedback": {
          "correct": "Cada situación fue al lugar correcto. Así, quien informa sabe qué ocurrió sin tener que adivinar.",
          "incorrect": "Un registro no ayuda a quien informa a entender esa situación. Repasa qué debe documentarse."
        },
        "prompt": "Relaciona cada situación con la documentación que requiere.",
        "pairs": {
          "pair:rtg-2026:s-md:aula-08:i3:1": {
            "left": "Residuo de desodorante en la piel",
            "right": "Nota en el formulario de mamografía"
          },
          "pair:rtg-2026:s-md:aula-08:i3:2": {
            "left": "Cicatriz en la mama",
            "right": "Su ubicación dibujada en el esquema mamario"
          },
          "pair:rtg-2026:s-md:aula-08:i3:3": {
            "left": "Cambio en la rutina del examen",
            "right": "Anotar el cambio y el motivo"
          },
          "pair:rtg-2026:s-md:aula-08:i3:4": {
            "left": "Densitometría ósea previa en otra clínica",
            "right": "Fabricante y modelo del equipo anterior"
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-08:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces ante su pregunta?",
        "help": "Separa tres cosas: lo técnico, lo que notaste y el resultado.",
        "feedback": {
          "correct": "Le explicas quién entrega los resultados y describes al equipo lo que notaste, sin opinar sobre su significado.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces ante su pregunta?",
        "context": "Al final del caso, la descripción de las imágenes de la Sra. Ivone cumple los criterios de CC y MLO pero incluye un área que no sabes explicar. Ella pregunta: \"¿Todo está bien? ¿Mis huesos están débiles?\". Un compañero sugiere anotar una categoría en el formulario para ahorrar tiempo.",
        "options": {
          "option:rtg-2026:s-md:aula-08:i4:a": {
            "label": "Decirle que todo está bien, pues cumplió criterios",
            "explanation": "Un criterio cumplido habla de técnica, no del resultado. Decir que todo está bien es dar un resultado."
          },
          "option:rtg-2026:s-md:aula-08:i4:b": {
            "label": "Anotar la categoría en el formulario, como sugirió",
            "explanation": "Una categoría pertenece al informe. Tu formulario describe datos técnicos y lo informado por el paciente."
          },
          "option:rtg-2026:s-md:aula-08:i4:c": {
            "label": "Explicar que el médico evalúa y avisar lo visto",
            "explanation": "Le explicas quién entrega los resultados y describes al equipo lo que notaste, sin opinar sobre su significado."
          },
          "option:rtg-2026:s-md:aula-08:i4:d": {
            "label": "Sugerir un examen complementario de la zona",
            "explanation": "Sugerir un examen es indicarlo, y esa no es tu función. Lo que notaste va al equipo."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-08:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué llevas al equipo?",
        "help": "¿Qué necesitaría saber alguien para decidir sin haber estado en la sala?",
        "feedback": {
          "correct": "Describes cada desvío con los datos necesarios para decidir. El equipo determina si se repite y cómo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué llevas al equipo?",
        "context": "Otro día de simulación, el Sr. Rui se hace ambos exámenes. En la MLO derecha quedó fuera el pliegue inframamario. En la densitometría ósea quedó un cinturón con hebilla metálica sobre la zona de la cadera. Ya está vestido y aguarda en la sala de espera.",
        "options": {
          "option:rtg-2026:s-md:aula-08:i5:a": {
            "label": "Ambos desvíos, con el lado y lo realizado",
            "explanation": "Describes cada desvío con los datos necesarios para decidir. El equipo determina si se repite y cómo."
          },
          "option:rtg-2026:s-md:aula-08:i5:b": {
            "label": "Solo la MLO, pues densitometría es otra sala",
            "explanation": "El metal debió retirarse en la preparación de la densitometría. Ambos desvíos deben informarse."
          },
          "option:rtg-2026:s-md:aula-08:i5:c": {
            "label": "Nada: llamo al Sr. Rui y repito ambos solo",
            "explanation": "Repetir implica otra exposición y no es decisión tuya. Primero debe enterarse el equipo."
          },
          "option:rtg-2026:s-md:aula-08:i5:d": {
            "label": "Solo una nota diciendo que hay que repetir",
            "explanation": "Esa nota decide por el equipo y no dice qué ocurrió. Describe los desvíos."
          }
        }
      },
      "step:rtg-2026:s-md:aula-08:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Puedes evaluar cobertura y documentación a lo largo de un caso completo y llevar tus dudas al equipo, sin clasificar hallazgos ni indicar exámenes. Esta unidad entrena el razonamiento en simulación y no acredita operación real del equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "La práctica real llega con supervisión. Lo que te llevas de aquí es una forma de pensar el caso."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:s-md:aula-01:c1": {
      "prompt": "La descripción de una imagen simulada indica que se incluyó la capa de grasa posterior. ¿Qué te dice esto sobre la técnica?",
      "options": {
        "option:rtg-2026:s-md:aula-01:c1:a": "Que la persona tiene más grasa que glándula",
        "option:rtg-2026:s-md:aula-01:c1:b": "Que el control de exposición quedó bien ajustado",
        "option:rtg-2026:s-md:aula-01:c1:c": "Que no existen hallazgos en esa región",
        "option:rtg-2026:s-md:aula-01:c1:d": "Que la mama se movilizó sin perder glándula"
      },
      "feedback": {
        "correct": "La grasa posterior es una referencia. Si aparece, la mama quedó bien incluida y no faltó tejido glandular.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-md:aula-01:c2": {
      "prompt": "¿Qué frase explica la compresión con respeto y sin prometer algo que no puedes garantizar?",
      "options": {
        "option:rtg-2026:s-md:aula-01:c2:a": "\"Molesta un poco y dura unos segundos. Avíseme si le duele\".",
        "option:rtg-2026:s-md:aula-01:c2:b": "\"Tranquila, cariño, esto no duele ni un poquito\".",
        "option:rtg-2026:s-md:aula-01:c2:c": "\"Tengo que apretar bastante, así que aguante firme\".",
        "option:rtg-2026:s-md:aula-01:c2:d": "\"Todo el mundo lo soporta. Ahora no será distinto\"."
      },
      "feedback": {
        "correct": "Es honesta sobre la molestia, indica cuánto dura y acuerda cómo puede avisar el paciente.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-md:aula-02:c1": {
      "prompt": "Un compañero afirma: \"Toda mama debe comprimirse entre 150 N y 200 N. Es la regla\". Según la prueba del equipo vista en esta lección, ¿qué es este rango?",
      "options": {
        "option:rtg-2026:s-md:aula-02:c1:a": "La meta obligatoria de fuerza para cada paciente",
        "option:rtg-2026:s-md:aula-02:c1:b": "La fuerza máxima del modo automático, en prueba",
        "option:rtg-2026:s-md:aula-02:c1:c": "El punto en que la compresión empieza a doler",
        "option:rtg-2026:s-md:aula-02:c1:d": "El ajuste que cada profesional de imagen elige por turno"
      },
      "feedback": {
        "correct": "Es el máximo del sistema motorizado verificado en prueba. En clínica, la fuerza varía según la mama y la tolerancia.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-md:aula-02:c2": {
      "prompt": "Durante una exposición en simulación, ¿dónde permanecen tú y la compañera que observa el examen?",
      "options": {
        "option:rtg-2026:s-md:aula-02:c2:a": "Junto al paciente, para que no quede solo",
        "option:rtg-2026:s-md:aula-02:c2:b": "En la puerta de la sala, controlando el paso",
        "option:rtg-2026:s-md:aula-02:c2:c": "Detrás del vidrio plomado del panel de control",
        "option:rtg-2026:s-md:aula-02:c2:d": "En cualquier punto de la sala con delantal"
      },
      "feedback": {
        "correct": "El panel de control cuenta con vidrio plomado, y quien opera u observa permanece detrás durante la exposición.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-md:aula-03:c1": {
      "prompt": "Vas a revisar una proyección CC simulada. ¿Qué porción no tiene como objetivo incluir la CC?",
      "options": {
        "option:rtg-2026:s-md:aula-03:c1:a": "La porción medial de la mama",
        "option:rtg-2026:s-md:aula-03:c1:b": "La porción lateral de la mama",
        "option:rtg-2026:s-md:aula-03:c1:c": "La porción axilar de la mama",
        "option:rtg-2026:s-md:aula-03:c1:d": "La grasa posterior de la mama"
      },
      "feedback": {
        "correct": "La CC cubre el tejido glandular lateral y medial, salvo la porción axilar. La zona cercana a la axila se ve mejor en la MLO.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-md:aula-03:c2": {
      "prompt": "Un compañero pregunta qué guía el giro del tubo en la MLO de cada paciente. ¿Qué respondes?",
      "options": {
        "option:rtg-2026:s-md:aula-03:c2:a": "Un ángulo fijo, igual para todas",
        "option:rtg-2026:s-md:aula-03:c2:b": "El soporte paralelo al pectoral mayor",
        "option:rtg-2026:s-md:aula-03:c2:c": "El ángulo que funcionó en el examen previo",
        "option:rtg-2026:s-md:aula-03:c2:d": "El tamaño de la paleta de compresión"
      },
      "feedback": {
        "correct": "El soporte sigue la inclinación del pectoral mayor de cada paciente, y eso define el ángulo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-md:aula-04:c1": {
      "prompt": "En una MLO simulada descrita, el pectoral menor quedó incluido en la imagen. ¿Cómo clasificas esto durante la verificación?",
      "options": {
        "option:rtg-2026:s-md:aula-04:c1:a": "Un criterio de posicionamiento no cumplido",
        "option:rtg-2026:s-md:aula-04:c1:b": "Un hallazgo que el médico explicará al paciente",
        "option:rtg-2026:s-md:aula-04:c1:c": "Señal de una cobertura aún mejor que lo normal",
        "option:rtg-2026:s-md:aula-04:c1:d": "Un defecto del detector para mantenimiento"
      },
      "feedback": {
        "correct": "El pectoral menor no debe aparecer en la MLO. Nombras el criterio y lo llevas al equipo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-md:aula-04:c2": {
      "prompt": "Al revisar una MLO quieres saber dónde es más probable que falte tejido, si falta alguno. ¿Qué zona miras con más atención?",
      "options": {
        "option:rtg-2026:s-md:aula-04:c2:a": "El cuadrante superior externo",
        "option:rtg-2026:s-md:aula-04:c2:b": "La región retroareolar de la mama",
        "option:rtg-2026:s-md:aula-04:c2:c": "La prolongación hacia la axila",
        "option:rtg-2026:s-md:aula-04:c2:d": "El cuadrante inferior interno"
      },
      "feedback": {
        "correct": "Si queda tejido fuera en la MLO, lo más probable es que provenga de este cuadrante.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-md:aula-05:c1": {
      "prompt": "Un servicio conserva el mismo mamógrafo, reemplaza la película por una placa en un chasis y lee esa placa en un lector. ¿Qué sistema es?",
      "options": {
        "option:rtg-2026:s-md:aula-05:c1:a": "Sistema DR, con detector fijo e imagen directa",
        "option:rtg-2026:s-md:aula-05:c1:b": "Pantalla-película, con revelado químico habitual",
        "option:rtg-2026:s-md:aula-05:c1:c": "Tomosíntesis, con el tubo en arco sobre la mama",
        "option:rtg-2026:s-md:aula-05:c1:d": "Sistema CR, con la placa leída en un lector"
      },
      "feedback": {
        "correct": "Con CR, el chasis con la placa entra en el Bucky y se lee después, sin cambiar el mamógrafo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-md:aula-05:c2": {
      "prompt": "En la sala de informes, un compañero pregunta para qué sirve el software de detección asistida (CAD). ¿Qué respondes?",
      "options": {
        "option:rtg-2026:s-md:aula-05:c2:a": "Emite el informe en lugar del radiólogo",
        "option:rtg-2026:s-md:aula-05:c2:b": "Ajusta la fuerza de compresión de la paleta",
        "option:rtg-2026:s-md:aula-05:c2:c": "Marca áreas para que las revise el radiólogo",
        "option:rtg-2026:s-md:aula-05:c2:d": "Reduce la dosis de la proyección siguiente"
      },
      "feedback": {
        "correct": "Busca patrones y marca áreas para que el radiólogo las examine con más detalle.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-md:aula-06:c1": {
      "prompt": "La agenda de hoy incluye densitometría ósea de adultos en el densitómetro central. ¿Qué regiones pide medir la referencia de la lección?",
      "options": {
        "option:rtg-2026:s-md:aula-06:c1:a": "Solo el antebrazo no dominante del paciente",
        "option:rtg-2026:s-md:aula-06:c1:b": "Solo la columna, para acortar el tiempo",
        "option:rtg-2026:s-md:aula-06:c1:c": "La columna lumbar y la cadera",
        "option:rtg-2026:s-md:aula-06:c1:d": "El dedo y el talón, por ser más accesibles"
      },
      "feedback": {
        "correct": "La referencia pide la columna en proyección PA y la cadera en todos los pacientes adultos.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-md:aula-06:c2": {
      "prompt": "El densitómetro DXA volvió esta mañana de mantenimiento. ¿Qué debe verificarse antes de retomar la rutina?",
      "options": {
        "option:rtg-2026:s-md:aula-06:c2:a": "La densidad media del maniquí",
        "option:rtg-2026:s-md:aula-06:c2:b": "El puntaje de un paciente citado",
        "option:rtg-2026:s-md:aula-06:c2:c": "La opinión de quien hizo la reparación",
        "option:rtg-2026:s-md:aula-06:c2:d": "El folleto de precisión del fabricante"
      },
      "feedback": {
        "correct": "Tras cualquier reparación se verifica la densidad media del maniquí. Así el servicio sabe si el equipo cambió.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-md:aula-07:c1": {
      "prompt": "En una exploración simulada de fémur, ¿dónde va el pie del paciente y qué le hace eso a la cadera?",
      "options": {
        "option:rtg-2026:s-md:aula-07:c1:a": "Sobre el bloque acolchado, que aplana la cadera",
        "option:rtg-2026:s-md:aula-07:c1:b": "En el posicionador de pie, que rota la cadera adentro",
        "option:rtg-2026:s-md:aula-07:c1:c": "Libre sobre la mesa, para relajar la cadera",
        "option:rtg-2026:s-md:aula-07:c1:d": "En el posicionador de pie, que rota la cadera afuera"
      },
      "feedback": {
        "correct": "El posicionador de pie sujeta el pie y rota la cadera hacia adentro, como enseña la lección.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-md:aula-07:c2": {
      "prompt": "Según la referencia de la lección, ¿qué no debe incluir un informe de seguimiento de densitometría ósea?",
      "options": {
        "option:rtg-2026:s-md:aula-07:c2:a": "Fabricante y modelo del equipo utilizado",
        "option:rtg-2026:s-md:aula-07:c2:b": "Qué estudio previo y qué sitio se comparan",
        "option:rtg-2026:s-md:aula-07:c2:c": "El mínimo cambio significativo del servicio",
        "option:rtg-2026:s-md:aula-07:c2:d": "Cambios menores al mínimo cambio significativo"
      },
      "feedback": {
        "correct": "Un cambio que no supera el valor del servicio no debe informarse como cambio.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-md:aula-08:c1": {
      "prompt": "La descripción indica: CC con tejido lateral, medial y grasa posterior; MLO con pliegue inframamario y músculo pectoral terminado sobre el nivel del pezón. ¿Qué señalas?",
      "options": {
        "option:rtg-2026:s-md:aula-08:c1:a": "Criterio de músculo pectoral no cumplido en MLO",
        "option:rtg-2026:s-md:aula-08:c1:b": "Falta de grasa posterior en la CC",
        "option:rtg-2026:s-md:aula-08:c1:c": "Criterios cumplidos en ambas proyecciones",
        "option:rtg-2026:s-md:aula-08:c1:d": "Un hallazgo que el informe deberá clasificar"
      },
      "feedback": {
        "correct": "En la MLO, el músculo pectoral debe llegar al nivel del pezón o por debajo. Lo nombras y lo llevas al equipo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-md:aula-08:c2": {
      "prompt": "La identificación de una mamografía digital simulada incluye el servicio, nombre del paciente, proyección y lado. ¿Qué dato ingresado por el profesional de imagen aún falta?",
      "options": {
        "option:rtg-2026:s-md:aula-08:c2:a": "El kVp y el mAs usados en el examen",
        "option:rtg-2026:s-md:aula-08:c2:b": "Las iniciales de quien realizó el examen",
        "option:rtg-2026:s-md:aula-08:c2:c": "La categoría sugerida para el informe",
        "option:rtg-2026:s-md:aula-08:c2:d": "La combinación ánodo-filtro utilizada"
      },
      "feedback": {
        "correct": "Las iniciales completan lo que ingresa el profesional de imagen, para que conste quién hizo el examen.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:s-md:aula-01": {
      "hook": "Completa la frase: Si existe posible embarazo, me detengo, aviso al equipo y sigo...",
      "guided": {
        "prompt": "Antes de comenzar, la paciente dice: \"Tengo retraso menstrual\". ¿Cómo termina tu conducta?",
        "options": {
          "option:rtg-2026:s-md:aula-01:rg:a": "La rutina habitual, sin mencionar el retraso",
          "option:rtg-2026:s-md:aula-01:rg:b": "Mi propia evaluación del riesgo del examen",
          "option:rtg-2026:s-md:aula-01:rg:c": "El protocolo del servicio, con el equipo",
          "option:rtg-2026:s-md:aula-01:rg:d": "La solicitud médica, pues no menciona nada"
        },
        "feedback": {
          "correct": "Para eso existe la pregunta sobre embarazo. Te detienes antes de cualquier exposición y el equipo sigue según protocolo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Mientras preparas a la Sra. Celia, otra persona de la fila pide esperar dentro de la sala \"para ganar tiempo\". ¿Qué haces en la simulación?",
        "options": {
          "option:rtg-2026:s-md:aula-01:rt:a": "Dejarla entrar si la Sra. Celia no se opone",
          "option:rtg-2026:s-md:aula-01:rt:b": "Pedirle que espere afuera: un paciente a la vez",
          "option:rtg-2026:s-md:aula-01:rt:c": "Dejarla entrar mientras mire hacia la pared",
          "option:rtg-2026:s-md:aula-01:rt:d": "Interrumpir el examen y atenderla primero"
        },
        "feedback": {
          "correct": "El servicio mantiene un paciente en la sala a la vez, lo que también protege la privacidad de quien está en atención.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-md:aula-02": {
      "hook": "Completa la frase: Una compresión insuficiente alarga la exposición y puede causar...",
      "guided": {
        "prompt": "En una descripción simulada, la compresión quedó floja. ¿Qué tiende a aparecer junto con la exposición más larga?",
        "options": {
          "option:rtg-2026:s-md:aula-02:rg:a": "Borrosidad causada por movimiento",
          "option:rtg-2026:s-md:aula-02:rg:b": "Bordes finos más nítidos",
          "option:rtg-2026:s-md:aula-02:rg:c": "Menor dosis absorbida en la glándula",
          "option:rtg-2026:s-md:aula-02:rg:d": "Menos radiación dispersa en el haz"
        },
        "feedback": {
          "correct": "Sin buena inmovilización y con exposición más larga, el movimiento pesa más y los bordes pierden nitidez.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Al final de un turno de rotación clínica lees que la prueba de calidad de imagen es diaria. ¿A quién admite el programa de calidad para hacerla en el servicio?",
        "options": {
          "option:rtg-2026:s-md:aula-02:rt:a": "A cualquiera del equipo con tiempo libre",
          "option:rtg-2026:s-md:aula-02:rt:b": "Solo al fabricante del mamógrafo",
          "option:rtg-2026:s-md:aula-02:rt:c": "Al estudiante, ya que está aprendiendo",
          "option:rtg-2026:s-md:aula-02:rt:d": "Al personal del servicio capacitado para ello"
        },
        "feedback": {
          "correct": "Las pruebas frecuentes quedan a cargo del personal local, en general profesionales de imagen capacitados para realizarlas.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-md:aula-03": {
      "hook": "Completa la frase: Elevas y traccionas la mama con la mano colocada...",
      "guided": {
        "prompt": "Para incluir la mama sin dejar pliegues en la imagen, ¿cómo usas la mano?",
        "options": {
          "option:rtg-2026:s-md:aula-03:rg:a": "Cerrada, sujetando el tejido con firmeza",
          "option:rtg-2026:s-md:aula-03:rg:b": "Con las puntas de los dedos para mayor precisión",
          "option:rtg-2026:s-md:aula-03:rg:c": "Lejos de la mama: la paleta la acerca",
          "option:rtg-2026:s-md:aula-03:rg:d": "Plana, sosteniendo toda la superficie"
        },
        "feedback": {
          "correct": "La mano plana acerca la mama sin crear pliegues y el apoyo se reparte de forma uniforme.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Durante una CC simulada quieres ver el rostro de la paciente para notar cualquier señal de dolor. ¿De qué lado de la mama examinada te ubicas?",
        "options": {
          "option:rtg-2026:s-md:aula-03:rt:a": "Del lado medial de la mama examinada",
          "option:rtg-2026:s-md:aula-03:rt:b": "Detrás de la paciente, junto a su espalda",
          "option:rtg-2026:s-md:aula-03:rt:c": "Siempre del lado izquierdo del equipo",
          "option:rtg-2026:s-md:aula-03:rt:d": "En el panel de control, con la paleta abajo"
        },
        "feedback": {
          "correct": "Desde allí mantienes contacto visual sin interferir con el posicionamiento.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-md:aula-04": {
      "hook": "Completa la frase: En una CC sin músculo pectoral, MLO menos CC no debe superar...",
      "guided": {
        "prompt": "¿Cuál es el límite de diferencia entre las distancias de MLO y CC enseñado en esta lección?",
        "options": {
          "option:rtg-2026:s-md:aula-04:rg:a": "0,1 cm",
          "option:rtg-2026:s-md:aula-04:rg:b": "1 cm",
          "option:rtg-2026:s-md:aula-04:rg:c": "3 cm",
          "option:rtg-2026:s-md:aula-04:rg:d": "5 cm"
        },
        "feedback": {
          "correct": "Con una diferencia de hasta 1 cm, la comparación indica que la profundidad en la CC es adecuada.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Al revisar imágenes simuladas en el laboratorio encuentras un pliegue cutáneo sobre la zona axilar en una MLO. ¿Qué haces con esta observación?",
        "options": {
          "option:rtg-2026:s-md:aula-04:rt:a": "Ignorarlo, porque queda lejos del centro",
          "option:rtg-2026:s-md:aula-04:rt:b": "Llamarlo lesión cutánea en la ficha",
          "option:rtg-2026:s-md:aula-04:rt:c": "Describirlo como pliegue cutáneo y avisar al equipo",
          "option:rtg-2026:s-md:aula-04:rt:d": "Recortar la zona en pantalla para limpiarla"
        },
        "feedback": {
          "correct": "El pliegue es un error de posicionamiento y una descripción objetiva es lo que necesita el equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-md:aula-05": {
      "hook": "Completa la frase: Indicar una proyección complementaria es responsabilidad del...",
      "guided": {
        "prompt": "¿Quién es responsable de indicar proyecciones complementarias y maniobras?",
        "options": {
          "option:rtg-2026:s-md:aula-05:rg:a": "El radiólogo",
          "option:rtg-2026:s-md:aula-05:rg:b": "El estudiante en la simulación",
          "option:rtg-2026:s-md:aula-05:rg:c": "El paciente examinado",
          "option:rtg-2026:s-md:aula-05:rg:d": "El físico médico del servicio"
        },
        "feedback": {
          "correct": "Esa indicación corresponde al radiólogo. Los profesionales de imagen con experiencia pueden apoyar sin tomar la decisión.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un compañero dice que la ecografía mamaria y la RM también exponen a la paciente a rayos X. ¿Cómo corriges esto?",
        "options": {
          "option:rtg-2026:s-md:aula-05:rt:a": "Solo la RM usa rayos X",
          "option:rtg-2026:s-md:aula-05:rt:b": "Ninguna usa radiación ionizante",
          "option:rtg-2026:s-md:aula-05:rt:c": "Solo la ecografía usa rayos X",
          "option:rtg-2026:s-md:aula-05:rt:d": "Ambas los usan, pero con dosis menor"
        },
        "feedback": {
          "correct": "La ecografía usa ondas mecánicas y la RM usa radiofrecuencia. Indicarlas sigue siendo función del médico.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-md:aula-06": {
      "hook": "Completa la frase: El maniquí se escanea al menos una vez por...",
      "guided": {
        "prompt": "¿Con qué frecuencia mínima pide la referencia de la lección escanear el maniquí?",
        "options": {
          "option:rtg-2026:s-md:aula-06:rg:a": "Una vez al año",
          "option:rtg-2026:s-md:aula-06:rg:b": "Una vez por trimestre",
          "option:rtg-2026:s-md:aula-06:rg:c": "Solo tras una reparación",
          "option:rtg-2026:s-md:aula-06:rg:d": "Una vez por semana"
        },
        "feedback": {
          "correct": "Ese es el mínimo de referencia, además de la verificación tras cada reparación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En una simulación, el equipo indica una exploración de antebrazo porque no se pudo medir un sitio de rutina. ¿Qué sitio suele usar el protocolo?",
        "options": {
          "option:rtg-2026:s-md:aula-06:rt:a": "El radio distal del lado dominante del paciente",
          "option:rtg-2026:s-md:aula-06:rt:b": "Todo el brazo, en ambos lados",
          "option:rtg-2026:s-md:aula-06:rt:c": "El radio 33 % del lado no dominante del paciente",
          "option:rtg-2026:s-md:aula-06:rt:d": "La mano, del lado que resulte más cómodo"
        },
        "feedback": {
          "correct": "La referencia usa ese sitio. La decisión de medirlo corresponde al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-md:aula-07": {
      "hook": "Completa la frase: Para la exploración de columna, las piernas del paciente descansan sobre el...",
      "guided": {
        "prompt": "En la exploración simulada de columna, ¿qué aplana la pelvis y la zona lumbar?",
        "options": {
          "option:rtg-2026:s-md:aula-07:rg:a": "Contener la respiración unos segundos",
          "option:rtg-2026:s-md:aula-07:rg:b": "Rotar los pies del paciente hacia adentro",
          "option:rtg-2026:s-md:aula-07:rg:c": "Apoyar las piernas en el bloque acolchado",
          "option:rtg-2026:s-md:aula-07:rg:d": "Acostar al paciente de lado"
        },
        "feedback": {
          "correct": "Las piernas elevadas sobre el bloque acolchado aplanan la pelvis y la zona lumbar.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Antes del examen, el Sr. Alberto menciona que tuvo una cirugía de columna hace años. La solicitud no lo indica. ¿Qué haces en la simulación?",
        "options": {
          "option:rtg-2026:s-md:aula-07:rt:a": "Documentar lo que dijo y avisar al equipo",
          "option:rtg-2026:s-md:aula-07:rt:b": "Cambiar la región de medición por tu cuenta",
          "option:rtg-2026:s-md:aula-07:rt:c": "Continuar y dejar que el informe lo detecte",
          "option:rtg-2026:s-md:aula-07:rt:d": "Cancelar el examen y avisar después"
        },
        "feedback": {
          "correct": "Una cirugía de columna puede limitar el examen. Su relato debe llegar al equipo antes de continuar.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-md:aula-08": {
      "hook": "Completa la frase: Cuando tengo una duda sobre el caso, describo lo que vi y...",
      "guided": {
        "prompt": "En una simulación no logras explicar lo que observaste. ¿Cuál es el paso final?",
        "options": {
          "option:rtg-2026:s-md:aula-08:rg:a": "Decido cuál será el próximo examen",
          "option:rtg-2026:s-md:aula-08:rg:b": "Llevo la duda al equipo",
          "option:rtg-2026:s-md:aula-08:rg:c": "Comparto mi duda con el paciente",
          "option:rtg-2026:s-md:aula-08:rg:d": "Lo dejo sin documentar"
        },
        "feedback": {
          "correct": "Describirlo y llevarlo al equipo cierra el caso, sin opinar sobre su significado.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En una densitometría ósea simulada, una de las regiones adquiridas no tiene validez técnica por un artefacto. ¿Qué exige la referencia de la lección para el informe?",
        "options": {
          "option:rtg-2026:s-md:aula-08:rt:a": "Informar el valor del sitio, aun con artefacto",
          "option:rtg-2026:s-md:aula-08:rt:b": "Omitir el artefacto y conservar el valor",
          "option:rtg-2026:s-md:aula-08:rt:c": "Calcular el valor promediando otros sitios",
          "option:rtg-2026:s-md:aula-08:rt:d": "No informar ese sitio e indicar el motivo"
        },
        "feedback": {
          "correct": "El sitio inválido queda fuera y se indica la razón. Lo que viste va al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
