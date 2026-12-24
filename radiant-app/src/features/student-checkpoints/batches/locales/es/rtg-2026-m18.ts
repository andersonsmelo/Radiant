// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M18_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m18",
  "unitId": "unit:rtg-2026:m18",
  "contentVersion": "rtg-2026-m18-v1",
  "locale": "es",
  "materialSha256": "83b53c27a4b39ab05b6eac6c7fd838d597e48f4ff5710f8500d79e3d3c514458",
  "presentation": {
    "title": "Esqueleto, articulaciones y referencias de superficie",
    "description": "Los nombres del esqueleto que el posicionamiento requiere: grupos axial y apendicular, hueso largo, regiones de la columna, articulaciones y referencias de tronco y pelvis, avisando antes de tocar.",
    "unitTitle": "Esqueleto, articulaciones y referencias de superficie",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Esqueleto, articulaciones y referencias de superficie."
    }
  },
  "activities": {
    "activity:rtg-2026:m18:aula-01": {
      "step:rtg-2026:m18:aula-01:abertura": {
        "kind": "presentation",
        "title": "Esqueleto axial y apendicular",
        "body": "Hoy aprenderás a clasificar los huesos en esqueleto axial y apendicular y a indicar qué hace cada grupo.",
        "dialogue": {
          "setting": "Laboratorio didáctico",
          "lines": [
            {
              "text": "Caio trajo un esqueleto modelo. Sé muchos nombres de huesos, pero no sé cómo organizarlos todos."
            },
            {
              "text": "Hoy el esqueleto viene en dos cajas, y cada hueso encaja en una de ellas."
            },
            {
              "text": "¿Qué criterio decide a qué caja pertenece cada hueso? Descubrámoslo juntos."
            }
          ]
        }
      },
      "step:rtg-2026:m18:aula-01:conceito": {
        "kind": "presentation",
        "title": "Eje y miembros",
        "body": "El esqueleto tiene dos divisiones. El esqueleto axial forma el eje corporal: cráneo, columna vertebral (con sacro y cóccix) y caja torácica (costillas y esternón). Protege encéfalo, médula espinal, corazón y pulmones. El esqueleto apendicular reúne los huesos de los miembros y las cinturas que los unen al eje. En la figura, el eje aparece en tonos azules, y los miembros con sus cinturas, en ámbar.",
        "keyPoints": [
          "Axial: cráneo, columna vertebral y caja torácica.",
          "Apendicular: miembros y cinturas.",
          "El sacro forma parte de la columna, así que pertenece al eje."
        ]
      },
      "interaction:rtg-2026:m18:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la M02. ¿Qué término describe lo que está más cerca de la línea media del cuerpo?",
        "help": "Piensa en el par de términos que opone el centro del cuerpo a su costado.",
        "feedback": {
          "correct": "Medial indica mayor cercanía a la línea media del cuerpo, y lateral, mayor cercanía al costado.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la M02. ¿Qué término describe lo que está más cerca de la línea media del cuerpo?",
        "options": {
          "option:rtg-2026:m18:aula-01:i1:a": {
            "label": "Lateral",
            "explanation": "Lateral es lo contrario: más alejado de la línea media, hacia el costado del cuerpo."
          },
          "option:rtg-2026:m18:aula-01:i1:b": {
            "label": "Medial",
            "explanation": "Medial indica mayor cercanía a la línea media del cuerpo, y lateral, mayor cercanía al costado."
          },
          "option:rtg-2026:m18:aula-01:i1:c": {
            "label": "Distal",
            "explanation": "Distal se refiere a la distancia al tronco en un miembro, no a la distancia respecto de la línea media."
          },
          "option:rtg-2026:m18:aula-01:i1:d": {
            "label": "Posterior",
            "explanation": "Posterior se refiere a la parte trasera del cuerpo, no a la cercanía con la línea media."
          }
        }
      },
      "interaction:rtg-2026:m18:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada hueso en la división del esqueleto a la que pertenece.",
        "help": "Fíjate dónde se ubica cada hueso: ¿en el eje del cuerpo o en un miembro?",
        "feedback": {
          "correct": "Exacto: cráneo, esternón y sacro forman el eje del cuerpo; escápula, húmero y fémur pertenecen a los miembros y las cinturas.",
          "incorrect": "Pregúntate sobre cada hueso: ¿forma el eje (cráneo, columna, caja torácica) o pertenece a un miembro o cintura?"
        },
        "prompt": "Clasifica cada hueso en la división del esqueleto a la que pertenece.",
        "categories": {
          "group:rtg-2026:m18:aula-01:i2:a": "Esqueleto axial",
          "group:rtg-2026:m18:aula-01:i2:b": "Esqueleto apendicular"
        },
        "items": {
          "item:rtg-2026:m18:aula-01:i2:1": "Cráneo",
          "item:rtg-2026:m18:aula-01:i2:6": "Húmero",
          "item:rtg-2026:m18:aula-01:i2:5": "Sacro",
          "item:rtg-2026:m18:aula-01:i2:4": "Fémur",
          "item:rtg-2026:m18:aula-01:i2:2": "Escápula",
          "item:rtg-2026:m18:aula-01:i2:3": "Esternón"
        }
      },
      "interaction:rtg-2026:m18:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: Toca el hueso que une el miembro inferior al esqueleto axial en el lado izquierdo del paciente.",
        "help": "Piensa en el hueso que se sitúa entre la columna vertebral y el fémur.",
        "feedback": {
          "correct": "Sí: el hueso coxal forma parte de la cintura pélvica y une el miembro inferior al esqueleto axial.",
          "incorrect": "Esa región pertenece al eje del cuerpo o al miembro mismo, no a lo que los une. Busca el hueso entre la columna y el muslo, al lado izquierdo del paciente."
        },
        "prompt": "Toca el hueso que une el miembro inferior al esqueleto axial en el lado izquierdo del paciente.",
        "regions": {
          "region:rtg-2026:m18:aula-01:i3:1": "Cráneo",
          "region:rtg-2026:m18:aula-01:i3:2": "Caja torácica",
          "region:rtg-2026:m18:aula-01:i3:3": "Hueso coxal",
          "region:rtg-2026:m18:aula-01:i3:4": "Fémur izquierdo"
        }
      },
      "interaction:rtg-2026:m18:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre las dos divisiones del esqueleto.",
        "help": "En cada afirmación, pregúntate si se refiere al eje o a los miembros.",
        "feedback": {
          "correct": "Separaste lo que une los miembros de lo que forma el eje y confirmaste qué protege el eje.",
          "incorrect": "Relee el concepto: el eje es cráneo, columna y caja torácica; los miembros y las cinturas forman la otra división."
        },
        "prompt": "Evalúa cada afirmación sobre las dos divisiones del esqueleto.",
        "statements": {
          "statement:rtg-2026:m18:aula-01:i4:1": {
            "text": "La escápula y la clavícula unen el miembro superior al esqueleto axial.",
            "explanation": "Verdadero: forman la cintura escapular, que conecta el miembro superior con el eje del cuerpo."
          },
          "statement:rtg-2026:m18:aula-01:i4:2": {
            "text": "Las costillas pertenecen al esqueleto apendicular porque salen de la columna.",
            "explanation": "Falso: las costillas y el esternón forman la caja torácica, que pertenece al esqueleto axial."
          },
          "statement:rtg-2026:m18:aula-01:i4:3": {
            "text": "El esqueleto axial protege encéfalo, médula espinal, corazón y pulmones.",
            "explanation": "Verdadero: el cráneo, la columna y la caja torácica envuelven y protegen esos órganos."
          },
          "statement:rtg-2026:m18:aula-01:i4:4": {
            "text": "El cráneo pertenece al esqueleto apendicular porque está en lo alto del cuerpo.",
            "explanation": "Falso: el cráneo forma parte del eje. La división apendicular agrupa los miembros y las cinturas."
          }
        }
      },
      "interaction:rtg-2026:m18:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué le respondes a Duda?",
        "help": "Pregúntate si alguno de estos huesos forma el cráneo, la columna o la caja torácica.",
        "feedback": {
          "correct": "La cintura escapular y el hueso del brazo conectan y forman el miembro superior: esqueleto apendicular.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué le respondes a Duda?",
        "context": "En la mesa de trabajo, Caio muestra una imagen simulada donde aparecen solo la escápula, la clavícula y el húmero de un modelo. Duda pregunta a qué división del esqueleto pertenece ese conjunto.",
        "options": {
          "option:rtg-2026:m18:aula-01:i5:a": {
            "label": "Al esqueleto apendicular: son la cintura escapular y el brazo.",
            "explanation": "La cintura escapular y el hueso del brazo conectan y forman el miembro superior: esqueleto apendicular."
          },
          "option:rtg-2026:m18:aula-01:i5:b": {
            "label": "Al esqueleto axial, porque la escápula queda justo al lado de la columna.",
            "explanation": "Estar cerca de la columna no basta: la escápula forma parte de una cintura que une el miembro al eje."
          },
          "option:rtg-2026:m18:aula-01:i5:c": {
            "label": "Mitad en cada grupo: la clavícula es axial y el resto, apendicular.",
            "explanation": "La clavícula también pertenece a la cintura escapular. Ninguno de estos tres huesos forma cráneo, columna ni caja torácica."
          },
          "option:rtg-2026:m18:aula-01:i5:d": {
            "label": "Al esqueleto axial, porque los tres huesos se ubican cerca del tronco.",
            "explanation": "Estar cerca del tronco no define el grupo: el eje comprende cráneo, columna vertebral y caja torácica."
          }
        }
      },
      "step:rtg-2026:m18:aula-01:fecho": {
        "kind": "presentation",
        "title": "Separas el esqueleto en dos divisiones",
        "body": "Ahora puedes indicar si un hueso pertenece al esqueleto axial o al apendicular y relacionar cada grupo con su función: el eje protege órganos vitales, y las cinturas unen los miembros al eje.",
        "dialogue": {
          "lines": [
            {
              "text": "En la próxima lección, miraremos por dentro de un hueso largo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m18:aula-02": {
      "step:rtg-2026:m18:aula-02:abertura": {
        "kind": "presentation",
        "title": "Tipos de hueso y el hueso largo",
        "body": "Hoy aprenderás a clasificar los huesos por su forma y a nombrar las partes de un hueso largo.",
        "dialogue": {
          "setting": "Laboratorio didáctico",
          "lines": [
            {
              "text": "Traje este fémur modelo para que todos puedan ver sus partes."
            },
            {
              "text": "Yo creía que los huesos eran macizos e iguales por todas partes. Este tiene extremos anchos y un tubo en el centro."
            },
            {
              "text": "¿Qué nombre le darías a cada tramo? Vamos a organizarlos."
            }
          ]
        }
      },
      "step:rtg-2026:m18:aula-02:conceito": {
        "kind": "presentation",
        "title": "Forma por fuera, partes por dentro",
        "body": "Los huesos se clasifican por su forma. Los huesos largos son más largos que anchos, como fémur, húmero y falanges: decide la forma, no el tamaño. Los huesos cortos parecen cubos, como los de la muñeca. Los huesos planos son delgados, como costillas, esternón y escápula. Los irregulares, como las vértebras, no encajan en otro grupo. En un hueso largo, la diáfisis es el tubo central con la cavidad medular. Las epífisis son los extremos anchos de hueso esponjoso cubiertos por cartílago articular. En niños, la placa de crecimiento es cartílago entre epífisis y diáfisis; en adultos, pasa a hueso y deja la línea epifisaria.",
        "keyPoints": [
          "Largo, corto, plano, irregular: la forma decide.",
          "La diáfisis es el tubo central; la epífisis, cada extremo ancho.",
          "El cartílago articular recubre las epífisis en las articulaciones."
        ]
      },
      "interaction:rtg-2026:m18:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la lección anterior. ¿A qué división del esqueleto pertenece el fémur?",
        "help": "Recuerda dónde empieza cada división: el eje del cuerpo o los miembros.",
        "feedback": {
          "correct": "El fémur es un hueso del miembro inferior, y los huesos de los miembros pertenecen al esqueleto apendicular.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la lección anterior. ¿A qué división del esqueleto pertenece el fémur?",
        "options": {
          "option:rtg-2026:m18:aula-02:i1:a": {
            "label": "Axial, porque sostiene el peso del cuerpo.",
            "explanation": "Sostener peso no define el grupo: el esqueleto axial comprende cráneo, columna y caja torácica."
          },
          "option:rtg-2026:m18:aula-02:i1:b": {
            "label": "Axial, porque forma parte de la pelvis.",
            "explanation": "La pelvis está formada por los huesos coxales, mientras que el fémur es hueso del miembro inferior."
          },
          "option:rtg-2026:m18:aula-02:i1:c": {
            "label": "A ninguna, porque los huesos largos son su propia división.",
            "explanation": "La forma ósea y la división del esqueleto son criterios distintos: el fémur es largo y apendicular."
          },
          "option:rtg-2026:m18:aula-02:i1:d": {
            "label": "Apendicular, porque es un hueso de miembro.",
            "explanation": "El fémur es un hueso del miembro inferior, y los huesos de los miembros pertenecen al esqueleto apendicular."
          }
        }
      },
      "interaction:rtg-2026:m18:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada hueso según su forma.",
        "help": "Deja de lado el tamaño y fíjate solo en la forma de cada hueso.",
        "feedback": {
          "correct": "Muy bien: el húmero y el hueso del dedo son largos; el esternón y la escápula, planos; la vértebra, irregular.",
          "incorrect": "Compara las formas: más largo que ancho es largo, delgado y ancho es plano, y lo que no encaja en esos grupos es irregular."
        },
        "prompt": "Clasifica cada hueso según su forma.",
        "categories": {
          "group:rtg-2026:m18:aula-02:i2:a": "Hueso largo",
          "group:rtg-2026:m18:aula-02:i2:b": "Hueso plano",
          "group:rtg-2026:m18:aula-02:i2:c": "Hueso irregular"
        },
        "items": {
          "item:rtg-2026:m18:aula-02:i2:4": "Hueso del dedo",
          "item:rtg-2026:m18:aula-02:i2:2": "Esternón",
          "item:rtg-2026:m18:aula-02:i2:3": "Vértebra",
          "item:rtg-2026:m18:aula-02:i2:5": "Escápula",
          "item:rtg-2026:m18:aula-02:i2:1": "Húmero"
        }
      },
      "interaction:rtg-2026:m18:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Etiqueta tres partes del hueso largo tocando una ficha y luego su punto. La figura muestra un fémur entero acostado, con la cabeza que encaja en la cadera a la izquierda.",
        "help": "Empieza por los extremos anchos y avanza hacia el cuerpo central entre ambos.",
        "feedback": {
          "correct": "Exacto: cada etiqueta está sobre la parte correcta del hueso largo.",
          "incorrect": "Al menos una etiqueta no corresponde: la diáfisis es el tubo central y las epífisis son los extremos anchos, siendo la proximal la más cercana a la cadera y al tronco."
        },
        "prompt": "Etiqueta tres partes del hueso largo tocando una ficha y luego su punto. La figura muestra un fémur entero acostado, con la cabeza que encaja en la cadera a la izquierda.",
        "points": {
          "point:rtg-2026:m18:aula-02:i3:1": "a la izquierda, zona trocantérea antes del cuerpo",
          "point:rtg-2026:m18:aula-02:i3:2": "en el centro, el cuerpo largo y estrecho del hueso",
          "point:rtg-2026:m18:aula-02:i3:3": "a la derecha, extremo ancho antes de la capa cian"
        },
        "labels": {
          "label:rtg-2026:m18:aula-02:i3:3": "Epífisis distal",
          "label:rtg-2026:m18:aula-02:i3:1": "Epífisis proximal",
          "label:rtg-2026:m18:aula-02:i3:4": "Ligamento",
          "label:rtg-2026:m18:aula-02:i3:2": "Diáfisis"
        }
      },
      "interaction:rtg-2026:m18:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada parte del hueso largo con su descripción.",
        "help": "Separa lo que se ubica en el centro del hueso de lo que está en los extremos.",
        "feedback": {
          "correct": "Sí: el tubo central aloja la cavidad en su interior, y los extremos anchos llevan cartílago donde forman una articulación.",
          "incorrect": "Relee el concepto: la diáfisis es el tubo que aloja la cavidad; la epífisis es cada extremo ancho cubierto por cartílago articular."
        },
        "prompt": "Relaciona cada parte del hueso largo con su descripción.",
        "pairs": {
          "pair:rtg-2026:m18:aula-02:i4:1": {
            "left": "Diáfisis",
            "right": "Tubo central del hueso largo"
          },
          "pair:rtg-2026:m18:aula-02:i4:2": {
            "left": "Epífisis",
            "right": "Extremo ancho formado por hueso esponjoso"
          },
          "pair:rtg-2026:m18:aula-02:i4:3": {
            "left": "Cartílago articular",
            "right": "Capa que recubre la epífisis en una articulación"
          },
          "pair:rtg-2026:m18:aula-02:i4:4": {
            "left": "Cavidad medular",
            "right": "Espacio hueco dentro de la diáfisis"
          }
        }
      },
      "interaction:rtg-2026:m18:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: Selecciona todos los huesos que la regla de la forma clasifica como huesos largos.",
        "help": "Observa la forma del hueso, no su tamaño.",
        "feedback": {
          "correct": "Seleccionaste los huesos alargados y dejaste fuera los cúbicos, delgados e irregulares.",
          "incorrect": "Relee el concepto: un hueso largo es más largo que ancho, incluso cuando es pequeño como el de un dedo."
        },
        "prompt": "Selecciona todos los huesos que la regla de la forma clasifica como huesos largos.",
        "options": {
          "option:rtg-2026:m18:aula-02:i5:a": {
            "label": "Hueso de la muñeca, con forma de cubo",
            "explanation": "Un hueso de la muñeca es un hueso corto, con forma de cubo y no más largo que ancho."
          },
          "option:rtg-2026:m18:aula-02:i5:b": {
            "label": "Falange, un hueso del dedo",
            "explanation": "Una falange es más larga que ancha, así que es un hueso largo aunque sea pequeña."
          },
          "option:rtg-2026:m18:aula-02:i5:c": {
            "label": "Costilla, delgada y curva",
            "explanation": "Una costilla es delgada y curva, por lo que es un hueso plano y no largo."
          },
          "option:rtg-2026:m18:aula-02:i5:d": {
            "label": "Radio, en el antebrazo",
            "explanation": "El radio es largo y estrecho, lo que lo convierte en un hueso largo."
          },
          "option:rtg-2026:m18:aula-02:i5:e": {
            "label": "Vértebra, de forma compleja",
            "explanation": "Una vértebra tiene una forma compleja, por lo que es un hueso irregular."
          },
          "option:rtg-2026:m18:aula-02:i5:f": {
            "label": "Tibia, en la pierna",
            "explanation": "La tibia es larga y estrecha, lo que la clasifica como hueso largo."
          }
        }
      },
      "step:rtg-2026:m18:aula-02:fecho": {
        "kind": "presentation",
        "title": "Nombras las partes de un hueso largo",
        "body": "Ahora puedes clasificar un hueso según su forma, señalar la diáfisis y las epífisis de un hueso largo, y reconocer la cavidad medular, el cartílago articular y la placa de crecimiento.",
        "dialogue": {
          "lines": [
            {
              "text": "A continuación, veamos un conjunto de huesos con una forma muy distinta: la columna vertebral."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m18:aula-03": {
      "step:rtg-2026:m18:aula-03:abertura": {
        "kind": "presentation",
        "title": "La columna por regiones",
        "body": "Hoy aprenderás a nombrar las regiones de la columna, la cantidad de vértebras en cada una y el sentido de sus curvaturas.",
        "dialogue": {
          "setting": "Sala de estudio",
          "lines": [
            {
              "text": "En una radiografía modelo, la columna parece una pila recta de bloques iguales."
            },
            {
              "text": "Vista de lado, esa pila forma curvaturas, y cada región tiene su propia forma."
            },
            {
              "text": "¿Cuántas regiones podrías nombrar de memoria?"
            }
          ]
        }
      },
      "step:rtg-2026:m18:aula-03:conceito": {
        "kind": "presentation",
        "title": "Cuatro curvaturas, cinco regiones",
        "body": "La columna tiene siete vértebras cervicales, doce torácicas y cinco lumbares, más el sacro y el cóccix fusionados. Vista de lado, forma cuatro curvaturas. Las concavidades cervical y lumbar miran hacia atrás; las torácica y sacrococcígea miran hacia adelante. Estas dos últimas existen ya en el feto. La curvatura cervical aparece al sostener la cabeza, y la lumbar, al ponerse de pie. En la figura, el frente del cuerpo mira hacia la izquierda.",
        "keyPoints": [
          "Cervical 7, torácica 12, lumbar 5.",
          "Cervical y lumbar: concavidad hacia atrás.",
          "Torácica y sacrococcígea: concavidad hacia adelante."
        ]
      },
      "interaction:rtg-2026:m18:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la lección anterior. ¿A qué grupo de forma pertenece una vértebra?",
        "help": "Recuerda dónde se clasifican los huesos que no encajan en los demás grupos.",
        "feedback": {
          "correct": "La vértebra tiene una forma compleja y no encaja en ningún otro grupo: es irregular.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la lección anterior. ¿A qué grupo de forma pertenece una vértebra?",
        "options": {
          "option:rtg-2026:m18:aula-03:i1:a": {
            "label": "Irregular, de forma compleja.",
            "explanation": "La vértebra tiene una forma compleja y no encaja en ningún otro grupo: es irregular."
          },
          "option:rtg-2026:m18:aula-03:i1:b": {
            "label": "Largo, porque es alto y estrecho.",
            "explanation": "La vértebra no es más larga que ancha como el fémur o el húmero."
          },
          "option:rtg-2026:m18:aula-03:i1:c": {
            "label": "Plano, porque es delgado y curvo.",
            "explanation": "Los huesos planos son delgados como el esternón y la escápula, y la vértebra tiene forma compleja."
          },
          "option:rtg-2026:m18:aula-03:i1:d": {
            "label": "Corto, porque parece un cubo.",
            "explanation": "Los huesos cortos tienen forma de cubo como los de la muñeca, y las vértebras no tienen esa forma."
          }
        }
      },
      "interaction:rtg-2026:m18:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Etiqueta cuatro partes de la columna tocando una ficha y luego su punto. La figura muestra una vista lateral de la columna con el frente del cuerpo hacia la izquierda.",
        "help": "Empieza por el tramo más alto y ve descendiendo.",
        "feedback": {
          "correct": "Exacto: cada región ocupa el tramo correcto, desde lo alto de la columna hasta su base.",
          "incorrect": "Al menos una etiqueta está fuera de lugar: sigue la columna de arriba hacia abajo en el orden de las regiones."
        },
        "prompt": "Etiqueta cuatro partes de la columna tocando una ficha y luego su punto. La figura muestra una vista lateral de la columna con el frente del cuerpo hacia la izquierda.",
        "points": {
          "point:rtg-2026:m18:aula-03:i2:1": "arriba, el tramo más corto y delgado",
          "point:rtg-2026:m18:aula-03:i2:2": "el tramo largo central que se arquea hacia atrás",
          "point:rtg-2026:m18:aula-03:i2:3": "bloques grandes arqueados hacia adelante abajo",
          "point:rtg-2026:m18:aula-03:i2:4": "en la base, el bloque único en forma de cuña"
        },
        "labels": {
          "label:rtg-2026:m18:aula-03:i2:2": "Región torácica",
          "label:rtg-2026:m18:aula-03:i2:4": "Sacro y cóccix",
          "label:rtg-2026:m18:aula-03:i2:3": "Región lumbar",
          "label:rtg-2026:m18:aula-03:i2:1": "Región cervical"
        }
      },
      "interaction:rtg-2026:m18:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la frase sobre el sentido de las curvaturas usando el banco de palabras.",
        "help": "Vista de lado, solo hay dos sentidos posibles: hacia adelante o hacia atrás.",
        "feedback": {
          "correct": "Sí: las concavidades cervical y lumbar miran hacia atrás, y la torácica mira hacia adelante.",
          "incorrect": "Revisa el concepto: cervical y lumbar miran hacia atrás; torácica y sacrococcígea, hacia adelante. De lado solo existen adelante y atrás."
        },
        "prompt": "Completa la frase sobre el sentido de las curvaturas usando el banco de palabras.",
        "segments": [
          "La concavidad de las curvaturas cervical y lumbar mira hacia ",
          "; la torácica mira hacia ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m18:aula-03:i3:2": "adelante",
          "token:rtg-2026:m18:aula-03:i3:4": "la izquierda",
          "token:rtg-2026:m18:aula-03:i3:3": "la derecha",
          "token:rtg-2026:m18:aula-03:i3:5": "arriba",
          "token:rtg-2026:m18:aula-03:i3:1": "atrás"
        }
      },
      "interaction:rtg-2026:m18:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada curvatura según el momento en que aparece.",
        "help": "Piensa en lo que aprende a hacer el bebé: sostener la cabeza y ponerse de pie.",
        "feedback": {
          "correct": "Muy bien: las curvaturas torácica y sacrococcígea existen en el feto; la cervical y la lumbar aparecen al sostener la cabeza y al ponerse de pie.",
          "incorrect": "Recuerda: las dos curvaturas con concavidad hacia adelante existen en el feto, y las otras dos se desarrollan al sostener la cabeza y al ponerse de pie."
        },
        "prompt": "Clasifica cada curvatura según el momento en que aparece.",
        "categories": {
          "group:rtg-2026:m18:aula-03:i4:a": "Presente en el feto",
          "group:rtg-2026:m18:aula-03:i4:b": "Se desarrolla tras nacer"
        },
        "items": {
          "item:rtg-2026:m18:aula-03:i4:1": "Curvatura torácica",
          "item:rtg-2026:m18:aula-03:i4:2": "Curvatura cervical",
          "item:rtg-2026:m18:aula-03:i4:4": "Curvatura lumbar",
          "item:rtg-2026:m18:aula-03:i4:3": "Curvatura sacrococcígea"
        }
      },
      "interaction:rtg-2026:m18:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la mesa de trabajo, Lia te pide contar las vértebras ubicadas por encima del sacro. ¿Cuántas son?",
        "help": "Suma únicamente las tres regiones que están por encima del sacro.",
        "feedback": {
          "correct": "Siete cervicales, doce torácicas y cinco lumbares suman 24 vértebras por encima del sacro.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la mesa de trabajo, Lia te pide contar las vértebras ubicadas por encima del sacro. ¿Cuántas son?",
        "options": {
          "option:rtg-2026:m18:aula-03:i5:a": {
            "label": "22",
            "explanation": "Faltan dos vértebras en la cuenta: suma siete cervicales, doce torácicas y cinco lumbares."
          },
          "option:rtg-2026:m18:aula-03:i5:b": {
            "label": "29",
            "explanation": "Ese total incluye las cinco vértebras fusionadas del sacro, que están debajo de la región lumbar."
          },
          "option:rtg-2026:m18:aula-03:i5:c": {
            "label": "24",
            "explanation": "Siete cervicales, doce torácicas y cinco lumbares suman 24 vértebras por encima del sacro."
          },
          "option:rtg-2026:m18:aula-03:i5:d": {
            "label": "33",
            "explanation": "Ese total incluye las vértebras del sacro y del cóccix, situadas por debajo de la región lumbar."
          }
        }
      },
      "step:rtg-2026:m18:aula-03:fecho": {
        "kind": "presentation",
        "title": "Lees la columna por regiones",
        "body": "Ahora puedes nombrar las regiones de la columna vertebral, indicar cuántas vértebras hay por encima del sacro y señalar hacia dónde mira la concavidad de cada curvatura en vista lateral.",
        "dialogue": {
          "lines": [
            {
              "text": "En la próxima lección, veremos dónde se unen los huesos."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m18:aula-04": {
      "step:rtg-2026:m18:aula-04:abertura": {
        "kind": "presentation",
        "title": "Articulaciones y movimientos",
        "body": "Hoy aprenderás a distinguir los tipos de articulación y a nombrar los principales movimientos corporales.",
        "dialogue": {
          "setting": "Laboratorio didáctico",
          "lines": [
            {
              "text": "Saqué un cráneo y una cadera modelo. Uno casi no se mueve y el otro gira en todas direcciones."
            },
            {
              "text": "Ambos tienen articulaciones, pero parecen de mundos distintos."
            },
            {
              "text": "¿Qué tiene un tipo de articulación que le falta al otro? Echemos un vistazo."
            }
          ]
        }
      },
      "step:rtg-2026:m18:aula-04:conceito": {
        "kind": "presentation",
        "title": "Dónde se unen los huesos",
        "body": "En una articulación fibrosa, tejido fibroso une los huesos, como en las suturas craneales. En una cartilaginosa, el cartílago los une, como en la sínfisis púbica y los discos intervertebrales. En una sinovial, como hombro y codo, el movimiento es libre: una cápsula rodea una cavidad con líquido, la membrana sinovial recubre la cápsula y produce el líquido, y el cartílago cubre los extremos óseos. Los ligamentos unen hueso con hueso; los tendones, músculo con hueso. La flexión disminuye el ángulo y la extensión lo aumenta. La abducción aleja de la línea media; la aducción acerca. La rotación gira sobre un eje.",
        "keyPoints": [
          "Fibrosas y cartilaginosas se mueven poco o nada; las sinoviales se mueven libremente.",
          "Ligamentos unen hueso con hueso; tendones unen músculo con hueso.",
          "Flexión y extensión cambian el ángulo; abducción y aducción, la distancia a la línea media."
        ]
      },
      "interaction:rtg-2026:m18:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la lección anterior. ¿Qué tienen de distinto las vértebras del sacro y del cóccix?",
        "help": "Recuerda la forma del sacro y del cóccix en el diagrama de la columna.",
        "feedback": {
          "correct": "Cinco vértebras se fusionan en el sacro, y las del cóccix también se fusionan en un solo bloque.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la lección anterior. ¿Qué tienen de distinto las vértebras del sacro y del cóccix?",
        "options": {
          "option:rtg-2026:m18:aula-04:i1:a": {
            "label": "Tienen el doble de vértebras que la columna lumbar.",
            "explanation": "El sacro tiene cinco vértebras fusionadas, la misma cantidad que la región lumbar."
          },
          "option:rtg-2026:m18:aula-04:i1:b": {
            "label": "Permanecen separadas, sin fusión entre ellas.",
            "explanation": "En el sacro y el cóccix las vértebras se fusionan y forman bloques únicos."
          },
          "option:rtg-2026:m18:aula-04:i1:c": {
            "label": "Están fusionadas formando bloques únicos.",
            "explanation": "Cinco vértebras se fusionan en el sacro, y las del cóccix también se fusionan en un solo bloque."
          },
          "option:rtg-2026:m18:aula-04:i1:d": {
            "label": "Pertenecen al esqueleto apendicular en su lugar.",
            "explanation": "El sacro y el cóccix pertenecen a la columna vertebral, que forma parte del esqueleto axial."
          }
        }
      },
      "interaction:rtg-2026:m18:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Etiqueta tres partes de la articulación sinovial tocando una ficha y luego su punto. La figura muestra la articulación en corte.",
        "help": "Empieza por el bloque superior y baja hacia los extremos redondeados.",
        "feedback": {
          "correct": "Exacto: cada etiqueta está sobre la parte correcta de la articulación sinovial.",
          "incorrect": "Al menos una etiqueta está desplazada: la cápsula rodea el espacio por fuera y la cavidad queda entre los extremos óseos."
        },
        "prompt": "Etiqueta tres partes de la articulación sinovial tocando una ficha y luego su punto. La figura muestra la articulación en corte.",
        "points": {
          "point:rtg-2026:m18:aula-04:i2:1": "arriba, el bloque claro y poroso que se ensancha",
          "point:rtg-2026:m18:aula-04:i2:2": "a la izquierda, la banda azul que rodea el espacio",
          "point:rtg-2026:m18:aula-04:i2:3": "el espacio turquesa entre los extremos redondeados"
        },
        "labels": {
          "label:rtg-2026:m18:aula-04:i2:2": "Cápsula articular",
          "label:rtg-2026:m18:aula-04:i2:3": "Cavidad articular",
          "label:rtg-2026:m18:aula-04:i2:1": "Hueso",
          "label:rtg-2026:m18:aula-04:i2:4": "Tendón"
        }
      },
      "interaction:rtg-2026:m18:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada articulación según el tipo al que pertenece.",
        "help": "Fíjate en qué mantiene unidos los huesos en cada articulación.",
        "feedback": {
          "correct": "Sí: el cráneo tiene articulaciones fibrosas; la sínfisis púbica y los discos son cartilaginosas; el hombro y el codo son sinoviales.",
          "incorrect": "Pregúntate qué une los huesos: tejido fibroso, cartílago o una cavidad con líquido que permite movimiento libre."
        },
        "prompt": "Clasifica cada articulación según el tipo al que pertenece.",
        "categories": {
          "group:rtg-2026:m18:aula-04:i3:a": "Fibrosa",
          "group:rtg-2026:m18:aula-04:i3:b": "Cartilaginosa",
          "group:rtg-2026:m18:aula-04:i3:c": "Sinovial"
        },
        "items": {
          "item:rtg-2026:m18:aula-04:i3:5": "Disco intervertebral",
          "item:rtg-2026:m18:aula-04:i3:2": "Hombro",
          "item:rtg-2026:m18:aula-04:i3:1": "Suturas del cráneo",
          "item:rtg-2026:m18:aula-04:i3:4": "Codo",
          "item:rtg-2026:m18:aula-04:i3:3": "Sínfisis púbica"
        }
      },
      "interaction:rtg-2026:m18:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada movimiento con lo que hace.",
        "help": "Dos movimientos cambian el ángulo y los otros dos cambian la distancia a la línea media.",
        "feedback": {
          "correct": "Sí: flexión y extensión cambian el ángulo, mientras que abducción y aducción cambian la distancia respecto de la línea media.",
          "incorrect": "Separa los pares: flexión y extensión cambian el ángulo; abducción y aducción cambian la distancia a la línea media."
        },
        "prompt": "Relaciona cada movimiento con lo que hace.",
        "pairs": {
          "pair:rtg-2026:m18:aula-04:i4:1": {
            "left": "Flexión",
            "right": "Disminuye el ángulo entre los huesos"
          },
          "pair:rtg-2026:m18:aula-04:i4:2": {
            "left": "Extensión",
            "right": "Aumenta el ángulo entre los huesos"
          },
          "pair:rtg-2026:m18:aula-04:i4:3": {
            "left": "Abducción",
            "right": "Aleja un miembro de la línea media"
          },
          "pair:rtg-2026:m18:aula-04:i4:4": {
            "left": "Aducción",
            "right": "Acerca un miembro a la línea media"
          }
        }
      },
      "interaction:rtg-2026:m18:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ronda rápida: Responde verdadero o falso a cada afirmación sobre articulaciones y movimientos.",
        "help": "Lee cada afirmación con atención antes de responder.",
        "feedback": {
          "correct": "Separaste los movimientos y tipos de articulación al ritmo de la ronda.",
          "incorrect": "Revisa cada afirmación: encontrarás su explicación en el comentario correspondiente."
        },
        "prompt": "Responde verdadero o falso a cada afirmación sobre articulaciones y movimientos.",
        "statements": {
          "statement:rtg-2026:m18:aula-04:i5:1": {
            "text": "Levantar el brazo hacia el costado, alejándolo del cuerpo, es abducción.",
            "explanation": "La abducción aleja un miembro de la línea media, como al elevar el brazo hacia un costado."
          },
          "statement:rtg-2026:m18:aula-04:i5:2": {
            "text": "Doblar la rodilla reduciendo el ángulo entre muslo y pierna es extensión.",
            "explanation": "Doblar disminuye el ángulo, lo cual es flexión; la extensión endereza y aumenta el ángulo."
          },
          "statement:rtg-2026:m18:aula-04:i5:3": {
            "text": "Una sutura craneal se mueve libremente en toda dirección, igual que el hombro.",
            "explanation": "Las suturas craneales son fibrosas y casi no se mueven; el movimiento libre es propio de las sinoviales."
          },
          "statement:rtg-2026:m18:aula-04:i5:4": {
            "text": "Girar la cabeza de un lado a otro es un movimiento de rotación.",
            "explanation": "La rotación hace girar una parte sobre su propio eje, como girar la cabeza de un lado a otro."
          },
          "statement:rtg-2026:m18:aula-04:i5:5": {
            "text": "Bajar el brazo de vuelta hacia el costado del cuerpo es aducción.",
            "explanation": "La aducción acerca un miembro a la línea media, como al bajar el brazo hacia el costado."
          },
          "statement:rtg-2026:m18:aula-04:i5:6": {
            "text": "El cartílago articular cubre los extremos óseos dentro de la cápsula.",
            "explanation": "Dentro de la cápsula, el cartílago recubre los extremos óseos y hace suave el movimiento."
          },
          "statement:rtg-2026:m18:aula-04:i5:7": {
            "text": "Un tendón une un hueso con otro hueso y limita el movimiento excesivo.",
            "explanation": "Un ligamento une hueso con hueso; un tendón une músculo con hueso."
          }
        }
      },
      "step:rtg-2026:m18:aula-04:fecho": {
        "kind": "presentation",
        "title": "Distingues articulaciones y movimientos",
        "body": "Ahora puedes indicar si una articulación es fibrosa, cartilaginosa o sinovial, nombrar las partes de una articulación sinovial y usar flexión, extensión, abducción, aducción y rotación para describir movimientos.",
        "dialogue": {
          "lines": [
            {
              "text": "Con estos nombres claros, ya estamos listos para buscar referencias en el cuerpo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m18:aula-05": {
      "step:rtg-2026:m18:aula-05:abertura": {
        "kind": "presentation",
        "title": "Referencias de superficie",
        "body": "Hoy aprenderás a nombrar y localizar las referencias anatómicas de superficie del tronco y la pelvis.",
        "dialogue": {
          "setting": "Laboratorio didáctico",
          "lines": [
            {
              "text": "En esta figura solo veo los huesos del tronco y la pelvis, sin ninguna etiqueta."
            },
            {
              "text": "Una referencia anatómica de superficie es un relieve óseo que puedes palpar bajo la piel y usar como guía."
            },
            {
              "text": "¿Cuáles de estas referencias ya podrías señalar? Vamos a comprobarlo."
            }
          ]
        }
      },
      "step:rtg-2026:m18:aula-05:conceito": {
        "kind": "presentation",
        "title": "Relieves que se localizan bajo la piel",
        "body": "Una referencia anatómica de superficie es un relieve óseo localizado a través de la piel. En el tronco: escotadura yugular en el borde superior del esternón, apófisis xifoides en su punta inferior y borde costal en el límite inferior del tórax. En la pelvis: cresta ilíaca en el borde superior del hueso coxal, espina ilíaca anterosuperior en su punta anterior, sínfisis púbica donde se unen ambos pubis y trocánter mayor del fémur en el lateral del muslo.",
        "keyPoints": [
          "Referencia de superficie: relieve óseo usado como guía.",
          "Cresta, espina y trocánter existen a ambos lados del cuerpo.",
          "Avisa y pide permiso antes de tocar."
        ]
      },
      "interaction:rtg-2026:m18:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la lección anterior. ¿De qué tipo es una articulación de movimiento libre con cavidad con líquido y cápsula?",
        "help": "Piensa en el tipo de articulación donde un líquido lubrica los extremos óseos.",
        "feedback": {
          "correct": "Una articulación sinovial tiene cavidad con líquido y cápsula, y permite movimiento libre.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la lección anterior. ¿De qué tipo es una articulación de movimiento libre con cavidad con líquido y cápsula?",
        "options": {
          "option:rtg-2026:m18:aula-05:i1:a": {
            "label": "Fibrosa.",
            "explanation": "Las articulaciones fibrosas unen los huesos con tejido fibroso y casi no se mueven, como las suturas craneales."
          },
          "option:rtg-2026:m18:aula-05:i1:b": {
            "label": "Sinovial.",
            "explanation": "Una articulación sinovial tiene cavidad con líquido y cápsula, y permite movimiento libre."
          },
          "option:rtg-2026:m18:aula-05:i1:c": {
            "label": "Cartilaginosa.",
            "explanation": "Las articulaciones cartilaginosas unen huesos con cartílago y se mueven poco, como la sínfisis púbica."
          },
          "option:rtg-2026:m18:aula-05:i1:d": {
            "label": "Ninguna: las articulaciones no tienen cavidad con líquido.",
            "explanation": "La cavidad con líquido sí existe, y es precisamente el rasgo que define a la articulación sinovial."
          }
        }
      },
      "interaction:rtg-2026:m18:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Etiqueta cinco referencias de superficie tocando una ficha y luego su punto. La figura muestra al paciente de frente.",
        "help": "Empieza arriba, en la base del cuello, y desciende por el cuerpo.",
        "feedback": {
          "correct": "Exacto: cada referencia está sobre el relieve óseo correcto, desde el cuello hasta el muslo.",
          "incorrect": "Al menos una referencia quedó en el lugar equivocado: recuerda que la cresta y el trocánter se muestran aquí de un solo lado."
        },
        "prompt": "Etiqueta cinco referencias de superficie tocando una ficha y luego su punto. La figura muestra al paciente de frente.",
        "points": {
          "point:rtg-2026:m18:aula-05:i2:1": "arriba, la depresión en la base del cuello",
          "point:rtg-2026:m18:aula-05:i2:2": "en el centro del pecho, punta inferior del esternón",
          "point:rtg-2026:m18:aula-05:i2:3": "lado izquierdo del paciente, borde curvo en la cintura",
          "point:rtg-2026:m18:aula-05:i2:4": "abajo en el centro, donde se unen los dos coxales",
          "point:rtg-2026:m18:aula-05:i2:5": "lado izquierdo del paciente, relieve lateral del muslo"
        },
        "labels": {
          "label:rtg-2026:m18:aula-05:i2:2": "Apófisis xifoides",
          "label:rtg-2026:m18:aula-05:i2:3": "Cresta ilíaca",
          "label:rtg-2026:m18:aula-05:i2:4": "Sínfisis púbica",
          "label:rtg-2026:m18:aula-05:i2:5": "Trocánter mayor",
          "label:rtg-2026:m18:aula-05:i2:1": "Escotadura yugular"
        }
      },
      "interaction:rtg-2026:m18:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: Toca la referencia que forma el límite inferior del tórax, por encima del abdomen, en el lado derecho del paciente.",
        "help": "Sube desde la pelvis hasta llegar al borde inferior de la caja torácica.",
        "feedback": {
          "correct": "Sí: el borde costal inferior es el límite inferior del tórax, justo por encima del abdomen.",
          "incorrect": "Esa referencia no es el borde inferior del tórax. Sube desde la pelvis hasta donde terminan las costillas, en el lado derecho del paciente."
        },
        "prompt": "Toca la referencia que forma el límite inferior del tórax, por encima del abdomen, en el lado derecho del paciente.",
        "regions": {
          "region:rtg-2026:m18:aula-05:i3:1": "Escotadura yugular",
          "region:rtg-2026:m18:aula-05:i3:2": "Borde costal inferior",
          "region:rtg-2026:m18:aula-05:i3:3": "Cresta ilíaca",
          "region:rtg-2026:m18:aula-05:i3:4": "Sínfisis púbica",
          "region:rtg-2026:m18:aula-05:i3:5": "Trocánter mayor"
        }
      },
      "interaction:rtg-2026:m18:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada referencia con el lugar donde se ubica.",
        "help": "Piensa en el hueso al que pertenece cada relieve óseo.",
        "feedback": {
          "correct": "Sí: cada referencia quedó asociada al hueso y la ubicación que le corresponden.",
          "incorrect": "Relee el concepto: piensa a qué hueso pertenece cada relieve y en qué parte del cuerpo se encuentra."
        },
        "prompt": "Relaciona cada referencia con el lugar donde se ubica.",
        "pairs": {
          "pair:rtg-2026:m18:aula-05:i4:1": {
            "left": "Escotadura yugular",
            "right": "Parte superior del esternón, en la base del cuello"
          },
          "pair:rtg-2026:m18:aula-05:i4:2": {
            "left": "Sínfisis púbica",
            "right": "Unión de los pubis de ambos huesos coxales"
          },
          "pair:rtg-2026:m18:aula-05:i4:3": {
            "left": "Trocánter mayor",
            "right": "Prominencia del fémur en el costado del muslo"
          },
          "pair:rtg-2026:m18:aula-05:i4:4": {
            "left": "Espina ilíaca anterosuperior",
            "right": "Punta anterior de la cresta ilíaca"
          }
        }
      },
      "interaction:rtg-2026:m18:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Con el paciente de pie frente a ti, ordena estas referencias de la más alta a la más baja.",
        "help": "Desciende por el cuerpo desde el cuello hasta la pelvis.",
        "feedback": {
          "correct": "Sí: primero va el esternón, de la escotadura a la xifoides; en la pelvis, la cresta es el borde superior y la sínfisis queda abajo.",
          "incorrect": "Baja del cuello a la pelvis: la escotadura está arriba del esternón, la xifoides en su punta inferior, y la cresta queda por encima de la sínfisis."
        },
        "prompt": "Con el paciente de pie frente a ti, ordena estas referencias de la más alta a la más baja.",
        "items": {
          "item:rtg-2026:m18:aula-05:i5:2": "Apófisis xifoides",
          "item:rtg-2026:m18:aula-05:i5:1": "Escotadura yugular",
          "item:rtg-2026:m18:aula-05:i5:3": "Cresta ilíaca",
          "item:rtg-2026:m18:aula-05:i5:4": "Sínfisis púbica"
        }
      },
      "step:rtg-2026:m18:aula-05:fecho": {
        "kind": "presentation",
        "title": "Nombras las referencias de tronco y pelvis",
        "body": "Ahora puedes nombrar y localizar en una figura frontal la escotadura yugular, la apófisis xifoides, el borde costal, la cresta ilíaca, la sínfisis púbica y el trocánter mayor, y vincular la espina ilíaca anterosuperior con la punta anterior de la cresta.",
        "dialogue": {
          "lines": [
            {
              "text": "En la próxima lección, usarás dos referencias para delimitar toda una región."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m18:aula-06": {
      "step:rtg-2026:m18:aula-06:abertura": {
        "kind": "presentation",
        "title": "De la referencia a la región",
        "body": "Hoy aprenderás a usar referencias para localizar una región del tronco o la pelvis, avisando antes de tocar al paciente.",
        "dialogue": {
          "setting": "Sala de práctica",
          "lines": [
            {
              "text": "Hoy la Sra. Marta será nuestra paciente simulada. Tu tarea es localizar la región del esternón y la del hueso coxal."
            },
            {
              "text": "Yo empezaría por la cadera: solo pongo la mano y busco la cresta."
            },
            {
              "text": "Además de conocer la referencia, ¿qué más forma parte de esta tarea?"
            }
          ]
        }
      },
      "step:rtg-2026:m18:aula-06:conceito": {
        "kind": "presentation",
        "title": "De la referencia a la región",
        "body": "Dos referencias delimitan una región. El esternón va desde la escotadura yugular, arriba, hasta la apófisis xifoides, abajo. El hueso coxal tiene la cresta ilíaca a la altura de la cintura como borde superior y se une al del lado opuesto en la sínfisis púbica. Antes de tocar para localizar una referencia, avisa al paciente, explica el motivo y pide permiso; toca solo si acepta. En áreas sensibles, descubre solo lo necesario y respeta sus preferencias. Si se niega, no insistas: llama a tu supervisión.",
        "keyPoints": [
          "Dos referencias delimitan una región.",
          "Avisa, explica y pide permiso antes de tocar.",
          "Sin permiso, no toques: llama a tu supervisión."
        ]
      },
      "interaction:rtg-2026:m18:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la lección anterior. ¿Qué referencia se encuentra en la punta inferior del esternón?",
        "help": "Piensa en la referencia opuesta a la que está en la base del cuello.",
        "feedback": {
          "correct": "La apófisis xifoides es la punta inferior del esternón.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la lección anterior. ¿Qué referencia se encuentra en la punta inferior del esternón?",
        "options": {
          "option:rtg-2026:m18:aula-06:i1:a": {
            "label": "La escotadura yugular.",
            "explanation": "La escotadura yugular se ubica en la parte superior del esternón, en la base del cuello."
          },
          "option:rtg-2026:m18:aula-06:i1:b": {
            "label": "La sínfisis púbica.",
            "explanation": "La sínfisis púbica se ubica en la pelvis, donde se unen los dos pubis."
          },
          "option:rtg-2026:m18:aula-06:i1:c": {
            "label": "El trocánter mayor.",
            "explanation": "El trocánter mayor es una prominencia del fémur en el costado del muslo."
          },
          "option:rtg-2026:m18:aula-06:i1:d": {
            "label": "La apófisis xifoides.",
            "explanation": "La apófisis xifoides es la punta inferior del esternón."
          }
        }
      },
      "interaction:rtg-2026:m18:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: Toca las dos referencias que delimitan el esternón, en su extremo superior y en su extremo inferior.",
        "help": "El esternón es el hueso plano en el centro del pecho: ¿dónde empieza y dónde termina?",
        "feedback": {
          "correct": "Sí: el esternón se extiende desde la escotadura yugular, arriba, hasta la apófisis xifoides, abajo.",
          "incorrect": "Esas referencias no delimitan el esternón: busca su borde superior en la base del cuello y su punta inferior en el mismo hueso."
        },
        "prompt": "Toca las dos referencias que delimitan el esternón, en su extremo superior y en su extremo inferior.",
        "regions": {
          "region:rtg-2026:m18:aula-06:i2:1": "Escotadura yugular",
          "region:rtg-2026:m18:aula-06:i2:2": "Apófisis xifoides",
          "region:rtg-2026:m18:aula-06:i2:3": "Cresta ilíaca",
          "region:rtg-2026:m18:aula-06:i2:4": "Sínfisis púbica",
          "region:rtg-2026:m18:aula-06:i2:5": "Trocánter mayor"
        }
      },
      "interaction:rtg-2026:m18:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: La Sra. Marta, paciente simulada, está nerviosa antes de que localices su cresta ilíaca. Conduce la conversación.",
        "help": "¿Qué necesita saber y decidir la paciente antes de ser tocada?",
        "feedback": {
          "correct": "Sí: explicaste el motivo, pediste permiso y respetaste su incomodidad antes de cualquier contacto.",
          "incorrect": "Revisa la conversación: explicar el motivo, pedir permiso y respetar la incomodidad van antes de tocar."
        },
        "prompt": "La Sra. Marta, paciente simulada, está nerviosa antes de que localices su cresta ilíaca. Conduce la conversación.",
        "name": "Sra. Marta",
        "turns": {
          "turn:rtg-2026:m18:aula-06:i3:1": {
            "line": "¿Va a tocarme? Me gustaría saber qué va a hacer primero.",
            "options": {
              "option:rtg-2026:m18:aula-06:i3:1a": {
                "label": "Es rápido y no duele, casi ni lo notará. Solo relájese mientras presiono aquí.",
                "reply": "Está bien, pero sigo sin saber qué busca. Me siento un poco perdida."
              },
              "option:rtg-2026:m18:aula-06:i3:1b": {
                "label": "Debo ubicar el borde superior de su hueso coxal. ¿Puedo tocarle la cintura?",
                "reply": "Ah, un hueso de la cintura que se palpa bajo la piel. Así tiene sentido."
              },
              "option:rtg-2026:m18:aula-06:i3:1c": {
                "label": "Es el procedimiento habitual aquí, así que empiezo y le explico sobre la marcha.",
                "reply": "¿Explicar sobre la marcha? No sé. Preferiría saberlo antes de empezar."
              }
            }
          },
          "turn:rtg-2026:m18:aula-06:i3:2": {
            "line": "Adelante. Solo que me da pudor alrededor de la pelvis, es una zona delicada.",
            "options": {
              "option:rtg-2026:m18:aula-06:i3:2a": {
                "label": "Gracias por decirlo. Seguirá cubierta y solo avanzaremos si está cómoda.",
                "reply": "Eso me deja mucho más tranquila. Puede seguir, solo despacio."
              },
              "option:rtg-2026:m18:aula-06:i3:2b": {
                "label": "No hace falta sentir vergüenza, es solo un hueso y ya casi termino de todos modos.",
                "reply": "Aun así me siento incómoda. Siga explicándome, le escucho."
              },
              "option:rtg-2026:m18:aula-06:i3:2c": {
                "label": "Entonces que su familiar presione ahí en mi lugar, sin preguntar nada más.",
                "reply": "¿Mi familiar? Ni siquiera sabría qué está palpando, ¿verdad?"
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m18:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los pasos para localizar una referencia en un paciente simulado según lo enseñado en esta lección.",
        "help": "¿Qué debe suceder antes de cualquier contacto físico?",
        "feedback": {
          "correct": "Sí: avisar, pedir permiso, localizar solo si acepta y llamar a la supervisión si se niega o se siente incómodo.",
          "incorrect": "Relee el concepto: avisar y pedir permiso van antes de tocar, y la supervisión interviene si el paciente se niega o se incomoda."
        },
        "prompt": "Ordena los pasos para localizar una referencia en un paciente simulado según lo enseñado en esta lección.",
        "items": {
          "item:rtg-2026:m18:aula-06:i4:2": "Pedir permiso y esperar su respuesta",
          "item:rtg-2026:m18:aula-06:i4:3": "Localizar la referencia solo si acepta",
          "item:rtg-2026:m18:aula-06:i4:4": "Llamar a la supervisión si se niega o se siente incómodo",
          "item:rtg-2026:m18:aula-06:i4:1": "Avisar al paciente qué harás y explicar el motivo"
        }
      },
      "interaction:rtg-2026:m18:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: El Sr. Jorge, paciente simulado, dice que prefiere que no lo toquen en la pelvis. Selecciona todas las acciones adecuadas.",
        "help": "Piensa en qué protege la decisión del paciente y qué corresponde al rol de estudiante.",
        "feedback": {
          "correct": "Respetaste su negativa, no ejerciste presión y llevaste la situación a tu supervisión.",
          "incorrect": "Relee el concepto: no se toca sin permiso, y cualquier negativa se comunica a la supervisión sin insistir ni presionar."
        },
        "prompt": "El Sr. Jorge, paciente simulado, dice que prefiere que no lo toquen en la pelvis. Selecciona todas las acciones adecuadas.",
        "options": {
          "option:rtg-2026:m18:aula-06:i5:a": {
            "label": "Tocar suavemente de todos modos para terminar rápido",
            "explanation": "Tocar sin permiso vulnera su negativa, aunque sea de forma suave y rápida."
          },
          "option:rtg-2026:m18:aula-06:i5:b": {
            "label": "Respetar su negativa y no insistir",
            "explanation": "Sin el consentimiento del paciente, no se realiza ningún contacto."
          },
          "option:rtg-2026:m18:aula-06:i5:c": {
            "label": "Insistir hasta que acepte para completar la tarea",
            "explanation": "Insistir presiona al paciente: toda negativa debe respetarse."
          },
          "option:rtg-2026:m18:aula-06:i5:d": {
            "label": "Localizar la referencia sobre la ropa sin avisar",
            "explanation": "Tocar sobre la ropa sigue siendo tocar: sin aviso ni permiso, no se toca."
          },
          "option:rtg-2026:m18:aula-06:i5:e": {
            "label": "Pedir a un compañero que lo sujete mientras palpas",
            "explanation": "Sujetar a un paciente contra su voluntad nunca es una respuesta aceptable ante una negativa."
          },
          "option:rtg-2026:m18:aula-06:i5:f": {
            "label": "Informar a tu supervisión sobre su negativa",
            "explanation": "La supervisión decide cómo proceder; como estudiante no resuelves una negativa por tu cuenta."
          }
        }
      },
      "step:rtg-2026:m18:aula-06:fecho": {
        "kind": "presentation",
        "title": "Pasas de la referencia a la región",
        "body": "Ahora puedes usar dos referencias para delimitar el esternón o el hueso coxal y recordar que, antes de cualquier contacto, siempre van el aviso, la explicación y el permiso del paciente.",
        "dialogue": {
          "lines": [
            {
              "text": "La referencia marca el camino, pero el permiso del paciente siempre va antes que tu mano."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m18:aula-01:c1": {
      "prompt": "Se aparta una vértebra lumbar de un modelo didáctico para estudiarla. ¿A qué división del esqueleto pertenece?",
      "options": {
        "option:rtg-2026:m18:aula-01:c1:a": "Apendicular, porque la zona lumbar soporta peso.",
        "option:rtg-2026:m18:aula-01:c1:b": "Apendicular, porque está cerca del hueso coxal.",
        "option:rtg-2026:m18:aula-01:c1:c": "Axial, como parte de la columna vertebral.",
        "option:rtg-2026:m18:aula-01:c1:d": "Mitad en cada uno, con cuerpo axial y apófisis aparte."
      },
      "feedback": {
        "correct": "Una vértebra forma parte de la columna vertebral, y la columna integra el esqueleto axial.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m18:aula-01:c2": {
      "prompt": "¿Qué par de huesos pertenece al esqueleto apendicular?",
      "options": {
        "option:rtg-2026:m18:aula-01:c2:a": "Húmero y hueso coxal.",
        "option:rtg-2026:m18:aula-01:c2:b": "Esternón y costillas.",
        "option:rtg-2026:m18:aula-01:c2:c": "Cráneo y sacro.",
        "option:rtg-2026:m18:aula-01:c2:d": "Columna lumbar y esternón."
      },
      "feedback": {
        "correct": "El húmero es hueso de un miembro y el hueso coxal pertenece a la cintura pélvica: ambos son apendiculares.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m18:aula-02:c1": {
      "prompt": "Una costilla es delgada y curva. ¿A qué grupo de forma pertenece?",
      "options": {
        "option:rtg-2026:m18:aula-02:c1:a": "Huesos largos, porque tiene longitud.",
        "option:rtg-2026:m18:aula-02:c1:b": "Huesos planos, delgados y a menudo curvos.",
        "option:rtg-2026:m18:aula-02:c1:c": "Huesos cortos, con forma de cubo.",
        "option:rtg-2026:m18:aula-02:c1:d": "Huesos irregulares, de forma compleja."
      },
      "feedback": {
        "correct": "La costilla es delgada y curva, así que encaja en el grupo de los huesos planos.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m18:aula-02:c2": {
      "prompt": "En un hueso largo en crecimiento, ¿qué estructura es la banda de cartílago entre la epífisis y la diáfisis?",
      "options": {
        "option:rtg-2026:m18:aula-02:c2:a": "El cartílago articular.",
        "option:rtg-2026:m18:aula-02:c2:b": "La cavidad medular.",
        "option:rtg-2026:m18:aula-02:c2:c": "La propia diáfisis.",
        "option:rtg-2026:m18:aula-02:c2:d": "La placa de crecimiento."
      },
      "feedback": {
        "correct": "En los niños, esta banda de cartílago se encuentra entre la epífisis y la diáfisis.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m18:aula-03:c1": {
      "prompt": "Un niño empieza a ponerse de pie y a caminar. ¿Qué curvatura de la columna se desarrolla como resultado?",
      "options": {
        "option:rtg-2026:m18:aula-03:c1:a": "La curvatura lumbar.",
        "option:rtg-2026:m18:aula-03:c1:b": "La curvatura torácica.",
        "option:rtg-2026:m18:aula-03:c1:c": "La curvatura sacrococcígea.",
        "option:rtg-2026:m18:aula-03:c1:d": "La curvatura cervical."
      },
      "feedback": {
        "correct": "La curvatura lumbar se desarrolla cuando el niño se pone de pie y empieza a caminar.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m18:aula-03:c2": {
      "prompt": "Vista de lado con el frente del cuerpo hacia la izquierda, ¿qué curvatura tiene su concavidad hacia adelante?",
      "options": {
        "option:rtg-2026:m18:aula-03:c2:a": "La curvatura cervical.",
        "option:rtg-2026:m18:aula-03:c2:b": "La curvatura lumbar.",
        "option:rtg-2026:m18:aula-03:c2:c": "La curvatura torácica.",
        "option:rtg-2026:m18:aula-03:c2:d": "Ninguna, porque la columna es recta."
      },
      "feedback": {
        "correct": "La concavidad de la curvatura torácica mira hacia adelante.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m18:aula-04:c1": {
      "prompt": "¿Qué estructura une un hueso con otro y limita el movimiento excesivo de la articulación?",
      "options": {
        "option:rtg-2026:m18:aula-04:c1:a": "El tendón.",
        "option:rtg-2026:m18:aula-04:c1:b": "El cartílago articular.",
        "option:rtg-2026:m18:aula-04:c1:c": "El líquido sinovial.",
        "option:rtg-2026:m18:aula-04:c1:d": "El ligamento."
      },
      "feedback": {
        "correct": "Un ligamento une hueso con hueso y limita el movimiento excesivo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m18:aula-04:c2": {
      "prompt": "¿Qué estructura de la articulación sinovial reviste la cápsula por dentro y produce el líquido lubricante?",
      "options": {
        "option:rtg-2026:m18:aula-04:c2:a": "El cartílago articular.",
        "option:rtg-2026:m18:aula-04:c2:b": "La membrana sinovial.",
        "option:rtg-2026:m18:aula-04:c2:c": "El ligamento.",
        "option:rtg-2026:m18:aula-04:c2:d": "El tendón."
      },
      "feedback": {
        "correct": "La membrana sinovial reviste la cápsula por dentro y produce el líquido sinovial.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m18:aula-05:c1": {
      "prompt": "¿A qué hueso pertenece la espina ilíaca anterosuperior?",
      "options": {
        "option:rtg-2026:m18:aula-05:c1:a": "Al fémur, en el muslo.",
        "option:rtg-2026:m18:aula-05:c1:b": "Al esternón, en el pecho.",
        "option:rtg-2026:m18:aula-05:c1:c": "Al hueso coxal.",
        "option:rtg-2026:m18:aula-05:c1:d": "Al sacro, en la columna."
      },
      "feedback": {
        "correct": "Esa espina es la punta anterior de la cresta ilíaca, el borde superior del hueso coxal.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m18:aula-05:c2": {
      "prompt": "¿En la parte superior de qué hueso se encuentra la escotadura yugular?",
      "options": {
        "option:rtg-2026:m18:aula-05:c2:a": "Del esternón.",
        "option:rtg-2026:m18:aula-05:c2:b": "Del fémur.",
        "option:rtg-2026:m18:aula-05:c2:c": "De la escápula.",
        "option:rtg-2026:m18:aula-05:c2:d": "Del hueso coxal."
      },
      "feedback": {
        "correct": "La escotadura yugular es la depresión en la parte superior del esternón, en la base del cuello.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m18:aula-06:c1": {
      "prompt": "La Sra. Marta pregunta por qué vas a tocarle la cintura. ¿Cuál es la mejor respuesta?",
      "options": {
        "option:rtg-2026:m18:aula-06:c1:a": "Decir que es rutina y empezar sin explicar más.",
        "option:rtg-2026:m18:aula-06:c1:b": "Explicar que ubicaré un hueso y pedir permiso.",
        "option:rtg-2026:m18:aula-06:c1:c": "Decir que no dolerá y pedirle que se relaje.",
        "option:rtg-2026:m18:aula-06:c1:d": "Pedirle que confíe y explicarlo después."
      },
      "feedback": {
        "correct": "Explicar el motivo y pedir permiso respeta a la paciente antes del contacto.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m18:aula-06:c2": {
      "prompt": "¿Qué par de referencias señala el borde superior del hueso coxal y el punto donde se une con el opuesto?",
      "options": {
        "option:rtg-2026:m18:aula-06:c2:a": "Escotadura yugular y sínfisis púbica.",
        "option:rtg-2026:m18:aula-06:c2:b": "Cresta ilíaca y trocánter mayor.",
        "option:rtg-2026:m18:aula-06:c2:c": "Apófisis xifoides y cresta ilíaca.",
        "option:rtg-2026:m18:aula-06:c2:d": "Cresta ilíaca y sínfisis púbica."
      },
      "feedback": {
        "correct": "La cresta ilíaca es el borde superior del hueso coxal, y la sínfisis púbica es donde se unen ambos.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m18:aula-01": {
      "hook": "Completa la frase: el cráneo, la columna y la caja torácica forman el esqueleto...",
      "guided": {
        "prompt": "¿Qué división del esqueleto forman el cráneo, la columna y la caja torácica?",
        "options": {
          "option:rtg-2026:m18:aula-01:rg:a": "La división apendicular, de los miembros.",
          "option:rtg-2026:m18:aula-01:rg:b": "La división axial, el eje del cuerpo.",
          "option:rtg-2026:m18:aula-01:rg:c": "Las cinturas, que unen los miembros.",
          "option:rtg-2026:m18:aula-01:rg:d": "Un grupo aparte, sin nombre definido."
        },
        "feedback": {
          "correct": "Esas tres estructuras forman el eje central del cuerpo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Una imagen simulada muestra solo el fémur y la tibia de un modelo. ¿A qué división pertenecen?",
        "options": {
          "option:rtg-2026:m18:aula-01:rt:a": "Axial, porque sostienen el peso del cuerpo.",
          "option:rtg-2026:m18:aula-01:rt:b": "Axial, porque se ubican cerca de la columna.",
          "option:rtg-2026:m18:aula-01:rt:c": "Apendicular, como huesos de miembro.",
          "option:rtg-2026:m18:aula-01:rt:d": "Mitad en cada división, según el hueso."
        },
        "feedback": {
          "correct": "El fémur y la tibia son huesos del miembro inferior, por lo que pertenecen al esqueleto apendicular.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m18:aula-02": {
      "hook": "Completa la frase: la diáfisis es el ... central y las epífisis son los ... anchos.",
      "guided": {
        "prompt": "¿Qué parte del hueso largo es el tubo central que aloja la cavidad medular?",
        "options": {
          "option:rtg-2026:m18:aula-02:rg:a": "La diáfisis.",
          "option:rtg-2026:m18:aula-02:rg:b": "La epífisis.",
          "option:rtg-2026:m18:aula-02:rg:c": "El cartílago articular.",
          "option:rtg-2026:m18:aula-02:rg:d": "La placa de crecimiento."
        },
        "feedback": {
          "correct": "La diáfisis es el tubo central y aloja la cavidad medular.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un hueso pequeño con forma de cubo ayuda a formar la muñeca. ¿A qué grupo de forma pertenece?",
        "options": {
          "option:rtg-2026:m18:aula-02:rt:a": "Huesos largos.",
          "option:rtg-2026:m18:aula-02:rt:b": "Huesos planos.",
          "option:rtg-2026:m18:aula-02:rt:c": "Huesos cortos.",
          "option:rtg-2026:m18:aula-02:rt:d": "Huesos irregulares."
        },
        "feedback": {
          "correct": "Los huesos con forma de cubo son huesos cortos, como los de la muñeca.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m18:aula-03": {
      "hook": "Completa la frase: en la curvatura lumbar, la concavidad mira hacia...",
      "guided": {
        "prompt": "¿Hacia dónde mira la concavidad de la curvatura lumbar?",
        "options": {
          "option:rtg-2026:m18:aula-03:rg:a": "Hacia adelante, como la torácica.",
          "option:rtg-2026:m18:aula-03:rg:b": "Hacia el lado derecho del paciente.",
          "option:rtg-2026:m18:aula-03:rg:c": "Hacia el lado izquierdo del paciente.",
          "option:rtg-2026:m18:aula-03:rg:d": "Hacia atrás."
        },
        "feedback": {
          "correct": "En la región lumbar, igual que en la cervical, la concavidad mira hacia atrás.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un bebé empieza a sostener la cabeza. ¿Qué curvatura de la columna comienza a formarse?",
        "options": {
          "option:rtg-2026:m18:aula-03:rt:a": "La curvatura lumbar.",
          "option:rtg-2026:m18:aula-03:rt:b": "La curvatura cervical.",
          "option:rtg-2026:m18:aula-03:rt:c": "La curvatura torácica.",
          "option:rtg-2026:m18:aula-03:rt:d": "La curvatura sacrococcígea."
        },
        "feedback": {
          "correct": "La curvatura cervical se desarrolla cuando el bebé empieza a sostener la cabeza.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m18:aula-04": {
      "hook": "Completa la frase: un tendón une ... con hueso, y un ligamento une hueso con ...",
      "guided": {
        "prompt": "¿Qué estructuras une un tendón?",
        "options": {
          "option:rtg-2026:m18:aula-04:rg:a": "Músculo con hueso.",
          "option:rtg-2026:m18:aula-04:rg:b": "Hueso con hueso.",
          "option:rtg-2026:m18:aula-04:rg:c": "Cartílago con cartílago.",
          "option:rtg-2026:m18:aula-04:rg:d": "Hueso con piel."
        },
        "feedback": {
          "correct": "Un tendón une el músculo al hueso.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Enderezar una rodilla doblada aumenta el ángulo entre el muslo y la pierna. ¿Qué movimiento es?",
        "options": {
          "option:rtg-2026:m18:aula-04:rt:a": "Flexión.",
          "option:rtg-2026:m18:aula-04:rt:b": "Abducción.",
          "option:rtg-2026:m18:aula-04:rt:c": "Extensión.",
          "option:rtg-2026:m18:aula-04:rt:d": "Aducción."
        },
        "feedback": {
          "correct": "La extensión endereza la articulación y aumenta el ángulo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m18:aula-05": {
      "hook": "Completa la frase: la escotadura yugular está en la base del cuello, arriba del...",
      "guided": {
        "prompt": "¿Qué referencia es la depresión en la base del cuello, arriba del esternón?",
        "options": {
          "option:rtg-2026:m18:aula-05:rg:a": "La apófisis xifoides.",
          "option:rtg-2026:m18:aula-05:rg:b": "La sínfisis púbica.",
          "option:rtg-2026:m18:aula-05:rg:c": "El trocánter mayor.",
          "option:rtg-2026:m18:aula-05:rg:d": "La escotadura yugular."
        },
        "feedback": {
          "correct": "La escotadura yugular es la depresión en el borde superior del esternón.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En un modelo de pelvis, Duda señala la punta anterior redondeada de la cresta ilíaca. ¿Qué referencia es?",
        "options": {
          "option:rtg-2026:m18:aula-05:rt:a": "El trocánter mayor del fémur.",
          "option:rtg-2026:m18:aula-05:rt:b": "La espina ilíaca anterosuperior.",
          "option:rtg-2026:m18:aula-05:rt:c": "La sínfisis púbica en la pelvis.",
          "option:rtg-2026:m18:aula-05:rt:d": "La apófisis xifoides del esternón."
        },
        "feedback": {
          "correct": "La espina ilíaca anterosuperior es la punta anterior de la cresta ilíaca.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m18:aula-06": {
      "hook": "Completa la frase: antes de tocar, explico el motivo y pido...",
      "guided": {
        "prompt": "¿Cuál es el primer paso antes de tocar a un paciente para localizar una referencia?",
        "options": {
          "option:rtg-2026:m18:aula-06:rg:a": "Explicar qué harás y pedir permiso.",
          "option:rtg-2026:m18:aula-06:rg:b": "Ubicar la referencia rápido para molestar menos.",
          "option:rtg-2026:m18:aula-06:rg:c": "Esperar a que el paciente pida que lo toquen.",
          "option:rtg-2026:m18:aula-06:rg:d": "Tocar muy suave para que casi no lo note."
        },
        "feedback": {
          "correct": "Explicar y pedir permiso van antes de cualquier contacto.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En la mesa, Caio señala en un modelo de pelvis el borde superior curvo de uno de los huesos coxales. ¿Qué referencia es?",
        "options": {
          "option:rtg-2026:m18:aula-06:rt:a": "La sínfisis púbica.",
          "option:rtg-2026:m18:aula-06:rt:b": "El trocánter mayor.",
          "option:rtg-2026:m18:aula-06:rt:c": "La apófisis xifoides.",
          "option:rtg-2026:m18:aula-06:rt:d": "La cresta ilíaca."
        },
        "feedback": {
          "correct": "La cresta ilíaca es el borde superior curvo del hueso coxal.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
