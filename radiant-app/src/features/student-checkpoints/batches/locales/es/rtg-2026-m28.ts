// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M28_ES: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m28",
  "unitId": "unit:rtg-2026:m28",
  "contentVersion": "rtg-2026-m28-v1",
  "locale": "es",
  "materialSha256": "6818439295af12e55f2ea61d059156fcce5659e70cb6f7731e638439464d2e2e",
  "presentation": {
    "title": "Anatomía seccional II: abdomen, pelvis, cuello y columna",
    "description": "Completa el mapa axial con abdomen superior, pelvis y cuello en TC reales y un esquema de columna, enseñando a reconocer planos y nivel del corte sin interpretar.",
    "unitTitle": "Anatomía seccional II: abdomen, pelvis, cuello y columna",
    "reward": {
      "title": "Unidad completada",
      "description": "Completaste la unidad Anatomía seccional II: abdomen, pelvis, cuello y columna."
    }
  },
  "activities": {
    "activity:rtg-2026:m28:aula-01": {
      "step:rtg-2026:m28:aula-01:abertura": {
        "kind": "presentation",
        "title": "Abdomen superior en corte",
        "body": "Hoy aprenderás a localizar el hígado, el estómago, el bazo, el páncreas, el riñón y la columna en un corte axial de TC del abdomen superior.",
        "dialogue": {
          "setting": "Laboratorio de imagen, estación de estudio",
          "lines": [
            {
              "text": "Abrí un corte axial de TC del abdomen superior y hay muchísimas formas. Sé que el hígado es enorme, ¿pero qué es todo lo demás?"
            },
            {
              "text": "Guíate por los vecinos. En cada forma, pregúntate qué hay delante, qué hay detrás y de qué lado del paciente queda."
            },
            {
              "text": "Recuerda: el lado derecho del paciente queda a la izquierda de la pantalla y la parte anterior del cuerpo queda arriba."
            }
          ]
        }
      },
      "step:rtg-2026:m28:aula-01:conceito": {
        "kind": "presentation",
        "title": "Vecinos del abdomen superior",
        "body": "En un corte axial real de TC del abdomen superior, visto desde los pies, el hígado ocupa el lado derecho del paciente, a la izquierda de la imagen. El estómago se sitúa en la parte anterior y cruza la línea media hacia el lado izquierdo; lleno de líquido se ve grande. El bazo queda atrás, a la izquierda del paciente, apoyado contra la pared corporal. El páncreas es una banda detrás del estómago que termina cerca del bazo. Los riñones quedan atrás, a ambos lados de la columna. No todo corte muestra el páncreas completo.",
        "keyPoints": [
          "Hígado a la derecha del paciente; estómago y bazo a la izquierda.",
          "Páncreas: banda detrás del estómago que llega cerca del bazo.",
          "Riñones atrás, a ambos lados de la columna."
        ]
      },
      "interaction:rtg-2026:m28:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la unidad M10. Al bajar por las referencias en series axiales, ¿justo debajo de qué estructura aparece el hígado?",
        "help": "Piensa en la lista de referencias de la cabeza a los pies.",
        "feedback": {
          "correct": "Correcto: el hígado se sitúa justo debajo del diafragma, que es la referencia de M10.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la unidad M10. Al bajar por las referencias en series axiales, ¿justo debajo de qué estructura aparece el hígado?",
        "options": {
          "option:rtg-2026:m28:aula-01:i1:a": {
            "label": "Del diafragma",
            "explanation": "Correcto: el hígado se sitúa justo debajo del diafragma, que es la referencia de M10."
          },
          "option:rtg-2026:m28:aula-01:i1:b": {
            "label": "Del esternón",
            "explanation": "El esternón está en la parte anterior del tórax y no se sitúa directamente sobre el hígado. Repasa el orden de referencias de M10."
          },
          "option:rtg-2026:m28:aula-01:i1:c": {
            "label": "Del corazón, pegado a él",
            "explanation": "El corazón aparece antes en la serie, pero el diafragma lo separa del hígado que queda debajo."
          },
          "option:rtg-2026:m28:aula-01:i1:d": {
            "label": "De la clavícula",
            "explanation": "La clavícula está en la parte superior del tórax, muy lejos del hígado."
          }
        }
      },
      "interaction:rtg-2026:m28:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Etiqueta cinco estructuras del abdomen superior tocando la etiqueta y el marcador. El lado derecho del paciente está a la izquierda de la imagen.",
        "help": "Empieza por el órgano más grande: ocupa el lado derecho del paciente.",
        "feedback": {
          "correct": "Buen trabajo: usaste el lado del paciente y las estructuras vecinas para localizar cada órgano.",
          "incorrect": "Al menos una etiqueta quedó fuera de lugar: comprueba el lado del paciente y qué estructura queda delante de cuál."
        },
        "prompt": "Etiqueta cinco estructuras del abdomen superior tocando la etiqueta y el marcador. El lado derecho del paciente está a la izquierda de la imagen.",
        "points": {
          "point:rtg-2026:m28:aula-01:i2:1": "masa gris muy grande que ocupa la mitad izquierda",
          "point:rtg-2026:m28:aula-01:i2:2": "óvalo grande gris más oscuro a la derecha del centro",
          "point:rtg-2026:m28:aula-01:i2:3": "masa gris en el borde derecho posterior de la imagen",
          "point:rtg-2026:m28:aula-01:i2:4": "banda clara inclinada detrás del óvalo grande al centro",
          "point:rtg-2026:m28:aula-01:i2:5": "óvalo muy claro atrás, a la izquierda de la vértebra"
        },
        "labels": {
          "label:rtg-2026:m28:aula-01:i2:3": "Bazo",
          "label:rtg-2026:m28:aula-01:i2:2": "Estómago",
          "label:rtg-2026:m28:aula-01:i2:1": "Hígado",
          "label:rtg-2026:m28:aula-01:i2:4": "Páncreas",
          "label:rtg-2026:m28:aula-01:i2:6": "Vejiga",
          "label:rtg-2026:m28:aula-01:i2:5": "Riñón derecho del paciente"
        }
      },
      "interaction:rtg-2026:m28:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada estructura con el lugar donde aparece en el corte.",
        "help": "Dos de ellos quedan a la izquierda del paciente, uno detrás del otro.",
        "feedback": {
          "correct": "Exacto: puedes ubicar cada órgano por el lado del paciente y por sus vecinos.",
          "incorrect": "Revisa de qué lado del paciente queda cada órgano y qué se sitúa delante y detrás de él."
        },
        "prompt": "Relaciona cada estructura con el lugar donde aparece en el corte.",
        "pairs": {
          "pair:rtg-2026:m28:aula-01:i3:1": {
            "left": "Estómago",
            "right": "En la parte anterior, del lado izquierdo del paciente"
          },
          "pair:rtg-2026:m28:aula-01:i3:2": {
            "left": "Bazo",
            "right": "Atrás a la izquierda, apoyado contra la pared corporal"
          },
          "pair:rtg-2026:m28:aula-01:i3:3": {
            "left": "Páncreas",
            "right": "Banda detrás del estómago, hasta cerca del bazo"
          },
          "pair:rtg-2026:m28:aula-01:i3:4": {
            "left": "Vértebra",
            "right": "Atrás en la línea media, con el conducto vertebral"
          }
        }
      },
      "interaction:rtg-2026:m28:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre un corte axial del abdomen superior.",
        "help": "En cada órgano, pregúntate: ¿delante o detrás?, ¿derecha o izquierda del paciente?",
        "feedback": {
          "correct": "Separaste con claridad anterior de posterior y derecha de izquierda.",
          "incorrect": "Relee el concepto: el estómago queda delante, el bazo detrás y el hígado ocupa el lado derecho del paciente."
        },
        "prompt": "Evalúa cada afirmación sobre un corte axial del abdomen superior.",
        "statements": {
          "statement:rtg-2026:m28:aula-01:i4:1": {
            "text": "El estómago aparece en la parte anterior, del lado izquierdo del paciente.",
            "explanation": "Verdadero: en el corte, el estómago se sitúa en la parte anterior del lado izquierdo del paciente."
          },
          "statement:rtg-2026:m28:aula-01:i4:2": {
            "text": "El bazo queda delante del estómago, cerca de la pared abdominal anterior.",
            "explanation": "Falso: el bazo queda detrás del estómago, contra la pared posterior."
          },
          "statement:rtg-2026:m28:aula-01:i4:3": {
            "text": "El páncreas aparece como una banda situada detrás del estómago.",
            "explanation": "Verdadero: el páncreas está detrás del estómago y su cola termina cerca del bazo."
          },
          "statement:rtg-2026:m28:aula-01:i4:4": {
            "text": "El hígado se sitúa en el lado izquierdo del paciente, detrás de la columna.",
            "explanation": "Falso: el hígado ocupa el lado derecho del paciente y no queda detrás de la columna."
          }
        }
      },
      "interaction:rtg-2026:m28:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: En un corte del abdomen superior, un gran órgano ocupa el lado derecho del paciente. En el lado izquierdo, un órgano está delante y otro detrás. ¿Cuáles son, de adelante hacia atrás?",
        "help": "Piensa en qué órgano se apoya contra la pared posterior.",
        "feedback": {
          "correct": "Correcto: en el lado izquierdo del paciente, el estómago está delante y el bazo detrás.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "En un corte del abdomen superior, un gran órgano ocupa el lado derecho del paciente. En el lado izquierdo, un órgano está delante y otro detrás. ¿Cuáles son, de adelante hacia atrás?",
        "options": {
          "option:rtg-2026:m28:aula-01:i5:a": {
            "label": "Bazo y estómago",
            "explanation": "El orden está invertido: el estómago queda delante y el bazo queda detrás."
          },
          "option:rtg-2026:m28:aula-01:i5:b": {
            "label": "Estómago y bazo",
            "explanation": "Correcto: en el lado izquierdo del paciente, el estómago está delante y el bazo detrás."
          },
          "option:rtg-2026:m28:aula-01:i5:c": {
            "label": "Riñón y estómago",
            "explanation": "El riñón queda atrás junto a la columna y el estómago es anterior; ese par no corresponde."
          },
          "option:rtg-2026:m28:aula-01:i5:d": {
            "label": "Páncreas y bazo",
            "explanation": "El páncreas es una banda detrás del estómago, no el órgano anterior."
          }
        }
      },
      "step:rtg-2026:m28:aula-01:fecho": {
        "kind": "presentation",
        "title": "Lo que puedes hacer ahora",
        "body": "Puedes localizar el hígado, el estómago, el bazo, el páncreas, el riñón y la vértebra en un corte real de TC del abdomen superior indicando el lado del paciente y los vecinos de cada estructura. Localizar no es interpretar: aquí solo te orientas y ubicas estructuras.",
        "dialogue": {
          "lines": [
            {
              "text": "Primero el lado del paciente, después los vecinos. Con esas dos comprobaciones te orientas en cualquier corte."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m28:aula-02": {
      "step:rtg-2026:m28:aula-02:abertura": {
        "kind": "presentation",
        "title": "Pelvis en corte",
        "body": "Hoy aprenderás a localizar la sínfisis púbica, las cabezas femorales y el cóccix en un corte axial real de TC de pelvis y ordenar la vejiga y el recto.",
        "dialogue": {
          "setting": "Laboratorio de imagen, estación de estudio",
          "lines": [
            {
              "text": "Ahora tenemos un corte de pelvis. Hay dos huesos redondos a los lados, dos arcos óseos delante y varias formas en el centro. ¿Por dónde empiezo?"
            },
            {
              "text": "Empieza por los huesos, porque destacan con claridad. Luego avanza de adelante hacia atrás por la línea media."
            },
            {
              "text": "La línea media sigue un orden claro. ¿Qué queda delante y qué queda detrás?"
            }
          ]
        }
      },
      "step:rtg-2026:m28:aula-02:conceito": {
        "kind": "presentation",
        "title": "De adelante hacia atrás por la línea media",
        "body": "En este corte axial real de TC de pelvis, visto desde los pies, la sínfisis púbica queda adelante en la línea media. Detrás del hueso púbico está la vejiga y, detrás de la vejiga, el recto, justo delante del cóccix. A cada lado, la cabeza del fémur encaja en el acetábulo. Como este corte es bajo en la pelvis, la vejiga y el recto solo aparecen en parte, y los órganos entre ellos varían según el sexo.",
        "keyPoints": [
          "Línea media, de adelante hacia atrás: sínfisis, vejiga, recto, cóccix.",
          "La cabeza del fémur encaja en el acetábulo.",
          "Los órganos entre la vejiga y el recto varían según el sexo."
        ]
      },
      "interaction:rtg-2026:m28:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la unidad M24. ¿Qué hueso se sitúa atrás en la línea media de la pelvis, entre los dos huesos coxales?",
        "help": "Piensa en el hueso que continúa la columna vertebral en la pelvis.",
        "feedback": {
          "correct": "Correcto: el sacro se sitúa atrás en la línea media, entre los dos huesos coxales.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la unidad M24. ¿Qué hueso se sitúa atrás en la línea media de la pelvis, entre los dos huesos coxales?",
        "options": {
          "option:rtg-2026:m28:aula-02:i1:a": {
            "label": "El sacro",
            "explanation": "Correcto: el sacro se sitúa atrás en la línea media, entre los dos huesos coxales."
          },
          "option:rtg-2026:m28:aula-02:i1:b": {
            "label": "El pubis",
            "explanation": "El pubis está en la parte anterior, donde ambos huesos coxales se unen en la sínfisis."
          },
          "option:rtg-2026:m28:aula-02:i1:c": {
            "label": "El isquion",
            "explanation": "El isquion forma parte de cada hueso coxal, no es un hueso independiente de la línea media."
          },
          "option:rtg-2026:m28:aula-02:i1:d": {
            "label": "La rótula",
            "explanation": "La rótula está en la rodilla, lejos de la pelvis."
          }
        }
      },
      "interaction:rtg-2026:m28:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Etiqueta cuatro estructuras de la pelvis tocando la etiqueta y el marcador. El lado derecho del paciente está a la izquierda de la imagen.",
        "help": "En la línea media, la primera estructura es hueso cerca de la parte superior de la imagen.",
        "feedback": {
          "correct": "Buen trabajo: encontraste el hueso anterior, el posterior y las estructuras laterales de la cadera.",
          "incorrect": "Al menos una etiqueta quedó fuera de lugar: empieza por los huesos claros y comprueba en qué lado está cada uno."
        },
        "prompt": "Etiqueta cuatro estructuras de la pelvis tocando la etiqueta y el marcador. El lado derecho del paciente está a la izquierda de la imagen.",
        "points": {
          "point:rtg-2026:m28:aula-02:i2:1": "unión de los dos huesos claros anteriores arriba al centro",
          "point:rtg-2026:m28:aula-02:i2:2": "hueso redondo muy claro en el lado derecho de la imagen",
          "point:rtg-2026:m28:aula-02:i2:3": "hueso curvo que rodea la esfera en el lado izquierdo",
          "point:rtg-2026:m28:aula-02:i2:4": "pequeño hueso claro en la línea media cerca del borde"
        },
        "labels": {
          "label:rtg-2026:m28:aula-02:i2:1": "Sínfisis púbica",
          "label:rtg-2026:m28:aula-02:i2:4": "Cóccix",
          "label:rtg-2026:m28:aula-02:i2:3": "Acetábulo",
          "label:rtg-2026:m28:aula-02:i2:2": "Cabeza del fémur",
          "label:rtg-2026:m28:aula-02:i2:5": "Hígado"
        }
      },
      "interaction:rtg-2026:m28:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Completar la frase: Completa la frase sobre la línea media de la pelvis usando palabras del banco.",
        "help": "¿Qué queda delante de la vejiga y qué queda detrás de ella?",
        "feedback": {
          "correct": "Correcto: la vejiga se sitúa entre el hueso púbico delante y el recto detrás.",
          "incorrect": "Recorre la línea media de adelante hacia atrás: hueso púbico, vejiga y después recto."
        },
        "prompt": "Completa la frase sobre la línea media de la pelvis usando palabras del banco.",
        "segments": [
          "La vejiga está detrás del hueso ",
          " y delante del ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m28:aula-02:i3:3": "sacro",
          "token:rtg-2026:m28:aula-02:i3:5": "fémur",
          "token:rtg-2026:m28:aula-02:i3:2": "recto",
          "token:rtg-2026:m28:aula-02:i3:1": "púbico",
          "token:rtg-2026:m28:aula-02:i3:4": "isquion"
        }
      },
      "interaction:rtg-2026:m28:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre la pelvis.",
        "help": "En la línea media, ¿qué aparece primero de adelante hacia atrás?",
        "feedback": {
          "correct": "Separaste con precisión el orden de la línea media de las estructuras laterales de la cadera.",
          "incorrect": "Relee el concepto: vejiga detrás del pubis, recto detrás de la vejiga y cabeza del fémur en el acetábulo."
        },
        "prompt": "Evalúa cada afirmación sobre la pelvis.",
        "statements": {
          "statement:rtg-2026:m28:aula-02:i4:1": {
            "text": "La vejiga está detrás del hueso púbico y delante del recto.",
            "explanation": "Verdadero: la vejiga se sitúa entre el hueso púbico y el recto."
          },
          "statement:rtg-2026:m28:aula-02:i4:2": {
            "text": "El recto queda delante de la vejiga, cerca de la sínfisis púbica.",
            "explanation": "Falso: el recto queda detrás de la vejiga, delante del sacro y del cóccix."
          },
          "statement:rtg-2026:m28:aula-02:i4:3": {
            "text": "La cabeza del fémur encaja en la sínfisis púbica en la parte anterior.",
            "explanation": "Falso: la cabeza del fémur encaja en el acetábulo, en el lado externo del hueso coxal."
          },
          "statement:rtg-2026:m28:aula-02:i4:4": {
            "text": "Entre la vejiga y el recto hay órganos que varían según el sexo.",
            "explanation": "Verdadero: los órganos de ese espacio varían según el sexo y no son iguales en todas las personas."
          }
        }
      },
      "interaction:rtg-2026:m28:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Una descripción de un corte axial de pelvis enumera la línea media de adelante hacia atrás: hueso púbico, una estructura ovalada, el recto y un hueso pequeño. ¿Qué estructura es la ovalada?",
        "help": "Fíjate en los vecinos situados justo delante y detrás de la estructura ovalada.",
        "feedback": {
          "correct": "Correcto: la vejiga se sitúa entre el hueso púbico y el recto.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Una descripción de un corte axial de pelvis enumera la línea media de adelante hacia atrás: hueso púbico, una estructura ovalada, el recto y un hueso pequeño. ¿Qué estructura es la ovalada?",
        "options": {
          "option:rtg-2026:m28:aula-02:i5:a": {
            "label": "El acetábulo",
            "explanation": "El acetábulo es una cavidad ósea lateral, no está en la línea media."
          },
          "option:rtg-2026:m28:aula-02:i5:b": {
            "label": "La cabeza del fémur",
            "explanation": "La cabeza del fémur se sitúa lateralmente dentro del acetábulo."
          },
          "option:rtg-2026:m28:aula-02:i5:c": {
            "label": "La vejiga",
            "explanation": "Correcto: la vejiga se sitúa entre el hueso púbico y el recto."
          },
          "option:rtg-2026:m28:aula-02:i5:d": {
            "label": "Todo el sacro",
            "explanation": "El sacro queda detrás del recto; la estructura ovalada está entre el pubis y el recto."
          }
        }
      },
      "step:rtg-2026:m28:aula-02:fecho": {
        "kind": "presentation",
        "title": "Lo que puedes hacer ahora",
        "body": "Puedes recorrer la línea media pélvica de adelante hacia atrás y ubicar los huesos laterales de la cadera. Entre la vejiga y el recto señalas que los órganos varían según el sexo en lugar de adivinar cuáles están presentes.",
        "dialogue": {
          "lines": [
            {
              "text": "Cuando una región varía de una persona a otra, nunca adivines qué hay allí."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m28:aula-03": {
      "step:rtg-2026:m28:aula-03:abertura": {
        "kind": "presentation",
        "title": "Cuello en corte",
        "body": "Hoy aprenderás a localizar la tráquea, los grandes vasos y la vértebra en un corte axial real de TC de cuello, y a ubicar la tiroides y el esófago.",
        "dialogue": {
          "setting": "Laboratorio de imagen, estación de estudio",
          "lines": [
            {
              "text": "El corte del cuello es pequeño y está lleno de estructuras. Hay un círculo en el centro, formas como alas alrededor y dos vasos a cada lado."
            },
            {
              "text": "Ese círculo en el centro es tu referencia. A partir de ahí, mira qué lo rodea, qué queda detrás y qué discurre a los lados."
            },
            {
              "text": "Una rodea, otra queda detrás y dos van lado a lado. ¿Quién es quién?"
            }
          ]
        }
      },
      "step:rtg-2026:m28:aula-03:conceito": {
        "kind": "presentation",
        "title": "Usar la tráquea como referencia",
        "body": "En un corte axial real de TC del cuello, visto desde los pies, la tráquea llena de aire está adelante en la línea media. La tiroides la rodea como una mariposa: este corte muestra ambos lóbulos, uno a cada lado, mientras el istmo que los une por delante queda a otro nivel del cuello. El esófago se sitúa discretamente detrás de la tráquea. A cada lado, la arteria carótida y la vena yugular interna discurren juntas. Atrás están la vértebra y, dentro de su conducto vertebral, la médula espinal. Aquí, la arteria es un círculo menor y la vena un óvalo mayor.",
        "keyPoints": [
          "Tráquea en el centro; tiroides alrededor y esófago detrás.",
          "Arteria carótida y vena yugular interna discurren juntas a cada lado.",
          "Vértebra y conducto vertebral quedan atrás."
        ]
      },
      "interaction:rtg-2026:m28:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la unidad M18. ¿Cuántas vértebras forman la columna cervical que atraviesa el cuello?",
        "help": "Recuerda el número de vértebras por región: cervical, torácica y lumbar.",
        "feedback": {
          "correct": "Correcto: la columna cervical tiene siete vértebras.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la unidad M18. ¿Cuántas vértebras forman la columna cervical que atraviesa el cuello?",
        "options": {
          "option:rtg-2026:m28:aula-03:i1:a": {
            "label": "Cinco",
            "explanation": "Cinco es el número de vértebras lumbares, no de vértebras cervicales."
          },
          "option:rtg-2026:m28:aula-03:i1:b": {
            "label": "Siete",
            "explanation": "Correcto: la columna cervical tiene siete vértebras."
          },
          "option:rtg-2026:m28:aula-03:i1:c": {
            "label": "Doce",
            "explanation": "Doce es el número de vértebras torácicas, que se articulan con las costillas."
          },
          "option:rtg-2026:m28:aula-03:i1:d": {
            "label": "Nueve",
            "explanation": "Nueve no corresponde a ninguna región de la columna vertebral."
          }
        }
      },
      "interaction:rtg-2026:m28:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Etiqueta cuatro estructuras del cuello tocando la etiqueta y el marcador. El lado derecho del paciente está a la izquierda de la imagen.",
        "help": "Empieza por el círculo negro del centro que contiene aire.",
        "feedback": {
          "correct": "Buen trabajo: ubicaste primero la referencia central, luego los vasos laterales y el hueso posterior.",
          "incorrect": "Al menos una etiqueta quedó fuera de lugar: empieza por el círculo negro lleno de aire y revisa qué va a los lados y qué queda atrás."
        },
        "prompt": "Etiqueta cuatro estructuras del cuello tocando la etiqueta y el marcador. El lado derecho del paciente está a la izquierda de la imagen.",
        "points": {
          "point:rtg-2026:m28:aula-03:i2:1": "círculo negro grande en la línea media cerca de arriba",
          "point:rtg-2026:m28:aula-03:i2:2": "círculo pequeño claro a la derecha junto a un óvalo",
          "point:rtg-2026:m28:aula-03:i2:3": "óvalo grande y claro cerca del borde izquierdo",
          "point:rtg-2026:m28:aula-03:i2:4": "hueso ancho y claro en la línea media bajo el círculo"
        },
        "labels": {
          "label:rtg-2026:m28:aula-03:i2:1": "Tráquea",
          "label:rtg-2026:m28:aula-03:i2:2": "Arteria carótida",
          "label:rtg-2026:m28:aula-03:i2:4": "Vértebra",
          "label:rtg-2026:m28:aula-03:i2:3": "Vena yugular interna"
        }
      },
      "interaction:rtg-2026:m28:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Clasificar: Clasifica cada estructura según su posición respecto a la tráquea.",
        "help": "La tiroides tiene una parte que cruza por delante y dos lóbulos a los lados.",
        "feedback": {
          "correct": "Separaste bien lo que rodea, lo que queda detrás y lo que discurre a los lados.",
          "incorrect": "En cada estructura, pregúntate: ¿rodea la tráquea, queda detrás en la línea media o discurre más afuera a cada lado?"
        },
        "prompt": "Clasifica cada estructura según su posición respecto a la tráquea.",
        "categories": {
          "group:rtg-2026:m28:aula-03:i3:a": "Rodea la tráquea",
          "group:rtg-2026:m28:aula-03:i3:b": "Queda detrás, en la línea media",
          "group:rtg-2026:m28:aula-03:i3:c": "Discurre más afuera a cada lado"
        },
        "items": {
          "item:rtg-2026:m28:aula-03:i3:2": "Esófago",
          "item:rtg-2026:m28:aula-03:i3:3": "Arteria carótida",
          "item:rtg-2026:m28:aula-03:i3:4": "Lóbulos tiroideos, a los lados",
          "item:rtg-2026:m28:aula-03:i3:1": "Istmo de la tiroides, delante",
          "item:rtg-2026:m28:aula-03:i3:6": "Vena yugular interna",
          "item:rtg-2026:m28:aula-03:i3:5": "Cuerpo vertebral"
        }
      },
      "interaction:rtg-2026:m28:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Marca todas las correctas: Selecciona todas las estructuras que quedan detrás de la tráquea a lo largo de la línea media.",
        "help": "Avanza en línea recta desde la tráquea hacia atrás y marca todo lo que cruces.",
        "feedback": {
          "correct": "Seleccionaste todo lo alineado detrás de la tráquea y excluiste lo que la rodea o va a los lados.",
          "incorrect": "Relee el concepto: la tiroides rodea por fuera y los vasos van a los lados; detrás están el esófago, la vértebra y el conducto vertebral."
        },
        "prompt": "Selecciona todas las estructuras que quedan detrás de la tráquea a lo largo de la línea media.",
        "options": {
          "option:rtg-2026:m28:aula-03:i4:a": {
            "label": "Istmo de la tiroides",
            "explanation": "El istmo cruza por delante de la tráquea conectando ambos lóbulos."
          },
          "option:rtg-2026:m28:aula-03:i4:b": {
            "label": "Esófago",
            "explanation": "El esófago se sitúa directamente detrás de la tráquea."
          },
          "option:rtg-2026:m28:aula-03:i4:c": {
            "label": "Arteria carótida",
            "explanation": "La arteria carótida discurre más afuera a cada lado, no detrás de la tráquea."
          },
          "option:rtg-2026:m28:aula-03:i4:d": {
            "label": "Cuerpo vertebral",
            "explanation": "El cuerpo vertebral queda atrás, detrás del esófago."
          },
          "option:rtg-2026:m28:aula-03:i4:e": {
            "label": "Conducto vertebral",
            "explanation": "El conducto vertebral está dentro del arco vertebral, aún más atrás."
          },
          "option:rtg-2026:m28:aula-03:i4:f": {
            "label": "Lóbulos tiroideos",
            "explanation": "Los lóbulos tiroideos están a los lados de la tráquea, no detrás de ella."
          }
        }
      },
      "interaction:rtg-2026:m28:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Duda describe de memoria: \"La tiroides queda detrás de la tráquea, justo al lado del esófago\". ¿Qué corrección hace falta?",
        "help": "¿Qué estructura rodea por delante y cuál queda detrás?",
        "feedback": {
          "correct": "Correcto: la tiroides rodea la parte anterior y los lados de la tráquea, mientras el esófago queda detrás.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Duda describe de memoria: \"La tiroides queda detrás de la tráquea, justo al lado del esófago\". ¿Qué corrección hace falta?",
        "options": {
          "option:rtg-2026:m28:aula-03:i5:a": {
            "label": "La tiroides queda delante; el esófago queda detrás",
            "explanation": "Correcto: la tiroides rodea la parte anterior y los lados de la tráquea, mientras el esófago queda detrás."
          },
          "option:rtg-2026:m28:aula-03:i5:b": {
            "label": "Es correcto: tanto tiroides como esófago van detrás",
            "explanation": "La tiroides está delante y a los lados de la tráquea; solo el esófago queda detrás."
          },
          "option:rtg-2026:m28:aula-03:i5:c": {
            "label": "En realidad la tráquea se sitúa detrás del esófago",
            "explanation": "El esófago queda detrás de la tráquea, no al revés."
          },
          "option:rtg-2026:m28:aula-03:i5:d": {
            "label": "La tiroides está dentro de la luz de la tráquea",
            "explanation": "La tiroides rodea la tráquea por fuera, nunca por dentro."
          }
        }
      },
      "step:rtg-2026:m28:aula-03:fecho": {
        "kind": "presentation",
        "title": "Lo que puedes hacer ahora",
        "body": "Puedes localizar la tráquea, los grandes vasos y la vértebra en un corte axial real de TC de cuello y ubicar la tiroides y el esófago usando la tráquea como referencia. Localizar no es interpretar: aquí solo identificas cada estructura y su posición.",
        "dialogue": {
          "lines": [
            {
              "text": "Elige una referencia y describe lo demás respecto a ella: delante, detrás o al lado."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m28:aula-04": {
      "step:rtg-2026:m28:aula-04:abertura": {
        "kind": "presentation",
        "title": "La columna en dos planos",
        "body": "Hoy aprenderás a relacionar el cuerpo vertebral, el disco intervertebral y el conducto vertebral entre los planos sagital y axial.",
        "dialogue": {
          "setting": "Laboratorio de imagen, estación de estudio",
          "lines": [
            {
              "text": "La misma columna aparece de dos formas distintas y me pierdo: en el corte sagital veo una pila y en el axial veo una forma arriñonada."
            },
            {
              "text": "Es exactamente la misma anatomía cortada en dos direcciones. El sagital corta de arriba abajo y muestra toda la pila; el axial corta a un solo nivel."
            },
            {
              "text": "Si un corte axial pasa por un disco, ¿qué queda delante del conducto: hueso o disco?"
            }
          ]
        }
      },
      "step:rtg-2026:m28:aula-04:conceito": {
        "kind": "presentation",
        "title": "Una pila de lado, un anillo desde arriba",
        "body": "En un corte sagital, la columna parece una pila: cuerpos vertebrales separados por discos, con el conducto vertebral detrás de todos ellos. En un corte axial por un disco, este queda delante del conducto con un núcleo blando en su interior. En un corte axial por un cuerpo vertebral ves la vértebra desde arriba, como en el esquema: cuerpo delante, abertura en el centro y apófisis espinosa atrás.",
        "keyPoints": [
          "Sagital: cuerpos y discos apilados, conducto atrás.",
          "Axial en un disco: disco delante, conducto detrás.",
          "Axial en un cuerpo: vértebra vista desde arriba."
        ]
      },
      "interaction:rtg-2026:m28:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la unidad M24. ¿Qué parte de la vértebra se sitúa detrás del cuerpo y encierra el agujero vertebral?",
        "help": "Piensa en las partes de una vértebra vista desde arriba, de adelante hacia atrás.",
        "feedback": {
          "correct": "Correcto: el arco sale hacia atrás por los pedículos y se cierra con las láminas alrededor del agujero.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la unidad M24. ¿Qué parte de la vértebra se sitúa detrás del cuerpo y encierra el agujero vertebral?",
        "options": {
          "option:rtg-2026:m28:aula-04:i1:a": {
            "label": "El disco intervertebral",
            "explanation": "El disco está entre dos cuerpos vertebrales y no encierra la abertura detrás de uno."
          },
          "option:rtg-2026:m28:aula-04:i1:b": {
            "label": "El arco vertebral",
            "explanation": "Correcto: el arco sale hacia atrás por los pedículos y se cierra con las láminas alrededor del agujero."
          },
          "option:rtg-2026:m28:aula-04:i1:c": {
            "label": "La apófisis transversa",
            "explanation": "La apófisis transversa sale hacia los lados del arco y no cierra la abertura."
          },
          "option:rtg-2026:m28:aula-04:i1:d": {
            "label": "Otro cuerpo vertebral",
            "explanation": "Cada vértebra cierra su propio agujero con su arco vertebral detrás del cuerpo."
          }
        }
      },
      "interaction:rtg-2026:m28:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Etiquetar la imagen: Etiqueta cuatro partes de la columna lumbar en este corte sagital tocando la etiqueta y el marcador.",
        "help": "Mira la pila de lado: bloques grandes, almohadillas azules entre ellos y el trayecto cian atrás.",
        "feedback": {
          "correct": "Buen trabajo: ubicaste cada parte de la columna en el corte sagital.",
          "incorrect": "Al menos una etiqueta quedó fuera de lugar: revisa qué forma la pila, qué va entre los bloques y qué discurre detrás."
        },
        "prompt": "Etiqueta cuatro partes de la columna lumbar en este corte sagital tocando la etiqueta y el marcador.",
        "points": {
          "point:rtg-2026:m28:aula-04:i2:1": "bloque claro grande con puntos en la pila izquierda",
          "point:rtg-2026:m28:aula-04:i2:2": "banda azul inclinada entre dos bloques inferiores",
          "point:rtg-2026:m28:aula-04:i2:3": "banda vertical cian detrás de los bloques con fibras",
          "point:rtg-2026:m28:aula-04:i2:4": "pieza clara redondeada detrás de la banda cian"
        },
        "labels": {
          "label:rtg-2026:m28:aula-04:i2:3": "Conducto vertebral",
          "label:rtg-2026:m28:aula-04:i2:4": "Apófisis espinosa",
          "label:rtg-2026:m28:aula-04:i2:2": "Disco intervertebral",
          "label:rtg-2026:m28:aula-04:i2:1": "Cuerpo vertebral"
        }
      },
      "interaction:rtg-2026:m28:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada estructura de la columna y su plano con cómo aparece en el corte.",
        "help": "En el sagital las partes se repiten de arriba abajo; en el axial solo ves un nivel.",
        "feedback": {
          "correct": "Relacionaste cada parte con su aspecto en cada plano.",
          "incorrect": "Piensa en qué atraviesa el corte: toda la pila en el sagital o un solo nivel en el axial."
        },
        "prompt": "Relaciona cada estructura de la columna y su plano con cómo aparece en el corte.",
        "pairs": {
          "pair:rtg-2026:m28:aula-04:i3:1": {
            "left": "Disco, corte sagital",
            "right": "Banda entre dos cuerpos vertebrales en la pila"
          },
          "pair:rtg-2026:m28:aula-04:i3:2": {
            "left": "Disco, corte axial",
            "right": "Almohadilla arriñonada con núcleo blando al centro"
          },
          "pair:rtg-2026:m28:aula-04:i3:3": {
            "left": "Conducto, corte sagital",
            "right": "Trayecto continuo detrás de toda la pila"
          },
          "pair:rtg-2026:m28:aula-04:i3:4": {
            "left": "Conducto, corte axial",
            "right": "Espacio detrás del disco, rodeado por el arco óseo"
          }
        }
      },
      "interaction:rtg-2026:m28:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: En un corte axial a través de un disco, ordena de adelante hacia atrás lo que ves según esta lección.",
        "help": "La apófisis espinosa es el relieve óseo que puedes palpar en la espalda.",
        "feedback": {
          "correct": "Correcto: de adelante hacia atrás están el disco, el conducto vertebral, el arco óseo y la apófisis espinosa.",
          "incorrect": "Avanza desde la parte anterior del cuerpo hacia la espalda: primero está el disco y al final la apófisis espinosa."
        },
        "prompt": "En un corte axial a través de un disco, ordena de adelante hacia atrás lo que ves según esta lección.",
        "items": {
          "item:rtg-2026:m28:aula-04:i4:2": "El conducto vertebral, detrás del disco",
          "item:rtg-2026:m28:aula-04:i4:3": "El arco óseo, rodeando el conducto",
          "item:rtg-2026:m28:aula-04:i4:1": "El disco, adelante",
          "item:rtg-2026:m28:aula-04:i4:4": "La apófisis espinosa, en el extremo posterior"
        }
      },
      "interaction:rtg-2026:m28:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Imagina un corte axial por el centro de un disco intervertebral y otro por el centro del cuerpo vertebral justo debajo. En el segundo corte, ¿qué deja de aparecer delante del conducto?",
        "help": "Piensa en qué estructura atraviesa el corte a cada altura de la pila.",
        "feedback": {
          "correct": "Correcto: a la altura del cuerpo vertebral, el hueso ocupa el lugar del disco delante del conducto.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Imagina un corte axial por el centro de un disco intervertebral y otro por el centro del cuerpo vertebral justo debajo. En el segundo corte, ¿qué deja de aparecer delante del conducto?",
        "options": {
          "option:rtg-2026:m28:aula-04:i5:a": {
            "label": "La apófisis espinosa",
            "explanation": "La apófisis espinosa queda detrás del conducto, no delante."
          },
          "option:rtg-2026:m28:aula-04:i5:b": {
            "label": "El disco con su núcleo blando",
            "explanation": "Correcto: a la altura del cuerpo vertebral, el hueso ocupa el lugar del disco delante del conducto."
          },
          "option:rtg-2026:m28:aula-04:i5:c": {
            "label": "El cuerpo vertebral",
            "explanation": "El cuerpo vertebral es justo lo que ahora aparece delante del conducto."
          },
          "option:rtg-2026:m28:aula-04:i5:d": {
            "label": "Nada: el frente sigue idéntico",
            "explanation": "Sí cambia: el corte bajó desde el nivel del disco hacia el cuerpo vertebral."
          }
        }
      },
      "step:rtg-2026:m28:aula-04:fecho": {
        "kind": "presentation",
        "title": "Lo que puedes hacer ahora",
        "body": "Puedes conectar la pila del corte sagital con el nivel único del corte axial e indicar qué queda delante del conducto. Aquí solo localizas las partes; interpretar un examen corresponde a otro profesional.",
        "dialogue": {
          "lines": [
            {
              "text": "Antes de describir una imagen de columna, di el plano y el nivel del corte. Lo demás sigue solo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m28:aula-05": {
      "step:rtg-2026:m28:aula-05:abertura": {
        "kind": "presentation",
        "title": "Tres planos, un cuerpo",
        "body": "Hoy aprenderás a reconocer los planos axial, coronal y sagital en imágenes reales de TC.",
        "dialogue": {
          "setting": "Laboratorio de imagen, estación de estudio",
          "lines": [
            {
              "text": "Me llegaron tres imágenes del mismo paciente simulado: una muestra el cuerpo de frente, otra de lado y otra desde arriba. ¿Cómo distingo cuál es cuál?"
            },
            {
              "text": "Mira la forma general y la columna. La columna se ve distinta en cada plano, y también los pulmones cuando aparecen."
            },
            {
              "text": "Quédate con lo que salta a la vista: la forma del corte, los pulmones y la columna."
            }
          ]
        }
      },
      "step:rtg-2026:m28:aula-05:conceito": {
        "kind": "presentation",
        "title": "Tres planos, tres aspectos distintos",
        "body": "El mismo volumen de TC produce cortes en tres planos. En el plano axial, el tronco aparece como un óvalo visto desde los pies; en el tórax, los pulmones forman dos grandes zonas oscuras, una a cada lado, y la columna es un bloque claro atrás. En el plano coronal, el cuerpo se ve de frente en una imagen alta, con una fila vertical clara de vértebras en el centro y lados simétricos. En el plano sagital, el cuerpo se ve de lado, con la columna como una fila curva clara desplazada del centro.",
        "keyPoints": [
          "Axial: tronco ovalado con la columna atrás.",
          "Coronal: cuerpo de frente, columna centrada y lados similares.",
          "Sagital: cuerpo de lado, columna fuera del centro."
        ]
      },
      "interaction:rtg-2026:m28:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la unidad M02. Un modelo anatómico de pie se corta de arriba abajo por un plano que pasa por ambas orejas. ¿Qué plano es?",
        "help": "Pregúntate qué dos mitades del cuerpo quedan a cada lado del corte.",
        "feedback": {
          "correct": "Correcto: un plano que pasa por ambas orejas divide el cuerpo en mitades anterior y posterior.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la unidad M02. Un modelo anatómico de pie se corta de arriba abajo por un plano que pasa por ambas orejas. ¿Qué plano es?",
        "options": {
          "option:rtg-2026:m28:aula-05:i1:a": {
            "label": "El plano sagital",
            "explanation": "Un plano sagital pasaría entre los ojos, dividiendo derecha e izquierda."
          },
          "option:rtg-2026:m28:aula-05:i1:b": {
            "label": "El plano axial",
            "explanation": "Un plano axial es horizontal y divide arriba y abajo."
          },
          "option:rtg-2026:m28:aula-05:i1:c": {
            "label": "El plano coronal",
            "explanation": "Correcto: un plano que pasa por ambas orejas divide el cuerpo en mitades anterior y posterior."
          },
          "option:rtg-2026:m28:aula-05:i1:d": {
            "label": "Ninguno: ese corte no tiene nombre",
            "explanation": "Sí tiene nombre: es uno de los tres planos anatómicos que ya estudiaste."
          }
        }
      },
      "interaction:rtg-2026:m28:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Comparación: Recibiste tres imágenes de TC del mismo paciente simulado. ¿Cuál está en el plano sagital?",
        "help": "En el plano sagital el cuerpo se ve de lado y las dos mitades de la imagen no son simétricas.",
        "feedback": {
          "correct": "Correcto. El archivo de referencia clasifica esta TC como sagital: el cuerpo se ve de lado y la columna forma una fila curva clara fuera del centro.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recibiste tres imágenes de TC del mismo paciente simulado. ¿Cuál está en el plano sagital?",
        "options": {
          "option:rtg-2026:m28:aula-05:i2:a": {
            "label": "Imagen A",
            "explanation": "Correcto. El archivo de referencia clasifica esta TC como sagital: el cuerpo se ve de lado y la columna forma una fila curva clara fuera del centro.",
            "imageAlt": "Imagen de TC en escala de grises, en formato vertical estrecho. Una columna de estructuras claras y redondeadas va de arriba abajo y se curva en el extremo inferior. No hay marcas de texto visibles."
          },
          "option:rtg-2026:m28:aula-05:i2:b": {
            "label": "Imagen B",
            "explanation": "El archivo de referencia clasifica esta TC como axial: el tronco forma un óvalo, con los pulmones como dos zonas oscuras y la columna atrás.",
            "imageAlt": "Imagen de TC en escala de grises sobre fondo negro, en formato horizontal. Dos áreas oscuras grandes rodean una región central clara, y hay una letra P en la esquina inferior izquierda. No hay otras marcas de texto."
          },
          "option:rtg-2026:m28:aula-05:i2:c": {
            "label": "Imagen C",
            "explanation": "El archivo de referencia clasifica esta TC como coronal: el cuerpo se ve de frente en una imagen alta, con la columna centrada y lados similares.",
            "imageAlt": "Imagen de TC en escala de grises sobre fondo negro, en formato vertical. Una columna vertical clara baja por el centro del tronco entre estructuras grises más suaves. No hay marcas de texto."
          }
        }
      },
      "interaction:rtg-2026:m28:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Asociar: Relaciona cada plano o estructura con lo que aparece en la TC.",
        "help": "Pregúntate desde dónde ves el cuerpo en cada plano y dónde aparece la columna.",
        "feedback": {
          "correct": "Correcto: cada plano tiene un aspecto claro y los pulmones destacan en el corte axial de tórax.",
          "incorrect": "Piensa desde qué dirección miras el cuerpo y dónde queda la columna en la imagen."
        },
        "prompt": "Relaciona cada plano o estructura con lo que aparece en la TC.",
        "pairs": {
          "pair:rtg-2026:m28:aula-05:i3:1": {
            "left": "Plano axial",
            "right": "Tronco ovalado, con la columna atrás"
          },
          "pair:rtg-2026:m28:aula-05:i3:2": {
            "left": "Plano coronal",
            "right": "Cuerpo visto de frente, columna en el centro"
          },
          "pair:rtg-2026:m28:aula-05:i3:3": {
            "left": "Plano sagital",
            "right": "Cuerpo visto de lado, columna fuera del centro"
          },
          "pair:rtg-2026:m28:aula-05:i3:4": {
            "left": "Pulmones, corte axial de tórax",
            "right": "Dos grandes zonas oscuras, una a cada lado"
          }
        }
      },
      "interaction:rtg-2026:m28:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Correcto o incorrecto: Evalúa cada afirmación sobre los planos de imagen en TC.",
        "help": "Imagina dónde aparece la columna en cada plano.",
        "feedback": {
          "correct": "Distinguiste cada plano por la posición de la columna y la forma general del corte.",
          "incorrect": "Relee el concepto: la columna aparece en un lugar distinto en cada uno de los tres planos."
        },
        "prompt": "Evalúa cada afirmación sobre los planos de imagen en TC.",
        "statements": {
          "statement:rtg-2026:m28:aula-05:i4:1": {
            "text": "En un corte axial de tórax, los pulmones aparecen como dos zonas oscuras, una a cada lado.",
            "explanation": "Verdadero: en un corte axial de tórax hay una zona pulmonar oscura a cada lado."
          },
          "statement:rtg-2026:m28:aula-05:i4:2": {
            "text": "En un corte coronal, la columna es un único bloque claro redondo abajo en la imagen.",
            "explanation": "Falso: ese bloque posterior único es axial; en un corte coronal, la columna es una fila vertical."
          },
          "statement:rtg-2026:m28:aula-05:i4:3": {
            "text": "En un corte sagital, la columna queda centrada y ambas mitades son simétricas.",
            "explanation": "Falso: en un corte sagital el cuerpo se ve de lado, la columna queda fuera del centro y las mitades no son simétricas."
          },
          "statement:rtg-2026:m28:aula-05:i4:4": {
            "text": "En un corte axial, el cuerpo aparece de lado en una imagen alta.",
            "explanation": "Falso: una vista lateral alta es sagital; en un corte axial el tronco es un óvalo visto desde los pies."
          }
        }
      },
      "interaction:rtg-2026:m28:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Comparación: Otra serie del mismo paciente simulado incluye dos imágenes. ¿Cuál está en el plano coronal?",
        "help": "En el plano coronal, el cuerpo se ve de frente y la columna baja por el centro de una imagen alta.",
        "feedback": {
          "correct": "Correcto. El archivo de referencia clasifica esta TC como coronal: el cuerpo se ve de frente, con columna vertical centrada y lados similares.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Otra serie del mismo paciente simulado incluye dos imágenes. ¿Cuál está en el plano coronal?",
        "options": {
          "option:rtg-2026:m28:aula-05:i5:a": {
            "label": "Imagen D",
            "explanation": "El archivo de referencia clasifica esta TC como axial: el tronco es un óvalo con la columna atrás y zonas pulmonares oscuras en los bordes.",
            "imageAlt": "Imagen de TC en escala de grises sobre fondo negro, en formato horizontal. Un contorno ovalado del cuerpo llena la imagen, y hay una letra P en la esquina inferior izquierda. No hay otras marcas de texto."
          },
          "option:rtg-2026:m28:aula-05:i5:b": {
            "label": "Imagen E",
            "explanation": "Correcto. El archivo de referencia clasifica esta TC como coronal: el cuerpo se ve de frente, con columna vertical centrada y lados similares.",
            "imageAlt": "Imagen de TC en escala de grises sobre fondo negro, en formato vertical. Una columna vertical clara baja por el centro del tronco entre estructuras grises más suaves. No hay marcas de texto."
          }
        }
      },
      "step:rtg-2026:m28:aula-05:fecho": {
        "kind": "presentation",
        "title": "Lo que puedes hacer ahora",
        "body": "Puedes distinguir si una TC está en plano axial, coronal o sagital por la forma del corte y la posición de la columna. Aquí solo reconoces el plano; interpretar lo que muestra una imagen clínica está fuera de lo que practicaste.",
        "dialogue": {
          "lines": [
            {
              "text": "Primero el plano, después la descripción. Sin el plano no puedes orientar la imagen."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m28:aula-06": {
      "step:rtg-2026:m28:aula-06:abertura": {
        "kind": "presentation",
        "title": "¿A qué nivel estoy?",
        "body": "Hoy aprenderás a identificar el nivel corporal de un corte axial usando las referencias anatómicas visibles en él.",
        "dialogue": {
          "setting": "Laboratorio de imagen, estación de estudio",
          "lines": [
            {
              "text": "Tengo dos cortes axiales sueltos y necesito saber cuál está más alto en el cuerpo. Sin números de corte, ¿cómo lo averiguo?"
            },
            {
              "text": "Usa lo que ves con claridad: los pulmones y la columna, más las referencias que ya conoces de cada nivel."
            },
            {
              "text": "Pulmones grandes, pulmones pequeños o sin pulmones: cada pista señala un nivel distinto."
            }
          ]
        }
      },
      "step:rtg-2026:m28:aula-06:conceito": {
        "kind": "presentation",
        "title": "Ubicar el nivel del corte por referencias",
        "body": "En el tórax, los pulmones aparecen como grandes zonas oscuras. Como el diafragma tiene forma de cúpula, los órganos del abdomen superior suben al centro de los cortes cercanos a él y reducen las zonas pulmonares oscuras hacia los bordes. Esa regla vale desde el tórax medio hacia abajo; arriba cerca del cuello, los pulmones también son pequeños. Debajo del diafragma no aparecen pulmones: el corte de abdomen superior de esta lección no tiene zonas pulmonares oscuras y sus puntos negros son gas intestinal. De cabeza a pies: cuello, tórax, abdomen superior y pelvis.",
        "keyPoints": [
          "Del tórax medio hacia abajo: menos pulmón indica un corte más bajo.",
          "Debajo del diafragma desaparecen los pulmones; otras referencias indican el nivel.",
          "De cabeza a pies: cuello, tórax, abdomen superior, pelvis."
        ]
      },
      "interaction:rtg-2026:m28:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Opción múltiple: Recuerda la unidad M10. Al bajar por una serie axial, ¿qué referencia aparece justo después del corazón?",
        "help": "Recuerda el orden de referencias de cabeza a pies de M10.",
        "feedback": {
          "correct": "Correcto: después del corazón viene la cúpula hepática, justo debajo del diafragma.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Recuerda la unidad M10. Al bajar por una serie axial, ¿qué referencia aparece justo después del corazón?",
        "options": {
          "option:rtg-2026:m28:aula-06:i1:a": {
            "label": "La cúpula hepática",
            "explanation": "Correcto: después del corazón viene la cúpula hepática, justo debajo del diafragma."
          },
          "option:rtg-2026:m28:aula-06:i1:b": {
            "label": "Los riñones a ambos lados de la columna",
            "explanation": "Los riñones aparecen más abajo, por debajo de la parte superior del hígado."
          },
          "option:rtg-2026:m28:aula-06:i1:c": {
            "label": "La bifurcación de la aorta en las arterias ilíacas",
            "explanation": "La bifurcación de la aorta es una referencia mucho más baja, cerca de L4."
          },
          "option:rtg-2026:m28:aula-06:i1:d": {
            "label": "El cuello, con la glándula tiroides",
            "explanation": "El cuello está por encima del corazón, no por debajo al descender."
          }
        }
      },
      "interaction:rtg-2026:m28:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Comparación: Ambos cortes axiales de TC pertenecen a la misma serie, desde el tórax medio hacia abajo. ¿Cuál está más alto en el cuerpo?",
        "help": "Recuerda qué ocurre con los pulmones cuando los cortes se acercan al diafragma.",
        "feedback": {
          "correct": "Correcto: las dos zonas pulmonares oscuras son mucho mayores, lo que indica que este corte está más arriba del diafragma y más alto en el cuerpo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        },
        "prompt": "Ambos cortes axiales de TC pertenecen a la misma serie, desde el tórax medio hacia abajo. ¿Cuál está más alto en el cuerpo?",
        "options": {
          "option:rtg-2026:m28:aula-06:i2:a": {
            "label": "Imagen A",
            "explanation": "Este corte está más abajo: las zonas pulmonares oscuras se redujeron hacia los bordes porque el corte está cerca del diafragma.",
            "imageAlt": "Imagen de TC en escala de grises sobre fondo negro, en formato horizontal. Un contorno ovalado del cuerpo llena la imagen, y hay una letra P en la esquina inferior izquierda. No hay otras marcas de texto."
          },
          "option:rtg-2026:m28:aula-06:i2:b": {
            "label": "Imagen B",
            "explanation": "Correcto: las dos zonas pulmonares oscuras son mucho mayores, lo que indica que este corte está más arriba del diafragma y más alto en el cuerpo.",
            "imageAlt": "Imagen de TC en escala de grises sobre fondo negro, en formato horizontal. Dos áreas oscuras grandes rodean una región central clara, y hay una letra P en la esquina inferior izquierda. No hay otras marcas de texto."
          }
        }
      },
      "interaction:rtg-2026:m28:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Conversación: Duda practica cómo reconocer el nivel a partir de cortes sueltos. Ayúdala a ubicar cada uno.",
        "help": "Fíjate en qué referencias aparecen en cada nivel: ¿pulmones, órganos del abdomen superior o vejiga?",
        "feedback": {
          "correct": "Usaste el tamaño pulmonar y las referencias pélvicas para identificar cada nivel de corte.",
          "incorrect": "Relee el concepto: pulmones grandes indican tórax, mientras vejiga y cabezas del fémur indican pelvis."
        },
        "prompt": "Duda practica cómo reconocer el nivel a partir de cortes sueltos. Ayúdala a ubicar cada uno.",
        "turns": {
          "turn:rtg-2026:m28:aula-06:i3:1": {
            "line": "Abrí un corte y veo dos grandes zonas oscuras, una a cada lado, y una columna clara atrás. ¿En qué nivel estoy?",
            "options": {
              "option:rtg-2026:m28:aula-06:i3:1a": {
                "label": "A nivel del tórax: las zonas oscuras son pulmones.",
                "reply": "Entonces estoy en el tórax. Si esas zonas se achican, ¿voy bajando?"
              },
              "option:rtg-2026:m28:aula-06:i3:1b": {
                "label": "En la pelvis, porque la columna aparece atrás en el corte.",
                "reply": "Espera, ¿vimos grandes zonas oscuras en la pelvis? Creo que no."
              },
              "option:rtg-2026:m28:aula-06:i3:1c": {
                "label": "En cualquier nivel: todo corte axial tiene zonas oscuras así.",
                "reply": "¿Entonces no se puede saber el nivel solo mirando el corte?"
              }
            }
          },
          "turn:rtg-2026:m28:aula-06:i3:2": {
            "line": "Otro corte de otra serie muestra la vejiga detrás del hueso púbico y ambas cabezas del fémur. ¿Qué nivel es este?",
            "options": {
              "option:rtg-2026:m28:aula-06:i3:2a": {
                "label": "En el cuello, justo al lado de la tráquea.",
                "reply": "Espera, en este corte no vi ninguna tráquea..."
              },
              "option:rtg-2026:m28:aula-06:i3:2b": {
                "label": "En la pelvis, debajo del abdomen.",
                "reply": "Entendido, entonces este corte está mucho más abajo que el tórax."
              },
              "option:rtg-2026:m28:aula-06:i3:2c": {
                "label": "En el abdomen superior, al nivel del bazo y el hígado.",
                "reply": "Mmm, aquí no vi ningún bazo, solo la vejiga y hueso."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m28:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Toca la imagen: En un corte sin pulmones, Duda busca el órgano que queda atrás contra la pared corporal en el lado izquierdo del paciente. Tócalo.",
        "help": "Busca en el borde posterior externo del lado izquierdo del paciente.",
        "feedback": {
          "correct": "Correcto: el bazo queda atrás contra la pared en el lado izquierdo del paciente; el riñón izquierdo está más adentro junto a la columna.",
          "incorrect": "Esa estructura no queda atrás contra la pared en el lado izquierdo del paciente: revisa el lado y qué órgano toca la pared."
        },
        "prompt": "En un corte sin pulmones, Duda busca el órgano que queda atrás contra la pared corporal en el lado izquierdo del paciente. Tócalo.",
        "regions": {
          "region:rtg-2026:m28:aula-06:i4:1": "Hígado",
          "region:rtg-2026:m28:aula-06:i4:2": "Bazo",
          "region:rtg-2026:m28:aula-06:i4:3": "Riñón izquierdo del paciente",
          "region:rtg-2026:m28:aula-06:i4:4": "Vértebra"
        }
      },
      "interaction:rtg-2026:m28:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordenar: Ordena los niveles de corte de la cabeza a los pies, según lo visto en esta lección.",
        "help": "Empieza por el nivel más cercano a la cabeza.",
        "feedback": {
          "correct": "Correcto: de arriba abajo van cuello, tórax, abdomen superior y pelvis.",
          "incorrect": "Recorre el cuerpo de arriba abajo: el cuello va justo debajo de la cabeza y la pelvis es la última."
        },
        "prompt": "Ordena los niveles de corte de la cabeza a los pies, según lo visto en esta lección.",
        "items": {
          "item:rtg-2026:m28:aula-06:i5:1": "Cuello: tráquea, tiroides y vértebra cervical",
          "item:rtg-2026:m28:aula-06:i5:4": "Pelvis: vejiga, recto y cabezas del fémur",
          "item:rtg-2026:m28:aula-06:i5:2": "Tórax: pulmones como grandes zonas oscuras",
          "item:rtg-2026:m28:aula-06:i5:3": "Abdomen superior: hígado, estómago y bazo"
        }
      },
      "step:rtg-2026:m28:aula-06:fecho": {
        "kind": "presentation",
        "title": "Lo que puedes hacer ahora",
        "body": "Puedes identificar el nivel corporal de un corte axial a partir de los pulmones y las referencias anatómicas: cuello, tórax, abdomen superior y pelvis. Aquí solo orientas el corte; interpretar hallazgos en una exploración real está fuera de lo practicado.",
        "dialogue": {
          "lines": [
            {
              "text": "Nivel, plano y lados: cuando esos tres salen con naturalidad, cualquier serie de TC cobra sentido."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m28:aula-01:c1": {
      "prompt": "En un corte del abdomen superior, ¿qué estructura aparece como una banda detrás del estómago que termina cerca del bazo?",
      "options": {
        "option:rtg-2026:m28:aula-01:c1:a": "Páncreas",
        "option:rtg-2026:m28:aula-01:c1:b": "Riñón",
        "option:rtg-2026:m28:aula-01:c1:c": "Hígado",
        "option:rtg-2026:m28:aula-01:c1:d": "Vértebra"
      },
      "feedback": {
        "correct": "Correcto: el páncreas se sitúa detrás del estómago y su cola termina cerca del bazo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m28:aula-01:c2": {
      "prompt": "¿De qué lado del paciente se sitúa la mayor parte del estómago en la zona anterior?",
      "options": {
        "option:rtg-2026:m28:aula-01:c2:a": "En el lado derecho del paciente",
        "option:rtg-2026:m28:aula-01:c2:b": "En la línea media, detrás de la columna",
        "option:rtg-2026:m28:aula-01:c2:c": "En el lado izquierdo del paciente",
        "option:rtg-2026:m28:aula-01:c2:d": "Directamente sobre el riñón derecho"
      },
      "feedback": {
        "correct": "Correcto: el estómago ocupa el espacio anterior en el lado izquierdo del paciente.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m28:aula-02:c1": {
      "prompt": "En la línea media de la pelvis, ¿qué queda justo detrás de la vejiga?",
      "options": {
        "option:rtg-2026:m28:aula-02:c1:a": "El hueso púbico",
        "option:rtg-2026:m28:aula-02:c1:b": "El recto",
        "option:rtg-2026:m28:aula-02:c1:c": "La cabeza del fémur",
        "option:rtg-2026:m28:aula-02:c1:d": "La sínfisis púbica"
      },
      "feedback": {
        "correct": "Correcto: el recto queda detrás de la vejiga, delante del sacro y del cóccix.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m28:aula-02:c2": {
      "prompt": "¿Dónde encaja la cabeza del fémur a cada lado de la pelvis?",
      "options": {
        "option:rtg-2026:m28:aula-02:c2:a": "En la sínfisis púbica",
        "option:rtg-2026:m28:aula-02:c2:b": "En el cóccix",
        "option:rtg-2026:m28:aula-02:c2:c": "En el agujero obturador",
        "option:rtg-2026:m28:aula-02:c2:d": "En el acetábulo"
      },
      "feedback": {
        "correct": "Correcto: la cabeza del fémur encaja en el acetábulo.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m28:aula-03:c1": {
      "prompt": "En un corte axial del cuello, ¿qué par de estructuras discurre junto a cada lado, más afuera de la tráquea?",
      "options": {
        "option:rtg-2026:m28:aula-03:c1:a": "La tráquea y el esófago",
        "option:rtg-2026:m28:aula-03:c1:b": "El istmo y los lóbulos tiroideos",
        "option:rtg-2026:m28:aula-03:c1:c": "La arteria carótida y la vena yugular interna",
        "option:rtg-2026:m28:aula-03:c1:d": "El cuerpo vertebral y la médula espinal"
      },
      "feedback": {
        "correct": "Correcto: la arteria y la vena discurren juntas a cada lado, por fuera de la tiroides.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m28:aula-03:c2": {
      "prompt": "¿Qué descripción corresponde a la tiroides en un corte axial del cuello?",
      "options": {
        "option:rtg-2026:m28:aula-03:c2:a": "Rodea la parte anterior y los lados de la tráquea",
        "option:rtg-2026:m28:aula-03:c2:b": "Queda detrás del esófago, junto a la vértebra",
        "option:rtg-2026:m28:aula-03:c2:c": "Es un gran vaso sanguíneo que baja a cada lado",
        "option:rtg-2026:m28:aula-03:c2:d": "Se aloja dentro del conducto vertebral cervical"
      },
      "feedback": {
        "correct": "Correcto: la tiroides rodea la tráquea con forma de mariposa.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m28:aula-04:c1": {
      "prompt": "En un corte sagital, ¿dónde se sitúa el conducto vertebral respecto a los cuerpos vertebrales?",
      "options": {
        "option:rtg-2026:m28:aula-04:c1:a": "Delante de los cuerpos, junto al disco",
        "option:rtg-2026:m28:aula-04:c1:b": "Dentro de cada cuerpo vertebral aislado",
        "option:rtg-2026:m28:aula-04:c1:c": "Entre los cuerpos, donde está el disco",
        "option:rtg-2026:m28:aula-04:c1:d": "Detrás de los cuerpos, en toda la pila"
      },
      "feedback": {
        "correct": "Correcto: el conducto discurre de forma continua detrás de la pila de cuerpos vertebrales.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m28:aula-04:c2": {
      "prompt": "En un corte axial a la altura de un disco, ¿qué estructura aparece delante del conducto?",
      "options": {
        "option:rtg-2026:m28:aula-04:c2:a": "La apófisis espinosa",
        "option:rtg-2026:m28:aula-04:c2:b": "El disco, con núcleo blando al centro",
        "option:rtg-2026:m28:aula-04:c2:c": "Dos costillas, una a cada lado",
        "option:rtg-2026:m28:aula-04:c2:d": "El conducto de una segunda vértebra"
      },
      "feedback": {
        "correct": "Correcto: a la altura de un disco, el disco intervertebral se sitúa delante del conducto.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m28:aula-05:c1": {
      "prompt": "Una TC muestra el cuerpo de frente en una imagen alta, con la columna bajando por el centro y lados similares. ¿Qué plano es?",
      "options": {
        "option:rtg-2026:m28:aula-05:c1:a": "Coronal",
        "option:rtg-2026:m28:aula-05:c1:b": "Sagital",
        "option:rtg-2026:m28:aula-05:c1:c": "Axial",
        "option:rtg-2026:m28:aula-05:c1:d": "Sagital medio"
      },
      "feedback": {
        "correct": "Correcto: la vista frontal con lados similares indica el plano coronal.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m28:aula-05:c2": {
      "prompt": "¿Qué combinación describe un corte axial de TC de tórax?",
      "options": {
        "option:rtg-2026:m28:aula-05:c2:a": "Cuerpo de lado, columna curva fuera del centro",
        "option:rtg-2026:m28:aula-05:c2:b": "Cuerpo de frente en imagen alta, columna centrada",
        "option:rtg-2026:m28:aula-05:c2:c": "Una sola zona pulmonar oscura y columna delante",
        "option:rtg-2026:m28:aula-05:c2:d": "Tronco ovalado, dos zonas pulmonares y columna atrás"
      },
      "feedback": {
        "correct": "Correcto: tronco ovalado, pulmones a ambos lados y columna atrás identifican un corte axial de tórax.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m28:aula-06:c1": {
      "prompt": "Desde el tórax medio hacia abajo, las zonas pulmonares oscuras se achican al acercarse al diafragma. ¿Por qué?",
      "options": {
        "option:rtg-2026:m28:aula-06:c1:a": "El paciente respira menos en los cortes bajos",
        "option:rtg-2026:m28:aula-06:c1:b": "Los órganos abdominales ocupan el centro bajo la cúpula",
        "option:rtg-2026:m28:aula-06:c1:c": "Los pulmones terminan cerca de la parte alta del tórax",
        "option:rtg-2026:m28:aula-06:c1:d": "La columna se agranda y reemplaza a los pulmones"
      },
      "feedback": {
        "correct": "Correcto: el diafragma tiene forma de cúpula, por lo que los órganos abdominales suben al centro y empujan los pulmones hacia los bordes.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    },
    "checkpoint-item:rtg-2026:m28:aula-06:c2": {
      "prompt": "Un corte axial sin pulmones muestra, en la línea media de adelante hacia atrás, el hueso púbico, la vejiga y el recto. ¿Qué nivel es?",
      "options": {
        "option:rtg-2026:m28:aula-06:c2:a": "Cuello",
        "option:rtg-2026:m28:aula-06:c2:b": "Tórax",
        "option:rtg-2026:m28:aula-06:c2:c": "Pelvis",
        "option:rtg-2026:m28:aula-06:c2:d": "Abdomen superior"
      },
      "feedback": {
        "correct": "Correcto: el hueso púbico, la vejiga y el recto identifican la pelvis.",
        "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m28:aula-01": {
      "hook": "Completa la frase: el hígado ocupa el lado ... del paciente, mientras que el estómago y el bazo están en el lado opuesto.",
      "guided": {
        "prompt": "¿Qué órgano ocupa gran parte del corte en el lado derecho del paciente?",
        "options": {
          "option:rtg-2026:m28:aula-01:rg:a": "El bazo",
          "option:rtg-2026:m28:aula-01:rg:b": "El hígado",
          "option:rtg-2026:m28:aula-01:rg:c": "El estómago",
          "option:rtg-2026:m28:aula-01:rg:d": "El páncreas"
        },
        "feedback": {
          "correct": "Correcto: el hígado ocupa el lado derecho del paciente.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En una maqueta seccional, un compañero señala una banda estrecha detrás del estómago y dice que es el riñón. ¿Cómo lo corriges?",
        "options": {
          "option:rtg-2026:m28:aula-01:rt:a": "Es el bazo, que cruza todo el corte completo",
          "option:rtg-2026:m28:aula-01:rt:b": "Tiene razón: el riñón queda detrás del estómago",
          "option:rtg-2026:m28:aula-01:rt:c": "Es la vértebra, situada detrás del estómago",
          "option:rtg-2026:m28:aula-01:rt:d": "Es el páncreas; el riñón queda junto a la columna"
        },
        "feedback": {
          "correct": "Correcto: la banda situada detrás del estómago es el páncreas.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m28:aula-02": {
      "hook": "Completa la frase: en la línea media, de adelante hacia atrás, están la sínfisis púbica, la ... y el recto.",
      "guided": {
        "prompt": "En la línea media de la pelvis, ¿qué estructura está entre la sínfisis púbica y el recto?",
        "options": {
          "option:rtg-2026:m28:aula-02:rg:a": "El acetábulo",
          "option:rtg-2026:m28:aula-02:rg:b": "El sacro",
          "option:rtg-2026:m28:aula-02:rg:c": "La vejiga",
          "option:rtg-2026:m28:aula-02:rg:d": "La cabeza del fémur"
        },
        "feedback": {
          "correct": "Correcto: la vejiga se sitúa entre el hueso púbico y el recto.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En un esquema de otro libro, el espacio entre la vejiga y el recto aparece en blanco. Duda pregunta qué va allí. ¿Qué le respondes?",
        "options": {
          "option:rtg-2026:m28:aula-02:rt:a": "Los órganos varían según el sexo y el esquema los omite",
          "option:rtg-2026:m28:aula-02:rt:b": "Siempre hay el mismo órgano y faltó dibujarlo por error",
          "option:rtg-2026:m28:aula-02:rt:c": "Solo es tejido graso y por eso los libros no lo dibujan",
          "option:rtg-2026:m28:aula-02:rt:d": "El esquema está incompleto y no sirve para estudiar"
        },
        "feedback": {
          "correct": "Correcto: el espacio en blanco es intencional porque los órganos de esa región varían según el sexo.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m28:aula-03": {
      "hook": "Completa la frase: en un corte de cuello, la tiroides rodea la parte ... y los lados de la tráquea.",
      "guided": {
        "prompt": "¿Qué parte de la tiroides cruza por delante de la tráquea?",
        "options": {
          "option:rtg-2026:m28:aula-03:rg:a": "El esófago",
          "option:rtg-2026:m28:aula-03:rg:b": "La vena yugular",
          "option:rtg-2026:m28:aula-03:rg:c": "El lóbulo, detrás de la tráquea",
          "option:rtg-2026:m28:aula-03:rg:d": "El istmo"
        },
        "feedback": {
          "correct": "Correcto: el istmo une los dos lóbulos por delante.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En una maqueta seccional del cuello, un compañero dice que el tubo aplanado detrás de la tráquea es una arteria. ¿Cómo respondes?",
        "options": {
          "option:rtg-2026:m28:aula-03:rt:a": "Coincido, toda estructura aplanada es una arteria",
          "option:rtg-2026:m28:aula-03:rt:b": "La estructura detrás de la tráquea es el esófago",
          "option:rtg-2026:m28:aula-03:rt:c": "Toda la glándula tiroides queda detrás de la tráquea",
          "option:rtg-2026:m28:aula-03:rt:d": "Es la médula espinal justo detrás de la tráquea"
        },
        "feedback": {
          "correct": "Correcto: el tubo situado detrás de la tráquea es el esófago.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m28:aula-04": {
      "hook": "Completa la frase: en un corte sagital, los cuerpos vertebrales y los ... forman una pila.",
      "guided": {
        "prompt": "¿Qué estructura se sitúa entre dos cuerpos vertebrales como una almohadilla?",
        "options": {
          "option:rtg-2026:m28:aula-04:rg:a": "El disco intervertebral",
          "option:rtg-2026:m28:aula-04:rg:b": "La apófisis espinosa",
          "option:rtg-2026:m28:aula-04:rg:c": "El agujero vertebral",
          "option:rtg-2026:m28:aula-04:rg:d": "La sínfisis púbica"
        },
        "feedback": {
          "correct": "Correcto: el disco se sitúa entre dos cuerpos vertebrales y amortigua la carga.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "Duda muestra una imagen de columna con una pila vertical de bloques y discos y la llama corte axial. ¿Cómo la corriges?",
        "options": {
          "option:rtg-2026:m28:aula-04:rt:a": "Es coronal, pues todo corte vertical es coronal",
          "option:rtg-2026:m28:aula-04:rt:b": "Es correcto: el corte axial muestra toda la pila",
          "option:rtg-2026:m28:aula-04:rt:c": "Es sagital, porque muestra la pila de lado",
          "option:rtg-2026:m28:aula-04:rt:d": "Es axial, solo que reconstruido mucho más fino"
        },
        "feedback": {
          "correct": "Correcto: una pila vista de lado es sagital; el axial muestra un solo nivel.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m28:aula-05": {
      "hook": "Completa la frase: en el plano sagital, el cuerpo aparece de ... y la columna queda fuera del centro.",
      "guided": {
        "prompt": "¿En qué plano aparece el cuerpo visto de lado?",
        "options": {
          "option:rtg-2026:m28:aula-05:rg:a": "Coronal",
          "option:rtg-2026:m28:aula-05:rg:b": "Sagital",
          "option:rtg-2026:m28:aula-05:rg:c": "Axial",
          "option:rtg-2026:m28:aula-05:rg:d": "Ninguno, solo en radiografías simples"
        },
        "feedback": {
          "correct": "Correcto: el plano sagital muestra el cuerpo de lado.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En una serie de práctica de TC de cabeza, una imagen muestra la cabeza de frente con ambos lados simétricos. ¿En qué plano está?",
        "options": {
          "option:rtg-2026:m28:aula-05:rt:a": "Sagital",
          "option:rtg-2026:m28:aula-05:rt:b": "Axial",
          "option:rtg-2026:m28:aula-05:rt:c": "Coronal",
          "option:rtg-2026:m28:aula-05:rt:d": "Ninguno: la cabeza no tiene planos"
        },
        "feedback": {
          "correct": "Correcto: una vista de frente con lados simétricos es coronal, tanto en cabeza como en tronco.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    },
    "competency:rtg-2026:m28:aula-06": {
      "hook": "Completa la frase: por encima del tórax está el ..., y por debajo del abdomen superior está la pelvis.",
      "guided": {
        "prompt": "¿Qué nivel corporal queda directamente por encima del tórax?",
        "options": {
          "option:rtg-2026:m28:aula-06:rg:a": "La pelvis",
          "option:rtg-2026:m28:aula-06:rg:b": "El abdomen superior",
          "option:rtg-2026:m28:aula-06:rg:c": "Ninguno: el tórax es el nivel más alto",
          "option:rtg-2026:m28:aula-06:rg:d": "El cuello"
        },
        "feedback": {
          "correct": "Correcto: el cuello se sitúa por encima del tórax.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      },
      "transfer": {
        "prompt": "En la estación de trabajo, Duda dice que un corte con pequeñas zonas pulmonares oscuras y un gran órgano a la derecha del paciente debe estar cerca del diafragma. ¿Qué respuesta coincide?",
        "options": {
          "option:rtg-2026:m28:aula-06:rt:a": "Cerca del diafragma, entre tórax y abdomen",
          "option:rtg-2026:m28:aula-06:rt:b": "En el cuello, porque se ven zonas oscuras",
          "option:rtg-2026:m28:aula-06:rt:c": "En la pelvis, porque hay un gran órgano",
          "option:rtg-2026:m28:aula-06:rt:d": "En el tórax medio, con pulmones grandes"
        },
        "feedback": {
          "correct": "Correcto: zonas pulmonares pequeñas junto a un órgano del abdomen superior marcan la transición tórax-abdomen.",
          "incorrect": "Todavía no. Relee la pregunta y compara cada opción con el concepto de la lección."
        }
      }
    }
  }
};
