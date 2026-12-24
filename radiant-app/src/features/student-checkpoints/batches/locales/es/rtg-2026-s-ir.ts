// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_S_IR_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:s-ir",
  "unitId": "unit:rtg-2026:s-ir",
  "contentVersion": "rtg-2026-s-ir-v1",
  "locale": "es",
  "materialSha256": "e4a7952669f357cd61a2169d9b894e334b0bb1c8f2359e740af2cb65dc4d6534",
  "presentation": {
    "title": "Profundización en radiología intervencionista",
    "description": "Profundiza la radiología intervencionista en simulación supervisada: vasos, imagen, sala, protección, preparación, registros y calidad. No enseña procedimientos invasivos.",
    "unitTitle": "Profundización en radiología intervencionista",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Profundización en radiología intervencionista."
    }
  },
  "activities": {
    "activity:rtg-2026:s-ir:aula-01": {
      "step:rtg-2026:s-ir:aula-01:abertura": {
        "kind": "presentation",
        "title": "Anatomía vascular y seccional",
        "body": "Traza los recorridos arteriales hasta la aorta y ubica la aorta y la vena cava respecto a la columna.",
        "dialogue": {
          "setting": "Laboratorio de anatomía con un modelo vascular",
          "lines": [
            {
              "text": "En el panorama memoricé la sala. Luego Caio me preguntó por dónde pasa el catéter y me quedé en blanco."
            },
            {
              "text": "En la sala, si conoces el mapa, entiendes qué aparece en el monitor. Nadie te pide dirigirlo, pero sí seguir el recorrido."
            },
            {
              "text": "Tomen el modelo. Empiecen en el corazón y nombren cada tramo hasta el muslo. ¿Qué sigue después del arco?"
            }
          ]
        }
      },
      "step:rtg-2026:s-ir:aula-01:conceito": {
        "kind": "presentation",
        "title": "El mapa que recorre el catéter",
        "body": "La aorta asciende, forma el arco y desciende por tórax y abdomen. Cerca de L4 se divide en ilíacas comunes. La ilíaca externa continúa como arteria femoral. En el miembro superior: subclavia, axilar y braquial, que se divide en radial y cubital. Ingle, brazo y muñeca son sitios citados de acceso. La femoral común pasa bajo el ligamento inguinal y puede comprimirse contra la cabeza femoral. La radial es relativamente superficial. En corte, la aorta abdominal queda a la izquierda de la columna del paciente y la vena cava inferior a la derecha. El acto invasivo es del médico: estudias el mapa para seguirlo.",
        "keyPoints": [
          "Aorta, ilíacas comunes, ilíaca externa y femoral: el trayecto hasta el muslo.",
          "Subclavia, axilar, braquial, radial y cubital: el trayecto por el brazo.",
          "Aorta a la izquierda y vena cava a la derecha de la columna del paciente."
        ]
      },
      "interaction:rtg-2026:s-ir:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En el panorama viste que la radiología intervencionista usa un catéter guiado por imagen. ¿Por dónde guía el médico ese catéter?",
        "help": "Recuerda qué hace visible el contraste en estas imágenes.",
        "feedback": {
          "correct": "Exacto. El catéter entra en un vaso y avanza por su interior, y por eso importa conocer el mapa vascular.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En el panorama viste que la radiología intervencionista usa un catéter guiado por imagen. ¿Por dónde guía el médico ese catéter?",
        "options": {
          "option:rtg-2026:s-ir:aula-01:i1:a": {
            "label": "Por fuera de la piel, sobre la región",
            "explanation": "Así el catéter no llegaría al objetivo. Repasa lo que viste sobre la imagen que guía el trayecto interno."
          },
          "option:rtg-2026:s-ir:aula-01:i1:b": {
            "label": "Por el tubo digestivo del paciente",
            "explanation": "El tubo digestivo no es la vía usada en angiografía. Revisa de nuevo qué muestra el contraste en la imagen."
          },
          "option:rtg-2026:s-ir:aula-01:i1:c": {
            "label": "Por dentro de los vasos sanguíneos",
            "explanation": "Exacto. El catéter entra en un vaso y avanza por su interior, y por eso importa conocer el mapa vascular."
          },
          "option:rtg-2026:s-ir:aula-01:i1:d": {
            "label": "Por la vía aérea, hasta los pulmones",
            "explanation": "La vía aérea no es el trayecto estudiado aquí. Repasa la definición del panorama de radiología intervencionista."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Partiendo del corazón hacia el muslo, ordena los segmentos arteriales a lo largo del recorrido.",
        "help": "Piensa en qué punto el gran vaso deja de ser único.",
        "feedback": {
          "correct": "Ese es el trayecto: sube, forma el arco, desciende, se divide cerca de L4 y entra en el muslo como arteria femoral.",
          "incorrect": "Revisa de nuevo: la aorta solo se divide después de atravesar el abdomen. Vuelve a ordenar desde el arco."
        },
        "prompt": "Partiendo del corazón hacia el muslo, ordena los segmentos arteriales a lo largo del recorrido.",
        "items": {
          "item:rtg-2026:s-ir:aula-01:i2:5": "Arteria femoral",
          "item:rtg-2026:s-ir:aula-01:i2:3": "Aorta torácica y aorta abdominal",
          "item:rtg-2026:s-ir:aula-01:i2:2": "Arco aórtico",
          "item:rtg-2026:s-ir:aula-01:i2:4": "Arterias ilíaca común e ilíaca externa",
          "item:rtg-2026:s-ir:aula-01:i2:1": "Aorta ascendente"
        }
      },
      "interaction:rtg-2026:s-ir:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada vaso con la característica enseñada en esta lección.",
        "help": "Separa primero los dos grandes vasos del abdomen.",
        "feedback": {
          "correct": "Exacto. Dos vasos se ubican por región y dos por el lado de la columna, siempre el lado del paciente.",
          "incorrect": "Repasa el concepto. Dos pares se refieren a un lado de la columna del paciente y dos describen por dónde pasa el vaso."
        },
        "prompt": "Relaciona cada vaso con la característica enseñada en esta lección.",
        "pairs": {
          "pair:rtg-2026:s-ir:aula-01:i3:1": {
            "left": "Femoral común",
            "right": "Pasa bajo el ligamento inguinal"
          },
          "pair:rtg-2026:s-ir:aula-01:i3:2": {
            "left": "Radial",
            "right": "Vaso relativamente superficial"
          },
          "pair:rtg-2026:s-ir:aula-01:i3:3": {
            "left": "Aorta abdominal",
            "right": "A la izquierda de la columna del paciente"
          },
          "pair:rtg-2026:s-ir:aula-01:i3:4": {
            "left": "Vena cava inferior",
            "right": "A la derecha de la columna del paciente"
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En el modelo, la Profa. Lia señala la muñeca y pide el camino de vuelta hasta la subclavia. ¿Qué secuencia es correcta?",
        "help": "La radial nace de una división. ¿Qué arteria se divide?",
        "feedback": {
          "correct": "Exacto. De la muñeca hacia el tórax, recorres el trayecto del brazo en sentido inverso.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En el modelo, la Profa. Lia señala la muñeca y pide el camino de vuelta hasta la subclavia. ¿Qué secuencia es correcta?",
        "options": {
          "option:rtg-2026:s-ir:aula-01:i4:a": {
            "label": "Radial, braquial, axilar y subclavia",
            "explanation": "Exacto. De la muñeca hacia el tórax, recorres el trayecto del brazo en sentido inverso."
          },
          "option:rtg-2026:s-ir:aula-01:i4:b": {
            "label": "Radial, axilar, braquial y subclavia",
            "explanation": "La axilar está más cerca del tórax que la braquial. Revisa de nuevo el orden partiendo de la subclavia."
          },
          "option:rtg-2026:s-ir:aula-01:i4:c": {
            "label": "Cubital, radial, femoral y subclavia",
            "explanation": "La femoral pertenece al miembro inferior. Repasa el recorrido por el brazo en el concepto."
          },
          "option:rtg-2026:s-ir:aula-01:i4:d": {
            "label": "Braquial, radial, subclavia y axilar",
            "explanation": "Esta secuencia no empieza en la muñeca y la axilar queda fuera de lugar. Vuelve a empezar desde la radial."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Una ficha de estudio describe un corte axial del abdomen: \"vaso grande a la derecha de la columna del paciente, paralelo a la aorta\". ¿Qué vaso describe la ficha?",
        "help": "¿El lado de quién indica la ficha? Compáralo con el concepto.",
        "feedback": {
          "correct": "Exacto. A la derecha de la columna del paciente y paralela a la aorta: es la vena cava inferior.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Una ficha de estudio describe un corte axial del abdomen: \"vaso grande a la derecha de la columna del paciente, paralelo a la aorta\". ¿Qué vaso describe la ficha?",
        "options": {
          "option:rtg-2026:s-ir:aula-01:i5:a": {
            "label": "La aorta abdominal",
            "explanation": "La ficha dice que el vaso corre paralelo a la aorta, y la aorta queda a la izquierda de la columna del paciente. Revisa los lados."
          },
          "option:rtg-2026:s-ir:aula-01:i5:b": {
            "label": "El tronco celíaco",
            "explanation": "El tronco celíaco es una rama de la aorta, no un vaso paralelo a ella. Repasa los grandes vasos del abdomen."
          },
          "option:rtg-2026:s-ir:aula-01:i5:c": {
            "label": "La arteria femoral común",
            "explanation": "La femoral ya está en el muslo, fuera de un corte abdominal. Repasa dónde comienza."
          },
          "option:rtg-2026:s-ir:aula-01:i5:d": {
            "label": "La vena cava inferior",
            "explanation": "Exacto. A la derecha de la columna del paciente y paralela a la aorta: es la vena cava inferior."
          }
        }
      },
      "step:rtg-2026:s-ir:aula-01:fecho": {
        "kind": "presentation",
        "title": "El mapa en tu mente",
        "body": "Ahora puedes seguir los recorridos desde el muslo y la muñeca hasta la aorta y ubicar la aorta y la vena cava inferior respecto a la columna del paciente. Este mapa te ayuda a seguir el procedimiento sin sustituir la labor del médico.",
        "dialogue": {
          "lines": [
            {
              "text": "La próxima vez que aparezca un vaso en el monitor, intenta decir de dónde viene antes de preguntar."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-ir:aula-02": {
      "step:rtg-2026:s-ir:aula-02:abertura": {
        "kind": "presentation",
        "title": "Imagen y equipo",
        "body": "Distingue la fluoroscopia del modo de adquisición de imágenes e indica qué deben mostrar las señales, la alarma y el panel.",
        "dialogue": {
          "setting": "Sala intervencionista de simulación, sin paciente",
          "lines": [
            {
              "text": "En el video de la clase, la imagen corría en vivo y de pronto sonó una alarma en la sala. ¿Qué significaba eso?"
            },
            {
              "text": "Aquí, cada sonido y cada luz significan algo. Hoy aprendes a leerlos sin tocar nada."
            },
            {
              "text": "Antes de mirar la pantalla, piensa: ¿qué debe alertar a quienes están en la sala y qué debe verse en el equipo?"
            }
          ]
        }
      },
      "step:rtg-2026:s-ir:aula-02:conceito": {
        "kind": "presentation",
        "title": "Lo que la sala muestra y señala",
        "body": "La fluoroscopia convierte rayos X en video para guiar el procedimiento. El modo de adquisición graba la secuencia con mayor tasa de dosis que la fluoroscopia. La angiografía por sustracción digital resta la imagen sin contraste de las imágenes con contraste, resaltando vasos. Las imágenes desalineadas crean artefactos; repetirlas exige más contraste y radiación. Mientras se produce radiación, una luz de aviso permanece encendida en la entrada de la zona controlada. El temporizador acumula el tiempo de fluoroscopia y activa una alarma tras un intervalo prefijado, típicamente 5 minutos. El equipo muestra tensión, corriente, tiempo, producto kerma-área (PKA o DAP) y kerma en aire acumulado.",
        "keyPoints": [
          "La fluoroscopia guía; la adquisición graba; la sustracción resalta vasos.",
          "Las señales y alarmas informan: describes e informas a tu supervisión.",
          "Durante la formación, opera solo bajo supervisión directa de personal habilitado."
        ]
      },
      "interaction:rtg-2026:s-ir:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En el panorama de la sala viste para qué sirve el contraste inyectado por el catéter. ¿Qué hace en la imagen?",
        "help": "¿Qué aparece en la pantalla después de la inyección que no estaba antes?",
        "feedback": {
          "correct": "Exacto. El contraste hace visibles los vasos en las imágenes. Hoy verás cómo la sala avisa cuando se toman esas imágenes.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En el panorama de la sala viste para qué sirve el contraste inyectado por el catéter. ¿Qué hace en la imagen?",
        "options": {
          "option:rtg-2026:s-ir:aula-02:i1:a": {
            "label": "Hace visibles los vasos",
            "explanation": "Exacto. El contraste hace visibles los vasos en las imágenes. Hoy verás cómo la sala avisa cuando se toman esas imágenes."
          },
          "option:rtg-2026:s-ir:aula-02:i1:b": {
            "label": "Reduce la radiación dispersa",
            "explanation": "El contraste no es una barrera protectora. Repasa qué cambia en la imagen."
          },
          "option:rtg-2026:s-ir:aula-02:i1:c": {
            "label": "Sustituye el haz de rayos X",
            "explanation": "Sin el haz no hay imagen. Revisa de nuevo la función del contraste."
          },
          "option:rtg-2026:s-ir:aula-02:i1:d": {
            "label": "Mantiene inmóvil al paciente",
            "explanation": "El contraste no inmoviliza a nadie. Repasa qué muestra en la pantalla."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En un escenario de estudio, la sala está produciendo rayos X. Según la fuente de la lección, ¿dónde esperas ver encendida una luz de aviso?",
        "help": "Piensa en quién necesita saber que hay exposición antes de abrir la puerta.",
        "feedback": {
          "correct": "Exacto. La luz de aviso en la entrada de la zona controlada permanece encendida mientras se produce radiación, para evitar entradas accidentales.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En un escenario de estudio, la sala está produciendo rayos X. Según la fuente de la lección, ¿dónde esperas ver encendida una luz de aviso?",
        "options": {
          "option:rtg-2026:s-ir:aula-02:i2:a": {
            "label": "En el carro de insumos de la sala",
            "explanation": "El carro guarda insumos y no avisa a quien llega. Repasa lo que dice la fuente sobre la entrada."
          },
          "option:rtg-2026:s-ir:aula-02:i2:b": {
            "label": "En la entrada de la zona controlada",
            "explanation": "Exacto. La luz de aviso en la entrada de la zona controlada permanece encendida mientras se produce radiación, para evitar entradas accidentales."
          },
          "option:rtg-2026:s-ir:aula-02:i2:c": {
            "label": "En la mesa de examen del paciente",
            "explanation": "La mesa no avisa a quienes llegan a la puerta. Revisa el concepto de nuevo."
          },
          "option:rtg-2026:s-ir:aula-02:i2:d": {
            "label": "En el monitor de imagen de la sala",
            "explanation": "El monitor muestra la imagen y no alerta a quien entra. Repasa el concepto."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces en este instante?",
        "help": "Compara cada opción con lo que el equipo está por hacer y recuerda quién dirige la sala.",
        "feedback": {
          "correct": "Exacto. Repetir imágenes exige más contraste y radiación, y el equipo puede actuar antes. Tú describes lo que oíste; el equipo decide qué hacer.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces en este instante?",
        "context": "En una simulación supervisada de angiografía abdominal por sustracción digital, ya se tomó la imagen sin contraste y el equipo se prepara para las imágenes con contraste. A pedido del equipo, la Sra. Marta, paciente simulada, contiene la respiración, pero dice en voz baja que no logra sostenerla. El equipo está mirando la pantalla.",
        "options": {
          "option:rtg-2026:s-ir:aula-02:i3:a": {
            "label": "Guardar silencio, pues la sustracción lo corrige",
            "explanation": "En el abdomen, el movimiento respiratorio afecta la sustracción y el equipo debe saber lo que dijo. Repasa el principio de la lección."
          },
          "option:rtg-2026:s-ir:aula-02:i3:b": {
            "label": "Tomar por tu cuenta otra imagen sin contraste",
            "explanation": "Activar el equipo por tu cuenta queda fuera de tu función. Repasa quién opera durante la formación."
          },
          "option:rtg-2026:s-ir:aula-02:i3:c": {
            "label": "Avisar al equipo lo que acaba de decir",
            "explanation": "Exacto. Repetir imágenes exige más contraste y radiación, y el equipo puede actuar antes. Tú describes lo que oíste; el equipo decide qué hacer."
          },
          "option:rtg-2026:s-ir:aula-02:i3:d": {
            "label": "Esperar al final para contárselo a la supervisora",
            "explanation": "Al final ya se habrán tomado las imágenes con contraste y el equipo no habrá podido actuar antes. Revisa cuándo avisar."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada término de la sala con lo que hace o muestra.",
        "help": "Busca primero el término que graba imágenes.",
        "feedback": {
          "correct": "Exacto. Guiar, grabar, cronometrar e informar valores: cuatro funciones distintas.",
          "incorrect": "Repasa el concepto. Un término es video en vivo, otro es grabación, otro avisa del tiempo y otro informa valores."
        },
        "prompt": "Relaciona cada término de la sala con lo que hace o muestra.",
        "pairs": {
          "pair:rtg-2026:s-ir:aula-02:i4:1": {
            "left": "Fluoroscopia",
            "right": "Convierte rayos X en video para guiar"
          },
          "pair:rtg-2026:s-ir:aula-02:i4:2": {
            "left": "Modo de adquisición",
            "right": "Graba la secuencia, con más dosis"
          },
          "pair:rtg-2026:s-ir:aula-02:i4:3": {
            "left": "Temporizador de fluoroscopia",
            "right": "Hace sonar una alarma al fin del intervalo prefijado"
          },
          "pair:rtg-2026:s-ir:aula-02:i4:4": {
            "left": "Panel de control del equipo",
            "right": "Muestra tensión, corriente, tiempo, producto kerma-área y kerma acumulado"
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces en esta situación?",
        "help": "¿Quién necesita saber esto ahora y qué necesita escuchar?",
        "feedback": {
          "correct": "Exacto. Estas indicaciones forman parte de lo esperado en fluoroscopia. El servicio evalúa qué falta y si el equipo sigue en uso.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces en esta situación?",
        "context": "En una visita técnica a otro servicio, observas la preparación de una sala de simulación con un equipo de otro fabricante. Al mirar el panel de control, no encuentras ninguna indicación de tensión, corriente, tiempo de fluoroscopia ni producto kerma-área. La supervisora conversa al otro lado de la sala.",
        "options": {
          "option:rtg-2026:s-ir:aula-02:i5:a": {
            "label": "Buscar el menú y cambiar la pantalla por tu cuenta",
            "explanation": "Modificar el panel por tu cuenta queda fuera de tu función. Repasa quién opera durante la formación."
          },
          "option:rtg-2026:s-ir:aula-02:i5:b": {
            "label": "Asumir que es normal en esa marca y seguir",
            "explanation": "La fuente espera estas indicaciones en equipos de fluoroscopia, y la marca no cambia eso. Revisa qué debe mostrar el equipo."
          },
          "option:rtg-2026:s-ir:aula-02:i5:c": {
            "label": "Anotarlo para comentarlo en la próxima clase",
            "explanation": "Mientras tanto, el equipo sigue en uso sin que la supervisora lo sepa. Repasa cuándo informar un problema."
          },
          "option:rtg-2026:s-ir:aula-02:i5:d": {
            "label": "Informar a la supervisora qué no aparece en pantalla",
            "explanation": "Exacto. Estas indicaciones forman parte de lo esperado en fluoroscopia. El servicio evalúa qué falta y si el equipo sigue en uso."
          }
        }
      },
      "step:rtg-2026:s-ir:aula-02:fecho": {
        "kind": "presentation",
        "title": "Cada modo cumple su función",
        "body": "Ahora puedes explicar para qué sirven la fluoroscopia y el modo de adquisición de imágenes, reconocer las señales y la alarma de la sala y decir qué debe mostrar el equipo. Si falta una indicación, la describes e informas a tu supervisión.",
        "dialogue": {
          "lines": [
            {
              "text": "Cuando entres en una sala nueva, mira el panel de control antes que la pantalla. Después cuéntame qué encontraste."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-ir:aula-03": {
      "step:rtg-2026:s-ir:aula-03:abertura": {
        "kind": "presentation",
        "title": "Dispositivos y la sala",
        "body": "Nombra los dispositivos usados en el procedimiento y verifica qué debe tener y mostrar la sala.",
        "dialogue": {
          "setting": "Mesa de simulación junto a la sala",
          "lines": [
            {
              "text": "Abrí la lista del escenario y leí introductor, guía, balón y stent. Parece un catálogo de pesca."
            },
            {
              "text": "Todos piensan eso al principio. En la sala piden las cosas por su nombre y debes saber a qué se refieren sin tocar lo que no te corresponde."
            },
            {
              "text": "Buena división de tareas. Antes de abrir nada, ¿qué puedes verificar solo leyendo la lista y mirando la sala?"
            }
          ]
        }
      },
      "step:rtg-2026:s-ir:aula-03:conceito": {
        "kind": "presentation",
        "title": "Reconocer por nombre, verificar con la lista",
        "body": "Un catéter es un tubo plástico largo y fino. Un introductor es un tubo colocado en la arteria de acceso. La posición de la guía se verifica con fluoroscopia. Un catéter con balón tiene un pequeño balón en la punta. Un stent es una malla que entra plegada en un catéter y se expande contra la pared del vaso. Un dispositivo de cierre sella la punción. Los reconoces, pero no los manipulas en un paciente. La sala de radiología intervencionista es zona controlada: acceso limitado al personal esencial, con símbolo de radiación y luz de aviso. Cortinas plomadas, pantallas móviles y la mampara suspendida del techo protegen al equipo.",
        "keyPoints": [
          "La lista de la fuente exige material disponible y dentro de su fecha de vigencia.",
          "Luz de aviso encendida: se produce radiación, no entres sin necesidad.",
          "Reconocer y verificar es tu parte; manipular insumos en un paciente, no."
        ]
      },
      "interaction:rtg-2026:s-ir:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En el panorama viste que la sala de radiología intervencionista es una zona controlada. ¿Quién puede ingresar en ella?",
        "help": "Piensa en a quién necesita realmente el procedimiento dentro de la sala.",
        "feedback": {
          "correct": "Exacto. El acceso se limita a ellos; un visitante entra solo por excepción, acompañado por alguien que conozca las medidas de protección.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En el panorama viste que la sala de radiología intervencionista es una zona controlada. ¿Quién puede ingresar en ella?",
        "options": {
          "option:rtg-2026:s-ir:aula-03:i1:a": {
            "label": "Cualquier trabajador de otro sector del hospital",
            "explanation": "Trabajar en el hospital no basta. Repasa a quién necesita realmente el procedimiento."
          },
          "option:rtg-2026:s-ir:aula-03:i1:b": {
            "label": "Cualquier acompañante que quiera quedarse junto",
            "explanation": "Los visitantes entran solo por excepción, acompañados por alguien del equipo. Revisa la regla de nuevo."
          },
          "option:rtg-2026:s-ir:aula-03:i1:c": {
            "label": "Visitantes, siempre que lleven delantal plomado",
            "explanation": "Un delantal no autoriza el ingreso. Repasa qué define el acceso a la sala."
          },
          "option:rtg-2026:s-ir:aula-03:i1:d": {
            "label": "El personal necesario y el paciente",
            "explanation": "Exacto. El acceso se limita a ellos; un visitante entra solo por excepción, acompañado por alguien que conozca las medidas de protección."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada dispositivo con la descripción enseñada en esta lección.",
        "help": "Empieza por el elemento que no es un tubo.",
        "feedback": {
          "correct": "Exacto. Entrada, balón, malla y cierre: ahora la lista del escenario tiene sentido.",
          "incorrect": "Repasa el concepto. Identifica qué elemento va en la entrada del vaso y cuál se usa al final."
        },
        "prompt": "Relaciona cada dispositivo con la descripción enseñada en esta lección.",
        "pairs": {
          "pair:rtg-2026:s-ir:aula-03:i2:1": {
            "left": "Introductor",
            "right": "Tubo colocado en la arteria de acceso"
          },
          "pair:rtg-2026:s-ir:aula-03:i2:2": {
            "left": "Catéter con balón",
            "right": "Tubo fino con un pequeño balón en la punta"
          },
          "pair:rtg-2026:s-ir:aula-03:i2:3": {
            "left": "Stent",
            "right": "Malla que se expande contra la pared del vaso"
          },
          "pair:rtg-2026:s-ir:aula-03:i2:4": {
            "left": "Dispositivo de cierre",
            "right": "Puede sellar la pequeña punción en la arteria"
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Llegas a la sala de simulación para recoger la lista y ves encendida la luz de aviso sobre la puerta. ¿Qué significa esa señal?",
        "help": "Piensa a quién protege esa señal y de qué.",
        "feedback": {
          "correct": "Exacto. La luz de aviso permanece encendida mientras se produce radiación y solo ingresa quien sea necesario para el procedimiento.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Llegas a la sala de simulación para recoger la lista y ves encendida la luz de aviso sobre la puerta. ¿Qué significa esa señal?",
        "options": {
          "option:rtg-2026:s-ir:aula-03:i3:a": {
            "label": "La sala está lista para limpieza",
            "explanation": "Esa señal no trata sobre limpieza. Repasa el aviso asociado a la luz de la puerta."
          },
          "option:rtg-2026:s-ir:aula-03:i3:b": {
            "label": "Hay radiación: no entres ahora",
            "explanation": "Exacto. La luz de aviso permanece encendida mientras se produce radiación y solo ingresa quien sea necesario para el procedimiento."
          },
          "option:rtg-2026:s-ir:aula-03:i3:c": {
            "label": "El procedimiento acaba de terminar",
            "explanation": "Es lo contrario: la luz se enciende durante el procedimiento. Revisa el concepto de nuevo."
          },
          "option:rtg-2026:s-ir:aula-03:i3:d": {
            "label": "El equipo está pidiendo apoyo",
            "explanation": "La luz no es una llamada de ayuda. Repasa qué indica a quienes están afuera."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces con ese envase?",
        "help": "¿Quién decide qué hacer con un insumo que no cumple el estándar?",
        "feedback": {
          "correct": "Exacto. Mantener el envase sellado preserva lo que encontraste y el equipo decide qué hacer antes de comenzar.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces con ese envase?",
        "context": "En la mesa simulada verificas la lista de insumos del escenario. Todo coincide, salvo un envase de guía que superó su fecha de vencimiento. Caio está al otro extremo de la sala ayudando a otro grupo y el escenario comienza en pocos minutos.",
        "options": {
          "option:rtg-2026:s-ir:aula-03:i4:a": {
            "label": "Cambiarlo por otro del armario sin decir nada",
            "explanation": "El equipo no sabría del problema ni del cambio. Repasa qué debe informarse de inmediato."
          },
          "option:rtg-2026:s-ir:aula-03:i4:b": {
            "label": "Usarlo igual, ya que es solo una simulación",
            "explanation": "La simulación existe para formar el hábito correcto. Revisa la norma de seguridad sobre fechas de vencimiento."
          },
          "option:rtg-2026:s-ir:aula-03:i4:c": {
            "label": "Dejarlo sellado e informarlo al equipo ahora",
            "explanation": "Exacto. Mantener el envase sellado preserva lo que encontraste y el equipo decide qué hacer antes de comenzar."
          },
          "option:rtg-2026:s-ir:aula-03:i4:d": {
            "label": "Corregir la fecha en la lista y seguir revisando",
            "explanation": "Alterar el registro oculta la discrepancia. No corriges un registro por tu cuenta: describe lo hallado."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué respuesta sigue lo que estudiaste?",
        "help": "Aquí rigen dos criterios: la señal de la puerta y quién es necesario.",
        "feedback": {
          "correct": "Exacto. Con la luz encendida hay radiación en la sala y el acceso es solo para quienes necesita el procedimiento. El equipo decide el resto.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué respuesta sigue lo que estudiaste?",
        "context": "Durante una rotación de observación, una representante de un proveedor aparece en el pasillo con un catálogo. La luz de aviso de la sala está encendida y pregunta si puede entrar un momento a hablar con el médico, ya que trajo su delantal.",
        "options": {
          "option:rtg-2026:s-ir:aula-03:i5:a": {
            "label": "No llevarla adentro y avisar al equipo",
            "explanation": "Exacto. Con la luz encendida hay radiación en la sala y el acceso es solo para quienes necesita el procedimiento. El equipo decide el resto."
          },
          "option:rtg-2026:s-ir:aula-03:i5:b": {
            "label": "Abrir la puerta y entrar con ella rápido",
            "explanation": "Abrir la puerta con la luz encendida contradice el aviso. Repasa qué exige esa señal."
          },
          "option:rtg-2026:s-ir:aula-03:i5:c": {
            "label": "Dejarla pasar, pues ya lleva delantal",
            "explanation": "El delantal protege, pero no otorga acceso. Revisa de nuevo quién puede ingresar."
          },
          "option:rtg-2026:s-ir:aula-03:i5:d": {
            "label": "Entrar a solas y llamar al médico ahora",
            "explanation": "La luz también rige para ti y el pedido no forma parte del procedimiento. Repasa el aviso de la puerta."
          }
        }
      },
      "step:rtg-2026:s-ir:aula-03:fecho": {
        "kind": "presentation",
        "title": "Lista y sala verificadas",
        "body": "Ahora puedes reconocer introductor, catéter con balón, stent y dispositivo de cierre, revisar fechas de vencimiento y verificar señales y dispositivos de protección de la sala. Si algo no coincide, lo dejas tal como está e informas al equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "Listo, el catálogo de pesca se volvió lista de verificación. Ahora solo me falta dejar de llamar globo de fiesta al balón."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-ir:aula-04": {
      "step:rtg-2026:s-ir:aula-04:abertura": {
        "kind": "presentation",
        "title": "Control de infecciones y protección radiológica",
        "body": "Aplica el cuidado correcto con barreras y dosímetros y sabe cuándo detenerte por duda de campo estéril o contaminación.",
        "dialogue": {
          "setting": "Vestuario y pasillo fuera de la sala de simulación",
          "lines": [
            {
              "text": "Delantal, protector de tiroides, gafas y dosímetro. Ponérselos es lo fácil. Lo difícil es recordar cómo protege cada uno mientras nos movemos."
            },
            {
              "text": "¿Y el campo estéril de la mesa? Me da miedo pasar cerca. ¿Y si lo rozo y ni me doy cuenta?"
            },
            {
              "text": "Son dos preguntas distintas, Duda. ¿Qué te protege de la radiación y qué protege al paciente de una infección? Sepárenlas antes de responder."
            }
          ]
        }
      },
      "step:rtg-2026:s-ir:aula-04:conceito": {
        "kind": "presentation",
        "title": "Dos protecciones que trabajan juntas",
        "body": "Contra infecciones, sigue el protocolo del servicio. En simulación no toques el campo estéril: ante la duda, detente y avisa. Contra radiación, el servicio elige las prendas protectoras: el equivalente en plomo figura en la etiqueta y su integridad se verifica periódicamente por imagen. Un delantal solo frontal no protege si das la espalda. Protector de tiroides ajustado, gafas plomadas con poca holgura y mampara suspendida cerca del paciente. En un modelo simple, duplicar la distancia reduce tu dosis a un cuarto. El dosímetro tiene un único usuario; el recambio suele ser de 1 a 3 meses. Reporta exposición accidental sospechada al responsable de protección radiológica.",
        "keyPoints": [
          "¿Duda sobre campo estéril o contaminación? Detente, no toques y avisa.",
          "El blindaje no es solo ponérselo: cuentan el ajuste y la integridad.",
          "Cada dosímetro tiene un único usuario."
        ]
      },
      "interaction:rtg-2026:s-ir:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Antes de las barreras, un repaso rápido: en el panorama viste que el equipo recibe radiación en la sala. ¿De dónde proviene?",
        "help": "El haz apunta al paciente. ¿Qué sale desde allí?",
        "feedback": {
          "correct": "Exacto. La dispersión es la fuente principal para el equipo, y por eso cuentan las barreras y la distancia.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Antes de las barreras, un repaso rápido: en el panorama viste que el equipo recibe radiación en la sala. ¿De dónde proviene?",
        "options": {
          "option:rtg-2026:s-ir:aula-04:i1:a": {
            "label": "Del monitor de imagen de la sala",
            "explanation": "El monitor solo muestra video. Repasa qué ocurre con el haz en el cuerpo."
          },
          "option:rtg-2026:s-ir:aula-04:i1:b": {
            "label": "De la radiación dispersa del paciente",
            "explanation": "Exacto. La dispersión es la fuente principal para el equipo, y por eso cuentan las barreras y la distancia."
          },
          "option:rtg-2026:s-ir:aula-04:i1:c": {
            "label": "Del dosímetro que lleva el equipo",
            "explanation": "El dosímetro mide la exposición; no la produce. Revisa de nuevo el origen."
          },
          "option:rtg-2026:s-ir:aula-04:i1:d": {
            "label": "Del contraste dentro del vaso",
            "explanation": "El contraste realza la imagen y no emite radiación hacia el equipo. Repasa de dónde surge la dispersión."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada elemento de blindaje con el cuidado destacado en la lección.",
        "help": "Para cada barrera, busca la brecha por la que pasaría la radiación.",
        "feedback": {
          "correct": "Exacto. En cada barrera, la protección depende también de cómo se usa, no solo del elemento.",
          "incorrect": "Repasa el concepto y piensa por dónde podría pasar la radiación dispersa en cada barrera."
        },
        "prompt": "Relaciona cada elemento de blindaje con el cuidado destacado en la lección.",
        "pairs": {
          "pair:rtg-2026:s-ir:aula-04:i2:1": {
            "left": "Delantal solo frontal",
            "right": "No dar la espalda a la fuente"
          },
          "pair:rtg-2026:s-ir:aula-04:i2:2": {
            "left": "Protector de tiroides",
            "right": "Cubrir toda la glándula y quedar bien ajustado"
          },
          "pair:rtg-2026:s-ir:aula-04:i2:3": {
            "left": "Gafas plomadas",
            "right": "Poca holgura alrededor de los ojos"
          },
          "pair:rtg-2026:s-ir:aula-04:i2:4": {
            "left": "Mampara suspendida del techo",
            "right": "Permanecer cerca del paciente"
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En una simulación de protección radiológica te alejas de 1 m a 2 m de la zona del paciente bajo el haz, sin cambiar nada más. En el modelo simple de la lección, válido solo para este esquema, ¿qué ocurre con tu dosis de dispersión?",
        "help": "La caída con la distancia no sigue una proporción simple.",
        "feedback": {
          "correct": "Exacto. En este esquema, duplicar la distancia reduce tu dosis a un cuarto. El cálculo se refiere a tu exposición, no a la dosis del paciente.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En una simulación de protección radiológica te alejas de 1 m a 2 m de la zona del paciente bajo el haz, sin cambiar nada más. En el modelo simple de la lección, válido solo para este esquema, ¿qué ocurre con tu dosis de dispersión?",
        "options": {
          "option:rtg-2026:s-ir:aula-04:i3:a": {
            "label": "Sigue igual, pues el haz es el mismo",
            "explanation": "El haz es el mismo, pero te alejaste de la fuente de dispersión. Repasa la regla de la distancia."
          },
          "option:rtg-2026:s-ir:aula-04:i3:b": {
            "label": "Baja a la mitad del valor a 1 m",
            "explanation": "La caída es mayor que una proporción simple. Revisa qué dice el concepto sobre duplicar la distancia."
          },
          "option:rtg-2026:s-ir:aula-04:i3:c": {
            "label": "Baja a un cuarto del valor a 1 m",
            "explanation": "Exacto. En este esquema, duplicar la distancia reduce tu dosis a un cuarto. El cálculo se refiere a tu exposición, no a la dosis del paciente."
          },
          "option:rtg-2026:s-ir:aula-04:i3:d": {
            "label": "Se duplica, porque hay más área",
            "explanation": "Es al revés: alejarse reduce la dosis. Repasa la regla de la distancia."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces en este momento?",
        "help": "¿Quién puede evaluar el campo y qué necesita saber esa persona?",
        "feedback": {
          "correct": "Exacto. Ante la duda sobre el campo, te detienes y avisas. El equipo decide qué hacer con esa información.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces en este momento?",
        "context": "En un escenario simulado con maniquí, el equipo ya preparó la mesa. Al moverte a tu sitio sientes que la manga de tu delantal roza el borde del campo. Nadie te estaba mirando y no tienes certeza de haberlo tocado.",
        "options": {
          "option:rtg-2026:s-ir:aula-04:i4:a": {
            "label": "Detenerte donde estás y decir qué pudo ocurrir",
            "explanation": "Exacto. Ante la duda sobre el campo, te detienes y avisas. El equipo decide qué hacer con esa información."
          },
          "option:rtg-2026:s-ir:aula-04:i4:b": {
            "label": "Acomodar el campo con la mano como estaba",
            "explanation": "No toques el campo en esta simulación, y moverlo oculta lo sucedido. Repasa tu función."
          },
          "option:rtg-2026:s-ir:aula-04:i4:c": {
            "label": "Esperar al final para comentarlo en privado",
            "explanation": "Hasta entonces el equipo seguiría sin esa información. Revisa de nuevo cuándo avisar."
          },
          "option:rtg-2026:s-ir:aula-04:i4:d": {
            "label": "Callar, pues no tienes certeza de haberlo rozado",
            "explanation": "La incertidumbre es precisamente el motivo para avisar. Repasa qué hacer ante la duda."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué acción sigue lo que estudiaste?",
        "help": "¿La dosis de quién registraría ese dosímetro?",
        "feedback": {
          "correct": "Exacto. Cada dosímetro tiene un único usuario. La supervisión decide cómo continúas en la práctica.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué acción sigue lo que estudiaste?",
        "context": "En un turno de práctica clínica supervisada te das cuenta en la puerta de la zona controlada de que olvidaste tu dosímetro en casa. Un compañero de otro turno dice que el suyo está en el casillero y que puedes usarlo prestado solo por hoy.",
        "options": {
          "option:rtg-2026:s-ir:aula-04:i5:a": {
            "label": "Usar el del compañero y anotarlo en tu cuaderno",
            "explanation": "La lectura se mezclaría con la de tu compañero. Repasa cuántos usuarios tiene cada dosímetro."
          },
          "option:rtg-2026:s-ir:aula-04:i5:b": {
            "label": "Entrar sin dosímetro, solo para observar",
            "explanation": "La vigilancia individual rige para quien actúa en zona controlada y el servicio decide cómo procedes. Revisa la regla."
          },
          "option:rtg-2026:s-ir:aula-04:i5:c": {
            "label": "Entrar con el dosímetro de control del armario",
            "explanation": "El dosímetro de control se guarda fuera de la zona controlada y no es de uso personal. Repasa la regla de uso."
          },
          "option:rtg-2026:s-ir:aula-04:i5:d": {
            "label": "No entrar e informar a la supervisión",
            "explanation": "Exacto. Cada dosímetro tiene un único usuario. La supervisión decide cómo continúas en la práctica."
          }
        }
      },
      "step:rtg-2026:s-ir:aula-04:fecho": {
        "kind": "presentation",
        "title": "Proteger y avisar",
        "body": "Ahora puedes separar la protección contra infecciones de la protección radiológica, nombrar el cuidado de cada barrera y usar tu dosímetro según pide el servicio. Ante dudas sobre el campo o contaminación, te detienes, no tocas nada y avisas.",
        "dialogue": {
          "lines": [
            {
              "text": "Una buena pregunta antes de entrar: ¿mi blindaje está íntegro, bien ajustado y orientado hacia el lado correcto?"
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-ir:aula-05": {
      "step:rtg-2026:s-ir:aula-05:abertura": {
        "kind": "presentation",
        "title": "Preparación del paciente, contraste y equipo",
        "body": "Recoge lo que informa el paciente en la preparación y comunica al equipo cualquier síntoma nuevo tras el contraste.",
        "dialogue": {
          "setting": "Sala de preparación, encuentro simulado con paciente",
          "lines": [
            {
              "text": "La última vez ese líquido me dio un calor extraño. Y hoy tomé mi medicamento, por si acaso. ¿Hay algún problema?",
              "name": "Sra. Marta"
            },
            {
              "text": "Creo que sé la respuesta sobre el calor, pero no sobre el medicamento. ¿Puedo responder solo la parte que sé?"
            },
            {
              "text": "Antes de responder, piensa: ¿qué información acaba de dar y quién en el equipo necesita escucharla?"
            }
          ]
        }
      },
      "step:rtg-2026:s-ir:aula-05:conceito": {
        "kind": "presentation",
        "title": "Escuchar, anotar e informar al equipo",
        "body": "En preparación, RadiologyInfo enumera lo que informa el paciente: medicamentos, alergias, en especial al contraste yodado, enfermedades y posible embarazo. El paciente retira joyas, prótesis dentales removibles, gafas y metales. Con contraste yodado, la fuente cita calor y sabor metálico por unos minutos. Las reacciones graves son muy infrecuentes, pero pueden ocurrir picazón, urticaria, náuseas, falta de aire o hinchazón; una erupción puede aparecer horas o días después. En la fuente, el médico hace la incisión, el profesional de imagen obtiene las imágenes y el radiólogo las interpreta y firma el informe. El protocolo local define funciones. No eliges ni administras nada. Síntoma nuevo: llama al equipo.",
        "keyPoints": [
          "Lo que informa el paciente va al formulario y al equipo.",
          "No decides si un síntoma es leve: llama al equipo.",
          "Indicar, elegir y administrar no son tareas de estudiante."
        ]
      },
      "interaction:rtg-2026:s-ir:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección sobre el mapa vascular viste quién realiza el procedimiento invasivo. ¿Quién guía el catéter por los vasos?",
        "help": "Repasa la última oración del concepto de la primera lección.",
        "feedback": {
          "correct": "Exacto. El médico realiza el procedimiento invasivo. El equipo brinda apoyo según el protocolo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección sobre el mapa vascular viste quién realiza el procedimiento invasivo. ¿Quién guía el catéter por los vasos?",
        "options": {
          "option:rtg-2026:s-ir:aula-05:i1:a": {
            "label": "El estudiante, usando el maniquí",
            "explanation": "La simulación sirve para seguir el recorrido, no para realizar el procedimiento en un paciente. Repasa a quién corresponde."
          },
          "option:rtg-2026:s-ir:aula-05:i1:b": {
            "label": "El profesional de imagen que dirige el haz",
            "explanation": "En el panorama, el profesional de imagen dirige el haz y registra imágenes sin realizar el acto invasivo. Revisa el concepto."
          },
          "option:rtg-2026:s-ir:aula-05:i1:c": {
            "label": "Quien esté más cerca en ese momento",
            "explanation": "Las funciones no se definen por cercanía. Repasa el papel de cada integrante."
          },
          "option:rtg-2026:s-ir:aula-05:i1:d": {
            "label": "El médico habilitado para ello",
            "explanation": "Exacto. El médico realiza el procedimiento invasivo. El equipo brinda apoyo según el protocolo."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada persona con lo que le asignan la fuente y esta lección.",
        "help": "Busca primero la fila que describe el trabajo con las imágenes terminadas.",
        "feedback": {
          "correct": "Exacto. Cada función queda clara, y la tuya es llevar la información a quien decide.",
          "incorrect": "Repasa el concepto. Empieza por tu propia función, que no incluye ningún procedimiento en el paciente."
        },
        "prompt": "Relaciona cada persona con lo que le asignan la fuente y esta lección.",
        "pairs": {
          "pair:rtg-2026:s-ir:aula-05:i2:1": {
            "left": "Médico que realiza el procedimiento",
            "right": "Hace la incisión para el acceso"
          },
          "pair:rtg-2026:s-ir:aula-05:i2:2": {
            "left": "Radiólogo",
            "right": "Interpreta las imágenes y firma el informe"
          },
          "pair:rtg-2026:s-ir:aula-05:i2:3": {
            "left": "Profesional de imagen, en la fuente",
            "right": "Obtiene las imágenes del examen"
          },
          "pair:rtg-2026:s-ir:aula-05:i2:4": {
            "left": "Estudiante en simulación",
            "right": "Observa, anota e informa al equipo"
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces con esta información?",
        "help": "Pregúntate: ¿esta información es para que yo decida o para transmitirla?",
        "feedback": {
          "correct": "Exacto. La alergia previa y los medicamentos son datos de preparación. El equipo decide qué hacer con ellos.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces con esta información?",
        "context": "Durante la preparación simulada, la Sra. Marta dice que hace años tuvo urticaria tras un contraste y que hoy tomó su medicamento habitual. Esos campos del formulario siguen vacíos y la Profa. Lia está en la sala contigua.",
        "options": {
          "option:rtg-2026:s-ir:aula-05:i3:a": {
            "label": "Registrarla según pide el formulario y avisar al equipo",
            "explanation": "Exacto. La alergia previa y los medicamentos son datos de preparación. El equipo decide qué hacer con ellos."
          },
          "option:rtg-2026:s-ir:aula-05:i3:b": {
            "label": "Explicar que el contraste de hoy será distinto",
            "explanation": "Elegir el contraste no está en tu alcance y esa promesa no tiene base. Repasa tu función."
          },
          "option:rtg-2026:s-ir:aula-05:i3:c": {
            "label": "Decir que la urticaria es leve y no hace falta anotarla",
            "explanation": "El equipo perdería información importante. Revisa de nuevo qué se anota en el formulario."
          },
          "option:rtg-2026:s-ir:aula-05:i3:d": {
            "label": "Indicarle que suspenda el medicamento la próxima vez",
            "explanation": "Indicar sobre medicamentos corresponde a otro profesional. Repasa cuál es tu parte."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cuál es tu acción inmediata?",
        "help": "¿Quién necesita enterarse de esto primero?",
        "feedback": {
          "correct": "Exacto. No juzgas la gravedad ni manejas la reacción: te quedas con él, repites lo que dijo y el equipo se hace cargo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cuál es tu acción inmediata?",
        "context": "En un escenario simulado, el Sr. Jorge, paciente ficticio, acaba de recibir contraste de otro integrante del equipo. Dice que siente rara la garganta, le falta el aire y le empezó a picar el brazo. Estás junto a la mesa y los demás están en la sala de control.",
        "options": {
          "option:rtg-2026:s-ir:aula-05:i4:a": {
            "label": "Pedirle que respire hondo y esperar que pase",
            "explanation": "Esperar deja al equipo sin conocer un síntoma que necesita atender. Repasa qué hacer ante un síntoma nuevo."
          },
          "option:rtg-2026:s-ir:aula-05:i4:b": {
            "label": "Tomar un medicamento del carro de la sala",
            "explanation": "Elegir o administrar medicamentos no es tu función. El equipo maneja la reacción."
          },
          "option:rtg-2026:s-ir:aula-05:i4:c": {
            "label": "Quedarte con él y llamar al equipo de inmediato",
            "explanation": "Exacto. No juzgas la gravedad ni manejas la reacción: te quedas con él, repites lo que dijo y el equipo se hace cargo."
          },
          "option:rtg-2026:s-ir:aula-05:i4:d": {
            "label": "Anotarlo en el formulario e informarlo al final",
            "explanation": "Registrar importa, pero no antes de avisar. Revisa cuándo debe enterarse el equipo."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué respuesta sigue lo que estudiaste?",
        "help": "¿Tener prisa cambia a quién corresponde una tarea?",
        "feedback": {
          "correct": "Exacto. Cada tarea corresponde a quien el servicio autoriza según protocolo. Llevar el pedido a la supervisión cuida la seguridad.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué respuesta sigue lo que estudiaste?",
        "context": "Durante una práctica clínica supervisada, la sala está muy ocupada. Un compañero dice: \"Carga la jeringa e inyéctala por mí. Es el mismo contraste de ayer y luego confirmo con la supervisión\". Nunca se te asignó esa tarea en el servicio.",
        "options": {
          "option:rtg-2026:s-ir:aula-05:i5:a": {
            "label": "Cargarla, ya que es el mismo contraste",
            "explanation": "Repetir el contraste de ayer no te otorga esa función. Repasa los límites del estudiante."
          },
          "option:rtg-2026:s-ir:aula-05:i5:b": {
            "label": "Rechazarlo y llevar el pedido a la supervisión",
            "explanation": "Exacto. Cada tarea corresponde a quien el servicio autoriza según protocolo. Llevar el pedido a la supervisión cuida la seguridad."
          },
          "option:rtg-2026:s-ir:aula-05:i5:c": {
            "label": "Inyectar despacio para reducir el riesgo",
            "explanation": "Hacerlo despacio no cambia a quién corresponde la tarea. Revisa de nuevo el límite de la lección."
          },
          "option:rtg-2026:s-ir:aula-05:i5:d": {
            "label": "Reducir la dosis a la mitad e inyectarla",
            "explanation": "Cambiar la dosis no es decisión tuya. Repasa qué no hacen los estudiantes."
          }
        }
      },
      "step:rtg-2026:s-ir:aula-05:fecho": {
        "kind": "presentation",
        "title": "La información llega a quien decide",
        "body": "Ahora puedes recoger lo que informa el paciente en la preparación, explicar lo que dice la fuente sobre el contraste y llamar al equipo ante un síntoma nuevo. Elegir, administrar y manejar una reacción no forman parte de tu función.",
        "dialogue": {
          "lines": [
            {
              "text": "Cuando la sala está apurada, la mejor frase de estudiante es: esto no me corresponde hacerlo, voy a avisar a quien sí le toca."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-ir:aula-06": {
      "step:rtg-2026:s-ir:aula-06:abertura": {
        "kind": "presentation",
        "title": "Protocolos, posicionamiento y documentación",
        "body": "Ordena las fases de una lista de verificación de seguridad y detente ante una discrepancia de lateralidad sin corregir registros.",
        "dialogue": {
          "setting": "Sala de control, escenario simulado",
          "lines": [
            {
              "text": "El formulario ya vino lleno. ¿Podemos avanzar? Todo está escrito aquí; leerlo en voz alta parece una pérdida de tiempo."
            },
            {
              "text": "Conozco a mucha gente con experiencia que pensó eso en un día agitado. Leerlo toma poco. El problema es el día en que nadie lo lee."
            },
            {
              "text": "De acuerdo. Si los documentos dicen cosas distintas, ¿quién debe notarlo? ¿Y quién lo resuelve?"
            }
          ]
        }
      },
      "step:rtg-2026:s-ir:aula-06:conceito": {
        "kind": "presentation",
        "title": "La pausa que protege",
        "body": "La lista de verificación del Royal College of Radiologists tiene tres fases: entrada, pausa y salida. Cada paso toma menos de un minuto; un participante la lee y el equipo no avanza hasta resolver cada punto. La jornada abre con una reunión previa y cierra con una revisión final. Cada servicio adapta su lista. Los protocolos se documentan, se revisan y los conoce todo el equipo, y los procedimientos se registran. La posición en la mesa y el lado del paciente vienen de la solicitud y el protocolo: tú verificas, no decides. Discrepancia: detente, describe e informa al equipo. No fotografíes la pantalla: las fotos exponen datos.",
        "keyPoints": [
          "Entrada, pausa y salida: no se avanza con un punto abierto.",
          "El lado siempre es el lado del paciente, según consta en la solicitud.",
          "No corriges registros por tu cuenta."
        ]
      },
      "interaction:rtg-2026:s-ir:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección sobre el mapa vascular leíste que la aorta abdominal está a la izquierda de la columna. ¿La izquierda de quién?",
        "help": "¿Cuál es la única referencia que no cambia de lugar en la sala?",
        "feedback": {
          "correct": "Exacto. El lado siempre es el del paciente, y el mismo cuidado vale para la solicitud y el formulario.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección sobre el mapa vascular leíste que la aorta abdominal está a la izquierda de la columna. ¿La izquierda de quién?",
        "options": {
          "option:rtg-2026:s-ir:aula-06:i1:a": {
            "label": "Del paciente",
            "explanation": "Exacto. El lado siempre es el del paciente, y el mismo cuidado vale para la solicitud y el formulario."
          },
          "option:rtg-2026:s-ir:aula-06:i1:b": {
            "label": "De quien mira el monitor",
            "explanation": "Quien mira la pantalla puede estar en cualquier posición. Repasa el lado de quién usó la lección."
          },
          "option:rtg-2026:s-ir:aula-06:i1:c": {
            "label": "Del médico junto a la mesa",
            "explanation": "La posición del médico cambia según el caso. Revisa de nuevo la referencia usada."
          },
          "option:rtg-2026:s-ir:aula-06:i1:d": {
            "label": "De la mesa de examen",
            "explanation": "La mesa no tiene lado anatómico. Repasa a quién pertenecen derecha e izquierda."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: En el orden enseñado en esta lección, organiza los momentos de la lista de verificación de seguridad de la fuente.",
        "help": "Separa primero lo que ocurre una vez al día de lo que ocurre con cada paciente.",
        "feedback": {
          "correct": "Exacto. La reunión previa abre el día, las tres fases acompañan a cada paciente y la revisión final cierra el aprendizaje.",
          "incorrect": "Repasa el concepto. Las tres fases ocurren con cada paciente; los otros dos momentos abarcan toda la jornada."
        },
        "prompt": "En el orden enseñado en esta lección, organiza los momentos de la lista de verificación de seguridad de la fuente.",
        "items": {
          "item:rtg-2026:s-ir:aula-06:i2:3": "Pausa",
          "item:rtg-2026:s-ir:aula-06:i2:1": "Reunión previa del equipo antes de la agenda del día",
          "item:rtg-2026:s-ir:aula-06:i2:4": "Salida",
          "item:rtg-2026:s-ir:aula-06:i2:2": "Entrada",
          "item:rtg-2026:s-ir:aula-06:i2:5": "Revisión final del equipo al cerrar la agenda"
        }
      },
      "interaction:rtg-2026:s-ir:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Al leer la lista de verificación simulada, un punto queda sin respuesta porque nadie conoce el dato. Según la fuente de la lección, ¿qué hace el equipo?",
        "help": "¿De qué sirve una pausa si nada cambia después de hacerla?",
        "feedback": {
          "correct": "Exacto. El equipo pasa a la fase siguiente solo cuando cada paso ha quedado resuelto.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Al leer la lista de verificación simulada, un punto queda sin respuesta porque nadie conoce el dato. Según la fuente de la lección, ¿qué hace el equipo?",
        "options": {
          "option:rtg-2026:s-ir:aula-06:i3:a": {
            "label": "Marca el punto como listo y avanza",
            "explanation": "Marcarlo sin respuesta oculta la duda. Revisa de nuevo qué dice la fuente sobre avanzar."
          },
          "option:rtg-2026:s-ir:aula-06:i3:b": {
            "label": "Deja el punto para después del procedimiento",
            "explanation": "La lista existe para responder antes de seguir. Repasa la regla."
          },
          "option:rtg-2026:s-ir:aula-06:i3:c": {
            "label": "No avanza hasta que quede resuelto",
            "explanation": "Exacto. El equipo pasa a la fase siguiente solo cuando cada paso ha quedado resuelto."
          },
          "option:rtg-2026:s-ir:aula-06:i3:d": {
            "label": "Elimina el punto de la lista",
            "explanation": "Adaptar la lista es un proceso del servicio, no un atajo en el momento. Repasa el concepto."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces en este punto?",
        "help": "¿Cuál de los dos es el correcto? ¿Puedes saberlo por tu cuenta?",
        "feedback": {
          "correct": "Exacto. Paciente correcto y sitio correcto son el primer estándar de la lista. Describes la discrepancia y el equipo la resuelve.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces en este punto?",
        "context": "Al preparar un escenario simulado, la solicitud de examen ficticia indica el lado derecho del paciente. El formulario de sala, llenado antes, indica el lado izquierdo del paciente. Todo lo demás coincide y el equipo está casi listo para empezar.",
        "options": {
          "option:rtg-2026:s-ir:aula-06:i4:a": {
            "label": "Cambiar el formulario para que coincida con la solicitud",
            "explanation": "Estarías corrigiendo un registro por tu cuenta sin saber qué documento es el correcto. Repasa quién lo resuelve."
          },
          "option:rtg-2026:s-ir:aula-06:i4:b": {
            "label": "Detenerte y mostrar ambos documentos al equipo",
            "explanation": "Exacto. Paciente correcto y sitio correcto son el primer estándar de la lista. Describes la discrepancia y el equipo la resuelve."
          },
          "option:rtg-2026:s-ir:aula-06:i4:c": {
            "label": "Preguntar al paciente y anotar su respuesta",
            "explanation": "Lo que dice el paciente ayuda al equipo, pero no salda la discrepancia. Revisa a quién llevarla."
          },
          "option:rtg-2026:s-ir:aula-06:i4:d": {
            "label": "Seguir la solicitud, pues es el documento del médico",
            "explanation": "Elegir entre documentos no es decisión tuya. Repasa la regla de detenerse."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué acción sigue lo que estudiaste?",
        "help": "¿Un atajo tuyo resuelve un problema del sistema?",
        "feedback": {
          "correct": "Exacto. No fotografíes la pantalla: la foto expone datos del paciente y el registro pertenece al sistema del servicio. El fallo va a quien responde por él.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué acción sigue lo que estudiaste?",
        "context": "Tras una práctica con maniquí, se cae el sistema de archivo de la simulación. Un compañero sugiere tomar una foto de la pantalla con el teléfono y adjuntarla al formulario para que no falte el registro, y dice que después nadie lo recordará.",
        "options": {
          "option:rtg-2026:s-ir:aula-06:i5:a": {
            "label": "Tomar la foto y borrarla tras adjuntarla",
            "explanation": "Borrarla después no deshace lo hecho y la foto ya expuso datos del paciente. Repasa qué dice la lección sobre fotografiar la pantalla."
          },
          "option:rtg-2026:s-ir:aula-06:i5:b": {
            "label": "Copiar los datos de la pantalla de memoria",
            "explanation": "Anotar de memoria introduce errores en el registro. Revisa de nuevo a quién llevar el problema."
          },
          "option:rtg-2026:s-ir:aula-06:i5:c": {
            "label": "Descartar la sesión y no registrar nada",
            "explanation": "Eso deja oculto el fallo. Repasa qué se informa al equipo."
          },
          "option:rtg-2026:s-ir:aula-06:i5:d": {
            "label": "No tomar la foto e informar el fallo al equipo",
            "explanation": "Exacto. No fotografíes la pantalla: la foto expone datos del paciente y el registro pertenece al sistema del servicio. El fallo va a quien responde por él."
          }
        }
      },
      "step:rtg-2026:s-ir:aula-06:fecho": {
        "kind": "presentation",
        "title": "Verificar sin corregir",
        "body": "Ahora puedes ordenar los momentos de la lista de verificación de seguridad, explicar por qué el equipo no avanza con un punto abierto y llevar al equipo cualquier discrepancia de lateralidad. Un registro solo cambia en manos de quien responde por él.",
        "dialogue": {
          "lines": [
            {
              "text": "Nota que no necesitas tener certeza antes de hablar. Solo di lo que viste: eso es lo que hace que la pausa funcione."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-ir:aula-07": {
      "step:rtg-2026:s-ir:aula-07:abertura": {
        "kind": "presentation",
        "title": "Procesamiento, calidad y optimización",
        "body": "Nombra los indicadores de dosis y recursos de optimización e informa una prueba fallida.",
        "dialogue": {
          "setting": "Sala de control, clase de control de calidad",
          "lines": [
            {
              "text": "En el panel de control aparece un número en Gy·cm². Si sube, ¿debo preocuparme? ¿Debo decir que está alto?"
            },
            {
              "text": "Buena pregunta. Antes de reaccionar ante cualquier número me pregunto dos cosas: ¿qué mide y quién responde por él?"
            },
            {
              "text": "Entonces pongámosle nombre. ¿Qué mide ese número y qué no puede decirte por sí solo?"
            }
          ]
        }
      },
      "step:rtg-2026:s-ir:aula-07:conceito": {
        "kind": "presentation",
        "title": "Leer, reconocer e informar",
        "body": "La optimización busca la menor exposición compatible con una imagen adecuada. El operador usa los recursos; tú los reconoces. La colimación reduce área irradiada y dispersión; la magnificación aumenta exposición y dispersión; la fluoroscopia pulsada usa menos cuadros y tiempo de haz activo; el modo de baja dosis usa menos radiación. En el panel: kerma en aire de referencia, acumulado en un punto fijo relativo al arco en C, y producto kerma-área (PKA o DAP), sumado en todo el haz, en Gy·cm². Ninguno mide directo la dosis pico en piel. Los lees y registras según pida el servicio. Si falla una prueba de constancia, detente e informa.",
        "keyPoints": [
          "Los indicadores son vocabulario y registro; la evaluación corresponde a quien responde por ella.",
          "Alarma de tiempo acumulado de fluoroscopia: avisa a quien dirige, no la reinicies.",
          "La colimación reduce área y dispersión; la magnificación aumenta la dispersión."
        ]
      },
      "interaction:rtg-2026:s-ir:aula-07:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección de imagen y equipo viste el dispositivo que hace sonar la alarma en la sala. ¿Qué acumula?",
        "help": "Piensa en qué está haciendo el tubo mientras corre el tiempo.",
        "feedback": {
          "correct": "Exacto. Acumula el tiempo de fluoroscopia. En esta lección nombrarás otros valores que muestra el equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección de imagen y equipo viste el dispositivo que hace sonar la alarma en la sala. ¿Qué acumula?",
        "options": {
          "option:rtg-2026:s-ir:aula-07:i1:a": {
            "label": "Tiempo de limpieza de la sala",
            "explanation": "Este dispositivo no registra la limpieza. Repasa cuándo suena la alarma."
          },
          "option:rtg-2026:s-ir:aula-07:i1:b": {
            "label": "Tiempo de fluoroscopia",
            "explanation": "Exacto. Acumula el tiempo de fluoroscopia. En esta lección nombrarás otros valores que muestra el equipo."
          },
          "option:rtg-2026:s-ir:aula-07:i1:c": {
            "label": "Tiempo de espera del paciente",
            "explanation": "El equipo no mide la espera. Revisa de nuevo qué indica la alarma."
          },
          "option:rtg-2026:s-ir:aula-07:i1:d": {
            "label": "Tiempo de recambio del dosímetro",
            "explanation": "El recambio del dosímetro sigue otra rutina definida por el servicio. Repasa el dispositivo de la lección."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-07:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada recurso, usado por el operador, con el efecto descrito en la fuente de la lección.",
        "help": "Busca el recurso que actúa al revés que los otros tres.",
        "feedback": {
          "correct": "Exacto. Tres recursos reducen la radiación y uno actúa en sentido contrario. El operador es quien los utiliza.",
          "incorrect": "Repasa la dirección de cada efecto. Un recurso aumenta la exposición y otros la reducen de distintas formas."
        },
        "prompt": "Relaciona cada recurso, usado por el operador, con el efecto descrito en la fuente de la lección.",
        "pairs": {
          "pair:rtg-2026:s-ir:aula-07:i2:1": {
            "left": "Colimación",
            "right": "Reduce el área irradiada y la dispersión"
          },
          "pair:rtg-2026:s-ir:aula-07:i2:2": {
            "left": "Magnificación",
            "right": "Aumenta la exposición del paciente y la dispersión"
          },
          "pair:rtg-2026:s-ir:aula-07:i2:3": {
            "left": "Fluoroscopia pulsada",
            "right": "Menos cuadros y menos tiempo de haz activo"
          },
          "pair:rtg-2026:s-ir:aula-07:i2:4": {
            "left": "Modo de baja dosis",
            "right": "Menos radiación al capturar imágenes"
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-07:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En clase, el panel muestra un valor en Gy·cm². Al completar tu ficha de estudio, ¿qué escribes que significa este término?",
        "help": "La unidad combina gray y área. ¿Qué magnitud reúne a ambos?",
        "feedback": {
          "correct": "Exacto. Es el producto kerma-área: combina el kerma en toda el área del haz sin indicar, por sí solo, la dosis pico en piel.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En clase, el panel muestra un valor en Gy·cm². Al completar tu ficha de estudio, ¿qué escribes que significa este término?",
        "options": {
          "option:rtg-2026:s-ir:aula-07:i3:a": {
            "label": "Kerma en aire sumado en todo el haz",
            "explanation": "Exacto. Es el producto kerma-área: combina el kerma en toda el área del haz sin indicar, por sí solo, la dosis pico en piel."
          },
          "option:rtg-2026:s-ir:aula-07:i3:b": {
            "label": "Tiempo acumulado de fluoroscopia del examen",
            "explanation": "El tiempo se muestra en minutos. Revisa de nuevo qué revela la unidad Gy·cm²."
          },
          "option:rtg-2026:s-ir:aula-07:i3:c": {
            "label": "Dosis pico exacta en la piel",
            "explanation": "Ninguno de los dos indicadores mide eso de forma directa. Repasa el concepto."
          },
          "option:rtg-2026:s-ir:aula-07:i3:d": {
            "label": "Cantidad de cuadros por segundo",
            "explanation": "Los cuadros no usan esta unidad. Repasa los términos del panel."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-07:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cuál es la acción correcta para ti?",
        "help": "¿A quién corresponde decidir si el equipo se usa mañana?",
        "feedback": {
          "correct": "Exacto. Una prueba fallida se informa. Si la medición queda fuera de tolerancia, quien responde por el servicio decide si sigue en uso o se suspende.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cuál es la acción correcta para ti?",
        "context": "En una clase de control de calidad, la imagen periódica del objeto de prueba, tomada con la misma técnica que la imagen de referencia, se ve claramente peor que la referencia. Un compañero dice que es el monitor, que el equipo funciona bien y que mañana hay procedimientos programados.",
        "options": {
          "option:rtg-2026:s-ir:aula-07:i4:a": {
            "label": "Repetir con otra técnica hasta que mejore",
            "explanation": "Cambiar la técnica arruina la comparación con la referencia. Repasa cómo se realiza la prueba."
          },
          "option:rtg-2026:s-ir:aula-07:i4:b": {
            "label": "Guardar la imagen antigua en lugar de la nueva",
            "explanation": "Cambiar imágenes falsifica el registro de prueba. El registro queda tal como salió; repasa a quién informar."
          },
          "option:rtg-2026:s-ir:aula-07:i4:c": {
            "label": "Darla por aprobada, ya que la sala funciona",
            "explanation": "La decisión sobre el uso no es tuya ni de tu compañero. Revisa qué hacer ante la diferencia."
          },
          "option:rtg-2026:s-ir:aula-07:i4:d": {
            "label": "Detener la prueba e informar lo visto a la supervisión",
            "explanation": "Exacto. Una prueba fallida se informa. Si la medición queda fuera de tolerancia, quien responde por el servicio decide si sigue en uso o se suspende."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-07:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces en este punto?",
        "help": "¿La atención de quién intenta llamar esta alarma?",
        "feedback": {
          "correct": "Exacto. La alarma señala el fin del tiempo prefijado y quien dirige el procedimiento responde por ella.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces en este punto?",
        "context": "Durante una demostración supervisada con un simulador comienza a sonar una alarma sonora en la sala. Recuerdas que el equipo tiene un temporizador acumulado de fluoroscopia. La supervisora está de espaldas conversando con un grupo y hay un botón de reinicio cerca de ti.",
        "options": {
          "option:rtg-2026:s-ir:aula-07:i5:a": {
            "label": "Pulsar el botón para silenciar la alarma",
            "explanation": "Reiniciar el temporizador es una tarea operativa. Repasa a quién corresponde ese control."
          },
          "option:rtg-2026:s-ir:aula-07:i5:b": {
            "label": "Esperar a que la alarma se apague sola",
            "explanation": "Esperar no alerta a quien dirige el procedimiento. Repasa qué exige la alarma de ti."
          },
          "option:rtg-2026:s-ir:aula-07:i5:c": {
            "label": "Avisar a la supervisora sobre la alarma",
            "explanation": "Exacto. La alarma señala el fin del tiempo prefijado y quien dirige el procedimiento responde por ella."
          },
          "option:rtg-2026:s-ir:aula-07:i5:d": {
            "label": "Salir de la sala sin avisar a nadie",
            "explanation": "Salir no informa a quien está a cargo. Repasa qué te pide hacer la alarma."
          }
        }
      },
      "step:rtg-2026:s-ir:aula-07:fecho": {
        "kind": "presentation",
        "title": "Reconocer e informar",
        "body": "Ahora puedes explicar los dos indicadores de dosis del panel, reconocer los recursos de optimización e informar una prueba que no coincide. Evaluar la dosis del paciente y decidir sobre el equipo corresponde a quien responde por ello.",
        "dialogue": {
          "lines": [
            {
              "text": "Un número en el panel no es un susto: es un dato para registrar bien. Y una prueba mala se informa, incluso con la agenda llena."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-ir:aula-08": {
      "step:rtg-2026:s-ir:aula-08:abertura": {
        "kind": "presentation",
        "title": "Apoyo técnico integrado",
        "body": "Prepara y verifica un escenario simulado en cinco pasos y detente ante cualquier discrepancia.",
        "dialogue": {
          "setting": "Sala de simulación, antes del escenario final",
          "lines": [
            {
              "text": "Hoy ustedes preparan la sala de simulación. Yo observaré. No les recordaré nada, y el maniquí tampoco."
            },
            {
              "text": "Uy. Solicitud, sala, delantal, lista... ¿Por dónde empiezo? Siento que voy a olvidar algo."
            },
            {
              "text": "Buena pregunta. Si encuentras un problema en el segundo paso, ¿qué pasa con los pasos que siguen?"
            }
          ]
        }
      },
      "step:rtg-2026:s-ir:aula-08:conceito": {
        "kind": "presentation",
        "title": "Cinco pasos y un freno",
        "body": "En este escenario simulado, sigue cinco pasos en el orden enseñado aquí. Primero, verifica la solicitud y el formulario: paciente, sitio y lado. Luego, la sala y los insumos: señalización, lista y fechas de vencimiento. Después tu protección: equipo de protección y dosímetro. Durante la pausa, sigue la lista y avisa si algún punto queda abierto. Al final, registra lo que pide el servicio. Cualquier discrepancia frena la secuencia: detente, descríbela e informa al equipo. La simulación entrena tu observación y comunicación. No autoriza a realizar actos invasivos, operar fluoroscopia a solas, elegir técnica ni corregir registros por tu cuenta.",
        "keyPoints": [
          "Solicitud, sala, protección, pausa y registro: el orden de este escenario.",
          "Una discrepancia detiene la secuencia.",
          "La simulación no demuestra que puedas realizar tareas por tu cuenta."
        ]
      },
      "interaction:rtg-2026:s-ir:aula-08:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección de protocolos viste las fases de la lista de verificación para cada paciente. ¿Qué opción enumera las tres en orden?",
        "help": "Piensa en lo que ocurre con cada paciente a lo largo del procedimiento.",
        "feedback": {
          "correct": "Exacto. Esa es la secuencia de la fuente. Cada servicio adapta la suya, y hoy forma parte de tu escenario.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección de protocolos viste las fases de la lista de verificación para cada paciente. ¿Qué opción enumera las tres en orden?",
        "options": {
          "option:rtg-2026:s-ir:aula-08:i1:a": {
            "label": "Salida, entrada y pausa",
            "explanation": "La salida no abre la secuencia. Repasa el orden de la lección de protocolos."
          },
          "option:rtg-2026:s-ir:aula-08:i1:b": {
            "label": "Pausa, salida y entrada",
            "explanation": "La entrada no va al final. Revisa de nuevo la secuencia."
          },
          "option:rtg-2026:s-ir:aula-08:i1:c": {
            "label": "Entrada, pausa y salida",
            "explanation": "Exacto. Esa es la secuencia de la fuente. Cada servicio adapta la suya, y hoy forma parte de tu escenario."
          },
          "option:rtg-2026:s-ir:aula-08:i1:d": {
            "label": "Entrada, salida y pausa",
            "explanation": "La pausa no viene después de la salida. Repasa el orden."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-08:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: En el orden enseñado en esta lección, organiza los pasos para preparar y verificar el escenario simulado.",
        "help": "Sin saber quién es el paciente, ¿tiene sentido preparar la sala?",
        "feedback": {
          "correct": "Exacto. De la solicitud al registro, con un freno en cualquier paso donde algo no coincida.",
          "incorrect": "Repasa el concepto. Primero los documentos, luego el entorno, después tú, luego el equipo y al final el registro."
        },
        "prompt": "En el orden enseñado en esta lección, organiza los pasos para preparar y verificar el escenario simulado.",
        "items": {
          "item:rtg-2026:s-ir:aula-08:i2:2": "Verificar sala e insumos: señalización, lista y fechas de vencimiento",
          "item:rtg-2026:s-ir:aula-08:i2:4": "Seguir la pausa y avisar si un punto queda abierto",
          "item:rtg-2026:s-ir:aula-08:i2:1": "Verificar solicitud y formulario: paciente, sitio y lado",
          "item:rtg-2026:s-ir:aula-08:i2:3": "Verificar tu propia protección y dosímetro",
          "item:rtg-2026:s-ir:aula-08:i2:5": "Registrar lo que pide el servicio"
        }
      },
      "interaction:rtg-2026:s-ir:aula-08:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada elemento del escenario con el lugar donde lo verificas.",
        "help": "Empieza por lo que está escrito en un documento médico.",
        "feedback": {
          "correct": "Exacto. Cada verificación tiene su lugar propio, así no dependes solo de la memoria.",
          "incorrect": "Repasa las lecciones anteriores. Cada elemento tiene su documento o señal correspondiente."
        },
        "prompt": "Relaciona cada elemento del escenario con el lugar donde lo verificas.",
        "pairs": {
          "pair:rtg-2026:s-ir:aula-08:i3:1": {
            "left": "Paciente, sitio y lado",
            "right": "Solicitud y formulario del escenario"
          },
          "pair:rtg-2026:s-ir:aula-08:i3:2": {
            "left": "Acceso a la sala",
            "right": "Luz de aviso y señalización en la puerta"
          },
          "pair:rtg-2026:s-ir:aula-08:i3:3": {
            "left": "Delantal y protector de tiroides",
            "right": "Registro de inspección de integridad"
          },
          "pair:rtg-2026:s-ir:aula-08:i3:4": {
            "left": "Indicadores de tiempo y dosis",
            "right": "Panel de control del equipo"
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-08:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces en este punto?",
        "help": "¿De qué sirve la pausa si nadie puede hablar durante ella?",
        "feedback": {
          "correct": "Exacto. Dices lo que viste y el equipo verifica. La pausa solo protege cuando alguien alza la voz.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces en este punto?",
        "context": "En el escenario final, durante la pausa, nadie confirma el lado del paciente. Caio, actuando como compañero, dice: \"Vamos, ya hicimos este caso diez veces y todos tenemos prisa\". Notaste que el punto sigue abierto, pero eres el estudiante más nuevo del grupo.",
        "options": {
          "option:rtg-2026:s-ir:aula-08:i4:a": {
            "label": "Confirmar en voz alta el lado que crees correcto",
            "explanation": "Confirmar por suposición hace parecer resuelto algo que no lo está. Repasa cómo funciona la pausa."
          },
          "option:rtg-2026:s-ir:aula-08:i4:b": {
            "label": "Guardar silencio, pues quienes tienen experiencia saben",
            "explanation": "La fuente de la lista valora a quien habla, sea quien sea. Revisa de nuevo qué hacer con un punto abierto."
          },
          "option:rtg-2026:s-ir:aula-08:i4:c": {
            "label": "Marcar el punto en el formulario para no retrasar",
            "explanation": "Marcarlo sin verificar altera el registro y deja la duda abierta. Repasa la regla."
          },
          "option:rtg-2026:s-ir:aula-08:i4:d": {
            "label": "Decir que el lado sigue abierto y pedir verificación",
            "explanation": "Exacto. Dices lo que viste y el equipo verifica. La pausa solo protege cuando alguien alza la voz."
          }
        }
      },
      "interaction:rtg-2026:s-ir:aula-08:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cuál es el razonamiento correcto?",
        "help": "¿Quién define el protocolo de un servicio?",
        "feedback": {
          "correct": "Exacto. Las listas pueden adaptarse localmente y el equipo debe seguir los protocolos propios del servicio.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cuál es el razonamiento correcto?",
        "context": "En tu primer día en otro servicio notas que su lista de verificación de seguridad tiene puntos y nombres de fases distintos a los que estudiaste. Un compañero que también es nuevo quiere usar la lista que aprendieron en clase para no confundir al equipo.",
        "options": {
          "option:rtg-2026:s-ir:aula-08:i5:a": {
            "label": "Seguir su protocolo y consultar tus dudas",
            "explanation": "Exacto. Las listas pueden adaptarse localmente y el equipo debe seguir los protocolos propios del servicio."
          },
          "option:rtg-2026:s-ir:aula-08:i5:b": {
            "label": "Usar la de clase, pues es más completa",
            "explanation": "Cambiarla por tu cuenta te descoordina del equipo. Repasa de quién es el protocolo."
          },
          "option:rtg-2026:s-ir:aula-08:i5:c": {
            "label": "Corregir la lista del servicio antes de empezar",
            "explanation": "Modificar un documento del servicio no es tu función. Revisa de nuevo cómo se adapta una lista."
          },
          "option:rtg-2026:s-ir:aula-08:i5:d": {
            "label": "Ignorar las listas, pues todas son distintas",
            "explanation": "Las diferencias entre listas no reducen su valor. Repasa para qué sirve la verificación."
          }
        }
      },
      "step:rtg-2026:s-ir:aula-08:fecho": {
        "kind": "presentation",
        "title": "Preparar, verificar y escalar",
        "body": "Ahora puedes preparar y verificar un escenario simulado en cinco pasos, reconocer discrepancias y llevarlas al equipo. La práctica entrena tu observación y comunicación sin demostrar que puedas realizar procedimientos invasivos ni operar equipos por tu cuenta.",
        "dialogue": {
          "lines": [
            {
              "text": "Fue un buen escenario. Ante la duda te detuviste y hablaste, y eso es lo que vine a observar."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:s-ir:aula-01:c1": {
      "prompt": "Hacia el muslo, ¿como qué arteria continúa la arteria ilíaca externa?",
      "options": {
        "option:rtg-2026:s-ir:aula-01:c1:a": "Arteria braquial",
        "option:rtg-2026:s-ir:aula-01:c1:b": "Arteria radial",
        "option:rtg-2026:s-ir:aula-01:c1:c": "Arteria femoral",
        "option:rtg-2026:s-ir:aula-01:c1:d": "Arteria axilar"
      },
      "feedback": {
        "correct": "Exacto. Al atravesar la pared corporal, la ilíaca externa se convierte en la arteria femoral.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-ir:aula-01:c2": {
      "prompt": "Según la lección, ¿a qué nivel aproximado se divide la aorta en las arterias ilíacas comunes?",
      "options": {
        "option:rtg-2026:s-ir:aula-01:c2:a": "Cerca de la vértebra L4",
        "option:rtg-2026:s-ir:aula-01:c2:b": "Justo después del arco aórtico",
        "option:rtg-2026:s-ir:aula-01:c2:c": "Junto al ligamento inguinal",
        "option:rtg-2026:s-ir:aula-01:c2:d": "Al cruzar el diafragma"
      },
      "feedback": {
        "correct": "Exacto. Cerca de L4, la aorta abdominal termina y se divide en dos arterias ilíacas comunes.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-ir:aula-02:c1": {
      "prompt": "Durante la angiografía, el equipo quiere grabar la secuencia con una tasa de dosis mayor que la fluoroscopia. Según la lección, ¿qué modo hace esto?",
      "options": {
        "option:rtg-2026:s-ir:aula-02:c1:a": "Modo de ajuste de altura de la mesa",
        "option:rtg-2026:s-ir:aula-02:c1:b": "Modo de espera del monitor de video",
        "option:rtg-2026:s-ir:aula-02:c1:c": "Modo de traslado del equipo por la sala",
        "option:rtg-2026:s-ir:aula-02:c1:d": "Modo de adquisición de imágenes"
      },
      "feedback": {
        "correct": "Exacto. El modo de adquisición de imágenes graba la secuencia con mayor tasa de dosis que la fluoroscopia.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-ir:aula-02:c2": {
      "prompt": "Durante una demostración de fluoroscopia suena una alarma sonora en la sala. Según la fuente de la lección, ¿qué indica esta alarma?",
      "options": {
        "option:rtg-2026:s-ir:aula-02:c2:a": "Fallo del sistema de imagen",
        "option:rtg-2026:s-ir:aula-02:c2:b": "Fin del intervalo prefijado",
        "option:rtg-2026:s-ir:aula-02:c2:c": "Ingreso de alguien a la sala",
        "option:rtg-2026:s-ir:aula-02:c2:d": "Contraste por agotarse"
      },
      "feedback": {
        "correct": "Exacto. El temporizador acumula el tiempo de fluoroscopia y avisa cuando termina el intervalo prefijado.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-ir:aula-03:c1": {
      "prompt": "La lista del escenario menciona un elemento que entra plegado en un catéter y luego se expande contra la pared del vaso. ¿Qué elemento es?",
      "options": {
        "option:rtg-2026:s-ir:aula-03:c1:a": "El stent",
        "option:rtg-2026:s-ir:aula-03:c1:b": "El introductor",
        "option:rtg-2026:s-ir:aula-03:c1:c": "La guía",
        "option:rtg-2026:s-ir:aula-03:c1:d": "La mampara"
      },
      "feedback": {
        "correct": "Exacto. El stent es una malla que llega plegada y luego se expande.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-ir:aula-03:c2": {
      "prompt": "Según la lección, ¿cuál de estos dispositivos de la sala protege los ojos y la tiroides del equipo sin bloquear la vista del paciente?",
      "options": {
        "option:rtg-2026:s-ir:aula-03:c2:a": "Monitor de signos vitales",
        "option:rtg-2026:s-ir:aula-03:c2:b": "Cortina de tela común",
        "option:rtg-2026:s-ir:aula-03:c2:c": "Mampara suspendida del techo",
        "option:rtg-2026:s-ir:aula-03:c2:d": "Mesa con el paciente acostado"
      },
      "feedback": {
        "correct": "Exacto. La mampara suspendida del techo protege los ojos y la tiroides mientras mantiene a la vista al paciente.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-ir:aula-04:c1": {
      "prompt": "Según la fuente de la lección, ¿cómo confirma periódicamente el servicio que un delantal plomado sigue protegiendo?",
      "options": {
        "option:rtg-2026:s-ir:aula-04:c1:a": "Por el color y la antigüedad de la tela",
        "option:rtg-2026:s-ir:aula-04:c1:b": "Mediante evaluación periódica por imagen",
        "option:rtg-2026:s-ir:aula-04:c1:c": "Solo cuando aparece un desgarro visible",
        "option:rtg-2026:s-ir:aula-04:c1:d": "Preguntando a quien lo usó en el turno"
      },
      "feedback": {
        "correct": "Exacto. Las verificaciones periódicas con fluoroscopia o radiografía confirman la integridad del blindaje.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-ir:aula-04:c2": {
      "prompt": "En un escenario simulado, un compañero informa una sospecha de exposición accidental. ¿Cuál es la acción correcta?",
      "options": {
        "option:rtg-2026:s-ir:aula-04:c2:a": "Esperar el recambio habitual del dosímetro",
        "option:rtg-2026:s-ir:aula-04:c2:b": "Entregar el dosímetro a otro integrante",
        "option:rtg-2026:s-ir:aula-04:c2:c": "Reiniciar el dosímetro dentro de la sala",
        "option:rtg-2026:s-ir:aula-04:c2:d": "Avisar al responsable de protección radiológica"
      },
      "feedback": {
        "correct": "Exacto. La sospecha se informa de inmediato para que el responsable de protección radiológica investigue y defina los pasos, incluida la lectura.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-ir:aula-05:c1": {
      "prompt": "En un grupo de estudio, Duda pregunta qué sensación cita la fuente de la lección al recibir contraste yodado. ¿Qué respondes?",
      "options": {
        "option:rtg-2026:s-ir:aula-05:c1:a": "Somnolencia durante varios días",
        "option:rtg-2026:s-ir:aula-05:c1:b": "Frío intenso en todo el cuerpo",
        "option:rtg-2026:s-ir:aula-05:c1:c": "Calor y sabor metálico",
        "option:rtg-2026:s-ir:aula-05:c1:d": "Pérdida temporal de la visión"
      },
      "feedback": {
        "correct": "Exacto. La fuente cita calor y sabor metálico por unos minutos. Si aparece otro síntoma, llama al equipo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-ir:aula-05:c2": {
      "prompt": "¿Qué conjunto incluye lo que RadiologyInfo pide al paciente informar durante la preparación para un examen con contraste?",
      "options": {
        "option:rtg-2026:s-ir:aula-05:c2:a": "Medicamentos, alergias, enfermedades y posible embarazo",
        "option:rtg-2026:s-ir:aula-05:c2:b": "Ocupación, dirección, seguro médico, peso y estatura",
        "option:rtg-2026:s-ir:aula-05:c2:c": "Solo alergias alimentarias y nada más",
        "option:rtg-2026:s-ir:aula-05:c2:d": "Solo el resultado del último examen de imagen"
      },
      "feedback": {
        "correct": "Exacto. Esta información ayuda al equipo a preparar el procedimiento de manera segura.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-ir:aula-06:c1": {
      "prompt": "Al verificar el formulario simulado notas que el nombre está escrito distinto a la solicitud. ¿Qué haces?",
      "options": {
        "option:rtg-2026:s-ir:aula-06:c1:a": "Corregir el nombre en el formulario para ahorrar tiempo",
        "option:rtg-2026:s-ir:aula-06:c1:b": "Asumir que es un error de escritura y seguir",
        "option:rtg-2026:s-ir:aula-06:c1:c": "Tachar ambos nombres y dejarlo en blanco",
        "option:rtg-2026:s-ir:aula-06:c1:d": "Detenerte y describir la diferencia al equipo"
      },
      "feedback": {
        "correct": "Exacto. Una discrepancia de identidad va al equipo y el registro queda como está hasta que quien responde lo resuelva.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-ir:aula-06:c2": {
      "prompt": "Según la fuente de la lección, ¿cómo mantiene el servicio sus protocolos y procedimientos?",
      "options": {
        "option:rtg-2026:s-ir:aula-06:c2:a": "Guardados por la jefatura, bajo estricta reserva",
        "option:rtg-2026:s-ir:aula-06:c2:b": "Documentados y revisados periódicamente",
        "option:rtg-2026:s-ir:aula-06:c2:c": "Acordados solo de palabra entre compañeros",
        "option:rtg-2026:s-ir:aula-06:c2:d": "Escritos solo en el idioma del fabricante"
      },
      "feedback": {
        "correct": "Exacto. Documentar y revisar mantiene vigente el protocolo, y el equipo debe conocerlo para seguirlo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-ir:aula-07:c1": {
      "prompt": "¿Dónde se acumula el kerma en aire de referencia que muestra el panel?",
      "options": {
        "option:rtg-2026:s-ir:aula-07:c1:a": "En un punto fijo relativo al arco en C",
        "option:rtg-2026:s-ir:aula-07:c1:b": "En la piel del paciente, en el punto pico",
        "option:rtg-2026:s-ir:aula-07:c1:c": "En el dosímetro del operador",
        "option:rtg-2026:s-ir:aula-07:c1:d": "En la mesa, justo debajo del paciente"
      },
      "feedback": {
        "correct": "Exacto. El punto de referencia se define por la geometría del arco en C, no por el cuerpo del paciente.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-ir:aula-07:c2": {
      "prompt": "Al terminar el escenario simulado, el panel muestra kerma en aire de referencia y producto kerma-área. ¿Cuál es tu parte?",
      "options": {
        "option:rtg-2026:s-ir:aula-07:c2:a": "Calcular la dosis máxima en la piel",
        "option:rtg-2026:s-ir:aula-07:c2:b": "Decirle al paciente si fue seguro",
        "option:rtg-2026:s-ir:aula-07:c2:c": "Registrarlos según pide el servicio",
        "option:rtg-2026:s-ir:aula-07:c2:d": "Redondearlos hacia abajo"
      },
      "feedback": {
        "correct": "Exacto. Los lees y registras como se solicita, y la evaluación queda en manos de quien responde.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-ir:aula-08:c1": {
      "prompt": "Al preparar el escenario simulado, ¿cuál de estos hallazgos exige detener la secuencia e informar al equipo?",
      "options": {
        "option:rtg-2026:s-ir:aula-08:c1:a": "El panel del simulador está encendido",
        "option:rtg-2026:s-ir:aula-08:c1:b": "El nombre en el formulario difiere de la solicitud",
        "option:rtg-2026:s-ir:aula-08:c1:c": "La lista tiene más de cinco puntos",
        "option:rtg-2026:s-ir:aula-08:c1:d": "El delantal está en el perchero del sector"
      },
      "feedback": {
        "correct": "Exacto. Una discrepancia de identidad detiene la secuencia y va al equipo, dejando los documentos tal como están.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-ir:aula-08:c2": {
      "prompt": "Al cerrar la unidad, un compañero dice que tras este escenario ya podrá realizar una punción vascular por su cuenta en la práctica. ¿Cómo respondes según la lección?",
      "options": {
        "option:rtg-2026:s-ir:aula-08:c2:a": "Sí, si salió bien en el maniquí",
        "option:rtg-2026:s-ir:aula-08:c2:b": "Sí, si hay un compañero en la sala",
        "option:rtg-2026:s-ir:aula-08:c2:c": "Sí, siempre que registre todo",
        "option:rtg-2026:s-ir:aula-08:c2:d": "No: la simulación no autoriza eso"
      },
      "feedback": {
        "correct": "Exacto. La simulación entrena tu observación y comunicación; el acto invasivo corresponde a quien está habilitado para ello.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:s-ir:aula-01": {
      "hook": "Completa la idea: en el miembro superior, el recorrido va de la subclavia a la axilar y luego a la braquial, que se divide en...",
      "guided": {
        "prompt": "¿En qué arterias se divide la arteria braquial?",
        "options": {
          "option:rtg-2026:s-ir:aula-01:rg:a": "Axilar y subclavia",
          "option:rtg-2026:s-ir:aula-01:rg:b": "Radial y cubital",
          "option:rtg-2026:s-ir:aula-01:rg:c": "Femoral y poplítea",
          "option:rtg-2026:s-ir:aula-01:rg:d": "Ilíaca interna y externa"
        },
        "feedback": {
          "correct": "Exacto. La braquial se divide y continúa por el antebrazo como arterias radial y cubital.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En una sesión de estudio en grupo con el modelo, un compañero pregunta qué hueso relaciona la lección con la arteria femoral común. ¿Qué respondes?",
        "options": {
          "option:rtg-2026:s-ir:aula-01:rt:a": "La tibia, bajo la rodilla",
          "option:rtg-2026:s-ir:aula-01:rt:b": "La vértebra L4, detrás de la aorta",
          "option:rtg-2026:s-ir:aula-01:rt:c": "El radio, en el antebrazo",
          "option:rtg-2026:s-ir:aula-01:rt:d": "La cabeza femoral, en la ingle"
        },
        "feedback": {
          "correct": "Exacto. La lección señala que la femoral común puede comprimirse contra la cabeza femoral.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-ir:aula-02": {
      "hook": "Completa la idea: el equipo de fluoroscopia muestra el producto kerma-área, el kerma en aire de referencia acumulado y...",
      "guided": {
        "prompt": "Además del producto kerma-área y el kerma en aire de referencia acumulado, ¿qué muestra el equipo de fluoroscopia?",
        "options": {
          "option:rtg-2026:s-ir:aula-02:rg:a": "El peso y la estatura del paciente",
          "option:rtg-2026:s-ir:aula-02:rg:b": "La fecha de vencimiento del contraste",
          "option:rtg-2026:s-ir:aula-02:rg:c": "Tensión, corriente y tiempo",
          "option:rtg-2026:s-ir:aula-02:rg:d": "Temperatura y humedad de la sala"
        },
        "feedback": {
          "correct": "Exacto. Tensión, corriente y tiempo, junto con el producto kerma-área y el kerma acumulado, son lo que muestra el equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En una reunión de equipo, una enfermera explica al grupo qué recurso permite seguir en vivo el avance del catéter. ¿Cuál es?",
        "options": {
          "option:rtg-2026:s-ir:aula-02:rt:a": "La fluoroscopia, en video en vivo",
          "option:rtg-2026:s-ir:aula-02:rt:b": "Una imagen fija ya grabada",
          "option:rtg-2026:s-ir:aula-02:rt:c": "El informe del radiólogo",
          "option:rtg-2026:s-ir:aula-02:rt:d": "La luz de aviso en la puerta"
        },
        "feedback": {
          "correct": "Exacto. La fluoroscopia convierte los rayos X en video, y ese video guía el procedimiento.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-ir:aula-03": {
      "hook": "Completa la idea: el tubo colocado en la arteria de acceso, por ejemplo en la femoral, se llama...",
      "guided": {
        "prompt": "¿Qué dispositivo es el tubo colocado en la arteria de acceso?",
        "options": {
          "option:rtg-2026:s-ir:aula-03:rg:a": "El stent de malla",
          "option:rtg-2026:s-ir:aula-03:rg:b": "El dispositivo de cierre",
          "option:rtg-2026:s-ir:aula-03:rg:c": "El delantal plomado",
          "option:rtg-2026:s-ir:aula-03:rg:d": "El introductor vascular"
        },
        "feedback": {
          "correct": "Exacto. El introductor es el tubo colocado en la arteria de acceso.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En una inspección simulada notas que la entrada de la sala no tiene ninguna señalización de zona controlada. ¿Qué regla de la lección se aplica a lo que describirás al equipo?",
        "options": {
          "option:rtg-2026:s-ir:aula-03:rt:a": "Es aceptable una sala sin aviso en la puerta",
          "option:rtg-2026:s-ir:aula-03:rt:b": "La entrada debe tener señalización clara",
          "option:rtg-2026:s-ir:aula-03:rt:c": "Basta con cerrar la puerta sin decir nada",
          "option:rtg-2026:s-ir:aula-03:rt:d": "Debes colocar un aviso por tu propia cuenta"
        },
        "feedback": {
          "correct": "Exacto. Describes lo que viste y el equipo lo resuelve. Colocar un aviso no es decisión tuya.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-ir:aula-04": {
      "hook": "Completa la idea: si tienes dudas sobre el campo estéril, la acción enseñada en la lección es...",
      "guided": {
        "prompt": "En la simulación, no sabes si tocaste el campo estéril. ¿Cuál es la acción correcta?",
        "options": {
          "option:rtg-2026:s-ir:aula-04:rg:a": "Acomodar el campo con cuidado",
          "option:rtg-2026:s-ir:aula-04:rg:b": "Observar si alguien lo notó",
          "option:rtg-2026:s-ir:aula-04:rg:c": "Detenerte y avisar al equipo",
          "option:rtg-2026:s-ir:aula-04:rg:d": "Lavarte las manos y continuar"
        },
        "feedback": {
          "correct": "Exacto. Te detienes e informas, y el equipo decide qué hacer con el campo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Al armar un kit de entrenamiento, un líquido sin identificar te salpica el antebrazo. La etiqueta es ilegible y nadie en el grupo sabe qué es. ¿Qué haces?",
        "options": {
          "option:rtg-2026:s-ir:aula-04:rt:a": "Detenerte e informarlo al equipo",
          "option:rtg-2026:s-ir:aula-04:rt:b": "Terminar el kit y revisar después",
          "option:rtg-2026:s-ir:aula-04:rt:c": "Desechar el frasco sin decir nada",
          "option:rtg-2026:s-ir:aula-04:rt:d": "Decidir por tu cuenta que es solo agua"
        },
        "feedback": {
          "correct": "Exacto. Ante sospecha de contaminación te detienes, no tocas nada y avisas al equipo; el protocolo del servicio define la limpieza.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-ir:aula-05": {
      "hook": "Completa la idea: después del contraste, cualquier síntoma nuevo que informe el paciente debe ir a...",
      "guided": {
        "prompt": "El paciente simulado informa picazón nueva tras el contraste. ¿Adónde va esta información?",
        "options": {
          "option:rtg-2026:s-ir:aula-05:rg:a": "Al final de tu informe de práctica",
          "option:rtg-2026:s-ir:aula-05:rg:b": "A tu propia decisión sobre el caso",
          "option:rtg-2026:s-ir:aula-05:rg:c": "Al familiar en la sala de espera",
          "option:rtg-2026:s-ir:aula-05:rg:d": "Al equipo, en ese mismo instante"
        },
        "feedback": {
          "correct": "Exacto. La información va de inmediato a quienes manejan la situación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En una llamada simulada, un paciente ficticio avisa en recepción que le apareció una erupción roja en la piel al día siguiente del examen con contraste. En recepción te preguntan qué decirle. ¿Qué haces?",
        "options": {
          "option:rtg-2026:s-ir:aula-05:rt:a": "Decir que es normal y puede esperar",
          "option:rtg-2026:s-ir:aula-05:rt:b": "Llevar el aviso al equipo para que oriente",
          "option:rtg-2026:s-ir:aula-05:rt:c": "Recomendar una pomada que te funcionó",
          "option:rtg-2026:s-ir:aula-05:rt:d": "Decir que no tiene relación con el contraste"
        },
        "feedback": {
          "correct": "Exacto. Una erupción cutánea puede aparecer horas o días después, y la orientación corresponde a quien responde en el equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-ir:aula-06": {
      "hook": "Completa la idea: para cada paciente, las tres fases de la lista de la fuente son entrada, pausa y...",
      "guided": {
        "prompt": "¿Cuál es la tercera fase de la lista de verificación de la fuente enseñada en esta lección?",
        "options": {
          "option:rtg-2026:s-ir:aula-06:rg:a": "Salida",
          "option:rtg-2026:s-ir:aula-06:rg:b": "Informe",
          "option:rtg-2026:s-ir:aula-06:rg:c": "Alta",
          "option:rtg-2026:s-ir:aula-06:rg:d": "Prueba"
        },
        "feedback": {
          "correct": "Exacto. Entrada, pausa y salida son las tres fases para cada paciente.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En otro servicio, durante una observación, un profesional de imagen recién incorporado pregunta quién puede leer en voz alta la lista de verificación. Según la fuente de la lección, ¿cuál es la respuesta?",
        "options": {
          "option:rtg-2026:s-ir:aula-06:rt:a": "Solo el médico que hace el procedimiento",
          "option:rtg-2026:s-ir:aula-06:rt:b": "Solo la jefatura presente en el servicio",
          "option:rtg-2026:s-ir:aula-06:rt:c": "Cualquier participante del procedimiento",
          "option:rtg-2026:s-ir:aula-06:rt:d": "Solo alguien que esté fuera de la sala"
        },
        "feedback": {
          "correct": "Exacto. Suele hacerlo el personal de enfermería de radiología, pero puede ser cualquiera que participe.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-ir:aula-07": {
      "hook": "Completa la idea: cuando el operador colima el haz, el área irradiada y la dispersión...",
      "guided": {
        "prompt": "Según la fuente de la lección, ¿qué hace la colimación con el área irradiada y la dispersión?",
        "options": {
          "option:rtg-2026:s-ir:aula-07:rg:a": "Aumenta ambas",
          "option:rtg-2026:s-ir:aula-07:rg:b": "Reduce ambas",
          "option:rtg-2026:s-ir:aula-07:rg:c": "No cambia ninguna",
          "option:rtg-2026:s-ir:aula-07:rg:d": "Solo aumenta el área"
        },
        "feedback": {
          "correct": "Exacto. Con menor área irradiada, hay menos dispersión.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En un grupo de estudio, un compañero dice: \"Con el producto kerma-área sé la dosis pico exacta en la piel\". ¿Qué respondes según la lección?",
        "options": {
          "option:rtg-2026:s-ir:aula-07:rt:a": "Tiene razón: es una medida directa",
          "option:rtg-2026:s-ir:aula-07:rt:b": "Tiene razón, pero solo en adultos",
          "option:rtg-2026:s-ir:aula-07:rt:c": "Se equivoca: solo mide el tiempo",
          "option:rtg-2026:s-ir:aula-07:rt:d": "Se equivoca: no mide la dosis pico"
        },
        "feedback": {
          "correct": "Exacto. La fuente indica que la dosis pico en piel no puede calcularse de forma directa desde este valor.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-ir:aula-08": {
      "hook": "Completa la idea: el primer paso del escenario es verificar la solicitud y el formulario, revisando paciente, sitio y...",
      "guided": {
        "prompt": "¿Qué falta en la verificación del primer paso: paciente, sitio y qué más?",
        "options": {
          "option:rtg-2026:s-ir:aula-08:rg:a": "Fabricante",
          "option:rtg-2026:s-ir:aula-08:rg:b": "Dosímetro",
          "option:rtg-2026:s-ir:aula-08:rg:c": "Lado",
          "option:rtg-2026:s-ir:aula-08:rg:d": "Horario"
        },
        "feedback": {
          "correct": "Exacto. Paciente, sitio y lado del paciente provienen de la solicitud y el formulario.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En una práctica con otro grupo, el delantal apartado para ti no tiene registro actualizado de inspección de integridad y presenta un desgarro cerca del cuello. ¿Qué haces?",
        "options": {
          "option:rtg-2026:s-ir:aula-08:rt:a": "No usarlo e informar los hallazgos al equipo",
          "option:rtg-2026:s-ir:aula-08:rt:b": "Usarlo igual, pues es solo entrenamiento",
          "option:rtg-2026:s-ir:aula-08:rt:c": "Pegar el desgarro con cinta y usarlo igual",
          "option:rtg-2026:s-ir:aula-08:rt:d": "Actualizar la fecha del registro con tu bolígrafo"
        },
        "feedback": {
          "correct": "Exacto. Preservas el hallazgo y lo llevas al equipo. Decidir qué ocurre con el delantal y cómo seguir no depende de ti.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
