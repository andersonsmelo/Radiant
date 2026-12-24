// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M34_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m34",
  "unitId": "unit:rtg-2026:m34",
  "contentVersion": "rtg-2026-m34-v1",
  "locale": "es",
  "materialSha256": "0204cc8da093228c4767c6c4017f199cbe835097eb58b9f32cc5f40d03c2f168",
  "presentation": {
    "title": "Muestreo y pérdida de detalle",
    "description": "Sigue patrones de líneas desde el muestreo hasta la ampliación e identifica el detalle perdido.",
    "unitTitle": "Muestreo y pérdida de detalle",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Muestreo y pérdida de detalle."
    }
  },
  "activities": {
    "activity:rtg-2026:m34:aula-01": {
      "step:rtg-2026:m34:aula-01:abertura": {
        "kind": "presentation",
        "title": "Entre dos puntos",
        "body": "Hoy aprenderás a convertir el paso de una rejilla en muestras por mm.",
        "dialogue": {
          "setting": "Estación de análisis",
          "lines": [
            {
              "text": "¿El doble de puntos exige el doble de paso?"
            },
            {
              "text": "Dibujaré un punto en cada centro del detector."
            }
          ]
        }
      },
      "step:rtg-2026:m34:aula-01:conceito": {
        "kind": "presentation",
        "title": "Entre dos puntos",
        "body": "Imagina una regla sobre las líneas del monitor. El paso es la distancia entre centros consecutivos. La frecuencia de muestreo es uno dividido entre el paso en mm. Por ejemplo, 0,25 mm da cuatro muestras por mm. Si incluyes los dos centros extremos, cuenta un punto más que intervalos.",
        "keyPoints": [
          "El paso es la distancia entre centros consecutivos.",
          "Si incluyes los dos centros extremos, cuenta un punto más que intervalos."
        ]
      },
      "interaction:rtg-2026:m34:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: El patrón de prueba tiene un paso de 0,25 mm. ¿Cuántos intervalos caben en los 3 mm de la regla?",
        "help": "¿Cuántos cuartos de milímetro forman un milímetro?",
        "feedback": {
          "correct": "Cada milímetro requiere cuatro avances y hay tres milímetros.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "El patrón de prueba tiene un paso de 0,25 mm. ¿Cuántos intervalos caben en los 3 mm de la regla?",
        "options": {
          "option:rtg-2026:m34:aula-01:i1:a": {
            "label": "4",
            "explanation": "Cuatro intervalos cubren solo el primer milímetro."
          },
          "option:rtg-2026:m34:aula-01:i1:b": {
            "label": "13",
            "explanation": "Trece incluye el centro inicial, que no es un avance."
          },
          "option:rtg-2026:m34:aula-01:i1:c": {
            "label": "8",
            "explanation": "Ocho pasos llegan a 2 mm y aún falta un milímetro."
          },
          "option:rtg-2026:m34:aula-01:i1:d": {
            "label": "12",
            "explanation": "Cada milímetro requiere cuatro avances y hay tres milímetros."
          }
        }
      },
      "interaction:rtg-2026:m34:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda anotó más centros que intervalos. ¿Cómo compruebas la regla con ella?",
        "help": "Ya hay una marca antes del primer salto.",
        "feedback": {
          "correct": "Contar el origen explica la marca adicional.",
          "incorrect": "Un intervalo necesita un punto inicial y otro final."
        },
        "prompt": "Duda anotó más centros que intervalos. ¿Cómo compruebas la regla con ella?",
        "turns": {
          "turn:rtg-2026:m34:aula-01:i2:1": {
            "line": "¿Cuento el primer centro?",
            "options": {
              "option:rtg-2026:m34:aula-01:i2:1a": {
                "label": "Cuenta solo el extremo final de cada intervalo.",
                "reply": "Si marco solo las llegadas, pierdo el punto de partida."
              },
              "option:rtg-2026:m34:aula-01:i2:1b": {
                "label": "Incluye ambos extremos.",
                "reply": "Marcaré también el cero con un punto."
              }
            }
          },
          "turn:rtg-2026:m34:aula-01:i2:2": {
            "line": "Si mi rejilla avanza 1/5 mm cada vez, ¿cuántas muestras hay por mm?",
            "options": {
              "option:rtg-2026:m34:aula-01:i2:2a": {
                "label": "5",
                "reply": "Cinco pasos de 1/5 mm completan la primera división de la regla."
              },
              "option:rtg-2026:m34:aula-01:i2:2b": {
                "label": "16",
                "reply": "El centro inicial se suma a los 15 finales de intervalo."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m34:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Lia incluyó los extremos de un tramo de 3 mm con paso de 1/7 mm. ¿Cómo asocias recuentos y medidas?",
        "help": "Distingue la tasa por mm del recuento del tramo entero.",
        "feedback": {
          "correct": "La rejilla tiene 21 divisiones delimitadas por 22 centros.",
          "incorrect": "Multiplica la densidad por la longitud antes de incluir el origen."
        },
        "prompt": "Lia incluyó los extremos de un tramo de 3 mm con paso de 1/7 mm. ¿Cómo asocias recuentos y medidas?",
        "pairs": {
          "pair:rtg-2026:m34:aula-01:i3:1": {
            "left": "Intervalos en 3 mm",
            "right": "21"
          },
          "pair:rtg-2026:m34:aula-01:i3:2": {
            "left": "Muestras por mm",
            "right": "7"
          },
          "pair:rtg-2026:m34:aula-01:i3:3": {
            "left": "Centros incluidos ambos extremos",
            "right": "22"
          },
          "pair:rtg-2026:m34:aula-01:i3:4": {
            "left": "Intervalos en 2 mm",
            "right": "14"
          }
        }
      },
      "interaction:rtg-2026:m34:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ronda rápida: Caio marcó de 0 a 3 mm inclusive cada 1/8 mm. ¿Qué registros describen su rejilla?",
        "help": "Ocho pasos llevan al primer milímetro completo.",
        "feedback": {
          "correct": "La marca final queda tres grupos de ocho pasos después del cero.",
          "incorrect": "Para la tasa por mm importa el paso y no el total de marcas."
        },
        "prompt": "Caio marcó de 0 a 3 mm inclusive cada 1/8 mm. ¿Qué registros describen su rejilla?",
        "statements": {
          "statement:rtg-2026:m34:aula-01:i4:1": {
            "text": "Intervalos en 3 mm = 8.",
            "explanation": "Ocho avances cubren solo el primer tercio del trayecto."
          },
          "statement:rtg-2026:m34:aula-01:i4:2": {
            "text": "Muestras por mm = 8.",
            "explanation": "El inverso de un octavo da ocho muestras por mm."
          },
          "statement:rtg-2026:m34:aula-01:i4:3": {
            "text": "Centros incluidos ambos extremos = 25.",
            "explanation": "Las posiciones van del índice cero al 24 inclusive."
          },
          "statement:rtg-2026:m34:aula-01:i4:4": {
            "text": "Intervalos en 2 mm = 24.",
            "explanation": "El tercer milímetro añade ocho intervalos a los 16 de dos."
          },
          "statement:rtg-2026:m34:aula-01:i4:5": {
            "text": "Muestras por mm = 25.",
            "explanation": "Veinticinco cuenta la escala completa con los extremos."
          },
          "statement:rtg-2026:m34:aula-01:i4:6": {
            "text": "Intervalos en 3 mm = 24.",
            "explanation": "Dividir 3 mm entre 1/8 mm produce 24 saltos."
          }
        }
      },
      "interaction:rtg-2026:m34:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: El laboratorio ofrece cuatro pasos en mm. ¿Cómo ordenas las rejillas de menor a mayor densidad de muestreo?",
        "help": "La rejilla más espaciada recoge menos puntos por mm.",
        "feedback": {
          "correct": "Muestras por mm en orden creciente · 4 < 6 < 9 < 12.",
          "incorrect": "Ordenar las fracciones de menor a mayor invierte la respuesta. El paso menor permite más muestras por mm."
        },
        "prompt": "El laboratorio ofrece cuatro pasos en mm. ¿Cómo ordenas las rejillas de menor a mayor densidad de muestreo?",
        "items": {
          "item:rtg-2026:m34:aula-01:i5:4": "1/12",
          "item:rtg-2026:m34:aula-01:i5:2": "1/6",
          "item:rtg-2026:m34:aula-01:i5:1": "1/4",
          "item:rtg-2026:m34:aula-01:i5:3": "1/9"
        }
      },
      "step:rtg-2026:m34:aula-01:fecho": {
        "kind": "presentation",
        "title": "Entre dos puntos",
        "body": "En la próxima ficha del detector, lee el paso en mm y calcula su inverso. Si cuentas centros en un tramo cerrado, incluye ambos extremos."
      }
    },
    "activity:rtg-2026:m34:aula-02": {
      "step:rtg-2026:m34:aula-02:abertura": {
        "kind": "presentation",
        "title": "Un ciclo completo",
        "body": "Hoy aprenderás a contar pares de líneas por mm en un patrón periódico.",
        "dialogue": {
          "setting": "Estación de análisis",
          "lines": [
            {
              "text": "¿Una franja clara por sí sola forma un ciclo?"
            },
            {
              "text": "Pasa la punta del lápiz de una franja clara a la siguiente."
            }
          ]
        }
      },
      "step:rtg-2026:m34:aula-02:conceito": {
        "kind": "presentation",
        "title": "Un ciclo completo",
        "body": "Recorre las franjas del monitor en dirección perpendicular a las líneas. Una franja clara y una oscura forman un ciclo. Divide los ciclos completos entre la longitud en mm para obtener la frecuencia espacial. Hay una transición entre franjas vecinas. Ignora los bordes externos.",
        "keyPoints": [
          "Una franja clara y una oscura forman un ciclo.",
          "Ignora los bordes externos."
        ]
      },
      "interaction:rtg-2026:m34:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En el monitor hay 16 franjas alternas en 2 mm. ¿Cuántos cambios de tono cruzas sin contar los bordes externos?",
        "help": "Dos franjas vecinas comparten un límite.",
        "feedback": {
          "correct": "Entrar en la primera franja no es cambiar entre vecinas. Quedan 15 transiciones.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En el monitor hay 16 franjas alternas en 2 mm. ¿Cuántos cambios de tono cruzas sin contar los bordes externos?",
        "options": {
          "option:rtg-2026:m34:aula-02:i1:a": {
            "label": "15",
            "explanation": "Entrar en la primera franja no es cambiar entre vecinas. Quedan 15 transiciones."
          },
          "option:rtg-2026:m34:aula-02:i1:b": {
            "label": "16",
            "explanation": "Dieciséis incluye una entrada por el borde exterior."
          },
          "option:rtg-2026:m34:aula-02:i1:c": {
            "label": "8",
            "explanation": "Ocho cuenta pares completos en lugar de cambios de tono."
          },
          "option:rtg-2026:m34:aula-02:i1:d": {
            "label": "4",
            "explanation": "Cuatro es la frecuencia por mm al dividir ocho pares entre dos."
          }
        }
      },
      "interaction:rtg-2026:m34:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda marcó cada transición del patrón como un ciclo. ¿Qué falta en el recuento?",
        "help": "Sigue una franja clara hasta el inicio de la siguiente clara.",
        "feedback": {
          "correct": "Seguiste la secuencia de claro a oscuro y de vuelta a claro.",
          "incorrect": "Una sola transición aún deja el tono invertido."
        },
        "prompt": "Duda marcó cada transición del patrón como un ciclo. ¿Qué falta en el recuento?",
        "turns": {
          "turn:rtg-2026:m34:aula-02:i2:1": {
            "line": "¿Cada borde es un par?",
            "options": {
              "option:rtg-2026:m34:aula-02:i2:1a": {
                "label": "Une clara y oscura.",
                "reply": "Marcaré las parejas con el lápiz."
              },
              "option:rtg-2026:m34:aula-02:i2:1b": {
                "label": "Cuenta cada cambio de tono como un ciclo.",
                "reply": "Dos cambios de tono me devuelven a la fase inicial."
              }
            }
          },
          "turn:rtg-2026:m34:aula-02:i2:2": {
            "line": "Conté 20 franjas alternas en 2 mm. ¿Cuántos pares por mm anoto?",
            "options": {
              "option:rtg-2026:m34:aula-02:i2:2a": {
                "label": "10",
                "reply": "Agrupar las franjas de dos en dos da 10 ciclos."
              },
              "option:rtg-2026:m34:aula-02:i2:2b": {
                "label": "5",
                "reply": "Veinte franjas dan diez pares en 2 mm, cinco por mm."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m34:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: El patrón tiene 28 franjas iguales de tonos alternos en 2 mm. ¿Qué recuento corresponde a cada descripción?",
        "help": "Un par completo ocupa dos anchuras de franja.",
        "feedback": {
          "correct": "La misma regla contiene 14 ciclos y 27 límites internos.",
          "incorrect": "Tras formar pares comprueba si la ficha pide el total o la tasa."
        },
        "prompt": "El patrón tiene 28 franjas iguales de tonos alternos en 2 mm. ¿Qué recuento corresponde a cada descripción?",
        "pairs": {
          "pair:rtg-2026:m34:aula-02:i3:1": {
            "left": "Transiciones internas",
            "right": "27"
          },
          "pair:rtg-2026:m34:aula-02:i3:2": {
            "left": "Pares de líneas por mm",
            "right": "7"
          },
          "pair:rtg-2026:m34:aula-02:i3:3": {
            "left": "Ciclos en todo el tramo",
            "right": "14"
          },
          "pair:rtg-2026:m34:aula-02:i3:4": {
            "left": "Franjas individuales",
            "right": "28"
          }
        }
      },
      "interaction:rtg-2026:m34:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ronda rápida: Con la ampliación Caio distingue 32 franjas alternas en los 2 mm originales. ¿Qué conclusiones son válidas?",
        "help": "La ampliación conserva la longitud física del patrón.",
        "feedback": {
          "correct": "La ampliación conserva el recuento físico del patrón.",
          "incorrect": "Recorre las franjas perpendicularmente sin incluir el marco."
        },
        "prompt": "Con la ampliación Caio distingue 32 franjas alternas en los 2 mm originales. ¿Qué conclusiones son válidas?",
        "statements": {
          "statement:rtg-2026:m34:aula-02:i4:1": {
            "text": "Transiciones internas = 31.",
            "explanation": "La primera franja necesita otras 31 para completar el dibujo."
          },
          "statement:rtg-2026:m34:aula-02:i4:2": {
            "text": "Pares de líneas por mm = 8.",
            "explanation": "La mitad de los 16 ciclos cabe en cada milímetro."
          },
          "statement:rtg-2026:m34:aula-02:i4:3": {
            "text": "Ciclos en todo el tramo = 32.",
            "explanation": "Contar cada color como ciclo duplica el total real."
          },
          "statement:rtg-2026:m34:aula-02:i4:4": {
            "text": "Franjas individuales = 31.",
            "explanation": "Hay una franja más que límites internos."
          },
          "statement:rtg-2026:m34:aula-02:i4:5": {
            "text": "Ciclos en todo el tramo = 16.",
            "explanation": "Dieciséis parejas agotan las 32 franjas."
          },
          "statement:rtg-2026:m34:aula-02:i4:6": {
            "text": "Transiciones internas = 8.",
            "explanation": "La tasa de ocho pares por mm no cuenta bordes individuales."
          }
        }
      },
      "interaction:rtg-2026:m34:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Las etiquetas indican cuántas franjas alternas hay en 2 mm. ¿En qué orden pruebas los patrones de menor a mayor frecuencia espacial?",
        "help": "Todos los patrones ocupan el mismo tramo de regla.",
        "feedback": {
          "correct": "Pares de líneas por mm en orden creciente · 4 < 6 < 9 < 12.",
          "incorrect": "Si contaste franjas sueltas, divide entre dos para formar pares y de nuevo entre dos para pasar de 2 mm a 1 mm."
        },
        "prompt": "Las etiquetas indican cuántas franjas alternas hay en 2 mm. ¿En qué orden pruebas los patrones de menor a mayor frecuencia espacial?",
        "items": {
          "item:rtg-2026:m34:aula-02:i5:4": "48",
          "item:rtg-2026:m34:aula-02:i5:1": "16",
          "item:rtg-2026:m34:aula-02:i5:2": "24",
          "item:rtg-2026:m34:aula-02:i5:3": "36"
        }
      },
      "step:rtg-2026:m34:aula-02:fecho": {
        "kind": "presentation",
        "title": "Un ciclo completo",
        "body": "En un patrón de líneas, cuenta primero los pares claros y oscuros. Divide entre la longitud solo si necesitas la frecuencia por mm."
      }
    },
    "activity:rtg-2026:m34:aula-03": {
      "step:rtg-2026:m34:aula-03:abertura": {
        "kind": "presentation",
        "title": "Cerca del límite",
        "body": "Hoy aprenderás a calcular el límite de Nyquist y reconocer el efecto de la fase.",
        "dialogue": {
          "setting": "Estación de análisis",
          "lines": [
            {
              "text": "¿Dos puntos por ciclo garantizan que veré las franjas?"
            },
            {
              "text": "Prueba a deslizar la regla un poco hacia la derecha."
            }
          ]
        }
      },
      "step:rtg-2026:m34:aula-03:conceito": {
        "kind": "presentation",
        "title": "Cerca del límite",
        "body": "El límite de Nyquist equivale a la mitad de la frecuencia de muestreo. Una sinusoide justo en ese límite puede desaparecer si todas las muestras coinciden con cruces del nivel medio. Desplazar la rejilla cambia la fase observada. Mantén la frecuencia de señal por debajo del límite y considera la respuesta del sistema.",
        "keyPoints": [
          "Una sinusoide justo en ese límite puede desaparecer si todas las muestras coinciden con cruces del nivel medio.",
          "Mantén la frecuencia de señal por debajo del límite y considera la respuesta del sistema."
        ]
      },
      "interaction:rtg-2026:m34:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: La rejilla A del laboratorio tiene 16 intervalos iguales en 2 mm. ¿Cuál es su tasa de muestreo por mm?",
        "help": "Reduce a la mitad el tramo de dos milímetros.",
        "feedback": {
          "correct": "Repartir los 16 intervalos en 2 mm da ocho por mm.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "La rejilla A del laboratorio tiene 16 intervalos iguales en 2 mm. ¿Cuál es su tasa de muestreo por mm?",
        "options": {
          "option:rtg-2026:m34:aula-03:i1:a": {
            "label": "12",
            "explanation": "Doce sería el límite de la rejilla tres veces más densa, no la tasa de A."
          },
          "option:rtg-2026:m34:aula-03:i1:b": {
            "label": "8",
            "explanation": "Repartir los 16 intervalos en 2 mm da ocho por mm."
          },
          "option:rtg-2026:m34:aula-03:i1:c": {
            "label": "24",
            "explanation": "Triplicar antes de responder cambia la rejilla de referencia."
          },
          "option:rtg-2026:m34:aula-03:i1:d": {
            "label": "4",
            "explanation": "Al reducir la tasa a la mitad ya pasaste a Nyquist."
          }
        }
      },
      "interaction:rtg-2026:m34:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: La sinusoide desapareció de la pantalla de Duda justo en el límite de Nyquist. ¿Cómo lo explica la posición de la rejilla?",
        "help": "Imagina los puntos sobre la línea media.",
        "feedback": {
          "correct": "El desplazamiento cambia la altura observada sin alterar el paso.",
          "incorrect": "En los cruces de la línea media la onda parece plana."
        },
        "prompt": "La sinusoide desapareció de la pantalla de Duda justo en el límite de Nyquist. ¿Cómo lo explica la posición de la rejilla?",
        "turns": {
          "turn:rtg-2026:m34:aula-03:i2:1": {
            "line": "En el límite, ¿importa la fase?",
            "options": {
              "option:rtg-2026:m34:aula-03:i2:1a": {
                "label": "No, dos puntos siempre muestran la oscilación.",
                "reply": "Podría recoger solo cruces del nivel medio."
              },
              "option:rtg-2026:m34:aula-03:i2:1b": {
                "label": "Sí, puede ocultar la señal.",
                "reply": "Desplazaré la rejilla sin cambiar la frecuencia."
              }
            }
          },
          "turn:rtg-2026:m34:aula-03:i2:2": {
            "line": "Mi rejilla A recoge 10 muestras por mm. ¿Dónde está el límite en ciclos por mm?",
            "options": {
              "option:rtg-2026:m34:aula-03:i2:2a": {
                "label": "5",
                "reply": "Con diez muestras, cinco ciclos por mm ya están en el límite."
              },
              "option:rtg-2026:m34:aula-03:i2:2b": {
                "label": "15",
                "reply": "En B, la mitad de 30 da el límite de 15 ciclos por mm."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m34:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: A recoge 14 muestras por mm y B el triple. ¿Qué tasas y límites corresponden a cada rejilla?",
        "help": "Escribe la tasa de cada rejilla y después su mitad.",
        "feedback": {
          "correct": "Triplicar los puntos también triplicó el límite.",
          "incorrect": "Separa muestras y ciclos en dos columnas."
        },
        "prompt": "A recoge 14 muestras por mm y B el triple. ¿Qué tasas y límites corresponden a cada rejilla?",
        "pairs": {
          "pair:rtg-2026:m34:aula-03:i3:1": {
            "left": "Muestras por mm en A",
            "right": "14"
          },
          "pair:rtg-2026:m34:aula-03:i3:2": {
            "left": "Nyquist de A en ciclos por mm",
            "right": "7"
          },
          "pair:rtg-2026:m34:aula-03:i3:3": {
            "left": "Nyquist de B en ciclos por mm",
            "right": "21"
          },
          "pair:rtg-2026:m34:aula-03:i3:4": {
            "left": "Muestras por mm en B",
            "right": "42"
          }
        }
      },
      "interaction:rtg-2026:m34:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ronda rápida: En el control A registra 16 puntos por mm y B triplica esa densidad. ¿Qué valores aprobarías?",
        "help": "Cambiar la fase no altera el límite calculado.",
        "feedback": {
          "correct": "Ambas rejillas mantienen dos puntos por ciclo en el límite.",
          "incorrect": "El límite de cada rejilla procede de su propia tasa."
        },
        "prompt": "En el control A registra 16 puntos por mm y B triplica esa densidad. ¿Qué valores aprobarías?",
        "statements": {
          "statement:rtg-2026:m34:aula-03:i4:1": {
            "text": "Muestras por mm en A = 16.",
            "explanation": "La rejilla inicial aporta 16 lecturas por milímetro."
          },
          "statement:rtg-2026:m34:aula-03:i4:2": {
            "text": "Nyquist de A en ciclos por mm = 24.",
            "explanation": "El límite de 24 corresponde a B tras el cambio."
          },
          "statement:rtg-2026:m34:aula-03:i4:3": {
            "text": "Nyquist de B en ciclos por mm = 48.",
            "explanation": "Recoger 48 puntos da un límite de solo 24 ciclos por mm."
          },
          "statement:rtg-2026:m34:aula-03:i4:4": {
            "text": "Muestras por mm en B = 48.",
            "explanation": "Las 16 muestras de A pasan a 48 en la rejilla B."
          },
          "statement:rtg-2026:m34:aula-03:i4:5": {
            "text": "Nyquist de A en ciclos por mm = 8.",
            "explanation": "A alcanza su límite con ocho ciclos en cada milímetro."
          },
          "statement:rtg-2026:m34:aula-03:i4:6": {
            "text": "Muestras por mm en A = 8.",
            "explanation": "Ocho cuenta ciclos límite y no las muestras de A."
          }
        }
      },
      "interaction:rtg-2026:m34:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Las fichas de A indican muestras por mm. ¿Cómo las ordenas por límite de Nyquist, empezando por el menor?",
        "help": "La misma fracción de la tasa vale para todas las fichas.",
        "feedback": {
          "correct": "Nyquist de A en ciclos por mm en orden creciente · 4 < 6 < 9 < 12.",
          "incorrect": "La posición inicial cambia la fase, pero no el orden de los límites. La mayor tasa de muestreo da el límite más alto."
        },
        "prompt": "Las fichas de A indican muestras por mm. ¿Cómo las ordenas por límite de Nyquist, empezando por el menor?",
        "items": {
          "item:rtg-2026:m34:aula-03:i5:4": "A = 24",
          "item:rtg-2026:m34:aula-03:i5:1": "A = 8",
          "item:rtg-2026:m34:aula-03:i5:2": "A = 12",
          "item:rtg-2026:m34:aula-03:i5:3": "A = 18"
        }
      },
      "step:rtg-2026:m34:aula-03:fecho": {
        "kind": "presentation",
        "title": "Cerca del límite",
        "body": "Nyquist aporta una referencia numérica. Justo en el límite, mover la rejilla puede cambiar lo que ves aunque el patrón siga igual."
      }
    },
    "activity:rtg-2026:m34:aula-04": {
      "step:rtg-2026:m34:aula-04:abertura": {
        "kind": "presentation",
        "title": "Patrón aparente",
        "body": "Hoy aprenderás a predecir la frecuencia aparente de una sinusoide submuestreada.",
        "dialogue": {
          "setting": "Estación de análisis",
          "lines": [
            {
              "text": "¿Por qué aparecen bandas anchas en un patrón fino?"
            },
            {
              "text": "Observa el plegamiento del tercer panel antes de probar una onda."
            }
          ]
        }
      },
      "step:rtg-2026:m34:aula-04:conceito": {
        "kind": "presentation",
        "title": "Patrón aparente",
        "body": "En el tercer panel de RM, parte del brazo reaparece al lado opuesto porque el campo muestreado es estrecho. Este plegamiento ilustra el aliasing. En el laboratorio estudiamos la ambigüedad con una sinusoide. Si su frecuencia está entre Nyquist y la tasa de muestreo, resta la frecuencia real a la tasa de muestreo para obtener la aparente. Dos ondas distintas pasan por los mismos puntos.",
        "keyPoints": [
          "Por encima de Nyquist, dos frecuencias distintas pueden dar las mismas muestras.",
          "Las muestras por sí solas no distinguen cuál de las dos ondas llegó al detector."
        ]
      },
      "interaction:rtg-2026:m34:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: La rejilla recoge 16 muestras por mm de una onda de 12 ciclos por mm. ¿Qué límite de Nyquist en ciclos por mm se superó?",
        "help": "Usa la tasa de la rejilla sin restar aún la frecuencia de la onda.",
        "feedback": {
          "correct": "La rejilla de 16 puntos por mm tiene un límite de ocho ciclos por mm.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "La rejilla recoge 16 muestras por mm de una onda de 12 ciclos por mm. ¿Qué límite de Nyquist en ciclos por mm se superó?",
        "options": {
          "option:rtg-2026:m34:aula-04:i1:a": {
            "label": "4",
            "explanation": "Cuatro es la frecuencia aparente al restar 12 de 16."
          },
          "option:rtg-2026:m34:aula-04:i1:b": {
            "label": "16",
            "explanation": "Usar la tasa completa duplica el límite de Nyquist."
          },
          "option:rtg-2026:m34:aula-04:i1:c": {
            "label": "8",
            "explanation": "La rejilla de 16 puntos por mm tiene un límite de ocho ciclos por mm."
          },
          "option:rtg-2026:m34:aula-04:i1:d": {
            "label": "12",
            "explanation": "Doce describe el patrón que superó el límite."
          }
        }
      },
      "interaction:rtg-2026:m34:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: La pantalla de Duda muestra menos ciclos que el patrón. ¿Cómo distingues la frecuencia aparente de la original?",
        "help": "Comprueba si otra curva pasa por las mismas muestras.",
        "feedback": {
          "correct": "Las curvas coinciden en los puntos y difieren entre ellos.",
          "incorrect": "La rejilla no registra las crestas que caen en los intervalos."
        },
        "prompt": "La pantalla de Duda muestra menos ciclos que el patrón. ¿Cómo distingues la frecuencia aparente de la original?",
        "turns": {
          "turn:rtg-2026:m34:aula-04:i2:1": {
            "line": "¿La onda lenta demuestra la entrada?",
            "options": {
              "option:rtg-2026:m34:aula-04:i2:1a": {
                "label": "Dos ondas pueden coincidir.",
                "reply": "Superpondré ambas curvas a los puntos recogidos."
              },
              "option:rtg-2026:m34:aula-04:i2:1b": {
                "label": "Solo la onda más lenta pasa por los puntos.",
                "reply": "Puedo trazar otra onda más rápida por los mismos puntos."
              }
            }
          },
          "turn:rtg-2026:m34:aula-04:i2:2": {
            "line": "Recogí 20 puntos por mm de una onda de 15 ciclos por mm. ¿Cuántos ciclos por mm veré?",
            "options": {
              "option:rtg-2026:m34:aula-04:i2:2a": {
                "label": "15",
                "reply": "La entrada de 15 ciclos por mm supera el límite de 10."
              },
              "option:rtg-2026:m34:aula-04:i2:2b": {
                "label": "5",
                "reply": "El patrón observado tiene 20 − 15 = 5 ciclos por mm."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m34:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: La prueba toma 28 muestras por mm de una onda de 21 ciclos por mm. ¿Dónde va cada número en el informe?",
        "help": "Distingue la lectura de pantalla de la especificación del patrón.",
        "feedback": {
          "correct": "La señal de 21 aparece como siete ciclos por mm.",
          "incorrect": "Usa 14 para separar el lado real del aparente en esta prueba."
        },
        "prompt": "La prueba toma 28 muestras por mm de una onda de 21 ciclos por mm. ¿Dónde va cada número en el informe?",
        "pairs": {
          "pair:rtg-2026:m34:aula-04:i3:1": {
            "left": "Nyquist en ciclos por mm",
            "right": "14"
          },
          "pair:rtg-2026:m34:aula-04:i3:2": {
            "left": "Ciclos aparentes por mm",
            "right": "7"
          },
          "pair:rtg-2026:m34:aula-04:i3:3": {
            "left": "Ciclos originales por mm",
            "right": "21"
          },
          "pair:rtg-2026:m34:aula-04:i3:4": {
            "left": "Puntos recogidos por mm",
            "right": "28"
          }
        }
      },
      "interaction:rtg-2026:m34:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: La rejilla lee 32 puntos por mm y el patrón tiene 24 ciclos por mm. ¿Qué registros de la simulación son compatibles?",
        "help": "La onda aparente queda por debajo de Nyquist.",
        "feedback": {
          "correct": "El patrón de 24 aparece ocho ciclos bajo el límite de 16.",
          "incorrect": "Solo la tasa de 32 representa muestras en vez de ciclos."
        },
        "prompt": "La rejilla lee 32 puntos por mm y el patrón tiene 24 ciclos por mm. ¿Qué registros de la simulación son compatibles?",
        "categories": {
          "group:rtg-2026:m34:aula-04:i4:a": "Compatible",
          "group:rtg-2026:m34:aula-04:i4:b": "Discrepante"
        },
        "items": {
          "item:rtg-2026:m34:aula-04:i4:1": "Nyquist en ciclos por mm = 16",
          "item:rtg-2026:m34:aula-04:i4:3": "Ciclos originales por mm = 32",
          "item:rtg-2026:m34:aula-04:i4:2": "Ciclos aparentes por mm = 24",
          "item:rtg-2026:m34:aula-04:i4:4": "Puntos recogidos por mm = 32"
        }
      },
      "interaction:rtg-2026:m34:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Animación explicativa: ¿Cómo pueden dos ondas del simulador pasar por las mismas cuatro muestras?",
        "help": "Observa los cruces y después cuenta las crestas.",
        "feedback": {
          "correct": "Al restar 30 a la tasa de 40 quedan diez ciclos aparentes por mm.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo pueden dos ondas del simulador pasar por las mismas cuatro muestras?",
        "question": "En otro patrón la rejilla lee 40 puntos por mm y la onda tiene 30 ciclos por mm. ¿Cuántos ciclos por mm aparecen?",
        "steps": {
          "frame:rtg-2026:m34:aula-04:i5:1": {
            "caption": "La cinta azul completa tres ciclos antes del muestreo.",
            "description": "Una cinta azul en forma de onda, con tres crestas, pasa bajo cuatro sondas recogidas en una barra. En la base, cuatro monedas numeradas del 1 al 4 están apagadas."
          },
          "frame:rtg-2026:m34:aula-04:i5:2": {
            "caption": "Cada moneda iluminada cuenta una muestra. Las cuatro sondas están equidistantes.",
            "description": "Las cuatro sondas están abajo y tocan la cinta azul en puntos blancos: cresta, subida, valle y bajada. De cada punto baja un hilo hasta una moneda azul, del 1 al 4."
          },
          "frame:rtg-2026:m34:aula-04:i5:3": {
            "caption": "Los tres ciclos se convirtieron en un ciclo aparente. Las cuatro monedas cuentan muestras, no ciclos.",
            "description": "Las sondas están recogidas y la cinta azul, oscurecida. Una onda ámbar más ancha, con una cresta y un valle, pasa por los mismos cuatro puntos blancos, unidos a las monedas azules."
          }
        },
        "options": {
          "option:rtg-2026:m34:aula-04:i5:a": {
            "label": "10",
            "explanation": "Al restar 30 a la tasa de 40 quedan diez ciclos aparentes por mm."
          },
          "option:rtg-2026:m34:aula-04:i5:b": {
            "label": "40",
            "explanation": "Usar 40 confunde la densidad de puntos con la frecuencia de la curva."
          },
          "option:rtg-2026:m34:aula-04:i5:c": {
            "label": "30",
            "explanation": "La onda original de 30 supera los 20 que marcan Nyquist."
          },
          "option:rtg-2026:m34:aula-04:i5:d": {
            "label": "20",
            "explanation": "El 20 queda entre las dos frecuencias que coinciden en las muestras."
          }
        }
      },
      "step:rtg-2026:m34:aula-04:fecho": {
        "kind": "presentation",
        "title": "Patrón aparente",
        "body": "Ahora puedes predecir la frecuencia aparente de una sinusoide submuestreada. Las muestras por sí solas no distinguen cuál de las dos ondas llegó al detector."
      }
    },
    "activity:rtg-2026:m34:aula-05": {
      "step:rtg-2026:m34:aula-05:abertura": {
        "kind": "presentation",
        "title": "Área sensible",
        "body": "Hoy aprenderás a distinguir la abertura sensible del paso entre centros.",
        "dialogue": {
          "setting": "Estación de análisis",
          "lines": [
            {
              "text": "Si se ensancha la ventana, ¿se separan los centros?"
            },
            {
              "text": "Observa cómo se suaviza un borde al integrar una franja mayor."
            }
          ]
        }
      },
      "step:rtg-2026:m34:aula-05:conceito": {
        "kind": "presentation",
        "title": "Área sensible",
        "body": "Imagina ventanas iguales sobre un perfil de líneas. Cada elemento integra señal en su anchura sensible. Ampliar la abertura puede suavizar variaciones finas sin mover los centros. En una dimensión el paso equivale al ancho activo más el espacio hasta la siguiente ventana. Entre dos ventanas consecutivas hay un espacio.",
        "keyPoints": [
          "Cada elemento integra señal en su anchura sensible.",
          "Entre dos ventanas consecutivas hay un espacio."
        ]
      },
      "interaction:rtg-2026:m34:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: El paso del detector es de 16 µm y el espacio mide 4 µm. ¿Cuántos µm quedan activos en cada elemento?",
        "help": "Quita del paso la parte que no integra señal.",
        "feedback": {
          "correct": "Al quitar el espacio quedan 12 µm para integrar señal.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "El paso del detector es de 16 µm y el espacio mide 4 µm. ¿Cuántos µm quedan activos en cada elemento?",
        "options": {
          "option:rtg-2026:m34:aula-05:i1:a": {
            "label": "28",
            "explanation": "Veintiocho incluye dos ventanas y el espacio intermedio."
          },
          "option:rtg-2026:m34:aula-05:i1:b": {
            "label": "16",
            "explanation": "El paso de 16 incluye la parte inactiva del elemento."
          },
          "option:rtg-2026:m34:aula-05:i1:c": {
            "label": "4",
            "explanation": "Los 4 µm quedan fuera del área sensible."
          },
          "option:rtg-2026:m34:aula-05:i1:d": {
            "label": "12",
            "explanation": "Al quitar el espacio quedan 12 µm para integrar señal."
          }
        }
      },
      "interaction:rtg-2026:m34:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda ensanchó la ventana sensible del dibujo. ¿Qué debe medir para saber si cambió el paso?",
        "help": "Localiza el centro de dos aberturas vecinas.",
        "feedback": {
          "correct": "La abertura creció a costa del espacio con los centros fijos.",
          "incorrect": "Para medir el paso busca la misma referencia en elementos consecutivos."
        },
        "prompt": "Duda ensanchó la ventana sensible del dibujo. ¿Qué debe medir para saber si cambió el paso?",
        "turns": {
          "turn:rtg-2026:m34:aula-05:i2:1": {
            "line": "¿Ampliar la ventana cambia el paso?",
            "options": {
              "option:rtg-2026:m34:aula-05:i2:1a": {
                "label": "El paso siempre crece con la abertura.",
                "reply": "La ventana puede ocupar parte del espacio sin mover los centros."
              },
              "option:rtg-2026:m34:aula-05:i2:1b": {
                "label": "Depende de los centros.",
                "reply": "Marcaré los centros antes de mover los bordes."
              }
            }
          },
          "turn:rtg-2026:m34:aula-05:i2:2": {
            "line": "La parte activa mide 15 µm y el espacio 5 µm. ¿Qué paso en µm marco en la regla?",
            "options": {
              "option:rtg-2026:m34:aula-05:i2:2a": {
                "label": "20",
                "reply": "De centro a centro hay 15 + 5 = 20 µm."
              },
              "option:rtg-2026:m34:aula-05:i2:2b": {
                "label": "35",
                "reply": "Dos aberturas y un espacio suman 30 + 5 µm."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m34:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: En el dibujo cada ventana mide 21 µm y el espacio 7 µm. ¿Qué longitud en µm corresponde a cada tramo?",
        "help": "Entre los bordes exteriores hay un solo espacio.",
        "feedback": {
          "correct": "El paso de 28 µm combina una anchura activa y otra inactiva.",
          "incorrect": "Compara la extensión exterior de las dos ventanas con la distancia entre centros."
        },
        "prompt": "En el dibujo cada ventana mide 21 µm y el espacio 7 µm. ¿Qué longitud en µm corresponde a cada tramo?",
        "pairs": {
          "pair:rtg-2026:m34:aula-05:i3:1": {
            "left": "Abertura en µm",
            "right": "21"
          },
          "pair:rtg-2026:m34:aula-05:i3:2": {
            "left": "Paso en µm",
            "right": "28"
          },
          "pair:rtg-2026:m34:aula-05:i3:3": {
            "left": "Extensión de dos ventanas con el espacio en µm",
            "right": "49"
          },
          "pair:rtg-2026:m34:aula-05:i3:4": {
            "left": "Espacio en µm",
            "right": "7"
          }
        }
      },
      "interaction:rtg-2026:m34:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ronda rápida: Para ventanas de 24 µm separadas por 8 µm, ¿qué medidas de Caio concuerdan con la escala?",
        "help": "Medio elemento a cada lado suma una anchura activa.",
        "feedback": {
          "correct": "Los dos bordes exteriores delimitan 56 µm en el dibujo.",
          "incorrect": "Dibuja una ventana, el espacio y otra ventana en secuencia."
        },
        "prompt": "Para ventanas de 24 µm separadas por 8 µm, ¿qué medidas de Caio concuerdan con la escala?",
        "statements": {
          "statement:rtg-2026:m34:aula-05:i4:1": {
            "text": "Abertura en µm = 24.",
            "explanation": "Los 24 µm corresponden a la parte que recoge señal."
          },
          "statement:rtg-2026:m34:aula-05:i4:2": {
            "text": "Paso en µm = 32.",
            "explanation": "El patrón se repite cada 24 más 8 µm."
          },
          "statement:rtg-2026:m34:aula-05:i4:3": {
            "text": "Extensión de dos ventanas con el espacio en µm = 8.",
            "explanation": "El espacio de 8 µm no incluye ninguno de los dos elementos."
          },
          "statement:rtg-2026:m34:aula-05:i4:4": {
            "text": "Espacio en µm = 24.",
            "explanation": "El ancho activo triplica el espacio de 8 µm."
          },
          "statement:rtg-2026:m34:aula-05:i4:5": {
            "text": "Extensión de dos ventanas con el espacio en µm = 56.",
            "explanation": "La distancia total suma 24, más 8, más 24 µm."
          },
          "statement:rtg-2026:m34:aula-05:i4:6": {
            "text": "Abertura en µm = 32.",
            "explanation": "Usar el paso como abertura incluye espacio inactivo del detector."
          }
        }
      },
      "interaction:rtg-2026:m34:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Cada par indica abertura y espacio en µm. ¿Cómo ordenas los detectores por paso creciente?",
        "help": "Un espacio grande puede cambiar el orden de las aberturas.",
        "feedback": {
          "correct": "Paso en µm · 8 < 10 < 12 < 15.",
          "incorrect": "Suma el espacio a la abertura. Una abertura de 9 µm puede tener mayor paso que otra de 11 µm."
        },
        "prompt": "Cada par indica abertura y espacio en µm. ¿Cómo ordenas los detectores por paso creciente?",
        "items": {
          "item:rtg-2026:m34:aula-05:i5:4": "9 · 6",
          "item:rtg-2026:m34:aula-05:i5:2": "6 · 4",
          "item:rtg-2026:m34:aula-05:i5:3": "11 · 1",
          "item:rtg-2026:m34:aula-05:i5:1": "7 · 1"
        }
      },
      "step:rtg-2026:m34:aula-05:fecho": {
        "kind": "presentation",
        "title": "Área sensible",
        "body": "Usa los bordes para medir la abertura y los centros para medir el paso. Una ventana mayor puede suavizar el perfil sin mover la rejilla."
      }
    },
    "activity:rtg-2026:m34:aula-06": {
      "step:rtg-2026:m34:aula-06:abertura": {
        "kind": "presentation",
        "title": "Contraste decreciente",
        "body": "Hoy aprenderás a comparar la modulación conservada en dos frecuencias.",
        "dialogue": {
          "setting": "Estación de análisis",
          "lines": [
            {
              "text": "¿La mitad del contraste implica perder la mitad de los píxeles?"
            },
            {
              "text": "Mantén fija la matriz y compara el contraste en dos bandas de frecuencia."
            }
          ]
        }
      },
      "step:rtg-2026:m34:aula-06:conceito": {
        "kind": "presentation",
        "title": "Contraste decreciente",
        "body": "En un sistema lineal normalizado la función de transferencia de modulación compara la modulación de salida con la de entrada en cada frecuencia. Una respuesta del 60% conserva el 60% y pierde el 40%. Compara respuestas en puntos porcentuales. Un patrón fino puede perder contraste sin cambiar la matriz.",
        "keyPoints": [
          "Una respuesta del 60% conserva el 60% y pierde el 40%.",
          "Un patrón fino puede perder contraste sin cambiar la matriz."
        ]
      },
      "interaction:rtg-2026:m34:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En el laboratorio el patrón fino conservó el 16% y el ancho perdió el 14% de la modulación de entrada. ¿Qué porcentaje conservó el ancho?",
        "help": "La pérdida y la parte conservada suman el 100%.",
        "feedback": {
          "correct": "De un 100% inicial queda un 86% tras perder un 14%.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En el laboratorio el patrón fino conservó el 16% y el ancho perdió el 14% de la modulación de entrada. ¿Qué porcentaje conservó el ancho?",
        "options": {
          "option:rtg-2026:m34:aula-06:i1:a": {
            "label": "86",
            "explanation": "De un 100% inicial queda un 86% tras perder un 14%."
          },
          "option:rtg-2026:m34:aula-06:i1:b": {
            "label": "70",
            "explanation": "La caída entre frecuencias no mide lo que queda en la primera."
          },
          "option:rtg-2026:m34:aula-06:i1:c": {
            "label": "16",
            "explanation": "Dieciséis es la respuesta de las líneas finas de la segunda prueba."
          },
          "option:rtg-2026:m34:aula-06:i1:d": {
            "label": "84",
            "explanation": "Para conservar un 84% haría falta perder un 16%."
          }
        }
      },
      "interaction:rtg-2026:m34:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda quiere expresar la caída de contraste en puntos porcentuales. ¿Qué cálculo corresponde al informe?",
        "help": "Los puntos porcentuales miden una diferencia directa.",
        "feedback": {
          "correct": "La escala permite leer la caída por resta directa.",
          "incorrect": "Dividir las respuestas mediría una fracción de la respuesta inicial."
        },
        "prompt": "Duda quiere expresar la caída de contraste en puntos porcentuales. ¿Qué cálculo corresponde al informe?",
        "turns": {
          "turn:rtg-2026:m34:aula-06:i2:1": {
            "line": "¿Divido las lecturas para hallar la caída en puntos?",
            "options": {
              "option:rtg-2026:m34:aula-06:i2:1a": {
                "label": "Resta los porcentajes.",
                "reply": "Leeré ambas alturas en la misma escala."
              },
              "option:rtg-2026:m34:aula-06:i2:1b": {
                "label": "Divide la respuesta en alta entre la respuesta en baja.",
                "reply": "Esa división daría una razón en vez de una diferencia en puntos."
              }
            }
          },
          "turn:rtg-2026:m34:aula-06:i2:2": {
            "line": "La gráfica bajó del 85% al 17%. ¿Cuántos puntos porcentuales perdió?",
            "options": {
              "option:rtg-2026:m34:aula-06:i2:2a": {
                "label": "17",
                "reply": "El patrón fino aún conserva el 17% de la modulación."
              },
              "option:rtg-2026:m34:aula-06:i2:2b": {
                "label": "68",
                "reply": "Entre frecuencias la caída es de 85 − 17 = 68 puntos."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m34:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: El patrón ancho conserva el 83% y el fino el 19%. ¿Qué lectura de la curva va en cada campo?",
        "help": "Comprueba si el campo pide pérdida o respuesta conservada.",
        "feedback": {
          "correct": "En las líneas finas la parte conservada y la perdida completan la entrada.",
          "incorrect": "La pérdida del 81% en alta difiere de la caída de 64 puntos en la gráfica."
        },
        "prompt": "El patrón ancho conserva el 83% y el fino el 19%. ¿Qué lectura de la curva va en cada campo?",
        "pairs": {
          "pair:rtg-2026:m34:aula-06:i3:1": {
            "left": "Porcentaje conservado en baja",
            "right": "83"
          },
          "pair:rtg-2026:m34:aula-06:i3:2": {
            "left": "Caída en puntos porcentuales",
            "right": "64"
          },
          "pair:rtg-2026:m34:aula-06:i3:3": {
            "left": "Porcentaje conservado en alta",
            "right": "19"
          },
          "pair:rtg-2026:m34:aula-06:i3:4": {
            "left": "Porcentaje perdido en alta",
            "right": "81"
          }
        }
      },
      "interaction:rtg-2026:m34:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ronda rápida: Con respuestas del 82% en baja y del 20% en alta frecuencia, ¿qué cálculos del laboratorio tienen sentido?",
        "help": "Distingue la pérdida en alta de la caída entre frecuencias.",
        "feedback": {
          "correct": "La misma curva informa de la respuesta final y de su variación.",
          "incorrect": "Comprueba si la referencia es la entrada o la primera lectura."
        },
        "prompt": "Con respuestas del 82% en baja y del 20% en alta frecuencia, ¿qué cálculos del laboratorio tienen sentido?",
        "statements": {
          "statement:rtg-2026:m34:aula-06:i4:1": {
            "text": "Porcentaje conservado en baja = 82.",
            "explanation": "La lectura inicial pertenece al patrón de baja frecuencia."
          },
          "statement:rtg-2026:m34:aula-06:i4:2": {
            "text": "Caída en puntos porcentuales = 20.",
            "explanation": "El 20% marca el final, 62 puntos por debajo del inicio."
          },
          "statement:rtg-2026:m34:aula-06:i4:3": {
            "text": "Porcentaje conservado en alta = 80.",
            "explanation": "En franjas finas se perdió el 80% y solo pasó el 20%."
          },
          "statement:rtg-2026:m34:aula-06:i4:4": {
            "text": "Porcentaje perdido en alta = 80.",
            "explanation": "Una quinta parte conservada deja cuatro quintas partes de pérdida."
          },
          "statement:rtg-2026:m34:aula-06:i4:5": {
            "text": "Caída en puntos porcentuales = 62.",
            "explanation": "Resta la altura final de 20 a la inicial de 82."
          },
          "statement:rtg-2026:m34:aula-06:i4:6": {
            "text": "Porcentaje conservado en baja = 62.",
            "explanation": "La diferencia de 62 puntos depende de las dos lecturas."
          }
        }
      },
      "interaction:rtg-2026:m34:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Cada ficha muestra la respuesta en baja y luego en alta. ¿Cómo ordenas las pruebas de menor a mayor caída en puntos porcentuales?",
        "help": "Compara las diferencias dentro de cada par.",
        "feedback": {
          "correct": "Caída en puntos porcentuales · 10 < 20 < 35 < 50.",
          "incorrect": "Resta cada segunda lectura de la primera. El par que empieza en 90% pierde 35 puntos."
        },
        "prompt": "Cada ficha muestra la respuesta en baja y luego en alta. ¿Cómo ordenas las pruebas de menor a mayor caída en puntos porcentuales?",
        "items": {
          "item:rtg-2026:m34:aula-06:i5:2": "60% · 40%",
          "item:rtg-2026:m34:aula-06:i5:3": "90% · 55%",
          "item:rtg-2026:m34:aula-06:i5:4": "70% · 20%",
          "item:rtg-2026:m34:aula-06:i5:1": "85% · 75%"
        }
      },
      "step:rtg-2026:m34:aula-06:fecho": {
        "kind": "presentation",
        "title": "Contraste decreciente",
        "body": "Al informar de una caída, indica la referencia. Comparar con la entrada y comparar dos frecuencias son cálculos distintos."
      }
    },
    "activity:rtg-2026:m34:aula-07": {
      "step:rtg-2026:m34:aula-07:abertura": {
        "kind": "presentation",
        "title": "Ampliación sin datos nuevos",
        "body": "Hoy aprenderás a distinguir píxeles interpolados de muestras adquiridas.",
        "dialogue": {
          "setting": "Estación de análisis",
          "lines": [
            {
              "text": "¿La fila ampliada contiene nuevas mediciones?"
            },
            {
              "text": "Marcaré ambos extremos antes de ampliar."
            }
          ]
        }
      },
      "step:rtg-2026:m34:aula-07:conceito": {
        "kind": "presentation",
        "title": "Ampliación sin datos nuevos",
        "body": "Amplía una fila conservando ambos extremos e insertando dos valores entre vecinos. Hay un intervalo menos que puntos originales. Cada intervalo gana dos valores calculados. Súmalos al recuento original para conocer la longitud mostrada. La interpolación no recupera detalles perdidos en la adquisición.",
        "keyPoints": [
          "Hay un intervalo menos que puntos originales.",
          "La interpolación no recupera detalles perdidos en la adquisición."
        ]
      },
      "interaction:rtg-2026:m34:aula-07:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: La estación ampliará cinco muestras sin prolongar los extremos. ¿Cuántos espacios quedan entre vecinas?",
        "help": "Traza un segmento entre cada par de vecinas.",
        "feedback": {
          "correct": "Empieza en el primer punto y da cuatro saltos para llegar al quinto.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "La estación ampliará cinco muestras sin prolongar los extremos. ¿Cuántos espacios quedan entre vecinas?",
        "options": {
          "option:rtg-2026:m34:aula-07:i1:a": {
            "label": "8",
            "explanation": "Ocho sería el total de inserciones con dos en cada espacio."
          },
          "option:rtg-2026:m34:aula-07:i1:b": {
            "label": "4",
            "explanation": "Empieza en el primer punto y da cuatro saltos para llegar al quinto."
          },
          "option:rtg-2026:m34:aula-07:i1:c": {
            "label": "13",
            "explanation": "Trece ya incluye los originales y los ocho valores calculados."
          },
          "option:rtg-2026:m34:aula-07:i1:d": {
            "label": "5",
            "explanation": "Cinco cuenta las muestras que delimitan los espacios."
          }
        }
      },
      "interaction:rtg-2026:m34:aula-07:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: La fila creció tras la ampliación. ¿Cómo le muestras a Duda qué procede del detector?",
        "help": "Distingue la adquisición de la visualización.",
        "feedback": {
          "correct": "Más posiciones en pantalla no exigen una nueva exposición.",
          "incorrect": "Seis mediciones delimitan cinco intervalos para diez inserciones."
        },
        "prompt": "La fila creció tras la ampliación. ¿Cómo le muestras a Duda qué procede del detector?",
        "turns": {
          "turn:rtg-2026:m34:aula-07:i2:1": {
            "line": "¿La ampliación midió los puntos nuevos?",
            "options": {
              "option:rtg-2026:m34:aula-07:i2:1a": {
                "label": "Cada punto nuevo procede de otra medición.",
                "reply": "La pantalla creció, pero el detector no recogió otra fila."
              },
              "option:rtg-2026:m34:aula-07:i2:1b": {
                "label": "Son valores calculados.",
                "reply": "Buscaré la matriz guardada antes de ampliar."
              }
            }
          },
          "turn:rtg-2026:m34:aula-07:i2:2": {
            "line": "Partí de seis muestras e inserté dos puntos por espacio. ¿Cuántos puntos nuevos calculé?",
            "options": {
              "option:rtg-2026:m34:aula-07:i2:2a": {
                "label": "10",
                "reply": "En cinco intervalos caben cinco pares, diez valores nuevos."
              },
              "option:rtg-2026:m34:aula-07:i2:2b": {
                "label": "16",
                "reply": "La pantalla reúne 6 originales y 10 calculados."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m34:aula-07:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: El laboratorio amplió ocho puntos con dos inserciones por intervalo. ¿Cómo distribuyes los recuentos entre los campos?",
        "help": "La fila final reúne puntos medidos y calculados.",
        "feedback": {
          "correct": "Ocho puntos medidos y catorce calculados ocupan la fila ampliada.",
          "incorrect": "Primero resta una unidad al recuento de puntos para hallar los espacios."
        },
        "prompt": "El laboratorio amplió ocho puntos con dos inserciones por intervalo. ¿Cómo distribuyes los recuentos entre los campos?",
        "pairs": {
          "pair:rtg-2026:m34:aula-07:i3:1": {
            "left": "Intervalos originales",
            "right": "7"
          },
          "pair:rtg-2026:m34:aula-07:i3:2": {
            "left": "Valores interpolados",
            "right": "14"
          },
          "pair:rtg-2026:m34:aula-07:i3:3": {
            "left": "Puntos mostrados",
            "right": "22"
          },
          "pair:rtg-2026:m34:aula-07:i3:4": {
            "left": "Mediciones tras ampliar",
            "right": "8"
          }
        }
      },
      "interaction:rtg-2026:m34:aula-07:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: El detector midió A y D uno junto al otro. La pantalla ampliada muestra A, B, C y D en ese orden. ¿Qué puntos se midieron y cuáles se interpolaron?",
        "help": "Ubica el par que ya existía antes de ampliar.",
        "feedback": {
          "correct": "El detector aportó los extremos A y D. B y C llenan el espacio entre ambos.",
          "incorrect": "La ampliación conservó los dos extremos. Solo hubo que calcular las posiciones interiores."
        },
        "prompt": "El detector midió A y D uno junto al otro. La pantalla ampliada muestra A, B, C y D en ese orden. ¿Qué puntos se midieron y cuáles se interpolaron?",
        "categories": {
          "group:rtg-2026:m34:aula-07:i4:a": "Medido",
          "group:rtg-2026:m34:aula-07:i4:b": "Interpolado"
        },
        "items": {
          "item:rtg-2026:m34:aula-07:i4:2": "Punto B",
          "item:rtg-2026:m34:aula-07:i4:1": "Punto A",
          "item:rtg-2026:m34:aula-07:i4:4": "Punto D",
          "item:rtg-2026:m34:aula-07:i4:3": "Punto C"
        }
      },
      "interaction:rtg-2026:m34:aula-07:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Cada etiqueta indica la longitud inicial de la fila. Si la estación inserta dos puntos por intervalo, ¿cómo ordenas los archivos de menor a mayor cantidad de puntos nuevos?",
        "help": "Cuenta solo las inserciones entre muestras.",
        "feedback": {
          "correct": "Valores interpolados en orden creciente · 8 < 12 < 18 < 24.",
          "incorrect": "Cinco mediciones dejan cuatro espacios y no cinco. Duplica los espacios para contar solo los puntos nuevos."
        },
        "prompt": "Cada etiqueta indica la longitud inicial de la fila. Si la estación inserta dos puntos por intervalo, ¿cómo ordenas los archivos de menor a mayor cantidad de puntos nuevos?",
        "items": {
          "item:rtg-2026:m34:aula-07:i5:4": "13",
          "item:rtg-2026:m34:aula-07:i5:3": "10",
          "item:rtg-2026:m34:aula-07:i5:2": "7",
          "item:rtg-2026:m34:aula-07:i5:1": "5"
        }
      },
      "step:rtg-2026:m34:aula-07:fecho": {
        "kind": "presentation",
        "title": "Ampliación sin datos nuevos",
        "body": "La ampliación ayuda a examinar la fila a mayor escala. Para saber cuánto detalle se midió, vuelve a la matriz de adquisición."
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m34:aula-01:c1": {
      "prompt": "Los centros del detector de reserva distan 1/7 mm. ¿Cuántas muestras por mm representa eso?",
      "options": {
        "option:rtg-2026:m34:aula-01:c1:a": "22",
        "option:rtg-2026:m34:aula-01:c1:b": "7",
        "option:rtg-2026:m34:aula-01:c1:c": "14",
        "option:rtg-2026:m34:aula-01:c1:d": "21"
      },
      "feedback": {
        "correct": "Siete pasos de un séptimo completan exactamente 1 mm.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m34:aula-01:c2": {
      "prompt": "Un barrido de 3 mm empieza y termina en centros con paso de 1/9 mm. ¿Cuántos centros se leyeron?",
      "options": {
        "option:rtg-2026:m34:aula-01:c2:a": "18",
        "option:rtg-2026:m34:aula-01:c2:b": "9",
        "option:rtg-2026:m34:aula-01:c2:c": "28",
        "option:rtg-2026:m34:aula-01:c2:d": "27"
      },
      "feedback": {
        "correct": "A los 27 puntos de llegada añade el centro inicial.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m34:aula-02:c1": {
      "prompt": "Un patrón fino reúne 48 franjas claras y oscuras alternas en 2 mm. ¿Cuántos pares de líneas por mm ofrece?",
      "options": {
        "option:rtg-2026:m34:aula-02:c1:a": "48",
        "option:rtg-2026:m34:aula-02:c1:b": "47",
        "option:rtg-2026:m34:aula-02:c1:c": "12",
        "option:rtg-2026:m34:aula-02:c1:d": "24"
      },
      "feedback": {
        "correct": "Los 24 pares completos ocupan 2 mm, doce en cada uno.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m34:aula-02:c2": {
      "prompt": "En la foto del patrón hay 32 franjas alternas. ¿Cuántos ciclos completos aparecen en todo el recorte?",
      "options": {
        "option:rtg-2026:m34:aula-02:c2:a": "8",
        "option:rtg-2026:m34:aula-02:c2:b": "32",
        "option:rtg-2026:m34:aula-02:c2:c": "31",
        "option:rtg-2026:m34:aula-02:c2:d": "16"
      },
      "feedback": {
        "correct": "Las 16 claras se unen a 16 oscuras para cerrar los ciclos.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m34:aula-03:c1": {
      "prompt": "El detector A lee 16 muestras por mm. ¿A cuántos ciclos por mm alcanza Nyquist?",
      "options": {
        "option:rtg-2026:m34:aula-03:c1:a": "24",
        "option:rtg-2026:m34:aula-03:c1:b": "48",
        "option:rtg-2026:m34:aula-03:c1:c": "16",
        "option:rtg-2026:m34:aula-03:c1:d": "8"
      },
      "feedback": {
        "correct": "La mitad de 16 da ocho ciclos por mm en el límite.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m34:aula-03:c2": {
      "prompt": "La nueva rejilla B triplica las 14 muestras por mm de A. ¿Cuál es el límite de B en ciclos por mm?",
      "options": {
        "option:rtg-2026:m34:aula-03:c2:a": "21",
        "option:rtg-2026:m34:aula-03:c2:b": "14",
        "option:rtg-2026:m34:aula-03:c2:c": "7",
        "option:rtg-2026:m34:aula-03:c2:d": "42"
      },
      "feedback": {
        "correct": "B toma 42 muestras por mm con límite de 21 ciclos por mm.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m34:aula-04:c1": {
      "prompt": "El sistema muestrea 33 ciclos por mm a 44 puntos por mm. ¿Qué frecuencia aparente prevés en ciclos por mm?",
      "options": {
        "option:rtg-2026:m34:aula-04:c1:a": "11",
        "option:rtg-2026:m34:aula-04:c1:b": "22",
        "option:rtg-2026:m34:aula-04:c1:c": "33",
        "option:rtg-2026:m34:aula-04:c1:d": "44"
      },
      "feedback": {
        "correct": "El pliegue lleva 33 a 11, a igual distancia de 22.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m34:aula-04:c2": {
      "prompt": "Con 48 muestras por mm ves 12 ciclos por mm. Si el patrón estaba entre Nyquist y la tasa de muestreo, ¿cuántos ciclos por mm tenía?",
      "options": {
        "option:rtg-2026:m34:aula-04:c2:a": "24",
        "option:rtg-2026:m34:aula-04:c2:b": "36",
        "option:rtg-2026:m34:aula-04:c2:c": "48",
        "option:rtg-2026:m34:aula-04:c2:d": "12"
      },
      "feedback": {
        "correct": "La entrada de 36 deja una diferencia de 12 hasta la tasa de 48.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m34:aula-05:c1": {
      "prompt": "La ficha técnica indica 27 µm de ancho activo y 9 µm de separación. ¿Cuántos µm separan los centros?",
      "options": {
        "option:rtg-2026:m34:aula-05:c1:a": "27",
        "option:rtg-2026:m34:aula-05:c1:b": "36",
        "option:rtg-2026:m34:aula-05:c1:c": "9",
        "option:rtg-2026:m34:aula-05:c1:d": "63"
      },
      "feedback": {
        "correct": "Dos medias ventanas más el espacio suman 27 más 9 µm.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m34:aula-05:c2": {
      "prompt": "Dos aberturas de 24 µm tienen 8 µm entre ellas. ¿Cuántos µm abarcan juntas incluido el espacio?",
      "options": {
        "option:rtg-2026:m34:aula-05:c2:a": "32",
        "option:rtg-2026:m34:aula-05:c2:b": "24",
        "option:rtg-2026:m34:aula-05:c2:c": "56",
        "option:rtg-2026:m34:aula-05:c2:d": "8"
      },
      "feedback": {
        "correct": "Las ventanas ocupan 48 µm y el espacio completa los 56 µm.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m34:aula-06:c1": {
      "prompt": "La curva de Lia pasa del 85% en líneas anchas al 17% en finas. ¿Cuántos puntos porcentuales desciende?",
      "options": {
        "option:rtg-2026:m34:aula-06:c1:a": "83",
        "option:rtg-2026:m34:aula-06:c1:b": "85",
        "option:rtg-2026:m34:aula-06:c1:c": "68",
        "option:rtg-2026:m34:aula-06:c1:d": "17"
      },
      "feedback": {
        "correct": "La distancia vertical entre 85 y 17 es de 68 puntos.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m34:aula-06:c2": {
      "prompt": "La respuesta empieza en el 80% y baja 58 puntos porcentuales. ¿Qué porcentaje queda en alta frecuencia?",
      "options": {
        "option:rtg-2026:m34:aula-06:c2:a": "80",
        "option:rtg-2026:m34:aula-06:c2:b": "58",
        "option:rtg-2026:m34:aula-06:c2:c": "78",
        "option:rtg-2026:m34:aula-06:c2:d": "22"
      },
      "feedback": {
        "correct": "Al quitar 58 puntos de los 80 iniciales queda el 22%.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m34:aula-07:c1": {
      "prompt": "Una fila de 11 muestras gana dos valores entre vecinas. ¿Cuántos valores interpolados añade el monitor?",
      "options": {
        "option:rtg-2026:m34:aula-07:c1:a": "31",
        "option:rtg-2026:m34:aula-07:c1:b": "10",
        "option:rtg-2026:m34:aula-07:c1:c": "11",
        "option:rtg-2026:m34:aula-07:c1:d": "20"
      },
      "feedback": {
        "correct": "Dos puntos nuevos en diez intervalos añaden veinte valores.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m34:aula-07:c2": {
      "prompt": "La pantalla conserva siete puntos originales e inserta dos en cada intervalo. ¿Cuántos puntos se ven en total?",
      "options": {
        "option:rtg-2026:m34:aula-07:c2:a": "19",
        "option:rtg-2026:m34:aula-07:c2:b": "7",
        "option:rtg-2026:m34:aula-07:c2:c": "6",
        "option:rtg-2026:m34:aula-07:c2:d": "12"
      },
      "feedback": {
        "correct": "Los siete puntos originales y las doce inserciones forman 19.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m34:aula-01": {
      "hook": "Dibuja la marca inicial antes de contar los intervalos de cada milímetro.",
      "guided": {
        "prompt": "Dibuja 13 intervalos por mm en la escala de 3 mm. Incluido el cero, ¿cuántas marcas habrá?",
        "options": {
          "option:rtg-2026:m34:aula-01:rg:a": "39",
          "option:rtg-2026:m34:aula-01:rg:b": "13",
          "option:rtg-2026:m34:aula-01:rg:c": "26",
          "option:rtg-2026:m34:aula-01:rg:d": "40"
        },
        "feedback": {
          "correct": "Tres grupos de 13 avances más el origen dan 40 marcas.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "El laboratorio cambió el paso a 1/6 mm. ¿Cuántos avances llevan el sensor de 0 a 2 mm?",
        "options": {
          "option:rtg-2026:m34:aula-01:rt:a": "12",
          "option:rtg-2026:m34:aula-01:rt:b": "18",
          "option:rtg-2026:m34:aula-01:rt:c": "19",
          "option:rtg-2026:m34:aula-01:rt:d": "6"
        },
        "feedback": {
          "correct": "Seis pasos por milímetro completan el trayecto en 12.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m34:aula-02": {
      "hook": "Haz una marca por cada pareja completa de franjas.",
      "guided": {
        "prompt": "En la mesa agrupaste 52 franjas de dos en dos, una clara y otra oscura. ¿Cuántos ciclos formaste?",
        "options": {
          "option:rtg-2026:m34:aula-02:rg:a": "26",
          "option:rtg-2026:m34:aula-02:rg:b": "51",
          "option:rtg-2026:m34:aula-02:rg:c": "13",
          "option:rtg-2026:m34:aula-02:rg:d": "52"
        },
        "feedback": {
          "correct": "Cada pareja usa dos de las 52 franjas disponibles.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "La ficha de un patrón nuevo indica 6 pares por mm. ¿Cuántas franjas individuales hay a lo largo de 2 mm?",
        "options": {
          "option:rtg-2026:m34:aula-02:rt:a": "12",
          "option:rtg-2026:m34:aula-02:rt:b": "24",
          "option:rtg-2026:m34:aula-02:rt:c": "6",
          "option:rtg-2026:m34:aula-02:rt:d": "23"
        },
        "feedback": {
          "correct": "Cada uno de los doce ciclos aporta dos franjas.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m34:aula-03": {
      "hook": "Calcula la nueva densidad antes de aplicar el factor de un medio.",
      "guided": {
        "prompt": "Caio triplicó la tasa de 26 muestras por mm. Al dividir la nueva tasa entre dos, ¿qué límite obtuvo en ciclos por mm?",
        "options": {
          "option:rtg-2026:m34:aula-03:rg:a": "78",
          "option:rtg-2026:m34:aula-03:rg:b": "39",
          "option:rtg-2026:m34:aula-03:rg:c": "13",
          "option:rtg-2026:m34:aula-03:rg:d": "26"
        },
        "feedback": {
          "correct": "El nuevo límite usa la mitad de las 78 muestras por mm.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "El nuevo detector triplica la densidad inicial de 12 muestras por mm. ¿Cuántas muestras por mm registra?",
        "options": {
          "option:rtg-2026:m34:aula-03:rt:a": "18",
          "option:rtg-2026:m34:aula-03:rt:b": "6",
          "option:rtg-2026:m34:aula-03:rt:c": "36",
          "option:rtg-2026:m34:aula-03:rt:d": "12"
        },
        "feedback": {
          "correct": "Tres grupos de doce puntos pasan a ocupar cada mm.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m34:aula-04": {
      "hook": "La mitad de 52 sitúa el pliegue en 26 ciclos por mm. En esa banda resta la frecuencia real a la de muestreo.",
      "guided": {
        "prompt": "En el primer pliegue la rejilla lee 52 puntos por mm y vemos 13 ciclos por mm. Al restar la frecuencia aparente a la tasa, ¿cuántos ciclos por mm recuperamos?",
        "options": {
          "option:rtg-2026:m34:aula-04:rg:a": "52",
          "option:rtg-2026:m34:aula-04:rg:b": "26",
          "option:rtg-2026:m34:aula-04:rg:c": "39",
          "option:rtg-2026:m34:aula-04:rg:d": "13"
        },
        "feedback": {
          "correct": "Restar 13 de 52 recupera los 39 ciclos por mm del patrón.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Una sinusoide de 18 ciclos por mm parece tener 6 tras el primer pliegue. ¿Cuántas muestras por mm recogió la rejilla?",
        "options": {
          "option:rtg-2026:m34:aula-04:rt:a": "18",
          "option:rtg-2026:m34:aula-04:rt:b": "12",
          "option:rtg-2026:m34:aula-04:rt:c": "6",
          "option:rtg-2026:m34:aula-04:rt:d": "24"
        },
        "feedback": {
          "correct": "La rejilla debe cumplir que 24 menos 18 da 6.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m34:aula-05": {
      "hook": "Recorre las dos aberturas de extremo a extremo y cuenta el espacio una sola vez.",
      "guided": {
        "prompt": "Caio sumó dos ventanas de 39 µm. Al incluir los 13 µm entre ellas, ¿qué longitud total en µm obtiene?",
        "options": {
          "option:rtg-2026:m34:aula-05:rg:a": "13",
          "option:rtg-2026:m34:aula-05:rg:b": "39",
          "option:rtg-2026:m34:aula-05:rg:c": "52",
          "option:rtg-2026:m34:aula-05:rg:d": "91"
        },
        "feedback": {
          "correct": "Sumar 13 a los 78 de ambas aberturas completa 91 µm.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En el nuevo detector el paso mide 24 µm y la región activa ocupa 18 µm. ¿Cuántos µm quedan para el espacio?",
        "options": {
          "option:rtg-2026:m34:aula-05:rt:a": "6",
          "option:rtg-2026:m34:aula-05:rt:b": "42",
          "option:rtg-2026:m34:aula-05:rt:c": "24",
          "option:rtg-2026:m34:aula-05:rt:d": "18"
        },
        "feedback": {
          "correct": "La diferencia de 6 µm separa dos regiones sensibles.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m34:aula-06": {
      "hook": "Imagina la entrada como una barra del 100% y retira la parte perdida.",
      "guided": {
        "prompt": "La ficha indica una pérdida del 75% en líneas finas. ¿Qué porcentaje completa el 100% y representa la parte conservada?",
        "options": {
          "option:rtg-2026:m34:aula-06:rg:a": "25",
          "option:rtg-2026:m34:aula-06:rg:b": "75",
          "option:rtg-2026:m34:aula-06:rg:c": "52",
          "option:rtg-2026:m34:aula-06:rg:d": "77"
        },
        "feedback": {
          "correct": "Perder tres cuartos deja un cuarto de la modulación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "El detector conserva el 84% en el patrón ancho y el 18% en el fino. ¿Qué porcentaje perdió en el fino respecto a la entrada?",
        "options": {
          "option:rtg-2026:m34:aula-06:rt:a": "84",
          "option:rtg-2026:m34:aula-06:rt:b": "82",
          "option:rtg-2026:m34:aula-06:rt:c": "18",
          "option:rtg-2026:m34:aula-06:rt:d": "66"
        },
        "feedback": {
          "correct": "La entrada representa el 100% y solo queda el 18% en líneas finas.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m34:aula-07": {
      "hook": "Conserva los puntos que ya estaban en la fila y después suma las inserciones.",
      "guided": {
        "prompt": "Caio contó 14 muestras y marcó dos inserciones en cada uno de los 13 espacios. ¿Cuál es la longitud final de la fila?",
        "options": {
          "option:rtg-2026:m34:aula-07:rg:a": "14",
          "option:rtg-2026:m34:aula-07:rg:b": "40",
          "option:rtg-2026:m34:aula-07:rg:c": "26",
          "option:rtg-2026:m34:aula-07:rg:d": "13"
        },
        "feedback": {
          "correct": "Añade los 26 puntos calculados a los 14 ya medidos.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "La estación muestra 19 puntos tras insertar dos por intervalo entre siete muestras. ¿Cuántas mediciones reales sustentan la imagen?",
        "options": {
          "option:rtg-2026:m34:aula-07:rt:a": "19",
          "option:rtg-2026:m34:aula-07:rt:b": "6",
          "option:rtg-2026:m34:aula-07:rt:c": "7",
          "option:rtg-2026:m34:aula-07:rt:d": "12"
        },
        "feedback": {
          "correct": "Las siete mediciones proceden de la adquisición y no cambian.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
