// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M34_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m34",
  "unitId": "unit:rtg-2026:m34",
  "contentVersion": "rtg-2026-m34-v1",
  "locale": "en-US",
  "materialSha256": "5f4a87edb94162a5868dbe78524a6a335e72827942b512b56e0ed2faa13c90f6",
  "presentation": {
    "title": "Sampling and loss of detail",
    "description": "Follow line patterns from sampling to zoom and identify lost detail.",
    "unitTitle": "Sampling and loss of detail",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Sampling and loss of detail."
    }
  },
  "activities": {
    "activity:rtg-2026:m34:aula-01": {
      "step:rtg-2026:m34:aula-01:abertura": {
        "kind": "presentation",
        "title": "Between two points",
        "body": "Today you will learn to convert grid spacing to samples per mm.",
        "dialogue": {
          "setting": "Analysis workstation",
          "lines": [
            {
              "text": "Do twice as many points need twice the spacing?"
            },
            {
              "text": "I’ll draw a dot at each detector center."
            }
          ]
        }
      },
      "step:rtg-2026:m34:aula-01:conceito": {
        "kind": "presentation",
        "title": "Between two points",
        "body": "Imagine a ruler across the monitor lines. Pitch is the distance between consecutive centers. Sampling frequency is one divided by pitch in mm. For example, 0.25 mm gives four samples per mm. A segment including both end centers has one more point than intervals.",
        "keyPoints": [
          "Pitch is the distance between consecutive centers.",
          "A segment including both end centers has one more point than intervals."
        ]
      },
      "interaction:rtg-2026:m34:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: The test pattern has a pitch of 0.25 mm. How many gaps fit along 3 mm of the ruler?",
        "help": "How many quarter millimeters make one millimeter?",
        "feedback": {
          "correct": "Each millimeter takes four steps and there are three millimeters.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "The test pattern has a pitch of 0.25 mm. How many gaps fit along 3 mm of the ruler?",
        "options": {
          "option:rtg-2026:m34:aula-01:i1:a": {
            "label": "4",
            "explanation": "Four intervals cover just the first millimeter."
          },
          "option:rtg-2026:m34:aula-01:i1:b": {
            "label": "13",
            "explanation": "Thirteen includes the starting center, which is not a step."
          },
          "option:rtg-2026:m34:aula-01:i1:c": {
            "label": "8",
            "explanation": "Eight steps reach 2 mm with one millimeter still to go."
          },
          "option:rtg-2026:m34:aula-01:i1:d": {
            "label": "12",
            "explanation": "Each millimeter takes four steps and there are three millimeters."
          }
        }
      },
      "interaction:rtg-2026:m34:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda logged more centers than gaps. How can you check the ruler with her?",
        "help": "There is a mark before the first jump.",
        "feedback": {
          "correct": "Counting the origin explains the extra mark.",
          "incorrect": "A gap needs both a start and an end point."
        },
        "prompt": "Duda logged more centers than gaps. How can you check the ruler with her?",
        "turns": {
          "turn:rtg-2026:m34:aula-01:i2:1": {
            "line": "Do I count the first center?",
            "options": {
              "option:rtg-2026:m34:aula-01:i2:1a": {
                "label": "Count only the far end of each gap.",
                "reply": "If I mark only the endpoints, I lose the starting point."
              },
              "option:rtg-2026:m34:aula-01:i2:1b": {
                "label": "Include both ends.",
                "reply": "I’ll put a dot at zero too."
              }
            }
          },
          "turn:rtg-2026:m34:aula-01:i2:2": {
            "line": "If my grid advances 1/5 mm at a time, how many samples are there per mm?",
            "options": {
              "option:rtg-2026:m34:aula-01:i2:2a": {
                "label": "5",
                "reply": "Five steps of 1/5 mm fill the first ruler division."
              },
              "option:rtg-2026:m34:aula-01:i2:2b": {
                "label": "16",
                "reply": "Add the starting center to the 15 interval ends."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m34:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Lia included both ends of a 3 mm span at 1/7 mm pitch. Which counts match the measurements?",
        "help": "Separate the rate per mm from the full segment count.",
        "feedback": {
          "correct": "The grid has 21 divisions bounded by 22 centers.",
          "incorrect": "Multiply density by length before including the origin."
        },
        "prompt": "Lia included both ends of a 3 mm span at 1/7 mm pitch. Which counts match the measurements?",
        "pairs": {
          "pair:rtg-2026:m34:aula-01:i3:1": {
            "left": "Intervals in 3 mm",
            "right": "21"
          },
          "pair:rtg-2026:m34:aula-01:i3:2": {
            "left": "Samples per mm",
            "right": "7"
          },
          "pair:rtg-2026:m34:aula-01:i3:3": {
            "left": "Centers including both ends",
            "right": "22"
          },
          "pair:rtg-2026:m34:aula-01:i3:4": {
            "left": "Intervals in 2 mm",
            "right": "14"
          }
        }
      },
      "interaction:rtg-2026:m34:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Rapid round: Caio marked 0 through 3 mm inclusive every 1/8 mm. Which entries describe his grid?",
        "help": "Eight steps reach the first full millimeter.",
        "feedback": {
          "correct": "The last mark lies three sets of eight steps beyond zero.",
          "incorrect": "For a rate per mm use spacing rather than the total marks."
        },
        "prompt": "Caio marked 0 through 3 mm inclusive every 1/8 mm. Which entries describe his grid?",
        "statements": {
          "statement:rtg-2026:m34:aula-01:i4:1": {
            "text": "Intervals in 3 mm = 8.",
            "explanation": "Eight steps cover just the first third of the path."
          },
          "statement:rtg-2026:m34:aula-01:i4:2": {
            "text": "Samples per mm = 8.",
            "explanation": "The reciprocal of one eighth gives eight samples per mm."
          },
          "statement:rtg-2026:m34:aula-01:i4:3": {
            "text": "Centers including both ends = 25.",
            "explanation": "Positions run from index zero through index 24 inclusive."
          },
          "statement:rtg-2026:m34:aula-01:i4:4": {
            "text": "Intervals in 2 mm = 24.",
            "explanation": "The third millimeter adds eight gaps to the 16 in two."
          },
          "statement:rtg-2026:m34:aula-01:i4:5": {
            "text": "Samples per mm = 25.",
            "explanation": "Twenty-five counts the entire scale including endpoints."
          },
          "statement:rtg-2026:m34:aula-01:i4:6": {
            "text": "Intervals in 3 mm = 24.",
            "explanation": "Dividing 3 mm by 1/8 mm yields 24 jumps."
          }
        }
      },
      "interaction:rtg-2026:m34:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: The bench offers four pitches in mm. How would you rank the grids by increasing sampling density?",
        "help": "The widest spacing collects fewer points per mm.",
        "feedback": {
          "correct": "Samples per mm in ascending order · 4 < 6 < 9 < 12.",
          "incorrect": "Sorting the fractions from low to high reverses the answer. The smallest pitch allows the most samples per mm."
        },
        "prompt": "The bench offers four pitches in mm. How would you rank the grids by increasing sampling density?",
        "items": {
          "item:rtg-2026:m34:aula-01:i5:4": "1/12",
          "item:rtg-2026:m34:aula-01:i5:2": "1/6",
          "item:rtg-2026:m34:aula-01:i5:1": "1/4",
          "item:rtg-2026:m34:aula-01:i5:3": "1/9"
        }
      },
      "step:rtg-2026:m34:aula-01:fecho": {
        "kind": "presentation",
        "title": "Between two points",
        "body": "On the next detector sheet, read pitch in mm and take its reciprocal. When counting centers across a closed segment, include both ends."
      }
    },
    "activity:rtg-2026:m34:aula-02": {
      "step:rtg-2026:m34:aula-02:abertura": {
        "kind": "presentation",
        "title": "One complete cycle",
        "body": "Today you will learn to count line pairs per mm in a periodic pattern.",
        "dialogue": {
          "setting": "Analysis workstation",
          "lines": [
            {
              "text": "Does one light stripe alone make a cycle?"
            },
            {
              "text": "Trace from one light band to the next with your pencil."
            }
          ]
        }
      },
      "step:rtg-2026:m34:aula-02:conceito": {
        "kind": "presentation",
        "title": "One complete cycle",
        "body": "Cross the monitor stripes at right angles. One light stripe and one dark stripe form a cycle. Divide complete cycles by length in mm for spatial frequency. Each pair of neighboring stripes shares a transition. Ignore the outer edges of the pattern.",
        "keyPoints": [
          "One light stripe and one dark stripe form a cycle.",
          "Ignore the outer edges of the pattern."
        ]
      },
      "interaction:rtg-2026:m34:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: The monitor shows 16 alternating stripes in 2 mm. How many tone changes do you cross inside the pattern?",
        "help": "Two neighboring stripes share one boundary.",
        "feedback": {
          "correct": "Entering the first stripe is not a switch between neighbors. That leaves 15 transitions.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "The monitor shows 16 alternating stripes in 2 mm. How many tone changes do you cross inside the pattern?",
        "options": {
          "option:rtg-2026:m34:aula-02:i1:a": {
            "label": "15",
            "explanation": "Entering the first stripe is not a switch between neighbors. That leaves 15 transitions."
          },
          "option:rtg-2026:m34:aula-02:i1:b": {
            "label": "16",
            "explanation": "Sixteen includes crossing an outside edge."
          },
          "option:rtg-2026:m34:aula-02:i1:c": {
            "label": "8",
            "explanation": "Eight counts complete pairs instead of changes in tone."
          },
          "option:rtg-2026:m34:aula-02:i1:d": {
            "label": "4",
            "explanation": "Four is the rate per mm after dividing eight pairs by two."
          }
        }
      },
      "interaction:rtg-2026:m34:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda marked each target transition as a cycle. What did she miss?",
        "help": "Follow one light band to the start of the next light band.",
        "feedback": {
          "correct": "You followed the path from light to dark and back to light.",
          "incorrect": "A single transition still leaves the tone reversed."
        },
        "prompt": "Duda marked each target transition as a cycle. What did she miss?",
        "turns": {
          "turn:rtg-2026:m34:aula-02:i2:1": {
            "line": "Is each edge a pair?",
            "options": {
              "option:rtg-2026:m34:aula-02:i2:1a": {
                "label": "Pair light with dark.",
                "reply": "I’ll mark each pair with my pencil."
              },
              "option:rtg-2026:m34:aula-02:i2:1b": {
                "label": "Count each tone change as one cycle.",
                "reply": "Two tone changes bring me back to the starting phase."
              }
            }
          },
          "turn:rtg-2026:m34:aula-02:i2:2": {
            "line": "I counted 20 alternating stripes in 2 mm. How many pairs per mm should I enter?",
            "options": {
              "option:rtg-2026:m34:aula-02:i2:2a": {
                "label": "10",
                "reply": "Pairing the stripes gives 10 complete cycles."
              },
              "option:rtg-2026:m34:aula-02:i2:2b": {
                "label": "5",
                "reply": "Twenty bands give ten pairs in 2 mm, or five per mm."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m34:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: The target has 28 equal alternating stripes over 2 mm. Which count matches each description?",
        "help": "A full pair spans two stripe widths.",
        "feedback": {
          "correct": "The same scale holds 14 cycles and 27 interior boundaries.",
          "incorrect": "After pairing, check whether the sheet asks for a total or a rate."
        },
        "prompt": "The target has 28 equal alternating stripes over 2 mm. Which count matches each description?",
        "pairs": {
          "pair:rtg-2026:m34:aula-02:i3:1": {
            "left": "Internal transitions",
            "right": "27"
          },
          "pair:rtg-2026:m34:aula-02:i3:2": {
            "left": "Line pairs per mm",
            "right": "7"
          },
          "pair:rtg-2026:m34:aula-02:i3:3": {
            "left": "Cycles over the entire segment",
            "right": "14"
          },
          "pair:rtg-2026:m34:aula-02:i3:4": {
            "left": "Individual stripes",
            "right": "28"
          }
        }
      },
      "interaction:rtg-2026:m34:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Rapid round: At magnification Caio sees 32 alternating stripes in the original 2 mm. Which conclusions hold?",
        "help": "Zoom leaves the physical target length unchanged.",
        "feedback": {
          "correct": "Magnification preserves the physical target count.",
          "incorrect": "Trace across the stripes at right angles, excluding the frame."
        },
        "prompt": "At magnification Caio sees 32 alternating stripes in the original 2 mm. Which conclusions hold?",
        "statements": {
          "statement:rtg-2026:m34:aula-02:i4:1": {
            "text": "Internal transitions = 31.",
            "explanation": "The first stripe needs 31 more to complete the pattern."
          },
          "statement:rtg-2026:m34:aula-02:i4:2": {
            "text": "Line pairs per mm = 8.",
            "explanation": "Half of the 16 cycles fits in each millimeter."
          },
          "statement:rtg-2026:m34:aula-02:i4:3": {
            "text": "Cycles over the entire segment = 32.",
            "explanation": "Counting each color as a cycle doubles the true total."
          },
          "statement:rtg-2026:m34:aula-02:i4:4": {
            "text": "Individual stripes = 31.",
            "explanation": "There is one more stripe than internal boundaries."
          },
          "statement:rtg-2026:m34:aula-02:i4:5": {
            "text": "Cycles over the entire segment = 16.",
            "explanation": "Sixteen pairs account for all 32 stripes."
          },
          "statement:rtg-2026:m34:aula-02:i4:6": {
            "text": "Internal transitions = 8.",
            "explanation": "The rate of eight pairs per mm does not count individual edges."
          }
        }
      },
      "interaction:rtg-2026:m34:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Labels give the number of alternating bands in 2 mm. In what order would you test targets from lowest to highest spatial frequency?",
        "help": "All targets occupy the same ruler length.",
        "feedback": {
          "correct": "Line pairs per mm in ascending order · 4 < 6 < 9 < 12.",
          "incorrect": "If you counted individual bands, halve the count to form pairs and halve it again to go from 2 mm to 1 mm."
        },
        "prompt": "Labels give the number of alternating bands in 2 mm. In what order would you test targets from lowest to highest spatial frequency?",
        "items": {
          "item:rtg-2026:m34:aula-02:i5:4": "48",
          "item:rtg-2026:m34:aula-02:i5:1": "16",
          "item:rtg-2026:m34:aula-02:i5:2": "24",
          "item:rtg-2026:m34:aula-02:i5:3": "36"
        }
      },
      "step:rtg-2026:m34:aula-02:fecho": {
        "kind": "presentation",
        "title": "One complete cycle",
        "body": "On a line pattern, count light and dark pairs first. Divide by length only when you need frequency per mm."
      }
    },
    "activity:rtg-2026:m34:aula-03": {
      "step:rtg-2026:m34:aula-03:abertura": {
        "kind": "presentation",
        "title": "Near the limit",
        "body": "Today you will learn to calculate the Nyquist limit and recognize phase effects.",
        "dialogue": {
          "setting": "Analysis workstation",
          "lines": [
            {
              "text": "Do two points per cycle guarantee visible stripes?"
            },
            {
              "text": "Try sliding the ruler slightly to the right."
            }
          ]
        }
      },
      "step:rtg-2026:m34:aula-03:conceito": {
        "kind": "presentation",
        "title": "Near the limit",
        "body": "The Nyquist limit is half the sampling frequency. A sinusoid exactly at this limit can vanish if every sample lands on a mean crossing. Moving the grid changes the observed phase. Keep signal frequency below the limit and consider system response when representing the pattern.",
        "keyPoints": [
          "A sinusoid exactly at this limit can vanish if every sample lands on a mean crossing.",
          "Keep signal frequency below the limit and consider system response when representing the pattern."
        ]
      },
      "interaction:rtg-2026:m34:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Lab grid A has 16 equal gaps in 2 mm. What is its sampling rate per mm?",
        "help": "Halve the two-millimeter span.",
        "feedback": {
          "correct": "Spreading the 16 gaps over 2 mm gives eight per mm.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Lab grid A has 16 equal gaps in 2 mm. What is its sampling rate per mm?",
        "options": {
          "option:rtg-2026:m34:aula-03:i1:a": {
            "label": "12",
            "explanation": "Twelve would be the limit on a grid three times denser, not A’s rate."
          },
          "option:rtg-2026:m34:aula-03:i1:b": {
            "label": "8",
            "explanation": "Spreading the 16 gaps over 2 mm gives eight per mm."
          },
          "option:rtg-2026:m34:aula-03:i1:c": {
            "label": "24",
            "explanation": "Tripling before answering changes the reference grid."
          },
          "option:rtg-2026:m34:aula-03:i1:d": {
            "label": "4",
            "explanation": "Halving the rate takes you straight to Nyquist."
          }
        }
      },
      "interaction:rtg-2026:m34:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda’s sine wave vanished at the Nyquist limit. How could grid placement explain it?",
        "help": "Picture all samples landing on the midline.",
        "feedback": {
          "correct": "The shift changes observed height without changing pitch.",
          "incorrect": "At midline crossings the wave looks flat."
        },
        "prompt": "Duda’s sine wave vanished at the Nyquist limit. How could grid placement explain it?",
        "turns": {
          "turn:rtg-2026:m34:aula-03:i2:1": {
            "line": "At the limit, does phase matter?",
            "options": {
              "option:rtg-2026:m34:aula-03:i2:1a": {
                "label": "No, two samples always reveal the oscillation.",
                "reply": "I could end up sampling only mean crossings."
              },
              "option:rtg-2026:m34:aula-03:i2:1b": {
                "label": "Yes, it can hide the signal.",
                "reply": "I’ll shift the grid without changing frequency."
              }
            }
          },
          "turn:rtg-2026:m34:aula-03:i2:2": {
            "line": "My grid A collects 10 samples per mm. Where is the limit in cycles per mm?",
            "options": {
              "option:rtg-2026:m34:aula-03:i2:2a": {
                "label": "5",
                "reply": "With ten samples, five cycles per mm is right at the limit."
              },
              "option:rtg-2026:m34:aula-03:i2:2b": {
                "label": "15",
                "reply": "On B, half of 30 gives the limit of 15 cycles per mm."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m34:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: A takes 14 samples per mm and B takes three times as many. Which rates and limits go with each grid?",
        "help": "Write each grid’s rate followed by half that rate.",
        "feedback": {
          "correct": "Tripling the points also tripled the limit.",
          "incorrect": "Separate samples and cycles into two columns."
        },
        "prompt": "A takes 14 samples per mm and B takes three times as many. Which rates and limits go with each grid?",
        "pairs": {
          "pair:rtg-2026:m34:aula-03:i3:1": {
            "left": "Samples per mm on A",
            "right": "14"
          },
          "pair:rtg-2026:m34:aula-03:i3:2": {
            "left": "Nyquist of A in cycles per mm",
            "right": "7"
          },
          "pair:rtg-2026:m34:aula-03:i3:3": {
            "left": "Nyquist of B in cycles per mm",
            "right": "21"
          },
          "pair:rtg-2026:m34:aula-03:i3:4": {
            "left": "Samples per mm on B",
            "right": "42"
          }
        }
      },
      "interaction:rtg-2026:m34:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Rapid round: In quality control A records 16 points per mm and B triples that density. Which entries would you approve?",
        "help": "Changing phase leaves the calculated limit unchanged.",
        "feedback": {
          "correct": "Both grids retain two samples per cycle at the limit.",
          "incorrect": "Each grid’s limit comes from its own rate."
        },
        "prompt": "In quality control A records 16 points per mm and B triples that density. Which entries would you approve?",
        "statements": {
          "statement:rtg-2026:m34:aula-03:i4:1": {
            "text": "Samples per mm on A = 16.",
            "explanation": "The starting grid supplies 16 readings per millimeter."
          },
          "statement:rtg-2026:m34:aula-03:i4:2": {
            "text": "Nyquist of A in cycles per mm = 24.",
            "explanation": "The limit of 24 belongs to B after the switch."
          },
          "statement:rtg-2026:m34:aula-03:i4:3": {
            "text": "Nyquist of B in cycles per mm = 48.",
            "explanation": "Sampling 48 points gives a limit of just 24 cycles per mm."
          },
          "statement:rtg-2026:m34:aula-03:i4:4": {
            "text": "Samples per mm on B = 48.",
            "explanation": "A’s 16 samples become 48 on grid B."
          },
          "statement:rtg-2026:m34:aula-03:i4:5": {
            "text": "Nyquist of A in cycles per mm = 8.",
            "explanation": "A reaches its limit at eight cycles per millimeter."
          },
          "statement:rtg-2026:m34:aula-03:i4:6": {
            "text": "Samples per mm on A = 8.",
            "explanation": "Eight counts limiting cycles rather than samples on A."
          }
        }
      },
      "interaction:rtg-2026:m34:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: The cards for A list samples per mm. How would you rank them by Nyquist limit, lowest first?",
        "help": "The same fraction of the rate applies to every card.",
        "feedback": {
          "correct": "Nyquist of A in cycles per mm in ascending order · 4 < 6 < 9 < 12.",
          "incorrect": "The first point changes phase but not the order of the limits. The highest sampling rate gives the highest limit."
        },
        "prompt": "The cards for A list samples per mm. How would you rank them by Nyquist limit, lowest first?",
        "items": {
          "item:rtg-2026:m34:aula-03:i5:4": "A = 24",
          "item:rtg-2026:m34:aula-03:i5:1": "A = 8",
          "item:rtg-2026:m34:aula-03:i5:2": "A = 12",
          "item:rtg-2026:m34:aula-03:i5:3": "A = 18"
        }
      },
      "step:rtg-2026:m34:aula-03:fecho": {
        "kind": "presentation",
        "title": "Near the limit",
        "body": "Nyquist gives a numerical reference. Right at the limit, shifting the grid can change what appears even with the same target."
      }
    },
    "activity:rtg-2026:m34:aula-04": {
      "step:rtg-2026:m34:aula-04:abertura": {
        "kind": "presentation",
        "title": "A false pattern",
        "body": "Today you will learn to predict the apparent frequency of an undersampled sine wave.",
        "dialogue": {
          "setting": "Analysis workstation",
          "lines": [
            {
              "text": "Why does a fine target show wide bands?"
            },
            {
              "text": "Look at the wraparound in the third panel before we test a wave."
            }
          ]
        }
      },
      "step:rtg-2026:m34:aula-04:conceito": {
        "kind": "presentation",
        "title": "A false pattern",
        "body": "In the third MRI panel, part of the arm wraps to the opposite side because the sampled field is narrow. This wraparound illustrates aliasing. At the bench we explore ambiguity with a sine wave. When its frequency lies between Nyquist and the sampling rate, subtract the true frequency from the sampling rate to find the apparent frequency. Two different waves fit the same points.",
        "keyPoints": [
          "Above Nyquist, different frequencies can yield the same samples.",
          "The samples alone cannot tell which of the two waves reached the detector."
        ]
      },
      "interaction:rtg-2026:m34:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: The bench grid takes 16 samples per mm of a wave at 12 cycles per mm. What Nyquist limit in cycles per mm did the wave exceed?",
        "help": "Use the grid rate before subtracting the wave frequency.",
        "feedback": {
          "correct": "The grid of 16 points per mm has a limit of eight cycles per mm.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "The bench grid takes 16 samples per mm of a wave at 12 cycles per mm. What Nyquist limit in cycles per mm did the wave exceed?",
        "options": {
          "option:rtg-2026:m34:aula-04:i1:a": {
            "label": "4",
            "explanation": "Four is the apparent wave frequency from subtracting 12 from 16."
          },
          "option:rtg-2026:m34:aula-04:i1:b": {
            "label": "16",
            "explanation": "Using the entire rate doubles the Nyquist limit."
          },
          "option:rtg-2026:m34:aula-04:i1:c": {
            "label": "8",
            "explanation": "The grid of 16 points per mm has a limit of eight cycles per mm."
          },
          "option:rtg-2026:m34:aula-04:i1:d": {
            "label": "12",
            "explanation": "Twelve describes the target that crossed the limit."
          }
        }
      },
      "interaction:rtg-2026:m34:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda’s screen shows fewer cycles than the target. How can you distinguish the apparent pattern from the original?",
        "help": "Check whether another curve fits the same samples.",
        "feedback": {
          "correct": "The curves agree at the samples and differ between them.",
          "incorrect": "The grid misses peaks that fell inside the gaps."
        },
        "prompt": "Duda’s screen shows fewer cycles than the target. How can you distinguish the apparent pattern from the original?",
        "turns": {
          "turn:rtg-2026:m34:aula-04:i2:1": {
            "line": "Does the slow wave prove the input?",
            "options": {
              "option:rtg-2026:m34:aula-04:i2:1a": {
                "label": "Two waves can agree.",
                "reply": "I’ll lay both traces over the sampled points."
              },
              "option:rtg-2026:m34:aula-04:i2:1b": {
                "label": "Only the slower wave can cross the samples.",
                "reply": "I can draw another faster wave through the same points."
              }
            }
          },
          "turn:rtg-2026:m34:aula-04:i2:2": {
            "line": "I sampled 20 points per mm from a wave at 15 cycles per mm. How many cycles per mm will I see?",
            "options": {
              "option:rtg-2026:m34:aula-04:i2:2a": {
                "label": "15",
                "reply": "The input of 15 cycles per mm exceeds the limit of 10."
              },
              "option:rtg-2026:m34:aula-04:i2:2b": {
                "label": "5",
                "reply": "The observed pattern has 20 − 15 = 5 cycles per mm."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m34:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: The test takes 28 samples per mm of a 21-cycle-per-mm wave. Where does each number belong on the report?",
        "help": "Separate the screen reading from the target specification.",
        "feedback": {
          "correct": "The signal at 21 appears as seven cycles per mm.",
          "incorrect": "Use 14 to separate the true and apparent sides in this test."
        },
        "prompt": "The test takes 28 samples per mm of a 21-cycle-per-mm wave. Where does each number belong on the report?",
        "pairs": {
          "pair:rtg-2026:m34:aula-04:i3:1": {
            "left": "Nyquist in cycles per mm",
            "right": "14"
          },
          "pair:rtg-2026:m34:aula-04:i3:2": {
            "left": "Apparent cycles per mm",
            "right": "7"
          },
          "pair:rtg-2026:m34:aula-04:i3:3": {
            "left": "Original cycles per mm",
            "right": "21"
          },
          "pair:rtg-2026:m34:aula-04:i3:4": {
            "left": "Sample points per mm",
            "right": "28"
          }
        }
      },
      "interaction:rtg-2026:m34:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: The grid reads 32 points per mm and the pattern has 24 cycles per mm. Which simulation entries are consistent?",
        "help": "The apparent wave lies below Nyquist frequency.",
        "feedback": {
          "correct": "The pattern at 24 appears eight cycles below the limit of 16.",
          "incorrect": "Only the rate of 32 represents samples instead of cycles."
        },
        "prompt": "The grid reads 32 points per mm and the pattern has 24 cycles per mm. Which simulation entries are consistent?",
        "categories": {
          "group:rtg-2026:m34:aula-04:i4:a": "Consistent",
          "group:rtg-2026:m34:aula-04:i4:b": "Inconsistent"
        },
        "items": {
          "item:rtg-2026:m34:aula-04:i4:1": "Nyquist in cycles per mm = 16",
          "item:rtg-2026:m34:aula-04:i4:3": "Original cycles per mm = 32",
          "item:rtg-2026:m34:aula-04:i4:2": "Apparent cycles per mm = 24",
          "item:rtg-2026:m34:aula-04:i4:4": "Sample points per mm = 32"
        }
      },
      "interaction:rtg-2026:m34:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Animated explanation: How can two waves in the simulator pass through the same four samples?",
        "help": "Watch the crossings and then count the crests.",
        "feedback": {
          "correct": "Subtracting 30 from the sampling rate of 40 leaves ten apparent cycles per mm.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How can two waves in the simulator pass through the same four samples?",
        "question": "On another target the grid reads 40 points per mm and the wave has 30 cycles per mm. How many cycles per mm appear?",
        "steps": {
          "frame:rtg-2026:m34:aula-04:i5:1": {
            "caption": "The blue ribbon completes three cycles before sampling.",
            "description": "A blue ribbon shaped as a wave with three crests runs beneath four probes retracted into a bar. On the base, four coins numbered 1 to 4 are unlit."
          },
          "frame:rtg-2026:m34:aula-04:i5:2": {
            "caption": "Each lit coin counts one sample. The four probes are evenly spaced.",
            "description": "The four probes are lowered and touch the blue ribbon at white points: crest, rise, trough and fall. From each point a wire runs down to a blue coin, 1 to 4."
          },
          "frame:rtg-2026:m34:aula-04:i5:3": {
            "caption": "Three cycles became one apparent cycle. The four coins count samples, not cycles.",
            "description": "The probes are retracted and the blue ribbon is dimmed. A wider amber wave, with one crest and one trough, passes through the same four white points, linked to the blue coins."
          }
        },
        "options": {
          "option:rtg-2026:m34:aula-04:i5:a": {
            "label": "10",
            "explanation": "Subtracting 30 from the sampling rate of 40 leaves ten apparent cycles per mm."
          },
          "option:rtg-2026:m34:aula-04:i5:b": {
            "label": "40",
            "explanation": "Using 40 confuses point density with curve frequency."
          },
          "option:rtg-2026:m34:aula-04:i5:c": {
            "label": "30",
            "explanation": "The original wave at 30 exceeds the Nyquist value of 20."
          },
          "option:rtg-2026:m34:aula-04:i5:d": {
            "label": "20",
            "explanation": "Twenty sits between the two frequencies fitting the samples."
          }
        }
      },
      "step:rtg-2026:m34:aula-04:fecho": {
        "kind": "presentation",
        "title": "A false pattern",
        "body": "You can now predict the apparent frequency of an undersampled sine wave. The samples alone cannot tell which of the two waves reached the detector."
      }
    },
    "activity:rtg-2026:m34:aula-05": {
      "step:rtg-2026:m34:aula-05:abertura": {
        "kind": "presentation",
        "title": "Sensitive area",
        "body": "Today you will learn to distinguish sensitive aperture from center spacing.",
        "dialogue": {
          "setting": "Analysis workstation",
          "lines": [
            {
              "text": "If the window widens, do centers move apart?"
            },
            {
              "text": "Notice how an edge softens when we integrate over a wider strip."
            }
          ]
        }
      },
      "step:rtg-2026:m34:aula-05:conceito": {
        "kind": "presentation",
        "title": "Sensitive area",
        "body": "Imagine identical windows across a line profile. Each element integrates signal across its sensitive width. Widening this aperture can smooth fine variations without moving the centers. In one dimension pitch equals active width plus the gap to the next window. Two consecutive windows have one gap between them.",
        "keyPoints": [
          "Each element integrates signal across its sensitive width.",
          "Two consecutive windows have one gap between them."
        ]
      },
      "interaction:rtg-2026:m34:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Detector pitch is 16 µm and the gap measures 4 µm. How many µm are active in each element?",
        "help": "Remove the part of the pitch that collects no signal.",
        "feedback": {
          "correct": "Removing the gap leaves 12 µm for signal integration.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Detector pitch is 16 µm and the gap measures 4 µm. How many µm are active in each element?",
        "options": {
          "option:rtg-2026:m34:aula-05:i1:a": {
            "label": "28",
            "explanation": "Twenty-eight includes two windows and the gap between them."
          },
          "option:rtg-2026:m34:aula-05:i1:b": {
            "label": "16",
            "explanation": "The pitch of 16 includes the inactive part of the element."
          },
          "option:rtg-2026:m34:aula-05:i1:c": {
            "label": "4",
            "explanation": "Those 4 µm lie outside the sensitive area."
          },
          "option:rtg-2026:m34:aula-05:i1:d": {
            "label": "12",
            "explanation": "Removing the gap leaves 12 µm for signal integration."
          }
        }
      },
      "interaction:rtg-2026:m34:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda widened the sensitive window in the sketch. What must she measure to tell whether pitch changed?",
        "help": "Locate the middle of two neighboring apertures.",
        "feedback": {
          "correct": "The aperture grew into the gap with the centers fixed.",
          "incorrect": "To measure pitch use the same landmark on consecutive elements."
        },
        "prompt": "Duda widened the sensitive window in the sketch. What must she measure to tell whether pitch changed?",
        "turns": {
          "turn:rtg-2026:m34:aula-05:i2:1": {
            "line": "Does widening the window change pitch?",
            "options": {
              "option:rtg-2026:m34:aula-05:i2:1a": {
                "label": "Pitch always increases with aperture.",
                "reply": "The window could fill part of the gap with fixed centers."
              },
              "option:rtg-2026:m34:aula-05:i2:1b": {
                "label": "It depends on the centers.",
                "reply": "I’ll mark the centers before moving the edges."
              }
            }
          },
          "turn:rtg-2026:m34:aula-05:i2:2": {
            "line": "The active part spans 15 µm and the gap 5 µm. What pitch in µm goes on my ruler?",
            "options": {
              "option:rtg-2026:m34:aula-05:i2:2a": {
                "label": "20",
                "reply": "Center to center spans 15 + 5 = 20 µm."
              },
              "option:rtg-2026:m34:aula-05:i2:2b": {
                "label": "35",
                "reply": "Two apertures plus one gap span 30 + 5 µm."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m34:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: In the bench sketch each window spans 21 µm and the gap 7 µm. Which length in µm matches each segment?",
        "help": "Only one gap lies between the outer edges.",
        "feedback": {
          "correct": "The 28 µm pitch combines one active and one inactive width.",
          "incorrect": "Compare the outer span of both windows with center spacing."
        },
        "prompt": "In the bench sketch each window spans 21 µm and the gap 7 µm. Which length in µm matches each segment?",
        "pairs": {
          "pair:rtg-2026:m34:aula-05:i3:1": {
            "left": "Aperture in µm",
            "right": "21"
          },
          "pair:rtg-2026:m34:aula-05:i3:2": {
            "left": "Pitch in µm",
            "right": "28"
          },
          "pair:rtg-2026:m34:aula-05:i3:3": {
            "left": "Two windows including the gap in µm",
            "right": "49"
          },
          "pair:rtg-2026:m34:aula-05:i3:4": {
            "left": "Gap in µm",
            "right": "7"
          }
        }
      },
      "interaction:rtg-2026:m34:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Rapid round: For 24 µm windows spaced 8 µm apart, which of Caio’s measurements fit the scale?",
        "help": "Half an element on either side adds to one active width.",
        "feedback": {
          "correct": "The two outer edges enclose 56 µm in the drawing.",
          "incorrect": "Draw a window, a gap and a second window in sequence."
        },
        "prompt": "For 24 µm windows spaced 8 µm apart, which of Caio’s measurements fit the scale?",
        "statements": {
          "statement:rtg-2026:m34:aula-05:i4:1": {
            "text": "Aperture in µm = 24.",
            "explanation": "The 24 µm corresponds to the signal-collecting part."
          },
          "statement:rtg-2026:m34:aula-05:i4:2": {
            "text": "Pitch in µm = 32.",
            "explanation": "The pattern repeats every 24 plus 8 µm."
          },
          "statement:rtg-2026:m34:aula-05:i4:3": {
            "text": "Two windows including the gap in µm = 8.",
            "explanation": "The 8 µm gap includes neither element."
          },
          "statement:rtg-2026:m34:aula-05:i4:4": {
            "text": "Gap in µm = 24.",
            "explanation": "Active width is three times the 8 µm gap."
          },
          "statement:rtg-2026:m34:aula-05:i4:5": {
            "text": "Two windows including the gap in µm = 56.",
            "explanation": "The full distance adds 24, then 8, then 24 µm."
          },
          "statement:rtg-2026:m34:aula-05:i4:6": {
            "text": "Aperture in µm = 32.",
            "explanation": "Using pitch as aperture includes inactive detector space."
          }
        }
      },
      "interaction:rtg-2026:m34:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Each pair lists aperture and gap in µm. How would you arrange the detectors by increasing pitch?",
        "help": "A large gap can change the order suggested by aperture alone.",
        "feedback": {
          "correct": "Pitch in µm · 8 < 10 < 12 < 15.",
          "incorrect": "Add the gap to the aperture. A 9 µm aperture may have a larger pitch than an 11 µm one."
        },
        "prompt": "Each pair lists aperture and gap in µm. How would you arrange the detectors by increasing pitch?",
        "items": {
          "item:rtg-2026:m34:aula-05:i5:4": "9 · 6",
          "item:rtg-2026:m34:aula-05:i5:2": "6 · 4",
          "item:rtg-2026:m34:aula-05:i5:3": "11 · 1",
          "item:rtg-2026:m34:aula-05:i5:1": "7 · 1"
        }
      },
      "step:rtg-2026:m34:aula-05:fecho": {
        "kind": "presentation",
        "title": "Sensitive area",
        "body": "Use edges to measure aperture and centers to measure pitch. A wider window can smooth the profile without moving the grid."
      }
    },
    "activity:rtg-2026:m34:aula-06": {
      "step:rtg-2026:m34:aula-06:abertura": {
        "kind": "presentation",
        "title": "Falling contrast",
        "body": "Today you will learn to compare retained modulation at two frequencies.",
        "dialogue": {
          "setting": "Analysis workstation",
          "lines": [
            {
              "text": "Does half the contrast mean half the pixels are gone?"
            },
            {
              "text": "Keep the matrix fixed and compare contrast in two frequency bands."
            }
          ]
        }
      },
      "step:rtg-2026:m34:aula-06:conceito": {
        "kind": "presentation",
        "title": "Falling contrast",
        "body": "For a normalized linear system the modulation transfer function compares output to input modulation at each frequency. A 60% response retains 60% of modulation and loses 40%. Compare responses in percentage points. A fine pattern may lose contrast even with the same matrix.",
        "keyPoints": [
          "A 60% response retains 60% of modulation and loses 40%.",
          "A fine pattern may lose contrast even with the same matrix."
        ]
      },
      "interaction:rtg-2026:m34:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: At the bench the fine pattern retained 16% and the coarse pattern lost 14% of input modulation. What percentage did the coarse pattern retain?",
        "help": "Loss and retention add up to 100%.",
        "feedback": {
          "correct": "Starting at 100%, losing 14% leaves 86%.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "At the bench the fine pattern retained 16% and the coarse pattern lost 14% of input modulation. What percentage did the coarse pattern retain?",
        "options": {
          "option:rtg-2026:m34:aula-06:i1:a": {
            "label": "86",
            "explanation": "Starting at 100%, losing 14% leaves 86%."
          },
          "option:rtg-2026:m34:aula-06:i1:b": {
            "label": "70",
            "explanation": "The drop across frequencies cannot measure retention at the first one."
          },
          "option:rtg-2026:m34:aula-06:i1:c": {
            "label": "16",
            "explanation": "Sixteen is the fine-line response in the second test."
          },
          "option:rtg-2026:m34:aula-06:i1:d": {
            "label": "84",
            "explanation": "Retaining 84% would require a loss of 16%."
          }
        }
      },
      "interaction:rtg-2026:m34:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda wants to report the contrast drop in percentage points. Which calculation belongs in the report?",
        "help": "Percentage points measure a direct difference.",
        "feedback": {
          "correct": "The scale lets you read the drop by direct subtraction.",
          "incorrect": "Dividing responses measures a fraction of the initial response."
        },
        "prompt": "Duda wants to report the contrast drop in percentage points. Which calculation belongs in the report?",
        "turns": {
          "turn:rtg-2026:m34:aula-06:i2:1": {
            "line": "Do I divide readings for the point drop?",
            "options": {
              "option:rtg-2026:m34:aula-06:i2:1a": {
                "label": "Subtract the percentages.",
                "reply": "I’ll read both heights on the same scale."
              },
              "option:rtg-2026:m34:aula-06:i2:1b": {
                "label": "Divide high frequency response by low frequency response.",
                "reply": "That division would give me a ratio instead of a point difference."
              }
            }
          },
          "turn:rtg-2026:m34:aula-06:i2:2": {
            "line": "The plot dropped from 85% to 17%. How many percentage points did it lose?",
            "options": {
              "option:rtg-2026:m34:aula-06:i2:2a": {
                "label": "17",
                "reply": "The fine pattern still retains 17% of modulation."
              },
              "option:rtg-2026:m34:aula-06:i2:2b": {
                "label": "68",
                "reply": "Across frequencies the drop is 85 − 17 = 68 points."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m34:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: The coarse pattern retains 83% and the fine one 19%. Which curve reading belongs in each field?",
        "help": "Check whether the field asks for loss or retention.",
        "feedback": {
          "correct": "For fine lines, retention and loss account for the input together.",
          "incorrect": "The 81% loss at high frequency differs from the 64-point drop on the graph."
        },
        "prompt": "The coarse pattern retains 83% and the fine one 19%. Which curve reading belongs in each field?",
        "pairs": {
          "pair:rtg-2026:m34:aula-06:i3:1": {
            "left": "Percent retained at low frequency",
            "right": "83"
          },
          "pair:rtg-2026:m34:aula-06:i3:2": {
            "left": "Drop in percentage points",
            "right": "64"
          },
          "pair:rtg-2026:m34:aula-06:i3:3": {
            "left": "Percent retained at high frequency",
            "right": "19"
          },
          "pair:rtg-2026:m34:aula-06:i3:4": {
            "left": "Percent lost at high frequency",
            "right": "81"
          }
        }
      },
      "interaction:rtg-2026:m34:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Rapid round: With responses of 82% at low and 20% at high frequency, which lab calculations make sense?",
        "help": "Distinguish high-frequency loss from the drop between frequencies.",
        "feedback": {
          "correct": "The same trace shows both final response and change.",
          "incorrect": "Check whether the reference is the input or the first reading."
        },
        "prompt": "With responses of 82% at low and 20% at high frequency, which lab calculations make sense?",
        "statements": {
          "statement:rtg-2026:m34:aula-06:i4:1": {
            "text": "Percent retained at low frequency = 82.",
            "explanation": "The initial reading belongs to the low-frequency pattern."
          },
          "statement:rtg-2026:m34:aula-06:i4:2": {
            "text": "Drop in percentage points = 20.",
            "explanation": "The 20% marks the endpoint, 62 points below the start."
          },
          "statement:rtg-2026:m34:aula-06:i4:3": {
            "text": "Percent retained at high frequency = 80.",
            "explanation": "On fine bands 80% was lost and only 20% passed through."
          },
          "statement:rtg-2026:m34:aula-06:i4:4": {
            "text": "Percent lost at high frequency = 80.",
            "explanation": "One fifth retained leaves four fifths lost."
          },
          "statement:rtg-2026:m34:aula-06:i4:5": {
            "text": "Drop in percentage points = 62.",
            "explanation": "Subtract the final height of 20 from the initial 82."
          },
          "statement:rtg-2026:m34:aula-06:i4:6": {
            "text": "Percent retained at low frequency = 62.",
            "explanation": "The 62-point difference depends on both readings."
          }
        }
      },
      "interaction:rtg-2026:m34:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Each card lists low then high frequency response. How would you order tests by increasing drop in percentage points?",
        "help": "Compare the differences within the pairs.",
        "feedback": {
          "correct": "Drop in percentage points · 10 < 20 < 35 < 50.",
          "incorrect": "Subtract each second reading from the first. The pair starting at 90% loses 35 points."
        },
        "prompt": "Each card lists low then high frequency response. How would you order tests by increasing drop in percentage points?",
        "items": {
          "item:rtg-2026:m34:aula-06:i5:2": "60% · 40%",
          "item:rtg-2026:m34:aula-06:i5:3": "90% · 55%",
          "item:rtg-2026:m34:aula-06:i5:4": "70% · 20%",
          "item:rtg-2026:m34:aula-06:i5:1": "85% · 75%"
        }
      },
      "step:rtg-2026:m34:aula-06:fecho": {
        "kind": "presentation",
        "title": "Falling contrast",
        "body": "When reporting a drop, name the baseline. Comparing with the input and comparing two frequencies are different calculations."
      }
    },
    "activity:rtg-2026:m34:aula-07": {
      "step:rtg-2026:m34:aula-07:abertura": {
        "kind": "presentation",
        "title": "Zoom without new data",
        "body": "Today you will learn to separate interpolated pixels from acquired samples.",
        "dialogue": {
          "setting": "Analysis workstation",
          "lines": [
            {
              "text": "Does a larger row contain new measurements?"
            },
            {
              "text": "I’ll mark both ends before zooming in."
            }
          ]
        }
      },
      "step:rtg-2026:m34:aula-07:conceito": {
        "kind": "presentation",
        "title": "Zoom without new data",
        "body": "Enlarge a row keeping both ends and inserting two values between neighbors. There is one fewer gap than original points. Each gap gains two computed values. Add these to the original count for the displayed row length. Interpolation cannot restore detail lost during acquisition.",
        "keyPoints": [
          "There is one fewer gap than original points.",
          "Interpolation cannot restore detail lost during acquisition."
        ]
      },
      "interaction:rtg-2026:m34:aula-07:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: The workstation will enlarge five samples without extending the ends. How many gaps are there between neighbors?",
        "help": "Draw a segment joining each neighboring pair.",
        "feedback": {
          "correct": "Start at the first point and take four hops to reach the fifth.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "The workstation will enlarge five samples without extending the ends. How many gaps are there between neighbors?",
        "options": {
          "option:rtg-2026:m34:aula-07:i1:a": {
            "label": "8",
            "explanation": "Eight would count insertions with two in each gap."
          },
          "option:rtg-2026:m34:aula-07:i1:b": {
            "label": "4",
            "explanation": "Start at the first point and take four hops to reach the fifth."
          },
          "option:rtg-2026:m34:aula-07:i1:c": {
            "label": "13",
            "explanation": "Thirteen already includes the originals and eight computed values."
          },
          "option:rtg-2026:m34:aula-07:i1:d": {
            "label": "5",
            "explanation": "Five counts the samples that bound the gaps."
          }
        }
      },
      "interaction:rtg-2026:m34:aula-07:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: The row grew after zooming. How can you show Duda what came from the detector?",
        "help": "Separate acquisition time from display time.",
        "feedback": {
          "correct": "More display positions require no new exposure.",
          "incorrect": "Six measurements bound five gaps for ten insertions."
        },
        "prompt": "The row grew after zooming. How can you show Duda what came from the detector?",
        "turns": {
          "turn:rtg-2026:m34:aula-07:i2:1": {
            "line": "Did zoom measure the new points?",
            "options": {
              "option:rtg-2026:m34:aula-07:i2:1a": {
                "label": "Each new point came from a new measurement.",
                "reply": "The display grew but the detector did not collect another row."
              },
              "option:rtg-2026:m34:aula-07:i2:1b": {
                "label": "They are computed values.",
                "reply": "I’ll retrieve the matrix saved before zooming."
              }
            }
          },
          "turn:rtg-2026:m34:aula-07:i2:2": {
            "line": "I started with six samples and inserted two points per gap. How many new points did I compute?",
            "options": {
              "option:rtg-2026:m34:aula-07:i2:2a": {
                "label": "10",
                "reply": "Five gaps fit five pairs, ten new values."
              },
              "option:rtg-2026:m34:aula-07:i2:2b": {
                "label": "16",
                "reply": "The screen combines 6 originals and 10 computed values."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m34:aula-07:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: The lab enlarged eight points with two insertions per gap. Which counts go in which fields?",
        "help": "The final row includes both measured and computed points.",
        "feedback": {
          "correct": "Eight measured and fourteen calculated points fill the enlarged row.",
          "incorrect": "First subtract one from the point count to find the gaps."
        },
        "prompt": "The lab enlarged eight points with two insertions per gap. Which counts go in which fields?",
        "pairs": {
          "pair:rtg-2026:m34:aula-07:i3:1": {
            "left": "Original gaps",
            "right": "7"
          },
          "pair:rtg-2026:m34:aula-07:i3:2": {
            "left": "Interpolated values",
            "right": "14"
          },
          "pair:rtg-2026:m34:aula-07:i3:3": {
            "left": "Displayed points",
            "right": "22"
          },
          "pair:rtg-2026:m34:aula-07:i3:4": {
            "left": "Measurements after zoom",
            "right": "8"
          }
        }
      },
      "interaction:rtg-2026:m34:aula-07:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: The detector measured A and D side by side. After zooming the screen shows A, B, C and D in that order. Which points were measured and which were interpolated?",
        "help": "Locate the pair that existed before zooming.",
        "feedback": {
          "correct": "The detector supplied endpoints A and D. B and C fill the gap between them.",
          "incorrect": "Zoom kept both endpoints. Only the inner positions needed computed values."
        },
        "prompt": "The detector measured A and D side by side. After zooming the screen shows A, B, C and D in that order. Which points were measured and which were interpolated?",
        "categories": {
          "group:rtg-2026:m34:aula-07:i4:a": "Measured",
          "group:rtg-2026:m34:aula-07:i4:b": "Interpolated"
        },
        "items": {
          "item:rtg-2026:m34:aula-07:i4:2": "Point B",
          "item:rtg-2026:m34:aula-07:i4:1": "Point A",
          "item:rtg-2026:m34:aula-07:i4:4": "Point D",
          "item:rtg-2026:m34:aula-07:i4:3": "Point C"
        }
      },
      "interaction:rtg-2026:m34:aula-07:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Each label gives the initial row length. If the workstation inserts two points per gap, how would you rank the files from fewest to most new points?",
        "help": "Count only insertions between samples.",
        "feedback": {
          "correct": "Interpolated values in ascending order · 8 < 12 < 18 < 24.",
          "incorrect": "Five measurements leave four gaps rather than five. Double the gap count to count only the new points."
        },
        "prompt": "Each label gives the initial row length. If the workstation inserts two points per gap, how would you rank the files from fewest to most new points?",
        "items": {
          "item:rtg-2026:m34:aula-07:i5:4": "13",
          "item:rtg-2026:m34:aula-07:i5:3": "10",
          "item:rtg-2026:m34:aula-07:i5:2": "7",
          "item:rtg-2026:m34:aula-07:i5:1": "5"
        }
      },
      "step:rtg-2026:m34:aula-07:fecho": {
        "kind": "presentation",
        "title": "Zoom without new data",
        "body": "Zoom helps you inspect a row at a larger scale. To see how much detail was measured, return to the acquisition matrix."
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m34:aula-01:c1": {
      "prompt": "Center spacing on the spare detector is 1/7 mm. How many samples per mm does that represent?",
      "options": {
        "option:rtg-2026:m34:aula-01:c1:a": "22",
        "option:rtg-2026:m34:aula-01:c1:b": "7",
        "option:rtg-2026:m34:aula-01:c1:c": "14",
        "option:rtg-2026:m34:aula-01:c1:d": "21"
      },
      "feedback": {
        "correct": "Seven steps of one seventh cover exactly 1 mm.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m34:aula-01:c2": {
      "prompt": "A 3 mm scan starts and ends on centers at a pitch of 1/9 mm. How many centers were read?",
      "options": {
        "option:rtg-2026:m34:aula-01:c2:a": "18",
        "option:rtg-2026:m34:aula-01:c2:b": "9",
        "option:rtg-2026:m34:aula-01:c2:c": "28",
        "option:rtg-2026:m34:aula-01:c2:d": "27"
      },
      "feedback": {
        "correct": "Add the starting center to the 27 landing points.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m34:aula-02:c1": {
      "prompt": "A fine target packs 48 alternating light and dark stripes into 2 mm. How many line pairs per mm does it provide?",
      "options": {
        "option:rtg-2026:m34:aula-02:c1:a": "48",
        "option:rtg-2026:m34:aula-02:c1:b": "47",
        "option:rtg-2026:m34:aula-02:c1:c": "12",
        "option:rtg-2026:m34:aula-02:c1:d": "24"
      },
      "feedback": {
        "correct": "The 24 complete pairs span 2 mm with twelve in each.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m34:aula-02:c2": {
      "prompt": "A pattern photo shows 32 alternating stripes. How many complete cycles appear in the whole crop?",
      "options": {
        "option:rtg-2026:m34:aula-02:c2:a": "8",
        "option:rtg-2026:m34:aula-02:c2:b": "32",
        "option:rtg-2026:m34:aula-02:c2:c": "31",
        "option:rtg-2026:m34:aula-02:c2:d": "16"
      },
      "feedback": {
        "correct": "Sixteen light stripes pair with sixteen dark ones to complete the cycles.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m34:aula-03:c1": {
      "prompt": "Detector A reads 16 samples per mm. At how many cycles per mm does it reach Nyquist?",
      "options": {
        "option:rtg-2026:m34:aula-03:c1:a": "24",
        "option:rtg-2026:m34:aula-03:c1:b": "48",
        "option:rtg-2026:m34:aula-03:c1:c": "16",
        "option:rtg-2026:m34:aula-03:c1:d": "8"
      },
      "feedback": {
        "correct": "Half of 16 gives eight cycles per mm at the limit.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m34:aula-03:c2": {
      "prompt": "New grid B triples A’s 14 samples per mm. What is B’s limit in cycles per mm?",
      "options": {
        "option:rtg-2026:m34:aula-03:c2:a": "21",
        "option:rtg-2026:m34:aula-03:c2:b": "14",
        "option:rtg-2026:m34:aula-03:c2:c": "7",
        "option:rtg-2026:m34:aula-03:c2:d": "42"
      },
      "feedback": {
        "correct": "B takes 42 samples per mm with a limit of 21 cycles per mm.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m34:aula-04:c1": {
      "prompt": "The bench samples 33 cycles per mm at 44 points per mm. What apparent frequency do you predict in cycles per mm?",
      "options": {
        "option:rtg-2026:m34:aula-04:c1:a": "11",
        "option:rtg-2026:m34:aula-04:c1:b": "22",
        "option:rtg-2026:m34:aula-04:c1:c": "33",
        "option:rtg-2026:m34:aula-04:c1:d": "44"
      },
      "feedback": {
        "correct": "Folding maps 33 to 11, equally far from 22.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m34:aula-04:c2": {
      "prompt": "At 48 samples per mm the display shows 12 cycles per mm. If the target lay between Nyquist and the sampling rate, how many cycles per mm did it have?",
      "options": {
        "option:rtg-2026:m34:aula-04:c2:a": "24",
        "option:rtg-2026:m34:aula-04:c2:b": "36",
        "option:rtg-2026:m34:aula-04:c2:c": "48",
        "option:rtg-2026:m34:aula-04:c2:d": "12"
      },
      "feedback": {
        "correct": "An input of 36 leaves a gap of 12 to the rate of 48.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m34:aula-05:c1": {
      "prompt": "The specification lists an active width of 27 µm and a gap of 9 µm. How many µm separate the centers?",
      "options": {
        "option:rtg-2026:m34:aula-05:c1:a": "27",
        "option:rtg-2026:m34:aula-05:c1:b": "36",
        "option:rtg-2026:m34:aula-05:c1:c": "9",
        "option:rtg-2026:m34:aula-05:c1:d": "63"
      },
      "feedback": {
        "correct": "Two half windows plus the gap add up to 27 plus 9 µm.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m34:aula-05:c2": {
      "prompt": "Two apertures of 24 µm have 8 µm between them. How many µm do they span including the gap?",
      "options": {
        "option:rtg-2026:m34:aula-05:c2:a": "32",
        "option:rtg-2026:m34:aula-05:c2:b": "24",
        "option:rtg-2026:m34:aula-05:c2:c": "56",
        "option:rtg-2026:m34:aula-05:c2:d": "8"
      },
      "feedback": {
        "correct": "The windows use 48 µm and the gap brings the total to 56 µm.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m34:aula-06:c1": {
      "prompt": "Lia’s trace goes from 85% on coarse lines to 17% on fine lines. What is the drop in percentage points?",
      "options": {
        "option:rtg-2026:m34:aula-06:c1:a": "83",
        "option:rtg-2026:m34:aula-06:c1:b": "85",
        "option:rtg-2026:m34:aula-06:c1:c": "68",
        "option:rtg-2026:m34:aula-06:c1:d": "17"
      },
      "feedback": {
        "correct": "The vertical distance between 85 and 17 is 68 points.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m34:aula-06:c2": {
      "prompt": "The bench response starts at 80% and falls 58 percentage points. What percentage remains at high frequency?",
      "options": {
        "option:rtg-2026:m34:aula-06:c2:a": "80",
        "option:rtg-2026:m34:aula-06:c2:b": "58",
        "option:rtg-2026:m34:aula-06:c2:c": "78",
        "option:rtg-2026:m34:aula-06:c2:d": "22"
      },
      "feedback": {
        "correct": "Taking 58 points from the starting 80 leaves 22%.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m34:aula-07:c1": {
      "prompt": "A row of 11 samples gains two values between neighbors. How many interpolated values does the monitor add?",
      "options": {
        "option:rtg-2026:m34:aula-07:c1:a": "31",
        "option:rtg-2026:m34:aula-07:c1:b": "10",
        "option:rtg-2026:m34:aula-07:c1:c": "11",
        "option:rtg-2026:m34:aula-07:c1:d": "20"
      },
      "feedback": {
        "correct": "Two new points in ten gaps add twenty values.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m34:aula-07:c2": {
      "prompt": "The display keeps seven originals and inserts two points in each gap. How many points are visible in all?",
      "options": {
        "option:rtg-2026:m34:aula-07:c2:a": "19",
        "option:rtg-2026:m34:aula-07:c2:b": "7",
        "option:rtg-2026:m34:aula-07:c2:c": "6",
        "option:rtg-2026:m34:aula-07:c2:d": "12"
      },
      "feedback": {
        "correct": "Seven original points and twelve insertions make 19.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m34:aula-01": {
      "hook": "Draw the starting mark before counting the gaps in each millimeter.",
      "guided": {
        "prompt": "Draw 13 gaps per mm on the 3 mm scale. Including zero, how many marks will there be?",
        "options": {
          "option:rtg-2026:m34:aula-01:rg:a": "39",
          "option:rtg-2026:m34:aula-01:rg:b": "13",
          "option:rtg-2026:m34:aula-01:rg:c": "26",
          "option:rtg-2026:m34:aula-01:rg:d": "40"
        },
        "feedback": {
          "correct": "Three sets of 13 steps plus the origin give 40 marks.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "The lab switched to a pitch of 1/6 mm. How many steps take the sensor from 0 to 2 mm?",
        "options": {
          "option:rtg-2026:m34:aula-01:rt:a": "12",
          "option:rtg-2026:m34:aula-01:rt:b": "18",
          "option:rtg-2026:m34:aula-01:rt:c": "19",
          "option:rtg-2026:m34:aula-01:rt:d": "6"
        },
        "feedback": {
          "correct": "Six steps per millimeter complete the path in 12.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m34:aula-02": {
      "hook": "Make one tick for each complete pair of stripes.",
      "guided": {
        "prompt": "At the bench you paired 52 stripes, one light and one dark per pair. How many cycles did you form?",
        "options": {
          "option:rtg-2026:m34:aula-02:rg:a": "26",
          "option:rtg-2026:m34:aula-02:rg:b": "51",
          "option:rtg-2026:m34:aula-02:rg:c": "13",
          "option:rtg-2026:m34:aula-02:rg:d": "52"
        },
        "feedback": {
          "correct": "Each pair uses two of the 52 available stripes.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A new target is rated at 6 pairs per mm. How many individual bands span 2 mm?",
        "options": {
          "option:rtg-2026:m34:aula-02:rt:a": "12",
          "option:rtg-2026:m34:aula-02:rt:b": "24",
          "option:rtg-2026:m34:aula-02:rt:c": "6",
          "option:rtg-2026:m34:aula-02:rt:d": "23"
        },
        "feedback": {
          "correct": "Each of the twelve cycles supplies two stripes.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m34:aula-03": {
      "hook": "Find the new density before applying the factor of one half.",
      "guided": {
        "prompt": "Caio tripled a rate of 26 samples per mm. After halving the new rate, what limit did he find in cycles per mm?",
        "options": {
          "option:rtg-2026:m34:aula-03:rg:a": "78",
          "option:rtg-2026:m34:aula-03:rg:b": "39",
          "option:rtg-2026:m34:aula-03:rg:c": "13",
          "option:rtg-2026:m34:aula-03:rg:d": "26"
        },
        "feedback": {
          "correct": "The new limit uses half of the 78 samples per mm.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A replacement detector triples the initial 12 samples per mm. How many samples per mm does it record?",
        "options": {
          "option:rtg-2026:m34:aula-03:rt:a": "18",
          "option:rtg-2026:m34:aula-03:rt:b": "6",
          "option:rtg-2026:m34:aula-03:rt:c": "36",
          "option:rtg-2026:m34:aula-03:rt:d": "12"
        },
        "feedback": {
          "correct": "Three sets of twelve points now occupy each mm.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m34:aula-04": {
      "hook": "Half of 52 places the fold at 26 cycles per mm. In that band subtract the true frequency from the sampling frequency.",
      "guided": {
        "prompt": "In the first fold the grid reads 52 points per mm and we see 13 cycles per mm. Subtracting apparent frequency from the rate, how many cycles per mm do we recover?",
        "options": {
          "option:rtg-2026:m34:aula-04:rg:a": "52",
          "option:rtg-2026:m34:aula-04:rg:b": "26",
          "option:rtg-2026:m34:aula-04:rg:c": "39",
          "option:rtg-2026:m34:aula-04:rg:d": "13"
        },
        "feedback": {
          "correct": "Taking 13 from 52 recovers the target’s 39 cycles per mm.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A sine wave at 18 cycles per mm looks like 6 after the first fold. How many samples per mm did the grid take?",
        "options": {
          "option:rtg-2026:m34:aula-04:rt:a": "18",
          "option:rtg-2026:m34:aula-04:rt:b": "12",
          "option:rtg-2026:m34:aula-04:rt:c": "6",
          "option:rtg-2026:m34:aula-04:rt:d": "24"
        },
        "feedback": {
          "correct": "The grid must satisfy 24 minus 18 equals 6.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m34:aula-05": {
      "hook": "Cross both apertures from edge to edge, counting the gap only once.",
      "guided": {
        "prompt": "Caio added two 39 µm windows. Including the 13 µm between them, what total length in µm does he get?",
        "options": {
          "option:rtg-2026:m34:aula-05:rg:a": "13",
          "option:rtg-2026:m34:aula-05:rg:b": "39",
          "option:rtg-2026:m34:aula-05:rg:c": "52",
          "option:rtg-2026:m34:aula-05:rg:d": "91"
        },
        "feedback": {
          "correct": "Adding 13 to the 78 of both apertures gives 91 µm.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In the new detector the pitch is 24 µm and the active region takes 18 µm. How many µm remain for the gap?",
        "options": {
          "option:rtg-2026:m34:aula-05:rt:a": "6",
          "option:rtg-2026:m34:aula-05:rt:b": "42",
          "option:rtg-2026:m34:aula-05:rt:c": "24",
          "option:rtg-2026:m34:aula-05:rt:d": "18"
        },
        "feedback": {
          "correct": "The difference of 6 µm separates two sensitive regions.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m34:aula-06": {
      "hook": "Picture the full input as a 100% bar and remove the lost portion.",
      "guided": {
        "prompt": "The sheet reports a 75% loss on fine lines. What percentage completes 100% and represents the retained part?",
        "options": {
          "option:rtg-2026:m34:aula-06:rg:a": "25",
          "option:rtg-2026:m34:aula-06:rg:b": "75",
          "option:rtg-2026:m34:aula-06:rg:c": "52",
          "option:rtg-2026:m34:aula-06:rg:d": "77"
        },
        "feedback": {
          "correct": "Losing three quarters leaves one quarter of the modulation.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "The detector retains 84% on the coarse pattern and 18% on the fine one. What percentage of the input was lost on the fine pattern?",
        "options": {
          "option:rtg-2026:m34:aula-06:rt:a": "84",
          "option:rtg-2026:m34:aula-06:rt:b": "82",
          "option:rtg-2026:m34:aula-06:rt:c": "18",
          "option:rtg-2026:m34:aula-06:rt:d": "66"
        },
        "feedback": {
          "correct": "Input represents 100% and only 18% remains on fine lines.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m34:aula-07": {
      "hook": "Keep the points already in the row and then add the insertions.",
      "guided": {
        "prompt": "Caio counted 14 samples and marked two insertions in each of 13 gaps. What is the final row length?",
        "options": {
          "option:rtg-2026:m34:aula-07:rg:a": "14",
          "option:rtg-2026:m34:aula-07:rg:b": "40",
          "option:rtg-2026:m34:aula-07:rg:c": "26",
          "option:rtg-2026:m34:aula-07:rg:d": "13"
        },
        "feedback": {
          "correct": "Add the 26 computed points to the 14 already measured.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "The workstation shows 19 points after inserting two per gap among seven samples. How many actual measurements support the image?",
        "options": {
          "option:rtg-2026:m34:aula-07:rt:a": "19",
          "option:rtg-2026:m34:aula-07:rt:b": "6",
          "option:rtg-2026:m34:aula-07:rt:c": "7",
          "option:rtg-2026:m34:aula-07:rt:d": "12"
        },
        "feedback": {
          "correct": "All seven measurements came from acquisition and remain unchanged.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
