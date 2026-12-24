// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M10_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m10",
  "unitId": "unit:rtg-2026:m10",
  "contentVersion": "rtg-2026-m10-v1",
  "locale": "es",
  "materialSha256": "7cf353fe4a59e5513af542ac4dca4524809ce8f052bc33d472433f40e41d268d",
  "presentation": {
    "title": "Anatomía seccional y fundamentos de TC",
    "description": "Lee el cuerpo en cortes y sigue la tomografía computarizada desde la radiografía localizadora hasta la serie reconstruida: orientación, ventanas, espesor de corte e indicadores de dosis como salida del equipo.",
    "unitTitle": "Anatomía seccional y fundamentos de TC",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Anatomía seccional y fundamentos de TC."
    }
  },
  "activities": {
    "activity:rtg-2026:m10:aula-01": {
      "step:rtg-2026:m10:aula-01:abertura": {
        "kind": "presentation",
        "title": "Navegar por cortes axiales",
        "body": "Hoy aprenderás a ubicar un corte axial en la pila e identificar qué lado del paciente muestra cada borde de la pantalla.",
        "dialogue": {
          "setting": "Estación de práctica del laboratorio de imagen",
          "lines": [
            {
              "text": "Abrí la serie de práctica y vi más de cien imágenes parecidas. Al desplazarme todo cambia un poco. ¿Cómo sé en qué parte del cuerpo estoy?"
            },
            {
              "text": "Imagina una pila de cortes. Cada imagen tiene su lugar en la pila. Desplazarte te lleva de un extremo al otro."
            },
            {
              "text": "Entonces son dos preguntas: ¿a qué nivel del cuerpo está este corte y qué lado del paciente muestra cada borde?"
            }
          ]
        }
      },
      "step:rtg-2026:m10:aula-01:conceito": {
        "kind": "presentation",
        "title": "Ubica el nivel y lee los marcadores",
        "body": "Una serie axial de TC es una pila de cortes de la cabeza a los pies. Recorre la pila según el número y la posición de cada imagen. Para ubicar el nivel, busca referencias en este orden: el corazón entre los pulmones, el hígado justo debajo del diafragma, los riñones junto a la columna y la bifurcación de la aorta cerca de L4. Las imágenes axiales suelen mostrarse como si miraras desde los pies hacia la cabeza. La derecha del paciente aparece a la izquierda de la pantalla. En decúbito supino, la parte anterior queda arriba. Verifica las letras R, L, A y P.",
        "keyPoints": [
          "Una serie axial es una pila de cortes de la cabeza a los pies.",
          "Las referencias anatómicas te permiten saber a qué nivel del cuerpo está el corte.",
          "La derecha del paciente aparece a la izquierda de la pantalla; verifícalo con las letras."
        ]
      },
      "interaction:rtg-2026:m10:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En M02 conociste la convención habitual de visualización de un corte axial de TC. ¿Desde dónde miras al paciente en decúbito supino?",
        "help": "¿Dónde tendrías que colocarte para que la derecha del paciente quede a tu izquierda?",
        "feedback": {
          "correct": "Exacto. Imagínate a los pies de la mesa: así la derecha del paciente queda a tu izquierda.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En M02 conociste la convención habitual de visualización de un corte axial de TC. ¿Desde dónde miras al paciente en decúbito supino?",
        "options": {
          "option:rtg-2026:m10:aula-01:i1:a": {
            "label": "Desde la cabeza hacia los pies",
            "explanation": "Desde la cabeza, tus lados coincidirían con los del paciente. Para la convención habitual, imagínate a los pies de la mesa."
          },
          "option:rtg-2026:m10:aula-01:i1:b": {
            "label": "Desde los pies hacia la cabeza",
            "explanation": "Exacto. Imagínate a los pies de la mesa: así la derecha del paciente queda a tu izquierda."
          },
          "option:rtg-2026:m10:aula-01:i1:c": {
            "label": "Desde arriba, mirando de frente al rostro",
            "explanation": "Eso daría una vista frontal del cuerpo completo. En un corte axial, miras a lo largo del eje longitudinal del cuerpo."
          },
          "option:rtg-2026:m10:aula-01:i1:d": {
            "label": "Desde el lado derecho del paciente",
            "explanation": "Desde un costado verías la parte anterior y la posterior, como en un corte sagital. El corte axial sigue el eje del cuerpo."
          }
        }
      },
      "interaction:rtg-2026:m10:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Recorres una serie axial de práctica de la cabeza hacia los pies. Ordena las referencias anatómicas según este modelo simplificado.",
        "help": "Empieza por encima del diafragma y termina más cerca de la pelvis.",
        "feedback": {
          "correct": "Empezaste en el tórax, pasaste el diafragma hacia el abdomen y llegaste a la bifurcación aórtica. Estas referencias ubican el corte sin depender de su número.",
          "incorrect": "Revisa el nivel de cada referencia: el corazón está en el tórax, el hígado junto al diafragma, los riñones más abajo y la aorta se divide cerca de L4."
        },
        "prompt": "Recorres una serie axial de práctica de la cabeza hacia los pies. Ordena las referencias anatómicas según este modelo simplificado.",
        "items": {
          "item:rtg-2026:m10:aula-01:i2:4": "Bifurcación de la aorta en las arterias ilíacas comunes",
          "item:rtg-2026:m10:aula-01:i2:1": "Corazón entre los dos pulmones",
          "item:rtg-2026:m10:aula-01:i2:3": "Riñones a cada lado de la columna vertebral",
          "item:rtg-2026:m10:aula-01:i2:2": "Cúpula del hígado justo debajo del diafragma"
        }
      },
      "interaction:rtg-2026:m10:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: El paciente está en decúbito supino en un corte axial con visualización convencional. Asocia cada borde de la pantalla con la parte del cuerpo que muestra.",
        "help": "Sitúate mentalmente a los pies de la mesa. ¿Dónde está el esternón del paciente? ¿Dónde está su mano derecha?",
        "feedback": {
          "correct": "La derecha y la izquierda del paciente aparecen invertidas respecto a las tuyas. El frente queda arriba y la espalda abajo. Verifica R, L, A y P en cada serie.",
          "incorrect": "Imagínate a los pies de la mesa mirando hacia la cabeza de un paciente en decúbito supino. ¿Dónde quedan su lado derecho y la parte anterior del cuerpo?"
        },
        "prompt": "El paciente está en decúbito supino en un corte axial con visualización convencional. Asocia cada borde de la pantalla con la parte del cuerpo que muestra.",
        "pairs": {
          "pair:rtg-2026:m10:aula-01:i3:1": {
            "left": "Borde izquierdo de la pantalla",
            "right": "Lado derecho del paciente"
          },
          "pair:rtg-2026:m10:aula-01:i3:2": {
            "left": "Borde derecho de la pantalla",
            "right": "Lado izquierdo del paciente"
          },
          "pair:rtg-2026:m10:aula-01:i3:3": {
            "left": "Borde superior de la pantalla",
            "right": "Parte anterior del cuerpo"
          },
          "pair:rtg-2026:m10:aula-01:i3:4": {
            "left": "Borde inferior de la pantalla",
            "right": "Parte posterior, apoyada en la mesa"
          }
        }
      },
      "interaction:rtg-2026:m10:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cómo debe desplazarse Duda para llegar a los riñones?",
        "help": "Decide primero si los riñones están por encima o por debajo del corazón. Luego revisa hacia dónde aumentan los números.",
        "feedback": {
          "correct": "Exacto. Los riñones están en el abdomen, debajo del diafragma. En esta serie, los números mayores avanzan hacia los pies.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo debe desplazarse Duda para llegar a los riñones?",
        "context": "Duda se detiene en un corte axial de práctica que muestra ambos pulmones y el corazón entre ellos. Quiere ver los riñones. En esta serie, los números de imagen aumentan a medida que avanzas hacia los pies.",
        "options": {
          "option:rtg-2026:m10:aula-01:i4:a": {
            "label": "Volver a números de imagen menores, hacia el cuello",
            "explanation": "En esta serie, los números menores llevan hacia el cuello. Los riñones están debajo del diafragma. Revisa en qué dirección corre la pila."
          },
          "option:rtg-2026:m10:aula-01:i4:b": {
            "label": "Quedarse en este corte y cambiar el brillo de la pantalla",
            "explanation": "El brillo cambia el aspecto del corte actual. Para llegar a otro nivel del cuerpo necesitas recorrer la pila."
          },
          "option:rtg-2026:m10:aula-01:i4:c": {
            "label": "Buscar los riñones cerca del borde superior de este corte",
            "explanation": "Los riñones no aparecen a la altura del corazón. Están en cortes más bajos, a cada lado de la columna."
          },
          "option:rtg-2026:m10:aula-01:i4:d": {
            "label": "Avanzar a números mayores pasando el diafragma",
            "explanation": "Exacto. Los riñones están en el abdomen, debajo del diafragma. En esta serie, los números mayores avanzan hacia los pies."
          }
        }
      },
      "interaction:rtg-2026:m10:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En un corte axial de práctica, la letra R está en el borde izquierdo y la A en el superior. Ves una estructura en la esquina inferior derecha. ¿Dónde está en el paciente?",
        "help": "Usa una letra a la vez: primero decide anterior o posterior, luego derecha o izquierda del paciente.",
        "feedback": {
          "correct": "Exacto. El borde inferior se opone a la A, por lo que es posterior. El borde derecho se opone a la R, así que muestra el lado izquierdo del paciente.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En un corte axial de práctica, la letra R está en el borde izquierdo y la A en el superior. Ves una estructura en la esquina inferior derecha. ¿Dónde está en el paciente?",
        "options": {
          "option:rtg-2026:m10:aula-01:i5:a": {
            "label": "Anterior, en el lado derecho del paciente",
            "explanation": "Anterior está junto a la A, arriba, y la R está en el otro borde. Revisa ambas letras antes de describir la ubicación."
          },
          "option:rtg-2026:m10:aula-01:i5:b": {
            "label": "Anterior, en el lado izquierdo del paciente",
            "explanation": "El lado es correcto, pero la estructura está abajo, lejos de la A. ¿Qué borde muestra la parte posterior del cuerpo?"
          },
          "option:rtg-2026:m10:aula-01:i5:c": {
            "label": "Posterior, en el lado izquierdo del paciente",
            "explanation": "Exacto. El borde inferior se opone a la A, por lo que es posterior. El borde derecho se opone a la R, así que muestra el lado izquierdo del paciente."
          },
          "option:rtg-2026:m10:aula-01:i5:d": {
            "label": "Posterior, en el lado derecho del paciente",
            "explanation": "Posterior es correcto, pero la R marca el borde izquierdo de la pantalla. El borde derecho muestra el lado izquierdo del paciente."
          }
        }
      },
      "step:rtg-2026:m10:aula-01:fecho": {
        "kind": "presentation",
        "title": "Ubicarte en una serie de TC",
        "body": "Usa referencias anatómicas para identificar el nivel de un corte axial y decidir hacia dónde desplazarte. Verifica las letras de orientación para describir una estructura respecto al paciente.",
        "dialogue": {
          "lines": [
            {
              "text": "Antes de describir un corte, ubica tu nivel y localiza la derecha y la parte anterior del paciente."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m10:aula-02": {
      "step:rtg-2026:m10:aula-02:abertura": {
        "kind": "presentation",
        "title": "Tórax y abdomen en sección",
        "body": "Hoy aprenderás a localizar estructuras del tórax y del abdomen en un corte axial y volver a encontrarlas en otro plano.",
        "dialogue": {
          "setting": "Sala de estudio con un atlas anatómico abierto",
          "lines": [
            {
              "text": "Encuentro el corazón en el corte del tórax. Pero cuando Caio cambia al plano coronal, parece otro cuerpo."
            },
            {
              "text": "Es el mismo volumen desde otro ángulo. Lo que está atrás en el axial sigue atrás; solo cambia qué bordes de la pantalla lo muestran."
            },
            {
              "text": "Antes de cambiar de plano, describe dónde está la estructura en el paciente: ¿de qué lado está y qué tiene delante, detrás, arriba o abajo?"
            }
          ]
        }
      },
      "step:rtg-2026:m10:aula-02:conceito": {
        "kind": "presentation",
        "title": "Las relaciones anatómicas no cambian",
        "body": "El corazón está en el mediastino entre los pulmones, detrás del esternón y delante de la columna; su vértice apunta hacia la izquierda del paciente. La aorta descendente baja junto a la columna, a la izquierda del paciente. El hígado ocupa la parte superior derecha del abdomen, justo debajo del diafragma. Los riñones están detrás, a cada lado de la columna, con el derecho algo más bajo. La vena cava inferior sube a la derecha del paciente, a la derecha de la aorta. Estas relaciones se mantienen en los planos axial, coronal y sagital. Esta es una guía simplificada; la anatomía varía entre personas.",
        "keyPoints": [
          "El corazón se sitúa entre los pulmones y detrás del esternón; su vértice apunta a la izquierda del paciente.",
          "Hígado a la derecha; riñones atrás junto a la columna; aorta a la izquierda y vena cava inferior a la derecha.",
          "La relación entre estructuras vecinas se mantiene en todos los planos."
        ]
      },
      "interaction:rtg-2026:m10:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En una visualización axial convencional, ¿en qué borde de la pantalla aparece normalmente el hígado, sabiendo que está a la derecha del paciente?",
        "help": "Imagina al observador a los pies de la mesa. ¿Qué lado de la pantalla muestra la derecha del paciente?",
        "feedback": {
          "correct": "Exacto. El hígado está a la derecha del paciente, que aparece en el borde izquierdo de la pantalla.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En una visualización axial convencional, ¿en qué borde de la pantalla aparece normalmente el hígado, sabiendo que está a la derecha del paciente?",
        "options": {
          "option:rtg-2026:m10:aula-02:i1:a": {
            "label": "En el borde derecho de la pantalla",
            "explanation": "La convención habitual invierte los lados respecto a tu perspectiva. La derecha del paciente aparece a la izquierda de la pantalla."
          },
          "option:rtg-2026:m10:aula-02:i1:b": {
            "label": "En el borde superior de la pantalla",
            "explanation": "El borde superior muestra la anatomía anterior. Busca derecha e izquierda en los bordes laterales."
          },
          "option:rtg-2026:m10:aula-02:i1:c": {
            "label": "En el borde izquierdo de la pantalla",
            "explanation": "Exacto. El hígado está a la derecha del paciente, que aparece en el borde izquierdo de la pantalla."
          },
          "option:rtg-2026:m10:aula-02:i1:d": {
            "label": "En el borde inferior de la pantalla",
            "explanation": "El borde inferior muestra la parte posterior apoyada en la mesa. ¿Qué bordes muestran derecha e izquierda?"
          }
        }
      },
      "interaction:rtg-2026:m10:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Antes de abrir un corte a la altura del corazón, predice qué estructura aparecerá justo delante del corazón, cerca del borde superior, en decúbito supino.",
        "help": "Hay una estructura ósea delante del corazón y otra detrás. ¿Cuál es la anterior?",
        "feedback": {
          "correct": "Exacto. La cara anterior del corazón está justo detrás del esternón y los cartílagos costales.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Antes de abrir un corte a la altura del corazón, predice qué estructura aparecerá justo delante del corazón, cerca del borde superior, en decúbito supino.",
        "options": {
          "option:rtg-2026:m10:aula-02:i2:a": {
            "label": "El esternón",
            "explanation": "Exacto. La cara anterior del corazón está justo detrás del esternón y los cartílagos costales."
          },
          "option:rtg-2026:m10:aula-02:i2:b": {
            "label": "La columna vertebral",
            "explanation": "La columna está detrás del corazón, cerca del borde inferior. Busca otra estructura ósea delante de él."
          },
          "option:rtg-2026:m10:aula-02:i2:c": {
            "label": "El hígado",
            "explanation": "El hígado está por debajo del diafragma. Aparece en cortes más bajos, no como referencia anterior al corazón."
          },
          "option:rtg-2026:m10:aula-02:i2:d": {
            "label": "Los riñones",
            "explanation": "Los riñones están en el abdomen posterior, junto a la columna, por debajo del nivel del corazón."
          }
        }
      },
      "interaction:rtg-2026:m10:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada estructura con su ubicación esperada en un corte axial convencional del abdomen superior.",
        "help": "Ubica cada estructura en el paciente antes de mirar la pantalla. Recuerda que los lados se ven invertidos.",
        "feedback": {
          "correct": "El hígado está a la derecha del paciente y los riñones atrás. Junto a la columna, la aorta queda a la izquierda del paciente y la vena cava inferior a la derecha.",
          "incorrect": "Nombra primero el lado en el paciente y luego pásalo a la pantalla. La aorta está a la izquierda del paciente y la vena cava inferior a la derecha."
        },
        "prompt": "Asocia cada estructura con su ubicación esperada en un corte axial convencional del abdomen superior.",
        "pairs": {
          "pair:rtg-2026:m10:aula-02:i3:1": {
            "left": "Hígado",
            "right": "A la izquierda de la pantalla, en el lado derecho del paciente"
          },
          "pair:rtg-2026:m10:aula-02:i3:2": {
            "left": "Riñones",
            "right": "Hacia abajo, uno a cada lado de la columna vertebral"
          },
          "pair:rtg-2026:m10:aula-02:i3:3": {
            "left": "Aorta",
            "right": "Junto a la columna, en el lado izquierdo del paciente"
          },
          "pair:rtg-2026:m10:aula-02:i3:4": {
            "left": "Vena cava inferior",
            "right": "Junto a la columna, en el lado derecho del paciente"
          }
        }
      },
      "interaction:rtg-2026:m10:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué debe hacer Duda ante esta discrepancia?",
        "help": "¿Qué esperas ver en el lado derecho del paciente? ¿Quién puede decidir qué hacer cuando la imagen muestra otra cosa?",
        "feedback": {
          "correct": "Exacto. Un hígado en el lado marcado como izquierdo puede deberse a un error de orientación o a una variante anatómica. El equipo verifica la serie y decide.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué debe hacer Duda ante esta discrepancia?",
        "context": "En la simulación, Duda abre una serie axial del abdomen superior. El hígado aparece cerca del borde marcado con la letra L. La historia clínica ficticia no explica nada al respecto. Caio está en la sala contigua.",
        "options": {
          "option:rtg-2026:m10:aula-02:i4:a": {
            "label": "Intercambiar las letras para que el hígado quede en el lado R",
            "explanation": "Cambiar un marcador por tu cuenta borra una pista y puede registrar el lado equivocado. Pide al equipo que lo verifique."
          },
          "option:rtg-2026:m10:aula-02:i4:b": {
            "label": "Hacer una pausa, describir el hallazgo y pedir a Caio que revise",
            "explanation": "Exacto. Un hígado en el lado marcado como izquierdo puede deberse a un error de orientación o a una variante anatómica. El equipo verifica la serie y decide."
          },
          "option:rtg-2026:m10:aula-02:i4:c": {
            "label": "Seguir porque la letra no cambia la anatomía que se muestra",
            "explanation": "La letra vincula la imagen con el lado real del paciente. Seguir arrastraría una duda de lateralidad sin resolver."
          },
          "option:rtg-2026:m10:aula-02:i4:d": {
            "label": "Anotar en la historia clínica que el paciente tiene órganos invertidos",
            "explanation": "Eso sería sacar una conclusión fuera del papel del estudiante. La orientación podría estar mal; describe lo que ves y pide apoyo."
          }
        }
      },
      "interaction:rtg-2026:m10:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En un corte coronal de práctica, los marcadores sitúan la derecha del paciente a la izquierda y la cabeza arriba. El corte pasa por el abdomen posterior. ¿Dónde esperas ver los riñones?",
        "help": "Ubica primero los riñones en el paciente. Luego piensa qué lados del cuerpo muestra un corte coronal.",
        "feedback": {
          "correct": "Exacto. Los riñones se ubican junto a la columna en el abdomen posterior. Todo plano que pase por ambos mantiene esa relación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En un corte coronal de práctica, los marcadores sitúan la derecha del paciente a la izquierda y la cabeza arriba. El corte pasa por el abdomen posterior. ¿Dónde esperas ver los riñones?",
        "options": {
          "option:rtg-2026:m10:aula-02:i5:a": {
            "label": "Uno encima del otro, ambos a la derecha de la pantalla",
            "explanation": "Los riñones forman un par, uno a cada lado de la columna vertebral."
          },
          "option:rtg-2026:m10:aula-02:i5:b": {
            "label": "En la parte superior de la pantalla, sobre el diafragma",
            "explanation": "Por encima del diafragma está el tórax. Los riñones se ubican debajo, en el abdomen."
          },
          "option:rtg-2026:m10:aula-02:i5:c": {
            "label": "Solo uno, porque el plano coronal separa derecha e izquierda",
            "explanation": "El plano sagital separa derecha e izquierda. El plano coronal separa anterior de posterior y muestra ambos lados juntos."
          },
          "option:rtg-2026:m10:aula-02:i5:d": {
            "label": "Debajo del diafragma, uno a cada lado de la columna",
            "explanation": "Exacto. Los riñones se ubican junto a la columna en el abdomen posterior. Todo plano que pase por ambos mantiene esa relación."
          }
        }
      },
      "step:rtg-2026:m10:aula-02:fecho": {
        "kind": "presentation",
        "title": "Seguir una estructura entre planos",
        "body": "Parte de la posición en el paciente para ubicar el corazón, el hígado, los riñones, la aorta o la vena cava inferior en un corte axial, y usa esa misma relación para reencontrarla en otro plano.",
        "dialogue": {
          "lines": [
            {
              "text": "En la sala de imagen empiezo describiendo dónde está la estructura en el paciente. Después la busco en la pantalla."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m10:aula-03": {
      "step:rtg-2026:m10:aula-03:abertura": {
        "kind": "presentation",
        "title": "Cómo adquiere imágenes la TC",
        "body": "Hoy aprenderás a ordenar los pasos de una exploración de TC, desde la radiografía localizadora hasta los cortes reconstruidos.",
        "dialogue": {
          "setting": "Sala de control simulada de TC",
          "lines": [
            {
              "text": "En radiografía hacemos una sola exposición. Aquí la mesa se mueve, el anillo suena y salen cientos de imágenes. ¿Qué hace cada parte?"
            },
            {
              "text": "El tubo y los detectores giran juntos dentro del anillo. La mesa desplaza al paciente por la abertura y el sistema procesa las mediciones."
            },
            {
              "text": "Entonces el detector no entrega una imagen terminada. ¿Qué ocurre entre las mediciones y el corte en pantalla?"
            }
          ]
        }
      },
      "step:rtg-2026:m10:aula-03:conceito": {
        "kind": "presentation",
        "title": "De la radiografía localizadora al corte reconstruido",
        "body": "En TC, el tubo de rayos X y los detectores quedan frente a frente dentro del gantry y giran alrededor del paciente. Tras posicionar, la primera imagen es la radiografía localizadora, también llamada topograma: sirve para marcar dónde empieza y termina el rango de exploración. En la adquisición helicoidal, la mesa avanza de forma continua mientras el conjunto gira. En la adquisición axial, la mesa permanece quieta en cada disparo y avanza entre uno y otro. Los detectores miden el haz desde muchos ángulos y el equipo reconstruye los cortes. Cada píxel representa un pequeño volumen de tejido llamado vóxel.",
        "keyPoints": [
          "El tubo y los detectores giran juntos mientras la mesa mueve al paciente a través del gantry.",
          "La radiografía localizadora define dónde comienza y termina la exploración.",
          "El equipo reconstruye los cortes a partir de las mediciones obtenidas."
        ]
      },
      "interaction:rtg-2026:m10:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En M05 separaste adquisición, procesamiento y visualización. ¿Qué etapa cambia cuando ajustas la ventana en la pantalla?",
        "help": "¿Ese ajuste cambia lo que se midió, lo que se guardó o solo lo que aparece en pantalla?",
        "feedback": {
          "correct": "Exacto. La ventana cambia la visualización y mantiene iguales los datos adquiridos. En TC rige la misma separación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En M05 separaste adquisición, procesamiento y visualización. ¿Qué etapa cambia cuando ajustas la ventana en la pantalla?",
        "options": {
          "option:rtg-2026:m10:aula-03:i1:a": {
            "label": "La adquisición, porque el detector mide de nuevo",
            "explanation": "Cambiar la ventana deja intactas las mediciones que ya realizó el detector."
          },
          "option:rtg-2026:m10:aula-03:i1:b": {
            "label": "El procesamiento, porque se recalculan los datos guardados",
            "explanation": "Los valores guardados siguen iguales. La ventana solo cambia cómo se muestran en tonos de gris."
          },
          "option:rtg-2026:m10:aula-03:i1:c": {
            "label": "Las tres, porque cada etapa modifica a las demás",
            "explanation": "Las etapas están separadas. Un ajuste de pantalla no altera lo que midió el detector."
          },
          "option:rtg-2026:m10:aula-03:i1:d": {
            "label": "Solo la visualización, sin cambiar los valores guardados",
            "explanation": "Exacto. La ventana cambia la visualización y mantiene iguales los datos adquiridos. En TC rige la misma separación."
          }
        }
      },
      "interaction:rtg-2026:m10:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los pasos de una TC helicoidal según la secuencia enseñada en esta lección.",
        "help": "¿Qué imagen necesitas ver antes de marcar el inicio y el fin de la exploración?",
        "feedback": {
          "correct": "Primero verificas y posicionas al paciente. Luego adquieres la localizadora, marcas el rango de exploración, realizas la adquisición helicoidal y reconstruyes los cortes.",
          "incorrect": "La radiografía localizadora va antes de la exploración porque sirve para marcar dónde empieza y termina. La reconstrucción es el último paso."
        },
        "prompt": "Ordena los pasos de una TC helicoidal según la secuencia enseñada en esta lección.",
        "items": {
          "item:rtg-2026:m10:aula-03:i2:5": "Reconstruir los cortes en el sistema",
          "item:rtg-2026:m10:aula-03:i2:3": "Marcar el inicio y el fin del rango en la localizadora",
          "item:rtg-2026:m10:aula-03:i2:4": "Girar tubo y detectores mientras la mesa avanza",
          "item:rtg-2026:m10:aula-03:i2:2": "Adquirir la radiografía localizadora",
          "item:rtg-2026:m10:aula-03:i2:1": "Verificar los datos del paciente y posicionarlo en la mesa"
        }
      },
      "interaction:rtg-2026:m10:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada parte del tomógrafo con la función que cumple durante la adquisición.",
        "help": "Separa qué parte genera el haz, cuál lo mide y cuál desplaza al paciente.",
        "feedback": {
          "correct": "El gantry aloja los componentes, el tubo emite el haz, los detectores lo miden y la mesa mueve al paciente. Luego el equipo reconstruye los cortes.",
          "incorrect": "¿Qué componentes giran dentro del anillo? ¿Cuáles miden el haz frente al tubo? ¿Qué desplaza al paciente por la abertura?"
        },
        "prompt": "Asocia cada parte del tomógrafo con la función que cumple durante la adquisición.",
        "pairs": {
          "pair:rtg-2026:m10:aula-03:i3:1": {
            "left": "Gantry",
            "right": "Anillo que aloja el tubo de rayos X y los detectores"
          },
          "pair:rtg-2026:m10:aula-03:i3:2": {
            "left": "Tubo de rayos X",
            "right": "Emite el haz mientras gira alrededor del paciente"
          },
          "pair:rtg-2026:m10:aula-03:i3:3": {
            "left": "Detectores",
            "right": "Miden desde el lado opuesto al tubo lo que atravesó el cuerpo"
          },
          "pair:rtg-2026:m10:aula-03:i3:4": {
            "left": "Mesa de examen",
            "right": "Desplaza al paciente a través de la abertura del gantry"
          }
        }
      },
      "interaction:rtg-2026:m10:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué debe hacer Duda con esta información nueva?",
        "help": "Este dato no figura en la historia clínica. ¿Quién necesita conocerlo antes de cualquier inyección?",
        "feedback": {
          "correct": "Exacto. El equipo evalúa la función renal antes de administrar contraste. Como estudiante, haces una pausa, comunicas lo dicho y esperas.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué debe hacer Duda con esta información nueva?",
        "context": "En la simulación, la Sra. Marta ya está en la mesa para una TC con contraste intravenoso. Mientras Duda ajusta el apoyo de cabeza, la Sra. Marta comenta que tiene un problema en los riñones y que nadie le preguntó por eso. La historia clínica simulada no lo menciona. Caio está en la sala de control.",
        "options": {
          "option:rtg-2026:m10:aula-03:i4:a": {
            "label": "Pausar la preparación y avisar a Caio antes de seguir",
            "explanation": "Exacto. El equipo evalúa la función renal antes de administrar contraste. Como estudiante, haces una pausa, comunicas lo dicho y esperas."
          },
          "option:rtg-2026:m10:aula-03:i4:b": {
            "label": "Seguir con el examen porque la historia clínica tiene prioridad",
            "explanation": "La historia clínica puede estar incompleta. Seguir antes de que el equipo evalúe el dato nuevo le quita la oportunidad de decidir."
          },
          "option:rtg-2026:m10:aula-03:i4:c": {
            "label": "Decir a la Sra. Marta que el estudio se hará sin contraste",
            "explanation": "Modificar el examen es decisión del equipo responsable. Como estudiante, no debes prometer otro examen al paciente."
          },
          "option:rtg-2026:m10:aula-03:i4:d": {
            "label": "Preguntar qué medicamentos toma y decidir si se inyecta",
            "explanation": "Escuchar a la paciente ayuda, pero evaluar y autorizar el contraste corresponde al equipo."
          }
        }
      },
      "interaction:rtg-2026:m10:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Un protocolo indica que la mesa permanece quieta durante cada adquisición y avanza antes de iniciar la siguiente. ¿Qué modo describe?",
        "help": "Compara ambos modos fijándote solo en qué hace la mesa mientras gira el tubo.",
        "feedback": {
          "correct": "Exacto. En el modo axial la mesa se detiene durante cada adquisición y avanza entre una y otra.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Un protocolo indica que la mesa permanece quieta durante cada adquisición y avanza antes de iniciar la siguiente. ¿Qué modo describe?",
        "options": {
          "option:rtg-2026:m10:aula-03:i5:a": {
            "label": "Adquisición helicoidal",
            "explanation": "En el modo helicoidal la mesa avanza mientras el tubo gira. Aquí permanece quieta durante cada adquisición."
          },
          "option:rtg-2026:m10:aula-03:i5:b": {
            "label": "Adquisición axial",
            "explanation": "Exacto. En el modo axial la mesa se detiene durante cada adquisición y avanza entre una y otra."
          },
          "option:rtg-2026:m10:aula-03:i5:c": {
            "label": "Radiografía localizadora",
            "explanation": "La localizadora es una sola imagen de planificación para marcar el rango. Este protocolo describe varias adquisiciones seguidas."
          },
          "option:rtg-2026:m10:aula-03:i5:d": {
            "label": "Reconstrucción de cortes",
            "explanation": "La reconstrucción es un cálculo. El protocolo describe el movimiento de la mesa durante la adquisición."
          }
        }
      },
      "step:rtg-2026:m10:aula-03:fecho": {
        "kind": "presentation",
        "title": "Seguir la cadena de adquisición",
        "body": "Ordena la TC desde el posicionamiento hasta la reconstrucción. Distingue la función del gantry, el tubo, los detectores, la mesa y el equipo de cálculo, y diferencia la adquisición axial de la helicoidal según el movimiento de la mesa.",
        "dialogue": {
          "lines": [
            {
              "text": "Cuando veas los cortes en pantalla, recuerda lo que ocurrió antes: giro, medición y reconstrucción."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m10:aula-04": {
      "step:rtg-2026:m10:aula-04:abertura": {
        "kind": "presentation",
        "title": "Reconstrucción y visualización",
        "body": "Hoy aprenderás a predecir cómo el espesor de corte, el plano y la ventana cambian lo que ves sin alterar los datos adquiridos.",
        "dialogue": {
          "setting": "Estación de visualización del laboratorio de imagen",
          "lines": [
            {
              "text": "Abrí la misma serie de tórax dos veces. En una se ven los vasos del pulmón y casi todo lo demás está blanco; en la otra los pulmones están negros. ¿Hubo dos exploraciones?"
            },
            {
              "text": "Una sola. Los mismos números aparecen en distintas ventanas. Cada ventana asigna un intervalo de valores a tonos de gris."
            },
            {
              "text": "Si los números son iguales, ¿qué selecciona la ventana y qué pasa con los valores que quedan fuera?"
            }
          ]
        }
      },
      "step:rtg-2026:m10:aula-04:conceito": {
        "kind": "presentation",
        "title": "De los números de TC a la imagen que ves",
        "body": "Cada píxel guarda un valor en unidades Hounsfield (HU): el agua vale 0 HU y el aire −1000 HU. Los pulmones llenos de aire quedan muy por debajo de cero; la grasa cerca de −100 HU; los tejidos blandos decenas por encima de cero y el hueso compacto en centenas o más. El nivel de ventana fija el centro del intervalo mostrado y el ancho de ventana define su amplitud. Por encima del intervalo se ve blanco y por debajo, negro. Los cortes finos mezclan menos tejidos en un vóxel pero muestran más ruido; los gruesos hacen lo opuesto. El mismo volumen permite reconstrucciones coronales y sagitales sin nueva exposición.",
        "keyPoints": [
          "El agua vale 0 HU y el aire −1000 HU.",
          "El nivel de ventana es el centro y el ancho de ventana es la amplitud del intervalo.",
          "Los cortes finos mezclan menos tejido y muestran más ruido; otros planos salen del mismo volumen."
        ]
      },
      "interaction:rtg-2026:m10:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Cada píxel de un corte representa un pequeño volumen de tejido. ¿Cómo se llama ese volumen?",
        "help": "Piensa en el píxel en tres dimensiones al añadir el espesor del corte.",
        "feedback": {
          "correct": "Exacto. Un vóxel es un píxel con espesor: representa la porción de tejido mostrada por un punto del corte.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Cada píxel de un corte representa un pequeño volumen de tejido. ¿Cómo se llama ese volumen?",
        "options": {
          "option:rtg-2026:m10:aula-04:i1:a": {
            "label": "Vóxel",
            "explanation": "Exacto. Un vóxel es un píxel con espesor: representa la porción de tejido mostrada por un punto del corte."
          },
          "option:rtg-2026:m10:aula-04:i1:b": {
            "label": "Gantry",
            "explanation": "El gantry es el anillo que aloja el tubo y los detectores. El volumen que representa un píxel tiene otro nombre."
          },
          "option:rtg-2026:m10:aula-04:i1:c": {
            "label": "Matriz",
            "explanation": "La matriz es la cuadrícula de filas y columnas de píxeles del corte completo, no el volumen de un solo píxel."
          },
          "option:rtg-2026:m10:aula-04:i1:d": {
            "label": "Ventana",
            "explanation": "La ventana selecciona el intervalo de valores que se muestra en pantalla, no un volumen de tejido."
          }
        }
      },
      "interaction:rtg-2026:m10:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Una ventana tiene nivel 40 y ancho 400. ¿Qué valores se muestran en tonos de gris entre el negro y el blanco?",
        "help": "El nivel está en el centro. ¿Qué parte del ancho va a cada lado?",
        "feedback": {
          "correct": "Exacto. Resta 200 a 40 para el límite inferior y suma 200 para el superior. Por debajo de −160 se ve negro y por encima de 240, blanco.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Una ventana tiene nivel 40 y ancho 400. ¿Qué valores se muestran en tonos de gris entre el negro y el blanco?",
        "options": {
          "option:rtg-2026:m10:aula-04:i2:a": {
            "label": "De 40 a 400",
            "explanation": "El nivel es el centro, no un extremo. Reparte la mitad del ancho a cada lado del nivel."
          },
          "option:rtg-2026:m10:aula-04:i2:b": {
            "label": "De −400 a 400",
            "explanation": "Ese intervalo mide 800 unidades y tiene centro en cero. El ancho es la amplitud total en torno al nivel."
          },
          "option:rtg-2026:m10:aula-04:i2:c": {
            "label": "De −160 a 240",
            "explanation": "Exacto. Resta 200 a 40 para el límite inferior y suma 200 para el superior. Por debajo de −160 se ve negro y por encima de 240, blanco."
          },
          "option:rtg-2026:m10:aula-04:i2:d": {
            "label": "De −360 a 440",
            "explanation": "Ahí sumaste y restaste todo el ancho completo. Usa solo la mitad del ancho a cada lado del nivel."
          }
        }
      },
      "interaction:rtg-2026:m10:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada material con su posición en la escala Hounsfield usada en esta lección.",
        "help": "Empieza por los dos valores fijos de referencia. Cuanto mayor es la atenuación, más alto es el número.",
        "feedback": {
          "correct": "El aire queda en el extremo bajo, la grasa debajo del agua, el agua en cero y el hueso muy por encima. La ventana muestra un intervalo sobre esta escala.",
          "incorrect": "Empieza por el agua y el aire. Luego ubica la grasa algo por debajo del agua y el hueso muy por encima."
        },
        "prompt": "Asocia cada material con su posición en la escala Hounsfield usada en esta lección.",
        "pairs": {
          "pair:rtg-2026:m10:aula-04:i3:1": {
            "left": "Aire",
            "right": "−1000, el extremo inferior de este esquema"
          },
          "pair:rtg-2026:m10:aula-04:i3:2": {
            "left": "Agua",
            "right": "0, el punto de referencia"
          },
          "pair:rtg-2026:m10:aula-04:i3:3": {
            "left": "Grasa",
            "right": "Cerca de −100, algo por debajo del agua"
          },
          "pair:rtg-2026:m10:aula-04:i3:4": {
            "left": "Hueso compacto",
            "right": "Centenas de unidades por encima de cero o más"
          }
        }
      },
      "interaction:rtg-2026:m10:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué serie muestra el detalle con más claridad y fondo más granulado, y por qué?",
        "help": "Compara un vóxel fino y uno grueso: ¿cuánto tejido y cuánta señal reúne cada uno?",
        "feedback": {
          "correct": "Exacto. Un corte fino promedia menos tejido por vóxel y conserva mejor los detalles pequeños, a costa de más ruido.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué serie muestra el detalle con más claridad y fondo más granulado, y por qué?",
        "context": "Una misma adquisición de tórax de práctica se reconstruyó en dos series: una con cortes de 1 mm y otra con cortes de 5 mm. Duda compara ambas con la misma ventana. Una muestra un detalle pequeño con más claridad, pero con un fondo más granulado.",
        "options": {
          "option:rtg-2026:m10:aula-04:i4:a": {
            "label": "La de 5 mm porque los cortes gruesos muestran más ruido",
            "explanation": "Un corte grueso reúne más señal y tiene menos ruido, pero pierde detalle fino al promediar distintos tejidos."
          },
          "option:rtg-2026:m10:aula-04:i4:b": {
            "label": "La de 5 mm porque usa más radiación que la de 1 mm",
            "explanation": "Ambas series provienen de la misma adquisición. Cambiar el espesor en la reconstrucción no altera la exposición previa."
          },
          "option:rtg-2026:m10:aula-04:i4:c": {
            "label": "La de 1 mm porque utiliza una ventana más estrecha",
            "explanation": "Ambas series usan la misma ventana. La diferencia proviene del espesor de corte."
          },
          "option:rtg-2026:m10:aula-04:i4:d": {
            "label": "La de 1 mm porque cada vóxel mezcla menos tejido",
            "explanation": "Exacto. Un corte fino promedia menos tejido por vóxel y conserva mejor los detalles pequeños, a costa de más ruido."
          }
        }
      },
      "interaction:rtg-2026:m10:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué puedes hacer para mostrar los vasos pulmonares?",
        "help": "Los valores del pulmón están muy por debajo de cero. ¿Dónde debe situarse el intervalo de la ventana para incluirlos?",
        "feedback": {
          "correct": "Exacto. Una ventana ancha con nivel negativo bajo muestra los valores del pulmón en tonos de gris a partir de los datos existentes.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué puedes hacer para mostrar los vasos pulmonares?",
        "context": "En una serie axial de tórax de práctica, los pulmones se ven negros y solo se distinguen el corazón, los grandes vasos y la pared torácica. Lia pide ver los vasos dentro de los pulmones. La serie ya está archivada y el paciente simulado ya bajó de la mesa.",
        "options": {
          "option:rtg-2026:m10:aula-04:i5:a": {
            "label": "Programar otra adquisición con más radiación",
            "explanation": "Los valores pulmonares ya están en la serie. Es un ajuste de visualización; repetir añadiría una exposición innecesaria."
          },
          "option:rtg-2026:m10:aula-04:i5:b": {
            "label": "Abrir la serie con ventana ancha y nivel bajo",
            "explanation": "Exacto. Una ventana ancha con nivel negativo bajo muestra los valores del pulmón en tonos de gris a partir de los datos existentes."
          },
          "option:rtg-2026:m10:aula-04:i5:c": {
            "label": "Estrechar la ventana y subir el nivel hasta aclarar el hueso",
            "explanation": "Eso desplaza el intervalo a valores más altos. Los pulmones seguirían negros porque sus valores son muy negativos."
          },
          "option:rtg-2026:m10:aula-04:i5:d": {
            "label": "Reconstruir la serie con cortes mucho más gruesos",
            "explanation": "El espesor modifica detalle y ruido, pero mantiene el mismo intervalo mostrado, así que el pulmón seguiría fuera de la ventana."
          }
        }
      },
      "step:rtg-2026:m10:aula-04:fecho": {
        "kind": "presentation",
        "title": "Elegir el ajuste adecuado",
        "body": "Calcula el intervalo mostrado a partir del ancho y el nivel de ventana. Sitúa aire, grasa, agua y hueso en la escala Hounsfield, predice cómo cambia el detalle y el ruido con el espesor de corte y aprovecha el mismo volumen para otros planos y ventanas.",
        "dialogue": {
          "lines": [
            {
              "text": "Antes de pedir otra adquisición, comprueba si el detalle ya está en los datos y solo necesita otra visualización."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m10:aula-05": {
      "step:rtg-2026:m10:aula-05:abertura": {
        "kind": "presentation",
        "title": "Calidad de imagen e indicadores de dosis",
        "body": "Hoy aprenderás a explicar qué describen el CTDIvol y el DLP y a distinguirlos de las medidas de calidad de imagen.",
        "dialogue": {
          "setting": "Sala de control al final de una simulación",
          "lines": [
            {
              "text": "La consola muestra CTDIvol y DLP. ¿Esa es la dosis que recibió el paciente simulado?"
            },
            {
              "text": "Describen la salida del equipo para el protocolo en una referencia estándar. Sirven para comparar protocolos y vigilar nuestra práctica."
            },
            {
              "text": "Esos números no dicen si la imagen quedó bien. ¿Qué términos usamos para la calidad de imagen?"
            }
          ]
        }
      },
      "step:rtg-2026:m10:aula-05:conceito": {
        "kind": "presentation",
        "title": "Salida del equipo, calidad de imagen y visualización",
        "body": "El informe de dosis de TC incluye dos indicadores. El CTDIvol, en mGy, describe la salida del tomógrafo en un protocolo usando un maniquí estándar: no considera el tamaño del paciente ni indica la dosis que recibió. El DLP, en mGy·cm, es el CTDIvol multiplicado por la longitud de exploración. El ruido, el contraste y la resolución describen la calidad de imagen. Menos radiación en los detectores suele aumentar el ruido. Optimizar consiste en obtener una imagen adecuada para el examen. Cambiar la ventana no modifica los indicadores de dosis.",
        "keyPoints": [
          "CTDIvol es la salida del equipo en mGy; no indica la dosis del paciente.",
          "DLP es el CTDIvol por la longitud de exploración, en mGy·cm.",
          "Ruido, contraste y resolución describen la calidad; la ventana no altera los indicadores de dosis."
        ]
      },
      "interaction:rtg-2026:m10:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En M05 aprendiste que el brillo de la pantalla no mide la exposición. ¿Qué ocurrió con los datos al cambiar la ventana en la lección anterior?",
        "help": "Distingue entre los datos guardados en el archivo y lo que muestra el monitor.",
        "feedback": {
          "correct": "Exacto. La ventana selecciona los valores mostrados en tonos de gris, pero los números guardados no cambian.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En M05 aprendiste que el brillo de la pantalla no mide la exposición. ¿Qué ocurrió con los datos al cambiar la ventana en la lección anterior?",
        "options": {
          "option:rtg-2026:m10:aula-05:i1:a": {
            "label": "El tomógrafo volvió a adquirir los datos con otra técnica",
            "explanation": "Cambiar la ventana no enciende el tubo de rayos X. La adquisición ya terminó cuando se muestra la serie."
          },
          "option:rtg-2026:m10:aula-05:i1:b": {
            "label": "Los datos siguieron iguales y solo cambió la visualización",
            "explanation": "Exacto. La ventana selecciona los valores mostrados en tonos de gris, pero los números guardados no cambian."
          },
          "option:rtg-2026:m10:aula-05:i1:c": {
            "label": "Se perdieron los valores que quedaron fuera de la ventana",
            "explanation": "Los valores fuera del intervalo se ven negros o blancos, pero siguen guardados en el archivo; cambia la ventana para verlos."
          },
          "option:rtg-2026:m10:aula-05:i1:d": {
            "label": "Los datos guardados se filtraron y quedaron con menos ruido",
            "explanation": "La ventana no filtra los datos. El ruido almacenado sigue igual, aunque se note más o menos en pantalla."
          }
        }
      },
      "interaction:rtg-2026:m10:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada término que ves al final del examen con lo que describe.",
        "help": "¿Cuál lleva centímetros en sus unidades? ¿Cada término habla del equipo, de la imagen o de la pantalla?",
        "feedback": {
          "correct": "Dos términos describen la salida del equipo, uno la calidad de imagen y otro la visualización. Mantenerlos separados evita conclusiones erróneas.",
          "incorrect": "CTDIvol y DLP son indicadores de dosis, el ruido es una propiedad de la imagen y la ventana es un ajuste de visualización. Mira las unidades: solo el DLP incluye longitud."
        },
        "prompt": "Asocia cada término que ves al final del examen con lo que describe.",
        "pairs": {
          "pair:rtg-2026:m10:aula-05:i2:1": {
            "left": "CTDIvol",
            "right": "Salida del tomógrafo para el protocolo, en mGy"
          },
          "pair:rtg-2026:m10:aula-05:i2:2": {
            "left": "DLP",
            "right": "CTDIvol multiplicado por la longitud de exploración, en mGy·cm"
          },
          "pair:rtg-2026:m10:aula-05:i2:3": {
            "left": "Ruido",
            "right": "Granulado aleatorio que dificulta ver diferencias sutiles"
          },
          "pair:rtg-2026:m10:aula-05:i2:4": {
            "left": "Ventana",
            "right": "Intervalo de valores mostrado en tonos de gris"
          }
        }
      },
      "interaction:rtg-2026:m10:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Dos protocolos de práctica tienen el mismo CTDIvol. Uno cubre solo el tórax y el otro cubre tórax y abdomen. ¿Cómo se compara el DLP?",
        "help": "El DLP combina dos magnitudes. ¿Cuál cambió entre un protocolo y el otro?",
        "feedback": {
          "correct": "Exacto. Con el mismo CTDIvol, una mayor longitud de exploración produce un DLP mayor. Por eso importa el rango de exploración.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Dos protocolos de práctica tienen el mismo CTDIvol. Uno cubre solo el tórax y el otro cubre tórax y abdomen. ¿Cómo se compara el DLP?",
        "options": {
          "option:rtg-2026:m10:aula-05:i3:a": {
            "label": "Igual en ambos porque el CTDIvol es el mismo",
            "explanation": "El DLP depende del CTDIvol y también de la longitud del cuerpo que se explora."
          },
          "option:rtg-2026:m10:aula-05:i3:b": {
            "label": "Menor en el segundo porque la salida se reparte más",
            "explanation": "El CTDIvol se mantiene igual. Al explorar una longitud mayor, el producto crece."
          },
          "option:rtg-2026:m10:aula-05:i3:c": {
            "label": "Imposible saberlo sin conocer la ventana de visualización",
            "explanation": "La ventana es un ajuste de visualización. La magnitud que cambia aquí es la longitud de exploración."
          },
          "option:rtg-2026:m10:aula-05:i3:d": {
            "label": "Mayor en el segundo porque la exploración es más larga",
            "explanation": "Exacto. Con el mismo CTDIvol, una mayor longitud de exploración produce un DLP mayor. Por eso importa el rango de exploración."
          }
        }
      },
      "interaction:rtg-2026:m10:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cómo debe responder Duda dentro de su papel de estudiante?",
        "help": "¿Ese número describe a la persona o al equipo? ¿Quién puede conversar con el paciente sobre el riesgo individual?",
        "feedback": {
          "correct": "Exacto. El DLP describe la salida del equipo. La pregunta del Sr. Jorge sobre su riesgo personal corresponde al equipo responsable.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo debe responder Duda dentro de su papel de estudiante?",
        "context": "Al terminar una TC simulada, el Sr. Jorge mira la consola por encima del hombro de Duda. Señala el DLP y pregunta: \"¿Esa es la radiación que recibí? ¿Con ese número podría tener cáncer?\". Caio y Lia están en la sala contigua.",
        "options": {
          "option:rtg-2026:m10:aula-05:i4:a": {
            "label": "Decir que el valor es bajo y que no corre ningún riesgo",
            "explanation": "Como estudiante, no puedes garantizar ausencia de riesgo individual, y ese número de la consola ni siquiera es su dosis."
          },
          "option:rtg-2026:m10:aula-05:i4:b": {
            "label": "Convertir el DLP en dosis y darle un porcentaje de riesgo",
            "explanation": "Estimar la dosis y el riesgo de una persona queda fuera del papel del estudiante. El DLP describe la salida del equipo."
          },
          "option:rtg-2026:m10:aula-05:i4:c": {
            "label": "Explicar qué mide el DLP y pedir apoyo al equipo",
            "explanation": "Exacto. El DLP describe la salida del equipo. La pregunta del Sr. Jorge sobre su riesgo personal corresponde al equipo responsable."
          },
          "option:rtg-2026:m10:aula-05:i4:d": {
            "label": "Ocultar la pantalla y decir que el dato es confidencial",
            "explanation": "Es una pregunta legítima para quien puede responderla. Ocultar la pantalla daña la confianza y deja la duda sin atender."
          }
        }
      },
      "interaction:rtg-2026:m10:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Dos series de práctica del mismo maniquí se ven parecidas en pantalla, pero la segunda tiene un CTDIvol mucho mayor. ¿Qué puedes concluir solo con eso?",
        "help": "Separa lo que mide el indicador de lo que observas en la imagen.",
        "feedback": {
          "correct": "Exacto. El CTDIvol describe la salida del tomógrafo. Si la primera imagen ya era adecuada, lleva la comparación al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Dos series de práctica del mismo maniquí se ven parecidas en pantalla, pero la segunda tiene un CTDIvol mucho mayor. ¿Qué puedes concluir solo con eso?",
        "options": {
          "option:rtg-2026:m10:aula-05:i5:a": {
            "label": "La salida del equipo fue mayor en la segunda serie",
            "explanation": "Exacto. El CTDIvol describe la salida del tomógrafo. Si la primera imagen ya era adecuada, lleva la comparación al equipo."
          },
          "option:rtg-2026:m10:aula-05:i5:b": {
            "label": "La segunda serie tiene sin duda mejor calidad de imagen",
            "explanation": "La calidad se describe por ruido, contraste y resolución, y ambas series parecían similares en pantalla."
          },
          "option:rtg-2026:m10:aula-05:i5:c": {
            "label": "La segunda serie usó una ventana más ancha",
            "explanation": "La ventana no forma parte del CTDIvol. El equipo lo registra en la adquisición y la visualización no lo cambia."
          },
          "option:rtg-2026:m10:aula-05:i5:d": {
            "label": "La segunda serie usó un maniquí mucho más grande",
            "explanation": "El CTDIvol no considera el tamaño de lo que está sobre la mesa, y además ambas series usaron el mismo maniquí."
          }
        }
      },
      "step:rtg-2026:m10:aula-05:fecho": {
        "kind": "presentation",
        "title": "Leer el informe de dosis en contexto",
        "body": "El CTDIvol y el DLP describen la salida del equipo, y el DLP crece con la longitud de exploración. El ruido, el contraste y la resolución describen la calidad de imagen. Lleva al equipo las preguntas sobre riesgo personal.",
        "dialogue": {
          "lines": [
            {
              "text": "Un número en la consola no es la dosis de una persona. Recuérdalo cuando alguien pregunte por su estudio."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m10:aula-06": {
      "step:rtg-2026:m10:aula-06:abertura": {
        "kind": "presentation",
        "title": "Verificar una serie de TC",
        "body": "Hoy aprenderás a verificar una serie de TC de práctica en cuatro pasos y reconocer cuándo detenerte y pedir apoyo.",
        "dialogue": {
          "setting": "Sala de control, simulación de TC de abdomen",
          "lines": [
            {
              "text": "La serie está lista. Antes de enviarla siempre verifico cuatro cosas. Hoy te toca a ti."
            },
            {
              "text": "La solicitud, el rango de exploración, la serie y los registros. Si algo no coincide, me detengo y te llamo."
            },
            {
              "text": "Una serie puede verse muy bien y aun así estar mal. Cada parte debe coincidir con las demás y con la solicitud."
            }
          ]
        }
      },
      "step:rtg-2026:m10:aula-06:conceito": {
        "kind": "presentation",
        "title": "Cuatro pasos para verificar una serie",
        "body": "Una serie de TC es técnicamente coherente cuando todas las piezas coinciden. Verifícala en cuatro pasos. Primero, comprueba que la identificación y la región de la solicitud coincidan con la consola. Segundo, confirma que el rango de exploración marcado en la radiografía localizadora cubra la región solicitada sin extensión innecesaria, porque la longitud de exploración influye en el DLP. Tercero, revisa que la serie esté completa, en secuencia y con letras de orientación acordes a la anatomía esperada. Cuarto, confirma que se hayan generado y archivado las reconstrucciones previstas y el informe de dosis de TC. Si algo no coincide, detente, descríbelo y pide apoyo.",
        "keyPoints": [
          "Verifica la solicitud, el rango de exploración, la serie y los registros.",
          "Evalúa si la serie coincide con la solicitud; la apariencia por sí sola no basta.",
          "Si algo no coincide, detente, descríbelo y pide apoyo al equipo."
        ]
      },
      "interaction:rtg-2026:m10:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la lección anterior. Una exploración cubre más cuerpo de lo necesario con el mismo CTDIvol. ¿Qué valor aumenta por ello?",
        "help": "Piensa cómo se calcula cada valor: ¿cuál incluye la longitud de exploración?",
        "feedback": {
          "correct": "Exacto. El DLP es el CTDIvol multiplicado por la longitud de exploración. Una exploración más larga da un DLP mayor.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la lección anterior. Una exploración cubre más cuerpo de lo necesario con el mismo CTDIvol. ¿Qué valor aumenta por ello?",
        "options": {
          "option:rtg-2026:m10:aula-06:i1:a": {
            "label": "El nivel de ventana",
            "explanation": "El nivel de ventana es un ajuste de visualización. No describe la adquisición ni depende de la longitud de exploración."
          },
          "option:rtg-2026:m10:aula-06:i1:b": {
            "label": "El valor Hounsfield del agua",
            "explanation": "El agua se define como cero en la escala. La longitud de exploración no cambia ese valor."
          },
          "option:rtg-2026:m10:aula-06:i1:c": {
            "label": "El DLP",
            "explanation": "Exacto. El DLP es el CTDIvol multiplicado por la longitud de exploración. Una exploración más larga da un DLP mayor."
          },
          "option:rtg-2026:m10:aula-06:i1:d": {
            "label": "El espesor de corte",
            "explanation": "El espesor de corte se elige en la reconstrucción. Una exploración más larga no hace más gruesos los cortes."
          }
        }
      },
      "interaction:rtg-2026:m10:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los pasos para verificar una serie de TC según la secuencia enseñada en esta lección.",
        "help": "Sigue el orden en que ocurre todo: solicitud, planificación, imágenes y archivo.",
        "feedback": {
          "correct": "Ese es el orden: solicitud, rango de exploración, serie y registros. Cada paso se apoya en el anterior; no sirve revisar una serie si la solicitud no coincide.",
          "incorrect": "Repasa los cuatro pasos: empieza por lo que viene antes de las imágenes, la solicitud, y termina por lo que queda archivado."
        },
        "prompt": "Ordena los pasos para verificar una serie de TC según la secuencia enseñada en esta lección.",
        "items": {
          "item:rtg-2026:m10:aula-06:i2:2": "Comprobar que el rango en la localizadora cubra la región solicitada",
          "item:rtg-2026:m10:aula-06:i2:3": "Revisar la secuencia de cortes y las letras de orientación",
          "item:rtg-2026:m10:aula-06:i2:4": "Comprobar las reconstrucciones previstas y el informe de dosis de TC",
          "item:rtg-2026:m10:aula-06:i2:1": "Comparar la identificación y la región de la solicitud con la consola"
        }
      },
      "interaction:rtg-2026:m10:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué debe hacer Duda antes de adquirir cualquier imagen?",
        "help": "Compara la región solicitada con el tramo marcado en la localizadora. ¿Quién debe revisar la discrepancia?",
        "feedback": {
          "correct": "Exacto. El rango de exploración no coincide con la región solicitada. Describe la discrepancia y revísala con el equipo antes de adquirir.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué debe hacer Duda antes de adquirir cualquier imagen?",
        "context": "En una simulación de TC abdominal, la solicitud ficticia pide abdomen superior. En la radiografía localizadora, Duda ve que un compañero marcó un rango desde encima del diafragma hasta las rodillas del paciente simulado. La exploración aún no empezó.",
        "options": {
          "option:rtg-2026:m10:aula-06:i3:a": {
            "label": "Iniciar la exploración porque cubrir de más nunca perjudica",
            "explanation": "Cubrir de más aumenta innecesariamente la longitud de exploración y el DLP. Además, el rango debe coincidir con la solicitud."
          },
          "option:rtg-2026:m10:aula-06:i3:b": {
            "label": "Señalar la discrepancia a Caio y pedirle revisar el rango",
            "explanation": "Exacto. El rango de exploración no coincide con la región solicitada. Describe la discrepancia y revísala con el equipo antes de adquirir."
          },
          "option:rtg-2026:m10:aula-06:i3:c": {
            "label": "Acortar el rango por su cuenta e iniciar la exploración",
            "explanation": "Duda hace bien en cuestionar el rango, pero cambiarlo y adquirir sola omite la revisión. El equipo debe validar el rango."
          },
          "option:rtg-2026:m10:aula-06:i3:d": {
            "label": "Cambiar la solicitud en la consola para poner \"cuerpo completo\"",
            "explanation": "El rango sigue a la solicitud, no al revés. Tampoco debes modificar un registro por tu cuenta."
          }
        }
      },
      "interaction:rtg-2026:m10:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cómo debe manejar Duda la parte faltante de la serie?",
        "help": "Repetir una exploración implica otra exposición. ¿Qué necesita saber el equipo antes de decidir?",
        "feedback": {
          "correct": "Exacto. Repetir implica una nueva exposición. Antes de repetir nada, el equipo averigua qué causó el salto y decide qué hacer.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo debe manejar Duda la parte faltante de la serie?",
        "context": "Al verificar la serie abdominal, Duda nota que la numeración salta de la imagen 40 a la 61 y falta una parte del abdomen. Mientras Caio está al teléfono, un compañero sugiere repetir toda la exploración \"para estar seguros\".",
        "options": {
          "option:rtg-2026:m10:aula-06:i4:a": {
            "label": "Informar a Caio sobre el salto y esperar su decisión",
            "explanation": "Exacto. Repetir implica una nueva exposición. Antes de repetir nada, el equipo averigua qué causó el salto y decide qué hacer."
          },
          "option:rtg-2026:m10:aula-06:i4:b": {
            "label": "Repetir toda la exploración porque una serie incompleta no sirve",
            "explanation": "Repetir sin conocer la causa puede causar una segunda exposición innecesaria. El equipo decide tras investigar lo ocurrido."
          },
          "option:rtg-2026:m10:aula-06:i4:c": {
            "label": "Enviar la serie así y avisar solo si alguien pregunta",
            "explanation": "Enviar una serie con un vacío sin documentar traslada el problema hacia adelante. Describe la ausencia ahora."
          },
          "option:rtg-2026:m10:aula-06:i4:d": {
            "label": "Renumerar las imágenes para que la secuencia parezca continua",
            "explanation": "Renumerar oculta el faltante y altera el registro sin revisión, mientras esa parte del abdomen sigue ausente."
          }
        }
      },
      "interaction:rtg-2026:m10:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué falta en la lista del protocolo y cómo se obtiene?",
        "help": "Compara cada punto del protocolo con el archivo. ¿Lo que falta necesita una exploración nueva?",
        "feedback": {
          "correct": "Exacto. Falta la reconstrucción coronal prevista en el archivo. Se genera del mismo volumen sin otra exposición; avisa al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué falta en la lista del protocolo y cómo se obtiene?",
        "context": "En una simulación de TC de tórax, la solicitud y el rango coinciden, la serie está completa y las letras coinciden con la anatomía esperada. El protocolo del servicio simulado exige cortes axiales finos y gruesos, una reconstrucción coronal y el informe de dosis de TC. En el archivo, Duda encuentra ambos juegos axiales y el informe de dosis de TC.",
        "options": {
          "option:rtg-2026:m10:aula-06:i5:a": {
            "label": "El informe de dosis de TC, que requiere otra exploración",
            "explanation": "El informe de dosis de TC ya está archivado. Se genera con la adquisición y no requiere otra exploración."
          },
          "option:rtg-2026:m10:aula-06:i5:b": {
            "label": "La localizadora, que exige reposicionar al paciente simulado",
            "explanation": "La localizadora ya se usó para marcar el rango verificado. El elemento que falta es otro y no pide una nueva adquisición."
          },
          "option:rtg-2026:m10:aula-06:i5:c": {
            "label": "No falta nada porque los cortes axiales bastan siempre",
            "explanation": "La serie debe cumplir el protocolo del servicio, que pide un elemento más. Compara la lista con el archivo otra vez."
          },
          "option:rtg-2026:m10:aula-06:i5:d": {
            "label": "La reconstrucción coronal, a partir de los datos existentes",
            "explanation": "Exacto. Falta la reconstrucción coronal prevista en el archivo. Se genera del mismo volumen sin otra exposición; avisa al equipo."
          }
        }
      },
      "step:rtg-2026:m10:aula-06:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Puedes verificar una serie de práctica en cuatro pasos: solicitud, rango de exploración, serie y registros. Sabes señalar lo que no coincide y distinguir qué se resuelve con los datos existentes y qué requiere decisión del equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "Si todo coincide, puedes explicarlo paso a paso. ¿Te trabaste en uno? Detente y llámame."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m10:aula-01:c1": {
      "prompt": "Recorres una serie axial de la cabeza a los pies y llegas a la bifurcación de la aorta. ¿Hacia dónde te desplazas para ver el hígado de nuevo?",
      "options": {
        "option:rtg-2026:m10:aula-01:c1:a": "De vuelta hacia la cabeza",
        "option:rtg-2026:m10:aula-01:c1:b": "Hacia adelante, rumbo a los pies",
        "option:rtg-2026:m10:aula-01:c1:c": "Te quedas en este corte y lo buscas ahí",
        "option:rtg-2026:m10:aula-01:c1:d": "Cambias de serie porque el hígado no sale en axial"
      },
      "feedback": {
        "correct": "Exacto. El hígado se encuentra justo debajo del diafragma, muy por encima del punto donde se divide la aorta.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m10:aula-01:c2": {
      "prompt": "En un corte axial mostrado según la convención habitual, sin inversión, una estructura está en el borde izquierdo. ¿Dónde se ubica en el paciente?",
      "options": {
        "option:rtg-2026:m10:aula-01:c2:a": "En la parte anterior del cuerpo",
        "option:rtg-2026:m10:aula-01:c2:b": "En el lado izquierdo del paciente",
        "option:rtg-2026:m10:aula-01:c2:c": "En el lado derecho del paciente",
        "option:rtg-2026:m10:aula-01:c2:d": "Más cerca de la cabeza que de los pies"
      },
      "feedback": {
        "correct": "Exacto. Mirar desde los pies hacia la cabeza sitúa la derecha del paciente en el borde izquierdo de la pantalla.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m10:aula-02:c1": {
      "prompt": "En un corte axial convencional de tórax, ¿hacia qué lado de la pantalla apunta el vértice cardíaco?",
      "options": {
        "option:rtg-2026:m10:aula-02:c1:a": "Izquierda de la pantalla, derecha del paciente",
        "option:rtg-2026:m10:aula-02:c1:b": "Derecha de la pantalla, izquierda del paciente",
        "option:rtg-2026:m10:aula-02:c1:c": "Arriba hacia el esternón, en el borde superior",
        "option:rtg-2026:m10:aula-02:c1:d": "Abajo hacia la columna, en el borde inferior"
      },
      "feedback": {
        "correct": "Exacto. El vértice apunta hacia la izquierda del paciente, que se muestra a la derecha de la pantalla.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m10:aula-02:c2": {
      "prompt": "En un corte axial de abdomen, ¿qué relación esperas ver junto a la columna vertebral?",
      "options": {
        "option:rtg-2026:m10:aula-02:c2:a": "La aorta está a la derecha de la vena cava inferior en el paciente",
        "option:rtg-2026:m10:aula-02:c2:b": "La aorta y la vena cava inferior están delante del esternón",
        "option:rtg-2026:m10:aula-02:c2:c": "La aorta pasa dentro del hígado y la cava en el riñón izquierdo",
        "option:rtg-2026:m10:aula-02:c2:d": "La aorta está a la izquierda de la vena cava inferior en el paciente"
      },
      "feedback": {
        "correct": "Exacto. La aorta desciende a la izquierda del paciente y la vena cava inferior se sitúa a su derecha.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m10:aula-03:c1": {
      "prompt": "¿Para qué se adquiere una radiografía localizadora al comienzo de una TC?",
      "options": {
        "option:rtg-2026:m10:aula-03:c1:a": "Para reemplazar los cortes si el paciente se mueve",
        "option:rtg-2026:m10:aula-03:c1:b": "Para medir la dosis que recibió el paciente",
        "option:rtg-2026:m10:aula-03:c1:c": "Para marcar el inicio y el fin de la exploración",
        "option:rtg-2026:m10:aula-03:c1:d": "Para elegir la ventana de visualización de cada corte"
      },
      "feedback": {
        "correct": "Exacto. Sobre la radiografía localizadora se marca la región del cuerpo que cubrirá el rango de exploración.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m10:aula-03:c2": {
      "prompt": "En el modo helicoidal, ¿qué hace la mesa mientras giran el tubo y los detectores?",
      "options": {
        "option:rtg-2026:m10:aula-03:c2:a": "Avanza de forma continua por el gantry",
        "option:rtg-2026:m10:aula-03:c2:b": "Queda quieta y avanza solo entre giros",
        "option:rtg-2026:m10:aula-03:c2:c": "Gira junto con el tubo en sentido opuesto",
        "option:rtg-2026:m10:aula-03:c2:d": "Sube y baja para acercar el paciente al tubo"
      },
      "feedback": {
        "correct": "Exacto. La mesa avanza sin pausas mientras el conjunto de tubo y detectores gira.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m10:aula-04:c1": {
      "prompt": "El nivel de ventana es 50 y el ancho es 350. ¿Cómo aparece en pantalla un píxel con valor 300?",
      "options": {
        "option:rtg-2026:m10:aula-04:c1:a": "Gris medio porque está cerca del nivel",
        "option:rtg-2026:m10:aula-04:c1:b": "Negro porque está por debajo del intervalo",
        "option:rtg-2026:m10:aula-04:c1:c": "Gris oscuro porque está dentro del intervalo",
        "option:rtg-2026:m10:aula-04:c1:d": "Blanco porque está por encima del intervalo"
      },
      "feedback": {
        "correct": "Exacto. El intervalo va de −125 a 225, y todo valor por encima del límite superior aparece blanco.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m10:aula-04:c2": {
      "prompt": "El equipo genera imágenes coronales a partir de un volumen de TC ya adquirido. ¿Qué requiere esto del paciente?",
      "options": {
        "option:rtg-2026:m10:aula-04:c2:a": "Otra exploración con el paciente de costado",
        "option:rtg-2026:m10:aula-04:c2:b": "Nada: el nuevo plano usa los datos ya adquiridos",
        "option:rtg-2026:m10:aula-04:c2:c": "Una radiografía localizadora nueva y más larga",
        "option:rtg-2026:m10:aula-04:c2:d": "Una segunda inyección de contraste intravenoso"
      },
      "feedback": {
        "correct": "Exacto. Reconstruir en otro plano usa el mismo volumen almacenado sin una nueva exposición.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m10:aula-05:c1": {
      "prompt": "¿Qué describe el CTDIvol registrado al finalizar una exploración de TC?",
      "options": {
        "option:rtg-2026:m10:aula-05:c1:a": "La salida del equipo para el protocolo",
        "option:rtg-2026:m10:aula-05:c1:b": "La dosis que recibió el paciente",
        "option:rtg-2026:m10:aula-05:c1:c": "El riesgo de cáncer de la exploración",
        "option:rtg-2026:m10:aula-05:c1:d": "La cantidad de ruido en los cortes"
      },
      "feedback": {
        "correct": "Exacto. Es un indicador estandarizado de la salida del tomógrafo basado en un maniquí estándar.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m10:aula-05:c2": {
      "prompt": "Una serie se ve ruidosa. Un compañero sugiere estrechar la ventana para mejorar la adquisición. ¿Qué falla en esa idea?",
      "options": {
        "option:rtg-2026:m10:aula-05:c2:a": "Nada: una ventana estrecha reduce el ruido de los datos",
        "option:rtg-2026:m10:aula-05:c2:b": "Nada: una ventana estrecha baja el CTDIvol registrado",
        "option:rtg-2026:m10:aula-05:c2:c": "La ventana debería ensancharse para repetir la exploración",
        "option:rtg-2026:m10:aula-05:c2:d": "La ventana solo cambia la visualización, no la adquisición"
      },
      "feedback": {
        "correct": "Exacto. Es un ajuste de visualización: el ruido de los datos y los indicadores de dosis siguen iguales.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m10:aula-06:c1": {
      "prompt": "Al verificar una serie de TC, ¿qué muestra que el rango de exploración coincide con la solicitud?",
      "options": {
        "option:rtg-2026:m10:aula-06:c1:a": "Las imágenes se ven nítidas en cualquier ventana",
        "option:rtg-2026:m10:aula-06:c1:b": "El rango en la localizadora cubre la región solicitada",
        "option:rtg-2026:m10:aula-06:c1:c": "El CTDIvol es igual al del examen anterior",
        "option:rtg-2026:m10:aula-06:c1:d": "La serie reconstruida tiene más de 100 imágenes"
      },
      "feedback": {
        "correct": "Exacto. Verifica el rango de exploración en la localizadora: debe cubrir la región solicitada sin extensión innecesaria.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m10:aula-06:c2": {
      "prompt": "Algo no coincide durante uno de los pasos de verificación y no sabes la causa. ¿Qué haces como estudiante?",
      "options": {
        "option:rtg-2026:m10:aula-06:c2:a": "Corregir el registro y continuar con la serie",
        "option:rtg-2026:m10:aula-06:c2:b": "Repetir la adquisición para obtener una serie nueva",
        "option:rtg-2026:m10:aula-06:c2:c": "Detenerte, describir lo que hallaste y pedir apoyo",
        "option:rtg-2026:m10:aula-06:c2:d": "Enviar la serie y anotar la duda más tarde"
      },
      "feedback": {
        "correct": "Exacto. Si algo no coincide en cualquier paso, detente, descríbelo y pide apoyo al equipo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m10:aula-01": {
      "hook": "Completa la frase: en un corte axial visto desde los pies, la derecha del paciente aparece en el borde ... de la pantalla.",
      "guided": {
        "prompt": "En un corte axial con visualización convencional, ¿qué borde de la pantalla muestra la derecha del paciente?",
        "options": {
          "option:rtg-2026:m10:aula-01:rg:a": "El borde izquierdo",
          "option:rtg-2026:m10:aula-01:rg:b": "El borde derecho",
          "option:rtg-2026:m10:aula-01:rg:c": "El borde superior",
          "option:rtg-2026:m10:aula-01:rg:d": "El borde inferior"
        },
        "feedback": {
          "correct": "Exacto. Desde los pies de la mesa, la derecha del paciente queda a tu izquierda.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Los planos de un edificio están apilados desde el último piso hasta la planta baja. Estás en el quinto piso y necesitas el segundo. ¿En qué se parece a recorrer una serie axial?",
        "options": {
          "option:rtg-2026:m10:aula-01:rt:a": "En ambos casos basta con cambiar el brillo",
          "option:rtg-2026:m10:aula-01:rt:b": "En ambos casos el orden de las hojas no importa",
          "option:rtg-2026:m10:aula-01:rt:c": "En ambos casos cada hoja muestra todo el edificio",
          "option:rtg-2026:m10:aula-01:rt:d": "En ambos casos recorres la pila en el sentido correcto"
        },
        "feedback": {
          "correct": "Exacto. Cada hoja tiene su lugar en la pila. Conocer el orden te indica hacia dónde moverte en el edificio o en el cuerpo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m10:aula-02": {
      "hook": "Completa la frase: el hígado está en el abdomen superior, en el lado ... del paciente, justo debajo del diafragma.",
      "guided": {
        "prompt": "¿En qué lado del abdomen superior del paciente se ubica el hígado?",
        "options": {
          "option:rtg-2026:m10:aula-02:rg:a": "En el lado izquierdo del paciente",
          "option:rtg-2026:m10:aula-02:rg:b": "En el lado derecho del paciente",
          "option:rtg-2026:m10:aula-02:rg:c": "Detrás de la columna vertebral",
          "option:rtg-2026:m10:aula-02:rg:d": "En el tórax, por encima del diafragma"
        },
        "feedback": {
          "correct": "Exacto. El hígado ocupa la parte superior derecha del abdomen, pegado al diafragma.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un corte sagital de práctica pasa por el centro del tórax, con A y P en bordes opuestos. ¿Entre qué estructuras esperas ver el corazón?",
        "options": {
          "option:rtg-2026:m10:aula-02:rt:a": "Entre el pulmón derecho y el pulmón izquierdo",
          "option:rtg-2026:m10:aula-02:rt:b": "Entre el hígado y los riñones",
          "option:rtg-2026:m10:aula-02:rt:c": "Entre el esternón y la columna vertebral",
          "option:rtg-2026:m10:aula-02:rt:d": "Entre la aorta abdominal y la vena cava inferior"
        },
        "feedback": {
          "correct": "Exacto. En el plano sagital el corazón aparece detrás del esternón y delante de la columna vertebral.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m10:aula-03": {
      "hook": "Completa la frase: los detectores miden el haz, y el ... transforma esas mediciones en cortes.",
      "guided": {
        "prompt": "¿Qué componente de la TC transforma las mediciones de los detectores en cortes?",
        "options": {
          "option:rtg-2026:m10:aula-03:rg:a": "La mesa al avanzar por la abertura",
          "option:rtg-2026:m10:aula-03:rg:b": "El tubo al girar alrededor del paciente",
          "option:rtg-2026:m10:aula-03:rg:c": "El sistema durante la reconstrucción",
          "option:rtg-2026:m10:aula-03:rg:d": "El monitor al mostrar la serie"
        },
        "feedback": {
          "correct": "Exacto. El equipo calcula cada corte a partir de las mediciones tomadas desde muchos ángulos.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Una impresora de etiquetas avanza la cinta sin parar mientras imprime. Otra imprime con la cinta quieta y luego la avanza. ¿Cuál se parece a la adquisición helicoidal y por qué?",
        "options": {
          "option:rtg-2026:m10:aula-03:rt:a": "La primera, porque la cinta avanza mientras imprime",
          "option:rtg-2026:m10:aula-03:rt:b": "La segunda, porque la cinta avanza solo entre impresiones",
          "option:rtg-2026:m10:aula-03:rt:c": "Ambas, porque el momento del avance no hace diferencia",
          "option:rtg-2026:m10:aula-03:rt:d": "Ninguna, porque la mesa nunca se mueve en la TC"
        },
        "feedback": {
          "correct": "Exacto. En la TC helicoidal la mesa avanza mientras el tubo gira y los detectores recogen mediciones.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m10:aula-04": {
      "hook": "Completa la frase: el nivel de ventana es el ... del intervalo mostrado, y el ancho es su amplitud.",
      "guided": {
        "prompt": "¿Qué indica el nivel de ventana respecto al intervalo de valores mostrado?",
        "options": {
          "option:rtg-2026:m10:aula-04:rg:a": "El valor más alto del intervalo",
          "option:rtg-2026:m10:aula-04:rg:b": "El valor más bajo del intervalo",
          "option:rtg-2026:m10:aula-04:rg:c": "La amplitud total del intervalo",
          "option:rtg-2026:m10:aula-04:rg:d": "El centro del intervalo"
        },
        "feedback": {
          "correct": "Exacto. La mitad del ancho queda por encima del nivel y la otra mitad por debajo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Una foto se imprime en bloques de 1 cm y luego en bloques de 5 cm, cada bloque con el color promedio del área que cubre. ¿Qué comparación con el espesor de corte en TC es correcta?",
        "options": {
          "option:rtg-2026:m10:aula-04:rt:a": "Los bloques grandes muestran bordes más nítidos",
          "option:rtg-2026:m10:aula-04:rt:b": "El tamaño del bloque deja la imagen sin cambios",
          "option:rtg-2026:m10:aula-04:rt:c": "Los bloques grandes promedian más detalles juntos",
          "option:rtg-2026:m10:aula-04:rt:d": "Los bloques pequeños promedian más detalles juntos"
        },
        "feedback": {
          "correct": "Exacto. Como un corte grueso, un bloque grande combina más información en un valor y oculta detalles pequeños.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m10:aula-05": {
      "hook": "Completa la frase: el DLP es el CTDIvol multiplicado por la ... de exploración.",
      "guided": {
        "prompt": "¿Qué medida de la exploración combina el DLP con el CTDIvol?",
        "options": {
          "option:rtg-2026:m10:aula-05:rg:a": "El nivel de ventana utilizado",
          "option:rtg-2026:m10:aula-05:rg:b": "La longitud de exploración",
          "option:rtg-2026:m10:aula-05:rg:c": "El peso del paciente",
          "option:rtg-2026:m10:aula-05:rg:d": "La cantidad de imágenes"
        },
        "feedback": {
          "correct": "Exacto. El DLP, en mGy·cm, resulta de multiplicar el CTDIvol por la longitud de exploración.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "El tablero de un automóvil muestra el consumo medio de combustible del motor en un trayecto. ¿En qué se parece al CTDIvol?",
        "options": {
          "option:rtg-2026:m10:aula-05:rt:a": "Ambos indican lo que sintió cada pasajero en el viaje",
          "option:rtg-2026:m10:aula-05:rt:b": "Ambos indican si el trayecto resultó agradable",
          "option:rtg-2026:m10:aula-05:rt:c": "Ambos cambian cuando ajustas el brillo del tablero",
          "option:rtg-2026:m10:aula-05:rt:d": "Ambos describen lo que hizo la máquina"
        },
        "feedback": {
          "correct": "Exacto. El tablero informa sobre el motor y el CTDIvol sobre la salida del tomógrafo; ninguno mide a la persona.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m10:aula-06": {
      "hook": "Completa la frase: cada parte de la serie debe coincidir con las demás y con la...",
      "guided": {
        "prompt": "Según esta lección, ¿con qué debe coincidir una serie técnicamente coherente?",
        "options": {
          "option:rtg-2026:m10:aula-06:rg:a": "Con la solicitud y el protocolo previsto",
          "option:rtg-2026:m10:aula-06:rg:b": "Con la serie mejor lograda del servicio",
          "option:rtg-2026:m10:aula-06:rg:c": "Con el CTDIvol más bajo jamás registrado",
          "option:rtg-2026:m10:aula-06:rg:d": "Con la ventana favorita de quien revisa"
        },
        "feedback": {
          "correct": "Exacto. Identificación, región, rango, orientación y registros deben coincidir con la solicitud y el protocolo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Llega un paquete con la etiqueta correcta, pero la guía lista cuatro artículos y la caja trae tres. No sabes por qué. ¿En qué se parece a verificar una serie de TC?",
        "options": {
          "option:rtg-2026:m10:aula-06:rt:a": "En ambos casos basta con completar la lista tú mismo",
          "option:rtg-2026:m10:aula-06:rt:b": "En ambos casos informas la discrepancia a quien decide",
          "option:rtg-2026:m10:aula-06:rt:c": "En ambos casos la etiqueta correcta evita más revisiones",
          "option:rtg-2026:m10:aula-06:rt:d": "En ambos casos conviene devolver todo y empezar de cero"
        },
        "feedback": {
          "correct": "Exacto. Tanto en una caja como en una serie, comparas lo previsto con lo recibido e informas cualquier discrepancia.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
