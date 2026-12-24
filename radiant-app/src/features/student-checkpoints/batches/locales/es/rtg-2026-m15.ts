// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M15_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m15",
  "unitId": "unit:rtg-2026:m15",
  "contentVersion": "rtg-2026-m15-v1",
  "locale": "es",
  "materialSha256": "7a76feb5b13cc2bba7fb0912f2d851fd5729906c9997d904c600c2312920ff60",
  "presentation": {
    "title": "Células, tejidos y funciones del cuerpo",
    "description": "Explora las partes de la célula, la división celular, los cuatro tejidos básicos, los niveles de organización y por qué varía la radiosensibilidad entre tejidos, con conceptos generales y sin pronósticos individuales.",
    "unitTitle": "Células, tejidos y funciones del cuerpo",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Células, tejidos y funciones del cuerpo."
    }
  },
  "activities": {
    "activity:rtg-2026:m15:aula-01": {
      "step:rtg-2026:m15:aula-01:abertura": {
        "kind": "presentation",
        "title": "La célula y sus partes",
        "body": "Relacionar el núcleo, la membrana plasmática y los orgánulos con sus funciones.",
        "dialogue": {
          "setting": "Laboratorio de microscopía",
          "lines": [
            {
              "text": "Mira este portaobjetos. Está lleno de pequeños círculos, cada uno con un punto oscuro adentro."
            },
            {
              "text": "Cada círculo es una célula y el punto es el núcleo. Hay muchas otras piezas trabajando en su interior."
            },
            {
              "text": "¿Quién hace qué dentro de una célula? Nombremos sus partes y veamos la función de cada una."
            }
          ]
        }
      },
      "step:rtg-2026:m15:aula-01:conceito": {
        "kind": "presentation",
        "title": "Núcleo, membrana y orgánulos",
        "body": "La célula es la unidad viva más pequeña capaz de reproducirse. El núcleo almacena el ADN y dirige las actividades celulares. La membrana plasmática separa el interior del exterior y controla lo que atraviesa ese límite. En el citoplasma se encuentran los orgánulos, cada uno con una función específica. Las mitocondrias usan la energía de los nutrientes para producir ATP, los ribosomas fabrican proteínas y los lisosomas digieren material dañado o extraño.",
        "keyPoints": [
          "El núcleo almacena el ADN y dirige las actividades de la célula.",
          "La membrana plasmática controla lo que entra y sale de la célula.",
          "Cada orgánulo cumple una función específica."
        ]
      },
      "interaction:rtg-2026:m15:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la unidad de estructuras y sistemas viste cómo se organiza el cuerpo. ¿Qué descripción corresponde a un sistema de órganos?",
        "help": "¿Cuál nivel tiene más componentes: una célula, un órgano o un sistema?",
        "feedback": {
          "correct": "Exacto. Un sistema reúne órganos que trabajan juntos, como el sistema respiratorio o el digestivo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la unidad de estructuras y sistemas viste cómo se organiza el cuerpo. ¿Qué descripción corresponde a un sistema de órganos?",
        "options": {
          "option:rtg-2026:m15:aula-01:i1:a": {
            "label": "Un grupo de células idénticas sin otros componentes",
            "explanation": "Las células semejantes que trabajan juntas forman un tejido, un nivel menor de organización. Recuerda el orden de los niveles."
          },
          "option:rtg-2026:m15:aula-01:i1:b": {
            "label": "Un grupo de órganos que cooperan en una función compleja",
            "explanation": "Exacto. Un sistema reúne órganos que trabajan juntos, como el sistema respiratorio o el digestivo."
          },
          "option:rtg-2026:m15:aula-01:i1:c": {
            "label": "Una sola célula especializada en contraerse",
            "explanation": "Una célula es el nivel básico. Un sistema agrupa varias estructuras mayores."
          },
          "option:rtg-2026:m15:aula-01:i1:d": {
            "label": "Un órgano aislado que actúa de forma independiente",
            "explanation": "Un sistema se compone de varios órganos que trabajan juntos. Un solo órgano es apenas una parte de ese conjunto."
          }
        }
      },
      "interaction:rtg-2026:m15:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada estructura celular con su función.",
        "help": "Empieza por la estructura relacionada con la energía.",
        "feedback": {
          "correct": "Cada parte tiene su tarea: control, frontera, energía o digestión.",
          "incorrect": "Piensa en lo que hace cada parte: ¿dirige la célula, controla lo que cruza la frontera, produce ATP o digiere material?"
        },
        "prompt": "Asocia cada estructura celular con su función.",
        "pairs": {
          "pair:rtg-2026:m15:aula-01:i2:1": {
            "left": "Núcleo",
            "right": "Almacena el ADN y dirige las actividades celulares"
          },
          "pair:rtg-2026:m15:aula-01:i2:2": {
            "left": "Membrana plasmática",
            "right": "Separa el interior del exterior y controla el paso de sustancias"
          },
          "pair:rtg-2026:m15:aula-01:i2:3": {
            "left": "Mitocondria",
            "right": "Usa la energía de los nutrientes para producir ATP"
          },
          "pair:rtg-2026:m15:aula-01:i2:4": {
            "left": "Lisosoma",
            "right": "Digiere material dañado o extraño"
          }
        }
      },
      "interaction:rtg-2026:m15:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Usa el banco de palabras para completar el nombre de cada estructura.",
        "help": "Un espacio trata sobre energía; el otro, sobre información genética.",
        "feedback": {
          "correct": "Sí. La mitocondria produce ATP y el núcleo almacena el ADN.",
          "incorrect": "Separa las dos funciones. Una estructura produce ATP y el centro de control celular almacena el ADN."
        },
        "prompt": "Usa el banco de palabras para completar el nombre de cada estructura.",
        "segments": [
          "Usa la energía de los nutrientes para producir ATP: ",
          ". Almacena el ADN: ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m15:aula-01:i3:1": "mitocondria",
          "token:rtg-2026:m15:aula-01:i3:4": "ribosoma",
          "token:rtg-2026:m15:aula-01:i3:3": "membrana plasmática",
          "token:rtg-2026:m15:aula-01:i3:5": "lisosoma",
          "token:rtg-2026:m15:aula-01:i3:2": "núcleo"
        }
      },
      "interaction:rtg-2026:m15:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Una célula perdió la capacidad de controlar lo que entra y sale de ella. ¿Qué parte falló?",
        "help": "Busca la estructura que forma la frontera de la célula.",
        "feedback": {
          "correct": "Sí. Separa el interior del exterior y controla qué sustancias pasan.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Una célula perdió la capacidad de controlar lo que entra y sale de ella. ¿Qué parte falló?",
        "options": {
          "option:rtg-2026:m15:aula-01:i4:a": {
            "label": "El núcleo, que almacena el ADN",
            "explanation": "El núcleo guarda el ADN y dirige la célula. Busca el límite que regula lo que pasa."
          },
          "option:rtg-2026:m15:aula-01:i4:b": {
            "label": "La mitocondria, que produce ATP",
            "explanation": "La mitocondria aporta ATP. Piensa en la estructura que forma la frontera celular."
          },
          "option:rtg-2026:m15:aula-01:i4:c": {
            "label": "El lisosoma, que digiere material",
            "explanation": "El lisosoma digiere material dañado dentro de la célula. Otra estructura regula entradas y salidas."
          },
          "option:rtg-2026:m15:aula-01:i4:d": {
            "label": "La membrana plasmática",
            "explanation": "Sí. Separa el interior del exterior y controla qué sustancias pasan."
          }
        }
      },
      "interaction:rtg-2026:m15:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Duda compara la célula con una fábrica para un paciente ficticio. Decide si cada afirmación es verdadera o falsa.",
        "help": "Pregúntate qué estructura cumple realmente cada función.",
        "feedback": {
          "correct": "Asociaste cada parte con su función.",
          "incorrect": "Revisa el concepto. Para cada afirmación, pregúntate qué estructura realiza esa tarea."
        },
        "prompt": "Duda compara la célula con una fábrica para un paciente ficticio. Decide si cada afirmación es verdadera o falsa.",
        "statements": {
          "statement:rtg-2026:m15:aula-01:i5:1": {
            "text": "Los ribosomas fabrican proteínas.",
            "explanation": "Sí. En los ribosomas la célula ensambla las proteínas."
          },
          "statement:rtg-2026:m15:aula-01:i5:2": {
            "text": "El núcleo usa los nutrientes para producir ATP.",
            "explanation": "Las mitocondrias producen ATP con la energía de los nutrientes. El núcleo almacena el ADN."
          },
          "statement:rtg-2026:m15:aula-01:i5:3": {
            "text": "Los lisosomas digieren material dañado.",
            "explanation": "Sí. Contienen enzimas que descomponen material dañado o extraño."
          },
          "statement:rtg-2026:m15:aula-01:i5:4": {
            "text": "La membrana plasmática guarda el ADN celular.",
            "explanation": "El núcleo almacena el ADN. La membrana plasmática forma la frontera de la célula."
          }
        }
      },
      "step:rtg-2026:m15:aula-01:fecho": {
        "kind": "presentation",
        "title": "Cada parte tiene una función",
        "body": "Ya puedes nombrar las estructuras que dirigen la célula, controlan su frontera, producen ATP y proteínas, y digieren material.",
        "dialogue": {
          "lines": [
            {
              "text": "Saber qué hace cada parte te da la base para entender los tejidos y la radiación."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m15:aula-02": {
      "step:rtg-2026:m15:aula-02:abertura": {
        "kind": "presentation",
        "title": "El ciclo celular y la división",
        "body": "Ordenar las fases del ciclo celular e identificar en cuál se copia el ADN.",
        "dialogue": {
          "setting": "Aula de clase",
          "lines": [
            {
              "text": "El docente dijo que la célula copia su ADN antes de dividirse. ¿Dónde y cuándo ocurre eso?"
            },
            {
              "text": "Sin esa copia, cada célula hija recibiría solo la mitad de lo que necesita."
            },
            {
              "text": "Cada fase tiene una función. ¿Cuál viene primero y qué logra cada una?"
            }
          ]
        }
      },
      "step:rtg-2026:m15:aula-02:conceito": {
        "kind": "presentation",
        "title": "Interfase y mitosis",
        "body": "El ciclo celular tiene dos partes. Durante la interfase, la célula crece y cumple su trabajo habitual. Sus fases son G1, S y G2, en ese orden. La célula copia su ADN en la fase S. En la mitosis, el núcleo se divide en cuatro etapas: profase, metafase, anafase y telofase. La citocinesis divide el citoplasma y completa la separación en dos células. Las células resultantes son genéticamente idénticas a la célula original. Este proceso sostiene el crecimiento, la reparación y la reposición. Algunas células, como la mayoría de las neuronas, rara vez se dividen.",
        "keyPoints": [
          "La interfase incluye G1, S y G2. La célula copia su ADN en la fase S.",
          "La mitosis pasa por profase, metafase, anafase y telofase.",
          "La mitosis produce dos células genéticamente idénticas."
        ]
      },
      "interaction:rtg-2026:m15:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda el núcleo de la lección anterior. ¿Qué contiene?",
        "help": "Recuerda cuál es el centro de control celular.",
        "feedback": {
          "correct": "Sí. El núcleo almacena el ADN y dirige las actividades celulares.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda el núcleo de la lección anterior. ¿Qué contiene?",
        "options": {
          "option:rtg-2026:m15:aula-02:i1:a": {
            "label": "El ADN de la célula",
            "explanation": "Sí. El núcleo almacena el ADN y dirige las actividades celulares."
          },
          "option:rtg-2026:m15:aula-02:i1:b": {
            "label": "Energía en forma de ATP",
            "explanation": "Las mitocondrias aportan el ATP. Piensa en qué función cumple el núcleo."
          },
          "option:rtg-2026:m15:aula-02:i1:c": {
            "label": "Enzimas que digieren material",
            "explanation": "Las enzimas digestivas se encuentran en los lisosomas."
          },
          "option:rtg-2026:m15:aula-02:i1:d": {
            "label": "El límite entre el interior y el exterior",
            "explanation": "Ese límite lo forma la membrana plasmática."
          }
        }
      },
      "interaction:rtg-2026:m15:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena las etapas del ciclo celular en la secuencia enseñada en esta lección.",
        "help": "La célula copia su ADN antes de dividirse.",
        "feedback": {
          "correct": "Sí. La célula copia su ADN antes de que el núcleo se divida.",
          "incorrect": "Primero la célula crece, luego copia su ADN y se prepara para dividirse. El núcleo se divide al final."
        },
        "prompt": "Ordena las etapas del ciclo celular en la secuencia enseñada en esta lección.",
        "items": {
          "item:rtg-2026:m15:aula-02:i2:2": "S: la célula copia su ADN",
          "item:rtg-2026:m15:aula-02:i2:1": "G1: la célula crece y realiza su trabajo habitual",
          "item:rtg-2026:m15:aula-02:i2:3": "G2: la célula se prepara para dividirse",
          "item:rtg-2026:m15:aula-02:i2:4": "Mitosis: el núcleo se divide"
        }
      },
      "interaction:rtg-2026:m15:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Decide si cada afirmación sobre el ciclo celular y la mitosis es verdadera o falsa.",
        "help": "¿En qué fase copia la célula su ADN?",
        "feedback": {
          "correct": "Separaste correctamente los eventos de la interfase y de la mitosis.",
          "incorrect": "La célula copia su ADN en la fase S. El núcleo se divide después, en la mitosis."
        },
        "prompt": "Decide si cada afirmación sobre el ciclo celular y la mitosis es verdadera o falsa.",
        "statements": {
          "statement:rtg-2026:m15:aula-02:i3:1": {
            "text": "La mitosis produce dos células genéticamente idénticas a la original.",
            "explanation": "Sí. Las células del cuerpo se dividen por mitosis para originar dos células genéticamente idénticas."
          },
          "statement:rtg-2026:m15:aula-02:i3:2": {
            "text": "La célula copia su ADN en la profase, la primera etapa de la mitosis.",
            "explanation": "La célula copia su ADN antes, durante la fase S de la interfase."
          },
          "statement:rtg-2026:m15:aula-02:i3:3": {
            "text": "La fase S forma parte de la interfase.",
            "explanation": "Sí. La interfase comprende G1, S y G2, y precede a la mitosis."
          },
          "statement:rtg-2026:m15:aula-02:i3:4": {
            "text": "La mayoría de las neuronas rara vez se dividen.",
            "explanation": "Sí. Cada tipo celular se divide con una frecuencia distinta."
          }
        }
      },
      "interaction:rtg-2026:m15:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Una célula acaba de terminar la fase G2. ¿Qué ocurre a continuación?",
        "help": "G2 prepara a la célula para dividirse.",
        "feedback": {
          "correct": "Sí. Después de G2, el núcleo se divide en la mitosis.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Una célula acaba de terminar la fase G2. ¿Qué ocurre a continuación?",
        "options": {
          "option:rtg-2026:m15:aula-02:i4:a": {
            "label": "La fase S",
            "explanation": "La fase S ocurre antes de G2. Revisa el orden del ciclo."
          },
          "option:rtg-2026:m15:aula-02:i4:b": {
            "label": "La fase G1",
            "explanation": "G1 es la primera fase después de que termina la división."
          },
          "option:rtg-2026:m15:aula-02:i4:c": {
            "label": "La mitosis",
            "explanation": "Sí. Después de G2, el núcleo se divide en la mitosis."
          },
          "option:rtg-2026:m15:aula-02:i4:d": {
            "label": "La replicación del ADN",
            "explanation": "La célula ya copió su ADN durante la fase S."
          }
        }
      },
      "interaction:rtg-2026:m15:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En una herida hay que reponer células de la superficie. ¿Qué debe ocurrir antes de que una de ellas se divida?",
        "help": "Cada célula hija necesita un juego completo de ADN.",
        "feedback": {
          "correct": "Sí. La célula debe copiar su ADN para que cada célula hija reciba un juego completo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En una herida hay que reponer células de la superficie. ¿Qué debe ocurrir antes de que una de ellas se divida?",
        "options": {
          "option:rtg-2026:m15:aula-02:i5:a": {
            "label": "Las cromátidas se separan en la anafase",
            "explanation": "Eso sucede durante la mitosis, después de la replicación del ADN."
          },
          "option:rtg-2026:m15:aula-02:i5:b": {
            "label": "La célula copia su ADN en la fase S",
            "explanation": "Sí. La célula debe copiar su ADN para que cada célula hija reciba un juego completo."
          },
          "option:rtg-2026:m15:aula-02:i5:c": {
            "label": "La interfase termina antes de copiar el ADN",
            "explanation": "La interfase incluye la fase S, cuando la célula copia su ADN."
          },
          "option:rtg-2026:m15:aula-02:i5:d": {
            "label": "Se forman dos células en la citocinesis",
            "explanation": "La citocinesis ocurre al final de la división celular."
          }
        }
      },
      "step:rtg-2026:m15:aula-02:fecho": {
        "kind": "presentation",
        "title": "Copiar y luego dividir",
        "body": "Ya puedes ordenar las fases del ciclo e identificar la fase S como el momento en que la célula copia su ADN, antes de la mitosis.",
        "dialogue": {
          "lines": [
            {
              "text": "Primero copiar, después dividir. Ese orden se mantiene en todo el ciclo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m15:aula-03": {
      "step:rtg-2026:m15:aula-03:abertura": {
        "kind": "presentation",
        "title": "Los cuatro tipos de tejido",
        "body": "Clasificar ejemplos como tejido epitelial, conjuntivo, muscular o nervioso.",
        "dialogue": {
          "setting": "Laboratorio de histología",
          "lines": [
            {
              "text": "Este portaobjetos parece una mezcla de todo. ¿Cómo distingo la piel, el hueso y el músculo?"
            },
            {
              "text": "Fíjate en la función que cumplen las células juntas. Un tejido es un grupo de células que colaboran en una tarea."
            },
            {
              "text": "Hay cuatro tipos básicos de tejido. Veamos qué hace cada uno y dónde lo encontramos."
            }
          ]
        }
      },
      "step:rtg-2026:m15:aula-03:conceito": {
        "kind": "presentation",
        "title": "Los cuatro tipos básicos de tejido",
        "body": "El tejido epitelial cubre superficies, reviste cavidades y forma glándulas. Son ejemplos la epidermis y el revestimiento intestinal. El tejido conjuntivo une, sostiene y protege estructuras, como el hueso, el tendón y la grasa. El tejido muscular se contrae para producir movimiento y presenta tres tipos: esquelético, liso y cardíaco. El tejido nervioso transmite impulsos electroquímicos y forma gran parte del encéfalo, la médula espinal y los nervios. Fíjate en la función celular: cubrir, unir, contraerse o transmitir señales.",
        "keyPoints": [
          "El tejido epitelial cubre superficies y reviste cavidades.",
          "El tejido conjuntivo une y sostiene estructuras.",
          "El tejido muscular se contrae; el nervioso transmite impulsos."
        ]
      },
      "interaction:rtg-2026:m15:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Aprendiste que la célula copia su ADN en una fase concreta. ¿Cuál es?",
        "help": "Piensa en la fase cuyo nombre proviene de síntesis.",
        "feedback": {
          "correct": "Sí. La S viene de síntesis, el momento en que la célula copia su ADN.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Aprendiste que la célula copia su ADN en una fase concreta. ¿Cuál es?",
        "options": {
          "option:rtg-2026:m15:aula-03:i1:a": {
            "label": "La fase S de la interfase",
            "explanation": "Sí. La S viene de síntesis, el momento en que la célula copia su ADN."
          },
          "option:rtg-2026:m15:aula-03:i1:b": {
            "label": "La anafase de la mitosis",
            "explanation": "En la anafase se separan las cromátidas; las copias ya están hechas."
          },
          "option:rtg-2026:m15:aula-03:i1:c": {
            "label": "G1, la fase de crecimiento",
            "explanation": "En G1 la célula crece y cumple su trabajo normal."
          },
          "option:rtg-2026:m15:aula-03:i1:d": {
            "label": "La citocinesis, al final de la división",
            "explanation": "La citocinesis divide el citoplasma."
          }
        }
      },
      "interaction:rtg-2026:m15:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada estructura según su tipo de tejido.",
        "help": "Piensa en la función de cada estructura: cubrir, sostener o contraerse.",
        "feedback": {
          "correct": "Clasificaste las estructuras por su función: cubrir y revestir, unir y sostener, o contraerse.",
          "incorrect": "Pregúntate qué hace cada estructura: ¿cubre o reviste, une y sostiene, o se contrae?"
        },
        "prompt": "Clasifica cada estructura según su tipo de tejido.",
        "categories": {
          "group:rtg-2026:m15:aula-03:i2:a": "Epitelial",
          "group:rtg-2026:m15:aula-03:i2:b": "Conjuntivo",
          "group:rtg-2026:m15:aula-03:i2:c": "Muscular"
        },
        "items": {
          "item:rtg-2026:m15:aula-03:i2:5": "Capa contráctil del corazón",
          "item:rtg-2026:m15:aula-03:i2:3": "Hueso",
          "item:rtg-2026:m15:aula-03:i2:6": "Bíceps del brazo",
          "item:rtg-2026:m15:aula-03:i2:2": "Revestimiento del intestino delgado",
          "item:rtg-2026:m15:aula-03:i2:4": "Tendón",
          "item:rtg-2026:m15:aula-03:i2:1": "Epidermis de la piel"
        }
      },
      "interaction:rtg-2026:m15:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada tipo de tejido con su función principal.",
        "help": "Empieza por el tejido que transmite impulsos.",
        "feedback": {
          "correct": "Asociaste cada tipo de tejido con su función.",
          "incorrect": "Recuerda las cuatro funciones: cubrir, unir, contraerse y transmitir señales."
        },
        "prompt": "Asocia cada tipo de tejido con su función principal.",
        "pairs": {
          "pair:rtg-2026:m15:aula-03:i3:1": {
            "left": "Epitelial",
            "right": "Cubre superficies, reviste cavidades y forma glándulas"
          },
          "pair:rtg-2026:m15:aula-03:i3:2": {
            "left": "Conjuntivo",
            "right": "Une, sostiene y protege otras partes"
          },
          "pair:rtg-2026:m15:aula-03:i3:3": {
            "left": "Muscular",
            "right": "Se contrae para producir movimiento"
          },
          "pair:rtg-2026:m15:aula-03:i3:4": {
            "left": "Nervioso",
            "right": "Transmite impulsos entre regiones del cuerpo"
          }
        }
      },
      "interaction:rtg-2026:m15:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: ¿Qué tipo de tejido se encuentra en el encéfalo, la médula espinal y los nervios?",
        "help": "¿Qué tejido transmite impulsos electroquímicos?",
        "feedback": {
          "correct": "Sí. El tejido nervioso conduce impulsos entre distintas regiones del cuerpo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué tipo de tejido se encuentra en el encéfalo, la médula espinal y los nervios?",
        "options": {
          "option:rtg-2026:m15:aula-03:i4:a": {
            "label": "Tejido epitelial",
            "explanation": "El tejido epitelial cubre y reviste. Piensa en el tejido que conduce impulsos."
          },
          "option:rtg-2026:m15:aula-03:i4:b": {
            "label": "Tejido conjuntivo",
            "explanation": "El tejido conjuntivo une y sostiene estructuras."
          },
          "option:rtg-2026:m15:aula-03:i4:c": {
            "label": "Tejido muscular",
            "explanation": "El tejido muscular se contrae. Piensa en la función que comparten el encéfalo, la médula espinal y los nervios."
          },
          "option:rtg-2026:m15:aula-03:i4:d": {
            "label": "Tejido nervioso",
            "explanation": "Sí. El tejido nervioso conduce impulsos entre distintas regiones del cuerpo."
          }
        }
      },
      "interaction:rtg-2026:m15:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Duda etiquetó varios tejidos en un atlas de imagen. Decide si cada etiqueta es correcta.",
        "help": "Fíjate en qué función cumple cada ejemplo.",
        "feedback": {
          "correct": "Relacionaste cada estructura con la función de su tejido. Estructuras vecinas pueden pertenecer a tejidos distintos.",
          "incorrect": "Pregúntate qué hace cada estructura: ¿cubre, une, se contrae o transmite señales? Estar junto a un músculo no convierte a un tendón en tejido muscular."
        },
        "prompt": "Duda etiquetó varios tejidos en un atlas de imagen. Decide si cada etiqueta es correcta.",
        "statements": {
          "statement:rtg-2026:m15:aula-03:i5:1": {
            "text": "Un tendón que une el músculo al hueso es tejido muscular.",
            "explanation": "El tendón une el músculo al hueso, pero es tejido conjuntivo porque une y sostiene estructuras."
          },
          "statement:rtg-2026:m15:aula-03:i5:2": {
            "text": "El revestimiento intestinal es tejido epitelial.",
            "explanation": "Sí. El tejido epitelial reviste cavidades, incluido el interior del intestino."
          },
          "statement:rtg-2026:m15:aula-03:i5:3": {
            "text": "El encéfalo está formado por tejido epitelial.",
            "explanation": "El encéfalo contiene tejido nervioso. El tejido epitelial cubre superficies y reviste cavidades."
          },
          "statement:rtg-2026:m15:aula-03:i5:4": {
            "text": "La médula espinal contiene tejido nervioso.",
            "explanation": "Sí. El tejido nervioso del encéfalo, la médula espinal y los nervios transmite impulsos."
          }
        }
      },
      "step:rtg-2026:m15:aula-03:fecho": {
        "kind": "presentation",
        "title": "Cuatro tejidos, cuatro funciones",
        "body": "Ya puedes identificar el tipo de tejido de una estructura a partir de la función que cumple.",
        "dialogue": {
          "lines": [
            {
              "text": "Cuando miras una imagen, te sirve saber qué tejidos forman los órganos que ves. Todo empieza aquí."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m15:aula-04": {
      "step:rtg-2026:m15:aula-04:abertura": {
        "kind": "presentation",
        "title": "De la célula al sistema de órganos",
        "body": "Situar órganos y sistemas en el nivel correcto de organización corporal y asociar cada sistema a su función.",
        "dialogue": {
          "setting": "Aula de anatomía",
          "lines": [
            {
              "text": "¿El estómago es un órgano o un sistema? ¿Y el sistema digestivo completo?"
            },
            {
              "text": "Están en niveles distintos. El estómago es una pieza; el sistema reúne las demás piezas que trabajan con él."
            },
            {
              "text": "Empecemos por una célula, subamos hasta el organismo entero y veamos qué hace cada sistema."
            }
          ]
        }
      },
      "step:rtg-2026:m15:aula-04:conceito": {
        "kind": "presentation",
        "title": "Niveles de organización y sistemas",
        "body": "Las células forman tejidos, los tejidos forman órganos y los órganos trabajan juntos en sistemas de órganos. Todos los sistemas juntos constituyen el organismo. Cada sistema cumple una función. El sistema cardiovascular lleva oxígeno y nutrientes a los tejidos. El sistema respiratorio incorpora oxígeno a la sangre y elimina dióxido de carbono. El sistema digestivo procesa los alimentos. El sistema urinario regula el agua y elimina desechos de la sangre. El sistema esquelético sostiene el cuerpo. El sistema nervioso detecta y procesa información.",
        "keyPoints": [
          "Los niveles son célula, tejido, órgano, sistema de órganos y organismo.",
          "Los tejidos forman un órgano; los órganos cooperan en un sistema.",
          "Cada sistema de órganos cumple una función específica."
        ]
      },
      "interaction:rtg-2026:m15:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: ¿Qué tejido de la lección anterior une, sostiene y protege otras estructuras?",
        "help": "Piensa en el hueso, el tendón y la grasa.",
        "feedback": {
          "correct": "Sí. El hueso, el tendón y la grasa son ejemplos de tejido conjuntivo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué tejido de la lección anterior une, sostiene y protege otras estructuras?",
        "options": {
          "option:rtg-2026:m15:aula-04:i1:a": {
            "label": "Tejido conjuntivo",
            "explanation": "Sí. El hueso, el tendón y la grasa son ejemplos de tejido conjuntivo."
          },
          "option:rtg-2026:m15:aula-04:i1:b": {
            "label": "Tejido epitelial",
            "explanation": "El tejido epitelial cubre y reviste superficies."
          },
          "option:rtg-2026:m15:aula-04:i1:c": {
            "label": "Tejido muscular",
            "explanation": "El tejido muscular se contrae. Recuerda la función de unir y sostener."
          },
          "option:rtg-2026:m15:aula-04:i1:d": {
            "label": "Tejido nervioso",
            "explanation": "El tejido nervioso transmite impulsos."
          }
        }
      },
      "interaction:rtg-2026:m15:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los niveles de organización del cuerpo de menor a mayor.",
        "help": "Cada nivel reúne varios componentes del nivel justo inferior.",
        "feedback": {
          "correct": "Sí. Cada nivel agrupa elementos del nivel anterior.",
          "incorrect": "Las células forman tejidos, los tejidos forman órganos, los órganos cooperan en sistemas y todos los sistemas forman el organismo."
        },
        "prompt": "Ordena los niveles de organización del cuerpo de menor a mayor.",
        "items": {
          "item:rtg-2026:m15:aula-04:i2:3": "Órgano",
          "item:rtg-2026:m15:aula-04:i2:4": "Sistema de órganos",
          "item:rtg-2026:m15:aula-04:i2:1": "Célula",
          "item:rtg-2026:m15:aula-04:i2:2": "Tejido",
          "item:rtg-2026:m15:aula-04:i2:5": "Organismo"
        }
      },
      "interaction:rtg-2026:m15:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada sistema de órganos con su función.",
        "help": "Empieza por el sistema que procesa los alimentos.",
        "feedback": {
          "correct": "Asociaste cada sistema con su función.",
          "incorrect": "Piensa en la tarea de cada sistema: transporte, intercambio de gases, digestión o filtración de la sangre."
        },
        "prompt": "Asocia cada sistema de órganos con su función.",
        "pairs": {
          "pair:rtg-2026:m15:aula-04:i3:1": {
            "left": "Cardiovascular",
            "right": "Lleva oxígeno y nutrientes a los tejidos"
          },
          "pair:rtg-2026:m15:aula-04:i3:2": {
            "left": "Respiratorio",
            "right": "Incorpora oxígeno a la sangre y elimina dióxido de carbono"
          },
          "pair:rtg-2026:m15:aula-04:i3:3": {
            "left": "Digestivo",
            "right": "Procesa los alimentos para que el cuerpo los aproveche"
          },
          "pair:rtg-2026:m15:aula-04:i3:4": {
            "left": "Urinario",
            "right": "Regula el agua y elimina desechos de la sangre"
          }
        }
      },
      "interaction:rtg-2026:m15:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: Selecciona todas las afirmaciones verdaderas sobre la organización del cuerpo.",
        "help": "Fíjate en qué se agrupa para formar cada nivel.",
        "feedback": {
          "correct": "Seleccionaste las tres afirmaciones verdaderas y dejaste fuera las dos falsas.",
          "incorrect": "Repasa la escala: célula, tejido, órgano, sistema de órganos. Cada nivel combina partes del nivel anterior y un órgano reúne más de un tejido."
        },
        "prompt": "Selecciona todas las afirmaciones verdaderas sobre la organización del cuerpo.",
        "options": {
          "option:rtg-2026:m15:aula-04:i4:a": {
            "label": "Un órgano está formado por un solo tipo de tejido",
            "explanation": "Un órgano contiene varios tipos de tejido."
          },
          "option:rtg-2026:m15:aula-04:i4:b": {
            "label": "Un órgano reúne tejidos con una función compartida",
            "explanation": "Sí. Los distintos tejidos que forman un órgano trabajan juntos para cumplir una tarea."
          },
          "option:rtg-2026:m15:aula-04:i4:c": {
            "label": "Un sistema reúne órganos que trabajan en conjunto",
            "explanation": "Sí. Los órganos de un sistema cooperan para realizar una función compleja."
          },
          "option:rtg-2026:m15:aula-04:i4:d": {
            "label": "Un sistema es un nivel menor que una célula",
            "explanation": "Un sistema es un nivel mayor, formado por varios órganos."
          },
          "option:rtg-2026:m15:aula-04:i4:e": {
            "label": "Un tejido es un conjunto de células semejantes",
            "explanation": "Sí. Muchas células semejantes se organizan juntas para formar un tejido."
          }
        }
      },
      "interaction:rtg-2026:m15:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Los pulmones y las vías respiratorias trabajan juntos para llevar oxígeno a la sangre. ¿Qué nivel de organización forman?",
        "help": "Observa que hay varios órganos trabajando hacia una misma función.",
        "feedback": {
          "correct": "Sí. Varios órganos que cooperan forman un sistema de órganos, en este caso el sistema respiratorio.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Los pulmones y las vías respiratorias trabajan juntos para llevar oxígeno a la sangre. ¿Qué nivel de organización forman?",
        "options": {
          "option:rtg-2026:m15:aula-04:i5:a": {
            "label": "Un sistema de órganos",
            "explanation": "Sí. Varios órganos que cooperan forman un sistema de órganos, en este caso el sistema respiratorio."
          },
          "option:rtg-2026:m15:aula-04:i5:b": {
            "label": "Un tejido",
            "explanation": "Un tejido es un grupo de células semejantes; es un nivel mucho menor."
          },
          "option:rtg-2026:m15:aula-04:i5:c": {
            "label": "Una célula",
            "explanation": "La célula es el nivel más básico."
          },
          "option:rtg-2026:m15:aula-04:i5:d": {
            "label": "Un único órgano aislado",
            "explanation": "Este conjunto incluye varios órganos que cooperan entre sí."
          }
        }
      },
      "step:rtg-2026:m15:aula-04:fecho": {
        "kind": "presentation",
        "title": "Cómo se organiza el cuerpo",
        "body": "Ya puedes ubicar una estructura en el nivel correcto y asociar cada sistema de órganos con su función.",
        "dialogue": {
          "lines": [
            {
              "text": "Cuando ves un órgano en una imagen, puedes identificar a qué sistema pertenece."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m15:aula-05": {
      "step:rtg-2026:m15:aula-05:abertura": {
        "kind": "presentation",
        "title": "Por qué los tejidos responden de forma distinta",
        "body": "Hoy aprenderás a explicar por qué las células que se dividen con frecuencia tienden a ser más sensibles a la radiación.",
        "dialogue": {
          "setting": "Sala de estudio",
          "lines": [
            {
              "text": "Si todos los tejidos están hechos de células, ¿por qué la radiación no los afecta a todos por igual?"
            },
            {
              "text": "Buena pregunta. ¿Qué acabas de aprender sobre lo que cambia de un tejido a otro?"
            },
            {
              "text": "Recuerda la lección del ciclo celular. Unas células se dividen mucho más seguido que otras."
            }
          ]
        }
      },
      "step:rtg-2026:m15:aula-05:conceito": {
        "kind": "presentation",
        "title": "División celular y radiosensibilidad",
        "body": "En 1906, Bergonié y Tribondeau relacionaron la radiosensibilidad de un tejido con la frecuencia de división de sus células: cuanto más se dividen, más sensible tiende a ser el tejido. Esta regla se considera desde hace tiempo una primera aproximación con muchas excepciones. Las dosis altas pueden afectar la médula ósea y el revestimiento intestinal, que renuevan células sin pausa. La causa principal es la pérdida de las células madre inmaduras encargadas de esa reposición. La sensibilidad también varía mucho entre personas. La regla describe tendencias generales y no predice la respuesta individual.",
        "keyPoints": [
          "Las células que se dividen con mayor frecuencia tienden a ser más sensibles.",
          "La regla es una primera aproximación con excepciones.",
          "Describe tendencias de los tejidos y no predice el caso de una persona."
        ]
      },
      "interaction:rtg-2026:m15:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior viste que un sistema reúne varios órganos. ¿Qué compone un órgano?",
        "help": "Un órgano está en el nivel entre tejido y sistema.",
        "feedback": {
          "correct": "Exacto. Un órgano está formado por varios tejidos.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior viste que un sistema reúne varios órganos. ¿Qué compone un órgano?",
        "options": {
          "option:rtg-2026:m15:aula-05:i1:a": {
            "label": "Varios tejidos que trabajan juntos",
            "explanation": "Exacto. Un órgano está formado por varios tejidos."
          },
          "option:rtg-2026:m15:aula-05:i1:b": {
            "label": "Varias células de un solo tipo",
            "explanation": "Las células semejantes forman un tejido, un nivel por debajo del órgano."
          },
          "option:rtg-2026:m15:aula-05:i1:c": {
            "label": "Varios sistemas del cuerpo",
            "explanation": "Los sistemas están formados por órganos."
          },
          "option:rtg-2026:m15:aula-05:i1:d": {
            "label": "Solo varios orgánulos",
            "explanation": "Los orgánulos están dentro de una célula."
          }
        }
      },
      "interaction:rtg-2026:m15:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: Según la regla de Bergonié y Tribondeau, ¿qué tejido tiende a ser más sensible a la radiación?",
        "help": "La regla vincula la sensibilidad con la frecuencia de división celular.",
        "feedback": {
          "correct": "Exacto. Según la regla, mayor división celular tiende a implicar mayor sensibilidad.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Según la regla de Bergonié y Tribondeau, ¿qué tejido tiende a ser más sensible a la radiación?",
        "context": "Duda dibuja dos tejidos hipotéticos en la pizarra. El tejido A repone células de forma constante, como el revestimiento intestinal. El tejido B tiene células que rara vez se dividen, como la mayoría de las neuronas.",
        "options": {
          "option:rtg-2026:m15:aula-05:i2:a": {
            "label": "El que tiene células que rara vez se dividen",
            "explanation": "La regla indica lo contrario: las células que rara vez se dividen tienden a ser menos sensibles."
          },
          "option:rtg-2026:m15:aula-05:i2:b": {
            "label": "El que repone células de forma constante",
            "explanation": "Exacto. Según la regla, mayor división celular tiende a implicar mayor sensibilidad."
          },
          "option:rtg-2026:m15:aula-05:i2:c": {
            "label": "Ambos tienen la misma sensibilidad",
            "explanation": "La regla vincula la sensibilidad con la división celular, por lo que ambos tejidos tienden a diferir."
          },
          "option:rtg-2026:m15:aula-05:i2:d": {
            "label": "Ninguno es sensible a la radiación",
            "explanation": "La regla compara tendencias de sensibilidad entre tejidos; ambos pueden ser sensibles."
          }
        }
      },
      "interaction:rtg-2026:m15:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: Selecciona todas las características que indican mayor sensibilidad según la regla.",
        "help": "Busca señales de división y reposición frecuentes.",
        "feedback": {
          "correct": "Identificaste las tres características: división celular, renovación rápida y dependencia de células madre.",
          "incorrect": "Repasa el concepto. Busca la división frecuente y la renovación celular rápida."
        },
        "prompt": "Selecciona todas las características que indican mayor sensibilidad según la regla.",
        "options": {
          "option:rtg-2026:m15:aula-05:i3:a": {
            "label": "Rara vez se divide, como la mayoría de las neuronas",
            "explanation": "Una división menos frecuente tiende a asociarse con menor sensibilidad."
          },
          "option:rtg-2026:m15:aula-05:i3:b": {
            "label": "Tiene muchas células en división",
            "explanation": "Exacto. La regla vincula la sensibilidad con la división celular."
          },
          "option:rtg-2026:m15:aula-05:i3:c": {
            "label": "Se renueva rápido, como el revestimiento intestinal",
            "explanation": "Exacto. Las dosis altas pueden afectar tejidos que renuevan sus células con rapidez."
          },
          "option:rtg-2026:m15:aula-05:i3:d": {
            "label": "Tiene pocas células en división y baja reposición",
            "explanation": "Poca división y baja reposición apuntan a una menor sensibilidad."
          },
          "option:rtg-2026:m15:aula-05:i3:e": {
            "label": "Depende de células madre inmaduras para renovarse",
            "explanation": "Exacto. La pérdida de células madre inmaduras es la causa principal de esos efectos con dosis altas."
          }
        }
      },
      "interaction:rtg-2026:m15:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Decide si cada afirmación sobre la sensibilidad de los tejidos es verdadera o falsa.",
        "help": "La regla expresa una tendencia sin dar una cifra exacta.",
        "feedback": {
          "correct": "Reconociste que la regla describe una tendencia general.",
          "incorrect": "Repasa el concepto. La regla es una primera aproximación y la sensibilidad varía entre personas."
        },
        "prompt": "Decide si cada afirmación sobre la sensibilidad de los tejidos es verdadera o falsa.",
        "statements": {
          "statement:rtg-2026:m15:aula-05:i4:1": {
            "text": "La regla de Bergonié y Tribondeau vincula sensibilidad y división celular.",
            "explanation": "Verdadero. La regla de 1906 relaciona la sensibilidad con la proliferación celular."
          },
          "statement:rtg-2026:m15:aula-05:i4:2": {
            "text": "La regla mide la sensibilidad exacta de cada tejido en toda situación.",
            "explanation": "Falso. La regla se considera una primera aproximación con numerosas excepciones."
          },
          "statement:rtg-2026:m15:aula-05:i4:3": {
            "text": "Las dosis altas pueden afectar células madre en la médula ósea.",
            "explanation": "Verdadero. Las células madre de la médula ósea están entre las que mueren ante dosis altas."
          },
          "statement:rtg-2026:m15:aula-05:i4:4": {
            "text": "La sensibilidad es idéntica en todas las personas ante una misma dosis.",
            "explanation": "Falso. La sensibilidad varía mucho entre personas, y los niños son especialmente sensibles."
          }
        }
      },
      "interaction:rtg-2026:m15:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la capa basal de la piel las células se dividen para reponer la superficie. Según la regla, ¿esta capa tiende a ser más o menos sensible que un tejido que rara vez se divide?",
        "help": "Piensa en cuántas células se dividen en la capa basal.",
        "feedback": {
          "correct": "Exacto. Las células se dividen en la capa basal y la regla relaciona la división con la sensibilidad.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la capa basal de la piel las células se dividen para reponer la superficie. Según la regla, ¿esta capa tiende a ser más o menos sensible que un tejido que rara vez se divide?",
        "options": {
          "option:rtg-2026:m15:aula-05:i5:a": {
            "label": "Más sensible porque sus células se dividen",
            "explanation": "Exacto. Las células se dividen en la capa basal y la regla relaciona la división con la sensibilidad."
          },
          "option:rtg-2026:m15:aula-05:i5:b": {
            "label": "Menos sensible porque la piel es una superficie",
            "explanation": "El factor relevante aquí es la división celular; estar en la superficie no define la sensibilidad."
          },
          "option:rtg-2026:m15:aula-05:i5:c": {
            "label": "Igual de sensible porque todos los tejidos responden igual",
            "explanation": "Los tejidos responden de manera distinta y la regla describe esa diferencia."
          },
          "option:rtg-2026:m15:aula-05:i5:d": {
            "label": "Sin relación con la frecuencia con que se dividen",
            "explanation": "La regla vincula directamente la sensibilidad con la frecuencia de división celular."
          }
        }
      },
      "step:rtg-2026:m15:aula-05:fecho": {
        "kind": "presentation",
        "title": "Una tendencia con excepciones",
        "body": "Ya puedes explicar por qué los tejidos con división celular frecuente tienden a ser más sensibles, sin predecir cómo responderá una persona en particular.",
        "dialogue": {
          "lines": [
            {
              "text": "Esto te prepara para estudiar efectos biológicos: conceptos generales, no pronósticos individuales."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m15:aula-06": {
      "step:rtg-2026:m15:aula-06:abertura": {
        "kind": "presentation",
        "title": "De la biología a la protección radiológica",
        "body": "Hoy conectarás la sensibilidad de los tejidos con tu papel como estudiante: explicar el concepto general y pedir apoyo al equipo.",
        "dialogue": {
          "setting": "Sala de espera simulada",
          "lines": [
            {
              "text": "Traje a mi nieto de 6 años para su examen. He oído que los niños son más sensibles. ¿Es verdad?",
              "name": "Sra. Marta"
            },
            {
              "text": "Entiendo la idea general, pero no sé qué puedo decirle sobre el caso de él."
            },
            {
              "text": "Buena pregunta. ¿Qué puedes explicar y qué debes derivar al equipo?"
            }
          ]
        }
      },
      "step:rtg-2026:m15:aula-06:conceito": {
        "kind": "presentation",
        "title": "De los conceptos a la práctica",
        "body": "La radiosensibilidad varía entre tejidos y entre personas, y los niños y lactantes son especialmente sensibles. Puedes explicar ese concepto general. El equipo responsable del examen evalúa el riesgo individual, decide si continuar o posponer el estudio y responde dudas sobre posibles efectos. Sigue el protocolo de protección radiológica del servicio. Si surge información nueva, como un posible embarazo, o tienes dudas sobre un caso, detente, describe lo que observaste y pide apoyo al equipo.",
        "keyPoints": [
          "Explica el concepto general sin hacer pronósticos individuales.",
          "Sigue el protocolo de protección radiológica del servicio.",
          "Si surge información nueva o tienes dudas, detente y consulta al equipo."
        ]
      },
      "interaction:rtg-2026:m15:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior, ¿con qué vinculó la regla la sensibilidad de un tejido?",
        "help": "Recuerda la relación con el ciclo celular.",
        "feedback": {
          "correct": "Exacto. Una división celular más frecuente tiende a implicar mayor sensibilidad.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior, ¿con qué vinculó la regla la sensibilidad de un tejido?",
        "options": {
          "option:rtg-2026:m15:aula-06:i1:a": {
            "label": "Con la frecuencia de división celular",
            "explanation": "Exacto. Una división celular más frecuente tiende a implicar mayor sensibilidad."
          },
          "option:rtg-2026:m15:aula-06:i1:b": {
            "label": "Con el tamaño de sus células",
            "explanation": "La regla no toma en cuenta el tamaño celular."
          },
          "option:rtg-2026:m15:aula-06:i1:c": {
            "label": "Con su color visto al microscopio",
            "explanation": "La regla no considera el color. Repasa el concepto."
          },
          "option:rtg-2026:m15:aula-06:i1:d": {
            "label": "Con su profundidad dentro del cuerpo",
            "explanation": "La regla no considera la profundidad."
          }
        }
      },
      "interaction:rtg-2026:m15:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada punto según lo que un estudiante puede explicar y lo que corresponde al equipo.",
        "help": "¿Se trata de un concepto general o de un paciente específico?",
        "feedback": {
          "correct": "Puedes explicar el concepto general. El equipo atiende los casos individuales.",
          "incorrect": "Pregúntate de qué trata cada punto: ¿es un concepto general, un pronóstico o una decisión sobre un paciente concreto?"
        },
        "prompt": "Clasifica cada punto según lo que un estudiante puede explicar y lo que corresponde al equipo.",
        "categories": {
          "group:rtg-2026:m15:aula-06:i2:a": "Puedo explicarlo",
          "group:rtg-2026:m15:aula-06:i2:b": "Consultar al equipo"
        },
        "items": {
          "item:rtg-2026:m15:aula-06:i2:1": "Los tejidos difieren en su sensibilidad.",
          "item:rtg-2026:m15:aula-06:i2:5": "Si este paciente presentará algún efecto",
          "item:rtg-2026:m15:aula-06:i2:3": "El riesgo individual de este paciente",
          "item:rtg-2026:m15:aula-06:i2:2": "Los niños y lactantes son especialmente sensibles.",
          "item:rtg-2026:m15:aula-06:i2:4": "Si conviene realizar o posponer el examen"
        }
      },
      "interaction:rtg-2026:m15:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cómo le respondes a la Sra. Marta?",
        "help": "Puedes explicar el concepto general; el equipo responde sobre un paciente concreto.",
        "feedback": {
          "correct": "Exacto. Explicas el concepto general y dejas el caso individual en manos del equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo le respondes a la Sra. Marta?",
        "context": "En la simulación, la Sra. Marta trae a su nieto Pedrito, de 6 años, para un examen y pregunta: \"¿La radiación le hará daño?\".",
        "options": {
          "option:rtg-2026:m15:aula-06:i3:a": {
            "label": "Garantizar que el examen no implica ningún riesgo para su nieto.",
            "explanation": "Un estudiante no puede garantizar la ausencia total de riesgo."
          },
          "option:rtg-2026:m15:aula-06:i3:b": {
            "label": "Decirle que tendrá algún efecto dentro de unos años.",
            "explanation": "Predecir un efecto para una persona concreta está fuera de tu papel."
          },
          "option:rtg-2026:m15:aula-06:i3:c": {
            "label": "Explicar el concepto general y derivar la consulta al equipo.",
            "explanation": "Exacto. Explicas el concepto general y dejas el caso individual en manos del equipo."
          },
          "option:rtg-2026:m15:aula-06:i3:d": {
            "label": "Cambiar el examen del niño por tu cuenta para protegerlo.",
            "explanation": "Cambiar el examen es una decisión del equipo."
          }
        }
      },
      "interaction:rtg-2026:m15:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Decide si cada afirmación sobre el papel del estudiante es verdadera o falsa.",
        "help": "¿Explica un principio general o hace una promesa sobre una persona?",
        "feedback": {
          "correct": "Distinguiste explicar un concepto de predecir una respuesta individual.",
          "incorrect": "Repasa el concepto. Puedes explicar principios generales; el equipo maneja decisiones y pronósticos sobre casos concretos."
        },
        "prompt": "Decide si cada afirmación sobre el papel del estudiante es verdadera o falsa.",
        "statements": {
          "statement:rtg-2026:m15:aula-06:i4:1": {
            "text": "El estudiante debe predecir los efectos de la radiación en un paciente concreto.",
            "explanation": "Falso. Los pronósticos individuales corresponden al equipo."
          },
          "statement:rtg-2026:m15:aula-06:i4:2": {
            "text": "Explicar que la sensibilidad varía entre personas forma parte de tu papel.",
            "explanation": "Verdadero. La variación entre personas es un concepto general que puedes explicar."
          },
          "statement:rtg-2026:m15:aula-06:i4:3": {
            "text": "Si tienes dudas sobre un caso, pide apoyo al equipo.",
            "explanation": "Verdadero. En la simulación, describe lo que observaste y solicita ayuda al equipo."
          },
          "statement:rtg-2026:m15:aula-06:i4:4": {
            "text": "La mejor manera de tranquilizar a alguien es asegurar que no pasará nada.",
            "explanation": "Falso. Nadie puede prometer que no habrá ningún efecto."
          }
        }
      },
      "interaction:rtg-2026:m15:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cómo debes actuar ahora?",
        "help": "Una información nueva sobre la paciente cambia la situación.",
        "feedback": {
          "correct": "Exacto. Comunica la información nueva al equipo para que siga el protocolo del servicio.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo debes actuar ahora?",
        "context": "En una simulación supervisada, justo antes de la exposición, una paciente ficticia, la Sra. Rita, dice: \"Creo que podría estar embarazada\".",
        "options": {
          "option:rtg-2026:m15:aula-06:i5:a": {
            "label": "Detenerte, informar lo que dijo y pedir apoyo al equipo.",
            "explanation": "Exacto. Comunica la información nueva al equipo para que siga el protocolo del servicio."
          },
          "option:rtg-2026:m15:aula-06:i5:b": {
            "label": "Continuar el examen y registrar el dato después.",
            "explanation": "Continuar impide que el equipo reciba esa información a tiempo."
          },
          "option:rtg-2026:m15:aula-06:i5:c": {
            "label": "Decidir por tu cuenta si el examen debe realizarse.",
            "explanation": "Decidir si se realiza el examen queda fuera del papel del estudiante."
          },
          "option:rtg-2026:m15:aula-06:i5:d": {
            "label": "Tranquilizarla diciendo que no pasa nada y continuar.",
            "explanation": "Tranquilizar a la paciente sin consultar al equipo deja sin resolver la duda."
          }
        }
      },
      "step:rtg-2026:m15:aula-06:fecho": {
        "kind": "presentation",
        "title": "Explicar el concepto e involucrar al equipo",
        "body": "Ya puedes explicar la sensibilidad a la radiación en términos generales y llevar al equipo las dudas sobre pacientes individuales.",
        "dialogue": {
          "lines": [
            {
              "text": "Así aplicas lo que aprendiste de biología en una práctica segura."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m15:aula-01:c1": {
      "prompt": "¿Qué estructura celular usa enzimas para digerir material dañado o extraño?",
      "options": {
        "option:rtg-2026:m15:aula-01:c1:a": "El núcleo",
        "option:rtg-2026:m15:aula-01:c1:b": "La mitocondria",
        "option:rtg-2026:m15:aula-01:c1:c": "El lisosoma",
        "option:rtg-2026:m15:aula-01:c1:d": "El ribosoma"
      },
      "feedback": {
        "correct": "Sí. Contiene enzimas digestivas.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m15:aula-01:c2": {
      "prompt": "¿Qué estructura celular fabrica proteínas?",
      "options": {
        "option:rtg-2026:m15:aula-01:c2:a": "El ribosoma",
        "option:rtg-2026:m15:aula-01:c2:b": "La membrana plasmática",
        "option:rtg-2026:m15:aula-01:c2:c": "El lisosoma",
        "option:rtg-2026:m15:aula-01:c2:d": "La mitocondria"
      },
      "feedback": {
        "correct": "Sí. Allí es donde la célula ensambla las proteínas.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m15:aula-02:c1": {
      "prompt": "¿Cuál es el resultado cuando una célula del cuerpo se divide por mitosis?",
      "options": {
        "option:rtg-2026:m15:aula-02:c1:a": "Cuatro células diferentes entre sí",
        "option:rtg-2026:m15:aula-02:c1:b": "Dos células genéticamente idénticas a la original",
        "option:rtg-2026:m15:aula-02:c1:c": "Una célula con el doble de ADN",
        "option:rtg-2026:m15:aula-02:c1:d": "Dos células con la mitad de los orgánulos habituales"
      },
      "feedback": {
        "correct": "Sí. La mitosis origina dos células idénticas para el crecimiento, la reparación y la reposición.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m15:aula-02:c2": {
      "prompt": "¿Cuál de estas células rara vez se divide?",
      "options": {
        "option:rtg-2026:m15:aula-02:c2:a": "Las células del revestimiento intestinal",
        "option:rtg-2026:m15:aula-02:c2:b": "Las células de la capa basal de la piel",
        "option:rtg-2026:m15:aula-02:c2:c": "Las células de un tejido en reparación",
        "option:rtg-2026:m15:aula-02:c2:d": "La mayoría de las neuronas"
      },
      "feedback": {
        "correct": "Sí. La mayoría de las neuronas rara vez se dividen o nunca lo hacen.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m15:aula-03:c1": {
      "prompt": "Un tejido reviste el interior de un órgano hueco y forma glándulas. ¿De qué tejido se trata?",
      "options": {
        "option:rtg-2026:m15:aula-03:c1:a": "Tejido epitelial",
        "option:rtg-2026:m15:aula-03:c1:b": "Tejido conjuntivo",
        "option:rtg-2026:m15:aula-03:c1:c": "Tejido muscular",
        "option:rtg-2026:m15:aula-03:c1:d": "Tejido nervioso"
      },
      "feedback": {
        "correct": "Sí. El tejido epitelial cubre, reviste y forma glándulas.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m15:aula-03:c2": {
      "prompt": "¿A qué tipo de tejido pertenece la grasa que acolcha partes del cuerpo?",
      "options": {
        "option:rtg-2026:m15:aula-03:c2:a": "Tejido epitelial",
        "option:rtg-2026:m15:aula-03:c2:b": "Tejido nervioso",
        "option:rtg-2026:m15:aula-03:c2:c": "Tejido conjuntivo",
        "option:rtg-2026:m15:aula-03:c2:d": "Tejido muscular"
      },
      "feedback": {
        "correct": "Sí. La grasa es tejido conjuntivo, igual que el hueso y el tendón.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m15:aula-04:c1": {
      "prompt": "¿Qué nivel de organización sigue inmediatamente después del tejido?",
      "options": {
        "option:rtg-2026:m15:aula-04:c1:a": "La célula",
        "option:rtg-2026:m15:aula-04:c1:b": "El sistema de órganos",
        "option:rtg-2026:m15:aula-04:c1:c": "El organismo",
        "option:rtg-2026:m15:aula-04:c1:d": "El órgano"
      },
      "feedback": {
        "correct": "Sí. Un órgano está compuesto por varios tejidos.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m15:aula-04:c2": {
      "prompt": "¿Qué sistema detecta y procesa información sensorial y activa respuestas en el cuerpo?",
      "options": {
        "option:rtg-2026:m15:aula-04:c2:a": "El sistema digestivo",
        "option:rtg-2026:m15:aula-04:c2:b": "El sistema nervioso",
        "option:rtg-2026:m15:aula-04:c2:c": "El sistema urinario",
        "option:rtg-2026:m15:aula-04:c2:d": "El sistema esquelético"
      },
      "feedback": {
        "correct": "Sí. Esa es una función del sistema nervioso.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m15:aula-05:c1": {
      "prompt": "Según la regla, ¿qué tejido tiende a ser más sensible?",
      "options": {
        "option:rtg-2026:m15:aula-05:c1:a": "El que tiene células que casi nunca se dividen",
        "option:rtg-2026:m15:aula-05:c1:b": "El que tiene muchas células en división",
        "option:rtg-2026:m15:aula-05:c1:c": "El que está compuesto solo por células muy grandes",
        "option:rtg-2026:m15:aula-05:c1:d": "El que se ubica a mayor profundidad en el cuerpo"
      },
      "feedback": {
        "correct": "Exacto. Una división celular más frecuente tiende a significar mayor sensibilidad.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m15:aula-05:c2": {
      "prompt": "¿Cómo debe interpretarse la regla de Bergonié y Tribondeau?",
      "options": {
        "option:rtg-2026:m15:aula-05:c2:a": "Como medida exacta de la radiosensibilidad de cada tejido",
        "option:rtg-2026:m15:aula-05:c2:b": "Como prueba de que todas las personas responden igual",
        "option:rtg-2026:m15:aula-05:c2:c": "Como pronóstico de lo que ocurrirá en una persona",
        "option:rtg-2026:m15:aula-05:c2:d": "Como una primera aproximación con excepciones"
      },
      "feedback": {
        "correct": "Exacto. La literatura la trata como una primera aproximación con numerosas excepciones.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m15:aula-06:c1": {
      "prompt": "¿Qué debes hacer cuando no puedes responder una pregunta sobre el caso concreto de un paciente?",
      "options": {
        "option:rtg-2026:m15:aula-06:c1:a": "Estimar el riesgo individual según los tejidos expuestos.",
        "option:rtg-2026:m15:aula-06:c1:b": "Explicar el concepto general y consultar al equipo.",
        "option:rtg-2026:m15:aula-06:c1:c": "Decir que no existe ningún riesgo para el paciente.",
        "option:rtg-2026:m15:aula-06:c1:d": "Cambiar el examen por tu cuenta."
      },
      "feedback": {
        "correct": "Exacto. El equipo atiende los casos individuales.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m15:aula-06:c2": {
      "prompt": "¿Cuál afirmación es un concepto general que un estudiante puede explicar?",
      "options": {
        "option:rtg-2026:m15:aula-06:c2:a": "La sensibilidad varía entre los distintos tejidos.",
        "option:rtg-2026:m15:aula-06:c2:b": "Este paciente tendrá efectos en el intestino.",
        "option:rtg-2026:m15:aula-06:c2:c": "El riesgo para este niño es bajo.",
        "option:rtg-2026:m15:aula-06:c2:d": "Este examen debe cancelarse."
      },
      "feedback": {
        "correct": "Exacto. Es un concepto general sobre tejidos que no predice qué le ocurrirá a nadie.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m15:aula-01": {
      "hook": "Completa la frase: el ADN se almacena en el...",
      "guided": {
        "prompt": "¿Qué parte de la célula almacena el ADN?",
        "options": {
          "option:rtg-2026:m15:aula-01:rg:a": "La mitocondria",
          "option:rtg-2026:m15:aula-01:rg:b": "El núcleo",
          "option:rtg-2026:m15:aula-01:rg:c": "El lisosoma",
          "option:rtg-2026:m15:aula-01:rg:d": "La membrana plasmática"
        },
        "feedback": {
          "correct": "Sí. El ADN se almacena en el núcleo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Una célula necesita mucha energía para funcionar. ¿Qué orgánulo suministra el ATP?",
        "options": {
          "option:rtg-2026:m15:aula-01:rt:a": "El ribosoma",
          "option:rtg-2026:m15:aula-01:rt:b": "El núcleo celular",
          "option:rtg-2026:m15:aula-01:rt:c": "El lisosoma",
          "option:rtg-2026:m15:aula-01:rt:d": "La mitocondria"
        },
        "feedback": {
          "correct": "Sí. Usa la energía de los nutrientes para producir ATP.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m15:aula-02": {
      "hook": "Completa la frase: la célula copia su ADN en la...",
      "guided": {
        "prompt": "¿En qué fase copia la célula su ADN?",
        "options": {
          "option:rtg-2026:m15:aula-02:rg:a": "En la profase",
          "option:rtg-2026:m15:aula-02:rg:b": "En la anafase",
          "option:rtg-2026:m15:aula-02:rg:c": "En la fase S",
          "option:rtg-2026:m15:aula-02:rg:d": "En la citocinesis"
        },
        "feedback": {
          "correct": "Sí. La S viene de síntesis, la fase en que la célula copia su ADN.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "¿Qué hace una célula durante la fase G1?",
        "options": {
          "option:rtg-2026:m15:aula-02:rt:a": "Crece y realiza su trabajo habitual",
          "option:rtg-2026:m15:aula-02:rt:b": "Divide su núcleo en dos partes",
          "option:rtg-2026:m15:aula-02:rt:c": "Copia todo su ADN",
          "option:rtg-2026:m15:aula-02:rt:d": "Separa las cromátidas hermanas"
        },
        "feedback": {
          "correct": "Sí. G1 es una fase de crecimiento y actividad normal.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m15:aula-03": {
      "hook": "Completa la frase: el tejido que se contrae para producir movimiento es el...",
      "guided": {
        "prompt": "¿Qué tejido se contrae para producir movimiento?",
        "options": {
          "option:rtg-2026:m15:aula-03:rg:a": "Tejido epitelial",
          "option:rtg-2026:m15:aula-03:rg:b": "Tejido conjuntivo",
          "option:rtg-2026:m15:aula-03:rg:c": "Tejido nervioso",
          "option:rtg-2026:m15:aula-03:rg:d": "Tejido muscular"
        },
        "feedback": {
          "correct": "Sí. El tejido muscular responde a señales y se contrae.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un tendón une el músculo al hueso y brinda soporte. ¿A qué tipo de tejido pertenece?",
        "options": {
          "option:rtg-2026:m15:aula-03:rt:a": "Tejido muscular",
          "option:rtg-2026:m15:aula-03:rt:b": "Tejido conjuntivo",
          "option:rtg-2026:m15:aula-03:rt:c": "Tejido epitelial",
          "option:rtg-2026:m15:aula-03:rt:d": "Tejido nervioso"
        },
        "feedback": {
          "correct": "Sí. El tendón es un ejemplo de tejido conjuntivo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m15:aula-04": {
      "hook": "Completa la frase: un conjunto de órganos que trabajan juntos forma un...",
      "guided": {
        "prompt": "¿Cómo se llama un conjunto de órganos que cooperan para cumplir una función?",
        "options": {
          "option:rtg-2026:m15:aula-04:rg:a": "Tejido",
          "option:rtg-2026:m15:aula-04:rg:b": "Célula",
          "option:rtg-2026:m15:aula-04:rg:c": "Sistema de órganos",
          "option:rtg-2026:m15:aula-04:rg:d": "Orgánulo celular"
        },
        "feedback": {
          "correct": "Sí. Un sistema de órganos reúne órganos que cooperan entre sí.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "¿Qué sistema lleva oxígeno y nutrientes a los tejidos?",
        "options": {
          "option:rtg-2026:m15:aula-04:rt:a": "El sistema cardiovascular",
          "option:rtg-2026:m15:aula-04:rt:b": "El sistema urinario",
          "option:rtg-2026:m15:aula-04:rt:c": "El sistema digestivo",
          "option:rtg-2026:m15:aula-04:rt:d": "El sistema esquelético"
        },
        "feedback": {
          "correct": "Sí. Esa es una función del sistema cardiovascular.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m15:aula-05": {
      "hook": "Completa la frase: según la regla de Bergonié y Tribondeau, la sensibilidad se vincula con la...",
      "guided": {
        "prompt": "Según la regla de Bergonié y Tribondeau, ¿con qué se relaciona la sensibilidad de un tejido?",
        "options": {
          "option:rtg-2026:m15:aula-05:rg:a": "El color de sus células",
          "option:rtg-2026:m15:aula-05:rg:b": "El nombre del órgano al que pertenece",
          "option:rtg-2026:m15:aula-05:rg:c": "Cuántas horas duerme la persona",
          "option:rtg-2026:m15:aula-05:rg:d": "La frecuencia con que se dividen sus células"
        },
        "feedback": {
          "correct": "Exacto. La regla relaciona la sensibilidad con la división celular.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "El revestimiento intestinal renueva sus células de manera constante. ¿Qué sugiere la regla?",
        "options": {
          "option:rtg-2026:m15:aula-05:rt:a": "Tiende a ser menos sensible que las neuronas.",
          "option:rtg-2026:m15:aula-05:rt:b": "Su renovación celular no se relaciona con la radiosensibilidad.",
          "option:rtg-2026:m15:aula-05:rt:c": "Tiende a ser más sensible.",
          "option:rtg-2026:m15:aula-05:rt:d": "Su sensibilidad es exactamente igual a la del hueso."
        },
        "feedback": {
          "correct": "Exacto. La renovación celular rápida señala mayor sensibilidad.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m15:aula-06": {
      "hook": "Completa la frase: si alguien pregunta por su caso concreto, explico el concepto general y...",
      "guided": {
        "prompt": "Alguien pregunta si su examen le causará algún efecto. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m15:aula-06:rg:a": "Predecir qué efecto tendrá el examen en esta persona.",
          "option:rtg-2026:m15:aula-06:rg:b": "Prometer que no habrá ningún efecto en su caso.",
          "option:rtg-2026:m15:aula-06:rg:c": "Explicar el concepto general y consultar al equipo.",
          "option:rtg-2026:m15:aula-06:rg:d": "Cambiar el examen por tu cuenta para protegerla."
        },
        "feedback": {
          "correct": "Exacto. Derivas el caso individual al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En la simulación, un paciente cuenta que se hizo una radiografía ayer y pregunta si puede hacerse el examen hoy. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m15:aula-06:rt:a": "Decirle que sí porque fue un solo examen.",
          "option:rtg-2026:m15:aula-06:rt:b": "Decirle que debe esperar algunos días.",
          "option:rtg-2026:m15:aula-06:rt:c": "Anotarlo y avisar al equipo al final del turno.",
          "option:rtg-2026:m15:aula-06:rt:d": "Detenerte, informar lo que dijo y pedir apoyo."
        },
        "feedback": {
          "correct": "Exacto. Informa al equipo sobre cualquier dato nuevo antes de seguir.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
