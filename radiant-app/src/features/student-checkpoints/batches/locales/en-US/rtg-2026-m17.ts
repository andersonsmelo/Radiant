// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M17_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m17",
  "unitId": "unit:rtg-2026:m17",
  "contentVersion": "rtg-2026-m17-v1",
  "locale": "en-US",
  "materialSha256": "28473739af09997bcc585963681bb6c3ee1ba722fb6ffb8d6601a768b8980b1b",
  "presentation": {
    "title": "Patient Safety in the Imaging Room",
    "description": "Bring safety into the imaging room: failed ID checks, falls and transfers, cleaning between patients, and warning signs—always recognizing, pausing, and calling the team.",
    "unitTitle": "Patient Safety in the Imaging Room",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Patient Safety in the Imaging Room."
    }
  },
  "activities": {
    "activity:rtg-2026:m17:aula-01": {
      "step:rtg-2026:m17:aula-01:abertura": {
        "kind": "presentation",
        "title": "When Identification Fails",
        "body": "Today you will learn to pause and call the team when an ID check does not match or the patient cannot respond.",
        "dialogue": {
          "setting": "Simulated CT room",
          "lines": [
            {
              "text": "Mr. Jorge arrived on a stretcher, very drowsy. His wristband matches the order sheet, but he only mumbles when I call him."
            },
            {
              "text": "So we already know who he is, right? The name on the wristband is the same as the order."
            },
            {
              "text": "When the person can't respond, what part of the ID check is missing?"
            }
          ]
        }
      },
      "step:rtg-2026:m17:aula-01:conceito": {
        "kind": "presentation",
        "title": "When the patient cannot confirm",
        "body": "A routine ID check asks the patient to state their full name and date of birth so you can compare them with the wristband. That check depends on their response. When the patient is drowsy, unresponsive, or missing a wristband, the check is incomplete. A name sign above the bed does not replace it, because signs can be wrong. The facility defines how to verify identity in these cases: you pause, describe what is missing, and call the team. Identity is verified before every procedure, not only at reception.",
        "keyPoints": [
          "Without a response or a wristband, the ID check is incomplete.",
          "The facility defines how to verify a patient who cannot respond."
        ]
      },
      "interaction:rtg-2026:m17:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the simulated reception area, two patients with the last name Lima are waiting side by side. Which check tells them apart?",
        "help": "Think about the identifiers only that specific person can give about themselves.",
        "feedback": {
          "correct": "Both identifiers, compared against each patient's wristband, tell the two patients apart.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the simulated reception area, two patients with the last name Lima are waiting side by side. Which check tells them apart?",
        "options": {
          "option:rtg-2026:m17:aula-01:i1:a": {
            "label": "Call out \"Ms. Lima\" and see who stands up first",
            "explanation": "Whoever stands up first could be the other Ms. Lima: calling only the last name does not separate them."
          },
          "option:rtg-2026:m17:aula-01:i1:b": {
            "label": "Ask each for full name and birth date, then match the wristband",
            "explanation": "Both identifiers, compared against each patient's wristband, tell the two patients apart."
          },
          "option:rtg-2026:m17:aula-01:i1:c": {
            "label": "Call the one who arrived first, since the queue runs in order",
            "explanation": "Arrival order does not verify identity: the check relies on the patient's own identifiers."
          },
          "option:rtg-2026:m17:aula-01:i1:d": {
            "label": "Ask one patient to confirm the other patient's last name",
            "explanation": "One patient cannot confirm another's identity: each person must be verified using their own details."
          }
        }
      },
      "interaction:rtg-2026:m17:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label the four sources used in an ID check by tapping a tag and its spot in the scene.",
        "help": "Start with what is attached directly to the patient.",
        "feedback": {
          "correct": "That is it: wristband, order, screen, and the patient's spoken response are cross-checked, while the bedside sign is left out.",
          "incorrect": "One or more tags are in the wrong spot: try again, thinking about what each source tells you about the patient."
        },
        "prompt": "Label the four sources used in an ID check by tapping a tag and its spot in the scene.",
        "points": {
          "point:rtg-2026:m17:aula-01:i2:1": "the short blue band on the lying person's arm",
          "point:rtg-2026:m17:aula-01:i2:2": "a lined sheet held by the standing staff member",
          "point:rtg-2026:m17:aula-01:i2:3": "top right, the blue display mounted on a stand",
          "point:rtg-2026:m17:aula-01:i2:4": "on the left, the round head resting on the stretcher"
        },
        "labels": {
          "label:rtg-2026:m17:aula-01:i2:4": "Spoken response",
          "label:rtg-2026:m17:aula-01:i2:1": "ID wristband",
          "label:rtg-2026:m17:aula-01:i2:2": "Printed order",
          "label:rtg-2026:m17:aula-01:i2:3": "On-screen record",
          "label:rtg-2026:m17:aula-01:i2:5": "Bedside name sign"
        }
      },
      "interaction:rtg-2026:m17:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda is in the room with you. Help her decide what to do about Mr. Jorge, who arrived drowsy and does not answer his name.",
        "help": "Think about who decides how to verify identity when the patient cannot answer.",
        "feedback": {
          "correct": "Nice work: without the patient's response, you pause and let the team verify identity under facility policy.",
          "incorrect": "Review each turn: when the ID check is incomplete, someone else's word does not replace it and the team must be called."
        },
        "prompt": "Duda is in the room with you. Help her decide what to do about Mr. Jorge, who arrived drowsy and does not answer his name.",
        "turns": {
          "turn:rtg-2026:m17:aula-01:i3:1": {
            "line": "Mr. Jorge is drowsy and just mumbles. His wristband matches the sheet. Can I start the exam?",
            "options": {
              "option:rtg-2026:m17:aula-01:i3:1a": {
                "label": "Go ahead, the wristband and the order already tell us who he is.",
                "reply": "Okay, I will move him to the table now."
              },
              "option:rtg-2026:m17:aula-01:i3:1b": {
                "label": "Go ahead, as long as he mumbles something when you call his name.",
                "reply": "I will call his name and see if he mumbles."
              },
              "option:rtg-2026:m17:aula-01:i3:1c": {
                "label": "Not yet: we still need his response, so let's call for support.",
                "reply": "Got it, I will notify the team and wait for guidance."
              }
            }
          },
          "turn:rtg-2026:m17:aula-01:i3:2": {
            "line": "His companion says, \"Yes, that's Jorge, go ahead with the exam.\" What do we tell her?",
            "options": {
              "option:rtg-2026:m17:aula-01:i3:2a": {
                "label": "Thank her and say the team handles the ID check.",
                "reply": "Sure, we will wait for the team."
              },
              "option:rtg-2026:m17:aula-01:i3:2b": {
                "label": "Take her word for it and start, since she knows the patient well.",
                "reply": "Let's start the exam now, then."
              },
              "option:rtg-2026:m17:aula-01:i3:2c": {
                "label": "Ask her to write his name on the imaging order sheet and sign it.",
                "reply": "I will grab a pen so she can write it down."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m17:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each arrival scenario into the group it belongs to.",
        "help": "Look at whether the patient can respond and whether the wristband is present and matches.",
        "feedback": {
          "correct": "You separated complete ID checks from situations that require calling the team.",
          "incorrect": "Ask of each case: are both sides of the ID check complete, or is something missing or mismatched?"
        },
        "prompt": "Sort each arrival scenario into the group it belongs to.",
        "categories": {
          "group:rtg-2026:m17:aula-01:i4:a": "Verify and proceed",
          "group:rtg-2026:m17:aula-01:i4:b": "Pause and call team"
        },
        "items": {
          "item:rtg-2026:m17:aula-01:i4:5": "Last name on wristband differs from the imaging order",
          "item:rtg-2026:m17:aula-01:i4:4": "Patient's wrist has no wristband on it",
          "item:rtg-2026:m17:aula-01:i4:2": "Patient checked at reception, now ready to start exam",
          "item:rtg-2026:m17:aula-01:i4:1": "Patient states name and birth date matching wristband",
          "item:rtg-2026:m17:aula-01:i4:3": "Drowsy patient who cannot answer questions"
        }
      },
      "interaction:rtg-2026:m17:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: A sleeping patient arrives on a stretcher for a simulated MRI. Judge each statement about verifying her identity.",
        "help": "For each statement, ask whether it completes the ID check or only seems to.",
        "feedback": {
          "correct": "You treated an incomplete ID check as a reason to pause rather than guess.",
          "incorrect": "Reread the concept: the check only closes with the patient and wristband together, and doubts go to the team."
        },
        "prompt": "A sleeping patient arrives on a stretcher for a simulated MRI. Judge each statement about verifying her identity.",
        "statements": {
          "statement:rtg-2026:m17:aula-01:i5:1": {
            "text": "Matching the wristband to the order sheet completes the check even without her response.",
            "explanation": "The part that relies on the patient is missing: without it, describe what is missing and call the team."
          },
          "statement:rtg-2026:m17:aula-01:i5:2": {
            "text": "When the patient cannot respond, describe what is missing and call the team.",
            "explanation": "Describing what is missing and calling for support is the right action when the check is incomplete."
          },
          "statement:rtg-2026:m17:aula-01:i5:3": {
            "text": "The name card clipped to the stretcher counts as proof of who is lying there.",
            "explanation": "A name card on a stretcher or bed can be wrong: it never replaces checking the patient and wristband."
          },
          "statement:rtg-2026:m17:aula-01:i5:4": {
            "text": "Even if checked earlier, the patient is verified again before the procedure.",
            "explanation": "Identity is confirmed before every procedure, not only at initial check-in."
          }
        }
      },
      "step:rtg-2026:m17:aula-01:fecho": {
        "kind": "presentation",
        "title": "You know when an ID check fails",
        "body": "Now you recognize when a patient cannot respond or lacks a wristband, know that bedside signs and bystanders do not replace verification, and call the team instead of assuming.",
        "dialogue": {
          "lines": [
            {
              "text": "Pausing to verify takes a minute. Assuming can cost far more."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m17:aula-02": {
      "step:rtg-2026:m17:aula-02:abertura": {
        "kind": "presentation",
        "title": "Before Anyone Falls",
        "body": "Today you will learn to spot fall hazards in the imaging room and fix what is within your role before moving the patient.",
        "dialogue": {
          "setting": "Imaging room, before a transfer",
          "lines": [
            {
              "text": "Ms. Marta is moving from the stretcher to the table. I was about to ask her to get up."
            },
            {
              "text": "Hold on. Check the room before you check her. What is unlocked, slippery, or pulled tight?"
            },
            {
              "text": "A fall almost always starts before anyone moves. Where are the warning signs?"
            }
          ]
        }
      },
      "step:rtg-2026:m17:aula-02:conceito": {
        "kind": "presentation",
        "title": "Scan the room before moving",
        "body": "Hospital falls happen when patient factors meet room hazards. Environmental hazards include clutter, tubing or spills on the floor, equipment needing repair, and unlocked wheels. Before moving a patient, scan the room and fix what belongs to your role: lock the wheels and clear obstacles. IV lines, catheters, and drains must stay secure so they do not pull out during movement: if a line is pulled tight, call the team. In this lesson's scene, a locked wheel has its brake block resting down on it.",
        "keyPoints": [
          "Fix environmental hazards before anyone moves.",
          "IV lines, catheters, and drains belong to the team."
        ]
      },
      "interaction:rtg-2026:m17:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Ms. Marta arrives in the room from another department. Which check from the last lesson still applies before any procedure?",
        "help": "Remember what you compare and with whom.",
        "feedback": {
          "correct": "Two spoken identifiers matched against the wristband is the check repeated before every procedure.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Ms. Marta arrives in the room from another department. Which check from the last lesson still applies before any procedure?",
        "options": {
          "option:rtg-2026:m17:aula-02:i1:a": {
            "label": "Check the name printed on the sign above her bed",
            "explanation": "A bedside sign can be wrong, so it does not count as an ID check."
          },
          "option:rtg-2026:m17:aula-02:i1:b": {
            "label": "Match her spoken name and birth date with her wristband",
            "explanation": "Two spoken identifiers matched against the wristband is the check repeated before every procedure."
          },
          "option:rtg-2026:m17:aula-02:i1:c": {
            "label": "Rely on the ID check done at reception and proceed",
            "explanation": "Verifying before each procedure is the rule: reception check-in alone is not enough."
          },
          "option:rtg-2026:m17:aula-02:i1:d": {
            "label": "Ask her companion to state her name and move ahead",
            "explanation": "A companion's word does not replace verifying the patient and wristband."
          }
        }
      },
      "interaction:rtg-2026:m17:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each room finding: something you fix right now or something that needs the team.",
        "help": "Anything attached to the patient's body is not yours to adjust.",
        "feedback": {
          "correct": "You separated room hazards you can clear from lines and drains attached to the patient.",
          "incorrect": "Ask of each item: is it part of the room you can fix, or is it connected to the patient?"
        },
        "prompt": "Sort each room finding: something you fix right now or something that needs the team.",
        "categories": {
          "group:rtg-2026:m17:aula-02:i2:a": "Fix it myself",
          "group:rtg-2026:m17:aula-02:i2:b": "Call the team"
        },
        "items": {
          "item:rtg-2026:m17:aula-02:i2:3": "Spilled liquid on the floor beside the table",
          "item:rtg-2026:m17:aula-02:i2:5": "Catheter bag lying on the floor, still attached",
          "item:rtg-2026:m17:aula-02:i2:1": "Unlocked stretcher wheel next to the table",
          "item:rtg-2026:m17:aula-02:i2:2": "Chair sitting between the stretcher and table",
          "item:rtg-2026:m17:aula-02:i2:4": "Surgical drain clipped to the stretcher rail"
        }
      },
      "interaction:rtg-2026:m17:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the sentence using words from the bank.",
        "help": "One part is your room check, and the other belongs to the people managing medical lines.",
        "feedback": {
          "correct": "Exactly: locking the wheels is your job, and handling the IV line belongs to the team.",
          "incorrect": "Think about what keeps the stretcher steady and who manages lines attached to the patient."
        },
        "prompt": "Complete the sentence using words from the bank.",
        "segments": [
          "The stretcher wheels stay ",
          ", and a tight IV line means you call the ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m17:aula-02:i3:1": "locked",
          "token:rtg-2026:m17:aula-02:i3:4": "patient",
          "token:rtg-2026:m17:aula-02:i3:3": "unlocked",
          "token:rtg-2026:m17:aula-02:i3:5": "room",
          "token:rtg-2026:m17:aula-02:i3:2": "team"
        }
      },
      "interaction:rtg-2026:m17:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Spot the risks: The stretcher is beside the table. Tap every hazard that could cause a fall or tug on a line.",
        "help": "Look for what can roll under weight and what could pull out of the patient's arm.",
        "feedback": {
          "correct": "You spotted both hazards and left the safe items unmarked.",
          "incorrect": "Look over the scene again: either a hazard was missed or a safe item was selected."
        },
        "prompt": "The stretcher is beside the table. Tap every hazard that could cause a fall or tug on a line.",
        "regions": {
          "region:rtg-2026:m17:aula-02:i4:1": {
            "label": "Stretcher wheel with blue block down",
            "explanation": "With the block resting down, this wheel is locked: the stretcher will not roll away when weight shifts."
          },
          "region:rtg-2026:m17:aula-02:i4:2": {
            "label": "Stretcher wheel with blue block raised",
            "explanation": "With the block raised, this wheel is unlocked: the stretcher can slide away when the patient leans on it."
          },
          "region:rtg-2026:m17:aula-02:i4:3": {
            "label": "Transfer board against table pedestal",
            "explanation": "Resting against the pedestal and out of the walkway, the board is not in the way: it is used only if the facility method calls for it."
          },
          "region:rtg-2026:m17:aula-02:i4:4": {
            "label": "IV line pulled tight toward the patient",
            "explanation": "A tight IV line can dislodge the access when the patient moves: alert the team without touching the line."
          }
        }
      },
      "interaction:rtg-2026:m17:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: Mr. Jorge is on a stretcher, ready to move to the CT table. Select all actions within your role before any movement.",
        "help": "Separate what belongs to the room from what belongs to the patient.",
        "feedback": {
          "correct": "You selected the room checks within your role and left the IV line and movement to the team.",
          "incorrect": "Reread the concept: you prepare the room, while patient lines and the move itself belong to the team."
        },
        "prompt": "Mr. Jorge is on a stretcher, ready to move to the CT table. Select all actions within your role before any movement.",
        "options": {
          "option:rtg-2026:m17:aula-02:i5:a": {
            "label": "Ask him to stand up on his own to save time",
            "explanation": "Having him get up alone raises fall risk: movement starts only with the team."
          },
          "option:rtg-2026:m17:aula-02:i5:b": {
            "label": "Disconnect the IV line from his arm to ease the move",
            "explanation": "Disconnecting IV access is outside a student's role: the team manages the line."
          },
          "option:rtg-2026:m17:aula-02:i5:c": {
            "label": "Lock the stretcher wheels before anyone puts weight on it",
            "explanation": "Locked wheels keep the stretcher steady when he shifts his weight."
          },
          "option:rtg-2026:m17:aula-02:i5:d": {
            "label": "Start the transfer before the rest of the team arrives",
            "explanation": "Transfers begin only with the team present: moving alone leaves the patient unsupported."
          },
          "option:rtg-2026:m17:aula-02:i5:e": {
            "label": "Clear any obstacles lying on the floor in the path",
            "explanation": "Removing clutter and trip hazards is part of your room safety check."
          },
          "option:rtg-2026:m17:aula-02:i5:f": {
            "label": "Alert the team if the IV tubing is pulled tight",
            "explanation": "Tight tubing can tug on the IV site, and the team is responsible for adjusting it."
          }
        }
      },
      "step:rtg-2026:m17:aula-02:fecho": {
        "kind": "presentation",
        "title": "You scan the room before moving",
        "body": "Now you spot unlocked wheels, clutter, floor spills, and tight lines, fix what belongs to your role, and call the team whenever a hazard involves something attached to the patient.",
        "dialogue": {
          "lines": [
            {
              "text": "The easiest fall to prevent is the one the room was about to cause."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m17:aula-03": {
      "step:rtg-2026:m17:aula-03:abertura": {
        "kind": "presentation",
        "title": "Moving from Stretcher to Table",
        "body": "Today you will learn to put the steps of a team transfer in order while checking wheels, lines, and IV access.",
        "dialogue": {
          "setting": "CT room, time for the transfer",
          "lines": [
            {
              "text": "Today the transfer team is you, Caio, and Duda. I will just observe."
            },
            {
              "text": "Ms. Marta has an IV line in her arm and wants to help scoot over. Who calls the count?"
            },
            {
              "text": "Before anyone counts: what does each person check, and in what order?"
            }
          ]
        }
      },
      "step:rtg-2026:m17:aula-03:conceito": {
        "kind": "presentation",
        "title": "Transfers are teamwork",
        "body": "Moving a patient from stretcher to table is a team effort: the facility defines the method and how many staff are needed. In the order taught here: explain what will happen and agree on the count, lock the stretcher wheels, verify with the team that IV lines and catheters are secure and clear, slide together on the count, and check the patient's comfort afterward. When used, a transfer board bridges the gap between stretcher and table.",
        "keyPoints": [
          "Never alone: the team moves the patient together.",
          "Wheels locked and lines secure before the slide."
        ]
      },
      "interaction:rtg-2026:m17:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the last lesson, which situation in the scene could pull out the IV access when the patient moves?",
        "help": "Recall which hazard from the previous scene you reported to the team.",
        "feedback": {
          "correct": "A tight IV line can dislodge the access, which is why the team adjusts it before movement.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the last lesson, which situation in the scene could pull out the IV access when the patient moves?",
        "options": {
          "option:rtg-2026:m17:aula-03:i1:a": {
            "label": "A locked stretcher wheel parked beside the exam table",
            "explanation": "A locked wheel keeps the stretcher steady and does not tug on the IV line."
          },
          "option:rtg-2026:m17:aula-03:i1:b": {
            "label": "An IV line stretched tight toward the patient's arm",
            "explanation": "A tight IV line can dislodge the access, which is why the team adjusts it before movement."
          },
          "option:rtg-2026:m17:aula-03:i1:c": {
            "label": "A transfer board stored upright against the pedestal",
            "explanation": "A stored transfer board is not connected to the patient and does not affect the IV line."
          },
          "option:rtg-2026:m17:aula-03:i1:d": {
            "label": "A lowered stretcher side rail next to the patient",
            "explanation": "The side rail is not attached to the IV access in her arm."
          }
        }
      },
      "interaction:rtg-2026:m17:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the stretcher-to-table transfer steps in the order taught in this lesson.",
        "help": "The slide can only happen once everything else is ready.",
        "feedback": {
          "correct": "You got the sequence: explain and agree on the count, lock wheels, check lines, slide together, and check comfort.",
          "incorrect": "Review the sequence: the slide happens only after explaining, locking wheels, and checking lines."
        },
        "prompt": "Put the stretcher-to-table transfer steps in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:m17:aula-03:i2:4": "Slide the patient together on the agreed count",
          "item:rtg-2026:m17:aula-03:i2:5": "Position the patient on the table and check their comfort",
          "item:rtg-2026:m17:aula-03:i2:2": "Lock the stretcher wheels",
          "item:rtg-2026:m17:aula-03:i2:1": "Explain what will happen to the patient and agree on the count with the team",
          "item:rtg-2026:m17:aula-03:i2:3": "Check with the team that IV lines and catheters are secure and clear"
        }
      },
      "interaction:rtg-2026:m17:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: The team is ready to slide. Tap the stretcher wheel that is not locked yet.",
        "help": "Compare how the brake block sits on each wheel.",
        "feedback": {
          "correct": "Good eye: that wheel's block is raised, meaning it is unlocked and must be locked before sliding.",
          "incorrect": "Compare both wheels: one has the brake block resting down, and the other does not."
        },
        "prompt": "The team is ready to slide. Tap the stretcher wheel that is not locked yet.",
        "regions": {
          "region:rtg-2026:m17:aula-03:i3:1": "Wheel under the head of the stretcher",
          "region:rtg-2026:m17:aula-03:i3:2": "Wheel at the foot end of the stretcher",
          "region:rtg-2026:m17:aula-03:i3:3": "Gap between stretcher and table",
          "region:rtg-2026:m17:aula-03:i3:4": "Transfer board"
        }
      },
      "interaction:rtg-2026:m17:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do before sliding?",
        "help": "Who handles the IV line, and what happens before the slide starts?",
        "feedback": {
          "correct": "Pausing and speaking up lets the team adjust the line safely before anyone slides.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do before sliding?",
        "context": "The team is ready, and you are about to slide Ms. Marta onto the table. You notice her IV line is pulled tight between the pole and her arm. Nobody has mentioned it. Caio is on the opposite side of the stretcher.",
        "options": {
          "option:rtg-2026:m17:aula-03:i4:a": {
            "label": "Slide quickly before the patient notices the tight line",
            "explanation": "Sliding with a tight line can pull out the IV access, and deciding to proceed anyway is not safe."
          },
          "option:rtg-2026:m17:aula-03:i4:b": {
            "label": "Disconnect the line from Ms. Marta's arm to make it easier",
            "explanation": "Disconnecting IV access is outside a student's role: the team manages the line."
          },
          "option:rtg-2026:m17:aula-03:i4:c": {
            "label": "Ask the patient to hold the IV tubing with her free hand",
            "explanation": "Handing the problem to the patient does not fix the tension or remove the risk."
          },
          "option:rtg-2026:m17:aula-03:i4:d": {
            "label": "Call a pause and alert the team to the tight IV line",
            "explanation": "Pausing and speaking up lets the team adjust the line safely before anyone slides."
          }
        }
      },
      "interaction:rtg-2026:m17:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Ms. Marta is on the table and the exam is done. Judge each statement about transferring her back to the stretcher.",
        "help": "Do the precautions from the first transfer still apply on the return?",
        "feedback": {
          "correct": "You kept the same precautions and teamwork on the return transfer too.",
          "incorrect": "Reread the concept: the rules for moving onto the table apply on the way back, and transfers are never solo."
        },
        "prompt": "Ms. Marta is on the table and the exam is done. Judge each statement about transferring her back to the stretcher.",
        "statements": {
          "statement:rtg-2026:m17:aula-03:i5:1": {
            "text": "On the return transfer, the stretcher wheels need to be locked again.",
            "explanation": "The stretcher must be locked on the way back too, before any weight shifts."
          },
          "statement:rtg-2026:m17:aula-03:i5:2": {
            "text": "Because she already moved once, the return slide skips explaining what will happen.",
            "explanation": "Explaining before every move applies on the return too: the patient still needs to know what is coming."
          },
          "statement:rtg-2026:m17:aula-03:i5:3": {
            "text": "If the team is short a person, the student slides the patient alone to stay on schedule.",
            "explanation": "Transfers are team efforts: when short-staffed, wait and call for help."
          },
          "statement:rtg-2026:m17:aula-03:i5:4": {
            "text": "If staff or equipment required by facility method are missing, the transfer waits for the team.",
            "explanation": "Waiting and calling for support prevents improvised moves that cause injuries."
          }
        }
      },
      "step:rtg-2026:m17:aula-03:fecho": {
        "kind": "presentation",
        "title": "You know the transfer sequence",
        "body": "Now you sequence a team transfer, lock the wheels, check lines with the team before sliding, and call a pause whenever staff or equipment are not ready.",
        "dialogue": {
          "lines": [
            {
              "text": "Rushing is not part of any step in a patient transfer."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m17:aula-04": {
      "step:rtg-2026:m17:aula-04:abertura": {
        "kind": "presentation",
        "title": "Cleaning Between Patients",
        "body": "Today you will learn to identify the imaging room surfaces that cleaning between patients must cover.",
        "dialogue": {
          "setting": "X-ray room, between two patients",
          "lines": [
            {
              "text": "The patient just left. I wipe down the table and we're good to go, right?"
            },
            {
              "text": "The table is just one spot. Think about everything her hands, or yours, touched."
            },
            {
              "text": "Which spots in the room pass from hand to hand between one patient and the next?"
            }
          ]
        }
      },
      "step:rtg-2026:m17:aula-04:conceito": {
        "kind": "presentation",
        "title": "Clean what passed from hand to hand",
        "body": "Between one patient and the next, surfaces are cleaned after every exam, not only when dirt is visible. Chin rests, upright chest boards, side markers, the x-ray tube, and the image receptor can carry microorganisms to the next patient. Door handles and control console keyboards, which your hands touch after positioning, also belong in the routine. The facility defines the disinfectant and required contact time: follow the protocol, not the smell or the rush.",
        "keyPoints": [
          "Clean between every patient, not only when dirt is visible.",
          "The facility defines the product and contact time."
        ]
      },
      "interaction:rtg-2026:m17:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: The transfer board touched the previous patient during the move. Before using it for the next patient, what does it need?",
        "help": "Think about what happens to any surface a patient touches.",
        "feedback": {
          "correct": "Any surface that contacted a patient is cleaned between patients under facility protocol.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "The transfer board touched the previous patient during the move. Before using it for the next patient, what does it need?",
        "options": {
          "option:rtg-2026:m17:aula-04:i1:a": {
            "label": "Nothing, because the board only slides and makes no real contact",
            "explanation": "The transfer board touches the patient: any contact surface goes into the cleaning routine."
          },
          "option:rtg-2026:m17:aula-04:i1:b": {
            "label": "Cleaning like other contact surfaces, following facility protocol",
            "explanation": "Any surface that contacted a patient is cleaned between patients under facility protocol."
          },
          "option:rtg-2026:m17:aula-04:i1:c": {
            "label": "Flipping it over so the next patient lies on the other side",
            "explanation": "Flipping the board removes nothing: cleaning is what breaks transmission."
          },
          "option:rtg-2026:m17:aula-04:i1:d": {
            "label": "Waiting until the end of the shift to clean all room surfaces",
            "explanation": "Waiting until shift end carries contamination from one patient to the next."
          }
        }
      },
      "interaction:rtg-2026:m17:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: Mr. Jorge had an upright x-ray while holding on with his hands, then another lying down. Tap the two surfaces he touched directly that must be cleaned.",
        "help": "Trace his path in the room: upright first, then lying down.",
        "feedback": {
          "correct": "Spot on: the upright receptor handgrip and exam table had direct patient contact and must be cleaned.",
          "incorrect": "Look for where his hands gripped while upright and where his body rested while lying down."
        },
        "prompt": "Mr. Jorge had an upright x-ray while holding on with his hands, then another lying down. Tap the two surfaces he touched directly that must be cleaned.",
        "regions": {
          "region:rtg-2026:m17:aula-04:i2:1": "Door handle",
          "region:rtg-2026:m17:aula-04:i2:2": "Upright receptor handgrip",
          "region:rtg-2026:m17:aula-04:i2:3": "Exam table",
          "region:rtg-2026:m17:aula-04:i2:4": "X-ray tube handle",
          "region:rtg-2026:m17:aula-04:i2:5": "Console keyboard"
        }
      },
      "interaction:rtg-2026:m17:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each surface by who typically touches it during an exam.",
        "help": "Picture where the patient's hands and your own hands go.",
        "feedback": {
          "correct": "You separated direct patient contact surfaces from high-touch operator surfaces.",
          "incorrect": "Ask of each item: who touches it during the exam, the patient or the person operating the unit?"
        },
        "prompt": "Sort each surface by who typically touches it during an exam.",
        "categories": {
          "group:rtg-2026:m17:aula-04:i3:a": "Touched by patient",
          "group:rtg-2026:m17:aula-04:i3:b": "Touched by operator"
        },
        "items": {
          "item:rtg-2026:m17:aula-04:i3:4": "Control console keyboard",
          "item:rtg-2026:m17:aula-04:i3:2": "Upright receptor grab bar",
          "item:rtg-2026:m17:aula-04:i3:1": "Exam table",
          "item:rtg-2026:m17:aula-04:i3:3": "Chin rest",
          "item:rtg-2026:m17:aula-04:i3:5": "X-ray tube handle"
        }
      },
      "interaction:rtg-2026:m17:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: Select all actions that belong to cleaning the room between one patient and the next.",
        "help": "Think about what applies to every patient and who sets the cleaning product.",
        "feedback": {
          "correct": "You selected the right surfaces and protocol while leaving out shortcuts and guesswork.",
          "incorrect": "Reread the concept: clean between every patient, cover contact surfaces, and follow the facility's product and contact time."
        },
        "prompt": "Select all actions that belong to cleaning the room between one patient and the next.",
        "options": {
          "option:rtg-2026:m17:aula-04:i4:a": {
            "label": "Clean only when there is visible soil or smudges",
            "explanation": "Cleaning applies between every patient, and contamination is not always visible."
          },
          "option:rtg-2026:m17:aula-04:i4:b": {
            "label": "Clean the table and any supports the patient touched",
            "explanation": "Patient contact surfaces are at the core of between-patient cleaning."
          },
          "option:rtg-2026:m17:aula-04:i4:c": {
            "label": "Pick whichever cleaner has the strongest smell",
            "explanation": "The disinfectant comes from facility protocol, never from how strong it smells."
          },
          "option:rtg-2026:m17:aula-04:i4:d": {
            "label": "Include door handles and keyboards touched by hands",
            "explanation": "Hands transfer microorganisms to those surfaces, so they belong in the routine."
          },
          "option:rtg-2026:m17:aula-04:i4:e": {
            "label": "Skip cleaning if the previous patient looked healthy",
            "explanation": "Appearance cannot show what a surface carries: cleaning applies to every patient."
          },
          "option:rtg-2026:m17:aula-04:i4:f": {
            "label": "Use the disinfectant and contact time set by policy",
            "explanation": "The facility defines both the product and contact time, and you follow that protocol."
          }
        }
      },
      "interaction:rtg-2026:m17:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: In an ultrasound room, one transducer has been used on several patients. Judge each statement.",
        "help": "The principle is the same as the table: contact, cleaning, protocol.",
        "feedback": {
          "correct": "You applied the between-patient cleaning principle to a different modality.",
          "incorrect": "Reread the concept: patient contact calls for cleaning between exams using facility protocol."
        },
        "prompt": "In an ultrasound room, one transducer has been used on several patients. Judge each statement.",
        "statements": {
          "statement:rtg-2026:m17:aula-04:i5:1": {
            "text": "The transducer goes through cleaning and disinfection after every exam.",
            "explanation": "The transducer contacts the patient directly, so it is cleaned after every exam."
          },
          "statement:rtg-2026:m17:aula-04:i5:2": {
            "text": "A multi-patient gel bottle cannot carry contamination because ultrasound gel is clean.",
            "explanation": "Multi-patient gel bottles can transmit infection, so they also require infection-control care."
          },
          "statement:rtg-2026:m17:aula-04:i5:3": {
            "text": "The facility defines the cleaning product and contact time for the transducer.",
            "explanation": "Just like other surfaces, facility protocol defines the product and contact time."
          }
        }
      },
      "step:rtg-2026:m17:aula-04:fecho": {
        "kind": "presentation",
        "title": "You know what cleaning must cover",
        "body": "Now you identify contact surfaces, including what your own hands touch, clean between every patient, and follow the disinfectant and contact time set by the facility.",
        "dialogue": {
          "lines": [
            {
              "text": "A truly clean room is one the next patient never has to worry about."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m17:aula-05": {
      "step:rtg-2026:m17:aula-05:abertura": {
        "kind": "presentation",
        "title": "Warning Signs in the Room",
        "body": "Today you will learn to recognize a warning sign, stop the exam, call for help, and locate each emergency resource in the room.",
        "dialogue": {
          "setting": "CT control room",
          "lines": [
            {
              "text": "Halfway through the scan, Mr. Jorge stopped answering over the intercom."
            },
            {
              "text": "From the control room you can barely see his face. What else tells you something changed?"
            },
            {
              "text": "And if you need help right now, do you know where each item is?"
            }
          ]
        }
      },
      "step:rtg-2026:m17:aula-05:conceito": {
        "kind": "presentation",
        "title": "Recognize, stop, and call",
        "body": "Certain signs require calling the team immediately: sudden loss of consciousness or collapse, a seizure, new shortness of breath, sudden skin color change such as pallor, and uncontrolled bleeding. You recognize the sign, stop the exam, and call: you do not assess vital signs or treat. At many facilities, anyone present can activate the team using the posted number. Know the room before you need it: exit door, call button, phone with posted emergency numbers, oxygen outlet, and crash cart. The team uses the oxygen and crash cart.",
        "keyPoints": [
          "Any warning sign: stop and call for help.",
          "You know where resources are; the team operates them."
        ]
      },
      "interaction:rtg-2026:m17:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Lying on the stretcher, Ms. Marta suddenly goes limp and stops answering her name. Which principle from this unit applies now?",
        "help": "Think back to what you did when an ID check did not match.",
        "feedback": {
          "correct": "Stopping, describing what you saw, and calling the team is the right action whenever something exceeds your role.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Lying on the stretcher, Ms. Marta suddenly goes limp and stops answering her name. Which principle from this unit applies now?",
        "options": {
          "option:rtg-2026:m17:aula-05:i1:a": {
            "label": "Continue the exam because her wristband already matched",
            "explanation": "A verified wristband does not address an acute change in her condition."
          },
          "option:rtg-2026:m17:aula-05:i1:b": {
            "label": "Stop, describe what you observed, and call the team",
            "explanation": "Stopping, describing what you saw, and calling the team is the right action whenever something exceeds your role."
          },
          "option:rtg-2026:m17:aula-05:i1:c": {
            "label": "Lift the patient upright to see if she perks back up",
            "explanation": "Moving a patient alone is outside a student's role and can increase the risk of harm."
          },
          "option:rtg-2026:m17:aula-05:i1:d": {
            "label": "Wait a few minutes quietly to see if the spell passes",
            "explanation": "Waiting without calling delays the help the patient needs."
          }
        }
      },
      "interaction:rtg-2026:m17:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label the five resources along the imaging room wall by tapping a tag and its spot.",
        "help": "Think about what each item does and how it typically appears on a hospital wall.",
        "feedback": {
          "correct": "Nicely done: you know how to summon help and where the team's emergency equipment is kept.",
          "incorrect": "One or more tags are misplaced: check what each item looks like and what it is used for."
        },
        "prompt": "Label the five resources along the imaging room wall by tapping a tag and its spot.",
        "points": {
          "point:rtg-2026:m17:aula-05:i2:1": "on the left, the tall opening with a yellow arrow above",
          "point:rtg-2026:m17:aula-05:i2:2": "on the floor, wheeled drawers with a blue unit on top",
          "point:rtg-2026:m17:aula-05:i2:3": "on the wall, the square panel with a green circle inside",
          "point:rtg-2026:m17:aula-05:i2:4": "up high, the yellow disc with a hanging pull cord",
          "point:rtg-2026:m17:aula-05:i2:5": "on the right, the wall-mounted keypad handset"
        },
        "labels": {
          "label:rtg-2026:m17:aula-05:i2:4": "Call button",
          "label:rtg-2026:m17:aula-05:i2:2": "Crash cart",
          "label:rtg-2026:m17:aula-05:i2:1": "Exit door",
          "label:rtg-2026:m17:aula-05:i2:3": "Oxygen outlet",
          "label:rtg-2026:m17:aula-05:i2:6": "Fire extinguisher",
          "label:rtg-2026:m17:aula-05:i2:5": "Telephone"
        }
      },
      "interaction:rtg-2026:m17:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Rapid round: Mark true or false for each statement about warning signs and calling for help.",
        "help": "Read each statement carefully before answering.",
        "feedback": {
          "correct": "You separated what triggers an immediate call from actions outside a student's role.",
          "incorrect": "Review the statements: each note explains what triggers a call and what stays with the team."
        },
        "prompt": "Mark true or false for each statement about warning signs and calling for help.",
        "statements": {
          "statement:rtg-2026:m17:aula-05:i3:1": {
            "text": "Calling for help via the posted number is not restricted to physicians.",
            "explanation": "Where the emergency number is posted for everyone, anyone in the room can activate the team."
          },
          "statement:rtg-2026:m17:aula-05:i3:2": {
            "text": "If a patient looks about to faint, wait a few minutes to see if it passes.",
            "explanation": "Waiting delays care: a warning sign requires calling right away."
          },
          "statement:rtg-2026:m17:aula-05:i3:3": {
            "text": "Sudden loss of consciousness is a warning sign that calls for the team.",
            "explanation": "Loss of consciousness is a clear trigger to stop and call the team."
          },
          "statement:rtg-2026:m17:aula-05:i3:4": {
            "text": "The student uses the crash cart to treat the patient in the room.",
            "explanation": "The crash cart belongs to the emergency team: you recognize, stop, and call without treating."
          },
          "statement:rtg-2026:m17:aula-05:i3:5": {
            "text": "You check vital signs yourself and decide whether the exam goes on.",
            "explanation": "Assessing vital signs and deciding whether to continue belongs to the team, not the student."
          },
          "statement:rtg-2026:m17:aula-05:i3:6": {
            "text": "A sudden change in skin color is a sign to alert the team.",
            "explanation": "Sudden pallor or color change is one of the warning signs that requires calling."
          },
          "statement:rtg-2026:m17:aula-05:i3:7": {
            "text": "Uncontrolled bleeding is a warning sign that calls for the team.",
            "explanation": "Bleeding that will not stop is among the signs that require an immediate call."
          },
          "statement:rtg-2026:m17:aula-05:i3:8": {
            "text": "New shortness of breath is a minor discomfort that needs no alert.",
            "explanation": "New shortness of breath is a warning sign that requires calling the team."
          }
        }
      },
      "interaction:rtg-2026:m17:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: In simulated CT, Mr. Jorge suddenly goes limp and stops answering the intercom. Talk through the next steps with Caio at the console.",
        "help": "Who decides if the exam continues, and what facts do you actually know?",
        "feedback": {
          "correct": "Well handled: you stopped the scan, called the team, and reported what you saw without naming a diagnosis.",
          "incorrect": "Review each turn: a warning sign means stopping and calling, and your report sticks to observations rather than a diagnosis."
        },
        "prompt": "In simulated CT, Mr. Jorge suddenly goes limp and stops answering the intercom. Talk through the next steps with Caio at the console.",
        "turns": {
          "turn:rtg-2026:m17:aula-05:i4:1": {
            "line": "Mr. Jorge went limp and isn't answering anymore. There are just a few seconds left in the scan. What do we do?",
            "options": {
              "option:rtg-2026:m17:aula-05:i4:1a": {
                "label": "I'll finish the series, it's just a few seconds, then check him.",
                "reply": "Then I will wait here beside you until the series finishes."
              },
              "option:rtg-2026:m17:aula-05:i4:1b": {
                "label": "I'll stop the scan now and we'll call the team.",
                "reply": "Stopping it now. Can you call the facility's emergency line?"
              },
              "option:rtg-2026:m17:aula-05:i4:1c": {
                "label": "I'll go in and sit him up on the table to see if he responds.",
                "reply": "I will come in with you and help sit him up."
              }
            }
          },
          "turn:rtg-2026:m17:aula-05:i4:2": {
            "line": "The team picked up. What do you tell them?",
            "options": {
              "option:rtg-2026:m17:aula-05:i4:2a": {
                "label": "That he fainted because of low blood pressure.",
                "reply": "I will pass that along to them, then."
              },
              "option:rtg-2026:m17:aula-05:i4:2b": {
                "label": "That we will wait for him to feel better and call back.",
                "reply": "Okay, I will hang up and we can wait."
              },
              "option:rtg-2026:m17:aula-05:i4:2c": {
                "label": "What I saw, when it started, and which room we're in.",
                "reply": "Got it, I will tell them it just happened in room two."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m17:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: In another room, a patient sits on the table, turns pale, and says she feels faint. Select all actions within your role.",
        "help": "Separate what helps the team respond from what is a clinical decision.",
        "feedback": {
          "correct": "You stayed within the student's role: recognize the sign, keep the patient in sight, and call the team.",
          "incorrect": "Reread the concept: you recognize, stop, and call, while assessment and clinical decisions stay with the team."
        },
        "prompt": "In another room, a patient sits on the table, turns pale, and says she feels faint. Select all actions within your role.",
        "options": {
          "option:rtg-2026:m17:aula-05:i5:a": {
            "label": "Give her a cup of water and wait for it to pass",
            "explanation": "Offering water is outside a student's role, and waiting delays the call for help."
          },
          "option:rtg-2026:m17:aula-05:i5:b": {
            "label": "Call the team through the facility channel",
            "explanation": "Calling the team is the essential action when a warning sign appears."
          },
          "option:rtg-2026:m17:aula-05:i5:c": {
            "label": "Continue the exam if she says she feels better",
            "explanation": "Only the clinical team decides whether the exam should continue."
          },
          "option:rtg-2026:m17:aula-05:i5:d": {
            "label": "Stay where you can see her and do not leave her alone",
            "explanation": "Keeping the patient in sight until help arrives is part of safe care."
          },
          "option:rtg-2026:m17:aula-05:i5:e": {
            "label": "Take her blood pressure and decide whether to proceed",
            "explanation": "Measuring vital signs and deciding on the exam belong to the team, not the student."
          },
          "option:rtg-2026:m17:aula-05:i5:f": {
            "label": "Tell the team what you saw and when it began",
            "explanation": "Reporting what happened and when it started helps the responding team immediately."
          }
        }
      },
      "step:rtg-2026:m17:aula-05:fecho": {
        "kind": "presentation",
        "title": "You know how to stop and call",
        "body": "Now you recognize warning signs, stop the exam, call for help through the facility channel, stay with the patient, and know where the team's emergency resources are located.",
        "dialogue": {
          "lines": [
            {
              "text": "Knowing where every item sits helps you summon the right help faster."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m17:aula-06": {
      "step:rtg-2026:m17:aula-06:abertura": {
        "kind": "presentation",
        "title": "A Safe Shift",
        "body": "Today you will bring together ID checks, transfers, cleaning, and warning signs in a new imaging room.",
        "dialogue": {
          "setting": "Simulated shift, unfamiliar imaging room",
          "lines": [
            {
              "text": "Today this room is brand new to you both. I will let the shift run."
            },
            {
              "text": "Our first patient arrives in ten minutes. Check the room before checking the schedule."
            },
            {
              "text": "Which question from each lesson comes into the imaging room with you?"
            }
          ]
        }
      },
      "step:rtg-2026:m17:aula-06:conceito": {
        "kind": "presentation",
        "title": "Five habits, one mindset",
        "body": "A safe shift combines everything from this unit. Once the room is scanned and cleared within your role, the patient arrives: verify who they are, transfer them to the table as a team, and monitor closely for warning signs. Between one patient and the next, clean contact surfaces according to facility protocol. At any point, if something does not match or a warning sign appears, the mindset is the same: recognize, stop, and call. Clinical decisions belong to the team.",
        "keyPoints": [
          "Scan the room, verify ID, transfer as a team, monitor, clean.",
          "Recognize, stop, and call at every stage."
        ]
      },
      "interaction:rtg-2026:m17:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Ms. Marta is on the stretcher and turns pale while you prep the room. What comes first?",
        "help": "Recall what the last lesson asks you to do when a warning sign appears.",
        "feedback": {
          "correct": "Recognizing the sign, calling the team, and staying in sight is your role.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Ms. Marta is on the stretcher and turns pale while you prep the room. What comes first?",
        "options": {
          "option:rtg-2026:m17:aula-06:i1:a": {
            "label": "Finish straightening up the room before checking her",
            "explanation": "Tidying the room never comes ahead of a warning sign."
          },
          "option:rtg-2026:m17:aula-06:i1:b": {
            "label": "Ask her to lie back comfortably and wait a minute",
            "explanation": "Waiting without calling delays needed help."
          },
          "option:rtg-2026:m17:aula-06:i1:c": {
            "label": "Call the team via facility channel and stay in sight",
            "explanation": "Recognizing the sign, calling the team, and staying in sight is your role."
          },
          "option:rtg-2026:m17:aula-06:i1:d": {
            "label": "Check her vital signs and decide about the exam",
            "explanation": "Checking vitals and deciding on the exam belong to the team, not the student."
          }
        }
      },
      "interaction:rtg-2026:m17:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: In this new room, Mr. Jorge loses consciousness on the table. Tap the two wall resources you use to call the team.",
        "help": "Which resources does a student use, and which ones are for the responding team?",
        "feedback": {
          "correct": "That is it: the call button and wall phone summon help, while the crash cart and oxygen stay for the team.",
          "incorrect": "Separate the items you use to call for help from the equipment the team uses once they arrive."
        },
        "prompt": "In this new room, Mr. Jorge loses consciousness on the table. Tap the two wall resources you use to call the team.",
        "regions": {
          "region:rtg-2026:m17:aula-06:i2:1": "Exit door",
          "region:rtg-2026:m17:aula-06:i2:2": "Crash cart",
          "region:rtg-2026:m17:aula-06:i2:3": "Oxygen outlet",
          "region:rtg-2026:m17:aula-06:i2:4": "Call button",
          "region:rtg-2026:m17:aula-06:i2:5": "Wall phone"
        }
      },
      "interaction:rtg-2026:m17:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Ms. Marta just finished her exam on the table and is in a hurry. Guide the conversation safely.",
        "help": "Who handles the transfer, and what do you do when a patient suddenly feels unwell?",
        "feedback": {
          "correct": "Nicely handled: transfers stay a team effort, and dizziness calls for alerting the team and staying with her.",
          "incorrect": "Review each turn: a patient's hurry does not change team transfers, and dizziness calls for notifying the team, not taking measurements."
        },
        "prompt": "Ms. Marta just finished her exam on the table and is in a hurry. Guide the conversation safely.",
        "name": "Ms. Marta",
        "turns": {
          "turn:rtg-2026:m17:aula-06:i3:1": {
            "line": "Are we all done? I can hop down by myself, no need to call anyone.",
            "options": {
              "option:rtg-2026:m17:aula-06:i3:1a": {
                "label": "Sure, you know your own body best, just step down very carefully.",
                "reply": "Then I will get down on my own now."
              },
              "option:rtg-2026:m17:aula-06:i3:1b": {
                "label": "Let's wait for the team with the stretcher wheels locked.",
                "reply": "Okay, I will wait, though I am in a bit of a hurry."
              },
              "option:rtg-2026:m17:aula-06:i3:1c": {
                "label": "If you are in a hurry, I can hold your arm and help you step down.",
                "reply": "Great, go ahead and help me down."
              }
            }
          },
          "turn:rtg-2026:m17:aula-06:i3:2": {
            "line": "You know, I feel a little dizzy now.",
            "options": {
              "option:rtg-2026:m17:aula-06:i3:2a": {
                "label": "I'll call the team now, and you won't be left alone.",
                "reply": "Thank you, I don't want to be alone."
              },
              "option:rtg-2026:m17:aula-06:i3:2b": {
                "label": "It must be the rush: if you get down slowly, it will pass.",
                "reply": "Okay, I will get down slowly."
              },
              "option:rtg-2026:m17:aula-06:i3:2c": {
                "label": "You can check your blood pressure on that cuff over there.",
                "reply": "I will go check it over there, then."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m17:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Order the shift stages as taught in this lesson, from preparing the room to resetting it for the next patient.",
        "help": "Think about what needs to be ready before the patient enters the room.",
        "feedback": {
          "correct": "You built the full shift flow: room scan, ID check, team transfer, monitoring, and cleaning.",
          "incorrect": "Review the sequence: the room is scanned before arrival, and cleaning closes the cycle before the next patient."
        },
        "prompt": "Order the shift stages as taught in this lesson, from preparing the room to resetting it for the next patient.",
        "items": {
          "item:rtg-2026:m17:aula-06:i4:1": "Scan the room and fix what belongs to your role, such as wheels and clutter",
          "item:rtg-2026:m17:aula-06:i4:5": "Clean contact surfaces according to facility protocol",
          "item:rtg-2026:m17:aula-06:i4:4": "Monitor the patient throughout the exam for any warning signs",
          "item:rtg-2026:m17:aula-06:i4:2": "Verify the patient's identity by matching their details with the wristband",
          "item:rtg-2026:m17:aula-06:i4:3": "Transfer the patient to the table as a team with all lines checked"
        }
      },
      "interaction:rtg-2026:m17:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: The shift is running behind and the waiting area is full. Judge each statement about what stays unchanged.",
        "help": "Does running behind let you skip any stage of a safe shift?",
        "feedback": {
          "correct": "You kept every safety habit intact under time pressure and left clinical decisions with the team.",
          "incorrect": "Reread the concept: time pressure does not alter safety habits, and clinical decisions belong to the team."
        },
        "prompt": "The shift is running behind and the waiting area is full. Judge each statement about what stays unchanged.",
        "statements": {
          "statement:rtg-2026:m17:aula-06:i5:1": {
            "text": "When the shift runs far behind, between-patient cleaning can wait until the end of the workday to make up time.",
            "explanation": "Cleaning applies between every patient: running behind never pushes it to the end of the day."
          },
          "statement:rtg-2026:m17:aula-06:i5:2": {
            "text": "A warning sign at any stage calls for the same response: pause and call.",
            "explanation": "Recognizing, pausing, and calling applies during every phase of the shift."
          },
          "statement:rtg-2026:m17:aula-06:i5:3": {
            "text": "When the team is busy, the student waits for support and does not decide on the exam.",
            "explanation": "Decisions belong to the team: the student waits for support and stays with the patient."
          },
          "statement:rtg-2026:m17:aula-06:i5:4": {
            "text": "Identity is verified before every procedure, even when the schedule is behind.",
            "explanation": "Verifying identity before every procedure never depends on the clock."
          }
        }
      },
      "step:rtg-2026:m17:aula-06:fecho": {
        "kind": "presentation",
        "title": "You bring every habit into one shift",
        "body": "Now you scan the room, verify identity, transfer patients as a team, monitor closely, clean between patients, and recognize, stop, and call at any warning sign.",
        "dialogue": {
          "lines": [
            {
              "text": "A safe shift is built out of small pauses at the right moments."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m17:aula-01:c1": {
      "prompt": "Mr. Jorge's companion says, \"That's him, go ahead.\" Mr. Jorge is asleep and has no wristband. What is your role?",
      "options": {
        "option:rtg-2026:m17:aula-01:c1:a": "Start the exam, since someone who knows him confirmed his name",
        "option:rtg-2026:m17:aula-01:c1:b": "Write his name on a blank wristband with the companion's help",
        "option:rtg-2026:m17:aula-01:c1:c": "Pause and notify the team that his wristband and response are missing",
        "option:rtg-2026:m17:aula-01:c1:d": "Wait for the patient to wake up on his own before telling anyone"
      },
      "feedback": {
        "correct": "Describing what is missing and asking for support is the proper step when the ID check is incomplete.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m17:aula-01:c2": {
      "prompt": "In which situation is the ID check complete so you can proceed?",
      "options": {
        "option:rtg-2026:m17:aula-01:c2:a": "Ms. Marta is asleep, and her wristband matches the imaging order",
        "option:rtg-2026:m17:aula-01:c2:b": "A companion gives his name, and Mr. Jorge has no wristband on",
        "option:rtg-2026:m17:aula-01:c2:c": "Mr. Jorge states his name and birth date, matching his wristband",
        "option:rtg-2026:m17:aula-01:c2:d": "The sign above the bed shows the exact same name as the order"
      },
      "feedback": {
        "correct": "Two identifiers spoken by the patient and matched to the wristband complete the ID check.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m17:aula-02:c1": {
      "prompt": "There is a chair between the stretcher and the table, plus a wet cloth on the floor. What do you do before moving the patient?",
      "options": {
        "option:rtg-2026:m17:aula-02:c1:a": "Ask the patient to step carefully over both items",
        "option:rtg-2026:m17:aula-02:c1:b": "Go ahead because the team is already standing by",
        "option:rtg-2026:m17:aula-02:c1:c": "Move the chair aside without dealing with the wet floor",
        "option:rtg-2026:m17:aula-02:c1:d": "Move the chair and dry the floor before any movement"
      },
      "feedback": {
        "correct": "Obstacles and spills are room hazards you clear before anyone moves.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m17:aula-02:c2": {
      "prompt": "The stretcher is parked right against the table, with one wheel unlocked. What is the risk and your action?",
      "options": {
        "option:rtg-2026:m17:aula-02:c2:a": "The stretcher can slip away, so lock the wheel first",
        "option:rtg-2026:m17:aula-02:c2:b": "There is no risk because the stretcher touches the table",
        "option:rtg-2026:m17:aula-02:c2:c": "The only risk is the IV line, so report the wheel later",
        "option:rtg-2026:m17:aula-02:c2:d": "Wheel brakes only matter when rolling down the hallway"
      },
      "feedback": {
        "correct": "An unlocked wheel lets the stretcher roll apart: lock it before any weight shifts.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m17:aula-03:c1": {
      "prompt": "When should a transfer wait while you call the team?",
      "options": {
        "option:rtg-2026:m17:aula-03:c1:a": "When facility policy requires more staff than are present",
        "option:rtg-2026:m17:aula-03:c1:b": "When the patient asks how long the exam will take",
        "option:rtg-2026:m17:aula-03:c1:c": "When the stretcher wheels are already locked and steady",
        "option:rtg-2026:m17:aula-03:c1:d": "When the patient's ID is verified and the steps are explained"
      },
      "feedback": {
        "correct": "The facility method defines how many people are needed: if you are short, wait.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m17:aula-03:c2": {
      "prompt": "The slide is finished and the patient is on the table. What is the final step of the transfer?",
      "options": {
        "option:rtg-2026:m17:aula-03:c2:a": "Roll the stretcher away and call in the next patient",
        "option:rtg-2026:m17:aula-03:c2:b": "Repeat the slide once more to make sure it went smoothly",
        "option:rtg-2026:m17:aula-03:c2:c": "Ask the patient to adjust themselves on the table as best they can",
        "option:rtg-2026:m17:aula-03:c2:d": "Position the patient neatly and check that they are comfortable"
      },
      "feedback": {
        "correct": "Positioning and checking comfort completes the transfer before the exam begins.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m17:aula-04:c1": {
      "prompt": "You positioned Mr. Jorge and then typed on the control console keyboard. Before the next patient, does the keyboard need cleaning?",
      "options": {
        "option:rtg-2026:m17:aula-04:c1:a": "No, because the patient never touched the keyboard",
        "option:rtg-2026:m17:aula-04:c1:b": "Yes, because hands transfer contact onto the keys",
        "option:rtg-2026:m17:aula-04:c1:c": "Only at the end of the shift along with the rest",
        "option:rtg-2026:m17:aula-04:c1:d": "Only if there is visible dirt or smudges on the keys"
      },
      "feedback": {
        "correct": "Because your hands touch the keyboard after positioning, it belongs in the routine.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m17:aula-04:c2": {
      "prompt": "Duda wants to use leftover spray from another room and wipe the table dry right away to save time. What do you suggest?",
      "options": {
        "option:rtg-2026:m17:aula-04:c2:a": "Agree, since any cleaner works once the table is dry",
        "option:rtg-2026:m17:aula-04:c2:b": "Spray extra product to make up for the shorter time",
        "option:rtg-2026:m17:aula-04:c2:c": "Leave the table uncleaned until the next morning",
        "option:rtg-2026:m17:aula-04:c2:d": "Follow the disinfectant and contact time in policy"
      },
      "feedback": {
        "correct": "Facility protocol sets the disinfectant and contact time, and when unsure you ask for support.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m17:aula-05:c1": {
      "prompt": "A patient begins having a seizure on the x-ray table. What is your first action?",
      "options": {
        "option:rtg-2026:m17:aula-05:c1:a": "Hold the patient down firmly so they stop shaking",
        "option:rtg-2026:m17:aula-05:c1:b": "Finish the exam quickly while the patient is still",
        "option:rtg-2026:m17:aula-05:c1:c": "Call the team via facility channel and stay in sight",
        "option:rtg-2026:m17:aula-05:c1:d": "Search the crash cart drawers for emergency medication"
      },
      "feedback": {
        "correct": "Calling the team and staying with the patient is the student's role during a warning sign.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m17:aula-05:c2": {
      "prompt": "In this simulated facility, the emergency team number is posted for everyone. Who may call when a patient loses consciousness?",
      "options": {
        "option:rtg-2026:m17:aula-05:c2:a": "Anyone present in the room, using the posted number",
        "option:rtg-2026:m17:aula-05:c2:b": "Only the physician responsible for the exam underway",
        "option:rtg-2026:m17:aula-05:c2:c": "Only the most senior imaging professional in the exam room",
        "option:rtg-2026:m17:aula-05:c2:d": "Only someone trained to operate the room's crash cart"
      },
      "feedback": {
        "correct": "When the emergency number is posted for all staff, anyone present can activate the team.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m17:aula-06:c1": {
      "prompt": "Which response applies across almost this entire unit whenever something does not match or suddenly changes?",
      "options": {
        "option:rtg-2026:m17:aula-06:c1:a": "Handle it alone so the shift stays on schedule",
        "option:rtg-2026:m17:aula-06:c1:b": "Wait for the patient to complain before alerting anyone",
        "option:rtg-2026:m17:aula-06:c1:c": "Jot it down for shift end and keep moving",
        "option:rtg-2026:m17:aula-06:c1:d": "Pause, describe what you saw, and call the team"
      },
      "feedback": {
        "correct": "Pausing, describing, and calling the team applies to ID checks, falls, cleaning, and warning signs.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m17:aula-06:c2": {
      "prompt": "When stepping into a new imaging room, what do you do before the patient arrives?",
      "options": {
        "option:rtg-2026:m17:aula-06:c2:a": "Wait for the patient to arrive before looking around",
        "option:rtg-2026:m17:aula-06:c2:b": "Scan the room and fix what belongs to your role",
        "option:rtg-2026:m17:aula-06:c2:c": "Start calling patients from the queue to save time",
        "option:rtg-2026:m17:aula-06:c2:d": "Verify the wristband of someone who has not arrived"
      },
      "feedback": {
        "correct": "Checking the room before arrival lets you clear environmental hazards in advance.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m17:aula-01": {
      "hook": "Finish the sentence: if the patient cannot respond, the ID check is not...",
      "guided": {
        "prompt": "Mr. Jorge does not respond when you call his name. What is the next step?",
        "options": {
          "option:rtg-2026:m17:aula-01:rg:a": "Proceed, since the wristband already shows the right name",
          "option:rtg-2026:m17:aula-01:rg:b": "Notify the team that he is unresponsive and wait for guidance",
          "option:rtg-2026:m17:aula-01:rg:c": "Ask the patient in the next bay if they recognize Mr. Jorge",
          "option:rtg-2026:m17:aula-01:rg:d": "Check the sign posted above his bed and move forward"
        },
        "feedback": {
          "correct": "Describing what is missing and waiting for team guidance resolves the uncertainty safely.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In another room, a patient answers clearly, but her wristband is faded and unreadable. What do you do?",
        "options": {
          "option:rtg-2026:m17:aula-01:rt:a": "Write down the name she gives you on scrap paper and proceed",
          "option:rtg-2026:m17:aula-01:rt:b": "Proceed with the exam because she answered clearly enough",
          "option:rtg-2026:m17:aula-01:rt:c": "Ask Duda to guess the faded letters printed on the wristband",
          "option:rtg-2026:m17:aula-01:rt:d": "Pause and notify the team about the unreadable wristband"
        },
        "feedback": {
          "correct": "An unreadable wristband cannot be matched: describe the issue and ask for support.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m17:aula-02": {
      "hook": "Finish the sentence: before moving the patient, I first scan the...",
      "guided": {
        "prompt": "Which of these is a room hazard you fix before moving the patient?",
        "options": {
          "option:rtg-2026:m17:aula-02:rg:a": "An object sitting in the path between stretcher and table",
          "option:rtg-2026:m17:aula-02:rg:b": "The IV line already running into the patient's arm",
          "option:rtg-2026:m17:aula-02:rg:c": "The patient's ID wristband, which has already been checked",
          "option:rtg-2026:m17:aula-02:rg:d": "The patient's name printed on the exam order sheet"
        },
        "feedback": {
          "correct": "An obstacle in the path is an environmental hazard you clear before moving.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In the x-ray room, a patient is moving from a wheelchair to the table. Which precaution still applies here?",
        "options": {
          "option:rtg-2026:m17:aula-02:rt:a": "Leave the wheelchair wheels unlocked so it rolls smoothly",
          "option:rtg-2026:m17:aula-02:rt:b": "Lock the wheelchair brakes before the patient leans on it",
          "option:rtg-2026:m17:aula-02:rt:c": "Ask the patient to transfer alone to save some time",
          "option:rtg-2026:m17:aula-02:rt:d": "Move the wheelchair out only after the patient is lying down"
        },
        "feedback": {
          "correct": "Locking brakes on wheeled equipment applies to wheelchairs just as it does to stretchers.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m17:aula-03": {
      "hook": "Finish the sentence: before sliding, I lock the... and check the...",
      "guided": {
        "prompt": "Which step comes first in a transfer, in the order taught in this lesson?",
        "options": {
          "option:rtg-2026:m17:aula-03:rg:a": "Slide the patient together on the agreed count",
          "option:rtg-2026:m17:aula-03:rg:b": "Check the patient's comfort once the slide ends",
          "option:rtg-2026:m17:aula-03:rg:c": "Explain what will happen and agree on the count",
          "option:rtg-2026:m17:aula-03:rg:d": "Lock the wheels and check lines with the team"
        },
        "feedback": {
          "correct": "First the patient and team agree on what will happen and when.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In an x-ray room, a patient moves from stretcher to table using a transfer board. Which precaution still applies?",
        "options": {
          "option:rtg-2026:m17:aula-03:rt:a": "Use the board solo, since it replaces extra team members",
          "option:rtg-2026:m17:aula-03:rt:b": "Skip locking the wheels because the board holds the stretcher",
          "option:rtg-2026:m17:aula-03:rt:c": "Follow facility method, with the team present and wheels locked",
          "option:rtg-2026:m17:aula-03:rt:d": "Leave the IV tubing tight because the slide is very fast"
        },
        "feedback": {
          "correct": "Facility policy sets the method, and team support plus locked wheels still apply with a board.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m17:aula-04": {
      "hook": "Finish the sentence: cleaning between patients applies to...",
      "guided": {
        "prompt": "Which of these surfaces belongs in between-patient cleaning?",
        "options": {
          "option:rtg-2026:m17:aula-04:rg:a": "The exam table where the patient lay down",
          "option:rtg-2026:m17:aula-04:rg:b": "Only the floor out in the main hallway",
          "option:rtg-2026:m17:aula-04:rg:c": "Only the ceiling tiles inside the room",
          "option:rtg-2026:m17:aula-04:rg:d": "None of them, if the patient kept clothes on"
        },
        "feedback": {
          "correct": "It made direct contact with the patient, so cleaning must cover it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In simulated CT, the patient lay on the table and rested their head in the holder. Before the next patient, what gets cleaned?",
        "options": {
          "option:rtg-2026:m17:aula-04:rt:a": "Only the sheet, since it will be swapped out anyway",
          "option:rtg-2026:m17:aula-04:rt:b": "Both the table and head holder, following protocol",
          "option:rtg-2026:m17:aula-04:rt:c": "Nothing, because the scan only took a few minutes",
          "option:rtg-2026:m17:aula-04:rt:d": "Only the head holder, if the patient seemed sweaty"
        },
        "feedback": {
          "correct": "Every surface that contacted the patient is cleaned according to facility protocol.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m17:aula-05": {
      "hook": "Finish the sentence: when I see a warning sign, I stop and...",
      "guided": {
        "prompt": "Which of these actions belongs to a student when a warning sign appears?",
        "options": {
          "option:rtg-2026:m17:aula-05:rg:a": "Call the team through the facility channel",
          "option:rtg-2026:m17:aula-05:rg:b": "Decide whether the exam should continue",
          "option:rtg-2026:m17:aula-05:rg:c": "Open and use the room's crash cart",
          "option:rtg-2026:m17:aula-05:rg:d": "Measure vital signs to classify the patient's status"
        },
        "feedback": {
          "correct": "Calling the team is exactly your role when a warning sign appears.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In simulated MRI, a child accompanied by their mother suddenly grows very pale and quiet. What do you do?",
        "options": {
          "option:rtg-2026:m17:aula-05:rt:a": "Wait for the mother to say something before deciding",
          "option:rtg-2026:m17:aula-05:rt:b": "Ask the mother to give the child a drink right away",
          "option:rtg-2026:m17:aula-05:rt:c": "Stop the exam and call the team via facility channel",
          "option:rtg-2026:m17:aula-05:rt:d": "Keep scanning because the child is lying very still"
        },
        "feedback": {
          "correct": "Sudden pallor and behavioral change are warning signs: stop and call.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m17:aula-06": {
      "hook": "Finish the sentence: at any stage of the shift, when a warning sign appears, I...",
      "guided": {
        "prompt": "The shift is running behind, and the patient starts feeling dizzy. What do you do?",
        "options": {
          "option:rtg-2026:m17:aula-06:rg:a": "Keep going with the exam to make up lost time",
          "option:rtg-2026:m17:aula-06:rg:b": "Call the team and stay right with the patient",
          "option:rtg-2026:m17:aula-06:rg:c": "Check vital signs and decide on your own",
          "option:rtg-2026:m17:aula-06:rg:d": "Ask the patient to stand up to see if it helps"
        },
        "feedback": {
          "correct": "Recognizing, calling, and staying in sight is the student's role.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In another room, a patient arrives without a wristband, and the stretcher wheels are unlocked. What do you do?",
        "options": {
          "option:rtg-2026:m17:aula-06:rt:a": "Proceed with the exam because the patient looks healthy",
          "option:rtg-2026:m17:aula-06:rt:b": "Lock the wheels and alert the team to the missing wristband",
          "option:rtg-2026:m17:aula-06:rt:c": "Write the patient's name on a wristband and proceed",
          "option:rtg-2026:m17:aula-06:rt:d": "Ask the patient to stand up right away to save time"
        },
        "feedback": {
          "correct": "Fixing what belongs to your role and reporting what is missing defines a safe shift.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
