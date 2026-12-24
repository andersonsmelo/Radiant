// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_S_MN_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:s-mn",
  "unitId": "unit:rtg-2026:s-mn",
  "contentVersion": "rtg-2026-s-mn-v1",
  "locale": "es",
  "materialSha256": "620f0b77ae11f34802abfd575e81c62b43756ed64102a70b86553087d479406b",
  "presentation": {
    "title": "Profundización en medicina nuclear",
    "description": "Física, recorrido del radiofármaco, detección, protección, preparación, calidad, equipos híbridos y trazabilidad en simulación supervisada. No habilita para manipular ni administrar radiofármacos.",
    "unitTitle": "Profundización en medicina nuclear",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Profundización en medicina nuclear."
    }
  },
  "activities": {
    "activity:rtg-2026:s-mn:aula-01": {
      "step:rtg-2026:s-mn:aula-01:abertura": {
        "kind": "presentation",
        "title": "Átomo inestable, semivida y daño",
        "body": "Hoy explicarás la semivida como física y distinguirás la acción directa de la acción indirecta de la radiación en la célula.",
        "dialogue": {
          "setting": "Sala de estudio del servicio de medicina nuclear",
          "lines": [
            {
              "text": "En el panorama general entendí que el paciente es la fuente. ¿Pero qué hace que ese átomo emita y por qué la emisión disminuye?"
            },
            {
              "text": "Aquí cada material tiene su propio reloj. Uno cuenta en horas, otro en minutos, y eso cambia toda la rutina."
            },
            {
              "text": "Antes del reloj, una pregunta: cuando la radiación entra en una célula, ¿con qué se encuentra?"
            }
          ]
        }
      },
      "step:rtg-2026:s-mn:aula-01:conceito": {
        "kind": "presentation",
        "title": "Inestable, decae, ioniza",
        "body": "Un radionúclido es un átomo inestable: se desintegra de forma espontánea y libera su exceso de energía como radiación ionizante. La semivida es el tiempo en que la actividad cae a la mitad por decaimiento. El tecnecio-99m tiene 6 horas; el flúor-18, 110 minutos. La actividad se mide en becquerel, un decaimiento por segundo; la dosis absorbida, en gray; la dosis efectiva, en sievert. En la célula, la acción es directa cuando la ionización ocurre en el ADN o muy cerca, e indirecta cuando actúa sobre el agua y forma radicales libres. Los efectos agudos tienen umbral; en los de largo plazo, la dosis aumenta la probabilidad.",
        "keyPoints": [
          "Con cada semivida, la actividad cae a la mitad.",
          "Directa: en el ADN o cerca de él. Indirecta: mediante el agua y los radicales libres.",
          "Los efectos agudos tienen umbral; en los de largo plazo, la dosis cambia la probabilidad."
        ]
      },
      "interaction:rtg-2026:s-mn:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Del panorama general de medicina nuclear: durante la adquisición de imágenes, ¿de dónde proviene la radiación que registra la gammacámara?",
        "help": "Piensa en cuál es la fuente en esta modalidad, comparándola con la radiografía.",
        "feedback": {
          "correct": "Exacto. El radiofármaco emite desde el interior del cuerpo. Ahora veamos por qué emite ese átomo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Del panorama general de medicina nuclear: durante la adquisición de imágenes, ¿de dónde proviene la radiación que registra la gammacámara?",
        "options": {
          "option:rtg-2026:s-mn:aula-01:i1:a": {
            "label": "De un tubo de rayos X dentro de la cámara",
            "explanation": "Así funciona la radiografía. Repasa: en esta modalidad el equipo solo detecta."
          },
          "option:rtg-2026:s-mn:aula-01:i1:b": {
            "label": "De las paredes blindadas de la sala de imagen",
            "explanation": "El blindaje contiene la radiación, no produce la señal. Revisa dónde está el material radiactivo."
          },
          "option:rtg-2026:s-mn:aula-01:i1:c": {
            "label": "Del material administrado al paciente",
            "explanation": "Exacto. El radiofármaco emite desde el interior del cuerpo. Ahora veamos por qué emite ese átomo."
          },
          "option:rtg-2026:s-mn:aula-01:i1:d": {
            "label": "Del cristal, que emite y luego recoge",
            "explanation": "La cámara no emite la señal de la imagen. Repasa la diferencia entre lo que emite y lo que detecta."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Un frasco didáctico, fuera de cualquier atención clínica, contiene un radionúclido ficticio con semivida de 2 horas y 80 unidades de actividad. ¿Cuánto queda después de 6 horas solo por decaimiento?",
        "help": "Cuenta cuántas semividas caben en el intervalo y divide entre dos, un paso a la vez.",
        "feedback": {
          "correct": "Exacto. En 6 horas caben tres semividas de 2 horas: 80, 40, 20 y 10. Esto aplica solo a este ejemplo didáctico.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Un frasco didáctico, fuera de cualquier atención clínica, contiene un radionúclido ficticio con semivida de 2 horas y 80 unidades de actividad. ¿Cuánto queda después de 6 horas solo por decaimiento?",
        "options": {
          "option:rtg-2026:s-mn:aula-01:i2:a": {
            "label": "5 unidades",
            "explanation": "Cinco unidades equivalen a cuatro semividas, es decir, 8 horas. Rehace la cuenta para 6 horas."
          },
          "option:rtg-2026:s-mn:aula-01:i2:b": {
            "label": "10 unidades",
            "explanation": "Exacto. En 6 horas caben tres semividas de 2 horas: 80, 40, 20 y 10. Esto aplica solo a este ejemplo didáctico."
          },
          "option:rtg-2026:s-mn:aula-01:i2:c": {
            "label": "20 unidades",
            "explanation": "Veinte unidades equivalen a dos semividas, es decir, 4 horas. Falta un paso más para llegar a 6 horas."
          },
          "option:rtg-2026:s-mn:aula-01:i2:d": {
            "label": "40 unidades",
            "explanation": "Cuarenta unidades equivalen a una semivida, es decir, 2 horas. Comprueba cuántas caben en 6 horas."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada término con lo que indica.",
        "help": "Solo uno de los términos es una medida de tiempo. Dos de ellos tratan sobre dosis.",
        "feedback": {
          "correct": "Cada término está en su lugar: el becquerel describe el material que decae; el gray y el sievert describen la dosis; la semivida describe el tiempo.",
          "incorrect": "Repasa el concepto: empieza separando lo que describe al material, lo que describe la dosis y lo que describe el tiempo."
        },
        "prompt": "Relaciona cada término con lo que indica.",
        "pairs": {
          "pair:rtg-2026:s-mn:aula-01:i3:1": {
            "left": "Becquerel",
            "right": "Actividad: un decaimiento por segundo"
          },
          "pair:rtg-2026:s-mn:aula-01:i3:2": {
            "left": "Gray",
            "right": "Dosis absorbida"
          },
          "pair:rtg-2026:s-mn:aula-01:i3:3": {
            "left": "Sievert",
            "right": "Dosis efectiva, que estima el potencial de daño"
          },
          "pair:rtg-2026:s-mn:aula-01:i3:4": {
            "left": "Semivida",
            "right": "Tiempo para que la actividad caiga a la mitad"
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cómo deben clasificarse los dos esquemas según la lección?",
        "help": "Pregúntate en cada esquema: ¿la ionización ocurrió en el ADN o en una especie química intermedia?",
        "feedback": {
          "correct": "Exacto. La ionización en la cadena es acción directa; el daño causado por un radical libre formado en el agua es acción indirecta.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo deben clasificarse los dos esquemas según la lección?",
        "context": "Durante el repaso, Duda compara dos esquemas. En el primero, un electrón puesto en movimiento ioniza un átomo en la propia cadena del ADN. En el segundo, la radiación actúa sobre el agua de la célula y forma un radical libre, y ese radical rompe un enlace en la cadena.",
        "options": {
          "option:rtg-2026:s-mn:aula-01:i4:a": {
            "label": "Ambos son directos, porque el ADN resultó afectado",
            "explanation": "El resultado es parecido, pero la vía es distinta. Revisa qué actúa en el segundo esquema."
          },
          "option:rtg-2026:s-mn:aula-01:i4:b": {
            "label": "Ambos son indirectos, porque intervienen electrones",
            "explanation": "La clasificación no depende de eso. Repasa el papel del agua en el segundo esquema."
          },
          "option:rtg-2026:s-mn:aula-01:i4:c": {
            "label": "El primero es indirecto y el segundo es directo",
            "explanation": "La clasificación está invertida. Repasa: ¿qué esquema necesita del agua para causar el daño?"
          },
          "option:rtg-2026:s-mn:aula-01:i4:d": {
            "label": "El primero es directo y el segundo es indirecto",
            "explanation": "Exacto. La ionización en la cadena es acción directa; el daño causado por un radical libre formado en el agua es acción indirecta."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Una compañera de radiografía afirma: \"Todo efecto de la radiación tiene un umbral. Por debajo de él, el riesgo es cero\". ¿Qué te permite responder la lección?",
        "help": "Separa los dos tipos de efecto antes de responder.",
        "feedback": {
          "correct": "Exacto. Los efectos agudos aparecen por encima de un umbral. Los de largo plazo no son seguros y su probabilidad aumenta con la dosis.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Una compañera de radiografía afirma: \"Todo efecto de la radiación tiene un umbral. Por debajo de él, el riesgo es cero\". ¿Qué te permite responder la lección?",
        "options": {
          "option:rtg-2026:s-mn:aula-01:i5:a": {
            "label": "Vale para efectos agudos; en largo plazo, la dosis cambia la probabilidad",
            "explanation": "Exacto. Los efectos agudos aparecen por encima de un umbral. Los de largo plazo no son seguros y su probabilidad aumenta con la dosis."
          },
          "option:rtg-2026:s-mn:aula-01:i5:b": {
            "label": "Vale para efectos a largo plazo; los agudos surgen con cualquier dosis",
            "explanation": "La relación está invertida. Repasa qué tipo de efecto tiene umbral."
          },
          "option:rtg-2026:s-mn:aula-01:i5:c": {
            "label": "Vale para todos los efectos, ya sean agudos o de largo plazo",
            "explanation": "Esa afirmación ignora los efectos de largo plazo. Revisa qué cambia con la dosis en ellos."
          },
          "option:rtg-2026:s-mn:aula-01:i5:d": {
            "label": "No vale para ninguno, porque ningún efecto depende de la dosis",
            "explanation": "La dosis importa en ambos casos, de maneras distintas. Repasa el final del concepto."
          }
        }
      },
      "step:rtg-2026:s-mn:aula-01:fecho": {
        "kind": "presentation",
        "title": "Reloj y célula",
        "body": "Ahora puedes explicar la semivida en un ejemplo de física, leer las unidades básicas y describir cómo la radiación daña la célula de forma directa o indirecta.",
        "dialogue": {
          "lines": [
            {
              "text": "La semivida aquí es física de estudio. La actividad de cada paciente corresponde a la prescripción del médico de medicina nuclear."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-mn:aula-02": {
      "step:rtg-2026:s-mn:aula-02:abertura": {
        "kind": "presentation",
        "title": "El recorrido del radiofármaco",
        "body": "Hoy ordenarás el recorrido del radiofármaco, desde su origen hasta la administración, y señalarás quién realiza cada paso.",
        "dialogue": {
          "setting": "Pasillo entre la recepción y el laboratorio",
          "lines": [
            {
              "text": "Llegó el paquete de la mañana. Antes de abrir nada, hay una inspección y hay un registro."
            },
            {
              "text": "¿Puedo llevarlo al laboratorio? Solo para ayudar, hoy todos van con prisa."
            },
            {
              "text": "Querer ayudar está bien. Pero en este recorrido, ¿quién está autorizado a tocar qué?"
            }
          ]
        }
      },
      "step:rtg-2026:s-mn:aula-02:conceito": {
        "kind": "presentation",
        "title": "Del origen al paciente",
        "body": "Un radiofármaco une una molécula portadora a un átomo radiactivo. El tecnecio-99m viene de un generador: el molibdeno-99 (semivida de 66 horas) decae en él, y una solución salina lo extrae por elución. El flúor-18 viene de un ciclotrón para la FDG; como decae rápido, debe estar a unas dos horas de un ciclotrón. Orden en el servicio: inspeccionar y registrar el paquete, preparar en laboratorio, medir en el calibrador de dosis, verificar control de calidad, prescripción e identificación, administrar y esperar. Todo corresponde a personal capacitado y autorizado. El estudiante observa; ante algo anómalo, no toca y avisa.",
        "keyPoints": [
          "Generador y elución para el tecnecio-99m; ciclotrón para el flúor-18.",
          "La actividad se mide antes de la administración.",
          "El estudiante observa y avisa: no manipula ni administra."
        ]
      },
      "interaction:rtg-2026:s-mn:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: De la lección anterior: el tecnecio-99m tiene una semivida de 6 horas y el flúor-18, de 110 minutos. ¿Cuál pierde la mitad de su actividad en menos tiempo?",
        "help": "Pon ambos tiempos en la misma unidad antes de comparar.",
        "feedback": {
          "correct": "Exacto. Son menos de dos horas frente a seis. Esa presión de tiempo explica buena parte del recorrido de hoy.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "De la lección anterior: el tecnecio-99m tiene una semivida de 6 horas y el flúor-18, de 110 minutos. ¿Cuál pierde la mitad de su actividad en menos tiempo?",
        "options": {
          "option:rtg-2026:s-mn:aula-02:i1:a": {
            "label": "El tecnecio-99m, con 6 horas",
            "explanation": "Seis horas es un intervalo más largo que 110 minutos. Convierte a la misma unidad y compara."
          },
          "option:rtg-2026:s-mn:aula-02:i1:b": {
            "label": "Ambos tardan exactamente el mismo tiempo",
            "explanation": "Cada radionúclido tiene su propia semivida. Repasa los dos valores del enunciado."
          },
          "option:rtg-2026:s-mn:aula-02:i1:c": {
            "label": "Ninguno decae antes de realizar el examen",
            "explanation": "El decaimiento no espera al examen: ocurre todo el tiempo. Repasa la definición de semivida."
          },
          "option:rtg-2026:s-mn:aula-02:i1:d": {
            "label": "El flúor-18, con 110 minutos",
            "explanation": "Exacto. Son menos de dos horas frente a seis. Esa presión de tiempo explica buena parte del recorrido de hoy."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada término con su función en el origen del radiofármaco.",
        "help": "Piensa en dos rutas: una comienza con molibdeno y la otra con flúor.",
        "feedback": {
          "correct": "Así es: dentro del generador decae el molibdeno-99, la elución extrae el tecnecio-99m y el ciclotrón produce el flúor-18 usado en la FDG.",
          "incorrect": "Repasa el concepto: dos términos pertenecen a la ruta del tecnecio-99m y dos a la del flúor-18. Separa primero las rutas."
        },
        "prompt": "Relaciona cada término con su función en el origen del radiofármaco.",
        "pairs": {
          "pair:rtg-2026:s-mn:aula-02:i2:1": {
            "left": "Generador",
            "right": "El molibdeno-99 decae en tecnecio-99m"
          },
          "pair:rtg-2026:s-mn:aula-02:i2:2": {
            "left": "Elución",
            "right": "Una solución salina extrae el tecnecio-99m"
          },
          "pair:rtg-2026:s-mn:aula-02:i2:3": {
            "left": "Ciclotrón",
            "right": "Produce el flúor-18"
          },
          "pair:rtg-2026:s-mn:aula-02:i2:4": {
            "left": "FDG",
            "right": "Principal radiofármaco de PET, elaborado con flúor-18"
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena el recorrido en el servicio, realizado por personal autorizado, en el orden enseñado en esta lección.",
        "help": "En cada paso, pregúntate qué debe haber ocurrido antes.",
        "feedback": {
          "correct": "El orden de la lección: llega, se prepara, se mide, se verifica y solo entonces se administra. La verificación está a la puerta de la administración.",
          "incorrect": "Revisa de nuevo: nada se prepara antes de la inspección, y nada se administra antes de medir y verificar."
        },
        "prompt": "Ordena el recorrido en el servicio, realizado por personal autorizado, en el orden enseñado en esta lección.",
        "items": {
          "item:rtg-2026:s-mn:aula-02:i3:5": "Administrar y esperar el tiempo de captación",
          "item:rtg-2026:s-mn:aula-02:i3:2": "Preparar el radiofármaco en el laboratorio",
          "item:rtg-2026:s-mn:aula-02:i3:4": "Verificar control de calidad, prescripción e identificación",
          "item:rtg-2026:s-mn:aula-02:i3:1": "Inspeccionar y registrar el paquete recibido",
          "item:rtg-2026:s-mn:aula-02:i3:3": "Medir la actividad en el calibrador de dosis"
        }
      },
      "interaction:rtg-2026:s-mn:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces en este momento?",
        "help": "Piensa en quién está autorizado para cada acción en este recorrido.",
        "feedback": {
          "correct": "Exacto. La integridad y la contaminación del paquete las verifica personal autorizado, y el responsable de protección radiológica debe saberlo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces en este momento?",
        "context": "Durante la simulación, llega un paquete con la caja abollada y una mancha húmeda en una esquina. Caio está al teléfono al otro lado del pasillo. Duda siente curiosidad y dice: \"Abrámoslo para ver si el frasco está intacto\".",
        "options": {
          "option:rtg-2026:s-mn:aula-02:i4:a": {
            "label": "Lo abres sobre la mesa, con guantes, para mirar el frasco",
            "explanation": "Abrirlo es manipularlo, y esa tarea pertenece a personal capacitado y autorizado. Repasa tu papel en este recorrido."
          },
          "option:rtg-2026:s-mn:aula-02:i4:b": {
            "label": "No lo tocas, mantienes distancia y avisas a Caio y al responsable",
            "explanation": "Exacto. La integridad y la contaminación del paquete las verifica personal autorizado, y el responsable de protección radiológica debe saberlo."
          },
          "option:rtg-2026:s-mn:aula-02:i4:c": {
            "label": "Secas la mancha con papel absorbente y anotas la hora",
            "explanation": "Limpiar requiere formación y técnica, y no es tarea de un estudiante. Revisa qué hacer cuando ves algo anómalo."
          },
          "option:rtg-2026:s-mn:aula-02:i4:d": {
            "label": "Mueves la caja a una esquina donde no estorbe a nadie",
            "explanation": "Mover el paquete también es tarea de personal autorizado. Repasa: ante algo anómalo, no tocar y avisar."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Una clínica ficticia planea ofrecer PET con FDG en una ciudad muy lejos de cualquier ciclotrón. Según esta lección, ¿cuál es el problema del plan?",
        "help": "Piensa en el reloj del material durante el transporte.",
        "feedback": {
          "correct": "Exacto. Con una semivida de 110 minutos, la FDG debe estar a unas dos horas de un ciclotrón.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Una clínica ficticia planea ofrecer PET con FDG en una ciudad muy lejos de cualquier ciclotrón. Según esta lección, ¿cuál es el problema del plan?",
        "options": {
          "option:rtg-2026:s-mn:aula-02:i5:a": {
            "label": "El generador de molibdeno-99 no cabe en la sala",
            "explanation": "El generador pertenece a la ruta del tecnecio-99m, no a la de la FDG. Repasa de dónde viene el flúor-18."
          },
          "option:rtg-2026:s-mn:aula-02:i5:b": {
            "label": "La FDG solo funciona con solución salina fresca",
            "explanation": "La solución salina se usa para la elución del tecnecio-99m. Revisa la ruta del flúor-18."
          },
          "option:rtg-2026:s-mn:aula-02:i5:c": {
            "label": "El flúor-18 decae rápido durante el traslado",
            "explanation": "Exacto. Con una semivida de 110 minutos, la FDG debe estar a unas dos horas de un ciclotrón."
          },
          "option:rtg-2026:s-mn:aula-02:i5:d": {
            "label": "La gammacámara nunca acepta flúor en ningún caso",
            "explanation": "El problema que señala la lección es el tiempo de transporte, no el equipo. Repasa la semivida del flúor-18."
          }
        }
      },
      "step:rtg-2026:s-mn:aula-02:fecho": {
        "kind": "presentation",
        "title": "Cada paso tiene responsable",
        "body": "Ahora puedes explicar de dónde provienen el tecnecio-99m y el flúor-18, ordenar el recorrido en el servicio y señalar que tu papel es observar y avisar.",
        "dialogue": {
          "lines": [
            {
              "text": "Ver el recorrido completo es lo que te permite notar cuando un paso no ocurrió."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-mn:aula-03": {
      "step:rtg-2026:s-mn:aula-03:abertura": {
        "kind": "presentation",
        "title": "Del fotón a la señal",
        "body": "Hoy ordenarás la cadena de detección de la gammacámara y distinguirás los instrumentos de medición del servicio.",
        "dialogue": {
          "setting": "Sala de imagen, con gammacámara en mantenimiento programado",
          "lines": [
            {
              "text": "Sin la cubierta se ven las capas del cabezal detector. ¿Por qué tantas piezas, si solo registra lo que llega?"
            },
            {
              "text": "Porque el fotón no se vuelve imagen de inmediato. Y algunos equipos de la sala ni siquiera hacen imágenes: cada uno responde una pregunta."
            },
            {
              "text": "Sigamos un fotón: ¿qué atraviesa primero y qué le ocurre en cada capa?"
            }
          ]
        }
      },
      "step:rtg-2026:s-mn:aula-03:conceito": {
        "kind": "presentation",
        "title": "Una cadena de detección",
        "body": "En la gammacámara, el colimador, por lo general de orificios paralelos, deja pasar solo fotones con ciertos ángulos, lo que limita la sensibilidad. El cristal centelleador convierte la energía del fotón en luz. Los tubos fotomultiplicadores convierten esa luz en señal eléctrica. El sistema calcula la posición a partir de sus señales y la energía a partir de su suma; la ventana de energía rechaza los fotones que perdieron energía por dispersión. El servicio cuenta además con otros instrumentos: el calibrador de dosis mide el material, el medidor de tasa de dosis mide la radiación en áreas de trabajo y el monitor de contaminación busca material donde no debe estar.",
        "keyPoints": [
          "Colimador, cristal, tubos fotomultiplicadores y cálculo de posición y energía.",
          "La ventana de energía rechaza el fotón dispersado.",
          "Cada instrumento responde una pregunta diferente."
        ]
      },
      "interaction:rtg-2026:s-mn:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: De lecciones anteriores: ¿qué sale del paciente y llega a la gammacámara en un examen con tecnecio-99m?",
        "help": "Recuerda qué libera el átomo inestable al decaer.",
        "feedback": {
          "correct": "Exacto. El tecnecio-99m emite fotones gamma que salen del cuerpo. Hoy seguimos ese fotón dentro de la cámara.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "De lecciones anteriores: ¿qué sale del paciente y llega a la gammacámara en un examen con tecnecio-99m?",
        "options": {
          "option:rtg-2026:s-mn:aula-03:i1:a": {
            "label": "Rayos X de un tubo bajo la mesa",
            "explanation": "Ningún tubo forma esta imagen. Repasa cuál es la fuente en medicina nuclear."
          },
          "option:rtg-2026:s-mn:aula-03:i1:b": {
            "label": "Luz producida dentro del cuerpo",
            "explanation": "La luz aparece después, dentro del cristal. Revisa qué sale del cuerpo."
          },
          "option:rtg-2026:s-mn:aula-03:i1:c": {
            "label": "Fotones gamma emitidos por el material",
            "explanation": "Exacto. El tecnecio-99m emite fotones gamma que salen del cuerpo. Hoy seguimos ese fotón dentro de la cámara."
          },
          "option:rtg-2026:s-mn:aula-03:i1:d": {
            "label": "Gotas de radiofármaco que se evaporan",
            "explanation": "El material permanece en el cuerpo; lo que llega al detector es radiación. Repasa qué libera el átomo inestable."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena el recorrido de la señal dentro de la gammacámara en el orden enseñado en esta lección.",
        "help": "Pregúntate qué forma toma la información en cada paso: fotón, luz o señal eléctrica.",
        "feedback": {
          "correct": "Ese es el camino: primero el fotón se selecciona por ángulo, luego se convierte en luz, la luz en señal eléctrica y la señal en posición y energía.",
          "incorrect": "Revisa de nuevo: el cristal solo recibe lo que pasó por el colimador, y nada se calcula antes de que exista señal eléctrica."
        },
        "prompt": "Ordena el recorrido de la señal dentro de la gammacámara en el orden enseñado en esta lección.",
        "items": {
          "item:rtg-2026:s-mn:aula-03:i2:4": "Los tubos fotomultiplicadores producen la señal eléctrica",
          "item:rtg-2026:s-mn:aula-03:i2:1": "El fotón gamma sale del paciente",
          "item:rtg-2026:s-mn:aula-03:i2:2": "El colimador deja pasar solo ciertos ángulos",
          "item:rtg-2026:s-mn:aula-03:i2:5": "El sistema calcula posición y energía",
          "item:rtg-2026:s-mn:aula-03:i2:3": "El cristal convierte la energía del fotón en luz"
        }
      },
      "interaction:rtg-2026:s-mn:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada elemento con la pregunta o tarea que atiende.",
        "help": "Dos elementos pertenecen a la cámara; los otros dos se usan fuera de la adquisición.",
        "feedback": {
          "correct": "Exacto: dos elementos forman parte de la creación de la imagen y dos son instrumentos que apoyan la rutina y la protección.",
          "incorrect": "Repasa el concepto: separa lo que actúa dentro de la cámara de lo que es un instrumento independiente. Luego enlaza por función."
        },
        "prompt": "Relaciona cada elemento con la pregunta o tarea que atiende.",
        "pairs": {
          "pair:rtg-2026:s-mn:aula-03:i3:1": {
            "left": "Colimador",
            "right": "Limita el ángulo de entrada de los fotones"
          },
          "pair:rtg-2026:s-mn:aula-03:i3:2": {
            "left": "Ventana de energía",
            "right": "Rechaza fotones que perdieron energía por dispersión"
          },
          "pair:rtg-2026:s-mn:aula-03:i3:3": {
            "left": "Calibrador de dosis",
            "right": "Mide la actividad antes de la administración"
          },
          "pair:rtg-2026:s-mn:aula-03:i3:4": {
            "left": "Monitor de contaminación",
            "right": "Busca material radiactivo donde no debe estar"
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces ante esta lectura?",
        "help": "Hay dos explicaciones posibles y ninguna te corresponde decidirla solo.",
        "feedback": {
          "correct": "Exacto. La sospecha de avería o contaminación se comunica al responsable de protección radiológica, y el programa del servicio define qué probar.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces ante esta lectura?",
        "context": "En la simulación, un monitor de contaminación de superficie muestra una lectura más alta que la registrada antes en el mismo punto limpio, y la pantalla parpadea. No hay nadie de turno cerca. El estudiante a tu lado dice: \"Debe estar averiado. Apágalo y vuelve a encenderlo\".",
        "options": {
          "option:rtg-2026:s-mn:aula-03:i4:a": {
            "label": "Reinicias el monitor y usas la nueva lectura si baja",
            "explanation": "Reiniciarlo podría ocultar un problema real, sea de contaminación o del equipo. Repasa quién evalúa esta duda."
          },
          "option:rtg-2026:s-mn:aula-03:i4:b": {
            "label": "Registras el valor más bajo para no alarmar al servicio",
            "explanation": "Elegir el valor conveniente borra información que el equipo necesita. Revisa qué debes describir."
          },
          "option:rtg-2026:s-mn:aula-03:i4:c": {
            "label": "Limpias el punto con papel y mides hasta que baje",
            "explanation": "Limpiar requiere formación y técnica, y no es tarea de un estudiante. Repasa qué hacer ante la duda."
          },
          "option:rtg-2026:s-mn:aula-03:i4:d": {
            "label": "Dejas de usar el monitor, describes lo visto y llamas al equipo",
            "explanation": "Exacto. La sospecha de avería o contaminación se comunica al responsable de protección radiológica, y el programa del servicio define qué probar."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Al final del turno surge una duda: \"¿Podría esta bata tener material radiactivo?\". ¿Qué instrumento del servicio responde esa pregunta?",
        "help": "Compara la pregunta sobre la bata con la pregunta que responde cada instrumento.",
        "feedback": {
          "correct": "Exacto. La ropa que pueda estar contaminada forma parte de la vigilancia de contaminación, realizada con este tipo de monitor.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Al final del turno surge una duda: \"¿Podría esta bata tener material radiactivo?\". ¿Qué instrumento del servicio responde esa pregunta?",
        "options": {
          "option:rtg-2026:s-mn:aula-03:i5:a": {
            "label": "El monitor de contaminación de superficie",
            "explanation": "Exacto. La ropa que pueda estar contaminada forma parte de la vigilancia de contaminación, realizada con este tipo de monitor."
          },
          "option:rtg-2026:s-mn:aula-03:i5:b": {
            "label": "El calibrador de dosis del laboratorio",
            "explanation": "Ese instrumento mide el material que se va a administrar. Repasa qué pregunta responde cada uno."
          },
          "option:rtg-2026:s-mn:aula-03:i5:c": {
            "label": "La gammacámara, en una adquisición rápida",
            "explanation": "La cámara obtiene imágenes del paciente; no es el instrumento para la ropa. Revisa la lista de la lección."
          },
          "option:rtg-2026:s-mn:aula-03:i5:d": {
            "label": "El colimador, retirado de la gammacámara",
            "explanation": "El colimador solo selecciona ángulos y no mide nada por sí solo. Repasa la cadena de detección."
          }
        }
      },
      "step:rtg-2026:s-mn:aula-03:fecho": {
        "kind": "presentation",
        "title": "Siguiendo al fotón",
        "body": "Ahora puedes seguir al fotón por la gammacámara hasta que se convierte en posición y energía, y decir qué instrumento responde cada pregunta en la rutina del servicio.",
        "dialogue": {
          "lines": [
            {
              "text": "Antes de mirar un equipo, pregunta: ¿qué pregunta responde?"
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-mn:aula-04": {
      "step:rtg-2026:s-mn:aula-04:abertura": {
        "kind": "presentation",
        "title": "Protección, contaminación y desechos",
        "body": "Hoy actuarás ante una sospecha de contaminación y explicarás cómo se segregan y etiquetan los desechos radiactivos.",
        "dialogue": {
          "setting": "Sala de administración, al final de la rutina simulada",
          "lines": [
            {
              "text": "Quedó una gota en el suelo, cerca del carrito. Si la limpio con una toalla de papel nadie tiene que detener el turno, ¿verdad?"
            },
            {
              "text": "Calma, Duda. Una gota donde no debe estar no es algo que se resuelva con prisa."
            },
            {
              "text": "¿Qué harías primero y quién más está en esta sala ahora mismo?"
            }
          ]
        }
      },
      "step:rtg-2026:s-mn:aula-04:conceito": {
        "kind": "presentation",
        "title": "Detenerte, despejar, avisar",
        "body": "Quien manipula o administra usa guantes, bata de manga larga y dosímetros de cuerpo entero y extremidades. Cuerpo, ropa y superficies se vigilan rutinariamente y ante sospecha de contaminación. Ante posible derrame: detente, avisa cerca, aleja a terceros, limita el tránsito y llama al equipo y al responsable de protección radiológica. Rige el plan del servicio; personal capacitado limpia y verifica. Los desechos radiactivos se segregan por semivida, forma física y química y peligro, y se etiquetan con contenido, radionúclido y fechas de almacenamiento y liberación, en zona señalizada. Se almacenan para decaimiento (tecnecio-99m: unas 10 semividas) y se miden antes de liberarlos. El estudiante no decide su eliminación.",
        "keyPoints": [
          "Detenerte, avisar, despejar la zona y llamar al equipo y al responsable.",
          "Vigilancia rutinaria y de nuevo ante cualquier sospecha de contaminación.",
          "Los desechos siguen segregación, etiquetado y el plan del servicio."
        ]
      },
      "interaction:rtg-2026:s-mn:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Del panorama general: cayó una gota de radiofármaco en la manga de una bata. ¿Qué tipo de situación es esta?",
        "help": "Pregúntate si hay material radiactivo sobre la ropa o solo energía que la atraviesa.",
        "feedback": {
          "correct": "Exacto. El material radiactivo en contacto con la ropa es contaminación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Del panorama general: cayó una gota de radiofármaco en la manga de una bata. ¿Qué tipo de situación es esta?",
        "options": {
          "option:rtg-2026:s-mn:aula-04:i1:a": {
            "label": "Solo exposición, como en cualquier radiografía",
            "explanation": "Una radiografía no deja material sobre la persona. Repasa qué define a la gota en la manga."
          },
          "option:rtg-2026:s-mn:aula-04:i1:b": {
            "label": "Contaminación: material donde no debe estar",
            "explanation": "Exacto. El material radiactivo en contacto con la ropa es contaminación."
          },
          "option:rtg-2026:s-mn:aula-04:i1:c": {
            "label": "Ni exposición ni contaminación radiactiva",
            "explanation": "Hay material radiactivo en la ropa y eso tiene un nombre. Revisa la diferencia enseñada."
          },
          "option:rtg-2026:s-mn:aula-04:i1:d": {
            "label": "Radiación de fondo normal de la sala",
            "explanation": "La radiación de fondo existe sin este evento. Repasa qué cambia cuando el material queda fuera de lugar."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena tus acciones como estudiante en el orden enseñado en esta lección cuando se sospecha un derrame.",
        "help": "Piensa en quién podría pisar ahí mientras llega la ayuda.",
        "feedback": {
          "correct": "Ese es el orden de la lección: detenerte, avisar, despejar y llamar, sin demora. Personal capacitado se encarga de la limpieza y en el servicio rige su plan.",
          "incorrect": "Repasa el concepto: primero te detienes. Luego vienen las personas cercanas y el aviso completa la secuencia sin demora."
        },
        "prompt": "Ordena tus acciones como estudiante en el orden enseñado en esta lección cuando se sospecha un derrame.",
        "items": {
          "item:rtg-2026:s-mn:aula-04:i2:2": "Avisar a las personas cercanas",
          "item:rtg-2026:s-mn:aula-04:i2:3": "Alejar a quienes no participan y limitar el tránsito",
          "item:rtg-2026:s-mn:aula-04:i2:4": "Llamar al equipo y al responsable de protección radiológica",
          "item:rtg-2026:s-mn:aula-04:i2:1": "Detener lo que estás haciendo"
        }
      },
      "interaction:rtg-2026:s-mn:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada criterio de segregación de desechos con los grupos que separa.",
        "help": "Piensa en qué aspecto del material observa cada criterio.",
        "feedback": {
          "correct": "Exacto. Segregar así ayuda al servicio a controlar el almacenamiento y el tiempo de decaimiento de cada grupo.",
          "incorrect": "Repasa los cuatro criterios: tiempo, forma física, forma química y peligro del contenido. Relaciona cada uno con la palabra que corresponde."
        },
        "prompt": "Relaciona cada criterio de segregación de desechos con los grupos que separa.",
        "pairs": {
          "pair:rtg-2026:s-mn:aula-04:i3:1": {
            "left": "Semivida física",
            "right": "Corta o larga"
          },
          "pair:rtg-2026:s-mn:aula-04:i3:2": {
            "left": "Forma física",
            "right": "Sólidos, líquidos, ropa de cama"
          },
          "pair:rtg-2026:s-mn:aula-04:i3:3": {
            "left": "Forma química",
            "right": "Acuosa u orgánica"
          },
          "pair:rtg-2026:s-mn:aula-04:i3:4": {
            "left": "Peligro del contenido",
            "right": "Infeccioso o tóxico"
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces en primer lugar?",
        "help": "Mira primero quién está cerca antes de mirar el charco.",
        "feedback": {
          "correct": "Exacto. Las personas se mantienen lejos del punto, y el equipo y el responsable de protección radiológica asumen la medición y limpieza.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces en primer lugar?",
        "context": "En la simulación, ves un pequeño charco transparente debajo del carrito en la sala de administración, junto a una jeringa caída. Un compañero estudiante camina hacia el carrito y la Sra. Marta, la paciente simulada, está sentada a dos pasos. Caio está en otra sala.",
        "options": {
          "option:rtg-2026:s-mn:aula-04:i4:a": {
            "label": "Cubres el charco con papel y lo limpias con guantes",
            "explanation": "Limpiar requiere formación y técnica, y no es tarea de un estudiante. Repasa la secuencia de la lección."
          },
          "option:rtg-2026:s-mn:aula-04:i4:b": {
            "label": "Tomas el monitor y mides solo antes de avisar a nadie",
            "explanation": "Medir sin avisar deja a las personas en el camino. Repasa quién debe enterarse primero."
          },
          "option:rtg-2026:s-mn:aula-04:i4:c": {
            "label": "Te detienes, avisas, alejas a las personas y llamas al equipo",
            "explanation": "Exacto. Las personas se mantienen lejos del punto, y el equipo y el responsable de protección radiológica asumen la medición y limpieza."
          },
          "option:rtg-2026:s-mn:aula-04:i4:d": {
            "label": "Recoges la jeringa y lo informas todo al final del turno",
            "explanation": "Tocar la jeringa es manipularla, y esperar deja abierto el riesgo. Revisa qué va primero."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces con esta jeringa?",
        "help": "Piensa en quién controla qué entra y sale como desecho en el servicio.",
        "feedback": {
          "correct": "Exacto. De dónde vino ese material y adónde va son decisiones del equipo y del responsable de protección radiológica, no tuyas.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces con esta jeringa?",
        "context": "Al final del turno simulado, encuentras una jeringa en una bolsa de basura común en el pasillo de salida. Nadie sabe si se usó ni con qué material. Un compañero estudiante sugiere resolverlo para que nadie tenga problemas.",
        "options": {
          "option:rtg-2026:s-mn:aula-04:i5:a": {
            "label": "La dejas ahí, alejas a otros y avisas al responsable",
            "explanation": "Exacto. De dónde vino ese material y adónde va son decisiones del equipo y del responsable de protección radiológica, no tuyas."
          },
          "option:rtg-2026:s-mn:aula-04:i5:b": {
            "label": "La pasas al recipiente de desechos con unas pinzas",
            "explanation": "Parece cuidadoso, pero implica decidir el destino de un desecho por tu cuenta. Repasa a quién corresponde esa decisión."
          },
          "option:rtg-2026:s-mn:aula-04:i5:c": {
            "label": "Cierras la bolsa y la llevas a la basura común del servicio",
            "explanation": "Eso deja salir un posible desecho radiactivo del control del servicio. Revisa qué exige el servicio."
          },
          "option:rtg-2026:s-mn:aula-04:i5:d": {
            "label": "La dejas tal cual, pues una jeringa sin marca no es desecho",
            "explanation": "Sin saber qué es, no puedes descartarlo. Repasa qué hacer ante la duda."
          }
        }
      },
      "step:rtg-2026:s-mn:aula-04:fecho": {
        "kind": "presentation",
        "title": "Las personas primero",
        "body": "Ahora puedes actuar ante una sospecha de contaminación sin intentar resolverlo solo, y reconocer cómo se segregan, etiquetan y almacenan los desechos.",
        "dialogue": {
          "lines": [
            {
              "text": "Avisar a tiempo nunca atrasa el turno. Una gota oculta sí lo hace."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-mn:aula-05": {
      "step:rtg-2026:s-mn:aula-05:abertura": {
        "kind": "presentation",
        "title": "Preparación del paciente, indicaciones y posicionamiento",
        "body": "Hoy recopilarás datos de preparación del paciente, los pasarás al equipo y explicarás al paciente qué esperar durante el posicionamiento.",
        "dialogue": {
          "setting": "Recepción y sala de preparación del servicio",
          "lines": [
            {
              "text": "Mi médico mencionó ayuno, pero tomé una pastilla con un sorbo de jugo. Y después voy a recoger a mi nieto. ¿Hay algún problema?",
              "name": "Sra. Marta"
            },
            {
              "text": "No sé cómo responder a eso. Pero siento que tengo que decirle algo."
            },
            {
              "text": "¿Qué puedes hacer bien ahora mismo, sin responder en lugar del médico de medicina nuclear?"
            }
          ]
        }
      },
      "step:rtg-2026:s-mn:aula-05:conceito": {
        "kind": "presentation",
        "title": "Escucha, anota, transmite",
        "body": "El servicio instruye por escrito y verbalmente a pacientes, acompañantes y pacientes en lactancia. Ayudas a recopilar: embarazo conocido o posible, lactancia, medicamentos, vitaminas, productos herbales, alergias y enfermedad reciente. Secuencia: preguntar, anotar sin interpretar, pasar al equipo y esperar indicaciones. El equipo decide; el embarazo va al médico de medicina nuclear. La PET de cuerpo completo suele requerir horas de ayuno, solo agua, sin bebidas azucaradas ni calóricas, pues comer altera la distribución; pacientes con diabetes reciben indicaciones especiales. Se retiran joyas y accesorios porque pueden interferir; el paciente permanece quieto; la cámara se acerca mucho. El miedo a espacios cerrados se informa al profesional de imagen.",
        "keyPoints": [
          "Preguntar, anotar, pasar al equipo, esperar.",
          "Embarazo, lactancia y ayuno: no juzgas.",
          "Se retiran joyas, el paciente permanece quieto y el miedo se comunica."
        ]
      },
      "interaction:rtg-2026:s-mn:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Del panorama general: después de recibir el radiofármaco, ¿dónde espera el paciente hasta el momento de la imagen?",
        "help": "Recuerda que tras la administración el paciente empieza a emitir radiación.",
        "feedback": {
          "correct": "Exacto. El servicio destina una sala de espera específica y señalizada para pacientes inyectados.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Del panorama general: después de recibir el radiofármaco, ¿dónde espera el paciente hasta el momento de la imagen?",
        "options": {
          "option:rtg-2026:s-mn:aula-05:i1:a": {
            "label": "En recepción, junto con las personas que esperan atención",
            "explanation": "Tras la administración, el paciente ya es una fuente. Repasa el espacio dedicado a pacientes inyectados."
          },
          "option:rtg-2026:s-mn:aula-05:i1:b": {
            "label": "En la sala de espera reservada para pacientes inyectados",
            "explanation": "Exacto. El servicio destina una sala de espera específica y señalizada para pacientes inyectados."
          },
          "option:rtg-2026:s-mn:aula-05:i1:c": {
            "label": "En el laboratorio, junto a las fuentes que están en uso",
            "explanation": "El laboratorio es para manipular y almacenar fuentes. Revisa dónde permanece el paciente."
          },
          "option:rtg-2026:s-mn:aula-05:i1:d": {
            "label": "En cualquier pasillo, sin un espacio definido para ello",
            "explanation": "El servicio dispone de un espacio dedicado para esa espera. Repasa qué sigue a la administración."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada indicación de preparación con el motivo o seguimiento enseñado.",
        "help": "Busca primero el par que trata sobre objetos en el cuerpo.",
        "feedback": {
          "correct": "Exacto. Cada indicación tiene un motivo, y eso te ayuda a explicar lo que definió el equipo sin improvisar.",
          "incorrect": "Repasa el concepto: dos pares tratan sobre comida y bebida, uno sobre una condición de salud y otro sobre objetos en el cuerpo."
        },
        "prompt": "Relaciona cada indicación de preparación con el motivo o seguimiento enseñado.",
        "pairs": {
          "pair:rtg-2026:s-mn:aula-05:i2:1": {
            "left": "Ayuno antes de PET de cuerpo completo",
            "right": "Comer puede cambiar adónde va el material"
          },
          "pair:rtg-2026:s-mn:aula-05:i2:2": {
            "left": "Beber solo agua durante la preparación",
            "right": "Evita bebidas azucaradas o calóricas"
          },
          "pair:rtg-2026:s-mn:aula-05:i2:3": {
            "left": "Paciente con diabetes",
            "right": "Recibe indicaciones especiales del servicio"
          },
          "pair:rtg-2026:s-mn:aula-05:i2:4": {
            "left": "Joyas y accesorios",
            "right": "Pueden interferir y se retiran"
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los pasos para recopilar la información de preparación en el orden enseñado en esta lección.",
        "help": "Piensa en quién necesita la información antes del siguiente paso.",
        "feedback": {
          "correct": "Esa es la secuencia: el relato llega al equipo con las palabras del paciente y la decisión queda en manos de quien corresponde.",
          "incorrect": "Revisa de nuevo: el equipo solo puede decidir bien con lo anotado, y nada avanza antes de sus indicaciones."
        },
        "prompt": "Ordena los pasos para recopilar la información de preparación en el orden enseñado en esta lección.",
        "items": {
          "item:rtg-2026:s-mn:aula-05:i3:4": "Esperar las indicaciones del equipo antes de seguir",
          "item:rtg-2026:s-mn:aula-05:i3:1": "Preguntar sobre embarazo, lactancia, medicamentos y alergias",
          "item:rtg-2026:s-mn:aula-05:i3:3": "Pasar la información al equipo responsable",
          "item:rtg-2026:s-mn:aula-05:i3:2": "Anotar lo que dijo el paciente, sin interpretar"
        }
      },
      "interaction:rtg-2026:s-mn:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces con lo que te contó?",
        "help": "Piensa en quién debe saber esto antes de la administración.",
        "feedback": {
          "correct": "Exacto. Un posible embarazo se informa al equipo antes de avanzar: justificar el procedimiento corresponde al médico de medicina nuclear, con consentimiento de la paciente.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces con lo que te contó?",
        "context": "La Sra. Marta, de 41 años, acude a una gammagrafía. Mientras revisas el formulario con ella, dice en voz baja: \"Tengo retraso menstrual, pero seguro son nervios. No se lo dije a nadie\". La administración está programada en diez minutos.",
        "options": {
          "option:rtg-2026:s-mn:aula-05:i4:a": {
            "label": "La tranquilizas diciendo que la dosis es baja y sigues",
            "explanation": "Evaluar el riesgo no es tu función y dejaría al equipo sin saberlo. Repasa a quién va esta información."
          },
          "option:rtg-2026:s-mn:aula-05:i4:b": {
            "label": "Le pides que reprograme cuando esté segura del retraso",
            "explanation": "Reprogramar es decisión del equipo, no tuya. Revisa qué hacer con lo que dijo."
          },
          "option:rtg-2026:s-mn:aula-05:i4:c": {
            "label": "Preguntas la fecha y decides si el retraso parece relevante",
            "explanation": "Juzgar la probabilidad de embarazo no es función del estudiante. Repasa el orden enseñado."
          },
          "option:rtg-2026:s-mn:aula-05:i4:d": {
            "label": "Lo anotas, avisas al equipo y esperas indicaciones",
            "explanation": "Exacto. Un posible embarazo se informa al equipo antes de avanzar: justificar el procedimiento corresponde al médico de medicina nuclear, con consentimiento de la paciente."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Al salir, un paciente pregunta si hoy podrá cargar a su hijo de 2 años después del examen. ¿Cuál es la respuesta adecuada?",
        "help": "Pregúntate quién tiene el deber de indicar las precauciones con familiares.",
        "feedback": {
          "correct": "Exacto. El servicio entrega indicaciones por escrito y de forma verbal, con especial atención a niños y mujeres embarazadas.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Al salir, un paciente pregunta si hoy podrá cargar a su hijo de 2 años después del examen. ¿Cuál es la respuesta adecuada?",
        "options": {
          "option:rtg-2026:s-mn:aula-05:i5:a": {
            "label": "Sí, el material ya habrá salido de su cuerpo",
            "explanation": "La eliminación lleva horas o días, y esa respuesta pertenece al equipo. Repasa qué hacer con la pregunta."
          },
          "option:rtg-2026:s-mn:aula-05:i5:b": {
            "label": "Llevar la pregunta al equipo, que le dará indicaciones",
            "explanation": "Exacto. El servicio entrega indicaciones por escrito y de forma verbal, con especial atención a niños y mujeres embarazadas."
          },
          "option:rtg-2026:s-mn:aula-05:i5:c": {
            "label": "No, y debe evitar al niño durante todo un mes",
            "explanation": "Estarías inventando un plazo y una regla que la lección no dio. Revisa quién da las indicaciones."
          },
          "option:rtg-2026:s-mn:aula-05:i5:d": {
            "label": "Sugerirle que busque la respuesta en internet luego",
            "explanation": "Dar indicaciones es deber del servicio, no del paciente. Repasa de dónde provienen las indicaciones."
          }
        }
      },
      "step:rtg-2026:s-mn:aula-05:fecho": {
        "kind": "presentation",
        "title": "Tú llevas la información",
        "body": "Ahora puedes recopilar lo importante, pasarlo al equipo sin juzgar y explicar qué sentirá y hará el paciente durante la adquisición.",
        "dialogue": {
          "lines": [
            {
              "text": "Nadie espera que sepas la respuesta. Esperan que la información no se pierda en el camino."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-mn:aula-06": {
      "step:rtg-2026:s-mn:aula-06:abertura": {
        "kind": "presentation",
        "title": "Gammagrafía, SPECT y calidad",
        "body": "Hoy explicarás para qué sirve cada prueba, cuándo la prevé el programa del servicio y qué hacer si un resultado sale fuera de tolerancia.",
        "dialogue": {
          "setting": "Sala de imagen, antes del primer paciente",
          "lines": [
            {
              "text": "En este servicio, la prueba diaria va antes de la agenda. Lo primero aquí es probar la cámara."
            },
            {
              "text": "Pero la prueba salió bien ayer. ¿Qué pudo haber cambiado desde ayer?"
            },
            {
              "text": "Buena pregunta. Cada prueba responde una pregunta. Y si la respuesta sale mal, ¿qué haces con ella?"
            }
          ]
        }
      },
      "step:rtg-2026:s-mn:aula-06:conceito": {
        "kind": "presentation",
        "title": "Cada prueba, una pregunta",
        "body": "En SPECT, a diferencia de la imagen planar, los cabezales giran, recogen proyecciones en muchos ángulos y el equipo reconstruye en 3D. El programa del servicio define cuándo hacer cada prueba, y cada una tiene su pregunta. Uniformidad de bajas cuentas: ¿responde igual todo el campo? Ventana de energía: ¿está centrada para cada radionúclido? Radiación de fondo: ¿cuáles son las cuentas? Centro de rotación: ¿está alineado el giro SPECT? El calibrador de dosis también se prueba, por ejemplo en repetibilidad. Fuera de tolerancia, no ajustes: detente, registra y avisa al equipo y al responsable de protección radiológica. Tras una reparación, el físico médico define qué pruebas repetir.",
        "keyPoints": [
          "SPECT: proyecciones en muchos ángulos, reconstruidas en 3D.",
          "Cada prueba responde una pregunta; el programa del servicio define cuándo hacerla.",
          "Fuera de tolerancia: detenerte, registrar, avisar."
        ]
      },
      "interaction:rtg-2026:s-mn:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: De la lección de detección: ¿qué hace la ventana de energía en la gammacámara?",
        "help": "Recuerda qué le ocurre a un fotón que sufrió dispersión.",
        "feedback": {
          "correct": "Exacto. Selecciona el rango correcto y elimina fotones dispersados. Hoy verás cómo se prueba.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "De la lección de detección: ¿qué hace la ventana de energía en la gammacámara?",
        "options": {
          "option:rtg-2026:s-mn:aula-06:i1:a": {
            "label": "Ajusta el brillo de la imagen en pantalla",
            "explanation": "El nombre confunde: no es un ajuste de pantalla. Repasa la cadena de detección."
          },
          "option:rtg-2026:s-mn:aula-06:i1:b": {
            "label": "Limita el ángulo de entrada de los fotones",
            "explanation": "El ángulo es función del colimador. Revisa qué selecciona la ventana."
          },
          "option:rtg-2026:s-mn:aula-06:i1:c": {
            "label": "Gira los cabezales alrededor del paciente",
            "explanation": "El giro es el movimiento del equipo en SPECT. Repasa la función de la ventana."
          },
          "option:rtg-2026:s-mn:aula-06:i1:d": {
            "label": "Rechaza los fotones que perdieron energía",
            "explanation": "Exacto. Selecciona el rango correcto y elimina fotones dispersados. Hoy verás cómo se prueba."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: ¿Qué hace la SPECT que no hace una gammagrafía planar fija en un solo ángulo?",
        "help": "Compara lo que hace el cabezal detector en cada caso.",
        "feedback": {
          "correct": "Exacto. Los cabezales giran, recogen proyecciones y el equipo reconstruye la distribución en tres dimensiones.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué hace la SPECT que no hace una gammagrafía planar fija en un solo ángulo?",
        "options": {
          "option:rtg-2026:s-mn:aula-06:i2:a": {
            "label": "Reconstruye en 3D desde muchos ángulos",
            "explanation": "Exacto. Los cabezales giran, recogen proyecciones y el equipo reconstruye la distribución en tres dimensiones."
          },
          "option:rtg-2026:s-mn:aula-06:i2:b": {
            "label": "Emite un haz que atraviesa al paciente",
            "explanation": "La cámara sigue solo detectando, incluso al girar. Repasa qué emite."
          },
          "option:rtg-2026:s-mn:aula-06:i2:c": {
            "label": "Prescinde del radiofármaco usando solo el giro",
            "explanation": "Sin material en el cuerpo no hay señal que detectar. Revisa de dónde proviene la imagen."
          },
          "option:rtg-2026:s-mn:aula-06:i2:d": {
            "label": "Elimina el colimador y toda la cadena de señal",
            "explanation": "La cadena es la misma; lo que cambia es recoger desde muchos ángulos. Repasa el concepto."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada prueba de calidad con la pregunta que responde.",
        "help": "Una de las pruebas solo tiene sentido para un equipo que gira. Empieza por esa.",
        "feedback": {
          "correct": "Exacto. Conocer la pregunta de cada prueba te ayuda a entender qué indica un resultado anómalo.",
          "incorrect": "Repasa el concepto: lee el nombre de la prueba y busca la pregunta con la misma idea: campo, energía, sala o giro."
        },
        "prompt": "Relaciona cada prueba de calidad con la pregunta que responde.",
        "pairs": {
          "pair:rtg-2026:s-mn:aula-06:i3:1": {
            "left": "Uniformidad",
            "right": "¿Es igual la respuesta en todo el campo de visión?"
          },
          "pair:rtg-2026:s-mn:aula-06:i3:2": {
            "left": "Ventana de energía",
            "right": "¿Está centrada para el radionúclido en uso?"
          },
          "pair:rtg-2026:s-mn:aula-06:i3:3": {
            "left": "Radiación de fondo",
            "right": "¿Cuáles son las cuentas de la sala?"
          },
          "pair:rtg-2026:s-mn:aula-06:i3:4": {
            "left": "Centro de rotación",
            "right": "¿Está alineado el giro de SPECT?"
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces con este resultado?",
        "help": "Piensa en quién debe conocer el resultado antes de iniciar la agenda.",
        "feedback": {
          "correct": "Exacto. El resultado queda tal como apareció, y el equipo y el responsable de protección radiológica deciden los siguientes pasos.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces con este resultado?",
        "context": "Antes del primer paciente en la simulación, la pantalla de la prueba de uniformidad muestra un resultado fuera de la tolerancia anotada en la hoja de registro. Caio salió a atender una llamada y recepción ya avisó que la agenda va atrasada. Un compañero menciona que ayer salió bien.",
        "options": {
          "option:rtg-2026:s-mn:aula-06:i4:a": {
            "label": "Repites la prueba hasta que pase y anotas solo la última",
            "explanation": "Guardar solo el mejor resultado borra lo que el equipo necesita ver. Repasa qué hacer cuando una prueba falla."
          },
          "option:rtg-2026:s-mn:aula-06:i4:b": {
            "label": "Ajustas el valor de referencia para aceptar el de hoy",
            "explanation": "Cambiar la referencia oculta el fallo y no es tu decisión. Revisa qué debes hacer."
          },
          "option:rtg-2026:s-mn:aula-06:i4:c": {
            "label": "Te detienes, registras lo visto y avisas al equipo ahora",
            "explanation": "Exacto. El resultado queda tal como apareció, y el equipo y el responsable de protección radiológica deciden los siguientes pasos."
          },
          "option:rtg-2026:s-mn:aula-06:i4:d": {
            "label": "Sigues con la agenda, porque el resultado de ayer aún vale",
            "explanation": "El resultado de ayer no garantiza el estado de hoy. Repasa qué hacer ante una prueba fallida."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cuál es la conducta correcta?",
        "help": "Compara esta situación con lo que harías con la gammacámara.",
        "feedback": {
          "correct": "Exacto. La regla es la misma para todo equipo: fuera de tolerancia, detenerte, registrar lo visto y avisar.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cuál es la conducta correcta?",
        "context": "En el laboratorio simulado, la hoja de registro del calibrador de dosis indica una tolerancia de repetibilidad de más o menos 5 %. La lectura de hoy con la fuente de referencia quedó fuera de ese rango. Acompañas al compañero encargado, quien salió unos minutos.",
        "options": {
          "option:rtg-2026:s-mn:aula-06:i5:a": {
            "label": "Corriges la cuenta mentalmente y sigues usándolo",
            "explanation": "Compensar por tu cuenta oculta el problema. Repasa qué hacer ante un resultado fuera de tolerancia."
          },
          "option:rtg-2026:s-mn:aula-06:i5:b": {
            "label": "Anotas el valor más cercano al rango para evitar atrasos",
            "explanation": "Eso altera el registro, y el registro debe mostrar lo ocurrido. Revisa la conducta."
          },
          "option:rtg-2026:s-mn:aula-06:i5:c": {
            "label": "Usas otro calibrador sin avisarle a nadie del servicio",
            "explanation": "El problema seguiría ahí para el próximo uso. Repasa quién debe enterarse."
          },
          "option:rtg-2026:s-mn:aula-06:i5:d": {
            "label": "No lo usas; avisas al compañero y al responsable",
            "explanation": "Exacto. La regla es la misma para todo equipo: fuera de tolerancia, detenerte, registrar lo visto y avisar."
          }
        }
      },
      "step:rtg-2026:s-mn:aula-06:fecho": {
        "kind": "presentation",
        "title": "Las pruebas son para escucharlas",
        "body": "Ahora puedes decir qué pregunta cada prueba, cuándo la exige el programa del servicio y qué hacer cuando la respuesta sale mal: detenerte, registrar y avisar.",
        "dialogue": {
          "lines": [
            {
              "text": "Una prueba fuera de rango es el equipo avisándonos. Escuchamos y lo transmitimos."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-mn:aula-07": {
      "step:rtg-2026:s-mn:aula-07:abertura": {
        "kind": "presentation",
        "title": "PET/TC y SPECT/TC",
        "body": "Hoy explicarás qué hace la TC en los exámenes híbridos y reconocerás qué puede desalinear las dos series.",
        "dialogue": {
          "setting": "Sala de PET/TC, durante la preparación",
          "lines": [
            {
              "text": "Si la PET ya muestra la señal, ¿por qué hacer una TC junto con ella? ¿No es radiación extra sin motivo?"
            },
            {
              "text": "Sin ella, esta imagen no tendría dónde apoyarse. Y mira la sala de captación: quien lleva media hora ahí apenas habla o se mueve."
            },
            {
              "text": "Dos preguntas para hoy: ¿qué hace la TC aquí y qué ocurre si las dos series no se alinean?"
            }
          ]
        }
      },
      "step:rtg-2026:s-mn:aula-07:conceito": {
        "kind": "presentation",
        "title": "Dos series, una alineación",
        "body": "En PET, cada positrón encuentra un electrón; se aniquilan y producen dos fotones gamma en direcciones opuestas, registrados por los detectores. En exámenes híbridos, la TC cumple dos funciones: corrección de atenuación y localización anatómica. Ambas series deben coincidir: el servicio verifica el corregistro. La respiración puede desalinearlas; el metal (implante, marcapasos o catéter de quimioterapia) puede causar artefactos en la corrección. En PET con FDG suele haber reposo de 30 a 60 minutos sin moverse ni hablar; la TC dura menos de 2 minutos y la PET, 20 a 30. Los brazos elevados reducen el truncamiento cuando el cuerpo excede el campo menor de la TC.",
        "keyPoints": [
          "La TC corrige la atenuación y sitúa la señal en la anatomía.",
          "La respiración y el metal pueden alterar el examen híbrido.",
          "¿Viste desalineación o supiste de un metal? Avisa al equipo."
        ]
      },
      "interaction:rtg-2026:s-mn:aula-07:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: De la lección anterior: ¿qué recogen los cabezales de SPECT al girar alrededor del paciente?",
        "help": "Recuerda qué necesita el equipo para reconstruir un volumen.",
        "feedback": {
          "correct": "Exacto. Luego el equipo las reconstruye en 3D. Hoy una TC se suma a esa misma sesión.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "De la lección anterior: ¿qué recogen los cabezales de SPECT al girar alrededor del paciente?",
        "options": {
          "option:rtg-2026:s-mn:aula-07:i1:a": {
            "label": "Proyecciones desde muchos ángulos",
            "explanation": "Exacto. Luego el equipo las reconstruye en 3D. Hoy una TC se suma a esa misma sesión."
          },
          "option:rtg-2026:s-mn:aula-07:i1:b": {
            "label": "Imágenes de TC del propio paciente",
            "explanation": "La TC es otra modalidad; el detector de SPECT registra lo que emite el material. Repasa qué permite obtener el giro."
          },
          "option:rtg-2026:s-mn:aula-07:i1:c": {
            "label": "Rayos X salidos del propio cristal",
            "explanation": "El cristal no emite rayos X. Revisa qué llega hasta él."
          },
          "option:rtg-2026:s-mn:aula-07:i1:d": {
            "label": "Nuevas dosis de radiofármaco",
            "explanation": "La cámara no administra nada. Repasa el papel del giro en SPECT."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-07:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena lo que ocurre antes de que la PET registre un evento, en el orden enseñado en esta lección.",
        "help": "Lo que detecta la PET no es el positrón en sí.",
        "feedback": {
          "correct": "Ese es el camino: del positrón a la aniquilación, y de ahí a los dos fotones que registran los detectores.",
          "incorrect": "Revisa de nuevo: sin encuentro con el electrón no hay aniquilación, y sin ella no hay par de fotones."
        },
        "prompt": "Ordena lo que ocurre antes de que la PET registre un evento, en el orden enseñado en esta lección.",
        "items": {
          "item:rtg-2026:s-mn:aula-07:i2:5": "Los detectores registran ambos fotones",
          "item:rtg-2026:s-mn:aula-07:i2:4": "Dos fotones gamma viajan en direcciones opuestas",
          "item:rtg-2026:s-mn:aula-07:i2:2": "El positrón se encuentra con un electrón",
          "item:rtg-2026:s-mn:aula-07:i2:1": "El radionúclido emite un positrón",
          "item:rtg-2026:s-mn:aula-07:i2:3": "Ambos se aniquilan"
        }
      },
      "interaction:rtg-2026:s-mn:aula-07:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada término de examen híbrido con su significado.",
        "help": "Uno de los términos solo aparece cuando el cuerpo no cabe en el campo.",
        "feedback": {
          "correct": "Exacto. Dos términos son funciones de la TC; los otros dos tratan sobre cómo encajan o no ambas series.",
          "incorrect": "Repasa el concepto: separa lo que hace la TC de lo que puede fallar al superponer las series."
        },
        "prompt": "Relaciona cada término de examen híbrido con su significado.",
        "pairs": {
          "pair:rtg-2026:s-mn:aula-07:i3:1": {
            "left": "Corrección de atenuación",
            "right": "La TC da la base para ajustar la señal de PET o SPECT"
          },
          "pair:rtg-2026:s-mn:aula-07:i3:2": {
            "left": "Localización anatómica",
            "right": "Sitúa la señal en las estructuras vistas en la TC"
          },
          "pair:rtg-2026:s-mn:aula-07:i3:3": {
            "left": "Corregistro",
            "right": "Coincidencia entre las imágenes de ambas modalidades"
          },
          "pair:rtg-2026:s-mn:aula-07:i3:4": {
            "left": "Truncamiento",
            "right": "Parte del cuerpo queda fuera del campo menor de la TC"
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-07:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces con esta información?",
        "help": "Pregúntate quién necesita esta información y hasta cuándo aún puede ayudar.",
        "feedback": {
          "correct": "Exacto. Un marcapasos es información que el equipo necesita de antemano, y la decisión sobre cómo proceder es suya.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces con esta información?",
        "context": "El Sr. Jorge ya está acostado para la PET/TC simulada. Mientras acomodas la sábana, dice: \"Ah, y tengo un marcapasos desde hace dos años. Creo que olvidé mencionarlo\". El formulario no dice nada y Caio está en la sala de control.",
        "options": {
          "option:rtg-2026:s-mn:aula-07:i4:a": {
            "label": "Sigues adelante, pues el metal solo importa en RM",
            "explanation": "El metal también puede importar aquí: puede afectar la TC y la corrección de atenuación. Repasa el concepto."
          },
          "option:rtg-2026:s-mn:aula-07:i4:b": {
            "label": "Lo anotas para que el equipo lo lea tras adquirir",
            "explanation": "Después de la adquisición, la información ya no ayuda en la preparación. Repasa cuándo debe saberlo el equipo."
          },
          "option:rtg-2026:s-mn:aula-07:i4:c": {
            "label": "Avisas a Caio ahora, antes de iniciar la adquisición",
            "explanation": "Exacto. Un marcapasos es información que el equipo necesita de antemano, y la decisión sobre cómo proceder es suya."
          },
          "option:rtg-2026:s-mn:aula-07:i4:d": {
            "label": "Preguntas el modelo y decides si el metal importa",
            "explanation": "Juzgar el tamaño del metal no es tu decisión. Revisa a quién va esa información."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-07:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cuál es la conducta correcta?",
        "help": "Recuerda que no necesitas conocer la causa para actuar bien.",
        "feedback": {
          "correct": "Exacto. El equipo evalúa la causa y decide el siguiente paso, incluso mientras el paciente aún está cerca.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cuál es la conducta correcta?",
        "context": "En una pantalla simulada de SPECT/TC, notas que la serie de SPECT parece desplazada respecto a la TC. El paciente ficticio ya bajó de la mesa y va hacia el vestidor. No tienes forma de saber la causa.",
        "options": {
          "option:rtg-2026:s-mn:aula-07:i5:a": {
            "label": "Arrastras la serie en pantalla hasta alinear ambas",
            "explanation": "Mover la serie oculta lo ocurrido y no es tu tarea. Repasa qué hacer ante la duda."
          },
          "option:rtg-2026:s-mn:aula-07:i5:b": {
            "label": "Describes lo visto y avisas al equipo de inmediato",
            "explanation": "Exacto. El equipo evalúa la causa y decide el siguiente paso, incluso mientras el paciente aún está cerca."
          },
          "option:rtg-2026:s-mn:aula-07:i5:c": {
            "label": "Le dices al paciente que falló y debe repetirse",
            "explanation": "Comunicar resultados o repeticiones no es tu función. Revisa quién decide."
          },
          "option:rtg-2026:s-mn:aula-07:i5:d": {
            "label": "Borras la serie y preparas una nueva adquisición",
            "explanation": "Borrar destruye la evidencia y repetir un examen es decisión del equipo. Repasa la conducta."
          }
        }
      },
      "step:rtg-2026:s-mn:aula-07:fecho": {
        "kind": "presentation",
        "title": "Dos series, una historia",
        "body": "Ahora puedes explicar por qué la TC acompaña a la PET o la SPECT, qué puede desalinear las series y qué llevar al equipo sin intentar corregirlo en pantalla.",
        "dialogue": {
          "lines": [
            {
              "text": "En un examen híbrido, la TC trabaja para la otra serie: corrige y localiza."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-mn:aula-08": {
      "step:rtg-2026:s-mn:aula-08:abertura": {
        "kind": "presentation",
        "title": "Trazabilidad: encontrar el fallo",
        "body": "Hoy compararás registros ficticios, localizarás el paso en que falló el proceso y llevarás el hallazgo al equipo.",
        "dialogue": {
          "setting": "Mesa de registros del servicio simulado",
          "lines": [
            {
              "text": "Hoy no verás pacientes. Leerás dos registros ficticios y me dirás dónde se rompió el recorrido."
            },
            {
              "text": "¿Y si encuentro un campo en blanco? ¿No puedo llenar lo que habría correspondido?"
            },
            {
              "text": "Un registro dice lo que ocurrió, no lo que debió ocurrir. Quédate con esa diferencia."
            }
          ]
        }
      },
      "step:rtg-2026:s-mn:aula-08:conceito": {
        "kind": "presentation",
        "title": "Cada paso deja rastro",
        "body": "Cada paso deja registro, en orden: inspección del paquete; pruebas de calidad de la cámara (fecha, resultado y responsable); control de calidad del radiofármaco antes de administrar; actividad prescrita y administrada con identificación; desechos con fechas y firma. Para hallar el fallo, busca el primer paso sin registro, fuera de orden o discordante. Ante sospecha de paciente u órgano equivocado o actividad distinta de la prescrita, no corrijas nada: descríbelo y avisa al equipo y al responsable de protección radiológica. La dirección y el equipo investigan, documentan e informan al paciente y al médico; un evento significativo va a la autoridad reguladora según las normas locales.",
        "keyPoints": [
          "Un registro dice lo que ocurrió, no lo que debió ocurrir.",
          "Busca el primer paso sin registro, fuera de orden o discordante.",
          "El estudiante lo señala; los responsables investigan y documentan."
        ]
      },
      "interaction:rtg-2026:s-mn:aula-08:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: De la lección sobre el recorrido: ¿qué verificación realiza el profesional autorizado justo antes de administrar el radiofármaco?",
        "help": "Piensa en qué debe ser correcto sobre el material y sobre la persona.",
        "feedback": {
          "correct": "Exacto. Es la verificación que vincula el material, la prescripción y la persona. Hoy la buscarás en los registros.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "De la lección sobre el recorrido: ¿qué verificación realiza el profesional autorizado justo antes de administrar el radiofármaco?",
        "options": {
          "option:rtg-2026:s-mn:aula-08:i1:a": {
            "label": "Colimador, cristal y tubos fotomultiplicadores",
            "explanation": "Esos son componentes de la cámara. Repasa el paso que va justo antes de administrar."
          },
          "option:rtg-2026:s-mn:aula-08:i1:b": {
            "label": "Hora de recepción y tipo de acompañante",
            "explanation": "Esos datos no aseguran que el material correcto vaya a la persona correcta. Revisa el recorrido."
          },
          "option:rtg-2026:s-mn:aula-08:i1:c": {
            "label": "Control de calidad, prescripción e identidad",
            "explanation": "Exacto. Es la verificación que vincula el material, la prescripción y la persona. Hoy la buscarás en los registros."
          },
          "option:rtg-2026:s-mn:aula-08:i1:d": {
            "label": "Ubicación de desechos, fechas y firma de cierre",
            "explanation": "Ese es el registro de desechos, al final del recorrido. Repasa qué va antes de la administración."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-08:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los registros del flujo de trabajo en el orden enseñado en esta lección.",
        "help": "Pregúntate qué debe quedar registrado antes de que ocurra cualquier administración.",
        "feedback": {
          "correct": "Ese es el orden de la lección: desde el material que llega hasta los desechos almacenados. Leer en este orden te ayuda a hallar la primera ruptura.",
          "incorrect": "Repasa el concepto: empieza con lo que llega al servicio y termina con lo que sobra. El paciente aparece tras las verificaciones."
        },
        "prompt": "Ordena los registros del flujo de trabajo en el orden enseñado en esta lección.",
        "items": {
          "item:rtg-2026:s-mn:aula-08:i2:4": "Actividad prescrita y administrada, con identificación",
          "item:rtg-2026:s-mn:aula-08:i2:5": "Desechos, con fechas y firma",
          "item:rtg-2026:s-mn:aula-08:i2:1": "Inspección del paquete",
          "item:rtg-2026:s-mn:aula-08:i2:2": "Pruebas de calidad de la cámara",
          "item:rtg-2026:s-mn:aula-08:i2:3": "Control de calidad del radiofármaco"
        }
      },
      "interaction:rtg-2026:s-mn:aula-08:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Compara los hallazgos en los registros ficticios y relaciona cada uno con el paso donde falló el registro.",
        "help": "Busca en el hallazgo la palabra que apunta al momento del recorrido.",
        "feedback": {
          "correct": "Exacto. Nombrar el paso hace útil el aviso: el equipo sabe exactamente dónde mirar.",
          "incorrect": "Repasa el concepto: lee el hallazgo y pregúntate en qué punto del recorrido debió registrarse ese dato."
        },
        "prompt": "Compara los hallazgos en los registros ficticios y relaciona cada uno con el paso donde falló el registro.",
        "pairs": {
          "pair:rtg-2026:s-mn:aula-08:i3:1": {
            "left": "Caja abollada, sin anotación alguna",
            "right": "Inspección del paquete"
          },
          "pair:rtg-2026:s-mn:aula-08:i3:2": {
            "left": "Uniformidad de hoy sin fecha ni responsable",
            "right": "Pruebas de calidad de la cámara"
          },
          "pair:rtg-2026:s-mn:aula-08:i3:3": {
            "left": "Actividad administrada en blanco",
            "right": "Registro de administración"
          },
          "pair:rtg-2026:s-mn:aula-08:i3:4": {
            "left": "Recipiente sin fecha de almacenamiento",
            "right": "Registro de desechos"
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-08:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué hacen ustedes ahora?",
        "help": "Piensa en qué ocurre con la investigación si el documento cambia antes de empezar.",
        "feedback": {
          "correct": "Exacto. Una sospecha de paciente equivocado la investigan los responsables del servicio, y el registro queda tal como está.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué hacen ustedes ahora?",
        "context": "En un registro ficticio, la jeringa figura a nombre de la Sra. Marta, pero el paciente que acaba de salir de la sala de administración lleva una pulsera con otro nombre. En la misma hoja hay un campo en blanco donde podría corregirse el nombre. Duda te mira.",
        "options": {
          "option:rtg-2026:s-mn:aula-08:i4:a": {
            "label": "Cambian el nombre en el registro para que coincida",
            "explanation": "Corregirlo por su cuenta borra el rastro de un evento potencialmente grave. Repasa qué hace el estudiante."
          },
          "option:rtg-2026:s-mn:aula-08:i4:b": {
            "label": "Se detienen, lo describen y llaman al equipo y responsable",
            "explanation": "Exacto. Una sospecha de paciente equivocado la investigan los responsables del servicio, y el registro queda tal como está."
          },
          "option:rtg-2026:s-mn:aula-08:i4:c": {
            "label": "Buscan al paciente y le piden volver para verificar",
            "explanation": "Abordar así al paciente por su cuenta pasa por encima del equipo. Revisa quién toma el mando."
          },
          "option:rtg-2026:s-mn:aula-08:i4:d": {
            "label": "Esperan al fin del turno, pues quizá solo sea confusión",
            "explanation": "Un paciente equivocado es un fallo que requiere respuesta inmediata. Repasa la conducta de la lección."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-08:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué registro muestra el fallo de proceso y qué haces?",
        "help": "Lee las horas en ambos registros y compáralas con el orden enseñado.",
        "feedback": {
          "correct": "Exacto. El control de calidad debe hacerse y registrarse antes de administrar. Señalas el hallazgo sin tocar el documento.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué registro muestra el fallo de proceso y qué haces?",
        "context": "Dos registros ficticios están lado a lado. Registro A: control de calidad del radiofármaco registrado a las 07:50 y administración a las 08:20. Registro B: administración a las 08:10 y control de calidad del radiofármaco registrado a las 09:00. Ambos tienen identificación y actividad completos.",
        "options": {
          "option:rtg-2026:s-mn:aula-08:i5:a": {
            "label": "Registro A: 30 minutos es mucho; rehaces las horas",
            "explanation": "El problema no es la diferencia de horas, y rehacer horas altera un registro. Repasa el orden enseñado."
          },
          "option:rtg-2026:s-mn:aula-08:i5:b": {
            "label": "Ambos: no se registran horas; las borras",
            "explanation": "La hora es parte del rastro y borrar nunca es la respuesta. Revisa qué comparar."
          },
          "option:rtg-2026:s-mn:aula-08:i5:c": {
            "label": "Ninguno: basta con tener ambos datos en la hoja",
            "explanation": "Tener ambos datos no basta: aquí el orden importa. Repasa qué va antes de la administración."
          },
          "option:rtg-2026:s-mn:aula-08:i5:d": {
            "label": "Registro B: control tras administrar; avisas al equipo",
            "explanation": "Exacto. El control de calidad debe hacerse y registrarse antes de administrar. Señalas el hallazgo sin tocar el documento."
          }
        }
      },
      "step:rtg-2026:s-mn:aula-08:fecho": {
        "kind": "presentation",
        "title": "Quien lo señala también protege",
        "body": "Ahora puedes leer un registro en el orden del recorrido, encontrar el primer fallo y llevar el hallazgo al equipo sin cambiar nada de lo escrito.",
        "dialogue": {
          "lines": [
            {
              "text": "Encontrar la ruptura es trabajo de quien presta atención. Arreglar el papel no lo es."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:s-mn:aula-01:c1": {
      "prompt": "En un ejemplo didáctico, una muestra ficticia de laboratorio tiene una semivida de 30 minutos. Después de 1 hora, ¿qué fracción de la actividad inicial queda solo por decaimiento?",
      "options": {
        "option:rtg-2026:s-mn:aula-01:c1:a": "La mitad de la actividad",
        "option:rtg-2026:s-mn:aula-01:c1:b": "Una cuarta parte de la actividad",
        "option:rtg-2026:s-mn:aula-01:c1:c": "Una octava parte de la actividad",
        "option:rtg-2026:s-mn:aula-01:c1:d": "Ninguna actividad restante"
      },
      "feedback": {
        "correct": "Exacto. En 1 hora caben dos semividas: la mitad de la mitad es una cuarta parte.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-mn:aula-01:c2": {
      "prompt": "¿Por qué el agua de la célula entra en la explicación del daño por radiación?",
      "options": {
        "option:rtg-2026:s-mn:aula-01:c2:a": "Blinda el ADN y anula la ionización",
        "option:rtg-2026:s-mn:aula-01:c2:b": "Acumula el radionúclido en el núcleo",
        "option:rtg-2026:s-mn:aula-01:c2:c": "La radiación forma en ella radicales muy reactivos",
        "option:rtg-2026:s-mn:aula-01:c2:d": "Emite los rayos gamma que llegan a la cámara"
      },
      "feedback": {
        "correct": "Exacto. Los radicales libres formados en el agua pueden romper enlaces de la cadena del ADN: esa es la acción indirecta.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-mn:aula-02:c1": {
      "prompt": "Antes de la administración, el profesional autorizado verifica un conjunto de elementos. ¿Cuál coincide con la lección?",
      "options": {
        "option:rtg-2026:s-mn:aula-02:c1:a": "Control de calidad, prescripción e identificación",
        "option:rtg-2026:s-mn:aula-02:c1:b": "Peso del frasco, marca de la jeringa y color de etiqueta",
        "option:rtg-2026:s-mn:aula-02:c1:c": "Colimador, ventana de energía y radiación de fondo",
        "option:rtg-2026:s-mn:aula-02:c1:d": "Sala de espera, acompañante y hora de la cita"
      },
      "feedback": {
        "correct": "Exacto. Esos tres elementos los verifica quien administra, antes de administrar.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-mn:aula-02:c2": {
      "prompt": "¿Qué instrumento se usa para medir la actividad del radiofármaco antes de administrarlo al paciente?",
      "options": {
        "option:rtg-2026:s-mn:aula-02:c2:a": "El monitor de contaminación de superficie",
        "option:rtg-2026:s-mn:aula-02:c2:b": "El dosímetro personal llevado en el tórax",
        "option:rtg-2026:s-mn:aula-02:c2:c": "La gammacámara, durante la adquisición",
        "option:rtg-2026:s-mn:aula-02:c2:d": "El calibrador de dosis del servicio"
      },
      "feedback": {
        "correct": "Exacto. La actividad se mide previamente en el calibrador de dosis, usando la geometría adecuada.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-mn:aula-03:c1": {
      "prompt": "Un fotón se dispersó en el cuerpo y llega a la cámara con menos energía de la esperada. ¿Qué hace la ventana de energía con él?",
      "options": {
        "option:rtg-2026:s-mn:aula-03:c1:a": "Restaura la energía que falta",
        "option:rtg-2026:s-mn:aula-03:c1:b": "Cambia su ángulo para que entre",
        "option:rtg-2026:s-mn:aula-03:c1:c": "Rechaza ese evento de la imagen",
        "option:rtg-2026:s-mn:aula-03:c1:d": "Suma el evento a otro fotón"
      },
      "feedback": {
        "correct": "Exacto. La ventana de energía descarta los fotones que perdieron energía al dispersarse.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-mn:aula-03:c2": {
      "prompt": "Duda pregunta por qué no todos los fotones llegan al cristal si el paciente emite en todas direcciones. ¿Cuál es la explicación?",
      "options": {
        "option:rtg-2026:s-mn:aula-03:c2:a": "El colimador bloquea los de ángulo inadecuado",
        "option:rtg-2026:s-mn:aula-03:c2:b": "Los tubos fotomultiplicadores absorben los fotones",
        "option:rtg-2026:s-mn:aula-03:c2:c": "La ventana de energía actúa antes del colimador",
        "option:rtg-2026:s-mn:aula-03:c2:d": "El cristal devuelve los fotones hacia el paciente"
      },
      "feedback": {
        "correct": "Exacto. El colimador restringe los ángulos de entrada; esa es la concesión que impone sobre la sensibilidad.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-mn:aula-04:c1": {
      "prompt": "Un compañero estudiante pregunta cuándo se vigilan el cuerpo, la ropa y las superficies que puedan estar contaminadas. ¿Qué enseñó la lección?",
      "options": {
        "option:rtg-2026:s-mn:aula-04:c1:a": "Después de confirmar que hubo derrame",
        "option:rtg-2026:s-mn:aula-04:c1:b": "Al final del año, al cerrar el informe",
        "option:rtg-2026:s-mn:aula-04:c1:c": "Cuando se cambia el dosímetro personal",
        "option:rtg-2026:s-mn:aula-04:c1:d": "De forma rutinaria y ante cualquier sospecha"
      },
      "feedback": {
        "correct": "Exacto. La vigilancia es sistemática, según el calendario del servicio, y también se realiza ante cualquier sospecha, con registro.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-mn:aula-04:c2": {
      "prompt": "La etiqueta de un recipiente de desechos muestra el contenido y el radionúclido. ¿Qué otra información enseñada en esta lección debe figurar?",
      "options": {
        "option:rtg-2026:s-mn:aula-04:c2:a": "Fecha de almacenamiento y fecha prevista de liberación",
        "option:rtg-2026:s-mn:aula-04:c2:b": "Teléfono del proveedor de molibdeno-99 del servicio",
        "option:rtg-2026:s-mn:aula-04:c2:c": "Marca de los guantes usados en el procedimiento",
        "option:rtg-2026:s-mn:aula-04:c2:d": "Nombre del estudiante que presenció la eliminación"
      },
      "feedback": {
        "correct": "Exacto. Las fechas permiten controlar el tiempo de almacenamiento hasta la liberación prevista.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-mn:aula-05:c1": {
      "prompt": "El Sr. Jorge, con PET programada a las 09:00, te comenta a las 08:00 que tomó café con azúcar a primera hora. ¿Qué haces?",
      "options": {
        "option:rtg-2026:s-mn:aula-05:c1:a": "Le dices que un poco de azúcar no cambia nada",
        "option:rtg-2026:s-mn:aula-05:c1:b": "Cancelas el examen y lo reprogramas para mañana",
        "option:rtg-2026:s-mn:aula-05:c1:c": "Lo anotas y avisas primero al equipo",
        "option:rtg-2026:s-mn:aula-05:c1:d": "Pides esperar una hora sin decir nada al equipo"
      },
      "feedback": {
        "correct": "Exacto. Comer o beber algo calórico puede cambiar la distribución del material, y el equipo decide cómo proceder.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-mn:aula-05:c2": {
      "prompt": "Durante la adquisición, la cámara baja muy cerca del rostro de un paciente y dice que siente falta de aire por miedo. ¿Cómo actúas en la simulación?",
      "options": {
        "option:rtg-2026:s-mn:aula-05:c2:a": "Le pides que aguante, porque ya casi termina",
        "option:rtg-2026:s-mn:aula-05:c2:b": "Alejas la cámara con tus propias manos",
        "option:rtg-2026:s-mn:aula-05:c2:c": "Le dices que se levante y salga de la sala",
        "option:rtg-2026:s-mn:aula-05:c2:d": "Avisas ya al profesional de imagen y te quedas cerca"
      },
      "feedback": {
        "correct": "Exacto. Quien realiza el examen necesita saber sobre el miedo a espacios cerrados para acompañar al paciente y ajustar con el equipo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-mn:aula-06:c1": {
      "prompt": "¿Por qué no puede omitirse la prueba de uniformidad de hoy porque la de ayer salió bien?",
      "options": {
        "option:rtg-2026:s-mn:aula-06:c1:a": "Muestra el estado de hoy; el programa del servicio fija cuándo",
        "option:rtg-2026:s-mn:aula-06:c1:b": "El resultado de ayer sirve mientras nadie se queje del examen",
        "option:rtg-2026:s-mn:aula-06:c1:c": "Cada profesional de imagen de turno decide solo qué probar",
        "option:rtg-2026:s-mn:aula-06:c1:d": "Repetir la prueba solo atrasa la agenda del día"
      },
      "feedback": {
        "correct": "Exacto. La prueba verifica el estado del equipo en ese momento, y el programa de garantía de calidad define cuándo realizarla.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-mn:aula-06:c2": {
      "prompt": "Tras una reparación de la cámara, ¿quién determina qué pruebas pertinentes deben hacerse antes de volver al uso rutinario?",
      "options": {
        "option:rtg-2026:s-mn:aula-06:c2:a": "El estudiante que acompañó al servicio técnico",
        "option:rtg-2026:s-mn:aula-06:c2:b": "La recepción, según lo llena que esté la agenda",
        "option:rtg-2026:s-mn:aula-06:c2:c": "El físico médico, según el programa del servicio",
        "option:rtg-2026:s-mn:aula-06:c2:d": "El fabricante, sin informar nada al servicio"
      },
      "feedback": {
        "correct": "Exacto. Tras una reparación o sospecha de fallo, el físico médico determina las pruebas pertinentes según el programa de calidad.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-mn:aula-07:c1": {
      "prompt": "¿Por qué preocupa la respiración del paciente a quien apoya en un examen de PET/TC?",
      "options": {
        "option:rtg-2026:s-mn:aula-07:c1:a": "Hace que el radiofármaco salga por los pulmones",
        "option:rtg-2026:s-mn:aula-07:c1:b": "Detiene al instante el giro del tubo de la TC",
        "option:rtg-2026:s-mn:aula-07:c1:c": "Reduce a la mitad la energía de los fotones",
        "option:rtg-2026:s-mn:aula-07:c1:d": "Puede desalinear las dos series del examen"
      },
      "feedback": {
        "correct": "Exacto. El movimiento respiratorio puede causar desalineación entre los cortes de TC y PET.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-mn:aula-07:c2": {
      "prompt": "El campo de la TC es menor que el de la PET. ¿Por qué el paciente suele mantener los brazos elevados en PET/TC?",
      "options": {
        "option:rtg-2026:s-mn:aula-07:c2:a": "Para acortar la espera de captación",
        "option:rtg-2026:s-mn:aula-07:c2:b": "Para reducir el truncamiento en la imagen",
        "option:rtg-2026:s-mn:aula-07:c2:c": "Para bajar la radiación de fondo de la sala",
        "option:rtg-2026:s-mn:aula-07:c2:d": "Para que el material salga antes del cuerpo"
      },
      "feedback": {
        "correct": "Exacto. Con los brazos elevados, menos partes del cuerpo quedan fuera del campo menor de la TC. El protocolo del servicio define la posición.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-mn:aula-08:c1": {
      "prompt": "En un registro ficticio hay prescripción e identificación, pero la actividad administrada está en blanco y el examen ya terminó. ¿Cuál es la conducta correcta?",
      "options": {
        "option:rtg-2026:s-mn:aula-08:c1:a": "Señalar el campo vacío al equipo y no llenarlo",
        "option:rtg-2026:s-mn:aula-08:c1:b": "Copiar el valor prescrito para cerrar el registro",
        "option:rtg-2026:s-mn:aula-08:c1:c": "Estimar el valor y anotarlo a lápiz hasta revisar",
        "option:rtg-2026:s-mn:aula-08:c1:d": "Dejarlo así, pues los registros no son tarea tuya"
      },
      "feedback": {
        "correct": "Exacto. El vacío es información para el equipo, y quien responde por el registro decide qué hacer con él.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-mn:aula-08:c2": {
      "prompt": "Cuando una exposición médica difiere de lo previsto, ¿quién es responsable de la investigación según la lección?",
      "options": {
        "option:rtg-2026:s-mn:aula-08:c2:a": "El transportista que entregó el material",
        "option:rtg-2026:s-mn:aula-08:c2:b": "El estudiante que encontró la discrepancia",
        "option:rtg-2026:s-mn:aula-08:c2:c": "La dirección del servicio y el equipo",
        "option:rtg-2026:s-mn:aula-08:c2:d": "La recepción, al confirmar la agenda del día"
      },
      "feedback": {
        "correct": "Exacto. Ellos investigan, documentan, previenen la repetición e informan al paciente y al médico.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:s-mn:aula-01": {
      "hook": "Completa la frase: con cada semivida, la actividad del material cae...",
      "guided": {
        "prompt": "Una muestra didáctica comienza con 100 unidades de actividad. ¿Cuánto queda después de exactamente una semivida?",
        "options": {
          "option:rtg-2026:s-mn:aula-01:rg:a": "25 unidades",
          "option:rtg-2026:s-mn:aula-01:rg:b": "75 unidades",
          "option:rtg-2026:s-mn:aula-01:rg:c": "90 unidades",
          "option:rtg-2026:s-mn:aula-01:rg:d": "50 unidades"
        },
        "feedback": {
          "correct": "Exacto. Una semivida reduce la actividad a la mitad: de 100 a 50.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un texto de física indica que el yodo-131 tiene una semivida de 8 días. En una muestra de laboratorio, fuera de cualquier atención clínica, ¿qué fracción de la actividad queda tras 24 días?",
        "options": {
          "option:rtg-2026:s-mn:aula-01:rt:a": "Una octava parte",
          "option:rtg-2026:s-mn:aula-01:rt:b": "Una tercera parte",
          "option:rtg-2026:s-mn:aula-01:rt:c": "Una cuarta parte",
          "option:rtg-2026:s-mn:aula-01:rt:d": "La mitad"
        },
        "feedback": {
          "correct": "Exacto. En 24 días caben tres semividas de 8 días: la mitad, una cuarta parte y una octava parte.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-mn:aula-02": {
      "hook": "Completa la frase: el tecnecio-99m sale del generador por elución, usando...",
      "guided": {
        "prompt": "¿Cómo se extrae el tecnecio-99m del generador cuando el servicio lo necesita?",
        "options": {
          "option:rtg-2026:s-mn:aula-02:rg:a": "Una solución salina lo lava hacia afuera",
          "option:rtg-2026:s-mn:aula-02:rg:b": "Un ciclotrón lo separa del molibdeno",
          "option:rtg-2026:s-mn:aula-02:rg:c": "El frasco se calienta hasta evaporarse",
          "option:rtg-2026:s-mn:aula-02:rg:d": "El molibdeno se filtra en el colimador"
        },
        "feedback": {
          "correct": "Exacto. La elución usa solución salina para extraer el tecnecio-99m formado en el generador.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En un turno con mucha carga, un compañero estudiante sugiere: \"Voy a fraccionar esta dosis para adelantar. Solo sigo lo que vi ayer\". ¿Qué respalda la lección?",
        "options": {
          "option:rtg-2026:s-mn:aula-02:rt:a": "Está bien, siempre que otro estudiante mire",
          "option:rtg-2026:s-mn:aula-02:rt:b": "Solo personal capacitado y autorizado manipula",
          "option:rtg-2026:s-mn:aula-02:rt:c": "Está bien si el turno va realmente atrasado",
          "option:rtg-2026:s-mn:aula-02:rt:d": "Está bien si usa guantes y bata de manga larga"
        },
        "feedback": {
          "correct": "Exacto. El servicio debe asegurar que solo personal capacitado y autorizado manipule fuentes. Avisa al equipo sobre la propuesta.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-mn:aula-03": {
      "hook": "Completa la frase: en la gammacámara, el cristal convierte la energía del fotón en...",
      "guided": {
        "prompt": "¿En qué componente de la gammacámara la energía del fotón se convierte en luz?",
        "options": {
          "option:rtg-2026:s-mn:aula-03:rg:a": "El colimador de orificios paralelos",
          "option:rtg-2026:s-mn:aula-03:rg:b": "La ventana de energía",
          "option:rtg-2026:s-mn:aula-03:rg:c": "El cristal centelleador",
          "option:rtg-2026:s-mn:aula-03:rg:d": "La mesa de examen del paciente"
        },
        "feedback": {
          "correct": "Exacto. El cristal centelleador convierte la energía absorbida en luz.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En la vigilancia periódica, el responsable de protección radiológica quiere saber cuánta radiación hay en un punto de la sala donde se guardan fuentes. ¿Qué instrumento responde esa pregunta?",
        "options": {
          "option:rtg-2026:s-mn:aula-03:rt:a": "El calibrador de dosis",
          "option:rtg-2026:s-mn:aula-03:rt:b": "El medidor de tasa de dosis",
          "option:rtg-2026:s-mn:aula-03:rt:c": "El cristal de la gammacámara",
          "option:rtg-2026:s-mn:aula-03:rt:d": "El colimador de la cámara"
        },
        "feedback": {
          "correct": "Exacto. La vigilancia radiológica usa este tipo de medidor para medir la radiación en áreas de trabajo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-mn:aula-04": {
      "hook": "Completa la frase: una gota donde no debe estar la limpia...",
      "guided": {
        "prompt": "En una simulación, hay una gota en el suelo de la sala de administración. ¿Quién se encarga de la limpieza?",
        "options": {
          "option:rtg-2026:s-mn:aula-04:rg:a": "Quien la vio primero, para ahorrar tiempo",
          "option:rtg-2026:s-mn:aula-04:rg:b": "El equipo de limpieza general del edificio",
          "option:rtg-2026:s-mn:aula-04:rg:c": "El estudiante, con guantes desechables",
          "option:rtg-2026:s-mn:aula-04:rg:d": "Personal capacitado, con el responsable"
        },
        "feedback": {
          "correct": "Exacto. La limpieza y la verificación corresponden a personal capacitado, según el plan del servicio.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un compañero estudiante dice: \"Este guante tocó tecnecio-99m, pero su semivida es corta. Puedo tirarlo a la basura común porque igual desaparecerá\". ¿Qué respalda la lección?",
        "options": {
          "option:rtg-2026:s-mn:aula-04:rt:a": "Está bien si espera seis horas primero",
          "option:rtg-2026:s-mn:aula-04:rt:b": "Está bien, pues semivida corta no requiere control",
          "option:rtg-2026:s-mn:aula-04:rt:c": "La eliminación sigue el plan; avisa al equipo",
          "option:rtg-2026:s-mn:aula-04:rt:d": "Está bien si lo anota en su propia hoja"
        },
        "feedback": {
          "correct": "Exacto. La segregación, el tiempo de almacenamiento y la liberación siguen el procedimiento del servicio, no una decisión individual.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-mn:aula-05": {
      "hook": "Completa la frase: ante lactancia y embarazo, el estudiante recopila la información y...",
      "guided": {
        "prompt": "Al completar el formulario, una paciente dice que está amamantando a su bebé de tres meses. ¿Cuál es tu parte?",
        "options": {
          "option:rtg-2026:s-mn:aula-05:rg:a": "Pasarlo al equipo, que le da indicaciones",
          "option:rtg-2026:s-mn:aula-05:rg:b": "Indicarle cuántos días suspender la lactancia",
          "option:rtg-2026:s-mn:aula-05:rg:c": "Decirle que extraiga y guarde leche ahora",
          "option:rtg-2026:s-mn:aula-05:rg:d": "No anotarlo, pues la lactancia no cambia nada"
        },
        "feedback": {
          "correct": "Exacto. El servicio debe instruir por escrito y verbalmente a la paciente en lactancia antes, durante y después del procedimiento.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "El Sr. Jorge llega a su gammagrafía con reloj y una cadena de plata. Antes de entrar a la sala, ¿qué le explicas en la simulación?",
        "options": {
          "option:rtg-2026:s-mn:aula-05:rt:a": "Que el metal solo importa en resonancia magnética",
          "option:rtg-2026:s-mn:aula-05:rt:b": "Que puede dejarse todo si permanece bien quieto",
          "option:rtg-2026:s-mn:aula-05:rt:c": "Que los accesorios se retiran porque pueden interferir",
          "option:rtg-2026:s-mn:aula-05:rt:d": "Que el examen deberá posponerse para otro día"
        },
        "feedback": {
          "correct": "Exacto. Las joyas y accesorios suelen retirarse porque pueden interferir en el examen. Sigue el protocolo del servicio.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-mn:aula-06": {
      "hook": "Completa la frase: no ajustamos un resultado fuera de tolerancia; nos detenemos, registramos y...",
      "guided": {
        "prompt": "En la simulación, la prueba diaria de ventana de energía sale fuera de rango. ¿Qué haces?",
        "options": {
          "option:rtg-2026:s-mn:aula-06:rg:a": "Avisas al equipo y al responsable de protección",
          "option:rtg-2026:s-mn:aula-06:rg:b": "Cambias el rango en pantalla para que apruebe",
          "option:rtg-2026:s-mn:aula-06:rg:c": "Lo ignoras, pues otra prueba sí aprobó hoy",
          "option:rtg-2026:s-mn:aula-06:rg:d": "Esperas a que termine la agenda para comentarlo"
        },
        "feedback": {
          "correct": "Exacto. Después de detenerte y registrar lo visto, la información pasa a quienes deciden.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Hoy el servicio usará un radionúclido diferente al habitual. ¿Qué debe verificar la prueba de ventana de energía en este caso?",
        "options": {
          "option:rtg-2026:s-mn:aula-06:rt:a": "Si el paciente lleva más horas de ayuno",
          "option:rtg-2026:s-mn:aula-06:rt:b": "Si el colimador en uso no tiene daños",
          "option:rtg-2026:s-mn:aula-06:rt:c": "Si la sala tiene menor radiación de fondo",
          "option:rtg-2026:s-mn:aula-06:rt:d": "Si la ventana está centrada para este material"
        },
        "feedback": {
          "correct": "Exacto. La ventana se verifica para cada radionúclido empleado en la rutina.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-mn:aula-07": {
      "hook": "Completa la frase: en la aniquilación, los dos fotones salen en...",
      "guided": {
        "prompt": "¿Cómo salen los dos fotones gamma tras la aniquilación del positrón y el electrón?",
        "options": {
          "option:rtg-2026:s-mn:aula-07:rg:a": "En la misma dirección, uno detrás del otro",
          "option:rtg-2026:s-mn:aula-07:rg:b": "En direcciones opuestas, al mismo tiempo",
          "option:rtg-2026:s-mn:aula-07:rg:c": "En ángulo recto, uno hacia cada costado",
          "option:rtg-2026:s-mn:aula-07:rg:d": "En cualquier dirección, sin relación entre sí"
        },
        "feedback": {
          "correct": "Exacto. El par sale en direcciones opuestas y los detectores de PET registran esos fotones.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un compañero pregunta para qué sirve la TC en SPECT/TC, si la gammagrafía sola también produce imágenes. ¿Qué respondes?",
        "options": {
          "option:rtg-2026:s-mn:aula-07:rt:a": "Sirve para administrar el material radiactivo",
          "option:rtg-2026:s-mn:aula-07:rt:b": "Sirve para girar los cabezales de la SPECT",
          "option:rtg-2026:s-mn:aula-07:rt:c": "Corrige la atenuación y localiza la señal",
          "option:rtg-2026:s-mn:aula-07:rt:d": "Sustituye por completo a la SPECT"
        },
        "feedback": {
          "correct": "Exacto. La TC da la base para corregir la atenuación y sitúa la señal en la anatomía.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-mn:aula-08": {
      "hook": "Completa la frase: cuando falta un registro, el estudiante no lo llena; en su lugar...",
      "guided": {
        "prompt": "En un registro ficticio falta la vigilancia de superficies de hoy. ¿Qué haces?",
        "options": {
          "option:rtg-2026:s-mn:aula-08:rg:a": "Escribes \"sin contaminación\" para ponerlo al día",
          "option:rtg-2026:s-mn:aula-08:rg:b": "Copias el resultado de ayer en la casilla de hoy",
          "option:rtg-2026:s-mn:aula-08:rg:c": "Haces la medición tú mismo y llenas el campo",
          "option:rtg-2026:s-mn:aula-08:rg:d": "Señalas el vacío al equipo y no llenas nada"
        },
        "feedback": {
          "correct": "Exacto. El vacío es un hallazgo: lo describes y lo llevas a quien responde por la vigilancia.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En el registro ficticio de desechos, dos recipientes tienen la misma fecha, pero uno no indica el radionúclido. ¿Qué muestra la comparación y qué haces?",
        "options": {
          "option:rtg-2026:s-mn:aula-08:rt:a": "Nada grave: la misma fecha permite deducirlo",
          "option:rtg-2026:s-mn:aula-08:rt:b": "Falta un dato del desecho; lo señalas al equipo",
          "option:rtg-2026:s-mn:aula-08:rt:c": "Falta un dato; lo copias del recipiente vecino",
          "option:rtg-2026:s-mn:aula-08:rt:d": "Sobra un recipiente; lo llevas para eliminación"
        },
        "feedback": {
          "correct": "Exacto. El radionúclido forma parte del registro y el vacío va a quien responde por él, sin que tú lo llenes.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
