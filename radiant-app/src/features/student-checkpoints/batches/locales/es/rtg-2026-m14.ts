// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M14_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m14",
  "unitId": "unit:rtg-2026:m14",
  "contentVersion": "rtg-2026-m14-v1",
  "locale": "es",
  "materialSha256": "899e8edc2e1cf6ca33a98d92f12c84f4b4235b64aa1230764bc7ce43daaa14d9",
  "presentation": {
    "title": "Calidad, gestión e integración",
    "description": "Cierra el núcleo con lo que sostiene un servicio fiable: pruebas y registros de calidad, datos protegidos, flujo justo, lectura crítica, gestión de residuos y casos nuevos.",
    "unitTitle": "Calidad, gestión e integración",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Calidad, gestión e integración."
    }
  },
  "activities": {
    "activity:rtg-2026:m14:aula-01": {
      "step:rtg-2026:m14:aula-01:abertura": {
        "kind": "presentation",
        "title": "Garantía de calidad y control de calidad",
        "body": "Hoy aprenderás a distinguir procedimiento escrito, prueba, registro y acción correctiva en un programa de garantía de calidad.",
        "dialogue": {
          "setting": "Sala de radiografía antes del primer examen",
          "lines": [
            {
              "text": "Antes del primer paciente hago la verificación diaria y anoto el resultado en la hoja de registro. Hoy quedó fuera de rango."
            },
            {
              "text": "Pero la imagen de prueba se ve bien. ¿No podemos seguir y revisarlo después?"
            },
            {
              "text": "¿Qué función cumple cada parte aquí: el procedimiento, la prueba, el registro y la corrección?"
            }
          ]
        }
      },
      "step:rtg-2026:m14:aula-01:conceito": {
        "kind": "presentation",
        "title": "Cuatro piezas de un programa de calidad",
        "body": "Todo servicio que usa radiación en medicina requiere un programa de garantía de calidad con cuatro partes conectadas. El personal sigue un procedimiento escrito. Las pruebas miden el desempeño del equipo frente a un estándar: la prueba de aceptación sigue a la instalación y la prueba de constancia se repite durante el uso según la frecuencia definida por el servicio. Cada resultado queda en un registro archivado. Si sale fuera del estándar, avisas a tu supervisión; el equipo responsable investiga la causa, aplica la acción correctiva, la documenta y repite la prueba. El control de calidad mide; la garantía de calidad abarca todo el programa.",
        "keyPoints": [
          "El procedimiento guía, la prueba mide, el registro documenta y la acción correctiva trata la causa.",
          "La prueba de aceptación sigue a la instalación; la prueba de constancia continúa durante el uso.",
          "Registra todo resultado fuera del estándar y avisa a tu supervisión."
        ]
      },
      "interaction:rtg-2026:m14:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la unidad de técnica y calidad de imagen. ¿Qué significa para el paciente repetir una imagen por un fallo técnico?",
        "help": "Piensa en lo que recibe el paciente cada vez que se acciona el equipo.",
        "feedback": {
          "correct": "Cada repetición suma dosis sin beneficio para el paciente. Evitar repeticiones es uno de los fines del programa de calidad.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la unidad de técnica y calidad de imagen. ¿Qué significa para el paciente repetir una imagen por un fallo técnico?",
        "options": {
          "option:rtg-2026:m14:aula-01:i1:a": {
            "label": "Nada cambia, porque la imagen digital original se borra",
            "explanation": "Borrar el archivo no deshace la exposición que recibió el paciente. Repasa qué entrega cada adquisición."
          },
          "option:rtg-2026:m14:aula-01:i1:b": {
            "label": "Recibe un examen más completo con dos imágenes",
            "explanation": "La segunda imagen reemplaza la primera. Piensa en qué recibe el paciente con esa repetición."
          },
          "option:rtg-2026:m14:aula-01:i1:c": {
            "label": "Recibe una exposición adicional que pudo evitarse",
            "explanation": "Cada repetición suma dosis sin beneficio para el paciente. Evitar repeticiones es uno de los fines del programa de calidad."
          },
          "option:rtg-2026:m14:aula-01:i1:d": {
            "label": "Su dosis total baja porque la segunda imagen es más rápida",
            "explanation": "Adquirir más rápido no anula la primera dosis. La segunda exposición se suma a la anterior."
          }
        }
      },
      "interaction:rtg-2026:m14:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada parte del programa de calidad con la función que cumple.",
        "help": "Pregúntate si cada parte ocurre antes, durante o después de la medición.",
        "feedback": {
          "correct": "Relacionaste las cuatro partes: el procedimiento guía, la prueba mide, el registro documenta y la acción correctiva trata la causa.",
          "incorrect": "Para cada parte pregúntate si da instrucciones, mide, documenta un resultado o resuelve un problema."
        },
        "prompt": "Relaciona cada parte del programa de calidad con la función que cumple.",
        "pairs": {
          "pair:rtg-2026:m14:aula-01:i2:1": {
            "left": "Procedimiento escrito",
            "right": "Indica al equipo cómo hacer la tarea cada día"
          },
          "pair:rtg-2026:m14:aula-01:i2:2": {
            "left": "Prueba de constancia",
            "right": "Mide el desempeño durante el uso frente al estándar"
          },
          "pair:rtg-2026:m14:aula-01:i2:3": {
            "left": "Registro",
            "right": "Documenta el resultado y se archiva en el servicio"
          },
          "pair:rtg-2026:m14:aula-01:i2:4": {
            "left": "Acción correctiva",
            "right": "Atiende la causa cuando el resultado sale de rango"
          }
        }
      },
      "interaction:rtg-2026:m14:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: La verificación diaria salió fuera de rango. Ordena los pasos del programa de calidad según lo enseñado en esta lección.",
        "help": "El ciclo empieza y termina con la misma actividad.",
        "feedback": {
          "correct": "Seguiste el ciclo completo: probar, comparar, registrar y avisar, corregir la causa y volver a probar para confirmar.",
          "incorrect": "Revisa la secuencia: se prueba antes de comparar, se avisa antes de corregir y se repite la prueba para cerrar el ciclo."
        },
        "prompt": "La verificación diaria salió fuera de rango. Ordena los pasos del programa de calidad según lo enseñado en esta lección.",
        "items": {
          "item:rtg-2026:m14:aula-01:i3:5": "Repetir la prueba y registrar el nuevo resultado",
          "item:rtg-2026:m14:aula-01:i3:1": "Realizar la prueba según el procedimiento escrito",
          "item:rtg-2026:m14:aula-01:i3:3": "Registrar el resultado y avisar a la supervisión",
          "item:rtg-2026:m14:aula-01:i3:4": "El equipo responsable investiga y corrige la causa",
          "item:rtg-2026:m14:aula-01:i3:2": "Comparar el resultado con el estándar del servicio"
        }
      },
      "interaction:rtg-2026:m14:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces antes de realizar cualquier examen en este equipo?",
        "help": "¿Qué te dice el resultado medido sobre el equipo, más allá de cómo se vea la imagen?",
        "feedback": {
          "correct": "Documentaste el resultado y llevaste la decisión a quien responde por el equipo antes de exponer a ningún paciente.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces antes de realizar cualquier examen en este equipo?",
        "context": "Comienza tu turno simulado. Ayudas a Caio con la verificación diaria de un equipo de radiografía. El resultado de hoy queda fuera del rango de la hoja de registro del servicio, aunque la imagen de prueba se ve normal. El primer paciente espera en la puerta y la supervisora está en la sala contigua.",
        "options": {
          "option:rtg-2026:m14:aula-01:i4:a": {
            "label": "Seguir con el examen y registrar el dato al final del turno",
            "explanation": "Seguir adelante expone al paciente antes de confirmar el desempeño del equipo. Repasa qué hacer ante un resultado fuera de rango."
          },
          "option:rtg-2026:m14:aula-01:i4:b": {
            "label": "Repetir la prueba hasta que salga un valor dentro de rango",
            "explanation": "Repetir hasta obtener un valor aceptable oculta el primer resultado. Repasa cómo actuar ante un valor fuera del estándar."
          },
          "option:rtg-2026:m14:aula-01:i4:c": {
            "label": "Registrar el resultado y avisar a la supervisora ahora",
            "explanation": "Documentaste el resultado y llevaste la decisión a quien responde por el equipo antes de exponer a ningún paciente."
          },
          "option:rtg-2026:m14:aula-01:i4:d": {
            "label": "Ajustar los factores técnicos por mi cuenta para compensar",
            "explanation": "Ajustar la técnica solo modifica el examen sin tratar la causa, y esa decisión queda fuera de tu papel en la simulación."
          }
        }
      },
      "interaction:rtg-2026:m14:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En otra sala simulada, el tomógrafo regresa de mantenimiento con una pieza reemplazada. La agenda está llena. ¿Qué exige el programa de calidad antes de atender pacientes?",
        "help": "¿Está hoy el equipo en las mismas condiciones que antes del mantenimiento?",
        "feedback": {
          "correct": "Tras un ajuste o reemplazo, el equipo repite las pruebas ligadas a lo que cambió y archiva el registro en el servicio.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En otra sala simulada, el tomógrafo regresa de mantenimiento con una pieza reemplazada. La agenda está llena. ¿Qué exige el programa de calidad antes de atender pacientes?",
        "options": {
          "option:rtg-2026:m14:aula-01:i5:a": {
            "label": "Probar los parámetros afectados y registrar el resultado",
            "explanation": "Tras un ajuste o reemplazo, el equipo repite las pruebas ligadas a lo que cambió y archiva el registro en el servicio."
          },
          "option:rtg-2026:m14:aula-01:i5:b": {
            "label": "Nada, porque el servicio técnico ya lo reparó ayer",
            "explanation": "El servicio necesita mediciones que confirmen que el desempeño volvió a rango. Repasa qué cierra el ciclo."
          },
          "option:rtg-2026:m14:aula-01:i5:c": {
            "label": "Solo avisar verbalmente al siguiente turno sobre el cambio",
            "explanation": "Avisar ayuda, pero sigue haciendo falta una medición y un registro. Repasa qué viene tras un ajuste."
          },
          "option:rtg-2026:m14:aula-01:i5:d": {
            "label": "Atender pacientes primero y probar cuando baje la demanda",
            "explanation": "Atender antes de probar expone a los pacientes a un equipo cuyo desempeño aún no se ha verificado."
          }
        }
      },
      "step:rtg-2026:m14:aula-01:fecho": {
        "kind": "presentation",
        "title": "Medir y documentar la calidad",
        "body": "Ahora puedes identificar procedimiento escrito, prueba, registro y acción correctiva en un programa de garantía de calidad. Si un resultado sale del estándar, regístralo y avisa a tu supervisión antes del próximo examen.",
        "dialogue": {
          "lines": [
            {
              "text": "Una imagen que se ve bien dice una cosa. La medición y la hoja de registro dicen si el equipo aprobó la prueba."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m14:aula-02": {
      "step:rtg-2026:m14:aula-02:abertura": {
        "kind": "presentation",
        "title": "Registros exactos y privacidad del paciente",
        "body": "Hoy aprenderás a verificar una historia clínica y a manejar una discrepancia protegiendo los datos del paciente.",
        "dialogue": {
          "setting": "Estación de trabajo de TC",
          "lines": [
            {
              "text": "La solicitud dice Marta Souza, nacida en 1961. La pantalla dice Marta Sousa, 1967. Seguro es un error de escritura, lo corrijo aquí."
            },
            {
              "text": "Antes de cambiarlo, ¿cómo sabes cuál de los dos es el correcto?"
            },
            {
              "text": "¿Y quién necesita ver esa discrepancia para resolverla?"
            }
          ]
        }
      },
      "step:rtg-2026:m14:aula-02:conceito": {
        "kind": "presentation",
        "title": "Verifica, detente y avisa a la persona adecuada",
        "body": "Un registro fiable coincide con el paciente y contiene datos exactos y actualizados; los cambios se remiten al personal que actualiza la historia clínica. Antes de atender, verifica al menos dos identificadores, como nombre completo y fecha de nacimiento, entre el paciente, la solicitud y la pantalla. Si difieren, detente antes de adquirir imágenes, describe lo encontrado y pide apoyo al equipo. Solo el personal autorizado corrige registros. La información del paciente es confidencial: compártela solo con quienes participan en su atención y la necesitan, siempre por el canal autorizado del servicio, sin fotografiar pantallas ni usar grupos de mensajería.",
        "keyPoints": [
          "Verifica dos identificadores antes de la atención.",
          "Si los datos no coinciden, detente, describe la discrepancia y pide apoyo.",
          "Comparte solo lo necesario, a través del canal autorizado del servicio."
        ]
      },
      "interaction:rtg-2026:m14:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la lección de identificación del paciente. ¿Qué verificas para confirmar la identidad de alguien antes de un examen simulado?",
        "help": "¿Cuántos datos deben coincidir y qué tipo de datos son?",
        "feedback": {
          "correct": "Verificar dos identificadores con el paciente antes de atender reduce el riesgo de confundir a dos personas.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la lección de identificación del paciente. ¿Qué verificas para confirmar la identidad de alguien antes de un examen simulado?",
        "options": {
          "option:rtg-2026:m14:aula-02:i1:a": {
            "label": "Solo el primer nombre, llamado en voz alta en la espera",
            "explanation": "Varias personas pueden compartir el primer nombre. Repasa cuántos identificadores exige la verificación."
          },
          "option:rtg-2026:m14:aula-02:i1:b": {
            "label": "Dos identificadores: nombre completo y fecha de nacimiento",
            "explanation": "Verificar dos identificadores con el paciente antes de atender reduce el riesgo de confundir a dos personas."
          },
          "option:rtg-2026:m14:aula-02:i1:c": {
            "label": "El número de sala y la hora anotados en la agenda",
            "explanation": "La sala y la hora indican dónde y cuándo ocurre el examen. Repasa qué identifica al paciente."
          },
          "option:rtg-2026:m14:aula-02:i1:d": {
            "label": "El tipo de examen, preguntando si viene a una TC",
            "explanation": "Dos personas pueden tener programado el mismo examen. El tipo de estudio no identifica al paciente."
          }
        }
      },
      "interaction:rtg-2026:m14:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces ante la discrepancia entre la solicitud y la pantalla?",
        "help": "La paciente confirmó sus propios datos. ¿Eso te autoriza a modificar el registro del servicio?",
        "feedback": {
          "correct": "Te detuviste antes de adquirir imágenes y llevaste ambos registros a quien puede verificarlos y corregirlos.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces ante la discrepancia entre la solicitud y la pantalla?",
        "context": "En la simulación, la solicitud en papel dice Marta Souza, nacida el 12 de marzo de 1961. La lista de trabajo (Modality Worklist) de la estación muestra Marta Sousa, nacida el 12 de marzo de 1967. La paciente confirma que su apellido lleva z y que nació en 1961. Todavía no has iniciado la adquisición.",
        "options": {
          "option:rtg-2026:m14:aula-02:i2:a": {
            "label": "Editar el nombre y el año en la estación y continuar",
            "explanation": "Modificarlo por tu cuenta introduce una corrección sin verificar en el sistema. Repasa quién está autorizado a editar el registro."
          },
          "option:rtg-2026:m14:aula-02:i2:b": {
            "label": "Continuar porque coinciden el primer nombre y el día",
            "explanation": "Una coincidencia parcial no basta: difieren el apellido y el año de nacimiento. Repasa qué hacer ante una discrepancia."
          },
          "option:rtg-2026:m14:aula-02:i2:c": {
            "label": "Hacer una pausa, describir la discrepancia y llamar al equipo",
            "explanation": "Te detuviste antes de adquirir imágenes y llevaste ambos registros a quien puede verificarlos y corregirlos."
          },
          "option:rtg-2026:m14:aula-02:i2:d": {
            "label": "Elegir otra Marta de la lista con datos parecidos",
            "explanation": "Un registro parecido puede pertenecer a otra persona. Elegir por parecido provoca justo el error que evita la verificación."
          }
        }
      },
      "interaction:rtg-2026:m14:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada situación simulada con la acción que protege la información.",
        "help": "¿Podría el dato estar mal, salir del sistema o llegar a alguien que no lo necesita?",
        "feedback": {
          "correct": "Emparejaste cada situación con su cuidado: pausar ante discrepancia, mostrar sin copiar, limitar acceso y mantener el registro actualizado.",
          "incorrect": "Para cada ejemplo pregúntate cuál es el riesgo: seguir con error, copiar datos, abrirlos a quien no corresponde o dejar datos desactualizados."
        },
        "prompt": "Relaciona cada situación simulada con la acción que protege la información.",
        "pairs": {
          "pair:rtg-2026:m14:aula-02:i3:1": {
            "left": "La solicitud y la pantalla muestran fechas distintas",
            "right": "Detenerte antes de adquirir imágenes y pedir apoyo al equipo"
          },
          "pair:rtg-2026:m14:aula-02:i3:2": {
            "left": "Necesitas mostrar la discrepancia a la supervisora",
            "right": "Usar la estación de trabajo sin fotografiar la pantalla"
          },
          "pair:rtg-2026:m14:aula-02:i3:3": {
            "left": "Un compañero de otro servicio pide ver el examen",
            "right": "Mantenerlo cerrado porque no participa en esa atención"
          },
          "pair:rtg-2026:m14:aula-02:i3:4": {
            "left": "El paciente avisa que cambió su número de teléfono",
            "right": "Remitir la actualización al área que gestiona el registro"
          }
        }
      },
      "interaction:rtg-2026:m14:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cuál es la acción segura en este punto?",
        "help": "Este registro afecta a dos personas. ¿Qué impide que el error avance por el sistema?",
        "feedback": {
          "correct": "Detuviste el envío de las imágenes y dejaste que quien puede corregir el registro investigue el cruce sin otra exposición.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cuál es la acción segura en este punto?",
        "context": "En una simulación de radiografía, terminas el examen y notas que las imágenes del Sr. Jorge se guardaron en la historia clínica de otro paciente por seleccionar a la persona equivocada en la lista de trabajo. Aún no se han enviado para informe. Duda sugiere borrar todo y repetir el examen para que nadie se entere.",
        "options": {
          "option:rtg-2026:m14:aula-02:i4:a": {
            "label": "Borrar las imágenes y repetir el examen del Sr. Jorge",
            "explanation": "Repetir el examen expone al Sr. Jorge otra vez sin motivo y borrar elimina la pista para investigar el cruce."
          },
          "option:rtg-2026:m14:aula-02:i4:b": {
            "label": "Avisar ahora a la supervisión y retener las imágenes",
            "explanation": "Detuviste el envío de las imágenes y dejaste que quien puede corregir el registro investigue el cruce sin otra exposición."
          },
          "option:rtg-2026:m14:aula-02:i4:c": {
            "label": "Renombrar el registro por tu cuenta y enviarlo para informe",
            "explanation": "Renombrarlo por tu cuenta altera los registros de dos pacientes sin verificación. Repasa quién puede hacer esa corrección."
          },
          "option:rtg-2026:m14:aula-02:i4:d": {
            "label": "Enviar las imágenes así y avisar cuando llegue el informe",
            "explanation": "Enviarlas ahora pondría el examen de una persona en la historia clínica de otra. Repasa qué debe ocurrir primero."
          }
        }
      },
      "interaction:rtg-2026:m14:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En un mostrador concurrido de mamografía en simulación, la recepcionista debe confirmar la fecha de nacimiento de la Sra. Marta. ¿Cómo puede verificarla cuidando la privacidad?",
        "help": "La verificación debe hacerse igual. Piensa en quién necesita escuchar ese dato.",
        "feedback": {
          "correct": "La paciente aporta su dato y la recepcionista lo compara con el registro sin compartirlo con las personas de la fila.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En un mostrador concurrido de mamografía en simulación, la recepcionista debe confirmar la fecha de nacimiento de la Sra. Marta. ¿Cómo puede verificarla cuidando la privacidad?",
        "options": {
          "option:rtg-2026:m14:aula-02:i5:a": {
            "label": "Leer la fecha en voz alta y pedirle que asienta si está bien",
            "explanation": "Leerla en voz alta la expone ante quienes están cerca y un paciente puede asentir por error. Repasa cómo verificar con privacidad."
          },
          "option:rtg-2026:m14:aula-02:i5:b": {
            "label": "Omitir la verificación porque demasiada gente puede oír",
            "explanation": "Omitir la verificación deja incompleta la identificación. Busca cómo verificar el dato protegiéndolo."
          },
          "option:rtg-2026:m14:aula-02:i5:c": {
            "label": "Pedir al acompañante que diga la fecha desde lejos",
            "explanation": "Preguntar a distancia difunde tanto la pregunta como la respuesta. Repasa quién necesita conocer ese dato."
          },
          "option:rtg-2026:m14:aula-02:i5:d": {
            "label": "Pedirle su documento o que diga la fecha en voz baja",
            "explanation": "La paciente aporta su dato y la recepcionista lo compara con el registro sin compartirlo con las personas de la fila."
          }
        }
      },
      "step:rtg-2026:m14:aula-02:fecho": {
        "kind": "presentation",
        "title": "Datos exactos, compartidos solo si hace falta",
        "body": "Ahora puedes verificar identificadores entre el paciente, la solicitud y la pantalla, detenerte ante una discrepancia e informarla a quien puede resolverla por el canal autorizado del servicio.",
        "dialogue": {
          "lines": [
            {
              "text": "Entonces le mostraré la discrepancia a la Profa. Lia aquí en la estación. Ella verá quién puede corregirla."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m14:aula-03": {
      "step:rtg-2026:m14:aula-03:abertura": {
        "kind": "presentation",
        "title": "Organización, acceso y atención centrada en la persona",
        "body": "Hoy aprenderás a organizar un flujo de atención con restricciones y a explicar el motivo de cada prioridad propuesta.",
        "dialogue": {
          "setting": "Servicio de imagen de un hospital público, mañana llena",
          "lines": [
            {
              "text": "Cerraron una sala por mantenimiento y toda la agenda de la mañana pasó aquí. Hay pacientes esperando desde las 07:00."
            },
            {
              "text": "Disculpe, yo llegué primero. ¿Por qué el señor de la camilla pasó antes que yo?",
              "name": "Sra. Marta"
            },
            {
              "text": "¿Qué criterios explican el orden? ¿Y cómo explicárselo sin hablar del caso de él?"
            }
          ]
        }
      },
      "step:rtg-2026:m14:aula-03:conceito": {
        "kind": "presentation",
        "title": "Un orden justo tiene criterios claros",
        "body": "Cuando faltan salas o tiempo, el orden de llegada no basta. El equipo clínico evalúa primero urgencia y riesgo: las emergencias requieren atención inmediata, otros casos prioritarios avanzan y los demás esperan su turno. La fragilidad o la necesidad de apoyo, como edad avanzada, embarazo o movilidad limitada, también pesan según la política del servicio y las reglas locales; en muchos lugares ciertos grupos tienen prioridad garantizada. Se aplican criterios clínicos sin discriminación. En simulación, identifica restricciones, propón un orden con motivos a la supervisión y explica la espera sin revelar datos ajenos.",
        "keyPoints": [
          "El equipo clínico evalúa la gravedad y el riesgo.",
          "La condición de la persona define la prioridad.",
          "Explica el motivo de la espera protegiendo la información de otros pacientes."
        ]
      },
      "interaction:rtg-2026:m14:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la lección anterior. Al explicar por qué otro paciente fue atendido primero, ¿qué debes dejar fuera de la explicación?",
        "help": "¿Cuál de estos datos pertenece a otra persona?",
        "feedback": {
          "correct": "El motivo de atención de otra persona es privado. Explica los criterios generales y reserva su caso.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la lección anterior. Al explicar por qué otro paciente fue atendido primero, ¿qué debes dejar fuera de la explicación?",
        "options": {
          "option:rtg-2026:m14:aula-03:i1:a": {
            "label": "Los criterios generales del servicio para organizar turnos",
            "explanation": "Los criterios generales pueden y deben explicarse. Repasa qué te enseñó a proteger la lección anterior."
          },
          "option:rtg-2026:m14:aula-03:i1:b": {
            "label": "Una estimación de cuánto más podría durar la espera",
            "explanation": "Dar una estimación ayuda al paciente sin revelar datos de nadie más. Repasa qué debe quedar fuera."
          },
          "option:rtg-2026:m14:aula-03:i1:c": {
            "label": "Una disculpa por el retraso en la agenda del servicio",
            "explanation": "Disculparse por la demora no revela información de ninguna otra persona."
          },
          "option:rtg-2026:m14:aula-03:i1:d": {
            "label": "Los datos de salud del paciente que pasó primero",
            "explanation": "El motivo de atención de otra persona es privado. Explica los criterios generales y reserva su caso."
          }
        }
      },
      "interaction:rtg-2026:m14:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada dato de la mañana simulada en un hospital público con el tipo de factor que representa.",
        "help": "Fíjate en el origen de cada dato, sin importar a quién beneficie.",
        "feedback": {
          "correct": "Identificaste los cuatro factores: restricciones del servicio, fragilidad y necesidad de apoyo, evaluación del equipo y orden de llegada.",
          "incorrect": "Pregúntate de dónde surge cada dato: del servicio, de la necesidad de apoyo, de la evaluación clínica o del reloj."
        },
        "prompt": "Relaciona cada dato de la mañana simulada en un hospital público con el tipo de factor que representa.",
        "pairs": {
          "pair:rtg-2026:m14:aula-03:i2:1": {
            "left": "Sala 2 cerrada por mantenimiento",
            "right": "Restricción del servicio"
          },
          "pair:rtg-2026:m14:aula-03:i2:2": {
            "left": "Paciente de 72 años que necesita apoyo al caminar",
            "right": "Fragilidad y necesidad de apoyo"
          },
          "pair:rtg-2026:m14:aula-03:i2:3": {
            "left": "El equipo clínico clasificó un caso como urgente",
            "right": "Gravedad y riesgo evaluados por el equipo"
          },
          "pair:rtg-2026:m14:aula-03:i2:4": {
            "left": "Paciente llegado a las 07:10 sin otros factores",
            "right": "Orden de llegada"
          }
        }
      },
      "interaction:rtg-2026:m14:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los pasos para reorganizar la agenda de la mañana simulada según lo enseñado en esta lección.",
        "help": "¿Qué debes saber antes de proponer y quién debe aprobarlo antes de explicarlo?",
        "feedback": {
          "correct": "Empieza por hechos y criterios, presenta tu propuesta a quien decide y finalmente explica la espera a quienes aguardan.",
          "incorrect": "Repasa el concepto: identifica restricciones antes de proponer y espera la decisión de supervisión antes de explicar la espera."
        },
        "prompt": "Ordena los pasos para reorganizar la agenda de la mañana simulada según lo enseñado en esta lección.",
        "items": {
          "item:rtg-2026:m14:aula-03:i3:3": "Proponer un orden a la supervisión explicando cada criterio",
          "item:rtg-2026:m14:aula-03:i3:1": "Identificar restricciones: salas, horarios y preparaciones",
          "item:rtg-2026:m14:aula-03:i3:4": "Explicar la espera protegiendo los datos de cada paciente",
          "item:rtg-2026:m14:aula-03:i3:2": "Identificar urgencias y fragilidades evaluadas por el equipo"
        }
      },
      "interaction:rtg-2026:m14:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué respuesta muestra respeto tanto por la Sra. Marta como por el Sr. Jorge?",
        "help": "La Sra. Marta necesita conocer el criterio. ¿Qué detalles no le corresponde saber?",
        "feedback": {
          "correct": "Explicaste el criterio, reconociste su espera y ofreciste un dato concreto sin hablar del caso del otro paciente.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué respuesta muestra respeto tanto por la Sra. Marta como por el Sr. Jorge?",
        "context": "En la simulación, la Sra. Marta, de 58 años, lleva 40 minutos esperando una radiografía. Vio que enfermería llevó al Sr. Jorge en camilla como caso urgente. Cuando lo atendieron antes, acudió molesta al mostrador a preguntar por qué pasó primero.",
        "options": {
          "option:rtg-2026:m14:aula-03:i4:a": {
            "label": "\"Está grave, creen que se fracturó la cadera. Usted entiende, ¿verdad?\"",
            "explanation": "Esa respuesta explica el orden revelando datos de salud del Sr. Jorge. Repasa qué debe mantenerse privado."
          },
          "option:rtg-2026:m14:aula-03:i4:b": {
            "label": "\"El equipo atiende primero los casos urgentes. Voy a consultar cuánto falta\".",
            "explanation": "Explicaste el criterio, reconociste su espera y ofreciste un dato concreto sin hablar del caso del otro paciente."
          },
          "option:rtg-2026:m14:aula-03:i4:c": {
            "label": "\"Así son las reglas. Si reclama, su espera solo se alargará más\".",
            "explanation": "Amenazar con más espera castiga la pregunta. Repasa cómo escuchar con respeto y explicar la espera."
          },
          "option:rtg-2026:m14:aula-03:i4:d": {
            "label": "\"No lo sé, solo llamo a quien aparece en pantalla. Espere allá\".",
            "explanation": "Pedirle que espere sin explicación deja a la Sra. Marta sin el motivo al que tiene derecho."
          }
        }
      },
      "interaction:rtg-2026:m14:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué le informas a la supervisora para que decida a quién reprogramar?",
        "help": "¿Cuántos factores aparecen en este caso y quién debe ponderarlos?",
        "feedback": {
          "correct": "Reuniste los tres datos con sus motivos y dejaste la decisión a quien responde por la agenda.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué le informas a la supervisora para que decida a quién reprogramar?",
        "context": "Al final de la tarde en una simulación de RM en hospital público, un estudio se prolongó y solo queda cupo para dos de tres pacientes en espera. El médico marcó el primero como urgente; el segundo tiene 81 años; el tercero llegó primero para un examen de rutina. La supervisora pide tu propuesta.",
        "options": {
          "option:rtg-2026:m14:aula-03:i5:a": {
            "label": "Quién llegó primero, porque es el criterio más fácil de explicar",
            "explanation": "El orden de llegada es un factor, pero usarlo solo ignora la urgencia clínica y la fragilidad. Repasa los otros criterios."
          },
          "option:rtg-2026:m14:aula-03:i5:b": {
            "label": "Qué caso es urgente, quién necesita apoyo y quién llegó antes",
            "explanation": "Reuniste los tres datos con sus motivos y dejaste la decisión a quien responde por la agenda."
          },
          "option:rtg-2026:m14:aula-03:i5:c": {
            "label": "Mi sugerencia de reprogramar a quien parezca menos molesto",
            "explanation": "La paciencia no es criterio: quienes menos reclaman quedarían siempre al final. Repasa qué justifica la prioridad."
          },
          "option:rtg-2026:m14:aula-03:i5:d": {
            "label": "Nada; fijo yo el orden y aviso a las tres personas que esperan",
            "explanation": "Decidir por tu cuenta reemplaza a la supervisora, que es quien responde en esta simulación."
          }
        }
      },
      "step:rtg-2026:m14:aula-03:fecho": {
        "kind": "presentation",
        "title": "Explicar el motivo de la espera",
        "body": "Ahora puedes identificar restricciones, reconocer urgencias evaluadas por el equipo y fragilidades que requieren apoyo, proponer un orden con motivos y explicar la espera sin hablar del caso de otra persona.",
        "dialogue": {
          "lines": [
            {
              "text": "Ahora entiendo. Esperar se siente distinto cuando una sabe el motivo.",
              "name": "Sra. Marta"
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m14:aula-04": {
      "step:rtg-2026:m14:aula-04:abertura": {
        "kind": "presentation",
        "title": "Investigación y lectura crítica",
        "body": "Hoy aprenderás a distinguir fuente, evidencia, incertidumbre y afirmación comercial en un material técnico.",
        "dialogue": {
          "setting": "Sala de estudio del servicio docente",
          "lines": [
            {
              "text": "Mira este folleto: \"Nuestro detector reduce la dosis en un 40 % sin perder calidad de imagen\". ¿Puedo citarlo en mi trabajo?"
            },
            {
              "text": "¿Quién escribió eso, quién lo midió y quién se beneficia si lo crees?"
            },
            {
              "text": "Preguntemos cuatro cosas: de dónde viene, qué lo respalda, cuánta certeza hay y quién está vendiendo algo."
            }
          ]
        }
      },
      "step:rtg-2026:m14:aula-04:conceito": {
        "kind": "presentation",
        "title": "Cuatro preguntas para cualquier fuente",
        "body": "Haz cuatro preguntas en orden al leer un texto técnico. Fuente: ¿quién lo escribió y dónde se publicó? Evidencia: ¿qué tipo de estudio respalda la afirmación? Las revisiones sistemáticas y varios ensayos bien realizados pesan más que series pequeñas u opiniones. Incertidumbre: ¿hay limitaciones, sesgos o resultados contradictorios? Todo ello reduce la confianza. Interés económico: ¿obtiene el autor beneficio comercial? Declarar un vínculo económico permite al lector juzgar el hallazgo; no lo vuelve falso. Toma un folleto comercial como punto de partida para buscar estudios independientes. Los protocolos combinan instrucciones del fabricante y evidencia científica actualizada.",
        "keyPoints": [
          "Pregunta en orden por fuente, evidencia, incertidumbre e interés económico.",
          "El diseño del estudio determina cuánto peso tiene una afirmación.",
          "Un vínculo económico declarado invita a revisar la evidencia con mayor cuidado."
        ]
      },
      "interaction:rtg-2026:m14:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la primera lección de esta unidad. En un programa de calidad, ¿qué demuestra que alguien hizo una prueba y qué resultado obtuvo?",
        "help": "¿Cuál de las cuatro partes del programa de calidad existe para poder consultarse después?",
        "feedback": {
          "correct": "El registro aporta evidencia de que la prueba se realizó. Hoy buscarás el equivalente en un texto: qué respalda la afirmación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la primera lección de esta unidad. En un programa de calidad, ¿qué demuestra que alguien hizo una prueba y qué resultado obtuvo?",
        "options": {
          "option:rtg-2026:m14:aula-04:i1:a": {
            "label": "El registro archivado en el servicio",
            "explanation": "El registro aporta evidencia de que la prueba se realizó. Hoy buscarás el equivalente en un texto: qué respalda la afirmación."
          },
          "option:rtg-2026:m14:aula-04:i1:b": {
            "label": "La memoria de quien trabajó en ese turno",
            "explanation": "Un recuerdo no se puede verificar ni comparar con otro día. Repasa qué conserva el resultado disponible."
          },
          "option:rtg-2026:m14:aula-04:i1:c": {
            "label": "Lo bien que se vio la última imagen en la pantalla",
            "explanation": "La apariencia no entrega la medición de la prueba. Repasa qué se guarda tras medir."
          },
          "option:rtg-2026:m14:aula-04:i1:d": {
            "label": "La palabra del fabricante del equipo",
            "explanation": "El fabricante declara el desempeño esperado. El servicio documenta la prueba realizada ese día."
          }
        }
      },
      "interaction:rtg-2026:m14:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada fragmento de material técnico con la pregunta que ayuda a responder.",
        "help": "Cada fragmento responde a una pregunta diferente.",
        "feedback": {
          "correct": "Ubicaste las cuatro pistas: origen del texto, diseño del estudio, variación de resultados y vínculo económico del autor.",
          "incorrect": "Revisa a qué apunta cada fragmento: quién publicó, qué estudio se hizo, qué limitó el hallazgo o quién financió."
        },
        "prompt": "Relaciona cada fragmento de material técnico con la pregunta que ayuda a responder.",
        "pairs": {
          "pair:rtg-2026:m14:aula-04:i2:1": {
            "left": "\"Artículo de revista científica con autores y fecha\"",
            "right": "Fuente: de dónde proviene el texto"
          },
          "pair:rtg-2026:m14:aula-04:i2:2": {
            "left": "\"Revisión sistemática de 12 estudios\"",
            "right": "Evidencia: qué respalda la afirmación"
          },
          "pair:rtg-2026:m14:aula-04:i2:3": {
            "left": "\"Los resultados variaron entre hospitales\"",
            "right": "Incertidumbre: cuánta confianza merece"
          },
          "pair:rtg-2026:m14:aula-04:i2:4": {
            "left": "\"Estudio financiado por el fabricante\"",
            "right": "Interés económico: quién gana con la conclusión"
          }
        }
      },
      "interaction:rtg-2026:m14:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena las preguntas de lectura crítica según la secuencia enseñada en esta lección.",
        "help": "La primera pregunta mira más allá de lo escrito, hacia su procedencia.",
        "feedback": {
          "correct": "Fuente, evidencia, incertidumbre e interés económico: la secuencia lleva del origen del texto a los motivos de quien escribe.",
          "incorrect": "Repasa el concepto: empieza por el origen del texto y termina en los intereses detrás de la afirmación."
        },
        "prompt": "Ordena las preguntas de lectura crítica según la secuencia enseñada en esta lección.",
        "items": {
          "item:rtg-2026:m14:aula-04:i3:1": "¿Quién lo escribió y dónde se publicó?",
          "item:rtg-2026:m14:aula-04:i3:3": "¿Qué limitaciones o desacuerdos muestra el texto?",
          "item:rtg-2026:m14:aula-04:i3:4": "¿Quién gana si se acepta la conclusión?",
          "item:rtg-2026:m14:aula-04:i3:2": "¿Qué tipo de estudio respalda la afirmación?"
        }
      },
      "interaction:rtg-2026:m14:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cómo debería usar Duda esa afirmación en su trabajo?",
        "help": "¿Responde el folleto alguna de las cuatro preguntas además de la primera?",
        "feedback": {
          "correct": "Le diste el peso que merece: una afirmación comercial que todavía no muestra evidencia respaldada.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo debería usar Duda esa afirmación en su trabajo?",
        "context": "En la simulación, un representante comercial deja un folleto en el servicio: \"Nuestro sistema reduce la dosis en un 40 % sin perder calidad de imagen\". El folleto no cita ningún estudio, ni cómo se midió la dosis ni en qué exámenes. Duda quiere usarlo como hecho probado en un trabajo académico.",
        "options": {
          "option:rtg-2026:m14:aula-04:i4:a": {
            "label": "Citarla como hecho porque el fabricante conoce su producto",
            "explanation": "Conocer el producto no demuestra cómo se midió la dosis. Repasa qué respalda una afirmación."
          },
          "option:rtg-2026:m14:aula-04:i4:b": {
            "label": "Descartarla porque todo lo de un fabricante es falso",
            "explanation": "Un interés comercial no prueba que algo sea falso; señala la necesidad de verificación independiente."
          },
          "option:rtg-2026:m14:aula-04:i4:c": {
            "label": "Atribuirla al fabricante y buscar estudios independientes",
            "explanation": "Le diste el peso que merece: una afirmación comercial que todavía no muestra evidencia respaldada."
          },
          "option:rtg-2026:m14:aula-04:i4:d": {
            "label": "Cambiar \"40 %\" por \"casi la mitad\" para sonar cautelosa",
            "explanation": "Cambiar el número no crea evidencia y altera lo que dijo la fuente. Repasa cómo presentar la afirmación."
          }
        }
      },
      "interaction:rtg-2026:m14:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Un artículo de acceso abierto compara dos protocolos en 18 pacientes de un centro único y dice que el nuevo \"debe reemplazar\" al anterior. Un autor declara ser consultor del fabricante. ¿Cuál es la lectura más cuidadosa?",
        "help": "Pasa el artículo por las cuatro preguntas antes de aceptar su conclusión.",
        "feedback": {
          "correct": "El tamaño del estudio, el centro único y el vínculo declarado cuentan. Los ponderaste antes de aceptar la conclusión.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Un artículo de acceso abierto compara dos protocolos en 18 pacientes de un centro único y dice que el nuevo \"debe reemplazar\" al anterior. Un autor declara ser consultor del fabricante. ¿Cuál es la lectura más cuidadosa?",
        "options": {
          "option:rtg-2026:m14:aula-04:i5:a": {
            "label": "Es un hallazgo inicial de estudio pequeño con vínculo declarado que pide confirmación",
            "explanation": "El tamaño del estudio, el centro único y el vínculo declarado cuentan. Los ponderaste antes de aceptar la conclusión."
          },
          "option:rtg-2026:m14:aula-04:i5:b": {
            "label": "Es definitivo porque salió en una revista científica de acceso abierto para cualquier lector",
            "explanation": "Estar publicado responde a la fuente. Repasa cuánto respaldo dan 18 pacientes de un solo hospital."
          },
          "option:rtg-2026:m14:aula-04:i5:c": {
            "label": "Es inválido porque uno de los autores mantiene un vínculo con el fabricante del equipo",
            "explanation": "El autor declaró el vínculo para que los lectores lo ponderen. Declararlo no invalida el estudio."
          },
          "option:rtg-2026:m14:aula-04:i5:d": {
            "label": "No tiene ningún valor porque un estudio hecho en un centro único no debe considerarse",
            "explanation": "Un estudio pequeño aún aporta indicios. Repasa la diferencia entre incertidumbre y descarte total."
          }
        }
      },
      "step:rtg-2026:m14:aula-04:fecho": {
        "kind": "presentation",
        "title": "Leer antes de repetir",
        "body": "Ahora puedes identificar en un material técnico la fuente, la evidencia, sus incertidumbres y los intereses del autor. Usa las afirmaciones comerciales como punto de partida para buscar estudios independientes.",
        "dialogue": {
          "lines": [
            {
              "text": "Llamaré al folleto por lo que es. Luego buscaré mediciones de alguien que no esté vendiendo el producto."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m14:aula-05": {
      "step:rtg-2026:m14:aula-05:abertura": {
        "kind": "presentation",
        "title": "Calidad y responsabilidad ambiental",
        "body": "Hoy aprenderás a usar el plan de gestión de residuos del servicio para identificar el destino y registro de cada material.",
        "dialogue": {
          "setting": "Sala de imagen con contraste tras el procedimiento",
          "lines": [
            {
              "text": "Terminó el procedimiento. Aguja, guante, envoltorio, frasco... todo va en la misma bolsa, ¿verdad?"
            },
            {
              "text": "Cada material tiene una categoría y eso define qué contenedor usar. Sepáralo enseguida, aquí mismo."
            },
            {
              "text": "¿Dónde indica este servicio qué hacer con cada material?"
            }
          ]
        }
      },
      "step:rtg-2026:m14:aula-05:conceito": {
        "kind": "presentation",
        "title": "Categorías de residuos y el plan del servicio",
        "body": "Todo centro de salud necesita un plan de gestión de residuos con seis pasos: segregación, acondicionamiento, etiquetado, transporte, almacenamiento y disposición final. Quien genera el residuo lo separa en el momento y lugar de origen. Las categorías incluyen residuo común, infeccioso y patológico con riesgo biológico, material cortopunzante, químico como revelador y fijador, farmacéutico y desechos radiactivos. El material cortopunzante va en recipiente rígido retirado al llegar a tres cuartos de su capacidad. Los desechos radiactivos se etiquetan con el radionúclido y se almacenan tras blindaje para decaimiento. Los colores varían por país; consulta el plan del servicio y pregunta ante dudas.",
        "keyPoints": [
          "Separa los residuos por categoría en el momento y lugar donde se generan.",
          "Reconoce las categorías: común, infeccioso, cortopunzante, químico, farmacéutico y desechos radiactivos.",
          "El plan de gestión de residuos define contenedor, destino y documentación."
        ]
      },
      "interaction:rtg-2026:m14:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la primera lección de esta unidad. ¿Qué parte del programa de calidad describe cómo ejecuta el equipo una tarea diaria?",
        "help": "¿Qué parte es un documento que consultas antes de actuar?",
        "feedback": {
          "correct": "Un procedimiento escrito explica cómo hacer la tarea. El plan de gestión de residuos es el procedimiento escrito para descartar materiales.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la primera lección de esta unidad. ¿Qué parte del programa de calidad describe cómo ejecuta el equipo una tarea diaria?",
        "options": {
          "option:rtg-2026:m14:aula-05:i1:a": {
            "label": "La prueba de constancia",
            "explanation": "La prueba mide el desempeño del equipo. Repasa cuál de las cuatro partes describe cómo realizar una actividad."
          },
          "option:rtg-2026:m14:aula-05:i1:b": {
            "label": "El procedimiento escrito",
            "explanation": "Un procedimiento escrito explica cómo hacer la tarea. El plan de gestión de residuos es el procedimiento escrito para descartar materiales."
          },
          "option:rtg-2026:m14:aula-05:i1:c": {
            "label": "La acción correctiva",
            "explanation": "La acción correctiva llega después de un problema. Repasa qué parte guía el trabajo cotidiano."
          },
          "option:rtg-2026:m14:aula-05:i1:d": {
            "label": "El registro de resultados de pruebas",
            "explanation": "El registro documenta lo realizado. Otra parte indica cómo hacerlo."
          }
        }
      },
      "interaction:rtg-2026:m14:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada material de la simulación con su categoría de residuos según la OMS.",
        "help": "La categoría depende del peligro del material, sin importar dónde se usó.",
        "feedback": {
          "correct": "Clasificaste los materiales según su peligro: cortopunzante, químico, radiactivo y sin ninguno de esos riesgos.",
          "incorrect": "Para cada material pregúntate si puede pinchar o cortar, si es químico, si es radiactivo o si equivale a basura doméstica."
        },
        "prompt": "Relaciona cada material de la simulación con su categoría de residuos según la OMS.",
        "pairs": {
          "pair:rtg-2026:m14:aula-05:i2:1": {
            "left": "Aguja usada en punción venosa",
            "right": "Material cortopunzante en recipiente rígido"
          },
          "pair:rtg-2026:m14:aula-05:i2:2": {
            "left": "Fijador usado de una procesadora de películas",
            "right": "Residuo químico en contenedor específico"
          },
          "pair:rtg-2026:m14:aula-05:i2:3": {
            "left": "Papel de una oficina administrativa",
            "right": "Residuo común"
          },
          "pair:rtg-2026:m14:aula-05:i2:4": {
            "left": "Frasco con resto de material radiactivo",
            "right": "Desechos radiactivos etiquetados para decaimiento"
          }
        }
      },
      "interaction:rtg-2026:m14:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena las etapas del manejo de residuos según la secuencia enseñada en esta lección.",
        "help": "El primer paso ocurre en la sala donde surge el residuo; el último, fuera del servicio.",
        "feedback": {
          "correct": "Segregar, acondicionar, etiquetar, transportar y almacenar, y enviar a disposición final. El plan del servicio fija estos pasos.",
          "incorrect": "Repasa el concepto: empieza separando donde se genera el residuo y termina llevándolo a su destino final."
        },
        "prompt": "Ordena las etapas del manejo de residuos según la secuencia enseñada en esta lección.",
        "items": {
          "item:rtg-2026:m14:aula-05:i3:5": "Enviar al destino final adecuado para su disposición",
          "item:rtg-2026:m14:aula-05:i3:1": "Separar por categoría en el momento y lugar de generación",
          "item:rtg-2026:m14:aula-05:i3:4": "Transportar y almacenar dentro del establecimiento",
          "item:rtg-2026:m14:aula-05:i3:2": "Colocar en el contenedor o bolsa de esa categoría",
          "item:rtg-2026:m14:aula-05:i3:3": "Identificar el contenedor con el símbolo de peligro"
        }
      },
      "interaction:rtg-2026:m14:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces ante el recipiente lleno de cortopunzantes?",
        "help": "¿Qué te indica la línea de tres cuartos en el recipiente?",
        "feedback": {
          "correct": "Cambia el recipiente al llegar a tres cuartos de su capacidad. La aguja entra en el nuevo sin reencapuchar.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces ante el recipiente lleno de cortopunzantes?",
        "context": "En una sala simulada de TC con contraste, Caio acaba de canalizar una vía intravenosa y va a descartar la aguja. Ves que el recipiente rígido de material cortopunzante ya pasó la línea de tres cuartos. No hay otro recipiente en la sala. Duda sugiere empujar el contenido con mano enguantada para que quepa una aguja más.",
        "options": {
          "option:rtg-2026:m14:aula-05:i4:a": {
            "label": "Empujar el contenido con cuidado para que quepa la aguja",
            "explanation": "Empujar el contenido expone tu mano a las agujas descartadas. Repasa cuándo cambiar el recipiente."
          },
          "option:rtg-2026:m14:aula-05:i4:b": {
            "label": "Sugerir reencapuchar la aguja y dejarla en la mesa hasta el fin del turno",
            "explanation": "Reencapuchar es causa frecuente de pinchazos y dejar la aguja en la mesa mantiene el riesgo. Repasa el manejo de cortopunzantes."
          },
          "option:rtg-2026:m14:aula-05:i4:c": {
            "label": "Avisar a Caio y pedir un recipiente nuevo al equipo sin comprimir",
            "explanation": "Cambia el recipiente al llegar a tres cuartos de su capacidad. La aguja entra en el nuevo sin reencapuchar."
          },
          "option:rtg-2026:m14:aula-05:i4:d": {
            "label": "Sugerir poner la aguja al fondo de la bolsa de residuo común",
            "explanation": "Una aguja en residuo común puede herir a quien recolecta. El material cortopunzante solo va en recipiente rígido."
          }
        }
      },
      "interaction:rtg-2026:m14:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cómo averiguas el destino correcto del delantal?",
        "help": "La lección no puso este material como ejemplo. ¿Dónde guarda el servicio la respuesta?",
        "feedback": {
          "correct": "El plan del servicio indica el destino de cada material. Pregunta siempre antes de desechar algo sobre lo que tengas dudas.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo averiguas el destino correcto del delantal?",
        "context": "Durante una limpieza de fin de año en un servicio simulado, encuentras al fondo de un armario un delantal plomado agrietado e inservible. Nadie recuerda adónde va. Cerca hay una bolsa de residuo común casi vacía.",
        "options": {
          "option:rtg-2026:m14:aula-05:i5:a": {
            "label": "Consultar el plan de gestión de residuos o a la supervisión",
            "explanation": "El plan del servicio indica el destino de cada material. Pregunta siempre antes de desechar algo sobre lo que tengas dudas."
          },
          "option:rtg-2026:m14:aula-05:i5:b": {
            "label": "Ponerlo en residuo común porque no tiene sangre ni agujas",
            "explanation": "Un delantal plomado contiene plomo, un metal pesado. Estar limpio no quita el peligro. Repasa dónde ver su destino."
          },
          "option:rtg-2026:m14:aula-05:i5:c": {
            "label": "Llevarlo a casa para reutilizar el material en otra cosa",
            "explanation": "Sacarlo del servicio lo deja sin destino documentado ni controlado. Repasa quién define adónde va."
          },
          "option:rtg-2026:m14:aula-05:i5:d": {
            "label": "Volver a guardarlo en el armario hasta que alguien tenga tiempo",
            "explanation": "Volver a guardarlo solo aplaza la decisión y deja un delantal inservible sin destino."
          }
        }
      },
      "step:rtg-2026:m14:aula-05:fecho": {
        "kind": "presentation",
        "title": "El examen termina en el contenedor correcto",
        "body": "Ahora puedes separar cada material apenas se vuelve residuo, identificar su categoría y consultar el plan de gestión de residuos para el contenedor, destino y documentación. Pregunta antes de desechar materiales que no conozcas.",
        "dialogue": {
          "lines": [
            {
              "text": "La calidad también incluye lo que sale de la sala después del examen."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m14:aula-06": {
      "step:rtg-2026:m14:aula-06:abertura": {
        "kind": "presentation",
        "title": "Desafío de integración del núcleo",
        "body": "Hoy aplicarás lo aprendido en el núcleo a casos nuevos sin pistas de respuesta y explicarás cada decisión.",
        "dialogue": {
          "setting": "Sala de reuniones del servicio docente, fin del núcleo",
          "lines": [
            {
              "text": "Hoy no hay contenido nuevo. Harás un turno simulado completo y las decisiones serán tuyas."
            },
            {
              "text": "¿Y si me trabo a mitad de un caso?"
            },
            {
              "text": "Pregúntate tres cosas en cada caso: ¿quién es el paciente?, ¿qué no coincide? y ¿de quién es la decisión?"
            }
          ]
        }
      },
      "step:rtg-2026:m14:aula-06:conceito": {
        "kind": "presentation",
        "title": "Tres preguntas para cualquier caso",
        "body": "Estos casos integran todo el núcleo. Usa tres preguntas en cada uno. ¿Quién es el paciente? Verifica dos identificadores antes de atender. ¿Qué cambió o no coincide? Haz una pausa si surge información nueva, hay una discrepancia en el registro, un resultado sale de rango o dudas dónde descartar un material. ¿De quién es la decisión? Personal habilitado solicita exámenes, autoriza implantes en RM, fija urgencias y corrige registros. Tu papel es detenerte, describir lo que viste y pedir apoyo, protegiendo los datos y evitando exposición innecesaria. Usa estas tres preguntas para resolver por tu cuenta.",
        "keyPoints": [
          "¿Quién es el paciente? ¿Qué no coincide? ¿De quién es la decisión?",
          "Ante la duda: detente, describe lo que viste y pide apoyo."
        ]
      },
      "interaction:rtg-2026:m14:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda el inicio del núcleo. En un servicio de diagnóstico por imagen, ¿quién decide qué examen debe hacerse un paciente?",
        "help": "Vuelve a la tercera pregunta del desafío.",
        "feedback": {
          "correct": "Un profesional de salud habilitado solicita el examen según las reglas del servicio.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda el inicio del núcleo. En un servicio de diagnóstico por imagen, ¿quién decide qué examen debe hacerse un paciente?",
        "options": {
          "option:rtg-2026:m14:aula-06:i1:a": {
            "label": "Tú, si conoces suficientemente bien el equipo de la sala",
            "explanation": "Conocer el equipo forma parte de realizar el examen. Repasa a quién corresponde elegir el estudio."
          },
          "option:rtg-2026:m14:aula-06:i1:b": {
            "label": "El paciente, porque conoce sus propios síntomas",
            "explanation": "El relato del paciente informa la decisión. Repasa quién solicita realmente el examen."
          },
          "option:rtg-2026:m14:aula-06:i1:c": {
            "label": "El profesional de salud habilitado que lo solicita",
            "explanation": "Un profesional de salud habilitado solicita el examen según las reglas del servicio."
          },
          "option:rtg-2026:m14:aula-06:i1:d": {
            "label": "Quien tenga más tiempo disponible en el servicio",
            "explanation": "Un espacio libre en la agenda ayuda con el horario, pero no define qué examen corresponde."
          }
        }
      },
      "interaction:rtg-2026:m14:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué decides en este momento?",
        "help": "Usa las tres preguntas del desafío. ¿Cuál activa este comentario?",
        "feedback": {
          "correct": "Aportó información nueva ausente en el cuestionario. Permanece fuera de la sala mientras el equipo la evalúa.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué decides en este momento?",
        "context": "Durante un turno simulado de RM, el Sr. Jorge completó el cuestionario previo sin marcar nada. En la puerta de la sala comenta que hace años lo operaron de la cabeza y su médico habló de \"un pequeño clip en un vaso sanguíneo\", pero cree que eso no cuenta. La agenda lleva retraso.",
        "options": {
          "option:rtg-2026:m14:aula-06:i2:a": {
            "label": "Hacerlo pasar y ver si siente algo cerca del equipo",
            "explanation": "El campo magnético ya está activo en la sala. Hacerlo entrar para probar lo pondría en riesgo. Repasa dónde ocurre la verificación previa."
          },
          "option:rtg-2026:m14:aula-06:i2:b": {
            "label": "Mantenerlo fuera de la sala y avisar al equipo lo que dijo",
            "explanation": "Aportó información nueva ausente en el cuestionario. Permanece fuera de la sala mientras el equipo la evalúa."
          },
          "option:rtg-2026:m14:aula-06:i2:c": {
            "label": "Anotar su comentario en el formulario y seguir con el examen",
            "explanation": "Anotar el comentario lo documenta, pero repasa quién decide si se puede autorizar un implante en RM."
          },
          "option:rtg-2026:m14:aula-06:i2:d": {
            "label": "Decirle que el examen está cancelado y puede irse a casa",
            "explanation": "El equipo decide si corresponde cancelar. Hacer una pausa les da tiempo para evaluar si puede hacerse el examen."
          }
        }
      },
      "interaction:rtg-2026:m14:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada situación del turno simulado con el principio que se aplica.",
        "help": "Aplica las tres preguntas a cada situación antes de unir los pares.",
        "feedback": {
          "correct": "Identificaste cuatro principios del núcleo: identificación, calidad del equipo, protección de acompañantes y manejo seguro de residuos.",
          "incorrect": "Para cada situación piensa si trata sobre identidad, equipo, exposición de alguien distinto al paciente o material sobrante."
        },
        "prompt": "Relaciona cada situación del turno simulado con el principio que se aplica.",
        "pairs": {
          "pair:rtg-2026:m14:aula-06:i3:1": {
            "left": "El nombre en pantalla difiere del de la solicitud",
            "right": "Verificar identificadores y detenerte si no coinciden"
          },
          "pair:rtg-2026:m14:aula-06:i3:2": {
            "left": "Una verificación diaria del equipo sale de rango",
            "right": "Registrarla y avisar a la supervisión antes de usarlo"
          },
          "pair:rtg-2026:m14:aula-06:i3:3": {
            "left": "El acompañante quiere quedarse en la sala de rayos X",
            "right": "Solo si es esencial, con protección y decisión del equipo"
          },
          "pair:rtg-2026:m14:aula-06:i3:4": {
            "left": "Hay una aguja usada y un envoltorio limpio en la mesa",
            "right": "Separarlos de inmediato en los contenedores adecuados"
          }
        }
      },
      "interaction:rtg-2026:m14:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Qué haces antes de exponer a la paciente a radiación?",
        "help": "Usa las tres preguntas del desafío antes de elegir.",
        "feedback": {
          "correct": "Te detuviste antes de exponer a la paciente y llevaste la discrepancia entre la solicitud y su relato a quien puede verificarla.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Qué haces antes de exponer a la paciente a radiación?",
        "context": "Durante un turno simulado de radiografía, la solicitud de la Sra. Marta indica \"rodilla derecha\". Ambos identificadores coinciden. Al posicionarla, dice: \"Pero la que me duele es la rodilla izquierda; el médico revisó la izquierda\". La sala de espera está llena y Caio está en el pasillo.",
        "options": {
          "option:rtg-2026:m14:aula-06:i4:a": {
            "label": "Hacer la radiografía de rodilla derecha según la solicitud",
            "explanation": "La solicitud podría estar equivocada y la exposición no se deshace. Repasa qué hacer ante datos contradictorios."
          },
          "option:rtg-2026:m14:aula-06:i4:b": {
            "label": "Hacer la radiografía de rodilla izquierda como pide ella",
            "explanation": "Cambiar de lado por tu cuenta modifica lo solicitado. Repasa a quién corresponde esa decisión."
          },
          "option:rtg-2026:m14:aula-06:i4:c": {
            "label": "Hacer radiografías de ambas rodillas para cubrir las dos",
            "explanation": "Adquirir ambas rodillas ante una discrepancia entrega una dosis innecesaria a una de ellas."
          },
          "option:rtg-2026:m14:aula-06:i4:d": {
            "label": "Detener la exposición y pedir a Caio verificar la solicitud",
            "explanation": "Te detuviste antes de exponer a la paciente y llevaste la discrepancia entre la solicitud y su relato a quien puede verificarla."
          }
        }
      },
      "interaction:rtg-2026:m14:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Caso con decisión: ¿Cómo respondes ante lo que te cuenta su hija?",
        "help": "Usa las tres preguntas del desafío antes de decidir.",
        "feedback": {
          "correct": "Los problemas renales forman parte de la evaluación previa al contraste. Llevaste el dato a tiempo a quienes deciden.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "¿Cómo respondes ante lo que te cuenta su hija?",
        "context": "Durante un turno simulado de RM con contraste, el cuestionario firmado de la Sra. Marta no tiene marcas. Mientras enfermería prepara el acceso venoso, su hija te dice en voz baja: \"Está en control por los riñones, pero le dio vergüenza escribirlo\". Aún no se ha administrado contraste.",
        "options": {
          "option:rtg-2026:m14:aula-06:i5:a": {
            "label": "Guardarlo porque el cuestionario firmado tiene prioridad",
            "explanation": "Una firma no borra información nueva. Repasa qué hacer cuando surge un dato tras el cuestionario previo."
          },
          "option:rtg-2026:m14:aula-06:i5:b": {
            "label": "Avisar a enfermería y al equipo ahora, antes del contraste",
            "explanation": "Los problemas renales forman parte de la evaluación previa al contraste. Llevaste el dato a tiempo a quienes deciden."
          },
          "option:rtg-2026:m14:aula-06:i5:c": {
            "label": "Preguntar a la paciente frente a todos si eso es cierto",
            "explanation": "Preguntar delante de todos expone un dato que ya le incomodó escribir. Repasa cómo proteger esa información."
          },
          "option:rtg-2026:m14:aula-06:i5:d": {
            "label": "Sugerir a la hija hacer el examen sin medio de contraste",
            "explanation": "Decidir si se usa contraste es una decisión clínica del equipo."
          }
        }
      },
      "step:rtg-2026:m14:aula-06:fecho": {
        "kind": "presentation",
        "title": "Núcleo completado",
        "body": "Ahora puedes enfrentar un caso nuevo con tres preguntas: ¿quién es el paciente?, ¿qué no coincide? y ¿de quién es la decisión? Sabes cumplir tu papel deteniéndote, describiendo lo que viste y pidiendo apoyo.",
        "dialogue": {
          "lines": [
            {
              "text": "El núcleo termina aquí. Lleva contigo el hábito de verificar antes de actuar a cada modalidad."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m14:aula-01:c1": {
      "prompt": "La fila del miércoles en la hoja de registro diaria de un equipo simulado está en blanco. Caio dice que hizo la prueba ese día. ¿Qué falta en el programa de calidad?",
      "options": {
        "option:rtg-2026:m14:aula-01:c1:a": "El registro que documenta la prueba",
        "option:rtg-2026:m14:aula-01:c1:b": "El procedimiento escrito de la verificación diaria",
        "option:rtg-2026:m14:aula-01:c1:c": "La acción correctiva sobre el equipo",
        "option:rtg-2026:m14:aula-01:c1:d": "La prueba de aceptación de la sala"
      },
      "feedback": {
        "correct": "Sin un resultado registrado, el servicio no puede demostrar que la prueba se hizo ni qué valor midió.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m14:aula-01:c2": {
      "prompt": "Acaban de instalar un mamógrafo en la sala de simulación y aún no se ha usado con pacientes. ¿Qué prueba verifica que cumple las especificaciones del fabricante antes de usarlo?",
      "options": {
        "option:rtg-2026:m14:aula-01:c2:a": "La prueba de constancia",
        "option:rtg-2026:m14:aula-01:c2:b": "La prueba de aceptación",
        "option:rtg-2026:m14:aula-01:c2:c": "La verificación diaria",
        "option:rtg-2026:m14:aula-01:c2:d": "El mantenimiento correctivo"
      },
      "feedback": {
        "correct": "La prueba de aceptación sigue a la instalación y verifica el equipo frente a las especificaciones del fabricante y los requisitos aplicables.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m14:aula-02:c1": {
      "prompt": "En la simulación de RM, la pulsera muestra el nombre completo y la fecha de nacimiento correctos, pero la etiqueta del cuestionario de seguridad lleva otro apellido. El examen no ha empezado. ¿Qué haces?",
      "options": {
        "option:rtg-2026:m14:aula-02:c1:a": "Tachar el apellido y escribir encima el correcto",
        "option:rtg-2026:m14:aula-02:c1:b": "Seguir porque la pulsera tiene prioridad sobre la etiqueta",
        "option:rtg-2026:m14:aula-02:c1:c": "Pedir al paciente que corrija la etiqueta a mano",
        "option:rtg-2026:m14:aula-02:c1:d": "Hacer una pausa y mostrar la discrepancia al equipo"
      },
      "feedback": {
        "correct": "Te detuviste antes del examen y llevaste el problema a quien puede verificar si el cuestionario pertenece a este paciente.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m14:aula-02:c2": {
      "prompt": "Un compañero de clase que no participa en la simulación te escribe pidiendo el nombre y el examen de una paciente simulada \"para revisar algo\". ¿Qué respuesta protege los datos?",
      "options": {
        "option:rtg-2026:m14:aula-02:c2:a": "Decirle que eso se trata con la supervisora en el servicio",
        "option:rtg-2026:m14:aula-02:c2:b": "Enviar solo las iniciales del nombre y el tipo de examen",
        "option:rtg-2026:m14:aula-02:c2:c": "Enviar una foto de la pantalla pidiendo confidencialidad",
        "option:rtg-2026:m14:aula-02:c2:d": "Enviar los datos ya que están en la misma clase"
      },
      "feedback": {
        "correct": "Mantuviste la información dentro del canal autorizado y remitiste la consulta a quien puede valorar si el compañero la necesita.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m14:aula-03:c1": {
      "prompt": "En la simulación, la única sala de TC vuelve a operar con dos horas de retraso. ¿Qué razón es válida para proponer a la supervisora atender antes a un paciente?",
      "options": {
        "option:rtg-2026:m14:aula-03:c1:a": "Conoce a alguien que trabaja en el servicio",
        "option:rtg-2026:m14:aula-03:c1:b": "Reclamó más fuerte que los demás en el mostrador",
        "option:rtg-2026:m14:aula-03:c1:c": "El equipo clínico evaluó su caso como urgente",
        "option:rtg-2026:m14:aula-03:c1:d": "Parece tener más prisa que las otras personas"
      },
      "feedback": {
        "correct": "La gravedad y el riesgo evaluados por el equipo clínico son motivos reconocidos para dar prioridad.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m14:aula-03:c2": {
      "prompt": "En un servicio de imagen simulado, una persona de 84 años camina con dificultad y no presenta signos de urgencia. Pregunta en el mostrador si debe hacer la fila común. ¿Qué orienta tu respuesta?",
      "options": {
        "option:rtg-2026:m14:aula-03:c2:a": "Usar la fila común porque sin urgencia solo cuenta la llegada",
        "option:rtg-2026:m14:aula-03:c2:b": "El equipo evalúa la fragilidad y la considera en el orden",
        "option:rtg-2026:m14:aula-03:c2:c": "Dejarle elegir en qué lugar de la fila desea ubicarse",
        "option:rtg-2026:m14:aula-03:c2:d": "Pasarla al frente por tu cuenta sin avisar al equipo"
      },
      "feedback": {
        "correct": "La fragilidad y la necesidad de apoyo cuentan. El equipo las evalúa, propone el orden y explica el motivo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m14:aula-04:c1": {
      "prompt": "Cuatro fuentes tratan el mismo tema técnico. Según el diseño del estudio, ¿cuál respalda con mayor fuerza una afirmación?",
      "options": {
        "option:rtg-2026:m14:aula-04:c1:a": "Un relato de tres casos de un solo servicio",
        "option:rtg-2026:m14:aula-04:c1:b": "La opinión de un especialista en una entrevista",
        "option:rtg-2026:m14:aula-04:c1:c": "El folleto técnico del fabricante del sistema",
        "option:rtg-2026:m14:aula-04:c1:d": "Una revisión sistemática de varios estudios"
      },
      "feedback": {
        "correct": "Una revisión sistemática reúne y evalúa varios estudios con método, lo que le da la evidencia más sólida entre estas opciones.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m14:aula-04:c2": {
      "prompt": "Un artículo declara al final que la empresa que vende el equipo financió el estudio. ¿Qué permite saber eso a los lectores?",
      "options": {
        "option:rtg-2026:m14:aula-04:c2:a": "Concluir que el hallazgo del estudio es falso",
        "option:rtg-2026:m14:aula-04:c2:b": "Concluir que el hallazgo del estudio es verdadero",
        "option:rtg-2026:m14:aula-04:c2:c": "Evaluar los resultados a la luz del interés económico",
        "option:rtg-2026:m14:aula-04:c2:d": "Omitir los métodos y leer solo la conclusión"
      },
      "feedback": {
        "correct": "La declaración permite ponderar el resultado y buscar confirmación independiente.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m14:aula-05:c1": {
      "prompt": "En la simulación sobra un guante de procedimiento que no tocó sangre ni otros líquidos corporales. Según la segregación de la OMS, ¿a qué categoría pertenece?",
      "options": {
        "option:rtg-2026:m14:aula-05:c1:a": "Residuo infeccioso con peligro biológico",
        "option:rtg-2026:m14:aula-05:c1:b": "Residuo común",
        "option:rtg-2026:m14:aula-05:c1:c": "Material cortopunzante",
        "option:rtg-2026:m14:aula-05:c1:d": "Residuo químico"
      },
      "feedback": {
        "correct": "Un guante sin peligro biológico, químico ni radiológico entra en residuo común. El plan del servicio indica el contenedor.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m14:aula-05:c2": {
      "prompt": "Un servicio simulado de medicina nuclear genera un frasco con resto de material radiactivo. Según la OMS y el OIEA, ¿qué documento rige cómo maneja el servicio esos desechos?",
      "options": {
        "option:rtg-2026:m14:aula-05:c2:a": "Solo la costumbre del personal más antiguo del servicio",
        "option:rtg-2026:m14:aula-05:c2:b": "El descarte inmediato en residuo común por ser poca cantidad",
        "option:rtg-2026:m14:aula-05:c2:c": "El programa de protección radiológica del servicio",
        "option:rtg-2026:m14:aula-05:c2:d": "Las instrucciones del fabricante del recipiente de cortopunzantes"
      },
      "feedback": {
        "correct": "Los desechos radiactivos se etiquetan y almacenan tras blindaje para decaimiento siguiendo el programa de protección radiológica y el plan de gestión de residuos.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m14:aula-06:c1": {
      "prompt": "En un turno simulado de TC, la lista de trabajo muestra dos registros con el mismo nombre y distinta fecha de nacimiento. El paciente ya está en la mesa. ¿Qué haces antes de empezar?",
      "options": {
        "option:rtg-2026:m14:aula-06:c1:a": "Verificar su fecha de nacimiento y avisar al equipo si difiere",
        "option:rtg-2026:m14:aula-06:c1:b": "Elegir el primer registro porque suele ser el más reciente",
        "option:rtg-2026:m14:aula-06:c1:c": "Elegir cualquiera y pedir que lo corrijan tras el examen",
        "option:rtg-2026:m14:aula-06:c1:d": "Crear un registro nuevo con su nombre y empezar a adquirir"
      },
      "feedback": {
        "correct": "El segundo identificador separa ambos registros. Pide apoyo al equipo si queda cualquier duda.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m14:aula-06:c2": {
      "prompt": "Al final de un turno simulado, un compañero te pide fotografiar el examen con tu teléfono \"para enviarlo más rápido al médico\". El sistema del servicio funciona bien. ¿Cómo respondes?",
      "options": {
        "option:rtg-2026:m14:aula-06:c2:a": "Tomar la foto tapando el nombre con el dedo",
        "option:rtg-2026:m14:aula-06:c2:b": "Tomar la foto y borrarla enseguida tras enviarla",
        "option:rtg-2026:m14:aula-06:c2:c": "Rechazar la foto y enviarlo por el sistema del servicio",
        "option:rtg-2026:m14:aula-06:c2:d": "Tomar la foto solo si el médico lo pide antes por mensaje"
      },
      "feedback": {
        "correct": "El sistema del servicio protege la información manteniendo la imagen y los datos donde solo accede el equipo de atención.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m14:aula-01": {
      "hook": "Completa la idea: cuando el resultado de una prueba sale del estándar, lo registro y...",
      "guided": {
        "prompt": "Una verificación semanal de un equipo en simulación da un valor fuera del estándar del servicio. Ya anotaste el valor en la hoja de registro. ¿Qué sigue?",
        "options": {
          "option:rtg-2026:m14:aula-01:rg:a": "Archivar la hoja de registro y esperar a la próxima semana",
          "option:rtg-2026:m14:aula-01:rg:b": "Avisar a mi supervisión antes del próximo uso",
          "option:rtg-2026:m14:aula-01:rg:c": "Borrar la anotación para no generar alarma",
          "option:rtg-2026:m14:aula-01:rg:d": "Cambiar a otro equipo sin comentar lo ocurrido"
        },
        "feedback": {
          "correct": "Cumpliste ambos pasos: el registro conserva el resultado y el aviso lleva la decisión a quien responde por el equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En el servicio simulado de densitometría ósea, el profesional de imagen de turno te muestra un cuaderno: \"Aquí anotamos los resultados de la verificación diaria\". ¿Qué parte del programa de calidad es ese cuaderno?",
        "options": {
          "option:rtg-2026:m14:aula-01:rt:a": "El procedimiento escrito",
          "option:rtg-2026:m14:aula-01:rt:b": "La prueba de constancia",
          "option:rtg-2026:m14:aula-01:rt:c": "La acción correctiva",
          "option:rtg-2026:m14:aula-01:rt:d": "El registro de pruebas"
        },
        "feedback": {
          "correct": "El cuaderno documenta que la verificación se realizó y permite comparar resultados de un día con otro.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m14:aula-02": {
      "hook": "Completa la idea: si el registro no coincide con el paciente, me detengo, describo la discrepancia y...",
      "guided": {
        "prompt": "En la simulación, el paciente dice haber nacido en 1958, pero la solicitud indica 1985. Los demás datos coinciden. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m14:aula-02:rg:a": "Pido apoyo al equipo antes de continuar",
          "option:rtg-2026:m14:aula-02:rg:b": "Invierto los dos dígitos en la solicitud",
          "option:rtg-2026:m14:aula-02:rg:c": "Continúo porque solo están invertidos dos dígitos",
          "option:rtg-2026:m14:aula-02:rg:d": "Anoto la fecha correcta en un papel aparte"
        },
        "feedback": {
          "correct": "Trataste los dígitos invertidos como discrepancia: te detuviste, describiste lo hallado y dejaste la corrección a quien está autorizado.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En una simulación de medicina nuclear encuentras en la impresora una hoja olvidada con nombre, examen y teléfono de un paciente. ¿Qué haces con ella?",
        "options": {
          "option:rtg-2026:m14:aula-02:rt:a": "Dejarla allí porque probablemente volverán a buscarla",
          "option:rtg-2026:m14:aula-02:rt:b": "Tirarla a la basura común para sacarla de la vista",
          "option:rtg-2026:m14:aula-02:rt:c": "Entregarla a la supervisión sin leerla ni copiarla",
          "option:rtg-2026:m14:aula-02:rt:d": "Tomarle foto y preguntar en el grupo de quién es"
        },
        "feedback": {
          "correct": "Evitaste que los datos circularan y los llevaste al responsable sin acceder a detalles que no necesitabas.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m14:aula-03": {
      "hook": "Completa la idea: quien espera merece saber el motivo, mientras los datos de salud de... siguen siendo privados.",
      "guided": {
        "prompt": "En el mostrador simulado, el Sr. Jorge, de 52 años, pregunta por qué la joven que llegó después entró antes. El equipo la ingresó como urgencia. ¿Qué le dices?",
        "options": {
          "option:rtg-2026:m14:aula-03:rg:a": "Que los casos urgentes pasan antes, sin hablar de su caso",
          "option:rtg-2026:m14:aula-03:rg:b": "Que ella tiene mucho dolor y podría ser algo grave",
          "option:rtg-2026:m14:aula-03:rg:c": "Que él debió haber llegado más temprano al servicio",
          "option:rtg-2026:m14:aula-03:rg:d": "Que el orden es asunto interno y no puede preguntarlo"
        },
        "feedback": {
          "correct": "Explicaste el criterio de prioridad manteniendo privada la información de la otra persona.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En otra simulación en hospital público, uno de los dos profesionales de imagen de densitometría se retira a media mañana con seis pacientes citados. ¿Qué verificas antes de proponer cambios a la supervisora?",
        "options": {
          "option:rtg-2026:m14:aula-03:rt:a": "Quién vive más cerca y podría regresar otro día",
          "option:rtg-2026:m14:aula-03:rt:b": "Qué pacientes están más tranquilos y reclaman menos",
          "option:rtg-2026:m14:aula-03:rt:c": "Qué exámenes consideras personalmente menos importantes",
          "option:rtg-2026:m14:aula-03:rt:d": "Las restricciones y si hay casos urgentes o fragilidad"
        },
        "feedback": {
          "correct": "Partiste de los hechos y de los criterios reconocidos, que son la base para proponer un orden.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m14:aula-04": {
      "hook": "Completa la idea: antes de aceptar una afirmación pregunto quién la escribió, qué la respalda, cuánta certeza hay y quién...",
      "guided": {
        "prompt": "Una página de ventas asegura que un delantal \"bloquea toda la radiación\", sin citar estudios, guías ni mediciones. ¿Qué pregunta expone primero la debilidad de esa afirmación?",
        "options": {
          "option:rtg-2026:m14:aula-04:rg:a": "¿Se ve el sitio profesional y actualizado?",
          "option:rtg-2026:m14:aula-04:rg:b": "¿Qué evidencia respalda esta afirmación?",
          "option:rtg-2026:m14:aula-04:rg:c": "¿En cuántos colores se vende el delantal?",
          "option:rtg-2026:m14:aula-04:rg:d": "¿A cuántas personas les gustó la página?"
        },
        "feedback": {
          "correct": "Sin estudio, guía ni medición, la frase es solo la palabra del vendedor; la pregunta sobre la evidencia lo deja claro.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En otra simulación, la supervisora te pide reunir material para revisar un procedimiento. Encuentras un video en redes, un folleto de fabricante y una guía de una sociedad científica con sus referencias. ¿Por dónde empiezas?",
        "options": {
          "option:rtg-2026:m14:aula-04:rt:a": "Por el video, porque es el más reciente de los tres",
          "option:rtg-2026:m14:aula-04:rt:b": "Por el folleto, porque muestra las cifras más llamativas",
          "option:rtg-2026:m14:aula-04:rt:c": "Por la guía, verificando las referencias que cita",
          "option:rtg-2026:m14:aula-04:rt:d": "Por cualquiera, ya que los tres tratan el mismo tema"
        },
        "feedback": {
          "correct": "La guía identifica sus autores y cita su evidencia, lo que te permite verificar cada afirmación.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m14:aula-05": {
      "hook": "Completa la idea: separo el residuo en el momento y el lugar donde se...",
      "guided": {
        "prompt": "Tras un procedimiento simulado quedan en la bandeja una aguja, un envoltorio de papel limpio y una gasa. ¿Cuándo debes separarlos por categoría?",
        "options": {
          "option:rtg-2026:m14:aula-05:rg:a": "Al final del turno cuando se llene la bolsa de residuos",
          "option:rtg-2026:m14:aula-05:rg:b": "En el depósito externo, a cargo del equipo de limpieza",
          "option:rtg-2026:m14:aula-05:rg:c": "Solo cuando el establecimiento vaya a recibir una auditoría",
          "option:rtg-2026:m14:aula-05:rg:d": "De inmediato en la sala, en los contenedores adecuados"
        },
        "feedback": {
          "correct": "Quien sabe qué es cada artículo lo separa en el lugar y el momento en que se convierte en residuo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En otra simulación, un centro antiguo aún revela películas y la procesadora contiene fijador usado. ¿Qué acción sigue el principio de segregación de la OMS?",
        "options": {
          "option:rtg-2026:m14:aula-05:rt:a": "Manejarlo como residuo químico según el plan del servicio",
          "option:rtg-2026:m14:aula-05:rt:b": "Verterlo en el fregadero con abundante agua corriente",
          "option:rtg-2026:m14:aula-05:rt:c": "Mezclarlo con revelador y ponerlo en residuo común",
          "option:rtg-2026:m14:aula-05:rt:d": "Guardarlo en botellas sin etiqueta dentro del depósito"
        },
        "feedback": {
          "correct": "El fijador usado es residuo químico; el plan del servicio define su manejo y lo mantiene fuera del desagüe y del residuo común.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m14:aula-06": {
      "hook": "Completa la idea: cuando la decisión corresponde a otra persona, mi papel es detenerme, describir lo que vi y...",
      "guided": {
        "prompt": "A media mañana en un turno simulado, el equipo de radiografía muestra un mensaje de error desconocido y la imagen siguiente sale con bandas. Esperan tres pacientes. ¿Qué haces?",
        "options": {
          "option:rtg-2026:m14:aula-06:rg:a": "Apagar y encender el equipo y seguir atendiendo pacientes",
          "option:rtg-2026:m14:aula-06:rg:b": "Repetir la imagen al mismo paciente hasta que no haya bandas",
          "option:rtg-2026:m14:aula-06:rg:c": "Seguir atendiendo y comentarlo al final del turno",
          "option:rtg-2026:m14:aula-06:rg:d": "Dejar de usar el equipo, registrar lo visto y avisar a supervisión"
        },
        "feedback": {
          "correct": "Informaste el error y las bandas de la imagen a quien responde por decidir qué hacer con el equipo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Durante un turno simulado de mamografía en un hospital público, una mujer de 67 años con movilidad limitada llega después de dos pacientes más jóvenes. Las tres vienen por rutina. Una de las jóvenes reclama por el orden propuesto. ¿Cómo lo explicas a tu supervisora?",
        "options": {
          "option:rtg-2026:m14:aula-06:rt:a": "Por su fragilidad, dada su edad y movilidad limitada",
          "option:rtg-2026:m14:aula-06:rt:b": "Por lo amable que fue con el equipo durante la espera",
          "option:rtg-2026:m14:aula-06:rt:c": "Por suponer que su caso debe ser el más grave de los tres",
          "option:rtg-2026:m14:aula-06:rt:d": "Por evitar una discusión en la sala de espera"
        },
        "feedback": {
          "correct": "La edad avanzada y la movilidad limitada son factores que el equipo considera al proponer el orden.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
