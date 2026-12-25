// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M33_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m33",
  "unitId": "unit:rtg-2026:m33",
  "contentVersion": "rtg-2026-m33-v1",
  "locale": "en-US",
  "materialSha256": "6640199f5d9ec8b320f17b774bdc201948b80b88333585433a91deb359226e0a",
  "presentation": {
    "title": "Image statistics",
    "description": "From counting pixels to comparing distributions in test regions.",
    "unitTitle": "Image statistics",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Image statistics."
    }
  },
  "activities": {
    "activity:rtg-2026:m33:aula-01": {
      "step:rtg-2026:m33:aula-01:abertura": {
        "kind": "presentation",
        "title": "Where is the median?",
        "body": "Today you will learn to find the median even when the histogram peaks elsewhere.",
        "dialogue": {
          "setting": "Analysis workstation",
          "lines": [
            {
              "text": "Does the peak always mark the middle?"
            },
            {
              "text": "I’ll put the histogram next to the list of those same pixels."
            }
          ]
        }
      },
      "step:rtg-2026:m33:aula-01:conceito": {
        "kind": "presentation",
        "title": "Where is the median?",
        "body": "Bars count pixels in each bin. With one bin per value, the tallest marks the mode. For the median, sort without dropping duplicates. In 2, 2, 5, 7, 9 the third value is 5. Average the middle pair for an even count. The range is the difference between extremes.",
        "keyPoints": [
          "With one bin per value, the tallest marks the mode.",
          "The range is the difference between extremes."
        ]
      },
      "interaction:rtg-2026:m33:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: At the M22 workstation five pixels read 8, 4, 24, 4 and 11. With one bar per value, which value peaks on the histogram?",
        "help": "Look for the reading that occurs twice.",
        "feedback": {
          "correct": "Four occurs twice and leads the count.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "At the M22 workstation five pixels read 8, 4, 24, 4 and 11. With one bar per value, which value peaks on the histogram?",
        "options": {
          "option:rtg-2026:m33:aula-01:i1:a": {
            "label": "4",
            "explanation": "Four occurs twice and leads the count."
          },
          "option:rtg-2026:m33:aula-01:i1:b": {
            "label": "20",
            "explanation": "Subtracting 4 from 24 measures spread, not frequency."
          },
          "option:rtg-2026:m33:aula-01:i1:c": {
            "label": "24",
            "explanation": "The 24 is farthest right but occurs just once."
          },
          "option:rtg-2026:m33:aula-01:i1:d": {
            "label": "8",
            "explanation": "Eight sits in the middle after sorting but never repeats."
          }
        }
      },
      "interaction:rtg-2026:m33:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda is deleting duplicates from the sheet. What happens to the middle of the row?",
        "help": "Two pixels can record the same signal.",
        "feedback": {
          "correct": "You counted both occurrences before finding the middle.",
          "incorrect": "Crossing out a duplicate would shift every later pixel."
        },
        "prompt": "Duda is deleting duplicates from the sheet. What happens to the middle of the row?",
        "turns": {
          "turn:rtg-2026:m33:aula-01:i2:1": {
            "line": "Can I drop duplicates?",
            "options": {
              "option:rtg-2026:m33:aula-01:i2:1a": {
                "label": "Count every pixel.",
                "reply": "Then I’ll keep all five cells in the sheet."
              },
              "option:rtg-2026:m33:aula-01:i2:1b": {
                "label": "Keep just one copy of each value.",
                "reply": "If I delete one 2, the row loses a pixel and changes length."
              }
            }
          },
          "turn:rtg-2026:m33:aula-01:i2:2": {
            "line": "I read 9, 5, 25, 5 and 12 on screen. Which value ends up in the middle after sorting?",
            "options": {
              "option:rtg-2026:m33:aula-01:i2:2a": {
                "label": "25",
                "reply": "The final position in sorted order belongs to 25."
              },
              "option:rtg-2026:m33:aula-01:i2:2b": {
                "label": "9",
                "reply": "In increasing order the third pixel is 9."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m33:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: The report shows 11, 7, 27, 7 and 14. Which number goes in each summary field?",
        "help": "Distinguish the most frequent value from the last one.",
        "feedback": {
          "correct": "Each field answers a different question about the same row.",
          "incorrect": "Compare the most common value with the one flanked by two on each side."
        },
        "prompt": "The report shows 11, 7, 27, 7 and 14. Which number goes in each summary field?",
        "pairs": {
          "pair:rtg-2026:m33:aula-01:i3:1": {
            "left": "Mode",
            "right": "7"
          },
          "pair:rtg-2026:m33:aula-01:i3:2": {
            "left": "Median",
            "right": "11"
          },
          "pair:rtg-2026:m33:aula-01:i3:3": {
            "left": "Maximum",
            "right": "27"
          },
          "pair:rtg-2026:m33:aula-01:i3:4": {
            "left": "Range",
            "right": "20"
          }
        }
      },
      "interaction:rtg-2026:m33:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Checking pixels 12, 8, 28, 8 and 15, which of Lia’s notes would you keep or correct?",
        "help": "Check the range using the distance between endpoints.",
        "feedback": {
          "correct": "The middle is 12 despite the peak at 8.",
          "incorrect": "In the row 8, 8, 12, 15, 28 the range is 28 minus 8."
        },
        "prompt": "Checking pixels 12, 8, 28, 8 and 15, which of Lia’s notes would you keep or correct?",
        "categories": {
          "group:rtg-2026:m33:aula-01:i4:a": "Consistent",
          "group:rtg-2026:m33:aula-01:i4:b": "Inconsistent"
        },
        "items": {
          "item:rtg-2026:m33:aula-01:i4:4": "Range = 8",
          "item:rtg-2026:m33:aula-01:i4:3": "Maximum = 28",
          "item:rtg-2026:m33:aula-01:i4:2": "Median = 12",
          "item:rtg-2026:m33:aula-01:i4:1": "Mode = 12"
        }
      },
      "interaction:rtg-2026:m33:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Animated explanation: How can you find the middle cube as you unstack the cubes without losing a reading?",
        "help": "Follow the two dark cubes marked 40.",
        "feedback": {
          "correct": "Fourteen lies between the two tens and the values 17 and 30.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How can you find the middle cube as you unstack the cubes without losing a reading?",
        "question": "Another image region yielded 14, 10, 30, 10 and 17. What is its median?",
        "steps": {
          "frame:rtg-2026:m33:aula-01:i5:1": {
            "caption": "The darkest shade occurs twice.",
            "description": "Two dark cubes are stacked behind the 40 disc. To the right, three progressively lighter cubes in a row have discs marked 90, 150 and 220."
          },
          "frame:rtg-2026:m33:aula-01:i5:2": {
            "caption": "In the sorted row each cube has a place, including the second 40.",
            "description": "Five blue-edged cubes in a row, from darkest to lightest. Each has a disc in front: 40, 40, 90, 150 and 220."
          },
          "frame:rtg-2026:m33:aula-01:i5:3": {
            "caption": "The median is 90. Two cubes sit on either side.",
            "description": "The middle cube and the 90 disc are amber, and a frame surrounds the cube. On each side, under the number 2, a blue bracket groups two cubes: 40 and 40, 150 and 220."
          }
        },
        "options": {
          "option:rtg-2026:m33:aula-01:i5:a": {
            "label": "30",
            "explanation": "For 30 to be central, two values would have to exceed it."
          },
          "option:rtg-2026:m33:aula-01:i5:b": {
            "label": "10",
            "explanation": "The peak at 10 marks the mode but leaves third place open."
          },
          "option:rtg-2026:m33:aula-01:i5:c": {
            "label": "14",
            "explanation": "Fourteen lies between the two tens and the values 17 and 30."
          },
          "option:rtg-2026:m33:aula-01:i5:d": {
            "label": "20",
            "explanation": "The span is 20 but no pixel in the crop has that value."
          }
        }
      },
      "step:rtg-2026:m33:aula-01:fecho": {
        "kind": "presentation",
        "title": "Where is the median?",
        "body": "The tallest bar answers “Which value occurs most often?” To find the middle, count every pixel in order, including repeats."
      }
    },
    "activity:rtg-2026:m33:aula-02": {
      "step:rtg-2026:m33:aula-02:abertura": {
        "kind": "presentation",
        "title": "One distant value",
        "body": "Today you will learn to predict the change in the mean when the largest value shifts.",
        "dialogue": {
          "setting": "Analysis workstation",
          "lines": [
            {
              "text": "One pixel changed. Must I start over?"
            },
            {
              "text": "Keep the previous reading so we can see how much the group changed."
            }
          ]
        }
      },
      "step:rtg-2026:m33:aula-02:conceito": {
        "kind": "presentation",
        "title": "One distant value",
        "body": "Start with three equal pixels. One rises to the high end of the histogram. The sum gains the entire increase. The mean gains only a third because we divide the sum by three. The median stays at the value of the two unchanged pixels. Check the ordering before generalizing.",
        "keyPoints": [
          "A single change shifts the sum by the full difference.",
          "Check the ordering before generalizing."
        ]
      },
      "interaction:rtg-2026:m33:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Three pixels read 4 yesterday. Today one jumped to 28 while the others stayed put. What maximum does the workstation show now?",
        "help": "Read the right edge of today’s histogram.",
        "feedback": {
          "correct": "The reading of 28 exceeds the two still at 4.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Three pixels read 4 yesterday. Today one jumped to 28 while the others stayed put. What maximum does the workstation show now?",
        "options": {
          "option:rtg-2026:m33:aula-02:i1:a": {
            "label": "12",
            "explanation": "The mean of 12 spreads the peak over three pixels."
          },
          "option:rtg-2026:m33:aula-02:i1:b": {
            "label": "28",
            "explanation": "The reading of 28 exceeds the two still at 4."
          },
          "option:rtg-2026:m33:aula-02:i1:c": {
            "label": "4",
            "explanation": "Four is still the median but no longer the maximum."
          },
          "option:rtg-2026:m33:aula-02:i1:d": {
            "label": "8",
            "explanation": "The mean increase of 8 is not the new peak signal."
          }
        }
      },
      "interaction:rtg-2026:m33:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda saw one peak shift during testing. How would you explain its effect on the mean?",
        "help": "Spread the increase across every pixel in the region.",
        "feedback": {
          "correct": "The pixel gained 30 and the mean rose from 5 to 15.",
          "incorrect": "Add both readings of 5 to 35 before sharing the total."
        },
        "prompt": "Duda saw one peak shift during testing. How would you explain its effect on the mean?",
        "turns": {
          "turn:rtg-2026:m33:aula-02:i2:1": {
            "line": "Does the mean gain the full increase?",
            "options": {
              "option:rtg-2026:m33:aula-02:i2:1a": {
                "label": "Add the whole increase to the starting mean.",
                "reply": "The full gain goes to the sum. Three pixels share that gain."
              },
              "option:rtg-2026:m33:aula-02:i2:1b": {
                "label": "Divide the gain by three.",
                "reply": "I’ll split the difference three ways."
              }
            }
          },
          "turn:rtg-2026:m33:aula-02:i2:2": {
            "line": "Each pixel was 5 and one became 35. What mean do I write down now?",
            "options": {
              "option:rtg-2026:m33:aula-02:i2:2a": {
                "label": "15",
                "reply": "The final sum is 45. Dividing by three gives 15."
              },
              "option:rtg-2026:m33:aula-02:i2:2b": {
                "label": "10",
                "reply": "The mean rises from 5 to 15, a gain of 10."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m33:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: On the second reading one of three pixels at 7 changed to 49. How do the bench indicators match up?",
        "help": "Find the new mean before measuring its increase.",
        "feedback": {
          "correct": "The peak jumped from 7 to 49 while the second 7 stayed central.",
          "incorrect": "Distinguish reaching 21 from rising by 14."
        },
        "prompt": "On the second reading one of three pixels at 7 changed to 49. How do the bench indicators match up?",
        "pairs": {
          "pair:rtg-2026:m33:aula-02:i3:1": {
            "left": "Final maximum",
            "right": "49"
          },
          "pair:rtg-2026:m33:aula-02:i3:2": {
            "left": "Final mean",
            "right": "21"
          },
          "pair:rtg-2026:m33:aula-02:i3:3": {
            "left": "Increase in mean",
            "right": "14"
          },
          "pair:rtg-2026:m33:aula-02:i3:4": {
            "left": "Final median",
            "right": "7"
          }
        }
      },
      "interaction:rtg-2026:m33:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Rapid round: Three sensors read 8. Only the last rose to 56. Which conclusions in the report stand up to scrutiny?",
        "help": "Two readings are still at the original level.",
        "feedback": {
          "correct": "The extreme changed the sum but left second place intact.",
          "incorrect": "Rebuild the row with two eights and just one 56."
        },
        "prompt": "Three sensors read 8. Only the last rose to 56. Which conclusions in the report stand up to scrutiny?",
        "statements": {
          "statement:rtg-2026:m33:aula-02:i4:1": {
            "text": "Final maximum = 24.",
            "explanation": "The mean of 24 sits below the single reading of 56."
          },
          "statement:rtg-2026:m33:aula-02:i4:2": {
            "text": "Final mean = 24.",
            "explanation": "Two eights and one 56 total 72 across three pixels."
          },
          "statement:rtg-2026:m33:aula-02:i4:3": {
            "text": "Increase in mean = 16.",
            "explanation": "The mean ended 16 above the original 8."
          },
          "statement:rtg-2026:m33:aula-02:i4:4": {
            "text": "Final median = 56.",
            "explanation": "Sorting leaves the second 8 in the middle before 56."
          },
          "statement:rtg-2026:m33:aula-02:i4:5": {
            "text": "Final mean = 16.",
            "explanation": "Sixteen is only the gain, so add back the starting 8."
          },
          "statement:rtg-2026:m33:aula-02:i4:6": {
            "text": "Final maximum = 56.",
            "explanation": "The changed signal now outranks all the others."
          }
        }
      },
      "interaction:rtg-2026:m33:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: The arrow separates old and new readings in each bench test. How would you rank the tests from lowest to highest final mean?",
        "help": "Compare the three-term sums to the right of each arrow.",
        "feedback": {
          "correct": "Final mean · 6 < 8 < 9 < 12.",
          "incorrect": "Add all three final values and divide by three. The largest endpoint alone does not determine the mean."
        },
        "prompt": "The arrow separates old and new readings in each bench test. How would you rank the tests from lowest to highest final mean?",
        "items": {
          "item:rtg-2026:m33:aula-02:i5:4": "5, 5, 5 → 5, 5, 26",
          "item:rtg-2026:m33:aula-02:i5:2": "2, 2, 2 → 2, 2, 20",
          "item:rtg-2026:m33:aula-02:i5:3": "7, 7, 7 → 7, 7, 13",
          "item:rtg-2026:m33:aula-02:i5:1": "4, 4, 4 → 4, 4, 10"
        }
      },
      "step:rtg-2026:m33:aula-02:fecho": {
        "kind": "presentation",
        "title": "One distant value",
        "body": "One distant reading shifted the mean while the median held steady. Next time, check which rank changed before interpreting the summary."
      }
    },
    "activity:rtg-2026:m33:aula-03": {
      "step:rtg-2026:m33:aula-03:abertura": {
        "kind": "presentation",
        "title": "Same mean, different spread",
        "body": "Today you will learn to compare ranges in regions with equal means.",
        "dialogue": {
          "setting": "Analysis workstation",
          "lines": [
            {
              "text": "The means match. What about the widths?"
            },
            {
              "text": "Let’s align the two histograms on one axis."
            }
          ]
        }
      },
      "step:rtg-2026:m33:aula-03:conceito": {
        "kind": "presentation",
        "title": "Same mean, different spread",
        "body": "Two regions can share a center but span different histogram widths. Subtract each minimum from its maximum. Compare ranges by subtraction or by a ratio when the denominator is positive. A single extreme can widen the interval.",
        "keyPoints": [
          "Subtract each minimum from its maximum.",
          "A single extreme can widen the interval."
        ]
      },
      "interaction:rtg-2026:m33:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In a noise test A reads 46, 50 and 54 and B reads 38, 50 and 62. What is the range in A?",
        "help": "Hide column B and subtract the endpoints of A.",
        "feedback": {
          "correct": "Eight signal units separate 46 and 54.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In a noise test A reads 46, 50 and 54 and B reads 38, 50 and 62. What is the range in A?",
        "options": {
          "option:rtg-2026:m33:aula-03:i1:a": {
            "label": "3",
            "explanation": "Three compares B with A by division without measuring A."
          },
          "option:rtg-2026:m33:aula-03:i1:b": {
            "label": "16",
            "explanation": "Sixteen measures how much farther B spans than A."
          },
          "option:rtg-2026:m33:aula-03:i1:c": {
            "label": "8",
            "explanation": "Eight signal units separate 46 and 54."
          },
          "option:rtg-2026:m33:aula-03:i1:d": {
            "label": "24",
            "explanation": "The 24 comes from B, which runs from 38 to 62."
          }
        }
      },
      "interaction:rtg-2026:m33:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda wants to stop testing because the means match. What difference might she have missed?",
        "help": "Check how far both tails extend.",
        "feedback": {
          "correct": "A shared center can hide very different endpoints.",
          "incorrect": "Measuring from 50 to 65 covers only half of B."
        },
        "prompt": "Duda wants to stop testing because the means match. What difference might she have missed?",
        "turns": {
          "turn:rtg-2026:m33:aula-03:i2:1": {
            "line": "Can I just compare means?",
            "options": {
              "option:rtg-2026:m33:aula-03:i2:1a": {
                "label": "Compare the endpoints.",
                "reply": "I’ll mark both ends of each crop."
              },
              "option:rtg-2026:m33:aula-03:i2:1b": {
                "label": "Just use the two middle readings.",
                "reply": "I looked only at the middle and missed the distance between the ends."
              }
            }
          },
          "turn:rtg-2026:m33:aula-03:i2:2": {
            "line": "B shows 35, 50 and 65 on screen. What range should I log?",
            "options": {
              "option:rtg-2026:m33:aula-03:i2:2a": {
                "label": "20",
                "reply": "Subtract the widths to get 30 − 10 = 20."
              },
              "option:rtg-2026:m33:aula-03:i2:2b": {
                "label": "30",
                "reply": "B runs from 35 to 65, spanning 30."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m33:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: The sheet lists 43, 50 and 57 in A and 29, 50 and 71 in B. Which measure does each result describe?",
        "help": "A ratio answers “how many times?”.",
        "feedback": {
          "correct": "On this sheet 14 fits into 42 three times.",
          "incorrect": "The difference keeps the unit and the ratio cancels it."
        },
        "prompt": "The sheet lists 43, 50 and 57 in A and 29, 50 and 71 in B. Which measure does each result describe?",
        "pairs": {
          "pair:rtg-2026:m33:aula-03:i3:1": {
            "left": "Range A",
            "right": "14"
          },
          "pair:rtg-2026:m33:aula-03:i3:2": {
            "left": "Range B",
            "right": "42"
          },
          "pair:rtg-2026:m33:aula-03:i3:3": {
            "left": "Excess range of B over A",
            "right": "28"
          },
          "pair:rtg-2026:m33:aula-03:i3:4": {
            "left": "Range ratio B/A",
            "right": "3"
          }
        }
      },
      "interaction:rtg-2026:m33:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Rapid round: Caio read 42, 50 and 58 in A and 26, 50 and 74 in B. Which calculations check out?",
        "help": "Work out both widths before comparing them.",
        "feedback": {
          "correct": "Both trios center on 50 with widths of 16 and 48.",
          "incorrect": "Revisit the pairs 42 and 58, then 26 and 74."
        },
        "prompt": "Caio read 42, 50 and 58 in A and 26, 50 and 74 in B. Which calculations check out?",
        "statements": {
          "statement:rtg-2026:m33:aula-03:i4:1": {
            "text": "Region A has a range of 16.",
            "explanation": "The stretch from 42 to 58 spans 16 units."
          },
          "statement:rtg-2026:m33:aula-03:i4:2": {
            "text": "The span of B measures 48.",
            "explanation": "The two halves of B each span 24."
          },
          "statement:rtg-2026:m33:aula-03:i4:3": {
            "text": "The range in B exceeds A’s by 3 units.",
            "explanation": "Three is the width factor while the excess is 32."
          },
          "statement:rtg-2026:m33:aula-03:i4:4": {
            "text": "B has 16 times the range of A.",
            "explanation": "For the requested ratio divide B’s 48 by A’s 16."
          },
          "statement:rtg-2026:m33:aula-03:i4:5": {
            "text": "The ranges differ by 32 units.",
            "explanation": "B extends 16 beyond A on either side."
          },
          "statement:rtg-2026:m33:aula-03:i4:6": {
            "text": "The range in A reaches 48.",
            "explanation": "The span of 48 belongs to the trio bounded by 26 and 74."
          }
        }
      },
      "interaction:rtg-2026:m33:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: How would you file the tests starting with the smallest range in B?",
        "help": "Equal maxima may hide different minima.",
        "feedback": {
          "correct": "Range B · 4 < 6 < 10 < 14.",
          "incorrect": "Subtract the B endpoints. The two cases ending at 13 start at 7 and 3."
        },
        "prompt": "How would you file the tests starting with the smallest range in B?",
        "items": {
          "item:rtg-2026:m33:aula-03:i5:4": "A [6, 7, 8] · B [0, 7, 14]",
          "item:rtg-2026:m33:aula-03:i5:3": "A [7, 8, 9] · B [3, 8, 13]",
          "item:rtg-2026:m33:aula-03:i5:2": "A [9, 10, 11] · B [7, 10, 13]",
          "item:rtg-2026:m33:aula-03:i5:1": "A [1, 2, 3] · B [0, 2, 4]"
        }
      },
      "step:rtg-2026:m33:aula-03:fecho": {
        "kind": "presentation",
        "title": "Same mean, different spread",
        "body": "When means match, check the extremes. At the bench, specify whether you are reporting a difference in units or a factor."
      }
    },
    "activity:rtg-2026:m33:aula-04": {
      "step:rtg-2026:m33:aula-04:abertura": {
        "kind": "presentation",
        "title": "Quartiles in a series",
        "body": "Today you will learn to bound the middle half using the given quartiles.",
        "dialogue": {
          "setting": "Analysis workstation",
          "lines": [
            {
              "text": "Does the maximum set the central width?"
            },
            {
              "text": "Let’s measure the box and then the whole line."
            }
          ]
        }
      },
      "step:rtg-2026:m33:aula-04:conceito": {
        "kind": "presentation",
        "title": "Quartiles in a series",
        "body": "On the histogram value axis, Q1 and Q3 bound the middle half by rank. The median Q2 divides it into two parts that can have different widths. The interquartile range is Q3 minus Q1. The full range uses the extremes.",
        "keyPoints": [
          "The median Q2 divides it into two parts that can have different widths.",
          "The full range uses the extremes."
        ]
      },
      "interaction:rtg-2026:m33:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: The quality panel shows endpoints 0 and 28 and quartiles 4, 8 and 16. What is the full span?",
        "help": "Include readings on both sides of the box.",
        "feedback": {
          "correct": "The full scale starts at zero and ends at 28.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "The quality panel shows endpoints 0 and 28 and quartiles 4, 8 and 16. What is the full span?",
        "options": {
          "option:rtg-2026:m33:aula-04:i1:a": {
            "label": "4",
            "explanation": "The first quartile leaves part of the series below it."
          },
          "option:rtg-2026:m33:aula-04:i1:b": {
            "label": "8",
            "explanation": "The median divides ranks rather than bounding the series."
          },
          "option:rtg-2026:m33:aula-04:i1:c": {
            "label": "12",
            "explanation": "From 4 to 16 you measured only the central span."
          },
          "option:rtg-2026:m33:aula-04:i1:d": {
            "label": "28",
            "explanation": "The full scale starts at zero and ends at 28."
          }
        }
      },
      "interaction:rtg-2026:m33:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda is drawing the box for the report. Which marks bound its body?",
        "help": "Locate the 25% and 75% cutoffs.",
        "feedback": {
          "correct": "The box edges coincide with the outer quartiles.",
          "incorrect": "The box starts away from the ruler’s zero."
        },
        "prompt": "Duda is drawing the box for the report. Which marks bound its body?",
        "turns": {
          "turn:rtg-2026:m33:aula-04:i2:1": {
            "line": "Does the box use the endpoints?",
            "options": {
              "option:rtg-2026:m33:aula-04:i2:1a": {
                "label": "Use the minimum and maximum of the series.",
                "reply": "That would include both tails outside the box."
              },
              "option:rtg-2026:m33:aula-04:i2:1b": {
                "label": "Use Q1 and Q3.",
                "reply": "I’ll leave the tails outside the rectangle."
              }
            }
          },
          "turn:rtg-2026:m33:aula-04:i2:2": {
            "line": "On the scale Q1 is at 5 and Q3 at 20. How wide should my box be?",
            "options": {
              "option:rtg-2026:m33:aula-04:i2:2a": {
                "label": "15",
                "reply": "The outer quartiles span 20 − 5 = 15."
              },
              "option:rtg-2026:m33:aula-04:i2:2b": {
                "label": "10",
                "reply": "The upper part of the box spans 20 − 10 = 10."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m33:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: The plot runs from 0 to 49 with quartiles 7, 14 and 28. Which reading belongs to each span?",
        "help": "Split the box at the median.",
        "feedback": {
          "correct": "The cut at 14 separates lengths of 7 and 14.",
          "incorrect": "Halves by rank can differ in length."
        },
        "prompt": "The plot runs from 0 to 49 with quartiles 7, 14 and 28. Which reading belongs to each span?",
        "pairs": {
          "pair:rtg-2026:m33:aula-04:i3:1": {
            "left": "Full range",
            "right": "49"
          },
          "pair:rtg-2026:m33:aula-04:i3:2": {
            "left": "Interquartile range",
            "right": "21"
          },
          "pair:rtg-2026:m33:aula-04:i3:3": {
            "left": "Distance from Q1 to Q2",
            "right": "7"
          },
          "pair:rtg-2026:m33:aula-04:i3:4": {
            "left": "Distance from Q2 to Q3",
            "right": "14"
          }
        }
      },
      "interaction:rtg-2026:m33:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: The file spans 0 to 56 with Q1 at 8, Q2 at 16 and Q3 at 32. Which of Lia’s measurements fit?",
        "help": "Distinguish distance from position along the axis.",
        "feedback": {
          "correct": "The box covers 24 of the 56 total units.",
          "incorrect": "To check the inner span use 8 and 32 as edges."
        },
        "prompt": "The file spans 0 to 56 with Q1 at 8, Q2 at 16 and Q3 at 32. Which of Lia’s measurements fit?",
        "categories": {
          "group:rtg-2026:m33:aula-04:i4:a": "Consistent",
          "group:rtg-2026:m33:aula-04:i4:b": "Inconsistent"
        },
        "items": {
          "item:rtg-2026:m33:aula-04:i4:4": "Distance from Q2 to Q3 = 56",
          "item:rtg-2026:m33:aula-04:i4:2": "Interquartile range = 24",
          "item:rtg-2026:m33:aula-04:i4:3": "Distance from Q1 to Q2 = 8",
          "item:rtg-2026:m33:aula-04:i4:1": "Full range = 24"
        }
      },
      "interaction:rtg-2026:m33:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A new batch spans 0 to 70 with quartiles 10, 20 and 40. What is the interquartile range?",
        "help": "Measure from one box edge to the other.",
        "feedback": {
          "correct": "The box runs from 10 to 40 for a width of 30.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A new batch spans 0 to 70 with quartiles 10, 20 and 40. What is the interquartile range?",
        "options": {
          "option:rtg-2026:m33:aula-04:i5:a": {
            "label": "70",
            "explanation": "Seventy covers even the outer ends of the batch."
          },
          "option:rtg-2026:m33:aula-04:i5:b": {
            "label": "30",
            "explanation": "The box runs from 10 to 40 for a width of 30."
          },
          "option:rtg-2026:m33:aula-04:i5:c": {
            "label": "20",
            "explanation": "Stopping at the median skips the next stretch."
          },
          "option:rtg-2026:m33:aula-04:i5:d": {
            "label": "10",
            "explanation": "That spans Q1 to Q2 alone and never reaches Q3."
          }
        }
      },
      "step:rtg-2026:m33:aula-04:fecho": {
        "kind": "presentation",
        "title": "Quartiles in a series",
        "body": "Locate the quartiles before reading the box. The median can sit closer to one edge even when it divides the ranks in half."
      }
    },
    "activity:rtg-2026:m33:aula-05": {
      "step:rtg-2026:m33:aula-05:abertura": {
        "kind": "presentation",
        "title": "Grouping bars",
        "body": "Today you will learn to recalculate heights after merging adjacent bins.",
        "dialogue": {
          "setting": "Analysis workstation",
          "lines": [
            {
              "text": "Where did the narrow peak go?"
            },
            {
              "text": "The image is unchanged. Let’s compare both scales."
            }
          ]
        }
      },
      "step:rtg-2026:m33:aula-05:conceito": {
        "kind": "presentation",
        "title": "Grouping bars",
        "body": "In a count histogram with equal bins, height counts pixels. Merge four bars into two adjacent pairs. Add the heights in each pair. The total is conserved, but the tallest individual bar can end up in the less populated pair. The new bin hides the precise peak location.",
        "keyPoints": [
          "Merge four bars into two adjacent pairs.",
          "The new bin hides the precise peak location."
        ]
      },
      "interaction:rtg-2026:m33:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: The M22 histogram bars contain 20, 4, 16 and 16 pixels. What is the highest count before grouping?",
        "help": "Read single bars before adding neighbors.",
        "feedback": {
          "correct": "The first bar exceeds either bar of 16.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "The M22 histogram bars contain 20, 4, 16 and 16 pixels. What is the highest count before grouping?",
        "options": {
          "option:rtg-2026:m33:aula-05:i1:a": {
            "label": "20",
            "explanation": "The first bar exceeds either bar of 16."
          },
          "option:rtg-2026:m33:aula-05:i1:b": {
            "label": "24",
            "explanation": "Adding 20 and 4 groups the left pair too soon."
          },
          "option:rtg-2026:m33:aula-05:i1:c": {
            "label": "32",
            "explanation": "The 32 appears only after combining both bars of 16."
          },
          "option:rtg-2026:m33:aula-05:i1:d": {
            "label": "56",
            "explanation": "All 56 pixels are spread across four bars."
          }
        }
      },
      "interaction:rtg-2026:m33:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda reduced four bars to two on screen. Where did the pixels go?",
        "help": "Rescaling preserves the region’s total count.",
        "feedback": {
          "correct": "The two bars of 20 became one bar of 40.",
          "incorrect": "Every pixel must appear in exactly one pair."
        },
        "prompt": "Duda reduced four bars to two on screen. Where did the pixels go?",
        "turns": {
          "turn:rtg-2026:m33:aula-05:i2:1": {
            "line": "Should I average the heights?",
            "options": {
              "option:rtg-2026:m33:aula-05:i2:1a": {
                "label": "Add the pair’s counts.",
                "reply": "Then I can still check the total by adding."
              },
              "option:rtg-2026:m33:aula-05:i2:1b": {
                "label": "Divide the sum of both heights by two.",
                "reply": "If I divide by two the total count drops by half."
              }
            }
          },
          "turn:rtg-2026:m33:aula-05:i2:2": {
            "line": "I see 25, 5, 20 and 20 pixels. If I pair neighbors, how tall will the winning bar be?",
            "options": {
              "option:rtg-2026:m33:aula-05:i2:2a": {
                "label": "30",
                "reply": "On the left the tallest bar gains only 5 to reach 30."
              },
              "option:rtg-2026:m33:aula-05:i2:2b": {
                "label": "40",
                "reply": "The right pair totals 20 + 20 and exceeds the left."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m33:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: The detector counted 35, 7, 28 and 28 pixels in consecutive bins. Which field takes each sum or reading?",
        "help": "Draw a divider between bars two and three.",
        "feedback": {
          "correct": "The peak shifted from 35 to the pair of 56.",
          "incorrect": "Check that the new groups of 42 and 56 still total 98."
        },
        "prompt": "The detector counted 35, 7, 28 and 28 pixels in consecutive bins. Which field takes each sum or reading?",
        "pairs": {
          "pair:rtg-2026:m33:aula-05:i3:1": {
            "left": "Original peak height",
            "right": "35"
          },
          "pair:rtg-2026:m33:aula-05:i3:2": {
            "left": "Peak height after pairing",
            "right": "56"
          },
          "pair:rtg-2026:m33:aula-05:i3:3": {
            "left": "Left pair count",
            "right": "42"
          },
          "pair:rtg-2026:m33:aula-05:i3:4": {
            "left": "Total pixel count",
            "right": "98"
          }
        }
      },
      "interaction:rtg-2026:m33:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Rapid round: Before rescaling there were 40, 8, 32 and 32 pixels per bar. Which notes about adjacent pairs hold up?",
        "help": "The peak can switch sides as bins widen.",
        "feedback": {
          "correct": "The right side wins despite lacking the tallest original bar.",
          "incorrect": "Compare the group of 48 with the sum of both bars of 32."
        },
        "prompt": "Before rescaling there were 40, 8, 32 and 32 pixels per bar. Which notes about adjacent pairs hold up?",
        "statements": {
          "statement:rtg-2026:m33:aula-05:i4:1": {
            "text": "Original peak height = 64.",
            "explanation": "Getting 64 requires combining the last two bars first."
          },
          "statement:rtg-2026:m33:aula-05:i4:2": {
            "text": "Peak height after pairing = 64.",
            "explanation": "Two bars of 32 beat the pair of 40 and 8."
          },
          "statement:rtg-2026:m33:aula-05:i4:3": {
            "text": "Left pair count = 48.",
            "explanation": "The second bar adds eight pixels to the initial 40."
          },
          "statement:rtg-2026:m33:aula-05:i4:4": {
            "text": "Total pixel count = 40.",
            "explanation": "Forty counts only the first bin out of 112 pixels."
          },
          "statement:rtg-2026:m33:aula-05:i4:5": {
            "text": "Peak height after pairing = 48.",
            "explanation": "The left reaches 48 while the right reaches 64."
          },
          "statement:rtg-2026:m33:aula-05:i4:6": {
            "text": "Original peak height = 40.",
            "explanation": "Before regrouping no bar exceeds the first bar’s 40."
          }
        }
      },
      "interaction:rtg-2026:m33:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Each bench row gives four adjacent counts. After pairing the bars, how do the tests rank by increasing peak height?",
        "help": "Compare only the more populated pair in each row.",
        "feedback": {
          "correct": "Peak height after pairing · 7 < 8 < 10 < 12.",
          "incorrect": "Add each pair separately and keep the larger sum in each row."
        },
        "prompt": "Each bench row gives four adjacent counts. After pairing the bars, how do the tests rank by increasing peak height?",
        "items": {
          "item:rtg-2026:m33:aula-05:i5:1": "4 · 3 · 2 · 4",
          "item:rtg-2026:m33:aula-05:i5:3": "6 · 4 · 3 · 3",
          "item:rtg-2026:m33:aula-05:i5:2": "2 · 3 · 5 · 3",
          "item:rtg-2026:m33:aula-05:i5:4": "5 · 4 · 6 · 6"
        }
      },
      "step:rtg-2026:m33:aula-05:fecho": {
        "kind": "presentation",
        "title": "Grouping bars",
        "body": "Changing bin width can shift a peak without changing a single pixel. Check the sum of the bars before and after regrouping."
      }
    },
    "activity:rtg-2026:m33:aula-06": {
      "step:rtg-2026:m33:aula-06:abertura": {
        "kind": "presentation",
        "title": "One region or two?",
        "body": "Today you will learn to weight means by the pixel count in each region.",
        "dialogue": {
          "setting": "Analysis workstation",
          "lines": [
            {
              "text": "Can I weight both regions equally?"
            },
            {
              "text": "Look at how many pixels each selection covers."
            }
          ]
        }
      },
      "step:rtg-2026:m33:aula-06:conceito": {
        "kind": "presentation",
        "title": "One region or two?",
        "body": "A small region and a large one can form two groups in the histogram. Keep separate means to preserve the difference. For a pooled mean, multiply each mean by its count, add the products and divide by the total pixel count. Simply averaging the means weights both groups equally.",
        "keyPoints": [
          "Keep separate means to preserve the difference.",
          "Simply averaging the means weights both groups equally."
        ]
      },
      "interaction:rtg-2026:m33:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Today A has one pixel at 4 and B has three averaging 20. If each region counts once, what is the mean of the two means?",
        "help": "There are two means on the sheet despite four pixels.",
        "feedback": {
          "correct": "With equal regional weights, divide 24 by two.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Today A has one pixel at 4 and B has three averaging 20. If each region counts once, what is the mean of the two means?",
        "options": {
          "option:rtg-2026:m33:aula-06:i1:a": {
            "label": "60",
            "explanation": "Multiplying 20 by three recovers B’s sum alone."
          },
          "option:rtg-2026:m33:aula-06:i1:b": {
            "label": "12",
            "explanation": "With equal regional weights, divide 24 by two."
          },
          "option:rtg-2026:m33:aula-06:i1:c": {
            "label": "16",
            "explanation": "Counting each pixel once gives 16, but each region gets one vote here."
          },
          "option:rtg-2026:m33:aula-06:i1:d": {
            "label": "64",
            "explanation": "You totaled all four signals without taking a mean."
          }
        }
      },
      "interaction:rtg-2026:m33:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: How should Duda weight two crops of different sizes when combining them?",
        "help": "Imagine doing the calculation pixel by pixel.",
        "feedback": {
          "correct": "The three pixels supplied 75 of the 80 units.",
          "incorrect": "Giving the pixel at 5 half the weight pulls the mean too low."
        },
        "prompt": "How should Duda weight two crops of different sizes when combining them?",
        "turns": {
          "turn:rtg-2026:m33:aula-06:i2:1": {
            "line": "Does each region get one vote?",
            "options": {
              "option:rtg-2026:m33:aula-06:i2:1a": {
                "label": "Give each regional mean a single vote.",
                "reply": "Each pixel in the smaller group would get more weight that way."
              },
              "option:rtg-2026:m33:aula-06:i2:1b": {
                "label": "Each pixel gets one vote.",
                "reply": "I’ll open the counts column as well."
              }
            }
          },
          "turn:rtg-2026:m33:aula-06:i2:2": {
            "line": "One pixel is 5 and the other three average 25. What is the mean for the entire crop?",
            "options": {
              "option:rtg-2026:m33:aula-06:i2:2a": {
                "label": "20",
                "reply": "Each pixel counts equally in (5 + 3 × 25) ÷ 4 = 20."
              },
              "option:rtg-2026:m33:aula-06:i2:2b": {
                "label": "75",
                "reply": "The three pixels in B contribute 3 × 25."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m33:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Lia separated a pixel at 7 from a trio averaging 35. Which result belongs to each calculation in the report?",
        "help": "Recover the trio’s sum before adding the single pixel.",
        "feedback": {
          "correct": "B’s three pixels pull the pooled mean toward 35.",
          "incorrect": "Distinguish the sum of 112 from the per-pixel result of 28."
        },
        "prompt": "Lia separated a pixel at 7 from a trio averaging 35. Which result belongs to each calculation in the report?",
        "pairs": {
          "pair:rtg-2026:m33:aula-06:i3:1": {
            "left": "Unweighted mean of means",
            "right": "21"
          },
          "pair:rtg-2026:m33:aula-06:i3:2": {
            "left": "Mean of all four pixels",
            "right": "28"
          },
          "pair:rtg-2026:m33:aula-06:i3:3": {
            "left": "Sum in B alone",
            "right": "105"
          },
          "pair:rtg-2026:m33:aula-06:i3:4": {
            "left": "Combined sum",
            "right": "112"
          }
        }
      },
      "interaction:rtg-2026:m33:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Rapid round: On the sheet A has one pixel at 8 and B has three averaging 40. Which notes about the crops are accurate?",
        "help": "B’s sum still has to be combined with A’s.",
        "feedback": {
          "correct": "The larger group supplies 120 of the 128 units.",
          "incorrect": "A mean over two groups and one over four pixels use different divisors."
        },
        "prompt": "On the sheet A has one pixel at 8 and B has three averaging 40. Which notes about the crops are accurate?",
        "statements": {
          "statement:rtg-2026:m33:aula-06:i4:1": {
            "text": "Unweighted mean of means = 24.",
            "explanation": "Half the sum of 8 and 40 is 24."
          },
          "statement:rtg-2026:m33:aula-06:i4:2": {
            "text": "Mean of all four pixels = 32.",
            "explanation": "Sharing 128 units across four pixels gives 32."
          },
          "statement:rtg-2026:m33:aula-06:i4:3": {
            "text": "Sum in B alone = 128.",
            "explanation": "The 128 includes eight units belonging to A."
          },
          "statement:rtg-2026:m33:aula-06:i4:4": {
            "text": "Combined sum = 24.",
            "explanation": "The 24 is an average below even B’s subtotal."
          },
          "statement:rtg-2026:m33:aula-06:i4:5": {
            "text": "Sum in B alone = 120.",
            "explanation": "Multiplying 40 by the count of three restores B’s total."
          },
          "statement:rtg-2026:m33:aula-06:i4:6": {
            "text": "Unweighted mean of means = 32.",
            "explanation": "Getting 32 requires weighting B three times as heavily."
          }
        }
      },
      "interaction:rtg-2026:m33:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Each card gives the mean for one pixel in A and three in B. How would you sort the cards by increasing pooled mean?",
        "help": "The larger region has more influence on the result.",
        "feedback": {
          "correct": "Mean of all four pixels · 4 < 5 < 7 < 10.",
          "incorrect": "Count B three times. Thus 10 and 2 give (10 + 6) ÷ 4, below (2 + 18) ÷ 4."
        },
        "prompt": "Each card gives the mean for one pixel in A and three in B. How would you sort the cards by increasing pooled mean?",
        "items": {
          "item:rtg-2026:m33:aula-06:i5:4": "A = 4 · B = 12",
          "item:rtg-2026:m33:aula-06:i5:1": "A = 10 · B = 2",
          "item:rtg-2026:m33:aula-06:i5:2": "A = 2 · B = 6",
          "item:rtg-2026:m33:aula-06:i5:3": "A = 16 · B = 4"
        }
      },
      "step:rtg-2026:m33:aula-06:fecho": {
        "kind": "presentation",
        "title": "One region or two?",
        "body": "Keep each region’s count beside its mean. Together they let you recover sums and combine regions of different sizes."
      }
    },
    "activity:rtg-2026:m33:aula-07": {
      "step:rtg-2026:m33:aula-07:abertura": {
        "kind": "presentation",
        "title": "Reporting to the team",
        "body": "Today you will learn to report count, center and spread with their units.",
        "dialogue": {
          "setting": "Analysis workstation",
          "lines": [
            {
              "text": "Is five a sample size or a reading in mm?"
            },
            {
              "text": "I’ll show the count column beside the length column."
            }
          ]
        }
      },
      "step:rtg-2026:m33:aula-07:conceito": {
        "kind": "presentation",
        "title": "Reporting to the team",
        "body": "When checking a line pattern, record how many readings were made and their unit. Sort the measured widths in mm. Report the median and range in mm. The reading count has no length unit. Include the maximum if the team needs the upper extreme.",
        "keyPoints": [
          "Sort the measured widths in mm.",
          "Include the maximum if the team needs the upper extreme."
        ]
      },
      "interaction:rtg-2026:m33:aula-07:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: The test ruler gave 9, 10, 11, 12 and 39 mm. What goes in the reading count field?",
        "help": "Count entries without adding lengths.",
        "feedback": {
          "correct": "Five recorded marks contribute one reading each.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "The test ruler gave 9, 10, 11, 12 and 39 mm. What goes in the reading count field?",
        "options": {
          "option:rtg-2026:m33:aula-07:i1:a": {
            "label": "11",
            "explanation": "Eleven millimeters locates the middle width."
          },
          "option:rtg-2026:m33:aula-07:i1:b": {
            "label": "39",
            "explanation": "The 39 identifies the largest ruler reading."
          },
          "option:rtg-2026:m33:aula-07:i1:c": {
            "label": "5",
            "explanation": "Five recorded marks contribute one reading each."
          },
          "option:rtg-2026:m33:aula-07:i1:d": {
            "label": "30",
            "explanation": "The 30 mm measures the separation between 9 and 39."
          }
        }
      },
      "interaction:rtg-2026:m33:aula-07:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda is adding units to the line pattern report. Where does mm belong?",
        "help": "Only lengths belong on the ruler.",
        "feedback": {
          "correct": "The median inherits millimeters from the measured widths.",
          "incorrect": "Adding mm to the count turns five readings into a length."
        },
        "prompt": "Duda is adding units to the line pattern report. Where does mm belong?",
        "turns": {
          "turn:rtg-2026:m33:aula-07:i2:1": {
            "line": "Do I put mm after the count?",
            "options": {
              "option:rtg-2026:m33:aula-07:i2:1a": {
                "label": "Leave the count unitless.",
                "reply": "I’ll separate the count from the widths."
              },
              "option:rtg-2026:m33:aula-07:i2:1b": {
                "label": "Use mm in every column of the report.",
                "reply": "Counting readings does not measure a distance."
              }
            }
          },
          "turn:rtg-2026:m33:aula-07:i2:2": {
            "line": "I measured 10, 11, 12, 13 and 40 mm. Which width in mm is the median?",
            "options": {
              "option:rtg-2026:m33:aula-07:i2:2a": {
                "label": "30",
                "reply": "The interval spans 40 − 10 = 30 mm."
              },
              "option:rtg-2026:m33:aula-07:i2:2b": {
                "label": "12",
                "reply": "The third width has two on each side and measures 12 mm."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m33:aula-07:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Line widths are 12, 13, 14, 15 and 42 mm. How would you fill the four fields on the test sheet?",
        "help": "The central width has two neighbors on either side.",
        "feedback": {
          "correct": "The report separates the five entries from physical lengths.",
          "incorrect": "The 42 mm extreme is 30 mm above the minimum."
        },
        "prompt": "Line widths are 12, 13, 14, 15 and 42 mm. How would you fill the four fields on the test sheet?",
        "pairs": {
          "pair:rtg-2026:m33:aula-07:i3:1": {
            "left": "Reading count",
            "right": "5"
          },
          "pair:rtg-2026:m33:aula-07:i3:2": {
            "left": "Median in mm",
            "right": "14"
          },
          "pair:rtg-2026:m33:aula-07:i3:3": {
            "left": "Range in mm",
            "right": "30"
          },
          "pair:rtg-2026:m33:aula-07:i3:4": {
            "left": "Maximum in mm",
            "right": "42"
          }
        }
      },
      "interaction:rtg-2026:m33:aula-07:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: The ruler check shows 13, 14, 15, 16 and 43 mm. Which entries fit these readings and which need adjustment?",
        "help": "Compare the largest reading with the span between ends.",
        "feedback": {
          "correct": "The third reading of 15 mm splits the list evenly.",
          "incorrect": "Distinguish the final 43 mm mark from the 30 mm span."
        },
        "prompt": "The ruler check shows 13, 14, 15, 16 and 43 mm. Which entries fit these readings and which need adjustment?",
        "categories": {
          "group:rtg-2026:m33:aula-07:i4:a": "Consistent",
          "group:rtg-2026:m33:aula-07:i4:b": "Inconsistent"
        },
        "items": {
          "item:rtg-2026:m33:aula-07:i4:3": "Range in mm = 30",
          "item:rtg-2026:m33:aula-07:i4:1": "Reading count = 15",
          "item:rtg-2026:m33:aula-07:i4:4": "Maximum in mm = 5",
          "item:rtg-2026:m33:aula-07:i4:2": "Median in mm = 15"
        }
      },
      "interaction:rtg-2026:m33:aula-07:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A second instrument reads 15, 16, 17, 18 and 45 mm. What median in mm would you report to the team?",
        "help": "The distant reading still takes just one position.",
        "feedback": {
          "correct": "The 17 mm width falls between 16 and 18 mm in the row.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A second instrument reads 15, 16, 17, 18 and 45 mm. What median in mm would you report to the team?",
        "options": {
          "option:rtg-2026:m33:aula-07:i5:a": {
            "label": "17",
            "explanation": "The 17 mm width falls between 16 and 18 mm in the row."
          },
          "option:rtg-2026:m33:aula-07:i5:b": {
            "label": "5",
            "explanation": "There are five widths but none measures 5 mm."
          },
          "option:rtg-2026:m33:aula-07:i5:c": {
            "label": "45",
            "explanation": "The 45 ends the row well beyond third place."
          },
          "option:rtg-2026:m33:aula-07:i5:d": {
            "label": "30",
            "explanation": "The 30 mm describes the full variation in widths."
          }
        }
      },
      "step:rtg-2026:m33:aula-07:fecho": {
        "kind": "presentation",
        "title": "Reporting to the team",
        "body": "A colleague should be able to tell how many readings you took, where the center lies and how much the widths varied. Reserve mm for the last two measures."
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m33:aula-01:c1": {
      "prompt": "The control sample reads 13, 9, 29, 9 and 16. What median belongs in the technical report?",
      "options": {
        "option:rtg-2026:m33:aula-01:c1:a": "9",
        "option:rtg-2026:m33:aula-01:c1:b": "13",
        "option:rtg-2026:m33:aula-01:c1:c": "20",
        "option:rtg-2026:m33:aula-01:c1:d": "29"
      },
      "feedback": {
        "correct": "Sorting leaves two values on either side of 13.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m33:aula-01:c2": {
      "prompt": "The detector recorded 16, 12, 32, 12 and 19. Where should Lia end the scale to match the highest reading?",
      "options": {
        "option:rtg-2026:m33:aula-01:c2:a": "12",
        "option:rtg-2026:m33:aula-01:c2:b": "20",
        "option:rtg-2026:m33:aula-01:c2:c": "32",
        "option:rtg-2026:m33:aula-01:c2:d": "16"
      },
      "feedback": {
        "correct": "The highest signal reaches 32 even though it appears once.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m33:aula-02:c1": {
      "prompt": "The uniformity check went from three readings of 8 to 8, 8 and 56. What mean should the software display?",
      "options": {
        "option:rtg-2026:m33:aula-02:c1:a": "8",
        "option:rtg-2026:m33:aula-02:c1:b": "16",
        "option:rtg-2026:m33:aula-02:c1:c": "24",
        "option:rtg-2026:m33:aula-02:c1:d": "56"
      },
      "feedback": {
        "correct": "Sharing 72 signal units among three pixels gives 24.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m33:aula-02:c2": {
      "prompt": "On retesting, one of three signals at 10 rose to 70. By how much did the mean rise?",
      "options": {
        "option:rtg-2026:m33:aula-02:c2:a": "30",
        "option:rtg-2026:m33:aula-02:c2:b": "10",
        "option:rtg-2026:m33:aula-02:c2:c": "70",
        "option:rtg-2026:m33:aula-02:c2:d": "20"
      },
      "feedback": {
        "correct": "The jump of 60 is shared three ways, raising the mean by 20.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m33:aula-03:c1": {
      "prompt": "Phantom region B reads 29, 50 and 71 versus 43, 50 and 57 in A. How wide is B on the value axis?",
      "options": {
        "option:rtg-2026:m33:aula-03:c1:a": "3",
        "option:rtg-2026:m33:aula-03:c1:b": "28",
        "option:rtg-2026:m33:aula-03:c1:c": "14",
        "option:rtg-2026:m33:aula-03:c1:d": "42"
      },
      "feedback": {
        "correct": "B extends 21 below and 21 above 50.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m33:aula-03:c2": {
      "prompt": "On screen A spans 41 to 59 and B spans 23 to 77. How much wider is B than A?",
      "options": {
        "option:rtg-2026:m33:aula-03:c2:a": "36",
        "option:rtg-2026:m33:aula-03:c2:b": "54",
        "option:rtg-2026:m33:aula-03:c2:c": "3",
        "option:rtg-2026:m33:aula-03:c2:d": "18"
      },
      "feedback": {
        "correct": "B spans 54 and A spans 18, leaving an excess of 36.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m33:aula-04:c1": {
      "prompt": "Today’s five-number summary is 0, 11, 22, 44 and 77 from minimum to maximum. How wide is the middle half?",
      "options": {
        "option:rtg-2026:m33:aula-04:c1:a": "33",
        "option:rtg-2026:m33:aula-04:c1:b": "22",
        "option:rtg-2026:m33:aula-04:c1:c": "77",
        "option:rtg-2026:m33:aula-04:c1:d": "11"
      },
      "feedback": {
        "correct": "Taking 11 from 44 leaves a box 33 units wide.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m33:aula-04:c2": {
      "prompt": "On the shift chart the box spans 8 to 32 with median 16. How wide is the part below the median?",
      "options": {
        "option:rtg-2026:m33:aula-04:c2:a": "56",
        "option:rtg-2026:m33:aula-04:c2:b": "8",
        "option:rtg-2026:m33:aula-04:c2:c": "16",
        "option:rtg-2026:m33:aula-04:c2:d": "24"
      },
      "feedback": {
        "correct": "Eight units separate 8 from the median at 16.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m33:aula-05:c1": {
      "prompt": "Lia groups 45 with 9 and 36 with 36 at the workstation. How many pixels end up in the taller bar?",
      "options": {
        "option:rtg-2026:m33:aula-05:c1:a": "45",
        "option:rtg-2026:m33:aula-05:c1:b": "72",
        "option:rtg-2026:m33:aula-05:c1:c": "126",
        "option:rtg-2026:m33:aula-05:c1:d": "54"
      },
      "feedback": {
        "correct": "The two groups of 36 together beat the 54 on the left.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m33:aula-05:c2": {
      "prompt": "The exported histogram reads 50, 10, 40 and 40. How tall will the left bar be after merging the first two bins?",
      "options": {
        "option:rtg-2026:m33:aula-05:c2:a": "140",
        "option:rtg-2026:m33:aula-05:c2:b": "80",
        "option:rtg-2026:m33:aula-05:c2:c": "60",
        "option:rtg-2026:m33:aula-05:c2:d": "50"
      },
      "feedback": {
        "correct": "The next 10 join the initial 50 occurrences.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m33:aula-06:c1": {
      "prompt": "One test pixel is 12 and the other three average 60. What mean should appear when all four are selected?",
      "options": {
        "option:rtg-2026:m33:aula-06:c1:a": "192",
        "option:rtg-2026:m33:aula-06:c1:b": "36",
        "option:rtg-2026:m33:aula-06:c1:c": "48",
        "option:rtg-2026:m33:aula-06:c1:d": "180"
      },
      "feedback": {
        "correct": "The trio contributes 180 and the single pixel 12, giving 48 per pixel.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m33:aula-06:c2": {
      "prompt": "The workstation shows 7 for A’s pixel and a mean of 35 for B’s three. What is the sum in B alone?",
      "options": {
        "option:rtg-2026:m33:aula-06:c2:a": "112",
        "option:rtg-2026:m33:aula-06:c2:b": "21",
        "option:rtg-2026:m33:aula-06:c2:c": "28",
        "option:rtg-2026:m33:aula-06:c2:d": "105"
      },
      "feedback": {
        "correct": "Undo the division by three by multiplying 35 by three.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m33:aula-07:c1": {
      "prompt": "Lia measured 11, 12, 13, 14 and 41 mm on the morning shift. What was that shift’s median in mm?",
      "options": {
        "option:rtg-2026:m33:aula-07:c1:a": "30",
        "option:rtg-2026:m33:aula-07:c1:b": "5",
        "option:rtg-2026:m33:aula-07:c1:c": "41",
        "option:rtg-2026:m33:aula-07:c1:d": "13"
      },
      "feedback": {
        "correct": "The row is already sorted with 13 mm in third place.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m33:aula-07:c2": {
      "prompt": "Widths in a repeatability test were 17, 18, 19, 20 and 47 mm. How many mm separate the extremes?",
      "options": {
        "option:rtg-2026:m33:aula-07:c2:a": "30",
        "option:rtg-2026:m33:aula-07:c2:b": "19",
        "option:rtg-2026:m33:aula-07:c2:c": "5",
        "option:rtg-2026:m33:aula-07:c2:d": "47"
      },
      "feedback": {
        "correct": "The stretch from 17 to 47 covers 30 mm.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m33:aula-01": {
      "hook": "Scan from left to right, keeping the largest value seen so far.",
      "guided": {
        "prompt": "At the bench, which of 17, 13, 33, 13 and 20 comes last in ascending order?",
        "options": {
          "option:rtg-2026:m33:aula-01:rg:a": "13",
          "option:rtg-2026:m33:aula-01:rg:b": "20",
          "option:rtg-2026:m33:aula-01:rg:c": "17",
          "option:rtg-2026:m33:aula-01:rg:d": "33"
        },
        "feedback": {
          "correct": "None of the other four readings exceeds 33.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Caio needs the span from the lowest to the highest signal in a crop reading 10, 6, 26, 6 and 13. How wide is it?",
        "options": {
          "option:rtg-2026:m33:aula-01:rt:a": "20",
          "option:rtg-2026:m33:aula-01:rt:b": "10",
          "option:rtg-2026:m33:aula-01:rt:c": "6",
          "option:rtg-2026:m33:aula-01:rt:d": "26"
        },
        "feedback": {
          "correct": "The distance from 6 to 26 is 20.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m33:aula-02": {
      "hook": "Find the pixel’s gain before sharing it among all three.",
      "guided": {
        "prompt": "In Lia’s log one pixel went from 13 to 91 and two stayed at 13. How much of that jump appears as a rise in the mean?",
        "options": {
          "option:rtg-2026:m33:aula-02:rg:a": "26",
          "option:rtg-2026:m33:aula-02:rg:b": "13",
          "option:rtg-2026:m33:aula-02:rg:c": "39",
          "option:rtg-2026:m33:aula-02:rg:d": "91"
        },
        "feedback": {
          "correct": "The pixel gained 78 and the mean gained a third of that, 26.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "An isolated fault took the last signal from 6 to 42. The other two remain at 6. What is the median after the fault?",
        "options": {
          "option:rtg-2026:m33:aula-02:rt:a": "12",
          "option:rtg-2026:m33:aula-02:rt:b": "6",
          "option:rtg-2026:m33:aula-02:rt:c": "42",
          "option:rtg-2026:m33:aula-02:rt:d": "18"
        },
        "feedback": {
          "correct": "In the sequence 6, 6, 42 the second reading remains 6.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m33:aula-03": {
      "hook": "Measure A and B separately. How much of the wider span lies outside the narrower one?",
      "guided": {
        "prompt": "On the lab plot A covers 37 to 63 and B covers 11 to 89. What remains after subtracting A’s width from B’s?",
        "options": {
          "option:rtg-2026:m33:aula-03:rg:a": "78",
          "option:rtg-2026:m33:aula-03:rg:b": "52",
          "option:rtg-2026:m33:aula-03:rg:c": "26",
          "option:rtg-2026:m33:aula-03:rg:d": "3"
        },
        "feedback": {
          "correct": "Removing 26 from 78 leaves two stretches of 26.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "The exported endpoints are 44 and 56 for A and 32 and 68 for B. How many times does A’s range fit into B’s?",
        "options": {
          "option:rtg-2026:m33:aula-03:rt:a": "24",
          "option:rtg-2026:m33:aula-03:rt:b": "12",
          "option:rtg-2026:m33:aula-03:rt:c": "3",
          "option:rtg-2026:m33:aula-03:rt:d": "36"
        },
        "feedback": {
          "correct": "Three spans of 12 fill B’s 36 units.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m33:aula-04": {
      "hook": "Set the ruler’s zero at Q1 and read up to the median.",
      "guided": {
        "prompt": "The test box starts at 13, crosses the median at 26 and ends at 52. How far is the start from the median?",
        "options": {
          "option:rtg-2026:m33:aula-04:rg:a": "91",
          "option:rtg-2026:m33:aula-04:rg:b": "39",
          "option:rtg-2026:m33:aula-04:rg:c": "13",
          "option:rtg-2026:m33:aula-04:rg:d": "26"
        },
        "feedback": {
          "correct": "Stop at 26 and subtract the starting edge at 13.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Caio marked quartiles 6, 12 and 24 on the sheet. How far is it from the median to the third quartile?",
        "options": {
          "option:rtg-2026:m33:aula-04:rt:a": "42",
          "option:rtg-2026:m33:aula-04:rt:b": "18",
          "option:rtg-2026:m33:aula-04:rt:c": "6",
          "option:rtg-2026:m33:aula-04:rt:d": "12"
        },
        "feedback": {
          "correct": "The upper part runs from mark 12 to mark 24.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m33:aula-05": {
      "hook": "Cover the right bars. Which counts are still visible?",
      "guided": {
        "prompt": "Caio combines bins of 65 and 13 pixels, leaving two bins of 52 on the right. How many did he group on the left?",
        "options": {
          "option:rtg-2026:m33:aula-05:rg:a": "182",
          "option:rtg-2026:m33:aula-05:rg:b": "104",
          "option:rtg-2026:m33:aula-05:rg:c": "65",
          "option:rtg-2026:m33:aula-05:rg:d": "78"
        },
        "feedback": {
          "correct": "The selected pair combines 65 plus 13 pixels.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A control crop has four counts of 30, 6, 24 and 24. How many pixels should remain after grouping?",
        "options": {
          "option:rtg-2026:m33:aula-05:rt:a": "84",
          "option:rtg-2026:m33:aula-05:rt:b": "30",
          "option:rtg-2026:m33:aula-05:rt:c": "36",
          "option:rtg-2026:m33:aula-05:rt:d": "48"
        },
        "feedback": {
          "correct": "The new bars hold 36 and 48, preserving all 84 pixels.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m33:aula-06": {
      "hook": "To undo an average, multiply by the number of pixels that contributed to it.",
      "guided": {
        "prompt": "At the bench B has three points averaging 65 and A one at 13. Which sum produced B’s mean?",
        "options": {
          "option:rtg-2026:m33:aula-06:rg:a": "195",
          "option:rtg-2026:m33:aula-06:rg:b": "208",
          "option:rtg-2026:m33:aula-06:rg:c": "39",
          "option:rtg-2026:m33:aula-06:rg:d": "52"
        },
        "feedback": {
          "correct": "Three values averaging 65 must total 195.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "To export a crop sum Caio combines one pixel at 6 with three averaging 30. Which total should he save?",
        "options": {
          "option:rtg-2026:m33:aula-06:rt:a": "18",
          "option:rtg-2026:m33:aula-06:rt:b": "96",
          "option:rtg-2026:m33:aula-06:rt:c": "24",
          "option:rtg-2026:m33:aula-06:rt:d": "90"
        },
        "feedback": {
          "correct": "Add the single 6 to the trio’s 90 to export 96.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m33:aula-07": {
      "hook": "Mark the smallest and largest widths on the ruler. Measure the gap between them.",
      "guided": {
        "prompt": "In a log of 18, 19, 20, 21 and 48 mm, what range in mm comes from subtracting the first mark from the last?",
        "options": {
          "option:rtg-2026:m33:aula-07:rg:a": "20",
          "option:rtg-2026:m33:aula-07:rg:b": "30",
          "option:rtg-2026:m33:aula-07:rg:c": "48",
          "option:rtg-2026:m33:aula-07:rg:d": "5"
        },
        "feedback": {
          "correct": "Thirty millimeters remain after taking 18 from 48.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Of the readings 11, 12, 13, 14 and 41 mm, what maximum in mm goes on the test label?",
        "options": {
          "option:rtg-2026:m33:aula-07:rt:a": "13",
          "option:rtg-2026:m33:aula-07:rt:b": "5",
          "option:rtg-2026:m33:aula-07:rt:c": "41",
          "option:rtg-2026:m33:aula-07:rt:d": "30"
        },
        "feedback": {
          "correct": "The 41 mm mark exceeds every other entry on the sheet.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
