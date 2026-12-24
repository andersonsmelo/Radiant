// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M20_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m20",
  "unitId": "unit:rtg-2026:m20",
  "contentVersion": "rtg-2026-m20-v1",
  "locale": "es",
  "materialSha256": "4f450427aac20c259b2be31a130a20586d3faac7312ac80c03ca5b255bd57980",
  "presentation": {
    "title": "Sistemas del cuerpo en funcionamiento",
    "description": "Cómo funcionan la respiración, la circulación, la digestión, la eliminación y el control nervioso en lo que importa para adquirir imágenes, sin enseñar enfermedades ni decisiones clínicas.",
    "unitTitle": "Sistemas del cuerpo en funcionamiento",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Sistemas del cuerpo en funcionamiento."
    }
  },
  "activities": {
    "activity:rtg-2026:m20:aula-01": {
      "step:rtg-2026:m20:aula-01:abertura": {
        "kind": "presentation",
        "title": "Respirar",
        "body": "Hoy aprenderás a describir qué hacen el diafragma y las costillas durante la inspiración y la espiración tranquila.",
        "dialogue": {
          "setting": "Laboratorio de anatomía",
          "lines": [
            {
              "text": "Respiré hondo y sentí subir mis costillas. ¿Qué hace entrar el aire en realidad: los pulmones o el tórax?"
            },
            {
              "text": "Buena pregunta. Los pulmones no tienen músculos propios para eso. Observa qué se mueve a su alrededor."
            },
            {
              "text": "Comparemos el tórax cuando entra aire y cuando sale. Fíjate en qué cambia de un dibujo al otro."
            }
          ]
        }
      },
      "step:rtg-2026:m20:aula-01:conceito": {
        "kind": "presentation",
        "title": "El espacio crece, el aire entra",
        "body": "En la inspiración, el diafragma se contrae y baja, mientras los músculos entre las costillas las elevan hacia arriba y afuera. El tórax se expande, los pulmones lo siguen y su presión interna cae debajo de la exterior, así que entra aire. En la espiración tranquila, esos músculos se relajan, los pulmones vuelven a su tamaño inicial y el aire sale. Compara ambos dibujos: la línea ámbar del diafragma está más baja y plana al inspirar.",
        "keyPoints": [
          "Inspiración: el diafragma desciende y las costillas se elevan.",
          "Espiración tranquila: los músculos se relajan y el aire sale."
        ]
      },
      "interaction:rtg-2026:m20:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la ruta sobre organización del cuerpo viste qué hace cada sistema. ¿Cuál lleva oxígeno a la sangre y retira de ella el dióxido de carbono?",
        "help": "Piensa en el sistema que recibe el aire que inhalas.",
        "feedback": {
          "correct": "Sí: en los pulmones, el oxígeno pasa a la sangre y el dióxido de carbono sale.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la ruta sobre organización del cuerpo viste qué hace cada sistema. ¿Cuál lleva oxígeno a la sangre y retira de ella el dióxido de carbono?",
        "options": {
          "option:rtg-2026:m20:aula-01:i1:a": {
            "label": "El sistema respiratorio",
            "explanation": "Sí: en los pulmones, el oxígeno pasa a la sangre y el dióxido de carbono sale."
          },
          "option:rtg-2026:m20:aula-01:i1:b": {
            "label": "El sistema digestivo",
            "explanation": "El sistema digestivo procesa los alimentos; el intercambio de gases no es su función."
          },
          "option:rtg-2026:m20:aula-01:i1:c": {
            "label": "El sistema urinario",
            "explanation": "El sistema urinario elimina desechos de la sangre en la orina, no a través del aire."
          },
          "option:rtg-2026:m20:aula-01:i1:d": {
            "label": "El sistema esquelético",
            "explanation": "El sistema esquelético sostiene el cuerpo y no realiza intercambio de gases."
          }
        }
      },
      "interaction:rtg-2026:m20:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los pasos de la inspiración según lo enseñado en esta lección.",
        "help": "Empieza por la causa: ¿qué debe actuar antes de que cambie el tamaño del tórax?",
        "feedback": {
          "correct": "Sí: los músculos se contraen, el tórax se expande, baja la presión y recién entonces entra el aire.",
          "incorrect": "Relee el concepto: el aire entra al final, como consecuencia de la caída de presión."
        },
        "prompt": "Ordena los pasos de la inspiración según lo enseñado en esta lección.",
        "items": {
          "item:rtg-2026:m20:aula-01:i2:2": "El diafragma desciende y las costillas se elevan hacia afuera",
          "item:rtg-2026:m20:aula-01:i2:5": "El aire entra en los pulmones",
          "item:rtg-2026:m20:aula-01:i2:4": "La presión dentro de los pulmones baja respecto al aire exterior",
          "item:rtg-2026:m20:aula-01:i2:3": "El tórax se expande y los pulmones lo acompañan",
          "item:rtg-2026:m20:aula-01:i2:1": "Los músculos de la respiración se contraen"
        }
      },
      "interaction:rtg-2026:m20:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre los movimientos de la respiración.",
        "help": "Recuerda qué hace cada músculo al inspirar y si la espiración tranquila exige esfuerzo.",
        "feedback": {
          "correct": "Separaste lo que se contrae en la inspiración de lo que simplemente se relaja en la espiración tranquila.",
          "incorrect": "Relee el concepto: la inspiración resulta de la contracción muscular, mientras que la espiración tranquila proviene de la relajación."
        },
        "prompt": "Evalúa cada afirmación sobre los movimientos de la respiración.",
        "statements": {
          "statement:rtg-2026:m20:aula-01:i3:1": {
            "text": "Durante la inspiración, el diafragma se contrae y desciende.",
            "explanation": "Verdadero: al descender, el diafragma aumenta el espacio dentro del tórax."
          },
          "statement:rtg-2026:m20:aula-01:i3:2": {
            "text": "Durante la inspiración, el tórax se expande y los pulmones lo siguen.",
            "explanation": "Verdadero: los pulmones se expanden junto con el tórax y entra aire."
          },
          "statement:rtg-2026:m20:aula-01:i3:3": {
            "text": "En la inspiración, los músculos elevan las costillas hacia arriba y afuera.",
            "explanation": "Verdadero: ese movimiento de elevación ensancha la caja torácica."
          },
          "statement:rtg-2026:m20:aula-01:i3:4": {
            "text": "En la espiración tranquila, el diafragma se contrae con fuerza para sacar aire.",
            "explanation": "Falso: en la espiración tranquila los músculos se relajan y el aire sale sin esfuerzo."
          }
        }
      },
      "interaction:rtg-2026:m20:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: Compara ambos dibujos y toca una estructura movida por acción muscular para expandir el tórax.",
        "help": "Recuerda lo que dijo Caio sobre los pulmones y busca qué se mueve a su alrededor.",
        "feedback": {
          "correct": "Sí: el diafragma desciende y las costillas se elevan por acción muscular, expandiendo el tórax.",
          "incorrect": "Esa estructura no se mueve por músculo propio: los pulmones solo acompañan al tórax."
        },
        "prompt": "Compara ambos dibujos y toca una estructura movida por acción muscular para expandir el tórax.",
        "regions": {
          "region:rtg-2026:m20:aula-01:i4:1": "Diafragma",
          "region:rtg-2026:m20:aula-01:i4:2": "Pulmón derecho del paciente",
          "region:rtg-2026:m20:aula-01:i4:3": "Pulmón izquierdo del paciente",
          "region:rtg-2026:m20:aula-01:i4:4": "Costillas derechas del paciente"
        }
      },
      "interaction:rtg-2026:m20:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: La Sra. Marta, paciente simulada, pregunta por qué el aire sale solo cuando se relaja después de inspirar. ¿Qué le explicas?",
        "help": "Piensa en qué ocurre con los músculos cuando termina la contracción.",
        "feedback": {
          "correct": "Sí: la espiración tranquila no exige esfuerzo, solo relajación muscular y retorno pulmonar.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "La Sra. Marta, paciente simulada, pregunta por qué el aire sale solo cuando se relaja después de inspirar. ¿Qué le explicas?",
        "options": {
          "option:rtg-2026:m20:aula-01:i5:a": {
            "label": "El diafragma sube con fuerza y exprime los pulmones para sacar el aire.",
            "explanation": "En la espiración tranquila, el diafragma se relaja; no exprime con fuerza."
          },
          "option:rtg-2026:m20:aula-01:i5:b": {
            "label": "Las costillas suben y empujan el aire de vuelta hacia afuera del tórax.",
            "explanation": "Las costillas suben en la inspiración; en la espiración tranquila vuelven al reposo."
          },
          "option:rtg-2026:m20:aula-01:i5:c": {
            "label": "La presión pulmonar baja y jala el aire hacia afuera desde el pecho.",
            "explanation": "Es al revés: la presión pulmonar supera a la presión exterior y el aire sale."
          },
          "option:rtg-2026:m20:aula-01:i5:d": {
            "label": "Los músculos se relajan y los pulmones vuelven a su tamaño de reposo.",
            "explanation": "Sí: la espiración tranquila no exige esfuerzo, solo relajación muscular y retorno pulmonar."
          }
        }
      },
      "step:rtg-2026:m20:aula-01:fecho": {
        "kind": "presentation",
        "title": "Explicas la respiración",
        "body": "Ahora puedes describir qué hacen el diafragma y las costillas durante la inspiración, por qué entra el aire y cómo sale en la espiración tranquila.",
        "dialogue": {
          "lines": [
            {
              "text": "Cuando un paciente pregunte cómo funciona la respiración, ya tienes la explicación en orden claro."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m20:aula-02": {
      "step:rtg-2026:m20:aula-02:abertura": {
        "kind": "presentation",
        "title": "Corazón y circulación",
        "body": "Hoy aprenderás a seguir el recorrido de la sangre por ambos circuitos de la circulación y las cavidades del corazón.",
        "dialogue": {
          "setting": "Aula con un diagrama del corazón",
          "lines": [
            {
              "text": "¿El corazón es una bomba o dos? Este diagrama muestra dos circuitos."
            },
            {
              "text": "Son dos circuitos, y el corazón tiene un lado para cada uno. Sigue los colores paso a paso."
            },
            {
              "text": "¿Qué lado envía sangre a los pulmones y cuál la envía al cuerpo? Vamos a trazarlo."
            }
          ]
        }
      },
      "step:rtg-2026:m20:aula-02:conceito": {
        "kind": "presentation",
        "title": "Dos circuitos, un corazón",
        "body": "El corazón tiene cuatro cavidades: las aurículas reciben sangre y los ventrículos la bombean. El lado derecho envía sangre pobre en oxígeno a los pulmones por la arteria pulmonar: la circulación pulmonar, más corta. La sangre rica en oxígeno vuelve al lado izquierdo, que la envía al cuerpo por la aorta: la circulación sistémica, más extensa. Desde el cuerpo, regresa a la aurícula derecha. En el diagrama, azul es sangre pobre en oxígeno y amarillo, rica.",
        "keyPoints": [
          "Lado derecho: pulmones. Lado izquierdo: cuerpo.",
          "En el diagrama, azul es pobre y amarillo es rica en oxígeno."
        ]
      },
      "interaction:rtg-2026:m20:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior, el aire llegó a los pulmones. ¿Qué toma la sangre del aire en los pulmones?",
        "help": "Piensa en el gas que el cuerpo necesita incorporar del aire.",
        "feedback": {
          "correct": "Sí: en los pulmones, el oxígeno pasa del aire a la sangre.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior, el aire llegó a los pulmones. ¿Qué toma la sangre del aire en los pulmones?",
        "options": {
          "option:rtg-2026:m20:aula-02:i1:a": {
            "label": "Dióxido de carbono",
            "explanation": "El dióxido de carbono va en sentido contrario: pasa de la sangre hacia el aire."
          },
          "option:rtg-2026:m20:aula-02:i1:b": {
            "label": "Nutrientes",
            "explanation": "Los nutrientes pasan a la sangre desde el sistema digestivo."
          },
          "option:rtg-2026:m20:aula-02:i1:c": {
            "label": "Oxígeno",
            "explanation": "Sí: en los pulmones, el oxígeno pasa del aire a la sangre."
          },
          "option:rtg-2026:m20:aula-02:i1:d": {
            "label": "Bilis",
            "explanation": "La bilis se produce en el hígado y no proviene del aire."
          }
        }
      },
      "interaction:rtg-2026:m20:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Sigue el recorrido de la sangre en el orden enseñado en esta lección, empezando en el ventrículo derecho.",
        "help": "Después de los pulmones, la sangre vuelve al lado opuesto del corazón.",
        "feedback": {
          "correct": "Sí: ventrículo derecho, pulmones, aurícula izquierda, ventrículo izquierdo y cuerpo.",
          "incorrect": "Relee el concepto: la sangre pasa por los pulmones antes de entrar al lado izquierdo."
        },
        "prompt": "Sigue el recorrido de la sangre en el orden enseñado en esta lección, empezando en el ventrículo derecho.",
        "items": {
          "item:rtg-2026:m20:aula-02:i2:1": "Ventrículo derecho",
          "item:rtg-2026:m20:aula-02:i2:3": "Aurícula izquierda",
          "item:rtg-2026:m20:aula-02:i2:2": "Pulmones",
          "item:rtg-2026:m20:aula-02:i2:4": "Ventrículo izquierdo",
          "item:rtg-2026:m20:aula-02:i2:5": "Cuerpo"
        }
      },
      "interaction:rtg-2026:m20:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la frase usando palabras del banco.",
        "help": "Una lleva la sangre hacia los pulmones y la otra la lleva hacia el cuerpo.",
        "feedback": {
          "correct": "Sí: la arteria pulmonar lleva sangre a los pulmones y la aorta la lleva al cuerpo.",
          "incorrect": "Relee el concepto: el circuito menor va a los pulmones y el mayor va al cuerpo por la aorta."
        },
        "prompt": "Completa la frase usando palabras del banco.",
        "segments": [
          "La arteria ",
          " lleva sangre a los pulmones, y la ",
          " lleva sangre al cuerpo."
        ],
        "tokens": {
          "token:rtg-2026:m20:aula-02:i3:2": "aorta",
          "token:rtg-2026:m20:aula-02:i3:5": "renal",
          "token:rtg-2026:m20:aula-02:i3:1": "pulmonar",
          "token:rtg-2026:m20:aula-02:i3:3": "vena cava",
          "token:rtg-2026:m20:aula-02:i3:4": "femoral"
        }
      },
      "interaction:rtg-2026:m20:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: Toca el órgano que bombea la sangre por ambos circuitos.",
        "help": "Recuerda qué órgano contiene aurículas y ventrículos.",
        "feedback": {
          "correct": "Sí: el corazón bombea la sangre por ambos circuitos, con un lado dedicado a cada uno.",
          "incorrect": "Ese no es el órgano que bombea la sangre: tiene cuatro cavidades y está entre ambos circuitos."
        },
        "prompt": "Toca el órgano que bombea la sangre por ambos circuitos.",
        "regions": {
          "region:rtg-2026:m20:aula-02:i4:1": "Pulmones",
          "region:rtg-2026:m20:aula-02:i4:2": "Corazón",
          "region:rtg-2026:m20:aula-02:i4:3": "Cuerpo"
        }
      },
      "interaction:rtg-2026:m20:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Duda sigue una gota de sangre que vuelve del cuerpo al corazón. ¿Qué tipo de sangre es y a qué cavidad llega?",
        "help": "Recuerda qué aurícula recibe la sangre que regresa del cuerpo.",
        "feedback": {
          "correct": "Sí: la sangre que vuelve del cuerpo es pobre en oxígeno y llega a la aurícula derecha.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Duda sigue una gota de sangre que vuelve del cuerpo al corazón. ¿Qué tipo de sangre es y a qué cavidad llega?",
        "options": {
          "option:rtg-2026:m20:aula-02:i5:a": {
            "label": "Rica en oxígeno, a la aurícula izquierda.",
            "explanation": "La sangre rica en oxígeno en la aurícula izquierda viene de los pulmones, no del cuerpo."
          },
          "option:rtg-2026:m20:aula-02:i5:b": {
            "label": "Pobre en oxígeno, a la aurícula derecha.",
            "explanation": "Sí: la sangre que vuelve del cuerpo es pobre en oxígeno y llega a la aurícula derecha."
          },
          "option:rtg-2026:m20:aula-02:i5:c": {
            "label": "Pobre en oxígeno, al ventrículo izquierdo.",
            "explanation": "El ventrículo izquierdo bombea sangre al cuerpo; no recibe la que vuelve de él."
          },
          "option:rtg-2026:m20:aula-02:i5:d": {
            "label": "Rica en oxígeno, a la aurícula derecha.",
            "explanation": "Tras pasar por el cuerpo, la sangre ya cedió oxígeno, así que ya no es rica en oxígeno."
          }
        }
      },
      "step:rtg-2026:m20:aula-02:fecho": {
        "kind": "presentation",
        "title": "Sigues el recorrido de la sangre",
        "body": "Ahora puedes seguir la sangre por ambos circuitos, indicar qué cavidad envía y recibe cada tramo e interpretar los colores del diagrama.",
        "dialogue": {
          "lines": [
            {
              "text": "En un diagrama, empieza por el color y el lado del corazón. Todo lo demás encaja solo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m20:aula-03": {
      "step:rtg-2026:m20:aula-03:abertura": {
        "kind": "presentation",
        "title": "El camino del alimento",
        "body": "Hoy aprenderás a ordenar los órganos del tubo digestivo e indicar la función de cada uno.",
        "dialogue": {
          "setting": "Aula de anatomía",
          "lines": [
            {
              "text": "¿El alimento pasa por el hígado? Siempre creí que sí porque el hígado es enorme."
            },
            {
              "text": "Es grande, pero cumple otra función. Ayuda mucho separar el tubo mismo de los órganos que lo asisten."
            },
            {
              "text": "¿Armamos el recorrido y relacionamos cada órgano con su tarea?"
            }
          ]
        }
      },
      "step:rtg-2026:m20:aula-03:conceito": {
        "kind": "presentation",
        "title": "Un tubo y sus ayudantes",
        "body": "El alimento recorre un tubo continuo: esófago, estómago, intestino delgado, intestino grueso y ano. Ondas musculares llamadas peristaltismo lo empujan hacia adelante. El estómago almacena y mezcla el alimento. Casi toda la absorción de nutrientes ocurre en el intestino delgado. El intestino grueso absorbe el agua restante y forma las heces. El hígado y el páncreas están fuera del tubo digestivo: el hígado produce bilis, que ayuda a digerir grasas, y el páncreas produce enzimas digestivas. Ambos envían sus secreciones al intestino delgado.",
        "keyPoints": [
          "El alimento recorre el tubo, no pasa por el hígado ni por el páncreas.",
          "La absorción de nutrientes ocurre sobre todo en el intestino delgado."
        ]
      },
      "interaction:rtg-2026:m20:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Tras la digestión, los nutrientes pasan a la sangre. ¿Qué sistema de la lección anterior los lleva a los tejidos del cuerpo?",
        "help": "Piensa en el sistema formado por el corazón y la sangre.",
        "feedback": {
          "correct": "Sí: el corazón y la sangre llevan nutrientes y oxígeno a los tejidos del cuerpo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Tras la digestión, los nutrientes pasan a la sangre. ¿Qué sistema de la lección anterior los lleva a los tejidos del cuerpo?",
        "options": {
          "option:rtg-2026:m20:aula-03:i1:a": {
            "label": "El sistema respiratorio",
            "explanation": "El sistema respiratorio aporta oxígeno a la sangre, no distribuye nutrientes."
          },
          "option:rtg-2026:m20:aula-03:i1:b": {
            "label": "El sistema urinario",
            "explanation": "El sistema urinario elimina desechos de la sangre; no distribuye nutrientes."
          },
          "option:rtg-2026:m20:aula-03:i1:c": {
            "label": "El sistema cardiovascular",
            "explanation": "Sí: el corazón y la sangre llevan nutrientes y oxígeno a los tejidos del cuerpo."
          },
          "option:rtg-2026:m20:aula-03:i1:d": {
            "label": "El sistema nervioso",
            "explanation": "El sistema nervioso conduce señales, no nutrientes."
          }
        }
      },
      "interaction:rtg-2026:m20:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Etiqueta las seis partes del sistema digestivo tocando cada ficha y su punto correspondiente.",
        "help": "Empieza por el tubo estrecho arriba y sigue hacia abajo el camino del alimento.",
        "feedback": {
          "correct": "Sí: etiquetaste tanto el tubo por donde pasa el alimento como los órganos que solo envían secreciones.",
          "incorrect": "Al menos una ficha está mal ubicada: relee el concepto y revisa la posición de cada órgano en el diagrama."
        },
        "prompt": "Etiqueta las seis partes del sistema digestivo tocando cada ficha y su punto correspondiente.",
        "points": {
          "point:rtg-2026:m20:aula-03:i2:1": "tubo estrecho que baja arriba en el centro del tronco",
          "point:rtg-2026:m20:aula-03:i2:2": "masa grande arriba, al lado derecho del paciente",
          "point:rtg-2026:m20:aula-03:i2:3": "bolsa curva arriba, al lado izquierdo del paciente",
          "point:rtg-2026:m20:aula-03:i2:4": "órgano cian ubicado debajo de la bolsa curva",
          "point:rtg-2026:m20:aula-03:i2:5": "asas enrolladas en el centro del abdomen",
          "point:rtg-2026:m20:aula-03:i2:6": "tubo ancho en marco que sube por el lado derecho"
        },
        "labels": {
          "label:rtg-2026:m20:aula-03:i2:6": "Intestino grueso",
          "label:rtg-2026:m20:aula-03:i2:5": "Intestino delgado",
          "label:rtg-2026:m20:aula-03:i2:1": "Esófago",
          "label:rtg-2026:m20:aula-03:i2:4": "Páncreas",
          "label:rtg-2026:m20:aula-03:i2:3": "Estómago",
          "label:rtg-2026:m20:aula-03:i2:7": "Vejiga",
          "label:rtg-2026:m20:aula-03:i2:2": "Hígado"
        }
      },
      "interaction:rtg-2026:m20:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los órganos según lo enseñado en esta lección, siguiendo el camino del alimento.",
        "help": "El alimento entra desde arriba por el tubo más estrecho.",
        "feedback": {
          "correct": "Sí: esófago, estómago, intestino delgado, intestino grueso y ano.",
          "incorrect": "Relee el concepto: el alimento pasa por el tubo estrecho, la bolsa y ambos intestinos, en ese orden."
        },
        "prompt": "Ordena los órganos según lo enseñado en esta lección, siguiendo el camino del alimento.",
        "items": {
          "item:rtg-2026:m20:aula-03:i3:2": "Estómago",
          "item:rtg-2026:m20:aula-03:i3:4": "Intestino grueso",
          "item:rtg-2026:m20:aula-03:i3:1": "Esófago",
          "item:rtg-2026:m20:aula-03:i3:5": "Ano",
          "item:rtg-2026:m20:aula-03:i3:3": "Intestino delgado"
        }
      },
      "interaction:rtg-2026:m20:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada órgano del tubo digestivo con su función.",
        "help": "Piensa en qué ocurre al inicio, en medio y al final del tubo digestivo.",
        "feedback": {
          "correct": "Relacionaste cada órgano del tubo con lo que hace.",
          "incorrect": "Relee el concepto: el esófago transporta, el estómago mezcla, el intestino delgado absorbe nutrientes y el grueso absorbe el agua restante."
        },
        "prompt": "Relaciona cada órgano del tubo digestivo con su función.",
        "pairs": {
          "pair:rtg-2026:m20:aula-03:i4:1": {
            "left": "Esófago",
            "right": "Lleva el alimento al estómago mediante ondas musculares"
          },
          "pair:rtg-2026:m20:aula-03:i4:2": {
            "left": "Estómago",
            "right": "Almacena y mezcla el alimento"
          },
          "pair:rtg-2026:m20:aula-03:i4:3": {
            "left": "Intestino delgado",
            "right": "Absorbe la mayor parte de los nutrientes"
          },
          "pair:rtg-2026:m20:aula-03:i4:4": {
            "left": "Intestino grueso",
            "right": "Absorbe el agua restante y forma las heces"
          }
        }
      },
      "interaction:rtg-2026:m20:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Mirando un diagrama nuevo, Duda pregunta: ¿el alimento pasa por este órgano o solo envía secreciones al tubo? Clasifica cada órgano.",
        "help": "Recuerda qué órganos se sitúan fuera del tubo digestivo continuo.",
        "feedback": {
          "correct": "Separaste el tubo por donde pasa el alimento de los órganos que solo envían secreciones.",
          "incorrect": "En cada órgano, pregúntate: ¿forma parte del tubo que recorre el alimento o se ubica junto a él?"
        },
        "prompt": "Mirando un diagrama nuevo, Duda pregunta: ¿el alimento pasa por este órgano o solo envía secreciones al tubo? Clasifica cada órgano.",
        "categories": {
          "group:rtg-2026:m20:aula-03:i5:a": "El alimento pasa por él",
          "group:rtg-2026:m20:aula-03:i5:b": "Solo envía secreciones"
        },
        "items": {
          "item:rtg-2026:m20:aula-03:i5:2": "Hígado",
          "item:rtg-2026:m20:aula-03:i5:3": "Estómago",
          "item:rtg-2026:m20:aula-03:i5:1": "Esófago",
          "item:rtg-2026:m20:aula-03:i5:5": "Intestino grueso",
          "item:rtg-2026:m20:aula-03:i5:4": "Páncreas"
        }
      },
      "step:rtg-2026:m20:aula-03:fecho": {
        "kind": "presentation",
        "title": "Conoces el camino del alimento",
        "body": "Ahora puedes ordenar los órganos del tubo digestivo, indicar la función de cada uno y separar el tubo de los órganos que solo envían secreciones.",
        "dialogue": {
          "lines": [
            {
              "text": "Saber qué órganos forman el tubo y cuáles lo asisten evita muchas confusiones en imágenes abdominales."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m20:aula-04": {
      "step:rtg-2026:m20:aula-04:abertura": {
        "kind": "presentation",
        "title": "Filtrar y eliminar",
        "body": "Hoy aprenderás a nombrar riñones, uréteres, vejiga y uretra y a seguir el recorrido de la orina.",
        "dialogue": {
          "setting": "Laboratorio de anatomía",
          "lines": [
            {
              "text": "Este diagrama muestra dos tubos azules delgados que salen de los riñones. ¿Adónde van?"
            },
            {
              "text": "Llegan a la siguiente parada, y cada tramo tiene nombre y función. Empieza por lo que filtra."
            },
            {
              "text": "¿Seguimos la orina de principio a fin y nombramos cada tramo?"
            }
          ]
        }
      },
      "step:rtg-2026:m20:aula-04:conceito": {
        "kind": "presentation",
        "title": "Del riñón al exterior",
        "body": "Los riñones filtran la sangre y producen orina. Desde cada riñón, la orina baja por un uréter, un tubo que la impulsa con ondas musculares. La vejiga almacena la orina hasta que sale por la uretra. El recorrido es: riñón, uréter, vejiga y uretra. Parte del medio de contraste inyectado por vía intravenosa sale en la orina: es una función renal normal, y las dudas sobre un paciente específico corresponden al equipo. En la mayoría de las personas, el riñón derecho está algo más bajo que el izquierdo; en este diagrama ambos aparecen casi a la misma altura.",
        "keyPoints": [
          "Riñón, uréter, vejiga, uretra: el recorrido de la orina.",
          "El riñón filtra, el uréter conduce, la vejiga almacena y la uretra elimina."
        ]
      },
      "interaction:rtg-2026:m20:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: La sangre de la circulación sistémica llega a todos los órganos. ¿Qué sistema recibe parte de esa sangre para retirar desechos y equilibrar el agua?",
        "help": "Piensa en el sistema que produce la orina.",
        "feedback": {
          "correct": "Sí: el sistema urinario filtra la sangre y elimina desechos en la orina.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "La sangre de la circulación sistémica llega a todos los órganos. ¿Qué sistema recibe parte de esa sangre para retirar desechos y equilibrar el agua?",
        "options": {
          "option:rtg-2026:m20:aula-04:i1:a": {
            "label": "El sistema digestivo",
            "explanation": "El sistema digestivo procesa alimentos; no filtra la sangre."
          },
          "option:rtg-2026:m20:aula-04:i1:b": {
            "label": "El sistema urinario",
            "explanation": "Sí: el sistema urinario filtra la sangre y elimina desechos en la orina."
          },
          "option:rtg-2026:m20:aula-04:i1:c": {
            "label": "El sistema respiratorio",
            "explanation": "El sistema respiratorio intercambia gases en vez de filtrar desechos del agua corporal."
          },
          "option:rtg-2026:m20:aula-04:i1:d": {
            "label": "El sistema nervioso",
            "explanation": "El sistema nervioso conduce señales; no filtra la sangre."
          }
        }
      },
      "interaction:rtg-2026:m20:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Etiqueta tres partes del sistema urinario tocando cada ficha y su punto correspondiente.",
        "help": "Sigue el tubo azul claro: sale de un órgano ovalado y desemboca en una bolsa.",
        "feedback": {
          "correct": "Sí: etiquetaste lo que filtra, lo que conduce y lo que almacena la orina.",
          "incorrect": "Al menos una ficha está mal ubicada: relee el concepto y sigue el recorrido de la orina en el diagrama."
        },
        "prompt": "Etiqueta tres partes del sistema urinario tocando cada ficha y su punto correspondiente.",
        "points": {
          "point:rtg-2026:m20:aula-04:i2:1": "a la izquierda de quien mira, órgano entero y ovalado",
          "point:rtg-2026:m20:aula-04:i2:2": "tubo azul claro que sale del órgano abierto a la derecha",
          "point:rtg-2026:m20:aula-04:i2:3": "bolsa azul ancha y abierta abajo en el centro pélvico"
        },
        "labels": {
          "label:rtg-2026:m20:aula-04:i2:2": "Uréter izquierdo del paciente",
          "label:rtg-2026:m20:aula-04:i2:3": "Vejiga",
          "label:rtg-2026:m20:aula-04:i2:1": "Riñón derecho del paciente"
        }
      },
      "interaction:rtg-2026:m20:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada estructura con lo que hace.",
        "help": "Cuatro funciones distintas: filtrar, conducir, almacenar y eliminar.",
        "feedback": {
          "correct": "Relacionaste cada estructura con su función en el recorrido urinario.",
          "incorrect": "Relee el concepto: el riñón filtra, el uréter conduce a la vejiga, la vejiga almacena y la uretra elimina."
        },
        "prompt": "Relaciona cada estructura con lo que hace.",
        "pairs": {
          "pair:rtg-2026:m20:aula-04:i3:1": {
            "left": "Riñón",
            "right": "Filtra la sangre y produce la orina"
          },
          "pair:rtg-2026:m20:aula-04:i3:2": {
            "left": "Uréter",
            "right": "Conduce la orina del riñón a la vejiga"
          },
          "pair:rtg-2026:m20:aula-04:i3:3": {
            "left": "Vejiga",
            "right": "Almacena la orina hasta su salida"
          },
          "pair:rtg-2026:m20:aula-04:i3:4": {
            "left": "Uretra",
            "right": "Conduce la orina hacia fuera del cuerpo"
          }
        }
      },
      "interaction:rtg-2026:m20:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena el recorrido de la orina según lo enseñado en esta lección.",
        "help": "Empieza donde se filtra la sangre y termina fuera del cuerpo.",
        "feedback": {
          "correct": "Sí: riñón, uréter, vejiga, uretra y finalmente exterior del cuerpo.",
          "incorrect": "Relee el concepto: la orina entra en la uretra solo después de almacenarse en la vejiga."
        },
        "prompt": "Ordena el recorrido de la orina según lo enseñado en esta lección.",
        "items": {
          "item:rtg-2026:m20:aula-04:i4:4": "Uretra",
          "item:rtg-2026:m20:aula-04:i4:2": "Uréter",
          "item:rtg-2026:m20:aula-04:i4:1": "Riñón",
          "item:rtg-2026:m20:aula-04:i4:5": "Exterior del cuerpo",
          "item:rtg-2026:m20:aula-04:i4:3": "Vejiga"
        }
      },
      "interaction:rtg-2026:m20:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Duda explica el sistema urinario a un paciente simulado. Evalúa cada afirmación que hace.",
        "help": "Distingue lo que filtra la sangre de lo que únicamente transporta orina.",
        "feedback": {
          "correct": "Separaste lo que filtra la sangre de lo que conduce la orina y reconociste el papel renal con el contraste.",
          "incorrect": "Relee el concepto: el riñón filtra la sangre y los uréteres conducen la orina hacia la vejiga."
        },
        "prompt": "Duda explica el sistema urinario a un paciente simulado. Evalúa cada afirmación que hace.",
        "statements": {
          "statement:rtg-2026:m20:aula-04:i5:1": {
            "text": "Los riñones filtran la sangre y parte del contraste inyectado sale en orina.",
            "explanation": "Verdadero: filtrar la sangre y eliminar sustancias en la orina son funciones renales normales."
          },
          "statement:rtg-2026:m20:aula-04:i5:2": {
            "text": "La orina va directo del riñón a la uretra, saltándose la vejiga.",
            "explanation": "Falso: la orina baja por el uréter y se almacena en la vejiga antes de pasar a la uretra."
          },
          "statement:rtg-2026:m20:aula-04:i5:3": {
            "text": "Dos uréteres llevan la orina, uno desde cada riñón, hacia la vejiga.",
            "explanation": "Verdadero: cada riñón tiene su propio uréter y ambos llegan a la vejiga."
          },
          "statement:rtg-2026:m20:aula-04:i5:4": {
            "text": "Los uréteres filtran la sangre y producen la orina.",
            "explanation": "Falso: el riñón filtra la sangre y produce la orina; el uréter solo la conduce."
          }
        }
      },
      "step:rtg-2026:m20:aula-04:fecho": {
        "kind": "presentation",
        "title": "Sigues el recorrido de la orina",
        "body": "Ahora puedes nombrar riñones, uréteres, vejiga y uretra, indicar qué hace cada uno y explicar como función normal por qué parte del contraste IV sale en la orina.",
        "dialogue": {
          "lines": [
            {
              "text": "Explica el recorrido con calma; cualquier duda sobre el caso particular de un paciente corresponde al equipo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m20:aula-05": {
      "step:rtg-2026:m20:aula-05:abertura": {
        "kind": "presentation",
        "title": "Control y regulación",
        "body": "Hoy aprenderás a separar el sistema nervioso central del periférico y a distinguir señales nerviosas de hormonas.",
        "dialogue": {
          "setting": "Aula con un diagrama del cuerpo",
          "lines": [
            {
              "text": "Si el encéfalo controla todo, ¿cómo llega la orden a mi brazo? ¿Y una hormona es lo mismo?"
            },
            {
              "text": "Son dos formas de enviar un mensaje: una rápida y otra más lenta. Veamos qué hace cada una."
            },
            {
              "text": "Separemos primero lo central de lo periférico, y luego comparemos ambos tipos de mensajes."
            }
          ]
        }
      },
      "step:rtg-2026:m20:aula-05:conceito": {
        "kind": "presentation",
        "title": "Central, periférico y mensajeros",
        "body": "El sistema nervioso central incluye el encéfalo y la médula espinal. El sistema nervioso periférico son los nervios que conectan el sistema central con el resto del cuerpo. Los nervios sensitivos llevan información hacia adentro; los nervios motores llevan la respuesta, como la contracción muscular. En una respuesta, la piel capta un estímulo, un nervio sensitivo lo lleva al sistema central para procesarlo y un nervio motor envía la orden al músculo. Las señales nerviosas actúan en milisegundos y cesan rápido. Las hormonas son mensajeros químicos de glándulas que viajan por la sangre y tardan segundos u horas en actuar.",
        "keyPoints": [
          "Central: encéfalo y médula espinal. Periférico: nervios.",
          "Las señales nerviosas son rápidas; las hormonas viajan por la sangre."
        ]
      },
      "interaction:rtg-2026:m20:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En esta lección, un mensajero viaja por la sangre. Según la lección del corazón, ¿qué lado envía sangre a todo el cuerpo y por qué vaso?",
        "help": "Recuerda qué circuito lleva la sangre desde los pulmones hacia todo el cuerpo.",
        "feedback": {
          "correct": "Sí: el lado izquierdo envía sangre al cuerpo por la aorta, transportando también hormonas.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En esta lección, un mensajero viaja por la sangre. Según la lección del corazón, ¿qué lado envía sangre a todo el cuerpo y por qué vaso?",
        "options": {
          "option:rtg-2026:m20:aula-05:i1:a": {
            "label": "El lado izquierdo, por la aorta",
            "explanation": "Sí: el lado izquierdo envía sangre al cuerpo por la aorta, transportando también hormonas."
          },
          "option:rtg-2026:m20:aula-05:i1:b": {
            "label": "El lado derecho, por la arteria pulmonar",
            "explanation": "El lado derecho envía sangre a los pulmones, no a todo el cuerpo."
          },
          "option:rtg-2026:m20:aula-05:i1:c": {
            "label": "El lado derecho, por la aorta",
            "explanation": "La aorta sale del lado izquierdo; el lado derecho envía sangre a los pulmones."
          },
          "option:rtg-2026:m20:aula-05:i1:d": {
            "label": "El lado izquierdo, por la arteria pulmonar",
            "explanation": "La arteria pulmonar sale del lado derecho y va hacia los pulmones."
          }
        }
      },
      "interaction:rtg-2026:m20:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: Toca una estructura que pertenezca al sistema nervioso central.",
        "help": "Piensa en qué está en el eje central del cuerpo y qué se ramifica hacia los miembros.",
        "feedback": {
          "correct": "Sí: el encéfalo y la médula espinal forman el sistema nervioso central.",
          "incorrect": "Los nervios que van al brazo y la pierna pertenecen al sistema periférico: busca el encéfalo."
        },
        "prompt": "Toca una estructura que pertenezca al sistema nervioso central.",
        "regions": {
          "region:rtg-2026:m20:aula-05:i2:1": "Encéfalo",
          "region:rtg-2026:m20:aula-05:i2:2": "Nervios del brazo derecho",
          "region:rtg-2026:m20:aula-05:i2:3": "Nervios de la pierna derecha"
        }
      },
      "interaction:rtg-2026:m20:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada rasgo: ¿describe un mensaje nervioso o un mensaje hormonal?",
        "help": "Piensa en qué transporta el mensaje y cuánto tarda en actuar.",
        "feedback": {
          "correct": "Separaste el mensaje rápido que usa nervios del mensaje químico transportado por la sangre.",
          "incorrect": "En cada rasgo, pregúntate: ¿habla de nervios y rapidez, o de sangre y glándulas?"
        },
        "prompt": "Clasifica cada rasgo: ¿describe un mensaje nervioso o un mensaje hormonal?",
        "categories": {
          "group:rtg-2026:m20:aula-05:i3:a": "Mensaje nervioso",
          "group:rtg-2026:m20:aula-05:i3:b": "Mensaje hormonal"
        },
        "items": {
          "item:rtg-2026:m20:aula-05:i3:2": "Viaja por la sangre hasta las células diana",
          "item:rtg-2026:m20:aula-05:i3:4": "Proviene de glándulas",
          "item:rtg-2026:m20:aula-05:i3:1": "Llega en milisegundos",
          "item:rtg-2026:m20:aula-05:i3:3": "Cesa en cuanto termina la señal",
          "item:rtg-2026:m20:aula-05:i3:6": "Puede tardar horas en hacer efecto",
          "item:rtg-2026:m20:aula-05:i3:5": "Usa nervios para llegar a su destino"
        }
      },
      "interaction:rtg-2026:m20:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ronda rápida: Responde verdadero o falso a cada afirmación sobre el sistema nervioso y las hormonas.",
        "help": "Lee cada afirmación con atención antes de elegir.",
        "feedback": {
          "correct": "Sí: separaste lo central de lo periférico y las señales nerviosas de las hormonas.",
          "incorrect": "Revisa las afirmaciones: cada una muestra su propia explicación."
        },
        "prompt": "Responde verdadero o falso a cada afirmación sobre el sistema nervioso y las hormonas.",
        "statements": {
          "statement:rtg-2026:m20:aula-05:i4:1": {
            "text": "El encéfalo y la médula espinal forman el sistema nervioso central.",
            "explanation": "El sistema nervioso central está formado por el encéfalo y la médula espinal."
          },
          "statement:rtg-2026:m20:aula-05:i4:2": {
            "text": "Los nervios del brazo pertenecen al sistema nervioso central.",
            "explanation": "Los nervios pertenecen al sistema periférico, que conecta el sistema central con el cuerpo."
          },
          "statement:rtg-2026:m20:aula-05:i4:3": {
            "text": "Los nervios motores llevan la orden para que un músculo se contraiga.",
            "explanation": "Los nervios motores llevan la respuesta, como la contracción de un músculo."
          },
          "statement:rtg-2026:m20:aula-05:i4:4": {
            "text": "Los nervios sensitivos llevan información captada al sistema central.",
            "explanation": "Los nervios sensitivos conducen la información entrante hacia el sistema central."
          },
          "statement:rtg-2026:m20:aula-05:i4:5": {
            "text": "Las hormonas viajan por los nervios hasta sus células diana.",
            "explanation": "Las hormonas viajan por la sangre, no a lo largo de los nervios."
          },
          "statement:rtg-2026:m20:aula-05:i4:6": {
            "text": "Una señal nerviosa suele tardar horas en producir un efecto.",
            "explanation": "Las señales nerviosas actúan en milisegundos; tardar horas es propio de las hormonas."
          },
          "statement:rtg-2026:m20:aula-05:i4:7": {
            "text": "Las hormonas son mensajeros químicos transportados por la sangre.",
            "explanation": "Las hormonas son mensajeros químicos que la sangre lleva por todo el cuerpo."
          }
        }
      },
      "interaction:rtg-2026:m20:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: El Sr. Jorge, paciente simulado, siente fría la mesa de examen bajo su mano y la retira. Ordena el recorrido de la señal según lo enseñado.",
        "help": "Primero llega la información al sistema central; solo después sale la respuesta.",
        "feedback": {
          "correct": "Sí: la información sube por un nervio sensitivo, el sistema central la procesa y un nervio motor lleva la respuesta.",
          "incorrect": "Relee el concepto: los nervios sensitivos llevan información al sistema central y los motores llevan la respuesta al músculo."
        },
        "prompt": "El Sr. Jorge, paciente simulado, siente fría la mesa de examen bajo su mano y la retira. Ordena el recorrido de la señal según lo enseñado.",
        "items": {
          "item:rtg-2026:m20:aula-05:i5:1": "La piel capta el estímulo",
          "item:rtg-2026:m20:aula-05:i5:3": "El sistema central procesa la información",
          "item:rtg-2026:m20:aula-05:i5:4": "Un nervio motor lleva la respuesta al músculo",
          "item:rtg-2026:m20:aula-05:i5:2": "Un nervio sensitivo lleva la información al sistema central",
          "item:rtg-2026:m20:aula-05:i5:5": "El músculo se contrae"
        }
      },
      "step:rtg-2026:m20:aula-05:fecho": {
        "kind": "presentation",
        "title": "Separas los mensajeros del cuerpo",
        "body": "Ahora puedes separar el sistema nervioso central del periférico, explicar qué hacen los nervios sensitivos y motores y distinguir las señales nerviosas de las hormonas.",
        "dialogue": {
          "lines": [
            {
              "text": "En un diagrama, ubica primero el sistema central. Todo lo que se ramifica desde él es periférico."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m20:aula-06": {
      "step:rtg-2026:m20:aula-06:abertura": {
        "kind": "presentation",
        "title": "Los sistemas juntos en el examen",
        "body": "Hoy aprenderás a relacionar respiración, movimiento digestivo y preparación con lo que cambia en la adquisición, sin decidir conductas clínicas.",
        "dialogue": {
          "setting": "Servicio docente, antes de la simulación",
          "lines": [
            {
              "text": "El paciente se queda completamente quieto y, aun así, ¿una imagen de abdomen puede salir borrosa?"
            },
            {
              "text": "Quieto por fuera, en movimiento por dentro. El cuerpo nunca se detiene: respira y el tubo digestivo sigue trabajando."
            },
            {
              "text": "Juntemos las lecciones y veamos qué explicas tú frente a lo que define el servicio."
            }
          ]
        }
      },
      "step:rtg-2026:m20:aula-06:conceito": {
        "kind": "presentation",
        "title": "El cuerpo no se detiene al adquirir",
        "body": "Incluso acostado y quieto, el paciente respira: el diafragma sube y baja, moviendo los órganos debajo de él. El tubo digestivo también se mueve por ondas en su pared. Por eso el servicio define las instrucciones de respiración: tú orientas al paciente y observas cómo responde. La preparación del examen, como el ayuno, también la define el servicio: tú verificas la historia clínica. Si algo no coincide, describe lo observado y pide apoyo.",
        "keyPoints": [
          "La respiración y las ondas digestivas mueven órganos abdominales.",
          "Instrucciones de respiración y ayuno: los define el servicio."
        ]
      },
      "interaction:rtg-2026:m20:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la primera lección viste que el aire entra cuando el tórax se expande. ¿Qué movimiento del diafragma expande el tórax?",
        "help": "Recuerda qué hace el diafragma durante la inspiración.",
        "feedback": {
          "correct": "Sí: al contraerse y bajar, el diafragma amplía el espacio dentro del tórax.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la primera lección viste que el aire entra cuando el tórax se expande. ¿Qué movimiento del diafragma expande el tórax?",
        "options": {
          "option:rtg-2026:m20:aula-06:i1:a": {
            "label": "Se relaja y sube.",
            "explanation": "Relajarse y subir ocurre durante la espiración tranquila."
          },
          "option:rtg-2026:m20:aula-06:i1:b": {
            "label": "Se contrae y baja.",
            "explanation": "Sí: al contraerse y bajar, el diafragma amplía el espacio dentro del tórax."
          },
          "option:rtg-2026:m20:aula-06:i1:c": {
            "label": "Queda quieto mientras bajan las costillas.",
            "explanation": "Si las costillas bajaran, el tórax se reduciría."
          },
          "option:rtg-2026:m20:aula-06:i1:d": {
            "label": "Se contrae y sube.",
            "explanation": "Cuando el diafragma se contrae, desciende en lugar de subir."
          }
        }
      },
      "interaction:rtg-2026:m20:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: Toca el órgano que está fuera del tubo digestivo y se mueve sobre todo con la respiración, sin ondas propias en su pared.",
        "help": "Recuerda la lección del camino del alimento: ¿qué órganos forman el tubo y cuáles están junto a él?",
        "feedback": {
          "correct": "Sí: el hígado está fuera del tubo, no tiene ondas musculares propias y se mueve sobre todo con la respiración.",
          "incorrect": "Ese órgano forma parte del tubo y tiene ondas musculares en su pared: busca el que está fuera del tubo."
        },
        "prompt": "Toca el órgano que está fuera del tubo digestivo y se mueve sobre todo con la respiración, sin ondas propias en su pared.",
        "regions": {
          "region:rtg-2026:m20:aula-06:i2:1": "Estómago",
          "region:rtg-2026:m20:aula-06:i2:2": "Hígado",
          "region:rtg-2026:m20:aula-06:i2:3": "Intestino delgado"
        }
      },
      "interaction:rtg-2026:m20:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: La Sra. Marta es paciente simulada y se prepara para una adquisición de abdomen. Conversa con ella.",
        "help": "Piensa en qué explicas tú y qué hace el cuerpo incluso cuando la persona está quieta.",
        "feedback": {
          "correct": "Sí: explicaste las instrucciones de respiración del servicio y por qué el abdomen se mueve por dentro.",
          "incorrect": "Revisa la conversación: el servicio define las instrucciones de respiración, tú explicas y observas, y el movimiento interno continúa."
        },
        "prompt": "La Sra. Marta es paciente simulada y se prepara para una adquisición de abdomen. Conversa con ella.",
        "name": "Sra. Marta",
        "turns": {
          "turn:rtg-2026:m20:aula-06:i3:1": {
            "line": "Me dijeron que tendré que contener la respiración. Me confundo. ¿Qué debo hacer?",
            "options": {
              "option:rtg-2026:m20:aula-06:i3:1a": {
                "label": "Respire como le resulte cómodo, la imagen sale igual de todos modos, no se preocupe.",
                "reply": "¿Entonces puedo respirar como yo quiera?"
              },
              "option:rtg-2026:m20:aula-06:i3:1b": {
                "label": "Le avisaré cuándo empezar y parar según el protocolo, y observaré de cerca.",
                "reply": "De acuerdo, entonces esperaré su aviso."
              },
              "option:rtg-2026:m20:aula-06:i3:1c": {
                "label": "Aguante el aire todo el tiempo que pueda, porque cuanto más aguante, mejor saldrá.",
                "reply": "Mmm, intentaré aguantar bastante tiempo entonces."
              }
            }
          },
          "turn:rtg-2026:m20:aula-06:i3:2": {
            "line": "La última vez me quedé muy quieta y aun así dijeron que salió movida. ¿Cómo es posible?",
            "options": {
              "option:rtg-2026:m20:aula-06:i3:2a": {
                "label": "Por dentro el cuerpo sigue moviéndose: la respiración y el intestino mueven órganos.",
                "reply": "Ah, así que igual se mueven cosas aunque me quede quieta. No lo sabía."
              },
              "option:rtg-2026:m20:aula-06:i3:2b": {
                "label": "Seguro fue un fallo del equipo, porque nada se mueve por dentro si alguien está quieto.",
                "reply": "¿Entonces el problema era el equipo y no yo?"
              },
              "option:rtg-2026:m20:aula-06:i3:2c": {
                "label": "Debe haberse movido sin notarlo; esta vez quédese rígida y no respire nada al adquirir.",
                "reply": "¿No respirar nada? No creo que pueda hacer eso."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m20:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre respiración, movimiento y preparación durante una adquisición de abdomen.",
        "help": "Distingue lo que el estudiante explica y observa de lo que establece el servicio.",
        "feedback": {
          "correct": "Separaste lo que explica el estudiante de lo que define el servicio.",
          "incorrect": "Relee el concepto: las instrucciones de respiración y la preparación las define el servicio, y tú explicas y observas."
        },
        "prompt": "Evalúa cada afirmación sobre respiración, movimiento y preparación durante una adquisición de abdomen.",
        "statements": {
          "statement:rtg-2026:m20:aula-06:i4:1": {
            "text": "El servicio define las instrucciones de respiración; el estudiante explica y observa.",
            "explanation": "Verdadero: el estudiante indica al paciente qué hacer y observa cómo responde."
          },
          "statement:rtg-2026:m20:aula-06:i4:2": {
            "text": "Si un paciente comió antes del examen, el estudiante decide si continuar.",
            "explanation": "Falso: el estudiante informa lo que escuchó y el equipo decide cómo proceder."
          },
          "statement:rtg-2026:m20:aula-06:i4:3": {
            "text": "La respiración y las ondas del tubo digestivo mueven órganos abdominales.",
            "explanation": "Verdadero: ambos movimientos desplazan órganos incluso con el paciente acostado."
          },
          "statement:rtg-2026:m20:aula-06:i4:4": {
            "text": "Cuando el paciente permanece quieto, ningún órgano del abdomen se mueve.",
            "explanation": "Falso: la respiración y las ondas del tubo digestivo continúan durante la adquisición."
          }
        }
      },
      "interaction:rtg-2026:m20:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué debes hacer ahora?",
        "help": "Cuando algo no sale según lo definido por el servicio, ¿cuál es el primer paso?",
        "feedback": {
          "correct": "Sí: ante un imprevisto, te detienes, describes lo ocurrido y pides orientación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué debes hacer ahora?",
        "context": "En la simulación, el Sr. Jorge se confunde con las instrucciones de respiración y suelta el aire antes de tiempo. La imagen saldría borrosa.",
        "options": {
          "option:rtg-2026:m20:aula-06:i5:a": {
            "label": "Pedirle que contenga el aire mucho más tiempo al reintentar hasta terminar.",
            "explanation": "Cambiar la duración de la apnea es decisión del servicio, no del estudiante."
          },
          "option:rtg-2026:m20:aula-06:i5:b": {
            "label": "Cambiar el método respiratorio del protocolo por uno más sencillo para él.",
            "explanation": "El método de respiración viene del protocolo; cambiarlo está fuera del rol de estudiante."
          },
          "option:rtg-2026:m20:aula-06:i5:c": {
            "label": "Detenerte, describir lo ocurrido a tu supervisión y pedir orientación.",
            "explanation": "Sí: ante un imprevisto, te detienes, describes lo ocurrido y pides orientación."
          },
          "option:rtg-2026:m20:aula-06:i5:d": {
            "label": "Seguir con el examen y avisar al equipo recién al terminar el turno.",
            "explanation": "Esperar hasta el final deja el problema sin resolver cuando importa."
          }
        }
      },
      "step:rtg-2026:m20:aula-06:fecho": {
        "kind": "presentation",
        "title": "Conectas los sistemas del cuerpo",
        "body": "Ahora puedes explicar por qué el abdomen se mueve durante la adquisición, transmitir las instrucciones de respiración y dejar la preparación y las decisiones clínicas al servicio.",
        "dialogue": {
          "lines": [
            {
              "text": "Explicar y observar es tu papel. Definir la preparación y la conducta clínica corresponde al equipo."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m20:aula-01:c1": {
      "prompt": "Cuando se contraen los músculos entre las costillas durante la inspiración, ¿qué sucede con ellas?",
      "options": {
        "option:rtg-2026:m20:aula-01:c1:a": "Se elevan hacia arriba y afuera, ensanchando el tórax.",
        "option:rtg-2026:m20:aula-01:c1:b": "Bajan hacia adentro, estrechando la caja torácica.",
        "option:rtg-2026:m20:aula-01:c1:c": "Quedan quietas mientras solo el diafragma expande el tórax.",
        "option:rtg-2026:m20:aula-01:c1:d": "Giran hacia atrás sin cambiar el tamaño del tórax."
      },
      "feedback": {
        "correct": "Sí: elevar las costillas aumenta el espacio dentro del tórax.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m20:aula-01:c2": {
      "prompt": "¿Por qué entra aire en los pulmones durante la inspiración?",
      "options": {
        "option:rtg-2026:m20:aula-01:c2:a": "Los pulmones se contraen y succionan aire por la tráquea.",
        "option:rtg-2026:m20:aula-01:c2:b": "El diafragma sube y empuja el aire dentro de los pulmones.",
        "option:rtg-2026:m20:aula-01:c2:c": "El tórax se expande y baja la presión en los pulmones.",
        "option:rtg-2026:m20:aula-01:c2:d": "Las costillas bajan y fuerzan el aire dentro del tórax."
      },
      "feedback": {
        "correct": "Sí: el aire pasa de mayor presión afuera a menor presión dentro de los pulmones.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m20:aula-02:c1": {
      "prompt": "¿Qué tipo de sangre lleva la arteria pulmonar y hacia dónde va?",
      "options": {
        "option:rtg-2026:m20:aula-02:c1:a": "Sangre rica en oxígeno, hacia el cuerpo.",
        "option:rtg-2026:m20:aula-02:c1:b": "Sangre pobre en oxígeno, hacia los pulmones.",
        "option:rtg-2026:m20:aula-02:c1:c": "Sangre rica en oxígeno, hacia los pulmones.",
        "option:rtg-2026:m20:aula-02:c1:d": "Sangre pobre en oxígeno, hacia el cuerpo."
      },
      "feedback": {
        "correct": "Sí: la arteria pulmonar lleva sangre pobre en oxígeno desde el lado derecho a los pulmones.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m20:aula-02:c2": {
      "prompt": "¿Qué cavidad del corazón bombea sangre hacia el cuerpo por la aorta?",
      "options": {
        "option:rtg-2026:m20:aula-02:c2:a": "El ventrículo derecho",
        "option:rtg-2026:m20:aula-02:c2:b": "La aurícula izquierda",
        "option:rtg-2026:m20:aula-02:c2:c": "La aurícula derecha",
        "option:rtg-2026:m20:aula-02:c2:d": "El ventrículo izquierdo"
      },
      "feedback": {
        "correct": "Sí: el ventrículo izquierdo bombea sangre hacia el cuerpo a través de la aorta.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m20:aula-03:c1": {
      "prompt": "¿Qué empuja el alimento a lo largo del tubo digestivo?",
      "options": {
        "option:rtg-2026:m20:aula-03:c1:a": "La gravedad, que hace caer el alimento hasta el final del tubo.",
        "option:rtg-2026:m20:aula-03:c1:b": "La bilis, que arrastra el alimento hasta el ano.",
        "option:rtg-2026:m20:aula-03:c1:c": "Ondas de contracción en la pared muscular del tubo.",
        "option:rtg-2026:m20:aula-03:c1:d": "La presión del aire tragado empujando el alimento."
      },
      "feedback": {
        "correct": "Sí: el peristaltismo impulsa el alimento incluso sin ayuda de la gravedad.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m20:aula-03:c2": {
      "prompt": "¿Qué órgano está fuera del tubo y envía enzimas digestivas al intestino delgado?",
      "options": {
        "option:rtg-2026:m20:aula-03:c2:a": "El páncreas",
        "option:rtg-2026:m20:aula-03:c2:b": "El estómago",
        "option:rtg-2026:m20:aula-03:c2:c": "El esófago",
        "option:rtg-2026:m20:aula-03:c2:d": "El intestino grueso"
      },
      "feedback": {
        "correct": "Sí: el páncreas produce enzimas y las envía al intestino delgado.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m20:aula-04:c1": {
      "prompt": "¿Qué estructura almacena la orina hasta que se elimina?",
      "options": {
        "option:rtg-2026:m20:aula-04:c1:a": "El riñón",
        "option:rtg-2026:m20:aula-04:c1:b": "El uréter",
        "option:rtg-2026:m20:aula-04:c1:c": "La uretra",
        "option:rtg-2026:m20:aula-04:c1:d": "La vejiga"
      },
      "feedback": {
        "correct": "Sí: la vejiga almacena la orina hasta que sale por la uretra.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m20:aula-04:c2": {
      "prompt": "El riñón filtra la sangre. ¿Qué sale de él hacia la vejiga y por qué conducto?",
      "options": {
        "option:rtg-2026:m20:aula-04:c2:a": "Sangre filtrada, por la uretra.",
        "option:rtg-2026:m20:aula-04:c2:b": "Orina, por el uréter.",
        "option:rtg-2026:m20:aula-04:c2:c": "Orina, por la uretra.",
        "option:rtg-2026:m20:aula-04:c2:d": "Sangre filtrada, por el uréter."
      },
      "feedback": {
        "correct": "Sí: la orina baja desde cada riñón por un uréter hacia la vejiga.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m20:aula-05:c1": {
      "prompt": "¿Qué par de estructuras forma el sistema nervioso central?",
      "options": {
        "option:rtg-2026:m20:aula-05:c1:a": "La médula espinal y los nervios del brazo",
        "option:rtg-2026:m20:aula-05:c1:b": "El encéfalo y los nervios de la pierna",
        "option:rtg-2026:m20:aula-05:c1:c": "Los nervios sensitivos y los nervios motores",
        "option:rtg-2026:m20:aula-05:c1:d": "El encéfalo y la médula espinal"
      },
      "feedback": {
        "correct": "Sí: el encéfalo y la médula espinal forman el sistema nervioso central.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m20:aula-05:c2": {
      "prompt": "¿Qué mensajero llega a las células diana a través de la sangre?",
      "options": {
        "option:rtg-2026:m20:aula-05:c2:a": "Una señal nerviosa",
        "option:rtg-2026:m20:aula-05:c2:b": "Una hormona",
        "option:rtg-2026:m20:aula-05:c2:c": "Un nervio motor",
        "option:rtg-2026:m20:aula-05:c2:d": "Un nervio sensitivo"
      },
      "feedback": {
        "correct": "Sí: una hormona es un mensajero químico transportado por la sangre.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m20:aula-06:c1": {
      "prompt": "¿Quién define las instrucciones de respiración y la preparación de un examen, como el ayuno?",
      "options": {
        "option:rtg-2026:m20:aula-06:c1:a": "El estudiante, según su experiencia.",
        "option:rtg-2026:m20:aula-06:c1:b": "El servicio, mediante su protocolo.",
        "option:rtg-2026:m20:aula-06:c1:c": "El paciente, según su preferencia.",
        "option:rtg-2026:m20:aula-06:c1:d": "Cualquier compañero presente en la sala."
      },
      "feedback": {
        "correct": "Sí: el servicio establece las instrucciones y la preparación, y el estudiante explica y verifica.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m20:aula-06:c2": {
      "prompt": "¿Por qué puede moverse el abdomen durante la adquisición aunque el paciente permanezca quieto?",
      "options": {
        "option:rtg-2026:m20:aula-06:c2:a": "Solo el diafragma se mueve y todo lo demás queda fijo.",
        "option:rtg-2026:m20:aula-06:c2:b": "Solo el tubo digestivo se mueve y respirar no influye.",
        "option:rtg-2026:m20:aula-06:c2:c": "Nada se mueve: la borrosidad siempre viene del equipo.",
        "option:rtg-2026:m20:aula-06:c2:d": "La respiración y las ondas digestivas mueven órganos."
      },
      "feedback": {
        "correct": "Sí: tanto la respiración como las ondas del tubo digestivo desplazan órganos abdominales.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m20:aula-01": {
      "hook": "Completa la frase: cuando el diafragma desciende, el espacio dentro del tórax...",
      "guided": {
        "prompt": "Cuando el diafragma se contrae y desciende, el espacio dentro del tórax:",
        "options": {
          "option:rtg-2026:m20:aula-01:rg:a": "Se reduce.",
          "option:rtg-2026:m20:aula-01:rg:b": "Aumenta.",
          "option:rtg-2026:m20:aula-01:rg:c": "Sigue igual.",
          "option:rtg-2026:m20:aula-01:rg:d": "Cambia solo en las costillas."
        },
        "feedback": {
          "correct": "Sí: al descender, el diafragma aumenta el espacio dentro del tórax.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "El Sr. Jorge, paciente simulado, respira tranquilo y luego suelta el aire sin esfuerzo. ¿Qué descripción corresponde a esta espiración?",
        "options": {
          "option:rtg-2026:m20:aula-01:rt:a": "Músculos relajados, pulmones volviendo a reposo.",
          "option:rtg-2026:m20:aula-01:rt:b": "Diafragma contrayéndose fuerte, pulmones apretados.",
          "option:rtg-2026:m20:aula-01:rt:c": "Costillas subiendo y tórax expandiéndose afuera.",
          "option:rtg-2026:m20:aula-01:rt:d": "Diafragma bajando y presión pulmonar cayendo."
        },
        "feedback": {
          "correct": "Sí: en la espiración tranquila el aire sale sin esfuerzo al volver los pulmones a reposo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m20:aula-02": {
      "hook": "Completa la frase: la sangre pasa por los pulmones para tomar...",
      "guided": {
        "prompt": "¿Por qué pasa la sangre por los pulmones?",
        "options": {
          "option:rtg-2026:m20:aula-02:rg:a": "Para tomar oxígeno y liberar dióxido de carbono.",
          "option:rtg-2026:m20:aula-02:rg:b": "Para tomar nutrientes y liberar oxígeno.",
          "option:rtg-2026:m20:aula-02:rg:c": "Para tomar dióxido de carbono y liberar oxígeno.",
          "option:rtg-2026:m20:aula-02:rg:d": "Para tomar bilis y liberar nutrientes."
        },
        "feedback": {
          "correct": "Sí: en los pulmones, la sangre incorpora oxígeno y libera dióxido de carbono.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Duda señala el circuito menor en otro diagrama similar. ¿Con qué conecta al corazón?",
        "options": {
          "option:rtg-2026:m20:aula-02:rt:a": "Con todo el cuerpo.",
          "option:rtg-2026:m20:aula-02:rt:b": "Con el estómago.",
          "option:rtg-2026:m20:aula-02:rt:c": "Con los pulmones.",
          "option:rtg-2026:m20:aula-02:rt:d": "Con los riñones."
        },
        "feedback": {
          "correct": "Sí: la circulación pulmonar conecta el lado derecho del corazón con los pulmones.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m20:aula-03": {
      "hook": "Completa la frase: el alimento llega al estómago desde el...",
      "guided": {
        "prompt": "¿Qué órgano lleva el alimento desde la garganta hasta el estómago?",
        "options": {
          "option:rtg-2026:m20:aula-03:rg:a": "El intestino delgado",
          "option:rtg-2026:m20:aula-03:rg:b": "El esófago",
          "option:rtg-2026:m20:aula-03:rg:c": "El hígado",
          "option:rtg-2026:m20:aula-03:rg:d": "El páncreas"
        },
        "feedback": {
          "correct": "Sí: el esófago es el tubo que conecta la garganta con el estómago.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "El Sr. Jorge, paciente simulado, pregunta si el alimento pasa por el hígado. ¿Qué le explicas?",
        "options": {
          "option:rtg-2026:m20:aula-03:rt:a": "Sí: el hígado viene justo después del estómago en el recorrido.",
          "option:rtg-2026:m20:aula-03:rt:b": "Sí: en el hígado se absorben casi todos los nutrientes del alimento.",
          "option:rtg-2026:m20:aula-03:rt:c": "No: el hígado solo almacena comida antes de enviarla al estómago.",
          "option:rtg-2026:m20:aula-03:rt:d": "No: está fuera del tubo y solo envía bilis al intestino delgado."
        },
        "feedback": {
          "correct": "Sí: el hígado produce bilis y la envía al intestino delgado sin que entre alimento en él.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m20:aula-04": {
      "hook": "Completa la frase: el riñón filtra la... y produce orina.",
      "guided": {
        "prompt": "¿Qué filtra el riñón para producir orina?",
        "options": {
          "option:rtg-2026:m20:aula-04:rg:a": "La sangre",
          "option:rtg-2026:m20:aula-04:rg:b": "El aire",
          "option:rtg-2026:m20:aula-04:rg:c": "El alimento",
          "option:rtg-2026:m20:aula-04:rg:d": "La bilis"
        },
        "feedback": {
          "correct": "Sí: el riñón filtra la sangre y produce orina.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Duda dice que el uréter conecta la vejiga con el exterior del cuerpo. ¿Cuál es la corrección?",
        "options": {
          "option:rtg-2026:m20:aula-04:rt:a": "El uréter lleva al exterior y la uretra une riñón y vejiga.",
          "option:rtg-2026:m20:aula-04:rt:b": "El uréter une ambos riñones y la uretra une vejiga y ano.",
          "option:rtg-2026:m20:aula-04:rt:c": "La uretra lleva orina afuera; el uréter une riñón y vejiga.",
          "option:rtg-2026:m20:aula-04:rt:d": "No hace falta corregir: uréter y uretra nombran lo mismo."
        },
        "feedback": {
          "correct": "Sí: el uréter conduce la orina del riñón a la vejiga, y la uretra la lleva al exterior.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m20:aula-05": {
      "hook": "Completa la frase: los nervios que llevan la orden al músculo son los...",
      "guided": {
        "prompt": "¿Qué nervios llevan la orden para que un músculo se contraiga?",
        "options": {
          "option:rtg-2026:m20:aula-05:rg:a": "Nervios sensitivos",
          "option:rtg-2026:m20:aula-05:rg:b": "Hormonas",
          "option:rtg-2026:m20:aula-05:rg:c": "Nervios motores",
          "option:rtg-2026:m20:aula-05:rg:d": "La médula espinal"
        },
        "feedback": {
          "correct": "Sí: los nervios motores llevan la respuesta hasta el músculo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Duda dice que las hormonas y las señales nerviosas son lo mismo. ¿Qué diferencia principal señalas?",
        "options": {
          "option:rtg-2026:m20:aula-05:rt:a": "La hormona viaja por sangre y actúa más lento que la señal.",
          "option:rtg-2026:m20:aula-05:rt:b": "La hormona viaja por nervios y actúa más rápido que la señal.",
          "option:rtg-2026:m20:aula-05:rt:c": "Ambas viajan por sangre, pero la hormona produce más efecto.",
          "option:rtg-2026:m20:aula-05:rt:d": "La señal viene de glándulas y la hormona viene del encéfalo."
        },
        "feedback": {
          "correct": "Sí: las hormonas viajan en la sangre y actúan más lento, mientras las señales nerviosas son muy rápidas.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m20:aula-06": {
      "hook": "Completa la frase: la respiración desplaza... en el abdomen.",
      "guided": {
        "prompt": "¿Qué mueve la respiración en el abdomen durante la adquisición?",
        "options": {
          "option:rtg-2026:m20:aula-06:rg:a": "Los órganos justo debajo del diafragma.",
          "option:rtg-2026:m20:aula-06:rg:b": "Solo el alimento dentro del estómago.",
          "option:rtg-2026:m20:aula-06:rg:c": "Solo la orina dentro de la vejiga.",
          "option:rtg-2026:m20:aula-06:rg:d": "Nada, porque el abdomen permanece fijo."
        },
        "feedback": {
          "correct": "Sí: al subir y bajar el diafragma, los órganos ubicados justo debajo se mueven con él.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En un examen simulado, Duda ve que las asas intestinales cambian de forma entre dos imágenes aunque el paciente no se movió. Además de respirar, ¿qué lo explica?",
        "options": {
          "option:rtg-2026:m20:aula-06:rt:a": "La bilis empujando las asas intestinales hacia afuera.",
          "option:rtg-2026:m20:aula-06:rt:b": "Las ondas musculares en la pared del tubo digestivo.",
          "option:rtg-2026:m20:aula-06:rt:c": "El páncreas contrayéndose y apretando las asas.",
          "option:rtg-2026:m20:aula-06:rt:d": "Un fallo del equipo, porque un cuerpo quieto no se mueve."
        },
        "feedback": {
          "correct": "Sí: la pared del tubo tiene ondas propias que siguen activas aun con el paciente quieto.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
