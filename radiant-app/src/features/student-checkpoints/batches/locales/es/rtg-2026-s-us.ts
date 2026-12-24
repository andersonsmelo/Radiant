// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_S_US_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:s-us",
  "unitId": "unit:rtg-2026:s-us",
  "contentVersion": "rtg-2026-s-us-v1",
  "locale": "es",
  "materialSha256": "89f7a651174445aea22a614fbf2fb446d96a839768a74097c7a2b5a25fcb33fd",
  "presentation": {
    "title": "Ecografía para el profesional de imagen",
    "description": "Sonido, eco, transductor, frecuencia, modos y artefactos, seguridad en ecografía (ultrasonido) y el límite entre las tareas del estudiante y las del equipo.",
    "unitTitle": "Ecografía para el profesional de imagen",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Ecografía para el profesional de imagen."
    }
  },
  "activities": {
    "activity:rtg-2026:s-us:aula-01": {
      "step:rtg-2026:s-us:aula-01:abertura": {
        "kind": "presentation",
        "title": "Sonido, frecuencia y eco",
        "body": "Hoy aprenderás a relacionar frecuencia, longitud de onda y eco con lo que mide un equipo de ecografía.",
        "dialogue": {
          "setting": "Sala de ecografía simulada",
          "lines": [
            {
              "text": "Aquí no hay haz de rayos X. El equipo envía ondas sonoras al cuerpo y escucha lo que regresa."
            },
            {
              "text": "¿Escuchar qué? El sonido no puede tomar una foto de nadie."
            },
            {
              "text": "Si solo recibe ecos, ¿qué necesita medir para saber a qué distancia está algo?"
            }
          ]
        }
      },
      "step:rtg-2026:s-us:aula-01:conceito": {
        "kind": "presentation",
        "title": "Sonido que regresa",
        "body": "El ultrasonido es sonido con una frecuencia por encima de la audición humana, más de 20 kHz, y la mayoría de los transductores operan en el rango de los megahercios. Es una onda mecánica y no usa radiación ionizante. Cuando un pulso sonoro alcanza una interfaz entre dos tejidos, parte rebota como un eco. El equipo mide el tiempo de retorno del eco y, usando la velocidad del sonido en tejido blando, unos 1540 m/s, estima la distancia. Según v = f × λ, con velocidad constante, duplicar la frecuencia reduce a la mitad la longitud de onda.",
        "keyPoints": [
          "El ultrasonido es sonido por encima de 20 kHz, habitualmente en el rango de los megahercios.",
          "El eco se forma en una interfaz entre tejidos; el tiempo de retorno da la distancia.",
          "Con velocidad fija, mayor frecuencia implica menor longitud de onda."
        ]
      },
      "interaction:rtg-2026:s-us:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En un mismo medio, la velocidad de la onda es fija. Si la frecuencia se reduce a la mitad, ¿qué pasa con la longitud de onda?",
        "help": "Pruébalo con números: elige dos valores cuyo producto sea 12.",
        "feedback": {
          "correct": "Con v = f × λ y v fija, lo que pierde la frecuencia lo gana la longitud de onda: se duplica.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En un mismo medio, la velocidad de la onda es fija. Si la frecuencia se reduce a la mitad, ¿qué pasa con la longitud de onda?",
        "options": {
          "option:rtg-2026:s-us:aula-01:i1:a": {
            "label": "Se duplica",
            "explanation": "Con v = f × λ y v fija, lo que pierde la frecuencia lo gana la longitud de onda: se duplica."
          },
          "option:rtg-2026:s-us:aula-01:i1:b": {
            "label": "Se reduce a la mitad",
            "explanation": "Bajar juntas sería proporción directa, y f × λ dejaría de ser constante. Revisa la ecuación."
          },
          "option:rtg-2026:s-us:aula-01:i1:c": {
            "label": "Se mantiene igual",
            "explanation": "Si λ siguiera igual mientras f baja, también bajaría la velocidad. Revisa la condición del enunciado."
          },
          "option:rtg-2026:s-us:aula-01:i1:d": {
            "label": "Cae a una cuarta parte",
            "explanation": "Una cuarta parte corresponde a la ley del inverso del cuadrado, que aquí no aplica. Ambos cambian por el mismo factor."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la frase usando palabras del banco.",
        "help": "Ultra significa más allá. ¿Cuántos hercios hay en un megahercio?",
        "feedback": {
          "correct": "Exacto: el ultrasonido es sonido por encima de 20 kHz, y los transductores habituales operan en el rango de los megahercios.",
          "incorrect": "Piensa en el prefijo: ultra significa más allá del sonido audible, y los transductores usan millones de hercios, no miles ni miles de millones."
        },
        "prompt": "Completa la frase usando palabras del banco.",
        "segments": [
          "El ultrasonido tiene una frecuencia por ",
          " del rango de audición humana, y la mayoría de los transductores operan en el rango de los ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:s-us:aula-01:i2:4": "kilohercios",
          "token:rtg-2026:s-us:aula-01:i2:5": "gigahercios",
          "token:rtg-2026:s-us:aula-01:i2:3": "debajo",
          "token:rtg-2026:s-us:aula-01:i2:1": "encima",
          "token:rtg-2026:s-us:aula-01:i2:2": "megahercios"
        }
      },
      "interaction:rtg-2026:s-us:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre el sonido y los ecos.",
        "help": "Pregúntate: ¿qué tipo de onda es esta y qué regresa al equipo?",
        "feedback": {
          "correct": "Separaste lo que mide el equipo de la naturaleza de la onda.",
          "incorrect": "Revisa el concepto: el ultrasonido es sonido, y el tiempo de retorno del eco es lo que se convierte en distancia."
        },
        "prompt": "Evalúa cada afirmación sobre el sonido y los ecos.",
        "statements": {
          "statement:rtg-2026:s-us:aula-01:i3:1": {
            "text": "El equipo estima la distancia a partir del tiempo de retorno del eco.",
            "explanation": "Verdadero: mide el tiempo de retorno de cada eco y usa la velocidad del sonido en el tejido."
          },
          "statement:rtg-2026:s-us:aula-01:i3:2": {
            "text": "El ultrasonido es una onda electromagnética, igual que los rayos X.",
            "explanation": "Falso: el ultrasonido es sonido, una onda mecánica que necesita materia para propagarse."
          },
          "statement:rtg-2026:s-us:aula-01:i3:3": {
            "text": "En el mismo medio, una frecuencia más alta da una longitud de onda más larga.",
            "explanation": "Falso: con velocidad fija, f × λ es constante, así que mayor frecuencia acorta la longitud de onda."
          },
          "statement:rtg-2026:s-us:aula-01:i3:4": {
            "text": "La ecografía diagnóstica no utiliza radiación ionizante.",
            "explanation": "Verdadero: la ecografía usa ondas sonoras y no produce radiación ionizante como los rayos X."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: ¿En qué punto del recorrido del pulso se forma el eco que utiliza el equipo?",
        "help": "Piensa en qué encuentra el pulso sonoro a lo largo de su recorrido.",
        "feedback": {
          "correct": "El pulso se refleja parcialmente donde cambia el tejido, y esa reflexión es el eco.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿En qué punto del recorrido del pulso se forma el eco que utiliza el equipo?",
        "options": {
          "option:rtg-2026:s-us:aula-01:i4:a": {
            "label": "Dentro del propio transductor",
            "explanation": "El transductor envía y recibe, pero el eco proviene de fuera de él, dentro del tejido."
          },
          "option:rtg-2026:s-us:aula-01:i4:b": {
            "label": "En una interfaz entre tejidos distintos",
            "explanation": "El pulso se refleja parcialmente donde cambia el tejido, y esa reflexión es el eco."
          },
          "option:rtg-2026:s-us:aula-01:i4:c": {
            "label": "Sobre la piel, solo cuando hay gel",
            "explanation": "El gel ayuda a que la onda sonora entre al cuerpo, pero no es lo que genera el eco."
          },
          "option:rtg-2026:s-us:aula-01:i4:d": {
            "label": "En cualquier punto, sin cambio de medio",
            "explanation": "Sin cambio de medio, casi nada rebota. Recuerda: un eco necesita una interfaz."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué concluye el equipo sobre la interfaz que produjo el segundo eco?",
        "help": "¿Qué magnitud mide el equipo para cada eco?",
        "feedback": {
          "correct": "Cuanto mayor es el tiempo de retorno, más distancia tuvo que recorrer la onda sonora.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué concluye el equipo sobre la interfaz que produjo el segundo eco?",
        "context": "En la pantalla de simulación, un solo pulso produjo dos ecos en la misma línea: el primero volvió rápido y el segundo volvió mucho después.",
        "options": {
          "option:rtg-2026:s-us:aula-01:i5:a": {
            "label": "Está más cerca del transductor",
            "explanation": "Una interfaz más cercana devolvería el eco antes, como el primero."
          },
          "option:rtg-2026:s-us:aula-01:i5:b": {
            "label": "Pertenece a un tejido más rígido",
            "explanation": "El tiempo de retorno mide distancia; por sí solo no indica rigidez del tejido."
          },
          "option:rtg-2026:s-us:aula-01:i5:c": {
            "label": "Está más lejos del transductor",
            "explanation": "Cuanto mayor es el tiempo de retorno, más distancia tuvo que recorrer la onda sonora."
          },
          "option:rtg-2026:s-us:aula-01:i5:d": {
            "label": "Está a la misma distancia que la primera",
            "explanation": "Distancias iguales producirían el mismo tiempo de retorno."
          }
        }
      },
      "step:rtg-2026:s-us:aula-01:fecho": {
        "kind": "presentation",
        "title": "Lo que mide el equipo",
        "body": "Ya sabes que el ultrasonido es sonido por encima de 20 kHz, que los ecos se forman en interfaces entre tejidos y que el tiempo de retorno se convierte en distancia. Con velocidad fija, mayor frecuencia acorta la longitud de onda.",
        "dialogue": {
          "lines": [
            {
              "text": "Cuando la imagen parezca magia, vuelve a una sola pregunta: ¿qué tiempo de retorno midió el equipo?"
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-us:aula-02": {
      "step:rtg-2026:s-us:aula-02:abertura": {
        "kind": "presentation",
        "title": "El transductor",
        "body": "Hoy aprenderás a explicar el efecto piezoeléctrico y por qué se utiliza gel ecográfico.",
        "dialogue": {
          "setting": "Sala de ecografía simulada",
          "lines": [
            {
              "text": "¿Este equipo tiene tanto un altavoz como un micrófono dentro del transductor?"
            },
            {
              "text": "Usa cristales especiales. Los mismos cristales hacen ambas tareas."
            },
            {
              "text": "¿Qué propiedad permite que un solo material envíe y reciba sonido?"
            }
          ]
        }
      },
      "step:rtg-2026:s-us:aula-02:conceito": {
        "kind": "presentation",
        "title": "Un cristal que habla y escucha",
        "body": "Los elementos activos de un transductor suelen ser cristales cerámicos piezoeléctricos. Al aplicar un campo eléctrico, producen sonido: ese es el pulso emitido. Cuando regresa un eco, el mismo cristal genera un campo eléctrico que el equipo lee. Entre la piel y el transductor, el gel ecográfico elimina bolsas de aire, porque el aire bloquea las ondas sonoras. El recorrido, en el orden de esta lección, es: señal eléctrica al cristal, pulso sonoro, reflexión en una interfaz, eco de vuelta al cristal y cálculo de distancia.",
        "keyPoints": [
          "Un cristal piezoeléctrico convierte un campo eléctrico en sonido y el sonido en campo eléctrico.",
          "El gel ecográfico elimina bolsas de aire, que bloquean las ondas sonoras.",
          "El mismo elemento se encarga de emitir y recibir."
        ]
      },
      "interaction:rtg-2026:s-us:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: De la lección anterior: ¿qué mide el equipo en cada eco para calcular la distancia?",
        "help": "Recuerda qué trae de vuelta cada eco al equipo.",
        "feedback": {
          "correct": "Usando la velocidad del sonido, el tiempo de retorno se convierte en distancia.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "De la lección anterior: ¿qué mide el equipo en cada eco para calcular la distancia?",
        "options": {
          "option:rtg-2026:s-us:aula-02:i1:a": {
            "label": "La radiación absorbida",
            "explanation": "La ecografía no usa radiación ionizante."
          },
          "option:rtg-2026:s-us:aula-02:i1:b": {
            "label": "El tiempo de retorno",
            "explanation": "Usando la velocidad del sonido, el tiempo de retorno se convierte en distancia."
          },
          "option:rtg-2026:s-us:aula-02:i1:c": {
            "label": "El color del tejido",
            "explanation": "El color no forma parte de lo que transmite un eco."
          },
          "option:rtg-2026:s-us:aula-02:i1:d": {
            "label": "La temperatura del cristal",
            "explanation": "La temperatura del cristal no se usa para calcular distancias."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena el recorrido desde el pulso hasta el eco según la secuencia enseñada en esta lección.",
        "help": "El cristal actúa dos veces: una a la ida y otra a la vuelta.",
        "feedback": {
          "correct": "Exacto: de señal eléctrica a sonido, del eco que regresa otra vez a señal, y luego a distancia.",
          "incorrect": "Empieza por lo que hace vibrar el cristal y termina con el cálculo; el eco solo existe tras la reflexión."
        },
        "prompt": "Ordena el recorrido desde el pulso hasta el eco según la secuencia enseñada en esta lección.",
        "items": {
          "item:rtg-2026:s-us:aula-02:i2:2": "El cristal produce el pulso sonoro",
          "item:rtg-2026:s-us:aula-02:i2:5": "El equipo calcula la distancia según el tiempo de retorno",
          "item:rtg-2026:s-us:aula-02:i2:3": "El pulso se refleja en una interfaz entre tejidos",
          "item:rtg-2026:s-us:aula-02:i2:4": "El eco regresa y el cristal genera una señal eléctrica",
          "item:rtg-2026:s-us:aula-02:i2:1": "El equipo aplica una señal eléctrica al cristal"
        }
      },
      "interaction:rtg-2026:s-us:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la frase sobre el cristal piezoeléctrico.",
        "help": "La conversión funciona en ambos sentidos.",
        "feedback": {
          "correct": "Exacto: el cristal convierte en ambos sentidos, por eso puede emitir y recibir.",
          "incorrect": "Revisa qué sale y qué regresa: en ambos sentidos el cristal convierte entre electricidad y sonido, no luz ni radiación."
        },
        "prompt": "Completa la frase sobre el cristal piezoeléctrico.",
        "segments": [
          "En un cristal piezoeléctrico, un campo eléctrico aplicado produce ",
          ", y el sonido entrante produce ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:s-us:aula-02:i3:3": "calor",
          "token:rtg-2026:s-us:aula-02:i3:5": "radiación ionizante",
          "token:rtg-2026:s-us:aula-02:i3:4": "luz visible",
          "token:rtg-2026:s-us:aula-02:i3:1": "sonido",
          "token:rtg-2026:s-us:aula-02:i3:2": "un campo eléctrico"
        }
      },
      "interaction:rtg-2026:s-us:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: ¿Por qué se coloca gel ecográfico entre la piel y el transductor?",
        "help": "¿Qué hace el aire con las ondas de ultrasonido?",
        "feedback": {
          "correct": "El aire bloquea las ondas de ultrasonido, y el gel rellena ese espacio.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Por qué se coloca gel ecográfico entre la piel y el transductor?",
        "options": {
          "option:rtg-2026:s-us:aula-02:i4:a": {
            "label": "Para eliminar bolsas de aire en el recorrido",
            "explanation": "El aire bloquea las ondas de ultrasonido, y el gel rellena ese espacio."
          },
          "option:rtg-2026:s-us:aula-02:i4:b": {
            "label": "Para calentar el cristal y crear más ecos",
            "explanation": "El gel no calienta el cristal, y los ecos provienen de los tejidos."
          },
          "option:rtg-2026:s-us:aula-02:i4:c": {
            "label": "Para proteger al paciente de la radiación",
            "explanation": "Aquí no hay radiación ionizante, y el gel no actúa como blindaje."
          },
          "option:rtg-2026:s-us:aula-02:i4:d": {
            "label": "Para que la piel se vea más brillante en pantalla",
            "explanation": "El color de la piel no aparece en una imagen ecográfica."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué le dices a Duda?",
        "help": "¿Cuántas veces participa el cristal en el recorrido del pulso?",
        "feedback": {
          "correct": "El cristal piezoeléctrico produce sonido y también genera un campo eléctrico cuando llega el eco.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué le dices a Duda?",
        "context": "Duda dibuja un transductor con dos piezas separadas: un altavoz que envía sonido y un micrófono que lo recibe. Lia pregunta si eso coincide con lo estudiado.",
        "options": {
          "option:rtg-2026:s-us:aula-02:i5:a": {
            "label": "Sí, siempre son dos dispositivos separados sin relación",
            "explanation": "Aquí un mismo material realiza la conversión en ambos sentidos."
          },
          "option:rtg-2026:s-us:aula-02:i5:b": {
            "label": "No, el transductor solo emite y la piel lee los ecos",
            "explanation": "El eco que regresa lo lee el propio cristal, no la piel."
          },
          "option:rtg-2026:s-us:aula-02:i5:c": {
            "label": "Sí, porque el gel cumple la función del micrófono",
            "explanation": "El gel solo elimina bolsas de aire; no detecta sonido."
          },
          "option:rtg-2026:s-us:aula-02:i5:d": {
            "label": "Normalmente el mismo cristal realiza ambas conversiones",
            "explanation": "El cristal piezoeléctrico produce sonido y también genera un campo eléctrico cuando llega el eco."
          }
        }
      },
      "step:rtg-2026:s-us:aula-02:fecho": {
        "kind": "presentation",
        "title": "El cristal y el gel",
        "body": "Ya sabes que un cristal piezoeléctrico convierte un campo eléctrico en sonido y el sonido en campo eléctrico, y que el gel ecográfico elimina bolsas de aire. Puedes seguir el recorrido desde el pulso emitido hasta la distancia.",
        "dialogue": {
          "lines": [
            {
              "text": "En la sala de imagen, cuando desaparece una franja de la imagen, el aire atrapado suele ser el primer sospechoso."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-us:aula-03": {
      "step:rtg-2026:s-us:aula-03:abertura": {
        "kind": "presentation",
        "title": "Frecuencia y profundidad",
        "body": "Hoy aprenderás a predecir que una frecuencia más alta mejora el detalle mientras reduce la profundidad de penetración.",
        "dialogue": {
          "setting": "Laboratorio didáctico de imagen",
          "lines": [
            {
              "text": "Si una frecuencia más alta da un detalle más nítido, ¿por qué no usar siempre la frecuencia más alta?"
            },
            {
              "text": "Porque todo tiene una compensación. Esa onda más fina se agota antes."
            },
            {
              "text": "¿Cuál es la compensación? Piensa en qué le ocurre a una onda sonora al atravesar el tejido."
            }
          ]
        }
      },
      "step:rtg-2026:s-us:aula-03:conceito": {
        "kind": "presentation",
        "title": "Detalle frente a alcance",
        "body": "Los transductores diagnósticos suelen operar entre 2 y 20 MHz. Una frecuencia más alta muestra detalle más fino, pero con menor penetración: las ondas pierden más energía por atenuación con la distancia. Una frecuencia más baja llega más profundo, con menos detalle. Por eso el transductor depende del objetivo. Un transductor lineal de alta frecuencia sirve para estructuras superficiales y vasos sanguíneos. Los transductores curvilíneo y sectorial de menor frecuencia alcanzan estructuras profundas en el abdomen o entre las costillas. Aquí aprendes el principio físico, no a elegir un examen.",
        "keyPoints": [
          "Mayor frecuencia: más detalle, menos profundidad.",
          "Menor frecuencia: más profundidad, menos detalle.",
          "Esta compensación explica por qué existen distintos transductores."
        ]
      },
      "interaction:rtg-2026:s-us:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: De la lección anterior: el elemento activo de un transductor convierte campos eléctricos en sonido y viceversa. ¿De qué está hecho?",
        "help": "Recuerda el nombre de la propiedad especial del cristal.",
        "feedback": {
          "correct": "La propiedad piezoeléctrica del cristal realiza la conversión en ambos sentidos.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "De la lección anterior: el elemento activo de un transductor convierte campos eléctricos en sonido y viceversa. ¿De qué está hecho?",
        "options": {
          "option:rtg-2026:s-us:aula-03:i1:a": {
            "label": "Gel ecográfico conductor",
            "explanation": "El gel solo elimina bolsas de aire entre la piel y el transductor."
          },
          "option:rtg-2026:s-us:aula-03:i1:b": {
            "label": "Blindaje de plomo en capas",
            "explanation": "El plomo protege contra radiación ionizante, que aquí no interviene."
          },
          "option:rtg-2026:s-us:aula-03:i1:c": {
            "label": "Haz de fibra óptica",
            "explanation": "La fibra óptica transmite luz; no convierte electricidad en sonido."
          },
          "option:rtg-2026:s-us:aula-03:i1:d": {
            "label": "Un cristal cerámico",
            "explanation": "La propiedad piezoeléctrica del cristal realiza la conversión en ambos sentidos."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Compara dos transductores: uno de 3 MHz y otro de 12 MHz. ¿Cuál ofrece detalle más nítido pero alcanza menos profundidad?",
        "help": "¿Cuál de las dos frecuencias se atenúa más rápido en el tejido?",
        "feedback": {
          "correct": "Una frecuencia más alta aporta mayor detalle y pierde penetración.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Compara dos transductores: uno de 3 MHz y otro de 12 MHz. ¿Cuál ofrece detalle más nítido pero alcanza menos profundidad?",
        "options": {
          "option:rtg-2026:s-us:aula-03:i2:a": {
            "label": "El transductor de 3 MHz",
            "explanation": "Menor frecuencia penetra más profundo, pero muestra menos detalle."
          },
          "option:rtg-2026:s-us:aula-03:i2:b": {
            "label": "Ambos ofrecen el mismo detalle",
            "explanation": "La frecuencia cambia la resolución, así que ambos transductores difieren."
          },
          "option:rtg-2026:s-us:aula-03:i2:c": {
            "label": "El transductor de 12 MHz",
            "explanation": "Una frecuencia más alta aporta mayor detalle y pierde penetración."
          },
          "option:rtg-2026:s-us:aula-03:i2:d": {
            "label": "Ninguno; la profundidad no depende de la frecuencia",
            "explanation": "Las frecuencias más altas se atenúan más rápido, así que la profundidad depende directamente de la frecuencia."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada elemento en el grupo de frecuencia que le corresponde.",
        "help": "¿El objetivo está cerca de la piel o en profundidad dentro del cuerpo?",
        "feedback": {
          "correct": "Asociaste detalle y objetivos superficiales con mayor frecuencia, y alcance y objetivos profundos con menor frecuencia.",
          "incorrect": "Pregúntate en cada elemento: ¿el objetivo es superficial y requiere detalle, o profundo y requiere alcance?"
        },
        "prompt": "Clasifica cada elemento en el grupo de frecuencia que le corresponde.",
        "categories": {
          "group:rtg-2026:s-us:aula-03:i3:a": "Mayor frecuencia",
          "group:rtg-2026:s-us:aula-03:i3:b": "Menor frecuencia"
        },
        "items": {
          "item:rtg-2026:s-us:aula-03:i3:5": "Objetivo profundo en el abdomen",
          "item:rtg-2026:s-us:aula-03:i3:4": "Transductor sectorial",
          "item:rtg-2026:s-us:aula-03:i3:2": "Estructura superficial bajo la piel",
          "item:rtg-2026:s-us:aula-03:i3:3": "Transductor curvilíneo",
          "item:rtg-2026:s-us:aula-03:i3:1": "Transductor lineal"
        }
      },
      "interaction:rtg-2026:s-us:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué explicación física ofreces primero?",
        "help": "¿Qué hace una mayor frecuencia con la onda sonora a lo largo de la distancia?",
        "feedback": {
          "correct": "Las ondas de mayor frecuencia se debilitan antes de llegar al tejido profundo y el eco no regresa.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué explicación física ofreces primero?",
        "context": "En simulación, una estructura profunda desapareció de la pantalla al cambiar a un transductor de mayor frecuencia. Duda cree que el equipo se estropeó.",
        "options": {
          "option:rtg-2026:s-us:aula-03:i4:a": {
            "label": "Mayor frecuencia se atenúa más y penetra menos",
            "explanation": "Las ondas de mayor frecuencia se debilitan antes de llegar al tejido profundo y el eco no regresa."
          },
          "option:rtg-2026:s-us:aula-03:i4:b": {
            "label": "El gel dejó de funcionar a frecuencias altas",
            "explanation": "El gel elimina bolsas de aire; su función no depende de la frecuencia."
          },
          "option:rtg-2026:s-us:aula-03:i4:c": {
            "label": "El tiempo de retorno se volvió un número negativo",
            "explanation": "El tiempo de retorno no puede ser negativo; el eco simplemente quedó demasiado débil."
          },
          "option:rtg-2026:s-us:aula-03:i4:d": {
            "label": "El equipo solo puede mostrar estructuras superficiales",
            "explanation": "Nada impide al equipo mostrar estructuras profundas con una frecuencia menor."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre frecuencia y profundidad.",
        "help": "Cada ganancia de un lado tiene una compensación del otro.",
        "feedback": {
          "correct": "Mantuviste clara la compensación entre detalle y alcance.",
          "incorrect": "Revisa el concepto: mayor frecuencia gana detalle y pierde profundidad; menor frecuencia hace lo inverso."
        },
        "prompt": "Evalúa cada afirmación sobre frecuencia y profundidad.",
        "statements": {
          "statement:rtg-2026:s-us:aula-03:i5:1": {
            "text": "Menor frecuencia penetra más profundo, pero muestra menos detalle.",
            "explanation": "Verdadero: ganar profundidad conlleva pérdida de resolución."
          },
          "statement:rtg-2026:s-us:aula-03:i5:2": {
            "text": "Subir la frecuencia siempre mejora la imagen a cualquier profundidad.",
            "explanation": "Falso: ganar detalle cuesta penetración, así que las estructuras profundas desaparecen."
          },
          "statement:rtg-2026:s-us:aula-03:i5:3": {
            "text": "Los transductores diagnósticos operan generalmente entre 2 y 20 MHz.",
            "explanation": "Verdadero: ese es el rango típico de frecuencia de los transductores diagnósticos."
          }
        }
      },
      "step:rtg-2026:s-us:aula-03:fecho": {
        "kind": "presentation",
        "title": "Detalle frente a alcance",
        "body": "Puedes predecir que una frecuencia más alta mejora el detalle mientras pierde profundidad, y relacionar los transductores lineal, curvilíneo y sectorial con objetivos superficiales o profundos sin elegir exámenes.",
        "dialogue": {
          "lines": [
            {
              "text": "Cuando las estructuras profundas se desvanecen, piensa primero en frecuencia y atenuación."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-us:aula-04": {
      "step:rtg-2026:s-us:aula-04:abertura": {
        "kind": "presentation",
        "title": "Modos y visualización",
        "body": "Hoy aprenderás a distinguir el modo B, el modo M y el Doppler por lo que muestra cada uno.",
        "dialogue": {
          "setting": "Sala de ecografía simulada",
          "lines": [
            {
              "text": "El equipo tiene botones para modo B, modo M y Doppler. ¿Son todos la misma imagen?"
            },
            {
              "text": "Mismo transductor, distintas formas de mostrar los ecos."
            },
            {
              "text": "¿Qué pone en pantalla cada modo? Piensa en brillo, tiempo y flujo sanguíneo."
            }
          ]
        }
      },
      "step:rtg-2026:s-us:aula-04:conceito": {
        "kind": "presentation",
        "title": "Un mismo eco, distintas formas de mostrarlo",
        "body": "El modo B, o modo brillo, produce la imagen estructural en escala de grises: cuanto más fuerte es el eco, más brillante es el punto. El modo M, o modo movimiento, registra los ecos a lo largo de una sola línea del modo B en el tiempo, mostrando cómo se mueven las estructuras sobre esa línea. El Doppler mide y muestra flujo, como el sanguíneo, con velocidad y dirección; el Doppler color añade un mapa en color. La elastografía, otra función, muestra la rigidez relativa del tejido. Aquí solo distingues qué muestra cada modo.",
        "keyPoints": [
          "Modo B: imagen estructural en escala de grises.",
          "Modo M: una sola línea del modo B seguida en el tiempo.",
          "Doppler: flujo, mostrando velocidad y dirección."
        ]
      },
      "interaction:rtg-2026:s-us:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: De la lección anterior: ¿qué aumenta cuando subes la frecuencia?",
        "help": "Piensa en la compensación entre detalle y alcance.",
        "feedback": {
          "correct": "Mayor frecuencia mejora la resolución mientras penetra menos.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "De la lección anterior: ¿qué aumenta cuando subes la frecuencia?",
        "options": {
          "option:rtg-2026:s-us:aula-04:i1:a": {
            "label": "Profundidad, con pérdida de detalle",
            "explanation": "Es al revés: mayor frecuencia penetra menos."
          },
          "option:rtg-2026:s-us:aula-04:i1:b": {
            "label": "Tanto detalle como profundidad a la vez",
            "explanation": "Existe una compensación entre detalle y profundidad."
          },
          "option:rtg-2026:s-us:aula-04:i1:c": {
            "label": "Detalle, con pérdida de profundidad",
            "explanation": "Mayor frecuencia mejora la resolución mientras penetra menos."
          },
          "option:rtg-2026:s-us:aula-04:i1:d": {
            "label": "Nada; la imagen queda idéntica",
            "explanation": "La frecuencia cambia tanto la resolución como el alcance."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada función de ecografía con lo que muestra.",
        "help": "Por cada nombre, pregúntate: ¿muestra estructura, movimiento en una línea, flujo o rigidez?",
        "feedback": {
          "correct": "Cada función extrae información distinta de las mismas ondas sonoras.",
          "incorrect": "Revisa el concepto: comprueba cuál muestra brillo, movimiento en una línea, flujo o rigidez."
        },
        "prompt": "Relaciona cada función de ecografía con lo que muestra.",
        "pairs": {
          "pair:rtg-2026:s-us:aula-04:i2:1": {
            "left": "Modo B",
            "right": "Imagen en escala de grises según la intensidad del eco"
          },
          "pair:rtg-2026:s-us:aula-04:i2:2": {
            "left": "Modo M",
            "right": "Una sola línea de ecos seguida en el tiempo"
          },
          "pair:rtg-2026:s-us:aula-04:i2:3": {
            "left": "Doppler color",
            "right": "Mapa en color del flujo con velocidad y dirección"
          },
          "pair:rtg-2026:s-us:aula-04:i2:4": {
            "left": "Elastografía",
            "right": "Rigidez relativa del tejido"
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre los modos de ecografía.",
        "help": "¿Qué pone en pantalla cada modo?",
        "feedback": {
          "correct": "Separaste estructura, movimiento, flujo y rigidez.",
          "incorrect": "Revisa el concepto: cada función muestra un tipo distinto de información."
        },
        "prompt": "Evalúa cada afirmación sobre los modos de ecografía.",
        "statements": {
          "statement:rtg-2026:s-us:aula-04:i3:1": {
            "text": "En modo B, el brillo de cada punto refleja la intensidad del eco.",
            "explanation": "Verdadero: el modo B convierte la amplitud del eco en tonos de gris."
          },
          "statement:rtg-2026:s-us:aula-04:i3:2": {
            "text": "El modo M muestra la imagen estructural completa sin relación con el tiempo.",
            "explanation": "Falso: el modo M sigue una sola línea del modo B a lo largo del tiempo."
          },
          "statement:rtg-2026:s-us:aula-04:i3:3": {
            "text": "El Doppler mide flujo, como el de la sangre, con velocidad y dirección.",
            "explanation": "Verdadero: el Doppler es la función de ecografía diseñada para evaluar flujo."
          },
          "statement:rtg-2026:s-us:aula-04:i3:4": {
            "text": "La elastografía mide qué tan rápido circula la sangre.",
            "explanation": "Falso: la elastografía muestra la rigidez relativa del tejido, no el flujo sanguíneo."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: ¿Qué modo muestra cómo se mueven las estructuras a lo largo de una sola línea en el tiempo?",
        "help": "La M de modo M corresponde a movimiento.",
        "feedback": {
          "correct": "El modo M registra una sola línea del modo B a lo largo del tiempo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué modo muestra cómo se mueven las estructuras a lo largo de una sola línea en el tiempo?",
        "options": {
          "option:rtg-2026:s-us:aula-04:i4:a": {
            "label": "Modo B",
            "explanation": "El modo B produce la imagen estructural sin eje temporal."
          },
          "option:rtg-2026:s-us:aula-04:i4:b": {
            "label": "Elastografía",
            "explanation": "La elastografía muestra rigidez tisular, no movimiento."
          },
          "option:rtg-2026:s-us:aula-04:i4:c": {
            "label": "Imagen 3D",
            "explanation": "La imagen 3D muestra volumen, no una sola línea seguida en el tiempo."
          },
          "option:rtg-2026:s-us:aula-04:i4:d": {
            "label": "Modo M",
            "explanation": "El modo M registra una sola línea del modo B a lo largo del tiempo."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la frase sobre una exploración ecográfica simulada de una arteria del brazo.",
        "help": "Además de la dirección, ¿qué más describe un flujo en movimiento?",
        "feedback": {
          "correct": "Exacto: en una arteria del brazo, como en cualquier vaso sanguíneo, el Doppler muestra hacia dónde y cuán rápido circula la sangre.",
          "incorrect": "Piensa en lo que se mide en un flujo en movimiento, no en rasgos estáticos del tejido como anchura o densidad."
        },
        "prompt": "Completa la frase sobre una exploración ecográfica simulada de una arteria del brazo.",
        "segments": [
          "En una arteria del brazo, el Doppler color muestra la dirección y la ",
          " del flujo sanguíneo."
        ],
        "tokens": {
          "token:rtg-2026:s-us:aula-04:i5:4": "densidad",
          "token:rtg-2026:s-us:aula-04:i5:2": "anchura",
          "token:rtg-2026:s-us:aula-04:i5:3": "temperatura",
          "token:rtg-2026:s-us:aula-04:i5:1": "velocidad"
        }
      },
      "step:rtg-2026:s-us:aula-04:fecho": {
        "kind": "presentation",
        "title": "Qué muestra cada modo",
        "body": "Puedes distinguir modo B, modo M y Doppler por lo que muestra cada uno, y recordar que la elastografía muestra la rigidez relativa del tejido.",
        "dialogue": {
          "lines": [
            {
              "text": "Mismas ondas sonoras, distinta información: el modo es la pregunta que le haces al eco."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-us:aula-05": {
      "step:rtg-2026:s-us:aula-05:abertura": {
        "kind": "presentation",
        "title": "Artefactos y seguridad",
        "body": "Hoy aprenderás a reconocer la sombra y el refuerzo como fenómenos físicos y a aplicar el principio ALARA.",
        "dialogue": {
          "setting": "Sala de ecografía simulada",
          "lines": [
            {
              "text": "Detrás de ese punto brillante, la imagen se puso oscura. ¿Algo salió mal?"
            },
            {
              "text": "No necesariamente. ¿Qué fenómeno del sonido podría causar eso?"
            },
            {
              "text": "Y algo más: la ecografía no usa radiación ionizante, pero tampoco es ilimitada."
            }
          ]
        }
      },
      "step:rtg-2026:s-us:aula-05:conceito": {
        "kind": "presentation",
        "title": "Sombra, refuerzo y ALARA",
        "body": "La sombra acústica aparece detrás de un reflector intenso, como aire, cálculos o hueso, porque el sonido se refleja o absorbe y casi nada logra atravesarlo. El refuerzo acústico posterior aparece detrás de una estructura llena de líquido sin ecos: el sonido pierde poca energía allí, así que la región posterior se ve más brillante. Ambos son fenómenos físicos del sonido, no diagnósticos. En seguridad: la ecografía no usa radiación ionizante, pero su energía puede calentar levemente los tejidos y causar cavitación. Aplica el principio ALARA (tan bajo como sea razonablemente alcanzable): usa solo la exposición necesaria para la imagen.",
        "keyPoints": [
          "Sombra: detrás de un reflector intenso; refuerzo: detrás de líquido sin ecos.",
          "Ambos resultan de cómo se refleja o atenúa el sonido.",
          "Principio ALARA: usar solo la exposición necesaria para la imagen."
        ]
      },
      "interaction:rtg-2026:s-us:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: De la lección 2: ¿por qué se coloca gel ecográfico entre la piel y el transductor?",
        "help": "Recuerda qué hace el aire con las ondas de ultrasonido.",
        "feedback": {
          "correct": "El aire bloquea las ondas de ultrasonido; sin él, la onda entra al cuerpo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "De la lección 2: ¿por qué se coloca gel ecográfico entre la piel y el transductor?",
        "options": {
          "option:rtg-2026:s-us:aula-05:i1:a": {
            "label": "Para enfriar el cristal piezoeléctrico",
            "explanation": "El gel ecográfico no regula la temperatura del cristal."
          },
          "option:rtg-2026:s-us:aula-05:i1:b": {
            "label": "Para filtrar radiación en la sala de imagen",
            "explanation": "En la ecografía no interviene radiación ionizante."
          },
          "option:rtg-2026:s-us:aula-05:i1:c": {
            "label": "Para eliminar bolsas de aire en el recorrido",
            "explanation": "El aire bloquea las ondas de ultrasonido; sin él, la onda entra al cuerpo."
          },
          "option:rtg-2026:s-us:aula-05:i1:d": {
            "label": "Para aumentar la frecuencia del pulso sonoro",
            "explanation": "El gel no cambia la frecuencia del pulso sonoro."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: Selecciona todas las afirmaciones verdaderas sobre la sombra acústica y el refuerzo.",
        "help": "Pregúntate: ¿detrás de qué pasa poco sonido y detrás de qué pasa con mínima pérdida?",
        "feedback": {
          "correct": "Seleccionaste las tres afirmaciones que describen la física de ambos fenómenos.",
          "incorrect": "Vuelve a leer el concepto: sombra detrás de un reflector intenso, refuerzo detrás de líquido, ambos efectos físicos del sonido."
        },
        "prompt": "Selecciona todas las afirmaciones verdaderas sobre la sombra acústica y el refuerzo.",
        "options": {
          "option:rtg-2026:s-us:aula-05:i2:a": {
            "label": "La sombra ocurre cuando un eco vuelve más fuerte de lo esperado",
            "explanation": "En la sombra, detrás del reflector regresa una señal mucho más débil."
          },
          "option:rtg-2026:s-us:aula-05:i2:b": {
            "label": "La sombra aparece detrás de reflectores intensos, como aire o hueso",
            "explanation": "Verdadero: el sonido se refleja o absorbe, por lo que casi nada logra atravesar."
          },
          "option:rtg-2026:s-us:aula-05:i2:c": {
            "label": "El refuerzo aparece detrás de estructuras sólidas y densas",
            "explanation": "El refuerzo aparece detrás de una estructura llena de líquido, no de un sólido denso."
          },
          "option:rtg-2026:s-us:aula-05:i2:d": {
            "label": "El refuerzo aparece detrás de una estructura llena de líquido",
            "explanation": "Verdadero: el líquido atenúa poco, haciendo que la región posterior se vea más brillante."
          },
          "option:rtg-2026:s-us:aula-05:i2:e": {
            "label": "Ambos fenómenos provienen de cómo se refleja o atenúa el sonido",
            "explanation": "Verdadero: ambos son efectos físicos del sonido al atravesar los tejidos."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre la seguridad en ecografía.",
        "help": "¿Qué garantiza la ausencia de radiación ionizante y qué no garantiza?",
        "feedback": {
          "correct": "Separaste no usar radiación ionizante de no requerir cuidados de seguridad.",
          "incorrect": "Revisa: no usar radiación ionizante no significa cero efectos biológicos; limita la exposición a lo necesario."
        },
        "prompt": "Evalúa cada afirmación sobre la seguridad en ecografía.",
        "statements": {
          "statement:rtg-2026:s-us:aula-05:i3:1": {
            "text": "El principio ALARA limita la exposición a lo necesario para obtener la imagen.",
            "explanation": "Verdadero: el principio ALARA exige la menor exposición que aporte la información diagnóstica necesaria."
          },
          "statement:rtg-2026:s-us:aula-05:i3:2": {
            "text": "Al no usar radiación ionizante, la ecografía no requiere cuidado con tiempo ni potencia.",
            "explanation": "Falso: la energía del ultrasonido puede calentar levemente los tejidos, así que el tiempo debe limitarse a lo necesario."
          },
          "statement:rtg-2026:s-us:aula-05:i3:3": {
            "text": "La energía del ultrasonido puede calentar levemente los tejidos del cuerpo.",
            "explanation": "Verdadero: el calentamiento tisular leve y la cavitación son efectos biológicos posibles."
          },
          "statement:rtg-2026:s-us:aula-05:i3:4": {
            "text": "Se recomienda grabar videos de recuerdo en ecografía sin necesidad médica.",
            "explanation": "Falso: se desaconseja el uso no médico, como las grabaciones de recuerdo."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cómo respondes en esta situación?",
        "help": "¿Qué cubre la solicitud de examen y qué queda fuera de ella?",
        "feedback": {
          "correct": "El tiempo adicional innecesario va contra ALARA; esa decisión corresponde al equipo clínico.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo respondes en esta situación?",
        "context": "Durante una práctica simulada, un compañero sugiere mantener el transductor fijo en un punto varios minutos para grabar un video de recuerdo. La solicitud de examen no incluye eso.",
        "options": {
          "option:rtg-2026:s-us:aula-05:i4:a": {
            "label": "Aceptar, ya que la ecografía no utiliza radiación ionizante",
            "explanation": "Incluso sin radiación ionizante, siguen siendo posibles un leve calentamiento tisular y la cavitación."
          },
          "option:rtg-2026:s-us:aula-05:i4:b": {
            "label": "Recordarle el principio ALARA y pedir orientación al equipo",
            "explanation": "El tiempo adicional innecesario va contra ALARA; esa decisión corresponde al equipo clínico."
          },
          "option:rtg-2026:s-us:aula-05:i4:c": {
            "label": "Aceptar si se sube la potencia de salida para nitidez",
            "explanation": "Subir la potencia de salida va directamente en contra del principio ALARA."
          },
          "option:rtg-2026:s-us:aula-05:i4:d": {
            "label": "Guardar silencio y no decir nada para evitar incomodidad",
            "explanation": "Callar no resuelve el problema; expresa tu inquietud y pide apoyo al equipo."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En simulación, la región detrás de una vejiga llena de líquido se ve más brillante que el área contigua. ¿Qué fenómeno físico explica esto?",
        "help": "¿El líquido sin ecos atenúa mucho o muy poco el sonido?",
        "feedback": {
          "correct": "La baja atenuación en el líquido hace que la región detrás se vea más brillante.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En simulación, la región detrás de una vejiga llena de líquido se ve más brillante que el área contigua. ¿Qué fenómeno físico explica esto?",
        "options": {
          "option:rtg-2026:s-us:aula-05:i5:a": {
            "label": "Sombra acústica, porque el líquido refleja todo",
            "explanation": "La sombra proviene de un reflector intenso, mientras que el líquido deja pasar el sonido."
          },
          "option:rtg-2026:s-us:aula-05:i5:b": {
            "label": "Un defecto del gel que ilumina el tejido profundo",
            "explanation": "El gel ecográfico no ilumina regiones profundas."
          },
          "option:rtg-2026:s-us:aula-05:i5:c": {
            "label": "Menor frecuencia iluminando la imagen profunda",
            "explanation": "La frecuencia por sí sola no explica una banda brillante justo detrás del líquido."
          },
          "option:rtg-2026:s-us:aula-05:i5:d": {
            "label": "Refuerzo posterior, porque el líquido atenúa poco",
            "explanation": "La baja atenuación en el líquido hace que la región detrás se vea más brillante."
          }
        }
      },
      "step:rtg-2026:s-us:aula-05:fecho": {
        "kind": "presentation",
        "title": "Fenómenos y exposición",
        "body": "Reconoces la sombra y el refuerzo como efectos físicos del sonido y aplicas el principio ALARA: usar solo la exposición necesaria para una imagen diagnóstica y llevar cualquier duda al equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "Tú describes un fenómeno físico. Qué hacer con él corresponde al equipo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-us:aula-06": {
      "step:rtg-2026:s-us:aula-06:abertura": {
        "kind": "presentation",
        "title": "Dónde encaja el profesional de imagen",
        "body": "Hoy aprenderás a separar las tareas universales de apoyo de lo que confirmas con supervisión y lo que nunca corresponde al estudiante.",
        "dialogue": {
          "setting": "Sala de ecografía simulada",
          "lines": [
            {
              "text": "Si el equipo es tan claro de entender, ¿ya puedo realizar el examen?"
            },
            {
              "text": "Entender la física no otorga habilitación profesional. Quién prepara, quién explora y quién firma el informe varía según el servicio."
            },
            {
              "text": "¿Qué aplica en toda sala de imagen y qué debes preguntar antes de actuar?"
            }
          ]
        }
      },
      "step:rtg-2026:s-us:aula-06:conceito": {
        "kind": "presentation",
        "title": "Tu papel en el equipo",
        "body": "El alcance de quien trabaja en ecografía varía según el servicio. En muchos países, un profesional de ecografía u otro profesional de imagen realiza la exploración ecográfica y un radiólogo la interpreta; las normas locales y políticas del servicio definen quién explora y quién firma el informe, con tareas compartidas en el equipo. Por eso preguntas y sigues la política del lugar. Válido en todos lados: preparar sala y equipo, limpiar el transductor, recibir e identificar al paciente, registrar y asistir a quien opera el equipo. Nunca es papel del estudiante: interpretar imágenes, dar resultados al paciente ni decidir conducta clínica. Ante dudas, describe y pregunta.",
        "keyPoints": [
          "El alcance de cada función (preparación, exploración, informe) varía según el servicio; pregunta y sigue la política local.",
          "En todo servicio, el estudiante apoya: preparación de sala, limpieza del transductor, acogida y registro.",
          "Interpretar, dar resultados y decidir conducta clínica nunca corresponden al estudiante."
        ]
      },
      "interaction:rtg-2026:s-us:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: De la lección anterior: ¿qué principio limita la exposición en ecografía a lo necesario para la imagen?",
        "help": "Piensa en usar la exposición más baja razonablemente alcanzable.",
        "feedback": {
          "correct": "ALARA exige usar solo la exposición necesaria para obtener una imagen diagnóstica.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "De la lección anterior: ¿qué principio limita la exposición en ecografía a lo necesario para la imagen?",
        "options": {
          "option:rtg-2026:s-us:aula-06:i1:a": {
            "label": "El principio de máxima frecuencia",
            "explanation": "La máxima frecuencia pierde profundidad y no es un principio de seguridad."
          },
          "option:rtg-2026:s-us:aula-06:i1:b": {
            "label": "El principio ALARA",
            "explanation": "ALARA exige usar solo la exposición necesaria para obtener una imagen diagnóstica."
          },
          "option:rtg-2026:s-us:aula-06:i1:c": {
            "label": "El principio de gel obligatorio",
            "explanation": "El gel es un medio de acoplamiento, no un principio de seguridad de exposición."
          },
          "option:rtg-2026:s-us:aula-06:i1:d": {
            "label": "El principio de imagen 3D",
            "explanation": "No existe tal principio; 3D es solo una opción de visualización."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación según lo que respalda la fuente.",
        "help": "¿La afirmación aplica en todos lados o depende del servicio?",
        "feedback": {
          "correct": "Separaste lo que varía según el servicio de lo que aplica en toda sala.",
          "incorrect": "Revisa: el alcance varía según el servicio, e interpretar imágenes nunca corresponde al estudiante."
        },
        "prompt": "Evalúa cada afirmación según lo que respalda la fuente.",
        "statements": {
          "statement:rtg-2026:s-us:aula-06:i2:1": {
            "text": "Quién prepara, quién explora y quién firma el informe varía según el servicio y las normas locales.",
            "explanation": "Verdadero: por eso el estudiante pregunta y sigue la política del servicio."
          },
          "statement:rtg-2026:s-us:aula-06:i2:2": {
            "text": "En cualquier centro, los estudiantes pueden apoyar en la preparación de sala y limpieza del transductor.",
            "explanation": "Verdadero: preparar la sala, limpiar, recibir al paciente y registrar aplican en todos lados."
          },
          "statement:rtg-2026:s-us:aula-06:i2:3": {
            "text": "Entender la física del ultrasonido por sí solo define quién realiza exámenes en un centro.",
            "explanation": "Falso: quién realiza exámenes depende de la política del servicio, no del curso; consulta con supervisión."
          },
          "statement:rtg-2026:s-us:aula-06:i2:4": {
            "text": "Al notar algo en pantalla, un estudiante puede anotar su propia interpretación.",
            "explanation": "Falso: la interpretación corresponde al informe; describe lo que viste y pide apoyo al equipo."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada elemento en el grupo respaldado por la fuente o el alcance del curso.",
        "help": "¿Cada elemento es apoyo en preparación, interpretación o algo por confirmar con supervisión?",
        "feedback": {
          "correct": "Separaste el apoyo en preparación, la interpretación fuera de tu papel y lo que debes confirmar con el servicio.",
          "incorrect": "Pregúntate en cada elemento: ¿es apoyo en preparación, algo que nunca hace el estudiante o algo que se pregunta al servicio?"
        },
        "prompt": "Clasifica cada elemento en el grupo respaldado por la fuente o el alcance del curso.",
        "categories": {
          "group:rtg-2026:s-us:aula-06:i3:a": "Apoyo en preparación",
          "group:rtg-2026:s-us:aula-06:i3:b": "Nunca es papel del estudiante",
          "group:rtg-2026:s-us:aula-06:i3:c": "Preguntar al servicio"
        },
        "items": {
          "item:rtg-2026:s-us:aula-06:i3:5": "Decidir si un estudiante puede explorar de forma autónoma",
          "item:rtg-2026:s-us:aula-06:i3:1": "Recordar al paciente que se quite las joyas",
          "item:rtg-2026:s-us:aula-06:i3:2": "Preparar la sala y el gel antes de que llegue el paciente",
          "item:rtg-2026:s-us:aula-06:i3:3": "Interpretar la imagen ecográfica por tu cuenta",
          "item:rtg-2026:s-us:aula-06:i3:4": "Definir quién realiza las exploraciones en cada clínica"
        }
      },
      "interaction:rtg-2026:s-us:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cómo respondes en esta situación?",
        "help": "¿Quién interpreta el examen y comunica los resultados?",
        "feedback": {
          "correct": "Interpretar y dar resultados no es papel del estudiante; el equipo orienta al paciente.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo respondes en esta situación?",
        "context": "Durante una práctica clínica simulada, la Sra. Marta mira la pantalla y pregunta: \"¿Qué vio? ¿Está todo bien conmigo?\"",
        "options": {
          "option:rtg-2026:s-us:aula-06:i4:a": {
            "label": "Decirle que todo se ve normal para tranquilizarla",
            "explanation": "Cualquier opinión informal actúa como un informe, lo cual está fuera de tu papel."
          },
          "option:rtg-2026:s-us:aula-06:i4:b": {
            "label": "Explicar que los resultados los da el equipo y llamarlo",
            "explanation": "Interpretar y dar resultados no es papel del estudiante; el equipo orienta al paciente."
          },
          "option:rtg-2026:s-us:aula-06:i4:c": {
            "label": "Describir lo que parece un hallazgo en la pantalla",
            "explanation": "Describir la imagen como opinión clínica es interpretar, lo cual no corresponde al estudiante."
          },
          "option:rtg-2026:s-us:aula-06:i4:d": {
            "label": "Apartar el monitor y no darle ninguna respuesta",
            "explanation": "El silencio frío no acompaña al paciente; explica con amabilidad y llama al equipo."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En un nuevo centro clínico, no está claro si un estudiante puede hacer una exploración ecográfica solo. ¿Qué debe hacer el estudiante?",
        "help": "¿A quién debes preguntar qué corresponde a tu papel?",
        "feedback": {
          "correct": "Ante la duda, pregunta a supervisión qué entra en tu papel.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En un nuevo centro clínico, no está claro si un estudiante puede hacer una exploración ecográfica solo. ¿Qué debe hacer el estudiante?",
        "options": {
          "option:rtg-2026:s-us:aula-06:i5:a": {
            "label": "Explorar solo, ya que entendió la física",
            "explanation": "Entender la física no otorga habilitación profesional."
          },
          "option:rtg-2026:s-us:aula-06:i5:b": {
            "label": "Preguntar a un compañero que tampoco lo sabe",
            "explanation": "Un compañero sin esa información no puede hablar por el servicio."
          },
          "option:rtg-2026:s-us:aula-06:i5:c": {
            "label": "Preguntar al equipo antes de hacer la exploración",
            "explanation": "Ante la duda, pregunta a supervisión qué entra en tu papel."
          },
          "option:rtg-2026:s-us:aula-06:i5:d": {
            "label": "Esperar en silencio hasta que alguien lo llame",
            "explanation": "Guardar silencio deja la duda sin resolver; habla y pide apoyo."
          }
        }
      },
      "step:rtg-2026:s-us:aula-06:fecho": {
        "kind": "presentation",
        "title": "Lo que corresponde al equipo",
        "body": "Puedes separar el apoyo válido en cualquier sala de lo que confirmas con supervisión y lo que nunca corresponde al estudiante: interpretar y dar resultados. Este curso no otorga habilitación profesional; ante dudas, describe y pregunta al equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "Saber dónde termina tu papel forma parte de aprender bien."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:s-us:aula-01:c1": {
      "prompt": "¿Qué propiedad distingue al ultrasonido del sonido que los humanos pueden oír?",
      "options": {
        "option:rtg-2026:s-us:aula-01:c1:a": "Frecuencia superior a 20 kHz",
        "option:rtg-2026:s-us:aula-01:c1:b": "Menor velocidad en el aire",
        "option:rtg-2026:s-us:aula-01:c1:c": "Naturaleza electromagnética",
        "option:rtg-2026:s-us:aula-01:c1:d": "Necesidad de radiación ionizante"
      },
      "feedback": {
        "correct": "Exacto: ultra significa más allá del rango audible, por encima de 20 kHz.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-us:aula-01:c2": {
      "prompt": "Con la velocidad del sonido fija en 1540 m/s, ¿qué frecuencia produce la longitud de onda más corta?",
      "options": {
        "option:rtg-2026:s-us:aula-01:c2:a": "1 MHz",
        "option:rtg-2026:s-us:aula-01:c2:b": "2 MHz",
        "option:rtg-2026:s-us:aula-01:c2:c": "5 MHz",
        "option:rtg-2026:s-us:aula-01:c2:d": "3 MHz"
      },
      "feedback": {
        "correct": "Una frecuencia más alta a velocidad fija acorta la longitud de onda.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-us:aula-02:c1": {
      "prompt": "¿Qué elimina el gel ecográfico entre la piel y el transductor?",
      "options": {
        "option:rtg-2026:s-us:aula-02:c1:a": "Descargas eléctricas hacia el cristal",
        "option:rtg-2026:s-us:aula-02:c1:b": "Radiación dispersa en la sala",
        "option:rtg-2026:s-us:aula-02:c1:c": "Ruido audible en la sala de imagen",
        "option:rtg-2026:s-us:aula-02:c1:d": "Bolsas de aire en el paso del sonido"
      },
      "feedback": {
        "correct": "El aire bloquea las ondas de ultrasonido; sin él, las ondas entran al cuerpo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-us:aula-02:c2": {
      "prompt": "¿Qué produce el cristal piezoeléctrico cuando le llega un eco?",
      "options": {
        "option:rtg-2026:s-us:aula-02:c2:a": "Un nuevo pulso sonoro igual al eco",
        "option:rtg-2026:s-us:aula-02:c2:b": "Un campo eléctrico leído por el equipo",
        "option:rtg-2026:s-us:aula-02:c2:c": "Calor que entibia la piel del paciente",
        "option:rtg-2026:s-us:aula-02:c2:d": "Luz que construye la imagen final"
      },
      "feedback": {
        "correct": "La conversión piezoeléctrica funciona en ambos sentidos.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-us:aula-03:c1": {
      "prompt": "¿Qué efecto tiene aumentar la frecuencia del transductor?",
      "options": {
        "option:rtg-2026:s-us:aula-03:c1:a": "Menos detalle y más penetración",
        "option:rtg-2026:s-us:aula-03:c1:b": "Más detalle y más penetración",
        "option:rtg-2026:s-us:aula-03:c1:c": "Más detalle y menos penetración",
        "option:rtg-2026:s-us:aula-03:c1:d": "Ningún cambio en el detalle de la imagen"
      },
      "feedback": {
        "correct": "Una frecuencia más alta se atenúa más, pero produce una imagen más nítida.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-us:aula-03:c2": {
      "prompt": "¿Qué descripción corresponde a un transductor de baja frecuencia?",
      "options": {
        "option:rtg-2026:s-us:aula-03:c2:a": "Alcanza más profundidad, con menos detalle",
        "option:rtg-2026:s-us:aula-03:c2:b": "Muestra tejido superficial con detalle fino",
        "option:rtg-2026:s-us:aula-03:c2:c": "No logra penetrar más allá de la piel",
        "option:rtg-2026:s-us:aula-03:c2:d": "Solo funciona con gel ecográfico teñido"
      },
      "feedback": {
        "correct": "Menor frecuencia penetra más profundo, a costa de menor resolución.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-us:aula-04:c1": {
      "prompt": "¿Qué información muestra el modo B?",
      "options": {
        "option:rtg-2026:s-us:aula-04:c1:a": "Velocidad del flujo mostrada en color",
        "option:rtg-2026:s-us:aula-04:c1:b": "Una imagen estructural en escala de grises",
        "option:rtg-2026:s-us:aula-04:c1:c": "Una sola línea seguida en el tiempo",
        "option:rtg-2026:s-us:aula-04:c1:d": "Rigidez relativa del tejido"
      },
      "feedback": {
        "correct": "El brillo de cada punto sigue la intensidad de cada eco que regresa.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-us:aula-04:c2": {
      "prompt": "¿Qué función muestra la velocidad y la dirección del flujo sanguíneo?",
      "options": {
        "option:rtg-2026:s-us:aula-04:c2:a": "Modo B",
        "option:rtg-2026:s-us:aula-04:c2:b": "Modo M",
        "option:rtg-2026:s-us:aula-04:c2:c": "Elastografía",
        "option:rtg-2026:s-us:aula-04:c2:d": "Doppler"
      },
      "feedback": {
        "correct": "El Doppler mide y visualiza el flujo sanguíneo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-us:aula-05:c1": {
      "prompt": "¿Qué exige el principio ALARA en ecografía?",
      "options": {
        "option:rtg-2026:s-us:aula-05:c1:a": "Limitar la exposición a lo necesario para la imagen",
        "option:rtg-2026:s-us:aula-05:c1:b": "Reducir el tiempo de exploración hasta cero",
        "option:rtg-2026:s-us:aula-05:c1:c": "Subir la potencia de salida para terminar antes",
        "option:rtg-2026:s-us:aula-05:c1:d": "Omitir precauciones porque no hay radiación"
      },
      "feedback": {
        "correct": "Menos de eso pierde calidad diagnóstica; más añade exposición sin beneficio.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-us:aula-05:c2": {
      "prompt": "¿Qué aparece detrás de un reflector intenso como el hueso?",
      "options": {
        "option:rtg-2026:s-us:aula-05:c2:a": "Refuerzo acústico posterior",
        "option:rtg-2026:s-us:aula-05:c2:b": "Un aumento en la frecuencia del sonido",
        "option:rtg-2026:s-us:aula-05:c2:c": "Sombra acústica",
        "option:rtg-2026:s-us:aula-05:c2:d": "Mayor brillo en el modo B"
      },
      "feedback": {
        "correct": "Casi no pasa sonido, dejando oscura la región posterior.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-us:aula-06:c1": {
      "prompt": "En un servicio nuevo, ¿qué tarea cuenta como apoyo del estudiante en cualquier lugar, siguiendo el protocolo local?",
      "options": {
        "option:rtg-2026:s-us:aula-06:c1:a": "Interpretar la imagen para el paciente",
        "option:rtg-2026:s-us:aula-06:c1:b": "Decidir la conducta clínica para el caso",
        "option:rtg-2026:s-us:aula-06:c1:c": "Realizar la exploración ecográfica solo",
        "option:rtg-2026:s-us:aula-06:c1:d": "Limpiar el transductor y preparar la sala"
      },
      "feedback": {
        "correct": "Preparar la sala y limpiar, siguiendo el protocolo del lugar, son tareas de apoyo en todos lados.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-us:aula-06:c2": {
      "prompt": "Un estudiante llega a un servicio donde otro rol realiza las exploraciones respecto a su centro anterior. ¿Qué debe hacer primero?",
      "options": {
        "option:rtg-2026:s-us:aula-06:c2:a": "Repetir lo que hacía en el centro anterior",
        "option:rtg-2026:s-us:aula-06:c2:b": "Preguntar a supervisión qué abarca su papel allí",
        "option:rtg-2026:s-us:aula-06:c2:c": "Copiar lo que esté haciendo otro estudiante",
        "option:rtg-2026:s-us:aula-06:c2:d": "Decidir según la tarea que parezca más sencilla"
      },
      "feedback": {
        "correct": "Supervisión aclara qué entra dentro del alcance del estudiante en ese servicio.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:s-us:aula-01": {
      "hook": "Completa la frase: el equipo mide el tiempo de retorno del ____.",
      "guided": {
        "prompt": "¿Qué mide el equipo de cada eco para estimar la distancia?",
        "options": {
          "option:rtg-2026:s-us:aula-01:rg:a": "El color del tejido",
          "option:rtg-2026:s-us:aula-01:rg:b": "El tiempo de retorno",
          "option:rtg-2026:s-us:aula-01:rg:c": "La dosis de radiación recibida",
          "option:rtg-2026:s-us:aula-01:rg:d": "El peso del órgano"
        },
        "feedback": {
          "correct": "Combinado con la velocidad del sonido en tejido, el tiempo de retorno se convierte en distancia.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un eco regresa el doble de tarde que otro en la misma línea. ¿Qué indica eso?",
        "options": {
          "option:rtg-2026:s-us:aula-01:rt:a": "Su interfaz está más cerca",
          "option:rtg-2026:s-us:aula-01:rt:b": "Su tejido está más caliente",
          "option:rtg-2026:s-us:aula-01:rt:c": "El pulso cambió de tipo de onda",
          "option:rtg-2026:s-us:aula-01:rt:d": "Su interfaz está más lejos"
        },
        "feedback": {
          "correct": "Un mayor tiempo de retorno significa una mayor distancia recorrida.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-us:aula-02": {
      "hook": "Completa la frase: el cristal convierte un campo eléctrico en ____ y el sonido en campo eléctrico.",
      "guided": {
        "prompt": "¿Qué paso ocurre justo antes de que el equipo calcule la distancia?",
        "options": {
          "option:rtg-2026:s-us:aula-02:rg:a": "El cristal emite el pulso sonoro",
          "option:rtg-2026:s-us:aula-02:rg:b": "Se aplica gel ecográfico sobre la piel",
          "option:rtg-2026:s-us:aula-02:rg:c": "El eco regresa como señal eléctrica",
          "option:rtg-2026:s-us:aula-02:rg:d": "El pulso se refleja en una interfaz tisular"
        },
        "feedback": {
          "correct": "Solo tras recibir el eco que regresa el equipo tiene un tiempo para medir.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En un diagrama, el eco regresa al cristal y no pasa nada. ¿Qué falta en el diagrama?",
        "options": {
          "option:rtg-2026:s-us:aula-02:rt:a": "Convertir sonido en radiación ionizante",
          "option:rtg-2026:s-us:aula-02:rt:b": "Convertir sonido en una señal eléctrica",
          "option:rtg-2026:s-us:aula-02:rt:c": "Calor liberado por el gel ecográfico",
          "option:rtg-2026:s-us:aula-02:rt:d": "Un cambio en el color del tejido"
        },
        "feedback": {
          "correct": "Sin esa conversión, el equipo no puede leer el eco que regresa.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-us:aula-03": {
      "hook": "Completa la frase: mayor frecuencia da más ____, pero menos profundidad.",
      "guided": {
        "prompt": "¿Qué par vincula correctamente frecuencia y alcance?",
        "options": {
          "option:rtg-2026:s-us:aula-03:rg:a": "Alta frecuencia y objetivo profundo",
          "option:rtg-2026:s-us:aula-03:rg:b": "Baja frecuencia y objetivo profundo",
          "option:rtg-2026:s-us:aula-03:rg:c": "Alta frecuencia y tiempo de retorno cero",
          "option:rtg-2026:s-us:aula-03:rg:d": "Baja frecuencia y máximo detalle"
        },
        "feedback": {
          "correct": "La baja frecuencia alcanza estructuras más profundas.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Una estructura superficial requiere detalle fino. ¿Qué rango de frecuencia encaja mejor?",
        "options": {
          "option:rtg-2026:s-us:aula-03:rt:a": "Menor frecuencia",
          "option:rtg-2026:s-us:aula-03:rt:b": "Cualquier frecuencia, sin diferencia",
          "option:rtg-2026:s-us:aula-03:rt:c": "Frecuencia cero",
          "option:rtg-2026:s-us:aula-03:rt:d": "Mayor frecuencia"
        },
        "feedback": {
          "correct": "Superficial y detallado: encaja mayor frecuencia, y la pérdida de profundidad importa poco.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-us:aula-04": {
      "hook": "Completa la frase: el modo M sigue una sola ____ del modo B en el tiempo.",
      "guided": {
        "prompt": "¿Qué función muestra un mapa en color del flujo sanguíneo?",
        "options": {
          "option:rtg-2026:s-us:aula-04:rg:a": "Modo M",
          "option:rtg-2026:s-us:aula-04:rg:b": "Modo B",
          "option:rtg-2026:s-us:aula-04:rg:c": "Doppler color",
          "option:rtg-2026:s-us:aula-04:rg:d": "Alta frecuencia"
        },
        "feedback": {
          "correct": "Los colores codifican la velocidad y dirección del flujo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Una pantalla sigue los ecos a lo largo de una sola línea en el tiempo. ¿Qué modo es?",
        "options": {
          "option:rtg-2026:s-us:aula-04:rt:a": "Modo M",
          "option:rtg-2026:s-us:aula-04:rt:b": "Modo B",
          "option:rtg-2026:s-us:aula-04:rt:c": "Doppler color",
          "option:rtg-2026:s-us:aula-04:rt:d": "Elastografía"
        },
        "feedback": {
          "correct": "Seguir una sola línea del modo B en el tiempo es el modo M.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-us:aula-05": {
      "hook": "Completa la frase: detrás de un reflector intenso casi no pasa sonido y aparece ____.",
      "guided": {
        "prompt": "¿Qué afirmación sobre la seguridad en ecografía es verdadera?",
        "options": {
          "option:rtg-2026:s-us:aula-05:rg:a": "Emite radiación ionizante",
          "option:rtg-2026:s-us:aula-05:rg:b": "Puede calentar levemente los tejidos",
          "option:rtg-2026:s-us:aula-05:rg:c": "El tiempo de exposición no importa",
          "option:rtg-2026:s-us:aula-05:rg:d": "Siempre se recomiendan videos de recuerdo"
        },
        "feedback": {
          "correct": "Por eso la exposición se limita a lo necesario.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Detrás de un quiste lleno de líquido, la imagen se ve más brillante. ¿Cómo se llama este fenómeno?",
        "options": {
          "option:rtg-2026:s-us:aula-05:rt:a": "Sombra acústica",
          "option:rtg-2026:s-us:aula-05:rt:b": "Efecto Doppler",
          "option:rtg-2026:s-us:aula-05:rt:c": "Visualización temporal en modo M",
          "option:rtg-2026:s-us:aula-05:rt:d": "Refuerzo posterior"
        },
        "feedback": {
          "correct": "La baja atenuación a través del líquido hace que la región posterior se vea más brillante.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-us:aula-06": {
      "hook": "Completa la frase: cuando no sabes quién realiza la exploración, le ____ a supervisión.",
      "guided": {
        "prompt": "Cuando tienes dudas sobre qué entra en tu papel durante un examen, ¿cuál es el paso adecuado?",
        "options": {
          "option:rtg-2026:s-us:aula-06:rg:a": "Actuar como creas más conveniente",
          "option:rtg-2026:s-us:aula-06:rg:b": "Esperar a que otra persona lo note",
          "option:rtg-2026:s-us:aula-06:rg:c": "Describir la duda y pedir apoyo",
          "option:rtg-2026:s-us:aula-06:rg:d": "Editar el registro del examen por tu cuenta"
        },
        "feedback": {
          "correct": "Cualquier duda se lleva directamente al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "¿Qué elemento es apoyo en preparación en lugar de interpretación?",
        "options": {
          "option:rtg-2026:s-us:aula-06:rt:a": "Recordar al paciente que se quite las joyas",
          "option:rtg-2026:s-us:aula-06:rt:b": "Interpretar la imagen y firmar el informe",
          "option:rtg-2026:s-us:aula-06:rt:c": "Decidir si un estudiante realiza el examen",
          "option:rtg-2026:s-us:aula-06:rt:d": "Interpretar la imagen para el paciente"
        },
        "feedback": {
          "correct": "Eso es apoyo en preparación realizado antes de comenzar la exploración.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
