// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M27_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m27",
  "unitId": "unit:rtg-2026:m27",
  "contentVersion": "rtg-2026-m27-v1",
  "locale": "en-US",
  "materialSha256": "7b7f3e5ee592adcbbdcb6e4edf6caafcca95c9026f3042fc3b6f5822ad16c286",
  "presentation": {
    "title": "Pediatric, Older Adult, and Pregnant Patients",
    "description": "How the room adapts for three groups: children (clear talk, gentle support, tight collimation), older adults (careful speech, skin, and floor safety), and pregnant patients whose exam the team approved.",
    "unitTitle": "Pediatric, Older Adult, and Pregnant Patients",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Pediatric, Older Adult, and Pregnant Patients."
    }
  },
  "activities": {
    "activity:rtg-2026:m27:aula-01": {
      "step:rtg-2026:m27:aula-01:abertura": {
        "kind": "presentation",
        "title": "Talking with Children and Companions",
        "body": "Today you will learn to match your explanation to a child's age and align with the team on the parent or guardian's role.",
        "dialogue": {
          "setting": "Simulated radiography room",
          "lines": [
            {
              "text": "My son Teo is four and arrived crying. He doesn't understand why he has to lie down by himself.",
              "name": "Mr. Jorge"
            },
            {
              "text": "With a child, the exam starts with conversation. The equipment comes second."
            },
            {
              "text": "What do I even say to a four-year-old? And where should his dad stand?"
            },
            {
              "text": "Two questions: how to talk at each age, and who stays in the room with the child."
            }
          ]
        }
      },
      "step:rtg-2026:m27:aula-01:conceito": {
        "kind": "presentation",
        "title": "Every age needs its own conversation",
        "body": "How you speak changes with age. With an infant, talk mainly to the parent or guardian and explain each step. Toddlers understand simple, concrete sentences; avoid yes-or-no questions that invite refusal. With preschoolers, turning the exam into a game helps, as long as your explanation stays honest. Adolescents hear the explanation directly and decide whether they want a parent or guardian nearby. The facility and the team decide who stays in the room during exposure: that person wears protection and stays out of the beam.",
        "keyPoints": [
          "Age guides your words: speak to the parent or guardian for an infant, and directly to an adolescent.",
          "Toddlers: use simple, concrete sentences without yes-or-no questions.",
          "Who stays in the room: the team decides, with protection and out of the beam."
        ]
      },
      "interaction:rtg-2026:m27:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the lesson on pain, what did you do before touching the patient?",
        "help": "Think about what reassures someone who feels pain when touched.",
        "feedback": {
          "correct": "Yes: explaining each step and letting the patient know before touching works for pain and for pediatric patients too.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the lesson on pain, what did you do before touching the patient?",
        "options": {
          "option:rtg-2026:m27:aula-01:i1:a": {
            "label": "Touch them right away to finish faster",
            "explanation": "Touching without warning startles the patient and can worsen pain; the lesson on pain called for a heads-up first."
          },
          "option:rtg-2026:m27:aula-01:i1:b": {
            "label": "Explain each step and warn before touching",
            "explanation": "Yes: explaining each step and letting the patient know before touching works for pain and for pediatric patients too."
          },
          "option:rtg-2026:m27:aula-01:i1:c": {
            "label": "Wait for the patient to ask what comes next",
            "explanation": "Waiting for a question leaves the patient guessing; the person guiding the exam explains beforehand."
          },
          "option:rtg-2026:m27:aula-01:i1:d": {
            "label": "Explain only after you finish positioning",
            "explanation": "Explaining afterward puts the surprise right in the middle of positioning; the explanation comes first."
          }
        }
      },
      "interaction:rtg-2026:m27:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each age group to the communication approach taught in this lesson.",
        "help": "Ask who understands the explanation at each age.",
        "feedback": {
          "correct": "Each age calls for its own approach: from infants, who rely on their parent or guardian, to adolescents, who hear the explanation directly.",
          "incorrect": "Reread the concept: infants rely on the parent or guardian, adolescents hear the explanation directly, and toddlers need simple sentences."
        },
        "prompt": "Match each age group to the communication approach taught in this lesson.",
        "pairs": {
          "pair:rtg-2026:m27:aula-01:i2:1": {
            "left": "Infant",
            "right": "Talk mainly to the parent or guardian, explaining each step"
          },
          "pair:rtg-2026:m27:aula-01:i2:2": {
            "left": "Toddler",
            "right": "Use simple, concrete sentences without yes-or-no questions"
          },
          "pair:rtg-2026:m27:aula-01:i2:3": {
            "left": "Preschooler",
            "right": "Turn the exam into a game with an honest explanation"
          },
          "pair:rtg-2026:m27:aula-01:i2:4": {
            "left": "Adolescent",
            "right": "Explain directly to them and ask if they want a parent or guardian nearby"
          }
        }
      },
      "interaction:rtg-2026:m27:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: Before exposure, one person in this scene means you need to alert the team. Tap them.",
        "help": "Compare what each person in the scene is wearing and where they are standing.",
        "feedback": {
          "correct": "Yes: anyone staying in the room during exposure wears the protection defined by the facility and stays out of the beam; without protection, alert the team before exposure.",
          "incorrect": "That area does not require an alert. Compare what each person is wearing and who is within reach of scatter radiation without protection."
        },
        "prompt": "Before exposure, one person in this scene means you need to alert the team. Tap them.",
        "regions": {
          "region:rtg-2026:m27:aula-01:i3:1": "Companion at the head of the table",
          "region:rtg-2026:m27:aula-01:i3:2": "Strap across the legs",
          "region:rtg-2026:m27:aula-01:i3:3": "Person near the foot of the table",
          "region:rtg-2026:m27:aula-01:i3:4": "Light field"
        }
      },
      "interaction:rtg-2026:m27:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Mr. Jorge is the father of four-year-old Teo and feels anxious. Help clarify his role without promising what belongs to the team.",
        "help": "What can you explain directly, and what depends on the team?",
        "feedback": {
          "correct": "You aligned the father's role with the team and guided him to speak with his son in simple, honest sentences.",
          "incorrect": "Reread the concept: the role of anyone staying in the room is confirmed with the team, and the child hears simple, honest explanations."
        },
        "prompt": "Mr. Jorge is the father of four-year-old Teo and feels anxious. Help clarify his role without promising what belongs to the team.",
        "name": "Mr. Jorge",
        "turns": {
          "turn:rtg-2026:m27:aula-01:i4:1": {
            "line": "Teo won't lie down. Should I stay with him or step out? I'll do whatever you need.",
            "options": {
              "option:rtg-2026:m27:aula-01:i4:1a": {
                "label": "Stay with him; a parent is always allowed inside the imaging room.",
                "reply": "Okay, then I'll stay beside him the whole time."
              },
              "option:rtg-2026:m27:aula-01:i4:1b": {
                "label": "The team confirms if you stay and what protection you wear.",
                "reply": "Okay, I'll wait for the team to let me know."
              },
              "option:rtg-2026:m27:aula-01:i4:1c": {
                "label": "Better step out; children calm down faster alone without parents.",
                "reply": "He's going to be so scared without me there."
              }
            }
          },
          "turn:rtg-2026:m27:aula-01:i4:2": {
            "line": "What should I tell him? He keeps asking if it's going to hurt.",
            "options": {
              "option:rtg-2026:m27:aula-01:i4:2a": {
                "label": "Tell him he won't feel a thing so he calms down as fast as possible.",
                "reply": "So I just say that and leave it there?"
              },
              "option:rtg-2026:m27:aula-01:i4:2b": {
                "label": "Tell him to stay still and quiet without explaining anything else.",
                "reply": "He'll cry even harder if I only give him orders."
              },
              "option:rtg-2026:m27:aula-01:i4:2c": {
                "label": "Tell him what will happen in simple, honest sentences.",
                "reply": "Got it. I'll explain it simply to him."
              }
            }
          },
          "turn:rtg-2026:m27:aula-01:i4:3": {
            "line": "Can I hold his arm when the machine turns on?",
            "options": {
              "option:rtg-2026:m27:aula-01:i4:3a": {
                "label": "Sure, hold him firmly with both hands wherever you can reach best.",
                "reply": "Okay, I'll grip firmly wherever I can reach."
              },
              "option:rtg-2026:m27:aula-01:i4:3b": {
                "label": "Hold him, just skip the apron so he doesn't feel uneasy.",
                "reply": "Okay, no apron then, so he doesn't get scared."
              },
              "option:rtg-2026:m27:aula-01:i4:3c": {
                "label": "If the team approves, wear an apron and stay out of the field.",
                "reply": "Sounds good, I'll wait to talk with the team."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m27:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about talking with children of different ages.",
        "help": "Think about who understands the explanation and who hears the question.",
        "feedback": {
          "correct": "You separated phrasing that invites refusal from honest explanations tailored to each age.",
          "incorrect": "Reread the concept: simple, honest phrases for young children, parent-or-guardian-centered steps for infants, and direct talk for adolescents."
        },
        "prompt": "Judge each statement about talking with children of different ages.",
        "statements": {
          "statement:rtg-2026:m27:aula-01:i5:1": {
            "text": "With a toddler, asking if they want to start is a good way to invite cooperation.",
            "explanation": "Yes-or-no questions invite refusal; instead, tell them in a simple sentence what will happen."
          },
          "statement:rtg-2026:m27:aula-01:i5:2": {
            "text": "With an adolescent, direct your explanation to them, not only to the parent or guardian.",
            "explanation": "True: the adolescent is the patient, hears the explanation directly, and says whether they want a parent or guardian nearby."
          },
          "statement:rtg-2026:m27:aula-01:i5:3": {
            "text": "With an infant, you talk mainly to the parent or guardian, step by step.",
            "explanation": "True: an infant cannot follow verbal explanations, so the parent or guardian receives each step."
          },
          "statement:rtg-2026:m27:aula-01:i5:4": {
            "text": "Telling a preschooler that nothing will happen helps keep them calm.",
            "explanation": "Even when making the exam playful, keep the explanation honest; false promises break trust."
          }
        }
      },
      "step:rtg-2026:m27:aula-01:fecho": {
        "kind": "presentation",
        "title": "Conversation before the machine",
        "body": "You adapt your words to the child's age, involve the parent or guardian, and confirm with the team who stays in the room and what protection they wear.",
        "dialogue": {
          "lines": [
            {
              "text": "A good conversation saves time and avoids repeat exposures."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m27:aula-02": {
      "step:rtg-2026:m27:aula-02:abertura": {
        "kind": "presentation",
        "title": "Holding and Immobilization",
        "body": "Today you will learn the order of choices for keeping a child still and the limits immobilization never crosses.",
        "dialogue": {
          "setting": "Simulated radiography room",
          "lines": [
            {
              "text": "Teo won't stay still. Can I pull the strap really tight, just to be sure?"
            },
            {
              "text": "Immobilizing is not restraining by force. The question is: what is the gentlest support that works?"
            },
            {
              "text": "And in that decision, Duda, what is your role?"
            },
            {
              "text": "Let's build the ladder of options, from gentlest to most restrictive."
            }
          ]
        }
      },
      "step:rtg-2026:m27:aula-02:conceito": {
        "kind": "presentation",
        "title": "The gentlest support that works",
        "body": "Keeping a child still prevents repeat exposures, and you start with the least restrictive support that works: first explain and reassure, then use a facility-approved support or strap, and rely on manual holding only when needed. If someone holds the child, the same protection rules apply: a willing, nonpregnant adult, never another patient, wearing protective gear with their entire body out of the beam. Never fasten a strap over an injured site, restrict breathing or circulation, or leave a child alone in a support. The team selects the device following facility protocol.",
        "keyPoints": [
          "From gentlest to most restrictive: conversation, support or strap, then manual holding.",
          "Whoever holds the child: willing, nonpregnant adult, protected, out of the beam.",
          "Immobilization is never force: no pressure on injuries, no breathing restriction, never left alone."
        ]
      },
      "interaction:rtg-2026:m27:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the previous lesson, what phrasing fits a toddler's age?",
        "help": "Remember how a toddler understands an explanation.",
        "feedback": {
          "correct": "Yes: a simple, concrete, honest sentence about what comes next.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the previous lesson, what phrasing fits a toddler's age?",
        "options": {
          "option:rtg-2026:m27:aula-02:i1:a": {
            "label": "A yes-or-no question so they can choose",
            "explanation": "Yes-or-no questions invite refusal; a toddler needs a simple, concrete sentence."
          },
          "option:rtg-2026:m27:aula-02:i1:b": {
            "label": "A long explanation directed only to the parent or guardian",
            "explanation": "The parent or guardian is involved, yet toddlers also hear simple sentences directed to them."
          },
          "option:rtg-2026:m27:aula-02:i1:c": {
            "label": "A simple sentence saying what will happen",
            "explanation": "Yes: a simple, concrete, honest sentence about what comes next."
          },
          "option:rtg-2026:m27:aula-02:i1:d": {
            "label": "Staying silent until they calm down alone",
            "explanation": "Silence explains nothing and can make fear worse."
          }
        }
      },
      "interaction:rtg-2026:m27:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: Tap the two aids in this scene that help keep the child still without anyone holding them by hand.",
        "help": "Think about what stays in place even if nobody touches the child.",
        "feedback": {
          "correct": "The strap and the foam support hold position without putting hands near the beam; they are the gentler aids the team approves and selects.",
          "incorrect": "Look for objects that support or secure the body rather than people or light: two aids in the scene work without manual holding."
        },
        "prompt": "Tap the two aids in this scene that help keep the child still without anyone holding them by hand.",
        "regions": {
          "region:rtg-2026:m27:aula-02:i2:1": "Companion's hand",
          "region:rtg-2026:m27:aula-02:i2:2": "Strap across the legs",
          "region:rtg-2026:m27:aula-02:i2:3": "Light field",
          "region:rtg-2026:m27:aula-02:i2:4": "Foam support",
          "region:rtg-2026:m27:aula-02:i2:5": "Person near the foot of the table"
        }
      },
      "interaction:rtg-2026:m27:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each action by the order of choices taught in this lesson.",
        "help": "What comes first: conversation and positioning aids, or holding by hand?",
        "feedback": {
          "correct": "You ordered the options from gentlest to most restrictive and separated what is off-limits.",
          "incorrect": "Ask about each action: is it the gentlest option, used only if needed, or unsafe and off-limits?"
        },
        "prompt": "Sort each action by the order of choices taught in this lesson.",
        "categories": {
          "group:rtg-2026:m27:aula-02:i3:a": "First choice",
          "group:rtg-2026:m27:aula-02:i3:b": "Only if needed",
          "group:rtg-2026:m27:aula-02:i3:c": "Never"
        },
        "items": {
          "item:rtg-2026:m27:aula-02:i3:4": "Tight strap fastened over the injured area",
          "item:rtg-2026:m27:aula-02:i3:3": "Willing adult in a lead apron holding the child",
          "item:rtg-2026:m27:aula-02:i3:2": "Facility-approved positioning aid or strap",
          "item:rtg-2026:m27:aula-02:i3:1": "Explain and calm the child beforehand",
          "item:rtg-2026:m27:aula-02:i3:6": "Having another patient hold the child",
          "item:rtg-2026:m27:aula-02:i3:5": "Leaving the child unattended in a support"
        }
      },
      "interaction:rtg-2026:m27:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: Select all safe actions when the child keeps moving even though the strap is already in place.",
        "help": "Which actions describe, check, or stay with the child instead of forcing?",
        "feedback": {
          "correct": "You selected the actions that protect the child and left out force and hands in the beam.",
          "incorrect": "Reread the limits: no force, no breathing restriction, never leave the child alone, no hands in the beam, and never use another patient."
        },
        "prompt": "Select all safe actions when the child keeps moving even though the strap is already in place.",
        "options": {
          "option:rtg-2026:m27:aula-02:i4:a": {
            "label": "Alert the team and wait for their choice of aid",
            "explanation": "The team selects the immobilization aid; you describe what you see and wait."
          },
          "option:rtg-2026:m27:aula-02:i4:b": {
            "label": "Tighten the strap more until the child stops moving",
            "explanation": "Tightening harder uses force and can restrict breathing or circulation."
          },
          "option:rtg-2026:m27:aula-02:i4:c": {
            "label": "Check that breathing is easy and the strap is not tight",
            "explanation": "No immobilization aid may interfere with breathing or circulation."
          },
          "option:rtg-2026:m27:aula-02:i4:d": {
            "label": "Ask another patient in the area to hold the legs",
            "explanation": "Another patient never holds the child; doing so exposes them unnecessarily."
          },
          "option:rtg-2026:m27:aula-02:i4:e": {
            "label": "Do not leave the child alone in the support, even briefly",
            "explanation": "A child in an immobilization aid is never left alone; someone stays with them the entire time."
          },
          "option:rtg-2026:m27:aula-02:i4:f": {
            "label": "Place your hand inside the light field to steady the arm",
            "explanation": "No part of a helper's body ever enters the primary beam."
          }
        }
      },
      "interaction:rtg-2026:m27:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: A child with arm pain arrives for an exam. Judge each statement about keeping the arm still.",
        "help": "Who selects the device, and what must a strap never cover?",
        "feedback": {
          "correct": "You held the safety limits: never strap over an injury and never leave the child unattended.",
          "incorrect": "Reread the concept: the team chooses the aid, straps never cross an injured area, and the child stays supervised."
        },
        "prompt": "A child with arm pain arrives for an exam. Judge each statement about keeping the arm still.",
        "statements": {
          "statement:rtg-2026:m27:aula-02:i5:1": {
            "text": "The team chooses the immobilization aid, and you describe what you observe.",
            "explanation": "True: the team selects the device, and your role is to observe, describe, and assist."
          },
          "statement:rtg-2026:m27:aula-02:i5:2": {
            "text": "You can fasten the strap directly over the painful area to hold the arm still.",
            "explanation": "Never fasten a strap over an injured site; pressure increases pain and risk."
          },
          "statement:rtg-2026:m27:aula-02:i5:3": {
            "text": "Leaving the child alone in the support while you adjust the panel is safe.",
            "explanation": "A child is never left alone in an immobilization device, not even for a moment."
          }
        }
      },
      "step:rtg-2026:m27:aula-02:fecho": {
        "kind": "presentation",
        "title": "Immobilizing with care",
        "body": "You know the ladder of support, who may hold the child with protection, and the limits immobilization never crosses. The team selects the device.",
        "dialogue": {
          "lines": [
            {
              "text": "Gentle support, and keep your eyes on the child the whole time."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m27:aula-03": {
      "step:rtg-2026:m27:aula-03:abertura": {
        "kind": "presentation",
        "title": "Small Field, Short Time",
        "body": "Today you will learn to spot an oversized field on a child and verify tight collimation before exposure.",
        "dialogue": {
          "setting": "Simulated radiography room",
          "lines": [
            {
              "text": "I opened the field really wide so nothing gets clipped. Isn't that safer?"
            },
            {
              "text": "Anything in the field beyond what the order calls for gets unnecessary radiation."
            },
            {
              "text": "Small body, small region. And who defines that region?"
            },
            {
              "text": "Let's compare a wide-open field with a tightly collimated field."
            }
          ]
        }
      },
      "step:rtg-2026:m27:aula-03:conceito": {
        "kind": "presentation",
        "title": "The field fits the anatomy",
        "body": "A child's body is small, so a wide-open field exposes parts the exam order does not include. Before exposure, collimate the field to the region of interest defined by facility protocol, and never beyond that anatomy. The student does not choose the region; the order and protocol define it. Your job is to check the light field on the child. Short exam time matters too: when the child is calm and well supported, you get the image on the first try instead of repeating the exposure.",
        "keyPoints": [
          "Collimate the field to the region defined by the order and protocol.",
          "Check the light field before making the exposure.",
          "Getting the image on the first try avoids a repeat exposure."
        ]
      },
      "interaction:rtg-2026:m27:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous lesson, what comes before holding a child by hand?",
        "help": "Think back to the ladder from gentlest to most restrictive support.",
        "feedback": {
          "correct": "Yes: an approved support or positioning strap comes before manual holding.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous lesson, what comes before holding a child by hand?",
        "options": {
          "option:rtg-2026:m27:aula-03:i1:a": {
            "label": "Asking another patient in the area to help",
            "explanation": "Another patient never holds the child."
          },
          "option:rtg-2026:m27:aula-03:i1:b": {
            "label": "Pulling the strap tighter until they stop",
            "explanation": "Tightening uses force; choose the gentlest support that works."
          },
          "option:rtg-2026:m27:aula-03:i1:c": {
            "label": "Calling extra people into the imaging room",
            "explanation": "Bringing more people in increases who gets exposed; start with the gentlest aid."
          },
          "option:rtg-2026:m27:aula-03:i1:d": {
            "label": "A facility-approved support or positioning strap",
            "explanation": "Yes: an approved support or positioning strap comes before manual holding."
          }
        }
      },
      "interaction:rtg-2026:m27:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: Both children have an order for a chest radiograph. Tap the body parts caught in the beam even though the order does not include them.",
        "help": "Compare both light-field rectangles with the ordered anatomy.",
        "feedback": {
          "correct": "Yes: the wide-open field on the left reaches the head and legs, which a chest order does not include. This applies to this diagram only.",
          "incorrect": "That area was not exposed outside the order: it is either the ordered chest or kept outside the beam. Look at the wide-open field extending past the chest."
        },
        "prompt": "Both children have an order for a chest radiograph. Tap the body parts caught in the beam even though the order does not include them.",
        "regions": {
          "region:rtg-2026:m27:aula-03:i2:1": "Child on the left: legs",
          "region:rtg-2026:m27:aula-03:i2:2": "Child on the left: head",
          "region:rtg-2026:m27:aula-03:i2:3": "Child on the right: chest",
          "region:rtg-2026:m27:aula-03:i2:4": "Child on the right: abdomen and pelvis"
        }
      },
      "interaction:rtg-2026:m27:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: The order is for a chest radiograph. Judge each statement about the two fields in the diagram.",
        "help": "Who defines the region, and what does a wide-open field add?",
        "feedback": {
          "correct": "You distinguished tight collimation from a wide-open field and kept the region decision with the order and protocol.",
          "incorrect": "Reread the concept: the field fits the ordered region, and the student checks it rather than choosing the region."
        },
        "prompt": "The order is for a chest radiograph. Judge each statement about the two fields in the diagram.",
        "statements": {
          "statement:rtg-2026:m27:aula-03:i3:1": {
            "text": "A head-to-toe field exposes body parts the exam order does not include.",
            "explanation": "True: a wide-open field reaches anatomy outside the region of interest."
          },
          "statement:rtg-2026:m27:aula-03:i3:2": {
            "text": "The student decides which region to image by looking at the small child.",
            "explanation": "The region comes from the exam order and facility protocol; the student collimates the field to match it."
          },
          "statement:rtg-2026:m27:aula-03:i3:3": {
            "text": "A wide field is preferable because it keeps you from cutting off the region.",
            "explanation": "A properly collimated field already covers the region; an oversized field only adds unnecessary exposure."
          },
          "statement:rtg-2026:m27:aula-03:i3:4": {
            "text": "Checking the light field before making the exposure is part of your job.",
            "explanation": "True: the light field shows what the beam will cover, and you verify it before exposure."
          }
        }
      },
      "interaction:rtg-2026:m27:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the sentence using words from the bank.",
        "help": "The field covers one part of the body; what specifies which part?",
        "feedback": {
          "correct": "Yes: the field fits the region of interest defined by the protocol.",
          "incorrect": "Think about what the field covers and what defines it: not the student, but the facility protocol."
        },
        "prompt": "Complete the sentence using words from the bank.",
        "segments": [
          "The field is collimated to the ",
          " of interest defined by the ",
          " before exposure."
        ],
        "tokens": {
          "token:rtg-2026:m27:aula-03:i4:5": "timer",
          "token:rtg-2026:m27:aula-03:i4:2": "protocol",
          "token:rtg-2026:m27:aula-03:i4:1": "region",
          "token:rtg-2026:m27:aula-03:i4:4": "student",
          "token:rtg-2026:m27:aula-03:i4:3": "child"
        }
      },
      "interaction:rtg-2026:m27:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: A two-year-old is having a chest radiograph. Select everything you check before exposure.",
        "help": "What do you check on the field, the helper, and the child?",
        "feedback": {
          "correct": "You checked the light field, the helper, and the child, and left out opening the field wide or changing the exam.",
          "incorrect": "Reread the concept: collimate to the protocol region, keep helpers out of the beam, and leave exam decisions to the team."
        },
        "prompt": "A two-year-old is having a chest radiograph. Select everything you check before exposure.",
        "options": {
          "option:rtg-2026:m27:aula-03:i5:a": {
            "label": "The light field covers the region defined by protocol",
            "explanation": "The light field matches the region of interest defined by facility protocol."
          },
          "option:rtg-2026:m27:aula-03:i5:b": {
            "label": "No part of any helper's body is inside the beam",
            "explanation": "Anyone assisting keeps their entire body outside the beam."
          },
          "option:rtg-2026:m27:aula-03:i5:c": {
            "label": "The field is opened down to the feet just in case",
            "explanation": "A wide-open field exposes parts the exam order does not include."
          },
          "option:rtg-2026:m27:aula-03:i5:d": {
            "label": "The child is calm, supported, and watched continuously",
            "explanation": "A calm, supported child helps capture the image on the first try without a repeat."
          },
          "option:rtg-2026:m27:aula-03:i5:e": {
            "label": "Switch to a different exam if the field looks large",
            "explanation": "Changing the exam is not the student's decision; collimate to the region or alert the team."
          }
        }
      },
      "step:rtg-2026:m27:aula-03:fecho": {
        "kind": "presentation",
        "title": "The field fits the child",
        "body": "You spot an oversized field, verify tight collimation to the protocol region, and set up the room so the image succeeds on the first try.",
        "dialogue": {
          "lines": [
            {
              "text": "Tight field, quick check, calm child."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m27:aula-04": {
      "step:rtg-2026:m27:aula-04:abertura": {
        "kind": "presentation",
        "title": "The Older Adult Patient",
        "body": "Today you will learn to spot fall risks and adapt your speech and support for an older adult during positioning.",
        "dialogue": {
          "setting": "Simulated radiography room",
          "lines": [
            {
              "text": "Please face me when you talk. My hearing isn't what it used to be, and my eyes get tired too.",
              "name": "Ms. Marta"
            },
            {
              "text": "Should I speak louder then?"
            },
            {
              "text": "Shouting distorts your voice. Think about what really helps: face her, slow down, and watch where she steps."
            },
            {
              "text": "Hearing, vision, skin, and balance: four things to check before positioning."
            }
          ]
        }
      },
      "step:rtg-2026:m27:aula-04:conceito": {
        "kind": "presentation",
        "title": "Positioning with age in mind",
        "body": "With age, hearing and vision often decline, balance becomes less steady, and skin can be fragile. During positioning, turn that into action: face the patient, speak slowly and clearly without shouting, use plain words, and confirm they understood. Keep the room well lit and the walkway clear of loose rugs or obstacles. Touch and move them gently, without pulling, with help from the team under facility protocol. If the patient cannot hold the standard position, never force it: describe what you see and ask the team for support.",
        "keyPoints": [
          "Hearing: face them, speak slowly without shouting, and check understanding.",
          "Vision and balance: well-lit room and clear walkway.",
          "Fragile skin: move gently with the team's help."
        ]
      },
      "interaction:rtg-2026:m27:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the lesson on pain, what do you do when a patient hurts while moving?",
        "help": "Remember whether you push through pain or ask first.",
        "feedback": {
          "correct": "Yes: asking what the patient can manage and never forcing is the foundation of pain-aware care.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the lesson on pain, what do you do when a patient hurts while moving?",
        "options": {
          "option:rtg-2026:m27:aula-04:i1:a": {
            "label": "Ask what they can manage and never force",
            "explanation": "Yes: asking what the patient can manage and never forcing is the foundation of pain-aware care."
          },
          "option:rtg-2026:m27:aula-04:i1:b": {
            "label": "Move the limb slowly into standard position",
            "explanation": "Pushing through pain is exactly what the pain lesson tells you to avoid."
          },
          "option:rtg-2026:m27:aula-04:i1:c": {
            "label": "Ask them to tough it out since it is quick",
            "explanation": "Asking them to endure pain ignores their limits and can make injury worse."
          },
          "option:rtg-2026:m27:aula-04:i1:d": {
            "label": "Remove the cast to make positioning easier",
            "explanation": "You never remove a cast or splint on your own."
          }
        }
      },
      "interaction:rtg-2026:m27:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each age-related change to the adaptation taught in this lesson.",
        "help": "Ask which sense or safety risk each adaptation addresses.",
        "feedback": {
          "correct": "You turned each age-related change into a concrete action in the imaging room.",
          "incorrect": "Reread the concept: hearing calls for facing them and slowing down, vision needs light, fragile skin needs gentle handling, and balance needs a clear walkway."
        },
        "prompt": "Match each age-related change to the adaptation taught in this lesson.",
        "pairs": {
          "pair:rtg-2026:m27:aula-04:i2:1": {
            "left": "Reduced hearing",
            "right": "Face the patient, speak slowly without shouting, and check understanding"
          },
          "pair:rtg-2026:m27:aula-04:i2:2": {
            "left": "Reduced vision",
            "right": "Keep the room well lit along the path to the receptor"
          },
          "pair:rtg-2026:m27:aula-04:i2:3": {
            "left": "Fragile skin",
            "right": "Move gently without pulling, with help from the team"
          },
          "pair:rtg-2026:m27:aula-04:i2:4": {
            "left": "Unsteady balance",
            "right": "Clear loose rugs and obstacles from the walkway"
          }
        }
      },
      "interaction:rtg-2026:m27:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: Select all actions that help an older adult with hearing loss understand the exam.",
        "help": "What helps the patient both hear and see you, instead of just raising volume?",
        "feedback": {
          "correct": "You picked what supports clear listening and left out shouting and talking with your back turned.",
          "incorrect": "Reread the concept: face them, speak slowly without shouting, use plain language, and confirm understanding."
        },
        "prompt": "Select all actions that help an older adult with hearing loss understand the exam.",
        "options": {
          "option:rtg-2026:m27:aula-04:i3:a": {
            "label": "Stand facing them so they can see your face",
            "explanation": "Facing the patient lets them use visual cues to support what they hear."
          },
          "option:rtg-2026:m27:aula-04:i3:b": {
            "label": "Raise your voice almost to a shout",
            "explanation": "Shouting often distorts speech for someone with hearing loss; speak slowly and clearly instead."
          },
          "option:rtg-2026:m27:aula-04:i3:c": {
            "label": "Speak slowly and pause between ideas",
            "explanation": "Pauses give time to process speech, whereas rushing makes it harder to follow."
          },
          "option:rtg-2026:m27:aula-04:i3:d": {
            "label": "Use plain words instead of technical terms",
            "explanation": "Technical jargon is the easiest part to miss in conversation."
          },
          "option:rtg-2026:m27:aula-04:i3:e": {
            "label": "Talk with your back turned while setting up",
            "explanation": "With your back turned, they cannot see your face or follow your words."
          },
          "option:rtg-2026:m27:aula-04:i3:f": {
            "label": "Invite them to let you know if anything is unclear",
            "explanation": "Inviting feedback makes it easy to repeat or rephrase."
          }
        }
      },
      "interaction:rtg-2026:m27:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Spot the risks: Ms. Marta is going to stand in front of the upright receptor. Tap every hazard in the scene that raises her risk of falling.",
        "help": "Look for tripping hazards and anything that should be within her reach.",
        "feedback": {
          "correct": "Yes: you spotted the step, the loose rug, and the out-of-reach walker while leaving the helpful grab bar and bench.",
          "incorrect": "Check the scene again: you either missed a floor hazard or the walker, or tapped a helpful support as a risk."
        },
        "prompt": "Ms. Marta is going to stand in front of the upright receptor. Tap every hazard in the scene that raises her risk of falling.",
        "regions": {
          "region:rtg-2026:m27:aula-04:i4:1": {
            "label": "Grab bar beside the receptor",
            "explanation": "The sturdy grab bar next to the receptor gives her something to hold; it is a support, not a hazard."
          },
          "region:rtg-2026:m27:aula-04:i4:2": {
            "label": "Step on the floor",
            "explanation": "A step on the floor is a tripping obstacle for someone with unsteady balance; the team clears the path before the exam."
          },
          "region:rtg-2026:m27:aula-04:i4:3": {
            "label": "Bench to the side",
            "explanation": "The bench is off to the side, out of her walkway, so it is not an obstacle here. If she needs to sit, the team checks that it is steady."
          },
          "region:rtg-2026:m27:aula-04:i4:4": {
            "label": "Rug with a loose corner",
            "explanation": "A curled rug corner can catch a foot; uneven flooring is a fall hazard for anyone with unsteady balance."
          },
          "region:rtg-2026:m27:aula-04:i4:5": {
            "label": "Walker out of reach",
            "explanation": "She relies on her walker for stability, and it was left out of reach; alert the team before she walks toward it and follow facility protocol."
          }
        }
      },
      "interaction:rtg-2026:m27:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Ms. Marta, an older adult, is on a stretcher, has hearing loss, and has thin skin on her arms. Guide her transfer to the exam table.",
        "help": "How does she hear best, and what keeps thin skin from tearing?",
        "feedback": {
          "correct": "You faced her, spoke slowly, protected her fragile skin, and coordinated the move with the team.",
          "incorrect": "Reread the concept: hearing loss calls for facing the patient and speaking slowly, and fragile skin calls for gentle, team-assisted movement."
        },
        "prompt": "Ms. Marta, an older adult, is on a stretcher, has hearing loss, and has thin skin on her arms. Guide her transfer to the exam table.",
        "name": "Ms. Marta",
        "turns": {
          "turn:rtg-2026:m27:aula-04:i5:1": {
            "line": "What did you say? I couldn't catch that; it's loud in here.",
            "options": {
              "option:rtg-2026:m27:aula-04:i5:1a": {
                "label": "I'll repeat it much louder, almost shouting, until you can hear me.",
                "reply": "When people shout, I hear even worse because the sound gets garbled."
              },
              "option:rtg-2026:m27:aula-04:i5:1b": {
                "label": "I'll step closer, face you directly, and speak more slowly.",
                "reply": "That way I can see your face and follow along much better."
              },
              "option:rtg-2026:m27:aula-04:i5:1c": {
                "label": "Never mind, a coworker will come explain everything to you later.",
                "reply": "I'd rather understand before anyone starts moving me."
              }
            }
          },
          "turn:rtg-2026:m27:aula-04:i5:2": {
            "line": "My arms have thin skin that tears easily. Please be careful moving me.",
            "options": {
              "option:rtg-2026:m27:aula-04:i5:2a": {
                "label": "I'll alert the team and we will move you slowly.",
                "reply": "That makes me feel much calmer, thank you."
              },
              "option:rtg-2026:m27:aula-04:i5:2b": {
                "label": "Don't worry, I'll pull quickly by your arm since that is faster.",
                "reply": "Pulling quickly by my arm really makes me nervous."
              },
              "option:rtg-2026:m27:aula-04:i5:2c": {
                "label": "Then shift over on your own so nobody touches your skin.",
                "reply": "I can't do it alone; I'm afraid of falling."
              }
            }
          }
        }
      },
      "step:rtg-2026:m27:aula-04:fecho": {
        "kind": "presentation",
        "title": "The whole person before the position",
        "body": "You treat hearing, vision, skin, and balance as part of positioning, adapt your speech and support, and when a standard position is not possible, describe what you see and ask the team for help.",
        "dialogue": {
          "lines": [
            {
              "text": "A good position is one the patient can hold safely without getting hurt."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m27:aula-05": {
      "step:rtg-2026:m27:aula-05:abertura": {
        "kind": "presentation",
        "title": "The Pregnant Patient with an Approved Exam",
        "body": "Today you will learn what changes in the imaging room once the team approves imaging for a pregnant patient.",
        "dialogue": {
          "setting": "Simulated radiography room",
          "lines": [
            {
              "text": "The team explained that I need this exam even though I'm pregnant. Still, I keep thinking about the baby.",
              "name": "Paula"
            },
            {
              "text": "So the decision is already made. What do I do differently in the room now?"
            },
            {
              "text": "The team made the clinical decision. Your work starts right after that."
            },
            {
              "text": "Look at the diagram: what does the field cover, and what does it leave out?"
            }
          ]
        }
      },
      "step:rtg-2026:m27:aula-05:conceito": {
        "kind": "presentation",
        "title": "What changes after the decision",
        "body": "The team decides whether to proceed, delay, or change the exam under facility protocol. Once approved, collimate tightly to the ordered region so the abdomen stays out of the beam. The facility defines contact shielding policy. Explain each step calmly without making promises. If the field seems to reach the abdomen, pause and ask the team for support. In the diagram, the solid field covers only the chest; the dashed field is too wide and reaches the abdomen.",
        "keyPoints": [
          "The team decides whether to proceed, delay, or change the exam.",
          "Tight collimation to the ordered region keeps the abdomen out of the beam.",
          "The facility sets the contact shielding policy."
        ]
      },
      "interaction:rtg-2026:m27:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the earlier lesson on pregnancy, a patient mentions her period is late. What comes before any exposure?",
        "help": "Remember what any possibility of pregnancy requires before exposure.",
        "feedback": {
          "correct": "Yes: pausing and alerting the team always comes before any exposure.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the earlier lesson on pregnancy, a patient mentions her period is late. What comes before any exposure?",
        "options": {
          "option:rtg-2026:m27:aula-05:i1:a": {
            "label": "Expose right away because the exam is ordered",
            "explanation": "Exposing without pausing ignores possible pregnancy, which must go to the team first."
          },
          "option:rtg-2026:m27:aula-05:i1:b": {
            "label": "Pause and alert the team right away",
            "explanation": "Yes: pausing and alerting the team always comes before any exposure."
          },
          "option:rtg-2026:m27:aula-05:i1:c": {
            "label": "Decide on your own whether to go ahead",
            "explanation": "Deciding to proceed or delay belongs to the team, not the student."
          },
          "option:rtg-2026:m27:aula-05:i1:d": {
            "label": "Rewrite her answer differently and proceed",
            "explanation": "Rewording what the patient said alters her report and leaves the question unresolved."
          }
        }
      },
      "interaction:rtg-2026:m27:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the sentence using words from the bank.",
        "help": "Who decides on the exam, and who sets contact shielding policy?",
        "feedback": {
          "correct": "Yes: the team decides on the exam, and the facility defines contact shielding policy.",
          "incorrect": "Think about who makes each decision: not the student, patient, or companion, and contact shielding follows facility policy."
        },
        "prompt": "Complete the sentence using words from the bank.",
        "segments": [
          "The ",
          " decides whether to proceed, delay, or change the exam, and the ",
          " defines contact shielding."
        ],
        "tokens": {
          "token:rtg-2026:m27:aula-05:i2:3": "student",
          "token:rtg-2026:m27:aula-05:i2:4": "patient",
          "token:rtg-2026:m27:aula-05:i2:5": "companion",
          "token:rtg-2026:m27:aula-05:i2:1": "team",
          "token:rtg-2026:m27:aula-05:i2:2": "facility"
        }
      },
      "interaction:rtg-2026:m27:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Rapid round: Answer true or false for each statement about a pregnant patient whose exam was approved by the team.",
        "help": "For each statement, ask whether it belongs to the team, the facility, or you.",
        "feedback": {
          "correct": "You separated what belongs to the team, what belongs to facility policy, and what you handle in the room.",
          "incorrect": "Reread the concept: the team decides on the exam, the facility sets contact shielding, and you manage positioning and calm communication."
        },
        "prompt": "Answer true or false for each statement about a pregnant patient whose exam was approved by the team.",
        "statements": {
          "statement:rtg-2026:m27:aula-05:i3:1": {
            "text": "The team decides whether to perform the exam, not the student.",
            "explanation": "Deciding to proceed, delay, or change the exam belongs to the team."
          },
          "statement:rtg-2026:m27:aula-05:i3:2": {
            "text": "The student can delay the exam on their own just to be cautious.",
            "explanation": "Delaying is a team decision; the student describes any concern and asks for support."
          },
          "statement:rtg-2026:m27:aula-05:i3:3": {
            "text": "Collimating to the ordered region helps keep the abdomen out of the beam.",
            "explanation": "Proper positioning and tight collimation are what keep the abdomen out of the beam."
          },
          "statement:rtg-2026:m27:aula-05:i3:4": {
            "text": "Contact shielding policy is identical at every imaging facility.",
            "explanation": "Contact shielding is defined by each facility, and practices vary across facilities."
          },
          "statement:rtg-2026:m27:aula-05:i3:5": {
            "text": "Explaining calmly what will happen is part of caring for the patient.",
            "explanation": "A calm explanation supports the patient without making promises outside your role."
          },
          "statement:rtg-2026:m27:aula-05:i3:6": {
            "text": "You can promise the patient that the exam carries zero risk.",
            "explanation": "Making that promise is outside the student's role; bring her concern to the team."
          },
          "statement:rtg-2026:m27:aula-05:i3:7": {
            "text": "If she asks about her baby, switch the exam to a nonionizing modality.",
            "explanation": "Changing the exam modality is a team decision, not the student's."
          }
        }
      },
      "interaction:rtg-2026:m27:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do as a student?",
        "help": "Who verifies a field that looks off, and who decides to postpone an exam?",
        "feedback": {
          "correct": "Yes: pause before exposing, describe what you see, and let the team verify the field.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do as a student?",
        "context": "Paula is positioned for a PA chest radiograph, and the team approved the exam. She asks whether the beam will hit her belly. When you look at the light field, it appears to cover part of her abdomen.",
        "options": {
          "option:rtg-2026:m27:aula-05:i4:a": {
            "label": "Expose as set, because the team already approved the exam",
            "explanation": "Approval of the exam never replaces verifying the light field before exposure."
          },
          "option:rtg-2026:m27:aula-05:i4:b": {
            "label": "Promise Paula that the beam will not reach her baby",
            "explanation": "Making promises is outside a student's role, especially when the light field appears to cover the abdomen."
          },
          "option:rtg-2026:m27:aula-05:i4:c": {
            "label": "Pause, describe the light field to the team, and wait",
            "explanation": "Yes: pause before exposing, describe what you see, and let the team verify the field."
          },
          "option:rtg-2026:m27:aula-05:i4:d": {
            "label": "Postpone the exam because her belly is inside the field",
            "explanation": "Postponing is a team decision; you describe the field and ask for support."
          }
        }
      },
      "interaction:rtg-2026:m27:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Paula is pregnant, the team approved her exam, and she is worried about her baby. Guide the conversation without making promises outside your role.",
        "help": "What should you avoid promising, and what do you bring to the team?",
        "feedback": {
          "correct": "You reassured the patient calmly, routed the exam decision and contact shielding question to the team, and made no promises outside your role.",
          "incorrect": "Reread the concept: the team decides the exam, the facility defines contact shielding, and you explain without promising."
        },
        "prompt": "Paula is pregnant, the team approved her exam, and she is worried about her baby. Guide the conversation without making promises outside your role.",
        "name": "Paula",
        "turns": {
          "turn:rtg-2026:m27:aula-05:i5:1": {
            "line": "Are you going ahead with the exam while I'm pregnant? Won't that harm my baby?",
            "options": {
              "option:rtg-2026:m27:aula-05:i5:1a": {
                "label": "It causes no harm at all, don't worry, I guarantee it.",
                "reply": "You guarantee that so fast? That makes me even more uneasy."
              },
              "option:rtg-2026:m27:aula-05:i5:1b": {
                "label": "The team approved the exam; I can explain each step.",
                "reply": "Okay, please go ahead and explain what will happen."
              },
              "option:rtg-2026:m27:aula-05:i5:1c": {
                "label": "If you feel worried, we can cancel the whole exam now.",
                "reply": "Cancel it just like that? I only wanted to understand."
              }
            }
          },
          "turn:rtg-2026:m27:aula-05:i5:2": {
            "line": "Are you going to place a lead apron over my belly?",
            "options": {
              "option:rtg-2026:m27:aula-05:i5:2a": {
                "label": "Yes, we always put a lead apron over every pregnant patient's belly.",
                "reply": "Always? So there are no exceptions at all?"
              },
              "option:rtg-2026:m27:aula-05:i5:2b": {
                "label": "No, we never use a lead apron on a pregnant patient's belly.",
                "reply": "Never? A friend told me she wore one during hers."
              },
              "option:rtg-2026:m27:aula-05:i5:2c": {
                "label": "The facility sets that policy, so I'll check with the team.",
                "reply": "Okay, I'll wait to hear what the team says."
              }
            }
          }
        }
      },
      "step:rtg-2026:m27:aula-05:fecho": {
        "kind": "presentation",
        "title": "After the team's decision",
        "body": "You know what changes in the room: keep the abdomen out of the beam through positioning and collimation, follow facility contact shielding policy, and speak calmly without promises.",
        "dialogue": {
          "lines": [
            {
              "text": "The team decides on the exam, and you take care of everything inside the room."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m27:aula-06": {
      "step:rtg-2026:m27:aula-06:abertura": {
        "kind": "presentation",
        "title": "Three Patients, Three Adaptations",
        "body": "Today you will learn to match each patient to the right adaptation and recognize what remains a team decision.",
        "dialogue": {
          "setting": "Simulated radiography room",
          "lines": [
            {
              "text": "Morning shift: a three-year-old boy, an eighty-year-old woman, and a pregnant patient with an approved exam."
            },
            {
              "text": "Three patients, three different needs. I mix up which adaptation goes with whom."
            },
            {
              "text": "Ask one question about each adaptation: what problem does it solve?"
            },
            {
              "text": "Let's bring all five lessons together."
            }
          ]
        }
      },
      "step:rtg-2026:m27:aula-06:conceito": {
        "kind": "presentation",
        "title": "Each patient, a tailored approach",
        "body": "Each patient changes the imaging room in a distinct way. For a child: adapt your speech to their age, use the gentlest support that works, never use force, and collimate to the region. For an older adult: face them and speak slowly, protect fragile skin, light the room well, and keep the walkway clear. For a pregnant patient: collimate tightly so the abdomen stays out of the beam. In all cases, the team decides whether to proceed, delay, or change the exam, the facility defines contact shielding, and when unsure you pause, describe, and ask for support.",
        "keyPoints": [
          "Child: age-matched talk, gentle support, tight collimation.",
          "Older adult: face-to-face talk, fragile-skin care, clear walkway.",
          "Pregnant patient: abdomen out of the beam; exam and contact shielding are not student decisions."
        ]
      },
      "interaction:rtg-2026:m27:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous lesson, who defines whether contact shielding is used over a pregnant patient's abdomen?",
        "help": "Remember who sets shielding policy and who decides on the exam.",
        "feedback": {
          "correct": "Yes: contact shielding is defined by the facility's protocol.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous lesson, who defines whether contact shielding is used over a pregnant patient's abdomen?",
        "options": {
          "option:rtg-2026:m27:aula-06:i1:a": {
            "label": "The student, based on how the patient stands",
            "explanation": "The student manages positioning but does not set contact shielding policy."
          },
          "option:rtg-2026:m27:aula-06:i1:b": {
            "label": "The patient, right when the exam starts",
            "explanation": "The patient joins the conversation, yet contact shielding policy is not chosen ad hoc."
          },
          "option:rtg-2026:m27:aula-06:i1:c": {
            "label": "The companion, if they stay in the room",
            "explanation": "A companion supports the patient and does not define shielding policy."
          },
          "option:rtg-2026:m27:aula-06:i1:d": {
            "label": "The facility, through its protocol",
            "explanation": "Yes: contact shielding is defined by the facility's protocol."
          }
        }
      },
      "interaction:rtg-2026:m27:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each care practice under the patient group it applies to most.",
        "help": "Think about what problem each action solves and who faces that issue.",
        "feedback": {
          "correct": "You matched each care practice to the patient group whose need it addresses.",
          "incorrect": "Ask what risk each practice addresses: motion, falling, or exposing the abdomen."
        },
        "prompt": "Sort each care practice under the patient group it applies to most.",
        "categories": {
          "group:rtg-2026:m27:aula-06:i2:a": "Child",
          "group:rtg-2026:m27:aula-06:i2:b": "Older adult",
          "group:rtg-2026:m27:aula-06:i2:c": "Pregnant patient"
        },
        "items": {
          "item:rtg-2026:m27:aula-06:i2:3": "Face them, speak slowly, and do not shout",
          "item:rtg-2026:m27:aula-06:i2:1": "Simple sentences, no yes-or-no questions",
          "item:rtg-2026:m27:aula-06:i2:2": "Positioning strap or sponge, never force",
          "item:rtg-2026:m27:aula-06:i2:4": "Clear walkway without loose rugs and good light",
          "item:rtg-2026:m27:aula-06:i2:5": "Keep the abdomen out of the beam via collimation",
          "item:rtg-2026:m27:aula-06:i2:6": "Bring concerns about the baby to the team"
        }
      },
      "interaction:rtg-2026:m27:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: Ms. Marta has unsteady balance and arrived with the walking aid she relies on, which was left out of reach. Tap that aid.",
        "help": "Separate room fixtures from the aid she brought with her.",
        "feedback": {
          "correct": "Yes: her walker was left out of reach; alert the team before she walks toward it and follow facility protocol.",
          "incorrect": "That item is not the walking aid she brought with her. Look for her own aid sitting out of reach."
        },
        "prompt": "Ms. Marta has unsteady balance and arrived with the walking aid she relies on, which was left out of reach. Tap that aid.",
        "regions": {
          "region:rtg-2026:m27:aula-06:i3:1": "Grab bar",
          "region:rtg-2026:m27:aula-06:i3:2": "Bench",
          "region:rtg-2026:m27:aula-06:i3:3": "Step",
          "region:rtg-2026:m27:aula-06:i3:4": "Rug",
          "region:rtg-2026:m27:aula-06:i3:5": "Walker"
        }
      },
      "interaction:rtg-2026:m27:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Lia wants to hear how you organize what you tell the team when three patients arrive at once.",
        "help": "What do you align with the team, and what do you decide on your own?",
        "feedback": {
          "correct": "You brought the order of patients and the companion's dizziness to the team instead of deciding alone.",
          "incorrect": "Reread the concept: exam priority and caregiver roles are aligned with the team, and someone who feels dizzy does not hold a child without team approval."
        },
        "prompt": "Lia wants to hear how you organize what you tell the team when three patients arrive at once.",
        "turns": {
          "turn:rtg-2026:m27:aula-06:i4:1": {
            "line": "The pregnant patient with an approved exam arrives along with the three-year-old who needs support. Where do you start?",
            "options": {
              "option:rtg-2026:m27:aula-06:i4:1a": {
                "label": "Take whoever walked in first and figure out the rest afterward.",
                "reply": "So the order depends only on who arrived first."
              },
              "option:rtg-2026:m27:aula-06:i4:1b": {
                "label": "Ask the team about the order and what each case needs.",
                "reply": "So you check in with the team before starting."
              },
              "option:rtg-2026:m27:aula-06:i4:1c": {
                "label": "Handle both alone so you do not interrupt the team now.",
                "reply": "On your own? Tell me how you would manage that."
              }
            }
          },
          "turn:rtg-2026:m27:aula-06:i4:2": {
            "line": "The boy's 80-year-old grandmother wants to hold him, and she feels dizzy. What do you tell the team?",
            "options": {
              "option:rtg-2026:m27:aula-06:i4:2a": {
                "label": "Tell the team she feels dizzy and let them decide.",
                "reply": "Understood. And while they decide, where does she wait?"
              },
              "option:rtg-2026:m27:aula-06:i4:2b": {
                "label": "Let her stand and hold him without an apron to keep things fast.",
                "reply": "Standing and without an apron, just to save time?"
              },
              "option:rtg-2026:m27:aula-06:i4:2c": {
                "label": "Ask her to wait standing in the hallway with no support nearby.",
                "reply": "Standing alone in the hallway? Hmm, think about that."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m27:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: An 80-year-old grandfather wants to accompany his three-year-old granddaughter. Judge each statement.",
        "help": "He is both a caregiver and an older adult: which practices apply to both roles?",
        "feedback": {
          "correct": "You combined the aligned caregiver role, lead protection, fall safety, and adapted speech.",
          "incorrect": "Reread the concept: confirm role and protection, keep the walkway clear, require an apron for holding, and speak face-to-face slowly."
        },
        "prompt": "An 80-year-old grandfather wants to accompany his three-year-old granddaughter. Judge each statement.",
        "statements": {
          "statement:rtg-2026:m27:aula-06:i5:1": {
            "text": "The team confirms his role and protection before he stays in the room.",
            "explanation": "True: anyone staying has their role and protection confirmed with the team."
          },
          "statement:rtg-2026:m27:aula-06:i5:2": {
            "text": "If his balance is unsteady, keep his walkway free of loose rugs.",
            "explanation": "True: a loose rug on the floor is a fall hazard for anyone with unsteady balance."
          },
          "statement:rtg-2026:m27:aula-06:i5:3": {
            "text": "He can hold his granddaughter without a lead apron if it is only brief.",
            "explanation": "Anyone holding a child wears a lead apron and stays out of the beam, even for a moment."
          },
          "statement:rtg-2026:m27:aula-06:i5:4": {
            "text": "Facing him and speaking slowly helps if he has trouble hearing.",
            "explanation": "True: facing the person and speaking slowly without shouting helps when hearing is reduced."
          }
        }
      },
      "step:rtg-2026:m27:aula-06:fecho": {
        "kind": "presentation",
        "title": "Three patients, one room",
        "body": "You match each patient to the right adaptation and keep team decisions with the team: deciding on the exam and setting contact shielding policy. When unsure, pause, describe, and ask for support.",
        "dialogue": {
          "lines": [
            {
              "text": "Adapting means caring for the person in front of you, within what the team decided."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m27:aula-01:c1": {
      "prompt": "A two-year-old refuses to lie on the table. Which phrase matches what this lesson taught?",
      "options": {
        "option:rtg-2026:m27:aula-01:c1:a": "Do you want to lie down now?",
        "option:rtg-2026:m27:aula-01:c1:b": "If you don't lie down, we will never finish.",
        "option:rtg-2026:m27:aula-01:c1:c": "Hold still, it's quick, there is nothing to explain.",
        "option:rtg-2026:m27:aula-01:c1:d": "Let's lie on the table now, and I'll walk through each step."
      },
      "feedback": {
        "correct": "Yes: a simple, concrete sentence explaining each step as it happens.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m27:aula-01:c2": {
      "prompt": "An adolescent arrives with their mother for an exam. Who do you explain the procedure to?",
      "options": {
        "option:rtg-2026:m27:aula-01:c2:a": "Directly to them, and ask if they want their mom nearby.",
        "option:rtg-2026:m27:aula-01:c2:b": "Only to the mother, because the patient is under eighteen.",
        "option:rtg-2026:m27:aula-01:c2:c": "To nobody, because they already know how exams work.",
        "option:rtg-2026:m27:aula-01:c2:d": "To both of them, but only after the exposure is done."
      },
      "feedback": {
        "correct": "Yes: the adolescent is the patient, receives the explanation directly, and decides if they want their mom nearby.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m27:aula-02:c1": {
      "prompt": "Which of these is the first choice for keeping a child still?",
      "options": {
        "option:rtg-2026:m27:aula-02:c1:a": "Ask another patient to help hold the child",
        "option:rtg-2026:m27:aula-02:c1:b": "Tighten the strap until the child stops resisting",
        "option:rtg-2026:m27:aula-02:c1:c": "Reassure them and use a facility-approved support",
        "option:rtg-2026:m27:aula-02:c1:d": "Hold the child by hand right from the start"
      },
      "feedback": {
        "correct": "Yes: conversation and an approved positioning aid come before manual holding.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m27:aula-02:c2": {
      "prompt": "Which situation does immobilization never allow?",
      "options": {
        "option:rtg-2026:m27:aula-02:c2:a": "A loose strap across the legs that does not squeeze",
        "option:rtg-2026:m27:aula-02:c2:b": "An approved foam support placed beside the body",
        "option:rtg-2026:m27:aula-02:c2:c": "A protected parent or guardian standing beside the table, out of the beam",
        "option:rtg-2026:m27:aula-02:c2:d": "A chest strap tight enough to shorten breathing"
      },
      "feedback": {
        "correct": "Yes: no aid may interfere with breathing; a tight strap is force.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m27:aula-03:c1": {
      "prompt": "What happens when a field is opened past the region of interest on a child?",
      "options": {
        "option:rtg-2026:m27:aula-03:c1:a": "Extra body parts are exposed unnecessarily",
        "option:rtg-2026:m27:aula-03:c1:b": "The image becomes sharper in the ordered region",
        "option:rtg-2026:m27:aula-03:c1:c": "The chance of repeating the image goes down",
        "option:rtg-2026:m27:aula-03:c1:d": "Positioning aids are no longer needed"
      },
      "feedback": {
        "correct": "Yes: a wide-open field exposes anatomy that the exam order does not include.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m27:aula-03:c2": {
      "prompt": "What defines the region the light field should cover?",
      "options": {
        "option:rtg-2026:m27:aula-03:c2:a": "The student, by estimating on the child",
        "option:rtg-2026:m27:aula-03:c2:b": "The parent or guardian who accompanies the child",
        "option:rtg-2026:m27:aula-03:c2:c": "The exam order and facility protocol",
        "option:rtg-2026:m27:aula-03:c2:d": "The child, based on where they feel sore"
      },
      "feedback": {
        "correct": "Yes: the exam order and facility protocol specify the region, and you collimate to match it.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m27:aula-04:c1": {
      "prompt": "An older adult has trouble hearing. Which approach helps most?",
      "options": {
        "option:rtg-2026:m27:aula-04:c1:a": "Face them, speak slowly, and avoid shouting",
        "option:rtg-2026:m27:aula-04:c1:b": "Speak very loudly from across the room",
        "option:rtg-2026:m27:aula-04:c1:c": "Speak quickly so the exam finishes sooner",
        "option:rtg-2026:m27:aula-04:c1:d": "Talk only to their companion without looking at them"
      },
      "feedback": {
        "correct": "Yes: face the patient, speak slowly without shouting, and confirm they understood.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m27:aula-04:c2": {
      "prompt": "Which room condition increases the fall risk for someone with unsteady balance?",
      "options": {
        "option:rtg-2026:m27:aula-04:c2:a": "A sturdy grab bar mounted beside the receptor",
        "option:rtg-2026:m27:aula-04:c2:b": "A rug with a loose corner along the walkway",
        "option:rtg-2026:m27:aula-04:c2:c": "A bench out of the walkway beside the receptor",
        "option:rtg-2026:m27:aula-04:c2:d": "Good lighting along the path to the receptor"
      },
      "feedback": {
        "correct": "Yes: a loose rug corner can catch a foot and cause a fall.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m27:aula-05:c1": {
      "prompt": "Who decides whether to proceed with, delay, or change an exam for a pregnant patient?",
      "options": {
        "option:rtg-2026:m27:aula-05:c1:a": "The team, following facility protocol",
        "option:rtg-2026:m27:aula-05:c1:b": "The student, after talking with the patient",
        "option:rtg-2026:m27:aula-05:c1:c": "The patient alone right at exposure time",
        "option:rtg-2026:m27:aula-05:c1:d": "The companion, if the patient feels anxious"
      },
      "feedback": {
        "correct": "Yes: the decision belongs to the team under facility protocol.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m27:aula-05:c2": {
      "prompt": "Paula asks whether the exam is safe for her baby. Which response fits a student's role?",
      "options": {
        "option:rtg-2026:m27:aula-05:c2:a": "Guarantee that the exam carries no risk",
        "option:rtg-2026:m27:aula-05:c2:b": "Tell her the exam should be canceled",
        "option:rtg-2026:m27:aula-05:c2:c": "Explain each step and alert the team",
        "option:rtg-2026:m27:aula-05:c2:d": "Change the subject until she forgets"
      },
      "feedback": {
        "correct": "Yes: explain calmly what will happen and bring her question to the team without promising.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m27:aula-06:c1": {
      "prompt": "Which rule applies to all three patient groups in this unit?",
      "options": {
        "option:rtg-2026:m27:aula-06:c1:a": "The student switches the exam whenever it seems better",
        "option:rtg-2026:m27:aula-06:c1:b": "The team decides whether to proceed, delay, or change the exam",
        "option:rtg-2026:m27:aula-06:c1:c": "Contact shielding policy is always the same everywhere",
        "option:rtg-2026:m27:aula-06:c1:d": "Force is the fastest support when someone will not cooperate"
      },
      "feedback": {
        "correct": "Yes: across all three groups, the clinical exam decision belongs to the team.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m27:aula-06:c2": {
      "prompt": "Which pair matches the patient to the right adaptation?",
      "options": {
        "option:rtg-2026:m27:aula-06:c2:a": "Older adult with hearing loss: face them, slow down",
        "option:rtg-2026:m27:aula-06:c2:b": "Toddler: ask a yes-or-no question to begin",
        "option:rtg-2026:m27:aula-06:c2:c": "Pregnant patient: open the field wide just in case",
        "option:rtg-2026:m27:aula-06:c2:d": "Older adult with thin skin: pull by the arm"
      },
      "feedback": {
        "correct": "Yes: facing them and speaking slowly without shouting helps when hearing is reduced.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m27:aula-01": {
      "hook": "Complete the sentence: with an infant, I talk mainly to...",
      "guided": {
        "prompt": "With an infant, who do you talk to mainly, and how?",
        "options": {
          "option:rtg-2026:m27:aula-01:rg:a": "The infant, using long technical explanations",
          "option:rtg-2026:m27:aula-01:rg:b": "Nobody, so the imaging room stays completely quiet",
          "option:rtg-2026:m27:aula-01:rg:c": "The parent or guardian, explaining each step",
          "option:rtg-2026:m27:aula-01:rg:d": "The parent or guardian, but only at the end"
        },
        "feedback": {
          "correct": "Yes: the parent or guardian receives the explanation of every step.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A grandmother wants to come into the room to calm her grandson. How should the student respond?",
        "options": {
          "option:rtg-2026:m27:aula-01:rt:a": "Come in; grandparents can always stay inside.",
          "option:rtg-2026:m27:aula-01:rt:b": "I'll confirm your role and protection with the team.",
          "option:rtg-2026:m27:aula-01:rt:c": "Better wait outside without checking with the team.",
          "option:rtg-2026:m27:aula-01:rt:d": "Come in, but wait until after the first exposure."
        },
        "feedback": {
          "correct": "Yes: anyone staying has their role and protection confirmed with the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m27:aula-02": {
      "hook": "Complete the sentence: if the child keeps moving, I first...",
      "guided": {
        "prompt": "The child keeps moving even with the strap in place. What is the student's first step?",
        "options": {
          "option:rtg-2026:m27:aula-02:rg:a": "Pull the strap tighter until they stop",
          "option:rtg-2026:m27:aula-02:rg:b": "Ask another patient to help hold them",
          "option:rtg-2026:m27:aula-02:rg:c": "Hold the child inside the light field",
          "option:rtg-2026:m27:aula-02:rg:d": "Describe it to the team and wait for guidance"
        },
        "feedback": {
          "correct": "Yes: describe what you see and wait, because the team chooses the aid.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A father wants to hold his child, has no apron on, and puts his hand near the light field. What do you do?",
        "options": {
          "option:rtg-2026:m27:aula-02:rt:a": "Let him, since he is the father and knows his child",
          "option:rtg-2026:m27:aula-02:rt:b": "Alert the team first: lead apron and hands out of the beam",
          "option:rtg-2026:m27:aula-02:rt:c": "Time the exposure quickly so the exam finishes sooner",
          "option:rtg-2026:m27:aula-02:rt:d": "Send him into the hall alone without telling the team"
        },
        "feedback": {
          "correct": "Yes: protective gear and keeping hands out of the beam are confirmed with the team before exposure.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m27:aula-03": {
      "hook": "Complete the sentence: collimate the field to the region of interest and never beyond that...",
      "guided": {
        "prompt": "What is the goal of collimating the field to the region of interest on a child?",
        "options": {
          "option:rtg-2026:m27:aula-03:rg:a": "Keep the child still without using supports",
          "option:rtg-2026:m27:aula-03:rg:b": "Expose only the region included in the order",
          "option:rtg-2026:m27:aula-03:rg:c": "Skip checking the light field before exposure",
          "option:rtg-2026:m27:aula-03:rg:d": "Swap the ordered exam for a shorter one"
        },
        "feedback": {
          "correct": "Yes: tight collimation covers only the region of interest.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Duda opens the field wide \"just in case\" on a child. What do you suggest?",
        "options": {
          "option:rtg-2026:m27:aula-03:rt:a": "Leave it wide, because that is safer",
          "option:rtg-2026:m27:aula-03:rt:b": "Close the field so tight it clips the anatomy",
          "option:rtg-2026:m27:aula-03:rt:c": "Skip checking the light field and expose",
          "option:rtg-2026:m27:aula-03:rt:d": "Collimate the field to the protocol region"
        },
        "feedback": {
          "correct": "Yes: collimate to the region defined by protocol and verify with the light field.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m27:aula-04": {
      "hook": "Complete the sentence: for someone with unsteady balance, keep the walkway clear of...",
      "guided": {
        "prompt": "Which action helps an older adult with unsteady balance?",
        "options": {
          "option:rtg-2026:m27:aula-04:rg:a": "Clear loose rugs and obstacles from the path",
          "option:rtg-2026:m27:aula-04:rg:b": "Ask them to hurry so the exam takes less time",
          "option:rtg-2026:m27:aula-04:rg:c": "Move their support away so they stay independent",
          "option:rtg-2026:m27:aula-04:rg:d": "Leave a loose rug down to cushion the floor"
        },
        "feedback": {
          "correct": "Yes: a clear path with no loose rugs lowers fall risk.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "An older adult with fragile skin needs to shift position on the table. What do you do?",
        "options": {
          "option:rtg-2026:m27:aula-04:rt:a": "Pull them quickly by the arm to save time",
          "option:rtg-2026:m27:aula-04:rt:b": "Tell them to turn over quickly on their own",
          "option:rtg-2026:m27:aula-04:rt:c": "Move them slowly and gently with team help",
          "option:rtg-2026:m27:aula-04:rt:d": "Skip the position change on your own"
        },
        "feedback": {
          "correct": "Yes: moving slowly and gently with team support protects fragile skin.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m27:aula-05": {
      "hook": "Complete the sentence: after the team approves the exam, I keep the abdomen out of the...",
      "guided": {
        "prompt": "After the team approves the exam, what does protecting the abdomen require of positioning and the field?",
        "options": {
          "option:rtg-2026:m27:aula-05:rg:a": "Open the field wide so nothing gets clipped",
          "option:rtg-2026:m27:aula-05:rg:b": "Skip checking the light field at exposure time",
          "option:rtg-2026:m27:aula-05:rg:c": "Keep the abdomen out of the beam with tight collimation",
          "option:rtg-2026:m27:aula-05:rg:d": "Switch the exam if the field looks too large"
        },
        "feedback": {
          "correct": "Yes: proper positioning and tight collimation to the region keep the abdomen out of the beam.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A classmate says she will postpone a pregnant patient's exam as a precaution. What do you point out?",
        "options": {
          "option:rtg-2026:m27:aula-05:rt:a": "Good call; postponing is always the safest choice",
          "option:rtg-2026:m27:aula-05:rt:b": "Postponing is a team decision, not a student's",
          "option:rtg-2026:m27:aula-05:rt:c": "Postponing works only if the patient agrees",
          "option:rtg-2026:m27:aula-05:rt:d": "Swap the exam yourself so she will not delay it"
        },
        "feedback": {
          "correct": "Yes: proceeding, delaying, or changing an exam is always a team decision.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m27:aula-06": {
      "hook": "Complete the sentence: when in doubt, I pause, describe, and...",
      "guided": {
        "prompt": "When you are unsure about one of these patients, what is the student's step?",
        "options": {
          "option:rtg-2026:m27:aula-06:rg:a": "Decide on your own to save time in the room",
          "option:rtg-2026:m27:aula-06:rg:b": "Wait for the concern to pass without telling anyone",
          "option:rtg-2026:m27:aula-06:rg:c": "Pause, describe what you see, and ask the team",
          "option:rtg-2026:m27:aula-06:rg:d": "Go ahead with the exam and note the question later"
        },
        "feedback": {
          "correct": "Yes: pausing, describing, and asking for support is the student's step.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "An infant arrives with their father, who pulls the strap tight \"just to be sure.\" What do you do?",
        "options": {
          "option:rtg-2026:m27:aula-06:rt:a": "Leave it, because the father knows his child best",
          "option:rtg-2026:m27:aula-06:rt:b": "Tighten it more so the infant cannot move at all",
          "option:rtg-2026:m27:aula-06:rt:c": "Ask him to loosen the strap and alert the team",
          "option:rtg-2026:m27:aula-06:rt:d": "Remove the strap and hold the infant without an apron"
        },
        "feedback": {
          "correct": "Yes: loosen it and alert the team, because a strap must never squeeze tightly.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
