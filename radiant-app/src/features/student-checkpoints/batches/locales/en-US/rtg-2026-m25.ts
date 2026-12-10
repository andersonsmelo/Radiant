// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M25_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m25",
  "unitId": "unit:rtg-2026:m25",
  "contentVersion": "rtg-2026-m25-v1",
  "locale": "en-US",
  "materialSha256": "b437856af61191efeb9ec8ec9687e7859986a3bb66fe2578413c903646f889d1",
  "presentation": {
    "title": "Skull, Facial Bones, Portable, and Trauma",
    "description": "Name skull bones, reference lines, and sinuses, distinguish frontal from lateral skull radiographs, and organize bedside and trauma exams with the team leading.",
    "unitTitle": "Skull, Facial Bones, Portable, and Trauma",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Skull, Facial Bones, Portable, and Trauma."
    }
  },
  "activities": {
    "activity:rtg-2026:m25:aula-01": {
      "step:rtg-2026:m25:aula-01:abertura": {
        "kind": "presentation",
        "title": "Skull and Facial Bones",
        "body": "Today you will be able to name the skull bones seen from the side and separate the cranium from the facial bones.",
        "dialogue": {
          "setting": "Anatomy lab",
          "lines": [
            {
              "text": "I picked up a skull model, and from the side I can't tell where one bone ends and the next begins."
            },
            {
              "text": "In a lateral view you can name about seven bones. Each one has its own territory along the side."
            },
            {
              "text": "How about starting with the cranial vault that covers the brain, then working down to the face?"
            }
          ]
        }
      },
      "step:rtg-2026:m25:aula-01:conceito": {
        "kind": "presentation",
        "title": "Skull bones in a lateral view",
        "body": "In a lateral view, the cranium shows the frontal bone at the forehead, the parietal bone forming most of the upper side, the temporal bone on the lower side, and the occipital bone at the back. The sphenoid bone appears by its greater wing, in front of the temporal bone and, in this diagram, behind the orbit. The facial bones include the maxilla, which holds the upper teeth; the zygomatic bone, the cheekbone; and the mandible, which holds the lower teeth and has a ramus rising at the back.",
        "keyPoints": [
          "Cranium: frontal, parietal, temporal, occipital, and sphenoid.",
          "Facial bones: maxilla, zygomatic, and mandible.",
          "From the side, the sphenoid shows its greater wing."
        ]
      },
      "interaction:rtg-2026:m25:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Recall M08. What is the only movable bone of the skull?",
        "help": "Think about which bone moves when you open and close your mouth.",
        "feedback": {
          "correct": "Yes: the mandible is the movable skull bone, which is how it opens and closes the mouth.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Recall M08. What is the only movable bone of the skull?",
        "options": {
          "option:rtg-2026:m25:aula-01:i1:a": {
            "label": "The maxilla",
            "explanation": "The maxilla is fixed: it holds the upper teeth and is part of the immovable facial skeleton."
          },
          "option:rtg-2026:m25:aula-01:i1:b": {
            "label": "The temporal",
            "explanation": "The temporal bone is fixed and forms part of the cranium along the side of the head."
          },
          "option:rtg-2026:m25:aula-01:i1:c": {
            "label": "The mandible",
            "explanation": "Yes: the mandible is the movable skull bone, which is how it opens and closes the mouth."
          },
          "option:rtg-2026:m25:aula-01:i1:d": {
            "label": "The occipital",
            "explanation": "The occipital bone is fixed and closes the back of the cranium."
          }
        }
      },
      "interaction:rtg-2026:m25:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label six skull bones seen in a lateral view, with the face turned left, by tapping the tag and the dot.",
        "help": "Scan the diagram from top to bottom and front to back.",
        "feedback": {
          "correct": "That's it: each bone holds its own territory along the side, from forehead to chin.",
          "incorrect": "One or more bones are out of place: review each bone's location from the top of the vault down to the teeth."
        },
        "prompt": "Label six skull bones seen in a lateral view, with the face turned left, by tapping the tag and the dot.",
        "points": {
          "point:rtg-2026:m25:aula-01:i2:1": "upper front, above the eye socket",
          "point:rtg-2026:m25:aula-01:i2:2": "top middle of the vault, the widest area",
          "point:rtg-2026:m25:aula-01:i2:3": "at the back, the curve closing the cranium",
          "point:rtg-2026:m25:aula-01:i2:4": "below the upper vault, next to the ear opening",
          "point:rtg-2026:m25:aula-01:i2:5": "below the eye socket, holding the upper teeth",
          "point:rtg-2026:m25:aula-01:i2:6": "at the bottom, the dark bone holding the lower teeth"
        },
        "labels": {
          "label:rtg-2026:m25:aula-01:i2:1": "Frontal",
          "label:rtg-2026:m25:aula-01:i2:4": "Temporal",
          "label:rtg-2026:m25:aula-01:i2:2": "Parietal",
          "label:rtg-2026:m25:aula-01:i2:3": "Occipital",
          "label:rtg-2026:m25:aula-01:i2:5": "Maxilla",
          "label:rtg-2026:m25:aula-01:i2:6": "Mandible"
        }
      },
      "interaction:rtg-2026:m25:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each bone into the group it belongs to.",
        "help": "Facial bones hold the teeth and form the cheek and chin.",
        "feedback": {
          "correct": "You separated the bones that enclose the brain from the ones that shape the face.",
          "incorrect": "For each bone, ask whether it covers the brain or shapes the cheek, jaw, and tooth region."
        },
        "prompt": "Sort each bone into the group it belongs to.",
        "categories": {
          "group:rtg-2026:m25:aula-01:i3:a": "Cranium",
          "group:rtg-2026:m25:aula-01:i3:b": "Facial bones"
        },
        "items": {
          "item:rtg-2026:m25:aula-01:i3:2": "Maxilla",
          "item:rtg-2026:m25:aula-01:i3:6": "Mandible",
          "item:rtg-2026:m25:aula-01:i3:3": "Temporal",
          "item:rtg-2026:m25:aula-01:i3:1": "Parietal",
          "item:rtg-2026:m25:aula-01:i3:4": "Zygomatic",
          "item:rtg-2026:m25:aula-01:i3:5": "Sphenoid"
        }
      },
      "interaction:rtg-2026:m25:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: Duda wants to point out the two bones that hold the teeth. Tap both of them.",
        "help": "Look for one row of teeth above and another below.",
        "feedback": {
          "correct": "Yes: the maxilla holds the upper teeth and the mandible holds the lower teeth.",
          "incorrect": "Those bones do not hold teeth: look for the upper and lower bones that carry a row of teeth."
        },
        "prompt": "Duda wants to point out the two bones that hold the teeth. Tap both of them.",
        "regions": {
          "region:rtg-2026:m25:aula-01:i4:1": "Frontal",
          "region:rtg-2026:m25:aula-01:i4:2": "Maxilla",
          "region:rtg-2026:m25:aula-01:i4:3": "Occipital",
          "region:rtg-2026:m25:aula-01:i4:4": "Mandible",
          "region:rtg-2026:m25:aula-01:i4:5": "Temporal"
        }
      },
      "interaction:rtg-2026:m25:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Duda puts together a skull model and makes four statements. Judge each one.",
        "help": "Ask where each bone sits on the side and whether it covers the brain.",
        "feedback": {
          "correct": "You separated the accurate bone descriptions from the swapped ones on the model.",
          "incorrect": "Reread the concept: each bone has a specific location and group, and some were swapped."
        },
        "prompt": "Duda puts together a skull model and makes four statements. Judge each one.",
        "statements": {
          "statement:rtg-2026:m25:aula-01:i5:1": {
            "text": "From the side, the sphenoid shows its greater wing in front of the temporal.",
            "explanation": "True: the part of the sphenoid clearly visible on the side of the skull is its greater wing, in front of the temporal bone."
          },
          "statement:rtg-2026:m25:aula-01:i5:2": {
            "text": "The parietal bone sits on the lower part of the side, below the temporal.",
            "explanation": "False: the parietal forms the upper side of the vault, and the temporal sits beneath it."
          },
          "statement:rtg-2026:m25:aula-01:i5:3": {
            "text": "The zygomatic bone, or cheekbone, belongs to the facial bones.",
            "explanation": "True: the zygomatic forms the cheek and belongs to the facial bones, not the cranium."
          },
          "statement:rtg-2026:m25:aula-01:i5:4": {
            "text": "The mandible is a facial bone and holds the lower teeth.",
            "explanation": "True: the mandible belongs to the face and carries the lower teeth."
          }
        }
      },
      "step:rtg-2026:m25:aula-01:fecho": {
        "kind": "presentation",
        "title": "Seven bones, two groups",
        "body": "You can name the skull bones seen in a lateral view and separate the cranium from the facial bones.",
        "dialogue": {
          "lines": [
            {
              "text": "Now the side of the skull has a name, bone by bone."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m25:aula-02": {
      "step:rtg-2026:m25:aula-02:abertura": {
        "kind": "presentation",
        "title": "Head Reference Lines and Planes",
        "body": "Today you will be able to name the reference lines and planes used to align the head.",
        "dialogue": {
          "setting": "Simulated positioning room",
          "lines": [
            {
              "text": "The manikin's head looks slightly crooked, and I don't know what to use as my guide."
            },
            {
              "text": "There are imaginary lines on the head that organize everything. Each one answers a specific question."
            },
            {
              "text": "Which questions? Let's walk through them line by line."
            }
          ]
        }
      },
      "step:rtg-2026:m25:aula-02:conceito": {
        "kind": "presentation",
        "title": "Four references to align the head",
        "body": "The orbitomeatal line runs from the outer canthus to the center of the external acoustic meatus. The infraorbitomeatal line runs from the inferior orbital margin to the same meatus. The interpupillary line joins the pupils; the midsagittal plane divides the head into right and left. On a lateral, that plane stays parallel to the receptor, the interpupillary line stays perpendicular for tilt, and the infraorbitomeatal line adjusts flexion or extension. On a PA, the orbitomeatal line is perpendicular.",
        "keyPoints": [
          "Orbitomeatal line: from the outer canthus of the eye to the meatus.",
          "Infraorbitomeatal line: from the inferior orbital margin to the meatus.",
          "Interpupillary line joins the pupils; the midsagittal plane splits right and left."
        ]
      },
      "interaction:rtg-2026:m25:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Recall the previous lesson. Which bone forms most of the upper side of the cranium in a lateral view?",
        "help": "It sits right above the temporal bone.",
        "feedback": {
          "correct": "Yes: the parietal forms most of the upper side of the cranium.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Recall the previous lesson. Which bone forms most of the upper side of the cranium in a lateral view?",
        "options": {
          "option:rtg-2026:m25:aula-02:i1:a": {
            "label": "The temporal",
            "explanation": "The temporal sits lower down, on the lower part of the side."
          },
          "option:rtg-2026:m25:aula-02:i1:b": {
            "label": "The occipital",
            "explanation": "The occipital sits at the back, not on the upper side."
          },
          "option:rtg-2026:m25:aula-02:i1:c": {
            "label": "The frontal",
            "explanation": "The frontal forms the forehead at the front."
          },
          "option:rtg-2026:m25:aula-02:i1:d": {
            "label": "The parietal",
            "explanation": "Yes: the parietal forms most of the upper side of the cranium."
          }
        }
      },
      "interaction:rtg-2026:m25:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label three head references by tapping the tag and the dot. The lateral view is on the left and the frontal view is on the right.",
        "help": "Both lateral lines end at the same landmark near the ear.",
        "feedback": {
          "correct": "That's it: two lines end at the same meatus, one joins the pupils, and one plane splits the head down the middle.",
          "incorrect": "One or more references are out of place: recall where the two lateral lines meet and what each frontal reference joins."
        },
        "prompt": "Label three head references by tapping the tag and the dot. The lateral view is on the left and the frontal view is on the right.",
        "points": {
          "point:rtg-2026:m25:aula-02:i2:1": "on the lateral view, the small ring where both lines meet",
          "point:rtg-2026:m25:aula-02:i2:2": "on the frontal view, the horizontal mark across both orbits",
          "point:rtg-2026:m25:aula-02:i2:3": "on the frontal view, the vertical dashed mark at the top"
        },
        "labels": {
          "label:rtg-2026:m25:aula-02:i2:1": "External acoustic meatus",
          "label:rtg-2026:m25:aula-02:i2:4": "Coronal plane",
          "label:rtg-2026:m25:aula-02:i2:3": "Midsagittal plane",
          "label:rtg-2026:m25:aula-02:i2:2": "Interpupillary line"
        }
      },
      "interaction:rtg-2026:m25:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each head reference to how it is used during alignment.",
        "help": "Start with the line that connects the pupils.",
        "feedback": {
          "correct": "You matched each reference to its role in aligning the head.",
          "incorrect": "Reread the concept: each reference is perpendicular, parallel, or adjusted in its own specific way."
        },
        "prompt": "Match each head reference to how it is used during alignment.",
        "pairs": {
          "pair:rtg-2026:m25:aula-02:i3:1": {
            "left": "Interpupillary line",
            "right": "Perpendicular to the receptor on a lateral projection"
          },
          "pair:rtg-2026:m25:aula-02:i3:2": {
            "left": "Midsagittal plane",
            "right": "Parallel to the receptor on a lateral projection"
          },
          "pair:rtg-2026:m25:aula-02:i3:3": {
            "left": "Orbitomeatal line",
            "right": "Perpendicular to the receptor on a PA projection"
          },
          "pair:rtg-2026:m25:aula-02:i3:4": {
            "left": "Infraorbitomeatal line",
            "right": "Adjusted on a lateral by flexing or extending the head"
          }
        }
      },
      "interaction:rtg-2026:m25:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about the reference lines and planes of the head.",
        "help": "Picture the starting and ending landmarks for each line.",
        "feedback": {
          "correct": "You separated what each line connects from what the plane divides.",
          "incorrect": "Review where each line starts and where it ends."
        },
        "prompt": "Judge each statement about the reference lines and planes of the head.",
        "statements": {
          "statement:rtg-2026:m25:aula-02:i4:1": {
            "text": "The infraorbitomeatal line starts lower than the orbitomeatal line.",
            "explanation": "True: the infraorbitomeatal line starts at the inferior orbital margin, which sits lower than the outer canthus used by the orbitomeatal line."
          },
          "statement:rtg-2026:m25:aula-02:i4:2": {
            "text": "The interpupillary line runs from the outer canthus to the external acoustic meatus.",
            "explanation": "False: the orbitomeatal line connects the outer canthus to the meatus; the interpupillary line connects the pupils."
          },
          "statement:rtg-2026:m25:aula-02:i4:3": {
            "text": "The midsagittal plane divides the head into right and left halves.",
            "explanation": "True: the midsagittal plane splits the head into right and left sides."
          },
          "statement:rtg-2026:m25:aula-02:i4:4": {
            "text": "The orbitomeatal line starts at the inferior margin of the orbit.",
            "explanation": "False: the infraorbitomeatal line starts at the inferior orbital margin; the orbitomeatal line starts at the outer canthus."
          }
        }
      },
      "interaction:rtg-2026:m25:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Caio is aligning the manikin's head for a lateral projection and asks you to help check it.",
        "help": "One reference checks tilt; the other is the plane kept parallel.",
        "feedback": {
          "correct": "That's it: a perpendicular interpupillary line checks tilt, and the midsagittal plane stays parallel to the receptor.",
          "incorrect": "Review both checks: on a lateral projection, one reference stays perpendicular to the receptor and the other stays parallel."
        },
        "prompt": "Caio is aligning the manikin's head for a lateral projection and asks you to help check it.",
        "turns": {
          "turn:rtg-2026:m25:aula-02:i5:1": {
            "line": "The manikin's head looks tilted toward the shoulder. Which reference should I check first?",
            "options": {
              "option:rtg-2026:m25:aula-02:i5:1a": {
                "label": "The midsagittal plane, which stays perpendicular to the receptor on a lateral.",
                "reply": "Hmm, so I'll check using that plane. Let me take a look."
              },
              "option:rtg-2026:m25:aula-02:i5:1b": {
                "label": "The interpupillary line, which stays perpendicular on a lateral.",
                "reply": "Got it, I'll check the line joining the pupils."
              },
              "option:rtg-2026:m25:aula-02:i5:1c": {
                "label": "The orbitomeatal line, which stays perpendicular to the receptor on a lateral.",
                "reply": "Okay, then I'll follow the line from the outer corner of the eye."
              }
            }
          },
          "turn:rtg-2026:m25:aula-02:i5:2": {
            "line": "Tilt checked. Now which reference needs to stay parallel to the receptor on a lateral?",
            "options": {
              "option:rtg-2026:m25:aula-02:i5:2a": {
                "label": "The midsagittal plane, parallel to the receptor.",
                "reply": "Sounds good, I'll align the plane that divides the head down the middle."
              },
              "option:rtg-2026:m25:aula-02:i5:2b": {
                "label": "The interpupillary line again, now parallel to the receptor.",
                "reply": "Then I'll turn the head until that line sits parallel."
              }
            }
          }
        }
      },
      "step:rtg-2026:m25:aula-02:fecho": {
        "kind": "presentation",
        "title": "References that organize the head",
        "body": "You can name the head reference lines and planes, state where each line starts, and explain what each one checks.",
        "dialogue": {
          "lines": [
            {
              "text": "When you can name the references, you align the head without guessing."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m25:aula-03": {
      "step:rtg-2026:m25:aula-03:abertura": {
        "kind": "presentation",
        "title": "Frontal or Lateral Skull",
        "body": "Today you will be able to recognize a frontal or lateral skull radiograph and check alignment on a lateral.",
        "dialogue": {
          "setting": "Image review room",
          "lines": [
            {
              "text": "A skull radiograph came up with no projection label. How do I tell if it is frontal or lateral?"
            },
            {
              "text": "The skull itself tells you, once you know what to look for."
            },
            {
              "text": "Let's find the clues that change from one projection to the other."
            }
          ]
        }
      },
      "step:rtg-2026:m25:aula-03:conceito": {
        "kind": "presentation",
        "title": "Clues for frontal and lateral views",
        "body": "From the front, on a PA, the skull looks symmetrical: the midline sits in the center, and the lateral orbital margins lie equidistant from the skull borders. On a lateral, the face turns to one side and both halves are superimposed. To check a lateral, inspect two pairs: superimposed orbital roofs show no tilt, and superimposed mandibular rami show no rotation. A separated pair points to that specific positioning error. You describe what you see and bring it to your supervisor without interpreting the image.",
        "keyPoints": [
          "PA: symmetrical, centered midline, orbits equidistant from skull borders.",
          "Lateral: face turned to one side, both halves superimposed.",
          "Superimposed orbital roofs: no tilt. Superimposed mandibular rami: no rotation."
        ]
      },
      "interaction:rtg-2026:m25:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Recall the previous lesson. On a lateral projection, which head reference stays parallel to the receptor?",
        "help": "It is the plane that splits the head into right and left.",
        "feedback": {
          "correct": "Yes: on a lateral projection, the midsagittal plane stays parallel to the receptor.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Recall the previous lesson. On a lateral projection, which head reference stays parallel to the receptor?",
        "options": {
          "option:rtg-2026:m25:aula-03:i1:a": {
            "label": "The midsagittal plane",
            "explanation": "Yes: on a lateral projection, the midsagittal plane stays parallel to the receptor."
          },
          "option:rtg-2026:m25:aula-03:i1:b": {
            "label": "The interpupillary line",
            "explanation": "On a lateral projection, the interpupillary line stays perpendicular to the receptor, not parallel."
          },
          "option:rtg-2026:m25:aula-03:i1:c": {
            "label": "The orbitomeatal line",
            "explanation": "The orbitomeatal line is kept perpendicular to the receptor on a PA projection."
          },
          "option:rtg-2026:m25:aula-03:i1:d": {
            "label": "The coronal plane",
            "explanation": "The coronal plane was not one of the head alignment references in the previous lesson."
          }
        }
      },
      "interaction:rtg-2026:m25:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: This skull radiograph is a lateral projection. Tap the half of the image that the face points toward.",
        "help": "Picture which way a person seen from the side would be looking.",
        "feedback": {
          "correct": "Yes: in this lateral projection, the face points toward the left half of the image.",
          "incorrect": "Look for where the face points: on a lateral view, the head appears from the side with the face turned toward one half."
        },
        "prompt": "This skull radiograph is a lateral projection. Tap the half of the image that the face points toward.",
        "regions": {
          "region:rtg-2026:m25:aula-03:i2:1": "Left half of the image",
          "region:rtg-2026:m25:aula-03:i2:2": "Right half of the image",
          "region:rtg-2026:m25:aula-03:i2:3": "Side marker, lower right corner"
        }
      },
      "interaction:rtg-2026:m25:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each skull radiograph clue into the projection it suggests.",
        "help": "From the side the halves overlap; from the front they sit on either side of the center.",
        "feedback": {
          "correct": "You separated each projection's clues: superimposition on one side, symmetry on the other.",
          "incorrect": "For each clue, ask whether it shows superimposed halves or symmetrical halves around the center."
        },
        "prompt": "Sort each skull radiograph clue into the projection it suggests.",
        "categories": {
          "group:rtg-2026:m25:aula-03:i3:a": "Lateral skull",
          "group:rtg-2026:m25:aula-03:i3:b": "Frontal skull (PA)"
        },
        "items": {
          "item:rtg-2026:m25:aula-03:i3:1": "Face turned toward one side of the image",
          "item:rtg-2026:m25:aula-03:i3:5": "Mandibular rami stacked over one another",
          "item:rtg-2026:m25:aula-03:i3:4": "Lateral orbital margins equidistant from skull borders",
          "item:rtg-2026:m25:aula-03:i3:2": "Midline centered, symmetrical halves",
          "item:rtg-2026:m25:aula-03:i3:3": "Both halves of the skull superimposed"
        }
      },
      "interaction:rtg-2026:m25:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about checking a lateral skull radiograph.",
        "help": "One pair checks tilt and the other checks rotation.",
        "feedback": {
          "correct": "You linked each superimposed pair to the positioning error it checks.",
          "incorrect": "Reread the concept: the orbital pair checks tilt, and the mandibular pair checks rotation."
        },
        "prompt": "Judge each statement about checking a lateral skull radiograph.",
        "statements": {
          "statement:rtg-2026:m25:aula-03:i4:1": {
            "text": "Superimposed orbital roofs indicate no head tilt.",
            "explanation": "True: when the orbital roofs are superimposed, the head is not tilted."
          },
          "statement:rtg-2026:m25:aula-03:i4:2": {
            "text": "Superimposed mandibular rami indicate head rotation.",
            "explanation": "False: superimposed rami indicate no rotation; separated rami point to rotation."
          },
          "statement:rtg-2026:m25:aula-03:i4:3": {
            "text": "Superimposed mandibular rami indicate no head rotation.",
            "explanation": "True: superimposed mandibular rami show that the head is not rotated."
          },
          "statement:rtg-2026:m25:aula-03:i4:4": {
            "text": "Superimposed orbital roofs indicate head rotation.",
            "explanation": "False: superimposed orbital roofs show the absence of tilt, not rotation."
          }
        }
      },
      "interaction:rtg-2026:m25:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the description of a lateral skull image.",
        "help": "Which pair is separated, the orbital roofs or the mandibular rami?",
        "feedback": {
          "correct": "Yes: separated mandibular rami point to rotation even when the orbital roofs are superimposed.",
          "incorrect": "Check which pair is separated: the mandibular pair checks rotation, while the orbital pair checks tilt."
        },
        "prompt": "Complete the description of a lateral skull image.",
        "segments": [
          "The orbital roofs are superimposed, but the mandibular rami appear separated: the head is ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m25:aula-03:i5:2": "tilted",
          "token:rtg-2026:m25:aula-03:i5:3": "elevated",
          "token:rtg-2026:m25:aula-03:i5:4": "retracted",
          "token:rtg-2026:m25:aula-03:i5:1": "rotated"
        }
      },
      "step:rtg-2026:m25:aula-03:fecho": {
        "kind": "presentation",
        "title": "Frontal, lateral, and alignment",
        "body": "You can distinguish frontal from lateral skull radiographs and verify tilt and rotation on a lateral by description.",
        "dialogue": {
          "lines": [
            {
              "text": "Describe what you see and bring it to your supervisor: interpretation stays with those authorized to read."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m25:aula-04": {
      "step:rtg-2026:m25:aula-04:abertura": {
        "kind": "presentation",
        "title": "Paranasal Sinuses and Orbits",
        "body": "Today you will be able to locate the four groups of paranasal sinuses and the orbits.",
        "dialogue": {
          "setting": "Study room",
          "lines": [
            {
              "text": "When an imaging order mentions paranasal sinuses, I don't even know where to look."
            },
            {
              "text": "There are four groups, and each is named after the bone it sits inside."
            },
            {
              "text": "You can map all four by position, working from front to back."
            }
          ]
        }
      },
      "step:rtg-2026:m25:aula-04:conceito": {
        "kind": "presentation",
        "title": "Four sinus groups",
        "body": "Paranasal sinuses are hollow spaces inside skull bones. The frontal sinus lies in the frontal bone, above the eyes and eyebrows. Ethmoid sinuses are small chambers on each side of the ethmoid bone, beside the nose. Maxillary sinuses sit below the orbits and are the largest. The sphenoid sinus lies on the midline, inside the sphenoid body, behind the eyes. The orbit is the bony eye socket. In the lateral cut, frontal is blue and sphenoid is amber.",
        "keyPoints": [
          "Frontal, ethmoid, maxillary, and sphenoid.",
          "Frontal sits above the eyes; sphenoid lies behind them, the most posterior.",
          "Maxillary sinuses: below the orbits, the largest group."
        ]
      },
      "interaction:rtg-2026:m25:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Recall lesson 1. Which facial bone holds the upper teeth?",
        "help": "It is the upper jawbone, which does not move.",
        "feedback": {
          "correct": "Yes: the maxilla holds the upper teeth and gives its name to the sinus inside it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Recall lesson 1. Which facial bone holds the upper teeth?",
        "options": {
          "option:rtg-2026:m25:aula-04:i1:a": {
            "label": "The frontal",
            "explanation": "The frontal forms the forehead and belongs to the cranium."
          },
          "option:rtg-2026:m25:aula-04:i1:b": {
            "label": "The maxilla",
            "explanation": "Yes: the maxilla holds the upper teeth and gives its name to the sinus inside it."
          },
          "option:rtg-2026:m25:aula-04:i1:c": {
            "label": "The mandible",
            "explanation": "The mandible holds the lower teeth."
          },
          "option:rtg-2026:m25:aula-04:i1:d": {
            "label": "The zygomatic",
            "explanation": "The zygomatic forms the cheek and does not hold teeth."
          }
        }
      },
      "interaction:rtg-2026:m25:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label three parts of the frontal facial diagram by tapping the tag and the dot.",
        "help": "Start with the group high up above the eyes.",
        "feedback": {
          "correct": "That's it: you found all three sinus groups visible from the front.",
          "incorrect": "One or more points are out of place: review where each group sits from top to bottom."
        },
        "prompt": "Label three parts of the frontal facial diagram by tapping the tag and the dot.",
        "points": {
          "point:rtg-2026:m25:aula-04:i2:1": "front view, the upper blue lobe above the eye",
          "point:rtg-2026:m25:aula-04:i2:2": "front view, the cyan cells beside the nose near the eye",
          "point:rtg-2026:m25:aula-04:i2:3": "front view, the lower blue mass below the eye"
        },
        "labels": {
          "label:rtg-2026:m25:aula-04:i2:2": "Ethmoid sinus",
          "label:rtg-2026:m25:aula-04:i2:1": "Frontal sinus",
          "label:rtg-2026:m25:aula-04:i2:3": "Maxillary sinus"
        }
      },
      "interaction:rtg-2026:m25:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the sentence using words from the bank.",
        "help": "One sits above the eyebrows and the other sits below the orbits.",
        "feedback": {
          "correct": "Yes: the frontal sinus sits above the eyes in the frontal bone, and the maxillary sinus below the orbits is the largest.",
          "incorrect": "Think about which group sits in the forehead bone and which one sits below the orbits as the largest of the four."
        },
        "prompt": "Complete the sentence using words from the bank.",
        "segments": [
          "The ",
          " sinus sits above the eyes, and the ",
          " sinus is the largest of the four."
        ],
        "tokens": {
          "token:rtg-2026:m25:aula-04:i3:3": "ethmoid",
          "token:rtg-2026:m25:aula-04:i3:4": "sphenoid",
          "token:rtg-2026:m25:aula-04:i3:2": "maxillary",
          "token:rtg-2026:m25:aula-04:i3:1": "frontal"
        }
      },
      "interaction:rtg-2026:m25:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about the paranasal sinuses.",
        "help": "Match each sinus group to its bone and position.",
        "feedback": {
          "correct": "You separated the accurate statements from the swapped sinus groups.",
          "incorrect": "Reread the concept: each group has its own bone, location, and size."
        },
        "prompt": "Judge each statement about the paranasal sinuses.",
        "statements": {
          "statement:rtg-2026:m25:aula-04:i4:1": {
            "text": "The sphenoid sinus sits on the midline, inside the sphenoid body.",
            "explanation": "True: it sits centrally inside the body of the sphenoid bone, behind the eyes."
          },
          "statement:rtg-2026:m25:aula-04:i4:2": {
            "text": "The maxillary sinuses are the smallest of the four sinus groups.",
            "explanation": "False: the maxillary sinuses, located below the orbits, are the largest of the four."
          },
          "statement:rtg-2026:m25:aula-04:i4:3": {
            "text": "The ethmoid sinuses are small chambers on each side of the ethmoid.",
            "explanation": "True: the ethmoid group consists of several small chambers rather than one single cavity."
          },
          "statement:rtg-2026:m25:aula-04:i4:4": {
            "text": "The frontal sinus lies inside the maxilla, below the orbits.",
            "explanation": "False: the frontal sinus sits inside the frontal bone, above the eyebrows."
          }
        }
      },
      "interaction:rtg-2026:m25:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: A sinus order focuses on the largest of the four groups. Duda wants to see where it sits: tap one of them on the front view.",
        "help": "Recall which of the four groups the concept calls the largest.",
        "feedback": {
          "correct": "Yes: the maxillary sinuses sit below the orbits and are the largest of the four groups.",
          "incorrect": "That group is not the largest: recall which group is largest and where it lies relative to the orbits."
        },
        "prompt": "A sinus order focuses on the largest of the four groups. Duda wants to see where it sits: tap one of them on the front view.",
        "regions": {
          "region:rtg-2026:m25:aula-04:i5:1": "Frontal sinus",
          "region:rtg-2026:m25:aula-04:i5:2": "Ethmoid sinus",
          "region:rtg-2026:m25:aula-04:i5:3": "Maxillary sinus"
        }
      },
      "step:rtg-2026:m25:aula-04:fecho": {
        "kind": "presentation",
        "title": "The sinus map",
        "body": "You can locate the frontal, ethmoid, maxillary, and sphenoid sinuses and the orbit on a diagram, from front to back.",
        "dialogue": {
          "lines": [
            {
              "text": "Knowing where each sinus sits already helps you see what an imaging order covers."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m25:aula-05": {
      "step:rtg-2026:m25:aula-05:abertura": {
        "kind": "presentation",
        "title": "Portable Radiography at the Bedside",
        "body": "Today you will be able to organize a bedside exam: who steps away, alignment, where you stand, and announcing exposure.",
        "dialogue": {
          "setting": "Simulated hospital ward",
          "lines": [
            {
              "text": "Excuse me, is that x-ray unit coming right up to my neighbor's bed? I can't leave mine.",
              "name": "Mr. Jorge"
            },
            {
              "text": "It is, with no exam room or shielded wall. Out here, protection depends on the routine of the person running the exam."
            },
            {
              "text": "Where do you start when the exam comes to the patient?"
            }
          ]
        }
      },
      "step:rtg-2026:m25:aula-05:conceito": {
        "kind": "presentation",
        "title": "At the bedside, you organize protection",
        "body": "At the bedside, there is no exam room or shielded wall. First, ask visitors and nonessential staff to step away; anyone who must stay nearby wears the protection required by facility policy. Anyone who cannot leave stays as far away as possible, with the beam aimed elsewhere. Next, place the detector behind the patient and align the tube. Collimate the field to the ordered region. Step away from the unit and beam wearing required protection: about 2 m is a common distance, following facility policy. Finally, verify no one is in the beam and announce the exposure.",
        "keyPoints": [
          "Ask nonessential people to step away; protect anyone who cannot leave.",
          "Place the detector behind the patient, aligned with the tube.",
          "Verify no one is in the beam, and only then announce exposure."
        ]
      },
      "interaction:rtg-2026:m25:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Recall M08. For a bedside AP chest radiograph, how is a patient positioned if they cannot stand?",
        "help": "Think about what the patient can safely do and where their back goes.",
        "feedback": {
          "correct": "Yes: seated as upright as their condition allows, with their back against the receptor.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Recall M08. For a bedside AP chest radiograph, how is a patient positioned if they cannot stand?",
        "options": {
          "option:rtg-2026:m25:aula-05:i1:a": {
            "label": "Lying prone with the chest pressed against the receptor",
            "explanation": "Lying prone places the chest against the receptor like a PA; for an AP, the back rests against it."
          },
          "option:rtg-2026:m25:aula-05:i1:b": {
            "label": "Standing with support and arms raised above the head",
            "explanation": "This patient cannot stand, and raised arms belong to a lateral projection."
          },
          "option:rtg-2026:m25:aula-05:i1:c": {
            "label": "Seated as upright as possible, back against the receptor",
            "explanation": "Yes: seated as upright as their condition allows, with their back against the receptor."
          },
          "option:rtg-2026:m25:aula-05:i1:d": {
            "label": "Lying on one side with the beam passing side to side",
            "explanation": "A side-to-side beam path is a lateral projection, not an AP."
          }
        }
      },
      "interaction:rtg-2026:m25:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Before a bedside exposure, sort each person based on what the concept recommends.",
        "help": "Anyone with a role or who cannot leave stays; everyone else steps away.",
        "feedback": {
          "correct": "You separated who steps away from who stays protected: facility policy defines the shielding for each person.",
          "incorrect": "Ask whether each person has a role or cannot leave: only people who stay need protection."
        },
        "prompt": "Before a bedside exposure, sort each person based on what the concept recommends.",
        "categories": {
          "group:rtg-2026:m25:aula-05:i2:a": "Steps away from the area",
          "group:rtg-2026:m25:aula-05:i2:b": "Stays, with protection"
        },
        "items": {
          "item:rtg-2026:m25:aula-05:i2:2": "Staff member passing by with no role in the exam",
          "item:rtg-2026:m25:aula-05:i2:4": "Patient in the next bed who cannot leave",
          "item:rtg-2026:m25:aula-05:i2:3": "Staff member who must stay near the bed",
          "item:rtg-2026:m25:aula-05:i2:1": "Family member visiting the patient"
        }
      },
      "interaction:rtg-2026:m25:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the bedside exam steps in the order taught in this lesson.",
        "help": "The announcement comes right after confirming no one is in the beam.",
        "feedback": {
          "correct": "In order: clear nonessential people, align, collimate, step back, and only then announce the exposure.",
          "incorrect": "Reread the concept: the final check and announcement come last, and collimation happens before you step back."
        },
        "prompt": "Put the bedside exam steps in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:m25:aula-05:i3:2": "Place the detector behind the patient and align the tube",
          "item:rtg-2026:m25:aula-05:i3:1": "Ask visitors and nonessential staff to step away",
          "item:rtg-2026:m25:aula-05:i3:5": "Verify no one is in the beam and announce exposure",
          "item:rtg-2026:m25:aula-05:i3:3": "Collimate the field to the ordered region",
          "item:rtg-2026:m25:aula-05:i3:4": "Step away from the unit and beam with protection"
        }
      },
      "interaction:rtg-2026:m25:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Spot the risks: Tap every safety hazard you spot at the bedside at the moment of exposure.",
        "help": "Look for someone standing near the patient unnecessarily or in the direction the beam points.",
        "feedback": {
          "correct": "That's it: you spotted who is too close or in the path of the beam and left the proper setup untouched.",
          "incorrect": "Revisit the scene: you missed someone too close or in the beam path, or you tapped part of the proper setup."
        },
        "prompt": "Tap every safety hazard you spot at the bedside at the moment of exposure.",
        "regions": {
          "region:rtg-2026:m25:aula-05:i4:1": {
            "label": "Tube aligned with the detector",
            "explanation": "The tube aims at the ordered region and the detector behind the patient: that is the expected setup, not a hazard."
          },
          "region:rtg-2026:m25:aula-05:i4:2": {
            "label": "Unshielded person at the head of bed",
            "explanation": "This person is close to the patient without shielding, and the dashed lines show scatter radiation reaching them. Without a role, they step away before exposure."
          },
          "region:rtg-2026:m25:aula-05:i4:3": {
            "label": "Shielded operator behind the unit",
            "explanation": "Away from the unit and beam with facility-required protection is where the operator belongs; about 2 m is common, following facility policy."
          },
          "region:rtg-2026:m25:aula-05:i4:4": {
            "label": "Next bed in the path of the beam",
            "explanation": "The patient in the next bed cannot leave: call on team support for distance, aiming the beam away, and a barrier if required by facility policy."
          },
          "region:rtg-2026:m25:aula-05:i4:5": {
            "label": "Detector behind the patient",
            "explanation": "The detector behind the patient, aligned with the tube, is part of the expected setup and not a hazard."
          }
        }
      },
      "interaction:rtg-2026:m25:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Mr. Jorge is in the next bed with his daughter beside him. Guide the conversation before his neighbor's exam.",
        "help": "Someone who cannot leave and a visitor with no role are handled differently.",
        "feedback": {
          "correct": "That's it: you explained how we protect someone who cannot leave and asked a visitor with no role to step away.",
          "incorrect": "Review the conversation: someone who cannot leave is protected with team support, while anyone without a role steps away."
        },
        "prompt": "Mr. Jorge is in the next bed with his daughter beside him. Guide the conversation before his neighbor's exam.",
        "name": "Mr. Jorge",
        "turns": {
          "turn:rtg-2026:m25:aula-05:i5:1": {
            "line": "They're doing an x-ray on the bed next door and I can't leave mine. What changes for me?",
            "options": {
              "option:rtg-2026:m25:aula-05:i5:1a": {
                "label": "Don't worry, the beam never reaches the next bed under any circumstance.",
                "reply": "Oh, then I guess I don't need to worry about anything at all."
              },
              "option:rtg-2026:m25:aula-05:i5:1b": {
                "label": "I'll get the team: we'll aim the beam away and keep you at a distance.",
                "reply": "Got it, so the team will take care of how the unit is positioned."
              },
              "option:rtg-2026:m25:aula-05:i5:1c": {
                "label": "You will get the same exposure as your neighbor, with no difference at all.",
                "reply": "Hmm, that makes me nervous. What happens now?"
              }
            }
          },
          "turn:rtg-2026:m25:aula-05:i5:2": {
            "line": "My daughter is sitting here with me. Does she need to step out too?",
            "options": {
              "option:rtg-2026:m25:aula-05:i5:2a": {
                "label": "Yes, I'll ask her to step out and call her when done.",
                "reply": "Okay, she will wait outside until you let us know."
              },
              "option:rtg-2026:m25:aula-05:i5:2b": {
                "label": "No, she can stay beside you as long as she turns her back to the unit.",
                "reply": "Okay, then she'll stay here with her back turned to the unit."
              }
            }
          }
        }
      },
      "step:rtg-2026:m25:aula-05:fecho": {
        "kind": "presentation",
        "title": "From bedside to announcement",
        "body": "You can organize a bedside exam: clear nonessential people, protect anyone who cannot leave, align, collimate, step back, and announce before exposing.",
        "dialogue": {
          "lines": [
            {
              "text": "Without a shielded room, your routine is your barrier."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m25:aula-06": {
      "step:rtg-2026:m25:aula-06:abertura": {
        "kind": "presentation",
        "title": "Trauma: Imaging Without Moving",
        "body": "Today you will be able to set up imaging with the collar and backboard in place while the team leads.",
        "dialogue": {
          "setting": "Simulated trauma bay",
          "lines": [
            {
              "text": "A trauma patient has arrived on a backboard wearing a cervical collar. The medical team coordinates care."
            },
            {
              "text": "Should I help turn the patient so the image comes out clearer?"
            },
            {
              "text": "Before touching anything, ask who makes that call."
            },
            {
              "text": "What is your role in this scene, Duda?"
            }
          ]
        }
      },
      "step:rtg-2026:m25:aula-06:conceito": {
        "kind": "presentation",
        "title": "Move the equipment, not the patient",
        "body": "In trauma, the medical team coordinates care and decides when the patient may be moved. The cervical collar and backboard stay in place: you do not remove them, and the image is acquired through them. Instead of turning the patient, you move the equipment: the tube sits on one side with a horizontal beam, and the detector stands upright on the other, beside the shoulder. The diagram shows the supine patient in perspective: the collar is the light ring around the neck, and the backboard lies underneath. Before exposing, call out loudly so nonessential people step away.",
        "keyPoints": [
          "The team decides when the patient may be moved.",
          "The cervical collar and backboard stay in place.",
          "Move the tube and detector, not the patient."
        ]
      },
      "interaction:rtg-2026:m25:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Recall the previous lesson. How is a neighboring bed patient who cannot leave protected?",
        "help": "Think about beam direction and distance.",
        "feedback": {
          "correct": "Yes: aim the beam elsewhere and keep maximum distance, supported by the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Recall the previous lesson. How is a neighboring bed patient who cannot leave protected?",
        "options": {
          "option:rtg-2026:m25:aula-06:i1:a": {
            "label": "They get a warning and turn their back to the tube",
            "explanation": "Turning their back is not a lesson measure; protection relies on distance and beam direction."
          },
          "option:rtg-2026:m25:aula-06:i1:b": {
            "label": "The neighbor leaves the room on their own without help",
            "explanation": "A patient who cannot leave is not moved independently; care is coordinated with the team."
          },
          "option:rtg-2026:m25:aula-06:i1:c": {
            "label": "Nothing changes because the beam is too small to matter",
            "explanation": "Someone who cannot leave still needs protection: aim the beam away and maximize distance."
          },
          "option:rtg-2026:m25:aula-06:i1:d": {
            "label": "Aim the beam away and keep them as far back as possible",
            "explanation": "Yes: aim the beam elsewhere and keep maximum distance, supported by the team."
          }
        }
      },
      "interaction:rtg-2026:m25:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: In the diagram, the patient lies supine on a backboard with a cervical collar on. Tap the part that receives the horizontal beam after it passes through the neck.",
        "help": "The beam leaves the tube; look at what catches it on the opposite side.",
        "feedback": {
          "correct": "Yes: the detector stands upright on the side opposite the tube and receives the horizontal beam.",
          "incorrect": "That part does not receive the beam after the neck: look for what stands upright on the other side of the patient."
        },
        "prompt": "In the diagram, the patient lies supine on a backboard with a cervical collar on. Tap the part that receives the horizontal beam after it passes through the neck.",
        "regions": {
          "region:rtg-2026:m25:aula-06:i2:1": "Cervical collar",
          "region:rtg-2026:m25:aula-06:i2:2": "X-ray tube",
          "region:rtg-2026:m25:aula-06:i2:3": "Horizontal beam",
          "region:rtg-2026:m25:aula-06:i2:4": "Upright detector"
        }
      },
      "interaction:rtg-2026:m25:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each part of the trauma setup to what happens with it.",
        "help": "Which items stay still and which ones move?",
        "feedback": {
          "correct": "You matched each part to its role: the patient stays still while the equipment moves.",
          "incorrect": "Reread the concept: collar and backboard stay put, while the tube and detector are adjusted."
        },
        "prompt": "Match each part of the trauma setup to what happens with it.",
        "pairs": {
          "pair:rtg-2026:m25:aula-06:i3:1": {
            "left": "Cervical collar",
            "right": "Stays in place until the team decides"
          },
          "pair:rtg-2026:m25:aula-06:i3:2": {
            "left": "Backboard",
            "right": "Remains underneath the patient during imaging"
          },
          "pair:rtg-2026:m25:aula-06:i3:3": {
            "left": "X-ray tube",
            "right": "Positioned on one side with a horizontal beam"
          },
          "pair:rtg-2026:m25:aula-06:i3:4": {
            "left": "Upright detector",
            "right": "Placed on the opposite side to receive the beam"
          }
        }
      },
      "interaction:rtg-2026:m25:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda is anxious in the trauma bay. Guide the conversation carefully.",
        "help": "In trauma, the medical team decides whether the patient is moved.",
        "feedback": {
          "correct": "That's it: collar and patient movement belong to the team, while you adjust the equipment and announce before exposing.",
          "incorrect": "Review all three points: collar removal, patient movement, and the exposure callout are coordinated with the team, never improvised alone."
        },
        "prompt": "Duda is anxious in the trauma bay. Guide the conversation carefully.",
        "turns": {
          "turn:rtg-2026:m25:aula-06:i4:1": {
            "line": "The patient is wearing a collar, and the image might look clearer without it. Should I remove it?",
            "options": {
              "option:rtg-2026:m25:aula-06:i4:1a": {
                "label": "Take it off just for a moment and put it back on before exposing.",
                "reply": "Okay, I'll slip it off quickly and put it back on."
              },
              "option:rtg-2026:m25:aula-06:i4:1b": {
                "label": "No: the collar stays on, and the team decides about it.",
                "reply": "Got it, the collar stays where it is."
              },
              "option:rtg-2026:m25:aula-06:i4:1c": {
                "label": "Loosen it just a little so the neck shows up more clearly.",
                "reply": "Sure, then I'll loosen it just a tiny bit."
              }
            }
          },
          "turn:rtg-2026:m25:aula-06:i4:2": {
            "line": "What if their position gets in the way of the detector? Should I turn the patient slightly?",
            "options": {
              "option:rtg-2026:m25:aula-06:i4:2a": {
                "label": "Turn them slowly, just a bit, and let the team check later to save time.",
                "reply": "Okay, I'll turn them slowly then."
              },
              "option:rtg-2026:m25:aula-06:i4:2b": {
                "label": "Ask the patient to adjust their own position if they feel able to move.",
                "reply": "Hmm, then I'll ask them to shift over."
              },
              "option:rtg-2026:m25:aula-06:i4:2c": {
                "label": "We don't turn them: alert the team and move the tube and detector.",
                "reply": "Sounds good, I'll alert the team and move the equipment."
              }
            }
          },
          "turn:rtg-2026:m25:aula-06:i4:3": {
            "line": "And right before we expose, what do we do?",
            "options": {
              "option:rtg-2026:m25:aula-06:i4:3a": {
                "label": "Call out loudly so anyone not needed can step away.",
                "reply": "Okay, I'll announce loudly to the whole bay."
              },
              "option:rtg-2026:m25:aula-06:i4:3b": {
                "label": "Expose right away since the team is standing around the bed anyway.",
                "reply": "Then I'll expose immediately."
              },
              "option:rtg-2026:m25:aula-06:i4:3c": {
                "label": "Wait for complete silence in the bay without alerting anyone.",
                "reply": "Hmm, then I'll wait until everyone goes quiet."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m25:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each trauma bay action: does it belong to you in supervised simulation, or to the team?",
        "help": "Decisions about the patient's body do not belong to the student.",
        "feedback": {
          "correct": "You separated actions that prepare the image from decisions about moving the patient.",
          "incorrect": "Ask whether each action sets up the equipment or makes a decision about the patient's body."
        },
        "prompt": "Sort each trauma bay action: does it belong to you in supervised simulation, or to the team?",
        "categories": {
          "group:rtg-2026:m25:aula-06:i5:a": "Student's role",
          "group:rtg-2026:m25:aula-06:i5:b": "Team's role"
        },
        "items": {
          "item:rtg-2026:m25:aula-06:i5:1": "Announce loudly before the exposure",
          "item:rtg-2026:m25:aula-06:i5:3": "Remove the cervical collar",
          "item:rtg-2026:m25:aula-06:i5:4": "Decide when the patient may be moved",
          "item:rtg-2026:m25:aula-06:i5:2": "Set up the tube and detector with the patient still"
        }
      },
      "step:rtg-2026:m25:aula-06:fecho": {
        "kind": "presentation",
        "title": "Imaging without moving",
        "body": "You can set up a horizontal-beam layout without moving the patient, leave the collar and backboard in place, and announce before exposing with the team leading.",
        "dialogue": {
          "lines": [
            {
              "text": "In trauma, the patient stays still and the team leads."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m25:aula-01:c1": {
      "prompt": "Which bone forms the back of the cranium in a lateral view?",
      "options": {
        "option:rtg-2026:m25:aula-01:c1:a": "The occipital",
        "option:rtg-2026:m25:aula-01:c1:b": "The frontal",
        "option:rtg-2026:m25:aula-01:c1:c": "The zygomatic",
        "option:rtg-2026:m25:aula-01:c1:d": "The mandible"
      },
      "feedback": {
        "correct": "Yes: the occipital bone closes the cranium at the back.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m25:aula-01:c2": {
      "prompt": "Which of these bones belongs to the face?",
      "options": {
        "option:rtg-2026:m25:aula-01:c2:a": "The temporal",
        "option:rtg-2026:m25:aula-01:c2:b": "The maxilla",
        "option:rtg-2026:m25:aula-01:c2:c": "The sphenoid",
        "option:rtg-2026:m25:aula-01:c2:d": "The parietal"
      },
      "feedback": {
        "correct": "Yes: the maxilla holds the upper teeth and belongs to the facial bones.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m25:aula-02:c1": {
      "prompt": "Which line runs from the outer canthus of the eye to the center of the external acoustic meatus?",
      "options": {
        "option:rtg-2026:m25:aula-02:c1:a": "The interpupillary line",
        "option:rtg-2026:m25:aula-02:c1:b": "The infraorbitomeatal line",
        "option:rtg-2026:m25:aula-02:c1:c": "The orbitomeatal line",
        "option:rtg-2026:m25:aula-02:c1:d": "The midsagittal plane"
      },
      "feedback": {
        "correct": "Yes: it starts at the outer canthus of the eye and runs to the meatus.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m25:aula-02:c2": {
      "prompt": "Which reference connects both pupils?",
      "options": {
        "option:rtg-2026:m25:aula-02:c2:a": "The orbitomeatal line",
        "option:rtg-2026:m25:aula-02:c2:b": "The midsagittal plane",
        "option:rtg-2026:m25:aula-02:c2:c": "The infraorbitomeatal line",
        "option:rtg-2026:m25:aula-02:c2:d": "The interpupillary line"
      },
      "feedback": {
        "correct": "Yes: the interpupillary line connects both pupils.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m25:aula-03:c1": {
      "prompt": "A skull radiograph shows both halves superimposed and the face turned to one side. Which projection does it suggest?",
      "options": {
        "option:rtg-2026:m25:aula-03:c1:a": "Frontal, PA projection",
        "option:rtg-2026:m25:aula-03:c1:b": "Lateral, side-to-side",
        "option:rtg-2026:m25:aula-03:c1:c": "Frontal, with a rotated head",
        "option:rtg-2026:m25:aula-03:c1:d": "Impossible to tell without a label"
      },
      "feedback": {
        "correct": "Yes: superimposed halves and the face turned to one side suggest a lateral projection.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m25:aula-03:c2": {
      "prompt": "In a lateral description, the orbital roofs appear separated, one above the other. What does this indicate?",
      "options": {
        "option:rtg-2026:m25:aula-03:c2:a": "No head rotation",
        "option:rtg-2026:m25:aula-03:c2:b": "Rotated head",
        "option:rtg-2026:m25:aula-03:c2:c": "Tilted head",
        "option:rtg-2026:m25:aula-03:c2:d": "No head tilt"
      },
      "feedback": {
        "correct": "Yes: orbital roofs out of superimposition point to head tilt.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m25:aula-04:c1": {
      "prompt": "Which sinus group sits inside the frontal bone, above the eyebrows?",
      "options": {
        "option:rtg-2026:m25:aula-04:c1:a": "The ethmoid sinuses",
        "option:rtg-2026:m25:aula-04:c1:b": "The maxillary sinuses",
        "option:rtg-2026:m25:aula-04:c1:c": "The sphenoid sinus",
        "option:rtg-2026:m25:aula-04:c1:d": "The frontal sinus"
      },
      "feedback": {
        "correct": "Yes: the frontal sinus sits inside the frontal bone.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m25:aula-04:c2": {
      "prompt": "The orbit is the bony socket for which structure?",
      "options": {
        "option:rtg-2026:m25:aula-04:c2:a": "The eye",
        "option:rtg-2026:m25:aula-04:c2:b": "The ear",
        "option:rtg-2026:m25:aula-04:c2:c": "The nose",
        "option:rtg-2026:m25:aula-04:c2:d": "The tongue"
      },
      "feedback": {
        "correct": "Yes: the orbit is the bony socket that holds the eye.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m25:aula-05:c1": {
      "prompt": "Before exposing at the bedside, what is your final check?",
      "options": {
        "option:rtg-2026:m25:aula-05:c1:a": "That the field is opened as wide as possible",
        "option:rtg-2026:m25:aula-05:c1:b": "That the detector is still in its carrying sleeve",
        "option:rtg-2026:m25:aula-05:c1:c": "That no one is in the beam, then announce",
        "option:rtg-2026:m25:aula-05:c1:d": "That visitors are gathered around the bed"
      },
      "feedback": {
        "correct": "Yes: the final check is confirming the beam path is clear, followed by the announcement.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m25:aula-05:c2": {
      "prompt": "Where does the operator stand during a bedside exposure?",
      "options": {
        "option:rtg-2026:m25:aula-05:c2:a": "Away from the unit and out of the beam",
        "option:rtg-2026:m25:aula-05:c2:b": "Right beside the tube to watch the field up close",
        "option:rtg-2026:m25:aula-05:c2:c": "Behind the detector to hold it steady in place",
        "option:rtg-2026:m25:aula-05:c2:d": "At the bedside with one hand on the patient's shoulder"
      },
      "feedback": {
        "correct": "Yes: away from the unit and out of the beam, using the protection and distance defined by facility policy.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m25:aula-06:c1": {
      "prompt": "In a trauma exam with a cervical collar and backboard, what do you do with the collar?",
      "options": {
        "option:rtg-2026:m25:aula-06:c1:a": "Remove it only during exposure, then put it back",
        "option:rtg-2026:m25:aula-06:c1:b": "Leave it on; the team decides if it comes off",
        "option:rtg-2026:m25:aula-06:c1:c": "Loosen it so the image comes out sharper",
        "option:rtg-2026:m25:aula-06:c1:d": "Remove it if the patient seems calm"
      },
      "feedback": {
        "correct": "Yes: the collar stays in place and the team decides when it may be removed.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m25:aula-06:c2": {
      "prompt": "To acquire the image without turning the patient, how is the equipment arranged?",
      "options": {
        "option:rtg-2026:m25:aula-06:c2:a": "Patient turned sideways, tube overhead, detector under the board",
        "option:rtg-2026:m25:aula-06:c2:b": "Tube overhead and detector standing upright beside the head",
        "option:rtg-2026:m25:aula-06:c2:c": "Patient standing upright with the detector behind their back",
        "option:rtg-2026:m25:aula-06:c2:d": "Tube on one side horizontally, upright detector on the other"
      },
      "feedback": {
        "correct": "Yes: the equipment is arranged around the still patient.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m25:aula-01": {
      "hook": "Finish the sentence: the bone that forms the forehead is the...",
      "guided": {
        "prompt": "Which bone forms the forehead?",
        "options": {
          "option:rtg-2026:m25:aula-01:rg:a": "The occipital",
          "option:rtg-2026:m25:aula-01:rg:b": "The temporal",
          "option:rtg-2026:m25:aula-01:rg:c": "The maxilla",
          "option:rtg-2026:m25:aula-01:rg:d": "The frontal"
        },
        "feedback": {
          "correct": "Yes: the frontal bone forms the forehead at the front of the cranium.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Caio removes the mandible from the skull model. Which bone still holds the remaining teeth?",
        "options": {
          "option:rtg-2026:m25:aula-01:rt:a": "The frontal",
          "option:rtg-2026:m25:aula-01:rt:b": "The maxilla",
          "option:rtg-2026:m25:aula-01:rt:c": "The zygomatic",
          "option:rtg-2026:m25:aula-01:rt:d": "The parietal"
        },
        "feedback": {
          "correct": "Yes: without the mandible, the upper teeth anchored in the maxilla remain.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m25:aula-02": {
      "hook": "Finish the sentence: the plane that divides the head into right and left is the...",
      "guided": {
        "prompt": "Which plane divides the head into right and left halves?",
        "options": {
          "option:rtg-2026:m25:aula-02:rg:a": "The midsagittal plane",
          "option:rtg-2026:m25:aula-02:rg:b": "The coronal plane",
          "option:rtg-2026:m25:aula-02:rg:c": "The axial plane",
          "option:rtg-2026:m25:aula-02:rg:d": "The interpupillary line"
        },
        "feedback": {
          "correct": "Yes: the midsagittal plane separates right from left.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Caio describes a line that starts at the inferior orbital margin and reaches the meatus. Which line is he naming?",
        "options": {
          "option:rtg-2026:m25:aula-02:rt:a": "The orbitomeatal line",
          "option:rtg-2026:m25:aula-02:rt:b": "The interpupillary line",
          "option:rtg-2026:m25:aula-02:rt:c": "The infraorbitomeatal line",
          "option:rtg-2026:m25:aula-02:rt:d": "The midsagittal plane"
        },
        "feedback": {
          "correct": "Yes: the infraorbitomeatal line starts at the inferior orbital margin.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m25:aula-03": {
      "hook": "Finish the sentence: superimposed orbital roofs indicate...",
      "guided": {
        "prompt": "In a lateral description, the orbital roofs are superimposed. What does this indicate?",
        "options": {
          "option:rtg-2026:m25:aula-03:rg:a": "No head rotation",
          "option:rtg-2026:m25:aula-03:rg:b": "No head tilt",
          "option:rtg-2026:m25:aula-03:rg:c": "Rotated head",
          "option:rtg-2026:m25:aula-03:rg:d": "Flexed head"
        },
        "feedback": {
          "correct": "Yes: superimposed orbital roofs indicate no head tilt.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "An image description reads: midline centered and both orbits symmetrical. Which projection does it suggest?",
        "options": {
          "option:rtg-2026:m25:aula-03:rt:a": "Frontal, PA projection",
          "option:rtg-2026:m25:aula-03:rt:b": "Lateral, face turned sideways",
          "option:rtg-2026:m25:aula-03:rt:c": "Lateral, with head tilt",
          "option:rtg-2026:m25:aula-03:rt:d": "Lateral, with head rotation"
        },
        "feedback": {
          "correct": "Yes: a centered midline and symmetrical halves suggest a frontal projection.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m25:aula-04": {
      "hook": "Finish the sentence: the sinus behind the eyes, on the midline, lies inside the...",
      "guided": {
        "prompt": "The sphenoid sinus lies inside which bone?",
        "options": {
          "option:rtg-2026:m25:aula-04:rg:a": "The frontal",
          "option:rtg-2026:m25:aula-04:rg:b": "The ethmoid",
          "option:rtg-2026:m25:aula-04:rg:c": "The sphenoid",
          "option:rtg-2026:m25:aula-04:rg:d": "The maxilla"
        },
        "feedback": {
          "correct": "Yes: the sphenoid sinus sits inside the body of the sphenoid bone.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "On the frontal diagram, the small chambers lined up between the two orbits near the midline belong to which group?",
        "options": {
          "option:rtg-2026:m25:aula-04:rt:a": "Ethmoid",
          "option:rtg-2026:m25:aula-04:rt:b": "Frontal",
          "option:rtg-2026:m25:aula-04:rt:c": "Maxillary",
          "option:rtg-2026:m25:aula-04:rt:d": "Sphenoid"
        },
        "feedback": {
          "correct": "Yes: the small chambers lined up near the midline are the ethmoid sinuses.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m25:aula-05": {
      "hook": "Finish the sentence: anyone who does not need to stay near the bed...",
      "guided": {
        "prompt": "What do you ask visitors to do before a bedside exposure?",
        "options": {
          "option:rtg-2026:m25:aula-05:rg:a": "Hold the detector steady in place",
          "option:rtg-2026:m25:aula-05:rg:b": "Step away from the area during exposure",
          "option:rtg-2026:m25:aula-05:rg:c": "Stand beside the x-ray tube",
          "option:rtg-2026:m25:aula-05:rg:d": "Stand directly behind the detector"
        },
        "feedback": {
          "correct": "Yes: anyone without a role steps away from the area during exposure.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A patient in the neighboring bed cannot leave. What should the student do?",
        "options": {
          "option:rtg-2026:m25:aula-05:rt:a": "Nothing, since a neighboring patient faces no risk",
          "option:rtg-2026:m25:aula-05:rt:b": "Ask them to turn their back toward the tube",
          "option:rtg-2026:m25:aula-05:rt:c": "Rush the exposure without notifying ward staff",
          "option:rtg-2026:m25:aula-05:rt:d": "Ask the team for help: aim away, keep distance"
        },
        "feedback": {
          "correct": "Yes: aim the beam away, maximize distance, and let the team decide any further barrier.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m25:aula-06": {
      "hook": "Finish the sentence: the people who decide when a trauma patient may be moved are...",
      "guided": {
        "prompt": "Who decides when a trauma patient may be moved?",
        "options": {
          "option:rtg-2026:m25:aula-06:rg:a": "The student, if the patient seems stable",
          "option:rtg-2026:m25:aula-06:rg:b": "The patient themselves, if they say they can",
          "option:rtg-2026:m25:aula-06:rg:c": "The medical team coordinating care",
          "option:rtg-2026:m25:aula-06:rg:d": "Whoever is standing closest to the backboard"
        },
        "feedback": {
          "correct": "Yes: the medical team decides when the patient may be moved.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "The upright detector sits opposite the tube, but alignment is slightly off. What do you move?",
        "options": {
          "option:rtg-2026:m25:aula-06:rt:a": "The equipment, not the patient",
          "option:rtg-2026:m25:aula-06:rt:b": "The patient, just a little",
          "option:rtg-2026:m25:aula-06:rt:c": "The collar, to straighten the head",
          "option:rtg-2026:m25:aula-06:rt:d": "The backboard, to improve alignment"
        },
        "feedback": {
          "correct": "Yes: you adjust the equipment while keeping the patient still.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
