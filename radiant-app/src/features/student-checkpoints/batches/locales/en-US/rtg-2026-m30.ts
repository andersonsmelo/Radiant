// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M30_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m30",
  "unitId": "unit:rtg-2026:m30",
  "contentVersion": "rtg-2026-m30-v1",
  "locale": "en-US",
  "materialSha256": "ec582c27b33ab5bedba52a601771d8a48e5cbfa57968c228c5f25053f1c1c5d4",
  "presentation": {
    "title": "Bone Densitometry and Body Composition",
    "description": "Explore DXA: dual energy levels, measured regions, repeatable positioning, what spoils measurements, whole-body scans, and serial comparison without interpreting.",
    "unitTitle": "Bone Densitometry and Body Composition",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Bone Densitometry and Body Composition."
    }
  },
  "activities": {
    "activity:rtg-2026:m30:aula-01": {
      "step:rtg-2026:m30:aula-01:abertura": {
        "kind": "presentation",
        "title": "Two Beams, Two Energies",
        "body": "Today you will learn to name the parts of a DXA scanner and explain why the beam uses two energy levels.",
        "dialogue": {
          "setting": "Bone densitometry room",
          "lines": [
            {
              "text": "Am I going to lie under that big arm? And why do they say there are two beams?",
              "name": "Ms. Aurora"
            },
            {
              "text": "The arm passes above you, and the other part sits underneath the table. Each one has its own job."
            },
            {
              "text": "What goes where? And why does the scanner need two energy levels?"
            }
          ]
        }
      },
      "step:rtg-2026:m30:aula-01:conceito": {
        "kind": "presentation",
        "title": "Two parts and two energy levels",
        "body": "In central bone densitometry (DXA), the patient lies supine on a padded table. In this diagram, the x-ray source sits beneath the table and the detector sits on an arm above it. The narrow beam has two energy levels: one is absorbed mainly by soft tissue, and the other by bone. Using both measurements, the software separates bone from soft tissue. Radiation dose is low compared with other x-ray exams. The physician interprets the results.",
        "keyPoints": [
          "Source beneath the table; detector on the arm above.",
          "Two energy levels: one is absorbed more by soft tissue, the other by bone.",
          "The software calculates; the physician interprets."
        ]
      },
      "interaction:rtg-2026:m30:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In M12, you learned who interprets bone densitometry results. Who is it?",
        "help": "Separate who produces the measurement from who decides what it means.",
        "feedback": {
          "correct": "That is right: the scanner measures, and the physician interprets the results.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In M12, you learned who interprets bone densitometry results. Who is it?",
        "options": {
          "option:rtg-2026:m30:aula-01:i1:a": {
            "label": "The imaging professional who positioned the patient",
            "explanation": "Positioning and checking technique are your role; interpreting the results is not."
          },
          "option:rtg-2026:m30:aula-01:i1:b": {
            "label": "The patient, by looking at the display screen",
            "explanation": "The screen displays the measurement, but the physician interprets it and answers clinical questions."
          },
          "option:rtg-2026:m30:aula-01:i1:c": {
            "label": "The physician, using what the scanner measured",
            "explanation": "That is right: the scanner measures, and the physician interprets the results."
          },
          "option:rtg-2026:m30:aula-01:i1:d": {
            "label": "The scanner software, completely on its own",
            "explanation": "The software calculates the measurement, but it does not interpret the patient's case."
          }
        }
      },
      "interaction:rtg-2026:m30:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label the parts of the DXA scanner by tapping the tag and the matching point.",
        "help": "Start with the piece beneath the padded surface and work your way to the top.",
        "feedback": {
          "correct": "You got it: the source sits under the table, the patient lies in between, and the detector sits on the arm above.",
          "incorrect": "One or more tags are out of place: follow the path from bottom to top, from the source through the person to the detector."
        },
        "prompt": "Label the parts of the DXA scanner by tapping the tag and the matching point.",
        "points": {
          "point:rtg-2026:m30:aula-01:i2:1": "below, blue block under the padded surface, at the center",
          "point:rtg-2026:m30:aula-01:i2:2": "at the top, the blue block sitting above the body",
          "point:rtg-2026:m30:aula-01:i2:3": "two thin colored lines rising straight upward",
          "point:rtg-2026:m30:aula-01:i2:4": "the figure lying supine, near chest level",
          "point:rtg-2026:m30:aula-01:i2:5": "padded surface supporting the body, right edge"
        },
        "labels": {
          "label:rtg-2026:m30:aula-01:i2:3": "Beam",
          "label:rtg-2026:m30:aula-01:i2:2": "Detector arm",
          "label:rtg-2026:m30:aula-01:i2:6": "Antiscatter grid",
          "label:rtg-2026:m30:aula-01:i2:4": "Patient",
          "label:rtg-2026:m30:aula-01:i2:1": "X-ray source",
          "label:rtg-2026:m30:aula-01:i2:5": "Table"
        }
      },
      "interaction:rtg-2026:m30:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about the beam and parts of the DXA scanner.",
        "help": "Think about how bone and soft tissue each respond to the two energy levels.",
        "feedback": {
          "correct": "You cleanly separated what the scanner does from what belongs to the physician.",
          "incorrect": "Reread the concept: the two energy levels separate bone from soft tissue, and interpretation belongs to the physician."
        },
        "prompt": "Judge each statement about the beam and parts of the DXA scanner.",
        "statements": {
          "statement:rtg-2026:m30:aula-01:i3:1": {
            "text": "In this diagram, the source sits under the table and the detector on the arm above.",
            "explanation": "True: the patient lies between the two parts, and the beam travels from bottom to top."
          },
          "statement:rtg-2026:m30:aula-01:i3:2": {
            "text": "Two energy levels exist to measure the bone twice and average both readings.",
            "explanation": "False: two energy levels separate bone from soft tissue because each absorbs energy differently, not to average repeat readings."
          },
          "statement:rtg-2026:m30:aula-01:i3:3": {
            "text": "One energy level is absorbed mainly by soft tissue and the other by bone.",
            "explanation": "True: that difference in absorption lets the software separate one tissue from the other."
          },
          "statement:rtg-2026:m30:aula-01:i3:4": {
            "text": "With the result on screen, the imaging professional explains what it means to the patient.",
            "explanation": "False: the physician interprets the results; you can explain how the scan works, not what the results mean."
          }
        }
      },
      "interaction:rtg-2026:m30:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: The beam leaves one part, passes through the patient, and reaches another. Tap the part it reaches after passing through the body.",
        "help": "The beam travels upward: after passing through the patient, what sits above them?",
        "feedback": {
          "correct": "Spot on: the beam rises through the patient and reaches the detector at the top of the arm.",
          "incorrect": "That part does not receive the beam: it starts under the table, rises through the person, and reaches what sits above them."
        },
        "prompt": "The beam leaves one part, passes through the patient, and reaches another. Tap the part it reaches after passing through the body.",
        "regions": {
          "region:rtg-2026:m30:aula-01:i4:1": "Part beneath the tabletop",
          "region:rtg-2026:m30:aula-01:i4:2": "Part at the top of the arm",
          "region:rtg-2026:m30:aula-01:i4:3": "Patient's trunk",
          "region:rtg-2026:m30:aula-01:i4:4": "End of the table"
        }
      },
      "interaction:rtg-2026:m30:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Ms. Aurora feels tense about the scanner. Answer without promising what belongs to the team or the physician.",
        "help": "Explain what the scan does without promising what belongs to the physician.",
        "feedback": {
          "correct": "Well handled: you explained what the two energy levels do and left interpretation to the physician.",
          "incorrect": "Review your responses: describe the dose as low compared with other x-ray exams, and leave interpretation to the physician."
        },
        "prompt": "Ms. Aurora feels tense about the scanner. Answer without promising what belongs to the team or the physician.",
        "name": "Ms. Aurora",
        "turns": {
          "turn:rtg-2026:m30:aula-01:i5:1": {
            "line": "Two energy levels... does that mean I will get twice as much radiation?",
            "options": {
              "option:rtg-2026:m30:aula-01:i5:1a": {
                "label": "Yes, it is double, but you will handle it fine because the exam is quick and painless.",
                "reply": "Hmm, so that is quite a lot then? Now I feel worried."
              },
              "option:rtg-2026:m30:aula-01:i5:1b": {
                "label": "They separate bone from soft tissue, and the dose is low compared with other x-rays.",
                "reply": "Oh, so it is just to tell them apart. That makes me feel a bit better."
              },
              "option:rtg-2026:m30:aula-01:i5:1c": {
                "label": "There is no radiation at all in this scanner, so you can relax completely.",
                "reply": "No radiation at all? That seems odd, I thought it used x-rays."
              }
            }
          },
          "turn:rtg-2026:m30:aula-01:i5:2": {
            "line": "And once it finishes, does the machine tell me if my bones are okay?",
            "options": {
              "option:rtg-2026:m30:aula-01:i5:2a": {
                "label": "The scanner measures; the physician interprets the results.",
                "reply": "I see. Then I will wait for the physician to explain them to me."
              },
              "option:rtg-2026:m30:aula-01:i5:2b": {
                "label": "I can look at the screen with you and explain what each of the numbers means.",
                "reply": "Great, then explain them to me as soon as we finish."
              },
              "option:rtg-2026:m30:aula-01:i5:2c": {
                "label": "Yes, the screen shows if everything looks fine if you just wait a moment.",
                "reply": "Okay, then I will wait for the screen to tell me."
              }
            }
          }
        }
      },
      "step:rtg-2026:m30:aula-01:fecho": {
        "kind": "presentation",
        "title": "You know the beam's path",
        "body": "You can now name the source, detector, and table in the diagram and explain why the beam uses two energy levels, while leaving interpretation to the physician.",
        "dialogue": {
          "lines": [
            {
              "text": "When you know where every part sits, you also know where to look when something seems off."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m30:aula-02": {
      "step:rtg-2026:m30:aula-02:abertura": {
        "kind": "presentation",
        "title": "Where Measurements Happen",
        "body": "Today you will learn to locate the measured regions on the lumbar spine and proximal femur.",
        "dialogue": {
          "setting": "Analysis room",
          "lines": [
            {
              "text": "There are boxes drawn over the spine and femur on this image. Does the scanner measure the whole bone?"
            },
            {
              "text": "No, it measures inside specific regions. Each region has its own place and name."
            },
            {
              "text": "Where are those regions, and how do you know which vertebra belongs to each box?"
            }
          ]
        }
      },
      "step:rtg-2026:m30:aula-02:conceito": {
        "kind": "presentation",
        "title": "Measuring inside regions",
        "body": "Measurements are taken inside specific regions of interest. On a frontal lumbar spine scan, vertebrae L1 through L4 are included, with one box per vertebra. Vertebrae are counted from the bottom up, and the iliac crest usually aligns near the L4 to L5 space. On the proximal femur, regions include the femoral neck, the trochanter, and the total hip, which combines the neck, trochanter, and part of the femur. The neck box does not include the trochanter. In this lesson's image, the boxes come from the scanner software; facility protocol sets exact region boundaries.",
        "keyPoints": [
          "Spine: L1 through L4, one box per vertebra.",
          "Femur: femoral neck, trochanter, and total hip.",
          "The femoral neck box does not include the trochanter."
        ]
      },
      "interaction:rtg-2026:m30:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the previous lesson, what does the software do with the beam's two energy levels?",
        "help": "Remember how bone and soft tissue behave differently with each energy level.",
        "feedback": {
          "correct": "That is right: the absorption difference between the two levels separates bone from soft tissue.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the previous lesson, what does the software do with the beam's two energy levels?",
        "options": {
          "option:rtg-2026:m30:aula-02:i1:a": {
            "label": "Measures the bone twice and averages the values",
            "explanation": "The two levels do not repeat the scan: bone and soft tissue absorb each level differently."
          },
          "option:rtg-2026:m30:aula-02:i1:b": {
            "label": "Boosts image contrast for the physician",
            "explanation": "The software is not retouching contrast: it uses the two levels to separate tissues."
          },
          "option:rtg-2026:m30:aula-02:i1:c": {
            "label": "Corrects patient motion during the scan",
            "explanation": "Two energy levels cannot fix motion; that is why the patient must hold still."
          },
          "option:rtg-2026:m30:aula-02:i1:d": {
            "label": "Separates bone from soft tissue in the reading",
            "explanation": "That is right: the absorption difference between the two levels separates bone from soft tissue."
          }
        }
      },
      "interaction:rtg-2026:m30:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label three femur regions in panel A by tapping the tag and the matching point.",
        "help": "In panel A, look first for the long slanted box crossing the neck of the bone.",
        "feedback": {
          "correct": "Nicely done: on the femur you have the neck box, the trochanter region, and the broader outline around the bone, the total hip.",
          "incorrect": "One or more tags are out of place: on the femur, separate the neck box, the trochanter region, and the broader outline enclosing the bone."
        },
        "prompt": "Label three femur regions in panel A by tapping the tag and the matching point.",
        "points": {
          "point:rtg-2026:m30:aula-02:i2:1": "long slanted box crossing the bone, panel A",
          "point:rtg-2026:m30:aula-02:i2:2": "outer bony prominence on the side of the bone, panel A",
          "point:rtg-2026:m30:aula-02:i2:3": "inside the outline along the bone shaft, panel A"
        },
        "labels": {
          "label:rtg-2026:m30:aula-02:i2:4": "Femoral head",
          "label:rtg-2026:m30:aula-02:i2:2": "Greater trochanter",
          "label:rtg-2026:m30:aula-02:i2:1": "Femoral neck",
          "label:rtg-2026:m30:aula-02:i2:3": "Total hip"
        }
      },
      "interaction:rtg-2026:m30:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each region to its description, as shown in this lesson's image.",
        "help": "One of the femur regions combines the others.",
        "feedback": {
          "correct": "You matched each region to what it covers in this image.",
          "incorrect": "Review the concept: the total hip combines the other femur regions, and the neck box leaves out the trochanter."
        },
        "prompt": "Match each region to its description, as shown in this lesson's image.",
        "pairs": {
          "pair:rtg-2026:m30:aula-02:i3:1": {
            "left": "Lumbar spine",
            "right": "Four boxes, one per vertebra, from L1 to L4"
          },
          "pair:rtg-2026:m30:aula-02:i3:2": {
            "left": "Femoral neck",
            "right": "Narrow box that excludes the trochanter"
          },
          "pair:rtg-2026:m30:aula-02:i3:3": {
            "left": "Trochanter",
            "right": "Region over the outer bony bump of the femur"
          },
          "pair:rtg-2026:m30:aula-02:i3:4": {
            "left": "Total hip",
            "right": "Combines neck, trochanter, and part of the femur"
          }
        }
      },
      "interaction:rtg-2026:m30:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: The femoral neck box must never overlap a neighboring femur region that has its own area. Tap that region.",
        "help": "Think of the outer bony prominence right next to the femoral neck.",
        "feedback": {
          "correct": "That is right: the femoral neck box does not include the trochanter, which has its own region.",
          "incorrect": "Not that neighboring region: the vertebra is not on the femur, the neck is the box itself, and the femoral head has no region of its own."
        },
        "prompt": "The femoral neck box must never overlap a neighboring femur region that has its own area. Tap that region.",
        "regions": {
          "region:rtg-2026:m30:aula-02:i4:1": "L1 vertebra",
          "region:rtg-2026:m30:aula-02:i4:2": "Femoral neck",
          "region:rtg-2026:m30:aula-02:i4:3": "Greater trochanter",
          "region:rtg-2026:m30:aula-02:i4:4": "Femoral head"
        }
      },
      "interaction:rtg-2026:m30:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: At the workstation, Duda is sorting region cards. Place each card under the exam it belongs to.",
        "help": "Vertebrae and the iliac crest go together; neck and trochanter belong to the femur.",
        "feedback": {
          "correct": "You sorted the regions for each scan cleanly.",
          "incorrect": "Ask about each card: does it refer to vertebrae and counting them, or to parts of the femur?"
        },
        "prompt": "At the workstation, Duda is sorting region cards. Place each card under the exam it belongs to.",
        "categories": {
          "group:rtg-2026:m30:aula-02:i5:a": "Lumbar spine",
          "group:rtg-2026:m30:aula-02:i5:b": "Proximal femur"
        },
        "items": {
          "item:rtg-2026:m30:aula-02:i5:3": "Landmark: iliac crest near L4 and L5",
          "item:rtg-2026:m30:aula-02:i5:4": "Trochanter region",
          "item:rtg-2026:m30:aula-02:i5:2": "Neck region",
          "item:rtg-2026:m30:aula-02:i5:1": "Four boxes, from L1 through L4"
        }
      },
      "step:rtg-2026:m30:aula-02:fecho": {
        "kind": "presentation",
        "title": "You know where the scanner measures",
        "body": "You can now locate the lumbar spine boxes from L1 through L4 and the proximal femur regions, keeping in mind that facility protocol sets exact boundaries.",
        "dialogue": {
          "lines": [
            {
              "text": "Once you know where measurements happen, it is much easier to spot when something is out of place."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m30:aula-03": {
      "step:rtg-2026:m30:aula-03:abertura": {
        "kind": "presentation",
        "title": "Positioning to Repeat",
        "body": "Today you will learn to order femur positioning steps and explain what each positioning aid does.",
        "dialogue": {
          "setting": "Bone densitometry room",
          "lines": [
            {
              "text": "Isn't having the patient lie on the table enough? Why do we need so many positioning aids?"
            },
            {
              "text": "Every aid has a purpose. And today's position has to be repeatable for the exam a year from now."
            },
            {
              "text": "What does each aid do, and in what order do you position the patient for a femur scan?"
            }
          ]
        }
      },
      "step:rtg-2026:m30:aula-03:conceito": {
        "kind": "presentation",
        "title": "Every aid has a reason",
        "body": "For the lumbar spine, the patient lies supine with hips and knees flexed and legs resting on a padded positioning block, which flattens the lower back. The spine stays straight down the center of the table. For the femur, the foot goes into a positioner that rotates the hip inward so the femoral neck lies parallel to the table. In this diagram, a strap secures the foot. Follow this femur sequence: have the patient lie supine, center the body, place the foot in the positioner, secure it, and ask them to hold still. Accurate measurements require repeatable positioning every time.",
        "keyPoints": [
          "Leg block: flattens the lumbar curve.",
          "Foot positioner: rotates the hip inward.",
          "The same position must repeat on every exam."
        ]
      },
      "interaction:rtg-2026:m30:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous lesson, which vertebra gets the top box on the spine diagram?",
        "help": "Remember where the box numbering starts at the top.",
        "feedback": {
          "correct": "That is right: the topmost box covers L1.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous lesson, which vertebra gets the top box on the spine diagram?",
        "options": {
          "option:rtg-2026:m30:aula-03:i1:a": {
            "label": "L1",
            "explanation": "That is right: the topmost box covers L1."
          },
          "option:rtg-2026:m30:aula-03:i1:b": {
            "label": "L2",
            "explanation": "L2 is the second box down; the top box covers the vertebra above it."
          },
          "option:rtg-2026:m30:aula-03:i1:c": {
            "label": "L3",
            "explanation": "L3 is the third box, in the middle of the measured spine."
          },
          "option:rtg-2026:m30:aula-03:i1:d": {
            "label": "L5",
            "explanation": "L5 has no box in the diagram and sits below the last box."
          }
        }
      },
      "interaction:rtg-2026:m30:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: In the right-hand diagram, tap the foot placed in the taught position for a femur measurement.",
        "help": "Remember what the foot positioner does to the foot and, through it, to the hip.",
        "feedback": {
          "correct": "You got it: that foot is rotated inward and strapped to the positioner, just as the femur scan requires.",
          "incorrect": "That is not the foot positioned for the femur: look for the foot turned inward and secured to the positioner."
        },
        "prompt": "In the right-hand diagram, tap the foot placed in the taught position for a femur measurement.",
        "regions": {
          "region:rtg-2026:m30:aula-03:i2:1": "Straight spine on the table",
          "region:rtg-2026:m30:aula-03:i2:2": "Block under the legs",
          "region:rtg-2026:m30:aula-03:i2:3": "Positioner between the feet",
          "region:rtg-2026:m30:aula-03:i2:4": "Foot on the left of the drawing",
          "region:rtg-2026:m30:aula-03:i2:5": "Foot on the right of the drawing"
        }
      },
      "interaction:rtg-2026:m30:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: In the sequence taught in this lesson, order the steps to position the femur.",
        "help": "Whole body first, then the foot, and holding still last.",
        "feedback": {
          "correct": "You followed the exact sequence, from lying on the table to holding still.",
          "incorrect": "Revisit the order: body on the table first, then foot in the positioner and secured, and finally asking the patient to hold still."
        },
        "prompt": "In the sequence taught in this lesson, order the steps to position the femur.",
        "items": {
          "item:rtg-2026:m30:aula-03:i3:1": "Have the patient lie supine on the table",
          "item:rtg-2026:m30:aula-03:i3:4": "Secure the foot in position",
          "item:rtg-2026:m30:aula-03:i3:3": "Place the foot in the positioner, turned inward",
          "item:rtg-2026:m30:aula-03:i3:2": "Center the body on the table",
          "item:rtg-2026:m30:aula-03:i3:5": "Ask the patient to hold still"
        }
      },
      "interaction:rtg-2026:m30:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each positioning aid or step to what it accomplishes.",
        "help": "Separate what acts on the spine from what acts on the femur.",
        "feedback": {
          "correct": "Every aid is matched to its job.",
          "incorrect": "Review the concept: the leg block addresses the lumbar curve, while the foot positioner controls femur rotation."
        },
        "prompt": "Match each positioning aid or step to what it accomplishes.",
        "pairs": {
          "pair:rtg-2026:m30:aula-03:i4:1": {
            "left": "Block under the legs",
            "right": "Reduces the curve of the lumbar spine"
          },
          "pair:rtg-2026:m30:aula-03:i4:2": {
            "left": "Foot positioner turning the foot",
            "right": "Makes the femoral neck parallel to the table"
          },
          "pair:rtg-2026:m30:aula-03:i4:3": {
            "left": "Spine straight down the center",
            "right": "Prevents a rotated spine on the image"
          },
          "pair:rtg-2026:m30:aula-03:i4:4": {
            "left": "Foot strap in this diagram",
            "right": "Holds the foot in its inward rotation"
          }
        }
      },
      "interaction:rtg-2026:m30:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Ms. Beatriz feels discomfort behind her knees from the block and hesitates. Handle the conversation within your role.",
        "help": "When a patient is uncomfortable, what do you listen for and who makes the adjustment decision?",
        "feedback": {
          "correct": "Well done: you paused, listened, and brought the adjustment decision to the team.",
          "incorrect": "Review your responses: adjusting positioning aids belongs to the team, and the patient's report goes into the record."
        },
        "prompt": "Ms. Beatriz feels discomfort behind her knees from the block and hesitates. Handle the conversation within your role.",
        "name": "Ms. Beatriz",
        "turns": {
          "turn:rtg-2026:m30:aula-03:i5:1": {
            "line": "This block is pressing behind my knees. Can we remove it so I can straighten my legs?",
            "options": {
              "option:rtg-2026:m30:aula-03:i5:1a": {
                "label": "Sure, straightening your legs is more comfortable, and the measurement turns out the same anyway.",
                "reply": "Great, go ahead and take the block out then."
              },
              "option:rtg-2026:m30:aula-03:i5:1b": {
                "label": "Let me pause, hear where it hurts, and call the team to decide.",
                "reply": "Thank you. I do not want to get in the way of the scan."
              },
              "option:rtg-2026:m30:aula-03:i5:1c": {
                "label": "Just bear with it a little longer, the block must stay for the scan to count.",
                "reply": "Okay... I will try to put up with it."
              }
            }
          },
          "turn:rtg-2026:m30:aula-03:i5:2": {
            "line": "The foot strap feels tight too. Can I loosen it myself?",
            "options": {
              "option:rtg-2026:m30:aula-03:i5:2a": {
                "label": "Go ahead and loosen it, you know better than anyone what feels comfortable for your foot.",
                "reply": "Sounds good, I will undo it now."
              },
              "option:rtg-2026:m30:aula-03:i5:2b": {
                "label": "Leave the strap on, it is just one more minute, then you can relax once it finishes.",
                "reply": "Okay, I can hold on a little longer."
              },
              "option:rtg-2026:m30:aula-03:i5:2c": {
                "label": "Please wait: the team decides on adjustments, and I will log your concern.",
                "reply": "Okay, I will wait for the team to arrive."
              }
            }
          }
        }
      },
      "step:rtg-2026:m30:aula-03:fecho": {
        "kind": "presentation",
        "title": "You know why every aid matters",
        "body": "You can now order femur positioning and explain what the block, positioner, and strap do, remembering that the same position must repeat on every exam.",
        "dialogue": {
          "lines": [
            {
              "text": "Positioning is not busywork: it is what lets today's scan speak the same language as next year's."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m30:aula-04": {
      "step:rtg-2026:m30:aula-04:abertura": {
        "kind": "presentation",
        "title": "What Spoils the Measurement",
        "body": "Today you will learn to spot what does not belong on a scan image and know who to alert.",
        "dialogue": {
          "setting": "Analysis room",
          "lines": [
            {
              "text": "The spine scan came out with a very bright white spot over one vertebra. Should I erase it or repeat the scan?"
            },
            {
              "text": "Neither. First look at the entire image and describe what you see."
            },
            {
              "text": "What does not belong on the image? And who do you tell?"
            }
          ]
        }
      },
      "step:rtg-2026:m30:aula-04:conceito": {
        "kind": "presentation",
        "title": "Describe, do not fix it yourself",
        "body": "On a spine scan, check for anything that is not bone or looks out of place. Metal such as a zipper, button, or jewelry can alter the measurement. The spine should be straight, with the spinous processes centered in the image. Each region box must cover its vertebra. Having the patient wear metal-free clothing without jewelry before lying down helps prevent interference. Removing an object, excluding a vertebra, or repeating a scan is the team's decision. Your role is to describe what you see and alert the team.",
        "keyPoints": [
          "Metal, tilted spine, or misplaced box: describe it.",
          "The team decides whether to fix, exclude, or repeat.",
          "Metal-free clothing and no jewelry before lying down."
        ]
      },
      "interaction:rtg-2026:m30:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the previous lesson, which aid rotates the hip inward for a femur scan?",
        "help": "Think of the positioning aid that holds the foot in place.",
        "feedback": {
          "correct": "That is right: the positioner turns the foot and rotates the hip inward.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the previous lesson, which aid rotates the hip inward for a femur scan?",
        "options": {
          "option:rtg-2026:m30:aula-04:i1:a": {
            "label": "The block under the legs",
            "explanation": "The leg block acts on the spine by flattening the lower back."
          },
          "option:rtg-2026:m30:aula-04:i1:b": {
            "label": "The positioner holding the foot",
            "explanation": "That is right: the positioner turns the foot and rotates the hip inward."
          },
          "option:rtg-2026:m30:aula-04:i1:c": {
            "label": "The strap around the waist",
            "explanation": "There is no waist strap in this setup: the strap secures the foot."
          },
          "option:rtg-2026:m30:aula-04:i1:d": {
            "label": "The padded tabletop itself",
            "explanation": "The tabletop only supports the patient and does not rotate the hip."
          }
        }
      },
      "interaction:rtg-2026:m30:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: This lumbar spine image is from a real scan. Tap what can spoil the measurement.",
        "help": "Look for something that is not bone resting over a vertebra.",
        "feedback": {
          "correct": "Spot on: a very bright area over a vertebra is dense material, like metal or the bone cement in this scan, and can alter the measurement. Describe where it is and alert the team.",
          "incorrect": "That section of the spine is aligned and shows only bone: look for something that is not bone sitting over a vertebra."
        },
        "prompt": "This lumbar spine image is from a real scan. Tap what can spoil the measurement.",
        "regions": {
          "region:rtg-2026:m30:aula-04:i2:1": "Very bright spot over a vertebra",
          "region:rtg-2026:m30:aula-04:i2:2": "Top spine box",
          "region:rtg-2026:m30:aula-04:i2:3": "Middle spine box",
          "region:rtg-2026:m30:aula-04:i2:4": "Bottom spine box"
        }
      },
      "interaction:rtg-2026:m30:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: Select all appropriate actions when you spot a very bright area over a vertebra.",
        "help": "Which actions are yours to take, and which decisions belong to the team?",
        "feedback": {
          "correct": "You described, alerted, and documented without making decisions for the team.",
          "incorrect": "Reread the concept: you describe, alert, and document; erasing, excluding, and waiting are outside your role."
        },
        "prompt": "Select all appropriate actions when you spot a very bright area over a vertebra.",
        "options": {
          "option:rtg-2026:m30:aula-04:i3:a": {
            "label": "Erase the spot from the image before showing the team",
            "explanation": "Erasing hides the issue: the team needs to see the image exactly as acquired."
          },
          "option:rtg-2026:m30:aula-04:i3:b": {
            "label": "Describe where the spot is and what it looks like",
            "explanation": "A clear description helps the team understand what appeared on the scan."
          },
          "option:rtg-2026:m30:aula-04:i3:c": {
            "label": "Exclude that vertebra from the calculation on your own",
            "explanation": "Excluding a vertebra is the team's decision, not the student's."
          },
          "option:rtg-2026:m30:aula-04:i3:d": {
            "label": "Alert the team before taking any other action",
            "explanation": "Alerting comes first: the team decides how to handle the image."
          },
          "option:rtg-2026:m30:aula-04:i3:e": {
            "label": "Wait until the end of the shift to mention the spot",
            "explanation": "Waiting leaves the patient and image without a decision: alert them right away."
          },
          "option:rtg-2026:m30:aula-04:i3:f": {
            "label": "Document what you saw and what you reported to the team",
            "explanation": "Documentation records clearly what was noticed and who was notified."
          }
        }
      },
      "interaction:rtg-2026:m30:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each check by when it happens.",
        "help": "Clothing and jewelry are checked ahead of time; the rest shows up on the scan.",
        "feedback": {
          "correct": "You separated what is prevented ahead of time from what shows up afterward.",
          "incorrect": "Ask about each check: can you prevent it while the patient is still getting ready, or does it only show up on the scan?"
        },
        "prompt": "Sort each check by when it happens.",
        "categories": {
          "group:rtg-2026:m30:aula-04:i4:a": "Before lying down",
          "group:rtg-2026:m30:aula-04:i4:b": "On the acquired image"
        },
        "items": {
          "item:rtg-2026:m30:aula-04:i4:5": "See the spine tilted off the center axis",
          "item:rtg-2026:m30:aula-04:i4:3": "Check clothing for metal zippers or buttons",
          "item:rtg-2026:m30:aula-04:i4:1": "Ask to remove jewelry and metallic items",
          "item:rtg-2026:m30:aula-04:i4:2": "Spot a very bright area over a vertebra",
          "item:rtg-2026:m30:aula-04:i4:4": "See a region box shifted off its vertebra"
        }
      },
      "interaction:rtg-2026:m30:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: On Ms. Zelia's femur scan, Duda sees a bright row of zipper teeth next to the bone. Judge each of her statements.",
        "help": "What does the student do, and what stays with the team?",
        "feedback": {
          "correct": "You stayed within your role: describe and alert.",
          "incorrect": "Reread the concept: removing, excluding, or repeating is always the team's decision."
        },
        "prompt": "On Ms. Zelia's femur scan, Duda sees a bright row of zipper teeth next to the bone. Judge each of her statements.",
        "statements": {
          "statement:rtg-2026:m30:aula-04:i5:1": {
            "text": "A row of zipper teeth on the image can interfere with the measurement.",
            "explanation": "True: metal zippers are among the objects that can interfere; the team evaluates the impact."
          },
          "statement:rtg-2026:m30:aula-04:i5:2": {
            "text": "I can exclude that femur region from the calculation on my own.",
            "explanation": "False: excluding a region is the team's decision, not the student's."
          },
          "statement:rtg-2026:m30:aula-04:i5:3": {
            "text": "I describe the row of teeth and alert the team, who decide next steps.",
            "explanation": "True: you describe and alert, and the team decides on any correction."
          },
          "statement:rtg-2026:m30:aula-04:i5:4": {
            "text": "I can repeat the scan right now without telling anyone first.",
            "explanation": "False: repeating means another radiation exposure and requires a team decision after your alert."
          }
        }
      },
      "step:rtg-2026:m30:aula-04:fecho": {
        "kind": "presentation",
        "title": "You spot what does not belong",
        "body": "You can now spot dense material over a vertebra on a scan image, recognize zippers, tilted spines, and misplaced boxes in case scenarios, and know what to do: describe and alert the team.",
        "dialogue": {
          "lines": [
            {
              "text": "A clear description saves the team time and protects the accuracy of the measurement."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m30:aula-05": {
      "step:rtg-2026:m30:aula-05:abertura": {
        "kind": "presentation",
        "title": "Whole-Body Scans and Composition",
        "body": "Today you will learn to name the components and body regions a whole-body DXA scan divides the body into.",
        "dialogue": {
          "setting": "Bone densitometry room",
          "lines": [
            {
              "text": "They told me this time it is a whole-body scan. Are you only looking at my bones?",
              "name": "Mr. Lauro"
            },
            {
              "text": "The scan covers your whole body and separates what it is made of into parts. Each part has a name."
            },
            {
              "text": "What are those parts? And how is the body divided into regions?"
            }
          ]
        }
      },
      "step:rtg-2026:m30:aula-05:conceito": {
        "kind": "presentation",
        "title": "Three components, four regions",
        "body": "A whole-body DXA scan covers the entire body and separates three components: bone, lean mass, and fat. Cut lines divide the body into head, arms, trunk, and legs, and each region receives all three values. In the next activity's image, cut lines also isolate the pelvis inside the trunk. The report lists total lean mass and total fat mass. Arm and leg positioning follows facility protocol.",
        "keyPoints": [
          "Three components: bone, lean mass, and fat.",
          "Regions: head, arms, trunk, and legs."
        ]
      },
      "interaction:rtg-2026:m30:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the previous lesson, what can a metal object over a vertebra do to the measurement?",
        "help": "Recall the list of artifacts and interferences from the previous lesson.",
        "feedback": {
          "correct": "That is right: metal can alter the measurement, so you describe it and alert the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the previous lesson, what can a metal object over a vertebra do to the measurement?",
        "options": {
          "option:rtg-2026:m30:aula-05:i1:a": {
            "label": "Improve the sharpness of the spine image",
            "explanation": "Metal does not improve the image: it causes interference."
          },
          "option:rtg-2026:m30:aula-05:i1:b": {
            "label": "Pull the region box closer to the vertebra",
            "explanation": "Metal does not move the box; it adds dense material to the image."
          },
          "option:rtg-2026:m30:aula-05:i1:c": {
            "label": "Alter the measurement, so you alert the team",
            "explanation": "That is right: metal can alter the measurement, so you describe it and alert the team."
          },
          "option:rtg-2026:m30:aula-05:i1:d": {
            "label": "Nothing, because only bone shows up on the scan",
            "explanation": "Dense objects also show up on the scan and can interfere with the reading."
          }
        }
      },
      "interaction:rtg-2026:m30:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label four body regions on the left panel by tapping the tag and the matching point.",
        "help": "Start at the top of the left panel and follow the cut lines downward.",
        "feedback": {
          "correct": "Nicely done: the cut lines separate the head, trunk, arms, and legs.",
          "incorrect": "One or more tags are out of place: follow the cut lines from the neck line down to the V shape between the lower limbs."
        },
        "prompt": "Label four body regions on the left panel by tapping the tag and the matching point.",
        "points": {
          "point:rtg-2026:m30:aula-05:i2:1": "round shape at the top of the left panel",
          "point:rtg-2026:m30:aula-05:i2:2": "over the ribs beside the spine, left panel",
          "point:rtg-2026:m30:aula-05:i2:3": "long shape left of the chest, left panel",
          "point:rtg-2026:m30:aula-05:i2:4": "long shape at the bottom, below the V, left panel"
        },
        "labels": {
          "label:rtg-2026:m30:aula-05:i2:1": "Head",
          "label:rtg-2026:m30:aula-05:i2:4": "Leg",
          "label:rtg-2026:m30:aula-05:i2:2": "Trunk",
          "label:rtg-2026:m30:aula-05:i2:5": "Neck",
          "label:rtg-2026:m30:aula-05:i2:3": "Arm"
        }
      },
      "interaction:rtg-2026:m30:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Separate what is a body component from what is a body region.",
        "help": "A region is a body area; a component is a type of tissue.",
        "feedback": {
          "correct": "You cleanly separated what the body is made of from where on the body it is measured.",
          "incorrect": "Ask about each card: does it name what tissue the body is made of, or which body area is being measured?"
        },
        "prompt": "Separate what is a body component from what is a body region.",
        "categories": {
          "group:rtg-2026:m30:aula-05:i3:a": "Component",
          "group:rtg-2026:m30:aula-05:i3:b": "Region"
        },
        "items": {
          "item:rtg-2026:m30:aula-05:i3:2": "Legs",
          "item:rtg-2026:m30:aula-05:i3:5": "Bone",
          "item:rtg-2026:m30:aula-05:i3:1": "Lean mass",
          "item:rtg-2026:m30:aula-05:i3:4": "Trunk",
          "item:rtg-2026:m30:aula-05:i3:6": "Head",
          "item:rtg-2026:m30:aula-05:i3:3": "Fat"
        }
      },
      "interaction:rtg-2026:m30:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about the image and whole-body exam.",
        "help": "Do cut lines measure tissues, or do they simply divide the body into regions?",
        "feedback": {
          "correct": "You separated what the image shows from what it does not.",
          "incorrect": "Reread the concept: cut lines divide the body into regions, and the exam covers the entire body."
        },
        "prompt": "Judge each statement about the image and whole-body exam.",
        "statements": {
          "statement:rtg-2026:m30:aula-05:i4:1": {
            "text": "The scan separates the body into bone, lean mass, and fat.",
            "explanation": "True: those are the three components the exam separates."
          },
          "statement:rtg-2026:m30:aula-05:i4:2": {
            "text": "The cut lines show how much of each component the patient has.",
            "explanation": "False: cut lines only divide the body into regions; they do not measure any component."
          },
          "statement:rtg-2026:m30:aula-05:i4:3": {
            "text": "Each region, such as the legs, receives all three values.",
            "explanation": "True: every region is evaluated for bone, lean mass, and fat."
          },
          "statement:rtg-2026:m30:aula-05:i4:4": {
            "text": "A whole-body scan measures only the lumbar spine and hip.",
            "explanation": "False: a whole-body scan covers the entire body, not just spine and femur sites."
          }
        }
      },
      "interaction:rtg-2026:m30:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: How do you respond to Duda's suggestion?",
        "help": "Who sets the standard position for the arms and legs?",
        "feedback": {
          "correct": "That is right: positioning of arms, hands, legs, and feet follows facility protocol.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How do you respond to Duda's suggestion?",
        "context": "Mr. Lauro, a simulated patient, has his arms crossed over his chest, and the table is narrow. Duda wants to leave them crossed so he fits and says arm position makes no difference. The order is for a whole-body scan.",
        "options": {
          "option:rtg-2026:m30:aula-05:i5:a": {
            "label": "Leave his arms crossed since position makes no difference",
            "explanation": "Arm and leg positioning follows facility protocol, so it definitely matters."
          },
          "option:rtg-2026:m30:aula-05:i5:b": {
            "label": "Ask the team what arm position facility protocol requires",
            "explanation": "That is right: positioning of arms, hands, legs, and feet follows facility protocol."
          },
          "option:rtg-2026:m30:aula-05:i5:c": {
            "label": "Have him spread his arms out as far as he possibly can",
            "explanation": "Spreading them out as far as possible is your own guess, not the facility's protocol."
          },
          "option:rtg-2026:m30:aula-05:i5:d": {
            "label": "Switch the whole-body exam to a lumbar spine scan instead",
            "explanation": "Changing the ordered exam is not a student decision, and the order is still whole-body."
          }
        }
      },
      "step:rtg-2026:m30:aula-05:fecho": {
        "kind": "presentation",
        "title": "You separate components from regions",
        "body": "You can now explain that a whole-body scan separates bone, lean mass, and fat across head, arms, trunk, and legs, and that cut lines simply divide the body into regions.",
        "dialogue": {
          "lines": [
            {
              "text": "Next time someone asks what the scan does, you already have the three components and four regions ready."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m30:aula-06": {
      "step:rtg-2026:m30:aula-06:abertura": {
        "kind": "presentation",
        "title": "Comparing with a Prior Exam",
        "body": "Today you will learn to identify what must be repeated so two exams can be compared.",
        "dialogue": {
          "setting": "Department reception desk",
          "lines": [
            {
              "text": "I brought my scan from last year. Will you measure me the exact same way so the physician can compare them?",
              "name": "Mr. Heitor"
            },
            {
              "text": "The physician does the comparing. Our job is to measure in a way that can be compared."
            },
            {
              "text": "What needs to stay the same from one exam to the next?"
            }
          ]
        }
      },
      "step:rtg-2026:m30:aula-06:conceito": {
        "kind": "presentation",
        "title": "Repeat to allow comparison",
        "body": "For a physician to compare two scans, the setup must repeat: same region, same side, same position, and same boxes. In the diagram, the block under the legs and the foot rotated inward in the positioner are positions to replicate. Hip region boxes are copied from one exam to the next. Facility protocol defines which side or region to scan; when unsure, check with the team.",
        "keyPoints": [
          "Same region, same side, same position, same boxes.",
          "Hip boxes: replicated on each follow-up scan.",
          "Side and region: defined by facility protocol."
        ]
      },
      "interaction:rtg-2026:m30:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the positioning lesson, what does the block under the legs do during a spine scan?",
        "help": "Think about what happens to the natural curve of the lower back.",
        "feedback": {
          "correct": "That is right: the block reduces the lumbar curve for a lumbar spine scan.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the positioning lesson, what does the block under the legs do during a spine scan?",
        "options": {
          "option:rtg-2026:m30:aula-06:i1:a": {
            "label": "Flattens the pelvis and lower spine",
            "explanation": "That is right: the block reduces the lumbar curve for a lumbar spine scan."
          },
          "option:rtg-2026:m30:aula-06:i1:b": {
            "label": "Rotates the hip inward for the femur",
            "explanation": "The foot positioner rotates the hip inward during a femur scan."
          },
          "option:rtg-2026:m30:aula-06:i1:c": {
            "label": "Straps the foot so the patient holds still",
            "explanation": "The strap secures the foot in this setup, not the leg block."
          },
          "option:rtg-2026:m30:aula-06:i1:d": {
            "label": "Brings the detector closer to the patient",
            "explanation": "The block only supports the legs; the detector sits on the arm overhead."
          }
        }
      },
      "interaction:rtg-2026:m30:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: The prior scan measured the total hip. Tap the outline marking the region the new scan must measure again.",
        "help": "Which femur region combines the other two?",
        "feedback": {
          "correct": "Spot on: the yellow outline marks the total hip, and the follow-up scan measures that same region again.",
          "incorrect": "That is a different region: the total hip is the outline combining the neck, trochanter, and the area just below."
        },
        "prompt": "The prior scan measured the total hip. Tap the outline marking the region the new scan must measure again.",
        "regions": {
          "region:rtg-2026:m30:aula-06:i2:1": "Outer bony prominence",
          "region:rtg-2026:m30:aula-06:i2:2": "Long slanted box",
          "region:rtg-2026:m30:aula-06:i2:3": "Yellow outline along the bone shaft",
          "region:rtg-2026:m30:aula-06:i2:4": "Top spine box",
          "region:rtg-2026:m30:aula-06:i2:5": "Bottom spine box"
        }
      },
      "interaction:rtg-2026:m30:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about comparing two scans.",
        "help": "Think about what has to stay identical and who determines the side.",
        "feedback": {
          "correct": "You separated what must repeat from what facility protocol defines.",
          "incorrect": "Reread the concept: region, position, and boxes repeat, while facility protocol defines the side."
        },
        "prompt": "Judge each statement about comparing two scans.",
        "statements": {
          "statement:rtg-2026:m30:aula-06:i3:1": {
            "text": "The new exam should measure the same regions as the prior exam.",
            "explanation": "True: without the same region, the two exams are not measuring the same thing."
          },
          "statement:rtg-2026:m30:aula-06:i3:2": {
            "text": "The student chooses which hip side to measure on a follow-up scan.",
            "explanation": "False: facility protocol defines the side and region; questions go to the team."
          },
          "statement:rtg-2026:m30:aula-06:i3:3": {
            "text": "Foot and leg positioning should repeat the prior exam's setup.",
            "explanation": "True: measurement accuracy depends on correct, repeatable positioning every time."
          },
          "statement:rtg-2026:m30:aula-06:i3:4": {
            "text": "Hip region boxes are replicated on the follow-up scan.",
            "explanation": "True: replicating the boxes keeps the same measured area consistent over time."
          }
        }
      },
      "interaction:rtg-2026:m30:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do in response to Duda's suggestion?",
        "help": "Without the prior record, do you guess the position or alert those who decide?",
        "feedback": {
          "correct": "That is right: the prior positioning record is missing, so the team decides how to proceed.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do in response to Duda's suggestion?",
        "context": "Mr. Heitor brought a scan from another facility with no record of how his foot was positioned. Duda suggests positioning him however looks best and noting that it matches the prior scan.",
        "options": {
          "option:rtg-2026:m30:aula-06:i4:a": {
            "label": "Position however looks best and chart that it matches",
            "explanation": "Charting \"matches\" without knowing the prior position records something nobody verified."
          },
          "option:rtg-2026:m30:aula-06:i4:b": {
            "label": "Ask him to recall the position and log what he says",
            "explanation": "A patient's memory does not replace a record: he may not know the exact setup."
          },
          "option:rtg-2026:m30:aula-06:i4:c": {
            "label": "Scan only the spine, which needs no position record",
            "explanation": "Changing the ordered region is not your decision, and spine scans also depend on position."
          },
          "option:rtg-2026:m30:aula-06:i4:d": {
            "label": "Alert the team that the record is missing and follow their plan",
            "explanation": "That is right: the prior positioning record is missing, so the team decides how to proceed."
          }
        }
      },
      "interaction:rtg-2026:m30:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Mr. Heitor wants to know if today's scan will match last year's. Answer within your role.",
        "help": "What does protocol define, and what do you bring to the team?",
        "feedback": {
          "correct": "Well handled: you explained that you follow the record and protocol, and brought the side question to the team.",
          "incorrect": "Review your responses: comparison depends on repeating region and position, and facility protocol defines the side."
        },
        "prompt": "Mr. Heitor wants to know if today's scan will match last year's. Answer within your role.",
        "name": "Mr. Heitor",
        "turns": {
          "turn:rtg-2026:m30:aula-06:i5:1": {
            "line": "The physician will compare both scans, won't they? Will you measure me the same way?",
            "options": {
              "option:rtg-2026:m30:aula-06:i5:1a": {
                "label": "Every exam is a little different, and the software adjusts everything afterward anyway.",
                "reply": "So it does not matter how I am positioned, then?"
              },
              "option:rtg-2026:m30:aula-06:i5:1b": {
                "label": "I check the prior record for how it was done and follow the protocol.",
                "reply": "Great, so there is a record. That gives me confidence."
              },
              "option:rtg-2026:m30:aula-06:i5:1c": {
                "label": "I will put you in whichever position feels most comfortable, and the rest works out.",
                "reply": "Well, comfort matters, but what about comparing the scans?"
              }
            }
          },
          "turn:rtg-2026:m30:aula-06:i5:2": {
            "line": "My left hip hurts less today. Can we scan that one instead of the right?",
            "options": {
              "option:rtg-2026:m30:aula-06:i5:2a": {
                "label": "Yes, whichever side hurts less is always the better one to measure for this scan.",
                "reply": "Then let us scan the left side and be done."
              },
              "option:rtg-2026:m30:aula-06:i5:2b": {
                "label": "If you prefer, we can scan the left side and I will note that it was your choice.",
                "reply": "Okay, put down that I chose the left side."
              },
              "option:rtg-2026:m30:aula-06:i5:2c": {
                "label": "The protocol defines the side. I will let the team know what you told me.",
                "reply": "Okay, then I will wait for the team."
              }
            }
          }
        }
      },
      "step:rtg-2026:m30:aula-06:fecho": {
        "kind": "presentation",
        "title": "You know what to repeat",
        "body": "You can now explain that region, position, and boxes must repeat so two scans remain comparable, and bring protocol decisions to the team.",
        "dialogue": {
          "lines": [
            {
              "text": "Measuring carefully today sets up tomorrow's scan: consistent repetition makes everyone's job easier."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m30:aula-01:c1": {
      "prompt": "In the DXA scanner diagram, where is the x-ray source relative to the supine patient?",
      "options": {
        "option:rtg-2026:m30:aula-01:c1:a": "Above the patient, inside the detector arm",
        "option:rtg-2026:m30:aula-01:c1:b": "Beneath the table, with the detector overhead",
        "option:rtg-2026:m30:aula-01:c1:c": "Beside the table, aligned with the shoulder",
        "option:rtg-2026:m30:aula-01:c1:d": "Behind the table, mounted on the room floor"
      },
      "feedback": {
        "correct": "That is right: the source sits beneath the table and the beam travels upward to the detector.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m30:aula-01:c2": {
      "prompt": "What happens to the two energy levels as they pass through bone and soft tissue?",
      "options": {
        "option:rtg-2026:m30:aula-01:c2:a": "Both tissues absorb the two levels in the exact same way",
        "option:rtg-2026:m30:aula-01:c2:b": "Only bone absorbs them; soft tissue lets everything pass",
        "option:rtg-2026:m30:aula-01:c2:c": "Soft tissue absorbs both levels and bone absorbs neither",
        "option:rtg-2026:m30:aula-01:c2:d": "Bone and soft tissue absorb them in different ways"
      },
      "feedback": {
        "correct": "That is right: this difference in absorption allows the software to separate bone from soft tissue.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m30:aula-02:c1": {
      "prompt": "On the lumbar spine image, which vertebrae each get their own box?",
      "options": {
        "option:rtg-2026:m30:aula-02:c1:a": "L1 through L4",
        "option:rtg-2026:m30:aula-02:c1:b": "L2 through L5",
        "option:rtg-2026:m30:aula-02:c1:c": "Only the first and last lumbar vertebrae",
        "option:rtg-2026:m30:aula-02:c1:d": "Every vertebra from thoracic to the last lumbar"
      },
      "feedback": {
        "correct": "That is right: the four boxes cover vertebrae L1 through L4.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m30:aula-02:c2": {
      "prompt": "To verify a vertebral level, the iliac crest acts as a landmark. Which space does it usually align near?",
      "options": {
        "option:rtg-2026:m30:aula-02:c2:a": "Between L1 and L2",
        "option:rtg-2026:m30:aula-02:c2:b": "Between L2 and L3",
        "option:rtg-2026:m30:aula-02:c2:c": "Between L4 and L5",
        "option:rtg-2026:m30:aula-02:c2:d": "Between L5 and the sacrum"
      },
      "feedback": {
        "correct": "That is right: the iliac crest usually aligns near the space between L4 and L5.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m30:aula-03:c1": {
      "prompt": "Why does the same position need to be repeated on every exam?",
      "options": {
        "option:rtg-2026:m30:aula-03:c1:a": "So the patient gets used to it and relaxes",
        "option:rtg-2026:m30:aula-03:c1:b": "So each future scan takes less time to run",
        "option:rtg-2026:m30:aula-03:c1:c": "Measurement accuracy depends on position every time",
        "option:rtg-2026:m30:aula-03:c1:d": "Because the scanner will not start unless position matches"
      },
      "feedback": {
        "correct": "That is right: without the same position, one scan's measurement will not track with the next.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m30:aula-03:c2": {
      "prompt": "Ms. Beatriz is lying supine with hips and knees flexed and her legs on the padded block. Which measurement is being set up?",
      "options": {
        "option:rtg-2026:m30:aula-03:c2:a": "Lumbar spine",
        "option:rtg-2026:m30:aula-03:c2:b": "Femur, with the hip rotated",
        "option:rtg-2026:m30:aula-03:c2:c": "Whole-body, divided by regions",
        "option:rtg-2026:m30:aula-03:c2:d": "None: the block is only for comfort"
      },
      "feedback": {
        "correct": "That is right: the block under the legs flattens the lower back for a lumbar spine scan.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m30:aula-04:c1": {
      "prompt": "On a lumbar spine DXA image, how should the spinous processes appear?",
      "options": {
        "option:rtg-2026:m30:aula-04:c1:a": "Shifted off to one side along the table",
        "option:rtg-2026:m30:aula-04:c1:b": "Outside the image so only the bodies show",
        "option:rtg-2026:m30:aula-04:c1:c": "In a curve matching the lower back",
        "option:rtg-2026:m30:aula-04:c1:d": "Centered in the image, with a straight spine"
      },
      "feedback": {
        "correct": "That is right: a straight spine with the spinous processes centered in the image.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m30:aula-04:c2": {
      "prompt": "Duda spots a zipper beside the spine and wants to exclude the vertebra from the calculation. What do you tell her?",
      "options": {
        "option:rtg-2026:m30:aula-04:c2:a": "Exclude it so the reading does not come out wrong",
        "option:rtg-2026:m30:aula-04:c2:b": "Describe what you see and alert them: the team decides",
        "option:rtg-2026:m30:aula-04:c2:c": "Repeat the scan now before the patient gets up",
        "option:rtg-2026:m30:aula-04:c2:d": "Leave it alone, a zipper does not affect the reading"
      },
      "feedback": {
        "correct": "That is right: you describe and alert, and the team decides how to handle it.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m30:aula-05:c1": {
      "prompt": "Into how many components does a whole-body DXA scan separate the body, according to the lesson?",
      "options": {
        "option:rtg-2026:m30:aula-05:c1:a": "Two: lean mass and fat, without bone",
        "option:rtg-2026:m30:aula-05:c1:b": "Three: bone, lean mass, and fat",
        "option:rtg-2026:m30:aula-05:c1:c": "Four, one for each body region",
        "option:rtg-2026:m30:aula-05:c1:d": "Just one: total body mass only"
      },
      "feedback": {
        "correct": "That is right: those are the three components separated by the scan.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m30:aula-05:c2": {
      "prompt": "According to the lesson, what does each body region receive on a whole-body scan?",
      "options": {
        "option:rtg-2026:m30:aula-05:c2:a": "Only a bone value, while lean mass and fat are whole-body only",
        "option:rtg-2026:m30:aula-05:c2:b": "One combined mass figure without separating components",
        "option:rtg-2026:m30:aula-05:c2:c": "All three values: bone, lean mass, and fat",
        "option:rtg-2026:m30:aula-05:c2:d": "Values for the trunk only, leaving other regions unmeasured"
      },
      "feedback": {
        "correct": "That is right: each region, such as the legs, receives all three values.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m30:aula-06:c1": {
      "prompt": "For two femur scans to be comparable, what must be repeated?",
      "options": {
        "option:rtg-2026:m30:aula-06:c1:a": "The measured region and the leg and foot position",
        "option:rtg-2026:m30:aula-06:c1:b": "The exact outfit the patient wore on exam day",
        "option:rtg-2026:m30:aula-06:c1:c": "The name of the person who scheduled the appointment",
        "option:rtg-2026:m30:aula-06:c1:d": "The companion who came along to the imaging room"
      },
      "feedback": {
        "correct": "That is right: region and position must repeat so the measurements can be compared.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m30:aula-06:c2": {
      "prompt": "When repeating a femur scan, what happens with the hip region boxes?",
      "options": {
        "option:rtg-2026:m30:aula-06:c2:a": "They are drawn larger just to be safe",
        "option:rtg-2026:m30:aula-06:c2:b": "They are left to whoever positions that day",
        "option:rtg-2026:m30:aula-06:c2:c": "They are swapped out for spine region boxes",
        "option:rtg-2026:m30:aula-06:c2:d": "They are replicated from the prior scan"
      },
      "feedback": {
        "correct": "That is right: replicating the boxes keeps the measured region consistent.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m30:aula-01": {
      "hook": "Complete the sentence: beneath the table sits the x-ray source, and on the arm above sits the ...",
      "guided": {
        "prompt": "Which part sits on the arm above the supine patient?",
        "options": {
          "option:rtg-2026:m30:aula-01:rg:a": "The x-ray source",
          "option:rtg-2026:m30:aula-01:rg:b": "The detector",
          "option:rtg-2026:m30:aula-01:rg:c": "The tabletop",
          "option:rtg-2026:m30:aula-01:rg:d": "The table base"
        },
        "feedback": {
          "correct": "That is right: the detector receives the beam after it passes through the patient.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Caio separates iron filings from sand using a magnet. What does this resemble in how a DXA scanner uses two energy levels?",
        "options": {
          "option:rtg-2026:m30:aula-01:rt:a": "Measuring the same material twice to take an average",
          "option:rtg-2026:m30:aula-01:rt:b": "Making the material lighter so it is easier to measure",
          "option:rtg-2026:m30:aula-01:rt:c": "Using a difference between materials to separate them",
          "option:rtg-2026:m30:aula-01:rt:d": "Hiding the material that gets in the way of measuring"
        },
        "feedback": {
          "correct": "That is right: the magnet separates by magnetic response, and the energy levels separate by absorption difference.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m30:aula-02": {
      "hook": "Complete the sentence: lumbar vertebrae are counted ...",
      "guided": {
        "prompt": "In which direction are lumbar vertebrae counted, according to the lesson?",
        "options": {
          "option:rtg-2026:m30:aula-02:rg:a": "From top to bottom, starting at the skull",
          "option:rtg-2026:m30:aula-02:rg:b": "From the bottom up",
          "option:rtg-2026:m30:aula-02:rg:c": "From the center outward to both ends",
          "option:rtg-2026:m30:aula-02:rg:d": "From left to right across the image"
        },
        "feedback": {
          "correct": "That is right: counting starts at the bottom, where the iliac crest helps locate L4 and L5.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "On an unlabeled spine model, Duda wants to locate L4. Which bony landmark from the lesson does she use?",
        "options": {
          "option:rtg-2026:m30:aula-02:rt:a": "The iliac crest, near L4 and L5",
          "option:rtg-2026:m30:aula-02:rt:b": "The greater trochanter on the femur",
          "option:rtg-2026:m30:aula-02:rt:c": "The femoral head inside the hip socket",
          "option:rtg-2026:m30:aula-02:rt:d": "The femoral neck box, narrow and slanted"
        },
        "feedback": {
          "correct": "That is right: the iliac crest is the landmark for finding L4 and L5.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m30:aula-03": {
      "hook": "Complete the sentence: to flatten the lumbar spine, the legs rest on a ...",
      "guided": {
        "prompt": "Which positioning aid flattens the lumbar spine during a spine scan?",
        "options": {
          "option:rtg-2026:m30:aula-03:rg:a": "The block under the legs",
          "option:rtg-2026:m30:aula-03:rg:b": "The foot positioner that turns the foot",
          "option:rtg-2026:m30:aula-03:rg:c": "The strap across the foot",
          "option:rtg-2026:m30:aula-03:rg:d": "The detector arm overhead"
        },
        "feedback": {
          "correct": "That is right: the block elevates the legs and flattens the pelvis and lower back.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In a photo studio, a photographer places a cushion under a lying model's knees so their lower back lies flat. What in a DXA room does something similar?",
        "options": {
          "option:rtg-2026:m30:aula-03:rt:a": "The foot positioner that rotates the foot",
          "option:rtg-2026:m30:aula-03:rt:b": "The strap that secures the foot",
          "option:rtg-2026:m30:aula-03:rt:c": "The overhead detector arm",
          "option:rtg-2026:m30:aula-03:rt:d": "The block under the legs"
        },
        "feedback": {
          "correct": "That is right: just like the cushion, the block flattens the lower spine.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m30:aula-04": {
      "hook": "Complete the sentence: when I see metal on an image, I describe what I see and ...",
      "guided": {
        "prompt": "What do you do after describing what you saw on the image?",
        "options": {
          "option:rtg-2026:m30:aula-04:rg:a": "Erase the spot and move on with the shift",
          "option:rtg-2026:m30:aula-04:rg:b": "Exclude the vertebra on my own",
          "option:rtg-2026:m30:aula-04:rg:c": "Alert the team",
          "option:rtg-2026:m30:aula-04:rg:d": "Wait until the patient has left"
        },
        "feedback": {
          "correct": "That is right: after describing what you see, alert the team so they can decide.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "On an ID photo, a bright glare covers part of the person's face. Which idea from the lesson does this resemble?",
        "options": {
          "option:rtg-2026:m30:aula-04:rt:a": "A box off its vertebra still measures the target area",
          "option:rtg-2026:m30:aula-04:rt:b": "A bright object over the region interferes with reading it",
          "option:rtg-2026:m30:aula-04:rt:c": "A tilted spine always improves the measurement image",
          "option:rtg-2026:m30:aula-04:rt:d": "Loose, metal-free clothing makes the patient weigh more"
        },
        "feedback": {
          "correct": "That is right: just like glare on a photo, metal over the region can alter the measurement.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m30:aula-05": {
      "hook": "Complete the list: bone, lean mass, and ...",
      "guided": {
        "prompt": "What is the third component separated by a whole-body scan?",
        "options": {
          "option:rtg-2026:m30:aula-05:rg:a": "Cartilage",
          "option:rtg-2026:m30:aula-05:rg:b": "Blood",
          "option:rtg-2026:m30:aula-05:rg:c": "Skin",
          "option:rtg-2026:m30:aula-05:rg:d": "Fat"
        },
        "feedback": {
          "correct": "That is right: bone, lean mass, and fat are the three components.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In a store, inventory is sorted by shelf and, on each shelf, by product type. On a whole-body scan, what matches the shelf?",
        "options": {
          "option:rtg-2026:m30:aula-05:rt:a": "The body region, such as the legs",
          "option:rtg-2026:m30:aula-05:rt:b": "The component, such as body fat",
          "option:rtg-2026:m30:aula-05:rt:c": "The physician's written report",
          "option:rtg-2026:m30:aula-05:rt:d": "Bone, as shown on the left panel"
        },
        "feedback": {
          "correct": "That is right: the shelf is the location, just like a body region.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m30:aula-06": {
      "hook": "Complete the sentence: which hip side to measure is defined by ...",
      "guided": {
        "prompt": "What defines which hip side to measure on a follow-up scan?",
        "options": {
          "option:rtg-2026:m30:aula-06:rg:a": "The student, based on whichever is easier",
          "option:rtg-2026:m30:aula-06:rg:b": "Facility protocol",
          "option:rtg-2026:m30:aula-06:rg:c": "The patient, based on how they feel",
          "option:rtg-2026:m30:aula-06:rg:d": "The software, once the scan finishes"
        },
        "feedback": {
          "correct": "That is right: facility protocol defines the side, and questions go to the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Duda compares a child's height on two dates: barefoot and standing straight the first time, wearing sneakers and slouching the second. What failed, just like in DXA?",
        "options": {
          "option:rtg-2026:m30:aula-06:rt:a": "The child grew too little between dates",
          "option:rtg-2026:m30:aula-06:rt:b": "The tape measure was a different color",
          "option:rtg-2026:m30:aula-06:rt:c": "Position and setup conditions did not repeat",
          "option:rtg-2026:m30:aula-06:rt:d": "The second measurement date was too soon"
        },
        "feedback": {
          "correct": "That is right: without repeating the position, the two measurements cannot be compared.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
