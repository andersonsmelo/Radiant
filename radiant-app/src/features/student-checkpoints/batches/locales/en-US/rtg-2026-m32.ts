// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M32_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m32",
  "unitId": "unit:rtg-2026:m32",
  "contentVersion": "rtg-2026-m32-v1",
  "locale": "en-US",
  "materialSha256": "c80183ea72d12bcb4c265816a60248ad4eccb7f2866b816f6a2c428a8f20eb69",
  "presentation": {
    "title": "Equipment Quality Control and DRLs",
    "description": "See what is tested on an x-ray unit (beam, alignment, detector, monitor), what to do when a test fails, and what diagnostic reference levels are—and are not—for.",
    "unitTitle": "Equipment Quality Control and DRLs",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Equipment Quality Control and DRLs."
    }
  },
  "activities": {
    "activity:rtg-2026:m32:aula-01": {
      "step:rtg-2026:m32:aula-01:abertura": {
        "kind": "presentation",
        "title": "Accept, Monitor, Repair",
        "body": "Today you will be able to tell which question each equipment lifecycle test answers: acceptance, constancy, and post-maintenance.",
        "dialogue": {
          "setting": "X-ray room with a newly installed unit",
          "lines": [
            {
              "text": "The new x-ray unit for room 2 just arrived. Tomorrow's schedule already has patients booked on it."
            },
            {
              "text": "It still needs to pass testing before the first patient. And testing does not stop after installation."
            },
            {
              "text": "Wait, if it was tested once, why repeat it? I would only test it again if something broke."
            }
          ]
        }
      },
      "step:rtg-2026:m32:aula-01:conceito": {
        "kind": "presentation",
        "title": "Three stages, three questions",
        "body": "On the timeline, the large marker is the acceptance test, done before clinical use to verify that the installed unit meets specifications and is safe. Baseline values are also set before the first patient. The small markers are constancy tests, which repeat measurements and compare them against the baseline. The wrench marks maintenance, and the medium marker after it is the test that confirms the issue was resolved.",
        "keyPoints": [
          "Acceptance: before clinical use, when baseline values are also set.",
          "Constancy: repeats measurements and compares them against the baseline.",
          "After maintenance: confirms whether the issue was resolved."
        ]
      },
      "interaction:rtg-2026:m32:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Revisit M14.01. A quality control result falls outside facility standards. Who performs the corrective action?",
        "help": "Who addresses the root cause of an out-of-range result?",
        "feedback": {
          "correct": "That is it: corrective action addresses the root cause, and the responsible team carries it out.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Revisit M14.01. A quality control result falls outside facility standards. Who performs the corrective action?",
        "options": {
          "option:rtg-2026:m32:aula-01:i1:a": {
            "label": "Whoever ran the test, adjusting the unit until the value returns",
            "explanation": "Tweaking settings until the number comes back hides the cause, and the person testing reports rather than repairs."
          },
          "option:rtg-2026:m32:aula-01:i1:b": {
            "label": "Whoever is in the room, logging a better number on the sheet",
            "explanation": "Recording a number that was never measured falsifies the log and fixes nothing."
          },
          "option:rtg-2026:m32:aula-01:i1:c": {
            "label": "The responsible team, which investigates the cause and fixes it",
            "explanation": "That is it: corrective action addresses the root cause, and the responsible team carries it out."
          },
          "option:rtg-2026:m32:aula-01:i1:d": {
            "label": "Nobody: the next scheduled test will cancel out the drift",
            "explanation": "Drift does not fix itself: without corrective action, it keeps affecting patient exams."
          }
        }
      },
      "interaction:rtg-2026:m32:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label four stages on the equipment timeline by tapping a chip and then the matching point.",
        "help": "Start with the marker that opens the timeline, before any patient exam.",
        "feedback": {
          "correct": "Nice work: the large marker starts the unit's lifecycle, the small dots track it, and the cyan marker follows repair.",
          "incorrect": "At least one label is misplaced: marker size matches the scope of the check, and the cyan circle comes after the wrench."
        },
        "prompt": "Label four stages on the equipment timeline by tapping a chip and then the matching point.",
        "points": {
          "point:rtg-2026:m32:aula-01:i2:1": "on the left, the large yellow circle with a checkmark",
          "point:rtg-2026:m32:aula-01:i2:2": "the first small blue dot after the large circle",
          "point:rtg-2026:m32:aula-01:i2:3": "top right, the wrench tool positioned above the line",
          "point:rtg-2026:m32:aula-01:i2:4": "at the end of the line, the medium cyan circle"
        },
        "labels": {
          "label:rtg-2026:m32:aula-01:i2:3": "Maintenance",
          "label:rtg-2026:m32:aula-01:i2:4": "After maintenance",
          "label:rtg-2026:m32:aula-01:i2:1": "Acceptance",
          "label:rtg-2026:m32:aula-01:i2:2": "Constancy",
          "label:rtg-2026:m32:aula-01:i2:5": "Equipment retirement"
        }
      },
      "interaction:rtg-2026:m32:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Which stage calls for a test in each situation? Sort each card.",
        "help": "Focus on what each situation needs to verify: initial specs, drift over time, or a completed repair.",
        "feedback": {
          "correct": "You cleanly separated the test that opens the unit's lifecycle, the routine checks that track it, and the test that confirms a repair.",
          "incorrect": "Ask yourself for each card: is the unit brand new, in routine clinical use, or just repaired?"
        },
        "prompt": "Which stage calls for a test in each situation? Sort each card.",
        "categories": {
          "group:rtg-2026:m32:aula-01:i3:a": "Acceptance",
          "group:rtg-2026:m32:aula-01:i3:b": "Constancy",
          "group:rtg-2026:m32:aula-01:i3:c": "After maintenance"
        },
        "items": {
          "item:rtg-2026:m32:aula-01:i3:6": "Fault repaired, and the facility checks if it worked",
          "item:rtg-2026:m32:aula-01:i3:4": "Comparing today's value against the baseline",
          "item:rtg-2026:m32:aula-01:i3:1": "Unit newly installed, no patients imaged yet",
          "item:rtg-2026:m32:aula-01:i3:3": "Repeating the same measurements at set intervals",
          "item:rtg-2026:m32:aula-01:i3:2": "Baseline values to establish before first clinical use",
          "item:rtg-2026:m32:aula-01:i3:5": "Detector recalibrated by the service team"
        }
      },
      "interaction:rtg-2026:m32:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about testing across an equipment's lifecycle.",
        "help": "Think about the specific question each test is meant to answer.",
        "feedback": {
          "correct": "You sorted out when each test applies and who handles what.",
          "incorrect": "Revisit the concept: each test answers a distinct question, and students do not adjust equipment."
        },
        "prompt": "Judge each statement about testing across an equipment's lifecycle.",
        "statements": {
          "statement:rtg-2026:m32:aula-01:i4:1": {
            "text": "A constancy test compares today's reading against the baseline values.",
            "explanation": "True: without a baseline there is nothing to compare against, and constancy starts from it."
          },
          "statement:rtg-2026:m32:aula-01:i4:2": {
            "text": "Once a unit passes acceptance testing, future tests are no longer needed.",
            "explanation": "False: performance can drift with use, which is why measurements are repeated."
          },
          "statement:rtg-2026:m32:aula-01:i4:3": {
            "text": "After maintenance, a test confirms whether the issue was resolved.",
            "explanation": "True: a repair is only closed once testing confirms the problem is gone."
          },
          "statement:rtg-2026:m32:aula-01:i4:4": {
            "text": "Whoever assists with the test may adjust the unit until the value returns.",
            "explanation": "False: adjustments belong to the responsible team; observers record and report."
          }
        }
      },
      "interaction:rtg-2026:m32:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: How do you read this situation?",
        "help": "What does a constancy test compare today's reading against?",
        "feedback": {
          "correct": "Exactly: constancy compares against the baseline, and a reading far from it goes to the responsible team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How do you read this situation?",
        "context": "Simulation, radiography department. Today's constancy reading matches last week's reading, but it sits far from the baseline value. A classmate says matching last week is good enough.",
        "options": {
          "option:rtg-2026:m32:aula-01:i5:a": {
            "label": "The comparison that counts is the baseline: describe and notify the team",
            "explanation": "Exactly: constancy compares against the baseline, and a reading far from it goes to the responsible team."
          },
          "option:rtg-2026:m32:aula-01:i5:b": {
            "label": "Matching last week is good enough: log it and continue the shift",
            "explanation": "Last week's reading may already have drifted from baseline, and constancy checks against the baseline."
          },
          "option:rtg-2026:m32:aula-01:i5:c": {
            "label": "Repeat the test until a reading lands closer to the baseline",
            "explanation": "Repeating until a convenient number appears hides the drift and leaves the cause unaddressed."
          },
          "option:rtg-2026:m32:aula-01:i5:d": {
            "label": "Adjust the unit myself until the reading reaches the baseline",
            "explanation": "Adjusting equipment is outside a student's role: describe the drift and let the team address it."
          }
        }
      },
      "step:rtg-2026:m32:aula-01:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can tell which question each test answers: acceptance checks a new unit before use and establishes the baseline, constancy compares routine readings against it, and post-maintenance testing confirms a repair.",
        "dialogue": {
          "lines": [
            {
              "text": "Accept, monitor, repair: three stages, and one baseline that ties all three together."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m32:aula-02": {
      "step:rtg-2026:m32:aula-02:abertura": {
        "kind": "presentation",
        "title": "Testing the Beam",
        "body": "Today you will be able to explain what tube voltage, exposure time, radiation output, and filtration tests check in the x-ray beam.",
        "dialogue": {
          "setting": "X-ray room, with medical physics",
          "lines": [
            {
              "text": "Today the medical physicist is here to measure the beam in room 2. Let's observe and take notes."
            },
            {
              "text": "Measure the beam? The control panel already shows the values we pick."
            },
            {
              "text": "The panel shows what was requested. The test tells us what actually came out of the tube."
            }
          ]
        }
      },
      "step:rtg-2026:m32:aula-02:conceito": {
        "kind": "presentation",
        "title": "What you request vs. what the tube delivers",
        "body": "In the diagram, the x-ray beam travels down from the tube, passes through filter sheets, and reaches a meter on the table connected to a display. Each test compares what was requested with what the tube delivered. Voltage: delivered voltage must match the selected value. Time: measured exposure time must match the set time. Output: radiation emitted for a fixed load. Filtration: the half-value layer (HVL), the thickness of aluminum that cuts the reading in half, shows whether filtration is sufficient. Filter sheets added to the beam are used to find it. Too little filtration increases patient exposure.",
        "keyPoints": [
          "The control panel shows what was requested; the meter shows what the tube delivered.",
          "Voltage, time, output, and filtration: one test for each.",
          "Measurements are performed by the medical physicist or whoever the facility designates."
        ]
      },
      "interaction:rtg-2026:m32:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Revisit M21.05. In this simplified setup, what does one half-value layer (HVL) do to the beam passing through it?",
        "help": "How much of the beam remains after one layer in this model?",
        "feedback": {
          "correct": "Exactly: in this simplified model, each half-value layer transmits half the incoming beam.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Revisit M21.05. In this simplified setup, what does one half-value layer (HVL) do to the beam passing through it?",
        "options": {
          "option:rtg-2026:m32:aula-02:i1:a": {
            "label": "Lets half of the incoming beam pass through",
            "explanation": "Exactly: in this simplified model, each half-value layer transmits half the incoming beam."
          },
          "option:rtg-2026:m32:aula-02:i1:b": {
            "label": "Lets a quarter of the incoming beam pass",
            "explanation": "A quarter is what remains after two half-value layers, not one."
          },
          "option:rtg-2026:m32:aula-02:i1:c": {
            "label": "Lets the entire beam pass without changing it",
            "explanation": "Without attenuating the beam, the layer could not be used to check filtration."
          },
          "option:rtg-2026:m32:aula-02:i1:d": {
            "label": "Blocks the entire x-ray beam completely",
            "explanation": "One half-value layer cuts the beam in half rather than stopping it completely."
          }
        }
      },
      "interaction:rtg-2026:m32:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label the parts of the beam-testing diagram by tapping a chip and then the matching point.",
        "help": "Start at the top and follow the beam downward.",
        "feedback": {
          "correct": "Spot on: the beam leaves the tube, passes through the filter sheets, and hits the meter, which feeds the display.",
          "incorrect": "Trace the beam from top to bottom: what emits it, what shapes it, what attenuates it, and what measures it."
        },
        "prompt": "Label the parts of the beam-testing diagram by tapping a chip and then the matching point.",
        "points": {
          "point:rtg-2026:m32:aula-02:i2:1": "at the top, the box with a yellow dot inside",
          "point:rtg-2026:m32:aula-02:i2:2": "just below the top box, where the beam fans out",
          "point:rtg-2026:m32:aula-02:i2:3": "midway along the beam path, three thin strips in a holder",
          "point:rtg-2026:m32:aula-02:i2:4": "on the table, the low device hit by the beam",
          "point:rtg-2026:m32:aula-02:i2:5": "on the right, the screen with three bars of varied heights"
        },
        "labels": {
          "label:rtg-2026:m32:aula-02:i2:4": "Meter",
          "label:rtg-2026:m32:aula-02:i2:6": "Image receptor",
          "label:rtg-2026:m32:aula-02:i2:1": "X-ray tube",
          "label:rtg-2026:m32:aula-02:i2:5": "Display",
          "label:rtg-2026:m32:aula-02:i2:2": "Collimator",
          "label:rtg-2026:m32:aula-02:i2:3": "Filter sheets"
        }
      },
      "interaction:rtg-2026:m32:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each beam test to what it checks.",
        "help": "Two tests compare delivered against requested settings; the other two check beam output and quality.",
        "feedback": {
          "correct": "Each test connects a setting you request to what the tube actually delivers.",
          "incorrect": "Revisit the concept: voltage and time compare delivered vs. requested values, output measures emitted radiation, and filtration uses HVL."
        },
        "prompt": "Match each beam test to what it checks.",
        "pairs": {
          "pair:rtg-2026:m32:aula-02:i3:1": {
            "left": "Voltage test",
            "right": "Delivered voltage matches the selected value"
          },
          "pair:rtg-2026:m32:aula-02:i3:2": {
            "left": "Time test",
            "right": "Measured exposure time matches the set time"
          },
          "pair:rtg-2026:m32:aula-02:i3:3": {
            "left": "Output test",
            "right": "Radiation emitted for a fixed load"
          },
          "pair:rtg-2026:m32:aula-02:i3:4": {
            "left": "Filtration test",
            "right": "Half-value layer (HVL), showing whether filtration is enough"
          }
        }
      },
      "interaction:rtg-2026:m32:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about your role during a beam test.",
        "help": "Ask who measures and who adjusts.",
        "feedback": {
          "correct": "You separated measuring from adjusting and kept each role clear.",
          "incorrect": "Revisit the concept: the panel cannot replace measurement, and students never adjust equipment."
        },
        "prompt": "Judge each statement about your role during a beam test.",
        "statements": {
          "statement:rtg-2026:m32:aula-02:i4:1": {
            "text": "The panel shows what was requested, and the meter shows what the tube delivered.",
            "explanation": "True: those are two separate readings, and the test exists to compare them."
          },
          "statement:rtg-2026:m32:aula-02:i4:2": {
            "text": "If the control panel shows the expected value, the voltage test can be skipped.",
            "explanation": "False: the panel only shows what was requested; only measurement shows what left the tube."
          },
          "statement:rtg-2026:m32:aula-02:i4:3": {
            "text": "The student observes the test and records what the facility requires.",
            "explanation": "True: observing and logging fit the student role, while measurement belongs to designated staff."
          },
          "statement:rtg-2026:m32:aula-02:i4:4": {
            "text": "The student may tweak the tube settings until the meter hits the target value.",
            "explanation": "False: adjusting equipment is outside a student's role; describe what you see and report it."
          }
        }
      },
      "interaction:rtg-2026:m32:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the sentence using words from the bank.",
        "help": "One reading is what was chosen; the other is what actually happened.",
        "feedback": {
          "correct": "Exactly: the panel displays the request, and the meter reads what actually came out of the tube.",
          "incorrect": "Think about what each readout shows: the panel reflects what was chosen, and the meter reflects what the tube produced."
        },
        "prompt": "Complete the sentence using words from the bank.",
        "segments": [
          "In room 5, the control panel shows what was ",
          ", and the meter on the table reads what the tube ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m32:aula-02:i5:4": "calibrated",
          "token:rtg-2026:m32:aula-02:i5:2": "delivered",
          "token:rtg-2026:m32:aula-02:i5:3": "archived",
          "token:rtg-2026:m32:aula-02:i5:5": "powered off",
          "token:rtg-2026:m32:aula-02:i5:1": "requested"
        }
      },
      "step:rtg-2026:m32:aula-02:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can tell what each beam test verifies and why the control panel cannot replace direct measurement. Measuring and adjusting belong to medical physics or whoever the facility designates.",
        "dialogue": {
          "lines": [
            {
              "text": "The panel tells you what we asked for. The measurement tells you what the tube actually did."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m32:aula-03": {
      "step:rtg-2026:m32:aula-03:abertura": {
        "kind": "presentation",
        "title": "Do the Light and Beam Match?",
        "body": "Today you will be able to recognize when the light field and radiation field do not coincide, and know whom to notify.",
        "dialogue": {
          "setting": "X-ray room, collimator test",
          "lines": [
            {
              "text": "Look at the rectangle of light on the image receptor: that is the area the team intends to irradiate."
            },
            {
              "text": "What if the beam lands a bit off to the side? Nobody would notice by eye."
            },
            {
              "text": "That is why we run an alignment test: the light and the radiation have to land in the same spot."
            }
          ]
        }
      },
      "step:rtg-2026:m32:aula-03:conceito": {
        "kind": "presentation",
        "title": "Light and radiation in the same spot",
        "body": "The light field shows the area you intend to irradiate. The radiation field is the area the x-ray beam actually hits. An alignment test checks whether both fields and the image receptor line up. In the diagram, the yellow outline is the light field, the blue rectangle is the radiation field, and white markers show the corners and center of the light. When the beam is shifted, one strip is lit without radiation, so anatomy can be cut off, while another strip is irradiated outside the light unnecessarily. Students describe what they see and notify the team.",
        "keyPoints": [
          "Light field: where you intend to irradiate.",
          "Radiation field: where the beam actually hits.",
          "Misalignment: describe and notify, without adjusting."
        ]
      },
      "interaction:rtg-2026:m32:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous lesson, beam tests compared what was requested with something else. With what?",
        "help": "The meter on the table reads something. What is it?",
        "feedback": {
          "correct": "Exactly: the test compares what was requested against what the tube delivered.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous lesson, beam tests compared what was requested with something else. With what?",
        "options": {
          "option:rtg-2026:m32:aula-03:i1:a": {
            "label": "With what the image looked like on the monitor",
            "explanation": "Display appearance is not what beam tests measure."
          },
          "option:rtg-2026:m32:aula-03:i1:b": {
            "label": "With what the patient felt during the exam",
            "explanation": "Patient sensation is not what a radiation meter reads."
          },
          "option:rtg-2026:m32:aula-03:i1:c": {
            "label": "With what the tube actually delivered, measured",
            "explanation": "Exactly: the test compares what was requested against what the tube delivered."
          },
          "option:rtg-2026:m32:aula-03:i1:d": {
            "label": "With what the manufacturer printed in the manual",
            "explanation": "The manual gives specifications, but the test compares against direct measurement."
          }
        }
      },
      "interaction:rtg-2026:m32:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: The radiation field shifted away from the light field. Tap the strip where light shows the area, but radiation does not reach.",
        "help": "Compare strip by strip where the light falls and where radiation falls.",
        "feedback": {
          "correct": "Spot on: light marks that strip as inside the field, yet the beam never reaches it.",
          "incorrect": "Not that region: look for the strip that has light without the beam, not beam without light."
        },
        "prompt": "The radiation field shifted away from the light field. Tap the strip where light shows the area, but radiation does not reach.",
        "regions": {
          "region:rtg-2026:m32:aula-03:i2:1": "Yellowish strip on the left",
          "region:rtg-2026:m32:aula-03:i2:2": "Dark area at top right",
          "region:rtg-2026:m32:aula-03:i2:3": "Blue area in the center",
          "region:rtg-2026:m32:aula-03:i2:4": "Blue strip on the right",
          "region:rtg-2026:m32:aula-03:i2:5": "Dark area at bottom left"
        }
      },
      "interaction:rtg-2026:m32:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about what the diagram shows.",
        "help": "Compare the yellow outline against the blue rectangle in the diagram.",
        "feedback": {
          "correct": "You read the diagram clearly: separating light and radiation changes what gets exposed.",
          "incorrect": "Revisit the concept: the light field is what you intend, and the radiation field is what the beam hits."
        },
        "prompt": "Judge each statement about what the diagram shows.",
        "statements": {
          "statement:rtg-2026:m32:aula-03:i3:1": {
            "text": "The light field shows the area intended to be irradiated.",
            "explanation": "True: it is the team's visual guide for where the beam should fall."
          },
          "statement:rtg-2026:m32:aula-03:i3:2": {
            "text": "With a shifted radiation field, part of the ordered region can miss the beam.",
            "explanation": "True: where light appears without the beam, anatomy can be cut off the image."
          },
          "statement:rtg-2026:m32:aula-03:i3:3": {
            "text": "Misalignment only matters if the light field is smaller than the image receptor.",
            "explanation": "False: any shift separates light and radiation regardless of overall field size."
          },
          "statement:rtg-2026:m32:aula-03:i3:4": {
            "text": "In the diagram, the beam hits a strip that the light does not show.",
            "explanation": "True: on the right, radiation falls outside the yellow outline where nobody expected it."
          }
        }
      },
      "interaction:rtg-2026:m32:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: When misalignment shows up, sort each action: does it belong to the student or the responsible team?",
        "help": "Students observe and escalate; adjusting equipment and clearing rooms belong to designated staff.",
        "feedback": {
          "correct": "You kept describing, notifying, and logging with the student, and adjusting, investigating, and deciding with the team.",
          "incorrect": "Ask of each action: does it document what was seen, or does it alter equipment and decide room status?"
        },
        "prompt": "When misalignment shows up, sort each action: does it belong to the student or the responsible team?",
        "categories": {
          "group:rtg-2026:m32:aula-03:i4:a": "Student's role",
          "group:rtg-2026:m32:aula-03:i4:b": "Responsible team's role"
        },
        "items": {
          "item:rtg-2026:m32:aula-03:i4:5": "Investigate what caused the shift",
          "item:rtg-2026:m32:aula-03:i4:6": "Decide whether the room stays in service",
          "item:rtg-2026:m32:aula-03:i4:3": "Log the finding as the facility requires",
          "item:rtg-2026:m32:aula-03:i4:1": "Describe which side and strip fail to match",
          "item:rtg-2026:m32:aula-03:i4:2": "Notify your supervisor about what you saw",
          "item:rtg-2026:m32:aula-03:i4:4": "Adjust the collimator until the edges line up"
        }
      },
      "interaction:rtg-2026:m32:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: In another simulation room, Duda looks over an alignment test image with you. Help her interpret it and act.",
        "help": "Compare where the light fell with where the beam landed, and remember who adjusts equipment.",
        "feedback": {
          "correct": "Nice work: you identified the shift as light-to-beam misalignment and escalated to the supervisor without touching the equipment.",
          "incorrect": "Review the turns: an exposed rectangle shifted off the markers means misalignment, and students log and report without adjusting."
        },
        "prompt": "In another simulation room, Duda looks over an alignment test image with you. Help her interpret it and act.",
        "turns": {
          "turn:rtg-2026:m32:aula-03:i5:1": {
            "line": "The light corner markers are in one place, and the exposed rectangle landed off to the side of them. What does that mean?",
            "options": {
              "option:rtg-2026:m32:aula-03:i5:1a": {
                "label": "The beam landed off the lit area: the two do not match.",
                "reply": "So one side got irradiated outside the light, and the other side missed the beam."
              },
              "option:rtg-2026:m32:aula-03:i5:1b": {
                "label": "Nothing: the exposed rectangle usually comes out a bit larger than the light.",
                "reply": "Hmm, but it didn't get bigger. The whole rectangle shifted to one side."
              },
              "option:rtg-2026:m32:aula-03:i5:1c": {
                "label": "It is a detector fault, since a test image is supposed to look completely smooth.",
                "reply": "I don't see any line or spot, though, just the rectangle sitting off-center."
              }
            }
          },
          "turn:rtg-2026:m32:aula-03:i5:2": {
            "line": "What now? The next person on the schedule is coming into this room soon.",
            "options": {
              "option:rtg-2026:m32:aula-03:i5:2a": {
                "label": "Keep going with the schedule: a small shift like that will not affect the exam.",
                "reply": "Still, a whole strip got irradiated where nobody could see it in the light."
              },
              "option:rtg-2026:m32:aula-03:i5:2b": {
                "label": "Log what I saw and notify the supervisor before bringing anyone in.",
                "reply": "I will come with you and bring the test image so we can show it."
              },
              "option:rtg-2026:m32:aula-03:i5:2c": {
                "label": "Adjust the collimator quickly before the next person walks into the room.",
                "reply": "Wait, I have never touched that calibration. Do you know how to do it?"
              }
            }
          }
        }
      },
      "step:rtg-2026:m32:aula-03:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can spot light-to-radiation misalignment in the diagram: one strip is lit without radiation, and another is irradiated outside the light. You describe it, notify the team, and leave adjustments to them.",
        "dialogue": {
          "lines": [
            {
              "text": "The light promises an area. The test checks whether the beam keeps that promise."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m32:aula-04": {
      "step:rtg-2026:m32:aula-04:abertura": {
        "kind": "presentation",
        "title": "The Detector and the Monitor",
        "body": "Today you will be able to spot what breaks uniformity on a detector test image and check a monitor test pattern without calibrating it.",
        "dialogue": {
          "setting": "X-ray room, routine QC check",
          "lines": [
            {
              "text": "I am running the detector test: a uniform x-ray beam with no patient in front of it."
            },
            {
              "text": "No patient? Won't that just produce a blank image?"
            },
            {
              "text": "Blank, yes, and smooth. That is the point: anything that is not smooth comes from the equipment."
            }
          ]
        }
      },
      "step:rtg-2026:m32:aula-04:conceito": {
        "kind": "presentation",
        "title": "A smooth image and a legible pattern",
        "body": "A uniformity test exposes the detector to a uniform x-ray beam with no patient in the way; at most, a flat uniform plate is placed in the beam. The image should look smooth and even throughout. Any line, band, or spot is not anatomy, and nonuniformity can mimic or hide a clinical finding. Results are compared against the baseline. On a display monitor, a test pattern checks whether grayscale extremes stay distinct, black and white edges stay sharp without blur, and text stays legible under proper lighting. You observe and report; calibration belongs to whoever the facility designates.",
        "keyPoints": [
          "Uniformity: uniform beam, no patient, smooth image.",
          "Any mark left on a uniform image comes from the equipment.",
          "Monitor: inspect the pattern, report issues, never calibrate."
        ]
      },
      "interaction:rtg-2026:m32:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous lesson, the radiation field shifted away from the light field. Who adjusts the collimator?",
        "help": "Who adjusts equipment, and who observes and reports?",
        "feedback": {
          "correct": "Exactly: the student describes and notifies, and the responsible team handles the adjustment.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous lesson, the radiation field shifted away from the light field. Who adjusts the collimator?",
        "options": {
          "option:rtg-2026:m32:aula-04:i1:a": {
            "label": "The student, until the edges line up again",
            "explanation": "Adjusting the collimator is not a student task; students describe what they see."
          },
          "option:rtg-2026:m32:aula-04:i1:b": {
            "label": "The team responsible for the equipment",
            "explanation": "Exactly: the student describes and notifies, and the responsible team handles the adjustment."
          },
          "option:rtg-2026:m32:aula-04:i1:c": {
            "label": "The patient, by shifting their position",
            "explanation": "Repositioning the patient does not fix where the beam lands."
          },
          "option:rtg-2026:m32:aula-04:i1:d": {
            "label": "Nobody: cropping the image fixes it later",
            "explanation": "Cropping after the exposure does not change where the beam already landed."
          }
        }
      },
      "interaction:rtg-2026:m32:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: This chest diagram includes three equipment marks. On a uniformity test with no patient, anatomy is absent. Tap the region that belongs to the body, not the equipment.",
        "help": "Which feature appears only when a body is in the path of the beam?",
        "feedback": {
          "correct": "Spot on: that dark region is lung, which disappears without a patient; the other marks do not come from the body.",
          "incorrect": "That mark does not depend on a patient: look for the region that only exists when a body is in the beam."
        },
        "prompt": "This chest diagram includes three equipment marks. On a uniformity test with no patient, anatomy is absent. Tap the region that belongs to the body, not the equipment.",
        "regions": {
          "region:rtg-2026:m32:aula-04:i2:1": "Thin line at top right",
          "region:rtg-2026:m32:aula-04:i2:2": "Bright bands along the left edge",
          "region:rtg-2026:m32:aula-04:i2:3": "Dark area in the middle, on the right",
          "region:rtg-2026:m32:aula-04:i2:4": "Faint outline at bottom right"
        }
      },
      "interaction:rtg-2026:m32:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: Select everything that fits a detector uniformity test.",
        "help": "Think about what lets a detector fault stand out, and what falls outside a student's role.",
        "feedback": {
          "correct": "You picked the three pillars of the test and left out everything that ruins it or falls outside your role.",
          "incorrect": "Revisit the concept: use a uniform beam with no patient, expect a smooth image, compare with baseline, and never adjust equipment."
        },
        "prompt": "Select everything that fits a detector uniformity test.",
        "options": {
          "option:rtg-2026:m32:aula-04:i3:a": {
            "label": "Leave a key or other object on the detector during exposure",
            "explanation": "An object in the beam breaks smoothness on its own and spoils the test."
          },
          "option:rtg-2026:m32:aula-04:i3:b": {
            "label": "Expose the detector to a uniform beam with no patient",
            "explanation": "The test needs an even beam so the image stays smooth when the detector is healthy."
          },
          "option:rtg-2026:m32:aula-04:i3:c": {
            "label": "Expect a smooth image that looks even across the field",
            "explanation": "A uniform exposure should produce a very even image from edge to edge."
          },
          "option:rtg-2026:m32:aula-04:i3:d": {
            "label": "Delete the image if a band appears so it stays off the log",
            "explanation": "Deleting hides the fault: any band should be described, logged, and reported."
          },
          "option:rtg-2026:m32:aula-04:i3:e": {
            "label": "Compare the result against the baseline",
            "explanation": "Comparing against the baseline reveals whether the detector has changed over time."
          },
          "option:rtg-2026:m32:aula-04:i3:f": {
            "label": "Recalibrate the detector yourself when a spot shows up",
            "explanation": "Adjusting the detector is outside a student's role: describe the spot and notify the team."
          }
        }
      },
      "interaction:rtg-2026:m32:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Caio is running routine QC checks with you. Help him handle the reporting.",
        "help": "In both situations, the student's job is to describe and notify.",
        "feedback": {
          "correct": "Nice work: you described and reported in both cases without wiping, deleting, or calibrating.",
          "incorrect": "Review the turns: neither the band nor the blur should be handled solo; describe what you saw and notify."
        },
        "prompt": "Caio is running routine QC checks with you. Help him handle the reporting.",
        "turns": {
          "turn:rtg-2026:m32:aula-04:i4:1": {
            "line": "On the uniformity image, a brighter band runs down one side. I bet it's just dust. What should we do?",
            "options": {
              "option:rtg-2026:m32:aula-04:i4:1a": {
                "label": "Describe where the band is and notify the medical physicist.",
                "reply": "I will note the side and shape of the band and contact the medical physicist now."
              },
              "option:rtg-2026:m32:aula-04:i4:1b": {
                "label": "Wipe the detector down with a cloth and repeat the exposure immediately.",
                "reply": "Grabbing a cloth then, and we will see if the band vanishes on the next shot."
              },
              "option:rtg-2026:m32:aula-04:i4:1c": {
                "label": "Delete the image: with dust on the detector, this test does not even count.",
                "reply": "Deleting it then, and we will move on without logging a thing about it."
              }
            }
          },
          "turn:rtg-2026:m32:aula-04:i4:2": {
            "line": "On the monitor test pattern, the edges between black and white look blurry. Can I still review an image on it?",
            "options": {
              "option:rtg-2026:m32:aula-04:i4:2a": {
                "label": "Turn up the monitor brightness until the blur vanishes from the screen.",
                "reply": "I will adjust the brightness knob now and see if that clears it up."
              },
              "option:rtg-2026:m32:aula-04:i4:2b": {
                "label": "Keep reading as is and compensate by adjusting windowing at the station.",
                "reply": "Okay, I will keep using it and tweak window width and level as needed."
              },
              "option:rtg-2026:m32:aula-04:i4:2c": {
                "label": "Describe what I saw and notify whoever the facility designates.",
                "reply": "I will note the edge blur and call the person designated for monitor support."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m32:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: In another simulation room, judge each statement about the monitor test pattern.",
        "help": "What does the test pattern check, and who performs calibration?",
        "feedback": {
          "correct": "You kept the monitor check focused on observation and reporting, with no calibration.",
          "incorrect": "Revisit the concept: the pattern checks grayscale extremes, sharp edges, and legible text, while someone else calibrates."
        },
        "prompt": "In another simulation room, judge each statement about the monitor test pattern.",
        "statements": {
          "statement:rtg-2026:m32:aula-04:i5:1": {
            "text": "The pattern checks whether black and white edges separate cleanly without blur.",
            "explanation": "True: blurred transitions between black and white are a reportable pattern finding."
          },
          "statement:rtg-2026:m32:aula-04:i5:2": {
            "text": "The text in the test pattern should remain legible on the screen.",
            "explanation": "True: illegible text indicates the display is not rendering detail as required."
          },
          "statement:rtg-2026:m32:aula-04:i5:3": {
            "text": "If the test pattern fails, the student calibrates the monitor on the spot.",
            "explanation": "False: calibration belongs to whoever the facility designates; students observe and report."
          },
          "statement:rtg-2026:m32:aula-04:i5:4": {
            "text": "If the near-black square blends into the black background, the pattern failed.",
            "explanation": "True: the pattern checks whether grayscale extremes stay distinct, and that dark step vanished."
          }
        }
      },
      "step:rtg-2026:m32:aula-04:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You know that without an object in the beam, a detector test image should be smooth, and any mark left on it comes from the equipment. On a monitor, you inspect the test pattern, report what fails, and leave calibration to designated staff.",
        "dialogue": {
          "lines": [
            {
              "text": "A smooth image and a legible pattern. Anything outside that, you describe and escalate."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m32:aula-05": {
      "step:rtg-2026:m32:aula-05:abertura": {
        "kind": "presentation",
        "title": "Diagnostic Reference Levels",
        "body": "Today you will be able to explain what a diagnostic reference level (DRL) is and what it is not.",
        "dialogue": {
          "setting": "Department meeting room, with the medical physicist",
          "lines": [
            {
              "text": "The department compared each room's typical value for the same exam. Take a look at the chart."
            },
            {
              "text": "So the tallest bar is the room doing it wrong? And what about a patient who went over the line?"
            },
            {
              "text": "Hold on, Duda. Let's look at what this chart answers, and what it does not answer."
            }
          ]
        }
      },
      "step:rtg-2026:m32:aula-05:conceito": {
        "kind": "presentation",
        "title": "A benchmark for comparing rooms",
        "body": "A diagnostic reference level (DRL) helps optimize radiation protection in medical imaging. You compare a room's or facility's typical value, its median, for a standard exam against the DRL, never a single patient's dose. A DRL is not a dose limit and does not divide good practice from bad practice. In a radiography survey, each facility's typical value was its median dose-area product (DAP). In the chart, each bar represents a room and its height shows the typical value. The dashed line places three-quarters of the rooms below it, and values above it trigger an investigation into the causes.",
        "keyPoints": [
          "Compares a room's typical value, never a single patient's dose.",
          "It is not a dose limit.",
          "Above the line: investigate the causes without placing blame."
        ]
      },
      "interaction:rtg-2026:m32:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Revisit M21.04. Which equipment indicator multiplies beam radiation by the irradiated field area?",
        "help": "Which equipment dose indicator includes field area in its calculation?",
        "feedback": {
          "correct": "Exactly: dose-area product (DAP) combines beam radiation with irradiated field area.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Revisit M21.04. Which equipment indicator multiplies beam radiation by the irradiated field area?",
        "options": {
          "option:rtg-2026:m32:aula-05:i1:a": {
            "label": "The control dosimeter",
            "explanation": "A control dosimeter tracks background radiation, not the x-ray field."
          },
          "option:rtg-2026:m32:aula-05:i1:b": {
            "label": "The half-value layer",
            "explanation": "Half-value layer reflects beam filtration, not field area."
          },
          "option:rtg-2026:m32:aula-05:i1:c": {
            "label": "The pixel value",
            "explanation": "Pixel values belong to the digital image, not the beam."
          },
          "option:rtg-2026:m32:aula-05:i1:d": {
            "label": "The dose-area product",
            "explanation": "Exactly: dose-area product (DAP) combines beam radiation with irradiated field area."
          }
        }
      },
      "interaction:rtg-2026:m32:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label the chart: each bar is one room's typical value. Tap a chip and then the matching point.",
        "help": "Start with the dashed line and the color of the bars rising past it.",
        "feedback": {
          "correct": "Spot on: the line is the reference level, and the bars are rooms, not individual patients or a dose limit.",
          "incorrect": "At least one label is misplaced: the line is a comparison benchmark, and each bar represents one room."
        },
        "prompt": "Label the chart: each bar is one room's typical value. Tap a chip and then the matching point.",
        "points": {
          "point:rtg-2026:m32:aula-05:i2:1": "the dashed line running horizontally across the chart",
          "point:rtg-2026:m32:aula-05:i2:2": "the three yellow bars on the right side",
          "point:rtg-2026:m32:aula-05:i2:3": "the middle blue bars under the dashed line",
          "point:rtg-2026:m32:aula-05:i2:4": "the first bar on the left, the shortest one"
        },
        "labels": {
          "label:rtg-2026:m32:aula-05:i2:5": "Dose limit",
          "label:rtg-2026:m32:aula-05:i2:4": "Lowest typical value",
          "label:rtg-2026:m32:aula-05:i2:1": "Reference level",
          "label:rtg-2026:m32:aula-05:i2:2": "Rooms above level",
          "label:rtg-2026:m32:aula-05:i2:3": "Rooms below level",
          "label:rtg-2026:m32:aula-05:i2:6": "Single patient dose"
        }
      },
      "interaction:rtg-2026:m32:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about a diagnostic reference level (DRL).",
        "help": "What gets compared against the line: one patient or a room?",
        "feedback": {
          "correct": "You kept the DRL clear as a room-level benchmark, not a limit or an individual patient judgment.",
          "incorrect": "Revisit the concept: a DRL compares typical room values, is not a dose limit, and does not apply to one patient."
        },
        "prompt": "Judge each statement about a diagnostic reference level (DRL).",
        "statements": {
          "statement:rtg-2026:m32:aula-05:i3:1": {
            "text": "A DRL is a strict dose limit that no room is ever allowed to exceed.",
            "explanation": "False: it is not a dose limit; it is a benchmark for investigation and optimization."
          },
          "statement:rtg-2026:m32:aula-05:i3:2": {
            "text": "The value compared is a room's typical value for a standard exam.",
            "explanation": "True: you compare the median of a room or facility, not an individual patient's value."
          },
          "statement:rtg-2026:m32:aula-05:i3:3": {
            "text": "A DRL is used to judge whether one individual patient's dose was appropriate.",
            "explanation": "False: a DRL does not apply to an individual patient."
          },
          "statement:rtg-2026:m32:aula-05:i3:4": {
            "text": "A room sitting above the line is a signal to investigate the causes.",
            "explanation": "True: above the line, the team investigates what explains the value without assuming fault."
          }
        }
      },
      "interaction:rtg-2026:m32:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Rapid round: Mark true or false for each statement about diagnostic reference levels.",
        "help": "Read each statement closely: is it talking about rooms or one patient?",
        "feedback": {
          "correct": "Nice pace: you separated what a DRL is from what it is not throughout the round.",
          "incorrect": "Review the statements: a DRL compares rooms, is not a dose limit, and does not apply to a single patient."
        },
        "prompt": "Mark true or false for each statement about diagnostic reference levels.",
        "statements": {
          "statement:rtg-2026:m32:aula-05:i4:1": {
            "text": "A DRL helps optimize radiation protection in medical exposure.",
            "explanation": "It is a tool that supports optimization, not an end in itself."
          },
          "statement:rtg-2026:m32:aula-05:i4:2": {
            "text": "Every individual patient must stay below the diagnostic reference level.",
            "explanation": "A DRL does not apply to individual patients; it compares typical room values."
          },
          "statement:rtg-2026:m32:aula-05:i4:3": {
            "text": "In this chart, the line places three-quarters of the rooms below it.",
            "explanation": "Nine of the twelve bars fall below the line: three-quarters of the group."
          },
          "statement:rtg-2026:m32:aula-05:i4:4": {
            "text": "Staying below the line proves a facility delivers good imaging quality.",
            "explanation": "A DRL does not separate good from bad practice; below the line is not proof of quality."
          },
          "statement:rtg-2026:m32:aula-05:i4:5": {
            "text": "The line is used to decide whether a patient needs a repeat exam.",
            "explanation": "The line is a department benchmark and never decides an individual exam."
          },
          "statement:rtg-2026:m32:aula-05:i4:6": {
            "text": "Above the line, the facility investigates what causes the difference.",
            "explanation": "A DRL works as an investigation level: exceeding it prompts a look into causes."
          },
          "statement:rtg-2026:m32:aula-05:i4:7": {
            "text": "Each room's value is the median of many exams, not a single exposure.",
            "explanation": "Using the median of many exams resists distortion from a few very high or very low readings."
          }
        }
      },
      "interaction:rtg-2026:m32:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda saw the department chart and came back full of questions. Help guide the conversation.",
        "help": "Think about what a DRL compares and what it cannot tell you.",
        "feedback": {
          "correct": "Nice work: values above the line trigger investigation, and a DRL never answers for an individual patient.",
          "incorrect": "Review the turns: a DRL is not a limit, does not prove error, and does not apply to a single patient."
        },
        "prompt": "Duda saw the department chart and came back full of questions. Help guide the conversation.",
        "turns": {
          "turn:rtg-2026:m32:aula-05:i5:1": {
            "line": "My room ended up above the line for this exam. Does that mean I'm doing something wrong?",
            "options": {
              "option:rtg-2026:m32:aula-05:i5:1a": {
                "label": "Not necessarily: above the line, the team investigates the causes.",
                "reply": "Oh, so the goal is to find out what explains the value, not point fingers."
              },
              "option:rtg-2026:m32:aula-05:i5:1b": {
                "label": "Yes: above the line means the room broke a limit and has to shut down.",
                "reply": "Whoa, so should I tell everyone the room is banned from running exams?"
              },
              "option:rtg-2026:m32:aula-05:i5:1c": {
                "label": "No: the line only applies to larger patients, not to your imaging room.",
                "reply": "Hmm, so the line is just about the body size of the people we image?"
              }
            }
          },
          "turn:rtg-2026:m32:aula-05:i5:2": {
            "line": "A family member asked whether today's patient went over the reference level. What do I tell her?",
            "options": {
              "option:rtg-2026:m32:aula-05:i5:2a": {
                "label": "That it went over, since the entire room sits above the line for this exam.",
                "reply": "I will tell her that today's patient exceeded the level, then."
              },
              "option:rtg-2026:m32:aula-05:i5:2b": {
                "label": "That the level does not apply to one patient, and the team can answer her.",
                "reply": "Got it: the level is for the department, and I will pass her question to the team."
              },
              "option:rtg-2026:m32:aula-05:i5:2c": {
                "label": "That it stayed under, since today's patient is standard size and that is enough.",
                "reply": "So I can reassure her based on the patient's body size alone?"
              }
            }
          }
        }
      },
      "step:rtg-2026:m32:aula-05:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can explain that a diagnostic reference level helps optimize protection by comparing one room's typical value with others, and that it is neither a dose limit nor a rule for an individual patient. Above the line, the team investigates.",
        "dialogue": {
          "lines": [
            {
              "text": "The line compares rooms. It says nothing about today's individual patient."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m32:aula-06": {
      "step:rtg-2026:m32:aula-06:abertura": {
        "kind": "presentation",
        "title": "When a Test Fails",
        "body": "Today you will be able to log an out-of-range test, notify the team, and follow facility rules without touching equipment adjustments.",
        "dialogue": {
          "setting": "X-ray room, start of shift",
          "lines": [
            {
              "text": "Today's constancy test came back outside the range on the log sheet. The first patient on the schedule is already here."
            },
            {
              "text": "Should I just repeat the test until it passes so we stay on schedule?"
            },
            {
              "text": "Think about what each person here is allowed to decide, and what only you can report."
            }
          ]
        }
      },
      "step:rtg-2026:m32:aula-06:conceito": {
        "kind": "presentation",
        "title": "Log, notify, follow the policy",
        "body": "When a test falls outside specifications, document what you observed in the facility's required log: which test was run, the measured value, the baseline value, and the date. Next, notify your supervisor or the person responsible for the unit. The facility defines whether and when a unit is taken out of service and who makes that call; students never clear a room or adjust equipment. The responsible team investigates the cause, and service fixes it. After repair, the test is repeated and logged. Whenever anything seems uncertain, pause and ask for support.",
        "keyPoints": [
          "Log what you saw and notify; repairs belong to the team.",
          "The facility sets the rule on taking a unit out of service.",
          "Repeating the test after repair closes the loop."
        ]
      },
      "interaction:rtg-2026:m32:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Revisit the beam-testing lesson. The control panel requested one value, but the meter showed another. What does that suggest?",
        "help": "What two things does the test compare: the panel and what else?",
        "feedback": {
          "correct": "Exactly: the test compares request vs. delivery, and any mismatch goes to the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Revisit the beam-testing lesson. The control panel requested one value, but the meter showed another. What does that suggest?",
        "options": {
          "option:rtg-2026:m32:aula-06:i1:a": {
            "label": "The meter is always slightly off, so only the panel counts",
            "explanation": "The panel shows the request, while the measurement shows what left the tube."
          },
          "option:rtg-2026:m32:aula-06:i1:b": {
            "label": "The tube delivered something different, and the team should know",
            "explanation": "Exactly: the test compares request vs. delivery, and any mismatch goes to the team."
          },
          "option:rtg-2026:m32:aula-06:i1:c": {
            "label": "The next patient will receive the average of those two values",
            "explanation": "There is no averaging of request and output: what matters is what the tube actually delivers."
          },
          "option:rtg-2026:m32:aula-06:i1:d": {
            "label": "Nothing: mismatched values are routine and do not need logging",
            "explanation": "A gap between request and delivery is exactly what the test is meant to catch and log."
          }
        }
      },
      "interaction:rtg-2026:m32:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: Service used the wrench today to repair the unit. Tap the test marker that confirms whether the repair fixed the issue.",
        "help": "Find the marker that sits right after the repair on the timeline.",
        "feedback": {
          "correct": "Spot on: the marker right after the wrench is the test that verifies the issue is resolved.",
          "incorrect": "That is not the post-repair check: look for the marker immediately after the wrench."
        },
        "prompt": "Service used the wrench today to repair the unit. Tap the test marker that confirms whether the repair fixed the issue.",
        "regions": {
          "region:rtg-2026:m32:aula-06:i2:1": "Large yellow circle",
          "region:rtg-2026:m32:aula-06:i2:2": "Small blue circles",
          "region:rtg-2026:m32:aula-06:i2:3": "Wrench",
          "region:rtg-2026:m32:aula-06:i2:4": "Medium cyan circle"
        }
      },
      "interaction:rtg-2026:m32:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: Select everything that belongs in the log of an out-of-range test.",
        "help": "What does the team need in a log to understand the deviation without inventing facts?",
        "feedback": {
          "correct": "You logged what was measured, seen, and reported, while leaving out guesswork and altered numbers.",
          "incorrect": "Revisit the concept: log what was actually measured and observed, never tweaked numbers or guessed causes."
        },
        "prompt": "Select everything that belongs in the log of an out-of-range test.",
        "options": {
          "option:rtg-2026:m32:aula-06:i3:a": {
            "label": "An adjusted value tweaked to fit inside the range",
            "explanation": "Logging a value that was never measured falsifies the record and erases the drift."
          },
          "option:rtg-2026:m32:aula-06:i3:b": {
            "label": "Which test was performed and when",
            "explanation": "Without the test name and date, the team cannot place the deviation in time."
          },
          "option:rtg-2026:m32:aula-06:i3:c": {
            "label": "The measured value and the baseline value",
            "explanation": "Seeing both numbers side by side shows the team how large the deviation is."
          },
          "option:rtg-2026:m32:aula-06:i3:d": {
            "label": "Your best guess at the cause, written down as fact",
            "explanation": "The team investigates the cause; recording a guess as fact creates confusion."
          },
          "option:rtg-2026:m32:aula-06:i3:e": {
            "label": "What you observed and whom you notified",
            "explanation": "Logging who was notified confirms the finding reached the decision-makers."
          },
          "option:rtg-2026:m32:aula-06:i3:f": {
            "label": "The repeat test after repair, once completed",
            "explanation": "The post-repair test closes the loop and confirms the issue was resolved."
          }
        }
      },
      "interaction:rtg-2026:m32:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: You and Caio have an out-of-range test and a patient waiting. Help him handle the steps.",
        "help": "At all three steps, deciding on room status is not the student's call.",
        "feedback": {
          "correct": "Nice work: find the designated backup, log the actual readings, and wait for confirmation testing and facility clearance.",
          "incorrect": "Review the turns: students do not repeat until it passes, alter logs, or clear rooms for use."
        },
        "prompt": "You and Caio have an out-of-range test and a patient waiting. Help him handle the steps.",
        "turns": {
          "turn:rtg-2026:m32:aula-06:i4:1": {
            "line": "The supervisor stepped out and is not answering her phone. The first patient is already here. Can I bring them in?",
            "options": {
              "option:rtg-2026:m32:aula-06:i4:1a": {
                "label": "Call them in: with the supervisor gone, the two of us make the call.",
                "reply": "Okay then, I'll call them in and we'll keep the schedule moving."
              },
              "option:rtg-2026:m32:aula-06:i4:1b": {
                "label": "First, find out who covers the room while she is away.",
                "reply": "Makes sense: there must be someone designated. I'll check the shift roster."
              },
              "option:rtg-2026:m32:aula-06:i4:1c": {
                "label": "Repeat the test until the reading falls back in range, then call them.",
                "reply": "So I can keep retesting until a better number shows up?"
              }
            }
          },
          "turn:rtg-2026:m32:aula-06:i4:2": {
            "line": "The supervisor requested a service call. What should I write in the log?",
            "options": {
              "option:rtg-2026:m32:aula-06:i4:2a": {
                "label": "Only the expected reading, so the QC spreadsheet stays clean and tidy.",
                "reply": "I will write down the expected reading then and leave the actual one out."
              },
              "option:rtg-2026:m32:aula-06:i4:2b": {
                "label": "Just note that the test passed on the second try, and leave out the rest.",
                "reply": "I will log that it passed on the repeat then and close the sheet."
              },
              "option:rtg-2026:m32:aula-06:i4:2c": {
                "label": "The test, reading, baseline, date, and who was notified.",
                "reply": "I will write all of that down now and leave room for the post-repair test."
              }
            }
          },
          "turn:rtg-2026:m32:aula-06:i4:3": {
            "line": "Service finished the repair. Can the unit start taking patients now?",
            "options": {
              "option:rtg-2026:m32:aula-06:i4:3a": {
                "label": "Yes, as long as the equipment looks normal to the naked eye, like before.",
                "reply": "I will bring in the first patient then, since everything looks normal."
              },
              "option:rtg-2026:m32:aula-06:i4:3b": {
                "label": "Only after the confirmation test and the facility's clearance.",
                "reply": "Agreed: I will wait for the test and clearance from whoever the facility designates."
              },
              "option:rtg-2026:m32:aula-06:i4:3c": {
                "label": "Yes, because the service team already came by and finished their work.",
                "reply": "I will open the room back up then, since service has already been here."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m32:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: In another department of the simulation, judge each statement about a failed test.",
        "help": "What can the student do, and what can only the designated team decide?",
        "feedback": {
          "correct": "You kept student, facility, and team roles distinct in a new setting.",
          "incorrect": "Revisit the concept: students log and notify, while designated staff make decisions about the room."
        },
        "prompt": "In another department of the simulation, judge each statement about a failed test.",
        "statements": {
          "statement:rtg-2026:m32:aula-06:i5:1": {
            "text": "If the reading looks close to the spec, the student may clear the room.",
            "explanation": "False: clearing a room belongs to whoever the facility designates, no matter how close the number looks."
          },
          "statement:rtg-2026:m32:aula-06:i5:2": {
            "text": "After repair, the test is repeated and the result goes into the log.",
            "explanation": "True: repeating the test confirms the issue is fixed and stays in the record."
          },
          "statement:rtg-2026:m32:aula-06:i5:3": {
            "text": "Whoever the facility designates decides whether a unit comes out of service.",
            "explanation": "True: the facility sets the policy and names the decision-maker; students notify."
          },
          "statement:rtg-2026:m32:aula-06:i5:4": {
            "text": "A classmate may delete an out-of-range reading because it was just an off day.",
            "explanation": "False: the reading stays in the log, and the team analyzes it rather than the person who measured it."
          }
        }
      },
      "step:rtg-2026:m32:aula-06:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can document an out-of-range test with what was measured, seen, and reported, and follow facility policy. Clearing the room and adjusting equipment belong to designated staff, and repeating the test closes the loop.",
        "dialogue": {
          "lines": [
            {
              "text": "Log, notify, and wait for the decision: that is how testing does its job of protecting patients."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m32:aula-01:c1": {
      "prompt": "A facility wants to know whether an x-ray unit's performance has changed since it was accepted. Which test answers that question?",
      "options": {
        "option:rtg-2026:m32:aula-01:c1:a": "An acceptance test, repeated on every shift",
        "option:rtg-2026:m32:aula-01:c1:b": "A constancy test, compared against the baseline",
        "option:rtg-2026:m32:aula-01:c1:c": "A post-maintenance test, run every month",
        "option:rtg-2026:m32:aula-01:c1:d": "None: without complaints, performance is assumed unchanged"
      },
      "feedback": {
        "correct": "Exactly: constancy repeats measurements and compares them against the initial baseline.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m32:aula-01:c2": {
      "prompt": "Service just recalibrated the detector in a simulation room. What question does the test run now answer?",
      "options": {
        "option:rtg-2026:m32:aula-01:c2:a": "Is the unit brand new and safe for first clinical use?",
        "option:rtg-2026:m32:aula-01:c2:b": "Does the baseline value need to be swapped for a new one?",
        "option:rtg-2026:m32:aula-01:c2:c": "Is the quality control spreadsheet completely filled out?",
        "option:rtg-2026:m32:aula-01:c2:d": "Was the issue that triggered the service call resolved?"
      },
      "feedback": {
        "correct": "Exactly: post-maintenance testing confirms whether the problem has been fixed.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m32:aula-02:c1": {
      "prompt": "Which test checks whether the actual exposure duration matches the time selected on the console?",
      "options": {
        "option:rtg-2026:m32:aula-02:c1:a": "The time test",
        "option:rtg-2026:m32:aula-02:c1:b": "The voltage test",
        "option:rtg-2026:m32:aula-02:c1:c": "The output test",
        "option:rtg-2026:m32:aula-02:c1:d": "The filtration test"
      },
      "feedback": {
        "correct": "Exactly: the time test compares measured exposure time with the set time.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m32:aula-02:c2": {
      "prompt": "A classmate says that if the control panel displays the right number, filtration testing is unnecessary. How do you respond?",
      "options": {
        "option:rtg-2026:m32:aula-02:c2:a": "They are right: the panel already summarizes everything about the beam",
        "option:rtg-2026:m32:aula-02:c2:b": "Filtration only affects image look and does not matter to the patient",
        "option:rtg-2026:m32:aula-02:c2:c": "The panel does not show filtration; only direct measurement checks it",
        "option:rtg-2026:m32:aula-02:c2:d": "Filtration testing only matters when an x-ray unit is brand new"
      },
      "feedback": {
        "correct": "Exactly: filtration is not read off the panel, and insufficient filtration increases patient exposure.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m32:aula-03:c1": {
      "prompt": "In an alignment test, what does the light field represent?",
      "options": {
        "option:rtg-2026:m32:aula-03:c1:a": "The area the x-ray beam actually hit",
        "option:rtg-2026:m32:aula-03:c1:b": "The area of the detector that stores the image",
        "option:rtg-2026:m32:aula-03:c1:c": "The area intended to be irradiated",
        "option:rtg-2026:m32:aula-03:c1:d": "The dose that the patient receives"
      },
      "feedback": {
        "correct": "Exactly: it is the team's guide for where the beam should land.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m32:aula-03:c2": {
      "prompt": "In the diagram, the radiation field is shifted relative to the light field. Which consequence matches what is shown?",
      "options": {
        "option:rtg-2026:m32:aula-03:c2:a": "Part of the ordered area can miss the beam, and part falls outside the light",
        "option:rtg-2026:m32:aula-03:c2:b": "The image always looks better, because the wider field captures more anatomy",
        "option:rtg-2026:m32:aula-03:c2:c": "Nothing changes, because both fields still have the exact same dimensions",
        "option:rtg-2026:m32:aula-03:c2:d": "Scatter radiation stops occurring in the imaging room during the exposure"
      },
      "feedback": {
        "correct": "Exactly: the shift leaves one strip only lit and another strip irradiated outside the light.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m32:aula-04:c1": {
      "prompt": "What should a detector uniformity test image look like?",
      "options": {
        "option:rtg-2026:m32:aula-04:c1:a": "The lungs and ribs of a standard adult patient",
        "option:rtg-2026:m32:aula-04:c1:b": "A bright band repeating down every column of pixels",
        "option:rtg-2026:m32:aula-04:c1:c": "A smooth gradient fading from the center to the edges",
        "option:rtg-2026:m32:aula-04:c1:d": "A smooth image that looks even across the whole area"
      },
      "feedback": {
        "correct": "Exactly: with no object in the path, the image should look even everywhere.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m32:aula-04:c2": {
      "prompt": "Why does a bright band on a uniformity image deserve attention even when no patient was imaged?",
      "options": {
        "option:rtg-2026:m32:aula-04:c2:a": "Because the test only passes if the final image looks pleasing",
        "option:rtg-2026:m32:aula-04:c2:b": "Because it could mimic or hide a real clinical finding",
        "option:rtg-2026:m32:aula-04:c2:c": "Because the band raises radiation dose for the next patient",
        "option:rtg-2026:m32:aula-04:c2:d": "Because without a patient, no mark actually matters in practice"
      },
      "feedback": {
        "correct": "Exactly: that same mark overlaid on a patient image could interfere with interpretation.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m32:aula-05:c1": {
      "prompt": "What value is compared against a diagnostic reference level (DRL)?",
      "options": {
        "option:rtg-2026:m32:aula-05:c1:a": "A room's typical value for a standard exam",
        "option:rtg-2026:m32:aula-05:c1:b": "The highest dose ever measured on a patient at the facility",
        "option:rtg-2026:m32:aula-05:c1:c": "The dose of every individual patient imaged in the room",
        "option:rtg-2026:m32:aula-05:c1:d": "The occupational dose limit for facility staff"
      },
      "feedback": {
        "correct": "Exactly: you compare the median of a room or facility, never a single patient's dose.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m32:aula-05:c2": {
      "prompt": "A classmate calls the DRL the patient's dose limit. How do you respond?",
      "options": {
        "option:rtg-2026:m32:aula-05:c2:a": "It is a limit, though only for pediatric and young patients",
        "option:rtg-2026:m32:aula-05:c2:b": "It is a limit, and any room above it must shut down immediately",
        "option:rtg-2026:m32:aula-05:c2:c": "It means nothing: it only decorates the annual report",
        "option:rtg-2026:m32:aula-05:c2:d": "It is not a limit: it is an investigation level across rooms"
      },
      "feedback": {
        "correct": "Exactly: a DRL supports optimization and does not set a patient dose limit.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m32:aula-06:c1": {
      "prompt": "After an equipment repair in the simulation, what closes the failure loop in the QC log?",
      "options": {
        "option:rtg-2026:m32:aula-06:c1:a": "A hallway chat with the service engineer",
        "option:rtg-2026:m32:aula-06:c1:b": "The repeated test, with its result logged",
        "option:rtg-2026:m32:aula-06:c1:c": "The student's own judgment that it looks fine",
        "option:rtg-2026:m32:aula-06:c1:d": "Swapping the baseline value for the new reading"
      },
      "feedback": {
        "correct": "Exactly: the post-repair test confirms the issue is fixed and stays on the record.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m32:aula-06:c2": {
      "prompt": "Who decides whether a unit with an out-of-range test is taken out of service?",
      "options": {
        "option:rtg-2026:m32:aula-06:c2:a": "The student who ran the test",
        "option:rtg-2026:m32:aula-06:c2:b": "The patient waiting for the exam",
        "option:rtg-2026:m32:aula-06:c2:c": "Whoever the facility designates, per policy",
        "option:rtg-2026:m32:aula-06:c2:d": "Whoever has the fullest schedule that shift"
      },
      "feedback": {
        "correct": "Exactly: both the policy and the decision belong to the facility, and students report.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m32:aula-01": {
      "hook": "Complete the thought: baseline values are established before...",
      "guided": {
        "prompt": "Where do the baseline values used by later tests come from?",
        "options": {
          "option:rtg-2026:m32:aula-01:rg:a": "The start, before the first clinical use",
          "option:rtg-2026:m32:aula-01:rg:b": "Constancy testing, from the most recent week",
          "option:rtg-2026:m32:aula-01:rg:c": "Maintenance, right after service leaves",
          "option:rtg-2026:m32:aula-01:rg:d": "Whichever entry happens to be oldest on the log"
        },
        "feedback": {
          "correct": "Right: before the first patient, initial readings are set as the benchmark for later checks.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In the simulation's mammography room, the team repeats the same measurements every month and compares them with day-one values. Which test is this?",
        "options": {
          "option:rtg-2026:m32:aula-01:rt:a": "Acceptance",
          "option:rtg-2026:m32:aula-01:rt:b": "Post-maintenance test",
          "option:rtg-2026:m32:aula-01:rt:c": "Constancy",
          "option:rtg-2026:m32:aula-01:rt:d": "Corrective action"
        },
        "feedback": {
          "correct": "Exactly: repeating the same measurements and comparing them against baseline is constancy testing.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m32:aula-02": {
      "hook": "Complete the thought: the panel shows what was requested, and the meter shows...",
      "guided": {
        "prompt": "In this diagram, what does the meter on the table show?",
        "options": {
          "option:rtg-2026:m32:aula-02:rg:a": "What the panel requested",
          "option:rtg-2026:m32:aula-02:rg:b": "What the tube delivered",
          "option:rtg-2026:m32:aula-02:rg:c": "What the patient received",
          "option:rtg-2026:m32:aula-02:rg:d": "What the collimator selected"
        },
        "feedback": {
          "correct": "Exactly: the meter measures the x-ray beam that actually reaches it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In another simulation room, the medical physicist measures the beam's half-value layer (HVL). Which question does this test help answer?",
        "options": {
          "option:rtg-2026:m32:aula-02:rt:a": "Whether the console displays the true exposure time",
          "option:rtg-2026:m32:aula-02:rt:b": "Whether the detector has a defective pixel line",
          "option:rtg-2026:m32:aula-02:rt:c": "Whether the patient is positioned properly",
          "option:rtg-2026:m32:aula-02:rt:d": "Whether the beam has enough filtration"
        },
        "feedback": {
          "correct": "Exactly: the half-value layer shows whether beam filtration is sufficient.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m32:aula-03": {
      "hook": "Complete the thought: the light field shows the area you intend to...",
      "guided": {
        "prompt": "Which field shows where the x-ray beam actually hits?",
        "options": {
          "option:rtg-2026:m32:aula-03:rg:a": "The light field",
          "option:rtg-2026:m32:aula-03:rg:b": "The radiation field",
          "option:rtg-2026:m32:aula-03:rg:c": "The corner marker",
          "option:rtg-2026:m32:aula-03:rg:d": "The image receptor"
        },
        "feedback": {
          "correct": "Exactly: it is the area the x-ray beam actually hits.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In another simulation room, an imaging professional notices the beam seems to land farther to one side than the light. What should be done?",
        "options": {
          "option:rtg-2026:m32:aula-03:rt:a": "Turn the collimator until the light lines up",
          "option:rtg-2026:m32:aula-03:rt:b": "Open the field wider just to play it safe",
          "option:rtg-2026:m32:aula-03:rt:c": "Keep imaging patients, since the light looks fine",
          "option:rtg-2026:m32:aula-03:rt:d": "Describe what was seen and notify the responsible team"
        },
        "feedback": {
          "correct": "Exactly: observing and reporting belong to the student, and adjustment belongs to the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m32:aula-04": {
      "hook": "Complete the thought: in a uniformity test, the detector is exposed with no...",
      "guided": {
        "prompt": "What is allowed in the beam path during a uniformity test?",
        "options": {
          "option:rtg-2026:m32:aula-04:rg:a": "At most a flat plate that is uniform throughout",
          "option:rtg-2026:m32:aula-04:rg:b": "A simulated patient placed in standard position",
          "option:rtg-2026:m32:aula-04:rg:c": "A small metal object placed there for comparison",
          "option:rtg-2026:m32:aula-04:rg:d": "A lead glove resting over the center of the panel"
        },
        "feedback": {
          "correct": "Exactly: with a uniform beam, a healthy detector produces a smooth image.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Medical physics compares today's uniformity image against the baseline image. What is the purpose of that comparison?",
        "options": {
          "option:rtg-2026:m32:aula-04:rt:a": "To pick technical factors for the next patient",
          "option:rtg-2026:m32:aula-04:rt:b": "To skip the next scheduled constancy test",
          "option:rtg-2026:m32:aula-04:rt:c": "To see whether the detector changed from baseline",
          "option:rtg-2026:m32:aula-04:rt:d": "To decide which detector looks the cleanest"
        },
        "feedback": {
          "correct": "Exactly: comparing against baseline reveals drift or new faults over time.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m32:aula-05": {
      "hook": "Complete the thought: a diagnostic reference level is not a dose...",
      "guided": {
        "prompt": "What is a diagnostic reference level NOT?",
        "options": {
          "option:rtg-2026:m32:aula-05:rg:a": "An optimization tool",
          "option:rtg-2026:m32:aula-05:rg:b": "A dose limit",
          "option:rtg-2026:m32:aula-05:rg:c": "A benchmark for comparing rooms",
          "option:rtg-2026:m32:aula-05:rg:d": "An investigation level"
        },
        "feedback": {
          "correct": "Exactly: it helps teams investigate and optimize rather than setting a dose limit.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In the simulation's CT room, the room's typical value sits above the facility's DRL line. What is the appropriate takeaway?",
        "options": {
          "option:rtg-2026:m32:aula-05:rt:a": "The room broke a dose limit and must stop operating",
          "option:rtg-2026:m32:aula-05:rt:b": "Every patient scanned in that room received an improper dose",
          "option:rtg-2026:m32:aula-05:rt:c": "It signals the team to investigate causes, without proving error",
          "option:rtg-2026:m32:aula-05:rt:d": "The student should adjust the scanner to bring the line down"
        },
        "feedback": {
          "correct": "Exactly: being above the line prompts investigation rather than automatically proving error.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m32:aula-06": {
      "hook": "Complete the thought: the reading that goes into the log is the value that was...",
      "guided": {
        "prompt": "Today's test produced an out-of-range reading. Which value do you enter in the log?",
        "options": {
          "option:rtg-2026:m32:aula-06:rg:a": "The expected one, so the log sheet balances",
          "option:rtg-2026:m32:aula-06:rg:b": "The average of the measured and expected values",
          "option:rtg-2026:m32:aula-06:rg:c": "The measured value, beside the baseline",
          "option:rtg-2026:m32:aula-06:rg:d": "None, until the service team arrives"
        },
        "feedback": {
          "correct": "Exactly: logging the measured value next to the baseline shows the deviation clearly.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A classmate suggests erasing an out-of-range reading from the spreadsheet because it was just an off day. How do you respond?",
        "options": {
          "option:rtg-2026:m32:aula-06:rt:a": "Fine by me, as long as you tell me first",
          "option:rtg-2026:m32:aula-06:rt:b": "Erase it, but jot down the cause you think fits best",
          "option:rtg-2026:m32:aula-06:rt:c": "Leave it alone until month-end and decide later",
          "option:rtg-2026:m32:aula-06:rt:d": "The value stays in the log, and the team reviews it"
        },
        "feedback": {
          "correct": "Exactly: the log captures what was measured, and the team evaluates it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
