// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M07_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m07",
  "unitId": "unit:rtg-2026:m07",
  "contentVersion": "rtg-2026-m07-v1",
  "locale": "en-US",
  "materialSha256": "3be3a304124a12709db17deae57ed1f1c7288b574a78a979b6116a666c8b7056",
  "presentation": {
    "title": "Musculoskeletal Positioning",
    "description": "Connect bony landmarks of the limbs, girdles, and spine to introductory projections, alignment and coverage criteria, and safe adaptations for patient limitations.",
    "unitTitle": "Musculoskeletal Positioning",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Musculoskeletal Positioning."
    }
  },
  "activities": {
    "activity:rtg-2026:m07:aula-01": {
      "step:rtg-2026:m07:aula-01:abertura": {
        "kind": "presentation",
        "title": "Upper Extremity",
        "body": "Match bony landmarks of the upper extremity to three introductory projections.",
        "dialogue": {
          "setting": "Radiography room in the simulation lab",
          "lines": [
            {
              "text": "PA hand, lateral wrist, lateral elbow. It all sounds like \"arm on the table\" to me. How can I tell whether each image came out right?"
            },
            {
              "text": "In the imaging room, we find the bone before we touch the controls. Each projection shows a landmark a particular way."
            },
            {
              "text": "Let's map it out. Which bone is on the thumb side, and what should each projection show?"
            }
          ]
        }
      },
      "step:rtg-2026:m07:aula-01:conceito": {
        "kind": "presentation",
        "title": "Landmarks guide the projection",
        "body": "In anatomical position, the radius is lateral on the thumb side and the ulna is medial. The olecranon, part of the ulna, forms the tip of the elbow. The wrist has eight carpals in two rows. The hand also has five metacarpals and 14 phalanges. In the reference PA hand, the palm rests on the image receptor, the fingers are evenly spaced, and coverage extends from the fingertips through the wrist. The lateral wrist shows superimposed radius and ulna. The lateral elbow shows the olecranon in profile with about 90° of flexion. Use these examples for study and follow local protocols in practice.",
        "keyPoints": [
          "The radius is on the thumb side. The ulna is on the little-finger side.",
          "Each projection has specific image criteria.",
          "Two projections at 90° can reveal details hidden on one."
        ]
      },
      "interaction:rtg-2026:m07:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: You describe a classmate's forearm in anatomical position. Which way do their palms face?",
        "help": "Picture a person standing in anatomical position before moving their forearms.",
        "feedback": {
          "correct": "With the palms forward, the thumb is lateral, on the same side as the radius.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "You describe a classmate's forearm in anatomical position. Which way do their palms face?",
        "options": {
          "option:rtg-2026:m07:aula-01:i1:a": {
            "label": "Backward, with the thumbs toward the body",
            "explanation": "Palms facing backward turn the thumbs inward. Think back to anatomical position."
          },
          "option:rtg-2026:m07:aula-01:i1:b": {
            "label": "Forward, with the thumbs pointing out",
            "explanation": "With the palms forward, the thumb is lateral, on the same side as the radius."
          },
          "option:rtg-2026:m07:aula-01:i1:c": {
            "label": "Toward the thighs, with the thumbs pointing forward",
            "explanation": "That's an everyday resting position. Think about the reference position anatomists use."
          },
          "option:rtg-2026:m07:aula-01:i1:d": {
            "label": "Up, with the elbows flexed at 90°",
            "explanation": "Flexing the elbows changes the position of the whole extremity. Think of the arms extended at the sides."
          }
        }
      },
      "interaction:rtg-2026:m07:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each bony landmark to its location in the upper extremity.",
        "help": "Proximal is closer to the shoulder. Distal is closer to the hand.",
        "feedback": {
          "correct": "These four landmarks help you orient yourself from shoulder to wrist before you choose a projection.",
          "incorrect": "Sort the landmarks by humerus or forearm first. Then decide which end is proximal or distal."
        },
        "prompt": "Match each bony landmark to its location in the upper extremity.",
        "pairs": {
          "pair:rtg-2026:m07:aula-01:i2:1": {
            "left": "Olecranon",
            "right": "Proximal ulna at the tip of the elbow"
          },
          "pair:rtg-2026:m07:aula-01:i2:2": {
            "left": "Radial styloid process",
            "right": "Distal forearm on the thumb side"
          },
          "pair:rtg-2026:m07:aula-01:i2:3": {
            "left": "Medial epicondyle",
            "right": "Distal humerus on the inner side"
          },
          "pair:rtg-2026:m07:aula-01:i2:4": {
            "left": "Greater tubercle",
            "right": "Proximal humerus on the lateral side"
          }
        }
      },
      "interaction:rtg-2026:m07:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Order the upper extremity bones from proximal to distal.",
        "help": "The carpals lie between the forearm and the palm.",
        "feedback": {
          "correct": "Arm, forearm, wrist, palm, fingers. Follow that same order when you check image coverage.",
          "incorrect": "Start with the bone that articulates with the scapula. Work toward the fingertips."
        },
        "prompt": "Order the upper extremity bones from proximal to distal.",
        "items": {
          "item:rtg-2026:m07:aula-01:i3:4": "Metacarpals",
          "item:rtg-2026:m07:aula-01:i3:1": "Humerus",
          "item:rtg-2026:m07:aula-01:i3:5": "Phalanges",
          "item:rtg-2026:m07:aula-01:i3:2": "Radius and ulna",
          "item:rtg-2026:m07:aula-01:i3:3": "Carpals"
        }
      },
      "interaction:rtg-2026:m07:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which criterion from the reference did the image fail to meet?",
        "help": "Compare the anatomy the projection should include with the edge of the field.",
        "feedback": {
          "correct": "Coverage should extend from the fingertips through the wrist. This field ends at the metacarpals. Describe what's missing to your supervisor.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which criterion from the reference did the image fail to meet?",
        "context": "Prof. Lia describes a PA image of a manikin's hand. The fingers are evenly spaced with no rotation. The field ends halfway through the metacarpals and leaves out the wrist.",
        "options": {
          "option:rtg-2026:m07:aula-01:i4:a": {
            "label": "Evenly spaced fingers with no overlap",
            "explanation": "The fingers are evenly spaced and show no rotation. Look at where the field ends."
          },
          "option:rtg-2026:m07:aula-01:i4:b": {
            "label": "Palm against the image receptor",
            "explanation": "The reference PA projection starts with the palm against the image receptor. Look for what's missing from the field."
          },
          "option:rtg-2026:m07:aula-01:i4:c": {
            "label": "Olecranon visible in profile",
            "explanation": "The olecranon belongs to the lateral elbow criteria. Think about what the PA hand projection should include."
          },
          "option:rtg-2026:m07:aula-01:i4:d": {
            "label": "Coverage proximally through the wrist",
            "explanation": "Coverage should extend from the fingertips through the wrist. This field ends at the metacarpals. Describe what's missing to your supervisor."
          }
        }
      },
      "interaction:rtg-2026:m07:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A lateral wrist image shows the radius and ulna clearly separated. What does that tell you about positioning?",
        "help": "Picture two parallel bones and think about how they look straight from the side.",
        "feedback": {
          "correct": "The reference lateral wrist shows the radius and ulna superimposed. Seeing them side by side indicates that the forearm wasn't in a true lateral position.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A lateral wrist image shows the radius and ulna clearly separated. What does that tell you about positioning?",
        "options": {
          "option:rtg-2026:m07:aula-01:i5:a": {
            "label": "The forearm wasn't in a true lateral position",
            "explanation": "The reference lateral wrist shows the radius and ulna superimposed. Seeing them side by side indicates that the forearm wasn't in a true lateral position."
          },
          "option:rtg-2026:m07:aula-01:i5:b": {
            "label": "Distal coverage left the fingers out",
            "explanation": "Coverage tells you where the field ends. Check alignment by looking at how the bones overlap."
          },
          "option:rtg-2026:m07:aula-01:i5:c": {
            "label": "The side marker was placed on the wrong side",
            "explanation": "The marker identifies the side of the body. It doesn't affect the relationship between the radius and ulna."
          },
          "option:rtg-2026:m07:aula-01:i5:d": {
            "label": "The elbow was flexed about 90°",
            "explanation": "About 90° of flexion is part of the described position. Check what the expected overlap should look like."
          }
        }
      },
      "step:rtg-2026:m07:aula-01:fecho": {
        "kind": "presentation",
        "title": "From landmarks to projections",
        "body": "Locate the radius, ulna, olecranon, and carpals, and describe what the PA hand, lateral wrist, and lateral elbow projections should show. If a criterion fails, describe what you saw to your supervisor.",
        "dialogue": {
          "lines": [
            {
              "text": "Say what the projection should show before you look. That gives you something specific to check."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m07:aula-02": {
      "step:rtg-2026:m07:aula-02:abertura": {
        "kind": "presentation",
        "title": "Shoulder Girdle and Joints",
        "body": "Compare alignment and coverage in two shoulder projections described in words.",
        "dialogue": {
          "setting": "Classroom next to the imaging department",
          "lines": [
            {
              "text": "The clavicle and scapula connect the upper extremity to the trunk. How many joints can you count from the sternum to the humerus?"
            },
            {
              "text": "I only remembered the shoulder joint. There's one in the middle of the chest and one out near the shoulder too?"
            },
            {
              "text": "Three, then. Does the AP shoulder need to show them all or just the joint with the humerus?"
            }
          ]
        }
      },
      "step:rtg-2026:m07:aula-02:conceito": {
        "kind": "presentation",
        "title": "Three joints and two projections",
        "body": "The shoulder girdle includes the clavicle and scapula. The clavicle meets the manubrium at the sternoclavicular joint and the acromion at the acromioclavicular joint. The humeral head sits in the glenoid cavity at the glenohumeral joint. The reference AP shoulder includes the entire clavicle, scapula, and proximal third of the humerus, with slight overlap of the humeral head and glenoid. The scapular Y shows the scapula in profile. The body forms the stem, and the acromion and coracoid process form the arms. With normal alignment, the humeral head overlies the junction where the arms meet the stem.",
        "keyPoints": [
          "The three joints are sternoclavicular, acromioclavicular, and glenohumeral.",
          "Check coverage on the AP. The scapular Y shows the scapula in profile.",
          "The two projections complement each other at right angles."
        ]
      },
      "interaction:rtg-2026:m07:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: You already have a PA wrist image. Why does the reference ask for a lateral projection too?",
        "help": "Think about what you miss when you look at an object from only one side.",
        "feedback": {
          "correct": "Orthogonal projections show the region in two planes. One can reveal structures hidden in the other.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "You already have a PA wrist image. Why does the reference ask for a lateral projection too?",
        "options": {
          "option:rtg-2026:m07:aula-02:i1:a": {
            "label": "To increase contrast between the carpal bones",
            "explanation": "Technique and processing affect contrast. Think about what a different projection angle shows."
          },
          "option:rtg-2026:m07:aula-02:i1:b": {
            "label": "To make a side marker unnecessary",
            "explanation": "A side marker is still needed on each projection. Think about what you gain from another angle."
          },
          "option:rtg-2026:m07:aula-02:i1:c": {
            "label": "To see the region at 90° to the first projection",
            "explanation": "Orthogonal projections show the region in two planes. One can reveal structures hidden in the other."
          },
          "option:rtg-2026:m07:aula-02:i1:d": {
            "label": "To cut the exam time in half",
            "explanation": "A second projection takes additional time. Its benefit is the information it shows in another plane."
          }
        }
      },
      "interaction:rtg-2026:m07:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Order the structures from the center of the chest toward the arm.",
        "help": "Each joint's name tells you which structures meet there.",
        "feedback": {
          "correct": "That's the path from medial to lateral. The sternoclavicular joint is the shoulder girdle's only direct bony connection to the axial skeleton.",
          "incorrect": "Begin with the bone in the middle of the chest. The clavicle sits between two joints."
        },
        "prompt": "Order the structures from the center of the chest toward the arm.",
        "items": {
          "item:rtg-2026:m07:aula-02:i2:2": "Sternoclavicular joint",
          "item:rtg-2026:m07:aula-02:i2:3": "Clavicle",
          "item:rtg-2026:m07:aula-02:i2:4": "Acromioclavicular joint",
          "item:rtg-2026:m07:aula-02:i2:1": "Manubrium of the sternum",
          "item:rtg-2026:m07:aula-02:i2:5": "Acromion of the scapula"
        }
      },
      "interaction:rtg-2026:m07:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each scapular or clavicular structure to its description.",
        "help": "Think of a socket for glenoid and the sternum for sternal.",
        "feedback": {
          "correct": "The acromion and coracoid process form the two arms of the Y when the scapula is seen in profile.",
          "incorrect": "Identify which structure meets the clavicle, which receives the humerus, and which is hook-shaped."
        },
        "prompt": "Match each scapular or clavicular structure to its description.",
        "pairs": {
          "pair:rtg-2026:m07:aula-02:i3:1": {
            "left": "Acromion",
            "right": "Bony tip of the shoulder that meets the clavicle"
          },
          "pair:rtg-2026:m07:aula-02:i3:2": {
            "left": "Coracoid process",
            "right": "Hooklike projection from the top of the scapula"
          },
          "pair:rtg-2026:m07:aula-02:i3:3": {
            "left": "Glenoid cavity",
            "right": "Shallow socket for the humeral head"
          },
          "pair:rtg-2026:m07:aula-02:i3:4": {
            "left": "Sternal end",
            "right": "Medial tip of the clavicle near the manubrium"
          }
        }
      },
      "interaction:rtg-2026:m07:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Compared with the reference, what do you report to your supervisor?",
        "help": "List what the reference AP shoulder includes and check each structure against the descriptions.",
        "feedback": {
          "correct": "The reference includes the whole clavicle through the sternoclavicular joint. Describe what's missing and let your supervisor decide what comes next.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Compared with the reference, what do you report to your supervisor?",
        "context": "Caio describes two simulated AP shoulder images. Image 1 shows the entire clavicle, scapula, and proximal third of the humerus. Image 2 starts at the lateral half of the clavicle and leaves out the sternoclavicular joint.",
        "options": {
          "option:rtg-2026:m07:aula-02:i4:a": {
            "label": "Image 2 has incomplete medial coverage",
            "explanation": "The reference includes the whole clavicle through the sternoclavicular joint. Describe what's missing and let your supervisor decide what comes next."
          },
          "option:rtg-2026:m07:aula-02:i4:b": {
            "label": "Image 1 extends too far inferiorly",
            "explanation": "The proximal third of the humerus is part of the expected field. Compare image 2 with the reference."
          },
          "option:rtg-2026:m07:aula-02:i4:c": {
            "label": "Both images meet the coverage requirement",
            "explanation": "Image 2 cuts off the medial clavicle. Check the list of structures the reference AP shoulder includes."
          },
          "option:rtg-2026:m07:aula-02:i4:d": {
            "label": "Both images are rotated to the wrong side",
            "explanation": "The descriptions tell you where the fields end. The criterion to check here is coverage."
          }
        }
      },
      "interaction:rtg-2026:m07:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: On a scapular Y described in class, the humeral head appears anterior to the scapular body, away from the center of the Y. What should you do as a student?",
        "help": "Describe what you see before anyone interprets what it means.",
        "feedback": {
          "correct": "Report that the humeral head does not overlie the center of the Y. The responsible team handles interpretation and next steps.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "On a scapular Y described in class, the humeral head appears anterior to the scapular body, away from the center of the Y. What should you do as a student?",
        "options": {
          "option:rtg-2026:m07:aula-02:i5:a": {
            "label": "Record a diagnosis of dislocation",
            "explanation": "Naming the injury is diagnosis, which is outside the student's and imaging professional's roles. Stick to what the image shows."
          },
          "option:rtg-2026:m07:aula-02:i5:b": {
            "label": "Repeat the projection until the head is centered",
            "explanation": "A repeat adds exposure. The head's position may have a cause other than positioning, so ask your supervisor first."
          },
          "option:rtg-2026:m07:aula-02:i5:c": {
            "label": "Ignore it because the Y only assesses the clavicle",
            "explanation": "The Y shows the scapula in profile and the humeral head's position relative to it."
          },
          "option:rtg-2026:m07:aula-02:i5:d": {
            "label": "Describe the alignment and tell your supervisor",
            "explanation": "Report that the humeral head does not overlie the center of the Y. The responsible team handles interpretation and next steps."
          }
        }
      },
      "step:rtg-2026:m07:aula-02:fecho": {
        "kind": "presentation",
        "title": "Compare the projections before drawing conclusions",
        "body": "Identify the three shoulder girdle joints, check coverage on the AP shoulder, and find where the humeral head overlaps the center of the Y. If the alignment differs, describe it and tell your supervisor.",
        "dialogue": {
          "lines": [
            {
              "text": "Check whether the projection shows what you expected. The provider interpreting the image decides what it means."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m07:aula-03": {
      "step:rtg-2026:m07:aula-03:abertura": {
        "kind": "presentation",
        "title": "Lower Extremity",
        "body": "Locate lower extremity landmarks and check orientation in descriptions of knee and ankle projections.",
        "dialogue": {
          "setting": "Radiography room in the simulation lab",
          "lines": [
            {
              "text": "I twisted my foot getting off the bus. It hurts right here, on this bony bump on the outside of my ankle.",
              "name": "Mr. Jorge"
            },
            {
              "text": "That bump has a name. Knowing which bone it belongs to helps you orient the image."
            },
            {
              "text": "Tibia or fibula? How does that landmark help you tell the medial and lateral sides apart?"
            }
          ]
        }
      },
      "step:rtg-2026:m07:aula-03:conceito": {
        "kind": "presentation",
        "title": "Use medial and lateral landmarks",
        "body": "The femur has a lateral greater trochanter and ends in two condyles. The patella articulates only with the femur. The tibia is medial and bears weight. The fibula is slender and lateral. The tibia forms the medial malleolus and the fibula the lateral malleolus. The talus fits between them. In the reference AP knee, the condyles are symmetric and the patella overlies the distal femur. The lateral knee uses about 30° of flexion and shows superimposed femoral condyles. The AP ankle mortise projection uses 15° to 20° of medial rotation from the hip and shows a uniform joint space.",
        "keyPoints": [
          "The tibia and its malleolus are medial. The fibula and its malleolus are lateral.",
          "The femoral condyles overlap on the lateral knee.",
          "On the ankle mortise projection, look for even joint space and malleoli in profile."
        ]
      },
      "interaction:rtg-2026:m07:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: The reference uses two projections at 90° to check a joint. Which pair does that for the shoulder?",
        "help": "Look for two projections of the same region from the front and side.",
        "feedback": {
          "correct": "The scapular Y shows the scapula in profile. Its angle complements the AP shoulder.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "The reference uses two projections at 90° to check a joint. Which pair does that for the shoulder?",
        "options": {
          "option:rtg-2026:m07:aula-03:i1:a": {
            "label": "AP shoulder and scapular Y",
            "explanation": "The scapular Y shows the scapula in profile. Its angle complements the AP shoulder."
          },
          "option:rtg-2026:m07:aula-03:i1:b": {
            "label": "AP shoulder and AP clavicle",
            "explanation": "Both projections are frontal. Think about what a projection at 90° would add."
          },
          "option:rtg-2026:m07:aula-03:i1:c": {
            "label": "Two consecutive scapular Y projections",
            "explanation": "Repeating a projection doesn't add a second plane. Compare what the AP and Y show."
          },
          "option:rtg-2026:m07:aula-03:i1:d": {
            "label": "PA hand and lateral wrist",
            "explanation": "Those images show the hand and wrist. Look for a pair through the shoulder."
          }
        }
      },
      "interaction:rtg-2026:m07:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each projection to the image criterion from the reference.",
        "help": "Complete overlap of paired structures often comes from a projection from the side.",
        "feedback": {
          "correct": "Each criterion uses landmarks you've located: condyles, patella, malleoli, and phalanges.",
          "incorrect": "For each criterion, ask whether you're looking from the front or side and which joint you're checking."
        },
        "prompt": "Match each projection to the image criterion from the reference.",
        "pairs": {
          "pair:rtg-2026:m07:aula-03:i2:1": {
            "left": "AP knee",
            "right": "Symmetric condyles and patella over the distal femur"
          },
          "pair:rtg-2026:m07:aula-03:i2:2": {
            "left": "Lateral knee",
            "right": "Overlapping femoral condyles"
          },
          "pair:rtg-2026:m07:aula-03:i2:3": {
            "left": "AP ankle mortise",
            "right": "Even joint space and malleoli in profile"
          },
          "pair:rtg-2026:m07:aula-03:i2:4": {
            "left": "PA hand",
            "right": "Evenly spaced fingers with no rotation"
          }
        }
      },
      "interaction:rtg-2026:m07:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the lower extremity landmarks in order from proximal to distal.",
        "help": "Proximal is closer to the hip. Distal is closer to the toes.",
        "feedback": {
          "correct": "Hip, knee, lower leg, ankle, and foot. Use these landmarks to check coverage.",
          "incorrect": "The tibial tuberosity is near the top of the tibia and the malleolus is at the bottom."
        },
        "prompt": "Put the lower extremity landmarks in order from proximal to distal.",
        "items": {
          "item:rtg-2026:m07:aula-03:i3:4": "Medial malleolus",
          "item:rtg-2026:m07:aula-03:i3:1": "Greater trochanter of the femur",
          "item:rtg-2026:m07:aula-03:i3:3": "Tibial tuberosity",
          "item:rtg-2026:m07:aula-03:i3:2": "Femoral condyles",
          "item:rtg-2026:m07:aula-03:i3:5": "Metatarsals"
        }
      },
      "interaction:rtg-2026:m07:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: How can you identify the lateral side of the ankle in the description?",
        "help": "Which of the two bones is medial, and which is lateral?",
        "feedback": {
          "correct": "The fibula is lateral and ends at the lateral malleolus. If the marker or order conflicts with what you see, pause and ask for help.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How can you identify the lateral side of the ankle in the description?",
        "context": "The simulated order for Mr. Jorge is for ankle imaging. In Caio's AP image description, one lower leg bone is slender and the other is broad and bears weight. Duda wants to identify the lateral side.",
        "options": {
          "option:rtg-2026:m07:aula-03:i4:a": {
            "label": "The side with the wider bone, the tibia",
            "explanation": "The tibia is wider and lies on the medial side of the lower leg. Think back to where the bones sit."
          },
          "option:rtg-2026:m07:aula-03:i4:b": {
            "label": "The side where the collimated field is wider",
            "explanation": "The width of the field depends on collimation. Use the bones to orient the image."
          },
          "option:rtg-2026:m07:aula-03:i4:c": {
            "label": "The side with the slender bone, the fibula",
            "explanation": "The fibula is lateral and ends at the lateral malleolus. If the marker or order conflicts with what you see, pause and ask for help."
          },
          "option:rtg-2026:m07:aula-03:i4:d": {
            "label": "It's always the left side of the screen",
            "explanation": "Screen orientation can vary. Use the anatomy together with the side marker."
          }
        }
      },
      "interaction:rtg-2026:m07:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A lateral knee image shows the femoral condyles separated, one in front of the other. What does that suggest?",
        "help": "Think back to how the radius and ulna look on a true lateral wrist.",
        "feedback": {
          "correct": "The femoral condyles should overlap on the lateral projection. Separation indicates rotation. Describe it to your supervisor.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A lateral knee image shows the femoral condyles separated, one in front of the other. What does that suggest?",
        "options": {
          "option:rtg-2026:m07:aula-03:i5:a": {
            "label": "The upper field edge cuts off the distal femur",
            "explanation": "Coverage describes where the field ends. The separation of the condyles tells you about alignment."
          },
          "option:rtg-2026:m07:aula-03:i5:b": {
            "label": "The knee isn't in a true lateral position",
            "explanation": "The femoral condyles should overlap on the lateral projection. Separation indicates rotation. Describe it to your supervisor."
          },
          "option:rtg-2026:m07:aula-03:i5:c": {
            "label": "The patella was mistaken for the fibula",
            "explanation": "The patella is in front of the femur and the fibula sits beside the tibia. These landmarks don't explain the separated condyles."
          },
          "option:rtg-2026:m07:aula-03:i5:d": {
            "label": "The tibia and fibula switched sides",
            "explanation": "The tibia remains medial and the fibula remains lateral. Check what the condyles should do in a lateral projection."
          }
        }
      },
      "step:rtg-2026:m07:aula-03:fecho": {
        "kind": "presentation",
        "title": "Use anatomy to check orientation",
        "body": "Locate the greater trochanter, condyles, patella, and malleoli. Use the fibula to find the lateral side and the landmarks to check knee and ankle mortise projections. If the marker, order, and anatomy disagree, pause and ask for help.",
        "dialogue": {
          "lines": [
            {
              "text": "That bump on the outside of Mr. Jorge's ankle is the lateral malleolus of the fibula."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m07:aula-04": {
      "step:rtg-2026:m07:aula-04:abertura": {
        "kind": "presentation",
        "title": "Pelvis and Hip",
        "body": "Assess symmetry, coverage, and lower extremity rotation in a description of an AP pelvis.",
        "dialogue": {
          "setting": "Radiography room in the simulation lab",
          "lines": [
            {
              "text": "An AP pelvis sounds simple. The patient lies down and we make one exposure. Three things have to line up. What would you check?"
            },
            {
              "text": "Make sure they're straight, include everything, and … turn their feet inward?"
            },
            {
              "text": "Turning the feet inward helps show the proximal femurs. There's a situation where we don't try that."
            }
          ]
        }
      },
      "step:rtg-2026:m07:aula-04:conceito": {
        "kind": "presentation",
        "title": "Symmetry, coverage, and rotation",
        "body": "The ilium, ischium, and pubis meet at the acetabulum, the socket for the femoral head. The two pubic bones meet at the pubic symphysis. The reference AP pelvis extends from just above the iliac crests through the proximal third of the femurs. Without pelvic rotation, the obturator foramina and iliac wings appear symmetric. With about 15° to 20° or slightly more medial rotation of the legs, the greater trochanters appear in profile and the lesser trochanters partially overlap the femoral necks. With suspected fracture, leave the limb as positioned and ask the team for help under the facility's protocol.",
        "keyPoints": [
          "Check that the obturator foramina and iliac wings are symmetric.",
          "Check coverage from the iliac crests through the proximal third of both femurs.",
          "If you suspect a fracture, leave the limb unrotated and ask for help."
        ]
      },
      "interaction:rtg-2026:m07:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: You palpate the greater trochanter on an anatomy model. Where on the femur should you look?",
        "help": "Which prominence can you feel just under the skin at the level of the hip?",
        "feedback": {
          "correct": "The greater trochanter is the large lateral prominence you can feel under the skin at the hip.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "You palpate the greater trochanter on an anatomy model. Where on the femur should you look?",
        "options": {
          "option:rtg-2026:m07:aula-04:i1:a": {
            "label": "At the distal end near the knee",
            "explanation": "The condyles and epicondyles are near the knee. The trochanter is proximal."
          },
          "option:rtg-2026:m07:aula-04:i1:b": {
            "label": "On the medial side just below the neck",
            "explanation": "That's where the small, medial lesser trochanter sits."
          },
          "option:rtg-2026:m07:aula-04:i1:c": {
            "label": "In the center of the femoral head",
            "explanation": "The head fits into the acetabulum. Think about the bony prominences on the proximal femur."
          },
          "option:rtg-2026:m07:aula-04:i1:d": {
            "label": "On the lateral side of the proximal femur",
            "explanation": "The greater trochanter is the large lateral prominence you can feel under the skin at the hip."
          }
        }
      },
      "interaction:rtg-2026:m07:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each AP pelvis criterion to the feature it checks.",
        "help": "Coverage asks if everything fit. Symmetry asks if the pelvis is straight.",
        "feedback": {
          "correct": "Two checks are about coverage. One checks pelvic rotation and the other checks lower extremity rotation.",
          "incorrect": "Identify the criteria that tell you where the field ends. Then separate pelvic symmetry from leg position."
        },
        "prompt": "Match each AP pelvis criterion to the feature it checks.",
        "pairs": {
          "pair:rtg-2026:m07:aula-04:i2:1": {
            "left": "Symmetric obturator foramina",
            "right": "No rotation of the pelvis"
          },
          "pair:rtg-2026:m07:aula-04:i2:2": {
            "left": "Greater trochanters in profile",
            "right": "Medial rotation of the lower extremities"
          },
          "pair:rtg-2026:m07:aula-04:i2:3": {
            "left": "Iliac crests inside the field",
            "right": "Full superior coverage"
          },
          "pair:rtg-2026:m07:aula-04:i2:4": {
            "left": "Proximal third of both femurs in the field",
            "right": "Full inferior coverage"
          }
        }
      },
      "interaction:rtg-2026:m07:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Order the structures in the AP pelvis field from top to bottom.",
        "help": "The anterior superior iliac spine is at the front of the iliac crest.",
        "feedback": {
          "correct": "The reference places the centering point between the anterior superior iliac spine and the pubic symphysis.",
          "incorrect": "The iliac crests mark the upper limit. The femoral shafts reach the lower limit."
        },
        "prompt": "Order the structures in the AP pelvis field from top to bottom.",
        "items": {
          "item:rtg-2026:m07:aula-04:i3:2": "Anterior superior iliac spines",
          "item:rtg-2026:m07:aula-04:i3:1": "Iliac crests",
          "item:rtg-2026:m07:aula-04:i3:3": "Pubic symphysis",
          "item:rtg-2026:m07:aula-04:i3:4": "Proximal third of the femoral shafts"
        }
      },
      "interaction:rtg-2026:m07:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What's the safe next step?",
        "help": "Review when the reference says to avoid medial rotation.",
        "feedback": {
          "correct": "With a suspected fracture, leave her in the current position. Describe what you found and plan any adaptation with your supervisor.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What's the safe next step?",
        "context": "Ms. Marta, a 78-year-old simulated patient, arrives on a stretcher after a fall for an AP pelvis. She has severe pain in her right groin, and the order notes a suspected fracture. Duda gets ready to turn both feet inward as usual.",
        "options": {
          "option:rtg-2026:m07:aula-04:i4:a": {
            "label": "Turn both feet inward slowly, as far as she tolerates",
            "explanation": "The reference says to avoid rotating a limb with suspected fracture, even slowly. Think about who can help."
          },
          "option:rtg-2026:m07:aula-04:i4:b": {
            "label": "Leave the limb unrotated and ask the team for help",
            "explanation": "With a suspected fracture, leave her in the current position. Describe what you found and plan any adaptation with your supervisor."
          },
          "option:rtg-2026:m07:aula-04:i4:c": {
            "label": "Rotate only the leg without pain and take the image",
            "explanation": "Moving only the unaffected leg would still mean deciding alone. Pause and describe the situation to the team first."
          },
          "option:rtg-2026:m07:aula-04:i4:d": {
            "label": "Ask her to turn her right leg in herself",
            "explanation": "The painful limb would still move. Check what the reference says about suspected fracture."
          }
        }
      },
      "interaction:rtg-2026:m07:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: On an AP pelvis, the right obturator foramen appears wide and the left narrow. The iliac wings also differ in width. What do you report?",
        "help": "When paired structures look different, think about how the patient was positioned.",
        "feedback": {
          "correct": "Asymmetry of the obturator foramina and iliac wings indicates pelvic rotation. Describe the technical finding to your supervisor before any repeat.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "On an AP pelvis, the right obturator foramen appears wide and the left narrow. The iliac wings also differ in width. What do you report?",
        "options": {
          "option:rtg-2026:m07:aula-04:i5:a": {
            "label": "The upper part of the field is missing",
            "explanation": "Look at the difference between the two sides. The description is about symmetry."
          },
          "option:rtg-2026:m07:aula-04:i5:b": {
            "label": "The lower extremities are rotated too far medially",
            "explanation": "The trochanters indicate leg rotation. Unequal foramina and iliac wings indicate rotation of the pelvis itself."
          },
          "option:rtg-2026:m07:aula-04:i5:c": {
            "label": "The pelvis appears rotated to one side",
            "explanation": "Asymmetry of the obturator foramina and iliac wings indicates pelvic rotation. Describe the technical finding to your supervisor before any repeat."
          },
          "option:rtg-2026:m07:aula-04:i5:d": {
            "label": "The patient has a right ischial injury",
            "explanation": "The provider interpreting the image can assess injury. As a student, describe the alignment."
          }
        }
      },
      "step:rtg-2026:m07:aula-04:fecho": {
        "kind": "presentation",
        "title": "Three checks on one image",
        "body": "Check the AP pelvis for symmetry and coverage from the iliac crests through the proximal third of the femurs. Use the trochanters to assess leg rotation. Leave a limb unrotated when fracture is suspected.",
        "dialogue": {
          "lines": [
            {
              "text": "Technical criteria serve the patient. When positioning and patient safety conflict, prioritize the patient and decide with the team."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m07:aula-05": {
      "step:rtg-2026:m07:aula-05:abertura": {
        "kind": "presentation",
        "title": "Spine",
        "body": "Relate spinal regions to their landmarks and check coverage on lateral projections.",
        "dialogue": {
          "setting": "Classroom next to the imaging department",
          "lines": [
            {
              "text": "Cervical, thoracic, lumbar. I know them on a test. On a lateral image, I never know where one ends."
            },
            {
              "text": "Count with me. How many vertebrae do you need to see before calling the cervical coverage complete?"
            },
            {
              "text": "Seven sounds obvious. Does the transition to the thoracic spine count too?"
            }
          ]
        }
      },
      "step:rtg-2026:m07:aula-05:conceito": {
        "kind": "presentation",
        "title": "Regions, landmarks, and junctions",
        "body": "The spine has seven cervical, 12 thoracic, and five lumbar vertebrae, followed by the sacrum and coccyx. The atlas (C1) supports the skull. The axis (C2) has the dens. C7 has a spinous process you can feel at the base of the neck. The thoracic vertebrae articulate with the ribs. The lumbar vertebrae have larger bodies. A lateral cervical projection should show C1 through the C7-T1 junction. The reference lateral lumbar projection centers at the iliac crests and covers T12-L1 through the sacrum. A line across the crests usually crosses near L4-L5, with individual variation.",
        "keyPoints": [
          "The spine has 7 cervical, 12 thoracic, and 5 lumbar vertebrae, plus the sacrum and coccyx.",
          "The lateral cervical projection shows C1 through C7-T1.",
          "The iliac crests are surface landmarks for the lumbar spine."
        ]
      },
      "interaction:rtg-2026:m07:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: You used the iliac crest to check AP pelvis coverage. Where would you palpate it on a classmate?",
        "help": "Look for the highest part of the bony pelvis you can feel under the skin.",
        "feedback": {
          "correct": "The iliac crest is the curved upper border of the ilium. You can feel it with your hands on your waist.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "You used the iliac crest to check AP pelvis coverage. Where would you palpate it on a classmate?",
        "options": {
          "option:rtg-2026:m07:aula-05:i1:a": {
            "label": "At the front of the hip near the groin",
            "explanation": "The pubic region is near the groin. The crest is the top edge of the ilium."
          },
          "option:rtg-2026:m07:aula-05:i1:b": {
            "label": "At waist level along the top of the ilium",
            "explanation": "The iliac crest is the curved upper border of the ilium. You can feel it with your hands on your waist."
          },
          "option:rtg-2026:m07:aula-05:i1:c": {
            "label": "At the bottom where they bear weight while sitting",
            "explanation": "The ischial tuberosities support the body when sitting. They are at the bottom of the pelvis."
          },
          "option:rtg-2026:m07:aula-05:i1:d": {
            "label": "On the outer thigh below the hip",
            "explanation": "At the side of the upper thigh, you feel the greater trochanter of the femur."
          }
        }
      },
      "interaction:rtg-2026:m07:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Order these spinal landmarks and regions from top to bottom.",
        "help": "The vertebral numbers increase from top to bottom within each region.",
        "feedback": {
          "correct": "C1 and C2 are at the top of the cervical spine and C7 ends it. Next come the 12 thoracic and five lumbar vertebrae.",
          "incorrect": "The atlas supports the skull, and C7 is the last cervical vertebra."
        },
        "prompt": "Order these spinal landmarks and regions from top to bottom.",
        "items": {
          "item:rtg-2026:m07:aula-05:i2:2": "Axis (C2)",
          "item:rtg-2026:m07:aula-05:i2:1": "Atlas (C1)",
          "item:rtg-2026:m07:aula-05:i2:4": "Thoracic vertebrae",
          "item:rtg-2026:m07:aula-05:i2:3": "C7 with its prominent spinous process",
          "item:rtg-2026:m07:aula-05:i2:5": "Lumbar vertebrae"
        }
      },
      "interaction:rtg-2026:m07:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each spinal region to a feature that helps identify it.",
        "help": "Only one region articulates with the ribs, and only one of these regions has fused vertebrae.",
        "feedback": {
          "correct": "Use rib articulations, vertebral body size, and fusion to tell the regions apart.",
          "incorrect": "Start with the vertebral count for each region and then look for the ribs."
        },
        "prompt": "Match each spinal region to a feature that helps identify it.",
        "pairs": {
          "pair:rtg-2026:m07:aula-05:i3:1": {
            "left": "Cervical",
            "right": "Seven vertebrae, including the atlas and axis"
          },
          "pair:rtg-2026:m07:aula-05:i3:2": {
            "left": "Thoracic",
            "right": "Twelve vertebrae that articulate with ribs"
          },
          "pair:rtg-2026:m07:aula-05:i3:3": {
            "left": "Lumbar",
            "right": "Five vertebrae with larger bodies"
          },
          "pair:rtg-2026:m07:aula-05:i3:4": {
            "left": "Sacral",
            "right": "Five vertebrae fused into one bone"
          }
        }
      },
      "interaction:rtg-2026:m07:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: How does this image compare with the coverage criterion?",
        "help": "Count the cervical vertebrae and check where they meet the next region.",
        "feedback": {
          "correct": "A lateral cervical projection needs to show C1 through C7-T1. Describe what's missing and let your supervisor decide whether an additional projection is needed.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How does this image compare with the coverage criterion?",
        "context": "Caio describes a lateral cervical image of a manikin. C1 through C6 are clear, but the shoulders obscure the lower levels. Duda suggests accepting it because almost everything is visible.",
        "options": {
          "option:rtg-2026:m07:aula-05:i4:a": {
            "label": "Incomplete: it doesn't show the C7-T1 junction",
            "explanation": "A lateral cervical projection needs to show C1 through C7-T1. Describe what's missing and let your supervisor decide whether an additional projection is needed."
          },
          "option:rtg-2026:m07:aula-05:i4:b": {
            "label": "Complete: six vertebrae are enough",
            "explanation": "There are seven cervical vertebrae. The transition to T1 is also part of the criterion."
          },
          "option:rtg-2026:m07:aula-05:i4:c": {
            "label": "Complete: the shoulders always hide C7",
            "explanation": "The shoulders can obscure lower levels. You still need to see the junction in the complete study."
          },
          "option:rtg-2026:m07:aula-05:i4:d": {
            "label": "Incomplete: it leaves out the sacrum and coccyx",
            "explanation": "The sacrum and coccyx lie at the other end of the spine. Check the lower boundary of cervical coverage."
          }
        }
      },
      "interaction:rtg-2026:m07:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A lateral lumbar image shows L2 through L5. It misses T12-L1 and the sacrum. What do you report?",
        "help": "Compare the first and last visible levels with the expected boundaries.",
        "feedback": {
          "correct": "The reference lateral lumbar projection covers T12-L1 through the sacrum. Describe both gaps to your supervisor before considering a repeat.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A lateral lumbar image shows L2 through L5. It misses T12-L1 and the sacrum. What do you report?",
        "options": {
          "option:rtg-2026:m07:aula-05:i5:a": {
            "label": "Complete coverage, since most lumbar levels are shown",
            "explanation": "The criterion calls for the entire region, including the upper and lower boundaries."
          },
          "option:rtg-2026:m07:aula-05:i5:b": {
            "label": "The pelvis is rotated to one side",
            "explanation": "Rotation affects the overlap of paired structures. This description gives the field boundaries."
          },
          "option:rtg-2026:m07:aula-05:i5:c": {
            "label": "The obturator foramina are asymmetric",
            "explanation": "The obturator foramina are used to check an AP pelvis. Here you're checking lateral lumbar coverage."
          },
          "option:rtg-2026:m07:aula-05:i5:d": {
            "label": "Coverage is incomplete at both ends",
            "explanation": "The reference lateral lumbar projection covers T12-L1 through the sacrum. Describe both gaps to your supervisor before considering a repeat."
          }
        }
      },
      "step:rtg-2026:m07:aula-05:fecho": {
        "kind": "presentation",
        "title": "Check the spine by region",
        "body": "Count the vertebrae in each region. Recognize the atlas, axis, and C7, use the iliac crests as lumbar landmarks, and look for the C7-T1 junction on a lateral cervical projection. Report incomplete coverage to your supervisor.",
        "dialogue": {
          "lines": [
            {
              "text": "\"Almost everything\" isn't a criterion. I'll count the vertebrae before I judge coverage."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m07:aula-06": {
      "step:rtg-2026:m07:aula-06:abertura": {
        "kind": "presentation",
        "title": "Positioning With Limited Mobility",
        "body": "Choose a safe positioning adaptation and ask for help when the patient can't be moved.",
        "dialogue": {
          "setting": "Radiography room in the simulated emergency department",
          "lines": [
            {
              "text": "Please don't ask me to turn onto my side. It hurts a lot even when you touch my leg.",
              "name": "Mr. Jorge"
            },
            {
              "text": "The order includes a lateral. How can we get it if he can't turn?"
            },
            {
              "text": "The patient doesn't have to turn. We can reposition the tube and detector too."
            },
            {
              "text": "What can you move around the patient? Who do you ask to help decide?"
            }
          ]
        }
      },
      "step:rtg-2026:m07:aula-06:conceito": {
        "kind": "presentation",
        "title": "Work around the patient",
        "body": "Severe pain or suspected injury can rule out standard positioning. The reference describes a horizontal-beam lateral with the patient supine. The beam passes from the side with little or no patient movement. For the hip, leave the affected leg in place and adjust the stretcher or mattress. For suspected spinal injury, keep the patient supine. The team manages any movement under facility protocol. If a 90° projection is impossible, a different angle can still add information. In this exercise, pause, describe the limitation, agree on an adaptation, adjust the equipment, and check the resulting image.",
        "keyPoints": [
          "Move the tube, detector, or stretcher as appropriate. Keep the injured limb in place.",
          "A horizontal beam can produce a lateral projection with the patient supine.",
          "Pause, describe the limitation, and ask for help before adapting."
        ]
      },
      "interaction:rtg-2026:m07:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: The reference AP pelvis uses medial leg rotation. When should you avoid it?",
        "help": "Think about what might worsen if you rotated the limb.",
        "feedback": {
          "correct": "Leave the limb in place and call the team when a fracture is suspected.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "The reference AP pelvis uses medial leg rotation. When should you avoid it?",
        "options": {
          "option:rtg-2026:m07:aula-06:i1:a": {
            "label": "When the patient is an older adult",
            "explanation": "Age alone doesn't determine this. Review the condition specified in the reference."
          },
          "option:rtg-2026:m07:aula-06:i1:b": {
            "label": "When the image is acquired upright",
            "explanation": "The projection can be performed upright or supine. Check the condition that limits rotation."
          },
          "option:rtg-2026:m07:aula-06:i1:c": {
            "label": "When a fracture is suspected",
            "explanation": "Leave the limb in place and call the team when a fracture is suspected."
          },
          "option:rtg-2026:m07:aula-06:i1:d": {
            "label": "When the field includes the iliac crests",
            "explanation": "The iliac crests are part of the expected field. Coverage doesn't limit leg rotation."
          }
        }
      },
      "interaction:rtg-2026:m07:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each simulated situation to an adaptation from the reference.",
        "help": "Each adaptation keeps you from turning or lifting the injured limb.",
        "feedback": {
          "correct": "Each adaptation protects the patient by changing the equipment or support as appropriate.",
          "incorrect": "For each situation, think about what can move without moving the area in pain."
        },
        "prompt": "Match each simulated situation to an adaptation from the reference.",
        "pairs": {
          "pair:rtg-2026:m07:aula-06:i2:1": {
            "left": "Lateral hip with severe pain",
            "right": "Horizontal beam with the affected leg left in place"
          },
          "pair:rtg-2026:m07:aula-06:i2:2": {
            "left": "Fine positioning adjustment for the hip",
            "right": "Adjust the stretcher or mattress and leave the limb in place"
          },
          "pair:rtg-2026:m07:aula-06:i2:3": {
            "left": "Suspected spinal injury",
            "right": "Keep the patient supine and have the team decide"
          },
          "pair:rtg-2026:m07:aula-06:i2:4": {
            "left": "A projection at 90° is impossible",
            "right": "Second projection at a different angle"
          }
        }
      },
      "interaction:rtg-2026:m07:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the study steps in order for adapting when the patient can't tolerate standard positioning.",
        "help": "The first step protects the patient. The last checks the image.",
        "feedback": {
          "correct": "Patient safety comes first. Decide with the team before adjusting the technique and checking the image. In practice, follow local protocol.",
          "incorrect": "Stop and agree on the adaptation with your supervisor before adjusting equipment."
        },
        "prompt": "Put the study steps in order for adapting when the patient can't tolerate standard positioning.",
        "items": {
          "item:rtg-2026:m07:aula-06:i3:1": "Stop the movement that caused pain",
          "item:rtg-2026:m07:aula-06:i3:4": "Position the tube and detector around the patient",
          "item:rtg-2026:m07:aula-06:i3:2": "Describe the limitation to the team",
          "item:rtg-2026:m07:aula-06:i3:5": "Check the image against the criteria",
          "item:rtg-2026:m07:aula-06:i3:3": "Agree on an adaptation with your supervisor"
        }
      },
      "interaction:rtg-2026:m07:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What is the safe next step in this situation?",
        "help": "Review what the reference says about moving a patient with suspected spinal injury.",
        "feedback": {
          "correct": "Leave him supine and explain the situation. The team follows facility protocol to choose an adaptation, such as a horizontal-beam lateral.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What is the safe next step in this situation?",
        "context": "After a fall down stairs, Mr. Jorge arrives supine on a stretcher with a suspected spinal injury. The order includes a lateral lumbar projection. The room is busy. Duda suggests quickly turning him with his companion's help.",
        "options": {
          "option:rtg-2026:m07:aula-06:i4:a": {
            "label": "Turn him with his companion's help",
            "explanation": "A suspected spinal injury calls for avoiding that movement. An extra person doesn't change the restriction."
          },
          "option:rtg-2026:m07:aula-06:i4:b": {
            "label": "Ask him to turn himself slowly",
            "explanation": "Turning still moves the spine. Keep him supine and leave any movement to the team."
          },
          "option:rtg-2026:m07:aula-06:i4:c": {
            "label": "Take only the AP and end the exam",
            "explanation": "Ending the exam on your own leaves the order incomplete. Pause, describe the limitation, and agree on an adaptation with the team."
          },
          "option:rtg-2026:m07:aula-06:i4:d": {
            "label": "Keep him supine and call the team",
            "explanation": "Leave him supine and explain the situation. The team follows facility protocol to choose an adaptation, such as a horizontal-beam lateral."
          }
        }
      },
      "interaction:rtg-2026:m07:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which adaptation would you propose to your supervisor?",
        "help": "If the patient can't turn, what equipment can change direction?",
        "feedback": {
          "correct": "A horizontal beam gives the lateral ankle projection with little or no movement while she stays supine. Propose it to your supervisor for confirmation.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which adaptation would you propose to your supervisor?",
        "context": "Ms. Marta, a simulated inpatient, is supine and cannot be turned. The order asks for AP and lateral ankle projections. Her leg can rest on the bed without pain.",
        "options": {
          "option:rtg-2026:m07:aula-06:i5:a": {
            "label": "A horizontal-beam lateral without turning her",
            "explanation": "A horizontal beam gives the lateral ankle projection with little or no movement while she stays supine. Propose it to your supervisor for confirmation."
          },
          "option:rtg-2026:m07:aula-06:i5:b": {
            "label": "A standard lateral by turning her slightly",
            "explanation": "Even a slight turn goes against the restriction. Think about what you can move around the patient."
          },
          "option:rtg-2026:m07:aula-06:i5:c": {
            "label": "Two AP projections, one after the other",
            "explanation": "Repeating the same projection gives you no additional plane. The second projection needs a different angle."
          },
          "option:rtg-2026:m07:aula-06:i5:d": {
            "label": "Skip the lateral and record that it wasn't possible",
            "explanation": "A student can't decide to omit part of the order. Discuss the available adaptation with your supervisor."
          }
        }
      },
      "step:rtg-2026:m07:aula-06:fecho": {
        "kind": "presentation",
        "title": "Adapt with the team",
        "body": "Recognize when the standard position is unsuitable. Ask for help before changing the setup, and adjust the tube, detector, or stretcher instead of moving the injured limb. Aim for a second projection even if it requires another angle.",
        "dialogue": {
          "lines": [
            {
              "text": "Put patient safety first. We can figure out the image together."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m07:aula-01:c1": {
      "prompt": "Which landmark of the ulna forms the tip of the elbow and appears in profile on the reference lateral elbow?",
      "options": {
        "option:rtg-2026:m07:aula-01:c1:a": "Ulnar styloid process",
        "option:rtg-2026:m07:aula-01:c1:b": "Lateral epicondyle",
        "option:rtg-2026:m07:aula-01:c1:c": "Olecranon",
        "option:rtg-2026:m07:aula-01:c1:d": "Lesser tubercle"
      },
      "feedback": {
        "correct": "The olecranon is at the proximal end of the ulna. It forms the tip of the elbow and appears in profile on this projection.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m07:aula-01:c2": {
      "prompt": "An AP image shows the forearm in anatomical position. Which bone is on the thumb side?",
      "options": {
        "option:rtg-2026:m07:aula-01:c2:a": "Radius",
        "option:rtg-2026:m07:aula-01:c2:b": "Ulna",
        "option:rtg-2026:m07:aula-01:c2:c": "Humerus",
        "option:rtg-2026:m07:aula-01:c2:d": "Scaphoid"
      },
      "feedback": {
        "correct": "In anatomical position, the radius is lateral on the thumb side and the ulna is medial.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m07:aula-02:c1": {
      "prompt": "Which joint marks the medial coverage limit in the reference AP shoulder?",
      "options": {
        "option:rtg-2026:m07:aula-02:c1:a": "Glenohumeral",
        "option:rtg-2026:m07:aula-02:c1:b": "Sternoclavicular",
        "option:rtg-2026:m07:aula-02:c1:c": "Acromioclavicular",
        "option:rtg-2026:m07:aula-02:c1:d": "Distal radioulnar"
      },
      "feedback": {
        "correct": "The reference covers the entire clavicle through the sternoclavicular joint.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m07:aula-02:c2": {
      "prompt": "Which structures form the upper arms of the scapular Y?",
      "options": {
        "option:rtg-2026:m07:aula-02:c2:a": "Clavicle and first rib",
        "option:rtg-2026:m07:aula-02:c2:b": "Humeral head and glenoid cavity",
        "option:rtg-2026:m07:aula-02:c2:c": "Medial border and inferior angle",
        "option:rtg-2026:m07:aula-02:c2:d": "Acromion and coracoid process"
      },
      "feedback": {
        "correct": "Viewed in profile, the body forms the stem. The acromion and coracoid process form the arms.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m07:aula-03:c1": {
      "prompt": "Which bone forms the medial malleolus, the bump on the inside of the ankle?",
      "options": {
        "option:rtg-2026:m07:aula-03:c1:a": "Fibula",
        "option:rtg-2026:m07:aula-03:c1:b": "Talus",
        "option:rtg-2026:m07:aula-03:c1:c": "Calcaneus",
        "option:rtg-2026:m07:aula-03:c1:d": "Tibia"
      },
      "feedback": {
        "correct": "The distal end of the tibia forms the medial malleolus.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m07:aula-03:c2": {
      "prompt": "In the reference AP ankle mortise, where does the medial rotation start?",
      "options": {
        "option:rtg-2026:m07:aula-03:c2:a": "At the ankle, by rotating the foot only",
        "option:rtg-2026:m07:aula-03:c2:b": "At the hip, by rotating the whole limb",
        "option:rtg-2026:m07:aula-03:c2:c": "At the knee, with 90° of flexion",
        "option:rtg-2026:m07:aula-03:c2:d": "At the trunk, by turning the patient onto their side"
      },
      "feedback": {
        "correct": "Rotate the whole limb medially from the hip by 15° to 20° until the line between the malleoli is parallel to the image receptor.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m07:aula-04:c1": {
      "prompt": "Which paired structures do you compare to check pelvic rotation on an AP pelvis?",
      "options": {
        "option:rtg-2026:m07:aula-04:c1:a": "Obturator foramina and iliac wings",
        "option:rtg-2026:m07:aula-04:c1:b": "Greater and lesser trochanters",
        "option:rtg-2026:m07:aula-04:c1:c": "Iliac crests and proximal femurs",
        "option:rtg-2026:m07:aula-04:c1:d": "Femoral condyles and patellae"
      },
      "feedback": {
        "correct": "The obturator foramina and iliac wings look symmetric without pelvic rotation.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m07:aula-04:c2": {
      "prompt": "Where is the superior limit of the reference AP pelvis?",
      "options": {
        "option:rtg-2026:m07:aula-04:c2:a": "At the pubic symphysis",
        "option:rtg-2026:m07:aula-04:c2:b": "At the anterior superior iliac spines",
        "option:rtg-2026:m07:aula-04:c2:c": "Just above the iliac crests",
        "option:rtg-2026:m07:aula-04:c2:d": "At the middle of the thoracic spine"
      },
      "feedback": {
        "correct": "The field starts just above the iliac crests to include the entire bony pelvis.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m07:aula-05:c1": {
      "prompt": "A lateral spine description mentions vertebrae that articulate with ribs. Which region is shown?",
      "options": {
        "option:rtg-2026:m07:aula-05:c1:a": "Lumbar",
        "option:rtg-2026:m07:aula-05:c1:b": "Cervical",
        "option:rtg-2026:m07:aula-05:c1:c": "Thoracic",
        "option:rtg-2026:m07:aula-05:c1:d": "Sacral"
      },
      "feedback": {
        "correct": "The 12 thoracic vertebrae articulate with the ribs.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m07:aula-05:c2": {
      "prompt": "Which surface landmark does the reference use to center the lateral lumbar projection?",
      "options": {
        "option:rtg-2026:m07:aula-05:c2:a": "The level of the iliac crests",
        "option:rtg-2026:m07:aula-05:c2:b": "The long spinous process of C7",
        "option:rtg-2026:m07:aula-05:c2:c": "The tip of the acromion",
        "option:rtg-2026:m07:aula-05:c2:d": "The greater trochanter of the femur"
      },
      "feedback": {
        "correct": "Center at the level of the iliac crests, usually near L4-L5.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m07:aula-06:c1": {
      "prompt": "According to the reference, how should you adjust the position for a horizontal-beam lateral hip?",
      "options": {
        "option:rtg-2026:m07:aula-06:c1:a": "Raise and support the affected leg",
        "option:rtg-2026:m07:aula-06:c1:b": "Adjust the stretcher or mattress",
        "option:rtg-2026:m07:aula-06:c1:c": "Rotate the affected leg inward",
        "option:rtg-2026:m07:aula-06:c1:d": "Ask the patient to sit up"
      },
      "feedback": {
        "correct": "Make fine adjustments using the stretcher or mattress while the affected leg stays in place.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m07:aula-06:c2": {
      "prompt": "After the AP, a projection at exactly 90° is impossible in this simulation. What does the reference say about a projection at another angle?",
      "options": {
        "option:rtg-2026:m07:aula-06:c2:a": "It isn't useful and should be avoided",
        "option:rtg-2026:m07:aula-06:c2:b": "It replaces the AP, which can be discarded",
        "option:rtg-2026:m07:aula-06:c2:c": "It only counts if you repeat it twice",
        "option:rtg-2026:m07:aula-06:c2:d": "It can still add useful information"
      },
      "feedback": {
        "correct": "Two orthogonal projections are ideal. If that's not possible, a different second angle can still show something the first projection hides.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m07:aula-01": {
      "hook": "Complete the thought. On the PA hand, the palm rests against the receptor, and the field extends from the fingertips through the …",
      "guided": {
        "prompt": "How far proximally does the reference PA hand need to cover?",
        "options": {
          "option:rtg-2026:m07:aula-01:rg:a": "Through the metacarpal heads",
          "option:rtg-2026:m07:aula-01:rg:b": "To the middle of the humerus",
          "option:rtg-2026:m07:aula-01:rg:c": "Through the olecranon",
          "option:rtg-2026:m07:aula-01:rg:d": "Through the wrist"
        },
        "feedback": {
          "correct": "Coverage includes the wrist and the joint between the distal radius and ulna.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In the lab, Duda feels a bony prominence on the thumb side of the wrist. Which landmark is it?",
        "options": {
          "option:rtg-2026:m07:aula-01:rt:a": "Olecranon at the tip of the elbow",
          "option:rtg-2026:m07:aula-01:rt:b": "Radial styloid process",
          "option:rtg-2026:m07:aula-01:rt:c": "Ulnar styloid process",
          "option:rtg-2026:m07:aula-01:rt:d": "Medial epicondyle of the humerus"
        },
        "feedback": {
          "correct": "The radial styloid process is at the distal end of the radius, on the lateral side of the wrist.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m07:aula-02": {
      "hook": "Complete the thought. The reference AP shoulder includes the whole clavicle, the scapula, and …",
      "guided": {
        "prompt": "Which part of the humerus does the reference AP shoulder include?",
        "options": {
          "option:rtg-2026:m07:aula-02:rg:a": "The proximal third",
          "option:rtg-2026:m07:aula-02:rg:b": "The whole humerus through the elbow",
          "option:rtg-2026:m07:aula-02:rg:c": "Only the epicondyles",
          "option:rtg-2026:m07:aula-02:rg:d": "No part of the humerus"
        },
        "feedback": {
          "correct": "Coverage extends through the proximal third of the humerus and includes the glenohumeral joint.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Ms. Marta, the simulated patient, points to the bony tip at the top of her shoulder and asks what it is. Which structure forms that tip?",
        "options": {
          "option:rtg-2026:m07:aula-02:rt:a": "Humeral head",
          "option:rtg-2026:m07:aula-02:rt:b": "Coracoid process",
          "option:rtg-2026:m07:aula-02:rt:c": "Acromion of the scapula",
          "option:rtg-2026:m07:aula-02:rt:d": "Manubrium of the sternum"
        },
        "feedback": {
          "correct": "The acromion extends from the scapular spine to form the bony tip of the shoulder and articulates with the clavicle.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m07:aula-03": {
      "hook": "Complete the thought. The tibia is medial and bears weight. The slender bone on the lateral side is the …",
      "guided": {
        "prompt": "Which bone lies on the lateral side of the lower leg?",
        "options": {
          "option:rtg-2026:m07:aula-03:rg:a": "Femur",
          "option:rtg-2026:m07:aula-03:rg:b": "Patella",
          "option:rtg-2026:m07:aula-03:rg:c": "Fibula",
          "option:rtg-2026:m07:aula-03:rg:d": "Talus"
        },
        "feedback": {
          "correct": "The fibula is the slender lateral bone of the lower leg. Its distal end forms the lateral malleolus.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Where should the patella appear on the reference AP knee?",
        "options": {
          "option:rtg-2026:m07:aula-03:rt:a": "Over the distal femur",
          "option:rtg-2026:m07:aula-03:rt:b": "Over the fibular head",
          "option:rtg-2026:m07:aula-03:rt:c": "Below the tibial tuberosity",
          "option:rtg-2026:m07:aula-03:rt:d": "Outside the field, so it isn't visible"
        },
        "feedback": {
          "correct": "The patella overlies the distal femur on the AP projection, and the condyles appear symmetric.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m07:aula-04": {
      "hook": "Complete the thought. With a suspected hip fracture, medial rotation of the lower extremities …",
      "guided": {
        "prompt": "What does the reference say about medial rotation for an AP pelvis when fracture is suspected?",
        "options": {
          "option:rtg-2026:m07:aula-04:rg:a": "Use greater force",
          "option:rtg-2026:m07:aula-04:rg:b": "Leave the limb unrotated",
          "option:rtg-2026:m07:aula-04:rg:c": "Have only the patient do it",
          "option:rtg-2026:m07:aula-04:rg:d": "Use lateral rotation instead"
        },
        "feedback": {
          "correct": "Medial rotation helps show the proximal femur, but a suspected fracture changes the plan. Ask for help and follow the facility's protocol.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "An AP pelvis of a manikin shows prominent lesser trochanters and the greater trochanters aren't in profile. What does that indicate about the lower extremities?",
        "options": {
          "option:rtg-2026:m07:aula-04:rt:a": "They are in marked medial rotation",
          "option:rtg-2026:m07:aula-04:rt:b": "They are outside the collimated field",
          "option:rtg-2026:m07:aula-04:rt:c": "The side marker is reversed",
          "option:rtg-2026:m07:aula-04:rt:d": "They aren't in medial rotation"
        },
        "feedback": {
          "correct": "Medial rotation puts the greater trochanters in profile and partly hides the lesser trochanters. The manikin shows the opposite pattern.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m07:aula-05": {
      "hook": "Complete the thought. The lateral cervical projection has full coverage when it shows C1 through …",
      "guided": {
        "prompt": "How far inferiorly must a lateral cervical projection show?",
        "options": {
          "option:rtg-2026:m07:aula-05:rg:a": "Through the C5-C6 junction",
          "option:rtg-2026:m07:aula-05:rg:b": "Through the C6-C7 junction",
          "option:rtg-2026:m07:aula-05:rg:c": "Through the T12-L1 junction",
          "option:rtg-2026:m07:aula-05:rg:d": "Through the C7-T1 junction"
        },
        "feedback": {
          "correct": "The image needs all seven cervical vertebrae and the junction where C7 meets T1.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Ms. Marta, the simulated patient, feels a bony bump at the base of her neck when she lowers her head. Which structure usually forms it?",
        "options": {
          "option:rtg-2026:m07:aula-05:rt:a": "The dens of the axis (C2)",
          "option:rtg-2026:m07:aula-05:rt:b": "The spinous process of C7",
          "option:rtg-2026:m07:aula-05:rt:c": "The body of L5",
          "option:rtg-2026:m07:aula-05:rt:d": "The bony ring of the atlas (C1)"
        },
        "feedback": {
          "correct": "C7 has a long spinous process that can be felt under the skin at the base of the neck.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m07:aula-06": {
      "hook": "Complete the thought. If positioning causes severe pain, first stop and …",
      "guided": {
        "prompt": "Mr. Jorge has severe pain when you begin positioning his leg. What comes immediately after stopping the movement?",
        "options": {
          "option:rtg-2026:m07:aula-06:rg:a": "Describe the limitation to the team",
          "option:rtg-2026:m07:aula-06:rg:b": "Finish positioning quickly",
          "option:rtg-2026:m07:aula-06:rg:c": "Choose another projection on your own",
          "option:rtg-2026:m07:aula-06:rg:d": "Let the patient leave without the image"
        },
        "feedback": {
          "correct": "Explain what you observed and what the patient can tolerate. Agree on any adaptation with your supervisor.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Why does the reference favor a horizontal-beam lateral for a simulated acute knee injury?",
        "options": {
          "option:rtg-2026:m07:aula-06:rt:a": "It uses a smaller detector",
          "option:rtg-2026:m07:aula-06:rt:b": "It removes the need for an AP projection",
          "option:rtg-2026:m07:aula-06:rt:c": "It requires little or no movement",
          "option:rtg-2026:m07:aula-06:rt:d": "It removes the need for collimation"
        },
        "feedback": {
          "correct": "The patient stays supine while the beam passes from the side. That makes the projection suitable for the acute injury scenario.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
