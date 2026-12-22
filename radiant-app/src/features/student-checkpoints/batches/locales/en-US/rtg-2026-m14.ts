// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M14_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m14",
  "unitId": "unit:rtg-2026:m14",
  "contentVersion": "rtg-2026-m14-v1",
  "locale": "en-US",
  "materialSha256": "0c24a0e7c43edf3e4ef486cbf6eff81c5edb9b16fd901455b1dd95a459fd105b",
  "presentation": {
    "title": "Quality, Management, and Integration",
    "description": "Close the core with what sustains a reliable service: quality control tests and logs, protected data, fair workflow, critical reading, waste handling, and new cases.",
    "unitTitle": "Quality, Management, and Integration",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Quality, Management, and Integration."
    }
  },
  "activities": {
    "activity:rtg-2026:m14:aula-01": {
      "step:rtg-2026:m14:aula-01:abertura": {
        "kind": "presentation",
        "title": "Quality Assurance and Quality Control",
        "body": "Distinguish the written procedure, test, record, and corrective action in a quality assurance program.",
        "dialogue": {
          "setting": "Radiography room before the first exam",
          "lines": [
            {
              "text": "Before the first patient, I do the daily check and log the result. Today's result was out of range."
            },
            {
              "text": "But the test image looks fine. Can't we keep going and deal with it later?"
            },
            {
              "text": "What does each part do here: the procedure, the test, the record, and the correction?"
            }
          ]
        }
      },
      "step:rtg-2026:m14:aula-01:conceito": {
        "kind": "presentation",
        "title": "Four Parts of a Quality Program",
        "body": "Every service that uses radiation in medicine needs a quality assurance program. It has four connected parts. Staff follow a written procedure. Testing measures equipment performance against a standard. Acceptance testing follows installation. Constancy testing repeats at intervals the facility sets while the equipment is in use. Each result goes into a record the facility keeps. If a result falls outside the standard, tell your supervisor. The responsible team investigates the cause, corrects it, and documents the action. After the adjustment, they repeat the test. Quality control is the measurement part. Quality assurance is the whole program.",
        "keyPoints": [
          "Procedures guide the work, tests measure performance, records document results, and corrective action addresses the cause.",
          "Acceptance testing follows installation. Constancy testing continues during use.",
          "Record any result outside the standard and notify your supervisor."
        ]
      },
      "interaction:rtg-2026:m14:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Think back to technique and image quality. What does it mean for the patient when you repeat an image because of a technical problem?",
        "help": "Think about what the patient receives each time the equipment is activated.",
        "feedback": {
          "correct": "Each repeat adds dose without a benefit for the patient. Avoiding repeats is one purpose of a quality program.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Think back to technique and image quality. What does it mean for the patient when you repeat an image because of a technical problem?",
        "options": {
          "option:rtg-2026:m14:aula-01:i1:a": {
            "label": "Nothing changes, because the original digital image is deleted",
            "explanation": "Deleting the file can't undo the patient's exposure. Review what the patient receives with each acquisition."
          },
          "option:rtg-2026:m14:aula-01:i1:b": {
            "label": "They get a more complete exam with two images to compare",
            "explanation": "The second image replaces the first. Think about what the patient gets from the repeat."
          },
          "option:rtg-2026:m14:aula-01:i1:c": {
            "label": "They get an extra exposure that could have been avoided",
            "explanation": "Each repeat adds dose without a benefit for the patient. Avoiding repeats is one purpose of a quality program."
          },
          "option:rtg-2026:m14:aula-01:i1:d": {
            "label": "Their total dose goes down because the second image takes less time",
            "explanation": "Taking the repeat faster doesn't cancel the first dose. The second acquisition adds to the first."
          }
        }
      },
      "interaction:rtg-2026:m14:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each part of the quality program to what it does.",
        "help": "Ask whether each part comes before, during, or after the measurement.",
        "feedback": {
          "correct": "You matched all four. The procedure guides the work, the test measures it, the record documents it, and corrective action addresses the cause.",
          "incorrect": "For each part, ask whether it gives instructions, measures, documents a result, or solves a problem."
        },
        "prompt": "Match each part of the quality program to what it does.",
        "pairs": {
          "pair:rtg-2026:m14:aula-01:i2:1": {
            "left": "Written procedure",
            "right": "Tells the team how to do the work every day"
          },
          "pair:rtg-2026:m14:aula-01:i2:2": {
            "left": "Constancy test",
            "right": "Measures performance during use and compares it to the standard"
          },
          "pair:rtg-2026:m14:aula-01:i2:3": {
            "left": "Record",
            "right": "Documents the result and stays on file at the facility"
          },
          "pair:rtg-2026:m14:aula-01:i2:4": {
            "left": "Corrective action",
            "right": "Addresses the cause when the result is out of range"
          }
        }
      },
      "interaction:rtg-2026:m14:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: The daily check is out of range. Put the quality program steps in the order taught in this lesson.",
        "help": "The cycle begins and ends with the same activity.",
        "feedback": {
          "correct": "You followed the cycle: test, compare, record and notify, correct the cause, then test again to confirm.",
          "incorrect": "Review the sequence. Test before comparing, notify before correcting, and repeat the test to close the cycle."
        },
        "prompt": "The daily check is out of range. Put the quality program steps in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:m14:aula-01:i3:5": "Repeat the test and record the new result",
          "item:rtg-2026:m14:aula-01:i3:1": "Run the test according to the written procedure",
          "item:rtg-2026:m14:aula-01:i3:3": "Record the result and notify your supervisor",
          "item:rtg-2026:m14:aula-01:i3:4": "Have the responsible team investigate and correct the cause",
          "item:rtg-2026:m14:aula-01:i3:2": "Compare the result with the facility's standard"
        }
      },
      "interaction:rtg-2026:m14:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do before any patient exam on this unit?",
        "help": "What does the measured result tell you about the equipment, regardless of how the image looks?",
        "feedback": {
          "correct": "You documented the result and brought the decision to the person responsible for the equipment before exposing anyone.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do before any patient exam on this unit?",
        "context": "It's the start of your simulated shift. You help Caio run the daily check on a radiography unit. Today's result is outside the range on the facility's log sheet, even though the test image looks normal. The first patient is waiting at the door, and the supervisor is in the next room.",
        "options": {
          "option:rtg-2026:m14:aula-01:i4:a": {
            "label": "Go ahead with the exam and log the result at the end of the shift",
            "explanation": "Going ahead exposes the patient before the equipment's performance has been verified. Review what to do with an out-of-range result."
          },
          "option:rtg-2026:m14:aula-01:i4:b": {
            "label": "Repeat the test until a value comes back within range",
            "explanation": "Repeating until you get a passing result hides the first one. Review how to handle an out-of-range result."
          },
          "option:rtg-2026:m14:aula-01:i4:c": {
            "label": "Record the result and tell my supervisor right away",
            "explanation": "You documented the result and brought the decision to the person responsible for the equipment before exposing anyone."
          },
          "option:rtg-2026:m14:aula-01:i4:d": {
            "label": "Adjust the technique on my own to compensate",
            "explanation": "Changing the technique only changes the exam. It doesn't address the cause, and that decision is outside your role in this simulation."
          }
        }
      },
      "interaction:rtg-2026:m14:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In another simulated room, the CT scanner comes back from maintenance with a part replaced. The schedule is full. What does the quality program require before seeing patients?",
        "help": "Is the equipment in the same condition today as it was before maintenance?",
        "feedback": {
          "correct": "After an adjustment or replacement, the team repeats the tests related to what changed and files the report at the facility.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In another simulated room, the CT scanner comes back from maintenance with a part replaced. The schedule is full. What does the quality program require before seeing patients?",
        "options": {
          "option:rtg-2026:m14:aula-01:i5:a": {
            "label": "Test the affected parameters and record the result",
            "explanation": "After an adjustment or replacement, the team repeats the tests related to what changed and files the report at the facility."
          },
          "option:rtg-2026:m14:aula-01:i5:b": {
            "label": "Nothing. The service company already fixed it yesterday",
            "explanation": "The facility needs measurements to show the performance is back within range. Review what closes the cycle."
          },
          "option:rtg-2026:m14:aula-01:i5:c": {
            "label": "Only tell the next shift about the replacement",
            "explanation": "Telling the next shift helps. You still need a measurement and a record. Review what comes after an adjustment."
          },
          "option:rtg-2026:m14:aula-01:i5:d": {
            "label": "See patients first and test when the schedule clears",
            "explanation": "Seeing patients before testing exposes them to equipment whose performance hasn't been checked."
          }
        }
      },
      "step:rtg-2026:m14:aula-01:fecho": {
        "kind": "presentation",
        "title": "Measure and Document Quality",
        "body": "You can now identify the procedure, test, record, and corrective action in a quality assurance program. If a result is outside the standard, record it and notify your supervisor before the next exam.",
        "dialogue": {
          "lines": [
            {
              "text": "A good-looking image tells you one thing. The measurement and the log tell you whether the equipment passed the test."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m14:aula-02": {
      "step:rtg-2026:m14:aula-02:abertura": {
        "kind": "presentation",
        "title": "Accurate Records and Patient Privacy",
        "body": "Verify a medical record and handle a mismatch while protecting the patient's information.",
        "dialogue": {
          "setting": "CT workstation",
          "lines": [
            {
              "text": "The order says Marta Souza, born in 1961. The screen says Marta Sousa, 1967. It's probably a typo. I'll fix it here."
            },
            {
              "text": "Before you change it, how do you know which one is right?"
            },
            {
              "text": "And who needs to see the mismatch to get it resolved?"
            }
          ]
        }
      },
      "step:rtg-2026:m14:aula-02:conceito": {
        "kind": "presentation",
        "title": "Verify, Stop, and Tell the Right Person",
        "body": "A reliable record matches the patient and contains accurate, up-to-date information. Send changes to the staff who update the record. Before providing care, verify at least two identifiers, such as full name and date of birth, against the patient, the order, and the screen. If they differ, stop before acquiring images, describe what you found, and ask the team for help. Only staff authorized by the facility can make corrections. Patient information is confidential. Share it only with people involved in the patient's care who need it. Resolve mismatches through approved facility channels without photographing the screen or using group chats.",
        "keyPoints": [
          "Verify two identifiers before providing care.",
          "When details don't match, stop, describe the mismatch, and ask for help.",
          "Share only what's needed, through an approved facility channel."
        ]
      },
      "interaction:rtg-2026:m14:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Think back to patient identification. What do you verify to confirm someone's identity before a simulated exam?",
        "help": "How many details need to match, and what kind of details are they?",
        "feedback": {
          "correct": "Verifying two identifiers with the patient before providing care reduces the risk of mixing up two people.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Think back to patient identification. What do you verify to confirm someone's identity before a simulated exam?",
        "options": {
          "option:rtg-2026:m14:aula-02:i1:a": {
            "label": "Just the first name, called out in the waiting room",
            "explanation": "People can share a first name. Review how many identifiers the check requires."
          },
          "option:rtg-2026:m14:aula-02:i1:b": {
            "label": "Two identifiers: full name and date of birth",
            "explanation": "Verifying two identifiers with the patient before providing care reduces the risk of mixing up two people."
          },
          "option:rtg-2026:m14:aula-02:i1:c": {
            "label": "The room number and time listed on the department schedule",
            "explanation": "The room and time tell you where and when the exam is happening. Review what identifies the patient."
          },
          "option:rtg-2026:m14:aula-02:i1:d": {
            "label": "The type of exam, by asking if the person is here for a CT scan",
            "explanation": "Two people can be scheduled for the same exam. The exam type can't identify the patient."
          }
        }
      },
      "interaction:rtg-2026:m14:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do about the mismatch between the order and the screen?",
        "help": "The patient confirmed her own information. Does that tell you who's authorized to change the facility's record?",
        "feedback": {
          "correct": "You stopped before acquiring images and brought both records to someone who can verify and correct them.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do about the mismatch between the order and the screen?",
        "context": "In the simulation, the paper order says Marta Souza, born March 12, 1961. The workstation Modality Worklist says Marta Sousa, born March 12, 1967. The patient says her last name is spelled with a z and confirms she was born in 1961. You haven't started acquiring images.",
        "options": {
          "option:rtg-2026:m14:aula-02:i2:a": {
            "label": "Change the name and year at the workstation and continue",
            "explanation": "Making the change yourself would put an unverified correction into the system. Review who's allowed to edit the record."
          },
          "option:rtg-2026:m14:aula-02:i2:b": {
            "label": "Continue because the first name and day of birth match",
            "explanation": "A partial match isn't enough. The last name and birth year differ. Review what to do when details conflict."
          },
          "option:rtg-2026:m14:aula-02:i2:c": {
            "label": "Stop, describe the mismatch, and call the team",
            "explanation": "You stopped before acquiring images and brought both records to someone who can verify and correct them."
          },
          "option:rtg-2026:m14:aula-02:i2:d": {
            "label": "Select another Marta from the list with similar information",
            "explanation": "A similar record may belong to another person. Choosing by resemblance creates the very error the check is meant to prevent."
          }
        }
      },
      "interaction:rtg-2026:m14:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each simulated situation to the action that protects the information.",
        "help": "Could the information be wrong, leave the system, or reach someone who doesn't need it?",
        "feedback": {
          "correct": "You matched each situation to its action: stop for a mismatch, show without copying, limit access, and keep the record current.",
          "incorrect": "For each example, ask what the risk is: proceeding with an error, copying information, opening it for the wrong person, or keeping outdated information."
        },
        "prompt": "Match each simulated situation to the action that protects the information.",
        "pairs": {
          "pair:rtg-2026:m14:aula-02:i3:1": {
            "left": "The order and screen show different dates of birth",
            "right": "Stop before acquiring images and ask the team for help"
          },
          "pair:rtg-2026:m14:aula-02:i3:2": {
            "left": "You need to show the supervisor the mismatch",
            "right": "Use the workstation without taking a photo of the screen"
          },
          "pair:rtg-2026:m14:aula-02:i3:3": {
            "left": "A coworker from another department asks to see the exam",
            "right": "Keep it closed because the coworker isn't involved in this patient's care"
          },
          "pair:rtg-2026:m14:aula-02:i3:4": {
            "left": "The patient says the phone number on file has changed",
            "right": "Refer the update to the department that maintains the record"
          }
        }
      },
      "interaction:rtg-2026:m14:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What is the safe action at this point?",
        "help": "This record affects two people. What keeps the error from moving further through the system?",
        "feedback": {
          "correct": "You stopped the images from being sent and let someone who can correct the record investigate the mix-up without another exposure.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What is the safe action at this point?",
        "context": "In a radiography simulation, you finish the exam and notice that Mr. Jorge's images were saved to another patient's record because the wrong person was selected in the worklist. The images haven't been sent for interpretation yet. Duda suggests deleting everything and repeating the exam so no one finds out.",
        "options": {
          "option:rtg-2026:m14:aula-02:i4:a": {
            "label": "Delete the images and repeat Mr. Jorge's exam",
            "explanation": "Repeating the exam exposes Mr. Jorge again without need. Deleting the images removes what the team needs to investigate the mix-up."
          },
          "option:rtg-2026:m14:aula-02:i4:b": {
            "label": "Notify the supervisor now and hold the images",
            "explanation": "You stopped the images from being sent and let someone who can correct the record investigate the mix-up without another exposure."
          },
          "option:rtg-2026:m14:aula-02:i4:c": {
            "label": "Rename the record on your own and send it for interpretation",
            "explanation": "Renaming it yourself changes two patients' records without verification. Review who's authorized to make this correction."
          },
          "option:rtg-2026:m14:aula-02:i4:d": {
            "label": "Send the images as they are and mention it when the report comes back",
            "explanation": "Sending the images now would put one person's exam in another person's history. Review what needs to happen first."
          }
        }
      },
      "interaction:rtg-2026:m14:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: At a crowded mammography check-in desk in the simulation, the receptionist needs to confirm Ms. Marta's date of birth. How can the receptionist verify it privately?",
        "help": "The check still needs to happen. Think about who needs to hear the information.",
        "feedback": {
          "correct": "The patient provides the information, and the receptionist compares it with the record without sharing it with the people in line.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "At a crowded mammography check-in desk in the simulation, the receptionist needs to confirm Ms. Marta's date of birth. How can the receptionist verify it privately?",
        "options": {
          "option:rtg-2026:m14:aula-02:i5:a": {
            "label": "Read the date aloud and ask Ms. Marta to nod if it's correct",
            "explanation": "Reading it out loud shares it with everyone nearby, and a patient can nod by mistake. Review how to verify it privately."
          },
          "option:rtg-2026:m14:aula-02:i5:b": {
            "label": "Skip the check because too many people can hear",
            "explanation": "Skipping the check leaves identification incomplete. Look for a way to check the information while protecting it."
          },
          "option:rtg-2026:m14:aula-02:i5:c": {
            "label": "Ask the person who came with Ms. Marta to call out the date",
            "explanation": "Asking from a distance broadcasts the question and the answer. Review who needs to see the information."
          },
          "option:rtg-2026:m14:aula-02:i5:d": {
            "label": "Ask her to show ID or quietly state her date of birth",
            "explanation": "The patient provides the information, and the receptionist compares it with the record without sharing it with the people in line."
          }
        }
      },
      "step:rtg-2026:m14:aula-02:fecho": {
        "kind": "presentation",
        "title": "Accurate Information, Shared Only as Needed",
        "body": "You can now check identifiers against the patient, the order, and the screen, stop at a mismatch, and report it to someone who can resolve it through an approved facility channel.",
        "dialogue": {
          "lines": [
            {
              "text": "So I'll show Prof. Lia the mismatch here at the workstation. She'll find the person who can correct it."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m14:aula-03": {
      "step:rtg-2026:m14:aula-03:abertura": {
        "kind": "presentation",
        "title": "Scheduling, Access, and Patient-Centered Care",
        "body": "Organize a patient schedule under constraints and explain the reason for each proposed priority.",
        "dialogue": {
          "setting": "Imaging department at a public hospital on a busy morning",
          "lines": [
            {
              "text": "One room closed for maintenance, so its whole morning schedule moved here. Some patients have been waiting since seven."
            },
            {
              "text": "Excuse me, I was here first. Why did the man on the stretcher go ahead of me?",
              "name": "Ms. Marta"
            },
            {
              "text": "What explains the order? How can you explain it without discussing his case?"
            }
          ]
        }
      },
      "step:rtg-2026:m14:aula-03:conceito": {
        "kind": "presentation",
        "title": "A Fair Schedule Has Clear Reasons",
        "body": "When rooms or time are limited, arrival time alone isn't enough. The clinical team assesses urgency and risk first. Emergencies need immediate care. Other priority cases move up, and everyone else waits their turn. Frailty or the need for support, such as advanced age, pregnancy, or limited mobility, also matters under facility policy and local rules. Some groups have guaranteed priority in many places. Use clinical criteria without discrimination. In the simulation, identify constraints, propose an order to your supervisor with reasons, and explain the wait without disclosing anyone's information.",
        "keyPoints": [
          "The clinical team assesses severity and risk.",
          "A patient's condition determines priority.",
          "Explain the reason for the wait while keeping other patients' information private."
        ]
      },
      "interaction:rtg-2026:m14:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Think back to the last lesson. When explaining why another patient was seen first, what must you keep out of the explanation?",
        "help": "Which of these details belongs to someone else?",
        "feedback": {
          "correct": "The reason for another person's care is their private information. Explain the general criteria and keep their case private.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Think back to the last lesson. When explaining why another patient was seen first, what must you keep out of the explanation?",
        "options": {
          "option:rtg-2026:m14:aula-03:i1:a": {
            "label": "The facility's general criteria for scheduling patients",
            "explanation": "You can and should explain the general criteria. Review what the previous lesson taught you to protect."
          },
          "option:rtg-2026:m14:aula-03:i1:b": {
            "label": "An estimate of how much longer the wait will be",
            "explanation": "Giving a wait estimate helps the patient without sharing someone else's information. Review what should stay out of the discussion."
          },
          "option:rtg-2026:m14:aula-03:i1:c": {
            "label": "An apology for the scheduling delay",
            "explanation": "Apologizing for the delay doesn't disclose anyone's information."
          },
          "option:rtg-2026:m14:aula-03:i1:d": {
            "label": "The health information of the patient who was seen first",
            "explanation": "The reason for another person's care is their private information. Explain the general criteria and keep their case private."
          }
        }
      },
      "interaction:rtg-2026:m14:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each fact from the simulated morning at a public hospital with the type of factor it represents.",
        "help": "Focus on where each fact comes from, regardless of who it helps.",
        "feedback": {
          "correct": "You identified all four factors: department constraints, frailty and support needs, the team's assessment, and arrival time.",
          "incorrect": "Ask where each fact comes from: the department, the person's need for support, the team's assessment, or the clock."
        },
        "prompt": "Match each fact from the simulated morning at a public hospital with the type of factor it represents.",
        "pairs": {
          "pair:rtg-2026:m14:aula-03:i2:1": {
            "left": "Room 2 closed for maintenance",
            "right": "Department constraint"
          },
          "pair:rtg-2026:m14:aula-03:i2:2": {
            "left": "A 72-year-old patient needs help walking",
            "right": "Frailty and need for support"
          },
          "pair:rtg-2026:m14:aula-03:i2:3": {
            "left": "The clinical team classified a case as urgent",
            "right": "Severity and risk assessed by the team"
          },
          "pair:rtg-2026:m14:aula-03:i2:4": {
            "left": "A patient arrived at 7:10 a.m. with no other factors",
            "right": "Order of arrival"
          }
        }
      },
      "interaction:rtg-2026:m14:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the steps for rearranging the simulated morning schedule in the order taught in this lesson.",
        "help": "What do you need to know before making a proposal? Who needs to approve it before you explain the wait?",
        "feedback": {
          "correct": "Start with the facts and criteria. Then make your proposal to the person who decides. Finally, explain the wait to patients.",
          "incorrect": "Review the concept. Identify the constraints before proposing an order and wait for the supervisor's decision before explaining the wait."
        },
        "prompt": "Put the steps for rearranging the simulated morning schedule in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:m14:aula-03:i3:3": "Propose an order to the supervisor and explain each choice",
          "item:rtg-2026:m14:aula-03:i3:1": "Identify constraints: rooms, times, and patient preparation",
          "item:rtg-2026:m14:aula-03:i3:4": "Explain the wait while protecting each patient's information",
          "item:rtg-2026:m14:aula-03:i3:2": "Identify urgency and frailty as assessed by the team"
        }
      },
      "interaction:rtg-2026:m14:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which answer shows respect for both Ms. Marta and Mr. Jorge?",
        "help": "Ms. Marta needs to understand the criteria. Which details aren't hers to know?",
        "feedback": {
          "correct": "You explained the criteria, acknowledged her wait, and offered to find out something concrete without sharing his case.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which answer shows respect for both Ms. Marta and Mr. Jorge?",
        "context": "In the simulation, Ms. Marta, 58, has waited 40 minutes for an x-ray. She saw the nursing team bring Mr. Jorge in on a stretcher as an urgent case. When he was seen first, she came to the desk upset and asked why he went ahead of her.",
        "options": {
          "option:rtg-2026:m14:aula-03:i4:a": {
            "label": "\"He's in serious condition. They think he broke his hip. You understand, right?\"",
            "explanation": "That answer explains the order by disclosing Mr. Jorge's health information. Review what stays private."
          },
          "option:rtg-2026:m14:aula-03:i4:b": {
            "label": "\"The team sees urgent cases first. I'll check how much longer you'll need to wait.\"",
            "explanation": "You explained the criteria, acknowledged her wait, and offered to find out something concrete without sharing his case."
          },
          "option:rtg-2026:m14:aula-03:i4:c": {
            "label": "\"Those are the rules. Complaining will just make your wait longer.\"",
            "explanation": "Threatening a longer wait punishes the question. Review how you can acknowledge her frustration and explain the wait."
          },
          "option:rtg-2026:m14:aula-03:i4:d": {
            "label": "\"I don't know. I just call whoever comes up on the screen. Please wait over there.\"",
            "explanation": "Telling Ms. Marta to wait leaves her without the explanation she's entitled to."
          }
        }
      },
      "interaction:rtg-2026:m14:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you tell the supervisor so they can decide whom to reschedule?",
        "help": "How many factors appear in this case, and who has to weigh them?",
        "feedback": {
          "correct": "You provided all three facts with their reasons and left the decision with the person responsible for the schedule.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you tell the supervisor so they can decide whom to reschedule?",
        "context": "It's late afternoon in a public hospital MRI simulation. One exam ran long, and there are slots for only two of the three patients waiting. The care team's physician marked the first exam as urgent. The second patient is 81. The third arrived before the others for a routine exam. The supervisor asks for your proposal.",
        "options": {
          "option:rtg-2026:m14:aula-03:i5:a": {
            "label": "Who arrived first, because it's the easiest criterion to explain",
            "explanation": "Arrival time is one factor. Using it alone leaves out clinical urgency and frailty. Review the other criteria."
          },
          "option:rtg-2026:m14:aula-03:i5:b": {
            "label": "Which case is urgent, who may need support, and who arrived first",
            "explanation": "You provided all three facts with their reasons and left the decision with the person responsible for the schedule."
          },
          "option:rtg-2026:m14:aula-03:i5:c": {
            "label": "My suggestion to reschedule whoever seems least bothered",
            "explanation": "Patience isn't a criterion. Patients who complain less would always come last. Review what justifies a scheduling decision."
          },
          "option:rtg-2026:m14:aula-03:i5:d": {
            "label": "Nothing. I'll set the order and tell the three people waiting",
            "explanation": "Deciding on your own takes the decision away from the supervisor, who's responsible in this simulation."
          }
        }
      },
      "step:rtg-2026:m14:aula-03:fecho": {
        "kind": "presentation",
        "title": "Explain the Reason for the Wait",
        "body": "You can now identify constraints, recognize urgency assessed by the team and frailty that calls for support, propose a patient order with reasons, and explain the wait without discussing anyone else's case.",
        "dialogue": {
          "lines": [
            {
              "text": "I understand now. Waiting feels different when I know why.",
              "name": "Ms. Marta"
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m14:aula-04": {
      "step:rtg-2026:m14:aula-04:abertura": {
        "kind": "presentation",
        "title": "Research and Critical Reading",
        "body": "Distinguish the source, evidence, uncertainty, and commercial claims in technical material.",
        "dialogue": {
          "setting": "Study room at the clinical training site",
          "lines": [
            {
              "text": "Look at this brochure. \"Our detector reduces dose by 40% without sacrificing image quality.\" Can I cite it in my paper?"
            },
            {
              "text": "Who wrote that, who measured it, and who benefits if you believe it?"
            },
            {
              "text": "Let's ask four things. Where did it come from, what backs it up, how certain is it, and who's selling something?"
            }
          ]
        }
      },
      "step:rtg-2026:m14:aula-04:conceito": {
        "kind": "presentation",
        "title": "Four Questions for Any Source",
        "body": "Ask four questions in order when you read a technical text. Source: Who wrote it, and where was it published? Evidence: What kind of study supports the claim? Systematic reviews and multiple well-run trials carry more weight than small series or opinions. Uncertainty: Are there limitations, biases, or conflicting results? These reduce confidence. Financial interest: Does the author profit from sales? Disclosing a financial tie lets readers judge the finding. It doesn't make the finding false. Use a manufacturer's brochure to start looking for independent research. Department protocols should draw on the manufacturer's instructions and current scientific evidence.",
        "keyPoints": [
          "Ask about source, evidence, uncertainty, and financial interest in that order.",
          "The study design determines how much weight a claim carries.",
          "Disclosed financial ties call for a closer look at the evidence."
        ]
      },
      "interaction:rtg-2026:m14:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Think back to this unit's first lesson. In a quality program, what shows that someone ran a test and what result they got?",
        "help": "Which of the four parts of the quality program exists so the team can look something up later?",
        "feedback": {
          "correct": "The record provides evidence that the test happened. Today you'll look for the equivalent in a text: what supports the claim.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Think back to this unit's first lesson. In a quality program, what shows that someone ran a test and what result they got?",
        "options": {
          "option:rtg-2026:m14:aula-04:i1:a": {
            "label": "The record kept on file at the facility",
            "explanation": "The record provides evidence that the test happened. Today you'll look for the equivalent in a text: what supports the claim."
          },
          "option:rtg-2026:m14:aula-04:i1:b": {
            "label": "The memory of the person who worked that shift",
            "explanation": "A memory can't be verified or compared with another day's result. Review what keeps the result available."
          },
          "option:rtg-2026:m14:aula-04:i1:c": {
            "label": "How good the last image looked on the screen",
            "explanation": "Appearance doesn't provide the test measurement. Review what gets saved after a test."
          },
          "option:rtg-2026:m14:aula-04:i1:d": {
            "label": "The word of the equipment manufacturer",
            "explanation": "The manufacturer states the expected performance. The facility documents the test run that day."
          }
        }
      },
      "interaction:rtg-2026:m14:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each excerpt from technical material to the question it helps answer.",
        "help": "Each excerpt answers a different question.",
        "feedback": {
          "correct": "You found all four clues: the origin of the text, study design, variation in the results, and the author's financial tie.",
          "incorrect": "Review what each excerpt covers: who published it, what study was done, what limited the result, or who paid."
        },
        "prompt": "Match each excerpt from technical material to the question it helps answer.",
        "pairs": {
          "pair:rtg-2026:m14:aula-04:i2:1": {
            "left": "\"A journal article with authors and a publication date\"",
            "right": "Source: Where the text comes from"
          },
          "pair:rtg-2026:m14:aula-04:i2:2": {
            "left": "\"A systematic review of 12 studies\"",
            "right": "Evidence: What supports the claim"
          },
          "pair:rtg-2026:m14:aula-04:i2:3": {
            "left": "\"Findings varied across hospitals\"",
            "right": "Uncertainty: How confident you can be"
          },
          "pair:rtg-2026:m14:aula-04:i2:4": {
            "left": "\"Study funded by the manufacturer\"",
            "right": "Financial interest: Who benefits from the conclusion"
          }
        }
      },
      "interaction:rtg-2026:m14:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the critical reading questions in the order taught in this lesson.",
        "help": "The first question looks beyond what's written to where it came from.",
        "feedback": {
          "correct": "Source, evidence, uncertainty, and financial interest. The sequence takes you from a text's origin to the author's motives.",
          "incorrect": "Review the concept. Start with where the text came from and end with the interests behind the claim."
        },
        "prompt": "Put the critical reading questions in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:m14:aula-04:i3:1": "Who wrote it, and where was it published?",
          "item:rtg-2026:m14:aula-04:i3:3": "What limitations or disagreements does the text show?",
          "item:rtg-2026:m14:aula-04:i3:4": "Who benefits if you accept the conclusion?",
          "item:rtg-2026:m14:aula-04:i3:2": "What kind of study supports the claim?"
        }
      },
      "interaction:rtg-2026:m14:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: How should Duda use this statement in the paper?",
        "help": "Does the brochure answer any of the four questions besides the first?",
        "feedback": {
          "correct": "You gave the statement the weight it deserves: a seller's claim without supporting evidence shown.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How should Duda use this statement in the paper?",
        "context": "In the simulation, a sales rep leaves a brochure in the department. \"Our system reduces dose by 40% without sacrificing image quality.\" The brochure gives no study, no dose measurement method, and no list of exams. Duda wants to use it as a proven fact in a course paper.",
        "options": {
          "option:rtg-2026:m14:aula-04:i4:a": {
            "label": "Cite it as fact because the manufacturer knows its product",
            "explanation": "Knowing the product doesn't show how someone measured dose. Review what supports the claim."
          },
          "option:rtg-2026:m14:aula-04:i4:b": {
            "label": "Dismiss it because everything from a manufacturer is false",
            "explanation": "A commercial interest doesn't prove that a claim is false. It signals the need for an independent check."
          },
          "option:rtg-2026:m14:aula-04:i4:c": {
            "label": "Attribute it to the manufacturer and find independent research",
            "explanation": "You gave the statement the weight it deserves: a seller's claim without supporting evidence shown."
          },
          "option:rtg-2026:m14:aula-04:i4:d": {
            "label": "Change \"40%\" to \"nearly half\" to make the claim sound more cautious",
            "explanation": "Changing the number doesn't provide evidence, and it misstates what the source said. Review how to present the claim."
          }
        }
      },
      "interaction:rtg-2026:m14:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: An open-access article compares two protocols in 18 patients at one hospital and says the new one \"should replace\" the old one. An author discloses consulting for the manufacturer. What's the most careful reading?",
        "help": "Use the four questions to assess the article before taking its conclusion at face value.",
        "feedback": {
          "correct": "The study size, single site, and disclosed tie all matter. You weighed them before deciding whether to accept the conclusion.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "An open-access article compares two protocols in 18 patients at one hospital and says the new one \"should replace\" the old one. An author discloses consulting for the manufacturer. What's the most careful reading?",
        "options": {
          "option:rtg-2026:m14:aula-04:i5:a": {
            "label": "It's an early finding from a small study with a disclosed tie. It needs confirmation",
            "explanation": "The study size, single site, and disclosed tie all matter. You weighed them before deciding whether to accept the conclusion."
          },
          "option:rtg-2026:m14:aula-04:i5:b": {
            "label": "It's definitive because the article appeared in an open-access scientific journal anyone can read",
            "explanation": "Publication answers the source question. Review what 18 patients at one hospital can tell you."
          },
          "option:rtg-2026:m14:aula-04:i5:c": {
            "label": "It's invalid because one of the authors has a relationship with the system manufacturer",
            "explanation": "The author disclosed the connection so readers could weigh it. Declaring the interest doesn't invalidate the study."
          },
          "option:rtg-2026:m14:aula-04:i5:d": {
            "label": "It has no value because studies conducted at only one hospital shouldn't be considered",
            "explanation": "A small study can still tell you something. Review the difference between treating a result as uncertain and dismissing it."
          }
        }
      },
      "step:rtg-2026:m14:aula-04:fecho": {
        "kind": "presentation",
        "title": "Read It Before You Repeat It",
        "body": "You can now identify a technical source, its evidence, its uncertainties, and the author's interests. Use commercial claims to start looking for independent studies.",
        "dialogue": {
          "lines": [
            {
              "text": "I'll call the brochure what it is. Then I'll look for measurements from someone who isn't selling the product."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m14:aula-05": {
      "step:rtg-2026:m14:aula-05:abertura": {
        "kind": "presentation",
        "title": "Quality and Environmental Responsibility",
        "body": "Use the facility's waste management plan to identify where each material goes and what to document.",
        "dialogue": {
          "setting": "Contrast imaging room after the procedure",
          "lines": [
            {
              "text": "That's the end of the procedure. The needle, glove, wrapper, vial... it all goes in the same bag, right?"
            },
            {
              "text": "Each material has a category, and that tells you which bin to use. Separate it right away, right here."
            },
            {
              "text": "Where does this facility tell us what to do with each item?"
            }
          ]
        }
      },
      "step:rtg-2026:m14:aula-05:conceito": {
        "kind": "presentation",
        "title": "Waste Categories and the Facility Plan",
        "body": "Every healthcare facility needs a waste management plan. The steps are segregation, containment, labeling, transport, storage, and disposal. Whoever generates the waste separates it when and where it arises. Categories include general waste, infectious and pathological waste with biological hazards, sharps, chemical waste such as developer and fixer, pharmaceutical waste, and radioactive waste. Sharps go into a rigid container collected at three-quarters full. Radioactive waste is labeled with the radionuclide and stored behind shielding for decay. Container colors vary by country. The facility plan lists the container, disposal method, and documentation for each material. When unsure, ask before disposing of it.",
        "keyPoints": [
          "Separate waste by category as soon as and wherever it's generated.",
          "Know the main categories: general, infectious, sharps, chemical, pharmaceutical, and radioactive.",
          "The facility plan specifies the container, disposal method, and documentation."
        ]
      },
      "interaction:rtg-2026:m14:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Think back to this unit's first lesson. Which part of a quality program describes how the team does an everyday task?",
        "help": "Which part is a document you consult before you act?",
        "feedback": {
          "correct": "A written procedure explains how to do the work. The waste management plan is the written procedure for handling waste.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Think back to this unit's first lesson. Which part of a quality program describes how the team does an everyday task?",
        "options": {
          "option:rtg-2026:m14:aula-05:i1:a": {
            "label": "The constancy test",
            "explanation": "The test measures equipment performance. Review which of the four parts describes how to carry out an activity."
          },
          "option:rtg-2026:m14:aula-05:i1:b": {
            "label": "The written procedure",
            "explanation": "A written procedure explains how to do the work. The waste management plan is the written procedure for handling waste."
          },
          "option:rtg-2026:m14:aula-05:i1:c": {
            "label": "The corrective action",
            "explanation": "Corrective action follows a problem. Review which part guides the day-to-day work."
          },
          "option:rtg-2026:m14:aula-05:i1:d": {
            "label": "The record of test results",
            "explanation": "The record shows what was done. Another part tells you how to do it."
          }
        }
      },
      "interaction:rtg-2026:m14:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each material in the simulation to its WHO waste category.",
        "help": "The category comes from the hazard the material poses, wherever it was used.",
        "feedback": {
          "correct": "You classified the materials by their hazards: something sharp, a chemical, radioactive material, and an item with none of these hazards.",
          "incorrect": "For each material, ask if it can puncture or cut, if it's a chemical, if it's radioactive, or if it's like household trash."
        },
        "prompt": "Match each material in the simulation to its WHO waste category.",
        "pairs": {
          "pair:rtg-2026:m14:aula-05:i2:1": {
            "left": "Needle used for venipuncture",
            "right": "Sharps, in a rigid container"
          },
          "pair:rtg-2026:m14:aula-05:i2:2": {
            "left": "Used fixer from a film processor",
            "right": "Chemical waste, in a dedicated container"
          },
          "pair:rtg-2026:m14:aula-05:i2:3": {
            "left": "Paper from an administrative office",
            "right": "General waste"
          },
          "pair:rtg-2026:m14:aula-05:i2:4": {
            "left": "Vial with leftover radioactive material",
            "right": "Radioactive waste, labeled and stored for decay"
          }
        }
      },
      "interaction:rtg-2026:m14:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the waste handling steps in the order taught in this lesson.",
        "help": "The first step happens in the room where the waste is generated. The last happens off-site.",
        "feedback": {
          "correct": "Segregate, contain, label, transport and store, then send for disposal. The facility plan sets out these steps for each category.",
          "incorrect": "Review the concept. Start by separating waste where it's generated and finish by getting it to its final destination."
        },
        "prompt": "Put the waste handling steps in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:m14:aula-05:i3:5": "Send it to the appropriate destination for disposal",
          "item:rtg-2026:m14:aula-05:i3:1": "Separate by category at the time and place it's generated",
          "item:rtg-2026:m14:aula-05:i3:4": "Transport and store it within the facility",
          "item:rtg-2026:m14:aula-05:i3:2": "Place it in the container or bag for that category",
          "item:rtg-2026:m14:aula-05:i3:3": "Mark the container with the hazard symbol"
        }
      },
      "interaction:rtg-2026:m14:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do about the full sharps container?",
        "help": "What is the three-quarters line on the container telling you?",
        "feedback": {
          "correct": "Replace the container when it reaches three-quarters full. The needle goes into the new container without recapping.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do about the full sharps container?",
        "context": "In a simulated contrast CT room, Caio just finished placing an IV line and is about to discard the needle. You see that the rigid sharps container is past the three-quarters line. There's no other container in the room. Duda suggests pushing down the contents with a gloved hand to fit one more needle.",
        "options": {
          "option:rtg-2026:m14:aula-05:i4:a": {
            "label": "Push the contents down carefully so the needle fits",
            "explanation": "Pushing the contents puts your hand in the path of discarded needles. Review when to replace the container."
          },
          "option:rtg-2026:m14:aula-05:i4:b": {
            "label": "Suggest recapping the needle and leaving it on the counter until the end of the shift",
            "explanation": "Recapping is a common cause of needlestick injury, and leaving the needle on the counter keeps the hazard in the room. Review how sharps should be handled."
          },
          "option:rtg-2026:m14:aula-05:i4:c": {
            "label": "Alert Caio and ask the team for a new container without compressing the contents",
            "explanation": "Replace the container when it reaches three-quarters full. The needle goes into the new container without recapping."
          },
          "option:rtg-2026:m14:aula-05:i4:d": {
            "label": "Suggest putting the needle at the bottom of the general waste bag",
            "explanation": "A needle in general waste could injure the person who collects it. Sharps belong in a rigid container."
          }
        }
      },
      "interaction:rtg-2026:m14:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: How do you find out how to dispose of the apron?",
        "help": "The lesson didn't give this material as an example. Where does the facility keep the answer?",
        "feedback": {
          "correct": "The facility's plan identifies where materials go. Ask before disposing of anything you're unsure about.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How do you find out how to dispose of the apron?",
        "context": "During year-end cleanup in a simulated department, you find an unusable, cracked lead apron in the back of a cabinet. No one remembers where it goes. A mostly empty general waste bag is nearby.",
        "options": {
          "option:rtg-2026:m14:aula-05:i5:a": {
            "label": "Check the facility's waste plan or ask the supervisor",
            "explanation": "The facility's plan identifies where materials go. Ask before disposing of anything you're unsure about."
          },
          "option:rtg-2026:m14:aula-05:i5:b": {
            "label": "Put it in general waste since it has no blood or needles",
            "explanation": "A lead apron contains lead, a heavy metal. A clean apron can still pose a hazard. Review where to find its proper destination."
          },
          "option:rtg-2026:m14:aula-05:i5:c": {
            "label": "Take it home to reuse the material for something else",
            "explanation": "Removing the apron from the facility leaves it without a documented and controlled destination. Review who decides where it goes."
          },
          "option:rtg-2026:m14:aula-05:i5:d": {
            "label": "Put it back in the cabinet until someone has time to deal with it",
            "explanation": "Putting it back delays the decision and leaves an unusable apron without a destination."
          }
        }
      },
      "step:rtg-2026:m14:aula-05:fecho": {
        "kind": "presentation",
        "title": "The Exam Ends at the Right Container",
        "body": "You can now separate material as soon as it becomes waste, identify its category, and check the facility's plan for the right container, destination, and documentation. Ask before disposing of unfamiliar items.",
        "dialogue": {
          "lines": [
            {
              "text": "Quality includes what leaves the room after the exam."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m14:aula-06": {
      "step:rtg-2026:m14:aula-06:abertura": {
        "kind": "presentation",
        "title": "Core Skills Challenge",
        "body": "Apply what you learned in the core curriculum to new cases without answer hints, and explain each decision.",
        "dialogue": {
          "setting": "Training site meeting room, last day of the core curriculum",
          "lines": [
            {
              "text": "There's no new material today. You'll work a full simulated shift and make the calls."
            },
            {
              "text": "What if I get stuck halfway through a case?"
            },
            {
              "text": "Ask yourself three things in each case. Who is the patient? What doesn't match? Whose decision is it?"
            }
          ]
        }
      },
      "step:rtg-2026:m14:aula-06:conceito": {
        "kind": "presentation",
        "title": "Three Questions for Any Case",
        "body": "These cases draw on the whole core curriculum. Use three questions to work through each one. Who's the patient? Verify two identifiers before providing care. What's changed or doesn't match? Pause if new information comes up, a record conflicts, a result is out of range, or you don't know how to discard something. Who decides? Qualified staff order exams, clear implants, set urgency, and correct records. Your role is to stop, describe what you saw, and ask for help while protecting patient information and avoiding unnecessary radiation exposure. Use these three questions to work out the answers on your own.",
        "keyPoints": [
          "Who is the patient? What doesn't match? Whose decision is it?",
          "If you're unsure, stop, describe what you saw, and ask for help."
        ]
      },
      "interaction:rtg-2026:m14:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Think back to the start of the core curriculum. In an imaging department, who decides what exam a patient should have?",
        "help": "Go back to the third question in the challenge.",
        "feedback": {
          "correct": "A qualified healthcare professional orders the exam under the facility's rules.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Think back to the start of the core curriculum. In an imaging department, who decides what exam a patient should have?",
        "options": {
          "option:rtg-2026:m14:aula-06:i1:a": {
            "label": "You, if you know the room's equipment well enough",
            "explanation": "Knowing the equipment is part of performing the exam. Review whose role it is to choose the exam."
          },
          "option:rtg-2026:m14:aula-06:i1:b": {
            "label": "The patient, who knows their own symptoms",
            "explanation": "The patient's description informs the decision. Review who actually orders the exam."
          },
          "option:rtg-2026:m14:aula-06:i1:c": {
            "label": "The qualified healthcare professional who orders it",
            "explanation": "A qualified healthcare professional orders the exam under the facility's rules."
          },
          "option:rtg-2026:m14:aula-06:i1:d": {
            "label": "Whoever has the most time available in the department",
            "explanation": "An opening on the schedule helps with timing. It doesn't determine what exam is appropriate."
          }
        }
      },
      "interaction:rtg-2026:m14:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you decide at this point?",
        "help": "Use the three questions from the challenge. Which one does his comment bring up?",
        "feedback": {
          "correct": "He shared new information that wasn't on the screening form. He stays outside the room while the team assesses it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you decide at this point?",
        "context": "During a simulated MRI shift, Mr. Jorge completed screening without marking anything. At the scan room door he mentions brain surgery years ago. His doctor said something about \"a little clip on a blood vessel,\" but he doesn't think that counts. You're running behind.",
        "options": {
          "option:rtg-2026:m14:aula-06:i2:a": {
            "label": "Walk him in and see if he feels anything near the scanner",
            "explanation": "The magnetic field is already active in the scan room. Taking him in to check would put him at risk. Review where screening happens."
          },
          "option:rtg-2026:m14:aula-06:i2:b": {
            "label": "Keep him outside the room and tell the team what he said",
            "explanation": "He shared new information that wasn't on the screening form. He stays outside the room while the team assesses it."
          },
          "option:rtg-2026:m14:aula-06:i2:c": {
            "label": "Add his comment to the screening form and continue the exam",
            "explanation": "Writing down the comment documents it. Review who decides whether an exam can proceed with a possible implant."
          },
          "option:rtg-2026:m14:aula-06:i2:d": {
            "label": "Tell him the exam is canceled and he can go home",
            "explanation": "The team decides whether to cancel. Pausing gives them time to assess whether he can have the exam."
          }
        }
      },
      "interaction:rtg-2026:m14:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each situation on the simulated shift with the principle that applies.",
        "help": "Apply the three questions to each situation before matching the pairs.",
        "feedback": {
          "correct": "You identified four core principles: patient identification, equipment quality, radiation protection for accompanying persons, and safe waste handling.",
          "incorrect": "For each situation, think about whether it concerns identity, equipment, exposure to someone other than the patient, or leftover material."
        },
        "prompt": "Match each situation on the simulated shift with the principle that applies.",
        "pairs": {
          "pair:rtg-2026:m14:aula-06:i3:1": {
            "left": "The name on the screen differs from the name on the order",
            "right": "Check identifiers and stop if they don't match"
          },
          "pair:rtg-2026:m14:aula-06:i3:2": {
            "left": "A daily equipment check is out of range",
            "right": "Record it and notify your supervisor before using the equipment"
          },
          "pair:rtg-2026:m14:aula-06:i3:3": {
            "left": "The patient’s companion wants to stay in the x-ray room",
            "right": "Only if their presence is essential, with protection, as decided by the team"
          },
          "pair:rtg-2026:m14:aula-06:i3:4": {
            "left": "A used needle and a clean wrapper are on the counter",
            "right": "Separate them immediately into the right containers"
          }
        }
      },
      "interaction:rtg-2026:m14:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do before exposing the patient to radiation?",
        "help": "Use the three questions from the challenge before you choose.",
        "feedback": {
          "correct": "You stopped before exposing the patient and brought the mismatch between the order and her account to someone who can verify it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do before exposing the patient to radiation?",
        "context": "During a simulated radiography shift, Ms. Marta's order says \"right knee.\" Both identifiers match. As you position her, she says, \"But it's my left knee that hurts. The doctor looked at my left one.\" The waiting room is full, and Caio is in the hallway.",
        "options": {
          "option:rtg-2026:m14:aula-06:i4:a": {
            "label": "Take an x-ray of the right knee as written on the order",
            "explanation": "The order may be wrong, and you can't undo the exposure. Review what to do with conflicting information."
          },
          "option:rtg-2026:m14:aula-06:i4:b": {
            "label": "Take an x-ray of the left knee as the patient asks",
            "explanation": "Switching sides on your own changes what's ordered. Review whose decision it is."
          },
          "option:rtg-2026:m14:aula-06:i4:c": {
            "label": "Take x-rays of both knees to cover either possibility",
            "explanation": "Taking images of both knees because of a mismatch gives one knee an unnecessary dose."
          },
          "option:rtg-2026:m14:aula-06:i4:d": {
            "label": "Hold the exposure and ask Caio to check the order",
            "explanation": "You stopped before exposing the patient and brought the mismatch between the order and her account to someone who can verify it."
          }
        }
      },
      "interaction:rtg-2026:m14:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: How do you respond to what her daughter tells you?",
        "help": "Use the three questions from the challenge before you decide.",
        "feedback": {
          "correct": "Kidney problems are part of contrast screening. You got the new information to the people who make the decision in time.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How do you respond to what her daughter tells you?",
        "context": "During a simulated MRI with contrast, Ms. Marta's signed screening form is clear. While nursing staff prepare the IV access, her daughter says quietly, \"She's seeing someone about her kidneys, but she felt embarrassed writing it down.\" Contrast hasn't been given yet.",
        "options": {
          "option:rtg-2026:m14:aula-06:i5:a": {
            "label": "Keep it to myself because the signed screening form takes priority",
            "explanation": "A signature doesn't erase new information. Review what to do when a detail comes to light after screening."
          },
          "option:rtg-2026:m14:aula-06:i5:b": {
            "label": "Tell the nursing staff and the team now, before contrast is given",
            "explanation": "Kidney problems are part of contrast screening. You got the new information to the people who make the decision in time."
          },
          "option:rtg-2026:m14:aula-06:i5:c": {
            "label": "Ask the patient in front of everyone whether it's true",
            "explanation": "Asking in front of everyone exposes information she already felt uncomfortable writing down. Review how to protect it."
          },
          "option:rtg-2026:m14:aula-06:i5:d": {
            "label": "Suggest to her daughter that the exam go ahead without contrast",
            "explanation": "Deciding whether to use contrast is a clinical decision for the team."
          }
        }
      },
      "step:rtg-2026:m14:aula-06:fecho": {
        "kind": "presentation",
        "title": "Core Curriculum Complete",
        "body": "You can now face a new case with three questions: Who is the patient? What doesn't match? Whose decision is it? You know how to do your part by stopping, describing what you saw, and asking for help.",
        "dialogue": {
          "lines": [
            {
              "text": "The core curriculum ends here. Take the habit of checking before you act into every modality."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m14:aula-01:c1": {
      "prompt": "Wednesday's row on the daily check log for a simulated unit is empty. Caio says he ran the check that day. What is missing from the quality program?",
      "options": {
        "option:rtg-2026:m14:aula-01:c1:a": "The record that documents the test",
        "option:rtg-2026:m14:aula-01:c1:b": "The written procedure for the daily check",
        "option:rtg-2026:m14:aula-01:c1:c": "The corrective action for the equipment",
        "option:rtg-2026:m14:aula-01:c1:d": "The room's acceptance test"
      },
      "feedback": {
        "correct": "Without a recorded result, the facility can't show that the test happened or what it measured.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m14:aula-01:c2": {
      "prompt": "A mammography unit has just been installed in the simulation room. It hasn't been used on any patients. Which test verifies that the unit meets the manufacturer's performance specifications before use?",
      "options": {
        "option:rtg-2026:m14:aula-01:c2:a": "The constancy test",
        "option:rtg-2026:m14:aula-01:c2:b": "The acceptance test",
        "option:rtg-2026:m14:aula-01:c2:c": "The daily check",
        "option:rtg-2026:m14:aula-01:c2:d": "The corrective maintenance procedure"
      },
      "feedback": {
        "correct": "Acceptance testing follows installation and checks the equipment against the manufacturer's specifications and applicable requirements.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m14:aula-02:c1": {
      "prompt": "In the MRI simulation, the wristband shows the correct full name and date of birth. The label on the screening form has someone else's last name. The exam hasn't started. What do you do?",
      "options": {
        "option:rtg-2026:m14:aula-02:c1:a": "Cross out the last name and write in the correct one",
        "option:rtg-2026:m14:aula-02:c1:b": "Continue because the wristband takes priority over the label",
        "option:rtg-2026:m14:aula-02:c1:c": "Ask the patient to correct the label by hand",
        "option:rtg-2026:m14:aula-02:c1:d": "Stop and show the team the mismatch"
      },
      "feedback": {
        "correct": "You stopped before the exam and brought the issue to someone who can check whether the form belongs to this patient.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m14:aula-02:c2": {
      "prompt": "A classmate who isn't part of the simulation messages you for a simulated patient's name and exam \"to check something.\" Which response protects the information?",
      "options": {
        "option:rtg-2026:m14:aula-02:c2:a": "Say that the supervisor handles this in the department",
        "option:rtg-2026:m14:aula-02:c2:b": "Send only the initials and the exam type",
        "option:rtg-2026:m14:aula-02:c2:c": "Send a picture of the screen and ask for confidentiality",
        "option:rtg-2026:m14:aula-02:c2:d": "Send the information since they're in the same class"
      },
      "feedback": {
        "correct": "You kept the information in an approved channel and referred the request to someone who can assess whether the classmate needs it.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m14:aula-03:c1": {
      "prompt": "In the simulation, the only CT room returns to service two hours late. What's a valid reason to propose that the supervisor see a patient ahead of the others?",
      "options": {
        "option:rtg-2026:m14:aula-03:c1:a": "They know someone who works in the department",
        "option:rtg-2026:m14:aula-03:c1:b": "They complained the loudest at the check-in desk",
        "option:rtg-2026:m14:aula-03:c1:c": "The clinical team assessed their case as urgent",
        "option:rtg-2026:m14:aula-03:c1:d": "They seem to be in more of a hurry than the others"
      },
      "feedback": {
        "correct": "Severity and risk assessed by the clinical team are recognized reasons to give a patient priority.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m14:aula-03:c2": {
      "prompt": "In a simulated imaging department, an 84-year-old patient has difficulty walking and has no signs of urgency. They ask at the desk whether they should join the regular line. What should guide your answer?",
      "options": {
        "option:rtg-2026:m14:aula-03:c2:a": "Use the regular line because arrival order applies when cases aren't urgent",
        "option:rtg-2026:m14:aula-03:c2:b": "The team assesses frailty and considers it in scheduling",
        "option:rtg-2026:m14:aula-03:c2:c": "Let them choose where they want to go in the line",
        "option:rtg-2026:m14:aula-03:c2:d": "Move them to the front yourself without telling the team"
      },
      "feedback": {
        "correct": "Frailty and support needs matter. The team assesses them, proposes the order, and explains the reasoning.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m14:aula-04:c1": {
      "prompt": "Four sources cover the same technical topic. Based on the study design, which supports a claim most strongly?",
      "options": {
        "option:rtg-2026:m14:aula-04:c1:a": "A report of three cases from one facility",
        "option:rtg-2026:m14:aula-04:c1:b": "An expert's opinion in an interview",
        "option:rtg-2026:m14:aula-04:c1:c": "The system manufacturer's technical brochure",
        "option:rtg-2026:m14:aula-04:c1:d": "A systematic review of multiple studies"
      },
      "feedback": {
        "correct": "A systematic review uses a method to collect and assess several studies, which gives it the strongest evidence among these choices.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m14:aula-04:c2": {
      "prompt": "An article discloses at the end that the company selling the equipment paid for the study. What does knowing that let readers do?",
      "options": {
        "option:rtg-2026:m14:aula-04:c2:a": "Conclude that the study's finding is false",
        "option:rtg-2026:m14:aula-04:c2:b": "Conclude that the study's finding is true",
        "option:rtg-2026:m14:aula-04:c2:c": "Assess the results in light of the financial interest",
        "option:rtg-2026:m14:aula-04:c2:d": "Skip the methods and read the conclusion alone"
      },
      "feedback": {
        "correct": "The disclosure lets readers weigh the result and look for independent confirmation.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m14:aula-05:c1": {
      "prompt": "In the simulation, an exam glove is left over. It didn't touch blood or other body fluids. Under WHO waste segregation, which category does it belong to?",
      "options": {
        "option:rtg-2026:m14:aula-05:c1:a": "Infectious waste with a biological hazard",
        "option:rtg-2026:m14:aula-05:c1:b": "General waste",
        "option:rtg-2026:m14:aula-05:c1:c": "Sharps waste",
        "option:rtg-2026:m14:aula-05:c1:d": "Chemical waste"
      },
      "feedback": {
        "correct": "A glove without a biological, chemical, or radiological hazard belongs in general waste. The facility plan specifies the container.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m14:aula-05:c2": {
      "prompt": "A simulated nuclear medicine department has a vial containing leftover radioactive material. Under WHO and IAEA guidance, what governs how the department handles the waste?",
      "options": {
        "option:rtg-2026:m14:aula-05:c2:a": "Only the habits of the department's most experienced staff",
        "option:rtg-2026:m14:aula-05:c2:b": "Immediate disposal with the general waste because the amount is small",
        "option:rtg-2026:m14:aula-05:c2:c": "The facility's radiation safety plan",
        "option:rtg-2026:m14:aula-05:c2:d": "The sharps container manufacturer's instructions"
      },
      "feedback": {
        "correct": "Radioactive waste is labeled and stored behind shielding for decay. Follow the facility's radiation safety plan and its waste management plan.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m14:aula-06:c1": {
      "prompt": "During a simulated CT shift, the worklist shows two records with the same name and different dates of birth. The patient is already on the table. What do you do before starting?",
      "options": {
        "option:rtg-2026:m14:aula-06:c1:a": "Verify their date of birth and call the team if it doesn't match",
        "option:rtg-2026:m14:aula-06:c1:b": "Choose the first record because it's usually the latest on the list",
        "option:rtg-2026:m14:aula-06:c1:c": "Pick either record and have someone fix it once the exam is over",
        "option:rtg-2026:m14:aula-06:c1:d": "Create a record with their name and start acquiring images"
      },
      "feedback": {
        "correct": "The second identifier distinguishes the two records. Ask the team if anything is still unclear.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m14:aula-06:c2": {
      "prompt": "At the end of a simulated shift, a coworker asks you to take a photo of the exam on your phone \"to get it to the doctor faster.\" The facility system is working. How do you respond?",
      "options": {
        "option:rtg-2026:m14:aula-06:c2:a": "Take the photo with my finger covering the name",
        "option:rtg-2026:m14:aula-06:c2:b": "Take the photo and delete it right after sending",
        "option:rtg-2026:m14:aula-06:c2:c": "Decline the photo and use the facility system to send it",
        "option:rtg-2026:m14:aula-06:c2:d": "Take the photo only if the doctor asks by message first"
      },
      "feedback": {
        "correct": "The facility system protects the information by keeping the image and patient data where only the care team can access them.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m14:aula-01": {
      "hook": "Finish the thought. When a test result falls outside the standard, I record it and...",
      "guided": {
        "prompt": "A weekly equipment check in the simulation produces a result outside the facility's standard. You already recorded the value on the log sheet. What comes next?",
        "options": {
          "option:rtg-2026:m14:aula-01:rg:a": "File the log sheet and wait until next week",
          "option:rtg-2026:m14:aula-01:rg:b": "Notify my supervisor before the next use",
          "option:rtg-2026:m14:aula-01:rg:c": "Erase the entry so no one gets alarmed",
          "option:rtg-2026:m14:aula-01:rg:d": "Switch to another unit and don't mention it"
        },
        "feedback": {
          "correct": "You did both things. The record keeps the result, and notifying your supervisor puts the decision with the person responsible for the equipment.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In the simulated bone densitometry department, the imaging professional on duty shows you a notebook. \"We write our daily check results here,\" they say. Which part of the quality program is this notebook?",
        "options": {
          "option:rtg-2026:m14:aula-01:rt:a": "The written procedure",
          "option:rtg-2026:m14:aula-01:rt:b": "The constancy test",
          "option:rtg-2026:m14:aula-01:rt:c": "The corrective action",
          "option:rtg-2026:m14:aula-01:rt:d": "The test record"
        },
        "feedback": {
          "correct": "The notebook documents that the check happened and lets the team compare results from one day to the next.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m14:aula-02": {
      "hook": "Finish the thought. If the record doesn't match the patient, I stop, describe the mismatch, and...",
      "guided": {
        "prompt": "In the simulation, a patient says they were born in 1958, but the order says 1985. The other information matches. What do you do?",
        "options": {
          "option:rtg-2026:m14:aula-02:rg:a": "Ask the team for help before continuing",
          "option:rtg-2026:m14:aula-02:rg:b": "Swap the two digits on the order",
          "option:rtg-2026:m14:aula-02:rg:c": "Continue because only two digits were switched",
          "option:rtg-2026:m14:aula-02:rg:d": "Write the correct date on a separate piece of paper"
        },
        "feedback": {
          "correct": "You treated the switched digits as a mismatch. You stopped, described what you found, and left the correction to someone authorized to make it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In a nuclear medicine simulation, you find a printout with a patient's name, exam, and phone number left on the printer. What do you do with it?",
        "options": {
          "option:rtg-2026:m14:aula-02:rt:a": "Leave it there because someone will probably come back for it",
          "option:rtg-2026:m14:aula-02:rt:b": "Throw it in the regular trash to get it out of sight",
          "option:rtg-2026:m14:aula-02:rt:c": "Hand it to the supervisor without reading or copying it",
          "option:rtg-2026:m14:aula-02:rt:d": "Take a photo and ask in the group chat whose page it is"
        },
        "feedback": {
          "correct": "You kept the information from circulating and took it to the person responsible without accessing details you didn't need.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m14:aula-03": {
      "hook": "Finish the thought. People who wait deserve to know why, while the health information that belongs to... stays private.",
      "guided": {
        "prompt": "At the desk in the simulation, Mr. Jorge, 52, asks why the young woman who arrived after him went in first. The team brought her in as an urgent case. What do you tell him?",
        "options": {
          "option:rtg-2026:m14:aula-03:rg:a": "Urgent cases go first, without discussing her case",
          "option:rtg-2026:m14:aula-03:rg:b": "She's in a lot of pain and it could be serious",
          "option:rtg-2026:m14:aula-03:rg:c": "He should have gotten here earlier",
          "option:rtg-2026:m14:aula-03:rg:d": "The order is an internal matter he isn't allowed to ask about"
        },
        "feedback": {
          "correct": "You explained the priority criterion while keeping another person's information private.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In another public hospital simulation, one of the two imaging professionals in bone densitometry leaves midmorning. Six patients are on the schedule. What do you find out before proposing changes to the supervisor?",
        "options": {
          "option:rtg-2026:m14:aula-03:rt:a": "Who lives closest and might be able to return on another weekday",
          "option:rtg-2026:m14:aula-03:rt:b": "Which patients are calmest and complain the least",
          "option:rtg-2026:m14:aula-03:rt:c": "Which exams you personally consider less important",
          "option:rtg-2026:m14:aula-03:rt:d": "The constraints and any urgent cases or frailty"
        },
        "feedback": {
          "correct": "You started with facts and recognized criteria, which are the basis for proposing an order.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m14:aula-04": {
      "hook": "Finish the thought. Before accepting a claim, I ask who wrote it, what supports it, how certain it is, and who...",
      "guided": {
        "prompt": "A sales page claims an apron \"blocks all radiation.\" It cites no study, guideline, or measurement. Which question first exposes the weakness in the claim?",
        "options": {
          "option:rtg-2026:m14:aula-04:rg:a": "Does the site look professional and up to date?",
          "option:rtg-2026:m14:aula-04:rg:b": "What evidence supports this claim?",
          "option:rtg-2026:m14:aula-04:rg:c": "How many colors does the apron come in?",
          "option:rtg-2026:m14:aula-04:rg:d": "How many people liked the page?"
        },
        "feedback": {
          "correct": "Without a study, guideline, or measurement, the statement is just the seller's word. The evidence question makes that clear.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In another simulation, your supervisor asks you to gather material for the team to review a procedure. You find a social media video, a manufacturer's brochure, and a scientific society guideline that lists its references. Where should you start?",
        "options": {
          "option:rtg-2026:m14:aula-04:rt:a": "With the video, because it's the newest of the three",
          "option:rtg-2026:m14:aula-04:rt:b": "With the brochure, because it gives the most striking numbers",
          "option:rtg-2026:m14:aula-04:rt:c": "With the guideline, checking the references it lists",
          "option:rtg-2026:m14:aula-04:rt:d": "With any of them, since they all cover the same technical topic"
        },
        "feedback": {
          "correct": "The guideline names its authors and cites its evidence, so you can check individual claims.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m14:aula-05": {
      "hook": "Finish the thought. I separate waste at the time and place where it's...",
      "guided": {
        "prompt": "A needle, a clean paper wrapper, and gauze remain on the tray after a simulated procedure. When should you separate them by waste category?",
        "options": {
          "option:rtg-2026:m14:aula-05:rg:a": "At the end of the shift when the waste bag is full",
          "option:rtg-2026:m14:aula-05:rg:b": "At the outdoor waste storage site, by the cleaning staff",
          "option:rtg-2026:m14:aula-05:rg:c": "Only when the facility is about to be audited",
          "option:rtg-2026:m14:aula-05:rg:d": "Right away in the room, using the proper containers"
        },
        "feedback": {
          "correct": "The person who knows what each item is separates it where and when it becomes waste.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In another simulation, an older facility still develops film, and the processor contains used fixer. Which action follows the WHO principle of segregation?",
        "options": {
          "option:rtg-2026:m14:aula-05:rt:a": "Handle it as chemical waste under the facility's plan",
          "option:rtg-2026:m14:aula-05:rt:b": "Pour it into the sink with plenty of running water",
          "option:rtg-2026:m14:aula-05:rt:c": "Mix it with developer and put it in general waste",
          "option:rtg-2026:m14:aula-05:rt:d": "Store it in unlabeled bottles in the storage room"
        },
        "feedback": {
          "correct": "Used fixer is chemical waste. The facility plan governs how to handle it. Keep it out of the sewer and general waste.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m14:aula-06": {
      "hook": "Finish the thought. When the decision belongs to someone else, my role is to stop, describe what I saw, and...",
      "guided": {
        "prompt": "Midmorning on a simulated shift, the radiography unit shows an unfamiliar error message. The next image has bands across it. Three patients are waiting. What do you do?",
        "options": {
          "option:rtg-2026:m14:aula-06:rg:a": "Turn the unit off and back on, then continue seeing patients",
          "option:rtg-2026:m14:aula-06:rg:b": "Repeat the image on the same patient until there are no bands",
          "option:rtg-2026:m14:aula-06:rg:c": "Keep seeing patients and mention it at the end of the shift",
          "option:rtg-2026:m14:aula-06:rg:d": "Stop using the unit, record what I saw, and notify my supervisor"
        },
        "feedback": {
          "correct": "You reported the error and the bands in the image to the person responsible for deciding what happens with the equipment.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "During a simulated mammography shift at a public hospital, a 67-year-old woman with limited mobility arrives after two younger patients. All three are there for routine exams. One of the younger patients complains about the order you proposed. How do you explain it to your supervisor?",
        "options": {
          "option:rtg-2026:m14:aula-06:rt:a": "Her frailty, given her age and limited mobility",
          "option:rtg-2026:m14:aula-06:rt:b": "How friendly she's been to the team while waiting",
          "option:rtg-2026:m14:aula-06:rt:c": "My assumption that hers must be the most serious case",
          "option:rtg-2026:m14:aula-06:rt:d": "My wish to avoid an argument in the waiting room"
        },
        "feedback": {
          "correct": "Advanced age and limited mobility are factors the team considers when proposing the patient order.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
