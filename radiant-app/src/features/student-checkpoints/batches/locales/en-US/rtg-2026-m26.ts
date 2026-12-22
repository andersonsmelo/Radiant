// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M26_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m26",
  "unitId": "unit:rtg-2026:m26",
  "contentVersion": "rtg-2026-m26-v1",
  "locale": "en-US",
  "materialSha256": "669820e6525d20561c96b2e956bc775ab3da84934ed8e591846415563c376b9e",
  "presentation": {
    "title": "Contrast Studies and Fluoroscopy",
    "description": "Follow barium and iodinated contrast in the body, name the fluoroscopy chain, see how pulsed fluoro and last-image hold change exposure, learn where to stand in the room, and follow GI and urinary exams.",
    "unitTitle": "Contrast Studies and Fluoroscopy",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Contrast Studies and Fluoroscopy."
    }
  },
  "activities": {
    "activity:rtg-2026:m26:aula-01": {
      "step:rtg-2026:m26:aula-01:abertura": {
        "kind": "presentation",
        "title": "Two Agents, Two Paths",
        "body": "Today you will learn to trace where each contrast agent, barium or iodinated contrast, travels in the body.",
        "dialogue": {
          "setting": "Clinical training site fluoroscopy room",
          "lines": [
            {
              "text": "Today we have one barium exam and another with IV contrast. Aren't they all the same contrast?"
            },
            {
              "text": "Not at all. Each agent enters a different way and takes a different path through the body."
            },
            {
              "text": "Let's trace each one on the diagram. Where does it enter, where does it go, and how does it leave?"
            }
          ]
        }
      },
      "step:rtg-2026:m26:aula-01:conceito": {
        "kind": "presentation",
        "title": "Two agents, two paths",
        "body": "Two contrast agents are used in x-ray imaging. Barium, given by mouth or enema, fills the digestive tract and leaves in the stool. Iodinated contrast usually enters a vein, travels in the blood, and is filtered by the kidneys into the ureters and bladder. In angiograms it also enters an artery, and some exams give it by mouth or enema. Yellow and blue here are diagram conventions, not real contrast colors.",
        "keyPoints": [
          "Barium: by mouth or enema, fills the digestive tract, and leaves in the stool.",
          "IV iodinated contrast: travels through the blood and kidneys into the urinary tract.",
          "The facility defines which contrast agent each exam uses."
        ]
      },
      "interaction:rtg-2026:m26:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the patient prep and contrast unit, what was your role regarding an exam's contrast agent?",
        "help": "Think about what you can do without choosing, prescribing, or administering contrast.",
        "feedback": {
          "correct": "You verify and communicate; the clinical team decides on and administers contrast.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the patient prep and contrast unit, what was your role regarding an exam's contrast agent?",
        "options": {
          "option:rtg-2026:m26:aula-01:i1:a": {
            "label": "Choose the contrast agent that best fits the patient.",
            "explanation": "Choosing the agent is the facility's decision, not yours. Review the limits of your role."
          },
          "option:rtg-2026:m26:aula-01:i1:b": {
            "label": "Administer the contrast whenever the team is busy.",
            "explanation": "Administering contrast is not a student task. Check again what belongs in your role."
          },
          "option:rtg-2026:m26:aula-01:i1:c": {
            "label": "Check exam prep and report anything that does not match.",
            "explanation": "You verify and communicate; the clinical team decides on and administers contrast."
          },
          "option:rtg-2026:m26:aula-01:i1:d": {
            "label": "Prescribe the dose after reading the imaging order.",
            "explanation": "Prescribing belongs to the physician on the team. Review who makes each decision."
          }
        }
      },
      "interaction:rtg-2026:m26:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each statement into the contrast agent it describes.",
        "help": "One agent is swallowed; the other enters through a vein.",
        "feedback": {
          "correct": "You separated the agent that travels through the digestive tract from the one that passes through the blood and kidneys.",
          "incorrect": "Ask yourself for each item: does the contrast stay inside the digestive tract or travel through the blood and kidneys?"
        },
        "prompt": "Sort each statement into the contrast agent it describes.",
        "categories": {
          "group:rtg-2026:m26:aula-01:i2:a": "Barium",
          "group:rtg-2026:m26:aula-01:i2:b": "IV iodinated contrast"
        },
        "items": {
          "item:rtg-2026:m26:aula-01:i2:3": "Swallowed by the patient",
          "item:rtg-2026:m26:aula-01:i2:1": "Fills the inside of the digestive tract",
          "item:rtg-2026:m26:aula-01:i2:5": "Fills the kidneys, ureters, and bladder",
          "item:rtg-2026:m26:aula-01:i2:2": "Enters by enema during a colon study",
          "item:rtg-2026:m26:aula-01:i2:4": "Travels through the blood to the kidneys"
        }
      },
      "interaction:rtg-2026:m26:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each body region to the contrast agent and route used in this lesson's studies.",
        "help": "Start with the agent that is swallowed and the one that enters through the rectum.",
        "feedback": {
          "correct": "Each region is matched to the contrast agent and route that fill it.",
          "incorrect": "Reread the concept: barium goes by mouth or enema; iodinated contrast usually travels through the bloodstream."
        },
        "prompt": "Match each body region to the contrast agent and route used in this lesson's studies.",
        "pairs": {
          "pair:rtg-2026:m26:aula-01:i3:1": {
            "left": "Esophagus, stomach, and duodenum",
            "right": "Swallowed barium"
          },
          "pair:rtg-2026:m26:aula-01:i3:2": {
            "left": "Colon and rectum",
            "right": "Barium by rectal enema"
          },
          "pair:rtg-2026:m26:aula-01:i3:3": {
            "left": "Kidneys, ureters, and bladder",
            "right": "IV iodinated contrast filtered by the kidneys"
          },
          "pair:rtg-2026:m26:aula-01:i3:4": {
            "left": "Blood vessels during an angiogram",
            "right": "Iodinated contrast in a vein or artery"
          }
        }
      },
      "interaction:rtg-2026:m26:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about the two contrast agents.",
        "help": "Think about which of the two agents is swallowed.",
        "feedback": {
          "correct": "You distinguished both the entry route and the exit route of each agent.",
          "incorrect": "Revisit the concept: barium follows the digestive tract, while IV iodinated contrast passes through the kidneys."
        },
        "prompt": "Judge each statement about the two contrast agents.",
        "statements": {
          "statement:rtg-2026:m26:aula-01:i4:1": {
            "text": "Barium fills the digestive tract from inside and leaves in the stool.",
            "explanation": "True: barium travels through the digestive tract and is expelled in the stool."
          },
          "statement:rtg-2026:m26:aula-01:i4:2": {
            "text": "Barium is injected into a vein to fill the digestive tract.",
            "explanation": "False: barium is given by mouth or enema, never into a vein."
          },
          "statement:rtg-2026:m26:aula-01:i4:3": {
            "text": "Swallowed barium is filtered by the kidneys before leaving the body.",
            "explanation": "False: barium stays inside the digestive tract and leaves in the stool; IV iodinated contrast passes through the kidneys."
          },
          "statement:rtg-2026:m26:aula-01:i4:4": {
            "text": "IV iodinated contrast that fills the bladder passed through the kidneys first.",
            "explanation": "True: injected into a vein, iodinated contrast is filtered by the kidneys and flows down the ureters."
          }
        }
      },
      "interaction:rtg-2026:m26:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Two days after her barium study, Ms. Marta calls the clinic because her stool looks pale. What can you share within your role?",
        "help": "Think about how barium exits the body.",
        "feedback": {
          "correct": "That's right: barium passes out in the stool and can make it light-colored for a few days.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Two days after her barium study, Ms. Marta calls the clinic because her stool looks pale. What can you share within your role?",
        "options": {
          "option:rtg-2026:m26:aula-01:i5:a": {
            "label": "Barium leaves in the stool and can turn it pale for a few days.",
            "explanation": "That's right: barium passes out in the stool and can make it light-colored for a few days."
          },
          "option:rtg-2026:m26:aula-01:i5:b": {
            "label": "That color shows the contrast was filtered through her kidneys.",
            "explanation": "Barium does not pass through the kidneys; it leaves in the stool. Review barium's path."
          },
          "option:rtg-2026:m26:aula-01:i5:c": {
            "label": "The exam must be repeated because the barium stayed inside.",
            "explanation": "Pale stool by itself does not mean repeating the exam. Review how barium leaves the body."
          },
          "option:rtg-2026:m26:aula-01:i5:d": {
            "label": "Barium never changes the color of stool after an exam.",
            "explanation": "It can make stool pale for a few days. Check again how barium exits the body."
          }
        }
      },
      "step:rtg-2026:m26:aula-01:fecho": {
        "kind": "presentation",
        "title": "Two paths through the body",
        "body": "You can now explain that barium travels inside the digestive tract and leaves in the stool, while IV iodinated contrast moves through the blood and kidneys. The facility decides which agent is used for each exam.",
        "dialogue": {
          "lines": [
            {
              "text": "Knowing the path helps you understand the exam. Choosing the contrast agent stays with the facility."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m26:aula-02": {
      "step:rtg-2026:m26:aula-02:abertura": {
        "kind": "presentation",
        "title": "The Fluoroscopy Chain",
        "body": "Today you will learn to name the tube, receptor, monitor, and foot pedal and explain what each one does.",
        "dialogue": {
          "setting": "Fluoroscopy room, clinical training site",
          "lines": [
            {
              "text": "This is fluoroscopy: a real-time x-ray video shown live on the screen."
            },
            {
              "text": "X-ray video? Wait, what actually makes the video, the tube or the screen?"
            },
            {
              "text": "Each part has a specific job in the chain. Let's find every piece on the diagram."
            }
          ]
        }
      },
      "step:rtg-2026:m26:aula-02:conceito": {
        "kind": "presentation",
        "title": "Four parts in the chain",
        "body": "In fluoroscopy, the x-ray tube emits the beam, which passes through the table and the patient. On the opposite side, the image receptor captures what passed through and turns it into a signal. The monitor displays that signal as live video, almost instantaneously. The foot pedal stays with the operator and triggers the beam; the foot goes on the pedal only while watching the monitor. In this layout, the tube sits under the table and the receptor sits above the patient. In the order taught here, the chain runs from the foot pedal to the image.",
        "keyPoints": [
          "The tube emits, the receptor captures, and the monitor displays.",
          "The foot pedal stays with the operator and triggers the beam.",
          "In this layout, the tube is under the table and the receptor is above."
        ]
      },
      "interaction:rtg-2026:m26:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the radiography chain, which part sits beyond the patient and records the beam that passes through?",
        "help": "Think of the component that receives the beam opposite the x-ray tube.",
        "feedback": {
          "correct": "That's right: the detector receives the beam and records the image.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the radiography chain, which part sits beyond the patient and records the beam that passes through?",
        "options": {
          "option:rtg-2026:m26:aula-02:i1:a": {
            "label": "The tube, which both emits and records.",
            "explanation": "The tube only emits the beam. Review which component records the image."
          },
          "option:rtg-2026:m26:aula-02:i1:b": {
            "label": "The detector.",
            "explanation": "That's right: the detector receives the beam and records the image."
          },
          "option:rtg-2026:m26:aula-02:i1:c": {
            "label": "The collimator, which shapes the field.",
            "explanation": "The collimator limits the field but does not record the image. Review the imaging chain."
          },
          "option:rtg-2026:m26:aula-02:i1:d": {
            "label": "The generator, which supplies voltage.",
            "explanation": "The generator powers the tube and does not record the image. Check again."
          }
        }
      },
      "interaction:rtg-2026:m26:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label the four parts of the chain by tapping a card and then its matching point.",
        "help": "Follow the yellow cone: where does it begin and where does it end?",
        "feedback": {
          "correct": "Every component is in its proper place along the chain.",
          "incorrect": "At least one label is on the wrong spot: remember the beam starts below and travels upward."
        },
        "prompt": "Label the four parts of the chain by tapping a card and then its matching point.",
        "points": {
          "point:rtg-2026:m26:aula-02:i2:1": "under the tabletop, the box where the yellow cone starts",
          "point:rtg-2026:m26:aula-02:i2:2": "up top, the wide housing positioned above the patient",
          "point:rtg-2026:m26:aula-02:i2:3": "on the right, the display screen mounted on a tall stand",
          "point:rtg-2026:m26:aula-02:i2:4": "on the floor, the small switch near the operator's shoes"
        },
        "labels": {
          "label:rtg-2026:m26:aula-02:i2:2": "Receptor",
          "label:rtg-2026:m26:aula-02:i2:3": "Monitor",
          "label:rtg-2026:m26:aula-02:i2:1": "Tube",
          "label:rtg-2026:m26:aula-02:i2:4": "Foot pedal"
        }
      },
      "interaction:rtg-2026:m26:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: In the order taught in this lesson, arrange the path of the beam from foot pedal to image.",
        "help": "First something triggers the beam; last, someone views the image.",
        "feedback": {
          "correct": "From foot pedal to displayed image, the whole chain is in order.",
          "incorrect": "Start with what turns the beam on and finish with what displays the image."
        },
        "prompt": "In the order taught in this lesson, arrange the path of the beam from foot pedal to image.",
        "items": {
          "item:rtg-2026:m26:aula-02:i3:5": "The monitor displays the live video image",
          "item:rtg-2026:m26:aula-02:i3:2": "The tube emits the beam",
          "item:rtg-2026:m26:aula-02:i3:3": "The beam passes through the table and the patient",
          "item:rtg-2026:m26:aula-02:i3:1": "The operator presses the foot pedal",
          "item:rtg-2026:m26:aula-02:i3:4": "The receptor captures the transmitted beam"
        }
      },
      "interaction:rtg-2026:m26:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each function by when it happens along the fluoroscopy chain.",
        "help": "The beam leaves from one side and is captured on the other.",
        "feedback": {
          "correct": "You separated what happens before the patient from what happens after.",
          "incorrect": "Trace the chain: triggering and emitting happen before the beam reaches the patient; capturing and displaying come after."
        },
        "prompt": "Sort each function by when it happens along the fluoroscopy chain.",
        "categories": {
          "group:rtg-2026:m26:aula-02:i4:a": "Before the beam crosses the patient",
          "group:rtg-2026:m26:aula-02:i4:b": "After the beam crosses the patient"
        },
        "items": {
          "item:rtg-2026:m26:aula-02:i4:4": "Displays the live video",
          "item:rtg-2026:m26:aula-02:i4:2": "Triggers beam emission",
          "item:rtg-2026:m26:aula-02:i4:1": "Emits the x-ray beam",
          "item:rtg-2026:m26:aula-02:i4:3": "Captures what passed through"
        }
      },
      "interaction:rtg-2026:m26:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Mr. Jorge is lying on the table and wants to know how the unit works. Answer as a student, staying within your role.",
        "help": "Think about which part emits the beam and which one only displays the image.",
        "feedback": {
          "correct": "You explained the chain within your role: the monitor displays, the tube emits, and the operator controls the foot pedal.",
          "incorrect": "Review the chain: the tube emits, the receptor captures, the monitor displays, and the operator controls the pedal."
        },
        "prompt": "Mr. Jorge is lying on the table and wants to know how the unit works. Answer as a student, staying within your role.",
        "name": "Mr. Jorge",
        "turns": {
          "turn:rtg-2026:m26:aula-02:i5:1": {
            "line": "Excuse me, is that screen what sends radiation toward me?",
            "options": {
              "option:rtg-2026:m26:aula-02:i5:1a": {
                "label": "The screen only displays; the beam comes from the tube under the table.",
                "reply": "Oh, so the screen is just showing a video of what passes through my body."
              },
              "option:rtg-2026:m26:aula-02:i5:1b": {
                "label": "Yes, the screen also emits radiation, just much less than the tube does.",
                "reply": "Much less... so a little bit still comes from the screen?"
              },
              "option:rtg-2026:m26:aula-02:i5:1c": {
                "label": "The receptor above you is what actually emits the beam toward the table.",
                "reply": "The part on top? I thought that piece just watched from above."
              }
            }
          },
          "turn:rtg-2026:m26:aula-02:i5:2": {
            "line": "And who decides when the beam turns on?",
            "options": {
              "option:rtg-2026:m26:aula-02:i5:2a": {
                "label": "The machine turns itself on automatically the moment you shift on the table.",
                "reply": "All by itself? Then I'd better stay completely still."
              },
              "option:rtg-2026:m26:aula-02:i5:2b": {
                "label": "The monitor runs the beam and switches it on whenever it wants a fresh view.",
                "reply": "The screen runs it? I had no idea the display was in charge."
              },
              "option:rtg-2026:m26:aula-02:i5:2c": {
                "label": "The operator presses the foot pedal, following the facility's protocol.",
                "reply": "Got it, so there is always someone controlling the pedal."
              }
            }
          }
        }
      },
      "step:rtg-2026:m26:aula-02:fecho": {
        "kind": "presentation",
        "title": "The chain in order",
        "body": "You can now name the tube, receptor, monitor, and foot pedal and state each part's job: the tube emits, the receptor captures, the monitor displays, and the operator triggers the beam with the foot pedal.",
        "dialogue": {
          "lines": [
            {
              "text": "Once you know what each part does, the fluoroscopy room stops feeling like a mystery."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m26:aula-03": {
      "step:rtg-2026:m26:aula-03:abertura": {
        "kind": "presentation",
        "title": "Pulsing and Holding the Image",
        "body": "Today you will learn to explain how pulsed fluoroscopy, last-image hold, and pedal time affect exposure.",
        "dialogue": {
          "setting": "Fluoroscopy room, clinical training site",
          "lines": [
            {
              "text": "The image froze on the screen. Did the machine just lock up?"
            },
            {
              "text": "It didn't freeze: that's last-image hold. And the beam can run in pulses instead of staying on nonstop."
            },
            {
              "text": "Look at the diagram: how does the beam change, and what does the screen keep?"
            }
          ]
        }
      },
      "step:rtg-2026:m26:aula-03:conceito": {
        "kind": "presentation",
        "title": "Pulses, last-image hold, and time",
        "body": "In continuous fluoroscopy, the beam stays on without a break. Time runs horizontally; beam-on runs vertically. In pulsed fluoroscopy, short pulses alternate with beam-off pauses: fewer pulses per second mean less exposure. Last-image hold keeps the final frame on screen for review without new exposure. Less beam-on time means less exposure, so the operator presses the pedal only while watching the monitor. Some exams, such as swallow studies, need more pulses.",
        "keyPoints": [
          "Pulsed fluoro: beam-off pauses sit between pulses.",
          "Last-image hold: lets you review without another exposure.",
          "Less beam-on time means less exposure."
        ]
      },
      "interaction:rtg-2026:m26:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous lesson, which part of the chain displays live video for the operator?",
        "help": "Think about the part the operator looks at.",
        "feedback": {
          "correct": "That's right: the monitor displays the captured signal as live video.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous lesson, which part of the chain displays live video for the operator?",
        "options": {
          "option:rtg-2026:m26:aula-03:i1:a": {
            "label": "The tube, under the table.",
            "explanation": "The tube emits the beam. Review which part displays the image."
          },
          "option:rtg-2026:m26:aula-03:i1:b": {
            "label": "The receptor, above the patient.",
            "explanation": "The receptor captures the transmitted beam. Check again."
          },
          "option:rtg-2026:m26:aula-03:i1:c": {
            "label": "The monitor.",
            "explanation": "That's right: the monitor displays the captured signal as live video."
          },
          "option:rtg-2026:m26:aula-03:i1:d": {
            "label": "The foot pedal, on the floor.",
            "explanation": "The foot pedal turns the beam on. Review which part displays the video."
          }
        }
      },
      "interaction:rtg-2026:m26:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about pulsed fluoroscopy.",
        "help": "Think about what happens between two consecutive pulses.",
        "feedback": {
          "correct": "You separated the pulse from the pause and saw how pulse rate affects exposure.",
          "incorrect": "Revisit the concept: pulsed fluoroscopy has beam-off pauses, and fewer pulses per second reduce exposure."
        },
        "prompt": "Judge each statement about pulsed fluoroscopy.",
        "statements": {
          "statement:rtg-2026:m26:aula-03:i2:1": {
            "text": "In pulsed fluoroscopy, beam-off pauses occur between pulses.",
            "explanation": "True: the beam fires in short pulses with beam-off pauses between them."
          },
          "statement:rtg-2026:m26:aula-03:i2:2": {
            "text": "Pulsing means making the same continuous beam stronger, with no pauses.",
            "explanation": "False: pulsing turns the beam on in brief pulses with pauses, not stronger nonstop."
          },
          "statement:rtg-2026:m26:aula-03:i2:3": {
            "text": "Fewer pulses per second tend to lower exposure.",
            "explanation": "True: spacing pulses farther apart leaves less total beam-on time."
          },
          "statement:rtg-2026:m26:aula-03:i2:4": {
            "text": "Pulsed fluoroscopy keeps the beam turned on during the pauses.",
            "explanation": "False: the beam is off during the pauses, and that is what lowers exposure."
          }
        }
      },
      "interaction:rtg-2026:m26:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Rapid round: Mark true or false for each statement about pulses, last-image hold, and beam-on time.",
        "help": "Read each statement carefully and ask whether the beam is on.",
        "feedback": {
          "correct": "You kept the pace and separated what lowers exposure from what does not.",
          "incorrect": "Check the feedback on each item: pauses, last-image hold, and beam-on time each work in their own way."
        },
        "prompt": "Mark true or false for each statement about pulses, last-image hold, and beam-on time.",
        "statements": {
          "statement:rtg-2026:m26:aula-03:i3:1": {
            "text": "Last-image hold can be reviewed with no new beam.",
            "explanation": "True: with the beam off, the held image stays on screen for review."
          },
          "statement:rtg-2026:m26:aula-03:i3:2": {
            "text": "Fewer pulses per second increase patient exposure.",
            "explanation": "False: fewer pulses per second mean less beam-on time, so exposure drops."
          },
          "statement:rtg-2026:m26:aula-03:i3:3": {
            "text": "Less beam-on time means less exposure.",
            "explanation": "True: shorter beam-on time directly lowers exposure."
          },
          "statement:rtg-2026:m26:aula-03:i3:4": {
            "text": "A swallow study may require more pulses per second.",
            "explanation": "True: some exams, such as swallow studies, need higher pulse rates."
          },
          "statement:rtg-2026:m26:aula-03:i3:5": {
            "text": "Reviewing a held image requires a fresh exposure.",
            "explanation": "False: a held image can be reviewed on the monitor without another exposure."
          },
          "statement:rtg-2026:m26:aula-03:i3:6": {
            "text": "The pulse rate per second is the same for every exam.",
            "explanation": "False: the setting varies by exam, and the facility defines the rate."
          }
        }
      },
      "interaction:rtg-2026:m26:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: Select every measure that reduces patient exposure, based on this lesson.",
        "help": "Look for actions that shorten the time the beam stays on.",
        "feedback": {
          "correct": "You selected what lowers beam-on time and left out what increases it.",
          "incorrect": "Ask for each option: does it cut down beam-on time or add to it?"
        },
        "prompt": "Select every measure that reduces patient exposure, based on this lesson.",
        "options": {
          "option:rtg-2026:m26:aula-03:i4:a": {
            "label": "Keeping a foot on the pedal while talking instead of watching",
            "explanation": "Pressing the pedal keeps the beam on: talking with the pedal down only adds exposure."
          },
          "option:rtg-2026:m26:aula-03:i4:b": {
            "label": "Reviewing last-image hold instead of stepping on the pedal again",
            "explanation": "Last-image hold lets you review without another exposure, saving dose."
          },
          "option:rtg-2026:m26:aula-03:i4:c": {
            "label": "Reducing total beam-on time",
            "explanation": "Less beam-on time means less exposure."
          },
          "option:rtg-2026:m26:aula-03:i4:d": {
            "label": "Pressing the pedal extra times to make the screen sharper",
            "explanation": "Pressing more often adds beam-on time rather than reducing exposure."
          },
          "option:rtg-2026:m26:aula-03:i4:e": {
            "label": "Beam-off pauses between pulses in pulsed fluoroscopy",
            "explanation": "Pauses keep the beam off between pulses, which reduces exposure."
          }
        }
      },
      "interaction:rtg-2026:m26:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: During Mr. Jorge's swallow study, the team uses more pulses per second than in a stomach study. Duda looks puzzled. Which explanation matches this lesson?",
        "help": "Think about the fast motion a swallow study needs to capture.",
        "feedback": {
          "correct": "That's right: exams like swallow studies need more pulses, and the facility sets the rate.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "During Mr. Jorge's swallow study, the team uses more pulses per second than in a stomach study. Duda looks puzzled. Which explanation matches this lesson?",
        "options": {
          "option:rtg-2026:m26:aula-03:i5:a": {
            "label": "Fewer pulses lower exposure, but some exams need more.",
            "explanation": "That's right: exams like swallow studies need more pulses, and the facility sets the rate."
          },
          "option:rtg-2026:m26:aula-03:i5:b": {
            "label": "The team made a mistake: higher pulse rates are never appropriate.",
            "explanation": "Some studies, such as swallow studies, need more pulses. Revisit the concept."
          },
          "option:rtg-2026:m26:aula-03:i5:c": {
            "label": "More pulses keep the beam turned off for longer intervals.",
            "explanation": "More pulses mean more beam-on time, not less. Check again."
          },
          "option:rtg-2026:m26:aula-03:i5:d": {
            "label": "The pulse rate per second stays identical across all exams.",
            "explanation": "Pulse rate varies with the study, and the facility defines the setting. Review the concept."
          }
        }
      },
      "step:rtg-2026:m26:aula-03:fecho": {
        "kind": "presentation",
        "title": "Pulses, held images, and time",
        "body": "You can now explain that pulsed fluoroscopy adds beam-off pauses, last-image hold allows review without a new exposure, and shorter beam-on time means lower exposure.",
        "dialogue": {
          "lines": [
            {
              "text": "Saving dose comes from small habits repeated every time a foot touches the pedal."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m26:aula-04": {
      "step:rtg-2026:m26:aula-04:abertura": {
        "kind": "presentation",
        "title": "Where to Stand in the Room",
        "body": "Today you will learn to pinpoint where scatter is strongest and which barriers and distances protect the team.",
        "dialogue": {
          "setting": "Fluoroscopy room with the beam active",
          "lines": [
            {
              "text": "I'll stand right up against the table on the tube side so I can see the patient better."
            },
            {
              "text": "Hold on. Where does the radiation reaching us actually come from when the beam is on?"
            },
            {
              "text": "Let's check where it comes from and where it hits hardest."
            }
          ]
        }
      },
      "step:rtg-2026:m26:aula-04:conceito": {
        "kind": "presentation",
        "title": "Scatter and barriers",
        "body": "In fluoroscopy, most radiation reaching the team is scatter radiation leaving the patient. With the tube under the table, scatter is strongest on the tube side at leg level and weaker above the table. Barriers add together: lead apron, thyroid shield, table-side lead drape, and protective barrier. Distance also helps: in this model, the reading drops with the square of the distance, so doubling distance leaves one quarter. Staff wear what facility policy specifies, and students stand where supervision directs.",
        "keyPoints": [
          "Scatter leaves the patient and is strongest on the tube side.",
          "Lead apron, thyroid shield, table drape, and barrier add to distance.",
          "Weaker does not mean zero: upper-body shielding still matters."
        ]
      },
      "interaction:rtg-2026:m26:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the dosimetry unit, you used a point-source model. What happens to the reading when distance doubles?",
        "help": "Think of the square of the distance, which applies in this model.",
        "feedback": {
          "correct": "That's right: in this model, doubling distance leaves one quarter of the reading.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the dosimetry unit, you used a point-source model. What happens to the reading when distance doubles?",
        "options": {
          "option:rtg-2026:m26:aula-04:i1:a": {
            "label": "It drops to one quarter of the earlier reading.",
            "explanation": "That's right: in this model, doubling distance leaves one quarter of the reading."
          },
          "option:rtg-2026:m26:aula-04:i1:b": {
            "label": "It drops to one half of the earlier reading.",
            "explanation": "Cutting in half belongs to shielding layers, not distance. Review the inverse-square relationship."
          },
          "option:rtg-2026:m26:aula-04:i1:c": {
            "label": "It doubles because radiation spreads out more.",
            "explanation": "The reading decreases as distance increases. Check again."
          },
          "option:rtg-2026:m26:aula-04:i1:d": {
            "label": "It stays the same because the beam is unchanged.",
            "explanation": "The reading changes with distance. Review the model."
          }
        }
      },
      "interaction:rtg-2026:m26:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Adjust the control: In this model, scatter leaves the patient like a point source. Starting from 1 m, find the smallest step back on the grid that already drops the reading below half.",
        "help": "Square how many times the distance grew and see if the result exceeds 2.",
        "feedback": {
          "correct": "That's right: in this model, stepping from 1 m to 1.5 m already drops the reading below half, to about 44%.",
          "incorrect": "Not quite: compare each step's reading with half and stop at the first step that falls below it."
        },
        "prompt": "In this model, scatter leaves the patient like a point source. Starting from 1 m, find the smallest step back on the grid that already drops the reading below half.",
        "hints": {
          "tooLow": "At 1 m the reading is still at 100%: take the first step back.",
          "tooHigh": "Here the reading is well below half, but it is not the smallest step: move back in by one step."
        }
      },
      "interaction:rtg-2026:m26:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Spot the risks: With the beam on, tap every region in the diagram reached by scatter coming from the patient.",
        "help": "Follow each ray leaving the patient until it ends.",
        "feedback": {
          "correct": "You flagged where scatter arrives and left out the areas protected by distance and barriers.",
          "incorrect": "Look at the diagram again: tap where the rays reach a body part or open space, not areas shielded behind barriers."
        },
        "prompt": "With the beam on, tap every region in the diagram reached by scatter coming from the patient.",
        "regions": {
          "region:rtg-2026:m26:aula-04:i3:1": {
            "label": "Operator's legs behind the table drape",
            "explanation": "In the diagram, the heavy rays stop at the table-side lead drape between the table and the operator, so they do not reach the legs."
          },
          "region:rtg-2026:m26:aula-04:i3:2": {
            "label": "Below the table on the tube side",
            "explanation": "The thick rays pass right through there: with the tube under the table, scatter is strongest at leg height."
          },
          "region:rtg-2026:m26:aula-04:i3:3": {
            "label": "Person standing behind the barrier",
            "explanation": "In the diagram no rays reach that spot: distance and the protective barrier greatly cut down what arrives there."
          },
          "region:rtg-2026:m26:aula-04:i3:4": {
            "label": "Operator's neck",
            "explanation": "The thinner upper rays still reach the neck: weaker does not mean zero, which is why the thyroid shield exists."
          }
        }
      },
      "interaction:rtg-2026:m26:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: Select every measure that reduces scatter reaching the team, based on this lesson.",
        "help": "Distance and barriers reduce exposure; moving closer or skipping shielding does not.",
        "feedback": {
          "correct": "You selected distance and barriers and left out moving closer to the source or skipping protection.",
          "incorrect": "Ask for each item: does it add distance or block scatter, or does it increase exposure?"
        },
        "prompt": "Select every measure that reduces scatter reaching the team, based on this lesson.",
        "options": {
          "option:rtg-2026:m26:aula-04:i4:a": {
            "label": "Standing next to the tube to see better while wearing an apron",
            "explanation": "Scatter is strongest near the tube, and an apron alone does not offset that. Stand where supervision directs."
          },
          "option:rtg-2026:m26:aula-04:i4:b": {
            "label": "Increasing distance from the patient when supervision allows",
            "explanation": "Distance cuts scatter: in this model, doubling distance leaves one quarter of the reading."
          },
          "option:rtg-2026:m26:aula-04:i4:c": {
            "label": "Wearing the lead apron and thyroid shield specified by the facility",
            "explanation": "Wearable barriers shield the torso and neck where scatter arrives."
          },
          "option:rtg-2026:m26:aula-04:i4:d": {
            "label": "Skipping the thyroid shield because scatter above the table is weaker",
            "explanation": "Weaker does not mean zero: the thyroid shield still applies per facility policy."
          },
          "option:rtg-2026:m26:aula-04:i4:e": {
            "label": "Standing behind the protective barrier when supervision directs",
            "explanation": "A protective barrier greatly reduces the scatter reaching anyone behind it."
          }
        }
      },
      "interaction:rtg-2026:m26:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda is wearing a lead apron and asks where to stand. Reply as a fellow student.",
        "help": "Think about who sets your position and what the thyroid shield protects.",
        "feedback": {
          "correct": "You confirmed where to stand with supervision and kept the thyroid shield on even where scatter is weaker.",
          "incorrect": "Revisit the lesson: supervision sets where you stand, and weaker never means zero."
        },
        "prompt": "Duda is wearing a lead apron and asks where to stand. Reply as a fellow student.",
        "turns": {
          "turn:rtg-2026:m26:aula-04:i5:1": {
            "line": "I'll stand right up against the table on the tube side to see the patient better. Sound okay?",
            "options": {
              "option:rtg-2026:m26:aula-04:i5:1a": {
                "label": "Let's check where supervision directs us and use the facility's barriers.",
                "reply": "Sounds good, I'll ask Prof. Lia where I should stand."
              },
              "option:rtg-2026:m26:aula-04:i5:1b": {
                "label": "Go ahead, wearing a lead apron works the same anywhere in the imaging room.",
                "reply": "Then I'll just stay tight against the table."
              },
              "option:rtg-2026:m26:aula-04:i5:1c": {
                "label": "Go ahead, scatter is identical everywhere in the room, so it doesn't matter.",
                "reply": "The same everywhere? That makes things easy."
              }
            }
          },
          "turn:rtg-2026:m26:aula-04:i5:2": {
            "line": "Scatter above the table is weaker. Can I skip the thyroid shield today?",
            "options": {
              "option:rtg-2026:m26:aula-04:i5:2a": {
                "label": "Sure, if the exam is brief, because nothing reaches your neck in a short run.",
                "reply": "Then I'll skip it today since this exam is quick."
              },
              "option:rtg-2026:m26:aula-04:i5:2b": {
                "label": "No: weaker is not zero, and facility policy sets the shield.",
                "reply": "Okay, I'll put on the thyroid shield before we go in."
              },
              "option:rtg-2026:m26:aula-04:i5:2c": {
                "label": "Sure, because the thyroid shield only blocks scatter from under the table.",
                "reply": "Only from underneath? Good to know, I'll leave it off."
              }
            }
          }
        }
      },
      "step:rtg-2026:m26:aula-04:fecho": {
        "kind": "presentation",
        "title": "Distance and barriers",
        "body": "You can now point out that scatter is strongest on the tube side and remember that lead apron, thyroid shield, table drape, protective barrier, and distance all add up. Supervision directs where you stand.",
        "dialogue": {
          "lines": [
            {
              "text": "Knowing where radiation comes from is the first step to choosing where not to stand."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m26:aula-05": {
      "step:rtg-2026:m26:aula-05:abertura": {
        "kind": "presentation",
        "title": "Contrast Studies of the GI Tract",
        "body": "Today you will learn to order the path of swallowed barium and identify your role in checking exam prep.",
        "dialogue": {
          "setting": "Fluoroscopy room, stomach study",
          "lines": [
            {
              "text": "Am I drinking that thick, chalky liquid? I heard you can watch it go down on the screen.",
              "name": "Mr. Jorge"
            },
            {
              "text": "You sure can. The radiologist watches the barium on the monitor as you drink it."
            },
            {
              "text": "What about fasting and prep? Who checks all of that?"
            },
            {
              "text": "Let's trace the barium and see which steps belong to you."
            }
          ]
        }
      },
      "step:rtg-2026:m26:aula-05:conceito": {
        "kind": "presentation",
        "title": "Barium pathway and prep",
        "body": "In an upper GI series, the patient drinks barium, which travels through the esophagus and stomach into the duodenum while the radiologist watches on screen. The table tilts, and images are taken once barium coats the tract. In a colon study, barium flows by gravity through a small tube in the rectum as the patient turns into several positions, and afterward the patient expels what remains. Prep, such as fasting or bowel cleansing, comes from the protocol: you check whether it was done and alert the team if not.",
        "keyPoints": [
          "Swallowed barium: esophagus, stomach, and duodenum.",
          "Colon study: rectal tube and multiple body positions.",
          "Prep comes from the protocol; you verify and notify the team."
        ]
      },
      "interaction:rtg-2026:m26:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the first lesson, how does barium given by mouth or enema leave the body?",
        "help": "Think about where barium traveled inside the body.",
        "feedback": {
          "correct": "That's right: barium is expelled in the stool.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the first lesson, how does barium given by mouth or enema leave the body?",
        "options": {
          "option:rtg-2026:m26:aula-05:i1:a": {
            "label": "In the urine, through the kidneys.",
            "explanation": "That is the path of IV iodinated contrast. Review barium."
          },
          "option:rtg-2026:m26:aula-05:i1:b": {
            "label": "In sweat throughout the day.",
            "explanation": "Barium does not leave in sweat. Check again."
          },
          "option:rtg-2026:m26:aula-05:i1:c": {
            "label": "By breathing it out as a gas.",
            "explanation": "Barium is not exhaled. Review its exit route."
          },
          "option:rtg-2026:m26:aula-05:i1:d": {
            "label": "In the stool.",
            "explanation": "That's right: barium is expelled in the stool."
          }
        }
      },
      "interaction:rtg-2026:m26:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: In an upper GI series, barium travels down the esophagus. Tap the next organ it enters.",
        "help": "Follow the tube running down from the neck: what does it open into?",
        "feedback": {
          "correct": "That's right: after the esophagus, barium enters the stomach and continues into the duodenum.",
          "incorrect": "That is not the next stop for swallowed barium: follow the path downward from the esophagus."
        },
        "prompt": "In an upper GI series, barium travels down the esophagus. Tap the next organ it enters.",
        "regions": {
          "region:rtg-2026:m26:aula-05:i2:1": "Liver",
          "region:rtg-2026:m26:aula-05:i2:2": "Stomach",
          "region:rtg-2026:m26:aula-05:i2:3": "Small intestine",
          "region:rtg-2026:m26:aula-05:i2:4": "Large intestine"
        }
      },
      "interaction:rtg-2026:m26:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: In the order taught in this lesson, arrange the path of swallowed barium.",
        "help": "Barium follows the same path as swallowed food.",
        "feedback": {
          "correct": "Barium moved down in order, from mouth to duodenum.",
          "incorrect": "Follow the liquid downward, from the mouth to the start of the small intestine."
        },
        "prompt": "In the order taught in this lesson, arrange the path of swallowed barium.",
        "items": {
          "item:rtg-2026:m26:aula-05:i3:2": "Esophagus",
          "item:rtg-2026:m26:aula-05:i3:3": "Stomach",
          "item:rtg-2026:m26:aula-05:i3:4": "Duodenum, the start of the small intestine",
          "item:rtg-2026:m26:aula-05:i3:1": "Mouth, as the patient drinks"
        }
      },
      "interaction:rtg-2026:m26:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each action by who owns it in a GI contrast study.",
        "help": "You verify and report; choosing and defining belong to the facility.",
        "feedback": {
          "correct": "You separated what you verify and report from what the protocol and team define.",
          "incorrect": "Ask for each action: do you verify and communicate it, or does it set the prep and contrast?"
        },
        "prompt": "Sort each action by who owns it in a GI contrast study.",
        "categories": {
          "group:rtg-2026:m26:aula-05:i4:a": "Your responsibility",
          "group:rtg-2026:m26:aula-05:i4:b": "Protocol or team"
        },
        "items": {
          "item:rtg-2026:m26:aula-05:i4:2": "Notify colleagues if prep was incomplete",
          "item:rtg-2026:m26:aula-05:i4:3": "Set fasting and bowel-cleansing rules",
          "item:rtg-2026:m26:aula-05:i4:1": "Check with the patient whether prep was done",
          "item:rtg-2026:m26:aula-05:i4:4": "Choose the exam's contrast agent",
          "item:rtg-2026:m26:aula-05:i4:5": "Decide which barium mix and volume to give"
        }
      },
      "interaction:rtg-2026:m26:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about a barium colon study.",
        "help": "Think about how barium enters the body in each study.",
        "feedback": {
          "correct": "You distinguished the colon study from the upper GI series.",
          "incorrect": "Revisit the concept: in a colon study, barium enters via a rectal tube and the patient changes positions several times."
        },
        "prompt": "Judge each statement about a barium colon study.",
        "statements": {
          "statement:rtg-2026:m26:aula-05:i5:1": {
            "text": "In a colon study, barium enters through a small rectal tube.",
            "explanation": "True: a small tube placed in the rectum lets barium flow in by gravity."
          },
          "statement:rtg-2026:m26:aula-05:i5:2": {
            "text": "The patient turns and is repositioned several times during the study.",
            "explanation": "True: repositioning lets the team view the colon from different angles."
          },
          "statement:rtg-2026:m26:aula-05:i5:3": {
            "text": "At the end, the patient expels the remaining barium.",
            "explanation": "True: most drains back through the tube, and the patient expels the rest in the restroom."
          },
          "statement:rtg-2026:m26:aula-05:i5:4": {
            "text": "In a stomach study, barium enters through a tube placed in the rectum.",
            "explanation": "False: barium is swallowed for a stomach study; a rectal tube is used for a colon study."
          }
        }
      },
      "step:rtg-2026:m26:aula-05:fecho": {
        "kind": "presentation",
        "title": "Pathway and prep",
        "body": "You can now order the path of swallowed barium from mouth to duodenum, distinguish a colon study, and explain that prep comes from the protocol while you verify and alert the team.",
        "dialogue": {
          "lines": [
            {
              "text": "Prep is part of the exam. Checking it carefully is what prevents repeat studies."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m26:aula-06": {
      "step:rtg-2026:m26:aula-06:abertura": {
        "kind": "presentation",
        "title": "The Urinary Tract and the Team",
        "body": "Today you will learn to follow the phases of a urinary study and report what you observe without interpreting the image.",
        "dialogue": {
          "setting": "Fluoroscopy room, urinary study",
          "lines": [
            {
              "text": "Are they putting contrast in my vein and then having me urinate in the middle of the exam?",
              "name": "Ms. Marta"
            },
            {
              "text": "Possibly, and the team will let you know the exact right moment to go."
            },
            {
              "text": "Let's follow the phases of the study and practice what you say to her."
            }
          ]
        }
      },
      "step:rtg-2026:m26:aula-06:conceito": {
        "kind": "presentation",
        "title": "Phases of a urinary study",
        "body": "In urography, an initial abdominal image checks the area; then iodinated contrast enters a vein and is filtered by the kidneys. Serial images track contrast moving through the kidneys, ureters, and bladder. Once the bladder is full, the patient voids, and a final image shows the empty bladder. In a voiding cystourethrogram, contrast enters the bladder through a catheter, with images captured during filling and voiding. The radiologist interprets the images; you report what the patient says and what you observe, without interpreting.",
        "keyPoints": [
          "Urography: initial image, IV contrast, serial images, and post-void image.",
          "Voiding cystourethrogram: catheter, filling, and voiding.",
          "The radiologist interprets the images."
        ]
      },
      "interaction:rtg-2026:m26:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the patient prep unit, a patient tells you before urography that they had a contrast reaction in an earlier exam. What do you do?",
        "help": "Remember safety screening: you document and communicate.",
        "feedback": {
          "correct": "That's right: document it and alert the team to evaluate before proceeding.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the patient prep unit, a patient tells you before urography that they had a contrast reaction in an earlier exam. What do you do?",
        "options": {
          "option:rtg-2026:m26:aula-06:i1:a": {
            "label": "Continue the exam and mention it later at shift change.",
            "explanation": "Safety information must be reported before continuing. Review safety screening."
          },
          "option:rtg-2026:m26:aula-06:i1:b": {
            "label": "Note their exact words and alert the team before going on.",
            "explanation": "That's right: document it and alert the team to evaluate before proceeding."
          },
          "option:rtg-2026:m26:aula-06:i1:c": {
            "label": "Decide the exam is canceled and tell the patient to leave.",
            "explanation": "Making that decision is not your role: the clinical team evaluates. Check again."
          },
          "option:rtg-2026:m26:aula-06:i1:d": {
            "label": "Write down that there was no reaction so nobody worries.",
            "explanation": "Recording something different hides vital information. Review documentation rules."
          }
        }
      },
      "interaction:rtg-2026:m26:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: In the order taught in this lesson, arrange the phases of urography.",
        "help": "Contrast appears only after the injection, and the empty bladder comes last.",
        "feedback": {
          "correct": "Every phase is in order, from the initial image to the post-void image.",
          "incorrect": "Start with the non-contrast image and finish with the empty bladder."
        },
        "prompt": "In the order taught in this lesson, arrange the phases of urography.",
        "items": {
          "item:rtg-2026:m26:aula-06:i2:4": "Patient voids once the bladder is full",
          "item:rtg-2026:m26:aula-06:i2:2": "Iodinated contrast injected into a vein",
          "item:rtg-2026:m26:aula-06:i2:3": "Serial images as contrast moves through the urinary tract",
          "item:rtg-2026:m26:aula-06:i2:1": "Initial abdominal image without contrast",
          "item:rtg-2026:m26:aula-06:i2:5": "Final image showing the empty bladder"
        }
      },
      "interaction:rtg-2026:m26:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: During the voiding phase of a voiding cystourethrogram, contrast leaves the bladder. Tap the structure it passes through.",
        "help": "Look for the narrow channel exiting the base of the bladder.",
        "feedback": {
          "correct": "That's right: during voiding, contrast leaves the bladder through the urethra.",
          "incorrect": "That structure is not the bladder's exit channel: look for the tube leading out of it."
        },
        "prompt": "During the voiding phase of a voiding cystourethrogram, contrast leaves the bladder. Tap the structure it passes through.",
        "regions": {
          "region:rtg-2026:m26:aula-06:i3:1": "Patient's right ureter",
          "region:rtg-2026:m26:aula-06:i3:2": "Patient's left ureter",
          "region:rtg-2026:m26:aula-06:i3:3": "Bladder",
          "region:rtg-2026:m26:aula-06:i3:4": "Urethra"
        }
      },
      "interaction:rtg-2026:m26:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Ms. Marta is having a urinary study and asks you two questions. Answer as a student, staying within your role.",
        "help": "Think about what you decide versus what you simply communicate.",
        "feedback": {
          "correct": "You alerted the team about voiding timing and left image interpretation to the radiologist.",
          "incorrect": "Revisit the lesson: the team coordinates when to void, and the radiologist interprets the images."
        },
        "prompt": "Ms. Marta is having a urinary study and asks you two questions. Answer as a student, staying within your role.",
        "name": "Ms. Marta",
        "turns": {
          "turn:rtg-2026:m26:aula-06:i4:1": {
            "line": "I really need to urinate. Can I go to the restroom now?",
            "options": {
              "option:rtg-2026:m26:aula-06:i4:1a": {
                "label": "I'll let the team know, and they'll tell you the right time to go.",
                "reply": "Okay, I'll wait here. Please hurry if you can, though!"
              },
              "option:rtg-2026:m26:aula-06:i4:1b": {
                "label": "Go ahead now, the machine can wait until you get back without any issue.",
                "reply": "Great, then I'll head to the restroom real quick."
              },
              "option:rtg-2026:m26:aula-06:i4:1c": {
                "label": "Just hold it on your own as long as you can without mentioning it to anyone.",
                "reply": "Without telling anyone? It's getting really hard to hold."
              }
            }
          },
          "turn:rtg-2026:m26:aula-06:i4:2": {
            "line": "Did you see anything on the image? Is everything okay with me?",
            "options": {
              "option:rtg-2026:m26:aula-06:i4:2a": {
                "label": "From what I saw on the screen, everything looks normal, so you can relax and head home.",
                "reply": "Whew, what a relief. Who confirms that for me officially?"
              },
              "option:rtg-2026:m26:aula-06:i4:2b": {
                "label": "The radiologist reviews the images, and the report goes to your ordering provider.",
                "reply": "I see. Then I'll wait for the results from my doctor."
              },
              "option:rtg-2026:m26:aula-06:i4:2c": {
                "label": "I spotted a small shadow in your bladder, though those usually clear up on their own.",
                "reply": "A shadow? Oh no, what does that mean?"
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m26:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about a voiding cystourethrogram.",
        "help": "Think about how contrast enters the body in each study.",
        "feedback": {
          "correct": "You separated the voiding cystourethrogram route from urography and kept your role distinct from the radiologist's.",
          "incorrect": "Revisit the concept: in a voiding cystourethrogram, contrast goes through a catheter, and interpretation belongs to the radiologist."
        },
        "prompt": "Judge each statement about a voiding cystourethrogram.",
        "statements": {
          "statement:rtg-2026:m26:aula-06:i5:1": {
            "text": "In a voiding cystourethrogram, contrast enters the bladder via a catheter.",
            "explanation": "True: a thin catheter passes through the urethra into the bladder to deliver contrast."
          },
          "statement:rtg-2026:m26:aula-06:i5:2": {
            "text": "In a voiding cystourethrogram, contrast is injected into an arm vein.",
            "explanation": "False: IV injection belongs to urography. In a voiding cystourethrogram, contrast enters the bladder through a catheter."
          },
          "statement:rtg-2026:m26:aula-06:i5:3": {
            "text": "Images are captured both as the bladder fills and during voiding.",
            "explanation": "True: images are taken while the bladder fills and again as it empties."
          },
          "statement:rtg-2026:m26:aula-06:i5:4": {
            "text": "The student tells the patient what the images show.",
            "explanation": "False: the radiologist interprets the images; the student reports observations."
          }
        }
      },
      "step:rtg-2026:m26:aula-06:fecho": {
        "kind": "presentation",
        "title": "Phases and communication",
        "body": "You can now follow the phases of urography and a voiding cystourethrogram, trace where contrast travels, and report what the patient says and what you observe while leaving image interpretation to the radiologist.",
        "dialogue": {
          "lines": [
            {
              "text": "Describing what you observe clearly is valuable. Giving image results is not part of your role."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m26:aula-01:c1": {
      "prompt": "Mr. Jorge is going to swallow contrast for a stomach study. Which agent is it and where does it go?",
      "options": {
        "option:rtg-2026:m26:aula-01:c1:a": "Barium, which fills the digestive tract and leaves in stool.",
        "option:rtg-2026:m26:aula-01:c1:b": "Iodinated contrast, which travels in the blood to the kidneys.",
        "option:rtg-2026:m26:aula-01:c1:c": "Iodinated contrast, which fills only the bladder after filtration.",
        "option:rtg-2026:m26:aula-01:c1:d": "Barium, which is injected and eliminated in the urine."
      },
      "feedback": {
        "correct": "That's right: swallowed barium travels through the digestive tract.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m26:aula-01:c2": {
      "prompt": "Before contrast fills the bladder during urography, where does it pass first?",
      "options": {
        "option:rtg-2026:m26:aula-01:c2:a": "Through the esophagus and stomach, just like barium.",
        "option:rtg-2026:m26:aula-01:c2:b": "Through the colon, entering via a tube in the rectum.",
        "option:rtg-2026:m26:aula-01:c2:c": "Through the lungs, which send it down to the bladder.",
        "option:rtg-2026:m26:aula-01:c2:d": "Through the bloodstream and kidneys, which filter it."
      },
      "feedback": {
        "correct": "That's right: injected into a vein, iodinated contrast is filtered by the kidneys.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m26:aula-02:c1": {
      "prompt": "Duda points to the housing under the table that emits the beam. Which part of the chain is that?",
      "options": {
        "option:rtg-2026:m26:aula-02:c1:a": "The receptor, above the patient.",
        "option:rtg-2026:m26:aula-02:c1:b": "The tube.",
        "option:rtg-2026:m26:aula-02:c1:c": "The monitor, beside the table.",
        "option:rtg-2026:m26:aula-02:c1:d": "The foot pedal, on the floor."
      },
      "feedback": {
        "correct": "That's right: the x-ray tube emits the beam.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m26:aula-02:c2": {
      "prompt": "In fluoroscopy, what does the monitor do?",
      "options": {
        "option:rtg-2026:m26:aula-02:c2:a": "Emits the beam that passes through the patient.",
        "option:rtg-2026:m26:aula-02:c2:b": "Captures the beam after it leaves the patient.",
        "option:rtg-2026:m26:aula-02:c2:c": "Displays live video of what the receptor captured.",
        "option:rtg-2026:m26:aula-02:c2:d": "Triggers the x-ray beam."
      },
      "feedback": {
        "correct": "That's right: the monitor shows the captured signal as live video.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m26:aula-03:c1": {
      "prompt": "In pulsed fluoroscopy, what happens to the beam between one pulse and the next?",
      "options": {
        "option:rtg-2026:m26:aula-03:c1:a": "It turns off during a pause.",
        "option:rtg-2026:m26:aula-03:c1:b": "It stays on, just at lower intensity.",
        "option:rtg-2026:m26:aula-03:c1:c": "It stays on and gets stronger to compensate.",
        "option:rtg-2026:m26:aula-03:c1:d": "It switches sides and comes from the receptor."
      },
      "feedback": {
        "correct": "That's right: beam-off pauses sit between pulses.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m26:aula-03:c2": {
      "prompt": "The team wants another look at the final image from the study. How can they view it without a new exposure?",
      "options": {
        "option:rtg-2026:m26:aula-03:c2:a": "Keep the beam on until everyone finishes looking.",
        "option:rtg-2026:m26:aula-03:c2:b": "Power the entire unit off and turn it back on.",
        "option:rtg-2026:m26:aula-03:c2:c": "Review the final frame kept by last-image hold.",
        "option:rtg-2026:m26:aula-03:c2:d": "Have the monitor emit a weaker beam instead."
      },
      "feedback": {
        "correct": "That's right: it stays on the monitor for review without another exposure.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m26:aula-04:c1": {
      "prompt": "With the tube under the table, in which area is scatter strongest?",
      "options": {
        "option:rtg-2026:m26:aula-04:c1:a": "On the receptor side, at head height.",
        "option:rtg-2026:m26:aula-04:c1:b": "Evenly spread across the whole room.",
        "option:rtg-2026:m26:aula-04:c1:c": "Behind the protective barrier, away from the patient.",
        "option:rtg-2026:m26:aula-04:c1:d": "On the tube side, at leg height."
      },
      "feedback": {
        "correct": "That's right: scatter is strongest there and weaker above the table.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m26:aula-04:c2": {
      "prompt": "Which of these is a barrier between the team and scatter radiation?",
      "options": {
        "option:rtg-2026:m26:aula-04:c2:a": "The operator's foot pedal.",
        "option:rtg-2026:m26:aula-04:c2:b": "The table-side lead drape.",
        "option:rtg-2026:m26:aula-04:c2:c": "The display monitor.",
        "option:rtg-2026:m26:aula-04:c2:d": "The pulse rate per second."
      },
      "feedback": {
        "correct": "That's right: the lead drape attached to the side of the table blocks scatter headed toward the legs.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m26:aula-05:c1": {
      "prompt": "In a colon study, how does barium enter the body?",
      "options": {
        "option:rtg-2026:m26:aula-05:c1:a": "Through a small rectal tube by gravity.",
        "option:rtg-2026:m26:aula-05:c1:b": "Swallowed by mouth, just like in a stomach study.",
        "option:rtg-2026:m26:aula-05:c1:c": "Injected into a vein in the arm.",
        "option:rtg-2026:m26:aula-05:c1:d": "Inhaled through a breathing mask."
      },
      "feedback": {
        "correct": "That's right: a small tube in the rectum lets barium flow in by gravity.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m26:aula-05:c2": {
      "prompt": "Mr. Jorge asks who decides the bowel cleansing prep for his colon study. How do you respond?",
      "options": {
        "option:rtg-2026:m26:aula-05:c2:a": "I decide based on whatever you prefer that day.",
        "option:rtg-2026:m26:aula-05:c2:b": "You decide on your own when you arrive for the exam.",
        "option:rtg-2026:m26:aula-05:c2:c": "The protocol sets it; I verify what was completed.",
        "option:rtg-2026:m26:aula-05:c2:d": "No cleansing is needed, you just show up for the exam."
      },
      "feedback": {
        "correct": "That's right: prep comes from the protocol, and you verify and report.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m26:aula-06:c1": {
      "prompt": "In urography, what does the patient do after the bladder fills with contrast?",
      "options": {
        "option:rtg-2026:m26:aula-06:c1:a": "Drinks more water so the final image shows a fuller bladder.",
        "option:rtg-2026:m26:aula-06:c1:b": "Voids, and then a final image shows the empty bladder.",
        "option:rtg-2026:m26:aula-06:c1:c": "Swallows barium and waits for it to travel downward.",
        "option:rtg-2026:m26:aula-06:c1:d": "Receives a second IV injection to restart the series."
      },
      "feedback": {
        "correct": "That's right: the patient voids, and a final image shows the empty bladder.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m26:aula-06:c2": {
      "prompt": "During which two phases are images captured in a voiding cystourethrogram?",
      "options": {
        "option:rtg-2026:m26:aula-06:c2:a": "During IV injection and as contrast leaves in the stool.",
        "option:rtg-2026:m26:aula-06:c2:b": "Only before contrast enters, with none taken afterward.",
        "option:rtg-2026:m26:aula-06:c2:c": "In the esophagus and then the stomach, one after another.",
        "option:rtg-2026:m26:aula-06:c2:d": "During bladder filling and during voiding."
      },
      "feedback": {
        "correct": "That's right: images are captured as the bladder fills and as it empties.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m26:aula-01": {
      "hook": "Fill in the blanks: barium fills the ... tract and leaves in the ...",
      "guided": {
        "prompt": "How does swallowed barium leave the body?",
        "options": {
          "option:rtg-2026:m26:aula-01:rg:a": "In the urine, after passing the kidneys.",
          "option:rtg-2026:m26:aula-01:rg:b": "In the stool.",
          "option:rtg-2026:m26:aula-01:rg:c": "In the air the patient exhales.",
          "option:rtg-2026:m26:aula-01:rg:d": "It remains in the body permanently."
        },
        "feedback": {
          "correct": "That's right: barium is expelled in the stool.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A classmate says iodinated contrast can only be given through a vein. How do you correct that?",
        "options": {
          "option:rtg-2026:m26:aula-01:rt:a": "It can only be given by enema, never through a vein.",
          "option:rtg-2026:m26:aula-01:rt:b": "It can only be given into an artery, never by mouth.",
          "option:rtg-2026:m26:aula-01:rt:c": "Some exams give iodinated contrast by mouth or enema.",
          "option:rtg-2026:m26:aula-01:rt:d": "Nothing to correct: it is always given only in a vein."
        },
        "feedback": {
          "correct": "That's right: iodinated contrast can also be given orally or rectally in some exams.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m26:aula-02": {
      "hook": "Fill in the blanks: the beam leaves the ... and is captured by the ...",
      "guided": {
        "prompt": "In this lesson's layout, where does the beam come from?",
        "options": {
          "option:rtg-2026:m26:aula-02:rg:a": "The monitor, beside the table.",
          "option:rtg-2026:m26:aula-02:rg:b": "The receptor, above the patient.",
          "option:rtg-2026:m26:aula-02:rg:c": "The foot pedal, on the floor.",
          "option:rtg-2026:m26:aula-02:rg:d": "The tube, under the table."
        },
        "feedback": {
          "correct": "That's right: the tube sits under the table and directs the beam upward.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A classmate says the receptor triggers the beam. How do you correct that?",
        "options": {
          "option:rtg-2026:m26:aula-02:rt:a": "The receptor only captures; the tube emits it.",
          "option:rtg-2026:m26:aula-02:rt:b": "Nothing to fix: the receptor triggers the beam.",
          "option:rtg-2026:m26:aula-02:rt:c": "The receptor emits a weaker x-ray beam.",
          "option:rtg-2026:m26:aula-02:rt:d": "The monitor is what triggers the beam."
        },
        "feedback": {
          "correct": "That's right: the receptor captures what passed through the patient.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m26:aula-03": {
      "hook": "Fill in the blank: less beam-on time means ... exposure.",
      "guided": {
        "prompt": "According to this lesson, what happens to exposure when beam-on time is shorter?",
        "options": {
          "option:rtg-2026:m26:aula-03:rg:a": "It increases because the image looks less sharp.",
          "option:rtg-2026:m26:aula-03:rg:b": "It decreases.",
          "option:rtg-2026:m26:aula-03:rg:c": "It stays unchanged.",
          "option:rtg-2026:m26:aula-03:rg:d": "It doubles with every pause."
        },
        "feedback": {
          "correct": "That's right: less beam-on time means less exposure.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In a training room, the team discusses a still image on the monitor without making a new exposure. Which explanation fits?",
        "options": {
          "option:rtg-2026:m26:aula-03:rt:a": "The beam is still on, and nobody noticed.",
          "option:rtg-2026:m26:aula-03:rt:b": "The monitor stores the frame and emits a beam.",
          "option:rtg-2026:m26:aula-03:rt:c": "It is a pause waiting for the next pulse.",
          "option:rtg-2026:m26:aula-03:rt:d": "It is last-image hold staying on screen."
        },
        "feedback": {
          "correct": "That's right: last-image hold stays on screen without a new beam.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m26:aula-04": {
      "hook": "Fill in the blanks: scatter leaves the ... and is strongest on the ... side.",
      "guided": {
        "prompt": "Which item protects the operator's neck where scatter still arrives?",
        "options": {
          "option:rtg-2026:m26:aula-04:rg:a": "The table-side lead drape.",
          "option:rtg-2026:m26:aula-04:rg:b": "The operator's foot pedal.",
          "option:rtg-2026:m26:aula-04:rg:c": "The thyroid shield.",
          "option:rtg-2026:m26:aula-04:rg:d": "The display monitor."
        },
        "feedback": {
          "correct": "That's right: it shields the neck and thyroid.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Duda plans to stand 1 m from the table, and Prof. Lia suggests 2 m. In the model, how does the reading change?",
        "options": {
          "option:rtg-2026:m26:aula-04:rt:a": "It drops to one quarter of the 1 m reading.",
          "option:rtg-2026:m26:aula-04:rt:b": "It drops to one half of the 1 m reading.",
          "option:rtg-2026:m26:aula-04:rt:c": "It stays identical because the beam is the same.",
          "option:rtg-2026:m26:aula-04:rt:d": "It doubles because the area is wider."
        },
        "feedback": {
          "correct": "That's right: doubling distance leaves one quarter of the reading in this model.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m26:aula-05": {
      "hook": "Fill in the blank: swallowed barium travels down the esophagus and enters the ...",
      "guided": {
        "prompt": "In an upper GI series, which structure comes right after the esophagus?",
        "options": {
          "option:rtg-2026:m26:aula-05:rg:a": "The liver, sitting beside it.",
          "option:rtg-2026:m26:aula-05:rg:b": "The stomach.",
          "option:rtg-2026:m26:aula-05:rg:c": "The colon, framing the abdomen.",
          "option:rtg-2026:m26:aula-05:rg:d": "The bladder, in the pelvis."
        },
        "feedback": {
          "correct": "That's right: after the esophagus, barium enters the stomach.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Duda says that in a stomach study, barium enters through a rectal tube. How do you correct that?",
        "options": {
          "option:rtg-2026:m26:aula-05:rt:a": "It is swallowed; a rectal tube is for a colon study.",
          "option:rtg-2026:m26:aula-05:rt:b": "Nothing to fix: stomach studies also use a tube.",
          "option:rtg-2026:m26:aula-05:rt:c": "It is injected into a vein, but only for the stomach.",
          "option:rtg-2026:m26:aula-05:rt:d": "It is inhaled through a mask before the exam starts."
        },
        "feedback": {
          "correct": "That's right: barium for a stomach study is swallowed.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m26:aula-06": {
      "hook": "Fill in the blanks: in urography, contrast enters a ... and the ... filter it.",
      "guided": {
        "prompt": "How does iodinated contrast enter the body in urography?",
        "options": {
          "option:rtg-2026:m26:aula-06:rg:a": "Through a vein.",
          "option:rtg-2026:m26:aula-06:rg:b": "By mouth, swallowed like barium.",
          "option:rtg-2026:m26:aula-06:rg:c": "Through a small tube in the rectum.",
          "option:rtg-2026:m26:aula-06:rg:d": "Through a catheter straight into the bladder."
        },
        "feedback": {
          "correct": "That's right: it is injected into a vein and filtered by the kidneys.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "After urography, Mr. Jorge asks whether his exam showed anything bad. What should you answer?",
        "options": {
          "option:rtg-2026:m26:aula-06:rt:a": "The image looked normal based on what you saw on screen.",
          "option:rtg-2026:m26:aula-06:rt:b": "He can stop worrying because these exams are almost always normal.",
          "option:rtg-2026:m26:aula-06:rt:c": "The radiologist reviews the images and sends the report to his doctor.",
          "option:rtg-2026:m26:aula-06:rt:d": "The image showed something, and you will explain it later."
        },
        "feedback": {
          "correct": "That's right: you do not interpret; the radiologist reviews the images.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
