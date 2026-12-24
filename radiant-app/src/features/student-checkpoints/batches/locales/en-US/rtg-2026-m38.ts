// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M38_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m38",
  "unitId": "unit:rtg-2026:m38",
  "contentVersion": "rtg-2026-m38-v1",
  "locale": "en-US",
  "materialSha256": "44debdc98e7063e671c3a74984ab236dc62aad9d2901bf3c29ed6a5f1b4fd05f",
  "presentation": {
    "title": "Equipment history",
    "description": "Follow a device from inventory to documented release and calculate downtime.",
    "unitTitle": "Equipment history",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Equipment history."
    }
  },
  "activities": {
    "activity:rtg-2026:m38:aula-01": {
      "step:rtg-2026:m38:aula-01:abertura": {
        "kind": "presentation",
        "title": "One asset, one record",
        "body": "Today you will learn to distinguish an asset key from model and location.",
        "dialogue": {
          "setting": "Inventory",
          "lines": [
            {
              "text": "Two identical devices share the room."
            },
            {
              "text": "Compare asset tags."
            }
          ]
        }
      },
      "step:rtg-2026:m38:aula-01:conceito": {
        "kind": "presentation",
        "title": "One asset, one record",
        "body": "A model may repeat and a room may change. A stable key links each device to its own service events. Check the physical tag against the inventory before adding an event to the history.",
        "keyPoints": [
          "Unique tags distinguish identical devices.",
          "Two devices of one design can share a model."
        ]
      },
      "interaction:rtg-2026:m38:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Which field distinguishes identical devices in one room?",
        "help": "Find the unique inventory code.",
        "feedback": {
          "correct": "Unique tags distinguish identical devices.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which field distinguishes identical devices in one room?",
        "options": {
          "option:rtg-2026:m38:aula-01:i1:a": {
            "label": "The asset key",
            "explanation": "Unique tags distinguish identical devices."
          },
          "option:rtg-2026:m38:aula-01:i1:b": {
            "label": "The model",
            "explanation": "The designation may repeat in a batch."
          },
          "option:rtg-2026:m38:aula-01:i1:c": {
            "label": "Location",
            "explanation": "A room indicates current position."
          },
          "option:rtg-2026:m38:aula-01:i1:d": {
            "label": "Service history",
            "explanation": "Service entries follow the device."
          }
        }
      },
      "interaction:rtg-2026:m38:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: How can Duda identify a device with a worn tag?",
        "help": "One room can hold many devices.",
        "feedback": {
          "correct": "Identity requires inventory confirmation.",
          "incorrect": "Picking the nearest device mixes histories."
        },
        "prompt": "How can Duda identify a device with a worn tag?",
        "turns": {
          "turn:rtg-2026:m38:aula-01:i2:1": {
            "line": "Use the nearest?",
            "options": {
              "option:rtg-2026:m38:aula-01:i2:1a": {
                "label": "Pick by distance.",
                "reply": "Both are nearby."
              },
              "option:rtg-2026:m38:aula-01:i2:1b": {
                "label": "Check the key.",
                "reply": "One digit is gone."
              }
            }
          },
          "turn:rtg-2026:m38:aula-01:i2:2": {
            "line": "Guess the digit?",
            "options": {
              "option:rtg-2026:m38:aula-01:i2:2a": {
                "label": "Ask for help.",
                "reply": "I'll call the lead."
              },
              "option:rtg-2026:m38:aula-01:i2:2b": {
                "label": "Fill it by sequence.",
                "reply": "Two choices fit."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m38:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: What does each room inventory column tell you?",
        "help": "Separate identity from position.",
        "feedback": {
          "correct": "The code remains through a move.",
          "incorrect": "A model may appear in multiple rows."
        },
        "prompt": "What does each room inventory column tell you?",
        "pairs": {
          "pair:rtg-2026:m38:aula-01:i3:1": {
            "left": "Location",
            "right": "indicates where to look"
          },
          "pair:rtg-2026:m38:aula-01:i3:2": {
            "left": "The model",
            "right": "groups similar devices"
          },
          "pair:rtg-2026:m38:aula-01:i3:3": {
            "left": "The asset key",
            "right": "identifies one device"
          },
          "pair:rtg-2026:m38:aula-01:i3:4": {
            "left": "Service history",
            "right": "collects interventions"
          }
        }
      },
      "interaction:rtg-2026:m38:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: What completes the lookup tag for one specific device?",
        "help": "Both share model and room.",
        "feedback": {
          "correct": "The code distinguishes both items.",
          "incorrect": "Current position may change tomorrow."
        },
        "prompt": "What completes the lookup tag for one specific device?",
        "segments": [
          "To find a single record use ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m38:aula-01:i4:2": "the common model",
          "token:rtg-2026:m38:aula-01:i4:1": "the unique key",
          "token:rtg-2026:m38:aula-01:i4:3": "the shared room"
        }
      },
      "interaction:rtg-2026:m38:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: How do you log a service visit starting with the tag?",
        "help": "Lookup requires reading the code.",
        "feedback": {
          "correct": "Entry follows asset confirmation.",
          "incorrect": "Logging early may affect the neighbor."
        },
        "prompt": "How do you log a service visit starting with the tag?",
        "items": {
          "item:rtg-2026:m38:aula-01:i5:3": "Confirm retrieved record",
          "item:rtg-2026:m38:aula-01:i5:2": "Look up that code",
          "item:rtg-2026:m38:aula-01:i5:1": "Read tag",
          "item:rtg-2026:m38:aula-01:i5:4": "Add event to record"
        }
      },
      "step:rtg-2026:m38:aula-01:fecho": {
        "kind": "presentation",
        "title": "Inventory",
        "body": "Before recording a visit, compare the key with the tag even if you recognize the model from afar."
      }
    },
    "activity:rtg-2026:m38:aula-02": {
      "step:rtg-2026:m38:aula-02:abertura": {
        "kind": "presentation",
        "title": "A room change",
        "body": "Today you will learn to update location without losing prior records.",
        "dialogue": {
          "setting": "Internal transfer",
          "lines": [
            {
              "text": "The device moved wings."
            },
            {
              "text": "Did the record follow?"
            }
          ]
        }
      },
      "step:rtg-2026:m38:aula-02:conceito": {
        "kind": "presentation",
        "title": "A room change",
        "body": "When moving a device, log origin, destination and date in the history linked to its existing asset key. Confirm arrival before updating current location and retain service entries from the previous room.",
        "keyPoints": [
          "The former location explains departure.",
          "Receipt confirms where to find the device now."
        ]
      },
      "interaction:rtg-2026:m38:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Which field retrieves the room the device left?",
        "help": "Go back to the route start.",
        "feedback": {
          "correct": "The former location explains departure.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which field retrieves the room the device left?",
        "options": {
          "option:rtg-2026:m38:aula-02:i1:a": {
            "label": "The permanent asset key",
            "explanation": "One code joins old and new visits."
          },
          "option:rtg-2026:m38:aula-02:i1:b": {
            "label": "The origin",
            "explanation": "The former location explains departure."
          },
          "option:rtg-2026:m38:aula-02:i1:c": {
            "label": "The confirmed destination",
            "explanation": "Arrival establishes where to look now."
          },
          "option:rtg-2026:m38:aula-02:i1:d": {
            "label": "The transfer date",
            "explanation": "The day separates stays in each room."
          }
        }
      },
      "interaction:rtg-2026:m38:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Which field changes when arrival is confirmed?",
        "help": "It is still the same device.",
        "feedback": {
          "correct": "The new room guides future searches.",
          "incorrect": "Changing keys would split prior visits."
        },
        "prompt": "Which field changes when arrival is confirmed?",
        "segments": [
          "After arrival update ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m38:aula-02:i2:3": "the original model",
          "token:rtg-2026:m38:aula-02:i2:1": "location",
          "token:rtg-2026:m38:aula-02:i2:2": "the permanent key"
        }
      },
      "interaction:rtg-2026:m38:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: How do you log a move from departure to checking the updated record?",
        "help": "Wait for the receiving unit.",
        "feedback": {
          "correct": "The update reflects observed arrival.",
          "incorrect": "Planned destinations can change in transit."
        },
        "prompt": "How do you log a move from departure to checking the updated record?",
        "items": {
          "item:rtg-2026:m38:aula-02:i3:1": "Log departure",
          "item:rtg-2026:m38:aula-02:i3:4": "Check updated record",
          "item:rtg-2026:m38:aula-02:i3:2": "Confirm receipt",
          "item:rtg-2026:m38:aula-02:i3:3": "Update room in record"
        }
      },
      "interaction:rtg-2026:m38:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda opened a new record in the new wing. How can continuity be preserved?",
        "help": "Check whether the device changed.",
        "feedback": {
          "correct": "A move preserves asset identity.",
          "incorrect": "Duplicating records fragments inspections."
        },
        "prompt": "Duda opened a new record in the new wing. How can continuity be preserved?",
        "turns": {
          "turn:rtg-2026:m38:aula-02:i4:1": {
            "line": "Create a new code?",
            "options": {
              "option:rtg-2026:m38:aula-02:i4:1a": {
                "label": "Keep it.",
                "reply": "I found the history."
              },
              "option:rtg-2026:m38:aula-02:i4:1b": {
                "label": "Number by wing.",
                "reply": "Dates disappeared."
              }
            }
          },
          "turn:rtg-2026:m38:aula-02:i4:2": {
            "line": "Erase the old room?",
            "options": {
              "option:rtg-2026:m38:aula-02:i4:2a": {
                "label": "Delete all references.",
                "reply": "The route vanished."
              },
              "option:rtg-2026:m38:aula-02:i4:2b": {
                "label": "Log origin.",
                "reply": "It's in the move log."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m38:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: What does each transfer record field explain?",
        "help": "Separate time, place and identity.",
        "feedback": {
          "correct": "History allows route reconstruction.",
          "incorrect": "Dates place moves while keys link visits."
        },
        "prompt": "What does each transfer record field explain?",
        "pairs": {
          "pair:rtg-2026:m38:aula-02:i5:1": {
            "left": "The transfer date",
            "right": "dates the move"
          },
          "pair:rtg-2026:m38:aula-02:i5:2": {
            "left": "The origin",
            "right": "indicates the starting point"
          },
          "pair:rtg-2026:m38:aula-02:i5:3": {
            "left": "The permanent asset key",
            "right": "maintains the historical link"
          },
          "pair:rtg-2026:m38:aula-02:i5:4": {
            "left": "The confirmed destination",
            "right": "guides the next visit"
          }
        }
      },
      "step:rtg-2026:m38:aula-02:fecho": {
        "kind": "presentation",
        "title": "Internal transfer",
        "body": "Check that the next team can find the new room and that the move log still lists the previous one."
      }
    },
    "activity:rtg-2026:m38:aula-03": {
      "step:rtg-2026:m38:aula-03:abertura": {
        "kind": "presentation",
        "title": "Scheduled or corrective?",
        "body": "Today you will learn to classify interventions by what triggered them.",
        "dialogue": {
          "setting": "Service calendar",
          "lines": [
            {
              "text": "Repair is booked for tomorrow."
            },
            {
              "text": "Why was it requested?"
            }
          ]
        }
      },
      "step:rtg-2026:m38:aula-03:conceito": {
        "kind": "presentation",
        "title": "Scheduled or corrective?",
        "body": "Corrective work can have an appointment. An observed failure prompted it even when service comes later. Look for the trigger in the ticket and distinguish failure response from preventive routine.",
        "keyPoints": [
          "Lost function prompted service.",
          "Prevention acts before the failure of concern."
        ]
      },
      "interaction:rtg-2026:m38:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: The panel failed yesterday. How do you classify tomorrow's repair?",
        "help": "Return to the reason for service.",
        "feedback": {
          "correct": "Lost function prompted service.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "The panel failed yesterday. How do you classify tomorrow's repair?",
        "options": {
          "option:rtg-2026:m38:aula-03:i1:a": {
            "label": "Appointment booking",
            "explanation": "Booking tells when service happens."
          },
          "option:rtg-2026:m38:aula-03:i1:b": {
            "label": "A post-service test",
            "explanation": "Testing evaluates performance after work."
          },
          "option:rtg-2026:m38:aula-03:i1:c": {
            "label": "Corrective maintenance",
            "explanation": "Lost function prompted service."
          },
          "option:rtg-2026:m38:aula-03:i1:d": {
            "label": "Preventive maintenance",
            "explanation": "The plan anticipates future problems."
          }
        }
      },
      "interaction:rtg-2026:m38:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda sorted by calendar. What question is missing?",
        "help": "Both services can have dates.",
        "feedback": {
          "correct": "Purpose separates prevention from correction.",
          "incorrect": "Scheduling a repair preserves its purpose."
        },
        "prompt": "Duda sorted by calendar. What question is missing?",
        "turns": {
          "turn:rtg-2026:m38:aula-03:i2:1": {
            "line": "Check time?",
            "options": {
              "option:rtg-2026:m38:aula-03:i2:1a": {
                "label": "Use time only.",
                "reply": "It's Friday."
              },
              "option:rtg-2026:m38:aula-03:i2:1b": {
                "label": "Check cause.",
                "reply": "It stopped."
              }
            }
          },
          "turn:rtg-2026:m38:aula-03:i2:2": {
            "line": "Routine without failure?",
            "options": {
              "option:rtg-2026:m38:aula-03:i2:2a": {
                "label": "Preventive.",
                "reply": "It's planned."
              },
              "option:rtg-2026:m38:aula-03:i2:2b": {
                "label": "Another failure repair.",
                "reply": "I found no defect."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m38:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: Which orders arose from observed failures?",
        "help": "Read why each ticket opened.",
        "feedback": {
          "correct": "Correction starts with impaired function.",
          "incorrect": "A planned interval suggests prevention."
        },
        "prompt": "Which orders arose from observed failures?",
        "options": {
          "option:rtg-2026:m38:aula-03:i3:a": {
            "label": "Planned preventive work",
            "explanation": "The plan anticipates possible failure."
          },
          "option:rtg-2026:m38:aula-03:i3:b": {
            "label": "Repair after display loss",
            "explanation": "The display already went blank."
          },
          "option:rtg-2026:m38:aula-03:i3:c": {
            "label": "Annual routine without complaints",
            "explanation": "The calendar prompted this visit."
          },
          "option:rtg-2026:m38:aula-03:i3:d": {
            "label": "Repair after freezing",
            "explanation": "Freezing already affected function."
          }
        }
      },
      "interaction:rtg-2026:m38:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: What role does each service calendar entry serve?",
        "help": "Separate booking from checking.",
        "feedback": {
          "correct": "Testing follows the work evaluated.",
          "incorrect": "Booking allocates time among visits."
        },
        "prompt": "What role does each service calendar entry serve?",
        "pairs": {
          "pair:rtg-2026:m38:aula-03:i4:1": {
            "left": "Preventive maintenance",
            "right": "aims to avoid failures"
          },
          "pair:rtg-2026:m38:aula-03:i4:2": {
            "left": "A post-service test",
            "right": "checks the outcome"
          },
          "pair:rtg-2026:m38:aula-03:i4:3": {
            "left": "Corrective maintenance",
            "right": "responds to failure"
          },
          "pair:rtg-2026:m38:aula-03:i4:4": {
            "left": "Appointment booking",
            "right": "organizes the calendar"
          }
        }
      },
      "interaction:rtg-2026:m38:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: How do you complete the reason for a routine visit without failure?",
        "help": "Look for prevention.",
        "feedback": {
          "correct": "Routine work targets future problems.",
          "incorrect": "Restoration implies prior loss."
        },
        "prompt": "How do you complete the reason for a routine visit without failure?",
        "segments": [
          "The routine visit aims to ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m38:aula-03:i5:3": "fix an observed outage",
          "token:rtg-2026:m38:aula-03:i5:1": "prevent failures",
          "token:rtg-2026:m38:aula-03:i5:2": "restore lost function"
        }
      },
      "step:rtg-2026:m38:aula-03:fecho": {
        "kind": "presentation",
        "title": "Service calendar",
        "body": "If a preventive visit reveals a fault, document the reason for repair separately."
      }
    },
    "activity:rtg-2026:m38:aula-04": {
      "step:rtg-2026:m38:aula-04:abertura": {
        "kind": "presentation",
        "title": "Opening a ticket",
        "body": "Today you will learn to record asset identity, symptoms and circumstances.",
        "dialogue": {
          "setting": "Support desk",
          "lines": [
            {
              "text": "The screen went dark at startup."
            },
            {
              "text": "Let's write what we saw."
            }
          ]
        }
      },
      "step:rtg-2026:m38:aula-04:conceito": {
        "kind": "presentation",
        "title": "Opening a ticket",
        "body": "A useful ticket identifies the device and describes the symptom, when it appeared and what was happening. Leave diagnosis to the responsible team and avoid recreating a fault just to improve the note.",
        "keyPoints": [
          "Support needs the specific item.",
          "Staff directly observed the dark screen."
        ]
      },
      "interaction:rtg-2026:m38:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: What helps support distinguish this monitor from identical ones?",
        "help": "Locate the asset tag.",
        "feedback": {
          "correct": "Support needs the specific item.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What helps support distinguish this monitor from identical ones?",
        "options": {
          "option:rtg-2026:m38:aula-04:i1:a": {
            "label": "The observed symptom",
            "explanation": "A dark screen is a direct observation."
          },
          "option:rtg-2026:m38:aula-04:i1:b": {
            "label": "The task stage",
            "explanation": "Work stage helps investigation."
          },
          "option:rtg-2026:m38:aula-04:i1:c": {
            "label": "A technical hypothesis",
            "explanation": "A likely cause still requires assessment."
          },
          "option:rtg-2026:m38:aula-04:i1:d": {
            "label": "The asset code",
            "explanation": "Support needs the specific item."
          }
        }
      },
      "interaction:rtg-2026:m38:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda wants to repeat startup to confirm failure. How should she report it?",
        "help": "Use available observations.",
        "feedback": {
          "correct": "The first episode supports reporting.",
          "incorrect": "Provoking another failure adds unnecessary risk."
        },
        "prompt": "Duda wants to repeat startup to confirm failure. How should she report it?",
        "turns": {
          "turn:rtg-2026:m38:aula-04:i2:1": {
            "line": "Try again?",
            "options": {
              "option:rtg-2026:m38:aula-04:i2:1a": {
                "label": "Report now.",
                "reply": "I have the time."
              },
              "option:rtg-2026:m38:aula-04:i2:1b": {
                "label": "Repeat to film it.",
                "reply": "I'd need to restart."
              }
            }
          },
          "turn:rtg-2026:m38:aula-04:i2:2": {
            "line": "Name a burned part?",
            "options": {
              "option:rtg-2026:m38:aula-04:i2:2a": {
                "label": "Confirm the burned part.",
                "reply": "I never saw it."
              },
              "option:rtg-2026:m38:aula-04:i2:2b": {
                "label": "Describe the screen.",
                "reply": "It went dark."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m38:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Where do the failure notes fit in the ticket?",
        "help": "The operating stage describes the task.",
        "feedback": {
          "correct": "The form separates symptoms from possible causes.",
          "incorrect": "A hypothesis needs evidence beyond appearance."
        },
        "prompt": "Where do the failure notes fit in the ticket?",
        "pairs": {
          "pair:rtg-2026:m38:aula-04:i3:1": {
            "left": "A technical hypothesis",
            "right": "proposes an explanation"
          },
          "pair:rtg-2026:m38:aula-04:i3:2": {
            "left": "The task stage",
            "right": "gives operational context"
          },
          "pair:rtg-2026:m38:aula-04:i3:3": {
            "left": "The observed symptom",
            "right": "describes the visible issue"
          },
          "pair:rtg-2026:m38:aula-04:i3:4": {
            "left": "The asset code",
            "right": "identifies the unit"
          }
        }
      },
      "interaction:rtg-2026:m38:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Which phrase completes the note without assuming cause?",
        "help": "Describe what eyes captured.",
        "feedback": {
          "correct": "Picture loss was observed.",
          "incorrect": "An internal fault still needs technical review."
        },
        "prompt": "Which phrase completes the note without assuming cause?",
        "segments": [
          "At startup I observed ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m38:aula-04:i4:2": "a burned internal board",
          "token:rtg-2026:m38:aula-04:i4:1": "a dark screen",
          "token:rtg-2026:m38:aula-04:i4:3": "a broken circuit"
        }
      },
      "interaction:rtg-2026:m38:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Rapid round: Which choices make the display ticket useful to support?",
        "help": "Separate evidence from technical guesses.",
        "feedback": {
          "correct": "The ticket locates and contextualizes failure.",
          "incorrect": "The technical team needs verifiable facts."
        },
        "prompt": "Which choices make the display ticket useful to support?",
        "statements": {
          "statement:rtg-2026:m38:aula-04:i5:1": {
            "text": "Saying it broke suffices.",
            "explanation": "The symptom is still missing."
          },
          "statement:rtg-2026:m38:aula-04:i5:2": {
            "text": "Time is worth noting.",
            "explanation": "Times help correlate records."
          },
          "statement:rtg-2026:m38:aula-04:i5:3": {
            "text": "Stage gives context.",
            "explanation": "Startup places the occurrence."
          },
          "statement:rtg-2026:m38:aula-04:i5:4": {
            "text": "Inventing a cause helps.",
            "explanation": "A guess can misdirect analysis."
          },
          "statement:rtg-2026:m38:aula-04:i5:5": {
            "text": "A tag helps lookup.",
            "explanation": "It distinguishes similar units."
          },
          "statement:rtg-2026:m38:aula-04:i5:6": {
            "text": "The panel must be opened.",
            "explanation": "Internal checks belong to qualified staff."
          }
        }
      },
      "step:rtg-2026:m38:aula-04:fecho": {
        "kind": "presentation",
        "title": "Support desk",
        "body": "A useful note helps locate the device and understand the event without recreating the fault."
      }
    },
    "activity:rtg-2026:m38:aula-05": {
      "step:rtg-2026:m38:aula-05:abertura": {
        "kind": "presentation",
        "title": "Documented intervention",
        "body": "Today you will learn to locate evidence of verification and release.",
        "dialogue": {
          "setting": "Service folder",
          "lines": [
            {
              "text": "The order says repair is complete."
            },
            {
              "text": "Where is the return decision?"
            }
          ]
        }
      },
      "step:rtg-2026:m38:aula-05:conceito": {
        "kind": "presentation",
        "title": "Documented intervention",
        "body": "The intervention record describes work performed. Look for applicable tests, results and the responsible team's decision. If return documentation is incomplete, keep the restriction and request confirmation.",
        "keyPoints": [
          "A recorded decision changes use status.",
          "The result records the reading and assessment."
        ]
      },
      "interaction:rtg-2026:m38:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Which formal entry confirms the device can return to use?",
        "help": "Find authorization by responsible staff.",
        "feedback": {
          "correct": "A recorded decision changes use status.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which formal entry confirms the device can return to use?",
        "options": {
          "option:rtg-2026:m38:aula-05:i1:a": {
            "label": "Release",
            "explanation": "A recorded decision changes use status."
          },
          "option:rtg-2026:m38:aula-05:i1:b": {
            "label": "The test result",
            "explanation": "Measurements enable assessment."
          },
          "option:rtg-2026:m38:aula-05:i1:c": {
            "label": "The service note",
            "explanation": "Description identifies completed work."
          },
          "option:rtg-2026:m38:aula-05:i1:d": {
            "label": "A pending item",
            "explanation": "A blank field calls for clarification."
          }
        }
      },
      "interaction:rtg-2026:m38:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: Beyond repair, what evidence of checks and return belongs in the folder?",
        "help": "Find an assessed reading and a decision.",
        "feedback": {
          "correct": "Together they document performance and authorization.",
          "incorrect": "An open calendar cannot replace assessment."
        },
        "prompt": "Beyond repair, what evidence of checks and return belongs in the folder?",
        "options": {
          "option:rtg-2026:m38:aula-05:i2:a": {
            "label": "Assessed result",
            "explanation": "Shows verified performance."
          },
          "option:rtg-2026:m38:aula-05:i2:b": {
            "label": "Free calendar slot",
            "explanation": "Time availability is logistical."
          },
          "option:rtg-2026:m38:aula-05:i2:c": {
            "label": "Recorded release",
            "explanation": "Identifies the decision on use."
          },
          "option:rtg-2026:m38:aula-05:i2:d": {
            "label": "Booking for the next shift",
            "explanation": "Booking expresses an intention."
          }
        }
      },
      "interaction:rtg-2026:m38:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: How do you order records from repair to authorized return?",
        "help": "The decision considers subsequent tests.",
        "feedback": {
          "correct": "Availability follows formal release.",
          "incorrect": "Evaluating a repair requires completed work."
        },
        "prompt": "How do you order records from repair to authorized return?",
        "items": {
          "item:rtg-2026:m38:aula-05:i3:4": "Update availability",
          "item:rtg-2026:m38:aula-05:i3:3": "Record approval after review",
          "item:rtg-2026:m38:aula-05:i3:2": "Document follow-up tests",
          "item:rtg-2026:m38:aula-05:i3:1": "Record completed repair"
        }
      },
      "interaction:rtg-2026:m38:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda has a favorable test and a blank decision. What now?",
        "help": "Locate who authorizes use.",
        "feedback": {
          "correct": "The result supports a return decision.",
          "incorrect": "One test leaves authorization open."
        },
        "prompt": "Duda has a favorable test and a blank decision. What now?",
        "turns": {
          "turn:rtg-2026:m38:aula-05:i4:1": {
            "line": "Open the room?",
            "options": {
              "option:rtg-2026:m38:aula-05:i4:1a": {
                "label": "Open on test results alone.",
                "reply": "Decision is blank."
              },
              "option:rtg-2026:m38:aula-05:i4:1b": {
                "label": "Keep the hold.",
                "reply": "I blocked bookings."
              }
            }
          },
          "turn:rtg-2026:m38:aula-05:i4:2": {
            "line": "Whom do I ask?",
            "options": {
              "option:rtg-2026:m38:aula-05:i4:2a": {
                "label": "The lead.",
                "reply": "I requested the record."
              },
              "option:rtg-2026:m38:aula-05:i4:2b": {
                "label": "The next visitor.",
                "reply": "They're waiting."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m38:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: What role does each repair document play?",
        "help": "Find what is missing for a status change.",
        "feedback": {
          "correct": "You linked records with relevant decisions.",
          "incorrect": "A parts note describes work without authorizing use."
        },
        "prompt": "What role does each repair document play?",
        "pairs": {
          "pair:rtg-2026:m38:aula-05:i5:1": {
            "left": "The service note",
            "right": "describes the intervention"
          },
          "pair:rtg-2026:m38:aula-05:i5:2": {
            "left": "The test result",
            "right": "documents performance"
          },
          "pair:rtg-2026:m38:aula-05:i5:3": {
            "left": "Release",
            "right": "authorizes return"
          },
          "pair:rtg-2026:m38:aula-05:i5:4": {
            "left": "A pending item",
            "right": "signals missing evidence"
          }
        }
      },
      "step:rtg-2026:m38:aula-05:fecho": {
        "kind": "presentation",
        "title": "Service folder",
        "body": "Check who authorized return and which results supported it before updating availability."
      }
    },
    "activity:rtg-2026:m38:aula-06": {
      "step:rtg-2026:m38:aula-06:abertura": {
        "kind": "presentation",
        "title": "Downtime",
        "body": "Today you will learn to add outage intervals without duplicating shared time.",
        "dialogue": {
          "setting": "Outage board",
          "lines": [
            {
              "text": "Two tickets for one device!"
            },
            {
              "text": "Let's line up the times."
            }
          ]
        }
      },
      "step:rtg-2026:m38:aula-06:conceito": {
        "kind": "presentation",
        "title": "Downtime",
        "body": "Plot one asset's downtime intervals on a common axis. Merge overlapping spans and add the resulting durations. If the device returned to use between outages, leave that available interval out of the sum.",
        "keyPoints": [
          "Shared time counts once in the sum.",
          "The device resumed normal use between outages."
        ]
      },
      "interaction:rtg-2026:m38:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Which part of simultaneous tickets might be counted twice?",
        "help": "Find minutes on both bars.",
        "feedback": {
          "correct": "Shared time counts once in the sum.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which part of simultaneous tickets might be counted twice?",
        "options": {
          "option:rtg-2026:m38:aula-06:i1:a": {
            "label": "The raw sum",
            "explanation": "Adding full durations repeats shared time."
          },
          "option:rtg-2026:m38:aula-06:i1:b": {
            "label": "The overlap",
            "explanation": "Shared time counts once in the sum."
          },
          "option:rtg-2026:m38:aula-06:i1:c": {
            "label": "Available time",
            "explanation": "Return to use opens a gap."
          },
          "option:rtg-2026:m38:aula-06:i1:d": {
            "label": "The union of spans",
            "explanation": "Merging preserves each outage segment."
          }
        }
      },
      "interaction:rtg-2026:m38:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Animated explanation: What happens as the bars drop onto the ruler?",
        "help": "Watch the shared region.",
        "feedback": {
          "correct": "The second fits entirely inside the first.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What happens as the bars drop onto the ruler?",
        "question": "Another outage runs from 0 to 5 min and a second from 2 to 4 min on one device. How long was it down?",
        "steps": {
          "frame:rtg-2026:m38:aula-06:i2:1": {
            "caption": "A blue bar marks the first outage.",
            "description": "Above a ruler from 0 to 6 min, a blue bar covers 0 to 4 min. The last section, from 3 to 4, is shorter in height."
          },
          "frame:rtg-2026:m38:aula-06:i2:2": {
            "caption": "The amber bar starts before blue ends.",
            "description": "In a higher lane, an amber bar runs from 3 to 6 min. The blue one still spans 0 to 4 min. A light column links the two between 3 and 4 min."
          },
          "frame:rtg-2026:m38:aula-06:i2:3": {
            "caption": "The shared span occupies one position on the ruler.",
            "description": "The bars rest on the ruler with no gap, from 0 to 6 min: blue up to 3, amber from 4 on. Between 3 and 4 min, a light half of each bar is stacked."
          }
        },
        "options": {
          "option:rtg-2026:m38:aula-06:i2:a": {
            "label": "2 min",
            "explanation": "This measures only the shorter outage."
          },
          "option:rtg-2026:m38:aula-06:i2:b": {
            "label": "5 min",
            "explanation": "The second fits entirely inside the first."
          },
          "option:rtg-2026:m38:aula-06:i2:c": {
            "label": "7 min",
            "explanation": "Adding repeats the two inner minutes."
          },
          "option:rtg-2026:m38:aula-06:i2:d": {
            "label": "3 min",
            "explanation": "Subtracting the second creates a false gap."
          }
        }
      },
      "interaction:rtg-2026:m38:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: How do you compute one device's downtime from a mixed asset list?",
        "help": "Filter before drawing bars.",
        "feedback": {
          "correct": "The sum uses spans merged per device.",
          "incorrect": "Mixing devices confuses simultaneity with duplication."
        },
        "prompt": "How do you compute one device's downtime from a mixed asset list?",
        "items": {
          "item:rtg-2026:m38:aula-06:i3:2": "Plot its intervals",
          "item:rtg-2026:m38:aula-06:i3:3": "Merge plotted overlaps",
          "item:rtg-2026:m38:aula-06:i3:1": "Select one asset",
          "item:rtg-2026:m38:aula-06:i3:4": "Add resulting spans"
        }
      },
      "interaction:rtg-2026:m38:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda found a 2 min stop inside an 8 min one. How should she count?",
        "help": "Check whether either end extends outside.",
        "feedback": {
          "correct": "Those two minutes are already in the eight.",
          "incorrect": "Counting ten minutes repeats the inner stop."
        },
        "prompt": "Duda found a 2 min stop inside an 8 min one. How should she count?",
        "turns": {
          "turn:rtg-2026:m38:aula-06:i4:1": {
            "line": "Add both?",
            "options": {
              "option:rtg-2026:m38:aula-06:i4:1a": {
                "label": "Keep 8 min.",
                "reply": "The short one fits."
              },
              "option:rtg-2026:m38:aula-06:i4:1b": {
                "label": "Count all 10 min.",
                "reply": "The strip grew long."
              }
            }
          },
          "turn:rtg-2026:m38:aula-06:i4:2": {
            "line": "Delete the shorter ticket?",
            "options": {
              "option:rtg-2026:m38:aula-06:i4:2a": {
                "label": "Delete the shorter record.",
                "reply": "I lost detail."
              },
              "option:rtg-2026:m38:aula-06:i4:2b": {
                "label": "Keep both.",
                "reply": "The sum stays separate."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m38:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: What does each outage board element explain?",
        "help": "Separate free time from shared time.",
        "feedback": {
          "correct": "The union preserves downtime minutes.",
          "incorrect": "An available interval lies between separate bars."
        },
        "prompt": "What does each outage board element explain?",
        "pairs": {
          "pair:rtg-2026:m38:aula-06:i5:1": {
            "left": "The union of spans",
            "right": "combines covered time"
          },
          "pair:rtg-2026:m38:aula-06:i5:2": {
            "left": "The overlap",
            "right": "belongs to two spans"
          },
          "pair:rtg-2026:m38:aula-06:i5:3": {
            "left": "The raw sum",
            "right": "can duplicate minutes"
          },
          "pair:rtg-2026:m38:aula-06:i5:4": {
            "left": "Available time",
            "right": "separates distinct outages"
          }
        }
      },
      "step:rtg-2026:m38:aula-06:fecho": {
        "kind": "presentation",
        "title": "Outage board",
        "body": "Keep individual tickets and calculate downtime on a separate timeline for each device."
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m38:aula-01:c1": {
      "prompt": "Which field can match across two devices of one design?",
      "options": {
        "option:rtg-2026:m38:aula-01:c1:a": "Location",
        "option:rtg-2026:m38:aula-01:c1:b": "Service history",
        "option:rtg-2026:m38:aula-01:c1:c": "The asset key",
        "option:rtg-2026:m38:aula-01:c1:d": "The model"
      },
      "feedback": {
        "correct": "Two devices of one design can share a model.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m38:aula-01:c2": {
      "prompt": "What guides a physical search for the device?",
      "options": {
        "option:rtg-2026:m38:aula-01:c2:a": "Each device has its own code.",
        "option:rtg-2026:m38:aula-01:c2:b": "Both plates show the same model.",
        "option:rtg-2026:m38:aula-01:c2:c": "The record points to the side room.",
        "option:rtg-2026:m38:aula-01:c2:d": "Two previous inspections appear."
      },
      "feedback": {
        "correct": "Location indicates where to look.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m38:aula-02:c1": {
      "prompt": "Which location should guide the visit after arrival?",
      "options": {
        "option:rtg-2026:m38:aula-02:c1:a": "The confirmed destination",
        "option:rtg-2026:m38:aula-02:c1:b": "The transfer date",
        "option:rtg-2026:m38:aula-02:c1:c": "The permanent asset key",
        "option:rtg-2026:m38:aula-02:c1:d": "The origin"
      },
      "feedback": {
        "correct": "Receipt confirms where to find the device now.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m38:aula-02:c2": {
      "prompt": "What places the move relative to Wednesday's inspection?",
      "options": {
        "option:rtg-2026:m38:aula-02:c2:a": "Both rooms cite the same tag.",
        "option:rtg-2026:m38:aula-02:c2:b": "The device left the central room.",
        "option:rtg-2026:m38:aula-02:c2:c": "The side unit confirmed receipt.",
        "option:rtg-2026:m38:aula-02:c2:d": "The move took place on Tuesday."
      },
      "feedback": {
        "correct": "The transfer date dates the move.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m38:aula-03:c1": {
      "prompt": "Which service aims to reduce failures before they arise?",
      "options": {
        "option:rtg-2026:m38:aula-03:c1:a": "Corrective maintenance",
        "option:rtg-2026:m38:aula-03:c1:b": "Preventive maintenance",
        "option:rtg-2026:m38:aula-03:c1:c": "Appointment booking",
        "option:rtg-2026:m38:aula-03:c1:d": "A post-service test"
      },
      "feedback": {
        "correct": "Prevention acts before the failure of concern.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m38:aula-03:c2": {
      "prompt": "Which note only reserves staff time?",
      "options": {
        "option:rtg-2026:m38:aula-03:c2:a": "Staff set aside Friday morning.",
        "option:rtg-2026:m38:aula-03:c2:b": "Staff assessed the restored function.",
        "option:rtg-2026:m38:aula-03:c2:c": "Panel failure prompted repair work.",
        "option:rtg-2026:m38:aula-03:c2:d": "Routine follows the planned interval."
      },
      "feedback": {
        "correct": "Appointment booking organizes the calendar.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m38:aula-04:c1": {
      "prompt": "Which field takes the description of the dark screen?",
      "options": {
        "option:rtg-2026:m38:aula-04:c1:a": "A technical hypothesis",
        "option:rtg-2026:m38:aula-04:c1:b": "The asset code",
        "option:rtg-2026:m38:aula-04:c1:c": "The observed symptom",
        "option:rtg-2026:m38:aula-04:c1:d": "The task stage"
      },
      "feedback": {
        "correct": "Staff directly observed the dark screen.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m38:aula-04:c2": {
      "prompt": "Which entry gives the operating stage at image loss?",
      "options": {
        "option:rtg-2026:m38:aula-04:c2:a": "The screen lost its entire picture.",
        "option:rtg-2026:m38:aula-04:c2:b": "The loss occurred during startup.",
        "option:rtg-2026:m38:aula-04:c2:c": "Lia suspects an internal fault.",
        "option:rtg-2026:m38:aula-04:c2:d": "The note includes the inventory tag."
      },
      "feedback": {
        "correct": "The task stage gives operational context.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m38:aula-05:c1": {
      "prompt": "Which field tells how the device performed on verification?",
      "options": {
        "option:rtg-2026:m38:aula-05:c1:a": "The service note",
        "option:rtg-2026:m38:aula-05:c1:b": "A pending item",
        "option:rtg-2026:m38:aula-05:c1:c": "Release",
        "option:rtg-2026:m38:aula-05:c1:d": "The test result"
      },
      "feedback": {
        "correct": "The result records the reading and assessment.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m38:aula-05:c2": {
      "prompt": "Which entry only shows work performed?",
      "options": {
        "option:rtg-2026:m38:aula-05:c2:a": "Staff authorized return in writing.",
        "option:rtg-2026:m38:aula-05:c2:b": "The reading fell within limits.",
        "option:rtg-2026:m38:aula-05:c2:c": "The order details the completed replacement.",
        "option:rtg-2026:m38:aula-05:c2:d": "The responsible team's decision is missing."
      },
      "feedback": {
        "correct": "The service note describes the intervention.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m38:aula-06:c1": {
      "prompt": "Which span between outages represents normal operation?",
      "options": {
        "option:rtg-2026:m38:aula-06:c1:a": "Available time",
        "option:rtg-2026:m38:aula-06:c1:b": "The union of spans",
        "option:rtg-2026:m38:aula-06:c1:c": "The raw sum",
        "option:rtg-2026:m38:aula-06:c1:d": "The overlap"
      },
      "feedback": {
        "correct": "The device resumed normal use between outages.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m38:aula-06:c2": {
      "prompt": "Which board change eliminates duplication without losing coverage?",
      "options": {
        "option:rtg-2026:m38:aula-06:c2:a": "The same minute was counted twice.",
        "option:rtg-2026:m38:aula-06:c2:b": "Two tickets cover the same minute.",
        "option:rtg-2026:m38:aula-06:c2:c": "The device worked between outages.",
        "option:rtg-2026:m38:aula-06:c2:d": "Two overlapping bars became one."
      },
      "feedback": {
        "correct": "The union of spans combines covered time.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m38:aula-01": {
      "hook": "A model may repeat and a room may change. A stable key links each device to its own service events.",
      "guided": {
        "prompt": "What entry retrieves work already done?",
        "options": {
          "option:rtg-2026:m38:aula-01:rg:a": "Each device has its own code.",
          "option:rtg-2026:m38:aula-01:rg:b": "Both plates show the same model.",
          "option:rtg-2026:m38:aula-01:rg:c": "The record points to the side room.",
          "option:rtg-2026:m38:aula-01:rg:d": "Two previous inspections appear."
        },
        "feedback": {
          "correct": "Service history collects interventions.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "After a move, what function does the asset key retain?",
        "options": {
          "option:rtg-2026:m38:aula-01:rt:a": "groups similar devices",
          "option:rtg-2026:m38:aula-01:rt:b": "indicates where to look",
          "option:rtg-2026:m38:aula-01:rt:c": "collects interventions",
          "option:rtg-2026:m38:aula-01:rt:d": "identifies one device"
        },
        "feedback": {
          "correct": "Each device has its own code.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m38:aula-02": {
      "hook": "When moving a device, log origin, destination and date in the history linked to its existing asset key.",
      "guided": {
        "prompt": "What connects records from both units?",
        "options": {
          "option:rtg-2026:m38:aula-02:rg:a": "Both rooms cite the same tag.",
          "option:rtg-2026:m38:aula-02:rg:b": "The device left the central room.",
          "option:rtg-2026:m38:aula-02:rg:c": "The side unit confirmed receipt.",
          "option:rtg-2026:m38:aula-02:rg:d": "The move took place on Tuesday."
        },
        "feedback": {
          "correct": "The permanent asset key maintains the historical link.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "When tracing the route between wings, what does the origin tell you?",
        "options": {
          "option:rtg-2026:m38:aula-02:rt:a": "indicates the starting point",
          "option:rtg-2026:m38:aula-02:rt:b": "guides the next visit",
          "option:rtg-2026:m38:aula-02:rt:c": "dates the move",
          "option:rtg-2026:m38:aula-02:rt:d": "maintains the historical link"
        },
        "feedback": {
          "correct": "The device left the central room.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m38:aula-03": {
      "hook": "Corrective work can have an appointment. An observed failure prompted it even when service comes later.",
      "guided": {
        "prompt": "Which entry shows function assessment after repair?",
        "options": {
          "option:rtg-2026:m38:aula-03:rg:a": "Staff set aside Friday morning.",
          "option:rtg-2026:m38:aula-03:rg:b": "Staff assessed the restored function.",
          "option:rtg-2026:m38:aula-03:rg:c": "Panel failure prompted repair work.",
          "option:rtg-2026:m38:aula-03:rg:d": "Routine follows the planned interval."
        },
        "feedback": {
          "correct": "A post-service test checks the outcome.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In an unexpected outage ticket, what characterizes corrective maintenance?",
        "options": {
          "option:rtg-2026:m38:aula-03:rt:a": "checks the outcome",
          "option:rtg-2026:m38:aula-03:rt:b": "responds to failure",
          "option:rtg-2026:m38:aula-03:rt:c": "aims to avoid failures",
          "option:rtg-2026:m38:aula-03:rt:d": "organizes the calendar"
        },
        "feedback": {
          "correct": "Panel failure prompted repair work.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m38:aula-04": {
      "hook": "A useful ticket identifies the device and describes the symptom, when it appeared and what was happening.",
      "guided": {
        "prompt": "Which excerpt still needs technical diagnosis?",
        "options": {
          "option:rtg-2026:m38:aula-04:rg:a": "The screen lost its entire picture.",
          "option:rtg-2026:m38:aula-04:rg:b": "The loss occurred during startup.",
          "option:rtg-2026:m38:aula-04:rg:c": "Lia suspects an internal fault.",
          "option:rtg-2026:m38:aula-04:rg:d": "The note includes the inventory tag."
        },
        "feedback": {
          "correct": "A technical hypothesis proposes an explanation.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "During ticket triage, what does the asset code do?",
        "options": {
          "option:rtg-2026:m38:aula-04:rt:a": "gives operational context",
          "option:rtg-2026:m38:aula-04:rt:b": "proposes an explanation",
          "option:rtg-2026:m38:aula-04:rt:c": "identifies the unit",
          "option:rtg-2026:m38:aula-04:rt:d": "describes the visible issue"
        },
        "feedback": {
          "correct": "The note includes the inventory tag.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m38:aula-05": {
      "hook": "The intervention record describes work performed. Look for applicable tests, results and the responsible team's decision.",
      "guided": {
        "prompt": "What requires keeping restrictions pending clarification?",
        "options": {
          "option:rtg-2026:m38:aula-05:rg:a": "Staff authorized return in writing.",
          "option:rtg-2026:m38:aula-05:rg:b": "The reading fell within limits.",
          "option:rtg-2026:m38:aula-05:rg:c": "The order details the completed replacement.",
          "option:rtg-2026:m38:aula-05:rg:d": "The responsible team's decision is missing."
        },
        "feedback": {
          "correct": "A pending item signals missing evidence.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "On the status record, what does authorized release do?",
        "options": {
          "option:rtg-2026:m38:aula-05:rt:a": "documents performance",
          "option:rtg-2026:m38:aula-05:rt:b": "describes the intervention",
          "option:rtg-2026:m38:aula-05:rt:c": "signals missing evidence",
          "option:rtg-2026:m38:aula-05:rt:d": "authorizes return"
        },
        "feedback": {
          "correct": "Staff authorized return in writing.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m38:aula-06": {
      "hook": "Plot one asset's downtime intervals on a common axis. Merge overlapping spans and add the resulting durations.",
      "guided": {
        "prompt": "What error reveals unchecked addition of durations?",
        "options": {
          "option:rtg-2026:m38:aula-06:rg:a": "The same minute was counted twice.",
          "option:rtg-2026:m38:aula-06:rg:b": "Two tickets cover the same minute.",
          "option:rtg-2026:m38:aula-06:rg:c": "The device worked between outages.",
          "option:rtg-2026:m38:aula-06:rg:d": "Two overlapping bars became one."
        },
        "feedback": {
          "correct": "The raw sum can duplicate minutes.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "On a device timeline, how do you recognize overlap?",
        "options": {
          "option:rtg-2026:m38:aula-06:rt:a": "belongs to two spans",
          "option:rtg-2026:m38:aula-06:rt:b": "separates distinct outages",
          "option:rtg-2026:m38:aula-06:rt:c": "combines covered time",
          "option:rtg-2026:m38:aula-06:rt:d": "can duplicate minutes"
        },
        "feedback": {
          "correct": "Two tickets cover the same minute.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
