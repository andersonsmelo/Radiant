// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_S_US_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:s-us",
  "unitId": "unit:rtg-2026:s-us",
  "contentVersion": "rtg-2026-s-us-v1",
  "locale": "en-US",
  "materialSha256": "bafefb8d1561fdf68099cee75088be8cd98c9d67d08b1981c8dbd15f978abfbd",
  "presentation": {
    "title": "Ultrasound for the Technologist",
    "description": "Sound, echo, transducer, frequency, modes, and artifacts, ultrasound safety, and the boundary between student tasks and team responsibilities.",
    "unitTitle": "Ultrasound for the Technologist",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Ultrasound for the Technologist."
    }
  },
  "activities": {
    "activity:rtg-2026:s-us:aula-01": {
      "step:rtg-2026:s-us:aula-01:abertura": {
        "kind": "presentation",
        "title": "Sound, Frequency, and Echo",
        "body": "Today you will learn to connect frequency, wavelength, and echo to what an ultrasound unit measures.",
        "dialogue": {
          "setting": "Simulated ultrasound room",
          "lines": [
            {
              "text": "No x-ray beam here. The machine sends sound waves into the body and listens for what comes back."
            },
            {
              "text": "Listening for what? Sound can't take a picture of anyone."
            },
            {
              "text": "If it only receives echoes, what does it need to measure to tell how far away something is?"
            }
          ]
        }
      },
      "step:rtg-2026:s-us:aula-01:conceito": {
        "kind": "presentation",
        "title": "Sound that comes back",
        "body": "Ultrasound is sound with a frequency above human hearing, over 20 kHz, and most transducers operate in the megahertz range. It is a mechanical wave and uses no ionizing radiation. When a sound pulse hits a boundary between two tissues, part of it bounces back as an echo. The system measures the return time and, using the speed of sound in soft tissue, about 1540 m/s, estimates the distance. From v = f × λ, with speed held constant, doubling the frequency cuts the wavelength in half.",
        "keyPoints": [
          "Ultrasound is sound above 20 kHz, usually in the megahertz range.",
          "An echo forms at a boundary between tissues; return time gives the distance.",
          "At a fixed speed, higher frequency means shorter wavelength."
        ]
      },
      "interaction:rtg-2026:s-us:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the same medium, wave speed is fixed. If the frequency is cut in half, what happens to the wavelength?",
        "help": "Try it with numbers: pick two values whose product is 12.",
        "feedback": {
          "correct": "With v = f × λ and fixed v, what frequency loses, wavelength gains: it doubles.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the same medium, wave speed is fixed. If the frequency is cut in half, what happens to the wavelength?",
        "options": {
          "option:rtg-2026:s-us:aula-01:i1:a": {
            "label": "It doubles",
            "explanation": "With v = f × λ and fixed v, what frequency loses, wavelength gains: it doubles."
          },
          "option:rtg-2026:s-us:aula-01:i1:b": {
            "label": "It is cut in half",
            "explanation": "Dropping together would be direct proportion, and f × λ would no longer stay constant. Revisit the equation."
          },
          "option:rtg-2026:s-us:aula-01:i1:c": {
            "label": "It stays the same",
            "explanation": "If λ stayed the same while f dropped, speed would drop too. Check the condition given in the prompt."
          },
          "option:rtg-2026:s-us:aula-01:i1:d": {
            "label": "It drops to one-fourth",
            "explanation": "One-fourth belongs to the inverse-square law, which does not apply here. Both sides change by the same factor."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the sentence using words from the word bank.",
        "help": "Ultra means beyond. How many hertz are in one megahertz?",
        "feedback": {
          "correct": "That is right: ultrasound is sound above 20 kHz, and typical transducers operate in the megahertz range.",
          "incorrect": "Think about the prefix: ultra means beyond audible sound, and transducers use millions of hertz, not thousands or billions."
        },
        "prompt": "Complete the sentence using words from the word bank.",
        "segments": [
          "Ultrasound has a frequency ",
          " the range of human hearing, and most transducers operate in the ",
          " range."
        ],
        "tokens": {
          "token:rtg-2026:s-us:aula-01:i2:4": "kilohertz",
          "token:rtg-2026:s-us:aula-01:i2:5": "gigahertz",
          "token:rtg-2026:s-us:aula-01:i2:3": "below",
          "token:rtg-2026:s-us:aula-01:i2:1": "above",
          "token:rtg-2026:s-us:aula-01:i2:2": "megahertz"
        }
      },
      "interaction:rtg-2026:s-us:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about sound and echoes.",
        "help": "Ask yourself: what kind of wave is this, and what returns to the machine?",
        "feedback": {
          "correct": "You separated what the system measures from the nature of the wave.",
          "incorrect": "Revisit the concept: ultrasound is sound, and the echo's return time is what turns into distance."
        },
        "prompt": "Judge each statement about sound and echoes.",
        "statements": {
          "statement:rtg-2026:s-us:aula-01:i3:1": {
            "text": "The system estimates distance from the echo's return time.",
            "explanation": "True: it measures each echo's return time and uses the speed of sound in tissue."
          },
          "statement:rtg-2026:s-us:aula-01:i3:2": {
            "text": "Ultrasound is an electromagnetic wave, just like x-rays.",
            "explanation": "False: ultrasound is sound, a mechanical wave that needs matter to travel."
          },
          "statement:rtg-2026:s-us:aula-01:i3:3": {
            "text": "In the same medium, higher frequency gives a longer wavelength.",
            "explanation": "False: at a fixed speed, f × λ stays constant, so higher frequency shortens the wavelength."
          },
          "statement:rtg-2026:s-us:aula-01:i3:4": {
            "text": "Diagnostic ultrasound does not use ionizing radiation.",
            "explanation": "True: ultrasound uses sound waves and produces no ionizing radiation like x-rays do."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Where along the pulse's path does the echo that the system uses form?",
        "help": "Think about what the sound pulse encounters along its path.",
        "feedback": {
          "correct": "The pulse partially reflects where the tissue changes, and that reflection is the echo.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Where along the pulse's path does the echo that the system uses form?",
        "options": {
          "option:rtg-2026:s-us:aula-01:i4:a": {
            "label": "Inside the transducer itself",
            "explanation": "The transducer sends and receives, but the echo comes from outside it, inside the tissue."
          },
          "option:rtg-2026:s-us:aula-01:i4:b": {
            "label": "At a boundary between different tissues",
            "explanation": "The pulse partially reflects where the tissue changes, and that reflection is the echo."
          },
          "option:rtg-2026:s-us:aula-01:i4:c": {
            "label": "On the skin, only when gel is present",
            "explanation": "Gel helps the sound wave enter the body, but it is not what creates the echo."
          },
          "option:rtg-2026:s-us:aula-01:i4:d": {
            "label": "At any point, with no change in medium",
            "explanation": "With no change in medium, almost nothing bounces back. Revisit: an echo needs a boundary."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What does the system conclude about the boundary that produced the second echo?",
        "help": "Which quantity does the system measure for each echo?",
        "feedback": {
          "correct": "The longer the return time, the farther the sound wave had to travel.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What does the system conclude about the boundary that produced the second echo?",
        "context": "On the simulation screen, a single pulse produced two echoes along the same line: the first returned quickly, and the second returned much later.",
        "options": {
          "option:rtg-2026:s-us:aula-01:i5:a": {
            "label": "It is closer to the transducer",
            "explanation": "A closer boundary would send the echo back sooner, like the first one."
          },
          "option:rtg-2026:s-us:aula-01:i5:b": {
            "label": "It belongs to a stiffer tissue",
            "explanation": "Return time measures distance; by itself, it does not tell you tissue stiffness."
          },
          "option:rtg-2026:s-us:aula-01:i5:c": {
            "label": "It is farther from the transducer",
            "explanation": "The longer the return time, the farther the sound wave had to travel."
          },
          "option:rtg-2026:s-us:aula-01:i5:d": {
            "label": "It is at the same distance as the first",
            "explanation": "Equal distances would produce the same return time."
          }
        }
      },
      "step:rtg-2026:s-us:aula-01:fecho": {
        "kind": "presentation",
        "title": "What the system measures",
        "body": "You know that ultrasound is sound above 20 kHz, that echoes form at boundaries between tissues, and that return time becomes distance. At a fixed speed, higher frequency shortens the wavelength.",
        "dialogue": {
          "lines": [
            {
              "text": "Whenever the image feels like magic, come back to one question: what return time did the system measure?"
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-us:aula-02": {
      "step:rtg-2026:s-us:aula-02:abertura": {
        "kind": "presentation",
        "title": "The Transducer",
        "body": "Today you will learn to explain the piezoelectric effect and why ultrasound gel is used.",
        "dialogue": {
          "setting": "Simulated ultrasound room",
          "lines": [
            {
              "text": "Does this machine have both a speaker and a microphone inside the transducer?"
            },
            {
              "text": "It uses special crystals. The same crystals do both jobs."
            },
            {
              "text": "What property lets a single material both send and receive sound?"
            }
          ]
        }
      },
      "step:rtg-2026:s-us:aula-02:conceito": {
        "kind": "presentation",
        "title": "A crystal that speaks and listens",
        "body": "The active elements in a transducer are usually piezoelectric ceramic crystals. When an electric field is applied, they produce sound: that is the outgoing pulse. When an echo returns, the same crystal generates an electric field that the system reads. Between the skin and the transducer, ultrasound gel eliminates air pockets, because air blocks sound waves. The pathway, in the order taught in this lesson, is: electric signal to the crystal, sound pulse, reflection at a boundary, echo back to the crystal, and distance calculation.",
        "keyPoints": [
          "A piezoelectric crystal converts an electric field into sound and sound into an electric field.",
          "Ultrasound gel eliminates air pockets, which block sound waves.",
          "Sending and receiving are handled by the same element."
        ]
      },
      "interaction:rtg-2026:s-us:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the previous lesson: what does the system measure in each echo to calculate distance?",
        "help": "Recall what each echo brings back to the system.",
        "feedback": {
          "correct": "Using the speed of sound, return time becomes distance.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the previous lesson: what does the system measure in each echo to calculate distance?",
        "options": {
          "option:rtg-2026:s-us:aula-02:i1:a": {
            "label": "The absorbed radiation",
            "explanation": "Ultrasound does not use ionizing radiation."
          },
          "option:rtg-2026:s-us:aula-02:i1:b": {
            "label": "The return time",
            "explanation": "Using the speed of sound, return time becomes distance."
          },
          "option:rtg-2026:s-us:aula-02:i1:c": {
            "label": "The color of the tissue",
            "explanation": "Color is not part of what an echo conveys."
          },
          "option:rtg-2026:s-us:aula-02:i1:d": {
            "label": "The crystal's temperature",
            "explanation": "Crystal temperature is not used to calculate distance."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the pathway from pulse to echo in the order taught in this lesson.",
        "help": "The crystal acts twice: once on the way out and once on the way back.",
        "feedback": {
          "correct": "That is right: from electric signal to sound, from returning echo back to signal, and then to distance.",
          "incorrect": "Start with what makes the crystal vibrate and end with the calculation; the echo only exists after reflection."
        },
        "prompt": "Put the pathway from pulse to echo in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:s-us:aula-02:i2:2": "The crystal produces the sound pulse",
          "item:rtg-2026:s-us:aula-02:i2:5": "The system calculates distance from the return time",
          "item:rtg-2026:s-us:aula-02:i2:3": "The pulse reflects at a boundary between tissues",
          "item:rtg-2026:s-us:aula-02:i2:4": "The echo returns and the crystal generates an electric signal",
          "item:rtg-2026:s-us:aula-02:i2:1": "The system applies an electric signal to the crystal"
        }
      },
      "interaction:rtg-2026:s-us:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the sentence about the piezoelectric crystal.",
        "help": "The conversion works in both directions.",
        "feedback": {
          "correct": "Right: the crystal converts in both directions, which is why it can both send and receive.",
          "incorrect": "Revisit what goes out and what comes back: in both directions the crystal converts between electricity and sound, not light or radiation."
        },
        "prompt": "Complete the sentence about the piezoelectric crystal.",
        "segments": [
          "In a piezoelectric crystal, an applied electric field produces ",
          ", and incoming sound produces ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:s-us:aula-02:i3:3": "heat",
          "token:rtg-2026:s-us:aula-02:i3:5": "ionizing radiation",
          "token:rtg-2026:s-us:aula-02:i3:4": "visible light",
          "token:rtg-2026:s-us:aula-02:i3:1": "sound",
          "token:rtg-2026:s-us:aula-02:i3:2": "an electric field"
        }
      },
      "interaction:rtg-2026:s-us:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Why is ultrasound gel placed between the skin and the transducer?",
        "help": "What does air do to ultrasound waves?",
        "feedback": {
          "correct": "Air blocks ultrasound waves, and the gel fills that gap.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Why is ultrasound gel placed between the skin and the transducer?",
        "options": {
          "option:rtg-2026:s-us:aula-02:i4:a": {
            "label": "To eliminate air pockets along the path",
            "explanation": "Air blocks ultrasound waves, and the gel fills that gap."
          },
          "option:rtg-2026:s-us:aula-02:i4:b": {
            "label": "To heat the crystal and make more echoes",
            "explanation": "Gel does not heat the crystal, and echoes come from the tissues."
          },
          "option:rtg-2026:s-us:aula-02:i4:c": {
            "label": "To shield the patient from radiation",
            "explanation": "No ionizing radiation is used here, and gel does not act as shielding."
          },
          "option:rtg-2026:s-us:aula-02:i4:d": {
            "label": "To make the skin look brighter on screen",
            "explanation": "Skin color does not appear on an ultrasound image."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you tell Duda?",
        "help": "How many times does the crystal participate in the pulse's path?",
        "feedback": {
          "correct": "The piezoelectric crystal produces sound and also generates an electric field when the echo arrives.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you tell Duda?",
        "context": "Duda sketches a transducer with two separate parts: a speaker that sends sound and a microphone that receives it. Lia asks if that matches what you studied.",
        "options": {
          "option:rtg-2026:s-us:aula-02:i5:a": {
            "label": "Yes, they are always two separate, unrelated devices",
            "explanation": "Here a single material handles the conversion in both directions."
          },
          "option:rtg-2026:s-us:aula-02:i5:b": {
            "label": "No, the transducer only transmits and skin reads echoes",
            "explanation": "The returning echo is read by the crystal itself, not by the skin."
          },
          "option:rtg-2026:s-us:aula-02:i5:c": {
            "label": "Yes, because the gel performs the microphone's job",
            "explanation": "Gel only eliminates air pockets; it does not detect sound."
          },
          "option:rtg-2026:s-us:aula-02:i5:d": {
            "label": "Usually the same crystal performs both conversions",
            "explanation": "The piezoelectric crystal produces sound and also generates an electric field when the echo arrives."
          }
        }
      },
      "step:rtg-2026:s-us:aula-02:fecho": {
        "kind": "presentation",
        "title": "The crystal and the gel",
        "body": "You know that a piezoelectric crystal converts an electric field into sound and sound into an electric field, and that gel eliminates air pockets. You can trace the pathway from outgoing pulse to distance.",
        "dialogue": {
          "lines": [
            {
              "text": "In the exam room, when a strip of the image drops out, trapped air is usually the first suspect."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-us:aula-03": {
      "step:rtg-2026:s-us:aula-03:abertura": {
        "kind": "presentation",
        "title": "Frequency and Depth",
        "body": "Today you will learn to predict that higher frequency improves detail while reducing penetration depth.",
        "dialogue": {
          "setting": "Imaging teaching lab",
          "lines": [
            {
              "text": "If higher frequency gives sharper detail, why not just use the highest frequency every time?"
            },
            {
              "text": "Because everything has a trade-off. That finer wave runs out of steam sooner."
            },
            {
              "text": "What is the trade-off? Think about what happens to a sound wave as it travels through tissue."
            }
          ]
        }
      },
      "step:rtg-2026:s-us:aula-03:conceito": {
        "kind": "presentation",
        "title": "Detail versus reach",
        "body": "Diagnostic transducers generally operate between 2 and 20 MHz. Higher frequency shows finer detail, but with less penetration: the waves lose more energy through attenuation over distance. Lower frequency reaches deeper, with less detail. That is why the transducer depends on the target. A high-frequency linear transducer suits shallow structures and blood vessels. Lower-frequency curvilinear and phased-array transducers reach deeper structures in the abdomen or between the ribs. Here you learn the physical principle, not how to select an exam.",
        "keyPoints": [
          "Higher frequency: more detail, less depth.",
          "Lower frequency: more depth, less detail.",
          "This trade-off explains why different transducers exist."
        ]
      },
      "interaction:rtg-2026:s-us:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the previous lesson: what is the active element of a transducer made of so it converts electric fields into sound and back?",
        "help": "Recall the name of the crystal's special property.",
        "feedback": {
          "correct": "The crystal's piezoelectric property handles the conversion in both directions.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the previous lesson: what is the active element of a transducer made of so it converts electric fields into sound and back?",
        "options": {
          "option:rtg-2026:s-us:aula-03:i1:a": {
            "label": "Conductive ultrasound gel",
            "explanation": "Gel only eliminates air pockets between the skin and the transducer."
          },
          "option:rtg-2026:s-us:aula-03:i1:b": {
            "label": "Layered lead shielding",
            "explanation": "Lead shields against ionizing radiation, which is not involved here."
          },
          "option:rtg-2026:s-us:aula-03:i1:c": {
            "label": "Optical fiber bundle",
            "explanation": "Optical fibers carry light; they do not convert electricity into sound."
          },
          "option:rtg-2026:s-us:aula-03:i1:d": {
            "label": "A ceramic crystal",
            "explanation": "The crystal's piezoelectric property handles the conversion in both directions."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Compare two transducers: one at 3 MHz and one at 12 MHz. Which one gives sharper detail but reaches less depth?",
        "help": "Which of the two frequencies attenuates faster in tissue?",
        "feedback": {
          "correct": "Higher frequency brings sharper detail and loses penetration.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Compare two transducers: one at 3 MHz and one at 12 MHz. Which one gives sharper detail but reaches less depth?",
        "options": {
          "option:rtg-2026:s-us:aula-03:i2:a": {
            "label": "The 3 MHz transducer",
            "explanation": "Lower frequency penetrates deeper, but shows less detail."
          },
          "option:rtg-2026:s-us:aula-03:i2:b": {
            "label": "Both give the same detail",
            "explanation": "Frequency changes resolution, so the two transducers differ."
          },
          "option:rtg-2026:s-us:aula-03:i2:c": {
            "label": "The 12 MHz transducer",
            "explanation": "Higher frequency brings sharper detail and loses penetration."
          },
          "option:rtg-2026:s-us:aula-03:i2:d": {
            "label": "Neither; depth does not depend on frequency",
            "explanation": "Higher frequencies attenuate faster, so depth directly depends on frequency."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each item into the frequency group it belongs to.",
        "help": "Is the target close to the skin or deep inside the body?",
        "feedback": {
          "correct": "You matched detail and shallow targets to higher frequencies, and reach and deep targets to lower frequencies.",
          "incorrect": "Ask about each item: is the target shallow and in need of detail, or deep and in need of reach?"
        },
        "prompt": "Sort each item into the frequency group it belongs to.",
        "categories": {
          "group:rtg-2026:s-us:aula-03:i3:a": "Higher frequency",
          "group:rtg-2026:s-us:aula-03:i3:b": "Lower frequency"
        },
        "items": {
          "item:rtg-2026:s-us:aula-03:i3:5": "Deep target in the abdomen",
          "item:rtg-2026:s-us:aula-03:i3:4": "Phased-array transducer",
          "item:rtg-2026:s-us:aula-03:i3:2": "Shallow structure under the skin",
          "item:rtg-2026:s-us:aula-03:i3:3": "Curvilinear transducer",
          "item:rtg-2026:s-us:aula-03:i3:1": "Linear transducer"
        }
      },
      "interaction:rtg-2026:s-us:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which physical explanation do you offer first?",
        "help": "What does higher frequency do to the sound wave over distance?",
        "feedback": {
          "correct": "Higher-frequency waves weaken before reaching deep tissue, so the echo does not return.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which physical explanation do you offer first?",
        "context": "In simulation, a deep structure disappeared from the screen after switching to a higher-frequency transducer. Duda thinks the machine broke.",
        "options": {
          "option:rtg-2026:s-us:aula-03:i4:a": {
            "label": "Higher frequency attenuates more and penetrates less",
            "explanation": "Higher-frequency waves weaken before reaching deep tissue, so the echo does not return."
          },
          "option:rtg-2026:s-us:aula-03:i4:b": {
            "label": "The gel stopped working at high frequencies",
            "explanation": "Gel eliminates air pockets; its job does not depend on frequency."
          },
          "option:rtg-2026:s-us:aula-03:i4:c": {
            "label": "The return time became a negative number",
            "explanation": "Return time cannot be negative; the echo simply became too weak."
          },
          "option:rtg-2026:s-us:aula-03:i4:d": {
            "label": "The system can only display shallow structures",
            "explanation": "Nothing stops the system from showing deep structures with a lower frequency."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about frequency and depth.",
        "help": "Every gain on one side comes with a trade-off on the other.",
        "feedback": {
          "correct": "You kept the trade-off between detail and reach clear.",
          "incorrect": "Revisit the concept: higher frequency gains detail and loses depth; lower frequency does the reverse."
        },
        "prompt": "Judge each statement about frequency and depth.",
        "statements": {
          "statement:rtg-2026:s-us:aula-03:i5:1": {
            "text": "Lower frequency penetrates deeper, but shows less detail.",
            "explanation": "True: gaining depth comes with a loss in resolution."
          },
          "statement:rtg-2026:s-us:aula-03:i5:2": {
            "text": "Raising frequency always improves the image at any depth.",
            "explanation": "False: gaining detail costs penetration, so deep structures drop out."
          },
          "statement:rtg-2026:s-us:aula-03:i5:3": {
            "text": "Diagnostic transducers generally operate from 2 to 20 MHz.",
            "explanation": "True: that is the typical frequency range of diagnostic transducers."
          }
        }
      },
      "step:rtg-2026:s-us:aula-03:fecho": {
        "kind": "presentation",
        "title": "Detail versus reach",
        "body": "You can predict that higher frequency improves detail while losing depth, and match linear, curvilinear, and phased-array transducers to shallow or deep targets without selecting exams.",
        "dialogue": {
          "lines": [
            {
              "text": "When deep structures fade out, think first about frequency and attenuation."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-us:aula-04": {
      "step:rtg-2026:s-us:aula-04:abertura": {
        "kind": "presentation",
        "title": "Modes and Display",
        "body": "Today you will learn to distinguish B-mode, M-mode, and Doppler by what each one displays.",
        "dialogue": {
          "setting": "Simulated ultrasound room",
          "lines": [
            {
              "text": "The unit has buttons for B-mode, M-mode, and Doppler. Are they all the same image?"
            },
            {
              "text": "Same transducer, different ways of displaying the echoes."
            },
            {
              "text": "What does each mode put on screen? Think about brightness, time, and blood flow."
            }
          ]
        }
      },
      "step:rtg-2026:s-us:aula-04:conceito": {
        "kind": "presentation",
        "title": "One echo, different ways to display it",
        "body": "B-mode, short for brightness mode, produces the grayscale structural image: the stronger the echo, the brighter the dot. M-mode, short for motion mode, tracks the echoes along a single B-mode line over time, showing how structures along that line move. Doppler measures and displays flow, such as blood flow, with speed and direction; color Doppler adds a color map. Elastography, another feature, displays relative tissue stiffness. Here you simply distinguish what each mode shows.",
        "keyPoints": [
          "B-mode: structural image in grayscale.",
          "M-mode: a single B-mode line tracked over time.",
          "Doppler: flow, showing speed and direction."
        ]
      },
      "interaction:rtg-2026:s-us:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the previous lesson: what increases when you raise the frequency?",
        "help": "Think about the trade-off between detail and reach.",
        "feedback": {
          "correct": "Higher frequency improves resolution while penetrating less.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the previous lesson: what increases when you raise the frequency?",
        "options": {
          "option:rtg-2026:s-us:aula-04:i1:a": {
            "label": "Depth, with a loss of detail",
            "explanation": "It is the reverse: higher frequency penetrates less."
          },
          "option:rtg-2026:s-us:aula-04:i1:b": {
            "label": "Both detail and depth together",
            "explanation": "There is a trade-off between detail and depth."
          },
          "option:rtg-2026:s-us:aula-04:i1:c": {
            "label": "Detail, with a loss of depth",
            "explanation": "Higher frequency improves resolution while penetrating less."
          },
          "option:rtg-2026:s-us:aula-04:i1:d": {
            "label": "Nothing; the image stays identical",
            "explanation": "Frequency changes both resolution and reach."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each ultrasound feature to what it displays.",
        "help": "For each name, ask: does it show structure, motion on one line, flow, or stiffness?",
        "feedback": {
          "correct": "Each feature pulls different information from the same sound waves.",
          "incorrect": "Revisit the concept: check which one shows brightness, motion along a line, flow, or stiffness."
        },
        "prompt": "Match each ultrasound feature to what it displays.",
        "pairs": {
          "pair:rtg-2026:s-us:aula-04:i2:1": {
            "left": "B-mode",
            "right": "Grayscale image based on echo strength"
          },
          "pair:rtg-2026:s-us:aula-04:i2:2": {
            "left": "M-mode",
            "right": "A single echo line tracked over time"
          },
          "pair:rtg-2026:s-us:aula-04:i2:3": {
            "left": "Color Doppler",
            "right": "Color map of flow showing speed and direction"
          },
          "pair:rtg-2026:s-us:aula-04:i2:4": {
            "left": "Elastography",
            "right": "Relative stiffness of tissue"
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about ultrasound modes.",
        "help": "What does each mode put on the screen?",
        "feedback": {
          "correct": "You separated structure, motion, flow, and stiffness.",
          "incorrect": "Revisit the concept: each feature displays a different type of information."
        },
        "prompt": "Judge each statement about ultrasound modes.",
        "statements": {
          "statement:rtg-2026:s-us:aula-04:i3:1": {
            "text": "In B-mode, each dot's brightness reflects echo strength.",
            "explanation": "True: B-mode converts echo amplitude into shades of gray."
          },
          "statement:rtg-2026:s-us:aula-04:i3:2": {
            "text": "M-mode displays the complete structural image with no link to time.",
            "explanation": "False: M-mode tracks a single B-mode line over time."
          },
          "statement:rtg-2026:s-us:aula-04:i3:3": {
            "text": "Doppler measures flow, like blood, with speed and direction.",
            "explanation": "True: Doppler is the ultrasound feature built to evaluate flow."
          },
          "statement:rtg-2026:s-us:aula-04:i3:4": {
            "text": "Elastography measures how fast blood is flowing.",
            "explanation": "False: elastography displays relative tissue stiffness, not blood flow."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Which mode shows how structures move along a single line over time?",
        "help": "The M in M-mode stands for motion.",
        "feedback": {
          "correct": "M-mode records a single B-mode line over time.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which mode shows how structures move along a single line over time?",
        "options": {
          "option:rtg-2026:s-us:aula-04:i4:a": {
            "label": "B-mode",
            "explanation": "B-mode produces the structural image without a time axis."
          },
          "option:rtg-2026:s-us:aula-04:i4:b": {
            "label": "Elastography",
            "explanation": "Elastography displays tissue stiffness, not motion."
          },
          "option:rtg-2026:s-us:aula-04:i4:c": {
            "label": "3D imaging",
            "explanation": "3D imaging displays volume, not a single line tracked over time."
          },
          "option:rtg-2026:s-us:aula-04:i4:d": {
            "label": "M-mode",
            "explanation": "M-mode records a single B-mode line over time."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the sentence about a simulated scan of an arm artery.",
        "help": "Besides direction, what else describes a moving flow?",
        "feedback": {
          "correct": "Right: in an arm artery, as in any blood vessel, Doppler shows which way and how fast blood is flowing.",
          "incorrect": "Think about what you measure in a moving flow, not static tissue traits like thickness or density."
        },
        "prompt": "Complete the sentence about a simulated scan of an arm artery.",
        "segments": [
          "In an arm artery, color Doppler shows the direction and ",
          " of blood flow."
        ],
        "tokens": {
          "token:rtg-2026:s-us:aula-04:i5:4": "density",
          "token:rtg-2026:s-us:aula-04:i5:2": "thickness",
          "token:rtg-2026:s-us:aula-04:i5:3": "temperature",
          "token:rtg-2026:s-us:aula-04:i5:1": "speed"
        }
      },
      "step:rtg-2026:s-us:aula-04:fecho": {
        "kind": "presentation",
        "title": "What each mode shows",
        "body": "You can distinguish B-mode, M-mode, and Doppler by what each one displays, and recall that elastography displays relative tissue stiffness.",
        "dialogue": {
          "lines": [
            {
              "text": "Same sound waves, different information: the mode is the question you ask the echo."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-us:aula-05": {
      "step:rtg-2026:s-us:aula-05:abertura": {
        "kind": "presentation",
        "title": "Artifacts and Safety",
        "body": "Today you will learn to recognize shadowing and enhancement as physical phenomena and apply the ALARA principle.",
        "dialogue": {
          "setting": "Simulated ultrasound room",
          "lines": [
            {
              "text": "Behind that bright spot, the image turned dark. Did something go wrong?"
            },
            {
              "text": "Not necessarily. What sound phenomenon could cause that?"
            },
            {
              "text": "And one more thing: ultrasound uses no ionizing radiation, but it is still not unlimited."
            }
          ]
        }
      },
      "step:rtg-2026:s-us:aula-05:conceito": {
        "kind": "presentation",
        "title": "Shadowing, enhancement, and ALARA",
        "body": "Acoustic shadowing appears behind strong reflectors, such as air, stones, or bone, because sound is reflected or absorbed and almost none passes through. Posterior acoustic enhancement appears behind a fluid-filled, echo-free structure: sound loses little energy there, so the region behind it looks brighter. Both are physical sound phenomena, not diagnoses. On safety: ultrasound uses no ionizing radiation, but its energy can slightly warm tissues and cause cavitation. The ALARA principle applies (As Low As Reasonably Achievable): use only the exposure needed for a diagnostic image.",
        "keyPoints": [
          "Shadowing: behind a strong reflector; enhancement: behind echo-free fluid.",
          "Both result from how sound is reflected or attenuated.",
          "ALARA principle: use only the exposure needed for the image."
        ]
      },
      "interaction:rtg-2026:s-us:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From Lesson 2: why is ultrasound gel placed between the skin and the transducer?",
        "help": "Recall what air does to ultrasound waves.",
        "feedback": {
          "correct": "Air blocks ultrasound waves; without it, the wave enters the body.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From Lesson 2: why is ultrasound gel placed between the skin and the transducer?",
        "options": {
          "option:rtg-2026:s-us:aula-05:i1:a": {
            "label": "To cool down the piezoelectric crystal",
            "explanation": "Ultrasound gel does not regulate the crystal's temperature."
          },
          "option:rtg-2026:s-us:aula-05:i1:b": {
            "label": "To filter radiation from the exam room",
            "explanation": "No ionizing radiation is involved in ultrasound."
          },
          "option:rtg-2026:s-us:aula-05:i1:c": {
            "label": "To eliminate air pockets along the path",
            "explanation": "Air blocks ultrasound waves; without it, the wave enters the body."
          },
          "option:rtg-2026:s-us:aula-05:i1:d": {
            "label": "To increase the sound pulse frequency",
            "explanation": "Gel does not change the frequency of the sound pulse."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: Select all true statements about acoustic shadowing and enhancement.",
        "help": "Ask: behind what does little sound pass, and behind what does it pass with minimal loss?",
        "feedback": {
          "correct": "You selected the three statements that describe the physics of both phenomena.",
          "incorrect": "Reread the concept: shadowing behind a strong reflector, enhancement behind fluid, both physical effects of sound."
        },
        "prompt": "Select all true statements about acoustic shadowing and enhancement.",
        "options": {
          "option:rtg-2026:s-us:aula-05:i2:a": {
            "label": "Shadowing happens when an echo returns stronger than expected",
            "explanation": "In shadowing, a much weaker signal returns from behind the reflector."
          },
          "option:rtg-2026:s-us:aula-05:i2:b": {
            "label": "Shadowing appears behind strong reflectors, like air or bone",
            "explanation": "True: sound is reflected or absorbed, so almost none passes through."
          },
          "option:rtg-2026:s-us:aula-05:i2:c": {
            "label": "Enhancement appears behind solid, dense structures",
            "explanation": "Enhancement appears behind a fluid-filled structure, not a dense solid one."
          },
          "option:rtg-2026:s-us:aula-05:i2:d": {
            "label": "Enhancement appears behind a fluid-filled structure",
            "explanation": "True: fluid causes little attenuation, making the region behind look brighter."
          },
          "option:rtg-2026:s-us:aula-05:i2:e": {
            "label": "Both phenomena come from how sound reflects or attenuates",
            "explanation": "True: both are physical effects of sound traveling through tissue."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about ultrasound safety.",
        "help": "What does the absence of ionizing radiation guarantee, and what does it not guarantee?",
        "feedback": {
          "correct": "You separated having no ionizing radiation from needing no safety care.",
          "incorrect": "Revisit: no ionizing radiation does not mean zero bioeffects; keep exposure limited to what is needed."
        },
        "prompt": "Judge each statement about ultrasound safety.",
        "statements": {
          "statement:rtg-2026:s-us:aula-05:i3:1": {
            "text": "The ALARA principle keeps exposure to what is needed for the image.",
            "explanation": "True: both the FDA and the AIUM call for the lowest exposure that still yields diagnostic information."
          },
          "statement:rtg-2026:s-us:aula-05:i3:2": {
            "text": "With no ionizing radiation, ultrasound needs no care with time or power.",
            "explanation": "False: ultrasound energy can slightly warm tissues, so exposure time should stay limited to what is needed."
          },
          "statement:rtg-2026:s-us:aula-05:i3:3": {
            "text": "Ultrasound energy can slightly warm body tissues.",
            "explanation": "True: slight tissue heating and cavitation are possible bioeffects."
          },
          "statement:rtg-2026:s-us:aula-05:i3:4": {
            "text": "Recording keepsake ultrasound videos without medical need is recommended.",
            "explanation": "False: nonmedical use, such as keepsake imaging, is discouraged."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: How do you respond in this situation?",
        "help": "What is covered by the exam order, and what falls outside it?",
        "feedback": {
          "correct": "Extra unnecessary scan time goes against ALARA; the clinical team makes that call.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How do you respond in this situation?",
        "context": "During simulation training, a classmate suggests holding the transducer still on one spot for several minutes to record a keepsake video. The exam order does not include that.",
        "options": {
          "option:rtg-2026:s-us:aula-05:i4:a": {
            "label": "Agree, since ultrasound does not use ionizing radiation",
            "explanation": "Even without ionizing radiation, slight tissue heating and cavitation remain possible."
          },
          "option:rtg-2026:s-us:aula-05:i4:b": {
            "label": "Remind them of ALARA and ask the team for guidance",
            "explanation": "Extra unnecessary scan time goes against ALARA; the clinical team makes that call."
          },
          "option:rtg-2026:s-us:aula-05:i4:c": {
            "label": "Agree if output power is raised to make the video sharp",
            "explanation": "Raising output power directly goes against the ALARA principle."
          },
          "option:rtg-2026:s-us:aula-05:i4:d": {
            "label": "Stay quiet and say nothing to avoid awkwardness",
            "explanation": "Staying silent does not fix the issue; describe your concern and ask the team for support."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In simulation, the region behind a fluid-filled bladder looks brighter than the area next to it. Which physical phenomenon explains this?",
        "help": "Does echo-free fluid attenuate sound heavily or very little?",
        "feedback": {
          "correct": "Low attenuation in fluid leaves the region behind it looking brighter.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In simulation, the region behind a fluid-filled bladder looks brighter than the area next to it. Which physical phenomenon explains this?",
        "options": {
          "option:rtg-2026:s-us:aula-05:i5:a": {
            "label": "Acoustic shadowing, because fluid reflects everything",
            "explanation": "Shadowing comes from a strong reflector, whereas fluid lets sound pass through."
          },
          "option:rtg-2026:s-us:aula-05:i5:b": {
            "label": "A gel defect that brightens deep tissue",
            "explanation": "Ultrasound gel does not brighten deep regions."
          },
          "option:rtg-2026:s-us:aula-05:i5:c": {
            "label": "Lower frequency brightening the deep image",
            "explanation": "Frequency alone does not explain a bright band directly behind fluid."
          },
          "option:rtg-2026:s-us:aula-05:i5:d": {
            "label": "Posterior enhancement, because fluid attenuates little",
            "explanation": "Low attenuation in fluid leaves the region behind it looking brighter."
          }
        }
      },
      "step:rtg-2026:s-us:aula-05:fecho": {
        "kind": "presentation",
        "title": "Phenomena and exposure",
        "body": "You recognize shadowing and enhancement as physical effects of sound and apply the ALARA principle: use only the exposure needed for a diagnostic image, and bring any doubt to the team.",
        "dialogue": {
          "lines": [
            {
              "text": "You describe a physical phenomenon. What to do with it is up to the team."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-us:aula-06": {
      "step:rtg-2026:s-us:aula-06:abertura": {
        "kind": "presentation",
        "title": "Where the Technologist Fits In",
        "body": "Today you will learn to separate universal support tasks from what you confirm with supervision and what is never a student's role.",
        "dialogue": {
          "setting": "Simulated ultrasound room",
          "lines": [
            {
              "text": "If the machine is this straightforward to understand, can I already run the exam?"
            },
            {
              "text": "Understanding the physics does not credential anyone. Who preps, who scans, and who signs the report varies from facility to facility."
            },
            {
              "text": "What applies in every exam room, and what should you ask before acting?"
            }
          ]
        }
      },
      "step:rtg-2026:s-us:aula-06:conceito": {
        "kind": "presentation",
        "title": "Your role on the team",
        "body": "The scope of who works in ultrasound varies by facility. In many countries, a sonographer or technologist performs the scan and a radiologist interprets it; local rules and facility policies define who scans and who signs the report, with duties shared across the team. That is why you ask and follow site policy. Valid everywhere: prepping the room and equipment, cleaning the transducer, greeting and identifying the patient, documenting, and assisting the operator. Never a student's role: interpreting images, sharing results with the patient, or deciding clinical management. When in doubt, describe and ask.",
        "keyPoints": [
          "Scope of each role (prep, scanning, reporting) varies by facility; ask and follow local policy.",
          "Everywhere, students support: room setup, transducer cleaning, greeting, and documentation.",
          "Interpreting, giving results, and deciding care are never a student's role."
        ]
      },
      "interaction:rtg-2026:s-us:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the previous lesson: which principle limits ultrasound exposure to what is needed for the image?",
        "help": "Think about using the lowest exposure reasonably achievable.",
        "feedback": {
          "correct": "ALARA calls for using only the exposure needed for a diagnostic image.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the previous lesson: which principle limits ultrasound exposure to what is needed for the image?",
        "options": {
          "option:rtg-2026:s-us:aula-06:i1:a": {
            "label": "The maximum frequency principle",
            "explanation": "Maximum frequency loses depth and is not a safety principle."
          },
          "option:rtg-2026:s-us:aula-06:i1:b": {
            "label": "The ALARA principle",
            "explanation": "ALARA calls for using only the exposure needed for a diagnostic image."
          },
          "option:rtg-2026:s-us:aula-06:i1:c": {
            "label": "The mandatory gel principle",
            "explanation": "Gel is a coupling medium, not an exposure safety principle."
          },
          "option:rtg-2026:s-us:aula-06:i1:d": {
            "label": "The 3D imaging principle",
            "explanation": "There is no such principle; 3D is simply a display option."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement against what the source supports.",
        "help": "Does the statement apply everywhere, or does it depend on the facility?",
        "feedback": {
          "correct": "You separated what varies by facility from what applies in every room.",
          "incorrect": "Revisit: scope varies by facility, and interpreting images is never a student's role."
        },
        "prompt": "Judge each statement against what the source supports.",
        "statements": {
          "statement:rtg-2026:s-us:aula-06:i2:1": {
            "text": "Who preps, scans, and signs the report varies by facility and local rules.",
            "explanation": "True: that is why a student asks and follows the policy of the facility."
          },
          "statement:rtg-2026:s-us:aula-06:i2:2": {
            "text": "At any site, students can assist with room prep and transducer cleaning.",
            "explanation": "True: room prep, cleaning, patient greeting, and documentation apply everywhere."
          },
          "statement:rtg-2026:s-us:aula-06:i2:3": {
            "text": "Understanding ultrasound physics alone defines who performs exams at a site.",
            "explanation": "False: who performs exams depends on facility policy, not coursework; check with supervision."
          },
          "statement:rtg-2026:s-us:aula-06:i2:4": {
            "text": "When noticing something on screen, a student may log their own interpretation.",
            "explanation": "False: interpretation belongs in the report; describe what you saw and ask the team for support."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each item into the group supported by the source or course scope.",
        "help": "Is each item prep support, interpretation, or something to confirm with supervision?",
        "feedback": {
          "correct": "You separated prep support, interpretation outside your role, and what to confirm with the facility.",
          "incorrect": "Ask about each item: is it prep support, never a student's role, or something to ask the facility?"
        },
        "prompt": "Sort each item into the group supported by the source or course scope.",
        "categories": {
          "group:rtg-2026:s-us:aula-06:i3:a": "Prep support",
          "group:rtg-2026:s-us:aula-06:i3:b": "Never a student's role",
          "group:rtg-2026:s-us:aula-06:i3:c": "Ask the facility"
        },
        "items": {
          "item:rtg-2026:s-us:aula-06:i3:5": "Decide whether a student may scan independently",
          "item:rtg-2026:s-us:aula-06:i3:1": "Remind the patient to remove jewelry",
          "item:rtg-2026:s-us:aula-06:i3:2": "Set up the room and gel before the patient arrives",
          "item:rtg-2026:s-us:aula-06:i3:3": "Interpret the ultrasound image on your own",
          "item:rtg-2026:s-us:aula-06:i3:4": "Define who performs scans at each clinic"
        }
      },
      "interaction:rtg-2026:s-us:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: How do you respond in this situation?",
        "help": "Who interprets the exam and shares the results?",
        "feedback": {
          "correct": "Interpreting and giving results are not a student's role; the team guides the patient.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How do you respond in this situation?",
        "context": "During a simulated clinical rotation, Ms. Marta looks at the screen and asks: \"What did you see? Is everything okay with me?\"",
        "options": {
          "option:rtg-2026:s-us:aula-06:i4:a": {
            "label": "Tell her everything looks normal to reassure her",
            "explanation": "Any informal opinion acts like a report, which is outside your role."
          },
          "option:rtg-2026:s-us:aula-06:i4:b": {
            "label": "Explain that results come from the team and call them",
            "explanation": "Interpreting and giving results are not a student's role; the team guides the patient."
          },
          "option:rtg-2026:s-us:aula-06:i4:c": {
            "label": "Describe what looks like a finding on the screen",
            "explanation": "Describing the image as a clinical opinion is interpretation, which is not a student's role."
          },
          "option:rtg-2026:s-us:aula-06:i4:d": {
            "label": "Turn the monitor away and give her no answer",
            "explanation": "Cold silence does not support the patient; explain kindly and bring in the team."
          }
        }
      },
      "interaction:rtg-2026:s-us:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: At a new clinical site, it is unclear whether a student may perform a scan alone. What should the student do?",
        "help": "Who should you ask about what belongs to your role?",
        "feedback": {
          "correct": "When in doubt, ask supervision what falls within your role.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "At a new clinical site, it is unclear whether a student may perform a scan alone. What should the student do?",
        "options": {
          "option:rtg-2026:s-us:aula-06:i5:a": {
            "label": "Scan alone, since they understood the physics",
            "explanation": "Understanding the physics does not credential anyone."
          },
          "option:rtg-2026:s-us:aula-06:i5:b": {
            "label": "Ask a classmate who also does not know",
            "explanation": "A classmate without that information cannot speak for the facility."
          },
          "option:rtg-2026:s-us:aula-06:i5:c": {
            "label": "Ask the team before performing any scan",
            "explanation": "When in doubt, ask supervision what falls within your role."
          },
          "option:rtg-2026:s-us:aula-06:i5:d": {
            "label": "Wait silently until someone calls on them",
            "explanation": "Staying silent leaves the doubt unresolved; speak up and ask for support."
          }
        }
      },
      "step:rtg-2026:s-us:aula-06:fecho": {
        "kind": "presentation",
        "title": "What belongs to the team",
        "body": "You can separate the support that applies in any room from what you confirm with supervision and what is never a student's role: interpreting and sharing results. This course does not credential anyone; when in doubt, describe and ask the team.",
        "dialogue": {
          "lines": [
            {
              "text": "Knowing where your role ends is part of learning well."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:s-us:aula-01:c1": {
      "prompt": "Which property distinguishes ultrasound from sound that humans can hear?",
      "options": {
        "option:rtg-2026:s-us:aula-01:c1:a": "Frequency above 20 kHz",
        "option:rtg-2026:s-us:aula-01:c1:b": "Lower speed in air",
        "option:rtg-2026:s-us:aula-01:c1:c": "Electromagnetic nature",
        "option:rtg-2026:s-us:aula-01:c1:d": "Need for ionizing radiation"
      },
      "feedback": {
        "correct": "Right: ultra means beyond the audible range, above 20 kHz.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-us:aula-01:c2": {
      "prompt": "With the speed of sound fixed at 1540 m/s, which frequency produces the shortest wavelength?",
      "options": {
        "option:rtg-2026:s-us:aula-01:c2:a": "1 MHz",
        "option:rtg-2026:s-us:aula-01:c2:b": "2 MHz",
        "option:rtg-2026:s-us:aula-01:c2:c": "5 MHz",
        "option:rtg-2026:s-us:aula-01:c2:d": "3 MHz"
      },
      "feedback": {
        "correct": "Higher frequency at a fixed speed shortens the wavelength.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-us:aula-02:c1": {
      "prompt": "What does ultrasound gel eliminate between the skin and the transducer?",
      "options": {
        "option:rtg-2026:s-us:aula-02:c1:a": "Electric shock to the crystal",
        "option:rtg-2026:s-us:aula-02:c1:b": "Scatter radiation in the room",
        "option:rtg-2026:s-us:aula-02:c1:c": "Audible noise in the exam room",
        "option:rtg-2026:s-us:aula-02:c1:d": "Air pockets along the sound path"
      },
      "feedback": {
        "correct": "Air blocks ultrasound waves; without it, the waves enter the body.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-us:aula-02:c2": {
      "prompt": "What does the piezoelectric crystal produce when an echo reaches it?",
      "options": {
        "option:rtg-2026:s-us:aula-02:c2:a": "A new sound pulse matching the echo",
        "option:rtg-2026:s-us:aula-02:c2:b": "An electric field read by the system",
        "option:rtg-2026:s-us:aula-02:c2:c": "Heat that warms the patient's skin",
        "option:rtg-2026:s-us:aula-02:c2:d": "Light that builds the final image"
      },
      "feedback": {
        "correct": "The piezoelectric conversion works in both directions.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-us:aula-03:c1": {
      "prompt": "What effect does increasing the transducer frequency have?",
      "options": {
        "option:rtg-2026:s-us:aula-03:c1:a": "Less detail and more penetration",
        "option:rtg-2026:s-us:aula-03:c1:b": "More detail and more penetration",
        "option:rtg-2026:s-us:aula-03:c1:c": "More detail and less penetration",
        "option:rtg-2026:s-us:aula-03:c1:d": "No change in image detail at all"
      },
      "feedback": {
        "correct": "Higher frequency attenuates more, but produces a sharper image.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-us:aula-03:c2": {
      "prompt": "Which description fits a low-frequency transducer?",
      "options": {
        "option:rtg-2026:s-us:aula-03:c2:a": "Reaches deeper, with less detail",
        "option:rtg-2026:s-us:aula-03:c2:b": "Shows shallow tissue in fine detail",
        "option:rtg-2026:s-us:aula-03:c2:c": "Cannot penetrate beyond the skin",
        "option:rtg-2026:s-us:aula-03:c2:d": "Only works with tinted ultrasound gel"
      },
      "feedback": {
        "correct": "Lower frequency penetrates deeper, at the cost of lower resolution.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-us:aula-04:c1": {
      "prompt": "What information does B-mode display?",
      "options": {
        "option:rtg-2026:s-us:aula-04:c1:a": "Flow speed shown in color",
        "option:rtg-2026:s-us:aula-04:c1:b": "A structural grayscale image",
        "option:rtg-2026:s-us:aula-04:c1:c": "One line tracked over time",
        "option:rtg-2026:s-us:aula-04:c1:d": "Relative stiffness of tissue"
      },
      "feedback": {
        "correct": "Dot brightness follows the strength of each returning echo.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-us:aula-04:c2": {
      "prompt": "Which feature displays the speed and direction of blood flow?",
      "options": {
        "option:rtg-2026:s-us:aula-04:c2:a": "B-mode",
        "option:rtg-2026:s-us:aula-04:c2:b": "M-mode",
        "option:rtg-2026:s-us:aula-04:c2:c": "Elastography",
        "option:rtg-2026:s-us:aula-04:c2:d": "Doppler"
      },
      "feedback": {
        "correct": "Doppler measures and visualizes blood flow.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-us:aula-05:c1": {
      "prompt": "What does the ALARA principle call for in ultrasound?",
      "options": {
        "option:rtg-2026:s-us:aula-05:c1:a": "Keep exposure to what is needed for the image",
        "option:rtg-2026:s-us:aula-05:c1:b": "Cut scan time down to zero",
        "option:rtg-2026:s-us:aula-05:c1:c": "Raise output power to finish the exam faster",
        "option:rtg-2026:s-us:aula-05:c1:d": "Skip precautions since there is no radiation"
      },
      "feedback": {
        "correct": "Less than that loses diagnostic quality; more than that adds exposure without benefit.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-us:aula-05:c2": {
      "prompt": "What appears behind a strong reflector such as bone?",
      "options": {
        "option:rtg-2026:s-us:aula-05:c2:a": "Posterior acoustic enhancement",
        "option:rtg-2026:s-us:aula-05:c2:b": "An increase in sound frequency",
        "option:rtg-2026:s-us:aula-05:c2:c": "Acoustic shadowing",
        "option:rtg-2026:s-us:aula-05:c2:d": "Greater brightness in B-mode"
      },
      "feedback": {
        "correct": "Almost no sound passes through, leaving the region behind dark.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-us:aula-06:c1": {
      "prompt": "At a new facility, which task counts as student support anywhere, following local protocol?",
      "options": {
        "option:rtg-2026:s-us:aula-06:c1:a": "Interpreting the image for the patient",
        "option:rtg-2026:s-us:aula-06:c1:b": "Deciding clinical management for the case",
        "option:rtg-2026:s-us:aula-06:c1:c": "Performing the ultrasound scan alone",
        "option:rtg-2026:s-us:aula-06:c1:d": "Cleaning the transducer and prepping the room"
      },
      "feedback": {
        "correct": "Prep and cleaning, following site protocol, are support tasks everywhere.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-us:aula-06:c2": {
      "prompt": "A student arrives at a site where a different role performs scans than at their previous site. What should they do first?",
      "options": {
        "option:rtg-2026:s-us:aula-06:c2:a": "Repeat what they did at the previous site",
        "option:rtg-2026:s-us:aula-06:c2:b": "Ask supervision what their role covers here",
        "option:rtg-2026:s-us:aula-06:c2:c": "Copy whatever a fellow student is doing",
        "option:rtg-2026:s-us:aula-06:c2:d": "Decide based on whichever task looks easiest"
      },
      "feedback": {
        "correct": "Supervision clarifies what falls within the student's scope at that site.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:s-us:aula-01": {
      "hook": "Complete the sentence: the system measures the return time of the ____.",
      "guided": {
        "prompt": "What does the system measure for each echo to estimate distance?",
        "options": {
          "option:rtg-2026:s-us:aula-01:rg:a": "The color of the tissue",
          "option:rtg-2026:s-us:aula-01:rg:b": "The return time",
          "option:rtg-2026:s-us:aula-01:rg:c": "The radiation dose received",
          "option:rtg-2026:s-us:aula-01:rg:d": "The weight of the organ"
        },
        "feedback": {
          "correct": "Combined with the speed of sound in tissue, return time becomes distance.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "One echo returns twice as late as another along the same line. What does that indicate?",
        "options": {
          "option:rtg-2026:s-us:aula-01:rt:a": "Its boundary is closer",
          "option:rtg-2026:s-us:aula-01:rt:b": "Its tissue is warmer",
          "option:rtg-2026:s-us:aula-01:rt:c": "The pulse changed wave type",
          "option:rtg-2026:s-us:aula-01:rt:d": "Its boundary is farther away"
        },
        "feedback": {
          "correct": "A longer return time means a greater distance traveled.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-us:aula-02": {
      "hook": "Complete the sentence: the crystal converts an electric field into ____ and sound into an electric field.",
      "guided": {
        "prompt": "Which step happens right before the system calculates distance?",
        "options": {
          "option:rtg-2026:s-us:aula-02:rg:a": "The crystal emits the sound pulse",
          "option:rtg-2026:s-us:aula-02:rg:b": "Ultrasound gel is applied to skin",
          "option:rtg-2026:s-us:aula-02:rg:c": "The echo returns as an electric signal",
          "option:rtg-2026:s-us:aula-02:rg:d": "The pulse reflects at a tissue boundary"
        },
        "feedback": {
          "correct": "Only after receiving the returning echo does the system have a time to measure.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In a diagram, the echo returns to the crystal and nothing happens. What is missing from the diagram?",
        "options": {
          "option:rtg-2026:s-us:aula-02:rt:a": "Converting sound into ionizing radiation",
          "option:rtg-2026:s-us:aula-02:rt:b": "Converting sound into an electric signal",
          "option:rtg-2026:s-us:aula-02:rt:c": "Heat released by the ultrasound gel",
          "option:rtg-2026:s-us:aula-02:rt:d": "A change in the color of the tissue"
        },
        "feedback": {
          "correct": "Without that conversion, the system cannot read the returning echo.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-us:aula-03": {
      "hook": "Complete the sentence: higher frequency gives more ____, but less depth.",
      "guided": {
        "prompt": "Which pair correctly links frequency and reach?",
        "options": {
          "option:rtg-2026:s-us:aula-03:rg:a": "High frequency and deep target",
          "option:rtg-2026:s-us:aula-03:rg:b": "Low frequency and deep target",
          "option:rtg-2026:s-us:aula-03:rg:c": "High frequency and zero return time",
          "option:rtg-2026:s-us:aula-03:rg:d": "Low frequency and finest detail"
        },
        "feedback": {
          "correct": "Lower frequency reaches deeper structures.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A shallow structure requires fine detail. Which frequency range fits best?",
        "options": {
          "option:rtg-2026:s-us:aula-03:rt:a": "Lower frequency",
          "option:rtg-2026:s-us:aula-03:rt:b": "Any frequency, with no difference",
          "option:rtg-2026:s-us:aula-03:rt:c": "Zero frequency",
          "option:rtg-2026:s-us:aula-03:rt:d": "Higher frequency"
        },
        "feedback": {
          "correct": "Shallow and detailed: higher frequency fits, and the loss of depth matters little.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-us:aula-04": {
      "hook": "Complete the sentence: M-mode tracks a single ____ from B-mode over time.",
      "guided": {
        "prompt": "Which feature displays a color map of blood flow?",
        "options": {
          "option:rtg-2026:s-us:aula-04:rg:a": "M-mode",
          "option:rtg-2026:s-us:aula-04:rg:b": "B-mode",
          "option:rtg-2026:s-us:aula-04:rg:c": "Color Doppler",
          "option:rtg-2026:s-us:aula-04:rg:d": "High frequency"
        },
        "feedback": {
          "correct": "The colors encode flow speed and direction.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A display tracks the echoes along a single line over time. Which mode is this?",
        "options": {
          "option:rtg-2026:s-us:aula-04:rt:a": "M-mode",
          "option:rtg-2026:s-us:aula-04:rt:b": "B-mode",
          "option:rtg-2026:s-us:aula-04:rt:c": "Color Doppler",
          "option:rtg-2026:s-us:aula-04:rt:d": "Elastography"
        },
        "feedback": {
          "correct": "Tracking one B-mode line over time is M-mode.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-us:aula-05": {
      "hook": "Complete the sentence: behind a strong reflector, almost no sound passes through and ____ appears.",
      "guided": {
        "prompt": "Which statement about ultrasound safety is true?",
        "options": {
          "option:rtg-2026:s-us:aula-05:rg:a": "It emits ionizing radiation",
          "option:rtg-2026:s-us:aula-05:rg:b": "It can slightly warm tissues",
          "option:rtg-2026:s-us:aula-05:rg:c": "Exposure time does not matter",
          "option:rtg-2026:s-us:aula-05:rg:d": "Keepsake videos are always recommended"
        },
        "feedback": {
          "correct": "That is why exposure is limited to what is needed.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Behind a fluid-filled cyst, the image looks brighter. What is this phenomenon called?",
        "options": {
          "option:rtg-2026:s-us:aula-05:rt:a": "Acoustic shadowing",
          "option:rtg-2026:s-us:aula-05:rt:b": "The Doppler effect",
          "option:rtg-2026:s-us:aula-05:rt:c": "M-mode time display",
          "option:rtg-2026:s-us:aula-05:rt:d": "Posterior enhancement"
        },
        "feedback": {
          "correct": "Low attenuation through fluid makes the region behind it look brighter.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-us:aula-06": {
      "hook": "Complete the sentence: when unsure who performs the scan, you ____ supervision.",
      "guided": {
        "prompt": "When unsure what falls within your role during an exam, what is the right step?",
        "options": {
          "option:rtg-2026:s-us:aula-06:rg:a": "Act however you think is best",
          "option:rtg-2026:s-us:aula-06:rg:b": "Wait for someone else to notice",
          "option:rtg-2026:s-us:aula-06:rg:c": "Describe it and ask for support",
          "option:rtg-2026:s-us:aula-06:rg:d": "Edit the exam record on your own"
        },
        "feedback": {
          "correct": "Any doubt goes straight to the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Which item is prep support rather than interpretation?",
        "options": {
          "option:rtg-2026:s-us:aula-06:rt:a": "Remind the patient to remove jewelry",
          "option:rtg-2026:s-us:aula-06:rt:b": "Interpret the image and sign the report",
          "option:rtg-2026:s-us:aula-06:rt:c": "Decide whether a student runs the exam",
          "option:rtg-2026:s-us:aula-06:rt:d": "Interpret the image for the patient"
        },
        "feedback": {
          "correct": "That is prep support carried out before the scan begins.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
