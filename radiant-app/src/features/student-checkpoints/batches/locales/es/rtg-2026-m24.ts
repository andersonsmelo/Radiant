// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M24_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m24",
  "unitId": "unit:rtg-2026:m24",
  "contentVersion": "rtg-2026-m24-v1",
  "locale": "es",
  "materialSha256": "fa29515c9ab24b96d8f6c162925484fd1015b10c6616dbc661dd7fed58b0d2fa",
  "presentation": {
    "title": "Miembro inferior, pelvis y columna",
    "description": "Hasta el hueso: grupos del pie y huesos del tobillo, partes de la rodilla, fémur proximal, pelvis y vértebra, además de leer la región solicitada y pedir apoyo.",
    "unitTitle": "Miembro inferior, pelvis y columna",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Miembro inferior, pelvis y columna."
    }
  },
  "activities": {
    "activity:rtg-2026:m24:aula-01": {
      "step:rtg-2026:m24:aula-01:abertura": {
        "kind": "presentation",
        "title": "Pie y tobillo",
        "body": "Hoy aprenderás a nombrar los tres grupos de huesos del pie y los huesos que forman el tobillo.",
        "dialogue": {
          "setting": "Laboratorio didáctico",
          "lines": [
            {
              "text": "Tomé un modelo de pie para estudiar y me perdí enseguida. Hay tantos huesecillos que parece un rompecabezas."
            },
            {
              "text": "Piénsalo como un rompecabezas con tres grandes bloques: atrás, en el medio y en las puntas. Cada bloque tiene nombre y un número fijo de huesos."
            },
            {
              "text": "¿Cuántos huesos crees que caben en un solo pie? ¿Y cuál encaja en el tobillo?"
            }
          ]
        }
      },
      "step:rtg-2026:m24:aula-01:conceito": {
        "kind": "presentation",
        "title": "Tres grupos de huesos en el pie",
        "body": "El pie tiene 26 huesos en tres grupos. Atrás están los siete huesos del tarso: el calcáneo (el hueso del talón y el mayor del pie), el astrágalo, el navicular delante del astrágalo, el cuboides delante del calcáneo y tres cuneiformes. En el medio hay cinco metatarsianos, numerados del 1 al 5 desde el lado medial. En las puntas hay 14 falanges: dos en el primer dedo del pie y tres en cada uno de los demás dedos. El tobillo une el astrágalo con los extremos distales de la tibia y el peroné, mientras los maléolos sujetan el astrágalo a ambos lados.",
        "keyPoints": [
          "Siete tarsianos, cinco metatarsianos y 14 falanges: 26 huesos en total.",
          "El astrágalo encaja entre la tibia y el peroné en el tobillo."
        ]
      },
      "interaction:rtg-2026:m24:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la M18. Los huesos del pie, al igual que los de los demás miembros, ¿a qué división del esqueleto pertenecen?",
        "help": "Pregúntate si el pie forma parte del eje central del cuerpo o de un miembro.",
        "feedback": {
          "correct": "Sí: el pie forma parte del miembro inferior, por lo que sus huesos pertenecen al esqueleto apendicular.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la M18. Los huesos del pie, al igual que los de los demás miembros, ¿a qué división del esqueleto pertenecen?",
        "options": {
          "option:rtg-2026:m24:aula-01:i1:a": {
            "label": "A la división axial, junto con la columna",
            "explanation": "El esqueleto axial forma el eje central: cráneo, columna y caja torácica. El pie está en el extremo de un miembro, no en ese eje."
          },
          "option:rtg-2026:m24:aula-01:i1:b": {
            "label": "A la división apendicular, el grupo de los miembros",
            "explanation": "Sí: el pie forma parte del miembro inferior, por lo que sus huesos pertenecen al esqueleto apendicular."
          },
          "option:rtg-2026:m24:aula-01:i1:c": {
            "label": "A la división axial, porque soportan el peso",
            "explanation": "Soportar peso no define la división. La regla distingue eje central (axial) frente a miembros y cinturas (apendicular)."
          },
          "option:rtg-2026:m24:aula-01:i1:d": {
            "label": "A ninguna: los huesos del pie forman otro grupo",
            "explanation": "Cada hueso del esqueleto pertenece a la división axial o a la apendicular, incluidos los del pie."
          }
        }
      },
      "interaction:rtg-2026:m24:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Etiqueta cinco partes de un pie derecho visto desde arriba tocando la ficha y el punto. El talón está a la izquierda y los dedos a la derecha.",
        "help": "Empieza por el gran hueso del talón en el lado izquierdo del diagrama.",
        "feedback": {
          "correct": "Así es: tarsianos atrás, metatarsianos en el medio y falanges en las puntas.",
          "incorrect": "Al menos una etiqueta no corresponde: repasa la posición de cada grupo del pie de atrás hacia adelante."
        },
        "prompt": "Etiqueta cinco partes de un pie derecho visto desde arriba tocando la ficha y el punto. El talón está a la izquierda y los dedos a la derecha.",
        "points": {
          "point:rtg-2026:m24:aula-01:i2:1": "en el extremo izquierdo, el hueso blanco más grande",
          "point:rtg-2026:m24:aula-01:i2:2": "arriba y delante del hueso más grande, pieza redondeada",
          "point:rtg-2026:m24:aula-01:i2:3": "abajo en el centro, hueso gris claro casi cuadrado",
          "point:rtg-2026:m24:aula-01:i2:4": "las cinco piezas azules alargadas en el centro del pie",
          "point:rtg-2026:m24:aula-01:i2:5": "los huesos amarillos alineados en la punta de los dedos"
        },
        "labels": {
          "label:rtg-2026:m24:aula-01:i2:1": "Calcáneo",
          "label:rtg-2026:m24:aula-01:i2:5": "Falanges",
          "label:rtg-2026:m24:aula-01:i2:3": "Cuboides",
          "label:rtg-2026:m24:aula-01:i2:4": "Metatarsianos",
          "label:rtg-2026:m24:aula-01:i2:6": "Rótula",
          "label:rtg-2026:m24:aula-01:i2:2": "Astrágalo"
        }
      },
      "interaction:rtg-2026:m24:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada hueso en el grupo del pie al que pertenece.",
        "help": "Los metatarsianos van numerados; las falanges son los huesos de los dedos.",
        "feedback": {
          "correct": "Separaste los huesos de atrás, los del medio y los de las puntas del pie.",
          "incorrect": "Para cada hueso, pregúntate dónde está: atrás, en el medio del pie o en los dedos."
        },
        "prompt": "Clasifica cada hueso en el grupo del pie al que pertenece.",
        "categories": {
          "group:rtg-2026:m24:aula-01:i3:a": "Tarsianos",
          "group:rtg-2026:m24:aula-01:i3:b": "Metatarsianos",
          "group:rtg-2026:m24:aula-01:i3:c": "Falanges"
        },
        "items": {
          "item:rtg-2026:m24:aula-01:i3:4": "Cuboides, situado delante del calcáneo",
          "item:rtg-2026:m24:aula-01:i3:3": "Los dos huesos del primer dedo del pie",
          "item:rtg-2026:m24:aula-01:i3:6": "Hueso intermedio de uno de los otros cuatro dedos",
          "item:rtg-2026:m24:aula-01:i3:5": "Hueso largo del medio del pie que llega al primer dedo",
          "item:rtg-2026:m24:aula-01:i3:2": "Hueso alargado del medio del pie, numerado del 1 al 5",
          "item:rtg-2026:m24:aula-01:i3:1": "Astrágalo, que encaja en el tobillo"
        }
      },
      "interaction:rtg-2026:m24:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la frase sobre el tobillo usando palabras del banco.",
        "help": "Piensa en el hueso del pie que encaja entre ambos maléolos.",
        "feedback": {
          "correct": "Sí: el astrágalo queda entre la tibia y el peroné, y los maléolos lo sujetan a ambos lados.",
          "incorrect": "Repasa el concepto: el hueso del pie en el tobillo no es el del talón, y el otro hueso de la pierna no es el de la rodilla."
        },
        "prompt": "Completa la frase sobre el tobillo usando palabras del banco.",
        "segments": [
          "El tobillo reúne el ",
          ", que encaja entre los extremos distales de la tibia y del ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m24:aula-01:i4:2": "peroné",
          "token:rtg-2026:m24:aula-01:i4:3": "calcáneo",
          "token:rtg-2026:m24:aula-01:i4:5": "falange",
          "token:rtg-2026:m24:aula-01:i4:4": "rótula",
          "token:rtg-2026:m24:aula-01:i4:1": "astrágalo"
        }
      },
      "interaction:rtg-2026:m24:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Duda arma un modelo de pie y cuenta los huesos en voz alta. Evalúa cada una de sus afirmaciones.",
        "help": "Suma los tres grupos y recuerda qué dedo tiene dos falanges en lugar de tres.",
        "feedback": {
          "correct": "Verificaste tanto el número de huesos como la posición de cada uno.",
          "incorrect": "Repasa el concepto: allí figuran la cantidad de cada grupo y el orden de los huesos del tarso."
        },
        "prompt": "Duda arma un modelo de pie y cuenta los huesos en voz alta. Evalúa cada una de sus afirmaciones.",
        "statements": {
          "statement:rtg-2026:m24:aula-01:i5:1": {
            "text": "Un pie tiene 7 tarsianos, 5 metatarsianos y 14 falanges.",
            "explanation": "Verdadero: siete más cinco más catorce suman 26 huesos en cada pie."
          },
          "statement:rtg-2026:m24:aula-01:i5:2": {
            "text": "El primer dedo del pie tiene tres falanges, igual que los demás dedos.",
            "explanation": "Falso: el primer dedo del pie tiene dos falanges, proximal y distal; los otros cuatro dedos tienen tres cada uno."
          },
          "statement:rtg-2026:m24:aula-01:i5:3": {
            "text": "El navicular se encuentra delante del astrágalo.",
            "explanation": "Verdadero: el navicular se sitúa justo delante del astrágalo en el mediopié."
          },
          "statement:rtg-2026:m24:aula-01:i5:4": {
            "text": "El calcáneo es el hueso tarsiano más pequeño del pie.",
            "explanation": "Falso: el calcáneo, el hueso del talón, es el hueso más grande del pie."
          }
        }
      },
      "step:rtg-2026:m24:aula-01:fecho": {
        "kind": "presentation",
        "title": "Ya nombras el pie y el tobillo",
        "body": "Ahora sabes que el pie tiene tarsianos, metatarsianos y falanges, cuántos huesos forman cada grupo y que el astrágalo forma el tobillo con la tibia y el peroné.",
        "dialogue": {
          "lines": [
            {
              "text": "Si sostienes ahora un modelo de pie, ya sabes exactamente dónde va cada sección."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m24:aula-02": {
      "step:rtg-2026:m24:aula-02:abertura": {
        "kind": "presentation",
        "title": "Rodilla",
        "body": "Hoy aprenderás a nombrar las partes del fémur, la tibia, el peroné y la rótula que forman la rodilla.",
        "dialogue": {
          "setting": "Sala de imagen",
          "lines": [
            {
              "text": "Me golpeé la rodilla contra la esquina de la mesa. Me duele justo debajo de ese hueso redondo de adelante.",
              "name": "Sr. Jorge"
            },
            {
              "text": "Ese hueso redondo tiene nombre, y los extremos óseos que lo rodean también. Conocer cada uno ayuda mucho."
            },
            {
              "text": "¿Qué huesos se encuentran en la rodilla y qué partes de cada uno puedes señalar ya?"
            }
          ]
        }
      },
      "step:rtg-2026:m24:aula-02:conceito": {
        "kind": "presentation",
        "title": "Qué se encuentra en la rodilla",
        "body": "El fémur distal termina en dos cóndilos, medial y lateral, con un surco troclear anterior donde desliza la rótula. Abajo, los cóndilos tibiales forman una superficie plana con la eminencia intercondílea entre ellos. Delante y abajo, la tuberosidad tibial fija el tendón rotuliano. La cabeza del peroné se apoya bajo el cóndilo lateral tibial, y la rótula está en el tendón del cuádriceps. Ante dolor intenso o deformidad, nunca muevas la rodilla: describe y pide apoyo.",
        "keyPoints": [
          "Fémur: cóndilos y surco troclear. Tibia: cóndilos, eminencia y tuberosidad.",
          "La cabeza del peroné se apoya en la tibia; la rótula está en el tendón del cuádriceps."
        ]
      },
      "interaction:rtg-2026:m24:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la lección anterior. En el tobillo, ¿qué hueso del pie sujetan la tibia y el peroné entre sus maléolos?",
        "help": "Piensa en el hueso tarsiano superior que descansa sobre el calcáneo.",
        "feedback": {
          "correct": "Sí: el astrágalo encaja entre los extremos distales de la tibia y el peroné en el tobillo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la lección anterior. En el tobillo, ¿qué hueso del pie sujetan la tibia y el peroné entre sus maléolos?",
        "options": {
          "option:rtg-2026:m24:aula-02:i1:a": {
            "label": "El calcáneo",
            "explanation": "El calcáneo está más abajo en el talón y no encaja entre los maléolos."
          },
          "option:rtg-2026:m24:aula-02:i1:b": {
            "label": "El navicular",
            "explanation": "El navicular se sitúa delante del astrágalo en la parte media del tarso."
          },
          "option:rtg-2026:m24:aula-02:i1:c": {
            "label": "El astrágalo",
            "explanation": "Sí: el astrágalo encaja entre los extremos distales de la tibia y el peroné en el tobillo."
          },
          "option:rtg-2026:m24:aula-02:i1:d": {
            "label": "El cuboides",
            "explanation": "El cuboides se ubica delante del calcáneo en el lado lateral del pie."
          }
        }
      },
      "interaction:rtg-2026:m24:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Etiqueta cuatro partes de una rodilla derecha tocando la ficha y el punto. La vista izquierda es frontal y la derecha es lateral.",
        "help": "Recuerda qué hueso se sitúa al frente dentro del tendón del cuádriceps.",
        "feedback": {
          "correct": "Muy bien: ubicaste los extremos del fémur y la tibia, la cabeza del peroné y la rótula.",
          "incorrect": "Al menos una etiqueta está en el sitio equivocado: separa el extremo del fémur, la parte alta de la tibia, el hueso fino lateral y el hueso anterior."
        },
        "prompt": "Etiqueta cuatro partes de una rodilla derecha tocando la ficha y el punto. La vista izquierda es frontal y la derecha es lateral.",
        "points": {
          "point:rtg-2026:m24:aula-02:i2:1": "vista frontal, saliente redondeada externa abajo en el muslo",
          "point:rtg-2026:m24:aula-02:i2:2": "vista frontal, cara superior ancha y plana de la pierna",
          "point:rtg-2026:m24:aula-02:i2:3": "vista frontal, extremo superior del hueso fino izquierdo",
          "point:rtg-2026:m24:aula-02:i2:4": "vista lateral, hueso azul estrecho delante del fémur"
        },
        "labels": {
          "label:rtg-2026:m24:aula-02:i2:3": "Cabeza del peroné",
          "label:rtg-2026:m24:aula-02:i2:4": "Rótula",
          "label:rtg-2026:m24:aula-02:i2:1": "Cóndilo lateral del fémur",
          "label:rtg-2026:m24:aula-02:i2:5": "Maléolo lateral",
          "label:rtg-2026:m24:aula-02:i2:2": "Cóndilos tibiales"
        }
      },
      "interaction:rtg-2026:m24:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada referencia anatómica de la rodilla con su descripción.",
        "help": "Dos referencias pertenecen a la tibia, una al fémur y una al peroné.",
        "feedback": {
          "correct": "Relacionaste cada referencia con el hueso y la ubicación exactos.",
          "incorrect": "Revisa a qué hueso pertenece cada referencia y qué estructura se inserta o desliza en ella."
        },
        "prompt": "Relaciona cada referencia anatómica de la rodilla con su descripción.",
        "pairs": {
          "pair:rtg-2026:m24:aula-02:i3:1": {
            "left": "Eminencia intercondílea",
            "right": "Cresta entre los cóndilos tibiales donde se fijan dos ligamentos"
          },
          "pair:rtg-2026:m24:aula-02:i3:2": {
            "left": "Tuberosidad tibial",
            "right": "Relieve anterior de la tibia donde se inserta el tendón rotuliano"
          },
          "pair:rtg-2026:m24:aula-02:i3:3": {
            "left": "Surco troclear",
            "right": "Surco anterior entre los cóndilos femorales donde desliza la rótula"
          },
          "pair:rtg-2026:m24:aula-02:i3:4": {
            "left": "Cabeza del peroné",
            "right": "Extremo superior del peroné apoyado bajo el cóndilo lateral tibial"
          }
        }
      },
      "interaction:rtg-2026:m24:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué debes hacer en este momento?",
        "help": "Un dolor intenso con deformidad visible exige detenerse antes de hacer nada más.",
        "feedback": {
          "correct": "Sí: ante dolor intenso y deformidad, no muevas el miembro. Describe lo que observas y pide apoyo al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué debes hacer en este momento?",
        "context": "El Sr. Jorge, paciente simulado, se cayó por las escaleras. Su rodilla derecha está hinchada y visiblemente deformada, y tiene dolor intenso. La solicitud de examen es de rodilla. Duda sugiere doblarla solo un poco para que se vea mejor la rótula.",
        "options": {
          "option:rtg-2026:m24:aula-02:i4:a": {
            "label": "Dejar la pierna inmóvil, describir lo que ves y pedir apoyo",
            "explanation": "Sí: ante dolor intenso y deformidad, no muevas el miembro. Describe lo que observas y pide apoyo al equipo."
          },
          "option:rtg-2026:m24:aula-02:i4:b": {
            "label": "Doblar la rodilla despacio y parar solo si el dolor aumenta",
            "explanation": "Doblar la rodilla puede agravar una lesión. Cuando se sospecha una fractura, mover el miembro no te corresponde."
          },
          "option:rtg-2026:m24:aula-02:i4:c": {
            "label": "Pedirle que estire y doble su pierna para probarla",
            "explanation": "Probar el movimiento es justo lo que se evita ante sospecha de fractura. Detente y llama al equipo."
          },
          "option:rtg-2026:m24:aula-02:i4:d": {
            "label": "Sujetar la rodilla mientras Duda ajusta la posición de la pierna",
            "explanation": "Sujetar y reposicionar sigue moviendo el miembro. Incluso con suavidad, esa decisión corresponde al equipo clínico."
          }
        }
      },
      "interaction:rtg-2026:m24:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: En el banco del laboratorio, Duda separa piezas de un modelo de rodilla. Selecciona cada estructura que pertenece a la tibia.",
        "help": "Busca lo que está en la parte superior de la tibia, entre sus cóndilos y en su cara anterior.",
        "feedback": {
          "correct": "Seleccionaste las tres estructuras tibiales y dejaste fuera las de los demás huesos.",
          "incorrect": "Repasa el concepto: el cóndilo lateral femoral y el surco troclear son del fémur, y la cabeza del hueso fino pertenece al peroné."
        },
        "prompt": "En el banco del laboratorio, Duda separa piezas de un modelo de rodilla. Selecciona cada estructura que pertenece a la tibia.",
        "options": {
          "option:rtg-2026:m24:aula-02:i5:a": {
            "label": "Cóndilo lateral en el extremo inferior del fémur",
            "explanation": "Ese cóndilo lateral pertenece al fémur; la tibia tiene sus propios cóndilos más abajo."
          },
          "option:rtg-2026:m24:aula-02:i5:b": {
            "label": "Cóndilos que forman la superficie superior plana",
            "explanation": "Los cóndilos tibiales forman la meseta plana que recibe los cóndilos femorales."
          },
          "option:rtg-2026:m24:aula-02:i5:c": {
            "label": "Cabeza en el extremo superior del hueso fino lateral",
            "explanation": "Esa cabeza pertenece al peroné, que se apoya en la tibia pero es otro hueso."
          },
          "option:rtg-2026:m24:aula-02:i5:d": {
            "label": "Eminencia intercondílea entre los cóndilos",
            "explanation": "La eminencia intercondílea sobresale entre los cóndilos de la tibia."
          },
          "option:rtg-2026:m24:aula-02:i5:e": {
            "label": "Surco anterior donde desliza la rótula",
            "explanation": "El surco donde desliza la rótula está en el fémur, no en la tibia."
          },
          "option:rtg-2026:m24:aula-02:i5:f": {
            "label": "Tuberosidad donde se inserta el tendón rotuliano",
            "explanation": "La tuberosidad tibial es el relieve anterior donde se inserta el tendón rotuliano."
          }
        }
      },
      "step:rtg-2026:m24:aula-02:fecho": {
        "kind": "presentation",
        "title": "Ya nombras las partes de la rodilla",
        "body": "Ahora puedes señalar los cóndilos femorales y tibiales, la eminencia intercondílea, la cabeza del peroné y la rótula, y sabes que ante dolor intenso nunca mueves el miembro: describes y pides apoyo.",
        "dialogue": {
          "lines": [
            {
              "text": "Buen trabajo. Nombrar la referencia exacta es la mitad de entender qué pide la solicitud de examen."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m24:aula-03": {
      "step:rtg-2026:m24:aula-03:abertura": {
        "kind": "presentation",
        "title": "Fémur proximal y cadera",
        "body": "Hoy aprenderás a nombrar la cabeza femoral, el cuello femoral, los trocánteres y el acetábulo.",
        "dialogue": {
          "setting": "Sala de imagen",
          "lines": [
            {
              "text": "Mi nieto me dijo que la cadera es como una bola dentro de una copa. ¿De verdad funciona así?",
              "name": "Sra. Marta"
            },
            {
              "text": "Es una muy buena forma de imaginarlo. Tanto la bola como la copa tienen nombre, y el fémur además tiene dos relieves óseos cerca."
            },
            {
              "text": "¿Qué parte es la bola, qué parte es la copa y dónde están esos dos relieves?"
            }
          ]
        }
      },
      "step:rtg-2026:m24:aula-03:conceito": {
        "kind": "presentation",
        "title": "La bola, la copa y dos referencias",
        "body": "En la cadera, la cabeza femoral redondeada encaja en el acetábulo, una cavidad profunda del hueso coxal. Debajo de la cabeza está el estrecho cuello femoral. En el lado lateral, sobre la base del cuello, se ubica el trocánter mayor; en el lado medial, justo debajo del cuello, está el trocánter menor. Luego sigue la diáfisis femoral. En el orden enseñado aquí, de arriba abajo por el lado medial: cabeza, cuello, trocánter menor y diáfisis. La cadera es una articulación esferoidea (bola y cavidad) con movimiento multiaxial. Ante sospecha de fractura, nunca muevas ni rotes el miembro: pide apoyo.",
        "keyPoints": [
          "Cabeza en el acetábulo; cuello estrecho justo debajo de ella.",
          "Trocánter mayor en el lado lateral; trocánter menor en el medial, bajo el cuello."
        ]
      },
      "interaction:rtg-2026:m24:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la lección anterior. ¿Qué hueso tiene la eminencia intercondílea entre sus cóndilos?",
        "help": "Recuerda qué hueso tiene la superficie plana que recibe al fémur.",
        "feedback": {
          "correct": "Sí: la eminencia intercondílea sobresale entre los cóndilos tibiales.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la lección anterior. ¿Qué hueso tiene la eminencia intercondílea entre sus cóndilos?",
        "options": {
          "option:rtg-2026:m24:aula-03:i1:a": {
            "label": "El fémur",
            "explanation": "El fémur tiene la fosa intercondílea atrás, mientras que la eminencia pertenece a la tibia."
          },
          "option:rtg-2026:m24:aula-03:i1:b": {
            "label": "La rótula",
            "explanation": "La rótula está al frente dentro del tendón del cuádriceps y no tiene cóndilos."
          },
          "option:rtg-2026:m24:aula-03:i1:c": {
            "label": "El peroné",
            "explanation": "El peroné tiene una cabeza apoyada en la tibia, no una eminencia intercondílea."
          },
          "option:rtg-2026:m24:aula-03:i1:d": {
            "label": "La tibia",
            "explanation": "Sí: la eminencia intercondílea sobresale entre los cóndilos tibiales."
          }
        }
      },
      "interaction:rtg-2026:m24:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Etiqueta cinco partes de una cadera derecha vista de frente tocando la ficha y el punto. El lado lateral está a la izquierda.",
        "help": "Empieza por la bola cian en la parte superior.",
        "feedback": {
          "correct": "Exacto: cabeza arriba, cuello estrecho, diáfisis abajo y ambos trocánteres en su sitio.",
          "incorrect": "Al menos una etiqueta está fuera de lugar: sigue el hueso de arriba abajo y separa lado externo e interno."
        },
        "prompt": "Etiqueta cinco partes de una cadera derecha vista de frente tocando la ficha y el punto. El lado lateral está a la izquierda.",
        "points": {
          "point:rtg-2026:m24:aula-03:i2:1": "la bola cian arriba, junto al hueso coxal azul",
          "point:rtg-2026:m24:aula-03:i2:2": "el puente estrecho e inclinado entre la bola y el cilindro",
          "point:rtg-2026:m24:aula-03:i2:3": "la saliente ancha en el borde externo izquierdo",
          "point:rtg-2026:m24:aula-03:i2:4": "la saliente pequeña a la derecha, debajo del puente",
          "point:rtg-2026:m24:aula-03:i2:5": "el cilindro vertical largo que desciende abajo"
        },
        "labels": {
          "label:rtg-2026:m24:aula-03:i2:1": "Cabeza femoral",
          "label:rtg-2026:m24:aula-03:i2:4": "Trocánter menor",
          "label:rtg-2026:m24:aula-03:i2:5": "Diáfisis femoral",
          "label:rtg-2026:m24:aula-03:i2:6": "Eminencia intercondílea",
          "label:rtg-2026:m24:aula-03:i2:3": "Trocánter mayor",
          "label:rtg-2026:m24:aula-03:i2:2": "Cuello femoral"
        }
      },
      "interaction:rtg-2026:m24:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la frase sobre el encaje de la cadera usando palabras del banco.",
        "help": "¿Qué parte del fémur es redonda y cómo se llama la cavidad de la cadera?",
        "feedback": {
          "correct": "Sí: la cabeza femoral encaja en el acetábulo para formar la articulación de la cadera.",
          "incorrect": "Repasa el concepto: la parte redondeada del fémur es la que encaja, y la cavidad pertenece al hueso coxal, no a la rodilla."
        },
        "prompt": "Completa la frase sobre el encaje de la cadera usando palabras del banco.",
        "segments": [
          "En la cadera, la ",
          " del fémur encaja en el ",
          ", una cavidad profunda del hueso coxal."
        ],
        "tokens": {
          "token:rtg-2026:m24:aula-03:i3:2": "acetábulo",
          "token:rtg-2026:m24:aula-03:i3:1": "cabeza",
          "token:rtg-2026:m24:aula-03:i3:4": "trocánter",
          "token:rtg-2026:m24:aula-03:i3:5": "cóndilo",
          "token:rtg-2026:m24:aula-03:i3:3": "cuello"
        }
      },
      "interaction:rtg-2026:m24:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena estas referencias según el orden enseñado en esta lección, de arriba abajo por el lado medial del fémur.",
        "help": "Empieza por lo que encaja en el acetábulo y avanza hacia abajo.",
        "feedback": {
          "correct": "Sí: cabeza, cuello, trocánter menor y luego la diáfisis.",
          "incorrect": "Revisa el orden del concepto: el cuello está justo bajo la cabeza y el trocánter menor justo bajo el cuello."
        },
        "prompt": "Ordena estas referencias según el orden enseñado en esta lección, de arriba abajo por el lado medial del fémur.",
        "items": {
          "item:rtg-2026:m24:aula-03:i4:2": "Cuello femoral",
          "item:rtg-2026:m24:aula-03:i4:3": "Trocánter menor",
          "item:rtg-2026:m24:aula-03:i4:1": "Cabeza femoral",
          "item:rtg-2026:m24:aula-03:i4:4": "Diáfisis femoral"
        }
      },
      "interaction:rtg-2026:m24:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: La Sra. Marta se cayó y tiene dolor intenso de cadera. Duda comenta algunos puntos mientras se prepara. Evalúa cada uno.",
        "help": "Una afirmación trata sobre seguridad del paciente y las otras tres sobre anatomía.",
        "feedback": {
          "correct": "Combinaste anatomía y seguridad: nombraste cada referencia y mantuviste el miembro inmóvil.",
          "incorrect": "Repasa el concepto y recuerda: ante una sospecha de fractura no mueves el miembro."
        },
        "prompt": "La Sra. Marta se cayó y tiene dolor intenso de cadera. Duda comenta algunos puntos mientras se prepara. Evalúa cada uno.",
        "statements": {
          "statement:rtg-2026:m24:aula-03:i5:1": {
            "text": "Sospecha de fractura de cadera: no rotar el miembro y pedir apoyo.",
            "explanation": "Verdadero: ante sospecha de fractura, nunca rotes ni muevas el miembro; pide apoyo al equipo."
          },
          "statement:rtg-2026:m24:aula-03:i5:2": {
            "text": "El trocánter menor se ubica en el lado lateral del fémur, sobre el cuello.",
            "explanation": "Falso: el trocánter menor está en el lado medial justo bajo el cuello; el lateral es el trocánter mayor."
          },
          "statement:rtg-2026:m24:aula-03:i5:3": {
            "text": "El cuello femoral se encuentra justo debajo de la cabeza femoral.",
            "explanation": "Verdadero: el cuello es la región estrecha situada justo debajo de la cabeza del fémur."
          },
          "statement:rtg-2026:m24:aula-03:i5:4": {
            "text": "El acetábulo es una prominencia ósea del fémur proximal.",
            "explanation": "Falso: el acetábulo es la cavidad del hueso coxal, no forma parte del fémur."
          }
        }
      },
      "step:rtg-2026:m24:aula-03:fecho": {
        "kind": "presentation",
        "title": "Ya nombras el fémur proximal",
        "body": "Ahora sabes que la cabeza femoral encaja en el acetábulo, que el cuello está justo debajo y dónde se ubican los trocánteres mayor y menor. Ante sospecha de fractura, nunca rotes el miembro: pide apoyo.",
        "dialogue": {
          "lines": [
            {
              "text": "Bola, copa y dos referencias: ahora cada parte de la cadera tiene una dirección clara."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m24:aula-04": {
      "step:rtg-2026:m24:aula-04:abertura": {
        "kind": "presentation",
        "title": "Partes de la pelvis",
        "body": "Hoy aprenderás a nombrar el ilion, el isquion, el pubis y el sacro, y las articulaciones que unen la pelvis.",
        "dialogue": {
          "setting": "Laboratorio didáctico",
          "lines": [
            {
              "text": "A cada lado de la pelvis hay un solo hueso coxal, pero al inicio son tres partes. ¿Quién se anima a nombrarlas?"
            },
            {
              "text": "El ilion es el ala superior. Siempre confundo las otras dos, y todavía olvido qué une la pelvis con la columna."
            },
            {
              "text": "Hoy separamos las tres partes y vemos qué une cada lado con el sacro y con el lado opuesto."
            },
            {
              "text": "¿Dónde se ubica cada parte y qué articulaciones mantienen unida la pelvis?"
            }
          ]
        }
      },
      "step:rtg-2026:m24:aula-04:conceito": {
        "kind": "presentation",
        "title": "Tres partes, un hueso, dos articulaciones",
        "body": "Cada hueso coxal reúne tres partes que se fusionan al final de la adolescencia. El ilion es la parte superior ancha en forma de abanico. El isquion forma la parte inferior y posterior que sostiene el cuerpo al sentarse. El pubis queda adelante y se une al pubis opuesto en la sínfisis púbica. Las tres confluyen en el acetábulo. El agujero obturador es la abertura entre el isquion y el pubis. El sacro se sitúa entre ambos huesos coxales y se une a cada ilion en la articulación sacroilíaca, que permite muy poco movimiento.",
        "keyPoints": [
          "Ilion arriba, isquion abajo y atrás, pubis adelante.",
          "Las articulaciones sacroilíacas unen sacro e ilion; la sínfisis púbica une ambos pubis."
        ]
      },
      "interaction:rtg-2026:m24:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la lección anterior. ¿En qué estructura del hueso coxal encaja la cabeza femoral?",
        "help": "Piensa en la cavidad con forma de copa del hueso coxal.",
        "feedback": {
          "correct": "Sí: la cabeza femoral encaja en el acetábulo para formar la articulación de la cadera.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la lección anterior. ¿En qué estructura del hueso coxal encaja la cabeza femoral?",
        "options": {
          "option:rtg-2026:m24:aula-04:i1:a": {
            "label": "En el acetábulo",
            "explanation": "Sí: la cabeza femoral encaja en el acetábulo para formar la articulación de la cadera."
          },
          "option:rtg-2026:m24:aula-04:i1:b": {
            "label": "En el agujero obturador",
            "explanation": "El agujero obturador es una abertura del hueso coxal; la cabeza femoral no encaja allí."
          },
          "option:rtg-2026:m24:aula-04:i1:c": {
            "label": "En la sínfisis púbica",
            "explanation": "La sínfisis púbica une ambos pubis adelante; no es una cavidad para el fémur."
          },
          "option:rtg-2026:m24:aula-04:i1:d": {
            "label": "En la articulación sacroilíaca",
            "explanation": "La articulación sacroilíaca une el sacro y el ilion; no recibe al fémur."
          }
        }
      },
      "interaction:rtg-2026:m24:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Etiqueta tres partes de la pelvis vista de frente tocando la ficha y el punto. El lado derecho del paciente está a la izquierda de la figura.",
        "help": "Empieza por el hueso triangular central con orificios emparejados.",
        "feedback": {
          "correct": "Muy bien: ubicaste el ilion, el sacro y la articulación sacroilíaca.",
          "incorrect": "Al menos una etiqueta no corresponde: separa los huesos individuales de la unión entre ellos."
        },
        "prompt": "Etiqueta tres partes de la pelvis vista de frente tocando la ficha y el punto. El lado derecho del paciente está a la izquierda de la figura.",
        "points": {
          "point:rtg-2026:m24:aula-04:i2:1": "a la izquierda de la figura, el ala superior ancha",
          "point:rtg-2026:m24:aula-04:i2:2": "en el centro, hueso triangular con cuatro pares de orificios",
          "point:rtg-2026:m24:aula-04:i2:3": "a la derecha, línea entre el hueso central y el ala superior"
        },
        "labels": {
          "label:rtg-2026:m24:aula-04:i2:4": "Cabeza femoral",
          "label:rtg-2026:m24:aula-04:i2:3": "Articulación sacroilíaca",
          "label:rtg-2026:m24:aula-04:i2:2": "Sacro",
          "label:rtg-2026:m24:aula-04:i2:1": "Ilion"
        }
      },
      "interaction:rtg-2026:m24:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: Toca la abertura entre el isquion y el pubis en el lado izquierdo del paciente.",
        "help": "En una vista frontal, el paciente te mira de frente. ¿Qué lado de la figura muestra su izquierda?",
        "feedback": {
          "correct": "Sí: es el agujero obturador, y el lado izquierdo del paciente aparece a la derecha de quien mira en una vista frontal.",
          "incorrect": "Revisa la abertura y el lado: el agujero obturador está entre el isquion y el pubis, y la izquierda del paciente queda a la derecha de la figura."
        },
        "prompt": "Toca la abertura entre el isquion y el pubis en el lado izquierdo del paciente.",
        "regions": {
          "region:rtg-2026:m24:aula-04:i3:1": "Agujero obturador, derecha de la figura",
          "region:rtg-2026:m24:aula-04:i3:2": "Agujero obturador, izquierda de figura",
          "region:rtg-2026:m24:aula-04:i3:3": "Sínfisis púbica"
        }
      },
      "interaction:rtg-2026:m24:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada estructura pélvica con su descripción.",
        "help": "El hueso central es independiente del hueso coxal.",
        "feedback": {
          "correct": "Relacionaste cada estructura con su lugar exacto en la pelvis.",
          "incorrect": "Repasa cada ubicación: ala superior, parte inferior posterior, parte anterior y hueso central."
        },
        "prompt": "Relaciona cada estructura pélvica con su descripción.",
        "pairs": {
          "pair:rtg-2026:m24:aula-04:i4:1": {
            "left": "Ilion",
            "right": "Parte superior ancha en forma de abanico del hueso coxal"
          },
          "pair:rtg-2026:m24:aula-04:i4:2": {
            "left": "Isquion",
            "right": "Parte inferior y posterior que sostiene el cuerpo al sentarse"
          },
          "pair:rtg-2026:m24:aula-04:i4:3": {
            "left": "Pubis",
            "right": "Parte anterior que se une a su par del lado opuesto"
          },
          "pair:rtg-2026:m24:aula-04:i4:4": {
            "left": "Sacro",
            "right": "Hueso central entre ambos huesos coxales, unido a la columna"
          }
        }
      },
      "interaction:rtg-2026:m24:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Duda arma un modelo de pelvis y describe lo que ve. Evalúa cada una de sus afirmaciones.",
        "help": "Para cada articulación, pregúntate qué dos huesos une.",
        "feedback": {
          "correct": "Distinguiste ambas articulaciones y la posición de cada parte.",
          "incorrect": "Repasa el concepto: cada articulación conecta dos estructuras precisas, y el agujero está entre isquion y pubis."
        },
        "prompt": "Duda arma un modelo de pelvis y describe lo que ve. Evalúa cada una de sus afirmaciones.",
        "statements": {
          "statement:rtg-2026:m24:aula-04:i5:1": {
            "text": "La articulación sacroilíaca une el sacro con el ilion a cada lado.",
            "explanation": "Verdadero: la articulación sacroilíaca une el sacro y el ilion y permite muy poco movimiento."
          },
          "statement:rtg-2026:m24:aula-04:i5:2": {
            "text": "La sínfisis púbica une el sacro con cada ilion a ambos lados.",
            "explanation": "Falso: la sínfisis púbica une ambos pubis adelante; la articulación sacroilíaca une sacro e ilion."
          },
          "statement:rtg-2026:m24:aula-04:i5:3": {
            "text": "El isquion forma la parte inferior y posterior del hueso coxal.",
            "explanation": "Verdadero: el isquion es la parte inferior y posterior que te sostiene al sentarte."
          },
          "statement:rtg-2026:m24:aula-04:i5:4": {
            "text": "El agujero obturador se sitúa entre el isquion y el pubis.",
            "explanation": "Verdadero: el agujero obturador es la abertura delimitada por el isquion y el pubis."
          }
        }
      },
      "step:rtg-2026:m24:aula-04:fecho": {
        "kind": "presentation",
        "title": "Ya nombras las partes de la pelvis",
        "body": "Ahora sabes dónde están el ilion, el isquion y el pubis, que el sacro se une a cada ilion en la articulación sacroilíaca y que ambos pubis se unen en la sínfisis púbica.",
        "dialogue": {
          "lines": [
            {
              "text": "Tres partes, un hueso, dos articulaciones: la pelvis ya no es un bloque misterioso."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m24:aula-05": {
      "step:rtg-2026:m24:aula-05:abertura": {
        "kind": "presentation",
        "title": "Una vértebra de cerca",
        "body": "Hoy aprenderás a nombrar las partes de una vértebra y a diferenciar las regiones de la columna.",
        "dialogue": {
          "setting": "Laboratorio didáctico",
          "lines": [
            {
              "text": "En el modelo, cada vértebra parece un anillo con puntas que sobresalen. Todavía no sé el nombre de cada pieza."
            },
            {
              "text": "Toma esta lumbar y mírala desde arriba: un bloque sólido adelante, un anillo atrás y tres salientes que nacen del anillo."
            },
            {
              "text": "¿Qué hace cada parte y qué cambia de una región de la columna a la siguiente?"
            }
          ]
        }
      },
      "step:rtg-2026:m24:aula-05:conceito": {
        "kind": "presentation",
        "title": "El cuerpo, el arco y las apófisis",
        "body": "Una vértebra tiene un cuerpo vertebral anterior que soporta el peso y un arco posterior formado por dos pedículos junto al cuerpo y dos láminas que lo cierran atrás. La abertura entre cuerpo y arco es el agujero vertebral; apilados, forman el conducto para la médula espinal. Las apófisis transversas salen hacia los lados, y la apófisis espinosa apunta hacia atrás. Las vértebras cervicales tienen cuerpos pequeños y agujero transverso. Las torácicas tienen carillas costales y apófisis espinosa larga e inclinada hacia abajo. Las lumbares tienen los cuerpos más grandes y apófisis espinosa corta.",
        "keyPoints": [
          "Cuerpo adelante, arco atrás; apófisis espinosa dirigida hacia atrás.",
          "Cervical: cuerpo pequeño y agujero transverso. Torácica: carillas costales. Lumbar: cuerpo más grande."
        ]
      },
      "interaction:rtg-2026:m24:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la lección anterior. ¿Qué parte del hueso coxal sostiene el cuerpo al sentarse?",
        "help": "Piensa en la parte inferior y posterior del hueso coxal.",
        "feedback": {
          "correct": "Sí: el isquion es la parte inferior y posterior del hueso coxal que te sostiene al sentarte.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la lección anterior. ¿Qué parte del hueso coxal sostiene el cuerpo al sentarse?",
        "options": {
          "option:rtg-2026:m24:aula-05:i1:a": {
            "label": "El ilion",
            "explanation": "El ilion es la parte superior ancha en forma de abanico del hueso coxal."
          },
          "option:rtg-2026:m24:aula-05:i1:b": {
            "label": "El isquion",
            "explanation": "Sí: el isquion es la parte inferior y posterior del hueso coxal que te sostiene al sentarte."
          },
          "option:rtg-2026:m24:aula-05:i1:c": {
            "label": "El pubis",
            "explanation": "El pubis queda adelante y se une a su par en la sínfisis púbica."
          },
          "option:rtg-2026:m24:aula-05:i1:d": {
            "label": "El hueso sacro",
            "explanation": "El sacro es el hueso central unido a la columna, no parte del hueso coxal."
          }
        }
      },
      "interaction:rtg-2026:m24:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Etiqueta cuatro partes de una vértebra lumbar vista desde arriba tocando la ficha y el punto. El lado anterior está arriba en la figura.",
        "help": "Empieza por el gran bloque superior que soporta el peso.",
        "feedback": {
          "correct": "Así es: cuerpo adelante, pedículo junto a él y salientes hacia los lados y atrás.",
          "incorrect": "Al menos una etiqueta está fuera de lugar: el cuerpo va adelante y el resto forma el anillo detrás de él."
        },
        "prompt": "Etiqueta cuatro partes de una vértebra lumbar vista desde arriba tocando la ficha y el punto. El lado anterior está arriba en la figura.",
        "points": {
          "point:rtg-2026:m24:aula-05:i2:1": "arriba en la figura, el bloque grande y redondeado",
          "point:rtg-2026:m24:aula-05:i2:2": "a la izquierda del orificio, puente entre bloque y anillo",
          "point:rtg-2026:m24:aula-05:i2:3": "saliente larga que se extiende hacia el lado derecho",
          "point:rtg-2026:m24:aula-05:i2:4": "saliente que desciende recta hacia la parte posterior"
        },
        "labels": {
          "label:rtg-2026:m24:aula-05:i2:5": "Disco intervertebral",
          "label:rtg-2026:m24:aula-05:i2:4": "Apófisis espinosa",
          "label:rtg-2026:m24:aula-05:i2:3": "Apófisis transversa",
          "label:rtg-2026:m24:aula-05:i2:2": "Pedículo",
          "label:rtg-2026:m24:aula-05:i2:1": "Cuerpo vertebral"
        }
      },
      "interaction:rtg-2026:m24:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada rasgo según la región de la columna donde aparece.",
        "help": "Las costillas articulan con las vértebras del tórax.",
        "feedback": {
          "correct": "Relacionaste cada rasgo con su región vertebral.",
          "incorrect": "Para cada rasgo, pregúntate si implica costillas, agujero transverso o tamaño del cuerpo vertebral."
        },
        "prompt": "Clasifica cada rasgo según la región de la columna donde aparece.",
        "categories": {
          "group:rtg-2026:m24:aula-05:i3:a": "Cervical",
          "group:rtg-2026:m24:aula-05:i3:b": "Torácica",
          "group:rtg-2026:m24:aula-05:i3:c": "Lumbar"
        },
        "items": {
          "item:rtg-2026:m24:aula-05:i3:6": "Apófisis espinosa corta y sin carillas costales",
          "item:rtg-2026:m24:aula-05:i3:2": "Carilla para articular con una costilla",
          "item:rtg-2026:m24:aula-05:i3:1": "Abertura dentro de la apófisis transversa",
          "item:rtg-2026:m24:aula-05:i3:5": "Apófisis espinosa larga inclinada hacia abajo",
          "item:rtg-2026:m24:aula-05:i3:3": "Entre los cuerpos más grandes de la columna",
          "item:rtg-2026:m24:aula-05:i3:4": "Entre los cuerpos más pequeños de la columna"
        }
      },
      "interaction:rtg-2026:m24:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ronda rápida: Responde verdadero o falso a cada afirmación sobre una vértebra.",
        "help": "Lee cada afirmación con atención antes de responder.",
        "feedback": {
          "correct": "Distinguiste cada parte y región de la columna a buen ritmo.",
          "incorrect": "Repasa las afirmaciones: cada devolución indica la parte o región exacta."
        },
        "prompt": "Responde verdadero o falso a cada afirmación sobre una vértebra.",
        "statements": {
          "statement:rtg-2026:m24:aula-05:i4:1": {
            "text": "El cuerpo vertebral está adelante y soporta el peso.",
            "explanation": "El cuerpo se ubica delante del arco y soporta el peso."
          },
          "statement:rtg-2026:m24:aula-05:i4:2": {
            "text": "La apófisis espinosa apunta hacia el frente del cuerpo.",
            "explanation": "La apófisis espinosa apunta hacia atrás por la línea media de la espalda."
          },
          "statement:rtg-2026:m24:aula-05:i4:3": {
            "text": "Los agujeros vertebrales apilados forman el conducto de la médula espinal.",
            "explanation": "Alineados entre sí, los agujeros de todas las vértebras forman el conducto que aloja la médula espinal."
          },
          "statement:rtg-2026:m24:aula-05:i4:4": {
            "text": "Las apófisis transversas se proyectan lateralmente desde el arco.",
            "explanation": "Ambas apófisis transversas salen hacia los lados y sirven de inserción muscular."
          },
          "statement:rtg-2026:m24:aula-05:i4:5": {
            "text": "El agujero en la apófisis transversa es típico de las vértebras lumbares.",
            "explanation": "Ese agujero es típico de las cervicales; las lumbares tienen los cuerpos más grandes y carecen de carillas costales."
          },
          "statement:rtg-2026:m24:aula-05:i4:6": {
            "text": "Las carillas costales son típicas de las vértebras torácicas.",
            "explanation": "Cada vértebra torácica tiene carillas costales para articular con las costillas."
          },
          "statement:rtg-2026:m24:aula-05:i4:7": {
            "text": "Las vértebras lumbares tienen los cuerpos más pequeños de la columna.",
            "explanation": "Es al revés: las vértebras lumbares tienen los cuerpos más grandes porque soportan mayor peso."
          }
        }
      },
      "interaction:rtg-2026:m24:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Caio trae un modelo de vértebra sin etiqueta. Ayúdalo a identificar de qué región es.",
        "help": "Asocia cada rasgo distintivo con su región de la columna.",
        "feedback": {
          "correct": "Muy bien: un agujero transverso apunta a cervical, y las carillas costales apuntan a torácica.",
          "incorrect": "Repasa las pistas: agujero transverso indica cervical, mientras carillas costales y apófisis espinosa larga hacia abajo indican torácica."
        },
        "prompt": "Caio trae un modelo de vértebra sin etiqueta. Ayúdalo a identificar de qué región es.",
        "turns": {
          "turn:rtg-2026:m24:aula-05:i5:1": {
            "line": "Esta tiene un pequeño orificio en cada apófisis transversa. ¿A qué región apunta eso?",
            "options": {
              "option:rtg-2026:m24:aula-05:i5:1a": {
                "label": "Lumbar, por su cuerpo voluminoso.",
                "reply": "Mmm, ¿lumbar? El cuerpo de esta no es tan grande ni de cerca."
              },
              "option:rtg-2026:m24:aula-05:i5:1b": {
                "label": "Cervical.",
                "reply": "Cervical, entonces. Lo anotaré con lápiz en la etiqueta."
              },
              "option:rtg-2026:m24:aula-05:i5:1c": {
                "label": "Torácica, unida a las costillas.",
                "reply": "¿Torácica? Esperaría ver carillas costales, y no veo ninguna."
              }
            }
          },
          "turn:rtg-2026:m24:aula-05:i5:2": {
            "line": "Otra vértebra tiene carillas costales y una apófisis espinosa larga e inclinada hacia abajo. ¿Y esa?",
            "options": {
              "option:rtg-2026:m24:aula-05:i5:2a": {
                "label": "Torácica.",
                "reply": "Torácica. Tiene sentido, ya que es la región de las costillas."
              },
              "option:rtg-2026:m24:aula-05:i5:2b": {
                "label": "Cervical, porque se ve pequeña y ligera.",
                "reply": "¿Cervical? Esas carillas costales me descolocan entonces."
              },
              "option:rtg-2026:m24:aula-05:i5:2c": {
                "label": "Lumbar, por la apófisis espinosa.",
                "reply": "¿Lumbar? ¿No era corta la apófisis espinosa lumbar? Ahora dudo."
              }
            }
          }
        }
      },
      "step:rtg-2026:m24:aula-05:fecho": {
        "kind": "presentation",
        "title": "Ya lees una vértebra de cerca",
        "body": "Ahora puedes nombrar el cuerpo vertebral, el pedículo, las apófisis transversas, la apófisis espinosa y el agujero vertebral, y asociar agujero transverso, carillas costales y cuerpos grandes con las regiones cervical, torácica y lumbar.",
        "dialogue": {
          "lines": [
            {
              "text": "Cuando conoces las partes de una vértebra, puedes leer toda la columna."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m24:aula-06": {
      "step:rtg-2026:m24:aula-06:abertura": {
        "kind": "presentation",
        "title": "De la solicitud a la región",
        "body": "Hoy aprenderás a nombrar qué huesos incluye una región solicitada y a pedir apoyo si el paciente no tolera moverse.",
        "dialogue": {
          "setting": "Sala de imagen",
          "lines": [
            {
              "text": "La solicitud de hoy solo indica rodilla derecha. ¿Qué huesos incluye esa palabra?"
            },
            {
              "text": "Fémur y tibia, creo. ¿Y la rótula o el peroné? No estoy segura de dónde termina la región."
            },
            {
              "text": "Y además está el paciente. Con dolor intenso, el plan cambia y el equipo decide cómo proceder."
            },
            {
              "text": "¿Qué huesos incluye la región solicitada y cuándo te detienes para pedir apoyo?"
            }
          ]
        }
      },
      "step:rtg-2026:m24:aula-06:conceito": {
        "kind": "presentation",
        "title": "Una sola región nombra varios huesos",
        "body": "La región solicitada indica qué huesos incluye. La articulación de la rodilla reúne el fémur, la tibia y la rótula, mientras el peroné queda al lado. La pelvis incluye ambos huesos coxales, el sacro y el cóccix. Si un paciente simulado tiene dolor intenso o sospecha de fractura, no muevas el miembro: haz una pausa, describe lo que ves y pide apoyo al equipo. La figura muestra vistas frontal y lateral de la rodilla.",
        "keyPoints": [
          "Rodilla: fémur, tibia y rótula. Pelvis: huesos coxales, sacro y cóccix.",
          "Dolor intenso o sospecha de fractura: no mover, describir y pedir apoyo."
        ]
      },
      "interaction:rtg-2026:m24:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la lección anterior. ¿Qué parte de una vértebra apunta hacia atrás por el centro de la espalda?",
        "help": "Piensa en los relieves óseos que se palpan bajando por el centro de la espalda.",
        "feedback": {
          "correct": "Sí: la apófisis espinosa apunta hacia atrás por la línea media de la espalda.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la lección anterior. ¿Qué parte de una vértebra apunta hacia atrás por el centro de la espalda?",
        "options": {
          "option:rtg-2026:m24:aula-06:i1:a": {
            "label": "El cuerpo vertebral",
            "explanation": "El cuerpo queda adelante y soporta el peso, en el lado opuesto a la espalda."
          },
          "option:rtg-2026:m24:aula-06:i1:b": {
            "label": "La apófisis transversa",
            "explanation": "Las apófisis transversas salen hacia los lados, no directamente hacia atrás."
          },
          "option:rtg-2026:m24:aula-06:i1:c": {
            "label": "La apófisis espinosa",
            "explanation": "Sí: la apófisis espinosa apunta hacia atrás por la línea media de la espalda."
          },
          "option:rtg-2026:m24:aula-06:i1:d": {
            "label": "El agujero vertebral",
            "explanation": "El agujero es la abertura central, no una saliente dirigida hacia afuera."
          }
        }
      },
      "interaction:rtg-2026:m24:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: La solicitud es de rodilla derecha. En la vista frontal, toca el hueso que queda junto a la rodilla, fuera de la propia articulación.",
        "help": "Recuerda los tres huesos que forman la articulación de la rodilla y elige el que sobra.",
        "feedback": {
          "correct": "Sí: el peroné está al lado de la tibia y no forma la articulación de la rodilla, que reúne fémur, tibia y rótula.",
          "incorrect": "Esa estructura forma parte de la articulación de la rodilla: busca el hueso fino junto a la tibia que queda fuera de ella."
        },
        "prompt": "La solicitud es de rodilla derecha. En la vista frontal, toca el hueso que queda junto a la rodilla, fuera de la propia articulación.",
        "regions": {
          "region:rtg-2026:m24:aula-06:i2:1": "Cóndilo lateral femoral, frente",
          "region:rtg-2026:m24:aula-06:i2:2": "Cabeza del peroné, de frente",
          "region:rtg-2026:m24:aula-06:i2:3": "Cóndilos tibiales, de frente",
          "region:rtg-2026:m24:aula-06:i2:4": "Rótula, vista lateral",
          "region:rtg-2026:m24:aula-06:i2:5": "Tibia, vista lateral"
        }
      },
      "interaction:rtg-2026:m24:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada región de una solicitud simulada con los huesos que reúne.",
        "help": "Dos regiones comparten huesos del pie o la pierna; identifica el hueso propio de una sola.",
        "feedback": {
          "correct": "Relacionaste cada región solicitada con los huesos que incluye.",
          "incorrect": "Revisa cada región: el pie tiene tres grupos, la rodilla tiene la rótula, la pelvis el sacro y el tobillo el astrágalo."
        },
        "prompt": "Relaciona cada región de una solicitud simulada con los huesos que reúne.",
        "pairs": {
          "pair:rtg-2026:m24:aula-06:i3:1": {
            "left": "Pie",
            "right": "Tarsianos, metatarsianos y falanges"
          },
          "pair:rtg-2026:m24:aula-06:i3:2": {
            "left": "Rodilla",
            "right": "Fémur, tibia y rótula"
          },
          "pair:rtg-2026:m24:aula-06:i3:3": {
            "left": "Pelvis",
            "right": "Dos huesos coxales, sacro y cóccix"
          },
          "pair:rtg-2026:m24:aula-06:i3:4": {
            "left": "Tobillo",
            "right": "Astrágalo con la tibia y el peroné"
          }
        }
      },
      "interaction:rtg-2026:m24:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: El Sr. Jorge, paciente simulado, se cayó y tiene dolor intenso en la rodilla derecha. Conduce la conversación con cuidado.",
        "help": "Piensa en qué puedes decidir por tu cuenta cuando un paciente tiene dolor intenso.",
        "feedback": {
          "correct": "Bien manejado: ante dolor intenso no mueves el miembro, describes lo que observas y dejas que el equipo decida.",
          "incorrect": "Repasa la conversación: ante dolor intenso o sospecha de fractura, haz una pausa, informa con objetividad sin diagnosticar y pide apoyo."
        },
        "prompt": "El Sr. Jorge, paciente simulado, se cayó y tiene dolor intenso en la rodilla derecha. Conduce la conversación con cuidado.",
        "name": "Sr. Jorge",
        "turns": {
          "turn:rtg-2026:m24:aula-06:i4:1": {
            "line": "No puedo mover la pierna, me duele demasiado. La solicitud es de rodilla, así que tendrá que doblarla, ¿verdad?",
            "options": {
              "option:rtg-2026:m24:aula-06:i4:1a": {
                "label": "La doblaré muy despacio y usted me avisa cuando le duela.",
                "reply": "Está bien, aunque solo de pensar en doblarla ya me duele."
              },
              "option:rtg-2026:m24:aula-06:i4:1b": {
                "label": "No moveré su pierna. Llamaré a mi supervisora ahora.",
                "reply": "Eso me deja mucho más tranquilo. De acuerdo, esperaré aquí."
              },
              "option:rtg-2026:m24:aula-06:i4:1c": {
                "label": "Intente doblarla usted mismo; si no puede, seguimos así.",
                "reply": "Bueno, puedo intentarlo, aunque no prometo nada."
              }
            }
          },
          "turn:rtg-2026:m24:aula-06:i4:2": {
            "line": "Su supervisora le preguntará qué vio. ¿Qué le va a decir?",
            "options": {
              "option:rtg-2026:m24:aula-06:i4:2a": {
                "label": "Le contaré sus síntomas y lo que veo, sin sacar conclusiones.",
                "reply": "Entendido. Yo también le confirmaré todo lo que le conté."
              },
              "option:rtg-2026:m24:aula-06:i4:2b": {
                "label": "Le diré que es una fractura para que el equipo clínico se prepare.",
                "reply": "¿Una fractura? Oh, no sé si es eso. Solo me duele muchísimo."
              },
              "option:rtg-2026:m24:aula-06:i4:2c": {
                "label": "Le diré que es solo un esguince y que podemos esperar un poco.",
                "reply": "¿Un esguince? Ojalá sea eso, porque este dolor es intenso."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m24:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Duda y Caio repasan qué hacer al recibir solicitudes. Evalúa cada afirmación.",
        "help": "Dos afirmaciones tratan de anatomía y dos de seguridad clínica.",
        "feedback": {
          "correct": "Vinculaste la anatomía de cada región con el hábito de pedir apoyo.",
          "incorrect": "Repasa el concepto: el nombre de la región define los huesos, y ante dolor intenso decide el equipo."
        },
        "prompt": "Duda y Caio repasan qué hacer al recibir solicitudes. Evalúa cada afirmación.",
        "statements": {
          "statement:rtg-2026:m24:aula-06:i5:1": {
            "text": "Una solicitud de pelvis incluye los huesos coxales, el sacro y el cóccix.",
            "explanation": "Verdadero: la pelvis reúne ambos huesos coxales, el sacro y el cóccix."
          },
          "statement:rtg-2026:m24:aula-06:i5:2": {
            "text": "Una solicitud de rodilla no incluye la rótula.",
            "explanation": "Falso: la rótula forma parte de la articulación de la rodilla junto con el fémur y la tibia."
          },
          "statement:rtg-2026:m24:aula-06:i5:3": {
            "text": "Con dolor intenso, describes lo que ves y pides apoyo.",
            "explanation": "Verdadero: ante dolor intenso haces una pausa, describes lo que ves y pides apoyo al equipo."
          },
          "statement:rtg-2026:m24:aula-06:i5:4": {
            "text": "Con dolor intenso, decides por tu cuenta cómo adaptar el posicionamiento.",
            "explanation": "Falso: las adaptaciones se coordinan con el equipo, no las decide un estudiante solo."
          }
        }
      },
      "step:rtg-2026:m24:aula-06:fecho": {
        "kind": "presentation",
        "title": "Ya lees la región solicitada",
        "body": "Ahora sabes que la rodilla reúne el fémur, la tibia y la rótula, que la pelvis incluye los huesos coxales, el sacro y el cóccix, y que ante dolor intenso dejas el miembro inmóvil y pides apoyo.",
        "dialogue": {
          "lines": [
            {
              "text": "Leer la región y saber cuándo detenerse: ambas cosas son parte del trabajo."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m24:aula-01:c1": {
      "prompt": "¿Cuántas falanges hay en total en un pie?",
      "options": {
        "option:rtg-2026:m24:aula-01:c1:a": "Catorce, con dos en el primer dedo del pie",
        "option:rtg-2026:m24:aula-01:c1:b": "Quince, tres en cada uno de los dedos",
        "option:rtg-2026:m24:aula-01:c1:c": "Diez, dos en cada uno de los dedos",
        "option:rtg-2026:m24:aula-01:c1:d": "Dieciséis, cuatro en cada dedo"
      },
      "feedback": {
        "correct": "Sí: dos en el primer dedo del pie y tres en cada uno de los otros cuatro suman catorce.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m24:aula-01:c2": {
      "prompt": "¿Cuál de estos huesos pertenece al grupo de los tarsianos?",
      "options": {
        "option:rtg-2026:m24:aula-01:c2:a": "Falange proximal del primer dedo",
        "option:rtg-2026:m24:aula-01:c2:b": "Primer metatarsiano",
        "option:rtg-2026:m24:aula-01:c2:c": "Navicular",
        "option:rtg-2026:m24:aula-01:c2:d": "Rótula"
      },
      "feedback": {
        "correct": "Sí: el navicular es uno de los siete huesos del tarso y se ubica delante del astrágalo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m24:aula-02:c1": {
      "prompt": "¿Qué hueso se aloja dentro del tendón del cuádriceps en la parte anterior de la rodilla?",
      "options": {
        "option:rtg-2026:m24:aula-02:c1:a": "El peroné, el hueso fino junto a la tibia",
        "option:rtg-2026:m24:aula-02:c1:b": "La rótula, el mayor hueso sesamoideo",
        "option:rtg-2026:m24:aula-02:c1:c": "El astrágalo, el hueso del tobillo en el pie",
        "option:rtg-2026:m24:aula-02:c1:d": "El calcáneo, el hueso del talón en el pie"
      },
      "feedback": {
        "correct": "Sí: la rótula es un hueso sesamoideo incluido dentro del tendón del cuádriceps.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m24:aula-02:c2": {
      "prompt": "¿Contra qué parte de la tibia se apoya la cabeza del peroné?",
      "options": {
        "option:rtg-2026:m24:aula-02:c2:a": "La eminencia intercondílea, en el centro",
        "option:rtg-2026:m24:aula-02:c2:b": "La tuberosidad, en la cara anterior de la tibia",
        "option:rtg-2026:m24:aula-02:c2:c": "El maléolo medial, abajo en el tobillo",
        "option:rtg-2026:m24:aula-02:c2:d": "La cara inferior del cóndilo lateral"
      },
      "feedback": {
        "correct": "Sí: la cabeza del peroné se apoya debajo del cóndilo lateral de la tibia.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m24:aula-03:c1": {
      "prompt": "¿En qué lado del fémur se encuentra el trocánter menor?",
      "options": {
        "option:rtg-2026:m24:aula-03:c1:a": "En el lado lateral, sobre la base del cuello",
        "option:rtg-2026:m24:aula-03:c1:b": "En el lado anterior, abajo junto a la rodilla",
        "option:rtg-2026:m24:aula-03:c1:c": "En el lado medial, justo debajo del cuello",
        "option:rtg-2026:m24:aula-03:c1:d": "Dentro del acetábulo"
      },
      "feedback": {
        "correct": "Sí: el trocánter menor es la prominencia medial más pequeña justo debajo del cuello.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m24:aula-03:c2": {
      "prompt": "¿Cómo se clasifica la articulación de la cadera, con la cabeza femoral alojada en una cavidad profunda?",
      "options": {
        "option:rtg-2026:m24:aula-03:c2:a": "Esferoidea, permite movimiento multiaxial",
        "option:rtg-2026:m24:aula-03:c2:b": "En bisagra, permite movimiento en un solo eje",
        "option:rtg-2026:m24:aula-03:c2:c": "Fibrosa, sin movimiento",
        "option:rtg-2026:m24:aula-03:c2:d": "Cartilaginosa, con movimiento escaso"
      },
      "feedback": {
        "correct": "Sí: la cadera es una articulación esferoidea (bola y cavidad) que se mueve en varios ejes.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m24:aula-04:c1": {
      "prompt": "¿Qué articulación une el sacro con el ilion a cada lado?",
      "options": {
        "option:rtg-2026:m24:aula-04:c1:a": "La sínfisis púbica, adelante",
        "option:rtg-2026:m24:aula-04:c1:b": "La articulación de la cadera, con el fémur",
        "option:rtg-2026:m24:aula-04:c1:c": "La articulación con las costillas",
        "option:rtg-2026:m24:aula-04:c1:d": "La articulación sacroilíaca, casi inmóvil"
      },
      "feedback": {
        "correct": "Sí: la articulación sacroilíaca conecta el sacro con el ilion y se mueve muy poco.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m24:aula-04:c2": {
      "prompt": "¿Qué huesos une la sínfisis púbica?",
      "options": {
        "option:rtg-2026:m24:aula-04:c2:a": "Ambos isquiones, abajo y atrás",
        "option:rtg-2026:m24:aula-04:c2:b": "Ambos pubis, en la parte anterior",
        "option:rtg-2026:m24:aula-04:c2:c": "El sacro y el ilion, por detrás",
        "option:rtg-2026:m24:aula-04:c2:d": "Ambos iliones, en la parte superior"
      },
      "feedback": {
        "correct": "Sí: la sínfisis púbica une ambos pubis por delante en la línea media.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m24:aula-05:c1": {
      "prompt": "Un modelo de vértebra tiene carillas en su cuerpo y en sus apófisis transversas para articular con costillas. ¿De qué región es?",
      "options": {
        "option:rtg-2026:m24:aula-05:c1:a": "Torácica",
        "option:rtg-2026:m24:aula-05:c1:b": "Cervical",
        "option:rtg-2026:m24:aula-05:c1:c": "Lumbar",
        "option:rtg-2026:m24:aula-05:c1:d": "Sacra"
      },
      "feedback": {
        "correct": "Sí: las carillas costales son un rasgo distintivo de las vértebras torácicas.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m24:aula-05:c2": {
      "prompt": "¿Qué estructura recorre el conducto formado por los agujeros vertebrales apilados?",
      "options": {
        "option:rtg-2026:m24:aula-05:c2:a": "El disco intervertebral",
        "option:rtg-2026:m24:aula-05:c2:b": "Una costilla",
        "option:rtg-2026:m24:aula-05:c2:c": "La médula espinal",
        "option:rtg-2026:m24:aula-05:c2:d": "El tendón del cuádriceps"
      },
      "feedback": {
        "correct": "Sí: el conducto formado por los agujeros apilados aloja la médula espinal.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m24:aula-06:c1": {
      "prompt": "Una solicitud simulada es de pie. ¿Qué grupo de huesos forma la parte posterior del pie?",
      "options": {
        "option:rtg-2026:m24:aula-06:c1:a": "Los metatarsianos",
        "option:rtg-2026:m24:aula-06:c1:b": "Los tarsianos",
        "option:rtg-2026:m24:aula-06:c1:c": "Las falanges",
        "option:rtg-2026:m24:aula-06:c1:d": "Los cóndilos"
      },
      "feedback": {
        "correct": "Sí: los siete tarsianos se ubican atrás, desde el talón hasta el tobillo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m24:aula-06:c2": {
      "prompt": "Además de ambos huesos coxales, ¿qué otros huesos pertenecen a la pelvis?",
      "options": {
        "option:rtg-2026:m24:aula-06:c2:a": "Ambos fémures",
        "option:rtg-2026:m24:aula-06:c2:b": "Todas las vértebras lumbares",
        "option:rtg-2026:m24:aula-06:c2:c": "Ambas rótulas",
        "option:rtg-2026:m24:aula-06:c2:d": "El sacro y el cóccix"
      },
      "feedback": {
        "correct": "Sí: el sacro y el cóccix, junto con ambos huesos coxales, forman la pelvis.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m24:aula-01": {
      "hook": "Completa la frase: en el medio del pie están los huesos numerados del 1 al 5, los...",
      "guided": {
        "prompt": "¿Qué grupo de huesos forma la parte media del pie, numerados del 1 al 5 desde el lado medial?",
        "options": {
          "option:rtg-2026:m24:aula-01:rg:a": "Tarsianos",
          "option:rtg-2026:m24:aula-01:rg:b": "Falanges",
          "option:rtg-2026:m24:aula-01:rg:c": "Cuneiformes",
          "option:rtg-2026:m24:aula-01:rg:d": "Metatarsianos"
        },
        "feedback": {
          "correct": "Sí: hay cinco metatarsianos, numerados desde el lado medial.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En un diagrama de práctica, Caio señala el hueso grande del talón. ¿Qué hueso es?",
        "options": {
          "option:rtg-2026:m24:aula-01:rt:a": "El calcáneo",
          "option:rtg-2026:m24:aula-01:rt:b": "El astrágalo",
          "option:rtg-2026:m24:aula-01:rt:c": "El navicular",
          "option:rtg-2026:m24:aula-01:rt:d": "El cuboides"
        },
        "feedback": {
          "correct": "Sí: el calcáneo es el hueso del talón y el hueso más grande del pie.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m24:aula-02": {
      "hook": "Completa la frase: el fémur distal termina en dos cóndilos, el medial y el...",
      "guided": {
        "prompt": "¿Cómo se llaman los dos cóndilos del fémur?",
        "options": {
          "option:rtg-2026:m24:aula-02:rg:a": "Medial y lateral",
          "option:rtg-2026:m24:aula-02:rg:b": "Anterior y posterior",
          "option:rtg-2026:m24:aula-02:rg:c": "Proximal y distal",
          "option:rtg-2026:m24:aula-02:rg:d": "Superior e inferior"
        },
        "feedback": {
          "correct": "Sí: un cóndilo está en el lado medial y el otro en el lado lateral.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En un modelo de pierna, Duda señala el relieve en la parte anterior de la tibia justo debajo de la rodilla, donde se fija el tendón rotuliano. ¿Qué referencia es?",
        "options": {
          "option:rtg-2026:m24:aula-02:rt:a": "La cabeza del peroné",
          "option:rtg-2026:m24:aula-02:rt:b": "La eminencia intercondílea",
          "option:rtg-2026:m24:aula-02:rt:c": "La tuberosidad tibial",
          "option:rtg-2026:m24:aula-02:rt:d": "El cóndilo lateral del fémur"
        },
        "feedback": {
          "correct": "Sí: el tendón rotuliano se inserta en la tuberosidad tibial.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m24:aula-03": {
      "hook": "Completa la frase: la prominencia grande en el lado lateral del fémur es el...",
      "guided": {
        "prompt": "¿Qué trocánter se encuentra en el lado lateral del fémur, sobre la base del cuello?",
        "options": {
          "option:rtg-2026:m24:aula-03:rg:a": "Ninguno: ambos están en el lado medial",
          "option:rtg-2026:m24:aula-03:rg:b": "El trocánter mayor",
          "option:rtg-2026:m24:aula-03:rg:c": "El trocánter menor",
          "option:rtg-2026:m24:aula-03:rg:d": "La tuberosidad tibial"
        },
        "feedback": {
          "correct": "Sí: el trocánter mayor es la prominencia lateral situada sobre la base del cuello.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En un modelo, Duda señala la parte redonda del fémur alojada dentro del hueso coxal. ¿Qué parte es?",
        "options": {
          "option:rtg-2026:m24:aula-03:rt:a": "El trocánter mayor",
          "option:rtg-2026:m24:aula-03:rt:b": "El cuello femoral",
          "option:rtg-2026:m24:aula-03:rt:c": "La diáfisis femoral",
          "option:rtg-2026:m24:aula-03:rt:d": "La cabeza femoral"
        },
        "feedback": {
          "correct": "Sí: la cabeza femoral es la parte redonda que encaja en el acetábulo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m24:aula-04": {
      "hook": "Completa la frase: cada hueso coxal se compone de isquion, pubis y...",
      "guided": {
        "prompt": "¿Qué parte del hueso coxal es ancha y con forma de abanico en la parte superior?",
        "options": {
          "option:rtg-2026:m24:aula-04:rg:a": "El pubis",
          "option:rtg-2026:m24:aula-04:rg:b": "El isquion",
          "option:rtg-2026:m24:aula-04:rg:c": "El ilion",
          "option:rtg-2026:m24:aula-04:rg:d": "El sacro"
        },
        "feedback": {
          "correct": "Sí: el ilion es la parte superior ancha en forma de abanico del hueso coxal.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En un modelo, Duda gira la pelvis y señala la parte inferior posterior que sostiene el cuerpo al sentarse. ¿Qué parte es?",
        "options": {
          "option:rtg-2026:m24:aula-04:rt:a": "El isquion",
          "option:rtg-2026:m24:aula-04:rt:b": "El pubis",
          "option:rtg-2026:m24:aula-04:rt:c": "El ilion",
          "option:rtg-2026:m24:aula-04:rt:d": "El hueso sacro"
        },
        "feedback": {
          "correct": "Sí: el isquion es la parte inferior y posterior que soporta el peso al sentarse.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m24:aula-05": {
      "hook": "Completa la frase: el bloque anterior de una vértebra que soporta el peso es el...",
      "guided": {
        "prompt": "¿Qué parte de una vértebra está adelante y soporta el peso?",
        "options": {
          "option:rtg-2026:m24:aula-05:rg:a": "La apófisis espinosa",
          "option:rtg-2026:m24:aula-05:rg:b": "El agujero vertebral",
          "option:rtg-2026:m24:aula-05:rg:c": "La apófisis transversa",
          "option:rtg-2026:m24:aula-05:rg:d": "El cuerpo vertebral"
        },
        "feedback": {
          "correct": "Sí: el cuerpo vertebral está adelante y soporta el peso.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En el banco, Duda sostiene una vértebra con cuerpo masivo, sin carillas costales y sin agujero transverso. ¿De qué región es más probable que sea?",
        "options": {
          "option:rtg-2026:m24:aula-05:rt:a": "Cervical",
          "option:rtg-2026:m24:aula-05:rt:b": "Lumbar",
          "option:rtg-2026:m24:aula-05:rt:c": "Torácica",
          "option:rtg-2026:m24:aula-05:rt:d": "Cóccix"
        },
        "feedback": {
          "correct": "Sí: un cuerpo voluminoso sin carillas costales ni agujero transverso indica una vértebra lumbar.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m24:aula-06": {
      "hook": "Completa la frase: cuando un paciente tiene dolor intenso, hago una pausa, describo lo que veo y...",
      "guided": {
        "prompt": "Después de detenerte y describir lo que ves en un paciente con dolor intenso, ¿qué haces luego?",
        "options": {
          "option:rtg-2026:m24:aula-06:rg:a": "Pido apoyo al equipo",
          "option:rtg-2026:m24:aula-06:rg:b": "Muevo el miembro despacio",
          "option:rtg-2026:m24:aula-06:rg:c": "Elijo una adaptación solo",
          "option:rtg-2026:m24:aula-06:rg:d": "Despacho al paciente sin imágenes"
        },
        "feedback": {
          "correct": "Sí: tras detenerte y describir lo que observas, pides apoyo y dejas que el equipo decida.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "La Sra. Marta, paciente simulada, tiene una solicitud de tobillo. ¿Qué huesos reúne esa región?",
        "options": {
          "option:rtg-2026:m24:aula-06:rt:a": "La rótula y la eminencia intercondílea",
          "option:rtg-2026:m24:aula-06:rt:b": "El sacro y ambos huesos coxales",
          "option:rtg-2026:m24:aula-06:rt:c": "El astrágalo, la tibia y el peroné",
          "option:rtg-2026:m24:aula-06:rt:d": "Los metatarsianos y las falanges"
        },
        "feedback": {
          "correct": "Sí: el tobillo reúne el astrágalo y los extremos distales de la tibia y el peroné.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
