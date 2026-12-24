// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M11_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m11",
  "unitId": "unit:rtg-2026:m11",
  "contentVersion": "rtg-2026-m11-v1",
  "locale": "es",
  "materialSha256": "e3ab6ca139ba1ff9cb60346f35235c6ac2f37ff9721a6dc9b1eb6fb4bf8ad960",
  "presentation": {
    "title": "Fundamentos de RM",
    "description": "Aprende la seguridad en RM antes de entrar en la sala y las bases de campo magnético, RF, señal, relajación, ponderación, bobinas y artefactos, siempre listo para detenerte y llamar al equipo.",
    "unitTitle": "Fundamentos de RM",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Fundamentos de RM."
    }
  },
  "activities": {
    "activity:rtg-2026:m11:aula-01": {
      "step:rtg-2026:m11:aula-01:abertura": {
        "kind": "presentation",
        "title": "Seguridad antes de entrar",
        "body": "Hoy aprenderás qué hallazgos de la evaluación previa detienen el ingreso a la sala de RM y cómo informarlos al equipo.",
        "dialogue": {
          "setting": "Recepción de RM (simulación)",
          "lines": [
            {
              "text": "Ya me quité el reloj. ¿De verdad tengo que responder todas estas preguntas otra vez?",
              "name": "Sr. Jorge"
            },
            {
              "text": "Es solo una RM, sin radiación ionizante. ¿Qué podría salir mal antes siquiera de entrar?"
            },
            {
              "text": "El imán permanece activo día y noche, incluso sin ningún estudio en curso. Por eso empezamos la seguridad aquí afuera."
            },
            {
              "text": "Esta es nuestra pregunta de hoy: ¿qué información te hace detenerte y llamar al equipo?"
            }
          ]
        }
      },
      "step:rtg-2026:m11:aula-01:conceito": {
        "kind": "presentation",
        "title": "El riesgo empieza antes de la puerta",
        "body": "El imán de RM genera un campo fuerte incluso entre estudios. Puede convertir objetos ferromagnéticos en proyectiles, desplazar implantes y alterar dispositivos electrónicos; algunos implantes también se calientan al adquirir. El servicio tiene cuatro zonas: Zona I de acceso público; Zona II de recepción, cuestionario y preparación; Zona III de acceso restringido; Zona IV donde está el equipo. La evaluación previa incluye a pacientes, acompañantes y personal. Todo implante, dispositivo, posible fragmento metálico, embarazo, tatuaje o parche medicado exige pausa para evaluación del equipo. Las etiquetas son \"MR Safe\", \"MR Conditional\" (solo bajo condiciones descritas) y \"MR Unsafe\". Lo no identificado se trata como no seguro.",
        "keyPoints": [
          "El campo magnético está presente incluso cuando no hay ningún estudio en curso.",
          "Sigue el orden: cuestionario, revisión del equipo, preparación, detector de metales e ingreso.",
          "Toda información nueva de seguridad detiene el recorrido para que el equipo la evalúe."
        ]
      },
      "interaction:rtg-2026:m11:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección de electricidad y magnetismo, ¿qué hiciste al descubrir metal en tu bolsillo ante la puerta de la sala de RM?",
        "help": "Piensa hasta dónde llega el campo magnético y quién revisa las pertenencias.",
        "feedback": {
          "correct": "Detenerte afuera evita acercar el objeto al imán y deja la revisión en manos del equipo encargado.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección de electricidad y magnetismo, ¿qué hiciste al descubrir metal en tu bolsillo ante la puerta de la sala de RM?",
        "options": {
          "option:rtg-2026:m11:aula-01:i1:a": {
            "label": "Entrar rápido y mantenerte lejos del equipo",
            "explanation": "El campo se extiende más allá del equipo. Recuerda qué hiciste fuera de la puerta."
          },
          "option:rtg-2026:m11:aula-01:i1:b": {
            "label": "Sujetar el objeto con fuerza durante la visita",
            "explanation": "Sujetar un objeto de hierro no impide que el campo magnético tire de él. Piensa dónde debes actuar."
          },
          "option:rtg-2026:m11:aula-01:i1:c": {
            "label": "Detenerte en la puerta, avisar al equipo y esperar",
            "explanation": "Detenerte afuera evita acercar el objeto al imán y deja la revisión en manos del equipo encargado."
          },
          "option:rtg-2026:m11:aula-01:i1:d": {
            "label": "Dejar el objeto en el suelo del pasillo y entrar",
            "explanation": "Eso omite la revisión del equipo, que puede detectar otros objetos. Repasa el orden de los pasos de seguridad."
          }
        }
      },
      "interaction:rtg-2026:m11:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada zona de RM con su función, según lo enseñado en esta lección.",
        "help": "Camina mentalmente desde el pasillo público hasta el imán: ¿qué cambia en cada paso?",
        "feedback": {
          "correct": "El acceso se restringe más en cada zona. La evaluación previa empieza en la Zona II para evitar que personas u objetos incompatibles lleguen a las Zonas III y IV.",
          "incorrect": "Repasa el recorrido desde el acceso público hasta la sala del equipo. Cada zona es más restringida que la anterior."
        },
        "prompt": "Asocia cada zona de RM con su función, según lo enseñado en esta lección.",
        "pairs": {
          "pair:rtg-2026:m11:aula-01:i2:1": {
            "left": "Zona I",
            "right": "Acceso público, como una recepción general"
          },
          "pair:rtg-2026:m11:aula-01:i2:2": {
            "left": "Zona II",
            "right": "Recepción, cuestionario de seguridad y preparación"
          },
          "pair:rtg-2026:m11:aula-01:i2:3": {
            "left": "Zona III",
            "right": "Área de acceso restringido junto a la sala del equipo"
          },
          "pair:rtg-2026:m11:aula-01:i2:4": {
            "left": "Zona IV",
            "right": "Sala donde se encuentra el equipo de RM"
          }
        }
      },
      "interaction:rtg-2026:m11:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los pasos de ingreso enseñados en esta lección, desde la llegada hasta la sala del equipo.",
        "help": "Piensa de qué paso previo depende cada etapa.",
        "feedback": {
          "correct": "La información de seguridad va primero. El detector de metales es el último control antes de la sala, nunca el único.",
          "incorrect": "Empieza por el cuestionario y la revisión del equipo. Después siguen la preparación, el detector y el ingreso a la sala."
        },
        "prompt": "Ordena los pasos de ingreso enseñados en esta lección, desde la llegada hasta la sala del equipo.",
        "items": {
          "item:rtg-2026:m11:aula-01:i3:4": "Paso por el detector de metales",
          "item:rtg-2026:m11:aula-01:i3:2": "Revisión de las respuestas por el equipo encargado",
          "item:rtg-2026:m11:aula-01:i3:3": "Cambio de ropa y retiro de pertenencias",
          "item:rtg-2026:m11:aula-01:i3:1": "Recepción y cuestionario de seguridad en la Zona II",
          "item:rtg-2026:m11:aula-01:i3:5": "Ingreso a la Zona IV junto con el equipo"
        }
      },
      "interaction:rtg-2026:m11:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces con esa información?",
        "help": "Compara lo que marcó en el formulario con lo que acaba de contarte.",
        "feedback": {
          "correct": "Su relato contradice el formulario y apunta a un posible clip para aneurisma. Haz una pausa e informa para que identifiquen el dispositivo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces con esa información?",
        "context": "En esta simulación, ayudas en la verificación previa de la Sra. Marta en la Zona II. Ella marcó \"no\" en implantes. Mientras guarda sus aretes, comenta que hace años la operaron de un aneurisma cerebral: \"Me pusieron un pequeño clip\". El profesional de imagen diagnóstica encargado está a pocos pasos, en la sala de control.",
        "options": {
          "option:rtg-2026:m11:aula-01:i4:a": {
            "label": "Pausar la preparación y contarle al profesional de imagen",
            "explanation": "Su relato contradice el formulario y apunta a un posible clip para aneurisma. Haz una pausa e informa para que identifiquen el dispositivo."
          },
          "option:rtg-2026:m11:aula-01:i4:b": {
            "label": "Seguir con la preparación porque ya firmó el formulario",
            "explanation": "Una información nueva sigue contando después de firmar. Todo implante no identificado se trata como no seguro hasta que el equipo lo evalúe."
          },
          "option:rtg-2026:m11:aula-01:i4:c": {
            "label": "Preguntar el modelo del clip y decidir si es compatible",
            "explanation": "Evaluar la seguridad de un implante corresponde al equipo, y el recuerdo del paciente no basta para identificar el dispositivo."
          },
          "option:rtg-2026:m11:aula-01:i4:d": {
            "label": "Anotarlo detrás del formulario y seguir para no retrasar",
            "explanation": "Mientras el dato queda en el papel, la paciente avanza hacia el imán. Detente y avisa al equipo de inmediato."
          }
        }
      },
      "interaction:rtg-2026:m11:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces en ese momento?",
        "help": "¿Quiénes necesitan verificación previa antes de entrar? Piensa en el efecto del campo sobre el acero.",
        "feedback": {
          "correct": "Mantener el cilindro fuera de la Zona IV evita un incidente por proyectil. El equipo controla el acceso y sabe qué equipamiento puede entrar.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces en ese momento?",
        "context": "El Sr. Jorge está en la mesa del equipo en la Zona IV, listo para empezar. Un integrante nuevo del personal de traslado lleva un cilindro de oxígeno común hasta la puerta por pedido de la unidad de hospitalización. Desde el pasillo de la Zona III, lo oyes preguntar si puede entrarlo y dejarlo junto al paciente.",
        "options": {
          "option:rtg-2026:m11:aula-01:i5:a": {
            "label": "Abrir la puerta y pedirle que deje el cilindro en la entrada",
            "explanation": "El campo alcanza la entrada. El imán puede arrancar un cilindro común de las manos y convertirlo en proyectil."
          },
          "option:rtg-2026:m11:aula-01:i5:b": {
            "label": "Llevar el cilindro tú mismo, despacio y con cuidado",
            "explanation": "Ir despacio no reduce la fuerza del campo sobre un cilindro de acero. Podría volverse proyectil con el paciente en la mesa."
          },
          "option:rtg-2026:m11:aula-01:i5:c": {
            "label": "Decir que no sabes y volver a lo que estabas haciendo",
            "explanation": "Si lo dejas solo ante la puerta podría entrar. Pídele que se detenga y llama al equipo."
          },
          "option:rtg-2026:m11:aula-01:i5:d": {
            "label": "Pedirle que se detenga afuera y llamar al equipo a cargo",
            "explanation": "Mantener el cilindro fuera de la Zona IV evita un incidente por proyectil. El equipo controla el acceso y sabe qué equipamiento puede entrar."
          }
        }
      },
      "step:rtg-2026:m11:aula-01:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Identificas las cuatro zonas y sigues los pasos de evaluación previa. Te detienes ante un implante, un dispositivo, un objeto metálico o un relato que contradice el formulario, describes lo encontrado y llamas al equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "Ante la duda, la puerta sigue cerrada. Un estudio se puede reprogramar; un incidente por proyectil no se puede deshacer."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m11:aula-02": {
      "step:rtg-2026:m11:aula-02:abertura": {
        "kind": "presentation",
        "title": "Campos magnéticos, RF y componentes",
        "body": "Hoy aprenderás qué hacen el imán principal, los gradientes y la bobina de RF, y cómo explicarlos con precisión.",
        "dialogue": {
          "setting": "Sala de control de RM (simulación)",
          "lines": [
            {
              "text": "¿Entonces el imán atrae el agua del cuerpo y el equipo toma una foto? ¿Y el ruido es el imán girando?"
            },
            {
              "text": "Nada gira dentro de este equipo, y el agua del paciente permanece en su lugar."
            },
            {
              "text": "Tres conjuntos de bobinas, tres funciones. ¿Cuál produce el ruido?"
            }
          ]
        }
      },
      "step:rtg-2026:m11:aula-02:conceito": {
        "kind": "presentation",
        "title": "Tres campos y lo que hace cada uno",
        "body": "El imán principal (B0) es superconductor: helio líquido enfría sus bobinas a unos −269 °C para mantener un campo fuerte y constante. Los núcleos de hidrógeno actúan como pequeños imanes. Algo más apunta a favor del campo que en contra, con un exceso neto de unos 9 por cada 2 millones a 1,5 T; ese exceso crea la magnetización que mide la RM. Decir \"los protones se alinean\" es solo una abreviatura. La bobina de radiofrecuencia (RF) emite pulsos que perturban la magnetización y recibe la señal. Las bobinas de gradiente varían el campo según la posición para localizar la señal; su conmutación rápida genera el ruido.",
        "keyPoints": [
          "El imán principal mantiene un campo fuerte, constante y siempre activo.",
          "La bobina de RF envía el pulso y recibe la señal; la RF transfiere energía y puede causar calentamiento.",
          "Las bobinas de gradiente localizan la señal y producen el ruido durante el estudio."
        ]
      },
      "interaction:rtg-2026:m11:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En electricidad y magnetismo asociaste magnitudes con unidades. El cartel de la puerta de RM menciona tesla. ¿Qué mide esta unidad?",
        "help": "Recuerda la lección: cada unidad correspondía a una magnitud distinta.",
        "feedback": {
          "correct": "El tesla mide el campo magnético. Un imán de RM genera un campo decenas de miles de veces más intenso que el terrestre.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En electricidad y magnetismo asociaste magnitudes con unidades. El cartel de la puerta de RM menciona tesla. ¿Qué mide esta unidad?",
        "options": {
          "option:rtg-2026:m11:aula-02:i1:a": {
            "label": "La tensión entre los electrodos del tubo",
            "explanation": "La tensión se mide en voltios. Recuerda qué magnitud correspondía al tesla."
          },
          "option:rtg-2026:m11:aula-02:i1:b": {
            "label": "La intensidad del campo magnético",
            "explanation": "El tesla mide el campo magnético. Un imán de RM genera un campo decenas de miles de veces más intenso que el terrestre."
          },
          "option:rtg-2026:m11:aula-02:i1:c": {
            "label": "La carga que circula por el circuito",
            "explanation": "La carga se mide en culombios. Repasa los pares de aquella lección."
          },
          "option:rtg-2026:m11:aula-02:i1:d": {
            "label": "La corriente que pasa por la bobina",
            "explanation": "La corriente se mide en amperios. El cartel de la puerta se refiere a otra magnitud."
          }
        }
      },
      "interaction:rtg-2026:m11:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada componente del equipo de RM con su función, según lo enseñado en esta lección.",
        "help": "Identifica qué campo es constante, cuál varía y cuál entrega un pulso.",
        "feedback": {
          "correct": "El imán principal crea la magnetización, la RF la perturba y recibe la señal, y los gradientes indican de dónde proviene esa señal.",
          "incorrect": "Revisa qué componente mantiene el campo constante, cuál lo varía según la posición y cuál transmite y recibe."
        },
        "prompt": "Asocia cada componente del equipo de RM con su función, según lo enseñado en esta lección.",
        "pairs": {
          "pair:rtg-2026:m11:aula-02:i2:1": {
            "left": "Imán principal (B0)",
            "right": "Mantiene el campo fuerte y constante"
          },
          "pair:rtg-2026:m11:aula-02:i2:2": {
            "left": "Bobinas de gradiente",
            "right": "Varían el campo con la posición para localizar la señal"
          },
          "pair:rtg-2026:m11:aula-02:i2:3": {
            "left": "Bobina de RF",
            "right": "Emite pulsos de radiofrecuencia y recibe la señal"
          },
          "pair:rtg-2026:m11:aula-02:i2:4": {
            "left": "Helio líquido",
            "right": "Mantiene frías las bobinas superconductoras del imán"
          }
        }
      },
      "interaction:rtg-2026:m11:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Duda anotó cuatro frases en su cuaderno. ¿Cuál explica correctamente de dónde proviene la magnetización que mide la RM?",
        "help": "¿El campo mueve materia u orienta núcleos? ¿Cuántos apuntan a favor?",
        "feedback": {
          "correct": "A 1,5 T, el exceso es de unos 9 por cada 2 millones de núcleos. Sumado en todo el tejido, produce la magnetización que medimos.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Duda anotó cuatro frases en su cuaderno. ¿Cuál explica correctamente de dónde proviene la magnetización que mide la RM?",
        "options": {
          "option:rtg-2026:m11:aula-02:i3:a": {
            "label": "El imán arrastra el agua del cuerpo al centro del túnel",
            "explanation": "El campo orienta núcleos de hidrógeno mientras el agua permanece en su sitio. Recuerda qué hace el campo."
          },
          "option:rtg-2026:m11:aula-02:i3:b": {
            "label": "Todos los núcleos de hidrógeno apuntan al mismo lado",
            "explanation": "Casi la mitad apunta en contra del campo. Recuerda el tamaño del exceso que apunta a favor."
          },
          "option:rtg-2026:m11:aula-02:i3:c": {
            "label": "La radiofrecuencia crea núcleos nuevos que emiten la señal",
            "explanation": "La RF perturba la magnetización que el campo ya creó. Revisa qué componente actúa primero."
          },
          "option:rtg-2026:m11:aula-02:i3:d": {
            "label": "Un pequeño exceso neto de núcleos se alinea con el campo",
            "explanation": "A 1,5 T, el exceso es de unos 9 por cada 2 millones de núcleos. Sumado en todo el tejido, produce la magnetización que medimos."
          }
        }
      },
      "interaction:rtg-2026:m11:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cómo manejas su pedido?",
        "help": "¿Qué produce el ruido y quién supervisa la protección auditiva del paciente?",
        "feedback": {
          "correct": "Explica con palabras sencillas que la conmutación rápida de gradientes genera ruido que puede dañar el oído y avisa al equipo para atender su molestia sin perder la protección.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo manejas su pedido?",
        "context": "En esta simulación, el Sr. Jorge está en la mesa mientras el profesional de imagen busca la bobina. Te pregunta por qué necesita protección auditiva \"si es solo un imán quieto\". Le molesta y prefiere hacer el estudio sin ella. La exploración aún no empezó.",
        "options": {
          "option:rtg-2026:m11:aula-02:i4:a": {
            "label": "Aceptar y guardar la protección porque es adulto",
            "explanation": "El ruido de los gradientes puede dañar la audición. Informa al profesional de imagen antes de hacer cualquier cambio."
          },
          "option:rtg-2026:m11:aula-02:i4:b": {
            "label": "Decirle que el imán gira y que el ruido pasará pronto",
            "explanation": "Son los gradientes los que conmutan rápido y hacen ruido. Decir que el imán gira es falso y no atiende su pedido."
          },
          "option:rtg-2026:m11:aula-02:i4:c": {
            "label": "Explicar el ruido y avisar al profesional de imagen",
            "explanation": "Explica con palabras sencillas que la conmutación rápida de gradientes genera ruido que puede dañar el oído y avisa al equipo para atender su molestia sin perder la protección."
          },
          "option:rtg-2026:m11:aula-02:i4:d": {
            "label": "Insistir en que la use sin comentar nada al equipo",
            "explanation": "Eso deja su molestia sin resolver y al equipo sin saberlo. Piensa quién puede ajustar su protección auditiva."
          }
        }
      },
      "interaction:rtg-2026:m11:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Un estudiante de otra clase pregunta por qué la RM puede calentar un poco el cuerpo en un estudio largo. ¿Qué explicación es físicamente correcta?",
        "help": "Repasa las funciones de los componentes: ¿cuál envía energía hacia el cuerpo durante el estudio?",
        "feedback": {
          "correct": "Los pulsos de RF transfieren energía al cuerpo y parte se convierte en calor. El riesgo crece en estudios largos, por eso el equipo vigila el calentamiento.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Un estudiante de otra clase pregunta por qué la RM puede calentar un poco el cuerpo en un estudio largo. ¿Qué explicación es físicamente correcta?",
        "options": {
          "option:rtg-2026:m11:aula-02:i5:a": {
            "label": "Los pulsos de radiofrecuencia transfieren energía al tejido",
            "explanation": "Los pulsos de RF transfieren energía al cuerpo y parte se convierte en calor. El riesgo crece en estudios largos, por eso el equipo vigila el calentamiento."
          },
          "option:rtg-2026:m11:aula-02:i5:b": {
            "label": "El imán principal calienta la sangre al atraer su hierro",
            "explanation": "El campo constante deja la sangre en su lugar y no calienta el cuerpo. ¿Qué componente envía energía durante el estudio?"
          },
          "option:rtg-2026:m11:aula-02:i5:c": {
            "label": "El helio líquido calienta el túnel donde se acuesta el paciente",
            "explanation": "El helio enfría las bobinas del imán y queda aislado del paciente. Piensa de nuevo en la fuente de esa energía."
          },
          "option:rtg-2026:m11:aula-02:i5:d": {
            "label": "La fricción de los gradientes calienta el aire de la sala",
            "explanation": "Los gradientes producen el ruido del estudio. Busca otro componente para la energía transferida al tejido."
          }
        }
      },
      "step:rtg-2026:m11:aula-02:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Explicas cada función: el imán mantiene constante el campo principal, la RF perturba la magnetización y recibe la señal, y los gradientes localizan la señal y generan el ruido. También explicas por qué nada gira y el agua no se mueve de sitio.",
        "dialogue": {
          "lines": [
            {
              "text": "Ahora veremos qué capta la bobina después del pulso."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m11:aula-03": {
      "step:rtg-2026:m11:aula-03:abertura": {
        "kind": "presentation",
        "title": "Señal y relajación",
        "body": "Hoy aprenderás a leer un esquema de señal en el tiempo y explicar qué describen T1 y T2 en cada tejido.",
        "dialogue": {
          "setting": "Laboratorio didáctico",
          "lines": [
            {
              "text": "Terminó el pulso de RF y ahora la bobina solo escucha. ¿Qué capta y durante cuánto tiempo?"
            },
            {
              "text": "Leí que los protones \"se vuelven a levantar\" y liberan energía. ¿Eso es lo que forma la imagen?"
            },
            {
              "text": "Esa imagen mental ayuda solo hasta cierto punto. Observa la magnetización de todo el tejido; un solo protón no explica todo."
            }
          ]
        }
      },
      "step:rtg-2026:m11:aula-03:conceito": {
        "kind": "presentation",
        "title": "Dos relojes después del pulso",
        "body": "Un pulso de RF inclina la magnetización respecto al campo principal. La componente transversal gira e induce una tensión en la bobina: esa es la señal. Tras el pulso ocurren dos procesos a la vez. La magnetización transversal decae cuando los núcleos dejan de girar juntos y la señal desaparece; su tiempo característico es T2. La magnetización longitudinal a lo largo del campo principal se recupera intercambiando energía con el entorno; su tiempo característico es T1. En los tejidos, T2 es menor que T1 y cada tejido tiene sus propios valores. Las curvas suaves modelan el promedio de muchos núcleos.",
        "keyPoints": [
          "La magnetización transversal al girar induce tensión en la bobina y genera la señal.",
          "T2 describe qué tan rápido decae la señal; T1 describe qué tan rápido se recupera la magnetización longitudinal.",
          "Un T1 más corto indica recuperación más rápida; un T2 más largo indica que la señal dura más."
        ]
      },
      "interaction:rtg-2026:m11:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En el kit didáctico de electricidad y magnetismo, ¿cuándo registró tensión el medidor conectado a la bobina?",
        "help": "Compara el imán quieto con el imán en movimiento: ¿cuándo cambió el campo dentro de la bobina?",
        "feedback": {
          "correct": "Un campo variable induce tensión. Ese mismo principio hace que la magnetización al girar genere señal en la bobina de RM.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En el kit didáctico de electricidad y magnetismo, ¿cuándo registró tensión el medidor conectado a la bobina?",
        "options": {
          "option:rtg-2026:m11:aula-03:i1:a": {
            "label": "Mientras variaba el campo a través de la bobina",
            "explanation": "Un campo variable induce tensión. Ese mismo principio hace que la magnetización al girar genere señal en la bobina de RM."
          },
          "option:rtg-2026:m11:aula-03:i1:b": {
            "label": "Cuando un imán fuerte permanecía quieto dentro de ella",
            "explanation": "Un campo fuerte pero constante no induce tensión. Recuerda qué tenía que ocurrir con el campo en el kit."
          },
          "option:rtg-2026:m11:aula-03:i1:c": {
            "label": "Solo al conectar una pila al circuito",
            "explanation": "Un campo variable produce tensión por inducción sin necesidad de pila. Compara ambos momentos de la práctica."
          },
          "option:rtg-2026:m11:aula-03:i1:d": {
            "label": "Solo cuando la bobina estaba lejos del imán",
            "explanation": "Lejos del imán el campo es débil. Para la inducción lo decisivo es el cambio del campo en el tiempo."
          }
        }
      },
      "interaction:rtg-2026:m11:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los cambios de la magnetización de un tejido en un ciclo de medición según lo enseñado en esta lección.",
        "help": "En cada paso pregúntate qué debe ocurrir antes.",
        "feedback": {
          "correct": "La señal dura solo mientras gira la magnetización transversal. Como T2 es menor que T1, la señal desaparece antes de completarse la recuperación.",
          "incorrect": "Revisa qué provoca cada paso: el pulso crea magnetización transversal y esa magnetización genera la señal que luego decae."
        },
        "prompt": "Ordena los cambios de la magnetización de un tejido en un ciclo de medición según lo enseñado en esta lección.",
        "items": {
          "item:rtg-2026:m11:aula-03:i2:1": "La magnetización reposa a lo largo del campo principal",
          "item:rtg-2026:m11:aula-03:i2:5": "La magnetización longitudinal completa su recuperación al ritmo de T1",
          "item:rtg-2026:m11:aula-03:i2:4": "La señal decae al ritmo descrito por T2",
          "item:rtg-2026:m11:aula-03:i2:3": "La magnetización transversal gira e induce señal en la bobina",
          "item:rtg-2026:m11:aula-03:i2:2": "Un pulso de RF inclina la magnetización"
        }
      },
      "interaction:rtg-2026:m11:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Estos valores son solo ilustrativos. A los 500 ms, la magnetización longitudinal se recuperó al 80 % en el tejido A y al 40 % en el B. A los 2000 ms, A está en 100 % y B en 85 %. ¿Qué muestran?",
        "help": "Compara ambos tejidos en el mismo instante: ¿cuál recuperó más?",
        "feedback": {
          "correct": "A los 500 ms, A recuperó el doble que B. Una recuperación más rápida significa un T1 más corto.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Estos valores son solo ilustrativos. A los 500 ms, la magnetización longitudinal se recuperó al 80 % en el tejido A y al 40 % en el B. A los 2000 ms, A está en 100 % y B en 85 %. ¿Qué muestran?",
        "options": {
          "option:rtg-2026:m11:aula-03:i3:a": {
            "label": "El tejido B tiene un T1 más corto porque queda debajo de A",
            "explanation": "Un valor menor al mismo tiempo indica recuperación más lenta. Repasa qué significa un T1 más corto."
          },
          "option:rtg-2026:m11:aula-03:i3:b": {
            "label": "Ambos tejidos tienen el mismo T1 porque los dos se recuperan",
            "explanation": "Se recuperan a ritmos distintos. Compara sus valores a los 500 ms."
          },
          "option:rtg-2026:m11:aula-03:i3:c": {
            "label": "El tejido A tiene un T1 más corto porque se recupera antes",
            "explanation": "A los 500 ms, A recuperó el doble que B. Una recuperación más rápida significa un T1 más corto."
          },
          "option:rtg-2026:m11:aula-03:i3:d": {
            "label": "El tejido A pierde señal antes porque tiene un T2 más corto",
            "explanation": "Estos valores muestran recuperación longitudinal, regida por T1; no informan sobre T2."
          }
        }
      },
      "interaction:rtg-2026:m11:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada término con lo que describe en esta lección.",
        "help": "Identifica primero las dos componentes de la magnetización y asigna luego su reloj a cada una.",
        "feedback": {
          "correct": "La bobina detecta la magnetización transversal, que decae con T2. La magnetización longitudinal se recupera con T1.",
          "incorrect": "Revisa qué constante de tiempo describe el decaimiento de la señal y cuál describe la recuperación."
        },
        "prompt": "Asocia cada término con lo que describe en esta lección.",
        "pairs": {
          "pair:rtg-2026:m11:aula-03:i4:1": {
            "left": "Magnetización transversal",
            "right": "Componente inclinada que gira e induce la señal"
          },
          "pair:rtg-2026:m11:aula-03:i4:2": {
            "left": "Magnetización longitudinal",
            "right": "Componente alineada con el campo que se recupera tras el pulso"
          },
          "pair:rtg-2026:m11:aula-03:i4:3": {
            "left": "T1",
            "right": "Tiempo característico de la recuperación longitudinal"
          },
          "pair:rtg-2026:m11:aula-03:i4:4": {
            "left": "T2",
            "right": "Tiempo característico del decaimiento de la señal"
          }
        }
      },
      "interaction:rtg-2026:m11:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Otro ejemplo ilustrativo muestra la señal de dos tejidos tras el pulso. A los 80 ms, el tejido C conserva 70 % de su señal inicial y el tejido D conserva 20 %. ¿Qué puedes concluir?",
        "help": "¿Estás midiendo recuperación o decaimiento? ¿A qué ritmo ocurre en cada tejido?",
        "feedback": {
          "correct": "C conserva más señal que D al mismo instante. Que la magnetización transversal dure más significa un T2 más largo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Otro ejemplo ilustrativo muestra la señal de dos tejidos tras el pulso. A los 80 ms, el tejido C conserva 70 % de su señal inicial y el tejido D conserva 20 %. ¿Qué puedes concluir?",
        "options": {
          "option:rtg-2026:m11:aula-03:i5:a": {
            "label": "El tejido D tiene un T2 más largo porque perdió más señal",
            "explanation": "Perder más señal en el mismo tiempo indica decaimiento más rápido. Repasa qué implica un T2 más largo."
          },
          "option:rtg-2026:m11:aula-03:i5:b": {
            "label": "El tejido C tiene un T2 más largo porque su señal dura más",
            "explanation": "C conserva más señal que D al mismo instante. Que la magnetización transversal dure más significa un T2 más largo."
          },
          "option:rtg-2026:m11:aula-03:i5:c": {
            "label": "El tejido C tiene un T1 más corto porque va más adelantado",
            "explanation": "Estos valores muestran el decaimiento de la señal, descrito por T2; no informan sobre T1."
          },
          "option:rtg-2026:m11:aula-03:i5:d": {
            "label": "Ambos tejidos tienen igual T2 porque ambos pierden señal",
            "explanation": "Ambas señales decaen, pero a ritmos distintos: 70 % frente a 20 % al mismo instante. Revisa la comparación."
          }
        }
      },
      "step:rtg-2026:m11:aula-03:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Explicas de dónde surge la señal, distingues el decaimiento transversal (T2) de la recuperación longitudinal (T1) y usas un esquema para comparar tejidos sabiendo que las curvas son un modelo.",
        "dialogue": {
          "lines": [
            {
              "text": "Recuerda los dos relojes. A continuación, el equipo elegirá en qué momento mirar cada uno."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m11:aula-04": {
      "step:rtg-2026:m11:aula-04:abertura": {
        "kind": "presentation",
        "title": "Secuencias y ponderación",
        "body": "Hoy aprenderás cómo TR y TE influyen en el contraste de la imagen y cómo verificar una serie frente al protocolo.",
        "dialogue": {
          "setting": "Sala de control (simulación)",
          "lines": [
            {
              "text": "Mismo corte, dos series. El líquido cefalorraquídeo se ve oscuro en una y brillante en la otra. El paciente no cambió."
            },
            {
              "text": "¿Entonces qué cambió? Es el mismo imán y la misma bobina."
            },
            {
              "text": "El equipo miró en otro momento. Busca dos parámetros en la pantalla: TR y TE."
            }
          ]
        }
      },
      "step:rtg-2026:m11:aula-04:conceito": {
        "kind": "presentation",
        "title": "El momento de lectura cambia lo que ves",
        "body": "El tiempo de repetición (TR) es el intervalo entre pulsos de excitación. El tiempo de eco (TE) es el intervalo desde la excitación hasta la lectura de la señal. Con TR corto, los tejidos de T1 corto se recuperan más entre pulsos y dan más señal: imagen ponderada en T1, con líquido oscuro y grasa brillante. Con TR largo y TE largo, los tejidos de T2 largo conservan señal: imagen ponderada en T2, con líquido brillante. En un ejemplo de espín-eco a 1,5 T, TR/TE son 500/20 ms en T1 y 2000/80 ms en T2. Toda imagen mezcla aportes; ponderar resalta uno. En clínica rige el protocolo del servicio.",
        "keyPoints": [
          "Una secuencia es un patrón de pulsos y lecturas definido por tiempos como TR y TE.",
          "La ponderación en T1 usa TR y TE cortos; la ponderación en T2 usa TR y TE largos.",
          "El líquido tiene T1 y T2 largos: se ve oscuro en imágenes ponderadas en T1 y brillante en T2."
        ]
      },
      "interaction:rtg-2026:m11:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección anterior distinguiste dos procesos tras el pulso. ¿Cuál de ellos describe T1?",
        "help": "Un tiempo característico mide algo que se apaga y el otro algo que vuelve.",
        "feedback": {
          "correct": "T1 describe la recuperación a lo largo del campo principal. Un TR corto resalta esa diferencia entre tejidos.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección anterior distinguiste dos procesos tras el pulso. ¿Cuál de ellos describe T1?",
        "options": {
          "option:rtg-2026:m11:aula-04:i1:a": {
            "label": "El decaimiento de la señal que recibe la bobina",
            "explanation": "T2 describe el decaimiento de la señal. Recuerda qué tiempo característico describe la recuperación."
          },
          "option:rtg-2026:m11:aula-04:i1:b": {
            "label": "La duración de cada pulso de radiofrecuencia",
            "explanation": "La duración del pulso es un ajuste del equipo. Repasa los dos tiempos característicos del tejido."
          },
          "option:rtg-2026:m11:aula-04:i1:c": {
            "label": "La conmutación rápida de corriente en los gradientes",
            "explanation": "La conmutación de gradientes explica el ruido y la localización. T1 describe una propiedad del tejido."
          },
          "option:rtg-2026:m11:aula-04:i1:d": {
            "label": "La recuperación de la magnetización longitudinal",
            "explanation": "T1 describe la recuperación a lo largo del campo principal. Un TR corto resalta esa diferencia entre tejidos."
          }
        }
      },
      "interaction:rtg-2026:m11:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Dos tejidos reciben pulsos repetidos muy seguidos. El tejido A tiene T1 corto y el B tiene T1 largo. ¿Cuál habrá recuperado más magnetización al siguiente pulso?",
        "help": "Ambos tejidos esperan el mismo tiempo. Piensa qué tan rápido se recupera cada uno.",
        "feedback": {
          "correct": "Con un T1 corto, A recupera más entre pulsos y genera más señal. Un TR corto distingue tejidos según su T1.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Dos tejidos reciben pulsos repetidos muy seguidos. El tejido A tiene T1 corto y el B tiene T1 largo. ¿Cuál habrá recuperado más magnetización al siguiente pulso?",
        "options": {
          "option:rtg-2026:m11:aula-04:i2:a": {
            "label": "El tejido B, porque un T1 largo guarda más magnetización",
            "explanation": "Un T1 largo implica recuperación lenta: B recupera poco en un intervalo corto. Repasa qué describe T1."
          },
          "option:rtg-2026:m11:aula-04:i2:b": {
            "label": "El tejido A, porque se recupera más en el mismo intervalo",
            "explanation": "Con un T1 corto, A recupera más entre pulsos y genera más señal. Un TR corto distingue tejidos según su T1."
          },
          "option:rtg-2026:m11:aula-04:i2:c": {
            "label": "Ambos por igual, porque el intervalo es idéntico",
            "explanation": "Ambos esperan el mismo intervalo, pero su ritmo de recuperación difiere. Revisa qué distingue a A de B."
          },
          "option:rtg-2026:m11:aula-04:i2:d": {
            "label": "Ninguno, porque un intervalo corto borra toda la señal",
            "explanation": "Un intervalo corto limita la recuperación, pero el tejido de T1 más corto igual alcanza a recuperarse más."
          }
        }
      },
      "interaction:rtg-2026:m11:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada término con su significado según esta lección.",
        "help": "Empieza por las dos siglas de tiempo; las ponderaciones se deducen de ellas.",
        "feedback": {
          "correct": "TR controla cuánto se recupera cada tejido y TE controla cuánta señal queda en la lectura. Juntos definen qué aporte predomina.",
          "incorrect": "Repasa qué resaltan ambos tiempos: en este ejemplo, tiempos cortos destacan diferencias de T1 y tiempos largos destacan diferencias de T2."
        },
        "prompt": "Asocia cada término con su significado según esta lección.",
        "pairs": {
          "pair:rtg-2026:m11:aula-04:i3:1": {
            "left": "TR",
            "right": "Intervalo entre pulsos de excitación"
          },
          "pair:rtg-2026:m11:aula-04:i3:2": {
            "left": "TE",
            "right": "Intervalo desde la excitación hasta la lectura de la señal"
          },
          "pair:rtg-2026:m11:aula-04:i3:3": {
            "left": "Ponderación en T1",
            "right": "TR y TE cortos, con líquido oscuro"
          },
          "pair:rtg-2026:m11:aula-04:i3:4": {
            "left": "Ponderación en T2",
            "right": "TR y TE largos, con líquido brillante"
          }
        }
      },
      "interaction:rtg-2026:m11:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces al notar la diferencia?",
        "help": "Compara los tiempos de la consola con el ejemplo de la lección. ¿Quién resuelve una discrepancia de protocolo?",
        "feedback": {
          "correct": "Los valores de consola corresponden al ejemplo de T1 y el protocolo pide T2. Describe lo visto para que el responsable lo resuelva.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces al notar la diferencia?",
        "context": "En esta simulación, el protocolo impreso del servicio indica ponderación en T2 para la serie 3. En la consola, la serie 3 muestra un TR de 500 ms y un TE de 20 ms, el ejemplo didáctico de T1. El profesional de imagen está al teléfono en la misma sala. La adquisición aún no comenzó.",
        "options": {
          "option:rtg-2026:m11:aula-04:i4:a": {
            "label": "No iniciar, avisar al profesional de imagen y esperar",
            "explanation": "Los valores de consola corresponden al ejemplo de T1 y el protocolo pide T2. Describe lo visto para que el responsable lo resuelva."
          },
          "option:rtg-2026:m11:aula-04:i4:b": {
            "label": "Cambiar los valores a 2000 ms y 80 ms e iniciar la serie",
            "explanation": "Esos valores son de un ejemplo didáctico. Modificarlos por tu cuenta te aparta del protocolo. Piensa quién debe ajustar."
          },
          "option:rtg-2026:m11:aula-04:i4:c": {
            "label": "Iniciar igual porque la serie puede repetirse después",
            "explanation": "Una serie fuera de protocolo consume tiempo del paciente en el equipo y puede no servir. Revisa lo que muestra la consola."
          },
          "option:rtg-2026:m11:aula-04:i4:d": {
            "label": "Tachar el protocolo impreso para que coincida con la consola",
            "explanation": "Modificar el registro para ajustarlo a la consola oculta la discrepancia. El equipo debe resolverla."
          }
        }
      },
      "interaction:rtg-2026:m11:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Dos series muestran el mismo corte de rodilla. En la serie X el líquido articular se ve brillante. En la serie Y se ve oscuro y la grasa se ve brillante. ¿Qué descripción coincide con la lección?",
        "help": "Usa el líquido como referencia y compara ambas descripciones.",
        "feedback": {
          "correct": "El líquido brillante sugiere ponderación en T2; líquido oscuro con grasa brillante sugiere T1. Aquí describes la apariencia de la imagen.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Dos series muestran el mismo corte de rodilla. En la serie X el líquido articular se ve brillante. En la serie Y se ve oscuro y la grasa se ve brillante. ¿Qué descripción coincide con la lección?",
        "options": {
          "option:rtg-2026:m11:aula-04:i5:a": {
            "label": "X está ponderada en T1 y Y en T2",
            "explanation": "En este ejemplo, el líquido brillante aparece con TR y TE largos. Recuerda qué ponderación muestra el líquido oscuro."
          },
          "option:rtg-2026:m11:aula-04:i5:b": {
            "label": "Ambas están ponderadas en T1 con distinto brillo",
            "explanation": "El brillo de pantalla no invierte el aspecto del líquido respecto a otros tejidos. Repasa qué cambia con la ponderación."
          },
          "option:rtg-2026:m11:aula-04:i5:c": {
            "label": "X está ponderada en T2 y Y en T1",
            "explanation": "El líquido brillante sugiere ponderación en T2; líquido oscuro con grasa brillante sugiere T1. Aquí describes la apariencia de la imagen."
          },
          "option:rtg-2026:m11:aula-04:i5:d": {
            "label": "Ambas están ponderadas en T2 en momentos distintos",
            "explanation": "En una imagen ponderada en T2 el líquido se ve brillante en este ejemplo. Revisa cómo aparece el líquido en la serie Y."
          }
        }
      },
      "step:rtg-2026:m11:aula-04:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Explicas TR y TE, por qué tiempos cortos resaltan T1 y tiempos largos resaltan T2 en este ejemplo, y cómo el líquido ayuda a reconocer la ponderación. Si los parámetros no coinciden con el protocolo, te detienes y consultas al equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "El protocolo lo define el servicio. Si la consola muestra otra cosa, conversa con el equipo antes de pulsar Inicio."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m11:aula-05": {
      "step:rtg-2026:m11:aula-05:abertura": {
        "kind": "presentation",
        "title": "Bobinas, posicionamiento y artefactos",
        "body": "Hoy relacionarás la elección de bobina, el posicionamiento y el movimiento con la calidad de imagen y reconocerás tres artefactos.",
        "dialogue": {
          "setting": "Sala de imagen con el imán al fondo (simulación)",
          "lines": [
            {
              "text": "Vamos a estudiar la rodilla derecha del Sr. Jorge. ¿Qué bobina tomas: la grande integrada en el equipo o la de rodilla?"
            },
            {
              "text": "La de rodilla, porque queda cerca de la región. Pero ¿por qué importa tanto la distancia?"
            },
            {
              "text": "¿Puedo cruzar las manos sobre el abdomen? Así estoy más cómodo.",
              "name": "Sr. Jorge"
            },
            {
              "text": "Buena pregunta para esta lección: el posicionamiento influye en la calidad de imagen y en la seguridad."
            }
          ]
        }
      },
      "step:rtg-2026:m11:aula-05:conceito": {
        "kind": "presentation",
        "title": "Cerca, quieto y sin bucles",
        "body": "Una bobina receptora capta más señal de cerca: ajustarla bien da mayor señal y menos granulado; por eso hay bobinas de rodilla, cabeza y columna. Tres artefactos revelan qué ocurrió al adquirir. El movimiento produce artefacto fantasma y borrosidad; comodidad, indicaciones claras y apoyos ayudan a reducirlo. El metal genera vacío de señal y distorsión. El solapamiento (aliasing) aparece cuando anatomía fuera del campo de visión surge en el lado opuesto. Posicionar también protege: el contacto piel con piel o un bucle de cable contra el cuerpo causan calentamiento por RF. Las almohadillas secas no conductoras separan piel, cables y pared del túnel.",
        "keyPoints": [
          "Una bobina receptora ajustada cerca de la región capta más señal.",
          "Movimiento, metal y solapamiento dejan marcas distintas en la imagen.",
          "Evita el contacto piel con piel y los bucles de cable; usa almohadillas para reducir quemaduras."
        ]
      },
      "interaction:rtg-2026:m11:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección sobre los componentes del equipo, ¿qué hacía la bobina de RF después de emitir el pulso?",
        "help": "Recuerda las tres tareas: mantener constante, variar y emitir. ¿Qué viene después de emitir?",
        "feedback": {
          "correct": "La bobina de RF también escucha. Hoy verás por qué la bobina receptora debe quedar cerca de la región estudiada.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección sobre los componentes del equipo, ¿qué hacía la bobina de RF después de emitir el pulso?",
        "options": {
          "option:rtg-2026:m11:aula-05:i1:a": {
            "label": "Mantener constante el campo del imán principal",
            "explanation": "El imán principal mantiene el campo constante. Recuerda qué hace la bobina de RF tras transmitir."
          },
          "option:rtg-2026:m11:aula-05:i1:b": {
            "label": "Variar el campo según la posición en el cuerpo",
            "explanation": "Los gradientes varían el campo según la posición. Repasa las tres funciones."
          },
          "option:rtg-2026:m11:aula-05:i1:c": {
            "label": "Captar la señal proveniente de la magnetización",
            "explanation": "La bobina de RF también escucha. Hoy verás por qué la bobina receptora debe quedar cerca de la región estudiada."
          },
          "option:rtg-2026:m11:aula-05:i1:d": {
            "label": "Enfriar las bobinas con helio líquido",
            "explanation": "El enfriamiento pertenece al sistema del imán. Recuerda qué componente transmite y qué hace después."
          }
        }
      },
      "interaction:rtg-2026:m11:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada situación durante la exploración con la marca que deja en la imagen.",
        "help": "Piensa qué pasa en cada caso: algo se mueve, perturba el campo, sobresale de él o queda demasiado lejos.",
        "feedback": {
          "correct": "Cada marca apunta a una causa durante la adquisición. Reconocerla es el primer paso para describir el problema al equipo.",
          "incorrect": "Dos marcas quedaron con la causa equivocada. ¿Qué borra, qué genera vacío y distorsión, qué produce solapamiento y qué debilita la señal?"
        },
        "prompt": "Asocia cada situación durante la exploración con la marca que deja en la imagen.",
        "pairs": {
          "pair:rtg-2026:m11:aula-05:i2:1": {
            "left": "El paciente se mueve durante la serie",
            "right": "Artefacto fantasma y borrosidad"
          },
          "pair:rtg-2026:m11:aula-05:i2:2": {
            "left": "Hay un objeto metálico en la región",
            "right": "Vacío de señal con distorsión alrededor"
          },
          "pair:rtg-2026:m11:aula-05:i2:3": {
            "left": "Hay anatomía fuera del campo de visión",
            "right": "Una parte del cuerpo aparece en el lado opuesto"
          },
          "pair:rtg-2026:m11:aula-05:i2:4": {
            "left": "La bobina receptora está lejos de la región",
            "right": "Pérdida de señal e imagen granulada"
          }
        }
      },
      "interaction:rtg-2026:m11:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la simulación, la primera serie de rodilla del Sr. Jorge muestra artefacto fantasma y borrosidad. Dice que no pudo dejar quieta la pierna. ¿Qué medida ataca la causa?",
        "help": "¿Qué causa relató el propio paciente y qué medida ayuda a reducirla?",
        "feedback": {
          "correct": "El movimiento causa artefacto fantasma y borrosidad. Comodidad, apoyo e indicaciones claras ayudan a reducirlo antes de repetir.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la simulación, la primera serie de rodilla del Sr. Jorge muestra artefacto fantasma y borrosidad. Dice que no pudo dejar quieta la pierna. ¿Qué medida ataca la causa?",
        "options": {
          "option:rtg-2026:m11:aula-05:i3:a": {
            "label": "Revisar comodidad y apoyo con el equipo y pedirle quietud",
            "explanation": "El movimiento causa artefacto fantasma y borrosidad. Comodidad, apoyo e indicaciones claras ayudan a reducirlo antes de repetir."
          },
          "option:rtg-2026:m11:aula-05:i3:b": {
            "label": "Cambiar la bobina de rodilla por la integrada en el equipo",
            "explanation": "Alejar la bobina reduce la señal y no mantiene quieta la pierna. Repasa qué causó la marca."
          },
          "option:rtg-2026:m11:aula-05:i3:c": {
            "label": "Ampliar el campo de visión para incluir más anatomía",
            "explanation": "Ampliar el campo de visión corrige el solapamiento. Revisa qué mostró esta primera serie."
          },
          "option:rtg-2026:m11:aula-05:i3:d": {
            "label": "Buscar metal en su ropa porque la marca sugiere hierro",
            "explanation": "El metal causa vacío de señal con distorsión. Aquí el propio paciente explicó lo ocurrido; relee su comentario."
          }
        }
      },
      "interaction:rtg-2026:m11:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces antes de que entre la mesa?",
        "help": "Fíjate en los puntos de contacto: piel, cable y pared del túnel. ¿Quién responde por reposicionar al paciente?",
        "feedback": {
          "correct": "Manos cruzadas, cable en bucle y contacto con el túnel son los tres riesgos de calentamiento. Informarlos permite reposicionarla y usar almohadillas secas no conductoras.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces antes de que entre la mesa?",
        "context": "La Sra. Marta está posicionada para un estudio de abdomen. Antes de que entre la mesa, notas tres cosas: tiene las manos cruzadas sobre el abdomen, el cable de la bobina forma un bucle contra su brazo y su codo toca la pared del túnel. El profesional de imagen a cargo está de espaldas ajustando su protección auditiva.",
        "options": {
          "option:rtg-2026:m11:aula-05:i4:a": {
            "label": "Dejarla así porque dijo que esa posición le resulta cómoda",
            "explanation": "La comodidad importa, pero el contacto piel con piel y los bucles de cable crean una vía de calentamiento por RF. Repasa la lección."
          },
          "option:rtg-2026:m11:aula-05:i4:b": {
            "label": "Mover el cable y separar sus brazos tú mismo sin avisar",
            "explanation": "Reposicionarla sin avisar quita la verificación final al profesional de imagen. Piensa quién debe saberlo."
          },
          "option:rtg-2026:m11:aula-05:i4:c": {
            "label": "Esperar la primera serie para ver si siente algún calor",
            "explanation": "Cuando siente calor, la lesión ya puede haber empezado. Las quemaduras por RF se previenen antes de iniciar; habla ahora."
          },
          "option:rtg-2026:m11:aula-05:i4:d": {
            "label": "Avisar al profesional de imagen y describir los tres puntos",
            "explanation": "Manos cruzadas, cable en bucle y contacto con el túnel son los tres riesgos de calentamiento. Informarlos permite reposicionarla y usar almohadillas secas no conductoras."
          }
        }
      },
      "interaction:rtg-2026:m11:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces al ver esta imagen?",
        "help": "¿Qué suele provocar esta marca y qué significaría dentro del imán?",
        "feedback": {
          "correct": "Un vacío de señal con distorsión sugiere metal no declarado. Mostrarlo antes de continuar permite que el equipo se detenga e investigue.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces al ver esta imagen?",
        "context": "En la simulación, un paciente que no declaró metal en el cuerpo se hace una RM de columna lumbar. La primera serie muestra un vacío de señal inesperado con distorsión cerca de la cadera. El paciente descansa tranquilo en la mesa y el profesional de imagen a cargo está junto a ti en la sala de control.",
        "options": {
          "option:rtg-2026:m11:aula-05:i5:a": {
            "label": "Repetir la serie con otro campo de visión para quitar la marca",
            "explanation": "Un campo de visión mayor corrige el solapamiento; este es otro artefacto. Repetir sin investigar mantiene un posible riesgo activo."
          },
          "option:rtg-2026:m11:aula-05:i5:b": {
            "label": "Señalar la marca al profesional de imagen antes de seguir",
            "explanation": "Un vacío de señal con distorsión sugiere metal no declarado. Mostrarlo antes de continuar permite que el equipo se detenga e investigue."
          },
          "option:rtg-2026:m11:aula-05:i5:c": {
            "label": "Anotar \"artefacto\" en tus apuntes y pasar a la siguiente serie",
            "explanation": "Anotarlo y continuar trata como detalle menor un posible indicio de metal en el campo. Repasa qué sugiere esta marca."
          },
          "option:rtg-2026:m11:aula-05:i5:d": {
            "label": "Entrar a la sala y preguntar si el paciente mintió en la ficha",
            "explanation": "Entrar sin coordinar con el equipo y acusar al paciente no resuelve el riesgo con seguridad. Muestra primero la marca al responsable."
          }
        }
      },
      "step:rtg-2026:m11:aula-05:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Explicas por qué la bobina receptora va cerca de la región, reconoces marcas de movimiento, metal y solapamiento, y revisas el posicionamiento para evitar bucles y contactos que causen calentamiento. Describe al equipo cualquier marca o contacto inesperado antes de seguir.",
        "dialogue": {
          "lines": [
            {
              "text": "Una imagen defectuosa cuenta qué pasó al adquirirla. Tu tarea es leer la imagen y contárselo a quien decide."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m11:aula-06": {
      "step:rtg-2026:m11:aula-06:abertura": {
        "kind": "presentation",
        "title": "Verificaciones de seguridad y técnica",
        "body": "Hoy recorrerás un estudio simulado verificando seguridad y adecuación técnica, y te detendrás cuando algo no coincida.",
        "dialogue": {
          "setting": "Servicio de RM al inicio del turno (simulación)",
          "lines": [
            {
              "text": "Hoy seguirás un estudio de principio a fin. Tu tarea es verificar cada paso y llevar las decisiones al equipo."
            },
            {
              "text": "Es mi columna otra vez. La vez pasada salió todo bien, podemos pasar directo.",
              "name": "Sr. Jorge"
            },
            {
              "text": "Cada estudio requiere una evaluación previa nueva. Solo él puede decirnos qué cambió desde la última vez."
            }
          ]
        }
      },
      "step:rtg-2026:m11:aula-06:conceito": {
        "kind": "presentation",
        "title": "Cinco verificaciones antes del estudio",
        "body": "Compara lo que tienes delante con lo previsto y detente si algo no coincide. Empieza por la identidad del paciente y la solicitud de examen. Comprueba que el equipo haya revisado la evaluación previa de seguridad de hoy. Verifica que retiró sus pertenencias y lleva ropa adecuada. En el posicionamiento, comprueba la bobina, las almohadillas secas no conductoras, la protección auditiva y el timbre de llamada al alcance. Por último, verifica las series previstas frente al protocolo. En cada paso puedes decir \"coincide\", \"no coincide\" o \"no sé\". Ante los dos últimos, detente, describe lo visto y pide apoyo. Autorizar implantes, cambiar parámetros o corregir registros corresponde al equipo.",
        "keyPoints": [
          "Repite la evaluación previa hoy: un estudio anterior no autoriza el actual.",
          "Si algo no coincide o tienes dudas, detente, descríbelo y pide apoyo."
        ]
      },
      "interaction:rtg-2026:m11:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Según la primera lección de esta unidad, ¿cómo debes tratar un dispositivo que declara el paciente pero que nadie ha logrado identificar?",
        "help": "¿Qué necesita tener el equipo antes de poder evaluar el dispositivo?",
        "feedback": {
          "correct": "Trata todo dispositivo sin identificar como no seguro. El equipo responsable lo evalúa con la documentación en mano.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Según la primera lección de esta unidad, ¿cómo debes tratar un dispositivo que declara el paciente pero que nadie ha logrado identificar?",
        "options": {
          "option:rtg-2026:m11:aula-06:i1:a": {
            "label": "Como seguro si el paciente ya se hizo RM antes",
            "explanation": "Un estudio anterior no identifica el dispositivo ni las condiciones actuales. Repasa la regla para dispositivos no identificados."
          },
          "option:rtg-2026:m11:aula-06:i1:b": {
            "label": "Como no seguro hasta que el equipo lo identifique y evalúe",
            "explanation": "Trata todo dispositivo sin identificar como no seguro. El equipo responsable lo evalúa con la documentación en mano."
          },
          "option:rtg-2026:m11:aula-06:i1:c": {
            "label": "Como condicional siempre que se acorte el estudio",
            "explanation": "\"MR Conditional\" exige condiciones documentadas para el dispositivo; improvisar un cambio no las cumple. Piensa qué dato falta."
          },
          "option:rtg-2026:m11:aula-06:i1:d": {
            "label": "Como irrelevante si el detector de metales no suena",
            "explanation": "El detector es un control final y no reemplaza la identificación del dispositivo. Recuerda quién lo evalúa."
          }
        }
      },
      "interaction:rtg-2026:m11:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena las cinco verificaciones en la secuencia aprendida en esta lección.",
        "help": "Empieza por quién es el paciente y termina en lo que va a adquirir el equipo.",
        "feedback": {
          "correct": "El orden va del paciente al equipo: primero quién es y qué puede entrar, luego cómo está en la mesa y al final qué se va a adquirir.",
          "incorrect": "Un paso técnico quedó antes que la seguridad. Identidad y evaluación previa van antes de la preparación o de cualquier serie."
        },
        "prompt": "Ordena las cinco verificaciones en la secuencia aprendida en esta lección.",
        "items": {
          "item:rtg-2026:m11:aula-06:i2:4": "Posicionamiento: bobina, almohadillas, protección auditiva y timbre",
          "item:rtg-2026:m11:aula-06:i2:5": "Series verificadas frente al protocolo del servicio",
          "item:rtg-2026:m11:aula-06:i2:1": "Identidad del paciente y solicitud de examen",
          "item:rtg-2026:m11:aula-06:i2:2": "Evaluación previa de seguridad de hoy, revisada por el equipo",
          "item:rtg-2026:m11:aula-06:i2:3": "Preparación: pertenencias retiradas y vestimenta adecuada"
        }
      },
      "interaction:rtg-2026:m11:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué informas al profesional de imagen antes de que entre la mesa?",
        "help": "Observa la mesa y repasa uno a uno los puntos del posicionamiento.",
        "feedback": {
          "correct": "El brazo contra la pared del túnel crea riesgo de calentamiento y sin el timbre de llamada no puede avisar al equipo. Ambos son parte del posicionamiento.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué informas al profesional de imagen antes de que entre la mesa?",
        "context": "El Sr. Jorge viene para una RM de columna lumbar. Su identidad coincide con la solicitud. Respondió \"no\" a todo en el cuestionario de seguridad de hoy y el profesional de imagen ya lo revisó. En la mesa, la bobina de columna está colocada, pero su brazo apoya contra la pared del túnel y el timbre de llamada cuelga fuera de su alcance.",
        "options": {
          "option:rtg-2026:m11:aula-06:i3:a": {
            "label": "Que hace falta verificar su identidad una vez más",
            "explanation": "Su identidad ya coincidió con la solicitud. Repetir ese paso no resuelve lo que ves en la mesa; revisa el posicionamiento."
          },
          "option:rtg-2026:m11:aula-06:i3:b": {
            "label": "Que conviene cambiar la serie por una más rápida",
            "explanation": "Elegir o cambiar series corresponde al profesional de imagen. Vuelve a mirar qué falta en la mesa."
          },
          "option:rtg-2026:m11:aula-06:i3:c": {
            "label": "Que faltan almohadillas y el timbre está fuera de alcance",
            "explanation": "El brazo contra la pared del túnel crea riesgo de calentamiento y sin el timbre de llamada no puede avisar al equipo. Ambos son parte del posicionamiento."
          },
          "option:rtg-2026:m11:aula-06:i3:d": {
            "label": "Que todo está listo porque la bobina de columna está puesta",
            "explanation": "La bobina es solo un punto del posicionamiento. Revisa la lista: ¿qué protege la piel y qué permite comunicarse?"
          }
        }
      },
      "interaction:rtg-2026:m11:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces de inmediato?",
        "help": "Compara lo que acaba de decir con el formulario de hoy. ¿Dónde está el paciente en este instante?",
        "feedback": {
          "correct": "Un dispositivo cardíaco sin identificar detiene el estudio. Hablar de inmediato lo mantiene fuera del túnel mientras el equipo lo identifica y evalúa.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces de inmediato?",
        "context": "En la misma simulación, ya está todo listo y el Sr. Jorge está acostado. Comenta: \"El mes pasado me pusieron un aparatito en el pecho para vigilar el corazón; es tan chico que ni se ve\". El formulario de hoy marca \"no\" en dispositivos. La mesa sigue fuera del túnel y el profesional de imagen está en la puerta.",
        "options": {
          "option:rtg-2026:m11:aula-06:i4:a": {
            "label": "Pedir detener la mesa e informar sus palabras al profesional",
            "explanation": "Un dispositivo cardíaco sin identificar detiene el estudio. Hablar de inmediato lo mantiene fuera del túnel mientras el equipo lo identifica y evalúa."
          },
          "option:rtg-2026:m11:aula-06:i4:b": {
            "label": "Dejar seguir porque el equipo ya revisó el formulario de hoy",
            "explanation": "El formulario refleja lo declarado antes; su comentario nuevo lo contradice. Repasa la regla para dispositivos no identificados."
          },
          "option:rtg-2026:m11:aula-06:i4:c": {
            "label": "Preguntar la marca del aparato y buscarlo tú en internet",
            "explanation": "Buscar y juzgar la compatibilidad por tu cuenta equivale a autorizar un implante, tarea exclusiva del equipo."
          },
          "option:rtg-2026:m11:aula-06:i4:d": {
            "label": "Marcar \"sí\" en el formulario tú mismo y dejar iniciar",
            "explanation": "Alterar el registro por tu cuenta y seguir oculta la discrepancia y deja activo el riesgo. Detente hasta que el equipo evalúe."
          }
        }
      },
      "interaction:rtg-2026:m11:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces al darte cuenta de esto?",
        "help": "Compara la solicitud, la pantalla y dónde está colocada la bobina.",
        "feedback": {
          "correct": "La solicitud y la pantalla indican rodilla izquierda, pero la bobina está en la derecha. Informarlo permite corregir antes de adquirir.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces al darte cuenta de esto?",
        "context": "Otro día, la Sra. Marta viene para una RM de rodilla izquierda. El equipo revisó la evaluación previa de hoy sin pendientes. La bobina de rodilla está puesta en su rodilla derecha, pero la serie en pantalla dice \"rodilla izquierda\". El profesional de imagen ordena almohadillas junto a la mesa.",
        "options": {
          "option:rtg-2026:m11:aula-06:i5:a": {
            "label": "Cambiar tú mismo la bobina de rodilla sin interrumpir",
            "explanation": "Mover la bobina por tu cuenta quita la verificación de lado al profesional de imagen. Piensa quién debe conocer la discrepancia."
          },
          "option:rtg-2026:m11:aula-06:i5:b": {
            "label": "Cambiar la serie a \"rodilla derecha\" para coincidir con la bobina",
            "explanation": "Cambiar la serie para ajustarla al error llevaría a estudiar el lado equivocado. Vuelve a revisar la solicitud."
          },
          "option:rtg-2026:m11:aula-06:i5:c": {
            "label": "Esperar la primera imagen para ver qué rodilla aparece",
            "explanation": "Esperar la imagen hace perder tiempo a la paciente en el equipo con un error ya visible. La discrepancia está frente a ti ahora."
          },
          "option:rtg-2026:m11:aula-06:i5:d": {
            "label": "Avisar al profesional que bobina y solicitud no coinciden",
            "explanation": "La solicitud y la pantalla indican rodilla izquierda, pero la bobina está en la derecha. Informarlo permite corregir antes de adquirir."
          }
        }
      },
      "step:rtg-2026:m11:aula-06:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Verificas identidad, evaluación previa, preparación, posicionamiento y series frente a lo previsto. Cuando algo no coincide o dudas, te detienes, describes lo observado y pides apoyo, dejando autorizaciones, ajustes y correcciones al equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "Una buena verificación consiste en notar cuando algo no cuadra y decirlo a tiempo."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m11:aula-01:c1": {
      "prompt": "En la Zona II, una acompañante de un niño planea quedarse durante el estudio y menciona que lleva una bomba de insulina en la cintura. ¿Qué exige esta información?",
      "options": {
        "option:rtg-2026:m11:aula-01:c1:a": "Nada, porque solo quien se hace el estudio pasa verificación",
        "option:rtg-2026:m11:aula-01:c1:b": "Hacer una pausa y avisar al equipo antes de entrar",
        "option:rtg-2026:m11:aula-01:c1:c": "Pedirle que se quede en una esquina, lejos del equipo",
        "option:rtg-2026:m11:aula-01:c1:d": "Indicarle que apague la bomba y entre sin demora"
      },
      "feedback": {
        "correct": "Un dispositivo puede fallar o ser atraído por el campo. El equipo debe evaluar a la acompañante antes de que ingrese.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m11:aula-01:c2": {
      "prompt": "Un paciente te muestra la tarjeta de un implante con la etiqueta \"MR Conditional\". ¿Qué significa en la evaluación previa?",
      "options": {
        "option:rtg-2026:m11:aula-01:c2:a": "Que el implante está autorizado en cualquier equipo de RM",
        "option:rtg-2026:m11:aula-01:c2:b": "Que el implante queda prohibido en todo entorno de RM",
        "option:rtg-2026:m11:aula-01:c2:c": "Que la tarjeta no aporta nada útil para el equipo",
        "option:rtg-2026:m11:aula-01:c2:d": "Que el implante es seguro solo bajo las condiciones descritas"
      },
      "feedback": {
        "correct": "El equipo compara las condiciones especificadas para el dispositivo con el equipo de RM antes de continuar.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m11:aula-02:c1": {
      "prompt": "La pantalla de práctica muestra \"fallo en la recepción de señal\". ¿A qué componente se refiere el aviso?",
      "options": {
        "option:rtg-2026:m11:aula-02:c1:a": "A la bobina de RF que recibe la señal de magnetización",
        "option:rtg-2026:m11:aula-02:c1:b": "Al imán principal que capta señal en el campo constante",
        "option:rtg-2026:m11:aula-02:c1:c": "A las bobinas de gradiente que recogen el sonido del estudio",
        "option:rtg-2026:m11:aula-02:c1:d": "Al helio líquido que lleva la señal hasta el sistema"
      },
      "feedback": {
        "correct": "La bobina de RF envía pulsos y recibe la señal de vuelta. Este aviso apunta a su función receptora.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m11:aula-02:c2": {
      "prompt": "Un paciente pregunta por qué la RM hace tanto ruido. ¿Qué explicación describe el sonido con precisión?",
      "options": {
        "option:rtg-2026:m11:aula-02:c2:a": "El imán principal gira muy rápido dentro del túnel",
        "option:rtg-2026:m11:aula-02:c2:b": "El helio líquido hierve fuerte con cada pulso de RF",
        "option:rtg-2026:m11:aula-02:c2:c": "Las bobinas de gradiente se activan y desactivan rápido",
        "option:rtg-2026:m11:aula-02:c2:d": "Los núcleos de hidrógeno crujen al volver a su sitio"
      },
      "feedback": {
        "correct": "La conmutación rápida de los gradientes genera un ruido intenso. Por eso el examen incluye protección auditiva.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m11:aula-03:c1": {
      "prompt": "Una curva ilustrativa de recuperación longitudinal muestra que el tejido E llega al 90 % a los 600 ms y el tejido F llega al 90 % a los 2400 ms. ¿Qué lectura es correcta?",
      "options": {
        "option:rtg-2026:m11:aula-03:c1:a": "El tejido F tiene un T2 más corto que el tejido E",
        "option:rtg-2026:m11:aula-03:c1:b": "El tejido E tiene un T1 más largo que el tejido F",
        "option:rtg-2026:m11:aula-03:c1:c": "Los tejidos E y F tienen el mismo T1",
        "option:rtg-2026:m11:aula-03:c1:d": "El tejido E tiene un T1 más corto que el tejido F"
      },
      "feedback": {
        "correct": "E alcanza el mismo nivel en una cuarta parte del tiempo. Un T1 más corto significa recuperación más rápida.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m11:aula-03:c2": {
      "prompt": "Justo después del pulso de RF, la bobina detecta una señal que se desvanece. ¿Qué debe existir en el tejido para generar esa señal?",
      "options": {
        "option:rtg-2026:m11:aula-03:c2:a": "Magnetización longitudinal totalmente recuperada",
        "option:rtg-2026:m11:aula-03:c2:b": "Magnetización transversal girando en sincronía",
        "option:rtg-2026:m11:aula-03:c2:c": "Núcleos de hidrógeno desplazándose por el tejido",
        "option:rtg-2026:m11:aula-03:c2:d": "Helio líquido en contacto con la región explorada"
      },
      "feedback": {
        "correct": "La magnetización transversal al girar induce tensión en la bobina. La señal desaparece cuando los núcleos dejan de girar juntos.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m11:aula-04:c1": {
      "prompt": "Una consola de práctica muestra una serie espín-eco a 1,5 T con TR de 2000 ms y TE de 80 ms. Según el ejemplo de la lección, ¿cómo debe verse el líquido?",
      "options": {
        "option:rtg-2026:m11:aula-04:c1:a": "Oscuro, porque los tiempos largos resaltan T1",
        "option:rtg-2026:m11:aula-04:c1:b": "Ausente, porque el líquido no tiene núcleos de hidrógeno",
        "option:rtg-2026:m11:aula-04:c1:c": "Brillante, porque los tiempos largos resaltan T2",
        "option:rtg-2026:m11:aula-04:c1:d": "Igual que otros tejidos, porque un TE largo borra contraste"
      },
      "feedback": {
        "correct": "TR y TE largos producen ponderación en T2. Como el líquido tiene T2 largo, conserva señal al leerla y aparece brillante.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m11:aula-04:c2": {
      "prompt": "Un compañero quiere ver más claras las diferencias de T1 entre tejidos. Según la lección, ¿qué cambio en el intervalo entre pulsos de excitación ayuda?",
      "options": {
        "option:rtg-2026:m11:aula-04:c2:a": "Acortar el TR para resaltar diferencias de recuperación",
        "option:rtg-2026:m11:aula-04:c2:b": "Alargar el TR para que todos se recuperen del todo",
        "option:rtg-2026:m11:aula-04:c2:c": "Alargar el TE para que todos los tejidos pierdan señal",
        "option:rtg-2026:m11:aula-04:c2:d": "Poner TR en cero para unir pulso y lectura"
      },
      "feedback": {
        "correct": "Con un TR corto, el tejido de T1 corto se recupera más que el de T1 largo y eso se nota en la señal. En clínica sigue el protocolo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m11:aula-05:c1": {
      "prompt": "En una serie de muñeca, las puntas de los dedos aparecen en el lado opuesto de la imagen, superpuestas al antebrazo. Según esta lección, ¿qué artefacto es?",
      "options": {
        "option:rtg-2026:m11:aula-05:c1:a": "Artefacto fantasma por temblor de la mano",
        "option:rtg-2026:m11:aula-05:c1:b": "Solapamiento por anatomía fuera del campo de visión",
        "option:rtg-2026:m11:aula-05:c1:c": "Distorsión metálica por un anillo olvidado",
        "option:rtg-2026:m11:aula-05:c1:d": "Pérdida de señal por bobina lejos de la muñeca"
      },
      "feedback": {
        "correct": "La anatomía fuera del campo de visión reaparece en el lado opuesto. Ampliar el campo de visión según el protocolo elimina esta marca.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m11:aula-05:c2": {
      "prompt": "Antes de una RM de hombro, el cable de la bobina forma un bucle sobre el pecho del paciente simulado. ¿Por qué debe corregirse antes de adquirir?",
      "options": {
        "option:rtg-2026:m11:aula-05:c2:a": "El bucle del cable causa solapamiento en el campo de visión",
        "option:rtg-2026:m11:aula-05:c2:b": "El peso del cable genera artefacto fantasma por movimiento",
        "option:rtg-2026:m11:aula-05:c2:c": "El bucle contra la piel puede calentarse por la RF",
        "option:rtg-2026:m11:aula-05:c2:d": "El cable enrollado debilita el campo del imán principal"
      },
      "feedback": {
        "correct": "Un bucle de cable sobre el cuerpo forma una vía de calentamiento por RF y puede causar quemaduras. El equipo lo endereza y coloca almohadillas.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m11:aula-06:c1": {
      "prompt": "En una RM de cabeza simulada, identidad y evaluación previa coinciden. Al posicionar, la paciente pregunta si un parche medicado en el hombro \"estorba\". El formulario no menciona parches. ¿Qué haces?",
      "options": {
        "option:rtg-2026:m11:aula-06:c1:a": "Pausar la preparación y avisar al equipo a cargo del estudio",
        "option:rtg-2026:m11:aula-06:c1:b": "Retirar el parche tú mismo y seguir posicionando",
        "option:rtg-2026:m11:aula-06:c1:c": "Decirle que no pasa nada porque el estudio es de cabeza",
        "option:rtg-2026:m11:aula-06:c1:d": "Cubrir el parche con una almohadilla e iniciar la serie"
      },
      "feedback": {
        "correct": "Un parche medicado es información relevante ausente del formulario. El equipo lo evalúa y aplica el protocolo del servicio.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m11:aula-06:c2": {
      "prompt": "En la pantalla de práctica, la serie de columna muestra TR de 2000 ms y TE de 80 ms. El protocolo impreso pide ponderación en T1. ¿Qué indica tu verificación?",
      "options": {
        "option:rtg-2026:m11:aula-06:c2:a": "Coincide porque tiempos largos corresponden a T1",
        "option:rtg-2026:m11:aula-06:c2:b": "Coincide porque un TE de 80 ms es corto, como pide T1",
        "option:rtg-2026:m11:aula-06:c2:c": "No puede saberse porque TR y TE no indican ponderación",
        "option:rtg-2026:m11:aula-06:c2:d": "No coincide porque tiempos largos corresponden a T2"
      },
      "feedback": {
        "correct": "Los tiempos largos corresponden a T2 y el protocolo pide T1. Actúa como ante toda discrepancia: detente, descríbela y pide apoyo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m11:aula-01": {
      "hook": "Completa la frase: cuando una información nueva contradice el cuestionario de seguridad, el paso siguiente es...",
      "guided": {
        "prompt": "Un paciente ya con bata en la Zona II marcó \"no\" en objetos metálicos. Ahora recuerda años de trabajo con metal y dice: \"Una vez me entró una esquirla metálica en el ojo\". ¿Qué sigue?",
        "options": {
          "option:rtg-2026:m11:aula-01:rg:a": "Detenerse allí y contarle al equipo lo que dijo el paciente",
          "option:rtg-2026:m11:aula-01:rg:b": "Seguir porque el formulario firmado es el registro oficial",
          "option:rtg-2026:m11:aula-01:rg:c": "Seguir tras pedirle al paciente que mantenga los ojos cerrados",
          "option:rtg-2026:m11:aula-01:rg:d": "Detenerse solo si el detector de metales suena al pasar"
        },
        "feedback": {
          "correct": "Una posible esquirla metálica en el ojo detiene el recorrido. El equipo decide cómo investigarlo antes del ingreso.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Al final de la jornada la sala de RM está vacía. Un miembro nuevo del equipo de limpieza va a entrar a la Zona IV con una lustradora de pisos. ¿Qué exige la situación?",
        "options": {
          "option:rtg-2026:m11:aula-01:rt:a": "Nada, porque sin estudio el imán no atrae objetos",
          "option:rtg-2026:m11:aula-01:rt:b": "Que entre rápido antes de que vuelva a subir el campo",
          "option:rtg-2026:m11:aula-01:rt:c": "Mantenerlo afuera y llamar al equipo responsable",
          "option:rtg-2026:m11:aula-01:rt:d": "Pedirle que desconecte la lustradora dentro de la sala"
        },
        "feedback": {
          "correct": "La lustradora tiene piezas de hierro y el campo está presente incluso con la sala vacía. El equipo controla todo ingreso a la Zona IV.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m11:aula-02": {
      "hook": "Completa la frase: el imán principal genera el campo constante; el campo que cambia con rapidez proviene de...",
      "guided": {
        "prompt": "En un esquema del equipo, un conjunto de bobinas tiene la etiqueta \"conmuta rápido y varía el campo según la posición\". ¿Cuál es?",
        "options": {
          "option:rtg-2026:m11:aula-02:rg:a": "El imán principal superconductor",
          "option:rtg-2026:m11:aula-02:rg:b": "Las bobinas de gradiente",
          "option:rtg-2026:m11:aula-02:rg:c": "El depósito de helio líquido",
          "option:rtg-2026:m11:aula-02:rg:d": "La bobina de radiofrecuencia"
        },
        "feedback": {
          "correct": "Variar el campo según la posición y conmutar con rapidez señalan directamente a las bobinas de gradiente.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un artículo afirma: \"Durante la RM, todos los átomos del cuerpo se alinean con el imán\". ¿Qué cambio hace precisa la frase?",
        "options": {
          "option:rtg-2026:m11:aula-02:rt:a": "Cambiar \"se alinean\" por \"son atraídos al imán\"",
          "option:rtg-2026:m11:aula-02:rt:b": "Cambiar \"todos los átomos\" por \"todos los electrones\"",
          "option:rtg-2026:m11:aula-02:rt:c": "Cambiar \"con el imán\" por \"con ondas de radio\"",
          "option:rtg-2026:m11:aula-02:rt:d": "Cambiar \"todos los átomos\" por \"un pequeño exceso de núcleos\""
        },
        "feedback": {
          "correct": "Solo un pequeño exceso neto de núcleos de hidrógeno se alinea a favor del campo, creando la magnetización que mide la RM.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m11:aula-03": {
      "hook": "Completa la frase: un tejido que se recupera más rápido tras el pulso tiene un...",
      "guided": {
        "prompt": "En un ejemplo ilustrativo a los 400 ms, el tejido G recuperó 75 % de su magnetización longitudinal y el tejido H recuperó 30 %. ¿Cuál tiene el T1 más corto?",
        "options": {
          "option:rtg-2026:m11:aula-03:rg:a": "El tejido H, porque le falta más por recuperar",
          "option:rtg-2026:m11:aula-03:rg:b": "Ninguno, porque el ejemplo solo muestra T2",
          "option:rtg-2026:m11:aula-03:rg:c": "El tejido G, porque se recuperó más rápido",
          "option:rtg-2026:m11:aula-03:rg:d": "Ambos por igual, porque recibieron el mismo pulso"
        },
        "feedback": {
          "correct": "G recuperó más en el mismo instante. Una recuperación más rápida corresponde a un T1 más corto.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Una guía de estudio indica que un medio de contraste con gadolinio acelera el realineamiento de la magnetización en los tejidos adonde llega. ¿Qué cambia allí?",
        "options": {
          "option:rtg-2026:m11:aula-03:rt:a": "Acorta el T1 en los tejidos donde llega",
          "option:rtg-2026:m11:aula-03:rt:b": "Aumenta la cantidad de núcleos de hidrógeno del tejido",
          "option:rtg-2026:m11:aula-03:rt:c": "Refuerza el campo constante del imán en esa zona",
          "option:rtg-2026:m11:aula-03:rt:d": "Apaga los gradientes mientras circula en la sangre"
        },
        "feedback": {
          "correct": "Realinearse más rápido significa que la magnetización longitudinal tarda menos en recuperarse: el T1 se acorta en esos tejidos.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m11:aula-04": {
      "hook": "Completa la frase: los tiempos cortos resaltan T1; los tiempos largos resaltan...",
      "guided": {
        "prompt": "Una tabla de ejemplo muestra la serie P con TR 500 ms y TE 20 ms, y la serie Q con TR 2000 ms y TE 80 ms. ¿Cuál es la ponderación de cada una en esta lección?",
        "options": {
          "option:rtg-2026:m11:aula-04:rg:a": "P ponderada en T2 y Q en T1",
          "option:rtg-2026:m11:aula-04:rg:b": "Ambas ponderadas en T1",
          "option:rtg-2026:m11:aula-04:rg:c": "Ambas ponderadas en T2",
          "option:rtg-2026:m11:aula-04:rg:d": "P ponderada en T1 y Q en T2"
        },
        "feedback": {
          "correct": "Tiempos cortos dan ponderación en T1 y tiempos largos dan ponderación en T2 en este ejemplo, igual que en la lección.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En un informe de práctica clínica, Duda escribió: \"La serie ponderada en T1 muestra solo el T1 de los tejidos\". ¿Qué ajuste refleja lo enseñado?",
        "options": {
          "option:rtg-2026:m11:aula-04:rt:a": "Cambiar \"solo el T1\" por \"solo el T2\"",
          "option:rtg-2026:m11:aula-04:rt:b": "Cambiar \"solo el T1\" por \"sobre todo diferencias de T1\"",
          "option:rtg-2026:m11:aula-04:rt:c": "Cambiar \"de los tejidos\" por \"del equipo usado\"",
          "option:rtg-2026:m11:aula-04:rt:d": "Dejarla igual porque ya describe bien la ponderación"
        },
        "feedback": {
          "correct": "Toda imagen mezcla aportes. Ponderar hace que uno predomine mientras los demás siguen contribuyendo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m11:aula-05": {
      "hook": "Completa la frase: la bobina receptora capta más señal cuando se ubica más...",
      "guided": {
        "prompt": "El esquema muestra dos opciones para una RM de tobillo: la bobina integrada más lejana o una bobina ajustada al tobillo. ¿Qué esperas con la segunda?",
        "options": {
          "option:rtg-2026:m11:aula-05:rg:a": "Más señal porque queda cerca de la región estudiada",
          "option:rtg-2026:m11:aula-05:rg:b": "Menos señal porque cubre un área más pequeña del cuerpo",
          "option:rtg-2026:m11:aula-05:rg:c": "La misma señal porque solo depende del imán principal",
          "option:rtg-2026:m11:aula-05:rg:d": "Más ruido sonoro porque la bobina queda cerca de gradientes"
        },
        "feedback": {
          "correct": "La bobina recibe mejor la señal a corta distancia. Una bobina ajustada capta más señal y da una imagen menos granulada.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En una RM de cabeza simulada, la serie muestra vacío de señal y distorsión cerca de la boca. La historia clínica registra aparato de ortodoncia fijo, ya evaluado por el equipo. ¿Cómo interpretas la marca?",
        "options": {
          "option:rtg-2026:m11:aula-05:rt:a": "Como solapamiento porque la boca queda fuera del campo",
          "option:rtg-2026:m11:aula-05:rt:b": "Como movimiento porque el paciente respiraba al adquirir",
          "option:rtg-2026:m11:aula-05:rt:c": "Como fallo de bobina por quedar lejos de la boca",
          "option:rtg-2026:m11:aula-05:rt:d": "Como artefacto metálico coherente con la historia clínica"
        },
        "feedback": {
          "correct": "El metal altera el campo local y genera vacío de señal con distorsión. Aquí coincide con un elemento conocido ya evaluado por el equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m11:aula-06": {
      "hook": "Completa la frase: cuando un paso no coincide o tienes dudas, te detienes, describes lo observado y...",
      "guided": {
        "prompt": "Durante la verificación de un estudio simulado, dudas si la protección auditiva ofrecida a la paciente es el modelo usado en el servicio. ¿Qué debes hacer?",
        "options": {
          "option:rtg-2026:m11:aula-06:rg:a": "Seguir adelante porque una duda menor no justifica retrasos",
          "option:rtg-2026:m11:aula-06:rg:b": "Cambiarla por otra protección que encuentres en un cajón",
          "option:rtg-2026:m11:aula-06:rg:c": "Detenerte, explicar tu duda y pedir apoyo al equipo",
          "option:rtg-2026:m11:aula-06:rg:d": "Preguntar a la paciente si la protección le parece adecuada"
        },
        "feedback": {
          "correct": "La protección auditiva es parte del posicionamiento. Expresar la duda permite que quien conoce el material la verifique.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En una simulación, un técnico de mantenimiento llega a la puerta de la Zona IV con una caja de herramientas y dice estar \"acostumbrado a trabajar cerca de imanes\". No hay paciente en la sala. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m11:aula-06:rt:a": "Dejarlo pasar porque no hay paciente en la sala",
          "option:rtg-2026:m11:aula-06:rt:b": "Detener el ingreso y llamar al equipo responsable",
          "option:rtg-2026:m11:aula-06:rt:c": "Pedirle que deje afuera solo las herramientas pesadas",
          "option:rtg-2026:m11:aula-06:rt:d": "Confiar en su experiencia y vigilar desde lejos"
        },
        "feedback": {
          "correct": "La evaluación previa aplica a toda persona y objeto. El equipo verifica que las herramientas sean aptas antes de cualquier ingreso.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
