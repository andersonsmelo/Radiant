// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M29_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m29",
  "unitId": "unit:rtg-2026:m29",
  "contentVersion": "rtg-2026-m29-v1",
  "locale": "en-US",
  "materialSha256": "a4be023c33e45b4952a0f1bc771c3a2b95d8206af035b5700188fbb847978303",
  "presentation": {
    "title": "MRI Sequences, Contrast, and Basic Artifacts",
    "description": "Deepen what changes on an MRI image: T1 and T2 curves, TR and TE intervals, brightness of each weighting, fat suppression, and three common artifacts with the team.",
    "unitTitle": "MRI Sequences, Contrast, and Basic Artifacts",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit MRI Sequences, Contrast, and Basic Artifacts."
    }
  },
  "activities": {
    "activity:rtg-2026:m29:aula-01": {
      "step:rtg-2026:m29:aula-01:abertura": {
        "kind": "presentation",
        "title": "Two Curves, Two Tissues",
        "body": "Today you will learn to distinguish T1 recovery and T2 decay of two tissues on a graph.",
        "dialogue": {
          "setting": "MRI department study room",
          "lines": [
            {
              "text": "Our practice quiz had a graph with two yellow curves and two blue ones, and I read the whole thing backward."
            },
            {
              "text": "It happens. Before doing any math, ask which way the curve goes: does it rise or does it drop?"
            },
            {
              "text": "One rises and the other drops. What is each curve telling you about the tissue?"
            }
          ]
        }
      },
      "step:rtg-2026:m29:aula-01:conceito": {
        "kind": "presentation",
        "title": "Rising and dropping, fast and slow",
        "body": "After the RF pulse, two clocks run, with time along the horizontal axis. On the left graph, longitudinal magnetization recovers: that is T1, and the curve rises. On the right, transverse signal decays: that is T2, and the curve drops. In both graphs, the yellow curve represents a short-time tissue and the blue curve a long-time tissue, such as fluid. This diagram simplifies: both rise to the same plateau, which applies only to this drawing.",
        "keyPoints": [
          "Rising curve: recovery, T1. Dropping curve: signal loss, T2.",
          "Short time: the curve gets there fast. Long time: it takes longer.",
          "In the same interval, short T1 reaches the next pulse with more magnetization. Long T2 still has signal when the echo is read."
        ]
      },
      "interaction:rtg-2026:m29:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the MRI fundamentals unit, magnetization splits into two parts after the RF pulse. Which part rotates and is picked up by the coil as signal?",
        "help": "Think of the component tipped by the pulse that rotates around the magnetic field.",
        "feedback": {
          "correct": "Transverse magnetization rotates and induces voltage in the coil: that is the signal the scanner measures.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the MRI fundamentals unit, magnetization splits into two parts after the RF pulse. Which part rotates and is picked up by the coil as signal?",
        "options": {
          "option:rtg-2026:m29:aula-01:i1:a": {
            "label": "Longitudinal magnetization, which recovers along the field",
            "explanation": "Longitudinal magnetization recovers along the main field and is not what the coil picks up. Revisit which component rotates."
          },
          "option:rtg-2026:m29:aula-01:i1:b": {
            "label": "The main magnet's field, which stays always on",
            "explanation": "The main magnet's field is steady and does not rotate, so it cannot induce signal in the coil. Revisit what rotates after the pulse."
          },
          "option:rtg-2026:m29:aula-01:i1:c": {
            "label": "Transverse magnetization, which rotates and induces voltage",
            "explanation": "Transverse magnetization rotates and induces voltage in the coil: that is the signal the scanner measures."
          },
          "option:rtg-2026:m29:aula-01:i1:d": {
            "label": "The liquid helium that cools the scanner coils",
            "explanation": "Liquid helium only cools the superconducting magnet and does not produce signal. Revisit what rotates after the RF pulse."
          }
        }
      },
      "interaction:rtg-2026:m29:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label each curve on the diagram by the relaxation time it shows, tapping the tag and then the point.",
        "help": "Check the graph first: rising curves show T1, dropping curves show T2. Then check the speed.",
        "feedback": {
          "correct": "That is it: the curve that reaches the plateau quickly is short T1, and the one that decays slowly is long T2.",
          "incorrect": "At least one label is out of place: check whether the curve rises or drops, and whether it moves fast or slowly."
        },
        "prompt": "Label each curve on the diagram by the relaxation time it shows, tapping the tag and then the point.",
        "points": {
          "point:rtg-2026:m29:aula-01:i2:1": "on the left, the curve rising quickly to the top",
          "point:rtg-2026:m29:aula-01:i2:2": "on the left, the curve rising slowly below the top",
          "point:rtg-2026:m29:aula-01:i2:3": "on the left, the dashed line along the top",
          "point:rtg-2026:m29:aula-01:i2:4": "on the right, the curve dropping quickly near zero",
          "point:rtg-2026:m29:aula-01:i2:5": "on the right, the curve dropping slowly, ending higher"
        },
        "labels": {
          "label:rtg-2026:m29:aula-01:i2:3": "Plateau",
          "label:rtg-2026:m29:aula-01:i2:2": "Long T1",
          "label:rtg-2026:m29:aula-01:i2:4": "Short T2",
          "label:rtg-2026:m29:aula-01:i2:1": "Short T1",
          "label:rtg-2026:m29:aula-01:i2:5": "Long T2"
        }
      },
      "interaction:rtg-2026:m29:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each relaxation time to what it means for the signal, as taught in this lesson.",
        "help": "T1 is what rises between pulses. T2 is what drops until the echo is read.",
        "feedback": {
          "correct": "That is it: T1 tells you how much magnetization recovers between pulses, and T2 tells you how much signal remains at readout.",
          "incorrect": "Check again: T1 describes recovery between pulses, while T2 describes how much signal remains when the echo is read."
        },
        "prompt": "Match each relaxation time to what it means for the signal, as taught in this lesson.",
        "pairs": {
          "pair:rtg-2026:m29:aula-01:i3:1": {
            "left": "Short T1",
            "right": "Reaches the next pulse with more magnetization"
          },
          "pair:rtg-2026:m29:aula-01:i3:2": {
            "left": "Long T1",
            "right": "Reaches the next pulse with less magnetization"
          },
          "pair:rtg-2026:m29:aula-01:i3:3": {
            "left": "Short T2",
            "right": "Has little signal left when the echo is read"
          },
          "pair:rtg-2026:m29:aula-01:i3:4": {
            "left": "Long T2",
            "right": "Still has signal when the echo is read"
          }
        }
      },
      "interaction:rtg-2026:m29:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about the two graphs.",
        "help": "For each statement, check first whether it talks about rising or dropping.",
        "feedback": {
          "correct": "You separated what rises from what drops and did not mistake the simplified drawing for a universal rule.",
          "incorrect": "Reread the concept: rising is T1, dropping is T2, and the shared plateau belongs only to the diagram."
        },
        "prompt": "Judge each statement about the two graphs.",
        "statements": {
          "statement:rtg-2026:m29:aula-01:i4:1": {
            "text": "The rising curve shows longitudinal magnetization recovering.",
            "explanation": "True: the rise represents longitudinal magnetization recovery, and its time constant is T1."
          },
          "statement:rtg-2026:m29:aula-01:i4:2": {
            "text": "The dropping curve shows transverse magnetization signal loss.",
            "explanation": "True: the drop represents transverse signal loss, and its time constant is T2."
          },
          "statement:rtg-2026:m29:aula-01:i4:3": {
            "text": "In a tissue with a long T2, the transverse signal lasts longer.",
            "explanation": "True: a long T2 means the curve drops slowly, so the signal remains longer."
          },
          "statement:rtg-2026:m29:aula-01:i4:4": {
            "text": "The shared plateau of both curves is a rule that applies to all tissues.",
            "explanation": "False: the shared plateau is a simplification that applies only to this drawing."
          }
        }
      },
      "interaction:rtg-2026:m29:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Duda looked at the left graph and said, \"The blue curve shows the signal fading slowly.\" What needs correcting in her statement?",
        "help": "Check the direction of the curve on the left before looking at its color.",
        "feedback": {
          "correct": "On the left graph the curve rises, showing recovery, so the blue tissue recovers slowly. Signal loss is on the right graph.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Duda looked at the left graph and said, \"The blue curve shows the signal fading slowly.\" What needs correcting in her statement?",
        "options": {
          "option:rtg-2026:m29:aula-01:i5:a": {
            "label": "Nothing: every blue curve shows signal fading slowly",
            "explanation": "Color only separates the two tissues. Curve direction tells you recovery versus decay, and the left graph rises."
          },
          "option:rtg-2026:m29:aula-01:i5:b": {
            "label": "The left graph shows recovery: blue recovers slowly",
            "explanation": "On the left graph the curve rises, showing recovery, so the blue tissue recovers slowly. Signal loss is on the right graph."
          },
          "option:rtg-2026:m29:aula-01:i5:c": {
            "label": "Blue is the fast curve and yellow is the slow one",
            "explanation": "In both graphs, blue is slow and yellow is fast. The mistake is confusing rising recovery with signal loss."
          },
          "option:rtg-2026:m29:aula-01:i5:d": {
            "label": "The left graph shows T2 rather than T1",
            "explanation": "The left graph shows rising T1 recovery. T2 is the right graph, where the curves drop."
          }
        }
      },
      "step:rtg-2026:m29:aula-01:fecho": {
        "kind": "presentation",
        "title": "You can read both curves",
        "body": "Now you distinguish the rising curve (T1 recovery) from the dropping curve (T2 decay), and you can tell which tissue is fast and which is slow. Remember, the shared plateau is only for this drawing.",
        "dialogue": {
          "lines": [
            {
              "text": "In the next lesson, those two clocks go onto a timeline."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m29:aula-02": {
      "step:rtg-2026:m29:aula-02:abertura": {
        "kind": "presentation",
        "title": "The Two Clocks: TR and TE",
        "body": "Today you will learn to identify what TR and TE mark on a pulse sequence timeline.",
        "dialogue": {
          "setting": "MRI department study room",
          "lines": [
            {
              "text": "The handout timeline has two brackets, and I always mix up which one is which."
            },
            {
              "text": "Mix them up less: each bracket starts at one point and ends at another. Where are those points?"
            },
            {
              "text": "Look at where each bracket starts and stops. That helps way more than memorizing their sizes."
            }
          ]
        }
      },
      "step:rtg-2026:m29:aula-02:conceito": {
        "kind": "presentation",
        "title": "Two intervals timed from the pulse",
        "body": "Each repetition begins with an excitation pulse, shown as the yellow bar. TE is the interval from the pulse to the center of the echo: the short bracket. TR is the interval from one pulse to the next: the long bracket. In order: excitation pulse, signal beginning to decay, center of the echo closing TE, and the next pulse closing TR. Both intervals are timed from the pulse. Time runs horizontally; intensity runs vertically.",
        "keyPoints": [
          "TE: from the pulse to the center of the echo. It is the short bracket.",
          "TR: from one pulse to the next pulse. It is the long bracket."
        ]
      },
      "interaction:rtg-2026:m29:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the fundamentals unit, which scanner component transmits the radiofrequency pulses that start each repetition?",
        "help": "Recall which coil transmits and receives radiofrequency energy.",
        "feedback": {
          "correct": "The RF coil transmits the excitation pulse and also detects the returning signal.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the fundamentals unit, which scanner component transmits the radiofrequency pulses that start each repetition?",
        "options": {
          "option:rtg-2026:m29:aula-02:i1:a": {
            "label": "The RF coil, which transmits the pulse and picks up signal",
            "explanation": "The RF coil transmits the excitation pulse and also detects the returning signal."
          },
          "option:rtg-2026:m29:aula-02:i1:b": {
            "label": "The gradient coils, which localize the signal in space",
            "explanation": "Gradient coils vary the magnetic field by position and make the knocking noise. The RF coil transmits the pulse."
          },
          "option:rtg-2026:m29:aula-02:i1:c": {
            "label": "The main magnet, which keeps the field constant",
            "explanation": "The main magnet only creates the strong, steady field. The RF coil transmits the excitation pulse."
          },
          "option:rtg-2026:m29:aula-02:i1:d": {
            "label": "The liquid helium, which cools the superconducting magnet",
            "explanation": "Liquid helium cools the magnet and does not transmit pulses. The RF coil does."
          }
        }
      },
      "interaction:rtg-2026:m29:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the events of one repetition in the order taught in this lesson.",
        "help": "Follow the timeline from left to right, starting with the first pulse.",
        "feedback": {
          "correct": "That is it: the pulse opens the repetition, the echo closes TE, and the next pulse closes TR.",
          "incorrect": "Review the timeline: TE ends at the center of the echo, and TR only ends at the next excitation pulse."
        },
        "prompt": "Put the events of one repetition in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:m29:aula-02:i2:1": "Excitation pulse",
          "item:rtg-2026:m29:aula-02:i2:4": "Next pulse, closing TR",
          "item:rtg-2026:m29:aula-02:i2:3": "Center of the echo, closing TE",
          "item:rtg-2026:m29:aula-02:i2:2": "Signal begins to decay"
        }
      },
      "interaction:rtg-2026:m29:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about the timeline.",
        "help": "For each statement, check where the interval starts and where it ends.",
        "feedback": {
          "correct": "You separated the echo interval from the pulse-to-pulse interval.",
          "incorrect": "Reread the concept: both intervals start at the pulse, but they end at different points."
        },
        "prompt": "Judge each statement about the timeline.",
        "statements": {
          "statement:rtg-2026:m29:aula-02:i3:1": {
            "text": "TE is timed from the excitation pulse to the center of the echo.",
            "explanation": "True: TE starts at the pulse and ends at the center of the echo."
          },
          "statement:rtg-2026:m29:aula-02:i3:2": {
            "text": "TR is timed from the center of the echo to the next pulse.",
            "explanation": "False: TR starts at one pulse and runs all the way to the next pulse, spanning across the echo."
          },
          "statement:rtg-2026:m29:aula-02:i3:3": {
            "text": "The long bracket marks the interval from one pulse to the next.",
            "explanation": "True: the long bracket spans pulse to pulse, and that interval is TR."
          },
          "statement:rtg-2026:m29:aula-02:i3:4": {
            "text": "TR and TE are simply two different names for the same interval.",
            "explanation": "False: TE ends at the echo, whereas TR does not end until the next pulse."
          }
        }
      },
      "interaction:rtg-2026:m29:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Fill in the blanks using the terms from the bank.",
        "help": "Which interval is the short bracket and which is the long bracket on the diagram?",
        "feedback": {
          "correct": "That is it: TE goes to the echo, and TR goes from pulse to pulse.",
          "incorrect": "T1 and T2 are tissue times. The timeline intervals are TE (to the echo) and TR (between pulses)."
        },
        "prompt": "Fill in the blanks using the terms from the bank.",
        "segments": [
          "",
          " runs from the pulse to the center of the echo, and ",
          " runs from one pulse to the next pulse."
        ],
        "tokens": {
          "token:rtg-2026:m29:aula-02:i4:1": "TE",
          "token:rtg-2026:m29:aula-02:i4:3": "T1",
          "token:rtg-2026:m29:aula-02:i4:2": "TR",
          "token:rtg-2026:m29:aula-02:i4:4": "T2"
        }
      },
      "interaction:rtg-2026:m29:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In a handout, timeline A has pulses spaced much farther apart than timeline B, while the echo sits at the same distance from the first pulse in both. What differs between A and B?",
        "help": "Check what each spacing measures: pulse to echo versus pulse to pulse.",
        "feedback": {
          "correct": "Pulses spaced farther apart mean a longer TR, and an echo at the same distance means the same TE.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In a handout, timeline A has pulses spaced much farther apart than timeline B, while the echo sits at the same distance from the first pulse in both. What differs between A and B?",
        "options": {
          "option:rtg-2026:m29:aula-02:i5:a": {
            "label": "TR is longer in A, and TE is the same in both",
            "explanation": "Pulses spaced farther apart mean a longer TR, and an echo at the same distance means the same TE."
          },
          "option:rtg-2026:m29:aula-02:i5:b": {
            "label": "TE is longer in A, and TR is the same in both",
            "explanation": "The echo sits at the same distance from the pulse in both, so TE is equal. What changes is the pulse-to-pulse spacing, TR."
          },
          "option:rtg-2026:m29:aula-02:i5:c": {
            "label": "Both TR and TE are longer in timeline A",
            "explanation": "Only the spacing between pulses grows in A. The echo stays at the same distance, so TE does not change."
          },
          "option:rtg-2026:m29:aula-02:i5:d": {
            "label": "Nothing changes, because the echo is the same in both",
            "explanation": "An unchanged echo keeps only TE the same. Farther-spaced pulses change TR."
          }
        }
      },
      "step:rtg-2026:m29:aula-02:fecho": {
        "kind": "presentation",
        "title": "You can read TR and TE",
        "body": "Now you can tell what each bracket on the timeline marks: TE runs from the pulse to the center of the echo, and TR runs from one pulse to the next. You only read these intervals; the protocol sets them.",
        "dialogue": {
          "lines": [
            {
              "text": "In the control room, that is the exact thing I check when the screen shows two timing values."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m29:aula-03": {
      "step:rtg-2026:m29:aula-03:abertura": {
        "kind": "presentation",
        "title": "Recognizing the Weighting",
        "body": "Today you will learn to recognize a T1-weighted, a T2-weighted, and a fluid-suppressed image from fluid and fat brightness.",
        "dialogue": {
          "setting": "Control room",
          "lines": [
            {
              "text": "Three images of the same head slice, and I have no idea which is which."
            },
            {
              "text": "Don't look at everything at once. Pick one clue and compare it across all three images."
            },
            {
              "text": "The fluid inside the head and the fat around it change brightness. What else changes?"
            }
          ]
        }
      },
      "step:rtg-2026:m29:aula-03:conceito": {
        "kind": "presentation",
        "title": "Brightness reveals the weighting",
        "body": "In this activity, the same head slice appears in three MRI images. On the T1-weighted image, ventricular fluid is dark, fat is bright, and white matter is brighter than gray matter. On the T2-weighted image, fluid is bright and white matter is darker than gray matter. The third is a T2-based fluid-suppressed image: dark fluid, with white matter darker than gray matter. In this image, scalp fat is also dark due to an added technique, fat suppression, covered in the next lesson. You recognize the weighting; the team decides what the image means.",
        "keyPoints": [
          "T1: dark fluid, bright fat, white matter brighter than gray matter.",
          "T2: bright fluid, white matter darker than gray matter.",
          "T2-based fluid-suppressed: dark fluid and white matter darker than gray matter."
        ]
      },
      "interaction:rtg-2026:m29:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the fundamentals unit, you saw that one timing combination favors T2 weighting. Which one is it?",
        "help": "Recall the two timing intervals and which weighting each pair favors.",
        "feedback": {
          "correct": "Long TR and long TE favor T2 weighting, where fluid appears bright.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the fundamentals unit, you saw that one timing combination favors T2 weighting. Which one is it?",
        "options": {
          "option:rtg-2026:m29:aula-03:i1:a": {
            "label": "Short TR and short TE",
            "explanation": "Short TR and short TE favor T1 weighting. Revisit which combination makes fluid bright."
          },
          "option:rtg-2026:m29:aula-03:i1:b": {
            "label": "Long TR and short TE",
            "explanation": "Long TR with short TE is not the T2 combination taught: T2 also calls for a long TE."
          },
          "option:rtg-2026:m29:aula-03:i1:c": {
            "label": "Only the RF pulse sets the weighting",
            "explanation": "Weighting comes from TR and TE timing, not simply having an RF pulse. Revisit both intervals."
          },
          "option:rtg-2026:m29:aula-03:i1:d": {
            "label": "Long TR and long TE",
            "explanation": "Long TR and long TE favor T2 weighting, where fluid appears bright."
          }
        }
      },
      "interaction:rtg-2026:m29:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: Tap the ventricles on the image where fluid is dark and white matter is darker than gray matter.",
        "help": "Two images have dark fluid. Break the tie by comparing white matter to gray matter.",
        "feedback": {
          "correct": "That is it: dark fluid with white matter darker than gray matter identifies the fluid-suppressed image.",
          "incorrect": "Compare the two dark-fluid images: in one, white matter is brighter than gray matter; in the other, it is darker."
        },
        "prompt": "Tap the ventricles on the image where fluid is dark and white matter is darker than gray matter.",
        "regions": {
          "region:rtg-2026:m29:aula-03:i2:1": "Ventricles in the first image",
          "region:rtg-2026:m29:aula-03:i2:2": "Ventricles in the second image",
          "region:rtg-2026:m29:aula-03:i2:3": "Ventricles in the third image"
        }
      },
      "interaction:rtg-2026:m29:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each image description into the weighting group it matches.",
        "help": "Bright fluid points to T2. Dark fluid needs a second clue.",
        "feedback": {
          "correct": "That is it: fluid brightness separates T2 from the others, and white matter separates T1 from fluid-suppressed.",
          "incorrect": "Check fluid first. If fluid is dark, compare white matter to gray matter."
        },
        "prompt": "Sort each image description into the weighting group it matches.",
        "categories": {
          "group:rtg-2026:m29:aula-03:i3:a": "T1-weighted",
          "group:rtg-2026:m29:aula-03:i3:b": "T2-weighted",
          "group:rtg-2026:m29:aula-03:i3:c": "Fluid-suppressed"
        },
        "items": {
          "item:rtg-2026:m29:aula-03:i3:2": "White matter brighter than gray matter",
          "item:rtg-2026:m29:aula-03:i3:5": "Dark fluid and white matter darker than gray",
          "item:rtg-2026:m29:aula-03:i3:4": "Bright fluid and gray matter brighter than white",
          "item:rtg-2026:m29:aula-03:i3:1": "Dark fluid and bright fat",
          "item:rtg-2026:m29:aula-03:i3:3": "Bright, nearly white ventricles"
        }
      },
      "interaction:rtg-2026:m29:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: Select every action that belongs to you when a series on screen does not match the order.",
        "help": "Ask about each action: is it describing and checking, or deciding and interpreting?",
        "feedback": {
          "correct": "That is it: you describe, compare, and wait, without touching the protocol or interpreting the image.",
          "incorrect": "Review what belongs to a student: describe, compare, and wait. Switching, repeating, and interpreting belong to the team."
        },
        "prompt": "Select every action that belongs to you when a series on screen does not match the order.",
        "options": {
          "option:rtg-2026:m29:aula-03:i4:a": {
            "label": "Switch the weighting on screen to match the order",
            "explanation": "Switching the weighting changes the protocol, which is not a student task."
          },
          "option:rtg-2026:m29:aula-03:i4:b": {
            "label": "Describe the fluid brightness you see to the imaging professional",
            "explanation": "Describing what you see in plain words is exactly your role."
          },
          "option:rtg-2026:m29:aula-03:i4:c": {
            "label": "Record in the chart what the difference means clinically",
            "explanation": "Deciding what the image means belongs to the team, not the student. You describe."
          },
          "option:rtg-2026:m29:aula-03:i4:d": {
            "label": "Compare what you see against what the protocol sheet asks",
            "explanation": "Comparing the image to the order is a verification check, and any mismatch goes to the team."
          },
          "option:rtg-2026:m29:aula-03:i4:e": {
            "label": "Repeat the series on your own with a different setting",
            "explanation": "Deciding to repeat and changing settings is not up to the student: the team decides."
          },
          "option:rtg-2026:m29:aula-03:i4:f": {
            "label": "Wait for the team before starting any new series",
            "explanation": "Waiting for the team prevents running another series without authorization."
          }
        }
      },
      "interaction:rtg-2026:m29:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do about this discrepancy?",
        "help": "Compare what the protocol sheet requests with what the screen shows, and think about who decides.",
        "feedback": {
          "correct": "Describing the discrepancy and waiting keeps the decision with the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do about this discrepancy?",
        "context": "In simulation, Ms. Celina undergoes a head series. The protocol sheet calls for a fluid-suppressed image, but on screen the ventricles appear bright. The imaging professional is in the control room.",
        "options": {
          "option:rtg-2026:m29:aula-03:i5:a": {
            "label": "Change the series on screen to fluid-suppressed yourself",
            "explanation": "Changing the series alters the protocol, which is not a student task."
          },
          "option:rtg-2026:m29:aula-03:i5:b": {
            "label": "Note the image as fine because the fluid is clearly visible",
            "explanation": "Seeing fluid does not mean the order was met: the order called for dark fluid."
          },
          "option:rtg-2026:m29:aula-03:i5:c": {
            "label": "Describe the difference to the imaging professional and wait",
            "explanation": "Describing the discrepancy and waiting keeps the decision with the team."
          },
          "option:rtg-2026:m29:aula-03:i5:d": {
            "label": "Assume the sheet is wrong and edit the order on your own",
            "explanation": "Changing the order on your own breaks the rule: when something does not match, describe it and ask for support."
          }
        }
      },
      "step:rtg-2026:m29:aula-03:fecho": {
        "kind": "presentation",
        "title": "You can recognize the weighting",
        "body": "Now you recognize T1 by dark fluid and bright fat, T2 by bright fluid, and T2-based fluid-suppressed images by dark fluid with white matter darker than gray matter. You also know how to describe a mismatch to the team.",
        "dialogue": {
          "lines": [
            {
              "text": "Describing clearly is half the job. The other half belongs to the team."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m29:aula-04": {
      "step:rtg-2026:m29:aula-04:abertura": {
        "kind": "presentation",
        "title": "Turning Off Fat Signal",
        "body": "Today you will learn to explain what fat suppression changes on an image and what can interfere with it.",
        "dialogue": {
          "setting": "Control room",
          "lines": [
            {
              "text": "This series came out with all the fat dark. Did someone ruin the image?"
            },
            {
              "text": "Ruined it? I figured that was on purpose, though I don't know how you turn fat off."
            },
            {
              "text": "Compare the two abdominal images and describe what changed. Then think about what can get in the way of that change."
            }
          ]
        }
      },
      "step:rtg-2026:m29:aula-04:conceito": {
        "kind": "presentation",
        "title": "Bright fat, nulled fat",
        "body": "In this activity, two images of the same abdominal slice differ only by fat suppression. Without suppression, fat under the skin is bright. With fat suppression, the fat signal is nulled and turns dark. Frequency-based fat suppression relies on a very uniform magnetic field. Nearby metal distorts the field, so fat there can escape suppression, leaving a bright band next to the object. You describe the band and the object to the team; you do not repeat or adjust the series.",
        "keyPoints": [
          "Fat suppression: the fat signal is nulled and turns dark.",
          "Nearby metal distorts the field, so suppression can fail there.",
          "Bright band next to an object: describe it and alert the team."
        ]
      },
      "interaction:rtg-2026:m29:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous lesson, how did scalp fat and ventricular fluid appear on the T1-weighted image?",
        "help": "Think back to the image where fluid was the dark part.",
        "feedback": {
          "correct": "On a T1-weighted image, fat is bright and fluid is dark.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous lesson, how did scalp fat and ventricular fluid appear on the T1-weighted image?",
        "options": {
          "option:rtg-2026:m29:aula-04:i1:a": {
            "label": "Dark fat and bright fluid",
            "explanation": "That flips T1: on T1, fat is bright and fluid is dark."
          },
          "option:rtg-2026:m29:aula-04:i1:b": {
            "label": "Bright fat and dark fluid",
            "explanation": "On a T1-weighted image, fat is bright and fluid is dark."
          },
          "option:rtg-2026:m29:aula-04:i1:c": {
            "label": "Bright fat and bright fluid",
            "explanation": "On T1, fluid is dark. Only fat is bright."
          },
          "option:rtg-2026:m29:aula-04:i1:d": {
            "label": "Dark fat and dark fluid",
            "explanation": "On T1, fat is bright. Revisit which tissue shows bright signal."
          }
        }
      },
      "interaction:rtg-2026:m29:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Fill in the blanks using the words from the bank.",
        "help": "If suppression fails, fat keeps its signal. How does it look on the image?",
        "feedback": {
          "correct": "That is it: suppression nulls the fat signal, and failure near metal leaves a bright band.",
          "incorrect": "Think about what suppression does to fat and what remains where it fails: fat that still gives off signal."
        },
        "prompt": "Fill in the blanks using the words from the bank.",
        "segments": [
          "Fat suppression ",
          " the fat signal. Near metal, failed suppression leaves a ",
          " band of fat."
        ],
        "tokens": {
          "token:rtg-2026:m29:aula-04:i2:5": "repeats",
          "token:rtg-2026:m29:aula-04:i2:4": "dark",
          "token:rtg-2026:m29:aula-04:i2:1": "nulls",
          "token:rtg-2026:m29:aula-04:i2:3": "boosts",
          "token:rtg-2026:m29:aula-04:i2:2": "bright"
        }
      },
      "interaction:rtg-2026:m29:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: Tap the fat under the skin on the image where fat suppression was used.",
        "help": "Look for the image where the band of fat under the skin turned dark.",
        "feedback": {
          "correct": "That is it: with fat suppression, the signal from fat under the skin is nulled and turns dark.",
          "incorrect": "Compare the fat under the skin on both images: where it stays bright, suppression was not used."
        },
        "prompt": "Tap the fat under the skin on the image where fat suppression was used.",
        "regions": {
          "region:rtg-2026:m29:aula-04:i3:1": "Fat under the skin, image 1",
          "region:rtg-2026:m29:aula-04:i3:2": "Fat under the skin, image 2",
          "region:rtg-2026:m29:aula-04:i3:3": "Spine, image 1",
          "region:rtg-2026:m29:aula-04:i3:4": "Spine, image 2"
        }
      },
      "interaction:rtg-2026:m29:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge what you should do when a bright band of fat appears next to an object on a fat-suppressed series.",
        "help": "Ask about each statement: is it describing and alerting, or deciding on your own?",
        "feedback": {
          "correct": "That is it: you describe the finding, consider nearby metal as a possibility, and leave the decision to the team.",
          "incorrect": "Reread the end of the concept: you describe the band and the object, without adjusting, repeating, or drawing conclusions."
        },
        "prompt": "Judge what you should do when a bright band of fat appears next to an object on a fat-suppressed series.",
        "statements": {
          "statement:rtg-2026:m29:aula-04:i4:1": {
            "text": "You describe the bright band and the nearby object to the team.",
            "explanation": "True: describing the band and the object gives the team what it needs to evaluate."
          },
          "statement:rtg-2026:m29:aula-04:i4:2": {
            "text": "You repeat the series with another setting until the band disappears.",
            "explanation": "False: adjusting and repeating the series is not a student task. The team decides."
          },
          "statement:rtg-2026:m29:aula-04:i4:3": {
            "text": "You conclude the object is safe because the image looks readable.",
            "explanation": "False: a readable image does not prove an object is safe. Only the team evaluates safety."
          },
          "statement:rtg-2026:m29:aula-04:i4:4": {
            "text": "Nearby metal is one possible reason fat suppression failed there.",
            "explanation": "True: metal distorts the magnetic field, which can cause fat suppression to fail nearby."
          }
        }
      },
      "interaction:rtg-2026:m29:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: On a described fat-suppressed spine series for Mr. Otavio, a bright band of fat appears around a screw already documented in his chart. Select every statement that fits this lesson.",
        "help": "A screw is metal. What did this lesson say about metal near fat suppression?",
        "feedback": {
          "correct": "That is it: you connect the band to nearby metal and describe it, without adjusting or drawing conclusions.",
          "incorrect": "Check what you missed or extra items you picked: failure near metal and describing to the team are what fit."
        },
        "prompt": "On a described fat-suppressed spine series for Mr. Otavio, a bright band of fat appears around a screw already documented in his chart. Select every statement that fits this lesson.",
        "options": {
          "option:rtg-2026:m29:aula-04:i5:a": {
            "label": "The bright band proves the screw has come loose",
            "explanation": "The bright band is unsuppressed fat and does not prove the screw came loose."
          },
          "option:rtg-2026:m29:aula-04:i5:b": {
            "label": "The screw can distort the field, causing suppression to fail",
            "explanation": "A screw is metallic, and fat suppression can fail near metal."
          },
          "option:rtg-2026:m29:aula-04:i5:c": {
            "label": "You adjust fat suppression until the bright band disappears",
            "explanation": "Adjusting suppression alters the protocol, which is not a student task."
          },
          "option:rtg-2026:m29:aula-04:i5:d": {
            "label": "You describe where the band sits and let the team evaluate",
            "explanation": "Describing the location and look of the band and waiting for the team is your role."
          },
          "option:rtg-2026:m29:aula-04:i5:e": {
            "label": "Since the chart lists the screw, no one needs to mention the band",
            "explanation": "Having the screw charted does not skip reporting: a new mark on the image goes to the team."
          }
        }
      },
      "step:rtg-2026:m29:aula-04:fecho": {
        "kind": "presentation",
        "title": "You can read fat suppression",
        "body": "Now you know what fat suppression changes, making fat under the skin dark, and you recognize a bright band near metal on a described series as possible failed suppression. You report it to the team without adjusting anything.",
        "dialogue": {
          "lines": [
            {
              "text": "Bright band near metal: describe where it is, and call the imaging professional."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m29:aula-05": {
      "step:rtg-2026:m29:aula-05:abertura": {
        "kind": "presentation",
        "title": "Three Common Artifacts",
        "body": "Today you will learn to recognize signs of motion, metal, and wraparound artifacts, and know whom to alert.",
        "dialogue": {
          "setting": "Control room",
          "lines": [
            {
              "text": "Three strange images popped up in practice, and I want to name each one right away."
            },
            {
              "text": "Describe the artifact before naming it: where is it, and what does it look like?"
            },
            {
              "text": "And when a mark shows up that nobody expected, what comes before any name?"
            }
          ]
        }
      },
      "step:rtg-2026:m29:aula-05:conceito": {
        "kind": "presentation",
        "title": "Three signs, three causes",
        "body": "Motion can blur contours and leave faint repeated copies of a structure across the slice, called ghosting. Holding still helps reduce these artifacts. Metal leaves a black signal void with a bright, warped border around it. Wraparound (aliasing) occurs when anatomy outside the field of view appears on the opposite side of the image. Unexpected metal on an image calls for stopping and alerting the team. You describe the artifact and its location; the team evaluates the cause and decides next steps. You never repeat the series on your own.",
        "keyPoints": [
          "Motion: blurred contours or faint repeated copies, called ghosting.",
          "Metal: signal void with a bright, warped border. Stop and alert the team.",
          "Wraparound: anatomy outside the field of view appears on the opposite side."
        ]
      },
      "interaction:rtg-2026:m29:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the previous lesson, what can happen to fat suppression near a metallic object?",
        "help": "Recall what the previous lesson said about bright fat next to metal.",
        "feedback": {
          "correct": "Near metal, the magnetic field distorts and fat suppression can fail, leaving bright fat.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the previous lesson, what can happen to fat suppression near a metallic object?",
        "options": {
          "option:rtg-2026:m29:aula-05:i1:a": {
            "label": "It can also null the signal from adjacent bone",
            "explanation": "The lesson showed failed suppression leaving bright fat, not extra nulling."
          },
          "option:rtg-2026:m29:aula-05:i1:b": {
            "label": "It can fail and leave a bright band of fat",
            "explanation": "Near metal, the magnetic field distorts and fat suppression can fail, leaving bright fat."
          },
          "option:rtg-2026:m29:aula-05:i1:c": {
            "label": "It starts working even better, with stronger contrast",
            "explanation": "Metal interferes with suppression. The uneven field lets fat regain signal."
          },
          "option:rtg-2026:m29:aula-05:i1:d": {
            "label": "Nothing changes: metal does not affect suppression",
            "explanation": "Metal does interfere: it distorts the field, so suppression can fail nearby."
          }
        }
      },
      "interaction:rtg-2026:m29:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Comparison: Which image shows a dark signal void with very bright areas around it next to an implant?",
        "help": "Compare how bright and dark areas are distributed and look at what appears around each one.",
        "feedback": {
          "correct": "That is it. In Image B, metal in the implant distorts the image, with signal voids in dark areas and signal pile-up in bright areas.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which image shows a dark signal void with very bright areas around it next to an implant?",
        "options": {
          "option:rtg-2026:m29:aula-05:i2:a": {
            "label": "Image A",
            "explanation": "In Image A, motion blurred the contours. Look for a signal void with concentrated brightness around it.",
            "imageAlt": "Axial slice of the brain in grayscale, with poorly defined internal outlines and diffuse bands."
          },
          "option:rtg-2026:m29:aula-05:i2:b": {
            "label": "Image B",
            "explanation": "That is it. In Image B, metal in the implant distorts the image, with signal voids in dark areas and signal pile-up in bright areas.",
            "imageAlt": "Grayscale sagittal MRI slice of a shoulder showing bone, soft tissues, and localized regions of high contrast near the joint."
          },
          "option:rtg-2026:m29:aula-05:i2:c": {
            "label": "Image C",
            "explanation": "In Image C, parts of the sphere project onto the opposite edge when the field of view is reduced. That is wraparound.",
            "imageAlt": "Two grayscale images of a test sphere. In the first, there is a single rounded outline. In the second, bright parts of the sphere appear at opposite edges."
          }
        }
      },
      "interaction:rtg-2026:m29:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each described artifact by the cause it is linked to.",
        "help": "Ask what produced each artifact: the patient moving, an object, or the field of view?",
        "feedback": {
          "correct": "That is it: repeated copies match motion, black spots or bright bands near objects match metal, and reappearing on the opposite side is wraparound.",
          "incorrect": "Reread the three signs in the concept: faint copies, signal void with bright border or band near an object, and anatomy reappearing on the opposite side."
        },
        "prompt": "Sort each described artifact by the cause it is linked to.",
        "categories": {
          "group:rtg-2026:m29:aula-05:i3:a": "Patient motion",
          "group:rtg-2026:m29:aula-05:i3:b": "Metallic object",
          "group:rtg-2026:m29:aula-05:i3:c": "Anatomy outside the FOV"
        },
        "items": {
          "item:rtg-2026:m29:aula-05:i3:4": "Bright fat band sitting right against a screw",
          "item:rtg-2026:m29:aula-05:i3:3": "Arm outline reappearing on the opposite side of chest",
          "item:rtg-2026:m29:aula-05:i3:5": "Repeated copies of the head after a neck shift",
          "item:rtg-2026:m29:aula-05:i3:1": "Faint copies of the arm repeated beyond the body",
          "item:rtg-2026:m29:aula-05:i3:2": "Black spot with a bright border next to a clip"
        }
      },
      "interaction:rtg-2026:m29:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Rapid round: Answer true or false for each statement about the three artifacts.",
        "help": "Read each statement carefully before answering.",
        "feedback": {
          "correct": "That is it: you matched each artifact to its cause and know whom to alert.",
          "incorrect": "Review the statements: each one explains why in its feedback."
        },
        "prompt": "Answer true or false for each statement about the three artifacts.",
        "statements": {
          "statement:rtg-2026:m29:aula-05:i4:1": {
            "text": "Faint repeated copies of a structure are a sign of motion.",
            "explanation": "Motion during acquisition creates faint repeated copies called ghosting."
          },
          "statement:rtg-2026:m29:aula-05:i4:2": {
            "text": "Metal near the region can leave a black area with no signal.",
            "explanation": "Metal can leave a black signal void with distortion around it."
          },
          "statement:rtg-2026:m29:aula-05:i4:3": {
            "text": "Wraparound repeats anatomy that was already inside the FOV.",
            "explanation": "Wraparound folds anatomy that sat outside the field of view onto the opposite side."
          },
          "statement:rtg-2026:m29:aula-05:i4:4": {
            "text": "Holding still helps reduce ghosting artifacts from motion.",
            "explanation": "Keeping the patient still reduces motion ghosting."
          },
          "statement:rtg-2026:m29:aula-05:i4:5": {
            "text": "Wraparound is a sign that the patient moved during scanning.",
            "explanation": "Wraparound comes from anatomy outside the field of view, not from patient motion."
          },
          "statement:rtg-2026:m29:aula-05:i4:6": {
            "text": "If unexpected metal appears, repeat the series on your own.",
            "explanation": "With unexpected metal, you stop and alert the team. Repeating is not up to you."
          },
          "statement:rtg-2026:m29:aula-05:i4:7": {
            "text": "An unexpected black spot with a bright rim means stop and alert.",
            "explanation": "An unexpected metal sign calls for stopping and alerting the team to evaluate."
          }
        }
      },
      "interaction:rtg-2026:m29:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: On a described pelvic series for Ms. Zuleica, a black area with a bright border appears near her waist, and no object is listed in her chart. Select everything you do.",
        "help": "An unexpected black mark shows up: what is your first step?",
        "feedback": {
          "correct": "That is it: you stop, describe, and wait, leaving the cause to the team.",
          "incorrect": "Check what you missed or extra items you picked: stopping, describing, and waiting are yours. Repeating, charting a cause, and questioning belong to the team."
        },
        "prompt": "On a described pelvic series for Ms. Zuleica, a black area with a bright border appears near her waist, and no object is listed in her chart. Select everything you do.",
        "options": {
          "option:rtg-2026:m29:aula-05:i5:a": {
            "label": "Repeat the series using a different field of view",
            "explanation": "Repeating the series or changing the field of view is not your task and will not fix a metal artifact."
          },
          "option:rtg-2026:m29:aula-05:i5:b": {
            "label": "Stop. Tell the imaging professional what you see and where",
            "explanation": "Stopping and describing gives the team both the appearance and exact location."
          },
          "option:rtg-2026:m29:aula-05:i5:c": {
            "label": "Chart \"metal\" as the confirmed cause right away",
            "explanation": "Documenting a confirmed cause belongs to the team, not the student."
          },
          "option:rtg-2026:m29:aula-05:i5:d": {
            "label": "Wait for the team to decide what happens next",
            "explanation": "Waiting prevents running another series before someone authorized decides."
          },
          "option:rtg-2026:m29:aula-05:i5:e": {
            "label": "Question the patient about hiding a metallic item",
            "explanation": "Interrogating the patient is not your role; safety screening belongs to the team."
          }
        }
      },
      "step:rtg-2026:m29:aula-05:fecho": {
        "kind": "presentation",
        "title": "You can recognize three artifacts",
        "body": "Now you recognize faint copies as motion, a signal void with a bright border as metal, and anatomy from the opposite side as wraparound. You also know that unexpected metal calls for stopping and alerting the team.",
        "dialogue": {
          "lines": [
            {
              "text": "Your job is to describe the mark. Naming the cause and deciding next steps belong to the team."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m29:aula-06": {
      "step:rtg-2026:m29:aula-06:abertura": {
        "kind": "presentation",
        "title": "Inside the Scanner Bore",
        "body": "Today you will learn to prepare patients for noise, scan time, and holding still, and relay their concerns to the team.",
        "dialogue": {
          "setting": "Prep room",
          "lines": [
            {
              "text": "Will I be in there a long time? I'm worried I won't be able to lie still.",
              "name": "Ms. Zuleica"
            },
            {
              "text": "I know the knocking noise can be rough, but I'm not sure what I'm allowed to tell her."
            },
            {
              "text": "Share what the team has already instructed and never promise what isn't yours to promise. Everything else goes to the imaging professional."
            }
          ]
        }
      },
      "step:rtg-2026:m29:aula-06:conceito": {
        "kind": "presentation",
        "title": "Noise, holding still, and time",
        "body": "Inside the scanner bore, three things weigh on the patient. The scanner makes loud knocking noises, so the team provides hearing protection. Moving blurs the image, which is why holding still matters. Some people feel closed in inside the bore; the imaging professional sees and hears the patient over the intercom, and the patient can summon the team with the call button. You explain only what the team has already instructed, without promising duration or results. Timing questions go to the imaging professional, and the medical team reviews and shares results.",
        "keyPoints": [
          "Loud noise: hearing protection is provided.",
          "Holding still matters: moving blurs the image.",
          "Scan time and images: you do not promise; the imaging professional answers."
        ]
      },
      "interaction:rtg-2026:m29:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the fundamentals unit, which item does the patient hold in their hand to summon the team during a series?",
        "help": "Think of the item placed within reach of the patient's hand.",
        "feedback": {
          "correct": "The call button stays in the patient's hand so they can summon the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the fundamentals unit, which item does the patient hold in their hand to summon the team during a series?",
        "options": {
          "option:rtg-2026:m29:aula-06:i1:a": {
            "label": "The implant card",
            "explanation": "The implant card is used during screening before entering the room, not to call the team."
          },
          "option:rtg-2026:m29:aula-06:i1:b": {
            "label": "The receiver coil",
            "explanation": "The coil picks up signal and sits near the scanned region; it is not used to call the team."
          },
          "option:rtg-2026:m29:aula-06:i1:c": {
            "label": "The earplugs",
            "explanation": "Earplugs reduce noise, but they do not alert the team. Revisit what goes in the patient's hand."
          },
          "option:rtg-2026:m29:aula-06:i1:d": {
            "label": "The call button",
            "explanation": "The call button stays in the patient's hand so they can summon the team."
          }
        }
      },
      "interaction:rtg-2026:m29:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Comparison: Ms. Zuleica asks why she needs to lie still. On which image did motion make the contours less sharp?",
        "help": "Compare the sharpness of the borders and brain folds in both images.",
        "feedback": {
          "correct": "That is it. On Image B, motion made the contours less sharp.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Ms. Zuleica asks why she needs to lie still. On which image did motion make the contours less sharp?",
        "options": {
          "option:rtg-2026:m29:aula-06:i2:a": {
            "label": "Image A",
            "explanation": "Look closely at the brain outline on both images. On Image B it is more blurred.",
            "imageAlt": "Grayscale sagittal MRI slice of the brain showing cortical folds and internal structures across the cerebral hemisphere."
          },
          "option:rtg-2026:m29:aula-06:i2:b": {
            "label": "Image B",
            "explanation": "That is it. On Image B, motion made the contours less sharp.",
            "imageAlt": "Grayscale sagittal MRI slice of the brain at the same midline level, showing cortical folds and internal structures."
          }
        }
      },
      "interaction:rtg-2026:m29:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Ms. Zuleica feels anxious before her exam. Help her without promising what is not yours to promise.",
        "help": "Answer using what the team has already instructed, without promising what is not yours to promise.",
        "feedback": {
          "correct": "That is it: you explained the noise and the call button, and left scan timing to the imaging professional.",
          "incorrect": "Review the conversation: share only what the team instructed, never promise timing or results, and remind her of the call button."
        },
        "prompt": "Ms. Zuleica feels anxious before her exam. Help her without promising what is not yours to promise.",
        "name": "Ms. Zuleica",
        "turns": {
          "turn:rtg-2026:m29:aula-06:i3:1": {
            "line": "Won't all that noise hurt my ears? People told me the machine is really loud.",
            "options": {
              "option:rtg-2026:m29:aula-06:i3:1a": {
                "label": "It is just a quiet hum you will barely notice, so stay calm.",
                "reply": "Barely notice it? Everyone told me it gets really loud."
              },
              "option:rtg-2026:m29:aula-06:i3:1b": {
                "label": "It can be loud, so the team provides hearing protection.",
                "reply": "Oh, so there are earplugs. That helps me feel calmer."
              },
              "option:rtg-2026:m29:aula-06:i3:1c": {
                "label": "You get used to it in a few minutes, just try to ignore it.",
                "reply": "A few minutes? I'm not sure I can get used to it."
              }
            }
          },
          "turn:rtg-2026:m29:aula-06:i3:2": {
            "line": "And how long will I have to lie still inside there?",
            "options": {
              "option:rtg-2026:m29:aula-06:i3:2a": {
                "label": "I'll ask the imaging professional how long it takes.",
                "reply": "Okay, I'd rather hear it directly from her."
              },
              "option:rtg-2026:m29:aula-06:i3:2b": {
                "label": "Just ten quick minutes, I promise it goes by fast.",
                "reply": "Only ten minutes? I really hope that is true."
              },
              "option:rtg-2026:m29:aula-06:i3:2c": {
                "label": "It depends on you: if you stay still, it ends sooner.",
                "reply": "It depends on me? Now I feel even more nervous."
              }
            }
          },
          "turn:rtg-2026:m29:aula-06:i3:3": {
            "line": "What if I can't stay still anymore?",
            "options": {
              "option:rtg-2026:m29:aula-06:i3:3a": {
                "label": "Hold on until the end, and we can talk afterward.",
                "reply": "Until the end? What if I start feeling sick?"
              },
              "option:rtg-2026:m29:aula-06:i3:3b": {
                "label": "You can move a little; the image fixes itself later.",
                "reply": "So I can move? I thought I had to stay completely still."
              },
              "option:rtg-2026:m29:aula-06:i3:3c": {
                "label": "Press the call button, and the team comes to you.",
                "reply": "Oh, there's a call button. I'll keep a good hold on it."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m29:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each patient concern to what you do, as taught in this lesson.",
        "help": "Separate what you can explain from what needs to go to the team.",
        "feedback": {
          "correct": "That is it: you explain what the team already instructed, and everything else goes to the imaging professional.",
          "incorrect": "Check again: noise has hearing protection, timing belongs to the imaging professional, claustrophobia calls for the call button, and results belong to the team."
        },
        "prompt": "Match each patient concern to what you do, as taught in this lesson.",
        "pairs": {
          "pair:rtg-2026:m29:aula-06:i4:1": {
            "left": "Worry about noise",
            "right": "Explain that hearing protection is provided"
          },
          "pair:rtg-2026:m29:aula-06:i4:2": {
            "left": "Question about scan time",
            "right": "Bring the question to the imaging professional"
          },
          "pair:rtg-2026:m29:aula-06:i4:3": {
            "left": "Fear of enclosed space",
            "right": "Mention the call button and alert the team"
          },
          "pair:rtg-2026:m29:aula-06:i4:4": {
            "left": "Wants to know what images show",
            "right": "Say the responsible team discusses results"
          }
        }
      },
      "interaction:rtg-2026:m29:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: In simulation, Mr. Otavio says it is his first MRI and he felt anxious during a past exam. Judge each statement.",
        "help": "Ask about each statement: is it relaying to the team or making a promise?",
        "feedback": {
          "correct": "You listened, mentioned the call button, and avoided promises that are not yours to make.",
          "incorrect": "Reread the concept: share what the team instructed, bring concerns to the imaging professional, and avoid promises."
        },
        "prompt": "In simulation, Mr. Otavio says it is his first MRI and he felt anxious during a past exam. Judge each statement.",
        "statements": {
          "statement:rtg-2026:m29:aula-06:i5:1": {
            "text": "You listen and alert the imaging professional before starting.",
            "explanation": "True: sharing his anxiety with the team before the series helps them prepare."
          },
          "statement:rtg-2026:m29:aula-06:i5:2": {
            "text": "You guarantee he will not feel any discomfort this time.",
            "explanation": "False: promising zero discomfort is outside your role and may turn out untrue."
          },
          "statement:rtg-2026:m29:aula-06:i5:3": {
            "text": "You remind him the call button alerts the team if he needs help.",
            "explanation": "True: the call button is how he summons the team during the series."
          },
          "statement:rtg-2026:m29:aula-06:i5:4": {
            "text": "You tell him he can move freely because the image fixes itself.",
            "explanation": "False: moving blurs the image, and the scanner does not fix it automatically."
          }
        }
      },
      "step:rtg-2026:m29:aula-06:fecho": {
        "kind": "presentation",
        "title": "You can prepare patients for the bore",
        "body": "Now you know how to explain noise and hearing protection, why holding still matters, and how the call button works, without promising scan time or results. Anything beyond that goes to the imaging professional.",
        "dialogue": {
          "lines": [
            {
              "text": "Preparing a patient means sharing what you know and passing along the rest."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m29:aula-01:c1": {
      "prompt": "In the diagram, the blue tissue has the slow curve on both graphs: it rises slowly on the left and drops slowly on the right. Which pair of times matches it?",
      "options": {
        "option:rtg-2026:m29:aula-01:c1:a": "Long T1 and long T2",
        "option:rtg-2026:m29:aula-01:c1:b": "Short T1 and short T2",
        "option:rtg-2026:m29:aula-01:c1:c": "Long T1 and short T2",
        "option:rtg-2026:m29:aula-01:c1:d": "Short T1 and long T2"
      },
      "feedback": {
        "correct": "Rising slowly means long T1, and dropping slowly means long T2, matching fluid in the diagram.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m29:aula-01:c2": {
      "prompt": "In the diagram, the yellow tissue reaches the plateau early on the left and loses signal early on the right. Which reading matches it?",
      "options": {
        "option:rtg-2026:m29:aula-01:c2:a": "Longer T1 and T2 than the blue tissue",
        "option:rtg-2026:m29:aula-01:c2:b": "Shorter T1 and T2 than the blue tissue",
        "option:rtg-2026:m29:aula-01:c2:c": "Shorter T1 and longer T2 than the blue tissue",
        "option:rtg-2026:m29:aula-01:c2:d": "Longer T1 and shorter T2 than the blue tissue"
      },
      "feedback": {
        "correct": "Fast recovery means short T1 and fast decay means short T2, both shorter than the blue tissue.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m29:aula-02:c1": {
      "prompt": "On the timeline, what does the bracket from the first pulse to the next pulse mark?",
      "options": {
        "option:rtg-2026:m29:aula-02:c1:a": "TE, the interval from the pulse to the echo",
        "option:rtg-2026:m29:aula-02:c1:b": "Tissue T1, the longitudinal recovery time",
        "option:rtg-2026:m29:aula-02:c1:c": "TR, the interval between two pulses",
        "option:rtg-2026:m29:aula-02:c1:d": "The echo duration, from its start to its end"
      },
      "feedback": {
        "correct": "The bracket from one pulse to the next marks TR.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m29:aula-02:c2": {
      "prompt": "On the diagram, Duda measured from the echo to the next pulse and called it TE. What is wrong with that?",
      "options": {
        "option:rtg-2026:m29:aula-02:c2:a": "Nothing: TE measures the time remaining after the echo",
        "option:rtg-2026:m29:aula-02:c2:b": "That gap should be called T1, a tissue relaxation time",
        "option:rtg-2026:m29:aula-02:c2:c": "TE should be measured pulse to pulse, just like TR",
        "option:rtg-2026:m29:aula-02:c2:d": "TE starts at the pulse and ends at the echo center"
      },
      "feedback": {
        "correct": "TE begins at the excitation pulse and ends at the center of the echo, not after it.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m29:aula-03:c1": {
      "prompt": "On a head image, the ventricles are bright and white matter is darker than gray matter. Which weighting matches?",
      "options": {
        "option:rtg-2026:m29:aula-03:c1:a": "T1-weighted, because fluid appears bright",
        "option:rtg-2026:m29:aula-03:c1:b": "T2-weighted, because fluid appears bright",
        "option:rtg-2026:m29:aula-03:c1:c": "Fluid-suppressed, because white matter is dark",
        "option:rtg-2026:m29:aula-03:c1:d": "None: only fat can tell you the weighting"
      },
      "feedback": {
        "correct": "Bright fluid with white matter darker than gray matter matches T2 weighting.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m29:aula-03:c2": {
      "prompt": "On a head image, fluid is dark and scalp fat is bright. What else do you expect if it is T1-weighted?",
      "options": {
        "option:rtg-2026:m29:aula-03:c2:a": "Ventricles as bright as the scalp fat",
        "option:rtg-2026:m29:aula-03:c2:b": "White matter darker than gray matter",
        "option:rtg-2026:m29:aula-03:c2:c": "White matter brighter than gray matter",
        "option:rtg-2026:m29:aula-03:c2:d": "Bright fluid throughout all regions"
      },
      "feedback": {
        "correct": "On T1-weighted images, white matter is brighter than gray matter.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m29:aula-04:c1": {
      "prompt": "On a fat-suppressed image, the fat under the skin appears dark. What does this show?",
      "options": {
        "option:rtg-2026:m29:aula-04:c1:a": "The patient lacks body fat in that area",
        "option:rtg-2026:m29:aula-04:c1:b": "Metal is sitting near the scanned region",
        "option:rtg-2026:m29:aula-04:c1:c": "The patient moved during the acquisition",
        "option:rtg-2026:m29:aula-04:c1:d": "The fat signal was nulled, as expected"
      },
      "feedback": {
        "correct": "Fat suppression nulls the fat signal, making fat appear dark.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m29:aula-04:c2": {
      "prompt": "In which situation can fat suppression fail in a local area?",
      "options": {
        "option:rtg-2026:m29:aula-04:c2:a": "When nearby metal distorts the magnetic field",
        "option:rtg-2026:m29:aula-04:c2:b": "When the patient breathes slowly and calmly",
        "option:rtg-2026:m29:aula-04:c2:c": "When TE is lengthened too much",
        "option:rtg-2026:m29:aula-04:c2:d": "When the coil is well positioned on the patient"
      },
      "feedback": {
        "correct": "Nearby metal distorts the field, so fat suppression can fail in that area.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m29:aula-05:c1": {
      "prompt": "On an abdominal series, a bright shape overlaps the edge of the body with the exact outline of the arm that sat outside the field of view on the other side. What do you describe to the imaging professional?",
      "options": {
        "option:rtg-2026:m29:aula-05:c1:a": "That the patient moved her arm during the series",
        "option:rtg-2026:m29:aula-05:c1:b": "That a metallic object sits right against the body edge",
        "option:rtg-2026:m29:aula-05:c1:c": "That the shape matches the outside arm on the far side",
        "option:rtg-2026:m29:aula-05:c1:d": "Nothing, because that shape is normal abdominal anatomy"
      },
      "feedback": {
        "correct": "Describing the shape and where it comes from points the team to wraparound; the team decides what to do with the series.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m29:aula-05:c2": {
      "prompt": "A series shows an unexpected black spot with a bright, warped border. What do you do first?",
      "options": {
        "option:rtg-2026:m29:aula-05:c2:a": "Repeat the series with a wider field of view",
        "option:rtg-2026:m29:aula-05:c2:b": "Note \"motion artifact\" and continue the exam",
        "option:rtg-2026:m29:aula-05:c2:c": "Ask the patient if they hid something metallic",
        "option:rtg-2026:m29:aula-05:c2:d": "Stop and describe the mark and location to the team"
      },
      "feedback": {
        "correct": "An unexpected metal sign calls for stopping and alerting the team.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m29:aula-06:c1": {
      "prompt": "A patient asks how long the series will take. Which response belongs to you?",
      "options": {
        "option:rtg-2026:m29:aula-06:c1:a": "Say the imaging professional gives the timing and call her",
        "option:rtg-2026:m29:aula-06:c1:b": "Give a rough time estimate to reassure the patient",
        "option:rtg-2026:m29:aula-06:c1:c": "Say it only depends on how still they lie inside",
        "option:rtg-2026:m29:aula-06:c1:d": "Say it is better not to worry about the time"
      },
      "feedback": {
        "correct": "The imaging professional provides the scan timing, and you call her.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m29:aula-06:c2": {
      "prompt": "What does holding still help prevent on an MRI image?",
      "options": {
        "option:rtg-2026:m29:aula-06:c2:a": "The black signal void that metal typically leaves",
        "option:rtg-2026:m29:aula-06:c2:b": "Blurring and faint ghosting copies from motion",
        "option:rtg-2026:m29:aula-06:c2:c": "Wraparound from anatomy outside the field of view",
        "option:rtg-2026:m29:aula-06:c2:d": "The loud knocking noise made during the series"
      },
      "feedback": {
        "correct": "Moving blurs the image and creates faint ghosting copies, and holding still helps prevent both.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m29:aula-01": {
      "hook": "Finish the sentence: if the curve on the graph rises to the top, it shows ...",
      "guided": {
        "prompt": "On a graph, the curve rises toward a plateau. What does it show?",
        "options": {
          "option:rtg-2026:m29:aula-01:rg:a": "Transverse signal loss, described by T2",
          "option:rtg-2026:m29:aula-01:rg:b": "The frequency of the radiofrequency pulse",
          "option:rtg-2026:m29:aula-01:rg:c": "The acoustic noise produced by gradient coils",
          "option:rtg-2026:m29:aula-01:rg:d": "Recovery of longitudinal magnetization (T1)"
        },
        "feedback": {
          "correct": "A rising curve shows longitudinal magnetization recovery, whose time constant is T1.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "An article claims, \"The longer the T2, the faster the signal disappears.\" Which correction aligns the sentence with this lesson?",
        "options": {
          "option:rtg-2026:m29:aula-01:rt:a": "The longer the T2, the faster the tissue recovers",
          "option:rtg-2026:m29:aula-01:rt:b": "The longer the T1, the faster the signal disappears",
          "option:rtg-2026:m29:aula-01:rt:c": "The longer the T2, the slower the signal disappears",
          "option:rtg-2026:m29:aula-01:rt:d": "The sentence is accurate as written"
        },
        "feedback": {
          "correct": "A long T2 means a slow-dropping curve, so transverse signal lasts longer.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m29:aula-02": {
      "hook": "Finish the sentence: TE starts at the pulse and ends at the ...",
      "guided": {
        "prompt": "Which point on the timeline closes TE?",
        "options": {
          "option:rtg-2026:m29:aula-02:rg:a": "The next excitation pulse",
          "option:rtg-2026:m29:aula-02:rg:b": "The center of the echo",
          "option:rtg-2026:m29:aula-02:rg:c": "The first excitation pulse",
          "option:rtg-2026:m29:aula-02:rg:d": "The end of the recovery plateau"
        },
        "feedback": {
          "correct": "TE runs from the pulse to the center of the echo.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A classmate says, \"If the echo arrives later after the pulse, the interval that increases is TR.\" Which correction fits?",
        "options": {
          "option:rtg-2026:m29:aula-02:rt:a": "TE increases; TR still spans pulse to pulse",
          "option:rtg-2026:m29:aula-02:rt:b": "Nothing: a later echo means TR increases",
          "option:rtg-2026:m29:aula-02:rt:c": "T1 increases because tissue recovers more slowly",
          "option:rtg-2026:m29:aula-02:rt:d": "Both TE and TR increase by the exact same amount"
        },
        "feedback": {
          "correct": "A later echo lengthens the pulse-to-echo interval, TE. TR still runs from pulse to pulse.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m29:aula-03": {
      "hook": "Finish the sentence: on a T2-weighted image, fluid in the ventricles appears ...",
      "guided": {
        "prompt": "How does ventricular fluid appear on a T2-weighted image?",
        "options": {
          "option:rtg-2026:m29:aula-03:rg:a": "Bright, shining clearly",
          "option:rtg-2026:m29:aula-03:rg:b": "Dark, just like on T1",
          "option:rtg-2026:m29:aula-03:rg:c": "Missing from the image",
          "option:rtg-2026:m29:aula-03:rg:d": "The same shade as gray matter"
        },
        "feedback": {
          "correct": "On a T2-weighted image, fluid appears bright.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "On a spine slice, fluid inside the spinal canal appears bright. Which weighting matches?",
        "options": {
          "option:rtg-2026:m29:aula-03:rt:a": "T1-weighted, which makes fluid bright",
          "option:rtg-2026:m29:aula-03:rt:b": "Fluid-suppressed, which makes fluid bright",
          "option:rtg-2026:m29:aula-03:rt:c": "Impossible to tell: each body region changes the rule",
          "option:rtg-2026:m29:aula-03:rt:d": "T2-weighted, which makes fluid bright"
        },
        "feedback": {
          "correct": "Bright fluid matches T2 weighting.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m29:aula-04": {
      "hook": "Finish the sentence: with fat suppression, fat under the skin turns ...",
      "guided": {
        "prompt": "How does fat under the skin appear on a fat-suppressed image?",
        "options": {
          "option:rtg-2026:m29:aula-04:rg:a": "Brighter than on the unsuppressed image",
          "option:rtg-2026:m29:aula-04:rg:b": "Duplicated on the opposite side of the image",
          "option:rtg-2026:m29:aula-04:rg:c": "Dark, because its signal was nulled",
          "option:rtg-2026:m29:aula-04:rg:d": "Unchanged compared with the unsuppressed image"
        },
        "feedback": {
          "correct": "Fat suppression nulls the fat signal, so fat turns dark.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In another body region, on a fat-suppressed series, a bright band of fat sits right next to a clip. What should you describe to the team?",
        "options": {
          "option:rtg-2026:m29:aula-04:rt:a": "That the patient gained fat in that area",
          "option:rtg-2026:m29:aula-04:rt:b": "The bright band, the clip, and possible failure",
          "option:rtg-2026:m29:aula-04:rt:c": "That the clip is safe because the image came out",
          "option:rtg-2026:m29:aula-04:rt:d": "That the series must be repeated with a new setting"
        },
        "feedback": {
          "correct": "Describing the band, the clip, and the likely failed suppression gives the team what it needs.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m29:aula-05": {
      "hook": "Finish the sentence: next to the signal void caused by metal, the border looks ...",
      "guided": {
        "prompt": "Around a metal artifact, how does the border next to the signal void appear?",
        "options": {
          "option:rtg-2026:m29:aula-05:rg:a": "Dark and straight, matching the signal void",
          "option:rtg-2026:m29:aula-05:rg:b": "Bright and warped, with signal pile-up",
          "option:rtg-2026:m29:aula-05:rg:c": "Repeated in faint copies across the slice",
          "option:rtg-2026:m29:aula-05:rg:d": "Shifted onto the opposite edge of the image"
        },
        "feedback": {
          "correct": "Metal removes signal in one spot and piles it up nearby, making the border bright and warped.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A handout says, \"Ghosting on an MRI means metal inside the patient's body.\" Which correction matches this lesson?",
        "options": {
          "option:rtg-2026:m29:aula-05:rt:a": "Nothing: ghosting and metal are the same artifact",
          "option:rtg-2026:m29:aula-05:rt:b": "Ghosting matches wraparound, rather than metal",
          "option:rtg-2026:m29:aula-05:rt:c": "Ghosting comes from motion; metal leaves a signal void",
          "option:rtg-2026:m29:aula-05:rt:d": "Ghosting always proves the patient has an implant"
        },
        "feedback": {
          "correct": "Ghosting comes from motion. Metal leaves a signal void with distortion.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m29:aula-06": {
      "hook": "Finish the sentence: if a patient feels uneasy in an enclosed space, they can summon the team using the ...",
      "guided": {
        "prompt": "A patient says they feel anxious in tight spaces. How can they summon the team during the series?",
        "options": {
          "option:rtg-2026:m29:aula-06:rg:a": "The earplugs, which muffle the loud noise",
          "option:rtg-2026:m29:aula-06:rg:b": "The coil, which sits close to the body",
          "option:rtg-2026:m29:aula-06:rg:c": "The call button, kept right in their hand",
          "option:rtg-2026:m29:aula-06:rg:d": "The room door, which they can push open"
        },
        "feedback": {
          "correct": "The call button in the patient's hand summons the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In simulation, a child asks whether the MRI will hurt. Which response belongs to you?",
        "options": {
          "option:rtg-2026:m29:aula-06:rt:a": "Guarantee it will not hurt at all so they relax",
          "option:rtg-2026:m29:aula-06:rt:b": "Tell them they need to be brave and hold still",
          "option:rtg-2026:m29:aula-06:rt:c": "Reply that it depends on what their image shows",
          "option:rtg-2026:m29:aula-06:rt:d": "Explain what you know. Ask the imaging professional."
        },
        "feedback": {
          "correct": "Sharing what you know and bringing the rest to the imaging professional is your role.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
