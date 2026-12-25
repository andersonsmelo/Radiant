// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M05_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m05",
  "unitId": "unit:rtg-2026:m05",
  "contentVersion": "rtg-2026-m05-v1",
  "locale": "es",
  "materialSha256": "b458f7ef2e258d78678a1711303172bd7d9527f8545086fc59f3bbf1ed84beb0",
  "presentation": {
    "title": "Formación de la imagen digital",
    "description": "De la señal en el detector al archivo trazable: cómo se adquiere, muestrea, procesa, muestra y almacena la imagen digital sin confundir brillo en pantalla con dosis.",
    "unitTitle": "Formación de la imagen digital",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Formación de la imagen digital."
    }
  },
  "activities": {
    "activity:rtg-2026:m05:aula-01": {
      "step:rtg-2026:m05:aula-01:abertura": {
        "kind": "presentation",
        "title": "Del detector al archivo",
        "body": "Ordena los pasos que llevan la señal desde el detector hasta la imagen archivada.",
        "dialogue": {
          "setting": "Sala de radiografía del laboratorio didáctico",
          "lines": [
            {
              "text": "Entiendo cómo toma una foto mi teléfono. Aquí el haz atraviesa el maniquí y en segundos aparece una imagen. ¿Qué pasa en medio?"
            },
            {
              "text": "El detector capta la señal, la electrónica la convierte en números y el equipo prepara la imagen que ves."
            },
            {
              "text": "Sigamos la señal desde el detector hasta el archivo. ¿En qué punto se convierte en números?"
            }
          ]
        }
      },
      "step:rtg-2026:m05:aula-01:conceito": {
        "kind": "presentation",
        "title": "Etapas de la imagen digital",
        "body": "Tras atravesar el cuerpo, el haz de rayos X llega al detector con distintas intensidades. En un detector de panel plano indirecto, un centelleador convierte los rayos X en luz y un fotodiodo transforma la luz en carga eléctrica. En la conversión directa, un semiconductor como el selenio amorfo genera carga a partir de los rayos X sin pasar por luz. En radiografía computarizada (CR), una placa de imagen (placa de fósforo fotoestimulable) guarda la señal hasta que un láser la lee. Luego la señal se digitaliza, se corrige, se procesa, se muestra y se archiva. Adquisición, procesamiento y visualización son etapas separadas.",
        "keyPoints": [
          "Conversión indirecta: rayos X, luego luz y carga. Directa: carga a partir de rayos X.",
          "La señal se digitaliza, se corrige y se procesa antes de mostrarse en pantalla.",
          "Adquisición, procesamiento y visualización son etapas separadas."
        ]
      },
      "interaction:rtg-2026:m05:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En M04 seguiste el recorrido del haz por el cuerpo. ¿Qué llega al detector?",
        "help": "Piensa en una sombra: ¿por qué una zona del detector recibe menos radiación que la contigua?",
        "feedback": {
          "correct": "Exacto. Cada punto del detector recibe distinta cantidad de radiación según lo que atravesó el haz, y el detector convierte ese patrón en señal.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En M04 seguiste el recorrido del haz por el cuerpo. ¿Qué llega al detector?",
        "options": {
          "option:rtg-2026:m05:aula-01:i1:a": {
            "label": "Un haz sin cambios directo desde el tubo",
            "explanation": "Un haz sin cambios produciría una señal uniforme. Cada tejido atenúa una fracción distinta del haz."
          },
          "option:rtg-2026:m05:aula-01:i1:b": {
            "label": "Un haz cuya intensidad varía según la atenuación",
            "explanation": "Exacto. Cada punto del detector recibe distinta cantidad de radiación según lo que atravesó el haz, y el detector convierte ese patrón en señal."
          },
          "option:rtg-2026:m05:aula-01:i1:c": {
            "label": "Solo radiación dispersa, pues el haz primario se absorbe por completo",
            "explanation": "Parte del haz primario atraviesa el cuerpo y transporta la información de la imagen. La radiación dispersa también llega y degrada la imagen."
          },
          "option:rtg-2026:m05:aula-01:i1:d": {
            "label": "Luz visible emitida dentro del cuerpo durante la exposición",
            "explanation": "En algunos detectores sí se genera luz visible, pero el cuerpo no emite luz visible durante una radiografía."
          }
        }
      },
      "interaction:rtg-2026:m05:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: En un detector de panel plano indirecto, ordena las etapas desde los rayos X hasta la imagen lista para visualizarse.",
        "help": "Sigue cómo cambia la señal: radiación, luz, carga eléctrica y luego números.",
        "feedback": {
          "correct": "Seguiste la señal de rayos X a luz, luego a carga y a números. La corrección y el procesamiento preparan la imagen que ves.",
          "incorrect": "En un panel indirecto, la luz precede a la carga. El sistema digitaliza la carga antes de procesar los datos."
        },
        "prompt": "En un detector de panel plano indirecto, ordena las etapas desde los rayos X hasta la imagen lista para visualizarse.",
        "items": {
          "item:rtg-2026:m05:aula-01:i2:5": "El sistema corrige y procesa los datos para presentación",
          "item:rtg-2026:m05:aula-01:i2:4": "La carga se lee fila por fila y se digitaliza",
          "item:rtg-2026:m05:aula-01:i2:3": "El fotodiodo convierte la luz en carga eléctrica",
          "item:rtg-2026:m05:aula-01:i2:1": "Los rayos X atraviesan el cuerpo y llegan al centelleador",
          "item:rtg-2026:m05:aula-01:i2:2": "El centelleador convierte los rayos X en luz"
        }
      },
      "interaction:rtg-2026:m05:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada componente con su función en la formación de la imagen.",
        "help": "¿Qué entra en cada componente y qué sale de él?",
        "feedback": {
          "correct": "Separaste las tres vías: indirecta con centelleador y fotodiodo, directa con selenio amorfo y CR con placa leída por láser.",
          "incorrect": "La conversión indirecta usa luz. La directa genera carga a partir de rayos X. En CR, la placa guarda la señal para leerla después."
        },
        "prompt": "Relaciona cada componente con su función en la formación de la imagen.",
        "pairs": {
          "pair:rtg-2026:m05:aula-01:i3:1": {
            "left": "Centelleador, como el yoduro de cesio",
            "right": "Convierte los rayos X en luz"
          },
          "pair:rtg-2026:m05:aula-01:i3:2": {
            "left": "Fotodiodo",
            "right": "Convierte la luz en carga eléctrica"
          },
          "pair:rtg-2026:m05:aula-01:i3:3": {
            "left": "Selenio amorfo",
            "right": "Convierte los rayos X directamente en carga"
          },
          "pair:rtg-2026:m05:aula-01:i3:4": {
            "left": "Placa de imagen de CR",
            "right": "Almacena la señal hasta que un láser la lee"
          }
        }
      },
      "interaction:rtg-2026:m05:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué debe hacer Duda antes de usar ese chasis en la simulación?",
        "help": "La placa guarda la señal hasta leerse y borrarse. ¿Qué ocurre si se expone de nuevo sin borrarla?",
        "feedback": {
          "correct": "Exacto. Una placa sin borrar puede dejar una imagen fantasma sobre la nueva imagen. Revisarla primero evita una exposición repetida.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué debe hacer Duda antes de usar ese chasis en la simulación?",
        "context": "En el laboratorio, la clase usa un sistema CR con chasis. Caio explica que la placa de imagen reutilizable se borra después de leerla. Duda encuentra un chasis sin etiqueta y no sabe si la placa se leyó y borró tras el último uso.",
        "options": {
          "option:rtg-2026:m05:aula-01:i4:a": {
            "label": "Usarlo, porque el lector separa la imagen nueva de la anterior",
            "explanation": "El lector no puede separarlas. Cualquier señal residual se sumaría a la nueva imagen. Piensa en cómo se prepara la placa para reutilizarla."
          },
          "option:rtg-2026:m05:aula-01:i4:b": {
            "label": "Avisar a Caio y pedirle que revise la placa antes de exponer",
            "explanation": "Exacto. Una placa sin borrar puede dejar una imagen fantasma sobre la nueva imagen. Revisarla primero evita una exposición repetida."
          },
          "option:rtg-2026:m05:aula-01:i4:c": {
            "label": "Exponer la placa dos veces para que la nueva señal cubra la vieja",
            "explanation": "Dos exposiciones en una misma placa suman las señales y crean una doble exposición. No resuelve el problema y duplica la exposición."
          },
          "option:rtg-2026:m05:aula-01:i4:d": {
            "label": "Aumentar los factores técnicos para compensar la señal residual",
            "explanation": "Aumentar los factores técnicos eleva la exposición y deja la señal antigua en su sitio. Pide al equipo que revise la placa."
          }
        }
      },
      "interaction:rtg-2026:m05:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: La ficha de un detector indica que los rayos X generan carga en una capa de selenio amorfo y una matriz de transistores la lee. ¿Qué etapa de la conversión indirecta falta?",
        "help": "Compara la ficha con las etapas de un panel indirecto desde que llegan los rayos X.",
        "feedback": {
          "correct": "Exacto. En un panel directo, el selenio amorfo convierte los rayos X en carga sin una etapa intermedia de luz.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "La ficha de un detector indica que los rayos X generan carga en una capa de selenio amorfo y una matriz de transistores la lee. ¿Qué etapa de la conversión indirecta falta?",
        "options": {
          "option:rtg-2026:m05:aula-01:i5:a": {
            "label": "Digitalizar la señal eléctrica",
            "explanation": "Ambos tipos de panel leen y digitalizan la carga. Esa etapa es necesaria para generar cualquier imagen digital."
          },
          "option:rtg-2026:m05:aula-01:i5:b": {
            "label": "Leer la carga con una matriz de transistores",
            "explanation": "Ambos paneles usan una matriz de transistores para pasar la carga de cada elemento a la electrónica de lectura."
          },
          "option:rtg-2026:m05:aula-01:i5:c": {
            "label": "Procesar la imagen para presentación",
            "explanation": "En ambos tipos de detector los datos se procesan tras la digitalización. La diferencia ocurre antes, durante la conversión."
          },
          "option:rtg-2026:m05:aula-01:i5:d": {
            "label": "Convertir los rayos X en luz",
            "explanation": "Exacto. En un panel directo, el selenio amorfo convierte los rayos X en carga sin una etapa intermedia de luz."
          }
        }
      },
      "step:rtg-2026:m05:aula-01:fecho": {
        "kind": "presentation",
        "title": "Sigue la señal",
        "body": "Ya puedes seguir la señal por detección, conversión en carga, digitalización, corrección, procesamiento, visualización y archivo. También distingues conversión indirecta, conversión directa y CR según el recorrido de la señal.",
        "dialogue": {
          "lines": [
            {
              "text": "Cuando una imagen se vea extraña, pregúntate en qué etapa pudo originarse el problema."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m05:aula-02": {
      "step:rtg-2026:m05:aula-02:abertura": {
        "kind": "presentation",
        "title": "Píxeles, matriz y campo de visión",
        "body": "Usa una cuadrícula simple para relacionar tamaño de píxel, matriz y campo de visión.",
        "dialogue": {
          "setting": "Estación de trabajo del laboratorio didáctico",
          "lines": [
            {
              "text": "Acerqué la radiografía de práctica y se volvió un montón de cuadritos pequeños."
            },
            {
              "text": "Cada cuadrito es un píxel y guarda un número. Su tamaño depende de dos cosas. ¿Te animas a adivinar?"
            },
            {
              "text": "¿Qué área cubre la imagen y cuántos cuadritos caben a lo ancho?"
            },
            {
              "text": "Buena idea. Probémoslo en una cuadrícula para ver qué ocurre."
            }
          ]
        }
      },
      "step:rtg-2026:m05:aula-02:conceito": {
        "kind": "presentation",
        "title": "La imagen es una cuadrícula de números",
        "body": "Una imagen digital es una cuadrícula de píxeles. Cada uno almacena la señal promedio de esa área. La matriz indica cuántos píxeles hay en cada dirección y el campo de visión indica cuánta área cubre la imagen. Divide el ancho del campo por los píxeles de ese lado: un campo de 20 cm con 1000 píxeles da 0,2 mm por píxel. Con el campo fijo, una matriz mayor produce píxeles más pequeños que muestran detalles más finos. La profundidad de bits define cuántos valores almacena cada píxel: con n bits hay 2 elevado a n valores; con 8 bits, 256 niveles de gris.",
        "keyPoints": [
          "El tamaño del píxel es el ancho del campo dividido por los píxeles de ese lado.",
          "Una matriz mayor con el mismo campo de visión da píxeles más pequeños.",
          "Con n bits, cada píxel almacena 2 elevado a n valores."
        ]
      },
      "interaction:rtg-2026:m05:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Convierte unidades para comparar tamaños de píxel como en M03. ¿Cuántos micrómetros equivalen a 0,2 mm?",
        "help": "Un milímetro equivale a 1000 micrómetros.",
        "feedback": {
          "correct": "Exacto. Al multiplicar 0,2 por 1000 obtienes 200 µm, la escala típica de los píxeles radiográficos de esta lección.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Convierte unidades para comparar tamaños de píxel como en M03. ¿Cuántos micrómetros equivalen a 0,2 mm?",
        "options": {
          "option:rtg-2026:m05:aula-02:i1:a": {
            "label": "2 µm",
            "explanation": "Eso multiplica por 10. Un milímetro tiene 1000 micrómetros. Vuelve a intentarlo con ese factor."
          },
          "option:rtg-2026:m05:aula-02:i1:b": {
            "label": "20 µm",
            "explanation": "Eso usa un factor de 100. En un milímetro hay 1000 micrómetros."
          },
          "option:rtg-2026:m05:aula-02:i1:c": {
            "label": "200 µm",
            "explanation": "Exacto. Al multiplicar 0,2 por 1000 obtienes 200 µm, la escala típica de los píxeles radiográficos de esta lección."
          },
          "option:rtg-2026:m05:aula-02:i1:d": {
            "label": "2000 µm",
            "explanation": "Eso equivale a 2 mm, diez veces el valor preguntado. Revisa la posición de la coma decimal."
          }
        }
      },
      "interaction:rtg-2026:m05:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Una imagen cubre 20 cm con 1000 píxeles de lado. ¿Qué ocurre con el tamaño del píxel si el campo sigue en 20 cm y la matriz sube a 2000 píxeles por lado?",
        "help": "Divide el ancho del campo por la nueva cantidad de píxeles y compara el resultado con el inicial.",
        "feedback": {
          "correct": "Exacto. El doble de píxeles en el mismo ancho hace que cada píxel mida la mitad.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Una imagen cubre 20 cm con 1000 píxeles de lado. ¿Qué ocurre con el tamaño del píxel si el campo sigue en 20 cm y la matriz sube a 2000 píxeles por lado?",
        "options": {
          "option:rtg-2026:m05:aula-02:i2:a": {
            "label": "Se reduce a la mitad, de 0,2 mm a 0,1 mm",
            "explanation": "Exacto. El doble de píxeles en el mismo ancho hace que cada píxel mida la mitad."
          },
          "option:rtg-2026:m05:aula-02:i2:b": {
            "label": "Se duplica, de 0,2 mm a 0,4 mm",
            "explanation": "El píxel se duplicaría si la matriz bajara a 500. Aquí la matriz aumenta, así que el mismo ancho se divide en más partes."
          },
          "option:rtg-2026:m05:aula-02:i2:c": {
            "label": "Queda igual porque el campo no cambió",
            "explanation": "El tamaño del píxel depende de ambos valores. Más píxeles en el mismo campo implica que cada uno cubre menos."
          },
          "option:rtg-2026:m05:aula-02:i2:d": {
            "label": "Baja a un cuarto, de 0,2 mm a 0,05 mm",
            "explanation": "El área baja a un cuarto, pero la pregunta trata del lado de cada píxel, que se reduce a la mitad."
          }
        }
      },
      "interaction:rtg-2026:m05:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada configuración con su tamaño de píxel en esta cuadrícula cuadrada simplificada.",
        "help": "Convierte el ancho del campo a milímetros antes de dividirlo por los píxeles del lado.",
        "feedback": {
          "correct": "Aplicaste el mismo cálculo en los cuatro casos: ancho del campo dividido por los píxeles de un lado. Cambiar cualquiera altera el píxel.",
          "incorrect": "Convierte cada campo a milímetros. Divide 200 mm o 300 mm por el número de píxeles de un lado."
        },
        "prompt": "Relaciona cada configuración con su tamaño de píxel en esta cuadrícula cuadrada simplificada.",
        "pairs": {
          "pair:rtg-2026:m05:aula-02:i3:1": {
            "left": "Campo de 20 cm, matriz de 500 × 500",
            "right": "0,4 mm por píxel"
          },
          "pair:rtg-2026:m05:aula-02:i3:2": {
            "left": "Campo de 20 cm, matriz de 1000 × 1000",
            "right": "0,2 mm por píxel"
          },
          "pair:rtg-2026:m05:aula-02:i3:3": {
            "left": "Campo de 20 cm, matriz de 2000 × 2000",
            "right": "0,1 mm por píxel"
          },
          "pair:rtg-2026:m05:aula-02:i3:4": {
            "left": "Campo de 30 cm, matriz de 1000 × 1000",
            "right": "0,3 mm por píxel"
          }
        }
      },
      "interaction:rtg-2026:m05:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena las cuadrículas de menor a mayor tamaño de píxel. Todas cubren el mismo campo de 20 cm.",
        "help": "Piensa en qué ocurre cuando divides el mismo ancho en más o menos partes.",
        "feedback": {
          "correct": "Exacto. Con el campo fijo, la matriz mayor tiene los píxeles menores: 0,1 mm, 0,2 mm, 0,4 mm y 0,8 mm.",
          "incorrect": "Al dividir el mismo campo en más píxeles, cada píxel resulta más pequeño."
        },
        "prompt": "Ordena las cuadrículas de menor a mayor tamaño de píxel. Todas cubren el mismo campo de 20 cm.",
        "items": {
          "item:rtg-2026:m05:aula-02:i4:4": "Matriz de 250 × 250",
          "item:rtg-2026:m05:aula-02:i4:1": "Matriz de 2000 × 2000",
          "item:rtg-2026:m05:aula-02:i4:2": "Matriz de 1000 × 1000",
          "item:rtg-2026:m05:aula-02:i4:3": "Matriz de 500 × 500"
        }
      },
      "interaction:rtg-2026:m05:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué afirmación respalda la ficha del laboratorio?",
        "help": "Tamaño de la imagen y tamaño de píxel indican cosas distintas. ¿Cuál limita el detalle más pequeño?",
        "feedback": {
          "correct": "Exacto. Los píxeles más pequeños muestrean el objeto en pasos más finos, así que A puede registrar detalles menores.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué afirmación respalda la ficha del laboratorio?",
        "context": "Caio muestra dos imágenes del mismo objeto de prueba descritas en una ficha del laboratorio. La imagen A usa un receptor de imagen pequeño con píxeles de 0,1 mm. La imagen B usa un receptor grande con píxeles de 0,18 mm. Duda cree que la imagen más grande tiene mejor resolución.",
        "options": {
          "option:rtg-2026:m05:aula-02:i5:a": {
            "label": "La imagen B muestra detalles más finos porque cubre más área",
            "explanation": "Cubrir más área no mejora el detalle. Cada píxel de B representa una porción mayor del objeto."
          },
          "option:rtg-2026:m05:aula-02:i5:b": {
            "label": "Ambas muestran el mismo detalle porque el objeto es el mismo",
            "explanation": "El objeto es el mismo, pero el muestreo cambia. El tamaño del píxel limita qué detalles se registran."
          },
          "option:rtg-2026:m05:aula-02:i5:c": {
            "label": "La A puede mostrar detalles más finos por tener píxeles menores",
            "explanation": "Exacto. Los píxeles más pequeños muestrean el objeto en pasos más finos, así que A puede registrar detalles menores."
          },
          "option:rtg-2026:m05:aula-02:i5:d": {
            "label": "No se puede comparar sin conocer la técnica de exposición",
            "explanation": "La técnica influye en factores como el ruido. Aquí se compara el límite de muestreo, que depende del tamaño de píxel indicado en la ficha."
          }
        }
      },
      "step:rtg-2026:m05:aula-02:fecho": {
        "kind": "presentation",
        "title": "Calcula tamaño de píxel y profundidad de bits",
        "body": "Ya puedes calcular el tamaño de píxel a partir del campo de visión y la matriz, predecir qué pasa al cambiar cualquiera de los dos y hallar cuántos valores admite una profundidad de bits.",
        "dialogue": {
          "lines": [
            {
              "text": "Píxeles más pequeños muestran detalles más finos. La próxima lección explica cómo encaja esto en la calidad global."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m05:aula-03": {
      "step:rtg-2026:m05:aula-03:abertura": {
        "kind": "presentation",
        "title": "Contraste, ruido y resolución",
        "body": "Usa descripciones de imágenes para indicar si dos imágenes difieren en contraste, ruido o nitidez.",
        "dialogue": {
          "setting": "Sala de revisión de imágenes del laboratorio didáctico",
          "lines": [
            {
              "text": "Tres imágenes del mismo maniquí: una lavada, una granulada y una borrosa. ¿Dirías que todas son simplemente malas?"
            },
            {
              "text": "Yo las llamaría malas a las tres. ¿Cómo puedo ser más específica?"
            },
            {
              "text": "Cada palabra señala un problema distinto. ¿Qué buscarías en cada imagen?"
            }
          ]
        }
      },
      "step:rtg-2026:m05:aula-03:conceito": {
        "kind": "presentation",
        "title": "Tres formas de describir la calidad de imagen",
        "body": "El contraste es la diferencia de brillo entre una estructura y su entorno: más contraste hace que destaque. El ruido es la variación aleatoria que da aspecto granulado; aumenta cuando llegan menos fotones al detector y puede ocultar estructuras de bajo contraste. La resolución espacial es la capacidad de mostrar detalles finos por separado; la borrosidad por movimiento o los píxeles grandes reducen la nitidez. Contraste, ruido y resolución varían de forma independiente: una imagen puede ser nítida y granulada, o lisa y borrosa. Describe lo que ves antes de buscar la causa.",
        "keyPoints": [
          "Contraste: diferencia de brillo entre una estructura y el fondo.",
          "Ruido: aspecto granulado aleatorio que crece con menos fotones en el detector.",
          "Buena resolución espacial: detalles finos separados; la borrosidad reduce la nitidez."
        ]
      },
      "interaction:rtg-2026:m05:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior, ¿qué pasó con el detalle más fino que podía mostrar la cuadrícula cuando los píxeles se agrandaron?",
        "help": "Recuerda las dos fichas: píxeles de 0,1 mm frente a píxeles de 0,18 mm.",
        "feedback": {
          "correct": "Exacto. Con píxeles más grandes, dos detalles cercanos caen en el mismo píxel y dejan de verse separados.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior, ¿qué pasó con el detalle más fino que podía mostrar la cuadrícula cuando los píxeles se agrandaron?",
        "options": {
          "option:rtg-2026:m05:aula-03:i1:a": {
            "label": "Mejoró porque cada píxel captó más señal",
            "explanation": "Más señal por píxel no afina el detalle. Los píxeles grandes muestrean el objeto en pasos más anchos."
          },
          "option:rtg-2026:m05:aula-03:i1:b": {
            "label": "Quedó igual porque solo el monitor influye en el detalle",
            "explanation": "El monitor muestra la imagen muestreada y no puede recuperar detalles que la cuadrícula no registró."
          },
          "option:rtg-2026:m05:aula-03:i1:c": {
            "label": "Aumentó el contraste y destacaron más los detalles",
            "explanation": "Tamaño de píxel y contraste son propiedades distintas. Recuerda las imágenes A y B de la lección anterior."
          },
          "option:rtg-2026:m05:aula-03:i1:d": {
            "label": "Empeoró porque los detalles muy finos se fusionaron",
            "explanation": "Exacto. Con píxeles más grandes, dos detalles cercanos caen en el mismo píxel y dejan de verse separados."
          }
        }
      },
      "interaction:rtg-2026:m05:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Dos imágenes del mismo maniquí usan la misma tensión del tubo. La segunda usa la mitad del producto corriente-tiempo (mAs). En este modelo, ¿qué esperas en la segunda?",
        "help": "El valor de mAs controla el número de fotones. ¿Qué propiedad depende de cuántos llegan al detector?",
        "feedback": {
          "correct": "Exacto. Con la mitad de fotones, la variación aleatoria destaca más y la imagen se ve más granulada, aunque el brillo casi no cambie.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Dos imágenes del mismo maniquí usan la misma tensión del tubo. La segunda usa la mitad del producto corriente-tiempo (mAs). En este modelo, ¿qué esperas en la segunda?",
        "options": {
          "option:rtg-2026:m05:aula-03:i2:a": {
            "label": "Una imagen más clara, como con película",
            "explanation": "Con película, menos exposición aclaraba la imagen. Un sistema digital reescala la señal y mantiene un brillo parecido."
          },
          "option:rtg-2026:m05:aula-03:i2:b": {
            "label": "Más aspecto granulado por llegar menos fotones al detector",
            "explanation": "Exacto. Con la mitad de fotones, la variación aleatoria destaca más y la imagen se ve más granulada, aunque el brillo casi no cambie."
          },
          "option:rtg-2026:m05:aula-03:i2:c": {
            "label": "Bordes más borrosos porque cambió el tiempo de exposición",
            "explanation": "La borrosidad viene del movimiento o del muestreo. Con un maniquí inmóvil, bajar los mAs no arrastra los bordes."
          },
          "option:rtg-2026:m05:aula-03:i2:d": {
            "label": "Más contraste porque hay menos radiación dispersa",
            "explanation": "Bajar los mAs reduce en igual proporción la radiación primaria y la dispersa. Lo que cambia es la cantidad de fotones y el ruido."
          }
        }
      },
      "interaction:rtg-2026:m05:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada descripción de imagen con la dimensión de calidad involucrada.",
        "help": "Comprueba si cada descripción habla de tonos, textura o detalle fino.",
        "feedback": {
          "correct": "Asociaste diferencias de tono al contraste, aspecto granulado al ruido y detalles fusionados a la resolución espacial.",
          "incorrect": "¿Destaca la estructura? ¿El fondo es liso o granulado? ¿Se distinguen los detalles cercanos?"
        },
        "prompt": "Relaciona cada descripción de imagen con la dimensión de calidad involucrada.",
        "pairs": {
          "pair:rtg-2026:m05:aula-03:i3:1": {
            "left": "Nódulo casi del mismo tono que el fondo",
            "right": "Bajo contraste"
          },
          "pair:rtg-2026:m05:aula-03:i3:2": {
            "left": "Nódulo mucho más oscuro que el fondo",
            "right": "Alto contraste"
          },
          "pair:rtg-2026:m05:aula-03:i3:3": {
            "left": "Aspecto granulado en toda la imagen",
            "right": "Ruido alto"
          },
          "pair:rtg-2026:m05:aula-03:i3:4": {
            "left": "Líneas finas cercanas que parecen fundirse",
            "right": "Baja resolución espacial"
          }
        }
      },
      "interaction:rtg-2026:m05:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué cambio en la calidad de imagen distingue a la segunda imagen?",
        "help": "Compara tonos, textura y bordes por separado. ¿Dónde está la diferencia?",
        "feedback": {
          "correct": "Exacto. Los bordes corridos en una dirección indican pérdida de nitidez, a menudo por movimiento durante la exposición.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué cambio en la calidad de imagen distingue a la segunda imagen?",
        "context": "Dos imágenes muestran el mismo maniquí de tórax. La imagen 1 tiene bordes costales nítidos y textura lisa. La imagen 2 mantiene la textura lisa, pero los bordes costales se ven corridos en horizontal. El brillo general es parecido.",
        "options": {
          "option:rtg-2026:m05:aula-03:i4:a": {
            "label": "El ruido, porque cambió la textura",
            "explanation": "Ambos fondos son lisos. Fíjate mejor en los bordes."
          },
          "option:rtg-2026:m05:aula-03:i4:b": {
            "label": "El contraste, porque cambió el brillo general",
            "explanation": "Las descripciones señalan un brillo general parecido. La diferencia está en la definición de los bordes."
          },
          "option:rtg-2026:m05:aula-03:i4:c": {
            "label": "La nitidez, porque los bordes se ven borrosos en una dirección",
            "explanation": "Exacto. Los bordes corridos en una dirección indican pérdida de nitidez, a menudo por movimiento durante la exposición."
          },
          "option:rtg-2026:m05:aula-03:i4:d": {
            "label": "La profundidad de bits, porque hay menos tonos de gris",
            "explanation": "No hay indicios de menos niveles de gris. El arrastre de los bordes señala pérdida de nitidez."
          }
        }
      },
      "interaction:rtg-2026:m05:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué explica mejor por qué cuesta ver el disco en la imagen B?",
        "help": "Empieza por lo que cambia entre A y B según la descripción.",
        "feedback": {
          "correct": "Exacto. El contraste del disco no cambió, pero la fluctuación del fondo iguala lo que sobresale el disco. Ruido y contraste influyen juntos.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué explica mejor por qué cuesta ver el disco en la imagen B?",
        "context": "Duda compara dos imágenes de un objeto de prueba con un disco de bajo contraste. En A, el disco se ve sobre un fondo liso. En B, el disco tiene la misma diferencia respecto al fondo, pero el fondo es tan granulado que no logra ubicarlo.",
        "options": {
          "option:rtg-2026:m05:aula-03:i5:a": {
            "label": "El ruido oculta una estructura de bajo contraste",
            "explanation": "Exacto. El contraste del disco no cambió, pero la fluctuación del fondo iguala lo que sobresale el disco. Ruido y contraste influyen juntos."
          },
          "option:rtg-2026:m05:aula-03:i5:b": {
            "label": "La imagen B tiene menor resolución espacial",
            "explanation": "El caso no menciona bordes borrosos ni detalles fusionados. Observa la textura del fondo."
          },
          "option:rtg-2026:m05:aula-03:i5:c": {
            "label": "El disco tiene menor contraste en B que en A",
            "explanation": "La diferencia de brillo es la misma en ambas imágenes. Revisa qué cambió en el fondo."
          },
          "option:rtg-2026:m05:aula-03:i5:d": {
            "label": "La imagen B tiene un campo de visión mayor",
            "explanation": "No hay cambio en el campo de visión. ¿Qué propiedad del fondo difiere entre A y B?"
          }
        }
      },
      "step:rtg-2026:m05:aula-03:fecho": {
        "kind": "presentation",
        "title": "Nombra la diferencia",
        "body": "Ya puedes describir si dos imágenes difieren en contraste, ruido o nitidez. Cualquiera de estas dimensiones puede variar por separado.",
        "dialogue": {
          "lines": [
            {
              "text": "\"Imagen mala\" no orienta a nadie. \"Granulada pero nítida\" nos dice dónde buscar."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m05:aula-04": {
      "step:rtg-2026:m05:aula-04:abertura": {
        "kind": "presentation",
        "title": "Procesamiento y presentación",
        "body": "Distinguir qué información procede del detector y qué cambios son ajustes de visualización.",
        "dialogue": {
          "setting": "Estación de visualización del laboratorio didáctico",
          "lines": [
            {
              "text": "Moví el ratón y toda la imagen se oscureció. ¿Arruiné el examen de práctica?"
            },
            {
              "text": "Tranquila. Ajustaste la ventana de visualización. Veamos qué cambió de verdad."
            },
            {
              "text": "Están los datos y está cómo se ven. ¿Cuál de los dos crees que cambia con el ratón?"
            }
          ]
        }
      },
      "step:rtg-2026:m05:aula-04:conceito": {
        "kind": "presentation",
        "title": "Los datos de la imagen y lo que ves",
        "body": "Tras las correcciones del detector, la imagen aún es \"para procesamiento\". El procesamiento ajusta el contraste, aplica realce de bordes y reduce el ruido según la región anatómica elegida, generando una imagen \"para presentación\". En pantalla, una tabla de consulta (LUT) convierte valores de píxel en brillo. El nivel de ventana fija el valor mostrado en gris medio y el ancho de ventana define el rango visible: una ventana estrecha aumenta el contraste en pantalla sin alterar los datos guardados. Donde el detector saturó, todos los píxeles alcanzan el máximo y ningún ajuste recupera la información perdida.",
        "keyPoints": [
          "Los datos adquiridos y la apariencia mostrada son independientes.",
          "El nivel de ventana cambia el brillo; el ancho cambia el contraste en pantalla.",
          "Ajustar la ventana no recupera información perdida por saturación."
        ]
      },
      "interaction:rtg-2026:m05:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la secuencia de M05.01, ¿qué etapa sigue a las correcciones del detector y precede a la visualización?",
        "help": "Repasa el orden: digitalización, corrección y luego ¿qué va antes de la visualización?",
        "feedback": {
          "correct": "Exacto. Los datos corregidos se procesan antes de que la imagen aparezca en pantalla.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la secuencia de M05.01, ¿qué etapa sigue a las correcciones del detector y precede a la visualización?",
        "options": {
          "option:rtg-2026:m05:aula-04:i1:a": {
            "label": "Convertir los rayos X en luz",
            "explanation": "Esa conversión ocurre al inicio en un detector indirecto, antes de que la señal se vuelva números."
          },
          "option:rtg-2026:m05:aula-04:i1:b": {
            "label": "Procesamiento para presentación",
            "explanation": "Exacto. Los datos corregidos se procesan antes de que la imagen aparezca en pantalla."
          },
          "option:rtg-2026:m05:aula-04:i1:c": {
            "label": "Leer la carga desde el panel",
            "explanation": "La lectura de carga ocurre antes de la digitalización y las correcciones. Recuerda la secuencia de la primera lección."
          },
          "option:rtg-2026:m05:aula-04:i1:d": {
            "label": "Archivar la imagen",
            "explanation": "El archivado ocurre al final. ¿Qué etapa prepara los datos corregidos para la pantalla?"
          }
        }
      },
      "interaction:rtg-2026:m05:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la estación de visualización estrechas el ancho de ventana y dejas fijo el nivel. ¿Qué esperas ver?",
        "help": "El ancho de ventana determina qué rango de valores de píxel se reparte entre negro y blanco en pantalla.",
        "feedback": {
          "correct": "Exacto. Un rango más estrecho ocupa toda la escala de brillo, así que los valores cercanos se distinguen mejor.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la estación de visualización estrechas el ancho de ventana y dejas fijo el nivel. ¿Qué esperas ver?",
        "options": {
          "option:rtg-2026:m05:aula-04:i2:a": {
            "label": "Una imagen más clara con el mismo contraste",
            "explanation": "Cambiar el nivel de ventana aclara u oscurece la imagen. El ancho controla el rango de valores mostrados."
          },
          "option:rtg-2026:m05:aula-04:i2:b": {
            "label": "Menos aspecto granulado porque se filtra el ruido",
            "explanation": "La ventana reasigna tonos de gris. Una ventana estrecha incluso puede hacer el ruido más visible."
          },
          "option:rtg-2026:m05:aula-04:i2:c": {
            "label": "Más contraste entre valores cercanos del rango",
            "explanation": "Exacto. Un rango más estrecho ocupa toda la escala de brillo, así que los valores cercanos se distinguen mejor."
          },
          "option:rtg-2026:m05:aula-04:i2:d": {
            "label": "Detalles más finos porque se achican los píxeles",
            "explanation": "El tamaño de píxel se fija en la adquisición según campo y matriz. Ajustar la ventana deja la cuadrícula intacta."
          }
        }
      },
      "interaction:rtg-2026:m05:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada acción con lo que modifica.",
        "help": "¿Esto requiere otra exposición o sucede solo en la estación de visualización?",
        "feedback": {
          "correct": "Separaste tres capas: la ventana cambia la visualización, el realce cambia el procesamiento y una nueva exposición cambia lo adquirido.",
          "incorrect": "Para cada acción, verifica si afecta la visualización, el procesamiento o la adquisición. ¿Cuál exige otra exposición?"
        },
        "prompt": "Relaciona cada acción con lo que modifica.",
        "pairs": {
          "pair:rtg-2026:m05:aula-04:i3:1": {
            "left": "Aumentar el nivel de ventana",
            "right": "La imagen se ve más oscura en pantalla"
          },
          "pair:rtg-2026:m05:aula-04:i3:2": {
            "left": "Estrechar el ancho de ventana",
            "right": "Aumenta el contraste en pantalla"
          },
          "pair:rtg-2026:m05:aula-04:i3:3": {
            "left": "Aplicar realce de bordes",
            "right": "Destacan más los bordes y detalles finos"
          },
          "pair:rtg-2026:m05:aula-04:i3:4": {
            "left": "Repetir la exposición con otros factores técnicos",
            "right": "Cambian los datos adquiridos por el detector"
          }
        }
      },
      "interaction:rtg-2026:m05:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué debe hacer Duda ahora?",
        "help": "¿Ese detalle falta en la pantalla o en los datos? ¿Quién decide si se repite?",
        "feedback": {
          "correct": "Exacto. Una zona donde ninguna ventana revela detalle sugiere saturación. Describe lo que ves para que el equipo decida.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué debe hacer Duda ahora?",
        "context": "En una imagen simulada de tórax, una franja del pulmón aparece negra y uniforme. Duda prueba varias ventanas, pero no aparece ninguna estructura. Un compañero sugiere repetir de inmediato y otro quiere seguir aplicando filtros hasta que aparezca algo.",
        "options": {
          "option:rtg-2026:m05:aula-04:i4:a": {
            "label": "Repetir con factores más bajos sin consultar",
            "explanation": "Repetir implica otra exposición. Describe lo observado y avisa a la supervisión para que decida el equipo."
          },
          "option:rtg-2026:m05:aula-04:i4:b": {
            "label": "Seguir aplicando filtros hasta que aparezca algo",
            "explanation": "Si el detector saturó, no hay detalle que recuperar. Aplicar filtros puede dar apariencia de una estructura inexistente."
          },
          "option:rtg-2026:m05:aula-04:i4:c": {
            "label": "Enviar la imagen tal cual sin documentar el hallazgo",
            "explanation": "Describe la zona donde falta información para que el equipo sepa qué muestra y qué no muestra la imagen."
          },
          "option:rtg-2026:m05:aula-04:i4:d": {
            "label": "Hacer una pausa, describir la zona y llamar a su supervisora",
            "explanation": "Exacto. Una zona donde ninguna ventana revela detalle sugiere saturación. Describe lo que ves para que el equipo decida."
          }
        }
      },
      "interaction:rtg-2026:m05:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué cambió entre las dos versiones?",
        "help": "El caso indica qué se mantuvo igual y qué se cambió. ¿En qué etapa ocurrió el cambio?",
        "feedback": {
          "correct": "Exacto. El procesamiento se ajusta según la región anatómica. Usar otro protocolo cambia la apariencia sin alterar los datos adquiridos.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué cambió entre las dos versiones?",
        "context": "Caio procesa una única adquisición de un maniquí de mano con dos protocolos. Primero elige \"Mano\" y luego, a propósito, elige \"Tórax\". En la segunda versión los huesos destacan menos. Solo hubo una exposición.",
        "options": {
          "option:rtg-2026:m05:aula-04:i5:a": {
            "label": "La cantidad de radiación que llegó al detector",
            "explanation": "Ambas versiones provienen de la misma adquisición y de la misma exposición."
          },
          "option:rtg-2026:m05:aula-04:i5:b": {
            "label": "El procesamiento aplicado a los mismos datos",
            "explanation": "Exacto. El procesamiento se ajusta según la región anatómica. Usar otro protocolo cambia la apariencia sin alterar los datos adquiridos."
          },
          "option:rtg-2026:m05:aula-04:i5:c": {
            "label": "El tamaño de píxel del detector",
            "explanation": "El tamaño de píxel se define en la adquisición y es igual en ambas versiones. Recuerda qué cambió Caio."
          },
          "option:rtg-2026:m05:aula-04:i5:d": {
            "label": "La posición de la mano sobre el detector",
            "explanation": "Solo hubo una exposición con la mano en la misma posición. La diferencia apareció después."
          }
        }
      },
      "step:rtg-2026:m05:aula-04:fecho": {
        "kind": "presentation",
        "title": "Saber qué cambia la ventana",
        "body": "Ya distingues si un cambio afecta los datos adquiridos o solo la visualización, predices el efecto del nivel y del ancho de ventana y reconoces cuándo ningún ajuste recupera información perdida.",
        "dialogue": {
          "lines": [
            {
              "text": "Si la imagen se ve clara u oscura, pregúntate si son los datos o lo que hace la ventana."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m05:aula-05": {
      "step:rtg-2026:m05:aula-05:abertura": {
        "kind": "presentation",
        "title": "DICOM, PACS y trazabilidad",
        "body": "En un estudio simulado, identificar al paciente y la serie y rastrear el recorrido del archivo.",
        "dialogue": {
          "setting": "Recepción simulada del servicio de imagen",
          "lines": [
            {
              "text": "Ayer me hicieron una radiografía de la mano. ¿Cómo la verá mi médico si no me entregaron ninguna placa?",
              "name": "Sra. Marta"
            },
            {
              "text": "Queda guardada en el sistema de imágenes, Sra. Marta. Confirmaré con el equipo cómo puede consultarla su médico."
            },
            {
              "text": "Bien. ¿Qué debe ser exacto desde el inicio para encontrar la imagen correcta dentro de ese sistema?"
            }
          ]
        }
      },
      "step:rtg-2026:m05:aula-05:conceito": {
        "kind": "presentation",
        "title": "Cómo se identifican y almacenan las imágenes",
        "body": "El formato DICOM es el estándar internacional para imágenes médicas y su información asociada. Un archivo DICOM incluye la imagen y un encabezado con nombre e identificador del paciente, fecha, modalidad y factores de adquisición. La jerarquía es paciente, estudio, serie e imagen: un estudio agrupa series, y una serie agrupa imágenes del mismo equipo y modalidad. Estudios, series e imágenes tienen identificadores únicos. El sistema PACS archiva y distribuye las imágenes. La lista de trabajo (Modality Worklist) envía los datos de la solicitud desde el sistema de información al equipo sin volver a escribirlos.",
        "keyPoints": [
          "La jerarquía es paciente, estudio, serie e imagen.",
          "El encabezado DICOM guarda la identificación del paciente y los datos de adquisición.",
          "El sistema PACS archiva y distribuye; la lista de trabajo evita volver a escribir datos."
        ]
      },
      "interaction:rtg-2026:m05:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En M02 comprobaste lateralidad y marcadores de lado. ¿Por qué sigue importando colocar el marcador de lado al adquirir una imagen digital?",
        "help": "El marcador se coloca antes de exponer. ¿Qué puede ocurrirle luego a la imagen sin dejar pista evidente?",
        "feedback": {
          "correct": "Exacto. Exponer un chasis CR al revés puede invertir derecha e izquierda. El marcador puesto en la adquisición permanece como referencia.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En M02 comprobaste lateralidad y marcadores de lado. ¿Por qué sigue importando colocar el marcador de lado al adquirir una imagen digital?",
        "options": {
          "option:rtg-2026:m05:aula-05:i1:a": {
            "label": "Derecha e izquierda pueden invertirse sin aviso",
            "explanation": "Exacto. Exponer un chasis CR al revés puede invertir derecha e izquierda. El marcador puesto en la adquisición permanece como referencia."
          },
          "option:rtg-2026:m05:aula-05:i1:b": {
            "label": "Aumenta el contraste de la región estudiada",
            "explanation": "El marcador de lado registra la lateralidad en la adquisición. El contraste es una propiedad aparte."
          },
          "option:rtg-2026:m05:aula-05:i1:c": {
            "label": "No se puede guardar el archivo sin marcador de lado",
            "explanation": "El sistema guarda el archivo igualmente. El riesgo es perder la referencia de lateralidad."
          },
          "option:rtg-2026:m05:aula-05:i1:d": {
            "label": "Reduce el ruido cerca de los bordes",
            "explanation": "El ruido depende de los fotones que llegan al detector. Piensa en qué registra un marcador de lado."
          }
        }
      },
      "interaction:rtg-2026:m05:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los niveles DICOM desde el más amplio hasta el más específico.",
        "help": "Empieza por quien puede tener varios exámenes y termina en la unidad que guarda los píxeles.",
        "feedback": {
          "correct": "Exacto. Un paciente puede tener varios estudios; cada estudio contiene series y cada serie agrupa imágenes.",
          "incorrect": "Piensa qué contiene a qué: una serie pertenece a un estudio, y un estudio pertenece a un paciente."
        },
        "prompt": "Ordena los niveles DICOM desde el más amplio hasta el más específico.",
        "items": {
          "item:rtg-2026:m05:aula-05:i2:2": "Estudio",
          "item:rtg-2026:m05:aula-05:i2:3": "Serie",
          "item:rtg-2026:m05:aula-05:i2:4": "Imagen",
          "item:rtg-2026:m05:aula-05:i2:1": "Paciente"
        }
      },
      "interaction:rtg-2026:m05:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada dato del encabezado con el nivel que identifica.",
        "help": "¿Cada dato corresponde a una persona, al examen completo, a un grupo de imágenes o a una sola?",
        "feedback": {
          "correct": "Asociaste cada dato a su nivel. Esa estructura permite hallar una imagen concreta entre miles.",
          "incorrect": "Repasa la jerarquía: la solicitud se vincula al estudio, la modalidad a la serie y cada imagen tiene su propio identificador."
        },
        "prompt": "Relaciona cada dato del encabezado con el nivel que identifica.",
        "pairs": {
          "pair:rtg-2026:m05:aula-05:i3:1": {
            "left": "Nombre e identificador del paciente",
            "right": "Paciente"
          },
          "pair:rtg-2026:m05:aula-05:i3:2": {
            "left": "Número de acceso que identifica la solicitud",
            "right": "Estudio"
          },
          "pair:rtg-2026:m05:aula-05:i3:3": {
            "left": "Modalidad y número de serie",
            "right": "Serie"
          },
          "pair:rtg-2026:m05:aula-05:i3:4": {
            "left": "Identificador único de instancia",
            "right": "Imagen"
          }
        }
      },
      "interaction:rtg-2026:m05:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué debe hacer Duda?",
        "help": "La imagen hereda los datos elegidos en la lista de trabajo. ¿Qué ocurre si pertenecen a otra persona?",
        "feedback": {
          "correct": "Exacto. Nombre y fecha de nacimiento distintos sugieren otro registro. Duda debe hacer una pausa y llamar al equipo antes de exponer.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué debe hacer Duda?",
        "context": "Duda selecciona \"Marta S. Lima\" en la lista de trabajo. La pulsera de la paciente simulada dice \"Marta S. Lins\" y muestra otra fecha de nacimiento. Todavía no se realizó ninguna exposición. Un compañero sugiere editar el nombre después.",
        "options": {
          "option:rtg-2026:m05:aula-05:i4:a": {
            "label": "Tomar la imagen y editar el encabezado después",
            "explanation": "La imagen quedaría vinculada a otra persona y editar registros por cuenta propia está fuera del papel de Duda. Resuelve la discrepancia antes."
          },
          "option:rtg-2026:m05:aula-05:i4:b": {
            "label": "Hacer una pausa e informar la discrepancia al equipo",
            "explanation": "Exacto. Nombre y fecha de nacimiento distintos sugieren otro registro. Duda debe hacer una pausa y llamar al equipo antes de exponer."
          },
          "option:rtg-2026:m05:aula-05:i4:c": {
            "label": "Crear un registro nuevo por su cuenta y seguir",
            "explanation": "Crear un registro manualmente puede duplicar o mezclar historias clínicas. La lista de trabajo evita la escritura manual."
          },
          "option:rtg-2026:m05:aula-05:i4:d": {
            "label": "Elegir el nombre más parecido de la lista y seguir",
            "explanation": "Un nombre parecido no confirma la identidad. Con dos identificadores que discrepan, continuar arriesga estudiar al paciente equivocado."
          }
        }
      },
      "interaction:rtg-2026:m05:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: Antes de considerar una repetición, ¿cómo debes rastrear el archivo?",
        "help": "El archivo se envió. ¿Qué datos te ayudarían a encontrarlo?",
        "feedback": {
          "correct": "Exacto. Busca por nombre, fecha, modalidad e identificador antes de pensar en otra exposición. Si no aparece, informa lo hallado al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Antes de considerar una repetición, ¿cómo debes rastrear el archivo?",
        "context": "Días después de una simulación, la imagen de muñeca de un maniquí no aparece en la estación de visualización. Un compañero sugiere repetir la exposición. Caio recuerda que la imagen se envió al sistema PACS aquel día.",
        "options": {
          "option:rtg-2026:m05:aula-05:i5:a": {
            "label": "Repetir la exposición porque es más rápido que buscar",
            "explanation": "Eso supone exponer de nuevo cuando el problema puede ser solo localizar el archivo. Busca primero el archivo existente."
          },
          "option:rtg-2026:m05:aula-05:i5:b": {
            "label": "Reprocesar otra imagen del mismo maniquí",
            "explanation": "Otra imagen no sustituye a la que falta. Rastrea el archivo que ya se envió."
          },
          "option:rtg-2026:m05:aula-05:i5:c": {
            "label": "Buscar en el sistema PACS por nombre, fecha e identificador",
            "explanation": "Exacto. Busca por nombre, fecha, modalidad e identificador antes de pensar en otra exposición. Si no aparece, informa lo hallado al equipo."
          },
          "option:rtg-2026:m05:aula-05:i5:d": {
            "label": "Borrar estudios antiguos para liberar espacio",
            "explanation": "Borrar estudios puede destruir registros y no ayuda a encontrar la imagen. Sigue el recorrido del archivo."
          }
        }
      },
      "step:rtg-2026:m05:aula-05:fecho": {
        "kind": "presentation",
        "title": "Rastrea la imagen correcta",
        "body": "Ya puedes seguir la jerarquía de paciente a imagen, leer qué contiene un encabezado DICOM y rastrear el archivo del equipo al sistema PACS. Si los identificadores del paciente no coinciden, haz una pausa y avisa al equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "Incluso una buena imagen es un problema si queda en el paciente equivocado. Verifica la identidad antes de exponer."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m05:aula-06": {
      "step:rtg-2026:m05:aula-06:abertura": {
        "kind": "presentation",
        "title": "Dónde surgió el fallo de imagen",
        "body": "Usa una pista para ubicar la etapa probable de un fallo sin inferir dosis por la apariencia.",
        "dialogue": {
          "setting": "Revisión de imágenes del laboratorio didáctico",
          "lines": [
            {
              "text": "Hora de ser detectives. Cuatro imágenes de práctica tienen fallos. No buscamos culpables, sino la etapa donde apareció cada fallo."
            },
            {
              "text": "Esta se ve clara. ¿Eso significa que recibió menos radiación?"
            },
            {
              "text": "Quizá con película. En imagen digital, ¿qué puede decirte realmente el brillo en pantalla sobre la exposición?"
            }
          ]
        }
      },
      "step:rtg-2026:m05:aula-06:conceito": {
        "kind": "presentation",
        "title": "La pista apunta a la etapa",
        "body": "El aspecto granulado sugiere poca señal en el detector. Una línea recta apunta a un fallo de lectura o del detector. Bandas regulares sugieren interferencia entre la rejilla antidifusora y el muestreo de píxeles. Un contraste inusual apunta al procesamiento. Si la ventana corrige el brillo, el origen está en la visualización. Datos erróneos apuntan a la identificación. El brillo no mide la exposición: el sistema reescala la señal y una imagen sobreexpuesta puede verse bien. El índice de exposición estima la radiación en el detector, no la dosis al paciente, y puede alterarse si la región útil o anatómica falla. Ante dudas, describe y llama al equipo.",
        "keyPoints": [
          "Describe la pista antes de señalar la etapa.",
          "No puedes inferir exposición ni dosis a partir del brillo en pantalla.",
          "El índice de exposición estima la exposición en el detector."
        ]
      },
      "interaction:rtg-2026:m05:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Recuerda la primera lección. Ordena las etapas desde el haz hasta el archivo.",
        "help": "La señal se convierte en números antes de procesarse, y el procesamiento prepara la visualización.",
        "feedback": {
          "correct": "Usa esta secuencia como mapa. Cada fallo de esta lección se puede rastrear a una etapa del proceso.",
          "incorrect": "Sigue la señal desde la detección y conversión a números hasta corrección, procesamiento, visualización y archivo."
        },
        "prompt": "Recuerda la primera lección. Ordena las etapas desde el haz hasta el archivo.",
        "items": {
          "item:rtg-2026:m05:aula-06:i1:1": "Detección y conversión de la señal",
          "item:rtg-2026:m05:aula-06:i1:2": "Digitalización y correcciones",
          "item:rtg-2026:m05:aula-06:i1:3": "Procesamiento para presentación",
          "item:rtg-2026:m05:aula-06:i1:5": "Archivo en el sistema PACS",
          "item:rtg-2026:m05:aula-06:i1:4": "Visualización en pantalla"
        }
      },
      "interaction:rtg-2026:m05:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada pista con la etapa donde probablemente comenzó el fallo.",
        "help": "¿La pista pudo originarse en la señal, el lector, la pantalla o el registro del paciente?",
        "feedback": {
          "correct": "Asociaste cada pista a su etapa probable. Primero describe lo que ves y luego rastrea su origen.",
          "incorrect": "¿La pista se refiere a la intensidad de la señal, la lectura, la visualización o la historia clínica?"
        },
        "prompt": "Relaciona cada pista con la etapa donde probablemente comenzó el fallo.",
        "pairs": {
          "pair:rtg-2026:m05:aula-06:i2:1": {
            "left": "Aspecto granulado en toda la imagen",
            "right": "Adquisición: señal débil en el detector"
          },
          "pair:rtg-2026:m05:aula-06:i2:2": {
            "left": "Línea brillante y recta a través de la imagen",
            "right": "Lectura de la placa o detector"
          },
          "pair:rtg-2026:m05:aula-06:i2:3": {
            "left": "Imagen oscura que la ventana corrige",
            "right": "Visualización"
          },
          "pair:rtg-2026:m05:aula-06:i2:4": {
            "left": "Imagen archivada bajo otro paciente",
            "right": "Identificación y archivo"
          }
        }
      },
      "interaction:rtg-2026:m05:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cuál es la etapa más probable de este fallo?",
        "help": "El patrón no sigue la anatomía del maniquí. ¿Qué otro elemento tiene una estructura regular?",
        "feedback": {
          "correct": "Exacto. Muestrear las láminas regulares de una rejilla fija puede generar un patrón de interferencia moiré en la imagen.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cuál es la etapa más probable de este fallo?",
        "context": "Se obtuvo una imagen CR lateral de un maniquí de cráneo con rejilla antidifusora fija. Bandas onduladas regulares cubren toda la imagen sin seguir la anatomía. El ruido es normal, los bordes son nítidos y la identificación del paciente es correcta.",
        "options": {
          "option:rtg-2026:m05:aula-06:i3:a": {
            "label": "Visualización: la ventana es demasiado estrecha",
            "explanation": "Una ventana estrecha cambia cómo se ven los grises, pero no crea un patrón regular sobre toda la imagen."
          },
          "option:rtg-2026:m05:aula-06:i3:b": {
            "label": "Identificación: el estudio quedó en la serie equivocada",
            "explanation": "En este caso la identificación es correcta. La pista visual está en la propia imagen."
          },
          "option:rtg-2026:m05:aula-06:i3:c": {
            "label": "Movimiento: el maniquí se movió durante la exposición",
            "explanation": "El movimiento vuelve borrosos los bordes, y aquí son nítidos. Un patrón repetitivo apunta a otra causa."
          },
          "option:rtg-2026:m05:aula-06:i3:d": {
            "label": "Muestreo: la rejilla interfirió con el muestreo de píxeles",
            "explanation": "Exacto. Muestrear las láminas regulares de una rejilla fija puede generar un patrón de interferencia moiré en la imagen."
          }
        }
      },
      "interaction:rtg-2026:m05:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué debe hacer Duda antes de la siguiente imagen?",
        "help": "¿Qué informa sobre la exposición en el detector: la apariencia de la imagen o el índice de exposición?",
        "feedback": {
          "correct": "Exacto. El índice por encima del objetivo aporta la pista que la apariencia oculta. Informarlo permite al equipo revisar la técnica.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué debe hacer Duda antes de la siguiente imagen?",
        "context": "Tres imágenes del maniquí de abdomen se ven lisas y sin ruido. En este sistema, el índice de exposición sube al llegar más radiación al detector. Duda nota que las tres lecturas superan con creces el objetivo del examen. Un compañero dice: \"Se ven geniales, mantén los mismos factores\".",
        "options": {
          "option:rtg-2026:m05:aula-06:i4:a": {
            "label": "Mantener los factores técnicos porque las imágenes se ven bien",
            "explanation": "Una imagen sobreexpuesta puede verse excelente. Guiarse solo por la apariencia deja subir la exposición sin aviso."
          },
          "option:rtg-2026:m05:aula-06:i4:b": {
            "label": "Bajar los factores por su cuenta hasta ver aspecto granulado",
            "explanation": "Volver granulada la imagen crea otro problema. La decisión corresponde al equipo: lleva las lecturas a tu supervisora."
          },
          "option:rtg-2026:m05:aula-06:i4:c": {
            "label": "Registrar los valores y avisar a su supervisora antes de seguir",
            "explanation": "Exacto. El índice por encima del objetivo aporta la pista que la apariencia oculta. Informarlo permite al equipo revisar la técnica."
          },
          "option:rtg-2026:m05:aula-06:i4:d": {
            "label": "Ajustar la ventana para que la imagen parezca menos expuesta",
            "explanation": "La ventana solo cambia la visualización; deja intactos la exposición en el detector y el índice."
          }
        }
      },
      "interaction:rtg-2026:m05:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué posibilidad concuerda con lo aprendido antes de sacar conclusiones sobre la dosis?",
        "help": "El sistema calcula el índice analizando la imagen. ¿Qué tiene de distinto esta imagen respecto a las demás?",
        "feedback": {
          "correct": "Exacto. El índice depende de la región analizada por el sistema y un implante metálico puede interferir. Describe la discrepancia al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué posibilidad concuerda con lo aprendido antes de sacar conclusiones sobre la dosis?",
        "context": "Un maniquí de rodilla contiene un implante metálico. La imagen se ve bien, pero su índice de exposición difiere mucho del de otras imágenes hechas con la misma técnica en el mismo maniquí sin implante.",
        "options": {
          "option:rtg-2026:m05:aula-06:i5:a": {
            "label": "El sistema delimitó mal la región útil de la imagen",
            "explanation": "Exacto. El índice depende de la región analizada por el sistema y un implante metálico puede interferir. Describe la discrepancia al equipo."
          },
          "option:rtg-2026:m05:aula-06:i5:b": {
            "label": "El implante metálico aumentó la dosis en todo el maniquí",
            "explanation": "El índice se refiere al detector. Con la misma técnica, no respalda esa conclusión sobre la dosis al maniquí."
          },
          "option:rtg-2026:m05:aula-06:i5:c": {
            "label": "El monitor de la estación tiene mal ajustado el brillo",
            "explanation": "El índice de exposición se calcula a partir de los datos adquiridos; el brillo del monitor no interviene."
          },
          "option:rtg-2026:m05:aula-06:i5:d": {
            "label": "El sistema PACS cambió los valores al archivar la imagen",
            "explanation": "El sistema PACS archiva los datos que recibe. El equipo de adquisición calcula el índice antes de enviar la imagen."
          }
        }
      },
      "step:rtg-2026:m05:aula-06:fecho": {
        "kind": "presentation",
        "title": "Describe, rastrea e informa",
        "body": "Ya puedes describir una pista e indicar si apunta a adquisición, lectura, procesamiento, visualización o identificación. Usa el registro para evaluar la exposición; si el índice está fuera del objetivo o tienes dudas, regístralo y llama al equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "Una imagen puede verse genial con factores equivocados. Comprueba siempre el registro de exposición."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m05:aula-01:c1": {
      "prompt": "En un detector indirecto, ¿qué recibe el fotodiodo y qué produce?",
      "options": {
        "option:rtg-2026:m05:aula-01:c1:a": "Recibe luz y produce carga eléctrica",
        "option:rtg-2026:m05:aula-01:c1:b": "Recibe rayos X y produce luz visible",
        "option:rtg-2026:m05:aula-01:c1:c": "Recibe carga eléctrica y produce valores digitales",
        "option:rtg-2026:m05:aula-01:c1:d": "Recibe valores digitales y produce tonos de gris"
      },
      "feedback": {
        "correct": "Exacto. El fotodiodo convierte la luz del centelleador en carga eléctrica, que luego se lee y digitaliza.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m05:aula-01:c2": {
      "prompt": "¿En qué momento la señal del detector pasa a ser un conjunto de números?",
      "options": {
        "option:rtg-2026:m05:aula-01:c2:a": "Cuando el haz atraviesa al paciente",
        "option:rtg-2026:m05:aula-01:c2:b": "Cuando el centelleador emite luz",
        "option:rtg-2026:m05:aula-01:c2:c": "Cuando se digitaliza la señal leída",
        "option:rtg-2026:m05:aula-01:c2:d": "Cuando se abre la imagen en el monitor"
      },
      "feedback": {
        "correct": "Exacto. La digitalización convierte la carga leída en cada elemento del detector en un valor numérico.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m05:aula-02:c1": {
      "prompt": "Una cuadrícula cubre 25 cm con 500 píxeles por lado. ¿Cuánto mide de ancho cada píxel?",
      "options": {
        "option:rtg-2026:m05:aula-02:c1:a": "0,05 mm",
        "option:rtg-2026:m05:aula-02:c1:b": "0,5 mm",
        "option:rtg-2026:m05:aula-02:c1:c": "5 mm",
        "option:rtg-2026:m05:aula-02:c1:d": "20 mm"
      },
      "feedback": {
        "correct": "Exacto. Al dividir 250 mm entre 500 píxeles obtienes 0,5 mm por píxel.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m05:aula-02:c2": {
      "prompt": "¿Cuántos valores diferentes puede almacenar un píxel con 10 bits?",
      "options": {
        "option:rtg-2026:m05:aula-02:c2:a": "10 valores",
        "option:rtg-2026:m05:aula-02:c2:b": "20 valores",
        "option:rtg-2026:m05:aula-02:c2:c": "512 valores",
        "option:rtg-2026:m05:aula-02:c2:d": "1024 valores"
      },
      "feedback": {
        "correct": "Exacto. Dos elevado a 10 equivale a 1024 valores, de 0 a 1023.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m05:aula-03:c1": {
      "prompt": "Una ficha describe una estructura con bordes nítidos y fondo liso, pero con un brillo casi igual al del tejido vecino. ¿Qué limita esta imagen?",
      "options": {
        "option:rtg-2026:m05:aula-03:c1:a": "Ruido alto",
        "option:rtg-2026:m05:aula-03:c1:b": "Baja resolución espacial",
        "option:rtg-2026:m05:aula-03:c1:c": "Bajo contraste",
        "option:rtg-2026:m05:aula-03:c1:d": "Matriz pequeña"
      },
      "feedback": {
        "correct": "Exacto. Una pequeña diferencia de brillo entre la estructura y su entorno corresponde a bajo contraste.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m05:aula-03:c2": {
      "prompt": "¿Qué descripción corresponde a una imagen con ruido alto y buena nitidez?",
      "options": {
        "option:rtg-2026:m05:aula-03:c2:a": "Bordes definidos y fondo granulado",
        "option:rtg-2026:m05:aula-03:c2:b": "Bordes corridos y fondo liso",
        "option:rtg-2026:m05:aula-03:c2:c": "Bordes definidos y fondo liso",
        "option:rtg-2026:m05:aula-03:c2:d": "Bordes corridos y fondo granulado"
      },
      "feedback": {
        "correct": "Exacto. Bordes nítidos y ruido alto pueden coexistir. El aspecto granulado señala el ruido.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m05:aula-04:c1": {
      "prompt": "Ajustas el nivel y el ancho de ventana y luego cierras la imagen. ¿Qué pasó con los valores de píxel guardados?",
      "options": {
        "option:rtg-2026:m05:aula-04:c1:a": "Permanecieron iguales",
        "option:rtg-2026:m05:aula-04:c1:b": "Se sobrescribieron con los nuevos grises",
        "option:rtg-2026:m05:aula-04:c1:c": "Se redujeron al rango mostrado en pantalla",
        "option:rtg-2026:m05:aula-04:c1:d": "Se borraron los valores fuera de la ventana"
      },
      "feedback": {
        "correct": "Exacto. La ventana controla cómo se muestran los valores en brillo sin modificar los valores guardados.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m05:aula-04:c2": {
      "prompt": "¿Qué situación no se resuelve con ventana ni procesamiento?",
      "options": {
        "option:rtg-2026:m05:aula-04:c2:a": "La imagen se ve muy oscura en pantalla",
        "option:rtg-2026:m05:aula-04:c2:b": "Valores cercanos se ven demasiado parecidos",
        "option:rtg-2026:m05:aula-04:c2:c": "El detector saturó en una zona",
        "option:rtg-2026:m05:aula-04:c2:d": "El nivel de ventana está mal ajustado"
      },
      "feedback": {
        "correct": "Exacto. Los píxeles saturados comparten el valor máximo y no queda diferencia guardada que la ventana pueda revelar.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m05:aula-05:c1": {
      "prompt": "En la jerarquía DICOM, ¿qué tienen en común las imágenes de una misma serie?",
      "options": {
        "option:rtg-2026:m05:aula-05:c1:a": "El mismo identificador único de instancia",
        "option:rtg-2026:m05:aula-05:c1:b": "Distintos pacientes estudiados el mismo día",
        "option:rtg-2026:m05:aula-05:c1:c": "La misma ventana de visualización fija en el archivo",
        "option:rtg-2026:m05:aula-05:c1:d": "El mismo estudio, equipo y modalidad"
      },
      "feedback": {
        "correct": "Exacto. Una serie agrupa imágenes de un mismo estudio adquiridas en el mismo equipo y con la misma modalidad.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m05:aula-05:c2": {
      "prompt": "¿Qué sistema almacena las imágenes y permite verlas en otros puntos de la red?",
      "options": {
        "option:rtg-2026:m05:aula-05:c2:a": "El sistema PACS",
        "option:rtg-2026:m05:aula-05:c2:b": "La lista de trabajo",
        "option:rtg-2026:m05:aula-05:c2:c": "El detector digital",
        "option:rtg-2026:m05:aula-05:c2:d": "El encabezado DICOM"
      },
      "feedback": {
        "correct": "Exacto. El sistema PACS recibe las imágenes desde los equipos, las archiva y las pone disponibles en las estaciones.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m05:aula-06:c1": {
      "prompt": "Una imagen digital se ve clara en pantalla. ¿Qué indica eso sobre la exposición?",
      "options": {
        "option:rtg-2026:m05:aula-06:c1:a": "La exposición fue menor que la necesaria",
        "option:rtg-2026:m05:aula-06:c1:b": "Nada sobre la exposición",
        "option:rtg-2026:m05:aula-06:c1:c": "La exposición fue mayor que la necesaria",
        "option:rtg-2026:m05:aula-06:c1:d": "El índice de exposición estuvo en el objetivo"
      },
      "feedback": {
        "correct": "Exacto. El procesamiento reescala la señal y la ventana regula el brillo. Una imagen clara no informa la exposición.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m05:aula-06:c2": {
      "prompt": "¿Qué informa el índice de exposición?",
      "options": {
        "option:rtg-2026:m05:aula-06:c2:a": "La dosis efectiva que recibió el paciente",
        "option:rtg-2026:m05:aula-06:c2:b": "El brillo promedio de la imagen mostrada",
        "option:rtg-2026:m05:aula-06:c2:c": "La cantidad de imágenes repetidas del estudio",
        "option:rtg-2026:m05:aula-06:c2:d": "Una estimación de la exposición en el detector"
      },
      "feedback": {
        "correct": "Exacto. Estima la radiación que llegó al detector y orienta sobre la técnica, pero no mide la dosis al paciente.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m05:aula-01": {
      "hook": "En la conversión indirecta, ¿en qué se convierten los rayos X antes de pasar a carga eléctrica?",
      "guided": {
        "prompt": "¿En qué se convierten primero los rayos X en un detector indirecto?",
        "options": {
          "option:rtg-2026:m05:aula-01:rg:a": "Carga eléctrica directa en el semiconductor",
          "option:rtg-2026:m05:aula-01:rg:b": "Luz producida por el centelleador",
          "option:rtg-2026:m05:aula-01:rg:c": "Valores digitales en la matriz del detector",
          "option:rtg-2026:m05:aula-01:rg:d": "Tonos de gris en el monitor"
        },
        "feedback": {
          "correct": "Exacto. El centelleador produce luz y el fotodiodo convierte esa luz en carga eléctrica.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En un sistema CR, la placa expuesta aún no ha llegado al lector. ¿Dónde está la información de la imagen en ese momento?",
        "options": {
          "option:rtg-2026:m05:aula-01:rt:a": "En el archivo del servicio, enviada por el chasis",
          "option:rtg-2026:m05:aula-01:rt:b": "En el monitor de la estación, lista para abrir",
          "option:rtg-2026:m05:aula-01:rt:c": "En el tubo de rayos X, hasta la siguiente exposición",
          "option:rtg-2026:m05:aula-01:rt:d": "En la placa de imagen, esperando lectura"
        },
        "feedback": {
          "correct": "Exacto. La placa de CR retiene la señal hasta que un láser la explora y luego se digitaliza.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m05:aula-02": {
      "hook": "Si el campo se mantiene igual y la matriz aumenta, ¿qué le ocurre a cada píxel?",
      "guided": {
        "prompt": "Mantienes fijo el campo de visión y aumentas la matriz. ¿Qué pasa con los píxeles?",
        "options": {
          "option:rtg-2026:m05:aula-02:rg:a": "Se achican porque el campo tiene más divisiones",
          "option:rtg-2026:m05:aula-02:rg:b": "Se agrandan porque cada píxel recibe más señal",
          "option:rtg-2026:m05:aula-02:rg:c": "Quedan igual porque solo importa el campo",
          "option:rtg-2026:m05:aula-02:rg:d": "Se oscurecen porque hay más píxeles en pantalla"
        },
        "feedback": {
          "correct": "Exacto. Más píxeles en el mismo ancho significa píxeles más pequeños.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "La profundidad de bits pasa de 8 a 9 bits. ¿Qué ocurre con el número de valores que almacena cada píxel?",
        "options": {
          "option:rtg-2026:m05:aula-02:rt:a": "Aumenta en uno, de 256 a 257",
          "option:rtg-2026:m05:aula-02:rt:b": "Se mantiene en 256 valores",
          "option:rtg-2026:m05:aula-02:rt:c": "Baja a la mitad, de 256 a 128",
          "option:rtg-2026:m05:aula-02:rt:d": "Se duplica, de 256 a 512"
        },
        "feedback": {
          "correct": "Exacto. Cada bit adicional duplica la cantidad. Dos elevado a 9 es 512.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m05:aula-03": {
      "hook": "¿Cómo llamamos al aspecto granulado que se nota más cuando llegan menos fotones al detector?",
      "guided": {
        "prompt": "¿Cómo se llama la variación aleatoria que da aspecto granulado a la imagen?",
        "options": {
          "option:rtg-2026:m05:aula-03:rg:a": "Contraste",
          "option:rtg-2026:m05:aula-03:rg:b": "Ruido",
          "option:rtg-2026:m05:aula-03:rg:c": "Borrosidad",
          "option:rtg-2026:m05:aula-03:rg:d": "Distorsión"
        },
        "feedback": {
          "correct": "Exacto. El ruido es la variación aleatoria que se hace más visible cuando llegan menos fotones al detector.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "El laboratorio compara dos imágenes de un maniquí de pelvis. La segunda recibió el doble de fotones en el detector sin otros cambios. ¿Qué cambia en este modelo?",
        "options": {
          "option:rtg-2026:m05:aula-03:rt:a": "Los bordes se ven más definidos",
          "option:rtg-2026:m05:aula-03:rt:b": "Se duplica el contraste entre hueso y tejido blando",
          "option:rtg-2026:m05:aula-03:rt:c": "Los píxeles se vuelven más pequeños",
          "option:rtg-2026:m05:aula-03:rt:d": "Disminuye el aspecto granulado"
        },
        "feedback": {
          "correct": "Exacto. Más fotones en el detector hacen menos visible la variación aleatoria y la imagen se ve más lisa.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m05:aula-04": {
      "hook": "Cuando cambias la ventana, ¿qué aspecto de la imagen se modifica?",
      "guided": {
        "prompt": "¿Qué modifica el ajuste del nivel y del ancho de ventana?",
        "options": {
          "option:rtg-2026:m05:aula-04:rg:a": "La dosis recibida durante la exposición",
          "option:rtg-2026:m05:aula-04:rg:b": "Los valores adquiridos por el detector",
          "option:rtg-2026:m05:aula-04:rg:c": "Cómo se ve la imagen en pantalla",
          "option:rtg-2026:m05:aula-04:rg:d": "El tamaño de la matriz de la imagen"
        },
        "feedback": {
          "correct": "Exacto. Nivel y ancho cambian cómo se muestran los valores, pero los valores en sí no cambian.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "El servicio guardó la imagen \"para procesamiento\" de un objeto de prueba. El equipo de física médica quiere ver los mismos datos con otro algoritmo. ¿Qué debe hacer?",
        "options": {
          "option:rtg-2026:m05:aula-04:rt:a": "Exponer de nuevo el objeto con la misma técnica",
          "option:rtg-2026:m05:aula-04:rt:b": "Reprocesar los datos guardados",
          "option:rtg-2026:m05:aula-04:rt:c": "Ajustar la ventana hasta cambiar el algoritmo",
          "option:rtg-2026:m05:aula-04:rt:d": "Cambiar el detector antes de abrir la imagen"
        },
        "feedback": {
          "correct": "Exacto. La imagen \"para procesamiento\" permite aplicar otro procesamiento después.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m05:aula-05": {
      "hook": "En DICOM, ¿qué nivel agrupa un estudio, de modo que cada unidad contiene imágenes?",
      "guided": {
        "prompt": "¿Qué nivel se sitúa entre el estudio y la imagen en la jerarquía DICOM?",
        "options": {
          "option:rtg-2026:m05:aula-05:rg:a": "El paciente",
          "option:rtg-2026:m05:aula-05:rg:b": "La serie",
          "option:rtg-2026:m05:aula-05:rg:c": "La lista de trabajo",
          "option:rtg-2026:m05:aula-05:rg:d": "El sistema PACS"
        },
        "feedback": {
          "correct": "Exacto. Un estudio contiene series, y cada serie contiene imágenes.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un compañero quiere saber qué factores de exposición se usaron en una imagen de prueba de radiografía digital (DR). La apariencia no ayuda. ¿Dónde debe mirar primero?",
        "options": {
          "option:rtg-2026:m05:aula-05:rt:a": "En el brillo general de la imagen",
          "option:rtg-2026:m05:aula-05:rt:b": "En el tamaño del archivo",
          "option:rtg-2026:m05:aula-05:rt:c": "En el encabezado DICOM de la imagen",
          "option:rtg-2026:m05:aula-05:rt:d": "En el nombre de la carpeta del equipo"
        },
        "feedback": {
          "correct": "Exacto. En los sistemas DR, los factores de exposición suelen quedar registrados en el encabezado DICOM.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m05:aula-06": {
      "hook": "¿Qué suele añadir a una imagen digital una baja exposición en el detector?",
      "guided": {
        "prompt": "¿Cómo suele manifestarse una baja exposición en el detector en una imagen digital?",
        "options": {
          "option:rtg-2026:m05:aula-06:rg:a": "Una imagen más clara, como en película",
          "option:rtg-2026:m05:aula-06:rg:b": "Más aspecto granulado",
          "option:rtg-2026:m05:aula-06:rg:c": "Una imagen más oscura, como en película",
          "option:rtg-2026:m05:aula-06:rg:d": "Líneas rectas a través de la imagen"
        },
        "feedback": {
          "correct": "Exacto. Con menos fotones en el detector, el ruido da un aspecto granulado a la imagen.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Una imagen de prueba tiene un contraste inusual. El equipo reprocesa los mismos datos con el protocolo anatómico adecuado y se normaliza sin repetir la exposición. ¿Dónde estaba el fallo?",
        "options": {
          "option:rtg-2026:m05:aula-06:rt:a": "En la adquisición del detector",
          "option:rtg-2026:m05:aula-06:rt:b": "En la identificación del paciente",
          "option:rtg-2026:m05:aula-06:rt:c": "En el archivo del sistema PACS",
          "option:rtg-2026:m05:aula-06:rt:d": "En el procesamiento"
        },
        "feedback": {
          "correct": "Exacto. Los datos adquiridos eran correctos y aplicar el protocolo de procesamiento adecuado restauró la apariencia esperada.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
