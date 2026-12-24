// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M12_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m12",
  "unitId": "unit:rtg-2026:m12",
  "contentVersion": "rtg-2026-m12-v1",
  "locale": "es",
  "materialSha256": "841dc130fae8f11d4f713150986a983c4dacd47c356229aa0e12132e143706b2",
  "presentation": {
    "title": "Mamografía y densitometría ósea",
    "description": "Del trato respetuoso a la verificación técnica: anatomía de la mama, cadena del mamógrafo, cobertura en CC y MLO, documentación, fundamentos de la DXA y cuándo hacer una pausa, sin emitir informe.",
    "unitTitle": "Mamografía y densitometría ósea",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Mamografía y densitometría ósea."
    }
  },
  "activities": {
    "activity:rtg-2026:m12:aula-01": {
      "step:rtg-2026:m12:aula-01:abertura": {
        "kind": "presentation",
        "title": "Anatomía de la mama y acogida",
        "body": "Hoy aprenderás a relacionar las estructuras de la mama con el examen y a ofrecer un trato respetuoso antes de posicionar.",
        "dialogue": {
          "setting": "Sala de mamografía del laboratorio de simulación",
          "lines": [
            {
              "text": "Es mi primera mamografía. Me dijeron que aprieta bastante. ¿Me va a doler mucho?",
              "name": "Sra. Marta"
            },
            {
              "text": "Sentirá presión. Le explicaré cada paso antes de tocarla y puede preguntarme lo que desee."
            },
            {
              "text": "Antes de posicionar, hazte dos preguntas: ¿qué hay dentro de la mama y qué necesita escuchar esta persona de ti?"
            }
          ]
        }
      },
      "step:rtg-2026:m12:aula-01:conceito": {
        "kind": "presentation",
        "title": "La anatomía de la mama y la persona frente a ti",
        "body": "Cada mama tiene de 15 a 20 lóbulos divididos en lobulillos y conectados al pezón por conductos. La grasa rodea el tejido glandular y le da volumen y forma. Los ligamentos sujetan la mama a la pared torácica sobre el músculo pectoral mayor. La región se describe en cuatro cuadrantes, la zona central y la prolongación axilar de la mama. Al recibir al paciente, preséntate y verifica su identidad. Explica el examen y la compresión, escucha su relato, pide permiso antes de tocar y acuerda cómo avisará si siente dolor. La compresión debe ser firme y tolerable.",
        "keyPoints": [
          "El tejido glandular (lóbulos, lobulillos y conductos), la grasa y los ligamentos descansan sobre el pectoral mayor.",
          "El tejido mamario se extiende hacia la axila.",
          "Explica, escucha, pide permiso y acuerda cómo avisará si siente dolor."
        ]
      },
      "interaction:rtg-2026:m12:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la unidad de geometría y calidad de imagen viste qué produce el movimiento en una imagen. ¿Qué ayuda a evitar la borrosidad por movimiento antes de la exposición?",
        "help": "Piensa en lo que ocurre antes de iniciar la exposición, no después.",
        "feedback": {
          "correct": "Quien sabe qué va a ocurrir colabora con mayor facilidad. En mamografía, esa conversación empieza antes del posicionamiento.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la unidad de geometría y calidad de imagen viste qué produce el movimiento en una imagen. ¿Qué ayuda a evitar la borrosidad por movimiento antes de la exposición?",
        "options": {
          "option:rtg-2026:m12:aula-01:i1:a": {
            "label": "Aumentar el brillo de la pantalla tras la adquisición",
            "explanation": "El brillo solo cambia la visualización. La borrosidad por movimiento ya quedó registrada en la imagen."
          },
          "option:rtg-2026:m12:aula-01:i1:b": {
            "label": "Explicar el examen y pedir al paciente que no se mueva",
            "explanation": "Quien sabe qué va a ocurrir colabora con mayor facilidad. En mamografía, esa conversación empieza antes del posicionamiento."
          },
          "option:rtg-2026:m12:aula-01:i1:c": {
            "label": "Recortar la imagen en la parte que se ve más nítida",
            "explanation": "Recortar solo oculta parte de la imagen. El movimiento debe prevenirse antes de la exposición."
          },
          "option:rtg-2026:m12:aula-01:i1:d": {
            "label": "Repetir la exposición sin avisar al equipo",
            "explanation": "Repetir implica una nueva exposición y requiere consultar al equipo. Piensa en lo que puedes hacer antes de exponer."
          }
        }
      },
      "interaction:rtg-2026:m12:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada estructura de la mama con lo que es o la función que cumple.",
        "help": "Para cada estructura pregúntate si produce, transporta, da forma o sirve de apoyo.",
        "feedback": {
          "correct": "Separaste el tejido glandular, la vía hacia el pezón, el tejido que da forma y el músculo que queda detrás. El examen debe mostrar toda la región.",
          "incorrect": "Algunas estructuras quedaron unidas a una función equivocada. Los lóbulos producen leche, los conductos la transportan y el pectoral mayor queda detrás."
        },
        "prompt": "Relaciona cada estructura de la mama con lo que es o la función que cumple.",
        "pairs": {
          "pair:rtg-2026:m12:aula-01:i2:1": {
            "left": "Lóbulos y lobulillos",
            "right": "Tejido glandular donde se produce la leche"
          },
          "pair:rtg-2026:m12:aula-01:i2:2": {
            "left": "Conductos",
            "right": "Tubos estrechos que llevan hacia el pezón"
          },
          "pair:rtg-2026:m12:aula-01:i2:3": {
            "left": "Grasa",
            "right": "Rodea el tejido glandular y da volumen y forma"
          },
          "pair:rtg-2026:m12:aula-01:i2:4": {
            "left": "Músculo pectoral mayor",
            "right": "Queda detrás de la mama, sobre la pared torácica"
          }
        }
      },
      "interaction:rtg-2026:m12:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los pasos de la acogida antes de posicionar para la mamografía según lo enseñado en esta lección.",
        "help": "¿Qué necesita saber la persona antes de que alguien la toque?",
        "feedback": {
          "correct": "Antes de cualquier contacto, la persona sabe quién eres, qué ocurrirá y cómo avisarte si le duele. Después comienza el posicionamiento.",
          "incorrect": "Un paso con contacto físico apareció antes de explicar o escuchar. Revisa la secuencia empezando por presentarte y explicar."
        },
        "prompt": "Ordena los pasos de la acogida antes de posicionar para la mamografía según lo enseñado en esta lección.",
        "items": {
          "item:rtg-2026:m12:aula-01:i3:4": "Pedir permiso antes de tocar al paciente",
          "item:rtg-2026:m12:aula-01:i3:2": "Explicar el examen y la compresión",
          "item:rtg-2026:m12:aula-01:i3:3": "Escuchar lo que el paciente tiene que relatar",
          "item:rtg-2026:m12:aula-01:i3:1": "Presentarte y verificar la identidad del paciente",
          "item:rtg-2026:m12:aula-01:i3:5": "Acordar cómo avisará el paciente si siente dolor"
        }
      },
      "interaction:rtg-2026:m12:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué debes hacer ahora?",
        "help": "¿Qué acaba de contar la paciente que no figuraba en la solicitud?",
        "feedback": {
          "correct": "Un posible embarazo y un síntoma nuevo requieren valoración del equipo antes de exponer. El retraso en la agenda no cambia esa regla.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué debes hacer ahora?",
        "context": "En la simulación, mientras se prepara, la Sra. Marta comenta que cree que podría estar embarazada y que hace un mes notó un bulto en la mama izquierda. La solicitud indica un examen de rutina. El mamógrafo está listo y la agenda lleva retraso.",
        "options": {
          "option:rtg-2026:m12:aula-01:i4:a": {
            "label": "Seguir con el examen y avisar al equipo al terminar",
            "explanation": "Esperar hasta el final deja al equipo sin esa información antes de la exposición, cuando importa. Revisa qué hacer ante un relato nuevo."
          },
          "option:rtg-2026:m12:aula-01:i4:b": {
            "label": "Decirle que un bulto así rara vez es algo grave",
            "explanation": "Eso es un juicio clínico fuera de tu papel. Registra lo que relató y comunícalo al equipo."
          },
          "option:rtg-2026:m12:aula-01:i4:c": {
            "label": "Hacer una pausa, registrar su relato y avisar al equipo",
            "explanation": "Un posible embarazo y un síntoma nuevo requieren valoración del equipo antes de exponer. El retraso en la agenda no cambia esa regla."
          },
          "option:rtg-2026:m12:aula-01:i4:d": {
            "label": "Cambiar el estudio por otro que consideres mejor",
            "explanation": "El médico solicitante y el equipo clínico deciden qué examen realizar. Repasa tu papel en esta situación."
          }
        }
      },
      "interaction:rtg-2026:m12:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Duda dice que la mama termina en el borde que se ve por fuera. Según esta lección, ¿qué otra región contiene tejido mamario y debe considerarse en el examen?",
        "help": "Recuerda los cuatro cuadrantes, la zona central y una región más de la mama.",
        "feedback": {
          "correct": "El tejido mamario se extiende hacia la axila. Una de las proyecciones de rutina busca incluir justamente esa zona.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Duda dice que la mama termina en el borde que se ve por fuera. Según esta lección, ¿qué otra región contiene tejido mamario y debe considerarse en el examen?",
        "options": {
          "option:rtg-2026:m12:aula-01:i5:a": {
            "label": "La prolongación axilar de la mama",
            "explanation": "El tejido mamario se extiende hacia la axila. Una de las proyecciones de rutina busca incluir justamente esa zona."
          },
          "option:rtg-2026:m12:aula-01:i5:b": {
            "label": "El músculo del brazo, que forma parte de la glándula",
            "explanation": "El músculo del brazo no es tejido mamario. Revisa hacia dónde se prolonga la glándula."
          },
          "option:rtg-2026:m12:aula-01:i5:c": {
            "label": "La piel de la espalda, donde están los conductos",
            "explanation": "Los conductos están dentro de la mama y desembocan en el pezón. Revisa la anatomía de la región."
          },
          "option:rtg-2026:m12:aula-01:i5:d": {
            "label": "La zona central, que no contiene tejido mamario",
            "explanation": "La zona central incluye el pezón y la areola y forma parte de la mama. La pregunta trata sobre lo que va más allá del borde visible."
          }
        }
      },
      "step:rtg-2026:m12:aula-01:fecho": {
        "kind": "presentation",
        "title": "Anatomía y cuidado respetuoso",
        "body": "Ahora puedes nombrar las estructuras de la mama, explicar qué hay detrás y hasta dónde se extiende, y recibir a la persona en el orden adecuado. Registra lo que relate el paciente y comunícalo al equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "Quien sabe qué esperar suele tolerar mejor la compresión. Un trato respetuoso también favorece la calidad de imagen."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m12:aula-02": {
      "step:rtg-2026:m12:aula-02:abertura": {
        "kind": "presentation",
        "title": "La cadena técnica de la mamografía",
        "body": "Hoy aprenderás a explicar qué hace cada componente del mamógrafo y qué verificar antes del primer paciente.",
        "dialogue": {
          "setting": "Sala de mamografía antes de la primera cita",
          "lines": [
            {
              "text": "Parece un equipo de rayos X común, solo que más pequeño. ¿Por qué no usamos el de la sala de al lado?"
            },
            {
              "text": "La mama es tejido blando y las diferencias entre sus partes son sutiles. Cada pieza de este equipo está pensada para eso."
            },
            {
              "text": "¿Y qué verificas en el equipo antes de atender al primer paciente del día?"
            }
          ]
        }
      },
      "step:rtg-2026:m12:aula-02:conceito": {
        "kind": "presentation",
        "title": "Un equipo diseñado para la mama",
        "body": "La mamografía usa un tubo de rayos X dedicado con un haz de baja energía para distinguir pequeñas diferencias en el tejido blando. El haz atraviesa la paleta de compresión y la mama, pasa por la rejilla antidifusora, que bloquea la radiación dispersa, y llega al detector. La compresión reduce el espesor, distribuye el tejido y lo mantiene inmóvil: menos superposición, menos borrosidad y menor dosis. El control automático de exposición (CAE) ajusta la técnica al espesor y composición. Antes de atender, sigue el protocolo: paleta íntegra y firme, rejilla en su lugar, indicador de fuerza operativo y control diario al día. Ante un fallo, detente y avisa.",
        "keyPoints": [
          "Trayectoria del haz: tubo, paleta de compresión, mama, rejilla y detector.",
          "La compresión reduce la superposición de tejidos, la borrosidad y la dosis.",
          "Si el equipo presenta un defecto, detente y avisa al equipo."
        ]
      },
      "interaction:rtg-2026:m12:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección de tamaño de campo y colimación viste que parte de la radiación se dispersa en el cuerpo. ¿Qué le hace la radiación dispersa a la imagen?",
        "help": "Imagina una neblina sobre la imagen. ¿Qué oculta?",
        "feedback": {
          "correct": "La radiación dispersa añade un velo que reduce el contraste. En la mama, donde las diferencias ya son sutiles, eso pesa mucho.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección de tamaño de campo y colimación viste que parte de la radiación se dispersa en el cuerpo. ¿Qué le hace la radiación dispersa a la imagen?",
        "options": {
          "option:rtg-2026:m12:aula-02:i1:a": {
            "label": "Hace que los bordes más finos se vean más nítidos",
            "explanation": "La radiación dispersa no afina los bordes. Llega al detector donde no corresponde y degrada la imagen."
          },
          "option:rtg-2026:m12:aula-02:i1:b": {
            "label": "Aumenta la magnificación de la imagen en el detector",
            "explanation": "La magnificación depende de las distancias entre fuente, objeto y detector. Repasa qué hace la dispersión."
          },
          "option:rtg-2026:m12:aula-02:i1:c": {
            "label": "Corrige el movimiento realizado por el paciente",
            "explanation": "La radiación dispersa no corrige el movimiento. Piensa en cómo afecta las diferencias entre tonos."
          },
          "option:rtg-2026:m12:aula-02:i1:d": {
            "label": "Reduce el contraste entre las estructuras",
            "explanation": "La radiación dispersa añade un velo que reduce el contraste. En la mama, donde las diferencias ya son sutiles, eso pesa mucho."
          }
        }
      },
      "interaction:rtg-2026:m12:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada componente del mamógrafo con su función principal descrita en esta lección.",
        "help": "Sigue el haz: ¿qué pieza produce, comprime, bloquea o ajusta?",
        "feedback": {
          "correct": "Cada componente responde a un reto distinto: contraste sutil, espesor desigual, dispersión y diferencias entre pacientes.",
          "incorrect": "Algunas funciones quedaron emparejadas con el componente equivocado. Revisa qué pieza produce el haz, comprime, bloquea dispersión y ajusta la técnica."
        },
        "prompt": "Relaciona cada componente del mamógrafo con su función principal descrita en esta lección.",
        "pairs": {
          "pair:rtg-2026:m12:aula-02:i2:1": {
            "left": "Tubo de rayos X",
            "right": "Produce el haz de baja energía"
          },
          "pair:rtg-2026:m12:aula-02:i2:2": {
            "left": "Paleta de compresión",
            "right": "Reduce el espesor e inmoviliza la mama"
          },
          "pair:rtg-2026:m12:aula-02:i2:3": {
            "left": "Rejilla antidifusora",
            "right": "Bloquea la radiación dispersa"
          },
          "pair:rtg-2026:m12:aula-02:i2:4": {
            "left": "Control automático de exposición",
            "right": "Ajusta la técnica al espesor y la composición"
          }
        }
      },
      "interaction:rtg-2026:m12:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los pasos según lo enseñado aquí, siguiendo el haz desde el tubo hasta la imagen.",
        "help": "¿Qué queda por encima de la mama y qué queda por debajo?",
        "feedback": {
          "correct": "Conocer la trayectoria del haz te ayuda a ubicar un problema antes de la mama, en la mama o después de ella.",
          "incorrect": "Algún paso está fuera de orden. La paleta queda entre el tubo y la mama, y la rejilla queda entre la mama y el detector."
        },
        "prompt": "Ordena los pasos según lo enseñado aquí, siguiendo el haz desde el tubo hasta la imagen.",
        "items": {
          "item:rtg-2026:m12:aula-02:i3:1": "El tubo produce el haz de baja energía",
          "item:rtg-2026:m12:aula-02:i3:5": "El detector registra la imagen",
          "item:rtg-2026:m12:aula-02:i3:2": "El haz atraviesa la paleta de compresión",
          "item:rtg-2026:m12:aula-02:i3:4": "La rejilla bloquea la radiación dispersa",
          "item:rtg-2026:m12:aula-02:i3:3": "El haz atraviesa la mama comprimida"
        }
      },
      "interaction:rtg-2026:m12:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cuál es la acción adecuada?",
        "help": "La pieza dañada entra en contacto con la paciente. ¿Qué indica la lección ante un fallo del equipo?",
        "feedback": {
          "correct": "Una paleta dañada o floja impide usar el mamógrafo. Detente e informa; el equipo decide cómo organizar la agenda.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cuál es la acción adecuada?",
        "context": "Al inicio de tu turno en la simulación, colocas la paleta de compresión y notas una grieta cerca del borde. Todavía encaja en el riel, pero se mueve un poco. La primera paciente ya está en la sala de espera.",
        "options": {
          "option:rtg-2026:m12:aula-02:i4:a": {
            "label": "Dejar de usar el equipo y avisar al equipo de trabajo",
            "explanation": "Una paleta dañada o floja impide usar el mamógrafo. Detente e informa; el equipo decide cómo organizar la agenda."
          },
          "option:rtg-2026:m12:aula-02:i4:b": {
            "label": "Usarla de todos modos aplicando menos fuerza de compresión",
            "explanation": "Aplicar menos fuerza no repara la paleta y empeora la imagen. El defecto sigue presente."
          },
          "option:rtg-2026:m12:aula-02:i4:c": {
            "label": "Fijarla con cinta adhesiva y avisar al equipo después",
            "explanation": "Improvisar en una pieza que comprime la mama pone en riesgo a la paciente, y avisar después no deshace el examen. Revisa qué hacer ante un fallo."
          },
          "option:rtg-2026:m12:aula-02:i4:d": {
            "label": "Atender sin paleta, usando solo el soporte inferior",
            "explanation": "Sin compresión no es posible realizar una mamografía adecuada. Repasa la regla ante un equipo con defecto."
          }
        }
      },
      "interaction:rtg-2026:m12:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Dos mamas tienen espesores muy distintos tras la compresión. La técnica de exposición cambia entre ellas sin que nadie ingrese valores. ¿Qué parte del sistema hizo ese ajuste?",
        "help": "Separa las piezas que actúan sobre el haz o la mama del sistema que regula la exposición.",
        "feedback": {
          "correct": "Utiliza el espesor y la composición de la mama para ajustar la técnica. Debe estar operativo antes de atender pacientes.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Dos mamas tienen espesores muy distintos tras la compresión. La técnica de exposición cambia entre ellas sin que nadie ingrese valores. ¿Qué parte del sistema hizo ese ajuste?",
        "options": {
          "option:rtg-2026:m12:aula-02:i5:a": {
            "label": "La rejilla antidifusora debajo del soporte mamario",
            "explanation": "La rejilla bloquea la radiación dispersa. No selecciona los factores de exposición."
          },
          "option:rtg-2026:m12:aula-02:i5:b": {
            "label": "La paleta de compresión por sí sola",
            "explanation": "La paleta comprime la mama e informa el espesor, pero otro sistema ajusta la técnica."
          },
          "option:rtg-2026:m12:aula-02:i5:c": {
            "label": "El sistema de control automático de exposición",
            "explanation": "Utiliza el espesor y la composición de la mama para ajustar la técnica. Debe estar operativo antes de atender pacientes."
          },
          "option:rtg-2026:m12:aula-02:i5:d": {
            "label": "El monitor de la sala de informes",
            "explanation": "El monitor muestra la imagen ya adquirida. Piensa en qué actúa antes y durante la exposición."
          }
        }
      },
      "step:rtg-2026:m12:aula-02:fecho": {
        "kind": "presentation",
        "title": "Del tubo al detector",
        "body": "Ahora puedes seguir el haz del tubo al detector, explicar por qué se comprime la mama, describir qué hacen la rejilla y el CAE, y nombrar las verificaciones previas al primer paciente. Informa cualquier defecto apenas lo detectes.",
        "dialogue": {
          "lines": [
            {
              "text": "Una paleta agrietada basta para detener el uso de la sala y avisar al equipo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m12:aula-03": {
      "step:rtg-2026:m12:aula-03:abertura": {
        "kind": "presentation",
        "title": "Posicionamiento y cobertura",
        "body": "Hoy aprenderás a verificar, a partir de una descripción, los criterios de cobertura en las proyecciones CC y MLO.",
        "dialogue": {
          "setting": "Estación de visualización del laboratorio de simulación",
          "lines": [
            {
              "text": "Hoy no hay imágenes en la pantalla. Te describiré cada mamografía y me dirás qué criterios cumple."
            },
            {
              "text": "Son dos proyecciones por mama, ¿verdad? Una de arriba abajo y otra inclinada."
            },
            {
              "text": "Craneocaudal y mediolateral oblicua. ¿Qué debe mostrar cada una para incluir toda la mama?"
            }
          ]
        }
      },
      "step:rtg-2026:m12:aula-03:conceito": {
        "kind": "presentation",
        "title": "Dos proyecciones para cubrir toda la mama",
        "body": "En la proyección craneocaudal (CC), el haz va de arriba abajo. El pezón queda de perfil y orientado hacia adelante, se incluyen los tejidos medial y lateral, y la grasa detrás de la glándula confirma el tejido posterior. En la proyección mediolateral oblicua (MLO), el conjunto va inclinado: el músculo pectoral llega al menos hasta la altura del pezón, se ven la axila y el pliegue inframamario (el surco bajo la mama), y el pezón aparece de perfil. La profundidad de tejido medida desde el pezón hacia atrás no debe diferir en más de 1 cm entre ambas. Tú verificas criterios técnicos; el médico interpreta hallazgos.",
        "keyPoints": [
          "CC: pezón de perfil, tejidos medial y lateral y grasa posterior.",
          "MLO: pectoral hasta la altura del pezón, axila y pliegue inframamario.",
          "La profundidad de tejido no difiere en más de 1 cm entre CC y MLO."
        ]
      },
      "interaction:rtg-2026:m12:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la primera lección viste hasta dónde se extiende el tejido mamario. ¿Qué región más allá del borde visible debe incluir la proyección oblicua?",
        "help": "Repasa la primera lección: además de los cuadrantes y la zona central, ¿hacia dónde se extiende la glándula?",
        "feedback": {
          "correct": "El ángulo de la MLO permite incluir esta región y el músculo pectoral en la imagen.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la primera lección viste hasta dónde se extiende el tejido mamario. ¿Qué región más allá del borde visible debe incluir la proyección oblicua?",
        "options": {
          "option:rtg-2026:m12:aula-03:i1:a": {
            "label": "La prolongación axilar de la mama",
            "explanation": "El ángulo de la MLO permite incluir esta región y el músculo pectoral en la imagen."
          },
          "option:rtg-2026:m12:aula-03:i1:b": {
            "label": "El hombro y la parte superior del brazo",
            "explanation": "El hombro y el brazo no contienen tejido mamario. Revisa lo visto sobre la región en la primera lección."
          },
          "option:rtg-2026:m12:aula-03:i1:c": {
            "label": "La parte superior del abdomen",
            "explanation": "El abdomen queda por debajo del pliegue inframamario, fuera de la mama."
          },
          "option:rtg-2026:m12:aula-03:i1:d": {
            "label": "La región situada entre las escápulas",
            "explanation": "Las escápulas están en la espalda. Repasa hacia qué dirección se extiende la glándula."
          }
        }
      },
      "interaction:rtg-2026:m12:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Lia describe cuatro imágenes. Relaciona cada descripción con el criterio técnico que no cumple.",
        "help": "En cada descripción, identifica la referencia anatómica que menciona.",
        "feedback": {
          "correct": "Nombraste cada fallo de posicionamiento sin hablar de enfermedad. Así se describe un problema técnico.",
          "incorrect": "Algunas descripciones quedaron unidas a un criterio equivocado. Pezón, pectoral, pliegue inframamario y profundidad son cuatro verificaciones distintas."
        },
        "prompt": "Lia describe cuatro imágenes. Relaciona cada descripción con el criterio técnico que no cumple.",
        "pairs": {
          "pair:rtg-2026:m12:aula-03:i2:1": {
            "left": "Pezón orientado hacia un lado en la CC",
            "right": "Pezón de perfil y orientado hacia adelante"
          },
          "pair:rtg-2026:m12:aula-03:i2:2": {
            "left": "El pectoral termina arriba del pezón en MLO",
            "right": "Extensión del músculo pectoral"
          },
          "pair:rtg-2026:m12:aula-03:i2:3": {
            "left": "Pliegue bajo la mama cortado en la MLO",
            "right": "Inclusión del pliegue inframamario"
          },
          "pair:rtg-2026:m12:aula-03:i2:4": {
            "left": "CC con 2 cm menos de profundidad que la MLO",
            "right": "Diferencia máxima de 1 cm entre proyecciones"
          }
        }
      },
      "interaction:rtg-2026:m12:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué criterios técnicos no cumple esta proyección?",
        "help": "Compara la descripción con la lista de verificación de la MLO, una referencia por vez.",
        "feedback": {
          "correct": "El pectoral debe llegar a la altura del pezón y el pliegue bajo la mama debe verse. Faltan ambos criterios de cobertura.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué criterios técnicos no cumple esta proyección?",
        "context": "Lia describe una proyección MLO de la mama derecha de una paciente simulada. El músculo pectoral aparece en la parte superior y termina muy por encima de la altura del pezón. El pezón está de perfil. El pliegue bajo la mama no es visible.",
        "options": {
          "option:rtg-2026:m12:aula-03:i3:a": {
            "label": "Pezón de perfil y grasa posterior incluida en la imagen",
            "explanation": "El pezón sí está de perfil. La grasa posterior es un criterio enseñado para la proyección CC. Revisa la descripción."
          },
          "option:rtg-2026:m12:aula-03:i3:b": {
            "label": "Extensión del pectoral e inclusión del pliegue inframamario",
            "explanation": "El pectoral debe llegar a la altura del pezón y el pliegue bajo la mama debe verse. Faltan ambos criterios de cobertura."
          },
          "option:rtg-2026:m12:aula-03:i3:c": {
            "label": "Solo el criterio del pezón, porque debe apuntar a un lado",
            "explanation": "El pezón está de perfil como corresponde en la MLO. Revisa las otras referencias anatómicas."
          },
          "option:rtg-2026:m12:aula-03:i3:d": {
            "label": "Ninguno, porque la MLO no necesita mostrar el pectoral",
            "explanation": "El músculo pectoral es una referencia clave de la proyección MLO. Repasa los criterios de esta lección."
          }
        }
      },
      "interaction:rtg-2026:m12:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces antes de responderle?",
        "help": "Hay un problema técnico y un relato de dolor. ¿Quién debe conocer ambos antes de una nueva exposición?",
        "feedback": {
          "correct": "Describe qué faltó e informa su dolor. Decide con el equipo si repetir y cómo hacerlo, y explica con honestidad el paso técnico a la paciente.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces antes de responderle?",
        "context": "En la simulación, la proyección CC de la mama izquierda de la Sra. Rita muestra el pezón de perfil, pero el tejido lateral queda fuera de la imagen. Ella dice que la compresión le dolió y pregunta si ya terminó el examen. Caio está en la sala contigua.",
        "options": {
          "option:rtg-2026:m12:aula-03:i4:a": {
            "label": "Repetir de inmediato con más fuerza sin avisar a nadie",
            "explanation": "Repetir es una nueva exposición y aplicar más fuerza ignora su dolor. Esa decisión requiere consultar al equipo."
          },
          "option:rtg-2026:m12:aula-03:i4:b": {
            "label": "Enviar la imagen tal como está sin comentarlo a nadie",
            "explanation": "Si no informas el problema de cobertura, el médico no sabrá que quedó tejido fuera de la imagen."
          },
          "option:rtg-2026:m12:aula-03:i4:c": {
            "label": "Decirle que en la imagen apareció una alteración",
            "explanation": "Hablar de alteración suena a resultado y puede asustarla. Es un problema técnico; el médico explica los resultados."
          },
          "option:rtg-2026:m12:aula-03:i4:d": {
            "label": "Describir el criterio faltante y decidir con Caio",
            "explanation": "Describe qué faltó e informa su dolor. Decide con el equipo si repetir y cómo hacerlo, y explica con honestidad el paso técnico a la paciente."
          }
        }
      },
      "interaction:rtg-2026:m12:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: La auditoría de posicionamiento de otro servicio registra una profundidad de tejido medida desde el pezón hacia atrás de 10 cm en MLO y 8,5 cm en CC. ¿Qué sugiere esa comparación?",
        "help": "Calcula la diferencia y compárala con el límite de la lección.",
        "feedback": {
          "correct": "La diferencia supera 1 cm y la CC muestra menor profundidad. Describe esa señal técnica y llévala al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "La auditoría de posicionamiento de otro servicio registra una profundidad de tejido medida desde el pezón hacia atrás de 10 cm en MLO y 8,5 cm en CC. ¿Qué sugiere esa comparación?",
        "options": {
          "option:rtg-2026:m12:aula-03:i5:a": {
            "label": "La proyección MLO magnificó la mama más de lo debido",
            "explanation": "La regla compara cobertura, no magnificación. Revisa el límite de diferencia entre ambas proyecciones."
          },
          "option:rtg-2026:m12:aula-03:i5:b": {
            "label": "Ambas proyecciones están dentro de la diferencia aceptable",
            "explanation": "La diferencia es de 1,5 cm. Verifica el límite máximo enseñado en esta lección."
          },
          "option:rtg-2026:m12:aula-03:i5:c": {
            "label": "La proyección CC pudo dejar fuera tejido posterior",
            "explanation": "La diferencia supera 1 cm y la CC muestra menor profundidad. Describe esa señal técnica y llévala al equipo."
          },
          "option:rtg-2026:m12:aula-03:i5:d": {
            "label": "La mama cambió de tamaño entre las dos imágenes",
            "explanation": "La mama es la misma. Lo que varía es cuánto tejido incluyó cada imagen."
          }
        }
      },
      "step:rtg-2026:m12:aula-03:fecho": {
        "kind": "presentation",
        "title": "Describir la cobertura",
        "body": "Ahora puedes usar la descripción de una CC o una MLO para verificar el pezón, el músculo pectoral, el pliegue inframamario, la grasa posterior y la regla de 1 cm. Con el criterio nombrado, decides con el equipo si corresponde repetir.",
        "dialogue": {
          "lines": [
            {
              "text": "Tú describes el posicionamiento. El médico explica qué significa la imagen para la paciente."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m12:aula-04": {
      "step:rtg-2026:m12:aula-04:abertura": {
        "kind": "presentation",
        "title": "Calidad y documentación",
        "body": "Hoy aprenderás a decidir cuándo corregir un problema técnico en mamografía, registrarlo o llamar al equipo.",
        "dialogue": {
          "setting": "Estación de visualización del servicio docente",
          "lines": [
            {
              "text": "Antes de revisar las imágenes de hoy, pregunto al paciente si usó desodorante, talco o crema."
            },
            {
              "text": "¿Y si aparece algo que no sé explicar? ¿Tengo que decirle al paciente qué es?"
            },
            {
              "text": "Buena pregunta. ¿Qué puedes verificar tú y quién responde el resto?"
            }
          ]
        }
      },
      "step:rtg-2026:m12:aula-04:conceito": {
        "kind": "presentation",
        "title": "Verifica la técnica y remite hallazgos al equipo",
        "body": "Haz tres preguntas. ¿Coinciden el paciente, el lado y la proyección? ¿Hay algún artefacto o problema técnico, como desodorante, talco o crema en la piel, un pliegue cutáneo, borrosidad por movimiento o cobertura incompleta? ¿Qué debe quedar registrado, como relatos del paciente, tolerancia a la compresión o limitaciones del examen? Si la causa técnica es clara, consúltalo con el equipo antes de repetir, ya que repetir implica otra exposición. Si la identificación no coincide o ves algo que no sabes explicar, detente, descríbelo y pide apoyo. El médico interpreta la imagen y entrega los resultados.",
        "keyPoints": [
          "Verifica identificación, artefactos o fallos técnicos y documentación.",
          "Repetir es una nueva exposición: decídelo con el equipo.",
          "El informe médico explica lo que muestra la imagen."
        ]
      },
      "interaction:rtg-2026:m12:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior verificaste criterios de cobertura. ¿Qué tipo de problema es la ausencia del pliegue inframamario en una MLO?",
        "help": "¿El pliegue no aparece por la anatomía de la mama o por cómo se posicionó?",
        "feedback": {
          "correct": "Es un problema de cobertura: falta parte de la mama en la imagen. Nombra el fallo e informa al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior verificaste criterios de cobertura. ¿Qué tipo de problema es la ausencia del pliegue inframamario en una MLO?",
        "options": {
          "option:rtg-2026:m12:aula-04:i1:a": {
            "label": "Un hallazgo que debes explicar a la paciente",
            "explanation": "Una referencia anatómica ausente es un problema técnico. Interpretar la imagen para la paciente queda fuera de tu papel."
          },
          "option:rtg-2026:m12:aula-04:i1:b": {
            "label": "Un defecto permanente del detector",
            "explanation": "El detector registró lo que se posicionó. El problema ocurrió antes."
          },
          "option:rtg-2026:m12:aula-04:i1:c": {
            "label": "Un problema técnico de posicionamiento",
            "explanation": "Es un problema de cobertura: falta parte de la mama en la imagen. Nombra el fallo e informa al equipo."
          },
          "option:rtg-2026:m12:aula-04:i1:d": {
            "label": "Una variación sin importancia de la anatomía mamaria",
            "explanation": "Un criterio incumplido importa porque puede faltar tejido. Revisa la lista de verificación de la MLO."
          }
        }
      },
      "interaction:rtg-2026:m12:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada situación con la primera pregunta técnica que plantea.",
        "help": "Para cada ejemplo, piensa en lo que pudo pasar en la sala durante el examen.",
        "feedback": {
          "correct": "Empezaste por la causa técnica más directa en cada caso. Si eso no explica lo visto, descríbelo y pide apoyo.",
          "incorrect": "Algunas preguntas no explican la situación emparejada. Revisa residuos en la piel, movimiento, pliegue cutáneo e identificación."
        },
        "prompt": "Relaciona cada situación con la primera pregunta técnica que plantea.",
        "pairs": {
          "pair:rtg-2026:m12:aula-04:i2:1": {
            "left": "Puntos cerca de la axila en ambas mamas",
            "right": "¿Usó desodorante, talco o crema?"
          },
          "pair:rtg-2026:m12:aula-04:i2:2": {
            "left": "Bordes borrosos en toda la imagen",
            "right": "¿Se movió el paciente durante la exposición?"
          },
          "pair:rtg-2026:m12:aula-04:i2:3": {
            "left": "Línea de piel superpuesta al tejido mamario",
            "right": "¿Quedó un pliegue cutáneo bajo la paleta?"
          },
          "pair:rtg-2026:m12:aula-04:i2:4": {
            "left": "Marcador de lado distinto al de la solicitud",
            "right": "¿Coincide la identificación con paciente y solicitud?"
          }
        }
      },
      "interaction:rtg-2026:m12:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena las verificaciones de una mamografía según lo enseñado aquí antes de enviarla al médico.",
        "help": "Evaluar la calidad de imagen no sirve si la imagen está asignada a la persona equivocada.",
        "feedback": {
          "correct": "Primero compruebas de quién es la imagen, luego cómo salió y después qué hay que registrar. Tras eso, el equipo decide.",
          "incorrect": "Un paso quedó antes de la identificación o después de la decisión. Revisa las tres preguntas en su orden original."
        },
        "prompt": "Ordena las verificaciones de una mamografía según lo enseñado aquí antes de enviarla al médico.",
        "items": {
          "item:rtg-2026:m12:aula-04:i3:2": "Buscar artefactos y problemas técnicos",
          "item:rtg-2026:m12:aula-04:i3:1": "Verificar paciente, lado y proyección",
          "item:rtg-2026:m12:aula-04:i3:3": "Identificar qué debe quedar registrado",
          "item:rtg-2026:m12:aula-04:i3:4": "Llevar al equipo lo que requiere corrección o apoyo"
        }
      },
      "interaction:rtg-2026:m12:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué respuesta respeta tu papel?",
        "help": "Ella pregunta por el resultado. ¿Responder eso entra dentro de tu papel?",
        "feedback": {
          "correct": "Explicas quién interpreta y cómo recibirá el resultado. Describe al equipo lo que observaste sin ofrecer una interpretación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué respuesta respeta tu papel?",
        "context": "En la simulación terminas las cuatro proyecciones de la Sra. Celia. Una imagen muestra una zona que no sabes explicar. Ella nota que la miras y te pregunta: \"¿Apareció algo? Puede decírmelo, soy fuerte\".",
        "options": {
          "option:rtg-2026:m12:aula-04:i4:a": {
            "label": "Decir que apareció una zona sospechosa en una imagen",
            "explanation": "Eso equivale a interpretar la imagen ante la paciente. No sabes qué significa y la interpretación queda fuera de tu papel."
          },
          "option:rtg-2026:m12:aula-04:i4:b": {
            "label": "Decir que el médico evalúa las imágenes y da el resultado",
            "explanation": "Explicas quién interpreta y cómo recibirá el resultado. Describe al equipo lo que observaste sin ofrecer una interpretación."
          },
          "option:rtg-2026:m12:aula-04:i4:c": {
            "label": "Decir que la imagen se ve normal para tranquilizarla",
            "explanation": "Dar una seguridad que no puedes confirmar también es adelantar un resultado. Repasa dónde termina tu papel."
          },
          "option:rtg-2026:m12:aula-04:i4:d": {
            "label": "Mostrarle la pantalla y preguntarle qué le parece",
            "explanation": "Mostrar la imagen sin interpretación médica puede aumentar su angustia. Recuerda quién puede responder esa pregunta."
          }
        }
      },
      "interaction:rtg-2026:m12:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: La Sra. Ana no toleró la compresión completa en la mama derecha ni siquiera con pausas. El equipo decidió usar la imagen adquirida. ¿Qué debe recibir el médico junto con esa imagen?",
        "help": "¿Qué no puede saber el médico con solo mirar la imagen?",
        "feedback": {
          "correct": "Quien interpreta necesita saber que el dolor relatado por la paciente limitó la compresión. Registra esa información.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "La Sra. Ana no toleró la compresión completa en la mama derecha ni siquiera con pausas. El equipo decidió usar la imagen adquirida. ¿Qué debe recibir el médico junto con esa imagen?",
        "options": {
          "option:rtg-2026:m12:aula-04:i5:a": {
            "label": "Nada, porque la imagen habla por sí sola",
            "explanation": "La imagen no explica por qué la mama quedó menos comprimida. Sin registro, el médico desconoce el motivo de la limitación."
          },
          "option:rtg-2026:m12:aula-04:i5:b": {
            "label": "Una disculpa escrita en la historia clínica",
            "explanation": "El registro aporta información técnica sobre cómo se hizo el examen. Una disculpa no entrega ese dato."
          },
          "option:rtg-2026:m12:aula-04:i5:c": {
            "label": "Tu opinión personal sobre lo que muestra la imagen",
            "explanation": "Interpretar un hallazgo queda fuera de tu papel. Piensa en lo que corresponde documentar."
          },
          "option:rtg-2026:m12:aula-04:i5:d": {
            "label": "El registro de la limitación y del motivo relatado",
            "explanation": "Quien interpreta necesita saber que el dolor relatado por la paciente limitó la compresión. Registra esa información."
          }
        }
      },
      "step:rtg-2026:m12:aula-04:fecho": {
        "kind": "presentation",
        "title": "Corregir, registrar o llamar al equipo",
        "body": "Ahora puedes verificar la identificación y distinguir problemas técnicos de hallazgos. Reconoces artefactos y fallos de cobertura, registras relatos y limitaciones y llevas al equipo lo que requiere corrección. El médico explica la imagen a la paciente.",
        "dialogue": {
          "lines": [
            {
              "text": "Una buena documentación evita repeticiones. Le cuenta al médico lo que la imagen sola no puede decir."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m12:aula-05": {
      "step:rtg-2026:m12:aula-05:abertura": {
        "kind": "presentation",
        "title": "Fundamentos de la densitometría ósea",
        "body": "Hoy aprenderás a relacionar lo que mide la densitometría ósea con el posicionamiento y la preparación que hacen fiable la medida.",
        "dialogue": {
          "setting": "Sala de densitometría ósea del servicio docente",
          "lines": [
            {
              "text": "Vengo a que me midan los huesos. ¿Es como una radiografía de columna?",
              "name": "Sr. Jorge"
            },
            {
              "text": "Los equipos se parecen por fuera. Aquí buscamos una medición, y depende de cómo usted quede recostado en la mesa."
            },
            {
              "text": "Si el examen entrega un número, ¿qué podría alterar ese número?"
            }
          ]
        }
      },
      "step:rtg-2026:m12:aula-05:conceito": {
        "kind": "presentation",
        "title": "El posicionamiento define la medición",
        "body": "La densitometría ósea (DXA) emplea absorciometría de rayos X de energía dual. Hueso y tejido blando absorben distinto las dos energías de baja dosis. El sistema resta el tejido blando para estimar la densidad mineral ósea (DMO). Las regiones habituales son columna lumbar (L1 a L4) y fémur proximal. Un bloque acolchado de posicionamiento eleva las piernas para aplanar pelvis y zona lumbar; un soporte rota el pie hacia adentro para el fémur. Metal en la ropa, movimiento y posicionamiento inconsistente alteran la medida. Retira metales, evita movimiento y usa el mismo equipo en el seguimiento. El médico interpreta el resultado.",
        "keyPoints": [
          "Dos niveles de energía distinguen el hueso del tejido blando.",
          "Apoya las piernas en un bloque para la columna lumbar; rota el pie hacia adentro para el fémur.",
          "El metal, el movimiento y la posición fuera del estándar alteran la medición."
        ]
      },
      "interaction:rtg-2026:m12:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la unidad de preparación y contraste verificabas lo que hizo el paciente antes del estudio. El Sr. Jorge cuenta que hace tres días tuvo un examen con bario. ¿Qué haces con ese dato?",
        "help": "El equipo aún no conoce este dato de preparación. ¿Qué hacías en esa situación en la unidad de contraste?",
        "feedback": {
          "correct": "Un contraste reciente puede alterar la medición. El equipo decide si conviene esperar antes de hacer la DXA.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la unidad de preparación y contraste verificabas lo que hizo el paciente antes del estudio. El Sr. Jorge cuenta que hace tres días tuvo un examen con bario. ¿Qué haces con ese dato?",
        "options": {
          "option:rtg-2026:m12:aula-05:i1:a": {
            "label": "Ignorarlo, porque el bario no aparece en rayos X",
            "explanation": "El bario sí aparece en los rayos X y puede superponerse a la región medida. El equipo debe saberlo."
          },
          "option:rtg-2026:m12:aula-05:i1:b": {
            "label": "Registrarlo y avisar al equipo antes de comenzar",
            "explanation": "Un contraste reciente puede alterar la medición. El equipo decide si conviene esperar antes de hacer la DXA."
          },
          "option:rtg-2026:m12:aula-05:i1:c": {
            "label": "Cancelar y reprogramar el examen por tu cuenta",
            "explanation": "El dato requiere revisión, pero reprogramar por tu cuenta reemplaza la decisión del equipo. Repasa qué hacer con un dato nuevo de preparación."
          },
          "option:rtg-2026:m12:aula-05:i1:d": {
            "label": "Aumentar la dosis para compensar el contraste",
            "explanation": "Aumentar la dosis no elimina el contraste y expone al paciente sin motivo. Piensa en qué necesita saber el equipo."
          }
        }
      },
      "interaction:rtg-2026:m12:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los pasos de la DXA según lo enseñado aquí, desde el haz de rayos X hasta la interpretación.",
        "help": "¿Qué información necesita el sistema antes de poder restar el tejido blando?",
        "feedback": {
          "correct": "Sigue esa secuencia: dos niveles de energía, absorción diferente, sustracción, estimación de la DMO e interpretación médica.",
          "incorrect": "Un paso quedó fuera de orden. El sistema solo puede restar el tejido blando después de que ambos tejidos absorban las dos energías de modo distinto."
        },
        "prompt": "Ordena los pasos de la DXA según lo enseñado aquí, desde el haz de rayos X hasta la interpretación.",
        "items": {
          "item:rtg-2026:m12:aula-05:i2:5": "El médico interpreta el resultado",
          "item:rtg-2026:m12:aula-05:i2:3": "El sistema resta el aporte del tejido blando",
          "item:rtg-2026:m12:aula-05:i2:2": "El hueso y el tejido blando los absorben de forma distinta",
          "item:rtg-2026:m12:aula-05:i2:1": "Rayos X de dos niveles de energía atraviesan la región",
          "item:rtg-2026:m12:aula-05:i2:4": "El sistema estima la densidad mineral ósea"
        }
      },
      "interaction:rtg-2026:m12:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada cuidado de la DXA con la razón técnica enseñada en esta lección.",
        "help": "Dos cuidados son de posicionamiento, uno es de preparación y uno de seguimiento.",
        "feedback": {
          "correct": "Cada cuidado controla una fuente de variación: curvatura, rotación, artefacto o cambio de equipo.",
          "incorrect": "Algunos cuidados quedaron con la razón equivocada. Revisa posicionamiento de columna y fémur, retiro de metal y uso del mismo equipo."
        },
        "prompt": "Relaciona cada cuidado de la DXA con la razón técnica enseñada en esta lección.",
        "pairs": {
          "pair:rtg-2026:m12:aula-05:i3:1": {
            "left": "Piernas apoyadas en el bloque acolchado",
            "right": "Aplana la pelvis y la columna lumbar"
          },
          "pair:rtg-2026:m12:aula-05:i3:2": {
            "left": "Pie rotado hacia adentro en el soporte",
            "right": "Posiciona el fémur proximal para la medición"
          },
          "pair:rtg-2026:m12:aula-05:i3:3": {
            "left": "Ropa sin cremallera, botón ni cinturón metálico",
            "right": "Evita artefactos sobre la región medida"
          },
          "pair:rtg-2026:m12:aula-05:i3:4": {
            "left": "Mismo equipo en el examen de seguimiento",
            "right": "Permite al médico comparar los exámenes"
          }
        }
      },
      "interaction:rtg-2026:m12:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces con esta información nueva?",
        "help": "La cirugía es información nueva. ¿Qué viene antes de ejecutar la solicitud tal como está escrita?",
        "feedback": {
          "correct": "El metal en la zona puede alterar la medición y el formulario no mencionaba la cirugía. El equipo decide qué región medir.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces con esta información nueva?",
        "context": "En la simulación, la solicitud del Sr. Antonio pide una DXA de columna lumbar y fémur derecho. Ya en la mesa, comenta que hace dos años le colocaron una prótesis metálica de cadera derecha. El formulario no menciona esa cirugía.",
        "options": {
          "option:rtg-2026:m12:aula-05:i4:a": {
            "label": "Hacer una pausa y avisar al equipo lo que relató",
            "explanation": "El metal en la zona puede alterar la medición y el formulario no mencionaba la cirugía. El equipo decide qué región medir."
          },
          "option:rtg-2026:m12:aula-05:i4:b": {
            "label": "Medir el fémur derecho y avisar al equipo al final",
            "explanation": "Informar al final entrega una medición que el metal pudo alterar. Comparte el dato antes de la adquisición."
          },
          "option:rtg-2026:m12:aula-05:i4:c": {
            "label": "Cambiar al fémur izquierdo por tu propia cuenta",
            "explanation": "Cambiar de lado o de región es decisión del equipo. Repasa qué te corresponde hacer en esta situación."
          },
          "option:rtg-2026:m12:aula-05:i4:d": {
            "label": "Cambiar el estudio por una medición del antebrazo",
            "explanation": "Elegir otra región anatómica es decisión médica. Revisa qué hacer cuando el paciente relata algo ausente en el formulario."
          }
        }
      },
      "interaction:rtg-2026:m12:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: La DXA del año pasado de la Sra. Ivone se hizo en otro centro con un densitómetro de otro fabricante. El médico comparará ambos estudios. ¿Qué limitación técnica debe registrarse?",
        "help": "Además del tiempo transcurrido entre exámenes, ¿qué cambió?",
        "feedback": {
          "correct": "Las mediciones de distintos equipos no se comparan directamente. Quien interpreta los estudios necesita saberlo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "La DXA del año pasado de la Sra. Ivone se hizo en otro centro con un densitómetro de otro fabricante. El médico comparará ambos estudios. ¿Qué limitación técnica debe registrarse?",
        "options": {
          "option:rtg-2026:m12:aula-05:i5:a": {
            "label": "Que la paciente cumplió un año más entre exámenes",
            "explanation": "La edad es un dato de la paciente, no una limitación técnica para comparar ambos estudios."
          },
          "option:rtg-2026:m12:aula-05:i5:b": {
            "label": "Que el examen anterior usó rayos X de baja dosis",
            "explanation": "La baja dosis es propia de toda DXA. No explica por qué cuesta comparar ambos estudios."
          },
          "option:rtg-2026:m12:aula-05:i5:c": {
            "label": "Que los exámenes se hicieron en equipos diferentes",
            "explanation": "Las mediciones de distintos equipos no se comparan directamente. Quien interpreta los estudios necesita saberlo."
          },
          "option:rtg-2026:m12:aula-05:i5:d": {
            "label": "Que la columna lumbar tiene cinco vértebras",
            "explanation": "La anatomía es la misma en ambos exámenes. Repasa qué debe mantenerse igual en el seguimiento."
          }
        }
      },
      "step:rtg-2026:m12:aula-05:fecho": {
        "kind": "presentation",
        "title": "Una medición fiable empieza en la mesa",
        "body": "Ahora puedes explicar qué mide la DXA, por qué usa dos niveles de energía, cómo se posiciona al paciente para columna y fémur y qué puede alterar la medida. Tu tarea es lograr una medición técnicamente fiable y documentar sus limitaciones; el médico interpreta el resultado.",
        "dialogue": {
          "lines": [
            {
              "text": "Posicionar de forma consistente importa tanto como posicionar con precisión."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m12:aula-06": {
      "step:rtg-2026:m12:aula-06:abertura": {
        "kind": "presentation",
        "title": "Dos modalidades, criterios distintos",
        "body": "Hoy aprenderás a elegir los criterios técnicos de cada modalidad y a comunicar una limitación al equipo.",
        "dialogue": {
          "setting": "Pasillo entre las salas de mamografía y densitometría",
          "lines": [
            {
              "text": "Hoy atenderás pacientes en ambas salas. Necesitan el mismo respeto, pero verificarás criterios distintos."
            },
            {
              "text": "En mamografía verifico la cobertura. En densitometría no busco pezón ni pectoral. ¿Qué debo verificar allí?"
            },
            {
              "text": "En una sala necesitas mostrar todo el tejido; en la otra, medir siempre igual. ¿Qué cambia en tu lista de verificación?"
            }
          ]
        }
      },
      "step:rtg-2026:m12:aula-06:conceito": {
        "kind": "presentation",
        "title": "El examen determina qué verificar",
        "body": "La mamografía y la DXA usan rayos X, pero responden preguntas diferentes. La mamografía debe mostrar todo el tejido mamario: verifica cobertura en CC y MLO, compresión firme y tolerable y ausencia de artefactos. La DXA busca una medición comparable: verifica región, posicionamiento estándar, ausencia de metal o movimiento y el mismo equipo en el seguimiento. En cualquiera de las dos modalidades, si no puedes cumplir un criterio, informa al equipo qué faltó, por qué y qué intentaste. Registra la limitación. El equipo decide si repetir, cambiar la región o seguir según lo previsto.",
        "keyPoints": [
          "Mamografía: mostrar todo el tejido mamario.",
          "DXA: medir siempre de la misma manera.",
          "Ante una limitación, registra qué no se cumplió, por qué y qué intentaste."
        ]
      },
      "interaction:rtg-2026:m12:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección de calidad y documentación, ¿qué aprendiste a hacer ante una limitación, como un paciente que no tolera la compresión?",
        "help": "¿Qué no puede deducir el médico con solo mirar la imagen?",
        "feedback": {
          "correct": "La documentación informa al lector lo que la imagen sola no muestra. Aplica tanto en mamografía como en DXA.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección de calidad y documentación, ¿qué aprendiste a hacer ante una limitación, como un paciente que no tolera la compresión?",
        "options": {
          "option:rtg-2026:m12:aula-06:i1:a": {
            "label": "Guardarlo para ti y seguir con la agenda",
            "explanation": "Si te lo guardas, quien interpreta el examen no lo sabrá. Repasa qué debe acompañar a la imagen."
          },
          "option:rtg-2026:m12:aula-06:i1:b": {
            "label": "Explicar a la paciente lo que muestra la imagen",
            "explanation": "El médico interpreta la imagen. La pregunta trata sobre una limitación técnica."
          },
          "option:rtg-2026:m12:aula-06:i1:c": {
            "label": "Borrar la imagen que salió peor",
            "explanation": "Borrar la imagen oculta lo ocurrido. En su lugar, deja registrada la limitación."
          },
          "option:rtg-2026:m12:aula-06:i1:d": {
            "label": "Documentar la limitación y el motivo",
            "explanation": "La documentación informa al lector lo que la imagen sola no muestra. Aplica tanto en mamografía como en DXA."
          }
        }
      },
      "interaction:rtg-2026:m12:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada criterio con la modalidad que lo usa y lo que permite lograr.",
        "help": "¿El criterio ayuda a mostrar tejido o a repetir una medición?",
        "feedback": {
          "correct": "Separaste las verificaciones para mostrar todo el tejido mamario de las verificaciones para obtener mediciones comparables.",
          "incorrect": "Algún criterio quedó en la modalidad equivocada. Cobertura y compresión son de mamografía; consistencia y comparabilidad son de DXA."
        },
        "prompt": "Relaciona cada criterio con la modalidad que lo usa y lo que permite lograr.",
        "pairs": {
          "pair:rtg-2026:m12:aula-06:i2:1": {
            "left": "Pectoral hasta la altura del pezón",
            "right": "Mamografía: cobertura en MLO"
          },
          "pair:rtg-2026:m12:aula-06:i2:2": {
            "left": "Piernas apoyadas en el bloque",
            "right": "DXA: columna lumbar más plana"
          },
          "pair:rtg-2026:m12:aula-06:i2:3": {
            "left": "Compresión firme y tolerable",
            "right": "Mamografía: mama más fina e inmóvil"
          },
          "pair:rtg-2026:m12:aula-06:i2:4": {
            "left": "Mismo equipo en el seguimiento",
            "right": "DXA: mediciones comparables"
          }
        }
      },
      "interaction:rtg-2026:m12:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los pasos para informar una limitación técnica al equipo según lo enseñado en esta lección.",
        "help": "El equipo necesita saber primero de qué criterio estás hablando.",
        "feedback": {
          "correct": "Cuando el equipo conoce el criterio, el motivo y lo que intentaste, puede decidir sin adivinar qué pasó en la sala.",
          "incorrect": "Un paso quedó antes de nombrar el criterio o después de la decisión. Repasa los tres datos: qué falló, por qué y qué intentaste."
        },
        "prompt": "Ordena los pasos para informar una limitación técnica al equipo según lo enseñado en esta lección.",
        "items": {
          "item:rtg-2026:m12:aula-06:i3:4": "Documentar la limitación",
          "item:rtg-2026:m12:aula-06:i3:2": "Explicar por qué no se pudo cumplir",
          "item:rtg-2026:m12:aula-06:i3:5": "Avisar al equipo y esperar su decisión",
          "item:rtg-2026:m12:aula-06:i3:1": "Nombrar el criterio que no se pudo cumplir",
          "item:rtg-2026:m12:aula-06:i3:3": "Describir qué intentaste ya"
        }
      },
      "interaction:rtg-2026:m12:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cómo respondes a la sugerencia de Duda?",
        "help": "El paciente tiene dolor y no puedes cumplir el criterio de posicionamiento. ¿Qué corresponde en ambas modalidades?",
        "feedback": {
          "correct": "Nombra el criterio que no se cumplió, el motivo y lo que intentaste. El equipo decide cómo continuar.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo respondes a la sugerencia de Duda?",
        "context": "En la sala simulada de DXA, el Sr. Raúl tiene dolor de cadera y no logra mantener el pie rotado hacia adentro en el soporte. Tras dos intentos con pausas, la pierna vuelve a girar hacia afuera. Duda sugiere sujetar el pie con más fuerza para que el estudio \"salga bien\".",
        "options": {
          "option:rtg-2026:m12:aula-06:i4:a": {
            "label": "Sujetar el pie con firmeza hasta terminar la medición",
            "explanation": "Forzar una posición dolorosa puede lesionar al paciente. La seguridad del paciente es lo primero."
          },
          "option:rtg-2026:m12:aula-06:i4:b": {
            "label": "Medir así sin mencionar la posición en el registro",
            "explanation": "Una medición fuera del estándar puede parecer fiable si se omite la limitación. Quien interpreta necesita saberlo."
          },
          "option:rtg-2026:m12:aula-06:i4:c": {
            "label": "Detenerte, documentar lo intentado y llamar al equipo",
            "explanation": "Nombra el criterio que no se cumplió, el motivo y lo que intentaste. El equipo decide cómo continuar."
          },
          "option:rtg-2026:m12:aula-06:i4:d": {
            "label": "Cambiar a la columna y omitir la medición del fémur",
            "explanation": "El equipo decide si cambia la región del examen. Repasa qué hacer ante una limitación técnica."
          }
        }
      },
      "interaction:rtg-2026:m12:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué par de criterios explica los dos problemas?",
        "help": "Subraya en cada descripción la palabra que señala qué falló.",
        "feedback": {
          "correct": "La mamografía tiene cobertura incompleta y la DXA tiene metal sobre la región medida. Cada modalidad tiene su verificación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué par de criterios explica los dos problemas?",
        "context": "Es de mañana en el servicio docente. La MLO de la Sra. Clara muestra el pectoral terminando muy por encima del pezón. En la sala de DXA, la exploración del Sr. Paulo se hizo con una hebilla metálica sobre la zona lumbar. Lia te pide nombrar el criterio faltante en cada sala.",
        "options": {
          "option:rtg-2026:m12:aula-06:i5:a": {
            "label": "Cobertura en MLO y ausencia de metal en la zona medida",
            "explanation": "La mamografía tiene cobertura incompleta y la DXA tiene metal sobre la región medida. Cada modalidad tiene su verificación."
          },
          "option:rtg-2026:m12:aula-06:i5:b": {
            "label": "Compresión tolerable y uso del mismo equipo",
            "explanation": "Ninguna descripción menciona dolor ni cambio de equipo. Relee qué indica cada una."
          },
          "option:rtg-2026:m12:aula-06:i5:c": {
            "label": "Pezón de perfil y piernas apoyadas en el bloque",
            "explanation": "Ninguna descripción menciona el perfil del pezón ni el bloque. Busca la referencia o el objeto nombrado en cada sala."
          },
          "option:rtg-2026:m12:aula-06:i5:d": {
            "label": "Ausencia de artefactos y grasa posterior visible en CC",
            "explanation": "La proyección descrita es una MLO y la referencia nombrada es el pectoral. Repasa la lista de cada modalidad."
          }
        }
      },
      "step:rtg-2026:m12:aula-06:fecho": {
        "kind": "presentation",
        "title": "Elegir el criterio correcto e informar la limitación",
        "body": "Ahora puedes verificar cobertura y compresión en mamografía, y consistencia y comparabilidad en DXA. Si no puedes cumplir un criterio, explica qué faltó, por qué y qué intentaste. El equipo toma la decisión.",
        "dialogue": {
          "lines": [
            {
              "text": "En ambas salas vale la misma regla: avisa al equipo cuando no pudiste cumplir un criterio."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m12:aula-01:c1": {
      "prompt": "Apoyas la mama en el soporte y piensas en lo que queda detrás. ¿Qué músculo se encuentra allí, en la pared torácica?",
      "options": {
        "option:rtg-2026:m12:aula-01:c1:a": "El músculo deltoides en el hombro",
        "option:rtg-2026:m12:aula-01:c1:b": "El diafragma debajo de las costillas",
        "option:rtg-2026:m12:aula-01:c1:c": "El músculo recto del abdomen",
        "option:rtg-2026:m12:aula-01:c1:d": "El músculo pectoral mayor"
      },
      "feedback": {
        "correct": "La mama descansa sobre el pectoral mayor. Lo usarás como referencia al verificar el posicionamiento.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m12:aula-01:c2": {
      "prompt": "A mitad de la compresión, la Sra. Lucía dice que el dolor se volvió demasiado fuerte. ¿Qué haces primero?",
      "options": {
        "option:rtg-2026:m12:aula-01:c2:a": "Detener la compresión y preguntarle cómo se siente",
        "option:rtg-2026:m12:aula-01:c2:b": "Decirle que ya falta poco y seguir comprimiendo",
        "option:rtg-2026:m12:aula-01:c2:c": "Realizar la exposición rápido antes de que se mueva",
        "option:rtg-2026:m12:aula-01:c2:d": "Explicar que sin dolor la imagen no sirve"
      },
      "feedback": {
        "correct": "La compresión debe ser tolerable. Detente, escucha y ajusta lo necesario. Registra para el equipo todo lo que no se pudo completar.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m12:aula-02:c1": {
      "prompt": "La Sra. Vera pregunta por qué es necesario comprimir su mama. ¿Qué explicación es correcta?",
      "options": {
        "option:rtg-2026:m12:aula-02:c1:a": "Permite que el equipo mida el peso y el volumen de la mama",
        "option:rtg-2026:m12:aula-02:c1:b": "Reduce el espesor, la inmoviliza y baja la dosis",
        "option:rtg-2026:m12:aula-02:c1:c": "Aumenta la energía del haz de rayos X",
        "option:rtg-2026:m12:aula-02:c1:d": "Sustituye a la rejilla y al detector durante el examen"
      },
      "feedback": {
        "correct": "Una mama más delgada e inmóvil implica menos superposición, menos borrosidad y menos radiación para formar la imagen.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m12:aula-02:c2": {
      "prompt": "Falta la rejilla debajo del soporte para una mamografía de rutina sin magnificación. ¿Qué implica esto para el uso del equipo?",
      "options": {
        "option:rtg-2026:m12:aula-02:c2:a": "Se puede usar si se aplica más fuerza de compresión",
        "option:rtg-2026:m12:aula-02:c2:b": "Se puede usar porque el detector es digital",
        "option:rtg-2026:m12:aula-02:c2:c": "Detener el uso y avisar al equipo que falta la rejilla",
        "option:rtg-2026:m12:aula-02:c2:d": "Se puede usar siempre que la mama no sea gruesa"
      },
      "feedback": {
        "correct": "La rejilla forma parte de la cadena de imagen. El servicio verifica que el equipo esté completo antes de usarlo: detente e informa.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m12:aula-03:c1": {
      "prompt": "En una proyección MLO, ¿hasta dónde debe descender el músculo pectoral para cumplir el criterio de esta lección?",
      "options": {
        "option:rtg-2026:m12:aula-03:c1:a": "Solo hasta la parte superior de la axila",
        "option:rtg-2026:m12:aula-03:c1:b": "Hasta la mitad del brazo",
        "option:rtg-2026:m12:aula-03:c1:c": "Al menos hasta la altura del pezón",
        "option:rtg-2026:m12:aula-03:c1:d": "Hasta tocar el pliegue inframamario"
      },
      "feedback": {
        "correct": "Cuando el músculo pectoral llega a la altura del pezón, la MLO muestra la profundidad esperada.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m12:aula-03:c2": {
      "prompt": "Una proyección CC muestra el pezón de perfil y hacia adelante, el tejido medial y lateral incluidos y grasa detrás de la glándula. ¿Qué concluyes sobre la cobertura?",
      "options": {
        "option:rtg-2026:m12:aula-03:c2:a": "Falta el pliegue inframamario, obligatorio en la CC",
        "option:rtg-2026:m12:aula-03:c2:b": "El pectoral no desciende hasta la altura del pezón",
        "option:rtg-2026:m12:aula-03:c2:c": "Falta la axila, aunque la CC siempre debe mostrarla",
        "option:rtg-2026:m12:aula-03:c2:d": "La proyección cumple los criterios de la descripción"
      },
      "feedback": {
        "correct": "El pezón, el tejido medial y lateral y la grasa posterior cumplen los criterios de la CC enseñados en la lección.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m12:aula-04:c1": {
      "prompt": "Una imagen salió borrosa porque el paciente se movió durante la exposición. ¿Qué viene primero antes de repetirla?",
      "options": {
        "option:rtg-2026:m12:aula-04:c1:a": "Acordar la repetición con el equipo",
        "option:rtg-2026:m12:aula-04:c1:b": "Repetir de inmediato y avisar al equipo después",
        "option:rtg-2026:m12:aula-04:c1:c": "Enviar la imagen borrosa sin documentar el fallo",
        "option:rtg-2026:m12:aula-04:c1:d": "Aumentar la nitidez en el equipo de visualización"
      },
      "feedback": {
        "correct": "La causa es clara, pero repetir es otra exposición. El equipo decide y el paciente recibe instrucciones claras nuevamente.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m12:aula-04:c2": {
      "prompt": "El marcador de lado en una imagen no coincide con el lado indicado en la solicitud. ¿Qué haces?",
      "options": {
        "option:rtg-2026:m12:aula-04:c2:a": "Cambiar el marcador en la imagen por tu cuenta",
        "option:rtg-2026:m12:aula-04:c2:b": "Hacer una pausa, describir la discrepancia y pedir apoyo",
        "option:rtg-2026:m12:aula-04:c2:c": "Seguir la solicitud e ignorar el marcador",
        "option:rtg-2026:m12:aula-04:c2:d": "Preguntar a la paciente y corregir la solicitud"
      },
      "feedback": {
        "correct": "Aún no sabes cuál de los dos datos está equivocado. Detenerte y describir la discrepancia protege al paciente y al registro.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m12:aula-05:c1": {
      "prompt": "Preparas al Sr. Jorge para una medición de columna lumbar. ¿Cómo colocas sus piernas?",
      "options": {
        "option:rtg-2026:m12:aula-05:c1:a": "Estiradas, con los pies rotados hacia afuera",
        "option:rtg-2026:m12:aula-05:c1:b": "Colgando fuera del borde de la mesa",
        "option:rtg-2026:m12:aula-05:c1:c": "Cruzadas, una sobre la otra",
        "option:rtg-2026:m12:aula-05:c1:d": "Apoyadas sobre un bloque acolchado"
      },
      "feedback": {
        "correct": "Con las piernas sobre el bloque, la pelvis y la columna lumbar quedan más planas sobre la mesa.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m12:aula-05:c2": {
      "prompt": "¿Por qué la DXA utiliza dos niveles de energía de rayos X?",
      "options": {
        "option:rtg-2026:m12:aula-05:c2:a": "Para obtener imágenes separadas de dos órganos distintos",
        "option:rtg-2026:m12:aula-05:c2:b": "Para distinguir el hueso del tejido blando al medir",
        "option:rtg-2026:m12:aula-05:c2:c": "Para duplicar la dosis y aclarar la imagen",
        "option:rtg-2026:m12:aula-05:c2:d": "Para medir columna y fémur al mismo tiempo"
      },
      "feedback": {
        "correct": "Hueso y tejido blando absorben las dos energías de forma distinta, lo que permite restar el aporte del tejido blando.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m12:aula-06:c1": {
      "prompt": "Lia describe: piernas sobre un bloque, sin metal en la región y el mismo equipo que el año pasado. ¿A qué examen corresponden estas verificaciones?",
      "options": {
        "option:rtg-2026:m12:aula-06:c1:a": "Mamografía en proyección CC",
        "option:rtg-2026:m12:aula-06:c1:b": "Mamografía en proyección mediolateral oblicua (MLO)",
        "option:rtg-2026:m12:aula-06:c1:c": "DXA de columna lumbar",
        "option:rtg-2026:m12:aula-06:c1:d": "DXA de antebrazo"
      },
      "feedback": {
        "correct": "El bloque bajo las piernas, la ausencia de metal y el mismo equipo respaldan una medición comparable de la columna lumbar.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m12:aula-06:c2": {
      "prompt": "La CC izquierda de la Sra. Elza dejó fuera el tejido lateral y hoy no tolera más compresión. ¿Qué informas al equipo?",
      "options": {
        "option:rtg-2026:m12:aula-06:c2:a": "Qué criterio faltó, por qué y qué intentaste",
        "option:rtg-2026:m12:aula-06:c2:b": "Enviar solo la imagen sin ninguna explicación",
        "option:rtg-2026:m12:aula-06:c2:c": "Sugerir cambiar a otro tipo de examen",
        "option:rtg-2026:m12:aula-06:c2:d": "Contarles qué crees que muestra la imagen"
      },
      "feedback": {
        "correct": "Con esos tres datos, el equipo puede decidir si reprogramar, tomar imágenes adicionales o continuar con lo obtenido.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m12:aula-01": {
      "hook": "Completa la frase: la compresión debe ser firme y también...",
      "guided": {
        "prompt": "Antes de comprimir, ¿qué acuerdas con la persona para mantener la compresión dentro de lo tolerable?",
        "options": {
          "option:rtg-2026:m12:aula-01:rg:a": "Que guarde silencio hasta que termine el examen",
          "option:rtg-2026:m12:aula-01:rg:b": "Que ella misma suelte la paleta de compresión si le duele",
          "option:rtg-2026:m12:aula-01:rg:c": "Que avise si siente dolor para que tú ajustes",
          "option:rtg-2026:m12:aula-01:rg:d": "Que contenga el aire durante todo el posicionamiento"
        },
        "feedback": {
          "correct": "Con una señal acordada, aumentas la compresión de forma gradual y te detienes en un nivel tolerable.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En una práctica con un modelo anatómico de mama te preguntan qué estructuras llevan la leche hasta el pezón. ¿Qué señalas?",
        "options": {
          "option:rtg-2026:m12:aula-01:rt:a": "Los ligamentos que sujetan la mama al tórax",
          "option:rtg-2026:m12:aula-01:rt:b": "Los conductos, tubos que salen de los lóbulos",
          "option:rtg-2026:m12:aula-01:rt:c": "La grasa que da volumen y forma a la mama",
          "option:rtg-2026:m12:aula-01:rt:d": "El músculo pectoral ubicado detrás de la mama"
        },
        "feedback": {
          "correct": "Los conductos conectan los lóbulos y lobulillos con el pezón y transportan la leche producida en la glándula.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m12:aula-02": {
      "hook": "Completa la frase: la rejilla va antes del detector para bloquear la radiación...",
      "guided": {
        "prompt": "En el recorrido del haz hacia el detector, ¿qué hace la rejilla antidifusora?",
        "options": {
          "option:rtg-2026:m12:aula-02:rg:a": "Bloquea la radiación dispersa",
          "option:rtg-2026:m12:aula-02:rg:b": "Comprime la mama desde abajo",
          "option:rtg-2026:m12:aula-02:rg:c": "Produce el haz de rayos X para la exposición",
          "option:rtg-2026:m12:aula-02:rg:d": "Selecciona la técnica de exposición del examen"
        },
        "feedback": {
          "correct": "La rejilla deja pasar el haz directo y absorbe gran parte de la radiación dispersada en la mama.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Usas una prensa para secar una hoja gruesa y desigual entre dos tablas. ¿Qué hace la prensa que se parece a la paleta de compresión del mamógrafo?",
        "options": {
          "option:rtg-2026:m12:aula-02:rt:a": "Calienta la hoja para que se seque mucho más rápido",
          "option:rtg-2026:m12:aula-02:rt:b": "Recorta las zonas más gruesas de la hoja",
          "option:rtg-2026:m12:aula-02:rt:c": "Cambia el color de la hoja para mejorar el contraste",
          "option:rtg-2026:m12:aula-02:rt:d": "Uniformiza el espesor y mantiene todo inmóvil"
        },
        "feedback": {
          "correct": "Eso hace la paleta con la mama: vuelve el espesor más uniforme y evita el movimiento durante la exposición.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m12:aula-03": {
      "hook": "Completa la frase: en la MLO, el músculo pectoral debe llegar al menos hasta la altura del...",
      "guided": {
        "prompt": "Una descripción de MLO indica que el pectoral llega a la altura del pezón y el pliegue inframamario es visible. ¿Cumple esos dos criterios?",
        "options": {
          "option:rtg-2026:m12:aula-03:rg:a": "Solo faltó cumplir el criterio del pectoral",
          "option:rtg-2026:m12:aula-03:rg:b": "La proyección cumple ambos criterios",
          "option:rtg-2026:m12:aula-03:rg:c": "Solo faltó cumplir el criterio del pliegue inframamario",
          "option:rtg-2026:m12:aula-03:rg:d": "La proyección no cumple ninguno de los dos"
        },
        "feedback": {
          "correct": "El pectoral alcanza la altura del pezón y el pliegue inframamario está incluido. Ambos criterios se cumplen.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un colega de otro servicio te describirá una MLO izquierda para que la verifiques. Antes de escuchar, ¿qué referencias buscas?",
        "options": {
          "option:rtg-2026:m12:aula-03:rt:a": "Pectoral, axila, pliegue inframamario y pezón",
          "option:rtg-2026:m12:aula-03:rt:b": "Clavícula, hombro, codo, muñeca y dedos",
          "option:rtg-2026:m12:aula-03:rt:c": "Solo el pezón, porque representa todo lo demás",
          "option:rtg-2026:m12:aula-03:rt:d": "Corazón, pulmones, costillas y esternón"
        },
        "feedback": {
          "correct": "Esas son las referencias de la MLO enseñadas aquí. Usa la lista para verificar cada una.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m12:aula-04": {
      "hook": "Completa la frase: repetir una imagen significa una nueva...",
      "guided": {
        "prompt": "¿Por qué repetir una mamografía es una decisión del equipo?",
        "options": {
          "option:rtg-2026:m12:aula-04:rg:a": "Porque el equipo impide realizar repeticiones",
          "option:rtg-2026:m12:aula-04:rg:b": "Porque la paciente paga por cada imagen",
          "option:rtg-2026:m12:aula-04:rg:c": "Porque la primera imagen se borra automáticamente",
          "option:rtg-2026:m12:aula-04:rg:d": "Porque repetir implica una nueva exposición"
        },
        "feedback": {
          "correct": "Cada repetición entrega más radiación y, en mamografía, otra compresión. Requiere motivo claro y decisión del equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Una fotografía sale con manchas y la lente tiene huellas de dedos. ¿Qué causa similar verificas primero ante puntos inesperados en una mamografía?",
        "options": {
          "option:rtg-2026:m12:aula-04:rt:a": "Una enfermedad mamaria que debes contar a la paciente",
          "option:rtg-2026:m12:aula-04:rt:b": "Un problema en el monitor de la sala de espera",
          "option:rtg-2026:m12:aula-04:rt:c": "Residuos en la piel, como desodorante o talco",
          "option:rtg-2026:m12:aula-04:rt:d": "Un error de ortografía en el nombre de la solicitud"
        },
        "feedback": {
          "correct": "Como una marca en la lente, un residuo en la piel puede aparecer en la imagen. Si eso no lo explica, descríbelo y pide apoyo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m12:aula-05": {
      "hook": "Completa la frase: idealmente, una DXA de seguimiento se realiza en el mismo...",
      "guided": {
        "prompt": "¿Qué hace más comparables dos estudios de DXA de una misma persona?",
        "options": {
          "option:rtg-2026:m12:aula-05:rg:a": "El mismo equipo y el mismo posicionamiento",
          "option:rtg-2026:m12:aula-05:rg:b": "La misma hora del día y la misma ropa",
          "option:rtg-2026:m12:aula-05:rg:c": "El mismo profesional y la misma sala de espera",
          "option:rtg-2026:m12:aula-05:rg:d": "La misma dosis de calcio el día anterior"
        },
        "feedback": {
          "correct": "Con el mismo equipo y el mismo posicionamiento, las diferencias en los valores reflejan mejor los cambios en el hueso.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Pesas la misma maleta en dos básculas distintas y obtienes valores diferentes. ¿Qué práctica de la DXA aborda el mismo problema?",
        "options": {
          "option:rtg-2026:m12:aula-05:rt:a": "Apoyar ambas piernas en un bloque acolchado",
          "option:rtg-2026:m12:aula-05:rt:b": "Rotar el pie hacia adentro en el posicionador",
          "option:rtg-2026:m12:aula-05:rt:c": "Retirar el cinturón del paciente antes del examen",
          "option:rtg-2026:m12:aula-05:rt:d": "Usar el mismo equipo en los exámenes de seguimiento"
        },
        "feedback": {
          "correct": "Dos instrumentos pueden dar valores distintos para un mismo objeto. Mantener el mismo equipo hace más fiable la comparación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m12:aula-06": {
      "hook": "Completa la frase: la mamografía busca mostrar todo el tejido; la DXA busca medir siempre de la misma...",
      "guided": {
        "prompt": "¿Cuál de estas verificaciones pertenece a la DXA?",
        "options": {
          "option:rtg-2026:m12:aula-06:rg:a": "El pliegue inframamario se incluye completo en la imagen",
          "option:rtg-2026:m12:aula-06:rg:b": "El posicionamiento coincide con el examen previo",
          "option:rtg-2026:m12:aula-06:rg:c": "El pezón aparece de perfil en ambas proyecciones",
          "option:rtg-2026:m12:aula-06:rg:d": "La grasa es visible detrás de la glándula"
        },
        "feedback": {
          "correct": "Repetir el mismo posicionamiento permite comparar las mediciones de DXA.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En una radiografía de tórax simulada, el paciente no puede ponerse de pie para la posición solicitada. Con lo practicado aquí, ¿qué informas al equipo?",
        "options": {
          "option:rtg-2026:m12:aula-06:rt:a": "Nada y eliges otra posición por tu cuenta",
          "option:rtg-2026:m12:aula-06:rt:b": "Que el paciente no colaboró con el examen",
          "option:rtg-2026:m12:aula-06:rt:c": "Qué no pudo hacerse, por qué y qué intentaste",
          "option:rtg-2026:m12:aula-06:rt:d": "Qué crees que va a mostrar la imagen"
        },
        "feedback": {
          "correct": "Informa el criterio, el motivo y lo intentado en cualquier modalidad. El equipo decide cómo continuar.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
