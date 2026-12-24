// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_S_RT_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:s-rt",
  "unitId": "unit:rtg-2026:s-rt",
  "contentVersion": "rtg-2026-s-rt-v1",
  "locale": "es",
  "materialSha256": "8f62b175615dca369c37626cecf13a281c5ffd13090c73edead4e384b4155a5a",
  "presentation": {
    "title": "Profundización en radioterapia",
    "description": "Paciente, equipo, física, equipamiento, posicionamiento, simulación por TC, vocabulario de planificación y controles para detectar discrepancias e informarlas al equipo en simulación supervisada.",
    "unitTitle": "Profundización en radioterapia",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Profundización en radioterapia."
    }
  },
  "activities": {
    "activity:rtg-2026:s-rt:aula-01": {
      "step:rtg-2026:s-rt:aula-01:abertura": {
        "kind": "presentation",
        "title": "Paciente y equipo",
        "body": "Hoy aprenderás quién hace cada tarea en el servicio de radioterapia y a quién llevar lo que relata el paciente.",
        "dialogue": {
          "setting": "Recepción del servicio de radioterapia",
          "lines": [
            {
              "text": "Es mi primera sesión. ¿Puede entrar mi hija conmigo a la sala?",
              "name": "Sra. Marta"
            },
            {
              "text": "Profa. Lia, me quedé bloqueada. No sé qué puedo responder y qué corresponde al equipo."
            },
            {
              "text": "Empieza por aquí: ¿quién hace qué en este servicio y qué cambia cuando la pregunta viene de la paciente?"
            }
          ]
        }
      },
      "step:rtg-2026:s-rt:aula-01:conceito": {
        "kind": "presentation",
        "title": "Cada función cubre una parte del cuidado",
        "body": "En radioterapia, el oncólogo radioterápico consulta al paciente y prescribe el tipo y la duración del tratamiento. La física médica calcula la dosis y controla la calidad de los equipos. Los profesionales de radioterapia posicionan al paciente y operan el equipo. Enfermería orienta los cuidados de apoyo, como el cuidado de la piel. Con el haz activo, solo el paciente permanece en la sala de tratamiento, mientras el equipo lo observa y habla con él desde la sala de control por cámara e intercomunicador. Como estudiante, nunca evalúas ni minimizas lo que cuenta el paciente. Ante síntomas, dudas sobre resultados o intención de faltar: escucha, detente e informa al equipo.",
        "keyPoints": [
          "Prescribir, calcular y posicionar son funciones distintas.",
          "El paciente queda solo en la sala, visto y oído desde la sala de control.",
          "Todo relato del paciente va al equipo con sus propias palabras."
        ]
      },
      "interaction:rtg-2026:s-rt:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recordando la unidad M13: ¿cuál es el papel de la radiación en la radioterapia?",
        "help": "Piensa en la diferencia entre la radiación usada para obtener imágenes y la usada para tratar.",
        "feedback": {
          "correct": "Exacto. Aquí la radiación ionizante es el tratamiento: destruye células tumorales o impide que se multipliquen.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recordando la unidad M13: ¿cuál es el papel de la radiación en la radioterapia?",
        "options": {
          "option:rtg-2026:s-rt:aula-01:i1:a": {
            "label": "Formar la imagen que va al informe radiológico",
            "explanation": "Eso describe la radiación en imagen diagnóstica. Repasa la diferencia entre radiación para ver y radiación para tratar."
          },
          "option:rtg-2026:s-rt:aula-01:i1:b": {
            "label": "Marcar la piel para guiar la alineación diaria",
            "explanation": "Las marcas en la piel se hacen con tinta o tatuajes, no con el haz de tratamiento. Revisa la finalidad del haz."
          },
          "option:rtg-2026:s-rt:aula-01:i1:c": {
            "label": "Actuar directamente sobre las células del tumor",
            "explanation": "Exacto. Aquí la radiación ionizante es el tratamiento: destruye células tumorales o impide que se multipliquen."
          },
          "option:rtg-2026:s-rt:aula-01:i1:d": {
            "label": "Medir cuánto cambió el tumor de tamaño",
            "explanation": "Medir cambios en el tamaño tumoral no es función del haz de tratamiento. Repasa qué hace la radiación en las células."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada función del equipo de radioterapia con lo que realiza.",
        "help": "Busca el verbo de acción que describe cada función antes de unir los pares.",
        "feedback": {
          "correct": "Definir, calcular, posicionar y orientar: conocer estas funciones te indica a quién llevar cada pregunta.",
          "incorrect": "Repasa el concepto y busca el verbo clave de cada función. Presta atención a quién calcula y quién opera."
        },
        "prompt": "Relaciona cada función del equipo de radioterapia con lo que realiza.",
        "pairs": {
          "pair:rtg-2026:s-rt:aula-01:i2:1": {
            "left": "Oncólogo radioterápico",
            "right": "Consulta y define el tipo y la duración del tratamiento"
          },
          "pair:rtg-2026:s-rt:aula-01:i2:2": {
            "left": "Física médica",
            "right": "Calcula la dosis y controla la calidad de los equipos"
          },
          "pair:rtg-2026:s-rt:aula-01:i2:3": {
            "left": "Profesional de radioterapia",
            "right": "Posiciona al paciente y opera el equipo de tratamiento"
          },
          "pair:rtg-2026:s-rt:aula-01:i2:4": {
            "left": "Enfermería",
            "right": "Orienta los cuidados de apoyo, como el cuidado de la piel"
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces ante su petición?",
        "help": "Separa explicar la norma de la sala de atender su miedo, y piensa en quién conduce la sesión.",
        "feedback": {
          "correct": "Exacto. La norma se aplica y su miedo merece atención de quien conduce la sesión: el profesional de radioterapia le explica cómo la ven y la oyen.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces ante su petición?",
        "context": "En la puerta de la sala de tratamiento, la Sra. Marta pregunta: \"¿Puede quedarse mi hija adentro conmigo? Me da miedo estar sola\". El profesional de radioterapia está terminando de preparar la mesa de tratamiento y tú observas como estudiante.",
        "options": {
          "option:rtg-2026:s-rt:aula-01:i3:a": {
            "label": "Dices que su hija puede entrar hasta activar el haz",
            "explanation": "Con el haz activo, solo la paciente queda en la sala, y quién entra antes lo decide el profesional de radioterapia. Repasa la norma de la sala."
          },
          "option:rtg-2026:s-rt:aula-01:i3:b": {
            "label": "Dices que solo ella queda y llamas al profesional",
            "explanation": "Exacto. La norma se aplica y su miedo merece atención de quien conduce la sesión: el profesional de radioterapia le explica cómo la ven y la oyen."
          },
          "option:rtg-2026:s-rt:aula-01:i3:c": {
            "label": "Dices que el miedo pasará y que solo se quede quieta",
            "explanation": "Minimizar su miedo deja a la paciente sin apoyo. Revisa a quién llevar lo que compartió."
          },
          "option:rtg-2026:s-rt:aula-01:i3:d": {
            "label": "Llevas a su hija a la sala de control para observar",
            "explanation": "Hacer pasar a alguien a la sala de control no es decisión de un estudiante. Repasa quién conduce la sesión y llámalo."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cuál es tu acción ahora mismo?",
        "help": "Pregúntate quién necesita esta información y en qué momento.",
        "feedback": {
          "correct": "Exacto. No juzgas el síntoma: te detienes, transmites el relato tal como lo dijo y dejas que el equipo decida cómo proceder.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cuál es tu acción ahora mismo?",
        "context": "El Sr. Jorge ya está en la mesa de tratamiento. Mientras el profesional de radioterapia revisa la ficha de tratamiento, él te susurra: \"Desde ayer tengo un mareo raro, pero no se lo digas a nadie o me suspenden el tratamiento\".",
        "options": {
          "option:rtg-2026:s-rt:aula-01:i4:a": {
            "label": "Guardas el secreto, porque él lo pidió y es breve",
            "explanation": "Ocultar el relato deja al equipo sin información importante sobre el paciente. Repasa: todo síntoma relatado va al equipo."
          },
          "option:rtg-2026:s-rt:aula-01:i4:b": {
            "label": "Le dices que el mareo es común para tranquilizarlo",
            "explanation": "Eso es evaluar un síntoma, algo fuera del papel del estudiante. Repasa la acción correcta cuando un paciente relata un síntoma."
          },
          "option:rtg-2026:s-rt:aula-01:i4:c": {
            "label": "Lo anotas para contarlo al equipo al fin del turno",
            "explanation": "Esperar hasta el final del turno entrega la información después de la sesión. Revisa cuándo debe saberlo el equipo."
          },
          "option:rtg-2026:s-rt:aula-01:i4:d": {
            "label": "Avisas ya al profesional con sus palabras exactas",
            "explanation": "Exacto. No juzgas el síntoma: te detienes, transmites el relato tal como lo dijo y dejas que el equipo decida cómo proceder."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En el pasillo, otra paciente te pregunta: \"Después de todo esto me voy a curar, ¿verdad?\". ¿Qué respuesta respeta tu papel?",
        "help": "Separa escuchar con respeto de hacer promesas sobre resultados.",
        "feedback": {
          "correct": "Exacto. Escuchas sin hacer promesas, y cualquier conversación sobre resultados corresponde al médico que lleva su tratamiento.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En el pasillo, otra paciente te pregunta: \"Después de todo esto me voy a curar, ¿verdad?\". ¿Qué respuesta respeta tu papel?",
        "options": {
          "option:rtg-2026:s-rt:aula-01:i5:a": {
            "label": "Escuchas y llevas su pregunta al oncólogo radioterápico",
            "explanation": "Exacto. Escuchas sin hacer promesas, y cualquier conversación sobre resultados corresponde al médico que lleva su tratamiento."
          },
          "option:rtg-2026:s-rt:aula-01:i5:b": {
            "label": "Le aseguras que sí para darle ánimo en su sesión",
            "explanation": "Prometer un resultado está fuera del papel del estudiante y puede no cumplirse. Repasa a quién llevar esa pregunta."
          },
          "option:rtg-2026:s-rt:aula-01:i5:c": {
            "label": "Explicas qué suele ocurrir en casos como el suyo",
            "explanation": "Hablar de resultados esperados es dar un pronóstico, y eso no es tu función. Revisa qué hacer con su pregunta."
          },
          "option:rtg-2026:s-rt:aula-01:i5:d": {
            "label": "Dices que no puedes hablar de eso y sigues andando",
            "explanation": "Seguir caminando deja a la paciente desatendida. Repasa la regla: escuchar y llevar la pregunta al equipo."
          }
        }
      },
      "step:rtg-2026:s-rt:aula-01:fecho": {
        "kind": "presentation",
        "title": "Ya sabes a quién llevarlo",
        "body": "Ahora puedes explicar qué hace cada función del equipo y llevar al equipo lo que comparte un paciente sin evaluar, minimizar ni prometer.",
        "dialogue": {
          "lines": [
            {
              "text": "Escuchar bien también es trabajo. Lo que oyes solo ayuda cuando llega a quienes pueden actuar."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-rt:aula-02": {
      "step:rtg-2026:s-rt:aula-02:abertura": {
        "kind": "presentation",
        "title": "Física, radiobiología y protección",
        "body": "Hoy aprenderás a ordenar la producción del haz, nombrar las cinco R y reconocer las barreras de seguridad de la sala de tratamiento.",
        "dialogue": {
          "setting": "Pasillo frente a la sala del acelerador lineal",
          "lines": [
            {
              "text": "Esa pared es muy gruesa. ¿Por qué está construida así?"
            },
            {
              "text": "Este haz es de alta energía. Y la puerta forma parte del sistema de seguridad, no es una puerta común."
            },
            {
              "text": "Sigamos el recorrido: ¿de dónde sale este haz, qué hace en la célula y qué protege a quienes están afuera?"
            }
          ]
        }
      },
      "step:rtg-2026:s-rt:aula-02:conceito": {
        "kind": "presentation",
        "title": "De la guía de ondas a la puerta de la sala",
        "body": "En un acelerador lineal, las microondas aceleran electrones por una guía de ondas. Al chocar contra un blanco de metal pesado, producen rayos X de alta energía y el haz se conforma al salir. La radiación daña el ADN, incluso mediante radicales reactivos del agua. Las cinco R nombran factores biológicos en la respuesta al tratamiento fraccionado. La protección suma barreras: paredes de plomo y concreto, sala de control externa, enclavamiento de la puerta y botones de parada de emergencia. Accionar un dispositivo detiene la irradiación al instante y solo se reinicia en consola. Con fuente sellada, esta se retrae al cabezal blindado, incluso sin electricidad.",
        "keyPoints": [
          "Reparación: corregir daño en el ADN. Redistribución: pasar a una fase más sensible del ciclo celular.",
          "Repoblación: proliferación entre fracciones. Reoxigenación: más oxígeno aumenta sensibilidad. Radiosensibilidad: la respuesta varía.",
          "Puerta abierta o botón de parada accionado: la irradiación se detiene de inmediato."
        ]
      },
      "interaction:rtg-2026:s-rt:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recordando la unidad M13: en radioterapia de haz externo, ¿dónde se encuentra la fuente de radiación?",
        "help": "Piensa en el nombre de la modalidad: ¿externa respecto a quién?",
        "feedback": {
          "correct": "Exacto. En radioterapia de haz externo el equipo permanece alejado del paciente, y hoy ves cómo genera el haz.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recordando la unidad M13: en radioterapia de haz externo, ¿dónde se encuentra la fuente de radiación?",
        "options": {
          "option:rtg-2026:s-rt:aula-02:i1:a": {
            "label": "Dentro del paciente, que recibió un radiofármaco",
            "explanation": "Eso describe la medicina nuclear. Repasa cómo se disponen el equipo y el paciente en radioterapia de haz externo."
          },
          "option:rtg-2026:s-rt:aula-02:i1:b": {
            "label": "En el equipo, ubicado a distancia del paciente",
            "explanation": "Exacto. En radioterapia de haz externo el equipo permanece alejado del paciente, y hoy ves cómo genera el haz."
          },
          "option:rtg-2026:s-rt:aula-02:i1:c": {
            "label": "En las marcas de alineación sobre la piel",
            "explanation": "Las marcas en la piel solo guían el posicionamiento y no emiten radiación. Revisa de dónde sale el haz."
          },
          "option:rtg-2026:s-rt:aula-02:i1:d": {
            "label": "En aplicadores colocados junto al tumor",
            "explanation": "Los aplicadores en contacto con el blanco pertenecen a la braquiterapia. Repasa cómo funciona la radioterapia externa."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los pasos de la producción del haz de rayos X en un acelerador lineal en el orden enseñado en esta lección.",
        "help": "Encuentra el paso en el que el electrón deja de ser la partícula principal en movimiento.",
        "feedback": {
          "correct": "Esa es la cadena: la energía de microondas acelera electrones, el blanco produce rayos X y el haz sale conformado.",
          "incorrect": "Revisa de nuevo: los rayos X solo existen tras el choque de los electrones contra el blanco, y conformar el haz va al final."
        },
        "prompt": "Ordena los pasos de la producción del haz de rayos X en un acelerador lineal en el orden enseñado en esta lección.",
        "items": {
          "item:rtg-2026:s-rt:aula-02:i2:4": "Se producen rayos X de alta energía",
          "item:rtg-2026:s-rt:aula-02:i2:1": "Las microondas entran en la guía de ondas",
          "item:rtg-2026:s-rt:aula-02:i2:2": "Los electrones son acelerados",
          "item:rtg-2026:s-rt:aula-02:i2:3": "Los electrones chocan contra el blanco de metal pesado",
          "item:rtg-2026:s-rt:aula-02:i2:5": "El haz se conforma al salir del equipo"
        }
      },
      "interaction:rtg-2026:s-rt:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada una de estas R de la radiobiología con lo que nombra.",
        "help": "Fíjate en la raíz de cada palabra: ya señala el proceso biológico.",
        "feedback": {
          "correct": "Ese es el vocabulario. Nombra factores biológicos sin prescribir ninguna dosis.",
          "incorrect": "Repasa los puntos clave: cada R apunta a su significado en el propio nombre. Empieza por la que tengas segura."
        },
        "prompt": "Relaciona cada una de estas R de la radiobiología con lo que nombra.",
        "pairs": {
          "pair:rtg-2026:s-rt:aula-02:i3:1": {
            "left": "Reparación",
            "right": "Capacidad de corregir daños en el ADN"
          },
          "pair:rtg-2026:s-rt:aula-02:i3:2": {
            "left": "Redistribución",
            "right": "Las células pasan a una fase más sensible del ciclo"
          },
          "pair:rtg-2026:s-rt:aula-02:i3:3": {
            "left": "Repoblación",
            "right": "Proliferación celular entre fracciones del tratamiento"
          },
          "pair:rtg-2026:s-rt:aula-02:i3:4": {
            "left": "Reoxigenación",
            "right": "Mayor sensibilidad en tejido bien oxigenado"
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué le respondes ahora?",
        "help": "Piensa para qué sirve el enclavamiento de la puerta y quién controla la sesión.",
        "feedback": {
          "correct": "Exacto. Quien conduce la sesión decide cuándo se abre la puerta. El cuaderno espera y una parada de seguridad nunca es un atajo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué le respondes ahora?",
        "context": "Duda dejó su cuaderno dentro de la sala de tratamiento. El profesional de radioterapia ya cerró la puerta y la sesión está por comenzar. Ella pregunta: \"¿Puedo abrir un segundo? Si se abre, el equipo se detiene solo de todos modos\".",
        "options": {
          "option:rtg-2026:s-rt:aula-02:i4:a": {
            "label": "Ábrela, pues el enclavamiento se encarga de todo",
            "explanation": "El enclavamiento detiene la irradiación si se abre la puerta, pero no es un paso de rutina. Repasa quién controla el acceso."
          },
          "option:rtg-2026:s-rt:aula-02:i4:b": {
            "label": "Entra rápido antes de que lo note el profesional",
            "explanation": "Entrar sin que lo sepa el profesional de radioterapia elimina la verificación básica de seguridad. Revisa a quién avisar."
          },
          "option:rtg-2026:s-rt:aula-02:i4:c": {
            "label": "Deja la puerta cerrada y avisa al profesional",
            "explanation": "Exacto. Quien conduce la sesión decide cuándo se abre la puerta. El cuaderno espera y una parada de seguridad nunca es un atajo."
          },
          "option:rtg-2026:s-rt:aula-02:i4:d": {
            "label": "Espera a que active el haz y luego abre la puerta",
            "explanation": "Abrir la puerta con el haz activo interrumpe el tratamiento del paciente y exige reiniciar desde la consola. Repasa el papel de la puerta."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Durante un recorrido ves una sala de teleterapia con fuente sellada. El edificio sufre un corte eléctrico durante una sesión. ¿Qué debe ocurrir con la fuente?",
        "help": "Piensa en qué hace el blindaje del equipo cuando no hay haz.",
        "feedback": {
          "correct": "Exacto. Sin electricidad, la fuente se retrae al cabezal blindado y solo sale al reiniciar desde la consola, igual que el enclavamiento y los botones detienen la irradiación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Durante un recorrido ves una sala de teleterapia con fuente sellada. El edificio sufre un corte eléctrico durante una sesión. ¿Qué debe ocurrir con la fuente?",
        "options": {
          "option:rtg-2026:s-rt:aula-02:i5:a": {
            "label": "Quedar expuesta hasta terminar la fracción prevista",
            "explanation": "La fuente no puede quedar expuesta ante un corte eléctrico. Repasa para qué está diseñado el cabezal blindado."
          },
          "option:rtg-2026:s-rt:aula-02:i5:b": {
            "label": "Ser retirada de la sala por el personal de turno",
            "explanation": "Nadie retira la fuente a mano durante un corte eléctrico. Revisa adónde regresa de forma automática."
          },
          "option:rtg-2026:s-rt:aula-02:i5:c": {
            "label": "Cubrirse con un blindaje móvil dentro de la sala",
            "explanation": "La protección integrada no depende de un blindaje móvil. Repasa dónde permanece blindada la fuente."
          },
          "option:rtg-2026:s-rt:aula-02:i5:d": {
            "label": "Retraerse por completo dentro del cabezal blindado",
            "explanation": "Exacto. Sin electricidad, la fuente se retrae al cabezal blindado y solo sale al reiniciar desde la consola, igual que el enclavamiento y los botones detienen la irradiación."
          }
        }
      },
      "step:rtg-2026:s-rt:aula-02:fecho": {
        "kind": "presentation",
        "title": "Haz, célula y barreras",
        "body": "Ahora puedes ordenar la producción del haz, nombrar las cinco R como vocabulario de radiobiología y explicar qué ocurre cuando se acciona un dispositivo de seguridad.",
        "dialogue": {
          "lines": [
            {
              "text": "La puerta detiene el haz, sí. Lo que mantiene segura la sala es que todos respeten la puerta."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-rt:aula-03": {
      "step:rtg-2026:s-rt:aula-03:abertura": {
        "kind": "presentation",
        "title": "Equipamiento y modalidades",
        "body": "Hoy aprenderás a nombrar las partes del acelerador lineal y a distinguir la teleterapia de la braquiterapia.",
        "dialogue": {
          "setting": "Recorrido guiado por las salas de tratamiento",
          "lines": [
            {
              "text": "En esta sala hay un brazo enorme que gira. En la siguiente, una caja conectada a catéteres. Ambas son radioterapia."
            },
            {
              "text": "¿Cómo le explico a alguien cuál es cuál sin enredarme?"
            },
            {
              "text": "Buena pregunta. ¿Dónde está la fuente de radiación respecto al paciente en cada sala?"
            }
          ]
        }
      },
      "step:rtg-2026:s-rt:aula-03:conceito": {
        "kind": "presentation",
        "title": "Lejos del paciente o junto al tumor",
        "body": "En radioterapia de haz externo (teleterapia), el equipo queda alejado del paciente. En un acelerador lineal, el gantry gira, el colimador multiláminas en el cabezal conforma el haz y la mesa de tratamiento se desplaza mientras los láseres de alineación guían. La teleterapia también puede usar una fuente sellada en cabezal blindado. En braquiterapia, la fuente queda dentro o junto al tumor. En alta tasa de dosis (HDR), un equipo de carga diferida remota guarda iridio-192 y lo envía por catéteres mientras el paciente queda solo, visto y oído por el equipo. Tras un implante temporal, la fuente se retira y el paciente no emite radiación.",
        "keyPoints": [
          "El gantry gira, el colimador multiláminas da forma, la mesa y los láseres alinean.",
          "Teleterapia: a distancia. Braquiterapia: dentro o junto al tumor.",
          "La tarjeta de tratamiento indica equipo, día y hora. Si la agenda difiere, llama al equipo."
        ]
      },
      "interaction:rtg-2026:s-rt:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: De la lección anterior: ¿qué produce los rayos X dentro de un acelerador lineal?",
        "help": "Vuelve al momento en que el electrón choca contra algo pesado.",
        "feedback": {
          "correct": "Exacto. Los electrones acelerados chocan contra un blanco de metal pesado y generan rayos X de alta energía.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "De la lección anterior: ¿qué produce los rayos X dentro de un acelerador lineal?",
        "options": {
          "option:rtg-2026:s-rt:aula-03:i1:a": {
            "label": "El gantry girando alrededor del paciente",
            "explanation": "El giro cambia la dirección del haz sin producir rayos X. Repasa la cadena de producción de la lección anterior."
          },
          "option:rtg-2026:s-rt:aula-03:i1:b": {
            "label": "El colimador, cuando se abren sus láminas",
            "explanation": "El colimador da forma a un haz que ya existe. Revisa dónde se producen los rayos X."
          },
          "option:rtg-2026:s-rt:aula-03:i1:c": {
            "label": "Los láseres de alineación montados en la sala",
            "explanation": "Los láseres solo ayudan a posicionar al paciente. Repasa qué ocurre después de la guía de ondas."
          },
          "option:rtg-2026:s-rt:aula-03:i1:d": {
            "label": "Electrones acelerados chocando contra un blanco",
            "explanation": "Exacto. Los electrones acelerados chocan contra un blanco de metal pesado y generan rayos X de alta energía."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada parte de la sala del acelerador lineal con lo que hace.",
        "help": "Separa lo que actúa sobre el haz de lo que actúa sobre la posición del paciente.",
        "feedback": {
          "correct": "Cada parte tiene un verbo claro: girar, conformar, mover y alinear.",
          "incorrect": "Repasa el concepto: dos partes actúan sobre el haz y dos sobre el posicionamiento del paciente."
        },
        "prompt": "Relaciona cada parte de la sala del acelerador lineal con lo que hace.",
        "pairs": {
          "pair:rtg-2026:s-rt:aula-03:i2:1": {
            "left": "Gantry",
            "right": "Gira alrededor del paciente cambiando la dirección del haz"
          },
          "pair:rtg-2026:s-rt:aula-03:i2:2": {
            "left": "Colimador multiláminas",
            "right": "Da forma al haz según el campo planificado"
          },
          "pair:rtg-2026:s-rt:aula-03:i2:3": {
            "left": "Mesa de tratamiento",
            "right": "Se mueve arriba, abajo y hacia los lados"
          },
          "pair:rtg-2026:s-rt:aula-03:i2:4": {
            "left": "Láseres de alineación",
            "right": "Ayudan a verificar la alineación del paciente en la mesa"
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Un compañero dice: \"Tras una braquiterapia de implante temporal, la paciente sigue emitiendo radiación en casa\". ¿Qué respalda esta lección?",
        "help": "Piensa qué te indica la palabra temporal respecto a la fuente.",
        "feedback": {
          "correct": "Exacto. Al terminar un implante temporal, la fuente se retira y la paciente no emite radiación a otras personas.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Un compañero dice: \"Tras una braquiterapia de implante temporal, la paciente sigue emitiendo radiación en casa\". ¿Qué respalda esta lección?",
        "options": {
          "option:rtg-2026:s-rt:aula-03:i3:a": {
            "label": "Debe quedar aislada en casa durante meses",
            "explanation": "No se requiere aislamiento tras un implante temporal porque la fuente ya no está. Repasa qué ocurre al final."
          },
          "option:rtg-2026:s-rt:aula-03:i3:b": {
            "label": "La fuente se retira y no emite radiación",
            "explanation": "Exacto. Al terminar un implante temporal, la fuente se retira y la paciente no emite radiación a otras personas."
          },
          "option:rtg-2026:s-rt:aula-03:i3:c": {
            "label": "Solo personal del servicio puede acercarse",
            "explanation": "No aplica tal restricción una vez retirada la fuente. Revisa el final del tratamiento."
          },
          "option:rtg-2026:s-rt:aula-03:i3:d": {
            "label": "La fuente queda dentro hasta que decaiga",
            "explanation": "La palabra temporal indica justo lo contrario: la fuente no permanece dentro. Repasa el concepto."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces ante esta discrepancia entre la tarjeta y la agenda?",
        "help": "Pregúntate si tienes forma de saber cuál de los dos registros es el correcto.",
        "feedback": {
          "correct": "Exacto. Los dos registros difieren y elegir entre ellos no te corresponde: te detienes y llevas ambos al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces ante esta discrepancia entre la tarjeta y la agenda?",
        "context": "El Sr. Jorge muestra su tarjeta de tratamiento, que indica Equipo 2. La agenda de hoy lo asigna al Equipo 1 y él ya se levanta para ir a la sala. La tarjeta detalla región, equipo, médico, día y hora de cada paciente.",
        "options": {
          "option:rtg-2026:s-rt:aula-03:i4:a": {
            "label": "Le pides que espere y avisas al profesional",
            "explanation": "Exacto. Los dos registros difieren y elegir entre ellos no te corresponde: te detienes y llevas ambos al equipo."
          },
          "option:rtg-2026:s-rt:aula-03:i4:b": {
            "label": "Lo llevas al Equipo 1 porque la agenda es nueva",
            "explanation": "No puedes saber cuál registro está actualizado y elegir no es tu papel. Repasa qué hacer ante una discrepancia."
          },
          "option:rtg-2026:s-rt:aula-03:i4:c": {
            "label": "Lo llevas al Equipo 2 porque trae la tarjeta",
            "explanation": "Que la lleve el paciente no hace que la tarjeta sea la referencia correcta. Revisa quién resuelve la discrepancia."
          },
          "option:rtg-2026:s-rt:aula-03:i4:d": {
            "label": "Corriges la tarjeta para igualarla a la agenda",
            "explanation": "Alterar la tarjeta oculta la discrepancia al equipo. Repasa: muestra ambos registros sin editar ninguno."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: Según lo aprendido, ¿qué equipo es este?",
        "help": "Los catéteres te indican dónde quedará la fuente respecto al tumor.",
        "feedback": {
          "correct": "Exacto. Ese equipo guarda la fuente y la envía a catéteres ya colocados en el paciente.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Según lo aprendido, ¿qué equipo es este?",
        "context": "Al visitar otro servicio entras a una sala sin gantry. Un equipo se conecta por tubos a catéteres, y un compañero allí te comenta que guarda una fuente de iridio-192.",
        "options": {
          "option:rtg-2026:s-rt:aula-03:i5:a": {
            "label": "Un acelerador lineal de baja energía",
            "explanation": "Un acelerador lineal produce un haz con electrones y no guarda una fuente de iridio. Repasa cada modalidad."
          },
          "option:rtg-2026:s-rt:aula-03:i5:b": {
            "label": "Un tomógrafo de simulación de radioterapia",
            "explanation": "Un tomógrafo de simulación adquiere imágenes de planificación y no envía fuentes por catéteres. Revisa la función del equipo."
          },
          "option:rtg-2026:s-rt:aula-03:i5:c": {
            "label": "Un equipo de carga diferida remota",
            "explanation": "Exacto. Ese equipo guarda la fuente y la envía a catéteres ya colocados en el paciente."
          },
          "option:rtg-2026:s-rt:aula-03:i5:d": {
            "label": "Un cabezal blindado de teleterapia",
            "explanation": "Un cabezal de teleterapia permanece a distancia del paciente sin catéteres. Repasa el concepto."
          }
        }
      },
      "step:rtg-2026:s-rt:aula-03:fecho": {
        "kind": "presentation",
        "title": "Dos salas, una pregunta",
        "body": "Ahora puedes nombrar las partes del acelerador lineal, indicar dónde queda la fuente en cada modalidad y reconocer que una discrepancia entre tarjeta y agenda corresponde al equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "Cuando dudes ante una sala, vuelve a una pregunta: ¿dónde está la fuente respecto al paciente?"
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-rt:aula-04": {
      "step:rtg-2026:s-rt:aula-04:abertura": {
        "kind": "presentation",
        "title": "Posicionamiento e inmovilización",
        "body": "Hoy aprenderás cómo se reproduce la posición de tratamiento y qué hacer cuando algo no coincide en la mesa.",
        "dialogue": {
          "setting": "Sala de tratamiento, antes de que entre el paciente",
          "lines": [
            {
              "text": "El objetivo aquí es exactamente la misma posición todos los días. Idéntica de verdad, no apenas parecida."
            },
            {
              "text": "¿Esta máscara debe quedar tan ajustada? Siento que calza en cada curva de mi rostro.",
              "name": "Sr. Jorge"
            },
            {
              "text": "¿Y si un día no encaja bien? ¿La ajusto yo o cómo funciona?"
            }
          ]
        }
      },
      "step:rtg-2026:s-rt:aula-04:conceito": {
        "kind": "presentation",
        "title": "Reproducir exactamente la misma posición",
        "body": "La radioterapia repite la misma posición en cada sesión. En la simulación por TC, el equipo la registra: una máscara termoplástica o molde limita el movimiento, pequeños tatuajes o marcas de tinta marcan la piel y las fotografías de posicionamiento sirven de referencia. Los tatuajes son permanentes; las marcas de tinta se borran y deben conservarse hasta terminar. El día de la sesión, el profesional de radioterapia verifica la identidad, coloca los mismos dispositivos de inmovilización, alinea las marcas con los láseres y confirma que el paciente puede permanecer quieto. Marca borrada, máscara mal ajustada, accesorio faltante o postura insostenible: nunca adaptes ni rehagas. Detente e informa al equipo.",
        "keyPoints": [
          "Dispositivos de inmovilización, marcas, láseres y fotografías permiten reproducir la posición.",
          "Los tatuajes son permanentes; las marcas de tinta se borran y deben conservarse.",
          "Todo lo que no coincida en la mesa se informa al equipo sin ajustes del estudiante."
        ]
      },
      "interaction:rtg-2026:s-rt:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recordando la unidad M13: ¿para qué sirven una máscara termoplástica o un molde corporal durante el tratamiento?",
        "help": "Piensa qué cambia si el paciente se desplaza fuera de posición.",
        "feedback": {
          "correct": "Exacto. Hoy ves cómo estos dispositivos ayudan a reproducir exactamente la misma posición día tras día.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recordando la unidad M13: ¿para qué sirven una máscara termoplástica o un molde corporal durante el tratamiento?",
        "options": {
          "option:rtg-2026:s-rt:aula-04:i1:a": {
            "label": "Para limitar el movimiento en la mesa",
            "explanation": "Exacto. Hoy ves cómo estos dispositivos ayudan a reproducir exactamente la misma posición día tras día."
          },
          "option:rtg-2026:s-rt:aula-04:i1:b": {
            "label": "Para blindar el rostro frente al haz",
            "explanation": "Los dispositivos de inmovilización no son blindaje. Repasa qué ocurre si el paciente se mueve."
          },
          "option:rtg-2026:s-rt:aula-04:i1:c": {
            "label": "Para adquirir la imagen de referencia",
            "explanation": "Las imágenes provienen del tomógrafo de simulación o del sistema de imagen, no de la máscara. Revisa su función."
          },
          "option:rtg-2026:s-rt:aula-04:i1:d": {
            "label": "Para mostrar la dosis diaria a física",
            "explanation": "Una máscara no mide ni muestra dosis. Repasa por qué se utiliza."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los pasos que observas realizar al profesional de radioterapia en la mesa, en la secuencia enseñada aquí.",
        "help": "Pregúntate qué no tendría sentido alinear antes de completar un paso previo.",
        "feedback": {
          "correct": "Quién es, con qué dispositivos, alineado dónde y si puede sostener la posición: esa es la secuencia enseñada.",
          "incorrect": "Repasa el concepto: la identidad va primero, luego la inmovilización, después la alineación y al final confirmar quietud."
        },
        "prompt": "Ordena los pasos que observas realizar al profesional de radioterapia en la mesa, en la secuencia enseñada aquí.",
        "items": {
          "item:rtg-2026:s-rt:aula-04:i2:2": "Colocar los mismos dispositivos de inmovilización de la simulación",
          "item:rtg-2026:s-rt:aula-04:i2:4": "Confirmar que el paciente puede permanecer quieto",
          "item:rtg-2026:s-rt:aula-04:i2:1": "Verificar la identidad del paciente",
          "item:rtg-2026:s-rt:aula-04:i2:3": "Alinear las marcas de la piel con los láseres de la sala"
        }
      },
      "interaction:rtg-2026:s-rt:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada recurso de posicionamiento con lo que dice esta lección sobre él.",
        "help": "Empieza por las dos marcas de la piel: ¿cuál dura de forma permanente?",
        "feedback": {
          "correct": "Cada recurso apoya la reproducibilidad a su manera, y todos quedan documentados en la simulación.",
          "incorrect": "Repasa el concepto: dos marcas en la piel duran distinto tiempo, y los otros dos recursos sujetan o documentan la posición."
        },
        "prompt": "Relaciona cada recurso de posicionamiento con lo que dice esta lección sobre él.",
        "pairs": {
          "pair:rtg-2026:s-rt:aula-04:i3:1": {
            "left": "Máscara o molde",
            "right": "Limita el movimiento del cuerpo"
          },
          "pair:rtg-2026:s-rt:aula-04:i3:2": {
            "left": "Pequeño tatuaje",
            "right": "Marca permanente colocada en la piel"
          },
          "pair:rtg-2026:s-rt:aula-04:i3:3": {
            "left": "Marca de tinta en la piel",
            "right": "Se borra y debe conservarse hasta el fin del tratamiento"
          },
          "pair:rtg-2026:s-rt:aula-04:i3:4": {
            "left": "Fotografía de posicionamiento",
            "right": "Sirve como referencia de posición para el equipo"
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces ante la sugerencia de Duda?",
        "help": "Pregúntate quién puede verificar dónde corresponde la marca y con qué registro de referencia.",
        "feedback": {
          "correct": "Exacto. La marca queda sin tocar y el profesional de radioterapia lo sabe antes de avanzar. Solo el equipo decide si remarcar.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces ante la sugerencia de Duda?",
        "context": "En la mesa de tratamiento, la marca de tinta en el pecho de la Sra. Marta casi se ha borrado. Duda susurra: \"Recuerdo dónde estaba. Podemos repasarla con un bolígrafo antes de que vuelva el profesional\".",
        "options": {
          "option:rtg-2026:s-rt:aula-04:i4:a": {
            "label": "Repasas la marca con cuidado sobre la línea tenue",
            "explanation": "Redibujar una marca altera la referencia de posicionamiento sin que el equipo lo sepa. Repasa: nunca rehacer, informar al equipo."
          },
          "option:rtg-2026:s-rt:aula-04:i4:b": {
            "label": "Dejas que Duda la repase porque recuerda el sitio",
            "explanation": "Pasarle la tarea a otra estudiante crea exactamente el mismo problema. Revisa quién atiende marcas borradas."
          },
          "option:rtg-2026:s-rt:aula-04:i4:c": {
            "label": "La dejas sin tocar y avisas al profesional",
            "explanation": "Exacto. La marca queda sin tocar y el profesional de radioterapia lo sabe antes de avanzar. Solo el equipo decide si remarcar."
          },
          "option:rtg-2026:s-rt:aula-04:i4:d": {
            "label": "La dejas sin tocar y callas para evitar atrasos",
            "explanation": "Quedarte callado deja al equipo sin saber que cambió la marca de referencia. Repasa qué hacer con lo que detectaste."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cuál es tu acción ante el accesorio faltante?",
        "help": "Compara lo documentado con lo que hay en la sala y piensa en quién lo resuelve.",
        "feedback": {
          "correct": "Exacto. La ficha y la sala no coinciden, y el equipo lo resuelve. Describes la discrepancia y esperas.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cuál es tu acción ante el accesorio faltante?",
        "context": "La ficha de tratamiento del Sr. Jorge indica un soporte bajo las rodillas, y ese soporte no está en la sala. Ya acostado, él dice: \"No pasa nada, ayer tampoco lo usaron, creo\".",
        "options": {
          "option:rtg-2026:s-rt:aula-04:i5:a": {
            "label": "Traes un cojín parecido de otra sala cercana",
            "explanation": "Usar un sustituto parecido es hacer un ajuste propio al posicionamiento documentado. Repasa qué hacer cuando algo difiere."
          },
          "option:rtg-2026:s-rt:aula-04:i5:b": {
            "label": "Sigues lo que él recuerda de la sesión de ayer",
            "explanation": "El paciente no reemplaza el registro de posicionamiento, e incluso dice \"creo\". Revisa quién resuelve esto."
          },
          "option:rtg-2026:s-rt:aula-04:i5:c": {
            "label": "Tachas el soporte en la ficha para que coincida",
            "explanation": "Alterar la ficha borra la discrepancia, y el registro no te corresponde modificarlo. Repasa la acción correcta."
          },
          "option:rtg-2026:s-rt:aula-04:i5:d": {
            "label": "Avisas al profesional sobre el soporte faltante",
            "explanation": "Exacto. La ficha y la sala no coinciden, y el equipo lo resuelve. Describes la discrepancia y esperas."
          }
        }
      },
      "step:rtg-2026:s-rt:aula-04:fecho": {
        "kind": "presentation",
        "title": "Igual cada día",
        "body": "Ahora puedes explicar cómo cada recurso ayuda a reproducir la posición e informar al equipo cualquier discrepancia de marcas, accesorios o postura sin adaptar nada por tu cuenta.",
        "dialogue": {
          "lines": [
            {
              "text": "Estar atento en la sala significa notar lo que no es idéntico y avisar antes de activar el haz."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-rt:aula-05": {
      "step:rtg-2026:s-rt:aula-05:abertura": {
        "kind": "presentation",
        "title": "Simulación, localización y verificación",
        "body": "Hoy aprenderás a ordenar la verificación diaria e indicar quién compara las imágenes.",
        "dialogue": {
          "setting": "Sala de control del acelerador lineal",
          "lines": [
            {
              "text": "Mira: dos imágenes superpuestas en el monitor. Se ven casi idénticas. Ya se puede activar el haz, ¿verdad?"
            },
            {
              "text": "Espera. Mirar con atención está muy bien, pero quien responde por esa coincidencia no es el estudiante en práctica."
            },
            {
              "text": "Entonces dime: ¿de dónde viene cada imagen y quién las revisa?"
            }
          ]
        }
      },
      "step:rtg-2026:s-rt:aula-05:conceito": {
        "kind": "presentation",
        "title": "De la imagen de referencia a la imagen diaria",
        "body": "La simulación por TC se adquiere en posición de tratamiento y sirve de referencia para planificar. Los marcadores fiduciales (semillas marcadoras) ayudan a localizar el blanco. El día de la sesión: el profesional de radioterapia reposiciona con los mismos dispositivos; adquiere la imagen diaria de verificación; el equipo compara con la referencia (una guía cita al médico y a los profesionales de radioterapia; cada servicio define responsables); si hace falta, reposicionan y repiten; el profesional sale y activa el haz en consola. Tumores de pulmón, hígado, páncreas y próstata pueden moverse, y puede usarse contención de la respiración. Tú observas e informas: nunca apruebas imágenes ni mueves la mesa.",
        "keyPoints": [
          "La simulación por TC crea la referencia. La imagen diaria verifica la posición.",
          "El equipo compara las imágenes según el protocolo del servicio. El estudiante observa e informa.",
          "¿Notas una diferencia? Di lo que viste sin sacar conclusiones."
        ]
      },
      "interaction:rtg-2026:s-rt:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: De la lección anterior: ¿por qué se toman fotografías durante la simulación por TC?",
        "help": "Piensa qué necesita reproducir el equipo en cada sesión de tratamiento.",
        "feedback": {
          "correct": "Exacto. Hoy ves la otra referencia clave creada en la simulación: la TC de planificación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "De la lección anterior: ¿por qué se toman fotografías durante la simulación por TC?",
        "options": {
          "option:rtg-2026:s-rt:aula-05:i1:a": {
            "label": "Para vigilar cambios en el tamaño tumoral",
            "explanation": "Una fotografía externa no sigue el tamaño del tumor. Repasa qué registran las fotografías de posicionamiento."
          },
          "option:rtg-2026:s-rt:aula-05:i1:b": {
            "label": "Para identificar al paciente en el informe",
            "explanation": "Aquí no interviene un informe radiológico. Revisa la finalidad de las fotografías de posicionamiento."
          },
          "option:rtg-2026:s-rt:aula-05:i1:c": {
            "label": "Para servir de referencia de posicionamiento",
            "explanation": "Exacto. Hoy ves la otra referencia clave creada en la simulación: la TC de planificación."
          },
          "option:rtg-2026:s-rt:aula-05:i1:d": {
            "label": "Para darle una copia al paciente al salir",
            "explanation": "Las fotografías de posicionamiento no son recuerdos para el paciente. Repasa por qué las guarda el equipo."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los pasos de la verificación diaria del tratamiento en la secuencia enseñada en esta lección.",
        "help": "Encuentra el paso que depende de todos los demás y el que inicia el flujo.",
        "feedback": {
          "correct": "Esa es la secuencia de la lección. La activación del haz viene después de todas las verificaciones, con el profesional de radioterapia fuera de la sala.",
          "incorrect": "Repasa el concepto: comparar requiere primero la imagen diaria, y activar el haz siempre es el último paso."
        },
        "prompt": "Ordena los pasos de la verificación diaria del tratamiento en la secuencia enseñada en esta lección.",
        "items": {
          "item:rtg-2026:s-rt:aula-05:i2:5": "El profesional sale y activa el haz desde la consola",
          "item:rtg-2026:s-rt:aula-05:i2:2": "Adquirir la imagen diaria de verificación",
          "item:rtg-2026:s-rt:aula-05:i2:1": "Reposicionar con la misma inmovilización, marcas y láseres",
          "item:rtg-2026:s-rt:aula-05:i2:4": "Reposicionar y repetir la imagen, si hace falta",
          "item:rtg-2026:s-rt:aula-05:i2:3": "Comparar con la imagen de referencia de la simulación"
        }
      },
      "interaction:rtg-2026:s-rt:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada término con su función en esta etapa del tratamiento.",
        "help": "Empieza separando lo que ocurre antes de iniciar el tratamiento de lo que ocurre cada día.",
        "feedback": {
          "correct": "Referencia, verificación, localización e instrucciones de respiración durante la imagen: cada término tiene su función.",
          "incorrect": "Repasa el concepto. Dos entradas son imágenes tomadas en etapas distintas y las otras dos apoyan localización y adquisición."
        },
        "prompt": "Relaciona cada término con su función en esta etapa del tratamiento.",
        "pairs": {
          "pair:rtg-2026:s-rt:aula-05:i3:1": {
            "left": "Simulación por TC",
            "right": "Crea la referencia de planificación en posición de tratamiento"
          },
          "pair:rtg-2026:s-rt:aula-05:i3:2": {
            "left": "Imagen diaria de verificación",
            "right": "Permite verificar la posición justo antes de activar el haz"
          },
          "pair:rtg-2026:s-rt:aula-05:i3:3": {
            "left": "Marcador fiducial",
            "right": "Ayuda a localizar el blanco en las imágenes de verificación"
          },
          "pair:rtg-2026:s-rt:aula-05:i3:4": {
            "left": "Contención de la respiración",
            "right": "Puede solicitarse mientras se adquieren imágenes de verificación"
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces antes de que el profesional active el haz?",
        "help": "Separa dos acciones: comparar para aprobar frente a señalar lo que notaste.",
        "feedback": {
          "correct": "Exacto. No sacas conclusiones sobre la imagen: dices lo que notaste y la comparación queda con quien es responsable.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces antes de que el profesional active el haz?",
        "context": "En la sala de control, la imagen diaria de verificación de la Sra. Marta aparece sobre la referencia. A tu vista, un contorno parece desplazado. El profesional de radioterapia mira otra pantalla y dice: \"En un minuto activo el haz\".",
        "options": {
          "option:rtg-2026:s-rt:aula-05:i4:a": {
            "label": "Dices lo que viste ahora y pides que verifique",
            "explanation": "Exacto. No sacas conclusiones sobre la imagen: dices lo que notaste y la comparación queda con quien es responsable."
          },
          "option:rtg-2026:s-rt:aula-05:i4:b": {
            "label": "Mueves la mesa unos milímetros desde la consola",
            "explanation": "Mover la mesa altera la posición del paciente sin autorización. Repasa qué hace un estudiante al notar una diferencia."
          },
          "option:rtg-2026:s-rt:aula-05:i4:c": {
            "label": "Callas porque revisar imágenes no es tu función",
            "explanation": "No aprobar imágenes no significa guardar silencio. Revisa: informar lo que notaste sí es tu función."
          },
          "option:rtg-2026:s-rt:aula-05:i4:d": {
            "label": "Dices al profesional que la posición parece lista",
            "explanation": "Los estudiantes nunca aprueban imágenes de verificación, y aquí además notaste una duda. Repasa quién compara las imágenes."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Un compañero del área de TC pregunta si una simulación por TC es igual a una TC diagnóstica habitual. ¿Qué respondes?",
        "help": "Piensa qué ocurre con ese estudio justo después de adquirirlo.",
        "feedback": {
          "correct": "Exacto. La diferencia está en su finalidad y posición: se convierte en la imagen de referencia para planificar el tratamiento.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Un compañero del área de TC pregunta si una simulación por TC es igual a una TC diagnóstica habitual. ¿Qué respondes?",
        "options": {
          "option:rtg-2026:s-rt:aula-05:i5:a": {
            "label": "Es idéntica; solo cambia el nombre en la solicitud",
            "explanation": "Tanto la finalidad como la posición del paciente difieren. Repasa por qué se hace la simulación por TC."
          },
          "option:rtg-2026:s-rt:aula-05:i5:b": {
            "label": "Sirve para que el radiólogo mida el tumor",
            "explanation": "La TC de simulación no se adquiere para seguimiento diagnóstico. Revisa su finalidad."
          },
          "option:rtg-2026:s-rt:aula-05:i5:c": {
            "label": "Se hace sin paciente, usando solo un maniquí",
            "explanation": "El paciente está en la mesa durante la simulación en la posición de tratamiento. Repasa el concepto."
          },
          "option:rtg-2026:s-rt:aula-05:i5:d": {
            "label": "Se adquiere para planificar en posición de tratamiento",
            "explanation": "Exacto. La diferencia está en su finalidad y posición: se convierte en la imagen de referencia para planificar el tratamiento."
          }
        }
      },
      "step:rtg-2026:s-rt:aula-05:fecho": {
        "kind": "presentation",
        "title": "Observar es parte del trabajo",
        "body": "Ahora puedes situar la simulación por TC y la imagen diaria de verificación, ordenar el flujo de verificación e informar lo que notaste sin aprobar imágenes ni mover la mesa.",
        "dialogue": {
          "lines": [
            {
              "text": "Una buena observación puede ser tan sencilla como: \"Noté este contorno aquí, ¿podrías revisarlo?\"."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-rt:aula-06": {
      "step:rtg-2026:s-rt:aula-06:abertura": {
        "kind": "presentation",
        "title": "Introducción a la planificación y dosimetría",
        "body": "Hoy aprenderás el vocabulario de planificación del tratamiento y por qué existe cada paso, sin realizar cálculos.",
        "dialogue": {
          "setting": "Sala de física médica durante una visita guiada",
          "lines": [
            {
              "text": "GTV, CTV, PTV... parece una sopa de letras. ¿Tengo que saber armar estos planes?"
            },
            {
              "text": "Armarlos, no. Pero oirás esos términos todo el día, así que ayuda saber a qué se refiere la gente."
            },
            {
              "text": "Entonces la pregunta de hoy es otra: ¿para qué sirve cada nombre?"
            }
          ]
        }
      },
      "step:rtg-2026:s-rt:aula-06:conceito": {
        "kind": "presentation",
        "title": "Nombres y fines, sin cálculos",
        "body": "Sobre la TC de simulación se realiza el contorneo del tumor y las estructuras sanas. Física médica crea o supervisa el plan computarizado y una segunda persona realiza una doble verificación independiente. En muchos servicios, un dosimetrista colabora en el plan; en IMRT, física lo verifica en el equipo con un maniquí. Solo entonces empiezan las sesiones. El GTV es lo visible, palpable o mostrado en imagen. El CTV añade un margen para enfermedad microscópica. El PTV añade un margen para incertidumbres. Un órgano de riesgo es tejido sano cuya sensibilidad condiciona el plan. La dosis se expresa en gray (Gy), dividida en fracciones. Nunca calcules dosis para pacientes.",
        "keyPoints": [
          "Del GTV al PTV, cada volumen añade un margen por un motivo específico.",
          "Todo plan de tratamiento pasa una verificación antes de la primera fracción.",
          "Números discordantes entre registros: muéstralos al equipo sin elegir."
        ]
      },
      "interaction:rtg-2026:s-rt:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recordando la primera lección de esta unidad: ¿qué función define el tipo y la duración del tratamiento?",
        "help": "Vuelve al verbo definir de la primera lección.",
        "feedback": {
          "correct": "Exacto. Hoy ves cómo esa prescripción se convierte en un plan de tratamiento junto con física médica.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recordando la primera lección de esta unidad: ¿qué función define el tipo y la duración del tratamiento?",
        "options": {
          "option:rtg-2026:s-rt:aula-06:i1:a": {
            "label": "El profesional que opera el equipo",
            "explanation": "El profesional de radioterapia posiciona y opera según el plan. Repasa quién define el tratamiento."
          },
          "option:rtg-2026:s-rt:aula-06:i1:b": {
            "label": "El estudiante que trabaja supervisado",
            "explanation": "Esa decisión nunca corresponde a un estudiante. Revisa las funciones del equipo."
          },
          "option:rtg-2026:s-rt:aula-06:i1:c": {
            "label": "Enfermería tras la consulta inicial",
            "explanation": "Enfermería orienta los cuidados de apoyo. Repasa qué función consulta y prescribe."
          },
          "option:rtg-2026:s-rt:aula-06:i1:d": {
            "label": "El oncólogo radioterápico del servicio",
            "explanation": "Exacto. Hoy ves cómo esa prescripción se convierte en un plan de tratamiento junto con física médica."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada término con lo que nombra en la planificación del tratamiento.",
        "help": "Ordena los tres volúmenes blanco del menor al mayor antes de relacionarlos.",
        "feedback": {
          "correct": "Ese es el vocabulario: volúmenes concéntricos que se amplían por motivos distintos, más los tejidos sanos cercanos que condicionan el plan.",
          "incorrect": "Repasa el concepto: los volúmenes blanco crecen desde lo visible hasta lo que cubre incertidumbres, mientras que un órgano de riesgo no es un blanco."
        },
        "prompt": "Relaciona cada término con lo que nombra en la planificación del tratamiento.",
        "pairs": {
          "pair:rtg-2026:s-rt:aula-06:i2:1": {
            "left": "GTV",
            "right": "Lo que se puede ver, palpar o mostrar en imagen"
          },
          "pair:rtg-2026:s-rt:aula-06:i2:2": {
            "left": "CTV",
            "right": "Añade un margen para enfermedad microscópica"
          },
          "pair:rtg-2026:s-rt:aula-06:i2:3": {
            "left": "PTV",
            "right": "Añade un margen para incertidumbres de planificación y administración"
          },
          "pair:rtg-2026:s-rt:aula-06:i2:4": {
            "left": "Órgano de riesgo",
            "right": "Tejido sano cuya sensibilidad condiciona el plan"
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los pasos previos a la primera sesión de tratamiento en la secuencia enseñada en esta lección.",
        "help": "Pregúntate qué necesita tener listo cada paso antes de poder realizarse.",
        "feedback": {
          "correct": "Esa es la secuencia: simular, contornear, planificar, verificar de forma independiente y solo entonces iniciar sesiones.",
          "incorrect": "Repasa el concepto: no se puede contornear sin la simulación y ninguna sesión inicia antes de la doble verificación."
        },
        "prompt": "Ordena los pasos previos a la primera sesión de tratamiento en la secuencia enseñada en esta lección.",
        "items": {
          "item:rtg-2026:s-rt:aula-06:i3:2": "Contorneo del tumor y de las estructuras sanas",
          "item:rtg-2026:s-rt:aula-06:i3:1": "Simulación por TC en la posición de tratamiento",
          "item:rtg-2026:s-rt:aula-06:i3:3": "Elaboración del plan computarizado de tratamiento",
          "item:rtg-2026:s-rt:aula-06:i3:5": "Inicio de las sesiones de tratamiento",
          "item:rtg-2026:s-rt:aula-06:i3:4": "Doble verificación independiente del plan"
        }
      },
      "interaction:rtg-2026:s-rt:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces con los dos números discordantes que detectaste?",
        "help": "Pregúntate quién está autorizado para determinar qué registro es válido.",
        "feedback": {
          "correct": "Exacto. Toda discrepancia del plan va al equipo tal como se encontró. Profesional de radioterapia, física y oncólogo radioterápico la resuelven.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces con los dos números discordantes que detectaste?",
        "context": "Durante la práctica notas que la hoja impresa de la Sra. Marta indica un número de fracciones, mientras la pantalla de la consola muestra otro. El profesional de radioterapia está al teléfono y ella acaba de anunciarse en recepción.",
        "options": {
          "option:rtg-2026:s-rt:aula-06:i4:a": {
            "label": "Sigues el de la pantalla porque es más nuevo",
            "explanation": "No puedes saber cuál registro es correcto y elegir uno no es tu función. Repasa qué hacer ante números discordantes."
          },
          "option:rtg-2026:s-rt:aula-06:i4:b": {
            "label": "Muestras ambos al profesional sin elegir uno",
            "explanation": "Exacto. Toda discrepancia del plan va al equipo tal como se encontró. Profesional de radioterapia, física y oncólogo radioterápico la resuelven."
          },
          "option:rtg-2026:s-rt:aula-06:i4:c": {
            "label": "Corriges la hoja impresa a mano según pantalla",
            "explanation": "Alterar la hoja borra el rastro de la discrepancia. Revisa: el estudiante informa, nunca edita."
          },
          "option:rtg-2026:s-rt:aula-06:i4:d": {
            "label": "Calculas la dosis total para ver cuál cuadra",
            "explanation": "Calcular dosis para pacientes está fuera del papel del estudiante. Repasa la acción ante una discrepancia de plan."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la sala de espera, un paciente pregunta: \"¿Por qué mi vecino tiene más sesiones que yo? ¿Mi dosis está bien?\". ¿Qué haces?",
        "help": "Piensa quién prescribió su tratamiento y qué puedes decir sin comentar fichas ajenas.",
        "feedback": {
          "correct": "Exacto. Las preguntas sobre un tratamiento individual merecen respuesta de quien lo prescribió, y tú las transmites.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la sala de espera, un paciente pregunta: \"¿Por qué mi vecino tiene más sesiones que yo? ¿Mi dosis está bien?\". ¿Qué haces?",
        "options": {
          "option:rtg-2026:s-rt:aula-06:i5:a": {
            "label": "Explicas que la dosis depende de la edad",
            "explanation": "Esta lección no enseñó eso y explicar una dosis individual no es tu función. Repasa quién debe oír su pregunta."
          },
          "option:rtg-2026:s-rt:aula-06:i5:b": {
            "label": "Comparas su ficha con la ficha del vecino",
            "explanation": "Comparar fichas vulnera la privacidad de otro paciente y no resuelve su inquietud. Revisa qué hacer en su lugar."
          },
          "option:rtg-2026:s-rt:aula-06:i5:c": {
            "label": "Escuchas y llevas su pregunta al equipo",
            "explanation": "Exacto. Las preguntas sobre un tratamiento individual merecen respuesta de quien lo prescribió, y tú las transmites."
          },
          "option:rtg-2026:s-rt:aula-06:i5:d": {
            "label": "Calculas su dosis para probar que es exacta",
            "explanation": "Calcular la dosis de un paciente nunca es tu función bajo ninguna circunstancia. Repasa tus límites."
          }
        }
      },
      "step:rtg-2026:s-rt:aula-06:fecho": {
        "kind": "presentation",
        "title": "Ya puedes seguir la conversación",
        "body": "Ahora puedes reconocer los términos de planificación, explicar por qué existe cada paso y mostrar al equipo cualquier número discordante sin calcular ni elegir.",
        "dialogue": {
          "lines": [
            {
              "text": "Seguir la conversación ya ayuda mucho. Hacer los cálculos corresponde a quienes responden por ellos."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-rt:aula-07": {
      "step:rtg-2026:s-rt:aula-07:abertura": {
        "kind": "presentation",
        "title": "Técnicas, controles de calidad y desviaciones",
        "body": "Hoy aprenderás a reconocer técnicas y controles de calidad e indicar qué hacer cuando falla una prueba.",
        "dialogue": {
          "setting": "Sala del acelerador lineal, antes del primer paciente",
          "lines": [
            {
              "text": "Antes de que entre el primer paciente, el equipo pasa una prueba. Si no aprueba, la agenda espera."
            },
            {
              "text": "¿Aunque la sala de espera esté llena? ¿Nadie hace una excepción?"
            },
            {
              "text": "Gran pregunta para hoy. ¿Quién decide qué pasa cuando falla un control de calidad?"
            }
          ]
        }
      },
      "step:rtg-2026:s-rt:aula-07:conceito": {
        "kind": "presentation",
        "title": "Los controles tienen calendario, los fallos tienen ruta",
        "body": "Las técnicas incluyen radioterapia conformada tridimensional, IMRT y VMAT. En IMRT se modula la intensidad del haz; en VMAT las láminas se mueven mientras gira el gantry. Elegir la técnica corresponde al oncólogo radioterápico. El programa de calidad fija los controles: pruebas de seguridad de la fuente, dosis absorbida en agua en teleterapia, integridad del cabezal de fuente sellada y auditorías externas independientes. Prueba fuera de tolerancia: detente e informa. Un defecto de seguridad o desviación mayor retira el equipo hasta su reparación y liberación por física. Todo desvío del plan se registra, investiga y notifica; los eventos significativos van a la autoridad reguladora y se informa al paciente.",
        "keyPoints": [
          "Los nombres de técnicas son vocabulario: elegir una nunca es función del estudiante.",
          "Seguridad de la fuente, dosis, integridad del cabezal y auditorías forman controles por capas.",
          "Prueba fuera de tolerancia: detenerte y avisar al profesional de radioterapia y a física médica."
        ]
      },
      "interaction:rtg-2026:s-rt:aula-07:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: De la lección anterior: ¿qué ocurre con un plan de tratamiento antes de iniciar las sesiones?",
        "help": "Vuelve al penúltimo paso antes de la primera sesión de tratamiento.",
        "feedback": {
          "correct": "Exacto. Hoy ves que los equipos, igual que los planes, también pasan por controles periódicos de calidad.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "De la lección anterior: ¿qué ocurre con un plan de tratamiento antes de iniciar las sesiones?",
        "options": {
          "option:rtg-2026:s-rt:aula-07:i1:a": {
            "label": "Pasa por una doble verificación independiente",
            "explanation": "Exacto. Hoy ves que los equipos, igual que los planes, también pasan por controles periódicos de calidad."
          },
          "option:rtg-2026:s-rt:aula-07:i1:b": {
            "label": "El profesional de radioterapia lo rehace a diario",
            "explanation": "El profesional de radioterapia sigue el plan aprobado sin reescribirlo. Repasa el paso previo a la primera sesión."
          },
          "option:rtg-2026:s-rt:aula-07:i1:c": {
            "label": "Se envía a casa para que el paciente lo apruebe",
            "explanation": "La lección no dice eso; verificar el plan corresponde al equipo. Revisa el paso de verificación."
          },
          "option:rtg-2026:s-rt:aula-07:i1:d": {
            "label": "Se sustituye por la imagen de referencia",
            "explanation": "Las imágenes y los planes son distintos y no se sustituyen entre sí. Repasa la secuencia de planificación."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-07:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada control de calidad con lo que verifica.",
        "help": "Empieza por el control que protege cada sesión y por el que viene de fuera.",
        "feedback": {
          "correct": "Esas son las capas: controles de seguridad de la sesión, verificación de dosis, contención de la fuente y una revisión externa independiente.",
          "incorrect": "Repasa el concepto: cada control verifica un aspecto distinto, según el calendario del programa de calidad del servicio."
        },
        "prompt": "Relaciona cada control de calidad con lo que verifica.",
        "pairs": {
          "pair:rtg-2026:s-rt:aula-07:i2:1": {
            "left": "Prueba de seguridad de la fuente",
            "right": "Confirma antes de tratar que los dispositivos de seguridad responden"
          },
          "pair:rtg-2026:s-rt:aula-07:i2:2": {
            "left": "Dosis absorbida en agua en teleterapia",
            "right": "Mide la salida que el haz entrega a los pacientes"
          },
          "pair:rtg-2026:s-rt:aula-07:i2:3": {
            "left": "Vigilancia del cabezal de fuente sellada",
            "right": "Comprueba que la carcasa permanezca intacta y blindada"
          },
          "pair:rtg-2026:s-rt:aula-07:i2:4": {
            "left": "Auditoría externa independiente",
            "right": "Revisión realizada por especialistas externos al servicio"
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-07:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Observas un tratamiento cuya ficha indica VMAT. ¿Qué coincide con lo enseñado en esta lección?",
        "help": "Repasa en el concepto qué cambia entre IMRT y VMAT.",
        "feedback": {
          "correct": "Exacto. En VMAT la modulación ocurre de forma continua mientras el gantry gira. La reconoces sin recomendar ni cambiar nada.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Observas un tratamiento cuya ficha indica VMAT. ¿Qué coincide con lo enseñado en esta lección?",
        "options": {
          "option:rtg-2026:s-rt:aula-07:i3:a": {
            "label": "La mesa gira alrededor de un equipo fijo",
            "explanation": "El gantry gira alrededor del paciente, no la mesa alrededor del equipo. Repasa el concepto."
          },
          "option:rtg-2026:s-rt:aula-07:i3:b": {
            "label": "Las láminas del colimador se retiran",
            "explanation": "Las láminas del colimador siguen siendo centrales en esta técnica. Revisa cómo funciona VMAT."
          },
          "option:rtg-2026:s-rt:aula-07:i3:c": {
            "label": "El gantry gira mientras las láminas se mueven",
            "explanation": "Exacto. En VMAT la modulación ocurre de forma continua mientras el gantry gira. La reconoces sin recomendar ni cambiar nada."
          },
          "option:rtg-2026:s-rt:aula-07:i3:d": {
            "label": "Las láminas quedan fijas durante el giro",
            "explanation": "En VMAT las láminas del colimador cambian de posición durante el giro. Repasa lo que dice la lección."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-07:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces con este resultado fuera de tolerancia?",
        "help": "Piensa qué significa la lectura de hoy y quién responde por el equipo.",
        "feedback": {
          "correct": "Exacto. Una prueba fallida significa detenerte e informar. Decidir qué hacer con el equipo corresponde a sus responsables.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces con este resultado fuera de tolerancia?",
        "context": "Antes del primer paciente ayudas a leer el valor del control de calidad diario. La lectura queda fuera de la tolerancia del formulario del servicio. Alguien comenta: \"Ayer estaba bien, empecemos antes de atrasarnos\".",
        "options": {
          "option:rtg-2026:s-rt:aula-07:i4:a": {
            "label": "Repites la prueba hasta lograr un valor válido",
            "explanation": "Repetir pruebas buscando un valor aceptable oculta lo ocurrido. Repasa la ruta ante una prueba fallida."
          },
          "option:rtg-2026:s-rt:aula-07:i4:b": {
            "label": "Anotas el valor válido de ayer para no atrasar",
            "explanation": "Registrar un valor distinto falsifica el registro. Revisa: los resultados se informan tal como se midieron."
          },
          "option:rtg-2026:s-rt:aula-07:i4:c": {
            "label": "Llamas al primer paciente pues ayer aprobó",
            "explanation": "La lectura de ayer no garantiza el equipo hoy. Repasa qué exige una prueba fallida."
          },
          "option:rtg-2026:s-rt:aula-07:i4:d": {
            "label": "Avisas al profesional y a física, y esperas",
            "explanation": "Exacto. Una prueba fallida significa detenerte e informar. Decidir qué hacer con el equipo corresponde a sus responsables."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-07:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces con lo que notaste en la ficha?",
        "help": "Separa lo que sabes con certeza de lo que simplemente no recuerdas haber visto.",
        "feedback": {
          "correct": "Exacto. Sin juzgar si hubo desviación, informas lo que notaste. Cualquier investigación corresponde al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces con lo que notaste en la ficha?",
        "context": "Al final del turno, mientras archivas fichas, notas que la ficha del Sr. Jorge incluye un accesorio que no recuerdas haber visto hoy en la mesa. Él ya se fue y su próxima sesión es mañana.",
        "options": {
          "option:rtg-2026:s-rt:aula-07:i5:a": {
            "label": "Anotas en la ficha que sí se usó el accesorio",
            "explanation": "Documentar algo que no presenciaste crea un registro falso. Repasa qué hacer cuando surge una duda después."
          },
          "option:rtg-2026:s-rt:aula-07:i5:b": {
            "label": "Avisas hoy al profesional sin editar la ficha",
            "explanation": "Exacto. Sin juzgar si hubo desviación, informas lo que notaste. Cualquier investigación corresponde al equipo."
          },
          "option:rtg-2026:s-rt:aula-07:i5:c": {
            "label": "Tachas el accesorio de la ficha para cuadrarla",
            "explanation": "Tacharlo borra el rastro, y la ficha no te corresponde editarla. Revisa la acción correcta."
          },
          "option:rtg-2026:s-rt:aula-07:i5:d": {
            "label": "Esperas hasta mañana para ver si aparece",
            "explanation": "Esperar retrasa información que el equipo puede necesitar hoy. Repasa cuándo informar lo que notaste."
          }
        }
      },
      "step:rtg-2026:s-rt:aula-07:fecho": {
        "kind": "presentation",
        "title": "La agenda espera",
        "body": "Ahora puedes reconocer nombres de técnicas, situar los controles de calidad e informar al equipo una prueba fallida o posible desviación sin repetir ni reescribir nada.",
        "dialogue": {
          "lines": [
            {
              "text": "Avisar de un fallo al instante es como funciona un servicio seguro. Nadie pierde puntos por hablar."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-rt:aula-08": {
      "step:rtg-2026:s-rt:aula-08:abertura": {
        "kind": "presentation",
        "title": "Verificación y comunicación",
        "body": "Hoy aprenderás a detectar una discrepancia entre registros y a informarla al equipo en el orden enseñado.",
        "dialogue": {
          "setting": "Sala de control, último día del módulo",
          "lines": [
            {
              "text": "Hoy juntamos todo. Verás casos donde algo no coincide y tu parte sigue siendo la misma cada vez."
            },
            {
              "text": "Detenerme y avisar ya lo tengo claro. ¿Pero qué digo exactamente? A veces me bloqueo al hablar con el profesional de radioterapia."
            },
            {
              "text": "Entonces practiquemos la frase junto con la decisión: qué viste, dónde apareció y qué necesitas del equipo."
            }
          ]
        }
      },
      "step:rtg-2026:s-rt:aula-08:conceito": {
        "kind": "presentation",
        "title": "Cinco verificaciones y una secuencia clara",
        "body": "En esta lección se verifican cinco aspectos antes de cada sesión: identidad, plan, posicionamiento, accesorios y relato del paciente. El servicio identifica a los pacientes con más de un método independiente, como nombre, fecha de nacimiento y fotografía en la ficha cuando está disponible. Si algo difiere, comunica en el orden de esta lección: detente; llama a quien conduce la sesión; indica el hecho que viste sin interpretar; indica dónde apareció; espera la respuesta del equipo. El equipo lo resuelve. Nunca editas registros ni eliges entre datos discordantes. El personal de sala notifica al responsable de protección radiológica cualquier evento que pueda afectar la exposición o el riesgo.",
        "keyPoints": [
          "Identidad, plan, posicionamiento, accesorios y relato: las cinco verificaciones.",
          "Indica el hecho y dónde apareció, sin sacar conclusiones.",
          "El equipo lo resuelve. Muestras la discrepancia sin editar."
        ]
      },
      "interaction:rtg-2026:s-rt:aula-08:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: De la lección anterior: ¿qué exige de ti un control de calidad fallido?",
        "help": "Vuelve a la ruta de respuesta ante una prueba fallida de la lección anterior.",
        "feedback": {
          "correct": "Exacto. Hoy llevas ese mismo hábito a los registros y relatos, y practicas cómo expresarlo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "De la lección anterior: ¿qué exige de ti un control de calidad fallido?",
        "options": {
          "option:rtg-2026:s-rt:aula-08:i1:a": {
            "label": "Repetirlo hasta que la lectura mejore",
            "explanation": "Repetir pruebas buscando un mejor valor oculta lo ocurrido. Repasa la norma de la lección anterior."
          },
          "option:rtg-2026:s-rt:aula-08:i1:b": {
            "label": "Copiar el valor obtenido el día anterior",
            "explanation": "Copiar un número anterior falsifica el registro. Revisa qué debes hacer."
          },
          "option:rtg-2026:s-rt:aula-08:i1:c": {
            "label": "Detenerte y avisar a quien sea responsable",
            "explanation": "Exacto. Hoy llevas ese mismo hábito a los registros y relatos, y practicas cómo expresarlo."
          },
          "option:rtg-2026:s-rt:aula-08:i1:d": {
            "label": "Esperar hasta la próxima auditoría externa",
            "explanation": "Las auditorías son periódicas y nunca sustituyen informar un fallo al instante. Repasa la norma."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-08:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada situación con el punto de verificación al que afecta.",
        "help": "En cada situación, pregúntate qué no coincide: ¿la persona, el número, la alineación o el elemento?",
        "feedback": {
          "correct": "Nombrar el punto ayuda a exponer el hecho con claridad, y en los cuatro casos la acción es igual: llevarlo al equipo.",
          "incorrect": "Repasa los cinco puntos de verificación en el concepto: en cada situación, pregúntate qué es lo que difiere."
        },
        "prompt": "Relaciona cada situación con el punto de verificación al que afecta.",
        "pairs": {
          "pair:rtg-2026:s-rt:aula-08:i2:1": {
            "left": "La fotografía de consola no coincide con el paciente",
            "right": "Identidad"
          },
          "pair:rtg-2026:s-rt:aula-08:i2:2": {
            "left": "Ficha y pantalla muestran distinto número de fracciones",
            "right": "Plan"
          },
          "pair:rtg-2026:s-rt:aula-08:i2:3": {
            "left": "Las marcas de la piel no coinciden con los láseres",
            "right": "Posicionamiento"
          },
          "pair:rtg-2026:s-rt:aula-08:i2:4": {
            "left": "Un soporte listado en la ficha no está en la mesa",
            "right": "Accesorios"
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-08:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena cómo informar una discrepancia en la secuencia enseñada en esta lección.",
        "help": "Empieza y termina con los dos pasos en los que no estás hablando.",
        "feedback": {
          "correct": "Esa es la secuencia practicada en esta lección: detenerte, llamar, hecho, lugar y esperar.",
          "incorrect": "Repasa el concepto: primero te detienes y llamas, la respuesta del equipo va al final y el hecho va antes de dónde apareció."
        },
        "prompt": "Ordena cómo informar una discrepancia en la secuencia enseñada en esta lección.",
        "items": {
          "item:rtg-2026:s-rt:aula-08:i3:4": "Indicar dónde apareció el dato",
          "item:rtg-2026:s-rt:aula-08:i3:1": "Detener lo que estás haciendo",
          "item:rtg-2026:s-rt:aula-08:i3:5": "Esperar la respuesta del equipo",
          "item:rtg-2026:s-rt:aula-08:i3:3": "Indicar el hecho que viste, sin interpretar",
          "item:rtg-2026:s-rt:aula-08:i3:2": "Llamar a quien conduce la sesión"
        }
      },
      "interaction:rtg-2026:s-rt:aula-08:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces antes de que se active el haz?",
        "help": "Piensa qué punto de verificación está afectado y cuándo debe saberlo el profesional de radioterapia.",
        "feedback": {
          "correct": "Exacto. Antes de activar el haz, una discrepancia de identidad se informa con claridad y la sesión no avanza hasta resolverla.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces antes de que se active el haz?",
        "context": "La agenda de hoy incluye dos pacientes con nombres parecidos. El Sr. Jorge ya está en la mesa de tratamiento. La fotografía en consola muestra otro rostro y el nombre en pantalla es casi igual al suyo. El profesional de radioterapia se dispone a activar el haz.",
        "options": {
          "option:rtg-2026:s-rt:aula-08:i4:a": {
            "label": "Preguntas su nombre y sigues si lo confirma",
            "explanation": "Los nombres parecidos son justo la trampa aquí, y continuar no te corresponde. Repasa qué hacer con la fotografía."
          },
          "option:rtg-2026:s-rt:aula-08:i4:b": {
            "label": "Asumes que está bien pues la foto será vieja",
            "explanation": "Justificar la diferencia supone juzgar algo que no puedes verificar. Revisa la acción correcta."
          },
          "option:rtg-2026:s-rt:aula-08:i4:c": {
            "label": "Cambias en pantalla a la ficha del otro paciente",
            "explanation": "Cambiar registros por tu cuenta decide solo sin saber cuál es correcto. Repasa: informas, el equipo resuelve."
          },
          "option:rtg-2026:s-rt:aula-08:i4:d": {
            "label": "Avisas ya al profesional por la foto distinta",
            "explanation": "Exacto. Antes de activar el haz, una discrepancia de identidad se informa con claridad y la sesión no avanza hasta resolverla."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-08:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces en cuanto oyes a la Sra. Marta?",
        "help": "Pregúntate quién puede actuar ahora mismo y qué le falta saber.",
        "feedback": {
          "correct": "Exacto. No evalúas cómo se siente: informas al instante lo que oíste y el profesional de radioterapia decide qué sigue.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces en cuanto oyes a la Sra. Marta?",
        "context": "La administración del tratamiento está en curso. Por el intercomunicador, la Sra. Marta dice: \"No me siento bien\". El profesional de radioterapia mira otro monitor y parece no haberla oído.",
        "options": {
          "option:rtg-2026:s-rt:aula-08:i5:a": {
            "label": "Respondes que ya falta poco y que se relaje",
            "explanation": "Pedirle calma sin avisar a nadie oculta un síntoma al equipo. Repasa quién debe oír sus palabras."
          },
          "option:rtg-2026:s-rt:aula-08:i5:b": {
            "label": "Avisas ya al profesional con sus palabras",
            "explanation": "Exacto. No evalúas cómo se siente: informas al instante lo que oíste y el profesional de radioterapia decide qué sigue."
          },
          "option:rtg-2026:s-rt:aula-08:i5:c": {
            "label": "Esperas a que termine el haz para avisar",
            "explanation": "Esperar retrasa información que el equipo necesita ahora mismo. Revisa cuándo hablar."
          },
          "option:rtg-2026:s-rt:aula-08:i5:d": {
            "label": "Le dices que esa sensación es común y pasa",
            "explanation": "Decir que es común evalúa un síntoma, y esta lección no respalda esa respuesta. Repasa tu papel."
          }
        }
      },
      "step:rtg-2026:s-rt:aula-08:fecho": {
        "kind": "presentation",
        "title": "Ya sabes qué decir",
        "body": "Ahora puedes detectar una discrepancia en los cinco puntos de verificación e informarla al equipo en la secuencia entrenada. Esta unidad no te habilita para planificar, aplicar tratamientos ni actuar como dosimetrista: te entrena para notar y avisar.",
        "dialogue": {
          "lines": [
            {
              "text": "Quien se detiene y habla protege al paciente. Esa es tu parte para mantener segura esta sala."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:s-rt:aula-01:c1": {
      "prompt": "Una compañera pregunta quién responde por el control de calidad de los equipos en el servicio. ¿Qué respondes?",
      "options": {
        "option:rtg-2026:s-rt:aula-01:c1:a": "Enfermería, que orienta los cuidados de apoyo",
        "option:rtg-2026:s-rt:aula-01:c1:b": "Física médica, que también calcula la dosis",
        "option:rtg-2026:s-rt:aula-01:c1:c": "El oncólogo radioterápico, que define el plan",
        "option:rtg-2026:s-rt:aula-01:c1:d": "El profesional de radioterapia, que posiciona"
      },
      "feedback": {
        "correct": "Exacto. Calcular la dosis y controlar la calidad de los equipos son responsabilidades de física médica.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-rt:aula-01:c2": {
      "prompt": "Durante la aplicación del tratamiento, la paciente queda sola en la sala. ¿Con qué debe contar el equipo para vigilarla?",
      "options": {
        "option:rtg-2026:s-rt:aula-01:c2:a": "Un acompañante capacitado dentro de la sala",
        "option:rtg-2026:s-rt:aula-01:c2:b": "Un profesional de radioterapia junto a la mesa",
        "option:rtg-2026:s-rt:aula-01:c2:c": "Medios para verla y hablarle desde el control",
        "option:rtg-2026:s-rt:aula-01:c2:d": "Una visita de enfermería en cada fracción"
      },
      "feedback": {
        "correct": "Exacto. El equipo necesita cámara e intercomunicador para observar y hablar con la paciente desde la sala de control.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-rt:aula-02:c1": {
      "prompt": "Un compañero pregunta para qué sirven las cinco R en esta lección. ¿Qué respondes?",
      "options": {
        "option:rtg-2026:s-rt:aula-02:c1:a": "Nombran factores biológicos en la respuesta",
        "option:rtg-2026:s-rt:aula-02:c1:b": "Indican qué dosis prescribir a cada paciente",
        "option:rtg-2026:s-rt:aula-02:c1:c": "Listan pasos de consola para operar un LINAC",
        "option:rtg-2026:s-rt:aula-02:c1:d": "Clasifican las barreras de blindaje de la sala"
      },
      "feedback": {
        "correct": "Exacto. Son vocabulario para la respuesta biológica al tratamiento fraccionado, sin definir ninguna dosis.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-rt:aula-02:c2": {
      "prompt": "Se presiona un botón de parada de emergencia dentro de la sala de tratamiento. ¿Qué debe ocurrir con la irradiación?",
      "options": {
        "option:rtg-2026:s-rt:aula-02:c2:a": "Continúa hasta finalizar la fracción programada",
        "option:rtg-2026:s-rt:aula-02:c2:b": "Reduce la tasa de dosis y suena una alarma",
        "option:rtg-2026:s-rt:aula-02:c2:c": "Se detiene y reinicia sola tras un minuto",
        "option:rtg-2026:s-rt:aula-02:c2:d": "Se detiene al instante y solo reinicia en consola"
      },
      "feedback": {
        "correct": "Exacto. La irradiación se detiene de inmediato y solo puede reiniciarse desde la consola de control.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-rt:aula-03:c1": {
      "prompt": "Le explicas la sala a un compañero. ¿Qué componente en el cabezal de tratamiento da forma al haz según el campo planificado?",
      "options": {
        "option:rtg-2026:s-rt:aula-03:c1:a": "El gantry giratorio",
        "option:rtg-2026:s-rt:aula-03:c1:b": "La mesa de tratamiento de la sala",
        "option:rtg-2026:s-rt:aula-03:c1:c": "El colimador multiláminas",
        "option:rtg-2026:s-rt:aula-03:c1:d": "El láser de alineación"
      },
      "feedback": {
        "correct": "Exacto. Las láminas del colimador dentro del cabezal de tratamiento dan forma al haz.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-rt:aula-03:c2": {
      "prompt": "¿Qué afirmación separa correctamente la teleterapia de la braquiterapia?",
      "options": {
        "option:rtg-2026:s-rt:aula-03:c2:a": "Una trata a distancia; la otra, junto al tumor",
        "option:rtg-2026:s-rt:aula-03:c2:b": "Una usa rayos X; la otra usa solo electrones",
        "option:rtg-2026:s-rt:aula-03:c2:c": "Una usa equipo; la otra, solo al oncólogo",
        "option:rtg-2026:s-rt:aula-03:c2:d": "Una tiene sala de control; la otra no tiene"
      },
      "feedback": {
        "correct": "Exacto. En teleterapia el equipo queda alejado del paciente; en braquiterapia la fuente queda dentro o junto al tumor.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-rt:aula-04:c1": {
      "prompt": "Un paciente pregunta si puede lavarse la tinta de la piel porque mancha su camisa. ¿Qué coincide con la orientación correcta?",
      "options": {
        "option:rtg-2026:s-rt:aula-04:c1:a": "Lavarla, pues las marcas se redibujan cada día",
        "option:rtg-2026:s-rt:aula-04:c1:b": "Cambiar la tinta por tatuaje esta misma semana",
        "option:rtg-2026:s-rt:aula-04:c1:c": "Aplicar crema sobre la tinta hasta el control",
        "option:rtg-2026:s-rt:aula-04:c1:d": "Conservar las marcas y llevar su duda al equipo"
      },
      "feedback": {
        "correct": "Exacto. Las marcas permanecen hasta terminar el tratamiento, y la orientación sobre piel y ropa corresponde al equipo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-rt:aula-04:c2": {
      "prompt": "Con el brazo en la posición documentada, el Sr. Jorge dice que le duele el hombro izquierdo y no puede quedarse quieto. ¿Qué haces?",
      "options": {
        "option:rtg-2026:s-rt:aula-04:c2:a": "Bajas su brazo hasta que calme el dolor de hombro",
        "option:rtg-2026:s-rt:aula-04:c2:b": "Avisas al profesional sin cambiar su posición",
        "option:rtg-2026:s-rt:aula-04:c2:c": "Le pides que aguante porque la sesión es breve",
        "option:rtg-2026:s-rt:aula-04:c2:d": "Colocas un cojín extra bajo su hombro izquierdo"
      },
      "feedback": {
        "correct": "Exacto. Tanto el dolor como una postura insostenible corresponden al equipo, y tú informas ambos de inmediato.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-rt:aula-05:c1": {
      "prompt": "Según la guía citada en esta lección, ¿quién compara la imagen diaria de verificación con la referencia de la simulación?",
      "options": {
        "option:rtg-2026:s-rt:aula-05:c1:a": "El médico y los profesionales de radioterapia",
        "option:rtg-2026:s-rt:aula-05:c1:b": "Enfermería, justo antes de iniciar la sesión",
        "option:rtg-2026:s-rt:aula-05:c1:c": "El estudiante, para practicar lectura de imagen",
        "option:rtg-2026:s-rt:aula-05:c1:d": "Física médica, durante una auditoría externa"
      },
      "feedback": {
        "correct": "Exacto. La guía cita al médico y a los profesionales de radioterapia, y el protocolo del servicio define quién tiene la responsabilidad final.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-rt:aula-05:c2": {
      "prompt": "¿Por qué importa tanto la verificación por imagen en tumores de pulmón, hígado, páncreas y próstata?",
      "options": {
        "option:rtg-2026:s-rt:aula-05:c2:a": "Porque esos sitios siempre reciben dosis máxima",
        "option:rtg-2026:s-rt:aula-05:c2:b": "Porque las máscaras se usan solo en esos sitios",
        "option:rtg-2026:s-rt:aula-05:c2:c": "Porque esos tumores pueden cambiar de posición",
        "option:rtg-2026:s-rt:aula-05:c2:d": "Porque en ellos no se hace simulación por TC"
      },
      "feedback": {
        "correct": "Exacto. Esos blancos pueden moverse, y la imagen diaria ayuda a ubicarlos antes de la administración.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-rt:aula-06:c1": {
      "prompt": "Al repasar, una compañera confunde los márgenes. ¿Qué volumen incluye el margen para incertidumbres de planificación y administración?",
      "options": {
        "option:rtg-2026:s-rt:aula-06:c1:a": "El volumen GTV",
        "option:rtg-2026:s-rt:aula-06:c1:b": "El volumen PTV",
        "option:rtg-2026:s-rt:aula-06:c1:c": "El volumen CTV",
        "option:rtg-2026:s-rt:aula-06:c1:d": "El órgano de riesgo"
      },
      "feedback": {
        "correct": "Exacto. El PTV añade un margen geométrico alrededor del CTV para cubrir incertidumbres de planificación y administración.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-rt:aula-06:c2": {
      "prompt": "En un caso de IMRT, ves a física médica aplicar el haz sobre un maniquí en la mesa sin ningún paciente presente. ¿Cuál es la finalidad?",
      "options": {
        "option:rtg-2026:s-rt:aula-06:c2:a": "Entrenar al equipo en el movimiento de mesa",
        "option:rtg-2026:s-rt:aula-06:c2:b": "Probar la máscara antes de la simulación por TC",
        "option:rtg-2026:s-rt:aula-06:c2:c": "Capturar la imagen diaria de verificación",
        "option:rtg-2026:s-rt:aula-06:c2:d": "Verificar la dosis planificada en el equipo"
      },
      "feedback": {
        "correct": "Exacto. El maniquí simula el cuerpo y mide la entrega real, verificando el plan antes de tratar al paciente.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-rt:aula-07:c1": {
      "prompt": "Una compañera pregunta si ustedes, como estudiantes, pueden recomendar VMAT para un paciente atendido hoy. ¿Qué respondes?",
      "options": {
        "option:rtg-2026:s-rt:aula-07:c1:a": "Pueden recomendarla si física lo aprueba",
        "option:rtg-2026:s-rt:aula-07:c1:b": "Eso corresponde al profesional del equipo",
        "option:rtg-2026:s-rt:aula-07:c1:c": "Eso corresponde a quien posiciona al paciente",
        "option:rtg-2026:s-rt:aula-07:c1:d": "Eso corresponde al oncólogo radioterápico"
      },
      "feedback": {
        "correct": "Exacto. Elegir la técnica corresponde al oncólogo radioterápico, mientras los estudiantes usan los nombres como vocabulario.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-rt:aula-07:c2": {
      "prompt": "Un incidente provocó que un tratamiento difiriera del plan. ¿Qué se espera del servicio después?",
      "options": {
        "option:rtg-2026:s-rt:aula-07:c2:a": "Investigar y notificar la desviación",
        "option:rtg-2026:s-rt:aula-07:c2:b": "Borrar el registro y repetir la fracción",
        "option:rtg-2026:s-rt:aula-07:c2:c": "Informarlo solo en la próxima auditoría",
        "option:rtg-2026:s-rt:aula-07:c2:d": "No decir nada al paciente para no alarmarlo"
      },
      "feedback": {
        "correct": "Exacto. Se registra, investiga y notifica por los canales del servicio; los eventos significativos van a la autoridad reguladora según las normas locales y se informa al paciente.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-rt:aula-08:c1": {
      "prompt": "Antes de activar el haz notas que la fecha de nacimiento en la ficha difiere de la del documento del paciente. ¿Qué haces?",
      "options": {
        "option:rtg-2026:s-rt:aula-08:c1:a": "Actualizas la ficha con la fecha del documento",
        "option:rtg-2026:s-rt:aula-08:c1:b": "Preguntas al paciente cuál es y la anotas",
        "option:rtg-2026:s-rt:aula-08:c1:c": "Te detienes y muestras ambos al profesional",
        "option:rtg-2026:s-rt:aula-08:c1:d": "Sigues pues nombre y fotografía coinciden"
      },
      "feedback": {
        "correct": "Exacto. Toda discrepancia de identidad va al equipo mostrando ambos registros tal como están.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-rt:aula-08:c2": {
      "prompt": "Al informar una discrepancia al profesional de radioterapia, ¿qué frase describe el hecho sin interpretar?",
      "options": {
        "option:rtg-2026:s-rt:aula-08:c2:a": "Creo que el sistema mezcló a los pacientes",
        "option:rtg-2026:s-rt:aula-08:c2:b": "La foto de consola no coincide con el paciente",
        "option:rtg-2026:s-rt:aula-08:c2:c": "Su posición está mal y hay que moverlo",
        "option:rtg-2026:s-rt:aula-08:c2:d": "Seguro es un error sin importancia en la ficha"
      },
      "feedback": {
        "correct": "Exacto. Esa frase expone lo observado y dónde apareció, dejando la conclusión al equipo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:s-rt:aula-01": {
      "hook": "Completa la frase: cuando un paciente me cuenta un síntoma, no lo evalúo, lo informo a...",
      "guided": {
        "prompt": "En la mesa de tratamiento, la Sra. Marta menciona un dolor nuevo. ¿Qué haces con esa información?",
        "options": {
          "option:rtg-2026:s-rt:aula-01:rg:a": "La informas al equipo ahora, con sus palabras",
          "option:rtg-2026:s-rt:aula-01:rg:b": "Decides si el dolor es grave antes de avisar",
          "option:rtg-2026:s-rt:aula-01:rg:c": "Sugieres que lo comente la semana próxima",
          "option:rtg-2026:s-rt:aula-01:rg:d": "Le dices que el dolor no se debe al haz"
        },
        "feedback": {
          "correct": "Exacto. Todo síntoma relatado llega al equipo de inmediato y con las propias palabras del paciente.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un paciente dice que piensa faltar a las sesiones de la próxima semana por trabajo. ¿Qué haces?",
        "options": {
          "option:rtg-2026:s-rt:aula-01:rt:a": "Dices que no pasa nada porque se reprograman",
          "option:rtg-2026:s-rt:aula-01:rt:b": "Anotas la falta en su ficha para ahorrar tiempo",
          "option:rtg-2026:s-rt:aula-01:rt:c": "Escuchas y transmites al equipo lo que dijo",
          "option:rtg-2026:s-rt:aula-01:rt:d": "Le adviertes que le darán de baja si falta"
        },
        "feedback": {
          "correct": "Exacto. Faltar a sesiones puede afectar el tratamiento, y es el equipo quien conversa con él sobre ello.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-rt:aula-02": {
      "hook": "Completa la frase: cuando la puerta de la sala se abre durante la irradiación, el enclavamiento hace que la irradiación...",
      "guided": {
        "prompt": "¿Qué hace el enclavamiento de la puerta con la irradiación cuando la puerta se abre?",
        "options": {
          "option:rtg-2026:s-rt:aula-02:rg:a": "Mantiene el haz activo y enciende un aviso",
          "option:rtg-2026:s-rt:aula-02:rg:b": "Detiene la irradiación en ese mismo instante",
          "option:rtg-2026:s-rt:aula-02:rg:c": "Reduce la dosis prevista para otra fracción",
          "option:rtg-2026:s-rt:aula-02:rg:d": "Cierra la puerta de nuevo tras unos segundos"
        },
        "feedback": {
          "correct": "Exacto. Abrir la puerta detiene la irradiación de inmediato y el reinicio depende de la consola de control.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un estudiante de otra carrera pregunta si la radiación daña el ADN de una sola manera. ¿Qué respalda esta lección?",
        "options": {
          "option:rtg-2026:s-rt:aula-02:rt:a": "También por radicales reactivos del agua",
          "option:rtg-2026:s-rt:aula-02:rt:b": "La radiación no llega al ADN, solo a la membrana",
          "option:rtg-2026:s-rt:aula-02:rt:c": "El daño solo ocurre en células en reposo",
          "option:rtg-2026:s-rt:aula-02:rt:d": "El ADN se daña solo cuando se usa contraste"
        },
        "feedback": {
          "correct": "Exacto. Además del impacto directo en el ADN, la radiación forma radicales reactivos a partir del agua que también lo dañan.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-rt:aula-03": {
      "hook": "Completa la frase: en braquiterapia de alta tasa de dosis, la fuente se guarda dentro del...",
      "guided": {
        "prompt": "¿Dónde se guarda la fuente de iridio-192 en braquiterapia de alta tasa de dosis?",
        "options": {
          "option:rtg-2026:s-rt:aula-03:rg:a": "Dentro del cabezal del acelerador lineal",
          "option:rtg-2026:s-rt:aula-03:rg:b": "Dentro del equipo de carga diferida remota",
          "option:rtg-2026:s-rt:aula-03:rg:c": "Dentro de los catéteres antes de llegar",
          "option:rtg-2026:s-rt:aula-03:rg:d": "En la mesa junto a los láseres de la sala"
        },
        "feedback": {
          "correct": "Exacto. Ese equipo guarda la fuente y la envía por los catéteres durante el tratamiento.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un paciente de braquiterapia de alta tasa de dosis dice que tiene miedo de quedar solo en la sala. ¿Qué es correcto decirle?",
        "options": {
          "option:rtg-2026:s-rt:aula-03:rt:a": "Un profesional se queda a su lado al aplicar",
          "option:rtg-2026:s-rt:aula-03:rt:b": "La aplicación es tan breve que no da miedo",
          "option:rtg-2026:s-rt:aula-03:rt:c": "Su familia puede pasar pues no hay haz externo",
          "option:rtg-2026:s-rt:aula-03:rt:d": "El equipo lo ve y lo oye, y él puede hablar"
        },
        "feedback": {
          "correct": "Exacto. Queda solo en la sala, pero el equipo lo ve, lo oye y conversa con él por el intercomunicador.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-rt:aula-04": {
      "hook": "Completa la frase: si la máscara no encaja como en la simulación, no la adapto, yo...",
      "guided": {
        "prompt": "La máscara termoplástica del Sr. Jorge no cierra como suele hacerlo. ¿Cuál es tu acción?",
        "options": {
          "option:rtg-2026:s-rt:aula-04:rg:a": "Presionas más fuerte los cierres hasta trabarla",
          "option:rtg-2026:s-rt:aula-04:rg:b": "La aflojas un poco y sigues con la preparación",
          "option:rtg-2026:s-rt:aula-04:rg:c": "Te detienes y llamas al profesional para revisar",
          "option:rtg-2026:s-rt:aula-04:rg:d": "Le pides que mantenga la cabeza bien quieta"
        },
        "feedback": {
          "correct": "Exacto. Todo lo que no encaje como en la simulación se comunica al equipo antes del siguiente paso.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En la sala de simulación por TC, una compañera pregunta por qué tomaron fotografías de la Sra. Marta en posición de tratamiento. ¿Qué respondes?",
        "options": {
          "option:rtg-2026:s-rt:aula-04:rt:a": "Sirven como referencia de posicionamiento",
          "option:rtg-2026:s-rt:aula-04:rt:b": "Se necesitan para el informe de la TC",
          "option:rtg-2026:s-rt:aula-04:rt:c": "Miden cuánto se reduce el tumor con el tiempo",
          "option:rtg-2026:s-rt:aula-04:rt:d": "Reemplazan tatuajes y marcas de tinta"
        },
        "feedback": {
          "correct": "Exacto. Las fotografías de posicionamiento ayudan al equipo a reproducir exactamente la misma posición en futuras sesiones.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-rt:aula-05": {
      "hook": "Completa la frase: si noto una diferencia en la imagen diaria de verificación, digo lo que vi y...",
      "guided": {
        "prompt": "Notas una diferencia entre la imagen diaria de verificación y la referencia. ¿Qué completa tu acción?",
        "options": {
          "option:rtg-2026:s-rt:aula-05:rg:a": "Esperas a que termine la sesión para comentarlo",
          "option:rtg-2026:s-rt:aula-05:rg:b": "Ajustas la posición desde la consola de control",
          "option:rtg-2026:s-rt:aula-05:rg:c": "Pides al profesional que vuelva a verificarla",
          "option:rtg-2026:s-rt:aula-05:rg:d": "Escribes en la ficha que la imagen está mal"
        },
        "feedback": {
          "correct": "Exacto. No sacas conclusiones: informas lo que notaste y la verificación queda con quien corresponde.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Durante la imagen diaria, el profesional de radioterapia pide al paciente por el intercomunicador que contenga la respiración. Duda pregunta por qué. ¿Qué respalda esta lección?",
        "options": {
          "option:rtg-2026:s-rt:aula-05:rt:a": "Contener el aire puede ser parte de la imagen",
          "option:rtg-2026:s-rt:aula-05:rt:b": "Contener el aire baja la dosis total prescrita",
          "option:rtg-2026:s-rt:aula-05:rt:c": "Sirve para probar si oye el intercomunicador",
          "option:rtg-2026:s-rt:aula-05:rt:d": "Indica que la aplicación ya ha terminado"
        },
        "feedback": {
          "correct": "Exacto. La contención de la respiración puede solicitarse al adquirir imágenes de verificación, guiada por el profesional de radioterapia.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-rt:aula-06": {
      "hook": "Completa la frase: el GTV es lo visible; el CTV añade un margen para enfermedad microscópica; el PTV añade un margen para...",
      "guided": {
        "prompt": "¿Qué palabra completa la frase sobre el PTV?",
        "options": {
          "option:rtg-2026:s-rt:aula-06:rg:a": "Dosis prescrita",
          "option:rtg-2026:s-rt:aula-06:rg:b": "Incertidumbres",
          "option:rtg-2026:s-rt:aula-06:rg:c": "Fracciones diarias",
          "option:rtg-2026:s-rt:aula-06:rg:d": "Imágenes de control"
        },
        "feedback": {
          "correct": "Exacto. El margen del PTV cubre incertidumbres en la planificación y la administración del tratamiento.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un compañero pide ayuda: \"Calcúlame la dosis total de la Sra. Marta, es solo una multiplicación sencilla\". ¿Qué haces?",
        "options": {
          "option:rtg-2026:s-rt:aula-06:rt:a": "Haces la cuenta pues es solo multiplicar",
          "option:rtg-2026:s-rt:aula-06:rt:b": "Haces la cuenta y la revisas junto con él",
          "option:rtg-2026:s-rt:aula-06:rt:c": "Abres su plan para ver cómo fue diseñado",
          "option:rtg-2026:s-rt:aula-06:rt:d": "Rechazas y derivas la duda a física médica"
        },
        "feedback": {
          "correct": "Exacto. Toda duda sobre dosis corresponde a física médica. Aquí aprendes los términos sin hacer cálculos para pacientes.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-rt:aula-07": {
      "hook": "Completa la frase: un control de calidad que falla significa detenerse y...",
      "guided": {
        "prompt": "El control diario de seguridad falló. ¿Cuál es tu parte en ese momento?",
        "options": {
          "option:rtg-2026:s-rt:aula-07:rg:a": "Repetirlo hasta obtener un valor aceptable",
          "option:rtg-2026:s-rt:aula-07:rg:b": "Avisar al profesional y a física médica",
          "option:rtg-2026:s-rt:aula-07:rg:c": "Anotarlo para comentarlo al fin del turno",
          "option:rtg-2026:s-rt:aula-07:rg:d": "Liberar la sala tras una breve pausa"
        },
        "feedback": {
          "correct": "Exacto. Detenerte e informar: quienes responden por el equipo deciden el siguiente paso.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Durante un control sin paciente, el profesional de radioterapia muestra que un botón de parada de emergencia de la pared no detuvo el equipo. Un compañero dice: \"Hay otros botones, podemos usar la sala\". ¿Qué respalda esta lección?",
        "options": {
          "option:rtg-2026:s-rt:aula-07:rt:a": "Los demás botones bastan hasta el servicio",
          "option:rtg-2026:s-rt:aula-07:rt:b": "Basta registrarlo hasta la auditoría externa",
          "option:rtg-2026:s-rt:aula-07:rt:c": "Queda fuera de servicio hasta ser reparado",
          "option:rtg-2026:s-rt:aula-07:rt:d": "La puerta cerrada compensa el botón dañado"
        },
        "feedback": {
          "correct": "Exacto. Un defecto de seguridad o desviación mayor saca el equipo de servicio hasta que sea reparado y liberado por física. El equipo conduce ese proceso.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-rt:aula-08": {
      "hook": "Completa la frase: si algo no coincide, me detengo y llamo a...",
      "guided": {
        "prompt": "En la secuencia enseñada, ¿a quién llamas justo después de detenerte?",
        "options": {
          "option:rtg-2026:s-rt:aula-08:rg:a": "Quien conduce la sesión",
          "option:rtg-2026:s-rt:aula-08:rg:b": "Otro compañero en práctica",
          "option:rtg-2026:s-rt:aula-08:rg:c": "El paciente en la mesa",
          "option:rtg-2026:s-rt:aula-08:rg:d": "La recepción del servicio"
        },
        "feedback": {
          "correct": "Exacto. Quien conduce la sesión recibe el aviso y convoca al resto del equipo si hace falta.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un compañero te pide firmar que presenciaste una verificación que no viste: \"Es solo para que la ficha quede completa\". ¿Qué haces?",
        "options": {
          "option:rtg-2026:s-rt:aula-08:rt:a": "Firmas porque confías en su trabajo",
          "option:rtg-2026:s-rt:aula-08:rt:b": "Firmas con lápiz para poder borrarlo luego",
          "option:rtg-2026:s-rt:aula-08:rt:c": "Pides a tu compañero que firme por ti",
          "option:rtg-2026:s-rt:aula-08:rt:d": "Te niegas a firmar e informas al profesional"
        },
        "feedback": {
          "correct": "Exacto. Nunca registras lo que no presenciaste, y la petición se informa con claridad a quien conduce el turno.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
