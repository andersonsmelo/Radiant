// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M30_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m30",
  "unitId": "unit:rtg-2026:m30",
  "contentVersion": "rtg-2026-m30-v1",
  "locale": "es",
  "materialSha256": "f6ff5de1e5979b088b6b7de6094c445b53c57ca32210d7192de63b6af76660b7",
  "presentation": {
    "title": "Densitometría ósea y composición corporal",
    "description": "Explora la DXA: dos niveles de energía, regiones medidas, posicionamiento repetible, qué altera las mediciones, cuerpo completo y comparación seriada sin interpretar.",
    "unitTitle": "Densitometría ósea y composición corporal",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Densitometría ósea y composición corporal."
    }
  },
  "activities": {
    "activity:rtg-2026:m30:aula-01": {
      "step:rtg-2026:m30:aula-01:abertura": {
        "kind": "presentation",
        "title": "Dos haces, dos energías",
        "body": "Hoy aprenderás a nombrar las partes de un densitómetro y a explicar por qué el haz utiliza dos niveles de energía.",
        "dialogue": {
          "setting": "Sala de densitometría ósea",
          "lines": [
            {
              "text": "¿Me voy a acostar debajo de ese brazo grande? ¿Y por qué dicen que hay dos haces?",
              "name": "Sra. Aurora"
            },
            {
              "text": "El brazo pasa por encima de usted, y la otra parte queda debajo de la mesa. Cada una cumple su función."
            },
            {
              "text": "¿Qué va en cada lugar? ¿Y por qué necesita el equipo dos niveles de energía?"
            }
          ]
        }
      },
      "step:rtg-2026:m30:aula-01:conceito": {
        "kind": "presentation",
        "title": "Dos piezas y dos niveles de energía",
        "body": "En la DXA central, el paciente se acuesta en decúbito supino sobre una mesa acolchada. En este esquema, la fuente de rayos X está debajo de la mesa y el detector está en un brazo encima de ella. El haz estrecho tiene dos niveles de energía: uno es absorbido sobre todo por tejido blando y el otro por hueso. Con ambas mediciones, el software separa el hueso del tejido blando. La dosis de radiación es baja frente a otros exámenes de rayos X. El médico interpreta los resultados.",
        "keyPoints": [
          "Fuente debajo de la mesa; detector en el brazo superior.",
          "Dos niveles de energía: uno se absorbe más en tejido blando y el otro en hueso.",
          "El software calcula; el médico interpreta."
        ]
      },
      "interaction:rtg-2026:m30:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En M12 aprendiste quién interpreta los resultados de la densitometría ósea. ¿Quién es?",
        "help": "Separa quién obtiene la medición de quién decide qué significa.",
        "feedback": {
          "correct": "Correcto: el densitómetro mide y el médico interpreta los resultados.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En M12 aprendiste quién interpreta los resultados de la densitometría ósea. ¿Quién es?",
        "options": {
          "option:rtg-2026:m30:aula-01:i1:a": {
            "label": "El profesional de imagen que posicionó al paciente",
            "explanation": "Posicionar y verificar la técnica son tu papel; interpretar los resultados no lo es."
          },
          "option:rtg-2026:m30:aula-01:i1:b": {
            "label": "El paciente, al mirar los números en la pantalla",
            "explanation": "La pantalla muestra la medición, pero el médico la interpreta y responde las dudas clínicas."
          },
          "option:rtg-2026:m30:aula-01:i1:c": {
            "label": "El médico, usando lo que midió el densitómetro",
            "explanation": "Correcto: el densitómetro mide y el médico interpreta los resultados."
          },
          "option:rtg-2026:m30:aula-01:i1:d": {
            "label": "El software del equipo, completamente por sí solo",
            "explanation": "El software calcula la medición, pero no interpreta el caso del paciente."
          }
        }
      },
      "interaction:rtg-2026:m30:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Etiqueta las partes del densitómetro tocando la etiqueta y el punto correspondiente.",
        "help": "Empieza por la pieza bajo la superficie acolchada y sube hasta la parte superior.",
        "feedback": {
          "correct": "Exacto: la fuente está debajo de la mesa, el paciente en medio y el detector en el brazo superior.",
          "incorrect": "Una o más etiquetas quedaron fuera de lugar: sigue el recorrido de abajo hacia arriba, desde la fuente pasando por la persona hasta el detector."
        },
        "prompt": "Etiqueta las partes del densitómetro tocando la etiqueta y el punto correspondiente.",
        "points": {
          "point:rtg-2026:m30:aula-01:i2:1": "abajo, bloque azul bajo la superficie acolchada al centro",
          "point:rtg-2026:m30:aula-01:i2:2": "arriba, el bloque azul situado por encima del cuerpo",
          "point:rtg-2026:m30:aula-01:i2:3": "dos líneas delgadas de color que suben en vertical",
          "point:rtg-2026:m30:aula-01:i2:4": "la figura acostada boca arriba, a la altura del pecho",
          "point:rtg-2026:m30:aula-01:i2:5": "superficie acolchada que sostiene el cuerpo, borde derecho"
        },
        "labels": {
          "label:rtg-2026:m30:aula-01:i2:3": "Haz",
          "label:rtg-2026:m30:aula-01:i2:2": "Brazo del detector",
          "label:rtg-2026:m30:aula-01:i2:6": "Rejilla antidifusora",
          "label:rtg-2026:m30:aula-01:i2:4": "Paciente",
          "label:rtg-2026:m30:aula-01:i2:1": "Fuente de rayos X",
          "label:rtg-2026:m30:aula-01:i2:5": "Mesa"
        }
      },
      "interaction:rtg-2026:m30:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre el haz y las partes del densitómetro.",
        "help": "Piensa en cómo responden el hueso y el tejido blando ante cada nivel de energía.",
        "feedback": {
          "correct": "Separaste con claridad lo que hace el equipo de lo que corresponde al médico.",
          "incorrect": "Relee el concepto: los dos niveles de energía separan hueso de tejido blando y la interpretación corresponde al médico."
        },
        "prompt": "Evalúa cada afirmación sobre el haz y las partes del densitómetro.",
        "statements": {
          "statement:rtg-2026:m30:aula-01:i3:1": {
            "text": "En este esquema, la fuente está debajo de la mesa y el detector en el brazo superior.",
            "explanation": "Verdadero: el paciente se acuesta entre ambas piezas y el haz viaja de abajo hacia arriba."
          },
          "statement:rtg-2026:m30:aula-01:i3:2": {
            "text": "Existen dos niveles de energía para medir el hueso dos veces y promediar ambas lecturas.",
            "explanation": "Falso: los dos niveles de energía separan el hueso del tejido blando por su distinta absorción, no para promediar lecturas repetidas."
          },
          "statement:rtg-2026:m30:aula-01:i3:3": {
            "text": "Un nivel de energía se absorbe principalmente en tejido blando y el otro en hueso.",
            "explanation": "Verdadero: esa diferencia de absorción permite al software separar un tejido del otro."
          },
          "statement:rtg-2026:m30:aula-01:i3:4": {
            "text": "Con el resultado en pantalla, el profesional de imagen explica su significado al paciente.",
            "explanation": "Falso: el médico interpreta los resultados; puedes explicar cómo funciona el estudio, no qué significan los resultados."
          }
        }
      },
      "interaction:rtg-2026:m30:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: El haz sale de una pieza, atraviesa al paciente y llega a otra. Toca la pieza a la que llega tras atravesar el cuerpo.",
        "help": "El haz viaja hacia arriba: después de atravesar al paciente, ¿qué hay encima?",
        "feedback": {
          "correct": "Exacto: el haz sube a través del paciente y llega al detector en lo alto del brazo.",
          "incorrect": "Esa pieza no recibe el haz: sale de abajo de la mesa, atraviesa a la persona y llega a lo que está encima."
        },
        "prompt": "El haz sale de una pieza, atraviesa al paciente y llega a otra. Toca la pieza a la que llega tras atravesar el cuerpo.",
        "regions": {
          "region:rtg-2026:m30:aula-01:i4:1": "Pieza debajo del tablero",
          "region:rtg-2026:m30:aula-01:i4:2": "Pieza en lo alto del brazo",
          "region:rtg-2026:m30:aula-01:i4:3": "Tronco de la paciente",
          "region:rtg-2026:m30:aula-01:i4:4": "Extremo de la mesa"
        }
      },
      "interaction:rtg-2026:m30:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: La Sra. Aurora está tensa por el equipo. Responde sin prometer lo que corresponde al equipo médico.",
        "help": "Explica qué hace el estudio sin prometer lo que corresponde al médico.",
        "feedback": {
          "correct": "Bien manejado: explicaste qué hacen los dos niveles de energía y dejaste la interpretación al médico.",
          "incorrect": "Revisa tus respuestas: describe la dosis como baja frente a otros exámenes de rayos X y deja la interpretación al médico."
        },
        "prompt": "La Sra. Aurora está tensa por el equipo. Responde sin prometer lo que corresponde al equipo médico.",
        "name": "Sra. Aurora",
        "turns": {
          "turn:rtg-2026:m30:aula-01:i5:1": {
            "line": "Dos niveles de energía... ¿eso significa que voy a recibir el doble de radiación?",
            "options": {
              "option:rtg-2026:m30:aula-01:i5:1a": {
                "label": "Sí, es el doble, pero usted lo tolerará bien porque el estudio es rápido y sin dolor.",
                "reply": "Mmm, ¿entonces es bastante? Ahora sí me siento preocupada."
              },
              "option:rtg-2026:m30:aula-01:i5:1b": {
                "label": "Separan hueso de tejido blando, y la dosis es baja frente a otros rayos X.",
                "reply": "Ah, es solo para diferenciarlos. Eso me deja un poco más tranquila."
              },
              "option:rtg-2026:m30:aula-01:i5:1c": {
                "label": "No hay nada de radiación en este equipo, así que puede quedarse totalmente tranquila.",
                "reply": "¿Nada de radiación? Qué raro, creí que usaba rayos X."
              }
            }
          },
          "turn:rtg-2026:m30:aula-01:i5:2": {
            "line": "Y cuando termine, ¿la máquina me dice si mis huesos están bien?",
            "options": {
              "option:rtg-2026:m30:aula-01:i5:2a": {
                "label": "El equipo mide; el médico interpreta los resultados.",
                "reply": "Entiendo. Entonces esperaré a que el médico me los explique."
              },
              "option:rtg-2026:m30:aula-01:i5:2b": {
                "label": "Puedo mirar la pantalla con usted y explicarle qué significa cada número.",
                "reply": "Qué bien, entonces me los explica apenas terminemos."
              },
              "option:rtg-2026:m30:aula-01:i5:2c": {
                "label": "Sí, la pantalla le muestra si todo está bien si espera solo un momento.",
                "reply": "Está bien, entonces esperaré a ver qué dice la pantalla."
              }
            }
          }
        }
      },
      "step:rtg-2026:m30:aula-01:fecho": {
        "kind": "presentation",
        "title": "Conoces el recorrido del haz",
        "body": "Ahora puedes nombrar la fuente, el detector y la mesa en el esquema y explicar por qué el haz utiliza dos niveles de energía, dejando la interpretación al médico.",
        "dialogue": {
          "lines": [
            {
              "text": "Cuando sabes dónde va cada pieza, también sabes dónde mirar si algo parece fuera de lugar."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m30:aula-02": {
      "step:rtg-2026:m30:aula-02:abertura": {
        "kind": "presentation",
        "title": "Dónde se realizan las mediciones",
        "body": "Hoy aprenderás a localizar las regiones medidas en la columna lumbar y en el fémur proximal.",
        "dialogue": {
          "setting": "Sala de análisis",
          "lines": [
            {
              "text": "Hay recuadros dibujados sobre la columna y el fémur en esta imagen. ¿El equipo mide todo el hueso?"
            },
            {
              "text": "No, mide dentro de regiones específicas. Cada región tiene su lugar y su nombre."
            },
            {
              "text": "¿Dónde están esas regiones y cómo sabes qué vértebra corresponde a cada recuadro?"
            }
          ]
        }
      },
      "step:rtg-2026:m30:aula-02:conceito": {
        "kind": "presentation",
        "title": "Medir dentro de regiones",
        "body": "Las mediciones se hacen dentro de regiones de interés (ROI) específicas. En un estudio frontal de columna lumbar se incluyen las vértebras L1 a L4, con un recuadro por vértebra. Las vértebras se cuentan de abajo hacia arriba, y la cresta ilíaca suele alinearse cerca del espacio L4 a L5. En el fémur proximal, las regiones incluyen el cuello femoral, el trocánter y la cadera total, que combina cuello, trocánter y parte del fémur. El recuadro del cuello no incluye el trocánter. En la imagen de esta lección los recuadros vienen del software; el protocolo del servicio fija los límites exactos.",
        "keyPoints": [
          "Columna: L1 a L4, un recuadro por vértebra.",
          "Fémur: cuello femoral, trocánter y cadera total.",
          "El recuadro del cuello femoral no incluye el trocánter."
        ]
      },
      "interaction:rtg-2026:m30:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Según la lección anterior, ¿qué hace el software con los dos niveles de energía del haz?",
        "help": "Recuerda cómo se comportan de forma distinta el hueso y el tejido blando con cada nivel de energía.",
        "feedback": {
          "correct": "Correcto: la diferencia de absorción entre ambos niveles separa el hueso del tejido blando.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Según la lección anterior, ¿qué hace el software con los dos niveles de energía del haz?",
        "options": {
          "option:rtg-2026:m30:aula-02:i1:a": {
            "label": "Mide el hueso dos veces y promedia los valores",
            "explanation": "Los dos niveles no repiten el barrido: hueso y tejido blando absorben cada nivel de forma distinta."
          },
          "option:rtg-2026:m30:aula-02:i1:b": {
            "label": "Aumenta el contraste de la imagen para el médico",
            "explanation": "El software no retoca contraste: usa los dos niveles para separar tejidos."
          },
          "option:rtg-2026:m30:aula-02:i1:c": {
            "label": "Corrige el movimiento del paciente durante el estudio",
            "explanation": "Dos niveles de energía no corrigen el movimiento; por eso el paciente debe quedarse quieto."
          },
          "option:rtg-2026:m30:aula-02:i1:d": {
            "label": "Separa el hueso del tejido blando en la lectura",
            "explanation": "Correcto: la diferencia de absorción entre ambos niveles separa el hueso del tejido blando."
          }
        }
      },
      "interaction:rtg-2026:m30:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Etiqueta tres regiones del fémur en el panel A tocando la etiqueta y el punto correspondiente.",
        "help": "En el panel A, busca primero el recuadro largo inclinado que cruza el cuello del hueso.",
        "feedback": {
          "correct": "Buen trabajo: en el fémur tienes el recuadro del cuello, la región del trocánter y el contorno más amplio alrededor del hueso, la cadera total.",
          "incorrect": "Una o más etiquetas quedaron fuera de lugar: en el fémur distingue el recuadro del cuello, la región del trocánter y el contorno amplio que rodea el hueso."
        },
        "prompt": "Etiqueta tres regiones del fémur en el panel A tocando la etiqueta y el punto correspondiente.",
        "points": {
          "point:rtg-2026:m30:aula-02:i2:1": "recuadro largo inclinado que cruza el hueso, panel A",
          "point:rtg-2026:m30:aula-02:i2:2": "prominencia ósea externa en el costado del hueso, panel A",
          "point:rtg-2026:m30:aula-02:i2:3": "dentro del contorno a lo largo de la diáfisis, panel A"
        },
        "labels": {
          "label:rtg-2026:m30:aula-02:i2:4": "Cabeza del fémur",
          "label:rtg-2026:m30:aula-02:i2:2": "Trocánter mayor",
          "label:rtg-2026:m30:aula-02:i2:1": "Cuello femoral",
          "label:rtg-2026:m30:aula-02:i2:3": "Cadera total"
        }
      },
      "interaction:rtg-2026:m30:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada región con su descripción, tal como se muestra en la imagen de esta lección.",
        "help": "Una de las regiones del fémur agrupa a las demás.",
        "feedback": {
          "correct": "Relacionaste cada región con lo que abarca en esta imagen.",
          "incorrect": "Repasa el concepto: la cadera total combina las demás regiones del fémur y el recuadro del cuello excluye el trocánter."
        },
        "prompt": "Relaciona cada región con su descripción, tal como se muestra en la imagen de esta lección.",
        "pairs": {
          "pair:rtg-2026:m30:aula-02:i3:1": {
            "left": "Columna lumbar",
            "right": "Cuatro recuadros, uno por vértebra, de L1 a L4"
          },
          "pair:rtg-2026:m30:aula-02:i3:2": {
            "left": "Cuello femoral",
            "right": "Recuadro estrecho que excluye el trocánter"
          },
          "pair:rtg-2026:m30:aula-02:i3:3": {
            "left": "Trocánter",
            "right": "Región sobre el relieve óseo externo del fémur"
          },
          "pair:rtg-2026:m30:aula-02:i3:4": {
            "left": "Cadera total",
            "right": "Combina cuello, trocánter y parte del fémur"
          }
        }
      },
      "interaction:rtg-2026:m30:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: El recuadro del cuello femoral nunca debe superponerse a una región vecina del fémur que tiene su propia área. Toca esa región.",
        "help": "Piensa en la prominencia ósea externa justo al lado del cuello femoral.",
        "feedback": {
          "correct": "Correcto: el recuadro del cuello femoral no incluye el trocánter, que tiene su propia región.",
          "incorrect": "Esa no es la región vecina: la vértebra no está en el fémur, el cuello es el recuadro mismo y la cabeza del fémur no tiene región propia."
        },
        "prompt": "El recuadro del cuello femoral nunca debe superponerse a una región vecina del fémur que tiene su propia área. Toca esa región.",
        "regions": {
          "region:rtg-2026:m30:aula-02:i4:1": "Vértebra L1",
          "region:rtg-2026:m30:aula-02:i4:2": "Cuello femoral",
          "region:rtg-2026:m30:aula-02:i4:3": "Trocánter mayor",
          "region:rtg-2026:m30:aula-02:i4:4": "Cabeza del fémur"
        }
      },
      "interaction:rtg-2026:m30:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: En la estación de trabajo, Duda ordena tarjetas de regiones. Coloca cada tarjeta bajo el examen al que pertenece.",
        "help": "Las vértebras y la cresta ilíaca van juntas; el cuello y el trocánter pertenecen al fémur.",
        "feedback": {
          "correct": "Clasificaste con precisión las regiones de cada estudio.",
          "incorrect": "Pregunta por cada tarjeta: ¿se refiere a vértebras y cómo contarlas, o a partes del fémur?"
        },
        "prompt": "En la estación de trabajo, Duda ordena tarjetas de regiones. Coloca cada tarjeta bajo el examen al que pertenece.",
        "categories": {
          "group:rtg-2026:m30:aula-02:i5:a": "Columna lumbar",
          "group:rtg-2026:m30:aula-02:i5:b": "Fémur proximal"
        },
        "items": {
          "item:rtg-2026:m30:aula-02:i5:3": "Referencia: cresta ilíaca cerca de L4 y L5",
          "item:rtg-2026:m30:aula-02:i5:4": "Región del trocánter",
          "item:rtg-2026:m30:aula-02:i5:2": "Región del cuello",
          "item:rtg-2026:m30:aula-02:i5:1": "Cuatro recuadros, de L1 a L4"
        }
      },
      "step:rtg-2026:m30:aula-02:fecho": {
        "kind": "presentation",
        "title": "Ya sabes dónde mide el equipo",
        "body": "Ahora puedes localizar los recuadros de la columna lumbar de L1 a L4 y las regiones del fémur proximal, recordando que el protocolo del servicio fija los límites exactos.",
        "dialogue": {
          "lines": [
            {
              "text": "Cuando sabes dónde se mide, es mucho más fácil notar cuando algo quedó fuera de lugar."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m30:aula-03": {
      "step:rtg-2026:m30:aula-03:abertura": {
        "kind": "presentation",
        "title": "Posicionar para repetir",
        "body": "Hoy aprenderás a ordenar los pasos del posicionamiento del fémur y a explicar qué hace cada elemento de apoyo.",
        "dialogue": {
          "setting": "Sala de densitometría ósea",
          "lines": [
            {
              "text": "¿No basta con que el paciente se acueste en la mesa? ¿Para qué necesitamos tantos elementos de apoyo?"
            },
            {
              "text": "Cada apoyo cumple una función. Y la posición de hoy debe poder repetirse en el examen dentro de un año."
            },
            {
              "text": "¿Qué hace cada apoyo y en qué orden posicionas al paciente para un estudio de fémur?"
            }
          ]
        }
      },
      "step:rtg-2026:m30:aula-03:conceito": {
        "kind": "presentation",
        "title": "Cada apoyo tiene un motivo",
        "body": "Para la columna lumbar, el paciente se acuesta en decúbito supino con caderas y rodillas flexionadas y las piernas sobre un bloque acolchado de posicionamiento, que aplana la espalda baja. La columna queda recta en el centro de la mesa. Para el fémur, el pie va en un posicionador de pie que rota la cadera hacia adentro para que el cuello femoral quede paralelo a la mesa. En este esquema, una banda sujeta el pie. Sigue esta secuencia para el fémur: acostar en decúbito supino, centrar el cuerpo, colocar el pie en el posicionador, sujetarlo y pedir que no se mueva. Mediciones precisas exigen repetir la posición cada vez.",
        "keyPoints": [
          "Bloque bajo las piernas: aplana la curvatura lumbar.",
          "Posicionador de pie: rota la cadera hacia adentro.",
          "La misma posición debe repetirse en cada examen."
        ]
      },
      "interaction:rtg-2026:m30:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior, ¿qué vértebra corresponde al recuadro superior del esquema de columna?",
        "help": "Recuerda dónde empieza la numeración de los recuadros arriba.",
        "feedback": {
          "correct": "Correcto: el recuadro más alto cubre L1.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior, ¿qué vértebra corresponde al recuadro superior del esquema de columna?",
        "options": {
          "option:rtg-2026:m30:aula-03:i1:a": {
            "label": "L1",
            "explanation": "Correcto: el recuadro más alto cubre L1."
          },
          "option:rtg-2026:m30:aula-03:i1:b": {
            "label": "L2",
            "explanation": "L2 es el segundo recuadro; el superior cubre la vértebra que está encima."
          },
          "option:rtg-2026:m30:aula-03:i1:c": {
            "label": "L3",
            "explanation": "L3 es el tercer recuadro, en la parte media de la columna medida."
          },
          "option:rtg-2026:m30:aula-03:i1:d": {
            "label": "L5",
            "explanation": "L5 no tiene recuadro en el esquema y está debajo del último recuadro."
          }
        }
      },
      "interaction:rtg-2026:m30:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: En el esquema derecho, toca el pie colocado en la posición enseñada para medir el fémur.",
        "help": "Recuerda qué hace el posicionador con el pie y, a través de él, con la cadera.",
        "feedback": {
          "correct": "Exacto: ese pie está rotado hacia adentro y sujeto al posicionador, tal como requiere el estudio del fémur.",
          "incorrect": "Ese no es el pie posicionado para el fémur: busca el pie rotado hacia adentro y sujeto al posicionador."
        },
        "prompt": "En el esquema derecho, toca el pie colocado en la posición enseñada para medir el fémur.",
        "regions": {
          "region:rtg-2026:m30:aula-03:i2:1": "Columna recta sobre la mesa",
          "region:rtg-2026:m30:aula-03:i2:2": "Bloque bajo las piernas",
          "region:rtg-2026:m30:aula-03:i2:3": "Posicionador entre los pies",
          "region:rtg-2026:m30:aula-03:i2:4": "Pie a la izquierda del dibujo",
          "region:rtg-2026:m30:aula-03:i2:5": "Pie a la derecha del dibujo"
        }
      },
      "interaction:rtg-2026:m30:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Según la secuencia vista en esta lección, ordena los pasos para posicionar el fémur.",
        "help": "Primero todo el cuerpo, después el pie y al final quedarse quieto.",
        "feedback": {
          "correct": "Seguiste la secuencia exacta, desde acostarse en la mesa hasta quedarse quieto.",
          "incorrect": "Repasa el orden: primero el cuerpo en la mesa, luego el pie en el posicionador y sujeto, y por último pedir inmovilidad."
        },
        "prompt": "Según la secuencia vista en esta lección, ordena los pasos para posicionar el fémur.",
        "items": {
          "item:rtg-2026:m30:aula-03:i3:1": "Acostar al paciente en decúbito supino sobre la mesa",
          "item:rtg-2026:m30:aula-03:i3:4": "Sujetar el pie en su posición",
          "item:rtg-2026:m30:aula-03:i3:3": "Colocar el pie en el posicionador, rotado hacia adentro",
          "item:rtg-2026:m30:aula-03:i3:2": "Centrar el cuerpo en la mesa",
          "item:rtg-2026:m30:aula-03:i3:5": "Pedir al paciente que se quede quieto"
        }
      },
      "interaction:rtg-2026:m30:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada elemento de apoyo o paso con lo que logra.",
        "help": "Separa lo que actúa sobre la columna de lo que actúa sobre el fémur.",
        "feedback": {
          "correct": "Cada elemento de apoyo quedó relacionado con su función.",
          "incorrect": "Repasa el concepto: el bloque bajo las piernas actúa sobre la curvatura lumbar, mientras el posicionador de pie controla la rotación del fémur."
        },
        "prompt": "Relaciona cada elemento de apoyo o paso con lo que logra.",
        "pairs": {
          "pair:rtg-2026:m30:aula-03:i4:1": {
            "left": "Bloque bajo las piernas",
            "right": "Reduce la curvatura de la columna lumbar"
          },
          "pair:rtg-2026:m30:aula-03:i4:2": {
            "left": "Posicionador que rota el pie",
            "right": "Deja el cuello femoral paralelo a la mesa"
          },
          "pair:rtg-2026:m30:aula-03:i4:3": {
            "left": "Columna recta en el centro",
            "right": "Evita una columna rotada en la imagen"
          },
          "pair:rtg-2026:m30:aula-03:i4:4": {
            "left": "Banda del pie en este esquema",
            "right": "Mantiene el pie en rotación interna"
          }
        }
      },
      "interaction:rtg-2026:m30:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: La Sra. Beatriz siente molestia detrás de las rodillas por el bloque y duda. Maneja la conversación dentro de tu papel.",
        "help": "Cuando un paciente siente molestia, ¿qué escuchas y quién decide los ajustes?",
        "feedback": {
          "correct": "Bien hecho: hiciste una pausa, escuchaste y llevaste la decisión del ajuste al equipo.",
          "incorrect": "Revisa tus respuestas: ajustar elementos de apoyo corresponde al equipo, y lo que refiere la paciente se registra."
        },
        "prompt": "La Sra. Beatriz siente molestia detrás de las rodillas por el bloque y duda. Maneja la conversación dentro de tu papel.",
        "name": "Sra. Beatriz",
        "turns": {
          "turn:rtg-2026:m30:aula-03:i5:1": {
            "line": "Este bloque me presiona detrás de las rodillas. ¿Podemos quitarlo para estirar las piernas?",
            "options": {
              "option:rtg-2026:m30:aula-03:i5:1a": {
                "label": "Claro, estirar las piernas es más cómodo y la medición sale igual de todas formas.",
                "reply": "Qué bien, entonces retire el bloque por favor."
              },
              "option:rtg-2026:m30:aula-03:i5:1b": {
                "label": "Hago una pausa, escucho dónde le duele y llamo al equipo para decidir.",
                "reply": "Gracias. No quiero perjudicar el estudio."
              },
              "option:rtg-2026:m30:aula-03:i5:1c": {
                "label": "Aguante un poco más, el bloque debe quedarse para que el examen sirva.",
                "reply": "Está bien... intentaré soportarlo."
              }
            }
          },
          "turn:rtg-2026:m30:aula-03:i5:2": {
            "line": "La banda del pie también me aprieta. ¿Puedo aflojarla yo misma?",
            "options": {
              "option:rtg-2026:m30:aula-03:i5:2a": {
                "label": "Adelante, aflójela usted misma; nadie sabe mejor qué le resulta cómodo en el pie.",
                "reply": "De acuerdo, la suelto ahora mismo."
              },
              "option:rtg-2026:m30:aula-03:i5:2b": {
                "label": "Deje la banda puesta, falta solo un minuto y luego podrá relajarse al terminar.",
                "reply": "Está bien, puedo aguantar un poco más."
              },
              "option:rtg-2026:m30:aula-03:i5:2c": {
                "label": "Espere por favor: el equipo decide los ajustes y registraré su molestia.",
                "reply": "Está bien, esperaré a que venga el equipo."
              }
            }
          }
        }
      },
      "step:rtg-2026:m30:aula-03:fecho": {
        "kind": "presentation",
        "title": "Ya sabes por qué importa cada apoyo",
        "body": "Ahora puedes ordenar el posicionamiento del fémur y explicar qué hacen el bloque, el posicionador y la banda, recordando que la misma posición debe repetirse en cada examen.",
        "dialogue": {
          "lines": [
            {
              "text": "El posicionamiento no es un trámite: es lo que permite que el estudio de hoy hable el mismo idioma que el del año próximo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m30:aula-04": {
      "step:rtg-2026:m30:aula-04:abertura": {
        "kind": "presentation",
        "title": "Qué altera la medición",
        "body": "Hoy aprenderás a detectar lo que no corresponde en una imagen de densitometría y a saber a quién avisar.",
        "dialogue": {
          "setting": "Sala de análisis",
          "lines": [
            {
              "text": "El estudio de columna salió con una mancha blanca muy brillante sobre una vértebra. ¿La borro o repito el estudio?"
            },
            {
              "text": "Ni lo uno ni lo otro. Primero mira toda la imagen y describe lo que ves."
            },
            {
              "text": "¿Qué no corresponde en la imagen? ¿Y a quién se lo comunicas?"
            }
          ]
        }
      },
      "step:rtg-2026:m30:aula-04:conceito": {
        "kind": "presentation",
        "title": "Describe, no lo corrijas tú",
        "body": "En un estudio de columna, revisa si hay algo que no sea hueso o esté fuera de lugar. El metal como una cremallera, un botón o joyas puede alterar la medición. La columna debe quedar recta, con las apófisis espinosas centradas en la imagen. Cada recuadro de región debe cubrir su vértebra. Pedir al paciente ropa sin metal y sin joyas antes de acostarse ayuda a evitar interferencias. Retirar un objeto, excluir una vértebra o repetir un estudio es decisión del equipo. Tu papel es describir lo que ves y avisar al equipo.",
        "keyPoints": [
          "Metal, columna inclinada o recuadro desplazado: descríbelo.",
          "El equipo decide si corregir, excluir o repetir.",
          "Ropa sin metal y sin joyas antes de acostarse."
        ]
      },
      "interaction:rtg-2026:m30:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Según la lección anterior, ¿qué elemento rota la cadera hacia adentro para un estudio de fémur?",
        "help": "Piensa en el elemento de apoyo que mantiene el pie en su lugar.",
        "feedback": {
          "correct": "Correcto: el posicionador gira el pie y rota la cadera hacia adentro.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Según la lección anterior, ¿qué elemento rota la cadera hacia adentro para un estudio de fémur?",
        "options": {
          "option:rtg-2026:m30:aula-04:i1:a": {
            "label": "El bloque bajo las piernas",
            "explanation": "El bloque bajo las piernas actúa sobre la columna al aplanar la espalda baja."
          },
          "option:rtg-2026:m30:aula-04:i1:b": {
            "label": "El posicionador que sujeta el pie",
            "explanation": "Correcto: el posicionador gira el pie y rota la cadera hacia adentro."
          },
          "option:rtg-2026:m30:aula-04:i1:c": {
            "label": "La banda alrededor de la cintura",
            "explanation": "No hay banda en la cintura en este montaje: la banda sujeta el pie."
          },
          "option:rtg-2026:m30:aula-04:i1:d": {
            "label": "El tablero acolchado de la mesa",
            "explanation": "El tablero solo sostiene al paciente y no rota la cadera."
          }
        }
      },
      "interaction:rtg-2026:m30:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: Esta imagen de columna lumbar es de un examen real. Toca lo que puede alterar la medición.",
        "help": "Busca algo que no sea hueso superpuesto sobre una vértebra.",
        "feedback": {
          "correct": "Exacto: una zona muy brillante sobre una vértebra es material denso, como metal o el cemento óseo de este estudio, y puede alterar la medición. Describe dónde está y avisa al equipo.",
          "incorrect": "Esa sección de la columna está alineada y muestra solo hueso: busca algo que no sea hueso sobre una vértebra."
        },
        "prompt": "Esta imagen de columna lumbar es de un examen real. Toca lo que puede alterar la medición.",
        "regions": {
          "region:rtg-2026:m30:aula-04:i2:1": "Mancha muy brillante sobre una vértebra",
          "region:rtg-2026:m30:aula-04:i2:2": "Recuadro superior de la columna",
          "region:rtg-2026:m30:aula-04:i2:3": "Recuadro medio de la columna",
          "region:rtg-2026:m30:aula-04:i2:4": "Recuadro inferior de la columna"
        }
      },
      "interaction:rtg-2026:m30:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: Selecciona todas las acciones adecuadas cuando detectas una zona muy brillante sobre una vértebra.",
        "help": "¿Qué acciones te corresponden y qué decisiones pertenecen al equipo?",
        "feedback": {
          "correct": "Describiste, avisaste y registraste sin decidir en lugar del equipo.",
          "incorrect": "Relee el concepto: describes, avisas y registras; borrar, excluir y esperar están fuera de tu papel."
        },
        "prompt": "Selecciona todas las acciones adecuadas cuando detectas una zona muy brillante sobre una vértebra.",
        "options": {
          "option:rtg-2026:m30:aula-04:i3:a": {
            "label": "Borrar la mancha de la imagen antes de mostrarla al equipo",
            "explanation": "Borrar oculta el problema: el equipo necesita ver la imagen tal como se adquirió."
          },
          "option:rtg-2026:m30:aula-04:i3:b": {
            "label": "Describir dónde está la mancha y qué aspecto tiene",
            "explanation": "Una descripción clara ayuda al equipo a entender qué apareció en el estudio."
          },
          "option:rtg-2026:m30:aula-04:i3:c": {
            "label": "Excluir esa vértebra del cálculo por tu cuenta",
            "explanation": "Excluir una vértebra es decisión del equipo, no del estudiante."
          },
          "option:rtg-2026:m30:aula-04:i3:d": {
            "label": "Avisar al equipo antes de tomar cualquier otra medida",
            "explanation": "Avisar es lo primero: el equipo decide cómo manejar la imagen."
          },
          "option:rtg-2026:m30:aula-04:i3:e": {
            "label": "Esperar hasta el final del turno para mencionar la mancha",
            "explanation": "Esperar deja al paciente y a la imagen sin decisión: avisa de inmediato."
          },
          "option:rtg-2026:m30:aula-04:i3:f": {
            "label": "Registrar lo que viste y lo que comunicaste al equipo",
            "explanation": "El registro deja constancia clara de lo observado y de a quién se avisó."
          }
        }
      },
      "interaction:rtg-2026:m30:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada comprobación según el momento en que ocurre.",
        "help": "La ropa y las joyas se revisan antes; lo demás aparece en el estudio.",
        "feedback": {
          "correct": "Separaste lo que se previene antes de lo que aparece después.",
          "incorrect": "Pregunta por cada comprobación: ¿puede prevenirse mientras el paciente se prepara, o solo aparece en la imagen?"
        },
        "prompt": "Clasifica cada comprobación según el momento en que ocurre.",
        "categories": {
          "group:rtg-2026:m30:aula-04:i4:a": "Antes de acostarse",
          "group:rtg-2026:m30:aula-04:i4:b": "En la imagen adquirida"
        },
        "items": {
          "item:rtg-2026:m30:aula-04:i4:5": "Ver la columna inclinada fuera del eje central",
          "item:rtg-2026:m30:aula-04:i4:3": "Revisar si la ropa tiene cremalleras o botones metálicos",
          "item:rtg-2026:m30:aula-04:i4:1": "Pedir retirar joyas y objetos metálicos",
          "item:rtg-2026:m30:aula-04:i4:2": "Detectar una zona muy brillante sobre una vértebra",
          "item:rtg-2026:m30:aula-04:i4:4": "Ver un recuadro de región desplazado de su vértebra"
        }
      },
      "interaction:rtg-2026:m30:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: En el estudio de fémur de la Sra. Zelia, Duda ve una fila brillante de dientes de cremallera junto al hueso. Evalúa cada una de sus afirmaciones.",
        "help": "¿Qué hace el estudiante y qué queda en manos del equipo?",
        "feedback": {
          "correct": "Te mantuviste dentro de tu papel: describir y avisar.",
          "incorrect": "Relee el concepto: retirar, excluir o repetir es siempre decisión del equipo."
        },
        "prompt": "En el estudio de fémur de la Sra. Zelia, Duda ve una fila brillante de dientes de cremallera junto al hueso. Evalúa cada una de sus afirmaciones.",
        "statements": {
          "statement:rtg-2026:m30:aula-04:i5:1": {
            "text": "Una fila de dientes de cremallera puede interferir con la medición.",
            "explanation": "Verdadero: las cremalleras metálicas están entre los objetos que pueden interferir; el equipo evalúa el impacto."
          },
          "statement:rtg-2026:m30:aula-04:i5:2": {
            "text": "Puedo excluir esa región del fémur del cálculo por mi cuenta.",
            "explanation": "Falso: excluir una región es decisión del equipo, no del estudiante."
          },
          "statement:rtg-2026:m30:aula-04:i5:3": {
            "text": "Describo la fila de dientes y aviso al equipo para que decida.",
            "explanation": "Verdadero: tú describes y avisas, y el equipo decide cualquier corrección."
          },
          "statement:rtg-2026:m30:aula-04:i5:4": {
            "text": "Puedo repetir el estudio ahora mismo sin avisar a nadie primero.",
            "explanation": "Falso: repetir implica otra exposición a radiación y requiere decisión del equipo tras tu aviso."
          }
        }
      },
      "step:rtg-2026:m30:aula-04:fecho": {
        "kind": "presentation",
        "title": "Ya detectas lo que no corresponde",
        "body": "Ahora puedes localizar material denso sobre una vértebra en una imagen, reconocer cremalleras, columnas inclinadas y recuadros desplazados en casos, y sabes qué hacer: describir y avisar al equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "Una descripción clara ahorra tiempo al equipo y protege la precisión de la medición."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m30:aula-05": {
      "step:rtg-2026:m30:aula-05:abertura": {
        "kind": "presentation",
        "title": "Cuerpo completo y composición",
        "body": "Hoy aprenderás a nombrar los componentes y las regiones corporales en que una DXA de cuerpo completo divide el cuerpo.",
        "dialogue": {
          "setting": "Sala de densitometría ósea",
          "lines": [
            {
              "text": "Me dijeron que esta vez es un examen de cuerpo completo. ¿Solo van a mirar mis huesos?",
              "name": "Sr. Lauro"
            },
            {
              "text": "El estudio abarca todo su cuerpo y separa en partes de qué está compuesto. Cada parte tiene un nombre."
            },
            {
              "text": "¿Cuáles son esas partes? ¿Y cómo se divide el cuerpo en regiones?"
            }
          ]
        }
      },
      "step:rtg-2026:m30:aula-05:conceito": {
        "kind": "presentation",
        "title": "Tres componentes, cuatro regiones",
        "body": "Una DXA de cuerpo completo abarca todo el cuerpo y separa tres componentes: hueso, masa magra y grasa. Las líneas de corte dividen el cuerpo en cabeza, brazos, tronco y piernas, y cada región recibe los tres valores. En la imagen de la próxima actividad, las líneas de corte también aíslan la pelvis dentro del tronco. El informe muestra la masa magra total y la masa grasa total. El posicionamiento de brazos y piernas sigue el protocolo del servicio.",
        "keyPoints": [
          "Tres componentes: hueso, masa magra y grasa.",
          "Regiones: cabeza, brazos, tronco y piernas."
        ]
      },
      "interaction:rtg-2026:m30:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Según la lección anterior, ¿qué puede hacer un objeto metálico sobre una vértebra a la medición?",
        "help": "Recuerda la lista de artefactos e interferencias de la lección anterior.",
        "feedback": {
          "correct": "Correcto: el metal puede alterar la medición, así que lo describes y avisas al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Según la lección anterior, ¿qué puede hacer un objeto metálico sobre una vértebra a la medición?",
        "options": {
          "option:rtg-2026:m30:aula-05:i1:a": {
            "label": "Mejorar la nitidez de la imagen de columna",
            "explanation": "El metal no mejora la imagen: produce interferencia."
          },
          "option:rtg-2026:m30:aula-05:i1:b": {
            "label": "Acercar el recuadro de región a la vértebra",
            "explanation": "El metal no mueve el recuadro; añade material denso a la imagen."
          },
          "option:rtg-2026:m30:aula-05:i1:c": {
            "label": "Alterar la medición, por lo que avisas al equipo",
            "explanation": "Correcto: el metal puede alterar la medición, así que lo describes y avisas al equipo."
          },
          "option:rtg-2026:m30:aula-05:i1:d": {
            "label": "Nada, porque solo el hueso aparece en el estudio",
            "explanation": "Los objetos densos también aparecen en el estudio y pueden interferir en la lectura."
          }
        }
      },
      "interaction:rtg-2026:m30:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Etiqueta cuatro regiones corporales en el panel izquierdo tocando la etiqueta y el punto correspondiente.",
        "help": "Empieza en la parte superior del panel izquierdo y sigue las líneas de corte hacia abajo.",
        "feedback": {
          "correct": "Buen trabajo: las líneas de corte separan cabeza, tronco, brazos y piernas.",
          "incorrect": "Una o más etiquetas quedaron fuera de lugar: sigue las líneas de corte desde la línea del cuello hasta la forma en V entre los miembros inferiores."
        },
        "prompt": "Etiqueta cuatro regiones corporales en el panel izquierdo tocando la etiqueta y el punto correspondiente.",
        "points": {
          "point:rtg-2026:m30:aula-05:i2:1": "forma redonda en la parte superior del panel izquierdo",
          "point:rtg-2026:m30:aula-05:i2:2": "sobre las costillas junto a la columna, panel izquierdo",
          "point:rtg-2026:m30:aula-05:i2:3": "forma alargada a la izquierda del tórax, panel izquierdo",
          "point:rtg-2026:m30:aula-05:i2:4": "forma alargada abajo, debajo de la V, panel izquierdo"
        },
        "labels": {
          "label:rtg-2026:m30:aula-05:i2:1": "Cabeza",
          "label:rtg-2026:m30:aula-05:i2:4": "Pierna",
          "label:rtg-2026:m30:aula-05:i2:2": "Tronco",
          "label:rtg-2026:m30:aula-05:i2:5": "Cuello",
          "label:rtg-2026:m30:aula-05:i2:3": "Brazo"
        }
      },
      "interaction:rtg-2026:m30:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Separa qué es un componente corporal de qué es una región corporal.",
        "help": "Una región es un área del cuerpo; un componente es un tipo de tejido.",
        "feedback": {
          "correct": "Separaste con claridad de qué está hecho el cuerpo de en qué zona del cuerpo se mide.",
          "incorrect": "Pregunta por cada tarjeta: ¿nombra de qué tejido está hecho el cuerpo o qué zona corporal se mide?"
        },
        "prompt": "Separa qué es un componente corporal de qué es una región corporal.",
        "categories": {
          "group:rtg-2026:m30:aula-05:i3:a": "Componente",
          "group:rtg-2026:m30:aula-05:i3:b": "Región"
        },
        "items": {
          "item:rtg-2026:m30:aula-05:i3:2": "Piernas",
          "item:rtg-2026:m30:aula-05:i3:5": "Hueso",
          "item:rtg-2026:m30:aula-05:i3:1": "Masa magra",
          "item:rtg-2026:m30:aula-05:i3:4": "Tronco",
          "item:rtg-2026:m30:aula-05:i3:6": "Cabeza",
          "item:rtg-2026:m30:aula-05:i3:3": "Grasa"
        }
      },
      "interaction:rtg-2026:m30:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre la imagen y el estudio de cuerpo completo.",
        "help": "¿Las líneas de corte miden tejidos o simplemente dividen el cuerpo en regiones?",
        "feedback": {
          "correct": "Separaste bien lo que muestra la imagen de lo que no muestra.",
          "incorrect": "Relee el concepto: las líneas de corte dividen el cuerpo en regiones y el estudio cubre todo el cuerpo."
        },
        "prompt": "Evalúa cada afirmación sobre la imagen y el estudio de cuerpo completo.",
        "statements": {
          "statement:rtg-2026:m30:aula-05:i4:1": {
            "text": "El estudio separa el cuerpo en hueso, masa magra y grasa.",
            "explanation": "Verdadero: esos son los tres componentes que separa el examen."
          },
          "statement:rtg-2026:m30:aula-05:i4:2": {
            "text": "Las líneas de corte muestran cuánto tiene el paciente de cada componente.",
            "explanation": "Falso: las líneas de corte solo dividen el cuerpo en regiones; no miden ningún componente."
          },
          "statement:rtg-2026:m30:aula-05:i4:3": {
            "text": "Cada región, como las piernas, recibe los tres valores.",
            "explanation": "Verdadero: cada región se evalúa en hueso, masa magra y grasa."
          },
          "statement:rtg-2026:m30:aula-05:i4:4": {
            "text": "Un estudio de cuerpo completo mide solo la columna lumbar y la cadera.",
            "explanation": "Falso: un estudio de cuerpo completo abarca todo el cuerpo, no solo columna y fémur."
          }
        }
      },
      "interaction:rtg-2026:m30:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cómo respondes a la sugerencia de Duda?",
        "help": "¿Quién define la posición estándar para brazos y piernas?",
        "feedback": {
          "correct": "Correcto: el posicionamiento de brazos, manos, piernas y pies sigue el protocolo del servicio.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo respondes a la sugerencia de Duda?",
        "context": "El Sr. Lauro, paciente simulado, tiene los brazos cruzados sobre el pecho y la mesa es estrecha. Duda quiere dejarlos cruzados para que quepa y dice que la posición de los brazos no influye. La solicitud es de cuerpo completo.",
        "options": {
          "option:rtg-2026:m30:aula-05:i5:a": {
            "label": "Dejar sus brazos cruzados porque la posición no influye",
            "explanation": "El posicionamiento de brazos y piernas sigue el protocolo del servicio, así que sí importa."
          },
          "option:rtg-2026:m30:aula-05:i5:b": {
            "label": "Consultar al equipo qué posición exige el protocolo",
            "explanation": "Correcto: el posicionamiento de brazos, manos, piernas y pies sigue el protocolo del servicio."
          },
          "option:rtg-2026:m30:aula-05:i5:c": {
            "label": "Pedirle que abra los brazos todo lo que pueda",
            "explanation": "Abrirlos al máximo es una suposición propia, no el protocolo del servicio."
          },
          "option:rtg-2026:m30:aula-05:i5:d": {
            "label": "Cambiar el estudio de cuerpo completo por columna lumbar",
            "explanation": "Cambiar el examen solicitado no es decisión del estudiante, y la solicitud sigue siendo cuerpo completo."
          }
        }
      },
      "step:rtg-2026:m30:aula-05:fecho": {
        "kind": "presentation",
        "title": "Ya separas componentes y regiones",
        "body": "Ahora puedes explicar que un estudio de cuerpo completo separa hueso, masa magra y grasa en cabeza, brazos, tronco y piernas, y que las líneas de corte solo dividen el cuerpo en regiones.",
        "dialogue": {
          "lines": [
            {
              "text": "La próxima vez que alguien pregunte qué hace el examen, ya tienes listos los tres componentes y las cuatro regiones."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m30:aula-06": {
      "step:rtg-2026:m30:aula-06:abertura": {
        "kind": "presentation",
        "title": "Comparar con un examen previo",
        "body": "Hoy aprenderás a identificar qué debe repetirse para que dos exámenes puedan compararse.",
        "dialogue": {
          "setting": "Recepción del servicio",
          "lines": [
            {
              "text": "Traje mi examen del año pasado. ¿Me van a medir igual para que el médico pueda compararlos?",
              "name": "Sr. Heitor"
            },
            {
              "text": "El médico hace la comparación. Nuestro trabajo es medir de una forma que se pueda comparar."
            },
            {
              "text": "¿Qué debe mantenerse igual de un examen al siguiente?"
            }
          ]
        }
      },
      "step:rtg-2026:m30:aula-06:conceito": {
        "kind": "presentation",
        "title": "Repetir para poder comparar",
        "body": "Para que el médico compare dos exámenes, el montaje debe repetirse: misma región, mismo lado, misma posición y mismos recuadros. En el esquema, el bloque bajo las piernas y el pie rotado hacia adentro en el posicionador son posiciones que deben replicarse. Los recuadros de cadera se copian de un examen al siguiente. El protocolo del servicio define qué lado o región explorar; ante dudas, consulta al equipo.",
        "keyPoints": [
          "Misma región, mismo lado, misma posición, mismos recuadros.",
          "Recuadros de cadera: se replican en cada examen de seguimiento.",
          "Lado y región: los define el protocolo del servicio."
        ]
      },
      "interaction:rtg-2026:m30:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Según la lección de posicionamiento, ¿qué hace el bloque bajo las piernas durante un estudio de columna?",
        "help": "Piensa en qué ocurre con la curvatura natural de la espalda baja.",
        "feedback": {
          "correct": "Correcto: el bloque reduce la curvatura lumbar para el estudio de columna lumbar.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Según la lección de posicionamiento, ¿qué hace el bloque bajo las piernas durante un estudio de columna?",
        "options": {
          "option:rtg-2026:m30:aula-06:i1:a": {
            "label": "Aplana la pelvis y la columna lumbar",
            "explanation": "Correcto: el bloque reduce la curvatura lumbar para el estudio de columna lumbar."
          },
          "option:rtg-2026:m30:aula-06:i1:b": {
            "label": "Rota la cadera hacia adentro para el fémur",
            "explanation": "El posicionador de pie rota la cadera hacia adentro durante el estudio de fémur."
          },
          "option:rtg-2026:m30:aula-06:i1:c": {
            "label": "Sujeta el pie para que el paciente no se mueva",
            "explanation": "La banda sujeta el pie en este montaje, no el bloque bajo las piernas."
          },
          "option:rtg-2026:m30:aula-06:i1:d": {
            "label": "Acerca el detector al cuerpo del paciente",
            "explanation": "El bloque solo sostiene las piernas; el detector está en el brazo superior."
          }
        }
      },
      "interaction:rtg-2026:m30:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: El examen previo midió la cadera total. Toca el contorno que marca la región que el nuevo estudio debe volver a medir.",
        "help": "¿Qué región del fémur combina las otras dos?",
        "feedback": {
          "correct": "Exacto: el contorno amarillo marca la cadera total, y el examen de seguimiento vuelve a medir esa misma región.",
          "incorrect": "Esa es otra región: la cadera total es el contorno que combina cuello, trocánter y el área justo debajo."
        },
        "prompt": "El examen previo midió la cadera total. Toca el contorno que marca la región que el nuevo estudio debe volver a medir.",
        "regions": {
          "region:rtg-2026:m30:aula-06:i2:1": "Prominencia ósea externa",
          "region:rtg-2026:m30:aula-06:i2:2": "Recuadro largo inclinado",
          "region:rtg-2026:m30:aula-06:i2:3": "Contorno amarillo en la diáfisis",
          "region:rtg-2026:m30:aula-06:i2:4": "Recuadro superior de columna",
          "region:rtg-2026:m30:aula-06:i2:5": "Recuadro inferior de columna"
        }
      },
      "interaction:rtg-2026:m30:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre la comparación de dos exámenes.",
        "help": "Piensa en qué debe mantenerse idéntico y quién determina el lado.",
        "feedback": {
          "correct": "Separaste lo que debe repetirse de lo que define el protocolo del servicio.",
          "incorrect": "Relee el concepto: región, posición y recuadros se repiten, mientras el protocolo del servicio define el lado."
        },
        "prompt": "Evalúa cada afirmación sobre la comparación de dos exámenes.",
        "statements": {
          "statement:rtg-2026:m30:aula-06:i3:1": {
            "text": "El nuevo examen debe medir las mismas regiones que el examen previo.",
            "explanation": "Verdadero: sin la misma región, los dos exámenes no miden lo mismo."
          },
          "statement:rtg-2026:m30:aula-06:i3:2": {
            "text": "El estudiante elige qué lado de la cadera medir en un examen de seguimiento.",
            "explanation": "Falso: el protocolo del servicio define el lado y la región; las dudas van al equipo."
          },
          "statement:rtg-2026:m30:aula-06:i3:3": {
            "text": "La posición de pies y piernas debe repetir el montaje del examen previo.",
            "explanation": "Verdadero: la precisión de la medición depende de repetir siempre el posicionamiento correcto."
          },
          "statement:rtg-2026:m30:aula-06:i3:4": {
            "text": "Los recuadros de región de la cadera se replican en el examen de seguimiento.",
            "explanation": "Verdadero: replicar los recuadros mantiene constante el área medida a lo largo del tiempo."
          }
        }
      },
      "interaction:rtg-2026:m30:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces ante la sugerencia de Duda?",
        "help": "Sin el registro previo, ¿adivinas la posición o avisas a quienes deciden?",
        "feedback": {
          "correct": "Correcto: falta el registro previo de posicionamiento, así que el equipo decide cómo proceder.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces ante la sugerencia de Duda?",
        "context": "El Sr. Heitor trajo un estudio de otro centro sin registro de cómo se posicionó su pie. Duda sugiere posicionarlo como parezca mejor y anotar que coincide con el examen previo.",
        "options": {
          "option:rtg-2026:m30:aula-06:i4:a": {
            "label": "Posicionar como parezca mejor y anotar que coincide",
            "explanation": "Anotar \"coincide\" sin conocer la posición previa registra algo que nadie verificó."
          },
          "option:rtg-2026:m30:aula-06:i4:b": {
            "label": "Pedirle que recuerde la posición y registrar lo que diga",
            "explanation": "La memoria del paciente no reemplaza un registro: puede no conocer el montaje exacto."
          },
          "option:rtg-2026:m30:aula-06:i4:c": {
            "label": "Explorar solo la columna, que no exige registro previo",
            "explanation": "Cambiar la región solicitada no es tu decisión, y la columna también depende de la posición."
          },
          "option:rtg-2026:m30:aula-06:i4:d": {
            "label": "Avisar al equipo que falta el registro y seguir su plan",
            "explanation": "Correcto: falta el registro previo de posicionamiento, así que el equipo decide cómo proceder."
          }
        }
      },
      "interaction:rtg-2026:m30:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: El Sr. Heitor quiere saber si el examen de hoy coincidirá con el del año pasado. Responde dentro de tu papel.",
        "help": "¿Qué define el protocolo y qué llevas al equipo?",
        "feedback": {
          "correct": "Bien manejado: explicaste que sigues el registro y el protocolo, y llevaste la duda sobre el lado al equipo.",
          "incorrect": "Revisa tus respuestas: la comparación depende de repetir región y posición, y el protocolo del servicio define el lado."
        },
        "prompt": "El Sr. Heitor quiere saber si el examen de hoy coincidirá con el del año pasado. Responde dentro de tu papel.",
        "name": "Sr. Heitor",
        "turns": {
          "turn:rtg-2026:m30:aula-06:i5:1": {
            "line": "El médico comparará ambos exámenes, ¿verdad? ¿Me van a medir de la misma manera?",
            "options": {
              "option:rtg-2026:m30:aula-06:i5:1a": {
                "label": "Cada examen es un poco distinto y el software ajusta todo después de todos modos.",
                "reply": "¿Entonces no importa cómo me posicionen?"
              },
              "option:rtg-2026:m30:aula-06:i5:1b": {
                "label": "Reviso el registro previo para ver cómo se hizo y sigo el protocolo.",
                "reply": "Qué bien, entonces hay un registro. Eso me da confianza."
              },
              "option:rtg-2026:m30:aula-06:i5:1c": {
                "label": "Lo colocaré en la posición que le resulte más cómoda y lo demás se acomoda solo.",
                "reply": "Bueno, la comodidad importa, ¿pero qué pasa con comparar los estudios?"
              }
            }
          },
          "turn:rtg-2026:m30:aula-06:i5:2": {
            "line": "Hoy me duele menos la cadera izquierda. ¿Podemos explorar esa en lugar de la derecha?",
            "options": {
              "option:rtg-2026:m30:aula-06:i5:2a": {
                "label": "Sí, el lado que duele menos es siempre el mejor para medir en este estudio.",
                "reply": "Entonces exploremos el lado izquierdo y terminemos."
              },
              "option:rtg-2026:m30:aula-06:i5:2b": {
                "label": "Si usted prefiere, medimos el lado izquierdo y anoto que fue su elección.",
                "reply": "Está bien, anote que yo elegí el lado izquierdo."
              },
              "option:rtg-2026:m30:aula-06:i5:2c": {
                "label": "El protocolo define el lado. Le avisaré al equipo lo que me comentó.",
                "reply": "De acuerdo, entonces esperaré al equipo."
              }
            }
          }
        }
      },
      "step:rtg-2026:m30:aula-06:fecho": {
        "kind": "presentation",
        "title": "Ya sabes qué debe repetirse",
        "body": "Ahora puedes explicar que la región, la posición y los recuadros deben repetirse para que dos exámenes sigan siendo comparables, y llevar las decisiones de protocolo al equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "Medir con cuidado hoy prepara el estudio de mañana: la repetición constante facilita el trabajo de todos."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m30:aula-01:c1": {
      "prompt": "En el esquema del densitómetro, ¿dónde se sitúa la fuente de rayos X respecto al paciente en decúbito supino?",
      "options": {
        "option:rtg-2026:m30:aula-01:c1:a": "Encima del paciente, dentro del brazo del detector",
        "option:rtg-2026:m30:aula-01:c1:b": "Debajo de la mesa, con el detector encima",
        "option:rtg-2026:m30:aula-01:c1:c": "Al costado de la mesa, alineada con el hombro",
        "option:rtg-2026:m30:aula-01:c1:d": "Detrás de la mesa, fijada en el suelo de la sala"
      },
      "feedback": {
        "correct": "Correcto: la fuente está debajo de la mesa y el haz viaja hacia arriba hasta el detector.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m30:aula-01:c2": {
      "prompt": "¿Qué ocurre con los dos niveles de energía al atravesar el hueso y el tejido blando?",
      "options": {
        "option:rtg-2026:m30:aula-01:c2:a": "Ambos tejidos absorben los dos niveles exactamente igual",
        "option:rtg-2026:m30:aula-01:c2:b": "Solo el hueso los absorbe; el tejido blando deja pasar todo",
        "option:rtg-2026:m30:aula-01:c2:c": "El tejido blando absorbe ambos niveles y el hueso ninguno",
        "option:rtg-2026:m30:aula-01:c2:d": "El hueso y el tejido blando los absorben de forma distinta"
      },
      "feedback": {
        "correct": "Correcto: esa diferencia de absorción permite al software separar el hueso del tejido blando.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m30:aula-02:c1": {
      "prompt": "En la imagen de columna lumbar, ¿qué vértebras tienen cada una su propio recuadro?",
      "options": {
        "option:rtg-2026:m30:aula-02:c1:a": "De L1 a L4",
        "option:rtg-2026:m30:aula-02:c1:b": "De L2 a L5",
        "option:rtg-2026:m30:aula-02:c1:c": "Solo la primera y la última vértebra lumbar",
        "option:rtg-2026:m30:aula-02:c1:d": "Todas desde torácica hasta la última lumbar"
      },
      "feedback": {
        "correct": "Correcto: los cuatro recuadros cubren las vértebras de L1 a L4.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m30:aula-02:c2": {
      "prompt": "Para verificar el nivel vertebral, la cresta ilíaca sirve de referencia. ¿Cerca de qué espacio suele alinearse?",
      "options": {
        "option:rtg-2026:m30:aula-02:c2:a": "Entre L1 y L2",
        "option:rtg-2026:m30:aula-02:c2:b": "Entre L2 y L3",
        "option:rtg-2026:m30:aula-02:c2:c": "Entre L4 y L5",
        "option:rtg-2026:m30:aula-02:c2:d": "Entre L5 y el sacro"
      },
      "feedback": {
        "correct": "Correcto: la cresta ilíaca suele alinearse cerca del espacio entre L4 y L5.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m30:aula-03:c1": {
      "prompt": "¿Por qué debe repetirse la misma posición en cada examen?",
      "options": {
        "option:rtg-2026:m30:aula-03:c1:a": "Para que el paciente se acostumbre y se relaje",
        "option:rtg-2026:m30:aula-03:c1:b": "Para que cada estudio futuro tarde menos tiempo",
        "option:rtg-2026:m30:aula-03:c1:c": "La precisión de la medición depende de la posición",
        "option:rtg-2026:m30:aula-03:c1:d": "Porque el equipo no inicia si la posición no coincide"
      },
      "feedback": {
        "correct": "Correcto: sin repetir la misma posición, la medición de un estudio no es comparable con la siguiente.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m30:aula-03:c2": {
      "prompt": "La Sra. Beatriz está en decúbito supino con caderas y rodillas flexionadas y las piernas sobre el bloque acolchado. ¿Qué medición se está preparando?",
      "options": {
        "option:rtg-2026:m30:aula-03:c2:a": "Columna lumbar",
        "option:rtg-2026:m30:aula-03:c2:b": "Fémur, con la cadera rotada",
        "option:rtg-2026:m30:aula-03:c2:c": "Cuerpo completo, dividido por regiones",
        "option:rtg-2026:m30:aula-03:c2:d": "Ninguna: el bloque es solo para comodidad"
      },
      "feedback": {
        "correct": "Correcto: el bloque bajo las piernas aplana la espalda baja para un estudio de columna lumbar.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m30:aula-04:c1": {
      "prompt": "En una imagen DXA de columna lumbar, ¿cómo deben aparecer las apófisis espinosas?",
      "options": {
        "option:rtg-2026:m30:aula-04:c1:a": "Desplazadas hacia un lado de la mesa",
        "option:rtg-2026:m30:aula-04:c1:b": "Fuera de la imagen para ver solo los cuerpos",
        "option:rtg-2026:m30:aula-04:c1:c": "En curva siguiendo la espalda baja",
        "option:rtg-2026:m30:aula-04:c1:d": "Centradas en la imagen, con la columna recta"
      },
      "feedback": {
        "correct": "Correcto: columna recta con las apófisis espinosas centradas en la imagen.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m30:aula-04:c2": {
      "prompt": "Duda detecta una cremallera junto a la columna y quiere excluir la vértebra del cálculo. ¿Qué le dices?",
      "options": {
        "option:rtg-2026:m30:aula-04:c2:a": "Exclúyela para que la lectura no salga mal",
        "option:rtg-2026:m30:aula-04:c2:b": "Describe lo que ves y avisa: el equipo decide",
        "option:rtg-2026:m30:aula-04:c2:c": "Repite el estudio ahora antes de que se levante",
        "option:rtg-2026:m30:aula-04:c2:d": "Déjalo así, una cremallera no afecta la lectura"
      },
      "feedback": {
        "correct": "Correcto: describes y avisas, y el equipo decide cómo proceder.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m30:aula-05:c1": {
      "prompt": "¿En cuántos componentes separa el cuerpo una DXA de cuerpo completo, según la lección?",
      "options": {
        "option:rtg-2026:m30:aula-05:c1:a": "Dos: masa magra y grasa, sin hueso",
        "option:rtg-2026:m30:aula-05:c1:b": "Tres: hueso, masa magra y grasa",
        "option:rtg-2026:m30:aula-05:c1:c": "Cuatro, uno por cada región corporal",
        "option:rtg-2026:m30:aula-05:c1:d": "Solo uno: únicamente masa corporal total"
      },
      "feedback": {
        "correct": "Correcto: esos son los tres componentes separados por el estudio.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m30:aula-05:c2": {
      "prompt": "Según la lección, ¿qué recibe cada región corporal en un estudio de cuerpo completo?",
      "options": {
        "option:rtg-2026:m30:aula-05:c2:a": "Solo el valor de hueso; masa magra y grasa son totales",
        "option:rtg-2026:m30:aula-05:c2:b": "Una cifra combinada de masa sin separar componentes",
        "option:rtg-2026:m30:aula-05:c2:c": "Los tres valores: hueso, masa magra y grasa",
        "option:rtg-2026:m30:aula-05:c2:d": "Valores solo del tronco, sin medir las demás regiones"
      },
      "feedback": {
        "correct": "Correcto: cada región, como las piernas, recibe los tres valores.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m30:aula-06:c1": {
      "prompt": "Para que dos exámenes de fémur sean comparables, ¿qué debe repetirse?",
      "options": {
        "option:rtg-2026:m30:aula-06:c1:a": "La región medida y la posición de la pierna y el pie",
        "option:rtg-2026:m30:aula-06:c1:b": "La misma ropa que usó el paciente el día del examen",
        "option:rtg-2026:m30:aula-06:c1:c": "El nombre de la persona que programó la cita",
        "option:rtg-2026:m30:aula-06:c1:d": "El acompañante que ingresó a la sala de imagen"
      },
      "feedback": {
        "correct": "Correcto: región y posición deben repetirse para que las mediciones puedan compararse.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m30:aula-06:c2": {
      "prompt": "Al repetir un estudio de fémur, ¿qué se hace con los recuadros de región de la cadera?",
      "options": {
        "option:rtg-2026:m30:aula-06:c2:a": "Se dibujan más grandes por precaución",
        "option:rtg-2026:m30:aula-06:c2:b": "Quedan a criterio de quien posiciona ese día",
        "option:rtg-2026:m30:aula-06:c2:c": "Se cambian por recuadros de región de columna",
        "option:rtg-2026:m30:aula-06:c2:d": "Se replican a partir del examen previo"
      },
      "feedback": {
        "correct": "Correcto: replicar los recuadros mantiene constante la región medida.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m30:aula-01": {
      "hook": "Completa la frase: debajo de la mesa está la fuente de rayos X, y en el brazo superior está el ...",
      "guided": {
        "prompt": "¿Qué pieza se sitúa en el brazo por encima del paciente en decúbito supino?",
        "options": {
          "option:rtg-2026:m30:aula-01:rg:a": "La fuente de rayos X",
          "option:rtg-2026:m30:aula-01:rg:b": "El detector",
          "option:rtg-2026:m30:aula-01:rg:c": "El tablero de la mesa",
          "option:rtg-2026:m30:aula-01:rg:d": "La base de la mesa"
        },
        "feedback": {
          "correct": "Correcto: el detector recibe el haz después de que atraviesa al paciente.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Caio separa limaduras de hierro de la arena usando un imán. ¿En qué se parece esto al modo en que un densitómetro usa dos niveles de energía?",
        "options": {
          "option:rtg-2026:m30:aula-01:rt:a": "En medir el mismo material dos veces para promediar",
          "option:rtg-2026:m30:aula-01:rt:b": "En volver más liviano el material para medirlo mejor",
          "option:rtg-2026:m30:aula-01:rt:c": "En usar una diferencia entre materiales para separarlos",
          "option:rtg-2026:m30:aula-01:rt:d": "En ocultar el material que estorba al hacer la medición"
        },
        "feedback": {
          "correct": "Correcto: el imán separa por respuesta magnética, y los niveles de energía separan por diferencia de absorción.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m30:aula-02": {
      "hook": "Completa la frase: las vértebras lumbares se cuentan ...",
      "guided": {
        "prompt": "¿En qué dirección se cuentan las vértebras lumbares, según la lección?",
        "options": {
          "option:rtg-2026:m30:aula-02:rg:a": "De arriba abajo, empezando por el cráneo",
          "option:rtg-2026:m30:aula-02:rg:b": "De abajo hacia arriba",
          "option:rtg-2026:m30:aula-02:rg:c": "Del centro hacia ambos extremos",
          "option:rtg-2026:m30:aula-02:rg:d": "De izquierda a derecha en la imagen"
        },
        "feedback": {
          "correct": "Correcto: el conteo empieza abajo, donde la cresta ilíaca ayuda a ubicar L4 y L5.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En un modelo de columna sin etiquetas, Duda quiere ubicar L4. ¿Qué referencia ósea de la lección utiliza?",
        "options": {
          "option:rtg-2026:m30:aula-02:rt:a": "La cresta ilíaca, cerca de L4 y L5",
          "option:rtg-2026:m30:aula-02:rt:b": "El trocánter mayor en el fémur",
          "option:rtg-2026:m30:aula-02:rt:c": "La cabeza del fémur dentro de la cadera",
          "option:rtg-2026:m30:aula-02:rt:d": "El recuadro del cuello femoral, inclinado"
        },
        "feedback": {
          "correct": "Correcto: la cresta ilíaca es la referencia para encontrar L4 y L5.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m30:aula-03": {
      "hook": "Completa la frase: para aplanar la columna lumbar, las piernas descansan sobre un ...",
      "guided": {
        "prompt": "¿Qué elemento de apoyo aplana la columna lumbar durante un estudio de columna?",
        "options": {
          "option:rtg-2026:m30:aula-03:rg:a": "El bloque bajo las piernas",
          "option:rtg-2026:m30:aula-03:rg:b": "El posicionador que rota el pie",
          "option:rtg-2026:m30:aula-03:rg:c": "La banda que sujeta el pie",
          "option:rtg-2026:m30:aula-03:rg:d": "El brazo superior del detector"
        },
        "feedback": {
          "correct": "Correcto: el bloque eleva las piernas y aplana la pelvis y la espalda baja.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En un estudio fotográfico, un fotógrafo coloca un cojín bajo las rodillas de un modelo acostado para que su espalda baja quede plana. ¿Qué cumple una función parecida en una sala de DXA?",
        "options": {
          "option:rtg-2026:m30:aula-03:rt:a": "El posicionador que rota el pie",
          "option:rtg-2026:m30:aula-03:rt:b": "La banda que sujeta el pie",
          "option:rtg-2026:m30:aula-03:rt:c": "El brazo superior del detector",
          "option:rtg-2026:m30:aula-03:rt:d": "El bloque bajo las piernas"
        },
        "feedback": {
          "correct": "Correcto: igual que el cojín, el bloque aplana la columna lumbar.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m30:aula-04": {
      "hook": "Completa la frase: cuando veo metal en una imagen, describo lo que veo y ...",
      "guided": {
        "prompt": "¿Qué haces después de describir lo que viste en la imagen?",
        "options": {
          "option:rtg-2026:m30:aula-04:rg:a": "Borro la mancha y sigo con el turno",
          "option:rtg-2026:m30:aula-04:rg:b": "Excluyo la vértebra por mi cuenta",
          "option:rtg-2026:m30:aula-04:rg:c": "Aviso al equipo",
          "option:rtg-2026:m30:aula-04:rg:d": "Espero a que el paciente se haya ido"
        },
        "feedback": {
          "correct": "Correcto: después de describir lo que ves, avisa al equipo para que decida.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En una foto de identificación, un reflejo brillante cubre parte del rostro de la persona. ¿A qué idea de la lección se parece?",
        "options": {
          "option:rtg-2026:m30:aula-04:rt:a": "Un recuadro desplazado igual mide la zona buscada",
          "option:rtg-2026:m30:aula-04:rt:b": "Un objeto brillante sobre la región interfiere en su lectura",
          "option:rtg-2026:m30:aula-04:rt:c": "Una columna inclinada siempre mejora la imagen medida",
          "option:rtg-2026:m30:aula-04:rt:d": "La ropa holgada sin metal hace que el paciente pese más"
        },
        "feedback": {
          "correct": "Correcto: igual que un reflejo en una foto, el metal sobre la región puede alterar la medición.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m30:aula-05": {
      "hook": "Completa la lista: hueso, masa magra y ...",
      "guided": {
        "prompt": "¿Cuál es el tercer componente que separa un estudio de cuerpo completo?",
        "options": {
          "option:rtg-2026:m30:aula-05:rg:a": "Cartílago",
          "option:rtg-2026:m30:aula-05:rg:b": "Sangre",
          "option:rtg-2026:m30:aula-05:rg:c": "Piel",
          "option:rtg-2026:m30:aula-05:rg:d": "Grasa"
        },
        "feedback": {
          "correct": "Correcto: hueso, masa magra y grasa son los tres componentes.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En una tienda, el inventario se organiza por estante y, en cada estante, por tipo de producto. En una DXA de cuerpo completo, ¿a qué equivale el estante?",
        "options": {
          "option:rtg-2026:m30:aula-05:rt:a": "A la región corporal, como las piernas",
          "option:rtg-2026:m30:aula-05:rt:b": "Al componente, como la grasa corporal",
          "option:rtg-2026:m30:aula-05:rt:c": "Al informe escrito del médico",
          "option:rtg-2026:m30:aula-05:rt:d": "Al hueso, mostrado en el panel izquierdo"
        },
        "feedback": {
          "correct": "Correcto: el estante es la ubicación, igual que una región corporal.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m30:aula-06": {
      "hook": "Completa la frase: qué lado de la cadera medir lo define el ...",
      "guided": {
        "prompt": "¿Qué define qué lado de la cadera se mide en un examen de seguimiento?",
        "options": {
          "option:rtg-2026:m30:aula-06:rg:a": "El estudiante, según el que resulte más fácil",
          "option:rtg-2026:m30:aula-06:rg:b": "El protocolo del servicio",
          "option:rtg-2026:m30:aula-06:rg:c": "El paciente, según cómo se sienta ese día",
          "option:rtg-2026:m30:aula-06:rg:d": "El software, una vez terminado el estudio"
        },
        "feedback": {
          "correct": "Correcto: el protocolo del servicio define el lado y las dudas van al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Duda compara la estatura de un niño en dos fechas: descalzo y erguido la primera vez, con zapatillas y encorvado la segunda. ¿Qué falló, igual que en DXA?",
        "options": {
          "option:rtg-2026:m30:aula-06:rt:a": "El niño creció muy poco entre ambas fechas",
          "option:rtg-2026:m30:aula-06:rt:b": "La cinta métrica era de un color distinto",
          "option:rtg-2026:m30:aula-06:rt:c": "La posición y las condiciones no se repitieron",
          "option:rtg-2026:m30:aula-06:rt:d": "La segunda fecha de medición fue demasiado pronto"
        },
        "feedback": {
          "correct": "Correcto: sin repetir la posición, ambas mediciones no pueden compararse.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
