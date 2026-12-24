// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M02_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m02",
  "unitId": "unit:rtg-2026:m02",
  "contentVersion": "rtg-2026-m02-v1",
  "locale": "es",
  "materialSha256": "21a4fe215729dadf3e274e41baea3959283d0de9df8028b979a4e8266308c89e",
  "presentation": {
    "title": "Cuerpo, orientación y lenguaje",
    "description": "Aprende a usar la posición anatómica, la lateralidad, los marcadores de lado, los planos, las cavidades y las regiones para orientar una imagen nueva por tu cuenta.",
    "unitTitle": "Cuerpo, orientación y lenguaje",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Cuerpo, orientación y lenguaje."
    }
  },
  "activities": {
    "activity:rtg-2026:m02:aula-01": {
      "step:rtg-2026:m02:aula-01:abertura": {
        "kind": "presentation",
        "title": "Posición anatómica y vistas frontal y posterior",
        "body": "Hoy aprenderás a reconocer en qué lado de la pantalla aparece cada lado del cuerpo al observarlo de frente o de espaldas.",
        "dialogue": {
          "setting": "Laboratorio didáctico con un maniquí anatómico",
          "lines": [
            {
              "text": "Lia, levanté la mano derecha del maniquí y quedó a mi izquierda. ¿De qué derecha estamos hablando?"
            },
            {
              "text": "Buena pregunta. Primero dime: ¿el maniquí está de frente o de espaldas hacia ti?"
            },
            {
              "text": "Descubramos de quién es esa derecha y qué cambia cuando miras desde el otro lado."
            }
          ]
        }
      },
      "step:rtg-2026:m02:aula-01:conceito": {
        "kind": "presentation",
        "title": "¿De quién es la derecha?",
        "body": "La anatomía usa una postura estándar llamada posición anatómica: de pie, mirando al frente, con los brazos a los lados y las palmas hacia adelante. Estos términos siguen aplicándose aunque la persona esté recostada. La derecha y la izquierda siempre pertenecen al cuerpo que describes, no a quien observa. Por eso, empieza por verificar la vista. De frente, la derecha de la persona aparece a tu izquierda. De espaldas, ambos miran en la misma dirección, así que los lados coinciden.",
        "keyPoints": [
          "Usa la posición anatómica como referencia en cualquier postura.",
          "La derecha y la izquierda pertenecen al cuerpo que describes.",
          "De frente, los lados se invierten respecto a los tuyos; de espaldas, coinciden."
        ]
      },
      "interaction:rtg-2026:m02:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la unidad M01. En la simulación, ¿cómo verificas la identidad del paciente antes de hacer cualquier otra cosa?",
        "help": "¿De dónde deben venir los identificadores: de la persona, del papel o de la sala?",
        "feedback": {
          "correct": "Pediste a la persona que dijera sus identificadores y los comparaste con el registro. Así verificas la identidad antes de comenzar.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la unidad M01. En la simulación, ¿cómo verificas la identidad del paciente antes de hacer cualquier otra cosa?",
        "options": {
          "option:rtg-2026:m02:aula-01:i1:a": {
            "label": "Revisar el número de cama en el mapa del servicio.",
            "explanation": "El número de cama indica dónde está alguien, no quién es. Pídele que diga sus identificadores y compáralos con el registro."
          },
          "option:rtg-2026:m02:aula-01:i1:b": {
            "label": "Pedir nombre completo y nacimiento, y comparar.",
            "explanation": "Pediste a la persona que dijera sus identificadores y los comparaste con el registro. Así verificas la identidad antes de comenzar."
          },
          "option:rtg-2026:m02:aula-01:i1:c": {
            "label": "Preguntar si es el Sr. Jorge y esperar un sí.",
            "explanation": "Darle el nombre primero facilita que asienta por error. Pídele que diga su propio nombre."
          },
          "option:rtg-2026:m02:aula-01:i1:d": {
            "label": "Leer el nombre en la etiqueta sobre la camilla.",
            "explanation": "La etiqueta puede estar en el lugar equivocado. Compárala siempre con lo que la persona declara."
          }
        }
      },
      "interaction:rtg-2026:m02:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Duda se coloca de frente a ti y levanta la mano derecha. Juzga cada afirmación sobre la vista antes de comprobarlo.",
        "help": "Imagina estrechar la mano derecha de alguien que está de frente a ti. ¿Hacia qué lado extiendes el brazo?",
        "feedback": {
          "correct": "Usaste la vista para orientarte: de frente los lados se invierten y de espaldas coinciden. La mano es de ella; el campo visual es tuyo.",
          "incorrect": "Revisa la vista otra vez: de frente, la derecha de la persona queda a tu izquierda; de espaldas, los lados coinciden. Ser diestro o zurdo no influye."
        },
        "prompt": "Duda se coloca de frente a ti y levanta la mano derecha. Juzga cada afirmación sobre la vista antes de comprobarlo.",
        "statements": {
          "statement:rtg-2026:m02:aula-01:i2:1": {
            "text": "Cuando Duda está de frente, su mano derecha aparece a tu izquierda.",
            "explanation": "Verdadero: estar frente a frente invierte los lados desde la perspectiva del observador, así que su derecha queda a tu izquierda."
          },
          "statement:rtg-2026:m02:aula-01:i2:2": {
            "text": "Cuando Duda está de frente, su mano derecha aparece a tu derecha, igual que en tu propio cuerpo.",
            "explanation": "Falso: tus lados solo coinciden cuando ambos miran hacia el mismo lado, como en una vista de espaldas. De frente se invierten."
          },
          "statement:rtg-2026:m02:aula-01:i2:3": {
            "text": "Cuando Duda está de espaldas, sus lados coinciden con los tuyos.",
            "explanation": "Verdadero: al mirar de espaldas, ambos miran en la misma dirección y los lados coinciden."
          },
          "statement:rtg-2026:m02:aula-01:i2:4": {
            "text": "El lado en que aparece su mano depende de si eres diestro o zurdo.",
            "explanation": "Falso: la mano con la que escribes no cambia nada. Usa el lado del cuerpo de Duda y la dirección hacia la que mira."
          }
        }
      },
      "interaction:rtg-2026:m02:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Usa el banco de palabras para completar la frase sobre los lados del cuerpo.",
        "help": "Empieza por los lados del propio cuerpo y luego piensa en cómo los muestra cada vista.",
        "feedback": {
          "correct": "La derecha y la izquierda pertenecen al cuerpo que describes. La vista determina dónde aparece cada lado en la pantalla, pero el lado del cuerpo no cambia.",
          "incorrect": "Relee con atención: usa los lados del cuerpo descrito, en cualquier postura. Cambiar de lugar al observador no cambia los lados del cuerpo."
        },
        "prompt": "Usa el banco de palabras para completar la frase sobre los lados del cuerpo.",
        "segments": [
          "La derecha y la izquierda pertenecen al cuerpo ",
          ", y no a quien ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m02:aula-01:i3:4": "dibuja",
          "token:rtg-2026:m02:aula-01:i3:1": "descrito",
          "token:rtg-2026:m02:aula-01:i3:5": "duerme",
          "token:rtg-2026:m02:aula-01:i3:2": "observa",
          "token:rtg-2026:m02:aula-01:i3:3": "recostado"
        }
      },
      "interaction:rtg-2026:m02:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los pasos para ubicar un lado del cuerpo en la pantalla.",
        "help": "Para cada tarjeta pregúntate qué necesitas saber antes.",
        "feedback": {
          "correct": "Empieza siempre por la vista, porque es la que determina dónde aparece cada lado del cuerpo ante quien observa.",
          "incorrect": "Vuelve al primer paso: necesitas saber la vista antes de relacionar el cuerpo con la pantalla. La respuesta va al final."
        },
        "prompt": "Ordena los pasos para ubicar un lado del cuerpo en la pantalla.",
        "items": {
          "item:rtg-2026:m02:aula-01:i4:2": "Ubicar el lado indicado en el cuerpo de la persona",
          "item:rtg-2026:m02:aula-01:i4:1": "Leer qué vista indica el diagrama",
          "item:rtg-2026:m02:aula-01:i4:3": "Localizar ese lado a la izquierda o a la derecha de la pantalla",
          "item:rtg-2026:m02:aula-01:i4:4": "Nombrar el lado del cuerpo y la vista en tu respuesta"
        }
      },
      "interaction:rtg-2026:m02:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿En qué lado de tu campo visual está la rodilla derecha del Sr. Jorge?",
        "help": "Sus lados no cambian por estar de pie o recostado. Imagina levantar la cabecera de la mesa hasta ponerlo de pie: ¿quedaría de frente o de espaldas a ti?",
        "feedback": {
          "correct": "Al mirar desde los pies hacia la cabeza de alguien recostado boca arriba, sus lados se invierten respecto a los tuyos, igual que de frente.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿En qué lado de tu campo visual está la rodilla derecha del Sr. Jorge?",
        "context": "El Sr. Jorge es un paciente simulado recostado boca arriba sobre la mesa del laboratorio. Tú estás de pie a sus pies, mirando hacia su cabeza. Caio te dice: \"Coloca el apoyo junto a su rodilla derecha\".",
        "options": {
          "option:rtg-2026:m02:aula-01:i5:a": {
            "label": "A tu izquierda, como en una vista frontal.",
            "explanation": "Al mirar desde los pies hacia la cabeza de alguien recostado boca arriba, sus lados se invierten respecto a los tuyos, igual que de frente."
          },
          "option:rtg-2026:m02:aula-01:i5:b": {
            "label": "A tu derecha, porque está recostado.",
            "explanation": "Estar recostado no cambia su derecha ni su izquierda. Verifica desde dónde miras y hacia dónde está orientado."
          },
          "option:rtg-2026:m02:aula-01:i5:c": {
            "label": "A tu derecha, como en una vista de espaldas.",
            "explanation": "Los lados coincidirían si estuviera de espaldas hacia ti. Aquí está boca arriba. Revisa tu punto de vista."
          },
          "option:rtg-2026:m02:aula-01:i5:d": {
            "label": "No se puede saber con el paciente recostado.",
            "explanation": "Los términos siguen aplicándose aunque el paciente esté recostado. Usa la posición anatómica y el punto de observación indicado."
          }
        }
      },
      "step:rtg-2026:m02:aula-01:fecho": {
        "kind": "presentation",
        "title": "Mismo cuerpo, distinta posición en pantalla",
        "body": "Ahora puedes partir de la vista indicada para ubicar dónde aparece cada lado del cuerpo. Los lados del cuerpo no cambian, aunque cambie su posición en la pantalla.",
        "dialogue": {
          "lines": [
            {
              "text": "Si te desorientas, vuelve siempre a la pregunta: \"¿De quién es la derecha?\""
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m02:aula-02": {
      "step:rtg-2026:m02:aula-02:abertura": {
        "kind": "presentation",
        "title": "Lateralidad y marcadores de lado",
        "body": "Hoy aprenderás a comprobar si un marcador de lado coincide con el lado del paciente en la vista indicada.",
        "dialogue": {
          "setting": "Sala de control simulada",
          "lines": [
            {
              "text": "¿Ves la D en la esquina de esta imagen de práctica? Es lo primero que reviso."
            },
            {
              "text": "D de derecha. ¿Pero la derecha del paciente o el lado derecho de la pantalla?"
            },
            {
              "text": "Guarda esa pregunta. La usaremos para comprobar el marcador."
            }
          ]
        }
      },
      "step:rtg-2026:m02:aula-02:conceito": {
        "kind": "presentation",
        "title": "Lee el marcador según el lado del paciente",
        "body": "Un marcador de lado identifica qué lado del cuerpo muestra la imagen: D indica derecha e I indica izquierda. En equipos e imágenes internacionales también aparecen R (right) y L (left). Un marcador radiopaco se coloca en el campo antes de la exposición; una anotación digital se añade después. Usa la vista para localizar el lado del paciente en la pantalla. Si el marcador falta o no coincide con la solicitud, describe la discrepancia y avisa al equipo. No modifiques la imagen durante este ejercicio.",
        "keyPoints": [
          "D indica el lado derecho del cuerpo; I, el lado izquierdo (o R y L en sistemas internacionales).",
          "Usa la vista para ubicar el lado del paciente antes de comprobar el marcador.",
          "Si falta un marcador o es incoherente, haz una pausa, explica lo que ves y pide apoyo."
        ]
      },
      "interaction:rtg-2026:m02:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Repasa la lección anterior. En un diagrama de frente, ¿en qué lado de la pantalla aparece la mano derecha de la persona?",
        "help": "Recuerda el saludo de mano con alguien que está de frente a ti.",
        "feedback": {
          "correct": "De frente, la derecha de la persona aparece a la izquierda del observador. Esa es la base para comprobar marcadores.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Repasa la lección anterior. En un diagrama de frente, ¿en qué lado de la pantalla aparece la mano derecha de la persona?",
        "options": {
          "option:rtg-2026:m02:aula-02:i1:a": {
            "label": "A la derecha de la pantalla.",
            "explanation": "Ahí aparecería en una vista de espaldas. De frente, los lados se invierten. Revisa la vista otra vez."
          },
          "option:rtg-2026:m02:aula-02:i1:b": {
            "label": "A la izquierda de la pantalla.",
            "explanation": "De frente, la derecha de la persona aparece a la izquierda del observador. Esa es la base para comprobar marcadores."
          },
          "option:rtg-2026:m02:aula-02:i1:c": {
            "label": "En la mitad superior de la pantalla.",
            "explanation": "Arriba y abajo no indican nada sobre derecha e izquierda. Vuelve a comprobar la vista frontal."
          },
          "option:rtg-2026:m02:aula-02:i1:d": {
            "label": "En cualquier lado, según el aumento.",
            "explanation": "El aumento cambia el tamaño, no el lado. La relación depende de la vista indicada."
          }
        }
      },
      "interaction:rtg-2026:m02:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica los cuatro ejemplos de marcador según el lado del cuerpo que identifican.",
        "help": "Fíjate en la letra de cada ejemplo: ¿se refiere al lado derecho o al izquierdo del cuerpo?",
        "feedback": {
          "correct": "D identifica el lado derecho del cuerpo e I identifica el lado izquierdo. Tanto el marcador de plomo como la anotación digital nombran el lado del paciente.",
          "incorrect": "D corresponde a derecha e I corresponde a izquierda. Un marcador de plomo y una anotación digital con la misma letra identifican el mismo lado."
        },
        "prompt": "Clasifica los cuatro ejemplos de marcador según el lado del cuerpo que identifican.",
        "categories": {
          "group:rtg-2026:m02:aula-02:i2:a": "Lado derecho",
          "group:rtg-2026:m02:aula-02:i2:b": "Lado izquierdo"
        },
        "items": {
          "item:rtg-2026:m02:aula-02:i2:4": "Marcador digital I",
          "item:rtg-2026:m02:aula-02:i2:3": "Marcador digital D",
          "item:rtg-2026:m02:aula-02:i2:1": "Marcador de plomo D",
          "item:rtg-2026:m02:aula-02:i2:2": "Marcador de plomo I"
        }
      },
      "interaction:rtg-2026:m02:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Dos diagramas muestran a la misma persona de frente. En el diagrama A, la D está a la izquierda de la pantalla. En el diagrama B, la D está a la derecha. ¿Cuál coloca la D en el lado derecho del cuerpo?",
        "help": "Ubica primero la derecha de la persona y luego busca la D.",
        "feedback": {
          "correct": "De frente, la derecha de la persona queda a la izquierda de la pantalla, justo donde el diagrama A coloca la D.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Dos diagramas muestran a la misma persona de frente. En el diagrama A, la D está a la izquierda de la pantalla. En el diagrama B, la D está a la derecha. ¿Cuál coloca la D en el lado derecho del cuerpo?",
        "options": {
          "option:rtg-2026:m02:aula-02:i3:a": {
            "label": "El diagrama B.",
            "explanation": "En el B, la D está a la derecha de la pantalla. De frente, ahí aparece el lado izquierdo del cuerpo. Ubica primero la derecha de la persona."
          },
          "option:rtg-2026:m02:aula-02:i3:b": {
            "label": "Ambos diagramas.",
            "explanation": "En una misma vista, el lado derecho del cuerpo solo aparece en un lugar de la pantalla. Vuelve a comprobar cuál es."
          },
          "option:rtg-2026:m02:aula-02:i3:c": {
            "label": "Ningún diagrama.",
            "explanation": "Uno de los dos es coherente. Piensa otra vez: de frente, ¿dónde está la derecha de la persona?"
          },
          "option:rtg-2026:m02:aula-02:i3:d": {
            "label": "El diagrama A.",
            "explanation": "De frente, la derecha de la persona queda a la izquierda de la pantalla, justo donde el diagrama A coloca la D."
          }
        }
      },
      "interaction:rtg-2026:m02:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué debes hacer ante esta discrepancia?",
        "help": "¿El retraso en el laboratorio cambia lo que dicen la solicitud y el marcador?",
        "feedback": {
          "correct": "Informaste la discrepancia y pediste apoyo. Un marcador equivocado puede causar un error de lado, y el equipo decide cómo seguir.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué debes hacer ante esta discrepancia?",
        "context": "En la simulación, la solicitud dice \"muñeca izquierda\". La imagen de práctica muestra una muñeca con el marcador D. El laboratorio tiene retraso y Duda sugiere cambiar la letra en pantalla para ahorrar tiempo.",
        "options": {
          "option:rtg-2026:m02:aula-02:i4:a": {
            "label": "Cambiar la D por I en pantalla y seguir con la fila.",
            "explanation": "Cambiar la letra oculta la discrepancia y altera la información de la imagen. En este ejercicio no la corriges por tu cuenta."
          },
          "option:rtg-2026:m02:aula-02:i4:b": {
            "label": "Hacer una pausa, describir la discrepancia y llamar a Lia.",
            "explanation": "Informaste la discrepancia y pediste apoyo. Un marcador equivocado puede causar un error de lado, y el equipo decide cómo seguir."
          },
          "option:rtg-2026:m02:aula-02:i4:c": {
            "label": "Continuar, porque ambas muñecas se ven parecidas.",
            "explanation": "Continuar envía al flujo una imagen con un lado dudoso. Revisa de nuevo: la solicitud y el marcador no coinciden."
          },
          "option:rtg-2026:m02:aula-02:i4:d": {
            "label": "Borrar el marcador y dejar la imagen sin letra.",
            "explanation": "Sin marcador, nadie puede comprobar el lado después. ¿Qué necesita saber el equipo?"
          }
        }
      },
      "interaction:rtg-2026:m02:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: El Sr. Jorge está recostado boca arriba. Miras desde sus pies y el marcador I está a la derecha de la pantalla. Juzga cada afirmación.",
        "help": "Antes de mirar la letra, di dónde está la izquierda del cuerpo desde ese punto de observación.",
        "feedback": {
          "correct": "Comprobaste el marcador según el lado del cuerpo y el punto de observación, no según el lado de la pantalla.",
          "incorrect": "Un marcador identifica un lado en cualquier postura. Al mirar desde los pies de alguien recostado boca arriba, los lados se invierten respecto a los tuyos."
        },
        "prompt": "El Sr. Jorge está recostado boca arriba. Miras desde sus pies y el marcador I está a la derecha de la pantalla. Juzga cada afirmación.",
        "statements": {
          "statement:rtg-2026:m02:aula-02:i5:1": {
            "text": "Para comprobar la I, usa el lado de la pantalla y no el lado del cuerpo del paciente.",
            "explanation": "Falso: el marcador identifica el lado del cuerpo del paciente. Usa la vista y el lado corporal, no el lado de la pantalla."
          },
          "statement:rtg-2026:m02:aula-02:i5:2": {
            "text": "Visto desde sus pies, su izquierda aparece a la derecha de la pantalla, así que la I es coherente.",
            "explanation": "Verdadero: desde los pies de alguien recostado boca arriba, los lados se invierten respecto a los tuyos y su izquierda queda a la derecha."
          },
          "statement:rtg-2026:m02:aula-02:i5:3": {
            "text": "El marcador radiopaco se anota en la imagen después de la exposición.",
            "explanation": "Falso: el marcador radiopaco es una pieza física colocada en el campo antes de la exposición; la anotación digital se añade después."
          },
          "statement:rtg-2026:m02:aula-02:i5:4": {
            "text": "Cuando el paciente se recuesta, el cuerpo pierde derecha e izquierda y el marcador deja de servir.",
            "explanation": "Falso: el marcador sigue identificando un lado del cuerpo en cualquier postura. Comprueba siempre la vista."
          }
        }
      },
      "step:rtg-2026:m02:aula-02:fecho": {
        "kind": "presentation",
        "title": "Informar una discrepancia de marcador",
        "body": "Ahora puedes relacionar el marcador con el lado del cuerpo en la vista indicada y reconocer cuándo falta o no coincide. En ese caso, describes el problema y lo comunicas al equipo sin alterar la imagen.",
        "dialogue": {
          "lines": [
            {
              "text": "Letra pequeña, verificación grande. Vale los diez segundos."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m02:aula-03": {
      "step:rtg-2026:m02:aula-03:abertura": {
        "kind": "presentation",
        "title": "Planos corporales y cortes",
        "body": "Hoy aprenderás a nombrar el plano de un corte e indicar qué partes del cuerpo separa.",
        "dialogue": {
          "setting": "Laboratorio didáctico con un modelo de torso desmontable",
          "lines": [
            {
              "text": "Imagina un pan de molde. Se puede rebanar de tres maneras distintas y cada rebanada muestra algo diferente."
            },
            {
              "text": "¿En el cuerpo también? Siempre confundo coronal con sagital."
            },
            {
              "text": "Olvida los nombres por un segundo. Pregúntate qué dos partes separa ese plano."
            }
          ]
        }
      },
      "step:rtg-2026:m02:aula-03:conceito": {
        "kind": "presentation",
        "title": "Qué separa cada plano",
        "body": "Un plano es una superficie plana imaginaria que atraviesa el cuerpo. El plano sagital es vertical y separa la derecha de la izquierda; en la línea media se llama plano sagital medio. El plano coronal, o frontal, también es vertical y separa lo anterior de lo posterior. El plano transversal, o axial, es horizontal y separa lo superior de lo inferior. Un corte muestra una sección plana a través de uno de estos planos. La TC muestra cortes virtuales, y conocer el plano te permite saber qué partes del cuerpo estás viendo.",
        "keyPoints": [
          "Sagital: derecha e izquierda.",
          "Coronal o frontal: anterior y posterior.",
          "Transversal o axial: superior e inferior."
        ]
      },
      "interaction:rtg-2026:m02:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda el comienzo de la unidad. En posición anatómica, ¿hacia dónde miran las palmas de las manos?",
        "help": "Piensa en la postura de referencia que sirve para todos los términos: ¿hacia dónde mira todo el cuerpo?",
        "feedback": {
          "correct": "En posición anatómica, la persona está de pie, mirando al frente y con las palmas orientadas hacia adelante.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda el comienzo de la unidad. En posición anatómica, ¿hacia dónde miran las palmas de las manos?",
        "options": {
          "option:rtg-2026:m02:aula-03:i1:a": {
            "label": "Hacia atrás.",
            "explanation": "En la postura de referencia, todo el cuerpo mira hacia adelante, incluidas las palmas."
          },
          "option:rtg-2026:m02:aula-03:i1:b": {
            "label": "Hacia los muslos.",
            "explanation": "Esa es una postura relajada cotidiana. Recuerda la posición de las manos en la postura anatómica de referencia."
          },
          "option:rtg-2026:m02:aula-03:i1:c": {
            "label": "Hacia adelante.",
            "explanation": "En posición anatómica, la persona está de pie, mirando al frente y con las palmas orientadas hacia adelante."
          },
          "option:rtg-2026:m02:aula-03:i1:d": {
            "label": "Hacia arriba.",
            "explanation": "En posición anatómica los brazos descansan a los lados del cuerpo. Comprueba hacia dónde miran las palmas."
          }
        }
      },
      "interaction:rtg-2026:m02:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Juzga cada afirmación sobre los planos corporales antes de comprobarla en el modelo.",
        "help": "Imagina una hoja de papel vertical que entra por la nariz y sale por la nuca.",
        "feedback": {
          "correct": "Los planos sagitales separan derecha e izquierda, con el plano sagital medio en el centro. El coronal separa frente y espalda, y el transversal separa arriba y abajo.",
          "incorrect": "Vuelve a la pregunta de la Profa. Lia: ¿qué partes separa el plano? Tanto el sagital como el coronal son verticales, así que fíjate en qué queda a cada lado."
        },
        "prompt": "Juzga cada afirmación sobre los planos corporales antes de comprobarla en el modelo.",
        "statements": {
          "statement:rtg-2026:m02:aula-03:i2:1": {
            "text": "El plano sagital medio pasa por la línea media del cuerpo.",
            "explanation": "Verdadero: el plano sagital medio es vertical y divide el cuerpo por la línea media en mitades derecha e izquierda."
          },
          "statement:rtg-2026:m02:aula-03:i2:2": {
            "text": "El plano coronal, o frontal, es el que separa la parte superior del cuerpo de la parte inferior.",
            "explanation": "Falso: el plano coronal es vertical y separa lo anterior de lo posterior. El plano transversal separa arriba de abajo."
          },
          "statement:rtg-2026:m02:aula-03:i2:3": {
            "text": "El plano transversal es horizontal y separa arriba de abajo.",
            "explanation": "Verdadero: el plano transversal, o axial, es horizontal y separa la parte superior de la inferior."
          },
          "statement:rtg-2026:m02:aula-03:i2:4": {
            "text": "Un plano sagital es vertical y separa el lado derecho del izquierdo.",
            "explanation": "Verdadero: el plano sagital es vertical y divide el cuerpo en lado derecho y lado izquierdo."
          }
        }
      },
      "interaction:rtg-2026:m02:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada plano según el par de partes del cuerpo que separa.",
        "help": "Dos planos son verticales y uno es horizontal. Empieza por el horizontal.",
        "feedback": {
          "correct": "El plano sagital y el sagital medio separan derecha e izquierda. Coronal y frontal nombran el plano que separa anterior y posterior. Transversal y axial separan superior e inferior.",
          "incorrect": "Vuelve a comprobarlo: en cada plano, pregúntate qué queda a cada lado. Los dos planos verticales son los más fáciles de confundir."
        },
        "prompt": "Clasifica cada plano según el par de partes del cuerpo que separa.",
        "categories": {
          "group:rtg-2026:m02:aula-03:i3:a": "Derecha e izquierda",
          "group:rtg-2026:m02:aula-03:i3:b": "Anterior y posterior",
          "group:rtg-2026:m02:aula-03:i3:c": "Superior e inferior"
        },
        "items": {
          "item:rtg-2026:m02:aula-03:i3:2": "Plano coronal",
          "item:rtg-2026:m02:aula-03:i3:3": "Plano transversal",
          "item:rtg-2026:m02:aula-03:i3:6": "Plano axial",
          "item:rtg-2026:m02:aula-03:i3:5": "Plano frontal",
          "item:rtg-2026:m02:aula-03:i3:4": "Plano sagital medio",
          "item:rtg-2026:m02:aula-03:i3:1": "Plano sagital"
        }
      },
      "interaction:rtg-2026:m02:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Un modelo corporal de pie se muestra en cortes transversales de superior a inferior. Ordena las regiones que atraviesan los cortes.",
        "help": "Empieza por la región más cercana a la parte superior de la cabeza y baja paso a paso.",
        "feedback": {
          "correct": "Los cortes transversales se apilan de arriba hacia abajo. Cada corte queda inferior al anterior.",
          "incorrect": "Piensa en el sentido de la secuencia: superior va hacia la cabeza e inferior hacia los pies."
        },
        "prompt": "Un modelo corporal de pie se muestra en cortes transversales de superior a inferior. Ordena las regiones que atraviesan los cortes.",
        "items": {
          "item:rtg-2026:m02:aula-03:i4:4": "Abdomen",
          "item:rtg-2026:m02:aula-03:i4:3": "Tórax",
          "item:rtg-2026:m02:aula-03:i4:1": "Cabeza",
          "item:rtg-2026:m02:aula-03:i4:5": "Pelvis",
          "item:rtg-2026:m02:aula-03:i4:2": "Cuello"
        }
      },
      "interaction:rtg-2026:m02:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿A qué plano corresponde este corte?",
        "help": "¿Qué partes no aparecen en el corte? Busca las dos partes que el plano separa.",
        "feedback": {
          "correct": "El corte deja fuera lo que está por encima y por debajo de ese nivel. El plano transversal separa superior de inferior.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿A qué plano corresponde este corte?",
        "context": "Caio te muestra un corte del modelo de torso sin nombrar el plano. En él se ven estructuras de ambos lados del cuerpo y tanto de la parte anterior como de la posterior. Todas están al mismo nivel del tórax.",
        "options": {
          "option:rtg-2026:m02:aula-03:i5:a": {
            "label": "Al plano transversal (axial).",
            "explanation": "El corte deja fuera lo que está por encima y por debajo de ese nivel. El plano transversal separa superior de inferior."
          },
          "option:rtg-2026:m02:aula-03:i5:b": {
            "label": "Al plano sagital.",
            "explanation": "Un corte sagital mostraría estructuras superiores e inferiores, no derecha e izquierda juntas. Fíjate en qué queda fuera del corte."
          },
          "option:rtg-2026:m02:aula-03:i5:c": {
            "label": "Al plano coronal (frontal).",
            "explanation": "Un corte coronal mostraría arriba y abajo, pero no frente y espalda al mismo tiempo. Piensa en el nivel del corte."
          },
          "option:rtg-2026:m02:aula-03:i5:d": {
            "label": "Al plano sagital medio.",
            "explanation": "El plano sagital medio recorre la línea media y deja derecha e izquierda en lados opuestos. Revisa qué estructuras aparecen juntas."
          }
        }
      },
      "step:rtg-2026:m02:aula-03:fecho": {
        "kind": "presentation",
        "title": "Nombrar el plano por lo que separa",
        "body": "Observa qué separa un corte para nombrar su plano: sagital, coronal o transversal. Puedes aplicar el mismo razonamiento con modelos anatómicos e imágenes médicas.",
        "dialogue": {
          "lines": [
            {
              "text": "Pregunta qué separa el plano antes de intentar nombrarlo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m02:aula-04": {
      "step:rtg-2026:m02:aula-04:abertura": {
        "kind": "presentation",
        "title": "Órganos y sistemas del cuerpo",
        "body": "Aprende a ubicar un órgano por su cavidad, su sistema corporal y su posición respecto a una estructura vecina.",
        "dialogue": {
          "setting": "Sala de estudio con un atlas de anatomía abierto",
          "lines": [
            {
              "text": "Aprendí que el corazón está en el medio del pecho. ¿Pero en el medio de qué exactamente?"
            },
            {
              "text": "En la sala de imagen describimos su cavidad, su sistema corporal y las estructuras cercanas."
            },
            {
              "text": "Tres preguntas, entonces: ¿dónde está, con qué trabaja y qué tiene al lado?"
            }
          ]
        }
      },
      "step:rtg-2026:m02:aula-04:conceito": {
        "kind": "presentation",
        "title": "Ubicación y función de un órgano",
        "body": "Un órgano está formado por dos o más tejidos, y un sistema es un grupo de órganos que trabajan juntos. El corazón pertenece al sistema cardiovascular; los pulmones, al respiratorio; los riñones, al urinario. La cavidad craneal aloja el encéfalo y la cavidad torácica contiene el corazón y los pulmones. El diafragma la separa de la cavidad abdominopélvica, donde está la mayoría de los órganos digestivos. Usa pares de términos direccionales para las estructuras vecinas: superior e inferior, anterior y posterior, y medial y lateral. Medial es más cercano a la línea media; lateral, más alejado. Los pulmones son laterales al corazón.",
        "keyPoints": [
          "Un sistema es un grupo de órganos que trabajan juntos.",
          "El diafragma separa la cavidad torácica de la cavidad abdominopélvica.",
          "Usa pares de términos direccionales para describir cómo se relacionan estructuras cercanas."
        ]
      },
      "interaction:rtg-2026:m02:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la lección sobre planos. ¿Qué plano horizontal separa lo superior de lo inferior?",
        "help": "Solo uno de estos planos es horizontal.",
        "feedback": {
          "correct": "El plano transversal, o axial, es horizontal y te ayuda a describir qué queda arriba y abajo de una estructura.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la lección sobre planos. ¿Qué plano horizontal separa lo superior de lo inferior?",
        "options": {
          "option:rtg-2026:m02:aula-04:i1:a": {
            "label": "El plano sagital.",
            "explanation": "El plano sagital es vertical y separa derecha de izquierda. ¿Qué plano es horizontal?"
          },
          "option:rtg-2026:m02:aula-04:i1:b": {
            "label": "El plano coronal (frontal).",
            "explanation": "El plano coronal es vertical y separa frente y espalda. Busca el plano horizontal."
          },
          "option:rtg-2026:m02:aula-04:i1:c": {
            "label": "El plano transversal (axial).",
            "explanation": "El plano transversal, o axial, es horizontal y te ayuda a describir qué queda arriba y abajo de una estructura."
          },
          "option:rtg-2026:m02:aula-04:i1:d": {
            "label": "El plano sagital medio.",
            "explanation": "El plano sagital medio es el plano sagital vertical que pasa por la línea media."
          }
        }
      },
      "interaction:rtg-2026:m02:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Usa el banco de palabras para relacionar cada órgano con su sistema corporal.",
        "help": "Piensa en la función de cada órgano: circulación, respiración, producción de orina o digestión.",
        "feedback": {
          "correct": "Cada órgano trabaja junto a otros en un sistema: el corazón forma parte del sistema cardiovascular y los riñones, del sistema urinario.",
          "incorrect": "Piensa en la función principal de cada órgano y en qué grupo de órganos realiza ese trabajo en conjunto."
        },
        "prompt": "Usa el banco de palabras para relacionar cada órgano con su sistema corporal.",
        "segments": [
          "El corazón trabaja en el ",
          ", y los riñones trabajan en el ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m02:aula-04:i2:4": "sistema digestivo",
          "token:rtg-2026:m02:aula-04:i2:5": "sistema nervioso",
          "token:rtg-2026:m02:aula-04:i2:3": "sistema respiratorio",
          "token:rtg-2026:m02:aula-04:i2:2": "sistema urinario",
          "token:rtg-2026:m02:aula-04:i2:1": "sistema cardiovascular"
        }
      },
      "interaction:rtg-2026:m02:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: En posición anatómica, ordena estas estructuras de la más superior a la más inferior.",
        "help": "Ubica primero el diafragma y luego coloca los órganos arriba o abajo de él.",
        "feedback": {
          "correct": "Bajaste desde la cavidad craneal hasta la cavidad torácica, cruzaste el diafragma y entraste en la cavidad abdominopélvica.",
          "incorrect": "Usa el diafragma como línea divisoria: las estructuras torácicas quedan arriba y las abdominopélvicas, abajo."
        },
        "prompt": "En posición anatómica, ordena estas estructuras de la más superior a la más inferior.",
        "items": {
          "item:rtg-2026:m02:aula-04:i3:4": "Estómago",
          "item:rtg-2026:m02:aula-04:i3:3": "Diafragma",
          "item:rtg-2026:m02:aula-04:i3:2": "Pulmones",
          "item:rtg-2026:m02:aula-04:i3:1": "Encéfalo",
          "item:rtg-2026:m02:aula-04:i3:5": "Recto"
        }
      },
      "interaction:rtg-2026:m02:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Juzga cada afirmación sobre la posición del corazón.",
        "help": "Usa la distancia a la línea media del cuerpo para distinguir medial de lateral.",
        "feedback": {
          "correct": "Medial significa más cerca de la línea media y lateral, más lejos. El corazón se ubica entre ambos pulmones.",
          "incorrect": "Medial significa más cerca de la línea media; lateral, más lejos. El corazón y los pulmones están en la cavidad torácica, arriba del diafragma."
        },
        "prompt": "Juzga cada afirmación sobre la posición del corazón.",
        "statements": {
          "statement:rtg-2026:m02:aula-04:i4:1": {
            "text": "El corazón es lateral a los pulmones, más alejado de la línea media.",
            "explanation": "Falso: lateral significa más alejado de la línea media, y el corazón está en el centro del tórax."
          },
          "statement:rtg-2026:m02:aula-04:i4:2": {
            "text": "El corazón es medial a los pulmones, más cercano a la línea media.",
            "explanation": "Verdadero: el corazón se sitúa entre los pulmones y más cerca de la línea media, por lo que es medial a ellos."
          },
          "statement:rtg-2026:m02:aula-04:i4:3": {
            "text": "Los pulmones son laterales al corazón, en la cavidad torácica.",
            "explanation": "Verdadero: los pulmones están a ambos lados del corazón, más alejados de la línea media."
          },
          "statement:rtg-2026:m02:aula-04:i4:4": {
            "text": "El corazón es inferior al diafragma, en la cavidad abdominopélvica.",
            "explanation": "Falso: el diafragma forma el piso de la cavidad torácica, y el corazón está arriba de él."
          }
        }
      },
      "interaction:rtg-2026:m02:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué estructura coincide con toda la descripción?",
        "help": "La opción correcta debe cumplir las tres pistas: cavidad, posición y sistema.",
        "feedback": {
          "correct": "Los riñones se encuentran en la porción abdominal de la cavidad abdominopélvica, debajo del diafragma, y pertenecen al sistema urinario.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué estructura coincide con toda la descripción?",
        "context": "En la simulación, Caio describe un órgano sin nombrarlo: \"Está en la cavidad abdominopélvica, debajo del diafragma, y forma parte del sistema urinario\". Busca en el atlas la estructura que cumple las tres pistas.",
        "options": {
          "option:rtg-2026:m02:aula-04:i5:a": {
            "label": "El estómago.",
            "explanation": "La cavidad y la posición coinciden, pero el estómago pertenece al sistema digestivo. Revisa la tercera pista."
          },
          "option:rtg-2026:m02:aula-04:i5:b": {
            "label": "Los riñones.",
            "explanation": "Los riñones se encuentran en la porción abdominal de la cavidad abdominopélvica, debajo del diafragma, y pertenecen al sistema urinario."
          },
          "option:rtg-2026:m02:aula-04:i5:c": {
            "label": "Los pulmones.",
            "explanation": "Los pulmones pertenecen al sistema respiratorio y están en la cavidad torácica, arriba del diafragma."
          },
          "option:rtg-2026:m02:aula-04:i5:d": {
            "label": "El corazón.",
            "explanation": "El corazón pertenece al sistema cardiovascular y está arriba del diafragma. Revisa las tres pistas una por una."
          }
        }
      },
      "step:rtg-2026:m02:aula-04:fecho": {
        "kind": "presentation",
        "title": "Tres pistas para ubicar un órgano",
        "body": "Ahora puedes localizar una estructura por su cavidad y su sistema corporal, y usar términos direccionales para describir su ubicación respecto a una estructura cercana.",
        "dialogue": {
          "lines": [
            {
              "text": "Ten a mano esas tres preguntas: ¿dónde está, con qué trabaja y qué tiene al lado?"
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m02:aula-05": {
      "step:rtg-2026:m02:aula-05:abertura": {
        "kind": "presentation",
        "title": "De la anatomía a la solicitud de examen",
        "body": "Lee el nombre de una región en una solicitud de práctica e identifica el segmento corporal y el lado exactos que describe.",
        "dialogue": {
          "setting": "Recepción del laboratorio de simulación",
          "lines": [
            {
              "text": "El papel dice \"pierna derecha\", pero me duele aquí arriba, en el muslo.",
              "name": "Sra. Marta"
            },
            {
              "text": "Hagamos una pausa para revisar la solicitud. En anatomía, la pierna y el muslo son regiones distintas."
            },
            {
              "text": "Comprobemos con exactitud qué parte del cuerpo describe cada término de la solicitud."
            }
          ]
        }
      },
      "step:rtg-2026:m02:aula-05:conceito": {
        "kind": "presentation",
        "title": "Qué indica la solicitud en anatomía",
        "body": "En el habla cotidiana, brazo y pierna suelen nombrar el miembro entero. En anatomía cada segmento tiene su nombre. El brazo va del hombro al codo; el antebrazo, del codo a la muñeca, seguido de la muñeca y la mano. El muslo va de la cadera a la rodilla; la pierna, de la rodilla al tobillo, seguida del tobillo y el pie. Proximal indica cercanía al tronco y distal, lejanía. Dos líneas por el ombligo dividen el abdomen en cuatro cuadrantes, siempre según el lado del paciente. Si la solicitud y el relato difieren, haz una pausa y avisa al equipo.",
        "keyPoints": [
          "Brazo, antebrazo, muslo y pierna son segmentos distintos.",
          "Proximal: más cerca del tronco. Distal: más lejos.",
          "Si el relato del paciente difiere de la solicitud, haz una pausa y pide apoyo al equipo."
        ]
      },
      "interaction:rtg-2026:m02:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: ¿Qué par de términos describe lo que está más arriba o más abajo en el cuerpo?",
        "help": "Piensa en el par que usaste para ordenar encéfalo, pulmones y estómago.",
        "feedback": {
          "correct": "Superior apunta hacia la cabeza e inferior hacia los pies. Esta lección suma otro par para los miembros.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué par de términos describe lo que está más arriba o más abajo en el cuerpo?",
        "options": {
          "option:rtg-2026:m02:aula-05:i1:a": {
            "label": "Superior e inferior.",
            "explanation": "Superior apunta hacia la cabeza e inferior hacia los pies. Esta lección suma otro par para los miembros."
          },
          "option:rtg-2026:m02:aula-05:i1:b": {
            "label": "Medial y lateral.",
            "explanation": "Este par mide la distancia a la línea media del cuerpo. Busca el par que indica arriba y abajo."
          },
          "option:rtg-2026:m02:aula-05:i1:c": {
            "label": "Anterior y posterior.",
            "explanation": "Este par separa frente y espalda. Comprueba otra vez qué par se refiere a la altura."
          },
          "option:rtg-2026:m02:aula-05:i1:d": {
            "label": "Superficial y profundo.",
            "explanation": "Este par se refiere a la distancia a la superficie corporal, no a la altura."
          }
        }
      },
      "interaction:rtg-2026:m02:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los segmentos del miembro superior del más proximal al más distal.",
        "help": "Empieza por el segmento que se une al tronco y termina en el extremo del miembro.",
        "feedback": {
          "correct": "Proximal significa más cerca del tronco. Del brazo a la mano, cada segmento queda más lejos del tronco que el anterior.",
          "incorrect": "Proximal significa más cerca del tronco. Empieza por el segmento unido al hombro."
        },
        "prompt": "Ordena los segmentos del miembro superior del más proximal al más distal.",
        "items": {
          "item:rtg-2026:m02:aula-05:i2:4": "Mano",
          "item:rtg-2026:m02:aula-05:i2:3": "Muñeca",
          "item:rtg-2026:m02:aula-05:i2:1": "Brazo",
          "item:rtg-2026:m02:aula-05:i2:2": "Antebrazo"
        }
      },
      "interaction:rtg-2026:m02:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Usa el banco de palabras para identificar las articulaciones que delimitan cada segmento de la solicitud.",
        "help": "Cada miembro tiene un segmento arriba y otro debajo de la articulación media: el codo o la rodilla.",
        "feedback": {
          "correct": "Cada término nombra un solo segmento: el brazo va del hombro al codo y la pierna, de la rodilla al tobillo.",
          "incorrect": "Revisa dónde termina un segmento y empieza el siguiente: el codo separa brazo y antebrazo; la rodilla separa muslo y pierna."
        },
        "prompt": "Usa el banco de palabras para identificar las articulaciones que delimitan cada segmento de la solicitud.",
        "segments": [
          "El brazo va del hombro al ",
          ", y la pierna va de la rodilla al ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m02:aula-05:i3:1": "codo",
          "token:rtg-2026:m02:aula-05:i3:3": "muñeca",
          "token:rtg-2026:m02:aula-05:i3:5": "antebrazo",
          "token:rtg-2026:m02:aula-05:i3:2": "tobillo",
          "token:rtg-2026:m02:aula-05:i3:4": "cadera"
        }
      },
      "interaction:rtg-2026:m02:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cómo debes actuar ante esta discrepancia?",
        "help": "La solicitud nombra un segmento y la paciente señala otro. ¿Quién puede aclarar la discrepancia?",
        "feedback": {
          "correct": "Señalaste que la solicitud y el relato describen segmentos distintos y avisaste al equipo, que decide qué región examinar.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo debes actuar ante esta discrepancia?",
        "context": "En la simulación, la solicitud de la Sra. Marta dice \"pierna derecha\". Ella señala su muslo derecho y dice que ahí siente el dolor. Ya verificaste su identidad. Duda comenta: \"¿No es todo simplemente la pierna?\" y sugiere seguir adelante.",
        "options": {
          "option:rtg-2026:m02:aula-05:i4:a": {
            "label": "Sigo con la pierna, tal como dice la solicitud.",
            "explanation": "Seguir deja la discrepancia sin resolver. ¿Coincide la solicitud con el lugar donde la Sra. Marta siente dolor?"
          },
          "option:rtg-2026:m02:aula-05:i4:b": {
            "label": "Cambio al muslo, que es donde siente el dolor.",
            "explanation": "Cambiar de región implica decidir el examen por tu cuenta. En este ejercicio, la discrepancia se lleva al equipo."
          },
          "option:rtg-2026:m02:aula-05:i4:c": {
            "label": "Hago ambas regiones para cubrirlo todo.",
            "explanation": "Incluir otra región añade una exposición que nadie solicitó. Piensa en quién puede tomar esa decisión."
          },
          "option:rtg-2026:m02:aula-05:i4:d": {
            "label": "Me detengo, describo la diferencia y llamo al equipo.",
            "explanation": "Señalaste que la solicitud y el relato describen segmentos distintos y avisaste al equipo, que decide qué región examinar."
          }
        }
      },
      "interaction:rtg-2026:m02:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Un guion menciona el cuadrante superior derecho del abdomen y el paciente simulado está de pie, de frente a ti. Juzga cada afirmación.",
        "help": "Resuélvelo en dos pasos: primero arriba o abajo del ombligo y después el lado del paciente.",
        "feedback": {
          "correct": "Combinaste las dos pistas: superior está arriba de la línea del ombligo y el lado es el del paciente, que de frente aparece a tu izquierda.",
          "incorrect": "Revisa las dos pistas, altura y lado: el cuadrante usa el lado del paciente, y de frente sus lados se invierten respecto a los tuyos."
        },
        "prompt": "Un guion menciona el cuadrante superior derecho del abdomen y el paciente simulado está de pie, de frente a ti. Juzga cada afirmación.",
        "statements": {
          "statement:rtg-2026:m02:aula-05:i5:1": {
            "text": "Cuando el paciente está de frente, su lado derecho aparece a tu derecha.",
            "explanation": "Falso: cuando el paciente está de frente, los lados se invierten y su lado derecho aparece a tu izquierda."
          },
          "statement:rtg-2026:m02:aula-05:i5:2": {
            "text": "El cuadrante superior derecho está por encima de la línea del ombligo.",
            "explanation": "Verdadero: el abdomen se divide con dos líneas que se cruzan en el ombligo, y superior es la parte de arriba."
          },
          "statement:rtg-2026:m02:aula-05:i5:3": {
            "text": "De frente, el cuadrante superior derecho queda arriba del ombligo, a tu izquierda.",
            "explanation": "Verdadero: arriba del ombligo por ser superior, y a tu izquierda porque de frente su lado derecho se invierte respecto al tuyo."
          },
          "statement:rtg-2026:m02:aula-05:i5:4": {
            "text": "El lado del cuadrante corresponde al paciente, no al observador.",
            "explanation": "Verdadero: el lado siempre es el del paciente, por eso hay que comprobar la vista."
          }
        }
      },
      "step:rtg-2026:m02:aula-05:fecho": {
        "kind": "presentation",
        "title": "De la solicitud a la región correcta",
        "body": "Ahora puedes vincular la región de una solicitud de práctica con el segmento y el lado correctos del cuerpo. Haz una pausa y avisa al equipo cuando la solicitud y el relato del paciente no coincidan.",
        "dialogue": {
          "lines": [
            {
              "text": "Pierna, muslo, brazo, antebrazo. Esas pequeñas diferencias importan al leer una solicitud."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m02:aula-06": {
      "step:rtg-2026:m02:aula-06:abertura": {
        "kind": "presentation",
        "title": "Orientar una imagen nueva",
        "body": "Usa la vista, el plano y los marcadores para orientar una imagen que no has visto antes.",
        "dialogue": {
          "setting": "Sala de control simulada al final de la práctica",
          "lines": [
            {
              "text": "La última de hoy. Nunca has visto esta imagen y nadie te dirá qué es."
            },
            {
              "text": "¿Sin ninguna pista? ¿Por dónde empiezo?"
            },
            {
              "text": "Empieza con las preguntas que ya usaste en esta unidad. ¿Cuáles son?"
            }
          ]
        }
      },
      "step:rtg-2026:m02:aula-06:conceito": {
        "kind": "presentation",
        "title": "Tres preguntas para cualquier imagen",
        "body": "Empieza por tu punto de observación: de frente, la derecha del paciente aparece a la izquierda de la pantalla; de espaldas, los lados coinciden. Luego verifica si ves el cuerpo o un corte. Un corte axial de TC suele mostrarse como si miraras desde los pies hacia la cabeza de un paciente recostado boca arriba: su derecha aparece a la izquierda de la pantalla. Por último, lee los marcadores: D e I (o R y L en sistemas internacionales) indican derecha e izquierda; A y P, anterior y posterior. Si algo no coincide entre pistas o con la solicitud, haz una pausa, describe la discrepancia y pide apoyo.",
        "keyPoints": [
          "Vista, plano y marcador, en ese orden.",
          "En un corte axial habitual de TC, la derecha del paciente aparece a la izquierda de la pantalla.",
          "Si las pistas se contradicen, haz una pausa y pide apoyo."
        ]
      },
      "interaction:rtg-2026:m02:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la lección anterior. ¿Cuál es el nombre anatómico del segmento entre el hombro y el codo?",
        "help": "En anatomía, el nombre cotidiano se aplica a un solo segmento.",
        "feedback": {
          "correct": "El brazo es solo el segmento entre el hombro y el codo. Nombrar bien la región ayuda a orientar una imagen.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la lección anterior. ¿Cuál es el nombre anatómico del segmento entre el hombro y el codo?",
        "options": {
          "option:rtg-2026:m02:aula-06:i1:a": {
            "label": "Antebrazo.",
            "explanation": "El antebrazo está entre el codo y la muñeca. Comprueba otra vez el segmento unido al hombro."
          },
          "option:rtg-2026:m02:aula-06:i1:b": {
            "label": "Brazo.",
            "explanation": "El brazo es solo el segmento entre el hombro y el codo. Nombrar bien la región ayuda a orientar una imagen."
          },
          "option:rtg-2026:m02:aula-06:i1:c": {
            "label": "Miembro superior.",
            "explanation": "El miembro superior incluye toda la extremidad, del brazo a la mano. Aquí se pregunta por un solo segmento."
          },
          "option:rtg-2026:m02:aula-06:i1:d": {
            "label": "Muñeca.",
            "explanation": "La muñeca está entre el antebrazo y la mano, mucho más distal."
          }
        }
      },
      "interaction:rtg-2026:m02:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena las preguntas para orientar una imagen que no conoces.",
        "help": "La última pregunta depende de las tres preguntas previas.",
        "feedback": {
          "correct": "Empieza por la vista, sigue con el plano y el marcador, y al final compara con la solicitud. Cada respuesta sostiene la siguiente.",
          "incorrect": "Empieza por tu punto de observación: te da la referencia necesaria para interpretar el plano y los marcadores."
        },
        "prompt": "Ordena las preguntas para orientar una imagen que no conoces.",
        "items": {
          "item:rtg-2026:m02:aula-06:i2:2": "¿Es una vista del cuerpo o un corte? ¿En qué plano?",
          "item:rtg-2026:m02:aula-06:i2:3": "¿Qué indican los marcadores?",
          "item:rtg-2026:m02:aula-06:i2:1": "¿Desde dónde estoy mirando?",
          "item:rtg-2026:m02:aula-06:i2:4": "¿Las pistas coinciden con la solicitud de práctica?"
        }
      },
      "interaction:rtg-2026:m02:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica las letras de orientación según la información que aportan sobre la imagen.",
        "help": "Dos letras provienen de derecha e izquierda; las otras dos, de anterior y posterior.",
        "feedback": {
          "correct": "D e I identifican derecha e izquierda del paciente; A y P identifican la parte anterior y la posterior.",
          "incorrect": "Vuelve a comprobarlo: dos letras indican los lados del paciente y dos indican frente o espalda."
        },
        "prompt": "Clasifica las letras de orientación según la información que aportan sobre la imagen.",
        "categories": {
          "group:rtg-2026:m02:aula-06:i3:a": "Derecha o izquierda del paciente",
          "group:rtg-2026:m02:aula-06:i3:b": "Parte anterior o posterior"
        },
        "items": {
          "item:rtg-2026:m02:aula-06:i3:1": "Letra D",
          "item:rtg-2026:m02:aula-06:i3:2": "Letra A",
          "item:rtg-2026:m02:aula-06:i3:4": "Letra P",
          "item:rtg-2026:m02:aula-06:i3:3": "Letra I"
        }
      },
      "interaction:rtg-2026:m02:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cómo debes actuar ante estas pistas contradictorias?",
        "help": "Determina primero qué lado del paciente describe el texto y qué lado indica la flecha.",
        "feedback": {
          "correct": "El texto y la flecha señalan lados distintos del paciente. Te detuviste, describiste la discrepancia y dejaste la decisión al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo debes actuar ante estas pistas contradictorias?",
        "context": "Un corte axial de práctica de TC muestra la letra D en el borde izquierdo de la pantalla, como es habitual. El ejercicio dice que cierta estructura está en el lado izquierdo del paciente, pero su flecha apunta cerca de la D en el borde izquierdo. Caio salió un minuto.",
        "options": {
          "option:rtg-2026:m02:aula-06:i4:a": {
            "label": "Muevo la flecha al otro lado de la pantalla y sigo.",
            "explanation": "Mover la flecha modifica el ejercicio por tu cuenta. Aún no sabes si el error está en la flecha o en el texto."
          },
          "option:rtg-2026:m02:aula-06:i4:b": {
            "label": "Concluyo que la D está cambiada y continúo.",
            "explanation": "Suponer que el marcador está mal equivale a elegir un lado sin confirmar. Recuerda: ¿quién resuelve la discrepancia?"
          },
          "option:rtg-2026:m02:aula-06:i4:c": {
            "label": "Ignoro el texto y me quedo solo con la flecha.",
            "explanation": "Elegir una sola pista no resuelve la contradicción entre ambas. Piensa en qué necesita saber el equipo."
          },
          "option:rtg-2026:m02:aula-06:i4:d": {
            "label": "Me detengo y describo la discrepancia al equipo.",
            "explanation": "El texto y la flecha señalan lados distintos del paciente. Te detuviste, describiste la discrepancia y dejaste la decisión al equipo."
          }
        }
      },
      "interaction:rtg-2026:m02:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Usa el banco de palabras para completar la frase que identifica el lado del paciente a partir del marcador I y del borde de la pantalla.",
        "help": "Un marcador en un borde también te dice qué hay en el borde opuesto.",
        "feedback": {
          "correct": "La I marca el lado izquierdo del paciente, por lo que el borde opuesto muestra su lado derecho.",
          "incorrect": "Revisa qué indica la I: marca el lado izquierdo del paciente. La estructura del borde opuesto está en el otro lado del cuerpo."
        },
        "prompt": "Usa el banco de palabras para completar la frase que identifica el lado del paciente a partir del marcador I y del borde de la pantalla.",
        "segments": [
          "La I está en el borde derecho de la pantalla, así que la estructura del borde izquierdo está en el lado ",
          " del paciente."
        ],
        "tokens": {
          "token:rtg-2026:m02:aula-06:i5:3": "anterior",
          "token:rtg-2026:m02:aula-06:i5:2": "izquierdo",
          "token:rtg-2026:m02:aula-06:i5:4": "posterior",
          "token:rtg-2026:m02:aula-06:i5:1": "derecho"
        }
      },
      "step:rtg-2026:m02:aula-06:fecho": {
        "kind": "presentation",
        "title": "Orientar la imagen antes de leerla",
        "body": "Ahora puedes tomar una imagen nueva y orientarla con tres preguntas: vista, plano y marcador. Cuando las respuestas no coinciden, describes la discrepancia y pides apoyo.",
        "dialogue": {
          "lines": [
            {
              "text": "Ya tienes un conjunto de preguntas para usar en la próxima imagen que veas."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m02:aula-01:c1": {
      "prompt": "Un diagrama muestra a una persona de frente. ¿En qué lado de la pantalla aparece el lado izquierdo de su cuerpo?",
      "options": {
        "option:rtg-2026:m02:aula-01:c1:a": "A la izquierda de la pantalla.",
        "option:rtg-2026:m02:aula-01:c1:b": "En el centro de la pantalla.",
        "option:rtg-2026:m02:aula-01:c1:c": "A la derecha de la pantalla.",
        "option:rtg-2026:m02:aula-01:c1:d": "Depende del tamaño del dibujo."
      },
      "feedback": {
        "correct": "De frente, los lados se invierten: el lado izquierdo de la persona aparece a la derecha del observador.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m02:aula-01:c2": {
      "prompt": "Otro diagrama muestra a la persona de espaldas. ¿En qué lado de la pantalla aparece el lado izquierdo de su cuerpo?",
      "options": {
        "option:rtg-2026:m02:aula-01:c2:a": "A la derecha de la pantalla.",
        "option:rtg-2026:m02:aula-01:c2:b": "En el centro de la pantalla.",
        "option:rtg-2026:m02:aula-01:c2:c": "A la izquierda de la pantalla.",
        "option:rtg-2026:m02:aula-01:c2:d": "No se puede saber a partir de la vista."
      },
      "feedback": {
        "correct": "De espaldas, la persona y el observador miran en la misma dirección, así que su izquierda aparece a la izquierda de la pantalla.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m02:aula-02:c1": {
      "prompt": "Un diagrama muestra a una persona de frente, con un marcador I a la derecha de la pantalla. ¿El marcador coincide con el lado del cuerpo que identifica?",
      "options": {
        "option:rtg-2026:m02:aula-02:c1:a": "Sí: ahí está el lado izquierdo del cuerpo.",
        "option:rtg-2026:m02:aula-02:c1:b": "No: la I debería estar a la izquierda de la pantalla.",
        "option:rtg-2026:m02:aula-02:c1:c": "No: solo se puede usar el marcador D.",
        "option:rtg-2026:m02:aula-02:c1:d": "Sí: la pantalla define el lado del cuerpo."
      },
      "feedback": {
        "correct": "De frente, el lado izquierdo del cuerpo aparece a la derecha de la pantalla, justo donde está la I.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m02:aula-02:c2": {
      "prompt": "En la simulación, llega una imagen de práctica sin ningún marcador de lado. ¿Qué debes hacer en esta situación?",
      "options": {
        "option:rtg-2026:m02:aula-02:c2:a": "Añadir la letra que parezca correcta.",
        "option:rtg-2026:m02:aula-02:c2:b": "Describir qué falta y avisar al equipo.",
        "option:rtg-2026:m02:aula-02:c2:c": "Determinar el lado por la posición de un órgano.",
        "option:rtg-2026:m02:aula-02:c2:d": "Seguir, porque la imagen se ve bien."
      },
      "feedback": {
        "correct": "Registraste qué faltaba y avisaste a quien decide, sin añadir información por tu cuenta.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m02:aula-03:c1": {
      "prompt": "Un corte del modelo separa la parte anterior de la parte posterior del cuerpo. ¿Qué plano realiza esta separación?",
      "options": {
        "option:rtg-2026:m02:aula-03:c1:a": "El plano sagital.",
        "option:rtg-2026:m02:aula-03:c1:b": "El plano transversal.",
        "option:rtg-2026:m02:aula-03:c1:c": "El plano sagital medio.",
        "option:rtg-2026:m02:aula-03:c1:d": "El plano coronal."
      },
      "feedback": {
        "correct": "El plano coronal, o frontal, es el plano vertical que separa lo anterior de lo posterior.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m02:aula-03:c2": {
      "prompt": "Una imagen de práctica de TC muestra un corte axial. ¿Qué partes del cuerpo separa ese plano?",
      "options": {
        "option:rtg-2026:m02:aula-03:c2:a": "Derecha de izquierda.",
        "option:rtg-2026:m02:aula-03:c2:b": "Superior de inferior.",
        "option:rtg-2026:m02:aula-03:c2:c": "Anterior de posterior.",
        "option:rtg-2026:m02:aula-03:c2:d": "Superficial de profundo."
      },
      "feedback": {
        "correct": "Axial es otro nombre del plano transversal, que es horizontal y separa lo superior de lo inferior.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m02:aula-04:c1": {
      "prompt": "En el atlas de práctica, ¿qué estructura separa la cavidad torácica de la cavidad abdominopélvica?",
      "options": {
        "option:rtg-2026:m02:aula-04:c1:a": "El mediastino.",
        "option:rtg-2026:m02:aula-04:c1:b": "El corazón.",
        "option:rtg-2026:m02:aula-04:c1:c": "El estómago.",
        "option:rtg-2026:m02:aula-04:c1:d": "El diafragma."
      },
      "feedback": {
        "correct": "El diafragma forma el piso de la cavidad torácica y la separa de la cavidad abdominopélvica.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m02:aula-04:c2": {
      "prompt": "Un diagrama de práctica destaca los pulmones. ¿A qué sistema corporal pertenecen?",
      "options": {
        "option:rtg-2026:m02:aula-04:c2:a": "Al sistema respiratorio.",
        "option:rtg-2026:m02:aula-04:c2:b": "Al sistema cardiovascular.",
        "option:rtg-2026:m02:aula-04:c2:c": "Al sistema digestivo.",
        "option:rtg-2026:m02:aula-04:c2:d": "Al sistema urinario."
      },
      "feedback": {
        "correct": "Los pulmones pertenecen al sistema respiratorio junto con la cavidad nasal y la tráquea.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m02:aula-05:c1": {
      "prompt": "En un escenario de práctica, la zona de interés está entre la rodilla y el tobillo. ¿Cuál es el nombre anatómico de este segmento?",
      "options": {
        "option:rtg-2026:m02:aula-05:c1:a": "Muslo.",
        "option:rtg-2026:m02:aula-05:c1:b": "Pie.",
        "option:rtg-2026:m02:aula-05:c1:c": "Miembro inferior.",
        "option:rtg-2026:m02:aula-05:c1:d": "Pierna."
      },
      "feedback": {
        "correct": "En anatomía, la pierna es el segmento situado entre la rodilla y el tobillo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m02:aula-05:c2": {
      "prompt": "¿Cómo se ubica la muñeca en relación con el codo?",
      "options": {
        "option:rtg-2026:m02:aula-05:c2:a": "Proximal.",
        "option:rtg-2026:m02:aula-05:c2:b": "Distal.",
        "option:rtg-2026:m02:aula-05:c2:c": "Medial.",
        "option:rtg-2026:m02:aula-05:c2:d": "Posterior."
      },
      "feedback": {
        "correct": "La muñeca está más lejos del tronco que el codo, por lo que es distal al codo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m02:aula-06:c1": {
      "prompt": "Una nueva imagen de práctica muestra a una persona de espaldas, con la D a la izquierda de la pantalla. ¿El marcador coincide con la vista?",
      "options": {
        "option:rtg-2026:m02:aula-06:c1:a": "Sí: la D siempre queda a la izquierda de la pantalla.",
        "option:rtg-2026:m02:aula-06:c1:b": "Sí: de espaldas, los lados se invierten.",
        "option:rtg-2026:m02:aula-06:c1:c": "No: de espaldas, la derecha queda a la derecha.",
        "option:rtg-2026:m02:aula-06:c1:d": "No: de espaldas no se usa marcador."
      },
      "feedback": {
        "correct": "De espaldas, los lados del cuerpo coinciden con los de la pantalla. Una D a la izquierda no coincide con esa vista.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m02:aula-06:c2": {
      "prompt": "Un corte axial de práctica de TC usa la convención habitual de visualización. ¿Dónde debes imaginarte ubicado?",
      "options": {
        "option:rtg-2026:m02:aula-06:c2:a": "Desde la cabeza hacia los pies.",
        "option:rtg-2026:m02:aula-06:c2:b": "Desde el lado derecho de la mesa.",
        "option:rtg-2026:m02:aula-06:c2:c": "Desde los pies hacia la cabeza.",
        "option:rtg-2026:m02:aula-06:c2:d": "Desde arriba, mirando su rostro."
      },
      "feedback": {
        "correct": "Imagínate a los pies de la mesa: así la derecha del paciente aparece a la izquierda de la pantalla.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m02:aula-01": {
      "hook": "Completa la frase: la persona está de... así que su derecha aparece...",
      "guided": {
        "prompt": "Un compañero dice: \"La derecha del cuerpo siempre está a la derecha de la pantalla\". El diagrama muestra a una persona de frente. ¿Qué corrige este error?",
        "options": {
          "option:rtg-2026:m02:aula-01:rg:a": "La vista determina dónde aparece el lado.",
          "option:rtg-2026:m02:aula-01:rg:b": "La derecha del observador siempre manda.",
          "option:rtg-2026:m02:aula-01:rg:c": "La letra de la región define el lado del cuerpo.",
          "option:rtg-2026:m02:aula-01:rg:d": "El lado del cuerpo cambia con cada vista."
        },
        "feedback": {
          "correct": "Usa siempre la vista indicada para ubicar cada lado del cuerpo en la pantalla.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Una pantalla de práctica muestra a una persona de espaldas, con una flecha a la derecha de la pantalla. ¿Qué lado del cuerpo señala?",
        "options": {
          "option:rtg-2026:m02:aula-01:rt:a": "El lado izquierdo del cuerpo.",
          "option:rtg-2026:m02:aula-01:rt:b": "Depende de quién mire la pantalla.",
          "option:rtg-2026:m02:aula-01:rt:c": "No se puede saber cómo coinciden los lados.",
          "option:rtg-2026:m02:aula-01:rt:d": "El lado derecho del cuerpo."
        },
        "feedback": {
          "correct": "De espaldas, la derecha de la pantalla coincide con el lado derecho del cuerpo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m02:aula-02": {
      "hook": "Completa la frase: la D identifica el lado... de la persona, no el lado... de la pantalla.",
      "guided": {
        "prompt": "Una persona está de frente a ti. Un compañero dice que el marcador D está bien ubicado porque aparece a la derecha de la pantalla. ¿Qué debes comprobar?",
        "options": {
          "option:rtg-2026:m02:aula-02:rg:a": "El lado de la pantalla donde aparece la D.",
          "option:rtg-2026:m02:aula-02:rg:b": "El tamaño de la D respecto al dibujo.",
          "option:rtg-2026:m02:aula-02:rg:c": "La posición habitual de un órgano.",
          "option:rtg-2026:m02:aula-02:rg:d": "El lado de la persona en la vista indicada."
        },
        "feedback": {
          "correct": "Usa la vista para comprobar dónde cae el marcador respecto al lado de la persona.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En otra simulación, se muestra a la persona de espaldas y la D aparece a la derecha de la pantalla. ¿El marcador es coherente?",
        "options": {
          "option:rtg-2026:m02:aula-02:rt:a": "Sí: de espaldas, los lados coinciden.",
          "option:rtg-2026:m02:aula-02:rt:b": "No: la D siempre va a la izquierda.",
          "option:rtg-2026:m02:aula-02:rt:c": "No: de espaldas pierde su significado.",
          "option:rtg-2026:m02:aula-02:rt:d": "Sí: cualquier posición sirve para la D."
        },
        "feedback": {
          "correct": "De espaldas, el lado derecho del cuerpo aparece a la derecha de la pantalla, donde está la D.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m02:aula-03": {
      "hook": "Completa la frase: el plano sagital separa... de..., y el coronal separa... de...",
      "guided": {
        "prompt": "Duda llama corte coronal a uno que separa los lados derecho e izquierdo del cuerpo. ¿Qué plano realiza en realidad esa separación?",
        "options": {
          "option:rtg-2026:m02:aula-03:rg:a": "El plano coronal.",
          "option:rtg-2026:m02:aula-03:rg:b": "El plano transversal.",
          "option:rtg-2026:m02:aula-03:rg:c": "El plano oblicuo.",
          "option:rtg-2026:m02:aula-03:rg:d": "El plano sagital."
        },
        "feedback": {
          "correct": "El plano sagital es el plano vertical que separa el lado derecho del lado izquierdo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En otro ejercicio, un corte horizontal de un modelo de abdomen separa lo que está arriba de lo que está abajo. ¿Cómo se llama este plano?",
        "options": {
          "option:rtg-2026:m02:aula-03:rt:a": "Sagital o sagital medio.",
          "option:rtg-2026:m02:aula-03:rt:b": "Transversal o axial.",
          "option:rtg-2026:m02:aula-03:rt:c": "Coronal o frontal.",
          "option:rtg-2026:m02:aula-03:rt:d": "Anterior o posterior."
        },
        "feedback": {
          "correct": "El plano horizontal que separa superior de inferior es el plano transversal, también llamado axial.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m02:aula-04": {
      "hook": "Completa la frase: el corazón está en la cavidad..., y el estómago está... del diafragma.",
      "guided": {
        "prompt": "Duda dice que el estómago está en la cavidad torácica. Usando el diafragma como referencia, ¿dónde está el estómago?",
        "options": {
          "option:rtg-2026:m02:aula-04:rg:a": "Arriba del diafragma, con el corazón y los pulmones.",
          "option:rtg-2026:m02:aula-04:rg:b": "Junto al diafragma, en la cavidad craneal.",
          "option:rtg-2026:m02:aula-04:rg:c": "Debajo del diafragma, en la cavidad abdominopélvica.",
          "option:rtg-2026:m02:aula-04:rg:d": "Dentro del diafragma, entre los pulmones."
        },
        "feedback": {
          "correct": "El estómago es un órgano digestivo ubicado en la cavidad abdominopélvica, debajo del diafragma.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Otro atlas destaca el encéfalo. ¿Qué descripción le corresponde?",
        "options": {
          "option:rtg-2026:m02:aula-04:rt:a": "Cavidad torácica, sistema nervioso.",
          "option:rtg-2026:m02:aula-04:rt:b": "Cavidad craneal, sistema esquelético.",
          "option:rtg-2026:m02:aula-04:rt:c": "Cavidad craneal, sistema nervioso.",
          "option:rtg-2026:m02:aula-04:rt:d": "Cavidad vertebral, sistema muscular."
        },
        "feedback": {
          "correct": "El encéfalo se aloja en la cavidad craneal y forma parte del sistema nervioso.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m02:aula-05": {
      "hook": "Completa la frase: la pierna va de la... al..., y el antebrazo va del... a la...",
      "guided": {
        "prompt": "El Sr. Jorge dice que se lastimó el brazo y señala entre el codo y la muñeca. ¿Cuál es el nombre anatómico de esa zona?",
        "options": {
          "option:rtg-2026:m02:aula-05:rg:a": "Brazo.",
          "option:rtg-2026:m02:aula-05:rg:b": "Articulación de la muñeca.",
          "option:rtg-2026:m02:aula-05:rg:c": "Antebrazo.",
          "option:rtg-2026:m02:aula-05:rg:d": "Codo."
        },
        "feedback": {
          "correct": "Entre el codo y la muñeca está el antebrazo, aunque en el habla cotidiana se le llame brazo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En un diagrama del abdomen visto de frente, una flecha marca la zona debajo del ombligo, a la derecha de la pantalla. ¿Qué cuadrante es?",
        "options": {
          "option:rtg-2026:m02:aula-05:rt:a": "Cuadrante inferior izquierdo.",
          "option:rtg-2026:m02:aula-05:rt:b": "Cuadrante inferior derecho.",
          "option:rtg-2026:m02:aula-05:rt:c": "Cuadrante superior izquierdo.",
          "option:rtg-2026:m02:aula-05:rt:d": "Cuadrante superior derecho."
        },
        "feedback": {
          "correct": "La flecha está debajo del ombligo y, de frente, el lado derecho de la pantalla muestra la izquierda del paciente.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m02:aula-06": {
      "hook": "Completa la frase: primero compruebo la..., luego el... y por último los...",
      "guided": {
        "prompt": "Duda busca el corazón para deducir el lado de una imagen nueva. ¿Por cuál de las tres preguntas debería empezar?",
        "options": {
          "option:rtg-2026:m02:aula-06:rg:a": "Desde dónde está mirando.",
          "option:rtg-2026:m02:aula-06:rg:b": "Dónde suelen ubicarse los órganos.",
          "option:rtg-2026:m02:aula-06:rg:c": "Qué tamaño tiene la imagen en pantalla.",
          "option:rtg-2026:m02:aula-06:rg:d": "Qué letra es más grande."
        },
        "feedback": {
          "correct": "El punto de observación da la referencia necesaria para el plano y los marcadores.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En otra simulación, un diagrama muestra al paciente recostado boca arriba, tal como lo verías desde los pies de la mesa mirando hacia su cabeza. La D aparece a la derecha de la pantalla. ¿El marcador es coherente?",
        "options": {
          "option:rtg-2026:m02:aula-06:rt:a": "Sí: recostado, los lados coinciden.",
          "option:rtg-2026:m02:aula-06:rt:b": "Sí: la D vale en cualquier borde.",
          "option:rtg-2026:m02:aula-06:rt:c": "No: un paciente recostado no tiene lado derecho.",
          "option:rtg-2026:m02:aula-06:rt:d": "No: desde allí, su derecha está a la izquierda."
        },
        "feedback": {
          "correct": "Mirar desde los pies coloca la derecha del paciente a la izquierda de la pantalla. Una D a la derecha no coincide.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
