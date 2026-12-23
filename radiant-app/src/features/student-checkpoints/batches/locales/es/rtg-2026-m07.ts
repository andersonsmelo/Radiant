// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M07_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m07",
  "unitId": "unit:rtg-2026:m07",
  "contentVersion": "rtg-2026-m07-v1",
  "locale": "es",
  "materialSha256": "38eb388234fd98579b8f14bec88ec3f4a205410802ec23f129073a48a1831ca1",
  "presentation": {
    "title": "Posicionamiento musculoesquelético",
    "description": "Conecta los reparos óseos de miembros, cinturas y columna vertebral con proyecciones introductorias, criterios de alineación y cobertura y adaptaciones seguras ante limitaciones del paciente.",
    "unitTitle": "Posicionamiento musculoesquelético",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Posicionamiento musculoesquelético."
    }
  },
  "activities": {
    "activity:rtg-2026:m07:aula-01": {
      "step:rtg-2026:m07:aula-01:abertura": {
        "kind": "presentation",
        "title": "Miembro superior",
        "body": "Relaciona referencias óseas del miembro superior con tres proyecciones introductorias.",
        "dialogue": {
          "setting": "Sala de radiografía del laboratorio de simulación",
          "lines": [
            {
              "text": "PA de mano, lateral de muñeca, lateral de codo. Todo me suena a \"brazo sobre la mesa\". ¿Cómo sé si cada imagen salió bien?"
            },
            {
              "text": "En la sala de imagen ubicamos el hueso antes de tocar los controles. Cada proyección muestra una referencia de un modo preciso."
            },
            {
              "text": "Armemos el mapa. ¿Qué hueso está del lado del pulgar y qué debe mostrar cada proyección?"
            }
          ]
        }
      },
      "step:rtg-2026:m07:aula-01:conceito": {
        "kind": "presentation",
        "title": "Las referencias guían la proyección",
        "body": "En posición anatómica, el radio es lateral (del lado del pulgar) y el cúbito es medial. El olécranon, parte del cúbito, forma la punta del codo. La muñeca tiene ocho huesos del carpo en dos filas, y la mano suma cinco metacarpianos y 14 falanges. En la proyección PA de mano de referencia, la palma apoya en el receptor de imagen, los dedos quedan separados por igual y la cobertura va desde las puntas de los dedos hasta la muñeca. La lateral de muñeca superpone radio y cúbito. La lateral de codo muestra el olécranon de perfil con unos 90° de flexión. Sigue los protocolos locales en práctica.",
        "keyPoints": [
          "El radio está del lado del pulgar; el cúbito, del lado del meñique.",
          "Cada proyección tiene criterios de imagen específicos.",
          "Dos proyecciones a 90° muestran detalles ocultos en una sola."
        ]
      },
      "interaction:rtg-2026:m07:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Describes el antebrazo de un compañero en posición anatómica. ¿Hacia dónde miran sus palmas?",
        "help": "Imagina a una persona de pie en posición anatómica antes de mover los antebrazos.",
        "feedback": {
          "correct": "Con las palmas hacia adelante, el pulgar queda lateral, del mismo lado que el radio.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Describes el antebrazo de un compañero en posición anatómica. ¿Hacia dónde miran sus palmas?",
        "options": {
          "option:rtg-2026:m07:aula-01:i1:a": {
            "label": "Hacia atrás, con los pulgares hacia el cuerpo",
            "explanation": "Con las palmas hacia atrás, los pulgares giran hacia adentro. Repasa la posición anatómica."
          },
          "option:rtg-2026:m07:aula-01:i1:b": {
            "label": "Hacia adelante, con los pulgares apuntando hacia afuera",
            "explanation": "Con las palmas hacia adelante, el pulgar queda lateral, del mismo lado que el radio."
          },
          "option:rtg-2026:m07:aula-01:i1:c": {
            "label": "Hacia los muslos, con los pulgares hacia adelante",
            "explanation": "Esa es una postura cotidiana de descanso. Piensa en la posición de referencia en anatomía."
          },
          "option:rtg-2026:m07:aula-01:i1:d": {
            "label": "Hacia arriba, con los codos flexionados a 90°",
            "explanation": "Flexionar los codos cambia la posición de todo el miembro. Imagina los brazos extendidos a los lados."
          }
        }
      },
      "interaction:rtg-2026:m07:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada referencia ósea con su ubicación en el miembro superior.",
        "help": "Proximal está más cerca del hombro; distal, más cerca de la mano.",
        "feedback": {
          "correct": "Estas cuatro referencias te orientan desde el hombro hasta la muñeca antes de elegir la proyección.",
          "incorrect": "Separa primero las referencias del húmero y del antebrazo; luego decide cuál es proximal y cuál distal."
        },
        "prompt": "Relaciona cada referencia ósea con su ubicación en el miembro superior.",
        "pairs": {
          "pair:rtg-2026:m07:aula-01:i2:1": {
            "left": "Olécranon",
            "right": "Cúbito proximal en la punta del codo"
          },
          "pair:rtg-2026:m07:aula-01:i2:2": {
            "left": "Apófisis estiloides del radio",
            "right": "Antebrazo distal del lado del pulgar"
          },
          "pair:rtg-2026:m07:aula-01:i2:3": {
            "left": "Epicóndilo medial",
            "right": "Húmero distal en la cara interna"
          },
          "pair:rtg-2026:m07:aula-01:i2:4": {
            "left": "Tubérculo mayor",
            "right": "Húmero proximal en la cara lateral"
          }
        }
      },
      "interaction:rtg-2026:m07:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los huesos del miembro superior de proximal a distal.",
        "help": "Los huesos del carpo se ubican entre el antebrazo y la palma.",
        "feedback": {
          "correct": "Brazo, antebrazo, muñeca, palma y dedos. Sigue ese mismo orden al verificar la cobertura de la imagen.",
          "incorrect": "Empieza por el hueso que articula con la escápula y avanza hacia las puntas de los dedos."
        },
        "prompt": "Ordena los huesos del miembro superior de proximal a distal.",
        "items": {
          "item:rtg-2026:m07:aula-01:i3:4": "Metacarpianos",
          "item:rtg-2026:m07:aula-01:i3:1": "Húmero",
          "item:rtg-2026:m07:aula-01:i3:5": "Falanges",
          "item:rtg-2026:m07:aula-01:i3:2": "Radio y cúbito",
          "item:rtg-2026:m07:aula-01:i3:3": "Huesos del carpo"
        }
      },
      "interaction:rtg-2026:m07:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué criterio de referencia incumplió esta imagen?",
        "help": "Compara la anatomía que debe incluir la proyección con el borde del campo.",
        "feedback": {
          "correct": "La cobertura debe ir desde las puntas de los dedos hasta la muñeca, y aquí acaba en los metacarpianos. Describe lo faltante a tu supervisora.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué criterio de referencia incumplió esta imagen?",
        "context": "La Profa. Lia describe una proyección PA de mano de un maniquí de posicionamiento. Los dedos están separados por igual y sin rotación, pero el campo termina a mitad de los metacarpianos y deja fuera la muñeca.",
        "options": {
          "option:rtg-2026:m07:aula-01:i4:a": {
            "label": "Dedos separados por igual sin superposición",
            "explanation": "Los dedos aparecen separados por igual y sin rotación. Observa dónde termina el campo."
          },
          "option:rtg-2026:m07:aula-01:i4:b": {
            "label": "Palma apoyada contra el receptor de imagen",
            "explanation": "La proyección PA de referencia parte con la palma sobre el receptor. Fíjate qué falta en el campo."
          },
          "option:rtg-2026:m07:aula-01:i4:c": {
            "label": "Olécranon visible de perfil",
            "explanation": "El olécranon corresponde a los criterios de codo lateral. Piensa qué debe incluir la PA de mano."
          },
          "option:rtg-2026:m07:aula-01:i4:d": {
            "label": "Cobertura proximal hasta incluir la muñeca",
            "explanation": "La cobertura debe ir desde las puntas de los dedos hasta la muñeca, y aquí acaba en los metacarpianos. Describe lo faltante a tu supervisora."
          }
        }
      },
      "interaction:rtg-2026:m07:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Una proyección lateral de muñeca muestra el radio y el cúbito claramente separados. ¿Qué indica eso sobre el posicionamiento?",
        "help": "Imagina dos huesos paralelos y piensa cómo se ven mirados exactamente de costado.",
        "feedback": {
          "correct": "En la lateral de muñeca de referencia, radio y cúbito aparecen superpuestos. Verlos separados indica que no hubo lateral verdadera.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Una proyección lateral de muñeca muestra el radio y el cúbito claramente separados. ¿Qué indica eso sobre el posicionamiento?",
        "options": {
          "option:rtg-2026:m07:aula-01:i5:a": {
            "label": "El antebrazo no estaba en posición lateral verdadera",
            "explanation": "En la lateral de muñeca de referencia, radio y cúbito aparecen superpuestos. Verlos separados indica que no hubo lateral verdadera."
          },
          "option:rtg-2026:m07:aula-01:i5:b": {
            "label": "La cobertura distal dejó fuera los dedos",
            "explanation": "La cobertura indica dónde acaba el campo. La alineación se evalúa observando cómo se superponen los huesos."
          },
          "option:rtg-2026:m07:aula-01:i5:c": {
            "label": "El marcador de lado se colocó en el lado equivocado",
            "explanation": "El marcador identifica el lado del cuerpo y no altera la relación entre radio y cúbito."
          },
          "option:rtg-2026:m07:aula-01:i5:d": {
            "label": "El codo estaba flexionado a unos 90°",
            "explanation": "Flexionar el codo unos 90° forma parte de la posición descrita. Revisa la superposición esperada."
          }
        }
      },
      "step:rtg-2026:m07:aula-01:fecho": {
        "kind": "presentation",
        "title": "De las referencias a las proyecciones",
        "body": "Ubicas radio, cúbito, olécranon y huesos del carpo, y describes qué deben mostrar la PA de mano, la lateral de muñeca y la lateral de codo. Si falla un criterio, describe lo observado a tu supervisora.",
        "dialogue": {
          "lines": [
            {
              "text": "Di qué debe mostrar la proyección antes de mirar. Así tendrás un criterio concreto para comprobar."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m07:aula-02": {
      "step:rtg-2026:m07:aula-02:abertura": {
        "kind": "presentation",
        "title": "Cintura escapular y articulaciones",
        "body": "Compara alineación y cobertura en dos proyecciones de hombro descritas con palabras.",
        "dialogue": {
          "setting": "Aula contigua al servicio de imagen",
          "lines": [
            {
              "text": "La clavícula y la escápula unen el miembro superior al tronco. ¿Cuántas articulaciones cuentan desde el esternón hasta el húmero?"
            },
            {
              "text": "Yo solo recordaba la del hombro. ¿También hay una en medio del pecho y otra en la punta del hombro?"
            },
            {
              "text": "Tres, entonces. ¿La AP de hombro debe mostrarlas todas o solo la articulación con el húmero?"
            }
          ]
        }
      },
      "step:rtg-2026:m07:aula-02:conceito": {
        "kind": "presentation",
        "title": "Tres articulaciones y dos proyecciones",
        "body": "La cintura escapular incluye la clavícula y la escápula. La clavícula articula con el manubrio en la articulación esternoclavicular y con el acromion en la acromioclavicular. La cabeza humeral encaja en la cavidad glenoidea en la articulación glenohumeral. La proyección AP de hombro de referencia abarca toda la clavícula, la escápula y el tercio proximal del húmero, con ligera superposición de la cabeza humeral y la glenoide. La proyección en Y escapular muestra la escápula de perfil: el cuerpo forma el tallo y el acromion y la apófisis coracoides forman los brazos. Con alineación normal, la cabeza humeral se superpone al centro de la Y.",
        "keyPoints": [
          "Las tres articulaciones son esternoclavicular, acromioclavicular y glenohumeral.",
          "Revisa cobertura en la AP; la proyección en Y escapular muestra la escápula de perfil.",
          "Ambas proyecciones se complementan en ángulos rectos."
        ]
      },
      "interaction:rtg-2026:m07:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Ya tienes una proyección PA de muñeca. ¿Por qué la referencia solicita también una proyección lateral?",
        "help": "Piensa qué te pierdes al mirar un objeto solo desde un lado.",
        "feedback": {
          "correct": "Las proyecciones ortogonales muestran la región en dos planos; una revela estructuras ocultas en la otra.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Ya tienes una proyección PA de muñeca. ¿Por qué la referencia solicita también una proyección lateral?",
        "options": {
          "option:rtg-2026:m07:aula-02:i1:a": {
            "label": "Para aumentar el contraste entre los huesos del carpo",
            "explanation": "La técnica y el procesamiento afectan el contraste. Piensa qué aporta otro ángulo de proyección."
          },
          "option:rtg-2026:m07:aula-02:i1:b": {
            "label": "Para evitar usar marcador de lado",
            "explanation": "El marcador de lado sigue siendo necesario en cada proyección. Piensa qué añade otro ángulo."
          },
          "option:rtg-2026:m07:aula-02:i1:c": {
            "label": "Para ver la región a 90° respecto a la primera",
            "explanation": "Las proyecciones ortogonales muestran la región en dos planos; una revela estructuras ocultas en la otra."
          },
          "option:rtg-2026:m07:aula-02:i1:d": {
            "label": "Para reducir a la mitad el tiempo del examen",
            "explanation": "Una segunda proyección añade tiempo; su beneficio es la información de un segundo plano."
          }
        }
      },
      "interaction:rtg-2026:m07:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena las estructuras desde el centro del tórax hacia el brazo.",
        "help": "El nombre de cada articulación indica qué estructuras se unen allí.",
        "feedback": {
          "correct": "Ese es el recorrido de medial a lateral. La esternoclavicular es la única unión ósea directa de la cintura escapular con el esqueleto axial.",
          "incorrect": "Empieza en el hueso central del pecho; la clavícula queda entre dos articulaciones."
        },
        "prompt": "Ordena las estructuras desde el centro del tórax hacia el brazo.",
        "items": {
          "item:rtg-2026:m07:aula-02:i2:2": "Articulación esternoclavicular",
          "item:rtg-2026:m07:aula-02:i2:3": "Clavícula",
          "item:rtg-2026:m07:aula-02:i2:4": "Articulación acromioclavicular",
          "item:rtg-2026:m07:aula-02:i2:1": "Manubrio del esternón",
          "item:rtg-2026:m07:aula-02:i2:5": "Acromion de la escápula"
        }
      },
      "interaction:rtg-2026:m07:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada estructura de la escápula o la clavícula con su descripción.",
        "help": "Asocia glenoidea con cavidad articular y esternal con esternón.",
        "feedback": {
          "correct": "El acromion y la apófisis coracoides forman los dos brazos de la Y cuando se ve la escápula de perfil.",
          "incorrect": "Identifica qué estructura articula con la clavícula, cuál recibe el húmero y cuál tiene forma de gancho."
        },
        "prompt": "Relaciona cada estructura de la escápula o la clavícula con su descripción.",
        "pairs": {
          "pair:rtg-2026:m07:aula-02:i3:1": {
            "left": "Acromion",
            "right": "Punta ósea del hombro que articula con la clavícula"
          },
          "pair:rtg-2026:m07:aula-02:i3:2": {
            "left": "Apófisis coracoides",
            "right": "Proyección en gancho en el borde superior de la escápula"
          },
          "pair:rtg-2026:m07:aula-02:i3:3": {
            "left": "Cavidad glenoidea",
            "right": "Cavidad poco profunda para la cabeza humeral"
          },
          "pair:rtg-2026:m07:aula-02:i3:4": {
            "left": "Extremo esternal",
            "right": "Punta medial de la clavícula junto al manubrio"
          }
        }
      },
      "interaction:rtg-2026:m07:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: Al compararlas con la referencia, ¿qué informas a tu supervisora?",
        "help": "Enumera lo que incluye la AP de hombro de referencia y compruébalo en ambas descripciones.",
        "feedback": {
          "correct": "La referencia incluye toda la clavícula hasta la articulación esternoclavicular. Describe lo que falta para que tu supervisora decida.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Al compararlas con la referencia, ¿qué informas a tu supervisora?",
        "context": "Caio describe dos proyecciones AP simuladas de hombro. La imagen 1 muestra toda la clavícula, la escápula y el tercio proximal del húmero. La imagen 2 empieza en la mitad lateral de la clavícula y deja fuera la articulación esternoclavicular.",
        "options": {
          "option:rtg-2026:m07:aula-02:i4:a": {
            "label": "La imagen 2 tiene cobertura medial incompleta",
            "explanation": "La referencia incluye toda la clavícula hasta la articulación esternoclavicular. Describe lo que falta para que tu supervisora decida."
          },
          "option:rtg-2026:m07:aula-02:i4:b": {
            "label": "La imagen 1 se extiende demasiado hacia abajo",
            "explanation": "El tercio proximal del húmero forma parte del campo esperado. Compara la imagen 2 con la referencia."
          },
          "option:rtg-2026:m07:aula-02:i4:c": {
            "label": "Ambas imágenes cumplen el requisito de cobertura",
            "explanation": "La imagen 2 corta la parte medial de la clavícula. Revisa qué estructuras incluye la AP de hombro."
          },
          "option:rtg-2026:m07:aula-02:i4:d": {
            "label": "Ambas imágenes están rotadas al lado equivocado",
            "explanation": "Las descripciones señalan dónde terminan los campos; el criterio evaluado aquí es la cobertura."
          }
        }
      },
      "interaction:rtg-2026:m07:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En una proyección en Y escapular descrita en clase, la cabeza humeral aparece por delante del cuerpo escapular, fuera del centro de la Y. ¿Qué debes hacer como estudiante?",
        "help": "Describe lo que ves antes de que alguien interprete qué significa.",
        "feedback": {
          "correct": "Informa que la cabeza humeral no se superpone al centro de la Y. El equipo responsable gestiona la interpretación y el paso siguiente.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En una proyección en Y escapular descrita en clase, la cabeza humeral aparece por delante del cuerpo escapular, fuera del centro de la Y. ¿Qué debes hacer como estudiante?",
        "options": {
          "option:rtg-2026:m07:aula-02:i5:a": {
            "label": "Registrar un diagnóstico de luxación",
            "explanation": "Nombrar la lesión es diagnosticar, algo fuera del papel del estudiante y del profesional de imagen. Limítate a describir la imagen."
          },
          "option:rtg-2026:m07:aula-02:i5:b": {
            "label": "Repetir la proyección hasta centrar la cabeza",
            "explanation": "Repetir añade exposición y esa posición puede no deberse a error técnico; consulta primero a tu supervisora."
          },
          "option:rtg-2026:m07:aula-02:i5:c": {
            "label": "Ignorarlo porque la Y solo evalúa la clavícula",
            "explanation": "La proyección en Y muestra la escápula de perfil y la posición de la cabeza humeral respecto a ella."
          },
          "option:rtg-2026:m07:aula-02:i5:d": {
            "label": "Describir la alineación y avisar a tu supervisora",
            "explanation": "Informa que la cabeza humeral no se superpone al centro de la Y. El equipo responsable gestiona la interpretación y el paso siguiente."
          }
        }
      },
      "step:rtg-2026:m07:aula-02:fecho": {
        "kind": "presentation",
        "title": "Compara las proyecciones antes de concluir",
        "body": "Identificas las tres articulaciones de la cintura escapular, verificas la cobertura en la AP de hombro y compruebas si la cabeza humeral coincide con el centro de la Y. Si la alineación difiere, descríbela y avisa a tu supervisora.",
        "dialogue": {
          "lines": [
            {
              "text": "Comprueba si la proyección muestra lo esperado. Quien emite el informe decide qué significa."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m07:aula-03": {
      "step:rtg-2026:m07:aula-03:abertura": {
        "kind": "presentation",
        "title": "Miembro inferior",
        "body": "Localiza referencias del miembro inferior y verifica la orientación en descripciones de rodilla y tobillo.",
        "dialogue": {
          "setting": "Sala de radiografía del laboratorio de simulación",
          "lines": [
            {
              "text": "Me torcí el pie al bajar del autobús. Me duele justo aquí, en este bulto óseo de la parte externa del tobillo.",
              "name": "Sr. Jorge"
            },
            {
              "text": "Ese bulto tiene nombre. Saber a qué hueso pertenece te ayuda a orientar la imagen."
            },
            {
              "text": "¿Tibia o peroné? ¿Cómo te ayuda esa referencia a distinguir el lado medial del lateral?"
            }
          ]
        }
      },
      "step:rtg-2026:m07:aula-03:conceito": {
        "kind": "presentation",
        "title": "Usa referencias mediales y laterales",
        "body": "El fémur presenta un trocánter mayor lateral y termina en dos cóndilos. La rótula articula solo con el fémur. La tibia es medial y soporta el peso; el peroné es delgado y lateral. La tibia forma el maléolo medial y el peroné el maléolo lateral; entre ambos encaja el astrágalo. En la proyección AP de rodilla de referencia, los cóndilos son simétricos y la rótula se superpone al fémur distal. La lateral de rodilla usa unos 30° de flexión y superpone los cóndilos femorales. La proyección AP de mortaja del tobillo rota 15° a 20° medialmente desde la cadera y muestra un espacio articular uniforme.",
        "keyPoints": [
          "La tibia y su maléolo son mediales; el peroné y su maléolo son laterales.",
          "Los cóndilos femorales se superponen en la proyección lateral de rodilla.",
          "En la mortaja del tobillo, busca espacio articular uniforme y maléolos de perfil."
        ]
      },
      "interaction:rtg-2026:m07:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: La referencia usa dos proyecciones a 90° para evaluar una articulación. ¿Qué par cumple esa función en el hombro?",
        "help": "Busca dos proyecciones de la misma región, una de frente y otra de lado.",
        "feedback": {
          "correct": "La proyección en Y escapular muestra la escápula de perfil y complementa en ángulo recto la AP de hombro.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "La referencia usa dos proyecciones a 90° para evaluar una articulación. ¿Qué par cumple esa función en el hombro?",
        "options": {
          "option:rtg-2026:m07:aula-03:i1:a": {
            "label": "AP de hombro y proyección en Y escapular",
            "explanation": "La proyección en Y escapular muestra la escápula de perfil y complementa en ángulo recto la AP de hombro."
          },
          "option:rtg-2026:m07:aula-03:i1:b": {
            "label": "AP de hombro y AP de clavícula",
            "explanation": "Ambas proyecciones son frontales. Piensa qué añade una proyección a 90°."
          },
          "option:rtg-2026:m07:aula-03:i1:c": {
            "label": "Dos proyecciones en Y escapular seguidas",
            "explanation": "Repetir la misma proyección no añade un segundo plano. Compara lo que muestran la AP y la Y."
          },
          "option:rtg-2026:m07:aula-03:i1:d": {
            "label": "PA de mano y lateral de muñeca",
            "explanation": "Esas imágenes muestran la mano y la muñeca. Busca el par correspondiente al hombro."
          }
        }
      },
      "interaction:rtg-2026:m07:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada proyección con el criterio de imagen de la referencia.",
        "help": "La superposición completa de estructuras pares suele indicar una proyección de costado.",
        "feedback": {
          "correct": "Cada criterio emplea referencias que ya ubicas: cóndilos, rótula, maléolos y falanges.",
          "incorrect": "Para cada criterio, pregúntate si se mira de frente o de lado y qué articulación evalúas."
        },
        "prompt": "Relaciona cada proyección con el criterio de imagen de la referencia.",
        "pairs": {
          "pair:rtg-2026:m07:aula-03:i2:1": {
            "left": "AP de rodilla",
            "right": "Cóndilos simétricos y rótula sobre el fémur distal"
          },
          "pair:rtg-2026:m07:aula-03:i2:2": {
            "left": "Lateral de rodilla",
            "right": "Cóndilos femorales superpuestos"
          },
          "pair:rtg-2026:m07:aula-03:i2:3": {
            "left": "AP de mortaja del tobillo",
            "right": "Espacio articular uniforme y maléolos de perfil"
          },
          "pair:rtg-2026:m07:aula-03:i2:4": {
            "left": "PA de mano",
            "right": "Dedos separados por igual sin rotación"
          }
        }
      },
      "interaction:rtg-2026:m07:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena estas referencias del miembro inferior de proximal a distal.",
        "help": "Proximal está más cerca de la cadera; distal, más cerca de los dedos del pie.",
        "feedback": {
          "correct": "Cadera, rodilla, pierna, tobillo y pie. Usa estas referencias para verificar la cobertura.",
          "incorrect": "La tuberosidad tibial está en la parte superior de la tibia y el maléolo en la inferior."
        },
        "prompt": "Ordena estas referencias del miembro inferior de proximal a distal.",
        "items": {
          "item:rtg-2026:m07:aula-03:i3:4": "Maléolo medial",
          "item:rtg-2026:m07:aula-03:i3:1": "Trocánter mayor del fémur",
          "item:rtg-2026:m07:aula-03:i3:3": "Tuberosidad tibial",
          "item:rtg-2026:m07:aula-03:i3:2": "Cóndilos femorales",
          "item:rtg-2026:m07:aula-03:i3:5": "Metatarsianos"
        }
      },
      "interaction:rtg-2026:m07:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cómo identificas el lado lateral del tobillo en la descripción?",
        "help": "¿Cuál de los dos huesos de la pierna es medial y cuál es lateral?",
        "feedback": {
          "correct": "El peroné es lateral y termina en el maléolo lateral. Si el marcador o la solicitud discrepan, haz una pausa y pide apoyo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo identificas el lado lateral del tobillo en la descripción?",
        "context": "La solicitud simulada del Sr. Jorge pide radiografías de tobillo. En la descripción de la proyección AP de Caio, un hueso de la pierna es delgado y el otro es ancho y soporta el peso. Duda quiere identificar el lado lateral.",
        "options": {
          "option:rtg-2026:m07:aula-03:i4:a": {
            "label": "El lado del hueso más ancho, la tibia",
            "explanation": "La tibia es más ancha y ocupa el lado medial de la pierna. Repasa la posición de ambos huesos."
          },
          "option:rtg-2026:m07:aula-03:i4:b": {
            "label": "El lado donde el campo colimado es más ancho",
            "explanation": "El ancho del campo depende de la colimación. Usa los huesos para orientar la imagen."
          },
          "option:rtg-2026:m07:aula-03:i4:c": {
            "label": "El lado del hueso delgado, el peroné",
            "explanation": "El peroné es lateral y termina en el maléolo lateral. Si el marcador o la solicitud discrepan, haz una pausa y pide apoyo."
          },
          "option:rtg-2026:m07:aula-03:i4:d": {
            "label": "Siempre es el lado izquierdo de la pantalla",
            "explanation": "La orientación en pantalla puede variar. Usa la anatomía junto con el marcador de lado."
          }
        }
      },
      "interaction:rtg-2026:m07:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Una proyección lateral de rodilla muestra los cóndilos femorales separados, uno delante del otro. ¿Qué sugiere esto?",
        "help": "Recuerda cómo se ven el radio y el cúbito en una lateral verdadera de muñeca.",
        "feedback": {
          "correct": "Los cóndilos femorales deben superponerse en la lateral. Verlos separados indica rotación; descríbelo a tu supervisora.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Una proyección lateral de rodilla muestra los cóndilos femorales separados, uno delante del otro. ¿Qué sugiere esto?",
        "options": {
          "option:rtg-2026:m07:aula-03:i5:a": {
            "label": "El borde superior del campo corta el fémur distal",
            "explanation": "La cobertura señala dónde termina el campo; la separación de cóndilos indica alineación."
          },
          "option:rtg-2026:m07:aula-03:i5:b": {
            "label": "La rodilla no está en posición lateral verdadera",
            "explanation": "Los cóndilos femorales deben superponerse en la lateral. Verlos separados indica rotación; descríbelo a tu supervisora."
          },
          "option:rtg-2026:m07:aula-03:i5:c": {
            "label": "La rótula se confundió con el peroné",
            "explanation": "La rótula va delante del fémur y el peroné junto a la tibia; ninguna explica cóndilos separados."
          },
          "option:rtg-2026:m07:aula-03:i5:d": {
            "label": "La tibia y el peroné intercambiaron de lado",
            "explanation": "La tibia sigue siendo medial y el peroné lateral. Repasa cómo deben verse los cóndilos en una lateral."
          }
        }
      },
      "step:rtg-2026:m07:aula-03:fecho": {
        "kind": "presentation",
        "title": "Usa la anatomía para comprobar la orientación",
        "body": "Ubicas trocánter mayor, cóndilos, rótula y maléolos. Usas el peroné para identificar el lado lateral y las referencias para revisar proyecciones de rodilla y mortaja del tobillo. Si marcador, solicitud y anatomía discrepan, haz una pausa y pide apoyo.",
        "dialogue": {
          "lines": [
            {
              "text": "Ese bulto en la parte externa del tobillo del Sr. Jorge es el maléolo lateral del peroné."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m07:aula-04": {
      "step:rtg-2026:m07:aula-04:abertura": {
        "kind": "presentation",
        "title": "Pelvis y cadera",
        "body": "Evalúa simetría, cobertura y rotación de miembros inferiores en una descripción de pelvis AP.",
        "dialogue": {
          "setting": "Sala de radiografía del laboratorio de simulación",
          "lines": [
            {
              "text": "Una pelvis AP parece sencilla: el paciente se recuesta y hacemos una exposición. Deben cumplirse tres cosas. ¿Qué revisarías?"
            },
            {
              "text": "Que esté recto, que quepa todo y... ¿girar los pies hacia adentro?"
            },
            {
              "text": "Girar los pies hacia adentro ayuda a mostrar el fémur proximal. Pero hay una situación en la que no debemos intentarlo."
            }
          ]
        }
      },
      "step:rtg-2026:m07:aula-04:conceito": {
        "kind": "presentation",
        "title": "Simetría, cobertura y rotación",
        "body": "El ilion, el isquion y el pubis se unen en el acetábulo, cavidad para la cabeza femoral. Ambos huesos del pubis se unen en la sínfisis púbica. La proyección AP de pelvis de referencia va desde justo encima de las crestas ilíacas hasta el tercio proximal de los fémures. Sin rotación pélvica, los agujeros obturadores y las alas ilíacas son simétricos. Al rotar medialmente las piernas unos 15° a 20° o algo más, los trocánteres mayores se ven de perfil y los menores se superponen parcialmente a los cuellos femorales. Si sospechas fractura, no rotes el miembro y pide apoyo según el protocolo.",
        "keyPoints": [
          "Comprueba que agujeros obturadores y alas ilíacas sean simétricos.",
          "Verifica cobertura desde las crestas ilíacas hasta el tercio proximal de ambos fémures.",
          "Si se sospecha fractura, deja el miembro sin rotar y pide apoyo."
        ]
      },
      "interaction:rtg-2026:m07:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Palpas el trocánter mayor en un modelo anatómico. ¿En qué parte del fémur debes buscarlo?",
        "help": "¿Qué prominencia ósea se palpa justo bajo la piel a la altura de la cadera?",
        "feedback": {
          "correct": "El trocánter mayor es la prominencia lateral grande que se palpa bajo la piel a la altura de la cadera.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Palpas el trocánter mayor en un modelo anatómico. ¿En qué parte del fémur debes buscarlo?",
        "options": {
          "option:rtg-2026:m07:aula-04:i1:a": {
            "label": "En el extremo distal cerca de la rodilla",
            "explanation": "Los cóndilos y epicóndilos están cerca de la rodilla; el trocánter es proximal."
          },
          "option:rtg-2026:m07:aula-04:i1:b": {
            "label": "En la cara medial justo debajo del cuello",
            "explanation": "Ahí se ubica el trocánter menor, que es más pequeño y medial."
          },
          "option:rtg-2026:m07:aula-04:i1:c": {
            "label": "En el centro de la cabeza femoral",
            "explanation": "La cabeza encaja en el acetábulo. Piensa en las prominencias óseas del fémur proximal."
          },
          "option:rtg-2026:m07:aula-04:i1:d": {
            "label": "En la cara lateral del fémur proximal",
            "explanation": "El trocánter mayor es la prominencia lateral grande que se palpa bajo la piel a la altura de la cadera."
          }
        }
      },
      "interaction:rtg-2026:m07:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada criterio de la pelvis AP con el aspecto que evalúa.",
        "help": "La cobertura pregunta si cupo todo; la simetría, si la pelvis quedó recta.",
        "feedback": {
          "correct": "Dos criterios verifican cobertura; uno verifica rotación pélvica y otro la rotación de los miembros inferiores.",
          "incorrect": "Identifica primero qué criterios marcan los límites del campo y luego separa simetría pélvica de posición de las piernas."
        },
        "prompt": "Relaciona cada criterio de la pelvis AP con el aspecto que evalúa.",
        "pairs": {
          "pair:rtg-2026:m07:aula-04:i2:1": {
            "left": "Agujeros obturadores simétricos",
            "right": "Sin rotación de la pelvis"
          },
          "pair:rtg-2026:m07:aula-04:i2:2": {
            "left": "Trocánteres mayores de perfil",
            "right": "Rotación medial de los miembros inferiores"
          },
          "pair:rtg-2026:m07:aula-04:i2:3": {
            "left": "Crestas ilíacas dentro del campo",
            "right": "Cobertura superior completa"
          },
          "pair:rtg-2026:m07:aula-04:i2:4": {
            "left": "Tercio proximal de ambos fémures en el campo",
            "right": "Cobertura inferior completa"
          }
        }
      },
      "interaction:rtg-2026:m07:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena de arriba hacia abajo las estructuras del campo de una pelvis AP.",
        "help": "La espina ilíaca anterosuperior está en el extremo anterior de la cresta ilíaca.",
        "feedback": {
          "correct": "La referencia ubica el centraje entre la espina ilíaca anterosuperior y la sínfisis púbica.",
          "incorrect": "Las crestas ilíacas marcan el límite superior y las diáfisis femorales llegan al límite inferior."
        },
        "prompt": "Ordena de arriba hacia abajo las estructuras del campo de una pelvis AP.",
        "items": {
          "item:rtg-2026:m07:aula-04:i3:2": "Espinas ilíacas anterosuperiores",
          "item:rtg-2026:m07:aula-04:i3:1": "Crestas ilíacas",
          "item:rtg-2026:m07:aula-04:i3:3": "Sínfisis púbica",
          "item:rtg-2026:m07:aula-04:i3:4": "Tercio proximal de las diáfisis femorales"
        }
      },
      "interaction:rtg-2026:m07:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cuál es el paso seguro a seguir?",
        "help": "Repasa cuándo indica la referencia evitar la rotación medial.",
        "feedback": {
          "correct": "Con sospecha de fractura, déjala en la posición actual. Describe lo observado y planifica cualquier adaptación con tu supervisora.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cuál es el paso seguro a seguir?",
        "context": "La Sra. Marta, paciente simulada de 78 años, llega en camilla tras una caída para una pelvis AP. Refiere dolor intenso en la ingle derecha y la solicitud indica sospecha de fractura. Duda se prepara para girar ambos pies hacia adentro como de costumbre.",
        "options": {
          "option:rtg-2026:m07:aula-04:i4:a": {
            "label": "Girar ambos pies despacio hasta donde ella tolere",
            "explanation": "La referencia indica evitar rotar un miembro con sospecha de fractura, incluso despacio. Piensa quién puede apoyar."
          },
          "option:rtg-2026:m07:aula-04:i4:b": {
            "label": "Dejar el miembro sin rotar y pedir apoyo al equipo",
            "explanation": "Con sospecha de fractura, déjala en la posición actual. Describe lo observado y planifica cualquier adaptación con tu supervisora."
          },
          "option:rtg-2026:m07:aula-04:i4:c": {
            "label": "Rotar solo la pierna sin dolor y tomar la imagen",
            "explanation": "Mover solo la pierna sana seguiría siendo decidir por tu cuenta. Haz una pausa y describe la situación al equipo primero."
          },
          "option:rtg-2026:m07:aula-04:i4:d": {
            "label": "Pedirle que ella misma gire su pierna derecha hacia adentro",
            "explanation": "El miembro doloroso se movería igualmente. Revisa qué indica la referencia ante sospecha de fractura."
          }
        }
      },
      "interaction:rtg-2026:m07:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En una pelvis AP, el agujero obturador derecho se ve ancho y el izquierdo estrecho; las alas ilíacas también tienen distinto ancho. ¿Qué informas?",
        "help": "Cuando estructuras pares se ven distintas entre sí, piensa cómo quedó posicionado el paciente.",
        "feedback": {
          "correct": "La asimetría de agujeros obturadores y alas ilíacas indica rotación pélvica. Describe este hallazgo técnico antes de repetir.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En una pelvis AP, el agujero obturador derecho se ve ancho y el izquierdo estrecho; las alas ilíacas también tienen distinto ancho. ¿Qué informas?",
        "options": {
          "option:rtg-2026:m07:aula-04:i5:a": {
            "label": "Falta la parte superior del campo",
            "explanation": "Fíjate en la diferencia entre ambos lados: la descripción trata sobre simetría."
          },
          "option:rtg-2026:m07:aula-04:i5:b": {
            "label": "Los miembros inferiores tienen demasiada rotación medial",
            "explanation": "Los trocánteres muestran la rotación de piernas; agujeros y alas desiguales indican rotación de la pelvis."
          },
          "option:rtg-2026:m07:aula-04:i5:c": {
            "label": "La pelvis aparece rotada hacia un lado",
            "explanation": "La asimetría de agujeros obturadores y alas ilíacas indica rotación pélvica. Describe este hallazgo técnico antes de repetir."
          },
          "option:rtg-2026:m07:aula-04:i5:d": {
            "label": "La paciente tiene una lesión del isquion derecho",
            "explanation": "Evaluar lesiones corresponde a quien interpreta la imagen. Como estudiante, describe la alineación."
          }
        }
      },
      "step:rtg-2026:m07:aula-04:fecho": {
        "kind": "presentation",
        "title": "Tres verificaciones en una imagen",
        "body": "Revisas la pelvis AP buscando simetría y cobertura desde las crestas ilíacas hasta el tercio proximal de los fémures, usas los trocánteres para evaluar rotación de piernas y dejas el miembro sin rotar cuando hay sospecha de fractura.",
        "dialogue": {
          "lines": [
            {
              "text": "Los criterios técnicos sirven al paciente. Si el posicionamiento choca con su seguridad, prioriza al paciente y decide con el equipo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m07:aula-05": {
      "step:rtg-2026:m07:aula-05:abertura": {
        "kind": "presentation",
        "title": "Columna vertebral",
        "body": "Relaciona las regiones de la columna con sus referencias y comprueba cobertura en proyecciones laterales.",
        "dialogue": {
          "setting": "Aula contigua al servicio de imagen",
          "lines": [
            {
              "text": "Cervical, torácica, lumbar: me las sé en un examen escrito. En una proyección lateral nunca sé dónde termina una."
            },
            {
              "text": "Cuenta conmigo. ¿Cuántas vértebras necesitas ver antes de considerar completa la cobertura cervical?"
            },
            {
              "text": "Siete parece obvio. ¿Cuenta también la unión con la columna torácica?"
            }
          ]
        }
      },
      "step:rtg-2026:m07:aula-05:conceito": {
        "kind": "presentation",
        "title": "Regiones, referencias y uniones",
        "body": "La columna vertebral tiene siete vértebras cervicales, 12 torácicas y cinco lumbares, seguidas por el sacro y el cóccix. El atlas (C1) sostiene el cráneo y el axis (C2) tiene la apófisis odontoides (diente del axis). C7 presenta una apófisis espinosa palpable en la base del cuello. Las vértebras torácicas articulan con las costillas y las lumbares tienen cuerpos más grandes. Una proyección lateral cervical debe mostrar desde C1 hasta la unión C7-T1. La lateral lumbar de referencia se centra en las crestas ilíacas y cubre desde T12-L1 hasta el sacro; la línea intercrestal suele cruzar cerca de L4-L5, con variación individual.",
        "keyPoints": [
          "La columna suma 7 vértebras cervicales, 12 torácicas y 5 lumbares, más sacro y cóccix.",
          "La proyección lateral cervical muestra de C1 hasta la unión C7-T1.",
          "Las crestas ilíacas sirven como referencia superficial para la columna lumbar."
        ]
      },
      "interaction:rtg-2026:m07:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Usaste la cresta ilíaca para comprobar la cobertura de la pelvis AP. ¿Dónde la palparías en un compañero?",
        "help": "Busca la parte más alta de la pelvis ósea que se palpa bajo la piel.",
        "feedback": {
          "correct": "La cresta ilíaca es el borde superior curvo del ilion; se palpa colocando las manos en la cintura.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Usaste la cresta ilíaca para comprobar la cobertura de la pelvis AP. ¿Dónde la palparías en un compañero?",
        "options": {
          "option:rtg-2026:m07:aula-05:i1:a": {
            "label": "En la parte anterior de la cadera cerca de la ingle",
            "explanation": "Cerca de la ingle está la región púbica; la cresta es el borde superior del ilion."
          },
          "option:rtg-2026:m07:aula-05:i1:b": {
            "label": "A la altura de la cintura, en el borde superior del ilion",
            "explanation": "La cresta ilíaca es el borde superior curvo del ilion; se palpa colocando las manos en la cintura."
          },
          "option:rtg-2026:m07:aula-05:i1:c": {
            "label": "En la parte inferior donde se apoya el peso al sentarse",
            "explanation": "Al sentarse apoyan las tuberosidades isquiáticas, en la parte inferior de la pelvis."
          },
          "option:rtg-2026:m07:aula-05:i1:d": {
            "label": "En la cara externa del muslo debajo de la cadera",
            "explanation": "En el costado superior del muslo se palpa el trocánter mayor del fémur."
          }
        }
      },
      "interaction:rtg-2026:m07:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena de arriba hacia abajo estas referencias y regiones de la columna.",
        "help": "La numeración vertebral aumenta de arriba hacia abajo en cada región.",
        "feedback": {
          "correct": "C1 y C2 inician la columna cervical y C7 la cierra; siguen las 12 vértebras torácicas y las cinco lumbares.",
          "incorrect": "El atlas sostiene el cráneo y C7 es la última vértebra cervical."
        },
        "prompt": "Ordena de arriba hacia abajo estas referencias y regiones de la columna.",
        "items": {
          "item:rtg-2026:m07:aula-05:i2:2": "Axis (C2)",
          "item:rtg-2026:m07:aula-05:i2:1": "Atlas (C1)",
          "item:rtg-2026:m07:aula-05:i2:4": "Vértebras torácicas",
          "item:rtg-2026:m07:aula-05:i2:3": "C7 con su apófisis espinosa prominente",
          "item:rtg-2026:m07:aula-05:i2:5": "Vértebras lumbares"
        }
      },
      "interaction:rtg-2026:m07:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada región vertebral con una característica que ayuda a identificarla.",
        "help": "Solo una región articula con las costillas y solo una de estas tiene vértebras fusionadas.",
        "feedback": {
          "correct": "Usa las articulaciones costales, el tamaño del cuerpo vertebral y la fusión para distinguir regiones.",
          "incorrect": "Empieza por la cantidad de vértebras de cada región y luego busca las costillas."
        },
        "prompt": "Relaciona cada región vertebral con una característica que ayuda a identificarla.",
        "pairs": {
          "pair:rtg-2026:m07:aula-05:i3:1": {
            "left": "Cervical",
            "right": "Siete vértebras, incluidos el atlas y el axis"
          },
          "pair:rtg-2026:m07:aula-05:i3:2": {
            "left": "Torácica",
            "right": "Doce vértebras que articulan con las costillas"
          },
          "pair:rtg-2026:m07:aula-05:i3:3": {
            "left": "Lumbar",
            "right": "Cinco vértebras con cuerpos más grandes"
          },
          "pair:rtg-2026:m07:aula-05:i3:4": {
            "left": "Sacra",
            "right": "Cinco vértebras fusionadas en un solo hueso"
          }
        }
      },
      "interaction:rtg-2026:m07:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cómo se compara esta imagen con el criterio de cobertura?",
        "help": "Cuenta las vértebras cervicales y revisa dónde se unen con la siguiente región.",
        "feedback": {
          "correct": "Una lateral cervical debe mostrar de C1 hasta la unión C7-T1. Describe lo que falta para que tu supervisora decida si hace falta otra proyección.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo se compara esta imagen con el criterio de cobertura?",
        "context": "Caio describe una proyección lateral cervical de un maniquí. Se ven con claridad de C1 a C6, pero los hombros tapan los niveles inferiores. Duda sugiere aceptarla porque se ve casi todo.",
        "options": {
          "option:rtg-2026:m07:aula-05:i4:a": {
            "label": "Incompleta: no muestra la unión C7-T1",
            "explanation": "Una lateral cervical debe mostrar de C1 hasta la unión C7-T1. Describe lo que falta para que tu supervisora decida si hace falta otra proyección."
          },
          "option:rtg-2026:m07:aula-05:i4:b": {
            "label": "Completa: seis vértebras son suficientes",
            "explanation": "Hay siete vértebras cervicales y la transición con T1 también forma parte del criterio."
          },
          "option:rtg-2026:m07:aula-05:i4:c": {
            "label": "Completa: los hombros siempre tapan C7",
            "explanation": "Aunque los hombros oculten los niveles bajos, la unión C7-T1 debe verse en el estudio completo."
          },
          "option:rtg-2026:m07:aula-05:i4:d": {
            "label": "Incompleta: deja fuera el sacro y el cóccix",
            "explanation": "El sacro y el cóccix están en el otro extremo de la columna. Revisa el límite inferior cervical."
          }
        }
      },
      "interaction:rtg-2026:m07:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Una proyección lateral lumbar muestra de L2 a L5 y omite T12-L1 y el sacro. ¿Qué informas?",
        "help": "Compara el primer y el último nivel visibles con los límites esperados.",
        "feedback": {
          "correct": "La lateral lumbar de referencia abarca desde T12-L1 hasta el sacro. Informa ambos faltantes antes de pensar en repetir.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Una proyección lateral lumbar muestra de L2 a L5 y omite T12-L1 y el sacro. ¿Qué informas?",
        "options": {
          "option:rtg-2026:m07:aula-05:i5:a": {
            "label": "Cobertura completa, pues muestra casi toda la zona lumbar",
            "explanation": "El criterio exige toda la región, incluidos los límites superior e inferior."
          },
          "option:rtg-2026:m07:aula-05:i5:b": {
            "label": "La pelvis está rotada hacia un lado",
            "explanation": "La rotación afecta la superposición de estructuras pares; aquí se describen los bordes del campo."
          },
          "option:rtg-2026:m07:aula-05:i5:c": {
            "label": "Los agujeros obturadores son asimétricos",
            "explanation": "Los agujeros obturadores se revisan en la pelvis AP; aquí evalúas cobertura lateral lumbar."
          },
          "option:rtg-2026:m07:aula-05:i5:d": {
            "label": "La cobertura es incompleta en ambos extremos",
            "explanation": "La lateral lumbar de referencia abarca desde T12-L1 hasta el sacro. Informa ambos faltantes antes de pensar en repetir."
          }
        }
      },
      "step:rtg-2026:m07:aula-05:fecho": {
        "kind": "presentation",
        "title": "Verifica la columna por región",
        "body": "Cuentas las vértebras de cada región, reconoces atlas, axis y C7, usas las crestas ilíacas como referencia lumbar y buscas la unión C7-T1 en la lateral cervical. Informa cualquier cobertura incompleta a tu supervisora.",
        "dialogue": {
          "lines": [
            {
              "text": "\"Casi todo\" no es un criterio. Contaré las vértebras antes de juzgar la cobertura."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m07:aula-06": {
      "step:rtg-2026:m07:aula-06:abertura": {
        "kind": "presentation",
        "title": "Posicionamiento con movilidad limitada",
        "body": "Elige una adaptación segura de posicionamiento y pide apoyo cuando el paciente no puede moverse.",
        "dialogue": {
          "setting": "Sala de radiografía del servicio de urgencias simulado",
          "lines": [
            {
              "text": "Por favor, no me pidan que gire de costado. Me duele muchísimo hasta cuando rozan mi pierna.",
              "name": "Sr. Jorge"
            },
            {
              "text": "La solicitud incluye una lateral. ¿Cómo la obtenemos si no puede girar?"
            },
            {
              "text": "No tiene por qué girar el paciente. También podemos mover el tubo y el detector."
            },
            {
              "text": "¿Qué puedes mover alrededor del paciente y a quién le pides apoyo para decidir?"
            }
          ]
        }
      },
      "step:rtg-2026:m07:aula-06:conceito": {
        "kind": "presentation",
        "title": "Adapta el equipo alrededor del paciente",
        "body": "El dolor intenso o la sospecha de lesión pueden impedir el posicionamiento estándar. La referencia describe la proyección lateral con rayo horizontal en decúbito supino: el haz entra de costado con poco o ningún movimiento del paciente. En cadera, deja quieta la pierna afectada y ajusta la camilla o el colchón. Si se sospecha lesión vertebral, mantén al paciente en decúbito supino y deja cualquier movilización al equipo según protocolo. Si es imposible lograr 90°, otro ángulo igual aporta información. En este ejercicio: pausa, describe la limitación, acuerda la adaptación, ajusta el equipo y verifica la imagen.",
        "keyPoints": [
          "Mueve el tubo, el detector o la camilla según corresponda; no muevas el miembro lesionado.",
          "El rayo horizontal permite una proyección lateral con el paciente en decúbito supino.",
          "Haz una pausa, describe la limitación y pide apoyo antes de adaptar."
        ]
      },
      "interaction:rtg-2026:m07:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: La pelvis AP de referencia emplea rotación medial de piernas. ¿Cuándo debes evitarla?",
        "help": "Piensa qué podría agravarse si rotaras el miembro.",
        "feedback": {
          "correct": "Deja el miembro en su posición y llama al equipo cuando se sospecha una fractura.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "La pelvis AP de referencia emplea rotación medial de piernas. ¿Cuándo debes evitarla?",
        "options": {
          "option:rtg-2026:m07:aula-06:i1:a": {
            "label": "Cuando el paciente es un adulto mayor",
            "explanation": "La edad por sí sola no determina eso. Repasa la condición señalada en la referencia."
          },
          "option:rtg-2026:m07:aula-06:i1:b": {
            "label": "Cuando la imagen se adquiere en bipedestación",
            "explanation": "La proyección puede hacerse de pie o en supino. Revisa qué condición limita la rotación."
          },
          "option:rtg-2026:m07:aula-06:i1:c": {
            "label": "Cuando se sospecha una fractura",
            "explanation": "Deja el miembro en su posición y llama al equipo cuando se sospecha una fractura."
          },
          "option:rtg-2026:m07:aula-06:i1:d": {
            "label": "Cuando el campo incluye las crestas ilíacas",
            "explanation": "Las crestas ilíacas forman parte del campo esperado y no impiden la rotación."
          }
        }
      },
      "interaction:rtg-2026:m07:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada situación simulada con una adaptación de la referencia.",
        "help": "Ninguna adaptación implica girar ni levantar el miembro lesionado.",
        "feedback": {
          "correct": "Cada adaptación protege al paciente ajustando el equipo o el soporte en lugar del área lesionada.",
          "incorrect": "Para cada caso, piensa qué se puede mover sin desplazar la zona con dolor."
        },
        "prompt": "Relaciona cada situación simulada con una adaptación de la referencia.",
        "pairs": {
          "pair:rtg-2026:m07:aula-06:i2:1": {
            "left": "Lateral de cadera con dolor intenso",
            "right": "Rayo horizontal dejando quieta la pierna afectada"
          },
          "pair:rtg-2026:m07:aula-06:i2:2": {
            "left": "Ajuste fino de posición en cadera",
            "right": "Ajustar la camilla o el colchón sin mover el miembro"
          },
          "pair:rtg-2026:m07:aula-06:i2:3": {
            "left": "Sospecha de lesión vertebral",
            "right": "Mantener en decúbito supino y que decida el equipo"
          },
          "pair:rtg-2026:m07:aula-06:i2:4": {
            "left": "Proyección a 90° imposible de obtener",
            "right": "Segunda proyección en un ángulo distinto"
          }
        }
      },
      "interaction:rtg-2026:m07:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los pasos de estudio para adaptar cuando el paciente no tolera el posicionamiento estándar.",
        "help": "El primer paso protege al paciente; el último evalúa la imagen.",
        "feedback": {
          "correct": "La seguridad del paciente va primero; decide con el equipo antes de ajustar el equipo y revisar la imagen. En práctica, sigue el protocolo local.",
          "incorrect": "Detente y acuerda la adaptación con tu supervisora antes de mover el equipo."
        },
        "prompt": "Ordena los pasos de estudio para adaptar cuando el paciente no tolera el posicionamiento estándar.",
        "items": {
          "item:rtg-2026:m07:aula-06:i3:1": "Detener el movimiento que causó dolor",
          "item:rtg-2026:m07:aula-06:i3:4": "Colocar el tubo y el detector alrededor del paciente",
          "item:rtg-2026:m07:aula-06:i3:2": "Describir la limitación al equipo",
          "item:rtg-2026:m07:aula-06:i3:5": "Verificar la imagen según los criterios",
          "item:rtg-2026:m07:aula-06:i3:3": "Acordar una adaptación con tu supervisora"
        }
      },
      "interaction:rtg-2026:m07:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cuál es el paso seguro en esta situación?",
        "help": "Repasa qué indica la referencia sobre mover a un paciente con sospecha de lesión vertebral.",
        "feedback": {
          "correct": "Déjalo en decúbito supino y explica la situación. El equipo elige según protocolo una adaptación como la lateral con rayo horizontal.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cuál es el paso seguro en esta situación?",
        "context": "Tras caer por una escalera, el Sr. Jorge llega en decúbito supino sobre una camilla con sospecha de lesión vertebral. La solicitud incluye una lateral lumbar. La sala está ocupada y Duda propone girarlo rápido con ayuda de su acompañante.",
        "options": {
          "option:rtg-2026:m07:aula-06:i4:a": {
            "label": "Girarlo con la ayuda de su acompañante",
            "explanation": "Con sospecha de lesión vertebral hay que evitar ese movimiento; sumar otra persona no elimina el riesgo."
          },
          "option:rtg-2026:m07:aula-06:i4:b": {
            "label": "Pedirle que gire lentamente por sí mismo",
            "explanation": "Girar igualmente mueve la columna. Mantenlo en decúbito supino y deja cualquier movilización al equipo."
          },
          "option:rtg-2026:m07:aula-06:i4:c": {
            "label": "Tomar solo la AP y terminar el examen",
            "explanation": "Terminar por tu cuenta deja la solicitud incompleta. Haz una pausa, describe la limitación y acuerda con el equipo."
          },
          "option:rtg-2026:m07:aula-06:i4:d": {
            "label": "Mantenerlo en decúbito supino y llamar al equipo",
            "explanation": "Déjalo en decúbito supino y explica la situación. El equipo elige según protocolo una adaptación como la lateral con rayo horizontal."
          }
        }
      },
      "interaction:rtg-2026:m07:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué adaptación propondrías a tu supervisora?",
        "help": "Si la paciente no puede girar, ¿qué elementos de la sala pueden cambiar de dirección?",
        "feedback": {
          "correct": "El rayo horizontal obtiene la lateral de tobillo con mínimo o nulo movimiento en decúbito supino. Proponlo a tu supervisora para confirmarlo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué adaptación propondrías a tu supervisora?",
        "context": "La Sra. Marta, paciente simulada en unidad de hospitalización, está en decúbito supino y no puede ser girada. La solicitud pide proyecciones AP y lateral de tobillo. Su pierna reposa en la cama sin dolor.",
        "options": {
          "option:rtg-2026:m07:aula-06:i5:a": {
            "label": "Una lateral con rayo horizontal sin girarla",
            "explanation": "El rayo horizontal obtiene la lateral de tobillo con mínimo o nulo movimiento en decúbito supino. Proponlo a tu supervisora para confirmarlo."
          },
          "option:rtg-2026:m07:aula-06:i5:b": {
            "label": "Una lateral estándar girándola solo un poco",
            "explanation": "Incluso un giro leve incumple la restricción. Piensa qué equipo puedes mover alrededor de la paciente."
          },
          "option:rtg-2026:m07:aula-06:i5:c": {
            "label": "Dos proyecciones AP seguidas",
            "explanation": "Repetir la misma proyección no añade otro plano. La segunda proyección requiere un ángulo distinto."
          },
          "option:rtg-2026:m07:aula-06:i5:d": {
            "label": "Omitir la lateral y anotar que no fue posible",
            "explanation": "Un estudiante no puede omitir parte de la solicitud. Conversa la adaptación disponible con tu supervisora."
          }
        }
      },
      "step:rtg-2026:m07:aula-06:fecho": {
        "kind": "presentation",
        "title": "Adapta junto al equipo",
        "body": "Reconoces cuándo la posición estándar no es adecuada, pides apoyo antes de modificar el montaje y ajustas tubo, detector o camilla en lugar de mover el miembro lesionado. Mantén como meta una segunda proyección aunque requiera otro ángulo.",
        "dialogue": {
          "lines": [
            {
              "text": "Pon primero la seguridad del paciente. La imagen la resolvemos juntos."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m07:aula-01:c1": {
      "prompt": "¿Qué referencia del cúbito forma la punta del codo y aparece de perfil en la proyección lateral de codo?",
      "options": {
        "option:rtg-2026:m07:aula-01:c1:a": "Apófisis estiloides del cúbito",
        "option:rtg-2026:m07:aula-01:c1:b": "Epicóndilo lateral",
        "option:rtg-2026:m07:aula-01:c1:c": "Olécranon",
        "option:rtg-2026:m07:aula-01:c1:d": "Tubérculo menor"
      },
      "feedback": {
        "correct": "El olécranon se encuentra en el extremo proximal del cúbito, forma la punta del codo y se ve de perfil en esta proyección.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m07:aula-01:c2": {
      "prompt": "Una proyección AP muestra el antebrazo en posición anatómica. ¿Qué hueso está del lado del pulgar?",
      "options": {
        "option:rtg-2026:m07:aula-01:c2:a": "Radio",
        "option:rtg-2026:m07:aula-01:c2:b": "Cúbito",
        "option:rtg-2026:m07:aula-01:c2:c": "Húmero",
        "option:rtg-2026:m07:aula-01:c2:d": "Escafoides"
      },
      "feedback": {
        "correct": "En posición anatómica el radio es lateral, del lado del pulgar, y el cúbito es medial.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m07:aula-02:c1": {
      "prompt": "¿Qué articulación marca el límite medial de cobertura en la proyección AP de hombro de referencia?",
      "options": {
        "option:rtg-2026:m07:aula-02:c1:a": "Glenohumeral",
        "option:rtg-2026:m07:aula-02:c1:b": "Esternoclavicular",
        "option:rtg-2026:m07:aula-02:c1:c": "Acromioclavicular",
        "option:rtg-2026:m07:aula-02:c1:d": "Radiocubital distal"
      },
      "feedback": {
        "correct": "La referencia abarca toda la clavícula hasta la articulación esternoclavicular.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m07:aula-02:c2": {
      "prompt": "¿Qué estructuras forman los brazos superiores de la proyección en Y escapular?",
      "options": {
        "option:rtg-2026:m07:aula-02:c2:a": "Clavícula y primera costilla",
        "option:rtg-2026:m07:aula-02:c2:b": "Cabeza humeral y cavidad glenoidea",
        "option:rtg-2026:m07:aula-02:c2:c": "Borde medial y ángulo inferior",
        "option:rtg-2026:m07:aula-02:c2:d": "Acromion y apófisis coracoides"
      },
      "feedback": {
        "correct": "Vista de perfil, el cuerpo forma el tallo y el acromion y la apófisis coracoides forman los brazos.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m07:aula-03:c1": {
      "prompt": "¿Qué hueso forma el maléolo medial, la prominencia de la cara interna del tobillo?",
      "options": {
        "option:rtg-2026:m07:aula-03:c1:a": "Peroné",
        "option:rtg-2026:m07:aula-03:c1:b": "Astrágalo",
        "option:rtg-2026:m07:aula-03:c1:c": "Calcáneo",
        "option:rtg-2026:m07:aula-03:c1:d": "Tibia"
      },
      "feedback": {
        "correct": "El extremo distal de la tibia forma el maléolo medial.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m07:aula-03:c2": {
      "prompt": "En la proyección AP de mortaja del tobillo de referencia, ¿dónde se origina la rotación medial?",
      "options": {
        "option:rtg-2026:m07:aula-03:c2:a": "En el tobillo, girando solo el pie",
        "option:rtg-2026:m07:aula-03:c2:b": "En la cadera, rotando todo el miembro",
        "option:rtg-2026:m07:aula-03:c2:c": "En la rodilla, con flexión de 90°",
        "option:rtg-2026:m07:aula-03:c2:d": "En el tronco, girando al paciente de costado"
      },
      "feedback": {
        "correct": "Rota todo el miembro medialmente desde la cadera entre 15° y 20° hasta dejar paralela al receptor la línea entre maléolos.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m07:aula-04:c1": {
      "prompt": "¿Qué estructuras pares comparas para verificar rotación pélvica en una pelvis AP?",
      "options": {
        "option:rtg-2026:m07:aula-04:c1:a": "Agujeros obturadores y alas ilíacas",
        "option:rtg-2026:m07:aula-04:c1:b": "Trocánteres mayores y menores",
        "option:rtg-2026:m07:aula-04:c1:c": "Crestas ilíacas y fémures proximales",
        "option:rtg-2026:m07:aula-04:c1:d": "Cóndilos femorales y rótulas"
      },
      "feedback": {
        "correct": "Los agujeros obturadores y las alas ilíacas se ven simétricos cuando no hay rotación pélvica.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m07:aula-04:c2": {
      "prompt": "¿Dónde se ubica el límite superior de la proyección AP de pelvis de referencia?",
      "options": {
        "option:rtg-2026:m07:aula-04:c2:a": "En la sínfisis púbica",
        "option:rtg-2026:m07:aula-04:c2:b": "En las espinas ilíacas anterosuperiores",
        "option:rtg-2026:m07:aula-04:c2:c": "Justo por encima de las crestas ilíacas",
        "option:rtg-2026:m07:aula-04:c2:d": "En la mitad de la columna torácica"
      },
      "feedback": {
        "correct": "El campo comienza justo por encima de las crestas ilíacas para incluir toda la pelvis ósea.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m07:aula-05:c1": {
      "prompt": "Una descripción lateral de columna menciona vértebras que articulan con las costillas. ¿Qué región muestra?",
      "options": {
        "option:rtg-2026:m07:aula-05:c1:a": "Lumbar",
        "option:rtg-2026:m07:aula-05:c1:b": "Cervical",
        "option:rtg-2026:m07:aula-05:c1:c": "Torácica",
        "option:rtg-2026:m07:aula-05:c1:d": "Sacra"
      },
      "feedback": {
        "correct": "Las 12 vértebras torácicas articulan con las costillas.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m07:aula-05:c2": {
      "prompt": "¿Qué referencia anatómica de superficie usa la referencia para centrar la proyección lateral lumbar?",
      "options": {
        "option:rtg-2026:m07:aula-05:c2:a": "El nivel de las crestas ilíacas",
        "option:rtg-2026:m07:aula-05:c2:b": "La apófisis espinosa larga de C7",
        "option:rtg-2026:m07:aula-05:c2:c": "La punta del acromion",
        "option:rtg-2026:m07:aula-05:c2:d": "El trocánter mayor del fémur"
      },
      "feedback": {
        "correct": "Se centra a la altura de las crestas ilíacas, generalmente cerca de L4-L5.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m07:aula-06:c1": {
      "prompt": "Según la referencia, ¿cómo ajustas la posición para una lateral de cadera con rayo horizontal?",
      "options": {
        "option:rtg-2026:m07:aula-06:c1:a": "Elevar y apoyar la pierna afectada",
        "option:rtg-2026:m07:aula-06:c1:b": "Ajustar la camilla o el colchón",
        "option:rtg-2026:m07:aula-06:c1:c": "Rotar hacia adentro la pierna afectada",
        "option:rtg-2026:m07:aula-06:c1:d": "Pedir al paciente que se siente"
      },
      "feedback": {
        "correct": "Realiza ajustes finos moviendo la camilla o el colchón mientras la pierna afectada permanece quieta.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m07:aula-06:c2": {
      "prompt": "Tras la AP, no es posible obtener una proyección a 90° exactos en esta simulación. ¿Qué dice la referencia sobre otro ángulo?",
      "options": {
        "option:rtg-2026:m07:aula-06:c2:a": "No resulta útil y debe evitarse",
        "option:rtg-2026:m07:aula-06:c2:b": "Sustituye a la AP, que puede descartarse",
        "option:rtg-2026:m07:aula-06:c2:c": "Solo sirve si se repite dos veces",
        "option:rtg-2026:m07:aula-06:c2:d": "Aún puede aportar información útil"
      },
      "feedback": {
        "correct": "Dos proyecciones ortogonales son ideales, pero si no es posible, otro ángulo igual puede revelar detalles ocultos en la primera.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m07:aula-01": {
      "hook": "Completa la idea: en la PA de mano, la palma apoya en el receptor y el campo va desde las puntas de los dedos hasta ...",
      "guided": {
        "prompt": "¿Hasta dónde proximalmente debe cubrir la proyección PA de mano de referencia?",
        "options": {
          "option:rtg-2026:m07:aula-01:rg:a": "Hasta las cabezas de los metacarpianos",
          "option:rtg-2026:m07:aula-01:rg:b": "Hasta la mitad del húmero",
          "option:rtg-2026:m07:aula-01:rg:c": "Hasta el olécranon",
          "option:rtg-2026:m07:aula-01:rg:d": "Hasta incluir la muñeca"
        },
        "feedback": {
          "correct": "La cobertura incluye la muñeca y la articulación entre radio y cúbito distales.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En el laboratorio, Duda palpa una prominencia ósea en el lado del pulgar de la muñeca. ¿Qué referencia es?",
        "options": {
          "option:rtg-2026:m07:aula-01:rt:a": "Olécranon en la punta del codo",
          "option:rtg-2026:m07:aula-01:rt:b": "Apófisis estiloides del radio",
          "option:rtg-2026:m07:aula-01:rt:c": "Apófisis estiloides del cúbito",
          "option:rtg-2026:m07:aula-01:rt:d": "Epicóndilo medial del húmero"
        },
        "feedback": {
          "correct": "La apófisis estiloides del radio está en el extremo distal del radio, en el lado lateral de la muñeca.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m07:aula-02": {
      "hook": "Completa la idea: la AP de hombro de referencia incluye toda la clavícula, la escápula y ...",
      "guided": {
        "prompt": "¿Qué parte del húmero incluye la proyección AP de hombro de referencia?",
        "options": {
          "option:rtg-2026:m07:aula-02:rg:a": "El tercio proximal",
          "option:rtg-2026:m07:aula-02:rg:b": "Todo el húmero hasta el codo",
          "option:rtg-2026:m07:aula-02:rg:c": "Solo los epicóndilos",
          "option:rtg-2026:m07:aula-02:rg:d": "Ninguna parte del húmero"
        },
        "feedback": {
          "correct": "La cobertura llega al tercio proximal del húmero e incluye la articulación glenohumeral.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "La Sra. Marta, paciente simulada, señala la punta ósea en la parte alta del hombro y pregunta qué es. ¿Qué estructura forma esa punta?",
        "options": {
          "option:rtg-2026:m07:aula-02:rt:a": "Cabeza humeral",
          "option:rtg-2026:m07:aula-02:rt:b": "Apófisis coracoides",
          "option:rtg-2026:m07:aula-02:rt:c": "Acromion de la escápula",
          "option:rtg-2026:m07:aula-02:rt:d": "Manubrio del esternón"
        },
        "feedback": {
          "correct": "El acromion prolonga la espina de la escápula, forma la punta ósea del hombro y articula con la clavícula.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m07:aula-03": {
      "hook": "Completa la idea: la tibia es medial y soporta peso; el hueso delgado del lado lateral es el ...",
      "guided": {
        "prompt": "¿Qué hueso está en el lado lateral de la pierna?",
        "options": {
          "option:rtg-2026:m07:aula-03:rg:a": "Fémur",
          "option:rtg-2026:m07:aula-03:rg:b": "Rótula",
          "option:rtg-2026:m07:aula-03:rg:c": "Peroné",
          "option:rtg-2026:m07:aula-03:rg:d": "Astrágalo"
        },
        "feedback": {
          "correct": "El peroné es el hueso delgado y lateral de la pierna; su extremo distal forma el maléolo lateral.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "¿Dónde debe aparecer la rótula en la proyección AP de rodilla de referencia?",
        "options": {
          "option:rtg-2026:m07:aula-03:rt:a": "Sobre el fémur distal",
          "option:rtg-2026:m07:aula-03:rt:b": "Sobre la cabeza del peroné",
          "option:rtg-2026:m07:aula-03:rt:c": "Debajo de la tuberosidad tibial",
          "option:rtg-2026:m07:aula-03:rt:d": "Fuera del campo, para que no se vea"
        },
        "feedback": {
          "correct": "La rótula se superpone al fémur distal en la proyección AP y los cóndilos se ven simétricos.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m07:aula-04": {
      "hook": "Completa la idea: ante sospecha de fractura de cadera, la rotación medial de los miembros inferiores ...",
      "guided": {
        "prompt": "¿Qué indica la referencia sobre la rotación medial en una pelvis AP cuando se sospecha fractura?",
        "options": {
          "option:rtg-2026:m07:aula-04:rg:a": "Aplicar mayor fuerza",
          "option:rtg-2026:m07:aula-04:rg:b": "Dejar el miembro sin rotar",
          "option:rtg-2026:m07:aula-04:rg:c": "Hacer que la realice el paciente",
          "option:rtg-2026:m07:aula-04:rg:d": "Aplicar rotación lateral en su lugar"
        },
        "feedback": {
          "correct": "La rotación medial ayuda a mostrar el fémur proximal, pero la sospecha de fractura cambia el plan: pide apoyo y sigue el protocolo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Una pelvis AP de maniquí muestra trocánteres menores prominentes y trocánteres mayores que no están de perfil. ¿Qué indica esto sobre los miembros inferiores?",
        "options": {
          "option:rtg-2026:m07:aula-04:rt:a": "Tienen marcada rotación medial",
          "option:rtg-2026:m07:aula-04:rt:b": "Están fuera del campo colimado",
          "option:rtg-2026:m07:aula-04:rt:c": "El marcador de lado está invertido",
          "option:rtg-2026:m07:aula-04:rt:d": "No están en rotación medial"
        },
        "feedback": {
          "correct": "La rotación medial pone de perfil los trocánteres mayores y oculta parcialmente los menores; aquí ocurre lo contrario.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m07:aula-05": {
      "hook": "Completa la idea: la proyección lateral cervical tiene cobertura completa cuando muestra desde C1 hasta ...",
      "guided": {
        "prompt": "¿Hasta qué nivel inferior debe mostrar una proyección lateral cervical?",
        "options": {
          "option:rtg-2026:m07:aula-05:rg:a": "Hasta la unión C5-C6",
          "option:rtg-2026:m07:aula-05:rg:b": "Hasta la unión C6-C7",
          "option:rtg-2026:m07:aula-05:rg:c": "Hasta la unión T12-L1",
          "option:rtg-2026:m07:aula-05:rg:d": "Hasta la unión C7-T1"
        },
        "feedback": {
          "correct": "La imagen necesita las siete vértebras cervicales y la unión donde C7 se encuentra con T1.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "La Sra. Marta, paciente simulada, nota un bulto óseo en la base del cuello al inclinar la cabeza. ¿Qué estructura suele formarlo?",
        "options": {
          "option:rtg-2026:m07:aula-05:rt:a": "La apófisis odontoides del axis (C2)",
          "option:rtg-2026:m07:aula-05:rt:b": "La apófisis espinosa de C7",
          "option:rtg-2026:m07:aula-05:rt:c": "El cuerpo de L5",
          "option:rtg-2026:m07:aula-05:rt:d": "El anillo óseo del atlas (C1)"
        },
        "feedback": {
          "correct": "C7 posee una apófisis espinosa larga que se palpa bajo la piel en la base del cuello.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m07:aula-06": {
      "hook": "Completa la idea: si el posicionamiento causa dolor intenso, primero detente y ...",
      "guided": {
        "prompt": "El Sr. Jorge siente dolor intenso al empezar a posicionar su pierna. ¿Qué sigue justo después de detener el movimiento?",
        "options": {
          "option:rtg-2026:m07:aula-06:rg:a": "Describir la limitación al equipo",
          "option:rtg-2026:m07:aula-06:rg:b": "Terminar el posicionamiento rápidamente",
          "option:rtg-2026:m07:aula-06:rg:c": "Elegir otra proyección por tu cuenta",
          "option:rtg-2026:m07:aula-06:rg:d": "Dejar salir al paciente sin imagen"
        },
        "feedback": {
          "correct": "Explica lo observado y lo que tolera el paciente, y acuerda cualquier adaptación con tu supervisora.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "¿Por qué la referencia prefiere una proyección lateral con rayo horizontal ante una lesión aguda simulada de rodilla?",
        "options": {
          "option:rtg-2026:m07:aula-06:rt:a": "Usa un detector más pequeño",
          "option:rtg-2026:m07:aula-06:rt:b": "Elimina la necesidad de una proyección AP",
          "option:rtg-2026:m07:aula-06:rt:c": "Exige poco o ningún movimiento",
          "option:rtg-2026:m07:aula-06:rt:d": "Evita tener que colimar"
        },
        "feedback": {
          "correct": "El paciente permanece en decúbito supino mientras el haz entra de costado, ideal para una lesión aguda.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
