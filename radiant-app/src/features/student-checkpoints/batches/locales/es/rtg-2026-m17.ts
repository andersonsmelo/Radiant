// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M17_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m17",
  "unitId": "unit:rtg-2026:m17",
  "contentVersion": "rtg-2026-m17-v1",
  "locale": "es",
  "materialSha256": "91353233123adb96cea2076dcd30a971ab24842449ad75aaaf38e48c57359e19",
  "presentation": {
    "title": "Seguridad del paciente en la sala de imagen",
    "description": "Lleva la seguridad a la sala de imagen: fallas de identificación, caídas y transferencias, limpieza entre pacientes y señales de alerta, siempre reconociendo, haciendo una pausa y llamando al equipo.",
    "unitTitle": "Seguridad del paciente en la sala de imagen",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Seguridad del paciente en la sala de imagen."
    }
  },
  "activities": {
    "activity:rtg-2026:m17:aula-01": {
      "step:rtg-2026:m17:aula-01:abertura": {
        "kind": "presentation",
        "title": "Cuando falla la identificación",
        "body": "Hoy aprenderás a hacer una pausa y llamar al equipo cuando la verificación de identidad no coincide o el paciente no puede responder.",
        "dialogue": {
          "setting": "Sala simulada de TC",
          "lines": [
            {
              "text": "El Sr. Jorge llegó en camilla, muy somnoliento. Su pulsera coincide con la solicitud, pero solo murmura cuando lo llamo."
            },
            {
              "text": "Entonces ya sabemos quién es, ¿verdad? El nombre en la pulsera es el mismo que figura en la solicitud."
            },
            {
              "text": "Cuando la persona no puede responder, ¿qué parte de la verificación de identidad falta?"
            }
          ]
        }
      },
      "step:rtg-2026:m17:aula-01:conceito": {
        "kind": "presentation",
        "title": "Cuando el paciente no puede confirmar",
        "body": "La verificación de rutina pide al paciente que diga su nombre completo y fecha de nacimiento para compararlos con la pulsera. Esa verificación depende de su respuesta. Si la persona está somnolienta, no responde o no lleva pulsera, la verificación está incompleta. Un cartel con el nombre sobre la cama no la reemplaza, porque puede estar equivocado. El servicio define cómo verificar la identidad en esos casos: haz una pausa, describe lo que falta y llama al equipo. La identidad se verifica antes de cada procedimiento, no solo en recepción.",
        "keyPoints": [
          "Sin respuesta del paciente o sin pulsera, la verificación está incompleta.",
          "El servicio define cómo verificar a un paciente que no puede responder."
        ]
      },
      "interaction:rtg-2026:m17:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la recepción simulada esperan juntas dos pacientes de apellido Lima. ¿Qué verificación permite distinguirlas?",
        "help": "Piensa en los identificadores que solo esa persona puede dar sobre sí misma.",
        "feedback": {
          "correct": "Ambos identificadores, comparados con la pulsera de cada una, permiten distinguir a las dos pacientes.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la recepción simulada esperan juntas dos pacientes de apellido Lima. ¿Qué verificación permite distinguirlas?",
        "options": {
          "option:rtg-2026:m17:aula-01:i1:a": {
            "label": "Llamar \"Sra. Lima\" y ver quién se pone de pie primero",
            "explanation": "Quien se ponga de pie primero podría ser la otra Sra. Lima: llamar solo por el apellido no las diferencia."
          },
          "option:rtg-2026:m17:aula-01:i1:b": {
            "label": "Pedir nombre completo y fecha de nacimiento, y cotejar la pulsera",
            "explanation": "Ambos identificadores, comparados con la pulsera de cada una, permiten distinguir a las dos pacientes."
          },
          "option:rtg-2026:m17:aula-01:i1:c": {
            "label": "Llamar a quien llegó antes, ya que la fila sigue un orden",
            "explanation": "El orden de llegada no verifica la identidad: la comprobación se basa en los identificadores de la persona."
          },
          "option:rtg-2026:m17:aula-01:i1:d": {
            "label": "Pedir a una paciente que confirme el apellido de la otra",
            "explanation": "Un paciente no confirma la identidad de otro: cada persona debe verificarse con sus propios datos."
          }
        }
      },
      "interaction:rtg-2026:m17:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Etiqueta las cuatro fuentes usadas en la verificación de identidad tocando cada rótulo y su lugar en la escena.",
        "help": "Empieza por lo que está sujeto directamente al paciente.",
        "feedback": {
          "correct": "Así es: se cotejan pulsera, solicitud, pantalla y respuesta verbal del paciente, y el cartel sobre la cama queda fuera.",
          "incorrect": "Algún rótulo está en el lugar equivocado: vuelve a intentarlo pensando qué aporta cada fuente sobre la persona."
        },
        "prompt": "Etiqueta las cuatro fuentes usadas en la verificación de identidad tocando cada rótulo y su lugar en la escena.",
        "points": {
          "point:rtg-2026:m17:aula-01:i2:1": "la banda azul corta en el brazo de quien está acostado",
          "point:rtg-2026:m17:aula-01:i2:2": "una hoja con líneas en manos de quien está de pie",
          "point:rtg-2026:m17:aula-01:i2:3": "arriba a la derecha, el monitor azul sobre un soporte",
          "point:rtg-2026:m17:aula-01:i2:4": "a la izquierda, la cabeza redonda apoyada en la camilla"
        },
        "labels": {
          "label:rtg-2026:m17:aula-01:i2:4": "Respuesta verbal",
          "label:rtg-2026:m17:aula-01:i2:1": "Pulsera de identificación",
          "label:rtg-2026:m17:aula-01:i2:2": "Solicitud impresa",
          "label:rtg-2026:m17:aula-01:i2:3": "Registro en pantalla",
          "label:rtg-2026:m17:aula-01:i2:5": "Cartel sobre la cama"
        }
      },
      "interaction:rtg-2026:m17:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda está contigo en la sala. Ayúdala a decidir qué hacer con el Sr. Jorge, que llegó somnoliento y no responde a su nombre.",
        "help": "Piensa en quién define cómo verificar la identidad cuando el paciente no responde.",
        "feedback": {
          "correct": "Bien hecho: sin la respuesta del paciente, haces una pausa y dejas que el equipo verifique la identidad según el protocolo.",
          "incorrect": "Revisa cada turno: cuando la verificación está incompleta, la palabra de terceros no la sustituye y se llama al equipo."
        },
        "prompt": "Duda está contigo en la sala. Ayúdala a decidir qué hacer con el Sr. Jorge, que llegó somnoliento y no responde a su nombre.",
        "turns": {
          "turn:rtg-2026:m17:aula-01:i3:1": {
            "line": "El Sr. Jorge está somnoliento y solo murmura. Su pulsera coincide con la hoja. ¿Puedo iniciar el examen?",
            "options": {
              "option:rtg-2026:m17:aula-01:i3:1a": {
                "label": "Sigue adelante, la pulsera y la solicitud ya nos dicen quién es.",
                "reply": "De acuerdo, lo pasaré a la mesa ahora."
              },
              "option:rtg-2026:m17:aula-01:i3:1b": {
                "label": "Sigue adelante, siempre que murmure algo cuando lo llamas por su nombre.",
                "reply": "Lo llamaré por su nombre para ver si murmura."
              },
              "option:rtg-2026:m17:aula-01:i3:1c": {
                "label": "Todavía no: falta su respuesta, así que pidamos apoyo al equipo.",
                "reply": "Entendido, avisaré al equipo y esperaré indicaciones."
              }
            }
          },
          "turn:rtg-2026:m17:aula-01:i3:2": {
            "line": "Su acompañante dice: \"Sí, es Jorge, hagan el examen\". ¿Qué le respondemos?",
            "options": {
              "option:rtg-2026:m17:aula-01:i3:2a": {
                "label": "Agradecerle y explicarle que el equipo verifica la identidad.",
                "reply": "Claro, entonces esperaremos al equipo."
              },
              "option:rtg-2026:m17:aula-01:i3:2b": {
                "label": "Aceptar su palabra y empezar, ya que conoce muy bien al paciente.",
                "reply": "Empecemos el examen ahora mismo, entonces."
              },
              "option:rtg-2026:m17:aula-01:i3:2c": {
                "label": "Pedirle que escriba su nombre en la hoja de la solicitud y la firme.",
                "reply": "Buscaré un bolígrafo para que lo anote."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m17:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada situación de llegada en el grupo que corresponde.",
        "help": "Fíjate en si el paciente responde y si la pulsera está presente y coincide.",
        "feedback": {
          "correct": "Separaste las verificaciones completas de las situaciones que exigen avisar al equipo.",
          "incorrect": "Pregúntate en cada caso: ¿se completan ambos lados de la verificación, o falta algo o no coincide?"
        },
        "prompt": "Clasifica cada situación de llegada en el grupo que corresponde.",
        "categories": {
          "group:rtg-2026:m17:aula-01:i4:a": "Verificar y continuar",
          "group:rtg-2026:m17:aula-01:i4:b": "Pausar y avisar al equipo"
        },
        "items": {
          "item:rtg-2026:m17:aula-01:i4:5": "El apellido en la pulsera difiere de la solicitud",
          "item:rtg-2026:m17:aula-01:i4:4": "La muñeca del paciente no tiene pulsera colocada",
          "item:rtg-2026:m17:aula-01:i4:2": "Paciente ya verificado en recepción, listo para iniciar",
          "item:rtg-2026:m17:aula-01:i4:1": "Paciente dice nombre y fecha que coinciden con la pulsera",
          "item:rtg-2026:m17:aula-01:i4:3": "Paciente somnoliento que no logra responder preguntas"
        }
      },
      "interaction:rtg-2026:m17:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Una paciente dormida llega en camilla a una RM simulada. Decide si cada afirmación sobre su identificación es verdadera o falsa.",
        "help": "Pregúntate si cada frase completa la verificación o solo parece hacerlo.",
        "feedback": {
          "correct": "Trataste la verificación incompleta como motivo para hacer una pausa y no para suponer.",
          "incorrect": "Relee el concepto: la verificación solo se completa con el paciente y la pulsera juntos, y las dudas pasan al equipo."
        },
        "prompt": "Una paciente dormida llega en camilla a una RM simulada. Decide si cada afirmación sobre su identificación es verdadera o falsa.",
        "statements": {
          "statement:rtg-2026:m17:aula-01:i5:1": {
            "text": "Cotejar la pulsera con la solicitud completa la verificación aunque ella no responda.",
            "explanation": "Falta la parte que depende de la paciente: sin su respuesta, describe lo que falta y llama al equipo."
          },
          "statement:rtg-2026:m17:aula-01:i5:2": {
            "text": "Cuando la paciente no puede responder, describe lo que falta y llama al equipo.",
            "explanation": "Describir qué falta y pedir apoyo es la conducta adecuada ante una verificación incompleta."
          },
          "statement:rtg-2026:m17:aula-01:i5:3": {
            "text": "La tarjeta con el nombre sujeta a la camilla prueba quién está acostada allí.",
            "explanation": "Una tarjeta en la camilla o cama puede estar equivocada: nunca sustituye verificar paciente y pulsera."
          },
          "statement:rtg-2026:m17:aula-01:i5:4": {
            "text": "Aunque ya se haya verificado antes, se vuelve a confirmar antes del procedimiento.",
            "explanation": "La identidad se confirma antes de cada procedimiento, no solo en el ingreso inicial."
          }
        }
      },
      "step:rtg-2026:m17:aula-01:fecho": {
        "kind": "presentation",
        "title": "Reconoces cuándo falla una verificación",
        "body": "Ahora identificas cuándo un paciente no puede responder o carece de pulsera, sabes que carteles y acompañantes no sustituyen la verificación y llamas al equipo en lugar de suponer.",
        "dialogue": {
          "lines": [
            {
              "text": "Hacer una pausa para verificar toma un minuto. Suponer puede costar mucho más."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m17:aula-02": {
      "step:rtg-2026:m17:aula-02:abertura": {
        "kind": "presentation",
        "title": "Antes de que alguien caiga",
        "body": "Hoy aprenderás a detectar riesgos de caída en la sala de imagen y corregir lo que corresponde a tu papel antes de mover al paciente.",
        "dialogue": {
          "setting": "Sala de imagen, antes de una transferencia",
          "lines": [
            {
              "text": "La Sra. Marta va a pasar de la camilla a la mesa. Estaba por pedirle que se levantara."
            },
            {
              "text": "Un momento. Revisa la sala antes de mirarla a ella. ¿Qué está desbloqueado, resbaloso o tenso?"
            },
            {
              "text": "Una caída casi siempre empieza antes de que alguien se mueva. ¿Dónde están las señales?"
            }
          ]
        }
      },
      "step:rtg-2026:m17:aula-02:conceito": {
        "kind": "presentation",
        "title": "Revisa la sala antes de mover",
        "body": "Las caídas hospitalarias ocurren cuando factores del paciente se combinan con riesgos de la sala. Los riesgos del entorno incluyen desorden, tubos o líquidos en el suelo, equipos que requieren reparación y ruedas sin freno. Antes de mover a un paciente, revisa la sala y corrige lo que corresponde a tu papel: bloquea las ruedas y retira obstáculos. Las líneas de infusión, sondas y drenajes deben permanecer seguros para no traccionarse: si una línea está tensa, llama al equipo. En la escena de esta lección, una rueda bloqueada tiene el bloque de freno bajado.",
        "keyPoints": [
          "Corrige los riesgos del entorno antes de cualquier movimiento.",
          "Las líneas de infusión, sondas y drenajes corresponden al equipo."
        ]
      },
      "interaction:rtg-2026:m17:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: La Sra. Marta llega a la sala desde otro servicio. ¿Qué verificación de la lección anterior sigue vigente antes de cualquier procedimiento?",
        "help": "Recuerda qué datos comparas y con quién.",
        "feedback": {
          "correct": "Dos identificadores verbales cotejados con la pulsera es la verificación que se repite antes de cada procedimiento.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "La Sra. Marta llega a la sala desde otro servicio. ¿Qué verificación de la lección anterior sigue vigente antes de cualquier procedimiento?",
        "options": {
          "option:rtg-2026:m17:aula-02:i1:a": {
            "label": "Comprobar el nombre impreso en el cartel sobre su cama",
            "explanation": "Un cartel sobre la cama puede estar equivocado, así que no cuenta como verificación."
          },
          "option:rtg-2026:m17:aula-02:i1:b": {
            "label": "Cotejar nombre y fecha de nacimiento dichos por ella con su pulsera",
            "explanation": "Dos identificadores verbales cotejados con la pulsera es la verificación que se repite antes de cada procedimiento."
          },
          "option:rtg-2026:m17:aula-02:i1:c": {
            "label": "Confiar en la verificación hecha en recepción y continuar",
            "explanation": "La regla es verificar antes de cada procedimiento: el registro en recepción no basta."
          },
          "option:rtg-2026:m17:aula-02:i1:d": {
            "label": "Pedir a su acompañante que diga su nombre y seguir",
            "explanation": "La palabra de un acompañante no sustituye verificar al paciente y la pulsera."
          }
        }
      },
      "interaction:rtg-2026:m17:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada hallazgo en la sala: algo que corriges tú ahora o algo que requiere al equipo.",
        "help": "Todo lo conectado al cuerpo del paciente queda fuera de tus ajustes.",
        "feedback": {
          "correct": "Separaste los riesgos del entorno que puedes resolver de las líneas y drenajes conectados al paciente.",
          "incorrect": "Pregúntate sobre cada elemento: ¿pertenece al entorno que puedes corregir o está conectado al paciente?"
        },
        "prompt": "Clasifica cada hallazgo en la sala: algo que corriges tú ahora o algo que requiere al equipo.",
        "categories": {
          "group:rtg-2026:m17:aula-02:i2:a": "Lo corrijo yo",
          "group:rtg-2026:m17:aula-02:i2:b": "Llamo al equipo"
        },
        "items": {
          "item:rtg-2026:m17:aula-02:i2:3": "Líquido derramado en el suelo junto a la mesa",
          "item:rtg-2026:m17:aula-02:i2:5": "Bolsa de drenaje en el suelo, aún conectada",
          "item:rtg-2026:m17:aula-02:i2:1": "Rueda de la camilla sin freno junto a la mesa",
          "item:rtg-2026:m17:aula-02:i2:2": "Silla colocada entre la camilla y la mesa",
          "item:rtg-2026:m17:aula-02:i2:4": "Drenaje quirúrgico sujeto a la barandilla lateral"
        }
      },
      "interaction:rtg-2026:m17:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la frase usando las palabras del banco.",
        "help": "Una parte es tu revisión de la sala y la otra pertenece a quienes cuidan las líneas clínicas.",
        "feedback": {
          "correct": "Exacto: bloquear las ruedas es tu tarea y atender la línea de infusión corresponde al equipo.",
          "incorrect": "Piensa qué mantiene firme la camilla y quién gestiona las líneas conectadas al paciente."
        },
        "prompt": "Completa la frase usando las palabras del banco.",
        "segments": [
          "Las ruedas de la camilla quedan ",
          ", y una línea de infusión tensa exige llamar al ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m17:aula-02:i3:1": "bloqueadas",
          "token:rtg-2026:m17:aula-02:i3:4": "paciente",
          "token:rtg-2026:m17:aula-02:i3:3": "desbloqueadas",
          "token:rtg-2026:m17:aula-02:i3:5": "entorno",
          "token:rtg-2026:m17:aula-02:i3:2": "equipo"
        }
      },
      "interaction:rtg-2026:m17:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Encuentra los riesgos: La camilla está junto a la mesa. Toca cada riesgo que podría causar una caída o traccionar una línea.",
        "help": "Busca qué puede rodar al apoyar peso y qué podría traccionarse del brazo de la paciente.",
        "feedback": {
          "correct": "Detectaste ambos riesgos y dejaste sin marcar los elementos seguros.",
          "incorrect": "Vuelve a observar la escena: faltó marcar un riesgo o seleccionaste un elemento seguro."
        },
        "prompt": "La camilla está junto a la mesa. Toca cada riesgo que podría causar una caída o traccionar una línea.",
        "regions": {
          "region:rtg-2026:m17:aula-02:i4:1": {
            "label": "Rueda con el bloque azul bajado",
            "explanation": "Con el bloque bajado, esta rueda está bloqueada: la camilla no se desplazará al cargar peso."
          },
          "region:rtg-2026:m17:aula-02:i4:2": {
            "label": "Rueda con el bloque azul levantado",
            "explanation": "Con el bloque levantado, esta rueda está libre: la camilla puede deslizarse cuando la paciente se apoye."
          },
          "region:rtg-2026:m17:aula-02:i4:3": {
            "label": "Tabla apoyada en el pedestal",
            "explanation": "Apoyada contra el pedestal y fuera del paso, la tabla no estorba: solo se usa si el método del servicio la requiere."
          },
          "region:rtg-2026:m17:aula-02:i4:4": {
            "label": "Línea de infusión tensa hacia el brazo",
            "explanation": "Una línea de infusión tensa puede desprender el acceso venoso al moverse: avisa al equipo sin tocarla."
          }
        }
      },
      "interaction:rtg-2026:m17:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: El Sr. Jorge está en una camilla, listo para pasar a la mesa de TC. Selecciona todas las acciones dentro de tu papel antes de moverlo.",
        "help": "Separa lo que pertenece a la sala de lo que está conectado al paciente.",
        "feedback": {
          "correct": "Elegiste las revisiones del entorno dentro de tu papel y dejaste la vía intravenosa y el traslado al equipo.",
          "incorrect": "Relee el concepto: tú preparas la sala, mientras las líneas del paciente y la transferencia corresponden al equipo."
        },
        "prompt": "El Sr. Jorge está en una camilla, listo para pasar a la mesa de TC. Selecciona todas las acciones dentro de tu papel antes de moverlo.",
        "options": {
          "option:rtg-2026:m17:aula-02:i5:a": {
            "label": "Pedirle que se ponga de pie solo para ahorrar tiempo",
            "explanation": "Pedirle que se levante solo aumenta el riesgo de caída: el movimiento solo empieza con el equipo."
          },
          "option:rtg-2026:m17:aula-02:i5:b": {
            "label": "Desconectar la vía intravenosa de su brazo para facilitar el paso",
            "explanation": "Desconectar un acceso venoso está fuera del papel del estudiante: el equipo maneja la línea."
          },
          "option:rtg-2026:m17:aula-02:i5:c": {
            "label": "Bloquear las ruedas de la camilla antes de apoyar peso",
            "explanation": "Las ruedas bloqueadas mantienen firme la camilla cuando él traslada su peso."
          },
          "option:rtg-2026:m17:aula-02:i5:d": {
            "label": "Comenzar la transferencia antes de que llegue el resto del equipo",
            "explanation": "La transferencia solo inicia con el equipo presente: moverlo solo deja al paciente sin soporte."
          },
          "option:rtg-2026:m17:aula-02:i5:e": {
            "label": "Retirar cualquier obstáculo del suelo en el recorrido",
            "explanation": "Despejar el suelo y eliminar riesgos de tropiezo forma parte de tu revisión de seguridad."
          },
          "option:rtg-2026:m17:aula-02:i5:f": {
            "label": "Avisar al equipo si la línea de infusión está tensa",
            "explanation": "Una línea tensa puede traccionar el acceso venoso, y corresponde al equipo ajustarla."
          }
        }
      },
      "step:rtg-2026:m17:aula-02:fecho": {
        "kind": "presentation",
        "title": "Revisas la sala antes de mover",
        "body": "Ahora detectas ruedas libres, obstáculos, líquidos en el suelo y líneas tensas, corriges lo que corresponde a tu papel y llamas al equipo ante cualquier riesgo conectado al paciente.",
        "dialogue": {
          "lines": [
            {
              "text": "La caída más fácil de evitar es la que la propia sala estaba a punto de provocar."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m17:aula-03": {
      "step:rtg-2026:m17:aula-03:abertura": {
        "kind": "presentation",
        "title": "Pasar de la camilla a la mesa",
        "body": "Hoy aprenderás a ordenar los pasos de una transferencia en equipo revisando ruedas, líneas y acceso venoso.",
        "dialogue": {
          "setting": "Sala de TC, momento de la transferencia",
          "lines": [
            {
              "text": "Hoy el equipo de transferencia lo forman tú, Caio y Duda. Yo solo observaré."
            },
            {
              "text": "La Sra. Marta tiene una vía intravenosa en el brazo y quiere ayudar a deslizarse. ¿Quién marca el conteo?"
            },
            {
              "text": "Antes de contar: ¿qué verifica cada persona y en qué orden?"
            }
          ]
        }
      },
      "step:rtg-2026:m17:aula-03:conceito": {
        "kind": "presentation",
        "title": "Transferir es trabajo en equipo",
        "body": "Pasar a un paciente de la camilla a la mesa es trabajo en equipo: el servicio define el método y el personal necesario. En este orden: explica qué ocurrirá y acuerda el conteo, bloquea las ruedas, verifica con el equipo que las líneas y sondas estén seguras y despejadas, desliza en conjunto y comprueba el confort del paciente. Cuando se usa, la tabla de transferencia cubre el espacio entre camilla y mesa.",
        "keyPoints": [
          "Nunca solo: el equipo realiza la transferencia en conjunto.",
          "Ruedas bloqueadas y líneas seguras antes del deslizamiento."
        ]
      },
      "interaction:rtg-2026:m17:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Según la lección anterior, ¿qué situación de la escena podría desprender el acceso venoso al moverse el paciente?",
        "help": "Recuerda qué riesgo de la escena anterior informaste al equipo.",
        "feedback": {
          "correct": "Una línea tensa puede desprender el acceso venoso; por eso el equipo la ajusta antes del movimiento.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Según la lección anterior, ¿qué situación de la escena podría desprender el acceso venoso al moverse el paciente?",
        "options": {
          "option:rtg-2026:m17:aula-03:i1:a": {
            "label": "Una rueda bloqueada de la camilla junto a la mesa",
            "explanation": "Una rueda bloqueada mantiene estable la camilla y no tira de la vía intravenosa."
          },
          "option:rtg-2026:m17:aula-03:i1:b": {
            "label": "Una línea de infusión tensa hacia el brazo del paciente",
            "explanation": "Una línea tensa puede desprender el acceso venoso; por eso el equipo la ajusta antes del movimiento."
          },
          "option:rtg-2026:m17:aula-03:i1:c": {
            "label": "Una tabla de transferencia guardada contra el pedestal",
            "explanation": "Una tabla guardada no está conectada al paciente ni afecta la vía intravenosa."
          },
          "option:rtg-2026:m17:aula-03:i1:d": {
            "label": "Una barandilla lateral bajada junto al paciente",
            "explanation": "La barandilla lateral no está conectada al acceso venoso de su brazo."
          }
        }
      },
      "interaction:rtg-2026:m17:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los pasos de la transferencia de camilla a mesa en la secuencia enseñada en esta lección.",
        "help": "El deslizamiento solo puede ocurrir cuando todo lo demás está listo.",
        "feedback": {
          "correct": "Acertaste el orden: explicar y acordar el conteo, bloquear ruedas, revisar líneas, deslizar juntos y comprobar el confort.",
          "incorrect": "Revisa la secuencia: el deslizamiento ocurre solo después de explicar, bloquear las ruedas y revisar las líneas."
        },
        "prompt": "Ordena los pasos de la transferencia de camilla a mesa en la secuencia enseñada en esta lección.",
        "items": {
          "item:rtg-2026:m17:aula-03:i2:4": "Deslizar al paciente en conjunto al conteo acordado",
          "item:rtg-2026:m17:aula-03:i2:5": "Acomodar al paciente en la mesa y verificar su confort",
          "item:rtg-2026:m17:aula-03:i2:2": "Bloquear las ruedas de la camilla",
          "item:rtg-2026:m17:aula-03:i2:1": "Explicar qué ocurrirá al paciente y acordar el conteo con el equipo",
          "item:rtg-2026:m17:aula-03:i2:3": "Verificar con el equipo que líneas y sondas estén seguras y despejadas"
        }
      },
      "interaction:rtg-2026:m17:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: El equipo está listo para deslizar. Toca la rueda de la camilla que aún no está bloqueada.",
        "help": "Compara la posición del bloque de freno en cada rueda.",
        "feedback": {
          "correct": "Buen ojo: el bloque de esa rueda está levantado, así que está libre y debe bloquearse antes de deslizar.",
          "incorrect": "Compara ambas ruedas: una tiene el bloque de freno bajado y la otra no."
        },
        "prompt": "El equipo está listo para deslizar. Toca la rueda de la camilla que aún no está bloqueada.",
        "regions": {
          "region:rtg-2026:m17:aula-03:i3:1": "Rueda bajo la cabecera de la camilla",
          "region:rtg-2026:m17:aula-03:i3:2": "Rueda en los pies de la camilla",
          "region:rtg-2026:m17:aula-03:i3:3": "Espacio entre camilla y mesa",
          "region:rtg-2026:m17:aula-03:i3:4": "Tabla de transferencia"
        }
      },
      "interaction:rtg-2026:m17:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces antes de deslizar?",
        "help": "¿Quién maneja la línea de infusión y qué se hace antes de iniciar el deslizamiento?",
        "feedback": {
          "correct": "Hacer una pausa y avisar permite al equipo ajustar la línea con seguridad antes de deslizar.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces antes de deslizar?",
        "context": "El equipo está listo y van a deslizar a la Sra. Marta hacia la mesa. Notas que su línea de infusión está tensa entre el soporte y su brazo. Nadie lo ha mencionado. Caio está del otro lado de la camilla.",
        "options": {
          "option:rtg-2026:m17:aula-03:i4:a": {
            "label": "Deslizar rápido antes de que la paciente note la línea tensa",
            "explanation": "Deslizar con una línea tensa puede desprender el acceso venoso, y seguir así no es seguro."
          },
          "option:rtg-2026:m17:aula-03:i4:b": {
            "label": "Desconectar la línea del brazo de la Sra. Marta para facilitarlo",
            "explanation": "Desconectar un acceso venoso está fuera del papel del estudiante: el equipo maneja la línea."
          },
          "option:rtg-2026:m17:aula-03:i4:c": {
            "label": "Pedir a la paciente que sostenga la línea con su mano libre",
            "explanation": "Pasar el problema a la paciente no quita la tensión ni elimina el riesgo."
          },
          "option:rtg-2026:m17:aula-03:i4:d": {
            "label": "Pedir una pausa y avisar al equipo sobre la línea tensa",
            "explanation": "Hacer una pausa y avisar permite al equipo ajustar la línea con seguridad antes de deslizar."
          }
        }
      },
      "interaction:rtg-2026:m17:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: La Sra. Marta está en la mesa y terminó el examen. Decide si cada afirmación sobre volver a la camilla es verdadera o falsa.",
        "help": "¿Las precauciones de la primera transferencia siguen aplicando al regreso?",
        "feedback": {
          "correct": "Mantuviste las mismas precauciones y el trabajo en equipo también al regreso.",
          "incorrect": "Relee el concepto: las reglas para pasar a la mesa aplican al volver, y nunca se transfiere en solitario."
        },
        "prompt": "La Sra. Marta está en la mesa y terminó el examen. Decide si cada afirmación sobre volver a la camilla es verdadera o falsa.",
        "statements": {
          "statement:rtg-2026:m17:aula-03:i5:1": {
            "text": "En la transferencia de regreso, las ruedas de la camilla deben bloquearse de nuevo.",
            "explanation": "La camilla también debe estar bloqueada al regreso, antes de trasladar cualquier peso."
          },
          "statement:rtg-2026:m17:aula-03:i5:2": {
            "text": "Como ya se trasladó una vez, al volver se omite explicar qué va a ocurrir.",
            "explanation": "Explicar antes de cada movimiento también aplica al regreso: el paciente debe saber qué viene."
          },
          "statement:rtg-2026:m17:aula-03:i5:3": {
            "text": "Si falta alguien en el equipo, el estudiante desliza solo para no retrasar el turno.",
            "explanation": "La transferencia siempre es en equipo: si falta personal, se espera y se pide apoyo."
          },
          "statement:rtg-2026:m17:aula-03:i5:4": {
            "text": "Si falta personal o material exigido por el método del servicio, la transferencia espera.",
            "explanation": "Esperar y solicitar apoyo evita maniobras improvisadas que pueden causar lesiones."
          }
        }
      },
      "step:rtg-2026:m17:aula-03:fecho": {
        "kind": "presentation",
        "title": "Conoces la secuencia de transferencia",
        "body": "Ahora ordenas una transferencia en equipo, bloqueas las ruedas, revisas las líneas junto al equipo antes de deslizar y pides una pausa si falta personal o material.",
        "dialogue": {
          "lines": [
            {
              "text": "La prisa no forma parte de ningún paso de una transferencia de paciente."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m17:aula-04": {
      "step:rtg-2026:m17:aula-04:abertura": {
        "kind": "presentation",
        "title": "Limpieza entre pacientes",
        "body": "Hoy aprenderás a identificar las superficies de la sala de imagen que debe cubrir la limpieza entre pacientes.",
        "dialogue": {
          "setting": "Sala de rayos X, entre dos pacientes",
          "lines": [
            {
              "text": "La paciente acaba de salir. Limpio la mesa y estamos listos, ¿verdad?"
            },
            {
              "text": "La mesa es solo un punto. Piensa en todo lo que tocaron sus manos o las tuyas."
            },
            {
              "text": "¿Qué puntos de la sala pasan de mano en mano entre un paciente y el siguiente?"
            }
          ]
        }
      },
      "step:rtg-2026:m17:aula-04:conceito": {
        "kind": "presentation",
        "title": "Limpiar lo que pasa de mano en mano",
        "body": "Entre un paciente y el siguiente, las superficies se limpian tras cada examen, no solo cuando hay suciedad visible. El apoyo para el mentón, el soporte de tórax, los marcadores de lado, el tubo de rayos X y el receptor de imagen pueden transmitir microorganismos al próximo paciente. Las manillas de las puertas y el teclado de la consola de control, que tocas después de posicionar, también entran en la rutina. El servicio define el desinfectante y el tiempo de contacto: sigue el protocolo, no el olor ni la prisa.",
        "keyPoints": [
          "Limpia entre todos los pacientes, no solo cuando ves suciedad.",
          "El servicio define el desinfectante y el tiempo de contacto."
        ]
      },
      "interaction:rtg-2026:m17:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: La tabla de transferencia tocó al paciente anterior durante el traslado. Antes de usarla con el siguiente, ¿qué necesita?",
        "help": "Piensa qué ocurre con cualquier superficie que toca un paciente.",
        "feedback": {
          "correct": "Toda superficie que tuvo contacto con un paciente se limpia entre pacientes según el protocolo del servicio.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "La tabla de transferencia tocó al paciente anterior durante el traslado. Antes de usarla con el siguiente, ¿qué necesita?",
        "options": {
          "option:rtg-2026:m17:aula-04:i1:a": {
            "label": "Nada, porque la tabla solo desliza y no hace contacto real",
            "explanation": "La tabla toca al paciente: toda superficie de contacto entra en la rutina de limpieza."
          },
          "option:rtg-2026:m17:aula-04:i1:b": {
            "label": "Limpieza como cualquier superficie de contacto, según protocolo",
            "explanation": "Toda superficie que tuvo contacto con un paciente se limpia entre pacientes según el protocolo del servicio."
          },
          "option:rtg-2026:m17:aula-04:i1:c": {
            "label": "Darla vuelta para que el próximo paciente use el otro lado",
            "explanation": "Dar vuelta la tabla no elimina nada: la limpieza es lo que corta la transmisión."
          },
          "option:rtg-2026:m17:aula-04:i1:d": {
            "label": "Esperar hasta el final del turno para limpiar todas las superficies",
            "explanation": "Esperar al final del turno traslada contaminación de un paciente al siguiente."
          }
        }
      },
      "interaction:rtg-2026:m17:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: El Sr. Jorge se hizo una radiografía de pie sujetándose con las manos y luego otra acostado. Toca las dos superficies que tocó directamente y deben limpiarse.",
        "help": "Sigue su recorrido en la sala: primero de pie y luego acostado.",
        "feedback": {
          "correct": "Exacto: el soporte del receptor vertical y la mesa de examen tuvieron contacto directo con el paciente y deben limpiarse.",
          "incorrect": "Busca dónde apoyó sus manos de pie y dónde descansó su cuerpo al acostarse."
        },
        "prompt": "El Sr. Jorge se hizo una radiografía de pie sujetándose con las manos y luego otra acostado. Toca las dos superficies que tocó directamente y deben limpiarse.",
        "regions": {
          "region:rtg-2026:m17:aula-04:i2:1": "Manilla de la puerta",
          "region:rtg-2026:m17:aula-04:i2:2": "Soporte del receptor vertical",
          "region:rtg-2026:m17:aula-04:i2:3": "Mesa de examen",
          "region:rtg-2026:m17:aula-04:i2:4": "Asa del tubo de rayos X",
          "region:rtg-2026:m17:aula-04:i2:5": "Teclado de la consola de control"
        }
      },
      "interaction:rtg-2026:m17:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada superficie según quién suele tocarla durante un examen.",
        "help": "Imagina dónde van las manos del paciente y las tuyas.",
        "feedback": {
          "correct": "Separaste las superficies de contacto directo del paciente de las superficies de alto contacto del operador.",
          "incorrect": "Pregúntate sobre cada superficie: ¿quién la toca durante el examen, el paciente o quien opera el equipo?"
        },
        "prompt": "Clasifica cada superficie según quién suele tocarla durante un examen.",
        "categories": {
          "group:rtg-2026:m17:aula-04:i3:a": "Tocada por el paciente",
          "group:rtg-2026:m17:aula-04:i3:b": "Tocada por quien opera"
        },
        "items": {
          "item:rtg-2026:m17:aula-04:i3:4": "Teclado de la consola de control",
          "item:rtg-2026:m17:aula-04:i3:2": "Barra de apoyo del receptor vertical",
          "item:rtg-2026:m17:aula-04:i3:1": "Mesa de examen",
          "item:rtg-2026:m17:aula-04:i3:3": "Apoyo para el mentón",
          "item:rtg-2026:m17:aula-04:i3:5": "Asa del tubo de rayos X"
        }
      },
      "interaction:rtg-2026:m17:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: Selecciona todas las acciones que forman parte de la limpieza de la sala entre un paciente y el siguiente.",
        "help": "Piensa qué aplica a todos los pacientes y quién define el producto de limpieza.",
        "feedback": {
          "correct": "Elegiste las superficies y el protocolo adecuados, descartando atajos y suposiciones.",
          "incorrect": "Relee el concepto: limpia entre todos los pacientes, cubre las superficies de contacto y respeta producto y tiempo de contacto."
        },
        "prompt": "Selecciona todas las acciones que forman parte de la limpieza de la sala entre un paciente y el siguiente.",
        "options": {
          "option:rtg-2026:m17:aula-04:i4:a": {
            "label": "Limpiar solo cuando haya suciedad o manchas visibles",
            "explanation": "La limpieza aplica entre todos los pacientes, y la contaminación no siempre es visible."
          },
          "option:rtg-2026:m17:aula-04:i4:b": {
            "label": "Limpiar la mesa y todo apoyo que haya tocado el paciente",
            "explanation": "Las superficies de contacto del paciente son el núcleo de la limpieza entre exámenes."
          },
          "option:rtg-2026:m17:aula-04:i4:c": {
            "label": "Elegir el limpiador que tenga el olor más fuerte",
            "explanation": "El desinfectante lo define el protocolo del servicio, nunca la intensidad del olor."
          },
          "option:rtg-2026:m17:aula-04:i4:d": {
            "label": "Incluir manillas de puertas y teclados tocados con las manos",
            "explanation": "Las manos transfieren microorganismos a esas superficies, por lo que entran en la rutina."
          },
          "option:rtg-2026:m17:aula-04:i4:e": {
            "label": "Omitir la limpieza si el paciente anterior parecía sano",
            "explanation": "La apariencia no revela qué transporta una superficie: la limpieza aplica a todos los pacientes."
          },
          "option:rtg-2026:m17:aula-04:i4:f": {
            "label": "Usar el desinfectante y el tiempo de contacto del protocolo",
            "explanation": "El servicio define tanto el producto como el tiempo de contacto, y tú sigues ese protocolo."
          }
        }
      },
      "interaction:rtg-2026:m17:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: En una sala de ecografía, un transductor se usó con varios pacientes. Decide si cada afirmación es verdadera o falsa.",
        "help": "El principio es el mismo que en la mesa: contacto, limpieza y protocolo.",
        "feedback": {
          "correct": "Aplicaste el principio de limpieza entre pacientes a otra modalidad de imagen.",
          "incorrect": "Relee el concepto: el contacto con el paciente exige limpieza entre exámenes según el protocolo del servicio."
        },
        "prompt": "En una sala de ecografía, un transductor se usó con varios pacientes. Decide si cada afirmación es verdadera o falsa.",
        "statements": {
          "statement:rtg-2026:m17:aula-04:i5:1": {
            "text": "El transductor pasa por limpieza y desinfección después de cada examen.",
            "explanation": "El transductor tiene contacto directo con el paciente, por lo que se limpia tras cada examen."
          },
          "statement:rtg-2026:m17:aula-04:i5:2": {
            "text": "Un frasco de gel ecográfico multipaciente no contamina porque el gel es limpio.",
            "explanation": "Los frascos de gel multipaciente pueden transmitir infecciones y también requieren control de infecciones."
          },
          "statement:rtg-2026:m17:aula-04:i5:3": {
            "text": "El servicio define el producto y el tiempo de contacto para el transductor.",
            "explanation": "Como en las demás superficies, el protocolo del servicio define el producto y el tiempo de contacto."
          }
        }
      },
      "step:rtg-2026:m17:aula-04:fecho": {
        "kind": "presentation",
        "title": "Sabes qué debe cubrir la limpieza",
        "body": "Ahora identificas las superficies de contacto, incluidas las que tocan tus manos, limpias entre todos los pacientes y respetas el desinfectante y el tiempo de contacto del servicio.",
        "dialogue": {
          "lines": [
            {
              "text": "Una sala verdaderamente limpia es aquella por la que el próximo paciente nunca tiene que preocuparse."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m17:aula-05": {
      "step:rtg-2026:m17:aula-05:abertura": {
        "kind": "presentation",
        "title": "Señales de alerta en la sala",
        "body": "Hoy aprenderás a reconocer una señal de alerta, detener el examen, pedir ayuda y ubicar cada recurso de emergencia en la sala.",
        "dialogue": {
          "setting": "Sala de control de TC",
          "lines": [
            {
              "text": "A mitad de la exploración, el Sr. Jorge dejó de responder por el intercomunicador."
            },
            {
              "text": "Desde la sala de control apenas se le ve el rostro. ¿Qué otras señales indican que algo cambió?"
            },
            {
              "text": "Y si necesitas ayuda ahora mismo, ¿sabes dónde está cada recurso?"
            }
          ]
        }
      },
      "step:rtg-2026:m17:aula-05:conceito": {
        "kind": "presentation",
        "title": "Reconocer, detenerse y llamar",
        "body": "Algunas señales exigen llamar al equipo de inmediato: pérdida súbita de conciencia o colapso, convulsión, falta de aire nueva, cambio repentino del color de la piel como palidez y sangrado sin control. Tú reconoces la señal, detienes el examen y llamas: no evalúas signos vitales ni aplicas tratamiento. En muchos servicios, cualquier persona presente puede activar al equipo usando el número visible. Conoce la sala antes de necesitarla: puerta de salida, botón de llamada, teléfono con números de emergencia, toma de oxígeno y carro de emergencias. El equipo opera el oxígeno y el carro.",
        "keyPoints": [
          "Ante cualquier señal de alerta: detenerse y pedir ayuda.",
          "Tú ubicas los recursos; el equipo los utiliza."
        ]
      },
      "interaction:rtg-2026:m17:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Acostada en la camilla, la Sra. Marta queda flácida de repente y no responde a su nombre. ¿Qué principio de esta unidad aplica ahora?",
        "help": "Recuerda qué hiciste cuando la verificación de identidad no coincidía.",
        "feedback": {
          "correct": "Detenerte, describir lo que viste y llamar al equipo es la conducta adecuada ante algo que excede tu papel.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Acostada en la camilla, la Sra. Marta queda flácida de repente y no responde a su nombre. ¿Qué principio de esta unidad aplica ahora?",
        "options": {
          "option:rtg-2026:m17:aula-05:i1:a": {
            "label": "Continuar el examen porque su pulsera ya coincidió",
            "explanation": "Una pulsera verificada no atiende un cambio agudo en su estado."
          },
          "option:rtg-2026:m17:aula-05:i1:b": {
            "label": "Detenerte, describir lo observado y llamar al equipo",
            "explanation": "Detenerte, describir lo que viste y llamar al equipo es la conducta adecuada ante algo que excede tu papel."
          },
          "option:rtg-2026:m17:aula-05:i1:c": {
            "label": "Sentar a la paciente para ver si se reanima",
            "explanation": "Mover a una paciente solo está fuera del papel del estudiante y puede aumentar el riesgo."
          },
          "option:rtg-2026:m17:aula-05:i1:d": {
            "label": "Esperar unos minutos en silencio para ver si se le pasa",
            "explanation": "Esperar sin llamar retrasa la ayuda que la paciente necesita."
          }
        }
      },
      "interaction:rtg-2026:m17:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Etiqueta los cinco recursos en la pared de la sala de imagen tocando cada rótulo y su ubicación.",
        "help": "Piensa para qué sirve cada recurso y cómo suele verse en la pared de una sala hospitalaria.",
        "feedback": {
          "correct": "Muy bien: sabes cómo pedir ayuda y dónde se encuentran los recursos de emergencia del equipo.",
          "incorrect": "Algún rótulo está mal ubicado: fíjate en el aspecto de cada elemento y para qué sirve."
        },
        "prompt": "Etiqueta los cinco recursos en la pared de la sala de imagen tocando cada rótulo y su ubicación.",
        "points": {
          "point:rtg-2026:m17:aula-05:i2:1": "a la izquierda, abertura alta con flecha amarilla arriba",
          "point:rtg-2026:m17:aula-05:i2:2": "en el suelo, cajonera con ruedas y equipo azul encima",
          "point:rtg-2026:m17:aula-05:i2:3": "en la pared, el panel cuadrado con un círculo verde",
          "point:rtg-2026:m17:aula-05:i2:4": "en lo alto, el disco amarillo con un cordón colgando",
          "point:rtg-2026:m17:aula-05:i2:5": "a la derecha, el aparato con teclado numérico en la pared"
        },
        "labels": {
          "label:rtg-2026:m17:aula-05:i2:4": "Botón de llamada",
          "label:rtg-2026:m17:aula-05:i2:2": "Carro de emergencias",
          "label:rtg-2026:m17:aula-05:i2:1": "Puerta de salida",
          "label:rtg-2026:m17:aula-05:i2:3": "Toma de oxígeno",
          "label:rtg-2026:m17:aula-05:i2:6": "Extintor",
          "label:rtg-2026:m17:aula-05:i2:5": "Teléfono"
        }
      },
      "interaction:rtg-2026:m17:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ronda rápida: Marca verdadero o falso en cada afirmación sobre las señales de alerta y pedir ayuda.",
        "help": "Lee cada afirmación con atención antes de responder.",
        "feedback": {
          "correct": "Separaste las señales que exigen llamado inmediato de las acciones fuera del papel del estudiante.",
          "incorrect": "Revisa las afirmaciones: cada nota explica qué activa un llamado y qué corresponde al equipo."
        },
        "prompt": "Marca verdadero o falso en cada afirmación sobre las señales de alerta y pedir ayuda.",
        "statements": {
          "statement:rtg-2026:m17:aula-05:i3:1": {
            "text": "Llamar por el número de emergencia visible no es exclusivo de los médicos.",
            "explanation": "Cuando el número de emergencia está visible para todos, cualquiera en la sala puede activar al equipo."
          },
          "statement:rtg-2026:m17:aula-05:i3:2": {
            "text": "Si un paciente parece desmayarse, espera unos minutos a ver si se pasa.",
            "explanation": "Esperar retrasa la atención: una señal de alerta exige llamar de inmediato."
          },
          "statement:rtg-2026:m17:aula-05:i3:3": {
            "text": "La pérdida súbita de conciencia es una señal que exige llamar al equipo.",
            "explanation": "La pérdida de conciencia es un motivo claro para detenerse y llamar al equipo."
          },
          "statement:rtg-2026:m17:aula-05:i3:4": {
            "text": "El estudiante utiliza el carro de emergencias para tratar al paciente.",
            "explanation": "El carro de emergencias corresponde al equipo: tú reconoces, te detienes y llamas sin tratar."
          },
          "statement:rtg-2026:m17:aula-05:i3:5": {
            "text": "Evalúas signos vitales por tu cuenta y decides si el examen continúa.",
            "explanation": "Medir signos vitales y decidir si continuar corresponde al equipo, no al estudiante."
          },
          "statement:rtg-2026:m17:aula-05:i3:6": {
            "text": "Un cambio súbito en el color de la piel es señal para avisar al equipo.",
            "explanation": "La palidez o cambio súbito de color es una señal de alerta que exige llamar."
          },
          "statement:rtg-2026:m17:aula-05:i3:7": {
            "text": "Un sangrado sin control es una señal de alerta que requiere al equipo.",
            "explanation": "Un sangrado que no cede está entre las señales que requieren llamado inmediato."
          },
          "statement:rtg-2026:m17:aula-05:i3:8": {
            "text": "La falta de aire nueva es una molestia menor que no requiere aviso.",
            "explanation": "La falta de aire nueva es una señal de alerta que exige llamar al equipo."
          }
        }
      },
      "interaction:rtg-2026:m17:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: En TC simulada, el Sr. Jorge queda flácido de repente y deja de responder al intercomunicador. Coordina los pasos con Caio en la consola.",
        "help": "¿Quién decide si el examen continúa y qué hechos concretos conoces realmente?",
        "feedback": {
          "correct": "Bien manejado: detuviste el estudio, llamaste al equipo e informaste lo observado sin dar un diagnóstico.",
          "incorrect": "Revisa cada turno: una señal de alerta exige detenerse y llamar, y el informe se limita a lo observado sin diagnosticar."
        },
        "prompt": "En TC simulada, el Sr. Jorge queda flácido de repente y deja de responder al intercomunicador. Coordina los pasos con Caio en la consola.",
        "turns": {
          "turn:rtg-2026:m17:aula-05:i4:1": {
            "line": "El Sr. Jorge quedó flácido y ya no responde. Solo faltan unos segundos de exploración. ¿Qué hacemos?",
            "options": {
              "option:rtg-2026:m17:aula-05:i4:1a": {
                "label": "Termino la serie, solo faltan unos segundos, y después lo reviso.",
                "reply": "Entonces esperaré aquí a tu lado hasta que termine la serie."
              },
              "option:rtg-2026:m17:aula-05:i4:1b": {
                "label": "Detengo el estudio ahora y llamamos al equipo.",
                "reply": "Lo detengo ahora. ¿Llamas a la línea de emergencias del servicio?"
              },
              "option:rtg-2026:m17:aula-05:i4:1c": {
                "label": "Entro y lo siento en la mesa para comprobar si reacciona.",
                "reply": "Entraré contigo para ayudarte a sentarlo."
              }
            }
          },
          "turn:rtg-2026:m17:aula-05:i4:2": {
            "line": "El equipo contestó. ¿Qué les informas?",
            "options": {
              "option:rtg-2026:m17:aula-05:i4:2a": {
                "label": "Que se desmayó porque se le bajó la presión arterial.",
                "reply": "Les transmitiré eso entonces."
              },
              "option:rtg-2026:m17:aula-05:i4:2b": {
                "label": "Que vamos a esperar a que se sienta mejor y volveremos a llamar.",
                "reply": "De acuerdo, cuelgo y esperamos."
              },
              "option:rtg-2026:m17:aula-05:i4:2c": {
                "label": "Lo que vi, cuándo comenzó y en qué sala estamos.",
                "reply": "Entendido, les diré que ocurrió recién en la sala dos."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m17:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: En otra sala, una paciente sentada en la mesa se pone pálida y dice que se va a desmayar. Selecciona todas las acciones dentro de tu papel.",
        "help": "Separa lo que ayuda al equipo a responder de lo que es una decisión clínica.",
        "feedback": {
          "correct": "Mantuviste el papel del estudiante: reconocer la señal, no dejar sola a la paciente y llamar al equipo.",
          "incorrect": "Relee el concepto: tú reconoces, te detienes y llamas, mientras la evaluación y decisiones clínicas quedan con el equipo."
        },
        "prompt": "En otra sala, una paciente sentada en la mesa se pone pálida y dice que se va a desmayar. Selecciona todas las acciones dentro de tu papel.",
        "options": {
          "option:rtg-2026:m17:aula-05:i5:a": {
            "label": "Darle un vaso de agua y esperar a que se le pase",
            "explanation": "Ofrecer agua queda fuera del papel del estudiante, y esperar retrasa la ayuda."
          },
          "option:rtg-2026:m17:aula-05:i5:b": {
            "label": "Llamar al equipo por el canal indicado del servicio",
            "explanation": "Llamar al equipo es la acción esencial cuando aparece una señal de alerta."
          },
          "option:rtg-2026:m17:aula-05:i5:c": {
            "label": "Continuar el examen si ella dice que se siente mejor",
            "explanation": "Solo el equipo clínico decide si el examen debe continuar."
          },
          "option:rtg-2026:m17:aula-05:i5:d": {
            "label": "Permanecer donde puedas verla y no dejarla sola",
            "explanation": "Mantener a la paciente a la vista hasta que llegue ayuda forma parte del cuidado seguro."
          },
          "option:rtg-2026:m17:aula-05:i5:e": {
            "label": "Tomarle la presión arterial y decidir si seguir",
            "explanation": "Medir signos vitales y decidir sobre el examen corresponde al equipo, no al estudiante."
          },
          "option:rtg-2026:m17:aula-05:i5:f": {
            "label": "Informar al equipo lo que viste y cuándo comenzó",
            "explanation": "Comunicar lo sucedido y la hora de inicio ayuda de inmediato al equipo que acude."
          }
        }
      },
      "step:rtg-2026:m17:aula-05:fecho": {
        "kind": "presentation",
        "title": "Sabes detenerte y llamar",
        "body": "Ahora reconoces señales de alerta, detienes el examen, pides ayuda por el canal del servicio, permaneces con el paciente y sabes dónde se ubican los recursos de emergencia.",
        "dialogue": {
          "lines": [
            {
              "text": "Saber dónde está cada recurso te ayuda a pedir la ayuda adecuada más rápido."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m17:aula-06": {
      "step:rtg-2026:m17:aula-06:abertura": {
        "kind": "presentation",
        "title": "Un turno seguro",
        "body": "Hoy integrarás verificación de identidad, transferencias, limpieza y señales de alerta en una sala de imagen nueva.",
        "dialogue": {
          "setting": "Turno simulado, sala de imagen nueva",
          "lines": [
            {
              "text": "Hoy esta sala es nueva para ustedes. Dejaré que el turno avance."
            },
            {
              "text": "El primer paciente llega en diez minutos. Revisen la sala antes de mirar la agenda."
            },
            {
              "text": "¿Qué pregunta de cada lección llevas contigo al entrar en la sala de imagen?"
            }
          ]
        }
      },
      "step:rtg-2026:m17:aula-06:conceito": {
        "kind": "presentation",
        "title": "Cinco hábitos, una actitud",
        "body": "Un turno seguro integra todo lo visto en esta unidad. Con la sala revisada y despejada en lo que te corresponde, llega el paciente: verificas su identidad, lo transfieres a la mesa en equipo y observas con atención cualquier señal de alerta. Entre un paciente y el siguiente, limpias las superficies de contacto según el protocolo del servicio. En cualquier momento, si algo no coincide o aparece una señal de alerta, la actitud es la misma: reconocer, detenerse y llamar. Las decisiones clínicas corresponden al equipo.",
        "keyPoints": [
          "Revisar la sala, verificar identidad, transferir en equipo, observar y limpiar.",
          "Reconocer, detenerse y llamar en cada etapa."
        ]
      },
      "interaction:rtg-2026:m17:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: La Sra. Marta está en la camilla y se pone pálida mientras preparas la sala. ¿Qué va primero?",
        "help": "Recuerda qué pidió la lección anterior ante una señal de alerta.",
        "feedback": {
          "correct": "Reconocer la señal, llamar al equipo y permanecer a la vista es tu papel.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "La Sra. Marta está en la camilla y se pone pálida mientras preparas la sala. ¿Qué va primero?",
        "options": {
          "option:rtg-2026:m17:aula-06:i1:a": {
            "label": "Terminar de ordenar la sala antes de ocuparte de ella",
            "explanation": "Ordenar la sala nunca tiene prioridad sobre una señal de alerta."
          },
          "option:rtg-2026:m17:aula-06:i1:b": {
            "label": "Pedirle que se recueste cómoda y esperar un minuto",
            "explanation": "Esperar sin llamar retrasa la ayuda necesaria."
          },
          "option:rtg-2026:m17:aula-06:i1:c": {
            "label": "Llamar al equipo por el canal del servicio y estar a la vista",
            "explanation": "Reconocer la señal, llamar al equipo y permanecer a la vista es tu papel."
          },
          "option:rtg-2026:m17:aula-06:i1:d": {
            "label": "Medir sus signos vitales y decidir sobre el examen",
            "explanation": "Evaluar signos vitales y decidir sobre el examen corresponde al equipo, no al estudiante."
          }
        }
      },
      "interaction:rtg-2026:m17:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: En esta sala nueva, el Sr. Jorge pierde la conciencia sobre la mesa. Toca los dos recursos de la pared que usas para llamar al equipo.",
        "help": "¿Qué recursos utiliza el estudiante y cuáles corresponden al equipo que acude?",
        "feedback": {
          "correct": "Así es: el botón de llamada y el teléfono de pared piden ayuda, mientras el carro y el oxígeno quedan para el equipo.",
          "incorrect": "Separa los elementos que usas para pedir ayuda del equipo que utiliza el personal al llegar."
        },
        "prompt": "En esta sala nueva, el Sr. Jorge pierde la conciencia sobre la mesa. Toca los dos recursos de la pared que usas para llamar al equipo.",
        "regions": {
          "region:rtg-2026:m17:aula-06:i2:1": "Puerta de salida",
          "region:rtg-2026:m17:aula-06:i2:2": "Carro de emergencias",
          "region:rtg-2026:m17:aula-06:i2:3": "Toma de oxígeno",
          "region:rtg-2026:m17:aula-06:i2:4": "Botón de llamada",
          "region:rtg-2026:m17:aula-06:i2:5": "Teléfono de pared"
        }
      },
      "interaction:rtg-2026:m17:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: La Sra. Marta acaba de terminar su examen en la mesa y tiene prisa. Conduce la conversación de forma segura.",
        "help": "¿Quién realiza la transferencia y qué haces cuando un paciente se siente mal de pronto?",
        "feedback": {
          "correct": "Bien manejado: la transferencia sigue siendo en equipo, y el mareo exige avisar al equipo y permanecer con ella.",
          "incorrect": "Revisa cada turno: la prisa de la paciente no cambia la transferencia en equipo, y el mareo exige avisar al equipo sin hacer mediciones."
        },
        "prompt": "La Sra. Marta acaba de terminar su examen en la mesa y tiene prisa. Conduce la conversación de forma segura.",
        "name": "Sra. Marta",
        "turns": {
          "turn:rtg-2026:m17:aula-06:i3:1": {
            "line": "¿Ya terminamos? Puedo bajar yo sola, no hace falta llamar a nadie.",
            "options": {
              "option:rtg-2026:m17:aula-06:i3:1a": {
                "label": "De acuerdo, usted conoce mejor su cuerpo; baje con mucho cuidado.",
                "reply": "Entonces bajaré por mi cuenta ahora mismo."
              },
              "option:rtg-2026:m17:aula-06:i3:1b": {
                "label": "Esperemos al equipo con las ruedas de la camilla bloqueadas.",
                "reply": "Está bien, esperaré, aunque tengo un poco de prisa."
              },
              "option:rtg-2026:m17:aula-06:i3:1c": {
                "label": "Si tiene prisa, puedo sostenerla del brazo y ayudarle a bajar.",
                "reply": "Qué bien, entonces ayúdeme a bajar."
              }
            }
          },
          "turn:rtg-2026:m17:aula-06:i3:2": {
            "line": "Sabe, ahora me siento un poco mareada.",
            "options": {
              "option:rtg-2026:m17:aula-06:i3:2a": {
                "label": "Llamaré al equipo ahora y usted no quedará sola.",
                "reply": "Gracias, no quiero quedarme sola."
              },
              "option:rtg-2026:m17:aula-06:i3:2b": {
                "label": "Debe ser por la prisa: si baja despacio, se le pasará enseguida.",
                "reply": "De acuerdo, bajaré despacio."
              },
              "option:rtg-2026:m17:aula-06:i3:2c": {
                "label": "Puede tomarse la presión arterial en aquel aparato que está allí.",
                "reply": "Iré a medirla allí entonces."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m17:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena las etapas del turno según lo enseñado en esta lección, desde preparar la sala hasta dejarla lista para el siguiente paciente.",
        "help": "Piensa qué debe estar listo antes de que el paciente entre en la sala.",
        "feedback": {
          "correct": "Armaste el flujo completo del turno: revisión de sala, identificación, transferencia en equipo, observación y limpieza.",
          "incorrect": "Revisa la secuencia: la sala se revisa antes de la llegada y la limpieza cierra el ciclo antes del próximo paciente."
        },
        "prompt": "Ordena las etapas del turno según lo enseñado en esta lección, desde preparar la sala hasta dejarla lista para el siguiente paciente.",
        "items": {
          "item:rtg-2026:m17:aula-06:i4:1": "Revisar la sala y corregir lo que te corresponde, como ruedas y obstáculos",
          "item:rtg-2026:m17:aula-06:i4:5": "Limpiar las superficies de contacto según el protocolo del servicio",
          "item:rtg-2026:m17:aula-06:i4:4": "Observar al paciente durante el examen ante cualquier señal de alerta",
          "item:rtg-2026:m17:aula-06:i4:2": "Verificar la identidad del paciente cotejando sus datos con la pulsera",
          "item:rtg-2026:m17:aula-06:i4:3": "Transferir al paciente a la mesa en equipo con las líneas revisadas"
        }
      },
      "interaction:rtg-2026:m17:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: El turno va retrasado y la sala de espera está llena. Decide si cada afirmación sobre lo que no cambia es verdadera o falsa.",
        "help": "¿Ir retrasado te permite omitir alguna etapa de un turno seguro?",
        "feedback": {
          "correct": "Mantuviste intactos todos los hábitos de seguridad bajo presión de tiempo y dejaste las decisiones clínicas al equipo.",
          "incorrect": "Relee el concepto: la presión del reloj no modifica los hábitos de seguridad, y las decisiones clínicas pertenecen al equipo."
        },
        "prompt": "El turno va retrasado y la sala de espera está llena. Decide si cada afirmación sobre lo que no cambia es verdadera o falsa.",
        "statements": {
          "statement:rtg-2026:m17:aula-06:i5:1": {
            "text": "Cuando el turno va muy retrasado, la limpieza entre pacientes puede esperar al final de la jornada.",
            "explanation": "La limpieza aplica entre todos los pacientes: el retraso nunca la pospone hasta el final del día."
          },
          "statement:rtg-2026:m17:aula-06:i5:2": {
            "text": "Una señal de alerta en cualquier etapa exige la misma respuesta: pausar y llamar.",
            "explanation": "Reconocer, hacer una pausa y llamar aplica en todas las fases del turno."
          },
          "statement:rtg-2026:m17:aula-06:i5:3": {
            "text": "Si el equipo está ocupado, el estudiante espera apoyo y no decide sobre el examen.",
            "explanation": "Las decisiones corresponden al equipo: el estudiante espera apoyo y acompaña al paciente."
          },
          "statement:rtg-2026:m17:aula-06:i5:4": {
            "text": "La identidad se verifica antes de cada procedimiento, incluso con la agenda atrasada.",
            "explanation": "Verificar la identidad antes de cada procedimiento nunca depende del reloj."
          }
        }
      },
      "step:rtg-2026:m17:aula-06:fecho": {
        "kind": "presentation",
        "title": "Integras todos los hábitos en un turno",
        "body": "Ahora revisas la sala, verificas identidad, transfieres en equipo, observas con atención, limpias entre pacientes y reconoces, te detienes y llamas ante cualquier señal de alerta.",
        "dialogue": {
          "lines": [
            {
              "text": "Un turno seguro se construye con pequeñas pausas en los momentos precisos."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m17:aula-01:c1": {
      "prompt": "La acompañante del Sr. Jorge dice: \"Es él, sigan\". El Sr. Jorge está dormido y sin pulsera. ¿Cuál es tu papel?",
      "options": {
        "option:rtg-2026:m17:aula-01:c1:a": "Iniciar el examen porque alguien que lo conoce confirmó su nombre",
        "option:rtg-2026:m17:aula-01:c1:b": "Escribir su nombre en una pulsera nueva con ayuda de la acompañante",
        "option:rtg-2026:m17:aula-01:c1:c": "Pausar y avisar al equipo que faltan su pulsera y su respuesta",
        "option:rtg-2026:m17:aula-01:c1:d": "Esperar a que despierte por sí solo antes de avisar a alguien"
      },
      "feedback": {
        "correct": "Describir lo que falta y pedir apoyo es el paso adecuado cuando la verificación está incompleta.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m17:aula-01:c2": {
      "prompt": "¿En qué situación la verificación de identidad está completa para continuar?",
      "options": {
        "option:rtg-2026:m17:aula-01:c2:a": "La Sra. Marta duerme y su pulsera coincide con la solicitud",
        "option:rtg-2026:m17:aula-01:c2:b": "Una acompañante da su nombre y el Sr. Jorge no lleva pulsera",
        "option:rtg-2026:m17:aula-01:c2:c": "El Sr. Jorge dice su nombre y fecha de nacimiento, y coinciden",
        "option:rtg-2026:m17:aula-01:c2:d": "El cartel sobre la cama muestra el mismo nombre de la solicitud"
      },
      "feedback": {
        "correct": "Dos identificadores dichos por el paciente y cotejados con la pulsera completan la verificación.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m17:aula-02:c1": {
      "prompt": "Hay una silla entre la camilla y la mesa, y un paño mojado en el suelo. ¿Qué haces antes de mover al paciente?",
      "options": {
        "option:rtg-2026:m17:aula-02:c1:a": "Pedir al paciente que pase por encima con mucho cuidado",
        "option:rtg-2026:m17:aula-02:c1:b": "Continuar porque el equipo ya está listo junto a la mesa",
        "option:rtg-2026:m17:aula-02:c1:c": "Apartar la silla sin ocuparte del suelo mojado",
        "option:rtg-2026:m17:aula-02:c1:d": "Retirar la silla y secar el suelo antes de cualquier movimiento"
      },
      "feedback": {
        "correct": "Los obstáculos y líquidos son riesgos del entorno que corriges antes de mover a nadie.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m17:aula-02:c2": {
      "prompt": "La camilla está pegada a la mesa, pero con una rueda libre. ¿Cuál es el riesgo y tu acción?",
      "options": {
        "option:rtg-2026:m17:aula-02:c2:a": "La camilla puede deslizarse; bloquea la rueda primero",
        "option:rtg-2026:m17:aula-02:c2:b": "No hay riesgo porque la camilla toca el borde de la mesa",
        "option:rtg-2026:m17:aula-02:c2:c": "El único riesgo es la vía intravenosa; informa la rueda después",
        "option:rtg-2026:m17:aula-02:c2:d": "Los frenos solo importan al trasladar la camilla por el pasillo"
      },
      "feedback": {
        "correct": "Una rueda libre deja que la camilla se separe: bloquéala antes de apoyar peso.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m17:aula-03:c1": {
      "prompt": "¿Cuándo debe esperar una transferencia mientras llamas al equipo?",
      "options": {
        "option:rtg-2026:m17:aula-03:c1:a": "Cuando el protocolo del servicio exige más personal del presente",
        "option:rtg-2026:m17:aula-03:c1:b": "Cuando el paciente pregunta cuánto durará el examen",
        "option:rtg-2026:m17:aula-03:c1:c": "Cuando las ruedas de la camilla ya están bloqueadas y firmes",
        "option:rtg-2026:m17:aula-03:c1:d": "Cuando la identidad está verificada y los pasos ya se explicaron"
      },
      "feedback": {
        "correct": "El método del servicio define cuántas personas hacen falta: si faltan, se espera.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m17:aula-03:c2": {
      "prompt": "Terminó el deslizamiento y la paciente ya está en la mesa. ¿Cuál es el último paso de la transferencia?",
      "options": {
        "option:rtg-2026:m17:aula-03:c2:a": "Retirar la camilla y llamar de inmediato al siguiente paciente",
        "option:rtg-2026:m17:aula-03:c2:b": "Repetir el deslizamiento una vez más para comprobar si salió bien",
        "option:rtg-2026:m17:aula-03:c2:c": "Pedir a la paciente que se acomode sola en la mesa como pueda",
        "option:rtg-2026:m17:aula-03:c2:d": "Acomodar bien a la paciente y comprobar que esté cómoda"
      },
      "feedback": {
        "correct": "Acomodar y comprobar el confort completa la transferencia antes de iniciar el examen.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m17:aula-04:c1": {
      "prompt": "Posicionaste al Sr. Jorge y luego escribiste en el teclado de la consola de control. Antes del siguiente paciente, ¿debe limpiarse el teclado?",
      "options": {
        "option:rtg-2026:m17:aula-04:c1:a": "No, porque el paciente nunca tocó el teclado",
        "option:rtg-2026:m17:aula-04:c1:b": "Sí, porque las manos transfieren el contacto a las teclas",
        "option:rtg-2026:m17:aula-04:c1:c": "Solo al final del turno junto con el resto de la sala",
        "option:rtg-2026:m17:aula-04:c1:d": "Solo si hay suciedad o manchas visibles en las teclas"
      },
      "feedback": {
        "correct": "Como tus manos tocan el teclado después de posicionar, entra en la rutina de limpieza.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m17:aula-04:c2": {
      "prompt": "Duda quiere usar un rociador sobrante de otra sala y secar la mesa enseguida para ganar tiempo. ¿Qué sugieres?",
      "options": {
        "option:rtg-2026:m17:aula-04:c2:a": "Aceptar, ya que cualquier limpiador funciona una vez seca la mesa",
        "option:rtg-2026:m17:aula-04:c2:b": "Aplicar más producto para compensar el menor tiempo",
        "option:rtg-2026:m17:aula-04:c2:c": "Dejar la mesa sin limpiar hasta la mañana siguiente",
        "option:rtg-2026:m17:aula-04:c2:d": "Seguir el desinfectante y el tiempo de contacto del protocolo"
      },
      "feedback": {
        "correct": "El protocolo define el desinfectante y el tiempo de contacto, y ante cualquier duda se pide apoyo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m17:aula-05:c1": {
      "prompt": "Una paciente comienza a tener una convulsión sobre la mesa de rayos X. ¿Cuál es tu primera acción?",
      "options": {
        "option:rtg-2026:m17:aula-05:c1:a": "Sujetar con fuerza a la paciente para que deje de moverse",
        "option:rtg-2026:m17:aula-05:c1:b": "Terminar rápido el examen mientras la paciente permanece quieta",
        "option:rtg-2026:m17:aula-05:c1:c": "Llamar al equipo por el canal del servicio y quedarte a la vista",
        "option:rtg-2026:m17:aula-05:c1:d": "Buscar medicación de emergencia en los cajones del carro"
      },
      "feedback": {
        "correct": "Llamar al equipo y permanecer con la paciente es el papel del estudiante ante una señal de alerta.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m17:aula-05:c2": {
      "prompt": "En este servicio simulado, el número de emergencias está visible para todos. ¿Quién puede llamar si un paciente pierde la conciencia?",
      "options": {
        "option:rtg-2026:m17:aula-05:c2:a": "Cualquier persona presente en la sala, usando el número visible",
        "option:rtg-2026:m17:aula-05:c2:b": "Solo el médico responsable del examen que está en curso",
        "option:rtg-2026:m17:aula-05:c2:c": "Solo el profesional de imagen con más antigüedad en la sala",
        "option:rtg-2026:m17:aula-05:c2:d": "Solo alguien capacitado para usar el carro de emergencias"
      },
      "feedback": {
        "correct": "Cuando el número de emergencias está visible para todo el personal, cualquiera presente puede activar al equipo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m17:aula-06:c1": {
      "prompt": "¿Qué respuesta aplica en casi toda esta unidad cuando algo no coincide o cambia de repente?",
      "options": {
        "option:rtg-2026:m17:aula-06:c1:a": "Resolverlo solo para que el turno no se retrase",
        "option:rtg-2026:m17:aula-06:c1:b": "Esperar a que el paciente se queje antes de avisar",
        "option:rtg-2026:m17:aula-06:c1:c": "Anotarlo para el final del turno y seguir avanzando",
        "option:rtg-2026:m17:aula-06:c1:d": "Pausar, describir lo que viste y llamar al equipo"
      },
      "feedback": {
        "correct": "Pausar, describir y llamar al equipo aplica en identificación, caídas, limpieza y señales de alerta.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m17:aula-06:c2": {
      "prompt": "Al entrar en una sala de imagen nueva, ¿qué haces antes de que llegue el paciente?",
      "options": {
        "option:rtg-2026:m17:aula-06:c2:a": "Esperar a que llegue el paciente para mirar alrededor",
        "option:rtg-2026:m17:aula-06:c2:b": "Revisar la sala y corregir lo que corresponde a tu papel",
        "option:rtg-2026:m17:aula-06:c2:c": "Empezar a llamar pacientes de la fila para ganar tiempo",
        "option:rtg-2026:m17:aula-06:c2:d": "Verificar la pulsera de alguien que todavía no llegó"
      },
      "feedback": {
        "correct": "Revisar la sala antes de la llegada permite eliminar riesgos del entorno con antelación.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m17:aula-01": {
      "hook": "Completa la frase: si el paciente no puede responder, la verificación de identidad está...",
      "guided": {
        "prompt": "El Sr. Jorge no responde cuando lo llamas por su nombre. ¿Cuál es el siguiente paso?",
        "options": {
          "option:rtg-2026:m17:aula-01:rg:a": "Continuar, ya que la pulsera muestra el nombre correcto",
          "option:rtg-2026:m17:aula-01:rg:b": "Avisar al equipo que no responde y esperar indicaciones",
          "option:rtg-2026:m17:aula-01:rg:c": "Preguntar al paciente de la camilla vecina si reconoce al Sr. Jorge",
          "option:rtg-2026:m17:aula-01:rg:d": "Revisar el cartel colocado sobre la cama y seguir adelante"
        },
        "feedback": {
          "correct": "Describir lo que falta y esperar orientación del equipo resuelve la duda de forma segura.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En otra sala, una paciente responde con claridad, pero su pulsera está borrosa e ilegible. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m17:aula-01:rt:a": "Anotar en un papel el nombre que te dice y continuar",
          "option:rtg-2026:m17:aula-01:rt:b": "Seguir con el examen porque respondió con claridad suficiente",
          "option:rtg-2026:m17:aula-01:rt:c": "Pedir a Duda que adivine las letras borrosas de la pulsera",
          "option:rtg-2026:m17:aula-01:rt:d": "Hacer una pausa y avisar al equipo sobre la pulsera ilegible"
        },
        "feedback": {
          "correct": "Una pulsera ilegible no permite cotejar los datos: describe el problema y pide apoyo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m17:aula-02": {
      "hook": "Completa la frase: antes de mover al paciente, primero reviso la...",
      "guided": {
        "prompt": "¿Cuál de estos es un riesgo de la sala que corriges antes de mover al paciente?",
        "options": {
          "option:rtg-2026:m17:aula-02:rg:a": "Un objeto en el paso entre la camilla y la mesa",
          "option:rtg-2026:m17:aula-02:rg:b": "La vía intravenosa ya conectada al brazo del paciente",
          "option:rtg-2026:m17:aula-02:rg:c": "La pulsera de identificación que ya fue verificada",
          "option:rtg-2026:m17:aula-02:rg:d": "El nombre del paciente impreso en la solicitud de examen"
        },
        "feedback": {
          "correct": "Un obstáculo en el recorrido es un riesgo del entorno que despejas antes de mover.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En la sala de rayos X, un paciente pasa de una silla de ruedas a la mesa. ¿Qué precaución sigue aplicando?",
        "options": {
          "option:rtg-2026:m17:aula-02:rt:a": "Dejar las ruedas de la silla libres para que ruede con suavidad",
          "option:rtg-2026:m17:aula-02:rt:b": "Bloquear los frenos de la silla de ruedas antes de apoyarse",
          "option:rtg-2026:m17:aula-02:rt:c": "Pedir al paciente que se pase solo para ganar tiempo",
          "option:rtg-2026:m17:aula-02:rt:d": "Retirar la silla solo después de que el paciente esté acostado"
        },
        "feedback": {
          "correct": "Bloquear los frenos de equipos con ruedas aplica a la silla de ruedas igual que a la camilla.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m17:aula-03": {
      "hook": "Completa la frase: antes de deslizar, bloqueo las... y verifico las...",
      "guided": {
        "prompt": "¿Qué paso va primero en una transferencia, según el orden enseñado en esta lección?",
        "options": {
          "option:rtg-2026:m17:aula-03:rg:a": "Deslizar al paciente en conjunto al conteo acordado",
          "option:rtg-2026:m17:aula-03:rg:b": "Comprobar el confort del paciente al finalizar",
          "option:rtg-2026:m17:aula-03:rg:c": "Explicar qué ocurrirá y acordar el conteo",
          "option:rtg-2026:m17:aula-03:rg:d": "Bloquear las ruedas y revisar las líneas con el equipo"
        },
        "feedback": {
          "correct": "Primero el paciente y el equipo acuerdan qué ocurrirá y en qué momento.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En una sala de rayos X, un paciente pasa de camilla a mesa con tabla de transferencia. ¿Qué precaución sigue aplicando?",
        "options": {
          "option:rtg-2026:m17:aula-03:rt:a": "Usar la tabla solo, ya que reemplaza a otros miembros del equipo",
          "option:rtg-2026:m17:aula-03:rt:b": "Omitir bloquear las ruedas porque la tabla sujeta la camilla",
          "option:rtg-2026:m17:aula-03:rt:c": "Seguir el método del servicio, con el equipo y ruedas bloqueadas",
          "option:rtg-2026:m17:aula-03:rt:d": "Dejar la línea de infusión tensa porque el paso es muy rápido"
        },
        "feedback": {
          "correct": "El protocolo define el método, y el equipo y las ruedas bloqueadas siguen aplicando con tabla.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m17:aula-04": {
      "hook": "Completa la frase: la limpieza entre pacientes aplica a...",
      "guided": {
        "prompt": "¿Cuál de estas superficies entra en la limpieza entre pacientes?",
        "options": {
          "option:rtg-2026:m17:aula-04:rg:a": "La mesa de examen donde se acostó el paciente",
          "option:rtg-2026:m17:aula-04:rg:b": "Solo el suelo del pasillo principal",
          "option:rtg-2026:m17:aula-04:rg:c": "Solo las placas del techo dentro de la sala",
          "option:rtg-2026:m17:aula-04:rg:d": "Ninguna, si el paciente mantuvo puesta su ropa"
        },
        "feedback": {
          "correct": "Tuvo contacto directo con el paciente, así que la limpieza debe cubrirla.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En TC simulada, el paciente se acostó en la mesa y apoyó la cabeza en el soporte. Antes del siguiente, ¿qué se limpia?",
        "options": {
          "option:rtg-2026:m17:aula-04:rt:a": "Solo la sábana, porque se cambiará de todos modos",
          "option:rtg-2026:m17:aula-04:rt:b": "Tanto la mesa como el soporte de cabeza, según protocolo",
          "option:rtg-2026:m17:aula-04:rt:c": "Nada, porque el estudio duró solo unos minutos",
          "option:rtg-2026:m17:aula-04:rt:d": "Solo el soporte de cabeza, si el paciente parecía sudoroso"
        },
        "feedback": {
          "correct": "Toda superficie que tuvo contacto con el paciente se limpia según el protocolo del servicio.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m17:aula-05": {
      "hook": "Completa la frase: cuando detecto una señal de alerta, me detengo y...",
      "guided": {
        "prompt": "¿Cuál de estas acciones corresponde al estudiante ante una señal de alerta?",
        "options": {
          "option:rtg-2026:m17:aula-05:rg:a": "Llamar al equipo por el canal del servicio",
          "option:rtg-2026:m17:aula-05:rg:b": "Decidir si el examen debe continuar",
          "option:rtg-2026:m17:aula-05:rg:c": "Abrir y usar el carro de emergencias de la sala",
          "option:rtg-2026:m17:aula-05:rg:d": "Medir signos vitales para clasificar el estado del paciente"
        },
        "feedback": {
          "correct": "Llamar al equipo es exactamente tu papel cuando surge una señal de alerta.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En una RM simulada, un niño acompañado de su madre se pone de repente muy pálido y silencioso. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m17:aula-05:rt:a": "Esperar a que la madre diga algo antes de decidir",
          "option:rtg-2026:m17:aula-05:rt:b": "Pedir a la madre que le dé algo de beber al niño enseguida",
          "option:rtg-2026:m17:aula-05:rt:c": "Detener el examen y llamar al equipo por el canal del servicio",
          "option:rtg-2026:m17:aula-05:rt:d": "Seguir explorando porque el niño está muy quieto"
        },
        "feedback": {
          "correct": "La palidez súbita y el cambio de conducta son señales de alerta: detente y llama.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m17:aula-06": {
      "hook": "Completa la frase: en cualquier etapa del turno, ante una señal de alerta, yo...",
      "guided": {
        "prompt": "El turno va retrasado y la paciente empieza a sentirse mareada. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m17:aula-06:rg:a": "Seguir con el examen para recuperar el tiempo perdido",
          "option:rtg-2026:m17:aula-06:rg:b": "Llamar al equipo y permanecer junto a la paciente",
          "option:rtg-2026:m17:aula-06:rg:c": "Medir signos vitales y decidir por tu cuenta",
          "option:rtg-2026:m17:aula-06:rg:d": "Pedir a la paciente que se ponga de pie para ver si mejora"
        },
        "feedback": {
          "correct": "Reconocer, llamar y permanecer a la vista es el papel del estudiante.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En otra sala, un paciente llega sin pulsera y las ruedas de la camilla están libres. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m17:aula-06:rt:a": "Seguir con el examen porque el paciente parece estar bien",
          "option:rtg-2026:m17:aula-06:rt:b": "Bloquear las ruedas y avisar al equipo sobre la falta de pulsera",
          "option:rtg-2026:m17:aula-06:rt:c": "Escribir el nombre del paciente en una pulsera y continuar",
          "option:rtg-2026:m17:aula-06:rt:d": "Pedir al paciente que se levante enseguida para ganar tiempo"
        },
        "feedback": {
          "correct": "Corregir lo que corresponde a tu papel e informar lo que falta define un turno seguro.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
