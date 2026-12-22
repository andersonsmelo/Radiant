// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M31_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m31",
  "unitId": "unit:rtg-2026:m31",
  "contentVersion": "rtg-2026-m31-v1",
  "locale": "en-US",
  "materialSha256": "243e79e5ce583e3e608fc64a97e3379937ffa0296179acf059df51d523bed73a",
  "presentation": {
    "title": "Other Fields: Veterinary, Forensic, Research",
    "description": "The same technique for other purposes: animal imaging, images as evidence, human-subject research, and object radiography, and how your role changes.",
    "unitTitle": "Other Fields: Veterinary, Forensic, Research",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Other Fields: Veterinary, Forensic, Research."
    }
  },
  "activities": {
    "activity:rtg-2026:m31:aula-01": {
      "step:rtg-2026:m31:aula-01:abertura": {
        "kind": "presentation",
        "title": "The Patient Who Cannot Cooperate",
        "body": "Today you will learn to explain what changes during an animal exam and who makes each decision.",
        "dialogue": {
          "setting": "Veterinary radiography room",
          "lines": [
            {
              "text": "A dog can't understand \"hold still.\" How does the team get the image without someone holding Thor the whole time?"
            },
            {
              "text": "With positioning aids. And notice: sedating or restraining the animal is the veterinarian's decision, not ours."
            },
            {
              "text": "Today: what keeps Thor in place, and whose job is each part in the room?"
            }
          ]
        }
      },
      "step:rtg-2026:m31:aula-01:conceito": {
        "kind": "presentation",
        "title": "When the patient cannot follow instructions",
        "body": "An animal cannot understand instructions to hold still, and motion blurs the image, a common cause of repeats. That is why the team prefers positioning aids: sandbags over the paws, a foam trough under the trunk, and tape, as directed by the team. They hold the animal in place without keeping a person next to the x-ray beam. When the animal is agitated or in pain, the veterinarian decides on sedation and restraint. Under supervision, the student alerts the team and reassures the pet owner, without ever promising a good outcome.",
        "keyPoints": [
          "Positioning aids instead of hands: the animal stays still without anyone next to the beam.",
          "Sedation and restraint are the veterinarian's decisions.",
          "The student alerts the team and reassures the pet owner without promising results."
        ]
      },
      "interaction:rtg-2026:m31:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In M04, you learned when someone may stay in the room during an exposure. What was the condition?",
        "help": "Think about who is truly needed in the room during an exposure.",
        "feedback": {
          "correct": "Right: only people essential to the exam stay in the room.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In M04, you learned when someone may stay in the room during an exposure. What was the condition?",
        "options": {
          "option:rtg-2026:m31:aula-01:i1:a": {
            "label": "When the person asks and promises to stay still",
            "explanation": "A promise is not enough: staying in the room is only allowed when the person is needed for the exam."
          },
          "option:rtg-2026:m31:aula-01:i1:b": {
            "label": "When no other patients are waiting in the room",
            "explanation": "Other patients are not the rule; the rule is whether the person's presence is essential."
          },
          "option:rtg-2026:m31:aula-01:i1:c": {
            "label": "When the person is essential to the exam",
            "explanation": "Right: only people essential to the exam stay in the room."
          },
          "option:rtg-2026:m31:aula-01:i1:d": {
            "label": "When the person has had the same exam before",
            "explanation": "Having had the exam before does not make someone essential to this exposure."
          }
        }
      },
      "interaction:rtg-2026:m31:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: To keep hands out of the beam, the team placed positioning aids around the dog. Tap the aid supporting its trunk on the side.",
        "help": "Look for what touches the dog's body and is not a person.",
        "feedback": {
          "correct": "Good: the foam trough supports the trunk so no one has to stand next to the beam.",
          "incorrect": "That is not a positioning aid: look for what sits under the dog's trunk in place of a hand."
        },
        "prompt": "To keep hands out of the beam, the team placed positioning aids around the dog. Tap the aid supporting its trunk on the side.",
        "regions": {
          "region:rtg-2026:m31:aula-01:i2:1": "Person without an apron beside the table",
          "region:rtg-2026:m31:aula-01:i2:2": "Hands of the person wearing an apron",
          "region:rtg-2026:m31:aula-01:i2:3": "Foam trough",
          "region:rtg-2026:m31:aula-01:i2:4": "X-ray tube"
        }
      },
      "interaction:rtg-2026:m31:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Ms. Vera is Thor's owner and looks anxious at the imaging room door. Guide the conversation without promising anything that is the team's call.",
        "help": "Who decides how the animal is kept still, and what can a student promise?",
        "feedback": {
          "correct": "Well handled: you reassured the pet owner, left restraint to the veterinarian, and made no promises about results.",
          "incorrect": "Review the conversation: restraint and sedation belong to the veterinarian, and students do not promise outcomes to pet owners."
        },
        "prompt": "Ms. Vera is Thor's owner and looks anxious at the imaging room door. Guide the conversation without promising anything that is the team's call.",
        "name": "Ms. Vera",
        "turns": {
          "turn:rtg-2026:m31:aula-01:i3:1": {
            "line": "Can I stay and hold Thor? He is much calmer with me.",
            "options": {
              "option:rtg-2026:m31:aula-01:i3:1a": {
                "label": "Sure, you can stand beside him the whole time even without an apron.",
                "reply": "Then I will stay close to him, no problem."
              },
              "option:rtg-2026:m31:aula-01:i3:1b": {
                "label": "I understand. The vet decides how he stays still; I will tell the team.",
                "reply": "Okay. Should I wait where they tell me?"
              },
              "option:rtg-2026:m31:aula-01:i3:1c": {
                "label": "No, you will only get in the way in here. Please just wait outside now.",
                "reply": "Oh, I only wanted to help my dog."
              }
            }
          },
          "turn:rtg-2026:m31:aula-01:i3:2": {
            "line": "Can you guarantee the image will turn out well on the first try?",
            "options": {
              "option:rtg-2026:m31:aula-01:i3:2a": {
                "label": "I guarantee it, this unit almost never misses, so do not worry at all.",
                "reply": "What a relief, then I can stop worrying."
              },
              "option:rtg-2026:m31:aula-01:i3:2b": {
                "label": "That is not my job, please go ask someone else at the clinic instead.",
                "reply": "Then who am I supposed to talk to?"
              },
              "option:rtg-2026:m31:aula-01:i3:2c": {
                "label": "I cannot promise results; the team will do its best and guide you.",
                "reply": "Fair enough, I just wanted to know how it works."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m31:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about imaging an animal.",
        "help": "For each statement, ask: whose decision is this?",
        "feedback": {
          "correct": "You cleanly separated what positioning aids do from the roles of the veterinarian and the student.",
          "incorrect": "Reread the concept: positioning aids hold the animal, the veterinarian decides on sedation, and outcomes are never promised."
        },
        "prompt": "Judge each statement about imaging an animal.",
        "statements": {
          "statement:rtg-2026:m31:aula-01:i4:1": {
            "text": "Positioning aids hold the animal still without keeping a person near the beam.",
            "explanation": "True: sandbags and foam troughs maintain position so no one needs to stand near the beam."
          },
          "statement:rtg-2026:m31:aula-01:i4:2": {
            "text": "The student decides whether an agitated animal should receive sedation.",
            "explanation": "False: sedation is the veterinarian's decision; the student alerts the team about the agitation."
          },
          "statement:rtg-2026:m31:aula-01:i4:3": {
            "text": "After a blurry image, the student guarantees the owner the next one will be clear.",
            "explanation": "False: students never promise outcomes; the veterinary team guides the pet owner."
          }
        }
      },
      "interaction:rtg-2026:m31:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: A frightened cat arrives for a radiograph. Select everything that belongs to your role as a student.",
        "help": "What is the veterinarian's decision, and what is supervised help?",
        "feedback": {
          "correct": "You selected what fits the student role and left out clinical decisions and promises.",
          "incorrect": "Check again: a student alerts the team and helps place positioning aids, leaving sedation and promises out."
        },
        "prompt": "A frightened cat arrives for a radiograph. Select everything that belongs to your role as a student.",
        "options": {
          "option:rtg-2026:m31:aula-01:i5:a": {
            "label": "Decide whether she should receive a sedative",
            "explanation": "Sedation is the veterinarian's decision; a student never decides or offers medication."
          },
          "option:rtg-2026:m31:aula-01:i5:b": {
            "label": "Alert the veterinarian that she is agitated",
            "explanation": "Alerting the team is your role so the veterinarian can decide how to handle the cat."
          },
          "option:rtg-2026:m31:aula-01:i5:c": {
            "label": "Promise the owner that the cat will be fine",
            "explanation": "A student does not promise outcomes or clinical status to the pet owner."
          },
          "option:rtg-2026:m31:aula-01:i5:d": {
            "label": "Help place positioning aids as directed",
            "explanation": "Positioning aids keep the cat in place; you help position them under team supervision."
          }
        }
      },
      "step:rtg-2026:m31:aula-01:fecho": {
        "kind": "presentation",
        "title": "You know what changes with an animal",
        "body": "You can now point out positioning aids that replace hands, recognize that sedation and restraint belong to the veterinarian, and speak with pet owners without promising results.",
        "dialogue": {
          "lines": [
            {
              "text": "With an animal, positioning aids come before hands. And the veterinarian makes the call."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m31:aula-02": {
      "step:rtg-2026:m31:aula-02:abertura": {
        "kind": "presentation",
        "title": "Protecting Whoever Holds the Animal",
        "body": "Today you will learn to explain who may stay near an animal during exposure and how that person stays protected.",
        "dialogue": {
          "setting": "Veterinary radiography room",
          "lines": [
            {
              "text": "Thor already has positioning aids, but Ms. Vera wants to stay right next to him. Can she?"
            },
            {
              "text": "Only people who are needed stay. And when someone must hold, the facility designates and protects them."
            },
            {
              "text": "Look at the whole room: who is close to the beam, who is far away, and who is wearing a lead apron?"
            }
          ]
        }
      },
      "step:rtg-2026:m31:aula-02:conceito": {
        "kind": "presentation",
        "title": "Who holds and how they stay protected",
        "body": "First, try hands-free imaging with positioning aids and, when the veterinarian decides, sedation. If someone still must hold the animal, the facility designates who may stay and what protection they wear. Anyone holding wears a lead apron and protective gloves and keeps hands and body outside the useful beam. No one ever holds the cassette by hand, even with gloves on. Anyone not needed for the exposure, such as the pet owner when aids are enough, waits outside the room away from scatter radiation. When unsure, pause and call the team.",
        "keyPoints": [
          "Positioning aids first; the facility decides who may stay and hold.",
          "Anyone holding wears an apron and gloves and keeps hands and body outside the useful beam.",
          "Anyone not needed waits outside the room, away from scatter radiation."
        ]
      },
      "interaction:rtg-2026:m31:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the previous lesson, what does the team use to keep an animal still without a person next to the beam?",
        "help": "Recall what holds Thor in place without using hands.",
        "feedback": {
          "correct": "Right: positioning aids hold the animal still without keeping someone next to the beam.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the previous lesson, what does the team use to keep an animal still without a person next to the beam?",
        "options": {
          "option:rtg-2026:m31:aula-02:i1:a": {
            "label": "The pet owner holding closely beside it",
            "explanation": "Keeping the owner near the beam is exactly what positioning aids prevent."
          },
          "option:rtg-2026:m31:aula-02:i1:b": {
            "label": "Positioning aids like sandbags and troughs",
            "explanation": "Right: positioning aids hold the animal still without keeping someone next to the beam."
          },
          "option:rtg-2026:m31:aula-02:i1:c": {
            "label": "A sedative chosen by the student alone",
            "explanation": "Sedation is always the veterinarian's decision, never the student's."
          },
          "option:rtg-2026:m31:aula-02:i1:d": {
            "label": "An unshielded teammate for a quick moment",
            "explanation": "Positioning aids exist to avoid putting anyone unshielded near the beam."
          }
        }
      },
      "interaction:rtg-2026:m31:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: Two people in this scene are not wearing a lead apron. Tap the one more exposed to scatter radiation.",
        "help": "Compare how far each unshielded person is from the animal.",
        "feedback": {
          "correct": "Correct: standing right beside the table without an apron exposes that person to scatter radiation, while the person by the door is farther from the animal.",
          "incorrect": "That region is not the most exposed: look for the person without an apron who is closest to the animal."
        },
        "prompt": "Two people in this scene are not wearing a lead apron. Tap the one more exposed to scatter radiation.",
        "regions": {
          "region:rtg-2026:m31:aula-02:i2:1": "Person without an apron by the door",
          "region:rtg-2026:m31:aula-02:i2:2": "Person without an apron beside the table",
          "region:rtg-2026:m31:aula-02:i2:3": "Hands of the person wearing an apron",
          "region:rtg-2026:m31:aula-02:i2:4": "Foam trough"
        }
      },
      "interaction:rtg-2026:m31:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each person based on the rules from this lesson for holding an animal.",
        "help": "Check each person: are they needed, shielded, and outside the beam?",
        "feedback": {
          "correct": "You applied every condition: designated by the facility, shielded, and with hands and body outside the useful beam.",
          "incorrect": "Review the rules: anyone holding must be needed, designated, wearing an apron and gloves, and keeping hands off the cassette and out of the beam."
        },
        "prompt": "Sort each person based on the rules from this lesson for holding an animal.",
        "categories": {
          "group:rtg-2026:m31:aula-02:i3:a": "Allowed to hold",
          "group:rtg-2026:m31:aula-02:i3:b": "Should not hold"
        },
        "items": {
          "item:rtg-2026:m31:aula-02:i3:3": "Pet owner when positioning aids are enough",
          "item:rtg-2026:m31:aula-02:i3:1": "Designated teammate wearing an apron and gloves",
          "item:rtg-2026:m31:aula-02:i3:2": "Teammate without an apron or protective gloves",
          "item:rtg-2026:m31:aula-02:i3:4": "Gloved teammate supporting the cassette by hand",
          "item:rtg-2026:m31:aula-02:i3:5": "Designated, shielded teammate, hands outside the beam"
        }
      },
      "interaction:rtg-2026:m31:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the sentence with words from the bank.",
        "help": "What shields the hands, and where must the body stay relative to the beam?",
        "feedback": {
          "correct": "Correct: apron and gloves, with hands and body outside the useful beam.",
          "incorrect": "Think about hand protection and body position: no part of the holder's body may enter the useful beam."
        },
        "prompt": "Complete the sentence with words from the bank.",
        "segments": [
          "Anyone who must hold the animal wears an apron and ",
          " and keeps hands and body ",
          " the useful beam."
        ],
        "tokens": {
          "token:rtg-2026:m31:aula-02:i4:5": "nearby",
          "token:rtg-2026:m31:aula-02:i4:4": "inside",
          "token:rtg-2026:m31:aula-02:i4:1": "gloves",
          "token:rtg-2026:m31:aula-02:i4:2": "outside",
          "token:rtg-2026:m31:aula-02:i4:3": "goggles"
        }
      },
      "interaction:rtg-2026:m31:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: A frightened cat is about to be x-rayed, and the owner offers to help. Judge each statement.",
        "help": "Ask for each statement: is anyone entering the beam or staying nearby unnecessarily?",
        "feedback": {
          "correct": "You applied the restraint safety rules to a new animal case.",
          "incorrect": "Review the lesson: aids come first, nonessential people step out, and no body part enters the useful beam."
        },
        "prompt": "A frightened cat is about to be x-rayed, and the owner offers to help. Judge each statement.",
        "statements": {
          "statement:rtg-2026:m31:aula-02:i5:1": {
            "text": "Positioning aids come first, and the veterinarian decides on sedation.",
            "explanation": "True: positioning aids come first, and sedation belongs to the veterinarian."
          },
          "statement:rtg-2026:m31:aula-02:i5:2": {
            "text": "The owner may stand beside the table during exposure if she promises not to move.",
            "explanation": "False: anyone not needed for the exam waits outside the room, away from scatter radiation."
          },
          "statement:rtg-2026:m31:aula-02:i5:3": {
            "text": "If someone must hold the cat, their hands and body stay outside the useful beam.",
            "explanation": "True: no part of the holder's body ever enters the useful beam."
          },
          "statement:rtg-2026:m31:aula-02:i5:4": {
            "text": "The person holding may support the cassette by hand while wearing gloves.",
            "explanation": "False: no one holds the cassette by hand, even while wearing protective gloves."
          }
        }
      },
      "step:rtg-2026:m31:aula-02:fecho": {
        "kind": "presentation",
        "title": "You know who holds and who steps out",
        "body": "You can now explain who may hold an animal, how that person stays shielded, and where the pet owner waits.",
        "dialogue": {
          "lines": [
            {
              "text": "Aids first, hands only if needed. And hands stay out of the beam."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m31:aula-03": {
      "step:rtg-2026:m31:aula-03:abertura": {
        "kind": "presentation",
        "title": "The Chain of Custody",
        "body": "Today you will learn to order the links that keep an item traceable and label each one on the diagram.",
        "dialogue": {
          "setting": "Imaging department, simulated forensic case",
          "lines": [
            {
              "text": "A sealed item just arrived from the forensic team for radiography. Before you open anything, check the tag."
            },
            {
              "text": "Why all the formality? It is just an x-ray."
            },
            {
              "text": "The image only holds up if we can prove everywhere the item went: who handled it, and when."
            }
          ]
        }
      },
      "step:rtg-2026:m31:aula-03:conceito": {
        "kind": "presentation",
        "title": "Tracking everywhere the item went",
        "body": "In forensic cases, an image can become evidence, and it only holds up if you can show everywhere the item went. Chain of custody is the continuous record of who had the item, when, and why, with a signature from the recipient at every handoff. In the sequence taught in this lesson: the item arrives sealed and tagged; the handoff is signed by the recipient; the image is acquired; every action is logged; and the item and original image are stored locked with restricted access. One missing link puts everything in doubt. Facility policy sets the details.",
        "keyPoints": [
          "Chain of custody: continuous record of who had the item.",
          "In this diagram: seal, signed handoff, image, log, and locked storage.",
          "Broken seal or missing link: pause and notify the team."
        ]
      },
      "interaction:rtg-2026:m31:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous lesson, what was the rule about the cassette during exposure?",
        "help": "Recall the rule about hands and the cassette.",
        "feedback": {
          "correct": "Right: hands never hold the cassette during an exposure.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous lesson, what was the rule about the cassette during exposure?",
        "options": {
          "option:rtg-2026:m31:aula-03:i1:a": {
            "label": "It may be held by hand if wearing gloves",
            "explanation": "Not even with gloves: nobody holds the cassette by hand."
          },
          "option:rtg-2026:m31:aula-03:i1:b": {
            "label": "Only the pet owner may hold it at arm's length",
            "explanation": "The owner waits outside; nobody holds the cassette by hand."
          },
          "option:rtg-2026:m31:aula-03:i1:c": {
            "label": "Nobody holds it by hand, even with gloves",
            "explanation": "Right: hands never hold the cassette during an exposure."
          },
          "option:rtg-2026:m31:aula-03:i1:d": {
            "label": "The student should hold it while wearing an apron",
            "explanation": "Students never hold the cassette by hand either."
          }
        }
      },
      "interaction:rtg-2026:m31:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label the five links in the chain of custody by tapping a card and its matching spot.",
        "help": "Start with what arrives sealed and end with what stays locked away.",
        "feedback": {
          "correct": "Correct: five links, from the seal to the locked cabinet, each leaving a record of who held the item.",
          "incorrect": "At least one link is out of place: review what each block records along the item's path."
        },
        "prompt": "Label the five links in the chain of custody by tapping a card and its matching spot.",
        "points": {
          "point:rtg-2026:m31:aula-03:i2:1": "top left, the closed box",
          "point:rtg-2026:m31:aula-03:i2:2": "top center, the two hands in a handshake",
          "point:rtg-2026:m31:aula-03:i2:3": "top right, the amber frame with a line across it",
          "point:rtg-2026:m31:aula-03:i2:4": "bottom right, the notebook with a pen",
          "point:rtg-2026:m31:aula-03:i2:5": "bottom center, the folder with a padlock"
        },
        "labels": {
          "label:rtg-2026:m31:aula-03:i2:5": "Locked cabinet",
          "label:rtg-2026:m31:aula-03:i2:4": "Logbook",
          "label:rtg-2026:m31:aula-03:i2:1": "Sealed package",
          "label:rtg-2026:m31:aula-03:i2:6": "Case conclusion",
          "label:rtg-2026:m31:aula-03:i2:3": "Image acquisition",
          "label:rtg-2026:m31:aula-03:i2:2": "Signed handoff"
        }
      },
      "interaction:rtg-2026:m31:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the links of the chain of custody in the order taught in this lesson.",
        "help": "What must happen before the image is acquired, and what comes right after?",
        "feedback": {
          "correct": "Correct: from seal to locked storage, every step leaves a trace of the item's path.",
          "incorrect": "Review the lesson sequence: the item arrives, the handoff is signed, the image is acquired, actions are logged, and everything is locked away."
        },
        "prompt": "Put the links of the chain of custody in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:m31:aula-03:i3:1": "The item arrives sealed and tagged",
          "item:rtg-2026:m31:aula-03:i3:2": "The handoff is signed by the recipient",
          "item:rtg-2026:m31:aula-03:i3:4": "What was done is logged",
          "item:rtg-2026:m31:aula-03:i3:5": "The item and image are stored and locked",
          "item:rtg-2026:m31:aula-03:i3:3": "The image is acquired"
        }
      },
      "interaction:rtg-2026:m31:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about chain of custody.",
        "help": "Ask for each statement: does this preserve or erase the item's trail?",
        "feedback": {
          "correct": "You distinguished what preserves traceability from what breaks it.",
          "incorrect": "Review the lesson: continuous logging, untouched original image, and restricted access."
        },
        "prompt": "Judge each statement about chain of custody.",
        "statements": {
          "statement:rtg-2026:m31:aula-03:i4:1": {
            "text": "Chain of custody records who had the item, when, and for what purpose.",
            "explanation": "True: it is the continuous record of who held the item, when, and why."
          },
          "statement:rtg-2026:m31:aula-03:i4:2": {
            "text": "A broken seal with no note can be patched up so the exam can continue.",
            "explanation": "False: an undocumented broken seal compromises traceability; pause and notify the team."
          },
          "statement:rtg-2026:m31:aula-03:i4:3": {
            "text": "The original image must be preserved without alteration.",
            "explanation": "True: the original remains untouched, and any work is done on a copy."
          },
          "statement:rtg-2026:m31:aula-03:i4:4": {
            "text": "Storing the image is enough, no matter who has access to open it.",
            "explanation": "False: access to both the image and the item must be restricted to authorized staff."
          }
        }
      },
      "interaction:rtg-2026:m31:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Caio received an item with a loose tag. Help him decide what to do.",
        "help": "What keeps the item's path visible from start to finish?",
        "feedback": {
          "correct": "Well done: a loose tag is documented and reported, and every handoff is logged.",
          "incorrect": "Review the lesson: students do not fix seals or tags, and every handoff goes in the log."
        },
        "prompt": "Caio received an item with a loose tag. Help him decide what to do.",
        "turns": {
          "turn:rtg-2026:m31:aula-03:i5:1": {
            "line": "The tag on this item peeled off, though the seal looks intact. Can I stick it back on and go ahead?",
            "options": {
              "option:rtg-2026:m31:aula-03:i5:1a": {
                "label": "Stick the tag back on and continue since the seal is still intact.",
                "reply": "Okay, then I will stick it back on and start the exam."
              },
              "option:rtg-2026:m31:aula-03:i5:1b": {
                "label": "Do not touch it: document what you see and call the forensic team.",
                "reply": "Got it, I will document it and call the team."
              },
              "option:rtg-2026:m31:aula-03:i5:1c": {
                "label": "Toss the loose tag and write a new one from what you remember.",
                "reply": "Okay, then I will write a new one from memory."
              }
            }
          },
          "turn:rtg-2026:m31:aula-03:i5:2": {
            "line": "The forensic team came to pick up the image. What should I do before handing it over?",
            "options": {
              "option:rtg-2026:m31:aula-03:i5:2a": {
                "label": "Log the handoff: who takes it, when, and what they took.",
                "reply": "I will log it now before handing it over."
              },
              "option:rtg-2026:m31:aula-03:i5:2b": {
                "label": "Hand it over now and write it down later if you have spare time.",
                "reply": "Then I will hand it over and log it later."
              },
              "option:rtg-2026:m31:aula-03:i5:2c": {
                "label": "Hand it over without logging since the team already knows who they are.",
                "reply": "Okay, I will hand it over without writing anything down."
              }
            }
          }
        }
      },
      "step:rtg-2026:m31:aula-03:fecho": {
        "kind": "presentation",
        "title": "You can follow the item's trail",
        "body": "You can now label and order the links that keep an item traceable, and you know to pause and alert the team if any link fails.",
        "dialogue": {
          "lines": [
            {
              "text": "Seal, signature, image, log, and locked storage: no link disappears without a record."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m31:aula-04": {
      "step:rtg-2026:m31:aula-04:abertura": {
        "kind": "presentation",
        "title": "Forensic Imaging: Record Without Interpreting",
        "body": "Today you will learn to separate what the person acquiring the image records from what the forensic team concludes.",
        "dialogue": {
          "setting": "Imaging department, simulated forensic case",
          "lines": [
            {
              "text": "The image of the object came up and you can see a crack. Can I tell the officer it looks like an impact?"
            },
            {
              "text": "Stop there. You saw an image; saying what caused that mark is someone else's job."
            },
            {
              "text": "Today: what do you record and preserve, and what stays with the forensic team?"
            }
          ]
        }
      },
      "step:rtg-2026:m31:aula-04:conceito": {
        "kind": "presentation",
        "title": "Record and preserve, do not conclude",
        "body": "The person acquiring the image records and preserves: they log the date, time, who delivered the item, and what was done, and store the original unchanged. They do not interpret or draw conclusions about the cause, who was responsible, or the age of what they see. Conclusions belong to the forensic team responsible for the investigation, who combine this image with other findings. If someone asks what the image shows, the student says the record goes to the team and does not comment on findings. Preserving the image lets the team review it later.",
        "keyPoints": [
          "The acquisition role records and preserves; it never interprets.",
          "Cause, who was responsible, and age of a finding are forensic team conclusions.",
          "If asked what the image shows: the record goes to the team."
        ]
      },
      "interaction:rtg-2026:m31:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous lesson, which link comes right before the image is acquired?",
        "help": "Follow the links from the seal up to the image.",
        "feedback": {
          "correct": "Right: the signed handoff comes immediately before acquiring the image.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous lesson, which link comes right before the image is acquired?",
        "options": {
          "option:rtg-2026:m31:aula-04:i1:a": {
            "label": "Logging what was done",
            "explanation": "Logging what was done comes after acquisition."
          },
          "option:rtg-2026:m31:aula-04:i1:b": {
            "label": "Storage in the locked cabinet",
            "explanation": "Locked storage is the final link in the chain."
          },
          "option:rtg-2026:m31:aula-04:i1:c": {
            "label": "Returning the item to the team",
            "explanation": "Returning the item is not a link before acquisition."
          },
          "option:rtg-2026:m31:aula-04:i1:d": {
            "label": "The handoff signed by the recipient",
            "explanation": "Right: the signed handoff comes immediately before acquiring the image."
          }
        }
      },
      "interaction:rtg-2026:m31:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: Tap the two steps that come after acquisition: where you log what was done and where you store the result.",
        "help": "Which steps happen after the image already exists?",
        "feedback": {
          "correct": "Correct: the logbook and the locked cabinet are where actions are recorded and the result is safely stored.",
          "incorrect": "That step happens before or during acquisition: look for what creates the written log and secure storage afterward."
        },
        "prompt": "Tap the two steps that come after acquisition: where you log what was done and where you store the result.",
        "regions": {
          "region:rtg-2026:m31:aula-04:i2:1": "Sealed package",
          "region:rtg-2026:m31:aula-04:i2:2": "Logbook",
          "region:rtg-2026:m31:aula-04:i2:3": "Image acquisition",
          "region:rtg-2026:m31:aula-04:i2:4": "Locked cabinet",
          "region:rtg-2026:m31:aula-04:i2:5": "Signed handoff"
        }
      },
      "interaction:rtg-2026:m31:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about acquiring a forensic image.",
        "help": "Ask for each statement: is this recording or concluding?",
        "feedback": {
          "correct": "You separated recording from concluding.",
          "incorrect": "Reread the concept: the acquisition role records and preserves, while conclusions belong to the forensic team."
        },
        "prompt": "Judge each statement about acquiring a forensic image.",
        "statements": {
          "statement:rtg-2026:m31:aula-04:i3:1": {
            "text": "The person acquiring the image logs the date, time, and who delivered the item.",
            "explanation": "True: those details are part of the acquisition log."
          },
          "statement:rtg-2026:m31:aula-04:i3:2": {
            "text": "If the image shows a crack, the student tells the officer what caused it.",
            "explanation": "False: determining cause is a forensic team conclusion, not part of acquisition."
          },
          "statement:rtg-2026:m31:aula-04:i3:3": {
            "text": "The student may retouch the original image to make the finding stand out better.",
            "explanation": "False: the original stays untouched; any adjustments are made only on a copy."
          },
          "statement:rtg-2026:m31:aula-04:i3:4": {
            "text": "Concluding what the image means for the case belongs to the forensic team.",
            "explanation": "True: acquisition records and preserves, while the forensic team concludes."
          }
        }
      },
      "interaction:rtg-2026:m31:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each task into the right group.",
        "help": "Who logs and preserves, and who draws conclusions?",
        "feedback": {
          "correct": "You separated what gets recorded and preserved from what gets concluded.",
          "incorrect": "Ask for each task: does it log and store, or draw a conclusion from what the image shows?"
        },
        "prompt": "Sort each task into the right group.",
        "categories": {
          "group:rtg-2026:m31:aula-04:i4:a": "Acquisition role",
          "group:rtg-2026:m31:aula-04:i4:b": "Forensic team"
        },
        "items": {
          "item:rtg-2026:m31:aula-04:i4:3": "State what caused the mark on the object",
          "item:rtg-2026:m31:aula-04:i4:5": "Pass the record to the lead investigators",
          "item:rtg-2026:m31:aula-04:i4:2": "Store the original image without altering it",
          "item:rtg-2026:m31:aula-04:i4:4": "Determine who the object belongs to",
          "item:rtg-2026:m31:aula-04:i4:1": "Log the exact time the image was taken"
        }
      },
      "interaction:rtg-2026:m31:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Someone from the investigative team asks Duda what the image shows. Help her reply.",
        "help": "What can the person acquiring the image say, and how is a release documented?",
        "feedback": {
          "correct": "Well done: you recorded without concluding, and releasing a copy went through team approval and logging.",
          "incorrect": "Review the lesson: students do not comment on findings, and every release is authorized and logged."
        },
        "prompt": "Someone from the investigative team asks Duda what the image shows. Help her reply.",
        "turns": {
          "turn:rtg-2026:m31:aula-04:i5:1": {
            "line": "He wants to know if the mark on the piece is old or recent. Should I tell him what it looks like to me?",
            "options": {
              "option:rtg-2026:m31:aula-04:i5:1a": {
                "label": "Tell him your first impression, he just wants a rough idea of the case.",
                "reply": "Okay, then I will tell him what it looks like."
              },
              "option:rtg-2026:m31:aula-04:i5:1b": {
                "label": "Say you handle the record, and conclusions come from the forensic team.",
                "reply": "Got it, I will let him know conclusions come from the team."
              },
              "option:rtg-2026:m31:aula-04:i5:1c": {
                "label": "Say it depends on image contrast and order another exposure today.",
                "reply": "Okay, then I will request another exam for him."
              }
            }
          },
          "turn:rtg-2026:m31:aula-04:i5:2": {
            "line": "Now he asked for a copy of the image to take with him.",
            "options": {
              "option:rtg-2026:m31:aula-04:i5:2a": {
                "label": "Give him the copy, it is just an image file.",
                "reply": "Then I will copy it and hand it over now."
              },
              "option:rtg-2026:m31:aula-04:i5:2b": {
                "label": "Edit the copy to make it sharper before handing it over.",
                "reply": "Then I will adjust the copy before giving it to him."
              },
              "option:rtg-2026:m31:aula-04:i5:2c": {
                "label": "Have the team authorize and log the handoff first.",
                "reply": "Will do, I will check with the team and log the handoff."
              }
            }
          }
        }
      },
      "step:rtg-2026:m31:aula-04:fecho": {
        "kind": "presentation",
        "title": "You record and leave conclusions to the team",
        "body": "You can now separate what the acquisition role logs and preserves from what the forensic team concludes, and respond without commenting on findings.",
        "dialogue": {
          "lines": [
            {
              "text": "Your part is recording accurately and preserving the original. Conclusions belong to the forensic investigators."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m31:aula-05": {
      "step:rtg-2026:m31:aula-05:abertura": {
        "kind": "presentation",
        "title": "Imaging in Research",
        "body": "Today you will learn to follow the workflow of a study, from an approved protocol to de-identified data.",
        "dialogue": {
          "setting": "Imaging research center",
          "lines": [
            {
              "text": "A study volunteer is coming in today. The scanner is the same one we use in routine care, isn't it?"
            },
            {
              "text": "The unit is the same. What changes is everything that happens before and after the image."
            },
            {
              "text": "Follow the workflow: what has to be in place before the first participant even walks into the room?"
            }
          ]
        }
      },
      "step:rtg-2026:m31:aula-05:conceito": {
        "kind": "presentation",
        "title": "The workflow of a study",
        "body": "In research, imaging answers a study question, and the workflow protects the participant. First, an ethics committee approves the protocol, and any change returns to that committee. Participation is voluntary, with the participant's informed consent. Only then does image acquisition happen, following the approved protocol. In this diagram, the crossed-out eye marks the de-identified record with the name hidden, one step that protects privacy, and the file stays in a locked archive with restricted access. Students never recruit participants or change the protocol: when unsure, alert the research team.",
        "keyPoints": [
          "An ethics committee approves the protocol before the study starts.",
          "Participants give voluntary informed consent.",
          "Students do not recruit participants or change the protocol."
        ]
      },
      "interaction:rtg-2026:m31:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous lesson, what does the forensic team do that the person acquiring the image does not?",
        "help": "Recall who draws conclusions and who records and preserves.",
        "feedback": {
          "correct": "Right: drawing conclusions belongs to the forensic team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous lesson, what does the forensic team do that the person acquiring the image does not?",
        "options": {
          "option:rtg-2026:m31:aula-05:i1:a": {
            "label": "Draw conclusions about the case",
            "explanation": "Right: drawing conclusions belongs to the forensic team."
          },
          "option:rtg-2026:m31:aula-05:i1:b": {
            "label": "Log the exact time of acquisition",
            "explanation": "Logging the time is part of the acquisition role."
          },
          "option:rtg-2026:m31:aula-05:i1:c": {
            "label": "Store the original image unchanged",
            "explanation": "Preserving the original is part of the acquisition role."
          },
          "option:rtg-2026:m31:aula-05:i1:d": {
            "label": "Record who delivered the item",
            "explanation": "Logging the delivery is part of the acquisition role."
          }
        }
      },
      "interaction:rtg-2026:m31:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label the five steps in a research study workflow by tapping a card and its matching spot.",
        "help": "Start with what must exist before any imaging begins.",
        "feedback": {
          "correct": "Correct: from ethics approval to the locked archive, every step protects the participant.",
          "incorrect": "At least one step is in the wrong spot: review the workflow from approval to archive."
        },
        "prompt": "Label the five steps in a research study workflow by tapping a card and its matching spot.",
        "points": {
          "point:rtg-2026:m31:aula-05:i2:1": "top left, the sheet with a checkmark",
          "point:rtg-2026:m31:aula-05:i2:2": "top center, the sheet with a pen",
          "point:rtg-2026:m31:aula-05:i2:3": "top right, the amber frame with a line across it",
          "point:rtg-2026:m31:aula-05:i2:4": "bottom right, the crossed-out eye",
          "point:rtg-2026:m31:aula-05:i2:5": "bottom center, the folder with a padlock"
        },
        "labels": {
          "label:rtg-2026:m31:aula-05:i2:6": "Participant invitation",
          "label:rtg-2026:m31:aula-05:i2:3": "Image acquisition",
          "label:rtg-2026:m31:aula-05:i2:5": "Locked archive",
          "label:rtg-2026:m31:aula-05:i2:2": "Signed consent",
          "label:rtg-2026:m31:aula-05:i2:1": "Ethics approval",
          "label:rtg-2026:m31:aula-05:i2:4": "De-identified record"
        }
      },
      "interaction:rtg-2026:m31:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the sentence with words from the bank.",
        "help": "Who approves the protocol, and what does the participant give?",
        "feedback": {
          "correct": "Correct: the ethics committee approves the protocol, and the participant gives consent.",
          "incorrect": "Think about who approves the protocol and what the participant voluntarily grants before imaging."
        },
        "prompt": "Complete the sentence with words from the bank.",
        "segments": [
          "Before any image is acquired, an ethics ",
          " approves the protocol and the participant gives voluntary ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m31:aula-05:i3:5": "lottery",
          "token:rtg-2026:m31:aula-05:i3:2": "consent",
          "token:rtg-2026:m31:aula-05:i3:3": "diagnosis",
          "token:rtg-2026:m31:aula-05:i3:1": "committee",
          "token:rtg-2026:m31:aula-05:i3:4": "report"
        }
      },
      "interaction:rtg-2026:m31:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each study task into the right group.",
        "help": "Who makes decisions about the study, and who follows the approved steps?",
        "feedback": {
          "correct": "You separated what the research team decides from what the student carries out.",
          "incorrect": "Ask for each task: does it decide study design or carry out what was already approved?"
        },
        "prompt": "Sort each study task into the right group.",
        "categories": {
          "group:rtg-2026:m31:aula-05:i4:a": "Research team",
          "group:rtg-2026:m31:aula-05:i4:b": "Student"
        },
        "items": {
          "item:rtg-2026:m31:aula-05:i4:2": "Submit a protocol change to the ethics committee",
          "item:rtg-2026:m31:aula-05:i4:3": "Follow the approved protocol during acquisition",
          "item:rtg-2026:m31:aula-05:i4:4": "Speak up when a question arises about the study",
          "item:rtg-2026:m31:aula-05:i4:1": "Invite people to join the study"
        }
      },
      "interaction:rtg-2026:m31:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Mr. Otavio is a study volunteer asking about his data. Guide the conversation without stepping outside your role.",
        "help": "What can a student explain, and what goes to the research team?",
        "feedback": {
          "correct": "Well done: you reassured him without promising details that belong to the team, and you did not recruit anyone.",
          "incorrect": "Review the lesson: students do not recruit, do not change study rules, and route questions to the research team."
        },
        "prompt": "Mr. Otavio is a study volunteer asking about his data. Guide the conversation without stepping outside your role.",
        "name": "Mr. Otavio",
        "turns": {
          "turn:rtg-2026:m31:aula-05:i5:1": {
            "line": "Will my name appear in the study results?",
            "options": {
              "option:rtg-2026:m31:aula-05:i5:1a": {
                "label": "Do not worry at all, your name never appears anywhere in any record.",
                "reply": "Oh, then I do not need to think about it."
              },
              "option:rtg-2026:m31:aula-05:i5:1b": {
                "label": "Yes, it appears on every single form in the study without exception.",
                "reply": "Oh no, I had no idea it would show up like that."
              },
              "option:rtg-2026:m31:aula-05:i5:1c": {
                "label": "The study protects your privacy; the research team can explain.",
                "reply": "I see. Can I ask them about it then?"
              }
            }
          },
          "turn:rtg-2026:m31:aula-05:i5:2": {
            "line": "Can I join another study I saw on the poster?",
            "options": {
              "option:rtg-2026:m31:aula-05:i5:2a": {
                "label": "Sure thing, I can sign you up myself in a moment, it is quick.",
                "reply": "Great, then go ahead and sign me up."
              },
              "option:rtg-2026:m31:aula-05:i5:2b": {
                "label": "The research team handles enrollment; I will let them know.",
                "reply": "Sounds good, I will wait to hear from them."
              },
              "option:rtg-2026:m31:aula-05:i5:2c": {
                "label": "Better not, that other study is honestly not worth your time at all.",
                "reply": "Hmm, I do not really know much about the other one."
              }
            }
          }
        }
      },
      "step:rtg-2026:m31:aula-05:fecho": {
        "kind": "presentation",
        "title": "You can follow the research workflow",
        "body": "You can now trace a study from approved protocol to locked archive, and you know that recruiting and changing protocols are outside the student role.",
        "dialogue": {
          "lines": [
            {
              "text": "Committee approval and consent first, imaging second. And privacy runs all the way to the end."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m31:aula-06": {
      "step:rtg-2026:m31:aula-06:abertura": {
        "kind": "presentation",
        "title": "Objects, Artwork, and Parts",
        "body": "Today you will learn to recognize object radiography and the restricted area around it.",
        "dialogue": {
          "setting": "Conservation studio",
          "lines": [
            {
              "text": "X-raying a painting? I thought x-rays were only for hospitals."
            },
            {
              "text": "The principle is the same, only the patient is a canvas. What changes most is the area around it."
            },
            {
              "text": "Look at the radiography area: who can be inside it when the beam turns on?"
            }
          ]
        }
      },
      "step:rtg-2026:m31:aula-06:conceito": {
        "kind": "presentation",
        "title": "Another target, the same principle",
        "body": "Object radiography uses the same principle as imaging the body: denser material absorbs more x-rays and looks different from less dense material. In a painting, the image can reveal underdrawings and hidden layers beneath the paint. Because no one should receive unnecessary radiation, the surrounding area is cordoned off with a barrier rope and warning sign, and cleared before exposure. Only trained personnel operate the unit, from outside the area at the control panel, because beam intensity drops with distance. Students do not set boundaries or operate: they observe under supervision and speak up if anyone enters.",
        "keyPoints": [
          "Same technique, new target: denser material absorbs more x-rays.",
          "A barrier rope and warning sign mark the area, cleared before exposure.",
          "The operator stays outside; the student speaks up if anyone enters."
        ]
      },
      "interaction:rtg-2026:m31:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In M13, you learned that an interventional suite is a controlled area. Who may enter it?",
        "help": "Think about the rule for who may be present during exposure.",
        "feedback": {
          "correct": "Right: only people needed for the procedure enter a controlled area.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In M13, you learned that an interventional suite is a controlled area. Who may enter it?",
        "options": {
          "option:rtg-2026:m31:aula-06:i1:a": {
            "label": "Everyone working in the department right then",
            "explanation": "Being in the department is not the rule; necessity is."
          },
          "option:rtg-2026:m31:aula-06:i1:b": {
            "label": "Only people needed for the procedure",
            "explanation": "Right: only people needed for the procedure enter a controlled area."
          },
          "option:rtg-2026:m31:aula-06:i1:c": {
            "label": "Only staff wearing the newest lead aprons",
            "explanation": "Apron age does not decide who may enter."
          },
          "option:rtg-2026:m31:aula-06:i1:d": {
            "label": "Whoever reaches the door first",
            "explanation": "Arriving first does not make someone essential."
          }
        }
      },
      "interaction:rtg-2026:m31:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: Tap the two items in the scene that warn people and mark the boundary of the restricted area.",
        "help": "Look for what alerts anyone approaching and what draws the boundary line.",
        "feedback": {
          "correct": "Correct: the barrier rope and warning triangle mark the area that stays restricted during exposure.",
          "incorrect": "That is part of the setup or team, not the boundary: look for what warns people and marks the perimeter."
        },
        "prompt": "Tap the two items in the scene that warn people and mark the boundary of the restricted area.",
        "regions": {
          "region:rtg-2026:m31:aula-06:i2:1": "X-ray tube",
          "region:rtg-2026:m31:aula-06:i2:2": "Warning triangle",
          "region:rtg-2026:m31:aula-06:i2:3": "Painting on the easel",
          "region:rtg-2026:m31:aula-06:i2:4": "Barrier rope between posts",
          "region:rtg-2026:m31:aula-06:i2:5": "Detector behind the painting",
          "region:rtg-2026:m31:aula-06:i2:6": "Person beside the control panel"
        }
      },
      "interaction:rtg-2026:m31:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Rapid round: Answer true or false for each statement about object radiography.",
        "help": "Read each statement carefully before choosing.",
        "feedback": {
          "correct": "You kept what the technique reveals separate from area safety at full pace.",
          "incorrect": "Review the concept: the image reveals hidden layers, the area is restricted, and the operator stays outside."
        },
        "prompt": "Answer true or false for each statement about object radiography.",
        "statements": {
          "statement:rtg-2026:m31:aula-06:i3:1": {
            "text": "A radiograph of a painting can reveal hidden layers beneath the paint.",
            "explanation": "True: x-ray imaging can show alterations and layers under the painted surface."
          },
          "statement:rtg-2026:m31:aula-06:i3:2": {
            "text": "When the object is in the beam, the operator stands inside the restricted area.",
            "explanation": "False: the operator stays outside the restricted area, at the control panel."
          },
          "statement:rtg-2026:m31:aula-06:i3:3": {
            "text": "The barrier rope and warning sign mark the restricted area during exposure.",
            "explanation": "True: the barrier rope and warning sign define the restricted area."
          },
          "statement:rtg-2026:m31:aula-06:i3:4": {
            "text": "The farther you stand from the source, the lower the radiation intensity.",
            "explanation": "True: intensity drops with distance, which is why the operator stands back."
          },
          "statement:rtg-2026:m31:aula-06:i3:5": {
            "text": "The student decides alone when the barrier rope can be taken down.",
            "explanation": "False: students do not set boundaries; the responsible team controls them."
          },
          "statement:rtg-2026:m31:aula-06:i3:6": {
            "text": "Materials with different densities absorb x-rays in different amounts.",
            "explanation": "True: that is why denser materials appear distinct from less dense ones."
          }
        }
      },
      "interaction:rtg-2026:m31:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: The painting is in the beam and exposure is about to begin. Select everything the setup uses to keep people from being exposed.",
        "help": "Who and what stay inside the area, and who stays outside?",
        "feedback": {
          "correct": "You selected what isolates the area and left out what puts people at risk.",
          "incorrect": "Check again: the area is marked with rope and a warning sign, cleared, and operated from outside."
        },
        "prompt": "The painting is in the beam and exposure is about to begin. Select everything the setup uses to keep people from being exposed.",
        "options": {
          "option:rtg-2026:m31:aula-06:i4:a": {
            "label": "A person inside the area holding the painting steady",
            "explanation": "Nobody stays inside the area during exposure; the easel holds the painting."
          },
          "option:rtg-2026:m31:aula-06:i4:b": {
            "label": "Barrier rope marking the restricted area perimeter",
            "explanation": "The rope marks the restricted area, which is cleared before exposure."
          },
          "option:rtg-2026:m31:aula-06:i4:c": {
            "label": "Warning sign visible to anyone approaching",
            "explanation": "The warning sign alerts anyone approaching the restricted area."
          },
          "option:rtg-2026:m31:aula-06:i4:d": {
            "label": "Control panel inside the area right by the painting",
            "explanation": "The control panel stays outside the area because intensity drops with distance."
          },
          "option:rtg-2026:m31:aula-06:i4:e": {
            "label": "Operator outside the area at the control panel",
            "explanation": "The operator stays outside the restricted area and triggers exposure from a distance."
          }
        }
      },
      "interaction:rtg-2026:m31:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: A studio visitor wants to step inside the roped-off area to look closely at the piece. Help Caio handle it.",
        "help": "Who controls access to the area, and what should a student tell a visitor?",
        "feedback": {
          "correct": "Well handled: the area stays restricted, questions go to the team, and no numbers are guessed.",
          "incorrect": "Review the lesson: nobody enters the restricted area, and students refer questions to the responsible team."
        },
        "prompt": "A studio visitor wants to step inside the roped-off area to look closely at the piece. Help Caio handle it.",
        "turns": {
          "turn:rtg-2026:m31:aula-06:i5:1": {
            "line": "A visitor wants to step inside the area for a closer look at the piece. Can I let him in for just a minute?",
            "options": {
              "option:rtg-2026:m31:aula-06:i5:1a": {
                "label": "Let him in, just one minute like that makes no difference in here.",
                "reply": "Okay, then I will let him step in for a minute."
              },
              "option:rtg-2026:m31:aula-06:i5:1b": {
                "label": "No: it is a restricted area; call supervision and ask him to wait.",
                "reply": "Got it, I will call supervision and ask him to wait."
              },
              "option:rtg-2026:m31:aula-06:i5:1c": {
                "label": "Open the rope and have him stand off to the side behind the detector.",
                "reply": "Okay, then I will open the rope and place him over there."
              }
            }
          },
          "turn:rtg-2026:m31:aula-06:i5:2": {
            "line": "He also wants to know how much radiation the painting gets. Should I give him a number?",
            "options": {
              "option:rtg-2026:m31:aula-06:i5:2a": {
                "label": "Give him any rough number just so he feels satisfied and moves on.",
                "reply": "Then I will make up a number so he stops asking."
              },
              "option:rtg-2026:m31:aula-06:i5:2b": {
                "label": "Tell him the painting receives none at all because it is an object.",
                "reply": "Then I will tell him it does not receive any."
              },
              "option:rtg-2026:m31:aula-06:i5:2c": {
                "label": "Do not guess: say the team will explain, and note his question.",
                "reply": "Will do, I will not guess and I will note his question."
              }
            }
          }
        }
      },
      "step:rtg-2026:m31:aula-06:fecho": {
        "kind": "presentation",
        "title": "You recognize the restricted area",
        "body": "You can now explain what object radiography shows, spot the barrier rope and warning sign isolating the area, and identify where the operator stands.",
        "dialogue": {
          "lines": [
            {
              "text": "New target, same rule: the area stays restricted, and the operator stays back."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m31:aula-01:c1": {
      "prompt": "An agitated dog will not stay in position. Who decides whether it receives sedation?",
      "options": {
        "option:rtg-2026:m31:aula-01:c1:a": "The veterinarian caring for the animal",
        "option:rtg-2026:m31:aula-01:c1:b": "The student standing beside the table",
        "option:rtg-2026:m31:aula-01:c1:c": "The owner who knows the animal best",
        "option:rtg-2026:m31:aula-01:c1:d": "The imaging professional operating the unit"
      },
      "feedback": {
        "correct": "Correct: sedation is the veterinarian's decision.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m31:aula-01:c2": {
      "prompt": "Why does the team prefer positioning aids over holding the animal by hand?",
      "options": {
        "option:rtg-2026:m31:aula-01:c2:a": "Because every image always turns out motion-free",
        "option:rtg-2026:m31:aula-01:c2:b": "Because the animal stays still without anyone near the beam",
        "option:rtg-2026:m31:aula-01:c2:c": "Because the animal feels no pain while on them",
        "option:rtg-2026:m31:aula-01:c2:d": "Because the owner no longer needs to visit the clinic"
      },
      "feedback": {
        "correct": "Correct: positioning aids eliminate the need for someone next to the beam.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m31:aula-02:c1": {
      "prompt": "Who may hold the animal when positioning aids are not enough?",
      "options": {
        "option:rtg-2026:m31:aula-02:c1:a": "Anyone in the room who volunteers to help",
        "option:rtg-2026:m31:aula-02:c1:b": "The pet owner, because she knows the animal",
        "option:rtg-2026:m31:aula-02:c1:c": "A shielded teammate designated by the facility",
        "option:rtg-2026:m31:aula-02:c1:d": "A gloved teammate holding the cassette steady"
      },
      "feedback": {
        "correct": "Correct: the holder is designated by the facility and wears an apron and gloves.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m31:aula-02:c2": {
      "prompt": "Where does the pet owner wait during exposure, based on this lesson?",
      "options": {
        "option:rtg-2026:m31:aula-02:c2:a": "Beside the table, right behind the animal",
        "option:rtg-2026:m31:aula-02:c2:b": "In the open doorway, watching the exam",
        "option:rtg-2026:m31:aula-02:c2:c": "Next to the tube to watch the light field",
        "option:rtg-2026:m31:aula-02:c2:d": "Outside the room, away from scatter radiation"
      },
      "feedback": {
        "correct": "Correct: anyone not needed for the exam waits outside the room.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m31:aula-03:c1": {
      "prompt": "An item arrives with a broken seal and no note explaining it. What should you do?",
      "options": {
        "option:rtg-2026:m31:aula-03:c1:a": "Reseal the package and proceed with the normal exam",
        "option:rtg-2026:m31:aula-03:c1:b": "Pause, document what you see, and alert the team",
        "option:rtg-2026:m31:aula-03:c1:c": "Proceed and only note the issue after the full exam",
        "option:rtg-2026:m31:aula-03:c1:d": "Swap the package for a fresh one before starting"
      },
      "feedback": {
        "correct": "Correct: pause, document the finding, and notify the team.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m31:aula-03:c2": {
      "prompt": "Which link comes immediately after the image is acquired, in this lesson's order?",
      "options": {
        "option:rtg-2026:m31:aula-03:c2:a": "The signed handoff",
        "option:rtg-2026:m31:aula-03:c2:b": "The seal and tag",
        "option:rtg-2026:m31:aula-03:c2:c": "Logging what was done",
        "option:rtg-2026:m31:aula-03:c2:d": "The forensic team's conclusion"
      },
      "feedback": {
        "correct": "Correct: right after acquiring the image, you log what was done.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m31:aula-04:c1": {
      "prompt": "Who draws conclusions about the cause of a mark seen on a forensic image?",
      "options": {
        "option:rtg-2026:m31:aula-04:c1:a": "The student who acquired the image",
        "option:rtg-2026:m31:aula-04:c1:b": "The imaging professional who operated the unit",
        "option:rtg-2026:m31:aula-04:c1:c": "The officer who delivered the item",
        "option:rtg-2026:m31:aula-04:c1:d": "The forensic team handling the case"
      },
      "feedback": {
        "correct": "Correct: case conclusions belong to the forensic team.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m31:aula-04:c2": {
      "prompt": "What happens to the original image after it is logged?",
      "options": {
        "option:rtg-2026:m31:aula-04:c2:a": "Stored unchanged with restricted access",
        "option:rtg-2026:m31:aula-04:c2:b": "Retouched to highlight the main finding",
        "option:rtg-2026:m31:aula-04:c2:c": "Handed out to anyone who asks for it",
        "option:rtg-2026:m31:aula-04:c2:d": "Deleted once notes have been written down"
      },
      "feedback": {
        "correct": "Correct: the original stays untouched with restricted access.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m31:aula-05:c1": {
      "prompt": "Which of these comes before image acquisition in a research study?",
      "options": {
        "option:rtg-2026:m31:aula-05:c1:a": "Protocol approval by an ethics committee",
        "option:rtg-2026:m31:aula-05:c1:b": "Publishing the final results of the study",
        "option:rtg-2026:m31:aula-05:c1:c": "Archiving the de-identified data securely",
        "option:rtg-2026:m31:aula-05:c1:d": "A protocol change made by the student"
      },
      "feedback": {
        "correct": "Correct: the ethics committee approves the protocol before the study starts.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m31:aula-05:c2": {
      "prompt": "A study participant asks if she can change one step of the scan. What is the student's role?",
      "options": {
        "option:rtg-2026:m31:aula-05:c2:a": "Change the step if she asks politely enough",
        "option:rtg-2026:m31:aula-05:c2:b": "Refuse her request without any explanation",
        "option:rtg-2026:m31:aula-05:c2:c": "Ask a senior classmate and then change it",
        "option:rtg-2026:m31:aula-05:c2:d": "Alert the research team without altering it"
      },
      "feedback": {
        "correct": "Correct: bring the question to the research team and follow the approved protocol.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m31:aula-06:c1": {
      "prompt": "During exposure of the painting, where does the person operating the unit stand?",
      "options": {
        "option:rtg-2026:m31:aula-06:c1:a": "Beside the easel to keep an eye on the piece",
        "option:rtg-2026:m31:aula-06:c1:b": "Outside the restricted area at the control panel",
        "option:rtg-2026:m31:aula-06:c1:c": "Behind the detector inside the roped-off zone",
        "option:rtg-2026:m31:aula-06:c1:d": "Next to the tube to adjust settings mid-exposure"
      },
      "feedback": {
        "correct": "Correct: the operator controls the exposure from outside the area.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m31:aula-06:c2": {
      "prompt": "What is the purpose of the barrier rope and warning sign?",
      "options": {
        "option:rtg-2026:m31:aula-06:c2:a": "To hold the painting steady on the easel during exposure",
        "option:rtg-2026:m31:aula-06:c2:b": "To widen the light field across the surface of the canvas",
        "option:rtg-2026:m31:aula-06:c2:c": "To mark the restricted area and warn anyone approaching",
        "option:rtg-2026:m31:aula-06:c2:d": "To log everyone who walked past the studio all day"
      },
      "feedback": {
        "correct": "Correct: the rope and warning sign define the area and alert passersby.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m31:aula-01": {
      "hook": "Finish the sentence: the person who decides on sedation for an agitated animal is...",
      "guided": {
        "prompt": "A cat struggles on the table. Who decides what to do next for the animal?",
        "options": {
          "option:rtg-2026:m31:aula-01:rg:a": "The owner, who knows the cat best",
          "option:rtg-2026:m31:aula-01:rg:b": "The student standing closest to it",
          "option:rtg-2026:m31:aula-01:rg:c": "The supervising veterinarian",
          "option:rtg-2026:m31:aula-01:rg:d": "The teammate who arrived first"
        },
        "feedback": {
          "correct": "Correct: handling and sedation decisions belong to the veterinarian.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "At another clinic, a pet owner asks you to guarantee her dog's x-ray will not fail. What is your role?",
        "options": {
          "option:rtg-2026:m31:aula-01:rt:a": "Guarantee the result just to help calm her down",
          "option:rtg-2026:m31:aula-01:rt:b": "Say that if it fails, it will be the dog's fault",
          "option:rtg-2026:m31:aula-01:rt:c": "Avoid answering and walk out of the room silently",
          "option:rtg-2026:m31:aula-01:rt:d": "Reassure her without promises; the team guides her"
        },
        "feedback": {
          "correct": "Correct: reassure the owner without promising results and defer to the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m31:aula-02": {
      "hook": "Finish the sentence: the hands of anyone holding an animal must always stay...",
      "guided": {
        "prompt": "Relative to the useful beam, where must the hands of the person holding the animal stay?",
        "options": {
          "option:rtg-2026:m31:aula-02:rg:a": "Inside it, for just a few seconds",
          "option:rtg-2026:m31:aula-02:rg:b": "Outside it, at all times",
          "option:rtg-2026:m31:aula-02:rg:c": "At its edge, with gloves on",
          "option:rtg-2026:m31:aula-02:rg:d": "Inside it, holding the cassette"
        },
        "feedback": {
          "correct": "Correct: hands and body always stay outside the useful beam.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "During a rabbit exam, a teammate without a lead apron offers to hold it \"just for a second.\" What do you do?",
        "options": {
          "option:rtg-2026:m31:aula-02:rt:a": "Pause, alert the team, and let them designate a holder",
          "option:rtg-2026:m31:aula-02:rt:b": "Agree, because it is brief and the rabbit is small",
          "option:rtg-2026:m31:aula-02:rt:c": "Lend your apron and step back toward the open door",
          "option:rtg-2026:m31:aula-02:rt:d": "Ask the pet owner to hold, since that is much faster"
        },
        "feedback": {
          "correct": "Correct: pause and call the team whenever safety is in question.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m31:aula-03": {
      "hook": "Finish the sentence: chain of custody is the continuous record of who had the item, when, and...",
      "guided": {
        "prompt": "Why do we log who had the item and when?",
        "options": {
          "option:rtg-2026:m31:aula-03:rg:a": "To speed up the imaging exam",
          "option:rtg-2026:m31:aula-03:rg:b": "To prove everywhere the item went",
          "option:rtg-2026:m31:aula-03:rg:c": "To skip using a seal and tag",
          "option:rtg-2026:m31:aula-03:rg:d": "To choose which exposure settings to use"
        },
        "feedback": {
          "correct": "Correct: logging lets you demonstrate the item's continuous trail.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A lab receives a sealed vial for imaging and loses the handoff record. What does that affect?",
        "options": {
          "option:rtg-2026:m31:aula-03:rt:a": "The sharpness of the vial on the console monitor",
          "option:rtg-2026:m31:aula-03:rt:b": "The exposure time the vial will receive",
          "option:rtg-2026:m31:aula-03:rt:c": "Traceability: you cannot prove who held the vial",
          "option:rtg-2026:m31:aula-03:rt:d": "The color of the vial shown in the final image"
        },
        "feedback": {
          "correct": "Correct: without the handoff log, the vial's custody trail is in doubt.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m31:aula-04": {
      "hook": "Finish the sentence: the person acquiring a forensic image records and...",
      "guided": {
        "prompt": "Which of these tasks belongs to the person acquiring a forensic image?",
        "options": {
          "option:rtg-2026:m31:aula-04:rg:a": "State what caused the mark on the item",
          "option:rtg-2026:m31:aula-04:rg:b": "Confirm who the item belongs to",
          "option:rtg-2026:m31:aula-04:rg:c": "Log who delivered the item and when",
          "option:rtg-2026:m31:aula-04:rg:d": "Judge whether the mark is old or recent"
        },
        "feedback": {
          "correct": "Correct: logging delivery and time is part of the acquisition record.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "During a case, a student spots something unusual on the image. What is the student's role?",
        "options": {
          "option:rtg-2026:m31:aula-04:rt:a": "Conclude what the mark means and tell the officer",
          "option:rtg-2026:m31:aula-04:rt:b": "Record, preserve, and notify the team without concluding",
          "option:rtg-2026:m31:aula-04:rt:c": "Delete the image so you can start over from scratch",
          "option:rtg-2026:m31:aula-04:rt:d": "Retouch the image until the unusual mark disappears"
        },
        "feedback": {
          "correct": "Correct: record, preserve, and alert the team without interpreting.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m31:aula-05": {
      "hook": "Finish the sentence: a participant joins a study through their voluntary...",
      "guided": {
        "prompt": "What does a participant voluntarily give before image acquisition?",
        "options": {
          "option:rtg-2026:m31:aula-05:rg:a": "A diagnosis for the study records",
          "option:rtg-2026:m31:aula-05:rg:b": "A report from an earlier exam",
          "option:rtg-2026:m31:aula-05:rg:c": "Consent to take part in the study",
          "option:rtg-2026:m31:aula-05:rg:d": "Names of other people to recruit"
        },
        "feedback": {
          "correct": "Correct: participation is voluntary and requires informed consent.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "During a study at another site, a participant's full name appears on an open list. What should the student do?",
        "options": {
          "option:rtg-2026:m31:aula-05:rt:a": "Copy the list to double-check the names",
          "option:rtg-2026:m31:aula-05:rt:b": "Edit the list on your own to fix it",
          "option:rtg-2026:m31:aula-05:rt:c": "Mention it to the participant at check-in",
          "option:rtg-2026:m31:aula-05:rt:d": "Keep it private and alert the research team"
        },
        "feedback": {
          "correct": "Correct: do not share the list and report the issue to the research team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m31:aula-06": {
      "hook": "Finish the sentence: radiation intensity drops with...",
      "guided": {
        "prompt": "What happens to radiation intensity as someone moves farther from the source?",
        "options": {
          "option:rtg-2026:m31:aula-06:rg:a": "It drops, so the operator stays back from the beam",
          "option:rtg-2026:m31:aula-06:rg:b": "It rises, so the barrier rope stays near the beam",
          "option:rtg-2026:m31:aula-06:rg:c": "It stays the same, and only exposure time matters",
          "option:rtg-2026:m31:aula-06:rg:d": "It disappears all at once past a fixed line"
        },
        "feedback": {
          "correct": "Correct: intensity decreases with distance.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A stone statue will be x-rayed in a studio. Which rule from this lesson still applies?",
        "options": {
          "option:rtg-2026:m31:aula-06:rt:a": "A statue needs no restricted area set up around it",
          "option:rtg-2026:m31:aula-06:rt:b": "The operator stands beside the statue during exposure",
          "option:rtg-2026:m31:aula-06:rt:c": "The student decides alone where to set the barrier rope",
          "option:rtg-2026:m31:aula-06:rt:d": "The surrounding area is restricted and operators stay out"
        },
        "feedback": {
          "correct": "Correct: the exact same safety rule applies to another object.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
