// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M23_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m23",
  "unitId": "unit:rtg-2026:m23",
  "contentVersion": "rtg-2026-m23-v1",
  "locale": "es",
  "materialSha256": "d85f7853ce0a7abdb5d48e7a3b779349dc8c596dcddb58606ba42b6ea78f31f0",
  "presentation": {
    "title": "Lectura crítica de la imagen y análisis de rechazadas",
    "description": "Una rutina de lectura en radiografías reales de tórax, ejemplos de artefactos por objetos y del equipo, bancos de exposición y colimación, y el registro de causas de imágenes rechazadas.",
    "unitTitle": "Lectura crítica de la imagen y análisis de rechazadas",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Lectura crítica de la imagen y análisis de rechazadas."
    }
  },
  "activities": {
    "activity:rtg-2026:m23:aula-01": {
      "step:rtg-2026:m23:aula-01:abertura": {
        "kind": "presentation",
        "title": "Una rutina de lectura",
        "body": "Hoy seguirás el orden de revisión técnica en una radiografía de tórax y sabrás dónde mirar en cada paso.",
        "dialogue": {
          "setting": "Sala de lectura del laboratorio didáctico",
          "lines": [
            {
              "text": "La radiografía de tórax de hoy es una imagen real sin nombre ni número de paciente visibles. Sirve para entrenar la vista."
            },
            {
              "text": "Yo suelo ir directo a los pulmones porque llaman la atención primero. ¿Hay algún problema?"
            },
            {
              "text": "Así es fácil pasar por alto todo lo que está fuera de los pulmones. Por eso siempre revisamos en el mismo orden."
            },
            {
              "text": "¿Recuerdas el orden de verificación de la unidad anterior? Hoy se convierte en un recorrido visual sobre la radiografía."
            }
          ]
        }
      },
      "step:rtg-2026:m23:aula-01:conceito": {
        "kind": "presentation",
        "title": "Cinco pasos, siempre en el mismo orden",
        "body": "En la unidad anterior verificaste criterios en un orden fijo. Ahora ese orden guía tu vista sobre la radiografía: 1) identificación y marcador de lado en las esquinas; 2) cobertura: cuando aparece un borde claro de colimación, muestra hasta dónde llegó el haz, y la región solicitada debe caber completa; 3) posicionamiento y alineación; 4) nitidez, aspecto granulado y artefactos, marcas que no pertenecen al cuerpo, revisados en toda la imagen; 5) índice de exposición, que está en el sistema, fuera de la imagen. Esta lección usa una radiografía real; las próximas muestran artefactos del equipo en diagramas.",
        "keyPoints": [
          "El orden es fijo: no vayas directo a los pulmones.",
          "Cuando aparece un borde claro, muestra el límite del haz.",
          "Revisar la calidad técnica no es diagnosticar."
        ]
      },
      "interaction:rtg-2026:m23:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la unidad anterior, ¿qué hacías cuando un criterio técnico fallaba en una imagen de práctica?",
        "help": "Recuerda qué venía justo después de detectar un criterio que no se cumplía.",
        "feedback": {
          "correct": "Exacto: nombras el criterio que falló, describes lo que ves y lo llevas a supervisión.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la unidad anterior, ¿qué hacías cuando un criterio técnico fallaba en una imagen de práctica?",
        "options": {
          "option:rtg-2026:m23:aula-01:i1:a": {
            "label": "Repetías la imagen antes de avisar a alguien",
            "explanation": "Repetir implica una nueva exposición, y el equipo decide eso después de que describas el criterio."
          },
          "option:rtg-2026:m23:aula-01:i1:b": {
            "label": "Indicabas qué enfermedad sugería la imagen",
            "explanation": "Interpretar una imagen no es verificar la calidad técnica, y el estudiante nunca diagnostica."
          },
          "option:rtg-2026:m23:aula-01:i1:c": {
            "label": "Nombrabas el criterio y avisabas al equipo",
            "explanation": "Exacto: nombras el criterio que falló, describes lo que ves y lo llevas a supervisión."
          },
          "option:rtg-2026:m23:aula-01:i1:d": {
            "label": "Modificabas el registro del examen por tu cuenta",
            "explanation": "Cambiar registros por tu cuenta está fuera del rol estudiantil: lleva cualquier hallazgo a supervisión."
          }
        }
      },
      "interaction:rtg-2026:m23:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Etiqueta las partes de la radiografía de tórax emparejando cada ficha con su punto.",
        "help": "Empieza por lo que está en las esquinas antes de mirar la anatomía. Las letras junto a la L pertenecen a la pieza del marcador.",
        "feedback": {
          "correct": "Así es: la marca colocada para el examen y la anatomía ocupan lugares distintos en la radiografía. Las letras junto a la L forman parte de la misma pieza de plomo. Las fichas extra no aparecen aquí.",
          "incorrect": "Una o más fichas están en el punto equivocado. Separa la marca de la esquina de la anatomía; hay fichas sin punto. La tira con la L es el marcador: las letras junto a ella son de esa misma pieza de plomo, sin etiqueta de identificación aparte."
        },
        "prompt": "Etiqueta las partes de la radiografía de tórax emparejando cada ficha con su punto.",
        "points": {
          "point:rtg-2026:m23:aula-01:i2:1": "tira con letra y círculo en la esquina superior derecha",
          "point:rtg-2026:m23:aula-01:i2:2": "zona oscura entre las costillas a la izquierda de quien mira",
          "point:rtg-2026:m23:aula-01:i2:3": "curva clara que cierra la base a la izquierda de quien mira"
        },
        "labels": {
          "label:rtg-2026:m23:aula-01:i2:2": "Campo pulmonar",
          "label:rtg-2026:m23:aula-01:i2:3": "Diafragma",
          "label:rtg-2026:m23:aula-01:i2:4": "Etiqueta de identificación",
          "label:rtg-2026:m23:aula-01:i2:1": "Marcador de lado",
          "label:rtg-2026:m23:aula-01:i2:5": "Electrodo con cable"
        }
      },
      "interaction:rtg-2026:m23:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada paso de la rutina de lectura con el lugar donde lo verificas.",
        "help": "Para cada paso, pregúntate: ¿está dentro de la imagen, en su borde o en el sistema?",
        "feedback": {
          "correct": "Muy bien: cada paso tiene su propio punto para la vista, y el índice de exposición está fuera de la imagen.",
          "incorrect": "Repasa el concepto: las marcas van en las esquinas, la cobertura en los bordes, los artefactos en toda el área y el índice en el sistema."
        },
        "prompt": "Relaciona cada paso de la rutina de lectura con el lugar donde lo verificas.",
        "pairs": {
          "pair:rtg-2026:m23:aula-01:i3:1": {
            "left": "Identificación y marcador de lado",
            "right": "Marcas del examen colocadas en las esquinas superiores"
          },
          "pair:rtg-2026:m23:aula-01:i3:2": {
            "left": "Cobertura de la región solicitada",
            "right": "Bordes de la imagen y límites de la anatomía solicitada"
          },
          "pair:rtg-2026:m23:aula-01:i3:3": {
            "left": "Nitidez, aspecto granulado y artefactos",
            "right": "Toda el área, incluso fuera de los pulmones"
          },
          "pair:rtg-2026:m23:aula-01:i3:4": {
            "left": "Índice de exposición",
            "right": "El valor numérico en el sistema, fuera de la imagen"
          }
        }
      },
      "interaction:rtg-2026:m23:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre la lectura de una radiografía con la rutina.",
        "help": "Piensa en lo que verifica la rutina técnica y en lo que deja fuera.",
        "feedback": {
          "correct": "Separaste la revisión técnica de la imagen de la interpretación clínica.",
          "incorrect": "Vuelve a leer el concepto: la rutina verifica la calidad técnica, y el borde claro muestra el campo del haz, no anatomía."
        },
        "prompt": "Evalúa cada afirmación sobre la lectura de una radiografía con la rutina.",
        "statements": {
          "statement:rtg-2026:m23:aula-01:i4:1": {
            "text": "El orden de revisión es el mismo en toda imagen, aunque se vea bien.",
            "explanation": "Verdadero: la rutina evita que te fíes solo de la primera impresión."
          },
          "statement:rtg-2026:m23:aula-01:i4:2": {
            "text": "El borde claro alrededor de una imagen colimada forma parte del cuerpo del paciente.",
            "explanation": "Falso: ese borde claro es la zona no expuesta fuera del haz y muestra el campo usado."
          },
          "statement:rtg-2026:m23:aula-01:i4:3": {
            "text": "La radiografía de esta lección es real y no muestra nombre ni número de paciente.",
            "explanation": "Verdadero: es una radiografía real sin nombre ni número de identificación visibles."
          },
          "statement:rtg-2026:m23:aula-01:i4:4": {
            "text": "Seguir la rutina de lectura incluye indicar qué enfermedad sugiere la imagen.",
            "explanation": "Falso: la revisión técnica no es diagnóstico, y la interpretación corresponde a profesionales autorizados."
          }
        }
      },
      "interaction:rtg-2026:m23:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda abrió la radiografía y miró directo a los pulmones. Ayúdala a volver a la rutina.",
        "help": "Piensa en dónde comienza la rutina y quién decide qué hacer con una marca.",
        "feedback": {
          "correct": "Devolviste la revisión al orden fijo y dejaste las decisiones clínicas al equipo.",
          "incorrect": "Repasa: la rutina vuelve al primer paso, y cualquier marca inusual se describe y se lleva al equipo."
        },
        "prompt": "Duda abrió la radiografía y miró directo a los pulmones. Ayúdala a volver a la rutina.",
        "turns": {
          "turn:rtg-2026:m23:aula-01:i5:1": {
            "line": "Fui directo a los pulmones y me salté todo lo demás. ¿Por dónde vuelvo a empezar?",
            "options": {
              "option:rtg-2026:m23:aula-01:i5:1a": {
                "label": "Por identificación y marcador de lado, y sigue hasta el índice.",
                "reply": "Entendido, volveré al inicio de la lista y avanzaré paso a paso."
              },
              "option:rtg-2026:m23:aula-01:i5:1b": {
                "label": "Por lo que más llame la atención, ya que es lo más fácil de ver en pantalla.",
                "reply": "De acuerdo, seguiré con lo que llama mi atención primero y luego veré el resto."
              },
              "option:rtg-2026:m23:aula-01:i5:1c": {
                "label": "Por el diafragma, porque muestra la respiración, y deja el resto para después.",
                "reply": "Entendido, entonces empezaré revisando la respiración."
              }
            }
          },
          "turn:rtg-2026:m23:aula-01:i5:2": {
            "line": "¿Y qué le digo a Caio si veo algo inusual durante el paso de los artefactos?",
            "options": {
              "option:rtg-2026:m23:aula-01:i5:2a": {
                "label": "Borro la marca en el programa para que no estorbe en la pantalla.",
                "reply": "De acuerdo, la borraré para que la imagen quede limpia."
              },
              "option:rtg-2026:m23:aula-01:i5:2b": {
                "label": "Le digo qué afección probablemente tiene el paciente por esa marca.",
                "reply": "Mmm, pensé que Caio quería escuchar eso."
              },
              "option:rtg-2026:m23:aula-01:i5:2c": {
                "label": "Describe la marca y su ubicación, y llévala al equipo.",
                "reply": "Perfecto, la describiré con claridad y se la mostraré."
              }
            }
          }
        }
      },
      "step:rtg-2026:m23:aula-01:fecho": {
        "kind": "presentation",
        "title": "Lo que puedes hacer ahora",
        "body": "Puedes revisar una radiografía de tórax en el orden fijo de verificación, saber dónde mirar en cada paso y reconocer que un borde claro muestra el campo del haz. Describes lo que ves sin diagnosticar.",
        "dialogue": {
          "lines": [
            {
              "text": "Revisar siempre en el mismo orden evita que te saltes pasos. La prisa es lo que hace que se escapen detalles."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m23:aula-02": {
      "step:rtg-2026:m23:aula-02:abertura": {
        "kind": "presentation",
        "title": "Lo que no pertenece al paciente",
        "body": "Hoy identificarás un artefacto externo en una radiografía e indicarás qué corresponde a la preparación previa.",
        "dialogue": {
          "setting": "Sala de imagen, radiografía en pantalla",
          "lines": [
            {
              "text": "Hay una marca clara en la parte superior de esta radiografía. ¿Cómo sé qué pertenece al cuerpo?"
            },
            {
              "text": "Compara la forma y el trayecto de la marca con las estructuras anatómicas que ya estudiaste."
            },
            {
              "text": "Entonces la pregunta para cada marca es: ¿forma parte del paciente o vino de afuera?"
            }
          ]
        }
      },
      "step:rtg-2026:m23:aula-02:conceito": {
        "kind": "presentation",
        "title": "Marcas externas al cuerpo",
        "body": "Un artefacto es una marca en la imagen que no corresponde al cuerpo del paciente. Los objetos externos figuran entre los artefactos citados como causa de repetición. Las joyas, los elementos metálicos y la ropa que interfieren con la imagen se retiran antes de la exposición. Una trenza de cabello sobre el tórax puede imitar una sombra dentro del pulmón. Ante un cable adherido al paciente, como el de un electrodo, o cabello sobre el campo, descríbelo y avisa al equipo para que decida cómo manejarlo. En la radiografía, indica dónde está la marca y su origen probable.",
        "keyPoints": [
          "Artefacto: una marca que no pertenece al cuerpo.",
          "Joyas y ropa con metal se retiran antes de exponer.",
          "Cables o cabello sobre el campo: describe y avisa al equipo."
        ]
      },
      "interaction:rtg-2026:m23:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior, ¿qué paso de la rutina busca marcas que no pertenecen al cuerpo?",
        "help": "Recuerda en qué posición están los artefactos dentro de la secuencia de cinco pasos.",
        "feedback": {
          "correct": "Sí: el cuarto paso revisa toda la imagen en busca de cualquier marca que no pertenezca al cuerpo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior, ¿qué paso de la rutina busca marcas que no pertenecen al cuerpo?",
        "options": {
          "option:rtg-2026:m23:aula-02:i1:a": {
            "label": "Los artefactos, el cuarto paso",
            "explanation": "Sí: el cuarto paso revisa toda la imagen en busca de cualquier marca que no pertenezca al cuerpo."
          },
          "option:rtg-2026:m23:aula-02:i1:b": {
            "label": "La cobertura, el segundo paso",
            "explanation": "La cobertura verifica si la región solicitada entra completa en el campo, no marcas externas."
          },
          "option:rtg-2026:m23:aula-02:i1:c": {
            "label": "El posicionamiento, el tercer paso",
            "explanation": "El posicionamiento trata sobre la alineación del paciente, no sobre objetos externos."
          },
          "option:rtg-2026:m23:aula-02:i1:d": {
            "label": "El índice de exposición, el último paso",
            "explanation": "El índice de exposición es un valor del sistema fuera de la imagen, no una marca sobre ella."
          }
        }
      },
      "interaction:rtg-2026:m23:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: Toca la marca externa que se podría haber evitado durante la preparación del examen.",
        "help": "Compara el trayecto de la marca con la forma de los huesos y del corazón.",
        "feedback": {
          "correct": "Exacto: las dos líneas claras convergen en el colgante del collar. Retirar las joyas antes del examen evita esta marca.",
          "incorrect": "El hombro y el corazón forman parte del cuerpo. Busca la marca clara que cruza la parte alta del tórax y se une en el centro."
        },
        "prompt": "Toca la marca externa que se podría haber evitado durante la preparación del examen.",
        "regions": {
          "region:rtg-2026:m23:aula-02:i2:1": "Región del hombro",
          "region:rtg-2026:m23:aula-02:i2:2": "Marca en V en el centro superior",
          "region:rtg-2026:m23:aula-02:i2:3": "Silueta cardíaca"
        }
      },
      "interaction:rtg-2026:m23:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada marca según su origen probable.",
        "help": "Piensa en quién coloca cada objeto y si tiene cable.",
        "feedback": {
          "correct": "Separaste lo que lleva puesto el paciente de los dispositivos médicos conectados mediante cables.",
          "incorrect": "Pregúntate por cada elemento: ¿lo viste o lleva puesto el paciente, o está conectado a él por un cable?"
        },
        "prompt": "Clasifica cada marca según su origen probable.",
        "categories": {
          "group:rtg-2026:m23:aula-02:i3:a": "Ropa o joyería",
          "group:rtg-2026:m23:aula-02:i3:b": "Dispositivo unido al paciente"
        },
        "items": {
          "item:rtg-2026:m23:aula-02:i3:4": "Electrodo con cable",
          "item:rtg-2026:m23:aula-02:i3:5": "Cable de monitor",
          "item:rtg-2026:m23:aula-02:i3:3": "Pendiente de aro",
          "item:rtg-2026:m23:aula-02:i3:2": "Botón de cuatro agujeros",
          "item:rtg-2026:m23:aula-02:i3:6": "Sensor de dedo con cable",
          "item:rtg-2026:m23:aula-02:i3:1": "Collar con colgante"
        }
      },
      "interaction:rtg-2026:m23:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre objetos externos al cuerpo.",
        "help": "Piensa en qué corresponde al rol estudiantil ante cada objeto.",
        "feedback": {
          "correct": "Separaste describir de decidir y dejaste intactos los cables médicos adheridos.",
          "incorrect": "Vuelve a leer el concepto: joyas y ropa con metal se retiran antes, mientras que cables y cabello se informan al equipo."
        },
        "prompt": "Evalúa cada afirmación sobre objetos externos al cuerpo.",
        "statements": {
          "statement:rtg-2026:m23:aula-02:i4:1": {
            "text": "Collares, botones metálicos y joyas pueden proyectar sombras sobre el campo.",
            "explanation": "Verdadero: las joyas, el metal y la ropa que interfieren con la imagen se retiran antes de exponer."
          },
          "statement:rtg-2026:m23:aula-02:i4:2": {
            "text": "Al ver un objeto en la imagen, el estudiante decide si oculta una enfermedad.",
            "explanation": "Falso: juzgar qué oculta una imagen es interpretación, y esa decisión corresponde al equipo."
          },
          "statement:rtg-2026:m23:aula-02:i4:3": {
            "text": "Al hallar un objeto externo, describes su ubicación y su origen probable.",
            "explanation": "Verdadero: la ubicación y el origen probable son exactamente lo que comunicas al equipo."
          },
          "statement:rtg-2026:m23:aula-02:i4:4": {
            "text": "El estudiante despega cualquier cable adherido al paciente antes de exponer.",
            "explanation": "Falso: los cables adheridos forman parte del cuidado clínico. Avisa al equipo para que decida cómo manejarlos."
          }
        }
      },
      "interaction:rtg-2026:m23:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: La Sra. Marta está lista para su examen. Conduce la conversación antes de la exposición.",
        "help": "Piensa en qué exige la preparación del examen y qué pertenece al cuidado clínico.",
        "feedback": {
          "correct": "Le pediste con respeto que retirara la joya antes de exponer y dejaste el cable del monitor al equipo.",
          "incorrect": "Repasa: las joyas se retiran con cuidado antes de exponer, y cualquier cable adherido al paciente lo maneja el equipo."
        },
        "prompt": "La Sra. Marta está lista para su examen. Conduce la conversación antes de la exposición.",
        "name": "Sra. Marta",
        "turns": {
          "turn:rtg-2026:m23:aula-02:i5:1": {
            "line": "¿Puedo dejarme puesto mi collar? Es un recuerdo familiar y nunca me lo quito.",
            "options": {
              "option:rtg-2026:m23:aula-02:i5:1a": {
                "label": "Puede dejárselo puesto; luego miramos alrededor de su sombra.",
                "reply": "Qué bien, así me siento mucho más tranquila."
              },
              "option:rtg-2026:m23:aula-02:i5:1b": {
                "label": "Quíteselo para el examen; lo guardaremos en un lugar seguro.",
                "reply": "Ah, está bien. Por favor, asegúrese de que quede bien guardado."
              },
              "option:rtg-2026:m23:aula-02:i5:1c": {
                "label": "Si no se quita ese collar, detengo el examen y tendrá que retirarse.",
                "reply": "Vaya, no había necesidad de hablarme de esa manera."
              }
            }
          },
          "turn:rtg-2026:m23:aula-02:i5:2": {
            "line": "¿Y este cable del monitor en mi pecho? ¿Debo quitármelo?",
            "options": {
              "option:rtg-2026:m23:aula-02:i5:2a": {
                "label": "Quíteselo usted misma; es un solo cable y sale con facilidad.",
                "reply": "De acuerdo, entonces me lo quitaré ahora mismo."
              },
              "option:rtg-2026:m23:aula-02:i5:2b": {
                "label": "Sujetaré el cable detrás de su cuello con cinta y seguimos con el examen.",
                "reply": "Claro, póngalo donde le parezca que funcione mejor."
              },
              "option:rtg-2026:m23:aula-02:i5:2c": {
                "label": "Por favor, déjelo así: el equipo se ocupará del cable primero.",
                "reply": "De acuerdo, esperaré a que venga el equipo."
              }
            }
          }
        }
      },
      "step:rtg-2026:m23:aula-02:fecho": {
        "kind": "presentation",
        "title": "Lo que puedes hacer ahora",
        "body": "Puedes detectar el collar en una radiografía de tórax, distinguir la anatomía de los objetos externos y saber cuándo describir otras marcas externas al equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "Describir la marca con claridad ya es la mitad del trabajo. A partir de ahí, el equipo se encarga."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m23:aula-03": {
      "step:rtg-2026:m23:aula-03:abertura": {
        "kind": "presentation",
        "title": "Marcas del equipo",
        "body": "Hoy distinguirás en un diagrama una línea de píxeles muertos, bandas laterales y una imagen fantasma, y avisarás al equipo.",
        "dialogue": {
          "setting": "Sala de control",
          "lines": [
            {
              "text": "Hay una línea recta que cruza este diagrama de arriba abajo. ¿Viene del paciente?"
            },
            {
              "text": "Del paciente no es. Esa marca viene del equipo. Aun así, reparar el detector no te corresponde."
            },
            {
              "text": "En el diagrama de hoy aparecen tres marcas del equipo. ¿Cuál es cuál y qué haces con ellas?"
            }
          ]
        }
      },
      "step:rtg-2026:m23:aula-03:conceito": {
        "kind": "presentation",
        "title": "Líneas, bandas y contornos fantasma",
        "body": "Algunos artefactos provienen del equipo de imagen. Una línea fina y recta de arriba abajo, sin coincidir con ninguna estructura corporal, puede deberse a una fila defectuosa del detector: una línea de píxeles muertos. Una rejilla antidifusora desalineada bloquea parte del haz que llega al detector; en el diagrama, este corte de rejilla se ve como bandas más claras en un borde, y el equipo investiga su causa. Una imagen fantasma (imagen residual) es una señal tenue de una exposición previa que reaparece. Describe la marca y su ubicación al equipo. Calibrar, reparar o abrir el detector corresponde al personal técnico y al servicio técnico.",
        "keyPoints": [
          "Línea fina y recta: puede indicar un defecto del detector.",
          "Imagen fantasma: señal tenue de una exposición previa.",
          "Describe e informa; nunca abras ni recalibres el detector."
        ]
      },
      "interaction:rtg-2026:m23:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior, ¿qué hacía el estudiante al detectar un objeto externo en una imagen?",
        "help": "Recuerda la regla de la lección anterior cada vez que detectas una marca inesperada.",
        "feedback": {
          "correct": "Sí: describir la ubicación y el origen probable y avisar al equipo se aplica a todo artefacto.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior, ¿qué hacía el estudiante al detectar un objeto externo en una imagen?",
        "options": {
          "option:rtg-2026:m23:aula-03:i1:a": {
            "label": "Describía su ubicación y avisaba al equipo",
            "explanation": "Sí: describir la ubicación y el origen probable y avisar al equipo se aplica a todo artefacto."
          },
          "option:rtg-2026:m23:aula-03:i1:b": {
            "label": "Borraba el objeto con el programa",
            "explanation": "Borrar marcas altera la imagen sin registro, algo que el estudiante nunca hace."
          },
          "option:rtg-2026:m23:aula-03:i1:c": {
            "label": "Indicaba qué enfermedad mostraba la marca",
            "explanation": "Diagnosticar enfermedades es interpretación clínica y está fuera del rol estudiantil."
          },
          "option:rtg-2026:m23:aula-03:i1:d": {
            "label": "Repetía la exposición de inmediato",
            "explanation": "Repetir implica una nueva exposición, y esa decisión corresponde al equipo."
          }
        }
      },
      "interaction:rtg-2026:m23:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Etiqueta las marcas del diagrama emparejando cada ficha con su punto.",
        "help": "Empieza por la marca que cruza la imagen en vertical como un trazo fino.",
        "feedback": {
          "correct": "Muy bien: el trazo fino, las bandas laterales y el contorno tenue tienen su propia forma y ubicación.",
          "incorrect": "Una o más fichas están en el punto equivocado. Compara las formas: una línea fina y recta, bandas en el borde y un contorno tenue."
        },
        "prompt": "Etiqueta las marcas del diagrama emparejando cada ficha con su punto.",
        "points": {
          "point:rtg-2026:m23:aula-03:i2:1": "trazo fino y recto arriba, a la derecha de quien mira",
          "point:rtg-2026:m23:aula-03:i2:2": "bandas verticales claras en el borde izquierdo de la vista",
          "point:rtg-2026:m23:aula-03:i2:3": "contorno tenue de una mano abajo a la derecha",
          "point:rtg-2026:m23:aula-03:i2:4": "zona oscura entre costillas a la derecha de quien mira"
        },
        "labels": {
          "label:rtg-2026:m23:aula-03:i2:1": "Línea de píxeles muertos",
          "label:rtg-2026:m23:aula-03:i2:5": "Marcador de lado",
          "label:rtg-2026:m23:aula-03:i2:2": "Corte de rejilla",
          "label:rtg-2026:m23:aula-03:i2:4": "Campo pulmonar",
          "label:rtg-2026:m23:aula-03:i2:3": "Imagen fantasma"
        }
      },
      "interaction:rtg-2026:m23:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada marca del diagrama con su origen probable.",
        "help": "Pregúntate si cada marca cruza recto, repite una forma previa o parece un objeto personal.",
        "feedback": {
          "correct": "Sí: tres marcas provienen del equipo o de una exposición previa, y una proviene de un objeto externo.",
          "incorrect": "Compara cada patrón: una línea recta apunta al detector, un contorno tenue a una exposición previa y una cadena a un objeto externo."
        },
        "prompt": "Relaciona cada marca del diagrama con su origen probable.",
        "pairs": {
          "pair:rtg-2026:m23:aula-03:i3:1": {
            "left": "Línea fina y recta de arriba abajo",
            "right": "Detector: fila o columna defectuosa de píxeles"
          },
          "pair:rtg-2026:m23:aula-03:i3:2": {
            "left": "Contorno tenue de una mano abajo",
            "right": "Exposición previa que reaparece en el panel"
          },
          "pair:rtg-2026:m23:aula-03:i3:3": {
            "left": "Bandas verticales claras en un lateral",
            "right": "Corte de rejilla, causa por investigar"
          },
          "pair:rtg-2026:m23:aula-03:i3:4": {
            "left": "Cadena con colgante sobre el cuello",
            "right": "Objeto externo sobre el paciente"
          }
        }
      },
      "interaction:rtg-2026:m23:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: Selecciona todo lo que debe hacer un estudiante al ver una línea fina y recta en el diagrama.",
        "help": "Separa lo que observas e informas de las tareas reservadas al personal técnico.",
        "feedback": {
          "correct": "Describiste, informaste y registraste la marca sin tocar el detector.",
          "incorrect": "Vuelve a leer el concepto: el estudiante describe, avisa y registra, pero nunca abre, limpia ni recalibra el detector."
        },
        "prompt": "Selecciona todo lo que debe hacer un estudiante al ver una línea fina y recta en el diagrama.",
        "options": {
          "option:rtg-2026:m23:aula-03:i4:a": {
            "label": "Señalar la marca e indicar dónde aparece en la imagen",
            "explanation": "Sí: la forma y la ubicación son exactamente lo que el equipo necesita saber."
          },
          "option:rtg-2026:m23:aula-03:i4:b": {
            "label": "Abrir la carcasa del detector para limpiar la línea",
            "explanation": "Abrir o limpiar por dentro un detector nunca es tarea del estudiante: el mantenimiento corresponde al personal cualificado."
          },
          "option:rtg-2026:m23:aula-03:i4:c": {
            "label": "Avisar al equipo responsable del equipamiento",
            "explanation": "Sí: el equipo llama al servicio técnico si hace falta y decide el siguiente paso."
          },
          "option:rtg-2026:m23:aula-03:i4:d": {
            "label": "Recalibrar el detector hasta que la línea desaparezca",
            "explanation": "Calibrar el detector corresponde al personal técnico y al servicio técnico, no a los estudiantes."
          },
          "option:rtg-2026:m23:aula-03:i4:e": {
            "label": "Registrar el artefacto según la norma del servicio",
            "explanation": "Sí: registrar permite rastrear marcas repetidas y ayuda al equipo a detectar la causa."
          }
        }
      },
      "interaction:rtg-2026:m23:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda detectó marcas en varias imágenes. Ayúdala a manejarlas.",
        "help": "Piensa en tu rol cuando una marca se repite entre exposiciones.",
        "feedback": {
          "correct": "Documentaste las marcas y dejaste que el equipo investigara en vez de repetir al azar.",
          "incorrect": "Repasa: las marcas repetidas se describen y se informan al equipo, y un contorno tenue de un examen previo se anota como posible imagen fantasma."
        },
        "prompt": "Duda detectó marcas en varias imágenes. Ayúdala a manejarlas.",
        "turns": {
          "turn:rtg-2026:m23:aula-03:i5:1": {
            "line": "Tres imágenes seguidas tienen la misma línea fina en el mismo lugar. ¿Repito hasta que desaparezca?",
            "options": {
              "option:rtg-2026:m23:aula-03:i5:1a": {
                "label": "Describe las tres imágenes y avisa al equipo.",
                "reply": "De acuerdo, reuniré las tres y avisaré al equipo."
              },
              "option:rtg-2026:m23:aula-03:i5:1b": {
                "label": "Repite tres veces más porque podría ser pura casualidad.",
                "reply": "Supongo que repetiré, aunque ya serían seis exposiciones."
              },
              "option:rtg-2026:m23:aula-03:i5:1c": {
                "label": "Ajusta los mAs hasta que la línea se note menos en pantalla.",
                "reply": "Está bien, subiré los mAs y veré qué pasa."
              }
            }
          },
          "turn:rtg-2026:m23:aula-03:i5:2": {
            "line": "¿Y qué hay de este contorno tenue de mano en la imagen actual? El examen anterior fue de muñeca.",
            "options": {
              "option:rtg-2026:m23:aula-03:i5:2a": {
                "label": "Infórmalo como una lesión en la mano del paciente por ese contorno.",
                "reply": "Mmm, entonces supongo que debería avisar al paciente sobre una lesión."
              },
              "option:rtg-2026:m23:aula-03:i5:2b": {
                "label": "Borra el contorno en el programa y envía la imagen de todos modos.",
                "reply": "Podría funcionar, lo borraré y la enviaré."
              },
              "option:rtg-2026:m23:aula-03:i5:2c": {
                "label": "Anota que parece una exposición previa y avisa al equipo.",
                "reply": "Entendido, anotaré esa observación y les avisaré."
              }
            }
          }
        }
      },
      "step:rtg-2026:m23:aula-03:fecho": {
        "kind": "presentation",
        "title": "Lo que puedes hacer ahora",
        "body": "Puedes distinguir una línea de píxeles muertos, bandas laterales por corte de rejilla y una imagen fantasma en un diagrama, describir cada una con claridad y avisar al equipo sin abrir, limpiar por dentro ni recalibrar el detector.",
        "dialogue": {
          "lines": [
            {
              "text": "Describir y avisar. Cuidar el detector corresponde al equipo técnico."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m23:aula-04": {
      "step:rtg-2026:m23:aula-04:abertura": {
        "kind": "presentation",
        "title": "Clara, oscura o ruidosa",
        "body": "Hoy vincularás la subexposición y la sobreexposición con lo que ves en una imagen digital usando el banco.",
        "dialogue": {
          "setting": "Banco de exposición simulado",
          "lines": [
            {
              "text": "En radiografía digital, el procesamiento ajusta el brillo automáticamente. Las imágenes pueden verse parecidas incluso con exposiciones muy distintas."
            },
            {
              "text": "¿Entonces cómo puedo saber si faltó radiación?"
            },
            {
              "text": "Primero por lo que detecta tu vista: el aspecto granulado. Luego por el índice de exposición del sistema. Probémoslo en el banco."
            },
            {
              "text": "Cambia solo los mAs y observa la imagen: ¿qué cambia y qué permanece igual?"
            }
          ]
        }
      },
      "step:rtg-2026:m23:aula-04:conceito": {
        "kind": "presentation",
        "title": "El brillo se ajusta, el aspecto granulado permanece",
        "body": "En imagen digital, el procesamiento ajusta el brillo automáticamente. La cantidad de radiación que llega al detector determina el aspecto granulado (ruido cuántico), no el brillo: poca radiación vuelve la imagen granulada. Con demasiada radiación, la imagen puede verse uniforme y nítida, así que el índice de exposición del sistema es lo que te alerta. Los fabricantes usan índices distintos, y algunas escalas suben con la dosis mientras otras bajan. En este banco, los mAs controlan el aspecto granulado y el kVp controla el contraste. Este banco vale solo para el simulador: no define la técnica del paciente, que siempre sigue las tablas y objetivos del servicio.",
        "keyPoints": [
          "Poca radiación: más aspecto granulado, mientras el brillo se ajusta solo.",
          "Una imagen uniforme no demuestra una exposición adecuada.",
          "Las escalas del índice de exposición varían según el fabricante."
        ]
      },
      "interaction:rtg-2026:m23:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: De la lección anterior, ¿qué marca proviene del equipo y no del cuerpo ni de un objeto externo?",
        "help": "Busca la marca que no tiene forma ni de objeto personal ni de hueso.",
        "feedback": {
          "correct": "Sí: una línea fina y recta de arriba abajo proviene del detector.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "De la lección anterior, ¿qué marca proviene del equipo y no del cuerpo ni de un objeto externo?",
        "options": {
          "option:rtg-2026:m23:aula-04:i1:a": {
            "label": "Sombra redonda con cuatro pequeños agujeros",
            "explanation": "Una sombra redonda con agujeros es un botón de ropa, un objeto externo."
          },
          "option:rtg-2026:m23:aula-04:i1:b": {
            "label": "Colgante de un collar sobre el campo",
            "explanation": "Un colgante es una joya externa al cuerpo."
          },
          "option:rtg-2026:m23:aula-04:i1:c": {
            "label": "Costilla curva perteneciente al paciente",
            "explanation": "Una costilla es un hueso propio del paciente, no una marca del equipo."
          },
          "option:rtg-2026:m23:aula-04:i1:d": {
            "label": "Línea fina y recta de arriba abajo",
            "explanation": "Sí: una línea fina y recta de arriba abajo proviene del detector."
          }
        }
      },
      "interaction:rtg-2026:m23:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Banco de exposición: Baja los mAs a 3 o menos y compara el aspecto granulado del maniquí con tu punto de partida, sin cambiar el kVp.",
        "help": "Muévelo despacio y observa el fondo del maniquí: ¿qué cambia en la textura aparte del brillo?",
        "feedback": {
          "correct": "Sí: con pocos mAs la imagen se vuelve notablemente más granulada, mientras el brillo se mantiene estable en este simulador.",
          "incorrect": "Todavía no llegaste: sigue bajando los mAs y compara el aspecto granulado del maniquí con el inicio."
        },
        "prompt": "Baja los mAs a 3 o menos y compara el aspecto granulado del maniquí con tu punto de partida, sin cambiar el kVp.",
        "phantomLabel": "Maniquí simulado, rodilla estilizada",
        "controls": {
          "mas": {
            "label": "Producto corriente-tiempo",
            "unit": "mAs"
          }
        },
        "hints": {
          "tooLow": "Por debajo de 3 mAs el aspecto granulado se vuelve aún más marcado: compáralo con tu punto de partida.",
          "tooHigh": "Todavía hay demasiados mAs: baja el control y observa cómo aparece el aspecto granulado en el maniquí."
        }
      },
      "interaction:rtg-2026:m23:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre la exposición en una imagen digital.",
        "help": "Comprueba si cada afirmación se refiere al aspecto granulado o al brillo.",
        "feedback": {
          "correct": "Separaste el aspecto granulado del brillo y no te fiaste a ciegas de una imagen uniforme.",
          "incorrect": "Vuelve a leer el concepto: la cantidad de radiación regula el aspecto granulado, mientras el brillo se ajusta automáticamente."
        },
        "prompt": "Evalúa cada afirmación sobre la exposición en una imagen digital.",
        "statements": {
          "statement:rtg-2026:m23:aula-04:i3:1": {
            "text": "En imagen digital, la radiación que llega al detector define el aspecto granulado, no el brillo.",
            "explanation": "Verdadero: la cantidad de radiación determina el nivel de ruido, mientras el procesamiento ajusta el brillo."
          },
          "statement:rtg-2026:m23:aula-04:i3:2": {
            "text": "Una imagen uniforme y limpia no demuestra que la exposición alcanzó el objetivo del servicio.",
            "explanation": "Verdadero: la sobreexposición o la subexposición no se juzgan de forma fiable solo a simple vista."
          },
          "statement:rtg-2026:m23:aula-04:i3:3": {
            "text": "Distintos fabricantes de equipos usan índices de exposición con escalas diferentes.",
            "explanation": "Verdadero: lee siempre el índice del sistema en uso frente al objetivo de tu servicio."
          },
          "statement:rtg-2026:m23:aula-04:i3:4": {
            "text": "Una exposición baja siempre oscurece la imagen digital, incluso después del procesamiento.",
            "explanation": "Falso: una exposición baja aumenta el aspecto granulado mientras el procesamiento reajusta el brillo en pantalla."
          }
        }
      },
      "interaction:rtg-2026:m23:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la frase usando palabras del banco.",
        "help": "¿Qué número aparece fuera de la imagen y quién fabrica el equipo?",
        "feedback": {
          "correct": "Sí: el índice de exposición revela lo que el ojo pasa por alto, y su escala depende del fabricante.",
          "incorrect": "Piensa en el valor numérico que muestra el sistema sobre la radiación en el detector y en quién define su escala."
        },
        "prompt": "Completa la frase usando palabras del banco.",
        "segments": [
          "El ",
          " de exposición te alerta cuando una imagen uniforme engaña, y su escala varía según el ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m23:aula-04:i4:5": "detector",
          "token:rtg-2026:m23:aula-04:i4:1": "índice",
          "token:rtg-2026:m23:aula-04:i4:2": "fabricante",
          "token:rtg-2026:m23:aula-04:i4:3": "protocolo",
          "token:rtg-2026:m23:aula-04:i4:4": "radiólogo"
        }
      },
      "interaction:rtg-2026:m23:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: Dos imágenes del mismo simulador: la imagen A está granulada y la B está uniforme. Selecciona toda afirmación que puedas sostener.",
        "help": "Separa lo que puedes ver (aspecto granulado) de lo que no puedes ver (exposición adecuada).",
        "feedback": {
          "correct": "Afirmaste solo lo que las imágenes respaldan y dejaste la decisión de repetir al equipo.",
          "incorrect": "Repasa: el aspecto granulado refleja la radiación en el detector, el brillo se ajusta solo y repetir corresponde al equipo."
        },
        "prompt": "Dos imágenes del mismo simulador: la imagen A está granulada y la B está uniforme. Selecciona toda afirmación que puedas sostener.",
        "options": {
          "option:rtg-2026:m23:aula-04:i5:a": {
            "label": "La imagen A tiene más ruido que la imagen B",
            "explanation": "Sí: el aspecto granulado más marcado en la imagen A es claramente visible."
          },
          "option:rtg-2026:m23:aula-04:i5:b": {
            "label": "La imagen B tiene exposición adecuada por ser uniforme",
            "explanation": "Una imagen uniforme no demuestra una exposición adecuada: solo el índice de exposición del sistema lo verifica."
          },
          "option:rtg-2026:m23:aula-04:i5:c": {
            "label": "El aspecto granulado de A corresponde a menos radiación",
            "explanation": "Sí: menos radiación llegando al detector aumenta el ruido."
          },
          "option:rtg-2026:m23:aula-04:i5:d": {
            "label": "La imagen A se ve más oscura que la B debido a los mAs",
            "explanation": "Los mAs influyen en el aspecto granulado, mientras el procesamiento ajusta el brillo."
          },
          "option:rtg-2026:m23:aula-04:i5:e": {
            "label": "Si la imagen A se rechaza, el equipo decide si se repite",
            "explanation": "Sí: repetir implica una nueva exposición, por lo que el equipo toma esa decisión."
          }
        }
      },
      "step:rtg-2026:m23:aula-04:fecho": {
        "kind": "presentation",
        "title": "Lo que puedes hacer ahora",
        "body": "Relacionas la poca radiación con el aspecto granulado, reconoces que los sistemas digitales ajustan el brillo automáticamente y verificas el índice de exposición antes de confiar en una imagen uniforme.",
        "dialogue": {
          "lines": [
            {
              "text": "Una imagen con buen aspecto es alentadora, pero no es una prueba. El índice de exposición y el objetivo del servicio lo confirman."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m23:aula-05": {
      "step:rtg-2026:m23:aula-05:abertura": {
        "kind": "presentation",
        "title": "Recortada o demasiado abierta",
        "body": "Hoy ajustarás el ancho del campo en el banco y reconocerás cuando la anatomía solicitada queda recortada en una imagen.",
        "dialogue": {
          "setting": "Banco de colimación y sala de lectura",
          "lines": [
            {
              "text": "Cuando una imagen tiene un borde claro alrededor, ese borde cuenta una historia sobre el haz de rayos X."
            },
            {
              "text": "¿Un borde claro? Yo pensé que era un error."
            },
            {
              "text": "Es la zona a la que no llegó el haz. Permite ver con exactitud qué tan ancho fue el campo."
            },
            {
              "text": "Entonces, ¿qué cambia en la imagen si el campo es demasiado estrecho o si es demasiado ancho?"
            }
          ]
        }
      },
      "step:rtg-2026:m23:aula-05:conceito": {
        "kind": "presentation",
        "title": "El borde revela el campo",
        "body": "El borde claro de colimación es la zona no expuesta fuera del haz: muestra el campo colimado usado. En una radiografía de tórax, la región solicitada va desde los vértices pulmonares arriba hasta más abajo de las bases; cada base pulmonar termina en una curva clara, la cúpula diafragmática. Un campo demasiado estrecho recorta la anatomía solicitada, que no se puede recuperar después. Un campo demasiado ancho expone tejido innecesariamente. Si el recorte electrónico elimina el borde, ya no puedes verificar el campo real del haz. En el banco, la rodilla estilizada y el rectángulo centrado valen solo para este simulador.",
        "keyPoints": [
          "Borde claro de colimación: muestra el campo del haz usado.",
          "Cobertura torácica: desde los vértices hasta debajo de las bases.",
          "Sin borde claro, no se puede verificar el campo real del haz."
        ]
      },
      "interaction:rtg-2026:m23:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la rutina de lectura, ¿qué paso verifica si la región solicitada entra completa dentro del campo?",
        "help": "Piensa en el paso que viene justo después de la identificación y el marcador de lado.",
        "feedback": {
          "correct": "Sí: la cobertura confirma que toda la región solicitada cabe dentro del campo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la rutina de lectura, ¿qué paso verifica si la región solicitada entra completa dentro del campo?",
        "options": {
          "option:rtg-2026:m23:aula-05:i1:a": {
            "label": "La cobertura, el segundo paso",
            "explanation": "Sí: la cobertura confirma que toda la región solicitada cabe dentro del campo."
          },
          "option:rtg-2026:m23:aula-05:i1:b": {
            "label": "El posicionamiento, el tercer paso",
            "explanation": "El posicionamiento trata sobre la alineación del paciente."
          },
          "option:rtg-2026:m23:aula-05:i1:c": {
            "label": "El índice de exposición, el último paso",
            "explanation": "El índice de exposición es un valor del sistema y no muestra los límites del campo."
          },
          "option:rtg-2026:m23:aula-05:i1:d": {
            "label": "Los artefactos, el cuarto paso",
            "explanation": "Los artefactos tratan sobre marcas que no pertenecen al cuerpo."
          }
        }
      },
      "interaction:rtg-2026:m23:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Banco de exposición: Estrecha el ancho del campo hasta dejar solo un pequeño margen junto a los huesos de la rodilla estilizada, sin cortar la rótula (el hueso redondo a la derecha).",
        "help": "Estrecha de 1 cm en 1 cm y observa qué hueso llega primero al borde del campo.",
        "feedback": {
          "correct": "Sí: con este ancho de campo, los huesos de la rodilla estilizada caben completos con un margen mínimo en este simulador.",
          "incorrect": "Todavía no llegaste: estrecha poco a poco y detente cuando la rótula quede cerca del borde del campo sin cortarse."
        },
        "prompt": "Estrecha el ancho del campo hasta dejar solo un pequeño margen junto a los huesos de la rodilla estilizada, sin cortar la rótula (el hueso redondo a la derecha).",
        "phantomLabel": "Maniquí simulado, rodilla estilizada",
        "controls": {
          "fieldWidth": {
            "label": "Ancho del campo",
            "unit": "cm"
          }
        },
        "hints": {
          "tooLow": "Demasiado estrecho: la rótula, el hueso redondo de la derecha, está saliendo del campo. Abre un poco el ancho.",
          "tooHigh": "Aún sobra demasiado campo a ambos lados de los huesos: estrecha el ancho despacio y vigila la rótula."
        }
      },
      "interaction:rtg-2026:m23:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: Toca la región de la radiografía de tórax donde verificas que la base pulmonar entró en el campo.",
        "help": "La base pulmonar está en el extremo inferior del pulmón, junto a una cúpula clara y curva.",
        "feedback": {
          "correct": "Sí: el diafragma forma el límite inferior de la base pulmonar e indica si se cubrió la parte baja del tórax.",
          "incorrect": "Esa región no muestra la base pulmonar: busca la línea curva que cierra la parte inferior del pulmón."
        },
        "prompt": "Toca la región de la radiografía de tórax donde verificas que la base pulmonar entró en el campo.",
        "regions": {
          "region:rtg-2026:m23:aula-05:i3:1": "Marcador de lado",
          "region:rtg-2026:m23:aula-05:i3:2": "Campo pulmonar",
          "region:rtg-2026:m23:aula-05:i3:3": "Columna y mediastino",
          "region:rtg-2026:m23:aula-05:i3:4": "Diafragma"
        }
      },
      "interaction:rtg-2026:m23:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada aspecto de la imagen con lo que indica sobre el campo del haz.",
        "help": "Comprueba dónde termina la anatomía en relación con el borde claro de colimación.",
        "feedback": {
          "correct": "Sí: el borde claro de colimación y los límites anatómicos revelan cómo se colimó el haz.",
          "incorrect": "Compara cada pista con el borde claro: este muestra el campo del haz, y el recorte electrónico borra esa evidencia."
        },
        "prompt": "Relaciona cada aspecto de la imagen con lo que indica sobre el campo del haz.",
        "pairs": {
          "pair:rtg-2026:m23:aula-05:i4:1": {
            "left": "Borde claro alrededor, anatomía completa dentro",
            "right": "Campo bien colimado con exceso mínimo"
          },
          "pair:rtg-2026:m23:aula-05:i4:2": {
            "left": "La anatomía solicitada termina justo en la orilla",
            "right": "Campo demasiado estrecho: anatomía recortada"
          },
          "pair:rtg-2026:m23:aula-05:i4:3": {
            "left": "Exposición muy abierta con anatomía pequeña al centro",
            "right": "Campo demasiado ancho, expone tejido de más"
          },
          "pair:rtg-2026:m23:aula-05:i4:4": {
            "left": "Sin borde claro: se aplicó recorte electrónico",
            "right": "No se puede verificar el campo colimado real"
          }
        }
      },
      "interaction:rtg-2026:m23:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: En una radiografía de mano de práctica, el borde claro desaparece en un lado y un dedo termina en la orilla. Evalúa cada afirmación.",
        "help": "Piensa en quién informa la cobertura y quién autoriza una repetición.",
        "feedback": {
          "correct": "Aplicaste la lectura del borde a otra región corporal y dejaste la decisión de repetir al equipo.",
          "incorrect": "Vuelve a leer el concepto: la falta de borde alerta de recorte anatómico, lo cortado no se recupera y el equipo decide si repetir."
        },
        "prompt": "En una radiografía de mano de práctica, el borde claro desaparece en un lado y un dedo termina en la orilla. Evalúa cada afirmación.",
        "statements": {
          "statement:rtg-2026:m23:aula-05:i5:1": {
            "text": "La parte del dedo que quedó fuera del haz puede recuperarse luego en el procesamiento.",
            "explanation": "Falso: lo que quedó fuera del haz nunca llegó al detector, así que ningún ajuste puede recuperarlo."
          },
          "statement:rtg-2026:m23:aula-05:i5:2": {
            "text": "Sin borde claro en ese lado, parte de la región solicitada puede haber quedado cortada.",
            "explanation": "Verdadero: una anatomía que llega hasta la orilla sin borde claro sugiere un campo demasiado estrecho."
          },
          "statement:rtg-2026:m23:aula-05:i5:3": {
            "text": "Describes dónde falta el borde y dejas que el equipo decida si se repite.",
            "explanation": "Verdadero: informas el hallazgo de cobertura y el equipo decide si hace falta una nueva exposición."
          },
          "statement:rtg-2026:m23:aula-05:i5:4": {
            "text": "Abrir el campo y repetir de inmediato es la mejor forma de ahorrar tiempo.",
            "explanation": "Falso: repetir sin el equipo significa administrar una nueva exposición a la radiación por tu cuenta."
          }
        }
      },
      "step:rtg-2026:m23:aula-05:fecho": {
        "kind": "presentation",
        "title": "Lo que puedes hacer ahora",
        "body": "Puedes ajustar el ancho del campo en el banco para incluir los huesos de la rodilla estilizada, usar los bordes claros para verificar el campo colimado y detectar cuando la anatomía solicitada quedó recortada.",
        "dialogue": {
          "lines": [
            {
              "text": "Ese borde es una pista. Sin él, pierdes la posibilidad de comprobar el campo real del haz."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m23:aula-06": {
      "step:rtg-2026:m23:aula-06:abertura": {
        "kind": "presentation",
        "title": "Repetir o no",
        "body": "Hoy registrarás de forma objetiva la causa de una imagen rechazada y dejarás la decisión de repetir al equipo.",
        "dialogue": {
          "setting": "Sala de control, fin del turno",
          "lines": [
            {
              "text": "Tres imágenes rechazadas hoy. Cada una entra en el registro de imágenes rechazadas con su causa."
            },
            {
              "text": "¿Y si simplemente repito la toma y borro la primera? Es más rápido."
            },
            {
              "text": "Más rápido, sí, y desaparece del registro. Así el servicio no aprende nada."
            },
            {
              "text": "¿Qué causa registrarías para cada imagen? ¿Y quién decide si se repite?"
            }
          ]
        }
      },
      "step:rtg-2026:m23:aula-06:conceito": {
        "kind": "presentation",
        "title": "Registrar la causa, no buscar culpables",
        "body": "Rechazar una imagen consiste en describir lo ocurrido, no en culpar a alguien. El análisis de imágenes rechazadas y su registro ayudan al servicio a aprender: las causas anotadas se traducen en mejores rutinas y formación. Nombra la causa según lo que ves: objeto externo, posicionamiento o movimiento, colimación, exposición o artefacto del equipo. En una encuesta a profesionales de imagen, el posicionamiento fue el motivo más citado de repetición. Repetir implica una nueva exposición a la radiación, y el equipo toma esa decisión. Tu papel es describir la marca, su ubicación y su causa probable, y registrarla según la norma del servicio.",
        "keyPoints": [
          "Nombra la causa a partir de lo que realmente se ve.",
          "El registro de imágenes rechazadas sirve para aprender, no para culpar.",
          "Repetir es una nueva exposición: decide el equipo."
        ]
      },
      "interaction:rtg-2026:m23:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior, ¿qué mostraba el borde claro de colimación en una imagen?",
        "help": "Recuerda lo que el borde claro te indica sobre el haz de rayos X.",
        "feedback": {
          "correct": "Sí: el borde no expuesto delimita el campo del haz.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior, ¿qué mostraba el borde claro de colimación en una imagen?",
        "options": {
          "option:rtg-2026:m23:aula-06:i1:a": {
            "label": "El campo que utilizó el haz de rayos X",
            "explanation": "Sí: el borde no expuesto delimita el campo del haz."
          },
          "option:rtg-2026:m23:aula-06:i1:b": {
            "label": "La capa externa de la piel del paciente",
            "explanation": "El borde claro enmarca el campo de rayos X, no la piel."
          },
          "option:rtg-2026:m23:aula-06:i1:c": {
            "label": "Un fallo técnico del detector",
            "explanation": "Los fallos del detector dejan líneas o puntos, no un marco regular."
          },
          "option:rtg-2026:m23:aula-06:i1:d": {
            "label": "El índice de exposición del sistema",
            "explanation": "El índice de exposición es un valor del sistema, no un borde en la imagen."
          }
        }
      },
      "interaction:rtg-2026:m23:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: Estás completando el registro de imágenes rechazadas de una radiografía de tórax. Toca la marca que debe anotarse como objeto externo.",
        "help": "Pregúntate si el trazo sigue la anatomía o cruza las estructuras del tórax.",
        "feedback": {
          "correct": "Sí: la marca en V es un collar. Regístrala como objeto externo sobre el tórax y deja que el equipo decida si se repite.",
          "incorrect": "El hombro y el corazón forman parte del cuerpo. Busca la marca que cruza la parte alta del tórax sin seguir la anatomía."
        },
        "prompt": "Estás completando el registro de imágenes rechazadas de una radiografía de tórax. Toca la marca que debe anotarse como objeto externo.",
        "regions": {
          "region:rtg-2026:m23:aula-06:i2:1": "Región del hombro",
          "region:rtg-2026:m23:aula-06:i2:2": "Marca en V en el centro superior",
          "region:rtg-2026:m23:aula-06:i2:3": "Silueta cardíaca"
        }
      },
      "interaction:rtg-2026:m23:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Caio te pregunta la causa de una imagen rechazada. Guía la anotación en el registro.",
        "help": "Piensa en lo que necesita el registro de imágenes rechazadas y quién autoriza repetir.",
        "feedback": {
          "correct": "Registraste la causa con objetividad según lo visible y dejaste la decisión de repetir al equipo.",
          "incorrect": "Repasa: anota las causas con base en hechos visibles sin culpar, y deja las decisiones de repetición al equipo."
        },
        "prompt": "Caio te pregunta la causa de una imagen rechazada. Guía la anotación en el registro.",
        "turns": {
          "turn:rtg-2026:m23:aula-06:i3:1": {
            "line": "La imagen salió con la sombra de un collar sobre el campo. ¿Cómo registras la causa?",
            "options": {
              "option:rtg-2026:m23:aula-06:i3:1a": {
                "label": "Objeto externo, un collar, sobre el campo.",
                "reply": "Bien, eso es justo lo que necesito para el registro."
              },
              "option:rtg-2026:m23:aula-06:i3:1b": {
                "label": "El paciente se negó a colaborar con la preparación del examen.",
                "reply": "Mmm, eso le echa la culpa a una persona."
              },
              "option:rtg-2026:m23:aula-06:i3:1c": {
                "label": "Error cometido por un compañero del turno anterior.",
                "reply": "Mmm, ¿y cómo podrías saber eso?"
              }
            }
          },
          "turn:rtg-2026:m23:aula-06:i3:2": {
            "line": "El paciente sigue aquí. ¿Deberíamos repetirla ahora?",
            "options": {
              "option:rtg-2026:m23:aula-06:i3:2a": {
                "label": "Repite rápido y borra la primera imagen del registro.",
                "reply": "Más rápido tal vez, pero entonces esa imagen desaparece del registro."
              },
              "option:rtg-2026:m23:aula-06:i3:2b": {
                "label": "Repite sin registrarla para que la tasa de rechazo se mantenga baja.",
                "reply": "Mmm, así el registro de imágenes rechazadas pierde ese dato."
              },
              "option:rtg-2026:m23:aula-06:i3:2c": {
                "label": "Describe la causa y espera la decisión del equipo.",
                "reply": "De acuerdo, el equipo toma la decisión."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m23:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ronda rápida: Responde verdadero o falso a cada afirmación sobre imágenes rechazadas.",
        "help": "Lee cada afirmación con atención antes de elegir.",
        "feedback": {
          "correct": "Mantuviste el criterio bajo el ritmo de la ronda, separando aprender de culpar o decidir en solitario.",
          "incorrect": "Repasa las afirmaciones: cada una explica el motivo en su devolución."
        },
        "prompt": "Responde verdadero o falso a cada afirmación sobre imágenes rechazadas.",
        "statements": {
          "statement:rtg-2026:m23:aula-06:i4:1": {
            "text": "El registro de rechazadas ayuda al servicio a aprender, no a buscar culpables.",
            "explanation": "Las causas registradas orientan ajustes en la rutina y en la formación del servicio."
          },
          "statement:rtg-2026:m23:aula-06:i4:2": {
            "text": "Una imagen con collar sobre el campo se repite sin avisar porque es un error simple.",
            "explanation": "Repetir implica una nueva exposición, así que decide el equipo tras escuchar tu descripción."
          },
          "statement:rtg-2026:m23:aula-06:i4:3": {
            "text": "Una línea fina y recta vertical justifica que el estudiante abra el detector.",
            "explanation": "El estudiante nunca abre el detector: describe la marca y avisa al equipo."
          },
          "statement:rtg-2026:m23:aula-06:i4:4": {
            "text": "Las causas de rechazo registradas ayudan a mejorar la formación y las rutinas.",
            "explanation": "Por eso se anotan las causas en el registro, no para señalar a personas."
          },
          "statement:rtg-2026:m23:aula-06:i4:5": {
            "text": "El equipo decide si repetir tras escuchar la descripción del estudiante.",
            "explanation": "El estudiante describe la marca, su ubicación y su causa probable, y el equipo decide."
          },
          "statement:rtg-2026:m23:aula-06:i4:6": {
            "text": "Una imagen uniforme evita tener que revisar el índice de exposición.",
            "explanation": "Una imagen uniforme nunca prueba una exposición adecuada: comprueba siempre el índice."
          },
          "statement:rtg-2026:m23:aula-06:i4:7": {
            "text": "Borrar una imagen rechazada antes de repetir hace más fiel el registro del turno.",
            "explanation": "Las imágenes borradas desaparecen del registro y ocultan problemas repetidos que podrían corregirse."
          }
        }
      },
      "interaction:rtg-2026:m23:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada causa de rechazo según cómo la atiende el servicio.",
        "help": "Piensa en quién aborda cada causa: la preparación previa o el equipo técnico.",
        "feedback": {
          "correct": "Separaste lo que se resuelve en la preparación del examen de lo que atiende el servicio técnico.",
          "incorrect": "Pregúntate por cada causa: ¿proviene de lo que lleva puesto el paciente o del equipo de imagen?"
        },
        "prompt": "Clasifica cada causa de rechazo según cómo la atiende el servicio.",
        "categories": {
          "group:rtg-2026:m23:aula-06:i5:a": "Preparación del paciente",
          "group:rtg-2026:m23:aula-06:i5:b": "Equipamiento"
        },
        "items": {
          "item:rtg-2026:m23:aula-06:i5:1": "Cadena en el cuello sobre el campo",
          "item:rtg-2026:m23:aula-06:i5:3": "Línea fina y recta de arriba abajo",
          "item:rtg-2026:m23:aula-06:i5:4": "Contorno tenue de una exposición previa",
          "item:rtg-2026:m23:aula-06:i5:2": "Botón de ropa sobre el pulmón"
        }
      },
      "step:rtg-2026:m23:aula-06:fecho": {
        "kind": "presentation",
        "title": "Lo que puedes hacer ahora",
        "body": "Puedes nombrar la causa de una imagen rechazada a partir de lo que ves, anotarla según la norma del servicio y dejar la decisión de repetir al equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "El registro de imágenes rechazadas es un espejo del servicio. Existe para ayudarnos a mejorar, nunca para señalar a nadie."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m23:aula-01:c1": {
      "prompt": "En la rutina de esta lección, ¿qué pregunta guía el paso de cobertura?",
      "options": {
        "option:rtg-2026:m23:aula-01:c1:a": "¿La región solicitada está completa dentro del campo?",
        "option:rtg-2026:m23:aula-01:c1:b": "¿El paciente está alineado sin ninguna rotación?",
        "option:rtg-2026:m23:aula-01:c1:c": "¿La imagen presenta un aspecto granulado excesivo?",
        "option:rtg-2026:m23:aula-01:c1:d": "¿El índice de exposición del sistema está en rango?"
      },
      "feedback": {
        "correct": "Sí: la cobertura verifica si toda la anatomía solicitada cabe dentro del campo del haz.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m23:aula-01:c2": {
      "prompt": "Duda recorrió toda la radiografía y no encontró fallos, pero nunca abrió el valor del sistema. ¿Qué paso faltó?",
      "options": {
        "option:rtg-2026:m23:aula-01:c2:a": "Identificación y marcador de lado",
        "option:rtg-2026:m23:aula-01:c2:b": "Cobertura de la región solicitada",
        "option:rtg-2026:m23:aula-01:c2:c": "Búsqueda de artefactos",
        "option:rtg-2026:m23:aula-01:c2:d": "El índice de exposición"
      },
      "feedback": {
        "correct": "Sí: el índice de exposición es el último paso y está en el sistema, fuera de la imagen.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m23:aula-02:c1": {
      "prompt": "En otra radiografía, una hilera de eslabones claros baja desde arriba por el hombro hasta un vértice pulmonar sin seguir ningún hueso. ¿Cuál es el origen probable?",
      "options": {
        "option:rtg-2026:m23:aula-02:c1:a": "Una costilla del paciente",
        "option:rtg-2026:m23:aula-02:c1:b": "Una trenza de cabello",
        "option:rtg-2026:m23:aula-02:c1:c": "Una línea de píxeles defectuosos del detector",
        "option:rtg-2026:m23:aula-02:c1:d": "El borde claro de colimación"
      },
      "feedback": {
        "correct": "Sí: una hilera de eslabones que baja desde el cuello corresponde a una trenza de cabello externa al cuerpo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m23:aula-02:c2": {
      "prompt": "En otra radiografía aparece una sombra redonda con cuatro pequeños agujeros sobre un pulmón. ¿Cuál es el origen probable?",
      "options": {
        "option:rtg-2026:m23:aula-02:c2:a": "Una costilla del paciente",
        "option:rtg-2026:m23:aula-02:c2:b": "Un fallo de píxeles del detector",
        "option:rtg-2026:m23:aula-02:c2:c": "El contorno tenue de una exposición previa",
        "option:rtg-2026:m23:aula-02:c2:d": "Un botón de la ropa"
      },
      "feedback": {
        "correct": "Sí: un disco redondo con cuatro agujeros corresponde a un botón de ropa externo al cuerpo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m23:aula-03:c1": {
      "prompt": "Durante una prueba, un detector recibió una exposición muy alta de un objeto. En las imágenes siguientes, la forma de ese objeto reaparece tenue. ¿Qué marca es?",
      "options": {
        "option:rtg-2026:m23:aula-03:c1:a": "Corte de rejilla en un lateral",
        "option:rtg-2026:m23:aula-03:c1:b": "Una línea de píxeles defectuosos del detector",
        "option:rtg-2026:m23:aula-03:c1:c": "Una imagen fantasma de la exposición previa",
        "option:rtg-2026:m23:aula-03:c1:d": "Un objeto externo apoyado sobre el paciente"
      },
      "feedback": {
        "correct": "Sí: la señal residual de la exposición anterior reaparece de forma tenue en las imágenes siguientes.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m23:aula-03:c2": {
      "prompt": "Una línea fina y recta se repite en imágenes del mismo detector. ¿Quién atiende la causa?",
      "options": {
        "option:rtg-2026:m23:aula-03:c2:a": "Personal cualificado, mediante calibración o mantenimiento",
        "option:rtg-2026:m23:aula-03:c2:b": "El estudiante, abriendo el panel del detector",
        "option:rtg-2026:m23:aula-03:c2:c": "El paciente, cambiando de posición en la siguiente toma",
        "option:rtg-2026:m23:aula-03:c2:d": "El estudiante, repitiendo hasta que desaparezca"
      },
      "feedback": {
        "correct": "Sí: la calibración del detector y el aviso al servicio técnico corresponden al equipo responsable.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m23:aula-04:c1": {
      "prompt": "Una imagen de práctica se ve uniforme y limpia. ¿Qué verificación sigue faltando?",
      "options": {
        "option:rtg-2026:m23:aula-04:c1:a": "Ninguna, porque una imagen uniforme prueba buena exposición",
        "option:rtg-2026:m23:aula-04:c1:b": "Subir el brillo del monitor hasta ver aspecto granulado",
        "option:rtg-2026:m23:aula-04:c1:c": "Repetir la exposición para comparar ambas imágenes",
        "option:rtg-2026:m23:aula-04:c1:d": "Comprobar el valor del índice de exposición del sistema"
      },
      "feedback": {
        "correct": "Sí: el índice de exposición revela niveles de exposición que el ojo no puede juzgar.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m23:aula-04:c2": {
      "prompt": "En el sistema de un fabricante, el índice de exposición sube cuando aumenta la dosis. ¿Todos los sistemas funcionan así?",
      "options": {
        "option:rtg-2026:m23:aula-04:c2:a": "Sí, todo índice de exposición sube con la dosis",
        "option:rtg-2026:m23:aula-04:c2:b": "No: el sentido de la escala varía según el fabricante",
        "option:rtg-2026:m23:aula-04:c2:c": "Sí, porque todos los fabricantes comparten un único índice",
        "option:rtg-2026:m23:aula-04:c2:d": "No, porque el índice mide el brillo de la pantalla"
      },
      "feedback": {
        "correct": "Sí: algunas escalas suben con la dosis mientras otras bajan.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m23:aula-05:c1": {
      "prompt": "¿Por qué ayuda un borde claro de colimación al revisar una imagen?",
      "options": {
        "option:rtg-2026:m23:aula-05:c1:a": "Muestra el campo real que cubrió el haz de rayos X",
        "option:rtg-2026:m23:aula-05:c1:b": "Delimita la capa externa de la piel del paciente",
        "option:rtg-2026:m23:aula-05:c1:c": "Indica el tamaño físico total del detector",
        "option:rtg-2026:m23:aula-05:c1:d": "Señala un defecto del detector en las orillas"
      },
      "feedback": {
        "correct": "Sí: el borde no expuesto delimita el campo exacto del haz que se utilizó.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m23:aula-05:c2": {
      "prompt": "En el banco, el campo quedó demasiado estrecho y la rótula (el hueso redondo) quedó fuera de la imagen. ¿Qué significa eso?",
      "options": {
        "option:rtg-2026:m23:aula-05:c2:a": "La región quedó bien protegida y la imagen es mejor",
        "option:rtg-2026:m23:aula-05:c2:b": "El brillo del maniquí aumentó debido al recorte",
        "option:rtg-2026:m23:aula-05:c2:c": "El detector tiene una línea de píxeles muertos",
        "option:rtg-2026:m23:aula-05:c2:d": "Falta parte de la región solicitada en la imagen"
      },
      "feedback": {
        "correct": "Sí: la anatomía que queda fuera del campo no aparece y no puede recuperarse.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m23:aula-06:c1": {
      "prompt": "Una imagen rechazada muestra bandas más claras en un borde. ¿Qué registro describe lo visible sin culpar a nadie?",
      "options": {
        "option:rtg-2026:m23:aula-06:c1:a": "El estudiante colocó mal la rejilla",
        "option:rtg-2026:m23:aula-06:c1:b": "El paciente se movió durante la exposición",
        "option:rtg-2026:m23:aula-06:c1:c": "Bandas más claras en un borde, por investigar",
        "option:rtg-2026:m23:aula-06:c1:d": "Objeto externo colocado sobre el campo"
      },
      "feedback": {
        "correct": "Sí: la anotación describe lo visible y deja la investigación de la causa al equipo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m23:aula-06:c2": {
      "prompt": "Duda describió la marca y la causa probable en una imagen rechazada. ¿Quién decide si se repite?",
      "options": {
        "option:rtg-2026:m23:aula-06:c2:a": "La propia Duda, si la marca parece grande",
        "option:rtg-2026:m23:aula-06:c2:b": "El paciente, si pide una imagen más nítida",
        "option:rtg-2026:m23:aula-06:c2:c": "El equipo, a partir de su descripción",
        "option:rtg-2026:m23:aula-06:c2:d": "El sistema, que repite de forma automática"
      },
      "feedback": {
        "correct": "Sí: el estudiante describe lo que ve y el equipo decide.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m23:aula-01": {
      "hook": "Completa la frase: el primer paso de la rutina de lectura verifica las marcas de...",
      "guided": {
        "prompt": "¿Qué paso abre la revisión de una imagen en esta rutina?",
        "options": {
          "option:rtg-2026:m23:aula-01:rg:a": "Valor del índice de exposición del sistema",
          "option:rtg-2026:m23:aula-01:rg:b": "Identificación y marcador de lado",
          "option:rtg-2026:m23:aula-01:rg:c": "Artefactos externos en la imagen",
          "option:rtg-2026:m23:aula-01:rg:d": "Posicionamiento y alineación del paciente"
        },
        "feedback": {
          "correct": "Sí: la identificación de la imagen y el marcador de lado van antes de cualquier anatomía.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En un turno de práctica aparece un diagrama de rodilla en lugar de una radiografía de tórax. ¿Sigue sirviendo la rutina de esta lección?",
        "options": {
          "option:rtg-2026:m23:aula-01:rt:a": "No, esta rutina es solo para exámenes de tórax",
          "option:rtg-2026:m23:aula-01:rt:b": "Solo el paso de búsqueda de artefactos",
          "option:rtg-2026:m23:aula-01:rt:c": "Solo si la imagen de rodilla se ve mal",
          "option:rtg-2026:m23:aula-01:rt:d": "Sí, exactamente en el mismo orden"
        },
        "feedback": {
          "correct": "Sí: el mismo orden sirve para cualquier región; solo cambia la anatomía solicitada.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m23:aula-02": {
      "hook": "Completa la frase: un collar sobre el campo es un objeto externo al...",
      "guided": {
        "prompt": "Un collar aparece en el campo de una radiografía. ¿Qué tipo de artefacto es?",
        "options": {
          "option:rtg-2026:m23:aula-02:rg:a": "Una marca de fallo del detector",
          "option:rtg-2026:m23:aula-02:rg:b": "Una estructura anatómica del cuerpo",
          "option:rtg-2026:m23:aula-02:rg:c": "Un objeto externo sobre el paciente",
          "option:rtg-2026:m23:aula-02:rg:d": "Un corte de rejilla en un lateral"
        },
        "feedback": {
          "correct": "Sí: el collar es una joya externa al cuerpo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En otra radiografía aparece un pequeño disco con un cable largo sobre el lado izquierdo del pecho del paciente. ¿Qué le dices al equipo?",
        "options": {
          "option:rtg-2026:m23:aula-02:rt:a": "Hay un electrodo con cable sobre el lado izquierdo del pecho",
          "option:rtg-2026:m23:aula-02:rt:b": "Ese cable es del corazón y forma parte del examen de hoy",
          "option:rtg-2026:m23:aula-02:rt:c": "Ya despegué el electrodo, así que podemos exponer ahora",
          "option:rtg-2026:m23:aula-02:rt:d": "No importa porque el cable es muy fino"
        },
        "feedback": {
          "correct": "Sí: informas la ubicación y el origen probable sin decidir el siguiente paso.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m23:aula-03": {
      "hook": "Completa la frase: la línea fina y recta de arriba abajo en el diagrama proviene del...",
      "guided": {
        "prompt": "¿De dónde proviene la línea fina y recta que cruza el diagrama?",
        "options": {
          "option:rtg-2026:m23:aula-03:rg:a": "De una costilla del paciente",
          "option:rtg-2026:m23:aula-03:rg:b": "Del detector, no del cuerpo",
          "option:rtg-2026:m23:aula-03:rg:c": "De un collar sobre el campo",
          "option:rtg-2026:m23:aula-03:rg:d": "Del movimiento respiratorio del paciente"
        },
        "feedback": {
          "correct": "Sí: esa línea recta no corresponde a ninguna estructura anatómica del paciente.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Aparecen bandas claras solo en un borde del diagrama. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m23:aula-03:rt:a": "Afirmo que la causa fue movimiento del paciente",
          "option:rtg-2026:m23:aula-03:rt:b": "Abro el detector para ver si la rejilla se movió",
          "option:rtg-2026:m23:aula-03:rt:c": "Recorto el borde afectado y envío la imagen",
          "option:rtg-2026:m23:aula-03:rt:d": "Describo la ubicación y aviso al equipo"
        },
        "feedback": {
          "correct": "Sí: describes lo que ves y el equipo investiga la causa.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m23:aula-04": {
      "hook": "Completa la frase: con muy poca radiación en el detector, una imagen digital se vuelve más...",
      "guided": {
        "prompt": "Con muy poca radiación llegando al detector, ¿qué notas primero en una imagen digital?",
        "options": {
          "option:rtg-2026:m23:aula-04:rg:a": "Más aspecto granulado",
          "option:rtg-2026:m23:aula-04:rg:b": "Menor brillo en todos los casos",
          "option:rtg-2026:m23:aula-04:rg:c": "Mayor contraste entre hueso y tejido blando",
          "option:rtg-2026:m23:aula-04:rg:d": "Una línea fina y recta de arriba abajo"
        },
        "feedback": {
          "correct": "Sí: menos radiación en el detector aumenta el ruido mientras el brillo se ajusta.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un compañero dice que una imagen clara significa exposición alta. ¿Cómo respondes?",
        "options": {
          "option:rtg-2026:m23:aula-04:rt:a": "Estoy de acuerdo, mayor brillo indica mayor exposición",
          "option:rtg-2026:m23:aula-04:rt:b": "Estoy de acuerdo, así que puedo bajar el kVp de inmediato",
          "option:rtg-2026:m23:aula-04:rt:c": "El brillo se ajusta solo; revisa el índice de exposición",
          "option:rtg-2026:m23:aula-04:rt:d": "No coincido, una imagen clara siempre tiene más ruido"
        },
        "feedback": {
          "correct": "Sí: el brillo lo ajusta el procesamiento, así que tu referencia es el índice de exposición.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m23:aula-05": {
      "hook": "Completa la frase: un campo demasiado estrecho deja parte de la región solicitada...",
      "guided": {
        "prompt": "¿Cuál es el riesgo de colimar un campo de manera demasiado estrecha?",
        "options": {
          "option:rtg-2026:m23:aula-05:rg:a": "Añadir más aspecto granulado en toda la imagen",
          "option:rtg-2026:m23:aula-05:rg:b": "Cortar parte de la anatomía solicitada",
          "option:rtg-2026:m23:aula-05:rg:c": "Quitar la escala del índice de exposición",
          "option:rtg-2026:m23:aula-05:rg:d": "Hacer desaparecer el marcador de lado automáticamente"
        },
        "feedback": {
          "correct": "Sí: la anatomía que queda fuera del haz no puede recuperarse después.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Se aplicó recorte electrónico en pantalla y desapareció el borde claro. ¿Qué ya no puedes hacer?",
        "options": {
          "option:rtg-2026:m23:aula-05:rt:a": "Ver el aspecto granulado en la imagen recortada",
          "option:rtg-2026:m23:aula-05:rt:b": "Comprobar el marcador de lado anatómico",
          "option:rtg-2026:m23:aula-05:rt:c": "Verificar el campo real del haz utilizado",
          "option:rtg-2026:m23:aula-05:rt:d": "Leer el índice de exposición en el sistema"
        },
        "feedback": {
          "correct": "Sí: sin el borde claro de colimación, el campo real ya no es visible.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m23:aula-06": {
      "hook": "Completa la frase: el análisis de imágenes rechazadas existe para que el servicio pueda...",
      "guided": {
        "prompt": "¿Para qué sirve el registro de imágenes rechazadas?",
        "options": {
          "option:rtg-2026:m23:aula-06:rg:a": "Ayudar al servicio a aprender de las causas",
          "option:rtg-2026:m23:aula-06:rg:b": "Señalar quién cometió más errores",
          "option:rtg-2026:m23:aula-06:rg:c": "Permitir que el estudiante decida cuándo repetir",
          "option:rtg-2026:m23:aula-06:rg:d": "Archivar imágenes deficientes solo para guardarlas"
        },
        "feedback": {
          "correct": "Sí: las causas registradas orientan mejoras en las rutinas y la formación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Aparece una línea fina y recta en imágenes consecutivas del mismo detector. ¿Cómo debes registrarla?",
        "options": {
          "option:rtg-2026:m23:aula-06:rt:a": "El paciente se movió en cada exposición",
          "option:rtg-2026:m23:aula-06:rt:b": "Objeto externo del paciente sobre el campo",
          "option:rtg-2026:m23:aula-06:rt:c": "Error del estudiante al disparar la exposición",
          "option:rtg-2026:m23:aula-06:rt:d": "Artefacto del equipo, informado a supervisión"
        },
        "feedback": {
          "correct": "Sí: la marca proviene del detector, y el equipo atiende las incidencias del equipamiento.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
