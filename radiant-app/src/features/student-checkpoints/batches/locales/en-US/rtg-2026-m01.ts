// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M01_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m01",
  "unitId": "unit:rtg-2026:m01",
  "contentVersion": "rtg-2026-m01-v1",
  "locale": "en-US",
  "materialSha256": "91464cccc02ee6d1c35ecbb6a7739f7c05d29479dcc658a40cb18a8bb94cd8ea",
  "presentation": {
    "title": "Entering the Profession and Patient Care",
    "description": "Learn the imaging professional's role on the team and practice the safety checks before any image: patient ID, hand hygiene, reasons to pause, privacy, and communication.",
    "unitTitle": "Entering the Profession and Patient Care",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Entering the Profession and Patient Care."
    }
  },
  "activities": {
    "activity:rtg-2026:m01:aula-01": {
      "step:rtg-2026:m01:aula-01:abertura": {
        "kind": "presentation",
        "title": "The Imaging Professional's Role",
        "body": "Today you will learn to separate technical tasks from clinical decisions and recognize when to ask the team for support.",
        "dialogue": {
          "setting": "Teaching lab, first day of simulation",
          "lines": [
            {
              "text": "First day. The simulated patient asked me if their exam will show anything wrong. What do I even say?"
            },
            {
              "text": "Great question to start with. In the imaging room, half the job is knowing what belongs to you and what belongs to someone else on the team."
            },
            {
              "text": "So let's sort it out: what you do, what you don't decide, and what you bring to someone else?"
            }
          ]
        }
      },
      "step:rtg-2026:m01:aula-01:conceito": {
        "kind": "presentation",
        "title": "Three kinds of situations",
        "body": "In medical imaging, the diagnostic imaging professional performs image acquisition: operating equipment, positioning, checking technical quality, and guiding patients and companions. Ordering an exam, interpreting the image, and issuing the report are clinical decisions. Interpretation belongs to the provider authorized by the facility, and students never interpret or give results. Local teams define exact duties. There is also a third situation: uncertainty. When instructions are unclear or something does not match, describe what you saw and ask for support before continuing. In this path, you practice as a student in supervised simulation.",
        "keyPoints": [
          "Technical task: acquire a quality image and guide the patient.",
          "Clinical decision: ordering, interpreting, and reporting are outside acquisition.",
          "Uncertainty: describe what does not match and ask for support first."
        ]
      },
      "interaction:rtg-2026:m01:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In a restaurant, a server notices the dish coming from the kitchen does not match the written order. Before serving it, what makes the most sense?",
        "help": "Think about who can clear up the mismatch before the plate reaches the table.",
        "feedback": {
          "correct": "You brought the discrepancy to the people who can clarify it before moving on. That is the habit this unit builds.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In a restaurant, a server notices the dish coming from the kitchen does not match the written order. Before serving it, what makes the most sense?",
        "options": {
          "option:rtg-2026:m01:aula-01:i1:a": {
            "label": "Serve it anyway and wait for a complaint.",
            "explanation": "Serving it passes the problem along. Revisit the situation: the mismatch was spotted before serving, and that is when to resolve it."
          },
          "option:rtg-2026:m01:aula-01:i1:b": {
            "label": "Change the written ticket on your own.",
            "explanation": "Changing the ticket alone erases what was actually ordered. Check again who can clarify the mismatch."
          },
          "option:rtg-2026:m01:aula-01:i1:c": {
            "label": "Alert the kitchen and verify the order.",
            "explanation": "You brought the discrepancy to the people who can clarify it before moving on. That is the habit this unit builds."
          },
          "option:rtg-2026:m01:aula-01:i1:d": {
            "label": "Ask the diner at the next table who saw it all.",
            "explanation": "The next table is not responsible for the order. Revisit who took the order and who prepared the dish."
          }
        }
      },
      "interaction:rtg-2026:m01:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each simulation room situation into the group it belongs to.",
        "help": "For each item, ask: does this produce the image, interpret it, or reveal a mismatch?",
        "feedback": {
          "correct": "You separated them cleanly: acquiring and guiding are technical tasks, interpreting and ordering are clinical decisions, and mismatches call for team support.",
          "incorrect": "Check again: for each card, ask whether the action produces the image, draws a conclusion about it, chooses the exam, or spots a mismatch."
        },
        "prompt": "Sort each simulation room situation into the group it belongs to.",
        "categories": {
          "group:rtg-2026:m01:aula-01:i2:a": "Technical task",
          "group:rtg-2026:m01:aula-01:i2:b": "Clinical decision",
          "group:rtg-2026:m01:aula-01:i2:c": "Ask for support"
        },
        "items": {
          "item:rtg-2026:m01:aula-01:i2:1": "Position the patient and check framing",
          "item:rtg-2026:m01:aula-01:i2:4": "Choose which exam addresses the patient's symptoms",
          "item:rtg-2026:m01:aula-01:i2:5": "The order does not match the patient's story",
          "item:rtg-2026:m01:aula-01:i2:2": "State what the image shows",
          "item:rtg-2026:m01:aula-01:i2:3": "Guide the patient during the exam"
        }
      },
      "interaction:rtg-2026:m01:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Ms. Marta asks if you can tell whether her bone is broken. Judge each response against your role in this simulation.",
        "help": "Look for the response that guides the patient without saying what the image shows.",
        "feedback": {
          "correct": "You evaluated all four replies: only the one explaining who reviews the image and where the report comes from guides without interpreting.",
          "incorrect": "Reread each reply and ask: does it interpret the image, order a new exam, leave the patient without guidance, or explain how results are shared?"
        },
        "prompt": "Ms. Marta asks if you can tell whether her bone is broken. Judge each response against your role in this simulation.",
        "statements": {
          "statement:rtg-2026:m01:aula-01:i3:1": {
            "text": "Saying \"from the image, nothing looks broken\" fits within your role.",
            "explanation": "False: stating what the image shows is interpretation, which belongs to whoever the facility authorizes to issue reports."
          },
          "statement:rtg-2026:m01:aula-01:i3:2": {
            "text": "Saying who reviews the image and that results come in the report guides her without interpreting.",
            "explanation": "True: you guided the patient without interpreting, explaining who reviews the image and where the result appears."
          },
          "statement:rtg-2026:m01:aula-01:i3:3": {
            "text": "Offering to repeat the exam right now so she feels sure fits within your role.",
            "explanation": "False: repeating to reassure her would mean ordering a new exposure, and that decision is outside acquisition."
          },
          "statement:rtg-2026:m01:aula-01:i3:4": {
            "text": "Replying \"I can't say anything, ask later\" fulfills your task of guiding the patient.",
            "explanation": "False: that reply avoids interpreting, but it leaves the patient without guidance, and guiding her is part of your task."
          }
        }
      },
      "interaction:rtg-2026:m01:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do now, before any image acquisition?",
        "help": "The order and the patient's story disagree. Who can clarify which one applies?",
        "feedback": {
          "correct": "You paused before acquisition and brought the mismatch to the person who can clarify the imaging order.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do now, before any image acquisition?",
        "context": "In the simulation, the mock imaging order says \"right wrist radiograph.\" When he enters the room, the simulated patient, Mr. Jorge, holds up his left wrist and says that is the one he injured. Prof. Lia is in the next room.",
        "options": {
          "option:rtg-2026:m01:aula-01:i4:a": {
            "label": "X-ray the right wrist, just as the order states.",
            "explanation": "Following the order ignores what the patient reported. While the discrepancy is open, acquisition does not start."
          },
          "option:rtg-2026:m01:aula-01:i4:b": {
            "label": "X-ray the left wrist, as the patient described.",
            "explanation": "Switching the anatomy on your own changes the ordered exam. Revisit your role: that decision is outside acquisition."
          },
          "option:rtg-2026:m01:aula-01:i4:c": {
            "label": "X-ray both wrists, just to be safe.",
            "explanation": "Imaging both adds an exposure nobody ordered. Check again what a discrepancy requires."
          },
          "option:rtg-2026:m01:aula-01:i4:d": {
            "label": "Pause, describe the discrepancy, and call Lia.",
            "explanation": "You paused before acquisition and brought the mismatch to the person who can clarify the imaging order."
          }
        }
      },
      "interaction:rtg-2026:m01:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: At the simulated CT reception desk, a family member asks you for a \"quick preview\" on whether their father's scan was normal. You saw the image during acquisition. What is your role?",
        "help": "Ask yourself: is this acquiring, interpreting, or guiding someone on how results arrive?",
        "feedback": {
          "correct": "You acknowledged the request and explained how to get the results without interpreting the image.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "At the simulated CT reception desk, a family member asks you for a \"quick preview\" on whether their father's scan was normal. You saw the image during acquisition. What is your role?",
        "options": {
          "option:rtg-2026:m01:aula-01:i5:a": {
            "label": "Say it looked normal to reassure the family.",
            "explanation": "Saying it looked normal is interpreting the image. Revisit the rule: seeing the image does not change your role."
          },
          "option:rtg-2026:m01:aula-01:i5:b": {
            "label": "Explain that results come in the report.",
            "explanation": "You acknowledged the request and explained how to get the results without interpreting the image."
          },
          "option:rtg-2026:m01:aula-01:i5:c": {
            "label": "Show the image on screen so they can decide.",
            "explanation": "Showing the screen exposes the exam and hands interpretation to someone who cannot do it. Recheck your role."
          },
          "option:rtg-2026:m01:aula-01:i5:d": {
            "label": "Tell them to come back another day without explanation.",
            "explanation": "Sending them away without explaining leaves them without guidance. Revisit what you can share."
          }
        }
      },
      "step:rtg-2026:m01:aula-01:fecho": {
        "kind": "presentation",
        "title": "Knowing your role",
        "body": "You can now separate technical tasks from clinical decisions and spot the moment to bring a question to the team. In the next lessons, this boundary shows up at every step of the patient workflow.",
        "dialogue": {
          "lines": [
            {
              "text": "If you're unsure, ask. We'd rather hear from you now than find out something went wrong later."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m01:aula-02": {
      "step:rtg-2026:m01:aula-02:abertura": {
        "kind": "presentation",
        "title": "Patient ID and Communication",
        "body": "Today you will learn to verify a person's identity without leading the answer and explain a step in plain language.",
        "dialogue": {
          "setting": "Simulated imaging department hallway",
          "lines": [
            {
              "text": "I once called \"Maria\" in the hallway and three people stood up. Since that day, I never rely on a called name alone."
            },
            {
              "text": "But what if the person is already in the right room at the right time?"
            },
            {
              "text": "Room and schedule tell you where someone is. What tells you who they are?"
            }
          ]
        }
      },
      "step:rtg-2026:m01:aula-02:conceito": {
        "kind": "presentation",
        "title": "Ask, compare, explain",
        "body": "Before any step, confirm who you are speaking with. Ask the person to state their own details and compare them with the wristband or chart. The WHO recommends two identifiers, such as full name and date of birth, never a room number. Saying a name and waiting for a yes leads the answer: someone who misheard may agree. Place in line, room, or bed never identify anyone. If anything does not match, pause and ask for support. Once identity is confirmed, explain the step in everyday words and ask the person to describe or show what they will do. Here, all charts and wristbands are simulated.",
        "keyPoints": [
          "The person states their details; you compare them with the record.",
          "At least two identifiers, never the room or place in line.",
          "Explain without jargon and check understanding."
        ]
      },
      "interaction:rtg-2026:m01:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous lesson you separated three kinds of situations. In simulation, the name the person states differs from the chart. Which category does that fit?",
        "help": "Recall the third situation from the previous lesson: what do you do when something does not match?",
        "feedback": {
          "correct": "Something does not match, so this is uncertainty: describe what you found and ask for support before continuing.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous lesson you separated three kinds of situations. In simulation, the name the person states differs from the chart. Which category does that fit?",
        "options": {
          "option:rtg-2026:m01:aula-02:i1:a": {
            "label": "Technical task: just adjust the equipment.",
            "explanation": "Adjusting the equipment does not resolve a name mismatch. Revisit the three kinds of situations."
          },
          "option:rtg-2026:m01:aula-02:i1:b": {
            "label": "Clinical decision: interpret and resolve it.",
            "explanation": "There is no image to interpret here. What you have is a record that does not match."
          },
          "option:rtg-2026:m01:aula-02:i1:c": {
            "label": "Uncertainty: describe it and ask the team.",
            "explanation": "Something does not match, so this is uncertainty: describe what you found and ask for support before continuing."
          },
          "option:rtg-2026:m01:aula-02:i1:d": {
            "label": "Routine: proceed with the name on the chart.",
            "explanation": "Picking the chart name dismisses the mismatch without resolving it. Check the third category again."
          }
        }
      },
      "interaction:rtg-2026:m01:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Before practicing, predict and complete the sentence about verifying identity using the word bank.",
        "help": "Look for the question someone could answer with a single word of agreement.",
        "feedback": {
          "correct": "When the person states their details, they supply the information themselves. A yes to a name you said can just be someone who misheard.",
          "incorrect": "Reread the prompt: if the name is already inside the question, the person only has to agree. Ask them to state their full name and date of birth."
        },
        "prompt": "Before practicing, predict and complete the sentence about verifying identity using the word bank.",
        "segments": [
          "When verifying identity, ask the person to ",
          " their name and date of birth, not just answer ",
          " to a name you already said."
        ],
        "tokens": {
          "token:rtg-2026:m01:aula-02:i2:5": "hide",
          "token:rtg-2026:m01:aula-02:i2:1": "state",
          "token:rtg-2026:m01:aula-02:i2:2": "yes",
          "token:rtg-2026:m01:aula-02:i2:4": "initial",
          "token:rtg-2026:m01:aula-02:i2:3": "no"
        }
      },
      "interaction:rtg-2026:m01:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the four cards in the order they happen in this simulation.",
        "help": "For each card, ask: what must already be confirmed before this step?",
        "feedback": {
          "correct": "Verification comes before explanation, and understanding comes before moving on. This applies to this workflow; each facility sets its own procedure.",
          "incorrect": "Rebuild the sequence: each card depends on what was confirmed before it. Without verified identity, the explanation has not started yet."
        },
        "prompt": "Put the four cards in the order they happen in this simulation.",
        "items": {
          "item:rtg-2026:m01:aula-02:i3:4": "Check that the person understood before continuing",
          "item:rtg-2026:m01:aula-02:i3:2": "Compare the answer with the mock wristband and chart",
          "item:rtg-2026:m01:aula-02:i3:1": "Ask the person to state their full name and date of birth",
          "item:rtg-2026:m01:aula-02:i3:3": "Once details match, explain the step in plain language"
        }
      },
      "interaction:rtg-2026:m01:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do in this scenario before explaining the step?",
        "help": "Two records disagree. Is it your job to decide which one is right?",
        "feedback": {
          "correct": "A discrepancy stops the workflow: you paused and called for support instead of choosing between dates.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do in this scenario before explaining the step?",
        "context": "In simulation, Mr. Jorge states his full name, and it matches the mock chart. When giving his date of birth, he says March 12, 1960. The mock wristband shows March 21, 1960. He remarks that \"it must have been a typo.\"",
        "options": {
          "option:rtg-2026:m01:aula-02:i4:a": {
            "label": "Continue, since his full name already matched.",
            "explanation": "One matching identifier does not cancel out the other. With a mismatched birth date, identity is still unconfirmed."
          },
          "option:rtg-2026:m01:aula-02:i4:b": {
            "label": "Write the date he stated onto the wristband.",
            "explanation": "Editing the record is not your task in this exercise. Revisit the rule: discrepancies go to the team."
          },
          "option:rtg-2026:m01:aula-02:i4:c": {
            "label": "Go with the wristband date and continue.",
            "explanation": "Picking one of the two dates does not establish which is right. Check again what a mismatch requires."
          },
          "option:rtg-2026:m01:aula-02:i4:d": {
            "label": "Pause and ask the team for support.",
            "explanation": "A discrepancy stops the workflow: you paused and called for support instead of choosing between dates."
          }
        }
      },
      "interaction:rtg-2026:m01:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Ms. Marta is having her first chest x-ray and her identity is already verified. Judge each statement about explaining the step.",
        "help": "Read each line as if you had never stepped into an imaging room before.",
        "feedback": {
          "correct": "You separated plain-language explanations that verify understanding from jargon or commands that skip it.",
          "incorrect": "Reread each statement and ask: does the patient know these words, and does the phrase check understanding or just demand compliance?"
        },
        "prompt": "Ms. Marta is having her first chest x-ray and her identity is already verified. Judge each statement about explaining the step.",
        "statements": {
          "statement:rtg-2026:m01:aula-02:i5:1": {
            "text": "\"Stand here, take a deep breath in, and hold it\" uses everyday words.",
            "explanation": "True: the sentence describes the step in plain words without terms the patient does not know."
          },
          "statement:rtg-2026:m01:aula-02:i5:2": {
            "text": "Terms like erect positioning and suspended maximal inspiration work well to explain the step to the patient.",
            "explanation": "False: those terms are accurate for the team, but the patient does not know them. Explanations call for plain language."
          },
          "statement:rtg-2026:m01:aula-02:i5:3": {
            "text": "Asking the person to show how they will stand checks understanding.",
            "explanation": "True: showing what they will do makes their understanding visible so you can adjust before continuing."
          },
          "statement:rtg-2026:m01:aula-02:i5:4": {
            "text": "Saying \"no need to understand, just follow my orders\" checks understanding.",
            "explanation": "False: that statement skips understanding instead of verifying it, leaving the patient unsure of what will happen."
          }
        }
      },
      "step:rtg-2026:m01:aula-02:fecho": {
        "kind": "presentation",
        "title": "Verify before moving on",
        "body": "You can now ask for identifiers without leading the answer, compare with the record, pause on a discrepancy, and explain a step in plain language. Each facility sets its own procedure; here, a mismatch means pause and support.",
        "dialogue": {
          "lines": [
            {
              "text": "Good questions mean you never have to guess. Next, we'll look at hand hygiene."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m01:aula-03": {
      "step:rtg-2026:m01:aula-03:abertura": {
        "kind": "presentation",
        "title": "Infection Control in the Workflow",
        "body": "Today you will learn to spot where hand hygiene, barriers, and cleaning between patients belong in a simulated workflow.",
        "dialogue": {
          "setting": "Simulated x-ray room, between two exams",
          "lines": [
            {
              "text": "I didn't even touch the patient, only the detector and the table. Do I still need to clean my hands?"
            },
            {
              "text": "The table touched them, and you touched the table. And where is the next patient going to lie down?"
            },
            {
              "text": "What path could a germ take from here to the next person?"
            }
          ]
        }
      },
      "step:rtg-2026:m01:aula-03:conceito": {
        "kind": "presentation",
        "title": "Breaking the chain",
        "body": "Microorganisms move from one person to another on hands and surfaces. Hand hygiene breaks that chain at five moments: before touching a patient, before a clean or aseptic procedure, after body fluid exposure risk, after touching a patient, and after touching patient surroundings. Gloves, masks, and gowns are used when exposure is possible. Gloves never replace hand hygiene: clean your hands as soon as you remove them. The table, chin rest, detector holder, and side markers can become contaminated, so surfaces are cleaned between patients according to facility routine.",
        "keyPoints": [
          "Five moments: two before, three after.",
          "Gloves are an extra barrier; they never replace hand hygiene.",
          "Touched surfaces are cleaned between patients."
        ]
      },
      "interaction:rtg-2026:m01:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Before looking at barriers, revisit the previous lesson. In simulation, what is the first step when greeting a patient in the room?",
        "help": "Recall the sequence from the previous lesson: what comes before explaining the step?",
        "feedback": {
          "correct": "Identification opens the workflow: the person states their details and you compare them with the record.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Before looking at barriers, revisit the previous lesson. In simulation, what is the first step when greeting a patient in the room?",
        "options": {
          "option:rtg-2026:m01:aula-03:i1:a": {
            "label": "Explain the step in plain language.",
            "explanation": "The explanation comes later. Revisit: before explaining, you must confirm who you are speaking with."
          },
          "option:rtg-2026:m01:aula-03:i1:b": {
            "label": "Ask them to state their own identifiers.",
            "explanation": "Identification opens the workflow: the person states their details and you compare them with the record."
          },
          "option:rtg-2026:m01:aula-03:i1:c": {
            "label": "Position the patient and adjust the unit.",
            "explanation": "Positioning before verifying identity skips a safety step. Recheck the sequence from the last lesson."
          },
          "option:rtg-2026:m01:aula-03:i1:d": {
            "label": "Check the scheduled room and appointment time.",
            "explanation": "Room and time tell you where someone is scheduled, not who they are."
          }
        }
      },
      "interaction:rtg-2026:m01:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each simulated room situation by whether hand hygiene comes before or after contact.",
        "help": "In each case, is contact about to happen or already done? With a person, surface, or fluid?",
        "feedback": {
          "correct": "Two moments come before contact and three come after: after touching the patient, after touching nearby surfaces, and after body fluid risk.",
          "incorrect": "Check again: for each item, ask whether contact is about to happen or already happened, and with what: person, surface, or fluid."
        },
        "prompt": "Sort each simulated room situation by whether hand hygiene comes before or after contact.",
        "categories": {
          "group:rtg-2026:m01:aula-03:i2:a": "Before contact",
          "group:rtg-2026:m01:aula-03:i2:b": "After contact"
        },
        "items": {
          "item:rtg-2026:m01:aula-03:i2:3": "You are preparing a clean or aseptic procedure",
          "item:rtg-2026:m01:aula-03:i2:2": "You just finished positioning Mr. Jorge's shoulder",
          "item:rtg-2026:m01:aula-03:i2:1": "You are about to help Ms. Marta onto the table",
          "item:rtg-2026:m01:aula-03:i2:5": "You picked up a sheet with mock body fluid",
          "item:rtg-2026:m01:aula-03:i2:4": "You only adjusted the table Mr. Jorge lay on"
        }
      },
      "interaction:rtg-2026:m01:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put this simulation workflow in order, from the first patient until the room is ready for the next.",
        "help": "Follow the time cues on each card: before touching, right after, once they leave, after cleaning.",
        "feedback": {
          "correct": "Hand hygiene frames every contact, and surfaces are cleaned before the next patient. This applies here; each facility sets its own cleaning routine.",
          "incorrect": "Rebuild the path: every contact with the patient or surface pairs with hand hygiene. Check the time cues on each card."
        },
        "prompt": "Put this simulation workflow in order, from the first patient until the room is ready for the next.",
        "items": {
          "item:rtg-2026:m01:aula-03:i3:2": "Help the patient into position and acquire the image",
          "item:rtg-2026:m01:aula-03:i3:1": "Perform hand hygiene before touching the patient",
          "item:rtg-2026:m01:aula-03:i3:4": "Clean the table and supports once the patient leaves",
          "item:rtg-2026:m01:aula-03:i3:5": "Perform hand hygiene after cleaning, before the next patient",
          "item:rtg-2026:m01:aula-03:i3:3": "Perform hand hygiene right after the last touch"
        }
      },
      "interaction:rtg-2026:m01:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What is the next step before welcoming Ms. Marta?",
        "help": "Are hands that look clean actually clean? Think about what gloves do and do not do.",
        "feedback": {
          "correct": "You performed hand hygiene right after removing gloves, before touching the next person or the room.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What is the next step before welcoming Ms. Marta?",
        "context": "In simulation, you put on gloves to collect a sheet with mock body fluid. You discarded the sheet and the gloves. The next patient, Ms. Marta, is already at the door, and the room is running behind. Your hands look clean.",
        "options": {
          "option:rtg-2026:m01:aula-03:i4:a": {
            "label": "Welcome her: the gloves already protected your hands.",
            "explanation": "Gloves get contaminated just like hands, and removing them is a contact too. Revisit what follows glove removal."
          },
          "option:rtg-2026:m01:aula-03:i4:b": {
            "label": "Put on a fresh pair of gloves and welcome her.",
            "explanation": "Fresh gloves over unwashed hands leave the chain open. Check the role of gloves again."
          },
          "option:rtg-2026:m01:aula-03:i4:c": {
            "label": "Perform hand hygiene before any contact.",
            "explanation": "You performed hand hygiene right after removing gloves, before touching the next person or the room."
          },
          "option:rtg-2026:m01:aula-03:i4:d": {
            "label": "Wipe your hands on your gown and continue.",
            "explanation": "Wiping on a gown does not remove germs and contaminates the gown. Revisit the five moments."
          }
        }
      },
      "interaction:rtg-2026:m01:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: The patient rested their chin and hands on the detector stand and left; the next patient has been called. Select all actions that must happen first.",
        "help": "List what the patient touched and what you will touch next.",
        "feedback": {
          "correct": "You broke both paths: the surface the patient touched and the hands that will touch the next person.",
          "incorrect": "Review both sources of risk: the touched stand and your hands. Visible signs do not decide cleaning, and gloves or lead aprons do not replace it."
        },
        "prompt": "The patient rested their chin and hands on the detector stand and left; the next patient has been called. Select all actions that must happen first.",
        "options": {
          "option:rtg-2026:m01:aula-03:i5:a": {
            "label": "Wait for visible signs of infection on the patient.",
            "explanation": "Cleaning between patients never depends on visible signs. Revisit: the surface was touched."
          },
          "option:rtg-2026:m01:aula-03:i5:b": {
            "label": "Clean the supports the patient touched.",
            "explanation": "Chin rests and detector stands can become contaminated and are cleaned between patients."
          },
          "option:rtg-2026:m01:aula-03:i5:c": {
            "label": "Cover the supports with a lead apron.",
            "explanation": "A lead apron shields against radiation, not microorganisms. Recheck which hazard is in play."
          },
          "option:rtg-2026:m01:aula-03:i5:d": {
            "label": "Perform hand hygiene before the next patient.",
            "explanation": "Hand hygiene breaks the transmission chain between people, and gloves never replace it."
          },
          "option:rtg-2026:m01:aula-03:i5:e": {
            "label": "Only swap out the gloves used during the exam.",
            "explanation": "Swapping gloves neither cleans the stand nor replaces hand hygiene."
          }
        }
      },
      "step:rtg-2026:m01:aula-03:fecho": {
        "kind": "presentation",
        "title": "Hand hygiene and surface cleaning",
        "body": "You can now locate the moments for hand hygiene, the role of gloves, and surface cleaning between patients in a simulated workflow. Each facility defines its exact cleaning routine.",
        "dialogue": {
          "lines": [
            {
              "text": "We can catch up when we're behind. We can't undo exposing someone to germs."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m01:aula-04": {
      "step:rtg-2026:m01:aula-04:abertura": {
        "kind": "presentation",
        "title": "Safety Before the Image",
        "body": "Today you will learn to recognize a condition before acquisition that calls for a pause and team verification.",
        "dialogue": {
          "setting": "Simulated imaging room, before acquisition",
          "lines": [
            {
              "text": "Excuse me, one quick thing: my period is late. Is it okay to have the x-ray today?",
              "name": "Ms. Marta"
            },
            {
              "text": "The order looks right, the room is ready... and now I don't know if I should go ahead."
            },
            {
              "text": "What changed between the order you read and what she just told you?"
            }
          ]
        }
      },
      "step:rtg-2026:m01:aula-04:conceito": {
        "kind": "presentation",
        "title": "When to pause before moving on",
        "body": "Before acquisition, the team verifies the right person, right exam, right side, and whether the history matches the order. Certain details call for a pause: a mismatch between order and history, possible pregnancy before an ionizing radiation exam, or an implant or metallic object on the patient or companion before entering the MRI room. Pausing is not canceling. Possible pregnancy does not automatically forbid an exam: the physician weighs benefit and risk. In MRI, some implants can be scanned safely under specific conditions, and the team needs the exact type. Your role is to notice, pause, report what you heard, and call for support.",
        "keyPoints": [
          "Do person, exam, side, and history match the order?",
          "Possible pregnancy or implant: pause and verify.",
          "Pausing is not canceling: the responsible team decides."
        ]
      },
      "interaction:rtg-2026:m01:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Revisit the previous lesson: you wore gloves for a simulation step and just took them off. What comes next?",
        "help": "Remember the last lesson: gloves are an extra barrier. Do they replace anything?",
        "feedback": {
          "correct": "Hand hygiene comes right after removing gloves: gloves never replace it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Revisit the previous lesson: you wore gloves for a simulation step and just took them off. What comes next?",
        "options": {
          "option:rtg-2026:m01:aula-04:i1:a": {
            "label": "Perform hand hygiene before any next contact.",
            "explanation": "Hand hygiene comes right after removing gloves: gloves never replace it."
          },
          "option:rtg-2026:m01:aula-04:i1:b": {
            "label": "Continue, since gloves kept your hands clean.",
            "explanation": "Gloves get contaminated, and hands can too when removing them. Revisit the rule from the last lesson."
          },
          "option:rtg-2026:m01:aula-04:i1:c": {
            "label": "Save the gloves for the next step.",
            "explanation": "Used gloves carry contamination to the next contact. Check again what comes after removal."
          },
          "option:rtg-2026:m01:aula-04:i1:d": {
            "label": "Wash hands only if there is visible dirt.",
            "explanation": "Contamination does not have to be visible. Hygiene after gloves never depends on appearance."
          }
        }
      },
      "interaction:rtg-2026:m01:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Ms. Marta said her period is late, and the order is for an abdominal radiograph. Judge each statement about what happens next.",
        "help": "Are pausing and canceling the same thing? Who weighs benefit and risk?",
        "feedback": {
          "correct": "You saw that new information calls for a pause and medical evaluation, and pausing is neither canceling nor proceeding blindly.",
          "incorrect": "Revisit the rule: possible pregnancy does not forbid an exam on its own, and the order lacked this detail. The team pauses and the physician weighs benefit and risk."
        },
        "prompt": "Ms. Marta said her period is late, and the order is for an abdominal radiograph. Judge each statement about what happens next.",
        "statements": {
          "statement:rtg-2026:m01:aula-04:i2:1": {
            "text": "Possible pregnancy automatically forbids the exam, so it is canceled on the spot.",
            "explanation": "False: possible pregnancy does not automatically forbid an exam. The physician weighs benefit and risk."
          },
          "statement:rtg-2026:m01:aula-04:i2:2": {
            "text": "The team pauses, and the physician evaluates the case.",
            "explanation": "True: the new information reaches the decision-maker, and what happens with the exam is a medical evaluation."
          },
          "statement:rtg-2026:m01:aula-04:i2:3": {
            "text": "Since the order was already placed, the exam proceeds with no further discussion.",
            "explanation": "False: the order was written without this information. Something changed, and the team must know first."
          },
          "statement:rtg-2026:m01:aula-04:i2:4": {
            "text": "Pausing an exam is not the same as canceling it.",
            "explanation": "True: pausing means stopping to verify, and the next decision belongs to whoever is responsible for the exam."
          }
        }
      },
      "interaction:rtg-2026:m01:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each detail that comes up before simulated acquisition with what it requires from you.",
        "help": "For each detail, name in one word what is still unconfirmed.",
        "feedback": {
          "correct": "In every case you paused and brought the detail to the decision-maker. Only what needs clarifying changes: pregnancy, device, side, or identity.",
          "incorrect": "Check again: for each detail, ask what remains unconfirmed, whether pregnancy, an implanted device, laterality, or identity."
        },
        "prompt": "Match each detail that comes up before simulated acquisition with what it requires from you.",
        "pairs": {
          "pair:rtg-2026:m01:aula-04:i3:1": {
            "left": "\"I think I might be pregnant.\"",
            "right": "Pause the radiation exam and alert the team"
          },
          "pair:rtg-2026:m01:aula-04:i3:2": {
            "left": "\"I have a pacemaker.\" (before MRI)",
            "right": "Stay outside the room; the team checks the device type"
          },
          "pair:rtg-2026:m01:aula-04:i3:3": {
            "left": "Order: right knee. Pain: left knee.",
            "right": "Pause and clarify the side with the ordering team"
          },
          "pair:rtg-2026:m01:aula-04:i3:4": {
            "left": "Stated name differs from the chart",
            "right": "Stop until patient identity is confirmed"
          }
        }
      },
      "interaction:rtg-2026:m01:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do before any other step?",
        "help": "New information came up after the form. Where must the patient stay while it is verified?",
        "feedback": {
          "correct": "You kept the patient outside the room and passed the new detail to the team that verifies implant safety.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do before any other step?",
        "context": "Simulation in the MRI screening area. Mr. Jorge's mock safety form has \"no\" checked on every line. Walking toward the door, he mentions: \"Oh, I had a clip placed in my head during surgery about twenty years ago. Does that count?\" The schedule is behind.",
        "options": {
          "option:rtg-2026:m01:aula-04:i4:a": {
            "label": "Continue: the signed form is what counts.",
            "explanation": "What he told you doesn't match the form. No one enters the MRI room until the team resolves the discrepancy."
          },
          "option:rtg-2026:m01:aula-04:i4:b": {
            "label": "Bring him in and watch if he feels anything.",
            "explanation": "Inside the room, the magnetic field can act on the implant. Revisit: screening happens outside."
          },
          "option:rtg-2026:m01:aula-04:i4:c": {
            "label": "Tell him old clips do not pose a risk.",
            "explanation": "Clearing an implant is not your role, and the team needs the exact type. Recheck your scope."
          },
          "option:rtg-2026:m01:aula-04:i4:d": {
            "label": "Pause outside the room and alert the team.",
            "explanation": "You kept the patient outside the room and passed the new detail to the team that verifies implant safety."
          }
        }
      },
      "interaction:rtg-2026:m01:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the sentence that resolves a mismatch between order and history using the word bank.",
        "help": "Compare what is written on the order with what the patient says.",
        "feedback": {
          "correct": "Order and history do not match, so you pause and bring the discrepancy to the responsible team instead of changing the region yourself.",
          "incorrect": "Revisit pre-acquisition checks: if the history does not match the order, the exam does not start. The team clarifies it, not you alone."
        },
        "prompt": "Complete the sentence that resolves a mismatch between order and history using the word bank.",
        "segments": [
          "The order is for a chest CT, but the patient talks about their spine: you ",
          " and clarify with the ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m01:aula-04:i5:1": "pause",
          "token:rtg-2026:m01:aula-04:i5:3": "swap",
          "token:rtg-2026:m01:aula-04:i5:5": "scanner",
          "token:rtg-2026:m01:aula-04:i5:4": "proceed",
          "token:rtg-2026:m01:aula-04:i5:2": "team"
        }
      },
      "step:rtg-2026:m01:aula-04:fecho": {
        "kind": "presentation",
        "title": "Notice, pause, report",
        "body": "You can now recognize details that call for a pause before acquisition and report them to the team in the patient's own words. The decision about the exam stays with the responsible team.",
        "dialogue": {
          "lines": [
            {
              "text": "You didn't need to know the answer. You needed to catch the question, and you did."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m01:aula-05": {
      "step:rtg-2026:m01:aula-05:abertura": {
        "kind": "presentation",
        "title": "Consent, Privacy, and Respect",
        "body": "Today you will learn to choose respectful communication and protect the personal information of people in your care.",
        "dialogue": {
          "setting": "Department hallway, next to the waiting room",
          "lines": [
            {
              "text": "Caio, did you see Mr. Jorge's exam? The one from room 3 who came in with his daughter..."
            },
            {
              "text": "What I see is that you're talking about him in the hallway with the whole waiting room listening."
            },
            {
              "text": "If that were your exam, who would you want knowing about it?"
            }
          ]
        }
      },
      "step:rtg-2026:m01:aula-05:conceito": {
        "kind": "presentation",
        "title": "Respect in three habits",
        "body": "Welcoming care means greeting people by name, explaining what will happen, and listening. The World Medical Association's Declaration of Lisbon affirms dignity, clear information, and self-determination. In practice, call patients using your facility's method without announcing the exam. Consent must be free and informed: patients may ask questions, decline, or change their mind. If someone declines, pause and call the team. Information identifying a patient is confidential: it is shared only with explicit consent or when local rules require it, and among staff only with those involved in care. Never discuss cases in hallways or photograph screens or charts.",
        "keyPoints": [
          "Greet by name, explain clearly, and listen.",
          "Consent includes the right to refuse: refusal means pause and support.",
          "Health data is sensitive: only what is needed, only for those involved."
        ]
      },
      "interaction:rtg-2026:m01:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Revisit the previous lesson. Before a simulated MRI, a person mentions an implant that is not listed on the screening form. What does this detail require?",
        "help": "Remember where the person must wait while new MRI safety details are checked.",
        "feedback": {
          "correct": "The person stays outside the room while the team verifies the exact implant type.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Revisit the previous lesson. Before a simulated MRI, a person mentions an implant that is not listed on the screening form. What does this detail require?",
        "options": {
          "option:rtg-2026:m01:aula-05:i1:a": {
            "label": "Continue if the form is already signed.",
            "explanation": "Their statement contradicts the form. Revisit: new details require verification before entering."
          },
          "option:rtg-2026:m01:aula-05:i1:b": {
            "label": "Pause outside the room and alert the team.",
            "explanation": "The person stays outside the room while the team verifies the exact implant type."
          },
          "option:rtg-2026:m01:aula-05:i1:c": {
            "label": "Permanently cancel the entire exam.",
            "explanation": "Pausing is not canceling: some implants can be scanned safely, and the team evaluates them."
          },
          "option:rtg-2026:m01:aula-05:i1:d": {
            "label": "Give a quick notice once inside the room.",
            "explanation": "Inside the room, the magnetic field can act on the implant. Check again where verification happens."
          }
        }
      },
      "interaction:rtg-2026:m01:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: The simulated waiting room is full. Judge each way of calling the next person for respect and confidentiality.",
        "help": "Which call could a stranger in the waiting room overhear without learning anything about the person's health?",
        "feedback": {
          "correct": "You saw that calling patients the facility's way, without naming the exam or reason, protects privacy, while naming the exam, appearance, or reason exposes care.",
          "incorrect": "Revisit privacy: the call should not reveal exam or reason, and identifiers are verified privately with the person in the room."
        },
        "prompt": "The simulated waiting room is full. Judge each way of calling the next person for respect and confidentiality.",
        "statements": {
          "statement:rtg-2026:m01:aula-05:i2:1": {
            "text": "Calling \"Who is here for the head CT?\" respects the person's privacy.",
            "explanation": "False: calling out the exam tells everyone which procedure the person is having. Revisit respectful ways to call someone."
          },
          "statement:rtg-2026:m01:aula-05:i2:2": {
            "text": "Calling patients the facility's way, without naming the exam or reason, protects privacy.",
            "explanation": "True: it identifies the person without revealing care details, and identifiers are verified privately in the room."
          },
          "statement:rtg-2026:m01:aula-05:i2:3": {
            "text": "Calling \"the gentleman on crutches in the back\" is a respectful way to call him.",
            "explanation": "False: pointing out a physical trait singles the person out instead of addressing them by name."
          },
          "statement:rtg-2026:m01:aula-05:i2:4": {
            "text": "Calling someone by the reason for their visit is a respectful approach.",
            "explanation": "False: the reason reveals health information to the whole room. Share only what is strictly needed."
          }
        }
      },
      "interaction:rtg-2026:m01:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each simulation situation to the respectful habit it calls for.",
        "help": "In each case, what is the person asking for: company, information, privacy, or the right to say no?",
        "feedback": {
          "correct": "You matched each situation to its safeguard: companion guidance, clear information, confidentiality, and consent including refusal.",
          "incorrect": "Check again: for each situation, ask which safeguard is at stake: companion, information, confidentiality, or the right to refuse."
        },
        "prompt": "Match each simulation situation to the respectful habit it calls for.",
        "pairs": {
          "pair:rtg-2026:m01:aula-05:i3:1": {
            "left": "Patient asks for their daughter to come along",
            "right": "Support helps; the team guides whether and where she stays"
          },
          "pair:rtg-2026:m01:aula-05:i3:2": {
            "left": "Patient asks what will happen in the room",
            "right": "Explain the step in plain language and listen"
          },
          "pair:rtg-2026:m01:aula-05:i3:3": {
            "left": "Classmate asks for a screen photo \"to study\"",
            "right": "Protect the data: no photos and no personal sharing"
          },
          "pair:rtg-2026:m01:aula-05:i3:4": {
            "left": "Patient says they no longer want the exam",
            "right": "Respect the refusal: pause and call the team"
          }
        }
      },
      "interaction:rtg-2026:m01:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: A classmate asks for a photo of Ms. Marta's image for a project. Complete the sentence with what protects the data.",
        "help": "Why was this image acquired? Does a classmate's project fit that purpose?",
        "feedback": {
          "correct": "You kept the data where it belongs and pointed to the right path: study material is requested from whoever can authorize it.",
          "incorrect": "Reread the rule: the image was made for care, and health data is sensitive. Use only what the task needs and never photograph screens."
        },
        "prompt": "A classmate asks for a photo of Ms. Marta's image for a project. Complete the sentence with what protects the data.",
        "segments": [
          "Use only what is needed for the ",
          "; study material is requested from the ",
          ", not by photographing the screen."
        ],
        "tokens": {
          "token:rtg-2026:m01:aula-05:i4:5": "hurry",
          "token:rtg-2026:m01:aula-05:i4:1": "task",
          "token:rtg-2026:m01:aula-05:i4:2": "instructor",
          "token:rtg-2026:m01:aula-05:i4:3": "curiosity",
          "token:rtg-2026:m01:aula-05:i4:4": "classmate"
        }
      },
      "interaction:rtg-2026:m01:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which response respects his decision and your role in the simulation?",
        "help": "Reread what he said. Does a full schedule change what the patient decided?",
        "feedback": {
          "correct": "You acknowledged his fear, stopped the step, and brought his refusal to the team who can discuss options.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which response respects his decision and your role in the simulation?",
        "context": "Simulated CT exam. Mr. Jorge is already lying on the table. When you explain he needs to stay still, he says: \"Look, I don't want to do this anymore. I'm scared.\" The schedule is full, and the team is in the next room.",
        "options": {
          "option:rtg-2026:m01:aula-05:i5:a": {
            "label": "\"It's quick, we already started, we can't stop now.\"",
            "explanation": "That denies his right to change his mind. Revisit what free and informed consent includes."
          },
          "option:rtg-2026:m01:aula-05:i5:b": {
            "label": "\"That's okay. I'll pause here and call the team.\"",
            "explanation": "You acknowledged his fear, stopped the step, and brought his refusal to the team who can discuss options."
          },
          "option:rtg-2026:m01:aula-05:i5:c": {
            "label": "\"If you leave, you'll lose your slot and can't rebook.\"",
            "explanation": "Threatening a lost slot pressures instead of informing. Consent under pressure is not free."
          },
          "option:rtg-2026:m01:aula-05:i5:d": {
            "label": "\"Let's just do this part, and then you can decide.\"",
            "explanation": "Going just a little further still ignores his no. Check again what to do when someone declines."
          }
        }
      },
      "step:rtg-2026:m01:aula-05:fecho": {
        "kind": "presentation",
        "title": "Caring also means protecting",
        "body": "You can now call and guide people with respect, recognize refusal as a reason to pause, and keep care information limited to those who need it.",
        "dialogue": {
          "lines": [
            {
              "text": "Got it. I'll talk about Mr. Jorge with the care team in private and share only what they need to know."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m01:aula-06": {
      "step:rtg-2026:m01:aula-06:abertura": {
        "kind": "presentation",
        "title": "A Safe Workflow",
        "body": "Today you will bring together identification, preparation, and communication in a case you have not seen before.",
        "dialogue": {
          "setting": "Simulated imaging department reception",
          "lines": [
            {
              "text": "Today no one is going to prompt the next step. The simulated patient arrives, and the workflow is yours."
            },
            {
              "text": "Good afternoon. They sent me over here, but I'm not really sure what you're going to do.",
              "name": "Mr. Jorge"
            },
            {
              "text": "Where do I even start? There is so much to remember..."
            },
            {
              "text": "What if each step answers one question: who is it, what is ordered, what changed, did he understand?"
            }
          ]
        }
      },
      "step:rtg-2026:m01:aula-06:conceito": {
        "kind": "presentation",
        "title": "One question per step",
        "body": "A safe workflow pulls together everything you practiced in this unit. First, who is it: the person states their details and you compare them with the record. Next, what is ordered: do exam, region, and side match what they describe? Then, what might have changed: is there possible pregnancy, an implant, or another new detail? After that, the explanation: plain words, with room for questions and refusal. Hand hygiene is performed before and after contact, and surfaces are cleaned for the next person. At any point, if something does not match, the workflow pauses and the team is called.",
        "keyPoints": [
          "Who is it, what is ordered, what changed, did they understand?",
          "Hand hygiene before and after contact; clean surfaces.",
          "Any discrepancy pauses the workflow."
        ]
      },
      "interaction:rtg-2026:m01:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Revisit the previous lesson. A classmate asks for a screen photo showing a simulated patient's image and mock name. What protects the information?",
        "help": "Remember why the image was acquired and who can authorize another use.",
        "feedback": {
          "correct": "The image stays in the system, and the request goes to someone who can authorize study material.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Revisit the previous lesson. A classmate asks for a screen photo showing a simulated patient's image and mock name. What protects the information?",
        "options": {
          "option:rtg-2026:m01:aula-06:i1:a": {
            "label": "Decline and refer them to the instructor.",
            "explanation": "The image stays in the system, and the request goes to someone who can authorize study material."
          },
          "option:rtg-2026:m01:aula-06:i1:b": {
            "label": "Send it as long as it is only for studying.",
            "explanation": "A classmate's study project is not the care purpose. Revisit the need-to-know rule."
          },
          "option:rtg-2026:m01:aula-06:i1:c": {
            "label": "Send it after cropping out the last name.",
            "explanation": "Cropping part of a name does not change who may take images out of the system. Recheck the last lesson."
          },
          "option:rtg-2026:m01:aula-06:i1:d": {
            "label": "Send it and ask the classmate to keep it quiet.",
            "explanation": "Asking for secrecy after sending means the information is already outside your control."
          }
        }
      },
      "interaction:rtg-2026:m01:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the steps of this simulation workflow in order, from the person's arrival until the room is ready again.",
        "help": "For each card, ask: what must be confirmed before this step?",
        "feedback": {
          "correct": "Each step rests on the one before it: identity, order, explanation, and only then acquisition. This fits this workflow; each facility sets its own procedure.",
          "incorrect": "Rebuild the workflow with the questions: who is it, what is ordered, did they understand, and only then acquisition. Recheck what each card assumes."
        },
        "prompt": "Put the steps of this simulation workflow in order, from the person's arrival until the room is ready again.",
        "items": {
          "item:rtg-2026:m01:aula-06:i2:5": "Complete the mock acquisition and clean touched areas",
          "item:rtg-2026:m01:aula-06:i2:4": "Explain the step in plain words and hear questions",
          "item:rtg-2026:m01:aula-06:i2:3": "Check that exam, region, and side match their story",
          "item:rtg-2026:m01:aula-06:i2:1": "Clean your hands and greet the person by name",
          "item:rtg-2026:m01:aula-06:i2:2": "Ask for their details and compare with the mock chart"
        }
      },
      "interaction:rtg-2026:m01:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each workflow signal into the stage where it appears.",
        "help": "Read each signal and name what it puts in doubt: identity, order, patient status, or consent.",
        "feedback": {
          "correct": "You placed each signal in its stage. In every case the response is the same: pause, describe, and ask for support.",
          "incorrect": "Check again: two signals come from comparing what the patient says against the record and order, and two come from what changed or their choice."
        },
        "prompt": "Sort each workflow signal into the stage where it appears.",
        "categories": {
          "group:rtg-2026:m01:aula-06:i3:a": "Who it is and what is ordered",
          "group:rtg-2026:m01:aula-06:i3:b": "What changed and if they agree"
        },
        "items": {
          "item:rtg-2026:m01:aula-06:i3:3": "Order says right knee; pain is in the left",
          "item:rtg-2026:m01:aula-06:i3:4": "Patient says they no longer want the exam",
          "item:rtg-2026:m01:aula-06:i3:2": "Patient mentions a late period",
          "item:rtg-2026:m01:aula-06:i3:1": "Stated birth date differs from the wristband"
        }
      },
      "interaction:rtg-2026:m01:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What is your next action in this workflow?",
        "help": "Walk through the four questions. At which one did a detail missing from the order appear?",
        "feedback": {
          "correct": "You caught the new detail, paused before exposure, and reported it to your supervisor in the patient's own words.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What is your next action in this workflow?",
        "context": "Radiography simulation. Ms. Marta states her name and date of birth, and both match. The mock order is for the pelvis, and she confirms the region. While you explain the step, she adds: \"I've been trying to get pregnant, and I haven't tested this month.\" The room is ready, and Lia is in the hall.",
        "options": {
          "option:rtg-2026:m01:aula-06:i4:a": {
            "label": "Proceed: identity and order already matched.",
            "explanation": "Two stages matched, yet the third question brought new information. Revisit: what might have changed?"
          },
          "option:rtg-2026:m01:aula-06:i4:b": {
            "label": "Proceed with a lead apron over her abdomen.",
            "explanation": "Choosing shielding and proceeding decides on the exam alone. Check again who weighs benefit and risk."
          },
          "option:rtg-2026:m01:aula-06:i4:c": {
            "label": "Pause and tell Lia what she said.",
            "explanation": "You caught the new detail, paused before exposure, and reported it to your supervisor in the patient's own words."
          },
          "option:rtg-2026:m01:aula-06:i4:d": {
            "label": "Ask whether she wants to go ahead anyway.",
            "explanation": "Handing the decision back without medical evaluation leaves the patient deciding without information."
          }
        }
      },
      "interaction:rtg-2026:m01:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: In a simulated knee MRI, identity, order, screening, and understanding all checked out with no unresolved concerns. Judge each statement about the next step.",
        "help": "Walk through the four workflow questions and see if any remained unanswered.",
        "feedback": {
          "correct": "You recognized that pausing responds to a signal: with no discrepancy the workflow proceeds, and any discrepancy pauses it.",
          "incorrect": "Revisit the four workflow questions: when all check out, there is no reason to pause or repeat steps. Only a discrepancy pauses the flow."
        },
        "prompt": "In a simulated knee MRI, identity, order, screening, and understanding all checked out with no unresolved concerns. Judge each statement about the next step.",
        "statements": {
          "statement:rtg-2026:m01:aula-06:i5:1": {
            "text": "With every check confirmed, the workflow moves on to the next step.",
            "explanation": "True: identity, order, screening, and understanding all checked out, so proceeding follows naturally."
          },
          "statement:rtg-2026:m01:aula-06:i5:2": {
            "text": "With no discrepancy at all, there is no reason to pause or call the team.",
            "explanation": "True: a pause responds to a signal, and here no stage showed any discrepancy."
          },
          "statement:rtg-2026:m01:aula-06:i5:3": {
            "text": "Repeating the entire ID check from scratch adds safety even after data matched.",
            "explanation": "False: the details were already stated and compared, so repeating without cause adds no extra verification."
          },
          "statement:rtg-2026:m01:aula-06:i5:4": {
            "text": "Any discrepancy at any point pauses the workflow and calls the team.",
            "explanation": "True: that rule holds across the entire workflow, from identity and order to screening and consent."
          }
        }
      },
      "step:rtg-2026:m01:aula-06:fecho": {
        "kind": "presentation",
        "title": "Putting the workflow into practice",
        "body": "You can now guide a simulated workflow from start to finish: identify, check the order, notice what changed, explain, care for hands and surfaces, and pause when something does not match. In the next unit, the body gains directions and names.",
        "dialogue": {
          "lines": [
            {
              "text": "Moving forward when everything checks out is a safe decision too. You showed you know when to pause and when to go."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m01:aula-01:c1": {
      "prompt": "In the lab, Lia hands you a practice image and asks: \"check whether the ordered region is fully included and the side is marked.\" What kind of task is this?",
      "options": {
        "option:rtg-2026:m01:aula-01:c1:a": "An interpretation of what the image shows.",
        "option:rtg-2026:m01:aula-01:c1:b": "A technical check of the acquisition.",
        "option:rtg-2026:m01:aula-01:c1:c": "A choice of the most appropriate exam.",
        "option:rtg-2026:m01:aula-01:c1:d": "A decision about how to treat the case."
      },
      "feedback": {
        "correct": "You recognized the task: comparing the image against established technical evaluation criteria.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m01:aula-01:c2": {
      "prompt": "During simulation, the instructor gives an instruction you only half understood. The equipment is already set up. Which action counts as asking for support?",
      "options": {
        "option:rtg-2026:m01:aula-01:c2:a": "Go ahead and see if the result looks acceptable.",
        "option:rtg-2026:m01:aula-01:c2:b": "Copy what the pair next to you is doing.",
        "option:rtg-2026:m01:aula-01:c2:c": "Wait quietly until someone notices.",
        "option:rtg-2026:m01:aula-01:c2:d": "State what was unclear before continuing."
      },
      "feedback": {
        "correct": "You made the uncertainty explicit and aligned with the instructor before touching the equipment.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m01:aula-02:c1": {
      "prompt": "The mock chart shows the name Rui Prado. He is already seated in the simulated imaging room. Which question verifies identity without suggesting the answer?",
      "options": {
        "option:rtg-2026:m01:aula-02:c1:a": "\"You're Rui Prado, right?\"",
        "option:rtg-2026:m01:aula-02:c1:b": "\"You came for room 2, correct?\"",
        "option:rtg-2026:m01:aula-02:c1:c": "\"Were you the one just called?\"",
        "option:rtg-2026:m01:aula-02:c1:d": "\"Could you state your full name?\""
      },
      "feedback": {
        "correct": "You asked the person to provide the identifier without suggesting the answer.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m01:aula-02:c2": {
      "prompt": "The date of birth matches, but the person states a different last name than the mock wristband shows. What should you do in this scenario?",
      "options": {
        "option:rtg-2026:m01:aula-02:c2:a": "Continue, since the date matched.",
        "option:rtg-2026:m01:aula-02:c2:b": "Use the wristband last name and continue.",
        "option:rtg-2026:m01:aula-02:c2:c": "Pause and call the team for support.",
        "option:rtg-2026:m01:aula-02:c2:d": "Explain the step and verify afterward."
      },
      "feedback": {
        "correct": "A discrepancy stops the workflow: you paused and asked the team for support.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m01:aula-03:c1": {
      "prompt": "You adjusted the height of the table the simulated patient was lying on, without touching the patient, and are about to leave the room. Which hand hygiene moment applies?",
      "options": {
        "option:rtg-2026:m01:aula-03:c1:a": "None, because you did not touch the patient.",
        "option:rtg-2026:m01:aula-03:c1:b": "Before a clean or aseptic procedure.",
        "option:rtg-2026:m01:aula-03:c1:c": "After body fluid exposure risk.",
        "option:rtg-2026:m01:aula-03:c1:d": "After touching patient surroundings."
      },
      "feedback": {
        "correct": "The table is part of the patient's surroundings: touching it calls for hand hygiene even without touching the patient.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m01:aula-03:c2": {
      "prompt": "A classmate says: \"I wore gloves the whole exam, so I don't need to clean my hands.\" What best answers that idea?",
      "options": {
        "option:rtg-2026:m01:aula-03:c2:a": "Gloves get contaminated; clean hands after removal.",
        "option:rtg-2026:m01:aula-03:c2:b": "Right: gloves replace hygiene as long as they don't tear.",
        "option:rtg-2026:m01:aula-03:c2:c": "Just rub alcohol on the gloves and reuse them.",
        "option:rtg-2026:m01:aula-03:c2:d": "Hygiene is only needed if the gloves look visibly soiled."
      },
      "feedback": {
        "correct": "Gloves are an extra barrier, not a substitute: hand hygiene comes right after removal.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m01:aula-04:c1": {
      "prompt": "In a radiography simulation, the mock order is for the lumbar spine. Already in the room, the patient asks: \"if I'm pregnant, is that a problem?\" What is your action?",
      "options": {
        "option:rtg-2026:m01:aula-04:c1:a": "Pause and report the detail to the team.",
        "option:rtg-2026:m01:aula-04:c1:b": "Reassure her: the dose is low, proceed.",
        "option:rtg-2026:m01:aula-04:c1:c": "Cancel the exam and send her home.",
        "option:rtg-2026:m01:aula-04:c1:d": "Have her sign a waiver and proceed."
      },
      "feedback": {
        "correct": "The possibility of pregnancy reached the provider who weighs benefit and risk before any exposure.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m01:aula-04:c2": {
      "prompt": "Before entering the simulated MRI room, the companion staying beside a child mentions having an implanted ear device. What does this require?",
      "options": {
        "option:rtg-2026:m01:aula-04:c2:a": "Nothing, since the exam is not for them.",
        "option:rtg-2026:m01:aula-04:c2:b": "Having them stand far from the scanner center.",
        "option:rtg-2026:m01:aula-04:c2:c": "Having the team screen them before they enter.",
        "option:rtg-2026:m01:aula-04:c2:d": "Having them remove only their watch and keys."
      },
      "feedback": {
        "correct": "Everyone entering the MRI room goes through screening, and the team needs to verify the exact device.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m01:aula-05:c1": {
      "prompt": "A neighbor of Ms. Marta works at the simulated hospital and asks you in the cafeteria what she was doing in the imaging department. Which reply protects her privacy?",
      "options": {
        "option:rtg-2026:m01:aula-05:c1:a": "Share only the exam type, not the result.",
        "option:rtg-2026:m01:aula-05:c1:b": "Tell them they can check the system themselves.",
        "option:rtg-2026:m01:aula-05:c1:c": "Say that you do not discuss patient visits.",
        "option:rtg-2026:m01:aula-05:c1:d": "Tell them, since they also work at the hospital."
      },
      "feedback": {
        "correct": "You kept the information within the care team without confirming or denying her visit.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m01:aula-05:c2": {
      "prompt": "A simulated patient asks you to explain the step again because they did not understand, and the line is long. Which approach is welcoming and keeps consent informed?",
      "options": {
        "option:rtg-2026:m01:aula-05:c2:a": "Explain it again using different words.",
        "option:rtg-2026:m01:aula-05:c2:b": "Say the physician already explained everything.",
        "option:rtg-2026:m01:aula-05:c2:c": "Ask them to sign first and ask questions later.",
        "option:rtg-2026:m01:aula-05:c2:d": "Continue, since they already agreed to come."
      },
      "feedback": {
        "correct": "You treated their question as part of care: without understanding, they cannot give informed consent.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m01:aula-06:c1": {
      "prompt": "In an MRI simulation, the patient confirms their details, the order matches their story, and they understand the explanation. At the room door, they mention wearing a medication pump attached to their body. What should you do?",
      "options": {
        "option:rtg-2026:m01:aula-06:c1:a": "Proceed, since earlier steps all checked out.",
        "option:rtg-2026:m01:aula-06:c1:b": "Ask them to detach the pump themselves and proceed.",
        "option:rtg-2026:m01:aula-06:c1:c": "Pause and alert the team.",
        "option:rtg-2026:m01:aula-06:c1:d": "Note it on the chart and check after the exam."
      },
      "feedback": {
        "correct": "The new detail came up before the door: you kept the patient outside the room and called the team that evaluates the device.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m01:aula-06:c2": {
      "prompt": "You finished the simulated acquisition and the patient left the room. The next patient has already been called. What closes the workflow before welcoming them?",
      "options": {
        "option:rtg-2026:m01:aula-06:c2:a": "Clean touched surfaces and perform hand hygiene.",
        "option:rtg-2026:m01:aula-06:c2:b": "Verify the identity of the person who just left.",
        "option:rtg-2026:m01:aula-06:c2:c": "Leave room cleaning until the end of the shift.",
        "option:rtg-2026:m01:aula-06:c2:d": "Explain the step to the next patient in the hall."
      },
      "feedback": {
        "correct": "Clean surfaces and hand hygiene close one workflow and open the next.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m01:aula-01": {
      "hook": "Complete the sentence: I understood the goal, but I need to clarify...",
      "guided": {
        "prompt": "The simulation sheet states the goal, but uses a term you do not recognize. Before touching the controls, what helps define your task?",
        "options": {
          "option:rtg-2026:m01:aula-01:rg:a": "Repeat what a classmate did without checking first.",
          "option:rtg-2026:m01:aula-01:rg:b": "Adjust the controls by trial and error until the screen changes.",
          "option:rtg-2026:m01:aula-01:rg:c": "Treat the instructor's silence as approval.",
          "option:rtg-2026:m01:aula-01:rg:d": "Name the unclear term and ask for guidance."
        },
        "feedback": {
          "correct": "Describing what is unclear lets you receive specific guidance before taking action.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In another simulation, the team has already chosen the exam and set the criteria. You compare the framing you obtained against those criteria. What does this check verify?",
        "options": {
          "option:rtg-2026:m01:aula-01:rt:a": "Whether the acquisition meets the given criteria.",
          "option:rtg-2026:m01:aula-01:rt:b": "Whether the clinical hypothesis is confirmed.",
          "option:rtg-2026:m01:aula-01:rt:c": "Whether the current treatment should change.",
          "option:rtg-2026:m01:aula-01:rt:d": "Whether another exam should replace this one."
        },
        "feedback": {
          "correct": "The comparison verifies the acquisition: what was obtained against what was defined.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m01:aula-02": {
      "hook": "Before answering, finish this line: I only continue after I confirm...",
      "guided": {
        "prompt": "The simulated patient is in the first waiting chair, and a classmate says they are next. Identity has not been checked yet. What is the next step?",
        "options": {
          "option:rtg-2026:m01:aula-02:rg:a": "Ask for their details and compare.",
          "option:rtg-2026:m01:aula-02:rg:b": "Call the chart name and continue.",
          "option:rtg-2026:m01:aula-02:rg:c": "Rely on the waiting-room order.",
          "option:rtg-2026:m01:aula-02:rg:d": "Explain the step and check at the end."
        },
        "feedback": {
          "correct": "Asking for and comparing two identifiers confirms identity without relying on place in line.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In another simulation, you explain the step and the person replies \"uh-huh\" while looking at the floor. What helps check whether they understood?",
        "options": {
          "option:rtg-2026:m01:aula-02:rt:a": "Ask \"got it?\" and accept another \"uh-huh.\"",
          "option:rtg-2026:m01:aula-02:rt:b": "Ask them to tell you what they will do next.",
          "option:rtg-2026:m01:aula-02:rt:c": "Repeat the exact sentence louder and slower.",
          "option:rtg-2026:m01:aula-02:rt:d": "Continue, since they asked no questions."
        },
        "feedback": {
          "correct": "When the person describes the step in their own words, you see what is clear and what needs another pass.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m01:aula-03": {
      "hook": "Complete the sentence: after touching the patient or nearby surfaces, I...",
      "guided": {
        "prompt": "You helped Mr. Jorge off the table and he left the simulated room. Before typing on the control panel, what belongs here?",
        "options": {
          "option:rtg-2026:m01:aula-03:rg:a": "Perform hand hygiene: you touched the patient.",
          "option:rtg-2026:m01:aula-03:rg:b": "Put on gloves so the control panel stays clean.",
          "option:rtg-2026:m01:aula-03:rg:c": "Nothing yet: hand hygiene waits until shift end.",
          "option:rtg-2026:m01:aula-03:rg:d": "Clean only the panel after entering the data."
        },
        "feedback": {
          "correct": "After touching the patient, hand hygiene comes before the next contact, including the control panel.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In a simulated portable exam, the detector rested on the bed next to the patient. You did not touch the patient and are moving the unit to the next bed. What must happen in between?",
        "options": {
          "option:rtg-2026:m01:aula-03:rt:a": "Move straight on, since you did not touch the patient.",
          "option:rtg-2026:m01:aula-03:rt:b": "Only replace the mattress cover on the first bed.",
          "option:rtg-2026:m01:aula-03:rt:c": "Pull fresh gloves over the pair you are wearing.",
          "option:rtg-2026:m01:aula-03:rt:d": "Clean the detector and perform hand hygiene."
        },
        "feedback": {
          "correct": "You broke both paths between beds: the equipment that touched the bed and the hands carrying it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m01:aula-04": {
      "hook": "Complete the sentence: the order says one thing, the patient says another, so I...",
      "guided": {
        "prompt": "The mock order says \"left shoulder.\" The simulated patient points to their right shoulder and says that is where it hurts. What is the next step?",
        "options": {
          "option:rtg-2026:m01:aula-04:rg:a": "Pause and clarify the side with the team.",
          "option:rtg-2026:m01:aula-04:rg:b": "Follow the order, since it is the official document.",
          "option:rtg-2026:m01:aula-04:rg:c": "Follow the patient, since they know where it hurts.",
          "option:rtg-2026:m01:aula-04:rg:d": "Cross out the order and write \"right.\""
        },
        "feedback": {
          "correct": "With order and history in conflict, you paused and reached out to someone who can clarify the side.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "At the simulated CT reception desk, while putting away her bag, a patient mentions a positive pregnancy test yesterday. The mock order does not mention pregnancy. What is your role?",
        "options": {
          "option:rtg-2026:m01:aula-04:rt:a": "Proceed, since she made no complaint.",
          "option:rtg-2026:m01:aula-04:rt:b": "Place a lead apron on her and run the scan.",
          "option:rtg-2026:m01:aula-04:rt:c": "Reschedule her yourself for another month.",
          "option:rtg-2026:m01:aula-04:rt:d": "Alert the team before any step begins."
        },
        "feedback": {
          "correct": "The detail missing from the order reached the decision-makers before any radiation exposure.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m01:aula-05": {
      "hook": "Complete the sentence: I only share patient information with...",
      "guided": {
        "prompt": "In the simulation elevator, a classmate starts sharing the full name and details of the case they just finished. Other people are riding too. What do you do?",
        "options": {
          "option:rtg-2026:m01:aula-05:rg:a": "Finish the story while speaking more quietly.",
          "option:rtg-2026:m01:aula-05:rg:b": "Listen silently, since you did not start it.",
          "option:rtg-2026:m01:aula-05:rg:c": "Suggest continuing in a private area.",
          "option:rtg-2026:m01:aula-05:rg:d": "Swap the patient's name for a nickname."
        },
        "feedback": {
          "correct": "You stopped the exposure without embarrassing your classmate and moved the conversation where it belongs.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In another simulation, a teenager arrives for an x-ray and quietly states the name they prefer to be called, which is also listed on the mock chart along with their identifiers. How do you address them?",
        "options": {
          "option:rtg-2026:m01:aula-05:rt:a": "By the name their companion uses in the room.",
          "option:rtg-2026:m01:aula-05:rt:b": "By the name they asked you to use.",
          "option:rtg-2026:m01:aula-05:rt:c": "By the imaging order number.",
          "option:rtg-2026:m01:aula-05:rt:d": "As \"patient\" to avoid making any mistake."
        },
        "feedback": {
          "correct": "You respected the name they requested, while identity stays verified through the chart identifiers.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m01:aula-06": {
      "hook": "Complete the sentence: before explaining the step, I need to know...",
      "guided": {
        "prompt": "The simulated patient walks into the room, and you already know which exam is scheduled for this slot. Which question comes first in the workflow?",
        "options": {
          "option:rtg-2026:m01:aula-06:rg:a": "\"Have you ever had this exam before in your life?\"",
          "option:rtg-2026:m01:aula-06:rg:b": "\"Could you state your name and date of birth?\"",
          "option:rtg-2026:m01:aula-06:rg:c": "\"Did you clearly understand what we are doing now?\"",
          "option:rtg-2026:m01:aula-06:rg:d": "\"You're here for the 2:00 PM x-ray, right?\""
        },
        "feedback": {
          "correct": "The workflow starts with who it is: the person states their details and you compare with the record.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In the simulated mammography room, the patient confirms her details and order. After hearing your explanation, she says: \"I don't understand why I need to remove my shirt.\" What comes next?",
        "options": {
          "option:rtg-2026:m01:aula-06:rt:a": "Proceed, since her details and order matched.",
          "option:rtg-2026:m01:aula-06:rt:b": "Call the next patient and leave this one to think it over.",
          "option:rtg-2026:m01:aula-06:rt:c": "Say it is policy and not up for discussion.",
          "option:rtg-2026:m01:aula-06:rt:d": "Explain again using different words."
        },
        "feedback": {
          "correct": "You returned to the open step: without understanding, she cannot give informed consent.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
