// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_S_TC_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:s-tc",
  "unitId": "unit:rtg-2026:s-tc",
  "contentVersion": "rtg-2026-s-tc-v1",
  "locale": "es",
  "materialSha256": "c24e61ee975c7e53611aeed1d6c11f12486393df4a090e238b8728a51c43c2c4",
  "presentation": {
    "title": "Profundización en tomografía computarizada",
    "description": "Profundiza en la TC en simulación supervisada: instrumentación, parámetros, reconstrucción, preparación, artefactos y comparación de series descritas. No acredita operación real.",
    "unitTitle": "Profundización en tomografía computarizada",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Profundización en tomografía computarizada."
    }
  },
  "activities": {
    "activity:rtg-2026:s-tc:aula-01": {
      "step:rtg-2026:s-tc:aula-01:abertura": {
        "kind": "presentation",
        "title": "Revisión seccional y seguridad",
        "body": "Hoy verificarás lado, plano y valores HU en una serie y sabrás qué comunicar al equipo antes de continuar.",
        "dialogue": {
          "setting": "Laboratorio de TC simulado, inicio del turno",
          "lines": [
            {
              "text": "Caio, hace tiempo que no reviso TC. Abro una serie y enseguida olvido qué lado estoy mirando."
            },
            {
              "text": "Es normal. Antes de mirar cualquier detalle, vuelvo a lo básico: lado, plano y número. Y la sala tiene sus propias normas."
            },
            {
              "text": "Si una de esas comprobaciones no cuadra, ¿qué va primero: corregirla o avisar a alguien?"
            }
          ]
        }
      },
      "step:rtg-2026:s-tc:aula-01:conceito": {
        "kind": "presentation",
        "title": "Lado, plano, número y normas de sala",
        "body": "Lado: el observador está a los pies de la mesa; el lado derecho del paciente aparece a la izquierda de la pantalla. Plano: coronal y sagital salen de datos axiales, sin nueva exposición. Número: pulmón de -950 a -650 HU, grasa cerca de -100, tejido blando de 25 a 50 según el órgano y hueso en cientos de HU o más. Normas de sala: un paciente por vez; acompañante solo si es imprescindible, adulto voluntario, orientado, protegido y no embarazado; evitar niños si hay otro adulto; informar posible embarazo antes. Si algo no cuadra: detente, describe sin interpretar, avisa al equipo y sigue su orientación.",
        "keyPoints": [
          "El lado derecho del paciente aparece a la izquierda de la pantalla.",
          "Los planos coronal y sagital salen de los datos axiales, sin nueva exposición.",
          "Si algo no cuadra: detente, describe, avisa al equipo y sigue su orientación."
        ]
      },
      "interaction:rtg-2026:s-tc:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En M10 aprendiste la convención de la serie axial. Con el observador a los pies de la mesa, ¿dónde aparece el lado derecho del paciente?",
        "help": "Imagínate de pie a los pies de la mesa, frente a alguien acostado en decúbito supino.",
        "feedback": {
          "correct": "Exacto. Quien observa mira desde los pies hacia la cabeza, por lo que el lado derecho del paciente queda a su izquierda.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En M10 aprendiste la convención de la serie axial. Con el observador a los pies de la mesa, ¿dónde aparece el lado derecho del paciente?",
        "options": {
          "option:rtg-2026:s-tc:aula-01:i1:a": {
            "label": "A la derecha de la pantalla",
            "explanation": "Esa posición contradice la convención. Recuerda: quien observa mira desde los pies de la mesa, de frente al paciente."
          },
          "option:rtg-2026:s-tc:aula-01:i1:b": {
            "label": "A la izquierda de la pantalla",
            "explanation": "Exacto. Quien observa mira desde los pies hacia la cabeza, por lo que el lado derecho del paciente queda a su izquierda."
          },
          "option:rtg-2026:s-tc:aula-01:i1:c": {
            "label": "En la parte superior de la pantalla",
            "explanation": "La lateralidad del paciente no se lee en el borde superior de la pantalla. Revisa los bordes laterales."
          },
          "option:rtg-2026:s-tc:aula-01:i1:d": {
            "label": "En la parte inferior de la pantalla",
            "explanation": "La pregunta trata de derecha e izquierda del paciente, que se leen en los bordes laterales, no abajo."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Estás verificando valores de referencia en una serie sin contraste de práctica. Relaciona cada material con el valor enseñado en esta lección.",
        "help": "Empieza por los dos extremos de la escala: el material con más aire y el más denso.",
        "feedback": {
          "correct": "Escala repasada: el pulmón muy por debajo de cero, la grasa algo por debajo, el tejido blando un poco por encima y el hueso muy por encima.",
          "incorrect": "Revisa el orden en la escala: los materiales con más aire quedan más abajo de cero y los más densos quedan más arriba."
        },
        "prompt": "Estás verificando valores de referencia en una serie sin contraste de práctica. Relaciona cada material con el valor enseñado en esta lección.",
        "pairs": {
          "pair:rtg-2026:s-tc:aula-01:i2:1": {
            "left": "Pulmón",
            "right": "Entre -950 y -650 HU"
          },
          "pair:rtg-2026:s-tc:aula-01:i2:2": {
            "left": "Grasa",
            "right": "Cerca de -100 HU"
          },
          "pair:rtg-2026:s-tc:aula-01:i2:3": {
            "left": "Tejido blando",
            "right": "Entre 25 y 50 HU"
          },
          "pair:rtg-2026:s-tc:aula-01:i2:4": {
            "left": "Hueso",
            "right": "Cientos de HU o más"
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Una comprobación no cuadra en la estación de práctica. Ordena las acciones según lo enseñado en esta lección.",
        "help": "Piensa en qué impide que el error se propague y qué necesita el equipo antes de poder ayudarte.",
        "feedback": {
          "correct": "Esa es la secuencia: detenerse primero, describir sin interpretar, llevarlo al equipo y continuar solo con orientación.",
          "incorrect": "Vuelve a revisar: nada avanza antes de detenerse, y continuar es siempre el último paso, después de recibir orientación."
        },
        "prompt": "Una comprobación no cuadra en la estación de práctica. Ordena las acciones según lo enseñado en esta lección.",
        "items": {
          "item:rtg-2026:s-tc:aula-01:i3:3": "Llevar la descripción al equipo",
          "item:rtg-2026:s-tc:aula-01:i3:2": "Describir lo que viste, sin interpretar",
          "item:rtg-2026:s-tc:aula-01:i3:1": "Detener lo que estabas haciendo",
          "item:rtg-2026:s-tc:aula-01:i3:4": "Continuar solo con la orientación recibida"
        }
      },
      "interaction:rtg-2026:s-tc:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué debes hacer ahora?",
        "help": "¿Qué exige la norma de sala ante un posible embarazo y quién debe saberlo?",
        "feedback": {
          "correct": "Exacto. El posible embarazo debe informarse antes del examen. El equipo lo evalúa y tú aseguras que el dato les llegue.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué debes hacer ahora?",
        "context": "En simulación, la paciente ficticia Sra. Marta ya está en la mesa y dice: \"Tengo retraso menstrual. ¿Puede haber algún problema?\". La historia clínica ficticia no incluye este dato y el examen está listo en la consola.",
        "options": {
          "option:rtg-2026:s-tc:aula-01:i4:a": {
            "label": "Seguir adelante, pues la solicitud ya autorizó la exploración",
            "explanation": "La solicitud se emitió sin este dato. Sigue la norma de sala: un posible embarazo debe llegar al equipo antes de la exploración."
          },
          "option:rtg-2026:s-tc:aula-01:i4:b": {
            "label": "Decirle que la dosis de TC es baja y seguir con la preparación",
            "explanation": "Tranquilizarla con un juicio de riesgo no es tu función. Haz una pausa y lleva lo que dijo al equipo que puede evaluarlo."
          },
          "option:rtg-2026:s-tc:aula-01:i4:c": {
            "label": "Cancelar el examen y pedirle que regrese otro día",
            "explanation": "Cancelar también es decidir por tu cuenta. Revisa tu función: detener la preparación y avisar al equipo."
          },
          "option:rtg-2026:s-tc:aula-01:i4:d": {
            "label": "Pausar la preparación y avisar al equipo antes de exponer",
            "explanation": "Exacto. El posible embarazo debe informarse antes del examen. El equipo lo evalúa y tú aseguras que el dato les llegue."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces con esta serie?",
        "help": "Compara las letras con la convención axial y piensa quién puede verificar la discrepancia.",
        "feedback": {
          "correct": "Exacto. Los marcadores contradicen la convención y la lateralidad del paciente está en juego. Tú describes; el equipo verifica.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces con esta serie?",
        "context": "En la estación de práctica, una serie axial de hombro muestra la letra L a la izquierda de la pantalla y la R a la derecha. R marca el lado derecho del paciente; L, el izquierdo. La solicitud ficticia pide el hombro izquierdo y la serie está lista para archivar.",
        "options": {
          "option:rtg-2026:s-tc:aula-01:i5:a": {
            "label": "Describir las letras invertidas al equipo y esperar antes de archivar",
            "explanation": "Exacto. Los marcadores contradicen la convención y la lateralidad del paciente está en juego. Tú describes; el equipo verifica."
          },
          "option:rtg-2026:s-tc:aula-01:i5:b": {
            "label": "Voltear la imagen en la estación y archivar la serie ya corregida",
            "explanation": "Voltearla por tu cuenta puede crear un error de lado en vez de corregirlo. Detente y lleva la discrepancia al equipo."
          },
          "option:rtg-2026:s-tc:aula-01:i5:c": {
            "label": "Archivarla, ya que la región anatómica coincide con la solicitud",
            "explanation": "La región coincide, pero la lateralidad no está confirmada. Revisa la convención: las letras están invertidas."
          },
          "option:rtg-2026:s-tc:aula-01:i5:d": {
            "label": "Cambiar el lado en la solicitud para que coincida con lo que parece",
            "explanation": "Nunca se modifica una solicitud por suposición. Sigue la secuencia: detenerse, describir e informar al equipo."
          }
        }
      },
      "step:rtg-2026:s-tc:aula-01:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Puedes revisar lado, plano y valores HU en una serie descrita y reconocer cuándo una norma de sala exige detenerse, describir y avisar al equipo.",
        "dialogue": {
          "lines": [
            {
              "text": "Repasar lo básico antes de avanzar le ahorra al equipo muchas sorpresas."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-tc:aula-02": {
      "step:rtg-2026:s-tc:aula-02:abertura": {
        "kind": "presentation",
        "title": "Instrumentación y adquisición",
        "body": "Hoy seguirás la trayectoria del haz de rayos X desde el tubo hasta los detectores y explicarás qué compara el factor de paso (pitch).",
        "dialogue": {
          "setting": "Maqueta del tomógrafo en el laboratorio",
          "lines": [
            {
              "text": "La maqueta tiene filtro, colimador, detector... Memoricé los nombres, pero sigo confundiendo qué hace cada pieza."
            },
            {
              "text": "Memorizar nombres no sirve de mucho. Yo sigo la trayectoria del haz, pieza por pieza. Así es mucho más difícil perderse."
            },
            {
              "text": "Entonces, antes de que el haz llegue al paciente, ¿qué cambió ya en él?"
            }
          ]
        }
      },
      "step:rtg-2026:s-tc:aula-02:conceito": {
        "kind": "presentation",
        "title": "La trayectoria del haz y el pitch",
        "body": "Sigue la trayectoria del haz. El tubo produce los rayos X; tensión y corriente fijan su intensidad. El filtro retira fotones de baja energía, reduciendo dosis y endurecimiento del haz. El colimador reduce la radiación dispersa y define haz y espesor de corte. Los detectores convierten los rayos X en señal y el equipo reconstruye los cortes. Tubo y detectores giran dentro del gantry. En modo helicoidal, la mesa avanza mientras el conjunto gira. El factor de paso (pitch) divide el desplazamiento de la mesa por rotación entre la anchura del haz: 1 sin solapamiento; menor que 1 solapa; mayor que 1 deja intervalos.",
        "keyPoints": [
          "Tubo, filtro, colimador, detectores y sistema de reconstrucción.",
          "Colimador: forma del haz y espesor de corte.",
          "Pitch: desplazamiento de la mesa por rotación dividido entre anchura del haz."
        ]
      },
      "interaction:rtg-2026:s-tc:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En M10 viste la geometría de la TC. ¿Qué ocurre con el tubo de rayos X y los detectores durante la adquisición?",
        "help": "Piensa en cómo el tomógrafo obtiene mediciones desde muchos ángulos alrededor del cuerpo.",
        "feedback": {
          "correct": "Exacto. El gantry aloja ambos componentes y giran juntos alrededor del paciente.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En M10 viste la geometría de la TC. ¿Qué ocurre con el tubo de rayos X y los detectores durante la adquisición?",
        "options": {
          "option:rtg-2026:s-tc:aula-02:i1:a": {
            "label": "Giran alrededor del paciente dentro del gantry",
            "explanation": "Exacto. El gantry aloja ambos componentes y giran juntos alrededor del paciente."
          },
          "option:rtg-2026:s-tc:aula-02:i1:b": {
            "label": "Quedan quietos mientras solo avanza la mesa",
            "explanation": "La mesa puede desplazarse, pero las mediciones desde muchos ángulos provienen de la rotación. Repasa M10."
          },
          "option:rtg-2026:s-tc:aula-02:i1:c": {
            "label": "Solo gira el tubo y los detectores van en la mesa",
            "explanation": "Los detectores no van en la mesa: están dentro del gantry junto con el tubo de rayos X."
          },
          "option:rtg-2026:s-tc:aula-02:i1:d": {
            "label": "Giran en sentidos opuestos fuera del gantry",
            "explanation": "Ambos están dentro del gantry y giran juntos como un único conjunto. Vuelve a comprobarlo."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Predice con este esquema: en una rotación, la mesa recorre el doble de la anchura del haz. ¿Cuál es el pitch?",
        "help": "Plantea la fracción: ¿qué distancia va arriba y cuál va abajo?",
        "feedback": {
          "correct": "Exacto. El pitch divide el desplazamiento de la mesa entre la anchura del haz. Es un cálculo del esquema, no un ajuste para aplicar.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Predice con este esquema: en una rotación, la mesa recorre el doble de la anchura del haz. ¿Cuál es el pitch?",
        "options": {
          "option:rtg-2026:s-tc:aula-02:i2:a": {
            "label": "0,5, media anchura de haz por rotación",
            "explanation": "Esa relación está invertida. La mesa recorre más de una anchura de haz, así que el resultado es mayor que 1."
          },
          "option:rtg-2026:s-tc:aula-02:i2:b": {
            "label": "1, una anchura de haz por rotación",
            "explanation": "Un pitch de 1 significa que la mesa recorre exactamente una anchura de haz. Aquí recorre el doble."
          },
          "option:rtg-2026:s-tc:aula-02:i2:c": {
            "label": "4, el doble de la anchura al cuadrado",
            "explanation": "El pitch es una división simple, sin elevar al cuadrado. Recuerda: desplazamiento por rotación dividido entre anchura del haz."
          },
          "option:rtg-2026:s-tc:aula-02:i2:d": {
            "label": "2, dos anchuras de haz por rotación",
            "explanation": "Exacto. El pitch divide el desplazamiento de la mesa entre la anchura del haz. Es un cálculo del esquema, no un ajuste para aplicar."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada componente del tomógrafo con la función enseñada en esta lección.",
        "help": "Pregúntate por cada pieza: ¿moldea el haz, lo mide o aloja el conjunto?",
        "feedback": {
          "correct": "Mapa completo: el filtro ajusta la energía del haz, el colimador define su geometría, los detectores miden y el gantry aloja el conjunto.",
          "incorrect": "Repasa la trayectoria del haz. El filtro y el colimador actúan antes de medir, los detectores miden y el gantry es la estructura."
        },
        "prompt": "Relaciona cada componente del tomógrafo con la función enseñada en esta lección.",
        "pairs": {
          "pair:rtg-2026:s-tc:aula-02:i3:1": {
            "left": "Filtro",
            "right": "Retira fotones de baja energía"
          },
          "pair:rtg-2026:s-tc:aula-02:i3:2": {
            "left": "Colimador",
            "right": "Define el haz y el espesor de corte"
          },
          "pair:rtg-2026:s-tc:aula-02:i3:3": {
            "left": "Detectores",
            "right": "Convierten los rayos X en señal"
          },
          "pair:rtg-2026:s-tc:aula-02:i3:4": {
            "left": "Gantry",
            "right": "Aloja el tubo y los detectores"
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Sigue el haz en el orden enseñado en esta lección, desde la producción de rayos X hasta el corte reconstruido.",
        "help": "Empieza donde se producen los rayos X y termina con lo que aparece en pantalla.",
        "feedback": {
          "correct": "Trayectoria correcta: el haz nace en el tubo, se filtra y se colima, llega a los detectores y se convierte en corte en el equipo.",
          "incorrect": "Revisa de nuevo: el corte es el último paso y depende de la señal, que depende del haz. Empieza en el tubo y avanza."
        },
        "prompt": "Sigue el haz en el orden enseñado en esta lección, desde la producción de rayos X hasta el corte reconstruido.",
        "items": {
          "item:rtg-2026:s-tc:aula-02:i4:5": "El equipo reconstruye los cortes",
          "item:rtg-2026:s-tc:aula-02:i4:4": "Los detectores convierten los rayos en señal",
          "item:rtg-2026:s-tc:aula-02:i4:1": "El tubo produce los rayos X",
          "item:rtg-2026:s-tc:aula-02:i4:2": "El filtro retira fotones de baja energía",
          "item:rtg-2026:s-tc:aula-02:i4:3": "El colimador define el haz"
        }
      },
      "interaction:rtg-2026:s-tc:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces con el registro del equipo?",
        "help": "¿Quién en el servicio debe saberlo y en qué momento?",
        "feedback": {
          "correct": "Exacto. Cualquier circunstancia que pueda afectar la calidad o la seguridad se informa de inmediato. Qué hacer con el tomógrafo lo decide el servicio.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces con el registro del equipo?",
        "context": "En simulación, el registro del tomógrafo ficticio indica que la prueba de constancia, verificación rutinaria de los parámetros del equipo, está vencida. Caio aún no llega y el grupo quiere empezar enseguida.",
        "options": {
          "option:rtg-2026:s-tc:aula-02:i5:a": {
            "label": "Ignorar el registro y empezar, pues la práctica es sencilla",
            "explanation": "El registro señala algo que puede afectar la calidad, sea sencilla o no la práctica. Infórmalo antes de empezar."
          },
          "option:rtg-2026:s-tc:aula-02:i5:b": {
            "label": "No iniciar e informar la anotación del registro a supervisión",
            "explanation": "Exacto. Cualquier circunstancia que pueda afectar la calidad o la seguridad se informa de inmediato. Qué hacer con el tomógrafo lo decide el servicio."
          },
          "option:rtg-2026:s-tc:aula-02:i5:c": {
            "label": "Realizar una prueba por mi cuenta y anotar el resultado",
            "explanation": "Probar y registrar por tu cuenta crea un dato sin respaldo. Lleva el registro a supervisión."
          },
          "option:rtg-2026:s-tc:aula-02:i5:d": {
            "label": "Empezar igual y revisar después si la imagen se ve bien",
            "explanation": "Una imagen de buen aspecto no sustituye una prueba de constancia. Recuerda lo esperado: informar el hallazgo de inmediato."
          }
        }
      },
      "step:rtg-2026:s-tc:aula-02:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Puedes seguir el haz pieza por pieza, indicar qué hace cada componente y leer el pitch como la relación entre el desplazamiento de la mesa y la anchura del haz.",
        "dialogue": {
          "lines": [
            {
              "text": "En la sala, conocer la trayectoria del haz hace mucho más fácil entender cada alerta del sistema."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-tc:aula-03": {
      "step:rtg-2026:s-tc:aula-03:abertura": {
        "kind": "presentation",
        "title": "Parámetros, calidad de imagen e indicadores de dosis",
        "body": "Hoy predecirás cómo mAs, kV, pitch y espesor de corte cambian el ruido, la visibilidad del yodo y los indicadores de dosis sin modificar ajustes.",
        "dialogue": {
          "setting": "Aula, informes de dosis ficticios sobre la mesa",
          "lines": [
            {
              "text": "Si más corriente del tubo da menos ruido, ¿por qué no ponerla siempre al máximo?"
            },
            {
              "text": "Buena pregunta. ¿Qué más sube junto con la corriente del tubo? ¿Y quién define ese equilibrio en el servicio?"
            },
            {
              "text": "Miremos cada ajuste así: qué gana y qué cuesta."
            }
          ]
        }
      },
      "step:rtg-2026:s-tc:aula-03:conceito": {
        "kind": "presentation",
        "title": "Cada ajuste tiene un costo",
        "body": "Cada ajuste implica un compromiso, y el protocolo aprobado del servicio define los valores. Más mA o mAs dan menos ruido y más dosis. Solo en este esquema, a igualdad de lo demás, cuadruplicar la corriente duplica la relación señal-ruido y cuadruplica la dosis. Más kV tiende a dar menos ruido con más dosis; menos kV hace más visible el yodo. CTDIvol es CTDIw dividido entre el pitch: con igual CTDIw, mayor pitch da menor CTDIvol; menor pitch produce menos artefacto de interpolación. Cortes más finos dan más detalle y más ruido. CTDIvol y DLP indican el rendimiento del equipo, no la dosis del paciente.",
        "keyPoints": [
          "Más mAs: menos ruido, más dosis.",
          "Menos kV: el yodo se vuelve más visible.",
          "CTDIvol y DLP indican la salida del tomógrafo, no la dosis del paciente."
        ]
      },
      "interaction:rtg-2026:s-tc:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En M10 viste el DLP en el informe de dosis. ¿Cómo se relaciona con el CTDIvol?",
        "help": "La unidad del DLP es mGy·cm. ¿De dónde sale ese cm?",
        "feedback": {
          "correct": "Exacto. Por eso un rango de exploración más largo aumenta el DLP aunque el CTDIvol no cambie.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En M10 viste el DLP en el informe de dosis. ¿Cómo se relaciona con el CTDIvol?",
        "options": {
          "option:rtg-2026:s-tc:aula-03:i1:a": {
            "label": "Es el CTDIvol dividido entre el pitch",
            "explanation": "Esa división ocurre un paso antes: CTDIw dividido entre el pitch da el CTDIvol. Revisa qué entra en el DLP."
          },
          "option:rtg-2026:s-tc:aula-03:i1:b": {
            "label": "Es el CTDIvol más el ruido de la serie",
            "explanation": "El ruido describe la calidad de imagen y no forma parte del DLP. Mira la unidad mGy·cm como pista."
          },
          "option:rtg-2026:s-tc:aula-03:i1:c": {
            "label": "Es el CTDIvol por la longitud de exploración",
            "explanation": "Exacto. Por eso un rango de exploración más largo aumenta el DLP aunque el CTDIvol no cambie."
          },
          "option:rtg-2026:s-tc:aula-03:i1:d": {
            "label": "Es el CTDIvol ajustado al peso del paciente",
            "explanation": "Estos indicadores no consideran el tamaño del paciente. Recuerda: describen la salida del tomógrafo."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Haz una predicción. En un maniquí, solo sube la corriente del tubo mientras todo lo demás permanece igual. ¿Qué cambia?",
        "help": "Piensa en cuántos fotones llegan al detector cuando aumenta la corriente del tubo.",
        "feedback": {
          "correct": "Exacto. Más fotones mejoran la relación señal-ruido y la dosis sube junto con la corriente del tubo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Haz una predicción. En un maniquí, solo sube la corriente del tubo mientras todo lo demás permanece igual. ¿Qué cambia?",
        "options": {
          "option:rtg-2026:s-tc:aula-03:i2:a": {
            "label": "Menos ruido y más dosis",
            "explanation": "Exacto. Más fotones mejoran la relación señal-ruido y la dosis sube junto con la corriente del tubo."
          },
          "option:rtg-2026:s-tc:aula-03:i2:b": {
            "label": "Más ruido y menos dosis",
            "explanation": "Ese es el sentido opuesto: ocurriría si bajara la corriente del tubo. Revisa ambas flechas."
          },
          "option:rtg-2026:s-tc:aula-03:i2:c": {
            "label": "Menos ruido y menos dosis",
            "explanation": "Reducir el ruido tiene un costo. La dosis no baja cuando aumenta la corriente del tubo."
          },
          "option:rtg-2026:s-tc:aula-03:i2:d": {
            "label": "Más ruido y más dosis",
            "explanation": "La dosis sí sube, pero el ruido baja porque llegan más fotones al detector."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada cambio con el efecto enseñado en esta lección, manteniendo todo lo demás igual.",
        "help": "Para cada cambio, pregúntate: ¿qué mejora y qué cuesta?",
        "feedback": {
          "correct": "Las cuatro relaciones están claras. Explican lo que observas, mientras el protocolo aprobado define los valores.",
          "incorrect": "Toma una flecha a la vez. Empieza por mAs y cortes finos, y luego ubica kV y pitch."
        },
        "prompt": "Relaciona cada cambio con el efecto enseñado en esta lección, manteniendo todo lo demás igual.",
        "pairs": {
          "pair:rtg-2026:s-tc:aula-03:i3:1": {
            "left": "Más mAs",
            "right": "Menos ruido y más dosis"
          },
          "pair:rtg-2026:s-tc:aula-03:i3:2": {
            "left": "Menos kV",
            "right": "Yodo más visible"
          },
          "pair:rtg-2026:s-tc:aula-03:i3:3": {
            "left": "Mayor pitch, igual CTDIw",
            "right": "Menor CTDIvol"
          },
          "pair:rtg-2026:s-tc:aula-03:i3:4": {
            "left": "Corte más fino",
            "right": "Más detalle y más ruido"
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué orientación le das a Duda?",
        "help": "¿El índice describe al paciente o al tomógrafo? ¿Y quién responde al Sr. Jorge?",
        "feedback": {
          "correct": "Exacto. El CTDIvol es un índice de salida para comparar, no su dosis absorbida, que también depende del tamaño corporal. Su pregunta corresponde al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué orientación le das a Duda?",
        "context": "En simulación, Duda lee el informe de dosis de una serie y ve el CTDIvol. El paciente simulado Sr. Jorge pregunta: \"¿Cuánta radiación recibí?\". Duda está a punto de leerle ese número.",
        "options": {
          "option:rtg-2026:s-tc:aula-03:i4:a": {
            "label": "El índice indica salida del equipo: llevar su duda al equipo",
            "explanation": "Exacto. El CTDIvol es un índice de salida para comparar, no su dosis absorbida, que también depende del tamaño corporal. Su pregunta corresponde al equipo."
          },
          "option:rtg-2026:s-tc:aula-03:i4:b": {
            "label": "Darle el valor de CTDIvol, pues es la dosis que recibió",
            "explanation": "El CTDIvol no es la dosis de la persona en la mesa. Repasa qué describe el índice y remite su duda al equipo."
          },
          "option:rtg-2026:s-tc:aula-03:i4:c": {
            "label": "Sumar CTDIvol y DLP y decirle el resultado total",
            "explanation": "Sumar ambos valores no tiene sentido físico, y estimar la dosis del paciente no es función de estudiante."
          },
          "option:rtg-2026:s-tc:aula-03:i4:d": {
            "label": "Decirle que la dosis fue cero para que no se preocupe",
            "explanation": "Eso no sería cierto. Acompañarlo implica escuchar y trasladar su pregunta al equipo sin inventar cifras."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué diferencia técnica explica esto?",
        "help": "Escribe el DLP como un producto. Si un factor es igual, ¿cuál queda?",
        "feedback": {
          "correct": "Exacto. Con el mismo CTDIvol, la longitud de exploración es el factor restante que explica un DLP más alto.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué diferencia técnica explica esto?",
        "context": "Dos series simuladas de la misma región tienen el mismo CTDIvol. La serie B tiene un DLP mucho mayor que la serie A. Los valores de mAs, kV y pitch son idénticos en ambos informes.",
        "options": {
          "option:rtg-2026:s-tc:aula-03:i5:a": {
            "label": "La serie B se mostró con una ventana más ancha",
            "explanation": "La ventana es un ajuste de visualización y no entra en ningún indicador de dosis. Revisa qué compone el DLP."
          },
          "option:rtg-2026:s-tc:aula-03:i5:b": {
            "label": "La serie B utilizó un pitch mucho mayor",
            "explanation": "El caso indica que el pitch es el mismo. Además, el pitch afecta al CTDIvol, que es idéntico en ambas series."
          },
          "option:rtg-2026:s-tc:aula-03:i5:c": {
            "label": "La serie B cubrió un rango de exploración mayor",
            "explanation": "Exacto. Con el mismo CTDIvol, la longitud de exploración es el factor restante que explica un DLP más alto."
          },
          "option:rtg-2026:s-tc:aula-03:i5:d": {
            "label": "La serie B presenta menos ruido en la imagen",
            "explanation": "El ruido es una característica de calidad de imagen y no entra en la fórmula del DLP. Revisa sus dos factores."
          }
        }
      },
      "step:rtg-2026:s-tc:aula-03:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Puedes predecir cómo se relacionan mAs, kV, pitch, espesor de corte e indicadores de dosis, y separar lo que el informe dice del equipo de lo que no dice del paciente.",
        "dialogue": {
          "lines": [
            {
              "text": "Entender la relación te corresponde a ti. Cambiar el valor corresponde al protocolo aprobado y al equipo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-tc:aula-04": {
      "step:rtg-2026:s-tc:aula-04:abertura": {
        "kind": "presentation",
        "title": "Reconstrucción y visualización en profundidad",
        "body": "Hoy compararás kernel, método de reconstrucción y campo de visión mostrado en series descritas y explicarás qué cambia.",
        "dialogue": {
          "setting": "Estación de visualización del laboratorio",
          "lines": [
            {
              "text": "Dos series de la misma exploración de práctica: una se ve suave y la otra granulada con bordes muy definidos. Misma ventana. ¿Qué cambió?"
            },
            {
              "text": "Revisa la etiqueta del filtro de reconstrucción. Yo siempre miro eso antes de pensar en radiación."
            },
            {
              "text": "Si solo hubo una adquisición, ¿qué tipo de diferencia existe entre ambas?"
            }
          ]
        }
      },
      "step:rtg-2026:s-tc:aula-04:conceito": {
        "kind": "presentation",
        "title": "Kernel, método y campo de visión",
        "body": "El equipo convierte las mediciones en cortes. La retroproyección filtrada sigue usándose; la reconstrucción iterativa compara proyecciones calculadas con datos medidos y reduce el ruido; la reconstrucción por aprendizaje profundo también reduce ruido y artefactos. El filtro de reconstrucción, o kernel, equilibra detalle y ruido: un kernel suave da menos ruido y menos detalle, común para tejidos blandos; un kernel nítido da más detalle y, en comparación, más ruido, común para hueso. Aumentar el campo de visión mostrado agranda los píxeles y baja la resolución espacial. Si falta una reconstrucción requerida, describe la falta al equipo y pregunta cómo proceder.",
        "keyPoints": [
          "Kernel suave: menos ruido, menos detalle.",
          "Kernel nítido: más detalle, más ruido, común para hueso.",
          "Mayor campo de visión mostrado: píxel más grande, menor resolución."
        ]
      },
      "interaction:rtg-2026:s-tc:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recordando la lección anterior: una adquisición se reconstruye con cortes más finos. ¿Qué tiende a ocurrir?",
        "help": "Piensa en cuánto tejido y cuánta señal caben en un vóxel fino.",
        "feedback": {
          "correct": "Exacto. Un vóxel más fino mezcla menos tejidos y recoge menos señal.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recordando la lección anterior: una adquisición se reconstruye con cortes más finos. ¿Qué tiende a ocurrir?",
        "options": {
          "option:rtg-2026:s-tc:aula-04:i1:a": {
            "label": "Menos detalle y menos ruido",
            "explanation": "Ese es el efecto de cortes más gruesos. Revisa qué cambia dentro de un vóxel más fino."
          },
          "option:rtg-2026:s-tc:aula-04:i1:b": {
            "label": "Más detalle y más ruido",
            "explanation": "Exacto. Un vóxel más fino mezcla menos tejidos y recoge menos señal."
          },
          "option:rtg-2026:s-tc:aula-04:i1:c": {
            "label": "Más detalle y menos ruido",
            "explanation": "El detalle mejora, pero baja la señal por vóxel y sube el ruido. No se obtienen ambas mejoras juntas."
          },
          "option:rtg-2026:s-tc:aula-04:i1:d": {
            "label": "Menos detalle y más ruido",
            "explanation": "Los cortes finos no pierden detalle; mezclan menos tejidos. Revisa ambas flechas."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Haz una predicción. Dos series de práctica comparten adquisición y ventana: una usa kernel suave y la otra kernel nítido. ¿Qué tenderá a mostrar la serie con kernel nítido?",
        "help": "El kernel actúa después de la adquisición. ¿Qué cambia a cambio de qué?",
        "feedback": {
          "correct": "Exacto. Un kernel nítido aumenta la resolución espacial y, en comparación, hace que el fondo se vea más granulado.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Haz una predicción. Dos series de práctica comparten adquisición y ventana: una usa kernel suave y la otra kernel nítido. ¿Qué tenderá a mostrar la serie con kernel nítido?",
        "options": {
          "option:rtg-2026:s-tc:aula-04:i2:a": {
            "label": "Menos detalle y menos ruido",
            "explanation": "Eso describe al kernel suave. Revisa ambos lados del compromiso."
          },
          "option:rtg-2026:s-tc:aula-04:i2:b": {
            "label": "Más detalle y menor dosis",
            "explanation": "El kernel actúa en la reconstrucción y aquí solo hay una adquisición. Revisa qué intercambia realmente."
          },
          "option:rtg-2026:s-tc:aula-04:i2:c": {
            "label": "Más ruido y mayor dosis",
            "explanation": "La adquisición es idéntica, así que la dosis no cambia. Busca qué intercambia el kernel."
          },
          "option:rtg-2026:s-tc:aula-04:i2:d": {
            "label": "Más detalle y más ruido",
            "explanation": "Exacto. Un kernel nítido aumenta la resolución espacial y, en comparación, hace que el fondo se vea más granulado."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada recurso de reconstrucción con el efecto enseñado en esta lección.",
        "help": "Empieza por los dos kernels y luego pregunta qué recurso restante cambia el tamaño del píxel.",
        "feedback": {
          "correct": "Cuatro recursos, un efecto cada uno. Todos trabajan sobre datos ya medidos.",
          "incorrect": "Tómalos de uno en uno: los dos kernels equilibran detalle y ruido, mientras el campo de visión cambia el tamaño del píxel."
        },
        "prompt": "Relaciona cada recurso de reconstrucción con el efecto enseñado en esta lección.",
        "pairs": {
          "pair:rtg-2026:s-tc:aula-04:i3:1": {
            "left": "Kernel suave",
            "right": "Menos ruido, menos detalle"
          },
          "pair:rtg-2026:s-tc:aula-04:i3:2": {
            "left": "Kernel nítido",
            "right": "Más detalle, común para hueso"
          },
          "pair:rtg-2026:s-tc:aula-04:i3:3": {
            "left": "Mayor campo de visión mostrado",
            "right": "Píxel más grande, menor resolución espacial"
          },
          "pair:rtg-2026:s-tc:aula-04:i3:4": {
            "left": "Reconstrucción iterativa",
            "right": "Compara proyecciones y reduce el ruido"
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces ante esta serie faltante?",
        "help": "¿Qué sabes con certeza que falta y quién decide cómo resolverlo?",
        "feedback": {
          "correct": "Exacto. La falta queda descrita con claridad y decidir cómo resolverla corresponde al equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces ante esta serie faltante?",
        "context": "Un protocolo ficticio de práctica pide una reconstrucción con kernel nítido para hueso. En la estación solo aparece la serie con kernel suave y los bordes óseos se ven poco definidos.",
        "options": {
          "option:rtg-2026:s-tc:aula-04:i4:a": {
            "label": "Describir la serie faltante al equipo y preguntar cómo seguir",
            "explanation": "Exacto. La falta queda descrita con claridad y decidir cómo resolverla corresponde al equipo."
          },
          "option:rtg-2026:s-tc:aula-04:i4:b": {
            "label": "Pedir una nueva exploración porque los bordes óseos se ven mal",
            "explanation": "Pedir una nueva exploración es decidir por tu cuenta e implica nueva exposición. Describe la falta y pregunta."
          },
          "option:rtg-2026:s-tc:aula-04:i4:c": {
            "label": "Estrechar la ventana hasta ver bordes definidos y archivarla",
            "explanation": "La ventana cambia la visualización y el kernel requerido seguiría faltando. Revisa el protocolo."
          },
          "option:rtg-2026:s-tc:aula-04:i4:d": {
            "label": "Archivarla de todos modos, pues menos ruido siempre es mejor",
            "explanation": "El kernel suave reduce ruido a costa de detalle, y el protocolo pide otro kernel para hueso. Informa la falta."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cuál es la lectura técnica y el paso siguiente?",
        "help": "Compara ambas series: ¿qué cambia cuando solo cambia el campo de visión?",
        "feedback": {
          "correct": "Exacto. Un campo de visión mayor implica píxeles más grandes, y describir la comparación ayuda al equipo a evaluarlo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cuál es la lectura técnica y el paso siguiente?",
        "context": "En otra serie de práctica, los cortes se generaron con un campo de visión mostrado mucho mayor que la región solicitada. Una estructura pequeña se ve pixelada, mientras la misma adquisición con un campo de visión menor no muestra eso.",
        "options": {
          "option:rtg-2026:s-tc:aula-04:i5:a": {
            "label": "Faltó radiación en el estudio: pedir al equipo subir los mAs",
            "explanation": "La misma adquisición con un campo de visión menor no se ve pixelada. La causa está después de adquirir, en el tamaño del píxel."
          },
          "option:rtg-2026:s-tc:aula-04:i5:b": {
            "label": "La estructura tiene ese aspecto real: registrarlo como hallazgo",
            "explanation": "Registrar un hallazgo clínico es interpretar. Como el aspecto cambia con el campo de visión, es una observación técnica."
          },
          "option:rtg-2026:s-tc:aula-04:i5:c": {
            "label": "Píxeles mayores bajaron la resolución: mostrarlo al equipo",
            "explanation": "Exacto. Un campo de visión mayor implica píxeles más grandes, y describir la comparación ayuda al equipo a evaluarlo."
          },
          "option:rtg-2026:s-tc:aula-04:i5:d": {
            "label": "El paciente se movió al explorar: repetir todo el examen",
            "explanation": "El movimiento también aparecería en la otra serie. Además, repetir implica nueva exposición y no es tu decisión."
          }
        }
      },
      "step:rtg-2026:s-tc:aula-04:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Puedes predecir cómo el kernel, el método de reconstrucción y el campo de visión mostrado afectan detalle y ruido, e informar diferencias entre series al equipo sin pedir nueva exposición por tu cuenta.",
        "dialogue": {
          "lines": [
            {
              "text": "Muchas imágenes de aspecto extraño se aclaran en cuanto lees la etiqueta de la serie antes de pedir nada."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-tc:aula-05": {
      "step:rtg-2026:s-tc:aula-05:abertura": {
        "kind": "presentation",
        "title": "Preparación del paciente y medios de contraste",
        "body": "Hoy reconocerás qué informar al equipo durante la preparación y el contraste sin decidir, prescribir ni administrar.",
        "dialogue": {
          "setting": "Sala de preparación simulada",
          "lines": [
            {
              "text": "Disculpe, la última vez que me pusieron este contraste me salieron manchas en la piel. ¿Debo avisarle a alguien?",
              "name": "Sr. Jorge"
            },
            {
              "text": "Caio, ¿le digo que no se preocupe? ¿O eso cambia el examen?"
            },
            {
              "text": "El equipo decide. Pero si lo que dijo nunca nos llega, nadie puede decidir nada."
            },
            {
              "text": "Entonces, ¿cuál es el papel exacto del estudiante en esta conversación?"
            }
          ]
        }
      },
      "step:rtg-2026:s-tc:aula-05:conceito": {
        "kind": "presentation",
        "title": "Qué corresponde al equipo y qué te corresponde a ti",
        "body": "Preparación y contraste corresponden al equipo y al protocolo; en práctica, observas e informas. El servicio puede indicar ayuno de unas horas, retirar joyas y cambiar de ropa. Para contraste yodado IV, se verifican reacciones previas, alergias, enfermedad renal, diabetes, afecciones tiroideas y embarazo. Una reacción previa es el principal factor de riesgo. Signos leves: náuseas, prurito y urticaria. Signos graves: dificultad para respirar, hinchazón en la garganta y caída brusca de presión arterial. Dolor o hinchazón en el sitio de punción sugieren extravasación. Una erupción cutánea puede surgir horas o días después. Ante cualquier signo, avisa al equipo al instante.",
        "keyPoints": [
          "Decidir, prescribir y administrar: función del equipo.",
          "Reacción previa al contraste: el principal factor de riesgo.",
          "Cualquier signo nuevo o comentario del paciente: avisar al equipo al instante."
        ]
      },
      "interaction:rtg-2026:s-tc:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En la lección S-TC.03 aprendiste una relación entre los kV y el yodo. ¿Cuál es?",
        "help": "Recuerda la lección de parámetros y la frase sobre el yodo.",
        "feedback": {
          "correct": "Exacto. Es una relación física; elegir el valor de kV sigue correspondiendo al protocolo aprobado.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En la lección S-TC.03 aprendiste una relación entre los kV y el yodo. ¿Cuál es?",
        "options": {
          "option:rtg-2026:s-tc:aula-05:i1:a": {
            "label": "Más kV hace que el yodo sea más visible",
            "explanation": "Ese es el sentido contrario. Repasa la relación enseñada en la lección de parámetros."
          },
          "option:rtg-2026:s-tc:aula-05:i1:b": {
            "label": "Los kV no afectan la visibilidad del yodo",
            "explanation": "La visibilidad del yodo sí cambia con los kV. Vuelve a la lección de parámetros y revisa el sentido."
          },
          "option:rtg-2026:s-tc:aula-05:i1:c": {
            "label": "Menos kV borra el yodo de la imagen",
            "explanation": "El yodo no desaparece con menos kV: destaca con mayor claridad. Compruébalo de nuevo."
          },
          "option:rtg-2026:s-tc:aula-05:i1:d": {
            "label": "Menos kV hace que el yodo sea más visible",
            "explanation": "Exacto. Es una relación física; elegir el valor de kV sigue correspondiendo al protocolo aprobado."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada situación de práctica con lo que representa y lo que haces.",
        "help": "Separa primero lo que aparece antes del examen de lo que ocurre durante la inyección.",
        "feedback": {
          "correct": "En todos los casos tu función es la misma: informar de inmediato. Lo que cambia es qué evaluará el equipo.",
          "incorrect": "Revisa los grupos de la lección: signos leves, signos graves, signos en el sitio de punción y antecedentes previos al examen."
        },
        "prompt": "Relaciona cada situación de práctica con lo que representa y lo que haces.",
        "pairs": {
          "pair:rtg-2026:s-tc:aula-05:i2:1": {
            "left": "Náuseas y prurito",
            "right": "Signo leve: avisar al equipo de inmediato"
          },
          "pair:rtg-2026:s-tc:aula-05:i2:2": {
            "left": "Dificultad para respirar",
            "right": "Signo grave: llamar al equipo de inmediato"
          },
          "pair:rtg-2026:s-tc:aula-05:i2:3": {
            "left": "Dolor e hinchazón en el sitio de punción",
            "right": "Posible extravasación: avisar al equipo de inmediato"
          },
          "pair:rtg-2026:s-tc:aula-05:i2:4": {
            "left": "Reacción previa en la historia clínica",
            "right": "Dato para informar antes del examen"
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cuál es tu función en este momento?",
        "help": "¿Quién decide qué hacer con este antecedente y qué debe ocurrir primero?",
        "feedback": {
          "correct": "Exacto. Una reacción previa es el principal factor de riesgo. El equipo lo evalúa y debe saberlo antes de avanzar.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cuál es tu función en este momento?",
        "context": "La historia clínica ficticia del Sr. Jorge indica: \"presentó urticaria tras contraste yodado hace dos años\". El protocolo en consola incluye contraste. Caio está en otra sala y el grupo de práctica espera.",
        "options": {
          "option:rtg-2026:s-tc:aula-05:i3:a": {
            "label": "Quitar el contraste de la solicitud y seguir sin él",
            "explanation": "Decidir si usar contraste no es tarea de estudiante. Lleva el antecedente a quienes deciden."
          },
          "option:rtg-2026:s-tc:aula-05:i3:b": {
            "label": "Llevar este dato al equipo antes de cualquier preparación",
            "explanation": "Exacto. Una reacción previa es el principal factor de riesgo. El equipo lo evalúa y debe saberlo antes de avanzar."
          },
          "option:rtg-2026:s-tc:aula-05:i3:c": {
            "label": "Continuar, pues la reacción fue leve y ocurrió hace años",
            "explanation": "Valorar gravedad y tiempo transcurrido corresponde al equipo. Tu función es asegurar que tengan el dato."
          },
          "option:rtg-2026:s-tc:aula-05:i3:d": {
            "label": "Indicarle al Sr. Jorge que tome un antialérgico antes",
            "explanation": "Eso sería prescribir, lo cual está fuera de tu función. Recuerda: observar e informar."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces cuando ella dice esto?",
        "help": "¿A qué podría apuntar lo que ella dijo? Revisa lo que enseña la lección sobre este signo.",
        "feedback": {
          "correct": "Exacto. Dolor e hinchazón pueden indicar extravasación. Las guías europeas indican detener la inyección y consultar al médico; esa acción es del equipo y avisar al instante es tuya.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces cuando ella dice esto?",
        "context": "Durante una inyección simulada, la Sra. Marta dice: \"Me duele y siento hinchado aquí en el brazo donde está la aguja\". La inyección simulada sigue en curso y el profesional de imagen Caio está en la consola.",
        "options": {
          "option:rtg-2026:s-tc:aula-05:i4:a": {
            "label": "Pedirle que aguante hasta que termine la inyección",
            "explanation": "Las guías europeas indican detener la inyección, y pedirle que espere va en sentido contrario. Ese dolor debe informarse al instante."
          },
          "option:rtg-2026:s-tc:aula-05:i4:b": {
            "label": "Masajear su brazo para ayudar a dispersar el líquido",
            "explanation": "Tocar la zona y tratarla no es tu función. Avisa al equipo que puede evaluar a la paciente."
          },
          "option:rtg-2026:s-tc:aula-05:i4:c": {
            "label": "Colocar una compresa y avisar a Caio al terminar",
            "explanation": "El manejo local corresponde al equipo y el aviso no puede esperar al final. Recuerda: informar de inmediato."
          },
          "option:rtg-2026:s-tc:aula-05:i4:d": {
            "label": "Avisar a Caio de inmediato sobre lo que ella refirió",
            "explanation": "Exacto. Dolor e hinchazón pueden indicar extravasación. Las guías europeas indican detener la inyección y consultar al médico; esa acción es del equipo y avisar al instante es tuya."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces con lo que te comentó?",
        "help": "La historia clínica difiere de lo que él dijo. ¿Quién necesita saberlo?",
        "feedback": {
          "correct": "Exacto. El servicio indaga alergias y el equipo evalúa qué importa en su caso.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces con lo que te comentó?",
        "context": "En la historia clínica ficticia, el Sr. Alceu marcó sin alergias. Antes de acostarse en la mesa te comenta: \"Solo tengo alergia al camarón, no lo anoté porque seguro no importa\".",
        "options": {
          "option:rtg-2026:s-tc:aula-05:i5:a": {
            "label": "Decirle que la alergia al camarón impide usar contraste",
            "explanation": "Según la referencia, la alergia a mariscos no se asocia al contraste yodado, y tomar esa decisión no es tu función."
          },
          "option:rtg-2026:s-tc:aula-05:i5:b": {
            "label": "Anotar lo que dijo e informarlo al equipo para evaluarlo",
            "explanation": "Exacto. El servicio indaga alergias y el equipo evalúa qué importa en su caso."
          },
          "option:rtg-2026:s-tc:aula-05:i5:c": {
            "label": "Decirle que no importa y continuar sin avisar a nadie",
            "explanation": "Acaba de compartir un dato ausente en la historia clínica. Juzgarlo y omitirlo no es tu función: transmítelo."
          },
          "option:rtg-2026:s-tc:aula-05:i5:d": {
            "label": "Pedirle que lo comente con el médico después del estudio",
            "explanation": "Después podría ser tarde y el dato ya te llegó. Llévalo al equipo ahora."
          }
        }
      },
      "step:rtg-2026:s-tc:aula-05:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Puedes reconocer datos o signos que deben llegar al equipo e informarlos de inmediato, sin decidir sobre el contraste, prescribir, administrar ni manejar una reacción.",
        "dialogue": {
          "lines": [
            {
              "text": "El aviso correcto en el momento oportuno es una parte real de la seguridad del paciente."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-tc:aula-06": {
      "step:rtg-2026:s-tc:aula-06:abertura": {
        "kind": "presentation",
        "title": "Organización técnica por región y finalidad",
        "body": "Hoy verificarás si la región, el rango de exploración, las fases y las reconstrucciones coinciden con el protocolo, sin elegirlos por tu cuenta.",
        "dialogue": {
          "setting": "Tablero de protocolos ficticios en el laboratorio",
          "lines": [
            {
              "text": "Tórax, abdomen, hueso, vasos... Hay tantos protocolos aquí. ¿Tengo que memorizarlos todos?"
            },
            {
              "text": "No de memoria. Justamente por eso están escritos. Yo sigo consultándolos después de todos estos años."
            },
            {
              "text": "Si el equipo define el protocolo, ¿qué te queda por verificar a ti?"
            }
          ]
        }
      },
      "step:rtg-2026:s-tc:aula-06:conceito": {
        "kind": "presentation",
        "title": "El protocolo organiza; tú verificas",
        "body": "El servicio necesita protocolos escritos, actualizados y accesibles, que el equipo sigue. Región solicitada y pregunta clínica organizan el protocolo: rango de exploración, fases y reconstrucciones. Elegir protocolos corresponde al equipo. En simulación, verifica en orden: lee región y pregunta; abre el protocolo indicado; compara rango, fases y reconstrucciones; informa discrepancias al equipo. Ejemplos: en tórax, respiración y movimiento generan borrosidad; hueso suele usar kernel nítido y tejido blando kernel suave; la angiografía por TC adquiere imágenes al pasar el contraste por los vasos; el momento de las fases depende de la pregunta. Limitar el rango a la región solicitada reduce el DLP.",
        "keyPoints": [
          "Protocolos escritos, actualizados y accesibles.",
          "Elegir corresponde al equipo; verificar es tu función aquí.",
          "Explorar más allá de lo necesario aumenta el DLP."
        ]
      },
      "interaction:rtg-2026:s-tc:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recordando S-TC.04: en una reconstrucción destinada a hueso, ¿qué kernel suele utilizarse?",
        "help": "El hueso requiere bordes definidos. ¿Cuál de los dos kernels da más detalle?",
        "feedback": {
          "correct": "Exacto. Aumenta la resolución espacial, lo que ayuda a definir bordes óseos, a costa de más ruido.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recordando S-TC.04: en una reconstrucción destinada a hueso, ¿qué kernel suele utilizarse?",
        "options": {
          "option:rtg-2026:s-tc:aula-06:i1:a": {
            "label": "Kernel nítido",
            "explanation": "Exacto. Aumenta la resolución espacial, lo que ayuda a definir bordes óseos, a costa de más ruido."
          },
          "option:rtg-2026:s-tc:aula-06:i1:b": {
            "label": "Kernel suave",
            "explanation": "Un kernel suave es más común para tejidos blandos. Revisa el compromiso entre detalle y ruido."
          },
          "option:rtg-2026:s-tc:aula-06:i1:c": {
            "label": "Retroproyección sin filtro",
            "explanation": "El método enseñado es la retroproyección filtrada, y el kernel es ese filtro. Repasa los dos tipos de kernel."
          },
          "option:rtg-2026:s-tc:aula-06:i1:d": {
            "label": "Ventana ósea sin kernel",
            "explanation": "La ventana es un ajuste de visualización y no sustituye el filtro de reconstrucción. Repasa S-TC.04."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Recibes una solicitud ficticia en la estación de práctica. Ordena los pasos de verificación según lo enseñado en esta lección.",
        "help": "¿Qué necesitas tener claro antes de poder comparar?",
        "feedback": {
          "correct": "Secuencia correcta: leer primero la solicitud, abrir el protocolo indicado, comparar e informar al equipo si hace falta.",
          "incorrect": "Revisa de nuevo: sin leer la solicitud no puedes comparar nada, y el equipo recibe las discrepancias tras la comparación."
        },
        "prompt": "Recibes una solicitud ficticia en la estación de práctica. Ordena los pasos de verificación según lo enseñado en esta lección.",
        "items": {
          "item:rtg-2026:s-tc:aula-06:i2:3": "Comparar rango de exploración, fases y reconstrucciones",
          "item:rtg-2026:s-tc:aula-06:i2:4": "Informar cualquier discrepancia al equipo",
          "item:rtg-2026:s-tc:aula-06:i2:1": "Leer la región solicitada y la pregunta clínica",
          "item:rtg-2026:s-tc:aula-06:i2:2": "Abrir el protocolo indicado por el equipo"
        }
      },
      "interaction:rtg-2026:s-tc:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada región o finalidad con el punto clave enseñado en esta lección.",
        "help": "Empieza por las dos reconstrucciones, que piden kernels distintos.",
        "feedback": {
          "correct": "Cuatro puntos clave en su lugar. Te ayudan a entender el protocolo, no a elegirlo por tu cuenta.",
          "incorrect": "Revisa los ejemplos del concepto. Los dos kernels van con las reconstrucciones; los otros dos tratan de movimiento y contraste."
        },
        "prompt": "Relaciona cada región o finalidad con el punto clave enseñado en esta lección.",
        "pairs": {
          "pair:rtg-2026:s-tc:aula-06:i3:1": {
            "left": "Tórax",
            "right": "La respiración y el movimiento generan borrosidad"
          },
          "pair:rtg-2026:s-tc:aula-06:i3:2": {
            "left": "Reconstrucción ósea",
            "right": "Suele utilizar kernel nítido"
          },
          "pair:rtg-2026:s-tc:aula-06:i3:3": {
            "left": "Reconstrucción de tejido blando",
            "right": "Suele utilizar kernel suave"
          },
          "pair:rtg-2026:s-tc:aula-06:i3:4": {
            "left": "Angiografía por TC",
            "right": "Adquiere imágenes al pasar el contraste por los vasos"
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces ante este rango de exploración?",
        "help": "Compara el rango de exploración con el protocolo y piensa cuándo importa dar el aviso.",
        "feedback": {
          "correct": "Exacto. Explorar más allá de lo necesario aumenta el DLP. Tú señalas la discrepancia y el equipo verifica y ajusta.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces ante este rango de exploración?",
        "context": "La solicitud ficticia es para una TC de abdomen y el protocolo indicado por el equipo cubre esa región. Antes de iniciar la exploración simulada, ves en consola que el rango de exploración empieza tan arriba que abarca todo el tórax.",
        "options": {
          "option:rtg-2026:s-tc:aula-06:i4:a": {
            "label": "Acortar el rango yo mismo para ahorrar tiempo de práctica",
            "explanation": "Detectaste bien el problema, pero ajustarlo por tu cuenta no es tu función. Llévalo al equipo."
          },
          "option:rtg-2026:s-tc:aula-06:i4:b": {
            "label": "Continuar, porque abarcar más anatomía siempre ayuda",
            "explanation": "Abarcar anatomía adicional también sube el DLP, y el protocolo es de abdomen. Revisa la optimización."
          },
          "option:rtg-2026:s-tc:aula-06:i4:c": {
            "label": "Avisar al equipo antes de explorar que el rango excede la región",
            "explanation": "Exacto. Explorar más allá de lo necesario aumenta el DLP. Tú señalas la discrepancia y el equipo verifica y ajusta."
          },
          "option:rtg-2026:s-tc:aula-06:i4:d": {
            "label": "Continuar y anotar la diferencia en el registro al terminar",
            "explanation": "Una vez realizada la exploración, la exposición ya ocurrió. El aviso sirve antes de adquirir."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces ante la fase faltante?",
        "help": "Compara el archivo con el protocolo y piensa quién puede explicar la diferencia.",
        "feedback": {
          "correct": "Exacto. Puede existir un motivo que desconoces, y el equipo que realizó el examen debe verificar la omisión.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces ante la fase faltante?",
        "context": "En una verificación de práctica, el protocolo ficticio indica dos fases de contraste para el examen. El archivo solo tiene una serie y el registro no explica por qué falta la otra. El paciente simulado ya salió de la sala.",
        "options": {
          "option:rtg-2026:s-tc:aula-06:i5:a": {
            "label": "Llamar de nuevo al paciente para adquirir la segunda fase",
            "explanation": "Volver a llamarlo implica otra exposición e inyección, lo cual decide el equipo. Empieza describiendo."
          },
          "option:rtg-2026:s-tc:aula-06:i5:b": {
            "label": "Describir la fase faltante y llevar la consulta al equipo",
            "explanation": "Exacto. Puede existir un motivo que desconoces, y el equipo que realizó el examen debe verificar la omisión."
          },
          "option:rtg-2026:s-tc:aula-06:i5:c": {
            "label": "Dar el examen por completo porque ya hay una serie archivada",
            "explanation": "Tener una serie no concluye la verificación. Compara el archivo con lo que indica el protocolo."
          },
          "option:rtg-2026:s-tc:aula-06:i5:d": {
            "label": "Renombrar la serie para que figure como ambas fases",
            "explanation": "Eso falsifica el registro. Describe lo que falta y pide apoyo al equipo."
          }
        }
      },
      "step:rtg-2026:s-tc:aula-06:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Puedes leer una solicitud, compararla con el protocolo indicado y señalar al equipo discrepancias de rango de exploración, fases o reconstrucciones sin elegir examen, protocolo ni fase.",
        "dialogue": {
          "lines": [
            {
              "text": "Los protocolos no son una muleta para quien olvida. Son la forma en que trabaja un equipo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-tc:aula-07": {
      "step:rtg-2026:s-tc:aula-07:abertura": {
        "kind": "presentation",
        "title": "Artefactos y fallos del equipo",
        "body": "Hoy describirás un artefacto en una serie descrita, identificarás su origen probable y lo informarás al equipo sin llamarlo enfermedad.",
        "dialogue": {
          "setting": "Revisión de series de práctica",
          "lines": [
            {
              "text": "Lia, mira esta serie: bandas oscuras entre los huesos. ¿Podría ser algo dentro del paciente?"
            },
            {
              "text": "¿Qué ves exactamente y en qué cortes? Antes de decir qué es, di cómo se ve."
            },
            {
              "text": "Si un patrón en la imagen no está realmente en el cuerpo, ¿de dónde puede venir?"
            }
          ]
        }
      },
      "step:rtg-2026:s-tc:aula-07:conceito": {
        "kind": "presentation",
        "title": "Tres orígenes y un aviso claro",
        "body": "Un artefacto aparece en la imagen sin existir en el cuerpo. Hay tres orígenes. Paciente: el movimiento produce borrosidad, imágenes dobles y estrías; joyas y metal, retirados cuando es posible, generan estrías intensas. Física: el endurecimiento del haz crea bandas oscuras entre estructuras densas y artefacto de copa; el efecto de volumen parcial mezcla tejidos en un vóxel y difumina bordes, algo que reducen cortes más finos. Equipo: los artefactos en anillo surgen de un elemento detector defectuoso o desalineado; un arco eléctrico en el tubo exige evaluación técnica. Algunos artefactos simulan enfermedad: no interpretes. Describe serie, cortes y aspecto al equipo; repetir es decisión suya.",
        "keyPoints": [
          "Orígenes: paciente, física y equipo.",
          "Los artefactos pueden simular enfermedad: describe, no interpretes.",
          "Repetir suma exposición, por eso decide el equipo."
        ]
      },
      "interaction:rtg-2026:s-tc:aula-07:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recordando M10: ¿qué hace un corte más fino con la mezcla de tejidos dentro de un vóxel?",
        "help": "Piensa en el tamaño del vóxel cuando disminuye el espesor de corte.",
        "feedback": {
          "correct": "Exacto. Por eso los cortes más finos reducen el efecto de volumen parcial, a costa de más ruido.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recordando M10: ¿qué hace un corte más fino con la mezcla de tejidos dentro de un vóxel?",
        "options": {
          "option:rtg-2026:s-tc:aula-07:i1:a": {
            "label": "Mezcla más tejidos entre sí",
            "explanation": "Eso ocurre con cortes más gruesos, que agrupan más tejido en el mismo vóxel."
          },
          "option:rtg-2026:s-tc:aula-07:i1:b": {
            "label": "Elimina todo el ruido de la imagen",
            "explanation": "Los cortes más finos aumentan el ruido en vez de eliminarlo. Revisa el compromiso."
          },
          "option:rtg-2026:s-tc:aula-07:i1:c": {
            "label": "No cambia la mezcla de tejidos",
            "explanation": "El espesor de corte cambia directamente cuánto tejido cabe en un vóxel. Compruébalo de nuevo."
          },
          "option:rtg-2026:s-tc:aula-07:i1:d": {
            "label": "Mezcla menos tejidos entre sí",
            "explanation": "Exacto. Por eso los cortes más finos reducen el efecto de volumen parcial, a costa de más ruido."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-07:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona lo que muestra la serie con la causa técnica enseñada en esta lección.",
        "help": "Dos corresponden al paciente, uno a la física del haz y uno al equipo.",
        "feedback": {
          "correct": "Cuatro aspectos, cuatro causas. Esta relación afina tu descripción al equipo, que igualmente la verificará.",
          "incorrect": "Revisa los tres orígenes en el concepto. Empieza por los factores del paciente, luego la física del haz y el equipo."
        },
        "prompt": "Relaciona lo que muestra la serie con la causa técnica enseñada en esta lección.",
        "pairs": {
          "pair:rtg-2026:s-tc:aula-07:i2:1": {
            "left": "Borrosidad e imagen doble tras moverse el paciente",
            "right": "Movimiento"
          },
          "pair:rtg-2026:s-tc:aula-07:i2:2": {
            "left": "Estrías intensas que irradian desde una joya",
            "right": "Metal"
          },
          "pair:rtg-2026:s-tc:aula-07:i2:3": {
            "left": "Bandas oscuras entre dos estructuras densas",
            "right": "Endurecimiento del haz"
          },
          "pair:rtg-2026:s-tc:aula-07:i2:4": {
            "left": "Anillos a través de la imagen",
            "right": "Elemento detector defectuoso"
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-07:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En una serie de práctica aparecen bandas oscuras entre dos estructuras densas en cortes consecutivos. ¿Qué origen enseñado en esta lección corresponde a este patrón?",
        "help": "Fíjate en qué hay a ambos lados de las bandas oscuras: estructuras densas.",
        "feedback": {
          "correct": "Exacto. Los fotones de baja energía se absorben primero y el haz se endurece, creando esas bandas oscuras.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En una serie de práctica aparecen bandas oscuras entre dos estructuras densas en cortes consecutivos. ¿Qué origen enseñado en esta lección corresponde a este patrón?",
        "options": {
          "option:rtg-2026:s-tc:aula-07:i3:a": {
            "label": "Física del haz",
            "explanation": "Exacto. Los fotones de baja energía se absorben primero y el haz se endurece, creando esas bandas oscuras."
          },
          "option:rtg-2026:s-tc:aula-07:i3:b": {
            "label": "Movimiento del paciente",
            "explanation": "El movimiento produce borrosidad e imágenes dobles, no bandas oscuras fijas entre estructuras densas."
          },
          "option:rtg-2026:s-tc:aula-07:i3:c": {
            "label": "Fallo del detector",
            "explanation": "Un fallo del detector suele aparecer como artefactos en anillo. Revisa el patrón descrito en este caso."
          },
          "option:rtg-2026:s-tc:aula-07:i3:d": {
            "label": "Ajuste de ventana",
            "explanation": "La ventana cambia la visualización, no un patrón ligado a estructuras densas en el haz."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-07:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces ante este patrón?",
        "help": "El patrón se repite en distintos pacientes. ¿A qué apunta eso y quién necesita saberlo?",
        "feedback": {
          "correct": "Exacto. El patrón apunta al equipo. Informar de inmediato es deber de todo integrante, y el servicio decide los pasos siguientes.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces ante este patrón?",
        "context": "Al revisar estudios de práctica, notas artefactos en anillo en varias series adquiridas en el mismo tomógrafo ficticio con distintos pacientes simulados. Nadie lo ha comentado en el turno y ya está abierta la siguiente lista de exámenes simulados.",
        "options": {
          "option:rtg-2026:s-tc:aula-07:i4:a": {
            "label": "Continuar, porque los anillos no afectan la seguridad del estudio",
            "explanation": "Los anillos pueden degradar la calidad de imagen y eso debe informarse. Haz una pausa y lleva las series a supervisión."
          },
          "option:rtg-2026:s-tc:aula-07:i4:b": {
            "label": "Recalibrar los detectores desde el menú de la consola",
            "explanation": "Intervenir en el tomógrafo no es tu función. La evaluación corresponde al servicio técnico. Avisa a supervisión."
          },
          "option:rtg-2026:s-tc:aula-07:i4:c": {
            "label": "Avisar a supervisión y citar las series afectadas",
            "explanation": "Exacto. El patrón apunta al equipo. Informar de inmediato es deber de todo integrante, y el servicio decide los pasos siguientes."
          },
          "option:rtg-2026:s-tc:aula-07:i4:d": {
            "label": "Borrar las series y repetir las prácticas de todo el turno",
            "explanation": "Borrar destruye la evidencia que el equipo necesita. Conserva las series e infórmalas."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-07:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces ante estas estrías?",
        "help": "¿Qué dato de la historia clínica explica el aspecto y qué implicaría repetir?",
        "feedback": {
          "correct": "Exacto. Tu descripción vincula el aspecto con su origen probable y el equipo decide si algo cambia, incluso repetir.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces ante estas estrías?",
        "context": "En una serie simulada de cuello, estrías intensas irradian desde un punto muy denso. La historia clínica anota que la Sra. Marta se acostó con un collar. La imagen está en consola y ella sigue en la sala.",
        "options": {
          "option:rtg-2026:s-tc:aula-07:i5:a": {
            "label": "Repetir la exploración sin el collar para ahorrar tiempo",
            "explanation": "La causa probable tiene sentido, pero repetir suma exposición y lo decide el equipo. Empieza describiendo."
          },
          "option:rtg-2026:s-tc:aula-07:i5:b": {
            "label": "Ajustar la ventana hasta atenuar las estrías y archivar",
            "explanation": "Ocultar estrías en pantalla no corrige la adquisición. Descríbelas y llévalas al equipo."
          },
          "option:rtg-2026:s-tc:aula-07:i5:c": {
            "label": "Describir las estrías y el collar al equipo y esperar",
            "explanation": "Exacto. Tu descripción vincula el aspecto con su origen probable y el equipo decide si algo cambia, incluso repetir."
          },
          "option:rtg-2026:s-tc:aula-07:i5:d": {
            "label": "Anotar en la historia clínica que hay un hallazgo cervical",
            "explanation": "Registrar un hallazgo clínico es interpretar y el patrón apunta a metal. Describe lo que viste sin nombrar enfermedad."
          }
        }
      },
      "step:rtg-2026:s-tc:aula-07:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Puedes describir un artefacto por su aspecto, identificar su origen probable y entregar al equipo un aviso con serie y cortes, sin interpretarlo como enfermedad ni repetir por tu cuenta.",
        "dialogue": {
          "lines": [
            {
              "text": "Un aviso claro puede evitar una exposición innecesaria. Eso también es cuidar al paciente."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-tc:aula-08": {
      "step:rtg-2026:s-tc:aula-08:abertura": {
        "kind": "presentation",
        "title": "Caso integrador: comparar series",
        "body": "Hoy compararás dos series descritas y fundamentarás una solicitud de verificación ante el equipo.",
        "dialogue": {
          "setting": "Estación de práctica, cierre del turno simulado",
          "lines": [
            {
              "text": "Dos series de la misma exploración de práctica. Quiero una justificación que otra persona pueda verificar, no una opinión."
            },
            {
              "text": "Pero estas dos difieren en varias cosas. ¿Por dónde empiezo siquiera?"
            },
            {
              "text": "Ayuda hacer cuatro preguntas, siempre en el mismo orden. ¿Cuál harías primero?"
            }
          ]
        }
      },
      "step:rtg-2026:s-tc:aula-08:conceito": {
        "kind": "presentation",
        "title": "Cuatro preguntas para comparar series",
        "body": "Comparar dos series implica responder cuatro preguntas en orden. ¿Qué es igual? ¿Qué difiere? ¿La diferencia viene de visualización, reconstrucción, adquisición o equipo? ¿Qué debes llevar al equipo? Visualización y reconstrucción usan datos ya medidos; adquisición, no. Tu entrega es una justificación verificable que otra persona puede comprobar: serie, cortes, aspecto, origen probable y solicitud. No corriges por tu cuenta, no diagnosticas ni decides repetir. Esta lección entrena razonamiento sobre descripciones en texto: no acredita operación real del tomógrafo, que exige formación formal y supervisión.",
        "keyPoints": [
          "Igual, diferente, origen y solicitud: en ese orden.",
          "Justificación: serie, cortes, aspecto, origen y solicitud.",
          "Practicar con descripciones en texto no acredita operación real."
        ]
      },
      "interaction:rtg-2026:s-tc:aula-08:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recordando S-TC.07: una serie muestra un artefacto y alguien sugiere repetir la exploración. ¿Quién decide y por qué?",
        "help": "Piensa en qué implica repetir y quién tiene esa responsabilidad.",
        "feedback": {
          "correct": "Exacto. Tu función es entregar la descripción que ayuda al equipo a tomar esa decisión.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recordando S-TC.07: una serie muestra un artefacto y alguien sugiere repetir la exploración. ¿Quién decide y por qué?",
        "options": {
          "option:rtg-2026:s-tc:aula-08:i1:a": {
            "label": "El estudiante, si la imagen se ve mal",
            "explanation": "Describir la imagen forma parte de tu aviso, pero la decisión no es tuya. Repasa S-TC.07."
          },
          "option:rtg-2026:s-tc:aula-08:i1:b": {
            "label": "El equipo, porque repetir suma exposición",
            "explanation": "Exacto. Tu función es entregar la descripción que ayuda al equipo a tomar esa decisión."
          },
          "option:rtg-2026:s-tc:aula-08:i1:c": {
            "label": "El paciente, si acepta repetir el estudio",
            "explanation": "Que el paciente acepte no basta: la decisión técnica corresponde al equipo. Compruébalo de nuevo."
          },
          "option:rtg-2026:s-tc:aula-08:i1:d": {
            "label": "El estudiante, si el valor de DLP es bajo",
            "explanation": "Un indicador bajo no autoriza una repetición. Decidir repetir sigue correspondiendo al equipo."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-08:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Recibes dos series de práctica para comparar. Ordena los pasos según lo enseñado en esta lección.",
        "help": "¿Qué debe quedar claro antes de poder identificar un origen probable?",
        "feedback": {
          "correct": "Secuencia correcta: lo igual acota las posibilidades, lo diferente orienta el origen y la justificación llega al equipo.",
          "incorrect": "Revisa de nuevo: solo puedes ubicar el origen tras saber qué difiere, y el equipo recibe la justificación completa."
        },
        "prompt": "Recibes dos series de práctica para comparar. Ordena los pasos según lo enseñado en esta lección.",
        "items": {
          "item:rtg-2026:s-tc:aula-08:i2:1": "Listar qué es igual en ambas series",
          "item:rtg-2026:s-tc:aula-08:i2:3": "Identificar el origen probable de la diferencia",
          "item:rtg-2026:s-tc:aula-08:i2:2": "Listar qué difiere entre ellas",
          "item:rtg-2026:s-tc:aula-08:i2:4": "Llevar la justificación al equipo"
        }
      },
      "interaction:rtg-2026:s-tc:aula-08:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿De dónde proviene con mayor probabilidad la diferencia?",
        "help": "Descarta todo lo que el caso dice que es igual. ¿Qué queda para explicar mayor detalle y grano?",
        "feedback": {
          "correct": "Exacto. Sin cambios en la adquisición, mayor detalle y fondo más granulado apuntan al kernel.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿De dónde proviene con mayor probabilidad la diferencia?",
        "context": "Dos series de la misma exploración de práctica comparten CTDIvol, DLP, espesor de corte y ventana. En la serie B los bordes óseos se ven más definidos y el fondo más granulado.",
        "options": {
          "option:rtg-2026:s-tc:aula-08:i3:a": {
            "label": "Visualización: la serie B usa otra ventana",
            "explanation": "El caso indica que la ventana es la misma. Mira qué queda tras descartar lo que coincide."
          },
          "option:rtg-2026:s-tc:aula-08:i3:b": {
            "label": "Adquisición: la serie B recibió más mAs",
            "explanation": "Más mAs bajarían el ruido y cambiarían el CTDIvol, pero los indicadores de dosis son idénticos."
          },
          "option:rtg-2026:s-tc:aula-08:i3:c": {
            "label": "Paciente: hubo movimiento en la serie B",
            "explanation": "El movimiento produce borrosidad e imágenes dobles. Aquí los bordes óseos se ven más nítidos."
          },
          "option:rtg-2026:s-tc:aula-08:i3:d": {
            "label": "Reconstrucción: la serie B usa kernel nítido",
            "explanation": "Exacto. Sin cambios en la adquisición, mayor detalle y fondo más granulado apuntan al kernel."
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-08:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada diferencia entre dos series con su origen más probable, según esta lección.",
        "help": "Pregunta por cada diferencia: ¿es pantalla, cálculo, exploración o hardware?",
        "feedback": {
          "correct": "Cuatro orígenes en su lugar. Saber de dónde viene una diferencia ordena lo que llevas al equipo.",
          "incorrect": "Repasa: la ventana es visualización, el kernel es cálculo, el índice de dosis viene de la adquisición y un patrón repetido en varios pacientes apunta al hardware."
        },
        "prompt": "Relaciona cada diferencia entre dos series con su origen más probable, según esta lección.",
        "pairs": {
          "pair:rtg-2026:s-tc:aula-08:i4:1": {
            "left": "Solo difiere la ventana",
            "right": "Visualización"
          },
          "pair:rtg-2026:s-tc:aula-08:i4:2": {
            "left": "Solo difiere el kernel",
            "right": "Reconstrucción"
          },
          "pair:rtg-2026:s-tc:aula-08:i4:3": {
            "left": "Difiere el CTDIvol",
            "right": "Adquisición"
          },
          "pair:rtg-2026:s-tc:aula-08:i4:4": {
            "left": "Anillos en distintos pacientes",
            "right": "Equipo"
          }
        }
      },
      "interaction:rtg-2026:s-tc:aula-08:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué justificación llevas al equipo?",
        "help": "Responde las cuatro preguntas en orden antes de leer las opciones.",
        "feedback": {
          "correct": "Exacto. Indicas qué difiere, el origen probable de cada aspecto y una solicitud clara. El equipo decide.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué justificación llevas al equipo?",
        "context": "Las series A y B provienen de la misma exploración de práctica, con solicitud de abdomen. El CTDIvol es igual. La serie B tiene mayor DLP y su rango de exploración empieza muy por encima del abdomen. Los primeros cortes de la serie B muestran borrosidad e imágenes dobles, y la historia clínica anota que el paciente simulado tosió en ese instante.",
        "options": {
          "option:rtg-2026:s-tc:aula-08:i5:a": {
            "label": "B es más completa y trae más datos: proponer archivar solo B",
            "explanation": "Un rango adicional no es ventaja cuando excede la solicitud y explica el mayor DLP. Compara con la solicitud."
          },
          "option:rtg-2026:s-tc:aula-08:i5:b": {
            "label": "B excede el rango solicitado y muestra borrosidad: pedir revisión",
            "explanation": "Exacto. Indicas qué difiere, el origen probable de cada aspecto y una solicitud clara. El equipo decide."
          },
          "option:rtg-2026:s-tc:aula-08:i5:c": {
            "label": "A está incompleta porque tiene menor DLP: proponer repetir A",
            "explanation": "Un DLP menor concuerda con el rango más corto de A. Repetirla sumaría exposición sin motivo descrito."
          },
          "option:rtg-2026:s-tc:aula-08:i5:d": {
            "label": "La borrosidad de B se va con otra ventana: ajustar y archivar",
            "explanation": "La ventana no deshace el movimiento, y archivar por tu cuenta omite al equipo. Repasa las cuatro preguntas."
          }
        }
      },
      "step:rtg-2026:s-tc:aula-08:fecho": {
        "kind": "presentation",
        "title": "Lo que ya puedes hacer",
        "body": "Puedes comparar series descritas en texto, separar visualización, reconstrucción, adquisición y equipo, y redactar una justificación verificable. Es razonamiento en simulación, no acreditación de operación real.",
        "dialogue": {
          "lines": [
            {
              "text": "Una buena justificación es aquella que otra persona puede comprobar sin estar dentro de tu cabeza."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:s-tc:aula-01:c1": {
      "prompt": "El paciente simulado Sr. Alceu pide que su nieto de 8 años se quede en la sala para calmarlo durante el examen. Su hija adulta también está allí. ¿Qué haces?",
      "options": {
        "option:rtg-2026:s-tc:aula-01:c1:a": "Dejarlo quedarse, siempre que use una prenda de protección",
        "option:rtg-2026:s-tc:aula-01:c1:b": "Aceptar, ya que es la primera TC del Sr. Alceu",
        "option:rtg-2026:s-tc:aula-01:c1:c": "Evitar incluir al nieto y llevar la petición al equipo",
        "option:rtg-2026:s-tc:aula-01:c1:d": "Aprobarlo, porque el niño es familiar del paciente"
      },
      "feedback": {
        "correct": "Exacto. Se evita a un niño en esa función cuando hay otra persona disponible. El equipo decide si un adulto voluntario puede quedarse o qué alternativa usar.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-tc:aula-01:c2": {
      "prompt": "Un compañero sugiere repetir una exploración de práctica solo para obtener el plano sagital. ¿Qué planteas al equipo?",
      "options": {
        "option:rtg-2026:s-tc:aula-01:c2:a": "El plano sagital sale de los datos axiales, sin nueva exposición",
        "option:rtg-2026:s-tc:aula-01:c2:b": "El plano sagital exige una nueva exploración con otra posición",
        "option:rtg-2026:s-tc:aula-01:c2:c": "El plano sagital solo está disponible con ventana de pulmón",
        "option:rtg-2026:s-tc:aula-01:c2:d": "El plano sagital requiere un medio de contraste IV diferente"
      },
      "feedback": {
        "correct": "Exacto. Los planos coronal y sagital se calculan a partir de los datos axiales, por lo que pedir otro plano no exige repetir la exploración.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-tc:aula-02:c1": {
      "prompt": "Duda anotó en sus apuntes que el filtro del haz reconstruye los cortes. ¿Qué corrección le propones?",
      "options": {
        "option:rtg-2026:s-tc:aula-02:c1:a": "Define la forma del haz y el espesor de corte",
        "option:rtg-2026:s-tc:aula-02:c1:b": "Convierte los rayos X recibidos en señal eléctrica",
        "option:rtg-2026:s-tc:aula-02:c1:c": "Aloja el tubo y los detectores del tomógrafo",
        "option:rtg-2026:s-tc:aula-02:c1:d": "Retira fotones de baja energía del haz"
      },
      "feedback": {
        "correct": "Exacto. El filtro actúa sobre el haz antes de que exista ningún corte, retirando fotones de baja energía.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-tc:aula-02:c2": {
      "prompt": "El registro de una adquisición simulada muestra un pitch menor que 1. ¿Qué indica eso sobre la mesa?",
      "options": {
        "option:rtg-2026:s-tc:aula-02:c2:a": "Avanza más de una anchura de haz por rotación",
        "option:rtg-2026:s-tc:aula-02:c2:b": "Avanza menos de una anchura de haz por rotación",
        "option:rtg-2026:s-tc:aula-02:c2:c": "Permanece detenida durante toda la adquisición",
        "option:rtg-2026:s-tc:aula-02:c2:d": "Avanza exactamente una anchura de haz por rotación"
      },
      "feedback": {
        "correct": "Exacto. Un pitch menor que 1 significa que el desplazamiento es menor que la anchura del haz, produciendo solapamiento.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-tc:aula-03:c1": {
      "prompt": "El ruido de una serie de práctica llama tu atención. Un compañero sugiere subir los mAs del protocolo para la siguiente exploración sin avisar. ¿Cómo respondes?",
      "options": {
        "option:rtg-2026:s-tc:aula-03:c1:a": "Subir los mAs, pues más corriente siempre mejora el estudio",
        "option:rtg-2026:s-tc:aula-03:c1:b": "El servicio define el protocolo: describir el ruido al equipo",
        "option:rtg-2026:s-tc:aula-03:c1:c": "Bajar los kV, ya que eso elimina el ruido de la imagen",
        "option:rtg-2026:s-tc:aula-03:c1:d": "Cambiar la ventana y anotar que el ruido quedó resuelto"
      },
      "feedback": {
        "correct": "Exacto. El equipo sigue los protocolos del servicio. Tú describes lo observado y decide quien está habilitado para evaluar.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-tc:aula-03:c2": {
      "prompt": "En este esquema, con todo lo demás igual, la corriente del tubo se cuadruplica. ¿Qué ocurre con la relación señal-ruido?",
      "options": {
        "option:rtg-2026:s-tc:aula-03:c2:a": "Se cuadruplica",
        "option:rtg-2026:s-tc:aula-03:c2:b": "Baja a la mitad",
        "option:rtg-2026:s-tc:aula-03:c2:c": "No cambia nada",
        "option:rtg-2026:s-tc:aula-03:c2:d": "Se duplica"
      },
      "feedback": {
        "correct": "Exacto. La relación mejora mucho menos de lo que sube la corriente: cuatro veces más corriente da el doble de relación señal-ruido.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-tc:aula-04:c1": {
      "prompt": "Duda compara dos reconstrucciones de la misma adquisición con igual espesor de corte: una iterativa y otra por retroproyección filtrada. ¿Cuál tiende a mostrar menos ruido?",
      "options": {
        "option:rtg-2026:s-tc:aula-04:c1:a": "Reconstrucción iterativa",
        "option:rtg-2026:s-tc:aula-04:c1:b": "Retroproyección filtrada",
        "option:rtg-2026:s-tc:aula-04:c1:c": "Ambas tendrán igual ruido",
        "option:rtg-2026:s-tc:aula-04:c1:d": "Depende solo de la ventana"
      },
      "feedback": {
        "correct": "Exacto. La reconstrucción iterativa compara proyecciones calculadas con datos medidos y reduce el ruido.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-tc:aula-04:c2": {
      "prompt": "En una serie de práctica, el campo de visión mostrado disminuye mientras la matriz sigue igual. ¿Qué ocurre con el tamaño del píxel y la resolución espacial?",
      "options": {
        "option:rtg-2026:s-tc:aula-04:c2:a": "Píxel más grande y menor resolución espacial",
        "option:rtg-2026:s-tc:aula-04:c2:b": "Píxel más grande y mayor resolución espacial",
        "option:rtg-2026:s-tc:aula-04:c2:c": "Píxel más pequeño y mayor resolución espacial",
        "option:rtg-2026:s-tc:aula-04:c2:d": "Píxel más pequeño y menor resolución espacial"
      },
      "feedback": {
        "correct": "Exacto. Con la misma matriz, un campo de visión menor produce píxeles más pequeños y mayor resolución espacial.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-tc:aula-05:c1": {
      "prompt": "En la recepción de práctica, la Sra. Marta comenta que acaba de tomar café, aunque sus indicaciones de preparación pedían ayuno. ¿Cuál es tu función?",
      "options": {
        "option:rtg-2026:s-tc:aula-05:c1:a": "Cancelar el examen y reprogramarlo para otro día",
        "option:rtg-2026:s-tc:aula-05:c1:b": "Continuar, porque el café no cuenta como comida real",
        "option:rtg-2026:s-tc:aula-05:c1:c": "Pedirle que espere una hora y luego iniciar el examen",
        "option:rtg-2026:s-tc:aula-05:c1:d": "Informar al equipo lo que dijo antes de continuar"
      },
      "feedback": {
        "correct": "Exacto. Las indicaciones de ayuno provienen del servicio y el equipo evalúa qué hacer con lo que ella informó.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-tc:aula-05:c2": {
      "prompt": "Justo después de una inyección simulada, el Sr. Alceu dice que se le hincha la garganta y le cuesta respirar. ¿Cómo lo clasificas y qué haces?",
      "options": {
        "option:rtg-2026:s-tc:aula-05:c2:a": "Signo leve: avisar al equipo al terminar la sesión",
        "option:rtg-2026:s-tc:aula-05:c2:b": "Signo grave: llamar al equipo de inmediato",
        "option:rtg-2026:s-tc:aula-05:c2:c": "Signo grave: pedirle respirar despacio y esperar",
        "option:rtg-2026:s-tc:aula-05:c2:d": "Reacción tardía: aconsejarle ver a un médico luego"
      },
      "feedback": {
        "correct": "Exacto. Ambos son signos graves. Manejar la reacción corresponde al equipo; llamar al instante te corresponde a ti.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-tc:aula-06:c1": {
      "prompt": "Un compañero dice que se sabe los protocolos de memoria y que escribirlos hace perder tiempo. ¿Qué debe mantener un servicio?",
      "options": {
        "option:rtg-2026:s-tc:aula-06:c1:a": "Protocolos guardados solo en la memoria de veteranos",
        "option:rtg-2026:s-tc:aula-06:c1:b": "Protocolos guardados únicamente por la jefatura",
        "option:rtg-2026:s-tc:aula-06:c1:c": "Protocolos escritos, actualizados y accesibles",
        "option:rtg-2026:s-tc:aula-06:c1:d": "Protocolos escritos solo para exámenes con contraste"
      },
      "feedback": {
        "correct": "Exacto. Los procedimientos se mantienen escritos, actualizados y accesibles para todo el equipo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-tc:aula-06:c2": {
      "prompt": "¿Por qué limitar el rango de exploración a la región solicitada cuenta como optimización?",
      "options": {
        "option:rtg-2026:s-tc:aula-06:c2:a": "Porque la longitud de exploración entra en el DLP",
        "option:rtg-2026:s-tc:aula-06:c2:b": "Porque un rango más corto reduce el ruido del corte",
        "option:rtg-2026:s-tc:aula-06:c2:c": "Porque un rango más corto cambia el kernel usado",
        "option:rtg-2026:s-tc:aula-06:c2:d": "Porque un rango más corto evita usar protocolo"
      },
      "feedback": {
        "correct": "Exacto. Con igual CTDIvol, una longitud de exploración más corta produce un DLP menor.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-tc:aula-07:c1": {
      "prompt": "Una serie de práctica con cortes gruesos muestra sombreado en el borde de una estructura densa, probable volumen parcial. Según la lección, ¿qué serie tiende a mostrar menos este efecto?",
      "options": {
        "option:rtg-2026:s-tc:aula-07:c1:a": "Una serie con cortes más finos",
        "option:rtg-2026:s-tc:aula-07:c1:b": "Una serie con cortes más gruesos",
        "option:rtg-2026:s-tc:aula-07:c1:c": "Una serie con ventana más estrecha",
        "option:rtg-2026:s-tc:aula-07:c1:d": "Una serie con campo de visión mayor"
      },
      "feedback": {
        "correct": "Exacto. Menos tejidos por vóxel significan menos volumen parcial, a costa de más ruido. Cambiar la técnica corresponde al equipo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-tc:aula-07:c2": {
      "prompt": "Cuando detectas un artefacto, ¿por qué evitas escribir que el paciente tiene una anomalía?",
      "options": {
        "option:rtg-2026:s-tc:aula-07:c2:a": "Porque los artefactos nunca ocurren en estudios reales",
        "option:rtg-2026:s-tc:aula-07:c2:b": "Porque los artefactos solo existen en cortes axiales",
        "option:rtg-2026:s-tc:aula-07:c2:c": "Porque algunos artefactos pueden simular enfermedad",
        "option:rtg-2026:s-tc:aula-07:c2:d": "Porque los artefactos desaparecen al cambiar la ventana"
      },
      "feedback": {
        "correct": "Exacto. Por eso describes el aspecto y lo llevas al equipo sin nombrar enfermedad.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-tc:aula-08:c1": {
      "prompt": "¿Qué nota funciona mejor como justificación al comparar dos series de práctica?",
      "options": {
        "option:rtg-2026:s-tc:aula-08:c1:a": "La serie B se vio mal en varios cortes; mejor repetir todo antes de cerrar",
        "option:rtg-2026:s-tc:aula-08:c1:b": "Serie B, cortes 40 a 52: bandas oscuras entre huesos; probable endurecimiento; pido revisión",
        "option:rtg-2026:s-tc:aula-08:c1:c": "La serie B muestra anomalía ósea en cortes 40 a 52; anotado como hallazgo en ficha",
        "option:rtg-2026:s-tc:aula-08:c1:d": "La serie B se ve aceptable; cambié la ventana y la archivé sin avisar al equipo"
      },
      "feedback": {
        "correct": "Exacto. Serie, cortes, aspecto, origen probable y solicitud: otra persona puede verificar esa nota.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:s-tc:aula-08:c2": {
      "prompt": "Dos series tienen CTDIvol, DLP, espesor de corte y kernel idénticos. La serie B tiene menos ruido y el registro lista métodos de reconstrucción distintos. ¿Qué explica la diferencia?",
      "options": {
        "option:rtg-2026:s-tc:aula-08:c2:a": "Retroproyección filtrada en la serie B",
        "option:rtg-2026:s-tc:aula-08:c2:b": "Más mAs durante la exploración de la serie B",
        "option:rtg-2026:s-tc:aula-08:c2:c": "Ventana de visualización más ancha en la serie B",
        "option:rtg-2026:s-tc:aula-08:c2:d": "Reconstrucción iterativa en la serie B"
      },
      "feedback": {
        "correct": "Exacto. Sin cambios en la adquisición, queda el método de reconstrucción, y la iterativa reduce el ruido.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:s-tc:aula-01": {
      "hook": "Completa la frase: en la convención axial, quien observa está a los ... de la mesa.",
      "guided": {
        "prompt": "¿Desde dónde mira el observador según la convención de la serie axial?",
        "options": {
          "option:rtg-2026:s-tc:aula-01:rg:a": "Desde la cabecera de la mesa",
          "option:rtg-2026:s-tc:aula-01:rg:b": "Desde el lado derecho del paciente",
          "option:rtg-2026:s-tc:aula-01:rg:c": "Desde los pies de la mesa",
          "option:rtg-2026:s-tc:aula-01:rg:d": "Directamente encima del paciente"
        },
        "feedback": {
          "correct": "Exacto. Mirar desde los pies hacia la cabeza sitúa el lado derecho del paciente a la izquierda de la pantalla.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Durante un escenario de práctica, otro paciente simulado entra en la sala de imagen para esperar sentado mientras el primero está en la mesa. ¿Qué exige la norma de sala?",
        "options": {
          "option:rtg-2026:s-tc:aula-01:rt:a": "Puede quedarse si usa delantal plomado",
          "option:rtg-2026:s-tc:aula-01:rt:b": "Puede quedarse si se sienta lejos del gantry",
          "option:rtg-2026:s-tc:aula-01:rt:c": "No puede quedarse: avisar al equipo",
          "option:rtg-2026:s-tc:aula-01:rt:d": "Puede quedarse si la exposición es breve"
        },
        "feedback": {
          "correct": "Exacto. Otro paciente se trata como miembro del público y espera fuera, donde indique el servicio. Avisa al equipo para organizar la espera.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-tc:aula-02": {
      "hook": "Completa la frase: el pitch es el desplazamiento de la mesa por rotación dividido entre la ... del haz.",
      "guided": {
        "prompt": "¿Qué va en el denominador del pitch?",
        "options": {
          "option:rtg-2026:s-tc:aula-02:rg:a": "El espesor de la mesa",
          "option:rtg-2026:s-tc:aula-02:rg:b": "El tiempo de rotación",
          "option:rtg-2026:s-tc:aula-02:rg:c": "La corriente del tubo",
          "option:rtg-2026:s-tc:aula-02:rg:d": "La anchura del haz"
        },
        "feedback": {
          "correct": "Exacto. El pitch equivale al desplazamiento de la mesa por rotación dividido entre la anchura del haz.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Pintas una pared con un rodillo y avanzas menos que el ancho del rodillo en cada pasada. ¿A qué situación de TC equivale?",
        "options": {
          "option:rtg-2026:s-tc:aula-02:rt:a": "Pitch mayor que 1, sin solapamiento",
          "option:rtg-2026:s-tc:aula-02:rt:b": "Pitch menor que 1, con solapamiento",
          "option:rtg-2026:s-tc:aula-02:rt:c": "Pitch igual a 1, sin solapamiento",
          "option:rtg-2026:s-tc:aula-02:rt:d": "Pitch cero, con la mesa detenida"
        },
        "feedback": {
          "correct": "Exacto. Como cada pasada avanza menos que el ancho del rodillo, las franjas se solapan, igual que con un pitch menor que 1.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-tc:aula-03": {
      "hook": "Completa la frase: con más mAs y todo lo demás igual, el ruido de la imagen ...",
      "guided": {
        "prompt": "Con más mAs y todo lo demás sin cambios, ¿qué hace el ruido de la imagen?",
        "options": {
          "option:rtg-2026:s-tc:aula-03:rg:a": "Aumenta",
          "option:rtg-2026:s-tc:aula-03:rg:b": "Disminuye",
          "option:rtg-2026:s-tc:aula-03:rg:c": "No varía",
          "option:rtg-2026:s-tc:aula-03:rg:d": "Desaparece"
        },
        "feedback": {
          "correct": "Exacto. Llegan más fotones al detector, así que baja el ruido, mientras sube la dosis.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En un teléfono, una foto con poca luz sale granulada; con más luz, el grano baja. ¿Qué relación de TC funciona igual?",
        "options": {
          "option:rtg-2026:s-tc:aula-03:rt:a": "Cortes más finos dan menos ruido, como mucha luz",
          "option:rtg-2026:s-tc:aula-03:rt:b": "Ventana más ancha envía menos fotones al detector",
          "option:rtg-2026:s-tc:aula-03:rt:c": "Más kV hace el yodo más visible en la imagen",
          "option:rtg-2026:s-tc:aula-03:rt:d": "Más fotones dan menos ruido, como con más mAs"
        },
        "feedback": {
          "correct": "Exacto. En ambos casos, más señal llegando al sensor hace que la imagen se vea menos granulada.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-tc:aula-04": {
      "hook": "Completa la frase: un kernel suave da menos ruido y menos ...",
      "guided": {
        "prompt": "¿Qué cede un kernel suave a cambio de menos ruido?",
        "options": {
          "option:rtg-2026:s-tc:aula-04:rg:a": "Dosis de radiación",
          "option:rtg-2026:s-tc:aula-04:rg:b": "Contraste de yodo",
          "option:rtg-2026:s-tc:aula-04:rg:c": "Detalle",
          "option:rtg-2026:s-tc:aula-04:rg:d": "Cantidad de cortes"
        },
        "feedback": {
          "correct": "Exacto. Ese es el compromiso del kernel: menos ruido implica menor resolución espacial.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Una aplicación de fotos tiene un filtro suavizador y otro de nitidez. En la misma foto, el de nitidez realza bordes y también resalta el grano. ¿A qué recurso de TC se parece más?",
        "options": {
          "option:rtg-2026:s-tc:aula-04:rt:a": "Un kernel nítido",
          "option:rtg-2026:s-tc:aula-04:rt:b": "Un kernel suave",
          "option:rtg-2026:s-tc:aula-04:rt:c": "Un pitch mayor",
          "option:rtg-2026:s-tc:aula-04:rt:d": "Más mAs en el estudio"
        },
        "feedback": {
          "correct": "Exacto. Igual que ese filtro, un kernel nítido realza el detalle fino y hace que el fondo se vea más granulado.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-tc:aula-05": {
      "hook": "Completa la frase: una reacción previa al contraste es el principal factor de ...",
      "guided": {
        "prompt": "La historia clínica registra una reacción previa al contraste. ¿Qué representa ese dato?",
        "options": {
          "option:rtg-2026:s-tc:aula-05:rg:a": "Un detalle sin relación con el contraste yodado",
          "option:rtg-2026:s-tc:aula-05:rg:b": "Una reacción que nunca vuelve a repetirse",
          "option:rtg-2026:s-tc:aula-05:rg:c": "El principal factor de riesgo de nueva reacción",
          "option:rtg-2026:s-tc:aula-05:rg:d": "Un motivo para aumentar la velocidad de inyección"
        },
        "feedback": {
          "correct": "Exacto. Por eso debe llegar al equipo antes de que avance el examen.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Un día después de un examen simulado con contraste, el paciente llama al servicio y dice que le apareció una erupción cutánea. Tú atiendes la llamada de práctica. ¿Qué haces?",
        "options": {
          "option:rtg-2026:s-tc:aula-05:rt:a": "Anotar lo informado y pasarlo al equipo de inmediato",
          "option:rtg-2026:s-tc:aula-05:rt:b": "Decirle que es imposible porque ya pasó un día entero",
          "option:rtg-2026:s-tc:aula-05:rt:c": "Recomendarle una pomada y finalizar la llamada",
          "option:rtg-2026:s-tc:aula-05:rt:d": "Pedirle que espere hasta su próxima consulta médica"
        },
        "feedback": {
          "correct": "Exacto. Una erupción cutánea puede aparecer horas o días después. El equipo orienta al paciente a partir de tu aviso.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-tc:aula-06": {
      "hook": "Completa la frase: elegir el protocolo corresponde al equipo; en esta simulación, tu función es ...",
      "guided": {
        "prompt": "En simulación, ¿cuál es tu función respecto al protocolo?",
        "options": {
          "option:rtg-2026:s-tc:aula-06:rg:a": "Elegir el protocolo adecuado según la solicitud",
          "option:rtg-2026:s-tc:aula-06:rg:b": "Ajustar los tiempos de las fases de contraste",
          "option:rtg-2026:s-tc:aula-06:rg:c": "Adaptar el protocolo a cada paciente nuevo",
          "option:rtg-2026:s-tc:aula-06:rg:d": "Verificar e informar discrepancias al equipo"
        },
        "feedback": {
          "correct": "Exacto. Comparas lo que está en la consola con el protocolo y señalas cualquier desacuerdo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En una sala de radiografía durante la práctica clínica, la tabla de técnica publicada difiere de lo que un colega aplica de memoria. La imagen no muestra fallos visibles. ¿Qué haces?",
        "options": {
          "option:rtg-2026:s-tc:aula-06:rt:a": "Copiar el hábito del colega, pues tiene más experiencia",
          "option:rtg-2026:s-tc:aula-06:rt:b": "Llevar la diferencia a supervisión sin culpar a nadie",
          "option:rtg-2026:s-tc:aula-06:rt:c": "Editar la tabla publicada para igualarla al colega",
          "option:rtg-2026:s-tc:aula-06:rt:d": "Dejarlo pasar mientras la imagen parezca aceptable"
        },
        "feedback": {
          "correct": "Exacto. El trabajo sigue protocolos escritos del servicio y todo lo que pueda afectar la calidad se informa para que supervisión lo aclare.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-tc:aula-07": {
      "hook": "Completa la frase: los artefactos en anillo suelen apuntar a un elemento ... defectuoso.",
      "guided": {
        "prompt": "¿Dónde está la causa probable de los artefactos en anillo en una imagen?",
        "options": {
          "option:rtg-2026:s-tc:aula-07:rg:a": "En el detector",
          "option:rtg-2026:s-tc:aula-07:rg:b": "En la mesa de examen",
          "option:rtg-2026:s-tc:aula-07:rg:c": "En la ventana de visualización",
          "option:rtg-2026:s-tc:aula-07:rg:d": "En el delantal del paciente"
        },
        "feedback": {
          "correct": "Exacto. Un elemento detector defectuoso o desalineado es la causa enseñada aquí. La evaluación es tarea técnica.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Cada foto de un teléfono muestra exactamente la misma mancha en el mismo punto, sin importar la escena. Por analogía con los artefactos en anillo, ¿qué sugiere ese patrón?",
        "options": {
          "option:rtg-2026:s-tc:aula-07:rt:a": "El fallo está en cada escena fotografiada",
          "option:rtg-2026:s-tc:aula-07:rt:b": "La mancha depende de la luz de cada foto",
          "option:rtg-2026:s-tc:aula-07:rt:c": "La mancha se va al ajustar el brillo de pantalla",
          "option:rtg-2026:s-tc:aula-07:rt:d": "El fallo está en el dispositivo, no en la escena"
        },
        "feedback": {
          "correct": "Exacto. Un patrón que se repite en distintas escenas apunta al dispositivo, igual que los anillos en distintos pacientes.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:s-tc:aula-08": {
      "hook": "Completa la frase: la visualización y la reconstrucción usan datos ya ...",
      "guided": {
        "prompt": "¿Qué diferencia entre series no requiere una nueva exposición?",
        "options": {
          "option:rtg-2026:s-tc:aula-08:rg:a": "Más mAs durante la exploración",
          "option:rtg-2026:s-tc:aula-08:rg:b": "Un rango de exploración más largo",
          "option:rtg-2026:s-tc:aula-08:rg:c": "Otra ventana u otro plano",
          "option:rtg-2026:s-tc:aula-08:rg:d": "Otra fase de contraste"
        },
        "feedback": {
          "correct": "Exacto. Ambos salen de datos ya medidos, sin nueva exploración.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En práctica clínica, un compañero dice: \"Terminé esta unidad en la aplicación, así que ya puedo operar el tomógrafo solo\". ¿Qué respuesta coincide con lo entrenado aquí?",
        "options": {
          "option:rtg-2026:s-tc:aula-08:rt:a": "No: operar exige formación y supervisión",
          "option:rtg-2026:s-tc:aula-08:rt:b": "Sí, mientras sigas protocolos de memoria",
          "option:rtg-2026:s-tc:aula-08:rt:c": "Sí, si la primera imagen sale nítida",
          "option:rtg-2026:s-tc:aula-08:rt:d": "Sí, porque ya conoces los artefactos"
        },
        "feedback": {
          "correct": "Exacto. Esta unidad entrena razonamiento sobre descripciones en texto. Operar en vivo exige formación formal y supervisión del servicio.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
