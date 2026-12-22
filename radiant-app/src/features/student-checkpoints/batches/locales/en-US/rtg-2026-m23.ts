// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M23_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m23",
  "unitId": "unit:rtg-2026:m23",
  "contentVersion": "rtg-2026-m23-v1",
  "locale": "en-US",
  "materialSha256": "0a3f3d47f85fd9c4f649d07620e80abdb4900080ed35eab9e14ed56b5da89427",
  "presentation": {
    "title": "Critical Image Reading and Reject Analysis",
    "description": "A reading routine on real chest radiographs, object and equipment artifact examples, exposure and collimation benches, and logging causes of rejected images.",
    "unitTitle": "Critical Image Reading and Reject Analysis",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Critical Image Reading and Reject Analysis."
    }
  },
  "activities": {
    "activity:rtg-2026:m23:aula-01": {
      "step:rtg-2026:m23:aula-01:abertura": {
        "kind": "presentation",
        "title": "A Reading Routine",
        "body": "Today you will follow the technical review order on a chest radiograph and know where to look at each step.",
        "dialogue": {
          "setting": "Teaching lab reading room",
          "lines": [
            {
              "text": "Today's chest radiograph is a real image with no visible patient name or ID number. It is here to train your eye."
            },
            {
              "text": "I usually jump straight to the lungs because they catch my eye first. Is that a problem?"
            },
            {
              "text": "It makes it easy to miss everything outside the lungs. That is why we always review in the same order."
            },
            {
              "text": "Remember the checklist order from the last unit? Today it becomes a path for your eyes across the radiograph."
            }
          ]
        }
      },
      "step:rtg-2026:m23:aula-01:conceito": {
        "kind": "presentation",
        "title": "Five steps, always in the same order",
        "body": "In the previous unit, you checked criteria in a fixed order. Now that order guides your eye across the radiograph: 1) identification and anatomical side marker in the corners; 2) coverage: when a bright border appears, it shows where the beam stopped, and the ordered region must fit inside; 3) positioning and alignment; 4) sharpness, graininess, and artifacts, marks not belonging to the body, checked across the entire image; 5) exposure index, found in the system outside the image. This lesson uses a real radiograph; upcoming lessons show equipment artifacts in diagrams.",
        "keyPoints": [
          "The order is fixed: do not jump straight to the lungs.",
          "When a bright margin appears, it shows the beam border.",
          "Reviewing technical quality is not diagnosing."
        ]
      },
      "interaction:rtg-2026:m23:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous unit, what did you do when a technical criterion failed on a practice image?",
        "help": "Think back to what came right after spotting a criterion that did not pass.",
        "feedback": {
          "correct": "Exactly: you name the criterion that failed, describe what you see, and bring it to supervision.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous unit, what did you do when a technical criterion failed on a practice image?",
        "options": {
          "option:rtg-2026:m23:aula-01:i1:a": {
            "label": "Repeat the image before telling anyone",
            "explanation": "Repeating means a new exposure, and the team decides that after you describe the criterion."
          },
          "option:rtg-2026:m23:aula-01:i1:b": {
            "label": "State what disease the image suggested",
            "explanation": "Interpreting an image is not checking technical quality, and students never diagnose."
          },
          "option:rtg-2026:m23:aula-01:i1:c": {
            "label": "Name the criterion and alert the team",
            "explanation": "Exactly: you name the criterion that failed, describe what you see, and bring it to supervision."
          },
          "option:rtg-2026:m23:aula-01:i1:d": {
            "label": "Edit the exam record on your own",
            "explanation": "Changing records alone is outside a student's role: bring any issue to supervision."
          }
        }
      },
      "interaction:rtg-2026:m23:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label the parts of the chest radiograph by matching each chip to its pin.",
        "help": "Start with what sits in the corners before looking at anatomy. The letters beside the L belong to the marker piece.",
        "feedback": {
          "correct": "That is it: the marker placed for the exam and the anatomy sit in different parts of the radiograph. The letters beside the L are part of the same lead marker. The extra chips do not appear here.",
          "incorrect": "One or more chips are on the wrong pin. Separate the corner marker from the anatomy; some chips have no pin. The strip with the L is the marker: the letters next to it belong to that same lead piece, with no separate ID label."
        },
        "prompt": "Label the parts of the chest radiograph by matching each chip to its pin.",
        "points": {
          "point:rtg-2026:m23:aula-01:i2:1": "strip with a letter and circle in the top right corner",
          "point:rtg-2026:m23:aula-01:i2:2": "dark area between the ribs on the viewer's left",
          "point:rtg-2026:m23:aula-01:i2:3": "bright curve closing the base on the viewer's left"
        },
        "labels": {
          "label:rtg-2026:m23:aula-01:i2:2": "Lung field",
          "label:rtg-2026:m23:aula-01:i2:3": "Diaphragm",
          "label:rtg-2026:m23:aula-01:i2:4": "Identification label",
          "label:rtg-2026:m23:aula-01:i2:1": "Side marker",
          "label:rtg-2026:m23:aula-01:i2:5": "Electrode with wire"
        }
      },
      "interaction:rtg-2026:m23:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each step of the reading routine to where you check it.",
        "help": "For each step, ask: is it inside the image, along its border, or in the system?",
        "feedback": {
          "correct": "Nicely done: each step has its own spot for your eye, and the exposure index lives outside the image.",
          "incorrect": "Review the concept: markers sit in the corners, coverage at the edges, artifacts across the whole area, and the index in the system."
        },
        "prompt": "Match each step of the reading routine to where you check it.",
        "pairs": {
          "pair:rtg-2026:m23:aula-01:i3:1": {
            "left": "Identification and side marker",
            "right": "Exam markings placed in the upper corners"
          },
          "pair:rtg-2026:m23:aula-01:i3:2": {
            "left": "Coverage of the ordered region",
            "right": "Image edges and limits of the ordered anatomy"
          },
          "pair:rtg-2026:m23:aula-01:i3:3": {
            "left": "Sharpness, graininess, and artifacts",
            "right": "The entire area, including outside the lungs"
          },
          "pair:rtg-2026:m23:aula-01:i3:4": {
            "left": "Exposure index",
            "right": "The numeric value in the system, outside the image"
          }
        }
      },
      "interaction:rtg-2026:m23:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Evaluate each statement about reading a radiograph with the routine.",
        "help": "Think about what the technical routine checks and what it leaves out.",
        "feedback": {
          "correct": "You separated technical image review from clinical interpretation.",
          "incorrect": "Reread the concept: the routine checks technical quality, and the bright border shows the beam field, not anatomy."
        },
        "prompt": "Evaluate each statement about reading a radiograph with the routine.",
        "statements": {
          "statement:rtg-2026:m23:aula-01:i4:1": {
            "text": "The review order stays the same on every image, even when it looks good.",
            "explanation": "True: the routine keeps you from relying on first impressions."
          },
          "statement:rtg-2026:m23:aula-01:i4:2": {
            "text": "The bright border along a collimated image is part of the patient's body.",
            "explanation": "False: that bright border is the unexposed area outside the beam, showing the field used."
          },
          "statement:rtg-2026:m23:aula-01:i4:3": {
            "text": "This lesson's radiograph is a real image with no visible patient name or number.",
            "explanation": "True: it is a real radiograph with no patient name or ID shown."
          },
          "statement:rtg-2026:m23:aula-01:i4:4": {
            "text": "Following the reading routine includes stating which disease the image suggests.",
            "explanation": "False: technical review is not diagnosis, and interpretation belongs to authorized clinicians."
          }
        }
      },
      "interaction:rtg-2026:m23:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda opened the radiograph and looked straight at the lungs. Help her get back to the routine.",
        "help": "Think about where the routine begins and who decides what to do about a mark.",
        "feedback": {
          "correct": "You brought the review back to the fixed order and left clinical decisions with the team.",
          "incorrect": "Review: the routine restarts at step one, and any unusual mark is described and brought to the team."
        },
        "prompt": "Duda opened the radiograph and looked straight at the lungs. Help her get back to the routine.",
        "turns": {
          "turn:rtg-2026:m23:aula-01:i5:1": {
            "line": "I jumped straight to the lungs and skipped everything else. Where should I restart?",
            "options": {
              "option:rtg-2026:m23:aula-01:i5:1a": {
                "label": "Start with ID and side marker, then follow the steps to the index.",
                "reply": "Got it, I will go back to the top of the checklist and move step by step."
              },
              "option:rtg-2026:m23:aula-01:i5:1b": {
                "label": "Start with whatever stands out most, since it is easiest to see on screen.",
                "reply": "Okay, I will stick with what catches my eye first and check the rest later."
              },
              "option:rtg-2026:m23:aula-01:i5:1c": {
                "label": "Start with the diaphragm since it shows breathing, and check the rest afterward.",
                "reply": "Understood, I will check breathing first then."
              }
            }
          },
          "turn:rtg-2026:m23:aula-01:i5:2": {
            "line": "And what do I tell Caio if I spot something unusual during the artifact step?",
            "options": {
              "option:rtg-2026:m23:aula-01:i5:2a": {
                "label": "Erase the mark in the software so it does not get in the way.",
                "reply": "Okay, I will erase it so the image looks clean."
              },
              "option:rtg-2026:m23:aula-01:i5:2b": {
                "label": "Tell him what condition the patient probably has from that mark.",
                "reply": "Hmm, I figured Caio wanted to hear that."
              },
              "option:rtg-2026:m23:aula-01:i5:2c": {
                "label": "Describe the mark and its location, then bring it to the team.",
                "reply": "Sounds good, I will describe it clearly and show him."
              }
            }
          }
        }
      },
      "step:rtg-2026:m23:aula-01:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can review a chest radiograph in the fixed checklist order, know where to look at each step, and recognize that a bright border shows the beam field. You describe what you see without diagnosing.",
        "dialogue": {
          "lines": [
            {
              "text": "Reviewing in the same order every time keeps you from skipping steps. Rushing is what makes people miss things."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m23:aula-02": {
      "step:rtg-2026:m23:aula-02:abertura": {
        "kind": "presentation",
        "title": "What Does Not Belong to the Patient",
        "body": "Today you will spot an external artifact on a radiograph and state what belongs in pre-exam preparation.",
        "dialogue": {
          "setting": "Imaging room, radiograph on screen",
          "lines": [
            {
              "text": "There is a bright mark near the top of this radiograph. How can I tell what belongs to the body?"
            },
            {
              "text": "Compare the shape and path of the mark with the anatomical structures you already studied."
            },
            {
              "text": "So the question for every mark is: is this part of the patient, or did it come from outside?"
            }
          ]
        }
      },
      "step:rtg-2026:m23:aula-02:conceito": {
        "kind": "presentation",
        "title": "Marks from outside the body",
        "body": "An artifact is a mark on an image that does not correspond to the patient's body. External objects are among the artifacts cited as causes of repeat exposures. Jewelry, metallic items, and clothing that interfere with the image come off before exposure. A hair braid over the chest can mimic a shadow inside the lung. For a wire attached to the patient, such as an electrode lead, or hair over the field, describe it and alert the team so they decide how to handle it. On the radiograph, state where the mark is and its likely source.",
        "keyPoints": [
          "Artifact: a mark that does not belong to the body.",
          "Jewelry and metal-trimmed clothing come off before exposure.",
          "Wires or hair over the field: describe and alert the team."
        ]
      },
      "interaction:rtg-2026:m23:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous lesson, which step of the routine checks for marks that do not belong to the body?",
        "help": "Think back to where artifacts sit in the five-step sequence.",
        "feedback": {
          "correct": "Yes: step four checks the entire image for anything that does not belong to the body.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous lesson, which step of the routine checks for marks that do not belong to the body?",
        "options": {
          "option:rtg-2026:m23:aula-02:i1:a": {
            "label": "Artifacts, the fourth step",
            "explanation": "Yes: step four checks the entire image for anything that does not belong to the body."
          },
          "option:rtg-2026:m23:aula-02:i1:b": {
            "label": "Coverage, the second step",
            "explanation": "Coverage checks whether the ordered region fits inside the field, not external marks."
          },
          "option:rtg-2026:m23:aula-02:i1:c": {
            "label": "Positioning, the third step",
            "explanation": "Positioning deals with patient alignment, not external objects."
          },
          "option:rtg-2026:m23:aula-02:i1:d": {
            "label": "Exposure index, the final step",
            "explanation": "The exposure index is a system value outside the image, not a mark on it."
          }
        }
      },
      "interaction:rtg-2026:m23:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: Tap the external mark that could have been prevented during exam prep.",
        "help": "Compare the path of the mark with the shape of the bones and heart.",
        "feedback": {
          "correct": "Spot on: the two bright lines meet at the necklace pendant. Removing jewelry before the exam prevents this mark.",
          "incorrect": "The shoulder and heart are part of the body. Look for the bright mark crossing the upper chest and meeting at the center."
        },
        "prompt": "Tap the external mark that could have been prevented during exam prep.",
        "regions": {
          "region:rtg-2026:m23:aula-02:i2:1": "Shoulder region",
          "region:rtg-2026:m23:aula-02:i2:2": "V-shaped mark at upper center",
          "region:rtg-2026:m23:aula-02:i2:3": "Cardiac shadow"
        }
      },
      "interaction:rtg-2026:m23:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each mark by its likely source.",
        "help": "Think about who puts each item on and whether it has a wire.",
        "feedback": {
          "correct": "You separated what the patient wears from medical devices connected by wires or cables.",
          "incorrect": "Ask for each item: is it worn by the patient, or is it connected to them by a wire or cable?"
        },
        "prompt": "Sort each mark by its likely source.",
        "categories": {
          "group:rtg-2026:m23:aula-02:i3:a": "Clothing or jewelry",
          "group:rtg-2026:m23:aula-02:i3:b": "Device attached to patient"
        },
        "items": {
          "item:rtg-2026:m23:aula-02:i3:4": "Electrode with wire",
          "item:rtg-2026:m23:aula-02:i3:5": "Monitor cable",
          "item:rtg-2026:m23:aula-02:i3:3": "Hoop earring",
          "item:rtg-2026:m23:aula-02:i3:2": "Four-hole button",
          "item:rtg-2026:m23:aula-02:i3:6": "Finger sensor with cable",
          "item:rtg-2026:m23:aula-02:i3:1": "Necklace with pendant"
        }
      },
      "interaction:rtg-2026:m23:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Evaluate each statement about objects outside the body.",
        "help": "Think about what falls within a student's role for each object.",
        "feedback": {
          "correct": "You separated describing from deciding and left attached medical wires untouched.",
          "incorrect": "Reread the concept: jewelry and metal clothing come off before exposure, while wires and hair are reported to the team."
        },
        "prompt": "Evaluate each statement about objects outside the body.",
        "statements": {
          "statement:rtg-2026:m23:aula-02:i4:1": {
            "text": "Necklaces, metal buttons, and jewelry can cast shadows over the field.",
            "explanation": "True: jewelry, metal, and clothing that interfere with the image come off before exposure."
          },
          "statement:rtg-2026:m23:aula-02:i4:2": {
            "text": "When spotting an object on an image, the student decides if it hides disease.",
            "explanation": "False: judging what an image hides is interpretation, and the team makes that call."
          },
          "statement:rtg-2026:m23:aula-02:i4:3": {
            "text": "When finding an external object, you describe its location and likely source.",
            "explanation": "True: location and likely source are exactly what you report to the team."
          },
          "statement:rtg-2026:m23:aula-02:i4:4": {
            "text": "The student pulls off any wire attached to the patient before exposing.",
            "explanation": "False: attached wires are part of patient care. Alert the team so they decide how to manage them."
          }
        }
      },
      "interaction:rtg-2026:m23:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Ms. Marta is ready for her exam. Guide the conversation before exposure.",
        "help": "Think about what exam prep requires and what belongs to clinical care.",
        "feedback": {
          "correct": "You asked her to remove jewelry respectfully before exposure and left the monitor wire to the team.",
          "incorrect": "Review: jewelry comes off before exposure with care, and any wire attached to the patient is handled by the team."
        },
        "prompt": "Ms. Marta is ready for her exam. Guide the conversation before exposure.",
        "name": "Ms. Marta",
        "turns": {
          "turn:rtg-2026:m23:aula-02:i5:1": {
            "line": "Can I keep my necklace on? It is a family piece and I never take it off.",
            "options": {
              "option:rtg-2026:m23:aula-02:i5:1a": {
                "label": "You can keep it on; we will just look around its shadow afterward.",
                "reply": "Oh good, that makes me feel much better."
              },
              "option:rtg-2026:m23:aula-02:i5:1b": {
                "label": "Please take it off for the exam; we will keep it in a safe place.",
                "reply": "Oh, okay. Please make sure it stays safe for me."
              },
              "option:rtg-2026:m23:aula-02:i5:1c": {
                "label": "If that necklace stays on, I am stopping the exam and sending you out.",
                "reply": "Goodness, there was no need to speak to me like that."
              }
            }
          },
          "turn:rtg-2026:m23:aula-02:i5:2": {
            "line": "What about this monitor wire on my chest? Should I pull it off?",
            "options": {
              "option:rtg-2026:m23:aula-02:i5:2a": {
                "label": "Go ahead and pull the wire off; it is just one lead and comes off easily.",
                "reply": "Okay, I will pull it off then."
              },
              "option:rtg-2026:m23:aula-02:i5:2b": {
                "label": "I will just tape the wire behind your neck and go ahead with the exam.",
                "reply": "Sure, put it wherever you think works best."
              },
              "option:rtg-2026:m23:aula-02:i5:2c": {
                "label": "Please leave it alone: the team will handle the wire first.",
                "reply": "Sounds good, I will wait for the team."
              }
            }
          }
        }
      },
      "step:rtg-2026:m23:aula-02:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can spot the necklace on a chest radiograph, separate anatomy from external objects, and know when to describe other external marks to the team.",
        "dialogue": {
          "lines": [
            {
              "text": "Describing the mark clearly is already half the work. The team takes it from there."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m23:aula-03": {
      "step:rtg-2026:m23:aula-03:abertura": {
        "kind": "presentation",
        "title": "Equipment Marks",
        "body": "Today you will tell apart a dead pixel line, side bands, and a ghost outline on a diagram, and report each to the team.",
        "dialogue": {
          "setting": "Control room",
          "lines": [
            {
              "text": "There is a straight line running top to bottom across this diagram. Is that from the patient?"
            },
            {
              "text": "Definitely not the patient. That mark comes from the equipment. Still, servicing the detector is not your job."
            },
            {
              "text": "Three equipment marks appear on today's diagram. Which is which, and what do you do about them?"
            }
          ]
        }
      },
      "step:rtg-2026:m23:aula-03:conceito": {
        "kind": "presentation",
        "title": "Lines, bands, and ghost outlines",
        "body": "Some artifacts come from the imaging equipment. A thin straight line running top to bottom, matching no body structure, can come from a defective line of detector pixels: a dead pixel line. A misaligned antiscatter grid blocks part of the beam reaching the detector; on the diagram, this grid cutoff appears as lighter bands along one edge, and the team investigates its cause. A ghost image (residual image) is a faint signal from a prior exposure reappearing later. Describe the mark and location to the team. Calibrating, repairing, or opening the detector belongs to qualified staff and service engineers.",
        "keyPoints": [
          "Thin straight line: may indicate a detector defect.",
          "Ghost image: faint signal from a prior exposure.",
          "Describe and report; never open or recalibrate the detector."
        ]
      },
      "interaction:rtg-2026:m23:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous lesson, what did the student do after spotting an external object on an image?",
        "help": "Remember the rule from the last lesson whenever you spot an unexpected mark.",
        "feedback": {
          "correct": "Yes: describing location and likely source and alerting the team applies to every artifact.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous lesson, what did the student do after spotting an external object on an image?",
        "options": {
          "option:rtg-2026:m23:aula-03:i1:a": {
            "label": "Described its location and alerted the team",
            "explanation": "Yes: describing location and likely source and alerting the team applies to every artifact."
          },
          "option:rtg-2026:m23:aula-03:i1:b": {
            "label": "Erased the object using the software",
            "explanation": "Erasing marks alters the image without documentation, which students never do."
          },
          "option:rtg-2026:m23:aula-03:i1:c": {
            "label": "Stated which disease the mark showed",
            "explanation": "Diagnosing disease is clinical interpretation and outside a student's role."
          },
          "option:rtg-2026:m23:aula-03:i1:d": {
            "label": "Repeated the exposure right away",
            "explanation": "Repeating means a new exposure, and that decision belongs to the team."
          }
        }
      },
      "interaction:rtg-2026:m23:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label the marks on the diagram by matching each chip to its pin.",
        "help": "Start with the mark that cuts straight down the image as a thin streak.",
        "feedback": {
          "correct": "Nicely done: the thin streak, side bands, and faint outline each have their own shape and place.",
          "incorrect": "One or more chips are on the wrong pin. Compare the shapes: a thin straight line, bands along the edge, and a faint outline."
        },
        "prompt": "Label the marks on the diagram by matching each chip to its pin.",
        "points": {
          "point:rtg-2026:m23:aula-03:i2:1": "thin straight streak at the top on the viewer's right",
          "point:rtg-2026:m23:aula-03:i2:2": "bright vertical bands along the viewer's left edge",
          "point:rtg-2026:m23:aula-03:i2:3": "faint hand outline near the bottom right",
          "point:rtg-2026:m23:aula-03:i2:4": "dark area between ribs on the viewer's right"
        },
        "labels": {
          "label:rtg-2026:m23:aula-03:i2:1": "Dead pixel line",
          "label:rtg-2026:m23:aula-03:i2:5": "Side marker",
          "label:rtg-2026:m23:aula-03:i2:2": "Grid cutoff",
          "label:rtg-2026:m23:aula-03:i2:4": "Lung field",
          "label:rtg-2026:m23:aula-03:i2:3": "Ghost image"
        }
      },
      "interaction:rtg-2026:m23:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each mark on the diagram to its likely source.",
        "help": "Ask whether each mark runs straight across, echoes a previous shape, or looks like a wearable item.",
        "feedback": {
          "correct": "Yes: three marks come from equipment or a prior exposure, and one comes from an external object.",
          "incorrect": "Compare each pattern: a straight line points to the detector, a faint outline to a prior exposure, and a chain to an external object."
        },
        "prompt": "Match each mark on the diagram to its likely source.",
        "pairs": {
          "pair:rtg-2026:m23:aula-03:i3:1": {
            "left": "Thin straight line from top to bottom",
            "right": "Detector: defective row or column of pixels"
          },
          "pair:rtg-2026:m23:aula-03:i3:2": {
            "left": "Faint hand outline near the bottom",
            "right": "Prior exposure reappearing on the panel"
          },
          "pair:rtg-2026:m23:aula-03:i3:3": {
            "left": "Bright vertical bands along one side",
            "right": "Grid cutoff, cause to be investigated"
          },
          "pair:rtg-2026:m23:aula-03:i3:4": {
            "left": "Chain with pendant over the neck",
            "right": "External object on the patient"
          }
        }
      },
      "interaction:rtg-2026:m23:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: Select everything a student should do when seeing a thin straight line on the diagram.",
        "help": "Separate what you observe and report from tasks reserved for technical staff.",
        "feedback": {
          "correct": "You described, reported, and logged the mark without touching the detector.",
          "incorrect": "Reread the concept: students describe, alert, and log, but never open, clean, or recalibrate the detector."
        },
        "prompt": "Select everything a student should do when seeing a thin straight line on the diagram.",
        "options": {
          "option:rtg-2026:m23:aula-03:i4:a": {
            "label": "Point out the mark and state where it sits on the image",
            "explanation": "Yes: shape and location are exactly what the team needs to know."
          },
          "option:rtg-2026:m23:aula-03:i4:b": {
            "label": "Open the detector housing to clean the line off",
            "explanation": "Opening or cleaning inside a detector is never a student task: maintenance belongs to qualified staff."
          },
          "option:rtg-2026:m23:aula-03:i4:c": {
            "label": "Alert the team responsible for the equipment",
            "explanation": "Yes: the team calls service support if needed and decides the next step."
          },
          "option:rtg-2026:m23:aula-03:i4:d": {
            "label": "Recalibrate the detector until the line vanishes",
            "explanation": "Detector calibration belongs to technical staff and service engineers, not students."
          },
          "option:rtg-2026:m23:aula-03:i4:e": {
            "label": "Log the artifact according to facility policy",
            "explanation": "Yes: logging tracks recurring marks and helps the team pinpoint the cause."
          }
        }
      },
      "interaction:rtg-2026:m23:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda spotted marks across several images. Help her handle them.",
        "help": "Think about your role when a mark repeats across exposures.",
        "feedback": {
          "correct": "You documented the marks and let the team investigate instead of repeating on a hunch.",
          "incorrect": "Review: recurring marks are described and reported to the team, and a faint outline from a prior exam is noted as a possible ghost image."
        },
        "prompt": "Duda spotted marks across several images. Help her handle them.",
        "turns": {
          "turn:rtg-2026:m23:aula-03:i5:1": {
            "line": "Three images in a row have the same thin line in the exact same spot. Should I repeat until it clears?",
            "options": {
              "option:rtg-2026:m23:aula-03:i5:1a": {
                "label": "Describe all three images and alert the team.",
                "reply": "Okay, I will gather all three and tell the team."
              },
              "option:rtg-2026:m23:aula-03:i5:1b": {
                "label": "Repeat three more times since it might just be random.",
                "reply": "I guess I will repeat, though that makes six exposures."
              },
              "option:rtg-2026:m23:aula-03:i5:1c": {
                "label": "Adjust the mAs until the line becomes less visible.",
                "reply": "Okay, I will bump up the mAs and see what happens."
              }
            }
          },
          "turn:rtg-2026:m23:aula-03:i5:2": {
            "line": "And what about this faint hand outline on the current image? The previous exam was a wrist.",
            "options": {
              "option:rtg-2026:m23:aula-03:i5:2a": {
                "label": "Report it as a hand lesion on the patient based on that outline.",
                "reply": "Hmm, then I guess I should tell the patient about a lesion."
              },
              "option:rtg-2026:m23:aula-03:i5:2b": {
                "label": "Erase the outline in the software and send the image anyway.",
                "reply": "Could work, I will erase it and send it through."
              },
              "option:rtg-2026:m23:aula-03:i5:2c": {
                "label": "Note that it looks like a prior exposure and alert the team.",
                "reply": "Got it, I will log that note and let them know."
              }
            }
          }
        }
      },
      "step:rtg-2026:m23:aula-03:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can distinguish a dead pixel line, side bands from grid cutoff, and a ghost outline on a diagram, describe each clearly, and alert the team without opening, cleaning inside, or recalibrating the detector.",
        "dialogue": {
          "lines": [
            {
              "text": "Describe and report. Taking care of the detector belongs to the service team."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m23:aula-04": {
      "step:rtg-2026:m23:aula-04:abertura": {
        "kind": "presentation",
        "title": "Bright, Dark, or Noisy",
        "body": "Today you will link underexposure and overexposure to what you see on a digital image using the bench.",
        "dialogue": {
          "setting": "Simulated exposure bench",
          "lines": [
            {
              "text": "In digital radiography, processing automatically adjusts brightness. Images can look similar even at very different exposures."
            },
            {
              "text": "Then how can I tell if there was not enough radiation?"
            },
            {
              "text": "First by what your eye catches: graininess. Then by the system's exposure index. Let's try it on the bench."
            },
            {
              "text": "Change only the mAs and watch the image: what changes, and what stays the same?"
            }
          ]
        }
      },
      "step:rtg-2026:m23:aula-04:conceito": {
        "kind": "presentation",
        "title": "Brightness adjusts, graininess remains",
        "body": "In digital imaging, processing adjusts brightness automatically. The amount of radiation reaching the detector drives graininess (quantum noise), not brightness: too little radiation makes the image grainy. With too much radiation, the image can look smooth and sharp, so the system's exposure index is what alerts you. Manufacturers use different indices, and some scales rise with dose while others fall. On this bench, mAs controls graininess and kVp controls contrast. This bench applies only to the simulator: it does not set patient technique, which always follows facility charts and targets.",
        "keyPoints": [
          "Too little radiation: more graininess, while brightness auto-adjusts.",
          "A smooth image does not prove proper exposure.",
          "Exposure index scales vary across manufacturers."
        ]
      },
      "interaction:rtg-2026:m23:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the previous lesson, which mark comes from the equipment rather than the body or an external object?",
        "help": "Look for the mark shaped like neither a wearable object nor a bone.",
        "feedback": {
          "correct": "Yes: a thin straight top-to-bottom line comes from the detector.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the previous lesson, which mark comes from the equipment rather than the body or an external object?",
        "options": {
          "option:rtg-2026:m23:aula-04:i1:a": {
            "label": "Round shadow with four tiny holes",
            "explanation": "A round shadow with holes is a clothing button, an external object."
          },
          "option:rtg-2026:m23:aula-04:i1:b": {
            "label": "Necklace pendant over the field",
            "explanation": "A pendant is jewelry from outside the body."
          },
          "option:rtg-2026:m23:aula-04:i1:c": {
            "label": "Curved rib belonging to the patient",
            "explanation": "A rib is the patient's own bone, not an equipment mark."
          },
          "option:rtg-2026:m23:aula-04:i1:d": {
            "label": "Thin straight line from top to bottom",
            "explanation": "Yes: a thin straight top-to-bottom line comes from the detector."
          }
        }
      },
      "interaction:rtg-2026:m23:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Exposure bench: Lower the mAs to 3 or less and compare the phantom's graininess with your starting point, without changing kVp.",
        "help": "Move slowly and watch the phantom's background: what changes in texture besides brightness?",
        "feedback": {
          "correct": "Yes: with low mAs the image becomes noticeably grainier, while brightness stays steady in this simulator.",
          "incorrect": "Not quite there yet: keep lowering the mAs and compare the phantom's graininess with where you started."
        },
        "prompt": "Lower the mAs to 3 or less and compare the phantom's graininess with your starting point, without changing kVp.",
        "phantomLabel": "Simulated phantom, stylized knee",
        "controls": {
          "mas": {
            "label": "Tube current-time product",
            "unit": "mAs"
          }
        },
        "hints": {
          "tooLow": "Below 3 mAs the graininess grows even stronger: compare it with your starting point.",
          "tooHigh": "Still too much mAs: lower the control and watch graininess appear across the phantom."
        }
      },
      "interaction:rtg-2026:m23:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Evaluate each statement about exposure on a digital image.",
        "help": "Check whether each statement refers to graininess or brightness.",
        "feedback": {
          "correct": "You separated graininess from brightness and avoided trusting a smooth image at face value.",
          "incorrect": "Reread the concept: radiation quantity drives graininess, while display brightness is automatically adjusted."
        },
        "prompt": "Evaluate each statement about exposure on a digital image.",
        "statements": {
          "statement:rtg-2026:m23:aula-04:i3:1": {
            "text": "In digital imaging, radiation reaching the detector sets graininess, not brightness.",
            "explanation": "True: radiation quantity determines noise level, while processing adjusts brightness."
          },
          "statement:rtg-2026:m23:aula-04:i3:2": {
            "text": "A smooth, clean-looking image does not prove exposure hit the facility target.",
            "explanation": "True: overexposure or underexposure cannot be judged reliably by eye alone."
          },
          "statement:rtg-2026:m23:aula-04:i3:3": {
            "text": "Different equipment manufacturers use exposure indices with different scales.",
            "explanation": "True: always read the index for the specific system against your facility's target."
          },
          "statement:rtg-2026:m23:aula-04:i3:4": {
            "text": "Low exposure always makes a digital image look darker, even after processing.",
            "explanation": "False: low exposure increases graininess while processing re-adjusts display brightness."
          }
        }
      },
      "interaction:rtg-2026:m23:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the sentence using words from the bank.",
        "help": "What number appears outside the image, and who builds the imaging system?",
        "feedback": {
          "correct": "Yes: the exposure index reveals what the eye misses, and its scale depends on the manufacturer.",
          "incorrect": "Think about the numeric value the system displays for detector radiation and who sets its scale."
        },
        "prompt": "Complete the sentence using words from the bank.",
        "segments": [
          "The exposure ",
          " alerts you when a smooth image misleads, and its scale varies by ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m23:aula-04:i4:5": "detector",
          "token:rtg-2026:m23:aula-04:i4:1": "index",
          "token:rtg-2026:m23:aula-04:i4:2": "manufacturer",
          "token:rtg-2026:m23:aula-04:i4:3": "protocol",
          "token:rtg-2026:m23:aula-04:i4:4": "radiologist"
        }
      },
      "interaction:rtg-2026:m23:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: Two images from the same simulator: image A is grainy and image B is smooth. Select every statement you can support.",
        "help": "Separate what you can see (graininess) from what you cannot see (proper exposure).",
        "feedback": {
          "correct": "You claimed only what the images support and left the repeat decision with the team.",
          "incorrect": "Review: graininess reflects radiation at the detector, brightness auto-adjusts, and repeating belongs to the team."
        },
        "prompt": "Two images from the same simulator: image A is grainy and image B is smooth. Select every statement you can support.",
        "options": {
          "option:rtg-2026:m23:aula-04:i5:a": {
            "label": "Image A has more noise than image B",
            "explanation": "Yes: the stronger graininess in image A is clearly visible."
          },
          "option:rtg-2026:m23:aula-04:i5:b": {
            "label": "Image B has proper exposure because it is smooth",
            "explanation": "A smooth image does not prove proper exposure: only the system's exposure index checks that."
          },
          "option:rtg-2026:m23:aula-04:i5:c": {
            "label": "Image A's graininess matches less radiation",
            "explanation": "Yes: less radiation reaching the detector increases noise."
          },
          "option:rtg-2026:m23:aula-04:i5:d": {
            "label": "Image A looks darker than image B due to mAs",
            "explanation": "mAs affects graininess, while processing adjusts brightness."
          },
          "option:rtg-2026:m23:aula-04:i5:e": {
            "label": "If image A is rejected, the team decides on a repeat",
            "explanation": "Yes: repeating is a new exposure, so the team makes that decision."
          }
        }
      },
      "step:rtg-2026:m23:aula-04:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You connect low radiation to graininess, recognize that digital systems adjust brightness automatically, and check the exposure index before trusting a smooth-looking image.",
        "dialogue": {
          "lines": [
            {
              "text": "A good-looking image is encouraging, not proof. The exposure index and facility target confirm it."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m23:aula-05": {
      "step:rtg-2026:m23:aula-05:abertura": {
        "kind": "presentation",
        "title": "Clipped or Too Wide",
        "body": "Today you will adjust field width on the bench and recognize when ordered anatomy is clipped on an image.",
        "dialogue": {
          "setting": "Collimation bench and reading room",
          "lines": [
            {
              "text": "When an image has a bright border around it, that border tells a story about the x-ray beam."
            },
            {
              "text": "A bright border? I thought that was an error."
            },
            {
              "text": "That is the area the beam never reached. It lets you see exactly how wide the field was."
            },
            {
              "text": "So what changes on the image if the field is too narrow, or if it is too wide?"
            }
          ]
        }
      },
      "step:rtg-2026:m23:aula-05:conceito": {
        "kind": "presentation",
        "title": "The border tells the field",
        "body": "The bright outer margin is the unexposed area outside the beam: it shows the collimated field used. On a chest radiograph, the ordered region runs from the lung apices at the top down past the lung bases; each lung base meets a bright curved border, the dome of the diaphragm. A field that is too narrow clips ordered anatomy, which cannot be recovered later. A field that is too wide exposes tissue unnecessarily. If electronic cropping removes the margin, you can no longer verify the true beam field. On the bench, the stylized knee and centered rectangle apply only to this simulator.",
        "keyPoints": [
          "Bright margin: shows the beam field actually used.",
          "Chest coverage: from the apices down past the lung bases.",
          "Without a margin, the true beam field cannot be verified."
        ]
      },
      "interaction:rtg-2026:m23:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the reading routine, which step checks whether the ordered region fits completely inside the field?",
        "help": "Think of the step right after identification and side marker.",
        "feedback": {
          "correct": "Yes: coverage confirms that all of the ordered region fits inside the field.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the reading routine, which step checks whether the ordered region fits completely inside the field?",
        "options": {
          "option:rtg-2026:m23:aula-05:i1:a": {
            "label": "Coverage, the second step",
            "explanation": "Yes: coverage confirms that all of the ordered region fits inside the field."
          },
          "option:rtg-2026:m23:aula-05:i1:b": {
            "label": "Positioning, the third step",
            "explanation": "Positioning deals with patient alignment."
          },
          "option:rtg-2026:m23:aula-05:i1:c": {
            "label": "Exposure index, the final step",
            "explanation": "The exposure index is a system value and does not show field boundaries."
          },
          "option:rtg-2026:m23:aula-05:i1:d": {
            "label": "Artifacts, the fourth step",
            "explanation": "Artifacts deal with marks that do not belong to the body."
          }
        }
      },
      "interaction:rtg-2026:m23:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Exposure bench: Narrow the field width until only a small margin remains beside the stylized knee bones, without clipping the patella (the round bone on the right).",
        "help": "Narrow by 1 cm at a time and watch which bone reaches the field edge first.",
        "feedback": {
          "correct": "Yes: at this field width, the stylized knee bones fit cleanly with minimal extra margin in this simulator.",
          "incorrect": "Not quite there yet: narrow gradually and stop when the patella sits close to the field edge without getting clipped."
        },
        "prompt": "Narrow the field width until only a small margin remains beside the stylized knee bones, without clipping the patella (the round bone on the right).",
        "phantomLabel": "Simulated phantom, stylized knee",
        "controls": {
          "fieldWidth": {
            "label": "Field width",
            "unit": "cm"
          }
        },
        "hints": {
          "tooLow": "Too narrow: the patella, the round bone on the right, is leaving the field. Open the width slightly.",
          "tooHigh": "Too much open field remains on both sides of the bones: narrow the width slowly and watch the patella."
        }
      },
      "interaction:rtg-2026:m23:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: Tap the region on the chest radiograph where you verify that the lung base is included in the field.",
        "help": "The lung base sits at the very bottom of the lung, along a bright curved dome.",
        "feedback": {
          "correct": "Yes: the diaphragm forms the lower border of the lung base, showing whether the bottom of the chest was covered.",
          "incorrect": "That region does not show the lung base: look for the curved line closing the bottom of the lung."
        },
        "prompt": "Tap the region on the chest radiograph where you verify that the lung base is included in the field.",
        "regions": {
          "region:rtg-2026:m23:aula-05:i3:1": "Side marker",
          "region:rtg-2026:m23:aula-05:i3:2": "Lung field",
          "region:rtg-2026:m23:aula-05:i3:3": "Spine and mediastinum",
          "region:rtg-2026:m23:aula-05:i3:4": "Diaphragm"
        }
      },
      "interaction:rtg-2026:m23:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each image appearance to what it tells you about the beam field.",
        "help": "Check where the anatomy ends compared to the bright collimation margin.",
        "feedback": {
          "correct": "Yes: the bright margin and anatomy borders reveal how the beam was collimated.",
          "incorrect": "Compare each clue with the margin: it shows the beam field, and electronic cropping erases that evidence."
        },
        "prompt": "Match each image appearance to what it tells you about the beam field.",
        "pairs": {
          "pair:rtg-2026:m23:aula-05:i4:1": {
            "left": "Bright margin all around, full anatomy inside",
            "right": "Properly collimated field with minimal waste"
          },
          "pair:rtg-2026:m23:aula-05:i4:2": {
            "left": "Ordered anatomy stops right at the image edge",
            "right": "Field too narrow: anatomy clipped"
          },
          "pair:rtg-2026:m23:aula-05:i4:3": {
            "left": "Wide open exposure with small anatomy centered",
            "right": "Field too wide, exposing extra tissue"
          },
          "pair:rtg-2026:m23:aula-05:i4:4": {
            "left": "No bright margin: electronic cropping applied",
            "right": "True collimated field cannot be verified"
          }
        }
      },
      "interaction:rtg-2026:m23:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: On a practice hand radiograph, the bright margin disappears on one side and a finger ends at the edge. Evaluate each statement.",
        "help": "Think about who reports coverage and who authorizes a repeat exposure.",
        "feedback": {
          "correct": "You applied margin reading to a new body part and left the repeat decision with the team.",
          "incorrect": "Reread the concept: missing margins warn of clipped anatomy, clipped parts cannot be recovered, and the team decides on repeats."
        },
        "prompt": "On a practice hand radiograph, the bright margin disappears on one side and a finger ends at the edge. Evaluate each statement.",
        "statements": {
          "statement:rtg-2026:m23:aula-05:i5:1": {
            "text": "The part of the finger left outside the beam can be recovered later in processing.",
            "explanation": "False: whatever stayed outside the beam never hit the detector, so no adjustment can bring it back."
          },
          "statement:rtg-2026:m23:aula-05:i5:2": {
            "text": "Without a margin on that side, part of the ordered region may have been clipped.",
            "explanation": "True: anatomy running straight off the edge without a margin suggests a field that was too narrow."
          },
          "statement:rtg-2026:m23:aula-05:i5:3": {
            "text": "You describe where the margin is missing and let the team decide on repeating.",
            "explanation": "True: you report the coverage finding, and the team decides whether a new exposure is needed."
          },
          "statement:rtg-2026:m23:aula-05:i5:4": {
            "text": "Opening the field and repeating right away is the best way to save time.",
            "explanation": "False: repeating without the team means giving a new radiation exposure on your own."
          }
        }
      },
      "step:rtg-2026:m23:aula-05:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can adjust field width on the bench to fit the stylized knee bones, use bright margins to verify the collimated field, and spot when ordered anatomy has been clipped.",
        "dialogue": {
          "lines": [
            {
              "text": "That border is a clue. Without it, you lose the ability to check the real beam field."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m23:aula-06": {
      "step:rtg-2026:m23:aula-06:abertura": {
        "kind": "presentation",
        "title": "Repeat or Not",
        "body": "Today you will log the cause of a rejected image objectively and leave the repeat decision to the team.",
        "dialogue": {
          "setting": "Control room, end of shift",
          "lines": [
            {
              "text": "Three rejected images today. Each one goes into the reject log with its cause."
            },
            {
              "text": "What if I just repeat the shot and delete the first one? That is faster."
            },
            {
              "text": "Faster, sure, and it disappears from the log. Then the department learns nothing."
            },
            {
              "text": "What cause would you log for each image? And who decides whether to repeat?"
            }
          ]
        }
      },
      "step:rtg-2026:m23:aula-06:conceito": {
        "kind": "presentation",
        "title": "Log the cause, not blame",
        "body": "Rejecting an image is about describing what happened, not assigning blame. A reject log helps the department learn: logged causes turn into better routines and training. Name the cause from what you see: external object, positioning or motion, collimation, exposure, or equipment artifact. In a survey of imaging professionals, positioning was the most cited reason for repeats. Repeating means a new radiation exposure, and the team makes that call. Your job is to describe the mark, its location, and the likely cause, then log it per facility policy.",
        "keyPoints": [
          "Name the cause from what is actually visible.",
          "The reject log exists for learning, not blaming.",
          "Repeating is a new exposure: the team decides."
        ]
      },
      "interaction:rtg-2026:m23:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous lesson, what did the bright margin on an image show?",
        "help": "Remember what the bright border tells you about the x-ray beam.",
        "feedback": {
          "correct": "Yes: the unexposed border outlines the beam field.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous lesson, what did the bright margin on an image show?",
        "options": {
          "option:rtg-2026:m23:aula-06:i1:a": {
            "label": "The field the x-ray beam used",
            "explanation": "Yes: the unexposed border outlines the beam field."
          },
          "option:rtg-2026:m23:aula-06:i1:b": {
            "label": "The patient's outer skin",
            "explanation": "The bright border frames the x-ray field, not skin."
          },
          "option:rtg-2026:m23:aula-06:i1:c": {
            "label": "A detector malfunction",
            "explanation": "Detector faults leave lines or spots, not a regular frame."
          },
          "option:rtg-2026:m23:aula-06:i1:d": {
            "label": "The system exposure index",
            "explanation": "The exposure index is a system value, not a border on the image."
          }
        }
      },
      "interaction:rtg-2026:m23:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: You are filling out the reject log for a chest radiograph. Tap the mark that should be logged as an external object.",
        "help": "Ask whether the line follows anatomy or cuts across chest structures.",
        "feedback": {
          "correct": "Yes: the V-shaped mark is a necklace. Log it as an external object over the chest and let the team decide on repeating.",
          "incorrect": "The shoulder and heart are part of the body. Look for the mark crossing the upper chest without following anatomy."
        },
        "prompt": "You are filling out the reject log for a chest radiograph. Tap the mark that should be logged as an external object.",
        "regions": {
          "region:rtg-2026:m23:aula-06:i2:1": "Shoulder region",
          "region:rtg-2026:m23:aula-06:i2:2": "V-shaped mark at upper center",
          "region:rtg-2026:m23:aula-06:i2:3": "Cardiac shadow"
        }
      },
      "interaction:rtg-2026:m23:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Caio asks for the cause of a rejected image. Guide the log entry.",
        "help": "Think about what the reject log needs and who authorizes a repeat.",
        "feedback": {
          "correct": "You logged the cause objectively from what you saw and left the repeat decision with the team.",
          "incorrect": "Review: log causes based on visible facts without blame, and leave repeat decisions to the team."
        },
        "prompt": "Caio asks for the cause of a rejected image. Guide the log entry.",
        "turns": {
          "turn:rtg-2026:m23:aula-06:i3:1": {
            "line": "The image came through with a necklace shadow over the field. How do you log the cause?",
            "options": {
              "option:rtg-2026:m23:aula-06:i3:1a": {
                "label": "External object, a necklace, over the field.",
                "reply": "Okay, that is what I need for the log."
              },
              "option:rtg-2026:m23:aula-06:i3:1b": {
                "label": "Patient refused to cooperate with exam preparation.",
                "reply": "Hmm, that puts blame on someone."
              },
              "option:rtg-2026:m23:aula-06:i3:1c": {
                "label": "Mistake made by a coworker on the last shift.",
                "reply": "Hmm, how would you even know that?"
              }
            }
          },
          "turn:rtg-2026:m23:aula-06:i3:2": {
            "line": "The patient is still here. Should we repeat it now?",
            "options": {
              "option:rtg-2026:m23:aula-06:i3:2a": {
                "label": "Repeat quickly and delete the first image from the log.",
                "reply": "Faster, maybe, but then this image vanishes from the log."
              },
              "option:rtg-2026:m23:aula-06:i3:2b": {
                "label": "Repeat without logging it so the reject rate stays low.",
                "reply": "Hmm, then the reject log misses this entry."
              },
              "option:rtg-2026:m23:aula-06:i3:2c": {
                "label": "Describe the cause and wait for the team's call.",
                "reply": "Agreed, the team makes the call."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m23:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Rapid round: Answer true or false for each statement about rejected images.",
        "help": "Read each statement carefully before choosing.",
        "feedback": {
          "correct": "You stayed sharp under the pace, separating learning from blame and solo decisions.",
          "incorrect": "Review the statements: each one explains why in its feedback."
        },
        "prompt": "Answer true or false for each statement about rejected images.",
        "statements": {
          "statement:rtg-2026:m23:aula-06:i4:1": {
            "text": "The reject log helps the department learn rather than find someone to blame.",
            "explanation": "Logged causes guide workflow adjustments and department training."
          },
          "statement:rtg-2026:m23:aula-06:i4:2": {
            "text": "An image with a necklace over the field gets repeated without asking, since it is simple.",
            "explanation": "Repeating means a new exposure, so the team decides after you describe the cause."
          },
          "statement:rtg-2026:m23:aula-06:i4:3": {
            "text": "A thin straight top-to-bottom line is a reason for a student to open the detector.",
            "explanation": "Students never open the detector: describe the mark and alert the team."
          },
          "statement:rtg-2026:m23:aula-06:i4:4": {
            "text": "Logged reject causes help improve training and imaging room routines.",
            "explanation": "That is why causes go into the log, not to single out individuals."
          },
          "statement:rtg-2026:m23:aula-06:i4:5": {
            "text": "The team decides whether to repeat after hearing the student's description.",
            "explanation": "The student describes the mark, location, and likely cause, and the team decides."
          },
          "statement:rtg-2026:m23:aula-06:i4:6": {
            "text": "A smooth image removes the need to check the system's exposure index.",
            "explanation": "A smooth image never proves proper exposure: always check the exposure index."
          },
          "statement:rtg-2026:m23:aula-06:i4:7": {
            "text": "Deleting a rejected image before repeating keeps the shift log more accurate.",
            "explanation": "Deleted images vanish from the log, hiding recurring issues the department could fix."
          }
        }
      },
      "interaction:rtg-2026:m23:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each rejection cause by how the department addresses it.",
        "help": "Think about who addresses each cause: pre-exam prep or the technical service team.",
        "feedback": {
          "correct": "You separated issues solved by exam prep from issues handled by technical service.",
          "incorrect": "Ask for each cause: does it come from what the patient wears, or from the imaging equipment?"
        },
        "prompt": "Sort each rejection cause by how the department addresses it.",
        "categories": {
          "group:rtg-2026:m23:aula-06:i5:a": "Patient preparation",
          "group:rtg-2026:m23:aula-06:i5:b": "Equipment"
        },
        "items": {
          "item:rtg-2026:m23:aula-06:i5:1": "Neck chain over the field",
          "item:rtg-2026:m23:aula-06:i5:3": "Thin straight line top to bottom",
          "item:rtg-2026:m23:aula-06:i5:4": "Faint outline from a prior exposure",
          "item:rtg-2026:m23:aula-06:i5:2": "Clothing button over the lung"
        }
      },
      "step:rtg-2026:m23:aula-06:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can name the cause of a rejected image from what you see, log it according to facility policy, and leave the repeat decision to the team.",
        "dialogue": {
          "lines": [
            {
              "text": "The reject log is a mirror for the department. It is there to help us improve, never to point fingers."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m23:aula-01:c1": {
      "prompt": "In this lesson's routine, which question guides the coverage step?",
      "options": {
        "option:rtg-2026:m23:aula-01:c1:a": "Is the ordered region fully inside the field?",
        "option:rtg-2026:m23:aula-01:c1:b": "Is the patient aligned without any rotation?",
        "option:rtg-2026:m23:aula-01:c1:c": "Does the image show excessive graininess?",
        "option:rtg-2026:m23:aula-01:c1:d": "Is the system exposure index within range?"
      },
      "feedback": {
        "correct": "Yes: coverage checks whether all of the ordered anatomy fits inside the beam field.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m23:aula-01:c2": {
      "prompt": "Duda scanned the entire radiograph and found no issues, but she never opened the system value. Which step is missing?",
      "options": {
        "option:rtg-2026:m23:aula-01:c2:a": "Identification and side marker",
        "option:rtg-2026:m23:aula-01:c2:b": "Coverage of the ordered region",
        "option:rtg-2026:m23:aula-01:c2:c": "Checking for artifacts",
        "option:rtg-2026:m23:aula-01:c2:d": "The exposure index"
      },
      "feedback": {
        "correct": "Yes: the exposure index is the last step and lives in the system outside the image.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m23:aula-02:c1": {
      "prompt": "On another radiograph, a row of bright links runs down from the top across the shoulder to a lung apex without following any bone. What is the likely source?",
      "options": {
        "option:rtg-2026:m23:aula-02:c1:a": "One of the patient's ribs",
        "option:rtg-2026:m23:aula-02:c1:b": "A hair braid",
        "option:rtg-2026:m23:aula-02:c1:c": "A line of defective detector pixels",
        "option:rtg-2026:m23:aula-02:c1:d": "The bright collimation border"
      },
      "feedback": {
        "correct": "Yes: a row of links coming down from the neck matches a hair braid outside the body.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m23:aula-02:c2": {
      "prompt": "On another radiograph, a round shadow with four tiny holes appears over one lung. What is the likely source?",
      "options": {
        "option:rtg-2026:m23:aula-02:c2:a": "One of the patient's ribs",
        "option:rtg-2026:m23:aula-02:c2:b": "A detector pixel failure",
        "option:rtg-2026:m23:aula-02:c2:c": "A faint outline from a prior exposure",
        "option:rtg-2026:m23:aula-02:c2:d": "A clothing button"
      },
      "feedback": {
        "correct": "Yes: a round disk with four holes matches a clothing button outside the body.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m23:aula-03:c1": {
      "prompt": "During a test, a detector received a very high exposure of an object. On the next few images, that object's shape shows up faintly. What mark is this?",
      "options": {
        "option:rtg-2026:m23:aula-03:c1:a": "Grid cutoff along one side",
        "option:rtg-2026:m23:aula-03:c1:b": "A line of defective detector pixels",
        "option:rtg-2026:m23:aula-03:c1:c": "A ghost image from the prior exposure",
        "option:rtg-2026:m23:aula-03:c1:d": "An external object resting on the patient"
      },
      "feedback": {
        "correct": "Yes: residual signal from the previous exposure reappears faintly on later images.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m23:aula-03:c2": {
      "prompt": "A thin straight line repeats across images from the same detector. Who addresses the cause?",
      "options": {
        "option:rtg-2026:m23:aula-03:c2:a": "Qualified staff, through calibration or service",
        "option:rtg-2026:m23:aula-03:c2:b": "The student, by opening the detector panel",
        "option:rtg-2026:m23:aula-03:c2:c": "The patient, by changing position next time",
        "option:rtg-2026:m23:aula-03:c2:d": "The student, by repeating until it disappears"
      },
      "feedback": {
        "correct": "Yes: detector calibration and service calls belong to the responsible technical team.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m23:aula-04:c1": {
      "prompt": "A practice image looks smooth and clean. Which check is still missing?",
      "options": {
        "option:rtg-2026:m23:aula-04:c1:a": "None, because a smooth image proves proper exposure",
        "option:rtg-2026:m23:aula-04:c1:b": "Turn up monitor brightness until graininess appears",
        "option:rtg-2026:m23:aula-04:c1:c": "Repeat the exposure so you can compare both images",
        "option:rtg-2026:m23:aula-04:c1:d": "Check the system's exposure index value"
      },
      "feedback": {
        "correct": "Yes: the exposure index reveals exposure levels that the eye cannot judge.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m23:aula-04:c2": {
      "prompt": "On one manufacturer's system, the exposure index goes up as dose rises. Does every system work that way?",
      "options": {
        "option:rtg-2026:m23:aula-04:c2:a": "Yes, every exposure index rises with dose",
        "option:rtg-2026:m23:aula-04:c2:b": "No: the scale direction varies by vendor",
        "option:rtg-2026:m23:aula-04:c2:c": "Yes, because all vendors share one single index",
        "option:rtg-2026:m23:aula-04:c2:d": "No, because the index measures screen brightness"
      },
      "feedback": {
        "correct": "Yes: some vendor scales rise with dose while others drop.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m23:aula-05:c1": {
      "prompt": "Why does a bright collimation margin help when reviewing an image?",
      "options": {
        "option:rtg-2026:m23:aula-05:c1:a": "It shows the actual field the x-ray beam covered",
        "option:rtg-2026:m23:aula-05:c1:b": "It outlines the patient's outer skin layer",
        "option:rtg-2026:m23:aula-05:c1:c": "It indicates the total physical detector size",
        "option:rtg-2026:m23:aula-05:c1:d": "It points out a detector defect along the edges"
      },
      "feedback": {
        "correct": "Yes: the unexposed border outlines the exact beam field used.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m23:aula-05:c2": {
      "prompt": "On the bench, the field was too narrow and the patella (the round bone) fell outside the image. What does that mean?",
      "options": {
        "option:rtg-2026:m23:aula-05:c2:a": "The region was well protected, making a better image",
        "option:rtg-2026:m23:aula-05:c2:b": "Phantom brightness increased because of the clipping",
        "option:rtg-2026:m23:aula-05:c2:c": "The detector has a line of dead unresponsive pixels",
        "option:rtg-2026:m23:aula-05:c2:d": "Part of the ordered region is missing from the image"
      },
      "feedback": {
        "correct": "Yes: anatomy outside the field does not appear and cannot be recovered.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m23:aula-06:c1": {
      "prompt": "A rejected image shows lighter bands along one edge. Which log entry describes what is seen without blaming anyone?",
      "options": {
        "option:rtg-2026:m23:aula-06:c1:a": "Student positioned the grid poorly",
        "option:rtg-2026:m23:aula-06:c1:b": "Patient moved during the exposure",
        "option:rtg-2026:m23:aula-06:c1:c": "Lighter bands on one edge, to investigate",
        "option:rtg-2026:m23:aula-06:c1:d": "External object placed over the field"
      },
      "feedback": {
        "correct": "Yes: the entry states what is visible and leaves root-cause investigation to the team.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m23:aula-06:c2": {
      "prompt": "Duda described the mark and likely cause on a rejected image. Who decides whether to repeat?",
      "options": {
        "option:rtg-2026:m23:aula-06:c2:a": "Duda herself, if the mark looks large",
        "option:rtg-2026:m23:aula-06:c2:b": "The patient, if they ask for a clearer shot",
        "option:rtg-2026:m23:aula-06:c2:c": "The team, using her description",
        "option:rtg-2026:m23:aula-06:c2:d": "The system, which auto-repeats rejected shots"
      },
      "feedback": {
        "correct": "Yes: the student describes what is seen, and the team decides.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m23:aula-01": {
      "hook": "Finish the sentence: the first step of the reading routine checks the markings for...",
      "guided": {
        "prompt": "Which step opens an image review in this routine?",
        "options": {
          "option:rtg-2026:m23:aula-01:rg:a": "System exposure index value",
          "option:rtg-2026:m23:aula-01:rg:b": "Identification and side marker",
          "option:rtg-2026:m23:aula-01:rg:c": "External artifacts on the image",
          "option:rtg-2026:m23:aula-01:rg:d": "Patient positioning and alignment"
        },
        "feedback": {
          "correct": "Yes: image identification and side markers come before any anatomy.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "During a practice shift, a knee diagram comes up instead of a chest radiograph. Does this lesson's routine still apply?",
        "options": {
          "option:rtg-2026:m23:aula-01:rt:a": "No, this routine is only for chest exams",
          "option:rtg-2026:m23:aula-01:rt:b": "Only the artifact checking step",
          "option:rtg-2026:m23:aula-01:rt:c": "Only if the knee image looks poor",
          "option:rtg-2026:m23:aula-01:rt:d": "Yes, in the exact same order"
        },
        "feedback": {
          "correct": "Yes: the same order works for any body part, changing only the ordered anatomy.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m23:aula-02": {
      "hook": "Finish the sentence: a necklace over the field is an object from outside the...",
      "guided": {
        "prompt": "A necklace shows up in the field of a radiograph. What kind of artifact is it?",
        "options": {
          "option:rtg-2026:m23:aula-02:rg:a": "A detector failure mark",
          "option:rtg-2026:m23:aula-02:rg:b": "An anatomical body structure",
          "option:rtg-2026:m23:aula-02:rg:c": "An external object on the patient",
          "option:rtg-2026:m23:aula-02:rg:d": "Grid cutoff along the side"
        },
        "feedback": {
          "correct": "Yes: the necklace is jewelry from outside the body.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "On another radiograph, a small disk with a long wire appears over the left side of the patient's chest. What do you tell the team?",
        "options": {
          "option:rtg-2026:m23:aula-02:rt:a": "There is an electrode with a wire over the patient's left chest",
          "option:rtg-2026:m23:aula-02:rt:b": "That wire is for the heart and is part of today's x-ray exam",
          "option:rtg-2026:m23:aula-02:rt:c": "I pulled the electrode off, so we are clear to expose now",
          "option:rtg-2026:m23:aula-02:rt:d": "It does not matter because the wire is very thin"
        },
        "feedback": {
          "correct": "Yes: you report location and likely source without deciding the next step.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m23:aula-03": {
      "hook": "Finish the sentence: the thin straight line from top to bottom on the diagram comes from the...",
      "guided": {
        "prompt": "Where does the thin straight line crossing the diagram come from?",
        "options": {
          "option:rtg-2026:m23:aula-03:rg:a": "One of the patient's ribs",
          "option:rtg-2026:m23:aula-03:rg:b": "The detector, not the body",
          "option:rtg-2026:m23:aula-03:rg:c": "A necklace over the field",
          "option:rtg-2026:m23:aula-03:rg:d": "The patient's breathing motion"
        },
        "feedback": {
          "correct": "Yes: that straight line matches no anatomical structure in the patient.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Bright bands appear along only one edge of the diagram. What do you do?",
        "options": {
          "option:rtg-2026:m23:aula-03:rt:a": "State that the cause was patient movement",
          "option:rtg-2026:m23:aula-03:rt:b": "Open the detector to see if the grid shifted",
          "option:rtg-2026:m23:aula-03:rt:c": "Crop the affected edge off and send the image",
          "option:rtg-2026:m23:aula-03:rt:d": "Describe the location and alert the team"
        },
        "feedback": {
          "correct": "Yes: you describe what you see, and the team investigates the cause.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m23:aula-04": {
      "hook": "Finish the sentence: with too little radiation at the detector, a digital image becomes more...",
      "guided": {
        "prompt": "With too little radiation reaching the detector, what do you notice first on a digital image?",
        "options": {
          "option:rtg-2026:m23:aula-04:rg:a": "More graininess",
          "option:rtg-2026:m23:aula-04:rg:b": "Lower brightness every time",
          "option:rtg-2026:m23:aula-04:rg:c": "Higher contrast between bone and soft tissue",
          "option:rtg-2026:m23:aula-04:rg:d": "A thin straight line top to bottom"
        },
        "feedback": {
          "correct": "Yes: less radiation at the detector increases noise while brightness adjusts.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A classmate says a bright image means high exposure. How do you respond?",
        "options": {
          "option:rtg-2026:m23:aula-04:rt:a": "I agree, higher brightness means higher exposure",
          "option:rtg-2026:m23:aula-04:rt:b": "I agree, so I can lower the kVp right away",
          "option:rtg-2026:m23:aula-04:rt:c": "Brightness auto-adjusts; check the exposure index",
          "option:rtg-2026:m23:aula-04:rt:d": "I disagree, a bright image always has more noise"
        },
        "feedback": {
          "correct": "Yes: brightness is adjusted by processing, so the exposure index is your reference.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m23:aula-05": {
      "hook": "Finish the sentence: a field that is too narrow leaves part of the ordered region...",
      "guided": {
        "prompt": "What is the risk of collimating a field too tightly?",
        "options": {
          "option:rtg-2026:m23:aula-05:rg:a": "Adding more graininess across the entire image",
          "option:rtg-2026:m23:aula-05:rg:b": "Cutting off part of the ordered anatomy",
          "option:rtg-2026:m23:aula-05:rg:c": "Removing the scale from the exposure index",
          "option:rtg-2026:m23:aula-05:rg:d": "Making the side marker disappear automatically"
        },
        "feedback": {
          "correct": "Yes: anatomy left outside the beam cannot be recovered later.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "An image was electronically cropped on screen so the bright border disappeared. What can you no longer do?",
        "options": {
          "option:rtg-2026:m23:aula-05:rt:a": "See graininess on the cropped image",
          "option:rtg-2026:m23:aula-05:rt:b": "Check the anatomical side marker",
          "option:rtg-2026:m23:aula-05:rt:c": "Verify the true beam field used",
          "option:rtg-2026:m23:aula-05:rt:d": "Read the exposure index in the system"
        },
        "feedback": {
          "correct": "Yes: without the bright border, the real collimated field is no longer visible.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m23:aula-06": {
      "hook": "Finish the sentence: reject analysis exists so the department can...",
      "guided": {
        "prompt": "What is the purpose of a rejected-image log?",
        "options": {
          "option:rtg-2026:m23:aula-06:rg:a": "Help the department learn from causes",
          "option:rtg-2026:m23:aula-06:rg:b": "Single out who made the most mistakes",
          "option:rtg-2026:m23:aula-06:rg:c": "Let students decide when to repeat",
          "option:rtg-2026:m23:aula-06:rg:d": "Archive poor images for storage only"
        },
        "feedback": {
          "correct": "Yes: logged causes guide improvements in routines and training.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A thin straight line shows up on consecutive images from the same detector. How should you log it?",
        "options": {
          "option:rtg-2026:m23:aula-06:rt:a": "Patient moved during every exposure",
          "option:rtg-2026:m23:aula-06:rt:b": "External object on the patient over the field",
          "option:rtg-2026:m23:aula-06:rt:c": "Student mistake when triggering exposure",
          "option:rtg-2026:m23:aula-06:rt:d": "Equipment artifact, reported to the team"
        },
        "feedback": {
          "correct": "Yes: the mark comes from the detector, and the team handles equipment issues.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
