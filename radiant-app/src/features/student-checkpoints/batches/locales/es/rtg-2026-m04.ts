// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M04_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m04",
  "unitId": "unit:rtg-2026:m04",
  "contentVersion": "rtg-2026-m04-v1",
  "locale": "es",
  "materialSha256": "dda43645e3092cb3787c86349ac691ad7a546a5f0a0904b19d50a6310ddfe835",
  "presentation": {
    "title": "Radiación, interacción y protección",
    "description": "De la producción de rayos X al detector: interacciones con la materia, efectos biológicos, principios de protección radiológica y cuándo detenerse y llamar al equipo.",
    "unitTitle": "Radiación, interacción y protección",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Radiación, interacción y protección."
    }
  },
  "activities": {
    "activity:rtg-2026:m04:aula-01": {
      "step:rtg-2026:m04:aula-01:abertura": {
        "kind": "presentation",
        "title": "Producción y detección de rayos X",
        "body": "Ordena las etapas desde el filamento del tubo de rayos X hasta el detector.",
        "dialogue": {
          "setting": "Laboratorio didáctico con el panel de control apagado",
          "lines": [
            {
              "text": "Presiono el botón y aparece una imagen. ¿Qué ocurre en el medio?"
            },
            {
              "text": "Muchas cosas en una fracción de segundo. Empieza en un filamento caliente y termina en el detector."
            },
            {
              "text": "Sigamos los pasos en orden. ¿En qué etapa crees que ganan energía los electrones?"
            }
          ]
        }
      },
      "step:rtg-2026:m04:aula-01:conceito": {
        "kind": "presentation",
        "title": "Del filamento al detector",
        "body": "En un tubo de rayos X, un filamento calentado en el cátodo libera electrones. La alta tensión los acelera hacia el ánodo, donde chocan contra un blanco, por lo general de tungsteno. Al frenarse producen rayos X, aunque la mayor parte de su energía se convierte en calor. El haz atraviesa el cuerpo y el detector registra lo que llega al otro lado. En un detector de panel plano indirecto, los rayos X se convierten en luz, luego la luz pasa a carga eléctrica y el detector lee esa carga píxel por píxel. Este esquema muestra la secuencia general de la radiografía.",
        "keyPoints": [
          "El filamento libera electrones, la alta tensión los acelera y los rayos X se generan en el blanco.",
          "Menos del 1 % de la energía de los electrones se vuelve rayos X; el resto se convierte en calor.",
          "El detector registra la radiación que logra atravesar el cuerpo."
        ]
      },
      "interaction:rtg-2026:m04:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Al estudiar ondas y espectro comparaste la luz visible y los rayos X. ¿En qué se diferencian los rayos X de la luz visible?",
        "help": "¿Qué extremo del espectro tiene energía suficiente para atravesar el cuerpo?",
        "feedback": {
          "correct": "Exacto: los rayos X son radiación electromagnética de mayor energía, por eso atraviesan la mayoría de los objetos, incluido el cuerpo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Al estudiar ondas y espectro comparaste la luz visible y los rayos X. ¿En qué se diferencian los rayos X de la luz visible?",
        "options": {
          "option:rtg-2026:m04:aula-01:i1:a": {
            "label": "Son partículas con masa, como los electrones",
            "explanation": "Los rayos X son radiación electromagnética, igual que la luz. Piensa en qué lugar del espectro ocupa cada uno."
          },
          "option:rtg-2026:m04:aula-01:i1:b": {
            "label": "Transportan más energía que la luz visible",
            "explanation": "Exacto: los rayos X son radiación electromagnética de mayor energía, por eso atraviesan la mayoría de los objetos, incluido el cuerpo."
          },
          "option:rtg-2026:m04:aula-01:i1:c": {
            "label": "Necesitan un medio material para propagarse",
            "explanation": "Las ondas electromagnéticas pueden viajar en el vacío. Piensa en qué cambia de un extremo al otro del espectro."
          },
          "option:rtg-2026:m04:aula-01:i1:d": {
            "label": "Tienen menos energía que las ondas de radio",
            "explanation": "Las ondas de radio se encuentran en el extremo de menor energía del espectro."
          }
        }
      },
      "interaction:rtg-2026:m04:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena las etapas de producción de rayos X dentro del tubo.",
        "help": "Empieza por lo que debe calentarse y termina por lo que sale del tubo.",
        "feedback": {
          "correct": "Seguiste la secuencia completa: cada etapa depende de la anterior.",
          "incorrect": "Empieza por el filamento: el calor libera electrones y la alta tensión les da la energía que pierden al frenarse en el blanco."
        },
        "prompt": "Ordena las etapas de producción de rayos X dentro del tubo.",
        "items": {
          "item:rtg-2026:m04:aula-01:i2:4": "Los electrones se frenan en el blanco",
          "item:rtg-2026:m04:aula-01:i2:1": "Se calienta el filamento del cátodo",
          "item:rtg-2026:m04:aula-01:i2:3": "La alta tensión acelera los electrones hacia el ánodo",
          "item:rtg-2026:m04:aula-01:i2:5": "La interacción produce rayos X y mucho calor",
          "item:rtg-2026:m04:aula-01:i2:2": "El filamento libera electrones"
        }
      },
      "interaction:rtg-2026:m04:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada componente del esquema con su función.",
        "help": "¿Qué componente libera electrones, cuál los acelera, cuál convierte su energía y cuál registra el haz?",
        "feedback": {
          "correct": "Asociaste cada función con su componente del sistema, desde liberar electrones hasta registrar el haz.",
          "incorrect": "Sigue el haz desde donde nace hasta donde llega: cada componente cumple una función distinta."
        },
        "prompt": "Relaciona cada componente del esquema con su función.",
        "pairs": {
          "pair:rtg-2026:m04:aula-01:i3:1": {
            "left": "Filamento (cátodo)",
            "right": "Libera electrones al calentarse"
          },
          "pair:rtg-2026:m04:aula-01:i3:2": {
            "left": "Alta tensión",
            "right": "Acelera los electrones hacia el blanco"
          },
          "pair:rtg-2026:m04:aula-01:i3:3": {
            "left": "Blanco (ánodo)",
            "right": "Frena los electrones y produce rayos X"
          },
          "pair:rtg-2026:m04:aula-01:i3:4": {
            "left": "Detector",
            "right": "Registra la radiación que atraviesa el cuerpo"
          }
        }
      },
      "interaction:rtg-2026:m04:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cuál es la primera conversión en este detector indirecto?",
        "help": "La palabra \"indirecto\" indica que hay un paso intermedio al comienzo.",
        "feedback": {
          "correct": "Exacto: el centelleador convierte rayos X en luz, los fotodiodos transforman la luz en carga y la matriz de lectura lee cada píxel.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cuál es la primera conversión en este detector indirecto?",
        "context": "En el laboratorio, la Profa. Lia muestra un detector de panel plano indirecto con centelleador, matriz de fotodiodos y matriz de lectura. Le pregunta a Duda qué ocurre primero cuando llegan los rayos X.",
        "options": {
          "option:rtg-2026:m04:aula-01:i4:a": {
            "label": "La carga eléctrica se lee píxel por píxel",
            "explanation": "La lectura es el paso final; antes ocurren dos conversiones."
          },
          "option:rtg-2026:m04:aula-01:i4:b": {
            "label": "Los fotodiodos convierten luz en carga",
            "explanation": "Esa es la segunda conversión. ¿De dónde proviene la luz que llega a los fotodiodos?"
          },
          "option:rtg-2026:m04:aula-01:i4:c": {
            "label": "Los rayos X pasan directo a carga",
            "explanation": "Así funciona un detector directo. Un detector indirecto empieza con un paso que produce luz."
          },
          "option:rtg-2026:m04:aula-01:i4:d": {
            "label": "El centelleador convierte rayos X en luz",
            "explanation": "Exacto: el centelleador convierte rayos X en luz, los fotodiodos transforman la luz en carga y la matriz de lectura lee cada píxel."
          }
        }
      },
      "interaction:rtg-2026:m04:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En un modelo simplificado, la tensión del tubo aumenta de 60 kVp a 100 kVp. ¿Qué ocurre con la energía máxima de los fotones del haz?",
        "help": "Piensa en cuánta energía gana cada electrón al ser acelerado.",
        "feedback": {
          "correct": "Exacto: un electrón acelerado por 100 kV puede transferir hasta 100 keV a un fotón. Este modelo ilustra la física del tubo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En un modelo simplificado, la tensión del tubo aumenta de 60 kVp a 100 kVp. ¿Qué ocurre con la energía máxima de los fotones del haz?",
        "options": {
          "option:rtg-2026:m04:aula-01:i5:a": {
            "label": "Aumenta junto con la tensión aplicada",
            "explanation": "Exacto: un electrón acelerado por 100 kV puede transferir hasta 100 keV a un fotón. Este modelo ilustra la física del tubo."
          },
          "option:rtg-2026:m04:aula-01:i5:b": {
            "label": "Disminuye porque los electrones rápidos frenan menos",
            "explanation": "Los electrones con más energía pueden generar fotones más energéticos. Recuerda qué hace la tensión sobre los electrones."
          },
          "option:rtg-2026:m04:aula-01:i5:c": {
            "label": "No cambia porque solo la corriente modifica la energía",
            "explanation": "La energía máxima depende de cuánta energía gana cada electrón, y es la tensión lo que los acelera."
          },
          "option:rtg-2026:m04:aula-01:i5:d": {
            "label": "No cambia porque solo importa el filamento",
            "explanation": "El filamento libera los electrones, pero la tensión determina cuánta energía tienen al chocar con el blanco."
          }
        }
      },
      "step:rtg-2026:m04:aula-01:fecho": {
        "kind": "presentation",
        "title": "La secuencia completa",
        "body": "Un filamento caliente libera electrones que se aceleran y se frenan en el blanco. El haz de rayos X atraviesa el cuerpo y llega al detector. Ahora también puedes indicar en qué etapa la mayor parte de la energía se vuelve calor.",
        "dialogue": {
          "lines": [
            {
              "text": "Si algo falla en una imagen, pregunta primero en qué etapa de la secuencia estás."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m04:aula-02": {
      "step:rtg-2026:m04:aula-02:abertura": {
        "kind": "presentation",
        "title": "Interacciones con la materia",
        "body": "Compara el efecto fotoeléctrico y el efecto Compton según cómo afectan la imagen.",
        "dialogue": {
          "setting": "Laboratorio didáctico",
          "lines": [
            {
              "text": "Si el haz atraviesa el cuerpo, ¿por qué el hueso se ve tan distinto del músculo?"
            },
            {
              "text": "Algunos fotones se absorben y otros cambian de dirección. ¿Cómo afecta cada caso a la imagen?"
            },
            {
              "text": "Dos interacciones explican casi todo a energías diagnósticas. Comparémoslas."
            }
          ]
        }
      },
      "step:rtg-2026:m04:aula-02:conceito": {
        "kind": "presentation",
        "title": "Absorción o dispersión",
        "body": "Dos interacciones predominan en energías diagnósticas. En el efecto fotoeléctrico, un electrón de capa interna absorbe el fotón por completo. Esto es mucho más probable en materiales con número atómico alto y menos probable al subir la energía del fotón, lo que ayuda a diferenciar hueso y tejido blando. En el efecto Compton, el fotón interactúa con un electrón débilmente ligado, pierde parte de su energía y cambia de dirección. Depende poco del número atómico y es la fuente principal de radiación dispersa. En tejido blando predomina la absorción fotoeléctrica hasta unos 30 keV, y arriba de eso, la dispersión Compton.",
        "keyPoints": [
          "La absorción fotoeléctrica elimina el fotón y depende fuertemente del número atómico.",
          "La dispersión Compton cambia la dirección del fotón y produce radiación dispersa.",
          "A mayor energía, la dispersión Compton prevalece sobre la absorción fotoeléctrica."
        ]
      },
      "interaction:rtg-2026:m04:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior seguiste el haz del tubo al detector. ¿Qué registra el detector?",
        "help": "¿De qué lado del paciente se encuentra el detector?",
        "feedback": {
          "correct": "Exacto: la imagen se forma a partir de lo que queda del haz tras atravesar el cuerpo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior seguiste el haz del tubo al detector. ¿Qué registra el detector?",
        "options": {
          "option:rtg-2026:m04:aula-02:i1:a": {
            "label": "La energía que se volvió calor en el blanco",
            "explanation": "El calor se queda en el tubo. Piensa en qué llega al otro lado del cuerpo."
          },
          "option:rtg-2026:m04:aula-02:i1:b": {
            "label": "Los electrones acelerados por la alta tensión",
            "explanation": "Los electrones se detienen en el blanco; lo que sale del tubo son rayos X."
          },
          "option:rtg-2026:m04:aula-02:i1:c": {
            "label": "La radiación que atravesó el cuerpo",
            "explanation": "Exacto: la imagen se forma a partir de lo que queda del haz tras atravesar el cuerpo."
          },
          "option:rtg-2026:m04:aula-02:i1:d": {
            "label": "La luz visible reflejada por la piel",
            "explanation": "Eso describe una fotografía. Una radiografía registra la parte del haz de rayos X que logra atravesar."
          }
        }
      },
      "interaction:rtg-2026:m04:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada interacción con lo que ocurre con el fotón y con el tipo de electrón involucrado.",
        "help": "La absorción completa involucra un electrón fuertemente ligado al átomo.",
        "feedback": {
          "correct": "Comparaste ambas interacciones: una absorbe el fotón y la otra lo desvía, cada una con un tipo distinto de electrón.",
          "incorrect": "Pregúntate si el fotón desaparece o sigue en otra dirección, y luego con qué tipo de electrón interactúa."
        },
        "prompt": "Relaciona cada interacción con lo que ocurre con el fotón y con el tipo de electrón involucrado.",
        "pairs": {
          "pair:rtg-2026:m04:aula-02:i2:1": {
            "left": "Efecto fotoeléctrico: fotón",
            "right": "Se absorbe por completo"
          },
          "pair:rtg-2026:m04:aula-02:i2:2": {
            "left": "Efecto Compton: fotón",
            "right": "Pierde parte de su energía y cambia de dirección"
          },
          "pair:rtg-2026:m04:aula-02:i2:3": {
            "left": "Efecto fotoeléctrico: electrón",
            "right": "Está fuertemente ligado en una capa interna"
          },
          "pair:rtg-2026:m04:aula-02:i2:4": {
            "left": "Efecto Compton: electrón",
            "right": "Está libre o débilmente ligado al átomo"
          }
        }
      },
      "interaction:rtg-2026:m04:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena las etapas de una interacción fotoeléctrica.",
        "help": "Un electrón debe salir antes de que otro pueda ocupar su lugar.",
        "feedback": {
          "correct": "Seguiste la secuencia desde la llegada del fotón hasta la absorción, la expulsión y la liberación de energía.",
          "incorrect": "La vacante se abre cuando el electrón interno sale expulsado; solo entonces otro electrón puede ocuparla."
        },
        "prompt": "Ordena las etapas de una interacción fotoeléctrica.",
        "items": {
          "item:rtg-2026:m04:aula-02:i3:3": "Un electrón de una capa externa ocupa la vacante",
          "item:rtg-2026:m04:aula-02:i3:1": "El fotón alcanza un electrón de capa interna",
          "item:rtg-2026:m04:aula-02:i3:4": "El átomo libera la energía de esa transición",
          "item:rtg-2026:m04:aula-02:i3:2": "El fotón se absorbe y el electrón sale expulsado"
        }
      },
      "interaction:rtg-2026:m04:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué le respondes a Caio sobre los bloques?",
        "help": "¿Qué propiedad del material vuelve más probable la absorción completa?",
        "feedback": {
          "correct": "Exacto: un número atómico más alto aumenta mucho la probabilidad de absorción fotoeléctrica.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué le respondes a Caio sobre los bloques?",
        "context": "En un modelo didáctico, un mismo haz de baja energía incide sobre dos bloques del mismo grosor: uno tiene número atómico alto y el otro bajo. Caio pregunta cuál absorbe más fotones por efecto fotoeléctrico.",
        "options": {
          "option:rtg-2026:m04:aula-02:i4:a": {
            "label": "El de mayor número atómico: allí es más probable el efecto",
            "explanation": "Exacto: un número atómico más alto aumenta mucho la probabilidad de absorción fotoeléctrica."
          },
          "option:rtg-2026:m04:aula-02:i4:b": {
            "label": "El de menor número atómico: sus electrones están más sueltos",
            "explanation": "Los electrones débilmente ligados intervienen en el efecto Compton. La absorción fotoeléctrica ocurre con electrones internos."
          },
          "option:rtg-2026:m04:aula-02:i4:c": {
            "label": "Ambos por igual, porque tienen exactamente el mismo grosor",
            "explanation": "Los bloques tienen el mismo grosor pero son de materiales distintos. ¿Qué propiedad pesa más en la absorción fotoeléctrica?"
          },
          "option:rtg-2026:m04:aula-02:i4:d": {
            "label": "Ninguno de los dos, porque el haz es de baja energía",
            "explanation": "Las bajas energías de fotones favorecen la absorción fotoeléctrica."
          }
        }
      },
      "interaction:rtg-2026:m04:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En un esquema con medio de contraste de bario en el tubo digestivo, la estructura llena de bario destaca frente al tejido vecino. ¿Qué lo explica?",
        "help": "¿Qué cambia cuando el haz atraviesa el bario en comparación con el tejido vecino?",
        "feedback": {
          "correct": "Exacto: los medios de contraste con número atómico alto absorben más fotones y hacen destacar las estructuras que llenan.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En un esquema con medio de contraste de bario en el tubo digestivo, la estructura llena de bario destaca frente al tejido vecino. ¿Qué lo explica?",
        "options": {
          "option:rtg-2026:m04:aula-02:i5:a": {
            "label": "El bario dispersa fotones sin absorber ninguno",
            "explanation": "La dispersión por sí sola no explicaría por qué destaca la estructura. Piensa en el número atómico."
          },
          "option:rtg-2026:m04:aula-02:i5:b": {
            "label": "El bario emite sus propios rayos X durante el examen",
            "explanation": "El bario cambia cuánto haz se absorbe; el tubo sigue siendo la fuente de rayos X."
          },
          "option:rtg-2026:m04:aula-02:i5:c": {
            "label": "El bario es menos denso que el tejido blando",
            "explanation": "En este ejemplo, un material menos denso absorbería menos. ¿Qué hace que el bario absorba más?"
          },
          "option:rtg-2026:m04:aula-02:i5:d": {
            "label": "El bario tiene número atómico alto y absorbe más",
            "explanation": "Exacto: los medios de contraste con número atómico alto absorben más fotones y hacen destacar las estructuras que llenan."
          }
        }
      },
      "step:rtg-2026:m04:aula-02:fecho": {
        "kind": "presentation",
        "title": "Dos interacciones, dos resultados",
        "body": "La absorción fotoeléctrica elimina fotones del haz y ayuda a diferenciar materiales. La dispersión Compton desvía los fotones y genera radiación dispersa. Además puedes explicar cómo la energía del haz desplaza ese equilibrio.",
        "dialogue": {
          "lines": [
            {
              "text": "¿Absorbido o dispersado? Lleva esa pregunta a la próxima lección."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m04:aula-03": {
      "step:rtg-2026:m04:aula-03:abertura": {
        "kind": "presentation",
        "title": "Atenuación y radiación dispersa",
        "body": "Usa un modelo para predecir cómo el grosor del objeto, el tamaño del campo y una rejilla afectan la atenuación y la dispersión.",
        "dialogue": {
          "setting": "Sala de imagen simulada con un maniquí",
          "lines": [
            {
              "text": "Hoy nuestro paciente es un maniquí. Abriré el campo más de lo necesario. ¿Qué esperas que pase?"
            },
            {
              "text": "Se expone un área más grande. ¿Eso significa más radiación dispersa?"
            },
            {
              "text": "Antes de comprobarlo, ¿hacia dónde crees que va esa radiación dispersa?"
            }
          ]
        }
      },
      "step:rtg-2026:m04:aula-03:conceito": {
        "kind": "presentation",
        "title": "Dónde pierde intensidad el haz",
        "body": "La atenuación es la pérdida de intensidad del haz al atravesar la materia, por absorción y dispersión. Un material más grueso o denso atenúa más y crea diferencias en la imagen. La radiación dispersa viaja en todas direcciones y reduce el contraste; aumenta con el volumen irradiado, el tamaño del campo y la tensión del tubo. Cerrar la colimación reduce la dispersión. Una rejilla bloquea parte de la dispersión antes del detector, pero absorbe parte del haz primario y eleva la dosis al paciente. En fluoroscopia, la dispersión del paciente es la principal fuente de dosis del personal. Son tendencias generales, no ajustes técnicos.",
        "keyPoints": [
          "Un material más grueso o denso aumenta la atenuación.",
          "Un campo más grande genera más radiación dispersa y reduce el contraste.",
          "La radiación dispersa viaja en todas direcciones, incluso hacia el personal."
        ]
      },
      "interaction:rtg-2026:m04:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior, ¿qué interacción identificaste como la fuente principal de radiación dispersa?",
        "help": "Pregúntate si el fotón se absorbe o cambia de dirección.",
        "feedback": {
          "correct": "Exacto: el efecto Compton desvía fotones y origina la radiación dispersa.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior, ¿qué interacción identificaste como la fuente principal de radiación dispersa?",
        "options": {
          "option:rtg-2026:m04:aula-03:i1:a": {
            "label": "El efecto fotoeléctrico, porque absorbe el fotón",
            "explanation": "Un fotón absorbido no puede dispersarse. ¿Qué interacción cambia la dirección del fotón?"
          },
          "option:rtg-2026:m04:aula-03:i1:b": {
            "label": "El frenado de electrones en el blanco del tubo",
            "explanation": "El frenado de electrones produce el haz dentro del tubo. La dispersión ocurre en el objeto irradiado."
          },
          "option:rtg-2026:m04:aula-03:i1:c": {
            "label": "La conversión de luz en carga en el detector",
            "explanation": "Esa conversión forma parte de la lectura del detector. Piensa en lo que ocurre mientras el haz atraviesa el cuerpo."
          },
          "option:rtg-2026:m04:aula-03:i1:d": {
            "label": "El efecto Compton, porque desvía el fotón",
            "explanation": "Exacto: el efecto Compton desvía fotones y origina la radiación dispersa."
          }
        }
      },
      "interaction:rtg-2026:m04:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Antes de ver los resultados, relaciona cada cambio en el modelo con el efecto esperado.",
        "help": "En cada cambio pregúntate si queda más o menos tejido dentro del haz.",
        "feedback": {
          "correct": "Campos y volúmenes mayores generan más dispersión. La colimación y la rejilla la reducen en el detector, aunque la rejilla aumenta la dosis al paciente.",
          "incorrect": "Analiza un cambio a la vez: ¿modifica el volumen irradiado, filtra la dispersión o añade más material en el camino del haz?"
        },
        "prompt": "Antes de ver los resultados, relaciona cada cambio en el modelo con el efecto esperado.",
        "pairs": {
          "pair:rtg-2026:m04:aula-03:i2:1": {
            "left": "Abrir más el campo",
            "right": "Más dispersión y menor contraste"
          },
          "pair:rtg-2026:m04:aula-03:i2:2": {
            "left": "Cerrar la colimación",
            "right": "Menos radiación dispersa en la imagen"
          },
          "pair:rtg-2026:m04:aula-03:i2:3": {
            "left": "Aumentar el grosor del objeto",
            "right": "Mayor atenuación del haz"
          },
          "pair:rtg-2026:m04:aula-03:i2:4": {
            "left": "Usar una rejilla",
            "right": "Menos dispersión, con mayor dosis al paciente"
          }
        }
      },
      "interaction:rtg-2026:m04:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena las etapas del recorrido de la radiación dispersa usando el modelo con maniquí.",
        "help": "Sigue a un fotón desde que entra en el maniquí hasta donde puede terminar.",
        "feedback": {
          "correct": "Seguiste el haz al entrar en el maniquí y la radiación dispersa al salir en todas direcciones, incluso hacia el detector.",
          "incorrect": "La dispersión se produce cuando el haz encuentra el objeto; solo después puede llegar al detector."
        },
        "prompt": "Ordena las etapas del recorrido de la radiación dispersa usando el modelo con maniquí.",
        "items": {
          "item:rtg-2026:m04:aula-03:i3:2": "Algunos fotones cambian de dirección en su interior",
          "item:rtg-2026:m04:aula-03:i3:4": "Parte llega al detector y reduce el contraste",
          "item:rtg-2026:m04:aula-03:i3:1": "El haz primario entra en el maniquí",
          "item:rtg-2026:m04:aula-03:i3:3": "La radiación dispersa sale en todas direcciones"
        }
      },
      "interaction:rtg-2026:m04:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: Estás en la cabina con Caio. ¿Qué haces?",
        "help": "¿Quién necesita estar dentro de la sala al momento de la exposición?",
        "feedback": {
          "correct": "Exacto: avisa antes de exponer. Solo deben quedarse en la sala las personas indispensables y con protección frente a la dispersión.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Estás en la cabina con Caio. ¿Qué haces?",
        "context": "Durante una exposición simulada con maniquí, Caio está por disparar desde la cabina de control. Duda sigue junto a la mesa sin prendas de protección. Caio mira el panel y todavía no la ha visto.",
        "options": {
          "option:rtg-2026:m04:aula-03:i4:a": {
            "label": "Esperar la exposición y avisar después a la Profa. Lia",
            "explanation": "Avisar después no evita la exposición: la radiación dispersa alcanzaría a Duda mientras el haz esté activo."
          },
          "option:rtg-2026:m04:aula-03:i4:b": {
            "label": "Pedir a Caio que detenga la exposición y llamar a Duda",
            "explanation": "Exacto: avisa antes de exponer. Solo deben quedarse en la sala las personas indispensables y con protección frente a la dispersión."
          },
          "option:rtg-2026:m04:aula-03:i4:c": {
            "label": "Entrar en la sala y quedarte junto a Duda al exponer",
            "explanation": "Eso expondría sin necesidad a dos personas. Recuerda quién necesita estar en la sala."
          },
          "option:rtg-2026:m04:aula-03:i4:d": {
            "label": "Pedirle a Duda que solo dé un paso hacia atrás",
            "explanation": "La radiación dispersa viaja en todas direcciones. Un paso atrás no sustituye salir de la sala ni usar la protección exigida."
          }
        }
      },
      "interaction:rtg-2026:m04:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué debes informar al equipo antes de la exposición?",
        "help": "¿Quién más está en la habitación aparte del paciente al que se le hará el estudio?",
        "feedback": {
          "correct": "Exacto: informa ambas cosas. El equipo decide cómo aplicar barrera o distancia para otros pacientes y cuánto debe alejarse el visitante.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué debes informar al equipo antes de la exposición?",
        "context": "En una unidad de hospitalización simulada, el profesional de imagen prepara una radiografía portátil en la cama. La cama ocupada contigua no puede moverse y hay un visitante cerca de la puerta. El profesional pregunta qué observaste.",
        "options": {
          "option:rtg-2026:m04:aula-03:i5:a": {
            "label": "La cama contigua no tiene barrera y hay un visitante cerca",
            "explanation": "Exacto: informa ambas cosas. El equipo decide cómo aplicar barrera o distancia para otros pacientes y cuánto debe alejarse el visitante."
          },
          "option:rtg-2026:m04:aula-03:i5:b": {
            "label": "Nada: el haz apunta solo al paciente del examen",
            "explanation": "El haz primario apunta al paciente del estudio, pero la radiación dispersa viaja en todas direcciones."
          },
          "option:rtg-2026:m04:aula-03:i5:c": {
            "label": "Que el visitante puede sujetar el detector en su lugar",
            "explanation": "Eso colocaría al visitante junto al haz. En este ejercicio, nadie debe sujetar el receptor de imagen con las manos al exponer."
          },
          "option:rtg-2026:m04:aula-03:i5:d": {
            "label": "Que el paciente de la cama vecina puede darse vuelta",
            "explanation": "Darse vuelta no brinda blindaje. Piensa en qué protege a quienes no pueden salir de la habitación."
          }
        }
      },
      "step:rtg-2026:m04:aula-03:fecho": {
        "kind": "presentation",
        "title": "Predecir el efecto antes de exponer",
        "body": "Ahora puedes usar un modelo para predecir cómo el grosor, el tamaño del campo y una rejilla modifican la atenuación y la dispersión. La radiación dispersa alcanza tanto al detector como a las personas cercanas.",
        "dialogue": {
          "lines": [
            {
              "text": "Ajusta el campo a la zona que necesitas: ayuda a la imagen y a quienes están en la sala."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m04:aula-04": {
      "step:rtg-2026:m04:aula-04:abertura": {
        "kind": "presentation",
        "title": "Efectos biológicos",
        "body": "Distingue las reacciones tisulares de los efectos estocásticos y explica qué significa el riesgo para una población.",
        "dialogue": {
          "setting": "Sala de espera simulada",
          "lines": [
            {
              "text": "¿Esta radiografía me va a enfermar?",
              "name": "Sra. Marta"
            },
            {
              "text": "Yo... no estoy segura de qué puedo decirle."
            },
            {
              "text": "No puedes predecir qué le ocurrirá a ella, pero sí explicar qué es el riesgo y llamar al profesional de imagen. ¿En qué difiere un efecto probable de uno seguro?"
            }
          ]
        }
      },
      "step:rtg-2026:m04:aula-04:conceito": {
        "kind": "presentation",
        "title": "Umbrales de dosis y probabilidad",
        "body": "La radiación ionizante puede causar dos tipos de efectos. Las reacciones tisulares, o efectos deterministas, aparecen por encima de un umbral de dosis y su gravedad aumenta con la dosis, como las quemaduras en la piel y el daño al cristalino. Los efectos estocásticos, como el cáncer y los efectos hereditarios, se describen como probabilidad: para protección radiológica se asume que no hay umbral, que la probabilidad sube con la dosis y que la gravedad no depende de ella. Incluso dosis bajas conllevan un pequeño aumento del riesgo en poblaciones, nunca un pronóstico individual. Explica el concepto general y deriva las dudas personales al equipo.",
        "keyPoints": [
          "Una reacción tisular tiene umbral y su gravedad aumenta con la dosis.",
          "En los efectos estocásticos, el modelo asume que la probabilidad sube con la dosis, sin umbral.",
          "El riesgo describe probabilidad en una población, no un pronóstico individual."
        ]
      },
      "interaction:rtg-2026:m04:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Al inicio de la ruta separaste tareas técnicas de decisiones clínicas. ¿Qué acción es una decisión clínica fuera de tu papel en la simulación?",
        "help": "Busca la acción que toma una decisión sobre la atención clínica de una persona.",
        "feedback": {
          "correct": "Exacto: decidir si un examen corresponde es una decisión clínica. Llama al equipo si alguien te lo pregunta.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Al inicio de la ruta separaste tareas técnicas de decisiones clínicas. ¿Qué acción es una decisión clínica fuera de tu papel en la simulación?",
        "options": {
          "option:rtg-2026:m04:aula-04:i1:a": {
            "label": "Decidir si el paciente necesita el examen",
            "explanation": "Exacto: decidir si un examen corresponde es una decisión clínica. Llama al equipo si alguien te lo pregunta."
          },
          "option:rtg-2026:m04:aula-04:i1:b": {
            "label": "Informar al equipo lo que observaste",
            "explanation": "Describir lo que viste forma parte de tu papel como estudiante."
          },
          "option:rtg-2026:m04:aula-04:i1:c": {
            "label": "Avisar antes de una exposición insegura",
            "explanation": "Avisar protege a las personas y entra en tu papel. ¿Qué decisión corresponde al equipo clínico?"
          },
          "option:rtg-2026:m04:aula-04:i1:d": {
            "label": "Explicar un concepto en términos generales",
            "explanation": "Puedes explicar un concepto general y derivar al equipo las preguntas sobre un caso particular."
          }
        }
      },
      "interaction:rtg-2026:m04:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada término con su descripción o ejemplo.",
        "help": "Un tipo trata sobre cuán grave puede ser el efecto; el otro, sobre cuán probable es.",
        "feedback": {
          "correct": "Separaste umbral y gravedad de probabilidad en un modelo sin umbral.",
          "incorrect": "Pregúntate si existe una dosis por debajo de la cual el efecto no ocurre."
        },
        "prompt": "Relaciona cada término con su descripción o ejemplo.",
        "pairs": {
          "pair:rtg-2026:m04:aula-04:i2:1": {
            "left": "Reacción tisular",
            "right": "Tiene umbral y su gravedad sube con la dosis"
          },
          "pair:rtg-2026:m04:aula-04:i2:2": {
            "left": "Efecto estocástico",
            "right": "La probabilidad sube con la dosis, sin umbral en el modelo"
          },
          "pair:rtg-2026:m04:aula-04:i2:3": {
            "left": "Quemadura en la piel",
            "right": "Ejemplo de reacción tisular"
          },
          "pair:rtg-2026:m04:aula-04:i2:4": {
            "left": "Cáncer",
            "right": "Ejemplo de efecto estocástico"
          }
        }
      },
      "interaction:rtg-2026:m04:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Una guía de estudio dice: \"El efecto no ocurre por debajo de cierta dosis. Por encima de esa dosis, la gravedad aumenta conforme sube la dosis\". ¿Qué tipo de efecto describe?",
        "help": "Busca las palabras que indican que el efecto tiene umbral y puede agravarse.",
        "feedback": {
          "correct": "Exacto: un umbral de dosis y una gravedad creciente son rasgos propios de una reacción tisular.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Una guía de estudio dice: \"El efecto no ocurre por debajo de cierta dosis. Por encima de esa dosis, la gravedad aumenta conforme sube la dosis\". ¿Qué tipo de efecto describe?",
        "options": {
          "option:rtg-2026:m04:aula-04:i3:a": {
            "label": "Efecto estocástico, porque trata de probabilidad",
            "explanation": "La guía describe un umbral y gravedad creciente. Fíjate en esas dos pistas."
          },
          "option:rtg-2026:m04:aula-04:i3:b": {
            "label": "Efecto hereditario, porque pasa a la descendencia",
            "explanation": "Los efectos hereditarios se tratan como estocásticos y el modelo de protección asume que no tienen umbral."
          },
          "option:rtg-2026:m04:aula-04:i3:c": {
            "label": "Reacción tisular, por su umbral y gravedad",
            "explanation": "Exacto: un umbral de dosis y una gravedad creciente son rasgos propios de una reacción tisular."
          },
          "option:rtg-2026:m04:aula-04:i3:d": {
            "label": "Efecto Compton, porque implica dispersión",
            "explanation": "El efecto Compton es una interacción física entre un fotón y la materia."
          }
        }
      },
      "interaction:rtg-2026:m04:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué respuesta respeta tu papel como estudiante?",
        "help": "¿Estás explicando una idea general o prediciendo qué le pasará a la Sra. Marta?",
        "feedback": {
          "correct": "Exacto: escuchaste su inquietud y la llevaste a la persona responsable del examen.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué respuesta respeta tu papel como estudiante?",
        "context": "La Sra. Marta espera una radiografía de tórax en una simulación. Una vecina le dijo que los rayos X causan cáncer y te pregunta si el examen de hoy la enfermará. El profesional de imagen está en la sala contigua.",
        "options": {
          "option:rtg-2026:m04:aula-04:i4:a": {
            "label": "Garantizar que el examen de hoy tiene riesgo cero",
            "explanation": "No puedes garantizar riesgo cero, y esa respuesta cierra la posibilidad de que hable con el equipo."
          },
          "option:rtg-2026:m04:aula-04:i4:b": {
            "label": "Escucharla y llamar al profesional de imagen",
            "explanation": "Exacto: escuchaste su inquietud y la llevaste a la persona responsable del examen."
          },
          "option:rtg-2026:m04:aula-04:i4:c": {
            "label": "Calcular su riesgo según cuántos exámenes se ha hecho",
            "explanation": "Estimar el riesgo individual queda fuera del papel de estudiante. Recuerda lo que dice la lección sobre poblaciones."
          },
          "option:rtg-2026:m04:aula-04:i4:d": {
            "label": "Decirle que la vecina tiene razón y sugerir cancelar",
            "explanation": "Eso podría asustarla e interferir en una decisión que corresponde al equipo clínico."
          }
        }
      },
      "interaction:rtg-2026:m04:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué concepto de la lección encaja con el efecto descrito?",
        "help": "¿El caso se centra en una probabilidad o en dosis acumulada en un mismo lugar?",
        "feedback": {
          "correct": "Exacto: la lesión cutánea por dosis alta es una reacción tisular. Es infrecuente, pero puede ocurrir en procedimientos complejos.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué concepto de la lección encaja con el efecto descrito?",
        "context": "Un estudio de caso describe un procedimiento intervencionista largo con fluoroscopia sobre la misma zona de la piel. Días después, el paciente ficticio presentó enrojecimiento allí. Un compañero dice que es solo \"mala suerte\".",
        "options": {
          "option:rtg-2026:m04:aula-04:i5:a": {
            "label": "Efecto estocástico, porque depende del azar",
            "explanation": "El caso vincula el efecto con una dosis alta concentrada en una zona de la piel. Piensa en el papel del umbral de dosis."
          },
          "option:rtg-2026:m04:aula-04:i5:b": {
            "label": "Efecto hereditario, porque apareció días después",
            "explanation": "Hereditario significa que puede afectar a la descendencia; no se refiere al tiempo que tarda en aparecer."
          },
          "option:rtg-2026:m04:aula-04:i5:c": {
            "label": "Ningún efecto de la radiación, porque no hubo dolor",
            "explanation": "El dolor no es el criterio. Recuerda el ejemplo de reacción tisular visto en la lección."
          },
          "option:rtg-2026:m04:aula-04:i5:d": {
            "label": "Reacción tisular, por la dosis alta en esa zona",
            "explanation": "Exacto: la lesión cutánea por dosis alta es una reacción tisular. Es infrecuente, pero puede ocurrir en procedimientos complejos."
          }
        }
      },
      "step:rtg-2026:m04:aula-04:fecho": {
        "kind": "presentation",
        "title": "Cómo explicar efectos y riesgo",
        "body": "Ahora puedes distinguir reacciones tisulares de efectos estocásticos y explicar el riesgo como probabilidad en poblaciones. Si alguien pregunta por un caso particular, escuchas su inquietud y llamas al equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "Explicar el concepto es tu papel. Predecir el futuro de una persona no es el papel de nadie aquí."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m04:aula-05": {
      "step:rtg-2026:m04:aula-05:abertura": {
        "kind": "presentation",
        "title": "Justificación, optimización y vigilancia",
        "body": "Explica quién es responsable de la protección radiológica y qué principios aplican a cada tipo de exposición.",
        "dialogue": {
          "setting": "Sala de reuniones del servicio simulado",
          "lines": [
            {
              "text": "Aquí tienes tu dosímetro. Es personal para este centro. Vuelve a dejarlo en el tablero cuando te retires."
            },
            {
              "text": "Entonces hay un límite de dosis para mí. ¿Y cuál es el límite para el paciente?"
            },
            {
              "text": "Antes de responder, pregúntate por qué están en la sala tú y el paciente."
            }
          ]
        }
      },
      "step:rtg-2026:m04:aula-05:conceito": {
        "kind": "presentation",
        "title": "Tres principios de protección radiológica",
        "body": "La protección radiológica se basa en tres principios. Justificación: toda exposición debe producir más beneficio que daño. Optimización: mantener las dosis tan bajas como sea razonablemente alcanzable logrando la información diagnóstica necesaria. La limitación de dosis aplica a exposiciones ocupacionales y del público, no a la exposición médica de pacientes. La prevención de accidentes respalda los tres principios. La dirección del servicio aporta los recursos y designa un responsable de protección radiológica. El personal sigue los procedimientos, usa su dosímetro y notifica cualquier hecho que aumente el riesgo. Según el centro, los dosímetros se recambian cada uno a tres meses.",
        "keyPoints": [
          "Los límites de dosis no aplican a los pacientes; sí aplican la justificación y la optimización.",
          "Los límites de dosis efectiva (ICRP 103 y GSR Part 3 del OIEA) son 20 mSv al año en promedio de cinco años para trabajadores, con un máximo de 50 mSv en un solo año; para el público, 1 mSv al año.",
          "La dirección del servicio responde por la protección radiológica; cada miembro del equipo notifica los riesgos."
        ]
      },
      "interaction:rtg-2026:m04:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior, ¿cómo trató el modelo de protección radiológica a las dosis pequeñas?",
        "help": "Piensa en la precaución que usa el modelo para dosis bajas.",
        "feedback": {
          "correct": "Exacto: esa precaución es una de las razones para justificar y optimizar cada exposición.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior, ¿cómo trató el modelo de protección radiológica a las dosis pequeñas?",
        "options": {
          "option:rtg-2026:m04:aula-05:i1:a": {
            "label": "Como inofensivas debajo de un umbral fijo",
            "explanation": "Los umbrales corresponden a reacciones tisulares. Para efectos estocásticos, el modelo asume que no hay umbral."
          },
          "option:rtg-2026:m04:aula-05:i1:b": {
            "label": "Como un pequeño aumento del riesgo",
            "explanation": "Exacto: esa precaución es una de las razones para justificar y optimizar cada exposición."
          },
          "option:rtg-2026:m04:aula-05:i1:c": {
            "label": "Como causa segura de una reacción tisular",
            "explanation": "Una reacción tisular exige superar un umbral de dosis; una dosis pequeña no garantiza ningún efecto."
          },
          "option:rtg-2026:m04:aula-05:i1:d": {
            "label": "Como un beneficio para el tejido expuesto",
            "explanation": "Repasa qué asume el modelo de protección radiológica respecto a las dosis bajas."
          }
        }
      },
      "interaction:rtg-2026:m04:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada principio o medida de protección radiológica con la pregunta que responde.",
        "help": "Solo uno de los principios establece un límite numérico de dosis.",
        "feedback": {
          "correct": "Asociaste cada idea con su finalidad: evaluar el beneficio, minimizar la dosis, respetar los límites y prever fallos.",
          "incorrect": "¿Qué pregunta habla de beneficio, cuál de reducir la dosis y cuál de un tope máximo para trabajadores o público?"
        },
        "prompt": "Relaciona cada principio o medida de protección radiológica con la pregunta que responde.",
        "pairs": {
          "pair:rtg-2026:m04:aula-05:i2:1": {
            "left": "Justificación",
            "right": "¿Esta exposición aporta más beneficio que daño?"
          },
          "pair:rtg-2026:m04:aula-05:i2:2": {
            "left": "Optimización",
            "right": "¿Es la dosis tan baja como sea razonable para el fin?"
          },
          "pair:rtg-2026:m04:aula-05:i2:3": {
            "left": "Limitación de dosis",
            "right": "¿Está dentro del límite la dosis del trabajador o del público?"
          },
          "pair:rtg-2026:m04:aula-05:i2:4": {
            "left": "Prevención de accidentes",
            "right": "¿Qué podría salir mal y cómo podemos evitarlo?"
          }
        }
      },
      "interaction:rtg-2026:m04:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los pasos para usar tu dosímetro personal durante un turno simulado.",
        "help": "Piensa dónde queda guardado el dosímetro cuando no lo llevas puesto.",
        "feedback": {
          "correct": "Seguiste la rutina desde retirarlo y colocarlo hasta llevarlo en el turno y devolverlo al tablero.",
          "incorrect": "Retira el dosímetro antes del turno y, al terminar, devuélvelo al tablero junto al dosímetro de control."
        },
        "prompt": "Ordena los pasos para usar tu dosímetro personal durante un turno simulado.",
        "items": {
          "item:rtg-2026:m04:aula-05:i3:4": "Devolverlo al tablero junto al dosímetro de control",
          "item:rtg-2026:m04:aula-05:i3:1": "Retirar tu dosímetro del tablero en la zona de libre acceso",
          "item:rtg-2026:m04:aula-05:i3:2": "Colocarlo donde indique el servicio de dosimetría",
          "item:rtg-2026:m04:aula-05:i3:3": "Llevarlo puesto durante el turno y en zonas controladas"
        }
      },
      "interaction:rtg-2026:m04:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Quién responde por cada tema según las buenas prácticas de protección?",
        "help": "¿Quién tiene autoridad para asignar recursos y quién está lo bastante cerca para notar el fallo?",
        "feedback": {
          "correct": "Exacto: la dirección aporta recursos y designa al responsable de protección radiológica; quien detecta un mayor riesgo lo notifica enseguida.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Quién responde por cada tema según las buenas prácticas de protección?",
        "context": "En el servicio simulado faltan prendas de protección en algunas salas, no se ha designado un responsable de protección radiológica y un profesional de imagen detecta un fallo que puede elevar la dosis. La Profa. Lia pregunta a quién corresponde cada tema.",
        "options": {
          "option:rtg-2026:m04:aula-05:i4:a": {
            "label": "Recursos y designación: dirección. Aviso del fallo: el profesional.",
            "explanation": "Exacto: la dirección aporta recursos y designa al responsable de protección radiológica; quien detecta un mayor riesgo lo notifica enseguida."
          },
          "option:rtg-2026:m04:aula-05:i4:b": {
            "label": "Recursos y designación: el profesional. Aviso del fallo: el paciente.",
            "explanation": "La dirección responde por los recursos y por designar al responsable. Quien detecta el fallo es quien lo notifica."
          },
          "option:rtg-2026:m04:aula-05:i4:c": {
            "label": "El paciente aporta recursos y un estudiante designa al responsable.",
            "explanation": "La dirección del servicio responde por recursos y designaciones. ¿Quién detectó el fallo?"
          },
          "option:rtg-2026:m04:aula-05:i4:d": {
            "label": "El responsable se ocupa de todo y el resto espera instrucciones.",
            "explanation": "La dirección designa al responsable, y cada miembro del equipo debe notificar cualquier incidente que detecte."
          }
        }
      },
      "interaction:rtg-2026:m04:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué tipo de exposición corresponde a cada una de las cuatro personas?",
        "help": "¿Por qué motivo está cada persona cerca de la radiación?",
        "feedback": {
          "correct": "Exacto: el paciente y quien ayuda voluntariamente entran en exposición médica; Caio trabaja (ocupacional) y quien espera es público.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué tipo de exposición corresponde a cada una de las cuatro personas?",
        "context": "Durante la radiografía simulada del Sr. Jorge, su hija adulta usa prenda de protección y lo ayuda a mantener la posición. Caio opera el equipo desde la cabina. Otra persona aguarda en la sala de espera.",
        "options": {
          "option:rtg-2026:m04:aula-05:i5:a": {
            "label": "Sr. Jorge: médica. Hija y Caio: ocupacional. Sala de espera: público.",
            "explanation": "La hija colabora de forma voluntaria para apoyar al paciente. Piensa en qué categoría le corresponde."
          },
          "option:rtg-2026:m04:aula-05:i5:b": {
            "label": "Las cuatro: médica, porque es un procedimiento de salud.",
            "explanation": "La categoría depende del motivo por el cual cada persona queda expuesta."
          },
          "option:rtg-2026:m04:aula-05:i5:c": {
            "label": "Sr. Jorge e hija: médica. Caio: ocupacional. Sala de espera: público.",
            "explanation": "Exacto: el paciente y quien ayuda voluntariamente entran en exposición médica; Caio trabaja (ocupacional) y quien espera es público."
          },
          "option:rtg-2026:m04:aula-05:i5:d": {
            "label": "Sr. Jorge: médica. Hija y sala de espera: público. Caio: ocupacional.",
            "explanation": "Casi: la hija aceptó voluntariamente ayudar al paciente, lo que ubica su exposición en la categoría médica."
          }
        }
      },
      "step:rtg-2026:m04:aula-05:fecho": {
        "kind": "presentation",
        "title": "¿Quién es responsable?",
        "body": "Ahora puedes explicar los tres principios, indicar a quién aplican los límites de dosis y señalar quién responde por recursos, designación del responsable y avisos, además de clasificar exposiciones en médicas, ocupacionales o del público.",
        "dialogue": {
          "lines": [
            {
              "text": "Devuelve el dosímetro al tablero. Si algo parece fuera de lugar, coméntalo con el equipo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m04:aula-06": {
      "step:rtg-2026:m04:aula-06:abertura": {
        "kind": "presentation",
        "title": "Una decisión de protección radiológica",
        "body": "Detecta una acción insegura antes de la exposición y ofrece al equipo una descripción clara de lo que viste.",
        "dialogue": {
          "setting": "Sala de imagen simulada en el turno nocturno",
          "lines": [
            {
              "text": "Un niño inquieto, una madre preocupada y una fila larga. Ahí es cuando alguien sugiere un atajo."
            },
            {
              "text": "¿Y si el atajo parece inofensivo?"
            },
            {
              "text": "Cuéntanos lo que ves antes de que alguien haga la exposición. ¿Qué revisas primero?"
            }
          ]
        }
      },
      "step:rtg-2026:m04:aula-06:conceito": {
        "kind": "presentation",
        "title": "Hacer una pausa, describir y llamar al equipo",
        "body": "Detecta acciones inseguras antes de exponer. Aplica tiempo, distancia y blindaje: duplicar la distancia a una fuente puntual reduce la dosis a la cuarta parte. Un acompañante solo se queda si es indispensable; debe ser un adulto voluntario, informado del riesgo, con prendas de protección y sin embarazo. Evita pedir ayuda a menores si hay otra persona y sigue las normas del servicio. Existen inmovilizadores mecánicos y, fuera de la radiografía dental intraoral, nadie sujeta el receptor con las manos. Antes de exponer, confirma quién se queda, verifica su protección y mira por la ventana. Si dudas, detente, describe lo visto y llama al equipo.",
        "keyPoints": [
          "Aplica tiempo, distancia y blindaje.",
          "Un acompañante solo se queda si es indispensable: adulto voluntario, informado, protegido y sin embarazo.",
          "Ante la duda, haz una pausa, describe lo que ves y llama al equipo."
        ]
      },
      "interaction:rtg-2026:m04:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior, ¿quién era responsable de notificar algo que pudiera aumentar el riesgo?",
        "help": "¿Quién está lo bastante cerca para detectar el problema primero?",
        "feedback": {
          "correct": "Exacto: quien detecta un problema lo notifica enseguida. Eso es lo que practicarás hoy.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior, ¿quién era responsable de notificar algo que pudiera aumentar el riesgo?",
        "options": {
          "option:rtg-2026:m04:aula-06:i1:a": {
            "label": "Solo la dirección del servicio",
            "explanation": "La dirección tiene la responsabilidad general, pero el personal también notifica los problemas que observa."
          },
          "option:rtg-2026:m04:aula-06:i1:b": {
            "label": "Solo el paciente que detecta el problema",
            "explanation": "Un paciente puede avisar, pero la responsabilidad de notificar sigue siendo del equipo."
          },
          "option:rtg-2026:m04:aula-06:i1:c": {
            "label": "Cualquier miembro del equipo que lo note",
            "explanation": "Exacto: quien detecta un problema lo notifica enseguida. Eso es lo que practicarás hoy."
          },
          "option:rtg-2026:m04:aula-06:i1:d": {
            "label": "Solo un inspector externo durante una visita",
            "explanation": "Una inspección no reemplaza la notificación inmediata dentro del servicio."
          }
        }
      },
      "interaction:rtg-2026:m04:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena las verificaciones previas a la exposición según la secuencia enseñada en esta lección.",
        "help": "Empieza comprobando quién está en la sala y termina con una última mirada antes de exponer.",
        "feedback": {
          "correct": "Comprobaste quién se queda y su protección, pasaste a la cabina y echaste un último vistazo. La protección es obligatoria; el orden es una guía de estudio.",
          "incorrect": "Confirma quién necesita quedarse antes de verificar su protección, y luego pasa a la cabina para la mirada final."
        },
        "prompt": "Ordena las verificaciones previas a la exposición según la secuencia enseñada en esta lección.",
        "items": {
          "item:rtg-2026:m04:aula-06:i2:3": "Pasar a la cabina de control",
          "item:rtg-2026:m04:aula-06:i2:1": "Confirmar quién necesita quedarse en la sala",
          "item:rtg-2026:m04:aula-06:i2:2": "Verificar las prendas de protección de quien se queda",
          "item:rtg-2026:m04:aula-06:i2:4": "Observar al paciente y la sala por la ventana de control"
        }
      },
      "interaction:rtg-2026:m04:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada situación con la medida de protección que la atiende.",
        "help": "Tres medidas protegen a quienes están cerca; una evita que otra persona tenga que sujetar al paciente.",
        "feedback": {
          "correct": "Asociaste cada situación con distancia, tiempo, blindaje o inmovilización mecánica.",
          "incorrect": "¿La medida te aleja, acorta la exposición, interpone material en el camino del haz o ayuda al paciente a quedarse quieto?"
        },
        "prompt": "Relaciona cada situación con la medida de protección que la atiende.",
        "pairs": {
          "pair:rtg-2026:m04:aula-06:i3:1": {
            "left": "Alejarse más de la fuente",
            "right": "Distancia: la dosis cae con el inverso del cuadrado"
          },
          "pair:rtg-2026:m04:aula-06:i3:2": {
            "left": "Pasar menos tiempo cerca de la fuente",
            "right": "Tiempo: se acumula menos exposición"
          },
          "pair:rtg-2026:m04:aula-06:i3:3": {
            "left": "Usar una barrera o delantal plomado",
            "right": "Blindaje: material entre tú y la fuente"
          },
          "pair:rtg-2026:m04:aula-06:i3:4": {
            "left": "Paciente que no mantiene la posición",
            "right": "Dispositivos de inmovilización mecánica del servicio"
          }
        }
      },
      "interaction:rtg-2026:m04:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: Como estudiante, ¿qué haces ahora?",
        "help": "¿Quién en esta escena debe mantenerse fuera de la sala durante la exposición?",
        "feedback": {
          "correct": "Exacto: detuviste el atajo y explicaste que el niño no se queda quieto y su madre embarazada se ofreció a sostenerlo. El equipo decide.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Como estudiante, ¿qué haces ahora?",
        "context": "Durante un turno simulado, un niño de cuatro años no logra quedarse quieto para una radiografía. Su madre, visiblemente embarazada, se ofrece a sostenerlo. Un compañero dice: \"Déjala, será rápido\". El profesional de imagen está buscando el detector en la sala contigua.",
        "options": {
          "option:rtg-2026:m04:aula-06:i4:a": {
            "label": "Dejar que la madre sostenga al niño porque será rápido",
            "explanation": "Una exposición breve no cambia la regla: quien ayuda a sujetar no debe estar embarazada y el equipo aún debe decidir."
          },
          "option:rtg-2026:m04:aula-06:i4:b": {
            "label": "Sostener al niño tú mismo sin avisar a nadie",
            "explanation": "Te expondrías antes de que el equipo evalúe la situación. ¿Qué debes hacer ante una duda?"
          },
          "option:rtg-2026:m04:aula-06:i4:c": {
            "label": "Pedirle a la madre que sujete solo el detector",
            "explanation": "El centro prohíbe sujetar el receptor de imagen con las manos durante esta exposición, y la madre igual quedaría expuesta."
          },
          "option:rtg-2026:m04:aula-06:i4:d": {
            "label": "Hacer una pausa, avisar al profesional y describir lo visto",
            "explanation": "Exacto: detuviste el atajo y explicaste que el niño no se queda quieto y su madre embarazada se ofreció a sostenerlo. El equipo decide."
          }
        }
      },
      "interaction:rtg-2026:m04:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué debes hacer antes de que alguien haga una exposición?",
        "help": "Compara lo que observas con las precauciones para quienes están cerca del haz.",
        "feedback": {
          "correct": "Exacto: explicas que alguien sin protección tiene la mano cerca del haz para que el profesional y el equipo decidan cómo proceder.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué debes hacer antes de que alguien haga una exposición?",
        "context": "En un quirófano simulado ayudas al profesional de imagen a preparar un equipo portátil de rayos X. Un integrante del equipo quirúrgico sin prendas de protección apoya la mano cerca del paciente en el campo y dice que se quedará allí. El profesional aún no lo notó.",
        "options": {
          "option:rtg-2026:m04:aula-06:i5:a": {
            "label": "Esperar y comentarlo después para no causar retrasos",
            "explanation": "Hablar después de la exposición llega tarde para proteger a quien tenía la mano en el haz."
          },
          "option:rtg-2026:m04:aula-06:i5:b": {
            "label": "Informar enseguida al profesional de imagen lo que viste",
            "explanation": "Exacto: explicas que alguien sin protección tiene la mano cerca del haz para que el profesional y el equipo decidan cómo proceder."
          },
          "option:rtg-2026:m04:aula-06:i5:c": {
            "label": "Pedirle a esa persona que firme una renuncia de riesgo",
            "explanation": "Un documento no brinda ninguna protección y gestionarlo queda fuera de tu papel."
          },
          "option:rtg-2026:m04:aula-06:i5:d": {
            "label": "Hacer tú la exposición para ahorrar tiempo",
            "explanation": "Como estudiante no realizas la exposición por tu cuenta, y menos cuando hay alguien sin protección cerca del campo."
          }
        }
      },
      "step:rtg-2026:m04:aula-06:fecho": {
        "kind": "presentation",
        "title": "Saber cuándo hacer una pausa",
        "body": "Ahora puedes detectar una acción insegura antes de la exposición, usar tiempo, distancia y blindaje para comprender el riesgo e informar al equipo con claridad lo que viste para que decida cómo proceder.",
        "dialogue": {
          "lines": [
            {
              "text": "Hablar antes de la exposición protege al paciente, al equipo y a ti."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m04:aula-01:c1": {
      "prompt": "Duda dice que casi toda la energía de los electrones se convierte en rayos X en el blanco. ¿Qué muestra el esquema de la lección?",
      "options": {
        "option:rtg-2026:m04:aula-01:c1:a": "La mitad se vuelve rayos X y la mitad luz visible",
        "option:rtg-2026:m04:aula-01:c1:b": "La alta tensión convierte toda la energía en rayos X",
        "option:rtg-2026:m04:aula-01:c1:c": "Más del 99 % se vuelve calor y menos del 1 % rayos X",
        "option:rtg-2026:m04:aula-01:c1:d": "El filamento almacena esa energía"
      },
      "feedback": {
        "correct": "Exacto: la producción de rayos X es poco eficiente y el blanco debe soportar una gran cantidad de calor.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m04:aula-01:c2": {
      "prompt": "En un esquema, el haz ya salió del tubo y atravesó el cuerpo. ¿Qué ocurre a continuación?",
      "options": {
        "option:rtg-2026:m04:aula-01:c2:a": "El filamento se calienta y libera electrones",
        "option:rtg-2026:m04:aula-01:c2:b": "El detector registra la radiación que llega",
        "option:rtg-2026:m04:aula-01:c2:c": "La alta tensión acelera los electrones hacia el blanco",
        "option:rtg-2026:m04:aula-01:c2:d": "Los electrones se frenan en el blanco de tungsteno"
      },
      "feedback": {
        "correct": "Exacto: el detector registra lo que queda del haz después de atravesar el cuerpo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m04:aula-02:c1": {
      "prompt": "Un fotón interactúa con el tejido, pierde parte de su energía y sigue en otra dirección. ¿Qué interacción es?",
      "options": {
        "option:rtg-2026:m04:aula-02:c1:a": "Efecto fotoeléctrico, con absorción completa",
        "option:rtg-2026:m04:aula-02:c1:b": "Efecto Compton, con un fotón dispersado",
        "option:rtg-2026:m04:aula-02:c1:c": "Radiación de frenado (bremsstrahlung) en el blanco",
        "option:rtg-2026:m04:aula-02:c1:d": "Emisión de luz en el centelleador del detector"
      },
      "feedback": {
        "correct": "Exacto: en el efecto Compton el fotón pierde parte de su energía y cambia de dirección.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m04:aula-02:c2": {
      "prompt": "En un modelo de tejido blando, la energía de los fotones sube bastante. ¿Qué sucede con la probabilidad de absorción fotoeléctrica?",
      "options": {
        "option:rtg-2026:m04:aula-02:c2:a": "Sube porque los fotones más energéticos se absorben más",
        "option:rtg-2026:m04:aula-02:c2:b": "No cambia porque solo importa el número atómico",
        "option:rtg-2026:m04:aula-02:c2:c": "Disminuye a medida que aumenta la energía del fotón",
        "option:rtg-2026:m04:aula-02:c2:d": "Cae a cero por encima de 30 keV"
      },
      "feedback": {
        "correct": "Exacto: al subir la energía, la absorción fotoeléctrica se vuelve menos probable y pasa a predominar la dispersión Compton.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m04:aula-03:c1": {
      "prompt": "En el modelo, el campo se reduce para cubrir solo la región de interés. ¿Qué esperas ver en la imagen?",
      "options": {
        "option:rtg-2026:m04:aula-03:c1:a": "Más dispersión porque el haz queda concentrado",
        "option:rtg-2026:m04:aula-03:c1:b": "Ningún cambio porque el campo no afecta la dispersión",
        "option:rtg-2026:m04:aula-03:c1:c": "Menos radiación dispersa y mejor contraste",
        "option:rtg-2026:m04:aula-03:c1:d": "Menos atenuación porque el objeto se adelgaza"
      },
      "feedback": {
        "correct": "Exacto: irradiar un volumen menor genera menos radiación dispersa que pueda llegar al detector.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m04:aula-03:c2": {
      "prompt": "En el modelo se coloca una rejilla entre el maniquí y el detector. ¿Qué contrapartida introduce?",
      "options": {
        "option:rtg-2026:m04:aula-03:c2:a": "Absorbe parte del haz primario y eleva la dosis",
        "option:rtg-2026:m04:aula-03:c2:b": "Llega más radiación dispersa al detector",
        "option:rtg-2026:m04:aula-03:c2:c": "El hueso atenúa menos respecto al músculo",
        "option:rtg-2026:m04:aula-03:c2:d": "Bloquea por completo el haz primario hacia el detector"
      },
      "feedback": {
        "correct": "Exacto: la rejilla elimina parte de la dispersión, pero también atenúa el haz primario y aumenta la dosis al paciente.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m04:aula-04:c1": {
      "prompt": "Estás revisando los apuntes de un compañero. ¿Qué afirmación sobre los efectos estocásticos es correcta?",
      "options": {
        "option:rtg-2026:m04:aula-04:c1:a": "Solo ocurren por encima de un umbral de dosis",
        "option:rtg-2026:m04:aula-04:c1:b": "Su gravedad aumenta a medida que sube la dosis",
        "option:rtg-2026:m04:aula-04:c1:c": "Siempre aparecen pocas horas después de la exposición",
        "option:rtg-2026:m04:aula-04:c1:d": "La probabilidad sube con la dosis sin umbral"
      },
      "feedback": {
        "correct": "Exacto: en el modelo, la probabilidad aumenta con la dosis y la gravedad no depende de ella.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m04:aula-04:c2": {
      "prompt": "Un folleto dice: \"Para protección radiológica, se asume que incluso dosis bajas conllevan un pequeño aumento del riesgo\". ¿Qué significa esto?",
      "options": {
        "option:rtg-2026:m04:aula-04:c2:a": "Que cada examen provoca un caso de cáncer",
        "option:rtg-2026:m04:aula-04:c2:b": "Que por debajo de cierta dosis el riesgo es cero",
        "option:rtg-2026:m04:aula-04:c2:c": "Es una precaución que orienta la protección",
        "option:rtg-2026:m04:aula-04:c2:d": "Que una dosis baja es más grave que una alta"
      },
      "feedback": {
        "correct": "Exacto: es una base prudente para la protección radiológica y no predice qué le ocurrirá a una persona.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m04:aula-05:c1": {
      "prompt": "Duda pregunta qué límite anual de dosis aplica al paciente. ¿Qué establecen los principios de protección radiológica?",
      "options": {
        "option:rtg-2026:m04:aula-05:c1:a": "El mismo límite de 20 mSv que aplica a un trabajador",
        "option:rtg-2026:m04:aula-05:c1:b": "El mismo límite de 1 mSv que aplica al público",
        "option:rtg-2026:m04:aula-05:c1:c": "Un límite que fija el profesional de imagen en cada estudio",
        "option:rtg-2026:m04:aula-05:c1:d": "No hay límite de dosis: aplican justificación y optimización"
      },
      "feedback": {
        "correct": "Exacto: los límites de dosis no aplican a la exposición médica de pacientes; los exámenes deben justificarse y optimizarse.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m04:aula-05:c2": {
      "prompt": "Una profesional de imagen del servicio simulado se entera de que está embarazada. ¿Qué paso permite al centro revisar sus condiciones laborales?",
      "options": {
        "option:rtg-2026:m04:aula-05:c2:a": "Notificar a la dirección del servicio",
        "option:rtg-2026:m04:aula-05:c2:b": "Dejar de usar su dosímetro hasta el parto",
        "option:rtg-2026:m04:aula-05:c2:c": "Seguir trabajando igual sin avisar a nadie",
        "option:rtg-2026:m04:aula-05:c2:d": "Pedirle a una compañera que lleve su dosímetro"
      },
      "feedback": {
        "correct": "Exacto: notificar a la dirección no implica apartarla del trabajo, sino revisar y adaptar las condiciones para proteger al embrión o feto.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m04:aula-06:c1": {
      "prompt": "En la sala simulada, ¿qué situación debe hacerte detenerte y llamar al equipo antes de la exposición?",
      "options": {
        "option:rtg-2026:m04:aula-06:c1:a": "Un joven de 16 años sostiene quieto a su hermano menor",
        "option:rtg-2026:m04:aula-06:c1:b": "El profesional de imagen observa al paciente por la ventana",
        "option:rtg-2026:m04:aula-06:c1:c": "El paciente está solo en la sala con la puerta cerrada",
        "option:rtg-2026:m04:aula-06:c1:d": "Un inmovilizador mecánico ayuda al niño a quedarse quieto"
      },
      "feedback": {
        "correct": "Exacto: un acompañante debe ser un adulto informado y protegido; evita pedirlo a un menor si hay adultos. Haz una pausa y avisa al equipo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m04:aula-06:c2": {
      "prompt": "Un padre adulto necesita quedarse en la sala para acompañar a su hijo durante una radiografía simulada. ¿Qué debe hacer durante la exposición?",
      "options": {
        "option:rtg-2026:m04:aula-06:c2:a": "Llevar un dosímetro personal del centro",
        "option:rtg-2026:m04:aula-06:c2:b": "Usar prendas de protección adecuadas",
        "option:rtg-2026:m04:aula-06:c2:c": "Sujetar el receptor de imagen con las manos",
        "option:rtg-2026:m04:aula-06:c2:d": "Firmar el registro del examen por el profesional"
      },
      "feedback": {
        "correct": "Exacto: toda persona que deba permanecer con el paciente usa el equipo de protección adecuado al procedimiento.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m04:aula-01": {
      "hook": "¿Qué les aporta energía a los electrones en su recorrido hacia el blanco?",
      "guided": {
        "prompt": "¿Qué acelera a los electrones del cátodo al ánodo?",
        "options": {
          "option:rtg-2026:m04:aula-01:rg:a": "La alta tensión entre el cátodo y el ánodo",
          "option:rtg-2026:m04:aula-01:rg:b": "El calor acumulado en el blanco de tungsteno",
          "option:rtg-2026:m04:aula-01:rg:c": "La luz emitida por el centelleador del detector",
          "option:rtg-2026:m04:aula-01:rg:d": "El cuerpo del paciente en el paso del haz"
        },
        "feedback": {
          "correct": "Exacto: la diferencia de tensión acelera los electrones desde el filamento hacia el blanco.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un detector de panel plano directo no tiene centelleador. ¿Cómo cambia eso la secuencia de conversión?",
        "options": {
          "option:rtg-2026:m04:aula-01:rt:a": "Los rayos X se convierten en luz dos veces seguidas",
          "option:rtg-2026:m04:aula-01:rt:b": "Desaparece la lectura píxel por píxel",
          "option:rtg-2026:m04:aula-01:rt:c": "El detector comienza a producir rayos X",
          "option:rtg-2026:m04:aula-01:rt:d": "Los rayos X pasan a carga sin etapa de luz"
        },
        "feedback": {
          "correct": "Exacto: una capa fotoconductora convierte los rayos X directamente en carga eléctrica, que luego se lee.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m04:aula-02": {
      "hook": "¿Cómo se llama la interacción en la que un electrón de capa interna absorbe el fotón por completo?",
      "guided": {
        "prompt": "¿En qué interacción un átomo absorbe el fotón por completo?",
        "options": {
          "option:rtg-2026:m04:aula-02:rg:a": "Efecto Compton",
          "option:rtg-2026:m04:aula-02:rg:b": "Dispersión en la rejilla",
          "option:rtg-2026:m04:aula-02:rg:c": "Frenado de electrones en el ánodo",
          "option:rtg-2026:m04:aula-02:rg:d": "Efecto fotoeléctrico"
        },
        "feedback": {
          "correct": "Exacto: un electrón de capa interna absorbe el fotón por completo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Una compañera observa más radiación dispersa en un modelo con mayor tensión del tubo. ¿Qué interacción produce principalmente esa dispersión?",
        "options": {
          "option:rtg-2026:m04:aula-02:rt:a": "Efecto Compton, fuente principal de dispersión",
          "option:rtg-2026:m04:aula-02:rt:b": "Efecto fotoeléctrico, que absorbe todo el fotón",
          "option:rtg-2026:m04:aula-02:rt:c": "Calentamiento del blanco, que consume la energía",
          "option:rtg-2026:m04:aula-02:rt:d": "Lectura del detector, que suma las señales"
        },
        "feedback": {
          "correct": "Exacto: la dispersión Compton desvía los fotones y es la fuente principal de radiación dispersa en un material.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m04:aula-03": {
      "hook": "A medida que entra más tejido dentro del haz, ¿qué tipo de radiación aumenta?",
      "guided": {
        "prompt": "¿Qué aumenta cuando el campo cubre más tejido del necesario?",
        "options": {
          "option:rtg-2026:m04:aula-03:rg:a": "La energía máxima de los fotones del haz",
          "option:rtg-2026:m04:aula-03:rg:b": "La radiación dispersa en el modelo",
          "option:rtg-2026:m04:aula-03:rg:c": "La resolución del detector de panel plano",
          "option:rtg-2026:m04:aula-03:rg:d": "La temperatura del filamento del cátodo"
        },
        "feedback": {
          "correct": "Exacto: exponer un volumen mayor aumenta las probabilidades de que los fotones se dispersen.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En un modelo de fluoroscopia, un miembro del equipo permanece junto al paciente durante la exposición. ¿Qué explica la mayor parte de su dosis?",
        "options": {
          "option:rtg-2026:m04:aula-03:rt:a": "El haz primario directo desde el tubo",
          "option:rtg-2026:m04:aula-03:rt:b": "El detector que devuelve el haz a la sala",
          "option:rtg-2026:m04:aula-03:rt:c": "La radiación dispersa del paciente",
          "option:rtg-2026:m04:aula-03:rt:d": "El calor acumulado en el ánodo del tubo"
        },
        "feedback": {
          "correct": "Exacto: en fluoroscopia, la radiación dispersa procedente del paciente es la principal fuente de dosis del personal.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m04:aula-04": {
      "hook": "¿Qué tipo de reacción ocurre solo por encima de cierta dosis y se agrava conforme aumenta la dosis?",
      "guided": {
        "prompt": "¿Qué tipo de efecto tiene umbral de dosis y gravedad creciente?",
        "options": {
          "option:rtg-2026:m04:aula-04:rg:a": "Efecto estocástico",
          "option:rtg-2026:m04:aula-04:rg:b": "Efecto fotoeléctrico",
          "option:rtg-2026:m04:aula-04:rg:c": "Reacción tisular",
          "option:rtg-2026:m04:aula-04:rg:d": "Efecto hereditario"
        },
        "feedback": {
          "correct": "Exacto: una reacción tisular también se denomina efecto determinista.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En una recepción simulada, un familiar pregunta cuántos exámenes \"puede hacerse su madre al año sin enfermar\". ¿Qué haces?",
        "options": {
          "option:rtg-2026:m04:aula-04:rt:a": "Indicarle cuántos exámenes por año son seguros",
          "option:rtg-2026:m04:aula-04:rt:b": "Explicar que excede tu papel y llamar al equipo",
          "option:rtg-2026:m04:aula-04:rt:c": "Decirle que los estudios de imagen nunca tienen riesgo",
          "option:rtg-2026:m04:aula-04:rt:d": "Recomendar cambiar a otra modalidad de imagen"
        },
        "feedback": {
          "correct": "Exacto: es una inquietud razonable y debes llevarla a quienes responden por su atención.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m04:aula-05": {
      "hook": "¿Cuál es el principio que pregunta si la exposición produce más beneficio que daño?",
      "guided": {
        "prompt": "¿Qué principio sopesa el beneficio de una exposición frente al daño?",
        "options": {
          "option:rtg-2026:m04:aula-05:rg:a": "Optimización",
          "option:rtg-2026:m04:aula-05:rg:b": "Limitación de dosis",
          "option:rtg-2026:m04:aula-05:rg:c": "Vigilancia individual",
          "option:rtg-2026:m04:aula-05:rg:d": "Justificación"
        },
        "feedback": {
          "correct": "Exacto: el beneficio esperado debe superar el daño para que una exposición esté justificada.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En el servicio simulado notas que el dosímetro de un compañero pasó el fin de semana en el bolsillo de una bata dentro de la sala de imagen. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m04:aula-05:rt:a": "Devolverlo al tablero sin decir nada para evitar conflictos",
          "option:rtg-2026:m04:aula-05:rt:b": "Usar el dosímetro de tu compañero en lugar del tuyo esa semana",
          "option:rtg-2026:m04:aula-05:rt:c": "Avisar al responsable y dejar el registro tal como está",
          "option:rtg-2026:m04:aula-05:rt:d": "Anotar dosis cero en el registro por tu cuenta"
        },
        "feedback": {
          "correct": "Exacto: informa lo que viste a quien supervisa los dosímetros para que el equipo evalúe el registro.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m04:aula-06": {
      "hook": "Cuando ves una acción insegura, haces una pausa y explicas lo que viste. ¿Qué sigue después?",
      "guided": {
        "prompt": "Una vez que hiciste una pausa y describiste lo que viste, ¿cuál es el paso siguiente?",
        "options": {
          "option:rtg-2026:m04:aula-06:rg:a": "Modificar el registro por tu cuenta",
          "option:rtg-2026:m04:aula-06:rg:b": "Hacer la exposición para evitar un retraso",
          "option:rtg-2026:m04:aula-06:rg:c": "Llamar al equipo",
          "option:rtg-2026:m04:aula-06:rg:d": "Abrir la sala al público"
        },
        "feedback": {
          "correct": "Exacto: haz una pausa, di lo que viste y llama al equipo para que decida cómo proceder.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En una sala de rayos X simulada, un familiar se ofrece a sujetar con las manos el receptor de imagen detrás del paciente. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m04:aula-06:rt:a": "Hacer una pausa y avisar al profesional de imagen",
          "option:rtg-2026:m04:aula-06:rt:b": "Dejarlo sujetar si usa guantes comunes",
          "option:rtg-2026:m04:aula-06:rt:c": "Dejarlo sujetar si la exposición es muy breve",
          "option:rtg-2026:m04:aula-06:rt:d": "Sujetarlo tú mismo para evitarle el riesgo al familiar"
        },
        "feedback": {
          "correct": "Exacto: según las normas del servicio simulado, nadie sujeta el receptor con las manos fuera de la radiografía dental intraoral.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
