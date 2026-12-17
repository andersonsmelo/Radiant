// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M24_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m24",
  "unitId": "unit:rtg-2026:m24",
  "contentVersion": "rtg-2026-m24-v1",
  "locale": "en-US",
  "materialSha256": "72262db8ae4b16940afcffa00c5b7d977a68f389408a8812487509bd68aa2c0c",
  "presentation": {
    "title": "Lower Extremity, Pelvis, and Spine",
    "description": "Down to the bone: foot groups and ankle bones, knee parts, proximal femur, pelvis, and vertebra, plus reading the ordered region and asking for support.",
    "unitTitle": "Lower Extremity, Pelvis, and Spine",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Lower Extremity, Pelvis, and Spine."
    }
  },
  "activities": {
    "activity:rtg-2026:m24:aula-01": {
      "step:rtg-2026:m24:aula-01:abertura": {
        "kind": "presentation",
        "title": "Foot and Ankle",
        "body": "Today you will learn to name the three groups of foot bones and the bones that form the ankle.",
        "dialogue": {
          "setting": "Teaching lab",
          "lines": [
            {
              "text": "I picked up a model foot to study and got lost right away. There are so many little bones it looks like a jigsaw puzzle."
            },
            {
              "text": "Think of it as a puzzle with three big sections: back, middle, and tips. Each section has a name and a set bone count."
            },
            {
              "text": "How many bones do you think fit in one foot? And which one locks into the ankle?"
            }
          ]
        }
      },
      "step:rtg-2026:m24:aula-01:conceito": {
        "kind": "presentation",
        "title": "Three bone groups in the foot",
        "body": "The foot has 26 bones in three groups. In the back are seven tarsals: the calcaneus (the heel bone and largest foot bone), the talus, the navicular in front of the talus, the cuboid in front of the calcaneus, and three cuneiforms. In the middle sit five metatarsals, numbered 1 to 5 from the medial side. At the tips are 14 phalanges: two in the great toe and three in each other toe. The ankle joins the talus with the distal tibia and fibula, while the malleoli grip the talus on both sides.",
        "keyPoints": [
          "Seven tarsals, five metatarsals, and 14 phalanges: 26 bones total.",
          "The talus fits between the tibia and fibula at the ankle."
        ]
      },
      "interaction:rtg-2026:m24:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Think back to M18. The bones of the foot, like those of the other limbs, belong to which skeletal division?",
        "help": "Ask whether the foot is part of the body's central axis or part of a limb.",
        "feedback": {
          "correct": "Yes: the foot is part of the lower extremity, so its bones belong to the appendicular skeleton.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Think back to M18. The bones of the foot, like those of the other limbs, belong to which skeletal division?",
        "options": {
          "option:rtg-2026:m24:aula-01:i1:a": {
            "label": "The axial division, along with the spine",
            "explanation": "The axial skeleton forms the central axis: skull, spine, and rib cage. The foot sits at the end of a limb, not on that axis."
          },
          "option:rtg-2026:m24:aula-01:i1:b": {
            "label": "The appendicular division, the limb group",
            "explanation": "Yes: the foot is part of the lower extremity, so its bones belong to the appendicular skeleton."
          },
          "option:rtg-2026:m24:aula-01:i1:c": {
            "label": "The axial division, because they bear weight",
            "explanation": "Bearing weight does not define the division. The rule is central axis (axial) versus limbs and girdles (appendicular)."
          },
          "option:rtg-2026:m24:aula-01:i1:d": {
            "label": "Neither: foot bones form a separate division",
            "explanation": "Every bone in the skeleton fits into either the axial or the appendicular division, including the foot bones."
          }
        }
      },
      "interaction:rtg-2026:m24:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label five parts of a right foot seen from above by tapping the chip and the point. The heel is on the left and the toes are on the right.",
        "help": "Start with the large heel bone on the left side of the diagram.",
        "feedback": {
          "correct": "That is it: tarsals in the back, metatarsals in the middle, and phalanges at the tips.",
          "incorrect": "At least one label is off: review the position of each foot group from back to front."
        },
        "prompt": "Label five parts of a right foot seen from above by tapping the chip and the point. The heel is on the left and the toes are on the right.",
        "points": {
          "point:rtg-2026:m24:aula-01:i2:1": "at the far left, the largest white bone",
          "point:rtg-2026:m24:aula-01:i2:2": "above and ahead of the largest bone, rounded piece",
          "point:rtg-2026:m24:aula-01:i2:3": "lower middle, nearly square light gray bone",
          "point:rtg-2026:m24:aula-01:i2:4": "the five long blue shafts in the middle of the foot",
          "point:rtg-2026:m24:aula-01:i2:5": "the yellow bones lined up at the tips of the toes"
        },
        "labels": {
          "label:rtg-2026:m24:aula-01:i2:1": "Calcaneus",
          "label:rtg-2026:m24:aula-01:i2:5": "Phalanges",
          "label:rtg-2026:m24:aula-01:i2:3": "Cuboid",
          "label:rtg-2026:m24:aula-01:i2:4": "Metatarsals",
          "label:rtg-2026:m24:aula-01:i2:6": "Patella",
          "label:rtg-2026:m24:aula-01:i2:2": "Talus"
        }
      },
      "interaction:rtg-2026:m24:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each bone into the foot group it belongs to.",
        "help": "The metatarsals are numbered; the phalanges are the toe bones.",
        "feedback": {
          "correct": "You separated the bones at the back, in the middle, and at the tips of the foot.",
          "incorrect": "For each bone, ask where it sits: at the back, in the middle of the foot, or in the toes."
        },
        "prompt": "Sort each bone into the foot group it belongs to.",
        "categories": {
          "group:rtg-2026:m24:aula-01:i3:a": "Tarsals",
          "group:rtg-2026:m24:aula-01:i3:b": "Metatarsals",
          "group:rtg-2026:m24:aula-01:i3:c": "Phalanges"
        },
        "items": {
          "item:rtg-2026:m24:aula-01:i3:4": "Cuboid, in front of the calcaneus",
          "item:rtg-2026:m24:aula-01:i3:3": "The two bones of the great toe",
          "item:rtg-2026:m24:aula-01:i3:6": "Middle bone of one of the other four toes",
          "item:rtg-2026:m24:aula-01:i3:5": "Long bone in the middle of the foot leading to the great toe",
          "item:rtg-2026:m24:aula-01:i3:2": "Long shaft in the middle of the foot, numbered 1 through 5",
          "item:rtg-2026:m24:aula-01:i3:1": "Talus, which fits into the ankle"
        }
      },
      "interaction:rtg-2026:m24:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the sentence about the ankle using words from the bank.",
        "help": "Think of the foot bone that sits snugly between the two malleoli.",
        "feedback": {
          "correct": "Yes: the talus sits between the tibia and fibula, and the malleoli grip it on both sides.",
          "incorrect": "Review the concept: the foot bone in the ankle is not the heel bone, and the other lower leg bone is not the kneecap."
        },
        "prompt": "Complete the sentence about the ankle using words from the bank.",
        "segments": [
          "The ankle brings together the ",
          ", which fits between the distal ends of the tibia and the ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m24:aula-01:i4:2": "fibula",
          "token:rtg-2026:m24:aula-01:i4:3": "calcaneus",
          "token:rtg-2026:m24:aula-01:i4:5": "phalanx",
          "token:rtg-2026:m24:aula-01:i4:4": "patella",
          "token:rtg-2026:m24:aula-01:i4:1": "talus"
        }
      },
      "interaction:rtg-2026:m24:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Duda assembles a model foot and counts the bones aloud. Judge each of her statements.",
        "help": "Add up the three groups and recall which toe has two phalanges instead of three.",
        "feedback": {
          "correct": "You verified both the bone counts and each bone's position.",
          "incorrect": "Revisit the concept: the count for each group and the order of the tarsals are right there."
        },
        "prompt": "Duda assembles a model foot and counts the bones aloud. Judge each of her statements.",
        "statements": {
          "statement:rtg-2026:m24:aula-01:i5:1": {
            "text": "One foot has 7 tarsals, 5 metatarsals, and 14 phalanges.",
            "explanation": "True: seven plus five plus fourteen equals 26 bones in each foot."
          },
          "statement:rtg-2026:m24:aula-01:i5:2": {
            "text": "The great toe has three phalanges, just like the other toes.",
            "explanation": "False: the great toe has two phalanges, proximal and distal; the other four toes have three each."
          },
          "statement:rtg-2026:m24:aula-01:i5:3": {
            "text": "The navicular sits in front of the talus.",
            "explanation": "True: the navicular lies directly in front of the talus in the midfoot."
          },
          "statement:rtg-2026:m24:aula-01:i5:4": {
            "text": "The calcaneus is the smallest tarsal bone in the foot.",
            "explanation": "False: the calcaneus, the heel bone, is the largest bone in the foot."
          }
        }
      },
      "step:rtg-2026:m24:aula-01:fecho": {
        "kind": "presentation",
        "title": "You can name the foot and ankle",
        "body": "Now you know the foot has tarsals, metatarsals, and phalanges, how many bones belong to each group, and that the talus forms the ankle with the tibia and fibula.",
        "dialogue": {
          "lines": [
            {
              "text": "Hold up a model foot now, and you already know where every section belongs."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m24:aula-02": {
      "step:rtg-2026:m24:aula-02:abertura": {
        "kind": "presentation",
        "title": "Knee",
        "body": "Today you will learn to name the parts of the femur, tibia, fibula, and patella that make up the knee.",
        "dialogue": {
          "setting": "Imaging room",
          "lines": [
            {
              "text": "I banged my knee on the corner of the table. It hurts right below that round bone in front.",
              "name": "Mr. Jorge"
            },
            {
              "text": "That round bone has a name, and so do the bone ends around it. Knowing each one helps a lot."
            },
            {
              "text": "Which bones meet at the knee, and what parts of each can you already point out?"
            }
          ]
        }
      },
      "step:rtg-2026:m24:aula-02:conceito": {
        "kind": "presentation",
        "title": "What meets at the knee",
        "body": "The distal femur ends in two condyles, medial and lateral, with an anterior patellar groove where the patella glides. Below, the tibial condyles form a flat surface with the intercondylar eminence between them. Just below in front, the tibial tuberosity anchors the patellar tendon. The fibular head rests under the lateral tibial condyle, and the patella sits inside the quadriceps tendon. With severe pain or deformity, never move the knee: describe it and ask for support.",
        "keyPoints": [
          "Femur: condyles and patellar groove. Tibia: condyles, eminence, and tuberosity.",
          "The fibular head rests against the tibia; the patella sits in the quadriceps tendon."
        ]
      },
      "interaction:rtg-2026:m24:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Recall the previous lesson. At the ankle, the tibia and fibula grip which foot bone between their malleoli?",
        "help": "Think of the uppermost tarsal bone resting on top of the calcaneus.",
        "feedback": {
          "correct": "Yes: the talus fits between the distal ends of the tibia and fibula at the ankle.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Recall the previous lesson. At the ankle, the tibia and fibula grip which foot bone between their malleoli?",
        "options": {
          "option:rtg-2026:m24:aula-02:i1:a": {
            "label": "The calcaneus",
            "explanation": "The calcaneus sits lower in the heel and does not fit between the malleoli."
          },
          "option:rtg-2026:m24:aula-02:i1:b": {
            "label": "The navicular",
            "explanation": "The navicular sits in front of the talus in the middle of the tarsus."
          },
          "option:rtg-2026:m24:aula-02:i1:c": {
            "label": "The talus",
            "explanation": "Yes: the talus fits between the distal ends of the tibia and fibula at the ankle."
          },
          "option:rtg-2026:m24:aula-02:i1:d": {
            "label": "The cuboid",
            "explanation": "The cuboid sits in front of the calcaneus on the lateral side of the foot."
          }
        }
      },
      "interaction:rtg-2026:m24:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label four parts of a right knee by tapping the chip and the point. The left view is frontal and the right view is lateral.",
        "help": "Remember which bone sits in front inside the quadriceps tendon.",
        "feedback": {
          "correct": "Nicely done: you found the ends of the femur and tibia, the fibular head, and the patella.",
          "incorrect": "At least one label is in the wrong spot: separate femur end, tibia top, slender side bone, and front kneecap."
        },
        "prompt": "Label four parts of a right knee by tapping the chip and the point. The left view is frontal and the right view is lateral.",
        "points": {
          "point:rtg-2026:m24:aula-02:i2:1": "frontal view, rounded outer knob at lower end of femur",
          "point:rtg-2026:m24:aula-02:i2:2": "frontal view, wide flat top surface of the shinbone",
          "point:rtg-2026:m24:aula-02:i2:3": "frontal view, top end of thin bone left of the tibia",
          "point:rtg-2026:m24:aula-02:i2:4": "lateral view, narrow blue bone in front of the femur"
        },
        "labels": {
          "label:rtg-2026:m24:aula-02:i2:3": "Fibular head",
          "label:rtg-2026:m24:aula-02:i2:4": "Patella",
          "label:rtg-2026:m24:aula-02:i2:1": "Lateral femoral condyle",
          "label:rtg-2026:m24:aula-02:i2:5": "Lateral malleolus",
          "label:rtg-2026:m24:aula-02:i2:2": "Tibial condyles"
        }
      },
      "interaction:rtg-2026:m24:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each knee landmark to its description.",
        "help": "Two landmarks belong to the tibia, one to the femur, and one to the fibula.",
        "feedback": {
          "correct": "You matched every landmark to the right bone and location.",
          "incorrect": "Double-check which bone owns each landmark and what attaches or glides on it."
        },
        "prompt": "Match each knee landmark to its description.",
        "pairs": {
          "pair:rtg-2026:m24:aula-02:i3:1": {
            "left": "Intercondylar eminence",
            "right": "Ridge between the tibial condyles where two ligaments attach"
          },
          "pair:rtg-2026:m24:aula-02:i3:2": {
            "left": "Tibial tuberosity",
            "right": "Anterior bump on the tibia where the patellar tendon attaches"
          },
          "pair:rtg-2026:m24:aula-02:i3:3": {
            "left": "Patellar groove",
            "right": "Anterior groove between the femoral condyles where the patella glides"
          },
          "pair:rtg-2026:m24:aula-02:i3:4": {
            "left": "Fibular head",
            "right": "Upper end of the fibula resting under the lateral tibial condyle"
          }
        }
      },
      "interaction:rtg-2026:m24:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What should you do right now?",
        "help": "Severe pain with visible deformity means stopping before doing anything else.",
        "feedback": {
          "correct": "Yes: with severe pain and deformity, do not move the limb. Describe what you observe and ask the team for support.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What should you do right now?",
        "context": "Mr. Jorge, a simulated patient, fell down the stairs. His right knee is swollen and visibly deformed, and he has severe pain. The imaging order is for a knee. Duda suggests bending it just slightly so the patella shows up better.",
        "options": {
          "option:rtg-2026:m24:aula-02:i4:a": {
            "label": "Leave the leg still, describe what you see, and ask for support",
            "explanation": "Yes: with severe pain and deformity, do not move the limb. Describe what you observe and ask the team for support."
          },
          "option:rtg-2026:m24:aula-02:i4:b": {
            "label": "Bend the knee slowly and stop only if the pain gets worse",
            "explanation": "Bending the knee can worsen an injury. When a fracture is suspected, moving the limb is not your call."
          },
          "option:rtg-2026:m24:aula-02:i4:c": {
            "label": "Ask him to straighten and bend his own leg to test it",
            "explanation": "Testing movement is exactly what you avoid with a suspected fracture. Pause and call the team."
          },
          "option:rtg-2026:m24:aula-02:i4:d": {
            "label": "Hold the knee steady while Duda adjusts the leg position",
            "explanation": "Holding and repositioning still moves the limb. Even gently, that decision belongs to the clinical team."
          }
        }
      },
      "interaction:rtg-2026:m24:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: At the lab bench, Duda sorts parts of a model knee. Select every structure that belongs to the tibia.",
        "help": "Look for what sits on top of the tibia, between its condyles, and on its anterior shaft.",
        "feedback": {
          "correct": "You selected all three tibial structures and left out the ones from other bones.",
          "incorrect": "Revisit the concept: the lateral femoral condyle and patellar groove belong to the femur, and the slender bone head belongs to the fibula."
        },
        "prompt": "At the lab bench, Duda sorts parts of a model knee. Select every structure that belongs to the tibia.",
        "options": {
          "option:rtg-2026:m24:aula-02:i5:a": {
            "label": "Lateral condyle at the lower end of the femur",
            "explanation": "That lateral condyle belongs to the femur; the tibia has its own condyles below."
          },
          "option:rtg-2026:m24:aula-02:i5:b": {
            "label": "Condyles forming the flat upper surface",
            "explanation": "The tibial condyles form the flat plateau that receives the femoral condyles."
          },
          "option:rtg-2026:m24:aula-02:i5:c": {
            "label": "Head at the top end of the slender side bone",
            "explanation": "That head belongs to the fibula, which rests against the tibia as a separate bone."
          },
          "option:rtg-2026:m24:aula-02:i5:d": {
            "label": "Intercondylar eminence between the condyles",
            "explanation": "The intercondylar eminence rises between the condyles of the tibia."
          },
          "option:rtg-2026:m24:aula-02:i5:e": {
            "label": "Anterior groove where the patella glides",
            "explanation": "The groove where the patella glides is on the femur, not the tibia."
          },
          "option:rtg-2026:m24:aula-02:i5:f": {
            "label": "Tuberosity where the patellar tendon attaches",
            "explanation": "The tibial tuberosity is the anterior bump where the patellar tendon attaches."
          }
        }
      },
      "step:rtg-2026:m24:aula-02:fecho": {
        "kind": "presentation",
        "title": "You can name the parts of the knee",
        "body": "Now you can point to the femoral and tibial condyles, intercondylar eminence, fibular head, and patella, and you know that with severe pain you never move the limb: you describe it and ask for support.",
        "dialogue": {
          "lines": [
            {
              "text": "Good work. Naming the exact landmark is half of understanding what the imaging order asks for."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m24:aula-03": {
      "step:rtg-2026:m24:aula-03:abertura": {
        "kind": "presentation",
        "title": "Proximal Femur and Hip",
        "body": "Today you will learn to name the femoral head, neck, trochanters, and acetabulum.",
        "dialogue": {
          "setting": "Imaging room",
          "lines": [
            {
              "text": "My grandson told me the hip is like a ball inside a cup. Is that really how it works?",
              "name": "Ms. Marta"
            },
            {
              "text": "That is a great way to picture it. Both the ball and the cup have names, and the femur also has two bony bumps nearby."
            },
            {
              "text": "Which part is the ball, which part is the cup, and where do those two bumps sit?"
            }
          ]
        }
      },
      "step:rtg-2026:m24:aula-03:conceito": {
        "kind": "presentation",
        "title": "The ball, the cup, and two landmarks",
        "body": "At the hip, the round femoral head fits into the acetabulum, a deep socket in the hip bone. Below the head is the narrow femoral neck. Laterally, above the base of the neck, sits the greater trochanter; medially, just below the neck, sits the lesser trochanter. Next comes the femoral shaft (diaphysis). In the order taught here, top to bottom along the medial side: head, neck, lesser trochanter, shaft. The hip is a ball-and-socket joint with multiaxial motion. With a suspected fracture, never move or rotate the limb: ask for support.",
        "keyPoints": [
          "Head in the acetabulum; narrow neck directly below it.",
          "Greater trochanter laterally; lesser trochanter medially below the neck."
        ]
      },
      "interaction:rtg-2026:m24:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Recall the previous lesson. Which bone has the intercondylar eminence between its condyles?",
        "help": "Remember which bone has the flat plateau receiving the femur.",
        "feedback": {
          "correct": "Yes: the intercondylar eminence rises between the tibial condyles.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Recall the previous lesson. Which bone has the intercondylar eminence between its condyles?",
        "options": {
          "option:rtg-2026:m24:aula-03:i1:a": {
            "label": "The femur",
            "explanation": "The femur has the intercondylar fossa posteriorly, whereas the eminence belongs to the tibia."
          },
          "option:rtg-2026:m24:aula-03:i1:b": {
            "label": "The patella",
            "explanation": "The patella sits in front inside the quadriceps tendon and has no condyles."
          },
          "option:rtg-2026:m24:aula-03:i1:c": {
            "label": "The fibula",
            "explanation": "The fibula has a head resting against the tibia, not an intercondylar eminence."
          },
          "option:rtg-2026:m24:aula-03:i1:d": {
            "label": "The tibia",
            "explanation": "Yes: the intercondylar eminence rises between the tibial condyles."
          }
        }
      },
      "interaction:rtg-2026:m24:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label five parts of a right hip seen from the front by tapping the chip and the point. The lateral side is on the left.",
        "help": "Start with the cyan ball at the top.",
        "feedback": {
          "correct": "Spot on: head at the top, narrow neck, shaft below, and both trochanters in place.",
          "incorrect": "At least one label is off: follow the bone top to bottom and separate outer side from inner side."
        },
        "prompt": "Label five parts of a right hip seen from the front by tapping the chip and the point. The lateral side is on the left.",
        "points": {
          "point:rtg-2026:m24:aula-03:i2:1": "the cyan ball at the top beside the blue hip bone",
          "point:rtg-2026:m24:aula-03:i2:2": "the narrow angled bridge between the ball and shaft",
          "point:rtg-2026:m24:aula-03:i2:3": "the broad prominence on the outer left side",
          "point:rtg-2026:m24:aula-03:i2:4": "the small prominence on the right, below the bridge",
          "point:rtg-2026:m24:aula-03:i2:5": "the long vertical cylinder descending at the bottom"
        },
        "labels": {
          "label:rtg-2026:m24:aula-03:i2:1": "Femoral head",
          "label:rtg-2026:m24:aula-03:i2:4": "Lesser trochanter",
          "label:rtg-2026:m24:aula-03:i2:5": "Femoral shaft",
          "label:rtg-2026:m24:aula-03:i2:6": "Intercondylar eminence",
          "label:rtg-2026:m24:aula-03:i2:3": "Greater trochanter",
          "label:rtg-2026:m24:aula-03:i2:2": "Femoral neck"
        }
      },
      "interaction:rtg-2026:m24:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the sentence about the hip socket using words from the bank.",
        "help": "Which part of the femur is round, and what is the hip socket called?",
        "feedback": {
          "correct": "Yes: the femoral head fits into the acetabulum to form the hip joint.",
          "incorrect": "Revisit the concept: the round part of the femur fits in, and the socket belongs to the hip bone, not the knee."
        },
        "prompt": "Complete the sentence about the hip socket using words from the bank.",
        "segments": [
          "At the hip, the ",
          " of the femur fits into the ",
          ", a deep cavity in the hip bone."
        ],
        "tokens": {
          "token:rtg-2026:m24:aula-03:i3:2": "acetabulum",
          "token:rtg-2026:m24:aula-03:i3:1": "head",
          "token:rtg-2026:m24:aula-03:i3:4": "trochanter",
          "token:rtg-2026:m24:aula-03:i3:5": "condyle",
          "token:rtg-2026:m24:aula-03:i3:3": "neck"
        }
      },
      "interaction:rtg-2026:m24:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put these landmarks in the order taught in this lesson, from top to bottom along the medial side of the femur.",
        "help": "Start with what fits into the acetabulum and work downward.",
        "feedback": {
          "correct": "Yes: head, neck, lesser trochanter, and then the shaft.",
          "incorrect": "Check the concept order: the neck sits right below the head, and the lesser trochanter sits right below the neck."
        },
        "prompt": "Put these landmarks in the order taught in this lesson, from top to bottom along the medial side of the femur.",
        "items": {
          "item:rtg-2026:m24:aula-03:i4:2": "Femoral neck",
          "item:rtg-2026:m24:aula-03:i4:3": "Lesser trochanter",
          "item:rtg-2026:m24:aula-03:i4:1": "Femoral head",
          "item:rtg-2026:m24:aula-03:i4:4": "Femoral shaft"
        }
      },
      "interaction:rtg-2026:m24:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Ms. Marta fell and has severe hip pain. Duda states a few points while getting ready. Judge each one.",
        "help": "One statement is about patient safety, and the other three are about anatomy.",
        "feedback": {
          "correct": "You paired anatomy with safety: you named each landmark and kept the limb still.",
          "incorrect": "Review the concept and remember: with a suspected fracture, you do not move the limb."
        },
        "prompt": "Ms. Marta fell and has severe hip pain. Duda states a few points while getting ready. Judge each one.",
        "statements": {
          "statement:rtg-2026:m24:aula-03:i5:1": {
            "text": "Suspected hip fracture: do not rotate the limb and ask for support.",
            "explanation": "True: with a suspected fracture, never rotate or move the limb; ask the team for support."
          },
          "statement:rtg-2026:m24:aula-03:i5:2": {
            "text": "The lesser trochanter sits laterally on the femur, above the neck.",
            "explanation": "False: the lesser trochanter sits medially just below the neck; the lateral one is the greater trochanter."
          },
          "statement:rtg-2026:m24:aula-03:i5:3": {
            "text": "The femoral neck lies directly below the femoral head.",
            "explanation": "True: the neck is the narrow region directly below the head of the femur."
          },
          "statement:rtg-2026:m24:aula-03:i5:4": {
            "text": "The acetabulum is a bony prominence on the proximal femur.",
            "explanation": "False: the acetabulum is the socket of the hip bone, not part of the femur."
          }
        }
      },
      "step:rtg-2026:m24:aula-03:fecho": {
        "kind": "presentation",
        "title": "You can name the proximal femur",
        "body": "Now you know the femoral head fits into the acetabulum, the neck sits right below it, and where the greater and lesser trochanters lie. With a suspected fracture, never rotate the limb: ask for support.",
        "dialogue": {
          "lines": [
            {
              "text": "Ball, cup, and two landmarks: now every part of the hip has a clear address."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m24:aula-04": {
      "step:rtg-2026:m24:aula-04:abertura": {
        "kind": "presentation",
        "title": "Parts of the Pelvis",
        "body": "Today you will learn to name the ilium, ischium, pubis, and sacrum and the joints that unite the pelvis.",
        "dialogue": {
          "setting": "Teaching lab",
          "lines": [
            {
              "text": "Each side of the pelvis has one hip bone, yet it starts out as three. Who wants to name them?"
            },
            {
              "text": "Ilium is the top flare. I always mix up the other two, and I still forget what links the pelvis to the spine."
            },
            {
              "text": "Today we separate all three parts and look at what joins each side to the sacrum and to the opposite side."
            },
            {
              "text": "Where does each part sit, and which joints hold the pelvis together?"
            }
          ]
        }
      },
      "step:rtg-2026:m24:aula-04:conceito": {
        "kind": "presentation",
        "title": "Three parts, one bone, two joints",
        "body": "Each hip bone combines three parts that fuse by late adolescence. The ilium is the wide, fan-shaped upper part. The ischium forms the lower posterior part that supports the body when sitting. The pubis sits anteriorly and joins the opposite pubis at the pubic symphysis. All three meet at the acetabulum. The obturator foramen is the opening between the ischium and pubis. The sacrum sits between the two hip bones and joins each ilium at the sacroiliac joint, which allows very little motion.",
        "keyPoints": [
          "Ilium on top, ischium low and posterior, pubis in front.",
          "Sacroiliac joints link sacrum and ilium; pubic symphysis joins both pubic bones."
        ]
      },
      "interaction:rtg-2026:m24:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Recall the previous lesson. Into which structure of the hip bone does the femoral head fit?",
        "help": "Think of the cup-shaped socket on the hip bone.",
        "feedback": {
          "correct": "Yes: the femoral head fits into the acetabulum to form the hip joint.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Recall the previous lesson. Into which structure of the hip bone does the femoral head fit?",
        "options": {
          "option:rtg-2026:m24:aula-04:i1:a": {
            "label": "The acetabulum",
            "explanation": "Yes: the femoral head fits into the acetabulum to form the hip joint."
          },
          "option:rtg-2026:m24:aula-04:i1:b": {
            "label": "The obturator foramen",
            "explanation": "The obturator foramen is an opening in the hip bone; the femoral head does not fit there."
          },
          "option:rtg-2026:m24:aula-04:i1:c": {
            "label": "The pubic symphysis",
            "explanation": "The pubic symphysis unites the two pubic bones in front; it is not a socket for the femur."
          },
          "option:rtg-2026:m24:aula-04:i1:d": {
            "label": "The sacroiliac joint",
            "explanation": "The sacroiliac joint links the sacrum and ilium; it does not receive the femur."
          }
        }
      },
      "interaction:rtg-2026:m24:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label three parts of the pelvis seen from the front by tapping the chip and the point. The patient's right side is on the left of the figure.",
        "help": "Start with the central triangular bone with paired openings.",
        "feedback": {
          "correct": "Nicely done: you found the ilium, the sacrum, and the sacroiliac joint.",
          "incorrect": "At least one label is off: separate the individual bones from the joint between them."
        },
        "prompt": "Label three parts of the pelvis seen from the front by tapping the chip and the point. The patient's right side is on the left of the figure.",
        "points": {
          "point:rtg-2026:m24:aula-04:i2:1": "on the left of the figure, the wide upper wing",
          "point:rtg-2026:m24:aula-04:i2:2": "in the center, triangular bone with four pairs of holes",
          "point:rtg-2026:m24:aula-04:i2:3": "on the right, line between the center bone and upper wing"
        },
        "labels": {
          "label:rtg-2026:m24:aula-04:i2:4": "Femoral head",
          "label:rtg-2026:m24:aula-04:i2:3": "Sacroiliac joint",
          "label:rtg-2026:m24:aula-04:i2:2": "Sacrum",
          "label:rtg-2026:m24:aula-04:i2:1": "Ilium"
        }
      },
      "interaction:rtg-2026:m24:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: Tap the opening between the ischium and pubis on the patient's left side.",
        "help": "In a frontal view, the patient faces you. Which side of the figure shows their left?",
        "feedback": {
          "correct": "Yes: that is the obturator foramen, and the patient's left side appears on the viewer's right in a frontal view.",
          "incorrect": "Check both the opening and the side: the obturator foramen sits between the ischium and pubis, and the patient's left is on the right of the figure."
        },
        "prompt": "Tap the opening between the ischium and pubis on the patient's left side.",
        "regions": {
          "region:rtg-2026:m24:aula-04:i3:1": "Obturator foramen, right side of figure",
          "region:rtg-2026:m24:aula-04:i3:2": "Obturator foramen, left side of figure",
          "region:rtg-2026:m24:aula-04:i3:3": "Pubic symphysis"
        }
      },
      "interaction:rtg-2026:m24:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each pelvic structure to its description.",
        "help": "The central bone is separate from the hip bone.",
        "feedback": {
          "correct": "You matched each structure to its right place in the pelvis.",
          "incorrect": "Review each position: upper wing, lower back, front, and the central bone."
        },
        "prompt": "Match each pelvic structure to its description.",
        "pairs": {
          "pair:rtg-2026:m24:aula-04:i4:1": {
            "left": "Ilium",
            "right": "Wide, fan-shaped upper part of the hip bone"
          },
          "pair:rtg-2026:m24:aula-04:i4:2": {
            "left": "Ischium",
            "right": "Lower posterior part that supports the body when sitting"
          },
          "pair:rtg-2026:m24:aula-04:i4:3": {
            "left": "Pubis",
            "right": "Anterior part that joins its partner from the other side"
          },
          "pair:rtg-2026:m24:aula-04:i4:4": {
            "left": "Sacrum",
            "right": "Central bone between the two hip bones, linked to the spine"
          }
        }
      },
      "interaction:rtg-2026:m24:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Duda assembles a model pelvis and describes what she sees. Judge each of her statements.",
        "help": "For each joint, ask which two bones it connects.",
        "feedback": {
          "correct": "You distinguished both joints and the position of each part.",
          "incorrect": "Revisit the concept: each joint connects two specific structures, and the foramen sits between the ischium and pubis."
        },
        "prompt": "Duda assembles a model pelvis and describes what she sees. Judge each of her statements.",
        "statements": {
          "statement:rtg-2026:m24:aula-04:i5:1": {
            "text": "The sacroiliac joint joins the sacrum to the ilium on each side.",
            "explanation": "True: the sacroiliac joint unites the sacrum and ilium and allows very little motion."
          },
          "statement:rtg-2026:m24:aula-04:i5:2": {
            "text": "The pubic symphysis joins the sacrum to each ilium on both sides.",
            "explanation": "False: the pubic symphysis unites the two pubic bones in front; the sacroiliac joint links the sacrum and ilium."
          },
          "statement:rtg-2026:m24:aula-04:i5:3": {
            "text": "The ischium forms the lower posterior part of the hip bone.",
            "explanation": "True: the ischium is the lower posterior part that supports you when sitting."
          },
          "statement:rtg-2026:m24:aula-04:i5:4": {
            "text": "The obturator foramen lies between the ischium and the pubis.",
            "explanation": "True: the obturator foramen is the opening framed by the ischium and pubis."
          }
        }
      },
      "step:rtg-2026:m24:aula-04:fecho": {
        "kind": "presentation",
        "title": "You can name the parts of the pelvis",
        "body": "Now you know where the ilium, ischium, and pubis sit, that the sacrum joins each ilium at the sacroiliac joint, and that both pubic bones meet at the pubic symphysis.",
        "dialogue": {
          "lines": [
            {
              "text": "Three parts, one bone, two joints: the pelvis is no longer one giant mystery block."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m24:aula-05": {
      "step:rtg-2026:m24:aula-05:abertura": {
        "kind": "presentation",
        "title": "A Vertebra Up Close",
        "body": "Today you will learn to name the parts of a vertebra and tell how the regions of the spine differ.",
        "dialogue": {
          "setting": "Teaching lab",
          "lines": [
            {
              "text": "On the model, every vertebra looks like a ring with spikes sticking out. I still do not know the name of each piece."
            },
            {
              "text": "Pick up this lumbar one and look from above: a solid block in front, a ring behind, and three projections off the ring."
            },
            {
              "text": "What does each part do, and what changes from one spinal region to the next?"
            }
          ]
        }
      },
      "step:rtg-2026:m24:aula-05:conceito": {
        "kind": "presentation",
        "title": "The body, the arch, and the processes",
        "body": "A vertebra has an anterior vertebral body that bears weight and a posterior arch made of two pedicles near the body and two laminae closing it behind. The opening between body and arch is the vertebral foramen; stacked together, these form the canal for the spinal cord. Transverse processes project laterally, and the spinous process points posteriorly. Cervical vertebrae have small bodies and a transverse foramen. Thoracic vertebrae have rib facets and a long, downward-sloping spinous process. Lumbar vertebrae have the largest bodies and a short spinous process.",
        "keyPoints": [
          "Body in front, arch behind; spinous process pointing posteriorly.",
          "Cervical: small body, transverse foramen. Thoracic: rib facets. Lumbar: largest body."
        ]
      },
      "interaction:rtg-2026:m24:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Recall the previous lesson. Which part of the hip bone supports the body when a person sits?",
        "help": "Think of the lower posterior part of the hip bone.",
        "feedback": {
          "correct": "Yes: the ischium is the lower posterior part of the hip bone that supports you when sitting.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Recall the previous lesson. Which part of the hip bone supports the body when a person sits?",
        "options": {
          "option:rtg-2026:m24:aula-05:i1:a": {
            "label": "The ilium",
            "explanation": "The ilium is the wide, fan-shaped upper part of the hip bone."
          },
          "option:rtg-2026:m24:aula-05:i1:b": {
            "label": "The ischium",
            "explanation": "Yes: the ischium is the lower posterior part of the hip bone that supports you when sitting."
          },
          "option:rtg-2026:m24:aula-05:i1:c": {
            "label": "The pubis",
            "explanation": "The pubis sits anteriorly and joins its partner at the pubic symphysis."
          },
          "option:rtg-2026:m24:aula-05:i1:d": {
            "label": "The sacrum",
            "explanation": "The sacrum is the central bone linked to the spine, not part of the hip bone."
          }
        }
      },
      "interaction:rtg-2026:m24:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label four parts of a lumbar vertebra viewed from above by tapping the chip and the point. The anterior side is at the top of the figure.",
        "help": "Start with the large weight-bearing block at the top.",
        "feedback": {
          "correct": "That is it: body in front, pedicle beside it, and projections to the sides and back.",
          "incorrect": "At least one label is off: the body sits in front, and the rest forms the ring behind it."
        },
        "prompt": "Label four parts of a lumbar vertebra viewed from above by tapping the chip and the point. The anterior side is at the top of the figure.",
        "points": {
          "point:rtg-2026:m24:aula-05:i2:1": "at the top of the figure, the large rounded block",
          "point:rtg-2026:m24:aula-05:i2:2": "left of the opening, short bridge linking block to ring",
          "point:rtg-2026:m24:aula-05:i2:3": "long projection extending out to the right side",
          "point:rtg-2026:m24:aula-05:i2:4": "projection extending straight down toward the back"
        },
        "labels": {
          "label:rtg-2026:m24:aula-05:i2:5": "Intervertebral disc",
          "label:rtg-2026:m24:aula-05:i2:4": "Spinous process",
          "label:rtg-2026:m24:aula-05:i2:3": "Transverse process",
          "label:rtg-2026:m24:aula-05:i2:2": "Pedicle",
          "label:rtg-2026:m24:aula-05:i2:1": "Vertebral body"
        }
      },
      "interaction:rtg-2026:m24:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each feature into the spinal region where it appears.",
        "help": "Ribs attach to the vertebrae of the chest.",
        "feedback": {
          "correct": "You matched every feature to its spinal region.",
          "incorrect": "For each feature, ask whether it involves ribs, a transverse foramen, or vertebral body size."
        },
        "prompt": "Sort each feature into the spinal region where it appears.",
        "categories": {
          "group:rtg-2026:m24:aula-05:i3:a": "Cervical",
          "group:rtg-2026:m24:aula-05:i3:b": "Thoracic",
          "group:rtg-2026:m24:aula-05:i3:c": "Lumbar"
        },
        "items": {
          "item:rtg-2026:m24:aula-05:i3:6": "Short spinous process with no rib facets",
          "item:rtg-2026:m24:aula-05:i3:2": "Facet for articulating with a rib",
          "item:rtg-2026:m24:aula-05:i3:1": "Opening inside the transverse process",
          "item:rtg-2026:m24:aula-05:i3:5": "Long spinous process sloping downward",
          "item:rtg-2026:m24:aula-05:i3:3": "Among the largest bodies in the spine",
          "item:rtg-2026:m24:aula-05:i3:4": "Among the smallest bodies in the spine"
        }
      },
      "interaction:rtg-2026:m24:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Rapid round: Answer true or false for each statement about a vertebra.",
        "help": "Read each statement carefully before tapping.",
        "feedback": {
          "correct": "You kept every part and spinal region straight at full speed.",
          "incorrect": "Review the statements: each feedback line points out the exact part or region."
        },
        "prompt": "Answer true or false for each statement about a vertebra.",
        "statements": {
          "statement:rtg-2026:m24:aula-05:i4:1": {
            "text": "The vertebral body sits in front and bears weight.",
            "explanation": "The body sits in front of the arch and bears weight."
          },
          "statement:rtg-2026:m24:aula-05:i4:2": {
            "text": "The spinous process points toward the front of the body.",
            "explanation": "The spinous process points posteriorly along the midline of the back."
          },
          "statement:rtg-2026:m24:aula-05:i4:3": {
            "text": "Stacked vertebral foramina form the canal for the spinal cord.",
            "explanation": "Aligned together, the foramina of all vertebrae form the canal housing the spinal cord."
          },
          "statement:rtg-2026:m24:aula-05:i4:4": {
            "text": "Transverse processes project laterally from the arch.",
            "explanation": "Both transverse processes extend sideways and serve as muscle attachment sites."
          },
          "statement:rtg-2026:m24:aula-05:i4:5": {
            "text": "A foramen in the transverse process is typical of lumbar vertebrae.",
            "explanation": "That foramen is typical of cervical vertebrae; lumbar vertebrae have the largest bodies and no rib facets."
          },
          "statement:rtg-2026:m24:aula-05:i4:6": {
            "text": "Rib facets are typical of thoracic vertebrae.",
            "explanation": "Every thoracic vertebra has facets for articulating with the ribs."
          },
          "statement:rtg-2026:m24:aula-05:i4:7": {
            "text": "Lumbar vertebrae have the smallest bodies in the spine.",
            "explanation": "It is the opposite: lumbar vertebrae have the largest bodies because they bear the most weight."
          }
        }
      },
      "interaction:rtg-2026:m24:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Caio brings over an unlabeled model vertebra. Help him figure out which region it comes from.",
        "help": "Match each defining clue to its spinal region.",
        "feedback": {
          "correct": "Nicely done: a transverse foramen points to cervical, and rib facets point to thoracic.",
          "incorrect": "Review the clues: transverse foramina mean cervical, while rib facets and a long downward spinous process mean thoracic."
        },
        "prompt": "Caio brings over an unlabeled model vertebra. Help him figure out which region it comes from.",
        "turns": {
          "turn:rtg-2026:m24:aula-05:i5:1": {
            "line": "This one has a small hole in each transverse process. Which region does that point to?",
            "options": {
              "option:rtg-2026:m24:aula-05:i5:1a": {
                "label": "Lumbar, with its massive body.",
                "reply": "Hmm, lumbar? The body on this one is not nearly that big."
              },
              "option:rtg-2026:m24:aula-05:i5:1b": {
                "label": "Cervical.",
                "reply": "Cervical, then. I will pencil that onto the label."
              },
              "option:rtg-2026:m24:aula-05:i5:1c": {
                "label": "Thoracic, linked to the ribs.",
                "reply": "Thoracic? I would expect rib facets, and I do not see any."
              }
            }
          },
          "turn:rtg-2026:m24:aula-05:i5:2": {
            "line": "Another vertebra has rib facets and a long, downward-sloping spinous process. What about that one?",
            "options": {
              "option:rtg-2026:m24:aula-05:i5:2a": {
                "label": "Thoracic.",
                "reply": "Thoracic. Makes sense, since that is the rib region."
              },
              "option:rtg-2026:m24:aula-05:i5:2b": {
                "label": "Cervical, since it looks small and light.",
                "reply": "Cervical? Those rib facets throw me off then."
              },
              "option:rtg-2026:m24:aula-05:i5:2c": {
                "label": "Lumbar, because of the spinous process.",
                "reply": "Lumbar? Isn't the lumbar spinous process short? Now I am unsure."
              }
            }
          }
        }
      },
      "step:rtg-2026:m24:aula-05:fecho": {
        "kind": "presentation",
        "title": "You can read a vertebra up close",
        "body": "Now you can name the vertebral body, pedicle, transverse processes, spinous process, and vertebral foramen, and link transverse foramina, rib facets, and large bodies to the cervical, thoracic, and lumbar regions.",
        "dialogue": {
          "lines": [
            {
              "text": "Once you know the parts of one vertebra, you can read the entire spine."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m24:aula-06": {
      "step:rtg-2026:m24:aula-06:abertura": {
        "kind": "presentation",
        "title": "From Order to Region",
        "body": "Today you will learn to name which bones belong to an ordered region and ask for support when a patient cannot tolerate movement.",
        "dialogue": {
          "setting": "Imaging room",
          "lines": [
            {
              "text": "Today's order simply reads right knee. Which bones are included in that word?"
            },
            {
              "text": "Femur and tibia, I think. What about the patella or the fibula? I am not sure where the region stops."
            },
            {
              "text": "And then there is the patient. With severe pain, the plan changes, and the team decides how."
            },
            {
              "text": "Which bones does the ordered region include, and when do you stop and call for support?"
            }
          ]
        }
      },
      "step:rtg-2026:m24:aula-06:conceito": {
        "kind": "presentation",
        "title": "One region word names several bones",
        "body": "The ordered region tells you which bones belong to it. The knee joint brings together the femur, tibia, and patella, while the fibula sits beside it. The pelvis includes the two hip bones, the sacrum, and the coccyx. If a simulated patient has severe pain or a suspected fracture, do not move the limb: pause, describe what you see, and ask the team for support. The figure shows frontal and lateral views of the knee.",
        "keyPoints": [
          "Knee: femur, tibia, and patella. Pelvis: hip bones, sacrum, and coccyx.",
          "Severe pain or suspected fracture: do not move, describe, and ask for support."
        ]
      },
      "interaction:rtg-2026:m24:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Recall the previous lesson. Which part of a vertebra points posteriorly along the middle of the back?",
        "help": "Think of the bony bumps you can feel running down the middle of the back.",
        "feedback": {
          "correct": "Yes: the spinous process points posteriorly along the midline of the back.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Recall the previous lesson. Which part of a vertebra points posteriorly along the middle of the back?",
        "options": {
          "option:rtg-2026:m24:aula-06:i1:a": {
            "label": "The vertebral body",
            "explanation": "The body sits anteriorly and bears weight, opposite the back."
          },
          "option:rtg-2026:m24:aula-06:i1:b": {
            "label": "The transverse process",
            "explanation": "Transverse processes project laterally, not straight back."
          },
          "option:rtg-2026:m24:aula-06:i1:c": {
            "label": "The spinous process",
            "explanation": "Yes: the spinous process points posteriorly along the midline of the back."
          },
          "option:rtg-2026:m24:aula-06:i1:d": {
            "label": "The vertebral foramen",
            "explanation": "The foramen is the central opening, not a projection pointing outward."
          }
        }
      },
      "interaction:rtg-2026:m24:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: The order is for a right knee. On the frontal view, tap the bone that sits beside the knee outside the joint itself.",
        "help": "Recall the three bones forming the knee joint and pick the one left over.",
        "feedback": {
          "correct": "Yes: the fibula sits beside the tibia and does not form the knee joint, which unites the femur, tibia, and patella.",
          "incorrect": "That structure is part of the knee joint: look for the slender bone beside the tibia that stays outside the joint."
        },
        "prompt": "The order is for a right knee. On the frontal view, tap the bone that sits beside the knee outside the joint itself.",
        "regions": {
          "region:rtg-2026:m24:aula-06:i2:1": "Lateral femoral condyle, frontal view",
          "region:rtg-2026:m24:aula-06:i2:2": "Fibular head, frontal view",
          "region:rtg-2026:m24:aula-06:i2:3": "Tibial condyles, frontal view",
          "region:rtg-2026:m24:aula-06:i2:4": "Patella, lateral view",
          "region:rtg-2026:m24:aula-06:i2:5": "Tibia, lateral view"
        }
      },
      "interaction:rtg-2026:m24:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each region on a mock order to the bones it brings together.",
        "help": "Two regions share a foot or leg bone; spot the bone unique to just one of them.",
        "feedback": {
          "correct": "You matched every ordered region to the bones it includes.",
          "incorrect": "Check each region: foot has three groups, knee has the patella, pelvis has the sacrum, and ankle has the talus."
        },
        "prompt": "Match each region on a mock order to the bones it brings together.",
        "pairs": {
          "pair:rtg-2026:m24:aula-06:i3:1": {
            "left": "Foot",
            "right": "Tarsals, metatarsals, and phalanges"
          },
          "pair:rtg-2026:m24:aula-06:i3:2": {
            "left": "Knee",
            "right": "Femur, tibia, and patella"
          },
          "pair:rtg-2026:m24:aula-06:i3:3": {
            "left": "Pelvis",
            "right": "Two hip bones, sacrum, and coccyx"
          },
          "pair:rtg-2026:m24:aula-06:i3:4": {
            "left": "Ankle",
            "right": "Talus with the tibia and fibula"
          }
        }
      },
      "interaction:rtg-2026:m24:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Mr. Jorge, a simulated patient, fell and has severe pain in his right knee. Handle the conversation with care.",
        "help": "Think about what you can decide on your own when a patient has severe pain.",
        "feedback": {
          "correct": "Nicely handled: with severe pain you do not move the limb, describe what you observe, and let the team decide.",
          "incorrect": "Review the exchange: with severe pain or a suspected fracture, pause, report objectively without diagnosing, and ask for support."
        },
        "prompt": "Mr. Jorge, a simulated patient, fell and has severe pain in his right knee. Handle the conversation with care.",
        "name": "Mr. Jorge",
        "turns": {
          "turn:rtg-2026:m24:aula-06:i4:1": {
            "line": "I cannot move my leg, it hurts too much. The order is for my knee, so you have to bend it, don't you?",
            "options": {
              "option:rtg-2026:m24:aula-06:i4:1a": {
                "label": "I will bend it very slowly, and you tell me when it hurts.",
                "reply": "Okay, though even thinking about bending it hurts already."
              },
              "option:rtg-2026:m24:aula-06:i4:1b": {
                "label": "I will not move your leg. I am calling my supervisor now.",
                "reply": "That makes me feel much better. Okay, I will wait here."
              },
              "option:rtg-2026:m24:aula-06:i4:1c": {
                "label": "Try bending it yourself; if you cannot, we will just go ahead.",
                "reply": "Okay, I can try, though I make no promises."
              }
            }
          },
          "turn:rtg-2026:m24:aula-06:i4:2": {
            "line": "Your supervisor will ask what you saw. What are you going to tell her?",
            "options": {
              "option:rtg-2026:m24:aula-06:i4:2a": {
                "label": "I will share your symptoms and what I see, without guessing.",
                "reply": "Got it. I will confirm everything I told you too."
              },
              "option:rtg-2026:m24:aula-06:i4:2b": {
                "label": "I will say it is a fracture so the clinical team gets ready.",
                "reply": "A fracture? Oh, I do not know if it is that. It just hurts a lot."
              },
              "option:rtg-2026:m24:aula-06:i4:2c": {
                "label": "I will say it is just a sprain and that we can wait a little bit.",
                "reply": "A sprain? I hope so, because this pain is intense."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m24:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Duda and Caio review what to do when receiving orders. Judge each statement.",
        "help": "Two statements cover anatomy and two cover clinical safety.",
        "feedback": {
          "correct": "You connected each region's anatomy with the habit of asking for support.",
          "incorrect": "Revisit the concept: the region name defines the bones, and with severe pain the team decides how to proceed."
        },
        "prompt": "Duda and Caio review what to do when receiving orders. Judge each statement.",
        "statements": {
          "statement:rtg-2026:m24:aula-06:i5:1": {
            "text": "A pelvis order includes the hip bones, sacrum, and coccyx.",
            "explanation": "True: the pelvis brings together both hip bones, the sacrum, and the coccyx."
          },
          "statement:rtg-2026:m24:aula-06:i5:2": {
            "text": "A knee order does not include the patella.",
            "explanation": "False: the patella is part of the knee joint along with the femur and tibia."
          },
          "statement:rtg-2026:m24:aula-06:i5:3": {
            "text": "With severe pain, you describe what you see and ask for support.",
            "explanation": "True: with severe pain you pause, describe what you see, and ask the team for support."
          },
          "statement:rtg-2026:m24:aula-06:i5:4": {
            "text": "With severe pain, you decide on your own how to adapt positioning.",
            "explanation": "False: adaptations are coordinated with the team, not chosen alone by a student."
          }
        }
      },
      "step:rtg-2026:m24:aula-06:fecho": {
        "kind": "presentation",
        "title": "You can read the ordered region",
        "body": "Now you know the knee brings together the femur, tibia, and patella, the pelvis includes the hip bones, sacrum, and coccyx, and with severe pain you leave the limb still and ask for support.",
        "dialogue": {
          "lines": [
            {
              "text": "Reading the region and knowing when to pause: both are part of the job."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m24:aula-01:c1": {
      "prompt": "How many phalanges are there in total in one foot?",
      "options": {
        "option:rtg-2026:m24:aula-01:c1:a": "Fourteen, with two in the great toe",
        "option:rtg-2026:m24:aula-01:c1:b": "Fifteen, three in every single toe",
        "option:rtg-2026:m24:aula-01:c1:c": "Ten, two in every single toe",
        "option:rtg-2026:m24:aula-01:c1:d": "Sixteen, four in each toe"
      },
      "feedback": {
        "correct": "Yes: two in the great toe and three in each of the other four toes total fourteen.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m24:aula-01:c2": {
      "prompt": "Which of these bones belongs to the tarsal group?",
      "options": {
        "option:rtg-2026:m24:aula-01:c2:a": "Proximal phalanx of the great toe",
        "option:rtg-2026:m24:aula-01:c2:b": "First metatarsal",
        "option:rtg-2026:m24:aula-01:c2:c": "Navicular",
        "option:rtg-2026:m24:aula-01:c2:d": "Patella"
      },
      "feedback": {
        "correct": "Yes: the navicular is one of the seven tarsals, sitting in front of the talus.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m24:aula-02:c1": {
      "prompt": "Which bone sits inside the quadriceps tendon at the front of the knee?",
      "options": {
        "option:rtg-2026:m24:aula-02:c1:a": "The fibula, the thin bone beside the tibia",
        "option:rtg-2026:m24:aula-02:c1:b": "The patella, the largest sesamoid bone",
        "option:rtg-2026:m24:aula-02:c1:c": "The talus, the ankle bone in the foot",
        "option:rtg-2026:m24:aula-02:c1:d": "The calcaneus, the heel bone in the foot"
      },
      "feedback": {
        "correct": "Yes: the patella is a sesamoid bone embedded inside the quadriceps tendon.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m24:aula-02:c2": {
      "prompt": "Against which part of the tibia does the fibular head rest?",
      "options": {
        "option:rtg-2026:m24:aula-02:c2:a": "The intercondylar eminence, in the center",
        "option:rtg-2026:m24:aula-02:c2:b": "The tuberosity, on the front of the tibia",
        "option:rtg-2026:m24:aula-02:c2:c": "The medial malleolus, down at the ankle",
        "option:rtg-2026:m24:aula-02:c2:d": "The underside of the lateral condyle"
      },
      "feedback": {
        "correct": "Yes: the fibular head rests under the lateral condyle of the tibia.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m24:aula-03:c1": {
      "prompt": "On which side of the femur does the lesser trochanter sit?",
      "options": {
        "option:rtg-2026:m24:aula-03:c1:a": "On the lateral side, above the neck base",
        "option:rtg-2026:m24:aula-03:c1:b": "On the anterior side, down by the knee",
        "option:rtg-2026:m24:aula-03:c1:c": "On the medial side, just below the neck",
        "option:rtg-2026:m24:aula-03:c1:d": "Inside the acetabulum"
      },
      "feedback": {
        "correct": "Yes: the lesser trochanter is the smaller medial prominence just below the neck.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m24:aula-03:c2": {
      "prompt": "How is the hip joint classified, with the femoral head seated in a deep socket?",
      "options": {
        "option:rtg-2026:m24:aula-03:c2:a": "Ball-and-socket, allowing multiaxial motion",
        "option:rtg-2026:m24:aula-03:c2:b": "Hinge joint, allowing motion in one axis",
        "option:rtg-2026:m24:aula-03:c2:c": "Fibrous joint, with no movement",
        "option:rtg-2026:m24:aula-03:c2:d": "Cartilaginous joint, with slight motion"
      },
      "feedback": {
        "correct": "Yes: the hip is a ball-and-socket joint that moves across multiple axes.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m24:aula-04:c1": {
      "prompt": "Which joint connects the sacrum to the ilium on each side?",
      "options": {
        "option:rtg-2026:m24:aula-04:c1:a": "The pubic symphysis, at the front",
        "option:rtg-2026:m24:aula-04:c1:b": "The hip joint, with the femur",
        "option:rtg-2026:m24:aula-04:c1:c": "The joint with the ribs",
        "option:rtg-2026:m24:aula-04:c1:d": "The sacroiliac joint, barely mobile"
      },
      "feedback": {
        "correct": "Yes: the sacroiliac joint connects the sacrum to the ilium and moves very little.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m24:aula-04:c2": {
      "prompt": "Which bones does the pubic symphysis unite?",
      "options": {
        "option:rtg-2026:m24:aula-04:c2:a": "Both ischia, low and posterior",
        "option:rtg-2026:m24:aula-04:c2:b": "Both pubic bones, in front",
        "option:rtg-2026:m24:aula-04:c2:c": "The sacrum and ilium, posteriorly",
        "option:rtg-2026:m24:aula-04:c2:d": "Both ilia, across the top"
      },
      "feedback": {
        "correct": "Yes: the pubic symphysis unites the two pubic bones anteriorly at the midline.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m24:aula-05:c1": {
      "prompt": "A model vertebra has facets on its body and transverse processes for articulating with ribs. Which region is it from?",
      "options": {
        "option:rtg-2026:m24:aula-05:c1:a": "Thoracic",
        "option:rtg-2026:m24:aula-05:c1:b": "Cervical",
        "option:rtg-2026:m24:aula-05:c1:c": "Lumbar",
        "option:rtg-2026:m24:aula-05:c1:d": "Sacral"
      },
      "feedback": {
        "correct": "Yes: rib facets are a defining feature of thoracic vertebrae.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m24:aula-05:c2": {
      "prompt": "Which structure runs through the canal formed by stacked vertebral foramina?",
      "options": {
        "option:rtg-2026:m24:aula-05:c2:a": "The intervertebral disc",
        "option:rtg-2026:m24:aula-05:c2:b": "A rib",
        "option:rtg-2026:m24:aula-05:c2:c": "The spinal cord",
        "option:rtg-2026:m24:aula-05:c2:d": "The quadriceps tendon"
      },
      "feedback": {
        "correct": "Yes: the canal formed by the stacked foramina houses the spinal cord.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m24:aula-06:c1": {
      "prompt": "A mock order is for a foot. Which group of bones forms the back of the foot?",
      "options": {
        "option:rtg-2026:m24:aula-06:c1:a": "The metatarsals",
        "option:rtg-2026:m24:aula-06:c1:b": "The tarsals",
        "option:rtg-2026:m24:aula-06:c1:c": "The phalanges",
        "option:rtg-2026:m24:aula-06:c1:d": "The condyles"
      },
      "feedback": {
        "correct": "Yes: the seven tarsals sit at the back, from the heel to the ankle.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m24:aula-06:c2": {
      "prompt": "Besides the two hip bones, which other bones belong to the pelvis?",
      "options": {
        "option:rtg-2026:m24:aula-06:c2:a": "Both femurs",
        "option:rtg-2026:m24:aula-06:c2:b": "All lumbar vertebrae",
        "option:rtg-2026:m24:aula-06:c2:c": "Both patellae",
        "option:rtg-2026:m24:aula-06:c2:d": "The sacrum and coccyx"
      },
      "feedback": {
        "correct": "Yes: the sacrum and coccyx, together with both hip bones, form the pelvis.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m24:aula-01": {
      "hook": "Finish the sentence: in the middle of the foot sit the bones numbered 1 to 5, the...",
      "guided": {
        "prompt": "Which group of bones forms the middle of the foot, numbered 1 to 5 from the medial side?",
        "options": {
          "option:rtg-2026:m24:aula-01:rg:a": "Tarsals",
          "option:rtg-2026:m24:aula-01:rg:b": "Phalanges",
          "option:rtg-2026:m24:aula-01:rg:c": "Cuneiforms",
          "option:rtg-2026:m24:aula-01:rg:d": "Metatarsals"
        },
        "feedback": {
          "correct": "Yes: there are five metatarsals, numbered from the medial side.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "On a mock diagram, Caio points to the large heel bone. Which bone is it?",
        "options": {
          "option:rtg-2026:m24:aula-01:rt:a": "The calcaneus",
          "option:rtg-2026:m24:aula-01:rt:b": "The talus",
          "option:rtg-2026:m24:aula-01:rt:c": "The navicular",
          "option:rtg-2026:m24:aula-01:rt:d": "The cuboid"
        },
        "feedback": {
          "correct": "Yes: the calcaneus is the heel bone and the largest bone in the foot.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m24:aula-02": {
      "hook": "Finish the sentence: the distal femur ends in two condyles, the medial and the...",
      "guided": {
        "prompt": "What are the two condyles of the femur called?",
        "options": {
          "option:rtg-2026:m24:aula-02:rg:a": "Medial and lateral",
          "option:rtg-2026:m24:aula-02:rg:b": "Anterior and posterior",
          "option:rtg-2026:m24:aula-02:rg:c": "Proximal and distal",
          "option:rtg-2026:m24:aula-02:rg:d": "Superior and inferior"
        },
        "feedback": {
          "correct": "Yes: one condyle sits on the medial side and the other on the lateral side.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "On a leg model, Duda points to the bump on the front of the tibia just below the knee where the patellar tendon attaches. Which landmark is it?",
        "options": {
          "option:rtg-2026:m24:aula-02:rt:a": "The fibular head",
          "option:rtg-2026:m24:aula-02:rt:b": "The intercondylar eminence",
          "option:rtg-2026:m24:aula-02:rt:c": "The tibial tuberosity",
          "option:rtg-2026:m24:aula-02:rt:d": "The lateral femoral condyle"
        },
        "feedback": {
          "correct": "Yes: the patellar tendon attaches to the tibial tuberosity.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m24:aula-03": {
      "hook": "Finish the sentence: the large bump on the lateral side of the femur is the...",
      "guided": {
        "prompt": "Which trochanter sits on the lateral side of the femur, above the base of the neck?",
        "options": {
          "option:rtg-2026:m24:aula-03:rg:a": "Neither: both sit on the medial side",
          "option:rtg-2026:m24:aula-03:rg:b": "The greater trochanter",
          "option:rtg-2026:m24:aula-03:rg:c": "The lesser trochanter",
          "option:rtg-2026:m24:aula-03:rg:d": "The tibial tuberosity"
        },
        "feedback": {
          "correct": "Yes: the greater trochanter is the lateral prominence above the base of the neck.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "On a model, Duda points to the round part of the femur resting inside the hip bone. Which part is it?",
        "options": {
          "option:rtg-2026:m24:aula-03:rt:a": "The greater trochanter",
          "option:rtg-2026:m24:aula-03:rt:b": "The femoral neck",
          "option:rtg-2026:m24:aula-03:rt:c": "The femoral shaft",
          "option:rtg-2026:m24:aula-03:rt:d": "The femoral head"
        },
        "feedback": {
          "correct": "Yes: the femoral head is the round part that fits into the acetabulum.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m24:aula-04": {
      "hook": "Finish the sentence: each hip bone is made of the ischium, the pubis, and the...",
      "guided": {
        "prompt": "Which part of the hip bone is wide and fan-shaped at the top?",
        "options": {
          "option:rtg-2026:m24:aula-04:rg:a": "The pubis",
          "option:rtg-2026:m24:aula-04:rg:b": "The ischium",
          "option:rtg-2026:m24:aula-04:rg:c": "The ilium",
          "option:rtg-2026:m24:aula-04:rg:d": "The sacrum"
        },
        "feedback": {
          "correct": "Yes: the ilium is the wide, fan-shaped upper part of the hip bone.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "On a model, Duda turns the pelvis and points to the lower posterior part that supports the body when sitting. Which part is it?",
        "options": {
          "option:rtg-2026:m24:aula-04:rt:a": "The ischium",
          "option:rtg-2026:m24:aula-04:rt:b": "The pubis",
          "option:rtg-2026:m24:aula-04:rt:c": "The ilium",
          "option:rtg-2026:m24:aula-04:rt:d": "The sacrum"
        },
        "feedback": {
          "correct": "Yes: the ischium is the lower posterior part that bears weight when sitting.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m24:aula-05": {
      "hook": "Finish the sentence: the front block of a vertebra that bears weight is the...",
      "guided": {
        "prompt": "Which part of a vertebra sits in front and bears weight?",
        "options": {
          "option:rtg-2026:m24:aula-05:rg:a": "The spinous process",
          "option:rtg-2026:m24:aula-05:rg:b": "The vertebral foramen",
          "option:rtg-2026:m24:aula-05:rg:c": "The transverse process",
          "option:rtg-2026:m24:aula-05:rg:d": "The vertebral body"
        },
        "feedback": {
          "correct": "Yes: the vertebral body sits in front and bears weight.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "At the bench, Duda holds up a vertebra with a massive body, no rib facets, and no transverse foramen. Which region is it most likely from?",
        "options": {
          "option:rtg-2026:m24:aula-05:rt:a": "Cervical",
          "option:rtg-2026:m24:aula-05:rt:b": "Lumbar",
          "option:rtg-2026:m24:aula-05:rt:c": "Thoracic",
          "option:rtg-2026:m24:aula-05:rt:d": "Coccyx"
        },
        "feedback": {
          "correct": "Yes: a massive body with no rib facets or transverse foramen points to a lumbar vertebra.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m24:aula-06": {
      "hook": "Finish the sentence: when a patient has severe pain, I pause, describe what I see, and...",
      "guided": {
        "prompt": "After you pause and describe what you see for a patient in severe pain, what do you do next?",
        "options": {
          "option:rtg-2026:m24:aula-06:rg:a": "Ask the team for support",
          "option:rtg-2026:m24:aula-06:rg:b": "Move the limb slowly",
          "option:rtg-2026:m24:aula-06:rg:c": "Choose an adaptation alone",
          "option:rtg-2026:m24:aula-06:rg:d": "Dismiss the patient without images"
        },
        "feedback": {
          "correct": "Yes: after pausing and describing what you observe, you ask for support and let the team decide.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Ms. Marta, a simulated patient, has an ankle order. Which bones does that region bring together?",
        "options": {
          "option:rtg-2026:m24:aula-06:rt:a": "The patella and intercondylar eminence",
          "option:rtg-2026:m24:aula-06:rt:b": "The sacrum and both hip bones",
          "option:rtg-2026:m24:aula-06:rt:c": "The talus, tibia, and fibula",
          "option:rtg-2026:m24:aula-06:rt:d": "The metatarsals and phalanges"
        },
        "feedback": {
          "correct": "Yes: the ankle brings together the talus and the distal ends of the tibia and fibula.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
