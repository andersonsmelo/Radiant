// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M03_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m03",
  "unitId": "unit:rtg-2026:m03",
  "contentVersion": "rtg-2026-m03-v1",
  "locale": "en-US",
  "materialSha256": "ef532023523001e6d32b004061e8266a866ed7377e43ec65bef2a7a28d7e91f7",
  "presentation": {
    "title": "Quantitative and Physics Foundations",
    "description": "Read units, proportions, and graphs, and connect atoms, waves, electricity, and magnetism to how imaging modalities work.",
    "unitTitle": "Quantitative and Physics Foundations",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Quantitative and Physics Foundations."
    }
  },
  "activities": {
    "activity:rtg-2026:m03:aula-01": {
      "step:rtg-2026:m03:aula-01:abertura": {
        "kind": "presentation",
        "title": "Units and Orders of Magnitude",
        "body": "Learn to compare measurements by checking the physical quantity, unit, and prefix.",
        "dialogue": {
          "setting": "Hands-on classroom",
          "lines": [
            {
              "text": "Caio, I wrote 80 for time and 80 for voltage on the worksheet. Same thing, right?"
            },
            {
              "text": "Eighty what? One was 80 ms, and the other was 80 kV. A number tells you only half the story if the unit is missing."
            },
            {
              "text": "For each value, ask what it measures and what unit it uses."
            }
          ]
        }
      },
      "step:rtg-2026:m03:aula-01:conceito": {
        "kind": "presentation",
        "title": "A measurement needs a number and a unit",
        "body": "Measurements compare a quantity with a standard and express it as a number with a unit. The SI has seven base units, including the second (s), meter (m), kilogram (kg), and ampere (A). Other SI units derive from them. Prefixes scale a unit: kilo (k) is one thousand times, mega (M) is one million times, milli (m) is one thousandth, and micro (µ) is one millionth. Each factor of ten is an order of magnitude. For example, 0.1 s and 100 ms express the same duration. Compare measurements of the same physical quantity in a common unit.",
        "keyPoints": [
          "A measurement needs both a number and a unit.",
          "A prefix changes how you write a measurement. The quantity stays the same.",
          "Check that both measurements describe the same physical quantity. Convert them to a common unit before comparing."
        ]
      },
      "interaction:rtg-2026:m03:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A recipe calls for 0.5 kg of flour, and your kitchen scale reads in grams. What should the display show?",
        "help": "Think about what the prefix kilo does to a gram.",
        "feedback": {
          "correct": "Kilo means one thousand. Multiply 0.5 by 1,000 to get 500 g. It's the same amount of flour in a different unit.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A recipe calls for 0.5 kg of flour, and your kitchen scale reads in grams. What should the display show?",
        "options": {
          "option:rtg-2026:m03:aula-01:i1:a": {
            "label": "5 g",
            "explanation": "That multiplies by ten. Kilo means one thousand times the unit, so try again with that factor."
          },
          "option:rtg-2026:m03:aula-01:i1:b": {
            "label": "50 g",
            "explanation": "This uses a factor of one hundred. The prefix kilo means one thousand. Try the calculation with that factor."
          },
          "option:rtg-2026:m03:aula-01:i1:c": {
            "label": "500 g",
            "explanation": "Kilo means one thousand. Multiply 0.5 by 1,000 to get 500 g. It's the same amount of flour in a different unit."
          },
          "option:rtg-2026:m03:aula-01:i1:d": {
            "label": "5,000 g",
            "explanation": "That would be 5 kg, ten times as much flour. Check where the decimal point moves when you multiply by 1,000."
          }
        }
      },
      "interaction:rtg-2026:m03:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Classify each SI prefix according to its effect on the unit.",
        "help": "First separate the prefixes that scale the unit up from those that scale it down.",
        "feedback": {
          "correct": "Kilo and mega scale the unit up. Milli and micro scale it down. Each step from micro to milli, milli to the base unit, the base unit to kilo, and kilo to mega changes by a factor of 1,000.",
          "incorrect": "Check the two similar symbols. Uppercase M means mega, which scales the unit up. Lowercase m means milli, which scales it down."
        },
        "prompt": "Classify each SI prefix according to its effect on the unit.",
        "categories": {
          "group:rtg-2026:m03:aula-01:i2:a": "Scales the unit up",
          "group:rtg-2026:m03:aula-01:i2:b": "Scales the unit down"
        },
        "items": {
          "item:rtg-2026:m03:aula-01:i2:1": "kilo (k)",
          "item:rtg-2026:m03:aula-01:i2:4": "micro (µ)",
          "item:rtg-2026:m03:aula-01:i2:3": "milli (m)",
          "item:rtg-2026:m03:aula-01:i2:2": "mega (M)"
        }
      },
      "interaction:rtg-2026:m03:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the durations in order from shortest to longest.",
        "help": "Convert them all to the same unit before comparing.",
        "feedback": {
          "correct": "In seconds, the order is 0.00005, then 0.002, then 0.1, and finally 3. The number 50 was the largest, but it had the smallest prefix.",
          "incorrect": "You put the numbers in order without using their prefixes. Convert all four durations to seconds and try again."
        },
        "prompt": "Put the durations in order from shortest to longest.",
        "items": {
          "item:rtg-2026:m03:aula-01:i3:3": "0.1 s",
          "item:rtg-2026:m03:aula-01:i3:4": "3 s",
          "item:rtg-2026:m03:aula-01:i3:2": "2 ms",
          "item:rtg-2026:m03:aula-01:i3:1": "50 µs"
        }
      },
      "interaction:rtg-2026:m03:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What should Duda do before using the value?",
        "help": "How much would the measurement change if you assumed the wrong unit? Who could confirm it?",
        "feedback": {
          "correct": "Pausing gives the person who can confirm the measurement a chance to clarify it. Use the value after you've confirmed the unit.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What should Duda do before using the value?",
        "context": "A classmate hands Duda a worksheet in the simulation. The time column says 20 with no unit. Most entries use ms, but one uses s. Prof. Lia is next door.",
        "options": {
          "option:rtg-2026:m03:aula-01:i4:a": {
            "label": "Assume ms, because that's what most lines use",
            "explanation": "Most entries use ms, but that doesn't tell you the unit for this one. 20 s is 1,000 times as long as 20 ms. Pause to verify it."
          },
          "option:rtg-2026:m03:aula-01:i4:b": {
            "label": "Pause, explain what's missing, and ask Prof. Lia for help",
            "explanation": "Pausing gives the person who can confirm the measurement a chance to clarify it. Use the value after you've confirmed the unit."
          },
          "option:rtg-2026:m03:aula-01:i4:c": {
            "label": "Fill in s on the worksheet, since it is the base unit",
            "explanation": "Filling in the unit yourself changes a classmate's record before you've verified the measurement. Ask someone who can confirm it."
          },
          "option:rtg-2026:m03:aula-01:i4:d": {
            "label": "Continue and ask at the end of the shift",
            "explanation": "Continuing would carry an uncertain value into the next steps. Verify the unit before using the number."
          }
        }
      },
      "interaction:rtg-2026:m03:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Two training sheets show 100 kV and 100 mA. Evaluate each statement about them.",
        "help": "Look at the letter that comes after the prefix in each value.",
        "feedback": {
          "correct": "Voltage and current measure different quantities. The numbers alone cannot tell you which measurement is larger.",
          "incorrect": "Some statements treated the number as if it was enough. Look at the unit after the prefix before comparing."
        },
        "prompt": "Two training sheets show 100 kV and 100 mA. Evaluate each statement about them.",
        "statements": {
          "statement:rtg-2026:m03:aula-01:i5:1": {
            "text": "Volts and amperes measure the same quantity.",
            "explanation": "A volt measures voltage, and an ampere measures current. The two units describe different quantities."
          },
          "statement:rtg-2026:m03:aula-01:i5:2": {
            "text": "The two values are the same, because the number is the same.",
            "explanation": "The number alone doesn't tell you what was measured. Check whether the units describe the same physical quantity first."
          },
          "statement:rtg-2026:m03:aula-01:i5:3": {
            "text": "You can only compare values of the same physical quantity.",
            "explanation": "Yes. You can tell which is larger once you know both values measure the same quantity and use the same unit."
          },
          "statement:rtg-2026:m03:aula-01:i5:4": {
            "text": "The kV value is greater because kilo is larger than milli.",
            "explanation": "Use prefixes to compare measurements of the same quantity. Here one worksheet shows voltage and the other shows current."
          }
        }
      },
      "step:rtg-2026:m03:aula-01:fecho": {
        "kind": "presentation",
        "title": "Read a measurement before using it",
        "body": "Look at the number, prefix, and unit. Convert to a common unit before comparing. If the unit is missing, pause and confirm it.",
        "dialogue": {
          "lines": [
            {
              "text": "The next time someone says \"eighty,\" you'll know what to ask. \"Eighty what?\""
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m03:aula-02": {
      "step:rtg-2026:m03:aula-02:abertura": {
        "kind": "presentation",
        "title": "Proportions and Graphs",
        "body": "Learn to read the axes and line on a simple graph and identify the relationship it shows.",
        "dialogue": {
          "setting": "Teaching lab",
          "lines": [
            {
              "text": "Duda, this practice graph shows the current-time product in mAs for several exposure times at a fixed current."
            },
            {
              "text": "I see a straight line going up. I just don't know what it's telling me."
            },
            {
              "text": "Start with the axes. What's on the horizontal axis, what's on the vertical axis, and what units do they use?"
            }
          ]
        }
      },
      "step:rtg-2026:m03:aula-02:conceito": {
        "kind": "presentation",
        "title": "Read the relationship from the graph",
        "body": "A graph shows how one quantity changes as another changes. Start with the quantity and unit on each axis. In a direct proportion, doubling one quantity doubles the other. The graph is a straight line through the origin. Its slope is the vertical change divided by the horizontal change. The slope has its own unit. In an inverse proportion, doubling one quantity halves the other. Under the inverse-square law, doubling the distance reduces intensity to one-fourth. This model assumes a small source that spreads energy evenly, with no absorption along the way.",
        "keyPoints": [
          "Read the quantity and unit on each axis before you look at the line.",
          "A straight line through the origin shows direct proportion.",
          "In the small-source model, doubling the distance cuts the intensity to one-fourth."
        ]
      },
      "interaction:rtg-2026:m03:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: You're looking at a new graph. What should you check first on each axis?",
        "help": "Think about what was missing from the number 80 on Duda's worksheet.",
        "feedback": {
          "correct": "The numbers need labels and units. Then each point gives you a measurement on both axes.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "You're looking at a new graph. What should you check first on each axis?",
        "options": {
          "option:rtg-2026:m03:aula-02:i1:a": {
            "label": "The line color and thickness",
            "explanation": "The color and thickness can help tell curves apart. Check the axes for the quantities and units."
          },
          "option:rtg-2026:m03:aula-02:i1:b": {
            "label": "The quantity it shows and its unit",
            "explanation": "The numbers need labels and units. Then each point gives you a measurement on both axes."
          },
          "option:rtg-2026:m03:aula-02:i1:c": {
            "label": "The largest number written at the end of the axis",
            "explanation": "The largest number only tells you where the scale ends. Look for what the number measures."
          },
          "option:rtg-2026:m03:aula-02:i1:d": {
            "label": "The point where the line ends on the paper",
            "explanation": "The end of the line is just one point among many, and you still don't know what it measures. Start with what the axes represent."
          }
        }
      },
      "interaction:rtg-2026:m03:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In a practice example, the tube current is fixed at 100 mA. At 0.1 s, the current-time product is 10 mAs. What do you expect at 0.2 s?",
        "help": "What happens to a product when only one of the factors doubles?",
        "feedback": {
          "correct": "At fixed current, doubling the time doubles the mAs. That's a straight line through the origin on the graph.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In a practice example, the tube current is fixed at 100 mA. At 0.1 s, the current-time product is 10 mAs. What do you expect at 0.2 s?",
        "options": {
          "option:rtg-2026:m03:aula-02:i2:a": {
            "label": "5 mAs",
            "explanation": "That would halve the product, as in an inverse proportion. Here you multiply the current by the time. Try the calculation again."
          },
          "option:rtg-2026:m03:aula-02:i2:b": {
            "label": "10 mAs",
            "explanation": "Keeping 10 mAs would ignore the longer time. The second factor has doubled."
          },
          "option:rtg-2026:m03:aula-02:i2:c": {
            "label": "40 mAs",
            "explanation": "The result would quadruple in a square relationship. Here you multiply two factors and only one doubles."
          },
          "option:rtg-2026:m03:aula-02:i2:d": {
            "label": "20 mAs",
            "explanation": "At fixed current, doubling the time doubles the mAs. That's a straight line through the origin on the graph."
          }
        }
      },
      "interaction:rtg-2026:m03:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the sentence about reading graphs with the words from the bank.",
        "help": "Ask the same question for each graph: What happens to y when x doubles?",
        "feedback": {
          "correct": "A line through the origin shows direct proportion. When doubling one quantity halves the other, the proportion is inverse. Ask what happens to y when x doubles.",
          "incorrect": "Try the doubling test. If x and y both double, the proportion is direct. If doubling x halves y, it's inverse."
        },
        "prompt": "Complete the sentence about reading graphs with the words from the bank.",
        "segments": [
          "A straight line through the origin shows a ",
          " proportion. If doubling x halves y, the proportion is ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m03:aula-02:i3:4": "horizontal",
          "token:rtg-2026:m03:aula-02:i3:2": "inverse",
          "token:rtg-2026:m03:aula-02:i3:3": "constant",
          "token:rtg-2026:m03:aula-02:i3:1": "direct"
        }
      },
      "interaction:rtg-2026:m03:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Order the steps to read a value on a line graph.",
        "help": "What do you need to know about the axes before looking for a point?",
        "feedback": {
          "correct": "First check what the graph measures. Then find the point and give the answer with its unit.",
          "incorrect": "You read the point before checking what the axes measure. Check the quantities and units first, then read the value."
        },
        "prompt": "Order the steps to read a value on a line graph.",
        "items": {
          "item:rtg-2026:m03:aula-02:i4:2": "Check the unit and scale of each axis",
          "item:rtg-2026:m03:aula-02:i4:3": "Find the requested value on the horizontal axis",
          "item:rtg-2026:m03:aula-02:i4:5": "Say the result with a number and unit",
          "item:rtg-2026:m03:aula-02:i4:4": "Go up to the line and read the vertical axis",
          "item:rtg-2026:m03:aula-02:i4:1": "Read the title and the quantity on each axis"
        }
      },
      "interaction:rtg-2026:m03:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: A sensor reads 80 units at 1 m from a small lamp. You move it to 2 m. Decide whether each statement fits the small-source model.",
        "help": "How much area does the same light spread over when the distance doubles?",
        "feedback": {
          "correct": "In the model, the light covers four times as much area at 2 m, and the sensor receives one-fourth. This holds only for a small source with no absorption.",
          "incorrect": "One statement assumed a simple relationship with distance. Light spreads over an area that grows with the square of the distance."
        },
        "prompt": "A sensor reads 80 units at 1 m from a small lamp. You move it to 2 m. Decide whether each statement fits the small-source model.",
        "statements": {
          "statement:rtg-2026:m03:aula-02:i5:1": {
            "text": "At 2 m, the model predicts 20 units on the display.",
            "explanation": "Yes. Doubling the distance cuts the reading to one-fourth. 80 divided by four is 20."
          },
          "statement:rtg-2026:m03:aula-02:i5:2": {
            "text": "At 2 m, the display would show 40 units, half of 80.",
            "explanation": "One-half would fit a simple inverse proportion. The area grows with the square of the distance."
          },
          "statement:rtg-2026:m03:aula-02:i5:3": {
            "text": "Farther away, the sensor captures more light, and the reading increases.",
            "explanation": "The sensor stays the same size. The light spreads over a larger area, and the reading drops."
          },
          "statement:rtg-2026:m03:aula-02:i5:4": {
            "text": "The same light covers an area four times larger at 2 m.",
            "explanation": "Right: the area grows with the square of the distance, so the sensor receives a quarter."
          }
        }
      },
      "step:rtg-2026:m03:aula-02:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "Start reading a graph with its axes. Watch what happens when a quantity doubles to distinguish direct, inverse, and inverse-square relationships. State the limits of the model you use.",
        "dialogue": {
          "lines": [
            {
              "text": "Try the same question on a new curve: if one quantity doubles, what happens to the other?"
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m03:aula-03": {
      "step:rtg-2026:m03:aula-03:abertura": {
        "kind": "presentation",
        "title": "Atoms and Energy",
        "body": "Identify the parts of an atom in a diagram and distinguish excitation, emission, and ionization.",
        "dialogue": {
          "setting": "Study room",
          "lines": [
            {
              "text": "Pixel, the reading says energy levels, excitation, ionization. They all sound like electrons jumping to me."
            },
            {
              "text": "Let's sort them out. Where is the electron before the change? Where is it afterward?"
            },
            {
              "text": "Use that question with the diagram. Look for whether the electron stays in the atom or leaves it."
            }
          ]
        }
      },
      "step:rtg-2026:m03:aula-03:conceito": {
        "kind": "presentation",
        "title": "The nucleus and electron energy levels",
        "body": "An atom has a tiny nucleus with positively charged protons and uncharged neutrons. Negatively charged electrons occupy defined energy levels around it. The atomic number Z counts protons. The mass number A counts protons and neutrons together. An electron can absorb energy and move to a higher level. That's excitation. When it drops to a lower level, the atom emits a photon whose energy equals the difference. If the electron gains enough energy to leave, the atom is ionized. Energy on this scale is measured in electronvolts (eV). In Bohr's hydrogen model, ionizing the ground state takes 13.6 eV.",
        "keyPoints": [
          "Z counts protons. A counts protons and neutrons together.",
          "In excitation, an electron moves to a higher level and stays in the atom.",
          "In ionization, an electron gains enough energy to leave the atom."
        ]
      },
      "interaction:rtg-2026:m03:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: An electronvolt (eV) is a unit of energy. Using what you know about prefixes, how many eV are in 1 keV?",
        "help": "It's the same prefix as in kilogram and kilovolt.",
        "feedback": {
          "correct": "Kilo multiplies by 1,000, whether the unit is a gram or an electronvolt.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "An electronvolt (eV) is a unit of energy. Using what you know about prefixes, how many eV are in 1 keV?",
        "options": {
          "option:rtg-2026:m03:aula-03:i1:a": {
            "label": "0.001 eV",
            "explanation": "Dividing by 1,000 would use milli, written with a lowercase m. Here k stands for kilo."
          },
          "option:rtg-2026:m03:aula-03:i1:b": {
            "label": "100 eV",
            "explanation": "Hecto is a factor of one hundred. Check the factor for kilo."
          },
          "option:rtg-2026:m03:aula-03:i1:c": {
            "label": "1 million eV",
            "explanation": "Mega is a factor of one million and uses uppercase M. The lowercase k stands for a different prefix."
          },
          "option:rtg-2026:m03:aula-03:i1:d": {
            "label": "1,000 eV",
            "explanation": "Kilo multiplies by 1,000, whether the unit is a gram or an electronvolt."
          }
        }
      },
      "interaction:rtg-2026:m03:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the sentence about the atom with the words from the bank.",
        "help": "Which particles are inside the nucleus, and which are around it?",
        "feedback": {
          "correct": "Protons and neutrons are in the nucleus. Electrons occupy energy levels around it. The atomic number Z counts protons.",
          "incorrect": "Think about location and charge. Protons carry positive charge inside the nucleus. Electrons carry negative charge outside it."
        },
        "prompt": "Complete the sentence about the atom with the words from the bank.",
        "segments": [
          "The nucleus contains ",
          " and neutrons, and ",
          " occupy energy levels around it."
        ],
        "tokens": {
          "token:rtg-2026:m03:aula-03:i2:2": "electrons",
          "token:rtg-2026:m03:aula-03:i2:1": "protons",
          "token:rtg-2026:m03:aula-03:i2:3": "photons",
          "token:rtg-2026:m03:aula-03:i2:5": "ionization",
          "token:rtg-2026:m03:aula-03:i2:4": "atoms"
        }
      },
      "interaction:rtg-2026:m03:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Order what happens when an atom absorbs energy and then emits light.",
        "help": "The atom takes in energy before releasing it. When does the electron move to the higher level?",
        "feedback": {
          "correct": "Absorbing energy raises the electron to a higher level. When it drops, the atom releases that energy as a photon. The energy in each step equals the difference between the levels.",
          "incorrect": "You placed emission before the electron drops. The atom emits the photon when the electron returns to a lower level."
        },
        "prompt": "Order what happens when an atom absorbs energy and then emits light.",
        "items": {
          "item:rtg-2026:m03:aula-03:i3:1": "The electron is at the lowest energy level",
          "item:rtg-2026:m03:aula-03:i3:5": "The atom emits a photon with energy equal to the difference",
          "item:rtg-2026:m03:aula-03:i3:2": "The atom absorbs energy",
          "item:rtg-2026:m03:aula-03:i3:4": "The electron returns to its lowest energy level",
          "item:rtg-2026:m03:aula-03:i3:3": "The electron moves to a higher energy level"
        }
      },
      "interaction:rtg-2026:m03:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: In Bohr's hydrogen model, an electron starts at −13.6 eV and the atom absorbs a 10.2 eV photon. Decide whether each statement is true.",
        "help": "Compare the photon's energy with the energy gap between the two levels.",
        "feedback": {
          "correct": "The gap is 10.2 eV. The electron moves up one level and stays in the atom, so this is excitation.",
          "incorrect": "Check whether the electron stays bound and whether the nucleus changes. Compare the photon's energy with the difference between the two levels."
        },
        "prompt": "In Bohr's hydrogen model, an electron starts at −13.6 eV and the atom absorbs a 10.2 eV photon. Decide whether each statement is true.",
        "statements": {
          "statement:rtg-2026:m03:aula-03:i4:1": {
            "text": "The electron leaves the atom, which becomes ionized.",
            "explanation": "Removing the electron from the ground state takes 13.6 eV. At 10.2 eV, the electron is excited and stays bound."
          },
          "statement:rtg-2026:m03:aula-03:i4:2": {
            "text": "The electron jumps to the next level, at -3.4 eV.",
            "explanation": "Yes. At −3.4 eV, it's at the next energy level. Absorption moves it there."
          },
          "statement:rtg-2026:m03:aula-03:i4:3": {
            "text": "The difference between -3.4 eV and -13.6 eV is exactly 10.2 eV.",
            "explanation": "Right: the photon has exactly the energy that separates the two levels, so it is absorbed."
          },
          "statement:rtg-2026:m03:aula-03:i4:4": {
            "text": "The nucleus loses a proton and the atom changes into a different element.",
            "explanation": "The diagram shows changes to electron energy levels. The nucleus doesn't take part in this absorption."
          }
        }
      },
      "interaction:rtg-2026:m03:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which label describes the atom's change?",
        "help": "Does the arrow go up or down? How much energy separates the two levels?",
        "feedback": {
          "correct": "The electron falls, so the energy is released. The difference between -2 eV and -8 eV is 6 eV, and that is what the photon carries.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which label describes the atom's change?",
        "context": "A practice diagram shows a model atom with two energy levels, −8 eV and −2 eV. An arrow shows an electron dropping from −2 eV to −8 eV. Duda needs to label what the atom does. These values apply only to this diagram.",
        "options": {
          "option:rtg-2026:m03:aula-03:i5:a": {
            "label": "Absorbs a 6 eV photon",
            "explanation": "The difference is correct, but the arrow is pointing down. Absorbing would make the electron go up: check the direction again."
          },
          "option:rtg-2026:m03:aula-03:i5:b": {
            "label": "Emits a 10 eV photon",
            "explanation": "Ten comes from adding the magnitudes. The photon carries the energy difference between the levels. Check the subtraction."
          },
          "option:rtg-2026:m03:aula-03:i5:c": {
            "label": "Emits a 6 eV photon",
            "explanation": "The electron falls, so the energy is released. The difference between -2 eV and -8 eV is 6 eV, and that is what the photon carries."
          },
          "option:rtg-2026:m03:aula-03:i5:d": {
            "label": "Becomes ionized with 8 eV",
            "explanation": "Ionization removes the electron. Here it stays bound and changes levels. Check where the arrow ends."
          }
        }
      },
      "step:rtg-2026:m03:aula-03:fecho": {
        "kind": "presentation",
        "title": "Follow the electron's energy",
        "body": "Find protons, neutrons, and electrons in a diagram. Use Z and A to count the particles. Then tell whether the electron moves up, drops and releases a photon, or leaves the atom.",
        "dialogue": {
          "lines": [
            {
              "text": "Keep ionization in mind. It comes up again when we cover radiation and protection."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m03:aula-04": {
      "step:rtg-2026:m03:aula-04:abertura": {
        "kind": "presentation",
        "title": "Waves and the Electromagnetic Spectrum",
        "body": "Connect frequency, wavelength, and photon energy as you compare parts of the spectrum.",
        "dialogue": {
          "setting": "Hallway outside the imaging rooms (simulation)",
          "lines": [
            {
              "text": "The car radio, the break room microwave, the hallway light, and the x-rays in room 2. They're all related."
            },
            {
              "text": "Related how? One heats up lunch, and another makes an image."
            },
            {
              "text": "Compare their frequencies and wavelengths. What changes from one to the next?"
            }
          ]
        }
      },
      "step:rtg-2026:m03:aula-04:conceito": {
        "kind": "presentation",
        "title": "Three properties of a wave",
        "body": "A periodic wave has a wavelength, a frequency, and a speed. Wavelength is the distance between neighboring crests. Frequency is the number of cycles per second, measured in hertz. Their relationship is v = f × λ. In a vacuum, electromagnetic waves all travel at about 300,000 km/s. A higher frequency means a shorter wavelength. The spectrum runs from radio waves through microwaves, infrared, visible light, and ultraviolet to x-rays and gamma rays. A photon's energy rises with frequency: E = h × f. Sound, including ultrasound, is a mechanical wave that needs matter to travel.",
        "keyPoints": [
          "Use v = f × λ to relate speed, frequency, and wavelength.",
          "In a vacuum, a higher frequency means a shorter wavelength.",
          "The higher the frequency, the greater the energy of each photon."
        ]
      },
      "interaction:rtg-2026:m03:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Two quantities have a constant product. What happens to one when the other doubles?",
        "help": "Test with numbers: two values whose product is 12.",
        "feedback": {
          "correct": "In an inverse proportion, multiplying one quantity by a factor divides the other by the same factor. That's how the product stays constant.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Two quantities have a constant product. What happens to one when the other doubles?",
        "options": {
          "option:rtg-2026:m03:aula-04:i1:a": {
            "label": "It doubles, too",
            "explanation": "If both doubled, that would be direct proportion and the product would quadruple. The question says the product stays the same."
          },
          "option:rtg-2026:m03:aula-04:i1:b": {
            "label": "It drops to half",
            "explanation": "In an inverse proportion, multiplying one quantity by a factor divides the other by the same factor. That's how the product stays constant."
          },
          "option:rtg-2026:m03:aula-04:i1:c": {
            "label": "It drops to one-fourth",
            "explanation": "One-fourth would fit an inverse-square relationship. Here one quantity is divided by the same factor that multiplies the other."
          },
          "option:rtg-2026:m03:aula-04:i1:d": {
            "label": "It does not change",
            "explanation": "If one doubled and the other stayed the same, the product would double. Check what the question says about the product."
          }
        }
      },
      "interaction:rtg-2026:m03:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the relationship between frequency and wavelength in a vacuum.",
        "help": "What stays fixed when the electromagnetic wave is in a vacuum?",
        "feedback": {
          "correct": "Since f × λ always gives the same speed, doubling the frequency halves the wavelength.",
          "incorrect": "At a fixed speed, frequency and wavelength change by reciprocal factors. One-fourth would come from an inverse-square relationship."
        },
        "prompt": "Complete the relationship between frequency and wavelength in a vacuum.",
        "segments": [
          "In a vacuum the speed is fixed. If frequency doubles, wavelength changes ",
          " its original value."
        ],
        "tokens": {
          "token:rtg-2026:m03:aula-04:i2:2": "to a quarter of",
          "token:rtg-2026:m03:aula-04:i2:4": "to zero times",
          "token:rtg-2026:m03:aula-04:i2:3": "to twice",
          "token:rtg-2026:m03:aula-04:i2:1": "to half of"
        }
      },
      "interaction:rtg-2026:m03:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Order the bands of the electromagnetic spectrum from the lowest to the highest frequency.",
        "help": "Place the lowest and highest frequencies first. Then fill in the ones between them.",
        "feedback": {
          "correct": "From radio waves to x-rays, frequency increases, wavelength shortens, and the energy per photon rises.",
          "incorrect": "Start at the ends of the list. Radio waves have the lowest frequency here, and x-rays have the highest."
        },
        "prompt": "Order the bands of the electromagnetic spectrum from the lowest to the highest frequency.",
        "items": {
          "item:rtg-2026:m03:aula-04:i3:2": "Microwaves",
          "item:rtg-2026:m03:aula-04:i3:1": "Radio waves",
          "item:rtg-2026:m03:aula-04:i3:5": "X-rays",
          "item:rtg-2026:m03:aula-04:i3:4": "Ultraviolet",
          "item:rtg-2026:m03:aula-04:i3:3": "Visible light"
        }
      },
      "interaction:rtg-2026:m03:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Compare each property with the same property of visible light. Sort it into the matching group.",
        "help": "In the order of the spectrum, x-rays come after visible light and infrared comes before. Does the speed in a vacuum change across the spectrum?",
        "feedback": {
          "correct": "All electromagnetic waves travel at the same speed in a vacuum. Higher frequencies have more energy per photon and shorter wavelengths. Lower frequencies have the opposite relationship.",
          "incorrect": "Use v = f × λ and E = h × f along with the order of the spectrum. X-rays have higher frequencies than visible light, and infrared has lower frequencies."
        },
        "prompt": "Compare each property with the same property of visible light. Sort it into the matching group.",
        "categories": {
          "group:rtg-2026:m03:aula-04:i4:a": "Greater than visible light",
          "group:rtg-2026:m03:aula-04:i4:b": "Less than visible light",
          "group:rtg-2026:m03:aula-04:i4:c": "Same as visible light"
        },
        "items": {
          "item:rtg-2026:m03:aula-04:i4:5": "Speed of x-rays in a vacuum",
          "item:rtg-2026:m03:aula-04:i4:3": "X-ray wavelength",
          "item:rtg-2026:m03:aula-04:i4:6": "Speed of infrared in a vacuum",
          "item:rtg-2026:m03:aula-04:i4:2": "Infrared wavelength",
          "item:rtg-2026:m03:aula-04:i4:1": "Energy of an x-ray photon",
          "item:rtg-2026:m03:aula-04:i4:4": "Energy of the infrared photon"
        }
      },
      "interaction:rtg-2026:m03:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you point out when you review the chart with her?",
        "help": "Does the same frequency unit guarantee that two waves are of the same type?",
        "feedback": {
          "correct": "Ultrasound is sound above the audible range. Sound needs a medium to travel. Hertz measures frequency for either kind of wave.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you point out when you review the chart with her?",
        "context": "Duda is making an electromagnetic spectrum chart with a classmate. She puts ultrasound between radio waves and microwaves. Her reasoning is that ultrasound transducers use megahertz, the same kind of unit as the rest of the chart.",
        "options": {
          "option:rtg-2026:m03:aula-04:i5:a": {
            "label": "The placement is right: megahertz defines the band on the chart",
            "explanation": "Hertz measures how fast something oscillates. What is oscillating in ultrasound?"
          },
          "option:rtg-2026:m03:aula-04:i5:b": {
            "label": "Ultrasound belongs after x-rays",
            "explanation": "Moving it would still leave ultrasound on the electromagnetic chart. Think about what kind of wave ultrasound is."
          },
          "option:rtg-2026:m03:aula-04:i5:c": {
            "label": "Ultrasound is a mechanical sound wave outside this spectrum",
            "explanation": "Ultrasound is sound above the audible range. Sound needs a medium to travel. Hertz measures frequency for either kind of wave."
          },
          "option:rtg-2026:m03:aula-04:i5:d": {
            "label": "Ultrasound belongs next to visible light",
            "explanation": "Visible light can travel in a vacuum. Ultrasound needs matter to travel. That difference tells you which kind of wave it is."
          }
        }
      },
      "step:rtg-2026:m03:aula-04:fecho": {
        "kind": "presentation",
        "title": "Read the spectrum by frequency",
        "body": "You use v = f × λ to predict how frequency and wavelength offset each other, order the spectral bands, compare photon energies, and distinguish electromagnetic waves from mechanical waves.",
        "dialogue": {
          "lines": [
            {
              "text": "Same family of waves, different frequencies. Ultrasound is the exception in our examples: it's sound."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m03:aula-05": {
      "step:rtg-2026:m03:aula-05:abertura": {
        "kind": "presentation",
        "title": "Electricity and Magnetism",
        "body": "Learn what voltage, current, and magnetic field describe and where each idea appears in medical imaging.",
        "dialogue": {
          "setting": "Simulated control room",
          "lines": [
            {
              "text": "The practice console shows kVp and mAs. The sign at the MRI door uses teslas. Three units, three ideas."
            },
            {
              "text": "kVp pushes, mA counts, and teslas pull? Is that close?"
            },
            {
              "text": "That's a start. Now say what each one measures in terms of physics."
            }
          ]
        }
      },
      "step:rtg-2026:m03:aula-05:conceito": {
        "kind": "presentation",
        "title": "Voltage, current, and magnetic field",
        "body": "Electric current is the rate of charge flow. One ampere is one coulomb per second. Current multiplied by time gives charge. That's what mAs represents. Voltage is energy per charge. One volt is one joule per coulomb. An electron accelerated through 100 kV gains 100 keV, as in an x-ray tube. Moving charges create magnetic fields, measured in teslas (T). A changing field induces voltage in a coil. A transformer uses this to change alternating voltage according to the number of turns in its windings. MRI uses radiofrequency pulses and a strong magnet. Its field extends beyond the scanner and attracts iron objects.",
        "keyPoints": [
          "Current multiplied by time gives charge: mA × s = mAs.",
          "An electron accelerated through a potential difference in volts gains the same number of electronvolts.",
          "A changing magnetic field can induce voltage in a coil. A steady field leaves the voltage at zero."
        ]
      },
      "interaction:rtg-2026:m03:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Which part of the spectrum you sorted has the lowest frequency? MRI uses pulses in that range.",
        "help": "Remember the two ends of the spectrum you covered in the last lesson.",
        "feedback": {
          "correct": "Radio waves open the spectrum, with the lowest frequency. MRI uses radiofrequency pulses.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which part of the spectrum you sorted has the lowest frequency? MRI uses pulses in that range.",
        "options": {
          "option:rtg-2026:m03:aula-05:i1:a": {
            "label": "X-rays",
            "explanation": "X-rays are at the high-frequency end of the spectrum. Go back to the spectrum order: which band comes first?"
          },
          "option:rtg-2026:m03:aula-05:i1:b": {
            "label": "Ultraviolet rays",
            "explanation": "Ultraviolet light comes right after visible light, toward the higher-frequency end. Check the low-frequency end again."
          },
          "option:rtg-2026:m03:aula-05:i1:c": {
            "label": "Radio waves",
            "explanation": "Radio waves open the spectrum, with the lowest frequency. MRI uses radiofrequency pulses."
          },
          "option:rtg-2026:m03:aula-05:i1:d": {
            "label": "Visible light",
            "explanation": "Visible light is in the middle of the spectrum. MRI works in a much lower frequency range."
          }
        }
      },
      "interaction:rtg-2026:m03:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the sentence about electric and magnetic units with the words from the bank.",
        "help": "Read the unit in full: what is being divided by what?",
        "feedback": {
          "correct": "One volt is one joule per coulomb. Magnetic field is measured in teslas. Amperes measure current, and coulombs measure charge.",
          "incorrect": "Check which unit goes with each quantity. Volts measure energy per unit charge, and teslas measure magnetic field."
        },
        "prompt": "Complete the sentence about electric and magnetic units with the words from the bank.",
        "segments": [
          "Voltage is energy per unit charge, measured in ",
          ". Magnetic field strength is measured in ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m03:aula-05:i2:3": "amperes",
          "token:rtg-2026:m03:aula-05:i2:2": "teslas",
          "token:rtg-2026:m03:aula-05:i2:4": "coulombs",
          "token:rtg-2026:m03:aula-05:i2:5": "joules",
          "token:rtg-2026:m03:aula-05:i2:1": "volts"
        }
      },
      "interaction:rtg-2026:m03:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In a diagram of an x-ray tube, the potential difference between the electrodes is 80 kV. How much energy does one electron gain as it crosses that potential difference?",
        "help": "How much energy does an electron gain when it is accelerated through 1 volt?",
        "feedback": {
          "correct": "An electron gains 1 eV across 1 V. Across 80 kV it gains 80 keV. The kilo prefix carries over.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In a diagram of an x-ray tube, the potential difference between the electrodes is 80 kV. How much energy does one electron gain as it crosses that potential difference?",
        "options": {
          "option:rtg-2026:m03:aula-05:i3:a": {
            "label": "80 eV",
            "explanation": "That drops the prefix. An electron would gain 80 eV across 80 V. Use the voltage in the diagram."
          },
          "option:rtg-2026:m03:aula-05:i3:b": {
            "label": "8 keV",
            "explanation": "That is one-tenth of the energy. For one electron, the number in eV matches the voltage in V."
          },
          "option:rtg-2026:m03:aula-05:i3:c": {
            "label": "800 keV",
            "explanation": "That is ten times the energy this voltage gives one electron. Match the number in eV to the voltage in V."
          },
          "option:rtg-2026:m03:aula-05:i3:d": {
            "label": "80 keV",
            "explanation": "An electron gains 1 eV across 1 V. Across 80 kV it gains 80 keV. The kilo prefix carries over."
          }
        }
      },
      "interaction:rtg-2026:m03:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What should Duda do before entering the room?",
        "help": "How far does the magnet's field extend, and who checks belongings before you go in?",
        "feedback": {
          "correct": "By stopping outside, Duda keeps the objects out of the room. Telling Caio and waiting lets the person responsible complete the screening.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What should Duda do before entering the room?",
        "context": "The class is touring the MRI room in a simulation. At the door, Duda notices her keys and small scissors in her lab coat pocket. The group is walking in, and Caio, who handles screening, is a few steps back talking with another student.",
        "options": {
          "option:rtg-2026:m03:aula-05:i4:a": {
            "label": "Enter quickly and stay away from the equipment",
            "explanation": "The magnetic field extends beyond the scanner and can attract ferromagnetic objects. Screening happens before entry."
          },
          "option:rtg-2026:m03:aula-05:i4:b": {
            "label": "Stop outside, tell Caio, and wait",
            "explanation": "By stopping outside, Duda keeps the objects out of the room. Telling Caio and waiting lets the person responsible complete the screening."
          },
          "option:rtg-2026:m03:aula-05:i4:c": {
            "label": "Go in and hold the pocket shut during the tour",
            "explanation": "The magnetic field can pull an object out of someone's grip and turn it into a projectile. Think about when screening takes place."
          },
          "option:rtg-2026:m03:aula-05:i4:d": {
            "label": "Set the objects down by the door and go in",
            "explanation": "Leaving those objects outside still skips screening. Caio may find other items during the check. Stop and tell him first."
          }
        }
      },
      "interaction:rtg-2026:m03:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: A magnet sits inside a coil connected to a meter. Then someone pulls the magnet out. Decide whether each statement is true.",
        "help": "Compare the two moments. When is the field inside the coil changing?",
        "feedback": {
          "correct": "Voltage is induced while the field through the coil changes. With the magnet still, the meter reads zero.",
          "incorrect": "At least one answer assumed that a steady field was enough. Compare the two moments: when is the field inside the coil changing?"
        },
        "prompt": "A magnet sits inside a coil connected to a meter. Then someone pulls the magnet out. Decide whether each statement is true.",
        "statements": {
          "statement:rtg-2026:m03:aula-05:i5:1": {
            "text": "With the magnet stationary, the meter shows voltage because of the strong field.",
            "explanation": "A strong field that stays steady won't induce voltage. Look for a change in the field through the coil."
          },
          "statement:rtg-2026:m03:aula-05:i5:2": {
            "text": "Voltage is induced without a battery when the field through the coil changes.",
            "explanation": "Yes. A changing field through a coil can induce voltage without a battery."
          },
          "statement:rtg-2026:m03:aula-05:i5:3": {
            "text": "With the magnet stationary inside the coil, the meter reads zero.",
            "explanation": "Yes. If the field through the coil doesn't change, no voltage is induced."
          },
          "statement:rtg-2026:m03:aula-05:i5:4": {
            "text": "While the magnet moves, the magnetic field in the coil changes and a voltage is induced.",
            "explanation": "Right: voltage appears only while the field through the coil is changing."
          }
        }
      },
      "step:rtg-2026:m03:aula-05:fecho": {
        "kind": "presentation",
        "title": "Connect physics to the equipment",
        "body": "Distinguish voltage, current, charge, and magnetic field. Link kV to electron energy, mAs to charge, and a changing magnetic field to induced voltage. Stop outside the MRI room door if you're carrying a metal object.",
        "dialogue": {
          "lines": [
            {
              "text": "In the next lesson, there are no new relationships. You'll just choose which one the situation calls for."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m03:aula-06": {
      "step:rtg-2026:m03:aula-06:abertura": {
        "kind": "presentation",
        "title": "Choosing the Right Physics Relationship",
        "body": "Given a new problem, choose the relationship that connects the known quantities to the one you need. Explain why it applies.",
        "dialogue": {
          "setting": "Review room",
          "lines": [
            {
              "text": "No new formulas today. I'll give you a new problem, and you choose which relationship to use."
            },
            {
              "text": "What if I know all the formulas, but get stuck when it comes to choosing?"
            },
            {
              "text": "Start with what you know. Which quantities are given, and which one do you need?"
            }
          ]
        }
      },
      "step:rtg-2026:m03:aula-06:conceito": {
        "kind": "presentation",
        "title": "From the problem to the formula",
        "body": "List the known quantities and the quantity you need, with their units. Then choose the relationship that connects them. Use prefixes to convert units, Q = I × t for charge, and electronvolts equal to volts for the energy one accelerated electron gains. Use v = f × λ for waves, E = h × f for photons, and the inverse-square law for intensity versus distance from a small source. Check the unit and size of your result. Explain which assumptions let you use the model. If the data conflict, pause and ask for help.",
        "keyPoints": [
          "List the quantities you know and the one you need before choosing a formula.",
          "Choose a relationship that connects those specific quantities.",
          "Explain the limit of the model you're using."
        ]
      },
      "interaction:rtg-2026:m03:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Current is charge per unit time. If you know the current and the time, how do you find the charge?",
        "help": "Write amperes as coulombs per second and see what cancels.",
        "feedback": {
          "correct": "Coulombs per second multiplied by seconds give coulombs. That's the relationship behind mAs.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Current is charge per unit time. If you know the current and the time, how do you find the charge?",
        "options": {
          "option:rtg-2026:m03:aula-06:i1:a": {
            "label": "Charge = current ÷ time",
            "explanation": "Dividing the current by time would give coulombs per second squared. Check the units again."
          },
          "option:rtg-2026:m03:aula-06:i1:b": {
            "label": "Charge = time ÷ current",
            "explanation": "That gives seconds per ampere. An ampere is a coulomb per second. Use the units to check your formula."
          },
          "option:rtg-2026:m03:aula-06:i1:c": {
            "label": "Charge = current × time",
            "explanation": "Coulombs per second multiplied by seconds give coulombs. That's the relationship behind mAs."
          },
          "option:rtg-2026:m03:aula-06:i1:d": {
            "label": "Charge = current + time",
            "explanation": "Adding different physical quantities doesn't give charge. What can you multiply by coulombs per second to end up with coulombs?"
          }
        }
      },
      "interaction:rtg-2026:m03:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the steps for solving a physics problem in order.",
        "help": "What information do you need before choosing a relationship?",
        "feedback": {
          "correct": "List what's given and what's needed. Then choose the formula, calculate, and check the result. The formula comes third because you need to know what to connect.",
          "incorrect": "You chose a formula before identifying all the quantities. List what's given and what you need first."
        },
        "prompt": "Put the steps for solving a physics problem in order.",
        "items": {
          "item:rtg-2026:m03:aula-06:i2:2": "Identify the quantity you need to find",
          "item:rtg-2026:m03:aula-06:i2:4": "Calculate with the converted units",
          "item:rtg-2026:m03:aula-06:i2:5": "Check the result's unit and size",
          "item:rtg-2026:m03:aula-06:i2:3": "Choose the relationship that connects these quantities",
          "item:rtg-2026:m03:aula-06:i2:1": "List the given quantities, with units"
        }
      },
      "interaction:rtg-2026:m03:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the sentences with the relationship that solves each situation.",
        "help": "Match the quantities in the problem to the variables in each relationship.",
        "feedback": {
          "correct": "Choose a relationship with the quantities in the problem. Use v, f, and λ for a wave, and Q, I, and t for charge.",
          "incorrect": "Check which variables appear in each relationship. Neither situation asks about photon energy."
        },
        "prompt": "Complete the sentences with the relationship that solves each situation.",
        "segments": [
          "To find wavelength from frequency, I use ",
          ". To find charge from current and time, I use ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m03:aula-06:i3:1": "v = f × λ",
          "token:rtg-2026:m03:aula-06:i3:5": "SI prefix",
          "token:rtg-2026:m03:aula-06:i3:3": "E = h × f",
          "token:rtg-2026:m03:aula-06:i3:4": "inverse-square law",
          "token:rtg-2026:m03:aula-06:i3:2": "Q = I × t"
        }
      },
      "interaction:rtg-2026:m03:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Two visible-light photons travel in a vacuum. One has a wavelength of 400 nm, and the other has a wavelength of 700 nm. Decide whether each statement is true.",
        "help": "You're given wavelength and asked for energy. What quantity links the two?",
        "feedback": {
          "correct": "Use two relationships in order. A shorter wavelength means higher frequency. A higher frequency means more energy per photon.",
          "incorrect": "Follow the two equations. Use v = f × λ to connect wavelength and frequency, then E = h × f to connect frequency and energy."
        },
        "prompt": "Two visible-light photons travel in a vacuum. One has a wavelength of 400 nm, and the other has a wavelength of 700 nm. Decide whether each statement is true.",
        "statements": {
          "statement:rtg-2026:m03:aula-06:i4:1": {
            "text": "The 400 nm photon has a higher frequency, because the speed is fixed.",
            "explanation": "Yes. With the speed fixed in a vacuum, a shorter wavelength means a higher frequency."
          },
          "statement:rtg-2026:m03:aula-06:i4:2": {
            "text": "The two have the same energy, because they travel at the same speed.",
            "explanation": "Both photons travel at the same speed. Their frequencies determine their energy."
          },
          "statement:rtg-2026:m03:aula-06:i4:3": {
            "text": "The inverse-square law shows that the 400 nm photon is more intense.",
            "explanation": "The inverse-square law relates intensity to distance. Neither is given here."
          },
          "statement:rtg-2026:m03:aula-06:i4:4": {
            "text": "The 400 nm photon carries less energy than the 700 nm one.",
            "explanation": "E = h × f, and the 400 nm photon has a higher frequency, so it carries more energy."
          }
        }
      },
      "interaction:rtg-2026:m03:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which answer gives the distance and the right calculation?",
        "help": "What do four cycles per second and 12 m each second measure?",
        "feedback": {
          "correct": "You know the frequency (4 Hz) and speed (12 m/s). Solve v = f × λ for wavelength and divide 12 by 4 to get 3 m.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which answer gives the distance and the right calculation?",
        "context": "In a lab kit, a motor shakes a stretched rope four times per second. Marks on the bench show the wave traveling 12 m each second. The instructor asks how far apart neighboring crests are and how you know. These values apply only to this kit.",
        "options": {
          "option:rtg-2026:m03:aula-06:i5:a": {
            "label": "3 m, because λ = v ÷ f",
            "explanation": "You know the frequency (4 Hz) and speed (12 m/s). Solve v = f × λ for wavelength and divide 12 by 4 to get 3 m."
          },
          "option:rtg-2026:m03:aula-06:i5:b": {
            "label": "48 m, because λ = v × f",
            "explanation": "Multiplying would give meters per second squared. Rearrange v = f × λ so the wavelength is on its own."
          },
          "option:rtg-2026:m03:aula-06:i5:c": {
            "label": "8 m, because λ = v − f",
            "explanation": "Speed and frequency have different units. Use the equation that connects them to wavelength."
          },
          "option:rtg-2026:m03:aula-06:i5:d": {
            "label": "0.33 m, because λ = f ÷ v",
            "explanation": "That divides in the wrong order and gives reciprocal meters. Check that the result is in meters."
          }
        }
      },
      "step:rtg-2026:m03:aula-06:fecho": {
        "kind": "presentation",
        "title": "Choose a formula for a new problem",
        "body": "List what's given and what's needed. Choose the relationship that connects those quantities, then check the unit and size of the result. Explain the limit of the model you used.",
        "dialogue": {
          "lines": [
            {
              "text": "These relationships come back in the next unit, when radiation meets matter."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m03:aula-01:c1": {
      "prompt": "The training sheet indicates a current of 250 mA. How is this value written in amperes?",
      "options": {
        "option:rtg-2026:m03:aula-01:c1:a": "0.025 A",
        "option:rtg-2026:m03:aula-01:c1:b": "0.25 A",
        "option:rtg-2026:m03:aula-01:c1:c": "2.5 A",
        "option:rtg-2026:m03:aula-01:c1:d": "25 A"
      },
      "feedback": {
        "correct": "Milli means one thousandth, so 250 divided by 1,000 equals 0.25 A. The current stays the same.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m03:aula-01:c2": {
      "prompt": "Which pair expresses the same measurement in two ways?",
      "options": {
        "option:rtg-2026:m03:aula-01:c2:a": "1,500 V and 1.5 MV",
        "option:rtg-2026:m03:aula-01:c2:b": "1,500 V and 15 kV",
        "option:rtg-2026:m03:aula-01:c2:c": "150 V and 1.5 kV",
        "option:rtg-2026:m03:aula-01:c2:d": "1,500 V and 1.5 kV"
      },
      "feedback": {
        "correct": "Kilo means one thousand. Multiply 1.5 by 1,000 to get 1,500 V. Both values describe the same voltage.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m03:aula-02:c1": {
      "prompt": "A straight line through the origin passes through 40 mAs at 0.2 s. What fixed tube current does the slope represent?",
      "options": {
        "option:rtg-2026:m03:aula-02:c1:a": "8 mA",
        "option:rtg-2026:m03:aula-02:c1:b": "20 mA",
        "option:rtg-2026:m03:aula-02:c1:c": "200 mA",
        "option:rtg-2026:m03:aula-02:c1:d": "400 mA"
      },
      "feedback": {
        "correct": "Divide 40 mAs by 0.2 s to get a slope of 200 mA. The unit comes from dividing the units on the two axes.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m03:aula-02:c2": {
      "prompt": "A light sensor moves from 1 m to 3 m from a lamp. What happens to the reading in the small-source model with no absorption?",
      "options": {
        "option:rtg-2026:m03:aula-02:c2:a": "It falls to a ninth of the initial value",
        "option:rtg-2026:m03:aula-02:c2:b": "It drops to one-third of the original reading",
        "option:rtg-2026:m03:aula-02:c2:c": "It falls to a sixth of the initial value",
        "option:rtg-2026:m03:aula-02:c2:d": "It stays the same as the initial value"
      },
      "feedback": {
        "correct": "The distance tripled, and the area where the light spreads out became nine times larger. The sensor receives a ninth.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m03:aula-03:c1": {
      "prompt": "A reference card for a nucleus lists Z = 6 and A = 14. How many neutrons does this nucleus have?",
      "options": {
        "option:rtg-2026:m03:aula-03:c1:a": "6",
        "option:rtg-2026:m03:aula-03:c1:b": "8",
        "option:rtg-2026:m03:aula-03:c1:c": "14",
        "option:rtg-2026:m03:aula-03:c1:d": "20"
      },
      "feedback": {
        "correct": "A counts protons and neutrons together. Subtract 6 protons from 14 particles to get 8 neutrons.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m03:aula-03:c2": {
      "prompt": "The diagram shows an electron gaining energy and leaving the atom. The atom now has one fewer electron. What is this change called?",
      "options": {
        "option:rtg-2026:m03:aula-03:c2:a": "Excitation of the atom",
        "option:rtg-2026:m03:aula-03:c2:b": "Emission of a photon",
        "option:rtg-2026:m03:aula-03:c2:c": "Ionization of the atom",
        "option:rtg-2026:m03:aula-03:c2:d": "Change in atomic number"
      },
      "feedback": {
        "correct": "The electron gains enough energy to break free. With one fewer electron, the atom is ionized.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m03:aula-04:c1": {
      "prompt": "Compare a visible-light photon with an x-ray photon. Which one has more energy, and why?",
      "options": {
        "option:rtg-2026:m03:aula-04:c1:a": "The visible-light photon because it has a longer wavelength",
        "option:rtg-2026:m03:aula-04:c1:b": "The x-ray photon because it has a higher frequency",
        "option:rtg-2026:m03:aula-04:c1:c": "The two have the same energy, because the speed is the same",
        "option:rtg-2026:m03:aula-04:c1:d": "The x-ray photon because it travels faster in a vacuum"
      },
      "feedback": {
        "correct": "Photon energy increases with frequency. X-rays are much higher in frequency than visible light.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m03:aula-04:c2": {
      "prompt": "A wave in a lab tank has a frequency of 2 Hz and a wavelength of 3 m. How fast does it travel?",
      "options": {
        "option:rtg-2026:m03:aula-04:c2:a": "6 m/s",
        "option:rtg-2026:m03:aula-04:c2:b": "1.5 m/s",
        "option:rtg-2026:m03:aula-04:c2:c": "5 m/s",
        "option:rtg-2026:m03:aula-04:c2:d": "0.67 m/s"
      },
      "feedback": {
        "correct": "Multiply frequency by wavelength: 2 times 3 is 6 m/s. The wave travels two wavelengths per second, each 3 m long.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m03:aula-05:c1": {
      "prompt": "A practice exposure uses 200 mA for 0.5 s. What's the current-time product?",
      "options": {
        "option:rtg-2026:m03:aula-05:c1:a": "400 mAs",
        "option:rtg-2026:m03:aula-05:c1:b": "100 mAs",
        "option:rtg-2026:m03:aula-05:c1:c": "1,000 mAs",
        "option:rtg-2026:m03:aula-05:c1:d": "10 mAs"
      },
      "feedback": {
        "correct": "Multiply 200 mA by 0.5 s to get 100 mAs. Current is charge per second, so current times seconds gives charge.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m03:aula-05:c2": {
      "prompt": "A teaching transformer's secondary winding has twice as many turns as its primary winding. With 10 V AC across the primary, what is the ideal secondary voltage?",
      "options": {
        "option:rtg-2026:m03:aula-05:c2:a": "5 V",
        "option:rtg-2026:m03:aula-05:c2:b": "10 V",
        "option:rtg-2026:m03:aula-05:c2:c": "20 V",
        "option:rtg-2026:m03:aula-05:c2:d": "40 V"
      },
      "feedback": {
        "correct": "For an ideal transformer, the voltage ratio equals the turns ratio. Twice the turns gives twice the voltage.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m03:aula-06:c1": {
      "prompt": "In the small-source model with no absorption, a light sensor reads 90 units at 2 m from a lamp. What does it read at 6 m, and why?",
      "options": {
        "option:rtg-2026:m03:aula-06:c1:a": "30 units, by simple inverse proportion",
        "option:rtg-2026:m03:aula-06:c1:b": "15 units, dividing the reading by 6 m",
        "option:rtg-2026:m03:aula-06:c1:c": "10 units, using the inverse-square law",
        "option:rtg-2026:m03:aula-06:c1:d": "2.5 units, dividing by 6 squared"
      },
      "feedback": {
        "correct": "Going from 2 m to 6 m triples the distance. Divide 90 by three squared, or nine, to get 10 units.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m03:aula-06:c2": {
      "prompt": "Before dividing to compare a 3 T field with a 0.5 mT field, what should you do?",
      "options": {
        "option:rtg-2026:m03:aula-06:c2:a": "Write the two values in the same unit",
        "option:rtg-2026:m03:aula-06:c2:b": "Add the two values and find the average",
        "option:rtg-2026:m03:aula-06:c2:c": "Replace teslas with volts in both values",
        "option:rtg-2026:m03:aula-06:c2:d": "Round 0.5 mT to 1 T and divide"
      },
      "feedback": {
        "correct": "Put both measurements in teslas or both in milliteslas. In milliteslas, divide 3,000 mT by 0.5 mT.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m03:aula-01": {
      "hook": "Finish the sentence: milli means one thousandth, so I convert ms to s by dividing by …",
      "guided": {
        "prompt": "How many seconds are in 40 ms?",
        "options": {
          "option:rtg-2026:m03:aula-01:rg:a": "0.4 s",
          "option:rtg-2026:m03:aula-01:rg:b": "4 s",
          "option:rtg-2026:m03:aula-01:rg:c": "0.04 s",
          "option:rtg-2026:m03:aula-01:rg:d": "0.004 s"
        },
        "feedback": {
          "correct": "40 divided by 1,000 is 0.04 s. It's the same duration in seconds.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Two teaching magnets have fields of 0.5 mT and 500 µT. How do their field strengths compare?",
        "options": {
          "option:rtg-2026:m03:aula-01:rt:a": "The one with 500 µT is a thousand times stronger",
          "option:rtg-2026:m03:aula-01:rt:b": "The one at 0.5 mT is a thousand times stronger",
          "option:rtg-2026:m03:aula-01:rt:c": "You can't compare mT with µT",
          "option:rtg-2026:m03:aula-01:rt:d": "The two fields have the same value"
        },
        "feedback": {
          "correct": "0.5 mT is 500 µT. Each millitesla contains 1,000 microteslas, so the field strengths are equal.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m03:aula-02": {
      "hook": "Complete the sentence: in direct proportion, the two quantities change by the same factor; if one triples, the other...",
      "guided": {
        "prompt": "A straight line on a distance-time graph goes through the origin and shows 6 m at 2 s. How far does it show at 6 s?",
        "options": {
          "option:rtg-2026:m03:aula-02:rg:a": "9 m",
          "option:rtg-2026:m03:aula-02:rg:b": "12 m",
          "option:rtg-2026:m03:aula-02:rg:c": "18 m",
          "option:rtg-2026:m03:aula-02:rg:d": "36 m"
        },
        "feedback": {
          "correct": "The time tripled. Multiply 6 m by three to get 18 m. A line through the origin follows the same factor for both quantities.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "The table shows the time it takes to cross the same hallway at three speeds: 20 s at 1 m/s, 10 s at 2 m/s, and 5 s at 4 m/s. How are speed and time related?",
        "options": {
          "option:rtg-2026:m03:aula-02:rt:a": "Inverse proportion: the product of the two values does not change",
          "option:rtg-2026:m03:aula-02:rt:b": "Direct proportion: the two values increase together",
          "option:rtg-2026:m03:aula-02:rt:c": "Inverse-square: doubling one divides the other by four",
          "option:rtg-2026:m03:aula-02:rt:d": "No relationship: the values vary without any pattern at all"
        },
        "feedback": {
          "correct": "Time multiplied by speed gives 20 m in each row. When one doubles, the other halves.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m03:aula-03": {
      "hook": "Complete the sentence: if the electron moves to a higher level and remains bound to the atom, the change is called...",
      "guided": {
        "prompt": "The diagram shows an electron moving from the first to the third energy level and staying in the atom. What is this change called?",
        "options": {
          "option:rtg-2026:m03:aula-03:rg:a": "Excitation",
          "option:rtg-2026:m03:aula-03:rg:b": "Ionization",
          "option:rtg-2026:m03:aula-03:rg:c": "Photon emission",
          "option:rtg-2026:m03:aula-03:rg:d": "Loss of a proton"
        },
        "feedback": {
          "correct": "The electron gains energy and moves to a higher level while remaining bound. That's excitation.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Two cards describe nuclei with Z = 1. One has A = 1, and the other has A = 3. What can you conclude?",
        "options": {
          "option:rtg-2026:m03:aula-03:rt:a": "They are different elements, because the value of A has changed",
          "option:rtg-2026:m03:aula-03:rt:b": "They are the same element with a different number of neutrons",
          "option:rtg-2026:m03:aula-03:rt:c": "They are ions, because the charge of the nucleus has changed",
          "option:rtg-2026:m03:aula-03:rt:d": "They describe the same nucleus in two ways"
        },
        "feedback": {
          "correct": "Both nuclei have the same Z, so they are the same element. They differ in neutron count: one has zero neutrons and the other has two. These are isotopes.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m03:aula-04": {
      "hook": "Finish the sentence: electromagnetic waves have the same speed in a vacuum, so when the frequency rises, the wavelength …",
      "guided": {
        "prompt": "Microwaves have a higher frequency than radio waves. In a vacuum, what does this say about the wavelength of microwaves?",
        "options": {
          "option:rtg-2026:m03:aula-04:rg:a": "It is longer than that of radio waves",
          "option:rtg-2026:m03:aula-04:rg:b": "It's the same as for radio waves",
          "option:rtg-2026:m03:aula-04:rg:c": "It's shorter than for radio waves",
          "option:rtg-2026:m03:aula-04:rg:d": "It has no relation to the frequency"
        },
        "feedback": {
          "correct": "The product f × λ is fixed in a vacuum. Since the microwave frequency is higher, the wavelength is shorter.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A single-frequency light beam doubles in intensity while its color stays the same. In the photon model, what changes?",
        "options": {
          "option:rtg-2026:m03:aula-04:rt:a": "The energy of each photon doubles",
          "option:rtg-2026:m03:aula-04:rt:b": "The frequency of each of the photons doubles",
          "option:rtg-2026:m03:aula-04:rt:c": "The speed of the photons doubles",
          "option:rtg-2026:m03:aula-04:rt:d": "The number of photons per second doubles"
        },
        "feedback": {
          "correct": "Higher intensity, with the same frequency, means more photons arriving per second, each with the same energy.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m03:aula-05": {
      "hook": "Finish the sentence: an electron gains the same number of electronvolts as the potential difference in volts. Across 60 kV it gains …",
      "guided": {
        "prompt": "In a diagram, an electron is accelerated through a potential difference of 60 kV. How much energy does it gain?",
        "options": {
          "option:rtg-2026:m03:aula-05:rg:a": "60 keV",
          "option:rtg-2026:m03:aula-05:rg:b": "6 keV",
          "option:rtg-2026:m03:aula-05:rg:c": "60 eV",
          "option:rtg-2026:m03:aula-05:rg:d": "600 keV"
        },
        "feedback": {
          "correct": "The number and prefix match. An electron accelerated through 60 kV gains 60 keV.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Earth's magnetic field is about 0.00005 T at the surface. Roughly how many times as strong is a 3 T MRI magnet?",
        "options": {
          "option:rtg-2026:m03:aula-05:rt:a": "About 60 times",
          "option:rtg-2026:m03:aula-05:rt:b": "About 600 times",
          "option:rtg-2026:m03:aula-05:rt:c": "About 6,000 times",
          "option:rtg-2026:m03:aula-05:rt:d": "About 60,000 times"
        },
        "feedback": {
          "correct": "3 divided by 0.00005 is 60,000. That difference helps explain why an MRI magnet can pull objects that Earth's field doesn't move.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m03:aula-06": {
      "hook": "Finish the sentence: before choosing a formula, I list what's given and identify the quantity I need to …",
      "guided": {
        "prompt": "The current is 100 mA and the time is 0.3 s. Which relationship gives the product in mAs?",
        "options": {
          "option:rtg-2026:m03:aula-06:rg:a": "v = f × λ",
          "option:rtg-2026:m03:aula-06:rg:b": "E = h × f",
          "option:rtg-2026:m03:aula-06:rg:c": "Inverse-square law",
          "option:rtg-2026:m03:aula-06:rg:d": "Q = I × t"
        },
        "feedback": {
          "correct": "Use current and time to get the required product. Multiply 100 mA by 0.3 s to get 30 mAs.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A test speaker emits sound at 500 Hz, and the kit's table lists a wavelength of 0.7 m in the room air. Which equation gives the speed of sound in this kit, and what is the speed?",
        "options": {
          "option:rtg-2026:m03:aula-06:rt:a": "v = f × λ, which gives 350 m/s.",
          "option:rtg-2026:m03:aula-06:rt:b": "v = f ÷ λ, which gives about 714 m/s.",
          "option:rtg-2026:m03:aula-06:rt:c": "v = λ ÷ f, which gives 0.0014 m/s.",
          "option:rtg-2026:m03:aula-06:rt:d": "v = f + λ, which gives 500.7 m/s."
        },
        "feedback": {
          "correct": "Find speed by multiplying frequency by wavelength. 500 times 0.7 is 350 m/s. The wave equation also applies to sound.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
