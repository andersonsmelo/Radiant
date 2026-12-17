// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M20_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m20",
  "unitId": "unit:rtg-2026:m20",
  "contentVersion": "rtg-2026-m20-v1",
  "locale": "en-US",
  "materialSha256": "af6154ece878396d34f479e2a9028819143d62d7d2b10fe691608ee3d9b2462d",
  "presentation": {
    "title": "Body Systems at Work",
    "description": "How respiration, circulation, digestion, elimination, and nervous control work in ways that matter for image acquisition, without teaching disease or clinical care.",
    "unitTitle": "Body Systems at Work",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Body Systems at Work."
    }
  },
  "activities": {
    "activity:rtg-2026:m20:aula-01": {
      "step:rtg-2026:m20:aula-01:abertura": {
        "kind": "presentation",
        "title": "Breathing",
        "body": "Today you will learn to describe what the diaphragm and ribs do during inspiration and quiet expiration.",
        "dialogue": {
          "setting": "Anatomy lab",
          "lines": [
            {
              "text": "I took a deep breath and felt my ribs lift up. What actually pulls the air in: the lungs or the chest?"
            },
            {
              "text": "Good question. The lungs do not have their own muscles for that. Look at what moves around them."
            },
            {
              "text": "Let's compare the chest with air flowing in and with air flowing out. Watch what changes from one drawing to the next."
            }
          ]
        }
      },
      "step:rtg-2026:m20:aula-01:conceito": {
        "kind": "presentation",
        "title": "Space expands, air flows in",
        "body": "During inspiration, the diaphragm contracts and moves down while the muscles between the ribs lift them upward and outward. The chest expands, the lungs follow, and pressure inside the lungs drops below outside air pressure, so air flows in. During quiet expiration, those muscles relax, the lungs return to their resting size, and air flows out. Compare the two drawings: the amber line of the diaphragm sits lower and flatter during inspiration.",
        "keyPoints": [
          "Inspiration: the diaphragm moves down and the ribs lift.",
          "Quiet expiration: muscles relax and air flows out."
        ]
      },
      "interaction:rtg-2026:m20:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the body organization path, you learned what each system does. Which one delivers oxygen to the blood and removes carbon dioxide from it?",
        "help": "Think of the system that receives the air you inhale.",
        "feedback": {
          "correct": "Yes: in the lungs, oxygen passes into the blood and carbon dioxide leaves.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the body organization path, you learned what each system does. Which one delivers oxygen to the blood and removes carbon dioxide from it?",
        "options": {
          "option:rtg-2026:m20:aula-01:i1:a": {
            "label": "The respiratory system",
            "explanation": "Yes: in the lungs, oxygen passes into the blood and carbon dioxide leaves."
          },
          "option:rtg-2026:m20:aula-01:i1:b": {
            "label": "The digestive system",
            "explanation": "The digestive system processes food; gas exchange is not its job."
          },
          "option:rtg-2026:m20:aula-01:i1:c": {
            "label": "The urinary system",
            "explanation": "The urinary system removes waste from blood in urine, not through air."
          },
          "option:rtg-2026:m20:aula-01:i1:d": {
            "label": "The skeletal system",
            "explanation": "The skeletal system supports the body and does not perform gas exchange."
          }
        }
      },
      "interaction:rtg-2026:m20:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the steps of inspiration in the order taught in this lesson.",
        "help": "Start with the cause: what has to act before the chest changes size?",
        "feedback": {
          "correct": "Yes: the muscles contract, the chest expands, pressure drops, and only then does air flow in.",
          "incorrect": "Reread the concept: air flows in last, as a result of the drop in pressure."
        },
        "prompt": "Put the steps of inspiration in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:m20:aula-01:i2:2": "The diaphragm moves down and the ribs lift outward",
          "item:rtg-2026:m20:aula-01:i2:5": "Air flows into the lungs",
          "item:rtg-2026:m20:aula-01:i2:4": "Pressure inside the lungs drops below outside air pressure",
          "item:rtg-2026:m20:aula-01:i2:3": "The chest expands and the lungs follow",
          "item:rtg-2026:m20:aula-01:i2:1": "The breathing muscles contract"
        }
      },
      "interaction:rtg-2026:m20:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about the movements of breathing.",
        "help": "Recall what each muscle does during inspiration and whether quiet expiration takes effort.",
        "feedback": {
          "correct": "You separated what contracts during inspiration from what simply relaxes during quiet expiration.",
          "incorrect": "Reread the concept: inspiration comes from muscle contraction, while quiet expiration comes from relaxation."
        },
        "prompt": "Judge each statement about the movements of breathing.",
        "statements": {
          "statement:rtg-2026:m20:aula-01:i3:1": {
            "text": "During inspiration, the diaphragm contracts and moves down.",
            "explanation": "True: as it moves down, the diaphragm increases the space inside the chest."
          },
          "statement:rtg-2026:m20:aula-01:i3:2": {
            "text": "During inspiration, the chest expands and the lungs follow.",
            "explanation": "True: the lungs expand with the chest, and air flows in."
          },
          "statement:rtg-2026:m20:aula-01:i3:3": {
            "text": "During inspiration, muscles between the ribs lift them up and out.",
            "explanation": "True: that lifting motion widens the rib cage."
          },
          "statement:rtg-2026:m20:aula-01:i3:4": {
            "text": "During quiet expiration, the diaphragm contracts forcefully to push air out.",
            "explanation": "False: during quiet expiration, the muscles relax and air flows out effortlessly."
          }
        }
      },
      "interaction:rtg-2026:m20:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: Compare both drawings and tap a structure moved by muscle action to expand the chest.",
        "help": "Remember what Caio said about the lungs and look for what moves around them.",
        "feedback": {
          "correct": "Yes: the diaphragm moves down and the ribs lift through muscle action, expanding the chest.",
          "incorrect": "That structure does not move with its own muscle: the lungs only follow the chest."
        },
        "prompt": "Compare both drawings and tap a structure moved by muscle action to expand the chest.",
        "regions": {
          "region:rtg-2026:m20:aula-01:i4:1": "Diaphragm",
          "region:rtg-2026:m20:aula-01:i4:2": "Patient's right lung",
          "region:rtg-2026:m20:aula-01:i4:3": "Patient's left lung",
          "region:rtg-2026:m20:aula-01:i4:4": "Patient's right ribs"
        }
      },
      "interaction:rtg-2026:m20:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Ms. Marta, a simulated patient, asks why air flows out on its own when she relaxes after inhaling. What do you explain?",
        "help": "Think about what happens to the muscles when the contraction ends.",
        "feedback": {
          "correct": "Yes: quiet expiration takes no effort, just muscle relaxation and lung recoil.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Ms. Marta, a simulated patient, asks why air flows out on its own when she relaxes after inhaling. What do you explain?",
        "options": {
          "option:rtg-2026:m20:aula-01:i5:a": {
            "label": "The diaphragm rises forcefully and squeezes the lungs to push air out.",
            "explanation": "During quiet expiration, the diaphragm relaxes; it does not squeeze forcefully."
          },
          "option:rtg-2026:m20:aula-01:i5:b": {
            "label": "The ribs lift upward and push the air back out of the chest.",
            "explanation": "The ribs lift during inspiration; during quiet expiration, they return to rest."
          },
          "option:rtg-2026:m20:aula-01:i5:c": {
            "label": "Lung pressure drops and pulls the air out from inside the chest.",
            "explanation": "It is the reverse: lung pressure rises above outside air pressure, and air flows out."
          },
          "option:rtg-2026:m20:aula-01:i5:d": {
            "label": "The breathing muscles relax and the lungs return to their resting size.",
            "explanation": "Yes: quiet expiration takes no effort, just muscle relaxation and lung recoil."
          }
        }
      },
      "step:rtg-2026:m20:aula-01:fecho": {
        "kind": "presentation",
        "title": "You can explain breathing",
        "body": "Now you can describe what the diaphragm and ribs do during inspiration, why air flows in, and how air leaves during quiet expiration.",
        "dialogue": {
          "lines": [
            {
              "text": "When a patient asks how breathing works, you now have the explanation in clear order."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m20:aula-02": {
      "step:rtg-2026:m20:aula-02:abertura": {
        "kind": "presentation",
        "title": "Heart and Circulation",
        "body": "Today you will learn to trace blood through both loops of circulation and through the chambers of the heart.",
        "dialogue": {
          "setting": "Classroom with a heart diagram",
          "lines": [
            {
              "text": "Is the heart one pump or two? This diagram shows two loops."
            },
            {
              "text": "There are two loops, and the heart has one side for each. Follow the colors step by step."
            },
            {
              "text": "Which side sends blood to the lungs, and which sends it to the body? Let's trace it."
            }
          ]
        }
      },
      "step:rtg-2026:m20:aula-02:conceito": {
        "kind": "presentation",
        "title": "Two loops, one heart",
        "body": "The heart has four chambers: atria receive blood, and ventricles pump it out. The right side sends oxygen-poor blood to the lungs through the pulmonary artery, the smaller pulmonary loop. Oxygen-rich blood returns to the left side, which sends it to the body through the aorta, the larger systemic loop. From the body, blood returns to the right atrium. In the diagram, blue is oxygen-poor blood and yellow is oxygen-rich.",
        "keyPoints": [
          "Right side: lungs. Left side: body.",
          "In the diagram, blue is oxygen-poor and yellow is oxygen-rich."
        ]
      },
      "interaction:rtg-2026:m20:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous lesson, air reached the lungs. What does blood pick up from air in the lungs?",
        "help": "Think of the gas the body needs to take in from the air.",
        "feedback": {
          "correct": "Yes: in the lungs, oxygen moves from the air into the blood.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous lesson, air reached the lungs. What does blood pick up from air in the lungs?",
        "options": {
          "option:rtg-2026:m20:aula-02:i1:a": {
            "label": "Carbon dioxide",
            "explanation": "Carbon dioxide goes the other way: it leaves the blood into the air."
          },
          "option:rtg-2026:m20:aula-02:i1:b": {
            "label": "Nutrients",
            "explanation": "Nutrients enter the blood from the digestive system."
          },
          "option:rtg-2026:m20:aula-02:i1:c": {
            "label": "Oxygen",
            "explanation": "Yes: in the lungs, oxygen moves from the air into the blood."
          },
          "option:rtg-2026:m20:aula-02:i1:d": {
            "label": "Bile",
            "explanation": "Bile is made in the liver and does not come from air."
          }
        }
      },
      "interaction:rtg-2026:m20:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Trace blood in the order taught in this lesson, starting from the right ventricle.",
        "help": "After the lungs, blood returns to the opposite side of the heart.",
        "feedback": {
          "correct": "Yes: right ventricle, lungs, left atrium, left ventricle, and body.",
          "incorrect": "Reread the concept: blood passes through the lungs before entering the left side."
        },
        "prompt": "Trace blood in the order taught in this lesson, starting from the right ventricle.",
        "items": {
          "item:rtg-2026:m20:aula-02:i2:1": "Right ventricle",
          "item:rtg-2026:m20:aula-02:i2:3": "Left atrium",
          "item:rtg-2026:m20:aula-02:i2:2": "Lungs",
          "item:rtg-2026:m20:aula-02:i2:4": "Left ventricle",
          "item:rtg-2026:m20:aula-02:i2:5": "Body"
        }
      },
      "interaction:rtg-2026:m20:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the sentence using words from the bank.",
        "help": "One carries blood to the lungs, and the other carries blood to the body.",
        "feedback": {
          "correct": "Yes: the pulmonary artery carries blood to the lungs, and the aorta carries it to the body.",
          "incorrect": "Reread the concept: the smaller loop goes to the lungs, and the larger loop goes to the body through the aorta."
        },
        "prompt": "Complete the sentence using words from the bank.",
        "segments": [
          "The ",
          " artery carries blood to the lungs, and the ",
          " carries blood to the body."
        ],
        "tokens": {
          "token:rtg-2026:m20:aula-02:i3:2": "aorta",
          "token:rtg-2026:m20:aula-02:i3:5": "renal",
          "token:rtg-2026:m20:aula-02:i3:1": "pulmonary",
          "token:rtg-2026:m20:aula-02:i3:3": "vena cava",
          "token:rtg-2026:m20:aula-02:i3:4": "femoral"
        }
      },
      "interaction:rtg-2026:m20:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: Tap the organ that pumps blood through both loops.",
        "help": "Recall which organ contains atria and ventricles.",
        "feedback": {
          "correct": "Yes: the heart pumps blood through both loops, one side for each loop.",
          "incorrect": "That is not the organ that pumps blood: it has four chambers and sits between both loops."
        },
        "prompt": "Tap the organ that pumps blood through both loops.",
        "regions": {
          "region:rtg-2026:m20:aula-02:i4:1": "Lungs",
          "region:rtg-2026:m20:aula-02:i4:2": "Heart",
          "region:rtg-2026:m20:aula-02:i4:3": "Body"
        }
      },
      "interaction:rtg-2026:m20:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Duda traces a drop of blood returning from the body to the heart. What kind of blood is it, and which chamber does it enter?",
        "help": "Recall which atrium receives blood returning from the body.",
        "feedback": {
          "correct": "Yes: blood returning from the body is oxygen-poor and enters the right atrium.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Duda traces a drop of blood returning from the body to the heart. What kind of blood is it, and which chamber does it enter?",
        "options": {
          "option:rtg-2026:m20:aula-02:i5:a": {
            "label": "Oxygen-rich, into the left atrium.",
            "explanation": "Oxygen-rich blood in the left atrium comes from the lungs, not from the body."
          },
          "option:rtg-2026:m20:aula-02:i5:b": {
            "label": "Oxygen-poor, into the right atrium.",
            "explanation": "Yes: blood returning from the body is oxygen-poor and enters the right atrium."
          },
          "option:rtg-2026:m20:aula-02:i5:c": {
            "label": "Oxygen-poor, into the left ventricle.",
            "explanation": "The left ventricle pumps blood to the body; it does not receive blood returning from it."
          },
          "option:rtg-2026:m20:aula-02:i5:d": {
            "label": "Oxygen-rich, into the right atrium.",
            "explanation": "After passing through the body, blood has delivered oxygen, so it is no longer oxygen-rich."
          }
        }
      },
      "step:rtg-2026:m20:aula-02:fecho": {
        "kind": "presentation",
        "title": "You can trace blood flow",
        "body": "Now you can trace blood through both loops, name which chamber sends and receives each segment, and read the colors on the diagram.",
        "dialogue": {
          "lines": [
            {
              "text": "On a diagram, start with the color and the side of the heart. Everything else falls into place."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m20:aula-03": {
      "step:rtg-2026:m20:aula-03:abertura": {
        "kind": "presentation",
        "title": "The Path of Food",
        "body": "Today you will learn to order the organs of the digestive tract and state the role of each one.",
        "dialogue": {
          "setting": "Anatomy classroom",
          "lines": [
            {
              "text": "Does food pass through the liver? I always thought it did because the liver is so huge."
            },
            {
              "text": "It is large, but it has a different job. It helps to separate the tube itself from the organs that assist it."
            },
            {
              "text": "Shall we build the path and match each organ to its job?"
            }
          ]
        }
      },
      "step:rtg-2026:m20:aula-03:conceito": {
        "kind": "presentation",
        "title": "A tube and its helpers",
        "body": "Food moves through a continuous tube: esophagus, stomach, small intestine, large intestine, and anus. Muscular waves called peristalsis push it forward. The stomach stores and mixes food. Most nutrient absorption happens in the small intestine. The large intestine absorbs remaining water and forms stool. The liver and pancreas sit outside the digestive tract: the liver makes bile, which helps digest fats, and the pancreas makes digestive enzymes. Both send their secretions into the small intestine.",
        "keyPoints": [
          "Food moves through the tract, not through the liver or pancreas.",
          "Nutrient absorption happens mainly in the small intestine."
        ]
      },
      "interaction:rtg-2026:m20:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: After digestion, nutrients enter the blood. Which system from the previous lesson delivers them to body tissues?",
        "help": "Think of the system that includes the heart and blood.",
        "feedback": {
          "correct": "Yes: the heart and blood deliver nutrients and oxygen to body tissues.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "After digestion, nutrients enter the blood. Which system from the previous lesson delivers them to body tissues?",
        "options": {
          "option:rtg-2026:m20:aula-03:i1:a": {
            "label": "The respiratory system",
            "explanation": "The respiratory system brings oxygen into blood rather than distributing nutrients."
          },
          "option:rtg-2026:m20:aula-03:i1:b": {
            "label": "The urinary system",
            "explanation": "The urinary system removes waste from blood; it does not distribute nutrients."
          },
          "option:rtg-2026:m20:aula-03:i1:c": {
            "label": "The cardiovascular system",
            "explanation": "Yes: the heart and blood deliver nutrients and oxygen to body tissues."
          },
          "option:rtg-2026:m20:aula-03:i1:d": {
            "label": "The nervous system",
            "explanation": "The nervous system conducts signals, not nutrients."
          }
        }
      },
      "interaction:rtg-2026:m20:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label the six parts of the digestive system by tapping each card and its matching point.",
        "help": "Start with the narrow tube at the top and follow the path of food downward.",
        "feedback": {
          "correct": "Yes: you labeled the tract food passes through as well as the organs that only send secretions.",
          "incorrect": "At least one card is on the wrong spot: reread the concept and check each organ's position on the diagram."
        },
        "prompt": "Label the six parts of the digestive system by tapping each card and its matching point.",
        "points": {
          "point:rtg-2026:m20:aula-03:i2:1": "narrow tube descending at the top center of the trunk",
          "point:rtg-2026:m20:aula-03:i2:2": "large mass at the top, on the patient's right side",
          "point:rtg-2026:m20:aula-03:i2:3": "curved pouch at the top, on the patient's left side",
          "point:rtg-2026:m20:aula-03:i2:4": "cyan organ tucked beneath the curved pouch",
          "point:rtg-2026:m20:aula-03:i2:5": "coiled loops in the center of the belly",
          "point:rtg-2026:m20:aula-03:i2:6": "wide framing tube rising on the patient's right side"
        },
        "labels": {
          "label:rtg-2026:m20:aula-03:i2:6": "Large intestine",
          "label:rtg-2026:m20:aula-03:i2:5": "Small intestine",
          "label:rtg-2026:m20:aula-03:i2:1": "Esophagus",
          "label:rtg-2026:m20:aula-03:i2:4": "Pancreas",
          "label:rtg-2026:m20:aula-03:i2:3": "Stomach",
          "label:rtg-2026:m20:aula-03:i2:7": "Bladder",
          "label:rtg-2026:m20:aula-03:i2:2": "Liver"
        }
      },
      "interaction:rtg-2026:m20:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the organs in the order taught in this lesson, following the path of food.",
        "help": "Food enters from above through the narrowest tube.",
        "feedback": {
          "correct": "Yes: esophagus, stomach, small intestine, large intestine, and anus.",
          "incorrect": "Reread the concept: food moves through the narrow tube, the pouch, and both intestines, in that order."
        },
        "prompt": "Put the organs in the order taught in this lesson, following the path of food.",
        "items": {
          "item:rtg-2026:m20:aula-03:i3:2": "Stomach",
          "item:rtg-2026:m20:aula-03:i3:4": "Large intestine",
          "item:rtg-2026:m20:aula-03:i3:1": "Esophagus",
          "item:rtg-2026:m20:aula-03:i3:5": "Anus",
          "item:rtg-2026:m20:aula-03:i3:3": "Small intestine"
        }
      },
      "interaction:rtg-2026:m20:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each organ of the digestive tract to its role.",
        "help": "Think about what happens at the start, middle, and end of the tract.",
        "feedback": {
          "correct": "You matched every organ of the tract to what it does.",
          "incorrect": "Reread the concept: the esophagus carries, the stomach mixes, the small intestine absorbs nutrients, and the large intestine absorbs remaining water."
        },
        "prompt": "Match each organ of the digestive tract to its role.",
        "pairs": {
          "pair:rtg-2026:m20:aula-03:i4:1": {
            "left": "Esophagus",
            "right": "Moves food to the stomach by muscular waves"
          },
          "pair:rtg-2026:m20:aula-03:i4:2": {
            "left": "Stomach",
            "right": "Stores and mixes food"
          },
          "pair:rtg-2026:m20:aula-03:i4:3": {
            "left": "Small intestine",
            "right": "Absorbs most nutrients"
          },
          "pair:rtg-2026:m20:aula-03:i4:4": {
            "left": "Large intestine",
            "right": "Absorbs remaining water and forms stool"
          }
        }
      },
      "interaction:rtg-2026:m20:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Looking at a new diagram, Duda asks: does food pass through this organ, or does it only send secretions to the tract? Sort each organ.",
        "help": "Remember which organs sit outside the continuous digestive tube.",
        "feedback": {
          "correct": "You separated the tract food passes through from the organs that only send secretions.",
          "incorrect": "For each organ, ask: is it part of the tube food travels through, or does it sit alongside the tube?"
        },
        "prompt": "Looking at a new diagram, Duda asks: does food pass through this organ, or does it only send secretions to the tract? Sort each organ.",
        "categories": {
          "group:rtg-2026:m20:aula-03:i5:a": "Food passes through it",
          "group:rtg-2026:m20:aula-03:i5:b": "Only sends secretions"
        },
        "items": {
          "item:rtg-2026:m20:aula-03:i5:2": "Liver",
          "item:rtg-2026:m20:aula-03:i5:3": "Stomach",
          "item:rtg-2026:m20:aula-03:i5:1": "Esophagus",
          "item:rtg-2026:m20:aula-03:i5:5": "Large intestine",
          "item:rtg-2026:m20:aula-03:i5:4": "Pancreas"
        }
      },
      "step:rtg-2026:m20:aula-03:fecho": {
        "kind": "presentation",
        "title": "You know the path",
        "body": "Now you can order the organs of the digestive tract, state each organ's role, and separate the tube from the organs that only send secretions.",
        "dialogue": {
          "lines": [
            {
              "text": "Knowing which organs form the tube and which assist it prevents a lot of confusion on abdominal images."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m20:aula-04": {
      "step:rtg-2026:m20:aula-04:abertura": {
        "kind": "presentation",
        "title": "Filtering and Elimination",
        "body": "Today you will learn to name the kidneys, ureters, bladder, and urethra and trace the path of urine.",
        "dialogue": {
          "setting": "Anatomy lab",
          "lines": [
            {
              "text": "This diagram has two thin blue tubes leaving the kidneys. Where do they go?"
            },
            {
              "text": "They connect to the next stop, and every part of the path has a name and a job. Start with what filters."
            },
            {
              "text": "How about we follow urine from start to finish and name each stretch?"
            }
          ]
        }
      },
      "step:rtg-2026:m20:aula-04:conceito": {
        "kind": "presentation",
        "title": "From kidney to outside",
        "body": "The kidneys filter blood and produce urine. From each kidney, urine travels down a ureter, a tube that pushes it along with muscular waves. The bladder stores urine until it leaves through the urethra. The path is kidney, ureter, bladder, urethra. Part of the contrast media injected into a vein leaves the body in urine: that is a normal kidney function, and questions about a specific patient belong to the care team. In most people, the right kidney sits slightly lower than the left; in this diagram, both are drawn at nearly the same height.",
        "keyPoints": [
          "Kidney, ureter, bladder, urethra: the path of urine.",
          "Kidney filters, ureter carries, bladder stores, urethra eliminates."
        ]
      },
      "interaction:rtg-2026:m20:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Blood in the systemic loop reaches every organ. Which system receives part of that blood to remove waste and balance water?",
        "help": "Think of the system that produces urine.",
        "feedback": {
          "correct": "Yes: the urinary system filters blood and removes waste in urine.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Blood in the systemic loop reaches every organ. Which system receives part of that blood to remove waste and balance water?",
        "options": {
          "option:rtg-2026:m20:aula-04:i1:a": {
            "label": "The digestive system",
            "explanation": "The digestive system processes food; it does not filter blood."
          },
          "option:rtg-2026:m20:aula-04:i1:b": {
            "label": "The urinary system",
            "explanation": "Yes: the urinary system filters blood and removes waste in urine."
          },
          "option:rtg-2026:m20:aula-04:i1:c": {
            "label": "The respiratory system",
            "explanation": "The respiratory system exchanges gases rather than filtering waste from body water."
          },
          "option:rtg-2026:m20:aula-04:i1:d": {
            "label": "The nervous system",
            "explanation": "The nervous system conducts signals; it does not filter blood."
          }
        }
      },
      "interaction:rtg-2026:m20:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label three parts of the urinary system by tapping each card and its matching point.",
        "help": "Follow the light-blue tube: it leaves a bean-shaped organ and ends in a pouch.",
        "feedback": {
          "correct": "Yes: you labeled what filters, what carries, and what stores urine.",
          "incorrect": "At least one card is on the wrong spot: reread the concept and follow the path of urine on the diagram."
        },
        "prompt": "Label three parts of the urinary system by tapping each card and its matching point.",
        "points": {
          "point:rtg-2026:m20:aula-04:i2:1": "viewer's left, whole bean-shaped organ (outside view)",
          "point:rtg-2026:m20:aula-04:i2:2": "light-blue tube leaving the open kidney, viewer's right",
          "point:rtg-2026:m20:aula-04:i2:3": "wide open blue pouch at the bottom center of the pelvis"
        },
        "labels": {
          "label:rtg-2026:m20:aula-04:i2:2": "Patient's left ureter",
          "label:rtg-2026:m20:aula-04:i2:3": "Bladder",
          "label:rtg-2026:m20:aula-04:i2:1": "Patient's right kidney"
        }
      },
      "interaction:rtg-2026:m20:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each structure to what it does.",
        "help": "Four distinct jobs: filter, carry, store, and eliminate.",
        "feedback": {
          "correct": "You matched each structure to its role along the urinary path.",
          "incorrect": "Reread the concept: the kidney filters, the ureter carries to the bladder, the bladder stores, and the urethra eliminates."
        },
        "prompt": "Match each structure to what it does.",
        "pairs": {
          "pair:rtg-2026:m20:aula-04:i3:1": {
            "left": "Kidney",
            "right": "Filters blood and produces urine"
          },
          "pair:rtg-2026:m20:aula-04:i3:2": {
            "left": "Ureter",
            "right": "Carries urine from the kidney to the bladder"
          },
          "pair:rtg-2026:m20:aula-04:i3:3": {
            "left": "Bladder",
            "right": "Stores urine until it leaves"
          },
          "pair:rtg-2026:m20:aula-04:i3:4": {
            "left": "Urethra",
            "right": "Carries urine out of the body"
          }
        }
      },
      "interaction:rtg-2026:m20:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the path of urine in the order taught in this lesson.",
        "help": "It starts where blood is filtered and ends outside the body.",
        "feedback": {
          "correct": "Yes: kidney, ureter, bladder, urethra, and finally outside the body.",
          "incorrect": "Reread the concept: urine only enters the urethra after being stored in the bladder."
        },
        "prompt": "Put the path of urine in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:m20:aula-04:i4:4": "Urethra",
          "item:rtg-2026:m20:aula-04:i4:2": "Ureter",
          "item:rtg-2026:m20:aula-04:i4:1": "Kidney",
          "item:rtg-2026:m20:aula-04:i4:5": "Outside the body",
          "item:rtg-2026:m20:aula-04:i4:3": "Bladder"
        }
      },
      "interaction:rtg-2026:m20:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Duda explains the urinary system to a simulated patient. Judge each statement she makes.",
        "help": "Separate what filters blood from what only transports urine.",
        "feedback": {
          "correct": "You separated what filters blood from what carries urine, and recognized the kidneys' role with contrast.",
          "incorrect": "Reread the concept: the kidney filters blood, and the ureters carry urine to the bladder."
        },
        "prompt": "Duda explains the urinary system to a simulated patient. Judge each statement she makes.",
        "statements": {
          "statement:rtg-2026:m20:aula-04:i5:1": {
            "text": "The kidneys filter blood, and part of injected contrast leaves in urine.",
            "explanation": "True: filtering blood and eliminating substances in urine are normal kidney functions."
          },
          "statement:rtg-2026:m20:aula-04:i5:2": {
            "text": "Urine goes straight from the kidney to the urethra, skipping the bladder.",
            "explanation": "False: urine travels down the ureter and is stored in the bladder before the urethra."
          },
          "statement:rtg-2026:m20:aula-04:i5:3": {
            "text": "Two ureters carry urine, one from each kidney, to the bladder.",
            "explanation": "True: each kidney has its own ureter, and both connect to the bladder."
          },
          "statement:rtg-2026:m20:aula-04:i5:4": {
            "text": "The ureters filter blood and produce urine.",
            "explanation": "False: the kidney filters blood and makes urine; the ureter only carries it."
          }
        }
      },
      "step:rtg-2026:m20:aula-04:fecho": {
        "kind": "presentation",
        "title": "You can trace urine flow",
        "body": "Now you can name the kidneys, ureters, bladder, and urethra, state what each does, and explain as a normal function why part of IV contrast leaves in urine.",
        "dialogue": {
          "lines": [
            {
              "text": "Explain the path calmly; anything specific to an individual patient's case belongs to the team."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m20:aula-05": {
      "step:rtg-2026:m20:aula-05:abertura": {
        "kind": "presentation",
        "title": "Control and Regulation",
        "body": "Today you will learn to separate the central and peripheral nervous systems and distinguish nerve signals from hormones.",
        "dialogue": {
          "setting": "Classroom with a body diagram",
          "lines": [
            {
              "text": "If the brain controls everything, how does the command reach my arm? And is a hormone the same thing?"
            },
            {
              "text": "They are two ways to send a message: one fast and one slower. Let's see which does what."
            },
            {
              "text": "Let's separate central from peripheral first, and then compare the two kinds of messages."
            }
          ]
        }
      },
      "step:rtg-2026:m20:aula-05:conceito": {
        "kind": "presentation",
        "title": "Central, peripheral, and messengers",
        "body": "The central nervous system includes the brain and spinal cord. The peripheral nervous system is the nerves linking the central system to the body. Sensory nerves carry information in; motor nerves carry the response, such as muscle contraction. During a response, skin detects a stimulus, a sensory nerve carries it to the central system for processing, and a motor nerve sends the command to the muscle. Nerve signals act in milliseconds and stop quickly. Hormones are chemical messengers from glands that travel through the blood and can take seconds to hours to act.",
        "keyPoints": [
          "Central: brain and spinal cord. Peripheral: nerves.",
          "Nerve signals are fast; hormones travel through blood."
        ]
      },
      "interaction:rtg-2026:m20:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In this lesson, one messenger travels through blood. From the heart lesson, which side sends blood to the whole body, and through which vessel?",
        "help": "Recall which loop carries blood from the lungs out to the body.",
        "feedback": {
          "correct": "Yes: the left side sends blood to the body through the aorta, carrying hormones with it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In this lesson, one messenger travels through blood. From the heart lesson, which side sends blood to the whole body, and through which vessel?",
        "options": {
          "option:rtg-2026:m20:aula-05:i1:a": {
            "label": "The left side, through the aorta",
            "explanation": "Yes: the left side sends blood to the body through the aorta, carrying hormones with it."
          },
          "option:rtg-2026:m20:aula-05:i1:b": {
            "label": "The right side, through the pulmonary artery",
            "explanation": "The right side sends blood to the lungs, not to the whole body."
          },
          "option:rtg-2026:m20:aula-05:i1:c": {
            "label": "The right side, through the aorta",
            "explanation": "The aorta leaves the left side; the right side sends blood to the lungs."
          },
          "option:rtg-2026:m20:aula-05:i1:d": {
            "label": "The left side, through the pulmonary artery",
            "explanation": "The pulmonary artery leaves the right side and goes to the lungs."
          }
        }
      },
      "interaction:rtg-2026:m20:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: Tap a structure that belongs to the central nervous system.",
        "help": "Think of what sits along the body's central axis versus what branches out to the limbs.",
        "feedback": {
          "correct": "Yes: the brain and spinal cord make up the central nervous system.",
          "incorrect": "Nerves branching out to the arm and leg belong to the peripheral system: look for the brain."
        },
        "prompt": "Tap a structure that belongs to the central nervous system.",
        "regions": {
          "region:rtg-2026:m20:aula-05:i2:1": "Brain",
          "region:rtg-2026:m20:aula-05:i2:2": "Nerves of the patient's right arm",
          "region:rtg-2026:m20:aula-05:i2:3": "Nerves of the patient's right leg"
        }
      },
      "interaction:rtg-2026:m20:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each feature: does it describe a nervous message or a hormonal message?",
        "help": "Think about what carries the message and how long it takes to act.",
        "feedback": {
          "correct": "You separated the fast message that uses nerves from the chemical one carried by blood.",
          "incorrect": "For each feature, ask: does it mention nerves and speed, or blood and glands?"
        },
        "prompt": "Sort each feature: does it describe a nervous message or a hormonal message?",
        "categories": {
          "group:rtg-2026:m20:aula-05:i3:a": "Nervous message",
          "group:rtg-2026:m20:aula-05:i3:b": "Hormonal message"
        },
        "items": {
          "item:rtg-2026:m20:aula-05:i3:2": "Travels through blood to target cells",
          "item:rtg-2026:m20:aula-05:i3:4": "Comes from glands",
          "item:rtg-2026:m20:aula-05:i3:1": "Arrives in milliseconds",
          "item:rtg-2026:m20:aula-05:i3:3": "Stops as soon as the signal ends",
          "item:rtg-2026:m20:aula-05:i3:6": "Can take hours to take effect",
          "item:rtg-2026:m20:aula-05:i3:5": "Uses nerves to reach its destination"
        }
      },
      "interaction:rtg-2026:m20:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Rapid round: Answer true or false for each statement about the nervous system and hormones.",
        "help": "Read each statement carefully before choosing.",
        "feedback": {
          "correct": "Yes: you separated central from peripheral and nerve signals from hormones.",
          "incorrect": "Review the statements: each one shows its own explanation."
        },
        "prompt": "Answer true or false for each statement about the nervous system and hormones.",
        "statements": {
          "statement:rtg-2026:m20:aula-05:i4:1": {
            "text": "The brain and spinal cord form the central nervous system.",
            "explanation": "The central nervous system consists of the brain and spinal cord."
          },
          "statement:rtg-2026:m20:aula-05:i4:2": {
            "text": "The nerves in the arm belong to the central nervous system.",
            "explanation": "Nerves belong to the peripheral system, which links the central system to the body."
          },
          "statement:rtg-2026:m20:aula-05:i4:3": {
            "text": "Motor nerves carry the command for a muscle to contract.",
            "explanation": "Motor nerves carry the response, such as a muscle contraction."
          },
          "statement:rtg-2026:m20:aula-05:i4:4": {
            "text": "Sensory nerves carry detected information to the central system.",
            "explanation": "Sensory nerves bring incoming information to the central system."
          },
          "statement:rtg-2026:m20:aula-05:i4:5": {
            "text": "Hormones travel along nerves to reach their target cells.",
            "explanation": "Hormones travel through the blood, not along nerves."
          },
          "statement:rtg-2026:m20:aula-05:i4:6": {
            "text": "A nerve signal usually takes hours to produce an effect.",
            "explanation": "Nerve signals act in milliseconds; hours are typical of hormones."
          },
          "statement:rtg-2026:m20:aula-05:i4:7": {
            "text": "Hormones are chemical messengers carried through the blood.",
            "explanation": "Hormones are chemical messengers that blood carries throughout the body."
          }
        }
      },
      "interaction:rtg-2026:m20:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Mr. Jorge, a simulated patient, feels the cold exam table under his hand and pulls away. Order the signal path as taught in this lesson.",
        "help": "Information reaches the central system first; only then does the response go out.",
        "feedback": {
          "correct": "Yes: information travels up a sensory nerve, the central system processes it, and a motor nerve carries the response.",
          "incorrect": "Reread the concept: sensory nerves bring information to the central system, and motor nerves carry the response to the muscle."
        },
        "prompt": "Mr. Jorge, a simulated patient, feels the cold exam table under his hand and pulls away. Order the signal path as taught in this lesson.",
        "items": {
          "item:rtg-2026:m20:aula-05:i5:1": "The skin detects the stimulus",
          "item:rtg-2026:m20:aula-05:i5:3": "The central system processes the information",
          "item:rtg-2026:m20:aula-05:i5:4": "A motor nerve carries the response to the muscle",
          "item:rtg-2026:m20:aula-05:i5:2": "A sensory nerve carries the information to the central system",
          "item:rtg-2026:m20:aula-05:i5:5": "The muscle contracts"
        }
      },
      "step:rtg-2026:m20:aula-05:fecho": {
        "kind": "presentation",
        "title": "You can separate the messengers",
        "body": "Now you can separate the central and peripheral nervous systems, explain what sensory and motor nerves do, and distinguish nerve signals from hormones.",
        "dialogue": {
          "lines": [
            {
              "text": "On a diagram, find the central system first. Everything branching out from it is peripheral."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m20:aula-06": {
      "step:rtg-2026:m20:aula-06:abertura": {
        "kind": "presentation",
        "title": "Systems Together in an Exam",
        "body": "Today you will learn to link breathing, digestive tract motion, and exam prep to what changes during acquisition, without making clinical decisions.",
        "dialogue": {
          "setting": "Clinical training site, before simulation",
          "lines": [
            {
              "text": "The patient lies completely still, yet an abdominal image can still come out blurry?"
            },
            {
              "text": "Still on the outside, moving on the inside. The body never stops: it breathes, and the digestive tract keeps working."
            },
            {
              "text": "Let's put the lessons together and see what you explain versus what the facility defines."
            }
          ]
        }
      },
      "step:rtg-2026:m20:aula-06:conceito": {
        "kind": "presentation",
        "title": "The body never stops during acquisition",
        "body": "Even lying still, a patient breathes: the diaphragm rises and falls, moving organs just beneath it. The digestive tract also moves through waves in its own wall. That is why the facility sets the breathing instructions: you guide the patient and watch how they respond. Exam prep, such as fasting, is also set by the facility: you verify the chart. If something does not match, describe what you observed and ask for support.",
        "keyPoints": [
          "Breathing and digestive waves move abdominal organs.",
          "Breathing instructions and fasting: the facility sets them."
        ]
      },
      "interaction:rtg-2026:m20:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the first lesson, air enters when the chest expands. Which diaphragm movement expands the chest?",
        "help": "Recall what the diaphragm does during inspiration.",
        "feedback": {
          "correct": "Yes: contracting and moving down expands the space inside the chest.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the first lesson, air enters when the chest expands. Which diaphragm movement expands the chest?",
        "options": {
          "option:rtg-2026:m20:aula-06:i1:a": {
            "label": "It relaxes and rises.",
            "explanation": "Relaxing and rising happen during quiet expiration."
          },
          "option:rtg-2026:m20:aula-06:i1:b": {
            "label": "It contracts and moves down.",
            "explanation": "Yes: contracting and moving down expands the space inside the chest."
          },
          "option:rtg-2026:m20:aula-06:i1:c": {
            "label": "It stays still while the ribs drop.",
            "explanation": "Dropping ribs would shrink the chest."
          },
          "option:rtg-2026:m20:aula-06:i1:d": {
            "label": "It contracts and rises.",
            "explanation": "When the diaphragm contracts, it moves down, not up."
          }
        }
      },
      "interaction:rtg-2026:m20:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: Tap the organ that sits outside the digestive tract and moves mainly with breathing, without its own wall waves.",
        "help": "Think back to the path of food lesson: which organs form the tube and which sit beside it?",
        "feedback": {
          "correct": "Yes: the liver sits outside the tract, has no wall waves of its own, and moves mainly with breathing.",
          "incorrect": "That organ is part of the tract and has muscular waves in its wall: look for the one outside the tract."
        },
        "prompt": "Tap the organ that sits outside the digestive tract and moves mainly with breathing, without its own wall waves.",
        "regions": {
          "region:rtg-2026:m20:aula-06:i2:1": "Stomach",
          "region:rtg-2026:m20:aula-06:i2:2": "Liver",
          "region:rtg-2026:m20:aula-06:i2:3": "Small intestine"
        }
      },
      "interaction:rtg-2026:m20:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Ms. Marta is a simulated patient preparing for an abdominal acquisition. Talk with her.",
        "help": "Think about what you explain and what the body does even while a person holds still.",
        "feedback": {
          "correct": "Yes: you explained the facility's breathing instructions and why the abdomen moves on the inside.",
          "incorrect": "Review the conversation: the facility defines breathing instructions, you explain and observe, and internal motion continues even when still."
        },
        "prompt": "Ms. Marta is a simulated patient preparing for an abdominal acquisition. Talk with her.",
        "name": "Ms. Marta",
        "turns": {
          "turn:rtg-2026:m20:aula-06:i3:1": {
            "line": "They told me I'll have to hold my breath. I get mixed up. What should I do?",
            "options": {
              "option:rtg-2026:m20:aula-06:i3:1a": {
                "label": "Just breathe however feels comfortable, the image turns out the same either way, no need to worry.",
                "reply": "So I can just breathe however I want?"
              },
              "option:rtg-2026:m20:aula-06:i3:1b": {
                "label": "I will tell you when to start and stop, per facility protocol, and watch closely.",
                "reply": "Okay, then I will wait for your cue."
              },
              "option:rtg-2026:m20:aula-06:i3:1c": {
                "label": "Hold your breath as long as you possibly can, because the longer you hold, the sharper it looks.",
                "reply": "Hmm, I'll try to hold it a long time then."
              }
            }
          },
          "turn:rtg-2026:m20:aula-06:i3:2": {
            "line": "Last time I held completely still, and they still said the image had motion. How is that possible?",
            "options": {
              "option:rtg-2026:m20:aula-06:i3:2a": {
                "label": "Inside, your body keeps moving: breathing and bowel waves shift abdominal organs.",
                "reply": "Oh, so things still move even when I hold still. I didn't know that."
              },
              "option:rtg-2026:m20:aula-06:i3:2b": {
                "label": "It must have been a machine glitch, because nothing moves inside when someone stays totally still.",
                "reply": "So the issue was the machine, not me?"
              },
              "option:rtg-2026:m20:aula-06:i3:2c": {
                "label": "You must have moved without noticing; this time stay rigid and do not breathe at all for the scan.",
                "reply": "Don't breathe at all? I'm not sure I can do that."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m20:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about breathing, motion, and exam prep during an abdominal acquisition.",
        "help": "Separate what the student explains and observes from what the facility sets.",
        "feedback": {
          "correct": "You separated what the student explains from what the facility defines.",
          "incorrect": "Reread the concept: breathing instructions and exam prep come from the facility, and you explain and observe."
        },
        "prompt": "Judge each statement about breathing, motion, and exam prep during an abdominal acquisition.",
        "statements": {
          "statement:rtg-2026:m20:aula-06:i4:1": {
            "text": "The facility sets breathing instructions, and the student explains and observes.",
            "explanation": "True: the student tells the patient what to do and watches how they respond."
          },
          "statement:rtg-2026:m20:aula-06:i4:2": {
            "text": "If a patient ate before the exam, the student decides whether to proceed.",
            "explanation": "False: the student reports what they heard, and the team decides what to do."
          },
          "statement:rtg-2026:m20:aula-06:i4:3": {
            "text": "Breathing and digestive tract waves move abdominal organs.",
            "explanation": "True: both motions shift organs even while the patient lies flat."
          },
          "statement:rtg-2026:m20:aula-06:i4:4": {
            "text": "When the patient lies still, no abdominal organ moves.",
            "explanation": "False: breathing and digestive tract waves continue during acquisition."
          }
        }
      },
      "interaction:rtg-2026:m20:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What should you do now?",
        "help": "When something does not go as the facility specified, what is the first step?",
        "feedback": {
          "correct": "Yes: when something unexpected happens, you pause, describe it, and ask for guidance.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What should you do now?",
        "context": "In the simulation, Mr. Jorge gets confused by the breathing instructions and breathes out early. The image would come out blurry.",
        "options": {
          "option:rtg-2026:m20:aula-06:i5:a": {
            "label": "Ask him to hold his breath much longer on the next try until the image finishes.",
            "explanation": "Changing the breath-hold duration is a facility decision, not the student's."
          },
          "option:rtg-2026:m20:aula-06:i5:b": {
            "label": "Switch the protocol's breathing method to an easier one for him.",
            "explanation": "The breathing method comes from the protocol; changing it is outside the student's role."
          },
          "option:rtg-2026:m20:aula-06:i5:c": {
            "label": "Pause, describe what happened to your supervisor, and ask for guidance.",
            "explanation": "Yes: when something unexpected happens, you pause, describe it, and ask for guidance."
          },
          "option:rtg-2026:m20:aula-06:i5:d": {
            "label": "Continue the exam and let the team know only at the end of the shift.",
            "explanation": "Waiting until the end leaves the issue unresolved when it matters."
          }
        }
      },
      "step:rtg-2026:m20:aula-06:fecho": {
        "kind": "presentation",
        "title": "You connect the systems",
        "body": "Now you can explain why the abdomen moves during acquisition, deliver breathing instructions, and leave exam prep and clinical decisions to the facility.",
        "dialogue": {
          "lines": [
            {
              "text": "Explaining and observing are your role. Setting prep and clinical plans belongs to the team."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m20:aula-01:c1": {
      "prompt": "When the muscles between the ribs contract during inspiration, what happens to the ribs?",
      "options": {
        "option:rtg-2026:m20:aula-01:c1:a": "They lift upward and outward, widening the rib cage.",
        "option:rtg-2026:m20:aula-01:c1:b": "They move downward and inward, narrowing the rib cage.",
        "option:rtg-2026:m20:aula-01:c1:c": "They stay still while only the diaphragm expands the chest.",
        "option:rtg-2026:m20:aula-01:c1:d": "They rotate backward without changing the size of the chest."
      },
      "feedback": {
        "correct": "Yes: lifting the ribs increases the space inside the chest.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m20:aula-01:c2": {
      "prompt": "Why does air flow into the lungs during inspiration?",
      "options": {
        "option:rtg-2026:m20:aula-01:c2:a": "The lungs contract and pull air down the trachea.",
        "option:rtg-2026:m20:aula-01:c2:b": "The diaphragm rises and pushes air into the lungs.",
        "option:rtg-2026:m20:aula-01:c2:c": "The chest expands and pressure inside the lungs drops.",
        "option:rtg-2026:m20:aula-01:c2:d": "The ribs drop down and force air into the chest."
      },
      "feedback": {
        "correct": "Yes: air moves from higher pressure outside to lower pressure inside.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m20:aula-02:c1": {
      "prompt": "What kind of blood does the pulmonary artery carry, and where does it go?",
      "options": {
        "option:rtg-2026:m20:aula-02:c1:a": "Oxygen-rich blood, to the body.",
        "option:rtg-2026:m20:aula-02:c1:b": "Oxygen-poor blood, to the lungs.",
        "option:rtg-2026:m20:aula-02:c1:c": "Oxygen-rich blood, to the lungs.",
        "option:rtg-2026:m20:aula-02:c1:d": "Oxygen-poor blood, to the body."
      },
      "feedback": {
        "correct": "Yes: the pulmonary artery carries oxygen-poor blood from the right side to the lungs.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m20:aula-02:c2": {
      "prompt": "Which heart chamber pumps blood to the body through the aorta?",
      "options": {
        "option:rtg-2026:m20:aula-02:c2:a": "The right ventricle",
        "option:rtg-2026:m20:aula-02:c2:b": "The left atrium",
        "option:rtg-2026:m20:aula-02:c2:c": "The right atrium",
        "option:rtg-2026:m20:aula-02:c2:d": "The left ventricle"
      },
      "feedback": {
        "correct": "Yes: the left ventricle pumps blood to the body through the aorta.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m20:aula-03:c1": {
      "prompt": "What pushes food along the digestive tract?",
      "options": {
        "option:rtg-2026:m20:aula-03:c1:a": "Gravity, which pulls food straight down to the end of the tube.",
        "option:rtg-2026:m20:aula-03:c1:b": "Bile, which carries food all the way to the anus.",
        "option:rtg-2026:m20:aula-03:c1:c": "Waves of contraction in the muscular wall of the tract.",
        "option:rtg-2026:m20:aula-03:c1:d": "The pressure of swallowed air pushing food forward."
      },
      "feedback": {
        "correct": "Yes: peristalsis moves food forward even without help from gravity.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m20:aula-03:c2": {
      "prompt": "Which organ sits outside the tract and sends digestive enzymes to the small intestine?",
      "options": {
        "option:rtg-2026:m20:aula-03:c2:a": "The pancreas",
        "option:rtg-2026:m20:aula-03:c2:b": "The stomach",
        "option:rtg-2026:m20:aula-03:c2:c": "The esophagus",
        "option:rtg-2026:m20:aula-03:c2:d": "The large intestine"
      },
      "feedback": {
        "correct": "Yes: the pancreas makes enzymes and sends them to the small intestine.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m20:aula-04:c1": {
      "prompt": "Which structure stores urine until it is eliminated?",
      "options": {
        "option:rtg-2026:m20:aula-04:c1:a": "The kidney",
        "option:rtg-2026:m20:aula-04:c1:b": "The ureter",
        "option:rtg-2026:m20:aula-04:c1:c": "The urethra",
        "option:rtg-2026:m20:aula-04:c1:d": "The bladder"
      },
      "feedback": {
        "correct": "Yes: the bladder stores urine until it leaves through the urethra.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m20:aula-04:c2": {
      "prompt": "The kidney filters blood. What leaves it toward the bladder, and through which tube?",
      "options": {
        "option:rtg-2026:m20:aula-04:c2:a": "Filtered blood, through the urethra.",
        "option:rtg-2026:m20:aula-04:c2:b": "Urine, through the ureter.",
        "option:rtg-2026:m20:aula-04:c2:c": "Urine, through the urethra.",
        "option:rtg-2026:m20:aula-04:c2:d": "Filtered blood, through the ureter."
      },
      "feedback": {
        "correct": "Yes: urine travels down from each kidney through a ureter to the bladder.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m20:aula-05:c1": {
      "prompt": "Which pair of structures makes up the central nervous system?",
      "options": {
        "option:rtg-2026:m20:aula-05:c1:a": "The spinal cord and the arm nerves",
        "option:rtg-2026:m20:aula-05:c1:b": "The brain and the leg nerves",
        "option:rtg-2026:m20:aula-05:c1:c": "Sensory nerves and motor nerves",
        "option:rtg-2026:m20:aula-05:c1:d": "The brain and the spinal cord"
      },
      "feedback": {
        "correct": "Yes: the brain and spinal cord form the central nervous system.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m20:aula-05:c2": {
      "prompt": "Which messenger reaches target cells through the blood?",
      "options": {
        "option:rtg-2026:m20:aula-05:c2:a": "A nerve signal",
        "option:rtg-2026:m20:aula-05:c2:b": "A hormone",
        "option:rtg-2026:m20:aula-05:c2:c": "A motor nerve",
        "option:rtg-2026:m20:aula-05:c2:d": "A sensory nerve"
      },
      "feedback": {
        "correct": "Yes: a hormone is a chemical messenger carried by blood.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m20:aula-06:c1": {
      "prompt": "Who defines an exam's breathing instructions and prep, such as fasting?",
      "options": {
        "option:rtg-2026:m20:aula-06:c1:a": "The student, based on experience.",
        "option:rtg-2026:m20:aula-06:c1:b": "The facility, through its protocol.",
        "option:rtg-2026:m20:aula-06:c1:c": "The patient, based on preference.",
        "option:rtg-2026:m20:aula-06:c1:d": "Any coworker who happens to be in the room."
      },
      "feedback": {
        "correct": "Yes: the facility sets the instructions and prep, and the student explains and verifies.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m20:aula-06:c2": {
      "prompt": "Why can the abdomen move during acquisition even when the patient lies still?",
      "options": {
        "option:rtg-2026:m20:aula-06:c2:a": "Only the diaphragm moves, while everything else stays still.",
        "option:rtg-2026:m20:aula-06:c2:b": "Only the digestive tract moves, and breathing does not matter.",
        "option:rtg-2026:m20:aula-06:c2:c": "Nothing moves: blur always comes from the imaging equipment.",
        "option:rtg-2026:m20:aula-06:c2:d": "Breathing and digestive tract waves shift abdominal organs."
      },
      "feedback": {
        "correct": "Yes: both breathing and digestive tract waves move abdominal organs.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m20:aula-01": {
      "hook": "Complete the sentence: when the diaphragm moves down, the space inside the chest ...",
      "guided": {
        "prompt": "When the diaphragm contracts and moves down, the space inside the chest:",
        "options": {
          "option:rtg-2026:m20:aula-01:rg:a": "Shrinks.",
          "option:rtg-2026:m20:aula-01:rg:b": "Expands.",
          "option:rtg-2026:m20:aula-01:rg:c": "Stays the same.",
          "option:rtg-2026:m20:aula-01:rg:d": "Changes only at the ribs."
        },
        "feedback": {
          "correct": "Yes: moving down increases the space inside the chest.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Mr. Jorge, a simulated patient, breathes calmly and then lets the air out effortlessly. Which description matches this expiration?",
        "options": {
          "option:rtg-2026:m20:aula-01:rt:a": "Muscles relaxed, lungs returning to resting size.",
          "option:rtg-2026:m20:aula-01:rt:b": "Diaphragm contracting hard, lungs being squeezed.",
          "option:rtg-2026:m20:aula-01:rt:c": "Ribs lifting upward, chest expanding outward.",
          "option:rtg-2026:m20:aula-01:rt:d": "Diaphragm moving down, lung pressure dropping low."
        },
        "feedback": {
          "correct": "Yes: during quiet expiration, air leaves as the lungs recoil without effort.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m20:aula-02": {
      "hook": "Complete the sentence: blood passes through the lungs to pick up ...",
      "guided": {
        "prompt": "Why does blood pass through the lungs?",
        "options": {
          "option:rtg-2026:m20:aula-02:rg:a": "To pick up oxygen and release carbon dioxide.",
          "option:rtg-2026:m20:aula-02:rg:b": "To pick up nutrients and release oxygen.",
          "option:rtg-2026:m20:aula-02:rg:c": "To pick up carbon dioxide and release oxygen.",
          "option:rtg-2026:m20:aula-02:rg:d": "To pick up bile and release nutrients."
        },
        "feedback": {
          "correct": "Yes: in the lungs, blood gains oxygen and releases carbon dioxide.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Duda points to the smaller loop on another similar diagram. What does it connect the heart to?",
        "options": {
          "option:rtg-2026:m20:aula-02:rt:a": "The whole body.",
          "option:rtg-2026:m20:aula-02:rt:b": "The stomach.",
          "option:rtg-2026:m20:aula-02:rt:c": "The lungs.",
          "option:rtg-2026:m20:aula-02:rt:d": "The kidneys."
        },
        "feedback": {
          "correct": "Yes: the smaller pulmonary loop connects the right side of the heart to the lungs.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m20:aula-03": {
      "hook": "Complete the sentence: food reaches the stomach from the ...",
      "guided": {
        "prompt": "Which organ carries food from the throat to the stomach?",
        "options": {
          "option:rtg-2026:m20:aula-03:rg:a": "The small intestine",
          "option:rtg-2026:m20:aula-03:rg:b": "The esophagus",
          "option:rtg-2026:m20:aula-03:rg:c": "The liver",
          "option:rtg-2026:m20:aula-03:rg:d": "The pancreas"
        },
        "feedback": {
          "correct": "Yes: the esophagus is the tube connecting the throat to the stomach.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Mr. Jorge, a simulated patient, asks whether food passes through the liver. What do you explain?",
        "options": {
          "option:rtg-2026:m20:aula-03:rt:a": "Yes: the liver comes right after the stomach along the path.",
          "option:rtg-2026:m20:aula-03:rt:b": "Yes: the liver is where most nutrients are absorbed from food.",
          "option:rtg-2026:m20:aula-03:rt:c": "No: the liver only stores food before sending it to the stomach.",
          "option:rtg-2026:m20:aula-03:rt:d": "No: it sits outside the tract and only sends bile to the small intestine."
        },
        "feedback": {
          "correct": "Yes: the liver makes bile and sends it to the small intestine without food entering it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m20:aula-04": {
      "hook": "Complete the sentence: the kidney filters ... and produces urine.",
      "guided": {
        "prompt": "What does the kidney filter to produce urine?",
        "options": {
          "option:rtg-2026:m20:aula-04:rg:a": "The blood",
          "option:rtg-2026:m20:aula-04:rg:b": "The air",
          "option:rtg-2026:m20:aula-04:rg:c": "The food",
          "option:rtg-2026:m20:aula-04:rg:d": "The bile"
        },
        "feedback": {
          "correct": "Yes: the kidney filters blood and produces urine.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Duda says the ureter connects the bladder to the outside of the body. What is the correction?",
        "options": {
          "option:rtg-2026:m20:aula-04:rt:a": "The ureter leads outside from the bladder, and the urethra links kidney to bladder.",
          "option:rtg-2026:m20:aula-04:rt:b": "The ureter connects the two kidneys, and the urethra connects the bladder to the anus.",
          "option:rtg-2026:m20:aula-04:rt:c": "The urethra carries urine outside; the ureter connects the kidney to the bladder.",
          "option:rtg-2026:m20:aula-04:rt:d": "No correction needed: ureter and urethra are two names for the same structure."
        },
        "feedback": {
          "correct": "Yes: the ureter carries urine from kidney to bladder, and the urethra carries it outside.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m20:aula-05": {
      "hook": "Complete the sentence: the nerves that carry the command to the muscle are ...",
      "guided": {
        "prompt": "Which nerves carry the command for a muscle to contract?",
        "options": {
          "option:rtg-2026:m20:aula-05:rg:a": "Sensory nerves",
          "option:rtg-2026:m20:aula-05:rg:b": "Hormones",
          "option:rtg-2026:m20:aula-05:rg:c": "Motor nerves",
          "option:rtg-2026:m20:aula-05:rg:d": "The spinal cord"
        },
        "feedback": {
          "correct": "Yes: motor nerves carry the response to the muscle.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Duda says hormones and nerve signals are the same thing. What main difference do you point out?",
        "options": {
          "option:rtg-2026:m20:aula-05:rt:a": "A hormone travels through blood and acts slower than a nerve signal.",
          "option:rtg-2026:m20:aula-05:rt:b": "A hormone travels through nerves and acts faster than a nerve signal.",
          "option:rtg-2026:m20:aula-05:rt:c": "Both travel through blood, but a hormone produces a stronger effect.",
          "option:rtg-2026:m20:aula-05:rt:d": "A nerve signal comes from glands, while a hormone comes from the brain."
        },
        "feedback": {
          "correct": "Yes: hormones travel in blood and act more slowly, while nerve signals are very fast.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m20:aula-06": {
      "hook": "Complete the sentence: breathing shifts ... in the abdomen.",
      "guided": {
        "prompt": "What does breathing move in the abdomen during acquisition?",
        "options": {
          "option:rtg-2026:m20:aula-06:rg:a": "Organs just beneath the diaphragm.",
          "option:rtg-2026:m20:aula-06:rg:b": "Only the food inside the stomach.",
          "option:rtg-2026:m20:aula-06:rg:c": "Only urine inside the bladder.",
          "option:rtg-2026:m20:aula-06:rg:d": "Nothing, because the abdomen is fixed."
        },
        "feedback": {
          "correct": "Yes: as the diaphragm rises and falls, organs just beneath it move along.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In a simulated exam, Duda sees bowel loops change shape between two images even though the patient did not move. Besides breathing, what explains this?",
        "options": {
          "option:rtg-2026:m20:aula-06:rt:a": "Bile pushing the bowel loops outward from inside.",
          "option:rtg-2026:m20:aula-06:rt:b": "Muscular waves in the wall of the digestive tract.",
          "option:rtg-2026:m20:aula-06:rt:c": "The pancreas contracting and squeezing the bowel loops.",
          "option:rtg-2026:m20:aula-06:rt:d": "An equipment glitch, because a still body cannot move."
        },
        "feedback": {
          "correct": "Yes: the tract wall has its own waves that keep going even when a patient lies still.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
