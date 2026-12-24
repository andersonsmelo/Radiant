// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M33_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m33",
  "unitId": "unit:rtg-2026:m33",
  "contentVersion": "rtg-2026-m33-v1",
  "locale": "es",
  "materialSha256": "896133d7ceb270e16d937fa6d411f15aebe73f2fafa785d2a9d0973b11b9e648",
  "presentation": {
    "title": "Estadística de la imagen",
    "description": "Del recuento de píxeles a la comparación de distribuciones en regiones de prueba.",
    "unitTitle": "Estadística de la imagen",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Estadística de la imagen."
    }
  },
  "activities": {
    "activity:rtg-2026:m33:aula-01": {
      "step:rtg-2026:m33:aula-01:abertura": {
        "kind": "presentation",
        "title": "¿Dónde está la mediana?",
        "body": "Hoy aprenderás a localizar la mediana aunque el pico del histograma esté lejos.",
        "dialogue": {
          "setting": "Estación de análisis",
          "lines": [
            {
              "text": "¿El pico siempre marca el centro?"
            },
            {
              "text": "Voy a abrir el histograma junto a la lista de esos mismos píxeles."
            }
          ]
        }
      },
      "step:rtg-2026:m33:aula-01:conceito": {
        "kind": "presentation",
        "title": "¿Dónde está la mediana?",
        "body": "Las barras cuentan píxeles por intervalo. Con una barra por valor, la más alta marca la moda. Para la mediana, ordena sin quitar repeticiones. En 2, 2, 5, 7, 9 el tercer valor es 5. Si hay dos centrales, calcula el promedio de ambos. El rango es la diferencia entre extremos.",
        "keyPoints": [
          "Con una barra por valor, la más alta marca la moda.",
          "El rango es la diferencia entre extremos."
        ]
      },
      "interaction:rtg-2026:m33:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la estación de M22 lees 8, 4, 24, 4 y 11 en cinco píxeles. Si hay una barra por valor, ¿en qué valor aparece el pico?",
        "help": "Busca la lectura que aparece dos veces.",
        "feedback": {
          "correct": "El 4 aparece dos veces y gana en frecuencia.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la estación de M22 lees 8, 4, 24, 4 y 11 en cinco píxeles. Si hay una barra por valor, ¿en qué valor aparece el pico?",
        "options": {
          "option:rtg-2026:m33:aula-01:i1:a": {
            "label": "4",
            "explanation": "El 4 aparece dos veces y gana en frecuencia."
          },
          "option:rtg-2026:m33:aula-01:i1:b": {
            "label": "20",
            "explanation": "Restar 4 de 24 mide dispersión, no frecuencia."
          },
          "option:rtg-2026:m33:aula-01:i1:c": {
            "label": "24",
            "explanation": "El 24 queda a la derecha pero aparece una sola vez."
          },
          "option:rtg-2026:m33:aula-01:i1:d": {
            "label": "8",
            "explanation": "El 8 queda en el centro al ordenar, pero no se repite."
          }
        }
      },
      "interaction:rtg-2026:m33:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda borra datos repetidos de la tabla. ¿Cómo afecta eso al centro de la fila?",
        "help": "Dos píxeles pueden registrar la misma señal.",
        "feedback": {
          "correct": "Contaste ambas apariciones antes de hallar el centro.",
          "incorrect": "Tachar una repetición cambiaría el lugar de cada píxel posterior."
        },
        "prompt": "Duda borra datos repetidos de la tabla. ¿Cómo afecta eso al centro de la fila?",
        "turns": {
          "turn:rtg-2026:m33:aula-01:i2:1": {
            "line": "¿Puedo quitar los repetidos?",
            "options": {
              "option:rtg-2026:m33:aula-01:i2:1a": {
                "label": "Cuenta cada píxel.",
                "reply": "Entonces conservaré las cinco celdas de la tabla."
              },
              "option:rtg-2026:m33:aula-01:i2:1b": {
                "label": "Conserva solo una copia de cada valor.",
                "reply": "Si borro un 2, la fila pierde un píxel y cambia de tamaño."
              }
            }
          },
          "turn:rtg-2026:m33:aula-01:i2:2": {
            "line": "En pantalla leí 9, 5, 25, 5 y 12. ¿Qué valor queda en medio al ordenar?",
            "options": {
              "option:rtg-2026:m33:aula-01:i2:2a": {
                "label": "25",
                "reply": "El último lugar de la fila ordenada corresponde a 25."
              },
              "option:rtg-2026:m33:aula-01:i2:2b": {
                "label": "9",
                "reply": "En orden creciente, el tercer píxel vale 9."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m33:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: El informe muestra 11, 7, 27, 7 y 14. ¿Qué número va en cada campo del resumen?",
        "help": "Distingue el más frecuente del último de la fila.",
        "feedback": {
          "correct": "Cada campo responde a una pregunta distinta sobre la misma fila.",
          "incorrect": "Compara el valor más frecuente con el que tiene dos a cada lado."
        },
        "prompt": "El informe muestra 11, 7, 27, 7 y 14. ¿Qué número va en cada campo del resumen?",
        "pairs": {
          "pair:rtg-2026:m33:aula-01:i3:1": {
            "left": "Moda",
            "right": "7"
          },
          "pair:rtg-2026:m33:aula-01:i3:2": {
            "left": "Mediana",
            "right": "11"
          },
          "pair:rtg-2026:m33:aula-01:i3:3": {
            "left": "Máximo",
            "right": "27"
          },
          "pair:rtg-2026:m33:aula-01:i3:4": {
            "left": "Rango",
            "right": "20"
          }
        }
      },
      "interaction:rtg-2026:m33:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Al comprobar los píxeles 12, 8, 28, 8 y 15, ¿qué notas de Lia conservarías y cuáles corregirías?",
        "help": "Comprueba el rango por la distancia entre extremos.",
        "feedback": {
          "correct": "El centro vale 12 aunque el pico esté en 8.",
          "incorrect": "En la fila 8, 8, 12, 15, 28 el rango es 28 menos 8."
        },
        "prompt": "Al comprobar los píxeles 12, 8, 28, 8 y 15, ¿qué notas de Lia conservarías y cuáles corregirías?",
        "categories": {
          "group:rtg-2026:m33:aula-01:i4:a": "Compatible",
          "group:rtg-2026:m33:aula-01:i4:b": "Discrepante"
        },
        "items": {
          "item:rtg-2026:m33:aula-01:i4:4": "Rango = 8",
          "item:rtg-2026:m33:aula-01:i4:3": "Máximo = 28",
          "item:rtg-2026:m33:aula-01:i4:2": "Mediana = 12",
          "item:rtg-2026:m33:aula-01:i4:1": "Moda = 12"
        }
      },
      "interaction:rtg-2026:m33:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Animación explicativa: ¿Cómo encuentras el cubo central al deshacer la pila sin perder una lectura?",
        "help": "Sigue los dos cubos oscuros de valor 40.",
        "feedback": {
          "correct": "El 14 queda entre los dos 10 y los valores 17 y 30.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo encuentras el cubo central al deshacer la pila sin perder una lectura?",
        "question": "En otra región de la imagen aparecen 14, 10, 30, 10 y 17. ¿Cuál es la mediana?",
        "steps": {
          "frame:rtg-2026:m33:aula-01:i5:1": {
            "caption": "El tono más oscuro aparece dos veces.",
            "description": "Dos cubos oscuros apilados quedan detrás del disco 40. A la derecha, en fila, tres cubos cada vez más claros tienen los discos 90, 150 y 220."
          },
          "frame:rtg-2026:m33:aula-01:i5:2": {
            "caption": "En la fila ordenada cada cubo ocupa un lugar, incluido el segundo 40.",
            "description": "Cinco cubos de bordes azules en fila, del más oscuro al más claro. Cada uno tiene un disco delante: 40, 40, 90, 150 y 220."
          },
          "frame:rtg-2026:m33:aula-01:i5:3": {
            "caption": "La mediana es 90. Hay dos cubos a cada lado.",
            "description": "El cubo central y el disco 90 están en ámbar, y un marco rodea el cubo. A cada lado, bajo el número 2, una llave azul reúne dos cubos: 40 y 40, 150 y 220."
          }
        },
        "options": {
          "option:rtg-2026:m33:aula-01:i5:a": {
            "label": "30",
            "explanation": "Para que 30 fuera central tendría que haber dos valores mayores."
          },
          "option:rtg-2026:m33:aula-01:i5:b": {
            "label": "10",
            "explanation": "El pico en 10 marca la moda y deja libre el tercer puesto."
          },
          "option:rtg-2026:m33:aula-01:i5:c": {
            "label": "14",
            "explanation": "El 14 queda entre los dos 10 y los valores 17 y 30."
          },
          "option:rtg-2026:m33:aula-01:i5:d": {
            "label": "20",
            "explanation": "El intervalo mide 20, pero ningún píxel del recorte vale eso."
          }
        }
      },
      "step:rtg-2026:m33:aula-01:fecho": {
        "kind": "presentation",
        "title": "¿Dónde está la mediana?",
        "body": "La barra más alta responde a «¿qué valor aparece más?». Para hallar el centro, cuenta todos los píxeles en orden, incluidos los repetidos."
      }
    },
    "activity:rtg-2026:m33:aula-02": {
      "step:rtg-2026:m33:aula-02:abertura": {
        "kind": "presentation",
        "title": "Un valor extremo",
        "body": "Hoy aprenderás a predecir cuánto cambia la media al desplazar el valor mayor.",
        "dialogue": {
          "setting": "Estación de análisis",
          "lines": [
            {
              "text": "Cambió un píxel. ¿Repito todos los cálculos?"
            },
            {
              "text": "Guarda la lectura anterior para ver cuánto cambió el grupo."
            }
          ]
        }
      },
      "step:rtg-2026:m33:aula-02:conceito": {
        "kind": "presentation",
        "title": "Un valor extremo",
        "body": "Imagina tres píxeles iguales. Uno sube al extremo superior del histograma. La suma gana todo el aumento. La media gana solo un tercio porque dividimos la suma entre tres. La mediana conserva el valor de los dos píxeles intactos. Comprueba el orden antes de generalizar.",
        "keyPoints": [
          "Un cambio aislado modifica la suma en toda la diferencia.",
          "Comprueba el orden antes de generalizar."
        ]
      },
      "interaction:rtg-2026:m33:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Ayer tres píxeles valían 4. Hoy uno subió a 28 y los demás no cambiaron. ¿Qué máximo muestra ahora la estación?",
        "help": "Lee el extremo derecho del histograma de hoy.",
        "feedback": {
          "correct": "La lectura de 28 supera las dos que quedaron en 4.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Ayer tres píxeles valían 4. Hoy uno subió a 28 y los demás no cambiaron. ¿Qué máximo muestra ahora la estación?",
        "options": {
          "option:rtg-2026:m33:aula-02:i1:a": {
            "label": "12",
            "explanation": "La media de 12 reparte el pico entre tres píxeles."
          },
          "option:rtg-2026:m33:aula-02:i1:b": {
            "label": "28",
            "explanation": "La lectura de 28 supera las dos que quedaron en 4."
          },
          "option:rtg-2026:m33:aula-02:i1:c": {
            "label": "4",
            "explanation": "Cuatro sigue siendo la mediana, pero dejó de ser el máximo."
          },
          "option:rtg-2026:m33:aula-02:i1:d": {
            "label": "8",
            "explanation": "El aumento medio de 8 no es la nueva señal máxima."
          }
        }
      },
      "interaction:rtg-2026:m33:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda vio desplazarse un solo pico durante la prueba. ¿Cómo le explicarías el efecto sobre la media?",
        "help": "Reparte el aumento entre todos los píxeles de la región.",
        "feedback": {
          "correct": "El píxel ganó 30 y la media pasó de 5 a 15.",
          "incorrect": "Suma las dos lecturas de 5 a 35 antes de repartir el total."
        },
        "prompt": "Duda vio desplazarse un solo pico durante la prueba. ¿Cómo le explicarías el efecto sobre la media?",
        "turns": {
          "turn:rtg-2026:m33:aula-02:i2:1": {
            "line": "¿La media gana todo el aumento?",
            "options": {
              "option:rtg-2026:m33:aula-02:i2:1a": {
                "label": "Suma todo el aumento a la media inicial.",
                "reply": "El aumento completo va a la suma. Tres píxeles comparten ese aumento."
              },
              "option:rtg-2026:m33:aula-02:i2:1b": {
                "label": "Divide el aumento entre tres.",
                "reply": "Repartiré la diferencia entre los tres."
              }
            }
          },
          "turn:rtg-2026:m33:aula-02:i2:2": {
            "line": "Cada píxel valía 5 y uno pasó a 35. ¿Qué media anoto ahora?",
            "options": {
              "option:rtg-2026:m33:aula-02:i2:2a": {
                "label": "15",
                "reply": "La suma final es 45. Dividida entre tres da 15."
              },
              "option:rtg-2026:m33:aula-02:i2:2b": {
                "label": "10",
                "reply": "La media pasa de 5 a 15, un aumento de 10."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m33:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: En la segunda lectura uno de los tres píxeles de valor 7 pasó a 49. ¿Cómo quedan los indicadores de la prueba?",
        "help": "Calcula la nueva media antes de medir el aumento.",
        "feedback": {
          "correct": "El pico saltó de 7 a 49 sin sacar al segundo 7 del centro.",
          "incorrect": "Distingue entre llegar a 21 y subir 14."
        },
        "prompt": "En la segunda lectura uno de los tres píxeles de valor 7 pasó a 49. ¿Cómo quedan los indicadores de la prueba?",
        "pairs": {
          "pair:rtg-2026:m33:aula-02:i3:1": {
            "left": "Máximo final",
            "right": "49"
          },
          "pair:rtg-2026:m33:aula-02:i3:2": {
            "left": "Media final",
            "right": "21"
          },
          "pair:rtg-2026:m33:aula-02:i3:3": {
            "left": "Aumento de la media",
            "right": "14"
          },
          "pair:rtg-2026:m33:aula-02:i3:4": {
            "left": "Mediana final",
            "right": "7"
          }
        }
      },
      "interaction:rtg-2026:m33:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ronda rápida: Los tres sensores marcaban 8. Solo el último pasó a 56. ¿Qué conclusiones del informe se sostienen?",
        "help": "Dos lecturas siguen en el nivel inicial.",
        "feedback": {
          "correct": "El extremo cambió la suma, pero el segundo lugar se mantuvo.",
          "incorrect": "Reconstruye la fila con dos ochos y un solo 56."
        },
        "prompt": "Los tres sensores marcaban 8. Solo el último pasó a 56. ¿Qué conclusiones del informe se sostienen?",
        "statements": {
          "statement:rtg-2026:m33:aula-02:i4:1": {
            "text": "Máximo final = 24.",
            "explanation": "La media de 24 queda por debajo de la señal de 56."
          },
          "statement:rtg-2026:m33:aula-02:i4:2": {
            "text": "Media final = 24.",
            "explanation": "Dos ochos y un 56 suman 72 para tres píxeles."
          },
          "statement:rtg-2026:m33:aula-02:i4:3": {
            "text": "Aumento de la media = 16.",
            "explanation": "La media terminó 16 por encima de los 8 iniciales."
          },
          "statement:rtg-2026:m33:aula-02:i4:4": {
            "text": "Mediana final = 56.",
            "explanation": "Al ordenar queda el segundo 8 en medio antes del 56."
          },
          "statement:rtg-2026:m33:aula-02:i4:5": {
            "text": "Media final = 16.",
            "explanation": "Los 16 miden solo el aumento, falta sumar la base de 8."
          },
          "statement:rtg-2026:m33:aula-02:i4:6": {
            "text": "Máximo final = 56.",
            "explanation": "La señal que cambió ahora supera a todas las demás."
          }
        }
      },
      "interaction:rtg-2026:m33:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: En cada prueba la flecha separa las lecturas anteriores de las nuevas. ¿Cómo ordenarías las pruebas de menor a mayor media final?",
        "help": "Compara las sumas de tres términos a la derecha de cada flecha.",
        "feedback": {
          "correct": "Media final · 6 < 8 < 9 < 12.",
          "incorrect": "Suma los tres valores finales y divide entre tres. El extremo mayor por sí solo no determina la media."
        },
        "prompt": "En cada prueba la flecha separa las lecturas anteriores de las nuevas. ¿Cómo ordenarías las pruebas de menor a mayor media final?",
        "items": {
          "item:rtg-2026:m33:aula-02:i5:4": "5, 5, 5 → 5, 5, 26",
          "item:rtg-2026:m33:aula-02:i5:2": "2, 2, 2 → 2, 2, 20",
          "item:rtg-2026:m33:aula-02:i5:3": "7, 7, 7 → 7, 7, 13",
          "item:rtg-2026:m33:aula-02:i5:1": "4, 4, 4 → 4, 4, 10"
        }
      },
      "step:rtg-2026:m33:aula-02:fecho": {
        "kind": "presentation",
        "title": "Un valor extremo",
        "body": "Un dato alejado cambió la media y dejó la mediana en su sitio. En la próxima lectura, busca qué posición cambió antes de interpretar el resumen."
      }
    },
    "activity:rtg-2026:m33:aula-03": {
      "step:rtg-2026:m33:aula-03:abertura": {
        "kind": "presentation",
        "title": "Misma media, distinta dispersión",
        "body": "Hoy aprenderás a comparar rangos de regiones con la misma media.",
        "dialogue": {
          "setting": "Estación de análisis",
          "lines": [
            {
              "text": "Las medias coinciden. ¿Y las anchuras?"
            },
            {
              "text": "Alineemos los dos histogramas sobre el mismo eje."
            }
          ]
        }
      },
      "step:rtg-2026:m33:aula-03:conceito": {
        "kind": "presentation",
        "title": "Misma media, distinta dispersión",
        "body": "Dos regiones pueden compartir centro y ocupar anchuras distintas en el histograma. Resta el mínimo al máximo en cada región. Compara los rangos por diferencia o por cociente si el divisor es positivo. Un solo extremo puede ampliar el intervalo.",
        "keyPoints": [
          "Resta el mínimo al máximo en cada región.",
          "Un solo extremo puede ampliar el intervalo."
        ]
      },
      "interaction:rtg-2026:m33:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la prueba de ruido A dio 46, 50 y 54 y B dio 38, 50 y 62. ¿Cuál es el rango de A?",
        "help": "Tapa la columna B y resta los extremos de A.",
        "feedback": {
          "correct": "Entre 46 y 54 caben ocho unidades de señal.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la prueba de ruido A dio 46, 50 y 54 y B dio 38, 50 y 62. ¿Cuál es el rango de A?",
        "options": {
          "option:rtg-2026:m33:aula-03:i1:a": {
            "label": "3",
            "explanation": "Tres compara B con A por división sin medir A."
          },
          "option:rtg-2026:m33:aula-03:i1:b": {
            "label": "16",
            "explanation": "Dieciséis mide cuánto excede B la anchura de A."
          },
          "option:rtg-2026:m33:aula-03:i1:c": {
            "label": "8",
            "explanation": "Entre 46 y 54 caben ocho unidades de señal."
          },
          "option:rtg-2026:m33:aula-03:i1:d": {
            "label": "24",
            "explanation": "Los 24 proceden de B, que va de 38 a 62."
          }
        }
      },
      "interaction:rtg-2026:m33:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda quiere terminar la prueba porque coinciden las medias. ¿Qué diferencia pudo pasar por alto?",
        "help": "Fíjate en la extensión de ambas colas.",
        "feedback": {
          "correct": "Un mismo centro puede ocultar extremos muy distintos.",
          "incorrect": "Medir de 50 a 65 solo cubre la mitad de B."
        },
        "prompt": "Duda quiere terminar la prueba porque coinciden las medias. ¿Qué diferencia pudo pasar por alto?",
        "turns": {
          "turn:rtg-2026:m33:aula-03:i2:1": {
            "line": "¿Basta comparar las medias?",
            "options": {
              "option:rtg-2026:m33:aula-03:i2:1a": {
                "label": "Compara los extremos.",
                "reply": "Marcaré los extremos de cada recorte."
              },
              "option:rtg-2026:m33:aula-03:i2:1b": {
                "label": "Usa solo los dos valores centrales.",
                "reply": "Miré solo el centro y perdí la distancia entre los extremos."
              }
            }
          },
          "turn:rtg-2026:m33:aula-03:i2:2": {
            "line": "En B veo 35, 50 y 65. ¿Qué rango anoto?",
            "options": {
              "option:rtg-2026:m33:aula-03:i2:2a": {
                "label": "20",
                "reply": "La diferencia de anchuras es 30 − 10 = 20."
              },
              "option:rtg-2026:m33:aula-03:i2:2b": {
                "label": "30",
                "reply": "B va de 35 a 65 y abarca 30."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m33:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: La ficha indica 43, 50 y 57 en A y 29, 50 y 71 en B. ¿A qué medida corresponde cada resultado?",
        "help": "La razón responde a «¿cuántas veces?».",
        "feedback": {
          "correct": "En esta ficha 14 cabe tres veces en 42.",
          "incorrect": "La diferencia conserva la unidad y la razón la cancela."
        },
        "prompt": "La ficha indica 43, 50 y 57 en A y 29, 50 y 71 en B. ¿A qué medida corresponde cada resultado?",
        "pairs": {
          "pair:rtg-2026:m33:aula-03:i3:1": {
            "left": "Rango A",
            "right": "14"
          },
          "pair:rtg-2026:m33:aula-03:i3:2": {
            "left": "Rango B",
            "right": "42"
          },
          "pair:rtg-2026:m33:aula-03:i3:3": {
            "left": "Exceso de rango de B sobre A",
            "right": "28"
          },
          "pair:rtg-2026:m33:aula-03:i3:4": {
            "left": "Razón de rangos B/A",
            "right": "3"
          }
        }
      },
      "interaction:rtg-2026:m33:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ronda rápida: Caio leyó 42, 50 y 58 en A y 26, 50 y 74 en B. ¿Qué cálculos cuadran?",
        "help": "Calcula ambas anchuras antes de compararlas.",
        "feedback": {
          "correct": "Ambos tríos tienen centro 50 y anchuras de 16 y 48.",
          "incorrect": "Vuelve a los pares 42 y 58, luego 26 y 74."
        },
        "prompt": "Caio leyó 42, 50 y 58 en A y 26, 50 y 74 en B. ¿Qué cálculos cuadran?",
        "statements": {
          "statement:rtg-2026:m33:aula-03:i4:1": {
            "text": "El rango de la región A es 16.",
            "explanation": "El tramo de 42 a 58 tiene 16 unidades."
          },
          "statement:rtg-2026:m33:aula-03:i4:2": {
            "text": "El intervalo de B mide 48.",
            "explanation": "Las dos mitades de B miden 24 cada una."
          },
          "statement:rtg-2026:m33:aula-03:i4:3": {
            "text": "El rango de B supera al de A en 3 unidades.",
            "explanation": "Tres es el factor entre anchuras y el exceso mide 32."
          },
          "statement:rtg-2026:m33:aula-03:i4:4": {
            "text": "En B el rango es 16 veces el de A.",
            "explanation": "Para la razón pedida divide los 48 de B entre los 16 de A."
          },
          "statement:rtg-2026:m33:aula-03:i4:5": {
            "text": "La diferencia entre los rangos es 32.",
            "explanation": "B se extiende 16 más allá de A a cada lado."
          },
          "statement:rtg-2026:m33:aula-03:i4:6": {
            "text": "El rango de A llega a 48.",
            "explanation": "El tramo de 48 pertenece al trío con extremos 26 y 74."
          }
        }
      },
      "interaction:rtg-2026:m33:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: ¿En qué orden archivarías las pruebas, empezando por el menor rango en B?",
        "help": "Dos máximos iguales pueden ocultar mínimos distintos.",
        "feedback": {
          "correct": "Rango B · 4 < 6 < 10 < 14.",
          "incorrect": "Resta los extremos de B. Los dos casos que terminan en 13 empiezan en 7 y en 3."
        },
        "prompt": "¿En qué orden archivarías las pruebas, empezando por el menor rango en B?",
        "items": {
          "item:rtg-2026:m33:aula-03:i5:4": "A [6, 7, 8] · B [0, 7, 14]",
          "item:rtg-2026:m33:aula-03:i5:3": "A [7, 8, 9] · B [3, 8, 13]",
          "item:rtg-2026:m33:aula-03:i5:2": "A [9, 10, 11] · B [7, 10, 13]",
          "item:rtg-2026:m33:aula-03:i5:1": "A [1, 2, 3] · B [0, 2, 4]"
        }
      },
      "step:rtg-2026:m33:aula-03:fecho": {
        "kind": "presentation",
        "title": "Misma media, distinta dispersión",
        "body": "Cuando las medias coinciden, mira los extremos. En el laboratorio, aclara si informas una diferencia en unidades o un factor."
      }
    },
    "activity:rtg-2026:m33:aula-04": {
      "step:rtg-2026:m33:aula-04:abertura": {
        "kind": "presentation",
        "title": "Cuartiles de una serie",
        "body": "Hoy aprenderás a delimitar la mitad central con los cuartiles dados.",
        "dialogue": {
          "setting": "Estación de análisis",
          "lines": [
            {
              "text": "¿El máximo determina la anchura central?"
            },
            {
              "text": "Midamos la caja y después la línea completa."
            }
          ]
        }
      },
      "step:rtg-2026:m33:aula-04:conceito": {
        "kind": "presentation",
        "title": "Cuartiles de una serie",
        "body": "En el eje de valores del histograma, Q1 y Q3 delimitan la mitad central por posición. La mediana Q2 divide ese tramo en dos partes de anchuras posiblemente distintas. El rango intercuartílico es Q3 menos Q1. El rango total usa los extremos.",
        "keyPoints": [
          "La mediana Q2 divide ese tramo en dos partes de anchuras posiblemente distintas.",
          "El rango total usa los extremos."
        ]
      },
      "interaction:rtg-2026:m33:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: El panel de calidad muestra extremos 0 y 28 y cuartiles 4, 8 y 16. ¿Cuánto abarca la serie completa?",
        "help": "Incluye las lecturas a ambos lados de la caja.",
        "feedback": {
          "correct": "La escala completa empieza en cero y acaba en 28.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "El panel de calidad muestra extremos 0 y 28 y cuartiles 4, 8 y 16. ¿Cuánto abarca la serie completa?",
        "options": {
          "option:rtg-2026:m33:aula-04:i1:a": {
            "label": "4",
            "explanation": "El primer cuartil deja parte de la serie por debajo."
          },
          "option:rtg-2026:m33:aula-04:i1:b": {
            "label": "8",
            "explanation": "La mediana divide posiciones en vez de limitar la serie."
          },
          "option:rtg-2026:m33:aula-04:i1:c": {
            "label": "12",
            "explanation": "Del 4 al 16 solo mediste la parte central."
          },
          "option:rtg-2026:m33:aula-04:i1:d": {
            "label": "28",
            "explanation": "La escala completa empieza en cero y acaba en 28."
          }
        }
      },
      "interaction:rtg-2026:m33:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda dibuja la caja del informe. ¿Qué marcas delimitan el cuerpo de la caja?",
        "help": "Localiza los cortes del 25% y el 75%.",
        "feedback": {
          "correct": "Los bordes de la caja coinciden con los cuartiles externos.",
          "incorrect": "La caja no empieza en el cero de la regla."
        },
        "prompt": "Duda dibuja la caja del informe. ¿Qué marcas delimitan el cuerpo de la caja?",
        "turns": {
          "turn:rtg-2026:m33:aula-04:i2:1": {
            "line": "¿La caja usa los extremos de la serie?",
            "options": {
              "option:rtg-2026:m33:aula-04:i2:1a": {
                "label": "Usa el mínimo y el máximo de la serie.",
                "reply": "Así incluiría las dos colas fuera de la caja."
              },
              "option:rtg-2026:m33:aula-04:i2:1b": {
                "label": "Usa Q1 y Q3.",
                "reply": "Dejaré las colas fuera del rectángulo."
              }
            }
          },
          "turn:rtg-2026:m33:aula-04:i2:2": {
            "line": "En la escala Q1 está en 5 y Q3 en 20. ¿Cuánto debe medir mi caja?",
            "options": {
              "option:rtg-2026:m33:aula-04:i2:2a": {
                "label": "15",
                "reply": "Entre los cuartiles externos hay 20 − 5 = 15."
              },
              "option:rtg-2026:m33:aula-04:i2:2b": {
                "label": "10",
                "reply": "La parte superior de la caja mide 20 − 10 = 10."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m33:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: El gráfico va de 0 a 49 con cuartiles 7, 14 y 28. ¿Qué medida corresponde a cada tramo?",
        "help": "Divide la caja por la mediana.",
        "feedback": {
          "correct": "El corte en 14 separa tramos de 7 y 14.",
          "incorrect": "Mitades por posición pueden tener longitudes distintas."
        },
        "prompt": "El gráfico va de 0 a 49 con cuartiles 7, 14 y 28. ¿Qué medida corresponde a cada tramo?",
        "pairs": {
          "pair:rtg-2026:m33:aula-04:i3:1": {
            "left": "Rango total",
            "right": "49"
          },
          "pair:rtg-2026:m33:aula-04:i3:2": {
            "left": "Rango intercuartílico",
            "right": "21"
          },
          "pair:rtg-2026:m33:aula-04:i3:3": {
            "left": "Distancia de Q1 a Q2",
            "right": "7"
          },
          "pair:rtg-2026:m33:aula-04:i3:4": {
            "left": "Distancia de Q2 a Q3",
            "right": "14"
          }
        }
      },
      "interaction:rtg-2026:m33:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: El archivo va de 0 a 56 con Q1 en 8, Q2 en 16 y Q3 en 32. ¿Qué medidas de Lia concuerdan?",
        "help": "Distingue distancia de posición en el eje.",
        "feedback": {
          "correct": "La caja abarca 24 de las 56 unidades totales.",
          "incorrect": "Para comprobar la anchura interior usa 8 y 32 como bordes."
        },
        "prompt": "El archivo va de 0 a 56 con Q1 en 8, Q2 en 16 y Q3 en 32. ¿Qué medidas de Lia concuerdan?",
        "categories": {
          "group:rtg-2026:m33:aula-04:i4:a": "Compatible",
          "group:rtg-2026:m33:aula-04:i4:b": "Discrepante"
        },
        "items": {
          "item:rtg-2026:m33:aula-04:i4:4": "Distancia de Q2 a Q3 = 56",
          "item:rtg-2026:m33:aula-04:i4:2": "Rango intercuartílico = 24",
          "item:rtg-2026:m33:aula-04:i4:3": "Distancia de Q1 a Q2 = 8",
          "item:rtg-2026:m33:aula-04:i4:1": "Rango total = 24"
        }
      },
      "interaction:rtg-2026:m33:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: El nuevo lote va de 0 a 70 con cuartiles 10, 20 y 40. ¿Cuál es el rango intercuartílico?",
        "help": "Mide de un borde de la caja al otro.",
        "feedback": {
          "correct": "La caja va de 10 a 40 y por eso mide 30.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "El nuevo lote va de 0 a 70 con cuartiles 10, 20 y 40. ¿Cuál es el rango intercuartílico?",
        "options": {
          "option:rtg-2026:m33:aula-04:i5:a": {
            "label": "70",
            "explanation": "El 70 incluye hasta los extremos del lote."
          },
          "option:rtg-2026:m33:aula-04:i5:b": {
            "label": "30",
            "explanation": "La caja va de 10 a 40 y por eso mide 30."
          },
          "option:rtg-2026:m33:aula-04:i5:c": {
            "label": "20",
            "explanation": "Detenerte en la mediana deja fuera el tramo siguiente."
          },
          "option:rtg-2026:m33:aula-04:i5:d": {
            "label": "10",
            "explanation": "Ese cálculo va de Q1 a Q2 sin llegar a Q3."
          }
        }
      },
      "step:rtg-2026:m33:aula-04:fecho": {
        "kind": "presentation",
        "title": "Cuartiles de una serie",
        "body": "Al leer la caja, ubica primero los cuartiles. La mediana puede acercarse a un borde aunque divida las posiciones por la mitad."
      }
    },
    "activity:rtg-2026:m33:aula-05": {
      "step:rtg-2026:m33:aula-05:abertura": {
        "kind": "presentation",
        "title": "Barras agrupadas",
        "body": "Hoy aprenderás a recalcular alturas al unir intervalos vecinos.",
        "dialogue": {
          "setting": "Estación de análisis",
          "lines": [
            {
              "text": "¿Adónde fue el pico estrecho?"
            },
            {
              "text": "La imagen sigue igual. Comparemos ambas escalas."
            }
          ]
        }
      },
      "step:rtg-2026:m33:aula-05:conceito": {
        "kind": "presentation",
        "title": "Barras agrupadas",
        "body": "En un histograma de recuentos con intervalos iguales, la altura cuenta píxeles. Une cuatro barras en dos pares vecinos. Suma las alturas de cada par. El total se conserva, pero la barra más alta puede quedar en el par menos poblado. El nuevo intervalo oculta la ubicación precisa del pico.",
        "keyPoints": [
          "Une cuatro barras en dos pares vecinos.",
          "El nuevo intervalo oculta la ubicación precisa del pico."
        ]
      },
      "interaction:rtg-2026:m33:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Las barras del histograma de M22 contienen 20, 4, 16 y 16 píxeles. ¿Cuál es el recuento más alto antes de agrupar?",
        "help": "Lee una barra por vez sin sumar las vecinas.",
        "feedback": {
          "correct": "La primera barra supera a cada una de las de 16.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Las barras del histograma de M22 contienen 20, 4, 16 y 16 píxeles. ¿Cuál es el recuento más alto antes de agrupar?",
        "options": {
          "option:rtg-2026:m33:aula-05:i1:a": {
            "label": "20",
            "explanation": "La primera barra supera a cada una de las de 16."
          },
          "option:rtg-2026:m33:aula-05:i1:b": {
            "label": "24",
            "explanation": "Sumar 20 y 4 adelanta la agrupación izquierda."
          },
          "option:rtg-2026:m33:aula-05:i1:c": {
            "label": "32",
            "explanation": "El 32 solo aparece al unir las dos barras de 16."
          },
          "option:rtg-2026:m33:aula-05:i1:d": {
            "label": "56",
            "explanation": "Los 56 píxeles están repartidos en cuatro barras."
          }
        }
      },
      "interaction:rtg-2026:m33:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda redujo de cuatro a dos las barras en pantalla. ¿Dónde quedaron los píxeles?",
        "help": "El cambio de escala conserva el total de la región.",
        "feedback": {
          "correct": "Las dos barras de 20 formaron una de 40.",
          "incorrect": "Cada píxel debe aparecer en un solo par."
        },
        "prompt": "Duda redujo de cuatro a dos las barras en pantalla. ¿Dónde quedaron los píxeles?",
        "turns": {
          "turn:rtg-2026:m33:aula-05:i2:1": {
            "line": "¿Promedio las alturas?",
            "options": {
              "option:rtg-2026:m33:aula-05:i2:1a": {
                "label": "Suma los recuentos del par.",
                "reply": "Entonces aún puedo comprobar el total sumando."
              },
              "option:rtg-2026:m33:aula-05:i2:1b": {
                "label": "Divide la suma de las dos alturas entre dos.",
                "reply": "Si divido entre dos, el recuento total se reduce a la mitad."
              }
            }
          },
          "turn:rtg-2026:m33:aula-05:i2:2": {
            "line": "Veo 25, 5, 20 y 20 píxeles. Si uno las barras vecinas por pares, ¿cuánto tendrá la mayor?",
            "options": {
              "option:rtg-2026:m33:aula-05:i2:2a": {
                "label": "30",
                "reply": "A la izquierda la barra más alta solo gana 5 y llega a 30."
              },
              "option:rtg-2026:m33:aula-05:i2:2b": {
                "label": "40",
                "reply": "El par derecho suma 20 + 20 y supera al izquierdo."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m33:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: El detector contó 35, 7, 28 y 28 píxeles en intervalos consecutivos. ¿En qué campo va cada suma o lectura?",
        "help": "Traza una división entre la segunda y la tercera barra.",
        "feedback": {
          "correct": "El pico pasó de 35 al par de 56.",
          "incorrect": "Comprueba que los grupos de 42 y 56 aún suman 98."
        },
        "prompt": "El detector contó 35, 7, 28 y 28 píxeles en intervalos consecutivos. ¿En qué campo va cada suma o lectura?",
        "pairs": {
          "pair:rtg-2026:m33:aula-05:i3:1": {
            "left": "Altura máxima original",
            "right": "35"
          },
          "pair:rtg-2026:m33:aula-05:i3:2": {
            "left": "Altura máxima tras unir pares",
            "right": "56"
          },
          "pair:rtg-2026:m33:aula-05:i3:3": {
            "left": "Recuento del par izquierdo",
            "right": "42"
          },
          "pair:rtg-2026:m33:aula-05:i3:4": {
            "left": "Total de píxeles",
            "right": "98"
          }
        }
      },
      "interaction:rtg-2026:m33:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ronda rápida: Antes del cambio había 40, 8, 32 y 32 píxeles por barra. ¿Qué notas sobre los pares vecinos son válidas?",
        "help": "El pico puede cambiar de lado al ensanchar los intervalos.",
        "feedback": {
          "correct": "Gana la derecha aunque no tenía la barra inicial más alta.",
          "incorrect": "Compara el grupo de 48 con la suma de las dos barras de 32."
        },
        "prompt": "Antes del cambio había 40, 8, 32 y 32 píxeles por barra. ¿Qué notas sobre los pares vecinos son válidas?",
        "statements": {
          "statement:rtg-2026:m33:aula-05:i4:1": {
            "text": "Altura máxima original = 64.",
            "explanation": "Para llegar a 64 ya uniste las dos barras finales."
          },
          "statement:rtg-2026:m33:aula-05:i4:2": {
            "text": "Altura máxima tras unir pares = 64.",
            "explanation": "Dos barras de 32 superan al par de 40 y 8."
          },
          "statement:rtg-2026:m33:aula-05:i4:3": {
            "text": "Recuento del par izquierdo = 48.",
            "explanation": "La segunda barra añade ocho píxeles a los 40 iniciales."
          },
          "statement:rtg-2026:m33:aula-05:i4:4": {
            "text": "Total de píxeles = 40.",
            "explanation": "Los 40 cuentan solo el primer intervalo de un total de 112."
          },
          "statement:rtg-2026:m33:aula-05:i4:5": {
            "text": "Altura máxima tras unir pares = 48.",
            "explanation": "La izquierda llega a 48 y la derecha alcanza 64."
          },
          "statement:rtg-2026:m33:aula-05:i4:6": {
            "text": "Altura máxima original = 40.",
            "explanation": "Antes de reagrupar ninguna barra supera los 40 de la primera."
          }
        }
      },
      "interaction:rtg-2026:m33:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Cada fila de prueba muestra cuatro recuentos vecinos. Tras unir las barras por pares, ¿cómo ordenas las pruebas por altura creciente del pico?",
        "help": "Compara solo el par más poblado de cada fila.",
        "feedback": {
          "correct": "Altura máxima tras unir pares · 7 < 8 < 10 < 12.",
          "incorrect": "Suma cada par por separado y conserva la suma mayor de cada fila."
        },
        "prompt": "Cada fila de prueba muestra cuatro recuentos vecinos. Tras unir las barras por pares, ¿cómo ordenas las pruebas por altura creciente del pico?",
        "items": {
          "item:rtg-2026:m33:aula-05:i5:1": "4 · 3 · 2 · 4",
          "item:rtg-2026:m33:aula-05:i5:3": "6 · 4 · 3 · 3",
          "item:rtg-2026:m33:aula-05:i5:2": "2 · 3 · 5 · 3",
          "item:rtg-2026:m33:aula-05:i5:4": "5 · 4 · 6 · 6"
        }
      },
      "step:rtg-2026:m33:aula-05:fecho": {
        "kind": "presentation",
        "title": "Barras agrupadas",
        "body": "Cambiar el ancho de los intervalos puede desplazar el pico sin cambiar un solo píxel. Comprueba la suma de las barras antes y después."
      }
    },
    "activity:rtg-2026:m33:aula-06": {
      "step:rtg-2026:m33:aula-06:abertura": {
        "kind": "presentation",
        "title": "¿Una región o dos?",
        "body": "Hoy aprenderás a ponderar las medias por la cantidad de píxeles de cada región.",
        "dialogue": {
          "setting": "Estación de análisis",
          "lines": [
            {
              "text": "¿Puedo dar el mismo peso a ambas regiones?"
            },
            {
              "text": "Mira cuántos píxeles abarca cada selección."
            }
          ]
        }
      },
      "step:rtg-2026:m33:aula-06:conceito": {
        "kind": "presentation",
        "title": "¿Una región o dos?",
        "body": "Una región pequeña y otra grande pueden formar dos grupos en el histograma. Conserva las medias separadas para mostrar la diferencia. Para la media conjunta, multiplica cada media por su recuento, suma los productos y divide entre el total de píxeles. Promediar las medias da el mismo peso a ambos grupos.",
        "keyPoints": [
          "Conserva las medias separadas para mostrar la diferencia.",
          "Promediar las medias da el mismo peso a ambos grupos."
        ]
      },
      "interaction:rtg-2026:m33:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Hoy A tiene un píxel de valor 4 y B tiene tres con media 20. Si cada región cuenta una vez, ¿cuál es el promedio de ambas medias?",
        "help": "Hay dos medias en la ficha aunque haya cuatro píxeles.",
        "feedback": {
          "correct": "Con igual peso por región, 24 se divide entre dos.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Hoy A tiene un píxel de valor 4 y B tiene tres con media 20. Si cada región cuenta una vez, ¿cuál es el promedio de ambas medias?",
        "options": {
          "option:rtg-2026:m33:aula-06:i1:a": {
            "label": "60",
            "explanation": "Multiplicar 20 por tres recupera solo la suma de B."
          },
          "option:rtg-2026:m33:aula-06:i1:b": {
            "label": "12",
            "explanation": "Con igual peso por región, 24 se divide entre dos."
          },
          "option:rtg-2026:m33:aula-06:i1:c": {
            "label": "16",
            "explanation": "Contar cada píxel una vez da 16, pero aquí cada región tiene un voto."
          },
          "option:rtg-2026:m33:aula-06:i1:d": {
            "label": "64",
            "explanation": "Sumaste las cuatro señales sin calcular una media."
          }
        }
      },
      "interaction:rtg-2026:m33:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Al unir dos recortes de tamaños distintos, ¿qué peso debe dar Duda a cada uno?",
        "help": "Imagina repetir el cálculo píxel por píxel.",
        "feedback": {
          "correct": "Los tres píxeles aportaron 75 de las 80 unidades.",
          "incorrect": "Dar la mitad del peso al píxel de valor 5 baja demasiado la media."
        },
        "prompt": "Al unir dos recortes de tamaños distintos, ¿qué peso debe dar Duda a cada uno?",
        "turns": {
          "turn:rtg-2026:m33:aula-06:i2:1": {
            "line": "¿Cada región tiene un voto?",
            "options": {
              "option:rtg-2026:m33:aula-06:i2:1a": {
                "label": "Da un voto a cada media regional.",
                "reply": "Así cada píxel del grupo menor tendría más peso."
              },
              "option:rtg-2026:m33:aula-06:i2:1b": {
                "label": "Cada píxel tiene un voto.",
                "reply": "Abriré también la columna de recuentos."
              }
            }
          },
          "turn:rtg-2026:m33:aula-06:i2:2": {
            "line": "Un píxel vale 5 y los otros tres tienen media 25. ¿Cuánto da la media de todo el recorte?",
            "options": {
              "option:rtg-2026:m33:aula-06:i2:2a": {
                "label": "20",
                "reply": "Cada píxel pesa igual en (5 + 3 × 25) ÷ 4 = 20."
              },
              "option:rtg-2026:m33:aula-06:i2:2b": {
                "label": "75",
                "reply": "Los tres píxeles de B aportan 3 × 25."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m33:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Lia separó un píxel de valor 7 y un trío con media 35. ¿Qué resultado corresponde a cada cálculo del informe?",
        "help": "Recupera la suma del trío antes de incluir el píxel aislado.",
        "feedback": {
          "correct": "Los tres píxeles de B acercan la media conjunta a 35.",
          "incorrect": "Distingue la suma de 112 del resultado por píxel de 28."
        },
        "prompt": "Lia separó un píxel de valor 7 y un trío con media 35. ¿Qué resultado corresponde a cada cálculo del informe?",
        "pairs": {
          "pair:rtg-2026:m33:aula-06:i3:1": {
            "left": "Promedio simple de ambas medias",
            "right": "21"
          },
          "pair:rtg-2026:m33:aula-06:i3:2": {
            "left": "Media de los cuatro píxeles",
            "right": "28"
          },
          "pair:rtg-2026:m33:aula-06:i3:3": {
            "left": "Suma solo en B",
            "right": "105"
          },
          "pair:rtg-2026:m33:aula-06:i3:4": {
            "left": "Suma conjunta",
            "right": "112"
          }
        }
      },
      "interaction:rtg-2026:m33:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ronda rápida: En la tabla A tiene un píxel de valor 8 y B tiene tres con media 40. ¿Qué anotaciones sobre los recortes son válidas?",
        "help": "Falta combinar la suma de B con la de A.",
        "feedback": {
          "correct": "El grupo mayor aporta 120 de las 128 unidades.",
          "incorrect": "Las medias de dos grupos y de cuatro píxeles usan divisores distintos."
        },
        "prompt": "En la tabla A tiene un píxel de valor 8 y B tiene tres con media 40. ¿Qué anotaciones sobre los recortes son válidas?",
        "statements": {
          "statement:rtg-2026:m33:aula-06:i4:1": {
            "text": "Promedio simple de ambas medias = 24.",
            "explanation": "La mitad de la suma de 8 y 40 vale 24."
          },
          "statement:rtg-2026:m33:aula-06:i4:2": {
            "text": "Media de los cuatro píxeles = 32.",
            "explanation": "Las 128 unidades repartidas entre cuatro dan 32."
          },
          "statement:rtg-2026:m33:aula-06:i4:3": {
            "text": "Suma solo en B = 128.",
            "explanation": "Los 128 incluyen ocho unidades que pertenecen a A."
          },
          "statement:rtg-2026:m33:aula-06:i4:4": {
            "text": "Suma conjunta = 24.",
            "explanation": "El 24 es una media inferior incluso a la suma de B."
          },
          "statement:rtg-2026:m33:aula-06:i4:5": {
            "text": "Suma solo en B = 120.",
            "explanation": "Multiplicar 40 por el recuento de tres recupera el total de B."
          },
          "statement:rtg-2026:m33:aula-06:i4:6": {
            "text": "Promedio simple de ambas medias = 32.",
            "explanation": "Obtener 32 exige dar a B el triple de peso."
          }
        }
      },
      "interaction:rtg-2026:m33:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Cada ficha muestra la media de A con un píxel y de B con tres. ¿Cómo ordenas las fichas de menor a mayor media conjunta?",
        "help": "La región mayor influye más en el resultado.",
        "feedback": {
          "correct": "Media de los cuatro píxeles · 4 < 5 < 7 < 10.",
          "incorrect": "Cuenta B tres veces. Así, 10 y 2 dan (10 + 6) ÷ 4, menos que (2 + 18) ÷ 4."
        },
        "prompt": "Cada ficha muestra la media de A con un píxel y de B con tres. ¿Cómo ordenas las fichas de menor a mayor media conjunta?",
        "items": {
          "item:rtg-2026:m33:aula-06:i5:4": "A = 4 · B = 12",
          "item:rtg-2026:m33:aula-06:i5:1": "A = 10 · B = 2",
          "item:rtg-2026:m33:aula-06:i5:2": "A = 2 · B = 6",
          "item:rtg-2026:m33:aula-06:i5:3": "A = 16 · B = 4"
        }
      },
      "step:rtg-2026:m33:aula-06:fecho": {
        "kind": "presentation",
        "title": "¿Una región o dos?",
        "body": "Guarda el recuento junto a la media de cada recorte. Con ambos datos recuperas las sumas y puedes unir regiones de distinto tamaño."
      }
    },
    "activity:rtg-2026:m33:aula-07": {
      "step:rtg-2026:m33:aula-07:abertura": {
        "kind": "presentation",
        "title": "Resumen para el equipo",
        "body": "Hoy aprenderás a comunicar recuento, centro y dispersión sin mezclar unidades.",
        "dialogue": {
          "setting": "Estación de análisis",
          "lines": [
            {
              "text": "¿Cinco es el tamaño de la muestra o una medida en mm?"
            },
            {
              "text": "Mostraré la columna de recuento junto a la de longitud."
            }
          ]
        }
      },
      "step:rtg-2026:m33:aula-07:conceito": {
        "kind": "presentation",
        "title": "Resumen para el equipo",
        "body": "Al verificar un patrón de líneas, registra cuántas lecturas se hicieron y en qué unidad. Ordena las anchuras en mm. Informa la mediana y el rango en mm. El número de lecturas no lleva unidad de longitud. Incluye el máximo si el equipo pide el extremo superior.",
        "keyPoints": [
          "Ordena las anchuras en mm.",
          "Incluye el máximo si el equipo pide el extremo superior."
        ]
      },
      "interaction:rtg-2026:m33:aula-07:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: La regla de prueba dio 9, 10, 11, 12 y 39 mm. ¿Qué número va en el campo de cantidad de lecturas?",
        "help": "Cuenta anotaciones sin sumar longitudes.",
        "feedback": {
          "correct": "Hay cinco marcas anotadas y cada una aporta una lectura.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "La regla de prueba dio 9, 10, 11, 12 y 39 mm. ¿Qué número va en el campo de cantidad de lecturas?",
        "options": {
          "option:rtg-2026:m33:aula-07:i1:a": {
            "label": "11",
            "explanation": "Once milímetros sitúa la anchura central."
          },
          "option:rtg-2026:m33:aula-07:i1:b": {
            "label": "39",
            "explanation": "El 39 identifica la lectura mayor de la regla."
          },
          "option:rtg-2026:m33:aula-07:i1:c": {
            "label": "5",
            "explanation": "Hay cinco marcas anotadas y cada una aporta una lectura."
          },
          "option:rtg-2026:m33:aula-07:i1:d": {
            "label": "30",
            "explanation": "Los 30 mm miden la separación entre 9 y 39."
          }
        }
      },
      "interaction:rtg-2026:m33:aula-07:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda añade unidades al informe del patrón de líneas. ¿Dónde corresponde escribir mm?",
        "help": "Solo las longitudes se miden con la regla.",
        "feedback": {
          "correct": "La mediana conserva el milímetro de las anchuras medidas.",
          "incorrect": "Añadir mm al recuento convierte cinco lecturas en una longitud."
        },
        "prompt": "Duda añade unidades al informe del patrón de líneas. ¿Dónde corresponde escribir mm?",
        "turns": {
          "turn:rtg-2026:m33:aula-07:i2:1": {
            "line": "¿Escribo mm tras el recuento?",
            "options": {
              "option:rtg-2026:m33:aula-07:i2:1a": {
                "label": "Cuenta sin unidad.",
                "reply": "Separaré la cantidad de las anchuras."
              },
              "option:rtg-2026:m33:aula-07:i2:1b": {
                "label": "Usa mm en todas las columnas del informe.",
                "reply": "Contar lecturas no mide una distancia."
              }
            }
          },
          "turn:rtg-2026:m33:aula-07:i2:2": {
            "line": "Medí 10, 11, 12, 13 y 40 mm. ¿Qué anchura en mm representa la mediana?",
            "options": {
              "option:rtg-2026:m33:aula-07:i2:2a": {
                "label": "30",
                "reply": "El intervalo mide 40 − 10 = 30 mm."
              },
              "option:rtg-2026:m33:aula-07:i2:2b": {
                "label": "12",
                "reply": "La tercera anchura deja dos a cada lado y mide 12 mm."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m33:aula-07:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Las anchuras del patrón son 12, 13, 14, 15 y 42 mm. ¿Cómo completas los cuatro campos de la ficha?",
        "help": "La anchura central tiene dos vecinas a cada lado.",
        "feedback": {
          "correct": "El informe separa los cinco registros de las longitudes físicas.",
          "incorrect": "El extremo de 42 mm supera en 30 mm el mínimo."
        },
        "prompt": "Las anchuras del patrón son 12, 13, 14, 15 y 42 mm. ¿Cómo completas los cuatro campos de la ficha?",
        "pairs": {
          "pair:rtg-2026:m33:aula-07:i3:1": {
            "left": "Número de lecturas",
            "right": "5"
          },
          "pair:rtg-2026:m33:aula-07:i3:2": {
            "left": "Mediana en mm",
            "right": "14"
          },
          "pair:rtg-2026:m33:aula-07:i3:3": {
            "left": "Rango en mm",
            "right": "30"
          },
          "pair:rtg-2026:m33:aula-07:i3:4": {
            "left": "Máximo en mm",
            "right": "42"
          }
        }
      },
      "interaction:rtg-2026:m33:aula-07:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: La inspección de la regla muestra 13, 14, 15, 16 y 43 mm. ¿Qué registros reflejan las medidas y cuáles debes ajustar?",
        "help": "Compara la lectura mayor con la diferencia entre extremos.",
        "feedback": {
          "correct": "La tercera lectura de 15 mm divide la lista en partes iguales.",
          "incorrect": "Distingue la última marca de 43 mm del tramo de 30 mm."
        },
        "prompt": "La inspección de la regla muestra 13, 14, 15, 16 y 43 mm. ¿Qué registros reflejan las medidas y cuáles debes ajustar?",
        "categories": {
          "group:rtg-2026:m33:aula-07:i4:a": "Compatible",
          "group:rtg-2026:m33:aula-07:i4:b": "Discrepante"
        },
        "items": {
          "item:rtg-2026:m33:aula-07:i4:3": "Rango en mm = 30",
          "item:rtg-2026:m33:aula-07:i4:1": "Número de lecturas = 15",
          "item:rtg-2026:m33:aula-07:i4:4": "Máximo en mm = 5",
          "item:rtg-2026:m33:aula-07:i4:2": "Mediana en mm = 15"
        }
      },
      "interaction:rtg-2026:m33:aula-07:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Otro instrumento indica 15, 16, 17, 18 y 45 mm. ¿Qué mediana en mm comunicarías al equipo?",
        "help": "El valor alejado sigue ocupando una sola posición.",
        "feedback": {
          "correct": "La anchura de 17 mm queda entre 16 y 18 mm en la fila.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Otro instrumento indica 15, 16, 17, 18 y 45 mm. ¿Qué mediana en mm comunicarías al equipo?",
        "options": {
          "option:rtg-2026:m33:aula-07:i5:a": {
            "label": "17",
            "explanation": "La anchura de 17 mm queda entre 16 y 18 mm en la fila."
          },
          "option:rtg-2026:m33:aula-07:i5:b": {
            "label": "5",
            "explanation": "Hay cinco anchuras y ninguna mide 5 mm."
          },
          "option:rtg-2026:m33:aula-07:i5:c": {
            "label": "45",
            "explanation": "El 45 cierra la fila lejos del tercer lugar."
          },
          "option:rtg-2026:m33:aula-07:i5:d": {
            "label": "30",
            "explanation": "Los 30 mm describen la variación total de las anchuras."
          }
        }
      },
      "step:rtg-2026:m33:aula-07:fecho": {
        "kind": "presentation",
        "title": "Resumen para el equipo",
        "body": "Un compañero debe distinguir cuántas lecturas hiciste, dónde está el centro y cuánto variaron las anchuras. Reserva mm para las dos últimas medidas."
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m33:aula-01:c1": {
      "prompt": "La muestra de control da 13, 9, 29, 9 y 16. ¿Qué mediana anotas en el informe técnico?",
      "options": {
        "option:rtg-2026:m33:aula-01:c1:a": "9",
        "option:rtg-2026:m33:aula-01:c1:b": "13",
        "option:rtg-2026:m33:aula-01:c1:c": "20",
        "option:rtg-2026:m33:aula-01:c1:d": "29"
      },
      "feedback": {
        "correct": "Al ordenar quedan dos valores a cada lado de 13.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m33:aula-01:c2": {
      "prompt": "El detector registró 16, 12, 32, 12 y 19. ¿Dónde termina la escala si Lia la corta en la lectura más alta?",
      "options": {
        "option:rtg-2026:m33:aula-01:c2:a": "12",
        "option:rtg-2026:m33:aula-01:c2:b": "20",
        "option:rtg-2026:m33:aula-01:c2:c": "32",
        "option:rtg-2026:m33:aula-01:c2:d": "16"
      },
      "feedback": {
        "correct": "La señal mayor llega a 32 aunque aparezca una sola vez.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m33:aula-02:c1": {
      "prompt": "El control de uniformidad pasó de tres lecturas de 8 a 8, 8 y 56. ¿Qué media debe indicar el programa?",
      "options": {
        "option:rtg-2026:m33:aula-02:c1:a": "8",
        "option:rtg-2026:m33:aula-02:c1:b": "16",
        "option:rtg-2026:m33:aula-02:c1:c": "24",
        "option:rtg-2026:m33:aula-02:c1:d": "56"
      },
      "feedback": {
        "correct": "Repartir las 72 unidades de señal entre tres píxeles da 24.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m33:aula-02:c2": {
      "prompt": "Al repetir la prueba una de tres señales iguales a 10 subió a 70. ¿Cuánto aumentó la media?",
      "options": {
        "option:rtg-2026:m33:aula-02:c2:a": "30",
        "option:rtg-2026:m33:aula-02:c2:b": "10",
        "option:rtg-2026:m33:aula-02:c2:c": "70",
        "option:rtg-2026:m33:aula-02:c2:d": "20"
      },
      "feedback": {
        "correct": "El salto de 60 se reparte entre tres y eleva la media en 20.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m33:aula-03:c1": {
      "prompt": "La región B del maniquí da 29, 50 y 71 frente a 43, 50 y 57 en A. ¿Qué anchura ocupa B en el eje de valores?",
      "options": {
        "option:rtg-2026:m33:aula-03:c1:a": "3",
        "option:rtg-2026:m33:aula-03:c1:b": "28",
        "option:rtg-2026:m33:aula-03:c1:c": "14",
        "option:rtg-2026:m33:aula-03:c1:d": "42"
      },
      "feedback": {
        "correct": "B se extiende 21 por debajo y 21 por encima de 50.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m33:aula-03:c2": {
      "prompt": "En pantalla A va de 41 a 59 y B de 23 a 77. ¿En cuánto supera el rango de B al de A?",
      "options": {
        "option:rtg-2026:m33:aula-03:c2:a": "36",
        "option:rtg-2026:m33:aula-03:c2:b": "54",
        "option:rtg-2026:m33:aula-03:c2:c": "3",
        "option:rtg-2026:m33:aula-03:c2:d": "18"
      },
      "feedback": {
        "correct": "B abarca 54 y A abarca 18, con un exceso de 36.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m33:aula-04:c1": {
      "prompt": "Hoy las cinco marcas son 0, 11, 22, 44 y 77 del mínimo al máximo pasando por los cuartiles. ¿Cuánto abarca la mitad central?",
      "options": {
        "option:rtg-2026:m33:aula-04:c1:a": "33",
        "option:rtg-2026:m33:aula-04:c1:b": "22",
        "option:rtg-2026:m33:aula-04:c1:c": "77",
        "option:rtg-2026:m33:aula-04:c1:d": "11"
      },
      "feedback": {
        "correct": "Al quitar 11 de 44 la caja mide 33 unidades.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m33:aula-04:c2": {
      "prompt": "En el gráfico del turno la caja va de 8 a 32 y la mediana está en 16. ¿Cuánto mide la parte inferior a la mediana?",
      "options": {
        "option:rtg-2026:m33:aula-04:c2:a": "56",
        "option:rtg-2026:m33:aula-04:c2:b": "8",
        "option:rtg-2026:m33:aula-04:c2:c": "16",
        "option:rtg-2026:m33:aula-04:c2:d": "24"
      },
      "feedback": {
        "correct": "Entre 8 y la mediana 16 hay ocho unidades.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m33:aula-05:c1": {
      "prompt": "En la estación Lia agrupa 45 con 9 y 36 con 36. ¿Cuántos píxeles quedan en la barra más alta?",
      "options": {
        "option:rtg-2026:m33:aula-05:c1:a": "45",
        "option:rtg-2026:m33:aula-05:c1:b": "72",
        "option:rtg-2026:m33:aula-05:c1:c": "126",
        "option:rtg-2026:m33:aula-05:c1:d": "54"
      },
      "feedback": {
        "correct": "Los dos grupos de 36 juntos superan los 54 de la izquierda.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m33:aula-05:c2": {
      "prompt": "El histograma exportado muestra 50, 10, 40 y 40. ¿Qué altura tendrá la barra izquierda al unir los dos primeros intervalos?",
      "options": {
        "option:rtg-2026:m33:aula-05:c2:a": "140",
        "option:rtg-2026:m33:aula-05:c2:b": "80",
        "option:rtg-2026:m33:aula-05:c2:c": "60",
        "option:rtg-2026:m33:aula-05:c2:d": "50"
      },
      "feedback": {
        "correct": "A las 50 apariciones iniciales se suman las 10 siguientes.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m33:aula-06:c1": {
      "prompt": "Un píxel de prueba vale 12 y los otros tres tienen media 60. ¿Qué media debe aparecer al seleccionar los cuatro?",
      "options": {
        "option:rtg-2026:m33:aula-06:c1:a": "192",
        "option:rtg-2026:m33:aula-06:c1:b": "36",
        "option:rtg-2026:m33:aula-06:c1:c": "48",
        "option:rtg-2026:m33:aula-06:c1:d": "180"
      },
      "feedback": {
        "correct": "El trío aporta 180 y el píxel aislado 12, lo que da 48 por píxel.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m33:aula-06:c2": {
      "prompt": "La estación indica 7 en el píxel de A y media 35 en los tres de B. ¿Cuánto suman solo los píxeles de B?",
      "options": {
        "option:rtg-2026:m33:aula-06:c2:a": "112",
        "option:rtg-2026:m33:aula-06:c2:b": "21",
        "option:rtg-2026:m33:aula-06:c2:c": "28",
        "option:rtg-2026:m33:aula-06:c2:d": "105"
      },
      "feedback": {
        "correct": "Deshaz la división entre tres multiplicando 35 por tres.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m33:aula-07:c1": {
      "prompt": "En el turno de mañana Lia midió 11, 12, 13, 14 y 41 mm. ¿Cuál es la mediana en mm del turno?",
      "options": {
        "option:rtg-2026:m33:aula-07:c1:a": "30",
        "option:rtg-2026:m33:aula-07:c1:b": "5",
        "option:rtg-2026:m33:aula-07:c1:c": "41",
        "option:rtg-2026:m33:aula-07:c1:d": "13"
      },
      "feedback": {
        "correct": "La serie ya está ordenada y 13 mm ocupa el tercer lugar.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m33:aula-07:c2": {
      "prompt": "En la prueba de repetibilidad las anchuras fueron 17, 18, 19, 20 y 47 mm. ¿Cuántos mm separan los extremos?",
      "options": {
        "option:rtg-2026:m33:aula-07:c2:a": "30",
        "option:rtg-2026:m33:aula-07:c2:b": "19",
        "option:rtg-2026:m33:aula-07:c2:c": "5",
        "option:rtg-2026:m33:aula-07:c2:d": "47"
      },
      "feedback": {
        "correct": "El tramo de 17 a 47 abarca 30 mm.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m33:aula-01": {
      "hook": "Recorre la fila de izquierda a derecha y conserva el mayor valor visto hasta ahora.",
      "guided": {
        "prompt": "En el laboratorio, ¿cuál de los valores 17, 13, 33, 13 y 20 queda al final en orden creciente?",
        "options": {
          "option:rtg-2026:m33:aula-01:rg:a": "13",
          "option:rtg-2026:m33:aula-01:rg:b": "20",
          "option:rtg-2026:m33:aula-01:rg:c": "17",
          "option:rtg-2026:m33:aula-01:rg:d": "33"
        },
        "feedback": {
          "correct": "Ninguna de las otras cuatro lecturas supera 33.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Caio necesita la distancia entre la señal menor y la mayor del recorte con 10, 6, 26, 6 y 13. ¿Cuánto mide?",
        "options": {
          "option:rtg-2026:m33:aula-01:rt:a": "20",
          "option:rtg-2026:m33:aula-01:rt:b": "10",
          "option:rtg-2026:m33:aula-01:rt:c": "6",
          "option:rtg-2026:m33:aula-01:rt:d": "26"
        },
        "feedback": {
          "correct": "De 6 a 26 hay una distancia de 20.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m33:aula-02": {
      "hook": "Averigua cuánto aumentó el píxel antes de repartir ese aumento entre los tres.",
      "guided": {
        "prompt": "En el registro de Lia un píxel pasó de 13 a 91 y dos siguieron en 13. ¿Cuánto de ese salto se refleja en el aumento de la media?",
        "options": {
          "option:rtg-2026:m33:aula-02:rg:a": "26",
          "option:rtg-2026:m33:aula-02:rg:b": "13",
          "option:rtg-2026:m33:aula-02:rg:c": "39",
          "option:rtg-2026:m33:aula-02:rg:d": "91"
        },
        "feedback": {
          "correct": "El píxel ganó 78 y la media ganó un tercio de eso, 26.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un fallo aislado llevó la última señal de 6 a 42. Las otras dos siguen en 6. ¿Cuál es la mediana después del fallo?",
        "options": {
          "option:rtg-2026:m33:aula-02:rt:a": "12",
          "option:rtg-2026:m33:aula-02:rt:b": "6",
          "option:rtg-2026:m33:aula-02:rt:c": "42",
          "option:rtg-2026:m33:aula-02:rt:d": "18"
        },
        "feedback": {
          "correct": "En la secuencia 6, 6, 42 la segunda lectura sigue en 6.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m33:aula-03": {
      "hook": "Mide A y B por separado. ¿Qué parte del tramo mayor queda fuera del menor?",
      "guided": {
        "prompt": "En la gráfica del laboratorio A abarca de 37 a 63 y B de 11 a 89. ¿Cuánto queda al restar la anchura de A a la de B?",
        "options": {
          "option:rtg-2026:m33:aula-03:rg:a": "78",
          "option:rtg-2026:m33:aula-03:rg:b": "52",
          "option:rtg-2026:m33:aula-03:rg:c": "26",
          "option:rtg-2026:m33:aula-03:rg:d": "3"
        },
        "feedback": {
          "correct": "Quitar 26 de 78 deja dos tramos de 26.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Los extremos exportados son 44 y 56 para A y 32 y 68 para B. ¿Cuántas veces cabe el rango de A en el de B?",
        "options": {
          "option:rtg-2026:m33:aula-03:rt:a": "24",
          "option:rtg-2026:m33:aula-03:rt:b": "12",
          "option:rtg-2026:m33:aula-03:rt:c": "3",
          "option:rtg-2026:m33:aula-03:rt:d": "36"
        },
        "feedback": {
          "correct": "Tres tramos de 12 completan las 36 unidades de B.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m33:aula-04": {
      "hook": "Coloca el cero de la regla en Q1 y mide hasta la mediana.",
      "guided": {
        "prompt": "La caja de prueba empieza en 13, cruza la mediana en 26 y termina en 52. ¿Qué distancia hay del inicio a la mediana?",
        "options": {
          "option:rtg-2026:m33:aula-04:rg:a": "91",
          "option:rtg-2026:m33:aula-04:rg:b": "39",
          "option:rtg-2026:m33:aula-04:rg:c": "13",
          "option:rtg-2026:m33:aula-04:rg:d": "26"
        },
        "feedback": {
          "correct": "Detente en 26 y resta el borde inicial de 13.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Caio marcó los cuartiles 6, 12 y 24 en la ficha. ¿Qué distancia hay de la mediana al tercer cuartil?",
        "options": {
          "option:rtg-2026:m33:aula-04:rt:a": "42",
          "option:rtg-2026:m33:aula-04:rt:b": "18",
          "option:rtg-2026:m33:aula-04:rt:c": "6",
          "option:rtg-2026:m33:aula-04:rt:d": "12"
        },
        "feedback": {
          "correct": "La parte superior va de la marca 12 a la marca 24.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m33:aula-05": {
      "hook": "Tapa las barras de la derecha. ¿Qué recuentos siguen visibles?",
      "guided": {
        "prompt": "Caio junta los intervalos de 65 y 13 píxeles y deja dos de 52 a la derecha. ¿Cuántos agrupó a la izquierda?",
        "options": {
          "option:rtg-2026:m33:aula-05:rg:a": "182",
          "option:rtg-2026:m33:aula-05:rg:b": "104",
          "option:rtg-2026:m33:aula-05:rg:c": "65",
          "option:rtg-2026:m33:aula-05:rg:d": "78"
        },
        "feedback": {
          "correct": "El par elegido reúne 65 más 13 píxeles.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "El recorte de control tiene cuatro recuentos de 30, 6, 24 y 24. ¿Cuántos píxeles deben quedar tras agrupar?",
        "options": {
          "option:rtg-2026:m33:aula-05:rt:a": "84",
          "option:rtg-2026:m33:aula-05:rt:b": "30",
          "option:rtg-2026:m33:aula-05:rt:c": "36",
          "option:rtg-2026:m33:aula-05:rt:d": "48"
        },
        "feedback": {
          "correct": "Las barras nuevas tienen 36 y 48 y conservan los 84 píxeles.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m33:aula-06": {
      "hook": "Para recuperar la suma, multiplica la media por el número de píxeles que aportaron datos.",
      "guided": {
        "prompt": "En el laboratorio B tiene tres puntos con media 65 y A uno de valor 13. ¿Qué suma produjo la media de B?",
        "options": {
          "option:rtg-2026:m33:aula-06:rg:a": "195",
          "option:rtg-2026:m33:aula-06:rg:b": "208",
          "option:rtg-2026:m33:aula-06:rg:c": "39",
          "option:rtg-2026:m33:aula-06:rg:d": "52"
        },
        "feedback": {
          "correct": "Tres valores con media 65 suman 195.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Para exportar la suma del recorte Caio reúne un píxel de valor 6 y tres con media 30. ¿Qué total debe guardar?",
        "options": {
          "option:rtg-2026:m33:aula-06:rt:a": "18",
          "option:rtg-2026:m33:aula-06:rt:b": "96",
          "option:rtg-2026:m33:aula-06:rt:c": "24",
          "option:rtg-2026:m33:aula-06:rt:d": "90"
        },
        "feedback": {
          "correct": "Suma la señal 6 a los 90 del trío para exportar 96.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m33:aula-07": {
      "hook": "Marca en la regla el ancho menor y el mayor. Mide la distancia entre ambos.",
      "guided": {
        "prompt": "En el registro de 18, 19, 20, 21 y 48 mm, ¿qué rango en mm resulta al restar la primera marca de la última?",
        "options": {
          "option:rtg-2026:m33:aula-07:rg:a": "20",
          "option:rtg-2026:m33:aula-07:rg:b": "30",
          "option:rtg-2026:m33:aula-07:rg:c": "48",
          "option:rtg-2026:m33:aula-07:rg:d": "5"
        },
        "feedback": {
          "correct": "Quedan 30 mm después de quitar 18 de 48.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Entre las lecturas de 11, 12, 13, 14 y 41 mm, ¿qué máximo en mm debe figurar en la etiqueta de prueba?",
        "options": {
          "option:rtg-2026:m33:aula-07:rt:a": "13",
          "option:rtg-2026:m33:aula-07:rt:b": "5",
          "option:rtg-2026:m33:aula-07:rt:c": "41",
          "option:rtg-2026:m33:aula-07:rt:d": "30"
        },
        "feedback": {
          "correct": "La marca de 41 mm supera todas las demás de la ficha.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
