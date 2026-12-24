// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M13_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m13",
  "unitId": "unit:rtg-2026:m13",
  "contentVersion": "rtg-2026-m13-v1",
  "locale": "es",
  "materialSha256": "f3a59162414cce70baa5648b2be8e53d1d1f4fc932b765b3c03de4f108c1a6cb",
  "presentation": {
    "title": "Medicina nuclear, radioterapia e intervencionista",
    "description": "Panorama de medicina nuclear, radioterapia y radiología intervencionista: origen de la radiación, flujo de trabajo, funciones del equipo, protección y cuándo pedir apoyo.",
    "unitTitle": "Medicina nuclear, radioterapia e intervencionista",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Medicina nuclear, radioterapia e intervencionista."
    }
  },
  "activities": {
    "activity:rtg-2026:m13:aula-01": {
      "step:rtg-2026:m13:aula-01:abertura": {
        "kind": "presentation",
        "title": "Cómo funciona la medicina nuclear",
        "body": "Hoy aprenderás a identificar de dónde proviene la señal en medicina nuclear y a ordenar las etapas de una visita.",
        "dialogue": {
          "setting": "Recepción de medicina nuclear",
          "lines": [
            {
              "text": "La gammacámara se acerca mucho al paciente y no hay tubo de rayos X. ¿De dónde sale la radiación que forma la imagen?"
            },
            {
              "text": "Buena pregunta. Fíjate también en el orden aquí: primero la inyección, luego una espera y después la adquisición."
            },
            {
              "text": "Guarda la pregunta de Duda: ¿de dónde viene la radiación y qué equipo la detecta?"
            }
          ]
        }
      },
      "step:rtg-2026:m13:aula-01:conceito": {
        "kind": "presentation",
        "title": "La señal proviene del interior",
        "body": "En radiografía y TC, el tubo emite rayos X y el detector registra lo que atraviesa el cuerpo. En medicina nuclear (MN), el paciente recibe un radiofármaco, por lo general por vía intravenosa: una molécula marcada con un átomo radiactivo. Se concentra en la región de interés y emite radiación gamma desde el interior del cuerpo. La gammacámara solo detecta esa energía y la convierte en imagen; no emite radiación. El flujo incluye verificar la identidad, administración por personal habilitado, tiempo de captación, adquisición e indicaciones al alta. Con el tiempo, el material decae y se elimina; beber líquidos facilita su eliminación.",
        "keyPoints": [
          "En radiografía la fuente es el tubo; en medicina nuclear, el radiofármaco en el paciente.",
          "La gammacámara detecta radiación, no la emite.",
          "Entre la administración y la imagen existe un tiempo de captación."
        ]
      },
      "interaction:rtg-2026:m13:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la cadena de la radiografía que estudiaste antes, ¿de dónde proviene la radiación que forma la imagen?",
        "help": "Piensa en qué produce el haz antes de que llegue al paciente.",
        "feedback": {
          "correct": "Exacto. El tubo es la fuente y el detector registra lo que atraviesa el cuerpo. Tenlo presente para comparar.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la cadena de la radiografía que estudiaste antes, ¿de dónde proviene la radiación que forma la imagen?",
        "options": {
          "option:rtg-2026:m13:aula-01:i1:a": {
            "label": "Del detector, que emite y registra la radiación",
            "explanation": "El detector solo registra lo que llega hasta él. Piensa en qué componente produce el haz del otro lado del paciente."
          },
          "option:rtg-2026:m13:aula-01:i1:b": {
            "label": "Del tubo de rayos X, fuera del paciente",
            "explanation": "Exacto. El tubo es la fuente y el detector registra lo que atraviesa el cuerpo. Tenlo presente para comparar."
          },
          "option:rtg-2026:m13:aula-01:i1:c": {
            "label": "Del cuerpo del paciente, que emite radiación por sí solo",
            "explanation": "En radiografía el cuerpo atenúa un haz externo. Sigue el haz hasta su origen."
          },
          "option:rtg-2026:m13:aula-01:i1:d": {
            "label": "De la mesa de examen, calentada por el generador",
            "explanation": "La mesa solo sostiene al paciente. Empieza por el componente que produce el haz."
          }
        }
      },
      "interaction:rtg-2026:m13:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada elemento de un examen de medicina nuclear con su función.",
        "help": "Empareja primero la fuente y el detector. Luego piensa en cuándo actúan los otros dos.",
        "feedback": {
          "correct": "El radiofármaco emite y la gammacámara detecta. La espera permite la captación y los líquidos facilitan la eliminación.",
          "incorrect": "Empieza por la fuente dentro del cuerpo y el equipo que detecta su radiación."
        },
        "prompt": "Relaciona cada elemento de un examen de medicina nuclear con su función.",
        "pairs": {
          "pair:rtg-2026:m13:aula-01:i2:1": {
            "left": "Radiofármaco",
            "right": "Emite radiación gamma desde el interior del cuerpo"
          },
          "pair:rtg-2026:m13:aula-01:i2:2": {
            "left": "Gammacámara",
            "right": "Detecta la radiación y la convierte en imagen"
          },
          "pair:rtg-2026:m13:aula-01:i2:3": {
            "left": "Tiempo de captación",
            "right": "Permite que el radiofármaco se acumule en la región"
          },
          "pair:rtg-2026:m13:aula-01:i2:4": {
            "left": "Líquidos tras el examen",
            "right": "Ayudan al cuerpo a eliminar el material"
          }
        }
      },
      "interaction:rtg-2026:m13:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena las etapas de una visita de medicina nuclear según lo enseñado en esta lección.",
        "help": "Pregúntate qué debe haber ocurrido antes de cada paso.",
        "feedback": {
          "correct": "Verificar identidad, administrar, esperar, adquirir y orientar. El material necesita tiempo para acumularse antes de la imagen.",
          "incorrect": "Verifica la identidad antes de administrar y respeta el tiempo de captación antes de adquirir las imágenes."
        },
        "prompt": "Ordena las etapas de una visita de medicina nuclear según lo enseñado en esta lección.",
        "items": {
          "item:rtg-2026:m13:aula-01:i3:2": "Un profesional habilitado administra el radiofármaco",
          "item:rtg-2026:m13:aula-01:i3:5": "El paciente recibe las indicaciones al alta",
          "item:rtg-2026:m13:aula-01:i3:3": "El paciente espera durante el tiempo de captación",
          "item:rtg-2026:m13:aula-01:i3:1": "Verificar la identidad del paciente",
          "item:rtg-2026:m13:aula-01:i3:4": "La gammacámara adquiere las imágenes"
        }
      },
      "interaction:rtg-2026:m13:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué explicación corresponde a lo que aprendiste?",
        "help": "Piensa de dónde proviene la radiación y qué función cumple la gammacámara.",
        "feedback": {
          "correct": "Exacto. La gammacámara usa la energía del radiofármaco para formar la imagen; acercarla no añade radiación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué explicación corresponde a lo que aprendiste?",
        "context": "El Sr. Jorge está recostado bajo la gammacámara 40 minutos después de su inyección. El detector se acerca mucho a su pecho y le pregunta a Caio: \"¿Voy a recibir mucha radiación porque esta máquina esté tan cerca?\".",
        "options": {
          "option:rtg-2026:m13:aula-01:i4:a": {
            "label": "La cámara emite un haz débil como un tubo de rayos X",
            "explanation": "Eso describe un tubo de rayos X. Piensa si aquí la cámara emite radiación o la detecta."
          },
          "option:rtg-2026:m13:aula-01:i4:b": {
            "label": "La cámara emite rayos gamma y registra lo que rebota",
            "explanation": "La gammacámara es un detector. Rastrea hasta su origen la radiación que registra."
          },
          "option:rtg-2026:m13:aula-01:i4:c": {
            "label": "La cámara solo capta la radiación del material recibido",
            "explanation": "Exacto. La gammacámara usa la energía del radiofármaco para formar la imagen; acercarla no añade radiación."
          },
          "option:rtg-2026:m13:aula-01:i4:d": {
            "label": "En este examen no hay radiación, así que no se preocupe",
            "explanation": "Sí hay radiación procedente del material administrado. Tranquilizar al paciente requiere darle información exacta."
          }
        }
      },
      "interaction:rtg-2026:m13:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Una compañera pregunta: \"Al paciente le pusieron una inyección y le pidieron esperar dos horas. ¿Se dañó el equipo?\". ¿Qué explica esa espera?",
        "help": "Piensa en qué debe ocurrir dentro del cuerpo antes de adquirir las imágenes.",
        "feedback": {
          "correct": "Exacto. El protocolo fija un tiempo de captación entre la administración y la imagen, que varía según el estudio.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Una compañera pregunta: \"Al paciente le pusieron una inyección y le pidieron esperar dos horas. ¿Se dañó el equipo?\". ¿Qué explica esa espera?",
        "options": {
          "option:rtg-2026:m13:aula-01:i5:a": {
            "label": "Es parte del examen para que el material se acumule",
            "explanation": "Exacto. El protocolo fija un tiempo de captación entre la administración y la imagen, que varía según el estudio."
          },
          "option:rtg-2026:m13:aula-01:i5:b": {
            "label": "El tubo de rayos X debe calentarse antes de emitir",
            "explanation": "Aquí ningún tubo de rayos X produce la señal. Revisa de dónde proviene la señal en medicina nuclear."
          },
          "option:rtg-2026:m13:aula-01:i5:c": {
            "label": "La radiación de la sala debe disiparse antes de la imagen",
            "explanation": "La espera responde a lo que ocurre con el material dentro del cuerpo del paciente. Repasa qué sucede en ese intervalo."
          },
          "option:rtg-2026:m13:aula-01:i5:d": {
            "label": "El retraso indica un fallo y hay que reprogramar el examen",
            "explanation": "La espera forma parte rutinaria de este examen. Repasa la secuencia enseñada en la lección."
          }
        }
      },
      "step:rtg-2026:m13:aula-01:fecho": {
        "kind": "presentation",
        "title": "La fuente y el detector",
        "body": "En medicina nuclear, la señal proviene del interior del paciente y la gammacámara la detecta. Ahora puedes ordenar el flujo desde la verificación de identidad hasta las indicaciones al alta.",
        "dialogue": {
          "lines": [
            {
              "text": "Cuando entres en una sala nueva, empieza preguntándote de dónde sale la radiación."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m13:aula-02": {
      "step:rtg-2026:m13:aula-02:abertura": {
        "kind": "presentation",
        "title": "Protección y vigilancia en medicina nuclear",
        "body": "Hoy aprenderás a distinguir exposición de contaminación y a saber cuándo detenerte y llamar al responsable de protección radiológica.",
        "dialogue": {
          "setting": "Pasillo de medicina nuclear al final del turno",
          "lines": [
            {
              "text": "Antes de salir de la zona controlada, paso el monitor por mis manos, la bata y la mesa de trabajo. Lo hago también ante cualquier sospecha y registro el resultado."
            },
            {
              "text": "Pero usaste guantes todo el tiempo, y en la sala de rayos X nadie hace eso. ¿Por qué aquí es distinto?"
            },
            {
              "text": "Empieza separando dos cosas: la radiación que llega hasta ti y el material radiactivo que acaba donde no debe."
            }
          ]
        }
      },
      "step:rtg-2026:m13:aula-02:conceito": {
        "kind": "presentation",
        "title": "Exposición y contaminación",
        "body": "La exposición ocurre cuando la radiación alcanza el cuerpo, como en una radiografía. La contaminación significa que hay material radiactivo donde no debe estar: en piel, ropa, superficies o dentro del cuerpo. Una gota de radiofármaco fuera de lugar ya es contaminación. Las guías internacionales indican guantes desechables, bata de manga larga y una sala de espera separada para pacientes inyectados. El personal vigila y registra controles de personas, ropa y superficies al salir de la zona controlada y ante toda sospecha. Como estudiante, detente, describe lo visto y llama al responsable de protección radiológica; deja la limpieza al personal habilitado.",
        "keyPoints": [
          "Exposición: radiación que llega al cuerpo. Contaminación: material radiactivo fuera de lugar.",
          "Vigila con el monitor al salir de la zona controlada y ante cualquier sospecha, registrando siempre el resultado.",
          "Si sospechas contaminación, no toques, avisa a los demás y llama al responsable de protección radiológica."
        ]
      },
      "interaction:rtg-2026:m13:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior, ¿dónde quedaba la fuente de radiación después de administrar el radiofármaco?",
        "help": "Piensa de dónde proviene la señal en medicina nuclear frente a la radiografía.",
        "feedback": {
          "correct": "Exacto. Por eso los pacientes que recibieron un radiofármaco suelen usar sala de espera y baño separados.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior, ¿dónde quedaba la fuente de radiación después de administrar el radiofármaco?",
        "options": {
          "option:rtg-2026:m13:aula-02:i1:a": {
            "label": "En la gammacámara, que emite la señal",
            "explanation": "La gammacámara detecta la señal. Piensa qué emite después de la administración."
          },
          "option:rtg-2026:m13:aula-02:i1:b": {
            "label": "En la jeringa vacía, que ya no tiene actividad",
            "explanation": "El material que genera la imagen está en otro lugar tras la administración. Rastrea adónde fue."
          },
          "option:rtg-2026:m13:aula-02:i1:c": {
            "label": "En el monitor que muestra las imágenes",
            "explanation": "El monitor solo muestra imágenes. Repasa dónde se origina la señal en esta modalidad."
          },
          "option:rtg-2026:m13:aula-02:i1:d": {
            "label": "En el paciente, que pasa a emitir radiación",
            "explanation": "Exacto. Por eso los pacientes que recibieron un radiofármaco suelen usar sala de espera y baño separados."
          }
        }
      },
      "interaction:rtg-2026:m13:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada medida de protección radiológica con la función que cumple.",
        "help": "Pregúntate qué hace cada medida: ¿impide contacto, verifica, registra o separa?",
        "feedback": {
          "correct": "Estas medidas aportan barrera, verificación, registro y separación.",
          "incorrect": "Una medida evita contacto, otra verifica, otra conserva el dato y otra separa personas."
        },
        "prompt": "Relaciona cada medida de protección radiológica con la función que cumple.",
        "pairs": {
          "pair:rtg-2026:m13:aula-02:i2:1": {
            "left": "Guantes y bata de manga larga",
            "right": "Evitan que el material toque la piel o la ropa"
          },
          "pair:rtg-2026:m13:aula-02:i2:2": {
            "left": "Monitor de contaminación",
            "right": "Verifica cuerpo, ropa y superficies de trabajo"
          },
          "pair:rtg-2026:m13:aula-02:i2:3": {
            "left": "Registro de vigilancia",
            "right": "Guarda las lecturas para consultarlas después"
          },
          "pair:rtg-2026:m13:aula-02:i2:4": {
            "left": "Sala de espera exclusiva",
            "right": "Separa del público al paciente que recibió el radiofármaco"
          }
        }
      },
      "interaction:rtg-2026:m13:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cómo clasifica la lección lo que le ocurrió a Duda?",
        "help": "Piensa si en algún momento el material radiactivo pudo llegar hasta ella.",
        "feedback": {
          "correct": "Exacto. La contaminación exige transferencia de material radiactivo. Sus dudas sobre exposición puede consultarlas con el responsable de protección radiológica.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo clasifica la lección lo que le ocurrió a Duda?",
        "context": "Duda estuvo unos dos minutos junto a un paciente que recibió un radiofármaco en la sala de espera exclusiva, sin tocar nada. Más tarde le preocupa haberse contaminado y pregunta si debe lavar su ropa.",
        "options": {
          "option:rtg-2026:m13:aula-02:i3:a": {
            "label": "Exposición a la radiación, sin transferencia de material",
            "explanation": "Exacto. La contaminación exige transferencia de material radiactivo. Sus dudas sobre exposición puede consultarlas con el responsable de protección radiológica."
          },
          "option:rtg-2026:m13:aula-02:i3:b": {
            "label": "Contaminación externa porque la radiación se pegó a su ropa",
            "explanation": "La contaminación externa exige material radiactivo sobre piel o ropa. Piensa si hubo contacto con material."
          },
          "option:rtg-2026:m13:aula-02:i3:c": {
            "label": "Contaminación interna por respirar radiación gamma",
            "explanation": "La contaminación interna requiere ingreso de material al cuerpo, al tragarlo o inhalarlo. Estar cerca no transfiere material."
          },
          "option:rtg-2026:m13:aula-02:i3:d": {
            "label": "Ninguna, porque el paciente inyectado no emite radiación",
            "explanation": "El paciente sí emite radiación tras la administración. Repasa qué actúa como fuente aquí."
          }
        }
      },
      "interaction:rtg-2026:m13:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cuál es tu siguiente paso?",
        "help": "No sabes qué líquido es. ¿Quién tiene el instrumento y la responsabilidad para verificarlo?",
        "feedback": {
          "correct": "Exacto. Puede ser contaminación. Evita que alguien la pise y llama al responsable de protección radiológica, quien medirá y decidirá.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cuál es tu siguiente paso?",
        "context": "En una simulación acompañas a Caio por el servicio. Al pasar por la sala de administración vacía, ves una gota de líquido en el piso cerca de la mesa con jeringas con protector blindado. Una persona del equipo de limpieza avanza por el pasillo con su carro.",
        "options": {
          "option:rtg-2026:m13:aula-02:i4:a": {
            "label": "Secarla con papel absorbente para que nadie resbale",
            "explanation": "Secarla podría esparcir el material y contaminarte. Como estudiante, detente y pide ayuda."
          },
          "option:rtg-2026:m13:aula-02:i4:b": {
            "label": "No tocarla, avisar y llamar al responsable de protección",
            "explanation": "Exacto. Puede ser contaminación. Evita que alguien la pise y llama al responsable de protección radiológica, quien medirá y decidirá."
          },
          "option:rtg-2026:m13:aula-02:i4:c": {
            "label": "Rodearla con cuidado y seguir con la actividad del día",
            "explanation": "Seguir de largo deja el riesgo para la siguiente persona. Piensa a quién se debe avisar ante sospecha de contaminación."
          },
          "option:rtg-2026:m13:aula-02:i4:d": {
            "label": "Pedir al personal de limpieza que lave el piso con agua",
            "explanation": "Lavar el piso podría extender el material y exponer a un compañero. Avisa primero al responsable de protección radiológica."
          }
        }
      },
      "interaction:rtg-2026:m13:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: El personal cubre el piso y la cama con material absorbente de reverso plástico para un paciente hospitalizado en terapia con radiofármaco. ¿Qué principio explica esa medida?",
        "help": "Piensa si la barrera actúa contra la radiación o contra el material que cae en una superficie.",
        "feedback": {
          "correct": "Exacto. La cubierta desechable retiene salpicaduras antes de que toquen el piso o la cama. Igual se vigila la habitación antes del siguiente paciente.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "El personal cubre el piso y la cama con material absorbente de reverso plástico para un paciente hospitalizado en terapia con radiofármaco. ¿Qué principio explica esa medida?",
        "options": {
          "option:rtg-2026:m13:aula-02:i5:a": {
            "label": "El plástico bloquea la radiación gamma del paciente",
            "explanation": "El plástico fino no sirve de blindaje contra radiación gamma. Piensa qué impide que esa cubierta alcance la superficie."
          },
          "option:rtg-2026:m13:aula-02:i5:b": {
            "label": "El plástico reduce la actividad del radiofármaco",
            "explanation": "Cubrir una superficie no cambia la actividad del material. ¿Qué evita que llegue al piso?"
          },
          "option:rtg-2026:m13:aula-02:i5:c": {
            "label": "La barrera evita que el material llegue al piso",
            "explanation": "Exacto. La cubierta desechable retiene salpicaduras antes de que toquen el piso o la cama. Igual se vigila la habitación antes del siguiente paciente."
          },
          "option:rtg-2026:m13:aula-02:i5:d": {
            "label": "El plástico hace innecesario vigilar la habitación",
            "explanation": "El personal sigue vigilando la habitación tras el alta. La barrera solo facilita retirar cualquier contaminación."
          }
        }
      },
      "step:rtg-2026:m13:aula-02:fecho": {
        "kind": "presentation",
        "title": "Radiación y material radiactivo",
        "body": "Ahora puedes distinguir exposición de contaminación, explicar las barreras y los registros de vigilancia, y actuar ante una sospecha: no tocar la zona, avisar a los demás y llamar al responsable de protección radiológica.",
        "dialogue": {
          "lines": [
            {
              "text": "Lo que dejas registrado permite a la siguiente persona rastrear adónde fue el material."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m13:aula-03": {
      "step:rtg-2026:m13:aula-03:abertura": {
        "kind": "presentation",
        "title": "La radioterapia en el cuidado oncológico",
        "body": "Hoy aprenderás a relacionar el propósito de la radioterapia con la función de cada integrante del equipo y las verificaciones previas a cada sesión.",
        "dialogue": {
          "setting": "Sala de espera de radioterapia",
          "lines": [
            {
              "text": "Hoy es mi décima sesión. Vengo todos los días de lunes a viernes. ¿Esa máquina no toma imágenes?",
              "name": "Sra. Marta"
            },
            {
              "text": "Yo también pensé que era un examen de imagen. ¿Qué hace aquí la radiación?"
            },
            {
              "text": "Guarda esa pregunta y fíjate cuántas personas verifican lo mismo antes de encender el equipo."
            }
          ]
        }
      },
      "step:rtg-2026:m13:aula-03:conceito": {
        "kind": "presentation",
        "title": "La radiación como tratamiento",
        "body": "En radioterapia (RT), la radiación ionizante trata al paciente: destruye células tumorales o frena su multiplicación para curar, controlar la enfermedad o aliviar síntomas. En la radioterapia de haz externo, el equipo está fuera del cuerpo y las sesiones suelen ser diarias de lunes a viernes. En la braquiterapia, la fuente se coloca en la zona tratada o cerca de ella. El oncólogo radioterápico prescribe el tratamiento. Los físicos médicos calculan la dosis y controlan la calidad del equipo. El profesional de radioterapia posiciona al paciente y opera el equipo. Enfermería orienta los cuidados. Antes de cada sesión, marcas en la piel verifican la posición planeada.",
        "keyPoints": [
          "El diagnóstico por imagen usa radiación para ver; la radioterapia la usa para tratar.",
          "El equipo divide funciones para prescribir, calcular la dosis y posicionar.",
          "El equipo verifica el posicionamiento antes de cada sesión de tratamiento."
        ]
      },
      "interaction:rtg-2026:m13:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En los exámenes de imagen que estudiaste hasta ahora, ¿cómo orienta la protección radiológica la dosis al paciente?",
        "help": "Piensa qué debe lograr la radiación en un examen diagnóstico.",
        "feedback": {
          "correct": "Exacto. En diagnóstico por imagen se busca la menor exposición que ofrezca la imagen necesaria. Compáralo con el propósito de hoy.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En los exámenes de imagen que estudiaste hasta ahora, ¿cómo orienta la protección radiológica la dosis al paciente?",
        "options": {
          "option:rtg-2026:m13:aula-03:i1:a": {
            "label": "Usar la dosis más alta posible para mayor nitidez",
            "explanation": "Más dosis no es el objetivo. Repasa el principio de optimización visto anteriormente."
          },
          "option:rtg-2026:m13:aula-03:i1:b": {
            "label": "Usar la misma dosis fija para todos los pacientes",
            "explanation": "La exposición depende del examen y del paciente. Piensa en lo aprendido sobre optimización."
          },
          "option:rtg-2026:m13:aula-03:i1:c": {
            "label": "Usar la dosis mínima que cumpla la calidad de imagen",
            "explanation": "Exacto. En diagnóstico por imagen se busca la menor exposición que ofrezca la imagen necesaria. Compáralo con el propósito de hoy."
          },
          "option:rtg-2026:m13:aula-03:i1:d": {
            "label": "No usar dosis, porque la imagen no entrega radiación",
            "explanation": "Los exámenes con rayos X sí entregan dosis. Repasa por qué conviene optimizar la exposición."
          }
        }
      },
      "interaction:rtg-2026:m13:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona a cada integrante del equipo de radioterapia con la función descrita en la lección.",
        "help": "Empieza por quien prescribe el tratamiento y luego ubica a quien convierte esa prescripción en cálculo de dosis.",
        "feedback": {
          "correct": "Prescribir, calcular, posicionar y orientar cuidados son funciones distintas que se verifican y apoyan entre sí.",
          "incorrect": "Piensa quién decide el tratamiento, quién calcula la dosis y quién posiciona al paciente."
        },
        "prompt": "Relaciona a cada integrante del equipo de radioterapia con la función descrita en la lección.",
        "pairs": {
          "pair:rtg-2026:m13:aula-03:i2:1": {
            "left": "Oncólogo radioterápico",
            "right": "Define el tratamiento y prescribe la dosis"
          },
          "pair:rtg-2026:m13:aula-03:i2:2": {
            "left": "Físico médico",
            "right": "Calcula la dosis y verifica la calidad del equipo"
          },
          "pair:rtg-2026:m13:aula-03:i2:3": {
            "left": "Profesional de radioterapia",
            "right": "Posiciona al paciente y opera el equipo"
          },
          "pair:rtg-2026:m13:aula-03:i2:4": {
            "left": "Equipo de enfermería",
            "right": "Orienta los cuidados del paciente durante el tratamiento"
          }
        }
      },
      "interaction:rtg-2026:m13:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: La historia clínica ficticia del Sr. Jorge indica radioterapia para reducir un tumor doloroso, sin expectativa de curación. ¿Qué propósito del tratamiento ilustra este caso?",
        "help": "La historia clínica describe qué espera lograr el tratamiento. Busca el propósito que encaja.",
        "feedback": {
          "correct": "Exacto. Cuando la curación no es posible, la radioterapia puede reducir el tumor y aliviar el dolor y otros síntomas.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "La historia clínica ficticia del Sr. Jorge indica radioterapia para reducir un tumor doloroso, sin expectativa de curación. ¿Qué propósito del tratamiento ilustra este caso?",
        "options": {
          "option:rtg-2026:m13:aula-03:i3:a": {
            "label": "Obtener imágenes para seguir el tumor durante la sesión",
            "explanation": "El haz de tratamiento actúa sobre las células tumorales. Piensa qué busca lograr el equipo."
          },
          "option:rtg-2026:m13:aula-03:i3:b": {
            "label": "Aliviar síntomas y mejorar la calidad de vida",
            "explanation": "Exacto. Cuando la curación no es posible, la radioterapia puede reducir el tumor y aliviar el dolor y otros síntomas."
          },
          "option:rtg-2026:m13:aula-03:i3:c": {
            "label": "Curar la enfermedad, porque toda radioterapia busca curar",
            "explanation": "El tratamiento puede tener distintos propósitos. Repasa los objetivos citados en esta lección."
          },
          "option:rtg-2026:m13:aula-03:i3:d": {
            "label": "Medir la radiación que emite el propio tumor",
            "explanation": "El tumor no es la fuente de radiación. Piensa qué hace la radioterapia en las células tumorales."
          }
        }
      },
      "interaction:rtg-2026:m13:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces a continuación?",
        "help": "Piensa para qué sirven las marcas y quién verifica la posición antes de encender el haz.",
        "feedback": {
          "correct": "Exacto. Las marcas guían la posición en cada sesión. Si se borraron, el equipo de tratamiento verifica y decide cómo proceder.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces a continuación?",
        "context": "En una simulación observas el posicionamiento de la Sra. Marta para su sesión de hoy. Las marcas en la piel de un lado casi se borraron y llamaron al profesional de radioterapia a la sala de control. La Sra. Marta dice: \"Alinéeme como pueda, es solo por hoy\".",
        "options": {
          "option:rtg-2026:m13:aula-03:i4:a": {
            "label": "Remarcar las líneas con bolígrafo para no retrasar el turno",
            "explanation": "Redibujar una marca por tu cuenta puede fijar una posición errónea. Quien responde por el posicionamiento debe verificarlo."
          },
          "option:rtg-2026:m13:aula-03:i4:b": {
            "label": "Usar la marca aún visible y completar el posicionamiento",
            "explanation": "Una referencia incompleta vuelve incierto el posicionamiento. Repasa qué debe verificarse antes del tratamiento."
          },
          "option:rtg-2026:m13:aula-03:i4:c": {
            "label": "Pedir a la Sra. Marta que señale dónde estaba la marca",
            "explanation": "La memoria del paciente no sustituye la referencia del plan. Lleva la duda al profesional de radioterapia."
          },
          "option:rtg-2026:m13:aula-03:i4:d": {
            "label": "Detenerte y avisar al profesional antes de cualquier ajuste",
            "explanation": "Exacto. Las marcas guían la posición en cada sesión. Si se borraron, el equipo de tratamiento verifica y decide cómo proceder."
          }
        }
      },
      "interaction:rtg-2026:m13:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En braquiterapia, el físico médico usa una imagen para calcular la dosis tras colocar el aplicador y el médico verifica antes de iniciar el tratamiento. ¿Qué principio ilustra esto?",
        "help": "Observa cuántos profesionales intervienen y qué hace cada uno con la dosis.",
        "feedback": {
          "correct": "Exacto. También en braquiterapia más de un profesional verifica la dosis antes de administrarla.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En braquiterapia, el físico médico usa una imagen para calcular la dosis tras colocar el aplicador y el médico verifica antes de iniciar el tratamiento. ¿Qué principio ilustra esto?",
        "options": {
          "option:rtg-2026:m13:aula-03:i5:a": {
            "label": "Quien calcula y quien prescribe verifican antes de aplicar",
            "explanation": "Exacto. También en braquiterapia más de un profesional verifica la dosis antes de administrarla."
          },
          "option:rtg-2026:m13:aula-03:i5:b": {
            "label": "La radiación terapéutica sirve para fotografiar el aplicador",
            "explanation": "La imagen apoya el cálculo de dosis. Repasa cuál es el propósito de la radiación de tratamiento."
          },
          "option:rtg-2026:m13:aula-03:i5:c": {
            "label": "Quien posiciona al paciente decide la dosis por su cuenta",
            "explanation": "Las decisiones de dosis involucran funciones separadas. Repasa quién prescribe y quién calcula."
          },
          "option:rtg-2026:m13:aula-03:i5:d": {
            "label": "La dosis solo debe verificarse en la primera sesión",
            "explanation": "El posicionamiento y el plan se verifican antes de cada sesión. Repasa el último punto del concepto."
          }
        }
      },
      "step:rtg-2026:m13:aula-03:fecho": {
        "kind": "presentation",
        "title": "Un haz con propósito terapéutico",
        "body": "Ahora puedes explicar qué hace la radiación en radioterapia, identificar el papel de cada integrante del equipo y explicar por qué se verifica el posicionamiento antes de cada sesión.",
        "dialogue": {
          "lines": [
            {
              "text": "La radioterapia es trabajo en equipo. Si algo no coincide, pregunta quién necesita saberlo ahora mismo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m13:aula-04": {
      "step:rtg-2026:m13:aula-04:abertura": {
        "kind": "presentation",
        "title": "Simulación y posicionamiento en radioterapia",
        "body": "Hoy aprenderás a distinguir las imágenes que verifican la posición del paciente del haz que administra el tratamiento.",
        "dialogue": {
          "setting": "Sala de simulación por TC",
          "lines": [
            {
              "text": "¿Una TC en radioterapia? Pensé que aquí no hacían exámenes de imagen."
            },
            {
              "text": "Estas imágenes ayudan a todo el equipo a saber cómo posicionar a la Sra. Marta en cada sesión. No son para emitir un informe diagnóstico."
            },
            {
              "text": "Entonces la pregunta de hoy es: ¿qué puede decirnos esta imagen y qué no puede decirnos?"
            }
          ]
        }
      },
      "step:rtg-2026:m13:aula-04:conceito": {
        "kind": "presentation",
        "title": "Imágenes para verificar posición, haz para tratar",
        "body": "Antes de la primera sesión se realiza una simulación: el equipo define la posición de tratamiento, prepara dispositivos de inmovilización como una máscara, marca la piel y toma una TC en esa posición. Esas imágenes sirven de referencia para planificar. Cada día se usan las mismas marcas, dispositivos y láseres de alineación para posicionar al paciente. Antes de administrar la dosis, una imagen de verificación de posicionamiento se compara con la referencia; si difiere, se ajusta y se verifica de nuevo. Luego el operador sale de la sala y activa el haz terapéutico. Esa imagen verifica posición; no diagnostica ni trata.",
        "keyPoints": [
          "La simulación define y registra la posición de tratamiento.",
          "La imagen de verificación de posicionamiento compara la posición del día con la referencia.",
          "El tratamiento comienza una vez verificada la posición."
        ]
      },
      "interaction:rtg-2026:m13:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior, ¿qué repetía el equipo de radioterapia antes de cada sesión?",
        "help": "Piensa qué debe mantenerse igual de una sesión a la siguiente.",
        "feedback": {
          "correct": "Así es. Hoy verás cómo se verifica esa posición, desde la simulación hasta la imagen tomada el día del tratamiento.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior, ¿qué repetía el equipo de radioterapia antes de cada sesión?",
        "options": {
          "option:rtg-2026:m13:aula-04:i1:a": {
            "label": "Verificar la posición de tratamiento planeada",
            "explanation": "Así es. Hoy verás cómo se verifica esa posición, desde la simulación hasta la imagen tomada el día del tratamiento."
          },
          "option:rtg-2026:m13:aula-04:i1:b": {
            "label": "Prescribir una dosis nueva cada día de tratamiento",
            "explanation": "El oncólogo radioterápico define la prescripción al inicio. Piensa qué se repite cada día."
          },
          "option:rtg-2026:m13:aula-04:i1:c": {
            "label": "Recalcular todo el plan de tratamiento completo",
            "explanation": "Física médica calcula la dosis durante la planificación. Repasa qué ocurre en cada sesión."
          },
          "option:rtg-2026:m13:aula-04:i1:d": {
            "label": "Elegir un equipo distinto para cada sesión",
            "explanation": "El equipo forma parte del plan. Revisa el último punto de la lección anterior."
          }
        }
      },
      "interaction:rtg-2026:m13:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los pasos del paciente en radioterapia de haz externo según lo enseñado en esta lección.",
        "help": "Ubica primero el paso que crea la referencia y el paso que depende de todos los demás.",
        "feedback": {
          "correct": "Esa es la secuencia: simular, planificar, reposicionar, verificar y luego tratar.",
          "incorrect": "Revisa el orden. La simulación establece la referencia y el haz terapéutico llega tras comparar la imagen del día."
        },
        "prompt": "Ordena los pasos del paciente en radioterapia de haz externo según lo enseñado en esta lección.",
        "items": {
          "item:rtg-2026:m13:aula-04:i2:4": "Imagen de verificación de posicionamiento comparada",
          "item:rtg-2026:m13:aula-04:i2:1": "Simulación para definir posición, dispositivos y marcas",
          "item:rtg-2026:m13:aula-04:i2:2": "TC de planificación en la posición de tratamiento",
          "item:rtg-2026:m13:aula-04:i2:3": "Reposicionamiento diario con marcas y láseres",
          "item:rtg-2026:m13:aula-04:i2:5": "Administración del haz de tratamiento"
        }
      },
      "interaction:rtg-2026:m13:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada recurso usado en radioterapia de haz externo con su función.",
        "help": "Distingue qué inmoviliza al paciente, qué guía la alineación y qué hace cada imagen.",
        "feedback": {
          "correct": "Inmovilizar, alinear, establecer referencia y verificar: cada recurso cumple un papel distinto en el posicionamiento.",
          "incorrect": "Repasa el concepto: dos recursos ayudan a mantener la posición y los dos tipos de imágenes cumplen fines distintos."
        },
        "prompt": "Relaciona cada recurso usado en radioterapia de haz externo con su función.",
        "pairs": {
          "pair:rtg-2026:m13:aula-04:i3:1": {
            "left": "Máscara o molde",
            "right": "Limita el movimiento durante el tratamiento"
          },
          "pair:rtg-2026:m13:aula-04:i3:2": {
            "left": "Marcas en la piel",
            "right": "Guían la alineación cada día"
          },
          "pair:rtg-2026:m13:aula-04:i3:3": {
            "left": "Imágenes de simulación",
            "right": "Sirven de referencia para planificar el tratamiento"
          },
          "pair:rtg-2026:m13:aula-04:i3:4": {
            "left": "Imagen del día de sesión",
            "right": "Muestra si la posición coincide con la referencia"
          }
        }
      },
      "interaction:rtg-2026:m13:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué respuesta describe correctamente lo que ocurre en ese momento?",
        "help": "Fíjate en qué hace el equipo con la imagen en pantalla.",
        "feedback": {
          "correct": "Así es. El equipo compara la imagen del día con la referencia y activa el haz terapéutico después de esa verificación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué respuesta describe correctamente lo que ocurre en ese momento?",
        "context": "El Sr. Jorge está recostado en la mesa de tratamiento con los dispositivos de inmovilización colocados. El equipo toma una imagen y el personal la superpone a la de simulación. Él pregunta: \"¿Ya me están aplicando el tratamiento o es otro examen para ver cómo sigue el tumor?\".",
        "options": {
          "option:rtg-2026:m13:aula-04:i4:a": {
            "label": "Con esta imagen ya está recibiendo la dosis de hoy",
            "explanation": "El haz de tratamiento administra la dosis del día en un paso posterior. Repasa la secuencia."
          },
          "option:rtg-2026:m13:aula-04:i4:b": {
            "label": "Estamos verificando su posición antes del tratamiento",
            "explanation": "Así es. El equipo compara la imagen del día con la referencia y activa el haz terapéutico después de esa verificación."
          },
          "option:rtg-2026:m13:aula-04:i4:c": {
            "label": "Estamos comprobando si el tumor se está reduciendo",
            "explanation": "Esta imagen no sirve para diagnosticar ni evaluar la respuesta tumoral. Repasa qué pregunta responde."
          },
          "option:rtg-2026:m13:aula-04:i4:d": {
            "label": "Estamos probando el equipo, sin relación con usted",
            "explanation": "La imagen muestra la posición del paciente ese día. Piensa qué aprende el equipo al comparar ambas imágenes."
          }
        }
      },
      "interaction:rtg-2026:m13:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: Según la lección, ¿qué hace el equipo antes de administrar la dosis?",
        "help": "¿Qué resuelve la diferencia que el equipo observó en la imagen del día?",
        "feedback": {
          "correct": "Así es. Si la posición difiere de la referencia, el equipo ajusta y toma otra imagen antes de administrar la dosis.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Según la lección, ¿qué hace el equipo antes de administrar la dosis?",
        "context": "En otra clínica ficticia, la imagen del día muestra que la paciente está desplazada respecto a la referencia. La agenda lleva retraso y alguien en la sala de control dice: \"Trátala igual, casi no se movió\".",
        "options": {
          "option:rtg-2026:m13:aula-04:i5:a": {
            "label": "Administrar la dosis y anotar el desvío al final del día",
            "explanation": "Anotar el desvío después no corrige la posición. Repasa qué hace el equipo antes del tratamiento si las imágenes difieren."
          },
          "option:rtg-2026:m13:aula-04:i5:b": {
            "label": "Repetir todo el proceso de planificación del tratamiento",
            "explanation": "Un desvío el día de la sesión se corrige reposicionando. Rehacer el plan es otra decisión del equipo médico y de física médica."
          },
          "option:rtg-2026:m13:aula-04:i5:c": {
            "label": "Prolongar el tiempo del haz para compensar el desvío",
            "explanation": "Un haz más prolongado altera la dosis. Piensa qué buscaba verificar la imagen del día."
          },
          "option:rtg-2026:m13:aula-04:i5:d": {
            "label": "Ajustar la posición y verificarla con una nueva imagen",
            "explanation": "Así es. Si la posición difiere de la referencia, el equipo ajusta y toma otra imagen antes de administrar la dosis."
          }
        }
      },
      "step:rtg-2026:m13:aula-04:fecho": {
        "kind": "presentation",
        "title": "Primero verificar, después tratar",
        "body": "Ahora puedes distinguir los tres momentos: la simulación crea la referencia, la imagen de verificación de posicionamiento comprueba la posición del día y el tratamiento inicia tras esa verificación.",
        "dialogue": {
          "lines": [
            {
              "text": "La verificación de posición siempre va primero, incluso en un día apresurado. Si las imágenes no coinciden, detente y revisa."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m13:aula-05": {
      "step:rtg-2026:m13:aula-05:abertura": {
        "kind": "presentation",
        "title": "Dentro de la sala de radiología intervencionista",
        "body": "Hoy aprenderás a reconocer los equipos de la sala de radiología intervencionista, el blindaje que usa el personal y cuándo avisar.",
        "dialogue": {
          "setting": "Sala de radiología intervencionista antes del procedimiento",
          "lines": [
            {
              "text": "Buena parte del equipo permanece junto al paciente mientras el haz está activo. No podemos esperar fuera de la sala."
            },
            {
              "text": "Eso explica el delantal plomado. Pero el haz apunta al paciente, no hacia nosotros."
            },
            {
              "text": "Cierto. Entonces, ¿de dónde viene la radiación que llega al equipo? Recuerda la radiación dispersa."
            }
          ]
        }
      },
      "step:rtg-2026:m13:aula-05:conceito": {
        "kind": "presentation",
        "title": "Imagen en vivo con el equipo en la sala",
        "body": "En radiología intervencionista, un médico guía un catéter por los vasos sanguíneos mediante fluoroscopia, que genera imágenes de rayos X en tiempo real. La sala reúne mesa, tubo de rayos X, detector, monitores, catéteres y medios de contraste para visualizar los vasos. El médico realiza el procedimiento invasivo; el profesional de imagen diagnóstica dirige el haz y registra imágenes. El personal permanece en la sala y recibe radiación dispersa del paciente, mayor del lado del tubo. Según el protocolo, se combinan delantal plomado, protector de tiroides, gafas plomadas, mampara suspendida del techo y distancia. En esta zona controlada solo ingresa personal esencial con dosímetro.",
        "keyPoints": [
          "El paciente es la principal fuente de radiación dispersa para el personal.",
          "Combina delantal plomado, protector de tiroides, gafas plomadas, mampara suspendida y distancia.",
          "Solo el personal esencial entra en una zona controlada."
        ]
      },
      "interaction:rtg-2026:m13:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Aprendiste que parte del haz cambia de dirección al interactuar con el cuerpo. ¿Hacia dónde va esa radiación dispersa?",
        "help": "Piensa por qué el personal necesita protección aunque esté fuera del haz primario.",
        "feedback": {
          "correct": "Así es. La radiación se dispersa desde el paciente en todas direcciones, y en esta sala el equipo está justo a su lado.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Aprendiste que parte del haz cambia de dirección al interactuar con el cuerpo. ¿Hacia dónde va esa radiación dispersa?",
        "options": {
          "option:rtg-2026:m13:aula-05:i1:a": {
            "label": "Solo hacia adelante, en dirección al detector",
            "explanation": "La radiación dispersa puede salir fuera de la trayectoria del haz. Repasa la lección de atenuación y dispersión."
          },
          "option:rtg-2026:m13:aula-05:i1:b": {
            "label": "Solo hacia atrás, de vuelta al tubo de rayos X",
            "explanation": "La dispersión también viaja en otras direcciones. Repasa cómo se distribuye."
          },
          "option:rtg-2026:m13:aula-05:i1:c": {
            "label": "A ninguna parte, porque toda se absorbe en el cuerpo",
            "explanation": "Parte del haz se absorbe y parte se dispersa por la sala. Repasa la lección sobre dispersión."
          },
          "option:rtg-2026:m13:aula-05:i1:d": {
            "label": "En todas direcciones, incluso hacia el personal",
            "explanation": "Así es. La radiación se dispersa desde el paciente en todas direcciones, y en esta sala el equipo está justo a su lado."
          }
        }
      },
      "interaction:rtg-2026:m13:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada elemento de la sala de radiología intervencionista con su función.",
        "help": "Sigue el haz desde donde nace hasta lo que aparece en pantalla.",
        "feedback": {
          "correct": "Emisión, detección, visualización y realce forman la cadena de fluoroscopia dentro de la sala.",
          "incorrect": "Repasa la cadena de imagen: un elemento emite, otro recibe, otro muestra y otro hace visibles los vasos."
        },
        "prompt": "Relaciona cada elemento de la sala de radiología intervencionista con su función.",
        "pairs": {
          "pair:rtg-2026:m13:aula-05:i2:1": {
            "left": "Tubo de rayos X",
            "right": "Emite el haz que atraviesa al paciente"
          },
          "pair:rtg-2026:m13:aula-05:i2:2": {
            "left": "Detector",
            "right": "Recibe el haz y genera imágenes en tiempo real"
          },
          "pair:rtg-2026:m13:aula-05:i2:3": {
            "left": "Monitor",
            "right": "Muestra las imágenes para guiar el procedimiento"
          },
          "pair:rtg-2026:m13:aula-05:i2:4": {
            "left": "Medios de contraste",
            "right": "Hacen visibles los vasos sanguíneos en la imagen"
          }
        }
      },
      "interaction:rtg-2026:m13:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: El tubo está a un lado del paciente y el detector al otro. Según la lección, ¿en qué lado recibe el personal mayor radiación dispersa?",
        "help": "Piensa qué lado del paciente recibe el haz en primer lugar.",
        "feedback": {
          "correct": "Así es. La dispersión es mayor cerca del tubo, por lo que quien trabaja de ese lado recibe más que del lado opuesto.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "El tubo está a un lado del paciente y el detector al otro. Según la lección, ¿en qué lado recibe el personal mayor radiación dispersa?",
        "options": {
          "option:rtg-2026:m13:aula-05:i3:a": {
            "label": "Del lado del detector de imagen",
            "explanation": "Del lado del detector la dispersión es menor. Repasa qué dice el concepto sobre el lado del tubo."
          },
          "option:rtg-2026:m13:aula-05:i3:b": {
            "label": "Igual en ambos lados de la mesa",
            "explanation": "La radiación dispersa no se distribuye por igual. Repasa dónde es más intensa."
          },
          "option:rtg-2026:m13:aula-05:i3:c": {
            "label": "Del lado del tubo de rayos X",
            "explanation": "Así es. La dispersión es mayor cerca del tubo, por lo que quien trabaja de ese lado recibe más que del lado opuesto."
          },
          "option:rtg-2026:m13:aula-05:i3:d": {
            "label": "Detrás de los monitores de la sala",
            "explanation": "La ubicación de los monitores no define dónde es más intensa la dispersión. Revisa la posición del tubo."
          }
        }
      },
      "interaction:rtg-2026:m13:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces en ese momento?",
        "help": "¿Qué necesita saber en este instante quien controla el haz?",
        "feedback": {
          "correct": "Así es. El equipo puede pausar la exposición y orientar al compañero. Avisa de inmediato porque la sala es una zona controlada.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces en ese momento?",
        "context": "En una simulación llevas delantal plomado y protector de tiroides mientras observas un procedimiento desde el punto asignado por la Profa. Lia. Con la fluoroscopia activa, un compañero de otro servicio entra sin delantal a dejar insumos y se detiene junto a la mesa.",
        "options": {
          "option:rtg-2026:m13:aula-05:i4:a": {
            "label": "Avisar de inmediato al equipo que ingresó un compañero",
            "explanation": "Así es. El equipo puede pausar la exposición y orientar al compañero. Avisa de inmediato porque la sala es una zona controlada."
          },
          "option:rtg-2026:m13:aula-05:i4:b": {
            "label": "Darle tu delantal plomado y quedarte sin protección",
            "explanation": "Quitarte tu protección crea un segundo problema. Piensa quién puede pausar la exposición y dar indicaciones."
          },
          "option:rtg-2026:m13:aula-05:i4:c": {
            "label": "Esperar a que termine el procedimiento para comentarlo",
            "explanation": "Mientras tanto el compañero seguiría recibiendo radiación dispersa. Repasa cuándo informar un problema de seguridad."
          },
          "option:rtg-2026:m13:aula-05:i4:d": {
            "label": "Salir en silencio de la sala para no interrumpir al equipo",
            "explanation": "Salir de la sala no protege al compañero y el equipo sigue sin enterarse. Repasa qué hacer al detectar un riesgo."
          }
        }
      },
      "interaction:rtg-2026:m13:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué principio de esta lección también se aplica allí?",
        "help": "Cambió la sala. Piensa si también cambió la fuente de exposición del personal.",
        "feedback": {
          "correct": "Así es. Quienes están cerca del paciente reciben dispersión durante la fluoroscopia. Aplican las mismas protecciones según el protocolo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué principio de esta lección también se aplica allí?",
        "context": "Se lleva un arco en C portátil al quirófano para una cirugía ortopédica. Parte del personal quirúrgico nunca ha trabajado con uno y pregunta si allí también rigen las reglas de la sala de radiología intervencionista.",
        "options": {
          "option:rtg-2026:m13:aula-05:i5:a": {
            "label": "La fluoroscopia portátil no genera dispersión en la sala",
            "explanation": "El paciente es la fuente de dispersión con ambos tipos de equipo. Repasa de dónde proviene la exposición del personal."
          },
          "option:rtg-2026:m13:aula-05:i5:b": {
            "label": "El paciente dispersa radiación: usa blindaje y distancia",
            "explanation": "Así es. Quienes están cerca del paciente reciben dispersión durante la fluoroscopia. Aplican las mismas protecciones según el protocolo."
          },
          "option:rtg-2026:m13:aula-05:i5:c": {
            "label": "El delantal plomado es opcional fuera de intervencionista",
            "explanation": "La protección acompaña a la exposición donde ocurra. Repasa las medidas de protección de la lección."
          },
          "option:rtg-2026:m13:aula-05:i5:d": {
            "label": "Solo quien opera el equipo recibe radiación dispersa",
            "explanation": "La radiación dispersa alcanza a todas las personas cercanas. Repasa en qué direcciones viaja."
          }
        }
      },
      "step:rtg-2026:m13:aula-05:fecho": {
        "kind": "presentation",
        "title": "Mantener la protección en la sala",
        "body": "Ahora puedes nombrar los equipos de una sala de radiología intervencionista, explicar por qué el personal recibe radiación dispersa y listar las medidas de protección que se combinan. También sabes avisar de inmediato si alguien entra sin autorización.",
        "dialogue": {
          "lines": [
            {
              "text": "Antes de entrar me hago tres preguntas: ¿necesito estar aquí?, ¿tengo protección?, ¿sé dónde ubicarme? Si falta un sí, me quedo fuera."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m13:aula-06": {
      "step:rtg-2026:m13:aula-06:abertura": {
        "kind": "presentation",
        "title": "Elegir el siguiente paso seguro",
        "body": "Hoy aprenderás a comparar las tres modalidades según el origen de la radiación, qué verificar y a quién llamar.",
        "dialogue": {
          "setting": "Sala de estudio al final de la rotación",
          "lines": [
            {
              "text": "Tres servicios en una semana. Si te dejara en un pasillo sin letreros, ¿cómo sabrías en cuál estás?"
            },
            {
              "text": "Empezaría preguntando de dónde sale la radiación en esa sala. Hasta ahí llego."
            },
            {
              "text": "Buen comienzo. Suma dos preguntas más: qué verifican allí y a quién llamas."
            }
          ]
        }
      },
      "step:rtg-2026:m13:aula-06:conceito": {
        "kind": "presentation",
        "title": "Tres preguntas para cualquier servicio",
        "body": "¿Dónde está la fuente? En medicina nuclear, en el paciente tras recibir el radiofármaco; en radioterapia de haz externo, en el equipo de tratamiento; en radiología intervencionista, en el tubo, con dispersión en la sala. ¿Qué se verifica? En medicina nuclear, identidad, registros y contaminación; en radioterapia, la posición frente a la referencia; en intervencionista, blindaje y acceso. ¿A quién llamar? Al responsable del servicio y al responsable de protección radiológica. Las tareas del profesional de imagen varían por país y centro, y cada servicio define funciones. Como estudiante supervisado, no administras radiofármacos, no planificas ni entregas dosis ni realizas procedimientos invasivos.",
        "keyPoints": [
          "¿Está la fuente en el paciente, en el equipo de tratamiento o en el tubo?",
          "¿Qué se verifica primero: registros, posición o blindaje?",
          "Ante la duda: detente, describe lo ocurrido y llama al responsable."
        ]
      },
      "interaction:rtg-2026:m13:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección sobre protección en medicina nuclear, ¿qué distinguía la contaminación de la exposición?",
        "help": "Una implica energía; la otra implica material que puede trasladarse de un sitio a otro.",
        "feedback": {
          "correct": "Así es. Exposición es recibir radiación; contaminación es material radiactivo en piel, ropa, superficies o dentro del cuerpo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección sobre protección en medicina nuclear, ¿qué distinguía la contaminación de la exposición?",
        "options": {
          "option:rtg-2026:m13:aula-06:i1:a": {
            "label": "La contaminación siempre implica una dosis más alta",
            "explanation": "La dosis por sí sola no indica si hay contaminación. Repasa qué debe estar presente para que haya contaminación."
          },
          "option:rtg-2026:m13:aula-06:i1:b": {
            "label": "La contaminación implica material fuera de lugar",
            "explanation": "Así es. Exposición es recibir radiación; contaminación es material radiactivo en piel, ropa, superficies o dentro del cuerpo."
          },
          "option:rtg-2026:m13:aula-06:i1:c": {
            "label": "La exposición hace que la persona emita radiación",
            "explanation": "La exposición sola no hace que alguien emita radiación. Repasa las definiciones de ambas situaciones."
          },
          "option:rtg-2026:m13:aula-06:i1:d": {
            "label": "La exposición significa que el material entró al cuerpo",
            "explanation": "El material radiactivo dentro del cuerpo es contaminación interna. Recuerda qué situación involucra material."
          }
        }
      },
      "interaction:rtg-2026:m13:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada modalidad con el lugar donde se encuentra la fuente de radiación.",
        "help": "Empieza por la modalidad en la que el paciente recibe una sustancia antes de la imagen.",
        "feedback": {
          "correct": "Ubicaste la fuente en los cuatro casos: en el paciente, en el equipo de tratamiento, en la zona tratada y en el tubo.",
          "incorrect": "Repasa las lecciones: ¿en cuál está la fuente en el paciente y en cuál comparte el equipo la sala con el tubo?"
        },
        "prompt": "Relaciona cada modalidad con el lugar donde se encuentra la fuente de radiación.",
        "pairs": {
          "pair:rtg-2026:m13:aula-06:i2:1": {
            "left": "Medicina nuclear",
            "right": "En el paciente, tras administrar el radiofármaco"
          },
          "pair:rtg-2026:m13:aula-06:i2:2": {
            "left": "Radioterapia de haz externo",
            "right": "En el equipo de tratamiento, alejado del paciente"
          },
          "pair:rtg-2026:m13:aula-06:i2:3": {
            "left": "Braquiterapia",
            "right": "En contacto con la zona que se trata"
          },
          "pair:rtg-2026:m13:aula-06:i2:4": {
            "left": "Radiología intervencionista",
            "right": "En el tubo, con el equipo dentro de la sala"
          }
        }
      },
      "interaction:rtg-2026:m13:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿A qué servicio pertenece esta lista de verificación?",
        "help": "Encuentra dos frases de la lista que solo corresponden a una modalidad.",
        "feedback": {
          "correct": "Así es. El equipo compara la imagen del día con la referencia de simulación antes de administrar el tratamiento.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿A qué servicio pertenece esta lista de verificación?",
        "context": "Tres listas de verificación de la simulación se mezclan en el escritorio de la Profa. Lia. Una dice: \"Antes de activar el haz, comparar la imagen del día con la referencia y reposicionar al paciente si difiere\".",
        "options": {
          "option:rtg-2026:m13:aula-06:i3:a": {
            "label": "Medicina nuclear",
            "explanation": "En medicina nuclear las verificaciones clave cubren identidad, registros y contaminación. Piensa quién usa una referencia de posición."
          },
          "option:rtg-2026:m13:aula-06:i3:b": {
            "label": "Servicio de radiología intervencionista",
            "explanation": "En la sala intervencionista las imágenes en vivo guían el procedimiento. Repasa qué equipo usa una simulación como referencia."
          },
          "option:rtg-2026:m13:aula-06:i3:c": {
            "label": "Radiografía portátil en la cama",
            "explanation": "La radiografía no usa un haz de tratamiento. Recuerda qué modalidad administra dosis terapéutica por haz."
          },
          "option:rtg-2026:m13:aula-06:i3:d": {
            "label": "Radioterapia de haz externo",
            "explanation": "Así es. El equipo compara la imagen del día con la referencia de simulación antes de administrar el tratamiento."
          }
        }
      },
      "interaction:rtg-2026:m13:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces en este momento?",
        "help": "Piensa qué debe hacer quien ejecuta la tarea y qué tienes permitido hacer en la simulación.",
        "feedback": {
          "correct": "Así es. Manipular y administrar radiofármacos no corresponde a un estudiante; quien administra verifica antes identidad, producto y actividad. Negarte y pedir apoyo protege al paciente.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces en este momento?",
        "context": "En tu rotación de medicina nuclear, una profesional de imagen atareada te extiende una jeringa con protector blindado y dice: \"Aplícasela al Sr. Jorge por mí, ya lo identificamos, luego verifico\". El Sr. Jorge está a tu lado con su vía intravenosa lista.",
        "options": {
          "option:rtg-2026:m13:aula-06:i4:a": {
            "label": "Aplicar despacio, pues ya verificaron su identidad",
            "explanation": "Administrar queda fuera del papel de estudiante, y quien administra debe verificar la identidad antes. Repasa los límites de tu papel."
          },
          "option:rtg-2026:m13:aula-06:i4:b": {
            "label": "Sostener la jeringa blindada hasta que ella regrese",
            "explanation": "Sostener la jeringa ya cuenta como manipular material radiactivo. Repasa qué tareas quedan fuera de tu papel aquí."
          },
          "option:rtg-2026:m13:aula-06:i4:c": {
            "label": "No tomar la jeringa, decir que no puedes y llamar a tu supervisora",
            "explanation": "Así es. Manipular y administrar radiofármacos no corresponde a un estudiante; quien administra verifica antes identidad, producto y actividad. Negarte y pedir apoyo protege al paciente."
          },
          "option:rtg-2026:m13:aula-06:i4:d": {
            "label": "Pedir al Sr. Jorge que confirme la dosis de la prescripción",
            "explanation": "Un profesional habilitado verifica la prescripción antes de administrar. Eso queda fuera del papel del paciente."
          }
        }
      },
      "interaction:rtg-2026:m13:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En un estudio PET/TC, el paciente recibe un radiofármaco y el equipo también tiene un tubo de rayos X. Con la primera pregunta de la lección, ¿dónde están las fuentes?",
        "help": "Haz la pregunta sobre la fuente dos veces, una por cada parte del equipo.",
        "feedback": {
          "correct": "Así es. El sistema combina dos equipos: uno detecta lo que emite el paciente y el otro emite rayos X desde un tubo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En un estudio PET/TC, el paciente recibe un radiofármaco y el equipo también tiene un tubo de rayos X. Con la primera pregunta de la lección, ¿dónde están las fuentes?",
        "options": {
          "option:rtg-2026:m13:aula-06:i5:a": {
            "label": "En el paciente y en el tubo de la TC",
            "explanation": "Así es. El sistema combina dos equipos: uno detecta lo que emite el paciente y el otro emite rayos X desde un tubo."
          },
          "option:rtg-2026:m13:aula-06:i5:b": {
            "label": "Solo en el tubo, porque el radiofármaco no emite",
            "explanation": "El radiofármaco produce la emisión para la parte PET del examen. Repasa de dónde viene la señal en medicina nuclear."
          },
          "option:rtg-2026:m13:aula-06:i5:c": {
            "label": "Solo en el paciente, porque la TC no usa radiación",
            "explanation": "La TC emplea rayos X emitidos por el tubo para formar imágenes. Repasa cómo funciona un tomógrafo."
          },
          "option:rtg-2026:m13:aula-06:i5:d": {
            "label": "No hay fuente, porque un equipo híbrido solo detecta",
            "explanation": "Hay dos fuentes en este examen. Pregunta dónde está la fuente para cada parte del equipo."
          }
        }
      },
      "step:rtg-2026:m13:aula-06:fecho": {
        "kind": "presentation",
        "title": "Tres preguntas para un siguiente paso seguro",
        "body": "En cada una de las tres modalidades ya puedes decir dónde está la fuente, qué verificar primero y a quién llamar. También conoces qué queda fuera de tu papel como estudiante en cada servicio.",
        "dialogue": {
          "lines": [
            {
              "text": "Recorriste las tres modalidades. Lleva estas tres preguntas contigo cada vez que visites un servicio nuevo."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m13:aula-01:c1": {
      "prompt": "Duda compara dos salas: la TC tiene un tubo giratorio y la gammacámara no tiene tubo. ¿De dónde sale la radiación durante la adquisición en medicina nuclear?",
      "options": {
        "option:rtg-2026:m13:aula-01:c1:a": "Del paciente que recibió el radiofármaco",
        "option:rtg-2026:m13:aula-01:c1:b": "Del interior de la gammacámara, detrás del detector",
        "option:rtg-2026:m13:aula-01:c1:c": "De un tubo de rayos X integrado en la mesa de examen",
        "option:rtg-2026:m13:aula-01:c1:d": "De detrás del blindaje de las paredes de la sala"
      },
      "feedback": {
        "correct": "Así es. El material emite desde el interior del cuerpo y la gammacámara detecta esa radiación.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m13:aula-01:c2": {
      "prompt": "Un paciente ya identificado acaba de recibir el radiofármaco. ¿Qué sigue en el flujo enseñado aquí?",
      "options": {
        "option:rtg-2026:m13:aula-01:c2:a": "Recibir las indicaciones al alta y retirarse",
        "option:rtg-2026:m13:aula-01:c2:b": "Verificar la identidad y repetir la administración",
        "option:rtg-2026:m13:aula-01:c2:c": "Esperar a que el material se acumule en la región",
        "option:rtg-2026:m13:aula-01:c2:d": "Pasar de inmediato a la gammacámara sin esperar"
      },
      "feedback": {
        "correct": "Exacto. El paciente cumple el tiempo de captación antes de que la gammacámara adquiera las imágenes.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m13:aula-02:c1": {
      "prompt": "Caio termina su turno sin ningún incidente. ¿La rutina del servicio sigue exigiendo verificar sus manos, su bata y la mesa de trabajo?",
      "options": {
        "option:rtg-2026:m13:aula-02:c1:a": "No, la vigilancia solo se hace si hay sospecha",
        "option:rtg-2026:m13:aula-02:c1:b": "Sí, vigilar y registrar el resultado al salir de la zona",
        "option:rtg-2026:m13:aula-02:c1:c": "No, el dosímetro personal ya detecta la contaminación",
        "option:rtg-2026:m13:aula-02:c1:d": "Sí, pero solo registrando resultados anormales"
      },
      "feedback": {
        "correct": "Así es. El personal verifica personas, ropa y superficies al salir de la zona controlada y ante cualquier sospecha, registrando cada resultado.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m13:aula-02:c2": {
      "prompt": "Una estudiante siente que le salpicó líquido en la manga de la bata cerca de la mesa de trabajo. Nadie lo vio. ¿Qué debe hacer?",
      "options": {
        "option:rtg-2026:m13:aula-02:c2:a": "Enjuagar la manga en el lavabo más cercano y seguir",
        "option:rtg-2026:m13:aula-02:c2:b": "Esperar al final del turno a ver si suena el monitor",
        "option:rtg-2026:m13:aula-02:c2:c": "Cambiarse de bata sin decir nada porque fue una gota",
        "option:rtg-2026:m13:aula-02:c2:d": "Detenerse y avisar al responsable de protección radiológica"
      },
      "feedback": {
        "correct": "Exacto. El responsable de protección radiológica puede comprobar la sospecha con el monitor adecuado e indicar cómo proceder.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m13:aula-03:c1": {
      "prompt": "Duda ve funcionar el equipo de radioterapia unos minutos, pero no aparece ninguna imagen del tumor. ¿Por qué es lo esperado?",
      "options": {
        "option:rtg-2026:m13:aula-03:c1:a": "El detector del equipo estaba averiado ese día",
        "option:rtg-2026:m13:aula-03:c1:b": "La imagen solo aparece al terminar la última sesión",
        "option:rtg-2026:m13:aula-03:c1:c": "El tumor absorbió toda la radiación y borró la imagen",
        "option:rtg-2026:m13:aula-03:c1:d": "La radiación se está usando para tratar el tumor"
      },
      "feedback": {
        "correct": "Exacto. El haz utilizado en la sesión actúa sobre las células del tumor.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m13:aula-03:c2": {
      "prompt": "En la simulación surge una duda sobre el cálculo de dosis de un plan de tratamiento. ¿A quién corresponde calcular la dosis?",
      "options": {
        "option:rtg-2026:m13:aula-03:c2:a": "A los físicos médicos",
        "option:rtg-2026:m13:aula-03:c2:b": "Al equipo de enfermería",
        "option:rtg-2026:m13:aula-03:c2:c": "A quien posiciona al paciente",
        "option:rtg-2026:m13:aula-03:c2:d": "Al oncólogo radioterápico"
      },
      "feedback": {
        "correct": "Exacto. Los físicos médicos calculan la dosis conforme a la prescripción y verifican la calidad del equipo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m13:aula-04:c1": {
      "prompt": "Duda ve una TC anotada como \"simulación\" en la agenda de radioterapia. ¿Para qué usa el equipo esas imágenes?",
      "options": {
        "option:rtg-2026:m13:aula-04:c1:a": "Para emitir el informe diagnóstico sobre el tumor",
        "option:rtg-2026:m13:aula-04:c1:b": "Para administrar la primera dosis del tratamiento",
        "option:rtg-2026:m13:aula-04:c1:c": "Como referencia para el posicionamiento y la planificación",
        "option:rtg-2026:m13:aula-04:c1:d": "Para medir contaminación radiactiva en la piel"
      },
      "feedback": {
        "correct": "Así es. La simulación por TC registra al paciente en posición de tratamiento y sirve de referencia para planificar.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m13:aula-04:c2": {
      "prompt": "El día de la sesión, ¿cuándo puede el equipo activar el haz de tratamiento?",
      "options": {
        "option:rtg-2026:m13:aula-04:c2:a": "Apenas el paciente se recuesta en la mesa de tratamiento",
        "option:rtg-2026:m13:aula-04:c2:b": "Tras confirmar con la imagen del día la posición planeada",
        "option:rtg-2026:m13:aula-04:c2:c": "Antes de posicionar al paciente para ahorrar tiempo",
        "option:rtg-2026:m13:aula-04:c2:d": "Mientras el equipo aún ajusta los inmovilizadores"
      },
      "feedback": {
        "correct": "Así es. El equipo verifica primero la posición y luego administra el tratamiento con el operador fuera de la sala.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m13:aula-05:c1": {
      "prompt": "Durante la fluoroscopia, el haz apunta al paciente. ¿De dónde proviene la mayor parte de la radiación que llega al personal?",
      "options": {
        "option:rtg-2026:m13:aula-05:c1:a": "De la radiación dispersa del paciente",
        "option:rtg-2026:m13:aula-05:c1:b": "Del monitor que muestra las imágenes",
        "option:rtg-2026:m13:aula-05:c1:c": "Del medio de contraste inyectado por el catéter",
        "option:rtg-2026:m13:aula-05:c1:d": "Del detector, que devuelve el haz hacia atrás"
      },
      "feedback": {
        "correct": "Así es. La radiación dispersada por el paciente y la mesa es la principal fuente de exposición del personal.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m13:aula-05:c2": {
      "prompt": "¿Qué grupo incluye solo elementos de blindaje para el personal mencionados en la lección?",
      "options": {
        "option:rtg-2026:m13:aula-05:c2:a": "Gorro, mascarilla, cubrezapatos y guantes de látex",
        "option:rtg-2026:m13:aula-05:c2:b": "Catéter, medio de contraste, monitor y mesa de examen",
        "option:rtg-2026:m13:aula-05:c2:c": "Delantal, protector de tiroides, gafas y mampara suspendida",
        "option:rtg-2026:m13:aula-05:c2:d": "Dosímetro, credencial, historia clínica y registro de sala"
      },
      "feedback": {
        "correct": "Así es. Colocan una barrera entre la dispersión y el cuerpo, y se combinan con la distancia.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m13:aula-06:c1": {
      "prompt": "Entras en una sala donde el personal lleva delantales plomados junto a la mesa mientras el médico guía un catéter mirando un monitor. ¿Dónde está la fuente de radiación?",
      "options": {
        "option:rtg-2026:m13:aula-06:c1:a": "En el catéter, que transporta material radiactivo",
        "option:rtg-2026:m13:aula-06:c1:b": "En el paciente, que recibió un radiofármaco",
        "option:rtg-2026:m13:aula-06:c1:c": "En el monitor, que emite radiación al mostrar video",
        "option:rtg-2026:m13:aula-06:c1:d": "En el tubo de rayos X, con dispersión en la sala"
      },
      "feedback": {
        "correct": "Así es. En una sala de radiología intervencionista, el tubo emite el haz, el paciente dispersa radiación y el personal usa blindaje.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m13:aula-06:c2": {
      "prompt": "¿Cuándo debes sospechar contaminación y llamar al responsable de protección radiológica?",
      "options": {
        "option:rtg-2026:m13:aula-06:c2:a": "Una máscara de radioterapia queda floja en el paciente",
        "option:rtg-2026:m13:aula-06:c2:b": "Líquido en el piso cerca de la mesa de radiofármacos",
        "option:rtg-2026:m13:aula-06:c2:c": "Un paciente siente ansiedad antes de la simulación por TC",
        "option:rtg-2026:m13:aula-06:c2:d": "Un monitor de la sala intervencionista no muestra imagen"
      },
      "feedback": {
        "correct": "Así es. El líquido puede ser radiactivo. No lo toques, avisa a quien se acerque y llama al responsable de protección radiológica.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m13:aula-01": {
      "hook": "Completa la idea: en medicina nuclear, la gammacámara detecta la radiación emitida por...",
      "guided": {
        "prompt": "¿Qué hace la gammacámara durante la adquisición de imágenes?",
        "options": {
          "option:rtg-2026:m13:aula-01:rg:a": "Envía rayos gamma hacia el paciente",
          "option:rtg-2026:m13:aula-01:rg:b": "Calienta el radiofármaco para que pueda emitir",
          "option:rtg-2026:m13:aula-01:rg:c": "Administra el material mientras toma las imágenes",
          "option:rtg-2026:m13:aula-01:rg:d": "Detecta la radiación que proviene del paciente"
        },
        "feedback": {
          "correct": "Exacto. Aprovecha la energía emitida por el radiofármaco para formar la imagen.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En un estudio PET, el paciente también recibe material radiactivo antes de pasar al equipo. ¿Qué tiene en común la PET con el examen de gammacámara de esta lección?",
        "options": {
          "option:rtg-2026:m13:aula-01:rt:a": "El equipo también emite desde un tubo de rayos X",
          "option:rtg-2026:m13:aula-01:rt:b": "La señal también proviene del interior del paciente",
          "option:rtg-2026:m13:aula-01:rt:c": "La imagen también se toma antes de la administración",
          "option:rtg-2026:m13:aula-01:rt:d": "El detector también actúa como fuente de radiación"
        },
        "feedback": {
          "correct": "Exacto. Tanto en PET como en gammacámara, el material administrado emite y los detectores registran la señal.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m13:aula-02": {
      "hook": "Completa la idea: la contaminación ocurre cuando el material radiactivo...",
      "guided": {
        "prompt": "¿Cuál de estas situaciones corresponde a contaminación radiactiva?",
        "options": {
          "option:rtg-2026:m13:aula-02:rg:a": "Una gota de radiofármaco sobre un guante",
          "option:rtg-2026:m13:aula-02:rg:b": "Un minuto junto a un paciente que recibió un radiofármaco",
          "option:rtg-2026:m13:aula-02:rg:c": "Recibir una radiografía portátil de tórax en la cama",
          "option:rtg-2026:m13:aula-02:rg:d": "Caminar frente a la puerta de la sala de imagen"
        },
        "feedback": {
          "correct": "Exacto. Hay material radiactivo depositado en una superficie donde no debería estar.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un paquete con fuentes radiactivas llega dañado. Al recibirlo, el personal pasa el monitor por el exterior del paquete. ¿Qué busca esa verificación?",
        "options": {
          "option:rtg-2026:m13:aula-02:rt:a": "La dosis programada para cada paciente ese día",
          "option:rtg-2026:m13:aula-02:rt:b": "Si el dosímetro del mensajero sigue vigente",
          "option:rtg-2026:m13:aula-02:rt:c": "Contaminación en la superficie exterior del paquete",
          "option:rtg-2026:m13:aula-02:rt:d": "El nombre del médico que solicitó los exámenes"
        },
        "feedback": {
          "correct": "Exacto. Material en el exterior podría pasar a las manos de quien recibe o a la mesa de trabajo. El resultado se registra.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m13:aula-03": {
      "hook": "Completa la idea: el diagnóstico por imagen usa radiación para ver; la radioterapia la usa para...",
      "guided": {
        "prompt": "¿Cuál es el propósito de la radiación durante una sesión de tratamiento?",
        "options": {
          "option:rtg-2026:m13:aula-03:rg:a": "Producir una imagen nítida del tumor para el informe",
          "option:rtg-2026:m13:aula-03:rg:b": "Destruir células tumorales o frenar su multiplicación",
          "option:rtg-2026:m13:aula-03:rg:c": "Medir cuánto radiofármaco se acumuló en el tumor",
          "option:rtg-2026:m13:aula-03:rg:d": "Calentar la piel para preparar la zona para cirugía"
        },
        "feedback": {
          "correct": "Exacto. Ese efecto celular permite curar la enfermedad, controlarla o aliviar síntomas.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "La Sra. Marta recibió una tarjeta con su equipo, médico, fechas y horarios. Llega sin ella tras faltar a dos sesiones. ¿Qué corresponde a tu papel en la simulación?",
        "options": {
          "option:rtg-2026:m13:aula-03:rt:a": "Atenderla en el primer equipo de tratamiento libre",
          "option:rtg-2026:m13:aula-03:rt:b": "Decirle que faltar a dos sesiones no afecta el tratamiento",
          "option:rtg-2026:m13:aula-03:rt:c": "Pedir al equipo que verifique su calendario de sesiones",
          "option:rtg-2026:m13:aula-03:rt:d": "Sugerir dos sesiones el mismo día para compensar"
        },
        "feedback": {
          "correct": "Exacto. El equipo evalúa las sesiones perdidas y actualiza el calendario. Describe lo ocurrido y pide apoyo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m13:aula-04": {
      "hook": "Completa la idea: la imagen de verificación de posicionamiento indica al equipo si el paciente está en la...",
      "guided": {
        "prompt": "¿Qué ayuda a comparar la imagen de verificación de posicionamiento?",
        "options": {
          "option:rtg-2026:m13:aula-04:rg:a": "La dosis de hoy con la dosis de la sesión de ayer",
          "option:rtg-2026:m13:aula-04:rg:b": "La imagen actual del tumor con el informe previo",
          "option:rtg-2026:m13:aula-04:rg:c": "La posición de hoy con la referencia de la simulación",
          "option:rtg-2026:m13:aula-04:rg:d": "El equipo de hoy con el usado la semana anterior"
        },
        "feedback": {
          "correct": "Así es. Si coinciden, sigue el tratamiento; si difieren, el equipo ajusta y vuelve a verificar.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Para un tratamiento en la cabeza, el paciente usa una máscara fijada a la mesa. Un día la máscara se nota floja. ¿Qué pone en duda esa observación?",
        "options": {
          "option:rtg-2026:m13:aula-04:rt:a": "Si la posición de hoy coincide con la de la simulación",
          "option:rtg-2026:m13:aula-04:rt:b": "Si el paciente todavía necesita recibir el tratamiento",
          "option:rtg-2026:m13:aula-04:rt:c": "Si la prescripción debería indicar una dosis menor",
          "option:rtg-2026:m13:aula-04:rt:d": "Si la TC de simulación utilizó medio de contraste"
        },
        "feedback": {
          "correct": "Así es. La máscara ayuda a reproducir la posición. Avisa al equipo que está floja antes de verificar con imagen.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m13:aula-05": {
      "hook": "Completa la idea: en la sala intervencionista, el haz apunta al paciente y el personal recibe la radiación que el paciente...",
      "guided": {
        "prompt": "¿Por qué el personal usa delantal plomado si el haz no apunta hacia ellos?",
        "options": {
          "option:rtg-2026:m13:aula-05:rg:a": "Porque el delantal mantiene limpia el área de trabajo",
          "option:rtg-2026:m13:aula-05:rg:b": "Porque el detector emite radiación hacia atrás",
          "option:rtg-2026:m13:aula-05:rg:c": "Porque el contraste vuelve radiactivo al personal",
          "option:rtg-2026:m13:aula-05:rg:d": "Porque el paciente dispersa radiación hacia la sala"
        },
        "feedback": {
          "correct": "Así es. El delantal protege a quienes están junto a la mesa frente a la radiación dispersa.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Durante un procedimiento largo, una compañera da dos pasos atrás desde la mesa cuando no se requiere su presencia. ¿Qué medida de protección usa?",
        "options": {
          "option:rtg-2026:m13:aula-05:rt:a": "La mampara suspendida del techo",
          "option:rtg-2026:m13:aula-05:rt:b": "La distancia respecto al paciente",
          "option:rtg-2026:m13:aula-05:rt:c": "El protector de tiroides",
          "option:rtg-2026:m13:aula-05:rt:d": "El dosímetro personal"
        },
        "feedback": {
          "correct": "Así es. La radiación disminuye con rapidez al alejarse de la fuente de dispersión, sin necesitar equipo adicional.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m13:aula-06": {
      "hook": "Completa la idea: en un servicio nuevo pregunto dónde está la fuente, qué verificar y...",
      "guided": {
        "prompt": "En una simulación te asignan una tarea en un servicio que no conoces y dudas si corresponde a un estudiante. ¿Qué haces primero?",
        "options": {
          "option:rtg-2026:m13:aula-06:rg:a": "Detenerte y preguntar al responsable del servicio",
          "option:rtg-2026:m13:aula-06:rg:b": "Hacerla despacio y observar cómo reacciona el equipo",
          "option:rtg-2026:m13:aula-06:rg:c": "Buscar un video y seguir los pasos que muestra",
          "option:rtg-2026:m13:aula-06:rg:d": "Pedir al paciente que describa cómo suele hacerse"
        },
        "feedback": {
          "correct": "Así es. Preguntar antes de actuar pone en práctica la tercera pregunta de la lección.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En el quirófano, un médico usa una sonda portátil sensible a la radiación para localizar una estructura en un paciente que recibió un radiofármaco. Según la fuente, ¿qué servicio responde por la protección radiológica?",
        "options": {
          "option:rtg-2026:m13:aula-06:rt:a": "Radioterapia",
          "option:rtg-2026:m13:aula-06:rt:b": "Radiología intervencionista",
          "option:rtg-2026:m13:aula-06:rt:c": "Medicina nuclear",
          "option:rtg-2026:m13:aula-06:rt:d": "Radiografía general"
        },
        "feedback": {
          "correct": "Así es. El radiofármaco está en el paciente, por lo que medicina nuclear responde por la protección radiológica incluso fuera de su servicio.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
