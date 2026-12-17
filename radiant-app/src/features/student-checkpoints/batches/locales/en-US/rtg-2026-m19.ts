// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M19_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m19",
  "unitId": "unit:rtg-2026:m19",
  "contentVersion": "rtg-2026-m19-v1",
  "locale": "en-US",
  "materialSha256": "a48cc6ae810c56744bf076a21539ccee0326585461a21a568785593328f0aa74",
  "presentation": {
    "title": "Electricity, X-Ray Tube, and Generator",
    "description": "Look inside the unit: where high voltage comes from, what the filament and anode do inside the x-ray tube, what the spectrum shows, and how to care for the tube.",
    "unitTitle": "Electricity, X-Ray Tube, and Generator",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Electricity, X-Ray Tube, and Generator."
    }
  },
  "activities": {
    "activity:rtg-2026:m19:aula-01": {
      "step:rtg-2026:m19:aula-01:abertura": {
        "kind": "presentation",
        "title": "From Line Power to Tube",
        "body": "Today you will learn to name the generator blocks and explain what each one does between line power and the x-ray tube.",
        "dialogue": {
          "setting": "Teaching equipment lab",
          "lines": [
            {
              "text": "I opened the generator diagram and it looks like a subway map. Where does the power even enter?"
            },
            {
              "text": "From the main line, just like a wall outlet. Everything else prepares that power for the tube."
            },
            {
              "text": "Want to follow the wire, block by block?"
            }
          ]
        }
      },
      "step:rtg-2026:m19:aula-01:conceito": {
        "kind": "presentation",
        "title": "From line power to x-ray tube",
        "body": "Line power delivers relatively low alternating voltage. The high-voltage transformer steps it up because its secondary coil has more turns than its primary. Next, the rectifier, a diode bridge, keeps current flowing in one direction only. Only then does high voltage reach the x-ray tube, between cathode and anode. A second, smaller transformer supplies the filament with the current that heats it. The sequence taught in this lesson is: line power, high-voltage transformer, rectifier, tube. This diagram is simplified: a real generator contains additional stages.",
        "keyPoints": [
          "The high-voltage transformer steps up alternating voltage.",
          "The rectifier keeps current flowing in one direction.",
          "A smaller transformer powers the filament."
        ]
      },
      "interaction:rtg-2026:m19:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In M03 you saw that a transformer depends on a changing magnetic field. What kind of voltage must its primary coil receive?",
        "help": "Think about what makes the magnetic field change over time.",
        "feedback": {
          "correct": "Exactly: alternating voltage changes continuously, and the changing field induces voltage in the secondary.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In M03 you saw that a transformer depends on a changing magnetic field. What kind of voltage must its primary coil receive?",
        "options": {
          "option:rtg-2026:m19:aula-01:i1:a": {
            "label": "Steady direct voltage, like the output of a battery",
            "explanation": "With steady voltage the magnetic field does not change, so no voltage is induced in the secondary."
          },
          "option:rtg-2026:m19:aula-01:i1:b": {
            "label": "Alternating voltage, which makes the field change",
            "explanation": "Exactly: alternating voltage changes continuously, and the changing field induces voltage in the secondary."
          },
          "option:rtg-2026:m19:aula-01:i1:c": {
            "label": "Any type of voltage, as long as it is high enough",
            "explanation": "Amplitude alone is not enough: inducing voltage in the secondary requires a changing field, not just high voltage."
          },
          "option:rtg-2026:m19:aula-01:i1:d": {
            "label": "Zero voltage, since the field does all the work",
            "explanation": "Without voltage on the primary there is no current or magnetic field, so nothing is induced in the secondary."
          }
        }
      },
      "interaction:rtg-2026:m19:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the path of electrical power through the generator in the order taught in this lesson.",
        "help": "Start with what enters the generator and end with the component that uses high voltage.",
        "feedback": {
          "correct": "That is it: from line power to the tube, each block prepares power for the next.",
          "incorrect": "Reread the concept: voltage is stepped up before it is rectified, and only then reaches the tube."
        },
        "prompt": "Put the path of electrical power through the generator in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:m19:aula-01:i2:1": "Line power delivers low alternating voltage",
          "item:rtg-2026:m19:aula-01:i2:2": "The high-voltage transformer steps up the voltage",
          "item:rtg-2026:m19:aula-01:i2:4": "The x-ray tube receives high voltage across cathode and anode",
          "item:rtg-2026:m19:aula-01:i2:3": "The rectifier keeps current flowing in one direction"
        }
      },
      "interaction:rtg-2026:m19:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label the five generator blocks by tapping a tag and then the matching point.",
        "help": "Follow the wire from line power, moving left to right.",
        "feedback": {
          "correct": "Nice work: you identified all five generator blocks by their position in the diagram.",
          "incorrect": "At least one block is in the wrong spot: follow the path from line power to the tube and check the smaller block below."
        },
        "prompt": "Label the five generator blocks by tapping a tag and then the matching point.",
        "points": {
          "point:rtg-2026:m19:aula-01:i3:1": "on the left, the circle with a wave inside",
          "point:rtg-2026:m19:aula-01:i3:2": "top left, two coils with more turns on the right",
          "point:rtg-2026:m19:aula-01:i3:3": "top center, the diamond with four arrows",
          "point:rtg-2026:m19:aula-01:i3:4": "on the right, the capsule with a wavy line and plate",
          "point:rtg-2026:m19:aula-01:i3:5": "at the bottom, the small pair of coils with few turns"
        },
        "labels": {
          "label:rtg-2026:m19:aula-01:i3:3": "Rectifier",
          "label:rtg-2026:m19:aula-01:i3:2": "High-voltage transformer",
          "label:rtg-2026:m19:aula-01:i3:4": "X-ray tube",
          "label:rtg-2026:m19:aula-01:i3:5": "Filament transformer",
          "label:rtg-2026:m19:aula-01:i3:1": "Line power",
          "label:rtg-2026:m19:aula-01:i3:6": "Collimator"
        }
      },
      "interaction:rtg-2026:m19:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each generator block to its job.",
        "help": "Check which block comes first in the path and what it does to the voltage.",
        "feedback": {
          "correct": "Nicely matched: each block has one specific job, and together they power the tube.",
          "incorrect": "One or more pairs are swapped: recall which block steps up voltage, which controls direction, and which feeds the filament."
        },
        "prompt": "Match each generator block to its job.",
        "pairs": {
          "pair:rtg-2026:m19:aula-01:i4:1": {
            "left": "Line power",
            "right": "Supplies the starting alternating voltage"
          },
          "pair:rtg-2026:m19:aula-01:i4:2": {
            "left": "High-voltage transformer",
            "right": "Steps up the alternating voltage"
          },
          "pair:rtg-2026:m19:aula-01:i4:3": {
            "left": "Rectifier",
            "right": "Keeps current flowing in one direction"
          },
          "pair:rtg-2026:m19:aula-01:i4:4": {
            "left": "Filament transformer",
            "right": "Supplies the filament with heating current"
          }
        }
      },
      "interaction:rtg-2026:m19:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: In a teaching diagram, the generator has no rectifier. Judge each statement.",
        "help": "Recall which block controls current direction and which feeds only the filament.",
        "feedback": {
          "correct": "Good job: you kept each block's role straight even with one block missing.",
          "incorrect": "Reread the concept: the high-voltage transformer steps up, the diode bridge rectifies, and the smaller transformer heats the filament."
        },
        "prompt": "In a teaching diagram, the generator has no rectifier. Judge each statement.",
        "statements": {
          "statement:rtg-2026:m19:aula-01:i5:1": {
            "text": "Without the rectifier, voltage across the tube keeps reversing direction.",
            "explanation": "True: the transformer only steps up alternating voltage; the diode bridge is what keeps it in one direction."
          },
          "statement:rtg-2026:m19:aula-01:i5:2": {
            "text": "The filament transformer takes over stepping up the tube voltage.",
            "explanation": "False: the smaller transformer only feeds the filament; the high-voltage transformer steps up tube voltage."
          },
          "statement:rtg-2026:m19:aula-01:i5:3": {
            "text": "The filament is still supplied by the smaller transformer.",
            "explanation": "True: in this diagram the smaller transformer connects to line power and heats the filament without going through the rectifier."
          },
          "statement:rtg-2026:m19:aula-01:i5:4": {
            "text": "Line power already delivers the high voltage the x-ray tube uses.",
            "explanation": "False: line power delivers much lower voltage; the high-voltage transformer steps it up before the tube."
          }
        }
      },
      "step:rtg-2026:m19:aula-01:fecho": {
        "kind": "presentation",
        "title": "You can read the generator",
        "body": "You can now name the generator blocks in order (line power, high-voltage transformer, rectifier, and x-ray tube) and explain each one's role, including the smaller filament transformer.",
        "dialogue": {
          "lines": [
            {
              "text": "This map will come back in every upcoming lesson. Keep the order in mind."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m19:aula-02": {
      "step:rtg-2026:m19:aula-02:abertura": {
        "kind": "presentation",
        "title": "Step Up and Rectify",
        "body": "Today you will learn to explain why voltage is stepped up and rectified and what voltage ripple shows.",
        "dialogue": {
          "setting": "Lab bench with teaching oscilloscope",
          "lines": [
            {
              "text": "The screen shows three stacked waveforms. Which one is the voltage that actually reaches the tube?"
            },
            {
              "text": "It depends on the generator. Each trace shows one stage along the path, and the difference between them has a name."
            },
            {
              "text": "Ready to read what each waveform is telling us?"
            }
          ]
        }
      },
      "step:rtg-2026:m19:aula-02:conceito": {
        "kind": "presentation",
        "title": "Step up, rectify, and smooth",
        "body": "A transformer works only with alternating voltage, which reverses direction every half-cycle, and steps it up using the turns ratio. The diode bridge rectifies it: it flips the inverted half-cycle so voltage flows one way, though it still drops to zero each half-cycle. Ripple measures how much voltage fluctuates between peaks and valleys. High-frequency generators reduce ripple, keeping voltage nearly constant. Time runs horizontally; voltage runs vertically.",
        "keyPoints": [
          "Rectification keeps voltage flowing in one direction.",
          "Ripple is how much the voltage fluctuates.",
          "High-frequency generator: very low ripple."
        ]
      },
      "interaction:rtg-2026:m19:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous lesson, which generator block comes right before the rectifier?",
        "help": "Recall the order: line power, transformer, rectifier, tube.",
        "feedback": {
          "correct": "Right: voltage is stepped up first and rectified right after.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous lesson, which generator block comes right before the rectifier?",
        "options": {
          "option:rtg-2026:m19:aula-02:i1:a": {
            "label": "The high-voltage transformer",
            "explanation": "Right: voltage is stepped up first and rectified right after."
          },
          "option:rtg-2026:m19:aula-02:i1:b": {
            "label": "The incoming line power",
            "explanation": "The high-voltage transformer sits between line power and the rectifier."
          },
          "option:rtg-2026:m19:aula-02:i1:c": {
            "label": "The x-ray tube assembly",
            "explanation": "The tube is the final block: it receives voltage that is already rectified."
          },
          "option:rtg-2026:m19:aula-02:i1:d": {
            "label": "The filament transformer",
            "explanation": "That smaller block feeds the filament and is not in the high-voltage path."
          }
        }
      },
      "interaction:rtg-2026:m19:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the sentence about generator voltage using words from the bank.",
        "help": "One word is about voltage direction, and the other is about how much it fluctuates.",
        "feedback": {
          "correct": "Exactly: rectifying keeps one direction, and ripple measures the fluctuation.",
          "incorrect": "Think about what the diode bridge does to voltage direction and the term for how much voltage fluctuates."
        },
        "prompt": "Complete the sentence about generator voltage using words from the bank.",
        "segments": [
          "The diode bridge ",
          " alternating voltage, and ",
          " measures how much the voltage fluctuates."
        ],
        "tokens": {
          "token:rtg-2026:m19:aula-02:i2:5": "frequency",
          "token:rtg-2026:m19:aula-02:i2:3": "raises",
          "token:rtg-2026:m19:aula-02:i2:2": "ripple",
          "token:rtg-2026:m19:aula-02:i2:1": "rectifies",
          "token:rtg-2026:m19:aula-02:i2:4": "windings"
        }
      },
      "interaction:rtg-2026:m19:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about the voltage reaching the x-ray tube.",
        "help": "For each statement, ask whether it describes voltage direction or how much voltage fluctuates.",
        "feedback": {
          "correct": "Great job: you separated stepping up, rectifying, and reducing ripple.",
          "incorrect": "Reread the concept: the transformer steps up, the diode bridge rectifies, and the generator type determines how much ripple remains."
        },
        "prompt": "Judge each statement about the voltage reaching the x-ray tube.",
        "statements": {
          "statement:rtg-2026:m19:aula-02:i3:1": {
            "text": "With high ripple, voltage swings more between peaks and valleys.",
            "explanation": "True: ripple is that exact fluctuation between peaks and valleys."
          },
          "statement:rtg-2026:m19:aula-02:i3:2": {
            "text": "Full-wave rectification eliminates all voltage ripple completely.",
            "explanation": "False: flipping the negative half-cycle keeps one direction, but voltage still drops to zero each half-cycle."
          },
          "statement:rtg-2026:m19:aula-02:i3:3": {
            "text": "The diode bridge steps up the alternating voltage from the line.",
            "explanation": "False: the transformer steps up voltage using its turns ratio; the diode bridge only keeps one direction."
          },
          "statement:rtg-2026:m19:aula-02:i3:4": {
            "text": "Some generators deliver nearly constant voltage with low ripple.",
            "explanation": "True: high-frequency generators, for example, keep voltage nearly constant with small ripple."
          }
        }
      },
      "interaction:rtg-2026:m19:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each waveform or term to what it shows.",
        "help": "Check voltage direction first, then whether the trace drops to zero.",
        "feedback": {
          "correct": "Spot on: you read what each waveform and term represents.",
          "incorrect": "One or more pairs are swapped: check which trace reverses direction and which drops to zero."
        },
        "prompt": "Match each waveform or term to what it shows.",
        "pairs": {
          "pair:rtg-2026:m19:aula-02:i4:1": {
            "left": "Alternating wave",
            "right": "Reverses direction every half-cycle"
          },
          "pair:rtg-2026:m19:aula-02:i4:2": {
            "left": "Full-wave rectified trace",
            "right": "One direction only, dropping to zero each half-cycle"
          },
          "pair:rtg-2026:m19:aula-02:i4:3": {
            "left": "Nearly constant voltage",
            "right": "One direction with very small ripple"
          },
          "pair:rtg-2026:m19:aula-02:i4:4": {
            "left": "Voltage ripple",
            "right": "How much voltage fluctuates between peaks and valleys"
          }
        }
      },
      "interaction:rtg-2026:m19:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Two teaching generators have the same peak voltage. Generator A has high ripple and Generator B has low ripple. Which statement holds?",
        "help": "Remember what low ripple looks like on the waveform.",
        "feedback": {
          "correct": "Exactly: low ripple means voltage stays nearly constant, close to its peak value.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Two teaching generators have the same peak voltage. Generator A has high ripple and Generator B has low ripple. Which statement holds?",
        "options": {
          "option:rtg-2026:m19:aula-02:i5:a": {
            "label": "In A, voltage stays steadier throughout the exposure.",
            "explanation": "It is the opposite: high ripple means wider swings, so voltage is less steady."
          },
          "option:rtg-2026:m19:aula-02:i5:b": {
            "label": "Both have the same voltage at every instant since peaks match.",
            "explanation": "Matching peaks do not make the rest of the trace equal: swings between peaks and valleys differ."
          },
          "option:rtg-2026:m19:aula-02:i5:c": {
            "label": "In B, voltage stays closer to peak during the exposure.",
            "explanation": "Exactly: low ripple means voltage stays nearly constant, close to its peak value."
          },
          "option:rtg-2026:m19:aula-02:i5:d": {
            "label": "B has less ripple because its transformer has fewer turns.",
            "explanation": "The turns ratio sets the stepped-up voltage value, not ripple, which depends on rectification and generator design."
          }
        }
      },
      "step:rtg-2026:m19:aula-02:fecho": {
        "kind": "presentation",
        "title": "You can explain rectification",
        "body": "You can now explain why voltage is stepped up and rectified, read all three waveforms, and describe what voltage ripple is and which generator design reduces it.",
        "dialogue": {
          "lines": [
            {
              "text": "In the imaging room, that is what sets a heavily fluctuating generator apart from a steadier one."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m19:aula-03": {
      "step:rtg-2026:m19:aula-03:abertura": {
        "kind": "presentation",
        "title": "The Cathode",
        "body": "Today you will learn to connect the heated filament to electron emission and x-ray tube current.",
        "dialogue": {
          "setting": "Teaching lab",
          "lines": [
            {
              "text": "If high voltage is what pushes the electrons, why does the tube even need a filament?"
            },
            {
              "text": "High voltage can only push electrons that have already left the cathode. Something has to free them first."
            },
            {
              "text": "What frees them, and how does that tie into tube current?"
            }
          ]
        }
      },
      "step:rtg-2026:m19:aula-03:conceito": {
        "kind": "presentation",
        "title": "From filament to tube current",
        "body": "The cathode contains a tungsten filament. Current from the filament transformer heats it, and the hot wire releases electrons through thermionic emission. High voltage between cathode and anode accelerates those electrons toward the target. Tube current, measured in mA, is this flow of electrons. A hotter filament releases more electrons, increasing tube current. Without a heated filament, high voltage has no electrons to accelerate.",
        "keyPoints": [
          "The heated filament releases the electrons.",
          "High voltage accelerates the released electrons.",
          "Hotter filament means higher tube current."
        ]
      },
      "interaction:rtg-2026:m19:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the first lesson, you saw a smaller transformer connected to the filament. What does it deliver to the filament?",
        "help": "Think about what the smaller transformer powers.",
        "feedback": {
          "correct": "Right: current from the smaller transformer heats the filament.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the first lesson, you saw a smaller transformer connected to the filament. What does it deliver to the filament?",
        "options": {
          "option:rtg-2026:m19:aula-03:i1:a": {
            "label": "High voltage that accelerates electrons",
            "explanation": "High voltage across the tube comes from the high-voltage transformer and rectifier."
          },
          "option:rtg-2026:m19:aula-03:i1:b": {
            "label": "X-rays that exit through the window",
            "explanation": "X-rays are produced at the anode, not supplied by the filament transformer."
          },
          "option:rtg-2026:m19:aula-03:i1:c": {
            "label": "Current that heats the filament wire",
            "explanation": "Right: current from the smaller transformer heats the filament."
          },
          "option:rtg-2026:m19:aula-03:i1:d": {
            "label": "Alternating voltage stepped to maximum",
            "explanation": "The high-voltage transformer steps up voltage, not the smaller filament transformer."
          }
        }
      },
      "interaction:rtg-2026:m19:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label the parts of the x-ray tube by tapping a tag and then the matching point.",
        "help": "Start with the part that releases the electrons.",
        "feedback": {
          "correct": "Nice work: you located the cathode, anode, exit window, and glass envelope.",
          "incorrect": "At least one part is in the wrong spot: the cathode is where electrons leave, and the beam leaves through the exit window."
        },
        "prompt": "Label the parts of the x-ray tube by tapping a tag and then the matching point.",
        "points": {
          "point:rtg-2026:m19:aula-03:i2:1": "on the left, the coil inside the cup",
          "point:rtg-2026:m19:aula-03:i2:2": "on the right, the angled disk attached to a stem",
          "point:rtg-2026:m19:aula-03:i2:3": "at the bottom, the round opening where the beam exits",
          "point:rtg-2026:m19:aula-03:i2:4": "the curved outer wall enclosing the entire assembly"
        },
        "labels": {
          "label:rtg-2026:m19:aula-03:i2:5": "Collimator",
          "label:rtg-2026:m19:aula-03:i2:1": "Cathode with filament",
          "label:rtg-2026:m19:aula-03:i2:2": "Anode",
          "label:rtg-2026:m19:aula-03:i2:4": "Glass envelope",
          "label:rtg-2026:m19:aula-03:i2:3": "Exit window"
        }
      },
      "interaction:rtg-2026:m19:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each cathode-side quantity to what it is or does in the tube.",
        "help": "There are two currents here: ask where each one comes from and where it flows.",
        "feedback": {
          "correct": "Well done: you separated the two currents, tube voltage, and the effect of a hotter filament.",
          "incorrect": "One or more pairs are swapped: filament current only heats the wire, while tube current is the electron stream to the anode."
        },
        "prompt": "Match each cathode-side quantity to what it is or does in the tube.",
        "pairs": {
          "pair:rtg-2026:m19:aula-03:i3:1": {
            "left": "Filament current",
            "right": "Comes from the smaller transformer and heats the wire"
          },
          "pair:rtg-2026:m19:aula-03:i3:2": {
            "left": "Tube current, in mA",
            "right": "Electrons crossing from cathode to anode"
          },
          "pair:rtg-2026:m19:aula-03:i3:3": {
            "left": "Tube voltage, in kVp",
            "right": "Comes from the high-voltage transformer and accelerates electrons"
          },
          "pair:rtg-2026:m19:aula-03:i3:4": {
            "left": "Hotter filament",
            "right": "More electrons released from the wire"
          }
        }
      },
      "interaction:rtg-2026:m19:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about the cathode.",
        "help": "Ask which part does each job: heating, releasing, or accelerating.",
        "feedback": {
          "correct": "Spot on: you separated what heats, what releases, and what accelerates.",
          "incorrect": "Reread the concept: the filament heats using its own current, and high voltage pushes only already freed electrons."
        },
        "prompt": "Judge each statement about the cathode.",
        "statements": {
          "statement:rtg-2026:m19:aula-03:i4:1": {
            "text": "High voltage across the tube is what heats the cathode filament.",
            "explanation": "False: the filament is heated by current from the smaller transformer; high voltage only accelerates freed electrons."
          },
          "statement:rtg-2026:m19:aula-03:i4:2": {
            "text": "A hotter filament frees more electrons, raising tube current.",
            "explanation": "True: more released electrons mean a larger electron stream from cathode to anode."
          },
          "statement:rtg-2026:m19:aula-03:i4:3": {
            "text": "The filament releases electrons before high voltage accelerates them.",
            "explanation": "True: first the heated wire releases electrons, then high voltage accelerates them."
          }
        }
      },
      "interaction:rtg-2026:m19:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In a schematic on paper, the filament transformer is turned off while high voltage stays applied. What does the schematic predict for tube current?",
        "help": "Think about what releases electrons before they can be accelerated.",
        "feedback": {
          "correct": "Right: without freed electrons, high voltage has nothing to accelerate.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In a schematic on paper, the filament transformer is turned off while high voltage stays applied. What does the schematic predict for tube current?",
        "options": {
          "option:rtg-2026:m19:aula-03:i5:a": {
            "label": "It rises, since high voltage alone controls electrons",
            "explanation": "High voltage accelerates electrons, but only a hot filament releases them."
          },
          "option:rtg-2026:m19:aula-03:i5:b": {
            "label": "It stays unchanged, since high voltage supplies electrons",
            "explanation": "High voltage does not create electrons: it accelerates the ones freed by the filament."
          },
          "option:rtg-2026:m19:aula-03:i5:c": {
            "label": "It reverses direction, as the anode acts as a cathode",
            "explanation": "The anode does not emit electrons: without a hot filament, tube current simply drops."
          },
          "option:rtg-2026:m19:aula-03:i5:d": {
            "label": "It drops, since a cold filament releases no electrons",
            "explanation": "Right: without freed electrons, high voltage has nothing to accelerate."
          }
        }
      },
      "step:rtg-2026:m19:aula-03:fecho": {
        "kind": "presentation",
        "title": "You linked filament and current",
        "body": "You can now explain that the heated filament releases electrons, high voltage accelerates them, and tube current in mA is that flow of electrons between cathode and anode.",
        "dialogue": {
          "lines": [
            {
              "text": "A hot filament and high voltage work as a pair. Without either one, the tube produces no beam."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m19:aula-04": {
      "step:rtg-2026:m19:aula-04:abertura": {
        "kind": "presentation",
        "title": "The Anode and Heat",
        "body": "Today you will learn to explain why the anode rotates and how focal spot size relates to heat.",
        "dialogue": {
          "setting": "Teaching control room",
          "lines": [
            {
              "text": "I saw in the drawing that the disk spins, even though the electron beam stays still. Why bother spinning it?"
            },
            {
              "text": "Think about what happens to a single tiny spot that takes heat nonstop."
            },
            {
              "text": "Can we compare one fixed point with an entire ring?"
            }
          ]
        }
      },
      "step:rtg-2026:m19:aula-04:conceito": {
        "kind": "presentation",
        "title": "The rotating disk and focal spot",
        "body": "Electrons strike a ring-shaped focal track along the edge of a tungsten disk. Nearly all their energy turns into heat, and only a tiny fraction becomes x-rays. Because the disk rotates, fresh sections of the track pass under the beam, spreading heat around the ring instead of one spot. The impact zone is the focal spot. A smaller focal spot concentrates the same energy into a smaller area, increasing local heat.",
        "keyPoints": [
          "Nearly all electron energy turns into heat.",
          "The disk rotates to spread heat around the ring.",
          "Smaller focal spot means more concentrated heat."
        ]
      },
      "interaction:rtg-2026:m19:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the cathode lesson, what accelerates electrons toward the anode?",
        "help": "Recall what pushes the electrons after they are released.",
        "feedback": {
          "correct": "Right: high voltage accelerates the electrons released by the filament.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the cathode lesson, what accelerates electrons toward the anode?",
        "options": {
          "option:rtg-2026:m19:aula-04:i1:a": {
            "label": "The current that heats the filament",
            "explanation": "That current only heats the wire so it can release electrons."
          },
          "option:rtg-2026:m19:aula-04:i1:b": {
            "label": "The spinning of the anode disk",
            "explanation": "The disk spins to spread heat, not to accelerate electrons."
          },
          "option:rtg-2026:m19:aula-04:i1:c": {
            "label": "The voltage ripple in the circuit",
            "explanation": "Ripple is voltage fluctuation, not what drives electrons across the tube."
          },
          "option:rtg-2026:m19:aula-04:i1:d": {
            "label": "High voltage across cathode and anode",
            "explanation": "Right: high voltage accelerates the electrons released by the filament."
          }
        }
      },
      "interaction:rtg-2026:m19:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each condition by what it does to heat on the anode track.",
        "help": "Think about the size of the track area receiving the same energy.",
        "feedback": {
          "correct": "Nicely sorted: spinning the disk and using a larger impact area spread heat; a smaller area or fixed point concentrates it.",
          "incorrect": "For each card, ask whether the energy lands on a larger or smaller area of the track."
        },
        "prompt": "Sort each condition by what it does to heat on the anode track.",
        "categories": {
          "group:rtg-2026:m19:aula-04:i2:a": "Spreads heat",
          "group:rtg-2026:m19:aula-04:i2:b": "Concentrates heat"
        },
        "items": {
          "item:rtg-2026:m19:aula-04:i2:2": "Smaller focal spot",
          "item:rtg-2026:m19:aula-04:i2:3": "Larger focal spot",
          "item:rtg-2026:m19:aula-04:i2:1": "Anode disk spinning under the beam",
          "item:rtg-2026:m19:aula-04:i2:4": "Electrons striking the same fixed spot on the track"
        }
      },
      "interaction:rtg-2026:m19:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Rapid round: Answer true or false for each statement about the anode.",
        "help": "Read each statement carefully: ask if it is about energy, the disk, or the focal spot.",
        "feedback": {
          "correct": "Well done: you kept energy conversion, disk rotation, and focal spot size clear.",
          "incorrect": "Review the concept: nearly all energy turns into heat, the disk spreads it, and a smaller focal spot concentrates it."
        },
        "prompt": "Answer true or false for each statement about the anode.",
        "statements": {
          "statement:rtg-2026:m19:aula-04:i3:1": {
            "text": "The disk rotates to spread heat around a ring instead of one point.",
            "explanation": "True: fresh sections of the track pass under the beam, distributing heat around the ring."
          },
          "statement:rtg-2026:m19:aula-04:i3:2": {
            "text": "The electron beam rotates right along with the anode disk.",
            "explanation": "False: the electron beam stays fixed inside the tube while the disk spins underneath it."
          },
          "statement:rtg-2026:m19:aula-04:i3:3": {
            "text": "Nearly all the energy of electrons hitting the target becomes heat.",
            "explanation": "True: only a tiny fraction becomes x-rays; the rest heats the anode."
          },
          "statement:rtg-2026:m19:aula-04:i3:4": {
            "text": "The focal spot is the area on the track where electrons strike.",
            "explanation": "True: that is where electrons brake and where the x-ray beam originates."
          },
          "statement:rtg-2026:m19:aula-04:i3:5": {
            "text": "Most electron energy leaves through the exit window as x-rays.",
            "explanation": "False: most energy turns into heat at the anode; x-rays carry only a small fraction."
          },
          "statement:rtg-2026:m19:aula-04:i3:6": {
            "text": "A smaller focal spot concentrates heat into a smaller area.",
            "explanation": "True: the same energy hits a smaller patch of the track, making heat more concentrated."
          },
          "statement:rtg-2026:m19:aula-04:i3:7": {
            "text": "Once the disk rotates, tube heating no longer matters at all.",
            "explanation": "False: rotation spreads heat but does not remove it; tube warm-up and heat limits still follow manufacturer and facility rules."
          }
        }
      },
      "interaction:rtg-2026:m19:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the sentence about the anode using words from the bank.",
        "help": "One word describes the disk's motion; the other names the band electrons hit.",
        "feedback": {
          "correct": "Exactly: the disk rotates and heat spreads around the ring-shaped track.",
          "incorrect": "Think about how the disk moves and what the ring-shaped impact band is called."
        },
        "prompt": "Complete the sentence about the anode using words from the bank.",
        "segments": [
          "The anode disk ",
          " so heat spreads around a ring-shaped ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m19:aula-04:i4:2": "track",
          "token:rtg-2026:m19:aula-04:i4:4": "window",
          "token:rtg-2026:m19:aula-04:i4:3": "rises",
          "token:rtg-2026:m19:aula-04:i4:1": "rotates",
          "token:rtg-2026:m19:aula-04:i4:5": "envelope"
        }
      },
      "interaction:rtg-2026:m19:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: On a stove, the burner flame stays in one place. To avoid scorching a single spot on a wide pan, Duda slowly turns the pan over the flame. What part of the x-ray tube plays the role of that turning motion?",
        "help": "Inside the tube, what stays fixed like the flame, and what moves like the pan?",
        "feedback": {
          "correct": "Right: the beam stays still like the flame, and the disk spins so heat does not build up in one spot.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "On a stove, the burner flame stays in one place. To avoid scorching a single spot on a wide pan, Duda slowly turns the pan over the flame. What part of the x-ray tube plays the role of that turning motion?",
        "options": {
          "option:rtg-2026:m19:aula-04:i5:a": {
            "label": "The heated cathode filament",
            "explanation": "The filament releases electrons; it does not change which part of the track absorbs heat."
          },
          "option:rtg-2026:m19:aula-04:i5:b": {
            "label": "The anode disk rotating under the beam",
            "explanation": "Right: the beam stays still like the flame, and the disk spins so heat does not build up in one spot."
          },
          "option:rtg-2026:m19:aula-04:i5:c": {
            "label": "The x-ray beam exit window",
            "explanation": "The exit window only lets x-rays out; it does not spread heat along the track."
          },
          "option:rtg-2026:m19:aula-04:i5:d": {
            "label": "The high-voltage step-up transformer",
            "explanation": "The transformer steps up voltage; heat is spread by rotating the anode disk."
          }
        }
      },
      "step:rtg-2026:m19:aula-04:fecho": {
        "kind": "presentation",
        "title": "You can explain the disk and heat",
        "body": "You can now explain that nearly all electron energy becomes heat at the anode, that the disk rotates to spread heat along the focal track, and that a smaller focal spot concentrates heat.",
        "dialogue": {
          "lines": [
            {
              "text": "In the imaging room, respecting anode heat is part of everyday tube care."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m19:aula-05": {
      "step:rtg-2026:m19:aula-05:abertura": {
        "kind": "presentation",
        "title": "The X-Ray Beam Spectrum",
        "body": "Today you will learn to recognize the parts of the x-ray spectrum and predict, by direction only, how kVp, mAs, and filtration change it.",
        "dialogue": {
          "setting": "Study room",
          "lines": [
            {
              "text": "This beam graph has no numbers on either axis. Can you actually read anything from it like that?"
            },
            {
              "text": "You can: the shape tells you a lot. Where the curve ends, how high it rises, and where the spikes sit."
            },
            {
              "text": "Shall we read the shape before worrying about numbers?"
            }
          ]
        }
      },
      "step:rtg-2026:m19:aula-05:conceito": {
        "kind": "presentation",
        "title": "Reading the shape of the spectrum",
        "body": "An x-ray beam contains a mix of energies. On the spectrum graph, energy runs horizontally and photon count vertically. The broad curve is bremsstrahlung (braking radiation) from electrons slowing in the target; it ends at the maximum energy, set by kVp. The narrow spikes are characteristic radiation, whose positions depend on the target metal. Filtration removes low-energy photons, lowering beam quantity while raising average energy. Increasing mAs changes photon count, not energy. Increasing kVp raises both maximum energy and photon count. Focus only on direction here: up, down, or unchanged.",
        "keyPoints": [
          "kVp: both maximum energy and photon count rise.",
          "mAs: only photon count changes.",
          "Filtration: removes low energies and raises average energy."
        ]
      },
      "interaction:rtg-2026:m19:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the cathode lesson, tube current in mA is the flow of what?",
        "help": "Recall what travels from the cathode to the anode.",
        "feedback": {
          "correct": "Right: that electron stream between the electrodes determines beam quantity.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the cathode lesson, tube current in mA is the flow of what?",
        "options": {
          "option:rtg-2026:m19:aula-05:i1:a": {
            "label": "Electrons from cathode to anode",
            "explanation": "Right: that electron stream between the electrodes determines beam quantity."
          },
          "option:rtg-2026:m19:aula-05:i1:b": {
            "label": "Photons leaving through the window",
            "explanation": "Photons make up the x-ray beam; tube current is the electron stream that produces it."
          },
          "option:rtg-2026:m19:aula-05:i1:c": {
            "label": "Alternating current from line power",
            "explanation": "Line power is the source; tube current is measured across cathode and anode."
          },
          "option:rtg-2026:m19:aula-05:i1:d": {
            "label": "Heat moving between disk and envelope",
            "explanation": "Heat is not electric current; tube current is a stream of electrons."
          }
        }
      },
      "interaction:rtg-2026:m19:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label the four parts of the x-ray spectrum by tapping a tag and then the matching point.",
        "help": "Start with the broad curve, which holds most of the photons.",
        "feedback": {
          "correct": "Nice work: you identified all four parts of the spectrum by shape.",
          "incorrect": "At least one tag is misplaced: the broad curve is continuous, the spikes are narrow, and maximum energy closes the axis."
        },
        "prompt": "Label the four parts of the x-ray spectrum by tapping a tag and then the matching point.",
        "points": {
          "point:rtg-2026:m19:aula-05:i2:1": "the wide curve that rises fast and drops slowly",
          "point:rtg-2026:m19:aula-05:i2:2": "the two narrow spikes sitting on top of the curve",
          "point:rtg-2026:m19:aula-05:i2:3": "where the wide curve meets the horizontal axis",
          "point:rtg-2026:m19:aula-05:i2:4": "on the left, the shaded band above the curve"
        },
        "labels": {
          "label:rtg-2026:m19:aula-05:i2:1": "Bremsstrahlung radiation",
          "label:rtg-2026:m19:aula-05:i2:3": "Maximum energy",
          "label:rtg-2026:m19:aula-05:i2:4": "Portion removed by filtration",
          "label:rtg-2026:m19:aula-05:i2:2": "Characteristic radiation",
          "label:rtg-2026:m19:aula-05:i2:5": "Filament current"
        }
      },
      "interaction:rtg-2026:m19:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each prediction about the beam spectrum, focusing on direction only.",
        "help": "For each adjustment, ask whether it changes energy, quantity, or both.",
        "feedback": {
          "correct": "Great job: you separated what kVp, mAs, and filtration each do.",
          "incorrect": "Reread the concept: kVp shifts maximum energy, mAs changes only count, and filtration removes low energies."
        },
        "prompt": "Judge each prediction about the beam spectrum, focusing on direction only.",
        "statements": {
          "statement:rtg-2026:m19:aula-05:i3:1": {
            "text": "Raising kVp shifts the beam's maximum energy to the right.",
            "explanation": "True: maximum energy tracks kVp, so it moves to the right on the graph."
          },
          "statement:rtg-2026:m19:aula-05:i3:2": {
            "text": "Raising mAs shifts the beam's maximum energy to the right.",
            "explanation": "False: mAs changes photon count, while maximum energy is set by kVp."
          },
          "statement:rtg-2026:m19:aula-05:i3:3": {
            "text": "Raising mAs adds photons without shifting maximum energy.",
            "explanation": "True: mAs lifts the entire curve, while maximum energy stays tied to kVp."
          },
          "statement:rtg-2026:m19:aula-05:i3:4": {
            "text": "Adding filtration makes the beam's average energy lower.",
            "explanation": "False: filtration removes mostly low-energy photons, so average energy goes up."
          }
        }
      },
      "interaction:rtg-2026:m19:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each adjustment to its directional effect on the beam.",
        "help": "Separate what changes energy from what changes only photon count.",
        "feedback": {
          "correct": "Well matched: each adjustment leaves its own signature on the spectrum.",
          "incorrect": "One or more pairs are swapped: check which adjustment changes only count and which moves the spikes."
        },
        "prompt": "Match each adjustment to its directional effect on the beam.",
        "pairs": {
          "pair:rtg-2026:m19:aula-05:i4:1": {
            "left": "Raise kVp",
            "right": "Maximum energy rises and photon count rises too"
          },
          "pair:rtg-2026:m19:aula-05:i4:2": {
            "left": "Raise mAs",
            "right": "Photon count rises and photon energies stay the same"
          },
          "pair:rtg-2026:m19:aula-05:i4:3": {
            "left": "Add filtration",
            "right": "Removes low energies and raises average energy"
          },
          "pair:rtg-2026:m19:aula-05:i4:4": {
            "left": "Change target metal",
            "right": "Characteristic spikes shift to new positions"
          }
        }
      },
      "interaction:rtg-2026:m19:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: In a diagram, only kVp goes up. Sort each item by what happens to it.",
        "help": "Only kVp changed: other controls and physical parts stay as they were.",
        "feedback": {
          "correct": "Right: kVp drives up maximum energy and photon count without changing mA or the target metal.",
          "incorrect": "For each card, ask whether it depends on kVp or belongs to a different setting or tube component."
        },
        "prompt": "In a diagram, only kVp goes up. Sort each item by what happens to it.",
        "categories": {
          "group:rtg-2026:m19:aula-05:i5:a": "Increases",
          "group:rtg-2026:m19:aula-05:i5:b": "Stays the same"
        },
        "items": {
          "item:rtg-2026:m19:aula-05:i5:4": "Anode target metal",
          "item:rtg-2026:m19:aula-05:i5:1": "Maximum photon energy",
          "item:rtg-2026:m19:aula-05:i5:2": "Number of photons in the beam",
          "item:rtg-2026:m19:aula-05:i5:3": "Tube current, in mA"
        }
      },
      "step:rtg-2026:m19:aula-05:fecho": {
        "kind": "presentation",
        "title": "You can read the spectrum",
        "body": "You can now recognize bremsstrahlung radiation, characteristic radiation, and maximum energy, and predict by direction how kVp, mAs, and filtration change the x-ray beam.",
        "dialogue": {
          "lines": [
            {
              "text": "No numbers needed, just direction. That is already enough to understand what each control does."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m19:aula-06": {
      "step:rtg-2026:m19:aula-06:abertura": {
        "kind": "presentation",
        "title": "Caring for the Tube",
        "body": "Today you will learn to recognize signs of tube overload or failure, stop, and notify the team.",
        "dialogue": {
          "setting": "Teaching imaging room",
          "lines": [
            {
              "text": "The control panel flashed a message about the tube and I barely glanced at it. Probably nothing big, right?"
            },
            {
              "text": "Hold on. Before deciding, what tube warning signs do you already know?"
            },
            {
              "text": "And what is your very first step whenever something seems off?"
            }
          ]
        }
      },
      "step:rtg-2026:m19:aula-06:conceito": {
        "kind": "presentation",
        "title": "Warning signs and what to do",
        "body": "A struggling x-ray tube can give unusual warning signs: an unfamiliar noise, or an arcing or heat alert on the control panel. Tube warm-up before use follows manufacturer guidelines and facility protocol based on idle time. Whenever you notice anything unusual, stop, document what you saw or heard, and notify the team. As a student, never open the housing, clear a warning, or reboot the unit on your own.",
        "keyPoints": [
          "Unusual signs: a new noise, an arcing alert, or a heat alert.",
          "Stop, note what you observed, and notify the team.",
          "Warm-up, clearing alerts, and rebooting are not student decisions."
        ]
      },
      "interaction:rtg-2026:m19:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the anode lesson, where does most of the energy of electrons hitting the target go?",
        "help": "Remember what the anode lesson said about the fraction that becomes x-rays.",
        "feedback": {
          "correct": "Right: nearly all the energy turns into anode heat, which is why tube heat needs careful attention.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the anode lesson, where does most of the energy of electrons hitting the target go?",
        "options": {
          "option:rtg-2026:m19:aula-06:i1:a": {
            "label": "It becomes x-rays exiting the window",
            "explanation": "X-rays carry only a tiny fraction of the energy; the rest stays in the anode."
          },
          "option:rtg-2026:m19:aula-06:i1:b": {
            "label": "It turns into heat in the anode",
            "explanation": "Right: nearly all the energy turns into anode heat, which is why tube heat needs careful attention."
          },
          "option:rtg-2026:m19:aula-06:i1:c": {
            "label": "It flows back to the cathode filament",
            "explanation": "Electrons travel from cathode to anode, and their energy lands where they strike."
          },
          "option:rtg-2026:m19:aula-06:i1:d": {
            "label": "It disappears as the disk rotates",
            "explanation": "Rotation spreads heat around the track, but it does not make the energy vanish."
          }
        }
      },
      "interaction:rtg-2026:m19:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: Tap the part of the x-ray tube that absorbs the heat from electron impact.",
        "help": "Look for where electrons go after leaving the filament.",
        "feedback": {
          "correct": "Right: electrons strike the anode, and that is where heat builds up.",
          "incorrect": "That part does not take the impact: look for where electrons from the cathode land."
        },
        "prompt": "Tap the part of the x-ray tube that absorbs the heat from electron impact.",
        "regions": {
          "region:rtg-2026:m19:aula-06:i2:1": "Cathode with filament",
          "region:rtg-2026:m19:aula-06:i2:2": "Anode",
          "region:rtg-2026:m19:aula-06:i2:3": "Exit window",
          "region:rtg-2026:m19:aula-06:i2:4": "Glass envelope"
        }
      },
      "interaction:rtg-2026:m19:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda noticed warning signs from the tube during a simulated shift. Help her handle the situation.",
        "help": "Think about what a student can decide alone versus what belongs to the team.",
        "feedback": {
          "correct": "Great job: when you hear an unusual noise or see an alert, stop, document what happened, and ask the team for support.",
          "incorrect": "Review the shift: a student does not open the housing, clear alerts, or reboot alone; stop, note what you saw, and report it."
        },
        "prompt": "Duda noticed warning signs from the tube during a simulated shift. Help her handle the situation.",
        "turns": {
          "turn:rtg-2026:m19:aula-06:i3:1": {
            "line": "I'm hearing a humming sound from the tube that it never made before. What should I do now?",
            "options": {
              "option:rtg-2026:m19:aula-06:i3:1a": {
                "label": "Stop, note what you heard, and tell Caio.",
                "reply": "Got it, I'll stop and jot down the time to tell Caio."
              },
              "option:rtg-2026:m19:aula-06:i3:1b": {
                "label": "Keep going and report it only if the hum gets louder so we don't fall behind.",
                "reply": "Hmm, so I'll keep working and keep an ear on the noise."
              },
              "option:rtg-2026:m19:aula-06:i3:1c": {
                "label": "Open the tube housing and look inside to find the cause on your own.",
                "reply": "Open the housing? I'm not even sure what I'd be looking for."
              }
            }
          },
          "turn:rtg-2026:m19:aula-06:i3:2": {
            "line": "The control panel showed an arcing alert. Can I hit the clear button and keep going?",
            "options": {
              "option:rtg-2026:m19:aula-06:i3:2a": {
                "label": "Sure, clear it, and if the alert comes back, call someone.",
                "reply": "Okay, I'll clear it and see if it pops up again."
              },
              "option:rtg-2026:m19:aula-06:i3:2b": {
                "label": "Clear it and restart the unit, since that usually fixes it.",
                "reply": "Restarting everything feels like a big step, but if it usually helps..."
              },
              "option:rtg-2026:m19:aula-06:i3:2c": {
                "label": "Don't clear it: note the alert and call the team.",
                "reply": "Sounds good, I'll leave the alert as is and get the team."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m19:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: How do you respond to Duda's suggestion?",
        "help": "Tube warm-up is set by the manufacturer and service team, not by the student.",
        "feedback": {
          "correct": "Right: warm-up follows manufacturer guidelines and facility protocol, and any question goes to the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How do you respond to Duda's suggestion?",
        "context": "During a simulated shift, the unit has been off since early morning, and the first exposure is scheduled. Duda suggests going straight into it without the facility's tube warm-up routine to save time. Caio is in another room.",
        "options": {
          "option:rtg-2026:m19:aula-06:i4:a": {
            "label": "Stop, recall that warm-up follows manufacturer rules, and call Caio",
            "explanation": "Right: warm-up follows manufacturer guidelines and facility protocol, and any question goes to the team."
          },
          "option:rtg-2026:m19:aula-06:i4:b": {
            "label": "Go ahead with the exposure and note afterward that warm-up was skipped",
            "explanation": "Skipping the facility's warm-up routine ignores manufacturer guidance, and noting it later does not undo the exposure."
          },
          "option:rtg-2026:m19:aula-06:i4:c": {
            "label": "Take a quick test exposure on your own to warm up the x-ray tube",
            "explanation": "Warm-up follows manufacturer and facility protocol; improvising a test exposure is not a student decision."
          },
          "option:rtg-2026:m19:aula-06:i4:d": {
            "label": "Skip the warm-up just this once since it is only a simulation",
            "explanation": "Simulation trains the safe habit; skipping warm-up practices the wrong routine."
          }
        }
      },
      "interaction:rtg-2026:m19:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: The tube on a simulated unit displays a heat warning on the control panel. Judge each student action.",
        "help": "For each action, ask whether it leaves the decision with the team.",
        "feedback": {
          "correct": "Well done: you stopped, documented, and reported instead of making equipment decisions alone.",
          "incorrect": "Reread the concept: students stop, document, and notify; opening, clearing, and rebooting are off limits."
        },
        "prompt": "The tube on a simulated unit displays a heat warning on the control panel. Judge each student action.",
        "statements": {
          "statement:rtg-2026:m19:aula-06:i5:1": {
            "text": "Write down the exact warning and time, and notify the team.",
            "explanation": "True: the exact message and time help whoever evaluates the tube, and the team needs to know."
          },
          "statement:rtg-2026:m19:aula-06:i5:2": {
            "text": "Reboot the unit so the warning clears and keep the shift moving.",
            "explanation": "False: rebooting erases the warning without checking the cause, and that decision is not the student's."
          },
          "statement:rtg-2026:m19:aula-06:i5:3": {
            "text": "Estimate on your own how much heat the tube can still take and continue.",
            "explanation": "False: tube limits are set by the manufacturer and facility, never by a student's guess."
          },
          "statement:rtg-2026:m19:aula-06:i5:4": {
            "text": "Stop making exposures and wait for direction from the team.",
            "explanation": "True: stopping prevents overloading the tube while the team decides next steps."
          }
        }
      },
      "step:rtg-2026:m19:aula-06:fecho": {
        "kind": "presentation",
        "title": "You know when to stop and report",
        "body": "You can now recognize signs of tube overload or failure, stop, note what you observed, and notify the team without opening the housing, clearing alerts, or rebooting on your own.",
        "dialogue": {
          "lines": [
            {
              "text": "Reporting early prevents bigger damage. That is the most valuable habit you can build."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m19:aula-01:c1": {
      "prompt": "Which generator block makes voltage flow in only one direction?",
      "options": {
        "option:rtg-2026:m19:aula-01:c1:a": "The rectifier, a diode bridge",
        "option:rtg-2026:m19:aula-01:c1:b": "The high-voltage transformer",
        "option:rtg-2026:m19:aula-01:c1:c": "The filament transformer",
        "option:rtg-2026:m19:aula-01:c1:d": "The incoming line power"
      },
      "feedback": {
        "correct": "Right: the diode bridge keeps current flowing in one direction before reaching the tube.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m19:aula-01:c2": {
      "prompt": "Which block delivers the current that heats the filament?",
      "options": {
        "option:rtg-2026:m19:aula-01:c2:a": "The diode bridge rectifier",
        "option:rtg-2026:m19:aula-01:c2:b": "The smaller filament transformer",
        "option:rtg-2026:m19:aula-01:c2:c": "The high-voltage transformer in the diagram",
        "option:rtg-2026:m19:aula-01:c2:d": "The x-ray tube itself"
      },
      "feedback": {
        "correct": "Right: the smaller block at the bottom of the diagram feeds the filament.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m19:aula-02:c1": {
      "prompt": "Why does stepped-up voltage pass through the rectifier before reaching the tube?",
      "options": {
        "option:rtg-2026:m19:aula-02:c1:a": "To step the voltage up even higher",
        "option:rtg-2026:m19:aula-02:c1:b": "To reach the tube in one direction",
        "option:rtg-2026:m19:aula-02:c1:c": "To heat the tungsten cathode filament",
        "option:rtg-2026:m19:aula-02:c1:d": "To drop the tube current down to zero"
      },
      "feedback": {
        "correct": "Right: the rectifier keeps voltage flowing in one direction before the tube.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m19:aula-02:c2": {
      "prompt": "A waveform stays in one direction but drops to zero every half-cycle. What is large in this trace?",
      "options": {
        "option:rtg-2026:m19:aula-02:c2:a": "The number of secondary coil turns",
        "option:rtg-2026:m19:aula-02:c2:b": "The filament heating current",
        "option:rtg-2026:m19:aula-02:c2:c": "The tube electrical resistance",
        "option:rtg-2026:m19:aula-02:c2:d": "The ripple, since voltage swings wide"
      },
      "feedback": {
        "correct": "Right: dropping to zero every half-cycle means high voltage ripple.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m19:aula-03:c1": {
      "prompt": "Which part of the x-ray tube releases electrons when heated?",
      "options": {
        "option:rtg-2026:m19:aula-03:c1:a": "The anode target",
        "option:rtg-2026:m19:aula-03:c1:b": "The heated filament",
        "option:rtg-2026:m19:aula-03:c1:c": "The exit window",
        "option:rtg-2026:m19:aula-03:c1:d": "The glass envelope"
      },
      "feedback": {
        "correct": "Right: the hot tungsten wire in the cathode is the source of electrons.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m19:aula-03:c2": {
      "prompt": "What does tube current, measured in mA, represent?",
      "options": {
        "option:rtg-2026:m19:aula-03:c2:a": "The energy of each emitted photon",
        "option:rtg-2026:m19:aula-03:c2:b": "The current heating the filament wire",
        "option:rtg-2026:m19:aula-03:c2:c": "The electron stream from cathode to anode",
        "option:rtg-2026:m19:aula-03:c2:d": "The voltage across cathode and anode"
      },
      "feedback": {
        "correct": "Right: tube current is the flow of electrons between the two electrodes.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m19:aula-04:c1": {
      "prompt": "Why does the anode disk spin during an exposure?",
      "options": {
        "option:rtg-2026:m19:aula-04:c1:a": "To make the electron beam spin along with it",
        "option:rtg-2026:m19:aula-04:c1:b": "To release more electrons from the filament",
        "option:rtg-2026:m19:aula-04:c1:c": "To step up the tube voltage higher",
        "option:rtg-2026:m19:aula-04:c1:d": "To spread heat all around the focal track"
      },
      "feedback": {
        "correct": "Right: rotation distributes heat around the ring rather than one point.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m19:aula-04:c2": {
      "prompt": "Two identical tubes receive the same energy at the target, but one has a smaller focal spot. What happens in that tube?",
      "options": {
        "option:rtg-2026:m19:aula-04:c2:a": "Heat becomes more concentrated on the track",
        "option:rtg-2026:m19:aula-04:c2:b": "Heat spreads out wider across the track",
        "option:rtg-2026:m19:aula-04:c2:c": "More energy turns into x-rays than heat",
        "option:rtg-2026:m19:aula-04:c2:d": "The anode disk no longer needs to spin"
      },
      "feedback": {
        "correct": "Right: the same energy landing on a smaller area concentrates heat.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m19:aula-05:c1": {
      "prompt": "What does mAs change in the x-ray beam?",
      "options": {
        "option:rtg-2026:m19:aula-05:c1:a": "The maximum energy of the photons",
        "option:rtg-2026:m19:aula-05:c1:b": "The positions of characteristic spikes",
        "option:rtg-2026:m19:aula-05:c1:c": "The photon count, not their energy",
        "option:rtg-2026:m19:aula-05:c1:d": "The portion removed by the filter"
      },
      "feedback": {
        "correct": "Right: mAs changes quantity, while energy follows kVp and filtration.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m19:aula-05:c2": {
      "prompt": "What does filtration do to the x-ray beam?",
      "options": {
        "option:rtg-2026:m19:aula-05:c2:a": "Raises maximum energy and beam quantity",
        "option:rtg-2026:m19:aula-05:c2:b": "Removes low-energy photons, raising average energy",
        "option:rtg-2026:m19:aula-05:c2:c": "Removes high-energy photons, lowering average energy",
        "option:rtg-2026:m19:aula-05:c2:d": "Changes the target metal and moves the spikes"
      },
      "feedback": {
        "correct": "Right: the beam has fewer photons overall, but a higher average energy.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m19:aula-06:c1": {
      "prompt": "Which tube sign should you document and report to the team?",
      "options": {
        "option:rtg-2026:m19:aula-06:c1:a": "An arcing alert on the panel during exposure",
        "option:rtg-2026:m19:aula-06:c1:b": "The normal sound of the anode spinning before exposure",
        "option:rtg-2026:m19:aula-06:c1:c": "The filament warming up before an exposure",
        "option:rtg-2026:m19:aula-06:c1:d": "X-rays exiting through the tube window"
      },
      "feedback": {
        "correct": "Right: an arcing alert is abnormal, and the team needs to know right away.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m19:aula-06:c2": {
      "prompt": "Who defines the tube warm-up routine before use?",
      "options": {
        "option:rtg-2026:m19:aula-06:c2:a": "The student, based on how much time is left",
        "option:rtg-2026:m19:aula-06:c2:b": "The patient scheduled for the exam",
        "option:rtg-2026:m19:aula-06:c2:c": "The most recent image taken on the unit",
        "option:rtg-2026:m19:aula-06:c2:d": "The manufacturer and the facility"
      },
      "feedback": {
        "correct": "Right: warm-up follows manufacturer guidelines and facility protocol, not student discretion.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m19:aula-01": {
      "hook": "Finish the sentence: line power delivers alternating voltage, and the high-voltage transformer...",
      "guided": {
        "prompt": "What is the role of the high-voltage transformer in the generator?",
        "options": {
          "option:rtg-2026:m19:aula-01:rg:a": "Keep current flowing in one direction",
          "option:rtg-2026:m19:aula-01:rg:b": "Heat the tungsten cathode filament",
          "option:rtg-2026:m19:aula-01:rg:c": "Store voltage until the exposure starts",
          "option:rtg-2026:m19:aula-01:rg:d": "Step up alternating voltage from the line"
        },
        "feedback": {
          "correct": "Right: it steps up alternating voltage before the rectifier acts on it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A classmate points to the smaller transformer on the diagram and says it steps up the tube voltage. How do you correct that?",
        "options": {
          "option:rtg-2026:m19:aula-01:rt:a": "It rectifies tube voltage, just like the diode bridge",
          "option:rtg-2026:m19:aula-01:rt:b": "It connects the tube directly to line power",
          "option:rtg-2026:m19:aula-01:rt:c": "It feeds the filament; the high-voltage one steps up",
          "option:rtg-2026:m19:aula-01:rt:d": "They are right: both transformers step up tube voltage"
        },
        "feedback": {
          "correct": "Right: the smaller transformer powers the filament, while the other steps up voltage.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m19:aula-02": {
      "hook": "Finish the sentence: rectifying keeps voltage flowing in one...",
      "guided": {
        "prompt": "What does the diode bridge do to alternating voltage?",
        "options": {
          "option:rtg-2026:m19:aula-02:rg:a": "Steps up voltage using its turns ratio",
          "option:rtg-2026:m19:aula-02:rg:b": "Heats the tungsten cathode filament",
          "option:rtg-2026:m19:aula-02:rg:c": "Keeps voltage flowing in one direction",
          "option:rtg-2026:m19:aula-02:rg:d": "Stores voltage until the exposure begins"
        },
        "feedback": {
          "correct": "Right: the bridge flips the inverted half-cycle so voltage stays one-way.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A trace shows one-way, nearly constant voltage with very low ripple. Which generator design produces it?",
        "options": {
          "option:rtg-2026:m19:aula-02:rt:a": "A high-frequency generator",
          "option:rtg-2026:m19:aula-02:rt:b": "A generator with a diode bridge alone",
          "option:rtg-2026:m19:aula-02:rt:c": "A generator without any rectifier",
          "option:rtg-2026:m19:aula-02:rt:d": "A generator with extra primary turns"
        },
        "feedback": {
          "correct": "Right: a high-frequency generator keeps voltage nearly constant with low ripple.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m19:aula-03": {
      "hook": "Finish the sentence: the hot wire inside the cathode releases...",
      "guided": {
        "prompt": "What happens to electrons after the filament releases them?",
        "options": {
          "option:rtg-2026:m19:aula-03:rg:a": "High voltage accelerates them to the anode",
          "option:rtg-2026:m19:aula-03:rg:b": "They leave through the exit window as x-rays",
          "option:rtg-2026:m19:aula-03:rg:c": "They return to the filament transformer",
          "option:rtg-2026:m19:aula-03:rg:d": "They heat up the outer glass envelope"
        },
        "feedback": {
          "correct": "Right: high voltage drives the electrons straight to the anode target.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A diagram shows a hotter filament with the same high voltage applied. What changes?",
        "options": {
          "option:rtg-2026:m19:aula-03:rt:a": "Maximum photon energy rises for the same reason",
          "option:rtg-2026:m19:aula-03:rt:b": "Tube voltage immediately drops to zero",
          "option:rtg-2026:m19:aula-03:rt:c": "Electrons start leaving from the anode instead",
          "option:rtg-2026:m19:aula-03:rt:d": "More electrons leave and tube current rises"
        },
        "feedback": {
          "correct": "Right: a hotter filament releases more electrons and raises tube current.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m19:aula-04": {
      "hook": "Finish the sentence: the area on the track where electrons strike is the focal...",
      "guided": {
        "prompt": "What is the impact zone on the anode track called?",
        "options": {
          "option:rtg-2026:m19:aula-04:rg:a": "Filament focus",
          "option:rtg-2026:m19:aula-04:rg:b": "Focal spot",
          "option:rtg-2026:m19:aula-04:rg:c": "Disk hub",
          "option:rtg-2026:m19:aula-04:rg:d": "Exit window"
        },
        "feedback": {
          "correct": "Right: the focal spot is the region on the track where electrons hit.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Two identical tubes make the same exposure: in one the disk spins, and in the other it stays still. Where is heat more spread out?",
        "options": {
          "option:rtg-2026:m19:aula-04:rt:a": "In the stationary disk, across the whole ring",
          "option:rtg-2026:m19:aula-04:rt:b": "In both equally, since the focal spot matches",
          "option:rtg-2026:m19:aula-04:rt:c": "In the spinning disk, across the whole ring",
          "option:rtg-2026:m19:aula-04:rt:d": "In neither, since heat leaves through the window"
        },
        "feedback": {
          "correct": "Right: rotation spreads heat around the entire focal track.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m19:aula-05": {
      "hook": "Finish the sentence: filtration removes photons with...",
      "guided": {
        "prompt": "Which photons does filtration remove from the beam?",
        "options": {
          "option:rtg-2026:m19:aula-05:rg:a": "Maximum-energy photons",
          "option:rtg-2026:m19:aula-05:rg:b": "Characteristic radiation",
          "option:rtg-2026:m19:aula-05:rg:c": "All photons leaving the window",
          "option:rtg-2026:m19:aula-05:rg:d": "Low-energy photons"
        },
        "feedback": {
          "correct": "Right: filtration mainly absorbs low-energy photons.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A diagram shows the same beam with added filtration. What happens?",
        "options": {
          "option:rtg-2026:m19:aula-05:rt:a": "Average energy rises and photon count drops",
          "option:rtg-2026:m19:aula-05:rt:b": "Average energy drops and photon count rises",
          "option:rtg-2026:m19:aula-05:rt:c": "Average energy rises and photon count rises too",
          "option:rtg-2026:m19:aula-05:rt:d": "Nothing changes, since only kVp affects the beam"
        },
        "feedback": {
          "correct": "Right: removing low-energy photons leaves fewer photons with a higher average energy.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m19:aula-06": {
      "hook": "Finish the sentence: when I notice a tube warning sign, I stop, document, and...",
      "guided": {
        "prompt": "What is the next step after stopping and noting what you saw?",
        "options": {
          "option:rtg-2026:m19:aula-06:rg:a": "Reboot the x-ray unit",
          "option:rtg-2026:m19:aula-06:rg:b": "Notify the team",
          "option:rtg-2026:m19:aula-06:rg:c": "Open the tube housing",
          "option:rtg-2026:m19:aula-06:rg:d": "Clear the panel alert"
        },
        "feedback": {
          "correct": "Right: after you stop and document, the team decides what to do next.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In a simulation, after several back-to-back exposures, the control panel locks out the next exposure and shows a cooldown countdown. What should the student do?",
        "options": {
          "option:rtg-2026:m19:aula-06:rt:a": "Reboot the unit to unlock the next exposure",
          "option:rtg-2026:m19:aula-06:rt:b": "Dismiss the alert and finish the image series",
          "option:rtg-2026:m19:aula-06:rt:c": "Wait without forcing it, document, and tell the team",
          "option:rtg-2026:m19:aula-06:rt:d": "Swap out the x-ray tube on your own"
        },
        "feedback": {
          "correct": "Right: respect the lockout, note what you saw, and leave the next decision to the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
