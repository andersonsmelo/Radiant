// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M03_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m03",
  "unitId": "unit:rtg-2026:m03",
  "contentVersion": "rtg-2026-m03-v1",
  "locale": "es",
  "materialSha256": "e071afc6b92fb4c35b4ad6482c3a4ecc848170669fd0b46d66c1368e452e90fd",
  "presentation": {
    "title": "Bases cuantitativas y físicas",
    "description": "Lee unidades, proporciones y gráficos, y conecta los átomos, las ondas, la electricidad y el magnetismo con el funcionamiento de las modalidades de imagen.",
    "unitTitle": "Bases cuantitativas y físicas",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Bases cuantitativas y físicas."
    }
  },
  "activities": {
    "activity:rtg-2026:m03:aula-01": {
      "step:rtg-2026:m03:aula-01:abertura": {
        "kind": "presentation",
        "title": "Unidades y órdenes de magnitud",
        "body": "Aprende a comparar mediciones comprobando la magnitud física, la unidad y el prefijo de cada valor.",
        "dialogue": {
          "setting": "Aula de práctica",
          "lines": [
            {
              "text": "Caio, anoté 80 en tiempo y 80 en tensión en la hoja de ejercicios. Es lo mismo, ¿verdad?"
            },
            {
              "text": "¿Ochenta qué? Uno era 80 ms y el otro era 80 kV. Un número sin unidad solo cuenta la mitad de la historia."
            },
            {
              "text": "Ante cada valor, pregúntate qué magnitud mide y qué unidad usa."
            }
          ]
        }
      },
      "step:rtg-2026:m03:aula-01:conceito": {
        "kind": "presentation",
        "title": "Una medición necesita número y unidad",
        "body": "Medir es comparar una magnitud con un patrón y expresarla con un número y una unidad. El SI tiene siete unidades básicas, entre ellas el segundo (s), el metro (m), el kilogramo (kg) y el amperio (A); las demás derivan de ellas. Los prefijos escalan la unidad: kilo (k) multiplica por mil, mega (M) por un millón, mili (m) divide por mil y micro (µ) por un millón. Cada factor de diez es un orden de magnitud. Por ejemplo, 0,1 s y 100 ms expresan la misma duración. Compara solo mediciones de la misma magnitud física en una unidad común.",
        "keyPoints": [
          "Toda medición necesita un número y una unidad.",
          "Un prefijo cambia la forma de escribir el valor, pero la cantidad no cambia.",
          "Comprueba que ambas mediciones correspondan a la misma magnitud física y conviértelas a la misma unidad antes de comparar."
        ]
      },
      "interaction:rtg-2026:m03:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Una receta pide 0,5 kg de harina y tu balanza de cocina mide en gramos. ¿Qué valor debe mostrar la pantalla?",
        "help": "Piensa en qué le hace el prefijo kilo al gramo.",
        "feedback": {
          "correct": "Kilo significa mil. Al multiplicar 0,5 por 1000 obtienes 500 g: es la misma cantidad de harina en otra unidad.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Una receta pide 0,5 kg de harina y tu balanza de cocina mide en gramos. ¿Qué valor debe mostrar la pantalla?",
        "options": {
          "option:rtg-2026:m03:aula-01:i1:a": {
            "label": "5 g",
            "explanation": "Eso multiplica por diez. Kilo significa mil veces la unidad, así que vuelve a calcular con ese factor."
          },
          "option:rtg-2026:m03:aula-01:i1:b": {
            "label": "50 g",
            "explanation": "Aquí usaste un factor de cien. El prefijo kilo equivale a mil; intenta de nuevo con ese factor."
          },
          "option:rtg-2026:m03:aula-01:i1:c": {
            "label": "500 g",
            "explanation": "Kilo significa mil. Al multiplicar 0,5 por 1000 obtienes 500 g: es la misma cantidad de harina en otra unidad."
          },
          "option:rtg-2026:m03:aula-01:i1:d": {
            "label": "5000 g",
            "explanation": "Eso equivaldría a 5 kg, diez veces más harina. Revisa cuántos lugares se desplaza la coma al multiplicar por 1000."
          }
        }
      },
      "interaction:rtg-2026:m03:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada prefijo del SI según el efecto que produce sobre la unidad.",
        "help": "Separa primero los prefijos que multiplican la unidad de los que la dividen.",
        "feedback": {
          "correct": "Kilo y mega aumentan la unidad; mili y micro la reducen. Cada paso de micro a mili, de mili a la unidad, de esta a kilo y de kilo a mega cambia por un factor de 1000.",
          "incorrect": "Revisa los dos símbolos parecidos: M mayúscula es mega y aumenta la unidad; m minúscula es mili y la reduce."
        },
        "prompt": "Clasifica cada prefijo del SI según el efecto que produce sobre la unidad.",
        "categories": {
          "group:rtg-2026:m03:aula-01:i2:a": "Aumenta la unidad",
          "group:rtg-2026:m03:aula-01:i2:b": "Reduce la unidad"
        },
        "items": {
          "item:rtg-2026:m03:aula-01:i2:1": "kilo (k)",
          "item:rtg-2026:m03:aula-01:i2:4": "micro (µ)",
          "item:rtg-2026:m03:aula-01:i2:3": "mili (m)",
          "item:rtg-2026:m03:aula-01:i2:2": "mega (M)"
        }
      },
      "interaction:rtg-2026:m03:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena estas duraciones de la más corta a la más larga.",
        "help": "Convierte todos los valores a la misma unidad antes de comparar.",
        "feedback": {
          "correct": "En segundos, el orden es 0,00005, luego 0,002, luego 0,1 y al final 3. El número 50 era el mayor, pero tenía el prefijo más pequeño.",
          "incorrect": "Ordenaste los números sin considerar los prefijos. Convierte las cuatro duraciones a segundos e inténtalo de nuevo."
        },
        "prompt": "Ordena estas duraciones de la más corta a la más larga.",
        "items": {
          "item:rtg-2026:m03:aula-01:i3:3": "0,1 s",
          "item:rtg-2026:m03:aula-01:i3:4": "3 s",
          "item:rtg-2026:m03:aula-01:i3:2": "2 ms",
          "item:rtg-2026:m03:aula-01:i3:1": "50 µs"
        }
      },
      "interaction:rtg-2026:m03:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué debe hacer Duda antes de usar ese valor?",
        "help": "¿Cuánto cambiaría el valor si supusieras la unidad equivocada? ¿Quién puede confirmarlo?",
        "feedback": {
          "correct": "Hacer una pausa permite que quien puede confirmar la medición la aclare. Usa el valor solo después de confirmar la unidad.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué debe hacer Duda antes de usar ese valor?",
        "context": "En la simulación, un compañero le entrega una hoja de trabajo a Duda. En la columna de tiempo figura 20 sin unidad. Casi todas las filas usan ms, pero una usa s. La Profa. Lia está en la sala contigua.",
        "options": {
          "option:rtg-2026:m03:aula-01:i4:a": {
            "label": "Suponer ms, porque es lo que usan casi todas las filas",
            "explanation": "Aunque la mayoría use ms, eso no confirma la unidad de esta fila. 20 s es 1000 veces más largo que 20 ms. Haz una pausa para verificarlo."
          },
          "option:rtg-2026:m03:aula-01:i4:b": {
            "label": "Hacer una pausa, explicar qué falta y pedir apoyo a Lia",
            "explanation": "Hacer una pausa permite que quien puede confirmar la medición la aclare. Usa el valor solo después de confirmar la unidad."
          },
          "option:rtg-2026:m03:aula-01:i4:c": {
            "label": "Anotar s en la hoja, ya que es la unidad básica",
            "explanation": "Completar la unidad por tu cuenta modifica el registro de otra persona sin confirmar el dato. Consulta a quien pueda verificarlo."
          },
          "option:rtg-2026:m03:aula-01:i4:d": {
            "label": "Seguir adelante y preguntar al final del turno",
            "explanation": "Seguir arrastra un valor incierto a los pasos siguientes. Verifica la unidad antes de usar el número."
          }
        }
      },
      "interaction:rtg-2026:m03:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Dos fichas de práctica muestran 100 kV y 100 mA. Juzga cada afirmación sobre ellas.",
        "help": "Fíjate en la letra que sigue al prefijo en cada valor.",
        "feedback": {
          "correct": "Tensión y corriente miden magnitudes diferentes. Los números solos no pueden decir qué medición es mayor.",
          "incorrect": "Alguna afirmación trató el número como si bastara. Mira la unidad que viene después del prefijo antes de comparar."
        },
        "prompt": "Dos fichas de práctica muestran 100 kV y 100 mA. Juzga cada afirmación sobre ellas.",
        "statements": {
          "statement:rtg-2026:m03:aula-01:i5:1": {
            "text": "Los voltios y los amperios miden la misma magnitud.",
            "explanation": "Falso: el voltio mide tensión y el amperio mide corriente. Son unidades de magnitudes físicas diferentes."
          },
          "statement:rtg-2026:m03:aula-01:i5:2": {
            "text": "Ambos valores son iguales porque el número es el mismo.",
            "explanation": "Falso: el número por sí solo no indica qué se midió. Comprueba primero si las unidades corresponden a la misma magnitud."
          },
          "statement:rtg-2026:m03:aula-01:i5:3": {
            "text": "Solo puedes comparar valores de la misma magnitud física.",
            "explanation": "Verdadero: solo tiene sentido decir cuál es mayor cuando ambos valores miden la misma magnitud y están en la misma unidad."
          },
          "statement:rtg-2026:m03:aula-01:i5:4": {
            "text": "El valor en kV es mayor porque kilo es más grande que mili.",
            "explanation": "Falso: los prefijos sirven para comparar mediciones de la misma magnitud; aquí una ficha muestra tensión y la otra, corriente."
          }
        }
      },
      "step:rtg-2026:m03:aula-01:fecho": {
        "kind": "presentation",
        "title": "Leer una medición antes de usarla",
        "body": "Fíjate en el número, el prefijo y la unidad. Convierte a una unidad común antes de comparar. Si falta la unidad, haz una pausa y confírmala.",
        "dialogue": {
          "lines": [
            {
              "text": "La próxima vez que alguien diga \"ochenta\", ya sabes qué preguntar: \"¿Ochenta qué?\""
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m03:aula-02": {
      "step:rtg-2026:m03:aula-02:abertura": {
        "kind": "presentation",
        "title": "Proporciones y lectura de gráficos",
        "body": "Aprende a leer los ejes y la línea de un gráfico sencillo y a identificar la relación que representa.",
        "dialogue": {
          "setting": "Laboratorio didáctico",
          "lines": [
            {
              "text": "Duda, este gráfico de práctica muestra el producto corriente-tiempo en mAs para varios tiempos con corriente fija."
            },
            {
              "text": "Veo una recta que sube, pero no sé bien qué me está diciendo."
            },
            {
              "text": "Empieza por los ejes: ¿qué hay en el eje horizontal, qué hay en el vertical y qué unidades usan?"
            }
          ]
        }
      },
      "step:rtg-2026:m03:aula-02:conceito": {
        "kind": "presentation",
        "title": "Leer la relación en el gráfico",
        "body": "Un gráfico muestra cómo cambia una magnitud cuando varía otra. Empieza por la magnitud y la unidad de cada eje. En una proporción directa, duplicar una magnitud duplica la otra; el gráfico es una recta que pasa por el origen. Su pendiente es el cambio vertical dividido entre el cambio horizontal, con su propia unidad. En una proporción inversa, duplicar una reduce la otra a la mitad. Según la ley del inverso del cuadrado, duplicar la distancia reduce la intensidad a la cuarta parte. Este modelo supone una fuente puntual que irradia por igual sin absorción en el trayecto.",
        "keyPoints": [
          "Lee la magnitud y la unidad de cada eje antes de mirar la línea.",
          "Una recta que pasa por el origen muestra una proporción directa.",
          "En el modelo de fuente puntual, duplicar la distancia reduce la intensidad a la cuarta parte."
        ]
      },
      "interaction:rtg-2026:m03:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Estás mirando un gráfico nuevo. ¿Qué debes comprobar primero en cada eje?",
        "help": "Recuerda qué le faltaba al número 80 en la hoja de ejercicios de Duda.",
        "feedback": {
          "correct": "Los números necesitan etiqueta y unidad. Así cada punto entrega una medición completa en ambos ejes.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Estás mirando un gráfico nuevo. ¿Qué debes comprobar primero en cada eje?",
        "options": {
          "option:rtg-2026:m03:aula-02:i1:a": {
            "label": "El color y el grosor de la línea",
            "explanation": "El color y el grosor ayudan a distinguir curvas, pero no indican qué se midió. Revisa los ejes para ver magnitudes y unidades."
          },
          "option:rtg-2026:m03:aula-02:i1:b": {
            "label": "La magnitud representada y su unidad",
            "explanation": "Los números necesitan etiqueta y unidad. Así cada punto entrega una medición completa en ambos ejes."
          },
          "option:rtg-2026:m03:aula-02:i1:c": {
            "label": "El número más grande al final del eje",
            "explanation": "El número mayor solo indica dónde termina la escala. Busca primero qué mide ese número."
          },
          "option:rtg-2026:m03:aula-02:i1:d": {
            "label": "El punto donde termina la línea en la hoja",
            "explanation": "El extremo de la línea es solo un punto entre muchos y todavía no sabes qué mide. Empieza por lo que representan los ejes."
          }
        }
      },
      "interaction:rtg-2026:m03:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En un ejemplo de práctica, la corriente del tubo es fija en 100 mA. En 0,1 s, el producto corriente-tiempo es 10 mAs. ¿Qué valor esperas en 0,2 s?",
        "help": "¿Qué le ocurre a un producto cuando solo uno de sus factores se duplica?",
        "feedback": {
          "correct": "Con corriente fija, duplicar el tiempo duplica los mAs. En el gráfico, eso dibuja una recta que pasa por el origen.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En un ejemplo de práctica, la corriente del tubo es fija en 100 mA. En 0,1 s, el producto corriente-tiempo es 10 mAs. ¿Qué valor esperas en 0,2 s?",
        "options": {
          "option:rtg-2026:m03:aula-02:i2:a": {
            "label": "5 mAs",
            "explanation": "Eso reduciría el producto a la mitad, como en una proporción inversa. Aquí multiplicas corriente por tiempo; revisa el cálculo."
          },
          "option:rtg-2026:m03:aula-02:i2:b": {
            "label": "10 mAs",
            "explanation": "Mantener 10 mAs ignora que el tiempo aumentó. El segundo factor se duplicó."
          },
          "option:rtg-2026:m03:aula-02:i2:c": {
            "label": "40 mAs",
            "explanation": "El resultado se cuadruplicaría en una relación cuadrática. Aquí multiplicas dos factores y solo uno se duplica."
          },
          "option:rtg-2026:m03:aula-02:i2:d": {
            "label": "20 mAs",
            "explanation": "Con corriente fija, duplicar el tiempo duplica los mAs. En el gráfico, eso dibuja una recta que pasa por el origen."
          }
        }
      },
      "interaction:rtg-2026:m03:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la frase sobre lectura de gráficos con las palabras del banco.",
        "help": "Hazte la misma pregunta en cada gráfico: ¿qué le pasa a y cuando x se duplica?",
        "feedback": {
          "correct": "Una recta por el origen muestra proporción directa. Si duplicar una magnitud reduce la otra a la mitad, es inversa. Pregunta siempre qué hace y cuando x se duplica.",
          "incorrect": "Aplica la prueba de duplicar: si x e y se duplican juntos, la proporción es directa; si duplicar x reduce y a la mitad, es inversa."
        },
        "prompt": "Completa la frase sobre lectura de gráficos con las palabras del banco.",
        "segments": [
          "Una recta que pasa por el origen indica proporción ",
          ". Si duplicar x reduce y a la mitad, la proporción es ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m03:aula-02:i3:4": "horizontal",
          "token:rtg-2026:m03:aula-02:i3:2": "inversa",
          "token:rtg-2026:m03:aula-02:i3:3": "constante",
          "token:rtg-2026:m03:aula-02:i3:1": "directa"
        }
      },
      "interaction:rtg-2026:m03:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los pasos para leer un valor en un gráfico de líneas.",
        "help": "¿Qué necesitas saber sobre los ejes antes de buscar un punto?",
        "feedback": {
          "correct": "Primero compruebas qué mide el gráfico, luego ubicas el punto y al final expresas la respuesta con su unidad.",
          "incorrect": "Leíste el punto antes de revisar qué miden los ejes. Comprueba primero magnitudes y unidades, y luego lee el valor."
        },
        "prompt": "Ordena los pasos para leer un valor en un gráfico de líneas.",
        "items": {
          "item:rtg-2026:m03:aula-02:i4:2": "Comprobar la unidad y la escala de cada eje",
          "item:rtg-2026:m03:aula-02:i4:3": "Buscar el valor pedido en el eje horizontal",
          "item:rtg-2026:m03:aula-02:i4:5": "Expresar el resultado con número y unidad",
          "item:rtg-2026:m03:aula-02:i4:4": "Subir hasta la línea y leer el eje vertical",
          "item:rtg-2026:m03:aula-02:i4:1": "Leer el título y la magnitud de cada eje"
        }
      },
      "interaction:rtg-2026:m03:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Un sensor marca 80 unidades a 1 m de una lámpara pequeña y lo mueves a 2 m. Juzga cada afirmación según el modelo de fuente puntual.",
        "help": "¿Sobre qué área se reparte la misma luz cuando la distancia se duplica?",
        "feedback": {
          "correct": "En el modelo, la luz cubre cuatro veces más área a 2 m y el sensor recibe una cuarta parte. Esto vale solo para una fuente puntual sin absorción.",
          "incorrect": "Alguna afirmación supuso una relación simple con la distancia. La luz se distribuye sobre un área que crece con el cuadrado de la distancia."
        },
        "prompt": "Un sensor marca 80 unidades a 1 m de una lámpara pequeña y lo mueves a 2 m. Juzga cada afirmación según el modelo de fuente puntual.",
        "statements": {
          "statement:rtg-2026:m03:aula-02:i5:1": {
            "text": "A 2 m, el modelo predice 20 unidades en la pantalla.",
            "explanation": "Verdadero: duplicar la distancia reduce la lectura a la cuarta parte, y 80 dividido entre cuatro da 20."
          },
          "statement:rtg-2026:m03:aula-02:i5:2": {
            "text": "A 2 m, la pantalla mostraría 40 unidades, la mitad de 80.",
            "explanation": "Falso: la mitad correspondería a una proporción inversa simple. El área crece con el cuadrado de la distancia."
          },
          "statement:rtg-2026:m03:aula-02:i5:3": {
            "text": "Más lejos, el sensor capta más luz y la lectura aumenta.",
            "explanation": "Falso: el sensor mantiene su tamaño, pero la luz se reparte sobre un área mayor y la lectura disminuye."
          },
          "statement:rtg-2026:m03:aula-02:i5:4": {
            "text": "La misma luz cubre un área cuatro veces mayor a 2 m.",
            "explanation": "Verdadero: el área crece con el cuadrado de la distancia, por eso el sensor recibe una cuarta parte."
          }
        }
      },
      "step:rtg-2026:m03:aula-02:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Empiezas a leer un gráfico por sus ejes. Observas qué sucede al duplicar una magnitud para distinguir proporción directa, inversa e inverso del cuadrado, y señalas los límites del modelo utilizado.",
        "dialogue": {
          "lines": [
            {
              "text": "Prueba la misma pregunta ante cualquier curva nueva: si una magnitud se duplica, ¿qué le pasa a la otra?"
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m03:aula-03": {
      "step:rtg-2026:m03:aula-03:abertura": {
        "kind": "presentation",
        "title": "Átomos y energía",
        "body": "Identifica las partes de un átomo en un esquema y distingue entre excitación, emisión e ionización.",
        "dialogue": {
          "setting": "Sala de estudio",
          "lines": [
            {
              "text": "Pixel, el material habla de niveles de energía, excitación e ionización. Para mí todo suena a electrones saltando."
            },
            {
              "text": "Separémoslo: ¿dónde está el electrón antes del cambio y dónde está después?"
            },
            {
              "text": "Lleva esa pregunta al esquema. Fíjate si el electrón sigue en el átomo o sale de él."
            }
          ]
        }
      },
      "step:rtg-2026:m03:aula-03:conceito": {
        "kind": "presentation",
        "title": "El núcleo y los niveles de energía",
        "body": "Un átomo tiene un núcleo diminuto con protones positivos y neutrones sin carga. Alrededor, electrones negativos ocupan niveles de energía definidos. El número atómico Z cuenta los protones y el número másico A suma protones y neutrones. Al absorber energía, un electrón pasa a un nivel superior: eso es excitación. Al volver a un nivel inferior, el átomo emite un fotón con energía igual a la diferencia. Si el electrón recibe energía suficiente para escapar, el átomo se ioniza. En esta escala la energía se mide en electronvoltios (eV); en el modelo de Bohr del hidrógeno, ionizar el estado fundamental requiere 13,6 eV.",
        "keyPoints": [
          "Z cuenta protones; A suma protones y neutrones.",
          "En la excitación, un electrón sube a un nivel superior y sigue en el átomo.",
          "En la ionización, un electrón recibe energía suficiente para salir del átomo."
        ]
      },
      "interaction:rtg-2026:m03:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: El electronvoltio (eV) es una unidad de energía. Con lo que sabes de prefijos, ¿cuántos eV hay en 1 keV?",
        "help": "Es el mismo prefijo que en kilogramo y kilovoltio.",
        "feedback": {
          "correct": "Kilo multiplica por 1000, tanto si la unidad es el gramo como si es el electronvoltio.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "El electronvoltio (eV) es una unidad de energía. Con lo que sabes de prefijos, ¿cuántos eV hay en 1 keV?",
        "options": {
          "option:rtg-2026:m03:aula-03:i1:a": {
            "label": "0,001 eV",
            "explanation": "Dividir entre 1000 correspondería a mili, con m minúscula. Aquí k representa kilo."
          },
          "option:rtg-2026:m03:aula-03:i1:b": {
            "label": "100 eV",
            "explanation": "Hecto representa un factor de cien. Comprueba de nuevo el factor del prefijo kilo."
          },
          "option:rtg-2026:m03:aula-03:i1:c": {
            "label": "1 millón de eV",
            "explanation": "Mega equivale a un millón y usa M mayúscula. La k minúscula indica otro prefijo."
          },
          "option:rtg-2026:m03:aula-03:i1:d": {
            "label": "1000 eV",
            "explanation": "Kilo multiplica por 1000, tanto si la unidad es el gramo como si es el electronvoltio."
          }
        }
      },
      "interaction:rtg-2026:m03:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la frase sobre el átomo con las palabras del banco.",
        "help": "¿Qué partículas están dentro del núcleo y cuáles están a su alrededor?",
        "feedback": {
          "correct": "Los protones y neutrones están en el núcleo, y los electrones ocupan niveles de energía alrededor. El número atómico Z cuenta los protones.",
          "incorrect": "Piensa en la ubicación y la carga: los protones tienen carga positiva dentro del núcleo y los electrones tienen carga negativa fuera de él."
        },
        "prompt": "Completa la frase sobre el átomo con las palabras del banco.",
        "segments": [
          "El núcleo contiene ",
          " y neutrones, y los ",
          " ocupan niveles de energía a su alrededor."
        ],
        "tokens": {
          "token:rtg-2026:m03:aula-03:i2:2": "electrones",
          "token:rtg-2026:m03:aula-03:i2:1": "protones",
          "token:rtg-2026:m03:aula-03:i2:3": "fotones",
          "token:rtg-2026:m03:aula-03:i2:5": "ionización",
          "token:rtg-2026:m03:aula-03:i2:4": "átomos"
        }
      },
      "interaction:rtg-2026:m03:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena lo que ocurre cuando un átomo absorbe energía y después emite luz.",
        "help": "El átomo recibe energía antes de liberarla. ¿En qué momento sube el electrón al nivel superior?",
        "feedback": {
          "correct": "Absorber energía lleva al electrón a un nivel superior; al bajar, el átomo libera esa energía como un fotón equivalente a la diferencia entre niveles.",
          "incorrect": "Colocaste la emisión antes de que baje el electrón. El átomo emite el fotón cuando el electrón regresa a un nivel inferior."
        },
        "prompt": "Ordena lo que ocurre cuando un átomo absorbe energía y después emite luz.",
        "items": {
          "item:rtg-2026:m03:aula-03:i3:1": "El electrón está en el nivel de menor energía",
          "item:rtg-2026:m03:aula-03:i3:5": "El átomo emite un fotón con energía igual a la diferencia",
          "item:rtg-2026:m03:aula-03:i3:2": "El átomo absorbe energía",
          "item:rtg-2026:m03:aula-03:i3:4": "El electrón regresa a su nivel de menor energía",
          "item:rtg-2026:m03:aula-03:i3:3": "El electrón pasa a un nivel de energía más alto"
        }
      },
      "interaction:rtg-2026:m03:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: En el modelo de Bohr del hidrógeno, un electrón parte de -13,6 eV y el átomo absorbe un fotón de 10,2 eV. Juzga cada afirmación.",
        "help": "Compara la energía del fotón con la diferencia de energía entre los dos niveles.",
        "feedback": {
          "correct": "La diferencia es de 10,2 eV: el electrón sube un nivel y sigue dentro del átomo, así que es excitación.",
          "incorrect": "Comprueba si el electrón sigue ligado y si el núcleo cambia. Compara la energía del fotón con la diferencia entre ambos niveles."
        },
        "prompt": "En el modelo de Bohr del hidrógeno, un electrón parte de -13,6 eV y el átomo absorbe un fotón de 10,2 eV. Juzga cada afirmación.",
        "statements": {
          "statement:rtg-2026:m03:aula-03:i4:1": {
            "text": "El electrón sale del átomo y este queda ionizado.",
            "explanation": "Falso: arrancar el electrón desde el estado fundamental requiere 13,6 eV. Con 10,2 eV se excita y sigue ligado."
          },
          "statement:rtg-2026:m03:aula-03:i4:2": {
            "text": "El electrón salta al siguiente nivel, en -3,4 eV.",
            "explanation": "Verdadero: en -3,4 eV está el siguiente nivel de energía, y la absorción lleva al electrón hasta allí."
          },
          "statement:rtg-2026:m03:aula-03:i4:3": {
            "text": "La diferencia entre -3,4 eV y -13,6 eV es exactamente 10,2 eV.",
            "explanation": "Verdadero: el fotón tiene exactamente la energía que separa ambos niveles, por eso es absorbido."
          },
          "statement:rtg-2026:m03:aula-03:i4:4": {
            "text": "El núcleo pierde un protón y el átomo cambia a otro elemento.",
            "explanation": "Falso: el esquema muestra cambios en los niveles de los electrones. El núcleo no participa en esta absorción."
          }
        }
      },
      "interaction:rtg-2026:m03:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué rótulo describe el cambio del átomo?",
        "help": "¿La flecha sube o baja? ¿Cuánta energía separa los dos niveles?",
        "feedback": {
          "correct": "El electrón baja, así que se libera energía. La diferencia entre -2 eV y -8 eV es 6 eV, que es la energía del fotón.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué rótulo describe el cambio del átomo?",
        "context": "Un esquema de práctica muestra un átomo modelo con dos niveles de energía, -8 eV y -2 eV. Una flecha indica un electrón que baja de -2 eV a -8 eV. Duda debe rotular qué hace el átomo. Estos valores solo aplican a este esquema.",
        "options": {
          "option:rtg-2026:m03:aula-03:i5:a": {
            "label": "Absorbe un fotón de 6 eV",
            "explanation": "La diferencia es correcta, pero la flecha apunta hacia abajo. Absorber haría subir al electrón; revisa el sentido."
          },
          "option:rtg-2026:m03:aula-03:i5:b": {
            "label": "Emite un fotón de 10 eV",
            "explanation": "Diez resulta de sumar ambos valores. El fotón lleva la diferencia de energía entre niveles; revisa la resta."
          },
          "option:rtg-2026:m03:aula-03:i5:c": {
            "label": "Emite un fotón de 6 eV",
            "explanation": "El electrón baja, así que se libera energía. La diferencia entre -2 eV y -8 eV es 6 eV, que es la energía del fotón."
          },
          "option:rtg-2026:m03:aula-03:i5:d": {
            "label": "Se ioniza con 8 eV",
            "explanation": "La ionización saca al electrón del átomo. Aquí sigue ligado y cambia de nivel; fíjate dónde termina la flecha."
          }
        }
      },
      "step:rtg-2026:m03:aula-03:fecho": {
        "kind": "presentation",
        "title": "Seguir la energía del electrón",
        "body": "Ubica protones, neutrones y electrones en un esquema, usa Z y A para contar partículas y distingue si el electrón sube de nivel, baja emitiendo un fotón o sale del átomo.",
        "dialogue": {
          "lines": [
            {
              "text": "Ten presente la ionización: volverá a aparecer cuando estudiemos radiación y protección."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m03:aula-04": {
      "step:rtg-2026:m03:aula-04:abertura": {
        "kind": "presentation",
        "title": "Ondas y espectro electromagnético",
        "body": "Relaciona frecuencia, longitud de onda y energía del fotón al comparar distintas bandas del espectro.",
        "dialogue": {
          "setting": "Pasillo frente a las salas de imagen (simulación)",
          "lines": [
            {
              "text": "La radio del auto, el microondas de la sala de descanso, la luz del pasillo y los rayos X de la sala 2. Todos están emparentados."
            },
            {
              "text": "¿Emparentados cómo? Uno calienta el almuerzo y otro produce una imagen."
            },
            {
              "text": "Compara sus frecuencias y longitudes de onda. ¿Qué cambia de uno al siguiente?"
            }
          ]
        }
      },
      "step:rtg-2026:m03:aula-04:conceito": {
        "kind": "presentation",
        "title": "Tres propiedades de una onda",
        "body": "Una onda periódica tiene longitud de onda, frecuencia y velocidad. La longitud de onda separa dos crestas vecinas y la frecuencia cuenta ciclos por segundo, en hercios. Se relacionan con v = f × λ. En el vacío, toda onda electromagnética viaja a unos 300 000 km/s: a mayor frecuencia corresponde menor longitud de onda. El espectro abarca ondas de radio, microondas, infrarrojo, luz visible, ultravioleta, rayos X y rayos gamma. La energía del fotón crece con la frecuencia: E = h × f. El sonido, incluido el ultrasonido, es una onda mecánica que necesita materia para propagarse.",
        "keyPoints": [
          "Usa v = f × λ para relacionar velocidad, frecuencia y longitud de onda.",
          "En el vacío, una mayor frecuencia significa una menor longitud de onda.",
          "Cuanto mayor es la frecuencia, mayor es la energía de cada fotón."
        ]
      },
      "interaction:rtg-2026:m03:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Dos magnitudes tienen un producto constante. ¿Qué ocurre con una cuando la otra se duplica?",
        "help": "Prueba con números: dos valores cuyo producto sea 12.",
        "feedback": {
          "correct": "En una proporción inversa, multiplicar una magnitud por un factor divide la otra por el mismo factor para mantener constante el producto.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Dos magnitudes tienen un producto constante. ¿Qué ocurre con una cuando la otra se duplica?",
        "options": {
          "option:rtg-2026:m03:aula-04:i1:a": {
            "label": "También se duplica",
            "explanation": "Si ambas se duplicaran sería una proporción directa y el producto se cuadruplicaría. El enunciado dice que el producto no cambia."
          },
          "option:rtg-2026:m03:aula-04:i1:b": {
            "label": "Se reduce a la mitad",
            "explanation": "En una proporción inversa, multiplicar una magnitud por un factor divide la otra por el mismo factor para mantener constante el producto."
          },
          "option:rtg-2026:m03:aula-04:i1:c": {
            "label": "Se reduce a la cuarta parte",
            "explanation": "Una cuarta parte corresponde a la ley del inverso del cuadrado. Aquí el factor es el mismo en ambos lados."
          },
          "option:rtg-2026:m03:aula-04:i1:d": {
            "label": "No cambia",
            "explanation": "Si una se duplicara y la otra quedara igual, el producto se duplicaría. Revisa qué indica el enunciado sobre el producto."
          }
        }
      },
      "interaction:rtg-2026:m03:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la relación entre frecuencia y longitud de onda en el vacío.",
        "help": "¿Qué permanece fijo cuando una onda electromagnética viaja en el vacío?",
        "feedback": {
          "correct": "Como f × λ siempre da la misma velocidad, duplicar la frecuencia reduce la longitud de onda a la mitad.",
          "incorrect": "Con velocidad fija, frecuencia y longitud de onda cambian en sentidos opuestos por el mismo factor. Un cuarto corresponde al inverso del cuadrado."
        },
        "prompt": "Completa la relación entre frecuencia y longitud de onda en el vacío.",
        "segments": [
          "En el vacío la velocidad es fija: si la frecuencia se duplica, la longitud de onda se reduce ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m03:aula-04:i2:2": "a un cuarto",
          "token:rtg-2026:m03:aula-04:i2:4": "a cero",
          "token:rtg-2026:m03:aula-04:i2:3": "al doble",
          "token:rtg-2026:m03:aula-04:i2:1": "a la mitad"
        }
      },
      "interaction:rtg-2026:m03:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena estas bandas del espectro electromagnético de la menor a la mayor frecuencia.",
        "help": "Ubica primero la menor y la mayor frecuencia y luego completa las bandas intermedias.",
        "feedback": {
          "correct": "De las ondas de radio a los rayos X la frecuencia aumenta, la longitud de onda se acorta y crece la energía por fotón.",
          "incorrect": "Empieza por los extremos: las ondas de radio tienen la menor frecuencia de la lista y los rayos X, la mayor."
        },
        "prompt": "Ordena estas bandas del espectro electromagnético de la menor a la mayor frecuencia.",
        "items": {
          "item:rtg-2026:m03:aula-04:i3:2": "Microondas",
          "item:rtg-2026:m03:aula-04:i3:1": "Ondas de radio",
          "item:rtg-2026:m03:aula-04:i3:5": "Rayos X",
          "item:rtg-2026:m03:aula-04:i3:4": "Ultravioleta",
          "item:rtg-2026:m03:aula-04:i3:3": "Luz visible"
        }
      },
      "interaction:rtg-2026:m03:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Compara cada propiedad con la correspondiente de la luz visible y clasifícala en el grupo adecuado.",
        "help": "En el espectro, los rayos X van después de la luz visible y el infrarrojo antes. ¿Cambia la velocidad en el vacío?",
        "feedback": {
          "correct": "Todas las ondas electromagnéticas viajan a igual velocidad en el vacío. Mayor frecuencia implica más energía por fotón y menor longitud de onda; menor frecuencia, lo opuesto.",
          "incorrect": "Usa v = f × λ, E = h × f y el orden del espectro: los rayos X tienen mayor frecuencia que la luz visible y el infrarrojo tiene menor frecuencia."
        },
        "prompt": "Compara cada propiedad con la correspondiente de la luz visible y clasifícala en el grupo adecuado.",
        "categories": {
          "group:rtg-2026:m03:aula-04:i4:a": "Mayor que la luz visible",
          "group:rtg-2026:m03:aula-04:i4:b": "Menor que la luz visible",
          "group:rtg-2026:m03:aula-04:i4:c": "Igual que la luz visible"
        },
        "items": {
          "item:rtg-2026:m03:aula-04:i4:5": "Velocidad de los rayos X en el vacío",
          "item:rtg-2026:m03:aula-04:i4:3": "Longitud de onda de los rayos X",
          "item:rtg-2026:m03:aula-04:i4:6": "Velocidad del infrarrojo en el vacío",
          "item:rtg-2026:m03:aula-04:i4:2": "Longitud de onda del infrarrojo",
          "item:rtg-2026:m03:aula-04:i4:1": "Energía de un fotón de rayos X",
          "item:rtg-2026:m03:aula-04:i4:4": "Energía de un fotón infrarrojo"
        }
      },
      "interaction:rtg-2026:m03:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué le señalas al revisar el cuadro con ella?",
        "help": "¿Usar la misma unidad de frecuencia garantiza que dos ondas sean de la misma naturaleza?",
        "feedback": {
          "correct": "El ultrasonido es sonido por encima del rango audible y necesita materia para propagarse. El hercio mide frecuencia en cualquier onda.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué le señalas al revisar el cuadro con ella?",
        "context": "Duda arma un cuadro del espectro electromagnético con un compañero y coloca el ultrasonido entre las ondas de radio y las microondas. Argumenta que los transductores usan megahercios, la misma unidad que el resto del cuadro.",
        "options": {
          "option:rtg-2026:m03:aula-04:i5:a": {
            "label": "El lugar es correcto: el megahercio define la banda del cuadro",
            "explanation": "El hercio mide qué tan rápido oscila algo, pero no qué tipo de onda es. ¿Qué oscila en el ultrasonido?"
          },
          "option:rtg-2026:m03:aula-04:i5:b": {
            "label": "El ultrasonido debe ir después de los rayos X",
            "explanation": "Moverlo seguiría dejando al ultrasonido dentro del espectro electromagnético. Piensa qué tipo de onda es."
          },
          "option:rtg-2026:m03:aula-04:i5:c": {
            "label": "El ultrasonido es una onda mecánica fuera de este espectro",
            "explanation": "El ultrasonido es sonido por encima del rango audible y necesita materia para propagarse. El hercio mide frecuencia en cualquier onda."
          },
          "option:rtg-2026:m03:aula-04:i5:d": {
            "label": "El ultrasonido debe ir junto a la luz visible",
            "explanation": "La luz visible puede viajar en el vacío, mientras que el ultrasonido necesita materia. Esa diferencia indica qué tipo de onda es."
          }
        }
      },
      "step:rtg-2026:m03:aula-04:fecho": {
        "kind": "presentation",
        "title": "Leer el espectro por su frecuencia",
        "body": "Usas v = f × λ para predecir cómo se compensan frecuencia y longitud de onda, ordenas las bandas del espectro, comparas energías de fotones y distingues ondas electromagnéticas de ondas mecánicas.",
        "dialogue": {
          "lines": [
            {
              "text": "Misma familia de ondas, distintas frecuencias. El ultrasonido es la excepción en nuestros ejemplos: es sonido."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m03:aula-05": {
      "step:rtg-2026:m03:aula-05:abertura": {
        "kind": "presentation",
        "title": "Electricidad y magnetismo",
        "body": "Aprende qué describen la tensión, la corriente y el campo magnético, y dónde aparece cada concepto en el diagnóstico por imagen.",
        "dialogue": {
          "setting": "Sala de control simulada",
          "lines": [
            {
              "text": "La consola de práctica muestra kVp y mAs. El cartel en la puerta de RM habla de teslas. Tres unidades, tres ideas."
            },
            {
              "text": "¿El kVp empuja, los mA cuentan y los teslas atraen? ¿Voy cerca?"
            },
            {
              "text": "Es un buen comienzo. Ahora expresa qué mide cada una en términos de física."
            }
          ]
        }
      },
      "step:rtg-2026:m03:aula-05:conceito": {
        "kind": "presentation",
        "title": "Tensión, corriente y campo magnético",
        "body": "La corriente eléctrica es el flujo de carga: un amperio es un culombio por segundo, así que corriente por tiempo da carga (mAs). La tensión es energía por carga: un voltio es un julio por culombio. Un electrón acelerado por 100 kV gana 100 keV, como ocurre en un tubo de rayos X. Las cargas en movimiento crean campos magnéticos, medidos en teslas (T). Un campo variable induce tensión en una bobina; un transformador aprovecha esto para cambiar la tensión alterna según el número de espiras de sus devanados. La RM usa pulsos de RF y un imán intenso cuyo campo sobrepasa el equipo y atrae objetos de hierro.",
        "keyPoints": [
          "Corriente por tiempo equivale a carga: mA × s = mAs.",
          "Un electrón acelerado por una diferencia de potencial en voltios gana el mismo número de electronvoltios.",
          "Un campo magnético variable induce tensión en una bobina; un campo constante mantiene la tensión en cero."
        ]
      },
      "interaction:rtg-2026:m03:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: ¿Qué banda del espectro que ordenaste tiene la menor frecuencia? La RM utiliza pulsos en ese rango.",
        "help": "Recuerda los dos extremos del espectro que ordenaste en la lección anterior.",
        "feedback": {
          "correct": "Las ondas de radio abren el espectro con la menor frecuencia. La RM utiliza pulsos de radiofrecuencia.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué banda del espectro que ordenaste tiene la menor frecuencia? La RM utiliza pulsos en ese rango.",
        "options": {
          "option:rtg-2026:m03:aula-05:i1:a": {
            "label": "Rayos X",
            "explanation": "Los rayos X están en el extremo de alta frecuencia del espectro. Repasa el orden: ¿qué banda aparece primero?"
          },
          "option:rtg-2026:m03:aula-05:i1:b": {
            "label": "Rayos ultravioleta",
            "explanation": "El ultravioleta viene justo después de la luz visible, hacia el extremo de alta frecuencia. Revisa el extremo opuesto."
          },
          "option:rtg-2026:m03:aula-05:i1:c": {
            "label": "Ondas de radio",
            "explanation": "Las ondas de radio abren el espectro con la menor frecuencia. La RM utiliza pulsos de radiofrecuencia."
          },
          "option:rtg-2026:m03:aula-05:i1:d": {
            "label": "Luz visible",
            "explanation": "La luz visible está en la zona media del espectro. La RM opera en un rango de frecuencias mucho más bajo."
          }
        }
      },
      "interaction:rtg-2026:m03:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la frase sobre unidades eléctricas y magnéticas con las palabras del banco.",
        "help": "Lee la definición de la unidad: ¿qué se divide entre qué?",
        "feedback": {
          "correct": "Un voltio es un julio por culombio y el campo magnético se mide en teslas. Los amperios miden corriente y los culombios miden carga.",
          "incorrect": "Comprueba qué unidad corresponde a cada magnitud: los voltios miden energía por unidad de carga y los teslas miden campo magnético."
        },
        "prompt": "Completa la frase sobre unidades eléctricas y magnéticas con las palabras del banco.",
        "segments": [
          "La tensión es energía por unidad de carga y se mide en ",
          ". La intensidad del campo magnético se mide en ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m03:aula-05:i2:3": "amperios",
          "token:rtg-2026:m03:aula-05:i2:2": "teslas",
          "token:rtg-2026:m03:aula-05:i2:4": "culombios",
          "token:rtg-2026:m03:aula-05:i2:5": "julios",
          "token:rtg-2026:m03:aula-05:i2:1": "voltios"
        }
      },
      "interaction:rtg-2026:m03:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En un esquema de tubo de rayos X, la diferencia de potencial entre los electrodos es de 80 kV. ¿Cuánta energía gana un electrón al cruzarla?",
        "help": "¿Cuánta energía gana un electrón al ser acelerado por 1 voltio?",
        "feedback": {
          "correct": "Un electrón gana 1 eV al cruzar 1 V. Al cruzar 80 kV gana 80 keV, manteniendo el prefijo kilo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En un esquema de tubo de rayos X, la diferencia de potencial entre los electrodos es de 80 kV. ¿Cuánta energía gana un electrón al cruzarla?",
        "options": {
          "option:rtg-2026:m03:aula-05:i3:a": {
            "label": "80 eV",
            "explanation": "Eso omite el prefijo. Un electrón ganaría 80 eV al cruzar 80 V. Usa la tensión indicada en el esquema."
          },
          "option:rtg-2026:m03:aula-05:i3:b": {
            "label": "8 keV",
            "explanation": "Eso es una décima parte de la energía. Para un electrón, el valor en eV coincide con la tensión en V."
          },
          "option:rtg-2026:m03:aula-05:i3:c": {
            "label": "800 keV",
            "explanation": "Eso es diez veces la energía que esta tensión da a un electrón. Iguala el valor en eV a la tensión en V."
          },
          "option:rtg-2026:m03:aula-05:i3:d": {
            "label": "80 keV",
            "explanation": "Un electrón gana 1 eV al cruzar 1 V. Al cruzar 80 kV gana 80 keV, manteniendo el prefijo kilo."
          }
        }
      },
      "interaction:rtg-2026:m03:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué debe hacer Duda antes de entrar en la sala?",
        "help": "¿Hasta dónde se extiende el campo del imán y quién revisa las pertenencias antes de entrar?",
        "feedback": {
          "correct": "Al detenerse afuera, Duda mantiene los objetos lejos del campo y permite que el responsable complete la verificación previa.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué debe hacer Duda antes de entrar en la sala?",
        "context": "El grupo visita la sala de RM en una simulación. En la puerta, Duda nota llaves y unas tijeras pequeñas en el bolsillo de su bata. El grupo está entrando y Caio, encargado de la verificación previa de seguridad, viene unos pasos atrás hablando con otro estudiante.",
        "options": {
          "option:rtg-2026:m03:aula-05:i4:a": {
            "label": "Entrar rápido y mantenerse lejos del equipo",
            "explanation": "El campo magnético se extiende más allá del equipo y atrae objetos ferromagnéticos. La verificación previa ocurre antes de entrar."
          },
          "option:rtg-2026:m03:aula-05:i4:b": {
            "label": "Detenerse afuera, avisar a Caio y esperar",
            "explanation": "Al detenerse afuera, Duda mantiene los objetos lejos del campo y permite que el responsable complete la verificación previa."
          },
          "option:rtg-2026:m03:aula-05:i4:c": {
            "label": "Entrar sujetando el bolsillo cerrado durante la visita",
            "explanation": "El campo magnético puede arrancar un objeto de la mano y convertirlo en proyectil. Recuerda cuándo se hace la verificación."
          },
          "option:rtg-2026:m03:aula-05:i4:d": {
            "label": "Dejar los objetos junto a la puerta y entrar",
            "explanation": "Dejar esos objetos afuera igual omite la verificación previa; Caio podría detectar otros elementos. Detente y avísale primero."
          }
        }
      },
      "interaction:rtg-2026:m03:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Un imán está quieto dentro de una bobina conectada a un medidor y luego alguien lo saca. Juzga cada afirmación.",
        "help": "Compara los dos momentos: ¿en cuál está cambiando el campo dentro de la bobina?",
        "feedback": {
          "correct": "Se induce tensión mientras cambia el campo que atraviesa la bobina. Con el imán quieto, el medidor marca cero.",
          "incorrect": "Alguna respuesta supuso que bastaba un campo constante. Compara ambos momentos: ¿en cuál cambia el campo dentro de la bobina?"
        },
        "prompt": "Un imán está quieto dentro de una bobina conectada a un medidor y luego alguien lo saca. Juzga cada afirmación.",
        "statements": {
          "statement:rtg-2026:m03:aula-05:i5:1": {
            "text": "Con el imán quieto, el medidor marca tensión debido al campo intenso.",
            "explanation": "Falso: un campo intenso pero constante no induce tensión. Hace falta una variación del campo en la bobina."
          },
          "statement:rtg-2026:m03:aula-05:i5:2": {
            "text": "Se induce tensión sin batería cuando varía el campo que atraviesa la bobina.",
            "explanation": "Verdadero: un campo magnético variable en una bobina induce tensión sin necesidad de batería."
          },
          "statement:rtg-2026:m03:aula-05:i5:3": {
            "text": "Con el imán quieto dentro de la bobina, el medidor marca cero.",
            "explanation": "Verdadero: si el campo que atraviesa la bobina no varía, no se induce ninguna tensión."
          },
          "statement:rtg-2026:m03:aula-05:i5:4": {
            "text": "Mientras el imán se mueve, cambia el campo en la bobina y se induce tensión.",
            "explanation": "Verdadero: la tensión aparece únicamente mientras el campo magnético dentro de la bobina está cambiando."
          }
        }
      },
      "step:rtg-2026:m03:aula-05:fecho": {
        "kind": "presentation",
        "title": "Conectar la física con el equipo",
        "body": "Distingues tensión, corriente, carga y campo magnético. Relacionas kV con energía de los electrones, mAs con carga y un campo variable con tensión inducida, y te detienes antes de la puerta de RM si llevas metal.",
        "dialogue": {
          "lines": [
            {
              "text": "En la próxima lección no habrá relaciones nuevas: solo elegirás cuál pide cada situación."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m03:aula-06": {
      "step:rtg-2026:m03:aula-06:abertura": {
        "kind": "presentation",
        "title": "Elegir la relación física adecuada",
        "body": "Ante un problema nuevo, elige la relación que conecta las magnitudes conocidas con la que necesitas y explica por qué aplica.",
        "dialogue": {
          "setting": "Sala de repaso",
          "lines": [
            {
              "text": "Hoy no hay fórmulas nuevas. Les daré un problema nuevo y ustedes eligen qué relación usar."
            },
            {
              "text": "¿Y si me sé todas las fórmulas, pero me trabo al momento de elegir?"
            },
            {
              "text": "Empieza por lo que sabes: ¿qué magnitudes te dan y cuál necesitas hallar?"
            }
          ]
        }
      },
      "step:rtg-2026:m03:aula-06:conceito": {
        "kind": "presentation",
        "title": "Del problema a la fórmula",
        "body": "Haz una lista de las magnitudes conocidas y la que necesitas, con sus unidades, y elige la relación que las conecta. Usa prefijos para convertir unidades, Q = I × t para carga y electronvoltios iguales a voltios para la energía de un electrón acelerado. Usa v = f × λ para ondas, E = h × f para fotones y la ley del inverso del cuadrado para intensidad y distancia desde una fuente puntual. Comprueba unidad y orden de magnitud del resultado, indica los supuestos del modelo y, si los datos se contradicen, haz una pausa y pide apoyo.",
        "keyPoints": [
          "Lista las magnitudes conocidas y la que necesitas antes de elegir una fórmula.",
          "Elige una relación que conecte exactamente esas magnitudes.",
          "Explica el límite del modelo que estás aplicando."
        ]
      },
      "interaction:rtg-2026:m03:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: La corriente es carga por unidad de tiempo. Si conoces la corriente y el tiempo, ¿cómo hallas la carga?",
        "help": "Escribe amperios como culombios por segundo y observa qué se simplifica.",
        "feedback": {
          "correct": "Culombios por segundo multiplicados por segundos dan culombios. Esa es la relación detrás de los mAs.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "La corriente es carga por unidad de tiempo. Si conoces la corriente y el tiempo, ¿cómo hallas la carga?",
        "options": {
          "option:rtg-2026:m03:aula-06:i1:a": {
            "label": "Carga = corriente ÷ tiempo",
            "explanation": "Dividir corriente entre tiempo daría culombios por segundo al cuadrado. Revisa las unidades."
          },
          "option:rtg-2026:m03:aula-06:i1:b": {
            "label": "Carga = tiempo ÷ corriente",
            "explanation": "Eso da segundos por amperio. Un amperio es un culombio por segundo; usa las unidades para comprobar la fórmula."
          },
          "option:rtg-2026:m03:aula-06:i1:c": {
            "label": "Carga = corriente × tiempo",
            "explanation": "Culombios por segundo multiplicados por segundos dan culombios. Esa es la relación detrás de los mAs."
          },
          "option:rtg-2026:m03:aula-06:i1:d": {
            "label": "Carga = corriente + tiempo",
            "explanation": "Sumar magnitudes físicas diferentes no da carga. ¿Qué debes multiplicar por culombios por segundo para obtener culombios?"
          }
        }
      },
      "interaction:rtg-2026:m03:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los pasos para resolver un problema de física.",
        "help": "¿Qué información necesitas antes de poder elegir una relación?",
        "feedback": {
          "correct": "Primero listas los datos y lo que buscas, luego eliges la fórmula, calculas y compruebas el resultado. La fórmula va en tercer lugar.",
          "incorrect": "Elegiste la fórmula antes de identificar todas las magnitudes. Lista primero lo que conoces y lo que necesitas."
        },
        "prompt": "Ordena los pasos para resolver un problema de física.",
        "items": {
          "item:rtg-2026:m03:aula-06:i2:2": "Identificar la magnitud que necesitas hallar",
          "item:rtg-2026:m03:aula-06:i2:4": "Calcular con las unidades convertidas",
          "item:rtg-2026:m03:aula-06:i2:5": "Comprobar la unidad y el tamaño del resultado",
          "item:rtg-2026:m03:aula-06:i2:3": "Elegir la relación que conecta esas magnitudes",
          "item:rtg-2026:m03:aula-06:i2:1": "Listar las magnitudes dadas, con sus unidades"
        }
      },
      "interaction:rtg-2026:m03:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa las frases con la relación que resuelve cada situación.",
        "help": "Empareja las magnitudes del problema con las variables de cada relación.",
        "feedback": {
          "correct": "Eliges una relación que contenga las magnitudes del problema: v, f y λ para ondas; Q, I y t para carga.",
          "incorrect": "Revisa qué variables aparecen en cada relación: ninguna de las dos situaciones trata sobre energía del fotón."
        },
        "prompt": "Completa las frases con la relación que resuelve cada situación.",
        "segments": [
          "Para hallar la longitud de onda a partir de la frecuencia uso ",
          ". Para hallar la carga con corriente y tiempo uso ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m03:aula-06:i3:1": "v = f × λ",
          "token:rtg-2026:m03:aula-06:i3:5": "prefijo del SI",
          "token:rtg-2026:m03:aula-06:i3:3": "E = h × f",
          "token:rtg-2026:m03:aula-06:i3:4": "ley del inverso del cuadrado",
          "token:rtg-2026:m03:aula-06:i3:2": "Q = I × t"
        }
      },
      "interaction:rtg-2026:m03:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Dos fotones de luz visible viajan en el vacío: uno tiene una longitud de onda de 400 nm y el otro de 700 nm. Juzga cada afirmación.",
        "help": "Te dan longitud de onda y preguntan por energía. ¿Qué magnitud conecta ambas?",
        "feedback": {
          "correct": "Aplicaste dos relaciones seguidas: menor longitud de onda implica mayor frecuencia, y mayor frecuencia implica más energía por fotón.",
          "incorrect": "Sigue ambas ecuaciones: usa v = f × λ para relacionar longitud de onda y frecuencia, y E = h × f para frecuencia y energía."
        },
        "prompt": "Dos fotones de luz visible viajan en el vacío: uno tiene una longitud de onda de 400 nm y el otro de 700 nm. Juzga cada afirmación.",
        "statements": {
          "statement:rtg-2026:m03:aula-06:i4:1": {
            "text": "El fotón de 400 nm tiene mayor frecuencia porque la velocidad es fija.",
            "explanation": "Verdadero: con velocidad fija en el vacío, una longitud de onda más corta corresponde a una mayor frecuencia."
          },
          "statement:rtg-2026:m03:aula-06:i4:2": {
            "text": "Ambos tienen la misma energía porque viajan a la misma velocidad.",
            "explanation": "Falso: ambos fotones viajan a la misma velocidad, pero su energía depende de su frecuencia."
          },
          "statement:rtg-2026:m03:aula-06:i4:3": {
            "text": "La ley del inverso del cuadrado demuestra que el fotón de 400 nm es más intenso.",
            "explanation": "Falso: la ley del inverso del cuadrado relaciona intensidad con distancia, y aquí no se da ninguna de las dos."
          },
          "statement:rtg-2026:m03:aula-06:i4:4": {
            "text": "El fotón de 400 nm transporta menos energía que el de 700 nm.",
            "explanation": "Falso: como E = h × f y el fotón de 400 nm tiene mayor frecuencia, transporta más energía."
          }
        }
      },
      "interaction:rtg-2026:m03:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué respuesta indica la distancia y el cálculo correcto?",
        "help": "¿Qué magnitudes miden cuatro ciclos por segundo y 12 m cada segundo?",
        "feedback": {
          "correct": "Conoces la frecuencia (4 Hz) y la velocidad (12 m/s). Despejas λ de v = f × λ y divides 12 entre 4 para obtener 3 m.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué respuesta indica la distancia y el cálculo correcto?",
        "context": "En un equipo de práctica, un motor agita una cuerda tensa cuatro veces por segundo. Las marcas del banco muestran que la onda avanza 12 m cada segundo. La instructora pregunta qué distancia separa dos crestas vecinas y cómo lo calculas. Estos valores solo aplican a este equipo.",
        "options": {
          "option:rtg-2026:m03:aula-06:i5:a": {
            "label": "3 m, porque λ = v ÷ f",
            "explanation": "Conoces la frecuencia (4 Hz) y la velocidad (12 m/s). Despejas λ de v = f × λ y divides 12 entre 4 para obtener 3 m."
          },
          "option:rtg-2026:m03:aula-06:i5:b": {
            "label": "48 m, porque λ = v × f",
            "explanation": "Multiplicar daría metros por segundo al cuadrado. Despeja la longitud de onda en v = f × λ."
          },
          "option:rtg-2026:m03:aula-06:i5:c": {
            "label": "8 m, porque λ = v − f",
            "explanation": "Velocidad y frecuencia tienen unidades distintas. Usa la ecuación que las relaciona con la longitud de onda."
          },
          "option:rtg-2026:m03:aula-06:i5:d": {
            "label": "0,33 m, porque λ = f ÷ v",
            "explanation": "Esa división está invertida y da el inverso del metro. Comprueba que el resultado quede en metros."
          }
        }
      },
      "step:rtg-2026:m03:aula-06:fecho": {
        "kind": "presentation",
        "title": "Elegir una fórmula ante un problema nuevo",
        "body": "Listas lo que conoces y lo que necesitas, eliges la relación que conecta esas magnitudes, compruebas unidad y tamaño del resultado y señalas el límite del modelo utilizado.",
        "dialogue": {
          "lines": [
            {
              "text": "Estas relaciones volverán en la próxima unidad, cuando la radiación interactúe con la materia."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m03:aula-01:c1": {
      "prompt": "La ficha de práctica indica una corriente de 250 mA. ¿Cómo se escribe este valor en amperios?",
      "options": {
        "option:rtg-2026:m03:aula-01:c1:a": "0,025 A",
        "option:rtg-2026:m03:aula-01:c1:b": "0,25 A",
        "option:rtg-2026:m03:aula-01:c1:c": "2,5 A",
        "option:rtg-2026:m03:aula-01:c1:d": "25 A"
      },
      "feedback": {
        "correct": "Mili equivale a una milésima, así que 250 dividido entre 1000 da 0,25 A. La corriente sigue siendo la misma.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m03:aula-01:c2": {
      "prompt": "¿Qué par expresa la misma medición de dos maneras?",
      "options": {
        "option:rtg-2026:m03:aula-01:c2:a": "1500 V y 1,5 MV",
        "option:rtg-2026:m03:aula-01:c2:b": "1500 V y 15 kV",
        "option:rtg-2026:m03:aula-01:c2:c": "150 V y 1,5 kV",
        "option:rtg-2026:m03:aula-01:c2:d": "1500 V y 1,5 kV"
      },
      "feedback": {
        "correct": "Kilo significa mil. Al multiplicar 1,5 por 1000 obtienes 1500 V: ambos valores expresan la misma tensión.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m03:aula-02:c1": {
      "prompt": "Una recta que pasa por el origen cruza por 40 mAs en 0,2 s. ¿Qué corriente fija del tubo representa la pendiente?",
      "options": {
        "option:rtg-2026:m03:aula-02:c1:a": "8 mA",
        "option:rtg-2026:m03:aula-02:c1:b": "20 mA",
        "option:rtg-2026:m03:aula-02:c1:c": "200 mA",
        "option:rtg-2026:m03:aula-02:c1:d": "400 mA"
      },
      "feedback": {
        "correct": "Divides 40 mAs entre 0,2 s y obtienes una pendiente de 200 mA. La unidad resulta de dividir las unidades de ambos ejes.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m03:aula-02:c2": {
      "prompt": "Un sensor de luz pasa de 1 m a 3 m de una lámpara. ¿Qué ocurre con la lectura en el modelo de fuente puntual sin absorción?",
      "options": {
        "option:rtg-2026:m03:aula-02:c2:a": "Cae a la novena parte del valor inicial",
        "option:rtg-2026:m03:aula-02:c2:b": "Cae a la tercera parte del valor inicial",
        "option:rtg-2026:m03:aula-02:c2:c": "Cae a la sexta parte del valor inicial",
        "option:rtg-2026:m03:aula-02:c2:d": "Permanece igual que el valor inicial"
      },
      "feedback": {
        "correct": "La distancia se triplicó y el área sobre la que se reparte la luz se volvió nueve veces mayor. El sensor recibe una novena parte.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m03:aula-03:c1": {
      "prompt": "Una ficha de referencia de un núcleo indica Z = 6 y A = 14. ¿Cuántos neutrones tiene ese núcleo?",
      "options": {
        "option:rtg-2026:m03:aula-03:c1:a": "6",
        "option:rtg-2026:m03:aula-03:c1:b": "8",
        "option:rtg-2026:m03:aula-03:c1:c": "14",
        "option:rtg-2026:m03:aula-03:c1:d": "20"
      },
      "feedback": {
        "correct": "A cuenta protones y neutrones juntos. Al restar 6 protones de 14 partículas quedan 8 neutrones.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m03:aula-03:c2": {
      "prompt": "El esquema muestra un electrón que recibe energía y sale del átomo, que queda con un electrón menos. ¿Cómo se llama este cambio?",
      "options": {
        "option:rtg-2026:m03:aula-03:c2:a": "Excitación del átomo",
        "option:rtg-2026:m03:aula-03:c2:b": "Emisión de un fotón",
        "option:rtg-2026:m03:aula-03:c2:c": "Ionización del átomo",
        "option:rtg-2026:m03:aula-03:c2:d": "Cambio de número atómico"
      },
      "feedback": {
        "correct": "El electrón recibe energía suficiente para desprenderse. Al quedar con un electrón menos, el átomo está ionizado.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m03:aula-04:c1": {
      "prompt": "Compara un fotón de luz visible con un fotón de rayos X. ¿Cuál tiene más energía y por qué?",
      "options": {
        "option:rtg-2026:m03:aula-04:c1:a": "El de luz visible porque tiene mayor longitud de onda",
        "option:rtg-2026:m03:aula-04:c1:b": "El de rayos X porque tiene mayor frecuencia",
        "option:rtg-2026:m03:aula-04:c1:c": "Ambos tienen la misma energía porque igualan su velocidad",
        "option:rtg-2026:m03:aula-04:c1:d": "El de rayos X porque viaja más rápido en el vacío"
      },
      "feedback": {
        "correct": "La energía del fotón aumenta con la frecuencia, y los rayos X tienen una frecuencia mucho más alta que la luz visible.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m03:aula-04:c2": {
      "prompt": "Una onda en un tanque didáctico tiene una frecuencia de 2 Hz y una longitud de onda de 3 m. ¿Con qué velocidad se propaga?",
      "options": {
        "option:rtg-2026:m03:aula-04:c2:a": "6 m/s",
        "option:rtg-2026:m03:aula-04:c2:b": "1,5 m/s",
        "option:rtg-2026:m03:aula-04:c2:c": "5 m/s",
        "option:rtg-2026:m03:aula-04:c2:d": "0,67 m/s"
      },
      "feedback": {
        "correct": "Multiplicas frecuencia por longitud de onda: 2 por 3 da 6 m/s. La onda avanza dos longitudes de 3 m cada segundo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m03:aula-05:c1": {
      "prompt": "Una exposición de práctica usa 200 mA durante 0,5 s. ¿Cuál es el producto corriente-tiempo?",
      "options": {
        "option:rtg-2026:m03:aula-05:c1:a": "400 mAs",
        "option:rtg-2026:m03:aula-05:c1:b": "100 mAs",
        "option:rtg-2026:m03:aula-05:c1:c": "1000 mAs",
        "option:rtg-2026:m03:aula-05:c1:d": "10 mAs"
      },
      "feedback": {
        "correct": "Multiplicas 200 mA por 0,5 s y obtienes 100 mAs. Como corriente es carga por segundo, multiplicarla por segundos da carga.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m03:aula-05:c2": {
      "prompt": "El devanado secundario de un transformador didáctico tiene el doble de espiras que el devanado primario. Con 10 V de CA en el primario, ¿cuál es la tensión ideal en el secundario?",
      "options": {
        "option:rtg-2026:m03:aula-05:c2:a": "5 V",
        "option:rtg-2026:m03:aula-05:c2:b": "10 V",
        "option:rtg-2026:m03:aula-05:c2:c": "20 V",
        "option:rtg-2026:m03:aula-05:c2:d": "40 V"
      },
      "feedback": {
        "correct": "En un transformador ideal, la relación de tensiones iguala la relación de espiras: el doble de espiras da el doble de tensión.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m03:aula-06:c1": {
      "prompt": "En el modelo de fuente puntual sin absorción, un sensor marca 90 unidades a 2 m de una lámpara. ¿Qué marca a 6 m y por qué?",
      "options": {
        "option:rtg-2026:m03:aula-06:c1:a": "30 unidades, por proporción inversa simple",
        "option:rtg-2026:m03:aula-06:c1:b": "15 unidades, dividiendo la lectura entre 6 m",
        "option:rtg-2026:m03:aula-06:c1:c": "10 unidades, por la ley del inverso del cuadrado",
        "option:rtg-2026:m03:aula-06:c1:d": "2,5 unidades, dividiendo entre 6 al cuadrado"
      },
      "feedback": {
        "correct": "Pasar de 2 m a 6 m triplica la distancia. Divides 90 entre tres al cuadrado, es decir, entre nueve, y obtienes 10 unidades.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m03:aula-06:c2": {
      "prompt": "Antes de dividir para comparar un campo de 3 T con uno de 0,5 mT, ¿qué debes hacer?",
      "options": {
        "option:rtg-2026:m03:aula-06:c2:a": "Escribir ambos valores en la misma unidad",
        "option:rtg-2026:m03:aula-06:c2:b": "Sumar ambos valores y calcular el promedio",
        "option:rtg-2026:m03:aula-06:c2:c": "Cambiar teslas por voltios en ambos valores",
        "option:rtg-2026:m03:aula-06:c2:d": "Redondear 0,5 mT a 1 T y dividir"
      },
      "feedback": {
        "correct": "Expresa ambas mediciones en teslas o ambas en militeslas. En militeslas, divides 3000 mT entre 0,5 mT.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m03:aula-01": {
      "hook": "Completa la frase: mili significa una milésima, así que convierto ms a s dividiendo entre...",
      "guided": {
        "prompt": "¿A cuántos segundos equivalen 40 ms?",
        "options": {
          "option:rtg-2026:m03:aula-01:rg:a": "0,4 s",
          "option:rtg-2026:m03:aula-01:rg:b": "4 s",
          "option:rtg-2026:m03:aula-01:rg:c": "0,04 s",
          "option:rtg-2026:m03:aula-01:rg:d": "0,004 s"
        },
        "feedback": {
          "correct": "40 dividido entre 1000 es 0,04 s. Es la misma duración expresada en segundos.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Dos imanes didácticos tienen campos de 0,5 mT y 500 µT. ¿Cómo se comparan sus intensidades?",
        "options": {
          "option:rtg-2026:m03:aula-01:rt:a": "El de 500 µT es mil veces más intenso",
          "option:rtg-2026:m03:aula-01:rt:b": "El de 0,5 mT es mil veces más intenso",
          "option:rtg-2026:m03:aula-01:rt:c": "No se pueden comparar mT con µT",
          "option:rtg-2026:m03:aula-01:rt:d": "Los dos campos tienen el mismo valor"
        },
        "feedback": {
          "correct": "0,5 mT equivale a 500 µT, porque cada militesla contiene 1000 microteslas. Ambos campos tienen igual intensidad.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m03:aula-02": {
      "hook": "Completa la frase: en una proporción directa, ambas magnitudes cambian por el mismo factor; si una se triplica, la otra...",
      "guided": {
        "prompt": "Una recta en un gráfico de distancia frente a tiempo pasa por el origen y marca 6 m a los 2 s. ¿Qué distancia marca a los 6 s?",
        "options": {
          "option:rtg-2026:m03:aula-02:rg:a": "9 m",
          "option:rtg-2026:m03:aula-02:rg:b": "12 m",
          "option:rtg-2026:m03:aula-02:rg:c": "18 m",
          "option:rtg-2026:m03:aula-02:rg:d": "36 m"
        },
        "feedback": {
          "correct": "El tiempo se triplicó: multiplicas 6 m por tres y obtienes 18 m. Una recta por el origen aplica el mismo factor a ambas magnitudes.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Una tabla muestra el tiempo para cruzar un mismo pasillo a tres velocidades: 20 s a 1 m/s, 10 s a 2 m/s y 5 s a 4 m/s. ¿Cómo se relacionan velocidad y tiempo?",
        "options": {
          "option:rtg-2026:m03:aula-02:rt:a": "Proporción inversa: el producto de ambos valores no cambia",
          "option:rtg-2026:m03:aula-02:rt:b": "Proporción directa: ambos valores aumentan juntos",
          "option:rtg-2026:m03:aula-02:rt:c": "Inverso del cuadrado: duplicar uno divide el otro entre cuatro",
          "option:rtg-2026:m03:aula-02:rt:d": "Sin relación: los valores varían sin ningún patrón"
        },
        "feedback": {
          "correct": "El tiempo multiplicado por la velocidad da 20 m en cada fila. Cuando uno se duplica, el otro se reduce a la mitad.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m03:aula-03": {
      "hook": "Completa la frase: si el electrón pasa a un nivel superior y sigue ligado al átomo, el cambio se llama...",
      "guided": {
        "prompt": "El esquema muestra un electrón pasando del primer al tercer nivel de energía mientras permanece en el átomo. ¿Cómo se llama este cambio?",
        "options": {
          "option:rtg-2026:m03:aula-03:rg:a": "Excitación",
          "option:rtg-2026:m03:aula-03:rg:b": "Ionización",
          "option:rtg-2026:m03:aula-03:rg:c": "Emisión de fotón",
          "option:rtg-2026:m03:aula-03:rg:d": "Pérdida de un protón"
        },
        "feedback": {
          "correct": "El electrón absorbe energía y pasa a un nivel superior sin abandonar el átomo: eso es excitación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Dos fichas describen núcleos con Z = 1. Uno tiene A = 1 y el otro tiene A = 3. ¿Qué puedes concluir?",
        "options": {
          "option:rtg-2026:m03:aula-03:rt:a": "Son elementos distintos porque cambió el valor de A",
          "option:rtg-2026:m03:aula-03:rt:b": "Son el mismo elemento con distinto número de neutrones",
          "option:rtg-2026:m03:aula-03:rt:c": "Son iones porque cambió la carga del núcleo",
          "option:rtg-2026:m03:aula-03:rt:d": "Describen el mismo núcleo de dos maneras"
        },
        "feedback": {
          "correct": "Ambos núcleos tienen el mismo Z, así que son el mismo elemento, pero difieren en neutrones (cero y dos): son isótopos.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m03:aula-04": {
      "hook": "Completa la frase: las ondas electromagnéticas tienen la misma velocidad en el vacío, así que al subir la frecuencia la longitud de onda...",
      "guided": {
        "prompt": "Las microondas tienen mayor frecuencia que las ondas de radio. En el vacío, ¿qué indica esto sobre la longitud de onda de las microondas?",
        "options": {
          "option:rtg-2026:m03:aula-04:rg:a": "Es más larga que la de las ondas de radio",
          "option:rtg-2026:m03:aula-04:rg:b": "Es igual a la de las ondas de radio",
          "option:rtg-2026:m03:aula-04:rg:c": "Es más corta que la de las ondas de radio",
          "option:rtg-2026:m03:aula-04:rg:d": "No guarda relación con la frecuencia"
        },
        "feedback": {
          "correct": "El producto f × λ es fijo en el vacío. Como la frecuencia de las microondas es mayor, su longitud de onda es más corta.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un haz de luz de una sola frecuencia duplica su intensidad sin cambiar de color. En el modelo de fotones, ¿qué cambia?",
        "options": {
          "option:rtg-2026:m03:aula-04:rt:a": "Se duplica la energía de cada fotón",
          "option:rtg-2026:m03:aula-04:rt:b": "Se duplica la frecuencia de cada fotón",
          "option:rtg-2026:m03:aula-04:rt:c": "Se duplica la velocidad de los fotones",
          "option:rtg-2026:m03:aula-04:rt:d": "Se duplica el número de fotones por segundo"
        },
        "feedback": {
          "correct": "Mayor intensidad con la misma frecuencia significa que llegan más fotones por segundo, cada uno con la misma energía.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m03:aula-05": {
      "hook": "Completa la frase: un electrón gana el mismo número de electronvoltios que la diferencia de potencial en voltios; en 60 kV gana...",
      "guided": {
        "prompt": "En un esquema, un electrón se acelera mediante una diferencia de potencial de 60 kV. ¿Cuánta energía gana?",
        "options": {
          "option:rtg-2026:m03:aula-05:rg:a": "60 keV",
          "option:rtg-2026:m03:aula-05:rg:b": "6 keV",
          "option:rtg-2026:m03:aula-05:rg:c": "60 eV",
          "option:rtg-2026:m03:aula-05:rg:d": "600 keV"
        },
        "feedback": {
          "correct": "El número y el prefijo coinciden: un electrón acelerado por 60 kV gana 60 keV.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "El campo magnético de la Tierra es de unos 0,00005 T en la superficie. ¿Aproximadamente cuántas veces más intenso es un imán de RM de 3 T?",
        "options": {
          "option:rtg-2026:m03:aula-05:rt:a": "Unas 60 veces",
          "option:rtg-2026:m03:aula-05:rt:b": "Unas 600 veces",
          "option:rtg-2026:m03:aula-05:rt:c": "Unas 6000 veces",
          "option:rtg-2026:m03:aula-05:rt:d": "Unas 60 000 veces"
        },
        "feedback": {
          "correct": "3 dividido entre 0,00005 da 60 000. Esa diferencia explica por qué un imán de RM atrae objetos que el campo terrestre no mueve.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m03:aula-06": {
      "hook": "Completa la frase: antes de elegir una fórmula, listo lo que conozco e identifico la magnitud que necesito...",
      "guided": {
        "prompt": "La corriente es de 100 mA y el tiempo es de 0,3 s. ¿Qué relación entrega el producto en mAs?",
        "options": {
          "option:rtg-2026:m03:aula-06:rg:a": "v = f × λ",
          "option:rtg-2026:m03:aula-06:rg:b": "E = h × f",
          "option:rtg-2026:m03:aula-06:rg:c": "Ley del inverso del cuadrado",
          "option:rtg-2026:m03:aula-06:rg:d": "Q = I × t"
        },
        "feedback": {
          "correct": "Usa corriente y tiempo para obtener el producto pedido: 100 mA por 0,3 s da 30 mAs.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un altavoz de prueba emite sonido a 500 Hz y la tabla indica una longitud de onda de 0,7 m en el aire de la sala. ¿Qué ecuación da la velocidad del sonido y cuál es su valor?",
        "options": {
          "option:rtg-2026:m03:aula-06:rt:a": "v = f × λ, que da 350 m/s.",
          "option:rtg-2026:m03:aula-06:rt:b": "v = f ÷ λ, que da unos 714 m/s.",
          "option:rtg-2026:m03:aula-06:rt:c": "v = λ ÷ f, que da 0,0014 m/s.",
          "option:rtg-2026:m03:aula-06:rt:d": "v = f + λ, que da 500,7 m/s."
        },
        "feedback": {
          "correct": "Hallas la velocidad multiplicando frecuencia por longitud de onda: 500 por 0,7 es 350 m/s. La ecuación también vale para el sonido.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
