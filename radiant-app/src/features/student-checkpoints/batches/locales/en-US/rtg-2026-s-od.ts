// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_S_OD_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:s-od",
  "unitId": "unit:rtg-2026:s-od",
  "contentVersion": "rtg-2026-s-od-v1",
  "locale": "en-US",
  "materialSha256": "7cfbeb6214248f87c682c1182cf824e1216d38f1dd50195e1b222f633d37e49a",
  "presentation": {
    "title": "Dental Radiography",
    "description": "Teeth and arches, equipment, intraoral radiography, panoramic imaging, cone-beam CT, and radiation protection within the scope of a trainee.",
    "unitTitle": "Dental Radiography",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Dental Radiography."
    }
  },
  "activities": {
    "activity:rtg-2026:s-od:aula-01": {
      "step:rtg-2026:s-od:aula-01:abertura": {
        "kind": "presentation",
        "title": "Teeth and Arches on the Image",
        "body": "Today you'll learn to name the tooth groups and supporting structures in an image description.",
        "dialogue": {
          "setting": "Simulated dental radiography room",
          "lines": [
            {
              "text": "I asked to see a dental radiograph and all I saw were light and dark patches. Where do I start?"
            },
            {
              "text": "With vocabulary. Without the names, you can't describe anything."
            },
            {
              "text": "And describing is what we do. Say what's there, without making up a story."
            }
          ]
        }
      },
      "step:rtg-2026:s-od:aula-01:conceito": {
        "kind": "presentation",
        "title": "Names That Organize a Description",
        "body": "Each tooth has a crown and a root. The tip of the root is the apex, and the bone around the root supports the tooth. The upper arch belongs to the maxilla; the lower arch, to the mandible. The incisors are in front; the canines sit at the corners of the mouth. Behind the canines come the premolars and, at the back of the mouth, the molars. On the image, we describe what appears: which group, which arch, which side of the patient. Saying what it means for the person's health isn't the role of whoever operates the equipment.",
        "keyPoints": [
          "The apex is the tip of the root; the bone around it supports the tooth.",
          "From front to back: incisors, canines, premolars, and molars.",
          "Describe the image using the patient's side, without interpreting."
        ]
      },
      "interaction:rtg-2026:s-od:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the collimation lesson (M06.04), you saw what collimation does. Which option describes this adjustment?",
        "help": "To collimate is to limit. Limit what?",
        "feedback": {
          "correct": "Yes: collimation limits the beam to the region of interest, and the dose follows.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the collimation lesson (M06.04), you saw what collimation does. Which option describes this adjustment?",
        "options": {
          "option:rtg-2026:s-od:aula-01:i1:a": {
            "label": "Restrict the beam to the area of interest.",
            "explanation": "Yes: collimation limits the beam to the region of interest, and the dose follows."
          },
          "option:rtg-2026:s-od:aula-01:i1:b": {
            "label": "Enlarge the beam to cover the whole face.",
            "explanation": "That's the opposite of collimation. Go back to what the adjustment does to the irradiated area."
          },
          "option:rtg-2026:s-od:aula-01:i1:c": {
            "label": "Swap the receptor for a slower one.",
            "explanation": "The receptor is a different part of the system. Collimation works on the beam."
          },
          "option:rtg-2026:s-od:aula-01:i1:d": {
            "label": "Ask the patient to hold still.",
            "explanation": "Holding still helps sharpness, but it isn't collimation. Think about the size of the beam."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each structure to its description.",
        "help": "Two of the structures are bones. Which one is on top?",
        "feedback": {
          "correct": "You matched each name to its place, from the root to the arches.",
          "incorrect": "Check again: work from the bottom up, from the tip of the root to the bones of both arches."
        },
        "prompt": "Match each structure to its description.",
        "pairs": {
          "pair:rtg-2026:s-od:aula-01:i2:1": {
            "left": "Apex",
            "right": "Tip of the tooth root"
          },
          "pair:rtg-2026:s-od:aula-01:i2:2": {
            "left": "Root",
            "right": "Part of the tooth that sits inside the bone"
          },
          "pair:rtg-2026:s-od:aula-01:i2:3": {
            "left": "Mandible",
            "right": "Bone of the lower arch"
          },
          "pair:rtg-2026:s-od:aula-01:i2:4": {
            "left": "Maxilla",
            "right": "Bone of the upper arch"
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the sentence with words from the bank.",
        "help": "Where does the root end? And which bone is on the bottom?",
        "feedback": {
          "correct": "The apex is the tip of the root, and the mandible is the lower bone.",
          "incorrect": "Reread the concept: one word names the tip of the root and the other names the bone of the lower arch. The maxilla is the upper one."
        },
        "prompt": "Complete the sentence with words from the bank.",
        "segments": [
          "The tip of the root is called the ",
          ", and the bone of the lower arch is the ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:s-od:aula-01:i3:4": "maxilla",
          "token:rtg-2026:s-od:aula-01:i3:6": "ligament",
          "token:rtg-2026:s-od:aula-01:i3:3": "pulp",
          "token:rtg-2026:s-od:aula-01:i3:2": "mandible",
          "token:rtg-2026:s-od:aula-01:i3:1": "apex",
          "token:rtg-2026:s-od:aula-01:i3:5": "crown"
        }
      },
      "interaction:rtg-2026:s-od:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A mock description mentions the teeth behind the canines on the patient's right side. Which groups are included?",
        "help": "Think about the order of the groups, from the front to the back of the mouth.",
        "feedback": {
          "correct": "Yes: behind the canines come the premolars and, at the back, the molars.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A mock description mentions the teeth behind the canines on the patient's right side. Which groups are included?",
        "options": {
          "option:rtg-2026:s-od:aula-01:i4:a": {
            "label": "Only the incisors.",
            "explanation": "The incisors are in front, before the canines. Go back to the order of the groups."
          },
          "option:rtg-2026:s-od:aula-01:i4:b": {
            "label": "Premolars and molars.",
            "explanation": "Yes: behind the canines come the premolars and, at the back, the molars."
          },
          "option:rtg-2026:s-od:aula-01:i4:c": {
            "label": "Incisors and premolars.",
            "explanation": "The premolars are behind the canines, but the incisors are in front. Check again."
          },
          "option:rtg-2026:s-od:aula-01:i4:d": {
            "label": "Only the apices of the teeth.",
            "explanation": "The apex is part of a tooth, not a group of teeth. Look for the groups."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: On a mock image, there's a dark area next to the apex of a lower molar on the patient's left side. Which statement only describes?",
        "help": "Describing means saying where and how something appears, not why.",
        "feedback": {
          "correct": "You described location and appearance without drawing any conclusion.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "On a mock image, there's a dark area next to the apex of a lower molar on the patient's left side. Which statement only describes?",
        "context": "In the simulation, Lia shows a mock image and asks you to describe it out loud to practice the vocabulary.",
        "options": {
          "option:rtg-2026:s-od:aula-01:i5:a": {
            "label": "The lower molar on the patient's left side has an infection.",
            "explanation": "That's a diagnosis, and it isn't your call. Describe what you see."
          },
          "option:rtg-2026:s-od:aula-01:i5:b": {
            "label": "This tooth needs a root canal right now.",
            "explanation": "Recommending treatment isn't the operator's role. Go back to describing location and appearance."
          },
          "option:rtg-2026:s-od:aula-01:i5:c": {
            "label": "This tooth should be pulled today.",
            "explanation": "Deciding on care isn't your role. Check again what a description includes."
          },
          "option:rtg-2026:s-od:aula-01:i5:d": {
            "label": "Dark area next to the molar apex, patient's left side.",
            "explanation": "You described location and appearance without drawing any conclusion."
          }
        }
      },
      "step:rtg-2026:s-od:aula-01:fecho": {
        "kind": "presentation",
        "title": "Describe with the Right Names",
        "body": "Now you can name the apex, root, mandible, and maxilla, put the tooth groups in order from front to back, and describe without interpreting. Interpreting the image belongs to whoever holds that responsibility.",
        "dialogue": {
          "lines": [
            {
              "text": "The right name, the patient's side, and no conclusions. That's already a good description."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-od:aula-02": {
      "step:rtg-2026:s-od:aula-02:abertura": {
        "kind": "presentation",
        "title": "Dental Imaging Equipment",
        "body": "Today you'll learn to tell the intraoral, panoramic, and cone-beam units apart by what each one produces.",
        "dialogue": {
          "setting": "Simulated dental radiography room",
          "lines": [
            {
              "text": "There are three units here, and they're all for dentistry. Why don't they always use the same one?"
            },
            {
              "text": "Because each one gives a different image. Careful: the facility orders the exam, not us."
            },
            {
              "text": "So let's sort out what each unit produces."
            }
          ]
        }
      },
      "step:rtg-2026:s-od:aula-02:conceito": {
        "kind": "presentation",
        "title": "Three Units, Three Images",
        "body": "The intraoral unit uses a receptor inside the mouth and shows a few teeth in detail. The panoramic unit is extraoral: it rotates around the head and records the teeth and jaws in a flat image. Cone-beam CT (CBCT) produces a three-dimensional image of the mandible and facial structures, used in oral surgery, orthodontics, and endodontics. Which unit to use for each patient is the facility's decision, not the student's.",
        "keyPoints": [
          "Intraoral: a few teeth, in detail.",
          "Panoramic: teeth and jaws in a flat image.",
          "Cone-beam: a three-dimensional image."
        ]
      },
      "interaction:rtg-2026:s-od:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the geometry lesson (M06.01), you saw the parts of the system. Which part receives the radiation that passes through the patient and forms the image?",
        "help": "Think about what sits on the opposite side from the beam.",
        "feedback": {
          "correct": "Yes: the receptor records the radiation that passed through the patient.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the geometry lesson (M06.01), you saw the parts of the system. Which part receives the radiation that passes through the patient and forms the image?",
        "options": {
          "option:rtg-2026:s-od:aula-02:i1:a": {
            "label": "The image receptor.",
            "explanation": "Yes: the receptor records the radiation that passed through the patient."
          },
          "option:rtg-2026:s-od:aula-02:i1:b": {
            "label": "The collimator.",
            "explanation": "The collimator limits the beam before it reaches the patient. The receptor is on the other side."
          },
          "option:rtg-2026:s-od:aula-02:i1:c": {
            "label": "The unit's tube head.",
            "explanation": "The tube head produces and emits the beam. It doesn't record the image."
          },
          "option:rtg-2026:s-od:aula-02:i1:d": {
            "label": "The protective apron.",
            "explanation": "The apron is protection, not image capture. Go back to the parts of the system."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each feature into the unit it describes.",
        "help": "Which unit delivers a volume rather than a flat image?",
        "feedback": {
          "correct": "Each feature ended up with the unit that produces it.",
          "incorrect": "Ask about each item: is the image small and detailed, flat and wide, or three-dimensional?"
        },
        "prompt": "Sort each feature into the unit it describes.",
        "categories": {
          "group:rtg-2026:s-od:aula-02:i2:a": "Intraoral",
          "group:rtg-2026:s-od:aula-02:i2:b": "Panoramic",
          "group:rtg-2026:s-od:aula-02:i2:c": "Cone-beam"
        },
        "items": {
          "item:rtg-2026:s-od:aula-02:i2:2": "Shows a few teeth in detail",
          "item:rtg-2026:s-od:aula-02:i2:5": "Three-dimensional image of the face",
          "item:rtg-2026:s-od:aula-02:i2:1": "Receptor inside the mouth",
          "item:rtg-2026:s-od:aula-02:i2:4": "Rotates around the head, outside the mouth",
          "item:rtg-2026:s-od:aula-02:i2:6": "Delivers a volume rather than a flat image",
          "item:rtg-2026:s-od:aula-02:i2:3": "Flat image of the teeth and jaws together"
        }
      },
      "interaction:rtg-2026:s-od:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A mock order calls for a three-dimensional image of the mandible and face. Which unit produces this kind of image?",
        "help": "Look for the word three-dimensional.",
        "feedback": {
          "correct": "Yes: it's the unit that produces a three-dimensional image.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A mock order calls for a three-dimensional image of the mandible and face. Which unit produces this kind of image?",
        "options": {
          "option:rtg-2026:s-od:aula-02:i3:a": {
            "label": "The intraoral unit.",
            "explanation": "The intraoral unit shows a few teeth in a flat image. Check again what each one produces."
          },
          "option:rtg-2026:s-od:aula-02:i3:b": {
            "label": "The panoramic unit.",
            "explanation": "The panoramic unit makes a wide, flat image. Look for the unit that delivers a volume."
          },
          "option:rtg-2026:s-od:aula-02:i3:c": {
            "label": "Cone-beam CT.",
            "explanation": "Yes: it's the unit that produces a three-dimensional image."
          },
          "option:rtg-2026:s-od:aula-02:i3:d": {
            "label": "No dental unit does.",
            "explanation": "Cone-beam CT exists precisely for this. Go back to the concept."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: In the simulation, Mr. Jorge asks, \"Why don't they just do the CT scan for everything?\" Which answer is the most appropriate for you to give?",
        "help": "You explain the unit; someone else orders the exam.",
        "feedback": {
          "correct": "You informed without deciding: the dentist and the facility choose the exam.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the simulation, Mr. Jorge asks, \"Why don't they just do the CT scan for everything?\" Which answer is the most appropriate for you to give?",
        "context": "Mr. Jorge, a simulated patient, sees the three units and wonders how they differ.",
        "options": {
          "option:rtg-2026:s-od:aula-02:i4:a": {
            "label": "Say that CT is always the best option.",
            "explanation": "That isn't true, and the choice isn't yours. Go back to what each unit produces."
          },
          "option:rtg-2026:s-od:aula-02:i4:b": {
            "label": "Explain what each one does and who orders it.",
            "explanation": "You informed without deciding: the dentist and the facility choose the exam."
          },
          "option:rtg-2026:s-od:aula-02:i4:c": {
            "label": "Promise him he'll have the CT scan tomorrow.",
            "explanation": "You don't choose the exam. The dentist orders it, through the facility."
          },
          "option:rtg-2026:s-od:aula-02:i4:d": {
            "label": "Say you don't know and change the subject.",
            "explanation": "Avoiding the question doesn't help. You can explain what each unit produces."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Which statement about the panoramic unit is accurate?",
        "help": "It rotates around the head.",
        "feedback": {
          "correct": "Yes: the panoramic unit stays outside the mouth and shows both arches in a flat image.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which statement about the panoramic unit is accurate?",
        "options": {
          "option:rtg-2026:s-od:aula-02:i5:a": {
            "label": "It's intraoral and uses a receptor inside the patient's mouth.",
            "explanation": "The intraoral unit is the one that uses a receptor inside the mouth. Go back to the difference."
          },
          "option:rtg-2026:s-od:aula-02:i5:b": {
            "label": "It produces a three-dimensional image of the face.",
            "explanation": "That's cone-beam CT. Check again."
          },
          "option:rtg-2026:s-od:aula-02:i5:c": {
            "label": "It shows a single tooth, in more detail and as a volume.",
            "explanation": "A volume comes from cone-beam CT, and a few teeth in detail comes from the intraoral unit. The panoramic image is wide and flat."
          },
          "option:rtg-2026:s-od:aula-02:i5:d": {
            "label": "It's extraoral and records the arches in a flat image.",
            "explanation": "Yes: the panoramic unit stays outside the mouth and shows both arches in a flat image."
          }
        }
      },
      "step:rtg-2026:s-od:aula-02:fecho": {
        "kind": "presentation",
        "title": "What Each Unit Produces",
        "body": "You can now tell the intraoral, panoramic, and cone-beam units apart by what each one delivers, and you know the choice of unit belongs to the facility.",
        "dialogue": {
          "lines": [
            {
              "text": "If you know what each unit delivers, you can explain it better to the patient. And you leave the decision to the people responsible for it."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-od:aula-03": {
      "step:rtg-2026:s-od:aula-03:abertura": {
        "kind": "presentation",
        "title": "Intraoral Radiography",
        "body": "Today you'll learn to tell periapical, bitewing, and occlusal radiographs apart by purpose and region.",
        "dialogue": {
          "setting": "Simulated dental radiography room",
          "lines": [
            {
              "text": "The order says \"bitewing.\" Is that the same as periapical?"
            },
            {
              "text": "Same unit, different types. What does each one show?"
            },
            {
              "text": "Let's sort them by purpose and region."
            }
          ]
        }
      },
      "step:rtg-2026:s-od:aula-03:conceito": {
        "kind": "presentation",
        "title": "Three Types, Three Purposes",
        "body": "In dentistry, the bitewing radiograph shows the surfaces between neighboring teeth, the sides that touch. It's usually taken on the back teeth. The periapical radiograph shows the tooth with the tip of the root and the surrounding bone. The occlusal radiograph covers an area of the arch and can be used, for example, to locate the position of a tooth. Which type to take for each patient is the decision of the dentist and the facility. You don't swap one type for another.",
        "keyPoints": [
          "Bitewing: surfaces between neighboring teeth.",
          "Periapical: root and surrounding bone.",
          "Occlusal: locate the position of a tooth."
        ]
      },
      "interaction:rtg-2026:s-od:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the protection lesson (M04.05), you saw the idea of keeping exposure as low as reasonably achievable. Which action fits that idea?",
        "help": "The idea is to cut what isn't necessary.",
        "feedback": {
          "correct": "Yes: no extra images on your own initiative.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the protection lesson (M04.05), you saw the idea of keeping exposure as low as reasonably achievable. Which action fits that idea?",
        "options": {
          "option:rtg-2026:s-od:aula-03:i1:a": {
            "label": "Take only the images on the order.",
            "explanation": "Yes: no extra images on your own initiative."
          },
          "option:rtg-2026:s-od:aula-03:i1:b": {
            "label": "Take one more image, just to be safe.",
            "explanation": "An extra image increases exposure without an order. Go back to the idea from the lesson."
          },
          "option:rtg-2026:s-od:aula-03:i1:c": {
            "label": "Repeat the image until it looks nice.",
            "explanation": "Repeating on your own increases the dose. Check the facility's protocol."
          },
          "option:rtg-2026:s-od:aula-03:i1:d": {
            "label": "Enlarge the beam so nothing is missed.",
            "explanation": "A larger beam exposes more tissue than needed. Think about limiting."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each type of radiograph to its purpose.",
        "help": "One of them is about surfaces that touch.",
        "feedback": {
          "correct": "You matched each type to the purpose it serves.",
          "incorrect": "Reread the three purposes in the concept. The panoramic radiograph came up in the previous lesson, along with what it usually shows."
        },
        "prompt": "Match each type of radiograph to its purpose.",
        "pairs": {
          "pair:rtg-2026:s-od:aula-03:i2:1": {
            "left": "Bitewing",
            "right": "Show the surfaces between neighboring teeth"
          },
          "pair:rtg-2026:s-od:aula-03:i2:2": {
            "left": "Periapical",
            "right": "Show the tip of the root and the surrounding bone"
          },
          "pair:rtg-2026:s-od:aula-03:i2:3": {
            "left": "Occlusal",
            "right": "Locate the position of a tooth"
          },
          "pair:rtg-2026:s-od:aula-03:i2:4": {
            "left": "Panoramic",
            "right": "Show the teeth and jaws in a flat image"
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: The mock order asks for an image of the surfaces between two neighboring back teeth. Which type serves this purpose?",
        "help": "Think of the view used for the touching surfaces of the back teeth.",
        "feedback": {
          "correct": "Yes: it shows the surfaces between neighboring teeth.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "The mock order asks for an image of the surfaces between two neighboring back teeth. Which type serves this purpose?",
        "options": {
          "option:rtg-2026:s-od:aula-03:i3:a": {
            "label": "Periapical.",
            "explanation": "The periapical radiograph shows the tip of the root and the bone. Go back to the purpose of the bitewing."
          },
          "option:rtg-2026:s-od:aula-03:i3:b": {
            "label": "Occlusal.",
            "explanation": "The occlusal radiograph locates the position of a tooth. That isn't the focus here."
          },
          "option:rtg-2026:s-od:aula-03:i3:c": {
            "label": "Bitewing.",
            "explanation": "Yes: it shows the surfaces between neighboring teeth."
          },
          "option:rtg-2026:s-od:aula-03:i3:d": {
            "label": "None of them.",
            "explanation": "One of the three serves this purpose. Reread the concept."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the sentence with words from the bank.",
        "help": "One starts with bite; the other, with peri.",
        "feedback": {
          "correct": "Bitewing for the surfaces between teeth, periapical for the root and bone.",
          "incorrect": "Reread the concept: one word is about sides that touch and the other is about the tip of the root."
        },
        "prompt": "Complete the sentence with words from the bank.",
        "segments": [
          "The ",
          " radiograph shows the surfaces between neighboring teeth, and the ",
          " radiograph shows the tip of the root and the surrounding bone."
        ],
        "tokens": {
          "token:rtg-2026:s-od:aula-03:i4:5": "occlusal",
          "token:rtg-2026:s-od:aula-03:i4:3": "panoramic",
          "token:rtg-2026:s-od:aula-03:i4:1": "bitewing",
          "token:rtg-2026:s-od:aula-03:i4:2": "periapical",
          "token:rtg-2026:s-od:aula-03:i4:4": "tomographic"
        }
      },
      "interaction:rtg-2026:s-od:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: The mock order says bitewing, but the patient points to a root that's bothering her. What do you do?",
        "help": "You don't choose the exam, but you can pass along information.",
        "feedback": {
          "correct": "Yes: you follow the order and take the complaint to the person who decides.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "The mock order says bitewing, but the patient points to a root that's bothering her. What do you do?",
        "context": "In the simulation, Ms. Marta, a fictional patient, arrives with an order for a bitewing radiograph. As she sits down, she says the root of one tooth is bothering her.",
        "options": {
          "option:rtg-2026:s-od:aula-03:i5:a": {
            "label": "I switch to a periapical, since she pointed to the root.",
            "explanation": "Switching the type means choosing the exam. That isn't your role."
          },
          "option:rtg-2026:s-od:aula-03:i5:b": {
            "label": "I do what the order says and take her complaint to the dentist.",
            "explanation": "Yes: you follow the order and take the complaint to the person who decides."
          },
          "option:rtg-2026:s-od:aula-03:i5:c": {
            "label": "I take both, just to be safe.",
            "explanation": "An extra image without an order increases exposure. Go back to the limits of your role."
          },
          "option:rtg-2026:s-od:aula-03:i5:d": {
            "label": "I dismiss the complaint and move on.",
            "explanation": "The complaint is information the team needs to receive. Take it to the dentist."
          }
        }
      },
      "step:rtg-2026:s-od:aula-03:fecho": {
        "kind": "presentation",
        "title": "Each Type Has Its Purpose",
        "body": "Now you can tell bitewing, periapical, and occlusal radiographs apart by purpose, and you know the dentist decides the type of radiograph, not you.",
        "dialogue": {
          "lines": [
            {
              "text": "When the order names the type, you know what to expect from the image. Someone else changes the type."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-od:aula-04": {
      "step:rtg-2026:s-od:aula-04:abertura": {
        "kind": "presentation",
        "title": "Panoramic Imaging: Positioning and Errors",
        "body": "Today you'll learn to link a head positioning error to the effect it causes on the panoramic image.",
        "dialogue": {
          "setting": "Simulated dental radiography room",
          "lines": [
            {
              "text": "The panoramic image came out with a shadow over the upper teeth. Is the unit broken?"
            },
            {
              "text": "Hardly ever. Patient positioning explains a lot."
            },
            {
              "text": "Which positioning error produces that shadow? That's what we're going to learn."
            }
          ]
        }
      },
      "step:rtg-2026:s-od:aula-04:conceito": {
        "kind": "presentation",
        "title": "Positioning and Its Effect on the Image",
        "body": "In panoramic imaging, the position of the head changes the image. Chin raised: the palate casts a shadow over the roots of the upper teeth. Tongue away from the palate: a dark band appears next to the tips of those roots. Head turned to one side: the two sides come out different. Movement during the exposure: blurred areas and steps along the lower border of the mandible. Head in front of the focal trough: blurred, narrow front teeth. If the image comes out like that, you describe it and take it to the team; repeating it is the facility's decision.",
        "keyPoints": [
          "Chin raised: palate shadow over the upper roots.",
          "Tongue away from the palate: dark band at the root tips.",
          "If the image has an error, describe it and take it to the team."
        ]
      },
      "interaction:rtg-2026:s-od:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the motion and sharpness lesson (M06.05), you saw what motion causes. What happens to the image if the patient moves during the exposure?",
        "help": "Think of a photo taken with a shaky hand.",
        "feedback": {
          "correct": "Yes: motion blurs the image.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the motion and sharpness lesson (M06.05), you saw what motion causes. What happens to the image if the patient moves during the exposure?",
        "options": {
          "option:rtg-2026:s-od:aula-04:i1:a": {
            "label": "The image gets lighter, without blurring.",
            "explanation": "Moving doesn't lighten the image. Go back to the effect of motion."
          },
          "option:rtg-2026:s-od:aula-04:i1:b": {
            "label": "The image gets sharper.",
            "explanation": "Sharpness drops when there's motion; it doesn't increase."
          },
          "option:rtg-2026:s-od:aula-04:i1:c": {
            "label": "Nothing changes in the image.",
            "explanation": "Motion during the exposure changes the image. Go back to the lesson."
          },
          "option:rtg-2026:s-od:aula-04:i1:d": {
            "label": "The image comes out blurred.",
            "explanation": "Yes: motion blurs the image."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each positioning error to its effect on the image.",
        "help": "The palate is on top. Which error casts its shadow?",
        "feedback": {
          "correct": "You matched each positioning error to the effect it leaves.",
          "incorrect": "Check again: each error leaves its own mark, one in the shadow, one in the dark band, one in symmetry, and one in sharpness."
        },
        "prompt": "Match each positioning error to its effect on the image.",
        "pairs": {
          "pair:rtg-2026:s-od:aula-04:i2:1": {
            "left": "Chin raised",
            "right": "Palate shadow over the upper roots"
          },
          "pair:rtg-2026:s-od:aula-04:i2:2": {
            "left": "Tongue away from the palate",
            "right": "Dark band at the tips of the upper roots"
          },
          "pair:rtg-2026:s-od:aula-04:i2:3": {
            "left": "Head turned to one side",
            "right": "The two sides come out different"
          },
          "pair:rtg-2026:s-od:aula-04:i2:4": {
            "left": "Movement during exposure",
            "right": "Blurred areas and steps along the mandible border"
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: The mock image shows the palate shadow over the roots of the upper teeth. What do you do?",
        "help": "Describing and notifying isn't the same as deciding.",
        "feedback": {
          "correct": "Yes: you described the finding and took it to the team, which decides what comes next.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "The mock image shows the palate shadow over the roots of the upper teeth. What do you do?",
        "context": "In the simulation, a fictional patient's panoramic image comes up on the screen. Over the roots of the upper teeth there's a light band, like a shadow.",
        "options": {
          "option:rtg-2026:s-od:aula-04:i3:a": {
            "label": "I describe what I see and notify the team.",
            "explanation": "Yes: you described the finding and took it to the team, which decides what comes next."
          },
          "option:rtg-2026:s-od:aula-04:i3:b": {
            "label": "I retake the image myself, right away.",
            "explanation": "Repeating is the facility's decision, and it exposes the patient again. Notify the team."
          },
          "option:rtg-2026:s-od:aula-04:i3:c": {
            "label": "I delete the image and move on.",
            "explanation": "Deleting hides the problem. Describe it and take it to the team."
          },
          "option:rtg-2026:s-od:aula-04:i3:d": {
            "label": "I write the report saying what's in the roots.",
            "explanation": "The report isn't yours to write, and the shadow may be hiding the region."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: On the mock image, the front teeth appear blurred and narrow. Which positioning error is most likely?",
        "help": "Narrow and blurred: was the head in front of or behind the focal trough?",
        "feedback": {
          "correct": "Yes: in that position, the front teeth come out blurred and narrow.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "On the mock image, the front teeth appear blurred and narrow. Which positioning error is most likely?",
        "options": {
          "option:rtg-2026:s-od:aula-04:i4:a": {
            "label": "The head was behind the focal trough.",
            "explanation": "Behind it, the front teeth come out widened, not narrow. Check the direction."
          },
          "option:rtg-2026:s-od:aula-04:i4:b": {
            "label": "The tongue was away from the palate.",
            "explanation": "That leaves a dark band at the root tips, not narrowing."
          },
          "option:rtg-2026:s-od:aula-04:i4:c": {
            "label": "The head was in front of the focal trough.",
            "explanation": "Yes: in that position, the front teeth come out blurred and narrow."
          },
          "option:rtg-2026:s-od:aula-04:i4:d": {
            "label": "The chin was raised.",
            "explanation": "A raised chin leaves the palate shadow, not narrowing."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Decide whether each statement about errors on the mock panoramic image is true or false.",
        "help": "Which error makes a tooth narrow, and which makes it wide?",
        "feedback": {
          "correct": "You sorted out the effects and remembered that repeating isn't your decision.",
          "incorrect": "Reread the concept: each error has its own effect, and the decision to repeat belongs to the facility."
        },
        "prompt": "Decide whether each statement about errors on the mock panoramic image is true or false.",
        "statements": {
          "statement:rtg-2026:s-od:aula-04:i5:1": {
            "text": "The palate shadow over the upper roots can come from a raised chin.",
            "explanation": "True: with the chin raised, the palate appears over the upper roots."
          },
          "statement:rtg-2026:s-od:aula-04:i5:2": {
            "text": "A dark band at the upper root tips can come from a tongue away from the palate.",
            "explanation": "True: the air between the tongue and the palate leaves the dark band."
          },
          "statement:rtg-2026:s-od:aula-04:i5:3": {
            "text": "With the head behind the focal trough, the front teeth come out narrow.",
            "explanation": "False: behind it, the front teeth come out widened. Narrow is the effect of the head being in front."
          },
          "statement:rtg-2026:s-od:aula-04:i5:4": {
            "text": "If the image has an error, you repeat it on your own.",
            "explanation": "False: repeating is the facility's decision, made after review with the team."
          }
        }
      },
      "step:rtg-2026:s-od:aula-04:fecho": {
        "kind": "presentation",
        "title": "From Position to Effect",
        "body": "Now you can link a raised chin, the tongue away from the palate, a turned head, and motion to their effects on the image, and you take the finding to the team instead of deciding alone.",
        "dialogue": {
          "lines": [
            {
              "text": "Position and effect go together. And the decision to repeat stays with the team."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-od:aula-05": {
      "step:rtg-2026:s-od:aula-05:abertura": {
        "kind": "presentation",
        "title": "Cone-Beam CT",
        "body": "Today you'll learn to explain what the field of view changes in dose and in the image.",
        "dialogue": {
          "setting": "Simulated dental radiography room",
          "lines": [
            {
              "text": "The order has a large field of view for just one tooth. Isn't that overkill?"
            },
            {
              "text": "Good question, but the facility sets the protocol. What you need to know is what the field changes."
            },
            {
              "text": "Then let's see what it changes in the dose and in the image."
            }
          ]
        }
      },
      "step:rtg-2026:s-od:aula-05:conceito": {
        "kind": "presentation",
        "title": "Field of View: How Much Fits in the Volume",
        "body": "The field of view (FOV) is the size of the volume that cone-beam CT records. The dose from this exam can range from a few times to dozens of times that of a standard panoramic radiograph, and the ADA identifies CBCT as a major contributor to diagnostic radiation in dentistry. That's why you use the smallest field compatible with the clinical application. Large fields tend to be reserved for areas beyond the teeth and the bone that supports them. The dose ranges of small and large fields overlap: they depend on the unit. The facility sets the field, not the student.",
        "keyPoints": [
          "Smallest field compatible with the clinical application.",
          "The dose from cone-beam CT can be much higher than from a panoramic.",
          "The facility sets the field."
        ]
      },
      "interaction:rtg-2026:s-od:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the CT lesson (M10), you saw what sets CT apart from plain radiography. Which option describes it?",
        "help": "Flat on one side, volume on the other.",
        "feedback": {
          "correct": "Yes: CT delivers a volume rather than a flat image.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the CT lesson (M10), you saw what sets CT apart from plain radiography. Which option describes it?",
        "options": {
          "option:rtg-2026:s-od:aula-05:i1:a": {
            "label": "The image is always two-dimensional.",
            "explanation": "Two dimensions describes plain radiography. CT delivers a volume."
          },
          "option:rtg-2026:s-od:aula-05:i1:b": {
            "label": "The image is three-dimensional.",
            "explanation": "Yes: CT delivers a volume rather than a flat image."
          },
          "option:rtg-2026:s-od:aula-05:i1:c": {
            "label": "It doesn't use ionizing radiation.",
            "explanation": "It does use it. Go back to the basics of CT."
          },
          "option:rtg-2026:s-od:aula-05:i1:d": {
            "label": "It works with no patient in the room.",
            "explanation": "The patient has to be in the room for the image to exist. Check again."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the sentence with words from the bank.",
        "help": "The less volume recorded, the less unnecessary exposure.",
        "feedback": {
          "correct": "The smallest field compatible with the application reduces the dose.",
          "incorrect": "Reread the concept: the field is as small as possible for the application, and the goal is a low dose."
        },
        "prompt": "Complete the sentence with words from the bank.",
        "segments": [
          "In cone-beam CT, you use the ",
          " field compatible with the clinical application to ",
          " the dose."
        ],
        "tokens": {
          "token:rtg-2026:s-od:aula-05:i2:3": "largest",
          "token:rtg-2026:s-od:aula-05:i2:5": "equalize",
          "token:rtg-2026:s-od:aula-05:i2:4": "increase",
          "token:rtg-2026:s-od:aula-05:i2:2": "reduce",
          "token:rtg-2026:s-od:aula-05:i2:1": "smallest"
        }
      },
      "interaction:rtg-2026:s-od:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: Select all the accurate statements about the field of view.",
        "help": "Which statement promises something \"on any unit\"?",
        "feedback": {
          "correct": "You selected what's accurate and left out what isn't.",
          "incorrect": "Reread the concept: the smallest compatible field, overlapping doses, and a CBCT dose higher than a panoramic."
        },
        "prompt": "Select all the accurate statements about the field of view.",
        "options": {
          "option:rtg-2026:s-od:aula-05:i3:a": {
            "label": "Large fields are usually reserved for areas beyond the teeth.",
            "explanation": "Right: large fields tend to be reserved for areas beyond the teeth."
          },
          "option:rtg-2026:s-od:aula-05:i3:b": {
            "label": "The operator enlarges the field whenever in doubt, just to be safe.",
            "explanation": "Enlarging the field because of doubt exposes more tissue. Doubts go to the team."
          },
          "option:rtg-2026:s-od:aula-05:i3:c": {
            "label": "You use the smallest field compatible with the application.",
            "explanation": "Right: smaller field, less unnecessary exposure."
          },
          "option:rtg-2026:s-od:aula-05:i3:d": {
            "label": "The dose from CBCT can be much higher than from a standard panoramic.",
            "explanation": "Right: it can be much higher, which is why the field matters."
          },
          "option:rtg-2026:s-od:aula-05:i3:e": {
            "label": "A small field always gives a lower dose, on any unit.",
            "explanation": "Dose ranges overlap between field sizes. It depends on the unit."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: In the simulation, the order has a large field for just one tooth. You think the field is excessive. What do you do?",
        "help": "Doubts about the protocol come before the exposure.",
        "feedback": {
          "correct": "Yes: you took your doubt to the person who sets the protocol.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the simulation, the order has a large field for just one tooth. You think the field is excessive. What do you do?",
        "context": "In the simulation, the mock cone-beam CT order specifies a large field to evaluate a single tooth.",
        "options": {
          "option:rtg-2026:s-od:aula-05:i4:a": {
            "label": "I reduce the field on my own, right away.",
            "explanation": "Changing the protocol without guidance isn't your role."
          },
          "option:rtg-2026:s-od:aula-05:i4:b": {
            "label": "I enlarge the field, just to be sure of the image.",
            "explanation": "That exposes more tissue than the order calls for. Take your doubt to the supervisor."
          },
          "option:rtg-2026:s-od:aula-05:i4:c": {
            "label": "I run the scan and raise my doubt with the supervisor later.",
            "explanation": "Doubts come before the exposure, because afterward it can't be undone."
          },
          "option:rtg-2026:s-od:aula-05:i4:d": {
            "label": "I describe my doubt to the supervisor and wait.",
            "explanation": "Yes: you took your doubt to the person who sets the protocol."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Ms. Marta asks whether the CT scan gives the same dose as the panoramic. Which answer is appropriate?",
        "help": "Be honest and inform without deciding for the facility.",
        "feedback": {
          "correct": "Yes: accurate information, with no promises beyond the protocol.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Ms. Marta asks whether the CT scan gives the same dose as the panoramic. Which answer is appropriate?",
        "options": {
          "option:rtg-2026:s-od:aula-05:i5:a": {
            "label": "Say it can be much higher and that the facility decides.",
            "explanation": "Yes: accurate information, with no promises beyond the protocol."
          },
          "option:rtg-2026:s-od:aula-05:i5:b": {
            "label": "Say it's exactly the same as the panoramic dose.",
            "explanation": "The dose can be much higher. Go back to the difference."
          },
          "option:rtg-2026:s-od:aula-05:i5:c": {
            "label": "Say CT never harms anyone.",
            "explanation": "No exposure is risk-free. Go back to the concept."
          },
          "option:rtg-2026:s-od:aula-05:i5:d": {
            "label": "Say she gets to choose the CT field herself.",
            "explanation": "The facility sets the field, not the patient."
          }
        }
      },
      "step:rtg-2026:s-od:aula-05:fecho": {
        "kind": "presentation",
        "title": "What the Field Changes",
        "body": "Now you can explain that the field is the size of the volume, that the smallest compatible field reduces exposure, and that the facility sets the protocol.",
        "dialogue": {
          "lines": [
            {
              "text": "The field of view is something you discuss with whoever sets the protocol, not something you adjust on your own."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-od:aula-06": {
      "step:rtg-2026:s-od:aula-06:abertura": {
        "kind": "presentation",
        "title": "Protection in Dental Imaging",
        "body": "Today you'll learn to apply justification, collimation, and barriers, and to follow the facility's protocol for patient shielding.",
        "dialogue": {
          "setting": "Simulated dental radiography room",
          "lines": [
            {
              "text": "I read that one organization recommends an apron and collar, and another no longer does. Who do I believe?"
            },
            {
              "text": "Both exist. In the room, the facility's protocol applies. If you're ever unsure, call me."
            },
            {
              "text": "Let's see what justification requires and where each thing applies."
            }
          ]
        }
      },
      "step:rtg-2026:s-od:aula-06:conceito": {
        "kind": "presentation",
        "title": "Justify, Limit, Protect",
        "body": "Every procedure calls for justification, optimization, and dose limitation. Unjustified exposure shouldn't happen, including exposing a classmate for practice. Guidance on lead aprons and thyroid shields varies: follow the facility's protocol and, if in doubt, call the team. In intraoral imaging, the patient holds the receptor, with a holder when possible; the operator doesn't hold it. To keep a patient still, use an immobilization device; failing that, an instructed, protected, willing adult, never a pregnant person. Avoid a child if someone else can help. This lesson's check: order on file, patient shielding, collimation to the receptor, moving to the facility's exposure position, and exposure with the supervisor present.",
        "keyPoints": [
          "An exposure without justification shouldn't happen, not even for practice.",
          "Patient shielding: follow the facility's protocol.",
          "Helper: an instructed adult volunteer, never a pregnant person."
        ]
      },
      "interaction:rtg-2026:s-od:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the justification lesson (M04.05), you saw a condition for any exposure. What is it?",
        "help": "Think about what has to exist before you expose anyone.",
        "feedback": {
          "correct": "Yes: without a justification, the exposure shouldn't happen.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the justification lesson (M04.05), you saw a condition for any exposure. What is it?",
        "options": {
          "option:rtg-2026:s-od:aula-06:i1:a": {
            "label": "Having a patient available.",
            "explanation": "Having a patient available isn't a justification. Go back to the condition."
          },
          "option:rtg-2026:s-od:aula-06:i1:b": {
            "label": "Having the unit turned on.",
            "explanation": "A unit that's turned on doesn't justify anything. Justification comes first."
          },
          "option:rtg-2026:s-od:aula-06:i1:c": {
            "label": "Having a justification.",
            "explanation": "Yes: without a justification, the exposure shouldn't happen."
          },
          "option:rtg-2026:s-od:aula-06:i1:d": {
            "label": "Having a classmate ask for it.",
            "explanation": "A classmate's request doesn't justify an exposure. Check the condition."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the check in the order taught in this lesson.",
        "help": "The exposure is the last step.",
        "feedback": {
          "correct": "You followed the check: order, shielding, collimation, position, and exposure. This applies to this lesson; each facility sets its own.",
          "incorrect": "Rebuild the sequence: each card depends on the one before it. The exposure comes last, under supervision."
        },
        "prompt": "Put the check in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:s-od:aula-06:i2:1": "Confirm that the exam order is on file",
          "item:rtg-2026:s-od:aula-06:i2:2": "Check patient shielding according to the facility's protocol",
          "item:rtg-2026:s-od:aula-06:i2:4": "Go to the exposure position set by the facility",
          "item:rtg-2026:s-od:aula-06:i2:5": "Expose only with the supervisor present",
          "item:rtg-2026:s-od:aula-06:i2:3": "Check that the beam is collimated to the receptor size"
        }
      },
      "interaction:rtg-2026:s-od:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Ms. Marta asks, \"At the other office they used a shield on my neck. Aren't you going to use one here?\" Which answer is the most appropriate?",
        "help": "The answer points to the protocol.",
        "feedback": {
          "correct": "Yes: guidance varies, and you follow the facility's protocol.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Ms. Marta asks, \"At the other office they used a shield on my neck. Aren't you going to use one here?\" Which answer is the most appropriate?",
        "context": "In the simulation, Ms. Marta, a fictional patient, compares this facility with another one she went to before.",
        "options": {
          "option:rtg-2026:s-od:aula-06:i3:a": {
            "label": "Say the shield is always required, everywhere you go.",
            "explanation": "You'd be stating a rule on your own. Go back to the lesson: what applies here is the facility's protocol."
          },
          "option:rtg-2026:s-od:aula-06:i3:b": {
            "label": "Say the facility follows a protocol and call the supervisor.",
            "explanation": "Yes: guidance varies, and you follow the facility's protocol."
          },
          "option:rtg-2026:s-od:aula-06:i3:c": {
            "label": "Say the shield is never needed, anywhere.",
            "explanation": "That would also be a rule coming from you. The answer points to the facility's protocol."
          },
          "option:rtg-2026:s-od:aula-06:i3:d": {
            "label": "Ask her to decide whether to use it.",
            "explanation": "The decision isn't the patient's or yours. Follow the facility's protocol."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: In the simulation, a child's pregnant mother offers to hold her son during the radiograph. What do you do?",
        "help": "Think about who shouldn't help hold the patient still.",
        "feedback": {
          "correct": "Yes: a pregnant person doesn't take on this role, and the team works out how to proceed.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the simulation, a child's pregnant mother offers to hold her son during the radiograph. What do you do?",
        "context": "In the simulation, a fictional child patient needs help to stay still. The mother, who says she's pregnant, wants to hold the child.",
        "options": {
          "option:rtg-2026:s-od:aula-06:i4:a": {
            "label": "I let her, because she offered to help herself.",
            "explanation": "Her offer doesn't change the precaution: a pregnant person doesn't take on this role."
          },
          "option:rtg-2026:s-od:aula-06:i4:b": {
            "label": "I let her, as long as she wears a protective apron.",
            "explanation": "The apron doesn't cancel the precaution. A pregnant person doesn't take on this role."
          },
          "option:rtg-2026:s-od:aula-06:i4:c": {
            "label": "I ask the child to hold the receptor alone.",
            "explanation": "That doesn't solve the problem of keeping him still. Call the team."
          },
          "option:rtg-2026:s-od:aula-06:i4:d": {
            "label": "I don't let her hold him, and I call the team.",
            "explanation": "Yes: a pregnant person doesn't take on this role, and the team works out how to proceed."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: Select all the measures that reduce unnecessary exposure.",
        "help": "Which measure limits the beam to the receptor?",
        "feedback": {
          "correct": "You selected what reduces exposure and left out what increases it.",
          "incorrect": "Reread the concept: reducing exposure means limiting the beam, taking only what's ordered, and following the protocol. Practicing on a person and repeating on your own increase exposure."
        },
        "prompt": "Select all the measures that reduce unnecessary exposure.",
        "options": {
          "option:rtg-2026:s-od:aula-06:i5:a": {
            "label": "Collimate the beam to the receptor size, when possible.",
            "explanation": "Right: a limited beam means less tissue exposed."
          },
          "option:rtg-2026:s-od:aula-06:i5:b": {
            "label": "Expose a volunteer classmate to practice the technique.",
            "explanation": "An exposure just for practice has no exam justification. It isn't done."
          },
          "option:rtg-2026:s-od:aula-06:i5:c": {
            "label": "Take only the images on the order, with no extras.",
            "explanation": "Right: an extra image without an order is an unnecessary exposure."
          },
          "option:rtg-2026:s-od:aula-06:i5:d": {
            "label": "Repeat the image on your own, just to be safe.",
            "explanation": "Repeating on your own exposes the patient again without justification. The facility decides."
          },
          "option:rtg-2026:s-od:aula-06:i5:e": {
            "label": "Follow the facility's protocol for patient shielding.",
            "explanation": "Right: guidance varies, and the protocol sets the rule."
          }
        }
      },
      "step:rtg-2026:s-od:aula-06:fecho": {
        "kind": "presentation",
        "title": "Protection by Protocol",
        "body": "Now you check the order, shielding, and collimation before exposing, follow the facility's protocol for patient shielding, and call the team when you're unsure.",
        "dialogue": {
          "lines": [
            {
              "text": "Guidance changes; the protocol stays. And when I'm unsure, I'd rather ask than guess."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-od:aula-07": {
      "step:rtg-2026:s-od:aula-07:abertura": {
        "kind": "presentation",
        "title": "Integrated Case",
        "body": "Today you'll learn to check identification, positioning, and protection during a simulated appointment and call the team when needed.",
        "dialogue": {
          "setting": "Simulated dental radiography room",
          "lines": [
            {
              "text": "Today is a complete simulated appointment. Ms. Marta, a fictional patient, has an order for a periapical radiograph."
            },
            {
              "text": "And what if something odd comes up partway through?"
            },
            {
              "text": "Then you describe it, stop, and call me. Let's begin."
            }
          ]
        }
      },
      "step:rtg-2026:s-od:aula-07:conceito": {
        "kind": "presentation",
        "title": "Do It Under Supervision, Take the Rest to the Team",
        "body": "Anyone who operates the equipment needs the training and competence to do so, and the facility and local rules define who may. A trainee works under the direct supervision of a qualified professional at the facility. In the simulation, that's you. You check the patient's details against the record, and the collimation and positioning against the protocol. Anything that requires a decision goes to the team: changing the type of exam, changing the field, repeating an image, skipping a shield. And an exposure just for practice has no exam justification.",
        "keyPoints": [
          "As a trainee, you work under direct supervision.",
          "Details that don't match, images with errors, and doubts: take them to the team.",
          "No exposures just for practice."
        ]
      },
      "interaction:rtg-2026:s-od:aula-07:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous lesson, you saw what happens to an exposure without justification. What applies?",
        "help": "Think about what justification requires.",
        "feedback": {
          "correct": "Yes: an exposure that can't be justified shouldn't happen.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous lesson, you saw what happens to an exposure without justification. What applies?",
        "options": {
          "option:rtg-2026:s-od:aula-07:i1:a": {
            "label": "It shouldn't happen.",
            "explanation": "Yes: an exposure that can't be justified shouldn't happen."
          },
          "option:rtg-2026:s-od:aula-07:i1:b": {
            "label": "It's fine if the patient agrees",
            "explanation": "Agreement doesn't justify it. Go back to the rule."
          },
          "option:rtg-2026:s-od:aula-07:i1:c": {
            "label": "It serves as student practice",
            "explanation": "Student practice isn't an exam justification."
          },
          "option:rtg-2026:s-od:aula-07:i1:d": {
            "label": "It's accepted when it's quick",
            "explanation": "Speed doesn't replace justification."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-07:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Ms. Marta gives a last name that differs from the one on the mock chart. What do you do?",
        "help": "A discrepancy is a reason to stop.",
        "feedback": {
          "correct": "Yes: a detail that doesn't match halts the appointment.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Ms. Marta gives a last name that differs from the one on the mock chart. What do you do?",
        "context": "In the simulation, the mock chart shows one last name and Ms. Marta gives another, with the same date of birth.",
        "options": {
          "option:rtg-2026:s-od:aula-07:i2:a": {
            "label": "I go ahead, because the first name matched.",
            "explanation": "One matching detail doesn't make up for the other. Stop and call the team."
          },
          "option:rtg-2026:s-od:aula-07:i2:b": {
            "label": "I correct the chart with the last name she gave.",
            "explanation": "Correcting the record on your own isn't your role."
          },
          "option:rtg-2026:s-od:aula-07:i2:c": {
            "label": "I stop and call the team, without correcting the chart.",
            "explanation": "Yes: a detail that doesn't match halts the appointment."
          },
          "option:rtg-2026:s-od:aula-07:i2:d": {
            "label": "I ask again until she agrees.",
            "explanation": "Insisting until she agrees leads the answer. Call the team."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-07:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each situation from the simulated appointment.",
        "help": "Who decides about shielding, repeats, and changing the exam?",
        "feedback": {
          "correct": "You separated what you do under supervision from what depends on the team.",
          "incorrect": "Ask about each situation: does it just carry out the protocol, or does it require deciding something?"
        },
        "prompt": "Sort each situation from the simulated appointment.",
        "categories": {
          "group:rtg-2026:s-od:aula-07:i3:a": "I do it, under supervision",
          "group:rtg-2026:s-od:aula-07:i3:b": "I take it to the team"
        },
        "items": {
          "item:rtg-2026:s-od:aula-07:i3:1": "Check the name and date against the mock chart",
          "item:rtg-2026:s-od:aula-07:i3:4": "Image with the palate shadow over the roots",
          "item:rtg-2026:s-od:aula-07:i3:5": "Order for one type, complaint about another region",
          "item:rtg-2026:s-od:aula-07:i3:3": "Patient wants to know whether they can skip the shield",
          "item:rtg-2026:s-od:aula-07:i3:2": "Adjust the beam to the receptor size"
        }
      },
      "interaction:rtg-2026:s-od:aula-07:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: A classmate suggests, \"Let me be the patient, just to see if your positioning is good.\" What do you do?",
        "help": "Is practice an exam justification?",
        "feedback": {
          "correct": "Yes: an exposure just for practice has no exam justification.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A classmate suggests, \"Let me be the patient, just to see if your positioning is good.\" What do you do?",
        "context": "In the simulation, before you call in the fictional patient, a classmate suggests rehearsing the technique on themselves.",
        "options": {
          "option:rtg-2026:s-od:aula-07:i4:a": {
            "label": "I agree, because it's quick.",
            "explanation": "Being quick doesn't justify the exposure."
          },
          "option:rtg-2026:s-od:aula-07:i4:b": {
            "label": "I refuse and tell the supervisor.",
            "explanation": "Yes: an exposure just for practice has no exam justification."
          },
          "option:rtg-2026:s-od:aula-07:i4:c": {
            "label": "I agree, with an apron.",
            "explanation": "The apron doesn't make the exposure justified."
          },
          "option:rtg-2026:s-od:aula-07:i4:d": {
            "label": "I agree, if the supervisor is far away.",
            "explanation": "Hiding it from the supervisor makes the problem worse."
          }
        }
      },
      "interaction:rtg-2026:s-od:aula-07:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: The cone-beam CT order has a large field, and the fictional patient asks whether it can be smaller. What do you do?",
        "help": "The field is part of the facility's protocol.",
        "feedback": {
          "correct": "Yes: the facility sets the field, and the question reached the person who decides.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "The cone-beam CT order has a large field, and the fictional patient asks whether it can be smaller. What do you do?",
        "options": {
          "option:rtg-2026:s-od:aula-07:i5:a": {
            "label": "I reduce the field, because the patient asked me to.",
            "explanation": "Changing the protocol at the patient's request isn't your role."
          },
          "option:rtg-2026:s-od:aula-07:i5:b": {
            "label": "I say the field size makes no difference at all.",
            "explanation": "It does matter: the smallest compatible field reduces exposure."
          },
          "option:rtg-2026:s-od:aula-07:i5:c": {
            "label": "I enlarge the field, just to be sure of the image.",
            "explanation": "That increases exposure. The doubt goes to the supervisor."
          },
          "option:rtg-2026:s-od:aula-07:i5:d": {
            "label": "I explain the facility sets it and consult the supervisor.",
            "explanation": "Yes: the facility sets the field, and the question reached the person who decides."
          }
        }
      },
      "step:rtg-2026:s-od:aula-07:fecho": {
        "kind": "presentation",
        "title": "A Complete Appointment",
        "body": "Now you bring together identification, positioning, and protection, work under supervision, and take to the team everything that requires a decision: discrepancies, repeats, changing the exam, the field, and shielding.",
        "dialogue": {
          "lines": [
            {
              "text": "Do your own part well and ask about what isn't yours: that's what protects the patient and you."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:s-od:aula-01:c1": {
      "prompt": "In a description, what is the tip of a tooth root called?",
      "options": {
        "option:rtg-2026:s-od:aula-01:c1:a": "Apex",
        "option:rtg-2026:s-od:aula-01:c1:b": "Crown",
        "option:rtg-2026:s-od:aula-01:c1:c": "Maxilla",
        "option:rtg-2026:s-od:aula-01:c1:d": "Incisor"
      },
      "feedback": {
        "correct": "Yes: the apex is the tip of the root.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-od:aula-01:c2": {
      "prompt": "Which two tooth groups sit behind the canines in the arch?",
      "options": {
        "option:rtg-2026:s-od:aula-01:c2:a": "Incisors and molars",
        "option:rtg-2026:s-od:aula-01:c2:b": "Incisors and apices",
        "option:rtg-2026:s-od:aula-01:c2:c": "Premolars and molars",
        "option:rtg-2026:s-od:aula-01:c2:d": "Mandible and maxilla"
      },
      "feedback": {
        "correct": "Yes: the premolars and molars sit behind the canines.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-od:aula-02:c1": {
      "prompt": "Which unit records the teeth and jaws in a flat image while rotating around the head?",
      "options": {
        "option:rtg-2026:s-od:aula-02:c1:a": "The intraoral unit",
        "option:rtg-2026:s-od:aula-02:c1:b": "The panoramic unit",
        "option:rtg-2026:s-od:aula-02:c1:c": "The cone-beam unit",
        "option:rtg-2026:s-od:aula-02:c1:d": "None of the three"
      },
      "feedback": {
        "correct": "Yes: it's extraoral and records both arches.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-od:aula-02:c2": {
      "prompt": "You're asked for a three-dimensional image of the facial structures. Which unit produces it?",
      "options": {
        "option:rtg-2026:s-od:aula-02:c2:a": "The intraoral unit",
        "option:rtg-2026:s-od:aula-02:c2:b": "The panoramic unit",
        "option:rtg-2026:s-od:aula-02:c2:c": "The patient's lead apron",
        "option:rtg-2026:s-od:aula-02:c2:d": "Cone-beam CT"
      },
      "feedback": {
        "correct": "Yes: cone-beam CT delivers the volume.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-od:aula-03:c1": {
      "prompt": "Which type of radiograph shows the tooth with the tip of the root and the surrounding bone?",
      "options": {
        "option:rtg-2026:s-od:aula-03:c1:a": "Bitewing",
        "option:rtg-2026:s-od:aula-03:c1:b": "Occlusal",
        "option:rtg-2026:s-od:aula-03:c1:c": "Periapical",
        "option:rtg-2026:s-od:aula-03:c1:d": "None of them works"
      },
      "feedback": {
        "correct": "Yes: it includes the tip of the root and the bone.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-od:aula-03:c2": {
      "prompt": "Which type shows the surfaces between neighboring teeth, such as those of the back teeth?",
      "options": {
        "option:rtg-2026:s-od:aula-03:c2:a": "Bitewing",
        "option:rtg-2026:s-od:aula-03:c2:b": "Periapical",
        "option:rtg-2026:s-od:aula-03:c2:c": "Occlusal",
        "option:rtg-2026:s-od:aula-03:c2:d": "Wide panoramic"
      },
      "feedback": {
        "correct": "Yes: it shows the sides that touch.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-od:aula-04:c1": {
      "prompt": "A mock panoramic image shows the palate shadow over the upper roots. Which positioning error typically causes this?",
      "options": {
        "option:rtg-2026:s-od:aula-04:c1:a": "Head turned to one side",
        "option:rtg-2026:s-od:aula-04:c1:b": "Movement during exposure",
        "option:rtg-2026:s-od:aula-04:c1:c": "Tongue resting on the palate",
        "option:rtg-2026:s-od:aula-04:c1:d": "Chin raised"
      },
      "feedback": {
        "correct": "Yes: the palate appears over the upper roots.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-od:aula-04:c2": {
      "prompt": "A mock panoramic image comes out with blurred areas and steps along the border of the mandible. What do you do?",
      "options": {
        "option:rtg-2026:s-od:aula-04:c2:a": "I repeat the image right away to fix it.",
        "option:rtg-2026:s-od:aula-04:c2:b": "I describe it and notify the team, without repeating.",
        "option:rtg-2026:s-od:aula-04:c2:c": "I save the image as is, without telling anyone.",
        "option:rtg-2026:s-od:aula-04:c2:d": "I fix the image in the room's software."
      },
      "feedback": {
        "correct": "Yes: you described it, and the decision to repeat stayed with the facility.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-od:aula-05:c1": {
      "prompt": "What rule guides the choice of field in cone-beam CT?",
      "options": {
        "option:rtg-2026:s-od:aula-05:c1:a": "The smallest field compatible with the application",
        "option:rtg-2026:s-od:aula-05:c1:b": "The largest field available, to be safe",
        "option:rtg-2026:s-od:aula-05:c1:c": "Whatever field the patient asks for on the spot",
        "option:rtg-2026:s-od:aula-05:c1:d": "Always the same field, for any order"
      },
      "feedback": {
        "correct": "Yes: smaller field, less unnecessary exposure.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-od:aula-05:c2": {
      "prompt": "Which statement about the dose from cone-beam CT is accurate?",
      "options": {
        "option:rtg-2026:s-od:aula-05:c2:a": "It's always lower than that of a standard panoramic.",
        "option:rtg-2026:s-od:aula-05:c2:b": "It equals that of an intraoral image in every case.",
        "option:rtg-2026:s-od:aula-05:c2:c": "There is none, because it's a 3D image.",
        "option:rtg-2026:s-od:aula-05:c2:d": "It can be much higher than a panoramic."
      },
      "feedback": {
        "correct": "Yes: it can be much higher than that of a conventional radiograph.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-od:aula-06:c1": {
      "prompt": "Under the principle of justification, what happens to an exposure that can't be justified?",
      "options": {
        "option:rtg-2026:s-od:aula-06:c1:a": "It's fine if the student wears an apron",
        "option:rtg-2026:s-od:aula-06:c1:b": "It shouldn't happen.",
        "option:rtg-2026:s-od:aula-06:c1:c": "It's accepted if the patient agrees",
        "option:rtg-2026:s-od:aula-06:c1:d": "It serves as practice for students"
      },
      "feedback": {
        "correct": "Yes: an exposure without justification shouldn't happen.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-od:aula-06:c2": {
      "prompt": "A fictional patient asks whether they'll wear a thyroid shield. Which answer fits this lesson?",
      "options": {
        "option:rtg-2026:s-od:aula-06:c2:a": "We always use one, because it's a general rule for every facility.",
        "option:rtg-2026:s-od:aula-06:c2:b": "We never use one, because it's a general rule for every facility.",
        "option:rtg-2026:s-od:aula-06:c2:c": "We follow the facility's protocol, and if in doubt, I call the supervisor.",
        "option:rtg-2026:s-od:aula-06:c2:d": "You decide on the spot, however you like, without a protocol."
      },
      "feedback": {
        "correct": "Yes: guidance varies, and the protocol sets the rule.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-od:aula-07:c1": {
      "prompt": "According to the lesson, under what condition does a trainee operate the equipment?",
      "options": {
        "option:rtg-2026:s-od:aula-07:c1:a": "Alone, if they already have plenty of practice",
        "option:rtg-2026:s-od:aula-07:c1:b": "With a classmate alongside, helping",
        "option:rtg-2026:s-od:aula-07:c1:c": "Alone, during a quiet time at the facility",
        "option:rtg-2026:s-od:aula-07:c1:d": "Under direct supervision by a qualified person"
      },
      "feedback": {
        "correct": "Yes: the lesson requires direct supervision.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-od:aula-07:c2": {
      "prompt": "The mock image comes out with a positioning error. Who decides whether it will be repeated?",
      "options": {
        "option:rtg-2026:s-od:aula-07:c2:a": "The facility's team",
        "option:rtg-2026:s-od:aula-07:c2:b": "You, on the spot",
        "option:rtg-2026:s-od:aula-07:c2:c": "The patient, if they ask",
        "option:rtg-2026:s-od:aula-07:c2:d": "The next student on the shift"
      },
      "feedback": {
        "correct": "Yes: repeating is the facility's decision.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:s-od:aula-01": {
      "hook": "Complete the sentence: the lower arch belongs to the…",
      "guided": {
        "prompt": "Teeth sit in either the upper or the lower arch. Which bone forms the upper arch?",
        "options": {
          "option:rtg-2026:s-od:aula-01:rg:a": "The mandible",
          "option:rtg-2026:s-od:aula-01:rg:b": "The maxilla",
          "option:rtg-2026:s-od:aula-01:rg:c": "The apex",
          "option:rtg-2026:s-od:aula-01:rg:d": "The pulp"
        },
        "feedback": {
          "correct": "Yes: the maxilla forms the upper arch.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In a mock description, which sentence names a location without interpreting?",
        "options": {
          "option:rtg-2026:s-od:aula-01:rt:a": "The bone on the patient's right side is diseased.",
          "option:rtg-2026:s-od:aula-01:rt:b": "The molar root needs to be treated.",
          "option:rtg-2026:s-od:aula-01:rt:c": "The molar on the patient's right side is going to fall out.",
          "option:rtg-2026:s-od:aula-01:rt:d": "Bone around the root, patient's right side."
        },
        "feedback": {
          "correct": "You named the location without drawing any conclusion.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-od:aula-02": {
      "hook": "Complete the sentence: the intraoral unit shows a few teeth, with…",
      "guided": {
        "prompt": "Which unit uses the receptor inside the mouth?",
        "options": {
          "option:rtg-2026:s-od:aula-02:rg:a": "The intraoral unit",
          "option:rtg-2026:s-od:aula-02:rg:b": "The panoramic unit",
          "option:rtg-2026:s-od:aula-02:rg:c": "The cone-beam unit",
          "option:rtg-2026:s-od:aula-02:rg:d": "All three"
        },
        "feedback": {
          "correct": "Yes: the name says it all, the receptor goes inside the mouth.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A patient's question about which exam to have comes to you. What do you do?",
        "options": {
          "option:rtg-2026:s-od:aula-02:rt:a": "I choose the unit I think is most suitable.",
          "option:rtg-2026:s-od:aula-02:rt:b": "I swap the unit on the order for another one I prefer.",
          "option:rtg-2026:s-od:aula-02:rt:c": "I explain each unit's role and take the question to the dentist.",
          "option:rtg-2026:s-od:aula-02:rt:d": "I say any unit works for any case."
        },
        "feedback": {
          "correct": "You guided the patient without deciding, and took the choice to the right person.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-od:aula-03": {
      "hook": "Complete the sentence: a bitewing shows the surfaces between…",
      "guided": {
        "prompt": "Which purpose fits the occlusal radiograph?",
        "options": {
          "option:rtg-2026:s-od:aula-03:rg:a": "See the surfaces between neighboring teeth",
          "option:rtg-2026:s-od:aula-03:rg:b": "Locate the position of a tooth",
          "option:rtg-2026:s-od:aula-03:rg:c": "See only the tip of the root",
          "option:rtg-2026:s-od:aula-03:rg:d": "Always replace the panoramic"
        },
        "feedback": {
          "correct": "Yes: that's one of the uses of the occlusal radiograph.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A classmate asks you to change the type of radiograph on the order because they think another is better. What do you do?",
        "options": {
          "option:rtg-2026:s-od:aula-03:rt:a": "I change it, because they have more time in the room.",
          "option:rtg-2026:s-od:aula-03:rt:b": "I take both, to please my classmate.",
          "option:rtg-2026:s-od:aula-03:rt:c": "I ignore the suggestion and say nothing.",
          "option:rtg-2026:s-od:aula-03:rt:d": "I follow the order and take the suggestion to the dentist."
        },
        "feedback": {
          "correct": "Yes: any change depends on the person who orders the exam.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-od:aula-04": {
      "hook": "Complete the sentence: chin raised, shadow of the…",
      "guided": {
        "prompt": "Which error leaves a dark band next to the tips of the upper tooth roots?",
        "options": {
          "option:rtg-2026:s-od:aula-04:rg:a": "The chin tipped down",
          "option:rtg-2026:s-od:aula-04:rg:b": "A poorly placed apron",
          "option:rtg-2026:s-od:aula-04:rg:c": "The tongue away from the palate",
          "option:rtg-2026:s-od:aula-04:rg:d": "The patient's eyes left open"
        },
        "feedback": {
          "correct": "Yes: the air between the tongue and the palate leaves the band.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "On a mock panoramic image, the patient's two sides come out different. Which positioning error fits?",
        "options": {
          "option:rtg-2026:s-od:aula-04:rt:a": "The head turned to one side",
          "option:rtg-2026:s-od:aula-04:rt:b": "The chin raised",
          "option:rtg-2026:s-od:aula-04:rt:c": "The tongue resting on the palate",
          "option:rtg-2026:s-od:aula-04:rt:d": "The patient holding still"
        },
        "feedback": {
          "correct": "Yes: turning the head makes the two sides different.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-od:aula-05": {
      "hook": "Complete the sentence: smallest compatible field, less…",
      "guided": {
        "prompt": "Who sets the field of view in the simulation?",
        "options": {
          "option:rtg-2026:s-od:aula-05:rg:a": "The student, based on experience",
          "option:rtg-2026:s-od:aula-05:rg:b": "The facility, by protocol",
          "option:rtg-2026:s-od:aula-05:rg:c": "The patient, by preference",
          "option:rtg-2026:s-od:aula-05:rg:d": "The manufacturer, always"
        },
        "feedback": {
          "correct": "Yes: the student doesn't set the field.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "What should you do when a field looks too large for the order?",
        "options": {
          "option:rtg-2026:s-od:aula-05:rt:a": "Reduce the field yourself, right away",
          "option:rtg-2026:s-od:aula-05:rt:b": "Expose first and raise the doubt later",
          "option:rtg-2026:s-od:aula-05:rt:c": "Describe the doubt and wait",
          "option:rtg-2026:s-od:aula-05:rt:d": "Enlarge the field to capture everything"
        },
        "feedback": {
          "correct": "Yes: the doubt goes to the team before the exposure.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-od:aula-06": {
      "hook": "Complete the sentence: pregnant people can't be…",
      "guided": {
        "prompt": "According to the lesson, who can't act as a helper to hold a patient still?",
        "options": {
          "option:rtg-2026:s-od:aula-06:rg:a": "The adult father, who volunteered",
          "option:rtg-2026:s-od:aula-06:rg:b": "A pregnant person, even if they offer",
          "option:rtg-2026:s-od:aula-06:rg:c": "The adult grandmother, by choice",
          "option:rtg-2026:s-od:aula-06:rg:d": "An adult uncle, not at work"
        },
        "feedback": {
          "correct": "Yes: a pregnant person doesn't take on this role, even if they offer.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A classmate offers to be exposed a little, just to adjust the beam. What do you do?",
        "options": {
          "option:rtg-2026:s-od:aula-06:rt:a": "I agree, because it's quick.",
          "option:rtg-2026:s-od:aula-06:rt:b": "I agree, if they wear an apron.",
          "option:rtg-2026:s-od:aula-06:rt:c": "I agree, if it's just once.",
          "option:rtg-2026:s-od:aula-06:rt:d": "I refuse and tell the supervisor."
        },
        "feedback": {
          "correct": "Yes: an exposure just for practice can't be justified.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-od:aula-07": {
      "hook": "Complete the sentence: anything that requires a decision, I take to the…",
      "guided": {
        "prompt": "The detail on the chart doesn't match what the fictional patient says. What should you do?",
        "options": {
          "option:rtg-2026:s-od:aula-07:rg:a": "Go with the detail on the chart",
          "option:rtg-2026:s-od:aula-07:rg:b": "Go with what the patient said",
          "option:rtg-2026:s-od:aula-07:rg:c": "Stop and call the team",
          "option:rtg-2026:s-od:aula-07:rg:d": "Change the detail on the chart"
        },
        "feedback": {
          "correct": "Yes: a discrepancy halts the appointment.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A fictional patient asks whether they can skip the shield. What do you do?",
        "options": {
          "option:rtg-2026:s-od:aula-07:rt:a": "I tell them they can skip the shield",
          "option:rtg-2026:s-od:aula-07:rt:b": "I take the question to the team, per protocol.",
          "option:rtg-2026:s-od:aula-07:rt:c": "I tell them the shield is always mandatory",
          "option:rtg-2026:s-od:aula-07:rt:d": "I tell them the choice is theirs alone"
        },
        "feedback": {
          "correct": "Yes: shielding follows the facility's protocol.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
