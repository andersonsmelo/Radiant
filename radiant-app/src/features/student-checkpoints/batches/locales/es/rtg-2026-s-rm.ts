// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_S_RM_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:s-rm",
  "unitId": "unit:rtg-2026:s-rm",
  "contentVersion": "rtg-2026-s-rm-v1",
  "locale": "es",
  "materialSha256": "4f39916003d98f742634e839e8af1f10ade637459bc96c0d5ef5b3988ad090bc",
  "presentation": {
    "title": "Profundización en resonancia magnética",
    "description": "Profundiza en física, equipo, seguridad, secuencias, parámetros, posicionamiento y artefactos de RM en simulación supervisada. No acredita operación real ni autoriza implantes.",
    "unitTitle": "Profundización en resonancia magnética",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Profundización en resonancia magnética."
    }
  },
  "activities": {
    "activity:rtg-2026:s-rm:aula-01": {
      "step:rtg-2026:s-rm:aula-01:abertura": {
        "kind": "presentation",
        "title": "Física de RM: frecuencia y desfase",
        "body": "Hoy aprenderás a explicar por qué un pulso de RF necesita la frecuencia correcta y por qué T2* es menor que T2.",
        "dialogue": {
          "setting": "Aula de física, sin contacto con el equipo",
          "lines": [
            {
              "text": "Sé que el pulso de RF inclina la magnetización. Pero ¿por qué no funciona con cualquier frecuencia?"
            },
            {
              "text": "En el turno, el equipo de 1,5 T y el de 3 T no usan la misma RF. Eso no es un capricho de fabricante."
            },
            {
              "text": "Partamos de lo que ya viste sobre T1 y T2. La nueva pregunta es: ¿qué hace que la señal caiga más rápido de lo que T2 predice?"
            },
            {
              "text": "Y aquí va mi pregunta: si el campo magnético cambia un poco de un punto a otro, ¿qué cambia junto con él?"
            }
          ]
        }
      },
      "step:rtg-2026:s-rm:aula-01:conceito": {
        "kind": "presentation",
        "title": "Resonancia es acertar la frecuencia",
        "body": "Los protones precesan alrededor del campo magnético a una frecuencia proporcional a su intensidad, la frecuencia de Larmor: 42,6 MHz por tesla, unos 64 MHz a 1,5 T. Solo a esa frecuencia absorben energía del pulso de RF. El ángulo de inclinación depende de la amplitud y la duración del pulso; 90° lleva toda la magnetización al plano transversal. T1 mide la recuperación longitudinal, hasta 63 % del equilibrio. T2 mide el decaimiento transversal irreversible, hasta 37 %, por interacciones entre núcleos. T2* suma el desfase por campo no uniforme, así que es menor que T2. Ese desfase extra puede revertirse.",
        "keyPoints": [
          "Frecuencia de Larmor: proporcional a la intensidad del campo magnético.",
          "Ángulo de inclinación: definido por la amplitud y la duración del pulso de RF.",
          "T2* es menor que T2 porque suma la falta de uniformidad del campo magnético."
        ]
      },
      "interaction:rtg-2026:s-rm:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la unidad de fundamentos de RM viste de dónde viene la señal que capta la bobina receptora. ¿Qué la produce?",
        "help": "Piensa en qué necesita girar para inducir voltaje en una bobina.",
        "feedback": {
          "correct": "La parte inclinada gira en el plano transversal y genera el campo oscilante que la bobina receptora detecta como señal.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la unidad de fundamentos de RM viste de dónde viene la señal que capta la bobina receptora. ¿Qué la produce?",
        "options": {
          "option:rtg-2026:s-rm:aula-01:i1:a": {
            "label": "Magnetización longitudinal quieta a lo largo del campo",
            "explanation": "La parte longitudinal permanece alineada con el campo y no es lo que la bobina capta como señal. Repasa qué ocurre tras inclinarla."
          },
          "option:rtg-2026:s-rm:aula-01:i1:b": {
            "label": "Magnetización transversal girando cerca de la bobina",
            "explanation": "La parte inclinada gira en el plano transversal y genera el campo oscilante que la bobina receptora detecta como señal."
          },
          "option:rtg-2026:s-rm:aula-01:i1:c": {
            "label": "Ruido de las bobinas de gradiente al encender y apagar",
            "explanation": "Ese ruido es sonido acústico generado por las bobinas de gradiente, no la señal de la imagen. Revisa qué detecta la bobina."
          },
          "option:rtg-2026:s-rm:aula-01:i1:d": {
            "label": "Calor que la energía de RF deposita en los tejidos",
            "explanation": "El calor es un efecto de la RF que debe controlarse por seguridad, no el origen de la señal. Repasa el papel de la inclinación."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Al comparar un equipo de 3 T con uno de 1,5 T, ¿qué predices para la frecuencia de Larmor de los protones?",
        "help": "Usa la constante de la lección: ¿cuántos MHz añade cada tesla?",
        "feedback": {
          "correct": "La frecuencia es proporcional al campo: 42,6 MHz por tesla multiplicado por 3 T da unos 128 MHz, el doble que a 1,5 T.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Al comparar un equipo de 3 T con uno de 1,5 T, ¿qué predices para la frecuencia de Larmor de los protones?",
        "options": {
          "option:rtg-2026:s-rm:aula-01:i2:a": {
            "label": "Se mantiene igual, en unos 64 MHz",
            "explanation": "Ese valor corresponde a 1,5 T. La frecuencia sigue la intensidad del campo, así que no puede quedar igual en otro campo."
          },
          "option:rtg-2026:s-rm:aula-01:i2:b": {
            "label": "Cae a la mitad, a unos 32 MHz",
            "explanation": "Aquí se invirtió la relación. Un campo más intenso da una frecuencia mayor; revisa el sentido de la proporción."
          },
          "option:rtg-2026:s-rm:aula-01:i2:c": {
            "label": "Sube un poco, a unos 66 MHz",
            "explanation": "La proporción es directa, así que duplicar el campo produce más que un pequeño aumento. Rehace el cálculo con 42,6 MHz por tesla."
          },
          "option:rtg-2026:s-rm:aula-01:i2:d": {
            "label": "Se duplica, a unos 128 MHz",
            "explanation": "La frecuencia es proporcional al campo: 42,6 MHz por tesla multiplicado por 3 T da unos 128 MHz, el doble que a 1,5 T."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada magnitud con lo que la caracteriza, según lo enseñado en esta lección.",
        "help": "Separa lo que ocurre durante el pulso de lo que ocurre después de él.",
        "feedback": {
          "correct": "Cada magnitud responde a una pregunta distinta: qué frecuencia, cuánto se inclina, cómo se recupera y cómo cae realmente la señal.",
          "incorrect": "Al menos una magnitud quedó fuera de lugar. Separa lo que ocurre durante el pulso de RF de lo que sucede después."
        },
        "prompt": "Asocia cada magnitud con lo que la caracteriza, según lo enseñado en esta lección.",
        "pairs": {
          "pair:rtg-2026:s-rm:aula-01:i3:1": {
            "left": "Frecuencia de Larmor",
            "right": "Proporcional al campo: 42,6 MHz por tesla"
          },
          "pair:rtg-2026:s-rm:aula-01:i3:2": {
            "left": "Ángulo de inclinación",
            "right": "Depende de la amplitud y la duración del pulso de RF"
          },
          "pair:rtg-2026:s-rm:aula-01:i3:3": {
            "left": "T1",
            "right": "Recuperación de la magnetización longitudinal"
          },
          "pair:rtg-2026:s-rm:aula-01:i3:4": {
            "left": "T2*",
            "right": "Decaimiento transversal que incluye campo no uniforme"
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué explicación coincide con lo enseñado en esta lección?",
        "help": "Compara la frecuencia del pulso con la de los protones en ese campo.",
        "feedback": {
          "correct": "La resonancia exige la frecuencia correcta. Sin ella, la energía del pulso no se absorbe y la magnetización no se inclina.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué explicación coincide con lo enseñado en esta lección?",
        "context": "En la mesa de física, Duda usa un simulador didáctico. Aplica un pulso de RF a una frecuencia muy lejana a la frecuencia de Larmor del modelo, y la magnetización apenas se mueve. Ella cree que el programa se trabó.",
        "options": {
          "option:rtg-2026:s-rm:aula-01:i4:a": {
            "label": "Fuera de la frecuencia de Larmor, los protones no absorben energía",
            "explanation": "La resonancia exige la frecuencia correcta. Sin ella, la energía del pulso no se absorbe y la magnetización no se inclina."
          },
          "option:rtg-2026:s-rm:aula-01:i4:b": {
            "label": "El simulador cambió T2 por T2* y borró el ángulo de inclinación",
            "explanation": "T2 y T2* describen el decaimiento después de inclinar, y aquí ni hubo inclinación. Repasa qué necesita el pulso para actuar."
          },
          "option:rtg-2026:s-rm:aula-01:i4:c": {
            "label": "El T1 del modelo era muy corto y anuló todo el pulso de RF",
            "explanation": "T1 mide la recuperación tras el pulso y no anula el pulso mismo. Revisa qué gobierna la absorción de energía."
          },
          "option:rtg-2026:s-rm:aula-01:i4:d": {
            "label": "El campo principal se apaga cuando la frecuencia es incorrecta",
            "explanation": "El campo principal es constante y no depende de la frecuencia del pulso. Lo que falló aquí fue sintonizar el pulso."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En un esquema, un gradiente hace el campo magnético algo más intenso en el lado derecho del paciente que en el izquierdo. ¿Qué pasa con los protones?",
        "help": "La proporción de esta lección se cumple en cada punto del campo.",
        "feedback": {
          "correct": "La frecuencia sigue la intensidad del campo. Eso convierte la posición en diferencia de frecuencia, y así el gradiente localiza la señal.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En un esquema, un gradiente hace el campo magnético algo más intenso en el lado derecho del paciente que en el izquierdo. ¿Qué pasa con los protones?",
        "options": {
          "option:rtg-2026:s-rm:aula-01:i5:a": {
            "label": "Los del lado derecho del paciente precesan más despacio",
            "explanation": "Esta opción invierte la relación. Un campo más intenso da una frecuencia mayor; repasa el sentido de la proporción."
          },
          "option:rtg-2026:s-rm:aula-01:i5:b": {
            "label": "Los del lado derecho del paciente precesan más rápido",
            "explanation": "La frecuencia sigue la intensidad del campo. Eso convierte la posición en diferencia de frecuencia, y así el gradiente localiza la señal."
          },
          "option:rtg-2026:s-rm:aula-01:i5:c": {
            "label": "Todos siguen a la misma frecuencia, pues el gradiente es débil",
            "explanation": "Incluso una pequeña diferencia de campo cambia la frecuencia con la posición. Así ayuda un gradiente a localizar la señal."
          },
          "option:rtg-2026:s-rm:aula-01:i5:d": {
            "label": "El T1 del lado izquierdo del paciente deja de existir",
            "explanation": "Un gradiente no borra T1, que es una propiedad de recuperación del tejido. Revisa qué modifica el gradiente."
          }
        }
      },
      "step:rtg-2026:s-rm:aula-01:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Relacionas intensidad de campo y frecuencia, indicas de qué depende el ángulo de inclinación y distingues T1, T2 y T2*. Eso prepara la siguiente lección sobre los campos del equipo y la precaución de cada uno.",
        "dialogue": {
          "lines": [
            {
              "text": "La frecuencia sigue al campo. Guarda esa frase: volverá durante toda la unidad."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-rm:aula-02": {
      "step:rtg-2026:s-rm:aula-02:abertura": {
        "kind": "presentation",
        "title": "Equipo, campos y helio",
        "body": "Hoy aprenderás a relacionar cada campo del equipo con su riesgo y a describir qué es un quench.",
        "dialogue": {
          "setting": "Laboratorio didáctico con maqueta a escala del equipo",
          "lines": [
            {
              "text": "Esta maqueta se abre en capas. Cada capa crea un campo distinto. ¿Qué precaución exige cada uno?"
            },
            {
              "text": "¿Y ese tubo que sale del equipo hacia el exterior del edificio? Parece una tubería común."
            },
            {
              "text": "Nada de tubería común: es el conducto de evacuación del helio. Ojalá nunca haga falta, pero sé el plan de emergencia de memoria."
            },
            {
              "text": "Hoy nos quedamos en la maqueta, sin sala de imagen. Antes de cualquier entrada simulada, debes saber qué hay detrás de la pared."
            }
          ]
        }
      },
      "step:rtg-2026:s-rm:aula-02:conceito": {
        "kind": "presentation",
        "title": "Tres campos, tres precauciones",
        "body": "De afuera hacia adentro: imán principal, gradientes y transmisión de RF. El campo principal atrae objetos magnéticos. Los gradientes generan ruido intenso y pueden causar estimulación nerviosa periférica. La RF puede calentar tejidos. En un imán superconductor, un quench hace caer el campo y evacua el helio por un conducto de evacuación al exterior. Si el gas escapa a la sala, sube la presión y desplaza el oxígeno; las salas tienen alivio de presión y extracción de emergencia. Todos salen y vuelven solo con autorización del equipo. Activar el botón de quench no es tarea estudiantil. Si la puerta queda abierta, una barrera de advertencia bloquea la entrada.",
        "keyPoints": [
          "Campo principal: atracción. Gradientes: ruido y estimulación nerviosa periférica. RF: calentamiento.",
          "Helio en la sala: salir, seguir el plan del servicio y volver solo cuando el equipo lo autorice.",
          "La puerta de la sala del imán permanece cerrada y, sin vigilancia, preferiblemente con llave, pero debe abrir desde adentro."
        ]
      },
      "interaction:rtg-2026:s-rm:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la unidad de fundamentos de RM, ¿qué componente localiza la señal y produce los golpes fuertes durante la serie?",
        "help": "Busca el componente que cambia rápido durante la serie.",
        "feedback": {
          "correct": "Las bobinas de gradiente varían el campo según la posición para localizar la señal, y su conmutación rápida genera los golpes.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la unidad de fundamentos de RM, ¿qué componente localiza la señal y produce los golpes fuertes durante la serie?",
        "options": {
          "option:rtg-2026:s-rm:aula-02:i1:a": {
            "label": "El imán principal, con su intenso campo estático",
            "explanation": "El campo del imán principal es constante: no produce los golpes ni localiza la señal. Repasa qué conmuta rápido."
          },
          "option:rtg-2026:s-rm:aula-02:i1:b": {
            "label": "La bobina receptora, colocada junto a la región",
            "explanation": "Esa bobina capta la señal, pero no la localiza ni produce los golpes. Revisa las demás bobinas."
          },
          "option:rtg-2026:s-rm:aula-02:i1:c": {
            "label": "Las bobinas de gradiente, al encender y apagar rápido",
            "explanation": "Las bobinas de gradiente varían el campo según la posición para localizar la señal, y su conmutación rápida genera los golpes."
          },
          "option:rtg-2026:s-rm:aula-02:i1:d": {
            "label": "El helio líquido que circula dentro del imán",
            "explanation": "El helio líquido enfría el imán superconductor; no es la fuente de los golpes durante una serie. Repasa el papel de cada parte."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada parte del sistema con el efecto que puede causar, según esta lección.",
        "help": "Pregúntate de cada parte: ¿es constante, cambia rápido o entrega energía de RF?",
        "feedback": {
          "correct": "Cada parte aporta su propio riesgo. Conocer su origen explica por qué las barreras de RM difieren entre sí.",
          "incorrect": "Al menos un efecto quedó en la parte incorrecta. Recuerda: lo constante atrae, lo que cambia rápido hace ruido y la RF calienta."
        },
        "prompt": "Asocia cada parte del sistema con el efecto que puede causar, según esta lección.",
        "pairs": {
          "pair:rtg-2026:s-rm:aula-02:i2:1": {
            "left": "Campo magnético principal constante",
            "right": "Atrae objetos magnéticos con efecto proyectil"
          },
          "pair:rtg-2026:s-rm:aula-02:i2:2": {
            "left": "Gradientes en cambio rápido",
            "right": "Ruido intenso y estimulación nerviosa periférica"
          },
          "pair:rtg-2026:s-rm:aula-02:i2:3": {
            "left": "Pulso de RF",
            "right": "Calentamiento corporal y quemaduras térmicas"
          },
          "pair:rtg-2026:s-rm:aula-02:i2:4": {
            "left": "Helio fugado a la sala fuera del conducto",
            "right": "Desplaza el oxígeno del aire de la sala"
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena el imán y las bobinas desde la capa más externa hasta la más cercana al paciente, según esta lección.",
        "help": "Imagina abrir la maqueta capa por capa, empezando desde la carcasa exterior.",
        "feedback": {
          "correct": "Las bobinas de gradiente están dentro del imán, y la bobina transmisora dentro de los gradientes. La bobina receptora va lo más cerca posible.",
          "incorrect": "Al menos una capa quedó fuera de orden. Imagina la maqueta: la carcasa mayor envuelve al resto y la que capta señal va junto al paciente."
        },
        "prompt": "Ordena el imán y las bobinas desde la capa más externa hasta la más cercana al paciente, según esta lección.",
        "items": {
          "item:rtg-2026:s-rm:aula-02:i3:3": "Bobina transmisora de RF",
          "item:rtg-2026:s-rm:aula-02:i3:1": "Imán principal",
          "item:rtg-2026:s-rm:aula-02:i3:4": "Bobina receptora junto a la anatomía",
          "item:rtg-2026:s-rm:aula-02:i3:2": "Bobinas de gradiente"
        }
      },
      "interaction:rtg-2026:s-rm:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cuál es tu acción en el simulacro?",
        "help": "Piensa en quién dirige el plan de emergencia.",
        "feedback": {
          "correct": "Quedarte fuera te protege del aire sin oxígeno. El equipo dirige la respuesta y autoriza el reingreso según el plan.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cuál es tu acción en el simulacro?",
        "context": "En un simulacro de emergencia, el guion describe helio fugado a la sala del imán y el monitor de oxígeno en alarma. La profesional de imagen a cargo indica salir para seguir el plan del servicio. Estás justo afuera de la puerta y no queda nadie adentro.",
        "options": {
          "option:rtg-2026:s-rm:aula-02:i4:a": {
            "label": "Entrar un instante para apagar la ventilación de la sala",
            "explanation": "Entrar te expone a aire con poco oxígeno, y tocar la ventilación no es tu decisión. Repasa lo que indica el plan."
          },
          "option:rtg-2026:s-rm:aula-02:i4:b": {
            "label": "Pulsar el botón de quench de la sala por tu cuenta",
            "explanation": "Activar el quench no es una decisión estudiantil: sigue el plan del servicio y pide guía al equipo. Revisa quién dirige."
          },
          "option:rtg-2026:s-rm:aula-02:i4:c": {
            "label": "Volver adentro en cuanto calle la alarma, solo para mirar",
            "explanation": "Una alarma en silencio no autoriza a reingresar. Solo el equipo autoriza el regreso según el plan; repasa ese punto."
          },
          "option:rtg-2026:s-rm:aula-02:i4:d": {
            "label": "Seguir al equipo y quedarte fuera hasta que autoricen volver",
            "explanation": "Quedarte fuera te protege del aire sin oxígeno. El equipo dirige la respuesta y autoriza el reingreso según el plan."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces con esta observación?",
        "help": "Recuerda cómo debe controlarse el acceso a la puerta de la sala del imán.",
        "feedback": {
          "correct": "Una puerta abierta sin vigilancia ni barrera es un fallo de control de acceso. Describir lo que viste al supervisor es tu papel.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces con esta observación?",
        "context": "En una visita técnica a un servicio, ves que la puerta de la sala del imán está abierta, sin nadie vigilando la entrada y sin barrera de advertencia, mientras pasan personas por el pasillo. Tu supervisor de visita conversa cerca con el personal.",
        "options": {
          "option:rtg-2026:s-rm:aula-02:i5:a": {
            "label": "Lo consideras normal, pues la puerta está abierta un instante",
            "explanation": "Una puerta abierta sin vigilancia deja entrar objetos magnéticos. Repasa cómo se controla el acceso a la sala del imán."
          },
          "option:rtg-2026:s-rm:aula-02:i5:b": {
            "label": "Describes lo que viste a quien supervisa la visita",
            "explanation": "Una puerta abierta sin vigilancia ni barrera es un fallo de control de acceso. Describir lo que viste al supervisor es tu papel."
          },
          "option:rtg-2026:s-rm:aula-02:i5:c": {
            "label": "Lo ignoras, porque las puertas no son asunto de seguridad",
            "explanation": "La entrada de la sala del imán es el punto más crítico del control de acceso. Revisa qué se exige en esa puerta."
          },
          "option:rtg-2026:s-rm:aula-02:i5:d": {
            "label": "Asumes tú solo la vigilancia de la entrada",
            "explanation": "Controlar el acceso corresponde al personal del servicio, no a un estudiante de visita. Tu papel es describirlo al supervisor."
          }
        }
      },
      "step:rtg-2026:s-rm:aula-02:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Ordenas las capas del equipo, vinculas cada campo con su riesgo y describes un quench y el peligro del helio en la sala. Si se activa el plan de emergencia, sigues al equipo. Ellos toman las decisiones.",
        "dialogue": {
          "lines": [
            {
              "text": "El plan de emergencia se lee antes, con calma. Cuando llega el momento, solo se sigue."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-rm:aula-03": {
      "step:rtg-2026:s-rm:aula-03:abertura": {
        "kind": "presentation",
        "title": "Riesgos, evaluación previa y barreras",
        "body": "Hoy aprenderás a identificar los límites de cada barrera de seguridad en RM y a escalar toda duda al equipo.",
        "dialogue": {
          "setting": "Zona II del servicio de RM (simulación)",
          "lines": [
            {
              "text": "Pasé por el detector y no sonó. Entonces está todo bien, ¿verdad?",
              "name": "Sra. Celia"
            },
            {
              "text": "Yo iba a decir que sí. Si el detector quedó en silencio, ¿qué más falta?"
            },
            {
              "text": "El detector ayuda mucho, pero no puede conversar con el paciente ni leer la historia clínica de nadie."
            },
            {
              "text": "Antes de pensar en entrar: ¿qué atrapa cada barrera y qué puede pasar sin que lo note?"
            }
          ]
        }
      },
      "step:rtg-2026:s-rm:aula-03:conceito": {
        "kind": "presentation",
        "title": "Toda barrera tiene límites",
        "body": "Efecto proyectil, quemaduras, ruido y fallo de dispositivos comparten entorno, y ninguna barrera basta sola. La Zona II cubre la historia clínica y preguntas de seguridad. La señalización en la puerta advierte riesgos. La sala del imán sin vigilancia queda con llave. La detección vigila el acceso a Zona III y Zona IV, pero un detector ferromagnético puede no detectar plata, cobre ni fibra de carbono. Todo dispositivo de estado desconocido cuenta como \"MR Unsafe\"; el equipo lo evalúa. Ante duda: detente, mantén fuera a la persona, describe, llama al equipo y espera. El personal embarazado queda fuera de Zona IV durante la serie.",
        "keyPoints": [
          "Un detector en silencio no demuestra seguridad.",
          "El ruido es intenso y la protección debe bajarlo por debajo de 99 dB(A): ofrece protección auditiva al paciente y a quien permanezca en la sala.",
          "Esta unidad es simulación: no acredita operación real ni autoriza implantes."
        ]
      },
      "interaction:rtg-2026:s-rm:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la unidad de fundamentos aprendiste cómo tratar un dispositivo sin etiqueta de seguridad. ¿Cómo se trata?",
        "help": "Piensa en lo que todavía no se sabe sobre ese dispositivo.",
        "feedback": {
          "correct": "El estado desconocido se trata como \"MR Unsafe\". La evaluación corresponde al equipo responsable.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la unidad de fundamentos aprendiste cómo tratar un dispositivo sin etiqueta de seguridad. ¿Cómo se trata?",
        "options": {
          "option:rtg-2026:s-rm:aula-03:i1:a": {
            "label": "Como seguro, si es pequeño y liviano",
            "explanation": "El tamaño no define la seguridad en un campo magnético. Sin etiqueta rige una regla estricta; repasa la categoría presunta."
          },
          "option:rtg-2026:s-rm:aula-03:i1:b": {
            "label": "Como condicional, dentro de cualquier equipo de RM",
            "explanation": "Condicional exige condiciones específicas y conocidas. Sin etiqueta no hay condiciones que comprobar."
          },
          "option:rtg-2026:s-rm:aula-03:i1:c": {
            "label": "Como seguro, si el detector no suena",
            "explanation": "El detector tiene límites y no identifica un dispositivo. Revisa qué debe presumirse cuando falta la etiqueta."
          },
          "option:rtg-2026:s-rm:aula-03:i1:d": {
            "label": "Como inseguro, hasta que el equipo lo evalúe",
            "explanation": "El estado desconocido se trata como \"MR Unsafe\". La evaluación corresponde al equipo responsable."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada barrera con lo que hace o con su límite, según esta lección.",
        "help": "Pregúntate de cada barrera: ¿entrevista, advierte, cierra o detecta?",
        "feedback": {
          "correct": "Cada barrera cubre parte del riesgo. Juntas reducen brechas, pero ninguna reemplaza la evaluación del equipo.",
          "incorrect": "Al menos una barrera recibió el papel de otra. Separa qué pregunta, qué advierte, qué cierra y qué detecta metal."
        },
        "prompt": "Asocia cada barrera con lo que hace o con su límite, según esta lección.",
        "pairs": {
          "pair:rtg-2026:s-rm:aula-03:i2:1": {
            "left": "Detector ferromagnético",
            "right": "Ayuda, pero puede no detectar plata, cobre ni fibra de carbono"
          },
          "pair:rtg-2026:s-rm:aula-03:i2:2": {
            "left": "Evaluación previa en Zona II",
            "right": "Recoge la historia clínica y plantea preguntas de seguridad"
          },
          "pair:rtg-2026:s-rm:aula-03:i2:3": {
            "left": "Señalización en la puerta",
            "right": "Advierte riesgos y prohíbe entrar con implantes"
          },
          "pair:rtg-2026:s-rm:aula-03:i2:4": {
            "left": "Puerta de la sala del imán",
            "right": "Permanece con llave siempre que no esté vigilada"
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Surge una duda de seguridad durante la evaluación previa. Ordena tu respuesta según esta lección.",
        "help": "¿Qué debe quedar garantizado antes siquiera de explicar la situación?",
        "feedback": {
          "correct": "Detenerte y mantener fuera a la persona van antes que cualquier explicación. Luego la información completa llega a quien puede evaluar.",
          "incorrect": "Al menos un paso se adelantó. Primero la persona queda fuera de peligro; solo después vienen describir y llamar al equipo."
        },
        "prompt": "Surge una duda de seguridad durante la evaluación previa. Ordena tu respuesta según esta lección.",
        "items": {
          "item:rtg-2026:s-rm:aula-03:i3:3": "Describir lo que oíste o viste, sin interpretar",
          "item:rtg-2026:s-rm:aula-03:i3:2": "Mantener a la persona fuera de Zona III y Zona IV",
          "item:rtg-2026:s-rm:aula-03:i3:1": "Detener lo que estás haciendo",
          "item:rtg-2026:s-rm:aula-03:i3:5": "Esperar la respuesta del equipo",
          "item:rtg-2026:s-rm:aula-03:i3:4": "Llamar al equipo responsable"
        }
      },
      "interaction:rtg-2026:s-rm:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cuál es tu acción en este momento?",
        "help": "\"MR Conditional\" enumera condiciones específicas. ¿Quién las verifica?",
        "feedback": {
          "correct": "El paciente permanece fuera, y el equipo recibe la tarjeta y sus palabras exactas. Evaluar el implante es tarea suya, no tuya.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cuál es tu acción en este momento?",
        "context": "En Zona II, el Sr. Nelson entrega una tarjeta de implante con etiqueta \"MR Conditional\" y dice: \"Me hice una RM con esto el año pasado y no pasó nada\". Duda lee la tarjeta a tu lado y cree que las condiciones coinciden con el equipo. El equipo responsable está en la sala contigua.",
        "options": {
          "option:rtg-2026:s-rm:aula-03:i4:a": {
            "label": "Revisar la tarjeta con Duda y pasar al Sr. Nelson a Zona III",
            "explanation": "Comprobar condiciones y autorizar un implante no corresponde a estudiantes, ni en pareja. Repasa quién hace esa evaluación."
          },
          "option:rtg-2026:s-rm:aula-03:i4:b": {
            "label": "Mantenerlo fuera y llevar la tarjeta y su frase al equipo",
            "explanation": "El paciente permanece fuera, y el equipo recibe la tarjeta y sus palabras exactas. Evaluar el implante es tarea suya, no tuya."
          },
          "option:rtg-2026:s-rm:aula-03:i4:c": {
            "label": "Aceptar el examen del año pasado como prueba y seguir",
            "explanation": "Un examen previo no prueba seguridad hoy: el equipo y las condiciones pueden ser otros. Revisa la regla."
          },
          "option:rtg-2026:s-rm:aula-03:i4:d": {
            "label": "Pedirle que firme el formulario, anotar la tarjeta y seguir",
            "explanation": "Firmar y anotar no evalúan el implante, y el paciente seguiría hacia la sala. Repasa tu primer paso."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué exige de ti esta discrepancia?",
        "help": "¿Qué ocurre con el flujo cuando dos respuestas no coinciden?",
        "feedback": {
          "correct": "Un posible implante y respuestas contradictorias detienen el flujo. El equipo recibe ambos relatos sin que tú elijas uno.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué exige de ti esta discrepancia?",
        "context": "Un niño de 8 años respondió \"no\" a cada pregunta de la evaluación previa en Zona II. Al llegar su madre y repetirse las preguntas, cuenta que su hijo \"tiene una plaquita en el brazo por una cirugía\". El niño no lo recuerda y dice tener prisa por terminar.",
        "options": {
          "option:rtg-2026:s-rm:aula-03:i5:a": {
            "label": "Seguir la respuesta del niño, pues él se hace el examen",
            "explanation": "El dato de la madre puede ser justo la información de seguridad que faltaba. Una discrepancia no se resuelve eligiendo una versión."
          },
          "option:rtg-2026:s-rm:aula-03:i5:b": {
            "label": "Seguir lo que dice la madre y continuar con el brazo cubierto",
            "explanation": "Cubrir el brazo no cambia cómo afecta el campo magnético al metal. Revisa qué hacer ante un posible implante."
          },
          "option:rtg-2026:s-rm:aula-03:i5:c": {
            "label": "Dejar que el detector decida y hablar luego con el equipo",
            "explanation": "Un detector no reemplaza la evaluación del equipo y tiene límites. Repasa el orden: el equipo va antes de cruzar puertas."
          },
          "option:rtg-2026:s-rm:aula-03:i5:d": {
            "label": "Mantener fuera al niño e informar ambas respuestas al equipo",
            "explanation": "Un posible implante y respuestas contradictorias detienen el flujo. El equipo recibe ambos relatos sin que tú elijas uno."
          }
        }
      },
      "step:rtg-2026:s-rm:aula-03:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Indicas qué cubre cada barrera y qué puede dejar pasar. Ante cualquier duda, te detienes, mantienes fuera a la persona, describes y llamas al equipo. Esta unidad es simulación: no acredita operación real ni autoriza implantes.",
        "dialogue": {
          "lines": [
            {
              "text": "Tu tarea ante la duda es hacernos llegar los datos completos. Evaluarlos corresponde al equipo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-rm:aula-04": {
      "step:rtg-2026:s-rm:aula-04:abertura": {
        "kind": "presentation",
        "title": "Formación de imagen y secuencias",
        "body": "Hoy aprenderás a ordenar los pasos de formación de imagen y a distinguir familias de secuencias por lo que ocurre en ellas.",
        "dialogue": {
          "setting": "Estación de estudio con series descritas en texto",
          "lines": [
            {
              "text": "Sé que los gradientes localizan la señal. Pero ¿cómo se convierte un montón de ecos en una imagen?"
            },
            {
              "text": "En la consola, los nombres de las secuencias parecen no tener relación. Aun así, casi todas pertenecen a las mismas familias."
            },
            {
              "text": "Vamos paso a paso: ¿cómo recibe dirección cada eco y qué cambia de una familia de secuencias a otra?"
            },
            {
              "text": "Y mi pregunta es: ¿qué cambia cuando no hay pulso de 180°?"
            }
          ]
        }
      },
      "step:rtg-2026:s-rm:aula-04:conceito": {
        "kind": "presentation",
        "title": "Del eco a la imagen",
        "body": "Un gradiente de selección de corte activo durante la RF elige el corte. Luego, la codificación de fase cambia en cada repetición y sus pasos fijan los píxeles en esa dirección. La codificación de frecuencia actúa durante la lectura del eco. Los datos llenan el espacio k: el centro gobierna el contraste y los bordes, el detalle fino. La transformada de Fourier forma la imagen. En espín-eco, pulsos de 90° y 180° revierten el desfase por campo no uniforme. En espín-eco rápido, varios pulsos de 180° generan un tren de ecos que llena varias líneas. En eco de gradiente, sin 180°, la señal es sensible a T2* y al metal.",
        "keyPoints": [
          "Corte, fase, frecuencia, espacio k, transformada: ese es el orden de adquisición.",
          "La secuencia FLAIR se parece a T2, con tiempos muy largos y líquido cefalorraquídeo (LCR) oscuro.",
          "Elegir la secuencia corresponde al protocolo del servicio, no al estudiante."
        ]
      },
      "interaction:rtg-2026:s-rm:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la primera lección de esta unidad viste qué parte del decaimiento de señal puede revertirse. ¿Cuál es?",
        "help": "Vuelve a la diferencia entre T2 y T2*.",
        "feedback": {
          "correct": "Ese desfase puede revertirse, y es justo aquello sobre lo que actúa el pulso de 180° que verás hoy.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la primera lección de esta unidad viste qué parte del decaimiento de señal puede revertirse. ¿Cuál es?",
        "options": {
          "option:rtg-2026:s-rm:aula-04:i1:a": {
            "label": "El decaimiento por interacciones entre núcleos cercanos",
            "explanation": "Esa es la parte de T2, que es aleatoria e irreversible. Repasa qué suma T2* sobre T2."
          },
          "option:rtg-2026:s-rm:aula-04:i1:b": {
            "label": "La recuperación longitudinal propia del tejido",
            "explanation": "La recuperación es T1, no una pérdida transversal que se revierta. Revisa la diferencia."
          },
          "option:rtg-2026:s-rm:aula-04:i1:c": {
            "label": "El desfase causado por un campo magnético no uniforme",
            "explanation": "Ese desfase puede revertirse, y es justo aquello sobre lo que actúa el pulso de 180° que verás hoy."
          },
          "option:rtg-2026:s-rm:aula-04:i1:d": {
            "label": "La creación de señal producida por el pulso de 90°",
            "explanation": "El pulso de 90° crea máxima señal transversal, no una pérdida. Repasa qué separa a T2 de T2*."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los pasos para adquirir un corte según lo enseñado en esta lección.",
        "help": "Pregúntate de cada paso: ¿qué tuvo que ocurrir ya antes de él?",
        "feedback": {
          "correct": "Primero se selecciona el corte y luego la señal recibe direcciones espaciales. Los datos llenan el espacio k y la transformada forma la imagen.",
          "incorrect": "Al menos un paso se adelantó. No se guardan datos antes de leerlos, ni se forma la imagen antes de llenar el espacio k."
        },
        "prompt": "Ordena los pasos para adquirir un corte según lo enseñado en esta lección.",
        "items": {
          "item:rtg-2026:s-rm:aula-04:i2:3": "Codificación de frecuencia durante la lectura del eco",
          "item:rtg-2026:s-rm:aula-04:i2:4": "Llenado del espacio k",
          "item:rtg-2026:s-rm:aula-04:i2:5": "Transformada de Fourier, que forma la imagen",
          "item:rtg-2026:s-rm:aula-04:i2:1": "Gradiente de selección de corte durante el pulso de RF",
          "item:rtg-2026:s-rm:aula-04:i2:2": "Codificación de fase, cambiando en cada repetición"
        }
      },
      "interaction:rtg-2026:s-rm:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada familia de secuencias con su rasgo distintivo, según esta lección.",
        "help": "Empieza cada familia con una pregunta: ¿qué pasa con el pulso de 180°?",
        "feedback": {
          "correct": "Lo que distingue cada familia es lo que ocurre entre el pulso y la lectura, y eso cambia lo que muestra la imagen.",
          "incorrect": "Al menos una familia recibió el rasgo de otra. Pregunta: ¿hay pulso de 180°? ¿Hay uno o varios?"
        },
        "prompt": "Asocia cada familia de secuencias con su rasgo distintivo, según esta lección.",
        "pairs": {
          "pair:rtg-2026:s-rm:aula-04:i3:1": {
            "left": "Espín-eco",
            "right": "Pulso de 90° seguido de un pulso de 180°"
          },
          "pair:rtg-2026:s-rm:aula-04:i3:2": {
            "left": "Espín-eco rápido",
            "right": "Tren de ecos en que cada eco llena una línea del espacio k"
          },
          "pair:rtg-2026:s-rm:aula-04:i3:3": {
            "left": "Eco de gradiente",
            "right": "Sin pulso de 180°, con sensibilidad a T2*"
          },
          "pair:rtg-2026:s-rm:aula-04:i3:4": {
            "left": "Secuencia FLAIR",
            "right": "Tiempos muy largos, con LCR oscuro"
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué predices para la imagen del ejercicio?",
        "help": "Recuerda qué gobierna cada región del espacio k.",
        "feedback": {
          "correct": "El centro gobierna el contraste y los bordes el detalle fino. Sin los bordes, el contraste sigue mientras cae la definición.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué predices para la imagen del ejercicio?",
        "context": "En la estación de estudio, un ejercicio muestra el espacio k de una serie didáctica. El programa conserva solo la región central y borra los bordes externos. Duda apuesta a que la imagen saldrá igual porque \"el centro guarda toda la señal\".",
        "options": {
          "option:rtg-2026:s-rm:aula-04:i4:a": {
            "label": "Detalle fino más nítido, con pérdida del contraste",
            "explanation": "Aquí ambos papeles están invertidos. Los bordes guardan el detalle fino; repasa qué gobierna el centro."
          },
          "option:rtg-2026:s-rm:aula-04:i4:b": {
            "label": "Una imagen idéntica, pues los bordes no tienen datos",
            "explanation": "Los bordes sí tienen datos: gobiernan el detalle fino. Revisa qué aporta cada región."
          },
          "option:rtg-2026:s-rm:aula-04:i4:c": {
            "label": "Ninguna imagen, pues el centro no contiene señal",
            "explanation": "El centro contiene precisamente la información de contraste. Repasa qué queda al conservar solo el centro."
          },
          "option:rtg-2026:s-rm:aula-04:i4:d": {
            "label": "Contraste conservado, con pérdida de detalle fino",
            "explanation": "El centro gobierna el contraste y los bordes el detalle fino. Sin los bordes, el contraste sigue mientras cae la definición."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cuál es tu acción en este momento?",
        "help": "¿Coinciden la hoja y la pantalla? ¿Quién responde cuando no?",
        "feedback": {
          "correct": "La hoja y la pantalla no coinciden. Resolverlo corresponde al equipo con base en tu descripción, no al estudiante.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cuál es tu acción en este momento?",
        "context": "En una pantalla de estudio simulada, la hoja de protocolo del caso pide espín-eco rápido T2, pero la serie cargada muestra eco de gradiente. Caio se alejó un momento. Duda sugiere cambiar la secuencia antes de que vuelva para ganar tiempo.",
        "options": {
          "option:rtg-2026:s-rm:aula-04:i5:a": {
            "label": "No cambiarla y mostrar la discrepancia al equipo",
            "explanation": "La hoja y la pantalla no coinciden. Resolverlo corresponde al equipo con base en tu descripción, no al estudiante."
          },
          "option:rtg-2026:s-rm:aula-04:i5:b": {
            "label": "Cambiar la secuencia, ya que la hoja es clara",
            "explanation": "Aunque la hoja sea clara, cambiar una serie no es tarea estudiantil, y puede haber un motivo que desconoces."
          },
          "option:rtg-2026:s-rm:aula-04:i5:c": {
            "label": "Ejecutar la serie cargada y comentarlo después",
            "explanation": "Ejecutar una serie que no coincide pospone el problema. Repasa: las discrepancias se informan antes de seguir."
          },
          "option:rtg-2026:s-rm:aula-04:i5:d": {
            "label": "Ajustar solo el TE para acercar la imagen a T2",
            "explanation": "Cambiar un parámetro para compensar también altera el protocolo. Revisa quién realiza los ajustes."
          }
        }
      },
      "step:rtg-2026:s-rm:aula-04:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Ordenas la adquisición de un corte, explicas qué gobiernan el centro y los bordes del espacio k y distingues las familias por el pulso de 180°. Cuando la pantalla no coincide con el protocolo, lo describes al equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "Memorizar nombres de secuencias no te lleva lejos. Lo que se queda es la lógica de fondo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-rm:aula-05": {
      "step:rtg-2026:s-rm:aula-05:abertura": {
        "kind": "presentation",
        "title": "Parámetros, contraste y tiempo",
        "body": "Hoy aprenderás a predecir, en un modelo, cómo afecta cada parámetro al contraste, la señal, el detalle y el tiempo.",
        "dialogue": {
          "setting": "Estación de estudio con tabla de relación de parámetros",
          "lines": [
            {
              "text": "La pregunta de hoy no es qué número elegir. Es: cuando sube un ajuste, ¿qué sube con él y qué baja?"
            },
            {
              "text": "Quiero una imagen con gran detalle, señal fuerte y exploración rápida. ¿Por qué no podemos tener las tres a la vez?"
            },
            {
              "text": "Si pudiéramos, nadie pasaría media hora dentro del equipo. El protocolo del servicio ya es un equilibrio entre esos compromisos."
            },
            {
              "text": "Así que compara solo las relaciones. Los valores reales vienen del protocolo aprobado, y cambiarlos no es tarea del estudiante."
            }
          ]
        }
      },
      "step:rtg-2026:s-rm:aula-05:conceito": {
        "kind": "presentation",
        "title": "Cada ganancia tiene un costo",
        "body": "Con todo igual: TR controla la ponderación en T1 y TE, la ponderación en T2. Un TR largo da más señal y tiempo; un TE corto da más señal. Un vóxel mayor, por corte grueso, campo de visión amplio o matriz menor, da más señal y menos detalle. Más promedios de señal dan más señal y tiempo. Un ancho de banda estrecho reduce el ruido. Más pasos de codificación de fase, con campo fijo, dan más detalle, más tiempo y menos señal. En el modelo simple, con un promedio, el tiempo es TR por pasos de fase. Son relaciones: los valores reales vienen del protocolo.",
        "keyPoints": [
          "Más señal suele costar tiempo de adquisición o detalle.",
          "TR largo y TE largo ponderan en T2; TR corto y TE corto ponderan en T1.",
          "La fórmula de tiempo vale solo para este modelo. Quien estudia no cambia parámetros."
        ]
      },
      "interaction:rtg-2026:s-rm:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la unidad de fundamentos viste el par de tiempos que produce ponderación en T1. ¿Cuál es?",
        "help": "Recuerda cómo se ve el líquido y los ejemplos de tiempos en espín-eco.",
        "feedback": {
          "correct": "Los tiempos cortos resaltan T1. Hoy verás cómo esos mismos tiempos influyen en la intensidad de señal y en la duración.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la unidad de fundamentos viste el par de tiempos que produce ponderación en T1. ¿Cuál es?",
        "options": {
          "option:rtg-2026:s-rm:aula-05:i1:a": {
            "label": "TR corto y TE corto",
            "explanation": "Los tiempos cortos resaltan T1. Hoy verás cómo esos mismos tiempos influyen en la intensidad de señal y en la duración."
          },
          "option:rtg-2026:s-rm:aula-05:i1:b": {
            "label": "TR largo y TE largo",
            "explanation": "Esa combinación resalta T2. Repasa qué ocurre con la recuperación longitudinal durante un TR corto."
          },
          "option:rtg-2026:s-rm:aula-05:i1:c": {
            "label": "TR largo y TE corto",
            "explanation": "Esa no es la combinación de T1 enseñada, donde ambos tiempos son cortos. Revisa TR de nuevo."
          },
          "option:rtg-2026:s-rm:aula-05:i1:d": {
            "label": "TR corto y TE largo",
            "explanation": "Un TE largo añade ponderación en T2, así que esa mezcla no es la ponderación en T1 enseñada. Repasa ambos intervalos."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Con campo de visión fijo y todo lo demás igual, en el modelo simple de tiempo, ¿qué predices si se duplican los pasos de fase?",
        "help": "Escribe la fórmula del modelo y duplica uno de sus términos.",
        "feedback": {
          "correct": "El tiempo es TR por pasos en este modelo: duplicar pasos duplica el tiempo. A cambio, la dirección de fase gana detalle.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Con campo de visión fijo y todo lo demás igual, en el modelo simple de tiempo, ¿qué predices si se duplican los pasos de fase?",
        "options": {
          "option:rtg-2026:s-rm:aula-05:i2:a": {
            "label": "El tiempo cae a la mitad y baja el detalle en fase",
            "explanation": "Esta opción invierte la relación. Más pasos implican más repeticiones; rehace TR por pasos de codificación de fase."
          },
          "option:rtg-2026:s-rm:aula-05:i2:b": {
            "label": "El tiempo no cambia y sube el detalle en fase",
            "explanation": "El detalle aumenta, pero no gratis: más pasos exigen más repeticiones. Repasa la fórmula del modelo."
          },
          "option:rtg-2026:s-rm:aula-05:i2:c": {
            "label": "El tiempo se duplica y sube el detalle en fase",
            "explanation": "El tiempo es TR por pasos en este modelo: duplicar pasos duplica el tiempo. A cambio, la dirección de fase gana detalle."
          },
          "option:rtg-2026:s-rm:aula-05:i2:d": {
            "label": "El tiempo se duplica y baja el detalle en fase",
            "explanation": "El cálculo de tiempo es correcto, pero el detalle no baja: con campo de visión fijo, más pasos dan detalle más fino."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Con todo lo demás igual, asocia cada cambio con el efecto enseñado en esta lección.",
        "help": "Mira un parámetro por vez: ¿cambia señal, tiempo o ruido?",
        "feedback": {
          "correct": "Lees cada cambio por su ganancia y por su costo. Esa mirada ayuda a entender por qué los protocolos usan ciertos ajustes.",
          "incorrect": "Al menos un cambio recibió el efecto de otro. Repasa la lista de la lección un parámetro a la vez, con el resto igual."
        },
        "prompt": "Con todo lo demás igual, asocia cada cambio con el efecto enseñado en esta lección.",
        "pairs": {
          "pair:rtg-2026:s-rm:aula-05:i3:1": {
            "left": "Corte más grueso",
            "right": "Más señal, con un vóxel más grande"
          },
          "pair:rtg-2026:s-rm:aula-05:i3:2": {
            "left": "TE más largo",
            "right": "Menos señal y más ponderación en T2"
          },
          "pair:rtg-2026:s-rm:aula-05:i3:3": {
            "left": "Más promedios de señal",
            "right": "Más señal, con una serie más larga"
          },
          "pair:rtg-2026:s-rm:aula-05:i3:4": {
            "left": "Ancho de banda más estrecho",
            "right": "Menos ruido durante la lectura"
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cuál es tu acción en este momento?",
        "help": "¿Quién es responsable de los parámetros de la serie?",
        "feedback": {
          "correct": "La profesional de imagen sabe qué permite el protocolo. Tu papel es transmitir la consulta de la Sra. Iara sin tocar parámetros.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cuál es tu acción en este momento?",
        "context": "En la pantalla simulada, la serie de la Sra. Iara se está alargando y ella pregunta por el intercomunicador cuánto falta. Duda ve en pantalla los promedios de señal y sugiere bajarlos para acabar antes. La profesional de imagen supervisora revisa otro monitor a tu lado.",
        "options": {
          "option:rtg-2026:s-rm:aula-05:i4:a": {
            "label": "Bajar los promedios, pues solo ahorra tiempo",
            "explanation": "Menos promedios también bajan la señal, y cambiar parámetros no es tarea estudiantil. Repasa el costo de ese ajuste."
          },
          "option:rtg-2026:s-rm:aula-05:i4:b": {
            "label": "Subir los promedios para compensar la espera",
            "explanation": "Más promedios alargan aún más la serie. Además, cambiar ajustes no te corresponde; revisa el sentido del cambio."
          },
          "option:rtg-2026:s-rm:aula-05:i4:c": {
            "label": "Detener la serie y pedirle a la Sra. Iara que baje",
            "explanation": "Detener una serie y bajar al paciente de la mesa no es decisión estudiantil. El equipo dirige; repasa a quién avisar."
          },
          "option:rtg-2026:s-rm:aula-05:i4:d": {
            "label": "Avisar a la profesional de imagen y no tocar la serie",
            "explanation": "La profesional de imagen sabe qué permite el protocolo. Tu papel es transmitir la consulta de la Sra. Iara sin tocar parámetros."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En una tabla de estudio, las series A y B tienen igual matriz y espesor de corte, pero B tiene mayor campo de visión. Con todo lo demás igual, ¿qué esperas de B?",
        "help": "Recorre tres comprobaciones: detalle, señal y tiempo.",
        "feedback": {
          "correct": "Con igual matriz, un campo mayor agranda el vóxel: más señal y menos detalle. TR y pasos de fase no cambiaron, así que el tiempo sigue igual.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En una tabla de estudio, las series A y B tienen igual matriz y espesor de corte, pero B tiene mayor campo de visión. Con todo lo demás igual, ¿qué esperas de B?",
        "options": {
          "option:rtg-2026:s-rm:aula-05:i5:a": {
            "label": "Menos señal y más detalle, en menos tiempo",
            "explanation": "Un campo de visión mayor agranda el vóxel, no al revés. Además, no entra en la fórmula de tiempo; repasa ambas reglas."
          },
          "option:rtg-2026:s-rm:aula-05:i5:b": {
            "label": "Más señal y menos detalle, en el mismo tiempo",
            "explanation": "Con igual matriz, un campo mayor agranda el vóxel: más señal y menos detalle. TR y pasos de fase no cambiaron, así que el tiempo sigue igual."
          },
          "option:rtg-2026:s-rm:aula-05:i5:c": {
            "label": "Más señal y más detalle, en el mismo tiempo",
            "explanation": "La señal sube, pero un vóxel mayor no aumenta el detalle. Toda ganancia tiene un costo; revisa esa relación."
          },
          "option:rtg-2026:s-rm:aula-05:i5:d": {
            "label": "Más señal y menos detalle, en más tiempo",
            "explanation": "Señal y detalle están bien, pero el tiempo es TR por pasos de fase y ninguno cambió. Revisa ese cálculo."
          }
        }
      },
      "step:rtg-2026:s-rm:aula-05:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Predices, en un modelo, cómo afectan TR, TE, tamaño de vóxel, pasos de codificación de fase y promedios de señal al contraste, la señal, el detalle y el tiempo. Los valores reales siguen viniendo del protocolo aprobado y no los cambias.",
        "dialogue": {
          "lines": [
            {
              "text": "Entender el compromiso te ayuda a describir un problema con claridad. Cambiar un parámetro sigue siendo del equipo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-rm:aula-06": {
      "step:rtg-2026:s-rm:aula-06:abertura": {
        "kind": "presentation",
        "title": "Posicionamiento, bobinas y anatomía",
        "body": "Hoy aprenderás a revisar bobina, cables, almohadillas y comunicación en un maniquí y a señalar cualquier discrepancia.",
        "dialogue": {
          "setting": "Laboratorio de posicionamiento con maniquí y sin imán",
          "lines": [
            {
              "text": "Aquí no hay imán, solo un maniquí y bobinas de práctica. En un servicio real, nada empieza hasta que el equipo revisa la evaluación previa."
            },
            {
              "text": "Bobina de rodilla, de cabeza, de columna. ¿Por qué no usar una sola bobina grande para todo?"
            },
            {
              "text": "He visto imágenes pobres por una bobina demasiado lejos y pacientes sentir calor por un cable. Ambas cosas empiezan en el posicionamiento."
            },
            {
              "text": "Probémoslo: ¿qué pasa con la señal a medida que la bobina se aleja?"
            }
          ]
        }
      },
      "step:rtg-2026:s-rm:aula-06:conceito": {
        "kind": "presentation",
        "title": "Cerca, aislado y comunicado",
        "body": "La bobina receptora se coloca cerca del paciente porque la sensibilidad cae con la profundidad: para una bobina de bucle simple, el alcance típico es de 50 % a 75 % de su diámetro. Los cables van por el centro del túnel, sin bucles y sin tocar la piel. Las almohadillas secas no conductoras separan piernas, manos y muslos, y apartan la piel de la pared del túnel. Toda bobina dañada sale de servicio. El paciente tiene protección auditiva y el timbre de llamada en la mano. Todo cable de monitorización no verificado por el equipo cuenta como inseguro.",
        "keyPoints": [
          "Orden de esta lección: evaluación previa revisada por el equipo, integridad de la bobina, bobina cerca de la anatomía, cables, almohadillas con protección auditiva y timbre.",
          "El contacto piel con piel, el sudor y las toallas húmedas pueden cerrar una trayectoria conductora.",
          "Todo lo que no coincida pasa al equipo, sin improvisar."
        ]
      },
      "interaction:rtg-2026:s-rm:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Según la lección de barreras de esta unidad, surge una duda sobre un implante durante la preparación. ¿Cuál es tu primera acción?",
        "help": "¿Dónde permanece la persona mientras exista cualquier duda?",
        "feedback": {
          "correct": "Detenerte y mantener fuera a la persona va primero. Esa regla rige en cada etapa del posicionamiento.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Según la lección de barreras de esta unidad, surge una duda sobre un implante durante la preparación. ¿Cuál es tu primera acción?",
        "options": {
          "option:rtg-2026:s-rm:aula-06:i1:a": {
            "label": "Terminar la preparación y avisar al equipo después",
            "explanation": "Avisar después deja a la persona avanzando hacia la sala con una duda abierta. Repasa el primer paso de la lista."
          },
          "option:rtg-2026:s-rm:aula-06:i1:b": {
            "label": "Detenerte y mantener a la persona fuera de la sala",
            "explanation": "Detenerte y mantener fuera a la persona va primero. Esa regla rige en cada etapa del posicionamiento."
          },
          "option:rtg-2026:s-rm:aula-06:i1:c": {
            "label": "Buscar el modelo del implante en la tarjeta del implante",
            "explanation": "Leer y juzgar la tarjeta no es tu tarea. Revisa cuál es tu primera acción cuando surge una duda."
          },
          "option:rtg-2026:s-rm:aula-06:i1:d": {
            "label": "Hacer pasar primero a la persona por el detector de metales",
            "explanation": "Un detector tiene límites y no puede evaluar un implante. Repasa qué va antes de cualquier equipo de detección."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada elemento de verificación con la precaución enseñada en esta lección.",
        "help": "Pregúntate de cada elemento: ¿conduce, aísla, alerta o presenta daño?",
        "feedback": {
          "correct": "Cada paso corta una vía de quemadura o asegura que llegue una alerta. Eso es lo que verificas en el maniquí.",
          "incorrect": "Al menos una precaución cayó en el elemento incorrecto. Recuerda: qué va por el centro, qué separa piel, qué avisa y qué sale de servicio."
        },
        "prompt": "Asocia cada elemento de verificación con la precaución enseñada en esta lección.",
        "pairs": {
          "pair:rtg-2026:s-rm:aula-06:i2:1": {
            "left": "Cable de bobina",
            "right": "Va por el centro del túnel, sin bucles y sin tocar la piel"
          },
          "pair:rtg-2026:s-rm:aula-06:i2:2": {
            "left": "Almohadillas",
            "right": "Permanecen secas y no conductoras entre superficies de piel"
          },
          "pair:rtg-2026:s-rm:aula-06:i2:3": {
            "left": "Timbre de llamada",
            "right": "Permanece en la mano para avisar molestias al instante"
          },
          "pair:rtg-2026:s-rm:aula-06:i2:4": {
            "left": "Bobina dañada",
            "right": "Sale de servicio hasta ser reparada"
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena la verificación de posicionamiento en el maniquí según esta lección.",
        "help": "¿Qué debe quedar confirmado antes siquiera de tocar la bobina?",
        "feedback": {
          "correct": "La seguridad abre la verificación, y la integridad va antes de usar una bobina. Almohadillas y comunicación completan la preparación.",
          "incorrect": "Al menos un paso se adelantó. Nada comienza sin la evaluación previa revisada, ni se usa una bobina dañada."
        },
        "prompt": "Ordena la verificación de posicionamiento en el maniquí según esta lección.",
        "items": {
          "item:rtg-2026:s-rm:aula-06:i3:5": "Colocar almohadillas, protección auditiva y timbre",
          "item:rtg-2026:s-rm:aula-06:i3:2": "Verificar la integridad de la bobina y los cables",
          "item:rtg-2026:s-rm:aula-06:i3:3": "Colocar la bobina cerca de la región anatómica",
          "item:rtg-2026:s-rm:aula-06:i3:4": "Pasar los cables por el centro, sin bucles ni contacto",
          "item:rtg-2026:s-rm:aula-06:i3:1": "Confirmar que el equipo revisó la evaluación previa"
        }
      },
      "interaction:rtg-2026:s-rm:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces con esta bobina?",
        "help": "¿Este riesgo afecta solo a tu práctica o a quien tome la bobina después?",
        "feedback": {
          "correct": "El equipo dañado sale de servicio hasta repararse. Informar el daño al equipo evita que otra persona la tome.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces con esta bobina?",
        "context": "En la mesa de posicionamiento notas que la cubierta de un cable de bobina de práctica está agrietada y deja ver alambre pelado. El guion indica que el siguiente paciente simulado espera. Duda sugiere envolverlo con cinta aislante para no atrasar la práctica.",
        "options": {
          "option:rtg-2026:s-rm:aula-06:i4:a": {
            "label": "Envolverla con cinta y seguir, pues la grieta es pequeña",
            "explanation": "Una bobina o aislamiento dañado sale de servicio hasta repararse, y la cinta no lo arregla. Repasa la regla de la lección."
          },
          "option:rtg-2026:s-rm:aula-06:i4:b": {
            "label": "Usar la bobina manteniendo el cable lejos del paciente",
            "explanation": "Alejar el cable no repara el daño. El equipo dañado queda fuera de servicio; revisa la regla."
          },
          "option:rtg-2026:s-rm:aula-06:i4:c": {
            "label": "Cambiarla por otra bobina sin avisar a nadie",
            "explanation": "Cambiarla en silencio deja la bobina dañada esperando a la siguiente persona, y elegir bobinas no es tu papel."
          },
          "option:rtg-2026:s-rm:aula-06:i4:d": {
            "label": "Retirarla de servicio y describir el daño ahora",
            "explanation": "El equipo dañado sale de servicio hasta repararse. Informar el daño al equipo evita que otra persona la tome."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cómo manejas este paso en la práctica?",
        "help": "Busca cada punto donde la piel toca otra superficie de piel.",
        "feedback": {
          "correct": "El contacto de piel y el sudor favorecen el calentamiento. Las almohadillas secas no conductoras separan superficies con el equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo manejas este paso en la práctica?",
        "context": "En una práctica con una compañera haciendo de paciente, ella dice estar más cómoda con las piernas juntas y las manos apoyadas en los muslos. El laboratorio está caluroso y comenta que suda. Aún no se colocaron almohadillas.",
        "options": {
          "option:rtg-2026:s-rm:aula-06:i5:a": {
            "label": "Lo permites, mientras permanezca quieta durante la serie",
            "explanation": "Quedarse quieta no rompe el contacto piel con piel, que puede cerrar un bucle conductor y calentarse. Repasa qué separa piernas y manos."
          },
          "option:rtg-2026:s-rm:aula-06:i5:b": {
            "label": "Colocas una toalla húmeda entre piernas y bajo las manos",
            "explanation": "Una toalla húmeda puede formar una trayectoria conductora. La lección enseña otra barrera; revisa en qué estado debe estar."
          },
          "option:rtg-2026:s-rm:aula-06:i5:c": {
            "label": "Explicas el riesgo y pides almohadillas secas al equipo",
            "explanation": "El contacto de piel y el sudor favorecen el calentamiento. Las almohadillas secas no conductoras separan superficies con el equipo."
          },
          "option:rtg-2026:s-rm:aula-06:i5:d": {
            "label": "Lo permites, porque el contacto de piel no conduce RF",
            "explanation": "El contacto piel con piel puede formar un bucle conductor: es una causa documentada de quemaduras. Repasa el mecanismo."
          }
        }
      },
      "step:rtg-2026:s-rm:aula-06:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Explicas por qué la bobina va cerca de la región, revisas cables, almohadillas y comunicación en orden y sabes qué hacer con equipo dañado. Todo lo que no coincida lo describes al equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "Dos minutos de revisión cuidadosa del posicionamiento pueden salvar una serie entera y a veces evitar una quemadura."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-rm:aula-07": {
      "step:rtg-2026:s-rm:aula-07:abertura": {
        "kind": "presentation",
        "title": "Artefactos: leer la marca y avisar",
        "body": "Hoy aprenderás a describir la marca de un artefacto, relacionarla con una causa probable y avisar al equipo.",
        "dialogue": {
          "setting": "Estación de estudio con imágenes descritas en texto",
          "lines": [
            {
              "text": "Apareció un hueco negro en una serie de hombro. Antes de cualquier teoría, mi primera pregunta es: ¿qué había justo ahí?"
            },
            {
              "text": "¿Un artefacto no es solo un fallo de imagen? Se repite la serie y listo, ¿no?"
            },
            {
              "text": "La imagen te dice algo sobre la adquisición. Y a veces sobre la seguridad de la persona en la mesa."
            },
            {
              "text": "Empecemos por lo más claro: ¿qué marca ves y dónde está?"
            }
          ]
        }
      },
      "step:rtg-2026:s-rm:aula-07:conceito": {
        "kind": "presentation",
        "title": "La marca apunta a la causa",
        "body": "El movimiento causa artefacto fantasma y borrosidad. El solapamiento (aliasing) pliega anatomía fuera del campo de visión sobre el borde opuesto. El metal produce vacío de señal y distorsión, peor en eco de gradiente que en espín-eco con TE corto. El desplazamiento químico crea bandas claras u oscuras en la interfaz grasa-agua. El artefacto de truncamiento genera líneas alternadas en bordes de alto contraste. El pico de ruido crea un patrón cuadriculado ligado a la estática de ropa y mantas. Una marca inesperada puede indicar cuerpo extraño, material conductor o fallo de bobina. Orden: describe la marca, ubícala, compárala con lo esperado y avisa al equipo.",
        "keyPoints": [
          "Una marca inesperada es asunto de seguridad hasta que el equipo diga lo contrario.",
          "Un artefacto puede imitar una lesión. Interpretar imágenes corresponde al equipo médico.",
          "Decidir repetir una serie no es decisión del estudiante."
        ]
      },
      "interaction:rtg-2026:s-rm:aula-07:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Según la lección de secuencias de esta unidad, ¿qué familia de secuencias es más sensible al metal?",
        "help": "Piensa en qué familia no revierte el desfase por campo no uniforme.",
        "feedback": {
          "correct": "Sin pulso de 180° no se revierte el desfase por campo no uniforme. Hoy verás la marca que deja.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Según la lección de secuencias de esta unidad, ¿qué familia de secuencias es más sensible al metal?",
        "options": {
          "option:rtg-2026:s-rm:aula-07:i1:a": {
            "label": "Espín-eco rápido, con su tren de ecos",
            "explanation": "Espín-eco rápido usa varios pulsos de 180°. Repasa qué familia no usa ninguno."
          },
          "option:rtg-2026:s-rm:aula-07:i1:b": {
            "label": "Espín-eco convencional, con pulsos de 90° y 180°",
            "explanation": "Espín-eco incluye un pulso de 180° que revierte parte del desfase. Revisa qué familia carece de él."
          },
          "option:rtg-2026:s-rm:aula-07:i1:c": {
            "label": "La secuencia FLAIR, con tiempos muy largos",
            "explanation": "Lo enseñado sobre FLAIR en esta unidad fue el LCR oscuro, no esa sensibilidad al metal. Repasa la falta de 180°."
          },
          "option:rtg-2026:s-rm:aula-07:i1:d": {
            "label": "Eco de gradiente, sin pulso de 180°",
            "explanation": "Sin pulso de 180° no se revierte el desfase por campo no uniforme. Hoy verás la marca que deja."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-07:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Asocia cada artefacto con la marca que deja, según esta lección.",
        "help": "Mira dónde aparece la marca: borde, interfaz, límite o toda la imagen.",
        "feedback": {
          "correct": "Asociaste nombre y marca. Esa descripción, no solo la etiqueta, ayuda al equipo a entender qué ocurrió.",
          "incorrect": "Al menos una marca quedó en el artefacto incorrecto. Revisa una marca por vez y pregunta dónde aparece en la imagen."
        },
        "prompt": "Asocia cada artefacto con la marca que deja, según esta lección.",
        "pairs": {
          "pair:rtg-2026:s-rm:aula-07:i2:1": {
            "left": "Solapamiento (aliasing)",
            "right": "Anatomía fuera del campo de visión aparece en el borde opuesto"
          },
          "pair:rtg-2026:s-rm:aula-07:i2:2": {
            "left": "Desplazamiento químico",
            "right": "Bandas en la interfaz entre grasa y agua"
          },
          "pair:rtg-2026:s-rm:aula-07:i2:3": {
            "left": "Artefacto de truncamiento",
            "right": "Líneas alternadas junto a un borde de alto contraste"
          },
          "pair:rtg-2026:s-rm:aula-07:i2:4": {
            "left": "Pico de ruido",
            "right": "Patrón cuadriculado sobre toda la imagen"
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-07:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Detectas una marca en una serie descrita. Ordena tu respuesta según esta lección.",
        "help": "¿Qué datos necesitas tener a mano para dar un aviso claro?",
        "feedback": {
          "correct": "Describir y ubicar antes de explicar evita saltar a conclusiones, y el equipo recibe lo que realmente viste.",
          "incorrect": "Al menos un paso se adelantó. Primero qué ves y dónde; luego la comparación; avisar al equipo cierra la secuencia."
        },
        "prompt": "Detectas una marca en una serie descrita. Ordena tu respuesta según esta lección.",
        "items": {
          "item:rtg-2026:s-rm:aula-07:i3:1": "Describir la marca",
          "item:rtg-2026:s-rm:aula-07:i3:2": "Ubicar dónde aparece en la imagen",
          "item:rtg-2026:s-rm:aula-07:i3:4": "Avisar al equipo responsable",
          "item:rtg-2026:s-rm:aula-07:i3:3": "Compararla con lo esperado para la serie"
        }
      },
      "interaction:rtg-2026:s-rm:aula-07:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces en este momento?",
        "help": "¿Cuentan la misma historia la marca en la imagen y el formulario?",
        "feedback": {
          "correct": "Una marca metálica donde el formulario dice \"sin metal\" es una alerta de seguridad. El equipo debe saberlo ya, con el paciente aún en la mesa.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces en este momento?",
        "context": "En simulación, el guion describe una serie de rodilla del Sr. Otavio con vacío de señal y distorsión en el muslo, lejos de la articulación. Su formulario dice \"sin metal\". Sigue en la mesa y la siguiente serie ya está lista en pantalla.",
        "options": {
          "option:rtg-2026:s-rm:aula-07:i4:a": {
            "label": "Iniciar la serie siguiente y anotar \"artefacto\" en el formulario",
            "explanation": "Seguir deja un posible metal sin evaluar mientras el paciente permanece en el campo. Repasa marcas inesperadas."
          },
          "option:rtg-2026:s-rm:aula-07:i4:b": {
            "label": "Avisar al equipo ahora y detener la serie siguiente",
            "explanation": "Una marca metálica donde el formulario dice \"sin metal\" es una alerta de seguridad. El equipo debe saberlo ya, con el paciente aún en la mesa."
          },
          "option:rtg-2026:s-rm:aula-07:i4:c": {
            "label": "Repetir la serie, pues seguro se movió durante ella",
            "explanation": "El movimiento causa artefacto fantasma y borrosidad, no vacío de señal con distorsión. Repetir tampoco es decisión estudiantil."
          },
          "option:rtg-2026:s-rm:aula-07:i4:d": {
            "label": "Preguntarle por metal y corregir el formulario tú mismo",
            "explanation": "Editar el registro por tu cuenta no es tarea estudiantil, y el equipo queda sin enterarse. Revisa la acción correcta."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-07:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En una serie pélvica didáctica, una banda oscura perfila parte de la vejiga urinaria en el límite entre grasa y líquido. ¿Qué artefacto vincula esta lección a esa marca?",
        "help": "Fíjate qué dos tejidos quedan pegados uno al otro en esa zona.",
        "feedback": {
          "correct": "Las bandas claras u oscuras en la interfaz grasa-agua son la marca del desplazamiento químico, y la vejiga es un ejemplo clásico.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En una serie pélvica didáctica, una banda oscura perfila parte de la vejiga urinaria en el límite entre grasa y líquido. ¿Qué artefacto vincula esta lección a esa marca?",
        "options": {
          "option:rtg-2026:s-rm:aula-07:i5:a": {
            "label": "Solapamiento, por anatomía fuera del campo de visión",
            "explanation": "El solapamiento pliega anatomía externa en el borde opuesto. Aquí la marca sigue una interfaz; repasa ese detalle."
          },
          "option:rtg-2026:s-rm:aula-07:i5:b": {
            "label": "Truncamiento, por un borde brusco de alto contraste",
            "explanation": "El truncamiento crea varias líneas alternadas, no una sola banda en la interfaz con grasa. Revisa la descripción."
          },
          "option:rtg-2026:s-rm:aula-07:i5:c": {
            "label": "Desplazamiento químico, por grasa junto al agua",
            "explanation": "Las bandas claras u oscuras en la interfaz grasa-agua son la marca del desplazamiento químico, y la vejiga es un ejemplo clásico."
          },
          "option:rtg-2026:s-rm:aula-07:i5:d": {
            "label": "Pico de ruido, por electricidad estática en la ropa",
            "explanation": "El pico de ruido crea un patrón cuadriculado en toda la imagen. Aquí la marca es distinta; repasa las interfaces."
          }
        }
      },
      "step:rtg-2026:s-rm:aula-07:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Describes la marca de cada artefacto, la vinculas con una causa probable y sabes que una marca inesperada puede ser un riesgo de seguridad. Interpretar imágenes y decidir repeticiones siguen siendo del equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "Un buen aviso dice qué, dónde y desde cuándo. El equipo maneja el resto contigo ahí mismo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-rm:aula-08": {
      "step:rtg-2026:s-rm:aula-08:abertura": {
        "kind": "presentation",
        "title": "Caso integrador seguro",
        "body": "Hoy aprenderás a recorrer un caso simulado poniendo la seguridad primero y deteniéndote ante cada duda.",
        "dialogue": {
          "setting": "Servicio de RM simulado con guía de caso de estudio",
          "lines": [
            {
              "text": "Vengo por mi RM de rodilla. Me dijeron que es rápida, y ya respondí todas estas preguntas la vez pasada.",
              "name": "Sr. Anselmo"
            },
            {
              "text": "¿Hoy juntamos todo? ¿Física, bobina, parámetros, artefactos?"
            },
            {
              "text": "Sí, y el caso empieza antes de cualquier puerta. Aquí, la seguridad va antes de toda entrada simulada."
            },
            {
              "text": "Y aquí puedes hacer pausa todas las veces que haga falta. De hecho, debes hacerlo."
            }
          ]
        }
      },
      "step:rtg-2026:s-rm:aula-08:conceito": {
        "kind": "presentation",
        "title": "Seguridad primero, todo lo demás después",
        "body": "En este caso, el orden es: evaluación previa de hoy revisada por el equipo; mantener fuera a la persona ante cualquier duda; bobina, cables, almohadillas, protección auditiva y timbre de llamada; series según protocolo; marca inesperada o queja informada al equipo. Toma en serio toda queja de calor durante una serie: infórmala al instante y nunca la minimices. En una emergencia en Zona IV, si la condición lo permite, el equipo traslada al paciente a un lugar magnéticamente seguro; tu papel es llamar al equipo y seguir el plan. Quien estudia no autoriza implantes, no elige exámenes ni secuencias, no decide sobre contraste ni dirige emergencias.",
        "keyPoints": [
          "Toda duda tiene la misma respuesta: detenerte, mantener fuera a la persona, describir y llamar al equipo.",
          "Un examen anterior no autoriza el examen de hoy.",
          "Esta unidad no acredita operación real."
        ]
      },
      "interaction:rtg-2026:s-rm:aula-08:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Según la lección de barreras de esta unidad, un paciente muestra una tarjeta de implante con etiqueta \"MR Conditional\". ¿Quién evalúa el caso?",
        "help": "¿Quién puede cotejar las condiciones de la tarjeta con el equipo?",
        "feedback": {
          "correct": "\"MR Conditional\" enumera condiciones específicas y verificarlas corresponde al equipo. Hasta entonces, el paciente queda fuera.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Según la lección de barreras de esta unidad, un paciente muestra una tarjeta de implante con etiqueta \"MR Conditional\". ¿Quién evalúa el caso?",
        "options": {
          "option:rtg-2026:s-rm:aula-08:i1:a": {
            "label": "El equipo responsable, con el paciente afuera",
            "explanation": "\"MR Conditional\" enumera condiciones específicas y verificarlas corresponde al equipo. Hasta entonces, el paciente queda fuera."
          },
          "option:rtg-2026:s-rm:aula-08:i1:b": {
            "label": "El estudiante, si las condiciones parecen simples",
            "explanation": "Evaluar un implante nunca es papel estudiantil, sin importar cuán simple parezca la tarjeta. Repasa esa regla."
          },
          "option:rtg-2026:s-rm:aula-08:i1:c": {
            "label": "El paciente, que conoce su propio implante",
            "explanation": "El relato del paciente es información valiosa, no una evaluación. Revisa quién es responsable de evaluarlo."
          },
          "option:rtg-2026:s-rm:aula-08:i1:d": {
            "label": "El detector de metales, al cruzar la puerta",
            "explanation": "Un detector no puede leer condiciones ni evaluar un implante. Repasa el límite de esa barrera."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-08:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena el flujo del caso según lo enseñado en esta lección.",
        "help": "Empieza por lo que debe quedar resuelto antes de cruzar cualquier puerta.",
        "feedback": {
          "correct": "La seguridad abre el flujo y regresa al cierre. Todo lo que notes durante la serie también va directo al equipo.",
          "incorrect": "Al menos un paso se adelantó a la seguridad. Ninguna bobina ni serie comienza sin la evaluación previa de hoy revisada."
        },
        "prompt": "Ordena el flujo del caso según lo enseñado en esta lección.",
        "items": {
          "item:rtg-2026:s-rm:aula-08:i2:5": "Marca inesperada o queja informada al equipo",
          "item:rtg-2026:s-rm:aula-08:i2:2": "Mantener fuera a la persona mientras haya alguna duda",
          "item:rtg-2026:s-rm:aula-08:i2:4": "Series adquiridas según el protocolo del servicio",
          "item:rtg-2026:s-rm:aula-08:i2:1": "Evaluación previa de hoy revisada por el equipo",
          "item:rtg-2026:s-rm:aula-08:i2:3": "Bobina, cables, almohadillas, protección auditiva y timbre"
        }
      },
      "interaction:rtg-2026:s-rm:aula-08:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cuál es tu acción en este momento?",
        "help": "Compara lo que marcó en el formulario con lo que acaba de decir.",
        "feedback": {
          "correct": "Su comentario contradice el formulario y apunta a un posible implante. Queda fuera y el equipo recibe el relato completo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cuál es tu acción en este momento?",
        "context": "En el formulario de hoy, el Sr. Anselmo marca \"no\" en implantes. Mientras se quita el reloj, comenta que el mes pasado \"me pusieron un estimulador en la espalda para el dolor\". Duda recuerda que tiene un estudio previo en el sistema y dice que eso despeja la duda.",
        "options": {
          "option:rtg-2026:s-rm:aula-08:i3:a": {
            "label": "Usar el examen previo como prueba de que es seguro",
            "explanation": "Un examen previo no evalúa el dispositivo que acaba de mencionar hoy. Repasa qué hacer ante una duda."
          },
          "option:rtg-2026:s-rm:aula-08:i3:b": {
            "label": "Preguntar la marca del equipo y comprobar condiciones",
            "explanation": "Pedir la marca para juzgar por tu cuenta es evaluar un implante, lo cual no es tu papel. Revisa a quién avisar."
          },
          "option:rtg-2026:s-rm:aula-08:i3:c": {
            "label": "Mantenerlo fuera e informar sus palabras al equipo",
            "explanation": "Su comentario contradice el formulario y apunta a un posible implante. Queda fuera y el equipo recibe el relato completo."
          },
          "option:rtg-2026:s-rm:aula-08:i3:d": {
            "label": "Pasar al detector y avisar al equipo solo si suena",
            "explanation": "El detector no evalúa implantes y va después de la entrevista. Repasa: su comentario solo basta para detenerse."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-08:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces en este momento?",
        "help": "Piensa en qué le ocurre a la paciente mientras la serie sigue corriendo.",
        "feedback": {
          "correct": "Una queja de calor puede señalar una quemadura en curso. Pasar sus palabras exactas permite actuar de inmediato.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces en este momento?",
        "context": "En otra parte del guion, el equipo realiza una serie a la Sra. Rosa tras autorizarla. Por el intercomunicador, la Sra. Rosa dice: \"Me está empezando a dar calor en la pierna, aunque seguro es normal, ¿no?\". Tú escuchas y la profesional de imagen está a dos pasos.",
        "options": {
          "option:rtg-2026:s-rm:aula-08:i4:a": {
            "label": "Avisar ya a la profesional con las palabras de la Sra. Rosa",
            "explanation": "Una queja de calor puede señalar una quemadura en curso. Pasar sus palabras exactas permite actuar de inmediato."
          },
          "option:rtg-2026:s-rm:aula-08:i4:b": {
            "label": "Decirle que es normal y pedirle que se quede quieta",
            "explanation": "Minimizar la queja es justo el error señalado en la literatura: advertencias ignoradas. Repasa qué corresponde."
          },
          "option:rtg-2026:s-rm:aula-08:i4:c": {
            "label": "Esperar a que acabe la serie para guardar la imagen",
            "explanation": "Esperar mantiene la exposición mientras su pierna se calienta. Una imagen puede repetirse; una quemadura, no."
          },
          "option:rtg-2026:s-rm:aula-08:i4:d": {
            "label": "Entrar solo en la sala del imán a revisar su pierna",
            "explanation": "Entrar por tu cuenta pasa por alto al equipo y arriesga tu seguridad. Revisa quién conduce la serie."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-08:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces en el simulacro?",
        "help": "Piensa en qué trae el compañero y en dónde está el paciente.",
        "feedback": {
          "correct": "El material común queda fuera de Zona IV. El equipo traslada al paciente a un lugar magnéticamente seguro según el plan.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces en el simulacro?",
        "context": "En un simulacro del plan de emergencia, el guion dice que el paciente en la mesa dejó de responder. El equipo ya fue llamado y viene en camino. Un compañero de otra unidad corre a la puerta de la sala del imán con una camilla común y un cilindro de oxígeno común, y te pide abrir.",
        "options": {
          "option:rtg-2026:s-rm:aula-08:i5:a": {
            "label": "Abrir la puerta, pues el campo ya no importa ahora",
            "explanation": "El campo magnético sigue activo en una emergencia, y camillas o cilindros comunes pueden volverse proyectiles. Repasa qué queda fuera."
          },
          "option:rtg-2026:s-rm:aula-08:i5:b": {
            "label": "Entrar solo y empezar a mover tú mismo al paciente",
            "explanation": "La evacuación corresponde a personal capacitado según el plan del servicio. Dirigirla solo no es tu papel."
          },
          "option:rtg-2026:s-rm:aula-08:i5:c": {
            "label": "Pulsar el botón de quench para que entre el material",
            "explanation": "Activar el quench no es decisión estudiantil: sigue el plan del servicio y pide apoyo al equipo. Revisa tu papel."
          },
          "option:rtg-2026:s-rm:aula-08:i5:d": {
            "label": "Dejar el material afuera y seguir el plan del equipo",
            "explanation": "El material común queda fuera de Zona IV. El equipo traslada al paciente a un lugar magnéticamente seguro según el plan."
          }
        }
      },
      "step:rtg-2026:s-rm:aula-08:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Recorres un caso simulado con la seguridad primero y sabes cuándo hacer pausa. Esta unidad no acredita operación real ni autoriza implantes: en la práctica clínica supervisada y en el servicio, el equipo dirige.",
        "dialogue": {
          "lines": [
            {
              "text": "Saber cuándo detenerte también es una destreza técnica. Lleva eso a tu práctica clínica supervisada."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:s-rm:aula-01:c1": {
      "prompt": "En un esquema, la señal cae más rápido de lo que T2 solo predeciría. ¿Qué parte de la pérdida de señal explica esa diferencia?",
      "options": {
        "option:rtg-2026:s-rm:aula-01:c1:a": "La recuperación longitudinal del tejido",
        "option:rtg-2026:s-rm:aula-01:c1:b": "El ángulo de inclinación de 90° del pulso de RF",
        "option:rtg-2026:s-rm:aula-01:c1:c": "El desfase por un campo magnético no uniforme",
        "option:rtg-2026:s-rm:aula-01:c1:d": "Las interacciones aleatorias entre núcleos cercanos"
      },
      "feedback": {
        "correct": "T2* suma a T2 el desfase causado por la falta de uniformidad del campo magnético, por eso la señal cae más rápido.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-rm:aula-01:c2": {
      "prompt": "En un simulador quieres ver qué define cuánto inclina el pulso de RF la magnetización. ¿Qué lo define?",
      "options": {
        "option:rtg-2026:s-rm:aula-01:c2:a": "La amplitud y la duración del pulso de RF",
        "option:rtg-2026:s-rm:aula-01:c2:b": "El valor de T1 del tejido en el simulador",
        "option:rtg-2026:s-rm:aula-01:c2:c": "El espesor de corte mostrado en la pantalla",
        "option:rtg-2026:s-rm:aula-01:c2:d": "El volumen del ruido de las bobinas de gradiente"
      },
      "feedback": {
        "correct": "El pulso se apaga al alcanzar el ángulo deseado: amplitud y duración determinan cuánto se inclina la magnetización.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-rm:aula-02:c1": {
      "prompt": "En una simulación, un paciente refiere contracciones leves en las piernas durante la serie. En el modelo de esta lección, ¿qué parte se vincula a esa sensación?",
      "options": {
        "option:rtg-2026:s-rm:aula-02:c1:a": "El campo magnético principal constante",
        "option:rtg-2026:s-rm:aula-02:c1:b": "Las bobinas de gradiente en cambio rápido",
        "option:rtg-2026:s-rm:aula-02:c1:c": "La bobina receptora sobre la región corporal",
        "option:rtg-2026:s-rm:aula-02:c1:d": "El helio líquido dentro del imán"
      },
      "feedback": {
        "correct": "Los campos magnéticos que cambian rápido pueden causar estimulación nerviosa periférica y muscular. Informas el relato al equipo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-rm:aula-02:c2": {
      "prompt": "Durante un quench, cuando el conducto de evacuación funciona según lo previsto, ¿qué ocurre con el helio?",
      "options": {
        "option:rtg-2026:s-rm:aula-02:c2:a": "Queda sellado dentro del imán sin salir",
        "option:rtg-2026:s-rm:aula-02:c2:b": "Entra en la sala para enfriar el aire del paciente",
        "option:rtg-2026:s-rm:aula-02:c2:c": "Se dispersa en el aire de la sala sin riesgo",
        "option:rtg-2026:s-rm:aula-02:c2:d": "Sale rápido por un conducto fuera del edificio"
      },
      "feedback": {
        "correct": "El conducto de evacuación lleva el gas fuera del edificio. Si falla, el helio puede entrar en la sala y desplazar el oxígeno.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-rm:aula-03:c1": {
      "prompt": "El detector ferromagnético quedó en silencio ante una paciente que dice llevar un apósito con plata. ¿Qué demuestra ese silencio?",
      "options": {
        "option:rtg-2026:s-rm:aula-03:c1:a": "Nada sobre la plata: ese detector puede no detectarla",
        "option:rtg-2026:s-rm:aula-03:c1:b": "Que el apósito es seguro para entrar en la sala del imán",
        "option:rtg-2026:s-rm:aula-03:c1:c": "Que ya se retiró la plata del apósito que lleva",
        "option:rtg-2026:s-rm:aula-03:c1:d": "Que el equipo ya autorizó ese apósito anteriormente"
      },
      "feedback": {
        "correct": "La plata no es ferrosa, así que un detector ferromagnético puede no detectarla. Informa el apósito al equipo y mantenla fuera.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-rm:aula-03:c2": {
      "prompt": "Una compañera en formación te cuenta que está embarazada y nota que la programaron para quedar dentro de Zona IV durante una serie. ¿Qué corresponde?",
      "options": {
        "option:rtg-2026:s-rm:aula-03:c2:a": "Entra, porque Zona IV es solo otra sala del servicio",
        "option:rtg-2026:s-rm:aula-03:c2:b": "Entra solo en las series con menos ruido de ese examen",
        "option:rtg-2026:s-rm:aula-03:c2:c": "Permanece fuera de Zona IV y lleva el horario a supervisión",
        "option:rtg-2026:s-rm:aula-03:c2:d": "Cambia el turno por su cuenta con otra compañera"
      },
      "feedback": {
        "correct": "El personal embarazado permanece fuera de Zona IV durante la serie. Llevar el horario a supervisión lo resuelve con quien corresponde.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-rm:aula-04:c1": {
      "prompt": "En un ejercicio descrito se adquieren una serie de eco de gradiente y una de espín-eco cerca de un clip metálico. ¿Cuál tiende a mostrar mayor efecto del metal y por qué?",
      "options": {
        "option:rtg-2026:s-rm:aula-04:c1:a": "Espín-eco, porque emplea un pulso de 180°",
        "option:rtg-2026:s-rm:aula-04:c1:b": "Espín-eco, porque el eco llega más tarde",
        "option:rtg-2026:s-rm:aula-04:c1:c": "Eco de gradiente, porque su campo es más fuerte",
        "option:rtg-2026:s-rm:aula-04:c1:d": "Eco de gradiente, porque no tiene pulso de 180°"
      },
      "feedback": {
        "correct": "Sin pulso de 180° no se revierte el desfase por campo no uniforme, así que eco de gradiente es más sensible al metal.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-rm:aula-04:c2": {
      "prompt": "En una serie didáctica, ¿qué fija la cantidad de píxeles de la imagen en la dirección de fase?",
      "options": {
        "option:rtg-2026:s-rm:aula-04:c2:a": "La duración del pulso de 180°",
        "option:rtg-2026:s-rm:aula-04:c2:b": "Los pasos de codificación de fase",
        "option:rtg-2026:s-rm:aula-04:c2:c": "La frecuencia de Larmor del imán",
        "option:rtg-2026:s-rm:aula-04:c2:d": "El valor de relajación T2 del tejido"
      },
      "feedback": {
        "correct": "Cada repetición usa un paso distinto de codificación de fase, y la cantidad de pasos fija los píxeles en esa dirección.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-rm:aula-05:c1": {
      "prompt": "En una tabla de estudio, TR aumenta y nada más cambia. ¿Qué ocurre con la señal y con el tiempo de la serie?",
      "options": {
        "option:rtg-2026:s-rm:aula-05:c1:a": "La señal baja y el tiempo también baja",
        "option:rtg-2026:s-rm:aula-05:c1:b": "La señal sube y el tiempo baja",
        "option:rtg-2026:s-rm:aula-05:c1:c": "La señal sube y el tiempo también sube",
        "option:rtg-2026:s-rm:aula-05:c1:d": "La señal baja y el tiempo sube"
      },
      "feedback": {
        "correct": "Un TR más largo da más señal, y el tiempo crece con TR. Aquí la ganancia de señal se paga con duración de la serie.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-rm:aula-05:c2": {
      "prompt": "Un protocolo de estudio compara dos series y la segunda usa un corte más fino, con todo lo demás igual. Según esta lección, ¿cuál es el compromiso?",
      "options": {
        "option:rtg-2026:s-rm:aula-05:c2:a": "Menos señal, con detalle más fino",
        "option:rtg-2026:s-rm:aula-05:c2:b": "Más señal, con detalle más fino",
        "option:rtg-2026:s-rm:aula-05:c2:c": "Más señal, con menos detalle",
        "option:rtg-2026:s-rm:aula-05:c2:d": "Menos señal, con menos detalle"
      },
      "feedback": {
        "correct": "Un corte más fino crea un vóxel más pequeño: el detalle mejora, mientras el vóxel menor recoge menos señal.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-rm:aula-06:c1": {
      "prompt": "En un diagrama, una bobina receptora de bucle simple tiene 20 cm de diámetro. Según el rango de esta lección, ¿qué profundidad alcanza típicamente? Vale solo en este modelo.",
      "options": {
        "option:rtg-2026:s-rm:aula-06:c1:a": "Unos 2 a 4 cm",
        "option:rtg-2026:s-rm:aula-06:c1:b": "Unos 10 a 15 cm",
        "option:rtg-2026:s-rm:aula-06:c1:c": "Unos 20 a 40 cm",
        "option:rtg-2026:s-rm:aula-06:c1:d": "Unos 5 a 7 cm"
      },
      "feedback": {
        "correct": "El 50 % al 75 % de 20 cm son 10 a 15 cm. Más allá de esa profundidad, la sensibilidad ya cayó de forma marcada.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-rm:aula-06:c2": {
      "prompt": "Durante la práctica, el timbre de llamada quedó a un lado de la compañera que hace de paciente y no alcanza a tomarlo con la mano. ¿Qué coincide con esta lección?",
      "options": {
        "option:rtg-2026:s-rm:aula-06:c2:a": "Decir que el intercomunicador solo ya es suficiente",
        "option:rtg-2026:s-rm:aula-06:c2:b": "Dejarlo ahí para que no mueva el brazo",
        "option:rtg-2026:s-rm:aula-06:c2:c": "Sujetar el timbre de llamada en la bata del paciente",
        "option:rtg-2026:s-rm:aula-06:c2:d": "Devolver el timbre a su mano y avisar al equipo"
      },
      "feedback": {
        "correct": "Mantener el timbre de llamada en la mano asegura que pueda alertar por calor o molestia, y el equipo conoce el ajuste.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-rm:aula-07:c1": {
      "prompt": "En una serie descrita de hombro, una parte del cuerpo que no debía aparecer surge en el borde opuesto. ¿Qué causa vincula esta lección a esa marca?",
      "options": {
        "option:rtg-2026:s-rm:aula-07:c1:a": "Anatomía fuera del campo de visión",
        "option:rtg-2026:s-rm:aula-07:c1:b": "Metal cerca de la región explorada",
        "option:rtg-2026:s-rm:aula-07:c1:c": "Estática proveniente de ropa o mantas",
        "option:rtg-2026:s-rm:aula-07:c1:d": "Una interfaz entre grasa y agua"
      },
      "feedback": {
        "correct": "Solapamiento (aliasing): la anatomía que queda fuera del campo de visión se pliega sobre el borde opuesto de la imagen.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-rm:aula-07:c2": {
      "prompt": "Un compañero ve líneas alternadas junto a la médula espinal en una serie descrita y dice: \"Parece una lesión; lo anotaré en la historia clínica\". ¿Cuál es la acción correcta?",
      "options": {
        "option:rtg-2026:s-rm:aula-07:c2:a": "Anotar en la historia clínica que existe una lesión medular",
        "option:rtg-2026:s-rm:aula-07:c2:b": "Decirle al paciente que el estudio halló algo anormal",
        "option:rtg-2026:s-rm:aula-07:c2:c": "Describir la marca al equipo sin interpretarla",
        "option:rtg-2026:s-rm:aula-07:c2:d": "Borrar la serie para evitar confusiones más adelante"
      },
      "feedback": {
        "correct": "Las líneas alternadas en bordes pueden ser truncamiento e imitar una lesión. Tú describes y el equipo médico interpreta.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-rm:aula-08:c1": {
      "prompt": "El Sr. Anselmo pregunta si su examen necesitará contraste y comenta que tiene un \"problema de riñón\". ¿Qué haces?",
      "options": {
        "option:rtg-2026:s-rm:aula-08:c1:a": "Decir que el contraste de RM es siempre seguro",
        "option:rtg-2026:s-rm:aula-08:c1:b": "Decir que no puede recibir contraste con problema renal",
        "option:rtg-2026:s-rm:aula-08:c1:c": "Revisar la solicitud y decidir si hace falta contraste",
        "option:rtg-2026:s-rm:aula-08:c1:d": "Llevar su pregunta y su antecedente renal al equipo"
      },
      "feedback": {
        "correct": "La enfermedad renal forma parte de lo que recoge la evaluación previa. Llevar su pregunta y su antecedente al equipo es tu papel.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-rm:aula-08:c2": {
      "prompt": "En la pantalla simulada, la serie del caso muestra valores de TR y TE que no coinciden con la hoja de protocolo. ¿Cuál es tu acción?",
      "options": {
        "option:rtg-2026:s-rm:aula-08:c2:a": "Ajustar TR y TE para igualar los valores de la hoja",
        "option:rtg-2026:s-rm:aula-08:c2:b": "No editarlos y mostrar la discrepancia al equipo",
        "option:rtg-2026:s-rm:aula-08:c2:c": "Ejecutar la serie y pedir repetir si sale mal",
        "option:rtg-2026:s-rm:aula-08:c2:d": "Ajustar solo el TE, que es lo que cambia el contraste"
      },
      "feedback": {
        "correct": "Describes lo que muestran la pantalla y la hoja, y el equipo decide. Es la misma respuesta ante toda discrepancia.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:s-rm:aula-01": {
      "hook": "Completa la frase: el pulso de RF transfiere energía a los protones solo cuando llega a la frecuencia...",
      "guided": {
        "prompt": "A 1,5 T, ¿cerca de qué frecuencia debe estar el pulso de RF para que los protones absorban su energía?",
        "options": {
          "option:rtg-2026:s-rm:aula-01:rg:a": "Unos 42 MHz",
          "option:rtg-2026:s-rm:aula-01:rg:b": "Unos 128 MHz",
          "option:rtg-2026:s-rm:aula-01:rg:c": "Unos 64 MHz",
          "option:rtg-2026:s-rm:aula-01:rg:d": "Unos 6 MHz"
        },
        "feedback": {
          "correct": "42,6 MHz por tesla multiplicado por 1,5 T da unos 64 MHz: esa es la frecuencia a la que los protones absorben la energía.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un compañero afirma que toda pérdida de señal tras el pulso de RF puede revertirse. ¿Qué corrige esa frase?",
        "options": {
          "option:rtg-2026:s-rm:aula-01:rt:a": "Solo el desfase por campo no uniforme puede revertirse",
          "option:rtg-2026:s-rm:aula-01:rt:b": "Solo la parte de T2 puede revertirse, y el resto se pierde",
          "option:rtg-2026:s-rm:aula-01:rt:c": "Ninguna parte de la pérdida puede revertirse por ninguna causa",
          "option:rtg-2026:s-rm:aula-01:rt:d": "Toda pérdida se revierte si el campo principal es mayor"
        },
        "feedback": {
          "correct": "El desfase por campo magnético no uniforme puede revertirse. La parte de T2 proviene de interacciones aleatorias y es irreversible.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-rm:aula-02": {
      "hook": "Completa la frase: los golpes fuertes durante una serie provienen de las bobinas de...",
      "guided": {
        "prompt": "¿Qué parte del equipo explica los golpes fuertes que oye un paciente durante una serie?",
        "options": {
          "option:rtg-2026:s-rm:aula-02:rg:a": "El helio circulando dentro del imán",
          "option:rtg-2026:s-rm:aula-02:rg:b": "La bobina receptora al calentarse",
          "option:rtg-2026:s-rm:aula-02:rg:c": "Las bobinas de gradiente en cambio rápido",
          "option:rtg-2026:s-rm:aula-02:rg:d": "El campo principal al encender cada corte"
        },
        "feedback": {
          "correct": "Al encenderse y apagarse rápido, las bobinas de gradiente producen los golpes, por eso se usa protección auditiva.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Junto a la maqueta, un compañero pregunta: cuando termina una serie y cesan los golpes, ¿el imán principal deja de atraer objetos?",
        "options": {
          "option:rtg-2026:s-rm:aula-02:rt:a": "No: el campo principal es constante y el ruido es de gradientes",
          "option:rtg-2026:s-rm:aula-02:rt:b": "Sí: al cesar los golpes, la atracción cae hasta la siguiente serie",
          "option:rtg-2026:s-rm:aula-02:rt:c": "Sí: la atracción solo existe mientras el pulso de RF está activo",
          "option:rtg-2026:s-rm:aula-02:rt:d": "No: pero la atracción afecta solo al paciente en la mesa"
        },
        "feedback": {
          "correct": "Los golpes vienen de los gradientes, mientras que el campo principal está siempre activo. El silencio no elimina la atracción.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-rm:aula-03": {
      "hook": "Completa la frase: todo dispositivo con estado de seguridad desconocido se trata como...",
      "guided": {
        "prompt": "Una paciente lleva un monitor adherido al brazo y no sabe su modelo. ¿Cómo se resuelve?",
        "options": {
          "option:rtg-2026:s-rm:aula-03:rg:a": "Ella se quita el monitor sola y sigue a la preparación",
          "option:rtg-2026:s-rm:aula-03:rg:b": "Permanece fuera y el equipo evalúa el dispositivo",
          "option:rtg-2026:s-rm:aula-03:rg:c": "Buscas el modelo en internet y tomas la decisión",
          "option:rtg-2026:s-rm:aula-03:rg:d": "Continúa, pues el monitor es pequeño y está en el brazo"
        },
        "feedback": {
          "correct": "Un dispositivo desconocido se trata como inseguro. La paciente queda fuera mientras el equipo lo evalúa.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "El equipo evaluó el caso y autorizó a un acompañante a quedarse en la sala del imán durante la serie. ¿Qué protección corresponde ofrecerle?",
        "options": {
          "option:rtg-2026:s-rm:aula-03:rt:a": "Un delantal plomado, igual que en radiografía",
          "option:rtg-2026:s-rm:aula-03:rt:b": "Ninguna, porque el ruido afecta solo al paciente",
          "option:rtg-2026:s-rm:aula-03:rt:c": "Protección auditiva, igual que la que recibe el paciente",
          "option:rtg-2026:s-rm:aula-03:rt:d": "Guantes aislantes, por la RF dentro de la sala"
        },
        "feedback": {
          "correct": "El ruido es intenso y la protección debe reducirlo por debajo de 99 dB(A); se ofrece protección auditiva a todos en la sala.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-rm:aula-04": {
      "hook": "Completa la frase: en espín-eco, el pulso de 180° revierte el desfase causado por...",
      "guided": {
        "prompt": "¿Por qué espín-eco recupera parte de la señal que eco de gradiente pierde?",
        "options": {
          "option:rtg-2026:s-rm:aula-04:rg:a": "El pulso de 180° elimina toda la pérdida de señal por T2",
          "option:rtg-2026:s-rm:aula-04:rg:b": "El pulso de 90° impide que los núcleos se desfasen",
          "option:rtg-2026:s-rm:aula-04:rg:c": "El pulso de 180° revierte efectos de un campo no uniforme",
          "option:rtg-2026:s-rm:aula-04:rg:d": "El tren de ecos aumenta el campo magnético principal"
        },
        "feedback": {
          "correct": "El pulso de 180° revierte el desfase por campo no uniforme y devuelve los núcleos en fase en el tiempo de eco.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un compañero pregunta por qué espín-eco rápido suele durar menos que espín-eco convencional en el mismo ajuste. ¿Qué lo explica?",
        "options": {
          "option:rtg-2026:s-rm:aula-04:rt:a": "Cada repetición llena más de una línea del espacio k",
          "option:rtg-2026:s-rm:aula-04:rt:b": "Omite el pulso de 180° durante cada repetición",
          "option:rtg-2026:s-rm:aula-04:rt:c": "Aumenta la frecuencia de Larmor durante la serie",
          "option:rtg-2026:s-rm:aula-04:rt:d": "Usa solo el centro del espacio k y descarta los bordes"
        },
        "feedback": {
          "correct": "En un tren de ecos, cada eco llena una línea distinta. Llenar varias líneas por repetición acorta el tiempo total.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-rm:aula-05": {
      "hook": "Completa la frase: un corte más grueso implica un vóxel más grande y, con todo lo demás igual, más...",
      "guided": {
        "prompt": "Una tabla de estudio compara dos espesores de corte, con todo lo demás igual. ¿Qué cambia en la serie de corte más grueso?",
        "options": {
          "option:rtg-2026:s-rm:aula-05:rg:a": "Menos señal, con un vóxel más pequeño",
          "option:rtg-2026:s-rm:aula-05:rg:b": "Más ruido, con un vóxel más grande",
          "option:rtg-2026:s-rm:aula-05:rg:c": "La misma señal, con un vóxel igual",
          "option:rtg-2026:s-rm:aula-05:rg:d": "Más señal, con un vóxel más grande"
        },
        "feedback": {
          "correct": "Un corte más grueso agranda el vóxel, y un vóxel más grande da más señal. Los valores reales siguen viniendo del protocolo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Al comparar dos series didácticas, solo el TE se acorta. ¿Qué debes esperar para la señal y la ponderación en T2?",
        "options": {
          "option:rtg-2026:s-rm:aula-05:rt:a": "Menos señal y más ponderación en T2",
          "option:rtg-2026:s-rm:aula-05:rt:b": "Más señal y menos ponderación en T2",
          "option:rtg-2026:s-rm:aula-05:rt:c": "Más señal y más ponderación en T2",
          "option:rtg-2026:s-rm:aula-05:rt:d": "Menos señal y menos ponderación en T2"
        },
        "feedback": {
          "correct": "Un TE más corto da más señal, y como el TE controla la ponderación en T2, esta disminuye.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-rm:aula-06": {
      "hook": "Completa la frase: cuanto más profunda queda la anatomía respecto de la bobina, más la sensibilidad...",
      "guided": {
        "prompt": "¿Por qué en un ejercicio de rodilla la bobina se coloca pegada a la rodilla y no más lejos?",
        "options": {
          "option:rtg-2026:s-rm:aula-06:rg:a": "La sensibilidad cae al aumentar la distancia a la bobina",
          "option:rtg-2026:s-rm:aula-06:rg:b": "El campo magnético principal existe solo junto a la bobina",
          "option:rtg-2026:s-rm:aula-06:rg:c": "La bobina necesita calentarse para detectar señal",
          "option:rtg-2026:s-rm:aula-06:rg:d": "El ruido de gradientes sube al aumentar la distancia"
        },
        "feedback": {
          "correct": "La sensibilidad disminuye al crecer la distancia. Colocar la bobina cerca de la anatomía capta más señal.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Durante la práctica aparece un cable de monitorización sin etiqueta de compatibilidad en RM. ¿Cómo debe tratarse?",
        "options": {
          "option:rtg-2026:s-rm:aula-06:rt:a": "Como seguro, siempre que no forme ningún bucle",
          "option:rtg-2026:s-rm:aula-06:rt:b": "Como seguro, si pasa por el centro del túnel",
          "option:rtg-2026:s-rm:aula-06:rt:c": "Como inseguro, hasta que el equipo lo verifique",
          "option:rtg-2026:s-rm:aula-06:rt:d": "Como condicional, dentro de cualquier equipo de RM"
        },
        "feedback": {
          "correct": "El material de monitorización se trata como inseguro hasta ser verificado. Verificarlo corresponde al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-rm:aula-07": {
      "hook": "Completa la frase: el metal suele dejar un vacío de señal y...",
      "guided": {
        "prompt": "¿Qué descripción coincide con la marca de metal en una serie didáctica?",
        "options": {
          "option:rtg-2026:s-rm:aula-07:rg:a": "Un patrón cuadriculado en toda la imagen",
          "option:rtg-2026:s-rm:aula-07:rg:b": "Un vacío de señal con distorsión alrededor",
          "option:rtg-2026:s-rm:aula-07:rg:c": "Bandas que aparecen solo en interfaces grasas",
          "option:rtg-2026:s-rm:aula-07:rg:d": "Anatomía repetida a lo largo del borde opuesto"
        },
        "feedback": {
          "correct": "El metal anula la señal y distorsiona el área vecina, y la marca suele ser mayor en eco de gradiente.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En un turno de mañana, dos series descritas muestran un patrón cuadriculado en toda la imagen. ¿Qué causa vincula esta lección a esa marca?",
        "options": {
          "option:rtg-2026:s-rm:aula-07:rt:a": "Anatomía fuera del campo de visión",
          "option:rtg-2026:s-rm:aula-07:rt:b": "Metal dentro del bolsillo del paciente",
          "option:rtg-2026:s-rm:aula-07:rt:c": "Movimiento del paciente en la mesa",
          "option:rtg-2026:s-rm:aula-07:rt:d": "Estática proveniente de ropa o mantas"
        },
        "feedback": {
          "correct": "El patrón cuadriculado se vincula con pico de ruido por estática en ropa o mantas. Informa lo visto al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-rm:aula-08": {
      "hook": "Completa la frase: ante cualquier duda sobre implante, dispositivo, metal o embarazo, la persona permanece...",
      "guided": {
        "prompt": "Una paciente recuerda, ya con la bata del paciente puesta, que podría estar embarazada. ¿Qué corresponde hacer?",
        "options": {
          "option:rtg-2026:s-rm:aula-08:rg:a": "Entra, porque el formulario ya estaba completado",
          "option:rtg-2026:s-rm:aula-08:rg:b": "Decides con ella si el examen es seguro hoy",
          "option:rtg-2026:s-rm:aula-08:rg:c": "Permanece fuera de la sala y se avisa al equipo",
          "option:rtg-2026:s-rm:aula-08:rg:d": "Anotas las semanas y sigues con la preparación"
        },
        "feedback": {
          "correct": "El posible embarazo debe informarse al equipo, que evalúa el examen. La paciente queda fuera hasta su respuesta.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En un simulacro del plan de emergencia, suena el monitor de oxígeno y hay helio en la sala. Todos salieron. Duda quiere apagar la ventilación para que el gas no se extienda. ¿Qué coincide con la lección de quench?",
        "options": {
          "option:rtg-2026:s-rm:aula-08:rt:a": "No tocar la ventilación y seguir al equipo",
          "option:rtg-2026:s-rm:aula-08:rt:b": "Apagar la ventilación, tal como sugirió Duda",
          "option:rtg-2026:s-rm:aula-08:rt:c": "Abrir la puerta y entrar a medir el oxígeno",
          "option:rtg-2026:s-rm:aula-08:rt:d": "Volver a la sala en cuanto deje de sonar la alarma"
        },
        "feedback": {
          "correct": "Tocar la ventilación y decidir el reingreso no son tareas estudiantiles. Quédate fuera y sigue el plan con el equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
