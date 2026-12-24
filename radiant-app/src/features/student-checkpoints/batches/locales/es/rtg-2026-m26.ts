// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M26_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m26",
  "unitId": "unit:rtg-2026:m26",
  "contentVersion": "rtg-2026-m26-v1",
  "locale": "es",
  "materialSha256": "131f41eed2066cddd570282ea065dc30ecda436cdef3cfe8b5b402b477e29abd",
  "presentation": {
    "title": "Estudios con contraste y fluoroscopia",
    "description": "Sigue el bario y el contraste yodado en el cuerpo, nombra la cadena de fluoroscopia, ve cómo el modo pulsado y la retención cambian la exposición, aprende dónde ubicarte y sigue estudios digestivos y urinarios.",
    "unitTitle": "Estudios con contraste y fluoroscopia",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Estudios con contraste y fluoroscopia."
    }
  },
  "activities": {
    "activity:rtg-2026:m26:aula-01": {
      "step:rtg-2026:m26:aula-01:abertura": {
        "kind": "presentation",
        "title": "Dos medios, dos caminos",
        "body": "Hoy aprenderás a seguir el recorrido que hace cada medio de contraste, bario o contraste yodado, en el cuerpo.",
        "dialogue": {
          "setting": "Sala de fluoroscopia del servicio docente",
          "lines": [
            {
              "text": "Hoy tenemos un examen con bario y otro con contraste intravenoso. ¿No son todos el mismo contraste?"
            },
            {
              "text": "Para nada. Cada medio entra por una vía distinta y sigue un camino diferente dentro del cuerpo."
            },
            {
              "text": "Sigamos cada uno en el diagrama. ¿Por dónde entra, adónde va y cómo sale?"
            }
          ]
        }
      },
      "step:rtg-2026:m26:aula-01:conceito": {
        "kind": "presentation",
        "title": "Dos medios, dos caminos",
        "body": "En rayos X se usan dos medios de contraste. El bario, por boca o enema, llena el tubo digestivo y sale en las heces. El contraste yodado suele entrar por una vena, circula en la sangre y los riñones lo filtran hacia uréteres y vejiga. En angiografías también entra por arteria, y en algunos estudios se da por boca o enema. Aquí, amarillo y azul son convenciones del diagrama, no colores reales.",
        "keyPoints": [
          "Bario: por boca o enema, llena el tubo digestivo y sale en las heces.",
          "Contraste yodado IV: pasa por la sangre y los riñones hacia el tracto urinario.",
          "El servicio define qué medio de contraste usa cada examen."
        ]
      },
      "interaction:rtg-2026:m26:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la unidad de preparación y contraste, ¿cuál era tu papel respecto al medio de contraste de un examen?",
        "help": "Piensa en lo que puedes hacer sin elegir, prescribir ni administrar contraste.",
        "feedback": {
          "correct": "Tú verificas y comunicas; el equipo clínico decide y administra el contraste.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la unidad de preparación y contraste, ¿cuál era tu papel respecto al medio de contraste de un examen?",
        "options": {
          "option:rtg-2026:m26:aula-01:i1:a": {
            "label": "Elegir el medio de contraste más adecuado para el paciente.",
            "explanation": "Elegir el medio es decisión del servicio, no tuya. Repasa los límites de tu papel."
          },
          "option:rtg-2026:m26:aula-01:i1:b": {
            "label": "Administrar el contraste cuando el equipo esté ocupado.",
            "explanation": "Administrar contraste no es una tarea del estudiante. Revisa qué corresponde a tu papel."
          },
          "option:rtg-2026:m26:aula-01:i1:c": {
            "label": "Verificar la preparación y avisar si algo no coincide.",
            "explanation": "Tú verificas y comunicas; el equipo clínico decide y administra el contraste."
          },
          "option:rtg-2026:m26:aula-01:i1:d": {
            "label": "Prescribir la dosis tras leer la solicitud de examen.",
            "explanation": "Prescribir corresponde al médico del equipo. Repasa quién toma cada decisión."
          }
        }
      },
      "interaction:rtg-2026:m26:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada frase según el medio de contraste que describe.",
        "help": "Un medio se traga; el otro entra por una vena.",
        "feedback": {
          "correct": "Separaste el medio que recorre el tubo digestivo del que pasa por la sangre y los riñones.",
          "incorrect": "Pregúntate por cada ítem: ¿el contraste permanece en el tubo digestivo o viaja por la sangre y los riñones?"
        },
        "prompt": "Clasifica cada frase según el medio de contraste que describe.",
        "categories": {
          "group:rtg-2026:m26:aula-01:i2:a": "Bario",
          "group:rtg-2026:m26:aula-01:i2:b": "Contraste yodado IV"
        },
        "items": {
          "item:rtg-2026:m26:aula-01:i2:3": "Es tragado por el paciente",
          "item:rtg-2026:m26:aula-01:i2:1": "Llena el interior del tubo digestivo",
          "item:rtg-2026:m26:aula-01:i2:5": "Llena riñones, uréteres y vejiga",
          "item:rtg-2026:m26:aula-01:i2:2": "Entra por enema en un estudio de colon",
          "item:rtg-2026:m26:aula-01:i2:4": "Viaja por la sangre hasta los riñones"
        }
      },
      "interaction:rtg-2026:m26:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada región del cuerpo con el medio de contraste y la vía usados en esta lección.",
        "help": "Empieza por el medio que se traga y el que entra por el recto.",
        "feedback": {
          "correct": "Cada región quedó relacionada con el medio de contraste y la vía que la llenan.",
          "incorrect": "Vuelve a leer el concepto: el bario entra por boca o enema; el contraste yodado suele viajar por la sangre."
        },
        "prompt": "Relaciona cada región del cuerpo con el medio de contraste y la vía usados en esta lección.",
        "pairs": {
          "pair:rtg-2026:m26:aula-01:i3:1": {
            "left": "Esófago, estómago y duodeno",
            "right": "Bario tragado"
          },
          "pair:rtg-2026:m26:aula-01:i3:2": {
            "left": "Colon y recto",
            "right": "Bario por enema rectal"
          },
          "pair:rtg-2026:m26:aula-01:i3:3": {
            "left": "Riñones, uréteres y vejiga",
            "right": "Contraste yodado IV filtrado por los riñones"
          },
          "pair:rtg-2026:m26:aula-01:i3:4": {
            "left": "Vasos sanguíneos en una angiografía",
            "right": "Contraste yodado en una vena o arteria"
          }
        }
      },
      "interaction:rtg-2026:m26:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Juzga cada afirmación sobre los dos medios de contraste.",
        "help": "Piensa en cuál de los dos medios se traga.",
        "feedback": {
          "correct": "Distinguiste tanto la vía de entrada como la de salida de cada medio.",
          "incorrect": "Repasa el concepto: el bario sigue el tubo digestivo, mientras que el contraste yodado IV pasa por los riñones."
        },
        "prompt": "Juzga cada afirmación sobre los dos medios de contraste.",
        "statements": {
          "statement:rtg-2026:m26:aula-01:i4:1": {
            "text": "El bario llena el tubo digestivo por dentro y sale en las heces.",
            "explanation": "Verdadero: el bario recorre el tubo digestivo y se expulsa en las heces."
          },
          "statement:rtg-2026:m26:aula-01:i4:2": {
            "text": "El bario se inyecta en una vena para llenar el tubo digestivo.",
            "explanation": "Falso: el bario se administra por boca o enema, nunca por vía intravenosa."
          },
          "statement:rtg-2026:m26:aula-01:i4:3": {
            "text": "Los riñones filtran el bario tragado antes de que salga del cuerpo.",
            "explanation": "Falso: el bario permanece en el tubo digestivo y sale en las heces; el contraste yodado IV es el que pasa por los riñones."
          },
          "statement:rtg-2026:m26:aula-01:i4:4": {
            "text": "El contraste yodado IV que llena la vejiga pasó antes por los riñones.",
            "explanation": "Verdadero: inyectado en una vena, el contraste yodado es filtrado por los riñones y desciende por los uréteres."
          }
        }
      },
      "interaction:rtg-2026:m26:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Dos días después de su estudio con bario, la Sra. Marta llama al servicio porque sus heces se ven claras. ¿Qué puedes informarle dentro de tu papel?",
        "help": "Piensa en cómo sale el bario del cuerpo.",
        "feedback": {
          "correct": "Exacto: el bario se elimina en las heces y puede volverlas claras durante algunos días.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Dos días después de su estudio con bario, la Sra. Marta llama al servicio porque sus heces se ven claras. ¿Qué puedes informarle dentro de tu papel?",
        "options": {
          "option:rtg-2026:m26:aula-01:i5:a": {
            "label": "El bario sale en las heces y puede aclararlas unos días.",
            "explanation": "Exacto: el bario se elimina en las heces y puede volverlas claras durante algunos días."
          },
          "option:rtg-2026:m26:aula-01:i5:b": {
            "label": "Ese color muestra que el contraste se filtró en los riñones.",
            "explanation": "El bario no pasa por los riñones; sale en las heces. Repasa el recorrido del bario."
          },
          "option:rtg-2026:m26:aula-01:i5:c": {
            "label": "Hay que repetir el examen porque el bario quedó retenido.",
            "explanation": "Las heces claras por sí solas no indican repetir el examen. Repasa cómo sale el bario del cuerpo."
          },
          "option:rtg-2026:m26:aula-01:i5:d": {
            "label": "El bario nunca cambia el color de las heces tras un examen.",
            "explanation": "Sí puede aclarar las heces durante unos días. Revisa de nuevo cómo se elimina el bario."
          }
        }
      },
      "step:rtg-2026:m26:aula-01:fecho": {
        "kind": "presentation",
        "title": "Dos caminos en el cuerpo",
        "body": "Ya puedes explicar que el bario recorre el tubo digestivo y sale en las heces, mientras que el contraste yodado IV pasa por la sangre y los riñones. El servicio decide qué medio se usa en cada examen.",
        "dialogue": {
          "lines": [
            {
              "text": "Conocer el recorrido te ayuda a entender el examen. Elegir el medio de contraste corresponde al servicio."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m26:aula-02": {
      "step:rtg-2026:m26:aula-02:abertura": {
        "kind": "presentation",
        "title": "La cadena de fluoroscopia",
        "body": "Hoy aprenderás a nombrar el tubo, el receptor, el monitor y el pedal de fluoroscopia, y a explicar qué hace cada uno.",
        "dialogue": {
          "setting": "Sala de fluoroscopia, servicio docente",
          "lines": [
            {
              "text": "Esto es la fluoroscopia: un video de rayos X en tiempo real que se ve en vivo en la pantalla."
            },
            {
              "text": "¿Video de rayos X? Pero ¿qué produce realmente el video, el tubo o la pantalla?"
            },
            {
              "text": "Cada parte cumple una tarea precisa en la cadena. Ubiquemos cada pieza en el diagrama."
            }
          ]
        }
      },
      "step:rtg-2026:m26:aula-02:conceito": {
        "kind": "presentation",
        "title": "Cuatro piezas en la cadena",
        "body": "En fluoroscopia, el tubo de rayos X emite el haz, que atraviesa la mesa y al paciente. En el lado opuesto, el receptor de imagen capta lo que pasó y lo convierte en señal. El monitor muestra esa señal como video en vivo, casi al instante. El pedal de fluoroscopia queda con quien opera y activa el haz; el pie va al pedal solo mientras se mira el monitor. En esta disposición, el tubo está bajo la mesa y el receptor sobre el paciente. En el orden enseñado aquí, la cadena va del pedal a la imagen.",
        "keyPoints": [
          "El tubo emite, el receptor capta y el monitor muestra.",
          "El pedal de fluoroscopia queda con quien opera y activa el haz.",
          "En esta disposición, el tubo está bajo la mesa y el receptor arriba."
        ]
      },
      "interaction:rtg-2026:m26:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la cadena de radiografía, ¿qué pieza queda detrás del paciente y registra el haz que lo atraviesa?",
        "help": "Piensa en el componente que recibe el haz frente al tubo de rayos X.",
        "feedback": {
          "correct": "Exacto: el detector recibe el haz y registra la imagen.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la cadena de radiografía, ¿qué pieza queda detrás del paciente y registra el haz que lo atraviesa?",
        "options": {
          "option:rtg-2026:m26:aula-02:i1:a": {
            "label": "El tubo, que emite y registra a la vez.",
            "explanation": "El tubo solo emite el haz. Repasa qué componente registra la imagen."
          },
          "option:rtg-2026:m26:aula-02:i1:b": {
            "label": "El detector.",
            "explanation": "Exacto: el detector recibe el haz y registra la imagen."
          },
          "option:rtg-2026:m26:aula-02:i1:c": {
            "label": "El colimador, que delimita el campo.",
            "explanation": "El colimador limita el campo, pero no registra la imagen. Repasa la cadena de imagen."
          },
          "option:rtg-2026:m26:aula-02:i1:d": {
            "label": "El generador, que suministra la tensión.",
            "explanation": "El generador alimenta el tubo y no registra la imagen. Revisa de nuevo."
          }
        }
      },
      "interaction:rtg-2026:m26:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Etiqueta las cuatro piezas de la cadena tocando una ficha y luego su punto correspondiente.",
        "help": "Sigue el cono amarillo: ¿dónde empieza y dónde termina?",
        "feedback": {
          "correct": "Cada componente quedó en su lugar dentro de la cadena.",
          "incorrect": "Al menos una etiqueta quedó en el punto equivocado: recuerda que el haz nace abajo y sube."
        },
        "prompt": "Etiqueta las cuatro piezas de la cadena tocando una ficha y luego su punto correspondiente.",
        "points": {
          "point:rtg-2026:m26:aula-02:i2:1": "bajo la mesa, la caja donde nace el cono amarillo",
          "point:rtg-2026:m26:aula-02:i2:2": "arriba, la carcasa ancha situada sobre el paciente",
          "point:rtg-2026:m26:aula-02:i2:3": "a la derecha, la pantalla montada en un soporte alto",
          "point:rtg-2026:m26:aula-02:i2:4": "en el suelo, el pequeño interruptor junto a los zapatos"
        },
        "labels": {
          "label:rtg-2026:m26:aula-02:i2:2": "Receptor",
          "label:rtg-2026:m26:aula-02:i2:3": "Monitor",
          "label:rtg-2026:m26:aula-02:i2:1": "Tubo",
          "label:rtg-2026:m26:aula-02:i2:4": "Pedal"
        }
      },
      "interaction:rtg-2026:m26:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: En el orden enseñado en esta lección, ordena el recorrido del haz desde el pedal hasta la imagen.",
        "help": "Primero algo activa el haz; al final, alguien ve la imagen.",
        "feedback": {
          "correct": "Del pedal a la imagen en pantalla, toda la cadena quedó en orden.",
          "incorrect": "Empieza por lo que enciende el haz y termina en lo que muestra la imagen."
        },
        "prompt": "En el orden enseñado en esta lección, ordena el recorrido del haz desde el pedal hasta la imagen.",
        "items": {
          "item:rtg-2026:m26:aula-02:i3:5": "El monitor muestra la imagen en video en vivo",
          "item:rtg-2026:m26:aula-02:i3:2": "El tubo emite el haz",
          "item:rtg-2026:m26:aula-02:i3:3": "El haz atraviesa la mesa y al paciente",
          "item:rtg-2026:m26:aula-02:i3:1": "El operador presiona el pedal de fluoroscopia",
          "item:rtg-2026:m26:aula-02:i3:4": "El receptor capta el haz transmitido"
        }
      },
      "interaction:rtg-2026:m26:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada función según el momento de la cadena en que ocurre.",
        "help": "El haz sale de un lado y se capta en el otro.",
        "feedback": {
          "correct": "Separaste lo que ocurre antes del paciente de lo que ocurre después.",
          "incorrect": "Sigue la cadena: activar y emitir pasan antes de que el haz llegue al paciente; captar y mostrar vienen después."
        },
        "prompt": "Clasifica cada función según el momento de la cadena en que ocurre.",
        "categories": {
          "group:rtg-2026:m26:aula-02:i4:a": "Antes de cruzar al paciente",
          "group:rtg-2026:m26:aula-02:i4:b": "Después de cruzar al paciente"
        },
        "items": {
          "item:rtg-2026:m26:aula-02:i4:4": "Muestra el video en vivo",
          "item:rtg-2026:m26:aula-02:i4:2": "Activa la emisión del haz",
          "item:rtg-2026:m26:aula-02:i4:1": "Emite el haz de rayos X",
          "item:rtg-2026:m26:aula-02:i4:3": "Capta lo que atravesó"
        }
      },
      "interaction:rtg-2026:m26:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: El Sr. Jorge está acostado en la mesa y quiere saber cómo funciona el equipo. Responde como estudiante, dentro de tu papel.",
        "help": "Piensa qué pieza emite el haz y cuál solo muestra la imagen.",
        "feedback": {
          "correct": "Explicaste la cadena dentro de tu papel: el monitor muestra, el tubo emite y el operador controla el pedal.",
          "incorrect": "Repasa la cadena: el tubo emite, el receptor capta, el monitor muestra y el operador controla el pedal."
        },
        "prompt": "El Sr. Jorge está acostado en la mesa y quiere saber cómo funciona el equipo. Responde como estudiante, dentro de tu papel.",
        "name": "Sr. Jorge",
        "turns": {
          "turn:rtg-2026:m26:aula-02:i5:1": {
            "line": "Disculpe, ¿esa pantalla es la que me envía la radiación?",
            "options": {
              "option:rtg-2026:m26:aula-02:i5:1a": {
                "label": "La pantalla solo muestra; el haz sale del tubo bajo la mesa.",
                "reply": "Ah, entonces la pantalla solo muestra un video de lo que atraviesa mi cuerpo."
              },
              "option:rtg-2026:m26:aula-02:i5:1b": {
                "label": "Sí, la pantalla también emite radiación, solo que mucho menos que el tubo.",
                "reply": "¿Mucho menos? Entonces, ¿todavía sale un poco desde la pantalla?"
              },
              "option:rtg-2026:m26:aula-02:i5:1c": {
                "label": "El receptor que está sobre usted es el que emite el haz hacia la mesa.",
                "reply": "¿La pieza de arriba? Pensé que solo miraba desde arriba."
              }
            }
          },
          "turn:rtg-2026:m26:aula-02:i5:2": {
            "line": "¿Y quién decide en qué momento se enciende el haz?",
            "options": {
              "option:rtg-2026:m26:aula-02:i5:2a": {
                "label": "El equipo se enciende automáticamente en cuanto usted se mueve sobre la mesa.",
                "reply": "¿Por sí solo? Entonces mejor me quedo completamente quieto."
              },
              "option:rtg-2026:m26:aula-02:i5:2b": {
                "label": "El monitor controla el haz y lo enciende cada vez que busca una vista nueva.",
                "reply": "¿La pantalla lo controla? No tenía idea de que mandara en el equipo."
              },
              "option:rtg-2026:m26:aula-02:i5:2c": {
                "label": "Quien opera presiona el pedal, siguiendo el protocolo del servicio.",
                "reply": "Entiendo, así que siempre hay alguien controlando el pedal."
              }
            }
          }
        }
      },
      "step:rtg-2026:m26:aula-02:fecho": {
        "kind": "presentation",
        "title": "La cadena en orden",
        "body": "Ya puedes nombrar el tubo, el receptor, el monitor y el pedal de fluoroscopia, e indicar la tarea de cada pieza: el tubo emite, el receptor capta, el monitor muestra y quien opera activa el haz con el pedal.",
        "dialogue": {
          "lines": [
            {
              "text": "En cuanto sabes qué hace cada pieza, la sala de fluoroscopia deja de ser un misterio."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m26:aula-03": {
      "step:rtg-2026:m26:aula-03:abertura": {
        "kind": "presentation",
        "title": "Pulsar y retener la imagen",
        "body": "Hoy aprenderás a explicar cómo la fluoroscopia pulsada, la retención de la última imagen y el tiempo de pedal cambian la exposición.",
        "dialogue": {
          "setting": "Sala de fluoroscopia, servicio docente",
          "lines": [
            {
              "text": "La imagen se quedó quieta en la pantalla. ¿Se trabó el equipo?"
            },
            {
              "text": "No se trabó: es la retención de la última imagen. Además, el haz puede ir por pulsos en vez de quedar encendido sin pausa."
            },
            {
              "text": "Mira el diagrama: ¿cómo cambia el haz y qué conserva la pantalla?"
            }
          ]
        }
      },
      "step:rtg-2026:m26:aula-03:conceito": {
        "kind": "presentation",
        "title": "Pulsos, retención de imagen y tiempo",
        "body": "En fluoroscopia continua, el haz queda activo sin pausa. El tiempo corre en horizontal y el haz activo en vertical. En fluoroscopia pulsada, pulsos breves alternan con pausas sin haz: menos pulsos por segundo implican menos exposición. La retención de la última imagen deja el último cuadro en pantalla para revisarlo sin nueva exposición. Menos tiempo de haz activo significa menos exposición, por eso el pedal se pisa solo mirando el monitor. Estudios como el de deglución exigen más pulsos.",
        "keyPoints": [
          "Fluoroscopia pulsada: hay pausas sin haz entre pulsos.",
          "Retención de la última imagen: permite revisar sin otra exposición.",
          "Menos tiempo de haz activo significa menos exposición."
        ]
      },
      "interaction:rtg-2026:m26:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior, ¿qué pieza de la cadena muestra el video en vivo a quien opera?",
        "help": "Piensa en la pieza que mira quien opera el equipo.",
        "feedback": {
          "correct": "Exacto: el monitor muestra la señal captada como video en vivo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior, ¿qué pieza de la cadena muestra el video en vivo a quien opera?",
        "options": {
          "option:rtg-2026:m26:aula-03:i1:a": {
            "label": "El tubo, bajo la mesa.",
            "explanation": "El tubo emite el haz. Repasa qué pieza muestra la imagen."
          },
          "option:rtg-2026:m26:aula-03:i1:b": {
            "label": "El receptor, sobre el paciente.",
            "explanation": "El receptor capta el haz transmitido. Revisa de nuevo."
          },
          "option:rtg-2026:m26:aula-03:i1:c": {
            "label": "El monitor.",
            "explanation": "Exacto: el monitor muestra la señal captada como video en vivo."
          },
          "option:rtg-2026:m26:aula-03:i1:d": {
            "label": "El pedal, en el suelo.",
            "explanation": "El pedal enciende el haz. Repasa qué pieza muestra el video."
          }
        }
      },
      "interaction:rtg-2026:m26:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Juzga cada afirmación sobre la fluoroscopia pulsada.",
        "help": "Piensa qué ocurre entre dos pulsos consecutivos.",
        "feedback": {
          "correct": "Separaste el pulso de la pausa y viste cómo influye la frecuencia de pulsos en la exposición.",
          "incorrect": "Repasa el concepto: la fluoroscopia pulsada tiene pausas sin haz, y menos pulsos por segundo reducen la exposición."
        },
        "prompt": "Juzga cada afirmación sobre la fluoroscopia pulsada.",
        "statements": {
          "statement:rtg-2026:m26:aula-03:i2:1": {
            "text": "En fluoroscopia pulsada, hay pausas sin haz entre los pulsos.",
            "explanation": "Verdadero: el haz se emite en pulsos cortos con pausas sin haz entre ellos."
          },
          "statement:rtg-2026:m26:aula-03:i2:2": {
            "text": "Pulsar significa volver más intenso el mismo haz continuo, sin pausas.",
            "explanation": "Falso: pulsar activa el haz en pulsos breves con pausas, no más intenso sin interrupción."
          },
          "statement:rtg-2026:m26:aula-03:i2:3": {
            "text": "Menos pulsos por segundo tienden a reducir la exposición.",
            "explanation": "Verdadero: espaciar más los pulsos deja menos tiempo total de haz activo."
          },
          "statement:rtg-2026:m26:aula-03:i2:4": {
            "text": "La fluoroscopia pulsada mantiene el haz encendido durante las pausas.",
            "explanation": "Falso: el haz está apagado durante las pausas, y eso es lo que reduce la exposición."
          }
        }
      },
      "interaction:rtg-2026:m26:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ronda rápida: Marca verdadero o falso en cada afirmación sobre pulsos, retención de la última imagen y tiempo de haz activo.",
        "help": "Lee cada frase con atención y pregúntate si el haz está encendido.",
        "feedback": {
          "correct": "Mantuviste el ritmo y separaste lo que reduce la exposición de lo que no la reduce.",
          "incorrect": "Revisa cada comentario: las pausas, la retención de la última imagen y el tiempo de haz actúan cada uno a su manera."
        },
        "prompt": "Marca verdadero o falso en cada afirmación sobre pulsos, retención de la última imagen y tiempo de haz activo.",
        "statements": {
          "statement:rtg-2026:m26:aula-03:i3:1": {
            "text": "La última imagen retenida puede revisarse sin nuevo haz.",
            "explanation": "Verdadero: con el haz apagado, la imagen retenida sigue en pantalla para revisarla."
          },
          "statement:rtg-2026:m26:aula-03:i3:2": {
            "text": "Menos pulsos por segundo aumentan la exposición del paciente.",
            "explanation": "Falso: menos pulsos por segundo implican menos tiempo de haz activo, así que la exposición baja."
          },
          "statement:rtg-2026:m26:aula-03:i3:3": {
            "text": "Menos tiempo de haz activo significa menos exposición.",
            "explanation": "Verdadero: un menor tiempo de haz activo reduce directamente la exposición."
          },
          "statement:rtg-2026:m26:aula-03:i3:4": {
            "text": "Un estudio de deglución puede requerir más pulsos por segundo.",
            "explanation": "Verdadero: algunos exámenes, como el estudio de deglución, necesitan frecuencias de pulso mayores."
          },
          "statement:rtg-2026:m26:aula-03:i3:5": {
            "text": "Revisar una imagen retenida exige hacer una nueva exposición.",
            "explanation": "Falso: una imagen retenida se revisa en el monitor sin otra exposición."
          },
          "statement:rtg-2026:m26:aula-03:i3:6": {
            "text": "La tasa de pulsos por segundo es la misma en todo examen.",
            "explanation": "Falso: el ajuste varía según el examen y el servicio define la tasa."
          }
        }
      },
      "interaction:rtg-2026:m26:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: Selecciona todas las medidas que reducen la exposición del paciente, según esta lección.",
        "help": "Busca acciones que acorten el tiempo en que el haz permanece activo.",
        "feedback": {
          "correct": "Seleccionaste lo que reduce el tiempo de haz activo y dejaste fuera lo que lo aumenta.",
          "incorrect": "Pregúntate por cada opción: ¿recorta el tiempo de haz activo o lo aumenta?"
        },
        "prompt": "Selecciona todas las medidas que reducen la exposición del paciente, según esta lección.",
        "options": {
          "option:rtg-2026:m26:aula-03:i4:a": {
            "label": "Mantener el pie en el pedal mientras se conversa sin mirar",
            "explanation": "Presionar el pedal mantiene el haz activo: conversar con el pedal pisado solo añade exposición."
          },
          "option:rtg-2026:m26:aula-03:i4:b": {
            "label": "Revisar la última imagen retenida en vez de pisar otra vez",
            "explanation": "La retención de la última imagen permite revisar sin otra exposición y ahorra dosis."
          },
          "option:rtg-2026:m26:aula-03:i4:c": {
            "label": "Reducir el tiempo total de haz activo",
            "explanation": "Menos tiempo de haz activo significa menos exposición."
          },
          "option:rtg-2026:m26:aula-03:i4:d": {
            "label": "Pisar el pedal más veces para ver más nítida la pantalla",
            "explanation": "Pisar más veces añade tiempo de haz activo en lugar de reducir la exposición."
          },
          "option:rtg-2026:m26:aula-03:i4:e": {
            "label": "Pausas sin haz entre pulsos en la fluoroscopia pulsada",
            "explanation": "Las pausas mantienen el haz apagado entre pulsos, lo que reduce la exposición."
          }
        }
      },
      "interaction:rtg-2026:m26:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En el estudio de deglución del Sr. Jorge, el equipo usa más pulsos por segundo que en un estudio de estómago. Duda se sorprende. ¿Qué explicación coincide con la lección?",
        "help": "Piensa en el movimiento rápido que debe registrar un estudio de deglución.",
        "feedback": {
          "correct": "Exacto: exámenes como el estudio de deglución necesitan más pulsos y el servicio define la tasa.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En el estudio de deglución del Sr. Jorge, el equipo usa más pulsos por segundo que en un estudio de estómago. Duda se sorprende. ¿Qué explicación coincide con la lección?",
        "options": {
          "option:rtg-2026:m26:aula-03:i5:a": {
            "label": "Menos pulsos bajan la exposición, pero ciertos estudios piden más.",
            "explanation": "Exacto: exámenes como el estudio de deglución necesitan más pulsos y el servicio define la tasa."
          },
          "option:rtg-2026:m26:aula-03:i5:b": {
            "label": "El equipo se equivocó: usar más pulsos nunca es adecuado.",
            "explanation": "Algunos estudios, como el de deglución, requieren más pulsos. Repasa el concepto."
          },
          "option:rtg-2026:m26:aula-03:i5:c": {
            "label": "Más pulsos mantienen el haz apagado por intervalos más largos.",
            "explanation": "Más pulsos significan más tiempo de haz activo, no menos. Revisa de nuevo."
          },
          "option:rtg-2026:m26:aula-03:i5:d": {
            "label": "La tasa de pulsos por segundo es idéntica en todos los exámenes.",
            "explanation": "La tasa de pulsos varía según el estudio y el servicio fija el ajuste. Repasa el concepto."
          }
        }
      },
      "step:rtg-2026:m26:aula-03:fecho": {
        "kind": "presentation",
        "title": "Pulsos, imágenes retenidas y tiempo",
        "body": "Ya puedes explicar que la fluoroscopia pulsada intercala pausas sin haz, la retención de la última imagen permite revisar sin nueva exposición y un menor tiempo de haz activo reduce la exposición.",
        "dialogue": {
          "lines": [
            {
              "text": "Ahorrar dosis viene de pequeños hábitos repetidos cada vez que el pie toca el pedal."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m26:aula-04": {
      "step:rtg-2026:m26:aula-04:abertura": {
        "kind": "presentation",
        "title": "Dónde ubicarse en la sala",
        "body": "Hoy aprenderás a señalar dónde es más intensa la radiación dispersa y qué barreras y distancias protegen al equipo.",
        "dialogue": {
          "setting": "Sala de fluoroscopia con el haz activo",
          "lines": [
            {
              "text": "Me pondré pegada a la mesa del lado del tubo para ver mejor al paciente."
            },
            {
              "text": "Un momento. ¿De dónde viene realmente la radiación que nos llega cuando el haz está activo?"
            },
            {
              "text": "Veamos de dónde sale y dónde llega con más intensidad."
            }
          ]
        }
      },
      "step:rtg-2026:m26:aula-04:conceito": {
        "kind": "presentation",
        "title": "Radiación dispersa y barreras",
        "body": "En fluoroscopia, la mayor parte de la radiación que llega al equipo es radiación dispersa que sale del paciente. Con el tubo bajo la mesa, la dispersión es más intensa del lado del tubo a la altura de las piernas y más débil sobre la mesa. Las barreras se suman: delantal plomado, protector de tiroides, cortina plomada lateral de la mesa y mampara plomada. La distancia también ayuda: en este modelo, la lectura baja con el cuadrado de la distancia, así que duplicarla deja una cuarta parte. El personal usa lo que define el servicio y el estudiante se ubica donde indique la supervisión.",
        "keyPoints": [
          "La radiación dispersa sale del paciente y es más intensa del lado del tubo.",
          "Delantal plomado, protector de tiroides, cortina lateral y mampara se suman a la distancia.",
          "Más débil no significa cero: el blindaje superior sigue importando."
        ]
      },
      "interaction:rtg-2026:m26:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la unidad de dosimetría usaste un modelo de fuente puntual. ¿Qué ocurre con la lectura cuando se duplica la distancia?",
        "help": "Piensa en el cuadrado de la distancia, que aplica en este modelo.",
        "feedback": {
          "correct": "Exacto: en este modelo, duplicar la distancia deja una cuarta parte de la lectura.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la unidad de dosimetría usaste un modelo de fuente puntual. ¿Qué ocurre con la lectura cuando se duplica la distancia?",
        "options": {
          "option:rtg-2026:m26:aula-04:i1:a": {
            "label": "Cae a una cuarta parte de la lectura anterior.",
            "explanation": "Exacto: en este modelo, duplicar la distancia deja una cuarta parte de la lectura."
          },
          "option:rtg-2026:m26:aula-04:i1:b": {
            "label": "Cae a la mitad de la lectura anterior.",
            "explanation": "Reducir a la mitad corresponde a capas de blindaje, no a la distancia. Repasa la ley del inverso del cuadrado."
          },
          "option:rtg-2026:m26:aula-04:i1:c": {
            "label": "Se duplica porque la radiación se dispersa más.",
            "explanation": "La lectura disminuye al aumentar la distancia. Revisa de nuevo."
          },
          "option:rtg-2026:m26:aula-04:i1:d": {
            "label": "Sigue igual porque el haz no ha cambiado.",
            "explanation": "La lectura cambia con la distancia. Repasa el modelo."
          }
        }
      },
      "interaction:rtg-2026:m26:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ajusta el control: En este modelo, la radiación dispersa sale del paciente como de una fuente puntual. Desde 1 m, encuentra el menor paso hacia atrás en la escala que ya baja la lectura por debajo de la mitad.",
        "help": "Eleva al cuadrado cuántas veces creció la distancia y mira si supera 2.",
        "feedback": {
          "correct": "Exacto: en este modelo, pasar de 1 m a 1,5 m ya baja la lectura por debajo de la mitad, cerca de 44 %.",
          "incorrect": "Todavía no: compara la lectura de cada paso con la mitad y detente en el primero que caiga por debajo."
        },
        "prompt": "En este modelo, la radiación dispersa sale del paciente como de una fuente puntual. Desde 1 m, encuentra el menor paso hacia atrás en la escala que ya baja la lectura por debajo de la mitad.",
        "hints": {
          "tooLow": "A 1 m la lectura sigue al 100 %: da el primer paso hacia atrás.",
          "tooHigh": "Aquí la lectura ya está muy por debajo de la mitad, pero no es el paso más pequeño: acércate un paso."
        }
      },
      "interaction:rtg-2026:m26:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Encuentra los riesgos: Con el haz activo, toca todas las zonas del diagrama a las que llega la radiación dispersa procedente del paciente.",
        "help": "Sigue cada rayo que sale del paciente hasta donde termina.",
        "feedback": {
          "correct": "Señalaste dónde llega la radiación dispersa y dejaste fuera las zonas protegidas por distancia y barreras.",
          "incorrect": "Mira el diagrama de nuevo: toca donde los rayos alcanzan una parte del cuerpo o espacio abierto, no las zonas tras las barreras."
        },
        "prompt": "Con el haz activo, toca todas las zonas del diagrama a las que llega la radiación dispersa procedente del paciente.",
        "regions": {
          "region:rtg-2026:m26:aula-04:i3:1": {
            "label": "Piernas del operador tras la cortina",
            "explanation": "En el diagrama, los rayos intensos se detienen en la cortina plomada lateral de la mesa y no alcanzan las piernas."
          },
          "region:rtg-2026:m26:aula-04:i3:2": {
            "label": "Debajo de la mesa, lado del tubo",
            "explanation": "Los rayos gruesos pasan justo por allí: con el tubo bajo la mesa, la radiación dispersa es más intensa a la altura de las piernas."
          },
          "region:rtg-2026:m26:aula-04:i3:3": {
            "label": "Persona ubicada detrás de la mampara",
            "explanation": "En el diagrama ningún rayo llega hasta ese punto: la distancia y la mampara plomada reducen mucho lo que alcanza esa zona."
          },
          "region:rtg-2026:m26:aula-04:i3:4": {
            "label": "Cuello del operador",
            "explanation": "Los rayos finos superiores siguen llegando al cuello: más débil no significa cero, y por eso existe el protector de tiroides."
          }
        }
      },
      "interaction:rtg-2026:m26:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: Selecciona todas las medidas que reducen la radiación dispersa que llega al equipo, según esta lección.",
        "help": "La distancia y las barreras reducen la exposición; acercarse u omitir blindaje no.",
        "feedback": {
          "correct": "Seleccionaste la distancia y las barreras, y dejaste fuera acercarse a la fuente u omitir protección.",
          "incorrect": "Pregúntate por cada opción: ¿añade distancia o bloquea la dispersión, o aumenta la exposición?"
        },
        "prompt": "Selecciona todas las medidas que reducen la radiación dispersa que llega al equipo, según esta lección.",
        "options": {
          "option:rtg-2026:m26:aula-04:i4:a": {
            "label": "Quedarse junto al tubo para ver mejor usando un delantal",
            "explanation": "La radiación dispersa es más intensa cerca del tubo y el delantal solo no lo compensa. Ubícate donde indique la supervisión."
          },
          "option:rtg-2026:m26:aula-04:i4:b": {
            "label": "Aumentar la distancia al paciente cuando la supervisión lo permita",
            "explanation": "La distancia reduce la dispersión: en este modelo, duplicar la distancia deja una cuarta parte de la lectura."
          },
          "option:rtg-2026:m26:aula-04:i4:c": {
            "label": "Usar el delantal plomado y protector de tiroides del servicio",
            "explanation": "Las barreras que se visten blindan el torso y el cuello donde llega la radiación dispersa."
          },
          "option:rtg-2026:m26:aula-04:i4:d": {
            "label": "Omitir el protector de tiroides porque arriba la dispersión baja",
            "explanation": "Más débil no es cero: el protector de tiroides sigue aplicándose según el protocolo del servicio."
          },
          "option:rtg-2026:m26:aula-04:i4:e": {
            "label": "Ubicarse detrás de la mampara plomada cuando la supervisión indique",
            "explanation": "Una mampara plomada reduce mucho la radiación dispersa que llega a quien está detrás."
          }
        }
      },
      "interaction:rtg-2026:m26:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda lleva un delantal plomado y pregunta dónde ubicarse. Responde como estudiante compañero.",
        "help": "Piensa quién define tu ubicación y qué protege el protector de tiroides.",
        "feedback": {
          "correct": "Confirmaste la ubicación con la supervisión y mantuviste el protector de tiroides aunque la dispersión sea más débil.",
          "incorrect": "Repasa la lección: la supervisión indica dónde ubicarse y más débil nunca significa cero."
        },
        "prompt": "Duda lleva un delantal plomado y pregunta dónde ubicarse. Responde como estudiante compañero.",
        "turns": {
          "turn:rtg-2026:m26:aula-04:i5:1": {
            "line": "Me voy a quedar pegada a la mesa del lado del tubo para ver mejor al paciente. ¿Te parece bien?",
            "options": {
              "option:rtg-2026:m26:aula-04:i5:1a": {
                "label": "Veamos dónde indica la supervisión y usemos las barreras del servicio.",
                "reply": "De acuerdo, le preguntaré a la Profa. Lia dónde debo ubicarme."
              },
              "option:rtg-2026:m26:aula-04:i5:1b": {
                "label": "Claro, usar un delantal plomado protege exactamente igual en cualquier lugar de la sala.",
                "reply": "Entonces me quedaré pegada a la mesa."
              },
              "option:rtg-2026:m26:aula-04:i5:1c": {
                "label": "Claro, la radiación dispersa es idéntica en toda la sala, así que da exactamente igual.",
                "reply": "¿Igual en toda la sala? Así resulta mucho más fácil."
              }
            }
          },
          "turn:rtg-2026:m26:aula-04:i5:2": {
            "line": "La dispersión sobre la mesa es más débil. ¿Puedo prescindir del protector de tiroides hoy?",
            "options": {
              "option:rtg-2026:m26:aula-04:i5:2a": {
                "label": "Claro, si el examen es breve, porque en poco tiempo no llega nada al cuello.",
                "reply": "Entonces hoy no me lo pongo, ya que este examen es rápido."
              },
              "option:rtg-2026:m26:aula-04:i5:2b": {
                "label": "No: más débil no es cero, y el protocolo fija el protector.",
                "reply": "De acuerdo, me pondré el protector de tiroides antes de entrar."
              },
              "option:rtg-2026:m26:aula-04:i5:2c": {
                "label": "Claro, porque el protector de tiroides solo bloquea la dispersión bajo la mesa.",
                "reply": "¿Solo desde abajo? Qué bien saberlo, entonces lo dejo fuera."
              }
            }
          }
        }
      },
      "step:rtg-2026:m26:aula-04:fecho": {
        "kind": "presentation",
        "title": "Distancia y barreras",
        "body": "Ya puedes señalar que la radiación dispersa es más intensa del lado del tubo y recordar que el delantal plomado, el protector de tiroides, la cortina plomada lateral de la mesa, la mampara plomada y la distancia se suman. La supervisión indica dónde ubicarte.",
        "dialogue": {
          "lines": [
            {
              "text": "Saber de dónde viene la radiación es el primer paso para elegir dónde no estar."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m26:aula-05": {
      "step:rtg-2026:m26:aula-05:abertura": {
        "kind": "presentation",
        "title": "Estudios con contraste del tubo digestivo",
        "body": "Hoy aprenderás a ordenar el recorrido del bario tragado y a identificar tu papel al verificar la preparación.",
        "dialogue": {
          "setting": "Sala de fluoroscopia, estudio de estómago",
          "lines": [
            {
              "text": "¿Voy a beber ese líquido espeso? Escuché que se puede ver bajar por la pantalla.",
              "name": "Sr. Jorge"
            },
            {
              "text": "Sí, claro. El radiólogo sigue el bario en el monitor mientras usted lo bebe."
            },
            {
              "text": "¿Y el ayuno y la preparación? ¿Quién verifica todo eso?"
            },
            {
              "text": "Sigamos el bario y veamos qué pasos te corresponden."
            }
          ]
        }
      },
      "step:rtg-2026:m26:aula-05:conceito": {
        "kind": "presentation",
        "title": "Recorrido del bario y preparación",
        "body": "En un estudio del tracto digestivo superior, el paciente bebe bario, que baja por el esófago y el estómago hasta el duodeno mientras el radiólogo observa en pantalla. La mesa se inclina y se toman imágenes una vez que el bario recubre el tubo. En un estudio de colon, el bario entra por gravedad a través de una pequeña sonda rectal mientras el paciente adopta varias posiciones, y al final expulsa lo que queda. La preparación, como ayuno o preparación intestinal, viene del protocolo: tú verificas si se cumplió y avisas al equipo si faltó.",
        "keyPoints": [
          "Bario tragado: esófago, estómago y duodeno.",
          "Estudio de colon: sonda rectal y varias posiciones corporales.",
          "La preparación viene del protocolo; tú verificas y avisas al equipo."
        ]
      },
      "interaction:rtg-2026:m26:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Según la primera lección, ¿cómo sale del cuerpo el bario administrado por boca o por enema?",
        "help": "Piensa por dónde viajó el bario dentro del cuerpo.",
        "feedback": {
          "correct": "Exacto: el bario se expulsa en las heces.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Según la primera lección, ¿cómo sale del cuerpo el bario administrado por boca o por enema?",
        "options": {
          "option:rtg-2026:m26:aula-05:i1:a": {
            "label": "En la orina, a través de los riñones.",
            "explanation": "Ese es el camino del contraste yodado IV. Repasa el bario."
          },
          "option:rtg-2026:m26:aula-05:i1:b": {
            "label": "En el sudor a lo largo del día.",
            "explanation": "El bario no se elimina en el sudor. Revisa de nuevo."
          },
          "option:rtg-2026:m26:aula-05:i1:c": {
            "label": "Al espirarlo en forma de gas.",
            "explanation": "El bario no se espira. Repasa su vía de salida."
          },
          "option:rtg-2026:m26:aula-05:i1:d": {
            "label": "En las heces.",
            "explanation": "Exacto: el bario se expulsa en las heces."
          }
        }
      },
      "interaction:rtg-2026:m26:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: En un estudio del tracto digestivo superior, el bario baja por el esófago. Toca el siguiente órgano al que entra.",
        "help": "Sigue el conducto que baja desde el cuello: ¿en qué órgano desemboca?",
        "feedback": {
          "correct": "Exacto: después del esófago, el bario entra en el estómago y sigue hacia el duodeno.",
          "incorrect": "Esa no es la siguiente parada del bario tragado: sigue el recorrido hacia abajo desde el esófago."
        },
        "prompt": "En un estudio del tracto digestivo superior, el bario baja por el esófago. Toca el siguiente órgano al que entra.",
        "regions": {
          "region:rtg-2026:m26:aula-05:i2:1": "Hígado",
          "region:rtg-2026:m26:aula-05:i2:2": "Estómago",
          "region:rtg-2026:m26:aula-05:i2:3": "Intestino delgado",
          "region:rtg-2026:m26:aula-05:i2:4": "Intestino grueso"
        }
      },
      "interaction:rtg-2026:m26:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: En el orden enseñado en esta lección, ordena el recorrido del bario tragado.",
        "help": "El bario sigue el mismo camino que los alimentos tragados.",
        "feedback": {
          "correct": "El bario descendió en orden, desde la boca hasta el duodeno.",
          "incorrect": "Sigue el líquido hacia abajo, desde la boca hasta el inicio del intestino delgado."
        },
        "prompt": "En el orden enseñado en esta lección, ordena el recorrido del bario tragado.",
        "items": {
          "item:rtg-2026:m26:aula-05:i3:2": "Esófago",
          "item:rtg-2026:m26:aula-05:i3:3": "Estómago",
          "item:rtg-2026:m26:aula-05:i3:4": "Duodeno, inicio del intestino delgado",
          "item:rtg-2026:m26:aula-05:i3:1": "Boca, cuando el paciente bebe"
        }
      },
      "interaction:rtg-2026:m26:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada acción según a quién corresponde en un estudio digestivo con contraste.",
        "help": "Tú verificas y avisas; elegir y definir corresponden al servicio.",
        "feedback": {
          "correct": "Separaste lo que verificas y comunicas de lo que definen el protocolo y el equipo.",
          "incorrect": "Pregúntate por cada acción: ¿tú la verificas y comunicas, o define la preparación y el contraste?"
        },
        "prompt": "Clasifica cada acción según a quién corresponde en un estudio digestivo con contraste.",
        "categories": {
          "group:rtg-2026:m26:aula-05:i4:a": "Tu tarea",
          "group:rtg-2026:m26:aula-05:i4:b": "Protocolo o equipo"
        },
        "items": {
          "item:rtg-2026:m26:aula-05:i4:2": "Avisar a los colegas si la preparación está incompleta",
          "item:rtg-2026:m26:aula-05:i4:3": "Fijar las reglas de ayuno y preparación intestinal",
          "item:rtg-2026:m26:aula-05:i4:1": "Verificar con el paciente si cumplió la preparación",
          "item:rtg-2026:m26:aula-05:i4:4": "Elegir el medio de contraste del examen",
          "item:rtg-2026:m26:aula-05:i4:5": "Decidir qué mezcla y volumen de bario administrar"
        }
      },
      "interaction:rtg-2026:m26:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Juzga cada afirmación sobre un estudio de colon con bario.",
        "help": "Piensa por dónde entra el bario en cada estudio.",
        "feedback": {
          "correct": "Distinguiste el estudio de colon del estudio del tracto digestivo superior.",
          "incorrect": "Repasa el concepto: en el estudio de colon, el bario entra por sonda rectal y el paciente cambia varias veces de posición."
        },
        "prompt": "Juzga cada afirmación sobre un estudio de colon con bario.",
        "statements": {
          "statement:rtg-2026:m26:aula-05:i5:1": {
            "text": "En un estudio de colon, el bario entra por una pequeña sonda rectal.",
            "explanation": "Verdadero: una pequeña sonda rectal permite que el bario entre por gravedad."
          },
          "statement:rtg-2026:m26:aula-05:i5:2": {
            "text": "El paciente gira y cambia de posición varias veces durante el estudio.",
            "explanation": "Verdadero: reposicionar al paciente permite observar el colon desde distintos ángulos."
          },
          "statement:rtg-2026:m26:aula-05:i5:3": {
            "text": "Al finalizar, el paciente expulsa el bario que queda.",
            "explanation": "Verdadero: la mayor parte drena por la sonda y el paciente expulsa el resto en el baño."
          },
          "statement:rtg-2026:m26:aula-05:i5:4": {
            "text": "En un estudio de estómago, el bario entra por una sonda rectal.",
            "explanation": "Falso: en un estudio de estómago el bario se traga; la sonda rectal se usa en el estudio de colon."
          }
        }
      },
      "step:rtg-2026:m26:aula-05:fecho": {
        "kind": "presentation",
        "title": "Recorrido y preparación",
        "body": "Ya ordenas el recorrido del bario tragado de la boca al duodeno, distingues un estudio de colon y explicas que la preparación viene del protocolo mientras tú verificas y avisas al equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "La preparación es parte del examen. Verificarla con cuidado evita repetir estudios."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m26:aula-06": {
      "step:rtg-2026:m26:aula-06:abertura": {
        "kind": "presentation",
        "title": "El tracto urinario y el equipo",
        "body": "Hoy aprenderás a seguir las fases de un estudio urinario y a comunicar lo que observas sin interpretar la imagen.",
        "dialogue": {
          "setting": "Sala de fluoroscopia, estudio urinario",
          "lines": [
            {
              "text": "¿Me van a poner contraste en la vena y después tendré que orinar en medio del examen?",
              "name": "Sra. Marta"
            },
            {
              "text": "Puede ser, y el equipo le avisará el momento exacto para ir."
            },
            {
              "text": "Sigamos las fases del estudio y practiquemos qué le dices a ella."
            }
          ]
        }
      },
      "step:rtg-2026:m26:aula-06:conceito": {
        "kind": "presentation",
        "title": "Fases de un estudio urinario",
        "body": "En una urografía, una imagen abdominal inicial revisa la zona; luego el contraste yodado entra por una vena y los riñones lo filtran. Imágenes seriadas siguen el contraste por riñones, uréteres y vejiga. Con la vejiga llena, el paciente orina y una imagen posmiccional muestra la vejiga vacía. En la cistouretrografía miccional, el contraste entra en la vejiga mediante una sonda, con imágenes en las fases de llenado y micción. El radiólogo interpreta las imágenes; tú comunicas lo que dice el paciente y lo que observas, sin interpretar.",
        "keyPoints": [
          "Urografía: imagen inicial, contraste IV, serie e imagen posmiccional.",
          "Cistouretrografía miccional: sonda, llenado y micción.",
          "El radiólogo interpreta las imágenes."
        ]
      },
      "interaction:rtg-2026:m26:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Según la unidad de preparación, un paciente te cuenta antes de la urografía que tuvo una reacción al contraste en otro examen. ¿Qué haces?",
        "help": "Recuerda la evaluación previa de seguridad: registras y comunicas.",
        "feedback": {
          "correct": "Exacto: registras el dato y avisas al equipo para que evalúe antes de continuar.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Según la unidad de preparación, un paciente te cuenta antes de la urografía que tuvo una reacción al contraste en otro examen. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m26:aula-06:i1:a": {
            "label": "Seguir el examen y comentarlo luego al cambio de turno.",
            "explanation": "La información de seguridad debe comunicarse antes de continuar. Repasa la evaluación previa."
          },
          "option:rtg-2026:m26:aula-06:i1:b": {
            "label": "Anotar sus palabras exactas y avisar al equipo antes de seguir.",
            "explanation": "Exacto: registras el dato y avisas al equipo para que evalúe antes de continuar."
          },
          "option:rtg-2026:m26:aula-06:i1:c": {
            "label": "Decidir cancelar el examen y pedirle al paciente que se retire.",
            "explanation": "Tomar esa decisión no es tu papel: el equipo clínico evalúa. Revisa de nuevo."
          },
          "option:rtg-2026:m26:aula-06:i1:d": {
            "label": "Anotar que no hubo reacción para no preocupar a nadie.",
            "explanation": "Registrar algo distinto oculta información vital. Repasa las reglas de registro."
          }
        }
      },
      "interaction:rtg-2026:m26:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: En el orden enseñado en esta lección, ordena las fases de la urografía.",
        "help": "El contraste aparece solo tras la inyección y la vejiga vacía va al final.",
        "feedback": {
          "correct": "Todas las fases quedaron en orden, desde la imagen inicial hasta la posmiccional.",
          "incorrect": "Empieza por la imagen sin contraste y termina con la vejiga vacía."
        },
        "prompt": "En el orden enseñado en esta lección, ordena las fases de la urografía.",
        "items": {
          "item:rtg-2026:m26:aula-06:i2:4": "El paciente orina cuando la vejiga está llena",
          "item:rtg-2026:m26:aula-06:i2:2": "Inyección de contraste yodado en una vena",
          "item:rtg-2026:m26:aula-06:i2:3": "Imágenes seriadas mientras el contraste recorre el tracto urinario",
          "item:rtg-2026:m26:aula-06:i2:1": "Imagen abdominal inicial sin contraste",
          "item:rtg-2026:m26:aula-06:i2:5": "Imagen posmiccional que muestra la vejiga vacía"
        }
      },
      "interaction:rtg-2026:m26:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: Durante la fase de micción de una cistouretrografía miccional, el contraste sale de la vejiga. Toca la estructura por la que pasa.",
        "help": "Busca el conducto estrecho que sale de la base de la vejiga.",
        "feedback": {
          "correct": "Exacto: durante la micción, el contraste sale de la vejiga a través de la uretra.",
          "incorrect": "Esa estructura no es el conducto de salida de la vejiga: busca el canal que sale de ella."
        },
        "prompt": "Durante la fase de micción de una cistouretrografía miccional, el contraste sale de la vejiga. Toca la estructura por la que pasa.",
        "regions": {
          "region:rtg-2026:m26:aula-06:i3:1": "Uréter derecho del paciente",
          "region:rtg-2026:m26:aula-06:i3:2": "Uréter izquierdo del paciente",
          "region:rtg-2026:m26:aula-06:i3:3": "Vejiga",
          "region:rtg-2026:m26:aula-06:i3:4": "Uretra"
        }
      },
      "interaction:rtg-2026:m26:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: La Sra. Marta está en un estudio urinario y te hace dos preguntas. Responde como estudiante, dentro de tu papel.",
        "help": "Piensa qué decides tú y qué solo comunicas.",
        "feedback": {
          "correct": "Avisaste al equipo sobre el momento de orinar y dejaste la interpretación de las imágenes al radiólogo.",
          "incorrect": "Repasa la lección: el equipo coordina el momento de orinar y el radiólogo interpreta las imágenes."
        },
        "prompt": "La Sra. Marta está en un estudio urinario y te hace dos preguntas. Responde como estudiante, dentro de tu papel.",
        "name": "Sra. Marta",
        "turns": {
          "turn:rtg-2026:m26:aula-06:i4:1": {
            "line": "Tengo muchas ganas de orinar. ¿Puedo ir al baño ahora?",
            "options": {
              "option:rtg-2026:m26:aula-06:i4:1a": {
                "label": "Aviso al equipo y le dirán el momento adecuado para ir.",
                "reply": "Está bien, esperaré aquí. ¡Por favor, avíseme pronto si puede!"
              },
              "option:rtg-2026:m26:aula-06:i4:1b": {
                "label": "Puede ir ahora mismo, el equipo espera hasta que usted vuelva sin problema.",
                "reply": "Qué bien, entonces iré un momento al baño."
              },
              "option:rtg-2026:m26:aula-06:i4:1c": {
                "label": "Aguante por su cuenta todo lo que pueda, sin comentarlo con ninguna persona.",
                "reply": "¿Sin decirle a nadie? Ya me cuesta mucho aguantar."
              }
            }
          },
          "turn:rtg-2026:m26:aula-06:i4:2": {
            "line": "¿Vio algo en la imagen? ¿Está todo bien conmigo?",
            "options": {
              "option:rtg-2026:m26:aula-06:i4:2a": {
                "label": "Por lo que vi en la pantalla, todo se ve normal, así que puede irse tranquila a casa.",
                "reply": "Qué alivio. ¿Quién me confirma eso de forma oficial?"
              },
              "option:rtg-2026:m26:aula-06:i4:2b": {
                "label": "El radiólogo revisa las imágenes y el informe va a su médico solicitante.",
                "reply": "Entiendo. Entonces esperaré los resultados con mi médico."
              },
              "option:rtg-2026:m26:aula-06:i4:2c": {
                "label": "Vi una pequeña sombra en su vejiga, aunque eso suele desaparecer solo sin mayor problema.",
                "reply": "¿Una sombra? Ay no, ¿qué significa eso?"
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m26:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Juzga cada afirmación sobre la cistouretrografía miccional.",
        "help": "Piensa por dónde entra el contraste en cada estudio.",
        "feedback": {
          "correct": "Separaste la vía de la cistouretrografía miccional de la urografía y distinguiste tu papel del del radiólogo.",
          "incorrect": "Repasa el concepto: en la cistouretrografía miccional el contraste entra por sonda y la interpretación corresponde al radiólogo."
        },
        "prompt": "Juzga cada afirmación sobre la cistouretrografía miccional.",
        "statements": {
          "statement:rtg-2026:m26:aula-06:i5:1": {
            "text": "En la cistouretrografía miccional, el contraste entra en la vejiga por una sonda.",
            "explanation": "Verdadero: una sonda delgada pasa por la uretra hasta la vejiga para introducir el contraste."
          },
          "statement:rtg-2026:m26:aula-06:i5:2": {
            "text": "En la cistouretrografía miccional, el contraste se inyecta en una vena del brazo.",
            "explanation": "Falso: la inyección intravenosa pertenece a la urografía. En la cistouretrografía miccional entra por una sonda."
          },
          "statement:rtg-2026:m26:aula-06:i5:3": {
            "text": "Se toman imágenes durante el llenado de la vejiga y durante la micción.",
            "explanation": "Verdadero: se obtienen imágenes mientras la vejiga se llena y nuevamente al vaciarse."
          },
          "statement:rtg-2026:m26:aula-06:i5:4": {
            "text": "El estudiante le dice al paciente lo que muestran las imágenes.",
            "explanation": "Falso: el radiólogo interpreta las imágenes; el estudiante comunica observaciones."
          }
        }
      },
      "step:rtg-2026:m26:aula-06:fecho": {
        "kind": "presentation",
        "title": "Fases y comunicación",
        "body": "Ya sigues las fases de la urografía y de la cistouretrografía miccional, trazas el recorrido del contraste y comunicas lo que dice el paciente y lo que observas dejando la interpretación al radiólogo.",
        "dialogue": {
          "lines": [
            {
              "text": "Describir con claridad lo que observas es valioso. Dar resultados de imágenes no forma parte de tu papel."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m26:aula-01:c1": {
      "prompt": "El Sr. Jorge va a tragar contraste para un estudio de estómago. ¿Qué medio es y adónde va?",
      "options": {
        "option:rtg-2026:m26:aula-01:c1:a": "Bario, que llena el tubo digestivo y sale en las heces.",
        "option:rtg-2026:m26:aula-01:c1:b": "Contraste yodado, que viaja por la sangre a los riñones.",
        "option:rtg-2026:m26:aula-01:c1:c": "Contraste yodado, que llena solo la vejiga tras filtrarse.",
        "option:rtg-2026:m26:aula-01:c1:d": "Bario, que se inyecta y se elimina en la orina."
      },
      "feedback": {
        "correct": "Exacto: el bario tragado recorre el tubo digestivo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m26:aula-01:c2": {
      "prompt": "Antes de que el contraste llene la vejiga durante una urografía, ¿por dónde pasa primero?",
      "options": {
        "option:rtg-2026:m26:aula-01:c2:a": "Por el esófago y el estómago, igual que el bario.",
        "option:rtg-2026:m26:aula-01:c2:b": "Por el colon, entrando por una sonda en el recto.",
        "option:rtg-2026:m26:aula-01:c2:c": "Por los pulmones, que lo envían hacia la vejiga.",
        "option:rtg-2026:m26:aula-01:c2:d": "Por la sangre y los riñones, que lo filtran."
      },
      "feedback": {
        "correct": "Exacto: inyectado en una vena, el contraste yodado es filtrado por los riñones.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m26:aula-02:c1": {
      "prompt": "Duda señala la carcasa bajo la mesa que emite el haz. ¿Qué pieza de la cadena es?",
      "options": {
        "option:rtg-2026:m26:aula-02:c1:a": "El receptor, sobre el paciente.",
        "option:rtg-2026:m26:aula-02:c1:b": "El tubo.",
        "option:rtg-2026:m26:aula-02:c1:c": "El monitor, junto a la mesa.",
        "option:rtg-2026:m26:aula-02:c1:d": "El pedal de fluoroscopia, en el suelo."
      },
      "feedback": {
        "correct": "Exacto: el tubo de rayos X emite el haz.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m26:aula-02:c2": {
      "prompt": "En fluoroscopia, ¿qué hace el monitor?",
      "options": {
        "option:rtg-2026:m26:aula-02:c2:a": "Emite el haz que atraviesa al paciente.",
        "option:rtg-2026:m26:aula-02:c2:b": "Capta el haz después de salir del paciente.",
        "option:rtg-2026:m26:aula-02:c2:c": "Muestra video en vivo de lo que captó el receptor.",
        "option:rtg-2026:m26:aula-02:c2:d": "Activa el haz de rayos X."
      },
      "feedback": {
        "correct": "Exacto: el monitor presenta la señal captada como video en vivo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m26:aula-03:c1": {
      "prompt": "En fluoroscopia pulsada, ¿qué ocurre con el haz entre un pulso y el siguiente?",
      "options": {
        "option:rtg-2026:m26:aula-03:c1:a": "Se apaga durante una pausa.",
        "option:rtg-2026:m26:aula-03:c1:b": "Sigue encendido, solo que con menor intensidad.",
        "option:rtg-2026:m26:aula-03:c1:c": "Sigue encendido y se vuelve más intenso para compensar.",
        "option:rtg-2026:m26:aula-03:c1:d": "Cambia de lado y sale desde el receptor."
      },
      "feedback": {
        "correct": "Exacto: entre los pulsos hay pausas sin haz.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m26:aula-03:c2": {
      "prompt": "El equipo quiere volver a mirar la última imagen del estudio. ¿Cómo puede verla sin una nueva exposición?",
      "options": {
        "option:rtg-2026:m26:aula-03:c2:a": "Dejando el haz activo hasta que todos terminen de mirar.",
        "option:rtg-2026:m26:aula-03:c2:b": "Apagando por completo el equipo y volviéndolo a encender.",
        "option:rtg-2026:m26:aula-03:c2:c": "Revisando el último cuadro con retención de la última imagen.",
        "option:rtg-2026:m26:aula-03:c2:d": "Haciendo que el monitor emita un haz más débil."
      },
      "feedback": {
        "correct": "Exacto: permanece en el monitor para revisarlo sin otra exposición.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m26:aula-04:c1": {
      "prompt": "Con el tubo bajo la mesa, ¿en qué zona es más intensa la radiación dispersa?",
      "options": {
        "option:rtg-2026:m26:aula-04:c1:a": "Del lado del receptor, a la altura de la cabeza.",
        "option:rtg-2026:m26:aula-04:c1:b": "Repartida por igual en toda la sala.",
        "option:rtg-2026:m26:aula-04:c1:c": "Detrás de la mampara plomada, lejos del paciente.",
        "option:rtg-2026:m26:aula-04:c1:d": "Del lado del tubo, a la altura de las piernas."
      },
      "feedback": {
        "correct": "Exacto: allí la dispersión es más intensa y sobre la mesa es más débil.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m26:aula-04:c2": {
      "prompt": "¿Cuál de estos elementos es una barrera entre el equipo y la radiación dispersa?",
      "options": {
        "option:rtg-2026:m26:aula-04:c2:a": "El pedal de fluoroscopia del operador.",
        "option:rtg-2026:m26:aula-04:c2:b": "La cortina plomada lateral de la mesa.",
        "option:rtg-2026:m26:aula-04:c2:c": "El monitor de visualización.",
        "option:rtg-2026:m26:aula-04:c2:d": "La tasa de pulsos por segundo."
      },
      "feedback": {
        "correct": "Exacto: la cortina plomada fija al costado de la mesa frena la dispersión hacia las piernas.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m26:aula-05:c1": {
      "prompt": "En un estudio de colon, ¿cómo entra el bario en el cuerpo?",
      "options": {
        "option:rtg-2026:m26:aula-05:c1:a": "Por una pequeña sonda rectal, por gravedad.",
        "option:rtg-2026:m26:aula-05:c1:b": "Tragado por boca, igual que en un estudio de estómago.",
        "option:rtg-2026:m26:aula-05:c1:c": "Inyectado en una vena del brazo.",
        "option:rtg-2026:m26:aula-05:c1:d": "Inhalado a través de una mascarilla."
      },
      "feedback": {
        "correct": "Exacto: una pequeña sonda rectal permite que el bario entre por gravedad.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m26:aula-05:c2": {
      "prompt": "El Sr. Jorge pregunta quién decide la preparación intestinal para su estudio de colon. ¿Qué respondes?",
      "options": {
        "option:rtg-2026:m26:aula-05:c2:a": "Yo decido según lo que usted prefiera ese día.",
        "option:rtg-2026:m26:aula-05:c2:b": "Usted decide por su cuenta al llegar al examen.",
        "option:rtg-2026:m26:aula-05:c2:c": "El protocolo la fija; yo verifico lo que se hizo.",
        "option:rtg-2026:m26:aula-05:c2:d": "No hace falta limpieza, solo tiene que llegar al examen."
      },
      "feedback": {
        "correct": "Exacto: la preparación viene del protocolo y tú verificas y comunicas.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m26:aula-06:c1": {
      "prompt": "En la urografía, ¿qué hace el paciente después de que la vejiga se llena de contraste?",
      "options": {
        "option:rtg-2026:m26:aula-06:c1:a": "Bebe más agua para que la imagen final muestre la vejiga más llena.",
        "option:rtg-2026:m26:aula-06:c1:b": "Orina y luego se toma una imagen posmiccional con vejiga vacía.",
        "option:rtg-2026:m26:aula-06:c1:c": "Traga bario y espera a que descienda por el cuerpo.",
        "option:rtg-2026:m26:aula-06:c1:d": "Recibe una segunda inyección IV para reiniciar la serie."
      },
      "feedback": {
        "correct": "Exacto: el paciente orina y la imagen final muestra la vejiga vacía.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m26:aula-06:c2": {
      "prompt": "¿Durante qué dos fases se obtienen imágenes en una cistouretrografía miccional?",
      "options": {
        "option:rtg-2026:m26:aula-06:c2:a": "Durante la inyección IV y al salir el contraste en las heces.",
        "option:rtg-2026:m26:aula-06:c2:b": "Solo antes de introducir el contraste, sin tomar ninguna después.",
        "option:rtg-2026:m26:aula-06:c2:c": "En el esófago y después en el estómago, uno tras otro.",
        "option:rtg-2026:m26:aula-06:c2:d": "Durante el llenado de la vejiga y durante la micción."
      },
      "feedback": {
        "correct": "Exacto: se capturan imágenes mientras la vejiga se llena y mientras se vacía.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m26:aula-01": {
      "hook": "Completa los espacios: el bario llena el tubo ... y sale en las ...",
      "guided": {
        "prompt": "¿Cómo sale del cuerpo el bario tragado?",
        "options": {
          "option:rtg-2026:m26:aula-01:rg:a": "En la orina, después de pasar por los riñones.",
          "option:rtg-2026:m26:aula-01:rg:b": "En las heces.",
          "option:rtg-2026:m26:aula-01:rg:c": "En el aire que el paciente espira.",
          "option:rtg-2026:m26:aula-01:rg:d": "Permanece en el cuerpo para siempre."
        },
        "feedback": {
          "correct": "Exacto: el bario se expulsa en las heces.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Una compañera dice que el contraste yodado solo puede administrarse por vena. ¿Cómo lo corriges?",
        "options": {
          "option:rtg-2026:m26:aula-01:rt:a": "Solo puede darse por enema, nunca por una vena.",
          "option:rtg-2026:m26:aula-01:rt:b": "Solo puede darse en una arteria, nunca por boca.",
          "option:rtg-2026:m26:aula-01:rt:c": "Algunos exámenes dan contraste yodado por boca o enema.",
          "option:rtg-2026:m26:aula-01:rt:d": "Nada que corregir: siempre se administra solo por vena."
        },
        "feedback": {
          "correct": "Exacto: el contraste yodado también puede darse por vía oral o rectal en algunos exámenes.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m26:aula-02": {
      "hook": "Completa los espacios: el haz sale del ... y es captado por el ...",
      "guided": {
        "prompt": "En la disposición de esta lección, ¿de dónde sale el haz?",
        "options": {
          "option:rtg-2026:m26:aula-02:rg:a": "Del monitor, junto a la mesa.",
          "option:rtg-2026:m26:aula-02:rg:b": "Del receptor, sobre el paciente.",
          "option:rtg-2026:m26:aula-02:rg:c": "Del pedal, en el suelo.",
          "option:rtg-2026:m26:aula-02:rg:d": "Del tubo, bajo la mesa."
        },
        "feedback": {
          "correct": "Exacto: el tubo está bajo la mesa y dirige el haz hacia arriba.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un compañero dice que el receptor activa el haz. ¿Cómo lo corriges?",
        "options": {
          "option:rtg-2026:m26:aula-02:rt:a": "El receptor solo capta; el tubo lo emite.",
          "option:rtg-2026:m26:aula-02:rt:b": "Nada que corregir: el receptor activa el haz.",
          "option:rtg-2026:m26:aula-02:rt:c": "El receptor emite un haz de rayos X más débil.",
          "option:rtg-2026:m26:aula-02:rt:d": "El monitor es el que activa el haz."
        },
        "feedback": {
          "correct": "Exacto: el receptor capta lo que atravesó al paciente.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m26:aula-03": {
      "hook": "Completa el espacio: menos tiempo de haz activo significa ... exposición.",
      "guided": {
        "prompt": "Según esta lección, ¿qué ocurre con la exposición cuando el tiempo de haz activo es menor?",
        "options": {
          "option:rtg-2026:m26:aula-03:rg:a": "Aumenta porque la imagen se ve menos nítida.",
          "option:rtg-2026:m26:aula-03:rg:b": "Disminuye.",
          "option:rtg-2026:m26:aula-03:rg:c": "Se mantiene sin cambios.",
          "option:rtg-2026:m26:aula-03:rg:d": "Se duplica con cada pausa."
        },
        "feedback": {
          "correct": "Exacto: menos tiempo de haz activo significa menos exposición.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En una sala de práctica, el equipo comenta una imagen fija en el monitor sin hacer una nueva exposición. ¿Qué explicación encaja?",
        "options": {
          "option:rtg-2026:m26:aula-03:rt:a": "El haz sigue activo y nadie se dio cuenta.",
          "option:rtg-2026:m26:aula-03:rt:b": "El monitor guarda el cuadro y emite un haz.",
          "option:rtg-2026:m26:aula-03:rt:c": "Es una pausa esperando el siguiente pulso.",
          "option:rtg-2026:m26:aula-03:rt:d": "Es la retención de la última imagen en pantalla."
        },
        "feedback": {
          "correct": "Exacto: la última imagen retenida queda en pantalla sin un nuevo haz.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m26:aula-04": {
      "hook": "Completa los espacios: la radiación dispersa sale del ... y es más intensa del lado del ...",
      "guided": {
        "prompt": "¿Qué elemento protege el cuello del operador donde sigue llegando radiación dispersa?",
        "options": {
          "option:rtg-2026:m26:aula-04:rg:a": "La cortina plomada lateral de la mesa.",
          "option:rtg-2026:m26:aula-04:rg:b": "El pedal de fluoroscopia del operador.",
          "option:rtg-2026:m26:aula-04:rg:c": "El protector de tiroides.",
          "option:rtg-2026:m26:aula-04:rg:d": "El monitor de visualización."
        },
        "feedback": {
          "correct": "Exacto: blinda el cuello y la tiroides.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Duda piensa ubicarse a 1 m de la mesa y la Profa. Lia le sugiere 2 m. En el modelo, ¿cómo cambia la lectura?",
        "options": {
          "option:rtg-2026:m26:aula-04:rt:a": "Cae a una cuarta parte de la lectura a 1 m.",
          "option:rtg-2026:m26:aula-04:rt:b": "Cae a la mitad de la lectura a 1 m.",
          "option:rtg-2026:m26:aula-04:rt:c": "Queda idéntica porque el haz es el mismo.",
          "option:rtg-2026:m26:aula-04:rt:d": "Se duplica porque el área es mayor."
        },
        "feedback": {
          "correct": "Exacto: duplicar la distancia deja una cuarta parte de la lectura en este modelo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m26:aula-05": {
      "hook": "Completa el espacio: el bario tragado baja por el esófago y entra en el ...",
      "guided": {
        "prompt": "En un estudio del tracto digestivo superior, ¿qué estructura sigue justo después del esófago?",
        "options": {
          "option:rtg-2026:m26:aula-05:rg:a": "El hígado, ubicado a su lado.",
          "option:rtg-2026:m26:aula-05:rg:b": "El estómago.",
          "option:rtg-2026:m26:aula-05:rg:c": "El colon, rodeando el abdomen.",
          "option:rtg-2026:m26:aula-05:rg:d": "La vejiga, en la pelvis."
        },
        "feedback": {
          "correct": "Exacto: después del esófago, el bario entra en el estómago.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Duda dice que, en un estudio de estómago, el bario entra por una sonda rectal. ¿Cómo lo corriges?",
        "options": {
          "option:rtg-2026:m26:aula-05:rt:a": "Se traga; la sonda rectal es para el estudio de colon.",
          "option:rtg-2026:m26:aula-05:rt:b": "Nada que corregir: en el estómago también se usa sonda.",
          "option:rtg-2026:m26:aula-05:rt:c": "Se inyecta en una vena, pero solo para el estómago.",
          "option:rtg-2026:m26:aula-05:rt:d": "Se inhala por mascarilla antes de empezar el examen."
        },
        "feedback": {
          "correct": "Exacto: el bario para un estudio de estómago se traga.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m26:aula-06": {
      "hook": "Completa los espacios: en la urografía, el contraste entra por una ... y los ... lo filtran.",
      "guided": {
        "prompt": "¿Cómo entra el contraste yodado en el cuerpo durante una urografía?",
        "options": {
          "option:rtg-2026:m26:aula-06:rg:a": "Por una vena.",
          "option:rtg-2026:m26:aula-06:rg:b": "Por boca, tragado como el bario.",
          "option:rtg-2026:m26:aula-06:rg:c": "Por una pequeña sonda en el recto.",
          "option:rtg-2026:m26:aula-06:rg:d": "Por una sonda directo en la vejiga."
        },
        "feedback": {
          "correct": "Exacto: se inyecta en una vena y los riñones lo filtran.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Después de la urografía, el Sr. Jorge pregunta si su examen mostró algo malo. ¿Qué debes responder?",
        "options": {
          "option:rtg-2026:m26:aula-06:rt:a": "Que la imagen parecía normal según lo que viste en pantalla.",
          "option:rtg-2026:m26:aula-06:rt:b": "Que no se preocupe porque estos exámenes casi siempre son normales.",
          "option:rtg-2026:m26:aula-06:rt:c": "Que el radiólogo revisa las imágenes y envía el informe a su médico.",
          "option:rtg-2026:m26:aula-06:rt:d": "Que la imagen mostró algo y se lo explicarás más adelante."
        },
        "feedback": {
          "correct": "Exacto: tú no interpretas; el radiólogo revisa las imágenes.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
