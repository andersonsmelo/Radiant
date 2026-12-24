// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M35_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m35",
  "unitId": "unit:rtg-2026:m35",
  "contentVersion": "rtg-2026-m35-v1",
  "locale": "en-US",
  "materialSha256": "1e9df5a5b5cb7eb631ba1b8bd6ac6b6747e15926f33e66999116d4105458e8ff",
  "presentation": {
    "title": "Teamwork under interruption",
    "description": "Practice resuming tasks, speaking up and sharing responsibility in the room.",
    "unitTitle": "Teamwork under interruption",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Teamwork under interruption."
    }
  },
  "activities": {
    "activity:rtg-2026:m35:aula-01": {
      "step:rtg-2026:m35:aula-01:abertura": {
        "kind": "presentation",
        "title": "Two tasks at once",
        "body": "Today you will learn to locate the step at risk during an interruption.",
        "dialogue": {
          "setting": "Shift handoff",
          "lines": [
            {
              "text": "The phone rang between the wristband and the order. Where was I?"
            },
            {
              "text": "Before ticking the box, tell me which sources you actually compared."
            }
          ]
        }
      },
      "step:rtg-2026:m35:aula-01:conceito": {
        "kind": "presentation",
        "title": "Two tasks at once",
        "body": "An interruption separates what you saw from what you actually compared. During identification distinguish reading, cross-checking and recording. If the screen changes, pause and return to the source with the team. Remembering a name does not establish that the same order is open.",
        "keyPoints": [
          "During identification distinguish reading, cross-checking and recording.",
          "Remembering a name does not establish that the same order is open."
        ]
      },
      "interaction:rtg-2026:m35:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Before opening the order Lia says she read the wristband. Which step has she completed?",
        "help": "How many sources has Lia checked so far?",
        "feedback": {
          "correct": "Lia obtained the wristband details and has yet to cross-check them.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Before opening the order Lia says she read the wristband. Which step has she completed?",
        "options": {
          "option:rtg-2026:m35:aula-01:i1:a": {
            "label": "Interruption",
            "explanation": "No second task drew Lia away from the wristband."
          },
          "option:rtg-2026:m35:aula-01:i1:b": {
            "label": "Comparison",
            "explanation": "Without opening the order Lia still lacks a second source."
          },
          "option:rtg-2026:m35:aula-01:i1:c": {
            "label": "Reading",
            "explanation": "Lia obtained the wristband details and has yet to cross-check them."
          },
          "option:rtg-2026:m35:aula-01:i1:d": {
            "label": "Resumption",
            "explanation": "Resuming would require an earlier pause Lia never mentioned."
          }
        }
      },
      "interaction:rtg-2026:m35:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: A call drew Duda away from the identification screen. How can you help her resume?",
        "help": "The displayed order may have changed during the call.",
        "feedback": {
          "correct": "You located the break between reading and cross-checking.",
          "incorrect": "After the call check which order is open before using the details."
        },
        "prompt": "A call drew Duda away from the identification screen. How can you help her resume?",
        "turns": {
          "turn:rtg-2026:m35:aula-01:i2:1": {
            "line": "I remember the name. Can I continue?",
            "options": {
              "option:rtg-2026:m35:aula-01:i2:1a": {
                "label": "Restart the check.",
                "reply": "I’ll reopen the record and check it against the wristband."
              },
              "option:rtg-2026:m35:aula-01:i2:1b": {
                "label": "Use the remembered name to finish the record.",
                "reply": "I remember the name but the screen may have changed."
              }
            }
          },
          "turn:rtg-2026:m35:aula-01:i2:2": {
            "line": "When I took the call between readings, what happened to the check?",
            "options": {
              "option:rtg-2026:m35:aula-01:i2:2a": {
                "label": "Taking the call was already a return to the check.",
                "reply": "But I’m still on the phone and haven’t returned to the record."
              },
              "option:rtg-2026:m35:aula-01:i2:2b": {
                "label": "The call interrupted the check.",
                "reply": "The call diverts attention before the sources are compared."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m35:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: If the phone rings after you read the wristband, how do you pause and repeat the check in order?",
        "help": "Return to the sources before completing the record.",
        "feedback": {
          "correct": "Read the wristband and open the order. When the call comes in, mark the pause.",
          "incorrect": "On return, retrieve the original sources. Repeat the comparison before recording."
        },
        "prompt": "If the phone rings after you read the wristband, how do you pause and repeat the check in order?",
        "items": {
          "item:rtg-2026:m35:aula-01:i3:4": "Repeat the comparison before recording.",
          "item:rtg-2026:m35:aula-01:i3:1": "Read the wristband and open the order.",
          "item:rtg-2026:m35:aula-01:i3:2": "When the call comes in, mark the pause.",
          "item:rtg-2026:m35:aula-01:i3:3": "On return, retrieve the original sources."
        }
      },
      "interaction:rtg-2026:m35:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: In the other shift’s account, which part describes each identification step?",
        "help": "Distinguish opening a record from cross-checking details.",
        "feedback": {
          "correct": "Reading gathers details from just one source. A competing demand breaks the ongoing sequence.",
          "incorrect": "Returning to the source marks a restart after the pause. Two sources are checked against each other for agreement."
        },
        "prompt": "In the other shift’s account, which part describes each identification step?",
        "pairs": {
          "pair:rtg-2026:m35:aula-01:i4:1": {
            "left": "Reading",
            "right": "I copied the details on screen."
          },
          "pair:rtg-2026:m35:aula-01:i4:2": {
            "left": "Interruption",
            "right": "Another team asked for help just then."
          },
          "pair:rtg-2026:m35:aula-01:i4:3": {
            "left": "Resumption",
            "right": "I returned to the source record to start again."
          },
          "pair:rtg-2026:m35:aula-01:i4:4": {
            "left": "Comparison",
            "right": "I compared name and date of birth in both sources."
          }
        }
      },
      "interaction:rtg-2026:m35:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What event in the check does Caio describe when he says another team asked for help just then?",
        "help": "Notice what diverted Caio’s attention.",
        "feedback": {
          "correct": "The call for help pulled Caio away from the ongoing comparison.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What event in the check does Caio describe when he says another team asked for help just then?",
        "context": "Caio was comparing the wristband with the order when the next room called him.",
        "options": {
          "option:rtg-2026:m35:aula-01:i5:a": {
            "label": "Interruption",
            "explanation": "The call for help pulled Caio away from the ongoing comparison."
          },
          "option:rtg-2026:m35:aula-01:i5:b": {
            "label": "Reading",
            "explanation": "Caio had already read the wristband when called."
          },
          "option:rtg-2026:m35:aula-01:i5:c": {
            "label": "Resumption",
            "explanation": "The account ends before Caio returns to the workstation."
          },
          "option:rtg-2026:m35:aula-01:i5:d": {
            "label": "Comparison",
            "explanation": "Comparison was the task the call suspended."
          }
        }
      },
      "step:rtg-2026:m35:aula-01:fecho": {
        "kind": "presentation",
        "title": "Two tasks at once",
        "body": "After an interruption, say how far you got. If the screen changed, retrieve the sources before completing the check."
      }
    },
    "activity:rtg-2026:m35:aula-02": {
      "step:rtg-2026:m35:aula-02:abertura": {
        "kind": "presentation",
        "title": "Resuming safely",
        "body": "Today you will learn to separate the last confirmed step from pending work.",
        "dialogue": {
          "setting": "Shift handoff",
          "lines": [
            {
              "text": "The screen is back. Did the transfer finish?"
            },
            {
              "text": "Let’s see what the sender logged and how the receiver replied."
            }
          ]
        }
      },
      "step:rtg-2026:m35:aula-02:conceito": {
        "kind": "presentation",
        "title": "Resuming safely",
        "body": "In the path from order to archive, an open screen only shows your location. Find the last step with evidence, identify what remains and agree who will check it. If confirmation is missing, check the destination before resending. Record the response.",
        "keyPoints": [
          "Find the last step with evidence, identify what remains and agree who will check it.",
          "If confirmation is missing, check the destination before resending."
        ]
      },
      "interaction:rtg-2026:m35:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: The workstation log only says the series was sent. Which event is documented?",
        "help": "Check which side sent the message.",
        "feedback": {
          "correct": "The send record establishes that the series left the source.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "The workstation log only says the series was sent. Which event is documented?",
        "options": {
          "option:rtg-2026:m35:aula-02:i1:a": {
            "label": "Outcome",
            "explanation": "Delivery outcome depends on the archive’s response."
          },
          "option:rtg-2026:m35:aula-02:i1:b": {
            "label": "Pending work",
            "explanation": "Arrival is pending but the question asks what was logged."
          },
          "option:rtg-2026:m35:aula-02:i1:c": {
            "label": "Assignment",
            "explanation": "The station log does not choose who will follow up."
          },
          "option:rtg-2026:m35:aula-02:i1:d": {
            "label": "Dispatch",
            "explanation": "The send record establishes that the series left the source."
          }
        }
      },
      "interaction:rtg-2026:m35:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda lost the confirmation when the screen froze. How can you prevent a duplicate transfer?",
        "help": "Look for evidence beyond the sending station.",
        "feedback": {
          "correct": "You sought confirmation where the series should arrive.",
          "incorrect": "Resending before checking the archive risks duplicating a delivered series."
        },
        "prompt": "Duda lost the confirmation when the screen froze. How can you prevent a duplicate transfer?",
        "turns": {
          "turn:rtg-2026:m35:aula-02:i2:1": {
            "line": "It was sent. Should I resend now?",
            "options": {
              "option:rtg-2026:m35:aula-02:i2:1a": {
                "label": "Send another copy without waiting for confirmation.",
                "reply": "I might duplicate a series that already arrived."
              },
              "option:rtg-2026:m35:aula-02:i2:1b": {
                "label": "Check the destination.",
                "reply": "I’ll call the team receiving the series."
              }
            }
          },
          "turn:rtg-2026:m35:aula-02:i2:2": {
            "line": "I’m missing the series receipt. How should I flag that at handoff?",
            "options": {
              "option:rtg-2026:m35:aula-02:i2:2a": {
                "label": "Flag receipt as pending.",
                "reply": "Destination evidence is missing despite a recorded send event."
              },
              "option:rtg-2026:m35:aula-02:i2:2b": {
                "label": "Record that the search was already assigned.",
                "reply": "I haven’t arranged who will look for the receipt yet."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m35:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: After a network failure, in what order would you investigate a transfer without a receipt?",
        "help": "Identify the missing evidence before assigning the search.",
        "feedback": {
          "correct": "Find the last logged event. Identify the missing confirmation.",
          "incorrect": "Agree who will check the destination. Record the destination’s response."
        },
        "prompt": "After a network failure, in what order would you investigate a transfer without a receipt?",
        "items": {
          "item:rtg-2026:m35:aula-02:i3:3": "Agree who will check the destination.",
          "item:rtg-2026:m35:aula-02:i3:1": "Find the last logged event.",
          "item:rtg-2026:m35:aula-02:i3:4": "Record the destination’s response.",
          "item:rtg-2026:m35:aula-02:i3:2": "Identify the missing confirmation."
        }
      },
      "interaction:rtg-2026:m35:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: The team exchanged messages about an alert. What role does each play in follow-up?",
        "help": "A request to a colleague still awaits a reply.",
        "feedback": {
          "correct": "The logged event proves dispatch but not delivery. Missing confirmation leaves delivery unresolved.",
          "incorrect": "A colleague is asked to contact the destination. The receiver’s response establishes arrival."
        },
        "prompt": "The team exchanged messages about an alert. What role does each play in follow-up?",
        "pairs": {
          "pair:rtg-2026:m35:aula-02:i4:1": {
            "left": "Dispatch",
            "right": "The log confirms that the message went out."
          },
          "pair:rtg-2026:m35:aula-02:i4:2": {
            "left": "Pending work",
            "right": "We do not know whether the team received the message."
          },
          "pair:rtg-2026:m35:aula-02:i4:3": {
            "left": "Assignment",
            "right": "Caio, ask the team that receives alerts."
          },
          "pair:rtg-2026:m35:aula-02:i4:4": {
            "left": "Outcome",
            "right": "The team confirmed receipt of the full alert."
          }
        }
      },
      "interaction:rtg-2026:m35:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: If nobody knows whether the alert arrived, how should you classify that information?",
        "help": "Distinguish an open question from confirmed delivery.",
        "feedback": {
          "correct": "Without a receipt, checking arrival remains unfinished work.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "If nobody knows whether the alert arrived, how should you classify that information?",
        "context": "The workstation is back online and the alert appears under sent items. The archive has no receipt.",
        "options": {
          "option:rtg-2026:m35:aula-02:i5:a": {
            "label": "Dispatch",
            "explanation": "Seeing the alert in sent items proves dispatch but leaves arrival open."
          },
          "option:rtg-2026:m35:aula-02:i5:b": {
            "label": "Pending work",
            "explanation": "Without a receipt, checking arrival remains unfinished work."
          },
          "option:rtg-2026:m35:aula-02:i5:c": {
            "label": "Outcome",
            "explanation": "A missing receipt does not establish failure."
          },
          "option:rtg-2026:m35:aula-02:i5:d": {
            "label": "Assignment",
            "explanation": "Assigning the search requires saying who will check the archive."
          }
        }
      },
      "step:rtg-2026:m35:aula-02:fecho": {
        "kind": "presentation",
        "title": "Resuming safely",
        "body": "At handoff, report the last verified event, the outstanding check and who will follow up."
      }
    },
    "activity:rtg-2026:m35:aula-03": {
      "step:rtg-2026:m35:aula-03:abertura": {
        "kind": "presentation",
        "title": "Closed-loop communication",
        "body": "Today you will learn to close a message with a read-back and confirmation.",
        "dialogue": {
          "setting": "Shift handoff",
          "lines": [
            {
              "text": "I said I heard. Does the team know what I understood?"
            },
            {
              "text": "Tell me what you’re going to check before we move the stretcher."
            }
          ]
        }
      },
      "step:rtg-2026:m35:aula-03:conceito": {
        "kind": "presentation",
        "title": "Closed-loop communication",
        "body": "Before moving the stretcher, one colleague addresses another. The receiver repeats the action and target. The sender compares the read-back with the intent and confirms or corrects it. After a correction listen for a new read-back. Understanding a task and reporting completion are separate events.",
        "keyPoints": [
          "The receiver repeats the action and target.",
          "Understanding a task and reporting completion are separate events."
        ]
      },
      "interaction:rtg-2026:m35:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: At the stretcher Lia says “Caio, check the brakes.” What part of the exchange is she starting?",
        "help": "Who is giving the first instruction?",
        "feedback": {
          "correct": "Lia addresses Caio by name and specifies the brake check.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "At the stretcher Lia says “Caio, check the brakes.” What part of the exchange is she starting?",
        "options": {
          "option:rtg-2026:m35:aula-03:i1:a": {
            "label": "Request",
            "explanation": "Lia addresses Caio by name and specifies the brake check."
          },
          "option:rtg-2026:m35:aula-03:i1:b": {
            "label": "Read-back",
            "explanation": "Caio will read the request back after hearing Lia."
          },
          "option:rtg-2026:m35:aula-03:i1:c": {
            "label": "Confirmation",
            "explanation": "Caio has not yet replied for Lia to verify his understanding."
          },
          "option:rtg-2026:m35:aula-03:i1:d": {
            "label": "Task result",
            "explanation": "Requesting a check does not establish that the brakes were checked."
          }
        }
      },
      "interaction:rtg-2026:m35:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Caio heard the request about the brakes. How can Lia tell exactly what Caio understood?",
        "help": "Include the action and the part of the stretcher.",
        "feedback": {
          "correct": "A read-back lets the sender catch a mistaken target before action.",
          "incorrect": "Just saying “I heard” leaves the choice of brakes unclear."
        },
        "prompt": "Caio heard the request about the brakes. How can Lia tell exactly what Caio understood?",
        "turns": {
          "turn:rtg-2026:m35:aula-03:i2:1": {
            "line": "Can I just say I heard?",
            "options": {
              "option:rtg-2026:m35:aula-03:i2:1a": {
                "label": "Repeat the task.",
                "reply": "I’ll say aloud what I plan to check."
              },
              "option:rtg-2026:m35:aula-03:i2:1b": {
                "label": "Say you heard and await another instruction.",
                "reply": "If I only say I heard, Lia cannot tell what I understood."
              }
            }
          },
          "turn:rtg-2026:m35:aula-03:i2:2": {
            "line": "If I answer “I’ll check the stretcher brakes,” which part of the loop have I completed?",
            "options": {
              "option:rtg-2026:m35:aula-03:i2:2a": {
                "label": "You confirmed the receiver’s response.",
                "reply": "But Lia still has to tell me whether I understood her request."
              },
              "option:rtg-2026:m35:aula-03:i2:2b": {
                "label": "You read the request back.",
                "reply": "The receiver repeats the action and target before acting."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m35:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: If Caio heard the request accurately, how do the statements run through completion of the task?",
        "help": "Understanding is confirmed before completed work is reported.",
        "feedback": {
          "correct": "Address the request to a colleague. Listen to the read-back.",
          "incorrect": "Confirm the read-back matches the request. Receive the report after completion."
        },
        "prompt": "If Caio heard the request accurately, how do the statements run through completion of the task?",
        "items": {
          "item:rtg-2026:m35:aula-03:i3:2": "Listen to the read-back.",
          "item:rtg-2026:m35:aula-03:i3:3": "Confirm the read-back matches the request.",
          "item:rtg-2026:m35:aula-03:i3:4": "Receive the report after completion.",
          "item:rtg-2026:m35:aula-03:i3:1": "Address the request to a colleague."
        }
      },
      "interaction:rtg-2026:m35:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Rapid round: In the door drill Lia reads back her task and later reports the result. Which classifications fit the exchange?",
        "help": "Ask who is speaking and whether the action is over.",
        "feedback": {
          "correct": "The receiver repeats the action and target.",
          "incorrect": "Understanding a task and reporting completion are separate events."
        },
        "prompt": "In the door drill Lia reads back her task and later reports the result. Which classifications fit the exchange?",
        "statements": {
          "statement:rtg-2026:m35:aula-03:i4:1": {
            "text": "“I will check the room door.” · Request.",
            "explanation": "The speaker plans to act rather than asking someone else."
          },
          "statement:rtg-2026:m35:aula-03:i4:2": {
            "text": "“I will check the room door.” · Read-back.",
            "explanation": "The receiver repeats what she will check in the room."
          },
          "statement:rtg-2026:m35:aula-03:i4:3": {
            "text": "“Yes, the room door is what I asked for.” · Confirmation.",
            "explanation": "The sender recognizes the door named in the request."
          },
          "statement:rtg-2026:m35:aula-03:i4:4": {
            "text": "“Lia, check the room door.” · Task result.",
            "explanation": "The instruction to Lia leaves the check for later."
          },
          "statement:rtg-2026:m35:aula-03:i4:5": {
            "text": "“Yes, the room door is what I asked for.” · Read-back.",
            "explanation": "The person who requested the door check is validating the reply."
          },
          "statement:rtg-2026:m35:aula-03:i4:6": {
            "text": "“Lia, check the room door.” · Request.",
            "explanation": "Lia receives a specific task about the room door."
          }
        }
      },
      "interaction:rtg-2026:m35:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Animated explanation: How does the blue robot check that the amber robot understood the request?",
        "help": "Compare the list going out with the one coming back.",
        "feedback": {
          "correct": "Lia repeated the same action on the same list.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How does the blue robot check that the amber robot understood the request?",
        "question": "After hearing “Lia, check the list”, Lia says “I will check the list”. Which step is this?",
        "steps": {
          "frame:rtg-2026:m35:aula-03:i5:1": {
            "caption": "The blue robot sends the request to the amber robot.",
            "description": "Blue robot on the left, amber robot on the right. An arc of blue dots passes overhead, and a bubble with a list is beside the amber robot. Only coin 1 is lit."
          },
          "frame:rtg-2026:m35:aula-03:i5:2": {
            "caption": "The receiver sends the request back so the sender can check what was understood.",
            "description": "The bubble with the list is beside the blue robot. Amber dots pass below and complete a circle with the blue ones above. Coins 1 and 2 are lit."
          },
          "frame:rtg-2026:m35:aula-03:i5:3": {
            "caption": "The blue robot confirms the returned message and closes the loop.",
            "description": "Between the robots is a closed ring, blue on top and amber below. In the center, the list has a badge with a check mark. Coins 1, 2 and 3 are lit."
          }
        },
        "options": {
          "option:rtg-2026:m35:aula-03:i5:a": {
            "label": "Request",
            "explanation": "The original request came from the person addressing Lia, not her reply."
          },
          "option:rtg-2026:m35:aula-03:i5:b": {
            "label": "Task result",
            "explanation": "“I will check” places the list review in the future."
          },
          "option:rtg-2026:m35:aula-03:i5:c": {
            "label": "Read-back",
            "explanation": "Lia repeated the same action on the same list."
          },
          "option:rtg-2026:m35:aula-03:i5:d": {
            "label": "Confirmation",
            "explanation": "The sender still needs to verify Lia’s understanding."
          }
        }
      },
      "step:rtg-2026:m35:aula-03:fecho": {
        "kind": "presentation",
        "title": "Closed-loop communication",
        "body": "The loop closes when the sender verifies the read-back. After acting, remember to report the outcome too."
      }
    },
    "activity:rtg-2026:m35:aula-04": {
      "step:rtg-2026:m35:aula-04:abertura": {
        "kind": "presentation",
        "title": "Who took responsibility?",
        "body": "Today you will learn to identify a task without acceptance at handoff.",
        "dialogue": {
          "setting": "Shift handoff",
          "lines": [
            {
              "text": "I told everyone. Who will check the door?"
            },
            {
              "text": "I’ll wait for an answer before leaving the room."
            }
          ]
        }
      },
      "step:rtg-2026:m35:aula-04:conceito": {
        "kind": "presentation",
        "title": "Who took responsibility?",
        "body": "At handoff a general announcement can leave the door unchecked. Name the person, state what remains and wait for explicit acceptance. If declined, reassign and check acceptance again. Agree when to expect a report. Acceptance marks commitment while the final report gives the result.",
        "keyPoints": [
          "Name the person, state what remains and wait for explicit acceptance.",
          "Acceptance marks commitment while the final report gives the result."
        ]
      },
      "interaction:rtg-2026:m35:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: At room handoff someone says “We need to check the door.” Without naming anyone, what kind of message did they leave?",
        "help": "Look for who took the door check in that sentence.",
        "feedback": {
          "correct": "The team heard the need without anyone being singled out.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "At room handoff someone says “We need to check the door.” Without naming anyone, what kind of message did they leave?",
        "options": {
          "option:rtg-2026:m35:aula-04:i1:a": {
            "label": "Acceptance",
            "explanation": "Without anyone answering personally there is no acceptance yet."
          },
          "option:rtg-2026:m35:aula-04:i1:b": {
            "label": "General notice",
            "explanation": "The team heard the need without anyone being singled out."
          },
          "option:rtg-2026:m35:aula-04:i1:c": {
            "label": "Final report",
            "explanation": "Reporting the result would require knowing the door’s condition."
          },
          "option:rtg-2026:m35:aula-04:i1:d": {
            "label": "Directed request",
            "explanation": "Knowing which door to check does not say who will check it."
          }
        }
      },
      "interaction:rtg-2026:m35:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda called Lia and marked the task accepted. What should she hear before marking it?",
        "help": "Hearing her name does not mean Lia is available.",
        "feedback": {
          "correct": "You distinguished naming someone from hearing a commitment.",
          "incorrect": "Keep the task open until someone takes responsibility."
        },
        "prompt": "Duda called Lia and marked the task accepted. What should she hear before marking it?",
        "turns": {
          "turn:rtg-2026:m35:aula-04:i2:1": {
            "line": "I called Lia. Is that settled?",
            "options": {
              "option:rtg-2026:m35:aula-04:i2:1a": {
                "label": "Mark it accepted as soon as you call.",
                "reply": "Lia may be busy and has not answered yet."
              },
              "option:rtg-2026:m35:aula-04:i2:1b": {
                "label": "Wait for acceptance.",
                "reply": "I’ll wait for Lia to speak."
              }
            }
          },
          "turn:rtg-2026:m35:aula-04:i2:2": {
            "line": "When Lia asked “Duda, can you check the door?”, how did she address me?",
            "options": {
              "option:rtg-2026:m35:aula-04:i2:2a": {
                "label": "She addressed you directly.",
                "reply": "Duda has been addressed but has yet to answer the request."
              },
              "option:rtg-2026:m35:aula-04:i2:2b": {
                "label": "She recorded your acceptance already.",
                "reply": "But I was asked and haven’t said whether I can yet."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m35:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Lia was busy and declined the door check. How did responsibility change hands starting with the first request?",
        "help": "Caio joins after Lia answers.",
        "feedback": {
          "correct": "Ask Lia if she can check the door. Hear Lia decline because she is busy.",
          "incorrect": "Redirect the request to Caio. Confirm that Caio accepted."
        },
        "prompt": "Lia was busy and declined the door check. How did responsibility change hands starting with the first request?",
        "items": {
          "item:rtg-2026:m35:aula-04:i3:2": "Hear Lia decline because she is busy.",
          "item:rtg-2026:m35:aula-04:i3:3": "Redirect the request to Caio.",
          "item:rtg-2026:m35:aula-04:i3:4": "Confirm that Caio accepted.",
          "item:rtg-2026:m35:aula-04:i3:1": "Ask Lia if she can check the door."
        }
      },
      "interaction:rtg-2026:m35:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: During list review, which statements leave the task open and which show commitment or a result?",
        "help": "Notice the difference between “can you?” and “I will.”",
        "feedback": {
          "correct": "Without a name or acceptance, the task still lacks an owner. Addressing someone directly invites acceptance or refusal.",
          "incorrect": "A first-person commitment establishes who will act. The statement gives a finding from completed work."
        },
        "prompt": "During list review, which statements leave the task open and which show commitment or a result?",
        "pairs": {
          "pair:rtg-2026:m35:aula-04:i4:1": {
            "left": "General notice",
            "right": "We need someone to review the list."
          },
          "pair:rtg-2026:m35:aula-04:i4:2": {
            "left": "Directed request",
            "right": "Lia, could you review the list?"
          },
          "pair:rtg-2026:m35:aula-04:i4:3": {
            "left": "Acceptance",
            "right": "I will take the list review."
          },
          "pair:rtg-2026:m35:aula-04:i4:4": {
            "left": "Final report",
            "right": "I reviewed the list and one series is missing."
          }
        }
      },
      "interaction:rtg-2026:m35:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: By asking “Lia, could you review the list?”, what step does Caio take beyond alerting the group?",
        "help": "Identify the person the question addresses.",
        "feedback": {
          "correct": "Lia knows Caio expects an answer from her.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "By asking “Lia, could you review the list?”, what step does Caio take beyond alerting the group?",
        "context": "The series list needs review before handoff. Lia has not answered yet.",
        "options": {
          "option:rtg-2026:m35:aula-04:i5:a": {
            "label": "Final report",
            "explanation": "The list review is still a request with no reported outcome."
          },
          "option:rtg-2026:m35:aula-04:i5:b": {
            "label": "Acceptance",
            "explanation": "Lia has yet to reply and make a commitment."
          },
          "option:rtg-2026:m35:aula-04:i5:c": {
            "label": "General notice",
            "explanation": "Naming Lia takes the question beyond a general notice."
          },
          "option:rtg-2026:m35:aula-04:i5:d": {
            "label": "Directed request",
            "explanation": "Lia knows Caio expects an answer from her."
          }
        }
      },
      "step:rtg-2026:m35:aula-04:fecho": {
        "kind": "presentation",
        "title": "Who took responsibility?",
        "body": "Before leaving the room, know who accepted the task and when they will report back. If they decline, find another owner."
      }
    },
    "activity:rtg-2026:m35:aula-05": {
      "step:rtg-2026:m35:aula-05:abertura": {
        "kind": "presentation",
        "title": "Speaking up in the room",
        "body": "Today you will learn to request a pause based on a concrete observation.",
        "dialogue": {
          "setting": "Shift handoff",
          "lines": [
            {
              "text": "How do I pause setup without blaming anyone?"
            },
            {
              "text": "Start with what you can see next to the table."
            }
          ]
        }
      },
      "step:rtg-2026:m35:aula-05:conceito": {
        "kind": "presentation",
        "title": "Speaking up in the room",
        "body": "When you notice a hazard, call for a pause immediately. Describe what you see, explain the concern and propose a specific check. If the team does not respond, repeat the concern and involve the supervisor. Keep the pause while risk remains unresolved. The scene shows what to look for before exposure.",
        "keyPoints": [
          "Describe what you see, explain the concern and propose a specific check.",
          "The scene shows what to look for before exposure."
        ]
      },
      "interaction:rtg-2026:m35:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Seeing the open door, Lia says “Let’s stop setup now.” What is she asking the team for?",
        "help": "Notice the immediate effect on the work.",
        "feedback": {
          "correct": "“Now” asks the team to suspend action immediately.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Seeing the open door, Lia says “Let’s stop setup now.” What is she asking the team for?",
        "options": {
          "option:rtg-2026:m35:aula-05:i1:a": {
            "label": "Potential risk",
            "explanation": "The door prompted Lia to speak but she did not predict a consequence."
          },
          "option:rtg-2026:m35:aula-05:i1:b": {
            "label": "Proposed check",
            "explanation": "A specific check would follow the stop in setup."
          },
          "option:rtg-2026:m35:aula-05:i1:c": {
            "label": "Pause",
            "explanation": "“Now” asks the team to suspend action immediately."
          },
          "option:rtg-2026:m35:aula-05:i1:d": {
            "label": "Observation",
            "explanation": "Door position is visible but the statement calls for a stop."
          }
        }
      },
      "interaction:rtg-2026:m35:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: The team did not respond when Duda flagged a hazard. How can she keep the warning active while work stays paused?",
        "help": "Who can help if the first attempt fails?",
        "feedback": {
          "correct": "You kept work paused and took the observation to someone who can act.",
          "incorrect": "The first warning describes the person’s position. The team still needs to review protection."
        },
        "prompt": "The team did not respond when Duda flagged a hazard. How can she keep the warning active while work stays paused?",
        "turns": {
          "turn:rtg-2026:m35:aula-05:i2:1": {
            "line": "Nobody answered my warning. Now what?",
            "options": {
              "option:rtg-2026:m35:aula-05:i2:1a": {
                "label": "Keep the pause and escalate.",
                "reply": "I’ll call the supervisor while setup stays paused."
              },
              "option:rtg-2026:m35:aula-05:i2:1b": {
                "label": "Resume work and discuss the risk at shift end.",
                "reply": "Silence leaves the risk unresolved during setup."
              }
            }
          },
          "turn:rtg-2026:m35:aula-05:i2:2": {
            "line": "I said I saw someone beside the table. Which part of the warning have I given?",
            "options": {
              "option:rtg-2026:m35:aula-05:i2:2a": {
                "label": "You already predicted the exposure risk.",
                "reply": "I haven’t said what might happen to that person yet."
              },
              "option:rtg-2026:m35:aula-05:i2:2b": {
                "label": "You described what you saw.",
                "reply": "Position is a visible fact another colleague can verify."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m35:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: In the X-ray room, what purpose does each statement about the person by the table serve?",
        "help": "Separate what everyone can see from what might happen.",
        "feedback": {
          "correct": "Describe what you see, explain the concern and propose a specific check.",
          "incorrect": "The scene shows what to look for before exposure."
        },
        "prompt": "In the X-ray room, what purpose does each statement about the person by the table serve?",
        "pairs": {
          "pair:rtg-2026:m35:aula-05:i3:1": {
            "left": "Pause",
            "right": "Let’s pause setup now."
          },
          "pair:rtg-2026:m35:aula-05:i3:2": {
            "left": "Observation",
            "right": "I see someone next to the table."
          },
          "pair:rtg-2026:m35:aula-05:i3:3": {
            "left": "Potential risk",
            "right": "That person could receive scattered radiation."
          },
          "pair:rtg-2026:m35:aula-05:i3:4": {
            "left": "Proposed check",
            "right": "Let’s review protection with the supervisor."
          }
        }
      },
      "interaction:rtg-2026:m35:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Spot the risks: The companion can leave the room. Which parts of the scene require a pause and protection review before exposure?",
        "help": "Trace the light field and inspect barriers around the table.",
        "feedback": {
          "correct": "The door, field and presence of the companion need review.",
          "incorrect": "Check access to the corridor, field size and anyone without a barrier."
        },
        "prompt": "The companion can leave the room. Which parts of the scene require a pause and protection review before exposure?",
        "regions": {
          "region:rtg-2026:m35:aula-05:i4:1": {
            "label": "Open door",
            "explanation": "An open door removes a barrier for the corridor. Ask for closure before exposure."
          },
          "region:rtg-2026:m35:aula-05:i4:2": {
            "label": "Person behind the screen",
            "explanation": "The screen shields the operator from scatter coming from the table."
          },
          "region:rtg-2026:m35:aula-05:i4:3": {
            "label": "Light field",
            "explanation": "The light extends beyond the small target. Request a collimation check."
          },
          "region:rtg-2026:m35:aula-05:i4:4": {
            "label": "Companion",
            "explanation": "Standing next to the table risks needless scatter exposure. Arrange for the companion to leave first."
          },
          "region:rtg-2026:m35:aula-05:i4:5": {
            "label": "Stored apron",
            "explanation": "The apron is in storage. Focus on the person next to the table."
          }
        }
      },
      "interaction:rtg-2026:m35:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: If nobody answers the warning in the room, how do you proceed from the pause to involving the supervisor?",
        "help": "Make the second attempt while work is still paused.",
        "feedback": {
          "correct": "Request an immediate pause. Explain the observed risk.",
          "incorrect": "If unanswered, repeat the concern. If silence persists, involve the supervisor."
        },
        "prompt": "If nobody answers the warning in the room, how do you proceed from the pause to involving the supervisor?",
        "items": {
          "item:rtg-2026:m35:aula-05:i5:4": "If silence persists, involve the supervisor.",
          "item:rtg-2026:m35:aula-05:i5:3": "If unanswered, repeat the concern.",
          "item:rtg-2026:m35:aula-05:i5:1": "Request an immediate pause.",
          "item:rtg-2026:m35:aula-05:i5:2": "Explain the observed risk."
        }
      },
      "step:rtg-2026:m35:aula-05:fecho": {
        "kind": "presentation",
        "title": "Speaking up in the room",
        "body": "Call for a pause, describe the observation and explain your concern. If nobody responds, keep work paused and involve the supervisor."
      }
    },
    "activity:rtg-2026:m35:aula-06": {
      "step:rtg-2026:m35:aula-06:abertura": {
        "kind": "presentation",
        "title": "Pre-shift briefing",
        "body": "Today you will learn to assign roles and agree on a fallback for a failure.",
        "dialogue": {
          "setting": "Shift handoff",
          "lines": [
            {
              "text": "If the archive stops, who alerts the team?"
            },
            {
              "text": "Let’s rehearse an outage before assigning stations."
            }
          ]
        }
      },
      "step:rtg-2026:m35:aula-06:conceito": {
        "kind": "presentation",
        "title": "Pre-shift briefing",
        "body": "Before the shift trace the path from order to archive. State a shared goal, assign roles and agree on an observable trigger for changing plans. Define a response to failure and ask each owner to repeat the agreement. Regroup when conditions change.",
        "keyPoints": [
          "State a shared goal, assign roles and agree on an observable trigger for changing plans.",
          "Regroup when conditions change."
        ]
      },
      "interaction:rtg-2026:m35:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: The team opens the shift with “We want to track each series to its destination.” What has it defined?",
        "help": "Is this a shared outcome or one person’s task?",
        "feedback": {
          "correct": "Everyone shares the intended outcome of tracking each series.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "The team opens the shift with “We want to track each series to its destination.” What has it defined?",
        "options": {
          "option:rtg-2026:m35:aula-06:i1:a": {
            "label": "Trigger",
            "explanation": "Tracking series is an ongoing aim rather than a fault alert."
          },
          "option:rtg-2026:m35:aula-06:i1:b": {
            "label": "Assigned role",
            "explanation": "The statement does not name who will monitor transfers."
          },
          "option:rtg-2026:m35:aula-06:i1:c": {
            "label": "Fallback",
            "explanation": "The team still needs a response if the queue stops."
          },
          "option:rtg-2026:m35:aula-06:i1:d": {
            "label": "Shared goal",
            "explanation": "Everyone shares the intended outcome of tracking each series."
          }
        }
      },
      "interaction:rtg-2026:m35:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda knows the shift goal but the archive may fail. How can she complete the plan before the first exam?",
        "help": "Agree who watches the queue and when to change plans.",
        "feedback": {
          "correct": "The shift starts with a queue monitor and a fallback in place.",
          "incorrect": "Without assigned duties the alert may arrive unnoticed."
        },
        "prompt": "Duda knows the shift goal but the archive may fail. How can she complete the plan before the first exam?",
        "turns": {
          "turn:rtg-2026:m35:aula-06:i2:1": {
            "line": "We set the goal. Is that enough?",
            "options": {
              "option:rtg-2026:m35:aula-06:i2:1a": {
                "label": "Leave roles undecided until after a failure occurs.",
                "reply": "When the failure occurs we could all be waiting for someone to act."
              },
              "option:rtg-2026:m35:aula-06:i2:1b": {
                "label": "Assign roles and a fallback.",
                "reply": "I’ll ask each colleague to repeat their part."
              }
            }
          },
          "turn:rtg-2026:m35:aula-06:i2:2": {
            "line": "If Caio watches the transfer queue, what have we settled for him?",
            "options": {
              "option:rtg-2026:m35:aula-06:i2:2a": {
                "label": "He knows his role.",
                "reply": "The statement assigns a routine task to a named person."
              },
              "option:rtg-2026:m35:aula-06:i2:2b": {
                "label": "He already received the fault alert.",
                "reply": "But no alert has appeared on the panel yet."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m35:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Lia wants to end the briefing with the team repeating the plan. How should the discussion progress from the tracking goal?",
        "help": "Decide what to monitor before agreeing on a failure response.",
        "feedback": {
          "correct": "Set the goal of tracking each series. Assign queue monitoring.",
          "incorrect": "Agree how to respond to an outage alert. Ask the team to repeat the agreed plan."
        },
        "prompt": "Lia wants to end the briefing with the team repeating the plan. How should the discussion progress from the tracking goal?",
        "items": {
          "item:rtg-2026:m35:aula-06:i3:1": "Set the goal of tracking each series.",
          "item:rtg-2026:m35:aula-06:i3:3": "Agree how to respond to an outage alert.",
          "item:rtg-2026:m35:aula-06:i3:4": "Ask the team to repeat the agreed plan.",
          "item:rtg-2026:m35:aula-06:i3:2": "Assign queue monitoring."
        }
      },
      "interaction:rtg-2026:m35:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: How does each statement help the team organize its plan to keep the corridor clear?",
        "help": "A blockage triggers action and the alternate route is a response.",
        "feedback": {
          "correct": "The goal describes the team’s desired outcome. One person is assigned routine monitoring.",
          "incorrect": "An observable change signals a need to review the plan. The conditional action explains how to respond to the problem."
        },
        "prompt": "How does each statement help the team organize its plan to keep the corridor clear?",
        "pairs": {
          "pair:rtg-2026:m35:aula-06:i4:1": {
            "left": "Shared goal",
            "right": "We want to keep the corridor clear."
          },
          "pair:rtg-2026:m35:aula-06:i4:2": {
            "left": "Assigned role",
            "right": "Duda monitors corridor traffic."
          },
          "pair:rtg-2026:m35:aula-06:i4:3": {
            "left": "Trigger",
            "right": "The passage is now blocked."
          },
          "pair:rtg-2026:m35:aula-06:i4:4": {
            "left": "Fallback",
            "right": "If blocked, Caio activates the alternate route."
          }
        }
      },
      "interaction:rtg-2026:m35:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: By announcing that Duda monitors corridor traffic, what has Lia specified for the shift?",
        "help": "Look for the link between a name and routine work.",
        "feedback": {
          "correct": "Duda is responsible for watching movement in the corridor.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "By announcing that Duda monitors corridor traffic, what has Lia specified for the shift?",
        "context": "The group has agreed to keep the passage clear. Each colleague now needs to know their part.",
        "options": {
          "option:rtg-2026:m35:aula-06:i5:a": {
            "label": "Fallback",
            "explanation": "Routine traffic is monitored before a detour is needed."
          },
          "option:rtg-2026:m35:aula-06:i5:b": {
            "label": "Assigned role",
            "explanation": "Duda is responsible for watching movement in the corridor."
          },
          "option:rtg-2026:m35:aula-06:i5:c": {
            "label": "Shared goal",
            "explanation": "The team agreed on the goal before naming Duda."
          },
          "option:rtg-2026:m35:aula-06:i5:d": {
            "label": "Trigger",
            "explanation": "No blockage requiring a change of plan is reported."
          }
        }
      },
      "step:rtg-2026:m35:aula-06:fecho": {
        "kind": "presentation",
        "title": "Pre-shift briefing",
        "body": "End the briefing by hearing each colleague explain their task and the trigger for switching plans. Clear up questions before an outage."
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m35:aula-01:c1": {
      "prompt": "The briefing started while Duda was checking details. What break in routine should she log?",
      "options": {
        "option:rtg-2026:m35:aula-01:c1:a": "Resumption",
        "option:rtg-2026:m35:aula-01:c1:b": "Interruption",
        "option:rtg-2026:m35:aula-01:c1:c": "Reading",
        "option:rtg-2026:m35:aula-01:c1:d": "Comparison"
      },
      "feedback": {
        "correct": "The briefing drew Duda away before she finished the check.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m35:aula-01:c2": {
      "prompt": "After the break Lia retrieves both records to start over. What stage is she at?",
      "options": {
        "option:rtg-2026:m35:aula-01:c2:a": "Reading",
        "option:rtg-2026:m35:aula-01:c2:b": "Interruption",
        "option:rtg-2026:m35:aula-01:c2:c": "Resumption",
        "option:rtg-2026:m35:aula-01:c2:d": "Comparison"
      },
      "feedback": {
        "correct": "Starting over places Lia back on the suspended task.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m35:aula-02:c1": {
      "prompt": "The reading room has yet to acknowledge receipt. What does the missing receipt mean for the shift?",
      "options": {
        "option:rtg-2026:m35:aula-02:c1:a": "Assignment",
        "option:rtg-2026:m35:aula-02:c1:b": "Outcome",
        "option:rtg-2026:m35:aula-02:c1:c": "Pending work",
        "option:rtg-2026:m35:aula-02:c1:d": "Dispatch"
      },
      "feedback": {
        "correct": "The shift still needs to verify image arrival.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m35:aula-02:c2": {
      "prompt": "When Lia asks Duda to check the other workstation, what does she do with the task?",
      "options": {
        "option:rtg-2026:m35:aula-02:c2:a": "Outcome",
        "option:rtg-2026:m35:aula-02:c2:b": "Dispatch",
        "option:rtg-2026:m35:aula-02:c2:c": "Pending work",
        "option:rtg-2026:m35:aula-02:c2:d": "Assignment"
      },
      "feedback": {
        "correct": "Naming Duda and the station establishes who does what.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m35:aula-03:c1": {
      "prompt": "Duda replies “I understand I need to check the series identifier.” Which step did she just complete?",
      "options": {
        "option:rtg-2026:m35:aula-03:c1:a": "Confirmation",
        "option:rtg-2026:m35:aula-03:c1:b": "Request",
        "option:rtg-2026:m35:aula-03:c1:c": "Task result",
        "option:rtg-2026:m35:aula-03:c1:d": "Read-back"
      },
      "feedback": {
        "correct": "Duda states what she understood about identifying the series.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m35:aula-03:c2": {
      "prompt": "The sender says “That is exactly the check I requested.” What has the sender just given the team?",
      "options": {
        "option:rtg-2026:m35:aula-03:c2:a": "Confirmation",
        "option:rtg-2026:m35:aula-03:c2:b": "Task result",
        "option:rtg-2026:m35:aula-03:c2:c": "Request",
        "option:rtg-2026:m35:aula-03:c2:d": "Read-back"
      },
      "feedback": {
        "correct": "The sender checks the reply against the original intent and confirms it.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m35:aula-04:c1": {
      "prompt": "When Lia asks “Caio, can you check room access?”, how is she routing the task?",
      "options": {
        "option:rtg-2026:m35:aula-04:c1:a": "Directed request",
        "option:rtg-2026:m35:aula-04:c1:b": "General notice",
        "option:rtg-2026:m35:aula-04:c1:c": "Acceptance",
        "option:rtg-2026:m35:aula-04:c1:d": "Final report"
      },
      "feedback": {
        "correct": "By naming Caio, Lia chose whom to ask for the check.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m35:aula-04:c2": {
      "prompt": "Caio replies “I’ll take the access check.” What can already be marked on the sheet?",
      "options": {
        "option:rtg-2026:m35:aula-04:c2:a": "General notice",
        "option:rtg-2026:m35:aula-04:c2:b": "Acceptance",
        "option:rtg-2026:m35:aula-04:c2:c": "Directed request",
        "option:rtg-2026:m35:aula-04:c2:d": "Final report"
      },
      "feedback": {
        "correct": "Caio’s commitment identifies who owns the access check.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m35:aula-05:c1": {
      "prompt": "By saying “The cable crosses the walkway,” which part of the problem does Duda describe directly?",
      "options": {
        "option:rtg-2026:m35:aula-05:c1:a": "Proposed check",
        "option:rtg-2026:m35:aula-05:c1:b": "Observation",
        "option:rtg-2026:m35:aula-05:c1:c": "Pause",
        "option:rtg-2026:m35:aula-05:c1:d": "Potential risk"
      },
      "feedback": {
        "correct": "Any colleague can look down and verify the position.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m35:aula-05:c2": {
      "prompt": "A colleague fears someone may trip on the cable. What does that concern add to the room description?",
      "options": {
        "option:rtg-2026:m35:aula-05:c2:a": "Pause",
        "option:rtg-2026:m35:aula-05:c2:b": "Proposed check",
        "option:rtg-2026:m35:aula-05:c2:c": "Potential risk",
        "option:rtg-2026:m35:aula-05:c2:d": "Observation"
      },
      "feedback": {
        "correct": "Tripping is a possible consequence of the cable’s position.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m35:aula-06:c1": {
      "prompt": "During briefing Caio records that Lia watches the alert panel. Which part of the plan did he document?",
      "options": {
        "option:rtg-2026:m35:aula-06:c1:a": "Shared goal",
        "option:rtg-2026:m35:aula-06:c1:b": "Trigger",
        "option:rtg-2026:m35:aula-06:c1:c": "Assigned role",
        "option:rtg-2026:m35:aula-06:c1:d": "Fallback"
      },
      "feedback": {
        "correct": "Lia’s name is linked to monitoring the panel.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m35:aula-06:c2": {
      "prompt": "The panel reports a lost connection. If the team agreed to switch procedures at that point, what does the alert represent?",
      "options": {
        "option:rtg-2026:m35:aula-06:c2:a": "Assigned role",
        "option:rtg-2026:m35:aula-06:c2:b": "Shared goal",
        "option:rtg-2026:m35:aula-06:c2:c": "Fallback",
        "option:rtg-2026:m35:aula-06:c2:d": "Trigger"
      },
      "feedback": {
        "correct": "The visible fault marks the agreed time to switch procedures.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m35:aula-01": {
      "hook": "During identification distinguish reading, cross-checking and recording.",
      "guided": {
        "prompt": "Caio checked two identifiers against the order. What operation linked the sources?",
        "options": {
          "option:rtg-2026:m35:aula-01:rg:a": "Interruption",
          "option:rtg-2026:m35:aula-01:rg:b": "Resumption",
          "option:rtg-2026:m35:aula-01:rg:c": "Reading",
          "option:rtg-2026:m35:aula-01:rg:d": "Comparison"
        },
        "feedback": {
          "correct": "Caio matched the identifiers against the order.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In the mobile unit Lia only copied the details on screen. Which step does that document?",
        "options": {
          "option:rtg-2026:m35:aula-01:rt:a": "Reading",
          "option:rtg-2026:m35:aula-01:rt:b": "Interruption",
          "option:rtg-2026:m35:aula-01:rt:c": "Resumption",
          "option:rtg-2026:m35:aula-01:rt:d": "Comparison"
        },
        "feedback": {
          "correct": "Copying the screen documents access to one source.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m35:aula-02": {
      "hook": "Find the last step with evidence, identify what remains and agree who will check it.",
      "guided": {
        "prompt": "The archive confirmed the entire series arrived. Which part of the investigation just came in?",
        "options": {
          "option:rtg-2026:m35:aula-02:rg:a": "Outcome",
          "option:rtg-2026:m35:aula-02:rg:b": "Assignment",
          "option:rtg-2026:m35:aula-02:rg:c": "Dispatch",
          "option:rtg-2026:m35:aula-02:rg:d": "Pending work"
        },
        "feedback": {
          "correct": "Confirmation of a complete series resolves the delivery question.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "The message log proves the alert left the room. Which event can you establish?",
        "options": {
          "option:rtg-2026:m35:aula-02:rt:a": "Pending work",
          "option:rtg-2026:m35:aula-02:rt:b": "Dispatch",
          "option:rtg-2026:m35:aula-02:rt:c": "Outcome",
          "option:rtg-2026:m35:aula-02:rt:d": "Assignment"
        },
        "feedback": {
          "correct": "The log entry identifies the message leaving the room.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m35:aula-03": {
      "hook": "The receiver repeats the action and target.",
      "guided": {
        "prompt": "After touching the brakes Caio says “I’ve just checked them.” What does that statement add?",
        "options": {
          "option:rtg-2026:m35:aula-03:rg:a": "Confirmation",
          "option:rtg-2026:m35:aula-03:rg:b": "Task result",
          "option:rtg-2026:m35:aula-03:rg:c": "Read-back",
          "option:rtg-2026:m35:aula-03:rg:d": "Request"
        },
        "feedback": {
          "correct": "“Just checked” places the action in the immediate past.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In the next room Caio opens with “Lia, check the door.” What does that first statement do?",
        "options": {
          "option:rtg-2026:m35:aula-03:rt:a": "Confirmation",
          "option:rtg-2026:m35:aula-03:rt:b": "Read-back",
          "option:rtg-2026:m35:aula-03:rt:c": "Request",
          "option:rtg-2026:m35:aula-03:rt:d": "Task result"
        },
        "feedback": {
          "correct": "Caio specifies the recipient and the item to check.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m35:aula-04": {
      "hook": "Name the person, state what remains and wait for explicit acceptance.",
      "guided": {
        "prompt": "Lia says she checked the door and found it closed. Which step conveys that observation?",
        "options": {
          "option:rtg-2026:m35:aula-04:rg:a": "Acceptance",
          "option:rtg-2026:m35:aula-04:rg:b": "Directed request",
          "option:rtg-2026:m35:aula-04:rg:c": "Final report",
          "option:rtg-2026:m35:aula-04:rg:d": "General notice"
        },
        "feedback": {
          "correct": "Learning that the door is closed completes the check.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "The team receives “Someone needs to review the list.” Until someone is named, what kind of notice is this?",
        "options": {
          "option:rtg-2026:m35:aula-04:rt:a": "Final report",
          "option:rtg-2026:m35:aula-04:rt:b": "Acceptance",
          "option:rtg-2026:m35:aula-04:rt:c": "Directed request",
          "option:rtg-2026:m35:aula-04:rt:d": "General notice"
        },
        "feedback": {
          "correct": "The need reached the group without a named recipient.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m35:aula-05": {
      "hook": "Describe what you see, explain the concern and propose a specific check.",
      "guided": {
        "prompt": "Lia suggests reviewing protection with the supervisor. Which component of the warning offers a next step?",
        "options": {
          "option:rtg-2026:m35:aula-05:rg:a": "Pause",
          "option:rtg-2026:m35:aula-05:rg:b": "Potential risk",
          "option:rtg-2026:m35:aula-05:rg:c": "Observation",
          "option:rtg-2026:m35:aula-05:rg:d": "Proposed check"
        },
        "feedback": {
          "correct": "Consulting the supervisor gives the team a concrete protection check.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Seeing a loose wheel, Caio says “Stop the transfer for a moment.” What does he ask for before explaining why?",
        "options": {
          "option:rtg-2026:m35:aula-05:rt:a": "Pause",
          "option:rtg-2026:m35:aula-05:rt:b": "Observation",
          "option:rtg-2026:m35:aula-05:rt:c": "Proposed check",
          "option:rtg-2026:m35:aula-05:rt:d": "Potential risk"
        },
        "feedback": {
          "correct": "Caio wants motion stopped before discussing the wheel.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m35:aula-06": {
      "hook": "State a shared goal, assign roles and agree on an observable trigger for changing plans.",
      "guided": {
        "prompt": "If the archive fails, Lia will start the alternate procedure. Which part of the briefing set out that response?",
        "options": {
          "option:rtg-2026:m35:aula-06:rg:a": "Fallback",
          "option:rtg-2026:m35:aula-06:rg:b": "Shared goal",
          "option:rtg-2026:m35:aula-06:rg:c": "Assigned role",
          "option:rtg-2026:m35:aula-06:rg:d": "Trigger"
        },
        "feedback": {
          "correct": "Starting the alternate procedure is the prepared failure response.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "At shift start everyone agrees to keep the corridor clear. What do they share before dividing the work?",
        "options": {
          "option:rtg-2026:m35:aula-06:rt:a": "Trigger",
          "option:rtg-2026:m35:aula-06:rt:b": "Shared goal",
          "option:rtg-2026:m35:aula-06:rt:c": "Assigned role",
          "option:rtg-2026:m35:aula-06:rt:d": "Fallback"
        },
        "feedback": {
          "correct": "Keeping the way clear guides the group even before tasks are assigned.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
