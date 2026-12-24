// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M36_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m36",
  "unitId": "unit:rtg-2026:m36",
  "contentVersion": "rtg-2026-m36-v1",
  "locale": "en-US",
  "materialSha256": "aa07bdf2b03515e33ecf0729babec271ad8fb9831a9a6d68bae8645bb9fb0968",
  "presentation": {
    "title": "From reporting to improvement",
    "description": "Follow a near miss from detection to evaluation of a change in practice.",
    "unitTitle": "From reporting to improvement",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit From reporting to improvement."
    }
  },
  "activities": {
    "activity:rtg-2026:m36:aula-01": {
      "step:rtg-2026:m36:aula-01:abertura": {
        "kind": "presentation",
        "title": "An intercepted mix-up",
        "body": "Today you will learn to locate the barrier that stopped a mix-up.",
        "dialogue": {
          "setting": "Intake desk",
          "lines": [
            {
              "text": "I opened the next record and stopped at the date check."
            },
            {
              "text": "Let's mark where the path changed."
            }
          ]
        }
      },
      "step:rtg-2026:m36:aula-01:conceito": {
        "kind": "presentation",
        "title": "An intercepted mix-up",
        "body": "At intake a record can move through the queue even if it belongs to someone else. A check that stops a mix-up before it reaches the patient gives us a near miss to study.",
        "keyPoints": [
          "Comparing dates caught the mix-up in time.",
          "Choosing the next row opens another person's file."
        ]
      },
      "interaction:rtg-2026:m36:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: At intake an order was held when dates were compared. Which barrier worked?",
        "help": "Look for the moment the difference surfaced.",
        "feedback": {
          "correct": "Comparing dates caught the mix-up in time.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "At intake an order was held when dates were compared. Which barrier worked?",
        "options": {
          "option:rtg-2026:m36:aula-01:i1:a": {
            "label": "The check",
            "explanation": "Comparing dates caught the mix-up in time."
          },
          "option:rtg-2026:m36:aula-01:i1:b": {
            "label": "Record selection",
            "explanation": "The initial click opened the adjacent record."
          },
          "option:rtg-2026:m36:aula-01:i1:c": {
            "label": "The queue layout",
            "explanation": "The list makes confusion more likely."
          },
          "option:rtg-2026:m36:aula-01:i1:d": {
            "label": "The report",
            "explanation": "The later account enables a review."
          }
        }
      },
      "interaction:rtg-2026:m36:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Animated explanation: Where does the piece stop in the model?",
        "help": "Watch the shape of the opening.",
        "feedback": {
          "correct": "The test separates shapes before delivery.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Where does the piece stop in the model?",
        "question": "On another belt, what would keep a mismatched part out of the bin?",
        "steps": {
          "frame:rtg-2026:m36:aula-01:i2:1": {
            "caption": "Two pieces head for one bin.",
            "description": "On a belt, a blue sphere is in front of a ring, with an amber cube farther back. Beyond the ring is an empty bin."
          },
          "frame:rtg-2026:m36:aula-01:i2:2": {
            "caption": "The sphere passes through.",
            "description": "The blue sphere is inside the bin, beyond the ring. The amber cube is still on the belt, before the opening."
          },
          "frame:rtg-2026:m36:aula-01:i2:3": {
            "caption": "The corners catch on the rim.",
            "description": "The amber cube rests against the ring. Yellow marks highlight its two top corners, which do not fit the opening, and the rim glows amber. The sphere is still in the bin."
          }
        },
        "options": {
          "option:rtg-2026:m36:aula-01:i2:a": {
            "label": "Count parts",
            "explanation": "Counting measures volume without checking fit."
          },
          "option:rtg-2026:m36:aula-01:i2:b": {
            "label": "Test the fit",
            "explanation": "The test separates shapes before delivery."
          },
          "option:rtg-2026:m36:aula-01:i2:c": {
            "label": "Photograph arrival",
            "explanation": "A photo records a completed delivery."
          },
          "option:rtg-2026:m36:aula-01:i2:d": {
            "label": "Increase spacing",
            "explanation": "Spacing delays every part equally."
          }
        }
      },
      "interaction:rtg-2026:m36:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: How can Duda describe the mix-up at handover?",
        "help": "Trace how far the order went.",
        "feedback": {
          "correct": "The pause came before patient contact.",
          "incorrect": "An event can reach someone without causing harm."
        },
        "prompt": "How can Duda describe the mix-up at handover?",
        "turns": {
          "turn:rtg-2026:m36:aula-01:i3:1": {
            "line": "Nobody got the order. Skip it?",
            "options": {
              "option:rtg-2026:m36:aula-01:i3:1a": {
                "label": "Drop the whole story.",
                "reply": "We lose the example."
              },
              "option:rtg-2026:m36:aula-01:i3:1b": {
                "label": "Mention the stop.",
                "reply": "I'll cite the dates."
              }
            }
          },
          "turn:rtg-2026:m36:aula-01:i3:2": {
            "line": "Where do I end the story?",
            "options": {
              "option:rtg-2026:m36:aula-01:i3:2a": {
                "label": "At the hold.",
                "reply": "That's where we stopped."
              },
              "option:rtg-2026:m36:aula-01:i3:2b": {
                "label": "At presumed delivery.",
                "reply": "There was no delivery."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m36:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: What role did each part of the record mix-up play?",
        "help": "Separate layout from cursor action.",
        "feedback": {
          "correct": "You separated context, action, defense and memory.",
          "incorrect": "The list groups names before anyone selects one."
        },
        "prompt": "What role did each part of the record mix-up play?",
        "pairs": {
          "pair:rtg-2026:m36:aula-01:i4:1": {
            "left": "Record selection",
            "right": "introduces the mix-up"
          },
          "pair:rtg-2026:m36:aula-01:i4:2": {
            "left": "The report",
            "right": "preserves the sequence"
          },
          "pair:rtg-2026:m36:aula-01:i4:3": {
            "left": "The check",
            "right": "detects the mismatch"
          },
          "pair:rtg-2026:m36:aula-01:i4:4": {
            "left": "The queue layout",
            "right": "puts similar names together"
          }
        }
      },
      "interaction:rtg-2026:m36:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: How did the mix-up unfold from queue setup to review?",
        "help": "Start with name placement.",
        "feedback": {
          "correct": "Documentation followed detection.",
          "incorrect": "The second name was there before the cursor moved."
        },
        "prompt": "How did the mix-up unfold from queue setup to review?",
        "items": {
          "item:rtg-2026:m36:aula-01:i5:3": "Spot differing dates",
          "item:rtg-2026:m36:aula-01:i5:2": "Open the adjacent record",
          "item:rtg-2026:m36:aula-01:i5:1": "List similar names together",
          "item:rtg-2026:m36:aula-01:i5:4": "Document the interruption"
        }
      },
      "step:rtg-2026:m36:aula-01:fecho": {
        "kind": "presentation",
        "title": "Intake desk",
        "body": "If the list changes tomorrow, look again for the action that stops a mix-up before delivery."
      }
    },
    "activity:rtg-2026:m36:aula-02": {
      "step:rtg-2026:m36:aula-02:abertura": {
        "kind": "presentation",
        "title": "What do we know?",
        "body": "Today you will learn to separate observations from hypotheses in a report.",
        "dialogue": {
          "setting": "Screen review",
          "lines": [
            {
              "text": "I read the alert twice. Fatigue?"
            },
            {
              "text": "What can someone else check?"
            }
          ]
        }
      },
      "step:rtg-2026:m36:aula-02:conceito": {
        "kind": "presentation",
        "title": "What do we know?",
        "body": "The recording shows two alerts, but the reason for the delay remains open. Mark the hypothesis as tentative and look for evidence that could test it.",
        "keyPoints": [
          "An image preserves the visible message.",
          "Fatigue is an explanation still awaiting evidence."
        ]
      },
      "interaction:rtg-2026:m36:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: What visual evidence of the alert can Lia attach?",
        "help": "Look for color on screen.",
        "feedback": {
          "correct": "An image preserves the visible message.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What visual evidence of the alert can Lia attach?",
        "options": {
          "option:rtg-2026:m36:aula-02:i1:a": {
            "label": "The gap",
            "explanation": "Without audio the conversation is uncertain."
          },
          "option:rtg-2026:m36:aula-02:i1:b": {
            "label": "The screenshot",
            "explanation": "An image preserves the visible message."
          },
          "option:rtg-2026:m36:aula-02:i1:c": {
            "label": "The suspicion",
            "explanation": "Fatigue still needs investigation."
          },
          "option:rtg-2026:m36:aula-02:i1:d": {
            "label": "The access log",
            "explanation": "The digital trail dates the login."
          }
        }
      },
      "interaction:rtg-2026:m36:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: How should Duda describe the noisy room?",
        "help": "Consider microphone range.",
        "feedback": {
          "correct": "Audio supports the presence of noise.",
          "incorrect": "Hearing voices cannot prove inattention."
        },
        "prompt": "How should Duda describe the noisy room?",
        "turns": {
          "turn:rtg-2026:m36:aula-02:i2:1": {
            "line": "I hear laughter. What do I write?",
            "options": {
              "option:rtg-2026:m36:aula-02:i2:1a": {
                "label": "Laughter.",
                "reply": "I found the clip."
              },
              "option:rtg-2026:m36:aula-02:i2:1b": {
                "label": "Staff lost focus.",
                "reply": "I can't see their eyes."
              }
            }
          },
          "turn:rtg-2026:m36:aula-02:i2:2": {
            "line": "What about distraction?",
            "options": {
              "option:rtg-2026:m36:aula-02:i2:2a": {
                "label": "Proven cause.",
                "reply": "We need their account."
              },
              "option:rtg-2026:m36:aula-02:i2:2b": {
                "label": "Explore it.",
                "reply": "I'll ask."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m36:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Which meeting cards provide direct evidence and which leave doubts?",
        "help": "Can you replay anything?",
        "feedback": {
          "correct": "The image and login can be checked.",
          "incorrect": "A gap points to missing material."
        },
        "prompt": "Which meeting cards provide direct evidence and which leave doubts?",
        "categories": {
          "group:rtg-2026:m36:aula-02:i3:a": "Direct evidence",
          "group:rtg-2026:m36:aula-02:i3:b": "Open issue"
        },
        "items": {
          "item:rtg-2026:m36:aula-02:i3:2": "The suspicion",
          "item:rtg-2026:m36:aula-02:i3:3": "The access log",
          "item:rtg-2026:m36:aula-02:i3:1": "The screenshot",
          "item:rtg-2026:m36:aula-02:i3:4": "The gap"
        }
      },
      "interaction:rtg-2026:m36:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: What does each attachment or comment add to the minutes?",
        "help": "Link access to session start.",
        "feedback": {
          "correct": "The minutes separate sight from inference.",
          "incorrect": "Suspicion tries to explain the screenshot."
        },
        "prompt": "What does each attachment or comment add to the minutes?",
        "pairs": {
          "pair:rtg-2026:m36:aula-02:i4:1": {
            "left": "The gap",
            "right": "limits the team's analysis"
          },
          "pair:rtg-2026:m36:aula-02:i4:2": {
            "left": "The access log",
            "right": "documents entry"
          },
          "pair:rtg-2026:m36:aula-02:i4:3": {
            "left": "The suspicion",
            "right": "suggests a cause"
          },
          "pair:rtg-2026:m36:aula-02:i4:4": {
            "left": "The screenshot",
            "right": "shows the alert"
          }
        }
      },
      "interaction:rtg-2026:m36:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: How can you finish the sleep note without overstating it?",
        "help": "Find a word of doubt.",
        "feedback": {
          "correct": "The qualifier keeps sleepiness uncertain.",
          "incorrect": "Several factors could explain a delay."
        },
        "prompt": "How can you finish the sleep note without overstating it?",
        "segments": [
          "Drowsiness is ",
          " for the delay."
        ],
        "tokens": {
          "token:rtg-2026:m36:aula-02:i5:3": "a confirmed cause",
          "token:rtg-2026:m36:aula-02:i5:2": "the only explanation",
          "token:rtg-2026:m36:aula-02:i5:1": "a possible reason"
        }
      },
      "step:rtg-2026:m36:aula-02:fecho": {
        "kind": "presentation",
        "title": "Screen review",
        "body": "When taking minutes, separate what you saw from the question the team will investigate."
      }
    },
    "activity:rtg-2026:m36:aula-03": {
      "step:rtg-2026:m36:aula-03:abertura": {
        "kind": "presentation",
        "title": "Before and after the alert",
        "body": "Today you will learn to reconstruct a sequence with a gap in the record.",
        "dialogue": {
          "setting": "Room clock",
          "lines": [
            {
              "text": "The camera stopped at nine."
            },
            {
              "text": "Let's use the panel times."
            }
          ]
        }
      },
      "step:rtg-2026:m36:aula-03:conceito": {
        "kind": "presentation",
        "title": "Before and after the alert",
        "body": "Before combining two sources, check whether they share a time reference. If recording paused, mark the gap without assigning actions to people in the room.",
        "keyPoints": [
          "Comparable times establish order.",
          "The last valid image marks the start of lost coverage."
        ]
      },
      "interaction:rtg-2026:m36:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: What lets you compare camera and panel times?",
        "help": "Check both clock references.",
        "feedback": {
          "correct": "Comparable times establish order.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What lets you compare camera and panel times?",
        "options": {
          "option:rtg-2026:m36:aula-03:i1:a": {
            "label": "Video resumption",
            "explanation": "Returning images restore visual coverage."
          },
          "option:rtg-2026:m36:aula-03:i1:b": {
            "label": "The audible alert",
            "explanation": "Sound dates the alert even without video."
          },
          "option:rtg-2026:m36:aula-03:i1:c": {
            "label": "A shared clock",
            "explanation": "Comparable times establish order."
          },
          "option:rtg-2026:m36:aula-03:i1:d": {
            "label": "The last frame",
            "explanation": "The last image marks the start of lost coverage."
          }
        }
      },
      "interaction:rtg-2026:m36:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: How should you log the lost footage during the beep?",
        "help": "Audio cannot show hands.",
        "feedback": {
          "correct": "The interval remains flagged for review.",
          "incorrect": "A beep cannot identify who touched the panel."
        },
        "prompt": "How should you log the lost footage during the beep?",
        "segments": [
          "During the beep the gesture was ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m36:aula-03:i2:3": "recorded in detail",
          "token:rtg-2026:m36:aula-03:i2:1": "off camera",
          "token:rtg-2026:m36:aula-03:i2:2": "confirmed on video"
        }
      },
      "interaction:rtg-2026:m36:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: How do you order notes from a camera outage spanning the alarm?",
        "help": "The beep came in the blind spot.",
        "feedback": {
          "correct": "Sound fell between image loss and return.",
          "incorrect": "Review begins only once footage is back."
        },
        "prompt": "How do you order notes from a camera outage spanning the alarm?",
        "items": {
          "item:rtg-2026:m36:aula-03:i3:4": "Review recovered video",
          "item:rtg-2026:m36:aula-03:i3:3": "Picture returns",
          "item:rtg-2026:m36:aula-03:i3:1": "Freeze",
          "item:rtg-2026:m36:aula-03:i3:2": "Beep without picture"
        }
      },
      "interaction:rtg-2026:m36:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda spotted a fast clock. How can you reconcile the logs?",
        "help": "Measure drift before sorting.",
        "feedback": {
          "correct": "Keeping original times makes adjustments traceable.",
          "incorrect": "Erasing the old reading prevents recalculation."
        },
        "prompt": "Duda spotted a fast clock. How can you reconcile the logs?",
        "turns": {
          "turn:rtg-2026:m36:aula-03:i4:1": {
            "line": "Erase the old time?",
            "options": {
              "option:rtg-2026:m36:aula-03:i4:1a": {
                "label": "Overwrite with adjusted time.",
                "reply": "The first value is gone."
              },
              "option:rtg-2026:m36:aula-03:i4:1b": {
                "label": "Keep both.",
                "reply": "I added a column."
              }
            }
          },
          "turn:rtg-2026:m36:aula-03:i4:2": {
            "line": "Missing minute. Fill it?",
            "options": {
              "option:rtg-2026:m36:aula-03:i4:2a": {
                "label": "Flag it.",
                "reply": "I left a blank band."
              },
              "option:rtg-2026:m36:aula-03:i4:2b": {
                "label": "Replay the prior scene.",
                "reply": "It looks repeated."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m36:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: What does each marker do on the alarm timeline?",
        "help": "Find the edges of lost coverage.",
        "feedback": {
          "correct": "The gap boundaries play opposite roles.",
          "incorrect": "Sound inside a gap cannot restore video."
        },
        "prompt": "What does each marker do on the alarm timeline?",
        "pairs": {
          "pair:rtg-2026:m36:aula-03:i5:1": {
            "left": "Video resumption",
            "right": "ends the gap"
          },
          "pair:rtg-2026:m36:aula-03:i5:2": {
            "left": "The last frame",
            "right": "opens the gap"
          },
          "pair:rtg-2026:m36:aula-03:i5:3": {
            "left": "A shared clock",
            "right": "aligns sources"
          },
          "pair:rtg-2026:m36:aula-03:i5:4": {
            "left": "The audible alert",
            "right": "marks an event"
          }
        }
      },
      "step:rtg-2026:m36:aula-03:fecho": {
        "kind": "presentation",
        "title": "Room clock",
        "body": "Use both outage boundaries to show where the visual record stops supporting the account."
      }
    },
    "activity:rtg-2026:m36:aula-04": {
      "step:rtg-2026:m36:aula-04:abertura": {
        "kind": "presentation",
        "title": "Beyond the last action",
        "body": "Today you will learn to connect room layout, tasks and equipment in a review.",
        "dialogue": {
          "setting": "Training room",
          "lines": [
            {
              "text": "The door stayed open again."
            },
            {
              "text": "Can we see the hall from here?"
            }
          ]
        }
      },
      "step:rtg-2026:m36:aula-04:conceito": {
        "kind": "presentation",
        "title": "Beyond the last action",
        "body": "A doorway out of sight can make a check difficult even for experienced staff. Watch the task on site and test how layout and controls affect each step.",
        "keyPoints": [
          "Desk placement creates a blind spot.",
          "Answering and monitoring compete for attention."
        ]
      },
      "interaction:rtg-2026:m36:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Which factor matters when a pillar hides the door?",
        "help": "Trace the sight line to the exit.",
        "feedback": {
          "correct": "Desk placement creates a blind spot.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which factor matters when a pillar hides the door?",
        "options": {
          "option:rtg-2026:m36:aula-04:i1:a": {
            "label": "The task",
            "explanation": "Two simultaneous demands compete for attention."
          },
          "option:rtg-2026:m36:aula-04:i1:b": {
            "label": "The interface",
            "explanation": "Adjacent buttons invite slips."
          },
          "option:rtg-2026:m36:aula-04:i1:c": {
            "label": "The team agreement",
            "explanation": "Agreed roles clarify who checks."
          },
          "option:rtg-2026:m36:aula-04:i1:d": {
            "label": "Room layout",
            "explanation": "Desk placement creates a blind spot."
          }
        }
      },
      "interaction:rtg-2026:m36:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda blames haste for the open door. How do you investigate?",
        "help": "Try the view from the desk.",
        "feedback": {
          "correct": "Recreating the position tests visibility.",
          "incorrect": "Guessing at haste leaves the blind spot unexplored."
        },
        "prompt": "Duda blames haste for the open door. How do you investigate?",
        "turns": {
          "turn:rtg-2026:m36:aula-04:i2:1": {
            "line": "Where do I stand?",
            "options": {
              "option:rtg-2026:m36:aula-04:i2:1a": {
                "label": "At the desk.",
                "reply": "The pillar hides the handle."
              },
              "option:rtg-2026:m36:aula-04:i2:1b": {
                "label": "In the middle of the hall.",
                "reply": "I can see everything here."
              }
            }
          },
          "turn:rtg-2026:m36:aula-04:i2:2": {
            "line": "Move the chair?",
            "options": {
              "option:rtg-2026:m36:aula-04:i2:2a": {
                "label": "Close the investigation.",
                "reply": "We still need a task trial."
              },
              "option:rtg-2026:m36:aula-04:i2:2b": {
                "label": "Test the view.",
                "reply": "I see the door now."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m36:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: What completes the telephone note?",
        "help": "Count concurrent demands.",
        "feedback": {
          "correct": "The call overlapped with monitoring.",
          "incorrect": "Overlap suggests competition between tasks."
        },
        "prompt": "What completes the telephone note?",
        "segments": [
          "A call during rounds created ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m36:aula-04:i3:2": "a mechanical failure",
          "token:rtg-2026:m36:aula-04:i3:3": "a physical barrier",
          "token:rtg-2026:m36:aula-04:i3:1": "divided attention"
        }
      },
      "interaction:rtg-2026:m36:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Spot the risks: The target is small and the companion can leave. What room hazards require review before exposure?",
        "help": "Follow the light and look for openings and unprotected people.",
        "feedback": {
          "correct": "Setup covers access, field and people's positions.",
          "incorrect": "The screen shields the operator but someone remains by the table."
        },
        "prompt": "The target is small and the companion can leave. What room hazards require review before exposure?",
        "regions": {
          "region:rtg-2026:m36:aula-04:i4:1": {
            "label": "Open door",
            "explanation": "The opening breaks the corridor barrier."
          },
          "region:rtg-2026:m36:aula-04:i4:2": {
            "label": "Person behind the screen",
            "explanation": "The operator is already behind shielding."
          },
          "region:rtg-2026:m36:aula-04:i4:3": {
            "label": "Light field",
            "explanation": "The field exceeds the small target."
          },
          "region:rtg-2026:m36:aula-04:i4:4": {
            "label": "Companion",
            "explanation": "The person beside the table can wait outside."
          },
          "region:rtg-2026:m36:aula-04:i4:5": {
            "label": "Stored apron",
            "explanation": "A stored apron does not indicate exposure."
          }
        }
      },
      "interaction:rtg-2026:m36:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: How do the factors explain effects in the door drill?",
        "help": "Separate physical position from work allocation.",
        "feedback": {
          "correct": "You found four points for intervention.",
          "incorrect": "Role allocation depends on a group decision."
        },
        "prompt": "How do the factors explain effects in the door drill?",
        "pairs": {
          "pair:rtg-2026:m36:aula-04:i5:1": {
            "left": "The interface",
            "right": "groups controls"
          },
          "pair:rtg-2026:m36:aula-04:i5:2": {
            "left": "Room layout",
            "right": "limits visibility"
          },
          "pair:rtg-2026:m36:aula-04:i5:3": {
            "left": "The team agreement",
            "right": "assigns roles"
          },
          "pair:rtg-2026:m36:aula-04:i5:4": {
            "left": "The task",
            "right": "divides attention"
          }
        }
      },
      "step:rtg-2026:m36:aula-04:fecho": {
        "kind": "presentation",
        "title": "Training room",
        "body": "Try one change at a time to see whether it improves the door view or reduces competing demands."
      }
    },
    "activity:rtg-2026:m36:aula-05": {
      "step:rtg-2026:m36:aula-05:abertura": {
        "kind": "presentation",
        "title": "A testable change",
        "body": "Today you will learn to choose a barrier and measure its use.",
        "dialogue": {
          "setting": "Improvement meeting",
          "lines": [
            {
              "text": "We added an arrow. Did it work?"
            },
            {
              "text": "What changed during checks?"
            }
          ]
        }
      },
      "step:rtg-2026:m36:aula-05:conceito": {
        "kind": "presentation",
        "title": "A testable change",
        "body": "A team tests a pause before sending orders and counts how often it happens among eligible orders. Compare periods using consistent criteria and track waiting time too.",
        "keyPoints": [
          "Stopping makes time to compare data.",
          "The base includes every order due for a pause."
        ]
      },
      "interaction:rtg-2026:m36:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Which barrier gives staff time to review dates before sending?",
        "help": "Think just before the click.",
        "feedback": {
          "correct": "Stopping makes time to compare data.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which barrier gives staff time to review dates before sending?",
        "options": {
          "option:rtg-2026:m36:aula-05:i1:a": {
            "label": "The pause",
            "explanation": "Stopping makes time to compare data."
          },
          "option:rtg-2026:m36:aula-05:i1:b": {
            "label": "The denominator",
            "explanation": "All eligible orders belong in the base."
          },
          "option:rtg-2026:m36:aula-05:i1:c": {
            "label": "The numerator",
            "explanation": "Only completed checks count here."
          },
          "option:rtg-2026:m36:aula-05:i1:d": {
            "label": "Waiting time",
            "explanation": "The queue may grow during testing."
          }
        }
      },
      "interaction:rtg-2026:m36:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: What role does each part of the pause trial play?",
        "help": "Find the base of the fraction.",
        "feedback": {
          "correct": "Waiting measures a side effect.",
          "incorrect": "Pause counts require separating chances from actions."
        },
        "prompt": "What role does each part of the pause trial play?",
        "pairs": {
          "pair:rtg-2026:m36:aula-05:i2:1": {
            "left": "The denominator",
            "right": "includes eligible orders"
          },
          "pair:rtg-2026:m36:aula-05:i2:2": {
            "left": "Waiting time",
            "right": "reveals possible delays"
          },
          "pair:rtg-2026:m36:aula-05:i2:3": {
            "left": "The pause",
            "right": "allows a check"
          },
          "pair:rtg-2026:m36:aula-05:i2:4": {
            "left": "The numerator",
            "right": "counts actual pauses"
          }
        }
      },
      "interaction:rtg-2026:m36:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: Which spreadsheet counts measure adherence to the pause?",
        "help": "Build a fraction of orders.",
        "feedback": {
          "correct": "The fraction compares actual and possible pauses.",
          "incorrect": "Minutes and posters cannot count opportunities."
        },
        "prompt": "Which spreadsheet counts measure adherence to the pause?",
        "options": {
          "option:rtg-2026:m36:aula-05:i3:a": {
            "label": "Eligible orders",
            "explanation": "Each eligible order offers a chance."
          },
          "option:rtg-2026:m36:aula-05:i3:b": {
            "label": "Minutes in line",
            "explanation": "Time signals possible delay."
          },
          "option:rtg-2026:m36:aula-05:i3:c": {
            "label": "Orders with pauses",
            "explanation": "These orders completed the step."
          },
          "option:rtg-2026:m36:aula-05:i3:d": {
            "label": "Posters at reception",
            "explanation": "One poster can guide many orders."
          }
        }
      },
      "interaction:rtg-2026:m36:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda counted more pauses on a busy shift. How can you compare?",
        "help": "Volume grew too.",
        "feedback": {
          "correct": "Proportions account for workload.",
          "incorrect": "Higher totals may reflect more orders."
        },
        "prompt": "Duda counted more pauses on a busy shift. How can you compare?",
        "turns": {
          "turn:rtg-2026:m36:aula-05:i4:1": {
            "line": "Counts doubled. Better?",
            "options": {
              "option:rtg-2026:m36:aula-05:i4:1a": {
                "label": "Celebrate the gain.",
                "reply": "I'll announce the total."
              },
              "option:rtg-2026:m36:aula-05:i4:1b": {
                "label": "Check volume.",
                "reply": "Orders tripled."
              }
            }
          },
          "turn:rtg-2026:m36:aula-05:i4:2": {
            "line": "And the queue?",
            "options": {
              "option:rtg-2026:m36:aula-05:i4:2a": {
                "label": "Time it.",
                "reply": "I have time stamps."
              },
              "option:rtg-2026:m36:aula-05:i4:2b": {
                "label": "Ignore it during testing.",
                "reply": "People are waiting."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m36:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: How do you plan a pilot starting with order selection?",
        "help": "Define the group before baseline.",
        "feedback": {
          "correct": "Baseline precedes intervention.",
          "incorrect": "Introducing the pause changes the initial picture."
        },
        "prompt": "How do you plan a pilot starting with order selection?",
        "items": {
          "item:rtg-2026:m36:aula-05:i5:2": "Measure current practice",
          "item:rtg-2026:m36:aula-05:i5:3": "Introduce the pause",
          "item:rtg-2026:m36:aula-05:i5:4": "Compare with baseline",
          "item:rtg-2026:m36:aula-05:i5:1": "Define eligibility"
        }
      },
      "step:rtg-2026:m36:aula-05:fecho": {
        "kind": "presentation",
        "title": "Improvement meeting",
        "body": "Record how many orders required a pause before calculating how often it happened."
      }
    },
    "activity:rtg-2026:m36:aula-06": {
      "step:rtg-2026:m36:aula-06:abertura": {
        "kind": "presentation",
        "title": "More reports, more risk?",
        "body": "Today you will learn to interpret changes in reporting volume.",
        "dialogue": {
          "setting": "Monthly dashboard",
          "lines": [
            {
              "text": "Reports doubled."
            },
            {
              "text": "When did reporting get easier?"
            }
          ]
        }
      },
      "step:rtg-2026:m36:aula-06:conceito": {
        "kind": "presentation",
        "title": "More reports, more risk?",
        "body": "Records depend on events as well as people's willingness and ability to report. Before comparing months, investigate workload and any changes to the reporting channel.",
        "keyPoints": [
          "Fewer fields reduce effort.",
          "Visit volume changes opportunities for events."
        ]
      },
      "interaction:rtg-2026:m36:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: What channel change might explain more reports without more events?",
        "help": "Look for reduced effort.",
        "feedback": {
          "correct": "Fewer fields reduce effort.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What channel change might explain more reports without more events?",
        "options": {
          "option:rtg-2026:m36:aula-06:i1:a": {
            "label": "Independent review",
            "explanation": "An audit looks beyond submissions."
          },
          "option:rtg-2026:m36:aula-06:i1:b": {
            "label": "The short form",
            "explanation": "Fewer fields reduce effort."
          },
          "option:rtg-2026:m36:aula-06:i1:c": {
            "label": "Room workload",
            "explanation": "More visits create more opportunities."
          },
          "option:rtg-2026:m36:aula-06:i1:d": {
            "label": "The report count",
            "explanation": "Totals include only reported cases."
          }
        }
      },
      "interaction:rtg-2026:m36:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: What headline can Duda use after the form change?",
        "help": "Limit the title to measured data.",
        "feedback": {
          "correct": "The headline respects dashboard limits.",
          "incorrect": "The dashboard misses unreported events."
        },
        "prompt": "What headline can Duda use after the form change?",
        "turns": {
          "turn:rtg-2026:m36:aula-06:i2:1": {
            "line": "Say risk rose?",
            "options": {
              "option:rtg-2026:m36:aula-06:i2:1a": {
                "label": "Reports rose.",
                "reply": "That's the chart axis."
              },
              "option:rtg-2026:m36:aula-06:i2:1b": {
                "label": "Room risk increased.",
                "reply": "I didn't measure risk."
              }
            }
          },
          "turn:rtg-2026:m36:aula-06:i2:2": {
            "line": "Mention the switch?",
            "options": {
              "option:rtg-2026:m36:aula-06:i2:2a": {
                "label": "Hide the change.",
                "reply": "Months look alike."
              },
              "option:rtg-2026:m36:aula-06:i2:2b": {
                "label": "Mark the date.",
                "reply": "I'll draw a line."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m36:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: What does each dashboard element help explain?",
        "help": "Separate effort from workload.",
        "feedback": {
          "correct": "Outside review broadens interpretation.",
          "incorrect": "Workload counts visits even without reports."
        },
        "prompt": "What does each dashboard element help explain?",
        "pairs": {
          "pair:rtg-2026:m36:aula-06:i3:1": {
            "left": "Independent review",
            "right": "offers other evidence"
          },
          "pair:rtg-2026:m36:aula-06:i3:2": {
            "left": "The report count",
            "right": "measures submissions"
          },
          "pair:rtg-2026:m36:aula-06:i3:3": {
            "left": "Room workload",
            "right": "changes exposure"
          },
          "pair:rtg-2026:m36:aula-06:i3:4": {
            "left": "The short form",
            "right": "eases submission"
          }
        }
      },
      "interaction:rtg-2026:m36:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Rapid round: Which bulletin conclusions survive review?",
        "help": "Question what the channel misses.",
        "feedback": {
          "correct": "You separated reporting from occurrence.",
          "incorrect": "Silence can also hide access problems."
        },
        "prompt": "Which bulletin conclusions survive review?",
        "statements": {
          "statement:rtg-2026:m36:aula-06:i4:1": {
            "text": "Dating changes helps.",
            "explanation": "Dates separate collection conditions."
          },
          "statement:rtg-2026:m36:aula-06:i4:2": {
            "text": "Totals measure actual risk.",
            "explanation": "Missing events and exposure matter."
          },
          "statement:rtg-2026:m36:aula-06:i4:3": {
            "text": "Staff may report more.",
            "explanation": "Training may encourage reporting."
          },
          "statement:rtg-2026:m36:aula-06:i4:4": {
            "text": "Access affects reports.",
            "explanation": "A lost password can block submission."
          },
          "statement:rtg-2026:m36:aula-06:i4:5": {
            "text": "Every event yields a form.",
            "explanation": "An episode can go unnoticed."
          },
          "statement:rtg-2026:m36:aula-06:i4:6": {
            "text": "Zero forms guarantee safety.",
            "explanation": "Events can remain unreported."
          }
        }
      },
      "interaction:rtg-2026:m36:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: How do you prepare a meeting comparing months around a channel change?",
        "help": "Locate the switch before grouping data.",
        "feedback": {
          "correct": "Grouping reflects the channel change.",
          "incorrect": "Early conclusions ignore volume differences."
        },
        "prompt": "How do you prepare a meeting comparing months around a channel change?",
        "items": {
          "item:rtg-2026:m36:aula-06:i5:2": "Group months by date",
          "item:rtg-2026:m36:aula-06:i5:1": "Date the switch",
          "item:rtg-2026:m36:aula-06:i5:4": "Write a qualified conclusion",
          "item:rtg-2026:m36:aula-06:i5:3": "Check each group's volume"
        }
      },
      "step:rtg-2026:m36:aula-06:fecho": {
        "kind": "presentation",
        "title": "Monthly dashboard",
        "body": "When presenting the chart, mark the form change and explain what the count misses."
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m36:aula-01:c1": {
      "prompt": "With two similar names in line, which action opened someone else's chart?",
      "options": {
        "option:rtg-2026:m36:aula-01:c1:a": "The queue layout",
        "option:rtg-2026:m36:aula-01:c1:b": "The report",
        "option:rtg-2026:m36:aula-01:c1:c": "The check",
        "option:rtg-2026:m36:aula-01:c1:d": "Record selection"
      },
      "feedback": {
        "correct": "Choosing the next row opens another person's file.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m36:aula-01:c2": {
      "prompt": "What screen detail encouraged a click on the adjacent row?",
      "options": {
        "option:rtg-2026:m36:aula-01:c2:a": "Two dates of birth differ.",
        "option:rtg-2026:m36:aula-01:c2:b": "The cursor opens the row below.",
        "option:rtg-2026:m36:aula-01:c2:c": "Two similar names sit side by side.",
        "option:rtg-2026:m36:aula-01:c2:d": "Lia records the pause and its cause."
      },
      "feedback": {
        "correct": "The queue layout puts similar names together.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m36:aula-02:c1": {
      "prompt": "How would you classify the idea that fatigue played a role?",
      "options": {
        "option:rtg-2026:m36:aula-02:c1:a": "The suspicion",
        "option:rtg-2026:m36:aula-02:c1:b": "The access log",
        "option:rtg-2026:m36:aula-02:c1:c": "The gap",
        "option:rtg-2026:m36:aula-02:c1:d": "The screenshot"
      },
      "feedback": {
        "correct": "Fatigue is an explanation still awaiting evidence.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m36:aula-02:c2": {
      "prompt": "Which diary entry dates the login?",
      "options": {
        "option:rtg-2026:m36:aula-02:c2:a": "Speech before the alert is missing.",
        "option:rtg-2026:m36:aula-02:c2:b": "The screen shows a yellow warning.",
        "option:rtg-2026:m36:aula-02:c2:c": "Noise may have distracted the team.",
        "option:rtg-2026:m36:aula-02:c2:d": "The session began at eight."
      },
      "feedback": {
        "correct": "The access log documents entry.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m36:aula-03:c1": {
      "prompt": "Which marker starts the missing stretch when the screen freezes?",
      "options": {
        "option:rtg-2026:m36:aula-03:c1:a": "A shared clock",
        "option:rtg-2026:m36:aula-03:c1:b": "The last frame",
        "option:rtg-2026:m36:aula-03:c1:c": "Video resumption",
        "option:rtg-2026:m36:aula-03:c1:d": "The audible alert"
      },
      "feedback": {
        "correct": "The last valid image marks the start of lost coverage.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m36:aula-03:c2": {
      "prompt": "Which entry closes the visual gap?",
      "options": {
        "option:rtg-2026:m36:aula-03:c2:a": "The camera shows the table again.",
        "option:rtg-2026:m36:aula-03:c2:b": "Audio captures a beep during the gap.",
        "option:rtg-2026:m36:aula-03:c2:c": "Cameras use the panel clock.",
        "option:rtg-2026:m36:aula-03:c2:d": "Video freezes at nine o'clock."
      },
      "feedback": {
        "correct": "Video resumption ends the gap.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m36:aula-04:c1": {
      "prompt": "Which factor adds load when staff take calls while watching the entrance?",
      "options": {
        "option:rtg-2026:m36:aula-04:c1:a": "The team agreement",
        "option:rtg-2026:m36:aula-04:c1:b": "Room layout",
        "option:rtg-2026:m36:aula-04:c1:c": "The task",
        "option:rtg-2026:m36:aula-04:c1:d": "The interface"
      },
      "feedback": {
        "correct": "Answering and monitoring compete for attention.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m36:aula-04:c2": {
      "prompt": "What finding points to panel control design?",
      "options": {
        "option:rtg-2026:m36:aula-04:c2:a": "Staff answer calls and watch the door.",
        "option:rtg-2026:m36:aula-04:c2:b": "Two identical keys sit side by side.",
        "option:rtg-2026:m36:aula-04:c2:c": "Caio watches the door while Lia answers.",
        "option:rtg-2026:m36:aula-04:c2:d": "Shelving blocks the entrance."
      },
      "feedback": {
        "correct": "The interface groups controls.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m36:aula-05:c1": {
      "prompt": "Which part of the fraction includes even orders without a pause?",
      "options": {
        "option:rtg-2026:m36:aula-05:c1:a": "The numerator",
        "option:rtg-2026:m36:aula-05:c1:b": "Waiting time",
        "option:rtg-2026:m36:aula-05:c1:c": "The pause",
        "option:rtg-2026:m36:aula-05:c1:d": "The denominator"
      },
      "feedback": {
        "correct": "The base includes every order due for a pause.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m36:aula-05:c2": {
      "prompt": "Which note counts completed checks?",
      "options": {
        "option:rtg-2026:m36:aula-05:c2:a": "Lia checks the date before sending.",
        "option:rtg-2026:m36:aula-05:c2:b": "There were a hundred chances to pause.",
        "option:rtg-2026:m36:aula-05:c2:c": "Eighty orders included a pause.",
        "option:rtg-2026:m36:aula-05:c2:d": "The wait rose from two to three minutes."
      },
      "feedback": {
        "correct": "The numerator counts actual pauses.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m36:aula-06:c1": {
      "prompt": "What varies when visit numbers grow?",
      "options": {
        "option:rtg-2026:m36:aula-06:c1:a": "Room workload",
        "option:rtg-2026:m36:aula-06:c1:b": "The report count",
        "option:rtg-2026:m36:aula-06:c1:c": "Independent review",
        "option:rtg-2026:m36:aula-06:c1:d": "The short form"
      },
      "feedback": {
        "correct": "Visit volume changes opportunities for events.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m36:aula-06:c2": {
      "prompt": "Which entry describes submissions alone?",
      "options": {
        "option:rtg-2026:m36:aula-06:c2:a": "Lia reviewed a sample of charts.",
        "option:rtg-2026:m36:aula-06:c2:b": "Entries now fit on one screen.",
        "option:rtg-2026:m36:aula-06:c2:c": "Twice as many people came in.",
        "option:rtg-2026:m36:aula-06:c2:d": "The unit received twelve forms."
      },
      "feedback": {
        "correct": "The report count measures submissions.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m36:aula-01": {
      "hook": "At intake a record can move through the queue even if it belongs to someone else.",
      "guided": {
        "prompt": "After the pause, what leaves a trail for review?",
        "options": {
          "option:rtg-2026:m36:aula-01:rg:a": "Two dates of birth differ.",
          "option:rtg-2026:m36:aula-01:rg:b": "The cursor opens the row below.",
          "option:rtg-2026:m36:aula-01:rg:c": "Two similar names sit side by side.",
          "option:rtg-2026:m36:aula-01:rg:d": "Lia records the pause and its cause."
        },
        "feedback": {
          "correct": "The report preserves the sequence.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "At collection, what does the label-to-order check do?",
        "options": {
          "option:rtg-2026:m36:aula-01:rt:a": "introduces the mix-up",
          "option:rtg-2026:m36:aula-01:rt:b": "puts similar names together",
          "option:rtg-2026:m36:aula-01:rt:c": "preserves the sequence",
          "option:rtg-2026:m36:aula-01:rt:d": "detects the mismatch"
        },
        "feedback": {
          "correct": "Two dates of birth differ.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m36:aula-02": {
      "hook": "The recording shows two alerts, but the reason for the delay remains open.",
      "guided": {
        "prompt": "With the microphone off, what went unrecorded?",
        "options": {
          "option:rtg-2026:m36:aula-02:rg:a": "Speech before the alert is missing.",
          "option:rtg-2026:m36:aula-02:rg:b": "The screen shows a yellow warning.",
          "option:rtg-2026:m36:aula-02:rg:c": "Noise may have distracted the team.",
          "option:rtg-2026:m36:aula-02:rg:d": "The session began at eight."
        },
        "feedback": {
          "correct": "The gap limits the team's analysis.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "What does a screenshot preserve on the frozen panel?",
        "options": {
          "option:rtg-2026:m36:aula-02:rt:a": "shows the alert",
          "option:rtg-2026:m36:aula-02:rt:b": "suggests a cause",
          "option:rtg-2026:m36:aula-02:rt:c": "documents entry",
          "option:rtg-2026:m36:aula-02:rt:d": "limits the team's analysis"
        },
        "feedback": {
          "correct": "The screen shows a yellow warning.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m36:aula-03": {
      "hook": "Before combining two sources, check whether they share a time reference.",
      "guided": {
        "prompt": "What places the warning during camera failure?",
        "options": {
          "option:rtg-2026:m36:aula-03:rg:a": "The camera shows the table again.",
          "option:rtg-2026:m36:aula-03:rg:b": "Audio captures a beep during the gap.",
          "option:rtg-2026:m36:aula-03:rg:c": "Cameras use the panel clock.",
          "option:rtg-2026:m36:aula-03:rg:d": "Video freezes at nine o'clock."
        },
        "feedback": {
          "correct": "The audible alert marks an event.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "When reviewing two videos, what does a shared clock do?",
        "options": {
          "option:rtg-2026:m36:aula-03:rt:a": "marks an event",
          "option:rtg-2026:m36:aula-03:rt:b": "aligns sources",
          "option:rtg-2026:m36:aula-03:rt:c": "opens the gap",
          "option:rtg-2026:m36:aula-03:rt:d": "ends the gap"
        },
        "feedback": {
          "correct": "Cameras use the panel clock.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m36:aula-04": {
      "hook": "A doorway out of sight can make a check difficult even for experienced staff.",
      "guided": {
        "prompt": "What change identifies who monitors entry?",
        "options": {
          "option:rtg-2026:m36:aula-04:rg:a": "Staff answer calls and watch the door.",
          "option:rtg-2026:m36:aula-04:rg:b": "Two identical keys sit side by side.",
          "option:rtg-2026:m36:aula-04:rg:c": "Caio watches the door while Lia answers.",
          "option:rtg-2026:m36:aula-04:rg:d": "Shelving blocks the entrance."
        },
        "feedback": {
          "correct": "The team agreement assigns roles.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "When a divider covers the window, how does the layout affect work?",
        "options": {
          "option:rtg-2026:m36:aula-04:rt:a": "groups controls",
          "option:rtg-2026:m36:aula-04:rt:b": "assigns roles",
          "option:rtg-2026:m36:aula-04:rt:c": "limits visibility",
          "option:rtg-2026:m36:aula-04:rt:d": "divides attention"
        },
        "feedback": {
          "correct": "Shelving blocks the entrance.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m36:aula-05": {
      "hook": "A team tests a pause before sending orders and counts how often it happens among eligible orders.",
      "guided": {
        "prompt": "Which observation suggests a cost to the queue?",
        "options": {
          "option:rtg-2026:m36:aula-05:rg:a": "Lia checks the date before sending.",
          "option:rtg-2026:m36:aula-05:rg:b": "There were a hundred chances to pause.",
          "option:rtg-2026:m36:aula-05:rg:c": "Eighty orders included a pause.",
          "option:rtg-2026:m36:aula-05:rg:d": "The wait rose from two to three minutes."
        },
        "feedback": {
          "correct": "Waiting time reveals possible delays.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "At the intake desk, what does pausing enable?",
        "options": {
          "option:rtg-2026:m36:aula-05:rt:a": "includes eligible orders",
          "option:rtg-2026:m36:aula-05:rt:b": "counts actual pauses",
          "option:rtg-2026:m36:aula-05:rt:c": "reveals possible delays",
          "option:rtg-2026:m36:aula-05:rt:d": "allows a check"
        },
        "feedback": {
          "correct": "Lia checks the date before sending.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m36:aula-06": {
      "hook": "Records depend on events as well as people's willingness and ability to report.",
      "guided": {
        "prompt": "What lets you check reports against another source?",
        "options": {
          "option:rtg-2026:m36:aula-06:rg:a": "Lia reviewed a sample of charts.",
          "option:rtg-2026:m36:aula-06:rg:b": "Entries now fit on one screen.",
          "option:rtg-2026:m36:aula-06:rg:c": "Twice as many people came in.",
          "option:rtg-2026:m36:aula-06:rg:d": "The unit received twelve forms."
        },
        "feedback": {
          "correct": "Independent review offers other evidence.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "After dashboard simplification, what does the short form do?",
        "options": {
          "option:rtg-2026:m36:aula-06:rt:a": "eases submission",
          "option:rtg-2026:m36:aula-06:rt:b": "changes exposure",
          "option:rtg-2026:m36:aula-06:rt:c": "measures submissions",
          "option:rtg-2026:m36:aula-06:rt:d": "offers other evidence"
        },
        "feedback": {
          "correct": "Entries now fit on one screen.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
