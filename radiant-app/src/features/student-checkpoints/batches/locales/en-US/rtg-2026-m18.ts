// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M18_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m18",
  "unitId": "unit:rtg-2026:m18",
  "contentVersion": "rtg-2026-m18-v1",
  "locale": "en-US",
  "materialSha256": "c1a55dce0cd13357bbe29252cdfa8e3cc16e24ba9f75c2e07b228ea835067c81",
  "presentation": {
    "title": "Skeleton, Joints, and Surface Landmarks",
    "description": "The skeletal names positioning relies on: axial and appendicular groups, long bones, spine regions, joints, and trunk and pelvis landmarks, announcing before touching.",
    "unitTitle": "Skeleton, Joints, and Surface Landmarks",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Skeleton, Joints, and Surface Landmarks."
    }
  },
  "activities": {
    "activity:rtg-2026:m18:aula-01": {
      "step:rtg-2026:m18:aula-01:abertura": {
        "kind": "presentation",
        "title": "Axial and Appendicular Skeletons",
        "body": "Today you will sort bones into the axial and appendicular skeletons and state what each group does.",
        "dialogue": {
          "setting": "Teaching lab",
          "lines": [
            {
              "text": "Caio brought in a model skeleton. I know plenty of bone names, but I don't know how to organize them all."
            },
            {
              "text": "Today the skeleton comes in two boxes, and every single bone fits into one of them."
            },
            {
              "text": "What rule decides which box each bone belongs in? Let's find out together."
            }
          ]
        }
      },
      "step:rtg-2026:m18:aula-01:conceito": {
        "kind": "presentation",
        "title": "Axis and limbs",
        "body": "The skeleton has two divisions. The axial skeleton forms the body's axis: the skull, vertebral column (including sacrum and coccyx), and thoracic cage with the ribs and sternum. It protects the brain, spinal cord, heart, and lungs. The appendicular skeleton groups the limb bones and the girdles that attach each limb to the axial skeleton. In the figure, the axis appears in blue tones, and the limbs and girdles appear in amber.",
        "keyPoints": [
          "Axial: skull, spine, and thoracic cage.",
          "Appendicular: limbs and girdles.",
          "The sacrum is part of the spine, so it belongs to the axis."
        ]
      },
      "interaction:rtg-2026:m18:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Think back to M02. Which term describes what is closer to the body's midline?",
        "help": "Think of the pair of terms that contrasts the center of the body with its side.",
        "feedback": {
          "correct": "Medial means closer to the body's midline, and lateral means closer to the side.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Think back to M02. Which term describes what is closer to the body's midline?",
        "options": {
          "option:rtg-2026:m18:aula-01:i1:a": {
            "label": "Lateral",
            "explanation": "Lateral is the opposite: farther from the midline, toward the side of the body."
          },
          "option:rtg-2026:m18:aula-01:i1:b": {
            "label": "Medial",
            "explanation": "Medial means closer to the body's midline, and lateral means closer to the side."
          },
          "option:rtg-2026:m18:aula-01:i1:c": {
            "label": "Distal",
            "explanation": "Distal refers to distance from the trunk along a limb, not distance from the midline."
          },
          "option:rtg-2026:m18:aula-01:i1:d": {
            "label": "Posterior",
            "explanation": "Posterior refers to the back of the body, not proximity to the midline."
          }
        }
      },
      "interaction:rtg-2026:m18:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each bone into the skeletal division it belongs to.",
        "help": "Check where each bone sits: in the body's axis or in a limb?",
        "feedback": {
          "correct": "Spot on: the skull, sternum, and sacrum form the body's axis; the scapula, humerus, and femur belong to the limbs and girdles.",
          "incorrect": "Ask about each bone: does it form the axis (skull, spine, thoracic cage), or does it belong to a limb or girdle?"
        },
        "prompt": "Sort each bone into the skeletal division it belongs to.",
        "categories": {
          "group:rtg-2026:m18:aula-01:i2:a": "Axial skeleton",
          "group:rtg-2026:m18:aula-01:i2:b": "Appendicular skeleton"
        },
        "items": {
          "item:rtg-2026:m18:aula-01:i2:1": "Skull",
          "item:rtg-2026:m18:aula-01:i2:6": "Humerus",
          "item:rtg-2026:m18:aula-01:i2:5": "Sacrum",
          "item:rtg-2026:m18:aula-01:i2:4": "Femur",
          "item:rtg-2026:m18:aula-01:i2:2": "Scapula",
          "item:rtg-2026:m18:aula-01:i2:3": "Sternum"
        }
      },
      "interaction:rtg-2026:m18:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: Tap the bone that attaches the lower limb to the axial skeleton on the patient's left side.",
        "help": "Think about what sits between the spine and the femur.",
        "feedback": {
          "correct": "Yes: the hip bone is part of the pelvic girdle and attaches the lower limb to the axial skeleton.",
          "incorrect": "That region is part of the body's axis or the limb itself, not what attaches them. Look for the bone between the spine and thigh on the patient's left side."
        },
        "prompt": "Tap the bone that attaches the lower limb to the axial skeleton on the patient's left side.",
        "regions": {
          "region:rtg-2026:m18:aula-01:i3:1": "Skull",
          "region:rtg-2026:m18:aula-01:i3:2": "Thoracic cage",
          "region:rtg-2026:m18:aula-01:i3:3": "Hip bone",
          "region:rtg-2026:m18:aula-01:i3:4": "Left femur"
        }
      },
      "interaction:rtg-2026:m18:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about the two skeletal divisions.",
        "help": "For each statement, ask whether it refers to the axis or the limbs.",
        "feedback": {
          "correct": "You separated what attaches the limbs from what forms the axis and confirmed what the axis protects.",
          "incorrect": "Reread the concept: the axis is the skull, spine, and thoracic cage; limbs and girdles form the other division."
        },
        "prompt": "Judge each statement about the two skeletal divisions.",
        "statements": {
          "statement:rtg-2026:m18:aula-01:i4:1": {
            "text": "The scapula and clavicle attach the upper limb to the axial skeleton.",
            "explanation": "True: they form the pectoral girdle, which links the upper limb to the body's axis."
          },
          "statement:rtg-2026:m18:aula-01:i4:2": {
            "text": "The ribs belong to the appendicular skeleton because they extend from the spine.",
            "explanation": "False: the ribs and sternum form the thoracic cage, which belongs to the axial skeleton."
          },
          "statement:rtg-2026:m18:aula-01:i4:3": {
            "text": "The axial skeleton protects the brain, spinal cord, heart, and lungs.",
            "explanation": "True: the skull, spine, and thoracic cage enclose and protect those organs."
          },
          "statement:rtg-2026:m18:aula-01:i4:4": {
            "text": "The skull belongs to the appendicular skeleton because it sits at the body's top.",
            "explanation": "False: the skull is part of the axis. The appendicular division holds the limbs and girdles."
          }
        }
      },
      "interaction:rtg-2026:m18:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you tell Duda?",
        "help": "Ask whether any of these bones forms the skull, spine, or thoracic cage.",
        "feedback": {
          "correct": "The pectoral girdle and arm bone connect and form the upper limb: appendicular skeleton.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you tell Duda?",
        "context": "At the lab bench, Caio shows a simulated image displaying only a model's scapula, clavicle, and humerus. Duda asks which skeletal division this group belongs to.",
        "options": {
          "option:rtg-2026:m18:aula-01:i5:a": {
            "label": "The appendicular skeleton: they are the pectoral girdle and arm bone.",
            "explanation": "The pectoral girdle and arm bone connect and form the upper limb: appendicular skeleton."
          },
          "option:rtg-2026:m18:aula-01:i5:b": {
            "label": "The axial skeleton, because the scapula sits right next to the spine.",
            "explanation": "Being near the spine is not enough: the scapula is part of a girdle attaching the limb to the axis."
          },
          "option:rtg-2026:m18:aula-01:i5:c": {
            "label": "Half in each group: the clavicle is axial and the rest are appendicular.",
            "explanation": "The clavicle is also part of the pectoral girdle. None of these three bones forms the skull, spine, or thoracic cage."
          },
          "option:rtg-2026:m18:aula-01:i5:d": {
            "label": "The axial skeleton, because all three bones are located near the trunk.",
            "explanation": "Being near the trunk does not define the group: the axis is the skull, spine, and thoracic cage."
          }
        }
      },
      "step:rtg-2026:m18:aula-01:fecho": {
        "kind": "presentation",
        "title": "You can sort the skeleton into two divisions",
        "body": "You can now tell whether a bone belongs to the axial or appendicular skeleton and link each group to its role: the axis protects vital organs, and the girdles attach the limbs to the axis.",
        "dialogue": {
          "lines": [
            {
              "text": "In the next lesson, we'll look inside a long bone."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m18:aula-02": {
      "step:rtg-2026:m18:aula-02:abertura": {
        "kind": "presentation",
        "title": "Bone Types and the Long Bone",
        "body": "Today you will classify bones by shape and name the parts of a long bone.",
        "dialogue": {
          "setting": "Teaching lab",
          "lines": [
            {
              "text": "I brought this model femur so everyone can see its parts."
            },
            {
              "text": "I used to think bones were solid and uniform all the way through. This one has wide ends and a tube in the middle."
            },
            {
              "text": "What names would you give each section? Let's organize them."
            }
          ]
        }
      },
      "step:rtg-2026:m18:aula-02:conceito": {
        "kind": "presentation",
        "title": "Shape outside, parts inside",
        "body": "Bones are grouped by shape. Long bones are longer than they are wide, like the femur, humerus, and finger bones: shape decides, not size. Short bones are cube-shaped, like wrist bones. Flat bones are thin, like ribs, sternum, and scapula. Irregular bones, like vertebrae, fit none of those groups. In a long bone, the diaphysis is the middle shaft containing the medullary cavity. The epiphyses are the wide spongy-bone ends covered with articular cartilage. In children, the growth plate is cartilage between epiphysis and diaphysis; in adults, it becomes bone and leaves the epiphyseal line.",
        "keyPoints": [
          "Long, short, flat, irregular: shape decides.",
          "Diaphysis is the shaft; epiphysis is each wide end.",
          "Articular cartilage covers the epiphyses at joints."
        ]
      },
      "interaction:rtg-2026:m18:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Think back to the previous lesson. Which skeletal division does the femur belong to?",
        "help": "Remember where each division starts: the body's axis or the limbs.",
        "feedback": {
          "correct": "The femur is a lower limb bone, and limb bones belong to the appendicular skeleton.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Think back to the previous lesson. Which skeletal division does the femur belong to?",
        "options": {
          "option:rtg-2026:m18:aula-02:i1:a": {
            "label": "Axial, because it supports body weight.",
            "explanation": "Supporting weight does not define the group: the axial skeleton is the skull, spine, and thoracic cage."
          },
          "option:rtg-2026:m18:aula-02:i1:b": {
            "label": "Axial, because it forms part of the pelvis.",
            "explanation": "The pelvis is formed by the hip bones, while the femur is a lower limb bone."
          },
          "option:rtg-2026:m18:aula-02:i1:c": {
            "label": "Neither, because long bones are their own division.",
            "explanation": "Bone shape and skeletal division are separate categories: the femur is both long and appendicular."
          },
          "option:rtg-2026:m18:aula-02:i1:d": {
            "label": "Appendicular, because it is a limb bone.",
            "explanation": "The femur is a lower limb bone, and limb bones belong to the appendicular skeleton."
          }
        }
      },
      "interaction:rtg-2026:m18:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Classify each bone by its shape.",
        "help": "Ignore size and look only at each bone's shape.",
        "feedback": {
          "correct": "Nice: the humerus and finger bone are long; the sternum and scapula are flat; the vertebra is irregular.",
          "incorrect": "Compare shapes: longer than wide is long, thin and broad is flat, and anything outside those groups is irregular."
        },
        "prompt": "Classify each bone by its shape.",
        "categories": {
          "group:rtg-2026:m18:aula-02:i2:a": "Long bone",
          "group:rtg-2026:m18:aula-02:i2:b": "Flat bone",
          "group:rtg-2026:m18:aula-02:i2:c": "Irregular bone"
        },
        "items": {
          "item:rtg-2026:m18:aula-02:i2:4": "Finger bone",
          "item:rtg-2026:m18:aula-02:i2:2": "Sternum",
          "item:rtg-2026:m18:aula-02:i2:3": "Vertebra",
          "item:rtg-2026:m18:aula-02:i2:5": "Scapula",
          "item:rtg-2026:m18:aula-02:i2:1": "Humerus"
        }
      },
      "interaction:rtg-2026:m18:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label three parts of the long bone by tapping a tag and then its dot. The figure shows a whole femur lying flat, with the head that fits into the hip on the left.",
        "help": "Start at the wide ends and move toward the middle shaft between them.",
        "feedback": {
          "correct": "Spot on: each label sits on the right part of the long bone.",
          "incorrect": "At least one label is off: the diaphysis is the middle shaft, and the epiphyses are the wide ends, with proximal closest to the hip and trunk."
        },
        "prompt": "Label three parts of the long bone by tapping a tag and then its dot. The figure shows a whole femur lying flat, with the head that fits into the hip on the left.",
        "points": {
          "point:rtg-2026:m18:aula-02:i3:1": "on the left, trochanter area before the shaft",
          "point:rtg-2026:m18:aula-02:i3:2": "in the middle, the long narrow bone shaft",
          "point:rtg-2026:m18:aula-02:i3:3": "on the right, wide end before the cyan cap"
        },
        "labels": {
          "label:rtg-2026:m18:aula-02:i3:3": "Distal epiphysis",
          "label:rtg-2026:m18:aula-02:i3:1": "Proximal epiphysis",
          "label:rtg-2026:m18:aula-02:i3:4": "Ligament",
          "label:rtg-2026:m18:aula-02:i3:2": "Diaphysis"
        }
      },
      "interaction:rtg-2026:m18:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each part of a long bone to its description.",
        "help": "Separate what sits in the middle of the bone from what sits at its ends.",
        "feedback": {
          "correct": "Yes: the central shaft holds the cavity inside, and the wide ends carry cartilage where they meet a joint.",
          "incorrect": "Reread the concept: the diaphysis is the shaft holding the cavity; the epiphysis is each wide end covered by articular cartilage."
        },
        "prompt": "Match each part of a long bone to its description.",
        "pairs": {
          "pair:rtg-2026:m18:aula-02:i4:1": {
            "left": "Diaphysis",
            "right": "Central shaft of the long bone"
          },
          "pair:rtg-2026:m18:aula-02:i4:2": {
            "left": "Epiphysis",
            "right": "Wide end made of spongy bone"
          },
          "pair:rtg-2026:m18:aula-02:i4:3": {
            "left": "Articular cartilage",
            "right": "Layer covering the epiphysis at a joint"
          },
          "pair:rtg-2026:m18:aula-02:i4:4": {
            "left": "Medullary cavity",
            "right": "Hollow space inside the diaphysis"
          }
        }
      },
      "interaction:rtg-2026:m18:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: Select all bones that the shape rule classifies as long bones.",
        "help": "Look at the bone's shape, not its size.",
        "feedback": {
          "correct": "You selected the elongated bones and left out the cube-shaped, thin, and irregular ones.",
          "incorrect": "Reread the concept: a long bone is longer than it is wide, even when small like a finger bone."
        },
        "prompt": "Select all bones that the shape rule classifies as long bones.",
        "options": {
          "option:rtg-2026:m18:aula-02:i5:a": {
            "label": "Wrist bone, shaped like a cube",
            "explanation": "A wrist bone is a short bone, shaped like a cube rather than longer than wide."
          },
          "option:rtg-2026:m18:aula-02:i5:b": {
            "label": "Phalanx, a finger bone",
            "explanation": "A phalanx is longer than it is wide, so it is a long bone even though it is small."
          },
          "option:rtg-2026:m18:aula-02:i5:c": {
            "label": "Rib, thin and curved",
            "explanation": "A rib is thin and curved, which makes it a flat bone rather than a long bone."
          },
          "option:rtg-2026:m18:aula-02:i5:d": {
            "label": "Radius, in the forearm",
            "explanation": "The radius is long and slender, making it a long bone."
          },
          "option:rtg-2026:m18:aula-02:i5:e": {
            "label": "Vertebra, with a complex shape",
            "explanation": "A vertebra has a complex shape, so it is an irregular bone."
          },
          "option:rtg-2026:m18:aula-02:i5:f": {
            "label": "Tibia, in the lower leg",
            "explanation": "The tibia is long and slender, making it a long bone."
          }
        }
      },
      "step:rtg-2026:m18:aula-02:fecho": {
        "kind": "presentation",
        "title": "You can name the parts of a long bone",
        "body": "You can now classify a bone by shape, point out the diaphysis and epiphyses of a long bone, and recognize the medullary cavity, articular cartilage, and growth plate.",
        "dialogue": {
          "lines": [
            {
              "text": "Next, let's look at a set of bones with a very different shape: the spine."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m18:aula-03": {
      "step:rtg-2026:m18:aula-03:abertura": {
        "kind": "presentation",
        "title": "The Spine by Region",
        "body": "Today you will name the spine regions, the number of vertebrae in each, and the direction of the curves.",
        "dialogue": {
          "setting": "Study room",
          "lines": [
            {
              "text": "On a model radiograph, the spine looks like a straight stack of identical blocks."
            },
            {
              "text": "From the side, that stack curves, and each region has its own shape."
            },
            {
              "text": "How many regions could you name off the top of your head?"
            }
          ]
        }
      },
      "step:rtg-2026:m18:aula-03:conceito": {
        "kind": "presentation",
        "title": "Four curves, five regions",
        "body": "The spine has seven cervical, twelve thoracic, and five lumbar vertebrae, plus the fused sacrum and coccyx. Viewed from the side, it forms four curves. Cervical and lumbar concavities face backward; thoracic and sacrococcygeal concavities face forward. The last two are present in the fetus. The cervical curve develops as an infant holds up the head, and the lumbar curve develops when standing. In the figure, the front of the body faces left.",
        "keyPoints": [
          "Cervical 7, thoracic 12, lumbar 5.",
          "Cervical and lumbar: concavity faces backward.",
          "Thoracic and sacrococcygeal: concavity faces forward."
        ]
      },
      "interaction:rtg-2026:m18:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Think back to the previous lesson. Which shape group does a vertebra belong to?",
        "help": "Remember where bones go when they do not fit any of the other shape groups.",
        "feedback": {
          "correct": "A vertebra has a complex shape and fits no other group, so it is irregular.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Think back to the previous lesson. Which shape group does a vertebra belong to?",
        "options": {
          "option:rtg-2026:m18:aula-03:i1:a": {
            "label": "Irregular, with a complex shape.",
            "explanation": "A vertebra has a complex shape and fits no other group, so it is irregular."
          },
          "option:rtg-2026:m18:aula-03:i1:b": {
            "label": "Long, because it is tall and narrow.",
            "explanation": "A vertebra is not longer than it is wide like a femur or humerus."
          },
          "option:rtg-2026:m18:aula-03:i1:c": {
            "label": "Flat, because it is thin and curved.",
            "explanation": "Flat bones are thin like the sternum and scapula, while a vertebra has a complex shape."
          },
          "option:rtg-2026:m18:aula-03:i1:d": {
            "label": "Short, because it looks like a cube.",
            "explanation": "Short bones are cube-shaped like wrist bones, and vertebrae do not have that shape."
          }
        }
      },
      "interaction:rtg-2026:m18:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label four parts of the spine by tapping a tag and then its dot. The figure shows a lateral view of the spine with the front of the body facing left.",
        "help": "Start at the highest section and work your way down.",
        "feedback": {
          "correct": "Spot on: each region is in its right section from the top of the spine down to its base.",
          "incorrect": "At least one label is out of place: follow the spine from top to bottom in regional order."
        },
        "prompt": "Label four parts of the spine by tapping a tag and then its dot. The figure shows a lateral view of the spine with the front of the body facing left.",
        "points": {
          "point:rtg-2026:m18:aula-03:i2:1": "at the top, the shortest and slimmest section",
          "point:rtg-2026:m18:aula-03:i2:2": "the long middle section bowing backward",
          "point:rtg-2026:m18:aula-03:i2:3": "larger blocks bowing forward in the lower back",
          "point:rtg-2026:m18:aula-03:i2:4": "at the base, the single wedge-shaped block"
        },
        "labels": {
          "label:rtg-2026:m18:aula-03:i2:2": "Thoracic region",
          "label:rtg-2026:m18:aula-03:i2:4": "Sacrum and coccyx",
          "label:rtg-2026:m18:aula-03:i2:3": "Lumbar region",
          "label:rtg-2026:m18:aula-03:i2:1": "Cervical region"
        }
      },
      "interaction:rtg-2026:m18:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the sentence about curve direction using the word bank.",
        "help": "Viewed from the side, there are only two directions: forward or backward.",
        "feedback": {
          "correct": "Yes: the cervical and lumbar concavities face backward, and the thoracic concavity faces forward.",
          "incorrect": "Revisit the concept: cervical and lumbar concavities face backward; thoracic and sacrococcygeal face forward. From the side, only forward and backward apply."
        },
        "prompt": "Complete the sentence about curve direction using the word bank.",
        "segments": [
          "The concavity of the cervical and lumbar curves faces ",
          "; the thoracic concavity faces ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m18:aula-03:i3:2": "forward",
          "token:rtg-2026:m18:aula-03:i3:4": "to the left",
          "token:rtg-2026:m18:aula-03:i3:3": "to the right",
          "token:rtg-2026:m18:aula-03:i3:5": "upward",
          "token:rtg-2026:m18:aula-03:i3:1": "backward"
        }
      },
      "interaction:rtg-2026:m18:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each curve by when it appears.",
        "help": "Think about what a baby learns to do: hold up the head and stand upright.",
        "feedback": {
          "correct": "Nice: thoracic and sacrococcygeal curves are present in the fetus; cervical and lumbar curves develop with holding up the head and standing.",
          "incorrect": "Remember: the two curves concave forward are present in the fetus, and the other two develop with holding up the head and standing."
        },
        "prompt": "Sort each curve by when it appears.",
        "categories": {
          "group:rtg-2026:m18:aula-03:i4:a": "Present in the fetus",
          "group:rtg-2026:m18:aula-03:i4:b": "Develops after birth"
        },
        "items": {
          "item:rtg-2026:m18:aula-03:i4:1": "Thoracic curve",
          "item:rtg-2026:m18:aula-03:i4:2": "Cervical curve",
          "item:rtg-2026:m18:aula-03:i4:4": "Lumbar curve",
          "item:rtg-2026:m18:aula-03:i4:3": "Sacrococcygeal curve"
        }
      },
      "interaction:rtg-2026:m18:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: At the lab bench, Lia asks you to count the vertebrae above the sacrum. How many are there?",
        "help": "Add only the three regions above the sacrum.",
        "feedback": {
          "correct": "Seven cervical, twelve thoracic, and five lumbar vertebrae total 24 above the sacrum.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "At the lab bench, Lia asks you to count the vertebrae above the sacrum. How many are there?",
        "options": {
          "option:rtg-2026:m18:aula-03:i5:a": {
            "label": "22",
            "explanation": "That count is two short: add seven cervical, twelve thoracic, and five lumbar vertebrae."
          },
          "option:rtg-2026:m18:aula-03:i5:b": {
            "label": "29",
            "explanation": "That total includes the five fused vertebrae of the sacrum, which sit below the lumbar region."
          },
          "option:rtg-2026:m18:aula-03:i5:c": {
            "label": "24",
            "explanation": "Seven cervical, twelve thoracic, and five lumbar vertebrae total 24 above the sacrum."
          },
          "option:rtg-2026:m18:aula-03:i5:d": {
            "label": "33",
            "explanation": "That total includes the sacral and coccygeal vertebrae, which sit below the lumbar region."
          }
        }
      },
      "step:rtg-2026:m18:aula-03:fecho": {
        "kind": "presentation",
        "title": "You can read the spine by region",
        "body": "You can now name the spine regions, state how many vertebrae sit above the sacrum, and tell which way each curve's concavity faces from the side.",
        "dialogue": {
          "lines": [
            {
              "text": "In the next lesson, we'll look at where bones meet."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m18:aula-04": {
      "step:rtg-2026:m18:aula-04:abertura": {
        "kind": "presentation",
        "title": "Joints and Movements",
        "body": "Today you will distinguish joint types and name the main body movements.",
        "dialogue": {
          "setting": "Teaching lab",
          "lines": [
            {
              "text": "I pulled out a model skull and a model hip. One barely moves, and the other turns in all directions."
            },
            {
              "text": "Both have joints, yet they seem worlds apart."
            },
            {
              "text": "What does one type of joint have that the other doesn't? Let's take a look."
            }
          ]
        }
      },
      "step:rtg-2026:m18:aula-04:conceito": {
        "kind": "presentation",
        "title": "Where bones meet",
        "body": "In a fibrous joint, fibrous tissue joins the bones, as in skull sutures. In a cartilaginous joint, cartilage binds them, like the pubic symphysis and intervertebral discs. In a synovial joint, like the shoulder and elbow, movement is free: a capsule encloses a fluid-filled cavity, the synovial membrane lines the capsule and produces fluid, and cartilage covers the bone ends. Ligaments connect bone to bone; tendons connect muscle to bone. Flexion decreases the angle; extension increases it. Abduction moves away from the midline; adduction moves closer. Rotation turns around an axis.",
        "keyPoints": [
          "Fibrous and cartilaginous joints move little or not at all; synovial joints move freely.",
          "Ligaments link bone to bone; tendons link muscle to bone.",
          "Flexion and extension change the angle; abduction and adduction change midline distance."
        ]
      },
      "interaction:rtg-2026:m18:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Think back to the previous lesson. What is different about the vertebrae of the sacrum and coccyx?",
        "help": "Picture the shape of the sacrum and coccyx in the spine diagram.",
        "feedback": {
          "correct": "Five vertebrae fuse in the sacrum, and the coccyx vertebrae also fuse into one block.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Think back to the previous lesson. What is different about the vertebrae of the sacrum and coccyx?",
        "options": {
          "option:rtg-2026:m18:aula-04:i1:a": {
            "label": "They have twice as many vertebrae as the lumbar spine.",
            "explanation": "The sacrum has five fused vertebrae, the same count as the lumbar region."
          },
          "option:rtg-2026:m18:aula-04:i1:b": {
            "label": "They stay separate with no fusion between them.",
            "explanation": "In the sacrum and coccyx, the vertebrae fuse to form single blocks."
          },
          "option:rtg-2026:m18:aula-04:i1:c": {
            "label": "They are fused together into single blocks.",
            "explanation": "Five vertebrae fuse in the sacrum, and the coccyx vertebrae also fuse into one block."
          },
          "option:rtg-2026:m18:aula-04:i1:d": {
            "label": "They belong to the appendicular skeleton instead.",
            "explanation": "The sacrum and coccyx belong to the vertebral column, which is axial."
          }
        }
      },
      "interaction:rtg-2026:m18:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label three parts of the synovial joint by tapping a tag and then its dot. The figure shows the joint in cross-section.",
        "help": "Start at the top block and work down toward the rounded ends.",
        "feedback": {
          "correct": "Spot on: each label sits on the right part of the synovial joint.",
          "incorrect": "At least one label is off: the capsule wraps the space on the outside, and the cavity sits between the bone ends."
        },
        "prompt": "Label three parts of the synovial joint by tapping a tag and then its dot. The figure shows the joint in cross-section.",
        "points": {
          "point:rtg-2026:m18:aula-04:i2:1": "at the top, the light porous block widening downward",
          "point:rtg-2026:m18:aula-04:i2:2": "on the left, the bright blue band enclosing the space",
          "point:rtg-2026:m18:aula-04:i2:3": "the teal space between the rounded ends"
        },
        "labels": {
          "label:rtg-2026:m18:aula-04:i2:2": "Articular capsule",
          "label:rtg-2026:m18:aula-04:i2:3": "Joint cavity",
          "label:rtg-2026:m18:aula-04:i2:1": "Bone",
          "label:rtg-2026:m18:aula-04:i2:4": "Tendon"
        }
      },
      "interaction:rtg-2026:m18:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each joint into the type it belongs to.",
        "help": "Look at what holds the bones together at each joint.",
        "feedback": {
          "correct": "Yes: the skull has fibrous joints; the pubic symphysis and discs are cartilaginous; the shoulder and elbow are synovial.",
          "incorrect": "Ask what connects the bones: fibrous tissue, cartilage, or a fluid-filled cavity allowing free movement."
        },
        "prompt": "Sort each joint into the type it belongs to.",
        "categories": {
          "group:rtg-2026:m18:aula-04:i3:a": "Fibrous",
          "group:rtg-2026:m18:aula-04:i3:b": "Cartilaginous",
          "group:rtg-2026:m18:aula-04:i3:c": "Synovial"
        },
        "items": {
          "item:rtg-2026:m18:aula-04:i3:5": "Intervertebral disc",
          "item:rtg-2026:m18:aula-04:i3:2": "Shoulder",
          "item:rtg-2026:m18:aula-04:i3:1": "Skull sutures",
          "item:rtg-2026:m18:aula-04:i3:4": "Elbow",
          "item:rtg-2026:m18:aula-04:i3:3": "Pubic symphysis"
        }
      },
      "interaction:rtg-2026:m18:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each movement to what it does.",
        "help": "Two movements deal with angle, and the other two deal with the midline.",
        "feedback": {
          "correct": "Yes: flexion and extension change the angle, while abduction and adduction change distance from the midline.",
          "incorrect": "Separate the pairs: flexion and extension change the angle; abduction and adduction change distance from the midline."
        },
        "prompt": "Match each movement to what it does.",
        "pairs": {
          "pair:rtg-2026:m18:aula-04:i4:1": {
            "left": "Flexion",
            "right": "Decreases the angle between bones"
          },
          "pair:rtg-2026:m18:aula-04:i4:2": {
            "left": "Extension",
            "right": "Increases the angle between bones"
          },
          "pair:rtg-2026:m18:aula-04:i4:3": {
            "left": "Abduction",
            "right": "Moves a limb away from the midline"
          },
          "pair:rtg-2026:m18:aula-04:i4:4": {
            "left": "Adduction",
            "right": "Moves a limb toward the midline"
          }
        }
      },
      "interaction:rtg-2026:m18:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Rapid round: Answer true or false for each statement about joints and movements.",
        "help": "Read each statement carefully before answering.",
        "feedback": {
          "correct": "You sorted the movements and joint types right on pace.",
          "incorrect": "Review each statement: the explanation for each one is in the feedback."
        },
        "prompt": "Answer true or false for each statement about joints and movements.",
        "statements": {
          "statement:rtg-2026:m18:aula-04:i5:1": {
            "text": "Raising your arm out to the side away from your body is abduction.",
            "explanation": "Abduction moves a limb away from the midline, like raising an arm out to the side."
          },
          "statement:rtg-2026:m18:aula-04:i5:2": {
            "text": "Bending the knee and narrowing the angle between the thigh and lower leg is extension.",
            "explanation": "Bending decreases the angle, which is flexion; extension straightens and increases the angle."
          },
          "statement:rtg-2026:m18:aula-04:i5:3": {
            "text": "A skull suture moves freely in every direction, just like the shoulder.",
            "explanation": "Skull sutures are fibrous joints and barely move; free movement belongs to synovial joints."
          },
          "statement:rtg-2026:m18:aula-04:i5:4": {
            "text": "Turning your head from side to side is a rotation movement.",
            "explanation": "Rotation turns a part around its own axis, like turning the head side to side."
          },
          "statement:rtg-2026:m18:aula-04:i5:5": {
            "text": "Lowering your arm back down against your side is adduction.",
            "explanation": "Adduction brings a limb closer to the midline, like lowering an arm to your side."
          },
          "statement:rtg-2026:m18:aula-04:i5:6": {
            "text": "Articular cartilage covers the bone ends inside the joint capsule.",
            "explanation": "Inside the capsule, cartilage coats the bone ends and keeps movement smooth."
          },
          "statement:rtg-2026:m18:aula-04:i5:7": {
            "text": "A tendon connects one bone to another bone and limits excess motion.",
            "explanation": "A ligament connects bone to bone; a tendon connects muscle to bone."
          }
        }
      },
      "step:rtg-2026:m18:aula-04:fecho": {
        "kind": "presentation",
        "title": "You can distinguish joints and movements",
        "body": "You can now tell whether a joint is fibrous, cartilaginous, or synovial, name the parts of a synovial joint, and use flexion, extension, abduction, adduction, and rotation to describe motion.",
        "dialogue": {
          "lines": [
            {
              "text": "With those names down, we're ready to go look for landmarks on the body."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m18:aula-05": {
      "step:rtg-2026:m18:aula-05:abertura": {
        "kind": "presentation",
        "title": "Surface Landmarks",
        "body": "Today you will name and locate the surface landmarks of the trunk and pelvis.",
        "dialogue": {
          "setting": "Teaching lab",
          "lines": [
            {
              "text": "In this figure I only see the bones of the trunk and pelvis, with no labels at all."
            },
            {
              "text": "A surface landmark is a bony feature you can feel through the skin and use as a reference."
            },
            {
              "text": "Which of these landmarks could you already point out? Let's check."
            }
          ]
        }
      },
      "step:rtg-2026:m18:aula-05:conceito": {
        "kind": "presentation",
        "title": "Features you locate through the skin",
        "body": "A surface landmark is a bony feature located through the skin. On the trunk: the jugular notch at the sternum's top, the xiphoid process at its bottom tip, and the costal margin along the lower chest border. On the pelvis: the iliac crest along the hip bone's upper rim, the anterior superior iliac spine at the crest's front tip, the pubic symphysis where the pubic bones meet, and the femur's greater trochanter on the outer thigh.",
        "keyPoints": [
          "Landmark: a bony feature used as a reference.",
          "Crest, spine, and trochanter exist on both sides of the body.",
          "Announce and ask permission before touching."
        ]
      },
      "interaction:rtg-2026:m18:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Think back to the previous lesson. A freely movable joint with a fluid-filled cavity and capsule is what type?",
        "help": "Think of the joint type where fluid lubricates the bone ends.",
        "feedback": {
          "correct": "A synovial joint has a fluid-filled cavity and capsule and allows free movement.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Think back to the previous lesson. A freely movable joint with a fluid-filled cavity and capsule is what type?",
        "options": {
          "option:rtg-2026:m18:aula-05:i1:a": {
            "label": "Fibrous.",
            "explanation": "Fibrous joints bind bones with fibrous tissue and barely move, like skull sutures."
          },
          "option:rtg-2026:m18:aula-05:i1:b": {
            "label": "Synovial.",
            "explanation": "A synovial joint has a fluid-filled cavity and capsule and allows free movement."
          },
          "option:rtg-2026:m18:aula-05:i1:c": {
            "label": "Cartilaginous.",
            "explanation": "Cartilaginous joints join bones with cartilage and move very little, like the pubic symphysis."
          },
          "option:rtg-2026:m18:aula-05:i1:d": {
            "label": "None: joints do not have fluid-filled cavities.",
            "explanation": "Fluid-filled cavities do exist, and they are the defining feature of synovial joints."
          }
        }
      },
      "interaction:rtg-2026:m18:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label five surface landmarks by tapping a tag and then its dot. The figure shows the patient from the front.",
        "help": "Start at the top, at the base of the neck, and move downward.",
        "feedback": {
          "correct": "Spot on: every landmark is on the right bony feature from neck to thigh.",
          "incorrect": "At least one landmark is in the wrong spot: remember the crest and trochanter are shown on only one side here."
        },
        "prompt": "Label five surface landmarks by tapping a tag and then its dot. The figure shows the patient from the front.",
        "points": {
          "point:rtg-2026:m18:aula-05:i2:1": "at the top, the dip at the base of the neck",
          "point:rtg-2026:m18:aula-05:i2:2": "center of the chest, bottom tip of the flat bone",
          "point:rtg-2026:m18:aula-05:i2:3": "patient's left side, curved upper rim at the waist",
          "point:rtg-2026:m18:aula-05:i2:4": "low in the center, where the two hip bones meet",
          "point:rtg-2026:m18:aula-05:i2:5": "patient's left side, bony bump on the outer thigh"
        },
        "labels": {
          "label:rtg-2026:m18:aula-05:i2:2": "Xiphoid process",
          "label:rtg-2026:m18:aula-05:i2:3": "Iliac crest",
          "label:rtg-2026:m18:aula-05:i2:4": "Pubic symphysis",
          "label:rtg-2026:m18:aula-05:i2:5": "Greater trochanter",
          "label:rtg-2026:m18:aula-05:i2:1": "Jugular notch"
        }
      },
      "interaction:rtg-2026:m18:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: Tap the landmark that forms the lower border of the chest, above the abdomen, on the patient's right side.",
        "help": "Move up from the pelvis until you reach the bottom of the rib cage.",
        "feedback": {
          "correct": "Yes: the inferior costal margin is the lower edge of the chest, just above the abdomen.",
          "incorrect": "That landmark is not the lower chest border. Move up from the pelvis to where the ribs end on the patient's right side."
        },
        "prompt": "Tap the landmark that forms the lower border of the chest, above the abdomen, on the patient's right side.",
        "regions": {
          "region:rtg-2026:m18:aula-05:i3:1": "Jugular notch",
          "region:rtg-2026:m18:aula-05:i3:2": "Inferior costal margin",
          "region:rtg-2026:m18:aula-05:i3:3": "Iliac crest",
          "region:rtg-2026:m18:aula-05:i3:4": "Pubic symphysis",
          "region:rtg-2026:m18:aula-05:i3:5": "Greater trochanter"
        }
      },
      "interaction:rtg-2026:m18:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each landmark to where it is located.",
        "help": "Think about which bone each bony feature belongs to.",
        "feedback": {
          "correct": "Yes: each landmark is matched to the right bone and location.",
          "incorrect": "Reread the concept: think about which bone each feature belongs to and where on the body it sits."
        },
        "prompt": "Match each landmark to where it is located.",
        "pairs": {
          "pair:rtg-2026:m18:aula-05:i4:1": {
            "left": "Jugular notch",
            "right": "Top of the sternum, at the base of the neck"
          },
          "pair:rtg-2026:m18:aula-05:i4:2": {
            "left": "Pubic symphysis",
            "right": "Meeting point of the two hip bones' pubic parts"
          },
          "pair:rtg-2026:m18:aula-05:i4:3": {
            "left": "Greater trochanter",
            "right": "Prominence of the femur on the outer thigh"
          },
          "pair:rtg-2026:m18:aula-05:i4:4": {
            "left": "Anterior superior iliac spine",
            "right": "Front tip of the iliac crest"
          }
        }
      },
      "interaction:rtg-2026:m18:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: With the patient standing upright facing you, order these landmarks from highest to lowest.",
        "help": "Move down the body from the neck to the pelvis.",
        "feedback": {
          "correct": "Yes: the sternum comes first from notch to xiphoid; on the pelvis, the crest is the upper rim and the symphysis sits below.",
          "incorrect": "Move down from neck to pelvis: the notch is the top of the sternum, the xiphoid is its bottom tip, and the crest sits above the symphysis."
        },
        "prompt": "With the patient standing upright facing you, order these landmarks from highest to lowest.",
        "items": {
          "item:rtg-2026:m18:aula-05:i5:2": "Xiphoid process",
          "item:rtg-2026:m18:aula-05:i5:1": "Jugular notch",
          "item:rtg-2026:m18:aula-05:i5:3": "Iliac crest",
          "item:rtg-2026:m18:aula-05:i5:4": "Pubic symphysis"
        }
      },
      "step:rtg-2026:m18:aula-05:fecho": {
        "kind": "presentation",
        "title": "You can name the trunk and pelvis landmarks",
        "body": "You can now name and locate the jugular notch, xiphoid process, costal margin, iliac crest, pubic symphysis, and greater trochanter on a frontal figure, and link the anterior superior iliac spine to the front tip of the crest.",
        "dialogue": {
          "lines": [
            {
              "text": "In the next lesson, you'll use two landmarks to map out an entire region."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m18:aula-06": {
      "step:rtg-2026:m18:aula-06:abertura": {
        "kind": "presentation",
        "title": "From Landmark to Region",
        "body": "Today you will use landmarks to locate a trunk or pelvic region while announcing before touching the patient.",
        "dialogue": {
          "setting": "Practice room",
          "lines": [
            {
              "text": "Today Ms. Marta is our simulated patient. Your task is to locate the sternum region and the hip bone region."
            },
            {
              "text": "I'd start with the hip: just put my hand down and feel for the crest."
            },
            {
              "text": "Besides knowing the landmark, what else belongs in this task?"
            }
          ]
        }
      },
      "step:rtg-2026:m18:aula-06:conceito": {
        "kind": "presentation",
        "title": "From landmark to region",
        "body": "Two landmarks define a region. The sternum extends from the jugular notch at the top to the xiphoid process at the bottom. The hip bone has the iliac crest at waist level as its upper border and meets the opposite hip bone at the pubic symphysis. Before touching to locate a landmark, inform the patient, explain why, and ask permission; touch only if they agree. In sensitive areas, uncover only what is needed and respect their preferences. If they decline, do not insist: call your supervisor.",
        "keyPoints": [
          "Two landmarks define a region.",
          "Inform, explain, and ask permission before touching.",
          "Without permission, do not touch: call your supervisor."
        ]
      },
      "interaction:rtg-2026:m18:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Think back to the previous lesson. Which landmark sits at the bottom tip of the sternum?",
        "help": "Think of the landmark opposite the one at the base of the neck.",
        "feedback": {
          "correct": "The xiphoid process is the bottom tip of the sternum.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Think back to the previous lesson. Which landmark sits at the bottom tip of the sternum?",
        "options": {
          "option:rtg-2026:m18:aula-06:i1:a": {
            "label": "The jugular notch.",
            "explanation": "The jugular notch sits at the top of the sternum, at the base of the neck."
          },
          "option:rtg-2026:m18:aula-06:i1:b": {
            "label": "The pubic symphysis.",
            "explanation": "The pubic symphysis sits in the pelvis, where the two pubic bones meet."
          },
          "option:rtg-2026:m18:aula-06:i1:c": {
            "label": "The greater trochanter.",
            "explanation": "The greater trochanter is a prominence of the femur on the outer thigh."
          },
          "option:rtg-2026:m18:aula-06:i1:d": {
            "label": "The xiphoid process.",
            "explanation": "The xiphoid process is the bottom tip of the sternum."
          }
        }
      },
      "interaction:rtg-2026:m18:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: Tap the two landmarks that define the sternum, at its top and bottom.",
        "help": "The sternum is the flat bone down the middle of the chest: where does it start and end?",
        "feedback": {
          "correct": "Yes: the sternum extends from the jugular notch at the top to the xiphoid process at the bottom.",
          "incorrect": "Those landmarks do not define the sternum: look for its upper edge at the neck base and its bottom tip on the same bone."
        },
        "prompt": "Tap the two landmarks that define the sternum, at its top and bottom.",
        "regions": {
          "region:rtg-2026:m18:aula-06:i2:1": "Jugular notch",
          "region:rtg-2026:m18:aula-06:i2:2": "Xiphoid process",
          "region:rtg-2026:m18:aula-06:i2:3": "Iliac crest",
          "region:rtg-2026:m18:aula-06:i2:4": "Pubic symphysis",
          "region:rtg-2026:m18:aula-06:i2:5": "Greater trochanter"
        }
      },
      "interaction:rtg-2026:m18:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Ms. Marta, a simulated patient, is nervous before you locate her iliac crest. Guide the conversation.",
        "help": "What does the patient need to know and decide before being touched?",
        "feedback": {
          "correct": "Yes: you explained why, asked permission, and respected her discomfort before any touch.",
          "incorrect": "Review the conversation: explaining why, asking permission, and respecting discomfort come before any touch."
        },
        "prompt": "Ms. Marta, a simulated patient, is nervous before you locate her iliac crest. Guide the conversation.",
        "name": "Ms. Marta",
        "turns": {
          "turn:rtg-2026:m18:aula-06:i3:1": {
            "line": "Are you going to touch me? I'd like to know what you're doing first.",
            "options": {
              "option:rtg-2026:m18:aula-06:i3:1a": {
                "label": "It's quick and painless, you'll barely feel it. Just relax while I press here.",
                "reply": "Okay, but I still don't know what you're looking for. I feel a bit lost."
              },
              "option:rtg-2026:m18:aula-06:i3:1b": {
                "label": "I need to locate the upper rim of your hip bone. May I touch your waist?",
                "reply": "Oh, a bone at my waist that you feel through the skin. That makes sense."
              },
              "option:rtg-2026:m18:aula-06:i3:1c": {
                "label": "It's standard procedure here, so I'll start and explain as I go, sound good?",
                "reply": "Explain as you go? I don't know. I'd really rather hear before we start."
              }
            }
          },
          "turn:rtg-2026:m18:aula-06:i3:2": {
            "line": "Go ahead. I just feel self-conscious around my pelvis, it's a sensitive area.",
            "options": {
              "option:rtg-2026:m18:aula-06:i3:2a": {
                "label": "Thanks for telling me. You'll stay covered, and we'll go only if you're okay.",
                "reply": "That puts me much more at ease. You can go ahead, just take it slow."
              },
              "option:rtg-2026:m18:aula-06:i3:2b": {
                "label": "No need to feel embarrassed, it's just a bone, and I'm almost done anyway.",
                "reply": "Even so, I still feel uncomfortable. Keep talking me through it, I'm listening."
              },
              "option:rtg-2026:m18:aula-06:i3:2c": {
                "label": "Then let your family member press there instead of me, without asking anything.",
                "reply": "My family member? They wouldn't even know what they're feeling for, would they?"
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m18:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the steps for locating a landmark on a simulated patient in the order taught in this lesson.",
        "help": "What needs to happen before any physical touch?",
        "feedback": {
          "correct": "Yes: inform, ask permission, locate only with agreement, and call your supervisor if the patient declines or feels uncomfortable.",
          "incorrect": "Reread the concept: informing and asking permission come before touching, and your supervisor steps in if the patient declines or feels uneasy."
        },
        "prompt": "Put the steps for locating a landmark on a simulated patient in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:m18:aula-06:i4:2": "Ask permission and wait for their response",
          "item:rtg-2026:m18:aula-06:i4:3": "Locate the landmark only if they agree",
          "item:rtg-2026:m18:aula-06:i4:4": "Call your supervisor if they decline or feel uncomfortable",
          "item:rtg-2026:m18:aula-06:i4:1": "Inform the patient what you will do and explain why"
        }
      },
      "interaction:rtg-2026:m18:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: Mr. Jorge, a simulated patient, says he prefers not to be touched on the pelvis. Select all appropriate actions.",
        "help": "Think about what protects the patient's choice and what falls within a student's role.",
        "feedback": {
          "correct": "You respected his refusal, applied no pressure, and brought the situation to your supervisor.",
          "incorrect": "Reread the concept: no touching without permission, and any refusal goes to your supervisor without insisting or pressuring."
        },
        "prompt": "Mr. Jorge, a simulated patient, says he prefers not to be touched on the pelvis. Select all appropriate actions.",
        "options": {
          "option:rtg-2026:m18:aula-06:i5:a": {
            "label": "Touch lightly anyway so it gets done quickly",
            "explanation": "Touching without permission violates his refusal, even if light and quick."
          },
          "option:rtg-2026:m18:aula-06:i5:b": {
            "label": "Respect his refusal and do not insist",
            "explanation": "Without the patient's agreement, touching does not happen."
          },
          "option:rtg-2026:m18:aula-06:i5:c": {
            "label": "Keep pushing until he agrees, so you can finish the task",
            "explanation": "Pushing pressures the patient: a refusal must be respected."
          },
          "option:rtg-2026:m18:aula-06:i5:d": {
            "label": "Locate the landmark over his clothes without asking",
            "explanation": "Touching over clothing is still touching: without notice and permission, do not touch."
          },
          "option:rtg-2026:m18:aula-06:i5:e": {
            "label": "Ask a classmate to hold him still while you feel",
            "explanation": "Holding a patient against their will is never an acceptable response to refusal."
          },
          "option:rtg-2026:m18:aula-06:i5:f": {
            "label": "Inform your supervisor about his refusal",
            "explanation": "Your supervisor decides how to proceed; a student does not handle a refusal alone."
          }
        }
      },
      "step:rtg-2026:m18:aula-06:fecho": {
        "kind": "presentation",
        "title": "You can move from landmark to region",
        "body": "You can now use two landmarks to define the sternum or hip bone and remember that before any touch come notice, explanation, and patient permission.",
        "dialogue": {
          "lines": [
            {
              "text": "The landmark shows the way, but the patient's permission always comes before your hand."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m18:aula-01:c1": {
      "prompt": "A lumbar vertebra from a teaching model is set aside for study. Which skeletal division does it belong to?",
      "options": {
        "option:rtg-2026:m18:aula-01:c1:a": "Appendicular, because the lower back bears weight.",
        "option:rtg-2026:m18:aula-01:c1:b": "Appendicular, because it sits close to the hip bone.",
        "option:rtg-2026:m18:aula-01:c1:c": "Axial, as part of the vertebral column.",
        "option:rtg-2026:m18:aula-01:c1:d": "Half in each, with the body axial and processes not."
      },
      "feedback": {
        "correct": "A vertebra is part of the spine, and the spine forms the axial skeleton.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m18:aula-01:c2": {
      "prompt": "Which pair of bones belongs to the appendicular skeleton?",
      "options": {
        "option:rtg-2026:m18:aula-01:c2:a": "Humerus and hip bone.",
        "option:rtg-2026:m18:aula-01:c2:b": "Sternum and ribs.",
        "option:rtg-2026:m18:aula-01:c2:c": "Skull and sacrum.",
        "option:rtg-2026:m18:aula-01:c2:d": "Lumbar spine and sternum."
      },
      "feedback": {
        "correct": "The humerus is a limb bone and the hip bone is part of the pelvic girdle: both are appendicular.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m18:aula-02:c1": {
      "prompt": "A rib is thin and curved. Which shape group does it belong to?",
      "options": {
        "option:rtg-2026:m18:aula-02:c1:a": "Long bones, because it has length.",
        "option:rtg-2026:m18:aula-02:c1:b": "Flat bones, thin and often curved.",
        "option:rtg-2026:m18:aula-02:c1:c": "Short bones, shaped like cubes.",
        "option:rtg-2026:m18:aula-02:c1:d": "Irregular bones, with complex shapes."
      },
      "feedback": {
        "correct": "A rib is thin and curved, so it fits in the flat bone group.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m18:aula-02:c2": {
      "prompt": "In a growing long bone, which structure is the band of cartilage between the epiphysis and diaphysis?",
      "options": {
        "option:rtg-2026:m18:aula-02:c2:a": "The articular cartilage.",
        "option:rtg-2026:m18:aula-02:c2:b": "The medullary cavity.",
        "option:rtg-2026:m18:aula-02:c2:c": "The diaphysis itself.",
        "option:rtg-2026:m18:aula-02:c2:d": "The growth plate."
      },
      "feedback": {
        "correct": "In children, this band of cartilage sits between the epiphysis and diaphysis.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m18:aula-03:c1": {
      "prompt": "A child begins standing upright and walking. Which spinal curve develops as a result?",
      "options": {
        "option:rtg-2026:m18:aula-03:c1:a": "The lumbar curve.",
        "option:rtg-2026:m18:aula-03:c1:b": "The thoracic curve.",
        "option:rtg-2026:m18:aula-03:c1:c": "The sacrococcygeal curve.",
        "option:rtg-2026:m18:aula-03:c1:d": "The cervical curve."
      },
      "feedback": {
        "correct": "The lumbar curve develops when a child stands upright and begins walking.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m18:aula-03:c2": {
      "prompt": "Viewed from the side with the front of the body facing left, which curve has its concavity facing forward?",
      "options": {
        "option:rtg-2026:m18:aula-03:c2:a": "The cervical curve.",
        "option:rtg-2026:m18:aula-03:c2:b": "The lumbar curve.",
        "option:rtg-2026:m18:aula-03:c2:c": "The thoracic curve.",
        "option:rtg-2026:m18:aula-03:c2:d": "None, because the spine is straight."
      },
      "feedback": {
        "correct": "The thoracic curve's concavity faces forward.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m18:aula-04:c1": {
      "prompt": "Which structure connects one bone to another and limits excessive joint motion?",
      "options": {
        "option:rtg-2026:m18:aula-04:c1:a": "The tendon.",
        "option:rtg-2026:m18:aula-04:c1:b": "The articular cartilage.",
        "option:rtg-2026:m18:aula-04:c1:c": "The synovial fluid.",
        "option:rtg-2026:m18:aula-04:c1:d": "The ligament."
      },
      "feedback": {
        "correct": "A ligament connects bone to bone and limits excessive motion.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m18:aula-04:c2": {
      "prompt": "Which synovial joint structure lines the inside of the capsule and produces lubricating fluid?",
      "options": {
        "option:rtg-2026:m18:aula-04:c2:a": "The articular cartilage.",
        "option:rtg-2026:m18:aula-04:c2:b": "The synovial membrane.",
        "option:rtg-2026:m18:aula-04:c2:c": "The ligament.",
        "option:rtg-2026:m18:aula-04:c2:d": "The tendon."
      },
      "feedback": {
        "correct": "The synovial membrane lines the inside of the capsule and produces synovial fluid.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m18:aula-05:c1": {
      "prompt": "Which bone does the anterior superior iliac spine belong to?",
      "options": {
        "option:rtg-2026:m18:aula-05:c1:a": "The femur, in the thigh.",
        "option:rtg-2026:m18:aula-05:c1:b": "The sternum, in the chest.",
        "option:rtg-2026:m18:aula-05:c1:c": "The hip bone.",
        "option:rtg-2026:m18:aula-05:c1:d": "The sacrum, in the spine."
      },
      "feedback": {
        "correct": "That spine is the front tip of the iliac crest, the upper border of the hip bone.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m18:aula-05:c2": {
      "prompt": "The jugular notch sits at the top of which bone?",
      "options": {
        "option:rtg-2026:m18:aula-05:c2:a": "The sternum.",
        "option:rtg-2026:m18:aula-05:c2:b": "The femur.",
        "option:rtg-2026:m18:aula-05:c2:c": "The scapula.",
        "option:rtg-2026:m18:aula-05:c2:d": "The hip bone."
      },
      "feedback": {
        "correct": "The jugular notch is the dip at the top of the sternum, at the base of the neck.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m18:aula-06:c1": {
      "prompt": "Ms. Marta asks why you are going to touch her waist. What is the best response?",
      "options": {
        "option:rtg-2026:m18:aula-06:c1:a": "Say it is routine and start without explaining more.",
        "option:rtg-2026:m18:aula-06:c1:b": "Explain I will locate a bone and ask permission.",
        "option:rtg-2026:m18:aula-06:c1:c": "Say it will not hurt and ask her to relax.",
        "option:rtg-2026:m18:aula-06:c1:d": "Ask her to trust me and explain afterward."
      },
      "feedback": {
        "correct": "Explaining the reason and asking permission respects the patient before touching.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m18:aula-06:c2": {
      "prompt": "Which pair of landmarks marks the upper rim of the hip bone and where it meets the opposite hip bone?",
      "options": {
        "option:rtg-2026:m18:aula-06:c2:a": "Jugular notch and pubic symphysis.",
        "option:rtg-2026:m18:aula-06:c2:b": "Iliac crest and greater trochanter.",
        "option:rtg-2026:m18:aula-06:c2:c": "Xiphoid process and iliac crest.",
        "option:rtg-2026:m18:aula-06:c2:d": "Iliac crest and pubic symphysis."
      },
      "feedback": {
        "correct": "The iliac crest is the upper rim of the hip bone, and the symphysis is where the two meet.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m18:aula-01": {
      "hook": "Complete the sentence: the skull, spine, and thoracic cage form the ... skeleton.",
      "guided": {
        "prompt": "The skull, spine, and thoracic cage form which skeletal division?",
        "options": {
          "option:rtg-2026:m18:aula-01:rg:a": "The appendicular division, of the limbs.",
          "option:rtg-2026:m18:aula-01:rg:b": "The axial division, the body's axis.",
          "option:rtg-2026:m18:aula-01:rg:c": "The girdles, which attach the limbs.",
          "option:rtg-2026:m18:aula-01:rg:d": "A separate group without a fixed name."
        },
        "feedback": {
          "correct": "Those three structures form the central axis of the body.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A simulated image shows only a model's femur and tibia. Which division do they belong to?",
        "options": {
          "option:rtg-2026:m18:aula-01:rt:a": "Axial, because they support body weight.",
          "option:rtg-2026:m18:aula-01:rt:b": "Axial, because they sit near the spine.",
          "option:rtg-2026:m18:aula-01:rt:c": "Appendicular, as limb bones.",
          "option:rtg-2026:m18:aula-01:rt:d": "Half in each division, depending on the bone."
        },
        "feedback": {
          "correct": "The femur and tibia are lower limb bones, so they belong to the appendicular skeleton.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m18:aula-02": {
      "hook": "Complete the sentence: the diaphysis is the middle ... and the epiphyses are the wide ...",
      "guided": {
        "prompt": "Which part of a long bone is the central shaft holding the medullary cavity?",
        "options": {
          "option:rtg-2026:m18:aula-02:rg:a": "The diaphysis.",
          "option:rtg-2026:m18:aula-02:rg:b": "The epiphysis.",
          "option:rtg-2026:m18:aula-02:rg:c": "The articular cartilage.",
          "option:rtg-2026:m18:aula-02:rg:d": "The growth plate."
        },
        "feedback": {
          "correct": "The diaphysis is the central shaft and houses the medullary cavity.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A small cube-shaped bone helps form the wrist. Which shape group does it belong to?",
        "options": {
          "option:rtg-2026:m18:aula-02:rt:a": "Long bones.",
          "option:rtg-2026:m18:aula-02:rt:b": "Flat bones.",
          "option:rtg-2026:m18:aula-02:rt:c": "Short bones.",
          "option:rtg-2026:m18:aula-02:rt:d": "Irregular bones."
        },
        "feedback": {
          "correct": "Cube-shaped bones are short bones, like the ones in the wrist.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m18:aula-03": {
      "hook": "Complete the sentence: in the lumbar curve, the concavity faces ...",
      "guided": {
        "prompt": "Which way does the concavity of the lumbar curve face?",
        "options": {
          "option:rtg-2026:m18:aula-03:rg:a": "Forward, like the thoracic curve.",
          "option:rtg-2026:m18:aula-03:rg:b": "Toward the patient's right side.",
          "option:rtg-2026:m18:aula-03:rg:c": "Toward the patient's left side.",
          "option:rtg-2026:m18:aula-03:rg:d": "Backward."
        },
        "feedback": {
          "correct": "In the lumbar region, just like the cervical region, the concavity faces backward.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "An infant starts holding up their head. Which spinal curve begins to form?",
        "options": {
          "option:rtg-2026:m18:aula-03:rt:a": "The lumbar curve.",
          "option:rtg-2026:m18:aula-03:rt:b": "The cervical curve.",
          "option:rtg-2026:m18:aula-03:rt:c": "The thoracic curve.",
          "option:rtg-2026:m18:aula-03:rt:d": "The sacrococcygeal curve."
        },
        "feedback": {
          "correct": "The cervical curve develops when an infant begins holding up the head.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m18:aula-04": {
      "hook": "Complete the sentence: a tendon connects ... to bone, and a ligament connects bone to ...",
      "guided": {
        "prompt": "What does a tendon connect?",
        "options": {
          "option:rtg-2026:m18:aula-04:rg:a": "Muscle to bone.",
          "option:rtg-2026:m18:aula-04:rg:b": "Bone to bone.",
          "option:rtg-2026:m18:aula-04:rg:c": "Cartilage to cartilage.",
          "option:rtg-2026:m18:aula-04:rg:d": "Bone to skin."
        },
        "feedback": {
          "correct": "A tendon attaches muscle to bone.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Straightening a bent knee increases the angle between the thigh and lower leg. What movement is that?",
        "options": {
          "option:rtg-2026:m18:aula-04:rt:a": "Flexion.",
          "option:rtg-2026:m18:aula-04:rt:b": "Abduction.",
          "option:rtg-2026:m18:aula-04:rt:c": "Extension.",
          "option:rtg-2026:m18:aula-04:rt:d": "Adduction."
        },
        "feedback": {
          "correct": "Extension straightens the joint and increases the angle.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m18:aula-05": {
      "hook": "Complete the sentence: the jugular notch sits at the base of the neck, at the top of the ...",
      "guided": {
        "prompt": "Which landmark is the dip at the base of the neck, at the top of the sternum?",
        "options": {
          "option:rtg-2026:m18:aula-05:rg:a": "The xiphoid process.",
          "option:rtg-2026:m18:aula-05:rg:b": "The pubic symphysis.",
          "option:rtg-2026:m18:aula-05:rg:c": "The greater trochanter.",
          "option:rtg-2026:m18:aula-05:rg:d": "The jugular notch."
        },
        "feedback": {
          "correct": "The jugular notch is the dip at the top of the sternum.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "On a pelvis model, Duda points to the rounded front tip of the iliac crest. Which landmark is that?",
        "options": {
          "option:rtg-2026:m18:aula-05:rt:a": "The femur's greater trochanter.",
          "option:rtg-2026:m18:aula-05:rt:b": "The anterior superior iliac spine.",
          "option:rtg-2026:m18:aula-05:rt:c": "The pubic symphysis in the pelvis.",
          "option:rtg-2026:m18:aula-05:rt:d": "The sternum's xiphoid process."
        },
        "feedback": {
          "correct": "The anterior superior iliac spine is the front tip of the iliac crest.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m18:aula-06": {
      "hook": "Complete the sentence: before touching, I explain the reason and ask ...",
      "guided": {
        "prompt": "What is the first step before touching a patient to locate a landmark?",
        "options": {
          "option:rtg-2026:m18:aula-06:rg:a": "Explain what you will do and ask permission.",
          "option:rtg-2026:m18:aula-06:rg:b": "Locate the landmark quickly to cause less fuss.",
          "option:rtg-2026:m18:aula-06:rg:c": "Wait for the patient to ask to be touched.",
          "option:rtg-2026:m18:aula-06:rg:d": "Touch lightly so they barely notice it."
        },
        "feedback": {
          "correct": "Explaining and asking permission come before any touch.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "At the bench, Caio points to the curved upper border of one hip bone on a pelvis model. Which landmark is that?",
        "options": {
          "option:rtg-2026:m18:aula-06:rt:a": "The pubic symphysis.",
          "option:rtg-2026:m18:aula-06:rt:b": "The greater trochanter.",
          "option:rtg-2026:m18:aula-06:rt:c": "The xiphoid process.",
          "option:rtg-2026:m18:aula-06:rt:d": "The iliac crest."
        },
        "feedback": {
          "correct": "The iliac crest is the curved upper border of the hip bone.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
