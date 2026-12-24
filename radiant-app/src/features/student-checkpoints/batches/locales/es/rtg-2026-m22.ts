// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M22_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m22",
  "unitId": "unit:rtg-2026:m22",
  "contentVersion": "rtg-2026-m22-v1",
  "locale": "es",
  "materialSha256": "001ea5fca80e5c6ca10f25dd142dc2fa236dd9c9455b3a20beb60009e0c336b4",
  "presentation": {
    "title": "Procesamiento, visualización e informática de la imagen",
    "description": "Qué hace el sistema antes de mostrar una imagen, cómo la exhibe el monitor y cómo viajan los estudios, incluidas copias y caídas del sistema, dentro de tu rol: observar, informar y seguir el procedimiento.",
    "unitTitle": "Procesamiento, visualización e informática de la imagen",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Procesamiento, visualización e informática de la imagen."
    }
  },
  "activities": {
    "activity:rtg-2026:m22:aula-01": {
      "step:rtg-2026:m22:aula-01:abertura": {
        "kind": "presentation",
        "title": "Histograma y curva de presentación",
        "body": "Hoy aprenderás a explicar cómo el sistema encuentra el rango de interés y qué ocurre cuando interpreta mal el campo.",
        "dialogue": {
          "setting": "Laboratorio de imagen digital",
          "lines": [
            {
              "text": "La imagen del simulador salió oscura, aunque Caio dice que la exposición estuvo bien. ¿Cómo puede verse oscura si llegó suficiente señal al detector?"
            },
            {
              "text": "Porque, antes de mostrar nada, el sistema decide qué valores representan la anatomía. Si elige mal ese rango, la pantalla la muestra mal."
            },
            {
              "text": "Miremos el gráfico que usa el sistema para decidir. ¿Qué crees que cuenta?"
            }
          ]
        }
      },
      "step:rtg-2026:m22:aula-01:conceito": {
        "kind": "presentation",
        "title": "El sistema busca el rango de la anatomía",
        "body": "Un histograma cuenta píxeles por valor: la altura indica cuántos hay y el eje horizontal muestra el valor. Aquí, el valor sube con la exposición. A la izquierda está el pico de la zona colimada, casi sin señal. Al centro queda el grupo ancho de la anatomía: el rango de interés. A la derecha está el pico de radiación directa fuera del cuerpo. Una curva en S convierte ese rango en brillo. Un campo o región erróneos pueden desplazarlo.",
        "keyPoints": [
          "Rango de interés: valores de la anatomía, sin la zona colimada ni la radiación directa.",
          "El sentido del valor depende del sistema: si baja con la exposición, los extremos se invierten.",
          "Imagen extraña: describe el campo y el aspecto, y avisa al equipo."
        ]
      },
      "interaction:rtg-2026:m22:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En M05.04, una tabla de consulta (LUT) convierte valores de píxel en brillo en pantalla. ¿Qué recibe esa tabla como entrada?",
        "help": "Piensa en qué almacena realmente la imagen en cada píxel.",
        "feedback": {
          "correct": "Exacto: la tabla de consulta toma cada valor de píxel y entrega un nivel de brillo para la pantalla.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En M05.04, una tabla de consulta (LUT) convierte valores de píxel en brillo en pantalla. ¿Qué recibe esa tabla como entrada?",
        "options": {
          "option:rtg-2026:m22:aula-01:i1:a": {
            "label": "El nombre del protocolo anatómico elegido",
            "explanation": "El protocolo orienta el procesamiento, pero la tabla de consulta convierte valores de píxel en brillo."
          },
          "option:rtg-2026:m22:aula-01:i1:b": {
            "label": "Los valores de píxel de la imagen",
            "explanation": "Exacto: la tabla de consulta toma cada valor de píxel y entrega un nivel de brillo para la pantalla."
          },
          "option:rtg-2026:m22:aula-01:i1:c": {
            "label": "La dosis de radiación que recibió el paciente",
            "explanation": "La tabla de consulta no conoce la dosis del paciente; trabaja directamente con los valores de píxel."
          },
          "option:rtg-2026:m22:aula-01:i1:d": {
            "label": "El tamaño del campo de visión (FOV) en centímetros",
            "explanation": "El campo de visión influye en el tamaño del píxel, no es la entrada que la tabla convierte."
          }
        }
      },
      "interaction:rtg-2026:m22:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Rotula las partes del histograma y la curva tocando una etiqueta y su punto. En este esquema, el valor del píxel sube con la exposición.",
        "help": "En este gráfico, el valor sube con la exposición: poca señal en un extremo y mucha en el otro.",
        "feedback": {
          "correct": "Muy bien: dos picos extremos sin anatomía, el grupo central y la curva que lo convierte en brillo.",
          "incorrect": "Al menos una etiqueta está mal ubicada: recuerda que el extremo de poca señal es la zona colimada y el de mucha señal es la radiación directa."
        },
        "prompt": "Rotula las partes del histograma y la curva tocando una etiqueta y su punto. En este esquema, el valor del píxel sube con la exposición.",
        "points": {
          "point:rtg-2026:m22:aula-01:i2:1": "barra estrecha en el extremo izquierdo del eje",
          "point:rtg-2026:m22:aula-01:i2:2": "grupo ancho de barras en el centro del eje",
          "point:rtg-2026:m22:aula-01:i2:3": "barra estrecha en el extremo derecho del eje",
          "point:rtg-2026:m22:aula-01:i2:4": "extremo derecho del corchete azul en la parte superior",
          "point:rtg-2026:m22:aula-01:i2:5": "línea en S en el gráfico derecho, cerca del tramo alto"
        },
        "labels": {
          "label:rtg-2026:m22:aula-01:i2:2": "Anatomía",
          "label:rtg-2026:m22:aula-01:i2:4": "Valores de interés",
          "label:rtg-2026:m22:aula-01:i2:1": "Zona colimada",
          "label:rtg-2026:m22:aula-01:i2:6": "Dosis del paciente",
          "label:rtg-2026:m22:aula-01:i2:5": "Curva de conversión",
          "label:rtg-2026:m22:aula-01:i2:3": "Radiación directa"
        }
      },
      "interaction:rtg-2026:m22:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre cómo procesa el histograma el sistema.",
        "help": "Pregúntate por cada frase: ¿cambia el grupo de valores que el sistema trata como anatomía?",
        "feedback": {
          "correct": "Relacionaste directamente la colimación y la región elegida con el rango que encuentra el sistema.",
          "incorrect": "Relee el concepto: el rango depende del campo y de la región elegida, y conserva solo la anatomía."
        },
        "prompt": "Evalúa cada afirmación sobre cómo procesa el histograma el sistema.",
        "statements": {
          "statement:rtg-2026:m22:aula-01:i3:1": {
            "text": "Una colimación deficiente puede hacer que el sistema elija mal el rango de interés.",
            "explanation": "Verdadero: un campo muy cerrado, muy abierto o descentrado causa errores frecuentes en el análisis del histograma."
          },
          "statement:rtg-2026:m22:aula-01:i3:2": {
            "text": "Con un rango equivocado, la imagen puede verse oscura o clara pese a buena exposición.",
            "explanation": "Verdadero: la exposición del detector puede ser adecuada mientras la conversión a brillo sale mal."
          },
          "statement:rtg-2026:m22:aula-01:i3:3": {
            "text": "La radiación directa fuera del cuerpo pertenece al rango de interés.",
            "explanation": "Falso: el rango de interés cubre solo la anatomía, excluyendo la zona colimada y la radiación directa."
          },
          "statement:rtg-2026:m22:aula-01:i3:4": {
            "text": "La región anatómica elegida en el equipo no afecta el rango que encuentra el sistema.",
            "explanation": "Falso: elegir una región anatómica equivocada es una causa conocida de error en el rango de interés."
          }
        }
      },
      "interaction:rtg-2026:m22:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: Marca todas las situaciones que pueden hacer que el sistema interprete mal el rango de interés.",
        "help": "Una causa válida debe cambiar los valores de píxel analizados, no solo cómo los muestra la pantalla.",
        "feedback": {
          "correct": "Marcaste lo que altera los valores analizados y dejaste fuera lo que no los cambia.",
          "incorrect": "Relee el concepto: los errores vienen de lo que entra al histograma, como campo, región y exposiciones, no de la pantalla."
        },
        "prompt": "Marca todas las situaciones que pueden hacer que el sistema interprete mal el rango de interés.",
        "options": {
          "option:rtg-2026:m22:aula-01:i4:a": {
            "label": "Campo colimado descentrado respecto a la región",
            "explanation": "Un campo colimado descentrado es una causa clásica de error en el rango de interés."
          },
          "option:rtg-2026:m22:aula-01:i4:b": {
            "label": "Una ventana más estrecha en la estación de visualización",
            "explanation": "La ventana actúa después, en la visualización; no cambia el rango que eligió el sistema."
          },
          "option:rtg-2026:m22:aula-01:i4:c": {
            "label": "Región anatómica equivocada elegida en el equipo",
            "explanation": "El sistema se apoya en la región seleccionada para analizar el histograma: región errónea, rango erróneo."
          },
          "option:rtg-2026:m22:aula-01:i4:d": {
            "label": "Dos exposiciones registradas en la misma placa de imagen",
            "explanation": "Una doble exposición mezcla valores de píxel en una misma placa y puede confundir el análisis."
          },
          "option:rtg-2026:m22:aula-01:i4:e": {
            "label": "Un nombre de paciente muy largo ingresado en el registro",
            "explanation": "El texto del registro nunca entra en el histograma de valores de píxel de la imagen."
          }
        }
      },
      "interaction:rtg-2026:m22:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Un equipo de otro fabricante hace que el valor del píxel baje cuando sube la exposición. ¿En qué extremo de su histograma queda el pico de radiación directa?",
        "help": "Invierte el sentido: lo que antes era el extremo de mayor señal ahora recibe el valor numérico menor.",
        "feedback": {
          "correct": "Exacto: si el valor del píxel baja al subir la exposición, la radiación máxima cae en el valor más bajo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Un equipo de otro fabricante hace que el valor del píxel baje cuando sube la exposición. ¿En qué extremo de su histograma queda el pico de radiación directa?",
        "options": {
          "option:rtg-2026:m22:aula-01:i5:a": {
            "label": "En el extremo de valores altos",
            "explanation": "En ese sistema invertido, el extremo de valores altos corresponde a la zona colimada, casi sin señal."
          },
          "option:rtg-2026:m22:aula-01:i5:b": {
            "label": "En el centro, dentro del grupo de anatomía",
            "explanation": "La radiación directa siempre aparece en un pico extremo, fuera del grupo de la anatomía."
          },
          "option:rtg-2026:m22:aula-01:i5:c": {
            "label": "En ninguno, porque no aparece en el gráfico",
            "explanation": "La radiación directa llega al detector y aparece en el histograma como un pico estrecho."
          },
          "option:rtg-2026:m22:aula-01:i5:d": {
            "label": "En el extremo de valores bajos",
            "explanation": "Exacto: si el valor del píxel baja al subir la exposición, la radiación máxima cae en el valor más bajo."
          }
        }
      },
      "step:rtg-2026:m22:aula-01:fecho": {
        "kind": "presentation",
        "title": "Ya entiendes qué eligió el sistema",
        "body": "Ahora puedes explicar cómo el sistema ubica el rango de interés en el histograma y por qué un campo o región equivocados dejan la imagen muy oscura o muy clara. Si una imagen se ve extraña, la describes y llamas al equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "Describir con claridad el campo y el aspecto de la imagen ayuda muchísimo a quien va a investigar."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m22:aula-02": {
      "step:rtg-2026:m22:aula-02:abertura": {
        "kind": "presentation",
        "title": "Realce de bordes y suavizado",
        "body": "Hoy aprenderás a distinguir el realce de bordes del suavizado y a indicar la contrapartida de cada uno.",
        "dialogue": {
          "setting": "Laboratorio de imagen digital",
          "lines": [
            {
              "text": "Apliqué un filtro a la imagen del simulador y el hueso quedó muy nítido, pero el fondo se volvió granulado. ¿Arruiné algo?"
            },
            {
              "text": "No la arruinaste; hiciste un intercambio. Todo filtro de imagen tiene un costo."
            },
            {
              "text": "Mira el mismo escalón de borde con tres tratamientos. ¿Qué cambia en cada perfil?"
            }
          ]
        }
      },
      "step:rtg-2026:m22:aula-02:conceito": {
        "kind": "presentation",
        "title": "Cada filtro tiene un costo",
        "body": "La figura muestra el mismo borde en tres perfiles. Eje horizontal: posición en el borde; eje vertical: valor del píxel. Arriba está el original, con una transición corta. En medio está el realce de bordes, que exagera el salto en el límite: los contornos se ven más nítidos, pero el ruido resalta más. Abajo está el suavizado, que ensancha la transición: baja el aspecto granulado, pero los detalles finos vecinos se funden. El protocolo del servicio define cuánto filtro aplicar.",
        "keyPoints": [
          "Realce de bordes: contornos más marcados, ruido más visible.",
          "Suavizado: fondo más liso, detalles finos se funden entre sí.",
          "La intensidad del filtro sigue el protocolo del servicio."
        ]
      },
      "interaction:rtg-2026:m22:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En M05.03 viste que la borrosidad reduce la nitidez. En un borde, ¿cómo se manifiesta esa pérdida de nitidez?",
        "help": "Imagina tu mirada cruzando el borde del lado claro al lado oscuro.",
        "feedback": {
          "correct": "Exacto: un borde nítido cambia de claro a oscuro en poco espacio; uno borroso se extiende.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En M05.03 viste que la borrosidad reduce la nitidez. En un borde, ¿cómo se manifiesta esa pérdida de nitidez?",
        "options": {
          "option:rtg-2026:m22:aula-02:i1:a": {
            "label": "El borde se ve más brillante que el fondo circundante",
            "explanation": "Más brillo no equivale a menos nitidez; lo que cambia es el ancho de la transición."
          },
          "option:rtg-2026:m22:aula-02:i1:b": {
            "label": "El fondo alrededor del borde se ve mucho más granulado",
            "explanation": "El aspecto granulado es ruido, otro factor de calidad visto en M05.03."
          },
          "option:rtg-2026:m22:aula-02:i1:c": {
            "label": "La transición de claro a oscuro se extiende más",
            "explanation": "Exacto: un borde nítido cambia de claro a oscuro en poco espacio; uno borroso se extiende."
          },
          "option:rtg-2026:m22:aula-02:i1:d": {
            "label": "El borde desaparece por completo al subir el contraste",
            "explanation": "Subir el contraste no borra un borde ni mide la nitidez."
          }
        }
      },
      "interaction:rtg-2026:m22:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada efecto visual según el filtro que lo produce.",
        "help": "Un filtro acentúa los bordes; el otro promedia valores entre píxeles vecinos.",
        "feedback": {
          "correct": "Separaste con claridad lo que marca contornos de lo que suaviza la imagen.",
          "incorrect": "Pregúntate por cada efecto: ¿marca más el borde o ensancha la transición y alisa el fondo?"
        },
        "prompt": "Clasifica cada efecto visual según el filtro que lo produce.",
        "categories": {
          "group:rtg-2026:m22:aula-02:i2:a": "Realce de bordes",
          "group:rtg-2026:m22:aula-02:i2:b": "Suavizado"
        },
        "items": {
          "item:rtg-2026:m22:aula-02:i2:5": "Exagera los saltos de tono justo en el límite",
          "item:rtg-2026:m22:aula-02:i2:1": "Hace que los contornos óseos se vean más nítidos",
          "item:rtg-2026:m22:aula-02:i2:4": "Funde dos líneas finas vecinas en una sola",
          "item:rtg-2026:m22:aula-02:i2:2": "Reduce la textura granulada en el fondo",
          "item:rtg-2026:m22:aula-02:i2:6": "Ensancha la transición entre claro y oscuro",
          "item:rtg-2026:m22:aula-02:i2:3": "Hace que el moteado del fondo resalte más"
        }
      },
      "interaction:rtg-2026:m22:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada filtro o ajuste con lo que produce.",
        "help": "Un filtro realza y el otro suaviza, y cada uno deja una contrapartida clara.",
        "feedback": {
          "correct": "Asociaste cada filtro con su costo, el original con una transición corta y la intensidad con el protocolo.",
          "incorrect": "Relee el concepto: cada filtro intercambia una ventaja por un costo, y el protocolo fija la intensidad."
        },
        "prompt": "Relaciona cada filtro o ajuste con lo que produce.",
        "pairs": {
          "pair:rtg-2026:m22:aula-02:i3:1": {
            "left": "Realce de bordes intenso",
            "right": "Contornos marcados con fondo más granulado"
          },
          "pair:rtg-2026:m22:aula-02:i3:2": {
            "left": "Suavizado intenso",
            "right": "Fondo liso con detalles finos fundidos"
          },
          "pair:rtg-2026:m22:aula-02:i3:3": {
            "left": "Perfil original de la figura",
            "right": "Transición corta sin exagerar el borde"
          },
          "pair:rtg-2026:m22:aula-02:i3:4": {
            "left": "Cuánto aplicar de cada filtro",
            "right": "Sigue el protocolo definido por el servicio"
          }
        }
      },
      "interaction:rtg-2026:m22:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué debe hacer Duda ahora?",
        "help": "El filtro ocultó el detalle fino; el protocolo del servicio fija el ajuste correcto.",
        "feedback": {
          "correct": "Exacto: informa lo ocurrido y deja la elección del filtro al protocolo del servicio.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué debe hacer Duda ahora?",
        "context": "En simulación, Duda aplica un suavizado intenso a una imagen granulada de un objeto de prueba. El fondo se ve limpio y liso, pero un alambre fino de prueba, antes muy visible, casi desaparece.",
        "options": {
          "option:rtg-2026:m22:aula-02:i4:a": {
            "label": "Describir el efecto y preguntar a Caio qué protocolo aplica",
            "explanation": "Exacto: informa lo ocurrido y deja la elección del filtro al protocolo del servicio."
          },
          "option:rtg-2026:m22:aula-02:i4:b": {
            "label": "Subir el realce de bordes hasta que el alambre vuelva a verse",
            "explanation": "El realce puede recuperar el alambre, pero aumenta el ruido, y elegir filtros no le corresponde."
          },
          "option:rtg-2026:m22:aula-02:i4:c": {
            "label": "Enviar la imagen suavizada porque el fondo se ve muy limpio",
            "explanation": "Enviar la imagen sin informar deja pasar la pérdida de un detalle fino."
          },
          "option:rtg-2026:m22:aula-02:i4:d": {
            "label": "Repetir la exposición con mayor técnica para compensarlo",
            "explanation": "El alambre desapareció por el filtro, no por la exposición; repetir suma radiación sin motivo."
          }
        }
      },
      "interaction:rtg-2026:m22:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: La misma adquisición se procesó de dos maneras. Evalúa cada afirmación.",
        "help": "Pregúntate por cada frase: ¿describe el realce de bordes, el suavizado o la norma del servicio?",
        "feedback": {
          "correct": "Separaste qué gana cada filtro, qué cuesta y quién fija su intensidad.",
          "incorrect": "Relee el concepto: el realce acentúa bordes y ruido, el suavizado alisa y funde detalles, y el protocolo fija cuánto aplicar."
        },
        "prompt": "La misma adquisición se procesó de dos maneras. Evalúa cada afirmación.",
        "statements": {
          "statement:rtg-2026:m22:aula-02:i5:1": {
            "text": "Con realce de bordes, el alambre se ve más nítido y el fondo más granulado.",
            "explanation": "Verdadero: el realce de bordes marca contornos y también hace más visible el ruido de fondo."
          },
          "statement:rtg-2026:m22:aula-02:i5:2": {
            "text": "Con suavizado, el fondo se ve más limpio y líneas finas pueden fundirse.",
            "explanation": "Verdadero: el suavizado reduce el aspecto granulado a costa de la nitidez en detalles finos."
          },
          "statement:rtg-2026:m22:aula-02:i5:3": {
            "text": "Con suavizado intenso, el granulado del fondo resalta mucho más que antes.",
            "explanation": "Falso: el suavizado reduce el granulado; el filtro que hace resaltar el ruido es el realce de bordes."
          },
          "statement:rtg-2026:m22:aula-02:i5:4": {
            "text": "Cuánto aplicar de cada filtro sigue el protocolo del servicio.",
            "explanation": "Verdadero: la intensidad del filtro proviene del protocolo, y tú informas el efecto visual que observas."
          }
        }
      },
      "step:rtg-2026:m22:aula-02:fecho": {
        "kind": "presentation",
        "title": "Ya detectas la contrapartida del filtro",
        "body": "Ahora puedes explicar qué hacen el realce de bordes y el suavizado en una imagen y qué cuesta cada uno. Tú informas el efecto visual que ves, mientras el protocolo del servicio define cuánto aplicar.",
        "dialogue": {
          "lines": [
            {
              "text": "Ningún filtro es gratis: revisa siempre qué ganaste y qué cediste."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m22:aula-03": {
      "step:rtg-2026:m22:aula-03:abertura": {
        "kind": "presentation",
        "title": "El monitor de visualización",
        "body": "Hoy aprenderás a inspeccionar un patrón de prueba en el monitor y a reconocer la luz ambiental y los reflejos como problemas.",
        "dialogue": {
          "setting": "Sala de visualización",
          "lines": [
            {
              "text": "El archivo de la imagen está bien, pero en esta estación de visualización se ve lavado y plano. ¿Cambió el archivo?"
            },
            {
              "text": "El archivo no cambió. Lo que cambia es lo que el monitor puede mostrar. Por eso revisamos el monitor primero."
            },
            {
              "text": "Hay un patrón de prueba diseñado justo para esto. ¿Qué crees que debe mostrar?"
            }
          ]
        }
      },
      "step:rtg-2026:m22:aula-03:conceito": {
        "kind": "presentation",
        "title": "Inspeccionar el patrón e informar",
        "body": "Los servicios revisan los monitores con un patrón de prueba. Los escalones de gris, del negro al blanco, deben distinguirse entre sí, sobre todo en los extremos oscuro y claro. Los cuadrados con un recuadro interior de bajo contraste muestran si el monitor revela diferencias sutiles, y los pares de líneas finas comprueban la nitidez. La luz ambiental se suma a la luz de la pantalla y lava los tonos oscuros; los reflejos producen el mismo efecto. Tu rol es observar e informar. La calibración del monitor corresponde a quien designe el servicio.",
        "keyPoints": [
          "Escalones distintos, recuadro interior visible y pares de líneas separados.",
          "La luz ambiental y los reflejos ocultan los tonos oscuros.",
          "Tu rol es observar e informar, no calibrar."
        ]
      },
      "interaction:rtg-2026:m22:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En M05.04, la ventana cambia la visualización sin alterar los valores guardados. Si un monitor no distingue tonos de gris vecinos, ¿qué pasa con los datos guardados?",
        "help": "Piensa dónde viven realmente los valores de píxel: ¿en el archivo o en el cristal?",
        "feedback": {
          "correct": "Exacto: el monitor limita lo que ves, mientras el archivo conserva los valores originales.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En M05.04, la ventana cambia la visualización sin alterar los valores guardados. Si un monitor no distingue tonos de gris vecinos, ¿qué pasa con los datos guardados?",
        "options": {
          "option:rtg-2026:m22:aula-03:i1:a": {
            "label": "Los valores de píxel guardados cambian para igualar los tonos",
            "explanation": "Un monitor nunca reescribe el archivo de imagen; solo muestra lo que recibe."
          },
          "option:rtg-2026:m22:aula-03:i1:b": {
            "label": "Siguen intactos en el archivo; solo empeora la visualización",
            "explanation": "Exacto: el monitor limita lo que ves, mientras el archivo conserva los valores originales."
          },
          "option:rtg-2026:m22:aula-03:i1:c": {
            "label": "El archivo de imágenes borra los tonos que no puede mostrar",
            "explanation": "El archivo guarda los valores de píxel sin consultar qué puede mostrar un monitor concreto."
          },
          "option:rtg-2026:m22:aula-03:i1:d": {
            "label": "La dosis del paciente sube sola para compensar la pantalla",
            "explanation": "El monitor no tiene relación con la dosis, que ocurrió durante la adquisición."
          }
        }
      },
      "interaction:rtg-2026:m22:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: Toca la parte del patrón de prueba que comprueba si cada tono de gris se distingue de su vecino, del negro al blanco.",
        "help": "Busca la secuencia de cuadros que avanza del más oscuro al más claro.",
        "feedback": {
          "correct": "Muy bien: cada escalón debe distinguirse de su vecino, sobre todo cerca del negro y del blanco.",
          "incorrect": "Esa zona evalúa otra cosa: busca la fila de tonos que va del negro al blanco."
        },
        "prompt": "Toca la parte del patrón de prueba que comprueba si cada tono de gris se distingue de su vecino, del negro al blanco.",
        "regions": {
          "region:rtg-2026:m22:aula-03:i2:1": "Barra de escalones de gris",
          "region:rtg-2026:m22:aula-03:i2:2": "Cuadrado oscuro con recuadro interior",
          "region:rtg-2026:m22:aula-03:i2:3": "Cuadrado claro con recuadro interior",
          "region:rtg-2026:m22:aula-03:i2:4": "Pares de líneas finas",
          "region:rtg-2026:m22:aula-03:i2:5": "Reflejo brillante en la esquina"
        }
      },
      "interaction:rtg-2026:m22:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: Marca todo lo que debes informar al inspeccionar el patrón de prueba.",
        "help": "Informa todo lo que pueda ocultar detalles de la imagen, no elementos fuera de ella.",
        "feedback": {
          "correct": "Señalaste todo lo que afecta la visualización en pantalla y descartaste detalles ajenos.",
          "incorrect": "Relee el concepto: informa escalones confundidos, recuadros invisibles, líneas borrosas y reflejos, no el marco ni el reloj."
        },
        "prompt": "Marca todo lo que debes informar al inspeccionar el patrón de prueba.",
        "options": {
          "option:rtg-2026:m22:aula-03:i3:a": {
            "label": "Dos escalones de gris vecinos que se ven idénticos",
            "explanation": "Cada escalón debe distinguirse de su vecino; dos escalones confundidos deben informarse."
          },
          "option:rtg-2026:m22:aula-03:i3:b": {
            "label": "La hora que marca el reloj de la estación en la esquina",
            "explanation": "El reloj del sistema no tiene relación con la calidad de visualización del monitor."
          },
          "option:rtg-2026:m22:aula-03:i3:c": {
            "label": "Un recuadro interior de bajo contraste que no aparece",
            "explanation": "Si el recuadro interior desaparece, el monitor puede ocultar diferencias sutiles de contraste."
          },
          "option:rtg-2026:m22:aula-03:i3:d": {
            "label": "Pares de líneas finas que se ven borrosos juntos",
            "explanation": "Los pares de líneas deben verse separados; si se ven borrosos indican pérdida de nitidez."
          },
          "option:rtg-2026:m22:aula-03:i3:e": {
            "label": "El color del marco de plástico alrededor de la pantalla",
            "explanation": "El color del marco no cambia la imagen diagnóstica que muestra la pantalla."
          },
          "option:rtg-2026:m22:aula-03:i3:f": {
            "label": "El reflejo de una ventana cruzando el monitor",
            "explanation": "Los reflejos lavan los tonos oscuros y siempre deben informarse."
          }
        }
      },
      "interaction:rtg-2026:m22:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Caio revisa contigo el monitor de la estación de visualización. Guíalo sobre cómo informarlo.",
        "help": "Piensa en quién está autorizado para ajustar monitores y la iluminación de la sala.",
        "feedback": {
          "correct": "Inspeccionaste, informaste con claridad y dejaste los ajustes del monitor y de la sala al personal designado.",
          "incorrect": "Repasa ese turno: tu rol es observar e informar, sin calibrar monitores ni reorganizar la sala por tu cuenta."
        },
        "prompt": "Caio revisa contigo el monitor de la estación de visualización. Guíalo sobre cómo informarlo.",
        "turns": {
          "turn:rtg-2026:m22:aula-03:i4:1": {
            "line": "El recuadro interior de bajo contraste dentro del cuadrado oscuro apenas se ve en este monitor. ¿Qué haces?",
            "options": {
              "option:rtg-2026:m22:aula-03:i4:1a": {
                "label": "Subo el brillo hasta que el recuadro interior se distinga bien.",
                "reply": "Bien, subiré el brillo a ver si logra aparecer."
              },
              "option:rtg-2026:m22:aula-03:i4:1b": {
                "label": "Describo lo que vi y llamo al responsable del monitor.",
                "reply": "Entendido. Anotaré lo que viste y avisaré a la persona encargada."
              },
              "option:rtg-2026:m22:aula-03:i4:1c": {
                "label": "Lo dejo así porque el archivo de imagen está intacto y eso basta.",
                "reply": "De acuerdo, entonces seguiremos usando esta estación tal como está."
              }
            }
          },
          "turn:rtg-2026:m22:aula-03:i4:2": {
            "line": "La luz de la ventana da directo en la pantalla y produce reflejo en la esquina. ¿Podemos revisar imágenes así?",
            "options": {
              "option:rtg-2026:m22:aula-03:i4:2a": {
                "label": "Sigo revisando de todos modos e inclino la cabeza para mirar de lado.",
                "reply": "Me inclinaré hacia un costado y seguiré revisando, entonces."
              },
              "option:rtg-2026:m22:aula-03:i4:2b": {
                "label": "Giro el monitor hacia el otro lado del escritorio ahora mismo.",
                "reply": "Ayúdame a mover el escritorio hacia el otro rincón, entonces."
              },
              "option:rtg-2026:m22:aula-03:i4:2c": {
                "label": "Informo del reflejo y pido que la supervisión decida.",
                "reply": "Enviaré un aviso a la supervisión ahora mismo."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m22:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: En otra sala, la luz del techo se refleja en la pantalla y afecta más los tonos oscuros. Toca la parte del patrón que revisas primero para notar ese efecto.",
        "help": "Piensa qué extremo de la escala de grises lava primero la luz ambiental.",
        "feedback": {
          "correct": "Muy bien: el recuadro interior de bajo contraste dentro del cuadrado oscuro es el primero en desaparecer con luz ambiental intensa.",
          "incorrect": "Esa zona no evalúa contraste sutil en tonos oscuros: busca el blanco de bajo contraste en el cuadrado más oscuro."
        },
        "prompt": "En otra sala, la luz del techo se refleja en la pantalla y afecta más los tonos oscuros. Toca la parte del patrón que revisas primero para notar ese efecto.",
        "regions": {
          "region:rtg-2026:m22:aula-03:i5:1": "Cuadrado oscuro con recuadro interior",
          "region:rtg-2026:m22:aula-03:i5:2": "Cuadrado claro con recuadro interior",
          "region:rtg-2026:m22:aula-03:i5:3": "Pares de líneas finas",
          "region:rtg-2026:m22:aula-03:i5:4": "Reflejo brillante en la esquina"
        }
      },
      "step:rtg-2026:m22:aula-03:fecho": {
        "kind": "presentation",
        "title": "Observas e informas",
        "body": "Ahora puedes inspeccionar un patrón de prueba, reconocer la luz ambiental y los reflejos como problemas de visualización e informarlos con claridad. La calibración y los cambios en la sala corresponden al personal designado.",
        "dialogue": {
          "lines": [
            {
              "text": "Mirar con atención e informar con claridad es justo lo que el equipo espera de ti."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m22:aula-04": {
      "step:rtg-2026:m22:aula-04:abertura": {
        "kind": "presentation",
        "title": "Cómo viaja una solicitud",
        "body": "Hoy aprenderás a ordenar el recorrido desde el registro hasta la imagen archivada e indicar dónde nace cada traspaso de datos.",
        "dialogue": {
          "setting": "Recepción y sala de imagen",
          "lines": [
            {
              "text": "Disculpe, mi médico pidió una radiografía y dijo que los resultados quedan en el sistema. ¿Cómo llega esa solicitud hasta el equipo?",
              "name": "Sra. Marta"
            },
            {
              "text": "No sé explicárselo con claridad, Sra. Marta. Déjeme preguntarle a Caio."
            },
            {
              "text": "Son cinco etapas conectadas por traspasos de datos. Saber dónde nace cada dato te ayuda a detectar errores rápido."
            }
          ]
        }
      },
      "step:rtg-2026:m22:aula-04:conceito": {
        "kind": "presentation",
        "title": "Cinco etapas, cuatro traspasos",
        "body": "El registro y la solicitud anotan quién es el paciente y qué examen se pidió. La lista de trabajo (Modality Worklist) muestra esa solicitud en el equipo de rayos X sin volver a escribirla. El equipo añade los datos de adquisición a la imagen y envía el archivo DICOM. El archivo de imágenes, el sistema PACS, guarda el estudio. La estación de visualización lo recupera y muestra. Cada flecha es un traspaso: la solicitud llega tal como se registró y la imagen lleva esos datos en su encabezado DICOM. Por eso la verificación empieza en el origen.",
        "keyPoints": [
          "Registro, lista de trabajo, equipo de rayos X, archivo y estación.",
          "El encabezado DICOM lleva la identificación y los datos de adquisición.",
          "La solicitud llega exactamente como fue registrada."
        ]
      },
      "interaction:rtg-2026:m22:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En M05.05, el número de acceso aparece en el encabezado DICOM. ¿Qué identifica?",
        "help": "Recuerda los cuatro niveles jerárquicos: paciente, estudio, serie e imagen.",
        "feedback": {
          "correct": "Exacto: el número de acceso sigue la solicitud de examen e identifica ese estudio.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En M05.05, el número de acceso aparece en el encabezado DICOM. ¿Qué identifica?",
        "options": {
          "option:rtg-2026:m22:aula-04:i1:a": {
            "label": "Una serie específica dentro de un examen",
            "explanation": "Cada serie tiene sus propios identificadores, distintos del número de acceso de la solicitud."
          },
          "option:rtg-2026:m22:aula-04:i1:b": {
            "label": "Al paciente en todos los exámenes que se ha hecho",
            "explanation": "El paciente se identifica por nombre e identificador de paciente en el nivel superior."
          },
          "option:rtg-2026:m22:aula-04:i1:c": {
            "label": "La solicitud de examen a nivel del estudio",
            "explanation": "Exacto: el número de acceso sigue la solicitud de examen e identifica ese estudio."
          },
          "option:rtg-2026:m22:aula-04:i1:d": {
            "label": "La instancia única de cada imagen individual",
            "explanation": "Cada imagen tiene su propio identificador único de instancia en el nivel más específico."
          }
        }
      },
      "interaction:rtg-2026:m22:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Rotula las cinco etapas del recorrido de la solicitud tocando cada etiqueta y su bloque.",
        "help": "Empieza en el bloque donde se ingresa la solicitud y sigue las flechas.",
        "feedback": {
          "correct": "Muy bien: la solicitud nace en el registro y termina como estudio visible tras pasar por el equipo y el archivo.",
          "incorrect": "Al menos una etiqueta está mal ubicada: sigue las flechas desde donde nace la solicitud hasta donde se ve el estudio."
        },
        "prompt": "Rotula las cinco etapas del recorrido de la solicitud tocando cada etiqueta y su bloque.",
        "points": {
          "point:rtg-2026:m22:aula-04:i2:1": "arriba a la izquierda, la hoja con un bolígrafo",
          "point:rtg-2026:m22:aula-04:i2:2": "arriba en el centro, el cuadro con marcas de visto",
          "point:rtg-2026:m22:aula-04:i2:3": "arriba a la derecha, el símbolo ámbar de radiación",
          "point:rtg-2026:m22:aula-04:i2:4": "abajo a la derecha, dos marcos superpuestos",
          "point:rtg-2026:m22:aula-04:i2:5": "abajo en el centro, la pantalla con una marca de visto"
        },
        "labels": {
          "label:rtg-2026:m22:aula-04:i2:1": "Registro y solicitud",
          "label:rtg-2026:m22:aula-04:i2:2": "Lista de trabajo",
          "label:rtg-2026:m22:aula-04:i2:3": "Equipo de rayos X",
          "label:rtg-2026:m22:aula-04:i2:6": "Impresora de película",
          "label:rtg-2026:m22:aula-04:i2:5": "Estación de visualización",
          "label:rtg-2026:m22:aula-04:i2:4": "Archivo de imágenes"
        }
      },
      "interaction:rtg-2026:m22:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena lo que aporta cada etapa al examen según la secuencia de esta lección.",
        "help": "Pregúntate en cada paso: ¿qué debe existir antes de que esto pueda ocurrir?",
        "feedback": {
          "correct": "Muy bien: cada etapa aporta su parte y entrega el estudio a la siguiente.",
          "incorrect": "Revisa de nuevo: la solicitud nace en el registro y la estación solo puede recuperar un estudio ya archivado."
        },
        "prompt": "Ordena lo que aporta cada etapa al examen según la secuencia de esta lección.",
        "items": {
          "item:rtg-2026:m22:aula-04:i3:4": "El archivo de imágenes guarda el estudio completo",
          "item:rtg-2026:m22:aula-04:i3:5": "La estación de visualización recupera el estudio del archivo",
          "item:rtg-2026:m22:aula-04:i3:1": "El registro y la solicitud anotan el paciente y el examen",
          "item:rtg-2026:m22:aula-04:i3:3": "El equipo de rayos X añade datos de adquisición a la imagen",
          "item:rtg-2026:m22:aula-04:i3:2": "La lista de trabajo muestra la solicitud en el equipo"
        }
      },
      "interaction:rtg-2026:m22:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre cómo viajan los datos por el recorrido.",
        "help": "Pregúntate por cada frase: ¿en qué etapa se origina ese dato?",
        "feedback": {
          "correct": "Identificaste con exactitud dónde nace cada dato y hacia dónde viaja.",
          "incorrect": "Relee el concepto: cada dato nace en una etapa y avanza sin que las etapas siguientes lo corrijan."
        },
        "prompt": "Evalúa cada afirmación sobre cómo viajan los datos por el recorrido.",
        "statements": {
          "statement:rtg-2026:m22:aula-04:i4:1": {
            "text": "El equipo recibe los datos de la solicitud tal como se ingresaron en el registro.",
            "explanation": "Verdadero: la lista de trabajo envía la solicitud sin volver a escribirla, con todo lo registrado."
          },
          "statement:rtg-2026:m22:aula-04:i4:2": {
            "text": "La estación de visualización corrige sola un nombre mal escrito del registro.",
            "explanation": "Falso: la estación muestra lo que recibe; el personal autorizado debe corregir errores del registro."
          },
          "statement:rtg-2026:m22:aula-04:i4:3": {
            "text": "La lista de trabajo añade los datos de adquisición directamente a la imagen.",
            "explanation": "Falso: el equipo de rayos X añade los datos de adquisición; la lista solo muestra la solicitud."
          },
          "statement:rtg-2026:m22:aula-04:i4:4": {
            "text": "El archivo de imágenes es la etapa donde se origina la solicitud de examen.",
            "explanation": "Falso: la solicitud nace en el registro; el archivo solo guarda los estudios tras la adquisición."
          }
        }
      },
      "interaction:rtg-2026:m22:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda está en la sala de imagen y necesita ayuda con una paciente simulada que no aparece en la lista de trabajo.",
        "help": "Piensa en quién puede crear o corregir registros y qué debes verificar antes de exponer.",
        "feedback": {
          "correct": "Te detuviste, informaste la solicitud faltante y verificaste dos identificadores antes de exponer.",
          "incorrect": "Repasa ese turno: una ausencia en la lista va al equipo, y verificar a la paciente contra la pantalla sigue siendo obligatorio antes de exponer."
        },
        "prompt": "Duda está en la sala de imagen y necesita ayuda con una paciente simulada que no aparece en la lista de trabajo.",
        "turns": {
          "turn:rtg-2026:m22:aula-04:i5:1": {
            "line": "La paciente está aquí, pero no veo su nombre en la lista de trabajo del equipo. ¿Puedo escribir un registro nuevo para no atrasarnos?",
            "options": {
              "option:rtg-2026:m22:aula-04:i5:1a": {
                "label": "Escribe solo su nombre y deja que el equipo complete el resto luego.",
                "reply": "Bien, escribiré solo su nombre y dejaré el resto en blanco."
              },
              "option:rtg-2026:m22:aula-04:i5:1b": {
                "label": "Elige en la lista de trabajo a alguien con un nombre parecido.",
                "reply": "Hay un nombre muy parecido aquí, así que elegiré ese."
              },
              "option:rtg-2026:m22:aula-04:i5:1c": {
                "label": "Informa que falta la solicitud y pide apoyo al equipo.",
                "reply": "De acuerdo, describiré lo que veo y llamaré al equipo."
              }
            }
          },
          "turn:rtg-2026:m22:aula-04:i5:2": {
            "line": "El equipo dice que la solicitud ya está en la lista de trabajo. ¿Qué debo comprobar antes de exponer?",
            "options": {
              "option:rtg-2026:m22:aula-04:i5:2a": {
                "label": "Verifica dos identificadores de la paciente contra la pantalla.",
                "reply": "Le pediré su nombre completo y su fecha de nacimiento, entonces."
              },
              "option:rtg-2026:m22:aula-04:i5:2b": {
                "label": "Empieza de inmediato porque el equipo ya resolvió todo el problema.",
                "reply": "Si el equipo ya lo solucionó, empezaré el examen de una vez."
              },
              "option:rtg-2026:m22:aula-04:i5:2c": {
                "label": "Confía en el nombre en pantalla sin preguntarle nada más a la paciente.",
                "reply": "Como el nombre ya está en pantalla, no le preguntaré de nuevo."
              }
            }
          }
        }
      },
      "step:rtg-2026:m22:aula-04:fecho": {
        "kind": "presentation",
        "title": "Ya puedes rastrear la solicitud",
        "body": "Ahora puedes ordenar las cinco etapas, decir qué aporta cada una y ubicar dónde nace cada dato. Un registro faltante o erróneo se informa al equipo en lugar de editarlo por tu cuenta.",
        "dialogue": {
          "lines": [
            {
              "text": "Verificar en el origen ahorra muchas búsquedas al final del camino."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m22:aula-05": {
      "step:rtg-2026:m22:aula-05:abertura": {
        "kind": "presentation",
        "title": "Compresión y exportación",
        "body": "Hoy aprenderás a distinguir la compresión sin pérdida de la compresión con pérdida y a revisar los identificadores al exportar.",
        "dialogue": {
          "setting": "Sala de informática del servicio",
          "lines": [
            {
              "text": "Necesito compartir un estudio del simulador con la clase y el archivo es enorme. ¿Podemos reducir su tamaño?"
            },
            {
              "text": "Podemos, pero hay dos formas de comprimir y una descarta datos. Además, la copia conserva el nombre del paciente si no revisamos."
            },
            {
              "text": "Observa las tres copias de la misma imagen y sus barras de tamaño. ¿Qué intercambia cada una?"
            }
          ]
        }
      },
      "step:rtg-2026:m22:aula-05:conceito": {
        "kind": "presentation",
        "title": "Más pequeño, sin perder lo esencial",
        "body": "La compresión reduce el tamaño del archivo, como muestran las barras. Sin pérdida, la imagen vuelve idéntica al original. Con pérdida, el archivo queda aún más pequeño, pero parte de los datos no regresa: en la figura, una compresión con pérdida intensa produce bloques. El servicio decide cuándo y cuánta pérdida se permite. Antes de exportar, revisa los identificadores en el encabezado DICOM y también en la propia imagen, donde puede haber texto incrustado.",
        "keyPoints": [
          "Sin pérdida: idéntica. Con pérdida: archivo más pequeño, pérdida permanente de datos.",
          "El servicio define cuándo y cuánta compresión con pérdida se permite.",
          "Revisa tanto el encabezado DICOM como la propia imagen."
        ]
      },
      "interaction:rtg-2026:m22:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En M05.02, una matriz tiene N píxeles por lado. Sin compresión y con igual profundidad de bits, ¿qué pasa con el tamaño del archivo si la matriz pasa de 1000 a 2000 píxeles por lado?",
        "help": "Cuenta cuántos píxeles totales tiene la imagen cuando ambos lados se duplican.",
        "feedback": {
          "correct": "Exacto: duplicar los píxeles en ambas direcciones produce cuatro veces más píxeles.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En M05.02, una matriz tiene N píxeles por lado. Sin compresión y con igual profundidad de bits, ¿qué pasa con el tamaño del archivo si la matriz pasa de 1000 a 2000 píxeles por lado?",
        "options": {
          "option:rtg-2026:m22:aula-05:i1:a": {
            "label": "El archivo ocupa el doble de espacio de almacenamiento",
            "explanation": "Cada lado se duplica y la imagen tiene dos dimensiones, así que el total se cuadruplica."
          },
          "option:rtg-2026:m22:aula-05:i1:b": {
            "label": "El archivo ocupa el mismo espacio de almacenamiento",
            "explanation": "Más píxeles implican más valores guardados, por lo que el archivo sin compresión crece."
          },
          "option:rtg-2026:m22:aula-05:i1:c": {
            "label": "El archivo ocupa la mitad de espacio de almacenamiento",
            "explanation": "Añadir píxeles nunca reduce el tamaño de un archivo de imagen sin compresión."
          },
          "option:rtg-2026:m22:aula-05:i1:d": {
            "label": "El archivo ocupa cuatro veces más espacio",
            "explanation": "Exacto: duplicar los píxeles en ambas direcciones produce cuatro veces más píxeles."
          }
        }
      },
      "interaction:rtg-2026:m22:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la frase con las palabras del banco.",
        "help": "¿Qué tipo de compresión restaura la imagen bit a bit?",
        "feedback": {
          "correct": "Exacto: sin pérdida devuelve el original intacto, mientras que con pérdida cede parte de los datos.",
          "incorrect": "Fíjate en los nombres: una no pierde nada y restaura todo; la otra descarta datos."
        },
        "prompt": "Completa la frase con las palabras del banco.",
        "segments": [
          "Con compresión ",
          ", la imagen vuelve idéntica; con compresión ",
          ", parte de los datos nunca regresa."
        ],
        "tokens": {
          "token:rtg-2026:m22:aula-05:i2:1": "sin pérdida",
          "token:rtg-2026:m22:aula-05:i2:3": "manual",
          "token:rtg-2026:m22:aula-05:i2:2": "con pérdida",
          "token:rtg-2026:m22:aula-05:i2:5": "automática",
          "token:rtg-2026:m22:aula-05:i2:4": "doble"
        }
      },
      "interaction:rtg-2026:m22:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ronda rápida: Responde verdadero o falso a cada afirmación sobre compresión y copias exportadas.",
        "help": "Lee cada afirmación con calma antes de tocar verdadero o falso.",
        "feedback": {
          "correct": "Separaste bien cómo funciona la compresión de las reglas del servicio y la revisión de identificadores.",
          "incorrect": "Relee el concepto: sin pérdida frente a con pérdida, quién fija la tasa y dónde revisar la identificación."
        },
        "prompt": "Responde verdadero o falso a cada afirmación sobre compresión y copias exportadas.",
        "statements": {
          "statement:rtg-2026:m22:aula-05:i3:1": {
            "text": "La compresión sin pérdida devuelve una imagen idéntica al original.",
            "explanation": "Sin pérdida conserva cada bit, por lo que la imagen restaurada coincide exactamente con la original."
          },
          "statement:rtg-2026:m22:aula-05:i3:2": {
            "text": "La compresión con pérdida cambia fidelidad por un archivo menor.",
            "explanation": "Con pérdida descarta parte de los datos para ocupar menos espacio y transferir más rápido."
          },
          "statement:rtg-2026:m22:aula-05:i3:3": {
            "text": "Quien exporta una copia elige por su cuenta la tasa de compresión.",
            "explanation": "El servicio fija la tasa de compresión y cuándo se permite la compresión con pérdida."
          },
          "statement:rtg-2026:m22:aula-05:i3:4": {
            "text": "La compresión sin pérdida también reduce el tamaño del archivo.",
            "explanation": "Sin pérdida también achica el archivo, aunque menos que con pérdida, conservando todos los valores."
          },
          "statement:rtg-2026:m22:aula-05:i3:5": {
            "text": "Al exportar, revisa si hay texto incrustado en la propia imagen.",
            "explanation": "El encabezado no es el único sitio: puede haber identificadores incrustados en la propia imagen."
          },
          "statement:rtg-2026:m22:aula-05:i3:6": {
            "text": "Una vez limpio el encabezado, la imagen no requiere revisión visual.",
            "explanation": "La revisión visual sigue siendo necesaria porque puede quedar texto del paciente en los píxeles."
          }
        }
      },
      "interaction:rtg-2026:m22:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué debe hacer Duda ahora?",
        "help": "El nombre está incrustado en los píxeles de la imagen: ¿quién decide cómo tratarlo?",
        "feedback": {
          "correct": "Exacto: los identificadores incrustados exigen una decisión del servicio, e informar es su rol.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué debe hacer Duda ahora?",
        "context": "Duda está exportando un estudio de simulación para clase. El servicio le indicó usar el flujo de exportación anonimizada. Al abrir la copia, ve el nombre de la paciente simulada incrustado en una esquina de la imagen.",
        "options": {
          "option:rtg-2026:m22:aula-05:i4:a": {
            "label": "Detenerse, describir lo que vio y pedir apoyo antes de enviar",
            "explanation": "Exacto: los identificadores incrustados exigen una decisión del servicio, e informar es su rol."
          },
          "option:rtg-2026:m22:aula-05:i4:b": {
            "label": "Enviar la copia porque el flujo ya limpió el encabezado DICOM",
            "explanation": "Limpiar el encabezado DICOM deja visible el nombre de la paciente en la esquina de la imagen."
          },
          "option:rtg-2026:m22:aula-05:i4:c": {
            "label": "Recortar esa esquina en pantalla y compartir una captura",
            "explanation": "Recortar por tu cuenta sale del flujo y puede ocultar un problema en la exportación."
          },
          "option:rtg-2026:m22:aula-05:i4:d": {
            "label": "Tapar el nombre en una aplicación de dibujo y enviar la copia",
            "explanation": "Editar imágenes médicas por tu cuenta no forma parte del rol de exportación."
          }
        }
      },
      "interaction:rtg-2026:m22:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada acción o regla: ¿es algo que haces tú o algo que define el servicio?",
        "help": "Quien exporta revisa e informa; el servicio fija las normas y los métodos.",
        "feedback": {
          "correct": "Separaste claramente lo que revisa quien exporta de lo que define el servicio.",
          "incorrect": "Pregúntate por cada elemento: ¿es una verificación y aviso, o una regla del servicio?"
        },
        "prompt": "Clasifica cada acción o regla: ¿es algo que haces tú o algo que define el servicio?",
        "categories": {
          "group:rtg-2026:m22:aula-05:i5:a": "Lo haces tú",
          "group:rtg-2026:m22:aula-05:i5:b": "Lo define el servicio"
        },
        "items": {
          "item:rtg-2026:m22:aula-05:i5:6": "Seguir el flujo de exportación indicado",
          "item:rtg-2026:m22:aula-05:i5:3": "Qué estudios permiten compresión con pérdida",
          "item:rtg-2026:m22:aula-05:i5:4": "Avisar al equipo si sigue visible la identificación",
          "item:rtg-2026:m22:aula-05:i5:2": "Revisar si la copia tiene nombre incrustado",
          "item:rtg-2026:m22:aula-05:i5:5": "Método para retirar identificadores del paciente",
          "item:rtg-2026:m22:aula-05:i5:1": "Tasa de compresión con pérdida"
        }
      },
      "step:rtg-2026:m22:aula-05:fecho": {
        "kind": "presentation",
        "title": "Exportas con cuidado",
        "body": "Ahora puedes distinguir compresión sin pérdida de compresión con pérdida y revisar los identificadores en copias exportadas. Las tasas, la pérdida permitida y los métodos de anonimización los define el servicio; tú revisas e informas.",
        "dialogue": {
          "lines": [
            {
              "text": "Copiar un estudio parece sencillo, pero el nombre del paciente suele colarse."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m22:aula-06": {
      "step:rtg-2026:m22:aula-06:abertura": {
        "kind": "presentation",
        "title": "Cuando el sistema se cae",
        "body": "Hoy aprenderás a seguir el procedimiento escrito de contingencia del servicio sin improvisar la identificación del paciente.",
        "dialogue": {
          "setting": "Sala de imagen, a media mañana",
          "lines": [
            {
              "text": "Se cayó la lista de trabajo y la paciente simulada ya espera. Si escribo sus datos en el equipo, terminamos en un minuto."
            },
            {
              "text": "Un minuto ahora, y la próxima semana alguien pasa horas buscando ese estudio. El servicio tiene un procedimiento escrito para esto."
            },
            {
              "text": "Antes de hacer nada, pregunta: ¿qué etapa del recorrido dejó de funcionar?"
            }
          ]
        }
      },
      "step:rtg-2026:m22:aula-06:conceito": {
        "kind": "presentation",
        "title": "¿Caída del sistema? Sigue el procedimiento",
        "body": "A veces ocurre una caída del sistema: la lista de trabajo no carga, el archivo no responde o la estación de visualización no abre. El servicio define un procedimiento escrito de contingencia, que puede cambiar según qué sistema falló. Tu rol es avisar a la supervisión, describir lo que ves y seguir el procedimiento indicado. Nunca improvises la identificación: no crees registros provisionales, no tomes prestados datos de otro paciente ni fusiones estudios. Conciliar registros después corresponde al personal designado.",
        "keyPoints": [
          "Procedimiento escrito de contingencia: definido por el servicio.",
          "Avisar, describir y seguir el procedimiento.",
          "Sin registros provisionales, sin datos prestados, sin fusionar estudios."
        ]
      },
      "interaction:rtg-2026:m22:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En M22.04, la lista de trabajo muestra la solicitud en el equipo de rayos X. ¿Qué pierde el equipo si la lista no llega?",
        "help": "Piensa en qué entrega la lista de trabajo al equipo de rayos X.",
        "feedback": {
          "correct": "Exacto: sin la lista de trabajo, los datos de la solicitud programada no cargan en el equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En M22.04, la lista de trabajo muestra la solicitud en el equipo de rayos X. ¿Qué pierde el equipo si la lista no llega?",
        "options": {
          "option:rtg-2026:m22:aula-06:i1:a": {
            "label": "La capacidad de generar rayos X para el examen",
            "explanation": "La generación de rayos X no depende de la lista de trabajo en red."
          },
          "option:rtg-2026:m22:aula-06:i1:b": {
            "label": "El encabezado DICOM estándar de cada imagen nueva",
            "explanation": "El equipo sigue creando un encabezado con cada imagen; lo que falta es la solicitud."
          },
          "option:rtg-2026:m22:aula-06:i1:c": {
            "label": "La solicitud lista con los datos del examen",
            "explanation": "Exacto: sin la lista de trabajo, los datos de la solicitud programada no cargan en el equipo."
          },
          "option:rtg-2026:m22:aula-06:i1:d": {
            "label": "La ventana de visualización de la estación",
            "explanation": "La ventana de visualización pertenece a la estación, no al equipo de rayos X."
          }
        }
      },
      "interaction:rtg-2026:m22:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: El archivo de imágenes dejó de responder. Toca el bloque del recorrido que ahora no tiene de dónde recuperar estudios.",
        "help": "Sigue la flecha que sale del archivo de imágenes.",
        "feedback": {
          "correct": "Muy bien: la estación de visualización recupera estudios del archivo, así que si este cae no puede mostrarlos.",
          "incorrect": "Ese bloque no recupera estudios del archivo: busca la etapa que muestra las imágenes guardadas."
        },
        "prompt": "El archivo de imágenes dejó de responder. Toca el bloque del recorrido que ahora no tiene de dónde recuperar estudios.",
        "regions": {
          "region:rtg-2026:m22:aula-06:i2:1": "Registro y solicitud",
          "region:rtg-2026:m22:aula-06:i2:2": "Lista de trabajo",
          "region:rtg-2026:m22:aula-06:i2:3": "Equipo de rayos X",
          "region:rtg-2026:m22:aula-06:i2:4": "Estación de visualización"
        }
      },
      "interaction:rtg-2026:m22:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Lia está contigo durante una caída del sistema mientras una paciente simulada espera.",
        "help": "Piensa en qué escribió el servicio para contingencias y qué puedes decir con honestidad a una paciente que espera.",
        "feedback": {
          "correct": "Avisaste a la supervisión, seguiste el procedimiento de contingencia e informaste a la paciente sin prometer plazos desconocidos.",
          "incorrect": "Repasa ese turno: ante una caída del sistema, avisa a la supervisión, sigue el procedimiento y no improvises datos ni prometas tiempos."
        },
        "prompt": "Lia está contigo durante una caída del sistema mientras una paciente simulada espera.",
        "turns": {
          "turn:rtg-2026:m22:aula-06:i3:1": {
            "line": "La lista de trabajo lleva diez minutos caída y la paciente espera. Duda quiere escribir sus datos directo en el equipo. ¿Qué dices?",
            "options": {
              "option:rtg-2026:m22:aula-06:i3:1a": {
                "label": "Escríbelos rápido y que alguien concilie el registro después.",
                "reply": "Escribir rápido adelanta el examen, pero ¿quién corrige el registro después?"
              },
              "option:rtg-2026:m22:aula-06:i3:1b": {
                "label": "Avisamos a la supervisión y seguimos el procedimiento.",
                "reply": "Buena idea. Avisaré a la supervisión y consultaré el procedimiento."
              },
              "option:rtg-2026:m22:aula-06:i3:1c": {
                "label": "Usa el registro del paciente anterior y cambia solo el nombre.",
                "reply": "Reutilizar el registro anterior ahorra tiempo, pero ¿qué identificadores quedarían ligados?"
              }
            }
          },
          "turn:rtg-2026:m22:aula-06:i3:2": {
            "line": "La paciente pregunta cuánto tardará la demora. ¿Cómo respondes?",
            "options": {
              "option:rtg-2026:m22:aula-06:i3:2a": {
                "label": "Le digo que el examen se canceló por la caída del sistema.",
                "reply": "Eso la preocupará, pero es lo que sé en este momento."
              },
              "option:rtg-2026:m22:aula-06:i3:2b": {
                "label": "Le aseguro que serán cinco minutos exactos y que espere tranquila.",
                "reply": "Cinco minutos es muy justo; ojalá podamos cumplirlo de verdad."
              },
              "option:rtg-2026:m22:aula-06:i3:2c": {
                "label": "El sistema se cayó y le avisaré cuando tenga novedades.",
                "reply": "Se lo diré justo así y volveré con novedades en cuanto sepa."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m22:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: Marca todo lo que debes hacer cuando se cae un sistema en el recorrido de la solicitud.",
        "help": "Marca acciones que protegen la identidad del paciente y dejan las decisiones al servicio.",
        "feedback": {
          "correct": "Elegiste avisar, describir y seguir el procedimiento, rechazando toda improvisación.",
          "incorrect": "Relee el concepto: avisa, describe y sigue el procedimiento; quedan fuera los registros provisionales y los datos prestados."
        },
        "prompt": "Marca todo lo que debes hacer cuando se cae un sistema en el recorrido de la solicitud.",
        "options": {
          "option:rtg-2026:m22:aula-06:i4:a": {
            "label": "Avisar a la supervisión qué sistema dejó de funcionar",
            "explanation": "Avisar a la supervisión es el primer paso para que el equipo indique cómo seguir."
          },
          "option:rtg-2026:m22:aula-06:i4:b": {
            "label": "Escribir un registro provisional directo en el equipo",
            "explanation": "Crear un registro provisional improvisa la identificación y sale de tu rol."
          },
          "option:rtg-2026:m22:aula-06:i4:c": {
            "label": "Seguir el procedimiento escrito de contingencia",
            "explanation": "El procedimiento escrito define el camino aprobado ante cada caída del sistema."
          },
          "option:rtg-2026:m22:aula-06:i4:d": {
            "label": "Describir lo que muestra la pantalla sin suponer causas",
            "explanation": "Las descripciones claras y factuales ayudan al personal técnico a resolver la caída."
          },
          "option:rtg-2026:m22:aula-06:i4:e": {
            "label": "Tomar prestados datos de un paciente de nombre parecido",
            "explanation": "Usar datos de otro paciente vincula la imagen con una identidad equivocada."
          }
        }
      },
      "interaction:rtg-2026:m22:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Durante una caída del sistema, clasifica cada punto: ¿es algo que haces tú o algo que decide el servicio?",
        "help": "Tú actúas dentro del procedimiento; el servicio lo redacta y dirige.",
        "feedback": {
          "correct": "Separaste bien lo que hace quien está en sala de lo que define el servicio.",
          "incorrect": "Pregúntate por cada punto: ¿es avisar, describir y seguir, o una decisión propia del servicio?"
        },
        "prompt": "Durante una caída del sistema, clasifica cada punto: ¿es algo que haces tú o algo que decide el servicio?",
        "categories": {
          "group:rtg-2026:m22:aula-06:i5:a": "Lo haces tú",
          "group:rtg-2026:m22:aula-06:i5:b": "Lo decide el servicio"
        },
        "items": {
          "item:rtg-2026:m22:aula-06:i5:2": "Qué procedimiento de contingencia aplica",
          "item:rtg-2026:m22:aula-06:i5:6": "Quién concilia los registros después",
          "item:rtg-2026:m22:aula-06:i5:3": "Describir lo que muestra la pantalla",
          "item:rtg-2026:m22:aula-06:i5:4": "Cuándo volver al flujo habitual",
          "item:rtg-2026:m22:aula-06:i5:5": "Seguir el procedimiento indicado",
          "item:rtg-2026:m22:aula-06:i5:1": "Avisar a la supervisión de la caída"
        }
      },
      "step:rtg-2026:m22:aula-06:fecho": {
        "kind": "presentation",
        "title": "Sigues el procedimiento sin improvisar",
        "body": "Ahora sabes cómo responder ante una caída del sistema: avisar a la supervisión, describir lo que ves, seguir el procedimiento escrito y nunca improvisar identificadores. Volver a la normalidad y conciliar registros corresponde al personal designado.",
        "dialogue": {
          "lines": [
            {
              "text": "El día en que el sistema se cae, el procedimiento escrito es tu mejor aliado."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m22:aula-01:c1": {
      "prompt": "¿Qué busca el sistema en el histograma de una imagen?",
      "options": {
        "option:rtg-2026:m22:aula-01:c1:a": "El rango de valores que representa la anatomía",
        "option:rtg-2026:m22:aula-01:c1:b": "El único píxel más brillante para fijar el brillo",
        "option:rtg-2026:m22:aula-01:c1:c": "La dosis de radiación recibida por el paciente",
        "option:rtg-2026:m22:aula-01:c1:d": "El valor del píxel más oscuro de toda la imagen"
      },
      "feedback": {
        "correct": "Exacto: ubica el grupo de la anatomía para que la curva de brillo convierta ese rango.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m22:aula-01:c2": {
      "prompt": "La exposición del detector fue adecuada, pero la imagen salió demasiado oscura. ¿Qué explicación encaja con esta lección?",
      "options": {
        "option:rtg-2026:m22:aula-01:c2:a": "La exposición fue adecuada, así que no puede verse oscura",
        "option:rtg-2026:m22:aula-01:c2:b": "La ventana de la estación alteró los valores guardados",
        "option:rtg-2026:m22:aula-01:c2:c": "El rango de interés se leyó mal por campo o región",
        "option:rtg-2026:m22:aula-01:c2:d": "Los histogramas solo se usan en sistemas de película"
      },
      "feedback": {
        "correct": "Exacto: un rango mal leído desplaza la conversión a brillo aun con exposición adecuada.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m22:aula-02:c1": {
      "prompt": "Dos líneas finas vecinas, bien separadas en el original, se funden en una sola tras el filtrado y el fondo se ve liso. ¿Qué filtro lo explica mejor?",
      "options": {
        "option:rtg-2026:m22:aula-02:c1:a": "Realce de bordes intenso",
        "option:rtg-2026:m22:aula-02:c1:b": "Suavizado intenso",
        "option:rtg-2026:m22:aula-02:c1:c": "Mayor exposición en el detector",
        "option:rtg-2026:m22:aula-02:c1:d": "Cambio de ventana en la estación de visualización"
      },
      "feedback": {
        "correct": "Exacto: el suavizado alisa el fondo y funde detalles finos cercanos entre sí.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m22:aula-02:c2": {
      "prompt": "¿Cuál es el costo más probable de subir demasiado el realce de bordes?",
      "options": {
        "option:rtg-2026:m22:aula-02:c2:a": "Desaparecen detalles finos al ensancharse la transición",
        "option:rtg-2026:m22:aula-02:c2:b": "Aumenta la exposición del detector junto con el filtro",
        "option:rtg-2026:m22:aula-02:c2:c": "El archivo deja de guardar los valores originales de píxel",
        "option:rtg-2026:m22:aula-02:c2:d": "El ruido resalta más junto con los bordes marcados"
      },
      "feedback": {
        "correct": "Exacto: el realce de bordes marca contornos y vuelve más notorio el ruido al mismo tiempo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m22:aula-03:c1": {
      "prompt": "Dos escalones de gris vecinos en el patrón de prueba se ven idénticos. ¿Qué debes hacer?",
      "options": {
        "option:rtg-2026:m22:aula-03:c1:a": "Ajustar el brillo del monitor hasta que se separen",
        "option:rtg-2026:m22:aula-03:c1:b": "Considerarlo bien porque el archivo guardado está intacto",
        "option:rtg-2026:m22:aula-03:c1:c": "Describir lo que vi y avisar a la supervisión",
        "option:rtg-2026:m22:aula-03:c1:d": "Borrar el archivo del patrón de prueba de la estación"
      },
      "feedback": {
        "correct": "Exacto: informas el hallazgo para que el personal designado decida la calibración.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m22:aula-03:c2": {
      "prompt": "¿Por qué la luz ambiental dificulta ver los tonos oscuros?",
      "options": {
        "option:rtg-2026:m22:aula-03:c2:a": "Se suma a la luz de la pantalla y lava los tonos oscuros",
        "option:rtg-2026:m22:aula-03:c2:b": "Cambia los valores de píxel guardados en el archivo",
        "option:rtg-2026:m22:aula-03:c2:c": "Reduce la exposición del detector en el examen original",
        "option:rtg-2026:m22:aula-03:c2:d": "Solo afecta los tonos blancos más brillantes de la pantalla"
      },
      "feedback": {
        "correct": "Exacto: la luz de la sala eleva el brillo de las zonas negras y hace parecidos los tonos oscuros.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m22:aula-04:c1": {
      "prompt": "¿En qué etapa nacen los datos de adquisición que lleva el encabezado DICOM de la imagen?",
      "options": {
        "option:rtg-2026:m22:aula-04:c1:a": "En la lista de trabajo",
        "option:rtg-2026:m22:aula-04:c1:b": "En el registro y la solicitud",
        "option:rtg-2026:m22:aula-04:c1:c": "En la estación de visualización",
        "option:rtg-2026:m22:aula-04:c1:d": "En el equipo de rayos X"
      },
      "feedback": {
        "correct": "Exacto: el equipo de rayos X adjunta los datos de adquisición a la imagen antes de enviarla.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m22:aula-04:c2": {
      "prompt": "El nombre de un paciente se ingresó mal en el registro y nadie lo notó. ¿Con qué nombre llegará probablemente la imagen al archivo?",
      "options": {
        "option:rtg-2026:m22:aula-04:c2:a": "Con un nombre corregido solo por la estación",
        "option:rtg-2026:m22:aula-04:c2:b": "Con el mismo nombre mal escrito del registro",
        "option:rtg-2026:m22:aula-04:c2:c": "Con un nombre genérico elegido por el equipo",
        "option:rtg-2026:m22:aula-04:c2:d": "Sin nombre, porque el archivo rechaza errores"
      },
      "feedback": {
        "correct": "Exacto: la solicitud viaja tal como se registró y la imagen lleva ese dato, por eso se verifica en el origen.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m22:aula-05:c1": {
      "prompt": "Al compararla píxel por píxel con el original, una copia comprimida muestra valores alterados. ¿Qué tipo de compresión se usó?",
      "options": {
        "option:rtg-2026:m22:aula-05:c1:a": "Compresión con pérdida",
        "option:rtg-2026:m22:aula-05:c1:b": "Compresión sin pérdida",
        "option:rtg-2026:m22:aula-05:c1:c": "Realce de bordes intenso",
        "option:rtg-2026:m22:aula-05:c1:d": "Una ventana de visualización estrecha"
      },
      "feedback": {
        "correct": "Exacto: la compresión con pérdida descarta parte de los datos y los valores no vuelven idénticos.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m22:aula-05:c2": {
      "prompt": "Antes de enviar una copia exportada de un estudio, ¿qué debes revisar además del encabezado DICOM?",
      "options": {
        "option:rtg-2026:m22:aula-05:c2:a": "Si la ventana de visualización está estrecha",
        "option:rtg-2026:m22:aula-05:c2:b": "Si el monitor muestra cada escalón de gris",
        "option:rtg-2026:m22:aula-05:c2:c": "Si hay identificadores incrustados en la imagen",
        "option:rtg-2026:m22:aula-05:c2:d": "Si la tasa de compresión es la más alta posible"
      },
      "feedback": {
        "correct": "Exacto: la copia puede incluir texto incrustado en la imagen, y también debe revisarse.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m22:aula-06:c1": {
      "prompt": "El archivo de imágenes acaba de caer y una paciente simulada espera. ¿Qué haces primero?",
      "options": {
        "option:rtg-2026:m22:aula-06:c1:a": "Guardo las imágenes en mi teléfono personal hasta que vuelva",
        "option:rtg-2026:m22:aula-06:c1:b": "Creo un registro provisional para seguir con el examen",
        "option:rtg-2026:m22:aula-06:c1:c": "Espero en silencio hasta que el archivo vuelva solo",
        "option:rtg-2026:m22:aula-06:c1:d": "Aviso a la supervisión y sigo el procedimiento"
      },
      "feedback": {
        "correct": "Exacto: avisar a la supervisión y seguir el procedimiento escrito es siempre el primer paso.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m22:aula-06:c2": {
      "prompt": "¿Quién define el procedimiento de contingencia aplicable durante una caída del sistema?",
      "options": {
        "option:rtg-2026:m22:aula-06:c2:a": "Cada estudiante según el momento",
        "option:rtg-2026:m22:aula-06:c2:b": "El servicio, en un documento escrito",
        "option:rtg-2026:m22:aula-06:c2:c": "El fabricante del monitor de la estación",
        "option:rtg-2026:m22:aula-06:c2:d": "El estándar DICOM, idéntico en todo centro"
      },
      "feedback": {
        "correct": "Exacto: el servicio establece el procedimiento de contingencia por escrito y tú lo sigues.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m22:aula-01": {
      "hook": "Completa la frase: un histograma cuenta cuántos píxeles tienen cada...",
      "guided": {
        "prompt": "¿Qué cuenta un histograma en una imagen digital?",
        "options": {
          "option:rtg-2026:m22:aula-01:rg:a": "Cuántas exposiciones se hicieron en el turno",
          "option:rtg-2026:m22:aula-01:rg:b": "Cuántos centímetros abarca el campo de visión",
          "option:rtg-2026:m22:aula-01:rg:c": "Cuántos píxeles comparten cada valor",
          "option:rtg-2026:m22:aula-01:rg:d": "Cuántos pacientes esperan en la lista de trabajo"
        },
        "feedback": {
          "correct": "Exacto: el gráfico muestra la frecuencia de cada valor de píxel en la imagen.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En simulación, la imagen del maniquí sale oscura y el campo colimado quedó muy descentrado. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m22:aula-01:rt:a": "Repito la exposición con mayor técnica por mi cuenta",
          "option:rtg-2026:m22:aula-01:rt:b": "Describo el campo y el aspecto, y llamo al equipo",
          "option:rtg-2026:m22:aula-01:rt:c": "Subo el brillo del monitor hasta que la imagen se vea bien",
          "option:rtg-2026:m22:aula-01:rt:d": "La envío así y espero a ver si alguien reclama"
        },
        "feedback": {
          "correct": "Exacto: describir lo ocurrido y pedir apoyo es tu rol; el equipo decide el siguiente paso.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m22:aula-02": {
      "hook": "Completa la frase: el realce de bordes marca los contornos, pero también hace resaltar más el...",
      "guided": {
        "prompt": "Además de contornos más marcados, ¿qué otra cosa vuelve más visible el realce de bordes?",
        "options": {
          "option:rtg-2026:m22:aula-02:rg:a": "El ruido de la imagen",
          "option:rtg-2026:m22:aula-02:rg:b": "El tamaño del píxel",
          "option:rtg-2026:m22:aula-02:rg:c": "La dosis del paciente",
          "option:rtg-2026:m22:aula-02:rg:d": "El nombre del protocolo"
        },
        "feedback": {
          "correct": "Exacto: el realce de bordes amplifica el ruido de la imagen junto con los bordes.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En una imagen de prueba, un alambre fino se ve nítido, pero el fondo está mucho más granulado que en el original. ¿Qué filtro se aplicó en exceso?",
        "options": {
          "option:rtg-2026:m22:aula-02:rt:a": "Suavizado",
          "option:rtg-2026:m22:aula-02:rt:b": "Conversión a brillo en pantalla",
          "option:rtg-2026:m22:aula-02:rt:c": "Compresión del archivo",
          "option:rtg-2026:m22:aula-02:rt:d": "Realce de bordes"
        },
        "feedback": {
          "correct": "Exacto: el realce de bordes marca el alambre y amplifica el aspecto granulado del fondo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m22:aula-03": {
      "hook": "Completa la frase: el recuadro interior de bajo contraste dentro de cada cuadrado debe ser...",
      "guided": {
        "prompt": "¿Qué comprueba el recuadro interior de bajo contraste dentro de un cuadrado del patrón de prueba?",
        "options": {
          "option:rtg-2026:m22:aula-03:rg:a": "Si el archivo guarda mayor profundidad de bits por píxel",
          "option:rtg-2026:m22:aula-03:rg:b": "Si la técnica de exposición correspondió a la región",
          "option:rtg-2026:m22:aula-03:rg:c": "Si el nombre del paciente se muestra con nitidez",
          "option:rtg-2026:m22:aula-03:rg:d": "Si el monitor revela diferencias sutiles de tono"
        },
        "feedback": {
          "correct": "Exacto: ver el recuadro interior confirma que el monitor separa pequeños saltos de contraste.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En la sala de visualización, una lámpara nueva se refleja directamente en el monitor. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m22:aula-03:rt:a": "Giro el monitor por mi cuenta para evitar el reflejo",
          "option:rtg-2026:m22:aula-03:rt:b": "Informo del reflejo y dejo la decisión a la supervisión",
          "option:rtg-2026:m22:aula-03:rt:c": "Lo ignoro porque el archivo de imagen no cambia",
          "option:rtg-2026:m22:aula-03:rt:d": "Subo el brillo de la pantalla hasta tapar el reflejo"
        },
        "feedback": {
          "correct": "Exacto: informas el reflejo y dejas que la supervisión decida cómo resolver la iluminación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m22:aula-04": {
      "hook": "Completa la frase: la lista de trabajo muestra la solicitud programada en el...",
      "guided": {
        "prompt": "¿En qué etapa aparece la solicitud para quien va a adquirir la imagen?",
        "options": {
          "option:rtg-2026:m22:aula-04:rg:a": "En el archivo de imágenes tras el examen",
          "option:rtg-2026:m22:aula-04:rg:b": "En la estación de visualización antes del examen",
          "option:rtg-2026:m22:aula-04:rg:c": "En el encabezado DICOM de una imagen no tomada",
          "option:rtg-2026:m22:aula-04:rg:d": "En la lista de trabajo del equipo de rayos X"
        },
        "feedback": {
          "correct": "Exacto: la lista de trabajo presenta la solicitud para seleccionar el examen.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "¿Qué etapa envía la imagen completada al archivo de imágenes?",
        "options": {
          "option:rtg-2026:m22:aula-04:rt:a": "La lista de trabajo",
          "option:rtg-2026:m22:aula-04:rt:b": "El equipo de rayos X",
          "option:rtg-2026:m22:aula-04:rt:c": "La estación de visualización",
          "option:rtg-2026:m22:aula-04:rt:d": "El registro y la solicitud"
        },
        "feedback": {
          "correct": "Exacto: el equipo añade los datos de adquisición y transmite el archivo DICOM.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m22:aula-05": {
      "hook": "Completa la frase: con compresión sin pérdida, la imagen restaurada vuelve...",
      "guided": {
        "prompt": "¿Qué devuelve la compresión sin pérdida al abrir el archivo?",
        "options": {
          "option:rtg-2026:m22:aula-05:rg:a": "Una imagen con parte de los datos eliminados",
          "option:rtg-2026:m22:aula-05:rg:b": "Un archivo siempre menor que cualquier otro método",
          "option:rtg-2026:m22:aula-05:rg:c": "Una imagen idéntica al original",
          "option:rtg-2026:m22:aula-05:rg:d": "Una imagen sin el nombre del paciente"
        },
        "feedback": {
          "correct": "Exacto: la compresión sin pérdida conserva intacto cada valor de píxel.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "¿Quién decide cuánta compresión con pérdida se permite para un estudio determinado?",
        "options": {
          "option:rtg-2026:m22:aula-05:rt:a": "El servicio, mediante sus normas",
          "option:rtg-2026:m22:aula-05:rt:b": "Quien exporta la copia, cada vez",
          "option:rtg-2026:m22:aula-05:rt:c": "El fabricante del monitor de la estación",
          "option:rtg-2026:m22:aula-05:rt:d": "El archivo de imágenes por sí solo"
        },
        "feedback": {
          "correct": "Exacto: quien exporta un estudio sigue las normas establecidas por el servicio.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m22:aula-06": {
      "hook": "Completa la frase: ante una caída del sistema, aviso, describo y sigo el...",
      "guided": {
        "prompt": "¿Qué sigues cuando se cae un sistema en el recorrido de la solicitud?",
        "options": {
          "option:rtg-2026:m22:aula-06:rg:a": "El atajo que parezca más rápido en ese instante",
          "option:rtg-2026:m22:aula-06:rg:b": "El procedimiento escrito de contingencia del servicio",
          "option:rtg-2026:m22:aula-06:rg:c": "La rutina del turno anterior recordada de memoria",
          "option:rtg-2026:m22:aula-06:rg:d": "La rutina que viste antes en otro centro"
        },
        "feedback": {
          "correct": "Exacto: el servicio define el procedimiento por escrito y tú lo sigues.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "La estación de visualización no abre, aunque el archivo sigue guardando imágenes. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m22:aula-06:rt:a": "Aviso a la supervisión y describo qué dejó de abrir",
          "option:rtg-2026:m22:aula-06:rt:b": "Repito la radiografía para tener otra copia de la imagen",
          "option:rtg-2026:m22:aula-06:rt:c": "Copio los estudios en una memoria USB personal",
          "option:rtg-2026:m22:aula-06:rt:d": "Fusiono los estudios del paciente en otro archivo"
        },
        "feedback": {
          "correct": "Exacto: avisas y describes, y el procedimiento del servicio orienta los pasos siguientes.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
