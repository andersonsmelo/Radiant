// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M09_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m09",
  "unitId": "unit:rtg-2026:m09",
  "contentVersion": "rtg-2026-m09-v1",
  "locale": "es",
  "materialSha256": "e1a1602936caa7f06ce88d3996461e90e07ec2e0f4287b0931ee4e8158836c7a",
  "presentation": {
    "title": "Preparación del paciente, contraste y cuidado ampliado",
    "description": "Lee el protocolo, verifica la preparación del paciente, comunica factores de riesgo al equipo y reconoce una posible reacción al contraste, siempre sin prescribir, elegir ni administrar.",
    "unitTitle": "Preparación del paciente, contraste y cuidado ampliado",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Preparación del paciente, contraste y cuidado ampliado."
    }
  },
  "activities": {
    "activity:rtg-2026:m09:aula-01": {
      "step:rtg-2026:m09:aula-01:abertura": {
        "kind": "presentation",
        "title": "Verificar la preparación del paciente con el protocolo",
        "body": "Comparar la preparación del paciente con el protocolo del servicio y pedir verificación al equipo cuando falten datos.",
        "dialogue": {
          "setting": "Sala de preparación de TC del servicio docente",
          "lines": [
            {
              "text": "La solicitud dice TC de abdomen con contraste. El campo de ayuno está en blanco. ¿Eso significa que el paciente puede comer?"
            },
            {
              "text": "Un campo en blanco nos deja una duda. Consultamos el protocolo del servicio para saber qué preparación se exige."
            },
            {
              "text": "Antes de posicionar al paciente, ¿qué debemos comparar con qué?"
            }
          ]
        }
      },
      "step:rtg-2026:m09:aula-01:conceito": {
        "kind": "presentation",
        "title": "Protocolo, preparación y datos faltantes",
        "body": "El protocolo aprobado del servicio indica el uso de contraste, la vía de administración y la preparación de cada examen: cuándo se requiere ayuno, qué objetos retirar y qué datos recoger. Las indicaciones varían entre servicios; algunos piden unas horas de ayuno, mientras que el manual del ACR no exige ayuno para el contraste intravenoso de rutina. Lee el protocolo local, pregunta qué hizo el paciente y compara ambos. Si falta un dato o algo no coincide, describe lo que encontraste y pide verificación al equipo. El equipo decide si el examen sigue o se detiene.",
        "keyPoints": [
          "Sigue el protocolo aprobado del servicio para la preparación del examen.",
          "Un campo en blanco indica información faltante, no una respuesta negativa.",
          "Informa las discrepancias y pide verificación al equipo, que decide si el examen continúa."
        ]
      },
      "interaction:rtg-2026:m09:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Antes de comprobar la preparación del Sr. Jorge, verificas su identidad. ¿Cómo aprendiste a hacerlo en la primera unidad?",
        "help": "¿Quién dice los datos y cuántos identificadores comparas?",
        "feedback": {
          "correct": "Pide al paciente que diga al menos dos identificadores y compáralos con el registro antes de cualquier atención.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Antes de comprobar la preparación del Sr. Jorge, verificas su identidad. ¿Cómo aprendiste a hacerlo en la primera unidad?",
        "options": {
          "option:rtg-2026:m09:aula-01:i1:a": {
            "label": "Llamarlo por su nombre y esperar que confirme.",
            "explanation": "Escuchar su nombre puede inducir un sí. Pídele que diga sus datos y compáralos con la historia clínica."
          },
          "option:rtg-2026:m09:aula-01:i1:b": {
            "label": "Revisar la sala y el horario reservados para él.",
            "explanation": "Una sala y un horario no identifican a la persona. ¿Qué datos pertenecen al propio Sr. Jorge?"
          },
          "option:rtg-2026:m09:aula-01:i1:c": {
            "label": "Pedirle dos identificadores y revisar el registro.",
            "explanation": "Pide al paciente que diga al menos dos identificadores y compáralos con el registro antes de cualquier atención."
          },
          "option:rtg-2026:m09:aula-01:i1:d": {
            "label": "Ver si se parece a una fotografía antigua suya.",
            "explanation": "Reconocer un rostro no verifica la identidad. Compara dos identificadores del paciente con el registro."
          }
        }
      },
      "interaction:rtg-2026:m09:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada punto del protocolo simulado de una TC con contraste con lo que verificas con el paciente.",
        "help": "Cada paso te pide mirar o escuchar; el equipo decide cómo seguir.",
        "feedback": {
          "correct": "Cada línea pide algo que puedes preguntar, observar o registrar. Las decisiones sobre el examen corresponden al equipo.",
          "incorrect": "Para cada línea, piensa qué puedes observar o preguntar antes de posicionar al paciente."
        },
        "prompt": "Asocia cada punto del protocolo simulado de una TC con contraste con lo que verificas con el paciente.",
        "pairs": {
          "pair:rtg-2026:m09:aula-01:i2:1": {
            "left": "Ayuno, cuando corresponda",
            "right": "Preguntar cuándo comió por última vez y anotar la respuesta"
          },
          "pair:rtg-2026:m09:aula-01:i2:2": {
            "left": "Objetos metálicos en la zona a estudiar",
            "right": "Comprobar que se retiraron joyas y accesorios"
          },
          "pair:rtg-2026:m09:aula-01:i2:3": {
            "left": "Medicamentos actuales",
            "right": "Anotar lo que relata y dejar las indicaciones médicas al equipo"
          },
          "pair:rtg-2026:m09:aula-01:i2:4": {
            "left": "Contraste previsto para el examen",
            "right": "Comprobar si el cuestionario de seguridad está completo"
          }
        }
      },
      "interaction:rtg-2026:m09:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces con el formulario?",
        "help": "¿Está completo el formulario para comenzar? ¿Quién puede completar los datos que faltan?",
        "feedback": {
          "correct": "Detectaste la información faltante y la llevaste a quienes pueden completar el registro antes de iniciar el examen.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces con el formulario?",
        "context": "El formulario simulado de la Sra. Marta dice \"contraste: sí\". El campo de vía de administración está en blanco y falta el cuestionario de seguridad en la carpeta. La sala está libre y Duda sugiere posicionarla para empezar.",
        "options": {
          "option:rtg-2026:m09:aula-01:i3:a": {
            "label": "Informar ambos datos faltantes y pedir verificación al equipo.",
            "explanation": "Detectaste la información faltante y la llevaste a quienes pueden completar el registro antes de iniciar el examen."
          },
          "option:rtg-2026:m09:aula-01:i3:b": {
            "label": "Anotar la vía de administración que suele usar el servicio.",
            "explanation": "Escribir la vía habitual sería suponer un dato que viene de la solicitud. Pide al equipo que lo verifique."
          },
          "option:rtg-2026:m09:aula-01:i3:c": {
            "label": "Posicionar a la paciente y completar el formulario después.",
            "explanation": "Eso posterga una verificación obligatoria antes del examen. ¿Qué información te falta todavía?"
          },
          "option:rtg-2026:m09:aula-01:i3:d": {
            "label": "Preguntar a la paciente qué vía de administración prefiere.",
            "explanation": "La vía viene definida en la solicitud. Piensa quién puede completar el formulario."
          }
        }
      },
      "interaction:rtg-2026:m09:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué debes hacer ahora?",
        "help": "El paciente y el protocolo dicen cosas distintas. ¿Quién decide qué hacer ante esa diferencia?",
        "feedback": {
          "correct": "Registraste su relato e informaste la discrepancia. El equipo decide si el examen sigue, espera o cambia.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué debes hacer ahora?",
        "context": "El protocolo simulado exige ayuno antes de esta TC con contraste. El Sr. Jorge cuenta que tomó café con leche y comió pan hace media hora porque nadie le avisó del ayuno. Un colega apurado dice: \"No pasa nada, sigue adelante\".",
        "options": {
          "option:rtg-2026:m09:aula-01:i4:a": {
            "label": "Seguir adelante porque el colega tiene más experiencia.",
            "explanation": "La experiencia no sustituye el protocolo del servicio. Lo que relató el Sr. Jorge difiere de la preparación solicitada."
          },
          "option:rtg-2026:m09:aula-01:i4:b": {
            "label": "Reprogramar su examen para otro día.",
            "explanation": "Reprogramar implica suspender el examen por tu cuenta. Revisa quién toma esa decisión."
          },
          "option:rtg-2026:m09:aula-01:i4:c": {
            "label": "Marcar \"en ayuno\" para no retrasar la agenda.",
            "explanation": "Esa anotación ocultaría información que el equipo necesita. Registra lo que el paciente dijo realmente."
          },
          "option:rtg-2026:m09:aula-01:i4:d": {
            "label": "Informar la comida al equipo y esperar.",
            "explanation": "Registraste su relato e informaste la discrepancia. El equipo decide si el examen sigue, espera o cambia."
          }
        }
      },
      "interaction:rtg-2026:m09:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En el servicio docente, la solicitud de la Sra. Marta dice \"RM con contraste\", pero la agenda del equipo indica \"sin contraste\". Ya tiene la bata puesta. ¿Qué haces?",
        "help": "Dos registros se contradicen. ¿Qué harías si un campo estuviera en blanco?",
        "feedback": {
          "correct": "Describiste la discrepancia y pediste verificación al equipo antes de seguir adelante.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En el servicio docente, la solicitud de la Sra. Marta dice \"RM con contraste\", pero la agenda del equipo indica \"sin contraste\". Ya tiene la bata puesta. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m09:aula-01:i5:a": {
            "label": "Seguir la agenda, ya que es más reciente.",
            "explanation": "Elegir la agenda implicaría decidir si se usa contraste. Pide al equipo que aclare la discrepancia."
          },
          "option:rtg-2026:m09:aula-01:i5:b": {
            "label": "Hacer una pausa e informar la discrepancia al equipo.",
            "explanation": "Describiste la discrepancia y pediste verificación al equipo antes de seguir adelante."
          },
          "option:rtg-2026:m09:aula-01:i5:c": {
            "label": "Seguir la solicitud porque la emitió el médico.",
            "explanation": "Seguir un solo registro deja abierta la discrepancia. ¿Quién puede confirmar qué registro corresponde?"
          },
          "option:rtg-2026:m09:aula-01:i5:d": {
            "label": "Preguntar a la Sra. Marta cuál opción prefiere.",
            "explanation": "El uso de contraste proviene de la solicitud. Revisa quién puede aclarar esa solicitud."
          }
        }
      },
      "step:rtg-2026:m09:aula-01:fecho": {
        "kind": "presentation",
        "title": "Leer, preguntar y comparar",
        "body": "Ahora puedes leer el protocolo del servicio, preguntar al paciente qué hizo y comparar su respuesta con las indicaciones. Si falta algo o no coincide, infórmalo y pide verificación al equipo. A continuación verás para qué se usa el medio de contraste.",
        "dialogue": {
          "lines": [
            {
              "text": "Revisar el formulario ahora agiliza el examen. Es mucho más difícil descubrir datos faltantes con el paciente en la mesa."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m09:aula-02": {
      "step:rtg-2026:m09:aula-02:abertura": {
        "kind": "presentation",
        "title": "Para qué sirve el medio de contraste",
        "body": "Explicar qué hace el medio de contraste y distinguir tu papel de las responsabilidades del médico y del equipo de imagen.",
        "dialogue": {
          "setting": "Sala de control de TC del servicio docente",
          "lines": [
            {
              "text": "¿Para qué sirve el contraste? ¿El equipo no puede ver sin él?",
              "name": "Sra. Marta"
            },
            {
              "text": "Sé que hace destacar algunas estructuras. Pero todavía no tengo claro quién decide si lo recibe ni cómo se administra."
            },
            {
              "text": "Buenas preguntas. Una trata sobre la imagen y la otra sobre quién hace cada tarea."
            },
            {
              "text": "Vayamos por partes. ¿Qué cambia el contraste y quién toma cada decisión?"
            }
          ]
        }
      },
      "step:rtg-2026:m09:aula-02:conceito": {
        "kind": "presentation",
        "title": "Qué cambia el contraste y quién decide",
        "body": "El medio de contraste modifica temporalmente cómo se ven las estructuras en un examen. El bario y el yodo atenúan más los rayos X que los tejidos vecinos: el bario destaca el tubo digestivo y el contraste yodado resalta vasos y órganos. En RM se usa contraste con gadolinio y en ecografía se usan microburbujas. El contraste no emite radiación ni tiñe tejidos de forma permanente. Puede darse por vía oral, rectal o intravenosa. El médico responsable justifica el examen. El protocolo del servicio y la práctica local definen quién indica y administra el contraste; en esta ruta no prescribes, eliges ni administras.",
        "keyPoints": [
          "El contraste destaca estructuras de forma temporal y no emite radiación.",
          "El médico radiólogo responde por la indicación, dosis, vía y prescripción.",
          "Prescribir, elegir y administrar contraste quedan fuera de tu papel en esta ruta."
        ]
      },
      "interaction:rtg-2026:m09:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Un material con mayor atenuación deja llegar menos rayos X al detector. ¿Qué ocurre cuando un vaso se llena de un líquido que atenúa más que la sangre?",
        "help": "¿Aumenta o disminuye la diferencia entre el vaso y el tejido vecino?",
        "feedback": {
          "correct": "Una mayor diferencia de atenuación hace que el vaso destaque frente a las estructuras vecinas. Ese es el principio del contraste.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Un material con mayor atenuación deja llegar menos rayos X al detector. ¿Qué ocurre cuando un vaso se llena de un líquido que atenúa más que la sangre?",
        "options": {
          "option:rtg-2026:m09:aula-02:i1:a": {
            "label": "El líquido oculta el vaso por completo.",
            "explanation": "Mayor atenuación puede hacer el vaso más visible. Observa cuánto más atenúa el haz respecto al tejido vecino."
          },
          "option:rtg-2026:m09:aula-02:i1:b": {
            "label": "El vaso se destaca frente a lo que lo rodea.",
            "explanation": "Una mayor diferencia de atenuación hace que el vaso destaque frente a las estructuras vecinas. Ese es el principio del contraste."
          },
          "option:rtg-2026:m09:aula-02:i1:c": {
            "label": "Toda la imagen gana nitidez por igual.",
            "explanation": "El cambio ocurre donde está el líquido. Piensa en el vaso frente al tejido contiguo."
          },
          "option:rtg-2026:m09:aula-02:i1:d": {
            "label": "El detector recibe más radiación en esa zona.",
            "explanation": "Donde la atenuación es mayor, llega menos radiación al detector."
          }
        }
      },
      "interaction:rtg-2026:m09:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada medio de contraste con su uso en esta lección.",
        "help": "Empieza por los agentes que atenúan rayos X. ¿Cuál se usa en el tubo digestivo?",
        "feedback": {
          "correct": "Conocer dónde se usa cada medio de contraste te ayuda a leer el protocolo. La elección corresponde al equipo.",
          "incorrect": "Dos agentes actúan sobre los rayos X; uno se usa en RM y otro en ecografía."
        },
        "prompt": "Asocia cada medio de contraste con su uso en esta lección.",
        "pairs": {
          "pair:rtg-2026:m09:aula-02:i2:1": {
            "left": "Sulfato de bario",
            "right": "Tubo digestivo, por vía oral o rectal"
          },
          "pair:rtg-2026:m09:aula-02:i2:2": {
            "left": "Contraste yodado",
            "right": "Radiografía y TC, en general por vía intravenosa"
          },
          "pair:rtg-2026:m09:aula-02:i2:3": {
            "left": "Contraste con gadolinio",
            "right": "RM, por vía intravenosa"
          },
          "pair:rtg-2026:m09:aula-02:i2:4": {
            "left": "Microburbujas",
            "right": "Ecografía, por vía intravenosa"
          }
        }
      },
      "interaction:rtg-2026:m09:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: La solicitud del Sr. Jorge dice \"TC con contraste\". ¿Quién tiene la responsabilidad de justificar el examen?",
        "help": "Separa los roles de quien agenda, el profesional de imagen, el estudiante y el médico.",
        "feedback": {
          "correct": "El médico responsable justifica el examen. El protocolo del servicio y la práctica local determinan quién elige, prescribe y administra el contraste.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "La solicitud del Sr. Jorge dice \"TC con contraste\". ¿Quién tiene la responsabilidad de justificar el examen?",
        "options": {
          "option:rtg-2026:m09:aula-02:i3:a": {
            "label": "El profesional de imagen que opera el tomógrafo.",
            "explanation": "Operar el equipo es una tarea técnica. El médico responsable justifica el examen."
          },
          "option:rtg-2026:m09:aula-02:i3:b": {
            "label": "Quien agenda el examen en recepción.",
            "explanation": "Agendar registra un plan ya definido. ¿Quién responde por justificar ese plan?"
          },
          "option:rtg-2026:m09:aula-02:i3:c": {
            "label": "El estudiante, si cree que el contraste ayudaría.",
            "explanation": "El estudiante deja la prescripción y la elección al equipo médico. Piensa qué papel incluye justificar el examen."
          },
          "option:rtg-2026:m09:aula-02:i3:d": {
            "label": "El médico responsable del examen.",
            "explanation": "El médico responsable justifica el examen. El protocolo del servicio y la práctica local determinan quién elige, prescribe y administra el contraste."
          }
        }
      },
      "interaction:rtg-2026:m09:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué respondes y haces?",
        "help": "¿Administrar contraste incluye preparar y conectar la jeringa?",
        "feedback": {
          "correct": "Preparar y conectar la jeringa forman parte de la administración. Señalaste el límite de tu papel y avisaste a tu supervisión.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué respondes y haces?",
        "context": "Llaman a Caio a otra sala. Un colega te dice: \"Ve cargando el contraste en la jeringa y conéctala a la vía intravenosa de la paciente. Vuelvo enseguida para inyectarlo\". La indicación está en la carpeta.",
        "options": {
          "option:rtg-2026:m09:aula-02:i4:a": {
            "label": "Explicar que está fuera de tu papel y avisar a Caio.",
            "explanation": "Preparar y conectar la jeringa forman parte de la administración. Señalaste el límite de tu papel y avisaste a tu supervisión."
          },
          "option:rtg-2026:m09:aula-02:i4:b": {
            "label": "Cargar la dosis sin conectar la jeringa.",
            "explanation": "Cargar la dosis ya forma parte de preparar el medicamento. En esta ruta, preparación y administración corresponden al equipo autorizado."
          },
          "option:rtg-2026:m09:aula-02:i4:c": {
            "label": "Conectar la jeringa y esperar al colega.",
            "explanation": "Conectar una jeringa a la vía intravenosa es parte de la administración. Revisa dónde termina tu papel."
          },
          "option:rtg-2026:m09:aula-02:i4:d": {
            "label": "Hacer lo que pidió porque existe una indicación.",
            "explanation": "Una indicación autoriza al equipo habilitado y designado bajo supervisión; no transfiere la tarea a un estudiante."
          }
        }
      },
      "interaction:rtg-2026:m09:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la sala de espera, la Sra. Marta pregunta: \"¿El contraste es radiactivo? ¿Se quedará en mi cuerpo para siempre?\". ¿Qué respuesta encaja con tu papel y lo aprendido?",
        "help": "¿Qué puedes explicar en términos generales y qué requiere evaluación sobre su caso?",
        "feedback": {
          "correct": "Diste información general sobre el contraste. Las dudas específicas sobre su caso se llevan al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la sala de espera, la Sra. Marta pregunta: \"¿El contraste es radiactivo? ¿Se quedará en mi cuerpo para siempre?\". ¿Qué respuesta encaja con tu papel y lo aprendido?",
        "options": {
          "option:rtg-2026:m09:aula-02:i5:a": {
            "label": "\"Puede quedarse tranquila, no existe ningún riesgo\".",
            "explanation": "No puedes garantizar riesgo cero. Recuerda qué explica la lección sobre lo que hace el contraste."
          },
          "option:rtg-2026:m09:aula-02:i5:b": {
            "label": "\"Es un poco radiactivo, pero se elimina rápido\".",
            "explanation": "Los medios de contraste de esta lección no emiten radiación. Recuerda cómo modifican la imagen."
          },
          "option:rtg-2026:m09:aula-02:i5:c": {
            "label": "\"No emite radiación ni tiñe el cuerpo de forma permanente\".",
            "explanation": "Diste información general sobre el contraste. Las dudas específicas sobre su caso se llevan al equipo."
          },
          "option:rtg-2026:m09:aula-02:i5:d": {
            "label": "\"Tendrá que preguntarle al médico, yo no puedo decirle\".",
            "explanation": "Puedes responder una duda general sobre cómo funciona el contraste y derivar al equipo las preguntas sobre su caso."
          }
        }
      },
      "step:rtg-2026:m09:aula-02:fecho": {
        "kind": "presentation",
        "title": "Finalidad y responsabilidades",
        "body": "Ahora puedes explicar por qué se usa el medio de contraste y quién responde por cada etapa. El médico radiólogo define la indicación y la prescripción, el equipo habilitado lo administra bajo supervisión y tu papel es verificar, comunicar y observar.",
        "dialogue": {
          "lines": [
            {
              "text": "Saber qué hace el contraste te ayuda a notar cuando algo no coincide con el plan. Lleva esa observación al equipo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m09:aula-03": {
      "step:rtg-2026:m09:aula-03:abertura": {
        "kind": "presentation",
        "title": "Evaluación previa y comunicación de riesgos",
        "body": "Reconocer qué información de la evaluación previa necesita el equipo de imagen antes de un examen con contraste.",
        "dialogue": {
          "setting": "Sala de evaluación previa del servicio docente",
          "lines": [
            {
              "text": "Soy alérgico a los camarones. Además, la última vez que me pusieron contraste me dio muchísima picazón.",
              "name": "Sr. Jorge"
            },
            {
              "text": "Los camarones tienen yodo, ¿no? Supongo que no puede recibir contraste."
            },
            {
              "text": "Duda, acabas de tomar una decisión. ¿Era esa tu tarea en la evaluación previa?"
            },
            {
              "text": "¿Cuál es tu papel en la evaluación previa? Piensa qué necesita escuchar el equipo de ti."
            }
          ]
        }
      },
      "step:rtg-2026:m09:aula-03:conceito": {
        "kind": "presentation",
        "title": "Lo que el equipo necesita saber",
        "body": "Los servicios realizan una evaluación previa antes de un examen con contraste. Informa reacciones previas a contrastes, alergias, asma, enfermedad renal, diabetes, medicamentos actuales, afecciones cardíacas o tiroideas, posible embarazo y lactancia. El manual del ACR señala que una reacción previa al mismo tipo de contraste es el factor de mayor peso, y que la alergia a los mariscos no conlleva más riesgo que otras alergias. El equipo valora estos datos y decide si el examen continúa y cómo hacerlo. Haz las preguntas del cuestionario, anota las palabras del paciente (incluido \"no sé\") e informa antes de seguir.",
        "keyPoints": [
          "Informa reacciones previas, alergias, asma, enfermedad renal, diabetes, afecciones cardíacas o tiroideas y posible embarazo.",
          "Registra lo que escuchas y comunícalo al equipo para su valoración.",
          "Si el paciente dice \"no sé\", anota exactamente esa respuesta."
        ]
      },
      "interaction:rtg-2026:m09:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la primera unidad, una paciente dijo antes de una radiografía que tenía retraso menstrual. ¿Qué debías hacer?",
        "help": "¿Qué permite hacer al equipo una pausa oportuna?",
        "feedback": {
          "correct": "Un posible embarazo requiere hacer una pausa y consultar al equipo. La misma lógica aplica en la evaluación previa al contraste.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la primera unidad, una paciente dijo antes de una radiografía que tenía retraso menstrual. ¿Qué debías hacer?",
        "options": {
          "option:rtg-2026:m09:aula-03:i1:a": {
            "label": "Hacer una pausa y consultar al equipo.",
            "explanation": "Un posible embarazo requiere hacer una pausa y consultar al equipo. La misma lógica aplica en la evaluación previa al contraste."
          },
          "option:rtg-2026:m09:aula-03:i1:b": {
            "label": "Cancelar el examen de inmediato.",
            "explanation": "Hacer una pausa da tiempo al equipo para valorar la información y decidir qué hacer."
          },
          "option:rtg-2026:m09:aula-03:i1:c": {
            "label": "Agregar un delantal plomado y continuar.",
            "explanation": "Añadir blindaje y seguir sería decidir sin el equipo. Piensa qué información debes comunicar."
          },
          "option:rtg-2026:m09:aula-03:i1:d": {
            "label": "No decir nada para no preocupar a la paciente.",
            "explanation": "Callar la información privaría al equipo de datos necesarios. Recuerda la verificación de seguridad de la primera unidad."
          }
        }
      },
      "interaction:rtg-2026:m09:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada frase del paciente con el campo correspondiente del cuestionario de seguridad.",
        "help": "Los pacientes usan sus propias palabras. ¿Qué están describiendo?",
        "feedback": {
          "correct": "Relacionaste las palabras de cada paciente con el campo que el equipo necesita revisar.",
          "incorrect": "Escucha la pista de cada frase: un examen previo, función renal, respiración o posible embarazo."
        },
        "prompt": "Asocia cada frase del paciente con el campo correspondiente del cuestionario de seguridad.",
        "pairs": {
          "pair:rtg-2026:m09:aula-03:i2:1": {
            "left": "\"La última vez me picó todo el cuerpo\".",
            "right": "Reacción previa al contraste"
          },
          "pair:rtg-2026:m09:aula-03:i2:2": {
            "left": "\"Hago hemodiálisis tres veces por semana\".",
            "right": "Enfermedad renal"
          },
          "pair:rtg-2026:m09:aula-03:i2:3": {
            "left": "\"Uso un inhalador cuando empiezo con sibilancias\".",
            "right": "Asma"
          },
          "pair:rtg-2026:m09:aula-03:i2:4": {
            "left": "\"Tengo retraso menstrual\".",
            "right": "Posible embarazo"
          }
        }
      },
      "interaction:rtg-2026:m09:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces con esta información?",
        "help": "El equipo necesita el dato completo para valorar su relevancia.",
        "feedback": {
          "correct": "Anotaste su respuesta y dejaste que el equipo decida si el examen continúa y cómo hacerlo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces con esta información?",
        "context": "El Sr. Jorge refiere alergia a los mariscos. Duda comenta en voz alta que, por el yodo, no podrá recibir contraste yodado. Él se preocupa y pregunta si vino en vano. Todavía tienes el cuestionario contigo.",
        "options": {
          "option:rtg-2026:m09:aula-03:i3:a": {
            "label": "Decirle que su examen queda cancelado.",
            "explanation": "Cancelar sería decidir en lugar del médico. El manual del ACR señala que la alergia a los mariscos no pesa más que otras alergias. Recuerda tu papel."
          },
          "option:rtg-2026:m09:aula-03:i3:b": {
            "label": "Omitirlo en el formulario porque los mariscos no cuentan.",
            "explanation": "Omitirlo sería juzgar por el equipo. Registra la alergia para que el equipo la valore."
          },
          "option:rtg-2026:m09:aula-03:i3:c": {
            "label": "Registrar la alergia e informarla al equipo.",
            "explanation": "Anotaste su respuesta y dejaste que el equipo decida si el examen continúa y cómo hacerlo."
          },
          "option:rtg-2026:m09:aula-03:i3:d": {
            "label": "Asegurarle que no existe ningún riesgo con el contraste.",
            "explanation": "No puedes garantizar riesgo cero. ¿Qué te corresponde hacer con el dato que compartió?"
          }
        }
      },
      "interaction:rtg-2026:m09:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces al escuchar esto?",
        "help": "Su relato cambia lo que sabe el equipo. ¿Quién debe oírlo antes de la inyección?",
        "feedback": {
          "correct": "Una reacción previa es un factor de riesgo principal. Hiciste una pausa e hiciste llegar el dato a quienes deciden.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces al escuchar esto?",
        "context": "El cuestionario de seguridad de la Sra. Marta traído de recepción indica que nunca tuvo una reacción al contraste. Ya en la sala de imagen, comenta que sintió falta de aire tras una inyección en otro hospital. El acceso venoso está listo y la agenda va retrasada.",
        "options": {
          "option:rtg-2026:m09:aula-03:i4:a": {
            "label": "Seguir porque el formulario ya estaba firmado.",
            "explanation": "Su relato contradice el formulario. Informa cualquier dato nuevo de riesgo antes de continuar."
          },
          "option:rtg-2026:m09:aula-03:i4:b": {
            "label": "Pausar, informar lo que dijo y esperar al equipo.",
            "explanation": "Una reacción previa es un factor de riesgo principal. Hiciste una pausa e hiciste llegar el dato a quienes deciden."
          },
          "option:rtg-2026:m09:aula-03:i4:c": {
            "label": "Corregir el cuestionario y seguir con el examen.",
            "explanation": "Corregir el papel sin avisar deja al equipo sin conocer el dato nuevo, que requiere valoración."
          },
          "option:rtg-2026:m09:aula-03:i4:d": {
            "label": "Preguntarle si prefiere cancelar el examen de hoy.",
            "explanation": "Eso trasladaría a la paciente una valoración que corresponde al equipo. Piensa qué hacer con el dato nuevo."
          }
        }
      },
      "interaction:rtg-2026:m09:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Antes de una RM simulada con contraste con gadolinio, el Sr. Jorge dice: \"Mis riñones no funcionan muy bien, estoy en control\". Duda dice que eso solo importa en TC. ¿Qué haces?",
        "help": "¿La evaluación previa aplica solo a un tipo de contraste?",
        "feedback": {
          "correct": "Documentaste el dato y lo comunicaste a tiempo. El equipo evalúa la función renal frente al plan de contraste.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Antes de una RM simulada con contraste con gadolinio, el Sr. Jorge dice: \"Mis riñones no funcionan muy bien, estoy en control\". Duda dice que eso solo importa en TC. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m09:aula-03:i5:a": {
            "label": "Darle la razón a Duda y seguir con la preparación.",
            "explanation": "La enfermedad renal también importa al valorar el contraste con gadolinio. Asegúrate de que el equipo conozca su relato."
          },
          "option:rtg-2026:m09:aula-03:i5:b": {
            "label": "Decirle que hoy no podrá hacerse el examen.",
            "explanation": "El equipo decide si suspende el examen. Recuerda tu papel en la evaluación previa."
          },
          "option:rtg-2026:m09:aula-03:i5:c": {
            "label": "Anotarlo y comentarlo con el equipo después del examen.",
            "explanation": "El equipo necesita esa información antes de decidir cómo proceder."
          },
          "option:rtg-2026:m09:aula-03:i5:d": {
            "label": "Registrarlo y avisar al equipo antes de seguir.",
            "explanation": "Documentaste el dato y lo comunicaste a tiempo. El equipo evalúa la función renal frente al plan de contraste."
          }
        }
      },
      "step:rtg-2026:m09:aula-03:fecho": {
        "kind": "presentation",
        "title": "Entregar el relato completo al equipo",
        "body": "Ahora puedes reconocer qué necesita valorar el equipo antes de un examen con contraste. Registra lo que dice el paciente y comunícalo a tiempo. Deja la autorización, la valoración de riesgos y el consejo sobre el caso al equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "Una buena evaluación previa permite que el equipo decida con la misma información que escuchaste tú."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m09:aula-04": {
      "step:rtg-2026:m09:aula-04:abertura": {
        "kind": "presentation",
        "title": "Antes, durante y después del contraste",
        "body": "Ordenar los cuidados de antes, durante y después del contraste según la secuencia de un protocolo aprobado.",
        "dialogue": {
          "setting": "Sala de TC del servicio docente",
          "lines": [
            {
              "text": "Con contraste intravenoso, piensa en antes, durante y después. Saltarse una verificación al inicio complica todo lo demás."
            },
            {
              "text": "¿Y qué pasa después? ¿El paciente no se marcha apenas terminamos las imágenes?"
            },
            {
              "text": "Todavía hay un periodo de observación antes del alta, tal como exige el protocolo de este servicio."
            },
            {
              "text": "Si armaras una lista de verificación, ¿qué iría en cada una de las tres etapas?"
            }
          ]
        }
      },
      "step:rtg-2026:m09:aula-04:conceito": {
        "kind": "presentation",
        "title": "Tres etapas del protocolo",
        "body": "En esta simulación, primero confirma la identidad del paciente y que el equipo haya revisado la evaluación previa. Explica qué puede esperar: el contraste yodado intravenoso suele causar calor y sabor metálico durante unos minutos. Pídele que avise si siente dolor o hinchazón en el brazo. Durante la inyección, observa al paciente y el sitio de punción mientras el personal autorizado administra el contraste. Después, mantenlo en observación durante el tiempo del protocolo; el manual del ACR indica que casi todas las reacciones potencialmente mortales ocurren en los primeros 20 minutos. Cierra con indicaciones al alta y registro.",
        "keyPoints": [
          "Antes: verifica identidad y revisión previa; explica qué esperar y qué avisar.",
          "Durante: observa al paciente y el sitio de punción.",
          "Después: observa durante el tiempo del protocolo, da indicaciones y registra."
        ]
      },
      "interaction:rtg-2026:m09:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección de evaluación previa anotaste las respuestas del paciente. ¿Qué debe ocurrir con ellas antes de administrar el contraste?",
        "help": "¿Quién necesita la información previa para tomar una decisión?",
        "feedback": {
          "correct": "El equipo recibe y revisa las respuestas antes de administrar el contraste. Es una de las comprobaciones previas.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección de evaluación previa anotaste las respuestas del paciente. ¿Qué debe ocurrir con ellas antes de administrar el contraste?",
        "options": {
          "option:rtg-2026:m09:aula-04:i1:a": {
            "label": "Archivarlas junto a los papeles del examen.",
            "explanation": "Archivarlas solo las guarda disponibles. Piensa quién debe revisar esas respuestas."
          },
          "option:rtg-2026:m09:aula-04:i1:b": {
            "label": "Leerlas en voz alta frente al paciente.",
            "explanation": "Releerlas puede confirmar los datos, pero ¿quién valora su importancia?"
          },
          "option:rtg-2026:m09:aula-04:i1:c": {
            "label": "Resumirlas en una valoración redactada por ti.",
            "explanation": "Valorar el riesgo es responsabilidad del equipo. Piensa quién necesita las respuestas del paciente."
          },
          "option:rtg-2026:m09:aula-04:i1:d": {
            "label": "Que el equipo responsable las haya revisado.",
            "explanation": "El equipo recibe y revisa las respuestas antes de administrar el contraste. Es una de las comprobaciones previas."
          }
        }
      },
      "interaction:rtg-2026:m09:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los cuidados del primero al último.",
        "help": "Separa los pasos en antes, durante y después. ¿Qué verificación va primero?",
        "feedback": {
          "correct": "Antes verificas identidad y evaluación previa y explicas; durante observas la inyección; después continúas observando, das indicaciones y registras.",
          "incorrect": "Agrupa los pasos según ocurran antes de la inyección, durante ella o después."
        },
        "prompt": "Ordena los cuidados del primero al último.",
        "items": {
          "item:rtg-2026:m09:aula-04:i2:5": "Observar, dar indicaciones al alta y registrar",
          "item:rtg-2026:m09:aula-04:i2:3": "Explicar qué esperar y qué síntomas avisar",
          "item:rtg-2026:m09:aula-04:i2:4": "Observar al paciente y el sitio de punción al inyectar",
          "item:rtg-2026:m09:aula-04:i2:1": "Verificar la identidad con dos identificadores",
          "item:rtg-2026:m09:aula-04:i2:2": "Comprobar que el equipo revisó la evaluación previa"
        }
      },
      "interaction:rtg-2026:m09:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada etapa con el cuidado que indica el protocolo de esta lección.",
        "help": "¿Cuándo necesita saber el paciente qué síntomas debe avisar?",
        "feedback": {
          "correct": "Explicaste qué avisar antes de inyectar, observaste durante y después, y diste indicaciones y registraste al alta.",
          "incorrect": "Explica qué avisar antes de la inyección y mantén la observación tras terminar las imágenes."
        },
        "prompt": "Asocia cada etapa con el cuidado que indica el protocolo de esta lección.",
        "pairs": {
          "pair:rtg-2026:m09:aula-04:i3:1": {
            "left": "Antes de la inyección",
            "right": "Pedir al paciente que avise dolor o hinchazón en el brazo"
          },
          "pair:rtg-2026:m09:aula-04:i3:2": {
            "left": "Durante la inyección",
            "right": "Observar al paciente y el sitio de punción"
          },
          "pair:rtg-2026:m09:aula-04:i3:3": {
            "left": "Justo tras las imágenes",
            "right": "Continuar en observación el tiempo del protocolo"
          },
          "pair:rtg-2026:m09:aula-04:i3:4": {
            "left": "Al alta",
            "right": "Repasar las indicaciones y registrar la atención"
          }
        }
      },
      "interaction:rtg-2026:m09:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cómo respondes a su pedido de retirarse?",
        "help": "El protocolo exige un periodo de observación. ¿Quién puede decidir si se hace una excepción?",
        "feedback": {
          "correct": "Casi todas las reacciones potencialmente mortales ocurren en los primeros 20 minutos. Seguiste el protocolo y llevaste su pedido a quien puede decidir.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo respondes a su pedido de retirarse?",
        "context": "Terminó la TC con contraste del Sr. Jorge. Se siente bien y dice que su autobús sale en diez minutos. El protocolo simulado exige un periodo de observación antes del alta y aún tiene la vía intravenosa colocada. Caio está en la sala contigua.",
        "options": {
          "option:rtg-2026:m09:aula-04:i4:a": {
            "label": "Explicar el periodo de observación y avisar a Caio.",
            "explanation": "Casi todas las reacciones potencialmente mortales ocurren en los primeros 20 minutos. Seguiste el protocolo y llevaste su pedido a quien puede decidir."
          },
          "option:rtg-2026:m09:aula-04:i4:b": {
            "label": "Dejarlo marchar porque se siente bien.",
            "explanation": "Sentirse bien ahora no predice los minutos siguientes. Recuerda por qué el protocolo exige observación."
          },
          "option:rtg-2026:m09:aula-04:i4:c": {
            "label": "Retirarle la vía intravenosa para que alcance el autobús.",
            "explanation": "El personal autorizado retira la vía intravenosa al final de la observación. Piensa quién debe conocer su pedido."
          },
          "option:rtg-2026:m09:aula-04:i4:d": {
            "label": "Pedirle que espere sin explicarle el motivo.",
            "explanation": "Explicar la espera forma parte del cuidado, y el equipo decide cuándo puede retirarse."
          }
        }
      },
      "interaction:rtg-2026:m09:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Antes de una RM simulada con contraste con gadolinio, Duda dice que la evaluación previa y la explicación son solo para TC. ¿Qué paso sigue aplicando antes?",
        "help": "¿Cambian las tres etapas cuando cambias de equipo?",
        "feedback": {
          "correct": "Verifica identidad, confirma que el equipo revisó la evaluación previa y explica qué esperar antes de todo contraste intravenoso, también en RM.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Antes de una RM simulada con contraste con gadolinio, Duda dice que la evaluación previa y la explicación son solo para TC. ¿Qué paso sigue aplicando antes?",
        "options": {
          "option:rtg-2026:m09:aula-04:i5:a": {
            "label": "Ninguno, porque la RM usa otro medio de contraste.",
            "explanation": "El medio de contraste cambia, pero las etapas de cuidado siguen vigentes."
          },
          "option:rtg-2026:m09:aula-04:i5:b": {
            "label": "Solo comprobar la hora de la cita.",
            "explanation": "Piensa en los pasos que preparan al paciente con seguridad antes de la inyección."
          },
          "option:rtg-2026:m09:aula-04:i5:c": {
            "label": "Confirmar la revisión previa y explicar el examen.",
            "explanation": "Verifica identidad, confirma que el equipo revisó la evaluación previa y explica qué esperar antes de todo contraste intravenoso, también en RM."
          },
          "option:rtg-2026:m09:aula-04:i5:d": {
            "label": "Solo revisar el brazo después de inyectar.",
            "explanation": "La observación corresponde al durante y al después. Piensa qué debe ocurrir antes."
          }
        }
      },
      "step:rtg-2026:m09:aula-04:fecho": {
        "kind": "presentation",
        "title": "Antes, durante y después",
        "body": "Ahora puedes ordenar los cuidados de un examen con contraste: verificar y explicar antes, observar durante la inyección y respetar el periodo de observación después. A continuación practicarás cómo actuar si surge algo inesperado.",
        "dialogue": {
          "lines": [
            {
              "text": "Dedica un momento a decirle al paciente qué debe avisar. Eso le da una forma clara de hablar."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m09:aula-05": {
      "step:rtg-2026:m09:aula-05:abertura": {
        "kind": "presentation",
        "title": "Reconocer una posible reacción y pedir ayuda",
        "body": "Reconocer un síntoma nuevo tras el contraste, hacer una pausa y entregar un relato claro al equipo.",
        "dialogue": {
          "setting": "Sala de observación del servicio docente",
          "lines": [
            {
              "text": "Me empezó a picar el cuello. Además siento la voz rara.",
              "name": "Sra. Marta"
            },
            {
              "text": "Tal vez está nerviosa. ¿Le traigo un poco de agua?"
            },
            {
              "text": "Duda, dime qué ves y escuchas ahora mismo. Usa solo lo que puedes observar."
            },
            {
              "text": "Apareció un síntoma nuevo tras el contraste. ¿Qué haces primero?"
            }
          ]
        }
      },
      "step:rtg-2026:m09:aula-05:conceito": {
        "kind": "presentation",
        "title": "Detenerse, llamar, quedarse e informar",
        "body": "Informa de inmediato cualquier síntoma nuevo tras el contraste: ronchas, picazón, hinchazón facial, estornudos, congestión nasal, ronquera, opresión en la garganta, sibilancias, falta de aire, mareo, sudor frío, vómitos persistentes o dolor e hinchazón en el sitio de punción. Un síntoma puede empeorar. Haz una pausa y avisa a quien administra el contraste. Llama al equipo por el canal indicado por el servicio, quédate con el paciente e informa qué observaste y cuándo comenzó. El equipo valora al paciente y decide si requiere medicación. Después registra el evento mediante el proceso de notificación de seguridad del paciente.",
        "keyPoints": [
          "Informa de inmediato todo síntoma nuevo tras el contraste, aunque parezca leve.",
          "Detenerse, llamar, quedarse e informar, en ese orden.",
          "Describe lo observado; deja el diagnóstico y la medicación al equipo."
        ]
      },
      "interaction:rtg-2026:m09:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior viste las tres etapas de cuidado. ¿Cuál era tu tarea durante la inyección de contraste intravenoso?",
        "help": "¿Qué debes estar vigilando en ese momento?",
        "feedback": {
          "correct": "Mantener la atención te permite notar a tiempo los signos que practicarás responder en esta lección.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior viste las tres etapas de cuidado. ¿Cuál era tu tarea durante la inyección de contraste intravenoso?",
        "options": {
          "option:rtg-2026:m09:aula-05:i1:a": {
            "label": "Terminar el registro para agilizar el alta.",
            "explanation": "El registro va después. Piensa qué haces durante la inyección."
          },
          "option:rtg-2026:m09:aula-05:i1:b": {
            "label": "Verificar la solicitud con el médico radiólogo.",
            "explanation": "La solicitud se verifica antes de inyectar. ¿Qué revisas mientras entra el contraste?"
          },
          "option:rtg-2026:m09:aula-05:i1:c": {
            "label": "Observar al paciente y el sitio de punción.",
            "explanation": "Mantener la atención te permite notar a tiempo los signos que practicarás responder en esta lección."
          },
          "option:rtg-2026:m09:aula-05:i1:d": {
            "label": "Ajustar el flujo del inyector en el monitor.",
            "explanation": "El integrante autorizado del equipo controla la inyección. Recuerda qué te corresponde durante ella."
          }
        }
      },
      "interaction:rtg-2026:m09:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: A la Sra. Marta le aparecen ronchas rojas en el cuello justo después del contraste. Ordena tus acciones según esta lección.",
        "help": "¿Qué puede esperar hasta que llegue el equipo: el registro o pedir ayuda?",
        "feedback": {
          "correct": "Detenerte, llamar, quedarte e informar; registrar después. Llamar a tiempo permite que el equipo llegue antes.",
          "incorrect": "Primero detente y avisa a quien administra el contraste, luego llama por ayuda. El registro va al final."
        },
        "prompt": "A la Sra. Marta le aparecen ronchas rojas en el cuello justo después del contraste. Ordena tus acciones según esta lección.",
        "items": {
          "item:rtg-2026:m09:aula-05:i2:3": "Quedarte con la paciente, observando y hablando con ella",
          "item:rtg-2026:m09:aula-05:i2:4": "Informar qué observaste y cuándo comenzó",
          "item:rtg-2026:m09:aula-05:i2:2": "Llamar al equipo por el canal indicado por el servicio",
          "item:rtg-2026:m09:aula-05:i2:5": "Registrar el evento según el proceso del servicio",
          "item:rtg-2026:m09:aula-05:i2:1": "Detener lo que haces y avisar a quien inyecta"
        }
      },
      "interaction:rtg-2026:m09:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada frase del paciente con la observación que informas al equipo.",
        "help": "Imagina al equipo al teléfono: dile qué ves, dónde está y cuándo empezó.",
        "feedback": {
          "correct": "Tradujiste cada relato en hechos observables. Esa es la información que necesita el equipo.",
          "incorrect": "Busca la descripción que refleje lo que ves o escuchas en cada caso."
        },
        "prompt": "Asocia cada frase del paciente con la observación que informas al equipo.",
        "pairs": {
          "pair:rtg-2026:m09:aula-05:i3:1": {
            "left": "\"Me duele el brazo y se está hinchando aquí\".",
            "right": "Dolor e hinchazón en el sitio de punción"
          },
          "pair:rtg-2026:m09:aula-05:i3:2": {
            "left": "\"Me pica todo, mire estas ronchas\".",
            "right": "Ronchas con picazón en la piel"
          },
          "pair:rtg-2026:m09:aula-05:i3:3": {
            "left": "\"Siento la garganta apretada\".",
            "right": "Opresión en la garganta y ronquera"
          },
          "pair:rtg-2026:m09:aula-05:i3:4": {
            "left": "\"Me estoy mareando, se me oscurece todo\".",
            "right": "Mareo, sudor frío y sensación de desmayo"
          }
        }
      },
      "interaction:rtg-2026:m09:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué debes hacer ahora?",
        "help": "Quien controla la inyección todavía no ha visto lo que tú viste.",
        "feedback": {
          "correct": "Dolor o hinchazón en el sitio de punción son motivo para detenerla. Avisaste a quien administra sin tocar la vía intravenosa.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué debes hacer ahora?",
        "context": "El Sr. Jorge está recibiendo contraste. Dice que le duele el brazo y notas hinchazón junto al sitio de punción. Caio administra el contraste y se giró hacia el monitor. Faltan segundos para la adquisición.",
        "options": {
          "option:rtg-2026:m09:aula-05:i4:a": {
            "label": "Esperar la adquisición para no desperdiciar el examen.",
            "explanation": "Esperar puede permitir que salga más contraste fuera de la vena. Dolor o hinchazón en el sitio exigen detener la inyección."
          },
          "option:rtg-2026:m09:aula-05:i4:b": {
            "label": "Avisar a Caio para detener la inyección.",
            "explanation": "Dolor o hinchazón en el sitio de punción son motivo para detenerla. Avisaste a quien administra sin tocar la vía intravenosa."
          },
          "option:rtg-2026:m09:aula-05:i4:c": {
            "label": "Masajear su brazo para dispersar el líquido.",
            "explanation": "Masajear el sitio sería tratarlo por tu cuenta. Recuerda cuál es el primer paso."
          },
          "option:rtg-2026:m09:aula-05:i4:d": {
            "label": "Retirarle tú mismo la vía intravenosa del brazo.",
            "explanation": "El equipo decide cómo manejar la vía intravenosa. ¿Quién debe enterarse primero de lo que viste?"
          }
        }
      },
      "interaction:rtg-2026:m09:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cómo actúas ante la ronquera y la oferta de la hija?",
        "help": "¿Qué indica la lección cuando alguien presenta ronquera después del contraste?",
        "feedback": {
          "correct": "Pediste ayuda por el canal indicado por el servicio y te quedaste con ella. El equipo decide si se administra medicación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo actúas ante la ronquera y la oferta de la hija?",
        "context": "En la sala de espera durante la observación, la Sra. Marta queda ronca y dice que le raspa la garganta. No hay nadie más del equipo cerca. Su hija ofrece una pastilla para alergias que trajo de casa.",
        "options": {
          "option:rtg-2026:m09:aula-05:i5:a": {
            "label": "Llamar de inmediato al equipo y quedarte con ella.",
            "explanation": "Pediste ayuda por el canal indicado por el servicio y te quedaste con ella. El equipo decide si se administra medicación."
          },
          "option:rtg-2026:m09:aula-05:i5:b": {
            "label": "Aceptar la pastilla porque probablemente no haga daño.",
            "explanation": "Dar o aprobar medicación es una decisión clínica. Tu papel es llamar, quedarte e informar."
          },
          "option:rtg-2026:m09:aula-05:i5:c": {
            "label": "Llevarlas afuera para que tome aire fresco.",
            "explanation": "Salir alejaría a la paciente del equipo que viene a atenderla."
          },
          "option:rtg-2026:m09:aula-05:i5:d": {
            "label": "Anotar la hora e informarlo al final del turno.",
            "explanation": "Informar después permitiría que el síntoma avance sin valoración. Infórmalo de inmediato."
          }
        }
      },
      "step:rtg-2026:m09:aula-05:fecho": {
        "kind": "presentation",
        "title": "Responder pronto e involucrar al equipo",
        "body": "Ahora puedes reconocer un signo inesperado tras el contraste, hacer una pausa, llamar al equipo y quedarte con el paciente. Describe qué observaste y cuándo comenzó. El equipo determina la causa y si se necesita medicación.",
        "dialogue": {
          "lines": [
            {
              "text": "El equipo necesita un relato claro de inmediato. Eso es justo lo que puedes darle."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m09:aula-06": {
      "step:rtg-2026:m09:aula-06:abertura": {
        "kind": "presentation",
        "title": "Superar barreras de acceso",
        "body": "Mantener las verificaciones obligatorias de un examen con contraste cuando el paciente enfrenta una barrera de comunicación o acceso.",
        "dialogue": {
          "setting": "Recepción de TC del servicio docente",
          "lines": [
            {
              "text": "La Sra. Marta es sorda. Vino con su hija de catorce años. ¿Le hago las preguntas de la evaluación previa a su hija?"
            },
            {
              "text": "Su hija puede ayudar. ¿Pero quién debe responder sobre los antecedentes de salud de la Sra. Marta?"
            },
            {
              "text": "Lo escribí aquí. Quiero saber qué me van a hacer.",
              "name": "Sra. Marta"
            },
            {
              "text": "Seguimos necesitando cada verificación. ¿Cómo podemos hacerlas accesibles para ella?"
            }
          ]
        }
      },
      "step:rtg-2026:m09:aula-06:conceito": {
        "kind": "presentation",
        "title": "Hacer accesible cada verificación",
        "body": "Las barreras físicas, comunicativas y actitudinales pueden limitar la participación del paciente. La Convención de la ONU sobre los Derechos de las Personas con Discapacidad exige formatos accesibles, como lengua de señas, braille o letra grande. La Declaración de Lisboa de la AMM exige consentimiento libre e informado. Dirígete directamente al paciente y usa intérprete, lectura en voz alta o escritura según corresponda. Identidad, evaluación previa, explicación y forma de avisar síntomas siguen siendo obligatorias. Si una barrera impide completar una verificación, haz una pausa y pide apoyo al equipo. Sin evaluación previa comprendida, el examen con contraste no continúa.",
        "keyPoints": [
          "Habla directamente al paciente y usa su forma preferida de comunicación.",
          "Verifica identidad, completa la evaluación previa, explica el examen y acuerda cómo avisar síntomas.",
          "Si una barrera impide una verificación obligatoria, haz una pausa y pide apoyo."
        ]
      },
      "interaction:rtg-2026:m09:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: El Sr. Jorge llega con su pulsera de identificación. ¿Qué comparas para verificar su identidad?",
        "help": "¿Cuántos identificadores compruebas y con qué los comparas?",
        "feedback": {
          "correct": "Compara al menos dos identificadores del paciente con el registro antes de cualquier atención.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "El Sr. Jorge llega con su pulsera de identificación. ¿Qué comparas para verificar su identidad?",
        "options": {
          "option:rtg-2026:m09:aula-06:i1:a": {
            "label": "El número de sala y la agenda del día.",
            "explanation": "La sala y la agenda dicen dónde y cuándo. ¿Qué datos identifican al Sr. Jorge?"
          },
          "option:rtg-2026:m09:aula-06:i1:b": {
            "label": "Dos identificadores del paciente con el registro.",
            "explanation": "Compara al menos dos identificadores del paciente con el registro antes de cualquier atención."
          },
          "option:rtg-2026:m09:aula-06:i1:c": {
            "label": "El nombre que dio su acompañante en recepción.",
            "explanation": "Un acompañante puede ayudar, pero igual debes comparar identificadores con el registro."
          },
          "option:rtg-2026:m09:aula-06:i1:d": {
            "label": "El color de la pulsera y el del formulario.",
            "explanation": "Un color no identifica al paciente. Piensa qué dos identificadores debes comprobar."
          }
        }
      },
      "interaction:rtg-2026:m09:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada situación con el recurso que mantiene al paciente informado y participante.",
        "help": "¿Dónde se dificulta la comunicación o el acceso?",
        "feedback": {
          "correct": "Cada apoyo permite que el paciente reciba la información y participe en las decisiones.",
          "incorrect": "Identifica la barrera en cada caso: audición, visión, movilidad o lectura. ¿Qué apoyo la atiende?"
        },
        "prompt": "Asocia cada situación con el recurso que mantiene al paciente informado y participante.",
        "pairs": {
          "pair:rtg-2026:m09:aula-06:i2:1": {
            "left": "Paciente sorda que usa lengua de señas",
            "right": "Un intérprete de lengua de señas"
          },
          "pair:rtg-2026:m09:aula-06:i2:2": {
            "left": "Paciente con baja visión",
            "right": "Letra grande o lectura en voz alta del formulario"
          },
          "pair:rtg-2026:m09:aula-06:i2:3": {
            "left": "Paciente que usa silla de ruedas",
            "right": "Camino despejado y apoyo del equipo en los traslados"
          },
          "pair:rtg-2026:m09:aula-06:i2:4": {
            "left": "Paciente con dificultad para leer",
            "right": "Explicación en lenguaje sencillo comprobando la comprensión"
          }
        }
      },
      "interaction:rtg-2026:m09:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces con las respuestas de la hija?",
        "help": "¿Quién conoce los antecedentes de salud de la Sra. Marta y cómo pueden llegarle las preguntas?",
        "feedback": {
          "correct": "Dirigiste las preguntas a la paciente y solicitaste apoyo de comunicación antes de continuar.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces con las respuestas de la hija?",
        "context": "La Sra. Marta es sorda y usa lengua de señas. Su hija adolescente responde por su cuenta las preguntas previas al contraste: \"Ella no tiene nada de eso, puede marcar no en todo\". La Sra. Marta mira sin saber qué estás preguntando.",
        "options": {
          "option:rtg-2026:m09:aula-06:i3:a": {
            "label": "Aceptar las respuestas porque su hija la conoce bien.",
            "explanation": "Su hija puede desconocer detalles y a la Sra. Marta no se le preguntó. Dirige las preguntas a la paciente."
          },
          "option:rtg-2026:m09:aula-06:i3:b": {
            "label": "Marcar \"no\" en todo para evitar retrasos.",
            "explanation": "Esas respuestas no provienen de la paciente. Piensa qué necesitas para completar la evaluación previa."
          },
          "option:rtg-2026:m09:aula-06:i3:c": {
            "label": "Hablar más fuerte y despacio mirando a la Sra. Marta.",
            "explanation": "Subir el volumen no le da acceso a las preguntas en lengua de señas. Usa un medio que comprenda."
          },
          "option:rtg-2026:m09:aula-06:i3:d": {
            "label": "Dirigirte a ella y pedir intérprete de lengua de señas.",
            "explanation": "Dirigiste las preguntas a la paciente y solicitaste apoyo de comunicación antes de continuar."
          }
        }
      },
      "interaction:rtg-2026:m09:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces antes de la inyección?",
        "help": "¿Puede avisar dolor sin hablar? ¿Qué señal podría usar?",
        "feedback": {
          "correct": "Señalaste el paso faltante y ayudaste al equipo a acordar una señal que él pueda hacer. Levantar la otra mano es un ejemplo de esta lección.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces antes de la inyección?",
        "context": "El Sr. Jorge tiene dificultad para hablar tras un accidente cerebrovascular y tiene indicado contraste intravenoso. Las guías advierten que la extravasación es más frecuente cuando hay barreras de comunicación. El equipo casi está listo y nadie acordó con él cómo avisará si le duele el brazo.",
        "options": {
          "option:rtg-2026:m09:aula-06:i4:a": {
            "label": "Continuar porque el inyector tiene alarma de presión.",
            "explanation": "Una alarma no sustituye el aviso del paciente. Acuerda una señal para avisar dolor antes de inyectar."
          },
          "option:rtg-2026:m09:aula-06:i4:b": {
            "label": "Pedir a su esposa que hable por él desde la sala de espera.",
            "explanation": "Ella no puede ver su brazo desde la sala de espera. Piensa cómo puede él avisar el dolor al instante."
          },
          "option:rtg-2026:m09:aula-06:i4:c": {
            "label": "Avisar al equipo y acordar una señal con él.",
            "explanation": "Señalaste el paso faltante y ayudaste al equipo a acordar una señal que él pueda hacer. Levantar la otra mano es un ejemplo de esta lección."
          },
          "option:rtg-2026:m09:aula-06:i4:d": {
            "label": "Omitir la explicación porque le cuesta hablar.",
            "explanation": "La dificultad para hablar no implica falta de comprensión. El paciente igual necesita una explicación comprensible."
          }
        }
      },
      "interaction:rtg-2026:m09:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: El Sr. Jorge tiene baja visión. Su formulario de consentimiento para contraste está firmado, pero dice que no pudo leer nada. ¿Qué haces?",
        "help": "¿Qué hace que un consentimiento sea informado?",
        "feedback": {
          "correct": "El consentimiento libre e informado exige comprensión. Llevaste el problema a quienes pueden revisar la información con él.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "El Sr. Jorge tiene baja visión. Su formulario de consentimiento para contraste está firmado, pero dice que no pudo leer nada. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m09:aula-06:i5:a": {
            "label": "Avisar al equipo para que lean el formulario con él.",
            "explanation": "El consentimiento libre e informado exige comprensión. Llevaste el problema a quienes pueden revisar la información con él."
          },
          "option:rtg-2026:m09:aula-06:i5:b": {
            "label": "Continuar porque el formulario ya está firmado.",
            "explanation": "Una firma por sí sola no demuestra que comprendió. Recuerda qué hace que el consentimiento sea informado."
          },
          "option:rtg-2026:m09:aula-06:i5:c": {
            "label": "Resumir el formulario de memoria y continuar.",
            "explanation": "Un resumen de memoria podría omitir datos importantes. Pide al equipo que repase el formulario con él."
          },
          "option:rtg-2026:m09:aula-06:i5:d": {
            "label": "Pedir a su acompañante que lo lea y firme por él.",
            "explanation": "Que otra persona firme le quita la decisión. Necesita la información en un formato que pueda usar."
          }
        }
      },
      "step:rtg-2026:m09:aula-06:fecho": {
        "kind": "presentation",
        "title": "Las mismas verificaciones, accesibles",
        "body": "Ahora puedes verificar identidad, completar la evaluación previa, explicar el examen y acordar cómo avisar síntomas ante una barrera. Busca apoyo de comunicación y pide ayuda si una verificación no puede completarse. Así concluye la unidad de preparación y contraste.",
        "dialogue": {
          "lines": [
            {
              "text": "Una verificación accesible permite participar al paciente. Eso es lo que la hace válida."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m09:aula-01:c1": {
      "prompt": "En el formulario de preparación del Sr. Jorge, el campo de alergias está en blanco y ya está en la sala. ¿Qué puedes concluir?",
      "options": {
        "option:rtg-2026:m09:aula-01:c1:a": "Que no tiene alergias a medicamentos.",
        "option:rtg-2026:m09:aula-01:c1:b": "Que falta información y debe verificarse.",
        "option:rtg-2026:m09:aula-01:c1:c": "Que esa pregunta no aplica a este examen.",
        "option:rtg-2026:m09:aula-01:c1:d": "Que recepción ya lo comprobó y lo autorizó."
      },
      "feedback": {
        "correct": "Señala la información faltante y pide al equipo que la verifique antes de continuar.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m09:aula-01:c2": {
      "prompt": "Duda recuerda que este examen se hacía sin ayuno en otro hospital. ¿Dónde debe comprobar la preparación exigida en este servicio docente?",
      "options": {
        "option:rtg-2026:m09:aula-01:c2:a": "En lo que recuerda del otro hospital.",
        "option:rtg-2026:m09:aula-01:c2:b": "En lo que el paciente hizo antes de un examen previo.",
        "option:rtg-2026:m09:aula-01:c2:c": "En lo que suele hacer el turno de la noche.",
        "option:rtg-2026:m09:aula-01:c2:d": "En el protocolo aprobado de este servicio."
      },
      "feedback": {
        "correct": "Compara lo que relata el paciente con la preparación indicada en el protocolo local.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m09:aula-02:c1": {
      "prompt": "Antes de un estudio de esófago, el Sr. Jorge recibe un vaso de bario para tragar. ¿Qué función cumple?",
      "options": {
        "option:rtg-2026:m09:aula-02:c1:a": "Hace que el tubo digestivo se destaque en la imagen.",
        "option:rtg-2026:m09:aula-02:c1:b": "Protege al estómago contra la radiación.",
        "option:rtg-2026:m09:aula-02:c1:c": "Reemplaza el ayuno pedido en la preparación.",
        "option:rtg-2026:m09:aula-02:c1:d": "Calma al paciente antes de empezar el examen."
      },
      "feedback": {
        "correct": "El bario aumenta la atenuación de los rayos X y hace que el tubo digestivo destaque en la imagen.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m09:aula-02:c2": {
      "prompt": "Una compañera de simulación pregunta cuánto contraste va en la jeringa para el próximo paciente. ¿Qué puedes responder?",
      "options": {
        "option:rtg-2026:m09:aula-02:c2:a": "Usar la misma cantidad que en el paciente anterior.",
        "option:rtg-2026:m09:aula-02:c2:b": "Usar una cantidad menor para ir a lo seguro.",
        "option:rtg-2026:m09:aula-02:c2:c": "Revisar el volumen en la indicación o el protocolo.",
        "option:rtg-2026:m09:aula-02:c2:d": "Usar la cantidad que figura en la etiqueta del frasco."
      },
      "feedback": {
        "correct": "La indicación o el protocolo del servicio definen dosis y vía. Puedes remitir a tu compañera a esa fuente.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m09:aula-03:c1": {
      "prompt": "Tras informar que tiene asma, la Sra. Marta pregunta: \"¿Eso es peligroso?\". ¿Cómo puedes responder durante la evaluación previa?",
      "options": {
        "option:rtg-2026:m09:aula-03:c1:a": "\"No es nada, no tiene por qué preocuparse\".",
        "option:rtg-2026:m09:aula-03:c1:b": "\"Es grave, tendría que haberlo avisado antes\".",
        "option:rtg-2026:m09:aula-03:c1:c": "\"Alguien lo revisará con usted después del examen\".",
        "option:rtg-2026:m09:aula-03:c1:d": "\"Avisaré al equipo para que lo revise antes de seguir\"."
      },
      "feedback": {
        "correct": "Explicaste qué ocurrirá con la información sin alarmar ni hacer promesas.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m09:aula-03:c2": {
      "prompt": "Al preguntarle por enfermedad renal, el Sr. Jorge dice: \"No sé, nunca me hicieron análisis\". ¿Cómo lo documentas?",
      "options": {
        "option:rtg-2026:m09:aula-03:c2:a": "Anotar \"no sabe\" y avisar al equipo.",
        "option:rtg-2026:m09:aula-03:c2:b": "Marcar \"no\" porque no confirmó enfermedad renal.",
        "option:rtg-2026:m09:aula-03:c2:c": "Marcar \"sí\" para ir por el lado más seguro.",
        "option:rtg-2026:m09:aula-03:c2:d": "Dejar el campo vacío hasta que traiga un análisis."
      },
      "feedback": {
        "correct": "Documenta su respuesta tal como la dio. El equipo decide cómo manejar la incertidumbre.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m09:aula-04:c1": {
      "prompt": "Durante la inyección, la Sra. Marta refiere calor y sabor metálico, tal como se le explicó antes. ¿Qué haces?",
      "options": {
        "option:rtg-2026:m09:aula-04:c1:a": "Pedirle que guarde silencio hasta terminar el examen.",
        "option:rtg-2026:m09:aula-04:c1:b": "Desconectar su vía intravenosa de inmediato.",
        "option:rtg-2026:m09:aula-04:c1:c": "Informar a Caio lo que dijo y seguir observando.",
        "option:rtg-2026:m09:aula-04:c1:d": "Salir de la sala para traerle un vaso de agua."
      },
      "feedback": {
        "correct": "Comunicaste las sensaciones a quien administra el contraste y mantuviste la observación. El equipo confirma si son esperadas.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m09:aula-04:c2": {
      "prompt": "¿Cuándo pides al paciente que avise si siente dolor o hinchazón en el brazo con la vía intravenosa?",
      "options": {
        "option:rtg-2026:m09:aula-04:c2:a": "Después de que la imagen esté lista.",
        "option:rtg-2026:m09:aula-04:c2:b": "Antes de que comience la inyección.",
        "option:rtg-2026:m09:aula-04:c2:c": "Solo si el paciente pregunta por su brazo.",
        "option:rtg-2026:m09:aula-04:c2:d": "Al alta, junto con las demás indicaciones."
      },
      "feedback": {
        "correct": "Da esta indicación antes de inyectar para que sepa qué avisar mientras entra el contraste.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m09:aula-05:c1": {
      "prompt": "Minutos tras la inyección, el Sr. Jorge estornuda varias veces y dice que de pronto tiene la nariz tapada. Él cree que no es nada. ¿Qué haces?",
      "options": {
        "option:rtg-2026:m09:aula-05:c1:a": "Esperar a ver si aparece un síntoma más grave.",
        "option:rtg-2026:m09:aula-05:c1:b": "Avisar al equipo y seguir observando.",
        "option:rtg-2026:m09:aula-05:c1:c": "Decirle que es solo el aire acondicionado.",
        "option:rtg-2026:m09:aula-05:c1:d": "Darle un pañuelo y terminar la observación."
      },
      "feedback": {
        "correct": "Los estornudos y la congestión nasal están en la lista de signos a informar tras el contraste. Avisaste pronto y seguiste observando.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m09:aula-05:c2": {
      "prompt": "Ya llamaste al equipo por la Sra. Marta. ¿Qué información resulta más útil darles por teléfono?",
      "options": {
        "option:rtg-2026:m09:aula-05:c2:a": "\"Creo que está en choque anafiláctico\".",
        "option:rtg-2026:m09:aula-05:c2:b": "\"Vengan a la sala de observación, algo anda mal\".",
        "option:rtg-2026:m09:aula-05:c2:c": "\"Algo debe estar mal en este lote de contraste\".",
        "option:rtg-2026:m09:aula-05:c2:d": "\"Ronchas en el cuello y sibilancias hace dos minutos\"."
      },
      "feedback": {
        "correct": "Informaste al equipo qué viste, dónde está y cuándo empezó.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m09:aula-06:c1": {
      "prompt": "Una paciente sorda escribe su fecha de nacimiento en un papel y no coincide con la pulsera, aunque el contraste ya está indicado. ¿Qué haces?",
      "options": {
        "option:rtg-2026:m09:aula-06:c1:a": "Hacer una pausa y llevar la discrepancia al equipo.",
        "option:rtg-2026:m09:aula-06:c1:b": "Usar la pulsera porque es el registro oficial.",
        "option:rtg-2026:m09:aula-06:c1:c": "Cambiar la pulsera con la fecha del papel.",
        "option:rtg-2026:m09:aula-06:c1:d": "Preguntar al acompañante cuál fecha es correcta."
      },
      "feedback": {
        "correct": "Si un identificador no coincide, haces una pausa y pides apoyo. Esto vale también al usar otro medio de comunicación.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m09:aula-06:c2": {
      "prompt": "La Sra. Marta tiene baja visión y no puede leer las indicaciones al alta. ¿Cómo aseguras que reciba la información?",
      "options": {
        "option:rtg-2026:m09:aula-06:c2:a": "Entregarle la misma hoja que a todo paciente.",
        "option:rtg-2026:m09:aula-06:c2:b": "Decirle que alguien en casa se la lea después.",
        "option:rtg-2026:m09:aula-06:c2:c": "Leerla con ella y comprobar que la entendió.",
        "option:rtg-2026:m09:aula-06:c2:d": "Omitir las indicaciones por esta única vez."
      },
      "feedback": {
        "correct": "Hiciste accesibles las indicaciones y comprobaste su comprensión antes de que se retirara.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m09:aula-01": {
      "hook": "Completa la frase: el protocolo pide... El paciente hizo... Así que yo voy a...",
      "guided": {
        "prompt": "El protocolo simulado exige ayuno. El Sr. Jorge dice que no come nada desde anoche. ¿Qué haces con su respuesta?",
        "options": {
          "option:rtg-2026:m09:aula-01:rg:a": "Registrar su respuesta y seguir con el siguiente punto.",
          "option:rtg-2026:m09:aula-01:rg:b": "Pedir al equipo que evalúe cuántas horas ayunó.",
          "option:rtg-2026:m09:aula-01:rg:c": "Pedirle que coma algo antes del examen.",
          "option:rtg-2026:m09:aula-01:rg:d": "Dejar el campo en blanco porque todo está bien."
        },
        "feedback": {
          "correct": "Su respuesta coincide con el protocolo. Regístrala y continúa verificando la preparación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Para un estudio intestinal con contraste, el protocolo simulado pide una dieta especial el día anterior. El Sr. Jorge dice que nadie le avisó y comió normal. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m09:aula-01:rt:a": "Hacer el examen y avisar al médico después.",
          "option:rtg-2026:m09:aula-01:rt:b": "Darle las indicaciones de dieta y reprogramar para mañana.",
          "option:rtg-2026:m09:aula-01:rt:c": "Registrar su respuesta y pedir verificación al equipo.",
          "option:rtg-2026:m09:aula-01:rt:d": "Decirle que la dieta no marca gran diferencia."
        },
        "feedback": {
          "correct": "Registraste lo que relató y llevaste la preparación incompleta al equipo que decide cómo seguir.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m09:aula-02": {
      "hook": "Completa la frase: el contraste sirve para... y quien lo prescribe es...",
      "guided": {
        "prompt": "El Sr. Jorge se hará una TC con contraste yodado intravenoso. ¿Qué hace ese contraste en el examen?",
        "options": {
          "option:rtg-2026:m09:aula-02:rg:a": "Reduce la dosis de radiación del examen.",
          "option:rtg-2026:m09:aula-02:rg:b": "Hace que el examen dure menos para el paciente.",
          "option:rtg-2026:m09:aula-02:rg:c": "Trata la enfermedad mientras se toman imágenes.",
          "option:rtg-2026:m09:aula-02:rg:d": "Destaca vasos y órganos durante un tiempo."
        },
        "feedback": {
          "correct": "El contraste yodado atenúa más los rayos X, así que los vasos sanguíneos y órganos que lo reciben destacan temporalmente.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un protocolo simulado de RM incluye contraste con gadolinio intravenoso. La acompañante pregunta si pueden usar \"media dosis, por precaución\". ¿Cómo respondes?",
        "options": {
          "option:rtg-2026:m09:aula-02:rt:a": "\"Media dosis suele ser suficiente\".",
          "option:rtg-2026:m09:aula-02:rt:b": "\"El médico radiólogo define la dosis\".",
          "option:rtg-2026:m09:aula-02:rt:c": "\"Le pediré a mi colega que inyecte menos\".",
          "option:rtg-2026:m09:aula-02:rt:d": "\"La dosis no importa en RM\"."
        },
        "feedback": {
          "correct": "Explicaste quién decide la dosis y puedes trasladar la pregunta al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m09:aula-03": {
      "hook": "Completa la frase: en la evaluación previa pregunto, anoto las palabras del paciente y...",
      "guided": {
        "prompt": "La Sra. Marta dice que toma medicación para la diabetes todos los días. ¿Qué haces con ese dato?",
        "options": {
          "option:rtg-2026:m09:aula-03:rg:a": "Decirle que suspenda el medicamento hoy.",
          "option:rtg-2026:m09:aula-03:rg:b": "Ignorarlo porque esto no es un análisis de sangre.",
          "option:rtg-2026:m09:aula-03:rg:c": "Registrar la medicación y avisar al equipo.",
          "option:rtg-2026:m09:aula-03:rg:d": "Pedirle que vuelva otro día con su receta."
        },
        "feedback": {
          "correct": "La diabetes y los medicamentos actuales forman parte de la valoración del equipo antes del contraste.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En la evaluación previa de un estudio con bario oral, el Sr. Jorge dice que tiene el abdomen muy hinchado y lleva días sin evacuar. El formulario no lo pregunta. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m09:aula-03:rt:a": "Registrar lo que dijo e informar al equipo.",
          "option:rtg-2026:m09:aula-03:rt:b": "Omitirlo porque el formulario no pregunta eso.",
          "option:rtg-2026:m09:aula-03:rt:c": "Decirle que el bario le ayudará a evacuar.",
          "option:rtg-2026:m09:aula-03:rt:d": "Sugerirle que tome un laxante antes."
        },
        "feedback": {
          "correct": "Un dato fuera del cuestionario igual puede importar. Lo registraste y te aseguraste de que el equipo lo conociera.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m09:aula-04": {
      "hook": "Completa la frase: antes de la inyección verifico y explico. Durante la inyección... Después de la inyección...",
      "guided": {
        "prompt": "El personal autorizado empieza a inyectar el contraste al Sr. Jorge. ¿Cuál es tu tarea en ese momento?",
        "options": {
          "option:rtg-2026:m09:aula-04:rg:a": "Completar el registro de la atención.",
          "option:rtg-2026:m09:aula-04:rg:b": "Observar al paciente y el sitio de punción.",
          "option:rtg-2026:m09:aula-04:rg:c": "Verificar de nuevo su identidad.",
          "option:rtg-2026:m09:aula-04:rg:d": "Entregarle las indicaciones al alta."
        },
        "feedback": {
          "correct": "Durante la inyección, observas al paciente y su brazo y escuchas lo que te dice.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "La Sra. Marta termina las imágenes tras un estudio con bario oral y pregunta qué hacer en casa. El protocolo simulado incluye una hoja de indicaciones. ¿Qué debes hacer?",
        "options": {
          "option:rtg-2026:m09:aula-04:rt:a": "Decirle que no hay indicaciones para este examen.",
          "option:rtg-2026:m09:aula-04:rt:b": "Darle consejos propios sobre qué hacer.",
          "option:rtg-2026:m09:aula-04:rt:c": "Decirle que lo busque en internet al llegar a casa.",
          "option:rtg-2026:m09:aula-04:rt:d": "Entregarle la hoja y comprobar que la entendió."
        },
        "feedback": {
          "correct": "Usaste las indicaciones aprobadas del servicio y comprobaste su comprensión antes del alta.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m09:aula-05": {
      "hook": "Completa la frase: veo un síntoma nuevo tras el contraste, así que me detengo, llamo y...",
      "guided": {
        "prompt": "Ya avisaste a quien inyectaba y llamaste al equipo por el Sr. Jorge. ¿Qué haces hasta que llegue la ayuda?",
        "options": {
          "option:rtg-2026:m09:aula-05:rg:a": "Esperar al equipo en el pasillo.",
          "option:rtg-2026:m09:aula-05:rg:b": "Empezar a llenar el registro escrito del evento.",
          "option:rtg-2026:m09:aula-05:rg:c": "Buscar medicación en el carro de la sala.",
          "option:rtg-2026:m09:aula-05:rg:d": "Quedarte junto a él, observando y hablando con él."
        },
        "feedback": {
          "correct": "Permanecer a su lado te permite notar cambios y contarle al equipo lo ocurrido mientras llegaba.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "El equipo atiende a la Sra. Marta y ella se recupera bien. En otro centro, un colega dice: \"Ya pasó, no hay nada que anotar\". ¿Qué indica la lección tras la atención?",
        "options": {
          "option:rtg-2026:m09:aula-05:rt:a": "Comentar el evento solo entre quienes estaban allí.",
          "option:rtg-2026:m09:aula-05:rt:b": "Dejar que la paciente decida si se anota en la historia clínica.",
          "option:rtg-2026:m09:aula-05:rt:c": "Documentar el evento y seguir el proceso de notificación.",
          "option:rtg-2026:m09:aula-05:rt:d": "Registrar solo los eventos que requieran hospitalización."
        },
        "feedback": {
          "correct": "El sistema de seguridad del paciente revisa el evento para aprender de él, y el servicio notifica a la autoridad según las reglas locales.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m09:aula-06": {
      "hook": "Completa la frase: cuando hay una barrera de acceso, adapto la comunicación, pero igual debo verificar...",
      "guided": {
        "prompt": "El Sr. Jorge usa silla de ruedas y vino con su hijo. ¿A quién diriges las preguntas de la evaluación previa al contraste?",
        "options": {
          "option:rtg-2026:m09:aula-06:rg:a": "A su hijo, porque responde más rápido.",
          "option:rtg-2026:m09:aula-06:rg:b": "Al Sr. Jorge, que es el paciente.",
          "option:rtg-2026:m09:aula-06:rg:c": "A recepción, ya que tienen su registro.",
          "option:rtg-2026:m09:aula-06:rg:d": "A nadie: usar las respuestas de su último examen."
        },
        "feedback": {
          "correct": "Su barrera es de movilidad. Dirige las preguntas directamente a él.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un paciente llega solo para un examen con contraste y habla otro idioma distinto al del equipo. No logras comunicar las preguntas previas y la agenda está llena. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m09:aula-06:rt:a": "Marcar las respuestas que parezcan más probables.",
          "option:rtg-2026:m09:aula-06:rt:b": "Hacer el examen sin contraste para ir a lo seguro.",
          "option:rtg-2026:m09:aula-06:rt:c": "Usar gestos y continuar aunque no estés seguro.",
          "option:rtg-2026:m09:aula-06:rt:d": "Hacer una pausa y pedir apoyo de comunicación al equipo."
        },
        "feedback": {
          "correct": "El examen solo puede continuar cuando el paciente comprende las preguntas previas. Hiciste una pausa y buscaste apoyo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
