// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M08_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m08",
  "unitId": "unit:rtg-2026:m08",
  "contentVersion": "rtg-2026-m08-v1",
  "locale": "en-US",
  "materialSha256": "40b8cc8286ce6d749018dcab590ed644abd4c98e64af6dd3dd9cf10dc8b6d27d",
  "presentation": {
    "title": "Chest, Abdomen, and Head",
    "description": "Connect chest, abdomen, and skull structures to introductory projections, to inspiration, rotation, and coverage criteria, and to safe adaptation, from the order to image review.",
    "unitTitle": "Chest, Abdomen, and Head",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Chest, Abdomen, and Head."
    }
  },
  "activities": {
    "activity:rtg-2026:m08:aula-01": {
      "step:rtg-2026:m08:aula-01:abertura": {
        "kind": "presentation",
        "title": "The Chest and Breathing",
        "body": "Distinguish a PA chest radiograph from a lateral and explain how anatomy and breathing affect PA image quality.",
        "dialogue": {
          "setting": "X-ray room in the simulation lab",
          "lines": [
            {
              "text": "For a PA chest image, we always say, \"Take a deep breath and hold it.\" Does that really change the image?"
            },
            {
              "text": "It does. A deep breath brings the diaphragm down and opens up the lung fields. Poor inspiration can fool even an experienced eye."
            },
            {
              "text": "Before you give that cue, think about what's in the chest and what moves when you breathe."
            }
          ]
        }
      },
      "step:rtg-2026:m08:aula-01:conceito": {
        "kind": "presentation",
        "title": "What inspiration reveals",
        "body": "The mediastinum lies between the lungs and contains the heart. On inspiration, the diaphragm contracts and descends, and the lungs expand. For the reference PA projection, the patient stands with their chest against the receptor and chin up. Rolling the shoulders forward clears the scapulae from the lung fields. The patient holds their breath after inhaling. Coverage extends from the lung apices to the costophrenic angles at the lower outer corners. For a lateral projection, the patient stands sideways with their arms raised. The beam crosses side to side, and the thoracic spine is visible. These are study examples.",
        "keyPoints": [
          "The diaphragm descends and the lungs expand on inspiration.",
          "Rolling the shoulders forward clears the scapulae from the lung fields.",
          "PA coverage runs from the apices to the costophrenic angles. A lateral beam crosses side to side."
        ]
      },
      "interaction:rtg-2026:m08:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: You're setting up a PA chest projection on a manikin. Where does the beam enter and exit?",
        "help": "Read the letters in order. The first tells you where the beam enters.",
        "feedback": {
          "correct": "PA stands for posteroanterior. The beam enters the back and exits through the front, where the chest rests against the receptor.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "You're setting up a PA chest projection on a manikin. Where does the beam enter and exit?",
        "options": {
          "option:rtg-2026:m08:aula-01:i1:a": {
            "label": "It enters the front and exits the back",
            "explanation": "That path describes an AP projection. Read the letters in PA in order."
          },
          "option:rtg-2026:m08:aula-01:i1:b": {
            "label": "It enters the back and exits the front",
            "explanation": "PA stands for posteroanterior. The beam enters the back and exits through the front, where the chest rests against the receptor."
          },
          "option:rtg-2026:m08:aula-01:i1:c": {
            "label": "It enters one side and exits the other",
            "explanation": "A side-to-side beam gives a lateral projection. Check what each letter in PA stands for."
          },
          "option:rtg-2026:m08:aula-01:i1:d": {
            "label": "It enters from above and exits at the feet",
            "explanation": "Neither chest projection in this lesson uses a top-to-bottom beam. Think about the direction indicated by PA."
          }
        }
      },
      "interaction:rtg-2026:m08:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Comparison: You're given two chest radiographs. Which one is the lateral projection?",
        "help": "Recall the beam path and patient position for each projection. Compare how the chest looks in the two images.",
        "feedback": {
          "correct": "The collection identifies this as a lateral chest radiograph. The beam crosses the chest from side to side, the arms are raised, and the thoracic spine is visible.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "You're given two chest radiographs. Which one is the lateral projection?",
        "options": {
          "option:rtg-2026:m08:aula-01:i2:a": {
            "label": "Radiograph A",
            "explanation": "The collection identifies this as posteroanterior. The patient faces the receptor and the beam enters through the back. Think about what changes with a side-to-side beam.",
            "imageAlt": "Grayscale chest radiograph in portrait format. The upper corners carry the text markers Dx, on the viewer’s left, and Sin, on the right."
          },
          "option:rtg-2026:m08:aula-01:i2:b": {
            "label": "Radiograph B",
            "explanation": "The collection identifies this as a lateral chest radiograph. The beam crosses the chest from side to side, the arms are raised, and the thoracic spine is visible.",
            "imageAlt": "Grayscale chest radiograph in portrait format. There are no visible text markers."
          }
        }
      },
      "interaction:rtg-2026:m08:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the events following the breathing instructions for a PA chest projection in order.",
        "help": "What has to happen inside the chest for air to flow in?",
        "feedback": {
          "correct": "The cue comes first. The diaphragm descends and the lungs expand, then the patient holds their breath for the exposure.",
          "incorrect": "Start with what the patient hears and finish with the breath-hold."
        },
        "prompt": "Put the events following the breathing instructions for a PA chest projection in order.",
        "items": {
          "item:rtg-2026:m08:aula-01:i3:4": "The patient holds their breath during exposure",
          "item:rtg-2026:m08:aula-01:i3:1": "The patient hears the cue and takes a deep breath",
          "item:rtg-2026:m08:aula-01:i3:2": "The diaphragm contracts and descends",
          "item:rtg-2026:m08:aula-01:i3:3": "The lungs expand and take up more room"
        }
      },
      "interaction:rtg-2026:m08:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which positioning step from the reference was missed?",
        "help": "Which positioning step moves the structure named in the description?",
        "feedback": {
          "correct": "Rolling the shoulders forward clears the scapulae from the lung fields in the reference setup. Report what you saw to your supervisor.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which positioning step from the reference was missed?",
        "context": "In the lab, Prof. Lia describes a PA chest image of a jointed manikin. The apices and costophrenic angles are visible, but both scapulae overlap the outer lung fields.",
        "options": {
          "option:rtg-2026:m08:aula-01:i4:a": {
            "label": "Raise the chin out of the field",
            "explanation": "Raising the chin prevents overlap at the top of the image. Which step moves the scapulae?"
          },
          "option:rtg-2026:m08:aula-01:i4:b": {
            "label": "Have the patient hold a deep breath",
            "explanation": "Inspiration changes the height of the diaphragm. Think about how the shoulders affect the scapulae."
          },
          "option:rtg-2026:m08:aula-01:i4:c": {
            "label": "Bring the chest against the image receptor",
            "explanation": "Chest against the receptor is part of the PA setup, and the description is consistent with it. Which step clears the scapulae?"
          },
          "option:rtg-2026:m08:aula-01:i4:d": {
            "label": "Roll the shoulders forward",
            "explanation": "Rolling the shoulders forward clears the scapulae from the lung fields in the reference setup. Report what you saw to your supervisor."
          }
        }
      },
      "interaction:rtg-2026:m08:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A PA chest image was taken just after the simulated patient breathed all the way out. What would it show compared with an inspiratory image?",
        "help": "Where does the diaphragm move when it relaxes? How does that change chest volume?",
        "feedback": {
          "correct": "During expiration, the diaphragm relaxes and rises. Chest volume decreases, leaving less of the lung fields visible.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A PA chest image was taken just after the simulated patient breathed all the way out. What would it show compared with an inspiratory image?",
        "options": {
          "option:rtg-2026:m08:aula-01:i5:a": {
            "label": "A higher diaphragm and less of the lung fields",
            "explanation": "During expiration, the diaphragm relaxes and rises. Chest volume decreases, leaving less of the lung fields visible."
          },
          "option:rtg-2026:m08:aula-01:i5:b": {
            "label": "A lower diaphragm and more of the lung fields",
            "explanation": "That's what happens during inspiration, when the diaphragm contracts and descends. Think about what happens when air flows out."
          },
          "option:rtg-2026:m08:aula-01:i5:c": {
            "label": "Scapulae overlapping the lung fields",
            "explanation": "Scapular overlap depends on shoulder position. Check how expiration affects the diaphragm."
          },
          "option:rtg-2026:m08:aula-01:i5:d": {
            "label": "Lung apices cut off at the top of the image",
            "explanation": "Clipped apices indicate a coverage issue. Think about where the diaphragm moves on expiration."
          }
        }
      },
      "step:rtg-2026:m08:aula-01:fecho": {
        "kind": "presentation",
        "title": "From breathing instructions to image",
        "body": "You can now tell a PA chest image from a lateral, locate the apices and costophrenic angles, and explain the shoulder position and breath-hold in PA. If a criterion is missing, describe what you see and tell your supervisor.",
        "dialogue": {
          "lines": [
            {
              "text": "Breathing instructions are part of the exam. Give them calmly and check that the patient understands."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m08:aula-02": {
      "step:rtg-2026:m08:aula-02:abertura": {
        "kind": "presentation",
        "title": "Chest Rotation and Coverage",
        "body": "Compare descriptions of PA chest images to tell whether the issue is rotation, inspiration, or coverage.",
        "dialogue": {
          "setting": "Image review station in the lab",
          "lines": [
            {
              "text": "I have two chest images of the manikin. In one, the clavicles look uneven relative to the spine. The other cuts off a corner of the lung."
            },
            {
              "text": "I'd call them both \"bad images,\" but that doesn't tell anyone what went wrong."
            },
            {
              "text": "Let's name each issue. What do you look at to check rotation, inspiration, and coverage?"
            }
          ]
        }
      },
      "step:rtg-2026:m08:aula-02:conceito": {
        "kind": "presentation",
        "title": "Three checks for a PA chest image",
        "body": "Check a PA chest image in three ways. For rotation, the medial ends of the clavicles should be the same distance from the spinous processes and at the same height. For inspiration, count the posterior ribs above the diaphragm. The study references use ten as a sign of full inspiration. For coverage, look from the lung apices to the costophrenic angles. The chin and arms should stay clear of the lung fields. Poor inspiration changes how the heart and mediastinum look. Describe the technical issue to your supervisor. Image interpretation is a separate task.",
        "keyPoints": [
          "Rotation: Compare the clavicles' distance from the spinal midline.",
          "Inspiration: Count the posterior ribs above the diaphragm.",
          "Coverage: Check the apices through the costophrenic angles."
        ]
      },
      "interaction:rtg-2026:m08:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: How does a deep breath change the lung fields on a chest image?",
        "help": "Where does the diaphragm move when the patient takes a deep breath?",
        "feedback": {
          "correct": "On inspiration, the diaphragm descends and the lungs expand, so the lung fields look larger.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How does a deep breath change the lung fields on a chest image?",
        "options": {
          "option:rtg-2026:m08:aula-02:i1:a": {
            "label": "It makes the lung fields smaller and raises the diaphragm",
            "explanation": "Smaller lung fields and a higher diaphragm describe expiration. Think about what happens when air flows in."
          },
          "option:rtg-2026:m08:aula-02:i1:b": {
            "label": "The fields stay the same, but the scapulae move out of them",
            "explanation": "Rolling the shoulders moves the scapulae. Inspiration affects the size of the lung fields."
          },
          "option:rtg-2026:m08:aula-02:i1:c": {
            "label": "It makes the lung fields larger and lowers the diaphragm",
            "explanation": "On inspiration, the diaphragm descends and the lungs expand, so the lung fields look larger."
          },
          "option:rtg-2026:m08:aula-02:i1:d": {
            "label": "It moves the lung fields to one side of the chest",
            "explanation": "Breathing changes the height of the diaphragm. The fields stay on their respective sides."
          }
        }
      },
      "interaction:rtg-2026:m08:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Before seeing the image, what do you expect to find at the clavicles?",
        "help": "Imagine the two symmetric marks on the front of the torso and a line down the back. What happens when the torso turns?",
        "feedback": {
          "correct": "With the torso rotated, one clavicle moves farther from the spinous processes and the other moves closer. The reference uses this asymmetry to check rotation.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Before seeing the image, what do you expect to find at the clavicles?",
        "context": "Prof. Lia prepares to show a PA chest image of a manikin. The torso was rotated, with its right side farther from the receptor than its left.",
        "options": {
          "option:rtg-2026:m08:aula-02:i2:a": {
            "label": "Unequal distances from the spinal midline",
            "explanation": "With the torso rotated, one clavicle moves farther from the spinous processes and the other moves closer. The reference uses this asymmetry to check rotation."
          },
          "option:rtg-2026:m08:aula-02:i2:b": {
            "label": "Equal distances from the spinal midline",
            "explanation": "Equal distances are expected when the torso is straight. Think back to how the manikin was positioned."
          },
          "option:rtg-2026:m08:aula-02:i2:c": {
            "label": "Both clavicles above the lung apices",
            "explanation": "Shoulder position affects clavicle height relative to the apices. Check the symmetry criterion for rotation."
          },
          "option:rtg-2026:m08:aula-02:i2:d": {
            "label": "Both clavicles outside the image",
            "explanation": "Rotation changes how symmetric the clavicles look relative to the spine. They remain in the image."
          }
        }
      },
      "interaction:rtg-2026:m08:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each PA chest image description to the technical issue it indicates.",
        "help": "Sort the clues by symmetry, how much air is in the lungs, or the edge of the field.",
        "feedback": {
          "correct": "You've named each issue: rotation, inspiration, coverage, or shoulder position. That gives your supervisor a clear place to start.",
          "incorrect": "Check each match. Is the clue about symmetry, how much lung is visible, or the edge of the field?"
        },
        "prompt": "Match each PA chest image description to the technical issue it indicates.",
        "pairs": {
          "pair:rtg-2026:m08:aula-02:i3:1": {
            "left": "Clavicles at unequal distances from the spine",
            "right": "Torso rotation"
          },
          "pair:rtg-2026:m08:aula-02:i3:2": {
            "left": "Few posterior ribs above the diaphragm",
            "right": "Insufficient inspiration"
          },
          "pair:rtg-2026:m08:aula-02:i3:3": {
            "left": "One costophrenic angle cut off",
            "right": "Incomplete coverage at the bottom"
          },
          "pair:rtg-2026:m08:aula-02:i3:4": {
            "left": "Scapulae over the lung fields",
            "right": "Shoulders not rolled forward"
          }
        }
      },
      "interaction:rtg-2026:m08:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: How would you describe each technical problem?",
        "help": "Read each description twice. First check symmetry, then the limits of the field.",
        "feedback": {
          "correct": "The missing apices in A indicate a coverage problem. In B, the unequal clavicle distances indicate rotation.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How would you describe each technical problem?",
        "context": "Two PA chest images of the same manikin sit side by side. In A, the clavicles are level and equally distant from the spine, but the apices are cut off. B includes the apices and costophrenic angles, but one clavicle is farther from the spine than the other.",
        "options": {
          "option:rtg-2026:m08:aula-02:i4:a": {
            "label": "A shows rotation, and B has incomplete coverage",
            "explanation": "The issues are reversed. The clavicles are symmetric in A and asymmetric in B."
          },
          "option:rtg-2026:m08:aula-02:i4:b": {
            "label": "A has incomplete coverage, and B shows rotation",
            "explanation": "The missing apices in A indicate a coverage problem. In B, the unequal clavicle distances indicate rotation."
          },
          "option:rtg-2026:m08:aula-02:i4:c": {
            "label": "Both A and B show insufficient inspiration",
            "explanation": "Neither description mentions the posterior ribs above the diaphragm. That is what you would check for inspiration."
          },
          "option:rtg-2026:m08:aula-02:i4:d": {
            "label": "A shows rotation, and B meets the criteria",
            "explanation": "The symmetric clavicles in A indicate no rotation. Check the clavicle distances in B again."
          }
        }
      },
      "interaction:rtg-2026:m08:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which technical description should you report to your supervisor?",
        "help": "Work through the three checks one at a time. Which one falls short?",
        "feedback": {
          "correct": "Fewer posterior ribs above the diaphragm indicate poor inspiration, which can change how the heart looks. Report the technical finding to your supervisor.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which technical description should you report to your supervisor?",
        "context": "Caio describes a PA chest image from the simulator. The clavicles are symmetric, both apices and costophrenic angles are included, and the scapulae are clear. He counts only seven posterior ribs above the diaphragm. The heart shadow also looks wider than on the previous simulator image.",
        "options": {
          "option:rtg-2026:m08:aula-02:i5:a": {
            "label": "Rotation, because the heart appears wider",
            "explanation": "The clavicles are symmetric, so there's no sign of rotation. Think about what the rib count tells you."
          },
          "option:rtg-2026:m08:aula-02:i5:b": {
            "label": "Incomplete coverage, because some ribs are missing",
            "explanation": "The apices and costophrenic angles are included. Check which criterion the rib count measures."
          },
          "option:rtg-2026:m08:aula-02:i5:c": {
            "label": "Adequate image with nothing to report",
            "explanation": "Seven posterior ribs falls short of the reference for full inspiration. That's worth reporting."
          },
          "option:rtg-2026:m08:aula-02:i5:d": {
            "label": "Insufficient inspiration, based on the rib count",
            "explanation": "Fewer posterior ribs above the diaphragm indicate poor inspiration, which can change how the heart looks. Report the technical finding to your supervisor."
          }
        }
      },
      "step:rtg-2026:m08:aula-02:fecho": {
        "kind": "presentation",
        "title": "Name the problem you see",
        "body": "You can now tell rotation, inspiration, and coverage apart in a PA chest description. Say which criterion fell short and report it to your supervisor. Leave interpretation and the decision to repeat the image to the team.",
        "dialogue": {
          "lines": [
            {
              "text": "\"The image looks bad\" gives us little to go on. Name the criterion, the patient's side, and what you see."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m08:aula-03": {
      "step:rtg-2026:m08:aula-03:abertura": {
        "kind": "presentation",
        "title": "The Abdomen and Its Organs",
        "body": "Locate abdominal organs by quadrant and recognize the coverage needed for the reference AP abdomen projection.",
        "dialogue": {
          "setting": "X-ray room in the simulation lab",
          "lines": [
            {
              "text": "Are you taking a picture of my whole belly? It's pretty big. Will it all fit in one image?",
              "name": "Mr. Jorge"
            },
            {
              "text": "Good question, Mr. Jorge. The abdomen extends from just below the diaphragm to the pelvis. We check whether the image covers that whole area."
            },
            {
              "text": "What fits inside that space? Let's locate the organs first, then check the field."
            }
          ]
        }
      },
      "step:rtg-2026:m08:aula-03:conceito": {
        "kind": "presentation",
        "title": "Quadrants, organs, and the field",
        "body": "Two lines cross at the navel and divide the abdomen into four quadrants named from the patient's perspective. The liver sits below the diaphragm in the right upper quadrant. The pancreas lies behind the stomach. The kidneys lie along the posterior abdominal wall, one on either side of the spine. The liver makes the right kidney sit slightly lower. In the reference AP abdomen projection, the patient lies supine. The beam is centered on the midline at the iliac crests. Coverage extends from the diaphragm to the inferior pubic rami and includes both lateral abdominal walls. With no rotation, the ribs and iliac crests are symmetric.",
        "keyPoints": [
          "Use the patient's right and left when naming quadrants.",
          "The liver is in the right upper quadrant. The kidneys lie on either side of the spine.",
          "Coverage runs from the diaphragm to the pubis and includes both lateral abdominal walls."
        ]
      },
      "interaction:rtg-2026:m08:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: You saw the diaphragm descend during inspiration. Which two cavities in the trunk does it separate?",
        "help": "Picture what lies just above and below the diaphragm.",
        "feedback": {
          "correct": "The diaphragm forms the floor of the thoracic cavity and separates it from the abdominopelvic cavity.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "You saw the diaphragm descend during inspiration. Which two cavities in the trunk does it separate?",
        "options": {
          "option:rtg-2026:m08:aula-03:i1:a": {
            "label": "The cranial and thoracic cavities",
            "explanation": "The cranial cavity is in the head. Think about where the diaphragm sits in the trunk."
          },
          "option:rtg-2026:m08:aula-03:i1:b": {
            "label": "The abdominal and pelvic cavities",
            "explanation": "No muscle separates the abdomen and pelvis the way the diaphragm does. Look just above it."
          },
          "option:rtg-2026:m08:aula-03:i1:c": {
            "label": "The right and left pleural cavities",
            "explanation": "The pleural cavities sit side by side with the mediastinum between them."
          },
          "option:rtg-2026:m08:aula-03:i1:d": {
            "label": "The thoracic and abdominopelvic cavities",
            "explanation": "The diaphragm forms the floor of the thoracic cavity and separates it from the abdominopelvic cavity."
          }
        }
      },
      "interaction:rtg-2026:m08:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each structure to its location in the reference.",
        "help": "One of these structures comes in a pair, with one on each side of the body.",
        "feedback": {
          "correct": "Your anatomy map is complete. The liver is high on the patient's right. The pancreas is behind the stomach, the kidneys are near the posterior wall, and the diaphragm forms the upper boundary.",
          "incorrect": "Start with the structure that marks the boundary with the chest. Then locate the organ in the right upper quadrant."
        },
        "prompt": "Match each structure to its location in the reference.",
        "pairs": {
          "pair:rtg-2026:m08:aula-03:i2:1": {
            "left": "Liver",
            "right": "Below the diaphragm in the right upper quadrant"
          },
          "pair:rtg-2026:m08:aula-03:i2:2": {
            "left": "Kidneys",
            "right": "Along the posterior abdominal wall, one on each side of the spine"
          },
          "pair:rtg-2026:m08:aula-03:i2:3": {
            "left": "Pancreas",
            "right": "Behind the stomach"
          },
          "pair:rtg-2026:m08:aula-03:i2:4": {
            "left": "Diaphragm",
            "right": "Above the abdomen, at the boundary with the chest"
          }
        }
      },
      "interaction:rtg-2026:m08:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Order the landmarks covered by the reference AP abdomen projection from top to bottom.",
        "help": "The centering landmark falls between the upper and lower boundaries.",
        "feedback": {
          "correct": "Coverage runs from the diaphragm past the liver and kidneys and the iliac crests to the inferior pubic rami.",
          "incorrect": "Start at the boundary with the chest and finish at the lowest listed pelvic landmark."
        },
        "prompt": "Order the landmarks covered by the reference AP abdomen projection from top to bottom.",
        "items": {
          "item:rtg-2026:m08:aula-03:i3:1": "Diaphragm",
          "item:rtg-2026:m08:aula-03:i3:2": "Liver and kidneys",
          "item:rtg-2026:m08:aula-03:i3:4": "Inferior pubic rami",
          "item:rtg-2026:m08:aula-03:i3:3": "Iliac crests"
        }
      },
      "interaction:rtg-2026:m08:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which reference criterion does this image fail to meet?",
        "help": "Check all four boundaries: top, bottom, left, and right.",
        "feedback": {
          "correct": "The reference calls for coverage through the inferior pubic rami. The image ends just below the iliac crests. Report the missing anatomy to your supervisor.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which reference criterion does this image fail to meet?",
        "context": "In the lab, Prof. Lia describes an AP abdomen image of a manikin. The iliac crests are symmetric, both lateral walls are included, and the diaphragm is visible. The field ends just below the iliac crests and cuts off the pubis.",
        "options": {
          "option:rtg-2026:m08:aula-03:i4:a": {
            "label": "Inferior coverage, including the pubis",
            "explanation": "The reference calls for coverage through the inferior pubic rami. The image ends just below the iliac crests. Report the missing anatomy to your supervisor."
          },
          "option:rtg-2026:m08:aula-03:i4:b": {
            "label": "Superior coverage, including the diaphragm",
            "explanation": "The diaphragm is visible at the top. Check where the field ends at the bottom."
          },
          "option:rtg-2026:m08:aula-03:i4:c": {
            "label": "Symmetric iliac crests, with no rotation",
            "explanation": "The iliac crests are symmetric, as expected without rotation. Check the boundaries of the field."
          },
          "option:rtg-2026:m08:aula-03:i4:d": {
            "label": "Lateral coverage through the abdominal wall",
            "explanation": "Both lateral walls are in the image. Check which other boundary is missing."
          }
        }
      },
      "interaction:rtg-2026:m08:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: An AP abdomen image with no rotation shows one kidney slightly lower than the other. Which kidney is lower, and why?",
        "help": "Look for the large organ in one of the upper quadrants.",
        "feedback": {
          "correct": "The liver sits above the right kidney, which lies slightly lower. That's expected anatomy.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "An AP abdomen image with no rotation shows one kidney slightly lower than the other. Which kidney is lower, and why?",
        "options": {
          "option:rtg-2026:m08:aula-03:i5:a": {
            "label": "The left, because of the stomach",
            "explanation": "Think about the large organ above the lower kidney. The stomach doesn't account for this difference."
          },
          "option:rtg-2026:m08:aula-03:i5:b": {
            "label": "The left, because of the heart",
            "explanation": "The heart is in the chest above the diaphragm. Think about which side holds the liver."
          },
          "option:rtg-2026:m08:aula-03:i5:c": {
            "label": "The right, because of the liver",
            "explanation": "The liver sits above the right kidney, which lies slightly lower. That's expected anatomy."
          },
          "option:rtg-2026:m08:aula-03:i5:d": {
            "label": "The right, because of the pancreas",
            "explanation": "The pancreas lies behind the stomach. Check which organ fills much of the right upper quadrant."
          }
        }
      },
      "step:rtg-2026:m08:aula-03:fecho": {
        "kind": "presentation",
        "title": "From organ location to image coverage",
        "body": "You can now locate the liver, pancreas, and kidneys using the patient's quadrants. You can also check AP abdomen coverage from the diaphragm to the pubis. If anatomy is cut off, name it and tell your supervisor.",
        "dialogue": {
          "lines": [
            {
              "text": "For a larger abdomen, take extra care with coverage. Check the top, bottom, and both sides."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m08:aula-04": {
      "step:rtg-2026:m08:aula-04:abertura": {
        "kind": "presentation",
        "title": "The Skull and Face",
        "body": "Connect skull and facial landmarks to PA and lateral projections, and describe how the head is positioned in each.",
        "dialogue": {
          "setting": "Anatomy lab with a teaching skull",
          "lines": [
            {
              "text": "PA skull, lateral skull. It looks easy on the manikin, but I can never find the nasion."
            },
            {
              "text": "Pick up the teaching skull. Find the bones and openings first. Once you know them, the centering point is easier to find."
            },
            {
              "text": "Okay, landmarks first. Then we can see what each projection calls for."
            }
          ]
        }
      },
      "step:rtg-2026:m08:aula-04:conceito": {
        "kind": "presentation",
        "title": "Landmarks for positioning the head",
        "body": "The adult skull has 22 bones, 8 in the cranial vault and 14 in the face. Of these, only the mandible moves. From front to back, the contour follows the frontal, parietal, and occipital bones. The nasion is a midline depression between the eyes where the frontal and nasal bones meet. The external acoustic meatus, or ear canal opening, is in the temporal bone. In the reference PA projection, the forehead and nose rest against the receptor and the beam exits at the nasion. In the lateral, the midsagittal plane is parallel to the receptor, centering is about 4 cm above the meatus, and the temporomandibular joints are superimposed.",
        "keyPoints": [
          "The nasion lies on the midline between the eyes.",
          "PA: The forehead and nose touch the receptor.",
          "Lateral: The midsagittal plane is parallel to the receptor."
        ]
      },
      "interaction:rtg-2026:m08:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Which plane divides the body into right and left halves and helps you align the head?",
        "help": "Picture a plane through the center of the forehead and nose.",
        "feedback": {
          "correct": "The midsagittal plane runs along the midline and divides the body into right and left halves. Use it to align the head.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which plane divides the body into right and left halves and helps you align the head?",
        "options": {
          "option:rtg-2026:m08:aula-04:i1:a": {
            "label": "Midsagittal plane",
            "explanation": "The midsagittal plane runs along the midline and divides the body into right and left halves. Use it to align the head."
          },
          "option:rtg-2026:m08:aula-04:i1:b": {
            "label": "Coronal or frontal plane",
            "explanation": "The coronal plane divides the front from the back. Think about which plane runs along the midline."
          },
          "option:rtg-2026:m08:aula-04:i1:c": {
            "label": "Transverse or axial plane",
            "explanation": "The transverse plane separates the top from the bottom. Look for the plane that divides right from left."
          },
          "option:rtg-2026:m08:aula-04:i1:d": {
            "label": "An oblique plane through the trunk",
            "explanation": "An oblique plane crosses the body at an angle. It doesn't divide the body into equal right and left halves."
          }
        }
      },
      "interaction:rtg-2026:m08:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each landmark to its location in the head.",
        "help": "Only one of these landmarks is an opening, and only one is a movable bone.",
        "feedback": {
          "correct": "The nasion is on the midline. The ear canal opens in the temporal bone. The mandible forms the lower jaw, and the nasal bones form the bridge of the nose.",
          "incorrect": "Start by separating the landmark on the facial midline from the one on the side of the head."
        },
        "prompt": "Match each landmark to its location in the head.",
        "pairs": {
          "pair:rtg-2026:m08:aula-04:i2:1": {
            "left": "Nasion",
            "right": "At the midline between the eyes"
          },
          "pair:rtg-2026:m08:aula-04:i2:2": {
            "left": "External acoustic meatus",
            "right": "The ear canal opening in the temporal bone"
          },
          "pair:rtg-2026:m08:aula-04:i2:3": {
            "left": "Mandible",
            "right": "The movable facial bone that forms the lower jaw"
          },
          "pair:rtg-2026:m08:aula-04:i2:4": {
            "left": "Nasal bones",
            "right": "Two small bones at the bridge of the nose"
          }
        }
      },
      "interaction:rtg-2026:m08:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the bones along the lateral skull contour in order from front to back.",
        "help": "Start at the face and finish at the back of the head.",
        "feedback": {
          "correct": "The contour runs from the nasal bones to the frontal, parietal, and occipital bones. Follow that path when checking coverage on a lateral skull image.",
          "incorrect": "Start at the nose, move up to the forehead, and end at the back of the head."
        },
        "prompt": "Put the bones along the lateral skull contour in order from front to back.",
        "items": {
          "item:rtg-2026:m08:aula-04:i3:1": "Nasal bones",
          "item:rtg-2026:m08:aula-04:i3:2": "Frontal bone",
          "item:rtg-2026:m08:aula-04:i3:4": "Occipital bone",
          "item:rtg-2026:m08:aula-04:i3:3": "Parietal bones"
        }
      },
      "interaction:rtg-2026:m08:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What does this tell you about the position of the head?",
        "help": "Picture two identical structures on opposite sides of the head as seen straight from the side.",
        "feedback": {
          "correct": "The lateral setup calls for a midsagittal plane parallel to the receptor and superimposed joints. Separation suggests that the head was rotated or tilted.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What does this tell you about the position of the head?",
        "context": "Prof. Lia describes a lateral skull image of a manikin. The temporomandibular joints are separated, with one in front of the other, instead of being superimposed.",
        "options": {
          "option:rtg-2026:m08:aula-04:i4:a": {
            "label": "The forehead and nose weren't touching the receptor",
            "explanation": "Forehead and nose contact is part of the PA setup. Think about where the midsagittal plane should be for a lateral."
          },
          "option:rtg-2026:m08:aula-04:i4:b": {
            "label": "The field cut off the occipital bone",
            "explanation": "Both joints are in the field. The clue is their separation. Check the alignment criterion."
          },
          "option:rtg-2026:m08:aula-04:i4:c": {
            "label": "The midsagittal plane wasn't parallel to the receptor",
            "explanation": "The lateral setup calls for a midsagittal plane parallel to the receptor and superimposed joints. Separation suggests that the head was rotated or tilted."
          },
          "option:rtg-2026:m08:aula-04:i4:d": {
            "label": "The mandible moved during exposure",
            "explanation": "Motion would blur the image. Check how the head position could make the two joints appear separated."
          }
        }
      },
      "interaction:rtg-2026:m08:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: An image description says, \"Forehead and nose against the receptor, beam exiting at the nasion.\" Which projection is it, and where did the beam enter?",
        "help": "Check which part of the head touches the receptor. Where is the receptor relative to the x-ray tube?",
        "feedback": {
          "correct": "Forehead and nose contact and an exit at the nasion describe a PA beam path from back to front.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "An image description says, \"Forehead and nose against the receptor, beam exiting at the nasion.\" Which projection is it, and where did the beam enter?",
        "options": {
          "option:rtg-2026:m08:aula-04:i5:a": {
            "label": "Lateral, entering through one side of the head",
            "explanation": "The side of the head rests against the receptor in a lateral. Compare that with the contact points in the description."
          },
          "option:rtg-2026:m08:aula-04:i5:b": {
            "label": "PA, entering through the back of the head",
            "explanation": "Forehead and nose contact and an exit at the nasion describe a PA beam path from back to front."
          },
          "option:rtg-2026:m08:aula-04:i5:c": {
            "label": "AP, entering through the forehead",
            "explanation": "With an AP projection, the beam enters at the front. Here it exits at the nasion, at the front."
          },
          "option:rtg-2026:m08:aula-04:i5:d": {
            "label": "PA, entering through the nasion",
            "explanation": "PA is right. The beam exits at the nasion in this setup."
          }
        }
      },
      "step:rtg-2026:m08:aula-04:fecho": {
        "kind": "presentation",
        "title": "From landmarks to head position",
        "body": "You can now locate the nasion, external acoustic meatus, mandible, and bones of the skull contour. You can also describe head alignment for PA and lateral skull projections. Report any technical issue to your supervisor.",
        "dialogue": {
          "lines": [
            {
              "text": "Find the landmark on the teaching skull before you work with the equipment. It makes the image easier to describe."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m08:aula-05": {
      "step:rtg-2026:m08:aula-05:abertura": {
        "kind": "presentation",
        "title": "Adapting to the Patient and Setting",
        "body": "Choose safe ways to adapt positioning and communicate when the usual setup doesn't work for the patient.",
        "dialogue": {
          "setting": "Simulated inpatient unit with a bed and portable x-ray unit",
          "lines": [
            {
              "text": "I can't stand today. And it makes me nervous when someone tells me to hold my breath.",
              "name": "Ms. Marta"
            },
            {
              "text": "That's okay, Ms. Marta. We'll take the image with you sitting up in bed. First, let's practice the breathing cue together."
            },
            {
              "text": "When the usual setup won't work, what changes about the image and how we explain it?"
            }
          ]
        }
      },
      "step:rtg-2026:m08:aula-05:conceito": {
        "kind": "presentation",
        "title": "Adapt the setup and keep the criteria",
        "body": "If the patient can't stand, the reference describes an AP chest projection, seated as upright as possible with their back against the receptor. Pillows can help if needed. The heart is farther from the receptor, so the mediastinal shadow is magnified. The heart looks different in size on AP and PA images. Adapt your wording, too. Use plain language, check understanding, practice the breath-hold, and tell the patient when to breathe again. A larger patient may need two images for full abdominal coverage. If a patient says they might be pregnant, pause and tell the team before exposure.",
        "keyPoints": [
          "For a patient who can't stand, the AP chest reference calls for sitting as upright as possible.",
          "AP geometry magnifies the heart shadow.",
          "If the patient may be pregnant, pause and tell the team."
        ]
      },
      "interaction:rtg-2026:m08:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Think back to geometry. What happens to the image of an object moved farther from the receptor if everything else stays the same?",
        "help": "The beam spreads out from the tube. Think of a shadow when you move an object away from a wall.",
        "feedback": {
          "correct": "Moving the object farther from the receptor magnifies it. That's what happens to the heart on an AP chest image.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Think back to geometry. What happens to the image of an object moved farther from the receptor if everything else stays the same?",
        "options": {
          "option:rtg-2026:m08:aula-05:i1:a": {
            "label": "It looks smaller",
            "explanation": "Think again about what happens as an object moves farther from the receptor."
          },
          "option:rtg-2026:m08:aula-05:i1:b": {
            "label": "It looks larger",
            "explanation": "Moving the object farther from the receptor magnifies it. That's what happens to the heart on an AP chest image."
          },
          "option:rtg-2026:m08:aula-05:i1:c": {
            "label": "It looks the same size",
            "explanation": "Distance from the receptor changes image size. Think back to the geometry of the beam."
          },
          "option:rtg-2026:m08:aula-05:i1:d": {
            "label": "It looks upside down",
            "explanation": "Distance from the receptor affects size. The image stays upright."
          }
        }
      },
      "interaction:rtg-2026:m08:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each situation to the adaptation in the reference.",
        "help": "One situation can be addressed through conversation alone.",
        "feedback": {
          "correct": "Each situation has an adaptation in the reference. Tell the team what you observed and what you propose. The team decides how to proceed.",
          "incorrect": "Check which examples are about positioning, field size, or communication."
        },
        "prompt": "Match each situation to the adaptation in the reference.",
        "pairs": {
          "pair:rtg-2026:m08:aula-05:i2:1": {
            "left": "The patient can't stand",
            "right": "AP chest, seated as upright as possible"
          },
          "pair:rtg-2026:m08:aula-05:i2:2": {
            "left": "The patient can't sit up without support",
            "right": "Use pillows for support"
          },
          "pair:rtg-2026:m08:aula-05:i2:3": {
            "left": "Abdomen of a larger patient",
            "right": "Two images to cover the whole abdomen"
          },
          "pair:rtg-2026:m08:aula-05:i2:4": {
            "left": "Breathing instructions make the patient nervous",
            "right": "Practice the instructions first in plain language"
          }
        }
      },
      "interaction:rtg-2026:m08:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the steps for giving breathing instructions in the order taught in this lesson.",
        "help": "Give the patient time to understand the cue before asking them to hold their breath.",
        "feedback": {
          "correct": "Explain and check understanding, then ask the patient to hold their breath for the exposure. Tell them when they can breathe again.",
          "incorrect": "Explain and check understanding before giving the cue. The instruction to breathe again comes last."
        },
        "prompt": "Put the steps for giving breathing instructions in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:m08:aula-05:i3:5": "Tell the patient they can breathe again",
          "item:rtg-2026:m08:aula-05:i3:1": "Explain the exam in plain language",
          "item:rtg-2026:m08:aula-05:i3:4": "Wait for the exposure during the breath-hold",
          "item:rtg-2026:m08:aula-05:i3:2": "Check that the patient understands",
          "item:rtg-2026:m08:aula-05:i3:3": "Ask the patient to breathe in and hold it"
        }
      },
      "interaction:rtg-2026:m08:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What should you do now?",
        "help": "Who needs to know what she said before the exam continues?",
        "feedback": {
          "correct": "The team needs to know about possible pregnancy before exposure. Pause, report what the patient said, and wait for guidance under the facility protocol.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What should you do now?",
        "context": "In the simulation, Ms. Marta is seated in bed for an AP chest exam. Her chart lists her as 34. As Duda adjusts the pillows, Ms. Marta says, \"My period is late. Is that a problem?\" The equipment is already set up, and the unit is busy.",
        "options": {
          "option:rtg-2026:m08:aula-05:i4:a": {
            "label": "Proceed because the chest is far from the abdomen",
            "explanation": "The team assesses that risk. Proceeding would take away their chance to decide."
          },
          "option:rtg-2026:m08:aula-05:i4:b": {
            "label": "Tell her there's no risk and ask her to relax",
            "explanation": "Reassurance here would be a clinical judgment. Who needs to know what she told you?"
          },
          "option:rtg-2026:m08:aula-05:i4:c": {
            "label": "Cancel the exam and send her home",
            "explanation": "The team also makes any decision to cancel. Pause, report what she said, and ask for support."
          },
          "option:rtg-2026:m08:aula-05:i4:d": {
            "label": "Pause and tell the team before any exposure",
            "explanation": "The team needs to know about possible pregnancy before exposure. Pause, report what the patient said, and wait for guidance under the facility protocol."
          }
        }
      },
      "interaction:rtg-2026:m08:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which plan fits what you learned?",
        "help": "Look for two adaptations, one for position and one for communication.",
        "feedback": {
          "correct": "An upright seated position is the reference adaptation when the patient can't stand. Practicing the cue gives you time to check understanding. Share the proposal with the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which plan fits what you learned?",
        "context": "In the simulation, Mr. Jorge uses a hearing aid and a wheelchair and can't stand. The order is for a chest exam. Caio asks you to propose a position and a way to give the cue. The team will make the final decision.",
        "options": {
          "option:rtg-2026:m08:aula-05:i5:a": {
            "label": "Seat him as upright as possible and practice the breathing instructions first",
            "explanation": "An upright seated position is the reference adaptation when the patient can't stand. Practicing the cue gives you time to check understanding. Share the proposal with the team."
          },
          "option:rtg-2026:m08:aula-05:i5:b": {
            "label": "Have two colleagues hold him upright and give the instructions very loudly",
            "explanation": "Standing with support would put him at risk of falling. Speaking louder alone doesn't ensure understanding. Think about the seated adaptation."
          },
          "option:rtg-2026:m08:aula-05:i5:c": {
            "label": "Seat him and skip the breathing instructions to avoid confusion",
            "explanation": "The image calls for a breath-hold after inspiration. Adapt how you explain the cue so he can follow it."
          },
          "option:rtg-2026:m08:aula-05:i5:d": {
            "label": "Position him prone and gesture during exposure",
            "explanation": "The reference describes a seated position. Giving the cue during exposure leaves no time to check understanding."
          }
        }
      },
      "step:rtg-2026:m08:aula-05:fecho": {
        "kind": "presentation",
        "title": "Adapt the plan and keep the patient safe",
        "body": "You can now recognize when the usual setup won't work, explain why an AP chest projection magnifies the heart shadow, and adapt the breathing instructions. If the patient mentions possible pregnancy or you're unsure, pause and tell the team.",
        "dialogue": {
          "lines": [
            {
              "text": "Adapting to the patient is part of the job. Ask first and keep the team informed."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m08:aula-06": {
      "step:rtg-2026:m08:aula-06:abertura": {
        "kind": "presentation",
        "title": "From the Order to Image Review",
        "body": "Follow a new case from the imaging order through image review, checking identity, body region, and technical adequacy.",
        "dialogue": {
          "setting": "Reception and the x-ray room in the lab",
          "lines": [
            {
              "text": "Today we'll go through a whole case. A PA chest order came in for Mr. Jorge. Where do you start?"
            },
            {
              "text": "I was about to call out \"Mr. Jorge?\" and take him in. Then I saw two Jorges on the list."
            },
            {
              "text": "The first check is the patient's identity. Then we verify the order. Let's walk through the whole case."
            }
          ]
        }
      },
      "step:rtg-2026:m08:aula-06:conceito": {
        "kind": "presentation",
        "title": "Four checks from start to finish",
        "body": "Start with the patient. Ask for their full name and date of birth, then compare both with the order and wristband. Have the patient state their information. A yes-or-no question such as \"Are you Mr. Jorge?\" can't verify identity. Next, check that the exam, body region, and side on the order match the person in front of you. Before imaging, confirm the position, side marker, and breathing instructions. Finally, check image coverage, rotation, and inspiration. At any step, pause if something doesn't match. Describe the discrepancy and ask the team for help. Leave the record as it is.",
        "keyPoints": [
          "Check the patient, the order, the setup, and the image.",
          "Have the patient state their full name and date of birth.",
          "If there's a discrepancy, pause, describe it, and ask for help."
        ]
      },
      "interaction:rtg-2026:m08:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Think back to the first unit. How do you verify a patient's identity before the exam?",
        "help": "Let the patient provide the information in their own words.",
        "feedback": {
          "correct": "The patient states both identifiers. Compare them with the order and wristband.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Think back to the first unit. How do you verify a patient's identity before the exam?",
        "options": {
          "option:rtg-2026:m08:aula-06:i1:a": {
            "label": "Call their first name in the waiting room",
            "explanation": "More than one person can have the same name, and someone may respond by mistake. Ask the patient to state two identifiers."
          },
          "option:rtg-2026:m08:aula-06:i1:b": {
            "label": "Check their bed or room number",
            "explanation": "A room or bed number is a location. What information does the patient need to provide?"
          },
          "option:rtg-2026:m08:aula-06:i1:c": {
            "label": "Ask them to state their full name and date of birth",
            "explanation": "The patient states both identifiers. Compare them with the order and wristband."
          },
          "option:rtg-2026:m08:aula-06:i1:d": {
            "label": "Ask \"Are you Mr. Jorge?\" and wait for an answer",
            "explanation": "A yes-or-no question can prompt someone to agree by mistake. Have them state their information instead."
          }
        }
      },
      "interaction:rtg-2026:m08:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the four checks in order.",
        "help": "The first check happens before the patient enters the room.",
        "feedback": {
          "correct": "Patient, order, setup, image. Each check helps catch problems before the next step.",
          "incorrect": "Verify identity before checking the order in detail. Review the image last."
        },
        "prompt": "Put the four checks in order.",
        "items": {
          "item:rtg-2026:m08:aula-06:i2:1": "Patient: Have them state their identifiers",
          "item:rtg-2026:m08:aula-06:i2:4": "Image: Coverage, rotation, and inspiration",
          "item:rtg-2026:m08:aula-06:i2:2": "Order: Exam, body region, and side",
          "item:rtg-2026:m08:aula-06:i2:3": "Setup: Position, side marker, and cue"
        }
      },
      "interaction:rtg-2026:m08:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each situation to the check that should catch it.",
        "help": "One problem can only be seen after the image has been taken.",
        "feedback": {
          "correct": "Each situation belongs to a different check. Knowing when you spotted the problem makes it easier to explain to the team.",
          "incorrect": "For each situation, ask whether it concerns identity, the order, setup, or the finished image."
        },
        "prompt": "Match each situation to the check that should catch it.",
        "pairs": {
          "pair:rtg-2026:m08:aula-06:i3:1": {
            "left": "Two patients share a first name",
            "right": "Patient identity check"
          },
          "pair:rtg-2026:m08:aula-06:i3:2": {
            "left": "The order says chest, but the patient says knee",
            "right": "Order check"
          },
          "pair:rtg-2026:m08:aula-06:i3:3": {
            "left": "The side marker is missing during setup",
            "right": "Setup check"
          },
          "pair:rtg-2026:m08:aula-06:i3:4": {
            "left": "A costophrenic angle is cut off",
            "right": "Image review"
          }
        }
      },
      "interaction:rtg-2026:m08:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What's the safe next step?",
        "help": "One of the two identifiers doesn't match. Who can help resolve this before the exam starts?",
        "feedback": {
          "correct": "A mismatch in either identifier means the exam can't start. Tell the team what you found so they can clarify the identity and the record.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What's the safe next step?",
        "context": "An AP abdomen order comes in for \"Marta Souza,\" born in 1961 according to the simulated chart. The patient gives the same name and a different date of birth. She's in a hurry. A colleague at reception says, \"Probably a typo. Change it in the system and go ahead.\"",
        "options": {
          "option:rtg-2026:m08:aula-06:i4:a": {
            "label": "Change the date in the system and go ahead with the exam",
            "explanation": "Changing the record yourself hides the mismatch and leaves the patient's identity unresolved."
          },
          "option:rtg-2026:m08:aula-06:i4:b": {
            "label": "Pause, describe the discrepancy, and ask for help",
            "explanation": "A mismatch in either identifier means the exam can't start. Tell the team what you found so they can clarify the identity and the record."
          },
          "option:rtg-2026:m08:aula-06:i4:c": {
            "label": "Continue with the exam because the name matches",
            "explanation": "One identifier isn't enough. Two people can share a name and have different birth dates. What should you do about the discrepancy?"
          },
          "option:rtg-2026:m08:aula-06:i4:d": {
            "label": "Ask her to confirm the date listed in the chart",
            "explanation": "Reading out the date turns it into a yes-or-no question. Pause and ask the team to help clarify the discrepancy."
          }
        }
      },
      "interaction:rtg-2026:m08:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: How do you finish reviewing this case?",
        "help": "Check rotation, inspiration, and coverage. Which criterion falls short?",
        "feedback": {
          "correct": "Rotation and inspiration meet the reference criteria. One costophrenic angle is missing. Report the incomplete coverage and the patient's side to your supervisor, who decides how to proceed.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How do you finish reviewing this case?",
        "context": "In the simulation, Mr. Jorge's identity and PA chest order have been verified. The team agreed on setup and side marker. On the simulator image, the clavicles are equally distant from the spine, ten posterior ribs are visible above the diaphragm, and the apices are included. The patient's right costophrenic angle is cut off.",
        "options": {
          "option:rtg-2026:m08:aula-06:i5:a": {
            "label": "Record the image as adequate because there's no rotation",
            "explanation": "The clavicles meet the rotation criterion. Check coverage of the costophrenic angles, too."
          },
          "option:rtg-2026:m08:aula-06:i5:b": {
            "label": "Repeat the image on your own with a larger field",
            "explanation": "Your supervisor decides whether to repeat it. Focus on reporting the technical finding."
          },
          "option:rtg-2026:m08:aula-06:i5:c": {
            "label": "Report insufficient inspiration to your supervisor",
            "explanation": "The reference uses ten posterior ribs above the diaphragm as a mark of full inspiration. Check which other criterion falls short."
          },
          "option:rtg-2026:m08:aula-06:i5:d": {
            "label": "Report incomplete coverage to your supervisor",
            "explanation": "Rotation and inspiration meet the reference criteria. One costophrenic angle is missing. Report the incomplete coverage and the patient's side to your supervisor, who decides how to proceed."
          }
        }
      },
      "step:rtg-2026:m08:aula-06:fecho": {
        "kind": "presentation",
        "title": "The whole case, from start to finish",
        "body": "You can now work through a new case in four checks: patient, order, setup, and image. Use the chest, abdomen, and skull criteria to describe what an image shows. If anything doesn't match, pause, explain what you found, and ask for help.",
        "dialogue": {
          "lines": [
            {
              "text": "You finished the unit by checking before acting. Carry that habit into the next unit."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m08:aula-01:c1": {
      "prompt": "What does the diaphragm do during the deep breath requested for a PA chest image?",
      "options": {
        "option:rtg-2026:m08:aula-01:c1:a": "It relaxes and rises toward the chest",
        "option:rtg-2026:m08:aula-01:c1:b": "It stays still while only the ribs move",
        "option:rtg-2026:m08:aula-01:c1:c": "It contracts and descends toward the abdomen",
        "option:rtg-2026:m08:aula-01:c1:d": "It contracts and rises toward the apices"
      },
      "feedback": {
        "correct": "On inspiration, the diaphragm contracts and descends. The chest gains volume and the lungs expand.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m08:aula-01:c2": {
      "prompt": "Which landmarks mark the upper and lower limits of lung coverage on a PA chest image?",
      "options": {
        "option:rtg-2026:m08:aula-01:c2:a": "From the apices to the costophrenic angles",
        "option:rtg-2026:m08:aula-01:c2:b": "From the clavicles to the mediastinum",
        "option:rtg-2026:m08:aula-01:c2:c": "From the chin to the iliac crests",
        "option:rtg-2026:m08:aula-01:c2:d": "From the scapulae to the middle of the heart"
      },
      "feedback": {
        "correct": "The reference calls for the full lung fields, from the apices at the top to the costophrenic angles at the lower outer corners.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m08:aula-02:c1": {
      "prompt": "Where are the medial ends of the clavicles relative to the spinous processes on a PA chest image without rotation?",
      "options": {
        "option:rtg-2026:m08:aula-02:c1:a": "Overlapping them at the midline",
        "option:rtg-2026:m08:aula-02:c1:b": "Equally distant on either side",
        "option:rtg-2026:m08:aula-02:c1:c": "One much closer to them than the other",
        "option:rtg-2026:m08:aula-02:c1:d": "Above them, outside the lung fields"
      },
      "feedback": {
        "correct": "Without rotation, both medial clavicle ends are the same distance from the spinous processes.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m08:aula-02:c2": {
      "prompt": "A PA chest description reads, \"Clavicles symmetric. Ten posterior ribs above the diaphragm. The patient's left costophrenic angle is cut off.\" Which criterion falls short?",
      "options": {
        "option:rtg-2026:m08:aula-02:c2:a": "Rotation",
        "option:rtg-2026:m08:aula-02:c2:b": "Inspiration",
        "option:rtg-2026:m08:aula-02:c2:c": "Scapular positioning",
        "option:rtg-2026:m08:aula-02:c2:d": "Coverage"
      },
      "feedback": {
        "correct": "A clipped costophrenic angle means incomplete coverage. The description also gives the patient's side.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m08:aula-03:c1": {
      "prompt": "Which abdominal quadrant contains the liver in the reference?",
      "options": {
        "option:rtg-2026:m08:aula-03:c1:a": "Right upper quadrant",
        "option:rtg-2026:m08:aula-03:c1:b": "Left upper quadrant",
        "option:rtg-2026:m08:aula-03:c1:c": "Right lower quadrant",
        "option:rtg-2026:m08:aula-03:c1:d": "Left lower quadrant"
      },
      "feedback": {
        "correct": "The liver lies below the diaphragm in the patient's right upper quadrant.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m08:aula-03:c2": {
      "prompt": "Where is the centering point in the reference AP abdomen projection?",
      "options": {
        "option:rtg-2026:m08:aula-03:c2:a": "At the midline, level with the diaphragm",
        "option:rtg-2026:m08:aula-03:c2:b": "On the patient's right, level with the liver",
        "option:rtg-2026:m08:aula-03:c2:c": "At the midline, level with the iliac crests",
        "option:rtg-2026:m08:aula-03:c2:d": "At the midline, level with the pubis"
      },
      "feedback": {
        "correct": "The reference centers the AP abdomen projection on the midline at the iliac crests.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m08:aula-04:c1": {
      "prompt": "What parts of the head touch the receptor in the reference PA skull projection?",
      "options": {
        "option:rtg-2026:m08:aula-04:c1:a": "The back and top of the head",
        "option:rtg-2026:m08:aula-04:c1:b": "An ear and the temple on the same side",
        "option:rtg-2026:m08:aula-04:c1:c": "The chin and tip of the nose",
        "option:rtg-2026:m08:aula-04:c1:d": "The forehead and nose"
      },
      "feedback": {
        "correct": "The forehead and nose both touch the receptor in the reference PA projection.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m08:aula-04:c2": {
      "prompt": "In the reference lateral skull projection, centering is about 4 cm above which landmark?",
      "options": {
        "option:rtg-2026:m08:aula-04:c2:a": "The nasion",
        "option:rtg-2026:m08:aula-04:c2:b": "The external acoustic meatus",
        "option:rtg-2026:m08:aula-04:c2:c": "The angle of the mandible",
        "option:rtg-2026:m08:aula-04:c2:d": "The outer corner of either eye"
      },
      "feedback": {
        "correct": "The reference centers about 4 cm above the external acoustic meatus for a lateral.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m08:aula-05:c1": {
      "prompt": "Why does the heart shadow look larger on an AP chest image than on a PA?",
      "options": {
        "option:rtg-2026:m08:aula-05:c1:a": "Because the patient breathes in less while seated",
        "option:rtg-2026:m08:aula-05:c1:b": "Because the bedside exam uses a higher-energy beam",
        "option:rtg-2026:m08:aula-05:c1:c": "Because the heart is farther from the receptor",
        "option:rtg-2026:m08:aula-05:c1:d": "Because the scapulae overlap the mediastinum"
      },
      "feedback": {
        "correct": "In AP, the heart is farther from the receptor, so the mediastinal shadow appears magnified.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m08:aula-05:c2": {
      "prompt": "In the simulation, Ms. Marta didn't understand \"breathe in and hold it\" the first time. What do you do before exposure?",
      "options": {
        "option:rtg-2026:m08:aula-05:c2:a": "Rephrase the cue and check understanding",
        "option:rtg-2026:m08:aula-05:c2:b": "Repeat the same cue more loudly",
        "option:rtg-2026:m08:aula-05:c2:c": "Skip the cue and proceed with the exam",
        "option:rtg-2026:m08:aula-05:c2:d": "Ask the companion to hold the patient's chest"
      },
      "feedback": {
        "correct": "Use plain language and check understanding before giving the cue, so she can hold her breath at full inspiration.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m08:aula-06:c1": {
      "prompt": "When checking the imaging order, what needs to match the person in front of you?",
      "options": {
        "option:rtg-2026:m08:aula-06:c1:a": "Coverage, rotation, and inspiration",
        "option:rtg-2026:m08:aula-06:c1:b": "Exam, body region, and side",
        "option:rtg-2026:m08:aula-06:c1:c": "Mother's name and address",
        "option:rtg-2026:m08:aula-06:c1:d": "Weight, height, and age"
      },
      "feedback": {
        "correct": "Verify that the ordered exam, body region, and side match the person in front of you.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m08:aula-06:c2": {
      "prompt": "While reviewing an AP abdomen image in the simulator, you notice the diaphragm is missing. What's your next step as a student?",
      "options": {
        "option:rtg-2026:m08:aula-06:c2:a": "Delete the image and repeat it without telling anyone",
        "option:rtg-2026:m08:aula-06:c2:b": "Release the image because it includes the entire pubis",
        "option:rtg-2026:m08:aula-06:c2:c": "Note on the order that the exam was normal",
        "option:rtg-2026:m08:aula-06:c2:d": "Tell your supervisor which boundary is missing"
      },
      "feedback": {
        "correct": "Report that the diaphragm was cut off. Your supervisor decides how to proceed.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m08:aula-01": {
      "hook": "Finish the sentence. For a PA chest projection, rolling the shoulders forward clears the lung fields of the...",
      "guided": {
        "prompt": "Which structures clear the lung fields when the shoulders roll forward for a PA chest projection?",
        "options": {
          "option:rtg-2026:m08:aula-01:rg:a": "The clavicles",
          "option:rtg-2026:m08:aula-01:rg:b": "The ribs",
          "option:rtg-2026:m08:aula-01:rg:c": "The vertebrae",
          "option:rtg-2026:m08:aula-01:rg:d": "The scapulae"
        },
        "feedback": {
          "correct": "Rolling the shoulders forward moves the scapulae out of the lung fields.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Ms. Marta asks why she has to hold her breath for the simulated chest exam. Which explanation fits what you learned?",
        "options": {
          "option:rtg-2026:m08:aula-01:rt:a": "Holding your breath reduces the amount of radiation the exam needs",
          "option:rtg-2026:m08:aula-01:rt:b": "Holding your breath keeps your lungs expanded and still",
          "option:rtg-2026:m08:aula-01:rt:c": "Holding your breath moves your heart farther from the receptor",
          "option:rtg-2026:m08:aula-01:rt:d": "Holding your breath moves your shoulder blades out of the field"
        },
        "feedback": {
          "correct": "After a deep breath, holding it keeps the lungs expanded and limits motion blur.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m08:aula-02": {
      "hook": "Finish the sentence. To check rotation on a PA chest image, compare the distance from each clavicle to the...",
      "guided": {
        "prompt": "Which landmark do you use to compare clavicle distances when checking PA chest rotation?",
        "options": {
          "option:rtg-2026:m08:aula-02:rg:a": "The spinous processes at the spinal midline",
          "option:rtg-2026:m08:aula-02:rg:b": "The costophrenic angles at the base of the lungs",
          "option:rtg-2026:m08:aula-02:rg:c": "The scapulae at the sides of the chest",
          "option:rtg-2026:m08:aula-02:rg:d": "The diaphragm below the lungs"
        },
        "feedback": {
          "correct": "The reference compares the distance from each clavicle to the spinous processes along the spine.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Duda describes a PA chest image of a manikin in which both arms overlap the lateral chest walls. Which reference criterion does that description fail?",
        "options": {
          "option:rtg-2026:m08:aula-02:rt:a": "Rotation, checked with the clavicles",
          "option:rtg-2026:m08:aula-02:rt:b": "Inspiration, checked with the ribs",
          "option:rtg-2026:m08:aula-02:rt:c": "Coverage, including fields clear of overlap",
          "option:rtg-2026:m08:aula-02:rt:d": "Breath-hold during exposure"
        },
        "feedback": {
          "correct": "The reference calls for lung fields free of arm overlap at the lateral chest walls.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m08:aula-03": {
      "hook": "Finish the sentence. The lines that form the four abdominal quadrants cross at the...",
      "guided": {
        "prompt": "Where do the two lines dividing the abdomen into four quadrants meet?",
        "options": {
          "option:rtg-2026:m08:aula-03:rg:a": "At the diaphragm",
          "option:rtg-2026:m08:aula-03:rg:b": "At the navel",
          "option:rtg-2026:m08:aula-03:rg:c": "At the pubis",
          "option:rtg-2026:m08:aula-03:rg:d": "At the sternum"
        },
        "feedback": {
          "correct": "A horizontal and a vertical line cross at the navel to form the four quadrants.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In the simulation, Mr. Jorge points above his navel on the side of his left hand. Which quadrant is he showing you?",
        "options": {
          "option:rtg-2026:m08:aula-03:rt:a": "Right upper quadrant",
          "option:rtg-2026:m08:aula-03:rt:b": "Left lower quadrant",
          "option:rtg-2026:m08:aula-03:rt:c": "Right lower quadrant",
          "option:rtg-2026:m08:aula-03:rt:d": "Left upper quadrant"
        },
        "feedback": {
          "correct": "Above the navel on the patient's left is the left upper quadrant.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m08:aula-04": {
      "hook": "Finish the sentence. In a lateral skull projection, the midsagittal plane is ... to the receptor.",
      "guided": {
        "prompt": "How is the midsagittal plane aligned with the receptor for a lateral skull projection?",
        "options": {
          "option:rtg-2026:m08:aula-04:rg:a": "Perpendicular to the receptor",
          "option:rtg-2026:m08:aula-04:rg:b": "At a 45° angle",
          "option:rtg-2026:m08:aula-04:rg:c": "Parallel to the receptor",
          "option:rtg-2026:m08:aula-04:rg:d": "Resting against the receptor"
        },
        "feedback": {
          "correct": "The midsagittal plane is parallel to the receptor in the lateral setup.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In the simulation, Mr. Jorge asks which bone contains the ear opening you used as a landmark. What do you tell him?",
        "options": {
          "option:rtg-2026:m08:aula-04:rt:a": "The temporal bone",
          "option:rtg-2026:m08:aula-04:rt:b": "The frontal bone",
          "option:rtg-2026:m08:aula-04:rt:c": "The occipital bone",
          "option:rtg-2026:m08:aula-04:rt:d": "The mandible"
        },
        "feedback": {
          "correct": "The external acoustic meatus, or ear canal opening, is in the temporal bone on the side of the skull.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m08:aula-05": {
      "hook": "Finish the sentence. If the patient can't stand, the reference AP chest position is seated as ... as possible.",
      "guided": {
        "prompt": "How is the simulated patient positioned for an AP chest projection when they can't stand?",
        "options": {
          "option:rtg-2026:m08:aula-05:rg:a": "Lying on their side with arms raised",
          "option:rtg-2026:m08:aula-05:rg:b": "Sitting as upright as possible",
          "option:rtg-2026:m08:aula-05:rg:c": "Standing with their chest against the receptor",
          "option:rtg-2026:m08:aula-05:rg:d": "Lying prone on the receptor"
        },
        "feedback": {
          "correct": "In the reference, the patient sits as upright as possible with their back against the receptor.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "An AP abdomen simulation with a larger patient can't show the diaphragm through the pubis in one image. What adaptation does the reference describe?",
        "options": {
          "option:rtg-2026:m08:aula-05:rt:a": "Increase the distance until the field fits",
          "option:rtg-2026:m08:aula-05:rt:b": "Accept the image with the lower portion missing",
          "option:rtg-2026:m08:aula-05:rt:c": "Take two images to cover the whole abdomen",
          "option:rtg-2026:m08:aula-05:rt:d": "Switch from an abdomen exam to an AP chest exam"
        },
        "feedback": {
          "correct": "The reference describes two images to cover the whole abdomen for a larger patient. Confirm the plan with the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m08:aula-06": {
      "hook": "Finish the sentence. If something doesn't match, pause, describe the discrepancy, and...",
      "guided": {
        "prompt": "When you spot a discrepancy between the order and what you see, what comes after pausing and describing it?",
        "options": {
          "option:rtg-2026:m08:aula-06:rg:a": "Ask the team for help",
          "option:rtg-2026:m08:aula-06:rg:b": "Correct the record",
          "option:rtg-2026:m08:aula-06:rg:c": "Go ahead with the exam",
          "option:rtg-2026:m08:aula-06:rg:d": "Dismiss the patient"
        },
        "feedback": {
          "correct": "Pause, describe the discrepancy, and ask the team for help.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In the lab, the simulated order calls for a lateral skull projection. A classmate positions the manikin with its forehead and nose against the receptor. When should you catch this, and what do you do?",
        "options": {
          "option:rtg-2026:m08:aula-06:rt:a": "At image review, after exposure, then repeat it",
          "option:rtg-2026:m08:aula-06:rt:b": "At the identity check, then ask for another ID",
          "option:rtg-2026:m08:aula-06:rt:c": "At the setup check, then pause before exposure",
          "option:rtg-2026:m08:aula-06:rt:d": "At the order check, then change the order to PA"
        },
        "feedback": {
          "correct": "Forehead and nose against the receptor describe PA positioning. Catch the mismatch at setup and report it before exposure.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
