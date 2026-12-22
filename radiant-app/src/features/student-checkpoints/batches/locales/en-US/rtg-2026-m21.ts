// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M21_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m21",
  "unitId": "unit:rtg-2026:m21",
  "contentVersion": "rtg-2026-m21-v1",
  "locale": "en-US",
  "materialSha256": "d3433ead9548fb7545f46e71669fa5d50b34dce7e273502615e9dd802b3ced21",
  "presentation": {
    "title": "Radiobiology and Dosimetry",
    "description": "From photon to DNA, from three dose quantities to personal dosimeter and equipment indicator, and from distance and shielding numbers to spotting an unusual dose log.",
    "unitTitle": "Radiobiology and Dosimetry",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Radiobiology and Dosimetry."
    }
  },
  "activities": {
    "activity:rtg-2026:m21:aula-01": {
      "step:rtg-2026:m21:aula-01:abertura": {
        "kind": "presentation",
        "title": "From Photon to DNA",
        "body": "Today you will learn to distinguish direct from indirect radiation action on DNA and single-strand from double-strand breaks.",
        "dialogue": {
          "setting": "Teaching lab",
          "lines": [
            {
              "text": "Prof. Lia, does radiation punch straight through DNA like a bullet?"
            },
            {
              "text": "Sometimes it strikes the molecule directly. But cells are full of water, and that changes the story."
            },
            {
              "text": "Today we will trace the path from photon to DNA strand."
            }
          ]
        }
      },
      "step:rtg-2026:m21:aula-01:conceito": {
        "kind": "presentation",
        "title": "Direct, indirect, single, double",
        "body": "Radiation can damage DNA in two ways. In direct action, it ionizes the DNA molecule itself. In indirect action, it strikes cell water: the photon hits a water molecule, forming a highly reactive free radical that reaches DNA and breaks a strand. X-rays also damage DNA through this indirect path. A single-strand break affects one strand and is usually repaired easily. A double-strand break cuts both strands close together: it is a more serious lesion, and repair is often imprecise. This simplified model does not predict what happens to an individual.",
        "keyPoints": [
          "Direct: radiation hits DNA itself. Indirect: it hits water and a radical reaches DNA.",
          "Single-strand breaks are usually repaired; double-strand repair is often imprecise.",
          "This is a cellular model and does not predict an individual's outcome."
        ]
      },
      "interaction:rtg-2026:m21:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In M04, you separated tissue reactions from stochastic effects. Which of these is an example of a tissue reaction?",
        "help": "Think of the example that appears only above a threshold dose.",
        "feedback": {
          "correct": "Right: a skin burn appears only above a threshold dose.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In M04, you separated tissue reactions from stochastic effects. Which of these is an example of a tissue reaction?",
        "options": {
          "option:rtg-2026:m21:aula-01:i1:a": {
            "label": "Skin burn",
            "explanation": "Right: a skin burn appears only above a threshold dose."
          },
          "option:rtg-2026:m21:aula-01:i1:b": {
            "label": "Increased cancer risk",
            "explanation": "That is a stochastic effect: probability rises with dose, with no threshold."
          },
          "option:rtg-2026:m21:aula-01:i1:c": {
            "label": "Hereditary effect",
            "explanation": "Hereditary effects are also stochastic, treated as probability."
          },
          "option:rtg-2026:m21:aula-01:i1:d": {
            "label": "No effect at any dose",
            "explanation": "For radiation protection, even small doses are assumed to carry a small increase in risk."
          }
        }
      },
      "interaction:rtg-2026:m21:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label the DNA diagram by tapping each tag and the point it names.",
        "help": "Start with the spot where the photon arrow strikes the upper strand.",
        "feedback": {
          "correct": "Spot on: the direct hit is on the strand, the radical comes from water, and the double-strand break cuts both strands.",
          "incorrect": "At least one tag is out of place: trace the radical coming from water and count how many strands each cut breaks."
        },
        "prompt": "Label the DNA diagram by tapping each tag and the point it names.",
        "points": {
          "point:rtg-2026:m21:aula-01:i2:1": "on the left, circled spot on the upper strand",
          "point:rtg-2026:m21:aula-01:i2:2": "top right, large circle with two smaller ones",
          "point:rtg-2026:m21:aula-01:i2:3": "on the right, halo along the dashed track",
          "point:rtg-2026:m21:aula-01:i2:4": "at the bottom, one gap in the lower strand",
          "point:rtg-2026:m21:aula-01:i2:5": "on the right, both strands cut at the same level"
        },
        "labels": {
          "label:rtg-2026:m21:aula-01:i2:5": "Double-strand break",
          "label:rtg-2026:m21:aula-01:i2:6": "Cell repair",
          "label:rtg-2026:m21:aula-01:i2:4": "Single-strand break",
          "label:rtg-2026:m21:aula-01:i2:3": "Free radical",
          "label:rtg-2026:m21:aula-01:i2:1": "Direct hit",
          "label:rtg-2026:m21:aula-01:i2:2": "Water struck"
        }
      },
      "interaction:rtg-2026:m21:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put indirect action in the order taught in this lesson.",
        "help": "The radical forms only after the photon strikes water.",
        "feedback": {
          "correct": "That is it: from photon to water, from water to radical, and from radical to the strand.",
          "incorrect": "Revisit the path: DNA damage happens last, after the radical forms and reaches the strand."
        },
        "prompt": "Put indirect action in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:m21:aula-01:i3:2": "A free radical forms",
          "item:rtg-2026:m21:aula-01:i3:4": "The DNA strand breaks",
          "item:rtg-2026:m21:aula-01:i3:3": "The radical reaches DNA",
          "item:rtg-2026:m21:aula-01:i3:1": "A photon strikes a water molecule"
        }
      },
      "interaction:rtg-2026:m21:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about DNA damage.",
        "help": "Count the broken strands and ask where the damage came from.",
        "feedback": {
          "correct": "You separated what each pathway does and how many strands each break cuts.",
          "incorrect": "Reread the concept: direct and indirect differ by pathway, while single and double differ by the number of broken strands."
        },
        "prompt": "Judge each statement about DNA damage.",
        "statements": {
          "statement:rtg-2026:m21:aula-01:i4:1": {
            "text": "In direct action, radiation ionizes the DNA molecule itself.",
            "explanation": "True: in the direct path, the photon or particle strikes DNA directly."
          },
          "statement:rtg-2026:m21:aula-01:i4:2": {
            "text": "A single-strand break cuts both strands of the DNA molecule.",
            "explanation": "False: a single-strand break cuts one strand; cutting both close together is a double-strand break."
          },
          "statement:rtg-2026:m21:aula-01:i4:3": {
            "text": "X-rays also damage DNA indirectly through water inside the cell.",
            "explanation": "True: free radicals formed in cell water reach DNA and damage it."
          },
          "statement:rtg-2026:m21:aula-01:i4:4": {
            "text": "Every double-strand break leaves damage the cell can never repair.",
            "explanation": "False: cells have repair systems that can restore DNA or make errors."
          }
        }
      },
      "interaction:rtg-2026:m21:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the sentence about the diagram.",
        "help": "Origin in water and only one strand: two clues, two blanks.",
        "feedback": {
          "correct": "Right: the radical comes from water, so the action is indirect, and one strand gives a single-strand break.",
          "incorrect": "Look at where the damage came from and how many strands broke: water and a radical point to indirect action."
        },
        "prompt": "Complete the sentence about the diagram.",
        "segments": [
          "In a diagram, a radical from water cuts just one DNA strand: that is ",
          " action leaving a ",
          " break."
        ],
        "tokens": {
          "token:rtg-2026:m21:aula-01:i5:5": "oblique",
          "token:rtg-2026:m21:aula-01:i5:3": "direct",
          "token:rtg-2026:m21:aula-01:i5:1": "indirect",
          "token:rtg-2026:m21:aula-01:i5:2": "single-strand",
          "token:rtg-2026:m21:aula-01:i5:4": "double-strand"
        }
      },
      "step:rtg-2026:m21:aula-01:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can distinguish direct from indirect action, trace the radical from water to DNA, and tell single-strand from double-strand breaks without predicting an individual's outcome.",
        "dialogue": {
          "lines": [
            {
              "text": "In the next lesson, we put names and units on the energy reaching tissue."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m21:aula-02": {
      "step:rtg-2026:m21:aula-02:abertura": {
        "kind": "presentation",
        "title": "Three Dose Quantities",
        "body": "Today you will learn to explain what absorbed, equivalent, and effective dose each answer, along with their units.",
        "dialogue": {
          "setting": "Study room",
          "lines": [
            {
              "text": "The report shows gray, and the staff log shows sievert. Are those the same thing?"
            },
            {
              "text": "They look like cousins, but they answer different questions."
            },
            {
              "text": "Let's separate the three questions."
            }
          ]
        }
      },
      "step:rtg-2026:m21:aula-02:conceito": {
        "kind": "presentation",
        "title": "Three questions, three doses",
        "body": "Absorbed dose is energy deposited per kilogram of matter, in gray (Gy). Equivalent dose multiplies an organ's absorbed dose by a radiation weighting factor, which is 1 for photons and higher for particles like alpha particles, in sievert (Sv). Effective dose sums weighted equivalent doses across organs using tissue weighting factors, also in sievert. Weighting factors come from the ICRP. These are protection quantities, not an individual's risk.",
        "keyPoints": [
          "Absorbed: energy per kilogram, in gray.",
          "Equivalent: accounts for radiation type, in sievert.",
          "Effective: accounts for multiple organs, in sievert."
        ]
      },
      "interaction:rtg-2026:m21:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In M04, occupational and public dose limits appeared in mSv. Which unit is mSv a subunit of?",
        "help": "Protection dose limits use the unit for weighted dose quantities.",
        "feedback": {
          "correct": "Right: one millisievert is one-thousandth of a sievert.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In M04, occupational and public dose limits appeared in mSv. Which unit is mSv a subunit of?",
        "options": {
          "option:rtg-2026:m21:aula-02:i1:a": {
            "label": "Sievert",
            "explanation": "Right: one millisievert is one-thousandth of a sievert."
          },
          "option:rtg-2026:m21:aula-02:i1:b": {
            "label": "Gray",
            "explanation": "Gray measures absorbed dose; radiation protection limits use sievert."
          },
          "option:rtg-2026:m21:aula-02:i1:c": {
            "label": "Becquerel",
            "explanation": "Becquerel measures source activity, not dose."
          },
          "option:rtg-2026:m21:aula-02:i1:d": {
            "label": "Coulomb per kilogram",
            "explanation": "That unit measures exposure in air, not dose limits."
          }
        }
      },
      "interaction:rtg-2026:m21:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each quantity to the question it answers.",
        "help": "Ask of each one: does it weight radiation type, organs, or neither?",
        "feedback": {
          "correct": "Right: each dose quantity answers a distinct question.",
          "incorrect": "Revisit the concept: absorbed counts energy only, equivalent weights radiation type, and effective weights organs."
        },
        "prompt": "Match each quantity to the question it answers.",
        "pairs": {
          "pair:rtg-2026:m21:aula-02:i2:1": {
            "left": "Absorbed dose",
            "right": "How much energy was deposited per kilogram?"
          },
          "pair:rtg-2026:m21:aula-02:i2:2": {
            "left": "Equivalent dose",
            "right": "How does radiation type weigh on an organ?"
          },
          "pair:rtg-2026:m21:aula-02:i2:3": {
            "left": "Effective dose",
            "right": "How do weighted organs add up together?"
          },
          "pair:rtg-2026:m21:aula-02:i2:4": {
            "left": "Radiation factor for photons",
            "right": "Equals 1"
          }
        }
      },
      "interaction:rtg-2026:m21:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Which unit applies to each quantity? Sort each card.",
        "help": "Any quantity that uses a weighting factor is expressed in sievert.",
        "feedback": {
          "correct": "Right: unweighted energy uses gray; anything with radiation or tissue weights uses sievert.",
          "incorrect": "Check whether the card applies a weighting factor: no weight means gray; with weights means sievert."
        },
        "prompt": "Which unit applies to each quantity? Sort each card.",
        "categories": {
          "group:rtg-2026:m21:aula-02:i3:a": "Gray (Gy)",
          "group:rtg-2026:m21:aula-02:i3:b": "Sievert (Sv)"
        },
        "items": {
          "item:rtg-2026:m21:aula-02:i3:4": "Weighted sum across multiple organs",
          "item:rtg-2026:m21:aula-02:i3:1": "Energy deposited per kilogram",
          "item:rtg-2026:m21:aula-02:i3:3": "Dose in a tissue block without weights",
          "item:rtg-2026:m21:aula-02:i3:2": "Organ dose weighted by radiation type"
        }
      },
      "interaction:rtg-2026:m21:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Two beams, one of photons and one of heavy particles, deposit the same energy per kilogram in the same tissue block. What differs between them?",
        "help": "Energy per kilogram is identical. What does the next quantity add?",
        "feedback": {
          "correct": "Right: absorbed dose is equal, but equivalent dose weights radiation type.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Two beams, one of photons and one of heavy particles, deposit the same energy per kilogram in the same tissue block. What differs between them?",
        "options": {
          "option:rtg-2026:m21:aula-02:i4:a": {
            "label": "Absorbed dose, which becomes higher for the particles",
            "explanation": "Energy per kilogram is the same, so absorbed dose is equal."
          },
          "option:rtg-2026:m21:aula-02:i4:b": {
            "label": "Equivalent dose, due to the particles' radiation factor",
            "explanation": "Right: absorbed dose is equal, but equivalent dose weights radiation type."
          },
          "option:rtg-2026:m21:aula-02:i4:c": {
            "label": "The photon weighting factor, which is no longer 1",
            "explanation": "The radiation weighting factor for photons stays 1."
          },
          "option:rtg-2026:m21:aula-02:i4:d": {
            "label": "The number of organs summed into effective dose",
            "explanation": "This comparison involves only one tissue block, with no organ sum."
          }
        }
      },
      "interaction:rtg-2026:m21:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about dose quantities.",
        "help": "Recall what each quantity adds or weights.",
        "feedback": {
          "correct": "You separated what each quantity answers and its limits of use.",
          "incorrect": "Reread the concept: gray applies no weights, sievert applies weights, and none of them predicts an individual's risk."
        },
        "prompt": "Judge each statement about dose quantities.",
        "statements": {
          "statement:rtg-2026:m21:aula-02:i5:1": {
            "text": "Effective dose represents the whole body, not just a single organ.",
            "explanation": "True: it sums weighted equivalent doses across multiple organs."
          },
          "statement:rtg-2026:m21:aula-02:i5:2": {
            "text": "Absorbed dose in gray already includes radiation type and organ weights.",
            "explanation": "False: gray counts only energy per kilogram, with no weighting factors."
          },
          "statement:rtg-2026:m21:aula-02:i5:3": {
            "text": "For photons, the radiation weighting factor equals 1.",
            "explanation": "True: for photons, equivalent dose in sievert has the same numeric value as absorbed dose in gray."
          },
          "statement:rtg-2026:m21:aula-02:i5:4": {
            "text": "Effective dose tells you the exact risk for one specific person.",
            "explanation": "False: weighting factors use reference averages for protection, not individual predictions."
          }
        }
      },
      "step:rtg-2026:m21:aula-02:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can state what each dose answers: absorbed in gray, equivalent and effective in sievert, and remember they serve radiation protection rather than individual risk.",
        "dialogue": {
          "lines": [
            {
              "text": "Now that badge report starts to make real sense."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m21:aula-03": {
      "step:rtg-2026:m21:aula-03:abertura": {
        "kind": "presentation",
        "title": "The Personal Dosimeter",
        "body": "Today you will learn where each dosimeter is worn, what it records, and what never to do with it.",
        "dialogue": {
          "setting": "X-ray room, before the shift",
          "lines": [
            {
              "text": "Caio, why are you wearing one badge on your chest and another on your finger?"
            },
            {
              "text": "Each one tracks a different part of the body. And there is a third one that never leaves the wall."
            },
            {
              "text": "Let's find out what each one belongs to."
            }
          ]
        }
      },
      "step:rtg-2026:m21:aula-03:conceito": {
        "kind": "presentation",
        "title": "Which dosimeter goes where",
        "body": "A personal dosimeter records the wearer's dose over a monitoring period; it does not block radiation. A torso dosimeter represents the body, a ring dosimeter tracks the hand, and one near the eye, or at the collar, helps estimate eye lens dose. A control dosimeter stays away from sources to measure background radiation. With a lead apron, facility policy defines badge placement and whether a second badge is worn; the figure shows one setup. Wear only your own badge, and store it away from radiation sources off shift.",
        "keyPoints": [
          "It records the wearer's dose and does not protect against radiation.",
          "Each location tracks a body region: torso, hand, eye.",
          "The control dosimeter stays stored away from sources, never worn on shift."
        ]
      },
      "interaction:rtg-2026:m21:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous lesson, which factor in equivalent dose equals 1 for photons?",
        "help": "Think of the factor based on radiation type, not the organ.",
        "feedback": {
          "correct": "Right: it weights radiation type and equals 1 for photons.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous lesson, which factor in equivalent dose equals 1 for photons?",
        "options": {
          "option:rtg-2026:m21:aula-03:i1:a": {
            "label": "The tissue weighting factor",
            "explanation": "That factor weights each organ in effective dose."
          },
          "option:rtg-2026:m21:aula-03:i1:b": {
            "label": "The gray unit",
            "explanation": "Gray is the unit of absorbed dose, not a weighting factor."
          },
          "option:rtg-2026:m21:aula-03:i1:c": {
            "label": "The radiation weighting factor",
            "explanation": "Right: it weights radiation type and equals 1 for photons."
          },
          "option:rtg-2026:m21:aula-03:i1:d": {
            "label": "The source activity",
            "explanation": "Activity is measured in becquerel and does not weight dose."
          }
        }
      },
      "interaction:rtg-2026:m21:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label the dosimeters in the figure by tapping each tag and its spot.",
        "help": "Four dosimeters: one on the body, one on the hand, one on the head, and one off the worker.",
        "feedback": {
          "correct": "Spot on: torso, hand, eye, and the control badge hanging on the board away from the beam.",
          "incorrect": "At least one tag is out of place: match each dosimeter to the body region it represents."
        },
        "prompt": "Label the dosimeters in the figure by tapping each tag and its spot.",
        "points": {
          "point:rtg-2026:m21:aula-03:i2:1": "on the chest, in front of the blue apron",
          "point:rtg-2026:m21:aula-03:i2:2": "on the hand of the outstretched arm",
          "point:rtg-2026:m21:aula-03:i2:3": "on the head, clipped to the glasses temple",
          "point:rtg-2026:m21:aula-03:i2:4": "on the right, hanging on a wall board"
        },
        "labels": {
          "label:rtg-2026:m21:aula-03:i2:2": "Ring dosimeter",
          "label:rtg-2026:m21:aula-03:i2:3": "Eye dosimeter",
          "label:rtg-2026:m21:aula-03:i2:5": "Foot dosimeter",
          "label:rtg-2026:m21:aula-03:i2:4": "Control dosimeter",
          "label:rtg-2026:m21:aula-03:i2:1": "Torso dosimeter"
        }
      },
      "interaction:rtg-2026:m21:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: Select every practice that follows proper personal dosimeter use.",
        "help": "The reading must reflect the wearer in the facility-specified position.",
        "feedback": {
          "correct": "You picked all three proper practices and left out the ones that distort the reading.",
          "incorrect": "Reread the concept: personal badge only, worn per facility policy, and stored away from sources off shift."
        },
        "prompt": "Select every practice that follows proper personal dosimeter use.",
        "options": {
          "option:rtg-2026:m21:aula-03:i3:a": {
            "label": "Lend your badge to a coworker who forgot theirs",
            "explanation": "A dosimeter is personal: the reading must belong to one wearer."
          },
          "option:rtg-2026:m21:aula-03:i3:b": {
            "label": "Wear only your own dosimeter",
            "explanation": "Right: the reading is valid only for the person who wears it."
          },
          "option:rtg-2026:m21:aula-03:i3:c": {
            "label": "Move it on your own to get a lower reading",
            "explanation": "Placement follows facility policy; moving it to lower numbers skews the log."
          },
          "option:rtg-2026:m21:aula-03:i3:d": {
            "label": "Wear it in the position set by the facility",
            "explanation": "Right: with a lead apron, for example, facility policy sets the placement."
          },
          "option:rtg-2026:m21:aula-03:i3:e": {
            "label": "Leave it hanging in the imaging room during the shift",
            "explanation": "Hanging in the room records room radiation, not your own dose."
          },
          "option:rtg-2026:m21:aula-03:i3:f": {
            "label": "Store it away from radiation sources off shift",
            "explanation": "Right: near a source, it would record dose nobody received."
          }
        }
      },
      "interaction:rtg-2026:m21:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about dosimeters.",
        "help": "Think about what each badge measures and who sets the placement rules.",
        "feedback": {
          "correct": "You separated proper dosimeter use from actions that corrupt the reading.",
          "incorrect": "Revisit the basics: each badge tracks a region, the control badge is never worn, and apron placement follows facility policy."
        },
        "prompt": "Judge each statement about dosimeters.",
        "statements": {
          "statement:rtg-2026:m21:aula-03:i4:1": {
            "text": "A ring dosimeter records the dose to the wearer's hand.",
            "explanation": "True: the ring tracks the hand, while the torso badge tracks the body."
          },
          "statement:rtg-2026:m21:aula-03:i4:2": {
            "text": "The control dosimeter should be worn by staff entering the room.",
            "explanation": "False: it stays stored away from sources and measures only background radiation."
          },
          "statement:rtg-2026:m21:aula-03:i4:3": {
            "text": "Leaving a badge alone in the beam is a good way to test it.",
            "explanation": "False: testing belongs to safety staff; in the beam it records dose nobody received."
          },
          "statement:rtg-2026:m21:aula-03:i4:4": {
            "text": "Facility policy sets whether the torso badge goes over or under an apron.",
            "explanation": "True: the figure shows one setup, not a universal rule."
          }
        }
      },
      "interaction:rtg-2026:m21:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the sentence about an exam done outside the x-ray room.",
        "help": "Which badge belongs to one worker, and which never leaves storage?",
        "feedback": {
          "correct": "Right: the personal dosimeter stays with the worker everywhere, while the control badge stays stored away from sources.",
          "incorrect": "Think about each badge's role: one tracks one person's dose, while the other measures only background and stays put."
        },
        "prompt": "Complete the sentence about an exam done outside the x-ray room.",
        "segments": [
          "During a bedside radiograph on the inpatient unit, the ",
          " dosimeter goes with the worker, and the control dosimeter stays ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m21:aula-03:i5:3": "shared",
          "token:rtg-2026:m21:aula-03:i5:1": "personal",
          "token:rtg-2026:m21:aula-03:i5:5": "exposed",
          "token:rtg-2026:m21:aula-03:i5:2": "stored away",
          "token:rtg-2026:m21:aula-03:i5:4": "at bedside"
        }
      },
      "step:rtg-2026:m21:aula-03:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can state what each dosimeter tracks, where the control badge belongs, and what never to do with yours: lend it out, move it on your own, or leave it near sources.",
        "dialogue": {
          "lines": [
            {
              "text": "And what if a reading looks off? We will cover that in the last lesson."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m21:aula-04": {
      "step:rtg-2026:m21:aula-04:abertura": {
        "kind": "presentation",
        "title": "What the Equipment Reports",
        "body": "Today you will learn to read dose-area product as an equipment indicator without treating it as patient dose.",
        "dialogue": {
          "setting": "Control room",
          "lines": [
            {
              "text": "After the exam, a number in Gy·cm² popped up on the screen. Is that the patient's dose?"
            },
            {
              "text": "Good question. What two things do you think that number multiplies?"
            },
            {
              "text": "Today's math involves the field size and tube output."
            }
          ]
        }
      },
      "step:rtg-2026:m21:aula-04:conceito": {
        "kind": "presentation",
        "title": "An equipment number",
        "body": "Dose-area product (DAP, also called kerma-area product or KAP) is an equipment indicator multiplying beam radiation by field area. A chamber on the collimator measures the beam. Units vary by system, such as Gy·cm² or µGy·m². At equal output, a wider field raises the reading. Because low dose over a wide area and high dose over a small area yield the same number, it is neither patient dose nor skin dose.",
        "keyPoints": [
          "Multiplies beam radiation by field area.",
          "It is an equipment indicator, not patient dose.",
          "Questions about the value go to the person in charge."
        ]
      },
      "interaction:rtg-2026:m21:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous lesson, whose dose did the personal dosimeter record?",
        "help": "Recall who wears the badge and whom the reading belongs to.",
        "feedback": {
          "correct": "Right: a personal dosimeter belongs to one individual.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous lesson, whose dose did the personal dosimeter record?",
        "options": {
          "option:rtg-2026:m21:aula-04:i1:a": {
            "label": "The patient having the exam",
            "explanation": "A personal dosimeter tracks the staff member wearing it."
          },
          "option:rtg-2026:m21:aula-04:i1:b": {
            "label": "The wearer over the period",
            "explanation": "Right: a personal dosimeter belongs to one individual."
          },
          "option:rtg-2026:m21:aula-04:i1:c": {
            "label": "The whole room, not any person",
            "explanation": "Monitoring room background is not the personal dosimeter's job."
          },
          "option:rtg-2026:m21:aula-04:i1:d": {
            "label": "Anyone walking through the room",
            "explanation": "The reading applies only to the person who wore it."
          }
        }
      },
      "interaction:rtg-2026:m21:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the sentence using words from the bank.",
        "help": "What gets multiplied by beam radiation is a measurement of the field.",
        "feedback": {
          "correct": "Right: beam times field area, in a unit that varies by equipment.",
          "incorrect": "Reread the concept: the product involves field size, and the unit depends on the equipment displaying it."
        },
        "prompt": "Complete the sentence using words from the bank.",
        "segments": [
          "Dose-area product multiplies beam radiation by field ",
          ", and the displayed unit varies by ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m21:aula-04:i2:4": "patient",
          "token:rtg-2026:m21:aula-04:i2:1": "area",
          "token:rtg-2026:m21:aula-04:i2:5": "temperature",
          "token:rtg-2026:m21:aula-04:i2:3": "thickness",
          "token:rtg-2026:m21:aula-04:i2:2": "equipment"
        }
      },
      "interaction:rtg-2026:m21:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Rapid round: Mark each statement about dose-area product as true or false.",
        "help": "Read each statement carefully before choosing.",
        "feedback": {
          "correct": "You separated an equipment indicator from patient dose.",
          "incorrect": "Reread the concept: the value depends on beam and area, and does not reveal dose at a single spot."
        },
        "prompt": "Mark each statement about dose-area product as true or false.",
        "statements": {
          "statement:rtg-2026:m21:aula-04:i3:1": {
            "text": "Dose-area product is the dose absorbed by the patient.",
            "explanation": "False: it is an equipment indicator, not patient dose."
          },
          "statement:rtg-2026:m21:aula-04:i3:2": {
            "text": "At the same output, a wider field gives a higher value.",
            "explanation": "True: the value grows as field area increases."
          },
          "statement:rtg-2026:m21:aula-04:i3:3": {
            "text": "The displayed number is an equipment indicator.",
            "explanation": "True: the system calculates it from beam radiation and area."
          },
          "statement:rtg-2026:m21:aula-04:i3:4": {
            "text": "A single reading tells you a person's skin dose.",
            "explanation": "False: the same reading can come from different dose and area combinations."
          },
          "statement:rtg-2026:m21:aula-04:i3:5": {
            "text": "The displayed unit can vary from one system to another.",
            "explanation": "True: Gy·cm² is one example, and systems may use different units."
          },
          "statement:rtg-2026:m21:aula-04:i3:6": {
            "text": "Two exams with the same value gave the same dose at every point.",
            "explanation": "False: low dose over a wide area and high dose over a small area give the same product."
          },
          "statement:rtg-2026:m21:aula-04:i3:7": {
            "text": "At the same output, collimating tighter lowers the reading.",
            "explanation": "True: smaller field area lowers the product."
          }
        }
      },
      "interaction:rtg-2026:m21:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you answer within your role as a student?",
        "help": "State what the number is and who interprets the case.",
        "feedback": {
          "correct": "Right: you explain what the number is and direct interpretation to the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you answer within your role as a student?",
        "context": "After a practice exam, the screen displays dose-area product. Duda asks: so is that the dose the patient received on the skin?",
        "options": {
          "option:rtg-2026:m21:aula-04:i4:a": {
            "label": "Yes, the displayed value is the dose received on the skin",
            "explanation": "That number does not tell you skin dose."
          },
          "option:rtg-2026:m21:aula-04:i4:b": {
            "label": "Yes, as long as the unit is gray times square centimeters",
            "explanation": "The unit does not turn an equipment indicator into patient dose."
          },
          "option:rtg-2026:m21:aula-04:i4:c": {
            "label": "No: it is an equipment indicator, and the team interprets it",
            "explanation": "Right: you explain what the number is and direct interpretation to the team."
          },
          "option:rtg-2026:m21:aula-04:i4:d": {
            "label": "Not sure, so I will calculate the patient's dose from it",
            "explanation": "Students do not calculate patient dose; the team handles that."
          }
        }
      },
      "interaction:rtg-2026:m21:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: Select everything that changes the equipment's dose-area product reading.",
        "help": "Only the beam and the field enter the calculation.",
        "feedback": {
          "correct": "You selected field size and output, which enter the product, and left out display settings.",
          "incorrect": "Review: the product comes from beam output and field area; display changes do not affect it."
        },
        "prompt": "Select everything that changes the equipment's dose-area product reading.",
        "options": {
          "option:rtg-2026:m21:aula-04:i5:a": {
            "label": "Adjusting window width on the display monitor",
            "explanation": "Windowing changes display only, not the beam or field."
          },
          "option:rtg-2026:m21:aula-04:i5:b": {
            "label": "Opening the field wider at the same output",
            "explanation": "Right: a larger field area raises the product."
          },
          "option:rtg-2026:m21:aula-04:i5:c": {
            "label": "Changing brightness on the viewing screen",
            "explanation": "Brightness belongs to the display, not the beam."
          },
          "option:rtg-2026:m21:aula-04:i5:d": {
            "label": "Increasing beam output at the same field size",
            "explanation": "Right: more radiation over the same area raises the product."
          }
        }
      },
      "step:rtg-2026:m21:aula-04:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can read dose-area product as an equipment indicator that rises with output and field size, and refer questions to the team without treating it as patient dose.",
        "dialogue": {
          "lines": [
            {
              "text": "A number on the console is not a dose report, and now you can explain what it actually is."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m21:aula-05": {
      "step:rtg-2026:m21:aula-05:abertura": {
        "kind": "presentation",
        "title": "Distance and Shielding in Numbers",
        "body": "Today you will learn to predict how distance and shielding layers change a relative reading in a simplified model.",
        "dialogue": {
          "setting": "Teaching lab",
          "lines": [
            {
              "text": "Everyone knows stepping back helps. The question is: by how much?"
            },
            {
              "text": "And what about shielding? How much does each layer cut?"
            },
            {
              "text": "Let's test it in the model, predicting before we move anything."
            }
          ]
        }
      },
      "step:rtg-2026:m21:aula-05:conceito": {
        "kind": "presentation",
        "title": "Distance and layers, in fractions",
        "body": "In this model, a point source emits radiation and the relative reading drops with the square of the distance: at 2 m, one-fourth of the 1 m reading remains, and at 3 m, one-ninth. Shielding is counted in half-value layers (HVLs): each layer lets half pass through. Two layers leave one-fourth, and three leave one-eighth. These readings are fractions of the starting value, not anyone's dose. This applies only to this simplified model, not to a real clinical beam.",
        "keyPoints": [
          "Distance: the reading drops with the square of the distance.",
          "Each half-value layer lets half pass through.",
          "Relative reading in this model only, not a dose."
        ]
      },
      "interaction:rtg-2026:m21:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous lesson, why is dose-area product not the patient's dose?",
        "help": "Think about what two identical readings can hide.",
        "feedback": {
          "correct": "Right: dose and area can trade places without changing the product.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous lesson, why is dose-area product not the patient's dose?",
        "options": {
          "option:rtg-2026:m21:aula-05:i1:a": {
            "label": "Because it applies only to very small fields",
            "explanation": "The product applies to any field size."
          },
          "option:rtg-2026:m21:aula-05:i1:b": {
            "label": "Because the reading varies from one practice exam to another",
            "explanation": "Varying between exams does not explain the difference."
          },
          "option:rtg-2026:m21:aula-05:i1:c": {
            "label": "Because its unit is always expressed in sievert",
            "explanation": "Displayed units are like Gy·cm² and vary by equipment."
          },
          "option:rtg-2026:m21:aula-05:i1:d": {
            "label": "Equal values can come from different doses and areas",
            "explanation": "Right: dose and area can trade places without changing the product."
          }
        }
      },
      "interaction:rtg-2026:m21:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Adjust the control: Move the source away until the relative reading drops below 10% of the starting value.",
        "help": "At 3 m the reading is one-ninth. Is that already below 10%?",
        "feedback": {
          "correct": "Right: from 3.5 m onward, the reading stays below 10% of the starting value in this model.",
          "incorrect": "Not quite there yet: the reading drops with the square of the distance, so watch the value as you move back."
        },
        "prompt": "Move the source away until the relative reading drops below 10% of the starting value.",
        "hints": {
          "tooLow": "The reading is still above 10%: move the source farther from the measurement point.",
          "tooHigh": "You moved farther than needed: bring the source a little closer."
        }
      },
      "interaction:rtg-2026:m21:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Adjust the control: Add half-value layers until only one-eighth of the radiation passes through.",
        "help": "Half, half of half, and half once more.",
        "feedback": {
          "correct": "Right: three half-value layers, each letting half pass, leave one-eighth.",
          "incorrect": "Not quite there yet: each layer lets half of the incoming radiation pass through."
        },
        "prompt": "Add half-value layers until only one-eighth of the radiation passes through.",
        "hints": {
          "tooLow": "More than one-eighth still gets through: add more half-value layers.",
          "tooHigh": "You went past the target: remove one half-value layer."
        }
      },
      "interaction:rtg-2026:m21:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Before adjusting the model, match each change to the expected reading.",
        "help": "Square the factor for distance; divide by two for each layer.",
        "feedback": {
          "correct": "Right: distance squares the factor, and each layer divides by two.",
          "incorrect": "Try again: distance works by squaring, and each layer cuts what reaches it in half."
        },
        "prompt": "Before adjusting the model, match each change to the expected reading.",
        "pairs": {
          "pair:rtg-2026:m21:aula-05:i4:1": {
            "left": "Triple the distance",
            "right": "Reading drops to one-ninth"
          },
          "pair:rtg-2026:m21:aula-05:i4:2": {
            "left": "Double the distance",
            "right": "Reading drops to one-fourth"
          },
          "pair:rtg-2026:m21:aula-05:i4:3": {
            "left": "Add one layer",
            "right": "Half passes through"
          },
          "pair:rtg-2026:m21:aula-05:i4:4": {
            "left": "Add four layers",
            "right": "One-sixteenth passes through"
          }
        }
      },
      "interaction:rtg-2026:m21:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about this model.",
        "help": "For distance, square the factor; for layers, divide by two each time.",
        "feedback": {
          "correct": "You used the model while keeping its limits in mind.",
          "incorrect": "Reread: distance and layers give fractions of the starting reading in this model only."
        },
        "prompt": "Judge each statement about this model.",
        "statements": {
          "statement:rtg-2026:m21:aula-05:i5:1": {
            "text": "In this model, at 4 m one-sixteenth of the 1 m reading remains.",
            "explanation": "True: four times the distance divides the reading by four squared, which is sixteen."
          },
          "statement:rtg-2026:m21:aula-05:i5:2": {
            "text": "A 25% relative reading equals someone's monthly occupational dose.",
            "explanation": "False: it is a fraction of the starting reading in the model, not anyone's dose."
          },
          "statement:rtg-2026:m21:aula-05:i5:3": {
            "text": "In this model, three layers let less radiation through than two.",
            "explanation": "True: each added layer reduces what passes through."
          },
          "statement:rtg-2026:m21:aula-05:i5:4": {
            "text": "This works only as a simplified model, not for real beams.",
            "explanation": "True: the model simplifies the physics, and real beams do not follow these fractions strictly."
          }
        }
      },
      "step:rtg-2026:m21:aula-05:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can predict the remaining fraction in the model after changing distance or adding layers, while keeping in mind these are relative fractions, not dose.",
        "dialogue": {
          "lines": [
            {
              "text": "Now let's see what to do when a real number looks out of place."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m21:aula-06": {
      "step:rtg-2026:m21:aula-06:abertura": {
        "kind": "presentation",
        "title": "Reading an Occupational Dose Log",
        "body": "Today you will learn to spot an unusual reading in a dose log, pause, and bring it to the radiation safety officer.",
        "dialogue": {
          "setting": "Department break room",
          "lines": [
            {
              "text": "The monthly report is in. My torso reading came back way higher than usual."
            },
            {
              "text": "Could the dosimeter be broken? Can you fix the number?"
            },
            {
              "text": "Hold on. First, what can you actually do with a number that looks off?"
            }
          ]
        }
      },
      "step:rtg-2026:m21:aula-06:conceito": {
        "kind": "presentation",
        "title": "A reading that stands out",
        "body": "A dose log tracks each worker's exposure over a monitoring period. An unusual reading compared with past reports may stem from work habits or dosimeter handling: exposure time, badge placement, or where it was stored. As a student, you do not explain away, edit, or discard the value. You pause, describe what you know (dates, badge placement, and tasks), and bring the log to the radiation safety officer (RSO), who investigates the cause by checking both the reading and work practices.",
        "keyPoints": [
          "Unusual reading: pause and describe what you know.",
          "Bring it to the radiation safety officer, who investigates.",
          "Never explain away, edit, or discard the value on your own."
        ]
      },
      "interaction:rtg-2026:m21:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In Lesson 5, the model's readings were:",
        "help": "Recall what the model said about the meaning of those percentages.",
        "feedback": {
          "correct": "Right: they were relative readings from the model only.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In Lesson 5, the model's readings were:",
        "options": {
          "option:rtg-2026:m21:aula-06:i1:a": {
            "label": "Fractions of the starting reading, not dose",
            "explanation": "Right: they were relative readings from the model only."
          },
          "option:rtg-2026:m21:aula-06:i1:b": {
            "label": "The dose received by a worker during the month",
            "explanation": "The model does not represent any person's dose."
          },
          "option:rtg-2026:m21:aula-06:i1:c": {
            "label": "The worker's annual occupational dose limit",
            "explanation": "The model does not deal with dose limits."
          },
          "option:rtg-2026:m21:aula-06:i1:d": {
            "label": "The dose absorbed by the patient during an exam",
            "explanation": "The model does not calculate patient dose."
          }
        }
      },
      "interaction:rtg-2026:m21:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: On this month's report, torso, eye, and control readings look normal, but the ring reading is much higher. Tap the body site whose reading you will describe to the safety officer.",
        "help": "The ring is on the hand of the outstretched arm.",
        "feedback": {
          "correct": "Right: the ring tracks the hand, and that is what you describe to the safety officer.",
          "incorrect": "That spot is not the ring badge: check which reading stood out and recall which body part it tracks."
        },
        "prompt": "On this month's report, torso, eye, and control readings look normal, but the ring reading is much higher. Tap the body site whose reading you will describe to the safety officer.",
        "regions": {
          "region:rtg-2026:m21:aula-06:i2:1": "Chest",
          "region:rtg-2026:m21:aula-06:i2:2": "Outstretched hand",
          "region:rtg-2026:m21:aula-06:i2:3": "Eye",
          "region:rtg-2026:m21:aula-06:i2:4": "Wall board"
        }
      },
      "interaction:rtg-2026:m21:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Caio received a report with an unusual reading. Help him handle it.",
        "help": "Investigating the cause and checking the badge belong to the safety officer, not the student.",
        "feedback": {
          "correct": "You paused, left the value untouched, and shared what you remembered with the safety officer.",
          "incorrect": "Review the turn: pause, describe what you know, and bring the untouched value to the safety officer."
        },
        "prompt": "Caio received a report with an unusual reading. Help him handle it.",
        "turns": {
          "turn:rtg-2026:m21:aula-06:i3:1": {
            "line": "My torso reading came back much higher than previous months. What would you do first?",
            "options": {
              "option:rtg-2026:m21:aula-06:i3:1a": {
                "label": "Pause and bring the report to the radiation safety officer.",
                "reply": "Okay, I will bring the report today."
              },
              "option:rtg-2026:m21:aula-06:i3:1b": {
                "label": "Wait until next month to see if the reading repeats before telling anyone.",
                "reply": "Okay, I will wait until next month."
              },
              "option:rtg-2026:m21:aula-06:i3:1c": {
                "label": "Blame it on an old badge and just leave the matter alone.",
                "reply": "Okay, I will leave it alone then."
              }
            }
          },
          "turn:rtg-2026:m21:aula-06:i3:2": {
            "line": "There is a notes field on the log. Can I just adjust the number back to my usual value?",
            "options": {
              "option:rtg-2026:m21:aula-06:i3:2a": {
                "label": "Adjust it, as long as you write down the reason next to it.",
                "reply": "Okay, I will adjust it and add a note."
              },
              "option:rtg-2026:m21:aula-06:i3:2b": {
                "label": "Adjust it just a little so it looks closer to your usual reading.",
                "reply": "Okay, I will adjust it just a little."
              },
              "option:rtg-2026:m21:aula-06:i3:2c": {
                "label": "Leave the value untouched and bring it as it is.",
                "reply": "Okay, I will bring the number as it is."
              }
            }
          },
          "turn:rtg-2026:m21:aula-06:i3:3": {
            "line": "I just remembered my badge hung on a hook inside the room for several exams while I was at the console. Should I mention that?",
            "options": {
              "option:rtg-2026:m21:aula-06:i3:3a": {
                "label": "Mention it only if the reading passes the annual dose limit.",
                "reply": "Okay, I will mention it only if it passes the limit."
              },
              "option:rtg-2026:m21:aula-06:i3:3b": {
                "label": "Share what you remember: dates, location, and tasks.",
                "reply": "Okay, I will share all of that."
              },
              "option:rtg-2026:m21:aula-06:i3:3c": {
                "label": "Skip it: the safety officer only needs the number on the report.",
                "reply": "Okay, I will just bring the number."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m21:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each action when facing an unusual dose reading.",
        "help": "Describing and handing in the original helps; erasing, editing, or explaining it away does not.",
        "feedback": {
          "correct": "You separated what belongs in the report from what nobody should do alone.",
          "incorrect": "Ask of each action: does it report the facts to the safety officer, or alter and explain away the value alone?"
        },
        "prompt": "Sort each action when facing an unusual dose reading.",
        "categories": {
          "group:rtg-2026:m21:aula-06:i4:a": "Bring to safety officer",
          "group:rtg-2026:m21:aula-06:i4:b": "Never do on your own"
        },
        "items": {
          "item:rtg-2026:m21:aula-06:i4:5": "Lower the value to match usual reports",
          "item:rtg-2026:m21:aula-06:i4:3": "Erase the reading from the log",
          "item:rtg-2026:m21:aula-06:i4:1": "Describe the period and badge placement",
          "item:rtg-2026:m21:aula-06:i4:4": "Dismiss the reading as a faulty badge",
          "item:rtg-2026:m21:aula-06:i4:2": "Submit the log with the original reading"
        }
      },
      "interaction:rtg-2026:m21:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about an unusual dose reading.",
        "help": "Who investigates the cause?",
        "feedback": {
          "correct": "You separated what the student does from the safety officer's role.",
          "incorrect": "Reread: the student describes and reports; the safety officer checks the badge and the cause."
        },
        "prompt": "Judge each statement about an unusual dose reading.",
        "statements": {
          "statement:rtg-2026:m21:aula-06:i5:1": {
            "text": "A high reading alone proves someone exceeded the dose limit.",
            "explanation": "False: the number alone does not prove that; the safety officer investigates."
          },
          "statement:rtg-2026:m21:aula-06:i5:2": {
            "text": "The safety officer checks both the reading and work habits.",
            "explanation": "True: the investigation looks at both factors."
          },
          "statement:rtg-2026:m21:aula-06:i5:3": {
            "text": "A student can decide the cause of a high reading on their own.",
            "explanation": "False: the cause must be investigated, not guessed by a student."
          },
          "statement:rtg-2026:m21:aula-06:i5:4": {
            "text": "Describing what you recall from the period aids the review.",
            "explanation": "True: placement, storage location, and tasks all help the review."
          }
        }
      },
      "step:rtg-2026:m21:aula-06:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "When facing an unusual reading, you pause, describe what you know, and bring the untouched value to the radiation safety officer without explaining it away, editing, or discarding it.",
        "dialogue": {
          "lines": [
            {
              "text": "Pausing and describing what happened is radiation protection too."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m21:aula-01:c1": {
      "prompt": "In a diagram, a photon strikes a water molecule and a radical travels to DNA. Which action is this?",
      "options": {
        "option:rtg-2026:m21:aula-01:c1:a": "Direct action on DNA itself",
        "option:rtg-2026:m21:aula-01:c1:b": "Double-strand break by definition",
        "option:rtg-2026:m21:aula-01:c1:c": "Indirect action via cell water",
        "option:rtg-2026:m21:aula-01:c1:d": "Cellular repair driven by water"
      },
      "feedback": {
        "correct": "Right: the damage comes from a radical formed in water.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m21:aula-01:c2": {
      "prompt": "What sets a double-strand break apart from a single-strand break?",
      "options": {
        "option:rtg-2026:m21:aula-01:c2:a": "It breaks both strands, and repair is often imprecise",
        "option:rtg-2026:m21:aula-01:c2:b": "It always comes from direct action, and single from indirect",
        "option:rtg-2026:m21:aula-01:c2:c": "Single breaks cut both strands, and double cuts just one",
        "option:rtg-2026:m21:aula-01:c2:d": "It happens only in cells that do not divide at all"
      },
      "feedback": {
        "correct": "Right: two breaks close together on opposite strands are more serious and often repaired imprecisely.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m21:aula-02:c1": {
      "prompt": "What is the unit of absorbed dose, and what does it measure?",
      "options": {
        "option:rtg-2026:m21:aula-02:c1:a": "Sievert: energy deposited per kilogram",
        "option:rtg-2026:m21:aula-02:c1:b": "Gray: energy deposited per kilogram",
        "option:rtg-2026:m21:aula-02:c1:c": "Gray: weighted sum of multiple organs",
        "option:rtg-2026:m21:aula-02:c1:d": "Sievert: radiation weighting factor"
      },
      "feedback": {
        "correct": "Right: one gray equals one joule per kilogram.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m21:aula-02:c2": {
      "prompt": "A report lists a quantity in sievert that sums several organs, each with its own factor. Which quantity is it?",
      "options": {
        "option:rtg-2026:m21:aula-02:c2:a": "Absorbed dose",
        "option:rtg-2026:m21:aula-02:c2:b": "Equivalent dose",
        "option:rtg-2026:m21:aula-02:c2:c": "Source activity",
        "option:rtg-2026:m21:aula-02:c2:d": "Effective dose"
      },
      "feedback": {
        "correct": "Right: effective dose sums tissue-weighted equivalent doses.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m21:aula-03:c1": {
      "prompt": "Which part of the body does a ring dosimeter represent?",
      "options": {
        "option:rtg-2026:m21:aula-03:c1:a": "The whole body",
        "option:rtg-2026:m21:aula-03:c1:b": "The eye lens",
        "option:rtg-2026:m21:aula-03:c1:c": "The imaging room air",
        "option:rtg-2026:m21:aula-03:c1:d": "The wearer's hand"
      },
      "feedback": {
        "correct": "Right: the ring tracks dose to the hand.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m21:aula-03:c2": {
      "prompt": "A coworker suggests wearing the control dosimeter on shift since it is sitting unused. What do you reply?",
      "options": {
        "option:rtg-2026:m21:aula-03:c2:a": "It stays stored away from sources, never worn",
        "option:rtg-2026:m21:aula-03:c2:b": "Go ahead, it measures the same thing as a personal badge",
        "option:rtg-2026:m21:aula-03:c2:c": "Go ahead, as long as it is only for short exams",
        "option:rtg-2026:m21:aula-03:c2:d": "Go ahead, if your own badge is still in your locker"
      },
      "feedback": {
        "correct": "Right: wearing it on shift would ruin its background radiation measurement.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m21:aula-04:c1": {
      "prompt": "Two practice exams show the same dose-area product. What can you conclude?",
      "options": {
        "option:rtg-2026:m21:aula-04:c1:a": "The patient got the same skin dose in both exams",
        "option:rtg-2026:m21:aula-04:c1:b": "The field size was identical in both exams",
        "option:rtg-2026:m21:aula-04:c1:c": "Only that the indicator matches; local dose may differ",
        "option:rtg-2026:m21:aula-04:c1:d": "The equipment is out of calibration and needs service"
      },
      "feedback": {
        "correct": "Right: the same value can come from different dose and area combinations.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m21:aula-04:c2": {
      "prompt": "With tube output held constant, the field is opened wider. What happens to the displayed value?",
      "options": {
        "option:rtg-2026:m21:aula-04:c2:a": "It drops because the radiation spreads out",
        "option:rtg-2026:m21:aula-04:c2:b": "It rises because field area increases",
        "option:rtg-2026:m21:aula-04:c2:c": "It stays the same because only output matters",
        "option:rtg-2026:m21:aula-04:c2:d": "It turns into the patient's absorbed dose"
      },
      "feedback": {
        "correct": "Right: the product grows with field area.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m21:aula-05:c1": {
      "prompt": "In the model, the source moves from 1 m to 3 m. What fraction of the starting reading remains?",
      "options": {
        "option:rtg-2026:m21:aula-05:c1:a": "One-third",
        "option:rtg-2026:m21:aula-05:c1:b": "One-sixth",
        "option:rtg-2026:m21:aula-05:c1:c": "One-half",
        "option:rtg-2026:m21:aula-05:c1:d": "One-ninth"
      },
      "feedback": {
        "correct": "Right: the reading drops with the square of the distance.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m21:aula-05:c2": {
      "prompt": "In the model, how many half-value layers leave one-sixteenth of the radiation?",
      "options": {
        "option:rtg-2026:m21:aula-05:c2:a": "Two",
        "option:rtg-2026:m21:aula-05:c2:b": "Four",
        "option:rtg-2026:m21:aula-05:c2:c": "Eight",
        "option:rtg-2026:m21:aula-05:c2:d": "Sixteen"
      },
      "feedback": {
        "correct": "Right: halving four times leaves one-sixteenth.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m21:aula-06:c1": {
      "prompt": "A reading on the report stands out from usual values. What is the student's first step?",
      "options": {
        "option:rtg-2026:m21:aula-06:c1:a": "Adjust the value to match past reports before speaking up",
        "option:rtg-2026:m21:aula-06:c1:b": "Tell the team the cause as if you were certain",
        "option:rtg-2026:m21:aula-06:c1:c": "Pause, describe, and report to the safety officer",
        "option:rtg-2026:m21:aula-06:c1:d": "Wait until next month to compare the readings"
      },
      "feedback": {
        "correct": "Right: the case goes to the person who investigates.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m21:aula-06:c2": {
      "prompt": "Which information helps the person investigating the reading?",
      "options": {
        "option:rtg-2026:m21:aula-06:c2:a": "Where the badge was kept and tasks during that period",
        "option:rtg-2026:m21:aula-06:c2:b": "Your own estimate of the patient's exam dose",
        "option:rtg-2026:m21:aula-06:c2:c": "The student's guess about why the reading was high",
        "option:rtg-2026:m21:aula-06:c2:d": "A revised number adjusted to look more typical"
      },
      "feedback": {
        "correct": "Right: placement and tasks enter the review.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m21:aula-01": {
      "hook": "Finish the sentence: in indirect action, the radical comes from water struck by the...",
      "guided": {
        "prompt": "In indirect action, where does the radical that reaches DNA come from?",
        "options": {
          "option:rtg-2026:m21:aula-01:rg:a": "From the DNA strand itself",
          "option:rtg-2026:m21:aula-01:rg:b": "From cell water struck by the photon",
          "option:rtg-2026:m21:aula-01:rg:c": "From the x-ray tube",
          "option:rtg-2026:m21:aula-01:rg:d": "From the tungsten target nucleus"
        },
        "feedback": {
          "correct": "Right: the photon strikes cell water, forming the radical.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A classmate says DNA is damaged only when a photon hits it directly. What do you reply?",
        "options": {
          "option:rtg-2026:m21:aula-01:rt:a": "Right, water in the cell plays no role in DNA damage",
          "option:rtg-2026:m21:aula-01:rt:b": "Only indirect damage occurs; direct action does not exist",
          "option:rtg-2026:m21:aula-01:rt:c": "Only double breaks come from water; single ones from photons",
          "option:rtg-2026:m21:aula-01:rt:d": "There is also indirect action through cell water"
        },
        "feedback": {
          "correct": "Right: radicals formed in cell water also reach and damage DNA.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m21:aula-02": {
      "hook": "Finish the sentence: absorbed dose is energy deposited per...",
      "guided": {
        "prompt": "Which unit expresses absorbed dose?",
        "options": {
          "option:rtg-2026:m21:aula-02:rg:a": "Sievert",
          "option:rtg-2026:m21:aula-02:rg:b": "Becquerel",
          "option:rtg-2026:m21:aula-02:rg:c": "Gray",
          "option:rtg-2026:m21:aula-02:rg:d": "Hertz"
        },
        "feedback": {
          "correct": "Right: gray, equal to one joule per kilogram.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A study note claims effective dose predicts what will happen to a specific patient. How do you respond?",
        "options": {
          "option:rtg-2026:m21:aula-02:rt:a": "It is a protection quantity, not an individual forecast",
          "option:rtg-2026:m21:aula-02:rt:b": "That is accurate; effective dose forecasts each patient's fate",
          "option:rtg-2026:m21:aula-02:rt:c": "That is accurate, but only for photons with factor 1",
          "option:rtg-2026:m21:aula-02:rt:d": "That is false because effective dose is measured in gray"
        },
        "feedback": {
          "correct": "Right: its weighting factors are reference averages for protection.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m21:aula-03": {
      "hook": "Finish the sentence: the torso dosimeter records the dose to the...",
      "guided": {
        "prompt": "Which dosimeter records the dose to the body, rather than a single small region?",
        "options": {
          "option:rtg-2026:m21:aula-03:rg:a": "Ring dosimeter",
          "option:rtg-2026:m21:aula-03:rg:b": "Torso dosimeter",
          "option:rtg-2026:m21:aula-03:rg:c": "Control dosimeter",
          "option:rtg-2026:m21:aula-03:rg:d": "Foot dosimeter"
        },
        "feedback": {
          "correct": "Right: the torso dosimeter represents the body.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Your dosimeter fell onto the imaging room floor during a shift and may have been exposed. What is the right action?",
        "options": {
          "option:rtg-2026:m21:aula-03:rt:a": "Keep wearing it without telling anyone what happened",
          "option:rtg-2026:m21:aula-03:rt:b": "Swap it on your own for the control dosimeter",
          "option:rtg-2026:m21:aula-03:rt:c": "Notify the radiation safety officer and describe what happened",
          "option:rtg-2026:m21:aula-03:rt:d": "Throw the badge away and finish the shift without one"
        },
        "feedback": {
          "correct": "Right: pause, describe what happened, and ask for support.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m21:aula-04": {
      "hook": "Finish the sentence: dose-area product multiplies beam radiation by...",
      "guided": {
        "prompt": "What is the role of dose-area product during an exam?",
        "options": {
          "option:rtg-2026:m21:aula-04:rg:a": "The dose received on the patient's skin",
          "option:rtg-2026:m21:aula-04:rg:b": "A measure of image quality on the monitor",
          "option:rtg-2026:m21:aula-04:rg:c": "The dose to the imaging professional in the room",
          "option:rtg-2026:m21:aula-04:rg:d": "An equipment indicator, not patient dose"
        },
        "feedback": {
          "correct": "Right: it reflects beam radiation and field area.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A family member asks whether the number on the screen is safe for the patient. What do you do?",
        "options": {
          "option:rtg-2026:m21:aula-04:rt:a": "Explain what the indicator is and refer the question",
          "option:rtg-2026:m21:aula-04:rt:b": "Say it is safe simply because the number is on screen",
          "option:rtg-2026:m21:aula-04:rt:c": "Calculate the patient's dose and share your result",
          "option:rtg-2026:m21:aula-04:rt:d": "Ask them not to ask questions during the exam"
        },
        "feedback": {
          "correct": "Right: you explain the concept and route the clinical question to the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m21:aula-05": {
      "hook": "Finish the sentence: doubling the distance drops the reading to...",
      "guided": {
        "prompt": "In a point-source model, the distance doubles. What happens to the reading?",
        "options": {
          "option:rtg-2026:m21:aula-05:rg:a": "Drops to one-third",
          "option:rtg-2026:m21:aula-05:rg:b": "Stays the same as before",
          "option:rtg-2026:m21:aula-05:rg:c": "Drops to one-fourth",
          "option:rtg-2026:m21:aula-05:rg:d": "Rises to double"
        },
        "feedback": {
          "correct": "Right: doubling distance leaves one-fourth.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In the model, the relative reading shows 12.5%. What conclusion fits a student's role?",
        "options": {
          "option:rtg-2026:m21:aula-05:rt:a": "It is a fraction of the starting reading, not a dose",
          "option:rtg-2026:m21:aula-05:rt:b": "Someone received 12.5% of the annual dose limit",
          "option:rtg-2026:m21:aula-05:rt:c": "The shielding in the model failed to block the beam",
          "option:rtg-2026:m21:aula-05:rt:d": "The model also applies directly to a real clinical beam"
        },
        "feedback": {
          "correct": "Right: it is only a relative reading from the model.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m21:aula-06": {
      "hook": "Finish the sentence: with an unusual reading, I pause, describe, and bring it to the...",
      "guided": {
        "prompt": "When facing an unusual dose reading, whom do you bring it to?",
        "options": {
          "option:rtg-2026:m21:aula-06:rg:a": "The radiation safety officer",
          "option:rtg-2026:m21:aula-06:rg:b": "The patient from the exam",
          "option:rtg-2026:m21:aula-06:rg:c": "The coworker on the next shift",
          "option:rtg-2026:m21:aula-06:rg:d": "Nobody, until the next monthly report"
        },
        "feedback": {
          "correct": "Right: that person investigates the reading and work practices.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A classmate thinks her reading is a badge error and wants to ignore it. What do you suggest?",
        "options": {
          "option:rtg-2026:m21:aula-06:rt:a": "Ignore it, because dosimeters make mistakes often",
          "option:rtg-2026:m21:aula-06:rt:b": "Bring the reading to the safety officer to review",
          "option:rtg-2026:m21:aula-06:rt:c": "Ask her to edit the number directly on the log",
          "option:rtg-2026:m21:aula-06:rt:d": "Swap the badge and forget the previous reading"
        },
        "feedback": {
          "correct": "Right: reviewing the reading belongs to the safety officer.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
