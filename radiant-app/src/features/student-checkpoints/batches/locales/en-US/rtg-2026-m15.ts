// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M15_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m15",
  "unitId": "unit:rtg-2026:m15",
  "contentVersion": "rtg-2026-m15-v1",
  "locale": "en-US",
  "materialSha256": "2ec7ce256af1037b8532a136948a876e42d0871af0d475aa29d5509b46d42708",
  "presentation": {
    "title": "Cells, Tissues, and Body Functions",
    "description": "Explore cell parts, cell division, the four basic tissues, levels of organization, and why tissues differ in radiation sensitivity, focusing on general concepts rather than predictions for individual patients.",
    "unitTitle": "Cells, Tissues, and Body Functions",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Cells, Tissues, and Body Functions."
    }
  },
  "activities": {
    "activity:rtg-2026:m15:aula-01": {
      "step:rtg-2026:m15:aula-01:abertura": {
        "kind": "presentation",
        "title": "The Cell and Its Parts",
        "body": "Match the nucleus, membrane, and organelles to their functions.",
        "dialogue": {
          "setting": "Microscopy lab",
          "lines": [
            {
              "text": "Look at this slide. It's full of little circles, each with a dark spot inside."
            },
            {
              "text": "Each circle is a cell, and the spot is the nucleus. There's a lot more going on inside."
            },
            {
              "text": "Who does what in a cell? Let's name the parts and see what each one does."
            }
          ]
        }
      },
      "step:rtg-2026:m15:aula-01:conceito": {
        "kind": "presentation",
        "title": "Nucleus, Membrane, and Organelles",
        "body": "The cell is the smallest living unit that can reproduce. The nucleus stores DNA and directs the cell's activities. The plasma membrane separates the inside from the outside and controls what passes through. The organelles in the cytoplasm each have a job. Mitochondria use energy from nutrients to make ATP, ribosomes build proteins, and lysosomes digest damaged or foreign material.",
        "keyPoints": [
          "The nucleus stores DNA and directs the cell's activities.",
          "The plasma membrane controls what enters and leaves the cell.",
          "Each organelle has a specific job."
        ]
      },
      "interaction:rtg-2026:m15:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the unit on structures and systems, you saw how the body is organized. Which description fits a body system?",
        "help": "Which has more parts: a cell, an organ, or a system?",
        "feedback": {
          "correct": "Right. A system brings organs together, as in the respiratory or digestive system.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the unit on structures and systems, you saw how the body is organized. Which description fits a body system?",
        "options": {
          "option:rtg-2026:m15:aula-01:i1:a": {
            "label": "A group of identical cells with no other parts",
            "explanation": "Similar cells working together form a tissue, a smaller level of organization. Think back to the order of the levels."
          },
          "option:rtg-2026:m15:aula-01:i1:b": {
            "label": "A group of organs that work together on a complex task",
            "explanation": "Right. A system brings organs together, as in the respiratory or digestive system."
          },
          "option:rtg-2026:m15:aula-01:i1:c": {
            "label": "A single cell specialized for contraction",
            "explanation": "A cell is the basic level. A system brings together several larger structures."
          },
          "option:rtg-2026:m15:aula-01:i1:d": {
            "label": "An isolated organ that works independently",
            "explanation": "A system is made up of organs working together. A single organ is one part of that group."
          }
        }
      },
      "interaction:rtg-2026:m15:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each cell structure to its function.",
        "help": "Start with the structure that has a role in energy.",
        "feedback": {
          "correct": "Each part has its job: control, a boundary, energy, or digestion.",
          "incorrect": "Think about what each part does. Does it direct the cell, control what crosses the boundary, make ATP, or digest material?"
        },
        "prompt": "Match each cell structure to its function.",
        "pairs": {
          "pair:rtg-2026:m15:aula-01:i2:1": {
            "left": "Nucleus",
            "right": "Stores DNA and directs cell activities"
          },
          "pair:rtg-2026:m15:aula-01:i2:2": {
            "left": "Plasma membrane",
            "right": "Separates the inside from the outside and controls what passes through"
          },
          "pair:rtg-2026:m15:aula-01:i2:3": {
            "left": "Mitochondrion",
            "right": "Uses energy from nutrients to make ATP"
          },
          "pair:rtg-2026:m15:aula-01:i2:4": {
            "left": "Lysosome",
            "right": "Digests damaged or foreign material"
          }
        }
      },
      "interaction:rtg-2026:m15:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Use the word bank to fill in the name of each structure.",
        "help": "One blank is about energy. The other is about genetic information.",
        "feedback": {
          "correct": "Yes. The mitochondrion makes ATP, and the nucleus stores DNA.",
          "incorrect": "Think of the two jobs separately. One structure makes ATP, and the cell's control center stores DNA."
        },
        "prompt": "Use the word bank to fill in the name of each structure.",
        "segments": [
          "Uses energy from nutrients to make ATP: ",
          ". Stores DNA: ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m15:aula-01:i3:1": "mitochondrion",
          "token:rtg-2026:m15:aula-01:i3:4": "ribosome",
          "token:rtg-2026:m15:aula-01:i3:3": "plasma membrane",
          "token:rtg-2026:m15:aula-01:i3:5": "lysosome",
          "token:rtg-2026:m15:aula-01:i3:2": "nucleus"
        }
      },
      "interaction:rtg-2026:m15:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A cell can no longer control what enters or leaves it. Which part failed?",
        "help": "Look for the structure that forms the cell's boundary.",
        "feedback": {
          "correct": "Yes. It separates the inside from the outside and controls what passes through.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A cell can no longer control what enters or leaves it. Which part failed?",
        "options": {
          "option:rtg-2026:m15:aula-01:i4:a": {
            "label": "The nucleus, which stores DNA",
            "explanation": "The nucleus stores DNA and directs the cell. Look for the boundary that controls what passes through."
          },
          "option:rtg-2026:m15:aula-01:i4:b": {
            "label": "The mitochondrion, which makes ATP",
            "explanation": "The mitochondrion supplies ATP. Think about which structure forms the boundary of the cell."
          },
          "option:rtg-2026:m15:aula-01:i4:c": {
            "label": "The lysosome, which digests material",
            "explanation": "The lysosome digests damaged material inside the cell. Another structure controls what enters and leaves."
          },
          "option:rtg-2026:m15:aula-01:i4:d": {
            "label": "The plasma membrane",
            "explanation": "Yes. It separates the inside from the outside and controls what passes through."
          }
        }
      },
      "interaction:rtg-2026:m15:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Duda compares the cell to a factory for a simulated patient. Decide whether each statement is true or false.",
        "help": "Ask yourself which structure actually does each job.",
        "feedback": {
          "correct": "You matched each part to its job.",
          "incorrect": "Look at the concept again. For each statement, ask which structure does that job."
        },
        "prompt": "Duda compares the cell to a factory for a simulated patient. Decide whether each statement is true or false.",
        "statements": {
          "statement:rtg-2026:m15:aula-01:i5:1": {
            "text": "Ribosomes build proteins.",
            "explanation": "Yes. This is where the cell assembles proteins."
          },
          "statement:rtg-2026:m15:aula-01:i5:2": {
            "text": "The nucleus uses nutrients to make ATP.",
            "explanation": "Mitochondria make ATP from the energy in nutrients. The nucleus stores DNA."
          },
          "statement:rtg-2026:m15:aula-01:i5:3": {
            "text": "Lysosomes digest damaged material.",
            "explanation": "Yes. They contain enzymes that break down damaged or foreign material."
          },
          "statement:rtg-2026:m15:aula-01:i5:4": {
            "text": "The plasma membrane stores the cell's DNA.",
            "explanation": "The nucleus stores DNA. The plasma membrane forms the cell's boundary."
          }
        }
      },
      "step:rtg-2026:m15:aula-01:fecho": {
        "kind": "presentation",
        "title": "Each Part Has a Job",
        "body": "You can name the structures that direct the cell, control its boundary, make ATP and proteins, and digest material.",
        "dialogue": {
          "lines": [
            {
              "text": "Knowing what each part does gives you a starting point for tissues and radiation."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m15:aula-02": {
      "step:rtg-2026:m15:aula-02:abertura": {
        "kind": "presentation",
        "title": "The Cell Cycle and Cell Division",
        "body": "Put the phases in order and identify when the cell copies its DNA.",
        "dialogue": {
          "setting": "Classroom",
          "lines": [
            {
              "text": "The instructor said a cell copies its DNA before it divides. Where and when does that happen?"
            },
            {
              "text": "Without that copy, each daughter cell would get only half of what it needs."
            },
            {
              "text": "Each phase has a job. Which comes first, and what does each phase accomplish?"
            }
          ]
        }
      },
      "step:rtg-2026:m15:aula-02:conceito": {
        "kind": "presentation",
        "title": "Interphase and Mitosis",
        "body": "The cell cycle has two parts. During interphase, the cell grows and does its usual work. Its phases are G1, S, and G2, in that order. The cell copies its DNA in S phase. In mitosis, the nucleus divides in four stages: prophase, metaphase, anaphase, and telophase. Cytokinesis divides the cytoplasm and completes the separation into two cells. The resulting cells are genetically identical to the parent cell. This process supports growth, repair, and replacement. Some cells, including most neurons, rarely divide.",
        "keyPoints": [
          "Interphase includes G1, S, and G2. The cell copies its DNA in S phase.",
          "Mitosis goes through prophase, metaphase, anaphase, and telophase.",
          "Mitosis leads to two genetically identical cells."
        ]
      },
      "interaction:rtg-2026:m15:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Think back to the nucleus from the previous lesson. What does it contain?",
        "help": "Think back to the cell's control center.",
        "feedback": {
          "correct": "Yes. The nucleus stores DNA and directs the cell's activities.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Think back to the nucleus from the previous lesson. What does it contain?",
        "options": {
          "option:rtg-2026:m15:aula-02:i1:a": {
            "label": "The cell's DNA",
            "explanation": "Yes. The nucleus stores DNA and directs the cell's activities."
          },
          "option:rtg-2026:m15:aula-02:i1:b": {
            "label": "Energy in the form of ATP",
            "explanation": "Mitochondria supply ATP. Think about what the nucleus does."
          },
          "option:rtg-2026:m15:aula-02:i1:c": {
            "label": "Enzymes that digest material",
            "explanation": "Digestive enzymes are found in lysosomes."
          },
          "option:rtg-2026:m15:aula-02:i1:d": {
            "label": "The boundary between inside and outside",
            "explanation": "The plasma membrane forms that boundary."
          }
        }
      },
      "interaction:rtg-2026:m15:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the stages of the cell cycle in the order taught in this lesson.",
        "help": "The cell copies its DNA before it divides.",
        "feedback": {
          "correct": "Yes. The cell copies its DNA before the nucleus divides.",
          "incorrect": "First the cell grows. It then copies its DNA and prepares to divide. The nucleus divides last."
        },
        "prompt": "Put the stages of the cell cycle in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:m15:aula-02:i2:2": "S: The cell copies its DNA",
          "item:rtg-2026:m15:aula-02:i2:1": "G1: The cell grows and does its usual work",
          "item:rtg-2026:m15:aula-02:i2:3": "G2: The cell prepares to divide",
          "item:rtg-2026:m15:aula-02:i2:4": "Mitosis: The nucleus divides"
        }
      },
      "interaction:rtg-2026:m15:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Decide whether each statement about the cell cycle and mitosis is true or false.",
        "help": "During which phase does the cell copy its DNA?",
        "feedback": {
          "correct": "You separated the events of interphase and mitosis.",
          "incorrect": "The cell copies its DNA in S phase. The nucleus divides later, in mitosis."
        },
        "prompt": "Decide whether each statement about the cell cycle and mitosis is true or false.",
        "statements": {
          "statement:rtg-2026:m15:aula-02:i3:1": {
            "text": "Mitosis produces two cells genetically identical to the parent.",
            "explanation": "Yes. Body cells divide by mitosis to produce two genetically identical cells."
          },
          "statement:rtg-2026:m15:aula-02:i3:2": {
            "text": "The cell copies DNA during prophase, the first stage of mitosis.",
            "explanation": "The cell copies its DNA earlier, in the S phase of interphase."
          },
          "statement:rtg-2026:m15:aula-02:i3:3": {
            "text": "S phase is part of interphase.",
            "explanation": "Yes. Interphase consists of G1, S, and G2 and comes before mitosis."
          },
          "statement:rtg-2026:m15:aula-02:i3:4": {
            "text": "Most neurons rarely divide.",
            "explanation": "Yes. Different cells divide at different rates."
          }
        }
      },
      "interaction:rtg-2026:m15:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A cell has finished G2. What happens next?",
        "help": "G2 prepares the cell to divide.",
        "feedback": {
          "correct": "Yes. After G2, the nucleus divides in mitosis.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A cell has finished G2. What happens next?",
        "options": {
          "option:rtg-2026:m15:aula-02:i4:a": {
            "label": "S phase",
            "explanation": "S phase comes before G2. Check the order of the cycle."
          },
          "option:rtg-2026:m15:aula-02:i4:b": {
            "label": "G1 phase",
            "explanation": "G1 is the first phase after division ends."
          },
          "option:rtg-2026:m15:aula-02:i4:c": {
            "label": "Mitosis",
            "explanation": "Yes. After G2, the nucleus divides in mitosis."
          },
          "option:rtg-2026:m15:aula-02:i4:d": {
            "label": "DNA replication",
            "explanation": "The cell already copied its DNA in S phase."
          }
        }
      },
      "interaction:rtg-2026:m15:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Surface cells need to be replaced at a wound. What must happen before one of those cells divides?",
        "help": "Each daughter cell needs a complete set of DNA.",
        "feedback": {
          "correct": "Yes. The cell must copy its DNA so each daughter cell gets a complete set.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Surface cells need to be replaced at a wound. What must happen before one of those cells divides?",
        "options": {
          "option:rtg-2026:m15:aula-02:i5:a": {
            "label": "Chromatids separate during anaphase",
            "explanation": "That happens during mitosis, after DNA replication."
          },
          "option:rtg-2026:m15:aula-02:i5:b": {
            "label": "The cell copies its DNA in S phase",
            "explanation": "Yes. The cell must copy its DNA so each daughter cell gets a complete set."
          },
          "option:rtg-2026:m15:aula-02:i5:c": {
            "label": "Interphase ends before the cell copies its DNA",
            "explanation": "Interphase includes S phase, when the cell copies its DNA."
          },
          "option:rtg-2026:m15:aula-02:i5:d": {
            "label": "Two cells form during cytokinesis",
            "explanation": "Cytokinesis comes at the end of cell division."
          }
        }
      },
      "step:rtg-2026:m15:aula-02:fecho": {
        "kind": "presentation",
        "title": "Copy, Then Divide",
        "body": "You can put the phases in order and identify S phase as the time when the cell copies its DNA, before mitosis.",
        "dialogue": {
          "lines": [
            {
              "text": "Copy first, divide second. That order holds throughout the cycle."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m15:aula-03": {
      "step:rtg-2026:m15:aula-03:abertura": {
        "kind": "presentation",
        "title": "The Four Types of Tissue",
        "body": "Classify examples as epithelial, connective, muscle, or nervous tissue.",
        "dialogue": {
          "setting": "Histology lab",
          "lines": [
            {
              "text": "This slide looks like a mix of everything. How can I tell skin, bone, and muscle apart?"
            },
            {
              "text": "Look at the job the cells do together. A tissue is a group of cells that work together to perform a function."
            },
            {
              "text": "There are four basic tissue types. Let's see what each one does and where we can find it."
            }
          ]
        }
      },
      "step:rtg-2026:m15:aula-03:conceito": {
        "kind": "presentation",
        "title": "The Four Basic Tissue Types",
        "body": "Epithelial tissue covers surfaces, lines cavities, and forms glands. Examples include the epidermis and the intestinal lining. Connective tissue joins, supports, and protects structures. Bone, tendon, and fat are examples. Muscle tissue contracts to produce movement. Its three types are skeletal, smooth, and cardiac. Nervous tissue transmits electrochemical impulses. It makes up much of the brain, spinal cord, and nerves. Look at the job the cells do: covering, connecting, contracting, or signaling.",
        "keyPoints": [
          "Epithelial tissue covers surfaces and lines cavities.",
          "Connective tissue joins and supports structures.",
          "Muscle tissue contracts. Nervous tissue transmits impulses."
        ]
      },
      "interaction:rtg-2026:m15:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: You learned that the cell copies its DNA in a particular phase. Which phase is it?",
        "help": "Think of the phase named for synthesis.",
        "feedback": {
          "correct": "Yes. The S stands for synthesis, when the cell copies DNA.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "You learned that the cell copies its DNA in a particular phase. Which phase is it?",
        "options": {
          "option:rtg-2026:m15:aula-03:i1:a": {
            "label": "S phase of interphase",
            "explanation": "Yes. The S stands for synthesis, when the cell copies DNA."
          },
          "option:rtg-2026:m15:aula-03:i1:b": {
            "label": "Anaphase of mitosis",
            "explanation": "Chromatids separate during anaphase. The copies are already made."
          },
          "option:rtg-2026:m15:aula-03:i1:c": {
            "label": "G1, the growth phase",
            "explanation": "G1 is when the cell grows and carries out its normal work."
          },
          "option:rtg-2026:m15:aula-03:i1:d": {
            "label": "Cytokinesis, at the end of division",
            "explanation": "Cytokinesis divides the cytoplasm."
          }
        }
      },
      "interaction:rtg-2026:m15:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each structure by its tissue type.",
        "help": "Think about the structure's job: covering, supporting, or contracting.",
        "feedback": {
          "correct": "You sorted the structures by what they do: cover and line, join and support, or contract.",
          "incorrect": "Ask what each structure does. Does it cover or line, join and support, or contract?"
        },
        "prompt": "Sort each structure by its tissue type.",
        "categories": {
          "group:rtg-2026:m15:aula-03:i2:a": "Epithelial",
          "group:rtg-2026:m15:aula-03:i2:b": "Connective",
          "group:rtg-2026:m15:aula-03:i2:c": "Muscle"
        },
        "items": {
          "item:rtg-2026:m15:aula-03:i2:5": "Contractile layer of the heart",
          "item:rtg-2026:m15:aula-03:i2:3": "Bone",
          "item:rtg-2026:m15:aula-03:i2:6": "Biceps in the upper arm",
          "item:rtg-2026:m15:aula-03:i2:2": "Lining of the small intestine",
          "item:rtg-2026:m15:aula-03:i2:4": "Tendon",
          "item:rtg-2026:m15:aula-03:i2:1": "Epidermis of the skin"
        }
      },
      "interaction:rtg-2026:m15:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each tissue type to its main function.",
        "help": "Start with the tissue that transmits impulses.",
        "feedback": {
          "correct": "You matched each tissue type to its function.",
          "incorrect": "Think back to the four jobs: covering, connecting, contracting, and transmitting signals."
        },
        "prompt": "Match each tissue type to its main function.",
        "pairs": {
          "pair:rtg-2026:m15:aula-03:i3:1": {
            "left": "Epithelial",
            "right": "Covers surfaces, lines cavities, and forms glands"
          },
          "pair:rtg-2026:m15:aula-03:i3:2": {
            "left": "Connective",
            "right": "Joins, supports, and protects other parts"
          },
          "pair:rtg-2026:m15:aula-03:i3:3": {
            "left": "Muscle",
            "right": "Contracts to produce movement"
          },
          "pair:rtg-2026:m15:aula-03:i3:4": {
            "left": "Nervous",
            "right": "Transmits impulses between parts of the body"
          }
        }
      },
      "interaction:rtg-2026:m15:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Which tissue type is found in the brain, spinal cord, and nerves?",
        "help": "Which tissue transmits electrochemical impulses?",
        "feedback": {
          "correct": "Yes. Nervous tissue carries impulses between parts of the body.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which tissue type is found in the brain, spinal cord, and nerves?",
        "options": {
          "option:rtg-2026:m15:aula-03:i4:a": {
            "label": "Epithelial tissue",
            "explanation": "Epithelial tissue covers and lines. Think of the tissue that conducts impulses."
          },
          "option:rtg-2026:m15:aula-03:i4:b": {
            "label": "Connective tissue",
            "explanation": "Connective tissue joins and supports structures."
          },
          "option:rtg-2026:m15:aula-03:i4:c": {
            "label": "Muscle tissue",
            "explanation": "Muscle tissue contracts. Think about what function is shared by the brain, spinal cord, and nerves."
          },
          "option:rtg-2026:m15:aula-03:i4:d": {
            "label": "Nervous tissue",
            "explanation": "Yes. Nervous tissue carries impulses between parts of the body."
          }
        }
      },
      "interaction:rtg-2026:m15:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Duda labeled tissues in an imaging atlas. Decide whether each label is accurate.",
        "help": "Look at what each example does.",
        "feedback": {
          "correct": "You matched the structures to the functions of their tissues. Nearby structures can contain different types of tissue.",
          "incorrect": "Ask what each structure does. Does it cover, connect, contract, or transmit signals? A tendon can be next to a muscle and still be a different tissue type."
        },
        "prompt": "Duda labeled tissues in an imaging atlas. Decide whether each label is accurate.",
        "statements": {
          "statement:rtg-2026:m15:aula-03:i5:1": {
            "text": "A tendon that attaches muscle to bone is muscle tissue.",
            "explanation": "A tendon attaches muscle to bone. It is connective tissue, which joins and supports structures."
          },
          "statement:rtg-2026:m15:aula-03:i5:2": {
            "text": "The intestinal lining is epithelial tissue.",
            "explanation": "Yes. Epithelial tissue lines cavities, including the inside of the intestine."
          },
          "statement:rtg-2026:m15:aula-03:i5:3": {
            "text": "The brain is made of epithelial tissue.",
            "explanation": "The brain contains nervous tissue. Epithelial tissue covers surfaces and lines cavities."
          },
          "statement:rtg-2026:m15:aula-03:i5:4": {
            "text": "The spinal cord contains nervous tissue.",
            "explanation": "Yes. Nervous tissue in the brain, spinal cord, and nerves transmits impulses."
          }
        }
      },
      "step:rtg-2026:m15:aula-03:fecho": {
        "kind": "presentation",
        "title": "Four Tissues, Four Functions",
        "body": "You can use a structure's function to identify its tissue type.",
        "dialogue": {
          "lines": [
            {
              "text": "When you look at an image, it helps to know what tissues make up the organs you see. This is where that starts."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m15:aula-04": {
      "step:rtg-2026:m15:aula-04:abertura": {
        "kind": "presentation",
        "title": "From Cells to Organ Systems",
        "body": "Place organs and organ systems at the right levels of body organization. Match each system to its function.",
        "dialogue": {
          "setting": "Anatomy classroom",
          "lines": [
            {
              "text": "Is the stomach an organ or a system? What about the whole digestive system?"
            },
            {
              "text": "They sit at different levels. The stomach is one part. The system includes the other parts that work with it."
            },
            {
              "text": "Let's start with one cell, work up to the whole body, and see what each system does."
            }
          ]
        }
      },
      "step:rtg-2026:m15:aula-04:conceito": {
        "kind": "presentation",
        "title": "Levels of Organization and Organ Systems",
        "body": "Cells make up tissues, tissues form organs, and organs work together in organ systems. All the systems together make up the organism. Each system has a job. The cardiovascular system delivers oxygen and nutrients to tissues. The respiratory system brings oxygen into the blood and removes carbon dioxide. The digestive system processes food. The urinary system regulates water and removes wastes from the blood. The skeletal system supports the body. The nervous system detects and processes information.",
        "keyPoints": [
          "The levels are cell, tissue, organ, organ system, and organism.",
          "Tissues form an organ. Organs work together in an organ system.",
          "Each organ system has a specific function."
        ]
      },
      "interaction:rtg-2026:m15:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Which tissue from the previous lesson joins, supports, and protects other structures?",
        "help": "Think about bone, tendon, and fat.",
        "feedback": {
          "correct": "Yes. Bone, tendon, and fat are types of connective tissue.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which tissue from the previous lesson joins, supports, and protects other structures?",
        "options": {
          "option:rtg-2026:m15:aula-04:i1:a": {
            "label": "Connective tissue",
            "explanation": "Yes. Bone, tendon, and fat are types of connective tissue."
          },
          "option:rtg-2026:m15:aula-04:i1:b": {
            "label": "Epithelial tissue",
            "explanation": "Epithelial tissue covers and lines surfaces."
          },
          "option:rtg-2026:m15:aula-04:i1:c": {
            "label": "Muscle tissue",
            "explanation": "Muscle tissue contracts. Think back to the function that joins and supports."
          },
          "option:rtg-2026:m15:aula-04:i1:d": {
            "label": "Nervous tissue",
            "explanation": "Nervous tissue transmits impulses."
          }
        }
      },
      "interaction:rtg-2026:m15:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the body's levels of organization in order, from smallest to largest.",
        "help": "Each level includes several parts from the level just below it.",
        "feedback": {
          "correct": "Yes. Each level brings together parts from the level below it.",
          "incorrect": "Cells form tissues. Tissues form organs. Organs work together in systems, and all the systems make up the organism."
        },
        "prompt": "Put the body's levels of organization in order, from smallest to largest.",
        "items": {
          "item:rtg-2026:m15:aula-04:i2:3": "Organ",
          "item:rtg-2026:m15:aula-04:i2:4": "Organ system",
          "item:rtg-2026:m15:aula-04:i2:1": "Cell",
          "item:rtg-2026:m15:aula-04:i2:2": "Tissue",
          "item:rtg-2026:m15:aula-04:i2:5": "Organism"
        }
      },
      "interaction:rtg-2026:m15:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each organ system to its function.",
        "help": "Start with the system that processes food.",
        "feedback": {
          "correct": "You matched each system to its function.",
          "incorrect": "Think about what each system does: transport, gas exchange, digestion, or filtering the blood."
        },
        "prompt": "Match each organ system to its function.",
        "pairs": {
          "pair:rtg-2026:m15:aula-04:i3:1": {
            "left": "Cardiovascular",
            "right": "Delivers oxygen and nutrients to tissues"
          },
          "pair:rtg-2026:m15:aula-04:i3:2": {
            "left": "Respiratory",
            "right": "Brings oxygen into the blood and removes carbon dioxide"
          },
          "pair:rtg-2026:m15:aula-04:i3:3": {
            "left": "Digestive",
            "right": "Processes food for the body to use"
          },
          "pair:rtg-2026:m15:aula-04:i3:4": {
            "left": "Urinary",
            "right": "Regulates water and removes wastes from the blood"
          }
        }
      },
      "interaction:rtg-2026:m15:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: Select all the true statements about the body's organization.",
        "help": "Look for what comes together to form each level.",
        "feedback": {
          "correct": "You selected the three true statements and left the two false ones unselected.",
          "incorrect": "Review the order: cell, tissue, organ, organ system. Each level combines parts from the one below it. An organ contains more than one type of tissue."
        },
        "prompt": "Select all the true statements about the body's organization.",
        "options": {
          "option:rtg-2026:m15:aula-04:i4:a": {
            "label": "An organ consists of only one type of tissue",
            "explanation": "An organ contains several types of tissue."
          },
          "option:rtg-2026:m15:aula-04:i4:b": {
            "label": "An organ has tissues that perform a shared function",
            "explanation": "Yes. The different tissues that make up an organ work together to do a job."
          },
          "option:rtg-2026:m15:aula-04:i4:c": {
            "label": "An organ system is made of organs that work together",
            "explanation": "Yes. The organs in a system cooperate to carry out a complex function."
          },
          "option:rtg-2026:m15:aula-04:i4:d": {
            "label": "An organ system is a smaller level than a cell",
            "explanation": "An organ system is a larger level, made up of organs."
          },
          "option:rtg-2026:m15:aula-04:i4:e": {
            "label": "A tissue is a group of similar cells",
            "explanation": "Yes. Many similar cells are organized together in a tissue."
          }
        }
      },
      "interaction:rtg-2026:m15:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: The lungs and airways work together to bring oxygen into the blood. What level of organization do they form?",
        "help": "Notice how several organs are working toward the same function.",
        "feedback": {
          "correct": "Yes. Several organs working together form an organ system, in this case the respiratory system.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "The lungs and airways work together to bring oxygen into the blood. What level of organization do they form?",
        "options": {
          "option:rtg-2026:m15:aula-04:i5:a": {
            "label": "An organ system",
            "explanation": "Yes. Several organs working together form an organ system, in this case the respiratory system."
          },
          "option:rtg-2026:m15:aula-04:i5:b": {
            "label": "A tissue",
            "explanation": "A tissue is a group of similar cells. It is a much smaller level."
          },
          "option:rtg-2026:m15:aula-04:i5:c": {
            "label": "A cell",
            "explanation": "The cell is the most basic level."
          },
          "option:rtg-2026:m15:aula-04:i5:d": {
            "label": "A single organ",
            "explanation": "This group contains several organs working together."
          }
        }
      },
      "step:rtg-2026:m15:aula-04:fecho": {
        "kind": "presentation",
        "title": "How the Body Is Organized",
        "body": "You can place a structure at the right level and match each organ system to its function.",
        "dialogue": {
          "lines": [
            {
              "text": "When you see an organ on an image, you can identify the system it belongs to."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m15:aula-05": {
      "step:rtg-2026:m15:aula-05:abertura": {
        "kind": "presentation",
        "title": "Why Tissues Respond Differently",
        "body": "Today you'll learn to explain why cells that divide often tend to be more sensitive to radiation.",
        "dialogue": {
          "setting": "Study room",
          "lines": [
            {
              "text": "If every tissue is made of cells, why doesn't radiation affect them all the same way?"
            },
            {
              "text": "Good question. What did you just learn about how tissues differ?"
            },
            {
              "text": "Remember the lesson on the cell cycle. Some cells divide more often than others."
            }
          ]
        }
      },
      "step:rtg-2026:m15:aula-05:conceito": {
        "kind": "presentation",
        "title": "Cell division and radiosensitivity",
        "body": "In 1906, Bergonie and Tribondeau linked a tissue's sensitivity to how often its cells divide. The more often the cells divide, the more sensitive the tissue tends to be. The rule has long been treated as a rough guide with many exceptions. High doses can damage bone marrow and the intestinal lining, both of which constantly replace cells. The main cause of these effects is the loss of the immature stem cells that replace them. Sensitivity also varies widely from person to person. The rule describes tissues in general and cannot predict an individual's response.",
        "keyPoints": [
          "Cells that divide more often tend to be more sensitive.",
          "Treat the rule as a rough guide with exceptions.",
          "The rule describes tissues and cannot predict an individual's response."
        ]
      },
      "interaction:rtg-2026:m15:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous lesson, you saw that a system includes several organs. What makes up an organ?",
        "help": "An organ is the level between a tissue and a system.",
        "feedback": {
          "correct": "Right. An organ is made of several tissues.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous lesson, you saw that a system includes several organs. What makes up an organ?",
        "options": {
          "option:rtg-2026:m15:aula-05:i1:a": {
            "label": "Several tissues working together",
            "explanation": "Right. An organ is made of several tissues."
          },
          "option:rtg-2026:m15:aula-05:i1:b": {
            "label": "Several cells of just one type",
            "explanation": "Similar cells form a tissue, one level below an organ."
          },
          "option:rtg-2026:m15:aula-05:i1:c": {
            "label": "Several systems of the body",
            "explanation": "Systems are made up of organs."
          },
          "option:rtg-2026:m15:aula-05:i1:d": {
            "label": "Only several organelles",
            "explanation": "Organelles are found inside a cell."
          }
        }
      },
      "interaction:rtg-2026:m15:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: According to the Bergonie and Tribondeau rule, which tissue tends to be more sensitive to radiation?",
        "help": "The rule links sensitivity to how often cells divide.",
        "feedback": {
          "correct": "Right. According to the rule, more frequent cell division tends to mean greater sensitivity.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "According to the Bergonie and Tribondeau rule, which tissue tends to be more sensitive to radiation?",
        "context": "Duda draws two hypothetical tissues on the board. Tissue A constantly replaces cells, like the intestinal lining. Tissue B has cells that rarely divide, like most neurons.",
        "options": {
          "option:rtg-2026:m15:aula-05:i2:a": {
            "label": "The one whose cells rarely divide",
            "explanation": "The rule points the other way. Cells that rarely divide tend to be less sensitive."
          },
          "option:rtg-2026:m15:aula-05:i2:b": {
            "label": "The one that constantly replaces cells",
            "explanation": "Right. According to the rule, more frequent cell division tends to mean greater sensitivity."
          },
          "option:rtg-2026:m15:aula-05:i2:c": {
            "label": "Both are equally sensitive",
            "explanation": "The rule links sensitivity to cell division, so the tissues tend to differ."
          },
          "option:rtg-2026:m15:aula-05:i2:d": {
            "label": "Neither is sensitive to radiation",
            "explanation": "The rule compares how sensitive tissues tend to be. Both tissues can be sensitive."
          }
        }
      },
      "interaction:rtg-2026:m15:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: Select every trait that points to greater sensitivity under the rule.",
        "help": "Look for frequent cell division and replacement.",
        "feedback": {
          "correct": "You identified all three traits: cell division, rapid replacement, and reliance on stem cells.",
          "incorrect": "Review the concept. Look for frequent division and rapid cell replacement."
        },
        "prompt": "Select every trait that points to greater sensitivity under the rule.",
        "options": {
          "option:rtg-2026:m15:aula-05:i3:a": {
            "label": "Rarely divides, like most neurons",
            "explanation": "Less frequent cell division tends to mean lower sensitivity."
          },
          "option:rtg-2026:m15:aula-05:i3:b": {
            "label": "Has many cells that divide",
            "explanation": "Right. The rule links sensitivity to cell division."
          },
          "option:rtg-2026:m15:aula-05:i3:c": {
            "label": "Replaces cells quickly, like the intestinal lining",
            "explanation": "Right. High doses can affect tissues that replace cells quickly."
          },
          "option:rtg-2026:m15:aula-05:i3:d": {
            "label": "Has few dividing cells and a low rate of replacement",
            "explanation": "Infrequent division and replacement point to lower sensitivity."
          },
          "option:rtg-2026:m15:aula-05:i3:e": {
            "label": "Relies on immature stem cells to replace cells",
            "explanation": "Right. Loss of immature stem cells is the main cause of these high-dose effects."
          }
        }
      },
      "interaction:rtg-2026:m15:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Decide whether each statement about tissue sensitivity is true or false.",
        "help": "The rule describes a trend without giving a number.",
        "feedback": {
          "correct": "You recognized that the rule describes a trend.",
          "incorrect": "Review the concept. The rule is a rough guide, and sensitivity varies from person to person."
        },
        "prompt": "Decide whether each statement about tissue sensitivity is true or false.",
        "statements": {
          "statement:rtg-2026:m15:aula-05:i4:1": {
            "text": "The Bergonie and Tribondeau rule links sensitivity to cell division.",
            "explanation": "True. The 1906 rule links sensitivity to cell proliferation."
          },
          "statement:rtg-2026:m15:aula-05:i4:2": {
            "text": "The rule measures the exact sensitivity of each tissue under all conditions.",
            "explanation": "False. The rule has long been treated as a rough guide with exceptions."
          },
          "statement:rtg-2026:m15:aula-05:i4:3": {
            "text": "High doses can affect stem cells in bone marrow.",
            "explanation": "True. Bone marrow stem cells are among the cells that die at high doses."
          },
          "statement:rtg-2026:m15:aula-05:i4:4": {
            "text": "Sensitivity is exactly the same in all people exposed to a given dose.",
            "explanation": "False. Sensitivity varies widely from person to person, and children are especially sensitive."
          }
        }
      },
      "interaction:rtg-2026:m15:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the basal layer of the skin, cells divide and replace cells at the surface. Under the rule, does this layer tend to be more or less sensitive than tissue whose cells rarely divide?",
        "help": "Think about how many cells in the basal layer divide.",
        "feedback": {
          "correct": "Right. Cells divide in the basal layer, and the rule links division to sensitivity.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the basal layer of the skin, cells divide and replace cells at the surface. Under the rule, does this layer tend to be more or less sensitive than tissue whose cells rarely divide?",
        "options": {
          "option:rtg-2026:m15:aula-05:i5:a": {
            "label": "More sensitive because its cells divide",
            "explanation": "Right. Cells divide in the basal layer, and the rule links division to sensitivity."
          },
          "option:rtg-2026:m15:aula-05:i5:b": {
            "label": "Less sensitive because skin is a surface",
            "explanation": "The important factor here is cell division. Being on the surface doesn't determine sensitivity."
          },
          "option:rtg-2026:m15:aula-05:i5:c": {
            "label": "Equally sensitive because all tissues respond alike",
            "explanation": "Tissues respond differently, and the rule describes that difference."
          },
          "option:rtg-2026:m15:aula-05:i5:d": {
            "label": "Unrelated to how often the cells divide",
            "explanation": "The rule directly links sensitivity to how often cells divide."
          }
        }
      },
      "step:rtg-2026:m15:aula-05:fecho": {
        "kind": "presentation",
        "title": "A trend with exceptions",
        "body": "You can explain why tissues with frequent cell division tend to be more sensitive without predicting how one person will respond.",
        "dialogue": {
          "lines": [
            {
              "text": "This sets you up to study biological effects: general concepts, not predictions for individual patients."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m15:aula-06": {
      "step:rtg-2026:m15:aula-06:abertura": {
        "kind": "presentation",
        "title": "From Biology to Radiation Protection",
        "body": "Today you'll connect tissue sensitivity to your role as a student. You can explain the general concept and ask the team for help.",
        "dialogue": {
          "setting": "Simulated waiting room",
          "lines": [
            {
              "text": "I brought my 6-year-old grandson for his exam. I've heard kids are more sensitive. Is that true?",
              "name": "Ms. Marta"
            },
            {
              "text": "I understand the general idea, but I'm unsure what I can say about his case."
            },
            {
              "text": "Good question. What can you explain, and what should you refer to the team?"
            }
          ]
        }
      },
      "step:rtg-2026:m15:aula-06:conceito": {
        "kind": "presentation",
        "title": "From concepts to practice",
        "body": "Radiation sensitivity varies among tissues and from person to person. Children and infants are especially sensitive. You can explain this general concept. The team responsible for the exam assesses individual risk, decides whether to proceed or postpone, and addresses questions about possible effects. Follow the facility's radiation protection protocol. If new information comes up, such as a possible pregnancy, or you are unsure about a case, stop, describe what you learned, and ask the team for help.",
        "keyPoints": [
          "Explain the general concept without making predictions.",
          "Follow the facility's radiation protection protocol.",
          "If new information comes up or you're unsure, stop and ask the team."
        ]
      },
      "interaction:rtg-2026:m15:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous lesson, what did the rule link tissue sensitivity to?",
        "help": "Remember the link to the cell cycle.",
        "feedback": {
          "correct": "Right. More frequent cell division tends to mean greater sensitivity.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous lesson, what did the rule link tissue sensitivity to?",
        "options": {
          "option:rtg-2026:m15:aula-06:i1:a": {
            "label": "How often its cells divide",
            "explanation": "Right. More frequent cell division tends to mean greater sensitivity."
          },
          "option:rtg-2026:m15:aula-06:i1:b": {
            "label": "How large its cells are",
            "explanation": "The rule doesn't take cell size into account."
          },
          "option:rtg-2026:m15:aula-06:i1:c": {
            "label": "Its color under a microscope",
            "explanation": "The rule doesn't take color into account. Review the concept."
          },
          "option:rtg-2026:m15:aula-06:i1:d": {
            "label": "Its depth in the body",
            "explanation": "The rule doesn't take depth into account."
          }
        }
      },
      "interaction:rtg-2026:m15:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each statement by what a student can explain and what goes to the team.",
        "help": "Does this concern a general concept or a specific patient?",
        "feedback": {
          "correct": "You can explain the general concept. The team handles individual cases.",
          "incorrect": "Ask what each statement is about. Is it a general concept, a prediction, or a decision about a specific patient?"
        },
        "prompt": "Sort each statement by what a student can explain and what goes to the team.",
        "categories": {
          "group:rtg-2026:m15:aula-06:i2:a": "I can explain",
          "group:rtg-2026:m15:aula-06:i2:b": "Ask the team"
        },
        "items": {
          "item:rtg-2026:m15:aula-06:i2:1": "Tissues differ in their sensitivity.",
          "item:rtg-2026:m15:aula-06:i2:5": "Whether this patient will experience an effect",
          "item:rtg-2026:m15:aula-06:i2:3": "This patient's individual risk",
          "item:rtg-2026:m15:aula-06:i2:2": "Children and infants are especially sensitive.",
          "item:rtg-2026:m15:aula-06:i2:4": "Whether to proceed with or postpone the exam"
        }
      },
      "interaction:rtg-2026:m15:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: How do you respond to Ms. Marta?",
        "help": "You can explain the general concept. The team answers questions about a specific patient.",
        "feedback": {
          "correct": "Right. You explain the general concept and leave the patient's case to the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How do you respond to Ms. Marta?",
        "context": "In the simulation, Ms. Marta brings her 6-year-old grandson Pedrinho for an exam and asks, \"Will the radiation hurt him?\"",
        "options": {
          "option:rtg-2026:m15:aula-06:i3:a": {
            "label": "Guarantee that the exam poses no risk to her grandson.",
            "explanation": "A student cannot guarantee that the exam poses no risk."
          },
          "option:rtg-2026:m15:aula-06:i3:b": {
            "label": "Tell her that he will have some kind of effect in a few years.",
            "explanation": "Predicting an effect for an individual patient is outside your role."
          },
          "option:rtg-2026:m15:aula-06:i3:c": {
            "label": "Explain the general concept and refer her to the team.",
            "explanation": "Right. You explain the general concept and leave the patient's case to the team."
          },
          "option:rtg-2026:m15:aula-06:i3:d": {
            "label": "Change the boy's exam on my own to protect him.",
            "explanation": "Changing the exam is the team's decision."
          }
        }
      },
      "interaction:rtg-2026:m15:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Decide whether each statement about a student's role is true or false.",
        "help": "Does this explain a general principle or make a promise about an individual?",
        "feedback": {
          "correct": "You distinguished between explaining a concept and predicting an individual's response.",
          "incorrect": "Review the concept. You can explain general principles. The team handles decisions and predictions about specific cases."
        },
        "prompt": "Decide whether each statement about a student's role is true or false.",
        "statements": {
          "statement:rtg-2026:m15:aula-06:i4:1": {
            "text": "A student should predict the effects of radiation on an individual patient.",
            "explanation": "False. Individual predictions are for the team to address."
          },
          "statement:rtg-2026:m15:aula-06:i4:2": {
            "text": "Explaining that sensitivity varies among people is part of your role.",
            "explanation": "True. Variation from person to person is a general concept you can explain."
          },
          "statement:rtg-2026:m15:aula-06:i4:3": {
            "text": "If you're unsure about a case, ask the team for help.",
            "explanation": "True. In the simulation, describe what you learned and ask the team for help."
          },
          "statement:rtg-2026:m15:aula-06:i4:4": {
            "text": "The best way to reassure a patient is to say that nothing will happen.",
            "explanation": "False. Nobody can promise that there will be no effect."
          }
        }
      },
      "interaction:rtg-2026:m15:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: How should you respond now?",
        "help": "New information about the patient changes the situation.",
        "feedback": {
          "correct": "Right. Tell the team about new information. They will follow the facility's protocol.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How should you respond now?",
        "context": "In a supervised simulation, just before the exposure, a simulated patient, Ms. Rita, says, \"I think I might be pregnant.\"",
        "options": {
          "option:rtg-2026:m15:aula-06:i5:a": {
            "label": "Stop, relay what she said, and ask the team for help.",
            "explanation": "Right. Tell the team about new information. They will follow the facility's protocol."
          },
          "option:rtg-2026:m15:aula-06:i5:b": {
            "label": "Continue the exam and document the information afterward.",
            "explanation": "Continuing keeps the team from getting the information in time."
          },
          "option:rtg-2026:m15:aula-06:i5:c": {
            "label": "Decide by myself whether the exam should go ahead.",
            "explanation": "Deciding whether to proceed is outside a student's role."
          },
          "option:rtg-2026:m15:aula-06:i5:d": {
            "label": "Reassure her that everything is fine and go ahead.",
            "explanation": "Reassuring the patient without consulting the team leaves the question unresolved."
          }
        }
      },
      "step:rtg-2026:m15:aula-06:fecho": {
        "kind": "presentation",
        "title": "Explain the concept and involve the team",
        "body": "You can explain radiation sensitivity in general terms and bring questions about individual patients to the team.",
        "dialogue": {
          "lines": [
            {
              "text": "That's how you apply what you've learned about biology to safe practice."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m15:aula-01:c1": {
      "prompt": "Which cell structure uses enzymes to digest damaged or foreign material?",
      "options": {
        "option:rtg-2026:m15:aula-01:c1:a": "The nucleus",
        "option:rtg-2026:m15:aula-01:c1:b": "Mitochondrion",
        "option:rtg-2026:m15:aula-01:c1:c": "The lysosome",
        "option:rtg-2026:m15:aula-01:c1:d": "The ribosome"
      },
      "feedback": {
        "correct": "Yes. It contains digestive enzymes.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m15:aula-01:c2": {
      "prompt": "Which cell structure makes proteins?",
      "options": {
        "option:rtg-2026:m15:aula-01:c2:a": "The ribosome",
        "option:rtg-2026:m15:aula-01:c2:b": "The plasma membrane",
        "option:rtg-2026:m15:aula-01:c2:c": "The lysosome",
        "option:rtg-2026:m15:aula-01:c2:d": "Mitochondrion"
      },
      "feedback": {
        "correct": "Yes. This is where the cell assembles proteins.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m15:aula-02:c1": {
      "prompt": "What is the result when a body cell divides by mitosis?",
      "options": {
        "option:rtg-2026:m15:aula-02:c1:a": "Four cells that differ from one another",
        "option:rtg-2026:m15:aula-02:c1:b": "Two cells genetically identical to the parent cell",
        "option:rtg-2026:m15:aula-02:c1:c": "One cell with twice as much DNA",
        "option:rtg-2026:m15:aula-02:c1:d": "Two cells with half their usual organelles"
      },
      "feedback": {
        "correct": "Yes. Mitosis produces two identical cells for growth, repair, and replacement.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m15:aula-02:c2": {
      "prompt": "Which of these cells rarely divides?",
      "options": {
        "option:rtg-2026:m15:aula-02:c2:a": "Cells in the intestinal lining",
        "option:rtg-2026:m15:aula-02:c2:b": "Cells in the basal layer of the skin",
        "option:rtg-2026:m15:aula-02:c2:c": "Cells in tissue undergoing repair",
        "option:rtg-2026:m15:aula-02:c2:d": "Most neurons"
      },
      "feedback": {
        "correct": "Yes. Most neurons rarely divide or never divide at all.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m15:aula-03:c1": {
      "prompt": "A tissue lines the inside of a hollow organ and forms glands. Which tissue is it?",
      "options": {
        "option:rtg-2026:m15:aula-03:c1:a": "Epithelial tissue",
        "option:rtg-2026:m15:aula-03:c1:b": "Connective tissue",
        "option:rtg-2026:m15:aula-03:c1:c": "Muscle tissue",
        "option:rtg-2026:m15:aula-03:c1:d": "Nervous tissue"
      },
      "feedback": {
        "correct": "Yes. Epithelial tissue covers, lines, and forms glands.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m15:aula-03:c2": {
      "prompt": "Which tissue type is the fat that cushions parts of the body?",
      "options": {
        "option:rtg-2026:m15:aula-03:c2:a": "Epithelial tissue",
        "option:rtg-2026:m15:aula-03:c2:b": "Nervous tissue",
        "option:rtg-2026:m15:aula-03:c2:c": "Connective tissue",
        "option:rtg-2026:m15:aula-03:c2:d": "Muscle tissue"
      },
      "feedback": {
        "correct": "Yes. Fat is connective tissue, as are bone and tendon.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m15:aula-04:c1": {
      "prompt": "Which level of organization comes immediately after tissue?",
      "options": {
        "option:rtg-2026:m15:aula-04:c1:a": "The cell",
        "option:rtg-2026:m15:aula-04:c1:b": "The organ system",
        "option:rtg-2026:m15:aula-04:c1:c": "The organism",
        "option:rtg-2026:m15:aula-04:c1:d": "The organ"
      },
      "feedback": {
        "correct": "Yes. An organ consists of several tissues.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m15:aula-04:c2": {
      "prompt": "Which system detects and processes sensory information and triggers responses in the body?",
      "options": {
        "option:rtg-2026:m15:aula-04:c2:a": "The digestive system",
        "option:rtg-2026:m15:aula-04:c2:b": "The nervous system",
        "option:rtg-2026:m15:aula-04:c2:c": "The urinary system",
        "option:rtg-2026:m15:aula-04:c2:d": "The skeletal system"
      },
      "feedback": {
        "correct": "Yes. That is a function of the nervous system.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m15:aula-05:c1": {
      "prompt": "Under the rule, which tissue tends to be more sensitive?",
      "options": {
        "option:rtg-2026:m15:aula-05:c1:a": "The one with cells that hardly ever divide",
        "option:rtg-2026:m15:aula-05:c1:b": "The one with many cells that divide",
        "option:rtg-2026:m15:aula-05:c1:c": "The one made up only of very large cells",
        "option:rtg-2026:m15:aula-05:c1:d": "The one located deeper inside the body"
      },
      "feedback": {
        "correct": "Right. More frequent cell division tends to mean greater sensitivity.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m15:aula-05:c2": {
      "prompt": "How should you interpret the Bergonie and Tribondeau rule?",
      "options": {
        "option:rtg-2026:m15:aula-05:c2:a": "As an exact measure of each tissue's sensitivity to radiation",
        "option:rtg-2026:m15:aula-05:c2:b": "As proof that every person responds the same way",
        "option:rtg-2026:m15:aula-05:c2:c": "As a prediction of what will happen to one person",
        "option:rtg-2026:m15:aula-05:c2:d": "As a rough guide with exceptions"
      },
      "feedback": {
        "correct": "Right. The literature treats it as a rough guide with many exceptions.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m15:aula-06:c1": {
      "prompt": "What should you do when you can't answer a question about a patient's specific case?",
      "options": {
        "option:rtg-2026:m15:aula-06:c1:a": "Estimate the patient's risk based on the tissues involved.",
        "option:rtg-2026:m15:aula-06:c1:b": "Explain the general concept and ask the team.",
        "option:rtg-2026:m15:aula-06:c1:c": "Say that there is no risk to the patient.",
        "option:rtg-2026:m15:aula-06:c1:d": "Change the exam on my own."
      },
      "feedback": {
        "correct": "Right. The team handles individual cases.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m15:aula-06:c2": {
      "prompt": "Which statement is a general concept a student can explain?",
      "options": {
        "option:rtg-2026:m15:aula-06:c2:a": "Sensitivity varies across tissues.",
        "option:rtg-2026:m15:aula-06:c2:b": "This patient will have intestinal effects.",
        "option:rtg-2026:m15:aula-06:c2:c": "The risk to this boy is low.",
        "option:rtg-2026:m15:aula-06:c2:d": "This exam needs to be canceled."
      },
      "feedback": {
        "correct": "Right. That's a general concept about tissues. It doesn't predict what will happen to anyone.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m15:aula-01": {
      "hook": "Finish the sentence: DNA is stored in the …",
      "guided": {
        "prompt": "Which part of the cell stores DNA?",
        "options": {
          "option:rtg-2026:m15:aula-01:rg:a": "Mitochondrion",
          "option:rtg-2026:m15:aula-01:rg:b": "The nucleus",
          "option:rtg-2026:m15:aula-01:rg:c": "The lysosome",
          "option:rtg-2026:m15:aula-01:rg:d": "The plasma membrane"
        },
        "feedback": {
          "correct": "Yes. The DNA is stored in the nucleus.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A cell needs a lot of energy for its work. Which organelle supplies ATP?",
        "options": {
          "option:rtg-2026:m15:aula-01:rt:a": "The ribosome",
          "option:rtg-2026:m15:aula-01:rt:b": "The nucleus",
          "option:rtg-2026:m15:aula-01:rt:c": "The lysosome",
          "option:rtg-2026:m15:aula-01:rt:d": "Mitochondrion"
        },
        "feedback": {
          "correct": "Yes. It uses energy from nutrients to make ATP.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m15:aula-02": {
      "hook": "Finish the sentence: the cell copies DNA in …",
      "guided": {
        "prompt": "During which phase does the cell copy its DNA?",
        "options": {
          "option:rtg-2026:m15:aula-02:rg:a": "Prophase",
          "option:rtg-2026:m15:aula-02:rg:b": "Anaphase",
          "option:rtg-2026:m15:aula-02:rg:c": "S phase",
          "option:rtg-2026:m15:aula-02:rg:d": "Cytokinesis"
        },
        "feedback": {
          "correct": "Yes. The S stands for synthesis, the phase when the cell copies DNA.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "What is a cell doing in G1?",
        "options": {
          "option:rtg-2026:m15:aula-02:rt:a": "Growing and doing its usual work",
          "option:rtg-2026:m15:aula-02:rt:b": "Dividing its nucleus in two",
          "option:rtg-2026:m15:aula-02:rt:c": "Copying all its DNA",
          "option:rtg-2026:m15:aula-02:rt:d": "Separating sister chromatids"
        },
        "feedback": {
          "correct": "Yes. G1 is a phase of growth and normal activity.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m15:aula-03": {
      "hook": "Finish the sentence: the tissue that contracts to produce movement is …",
      "guided": {
        "prompt": "Which tissue contracts to produce movement?",
        "options": {
          "option:rtg-2026:m15:aula-03:rg:a": "Epithelial tissue",
          "option:rtg-2026:m15:aula-03:rg:b": "Connective tissue",
          "option:rtg-2026:m15:aula-03:rg:c": "Nervous tissue",
          "option:rtg-2026:m15:aula-03:rg:d": "Muscle tissue"
        },
        "feedback": {
          "correct": "Yes. Muscle tissue responds to signals and contracts.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A tendon attaches muscle to bone and provides support. What type of tissue is it?",
        "options": {
          "option:rtg-2026:m15:aula-03:rt:a": "Muscle tissue",
          "option:rtg-2026:m15:aula-03:rt:b": "Connective tissue",
          "option:rtg-2026:m15:aula-03:rt:c": "Epithelial tissue",
          "option:rtg-2026:m15:aula-03:rt:d": "Nervous tissue"
        },
        "feedback": {
          "correct": "Yes. Tendon is an example of connective tissue.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m15:aula-04": {
      "hook": "Finish the sentence: a group of organs working together forms an …",
      "guided": {
        "prompt": "What is a group of organs working together to carry out a function called?",
        "options": {
          "option:rtg-2026:m15:aula-04:rg:a": "Tissue",
          "option:rtg-2026:m15:aula-04:rg:b": "Cell",
          "option:rtg-2026:m15:aula-04:rg:c": "Organ system",
          "option:rtg-2026:m15:aula-04:rg:d": "A cell organelle"
        },
        "feedback": {
          "correct": "Yes. An organ system brings together organs that work cooperatively.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Which system delivers oxygen and nutrients to tissues?",
        "options": {
          "option:rtg-2026:m15:aula-04:rt:a": "Cardiovascular system",
          "option:rtg-2026:m15:aula-04:rt:b": "The urinary system",
          "option:rtg-2026:m15:aula-04:rt:c": "The digestive system",
          "option:rtg-2026:m15:aula-04:rt:d": "The skeletal system"
        },
        "feedback": {
          "correct": "Yes. That is a function of the cardiovascular system.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m15:aula-05": {
      "hook": "Complete the sentence. Under the Bergonie and Tribondeau rule, sensitivity is linked to cell ...",
      "guided": {
        "prompt": "Under the Bergonie and Tribondeau rule, what is tissue sensitivity linked to?",
        "options": {
          "option:rtg-2026:m15:aula-05:rg:a": "The color of its cells",
          "option:rtg-2026:m15:aula-05:rg:b": "The name of the organ it's in",
          "option:rtg-2026:m15:aula-05:rg:c": "How much the person sleeps",
          "option:rtg-2026:m15:aula-05:rg:d": "How often its cells divide"
        },
        "feedback": {
          "correct": "Right. The rule links sensitivity to cell division.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "The intestinal lining constantly replaces its cells. What does the rule suggest?",
        "options": {
          "option:rtg-2026:m15:aula-05:rt:a": "It tends to be less sensitive than neurons.",
          "option:rtg-2026:m15:aula-05:rt:b": "Its cell replacement has nothing to do with radiation sensitivity.",
          "option:rtg-2026:m15:aula-05:rt:c": "It tends to be more sensitive.",
          "option:rtg-2026:m15:aula-05:rt:d": "Its sensitivity is exactly the same as bone tissue."
        },
        "feedback": {
          "correct": "Right. Rapid cell replacement points to greater sensitivity.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m15:aula-06": {
      "hook": "Complete the sentence. If someone asks about their specific case, I explain the general concept and ...",
      "guided": {
        "prompt": "Someone asks whether their exam will cause any effects. What do you do?",
        "options": {
          "option:rtg-2026:m15:aula-06:rg:a": "Predict what effect the exam will have on this patient.",
          "option:rtg-2026:m15:aula-06:rg:b": "Promise that there won't be any effects for this patient.",
          "option:rtg-2026:m15:aula-06:rg:c": "Explain the general concept and ask the team.",
          "option:rtg-2026:m15:aula-06:rg:d": "Change the exam on my own to protect the patient."
        },
        "feedback": {
          "correct": "Right. Refer the individual case to the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In the simulation, a patient says they had an x-ray yesterday and asks whether they can have today's exam. What do you do?",
        "options": {
          "option:rtg-2026:m15:aula-06:rt:a": "Say yes because it was only one exam.",
          "option:rtg-2026:m15:aula-06:rt:b": "Tell the patient they need to wait a few days.",
          "option:rtg-2026:m15:aula-06:rt:c": "Make a note and tell the team at the end of the shift.",
          "option:rtg-2026:m15:aula-06:rt:d": "Stop, relay what the patient said, and ask for help."
        },
        "feedback": {
          "correct": "Right. Tell the team about new information before proceeding.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
