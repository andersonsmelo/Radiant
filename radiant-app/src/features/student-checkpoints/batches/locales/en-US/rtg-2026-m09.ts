// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M09_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m09",
  "unitId": "unit:rtg-2026:m09",
  "contentVersion": "rtg-2026-m09-v1",
  "locale": "en-US",
  "materialSha256": "35751bde7c08e7b88fa36910327588578a37dfddc73a71525eba21699a7075dc",
  "presentation": {
    "title": "Patient Prep, Contrast Media, and Extended Care",
    "description": "Read the protocol, verify patient prep, report risk factors to the team, and recognize a contrast reaction—always without prescribing, choosing, or administering.",
    "unitTitle": "Patient Prep, Contrast Media, and Extended Care",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Patient Prep, Contrast Media, and Extended Care."
    }
  },
  "activities": {
    "activity:rtg-2026:m09:aula-01": {
      "step:rtg-2026:m09:aula-01:abertura": {
        "kind": "presentation",
        "title": "Checking Patient Prep Against the Protocol",
        "body": "Compare a patient's preparation with the facility protocol and ask the team to verify missing information.",
        "dialogue": {
          "setting": "CT prep room at the clinical training site",
          "lines": [
            {
              "text": "The order says abdominal CT with contrast. The fasting field is blank. Does that mean the patient can eat?"
            },
            {
              "text": "A blank field leaves us with a question. We check the facility protocol to see what prep is required."
            },
            {
              "text": "Before we position the patient, what do we need to compare?"
            }
          ]
        }
      },
      "step:rtg-2026:m09:aula-01:conceito": {
        "kind": "presentation",
        "title": "Protocol, preparation, and missing information",
        "body": "A facility's approved protocol specifies contrast use, route, and prep for each exam. It says when fasting is needed, what to remove, and what information to collect. Instructions vary by facility. Some require a few hours of fasting. The ACR manual does not require fasting for routine IV contrast. Read the local protocol, ask what the patient did, and compare the two. If a field is blank or something doesn't match, report what you found and ask the team to verify it. The team decides whether to proceed or hold the exam.",
        "keyPoints": [
          "Follow the facility's approved protocol for exam prep.",
          "A blank field means the information is missing.",
          "Report discrepancies and ask the team to verify. The team decides whether the exam goes ahead."
        ]
      },
      "interaction:rtg-2026:m09:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Before checking Mr. Jorge's prep, you verify his identity. How did you learn to do that in the first unit?",
        "help": "Who states the information, and how many identifiers do you compare?",
        "feedback": {
          "correct": "Have the patient state at least two identifiers and compare both with the record before any care.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Before checking Mr. Jorge's prep, you verify his identity. How did you learn to do that in the first unit?",
        "options": {
          "option:rtg-2026:m09:aula-01:i1:a": {
            "label": "Call him by name and wait for him to confirm.",
            "explanation": "Hearing his name can prompt a yes. Ask him to state his information and compare it with the record."
          },
          "option:rtg-2026:m09:aula-01:i1:b": {
            "label": "Check the room and time reserved for him.",
            "explanation": "A room and a time don't identify the person. Which details belong to Mr. Jorge himself?"
          },
          "option:rtg-2026:m09:aula-01:i1:c": {
            "label": "Ask him for two identifiers and check the record.",
            "explanation": "Have the patient state at least two identifiers and compare both with the record before any care."
          },
          "option:rtg-2026:m09:aula-01:i1:d": {
            "label": "See whether he looks like an older photo of him.",
            "explanation": "Recognizing a face doesn't verify identity. Check two patient identifiers against the record."
          }
        }
      },
      "interaction:rtg-2026:m09:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each item in the simulated contrast-enhanced CT protocol to what you would check with the patient.",
        "help": "Each step asks you to look or listen. The team will decide how to proceed.",
        "feedback": {
          "correct": "Each line calls for something you can ask, check, or document. The team makes decisions about the exam.",
          "incorrect": "For each line, think about what you can see or ask before positioning."
        },
        "prompt": "Match each item in the simulated contrast-enhanced CT protocol to what you would check with the patient.",
        "pairs": {
          "pair:rtg-2026:m09:aula-01:i2:1": {
            "left": "Fasting, when indicated",
            "right": "Ask when the patient last ate and record the answer"
          },
          "pair:rtg-2026:m09:aula-01:i2:2": {
            "left": "Metal objects in the area to be imaged",
            "right": "Check that jewelry and accessories were removed"
          },
          "pair:rtg-2026:m09:aula-01:i2:3": {
            "left": "Current medications",
            "right": "Record what the patient reports and leave medication instructions to the team"
          },
          "pair:rtg-2026:m09:aula-01:i2:4": {
            "left": "Contrast planned for the exam",
            "right": "Check whether the screening questionnaire is complete"
          }
        }
      },
      "interaction:rtg-2026:m09:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do about the form?",
        "help": "Is the form complete enough to begin? Who can fill in the missing information?",
        "feedback": {
          "correct": "You identified the missing information and brought it to the people who can complete the record before the exam proceeds.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do about the form?",
        "context": "Ms. Marta's simulated form says \"contrast: yes.\" The route field is blank, and the screening questionnaire is missing from the folder. The room is free, and Duda suggests positioning her to get started.",
        "options": {
          "option:rtg-2026:m09:aula-01:i3:a": {
            "label": "Report both missing items and ask the team to verify.",
            "explanation": "You identified the missing information and brought it to the people who can complete the record before the exam proceeds."
          },
          "option:rtg-2026:m09:aula-01:i3:b": {
            "label": "Fill in the route the facility usually uses.",
            "explanation": "Entering the usual route would guess at a detail that comes from the order. Ask the team to verify it."
          },
          "option:rtg-2026:m09:aula-01:i3:c": {
            "label": "Position the patient and deal with the form later.",
            "explanation": "That puts off a check that needs to happen before the exam. Which information do you still need?"
          },
          "option:rtg-2026:m09:aula-01:i3:d": {
            "label": "Ask the patient which route she prefers.",
            "explanation": "The route comes from the order. Think about who can complete the form."
          }
        }
      },
      "interaction:rtg-2026:m09:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What should you do now?",
        "help": "The patient and the protocol tell you different things. Who decides what to do about that difference?",
        "feedback": {
          "correct": "You recorded what he said and reported the mismatch. The team decides whether the exam proceeds, waits, or changes.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What should you do now?",
        "context": "The simulated protocol calls for fasting before this contrast-enhanced CT. Mr. Jorge says he had coffee with milk and some bread half an hour ago because no one told him about fasting. A colleague in a hurry says, \"It'll be fine. Go ahead.\"",
        "options": {
          "option:rtg-2026:m09:aula-01:i4:a": {
            "label": "Go ahead because the colleague is more experienced.",
            "explanation": "Experience doesn't replace the facility's protocol. What Mr. Jorge reported differs from the requested prep."
          },
          "option:rtg-2026:m09:aula-01:i4:b": {
            "label": "Reschedule his exam for another day.",
            "explanation": "Rescheduling would put the exam on hold. Check who makes that decision."
          },
          "option:rtg-2026:m09:aula-01:i4:c": {
            "label": "Mark \"fasting\" to keep the schedule moving.",
            "explanation": "That entry would hide the information the team needs. Record what the patient actually said."
          },
          "option:rtg-2026:m09:aula-01:i4:d": {
            "label": "Report the meal to the team and wait.",
            "explanation": "You recorded what he said and reported the mismatch. The team decides whether the exam proceeds, waits, or changes."
          }
        }
      },
      "interaction:rtg-2026:m09:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: At the training site, Ms. Marta's order says \"MRI with contrast,\" but the scanner schedule says \"without contrast.\" She's already in a gown. What do you do?",
        "help": "Two records disagree. What would you do if a field were blank?",
        "feedback": {
          "correct": "You described the mismatch and asked the team to verify it before proceeding.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "At the training site, Ms. Marta's order says \"MRI with contrast,\" but the scanner schedule says \"without contrast.\" She's already in a gown. What do you do?",
        "options": {
          "option:rtg-2026:m09:aula-01:i5:a": {
            "label": "Follow the schedule, since it's more recent.",
            "explanation": "Choosing the schedule would mean deciding whether to use contrast. Ask the team to resolve the conflict."
          },
          "option:rtg-2026:m09:aula-01:i5:b": {
            "label": "Pause and report the discrepancy to the team.",
            "explanation": "You described the mismatch and asked the team to verify it before proceeding."
          },
          "option:rtg-2026:m09:aula-01:i5:c": {
            "label": "Follow the order because it came from the physician.",
            "explanation": "Following one entry would leave the discrepancy unresolved. Who can check which entry applies?"
          },
          "option:rtg-2026:m09:aula-01:i5:d": {
            "label": "Ask Ms. Marta which one she prefers.",
            "explanation": "Contrast use comes from the order. Check who can clarify that order."
          }
        }
      },
      "step:rtg-2026:m09:aula-01:fecho": {
        "kind": "presentation",
        "title": "Read, ask, and compare",
        "body": "You can now read the facility's protocol, ask what the patient did, and compare their answer with the instructions. If something is missing or inconsistent, report it and ask the team to verify. Next, you'll learn why contrast is used.",
        "dialogue": {
          "lines": [
            {
              "text": "Checking the form now keeps the exam moving. It's harder to find missing information once the patient is on the table."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m09:aula-02": {
      "step:rtg-2026:m09:aula-02:abertura": {
        "kind": "presentation",
        "title": "What Contrast Does",
        "body": "Explain what contrast does and distinguish your role from the responsibilities of the physician and imaging team.",
        "dialogue": {
          "setting": "CT control room at the clinical training site",
          "lines": [
            {
              "text": "What's the contrast for? Can't the scanner see without it?",
              "name": "Ms. Marta"
            },
            {
              "text": "I know it makes something stand out. I'm still not sure who decides whether she gets it or how it's given."
            },
            {
              "text": "Good questions. One is about the image. The other is about who does what."
            },
            {
              "text": "Let's take them in order. What does contrast change, and who makes each decision?"
            }
          ]
        }
      },
      "step:rtg-2026:m09:aula-02:conceito": {
        "kind": "presentation",
        "title": "What contrast changes and who decides",
        "body": "Contrast media temporarily change how structures appear on an exam. Barium and iodine attenuate x-rays more than surrounding tissue. Barium highlights the digestive tract, and iodinated contrast helps show vessels and organs. Gadolinium-based contrast is used in MRI, and microbubbles are used in ultrasound. Contrast media do not emit radiation or permanently stain tissue. They can be given by mouth, rectally, or IV. The responsible physician justifies the exam. The facility protocol and local practice govern who orders and administers contrast. In this course, you leave prescribing, selection, and administration to the team.",
        "keyPoints": [
          "Contrast makes structures stand out temporarily. It does not emit radiation.",
          "The radiology physician is responsible for the indication, dose, route, and order.",
          "Prescribing, selecting, and administering contrast are outside your role in this course."
        ]
      },
      "interaction:rtg-2026:m09:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A material with higher attenuation lets fewer x-rays reach the detector. What happens when a vessel fills with a fluid that attenuates more than blood?",
        "help": "Does the difference between the vessel and nearby tissue increase or decrease?",
        "feedback": {
          "correct": "A larger difference in attenuation helps the vessel stand out from nearby structures. That's the principle behind contrast.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A material with higher attenuation lets fewer x-rays reach the detector. What happens when a vessel fills with a fluid that attenuates more than blood?",
        "options": {
          "option:rtg-2026:m09:aula-02:i1:a": {
            "label": "The fluid hides the vessel from view.",
            "explanation": "Higher attenuation can make the vessel more visible. Look at how differently it attenuates the beam compared with surrounding tissue."
          },
          "option:rtg-2026:m09:aula-02:i1:b": {
            "label": "The vessel stands out from its surroundings.",
            "explanation": "A larger difference in attenuation helps the vessel stand out from nearby structures. That's the principle behind contrast."
          },
          "option:rtg-2026:m09:aula-02:i1:c": {
            "label": "The whole image becomes equally sharper.",
            "explanation": "The appearance changes where the fluid is. Think about the vessel and the tissue next to it."
          },
          "option:rtg-2026:m09:aula-02:i1:d": {
            "label": "The detector receives more radiation in that area.",
            "explanation": "Where attenuation is greater, less radiation reaches the detector."
          }
        }
      },
      "interaction:rtg-2026:m09:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each contrast agent to its use in this lesson.",
        "help": "Start with the agents that attenuate x-rays. Which one goes into the digestive tract?",
        "feedback": {
          "correct": "Knowing where each contrast agent is used helps you read the protocol. Selection stays with the team.",
          "incorrect": "Two agents affect x-rays. One is used for MRI and one for ultrasound."
        },
        "prompt": "Match each contrast agent to its use in this lesson.",
        "pairs": {
          "pair:rtg-2026:m09:aula-02:i2:1": {
            "left": "Barium sulfate",
            "right": "Digestive tract, by mouth or rectally"
          },
          "pair:rtg-2026:m09:aula-02:i2:2": {
            "left": "Iodinated contrast",
            "right": "Radiography and CT, usually IV"
          },
          "pair:rtg-2026:m09:aula-02:i2:3": {
            "left": "Gadolinium-based contrast",
            "right": "MRI, given IV"
          },
          "pair:rtg-2026:m09:aula-02:i2:4": {
            "left": "Microbubbles",
            "right": "Ultrasound, given IV"
          }
        }
      },
      "interaction:rtg-2026:m09:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Mr. Jorge's order says \"CT with contrast.\" Who is responsible for justifying the exam?",
        "help": "Separate the roles of the scheduler, imaging professional, student, and physician.",
        "feedback": {
          "correct": "The responsible physician justifies the exam. The facility protocol and local practice govern who selects, prescribes, and administers contrast.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Mr. Jorge's order says \"CT with contrast.\" Who is responsible for justifying the exam?",
        "options": {
          "option:rtg-2026:m09:aula-02:i3:a": {
            "label": "The imaging professional who operates the scanner.",
            "explanation": "Operating the scanner is a technical task. The responsible physician justifies the exam."
          },
          "option:rtg-2026:m09:aula-02:i3:b": {
            "label": "The receptionist who schedules the exam.",
            "explanation": "Scheduling records a plan that's already been made. Who is responsible for justifying that plan?"
          },
          "option:rtg-2026:m09:aula-02:i3:c": {
            "label": "The student, if they think contrast would help.",
            "explanation": "Students leave prescribing and selection to the medical team. Think about whose role includes justifying the exam."
          },
          "option:rtg-2026:m09:aula-02:i3:d": {
            "label": "The physician responsible for the exam.",
            "explanation": "The responsible physician justifies the exam. The facility protocol and local practice govern who selects, prescribes, and administers contrast."
          }
        }
      },
      "interaction:rtg-2026:m09:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you say and do?",
        "help": "Does administering contrast include preparing and connecting the syringe?",
        "feedback": {
          "correct": "Preparing and connecting the syringe are part of administration. You stated the limit of your role and told your supervisor.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you say and do?",
        "context": "Caio is called to another room. A colleague says, \"Draw up the contrast and connect the syringe to the patient's IV line. I'll be right back to inject it.\" The contrast order is in the folder.",
        "options": {
          "option:rtg-2026:m09:aula-02:i4:a": {
            "label": "Explain that it's outside your role and tell Caio.",
            "explanation": "Preparing and connecting the syringe are part of administration. You stated the limit of your role and told your supervisor."
          },
          "option:rtg-2026:m09:aula-02:i4:b": {
            "label": "Draw up the dose without connecting the syringe.",
            "explanation": "Drawing up the dose is part of preparing the medication. In this course, you leave contrast preparation and administration to the authorized team."
          },
          "option:rtg-2026:m09:aula-02:i4:c": {
            "label": "Connect the syringe and wait for the colleague.",
            "explanation": "Connecting a syringe to the IV line is part of administration. Think about where your role ends."
          },
          "option:rtg-2026:m09:aula-02:i4:d": {
            "label": "Do what they asked because there's an order.",
            "explanation": "An order authorizes the qualified, assigned team under supervision. It doesn't transfer the task to a student."
          }
        }
      },
      "interaction:rtg-2026:m09:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the waiting room, Ms. Marta asks, \"Is the contrast radioactive? Will it stay in my body forever?\" Which answer fits your role and what you learned?",
        "help": "Which parts can you explain in general, and which need a decision about her case?",
        "feedback": {
          "correct": "You gave general information about contrast. Bring questions specific to her case to the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the waiting room, Ms. Marta asks, \"Is the contrast radioactive? Will it stay in my body forever?\" Which answer fits your role and what you learned?",
        "options": {
          "option:rtg-2026:m09:aula-02:i5:a": {
            "label": "\"You can relax. There's no risk at all.\"",
            "explanation": "You can't guarantee zero risk. Think about what the lesson says contrast does."
          },
          "option:rtg-2026:m09:aula-02:i5:b": {
            "label": "\"It's a little radioactive, but that goes away fast.\"",
            "explanation": "The contrast media in this lesson don't emit radiation. Think about how they change the image."
          },
          "option:rtg-2026:m09:aula-02:i5:c": {
            "label": "\"It doesn't emit radiation or permanently stain your body.\"",
            "explanation": "You gave general information about contrast. Bring questions specific to her case to the team."
          },
          "option:rtg-2026:m09:aula-02:i5:d": {
            "label": "\"You'll have to ask the doctor. I can't tell you.\"",
            "explanation": "You can answer a general question about how contrast works and bring questions about her case to the team."
          }
        }
      },
      "step:rtg-2026:m09:aula-02:fecho": {
        "kind": "presentation",
        "title": "Purpose and responsibilities",
        "body": "You can now explain why contrast is used and who is responsible for each step. The radiology physician determines the indication and prescribes it. Qualified staff administer it under supervision. Your role is to check, communicate, and observe.",
        "dialogue": {
          "lines": [
            {
              "text": "Knowing what contrast does helps you notice when something doesn't match the plan. Bring that to the team."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m09:aula-03": {
      "step:rtg-2026:m09:aula-03:abertura": {
        "kind": "presentation",
        "title": "Screening and Communicating Risk",
        "body": "Recognize which screening information the imaging team needs before a contrast exam.",
        "dialogue": {
          "setting": "Screening room at the clinical training site",
          "lines": [
            {
              "text": "I'm allergic to shrimp. And the last time I had contrast, I itched like crazy.",
              "name": "Mr. Jorge"
            },
            {
              "text": "Shrimp has iodine, doesn't it? I guess he can't get contrast."
            },
            {
              "text": "Duda, you just made a decision. Is that what you were asked to do during screening?"
            },
            {
              "text": "What's your part in screening? Think about what the team needs to hear from you."
            }
          ]
        }
      },
      "step:rtg-2026:m09:aula-03:conceito": {
        "kind": "presentation",
        "title": "What the team needs to know",
        "body": "Facilities screen patients before a contrast exam. Report prior contrast reactions, allergies, asthma, kidney disease, diabetes, current medications, heart or thyroid problems, possible pregnancy, and breastfeeding. The ACR manual identifies a prior reaction to the same class of contrast as the strongest risk factor. A seafood allergy carries no greater risk than other allergies. The team evaluates the information and decides whether and how the exam can proceed. Ask the questions on the form, record the patient's own words, and report the answers before proceeding. Include \"I don't know\" when that's what the patient says.",
        "keyPoints": [
          "Report prior reactions, allergies, asthma, kidney disease, diabetes, heart or thyroid problems, and possible pregnancy.",
          "Record what you hear and report it to the team for review.",
          "If the patient says \"I don't know,\" record that answer."
        ]
      },
      "interaction:rtg-2026:m09:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the first unit, a patient said her period was late before a radiograph. What did you need to do?",
        "help": "What does pausing give the team time to do?",
        "feedback": {
          "correct": "Possible pregnancy calls for pausing and checking with the team. The same approach applies during contrast screening.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the first unit, a patient said her period was late before a radiograph. What did you need to do?",
        "options": {
          "option:rtg-2026:m09:aula-03:i1:a": {
            "label": "Pause and check with the team.",
            "explanation": "Possible pregnancy calls for pausing and checking with the team. The same approach applies during contrast screening."
          },
          "option:rtg-2026:m09:aula-03:i1:b": {
            "label": "Cancel the exam immediately.",
            "explanation": "Pausing gives the team time to review the information and decide what to do."
          },
          "option:rtg-2026:m09:aula-03:i1:c": {
            "label": "Add a lead apron and go ahead.",
            "explanation": "Adding shielding and proceeding would make the decision without the team. Think about what you need to report."
          },
          "option:rtg-2026:m09:aula-03:i1:d": {
            "label": "Say nothing so the patient doesn't worry.",
            "explanation": "Keeping it to yourself would leave the team without information they need. Remember the safety check from the first unit."
          }
        }
      },
      "interaction:rtg-2026:m09:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each patient statement to the appropriate field on the screening questionnaire.",
        "help": "Patients use their own words. What are they describing?",
        "feedback": {
          "correct": "You matched each patient's words to the field the team needs to review.",
          "incorrect": "Listen for the clue in each statement: a prior exam, kidney function, breathing, or possible pregnancy."
        },
        "prompt": "Match each patient statement to the appropriate field on the screening questionnaire.",
        "pairs": {
          "pair:rtg-2026:m09:aula-03:i2:1": {
            "left": "\"I itched all over the last time.\"",
            "right": "Prior contrast reaction"
          },
          "pair:rtg-2026:m09:aula-03:i2:2": {
            "left": "\"I have hemodialysis three times a week.\"",
            "right": "Kidney disease"
          },
          "pair:rtg-2026:m09:aula-03:i2:3": {
            "left": "\"I use an inhaler when I start wheezing.\"",
            "right": "Asthma"
          },
          "pair:rtg-2026:m09:aula-03:i2:4": {
            "left": "\"My period is late.\"",
            "right": "Possible pregnancy"
          }
        }
      },
      "interaction:rtg-2026:m09:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do with this information?",
        "help": "The team needs the information to decide what matters.",
        "feedback": {
          "correct": "You recorded his answer and let the team decide whether and how to proceed.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do with this information?",
        "context": "Mr. Jorge reports a shrimp allergy. Duda says aloud that the iodine means he can't receive iodinated contrast. He gets worried and asks if he came for nothing. You still have the questionnaire.",
        "options": {
          "option:rtg-2026:m09:aula-03:i3:a": {
            "label": "Tell him the exam is canceled.",
            "explanation": "Canceling would make the decision on the physician's behalf. The ACR manual says seafood allergies carry no more weight than other allergies. Think about your role."
          },
          "option:rtg-2026:m09:aula-03:i3:b": {
            "label": "Leave it off the form because shrimp doesn't count.",
            "explanation": "Leaving it off would make a judgment for the team. Document the allergy so the team can evaluate it."
          },
          "option:rtg-2026:m09:aula-03:i3:c": {
            "label": "Record the allergy and report it to the team.",
            "explanation": "You recorded his answer and let the team decide whether and how to proceed."
          },
          "option:rtg-2026:m09:aula-03:i3:d": {
            "label": "Assure him there's no risk from the contrast.",
            "explanation": "You can't guarantee zero risk. What can you do with the information he gave you?"
          }
        }
      },
      "interaction:rtg-2026:m09:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do after hearing this?",
        "help": "Her account changes what the team knows. Who needs to hear it before the injection?",
        "feedback": {
          "correct": "A previous reaction is a major risk factor. You paused and got the information to the people who make the decision.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do after hearing this?",
        "context": "Ms. Marta's screening form from reception says she has never had a contrast reaction. In the imaging room, she says she had trouble breathing after an injection at another hospital. Her IV access is ready, and the schedule is running late.",
        "options": {
          "option:rtg-2026:m09:aula-03:i4:a": {
            "label": "Proceed because the form was already signed.",
            "explanation": "What she said conflicts with the form. Report new risk information before the exam continues."
          },
          "option:rtg-2026:m09:aula-03:i4:b": {
            "label": "Pause, report what she said, and wait for the team.",
            "explanation": "A previous reaction is a major risk factor. You paused and got the information to the people who make the decision."
          },
          "option:rtg-2026:m09:aula-03:i4:c": {
            "label": "Correct the questionnaire and go ahead with the exam.",
            "explanation": "Changing the form alone leaves the team unaware of the new information. The team needs to assess it."
          },
          "option:rtg-2026:m09:aula-03:i4:d": {
            "label": "Ask if she'd rather skip today's exam.",
            "explanation": "That would leave the patient to make a decision that requires the team's assessment. Think about what to do with the new information."
          }
        }
      },
      "interaction:rtg-2026:m09:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Before a simulated MRI with gadolinium-based contrast, Mr. Jorge says, \"My kidneys don't work very well. I see someone for it.\" Duda says that only matters for CT. What do you do?",
        "help": "Does screening apply to only one kind of contrast?",
        "feedback": {
          "correct": "You documented the information and reported it in time. The team assesses kidney function in relation to the contrast plan.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Before a simulated MRI with gadolinium-based contrast, Mr. Jorge says, \"My kidneys don't work very well. I see someone for it.\" Duda says that only matters for CT. What do you do?",
        "options": {
          "option:rtg-2026:m09:aula-03:i5:a": {
            "label": "Agree with Duda and continue preparing.",
            "explanation": "Kidney disease is also relevant to evaluating gadolinium-based contrast. Make sure the team hears what he said."
          },
          "option:rtg-2026:m09:aula-03:i5:b": {
            "label": "Tell him he can't have the exam today.",
            "explanation": "The team decides whether to hold the exam. Think about your part in screening."
          },
          "option:rtg-2026:m09:aula-03:i5:c": {
            "label": "Write it down and tell the team afterward.",
            "explanation": "The team needs that information before they decide how to proceed."
          },
          "option:rtg-2026:m09:aula-03:i5:d": {
            "label": "Record it and tell the team before proceeding.",
            "explanation": "You documented the information and reported it in time. The team assesses kidney function in relation to the contrast plan."
          }
        }
      },
      "step:rtg-2026:m09:aula-03:fecho": {
        "kind": "presentation",
        "title": "Give the team the full account",
        "body": "You can now recognize what the team needs to assess before a contrast exam. Record what the patient says and report it promptly. Leave clearance, risk assessment, and case-specific advice to the team.",
        "dialogue": {
          "lines": [
            {
              "text": "A good screening check gives the team the same information you heard."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m09:aula-04": {
      "step:rtg-2026:m09:aula-04:abertura": {
        "kind": "presentation",
        "title": "Before, During, and After Contrast",
        "body": "Put the steps for care before, during, and after contrast in the order given by an approved protocol.",
        "dialogue": {
          "setting": "CT room at the clinical training site",
          "lines": [
            {
              "text": "With IV contrast, think before, during, and after. Missing a check at the start can make the rest harder."
            },
            {
              "text": "What happens afterward? Doesn't the patient leave when we're done taking images?"
            },
            {
              "text": "There's still time for observation before the patient leaves, as this site's protocol requires."
            },
            {
              "text": "If you made a checklist, what would go in each of the three stages?"
            }
          ]
        }
      },
      "step:rtg-2026:m09:aula-04:conceito": {
        "kind": "presentation",
        "title": "Three stages of the protocol",
        "body": "In this simulation, first confirm the patient's identity and whether the team reviewed screening. Explain what to expect. IV iodinated contrast can cause warmth and a metallic taste for a few minutes. Ask the patient to report arm pain or swelling. During the injection, watch the patient and the IV site while the authorized staff member administers contrast. Afterward, observe for the time required by the protocol. The ACR manual notes that nearly all life-threatening reactions occur within the first 20 minutes. Finish with discharge instructions and documentation.",
        "keyPoints": [
          "Before: Verify identity and screening review. Explain what to expect and what to report.",
          "During: Observe the patient and the IV site.",
          "After: Observe for the protocol's required time, give instructions, and document."
        ]
      },
      "interaction:rtg-2026:m09:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the screening lesson, you documented the patient's answers. What must happen to those answers before contrast is given?",
        "help": "Who needs the screening information to make a decision?",
        "feedback": {
          "correct": "The team receives and reviews the answers before contrast is administered. This is one of the checks before injection.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the screening lesson, you documented the patient's answers. What must happen to those answers before contrast is given?",
        "options": {
          "option:rtg-2026:m09:aula-04:i1:a": {
            "label": "File them with the exam paperwork.",
            "explanation": "Filing them makes them available. Think about who needs to review the answers."
          },
          "option:rtg-2026:m09:aula-04:i1:b": {
            "label": "Read them out loud to the patient.",
            "explanation": "Reading them back can confirm the answers. Who evaluates their significance?"
          },
          "option:rtg-2026:m09:aula-04:i1:c": {
            "label": "Summarize the answers in your own assessment.",
            "explanation": "Risk assessment is a team responsibility. Think about who needs the patient's answers."
          },
          "option:rtg-2026:m09:aula-04:i1:d": {
            "label": "Have the responsible team review them.",
            "explanation": "The team receives and reviews the answers before contrast is administered. This is one of the checks before injection."
          }
        }
      },
      "interaction:rtg-2026:m09:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the care steps in order from first to last.",
        "help": "Sort the steps into before, during, and after. Which check must come first?",
        "feedback": {
          "correct": "Beforehand, confirm identity and screening and explain what to expect. Observe during injection. Afterward, continue observation, give instructions, and document.",
          "incorrect": "Group the steps by what happens before the injection, during it, and afterward."
        },
        "prompt": "Put the care steps in order from first to last.",
        "items": {
          "item:rtg-2026:m09:aula-04:i2:5": "Observe, give discharge instructions, and document",
          "item:rtg-2026:m09:aula-04:i2:3": "Explain what to expect and what to report",
          "item:rtg-2026:m09:aula-04:i2:4": "Observe the patient and IV site during injection",
          "item:rtg-2026:m09:aula-04:i2:1": "Verify identity using two identifiers",
          "item:rtg-2026:m09:aula-04:i2:2": "Check that the team reviewed screening"
        }
      },
      "interaction:rtg-2026:m09:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each stage to the care step in this lesson's protocol.",
        "help": "When will the patient need to know what symptoms to report?",
        "feedback": {
          "correct": "You explained what to report before injection, observed during and after it, then gave instructions and documented the visit at discharge.",
          "incorrect": "Explain what to report before the injection. Continue observing after imaging ends."
        },
        "prompt": "Match each stage to the care step in this lesson's protocol.",
        "pairs": {
          "pair:rtg-2026:m09:aula-04:i3:1": {
            "left": "Before injection",
            "right": "Ask the patient to report arm pain or swelling"
          },
          "pair:rtg-2026:m09:aula-04:i3:2": {
            "left": "During injection",
            "right": "Observe the patient and the IV site"
          },
          "pair:rtg-2026:m09:aula-04:i3:3": {
            "left": "Right after imaging",
            "right": "Continue observation for the time required by the protocol"
          },
          "pair:rtg-2026:m09:aula-04:i3:4": {
            "left": "At discharge",
            "right": "Review the instructions and document the visit"
          }
        }
      },
      "interaction:rtg-2026:m09:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: How do you respond to his request to leave?",
        "help": "The protocol calls for an observation period. Who can decide whether to make an exception?",
        "feedback": {
          "correct": "Nearly all life-threatening reactions occur within the first 20 minutes. You followed the protocol and brought his request to the person who can decide.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How do you respond to his request to leave?",
        "context": "Mr. Jorge's contrast-enhanced CT is finished. He feels fine and says his bus leaves in ten minutes. The simulation protocol requires observation before discharge, and his IV line is still in place. Caio is in the next room.",
        "options": {
          "option:rtg-2026:m09:aula-04:i4:a": {
            "label": "Explain the observation period and tell Caio.",
            "explanation": "Nearly all life-threatening reactions occur within the first 20 minutes. You followed the protocol and brought his request to the person who can decide."
          },
          "option:rtg-2026:m09:aula-04:i4:b": {
            "label": "Let him leave because he feels well.",
            "explanation": "Feeling well now doesn't predict what happens in the next few minutes. Think about why the protocol requires observation."
          },
          "option:rtg-2026:m09:aula-04:i4:c": {
            "label": "Remove his IV line so he can catch the bus.",
            "explanation": "An authorized staff member removes the IV line at the end of observation. Think about who needs to hear his request."
          },
          "option:rtg-2026:m09:aula-04:i4:d": {
            "label": "Ask him to wait without explaining why.",
            "explanation": "Explaining the wait is part of care. The team decides when he can leave."
          }
        }
      },
      "interaction:rtg-2026:m09:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Before a simulated MRI with gadolinium-based contrast, Duda says screening and explaining the exam are only for CT. Which step still applies beforehand?",
        "help": "Do the three stages change when you use a different scanner?",
        "feedback": {
          "correct": "Verify identity, check that the team reviewed screening, and explain what to expect before IV contrast, including for MRI.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Before a simulated MRI with gadolinium-based contrast, Duda says screening and explaining the exam are only for CT. Which step still applies beforehand?",
        "options": {
          "option:rtg-2026:m09:aula-04:i5:a": {
            "label": "None, because MRI uses a different contrast agent.",
            "explanation": "The contrast agent changes. The stages of care still apply."
          },
          "option:rtg-2026:m09:aula-04:i5:b": {
            "label": "Just verify the appointment time.",
            "explanation": "Think about the steps that help prepare the patient safely before the injection."
          },
          "option:rtg-2026:m09:aula-04:i5:c": {
            "label": "Check screening review and explain the exam.",
            "explanation": "Verify identity, check that the team reviewed screening, and explain what to expect before IV contrast, including for MRI."
          },
          "option:rtg-2026:m09:aula-04:i5:d": {
            "label": "Just check the arm after injection.",
            "explanation": "Observation happens during and after the injection. Think about what needs to happen beforehand."
          }
        }
      },
      "step:rtg-2026:m09:aula-04:fecho": {
        "kind": "presentation",
        "title": "Before, during, and after",
        "body": "You can now order the care steps for a contrast exam. Check and explain beforehand, observe during the injection, and follow the observation period afterward. Next, you'll practice responding when something unexpected happens.",
        "dialogue": {
          "lines": [
            {
              "text": "Take a moment to tell the patient what to report. It gives them a clear way to speak up."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m09:aula-05": {
      "step:rtg-2026:m09:aula-05:abertura": {
        "kind": "presentation",
        "title": "Recognizing a Possible Reaction and Calling for Help",
        "body": "Recognize a new symptom after contrast, pause, and give the team a clear account.",
        "dialogue": {
          "setting": "Observation room at the clinical training site",
          "lines": [
            {
              "text": "My neck just started itching. And my voice sounds funny.",
              "name": "Ms. Marta"
            },
            {
              "text": "Maybe she's nervous. Should I get her some water?"
            },
            {
              "text": "Duda, tell me what you see and hear right now. Use what you can observe."
            },
            {
              "text": "A new symptom appeared after contrast. What do you do first?"
            }
          ]
        }
      },
      "step:rtg-2026:m09:aula-05:conceito": {
        "kind": "presentation",
        "title": "Stop, call, stay, and report",
        "body": "Report new symptoms after contrast right away. Watch for raised skin patches, itching, facial swelling, sneezing, stuffy nose, hoarseness, throat tightness, wheezing, shortness of breath, dizziness, a cold sweat, persistent vomiting, or pain or swelling at the IV site. A symptom can worsen. Pause and alert the person administering the contrast. Call the team through the facility's designated channel, stay with the patient, and report what you saw and when it started. The team assesses the patient and decides about medication. Document the event afterward using the facility's patient safety reporting process.",
        "keyPoints": [
          "Report any new symptom after contrast immediately, even if it seems mild.",
          "Stop, call, stay, and report, in that order.",
          "Describe what you observe. Leave diagnosis and medication to the team."
        ]
      },
      "interaction:rtg-2026:m09:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous lesson, you learned the three stages of care. What was your job during IV contrast injection?",
        "help": "What should you be watching at that point?",
        "feedback": {
          "correct": "Staying attentive helps you notice the signs you'll practice responding to in this lesson.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous lesson, you learned the three stages of care. What was your job during IV contrast injection?",
        "options": {
          "option:rtg-2026:m09:aula-05:i1:a": {
            "label": "Finish the documentation to speed up discharge.",
            "explanation": "Documentation comes afterward. Think about what you do during injection."
          },
          "option:rtg-2026:m09:aula-05:i1:b": {
            "label": "Verify the order with the radiology physician.",
            "explanation": "The order is verified before the injection. What do you check while contrast is going in?"
          },
          "option:rtg-2026:m09:aula-05:i1:c": {
            "label": "Observe the patient and the IV site.",
            "explanation": "Staying attentive helps you notice the signs you'll practice responding to in this lesson."
          },
          "option:rtg-2026:m09:aula-05:i1:d": {
            "label": "Adjust the injector flow on the monitor.",
            "explanation": "The authorized team member controls the injection. Think about what you're responsible for during injection."
          }
        }
      },
      "interaction:rtg-2026:m09:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Ms. Marta develops raised red patches on her neck just after receiving contrast. Put your actions in the order taught in this lesson.",
        "help": "Which can wait until the team arrives: paperwork or calling for help?",
        "feedback": {
          "correct": "Stop, call, stay, and report. Document afterward. Calling promptly gets the team there early.",
          "incorrect": "First pause and alert the person administering contrast. Call for help next. Documentation comes last."
        },
        "prompt": "Ms. Marta develops raised red patches on her neck just after receiving contrast. Put your actions in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:m09:aula-05:i2:3": "Stay with the patient, observing and speaking with her",
          "item:rtg-2026:m09:aula-05:i2:4": "Report what you noticed and when it started",
          "item:rtg-2026:m09:aula-05:i2:2": "Call the team through the facility's designated channel",
          "item:rtg-2026:m09:aula-05:i2:5": "Document the event through the facility's reporting process",
          "item:rtg-2026:m09:aula-05:i2:1": "Stop what you're doing and alert the person injecting"
        }
      },
      "interaction:rtg-2026:m09:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each patient statement with the observations you report to the team.",
        "help": "Imagine the team is on the phone. Tell them what you see, where it is, and when it started.",
        "feedback": {
          "correct": "You put each report into observable terms. That's the information the team needs.",
          "incorrect": "Look for the description that captures what you see or hear in each example."
        },
        "prompt": "Match each patient statement with the observations you report to the team.",
        "pairs": {
          "pair:rtg-2026:m09:aula-05:i3:1": {
            "left": "\"My arm hurts and it's swelling right here.\"",
            "right": "Pain and swelling at the IV site"
          },
          "pair:rtg-2026:m09:aula-05:i3:2": {
            "left": "\"I'm all itchy. Look at these bumps.\"",
            "right": "Raised, itchy patches on the skin"
          },
          "pair:rtg-2026:m09:aula-05:i3:3": {
            "left": "\"My throat feels tight.\"",
            "right": "Throat tightness and hoarseness"
          },
          "pair:rtg-2026:m09:aula-05:i3:4": {
            "left": "\"I'm getting dizzy. Everything's going dark.\"",
            "right": "Dizziness, cold sweat, and feeling faint"
          }
        }
      },
      "interaction:rtg-2026:m09:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What should you do now?",
        "help": "The person controlling the injection hasn't seen what you saw.",
        "feedback": {
          "correct": "Pain or swelling at the site is a reason to stop. You told the person administering the injection and left the IV line in place.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What should you do now?",
        "context": "Mr. Jorge is receiving contrast. He says his arm hurts, and you notice swelling near the IV site. Caio is administering contrast and has turned to look at the monitor. The scan is seconds away.",
        "options": {
          "option:rtg-2026:m09:aula-05:i4:a": {
            "label": "Wait for the scan so the exam isn't wasted.",
            "explanation": "Waiting could let more contrast leak outside the vein. Pain or swelling at the site calls for stopping the injection."
          },
          "option:rtg-2026:m09:aula-05:i4:b": {
            "label": "Alert Caio to stop the injection.",
            "explanation": "Pain or swelling at the site is a reason to stop. You told the person administering the injection and left the IV line in place."
          },
          "option:rtg-2026:m09:aula-05:i4:c": {
            "label": "Massage his arm to spread the fluid out.",
            "explanation": "Massaging the site would be treating it on your own. Think back to the first step."
          },
          "option:rtg-2026:m09:aula-05:i4:d": {
            "label": "Remove the IV line from his arm yourself.",
            "explanation": "The team decides how to manage the IV line. Who needs to hear what you saw first?"
          }
        }
      },
      "interaction:rtg-2026:m09:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: How do you respond to the hoarseness and the daughter's offer?",
        "help": "What does the lesson say to do when someone becomes hoarse after contrast?",
        "feedback": {
          "correct": "You called for help through the facility's designated channel and stayed with her. The team decides whether to give medication.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How do you respond to the hoarseness and the daughter's offer?",
        "context": "In the waiting area during observation, Ms. Marta becomes hoarse and says her throat feels scratchy. No one else from the team is nearby. Her daughter offers an allergy pill she brought from home.",
        "options": {
          "option:rtg-2026:m09:aula-05:i5:a": {
            "label": "Call the team immediately and stay with Ms. Marta.",
            "explanation": "You called for help through the facility's designated channel and stayed with her. The team decides whether to give medication."
          },
          "option:rtg-2026:m09:aula-05:i5:b": {
            "label": "Accept the pill because it probably won't hurt.",
            "explanation": "Giving or approving medication is a clinical decision. Your role is to call, stay, and report."
          },
          "option:rtg-2026:m09:aula-05:i5:c": {
            "label": "Take them outside to get some fresh air.",
            "explanation": "Going outside would move the patient away from the team coming to help."
          },
          "option:rtg-2026:m09:aula-05:i5:d": {
            "label": "Write down the time and report it at the end of the shift.",
            "explanation": "Reporting later could let the symptom progress without assessment. Report it now."
          }
        }
      },
      "step:rtg-2026:m09:aula-05:fecho": {
        "kind": "presentation",
        "title": "Respond early and involve the team",
        "body": "You can now recognize an unexpected sign after contrast, pause, call the team, and stay with the patient. Describe what you saw and when it started. The team determines the cause and whether medication is needed.",
        "dialogue": {
          "lines": [
            {
              "text": "The team needs a clear account right away. That's what you can give them."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m09:aula-06": {
      "step:rtg-2026:m09:aula-06:abertura": {
        "kind": "presentation",
        "title": "Working Through Access Barriers",
        "body": "Keep the required checks in a contrast exam when the patient faces a communication or access barrier.",
        "dialogue": {
          "setting": "CT reception at the clinical training site",
          "lines": [
            {
              "text": "Ms. Marta is deaf. Her daughter is fourteen and came with her. Should I ask her daughter the screening questions?"
            },
            {
              "text": "Her daughter can help. Who should answer questions about Ms. Marta's health history?"
            },
            {
              "text": "I wrote it down. I want to know what you're going to do.",
              "name": "Ms. Marta"
            },
            {
              "text": "We still need to do every check. How can we make them work for her?"
            }
          ]
        }
      },
      "step:rtg-2026:m09:aula-06:conceito": {
        "kind": "presentation",
        "title": "Make each check accessible",
        "body": "Physical, communication, and attitudinal barriers can limit a patient's participation. The UN Convention on the Rights of Persons with Disabilities calls for formats people use, such as sign language, braille, or large print. The World Medical Association's Declaration of Lisbon calls for freely given informed consent. Address the patient directly. Use an interpreter, read the information aloud, or communicate in writing as appropriate. Identity, screening, explanation, and a way to report symptoms still need to be checked. If you can't complete a check, pause and ask the team for help. A contrast exam can proceed only after the screening is understood.",
        "keyPoints": [
          "Speak to the patient and use their preferred way of communicating.",
          "Verify identity, complete screening, explain the exam, and agree on a way to report symptoms.",
          "If a barrier prevents a required check, pause and ask for help."
        ]
      },
      "interaction:rtg-2026:m09:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Mr. Jorge arrives wearing an identification wristband. What do you compare to verify his identity?",
        "help": "How many identifiers do you check, and what do you compare them with?",
        "feedback": {
          "correct": "Compare at least two patient identifiers with the record before any care.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Mr. Jorge arrives wearing an identification wristband. What do you compare to verify his identity?",
        "options": {
          "option:rtg-2026:m09:aula-06:i1:a": {
            "label": "The room number and the day's schedule.",
            "explanation": "The room and schedule tell you where and when. Which details identify Mr. Jorge?"
          },
          "option:rtg-2026:m09:aula-06:i1:b": {
            "label": "Two patient identifiers against the record.",
            "explanation": "Compare at least two patient identifiers with the record before any care."
          },
          "option:rtg-2026:m09:aula-06:i1:c": {
            "label": "The name his companion gave at reception.",
            "explanation": "A companion can help. You still need to compare identifiers with the record."
          },
          "option:rtg-2026:m09:aula-06:i1:d": {
            "label": "The wristband color and the form color.",
            "explanation": "A color can't identify the patient. Think about which two identifiers you would check."
          }
        }
      },
      "interaction:rtg-2026:m09:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each situation to a way to keep the patient informed and involved.",
        "help": "Where does communication or access become difficult?",
        "feedback": {
          "correct": "Each support lets the patient get the information and stay involved in decisions.",
          "incorrect": "Identify the barrier in each situation: hearing, vision, mobility, or reading. Which support addresses it?"
        },
        "prompt": "Match each situation to a way to keep the patient informed and involved.",
        "pairs": {
          "pair:rtg-2026:m09:aula-06:i2:1": {
            "left": "A deaf patient who uses sign language",
            "right": "A sign language interpreter"
          },
          "pair:rtg-2026:m09:aula-06:i2:2": {
            "left": "A patient with low vision",
            "right": "Large print or reading the form aloud"
          },
          "pair:rtg-2026:m09:aula-06:i2:3": {
            "left": "A patient who uses a wheelchair",
            "right": "A clear path and help from the team with transfers"
          },
          "pair:rtg-2026:m09:aula-06:i2:4": {
            "left": "A patient who has difficulty reading",
            "right": "An explanation in plain language with a check for understanding"
          }
        }
      },
      "interaction:rtg-2026:m09:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do with her daughter's answers?",
        "help": "Who knows Ms. Marta's own health history? How can you get the questions to her?",
        "feedback": {
          "correct": "You directed the questions to the patient and arranged communication support before proceeding.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do with her daughter's answers?",
        "context": "Ms. Marta is deaf and uses sign language. Her teenage daughter answers the contrast screening questions on her own: \"She doesn't have any of that. You can mark no for everything.\" Ms. Marta is watching without knowing what you're asking.",
        "options": {
          "option:rtg-2026:m09:aula-06:i3:a": {
            "label": "Accept the answers because her daughter knows her well.",
            "explanation": "Her daughter may not know every detail, and Ms. Marta hasn't been asked. Direct the questions to the patient."
          },
          "option:rtg-2026:m09:aula-06:i3:b": {
            "label": "Mark everything \"no\" to avoid a delay.",
            "explanation": "Those answers weren't provided by the patient. Think about what you need to complete screening."
          },
          "option:rtg-2026:m09:aula-06:i3:c": {
            "label": "Speak louder and slower while looking at Ms. Marta.",
            "explanation": "Changing the volume won't give her access to questions in sign language. Use a way she can understand."
          },
          "option:rtg-2026:m09:aula-06:i3:d": {
            "label": "Address Ms. Marta and request a sign language interpreter.",
            "explanation": "You directed the questions to the patient and arranged communication support before proceeding."
          }
        }
      },
      "interaction:rtg-2026:m09:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do before injection?",
        "help": "Can he report pain without speaking? What signal could he use?",
        "feedback": {
          "correct": "You pointed out the missing step and helped the team agree on a signal he could use. Raising his other hand is one example from this lesson.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do before injection?",
        "context": "Mr. Jorge has difficulty speaking after a stroke and has an order for IV contrast. Contrast guidelines note that extravasation is more common when patients have trouble communicating. The team is nearly ready to start, and no one has agreed with him on how he will report arm pain.",
        "options": {
          "option:rtg-2026:m09:aula-06:i4:a": {
            "label": "Proceed because the injector has a pressure alarm.",
            "explanation": "An alarm can't take the place of a patient's report. Agree on a way to signal pain before the injection."
          },
          "option:rtg-2026:m09:aula-06:i4:b": {
            "label": "Have his wife speak for him from the waiting room.",
            "explanation": "She can't see his arm from the waiting room. Think about how he can report pain as it happens."
          },
          "option:rtg-2026:m09:aula-06:i4:c": {
            "label": "Tell the team and agree on a signal with him.",
            "explanation": "You pointed out the missing step and helped the team agree on a signal he could use. Raising his other hand is one example from this lesson."
          },
          "option:rtg-2026:m09:aula-06:i4:d": {
            "label": "Skip the explanation because he can't speak easily.",
            "explanation": "Difficulty speaking tells you little about comprehension. The patient still needs an explanation he can understand."
          }
        }
      },
      "interaction:rtg-2026:m09:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Mr. Jorge has low vision. His contrast consent form is signed, but he says he couldn't read any of it. What do you do?",
        "help": "What makes consent informed?",
        "feedback": {
          "correct": "Consent requires understanding. You brought the problem to the people who can go over the information with him.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Mr. Jorge has low vision. His contrast consent form is signed, but he says he couldn't read any of it. What do you do?",
        "options": {
          "option:rtg-2026:m09:aula-06:i5:a": {
            "label": "Tell the team so the form can be read with him.",
            "explanation": "Consent requires understanding. You brought the problem to the people who can go over the information with him."
          },
          "option:rtg-2026:m09:aula-06:i5:b": {
            "label": "Proceed because he already signed the form.",
            "explanation": "A signature alone doesn't show that he understood. Think about what makes consent informed."
          },
          "option:rtg-2026:m09:aula-06:i5:c": {
            "label": "Summarize the form from memory and proceed.",
            "explanation": "A summary from memory could leave out important information. Ask the team to go over the form with him."
          },
          "option:rtg-2026:m09:aula-06:i5:d": {
            "label": "Ask his companion to read and sign it for him.",
            "explanation": "Having someone else sign takes the decision away from him. He needs the information in a format he can use."
          }
        }
      },
      "step:rtg-2026:m09:aula-06:fecho": {
        "kind": "presentation",
        "title": "The same checks, made accessible",
        "body": "You can now verify identity, complete screening, explain the exam, and agree on a way to report symptoms when a barrier is present. Find communication support and ask for help if you can't complete a check. That wraps up the unit on preparation and contrast.",
        "dialogue": {
          "lines": [
            {
              "text": "An accessible check lets the patient participate. That's what makes the check count."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m09:aula-01:c1": {
      "prompt": "Mr. Jorge's prep form has a blank allergy field. He's already in the room. What can you conclude from the blank field?",
      "options": {
        "option:rtg-2026:m09:aula-01:c1:a": "He has no drug allergies.",
        "option:rtg-2026:m09:aula-01:c1:b": "Information is missing and needs to be checked.",
        "option:rtg-2026:m09:aula-01:c1:c": "The question doesn't apply to this exam.",
        "option:rtg-2026:m09:aula-01:c1:d": "Reception already checked it and cleared him."
      },
      "feedback": {
        "correct": "Point out the missing information and ask the team to verify it before proceeding.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m09:aula-01:c2": {
      "prompt": "Duda remembers this exam being done without fasting at another hospital. Where should she check the prep required at this training site?",
      "options": {
        "option:rtg-2026:m09:aula-01:c2:a": "What she remembers from the other hospital.",
        "option:rtg-2026:m09:aula-01:c2:b": "What the patient did before a previous exam.",
        "option:rtg-2026:m09:aula-01:c2:c": "What the night shift usually does.",
        "option:rtg-2026:m09:aula-01:c2:d": "This facility's approved protocol."
      },
      "feedback": {
        "correct": "Compare the patient's account with the prep described in the local protocol.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m09:aula-02:c1": {
      "prompt": "Before an exam of the esophagus, Mr. Jorge gets a cup of barium to swallow. What does it do?",
      "options": {
        "option:rtg-2026:m09:aula-02:c1:a": "It makes the digestive tract stand out.",
        "option:rtg-2026:m09:aula-02:c1:b": "It shields the stomach from radiation.",
        "option:rtg-2026:m09:aula-02:c1:c": "It replaces the fasting required for prep.",
        "option:rtg-2026:m09:aula-02:c1:d": "It calms the patient before the exam."
      },
      "feedback": {
        "correct": "Barium increases x-ray attenuation and makes the digestive tract stand out on the image.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m09:aula-02:c2": {
      "prompt": "A classmate in the simulation asks how much contrast goes in the syringe for the next patient. What can you say?",
      "options": {
        "option:rtg-2026:m09:aula-02:c2:a": "Use the same amount as for the previous patient.",
        "option:rtg-2026:m09:aula-02:c2:b": "Use a smaller amount to be safe.",
        "option:rtg-2026:m09:aula-02:c2:c": "Check the order or protocol for the volume.",
        "option:rtg-2026:m09:aula-02:c2:d": "Use the amount listed on the vial label."
      },
      "feedback": {
        "correct": "The order or facility protocol specifies dose and route. You can point the classmate to the source.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m09:aula-03:c1": {
      "prompt": "After reporting asthma, Ms. Marta asks, \"Is that dangerous?\" How can you respond during screening?",
      "options": {
        "option:rtg-2026:m09:aula-03:c1:a": "\"It's nothing. You don't need to worry.\"",
        "option:rtg-2026:m09:aula-03:c1:b": "\"It's serious. You should have mentioned it earlier.\"",
        "option:rtg-2026:m09:aula-03:c1:c": "\"Someone will go over it with you after the exam.\"",
        "option:rtg-2026:m09:aula-03:c1:d": "\"I'll let the team know so they can check before we go ahead.\""
      },
      "feedback": {
        "correct": "You explained what happens next without raising alarm or making a promise.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m09:aula-03:c2": {
      "prompt": "When asked about kidney disease, Mr. Jorge says, \"I don't know. I've never been tested.\" How do you document that?",
      "options": {
        "option:rtg-2026:m09:aula-03:c2:a": "Record \"doesn't know\" and tell the team.",
        "option:rtg-2026:m09:aula-03:c2:b": "Mark \"no\" because he didn't confirm kidney disease.",
        "option:rtg-2026:m09:aula-03:c2:c": "Mark \"yes\" to be on the safe side.",
        "option:rtg-2026:m09:aula-03:c2:d": "Leave the field blank until he brings in a test result."
      },
      "feedback": {
        "correct": "Document his answer as given. The team decides how to handle the uncertainty.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m09:aula-04:c1": {
      "prompt": "During injection, Ms. Marta reports warmth and a metallic taste, as explained before the exam. What do you do?",
      "options": {
        "option:rtg-2026:m09:aula-04:c1:a": "Ask her to stay quiet until the exam is over.",
        "option:rtg-2026:m09:aula-04:c1:b": "Disconnect her IV line immediately.",
        "option:rtg-2026:m09:aula-04:c1:c": "Tell Caio what she said and keep observing.",
        "option:rtg-2026:m09:aula-04:c1:d": "Leave the room to bring her some water."
      },
      "feedback": {
        "correct": "You reported the sensations to the person administering contrast and kept observing. The team confirms whether the sensations are expected.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m09:aula-04:c2": {
      "prompt": "When do you ask the patient to report pain or swelling in the arm with the IV line?",
      "options": {
        "option:rtg-2026:m09:aula-04:c2:a": "After the image is ready.",
        "option:rtg-2026:m09:aula-04:c2:b": "Before the injection starts.",
        "option:rtg-2026:m09:aula-04:c2:c": "Only if the patient asks about their arm.",
        "option:rtg-2026:m09:aula-04:c2:d": "At discharge, along with the other instructions."
      },
      "feedback": {
        "correct": "Give the instruction before injection so the patient knows what to report as the contrast goes in.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m09:aula-05:c1": {
      "prompt": "Minutes after the injection, Mr. Jorge sneezes several times and says his nose suddenly feels stuffy. He thinks it's nothing. What do you do?",
      "options": {
        "option:rtg-2026:m09:aula-05:c1:a": "Wait to see whether a more serious symptom develops.",
        "option:rtg-2026:m09:aula-05:c1:b": "Tell the team and keep observing.",
        "option:rtg-2026:m09:aula-05:c1:c": "Tell him it's just the air conditioning.",
        "option:rtg-2026:m09:aula-05:c1:d": "Give him a tissue and end observation."
      },
      "feedback": {
        "correct": "Sneezing and a stuffy nose are on the list of signs to report after contrast. You alerted the team promptly and kept watching.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m09:aula-05:c2": {
      "prompt": "You've called the team for Ms. Marta. What would be most helpful to tell them on the phone?",
      "options": {
        "option:rtg-2026:m09:aula-05:c2:a": "\"I think she's in anaphylactic shock.\"",
        "option:rtg-2026:m09:aula-05:c2:b": "\"Come to the observation room. Something's wrong.\"",
        "option:rtg-2026:m09:aula-05:c2:c": "\"There must be something wrong with this batch of contrast.\"",
        "option:rtg-2026:m09:aula-05:c2:d": "\"Raised patches on her neck and wheezing for two minutes.\""
      },
      "feedback": {
        "correct": "You told the team what you saw, where it was, and when it started.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m09:aula-06:c1": {
      "prompt": "A deaf patient writes her date of birth on paper. It doesn't match the wristband, and contrast is already ordered. What do you do?",
      "options": {
        "option:rtg-2026:m09:aula-06:c1:a": "Pause and bring the discrepancy to the team.",
        "option:rtg-2026:m09:aula-06:c1:b": "Use the wristband because it's the official record.",
        "option:rtg-2026:m09:aula-06:c1:c": "Change the wristband to match the date on the paper.",
        "option:rtg-2026:m09:aula-06:c1:d": "Ask the patient's companion which date is right."
      },
      "feedback": {
        "correct": "A mismatch in an identifier means you pause and ask for help. That applies even when you use a different way to communicate.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m09:aula-06:c2": {
      "prompt": "Ms. Marta has low vision and can't read the discharge instructions. How can you make sure she gets the information?",
      "options": {
        "option:rtg-2026:m09:aula-06:c2:a": "Give her the sheet you give every patient.",
        "option:rtg-2026:m09:aula-06:c2:b": "Say that someone at home can read it to her later.",
        "option:rtg-2026:m09:aula-06:c2:c": "Read it with her and check her understanding.",
        "option:rtg-2026:m09:aula-06:c2:d": "Skip the instructions this one time."
      },
      "feedback": {
        "correct": "You made the instructions accessible and checked her understanding before she left.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m09:aula-01": {
      "hook": "Finish the sentence. The protocol asks for ... The patient did ... So I'll ...",
      "guided": {
        "prompt": "The simulated protocol requires fasting. Mr. Jorge says he hasn't eaten since last night. What do you do with his answer?",
        "options": {
          "option:rtg-2026:m09:aula-01:rg:a": "Record his answer and move to the next item.",
          "option:rtg-2026:m09:aula-01:rg:b": "Ask the team to assess how long he fasted.",
          "option:rtg-2026:m09:aula-01:rg:c": "Ask him to eat something before the exam.",
          "option:rtg-2026:m09:aula-01:rg:d": "Leave the field blank because everything is fine."
        },
        "feedback": {
          "correct": "His answer matches the protocol. Document it and continue the prep checks.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "For a bowel exam with contrast, the simulated protocol calls for a special diet the day before. Mr. Jorge says he was never told about it and ate as usual. What do you do?",
        "options": {
          "option:rtg-2026:m09:aula-01:rt:a": "Do the exam and tell the physician afterward.",
          "option:rtg-2026:m09:aula-01:rt:b": "Give him the diet instructions and reschedule for tomorrow.",
          "option:rtg-2026:m09:aula-01:rt:c": "Document his answer and ask the team to verify.",
          "option:rtg-2026:m09:aula-01:rt:d": "Tell him the diet doesn't make much difference."
        },
        "feedback": {
          "correct": "You recorded what he said and brought the incomplete prep to the team that decides what happens next.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m09:aula-02": {
      "hook": "Finish the sentence. Contrast is used to ... and it's prescribed by ...",
      "guided": {
        "prompt": "Mr. Jorge will have a CT with IV iodinated contrast. What does the contrast do on the exam?",
        "options": {
          "option:rtg-2026:m09:aula-02:rg:a": "Lowers the radiation dose of the exam.",
          "option:rtg-2026:m09:aula-02:rg:b": "Makes the exam faster for the patient.",
          "option:rtg-2026:m09:aula-02:rg:c": "Treats the disease while images are taken.",
          "option:rtg-2026:m09:aula-02:rg:d": "Briefly highlights vessels and organs."
        },
        "feedback": {
          "correct": "Iodinated contrast attenuates x-rays more, so blood vessels and organs that receive it stand out for a while.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A simulated MRI protocol calls for IV gadolinium-based contrast. The patient's companion asks if the team can use \"half the dose, just to be safe.\" How do you respond?",
        "options": {
          "option:rtg-2026:m09:aula-02:rt:a": "\"Half the dose usually works.\"",
          "option:rtg-2026:m09:aula-02:rt:b": "\"The radiology physician decides the dose.\"",
          "option:rtg-2026:m09:aula-02:rt:c": "\"I'll ask my colleague to inject less.\"",
          "option:rtg-2026:m09:aula-02:rt:d": "\"The dose doesn't matter in MRI.\""
        },
        "feedback": {
          "correct": "You explained who decides and can relay the question to the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m09:aula-03": {
      "hook": "Finish the sentence. During screening, I ask, record the patient's words, and...",
      "guided": {
        "prompt": "Ms. Marta says she takes diabetes medication every day. What do you do with that information?",
        "options": {
          "option:rtg-2026:m09:aula-03:rg:a": "Tell her to stop taking it today.",
          "option:rtg-2026:m09:aula-03:rg:b": "Ignore it because this isn't a blood test.",
          "option:rtg-2026:m09:aula-03:rg:c": "Record the medication and tell the team.",
          "option:rtg-2026:m09:aula-03:rg:d": "Ask her to return another day with her prescription."
        },
        "feedback": {
          "correct": "Diabetes and current medications are part of the team's assessment before contrast.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "During screening for an exam with oral barium, Mr. Jorge says his belly is very swollen and he hasn't had a bowel movement in days. The form doesn't ask about this. What do you do?",
        "options": {
          "option:rtg-2026:m09:aula-03:rt:a": "Document what he said and inform the team.",
          "option:rtg-2026:m09:aula-03:rt:b": "Leave it out because the form doesn't ask.",
          "option:rtg-2026:m09:aula-03:rt:c": "Tell him the barium will get his bowels moving.",
          "option:rtg-2026:m09:aula-03:rt:d": "Suggest he take a laxative first."
        },
        "feedback": {
          "correct": "Information outside the form can still matter. You recorded it and made sure the team heard it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m09:aula-04": {
      "hook": "Finish the sentence. Before injection I check and explain. During injection I ... After injection I ...",
      "guided": {
        "prompt": "The authorized staff member starts injecting contrast for Mr. Jorge. What is your task at that point?",
        "options": {
          "option:rtg-2026:m09:aula-04:rg:a": "Fill in the visit record.",
          "option:rtg-2026:m09:aula-04:rg:b": "Observe the patient and the IV site.",
          "option:rtg-2026:m09:aula-04:rg:c": "Verify his identity again.",
          "option:rtg-2026:m09:aula-04:rg:d": "Give him his discharge instructions."
        },
        "feedback": {
          "correct": "During injection, watch the patient and their arm, and listen to what they say.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Ms. Marta finishes imaging after an oral barium exam and asks what to do at home. The simulated protocol includes an instruction sheet. What should you do?",
        "options": {
          "option:rtg-2026:m09:aula-04:rt:a": "Tell her there are no instructions for this exam.",
          "option:rtg-2026:m09:aula-04:rt:b": "Give her your own advice about what to do.",
          "option:rtg-2026:m09:aula-04:rt:c": "Tell her to look online when she gets home.",
          "option:rtg-2026:m09:aula-04:rt:d": "Give her the sheet and check her understanding."
        },
        "feedback": {
          "correct": "You used the facility's approved instructions and checked that she understood before she left.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m09:aula-05": {
      "hook": "Finish the sentence. I see a new symptom after contrast, so I stop, call, and...",
      "guided": {
        "prompt": "You've alerted the person who was injecting and called the team for Mr. Jorge. What do you do until help arrives?",
        "options": {
          "option:rtg-2026:m09:aula-05:rg:a": "Wait for the team in the hallway.",
          "option:rtg-2026:m09:aula-05:rg:b": "Start filling out the written event report.",
          "option:rtg-2026:m09:aula-05:rg:c": "Look for medication on the cart in the room.",
          "option:rtg-2026:m09:aula-05:rg:d": "Stay beside him, watching and talking with him."
        },
        "feedback": {
          "correct": "Staying nearby lets you notice changes and tell the team what happened while they were on their way.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "The team helps Ms. Marta, and she's doing well. At another facility, a colleague says, \"It's over. There's nothing to write down.\" What does the lesson say to do after the patient has been cared for?",
        "options": {
          "option:rtg-2026:m09:aula-05:rt:a": "Discuss the event only with the people who were there.",
          "option:rtg-2026:m09:aula-05:rt:b": "Let the patient decide whether the event goes in the chart.",
          "option:rtg-2026:m09:aula-05:rt:c": "Document the event and follow the facility's reporting process.",
          "option:rtg-2026:m09:aula-05:rt:d": "Record only events that result in admission."
        },
        "feedback": {
          "correct": "The facility's patient safety system reviews the event so the team can learn from it. The facility reports to the relevant authority as local rules require.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m09:aula-06": {
      "hook": "Finish the sentence. When access is difficult, I can change how I communicate. I still need to verify...",
      "guided": {
        "prompt": "Mr. Jorge uses a wheelchair and arrived with his son. Who should you address when you ask the contrast screening questions?",
        "options": {
          "option:rtg-2026:m09:aula-06:rg:a": "His son, who answers more quickly.",
          "option:rtg-2026:m09:aula-06:rg:b": "Mr. Jorge, the patient.",
          "option:rtg-2026:m09:aula-06:rg:c": "Reception, since they already have his registration.",
          "option:rtg-2026:m09:aula-06:rg:d": "No one. Use the answers from his last exam."
        },
        "feedback": {
          "correct": "His barrier is mobility. Address the questions to him directly.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A patient arrives alone for a contrast exam and speaks a different language from the staff. You can't communicate the screening questions, and the schedule is full. What do you do?",
        "options": {
          "option:rtg-2026:m09:aula-06:rt:a": "Mark the answers that seem most likely.",
          "option:rtg-2026:m09:aula-06:rt:b": "Do the exam without contrast to be safe.",
          "option:rtg-2026:m09:aula-06:rt:c": "Use gestures and proceed even if you're unsure.",
          "option:rtg-2026:m09:aula-06:rt:d": "Pause and ask the team for communication support."
        },
        "feedback": {
          "correct": "The exam can proceed only after the patient understands the screening questions. You paused and sought support.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
