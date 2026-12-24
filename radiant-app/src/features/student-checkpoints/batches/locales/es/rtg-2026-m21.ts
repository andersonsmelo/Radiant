// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M21_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m21",
  "unitId": "unit:rtg-2026:m21",
  "contentVersion": "rtg-2026-m21-v1",
  "locale": "es",
  "materialSha256": "b46fff0405e34c849a62d9bd3fd60b0c55b857e81dd7f8600db152800da4b381",
  "presentation": {
    "title": "Radiobiología y dosimetría",
    "description": "Del fotón al ADN, de las tres magnitudes de dosis al dosímetro personal y al indicador del equipo, y de la distancia y el blindaje en números a detectar un registro de dosis inusual.",
    "unitTitle": "Radiobiología y dosimetría",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Radiobiología y dosimetría."
    }
  },
  "activities": {
    "activity:rtg-2026:m21:aula-01": {
      "step:rtg-2026:m21:aula-01:abertura": {
        "kind": "presentation",
        "title": "Del fotón al ADN",
        "body": "Hoy aprenderás a distinguir la acción directa de la acción indirecta de la radiación sobre el ADN y la rotura de cadena simple de la rotura de doble cadena.",
        "dialogue": {
          "setting": "Laboratorio didáctico",
          "lines": [
            {
              "text": "Profa. Lia, ¿la radiación atraviesa directamente el ADN como una bala?"
            },
            {
              "text": "A veces impacta la molécula directamente. Pero las células contienen agua, y eso cambia la historia."
            },
            {
              "text": "Hoy seguiremos el recorrido del fotón hasta la cadena de ADN."
            }
          ]
        }
      },
      "step:rtg-2026:m21:aula-01:conceito": {
        "kind": "presentation",
        "title": "Directa, indirecta, simple y doble",
        "body": "La radiación puede dañar el ADN de dos maneras. En la acción directa, ioniza la propia molécula de ADN. En la acción indirecta, actúa sobre el agua celular: el fotón golpea una molécula de agua, se forma un radical libre muy reactivo que alcanza el ADN y rompe una cadena. Los rayos X también dañan el ADN por esta vía. La rotura de cadena simple afecta una sola cadena y suele repararse con facilidad. La rotura de doble cadena corta ambas cadenas cerca una de la otra: es una lesión más grave y su reparación suele ser imprecisa. Este modelo celular no predice el desenlace de una persona.",
        "keyPoints": [
          "Directa: la radiación impacta el ADN. Indirecta: impacta el agua y un radical llega al ADN.",
          "La rotura de cadena simple suele repararse; la de doble cadena suele repararse de forma imprecisa.",
          "Es un modelo celular y no predice lo que ocurrirá en una persona."
        ]
      },
      "interaction:rtg-2026:m21:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En M04 separaste las reacciones tisulares de los efectos estocásticos. ¿Cuál de estos es un ejemplo de reacción tisular?",
        "help": "Piensa en el ejemplo que solo aparece por encima de una dosis umbral.",
        "feedback": {
          "correct": "Exacto: una quemadura en la piel solo aparece por encima de una dosis umbral.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En M04 separaste las reacciones tisulares de los efectos estocásticos. ¿Cuál de estos es un ejemplo de reacción tisular?",
        "options": {
          "option:rtg-2026:m21:aula-01:i1:a": {
            "label": "Quemadura en la piel",
            "explanation": "Exacto: una quemadura en la piel solo aparece por encima de una dosis umbral."
          },
          "option:rtg-2026:m21:aula-01:i1:b": {
            "label": "Mayor riesgo de cáncer",
            "explanation": "Ese es un efecto estocástico: su probabilidad aumenta con la dosis, sin dosis umbral."
          },
          "option:rtg-2026:m21:aula-01:i1:c": {
            "label": "Efecto hereditario",
            "explanation": "Los efectos hereditarios también son estocásticos y se tratan como probabilidad."
          },
          "option:rtg-2026:m21:aula-01:i1:d": {
            "label": "Ningún efecto con cualquier dosis",
            "explanation": "En protección radiológica, se asume que incluso dosis pequeñas conllevan un pequeño aumento del riesgo."
          }
        }
      },
      "interaction:rtg-2026:m21:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Rotula el esquema del ADN tocando cada etiqueta y el punto que nombra.",
        "help": "Empieza por el punto donde la flecha del fotón alcanza la cadena superior.",
        "feedback": {
          "correct": "Muy bien: el impacto directo está en la cadena, el radical proviene del agua y la rotura de doble cadena corta ambas.",
          "incorrect": "Al menos una etiqueta está fuera de lugar: sigue el recorrido del radical desde el agua y cuenta cuántas cadenas corta cada lesión."
        },
        "prompt": "Rotula el esquema del ADN tocando cada etiqueta y el punto que nombra.",
        "points": {
          "point:rtg-2026:m21:aula-01:i2:1": "a la izquierda, punto rodeado en la cadena superior",
          "point:rtg-2026:m21:aula-01:i2:2": "arriba a la derecha, círculo grande con dos pequeños",
          "point:rtg-2026:m21:aula-01:i2:3": "a la derecha, halo sobre el trazo discontinuo",
          "point:rtg-2026:m21:aula-01:i2:4": "abajo, un solo corte en la cadena inferior",
          "point:rtg-2026:m21:aula-01:i2:5": "a la derecha, ambas cadenas cortadas al mismo nivel"
        },
        "labels": {
          "label:rtg-2026:m21:aula-01:i2:5": "Rotura de doble cadena",
          "label:rtg-2026:m21:aula-01:i2:6": "Reparación celular",
          "label:rtg-2026:m21:aula-01:i2:4": "Rotura de cadena simple",
          "label:rtg-2026:m21:aula-01:i2:3": "Radical libre",
          "label:rtg-2026:m21:aula-01:i2:1": "Impacto directo",
          "label:rtg-2026:m21:aula-01:i2:2": "Agua alcanzada"
        }
      },
      "interaction:rtg-2026:m21:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena la acción indirecta según la secuencia enseñada en esta lección.",
        "help": "El radical solo se forma después de que el fotón impacta el agua.",
        "feedback": {
          "correct": "Así es: del fotón al agua, del agua al radical y del radical a la cadena.",
          "incorrect": "Repasa el recorrido: el daño al ADN ocurre al final, después de que el radical se forma y alcanza la cadena."
        },
        "prompt": "Ordena la acción indirecta según la secuencia enseñada en esta lección.",
        "items": {
          "item:rtg-2026:m21:aula-01:i3:2": "Se forma un radical libre",
          "item:rtg-2026:m21:aula-01:i3:4": "La cadena de ADN se rompe",
          "item:rtg-2026:m21:aula-01:i3:3": "El radical llega al ADN",
          "item:rtg-2026:m21:aula-01:i3:1": "Un fotón impacta una molécula de agua"
        }
      },
      "interaction:rtg-2026:m21:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre el daño al ADN.",
        "help": "Cuenta las cadenas rotas y pregúntate de dónde provino el daño.",
        "feedback": {
          "correct": "Separaste bien qué hace cada vía y cuántas cadenas corta cada tipo de rotura.",
          "incorrect": "Relee el concepto: directa e indirecta difieren en la vía, mientras que simple y doble difieren en cuántas cadenas se rompen."
        },
        "prompt": "Evalúa cada afirmación sobre el daño al ADN.",
        "statements": {
          "statement:rtg-2026:m21:aula-01:i4:1": {
            "text": "En la acción directa, la radiación ioniza la propia molécula de ADN.",
            "explanation": "Verdadero: en la vía directa, el fotón o la partícula impacta directamente el ADN."
          },
          "statement:rtg-2026:m21:aula-01:i4:2": {
            "text": "Una rotura de cadena simple corta las dos cadenas de la molécula de ADN.",
            "explanation": "Falso: la rotura simple corta una cadena; cortar ambas cerca es una rotura de doble cadena."
          },
          "statement:rtg-2026:m21:aula-01:i4:3": {
            "text": "Los rayos X también dañan el ADN de forma indirecta a través del agua celular.",
            "explanation": "Verdadero: los radicales libres formados en el agua de la célula alcanzan el ADN y lo dañan."
          },
          "statement:rtg-2026:m21:aula-01:i4:4": {
            "text": "Toda rotura de doble cadena deja un daño que la célula jamás puede reparar.",
            "explanation": "Falso: las células tienen sistemas de reparación que pueden restaurar el ADN o cometer errores."
          }
        }
      },
      "interaction:rtg-2026:m21:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la frase sobre el esquema.",
        "help": "Origen en el agua y una sola cadena: dos pistas para dos espacios.",
        "feedback": {
          "correct": "Exacto: el radical proviene del agua, por eso la acción es indirecta, y una sola cadena da una rotura de cadena simple.",
          "incorrect": "Observa de dónde vino el daño y cuántas cadenas se rompieron: el agua y un radical señalan acción indirecta."
        },
        "prompt": "Completa la frase sobre el esquema.",
        "segments": [
          "En un esquema, un radical proveniente del agua corta una sola cadena del ADN: es una acción ",
          " que deja una rotura de ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m21:aula-01:i5:5": "oblicua",
          "token:rtg-2026:m21:aula-01:i5:3": "directa",
          "token:rtg-2026:m21:aula-01:i5:1": "indirecta",
          "token:rtg-2026:m21:aula-01:i5:2": "cadena simple",
          "token:rtg-2026:m21:aula-01:i5:4": "doble cadena"
        }
      },
      "step:rtg-2026:m21:aula-01:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Puedes distinguir la acción directa de la indirecta, seguir el radical desde el agua hasta el ADN y diferenciar rotura de cadena simple y de doble cadena sin predecir el desenlace de una persona.",
        "dialogue": {
          "lines": [
            {
              "text": "En la próxima lección pondremos nombre y unidad a la energía que llega al tejido."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m21:aula-02": {
      "step:rtg-2026:m21:aula-02:abertura": {
        "kind": "presentation",
        "title": "Tres magnitudes de dosis",
        "body": "Hoy aprenderás a explicar qué responde cada dosis (absorbida, equivalente y efectiva), junto con sus unidades.",
        "dialogue": {
          "setting": "Sala de estudio",
          "lines": [
            {
              "text": "El informe muestra gray y el registro del personal muestra sievert. ¿Son lo mismo?"
            },
            {
              "text": "Parecen parientes cercanos, pero responden preguntas distintas."
            },
            {
              "text": "Separemos las tres preguntas."
            }
          ]
        }
      },
      "step:rtg-2026:m21:aula-02:conceito": {
        "kind": "presentation",
        "title": "Tres preguntas, tres dosis",
        "body": "La dosis absorbida es la energía depositada por kilogramo de materia, en gray (Gy). La dosis equivalente multiplica la absorbida en un órgano por el factor de ponderación de la radiación (1 para fotones; mayor para partículas como las alfa), en sievert (Sv). La dosis efectiva suma esas equivalentes usando el factor de ponderación tisular, también en sievert. Los factores provienen de la ICRP. Son magnitudes de protección, no el riesgo individual.",
        "keyPoints": [
          "Absorbida: energía por kilogramo, en gray.",
          "Equivalente: considera el tipo de radiación, en sievert.",
          "Efectiva: considera varios órganos, en sievert."
        ]
      },
      "interaction:rtg-2026:m21:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En M04 los límites de dosis ocupacional y del público aparecieron en mSv. ¿De qué unidad es submúltiplo el mSv?",
        "help": "Los límites de protección radiológica usan la unidad de las magnitudes ponderadas.",
        "feedback": {
          "correct": "Exacto: un milisievert equivale a la milésima parte de un sievert.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En M04 los límites de dosis ocupacional y del público aparecieron en mSv. ¿De qué unidad es submúltiplo el mSv?",
        "options": {
          "option:rtg-2026:m21:aula-02:i1:a": {
            "label": "Sievert",
            "explanation": "Exacto: un milisievert equivale a la milésima parte de un sievert."
          },
          "option:rtg-2026:m21:aula-02:i1:b": {
            "label": "Gray",
            "explanation": "El gray mide dosis absorbida; los límites de protección radiológica usan sievert."
          },
          "option:rtg-2026:m21:aula-02:i1:c": {
            "label": "Becquerel",
            "explanation": "El becquerel mide la actividad de una fuente, no la dosis."
          },
          "option:rtg-2026:m21:aula-02:i1:d": {
            "label": "Culombio por kilogramo",
            "explanation": "Esa unidad mide exposición en aire, no límites de dosis."
          }
        }
      },
      "interaction:rtg-2026:m21:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada magnitud con la pregunta que responde.",
        "help": "Pregúntate por cada una: ¿pondera el tipo de radiación, los órganos o ninguno?",
        "feedback": {
          "correct": "Exacto: cada magnitud de dosis responde una pregunta distinta.",
          "incorrect": "Repasa el concepto: la absorbida cuenta solo energía, la equivalente pondera el tipo de radiación y la efectiva pondera órganos."
        },
        "prompt": "Relaciona cada magnitud con la pregunta que responde.",
        "pairs": {
          "pair:rtg-2026:m21:aula-02:i2:1": {
            "left": "Dosis absorbida",
            "right": "¿Cuánta energía se depositó por kilogramo?"
          },
          "pair:rtg-2026:m21:aula-02:i2:2": {
            "left": "Dosis equivalente",
            "right": "¿Cómo pesa el tipo de radiación en un órgano?"
          },
          "pair:rtg-2026:m21:aula-02:i2:3": {
            "left": "Dosis efectiva",
            "right": "¿Cómo se suman varios órganos ponderados?"
          },
          "pair:rtg-2026:m21:aula-02:i2:4": {
            "left": "Factor de radiación para fotones",
            "right": "Vale 1"
          }
        }
      },
      "interaction:rtg-2026:m21:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: ¿Qué unidad corresponde a cada magnitud? Clasifica cada tarjeta.",
        "help": "Cualquier magnitud que aplica un factor de ponderación se expresa en sievert.",
        "feedback": {
          "correct": "Exacto: la energía sin ponderar usa gray; todo lo que lleva pesos de radiación o de tejido usa sievert.",
          "incorrect": "Comprueba si la tarjeta aplica un factor de ponderación: sin peso va en gray; con pesos va en sievert."
        },
        "prompt": "¿Qué unidad corresponde a cada magnitud? Clasifica cada tarjeta.",
        "categories": {
          "group:rtg-2026:m21:aula-02:i3:a": "Gray (Gy)",
          "group:rtg-2026:m21:aula-02:i3:b": "Sievert (Sv)"
        },
        "items": {
          "item:rtg-2026:m21:aula-02:i3:4": "Suma ponderada de varios órganos",
          "item:rtg-2026:m21:aula-02:i3:1": "Energía depositada por kilogramo",
          "item:rtg-2026:m21:aula-02:i3:3": "Dosis en un bloque de tejido sin pesos",
          "item:rtg-2026:m21:aula-02:i3:2": "Dosis en un órgano ponderada por radiación"
        }
      },
      "interaction:rtg-2026:m21:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Dos haces, uno de fotones y otro de partículas pesadas, depositan la misma energía por kilogramo en el mismo bloque de tejido. ¿Qué cambia entre ambos?",
        "help": "La energía por kilogramo es idéntica. ¿Qué añade la magnitud siguiente?",
        "feedback": {
          "correct": "Exacto: la dosis absorbida es igual, pero la equivalente pondera el tipo de radiación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Dos haces, uno de fotones y otro de partículas pesadas, depositan la misma energía por kilogramo en el mismo bloque de tejido. ¿Qué cambia entre ambos?",
        "options": {
          "option:rtg-2026:m21:aula-02:i4:a": {
            "label": "La dosis absorbida, que resulta mayor para las partículas",
            "explanation": "La energía por kilogramo es la misma, por lo que la dosis absorbida es igual."
          },
          "option:rtg-2026:m21:aula-02:i4:b": {
            "label": "La dosis equivalente, por el factor de las partículas",
            "explanation": "Exacto: la dosis absorbida es igual, pero la equivalente pondera el tipo de radiación."
          },
          "option:rtg-2026:m21:aula-02:i4:c": {
            "label": "El factor de ponderación de fotones, que deja de valer 1",
            "explanation": "El factor de ponderación de la radiación para fotones sigue valiendo 1."
          },
          "option:rtg-2026:m21:aula-02:i4:d": {
            "label": "El número de órganos sumados en la dosis efectiva",
            "explanation": "Esta comparación involucra un solo bloque de tejido, sin suma de órganos."
          }
        }
      },
      "interaction:rtg-2026:m21:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre las magnitudes de dosis.",
        "help": "Recuerda qué suma o pondera cada magnitud.",
        "feedback": {
          "correct": "Separaste bien qué responde cada magnitud y cuáles son sus límites de uso.",
          "incorrect": "Relee el concepto: el gray no aplica pesos, el sievert sí aplica pesos y ninguna predice el riesgo de una persona."
        },
        "prompt": "Evalúa cada afirmación sobre las magnitudes de dosis.",
        "statements": {
          "statement:rtg-2026:m21:aula-02:i5:1": {
            "text": "La dosis efectiva representa el cuerpo completo, no un solo órgano.",
            "explanation": "Verdadero: suma las dosis equivalentes ponderadas de varios órganos."
          },
          "statement:rtg-2026:m21:aula-02:i5:2": {
            "text": "La dosis absorbida en gray ya incluye el tipo de radiación y el peso tisular.",
            "explanation": "Falso: el gray solo expresa energía por kilogramo, sin factores de ponderación."
          },
          "statement:rtg-2026:m21:aula-02:i5:3": {
            "text": "Para los fotones, el factor de ponderación de la radiación vale 1.",
            "explanation": "Verdadero: para fotones, la dosis equivalente en sievert tiene el mismo valor numérico que la absorbida en gray."
          },
          "statement:rtg-2026:m21:aula-02:i5:4": {
            "text": "La dosis efectiva indica el riesgo exacto para una persona concreta.",
            "explanation": "Falso: los factores usan promedios de referencia para protección, no predicciones individuales."
          }
        }
      },
      "step:rtg-2026:m21:aula-02:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Puedes explicar qué responde cada dosis: absorbida en gray, equivalente y efectiva en sievert, recordando que sirven para protección radiológica y no para predecir el riesgo individual.",
        "dialogue": {
          "lines": [
            {
              "text": "Ahora el informe del dosímetro empieza a tener mucho más sentido."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m21:aula-03": {
      "step:rtg-2026:m21:aula-03:abertura": {
        "kind": "presentation",
        "title": "El dosímetro personal",
        "body": "Hoy aprenderás dónde se coloca cada dosímetro, qué registra y qué nunca debes hacer con él.",
        "dialogue": {
          "setting": "Sala de rayos X, antes del turno",
          "lines": [
            {
              "text": "Caio, ¿por qué llevas un dosímetro en el pecho y otro en el dedo?"
            },
            {
              "text": "Cada uno registra una parte distinta del cuerpo. Y hay un tercero que nunca sale de la pared."
            },
            {
              "text": "Descubramos a qué corresponde cada uno."
            }
          ]
        }
      },
      "step:rtg-2026:m21:aula-03:conceito": {
        "kind": "presentation",
        "title": "Qué dosímetro va en cada lugar",
        "body": "El dosímetro personal registra la dosis de quien lo lleva durante un periodo de vigilancia; no bloquea la radiación. El dosímetro de cuerpo entero representa el tronco, el dosímetro de anillo registra la mano y el dosímetro de cristalino, cerca del ojo o en el cuello, ayuda a estimar la dosis en el cristalino. El dosímetro de control permanece lejos de las fuentes para medir la radiación de fondo. Con delantal plomado, las normas del servicio fijan su colocación y si se usa un segundo dosímetro; la figura muestra una disposición. Usa solo el tuyo y guárdalo lejos de fuentes fuera del turno.",
        "keyPoints": [
          "Registra la dosis de quien lo lleva y no protege contra la radiación.",
          "Cada ubicación vigila una región: cuerpo entero, mano y cristalino.",
          "El dosímetro de control queda guardado lejos de fuentes, nunca en el turno."
        ]
      },
      "interaction:rtg-2026:m21:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior, ¿qué factor de la dosis equivalente vale 1 para los fotones?",
        "help": "Piensa en el factor que depende del tipo de radiación, no del órgano.",
        "feedback": {
          "correct": "Exacto: pondera el tipo de radiación y vale 1 para los fotones.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior, ¿qué factor de la dosis equivalente vale 1 para los fotones?",
        "options": {
          "option:rtg-2026:m21:aula-03:i1:a": {
            "label": "El factor de ponderación tisular de un órgano",
            "explanation": "Ese factor pondera cada órgano en la dosis efectiva."
          },
          "option:rtg-2026:m21:aula-03:i1:b": {
            "label": "La unidad gray",
            "explanation": "El gray es la unidad de dosis absorbida, no un factor de ponderación."
          },
          "option:rtg-2026:m21:aula-03:i1:c": {
            "label": "El factor de ponderación de la radiación",
            "explanation": "Exacto: pondera el tipo de radiación y vale 1 para los fotones."
          },
          "option:rtg-2026:m21:aula-03:i1:d": {
            "label": "La actividad de la fuente",
            "explanation": "La actividad se mide en becquerel y no pondera la dosis."
          }
        }
      },
      "interaction:rtg-2026:m21:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Rotula los dosímetros de la figura tocando cada etiqueta y su punto.",
        "help": "Cuatro dosímetros: uno en el cuerpo, uno en la mano, uno en la cabeza y uno fuera del personal.",
        "feedback": {
          "correct": "Muy bien: cuerpo entero, mano, cristalino y el dosímetro de control colgado en el tablero lejos del haz.",
          "incorrect": "Al menos una etiqueta está fuera de lugar: asocia cada dosímetro con la región del cuerpo que representa."
        },
        "prompt": "Rotula los dosímetros de la figura tocando cada etiqueta y su punto.",
        "points": {
          "point:rtg-2026:m21:aula-03:i2:1": "en el pecho, delante del delantal azul",
          "point:rtg-2026:m21:aula-03:i2:2": "en la mano del brazo extendido",
          "point:rtg-2026:m21:aula-03:i2:3": "en la cabeza, sujeto a la patilla de las gafas",
          "point:rtg-2026:m21:aula-03:i2:4": "a la derecha, colgado en un tablero de pared"
        },
        "labels": {
          "label:rtg-2026:m21:aula-03:i2:2": "Dosímetro de anillo",
          "label:rtg-2026:m21:aula-03:i2:3": "Dosímetro de cristalino",
          "label:rtg-2026:m21:aula-03:i2:5": "Dosímetro de pie",
          "label:rtg-2026:m21:aula-03:i2:4": "Dosímetro de control",
          "label:rtg-2026:m21:aula-03:i2:1": "Dosímetro de cuerpo entero"
        }
      },
      "interaction:rtg-2026:m21:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: Marca todas las conductas que cumplen el uso adecuado del dosímetro personal.",
        "help": "La lectura debe reflejar a quien lo porta, en el lugar indicado por el servicio.",
        "feedback": {
          "correct": "Seleccionaste las tres prácticas adecuadas y descartaste las que alteran la lectura.",
          "incorrect": "Relee el concepto: dosímetro personal únicamente, en la posición fijada por el servicio y guardado lejos de fuentes fuera del turno."
        },
        "prompt": "Marca todas las conductas que cumplen el uso adecuado del dosímetro personal.",
        "options": {
          "option:rtg-2026:m21:aula-03:i3:a": {
            "label": "Prestar tu dosímetro a un compañero que olvidó el suyo",
            "explanation": "El dosímetro es personal: la lectura debe corresponder a una sola persona."
          },
          "option:rtg-2026:m21:aula-03:i3:b": {
            "label": "Llevar únicamente tu propio dosímetro",
            "explanation": "Exacto: la lectura solo es válida para quien lo porta."
          },
          "option:rtg-2026:m21:aula-03:i3:c": {
            "label": "Cambiarlo de lugar por tu cuenta para bajar la lectura",
            "explanation": "La posición la fija el servicio; moverlo para reducir cifras altera el registro."
          },
          "option:rtg-2026:m21:aula-03:i3:d": {
            "label": "Colocarlo en la posición definida por el servicio",
            "explanation": "Exacto: con delantal plomado, por ejemplo, las normas del servicio definen su ubicación."
          },
          "option:rtg-2026:m21:aula-03:i3:e": {
            "label": "Dejarlo colgado en la sala de imagen durante el turno",
            "explanation": "Colgado en la sala registra la radiación del ambiente, no tu propia dosis."
          },
          "option:rtg-2026:m21:aula-03:i3:f": {
            "label": "Guardarlo lejos de fuentes de radiación fuera del turno",
            "explanation": "Exacto: cerca de una fuente registraría dosis que nadie recibió."
          }
        }
      },
      "interaction:rtg-2026:m21:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre los dosímetros.",
        "help": "Piensa en qué mide cada dosímetro y quién define las reglas de colocación.",
        "feedback": {
          "correct": "Separaste el uso adecuado del dosímetro de las acciones que falsean la lectura.",
          "incorrect": "Repasa lo esencial: cada dosímetro vigila una región, el de control nunca se usa y la posición con delantal la fija el servicio."
        },
        "prompt": "Evalúa cada afirmación sobre los dosímetros.",
        "statements": {
          "statement:rtg-2026:m21:aula-03:i4:1": {
            "text": "El dosímetro de anillo registra la dosis en la mano de quien lo lleva.",
            "explanation": "Verdadero: el de anillo vigila la mano, mientras que el de cuerpo entero vigila el tronco."
          },
          "statement:rtg-2026:m21:aula-03:i4:2": {
            "text": "El dosímetro de control debe llevarlo el personal que entra en la sala.",
            "explanation": "Falso: permanece guardado lejos de fuentes y mide solo la radiación de fondo."
          },
          "statement:rtg-2026:m21:aula-03:i4:3": {
            "text": "Dejar un dosímetro solo en el haz es una buena forma de probarlo.",
            "explanation": "Falso: las pruebas competen al responsable; en el haz registra dosis que nadie recibió."
          },
          "statement:rtg-2026:m21:aula-03:i4:4": {
            "text": "El servicio define si el dosímetro va sobre o debajo del delantal.",
            "explanation": "Verdadero: la figura muestra una disposición posible, no una regla universal."
          }
        }
      },
      "interaction:rtg-2026:m21:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la frase sobre un examen realizado fuera de la sala de rayos X.",
        "help": "¿Qué dosímetro pertenece a una persona y cuál nunca sale de donde se guarda?",
        "feedback": {
          "correct": "Exacto: el dosímetro personal acompaña siempre a quien trabaja, mientras el de control permanece guardado lejos de las fuentes.",
          "incorrect": "Piensa en el papel de cada uno: uno registra la dosis de una persona y el otro mide solo el fondo sin moverse de su lugar."
        },
        "prompt": "Completa la frase sobre un examen realizado fuera de la sala de rayos X.",
        "segments": [
          "En una radiografía portátil en la unidad de hospitalización, el dosímetro ",
          " va con quien trabaja y el dosímetro de control queda ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m21:aula-03:i5:3": "compartido",
          "token:rtg-2026:m21:aula-03:i5:1": "personal",
          "token:rtg-2026:m21:aula-03:i5:5": "expuesto",
          "token:rtg-2026:m21:aula-03:i5:2": "guardado",
          "token:rtg-2026:m21:aula-03:i5:4": "en la cama"
        }
      },
      "step:rtg-2026:m21:aula-03:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Puedes indicar qué vigila cada dosímetro, dónde permanece el de control y qué nunca hacer con el tuyo: prestarlo, cambiarlo de posición por tu cuenta o dejarlo cerca de fuentes.",
        "dialogue": {
          "lines": [
            {
              "text": "¿Y si una lectura parece inusual? Lo veremos en la última lección."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m21:aula-04": {
      "step:rtg-2026:m21:aula-04:abertura": {
        "kind": "presentation",
        "title": "Lo que informa el equipo",
        "body": "Hoy aprenderás a leer el producto dosis-área como un indicador del equipo sin tratarlo como dosis del paciente.",
        "dialogue": {
          "setting": "Sala de control",
          "lines": [
            {
              "text": "Después del examen apareció en la pantalla un número en Gy·cm². ¿Es esa la dosis del paciente?"
            },
            {
              "text": "Buena pregunta. ¿Qué dos cosas crees que multiplica ese número?"
            },
            {
              "text": "El cálculo de hoy involucra el tamaño del campo y la salida del tubo."
            }
          ]
        }
      },
      "step:rtg-2026:m21:aula-04:conceito": {
        "kind": "presentation",
        "title": "Un número del equipo",
        "body": "El producto dosis-área (DAP, o producto kerma en aire-área) es un indicador del equipo que multiplica la radiación del haz por el área del campo. Una cámara en el colimador mide el haz. La unidad varía según el equipo, como Gy·cm² o µGy·m². Con igual salida, un campo mayor eleva la lectura. Como poca dosis en área grande y mucha en área pequeña dan igual número, no es dosis del paciente ni en piel.",
        "keyPoints": [
          "Multiplica la radiación del haz por el área del campo.",
          "Es un indicador del equipo, no la dosis del paciente.",
          "Las dudas sobre el valor se llevan a la persona responsable."
        ]
      },
      "interaction:rtg-2026:m21:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior, ¿la dosis de quién registraba el dosímetro personal?",
        "help": "Recuerda quién lleva el dosímetro y a quién corresponde la lectura.",
        "feedback": {
          "correct": "Exacto: el dosímetro personal corresponde a una sola persona.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior, ¿la dosis de quién registraba el dosímetro personal?",
        "options": {
          "option:rtg-2026:m21:aula-04:i1:a": {
            "label": "Del paciente que realiza el examen",
            "explanation": "El dosímetro personal vigila al miembro del personal que lo porta."
          },
          "option:rtg-2026:m21:aula-04:i1:b": {
            "label": "De quien lo lleva durante el periodo",
            "explanation": "Exacto: el dosímetro personal corresponde a una sola persona."
          },
          "option:rtg-2026:m21:aula-04:i1:c": {
            "label": "De toda la sala, sin persona asignada",
            "explanation": "Vigilar el fondo de la sala no es función del dosímetro personal."
          },
          "option:rtg-2026:m21:aula-04:i1:d": {
            "label": "De cualquiera que cruce la sala",
            "explanation": "La lectura solo corresponde a quien lo llevó puesto."
          }
        }
      },
      "interaction:rtg-2026:m21:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la frase con las palabras del banco.",
        "help": "Lo que se multiplica por la radiación del haz es una medida del campo.",
        "feedback": {
          "correct": "Exacto: radiación del haz por área del campo, en una unidad que varía según el equipo.",
          "incorrect": "Relee el concepto: el producto incluye el tamaño del campo y la unidad depende del equipo que la muestra."
        },
        "prompt": "Completa la frase con las palabras del banco.",
        "segments": [
          "El producto dosis-área multiplica la radiación del haz por el ",
          " del campo, y la unidad mostrada varía según el ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m21:aula-04:i2:4": "paciente",
          "token:rtg-2026:m21:aula-04:i2:1": "área",
          "token:rtg-2026:m21:aula-04:i2:5": "calor",
          "token:rtg-2026:m21:aula-04:i2:3": "espesor",
          "token:rtg-2026:m21:aula-04:i2:2": "equipo"
        }
      },
      "interaction:rtg-2026:m21:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ronda rápida: Marca como verdadera o falsa cada afirmación sobre el producto dosis-área.",
        "help": "Lee con calma cada afirmación antes de elegir.",
        "feedback": {
          "correct": "Separaste bien un indicador del equipo de la dosis del paciente.",
          "incorrect": "Relee el concepto: el valor depende del haz y del área, y no revela la dosis en un punto concreto."
        },
        "prompt": "Marca como verdadera o falsa cada afirmación sobre el producto dosis-área.",
        "statements": {
          "statement:rtg-2026:m21:aula-04:i3:1": {
            "text": "El producto dosis-área es la dosis absorbida por el paciente.",
            "explanation": "Falso: es un indicador del equipo, no la dosis del paciente."
          },
          "statement:rtg-2026:m21:aula-04:i3:2": {
            "text": "Con igual salida, un campo más amplio da un valor más alto.",
            "explanation": "Verdadero: el valor aumenta cuando crece el área del campo."
          },
          "statement:rtg-2026:m21:aula-04:i3:3": {
            "text": "El número mostrado en pantalla es un indicador del equipo.",
            "explanation": "Verdadero: el sistema lo calcula a partir de la radiación del haz y el área."
          },
          "statement:rtg-2026:m21:aula-04:i3:4": {
            "text": "Una sola lectura indica la dosis en piel de una persona.",
            "explanation": "Falso: la misma lectura puede provenir de distintas combinaciones de dosis y área."
          },
          "statement:rtg-2026:m21:aula-04:i3:5": {
            "text": "La unidad mostrada puede variar de un equipo a otro.",
            "explanation": "Verdadero: Gy·cm² es un ejemplo, y distintos equipos pueden mostrar otra unidad."
          },
          "statement:rtg-2026:m21:aula-04:i3:6": {
            "text": "Dos exámenes con igual valor dieron la misma dosis en cada punto.",
            "explanation": "Falso: poca dosis en un área grande y mucha en un área pequeña dan el mismo producto."
          },
          "statement:rtg-2026:m21:aula-04:i3:7": {
            "text": "Con igual salida, colimar más cerrado reduce la lectura.",
            "explanation": "Verdadero: al disminuir el área del campo, disminuye el producto."
          }
        }
      },
      "interaction:rtg-2026:m21:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué respondes dentro de tu rol como estudiante?",
        "help": "Di qué es el número y quién interpreta el caso.",
        "feedback": {
          "correct": "Exacto: explicas qué es el número y derivas la interpretación al equipo responsable.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué respondes dentro de tu rol como estudiante?",
        "context": "Después de un examen de práctica, la pantalla muestra el producto dosis-área. Duda pregunta: ¿entonces esa fue la dosis que el paciente recibió en la piel?",
        "options": {
          "option:rtg-2026:m21:aula-04:i4:a": {
            "label": "Sí, el valor mostrado es la dosis recibida en la piel",
            "explanation": "Ese número no indica la dosis recibida en la piel."
          },
          "option:rtg-2026:m21:aula-04:i4:b": {
            "label": "Sí, siempre que la unidad sea gray por centímetro cuadrado",
            "explanation": "La unidad no convierte un indicador del equipo en dosis del paciente."
          },
          "option:rtg-2026:m21:aula-04:i4:c": {
            "label": "No: es un indicador del equipo y el equipo humano lo interpreta",
            "explanation": "Exacto: explicas qué es el número y derivas la interpretación al equipo responsable."
          },
          "option:rtg-2026:m21:aula-04:i4:d": {
            "label": "No estoy seguro, así que calcularé la dosis del paciente desde ahí",
            "explanation": "Los estudiantes no calculan la dosis del paciente; eso corresponde al equipo responsable."
          }
        }
      },
      "interaction:rtg-2026:m21:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: Marca todo lo que cambia la lectura del producto dosis-área en el equipo.",
        "help": "Solo el haz y el campo entran en el cálculo.",
        "feedback": {
          "correct": "Marcaste el tamaño del campo y la salida, que entran en el producto, y dejaste fuera los ajustes de pantalla.",
          "incorrect": "Repasa: el producto surge de la salida del haz y del área del campo; los cambios de visualización no lo afectan."
        },
        "prompt": "Marca todo lo que cambia la lectura del producto dosis-área en el equipo.",
        "options": {
          "option:rtg-2026:m21:aula-04:i5:a": {
            "label": "Ajustar el ancho de ventana en el monitor de visualización",
            "explanation": "La ventana cambia solo la visualización, no el haz ni el campo."
          },
          "option:rtg-2026:m21:aula-04:i5:b": {
            "label": "Abrir más el campo manteniendo la misma salida",
            "explanation": "Exacto: un área de campo mayor aumenta el producto."
          },
          "option:rtg-2026:m21:aula-04:i5:c": {
            "label": "Cambiar el brillo en la pantalla de visualización",
            "explanation": "El brillo pertenece a la pantalla, no al haz de radiación."
          },
          "option:rtg-2026:m21:aula-04:i5:d": {
            "label": "Aumentar la salida del haz con el mismo tamaño de campo",
            "explanation": "Exacto: más radiación sobre la misma área aumenta el producto."
          }
        }
      },
      "step:rtg-2026:m21:aula-04:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Puedes leer el producto dosis-área como un indicador del equipo que aumenta con la salida y el tamaño del campo, y derivar dudas al equipo responsable sin tratarlo como dosis del paciente.",
        "dialogue": {
          "lines": [
            {
              "text": "Un número en la consola no es un informe de dosis, y ahora sabes explicar qué es realmente."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m21:aula-05": {
      "step:rtg-2026:m21:aula-05:abertura": {
        "kind": "presentation",
        "title": "Distancia y blindaje en números",
        "body": "Hoy aprenderás a predecir cómo la distancia y las capas de blindaje cambian una lectura relativa en un modelo simplificado.",
        "dialogue": {
          "setting": "Laboratorio didáctico",
          "lines": [
            {
              "text": "Todo el mundo sabe que alejarse ayuda. La pregunta es: ¿cuánto?"
            },
            {
              "text": "¿Y el blindaje? ¿Cuánto reduce cada capa?"
            },
            {
              "text": "Probémoslo en el modelo, prediciendo antes de mover nada."
            }
          ]
        }
      },
      "step:rtg-2026:m21:aula-05:conceito": {
        "kind": "presentation",
        "title": "Distancia y capas, en fracciones",
        "body": "En este modelo, una fuente puntual emite radiación y la lectura relativa cae con el cuadrado de la distancia (ley del inverso del cuadrado): a 2 m queda un cuarto de la lectura de 1 m, y a 3 m, un noveno. El blindaje se cuenta en capas hemirreductoras (CHR): cada capa deja pasar la mitad. Dos capas dejan un cuarto y tres dejan un octavo. Estas lecturas son fracciones del valor inicial, no dosis de nadie. Esto aplica solo a este modelo simplificado, no a un haz clínico real.",
        "keyPoints": [
          "Distancia: la lectura disminuye con el cuadrado de la distancia.",
          "Cada capa hemirreductora deja pasar la mitad.",
          "Lectura relativa solo en este modelo, no es una dosis."
        ]
      },
      "interaction:rtg-2026:m21:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior, ¿por qué el producto dosis-área no es la dosis del paciente?",
        "help": "Piensa en qué pueden ocultar dos lecturas idénticas.",
        "feedback": {
          "correct": "Exacto: dosis y área pueden compensarse entre sí sin cambiar el producto.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior, ¿por qué el producto dosis-área no es la dosis del paciente?",
        "options": {
          "option:rtg-2026:m21:aula-05:i1:a": {
            "label": "Porque solo aplica a campos muy pequeños",
            "explanation": "El producto aplica a cualquier tamaño de campo."
          },
          "option:rtg-2026:m21:aula-05:i1:b": {
            "label": "Porque la lectura cambia de un examen de práctica a otro",
            "explanation": "Que varíe entre exámenes no explica la diferencia."
          },
          "option:rtg-2026:m21:aula-05:i1:c": {
            "label": "Porque su unidad se expresa siempre en sievert",
            "explanation": "Las unidades mostradas son como Gy·cm² y varían según el equipo."
          },
          "option:rtg-2026:m21:aula-05:i1:d": {
            "label": "Valores iguales pueden venir de dosis y áreas distintas",
            "explanation": "Exacto: dosis y área pueden compensarse entre sí sin cambiar el producto."
          }
        }
      },
      "interaction:rtg-2026:m21:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ajusta el control: Aleja la fuente hasta que la lectura relativa baje de 10 % del valor inicial.",
        "help": "A 3 m la lectura es un noveno. ¿Eso ya está por debajo de 10 %?",
        "feedback": {
          "correct": "Exacto: a partir de 3,5 m la lectura queda por debajo de 10 % del valor inicial en este modelo.",
          "incorrect": "Todavía no llegaste: la lectura cae con el cuadrado de la distancia, así que observa el valor al alejarte."
        },
        "prompt": "Aleja la fuente hasta que la lectura relativa baje de 10 % del valor inicial.",
        "hints": {
          "tooLow": "La lectura sigue por encima de 10 %: aleja más la fuente del punto de medición.",
          "tooHigh": "Te alejaste más de lo necesario: acerca un poco la fuente."
        }
      },
      "interaction:rtg-2026:m21:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ajusta el control: Añade capas hemirreductoras hasta que pase solo un octavo de la radiación.",
        "help": "La mitad, la mitad de la mitad y la mitad una vez más.",
        "feedback": {
          "correct": "Exacto: tres capas hemirreductoras, dejando pasar la mitad cada una, dejan un octavo.",
          "incorrect": "Todavía no llegaste: cada capa deja pasar la mitad de la radiación que recibe."
        },
        "prompt": "Añade capas hemirreductoras hasta que pase solo un octavo de la radiación.",
        "hints": {
          "tooLow": "Todavía pasa más de un octavo: añade más capas hemirreductoras.",
          "tooHigh": "Te pasaste del objetivo: retira una capa hemirreductora."
        }
      },
      "interaction:rtg-2026:m21:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Antes de ajustar el modelo, relaciona cada cambio con la lectura esperada.",
        "help": "Eleva al cuadrado el factor en distancia; divide entre dos por cada capa.",
        "feedback": {
          "correct": "Exacto: la distancia eleva el factor al cuadrado y cada capa divide entre dos.",
          "incorrect": "Inténtalo de nuevo: la distancia actúa al cuadrado y cada capa reduce a la mitad lo que le llega."
        },
        "prompt": "Antes de ajustar el modelo, relaciona cada cambio con la lectura esperada.",
        "pairs": {
          "pair:rtg-2026:m21:aula-05:i4:1": {
            "left": "Triplicar la distancia",
            "right": "La lectura baja a un noveno"
          },
          "pair:rtg-2026:m21:aula-05:i4:2": {
            "left": "Duplicar la distancia",
            "right": "La lectura baja a un cuarto"
          },
          "pair:rtg-2026:m21:aula-05:i4:3": {
            "left": "Añadir una capa",
            "right": "Pasa la mitad"
          },
          "pair:rtg-2026:m21:aula-05:i4:4": {
            "left": "Añadir cuatro capas",
            "right": "Pasa un dieciseisavo"
          }
        }
      },
      "interaction:rtg-2026:m21:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre este modelo.",
        "help": "En distancia, eleva el factor al cuadrado; en capas, divide entre dos cada vez.",
        "feedback": {
          "correct": "Usaste el modelo teniendo presentes sus límites.",
          "incorrect": "Relee: la distancia y las capas dan fracciones de la lectura inicial solo dentro de este modelo."
        },
        "prompt": "Evalúa cada afirmación sobre este modelo.",
        "statements": {
          "statement:rtg-2026:m21:aula-05:i5:1": {
            "text": "En este modelo, a 4 m queda un dieciseisavo de la lectura de 1 m.",
            "explanation": "Verdadero: cuatro veces la distancia divide la lectura por cuatro al cuadrado, que es dieciséis."
          },
          "statement:rtg-2026:m21:aula-05:i5:2": {
            "text": "Una lectura relativa de 25 % equivale a la dosis ocupacional mensual de alguien.",
            "explanation": "Falso: es una fracción de la lectura inicial en el modelo, no la dosis de ninguna persona."
          },
          "statement:rtg-2026:m21:aula-05:i5:3": {
            "text": "En este modelo, tres capas dejan pasar menos radiación que dos.",
            "explanation": "Verdadero: cada capa añadida reduce lo que logra atravesar."
          },
          "statement:rtg-2026:m21:aula-05:i5:4": {
            "text": "Esto funciona solo como modelo simplificado, no para haces reales.",
            "explanation": "Verdadero: el modelo simplifica la física y los haces reales no siguen estas fracciones de forma exacta."
          }
        }
      },
      "step:rtg-2026:m21:aula-05:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Puedes predecir la fracción restante en el modelo al cambiar la distancia o añadir capas, recordando que son fracciones relativas y no una dosis.",
        "dialogue": {
          "lines": [
            {
              "text": "Ahora veamos qué hacer cuando un número real no encaja."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m21:aula-06": {
      "step:rtg-2026:m21:aula-06:abertura": {
        "kind": "presentation",
        "title": "Leer un registro de dosis ocupacional",
        "body": "Hoy aprenderás a detectar una lectura inusual en un registro de dosis, detenerte y llevarla al responsable de protección radiológica.",
        "dialogue": {
          "setting": "Sala de descanso del servicio",
          "lines": [
            {
              "text": "Llegó el informe mensual. Mi lectura de cuerpo entero salió mucho más alta de lo habitual."
            },
            {
              "text": "¿Podría estar averiado el dosímetro? ¿Se puede corregir el número?"
            },
            {
              "text": "Un momento. Primero, ¿qué puedes hacer realmente ante un número que no cuadra?"
            }
          ]
        }
      },
      "step:rtg-2026:m21:aula-06:conceito": {
        "kind": "presentation",
        "title": "Una lectura que destaca",
        "body": "El registro de dosis ocupacional sigue la exposición de cada trabajador durante un periodo de vigilancia. Una lectura inusual frente a informes anteriores puede deberse a hábitos de trabajo o al manejo del dosímetro: tiempo de exposición, posición o dónde se guardó. Como estudiante, no justificas, editas ni descartas el valor. Te detienes, describes lo que sabes (fechas, posición del dosímetro y tareas) y llevas el registro al responsable de protección radiológica, quien investiga la causa revisando tanto la lectura como la rutina de trabajo.",
        "keyPoints": [
          "Lectura inusual: detente y describe lo que sabes.",
          "Llévala al responsable de protección radiológica, quien investiga.",
          "Nunca justifiques, edites ni descartes el valor por tu cuenta."
        ]
      },
      "interaction:rtg-2026:m21:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección 5, las lecturas del modelo eran:",
        "help": "Recuerda qué indicaba el modelo sobre el significado de esos porcentajes.",
        "feedback": {
          "correct": "Exacto: eran lecturas relativas válidas únicamente para el modelo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección 5, las lecturas del modelo eran:",
        "options": {
          "option:rtg-2026:m21:aula-06:i1:a": {
            "label": "Fracciones de la lectura inicial, no una dosis",
            "explanation": "Exacto: eran lecturas relativas válidas únicamente para el modelo."
          },
          "option:rtg-2026:m21:aula-06:i1:b": {
            "label": "La dosis recibida por un trabajador durante el mes",
            "explanation": "El modelo no representa la dosis de ninguna persona."
          },
          "option:rtg-2026:m21:aula-06:i1:c": {
            "label": "El límite de dosis ocupacional anual del trabajador",
            "explanation": "El modelo no trata sobre límites de dosis."
          },
          "option:rtg-2026:m21:aula-06:i1:d": {
            "label": "La dosis absorbida por el paciente durante un examen",
            "explanation": "El modelo no calcula la dosis del paciente."
          }
        }
      },
      "interaction:rtg-2026:m21:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: En el informe de este mes, las lecturas de cuerpo entero, cristalino y control son habituales, pero la del anillo es mucho mayor. Toca el lugar del cuerpo cuya lectura describirás al responsable.",
        "help": "El anillo está en la mano del brazo extendido.",
        "feedback": {
          "correct": "Exacto: el anillo vigila la mano, y eso es lo que describes al responsable.",
          "incorrect": "Ese punto no corresponde al dosímetro de anillo: revisa qué lectura destacó y qué parte del cuerpo vigila."
        },
        "prompt": "En el informe de este mes, las lecturas de cuerpo entero, cristalino y control son habituales, pero la del anillo es mucho mayor. Toca el lugar del cuerpo cuya lectura describirás al responsable.",
        "regions": {
          "region:rtg-2026:m21:aula-06:i2:1": "Pecho",
          "region:rtg-2026:m21:aula-06:i2:2": "Mano extendida",
          "region:rtg-2026:m21:aula-06:i2:3": "Ojo",
          "region:rtg-2026:m21:aula-06:i2:4": "Tablero de pared"
        }
      },
      "interaction:rtg-2026:m21:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Caio recibió un informe con una lectura inusual. Ayúdalo a manejar la situación.",
        "help": "Investigar la causa y revisar el dosímetro compete al responsable, no al estudiante.",
        "feedback": {
          "correct": "Te detuviste, dejaste el valor intacto y compartiste lo que recordabas con el responsable.",
          "incorrect": "Repasa el turno: detente, describe lo que sabes y lleva el valor intacto al responsable de protección."
        },
        "prompt": "Caio recibió un informe con una lectura inusual. Ayúdalo a manejar la situación.",
        "turns": {
          "turn:rtg-2026:m21:aula-06:i3:1": {
            "line": "Mi lectura de cuerpo entero salió mucho más alta que en meses anteriores. ¿Qué harías primero?",
            "options": {
              "option:rtg-2026:m21:aula-06:i3:1a": {
                "label": "Detenerte y llevar el informe al responsable de protección.",
                "reply": "De acuerdo, llevaré el informe hoy mismo."
              },
              "option:rtg-2026:m21:aula-06:i3:1b": {
                "label": "Esperar hasta el próximo mes para ver si la lectura se repite antes de avisar.",
                "reply": "De acuerdo, entonces esperaré al mes que viene."
              },
              "option:rtg-2026:m21:aula-06:i3:1c": {
                "label": "Atribuirlo a un dosímetro viejo y dejar pasar el asunto sin más.",
                "reply": "De acuerdo, entonces dejaré pasar el asunto."
              }
            }
          },
          "turn:rtg-2026:m21:aula-06:i3:2": {
            "line": "Hay un campo de observaciones en el registro. ¿Puedo ajustar el número a mi valor habitual?",
            "options": {
              "option:rtg-2026:m21:aula-06:i3:2a": {
                "label": "Ajústalo, siempre que anotes el motivo justo al lado.",
                "reply": "De acuerdo, lo ajustaré y anotaré el motivo."
              },
              "option:rtg-2026:m21:aula-06:i3:2b": {
                "label": "Ajústalo solo un poco para que se acerque a tu lectura habitual.",
                "reply": "De acuerdo, lo ajustaré solo un poco."
              },
              "option:rtg-2026:m21:aula-06:i3:2c": {
                "label": "Deja el valor intacto y entrégalo tal como está.",
                "reply": "De acuerdo, entregaré el número tal como está."
              }
            }
          },
          "turn:rtg-2026:m21:aula-06:i3:3": {
            "line": "Acabo de recordar que mi dosímetro quedó colgado dentro de la sala durante varios exámenes mientras yo estaba en la consola. ¿Lo cuento?",
            "options": {
              "option:rtg-2026:m21:aula-06:i3:3a": {
                "label": "Menciónalo solo si la lectura supera el límite anual de dosis.",
                "reply": "De acuerdo, solo lo mencionaré si supera el límite."
              },
              "option:rtg-2026:m21:aula-06:i3:3b": {
                "label": "Cuenta lo que recuerdas: fechas, lugar y tareas.",
                "reply": "De acuerdo, compartiré todos esos detalles."
              },
              "option:rtg-2026:m21:aula-06:i3:3c": {
                "label": "Omítelo: el responsable solo necesita el número del informe.",
                "reply": "De acuerdo, entonces solo llevaré el número."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m21:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada acción ante una lectura de dosis inusual.",
        "help": "Describir y entregar el original ayuda; borrar, editar o justificar solo, no.",
        "feedback": {
          "correct": "Separaste bien lo que va en el aviso de lo que nadie debe hacer por su cuenta.",
          "incorrect": "Pregúntate por cada acción: ¿informa los hechos al responsable o altera y justifica el valor por cuenta propia?"
        },
        "prompt": "Clasifica cada acción ante una lectura de dosis inusual.",
        "categories": {
          "group:rtg-2026:m21:aula-06:i4:a": "Llevar al responsable",
          "group:rtg-2026:m21:aula-06:i4:b": "No hacer por tu cuenta"
        },
        "items": {
          "item:rtg-2026:m21:aula-06:i4:5": "Reducir el valor para que coincida con lo habitual",
          "item:rtg-2026:m21:aula-06:i4:3": "Borrar la lectura del registro",
          "item:rtg-2026:m21:aula-06:i4:1": "Describir el periodo y la posición del dosímetro",
          "item:rtg-2026:m21:aula-06:i4:4": "Descartar la lectura como falla del dosímetro",
          "item:rtg-2026:m21:aula-06:i4:2": "Entregar el registro con la lectura original"
        }
      },
      "interaction:rtg-2026:m21:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre una lectura de dosis inusual.",
        "help": "¿Quién investiga la causa?",
        "feedback": {
          "correct": "Separaste bien lo que hace el estudiante de la función del responsable.",
          "incorrect": "Relee: el estudiante describe e informa; el responsable revisa el dosímetro y determina la causa."
        },
        "prompt": "Evalúa cada afirmación sobre una lectura de dosis inusual.",
        "statements": {
          "statement:rtg-2026:m21:aula-06:i5:1": {
            "text": "Una lectura alta por sí sola prueba que alguien superó el límite de dosis.",
            "explanation": "Falso: el número por sí solo no lo prueba; el responsable debe investigar."
          },
          "statement:rtg-2026:m21:aula-06:i5:2": {
            "text": "El responsable revisa tanto la lectura como los hábitos de trabajo.",
            "explanation": "Verdadero: la investigación analiza ambos factores."
          },
          "statement:rtg-2026:m21:aula-06:i5:3": {
            "text": "Un estudiante puede decidir por su cuenta la causa de una lectura alta.",
            "explanation": "Falso: la causa debe investigarse, no suponerse por un estudiante."
          },
          "statement:rtg-2026:m21:aula-06:i5:4": {
            "text": "Describir lo que recuerdas del periodo ayuda en la revisión.",
            "explanation": "Verdadero: la posición, el lugar donde se guardó y las tareas ayudan a revisar el caso."
          }
        }
      },
      "step:rtg-2026:m21:aula-06:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Ante una lectura inusual, te detienes, describes lo que sabes y llevas el valor intacto al responsable de protección radiológica sin justificarlo, editarlo ni descartarlo.",
        "dialogue": {
          "lines": [
            {
              "text": "Detenerse y describir lo ocurrido también es protección radiológica."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m21:aula-01:c1": {
      "prompt": "En un esquema, un fotón impacta una molécula de agua y un radical llega al ADN. ¿Qué acción es esta?",
      "options": {
        "option:rtg-2026:m21:aula-01:c1:a": "Acción directa sobre el propio ADN",
        "option:rtg-2026:m21:aula-01:c1:b": "Rotura de doble cadena por definición",
        "option:rtg-2026:m21:aula-01:c1:c": "Acción indirecta mediante el agua celular",
        "option:rtg-2026:m21:aula-01:c1:d": "Reparación del ADN guiada por el agua"
      },
      "feedback": {
        "correct": "Exacto: el daño proviene de un radical formado en el agua.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m21:aula-01:c2": {
      "prompt": "¿Qué diferencia una rotura de doble cadena de una rotura de cadena simple?",
      "options": {
        "option:rtg-2026:m21:aula-01:c2:a": "Corta ambas cadenas y su reparación suele ser imprecisa",
        "option:rtg-2026:m21:aula-01:c2:b": "Siempre viene de acción directa y la simple de acción indirecta",
        "option:rtg-2026:m21:aula-01:c2:c": "La rotura simple corta ambas cadenas y la doble corta solo una",
        "option:rtg-2026:m21:aula-01:c2:d": "Solo ocurre en células que ya no se dividen en absoluto"
      },
      "feedback": {
        "correct": "Exacto: dos cortes cercanos en cadenas opuestas son más graves y suelen repararse con imprecisión.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m21:aula-02:c1": {
      "prompt": "¿Cuál es la unidad de la dosis absorbida y qué mide?",
      "options": {
        "option:rtg-2026:m21:aula-02:c1:a": "Sievert: energía depositada por kilogramo",
        "option:rtg-2026:m21:aula-02:c1:b": "Gray: energía depositada por kilogramo",
        "option:rtg-2026:m21:aula-02:c1:c": "Gray: suma ponderada de varios órganos",
        "option:rtg-2026:m21:aula-02:c1:d": "Sievert: factor de ponderación de la radiación"
      },
      "feedback": {
        "correct": "Exacto: un gray equivale a un julio por kilogramo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m21:aula-02:c2": {
      "prompt": "Un informe muestra una magnitud en sievert que suma varios órganos, cada uno con su factor. ¿Cuál es?",
      "options": {
        "option:rtg-2026:m21:aula-02:c2:a": "Dosis absorbida",
        "option:rtg-2026:m21:aula-02:c2:b": "Dosis equivalente",
        "option:rtg-2026:m21:aula-02:c2:c": "Actividad de la fuente",
        "option:rtg-2026:m21:aula-02:c2:d": "Dosis efectiva"
      },
      "feedback": {
        "correct": "Exacto: la dosis efectiva suma dosis equivalentes ponderadas por tejido.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m21:aula-03:c1": {
      "prompt": "¿Qué parte del cuerpo representa el dosímetro de anillo?",
      "options": {
        "option:rtg-2026:m21:aula-03:c1:a": "El cuerpo completo",
        "option:rtg-2026:m21:aula-03:c1:b": "El cristalino",
        "option:rtg-2026:m21:aula-03:c1:c": "El aire de la sala de imagen",
        "option:rtg-2026:m21:aula-03:c1:d": "La mano de quien lo lleva"
      },
      "feedback": {
        "correct": "Exacto: el dosímetro de anillo registra la dosis en la mano.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m21:aula-03:c2": {
      "prompt": "Un compañero propone llevar el dosímetro de control durante el turno porque está libre. ¿Qué respondes?",
      "options": {
        "option:rtg-2026:m21:aula-03:c2:a": "Debe quedar guardado lejos de fuentes, sin usarse",
        "option:rtg-2026:m21:aula-03:c2:b": "Adelante, mide lo mismo que un dosímetro personal",
        "option:rtg-2026:m21:aula-03:c2:c": "Adelante, siempre que sea solo para estudios breves",
        "option:rtg-2026:m21:aula-03:c2:d": "Adelante, si tu dosímetro quedó en el casillero"
      },
      "feedback": {
        "correct": "Exacto: llevarlo en el turno arruinaría su medición de la radiación de fondo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m21:aula-04:c1": {
      "prompt": "Dos exámenes de práctica muestran el mismo producto dosis-área. ¿Qué puedes concluir?",
      "options": {
        "option:rtg-2026:m21:aula-04:c1:a": "El paciente recibió igual dosis en piel en ambos exámenes",
        "option:rtg-2026:m21:aula-04:c1:b": "El tamaño del campo fue idéntico en ambos exámenes",
        "option:rtg-2026:m21:aula-04:c1:c": "Solo que el indicador coincide; la dosis local puede variar",
        "option:rtg-2026:m21:aula-04:c1:d": "El equipo está descalibrado y requiere revisión técnica"
      },
      "feedback": {
        "correct": "Exacto: el mismo valor puede venir de distintas combinaciones de dosis y área.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m21:aula-04:c2": {
      "prompt": "Con la salida del tubo constante, se abre más el campo. ¿Qué ocurre con el valor mostrado?",
      "options": {
        "option:rtg-2026:m21:aula-04:c2:a": "Disminuye porque la radiación se reparte en más espacio",
        "option:rtg-2026:m21:aula-04:c2:b": "Aumenta porque crece el área del campo",
        "option:rtg-2026:m21:aula-04:c2:c": "Queda igual porque solo importa la salida del tubo",
        "option:rtg-2026:m21:aula-04:c2:d": "Pasa a ser la dosis absorbida del paciente"
      },
      "feedback": {
        "correct": "Exacto: el producto crece cuando aumenta el área del campo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m21:aula-05:c1": {
      "prompt": "En el modelo, la fuente pasa de 1 m a 3 m. ¿Qué fracción de la lectura inicial queda?",
      "options": {
        "option:rtg-2026:m21:aula-05:c1:a": "Un tercio",
        "option:rtg-2026:m21:aula-05:c1:b": "Un sexto",
        "option:rtg-2026:m21:aula-05:c1:c": "La mitad",
        "option:rtg-2026:m21:aula-05:c1:d": "Un noveno"
      },
      "feedback": {
        "correct": "Exacto: la lectura disminuye con el cuadrado de la distancia.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m21:aula-05:c2": {
      "prompt": "En el modelo, ¿cuántas capas hemirreductoras dejan pasar un dieciseisavo de la radiación?",
      "options": {
        "option:rtg-2026:m21:aula-05:c2:a": "Dos",
        "option:rtg-2026:m21:aula-05:c2:b": "Cuatro",
        "option:rtg-2026:m21:aula-05:c2:c": "Ocho",
        "option:rtg-2026:m21:aula-05:c2:d": "Dieciséis"
      },
      "feedback": {
        "correct": "Exacto: dividir a la mitad cuatro veces deja un dieciseisavo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m21:aula-06:c1": {
      "prompt": "Una lectura del informe destaca frente a los valores habituales. ¿Cuál es el primer paso del estudiante?",
      "options": {
        "option:rtg-2026:m21:aula-06:c1:a": "Ajustar el valor a informes previos antes de hablar",
        "option:rtg-2026:m21:aula-06:c1:b": "Explicar al equipo la causa como si fuera segura",
        "option:rtg-2026:m21:aula-06:c1:c": "Detenerse, describir y avisar al responsable",
        "option:rtg-2026:m21:aula-06:c1:d": "Esperar al próximo mes para comparar las lecturas"
      },
      "feedback": {
        "correct": "Exacto: el caso pasa a la persona encargada de investigar.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m21:aula-06:c2": {
      "prompt": "¿Qué información ayuda a quien investigará la lectura?",
      "options": {
        "option:rtg-2026:m21:aula-06:c2:a": "Dónde estuvo el dosímetro y qué tareas se hicieron",
        "option:rtg-2026:m21:aula-06:c2:b": "Tu propia estimación de la dosis del paciente en el examen",
        "option:rtg-2026:m21:aula-06:c2:c": "La suposición del estudiante sobre por qué salió alta",
        "option:rtg-2026:m21:aula-06:c2:d": "Un número corregido para que parezca más habitual"
      },
      "feedback": {
        "correct": "Exacto: la ubicación y las tareas forman parte de la revisión.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m21:aula-01": {
      "hook": "Completa la frase: en la acción indirecta, el radical proviene del agua alcanzada por el...",
      "guided": {
        "prompt": "En la acción indirecta, ¿de dónde proviene el radical que alcanza el ADN?",
        "options": {
          "option:rtg-2026:m21:aula-01:rg:a": "De la propia cadena de ADN",
          "option:rtg-2026:m21:aula-01:rg:b": "Del agua celular alcanzada por el fotón",
          "option:rtg-2026:m21:aula-01:rg:c": "Del tubo de rayos X",
          "option:rtg-2026:m21:aula-01:rg:d": "Del núcleo del blanco de tungsteno"
        },
        "feedback": {
          "correct": "Exacto: el fotón golpea el agua celular y forma el radical.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un compañero dice que el ADN solo se daña cuando un fotón lo golpea directamente. ¿Qué le respondes?",
        "options": {
          "option:rtg-2026:m21:aula-01:rt:a": "Cierto, el agua celular no interviene en el daño al ADN",
          "option:rtg-2026:m21:aula-01:rt:b": "Solo existe daño indirecto; la acción directa no ocurre",
          "option:rtg-2026:m21:aula-01:rt:c": "Solo la rotura doble viene del agua; la simple viene del fotón",
          "option:rtg-2026:m21:aula-01:rt:d": "También existe acción indirecta a través del agua celular"
        },
        "feedback": {
          "correct": "Exacto: los radicales formados en el agua celular también alcanzan y dañan el ADN.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m21:aula-02": {
      "hook": "Completa la frase: la dosis absorbida es la energía depositada por...",
      "guided": {
        "prompt": "¿Con qué unidad se expresa la dosis absorbida?",
        "options": {
          "option:rtg-2026:m21:aula-02:rg:a": "Sievert",
          "option:rtg-2026:m21:aula-02:rg:b": "Becquerel",
          "option:rtg-2026:m21:aula-02:rg:c": "Gray",
          "option:rtg-2026:m21:aula-02:rg:d": "Hercio"
        },
        "feedback": {
          "correct": "Exacto: el gray, equivalente a un julio por kilogramo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un apunte afirma que la dosis efectiva predice lo que ocurrirá a un paciente concreto. ¿Cómo respondes?",
        "options": {
          "option:rtg-2026:m21:aula-02:rt:a": "Es una magnitud de protección, no un pronóstico individual",
          "option:rtg-2026:m21:aula-02:rt:b": "Es cierto; la dosis efectiva predice el destino del paciente",
          "option:rtg-2026:m21:aula-02:rt:c": "Es cierto, pero solo para fotones con factor igual a 1",
          "option:rtg-2026:m21:aula-02:rt:d": "Es falso porque la dosis efectiva se mide siempre en gray"
        },
        "feedback": {
          "correct": "Exacto: sus factores de ponderación son promedios de referencia para protección.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m21:aula-03": {
      "hook": "Completa la frase: el dosímetro de cuerpo entero registra la dosis del...",
      "guided": {
        "prompt": "¿Qué dosímetro registra la dosis del cuerpo, y no de una sola región pequeña?",
        "options": {
          "option:rtg-2026:m21:aula-03:rg:a": "Dosímetro de anillo",
          "option:rtg-2026:m21:aula-03:rg:b": "Dosímetro de cuerpo entero",
          "option:rtg-2026:m21:aula-03:rg:c": "Dosímetro de control o referencia",
          "option:rtg-2026:m21:aula-03:rg:d": "Dosímetro de pie"
        },
        "feedback": {
          "correct": "Exacto: el dosímetro de cuerpo entero representa el cuerpo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Tu dosímetro cayó al suelo de la sala de imagen durante el turno y pudo quedar expuesto. ¿Cuál es la acción adecuada?",
        "options": {
          "option:rtg-2026:m21:aula-03:rt:a": "Seguir usándolo sin contarle a nadie lo ocurrido",
          "option:rtg-2026:m21:aula-03:rt:b": "Cambiarlo por tu cuenta por el dosímetro de control",
          "option:rtg-2026:m21:aula-03:rt:c": "Avisar al responsable de protección y describir lo ocurrido",
          "option:rtg-2026:m21:aula-03:rt:d": "Desechar el dosímetro y terminar el turno sin uno"
        },
        "feedback": {
          "correct": "Exacto: haz una pausa, describe lo ocurrido y pide apoyo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m21:aula-04": {
      "hook": "Completa la frase: el producto dosis-área multiplica la radiación del haz por...",
      "guided": {
        "prompt": "¿Cuál es la función del producto dosis-área durante un examen?",
        "options": {
          "option:rtg-2026:m21:aula-04:rg:a": "Indicar la dosis recibida en la piel del paciente",
          "option:rtg-2026:m21:aula-04:rg:b": "Medir la calidad de imagen en el monitor",
          "option:rtg-2026:m21:aula-04:rg:c": "Registrar la dosis del profesional de imagen en la sala",
          "option:rtg-2026:m21:aula-04:rg:d": "Servir como indicador del equipo, no dosis del paciente"
        },
        "feedback": {
          "correct": "Exacto: refleja la radiación del haz y el área del campo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un familiar pregunta si el número en la pantalla es seguro para el paciente. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m21:aula-04:rt:a": "Explico qué es el indicador y derivo la pregunta al equipo",
          "option:rtg-2026:m21:aula-04:rt:b": "Digo que es seguro solo porque el número aparece en pantalla",
          "option:rtg-2026:m21:aula-04:rt:c": "Calculo la dosis del paciente y comparto mi resultado",
          "option:rtg-2026:m21:aula-04:rt:d": "Le pido que no haga preguntas durante el examen"
        },
        "feedback": {
          "correct": "Exacto: explicas el concepto y derivas la consulta clínica al equipo responsable.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m21:aula-05": {
      "hook": "Completa la frase: duplicar la distancia reduce la lectura a...",
      "guided": {
        "prompt": "En un modelo de fuente puntual, la distancia se duplica. ¿Qué ocurre con la lectura?",
        "options": {
          "option:rtg-2026:m21:aula-05:rg:a": "Baja a un tercio",
          "option:rtg-2026:m21:aula-05:rg:b": "Permanece igual que antes",
          "option:rtg-2026:m21:aula-05:rg:c": "Baja a un cuarto",
          "option:rtg-2026:m21:aula-05:rg:d": "Aumenta al doble"
        },
        "feedback": {
          "correct": "Exacto: duplicar la distancia deja un cuarto.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En el modelo, la lectura relativa marca 12,5 %. ¿Qué conclusión corresponde a tu rol de estudiante?",
        "options": {
          "option:rtg-2026:m21:aula-05:rt:a": "Es una fracción de la lectura inicial, no una dosis",
          "option:rtg-2026:m21:aula-05:rt:b": "Alguien recibió 12,5 % del límite de dosis anual",
          "option:rtg-2026:m21:aula-05:rt:c": "El blindaje del modelo falló al frenar el haz",
          "option:rtg-2026:m21:aula-05:rt:d": "El modelo aplica directamente a un haz clínico real"
        },
        "feedback": {
          "correct": "Exacto: es solo una lectura relativa dentro del modelo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m21:aula-06": {
      "hook": "Completa la frase: ante una lectura inusual, me detengo, describo y la llevo al...",
      "guided": {
        "prompt": "Ante una lectura de dosis inusual, ¿a quién debes llevarla?",
        "options": {
          "option:rtg-2026:m21:aula-06:rg:a": "Al responsable de protección radiológica",
          "option:rtg-2026:m21:aula-06:rg:b": "Al paciente que realizó el examen",
          "option:rtg-2026:m21:aula-06:rg:c": "Al compañero del turno siguiente",
          "option:rtg-2026:m21:aula-06:rg:d": "A nadie hasta el próximo informe mensual"
        },
        "feedback": {
          "correct": "Exacto: es quien investiga la lectura y las prácticas de trabajo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Una compañera cree que su lectura es un error del dosímetro y quiere ignorarla. ¿Qué le sugieres?",
        "options": {
          "option:rtg-2026:m21:aula-06:rt:a": "Ignorarla, porque los dosímetros fallan con frecuencia",
          "option:rtg-2026:m21:aula-06:rt:b": "Llevar la lectura al responsable para su revisión",
          "option:rtg-2026:m21:aula-06:rt:c": "Pedirle que edite el número directamente en el registro",
          "option:rtg-2026:m21:aula-06:rt:d": "Cambiar el dosímetro y olvidar la lectura anterior"
        },
        "feedback": {
          "correct": "Exacto: revisar la lectura corresponde al responsable de protección.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
