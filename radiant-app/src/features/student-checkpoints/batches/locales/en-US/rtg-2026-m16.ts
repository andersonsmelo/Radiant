// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M16_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m16",
  "unitId": "unit:rtg-2026:m16",
  "contentVersion": "rtg-2026-m16-v1",
  "locale": "en-US",
  "materialSha256": "1d0fcf2477bb6496fb3a73a1517312c0ea4723d4d4d88ffdeeaf88e8f5d8553e",
  "presentation": {
    "title": "Patient Condition During Acquisition",
    "description": "Practice responding to pain, shortness of breath, pregnancy, isolation, and images that depart from the standard. Adapt within the protocol and pause to get help when you're unsure.",
    "unitTitle": "Patient Condition During Acquisition",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Patient Condition During Acquisition."
    }
  },
  "activities": {
    "activity:rtg-2026:m16:aula-01": {
      "step:rtg-2026:m16:aula-01:abertura": {
        "kind": "presentation",
        "title": "Clinical History and Diagnosis",
        "body": "Today you'll learn to distinguish what an exam order tells you from what other professionals decide.",
        "dialogue": {
          "setting": "Radiography room at the clinical training site",
          "lines": [
            {
              "text": "My doctor wrote that it's for my shoulder pain. So you know what's wrong with me, right?",
              "name": "Ms. Marta"
            },
            {
              "text": "The order says it's shoulder pain after a fall. I was about to tell you what I think it could be."
            },
            {
              "text": "Duda, the order describes the patient's symptoms. Whose job is it to make a diagnosis?"
            },
            {
              "text": "Let's separate what the order tells us from what other clinicians decide."
            }
          ]
        }
      },
      "step:rtg-2026:m16:aula-01:conceito": {
        "kind": "presentation",
        "title": "What an exam order tells you",
        "body": "The exam order gives the clinical history available to the team: the patient's symptoms, what happened, and why the exam was ordered. Use that information to understand what the patient is experiencing and prepare the room for their needs. The radiologist interprets the images, and the patient's doctor discusses the results with them. Changing the exam is also outside your role. If the exam order and the patient's account differ, describe what you found and ask the team for help.",
        "keyPoints": [
          "Use the symptoms and reason for the exam to prepare the room.",
          "Other clinicians diagnose the condition, change the exam, and discuss results.",
          "If the order and the patient's account differ, describe the difference and ask for help."
        ]
      },
      "interaction:rtg-2026:m16:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: During contrast screening, the patient reported an allergy. What was your role?",
        "help": "During screening, is it your role to document what you hear or make the decision?",
        "feedback": {
          "correct": "Right. You document the allergy and alert the team. They assess it before you proceed.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "During contrast screening, the patient reported an allergy. What was your role?",
        "options": {
          "option:rtg-2026:m16:aula-01:i1:a": {
            "label": "Decide on my own that the exam cannot go ahead.",
            "explanation": "The team makes that decision. Your role during screening is to document and report."
          },
          "option:rtg-2026:m16:aula-01:i1:b": {
            "label": "Clear the patient for the exam without consulting the team.",
            "explanation": "Clearing the patient without an assessment also oversteps your role. Review what screening entails."
          },
          "option:rtg-2026:m16:aula-01:i1:c": {
            "label": "Document it in the patient's own words and tell the team.",
            "explanation": "Right. You document the allergy and alert the team. They assess it before you proceed."
          },
          "option:rtg-2026:m16:aula-01:i1:d": {
            "label": "Skip documenting it because the team already knows the patient.",
            "explanation": "Without a note, the team could miss the information. Review what screening entails."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each item by what the exam order says and what another clinician decides.",
        "help": "The order describes the situation. Who decides what?",
        "feedback": {
          "correct": "You separated the information on the order from decisions other clinicians make.",
          "incorrect": "For each item, ask whether it describes the patient or calls for a diagnosis or a change to the exam."
        },
        "prompt": "Sort each item by what the exam order says and what another clinician decides.",
        "categories": {
          "group:rtg-2026:m16:aula-01:i2:a": "What the order says",
          "group:rtg-2026:m16:aula-01:i2:b": "What another clinician decides"
        },
        "items": {
          "item:rtg-2026:m16:aula-01:i2:5": "Substitute a different exam",
          "item:rtg-2026:m16:aula-01:i2:6": "Interpret the images and write the radiology report",
          "item:rtg-2026:m16:aula-01:i2:1": "Wrist pain after a fall down stairs",
          "item:rtg-2026:m16:aula-01:i2:4": "Tell the patient the diagnosis",
          "item:rtg-2026:m16:aula-01:i2:2": "Anticoagulant use documented on the order",
          "item:rtg-2026:m16:aula-01:i2:3": "A three-day cough documented on the order"
        }
      },
      "interaction:rtg-2026:m16:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Decide whether each statement about the exam order and your role is true or false.",
        "help": "Does reading about a symptom tell you what caused it?",
        "feedback": {
          "correct": "You distinguished reading the order from making decisions about it.",
          "incorrect": "Review the concept. The order describes the situation. Other clinicians make the diagnosis or change the exam."
        },
        "prompt": "Decide whether each statement about the exam order and your role is true or false.",
        "statements": {
          "statement:rtg-2026:m16:aula-01:i3:1": {
            "text": "The order can state the patient's symptoms and the reason for the exam.",
            "explanation": "True. The team documents symptoms and clinical history for the exam."
          },
          "statement:rtg-2026:m16:aula-01:i3:2": {
            "text": "Anyone who reads the order can tell the patient what's wrong to reassure them.",
            "explanation": "False. Reading the symptoms doesn't establish a diagnosis. The patient's doctor discusses the results."
          },
          "statement:rtg-2026:m16:aula-01:i3:3": {
            "text": "If the order and the patient's account differ, describe the difference and ask for help.",
            "explanation": "True. Describe the discrepancy so the team can decide how to proceed."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: How do you respond to Mr. Jorge?",
        "help": "You can acknowledge the patient's concern. A diagnosis is outside your role.",
        "feedback": {
          "correct": "Right. You acknowledge his concern and refer him to the clinician who can discuss the results.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How do you respond to Mr. Jorge?",
        "context": "Mr. Jorge hands you a chest x-ray order that lists \"cough and fever.\" He looks worried and asks, \"Is it serious? Can you tell me what's wrong?\"",
        "options": {
          "option:rtg-2026:m16:aula-01:i4:a": {
            "label": "Acknowledge his concern and say his doctor will discuss the results.",
            "explanation": "Right. You acknowledge his concern and refer him to the clinician who can discuss the results."
          },
          "option:rtg-2026:m16:aula-01:i4:b": {
            "label": "Tell him it's probably something minor just to calm him down.",
            "explanation": "Guessing at the cause is making a diagnosis. Review who makes that decision."
          },
          "option:rtg-2026:m16:aula-01:i4:c": {
            "label": "Say you'll look at the images and tell him after the exam.",
            "explanation": "Commenting on the images amounts to interpreting them, which is the radiologist's role."
          },
          "option:rtg-2026:m16:aula-01:i4:d": {
            "label": "Stay quiet and continue the exam without answering.",
            "explanation": "His concern goes unaddressed. You can acknowledge it and refer him to the clinician responsible for explaining results."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: The order is for a wrist x-ray and lists \"pain after a fall.\" The patient points to their ankle as the place that hurts. What do you do?",
        "help": "Who decides when the order and the patient's account don't match?",
        "feedback": {
          "correct": "Right. When the order and the patient's account differ, explain the discrepancy so the team can decide.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "The order is for a wrist x-ray and lists \"pain after a fall.\" The patient points to their ankle as the place that hurts. What do you do?",
        "options": {
          "option:rtg-2026:m16:aula-01:i5:a": {
            "label": "X-ray the ankle because the patient can tell you where it hurts.",
            "explanation": "Imaging a different area changes the exam and is outside your role. Review the concept."
          },
          "option:rtg-2026:m16:aula-01:i5:b": {
            "label": "X-ray the wrist because the order is the official document.",
            "explanation": "That would overlook the discrepancy. Tell the team before making an exposure."
          },
          "option:rtg-2026:m16:aula-01:i5:c": {
            "label": "Correct the order yourself and continue the exam.",
            "explanation": "That takes the decision away from the team. Describe the discrepancy and ask for help."
          },
          "option:rtg-2026:m16:aula-01:i5:d": {
            "label": "Tell the team about the discrepancy and wait before making an exposure.",
            "explanation": "Right. When the order and the patient's account differ, explain the discrepancy so the team can decide."
          }
        }
      },
      "step:rtg-2026:m16:aula-01:fecho": {
        "kind": "presentation",
        "title": "Read the order and involve the team",
        "body": "You can tell what the order says and what belongs to other clinicians: diagnosing, changing the exam, and discussing results. If the order and the patient's account differ, describe the discrepancy and tell the team.",
        "dialogue": {
          "lines": [
            {
              "text": "Knowing where your role ends is part of providing good care."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m16:aula-02": {
      "step:rtg-2026:m16:aula-02:abertura": {
        "kind": "presentation",
        "title": "Pain and Limited Mobility",
        "body": "Today you'll learn how to adapt when a patient is in pain, without forcing the limb and with help from the team.",
        "dialogue": {
          "setting": "Radiography room, with the patient on a stretcher",
          "lines": [
            {
              "text": "My arm really hurts. Can you just pull it to the side real quick?",
              "name": "Mr. Jorge"
            },
            {
              "text": "If the pain gets worse, the patient tenses up and the image suffers. I talk it through before moving a limb."
            },
            {
              "text": "When a patient is in pain, do you go for the quickest approach or talk it through first?"
            }
          ]
        }
      },
      "step:rtg-2026:m16:aula-02:conceito": {
        "kind": "presentation",
        "title": "Pain tells you when to adapt",
        "body": "Severe pain or limited movement changes your approach. Avoid moving a limb against pain or when you suspect an injury, and leave any immobilization in place. Ask where it hurts and what the patient can move on their own. Explain each step and tell them before you touch them. Follow the facility's protocol when adjusting the stretcher, x-ray tube, detector, or positioning aids. If the standard position is impossible or the pain gets worse, stop and call the team. The team decides how to move the patient under the facility's protocol.",
        "keyPoints": [
          "Avoid moving a limb against pain or removing immobilization on your own.",
          "Adjust equipment and positioning aids as allowed by the protocol.",
          "If pain gets worse or the position is impossible, stop and call the team."
        ]
      },
      "interaction:rtg-2026:m16:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the positioning unit, the patient can't get into the standard position. What do you do first?",
        "help": "What comes first: stopping or adjusting?",
        "feedback": {
          "correct": "Right. Stop and describe the limitation before making any adjustments.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the positioning unit, the patient can't get into the standard position. What do you do first?",
        "options": {
          "option:rtg-2026:m16:aula-02:i1:a": {
            "label": "Gradually force the patient into position until they can tolerate it.",
            "explanation": "Forcing the position is outside your role. First, stop and describe the limitation."
          },
          "option:rtg-2026:m16:aula-02:i1:b": {
            "label": "Make a test exposure to see how the image looks.",
            "explanation": "A test exposure won't address the limitation and adds unnecessary exposure. Review the first step."
          },
          "option:rtg-2026:m16:aula-02:i1:c": {
            "label": "Adjust the x-ray tube before talking to the patient.",
            "explanation": "First, talk to the patient to find out what movements they can make."
          },
          "option:rtg-2026:m16:aula-02:i1:d": {
            "label": "Stop, describe the limitation, and ask for help if needed.",
            "explanation": "Right. Stop and describe the limitation before making any adjustments."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: Select all the safe actions when a patient has severe arm pain.",
        "help": "What can you move without touching the area that hurts?",
        "feedback": {
          "correct": "You chose actions that protect the limb and avoid forcing it.",
          "incorrect": "Review the concept. Leave immobilization in place and avoid moving through pain. Adjust equipment and communicate with the team."
        },
        "prompt": "Select all the safe actions when a patient has severe arm pain.",
        "options": {
          "option:rtg-2026:m16:aula-02:i2:a": {
            "label": "Ask them to rotate the arm until it starts to hurt a little.",
            "explanation": "Asking the patient to rotate a painful arm moves it without a plan. The team decides how to move it."
          },
          "option:rtg-2026:m16:aula-02:i2:b": {
            "label": "Explain each step and give notice before touching them.",
            "explanation": "Right. Explaining and giving notice helps the patient feel less startled or tense."
          },
          "option:rtg-2026:m16:aula-02:i2:c": {
            "label": "Remove their splint to make positioning the arm easier.",
            "explanation": "Removing immobilization on your own is outside your role. Call the team."
          },
          "option:rtg-2026:m16:aula-02:i2:d": {
            "label": "Move the stretcher, tube, and detector instead of the arm.",
            "explanation": "Right. Adjusting the equipment protects the limb."
          },
          "option:rtg-2026:m16:aula-02:i2:e": {
            "label": "Ask where it hurts and what they can move on their own.",
            "explanation": "Right. The patient tells you what they can tolerate, which guides your adjustments."
          },
          "option:rtg-2026:m16:aula-02:i2:f": {
            "label": "Hold their arm firmly to keep the patient from moving.",
            "explanation": "Holding the arm down goes against the care plan. Ask for help instead."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the sentence using the word bank.",
        "help": "What do you do first when pain gets worse?",
        "feedback": {
          "correct": "Right. If pain is getting worse, stop and call the team.",
          "incorrect": "Think of the safe response. Stop when the pain gets worse and leave decisions about moving the limb to the team."
        },
        "prompt": "Complete the sentence using the word bank.",
        "segments": [
          "If the pain increases during positioning, ",
          " and call the ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m16:aula-02:i3:2": "team",
          "token:rtg-2026:m16:aula-02:i3:3": "persist",
          "token:rtg-2026:m16:aula-02:i3:4": "hurry",
          "token:rtg-2026:m16:aula-02:i3:5": "family",
          "token:rtg-2026:m16:aula-02:i3:1": "stop"
        }
      },
      "interaction:rtg-2026:m16:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What should you do next?",
        "help": "The pain got worse. What comes next?",
        "feedback": {
          "correct": "Right. Stop and protect the limb, and call the team so they can decide.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What should you do next?",
        "context": "Ms. Marta arrived in a wheelchair with her forearm in a cast. The order is for a forearm x-ray. As you position her, she cries out and says the cast feels tight and the pain is getting worse.",
        "options": {
          "option:rtg-2026:m16:aula-02:i4:a": {
            "label": "Stop, leave the cast and arm alone, and call the team.",
            "explanation": "Right. Stop and protect the limb, and call the team so they can decide."
          },
          "option:rtg-2026:m16:aula-02:i4:b": {
            "label": "Cut open the cast to try to relieve the pressure.",
            "explanation": "The team decides whether to cut or open the cast. Review the concept."
          },
          "option:rtg-2026:m16:aula-02:i4:c": {
            "label": "Ask the patient to hold on for just one more image.",
            "explanation": "That ignores the increase in pain. Stop and call the team."
          },
          "option:rtg-2026:m16:aula-02:i4:d": {
            "label": "Slowly rotate the forearm into the position specified by the protocol.",
            "explanation": "That moves the arm through pain. Adjust the equipment while leaving the limb where it is."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Mr. Jorge has hip pain and can't turn on the stretcher. What can you adjust without moving his leg?",
        "help": "Which can you adjust: the limb or the equipment?",
        "feedback": {
          "correct": "Right. You adjust the equipment, protect the leg, and tell the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Mr. Jorge has hip pain and can't turn on the stretcher. What can you adjust without moving his leg?",
        "options": {
          "option:rtg-2026:m16:aula-02:i5:a": {
            "label": "Ask him to turn slowly onto his side with Duda's help.",
            "explanation": "Turning through pain, even with help, moves the patient before the team has made a decision."
          },
          "option:rtg-2026:m16:aula-02:i5:b": {
            "label": "Pull his leg into line with the detector on the table.",
            "explanation": "Pulling his leg moves the limb through pain. Adjust the equipment."
          },
          "option:rtg-2026:m16:aula-02:i5:c": {
            "label": "Adjust the tube and detector, use supports, and tell the team.",
            "explanation": "Right. You adjust the equipment, protect the leg, and tell the team."
          },
          "option:rtg-2026:m16:aula-02:i5:d": {
            "label": "Take the x-ray as he is without telling anyone on the team.",
            "explanation": "Proceeding without telling the team leaves them unaware of the limitation. Describe it and ask for help."
          }
        }
      },
      "step:rtg-2026:m16:aula-02:fecho": {
        "kind": "presentation",
        "title": "Adjust the setup without forcing the limb",
        "body": "You can ask about the pain, explain each step, and adjust the equipment within the protocol. If pain gets worse or the patient can't get into position, stop and call the team. Avoid moving the limb through pain.",
        "dialogue": {
          "lines": [
            {
              "text": "A good image isn't worth causing more pain."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m16:aula-03": {
      "step:rtg-2026:m16:aula-03:abertura": {
        "kind": "presentation",
        "title": "Shortness of Breath and Difficulty Lying Flat",
        "body": "Today you'll learn to recognize when shortness of breath makes the standard position impossible and tell the team.",
        "dialogue": {
          "setting": "Radiography room at the clinical training site",
          "lines": [
            {
              "text": "I can't lie down. When I do, I feel like I can't catch my breath.",
              "name": "Ms. Marta"
            },
            {
              "text": "So we shouldn't start with the stretcher flat. First, let's find out what she can tolerate."
            },
            {
              "text": "But the order is for a chest x-ray. I get her standing up no matter what, right?"
            },
            {
              "text": "No matter what? Or do you talk it over with her and the team?"
            }
          ]
        }
      },
      "step:rtg-2026:m16:aula-03:conceito": {
        "kind": "presentation",
        "title": "Agree on the position",
        "body": "Standard positioning assumes that the patient can tolerate standing, sitting, or lying as the protocol specifies. Shortness of breath can make that impossible. For chest radiography, the reference describes standing as usual and offers an alternative when the patient can't stand. In M08, you saw one option: seated as upright as possible. Ask which position makes breathing easiest. Offer options the protocol allows, document the position you use, and tell the team. If shortness of breath worsens, stop and call the team.",
        "keyPoints": [
          "If the standard position isn't possible, ask which position the patient can tolerate.",
          "Use a position the protocol allows and document it.",
          "If shortness of breath worsens, stop and call the team."
        ]
      },
      "interaction:rtg-2026:m16:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the chest imaging unit, which position was described for a patient who couldn't stand?",
        "help": "If the patient can't stand, remember which seated position you learned.",
        "feedback": {
          "correct": "Right. Seat the patient as upright as possible, using support if needed.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the chest imaging unit, which position was described for a patient who couldn't stand?",
        "options": {
          "option:rtg-2026:m16:aula-03:i1:a": {
            "label": "Lying face down, with their chest against the table",
            "explanation": "That isn't the alternative described for a patient who can't stand. Review M08."
          },
          "option:rtg-2026:m16:aula-03:i1:b": {
            "label": "Standing with support from the wall despite trouble staying upright",
            "explanation": "That forces the patient to stand. Review the seated alternative."
          },
          "option:rtg-2026:m16:aula-03:i1:c": {
            "label": "Squatting with their chest angled forward",
            "explanation": "Squatting wasn't described. Review the upright seated position."
          },
          "option:rtg-2026:m16:aula-03:i1:d": {
            "label": "Seated as upright as possible, back against the image receptor",
            "explanation": "Right. Seat the patient as upright as possible, using support if needed."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Decide whether each statement about positioning a patient with shortness of breath is true or false.",
        "help": "Who knows which position makes it easier for the patient to breathe?",
        "feedback": {
          "correct": "You distinguished agreeing on a position from forcing it.",
          "incorrect": "Review the concept. Agree on the position with the patient and the team, and stop if shortness of breath worsens."
        },
        "prompt": "Decide whether each statement about positioning a patient with shortness of breath is true or false.",
        "statements": {
          "statement:rtg-2026:m16:aula-03:i2:1": {
            "text": "Avoid forcing the patient into a position they can't tolerate.",
            "explanation": "True. Agree on a position with the patient within the protocol."
          },
          "statement:rtg-2026:m16:aula-03:i2:2": {
            "text": "Ask which position makes breathing easier before adjusting it.",
            "explanation": "True. What the patient can tolerate guides any adjustment allowed by the protocol."
          },
          "statement:rtg-2026:m16:aula-03:i2:3": {
            "text": "If shortness of breath worsens during positioning, stop and call the team.",
            "explanation": "True. If it worsens, stop and alert the team before completing the image."
          },
          "statement:rtg-2026:m16:aula-03:i2:4": {
            "text": "It's fine to ask the patient to lie down and put up with shortness of breath to finish faster.",
            "explanation": "False. Being in a hurry doesn't justify forcing a position. Stop and consult the team."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each situation to the appropriate response.",
        "help": "What does the protocol allow, and what goes to the team?",
        "feedback": {
          "correct": "You matched each situation to an action that respects the patient and the protocol.",
          "incorrect": "Review the options. Agree on and document a position the protocol allows. Report worsening symptoms or requests outside the protocol to the team."
        },
        "prompt": "Match each situation to the appropriate response.",
        "pairs": {
          "pair:rtg-2026:m16:aula-03:i3:1": {
            "left": "The patient can't tolerate lying down.",
            "right": "Agree on a position the protocol allows and document it."
          },
          "pair:rtg-2026:m16:aula-03:i3:2": {
            "left": "Shortness of breath worsens during positioning.",
            "right": "Stop and call the team."
          },
          "pair:rtg-2026:m16:aula-03:i3:3": {
            "left": "The patient breathes more easily when propped up on pillows.",
            "right": "Use the support allowed by the facility and document it."
          },
          "pair:rtg-2026:m16:aula-03:i3:4": {
            "left": "The patient asks for a position outside the protocol.",
            "right": "Describe the request and let the team decide."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What should you do next?",
        "help": "His breathing is getting worse. How does that change what you do?",
        "feedback": {
          "correct": "Right. If shortness of breath worsens, stop, stay with the patient, and call the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What should you do next?",
        "context": "Mr. Jorge is in a wheelchair, breathing quickly, and says he can't lie down. The order is for a chest x-ray. He says, \"Go ahead. I can handle it.\" While you adjust the detector, he says it's getting harder to breathe.",
        "options": {
          "option:rtg-2026:m16:aula-03:i4:a": {
            "label": "Take the image quickly since he asked you to get started.",
            "explanation": "Hurrying when shortness of breath is worsening puts him at risk. Review the concept."
          },
          "option:rtg-2026:m16:aula-03:i4:b": {
            "label": "Stop, stay with him, and call the team as directed.",
            "explanation": "Right. If shortness of breath worsens, stop, stay with the patient, and call the team."
          },
          "option:rtg-2026:m16:aula-03:i4:c": {
            "label": "Lower him carefully so you can get the standard image.",
            "explanation": "Lying down goes against what he said he can tolerate. Stop and call the team."
          },
          "option:rtg-2026:m16:aula-03:i4:d": {
            "label": "Leave him alone while you look for the protocol in the hall.",
            "explanation": "Leaving the patient alone increases the risk. Stay with him and call the team."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Ms. Marta can sit but can't stand. The facility's protocol allows a seated position. What do you do?",
        "help": "Should the position you used stay only in your memory?",
        "feedback": {
          "correct": "Right. Explain and use the permitted position, then document it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Ms. Marta can sit but can't stand. The facility's protocol allows a seated position. What do you do?",
        "options": {
          "option:rtg-2026:m16:aula-03:i5:a": {
            "label": "Position her standing anyway to match the textbook standard.",
            "explanation": "Forcing her to stand ignores her limitation. Review the concept."
          },
          "option:rtg-2026:m16:aula-03:i5:b": {
            "label": "Explain the setup, seat her with the permitted support, and document it.",
            "explanation": "Right. Explain and use the permitted position, then document it."
          },
          "option:rtg-2026:m16:aula-03:i5:c": {
            "label": "Change the exam on your own because the position has changed.",
            "explanation": "The position changed, but changing the exam is outside your role. Review the concept."
          },
          "option:rtg-2026:m16:aula-03:i5:d": {
            "label": "Take the image without documenting the position because it's just a detail.",
            "explanation": "Document the position so the person interpreting the image can take it into account."
          }
        }
      },
      "step:rtg-2026:m16:aula-03:fecho": {
        "kind": "presentation",
        "title": "Find a position the patient can tolerate",
        "body": "You can recognize when shortness of breath makes the standard position impossible. Ask what the patient can tolerate, use a position the protocol allows, document it, and call the team if breathing gets worse.",
        "dialogue": {
          "lines": [
            {
              "text": "Getting the image should never come at the cost of making it harder for the patient to breathe."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m16:aula-04": {
      "step:rtg-2026:m16:aula-04:abertura": {
        "kind": "presentation",
        "title": "Screening for Possible Pregnancy",
        "body": "Today you'll learn to screen for possible pregnancy and bring any uncertainty to the team that decides whether to proceed.",
        "dialogue": {
          "setting": "Radiography reception",
          "lines": [
            {
              "text": "My period is late, but it might just be stress. I don't think I'm pregnant.",
              "name": "Carla"
            },
            {
              "text": "She said she doesn't think she is. So I can go ahead, right?"
            },
            {
              "text": "Duda, how certain is \"I don't think so\"?"
            },
            {
              "text": "What do you do first if the answer isn't a clear \"no\"?"
            }
          ]
        }
      },
      "step:rtg-2026:m16:aula-04:conceito": {
        "kind": "presentation",
        "title": "If you're unsure, stop and tell the team",
        "body": "Follow the facility's protocol for asking about possible pregnancy before exams that use radiation. Ask respectfully and in private. Record the patient's own words. If they report a possible pregnancy, a late period, or uncertainty, pause before exposure and tell the team. The Health Physics Society advises treating a patient whose period is late as pregnant until pregnancy is ruled out. The ordering physician justifies the use of radiation, and the team decides how to proceed. Leave changes to the exam, cancellation, and shielding to the team. Follow this sequence: ask, document, pause, notify, and wait for a decision.",
        "keyPoints": [
          "Ask in private and document the patient's own words.",
          "If pregnancy is possible, a period is late, or the patient is unsure, pause before exposure and tell the team.",
          "Leave decisions about cancellation, changing the exam, or adding shielding to the team."
        ]
      },
      "interaction:rtg-2026:m16:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: During contrast screening, \"I don't know\" was a valid answer. What do you do with it?",
        "help": "During screening, what do you do with an answer of \"I don't know\"?",
        "feedback": {
          "correct": "Right. Record \"I don't know\" as stated and pass it on to the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "During contrast screening, \"I don't know\" was a valid answer. What do you do with it?",
        "options": {
          "option:rtg-2026:m16:aula-04:i1:a": {
            "label": "Change it to \"no\" to complete the form.",
            "explanation": "Changing the response alters the record. Review what screening requires."
          },
          "option:rtg-2026:m16:aula-04:i1:b": {
            "label": "Ask again until the patient says yes or no.",
            "explanation": "Pressing for an answer may hide genuine uncertainty. Document it and tell the team."
          },
          "option:rtg-2026:m16:aula-04:i1:c": {
            "label": "Record their words and tell the team first.",
            "explanation": "Right. Record \"I don't know\" as stated and pass it on to the team."
          },
          "option:rtg-2026:m16:aula-04:i1:d": {
            "label": "Assume the patient is cleared and go ahead.",
            "explanation": "Assuming clearance means deciding on your own. The team assesses the case."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the steps in the order taught in this lesson.",
        "help": "What needs to happen before you pause?",
        "feedback": {
          "correct": "You put the steps in order: ask, document, pause, notify the team, and wait for their decision.",
          "incorrect": "Review the order. Ask and document, then pause and notify the team. Finally, wait for the team to decide."
        },
        "prompt": "Put the steps in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:m16:aula-04:i2:3": "Pause before making any exposure.",
          "item:rtg-2026:m16:aula-04:i2:2": "Document the response in the patient's own words.",
          "item:rtg-2026:m16:aula-04:i2:1": "Ask respectfully and in private about possible pregnancy.",
          "item:rtg-2026:m16:aula-04:i2:5": "Wait for the team to decide and follow their direction.",
          "item:rtg-2026:m16:aula-04:i2:4": "Notify the team through the facility's designated channel."
        }
      },
      "interaction:rtg-2026:m16:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: Select all appropriate actions when a patient says, \"My period is late.\"",
        "help": "Is your role to make a decision or to communicate the information?",
        "feedback": {
          "correct": "You chose to pause, document, and wait for the team rather than making decisions on your own.",
          "incorrect": "Review the concept. A late period calls for a pause, an accurate record, and the team's decision. Leave proceeding, canceling, and adding shielding to the team."
        },
        "prompt": "Select all appropriate actions when a patient says, \"My period is late.\"",
        "options": {
          "option:rtg-2026:m16:aula-04:i3:a": {
            "label": "Proceed with the exam because stress could explain the delay.",
            "explanation": "Proceeding means deciding on your own. Pause and tell the team about the late period."
          },
          "option:rtg-2026:m16:aula-04:i3:b": {
            "label": "Pause before making an exposure and tell the team.",
            "explanation": "Right. Pausing gives the team a chance to assess before exposure."
          },
          "option:rtg-2026:m16:aula-04:i3:c": {
            "label": "Document the response in the patient's own words.",
            "explanation": "Right. The team needs an accurate record of what the patient said."
          },
          "option:rtg-2026:m16:aula-04:i3:d": {
            "label": "Cancel the exam and send the patient home.",
            "explanation": "Canceling also means deciding on your own. Pausing keeps the decision with the team."
          },
          "option:rtg-2026:m16:aula-04:i3:e": {
            "label": "Wait for the team to decide and leave the exam order as it is.",
            "explanation": "Right. The team decides what to do."
          },
          "option:rtg-2026:m16:aula-04:i3:f": {
            "label": "Add shielding on your own and proceed with the exam.",
            "explanation": "Adding shielding and proceeding means deciding on your own. The team determines what to do."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: How should you respond to Carla?",
        "help": "The patient said, \"I don't know.\" What do you do with that answer?",
        "feedback": {
          "correct": "Right. Record \"I don't know\" and tell the team before making an exposure.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How should you respond to Carla?",
        "context": "On her form, Carla marked \"I don't know\" next to the question about pregnancy. The requested x-ray includes the abdomen. She says she's in a hurry and asks you to keep things simple. Duda suggests going ahead because Carla didn't say she was pregnant.",
        "options": {
          "option:rtg-2026:m16:aula-04:i4:a": {
            "label": "Go ahead because she only said she wasn't sure, not that she was pregnant.",
            "explanation": "Going ahead ignores the uncertainty the patient expressed. Review the concept."
          },
          "option:rtg-2026:m16:aula-04:i4:b": {
            "label": "Mark \"no\" on the form to keep the visit moving.",
            "explanation": "Changing the answer alters the record. Write down what she said."
          },
          "option:rtg-2026:m16:aula-04:i4:c": {
            "label": "Document \"I don't know,\" pause, and tell the team.",
            "explanation": "Right. Record \"I don't know\" and tell the team before making an exposure."
          },
          "option:rtg-2026:m16:aula-04:i4:d": {
            "label": "Image a different area on your own instead of the abdomen without telling anyone.",
            "explanation": "Imaging a different area changes the exam and is outside your role."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A patient is already in position when she says she might be pregnant. What do you do?",
        "help": "The patient is already in position. Does that change your response?",
        "feedback": {
          "correct": "Right. Even when the patient is already in position, pause before exposure.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A patient is already in position when she says she might be pregnant. What do you do?",
        "options": {
          "option:rtg-2026:m16:aula-04:i5:a": {
            "label": "Stop before making an exposure and tell the team.",
            "explanation": "Right. Even when the patient is already in position, pause before exposure."
          },
          "option:rtg-2026:m16:aula-04:i5:b": {
            "label": "Take the image because the patient is already in position.",
            "explanation": "Being in position doesn't remove the need to pause. Review the concept."
          },
          "option:rtg-2026:m16:aula-04:i5:c": {
            "label": "End the visit without telling anyone on the team.",
            "explanation": "Ending the visit without telling the team leaves them without this information. Alert them."
          },
          "option:rtg-2026:m16:aula-04:i5:d": {
            "label": "Reassure her that there's no problem and go ahead with the exam.",
            "explanation": "Assuring her that there's no problem would be deciding on your own. Stop and notify the team."
          }
        }
      },
      "step:rtg-2026:m16:aula-04:fecho": {
        "kind": "presentation",
        "title": "Ask, document, and pause",
        "body": "You can screen for possible pregnancy by asking, documenting the patient's own words, pausing before exposure, and telling the team. The team decides whether to cancel, change, or proceed with the exam.",
        "dialogue": {
          "lines": [
            {
              "text": "Pausing is part of caring for a patient who may be pregnant."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m16:aula-05": {
      "step:rtg-2026:m16:aula-05:abertura": {
        "kind": "presentation",
        "title": "Isolation and Precautions",
        "body": "Today you'll learn to choose protective equipment for the indicated precautions and set up the room accordingly.",
        "dialogue": {
          "setting": "Radiology department hallway",
          "lines": [
            {
              "text": "A patient arrived with a precautions sign at the door. Their care team specified which precautions to use."
            },
            {
              "text": "So does everybody wear a regular mask? Or a gown?"
            },
            {
              "text": "Who determines which precautions to use, and how do you find out?"
            },
            {
              "text": "Who orders the precautions, and what changes from one type to another?"
            }
          ]
        }
      },
      "step:rtg-2026:m16:aula-05:conceito": {
        "kind": "presentation",
        "title": "Match the protective equipment to the precautions",
        "body": "Standard Precautions apply to every patient. Use hand hygiene and protective equipment appropriate to the contact. The team determines any additional Transmission-Based Precautions. CDC guidance calls for a gown and gloves on entry under Contact Precautions, discarded before you leave. For Droplet Precautions, wear a mask, typically on entry. The patient wears a mask outside the room if tolerated. For Airborne Precautions, put on an N95 or higher-level respirator before entering. The patient stays in an isolation room or a room with the door closed. Confirm the precautions, prepare the room, and ask for help if supplies are missing. The team determines any changes.",
        "keyPoints": [
          "Contact: Put on a gown and gloves on entry and discard them before leaving.",
          "Droplet: Wear a mask on entry. Airborne: Put on an N95 or higher-level respirator before entering.",
          "The team specifies the precautions. Confirm what they indicated and ask for help if needed."
        ]
      },
      "interaction:rtg-2026:m16:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the exam preparation unit, a field in the protocol was blank. What did you do?",
        "help": "The field is blank. Do you fill it in, ignore it, or report it?",
        "feedback": {
          "correct": "Right. Describe it and ask for verification so the team can decide.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the exam preparation unit, a field in the protocol was blank. What did you do?",
        "options": {
          "option:rtg-2026:m16:aula-05:i1:a": {
            "label": "Fill in what you usually do.",
            "explanation": "Usual practice doesn't replace the protocol. Review M09."
          },
          "option:rtg-2026:m16:aula-05:i1:b": {
            "label": "Describe what you found and ask the team to check.",
            "explanation": "Right. Describe it and ask for verification so the team can decide."
          },
          "option:rtg-2026:m16:aula-05:i1:c": {
            "label": "Skip the field so you don't hold up the shift.",
            "explanation": "Skipping the field ignores the missing information. Describe it and ask the team to check."
          },
          "option:rtg-2026:m16:aula-05:i1:d": {
            "label": "Suspend the exam on your own.",
            "explanation": "Suspending the exam means deciding on your own. Review how to ask for verification."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Match each measure to the type of precautions that calls for it.",
        "help": "Touch, droplets, or air: which protective measure fits?",
        "feedback": {
          "correct": "You matched each protective measure to the corresponding precautions.",
          "incorrect": "Think about how it spreads: by touch, by droplets, or through the air. Each route calls for different protective measures."
        },
        "prompt": "Match each measure to the type of precautions that calls for it.",
        "categories": {
          "group:rtg-2026:m16:aula-05:i2:a": "Contact",
          "group:rtg-2026:m16:aula-05:i2:b": "Droplet",
          "group:rtg-2026:m16:aula-05:i2:c": "Airborne"
        },
        "items": {
          "item:rtg-2026:m16:aula-05:i2:3": "Put on a mask on entering the room.",
          "item:rtg-2026:m16:aula-05:i2:1": "Put on a gown and gloves on entering the room.",
          "item:rtg-2026:m16:aula-05:i2:5": "Put on an N95 or higher-level respirator before entering.",
          "item:rtg-2026:m16:aula-05:i2:4": "Have the patient wear a mask outside the room if tolerated.",
          "item:rtg-2026:m16:aula-05:i2:6": "Use an isolation room and keep the door closed.",
          "item:rtg-2026:m16:aula-05:i2:2": "Discard gloves and gown before leaving."
        }
      },
      "interaction:rtg-2026:m16:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the sentence using the word bank.",
        "help": "When do you put on and remove protective equipment for Contact Precautions?",
        "feedback": {
          "correct": "Right. Put on a gown and gloves on entry and remove them before leaving.",
          "incorrect": "For Contact Precautions, put on the protective equipment on entry and remove it before leaving the room."
        },
        "prompt": "Complete the sentence using the word bank.",
        "segments": [
          "With Contact Precautions, put on a gown and ",
          " on entry, then remove them before ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m16:aula-05:i3:3": "goggles",
          "token:rtg-2026:m16:aula-05:i3:4": "entering",
          "token:rtg-2026:m16:aula-05:i3:2": "leaving",
          "token:rtg-2026:m16:aula-05:i3:5": "cap",
          "token:rtg-2026:m16:aula-05:i3:1": "gloves"
        }
      },
      "interaction:rtg-2026:m16:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What should you do next?",
        "help": "The sign says Droplet Precautions. What protective equipment does that require?",
        "feedback": {
          "correct": "Right. Use the protective equipment specified. If the mask is missing, ask for one before entering.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What should you do next?",
        "context": "Ms. Marta is scheduled for a bedside x-ray. The sign on the door says Droplet Precautions, but only gloves and a gown are on hand. Duda says gloves are enough if you're in a hurry.",
        "options": {
          "option:rtg-2026:m16:aula-05:i4:a": {
            "label": "Enter with gloves alone because there's very little time.",
            "explanation": "Gloves alone don't meet Droplet Precautions. Review the concept."
          },
          "option:rtg-2026:m16:aula-05:i4:b": {
            "label": "Replace the sign with the precautions that seem right to you.",
            "explanation": "Changing the sign means deciding on your own. The care team specifies the precautions."
          },
          "option:rtg-2026:m16:aula-05:i4:c": {
            "label": "Cancel the exam without telling anyone in the department.",
            "explanation": "Canceling without telling the team doesn't solve the missing supply. Report it and ask for what you need."
          },
          "option:rtg-2026:m16:aula-05:i4:d": {
            "label": "Check the sign and ask for a mask before entering.",
            "explanation": "Right. Use the protective equipment specified. If the mask is missing, ask for one before entering."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A patient under Airborne Precautions needs a bedside x-ray. How do you prepare before entering?",
        "help": "What protection do you put on before entering under Airborne Precautions?",
        "feedback": {
          "correct": "Right. Put on the respirator before entering and keep the door closed.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A patient under Airborne Precautions needs a bedside x-ray. How do you prepare before entering?",
        "options": {
          "option:rtg-2026:m16:aula-05:i5:a": {
            "label": "Put on an N95 or higher-level respirator and keep the door closed.",
            "explanation": "Right. Put on the respirator before entering and keep the door closed."
          },
          "option:rtg-2026:m16:aula-05:i5:b": {
            "label": "Wear a regular mask and leave the door open to ventilate the room.",
            "explanation": "A regular mask and open door don't meet Airborne Precautions. Review the concept."
          },
          "option:rtg-2026:m16:aula-05:i5:c": {
            "label": "Wear only a gown and gloves, as for Contact Precautions.",
            "explanation": "A gown and gloves are the specified protection for Contact Precautions. Review what Airborne Precautions require."
          },
          "option:rtg-2026:m16:aula-05:i5:d": {
            "label": "Skip preparation because the exam will be quick and simple.",
            "explanation": "Even a quick exam requires protective equipment. Review the concept."
          }
        }
      },
      "step:rtg-2026:m16:aula-05:fecho": {
        "kind": "presentation",
        "title": "Choose the protection and prepare the room",
        "body": "You can confirm the precautions, select the protective equipment they require, and prepare the room. The type of precautions is up to the care team. Ask for help if something is missing.",
        "dialogue": {
          "lines": [
            {
              "text": "The sign on the door is the team's instruction. My job is to follow it."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m16:aula-06": {
      "step:rtg-2026:m16:aula-06:abertura": {
        "kind": "presentation",
        "title": "When an Image Differs From the Standard",
        "body": "Today you'll learn to follow the protocol and involve the team when an image differs from the standard.",
        "dialogue": {
          "setting": "Radiography room",
          "lines": [
            {
              "text": "This image looks different from the standard. The patient has a cast on their wrist."
            },
            {
              "text": "Should I increase the exposure until it looks like the one in the textbook?"
            },
            {
              "text": "Duda, what determines the adjustment: the textbook, your guess, or the protocol?"
            },
            {
              "text": "Before you adjust the equipment, what does the difference in the image tell you?"
            }
          ]
        }
      },
      "step:rtg-2026:m16:aula-06:conceito": {
        "kind": "presentation",
        "title": "When the image looks different",
        "body": "Images don't always look like the examples you study. The area may be in a cast, the patient may be unable to assume the ideal position, and anatomy varies. Check the facility's protocol, use only the adjustments it allows, and describe what you observed to the team. Leave casts and splints in place unless the team decides otherwise. Repeating an image adds another exposure, so consult the team before repeating it. If the protocol doesn't address the problem, stop and call the team. A difference in appearance doesn't establish a diagnosis. The radiologist interprets the image.",
        "keyPoints": [
          "If the image differs from the standard, check the protocol and leave the cast or splint in place.",
          "Follow the technique in the protocol and consult the team before repeating an image.",
          "If the problem persists, describe what you see and call the team."
        ]
      },
      "interaction:rtg-2026:m16:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the chest imaging unit, you noticed a technical problem, such as insufficient inspiration. What did you do?",
        "help": "Is recognizing a technical problem the same as interpreting the image?",
        "feedback": {
          "correct": "Right. Describe the technical problem and take it to your supervisor without interpreting the image.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the chest imaging unit, you noticed a technical problem, such as insufficient inspiration. What did you do?",
        "options": {
          "option:rtg-2026:m16:aula-06:i1:a": {
            "label": "Tell the patient what the image shows.",
            "explanation": "Saying what the image shows amounts to interpreting it. In M08 you learned to describe the issue and tell your supervisor."
          },
          "option:rtg-2026:m16:aula-06:i1:b": {
            "label": "Repeat the image immediately without telling anyone.",
            "explanation": "That adds an exposure without consulting the team. Review what M08 asked you to do."
          },
          "option:rtg-2026:m16:aula-06:i1:c": {
            "label": "Describe what I observed and tell my supervisor.",
            "explanation": "Right. Describe the technical problem and take it to your supervisor without interpreting the image."
          },
          "option:rtg-2026:m16:aula-06:i1:d": {
            "label": "Leave it as it is and let the radiology report address it.",
            "explanation": "That hides the technical problem. Describe it and tell your supervisor."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each situation to the response the protocol calls for.",
        "help": "What falls to you, what does the protocol cover, and what goes to the team?",
        "feedback": {
          "correct": "You matched each situation to its response: check the protocol, consult the team, call for help, and refer interpretation to the radiologist.",
          "incorrect": "Review the matches. Check the protocol first, consult the team before repeating, and call them if the problem persists. The radiologist interprets the image."
        },
        "prompt": "Match each situation to the response the protocol calls for.",
        "pairs": {
          "pair:rtg-2026:m16:aula-06:i2:1": {
            "left": "The image of a wrist in a cast shows little detail.",
            "right": "Check the protocol and describe what you saw to the team."
          },
          "pair:rtg-2026:m16:aula-06:i2:2": {
            "left": "You're thinking about repeating the image based on a guess.",
            "right": "Consult the team before making another exposure."
          },
          "pair:rtg-2026:m16:aula-06:i2:3": {
            "left": "The protocol doesn't address the issue with the image.",
            "right": "Stop and call the team."
          },
          "pair:rtg-2026:m16:aula-06:i2:4": {
            "left": "The patient asks what the image shows.",
            "right": "Explain that the radiologist interprets the images."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Decide whether each statement about an image that differs from the standard is true or false.",
        "help": "What determines technique, and who interprets the image?",
        "feedback": {
          "correct": "You distinguished adjusting under the protocol from interpreting an image or improvising.",
          "incorrect": "Review the concept. Follow the protocol for technique, consult the team before repeating, and leave interpretation to the radiologist."
        },
        "prompt": "Decide whether each statement about an image that differs from the standard is true or false.",
        "statements": {
          "statement:rtg-2026:m16:aula-06:i3:1": {
            "text": "It's fine to increase the exposure on your own until the image looks like the textbook example.",
            "explanation": "False. Follow the protocol for technique and consult the team before repeating the image or increasing the exposure."
          },
          "statement:rtg-2026:m16:aula-06:i3:2": {
            "text": "The team decides whether to remove a cast to get a standard image.",
            "explanation": "True. Leave casts and splints in place unless the team directs otherwise. Follow the protocol for technique adjustments."
          },
          "statement:rtg-2026:m16:aula-06:i3:3": {
            "text": "Your role includes interpreting or diagnosing what a different-looking image shows.",
            "explanation": "False. The radiologist interprets the image. You describe what you observed."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What's the safest response?",
        "help": "Which decisions should you leave to the team?",
        "feedback": {
          "correct": "Right. Leave the cast in place, consult the team before repeating, and leave interpretation to the radiologist.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What's the safest response?",
        "context": "Mr. Jorge has pain and his forearm is in a cast. The first forearm image shows little detail. Duda suggests removing the cast and repeating the image. Mr. Jorge asks to see the image and find out whether the forearm is broken.",
        "options": {
          "option:rtg-2026:m16:aula-06:i4:a": {
            "label": "Cut off the cast and repeat the image so it matches the standard.",
            "explanation": "Removing the cast is the team's decision. Review the concept."
          },
          "option:rtg-2026:m16:aula-06:i4:b": {
            "label": "Show him the image and calmly explain what you think it shows.",
            "explanation": "Saying what it appears to show amounts to interpreting it. That's the radiologist's role."
          },
          "option:rtg-2026:m16:aula-06:i4:c": {
            "label": "Repeat the image at a higher exposure without telling anyone.",
            "explanation": "That makes another exposure based on a guess. Call the team."
          },
          "option:rtg-2026:m16:aula-06:i4:d": {
            "label": "Leave the cast in place, describe the issue, and call the team.",
            "explanation": "Right. Leave the cast in place, consult the team before repeating, and leave interpretation to the radiologist."
          }
        }
      },
      "interaction:rtg-2026:m16:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: Select all appropriate actions when an image differs from the standard.",
        "help": "Which steps can you take without deciding on your own?",
        "feedback": {
          "correct": "You chose to check the protocol, describe the issue, and call the team. You ruled out guessing, interpreting, and discarding the image.",
          "incorrect": "Review the concept. Check the protocol first, describe the issue, and call the team if it persists. Avoid guessing, interpreting, or discarding the image on your own."
        },
        "prompt": "Select all appropriate actions when an image differs from the standard.",
        "options": {
          "option:rtg-2026:m16:aula-06:i5:a": {
            "label": "Repeat the image with different settings based on a guess.",
            "explanation": "Repeating based on a guess adds an exposure without consulting the team. Check the protocol."
          },
          "option:rtg-2026:m16:aula-06:i5:b": {
            "label": "Check the facility's protocol.",
            "explanation": "Right. The protocol specifies which adjustments are allowed."
          },
          "option:rtg-2026:m16:aula-06:i5:c": {
            "label": "Describe what you observed to the team.",
            "explanation": "Right. Your description helps the team decide what to do."
          },
          "option:rtg-2026:m16:aula-06:i5:d": {
            "label": "Tell the patient what the image's appearance means.",
            "explanation": "Interpreting images is the radiologist's role."
          },
          "option:rtg-2026:m16:aula-06:i5:e": {
            "label": "Call the team if the protocol doesn't address the issue.",
            "explanation": "Right. If the problem persists, the team decides what to do."
          },
          "option:rtg-2026:m16:aula-06:i5:f": {
            "label": "Discard the image without documenting it.",
            "explanation": "Discarding the image without documenting it leaves no record. Describe the issue to the team."
          }
        }
      },
      "step:rtg-2026:m16:aula-06:fecho": {
        "kind": "presentation",
        "title": "Follow the protocol and involve the team",
        "body": "If an image differs from the standard, check the protocol, describe what you observed, and call the team if the adjustment doesn't address the problem. Leave the cast in place, follow the specified technique, and leave interpretation to the radiologist.",
        "dialogue": {
          "lines": [
            {
              "text": "When an image looks different, check the protocol before making adjustments."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m16:aula-01:c1": {
      "prompt": "An exam order lists \"shoulder pain after a fall.\" How do you use that information?",
      "options": {
        "option:rtg-2026:m16:aula-01:c1:a": "Tell the patient what likely caused the pain.",
        "option:rtg-2026:m16:aula-01:c1:b": "Use it to prepare the room without guessing at the cause.",
        "option:rtg-2026:m16:aula-01:c1:c": "Substitute the exam you think would be more appropriate.",
        "option:rtg-2026:m16:aula-01:c1:d": "Ignore the symptom and check only the name of the exam."
      },
      "feedback": {
        "correct": "Right. The symptom guides how you prepare and care for the patient.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m16:aula-01:c2": {
      "prompt": "The patient asks for the result right after you take the image. How should you respond?",
      "options": {
        "option:rtg-2026:m16:aula-01:c2:a": "Say what the image appears to show to reassure the patient.",
        "option:rtg-2026:m16:aula-01:c2:b": "Tell the patient your best guess about the diagnosis but qualify it.",
        "option:rtg-2026:m16:aula-01:c2:c": "Tell the patient to return another day without explaining why.",
        "option:rtg-2026:m16:aula-01:c2:d": "Say the radiologist reads the images and their doctor explains the results."
      },
      "feedback": {
        "correct": "Right. You explain who reads the images and who will discuss the results with the patient.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m16:aula-02:c1": {
      "prompt": "A patient with severe shoulder pain can't lift their arm. What should guide your response?",
      "options": {
        "option:rtg-2026:m16:aula-02:c1:a": "Avoid forcing it, adjust the equipment, and tell the team.",
        "option:rtg-2026:m16:aula-02:c1:b": "Save time by asking the patient to lift their arm as high as they can tolerate.",
        "option:rtg-2026:m16:aula-02:c1:c": "Support and lift their arm from underneath, just this once.",
        "option:rtg-2026:m16:aula-02:c1:d": "Wait for the pain to ease and ask for the same movement again."
      },
      "feedback": {
        "correct": "Right. You protect the limb and communicate with the team.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m16:aula-02:c2": {
      "prompt": "What's the safest thing to do before touching a patient in pain?",
      "options": {
        "option:rtg-2026:m16:aula-02:c2:a": "Touch the patient first to feel for the source of the pain.",
        "option:rtg-2026:m16:aula-02:c2:b": "Ask them to stay quiet so you can focus on positioning.",
        "option:rtg-2026:m16:aula-02:c2:c": "Explain what you'll do and tell them before touching them.",
        "option:rtg-2026:m16:aula-02:c2:d": "Start with the area that hurts least, without giving notice."
      },
      "feedback": {
        "correct": "Right. Explain what you'll do and give notice before touching.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m16:aula-03:c1": {
      "prompt": "A patient arrives for an x-ray and can't tolerate lying down. What do you do first?",
      "options": {
        "option:rtg-2026:m16:aula-03:c1:a": "Lower the patient very slowly to help them get used to it.",
        "option:rtg-2026:m16:aula-03:c1:b": "Choose the position that looks most like the one in the textbook.",
        "option:rtg-2026:m16:aula-03:c1:c": "Ask which position makes breathing easiest and check the protocol.",
        "option:rtg-2026:m16:aula-03:c1:d": "Wait for the patient to feel better before telling the team."
      },
      "feedback": {
        "correct": "Right. Listen to the patient and check the protocol.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m16:aula-03:c2": {
      "prompt": "During positioning, the patient says it's getting harder to breathe. What should you do?",
      "options": {
        "option:rtg-2026:m16:aula-03:c2:a": "Stop, stay with the patient, and call the team.",
        "option:rtg-2026:m16:aula-03:c2:b": "Finish the image in the next few seconds and tell the team afterward.",
        "option:rtg-2026:m16:aula-03:c2:c": "Ask for a deep breath and continue positioning.",
        "option:rtg-2026:m16:aula-03:c2:d": "Make a note and tell the team at the end of the shift."
      },
      "feedback": {
        "correct": "Right. Stop, stay with the patient, and get help.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m16:aula-04:c1": {
      "prompt": "Who decides how to proceed when a patient reports a possible pregnancy?",
      "options": {
        "option:rtg-2026:m16:aula-04:c1:a": "The imaging professional in the room, acting alone",
        "option:rtg-2026:m16:aula-04:c1:b": "The patient, by signing the facility's form",
        "option:rtg-2026:m16:aula-04:c1:c": "The colleague who cared for the patient at the last visit",
        "option:rtg-2026:m16:aula-04:c1:d": "The team responsible for the exam and its justification"
      },
      "feedback": {
        "correct": "Right. The team makes the decision.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m16:aula-04:c2": {
      "prompt": "Why do you pause before making any exposure?",
      "options": {
        "option:rtg-2026:m16:aula-04:c2:a": "The pause is part of getting the imaging room ready.",
        "option:rtg-2026:m16:aula-04:c2:b": "The team needs to assess before using radiation.",
        "option:rtg-2026:m16:aula-04:c2:c": "The patient needs to calm down before imaging.",
        "option:rtg-2026:m16:aula-04:c2:d": "The imaging professional must calculate the risk to the fetus."
      },
      "feedback": {
        "correct": "Right. Assess before exposure.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m16:aula-05:c1": {
      "prompt": "Who specifies which precautions a patient needs?",
      "options": {
        "option:rtg-2026:m16:aula-05:c1:a": "The diagnostic imaging professional, based on the patient's appearance",
        "option:rtg-2026:m16:aula-05:c1:b": "The care team specifies them and you confirm them.",
        "option:rtg-2026:m16:aula-05:c1:c": "The patient, by choosing the room",
        "option:rtg-2026:m16:aula-05:c1:d": "The environmental services team while preparing the room"
      },
      "feedback": {
        "correct": "Right. The care team specifies the precautions, and you confirm them.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m16:aula-05:c2": {
      "prompt": "Under Droplet Precautions, what should the patient wear outside the room if tolerated?",
      "options": {
        "option:rtg-2026:m16:aula-05:c2:a": "A gown and gloves",
        "option:rtg-2026:m16:aula-05:c2:b": "An N95 respirator",
        "option:rtg-2026:m16:aula-05:c2:c": "A mask",
        "option:rtg-2026:m16:aula-05:c2:d": "A thyroid shield"
      },
      "feedback": {
        "correct": "Right. A mask, if tolerated.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m16:aula-06:c1": {
      "prompt": "An image differs from the standard, and the protocol doesn't address the issue. What do you do?",
      "options": {
        "option:rtg-2026:m16:aula-06:c1:a": "Stop and call the team.",
        "option:rtg-2026:m16:aula-06:c1:b": "Repeat with different settings until the image looks right.",
        "option:rtg-2026:m16:aula-06:c1:c": "Send the image as it is without raising the issue.",
        "option:rtg-2026:m16:aula-06:c1:d": "Ask the patient to leave."
      },
      "feedback": {
        "correct": "Right. The team decides when the protocol doesn't address the issue.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m16:aula-06:c2": {
      "prompt": "Who interprets the differences you see on the image?",
      "options": {
        "option:rtg-2026:m16:aula-06:c2:a": "The diagnostic imaging professional who acquired the image",
        "option:rtg-2026:m16:aula-06:c2:b": "The patient who had the exam",
        "option:rtg-2026:m16:aula-06:c2:c": "The colleague who saw the image first",
        "option:rtg-2026:m16:aula-06:c2:d": "The radiologist"
      },
      "feedback": {
        "correct": "Right. The radiologist interprets the image.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m16:aula-01": {
      "hook": "Complete the sentence. The order describes the symptoms, and the person who interprets the images is the ...",
      "guided": {
        "prompt": "Who interprets the images and sends the radiology report to the patient's doctor?",
        "options": {
          "option:rtg-2026:m16:aula-01:rg:a": "The diagnostic imaging professional, at the time of the exposure",
          "option:rtg-2026:m16:aula-01:rg:b": "The radiologist",
          "option:rtg-2026:m16:aula-01:rg:c": "The patient, by looking at the screen",
          "option:rtg-2026:m16:aula-01:rg:d": "The colleague who positioned the patient"
        },
        "feedback": {
          "correct": "Right. The radiologist reads the images, and the report goes to the patient's doctor.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A CT order lists \"abdominal pain for two days.\" The patient asks you to tell them what's wrong. How do you respond?",
        "options": {
          "option:rtg-2026:m16:aula-01:rt:a": "Tell the patient it's probably something minor.",
          "option:rtg-2026:m16:aula-01:rt:b": "Acknowledge their concern and refer them to their doctor.",
          "option:rtg-2026:m16:aula-01:rt:c": "Suggest substituting a different exam for the CT.",
          "option:rtg-2026:m16:aula-01:rt:d": "Say you can't tell the patient anything and turn away."
        },
        "feedback": {
          "correct": "Right. Acknowledge their concern and refer the conversation to the clinician responsible.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m16:aula-02": {
      "hook": "Complete the sentence. When the patient has severe pain, I adjust the equipment and leave the ... in place.",
      "guided": {
        "prompt": "What do you adjust first when a limb hurts?",
        "options": {
          "option:rtg-2026:m16:aula-02:rg:a": "The limb, until it fits the standard position",
          "option:rtg-2026:m16:aula-02:rg:b": "The level of pain, by asking the patient to ignore it",
          "option:rtg-2026:m16:aula-02:rg:c": "The tube, detector, and stretcher, without moving the limb",
          "option:rtg-2026:m16:aula-02:rg:d": "The protocol, by ignoring the facility's standard position"
        },
        "feedback": {
          "correct": "Right. Move the equipment and leave the limb in place.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "An older adult with back pain can't sit up for an x-ray. What do you do?",
        "options": {
          "option:rtg-2026:m16:aula-02:rt:a": "Leave the patient in place and call the team for help.",
          "option:rtg-2026:m16:aula-02:rt:b": "Help them sit up with pillows supporting their back.",
          "option:rtg-2026:m16:aula-02:rt:c": "Ask them to turn their upper body just enough for the image.",
          "option:rtg-2026:m16:aula-02:rt:d": "Save time by proceeding with the patient in a chair."
        },
        "feedback": {
          "correct": "Right. Avoid moving the patient through pain and involve the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m16:aula-03": {
      "hook": "Complete the sentence. The standard position isn't possible, so I agree on a position the protocol ...",
      "guided": {
        "prompt": "The patient can't tolerate lying down. What action fits the protocol?",
        "options": {
          "option:rtg-2026:m16:aula-03:rg:a": "Have the patient lie down anyway to keep the exam safe.",
          "option:rtg-2026:m16:aula-03:rg:b": "Cancel the exam and send the patient home without discussion.",
          "option:rtg-2026:m16:aula-03:rg:c": "Invent a new position without consulting anyone.",
          "option:rtg-2026:m16:aula-03:rg:d": "Use the alternative in the protocol and document it."
        },
        "feedback": {
          "correct": "Right. Use the permitted alternative and document it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "On the inpatient unit, a patient with shortness of breath is sitting up in bed for a bedside x-ray and asks to lie down. What do you do?",
        "options": {
          "option:rtg-2026:m16:aula-03:rt:a": "Check with the team before changing the position.",
          "option:rtg-2026:m16:aula-03:rt:b": "Have the patient lie down and continue because they asked.",
          "option:rtg-2026:m16:aula-03:rt:c": "Keep the patient seated without explaining why.",
          "option:rtg-2026:m16:aula-03:rt:d": "Wait for the patient to calm down and leave everything as it is."
        },
        "feedback": {
          "correct": "Right. Coordinate any change in position with the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m16:aula-04": {
      "hook": "Complete the sentence. If pregnancy is possible, I pause, notify the team, and leave the decision to ...",
      "guided": {
        "prompt": "The patient says she might be pregnant. What's the first safe step?",
        "options": {
          "option:rtg-2026:m16:aula-04:rg:a": "Speed up the exam and take fewer images.",
          "option:rtg-2026:m16:aula-04:rg:b": "Choose a different exam that uses no radiation.",
          "option:rtg-2026:m16:aula-04:rg:c": "Ask the person with the patient if it's okay to go ahead.",
          "option:rtg-2026:m16:aula-04:rg:d": "Pause before making an exposure and tell the team."
        },
        "feedback": {
          "correct": "Right. Pause before exposure and tell the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "During a routine exam, the answer to the pregnancy question on the form is blank. What do you do?",
        "options": {
          "option:rtg-2026:m16:aula-04:rt:a": "Fill in \"no\" as the facility's default answer.",
          "option:rtg-2026:m16:aula-04:rt:b": "Ask, document the response, and tell the team if there's any uncertainty.",
          "option:rtg-2026:m16:aula-04:rt:c": "Proceed without asking because nobody flagged anything.",
          "option:rtg-2026:m16:aula-04:rt:d": "Return the form without saying anything to the patient at reception."
        },
        "feedback": {
          "correct": "Right. Ask, document, and notify the team if the patient is unsure.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m16:aula-05": {
      "hook": "Complete the sentence. I check what's indicated, and the team chooses the type of ...",
      "guided": {
        "prompt": "You see a precautions sign on the door. What do you do first?",
        "options": {
          "option:rtg-2026:m16:aula-05:rg:a": "Enter quickly and put on protective equipment later.",
          "option:rtg-2026:m16:aula-05:rg:b": "Choose whatever protective equipment looks safest to you.",
          "option:rtg-2026:m16:aula-05:rg:c": "Check the precautions and gather the required equipment.",
          "option:rtg-2026:m16:aula-05:rg:d": "Ask the patient to explain the precautions."
        },
        "feedback": {
          "correct": "Right. Check the type of precautions and gather what you need.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "There is no N95 available in the department and the patient is on Airborne Precautions. What do you do?",
        "options": {
          "option:rtg-2026:m16:aula-05:rt:a": "Go in with a regular mask just this once.",
          "option:rtg-2026:m16:aula-05:rt:b": "Enter without protective equipment because you'll be quick.",
          "option:rtg-2026:m16:aula-05:rt:c": "Stay outside and ask the team for the respirator.",
          "option:rtg-2026:m16:aula-05:rt:d": "Take the image from outside with the door open."
        },
        "feedback": {
          "correct": "Right. Stay outside until you have the item and tell the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m16:aula-06": {
      "hook": "Complete the sentence. When an image differs from the standard, I check the ... and describe what I saw to the team.",
      "guided": {
        "prompt": "An image came out differently from the standard. What comes before any adjustment?",
        "options": {
          "option:rtg-2026:m16:aula-06:rg:a": "Repeat the image at a higher exposure.",
          "option:rtg-2026:m16:aula-06:rg:b": "Check the facility's protocol.",
          "option:rtg-2026:m16:aula-06:rg:c": "Ask the patient for their opinion.",
          "option:rtg-2026:m16:aula-06:rg:d": "Delete the image and take another one."
        },
        "feedback": {
          "correct": "Right. Check the protocol before adjusting.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "At the bedside, the patient couldn't assume the ideal position and the image differs from the standard. What do you do?",
        "options": {
          "option:rtg-2026:m16:aula-06:rt:a": "Increase the exposure and repeat without telling anyone.",
          "option:rtg-2026:m16:aula-06:rt:b": "Follow the protocol and consult the team.",
          "option:rtg-2026:m16:aula-06:rt:c": "Cancel the exam on your own.",
          "option:rtg-2026:m16:aula-06:rt:d": "Force the patient into position if necessary."
        },
        "feedback": {
          "correct": "Right. Follow the protocol and involve the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
