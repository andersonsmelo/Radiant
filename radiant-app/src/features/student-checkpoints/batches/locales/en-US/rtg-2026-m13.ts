// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M13_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m13",
  "unitId": "unit:rtg-2026:m13",
  "contentVersion": "rtg-2026-m13-v1",
  "locale": "en-US",
  "materialSha256": "986c9e6dbcdd3d4871487599c7f63ef40534c25960fcc676ce833f6e4c3f59e1",
  "presentation": {
    "title": "Nuclear Medicine, Radiation Therapy, and IR",
    "description": "Overview of nuclear medicine, radiation therapy, and interventional radiology: radiation sources, workflow, team roles, protection, and when to ask for support.",
    "unitTitle": "Nuclear Medicine, Radiation Therapy, and IR",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Nuclear Medicine, Radiation Therapy, and IR."
    }
  },
  "activities": {
    "activity:rtg-2026:m13:aula-01": {
      "step:rtg-2026:m13:aula-01:abertura": {
        "kind": "presentation",
        "title": "How Nuclear Medicine Works",
        "body": "Today you'll identify where the nuclear medicine signal comes from and put the steps of a visit in order.",
        "dialogue": {
          "setting": "Nuclear medicine reception",
          "lines": [
            {
              "text": "The camera gets really close to the patient, and there's no x-ray tube. Where does the radiation for the image come from?"
            },
            {
              "text": "Good question. Notice the sequence here, too. First comes the injection, then a wait, then imaging."
            },
            {
              "text": "Keep Duda's question in mind. Where does the radiation come from, and what picks it up?"
            }
          ]
        }
      },
      "step:rtg-2026:m13:aula-01:conceito": {
        "kind": "presentation",
        "title": "The Signal Comes From Inside",
        "body": "In radiography and CT, the tube emits x-rays. The detector records what passes through the body. In nuclear medicine, the patient receives a radiopharmaceutical, usually by injection into a vein. A radiopharmaceutical is a molecule labeled with a radioactive atom. It collects in the area of interest, emitting gamma radiation from inside the body. The gamma camera only detects that energy and turns it into an image. It does not emit radiation. The workflow includes verifying identity, administration by a qualified professional, waiting for uptake, imaging, and discharge instructions. The material loses activity and leaves the body over time. Drinking fluids helps the body clear it.",
        "keyPoints": [
          "In radiography, the tube is the source. In nuclear medicine, the radiopharmaceutical in the patient is the source.",
          "The gamma camera detects radiation. It does not emit it.",
          "Allow time for uptake between administration and imaging."
        ]
      },
      "interaction:rtg-2026:m13:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the radiography workflow you studied earlier, where does the radiation that forms the image come from?",
        "help": "Think about what produces the beam before it reaches the patient.",
        "feedback": {
          "correct": "Right. The tube is the source, and the detector records what passes through the body. Keep that in mind for comparison.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the radiography workflow you studied earlier, where does the radiation that forms the image come from?",
        "options": {
          "option:rtg-2026:m13:aula-01:i1:a": {
            "label": "The detector, which emits and records the radiation",
            "explanation": "The detector records what reaches it. Think about which component produces the beam on the other side of the patient."
          },
          "option:rtg-2026:m13:aula-01:i1:b": {
            "label": "The x-ray tube outside the patient",
            "explanation": "Right. The tube is the source, and the detector records what passes through the body. Keep that in mind for comparison."
          },
          "option:rtg-2026:m13:aula-01:i1:c": {
            "label": "The patient's body, which gives off radiation by itself",
            "explanation": "In radiography, the body attenuates a beam from outside. Trace the beam back to its source."
          },
          "option:rtg-2026:m13:aula-01:i1:d": {
            "label": "The exam table, which the generator heats",
            "explanation": "The table supports the patient. Start with the component that produces the beam."
          }
        }
      },
      "interaction:rtg-2026:m13:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each part of a nuclear medicine exam to its role.",
        "help": "Match the source and detector first. Think about when the other two come into play.",
        "feedback": {
          "correct": "The radiopharmaceutical emits, and the camera detects. Waiting allows for uptake, and fluids help clear the material.",
          "incorrect": "Start with the source inside the body and the equipment that detects its radiation."
        },
        "prompt": "Match each part of a nuclear medicine exam to its role.",
        "pairs": {
          "pair:rtg-2026:m13:aula-01:i2:1": {
            "left": "Radiopharmaceutical",
            "right": "Emits gamma radiation from inside the body"
          },
          "pair:rtg-2026:m13:aula-01:i2:2": {
            "left": "Gamma camera",
            "right": "Detects radiation and uses it to form an image"
          },
          "pair:rtg-2026:m13:aula-01:i2:3": {
            "left": "Uptake time",
            "right": "Lets the radiopharmaceutical collect in the area of interest"
          },
          "pair:rtg-2026:m13:aula-01:i2:4": {
            "left": "Fluids after the exam",
            "right": "Help the body clear the material"
          }
        }
      },
      "interaction:rtg-2026:m13:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the steps of the nuclear medicine visit in the order taught in this lesson.",
        "help": "Ask yourself what needs to happen before each step.",
        "feedback": {
          "correct": "Verify identity, administer, wait, acquire, and give instructions. The material needs time to collect before imaging.",
          "incorrect": "Verify identity before administration, then allow time for uptake before imaging."
        },
        "prompt": "Put the steps of the nuclear medicine visit in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:m13:aula-01:i3:2": "A qualified professional administers the radiopharmaceutical",
          "item:rtg-2026:m13:aula-01:i3:5": "The patient receives discharge instructions",
          "item:rtg-2026:m13:aula-01:i3:3": "The patient waits for uptake",
          "item:rtg-2026:m13:aula-01:i3:1": "Verify the patient's identity",
          "item:rtg-2026:m13:aula-01:i3:4": "The gamma camera acquires the images"
        }
      },
      "interaction:rtg-2026:m13:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which explanation fits what you learned?",
        "help": "Think about where the radiation comes from and what the camera does.",
        "feedback": {
          "correct": "Right. The gamma camera uses energy from the radiopharmaceutical to make an image. Moving the camera closer adds no radiation.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which explanation fits what you learned?",
        "context": "Mr. Jorge is lying under the gamma camera 40 minutes after his injection. The detector moves close to his chest. He asks Caio, \"Will I get a lot of radiation from the machine being so close?\"",
        "options": {
          "option:rtg-2026:m13:aula-01:i4:a": {
            "label": "The camera sends out a weak beam like an x-ray tube",
            "explanation": "That describes an x-ray tube. Think about whether the camera here emits radiation or detects it."
          },
          "option:rtg-2026:m13:aula-01:i4:b": {
            "label": "The camera sends out gamma rays and records what comes back",
            "explanation": "The gamma camera is a detector. Trace the radiation it records back to its source."
          },
          "option:rtg-2026:m13:aula-01:i4:c": {
            "label": "The camera picks up radiation from the material you received",
            "explanation": "Right. The gamma camera uses energy from the radiopharmaceutical to make an image. Moving the camera closer adds no radiation."
          },
          "option:rtg-2026:m13:aula-01:i4:d": {
            "label": "There's no radiation in this exam, so don't worry",
            "explanation": "There is radiation from the material the patient received. Give an accurate explanation when reassuring the patient."
          }
        }
      },
      "interaction:rtg-2026:m13:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A coworker asks, \"The patient got an injection and was told to wait two hours. Is something wrong with the scanner?\" What explains the wait?",
        "help": "Think about what needs to happen inside the body before imaging.",
        "feedback": {
          "correct": "Right. The protocol sets the time between administration and imaging to allow for uptake. That time varies by exam.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A coworker asks, \"The patient got an injection and was told to wait two hours. Is something wrong with the scanner?\" What explains the wait?",
        "options": {
          "option:rtg-2026:m13:aula-01:i5:a": {
            "label": "It's part of the exam and gives the material time to collect",
            "explanation": "Right. The protocol sets the time between administration and imaging to allow for uptake. That time varies by exam."
          },
          "option:rtg-2026:m13:aula-01:i5:b": {
            "label": "The x-ray tube needs time to warm up before it can emit",
            "explanation": "There's no x-ray tube producing the signal here. Review where the signal comes from in nuclear medicine."
          },
          "option:rtg-2026:m13:aula-01:i5:c": {
            "label": "Radiation in the room needs time to clear before imaging",
            "explanation": "The wait is about what happens to the material inside the patient. Review what it does during that time."
          },
          "option:rtg-2026:m13:aula-01:i5:d": {
            "label": "The delay points to an equipment fault, so the exam needs rescheduling",
            "explanation": "A wait is a routine part of this exam. Review the sequence taught in the lesson."
          }
        }
      },
      "step:rtg-2026:m13:aula-01:fecho": {
        "kind": "presentation",
        "title": "The Source and the Detector",
        "body": "In nuclear medicine, the signal comes from inside the patient and the camera picks it up. You can now order the steps from verifying identity through giving discharge instructions.",
        "dialogue": {
          "lines": [
            {
              "text": "When you're new to an imaging room, start by asking where the radiation comes from."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m13:aula-02": {
      "step:rtg-2026:m13:aula-02:abertura": {
        "kind": "presentation",
        "title": "Radiation Safety and Monitoring in Nuclear Medicine",
        "body": "Today you'll distinguish exposure from contamination and know when to stop and call the radiation safety officer.",
        "dialogue": {
          "setting": "Nuclear medicine hallway at the end of a shift",
          "lines": [
            {
              "text": "Before I leave the controlled area, I survey my hands, lab coat, and workbench. I also do it whenever I suspect contamination and record the result."
            },
            {
              "text": "But you wore gloves the whole time. And nobody does this in the x-ray room. Why is it different here?"
            },
            {
              "text": "Start by separating two things. Radiation can reach you, and radioactive material can end up where it shouldn't."
            }
          ]
        }
      },
      "step:rtg-2026:m13:aula-02:conceito": {
        "kind": "presentation",
        "title": "Exposure and Contamination",
        "body": "Exposure occurs when radiation reaches the body, as during an x-ray. Contamination means radioactive material is where it shouldn't be, such as on skin, clothing, a surface, or inside the body. A stray drop of radiopharmaceutical is contamination. International guidance calls for disposable gloves, long-sleeved lab coats, and a separate waiting area for patients who received a radiopharmaceutical. Staff survey and record checks of people, clothing, and surfaces when leaving the controlled area or whenever contamination is suspected. Students stop, describe what they noticed, and call the radiation safety officer. Leave handling and cleanup to qualified staff.",
        "keyPoints": [
          "Exposure involves radiation reaching you. Contamination involves radioactive material where it shouldn't be.",
          "Survey when leaving the controlled area and any time you suspect contamination. Document each result.",
          "If you suspect contamination, keep your hands off, warn others, and call the radiation safety officer."
        ]
      },
      "interaction:rtg-2026:m13:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous lesson, where was the radiation source after the radiopharmaceutical had been administered?",
        "help": "Think about where the signal comes from in nuclear medicine compared with radiography.",
        "feedback": {
          "correct": "Right. Patients who have received a radiopharmaceutical often use a separate waiting area and restroom.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous lesson, where was the radiation source after the radiopharmaceutical had been administered?",
        "options": {
          "option:rtg-2026:m13:aula-02:i1:a": {
            "label": "In the gamma camera, which emits the signal",
            "explanation": "The camera detects the signal. Think about what emits after administration."
          },
          "option:rtg-2026:m13:aula-02:i1:b": {
            "label": "In the empty syringe, which no longer contains any activity",
            "explanation": "The material used for imaging is somewhere else after administration. Trace where it went."
          },
          "option:rtg-2026:m13:aula-02:i1:c": {
            "label": "In the monitor that displays the images",
            "explanation": "The monitor displays images. Think about where the signal originates in this modality."
          },
          "option:rtg-2026:m13:aula-02:i1:d": {
            "label": "In the patient, who now emits radiation",
            "explanation": "Right. Patients who have received a radiopharmaceutical often use a separate waiting area and restroom."
          }
        }
      },
      "interaction:rtg-2026:m13:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each radiation safety measure to what it does.",
        "help": "Ask what each measure does. Does it prevent contact, check, record, or separate?",
        "feedback": {
          "correct": "These measures provide a barrier, check for contamination, save readings, and keep people apart.",
          "incorrect": "One measure prevents contact, one checks, one preserves the information, and one keeps people apart."
        },
        "prompt": "Match each radiation safety measure to what it does.",
        "pairs": {
          "pair:rtg-2026:m13:aula-02:i2:1": {
            "left": "Gloves and a long-sleeved lab coat",
            "right": "Keep the material from touching skin or clothing"
          },
          "pair:rtg-2026:m13:aula-02:i2:2": {
            "left": "Contamination survey meter",
            "right": "Checks the body, clothes, and work surfaces"
          },
          "pair:rtg-2026:m13:aula-02:i2:3": {
            "left": "Survey log",
            "right": "Saves the readings so staff can look them up later"
          },
          "pair:rtg-2026:m13:aula-02:i2:4": {
            "left": "Dedicated waiting room",
            "right": "Keeps patients who received a radiopharmaceutical separate from the public"
          }
        }
      },
      "interaction:rtg-2026:m13:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: How does the lesson classify what happened to Duda?",
        "help": "Think about whether radioactive material could have reached her at any point.",
        "feedback": {
          "correct": "Right. Contamination requires transfer of radioactive material. She can take questions about exposure to the radiation safety officer.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How does the lesson classify what happened to Duda?",
        "context": "Duda spent about two minutes next to a patient who had received a radiopharmaceutical in the dedicated waiting room. She touched nothing. Later, she worries she was contaminated and asks if she should wash her clothes.",
        "options": {
          "option:rtg-2026:m13:aula-02:i3:a": {
            "label": "Exposure from radiation, with no transfer of material",
            "explanation": "Right. Contamination requires transfer of radioactive material. She can take questions about exposure to the radiation safety officer."
          },
          "option:rtg-2026:m13:aula-02:i3:b": {
            "label": "External contamination because radiation stuck to her clothes",
            "explanation": "External contamination requires radioactive material on the skin or clothes. Think about whether she came in contact with it."
          },
          "option:rtg-2026:m13:aula-02:i3:c": {
            "label": "Internal contamination from breathing in gamma radiation",
            "explanation": "Internal contamination requires material to enter the body, such as by swallowing or inhaling it. Standing nearby doesn't transfer material."
          },
          "option:rtg-2026:m13:aula-02:i3:d": {
            "label": "Neither, because a patient who gets an injection emits no radiation",
            "explanation": "The patient emits radiation after administration. Review what acts as the source here."
          }
        }
      },
      "interaction:rtg-2026:m13:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What's your next step?",
        "help": "You don't know what the liquid is. Who has the equipment and authority to check?",
        "feedback": {
          "correct": "Right. It could be contamination. Keep people from stepping in it and call the radiation safety officer, who will survey and decide what to do.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What's your next step?",
        "context": "In a simulation, you follow Caio through the department. Passing by the empty administration room, you see a drop of liquid on the floor near the workbench with the shielded syringes. A member of the cleaning staff is coming down the hallway with a cart.",
        "options": {
          "option:rtg-2026:m13:aula-02:i4:a": {
            "label": "Wipe it up with a paper towel so nobody slips",
            "explanation": "Wiping could spread the material and contaminate you. As a student, stop and ask for help."
          },
          "option:rtg-2026:m13:aula-02:i4:b": {
            "label": "Leave it, warn others, and call the radiation safety officer",
            "explanation": "Right. It could be contamination. Keep people from stepping in it and call the radiation safety officer, who will survey and decide what to do."
          },
          "option:rtg-2026:m13:aula-02:i4:c": {
            "label": "Step around it carefully and continue with the day's activities",
            "explanation": "Walking past leaves a risk for the next person. Think about who should hear about suspected contamination."
          },
          "option:rtg-2026:m13:aula-02:i4:d": {
            "label": "Ask the cleaner to wash the floor with plenty of water",
            "explanation": "Washing could spread the material and expose your coworker. Report it to the radiation safety officer first."
          }
        }
      },
      "interaction:rtg-2026:m13:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Staff line the floor and bed with plastic-backed absorbent material for an inpatient receiving radiopharmaceutical therapy. What principle explains that step?",
        "help": "Think about whether the barrier is for radiation or for material that lands on a surface.",
        "feedback": {
          "correct": "Right. The removable covering catches splashes before they reach the floor or bed. Staff still survey the room before the next patient.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Staff line the floor and bed with plastic-backed absorbent material for an inpatient receiving radiopharmaceutical therapy. What principle explains that step?",
        "options": {
          "option:rtg-2026:m13:aula-02:i5:a": {
            "label": "The plastic blocks gamma radiation coming from the patient",
            "explanation": "Thin plastic is not adequate shielding. Think about what the barrier keeps from settling on the surface."
          },
          "option:rtg-2026:m13:aula-02:i5:b": {
            "label": "The plastic reduces the activity of the radiopharmaceutical",
            "explanation": "Covering a surface doesn't change the activity of the material. What does the covering keep off the floor?"
          },
          "option:rtg-2026:m13:aula-02:i5:c": {
            "label": "The barrier keeps material from reaching the floor",
            "explanation": "Right. The removable covering catches splashes before they reach the floor or bed. Staff still survey the room before the next patient."
          },
          "option:rtg-2026:m13:aula-02:i5:d": {
            "label": "The plastic makes it unnecessary to survey the room",
            "explanation": "Staff still need to survey the room after discharge. The barrier makes any contamination easier to remove."
          }
        }
      },
      "step:rtg-2026:m13:aula-02:fecho": {
        "kind": "presentation",
        "title": "Radiation and Radioactive Material",
        "body": "You can distinguish exposure from contamination, explain barriers and documented surveys, and act when you suspect contamination. Leave the area undisturbed, warn others, and call the radiation safety officer.",
        "dialogue": {
          "lines": [
            {
              "text": "What you write down lets the next person trace where the material went."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m13:aula-03": {
      "step:rtg-2026:m13:aula-03:abertura": {
        "kind": "presentation",
        "title": "Radiation Therapy in Cancer Care",
        "body": "Today you'll connect the purpose of radiation therapy with each team member's role and the checks before every treatment session.",
        "dialogue": {
          "setting": "Radiation therapy waiting room",
          "lines": [
            {
              "text": "Today is my tenth treatment. I come in every weekday. Doesn't that machine take pictures?",
              "name": "Ms. Marta"
            },
            {
              "text": "I thought it was an imaging exam too. What does the radiation do here?"
            },
            {
              "text": "Keep that question in mind. Watch how many people check the same thing before the machine starts."
            }
          ]
        }
      },
      "step:rtg-2026:m13:aula-03:conceito": {
        "kind": "presentation",
        "title": "Radiation as Treatment",
        "body": "In radiation therapy, ionizing radiation treats the patient. It destroys tumor cells or stops them from multiplying to cure disease, control it, or relieve symptoms. External beam treatment comes from a machine outside the body, often on weekdays. In brachytherapy, the source is placed in or near the treatment area. The radiation oncologist prescribes treatment. Medical physicists calculate dose and check equipment quality. Radiation therapists position patients and operate the machine. Nurses explain care during treatment. Before each session, skin marks help the team check the planned position.",
        "keyPoints": [
          "Diagnostic imaging uses radiation to see inside the body. Radiation therapy uses it to treat disease.",
          "The team divides responsibility for prescribing, calculating dose, and positioning.",
          "The team verifies positioning before every treatment session."
        ]
      },
      "interaction:rtg-2026:m13:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the imaging exams you've studied so far, how does radiation protection guide the dose to the patient?",
        "help": "Think about what the radiation needs to accomplish in a diagnostic exam.",
        "feedback": {
          "correct": "Right. For diagnostic imaging, use the lowest exposure that provides the needed image. Compare that with today's purpose.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the imaging exams you've studied so far, how does radiation protection guide the dose to the patient?",
        "options": {
          "option:rtg-2026:m13:aula-03:i1:a": {
            "label": "Use the highest dose possible to get the sharpest image",
            "explanation": "More dose is not the goal. Review the principle of optimization from the earlier lesson."
          },
          "option:rtg-2026:m13:aula-03:i1:b": {
            "label": "Use the same fixed dose for every patient",
            "explanation": "Exposure depends on the exam and the patient. Think about what you learned about optimization."
          },
          "option:rtg-2026:m13:aula-03:i1:c": {
            "label": "Use the lowest dose that meets the image quality needs",
            "explanation": "Right. For diagnostic imaging, use the lowest exposure that provides the needed image. Compare that with today's purpose."
          },
          "option:rtg-2026:m13:aula-03:i1:d": {
            "label": "Use no dose because imaging delivers no radiation",
            "explanation": "X-ray exams deliver dose. Review why exposure needs to be optimized."
          }
        }
      },
      "interaction:rtg-2026:m13:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each radiation therapy team member to the role described in the lesson.",
        "help": "Start with the person who prescribes treatment. Then find who turns the prescription into a dose calculation.",
        "feedback": {
          "correct": "Prescribing, calculating, positioning, and guiding care are distinct roles that check and support one another.",
          "incorrect": "Think about who makes the treatment decision, who calculates the dose, and who positions the patient."
        },
        "prompt": "Match each radiation therapy team member to the role described in the lesson.",
        "pairs": {
          "pair:rtg-2026:m13:aula-03:i2:1": {
            "left": "Radiation oncologist",
            "right": "Determines the treatment and prescribes the dose"
          },
          "pair:rtg-2026:m13:aula-03:i2:2": {
            "left": "Medical physicist",
            "right": "Calculates dose and checks equipment quality"
          },
          "pair:rtg-2026:m13:aula-03:i2:3": {
            "left": "Radiation therapist",
            "right": "Positions the patient and operates the machine"
          },
          "pair:rtg-2026:m13:aula-03:i2:4": {
            "left": "Nursing team",
            "right": "Guides patient care during treatment"
          }
        }
      },
      "interaction:rtg-2026:m13:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Mr. Jorge's fictional chart says radiation therapy is intended to shrink a painful tumor, with no expectation of a cure. Which purpose of treatment does this illustrate?",
        "help": "The chart describes what the treatment aims to accomplish. Look for the goal that fits.",
        "feedback": {
          "correct": "Right. When a cure isn't possible, radiation therapy can still shrink a tumor and relieve pain and other symptoms.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Mr. Jorge's fictional chart says radiation therapy is intended to shrink a painful tumor, with no expectation of a cure. Which purpose of treatment does this illustrate?",
        "options": {
          "option:rtg-2026:m13:aula-03:i3:a": {
            "label": "Produce images to track the tumor closely during treatment",
            "explanation": "The treatment beam is used to affect the tumor cells. Think about what the team hopes to achieve."
          },
          "option:rtg-2026:m13:aula-03:i3:b": {
            "label": "Relieve symptoms and improve quality of life",
            "explanation": "Right. When a cure isn't possible, radiation therapy can still shrink a tumor and relieve pain and other symptoms."
          },
          "option:rtg-2026:m13:aula-03:i3:c": {
            "label": "Cure the disease, because all radiation therapy is intended to cure",
            "explanation": "Treatment can have different goals. Review the goals listed in this lesson."
          },
          "option:rtg-2026:m13:aula-03:i3:d": {
            "label": "Measure the radiation that the tumor itself gives off",
            "explanation": "The tumor isn't the source of radiation. Think about what radiation therapy does to tumor cells."
          }
        }
      },
      "interaction:rtg-2026:m13:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What should you do next?",
        "help": "Think about what the marks are for and who checks the setup before the beam turns on.",
        "feedback": {
          "correct": "Right. The marks guide positioning for every session. If they've faded, the treatment team checks the setup and decides how to proceed.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What should you do next?",
        "context": "In a simulation, you watch Ms. Marta being positioned for today's treatment. The skin marks on one side have nearly faded, and the radiation therapist was called to the control room. Ms. Marta says, \"Just line it up as best you can. It's only for today.\"",
        "options": {
          "option:rtg-2026:m13:aula-03:i4:a": {
            "label": "Redraw the marks with a pen to keep things moving",
            "explanation": "Redrawing a mark on your own could lock in the wrong position. The person responsible for positioning needs to check it."
          },
          "option:rtg-2026:m13:aula-03:i4:b": {
            "label": "Use the mark you can still see and finish the setup",
            "explanation": "An incomplete reference makes the setup uncertain. Review what needs to be checked before treatment."
          },
          "option:rtg-2026:m13:aula-03:i4:c": {
            "label": "Ask Ms. Marta to point out where the mark used to be",
            "explanation": "A patient's memory can't provide the reference used in the plan. Take the question to the radiation therapist."
          },
          "option:rtg-2026:m13:aula-03:i4:d": {
            "label": "Stop and tell the therapist before making any adjustments",
            "explanation": "Right. The marks guide positioning for every session. If they've faded, the treatment team checks the setup and decides how to proceed."
          }
        }
      },
      "interaction:rtg-2026:m13:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In brachytherapy, a medical physicist uses an image to calculate the dose after the applicator is placed. The physician checks before treatment begins. What principle does this illustrate?",
        "help": "Notice how many professionals are involved and what each one does with the dose.",
        "feedback": {
          "correct": "Right. In brachytherapy, too, more than one professional checks the dose before it is delivered.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In brachytherapy, a medical physicist uses an image to calculate the dose after the applicator is placed. The physician checks before treatment begins. What principle does this illustrate?",
        "options": {
          "option:rtg-2026:m13:aula-03:i5:a": {
            "label": "The people who calculate and prescribe check before delivery",
            "explanation": "Right. In brachytherapy, too, more than one professional checks the dose before it is delivered."
          },
          "option:rtg-2026:m13:aula-03:i5:b": {
            "label": "The treatment radiation is used to image the applicator",
            "explanation": "The image supports dose calculation. Review what the treatment radiation itself is meant to do."
          },
          "option:rtg-2026:m13:aula-03:i5:c": {
            "label": "The person who positions the patient decides the dose alone",
            "explanation": "Dose decisions involve separate roles. Review who prescribes and who calculates the dose."
          },
          "option:rtg-2026:m13:aula-03:i5:d": {
            "label": "The dose needs to be checked only at the first treatment",
            "explanation": "Check the setup before every session. Review the last point in the lesson concept."
          }
        }
      },
      "step:rtg-2026:m13:aula-03:fecho": {
        "kind": "presentation",
        "title": "A Beam With a Treatment Goal",
        "body": "You can now explain what radiation does in radiation therapy, identify each team member's role, and explain why the team checks positioning before every session.",
        "dialogue": {
          "lines": [
            {
              "text": "Radiation therapy takes a team. If something doesn't match, ask who needs to know right now."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m13:aula-04": {
      "step:rtg-2026:m13:aula-04:abertura": {
        "kind": "presentation",
        "title": "Simulation and Positioning in Radiation Therapy",
        "body": "Learn to distinguish the images that verify the patient's position from the beam that delivers treatment.",
        "dialogue": {
          "setting": "CT simulation room",
          "lines": [
            {
              "text": "A CT scan in radiation therapy? I thought they didn't do exams here."
            },
            {
              "text": "These images help everyone on the team know how to position Ms. Marta for each treatment. They aren't for a diagnostic report."
            },
            {
              "text": "So here's today's question. What can this image tell us, and what can't it tell us?"
            }
          ]
        }
      },
      "step:rtg-2026:m13:aula-04:conceito": {
        "kind": "presentation",
        "title": "Images Verify Position, Beams Deliver Treatment",
        "body": "Before the first treatment, the team runs a simulation. They set the treatment position, prepare immobilization devices such as a mask, mark the skin, and take a CT scan in that position. The images guide treatment planning. Each day, the team uses the same marks and devices, along with alignment lasers, to position the patient. They compare new images with the reference before delivering the dose. If the position differs, they adjust it and check again. Then the operator leaves the room and turns on the treatment beam. The setup image verifies position. It isn't used for diagnosis or treatment.",
        "keyPoints": [
          "Simulation establishes and records the treatment position.",
          "A setup image shows how today's position compares with the reference.",
          "Treatment starts once the position has been verified."
        ]
      },
      "interaction:rtg-2026:m13:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous lesson, what did the radiation therapy team repeat before each treatment?",
        "help": "Think about what has to stay the same from one treatment to the next.",
        "feedback": {
          "correct": "That's right. Today you'll see how the team verifies position, from simulation through the image taken on treatment day.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous lesson, what did the radiation therapy team repeat before each treatment?",
        "options": {
          "option:rtg-2026:m13:aula-04:i1:a": {
            "label": "Verify the planned treatment position",
            "explanation": "That's right. Today you'll see how the team verifies position, from simulation through the image taken on treatment day."
          },
          "option:rtg-2026:m13:aula-04:i1:b": {
            "label": "Prescribe a new dose every treatment day",
            "explanation": "The radiation oncologist sets the prescription at the start. Think about what the team repeats each day."
          },
          "option:rtg-2026:m13:aula-04:i1:c": {
            "label": "Recalculate the entire treatment plan",
            "explanation": "Medical physics calculates the dose during planning. Review what happens at every treatment."
          },
          "option:rtg-2026:m13:aula-04:i1:d": {
            "label": "Choose a different machine for each treatment",
            "explanation": "The machine is part of the plan. Revisit the last point from the previous lesson."
          }
        }
      },
      "interaction:rtg-2026:m13:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the patient's external beam radiation therapy steps in the order taught in this lesson.",
        "help": "Start by finding the step that establishes the reference and the step that depends on all the others.",
        "feedback": {
          "correct": "That's the sequence: simulate, plan, reposition, verify, then treat.",
          "incorrect": "Review the order. Simulation gives the team its reference, and the beam comes after the treatment-day image comparison."
        },
        "prompt": "Put the patient's external beam radiation therapy steps in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:m13:aula-04:i2:4": "Setup image compared with the reference",
          "item:rtg-2026:m13:aula-04:i2:1": "Simulation to set position, devices, and marks",
          "item:rtg-2026:m13:aula-04:i2:2": "Planning CT scan in the treatment position",
          "item:rtg-2026:m13:aula-04:i2:3": "Repositioning with marks and lasers on treatment day",
          "item:rtg-2026:m13:aula-04:i2:5": "Delivery of the treatment beam"
        }
      },
      "interaction:rtg-2026:m13:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each tool used in external beam radiation therapy to its role.",
        "help": "Find what holds the patient still, what guides alignment, and what each image does.",
        "feedback": {
          "correct": "Holding, aligning, establishing a reference, and verifying. Each tool plays a different part in positioning.",
          "incorrect": "Review the concept. Two tools help with positioning, and the two types of images serve different purposes."
        },
        "prompt": "Match each tool used in external beam radiation therapy to its role.",
        "pairs": {
          "pair:rtg-2026:m13:aula-04:i3:1": {
            "left": "Mask or mold",
            "right": "Limits movement during treatment"
          },
          "pair:rtg-2026:m13:aula-04:i3:2": {
            "left": "Skin marks",
            "right": "Guide alignment each day"
          },
          "pair:rtg-2026:m13:aula-04:i3:3": {
            "left": "Simulation images",
            "right": "Provide a reference for treatment planning"
          },
          "pair:rtg-2026:m13:aula-04:i3:4": {
            "left": "Image taken on treatment day",
            "right": "Shows whether the position matches the reference"
          }
        }
      },
      "interaction:rtg-2026:m13:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which answer describes what's happening right now?",
        "help": "Pay attention to what the team does with the image on the screen.",
        "feedback": {
          "correct": "That's right. The team compares today's image with the reference and uses the treatment beam after that check.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which answer describes what's happening right now?",
        "context": "Mr. Jorge is lying on the treatment table with the immobilization devices in place. The machine takes an image, and the team overlays it on the simulation image. He asks, \"Am I getting the treatment now, or is this another test to see how the tumor is doing?\"",
        "options": {
          "option:rtg-2026:m13:aula-04:i4:a": {
            "label": "You're receiving today's dose from this image",
            "explanation": "The treatment beam delivers the day's dose at a later step. Review the order of the steps."
          },
          "option:rtg-2026:m13:aula-04:i4:b": {
            "label": "We're checking your position before treatment",
            "explanation": "That's right. The team compares today's image with the reference and uses the treatment beam after that check."
          },
          "option:rtg-2026:m13:aula-04:i4:c": {
            "label": "We're checking whether the tumor is shrinking",
            "explanation": "This image isn't used to diagnose or assess treatment response. Review the question it answers."
          },
          "option:rtg-2026:m13:aula-04:i4:d": {
            "label": "We're testing the equipment, so you don't need to do anything",
            "explanation": "The image shows his position that day. Think about what the team learns by comparing the images."
          }
        }
      },
      "interaction:rtg-2026:m13:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Based on the lesson, what does the team do before delivering the dose?",
        "help": "What would address the difference the team saw on today's image?",
        "feedback": {
          "correct": "That's right. If the patient is out of position, the team adjusts the position and takes another image before giving the dose.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Based on the lesson, what does the team do before delivering the dose?",
        "context": "At another fictional clinic, the day's image shows the patient is out of position compared with the reference. The team is running behind, and someone in the control room says, \"Treat her anyway. She's barely off.\"",
        "options": {
          "option:rtg-2026:m13:aula-04:i5:a": {
            "label": "Deliver the dose and document the shift at the end of the day",
            "explanation": "Documenting the shift later doesn't correct the position. Review what the team does before treatment if the images differ."
          },
          "option:rtg-2026:m13:aula-04:i5:b": {
            "label": "Repeat the entire treatment planning process",
            "explanation": "The team can correct a shift on treatment day by repositioning. Changing the plan is a separate decision for medical staff and medical physics."
          },
          "option:rtg-2026:m13:aula-04:i5:c": {
            "label": "Use a longer beam time to compensate for the shift",
            "explanation": "A longer beam time changes the dose. Think about what today's image was meant to check."
          },
          "option:rtg-2026:m13:aula-04:i5:d": {
            "label": "Adjust the position and verify it with a new image",
            "explanation": "That's right. If the patient is out of position, the team adjusts the position and takes another image before giving the dose."
          }
        }
      },
      "step:rtg-2026:m13:aula-04:fecho": {
        "kind": "presentation",
        "title": "Check First, Then Treat",
        "body": "You can now tell the three steps apart. Simulation establishes a reference, the setup image verifies the day's position, and treatment starts after that check.",
        "dialogue": {
          "lines": [
            {
              "text": "The position check comes first, even on a busy day. If the images don't match, stop and check the position."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m13:aula-05": {
      "step:rtg-2026:m13:aula-05:abertura": {
        "kind": "presentation",
        "title": "Inside the Interventional Radiology Suite",
        "body": "Recognize the equipment in an interventional suite, the shielding the team uses, and when to speak up.",
        "dialogue": {
          "setting": "Interventional radiology suite before the procedure",
          "lines": [
            {
              "text": "A lot of the team stays by the patient while the beam is on. We can't wait outside the room."
            },
            {
              "text": "That explains the apron. But the beam is aimed at the patient, away from us."
            },
            {
              "text": "Right. So where does the radiation that reaches the team come from? Think back to scatter."
            }
          ]
        }
      },
      "step:rtg-2026:m13:aula-05:conceito": {
        "kind": "presentation",
        "title": "Live Imaging With the Team in the Room",
        "body": "In interventional radiology, a physician guides a catheter through blood vessels using fluoroscopy, which produces live x-ray images. The suite has a table, x-ray tube, detector, monitors, catheters, and contrast media to show the vessels. The physician performs the invasive procedure. The diagnostic imaging professional directs the beam and records images. Staff stay in the room and receive radiation scattered by the patient, especially on the tube side. Staff combine protective measures per facility protocol: lead apron, thyroid shield, lead glasses, ceiling-suspended shield, and distance. In this controlled area, access is limited to essential personnel, who wear dosimeters.",
        "keyPoints": [
          "The patient is the main source of scatter radiation for staff.",
          "Use an apron, thyroid shield, lead glasses, a suspended shield, and distance together.",
          "Only essential personnel enter a controlled area."
        ]
      },
      "interaction:rtg-2026:m13:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: You learned that some of the beam changes direction as it interacts with the body. Where does that scatter radiation go?",
        "help": "Think about why the team needs protection even outside the primary beam.",
        "feedback": {
          "correct": "That's right. Radiation scatters from the patient in all directions. In this suite, the team is right beside the patient.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "You learned that some of the beam changes direction as it interacts with the body. Where does that scatter radiation go?",
        "options": {
          "option:rtg-2026:m13:aula-05:i1:a": {
            "label": "Only forward, toward the detector",
            "explanation": "Scatter can travel outside the beam's path. Review scatter in the lesson on attenuation and scatter."
          },
          "option:rtg-2026:m13:aula-05:i1:b": {
            "label": "Only backward, into the x-ray tube",
            "explanation": "Scatter can travel in other directions as well. Review how it spreads."
          },
          "option:rtg-2026:m13:aula-05:i1:c": {
            "label": "Nowhere, because all of it is absorbed",
            "explanation": "Some of the beam is absorbed, and some scatters into the room. Review the lesson on scatter."
          },
          "option:rtg-2026:m13:aula-05:i1:d": {
            "label": "In all directions, including toward staff",
            "explanation": "That's right. Radiation scatters from the patient in all directions. In this suite, the team is right beside the patient."
          }
        }
      },
      "interaction:rtg-2026:m13:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each item in the interventional radiology suite to its role.",
        "help": "Follow the beam from where it starts to what appears on the screen.",
        "feedback": {
          "correct": "Emission, detection, display, and enhancement make up the fluoroscopy imaging chain in the room.",
          "incorrect": "Review the imaging chain. One item emits, one receives, one displays, and one makes vessels easier to see."
        },
        "prompt": "Match each item in the interventional radiology suite to its role.",
        "pairs": {
          "pair:rtg-2026:m13:aula-05:i2:1": {
            "left": "X-ray tube",
            "right": "Emits the beam that passes through the patient"
          },
          "pair:rtg-2026:m13:aula-05:i2:2": {
            "left": "Detector",
            "right": "Receives the beam and produces live images"
          },
          "pair:rtg-2026:m13:aula-05:i2:3": {
            "left": "Monitor",
            "right": "Displays images to guide the procedure"
          },
          "pair:rtg-2026:m13:aula-05:i2:4": {
            "left": "Contrast media",
            "right": "Make blood vessels visible on the image"
          }
        }
      },
      "interaction:rtg-2026:m13:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: The tube is on one side of the patient and the detector is on the other. On which side does the lesson say staff receive more scatter?",
        "help": "Think about which side of the patient the beam reaches first.",
        "feedback": {
          "correct": "That's right. Scatter is stronger near the tube, so staff on that side are exposed to more than those on the opposite side.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "The tube is on one side of the patient and the detector is on the other. On which side does the lesson say staff receive more scatter?",
        "options": {
          "option:rtg-2026:m13:aula-05:i3:a": {
            "label": "On the image detector side",
            "explanation": "There is less scatter on the detector side. Review what the concept says about the tube side."
          },
          "option:rtg-2026:m13:aula-05:i3:b": {
            "label": "The same on both sides of the table",
            "explanation": "Scatter is unevenly distributed. Review what the concept says about the strength of scatter."
          },
          "option:rtg-2026:m13:aula-05:i3:c": {
            "label": "On the x-ray tube side",
            "explanation": "That's right. Scatter is stronger near the tube, so staff on that side are exposed to more than those on the opposite side."
          },
          "option:rtg-2026:m13:aula-05:i3:d": {
            "label": "Behind the monitors in the room",
            "explanation": "Monitor location doesn't determine where scatter is strongest. Review the position of the tube."
          }
        }
      },
      "interaction:rtg-2026:m13:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do at this point?",
        "help": "What does the person controlling the beam need to know right now?",
        "feedback": {
          "correct": "That's right. The team can pause the exposure and give the coworker directions. Report this right away because the room is a controlled area.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do at this point?",
        "context": "In a simulation, you wear an apron and thyroid shield while watching a procedure from the spot Prof. Lia assigned. While fluoroscopy is running, a coworker from another department walks in without an apron to deliver supplies and stops beside the table.",
        "options": {
          "option:rtg-2026:m13:aula-05:i4:a": {
            "label": "Alert the team immediately that the coworker entered",
            "explanation": "That's right. The team can pause the exposure and give the coworker directions. Report this right away because the room is a controlled area."
          },
          "option:rtg-2026:m13:aula-05:i4:b": {
            "label": "Give the coworker your apron and stay without protection",
            "explanation": "Taking off your protection creates a second problem. Think about who can pause the exposure and give directions."
          },
          "option:rtg-2026:m13:aula-05:i4:c": {
            "label": "Wait for the procedure to end before bringing it up",
            "explanation": "The coworker would keep receiving scatter in the meantime. Review when you should report a safety issue."
          },
          "option:rtg-2026:m13:aula-05:i4:d": {
            "label": "Leave the room quietly to avoid interrupting the team",
            "explanation": "Leaving the room doesn't protect the coworker, and the team still doesn't know. Review what to do when you notice a risk."
          }
        }
      },
      "interaction:rtg-2026:m13:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which principle from the lesson also applies here?",
        "help": "The room changed. Consider whether the source of staff exposure changed too.",
        "feedback": {
          "correct": "That's right. Staff near the patient receive scatter during fluoroscopy. The same protections apply according to facility protocol.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which principle from the lesson also applies here?",
        "context": "A mobile C-arm is brought into the operating room for orthopedic surgery. Some of the surgical staff have never worked with one and ask whether the interventional suite's rules apply here too.",
        "options": {
          "option:rtg-2026:m13:aula-05:i5:a": {
            "label": "Mobile fluoroscopy doesn't produce scatter in the room",
            "explanation": "The patient is the source of scatter with either type of machine. Review where staff exposure comes from."
          },
          "option:rtg-2026:m13:aula-05:i5:b": {
            "label": "The patient scatters radiation, so use shielding and distance",
            "explanation": "That's right. Staff near the patient receive scatter during fluoroscopy. The same protections apply according to facility protocol."
          },
          "option:rtg-2026:m13:aula-05:i5:c": {
            "label": "A lead apron is optional outside the interventional suite",
            "explanation": "The need for protection follows the exposure wherever it occurs. Review the protective measures in the lesson."
          },
          "option:rtg-2026:m13:aula-05:i5:d": {
            "label": "Only the person operating the machine is exposed to scatter",
            "explanation": "Scatter reaches everyone nearby. Review the directions in which it travels."
          }
        }
      },
      "step:rtg-2026:m13:aula-05:fecho": {
        "kind": "presentation",
        "title": "Staying Protected in the Room",
        "body": "You can now name the equipment in an interventional suite, explain why staff receive scatter, and list the protective measures they combine. You also know to speak up immediately if someone enters who shouldn't.",
        "dialogue": {
          "lines": [
            {
              "text": "Before I go in, I ask myself three questions. Do I need to be here? Am I protected? Do I know where to stand? If I can't say yes to all three, I stay out."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m13:aula-06": {
      "step:rtg-2026:m13:aula-06:abertura": {
        "kind": "presentation",
        "title": "Choosing the Safe Next Step",
        "body": "Compare the three modalities by where radiation comes from, what to check, and who to call.",
        "dialogue": {
          "setting": "Study room at the end of the rotation",
          "lines": [
            {
              "text": "Three departments in one week. If I dropped you in a hallway with no signs, how would you know which one you were in?"
            },
            {
              "text": "I'd start by asking where the radiation comes from in that room. That's as far as I'd get."
            },
            {
              "text": "Good start. Add two more questions. What do they check there, and who do you call?"
            }
          ]
        }
      },
      "step:rtg-2026:m13:aula-06:conceito": {
        "kind": "presentation",
        "title": "Three Questions for Any Department",
        "body": "Where's the source? In nuclear medicine, it's the patient after receiving a radiopharmaceutical. In external beam radiation therapy, it's the treatment machine. In interventional radiology, it's the tube, with scatter in the room. What do we check? In nuclear medicine, patient ID, records, and contamination. In radiation therapy, position against a reference. In interventional radiology, shielding and access. Who do I call? The department lead and the radiation safety officer. Imaging professionals' duties vary by country and facility, and the facility defines each role. As a supervised student, you don't administer radiopharmaceuticals, plan or deliver a dose, or perform invasive procedures.",
        "keyPoints": [
          "Is the source in the patient, the treatment machine, or the tube?",
          "What do we check first: records, position, or shielding?",
          "If unsure, stop, describe what happened, and call the person in charge."
        ]
      },
      "interaction:rtg-2026:m13:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the lesson on radiation safety in nuclear medicine, what distinguished contamination from exposure?",
        "help": "One involves energy. The other involves material that can be carried from place to place.",
        "feedback": {
          "correct": "That's right. Exposure means receiving radiation. Contamination means radioactive material is on skin, clothing, or surfaces, or inside the body.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the lesson on radiation safety in nuclear medicine, what distinguished contamination from exposure?",
        "options": {
          "option:rtg-2026:m13:aula-06:i1:a": {
            "label": "Contamination always means a higher dose",
            "explanation": "Dose alone doesn't tell you whether there's contamination. Review what must be present for contamination to occur."
          },
          "option:rtg-2026:m13:aula-06:i1:b": {
            "label": "Contamination means material is out of place",
            "explanation": "That's right. Exposure means receiving radiation. Contamination means radioactive material is on skin, clothing, or surfaces, or inside the body."
          },
          "option:rtg-2026:m13:aula-06:i1:c": {
            "label": "Exposure makes the person emit radiation",
            "explanation": "Exposure alone doesn't make someone emit radiation. Review the definitions of the two situations."
          },
          "option:rtg-2026:m13:aula-06:i1:d": {
            "label": "Exposure means the material has entered the body",
            "explanation": "Radioactive material inside the body is internal contamination. Remember which situation involves material."
          }
        }
      },
      "interaction:rtg-2026:m13:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each modality to the location of the radiation source.",
        "help": "Start with the modality where the patient receives a substance before imaging.",
        "feedback": {
          "correct": "You've found the source in all four cases: in the patient, in the treatment machine, near the treatment area, and in the tube.",
          "incorrect": "Review the lessons. Where is the source in the patient? Where does the team stay in the room with the x-ray tube?"
        },
        "prompt": "Match each modality to the location of the radiation source.",
        "pairs": {
          "pair:rtg-2026:m13:aula-06:i2:1": {
            "left": "Nuclear medicine",
            "right": "In the patient, after the radiopharmaceutical is administered"
          },
          "pair:rtg-2026:m13:aula-06:i2:2": {
            "left": "External beam radiation therapy",
            "right": "In the treatment machine, away from the patient"
          },
          "pair:rtg-2026:m13:aula-06:i2:3": {
            "left": "Brachytherapy",
            "right": "In contact with the area being treated"
          },
          "pair:rtg-2026:m13:aula-06:i2:4": {
            "left": "Interventional radiology",
            "right": "In the tube, with the team in the room"
          }
        }
      },
      "interaction:rtg-2026:m13:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which department uses this checklist?",
        "help": "Find two phrases on the checklist that are specific to one modality.",
        "feedback": {
          "correct": "That's right. The team compares today's image with the simulation reference before delivering the treatment.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which department uses this checklist?",
        "context": "Three checklists from the simulation get mixed up on Prof. Lia's desk. One reads, \"Before turning on the beam, compare today's image with the reference and reposition the patient if it differs.\"",
        "options": {
          "option:rtg-2026:m13:aula-06:i3:a": {
            "label": "Nuclear medicine",
            "explanation": "Key checks in nuclear medicine cover identification, records, and contamination. Think about who uses a reference to check position."
          },
          "option:rtg-2026:m13:aula-06:i3:b": {
            "label": "Interventional radiology department",
            "explanation": "In the interventional suite, live images guide the procedure. Review which team uses a simulation image as a positioning reference."
          },
          "option:rtg-2026:m13:aula-06:i3:c": {
            "label": "Bedside radiography",
            "explanation": "Radiography doesn't use a treatment beam. Remember which modality uses a beam to deliver a therapeutic dose."
          },
          "option:rtg-2026:m13:aula-06:i3:d": {
            "label": "External beam radiation therapy",
            "explanation": "That's right. The team compares today's image with the simulation reference before delivering the treatment."
          }
        }
      },
      "interaction:rtg-2026:m13:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do at this point?",
        "help": "Consider what the person carrying out the task must do and what you're allowed to do in the simulation.",
        "feedback": {
          "correct": "That's right. Handling and administering radiopharmaceuticals is outside a student's role. The person who gives it must check identity, product, and activity first. Saying no and calling for help protects the patient.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do at this point?",
        "context": "On your nuclear medicine rotation, a busy imaging professional holds out a shielded syringe and says, \"Give this to Mr. Jorge for me. We've already identified him. I'll check later.\" Mr. Jorge is sitting beside you with his IV line in place.",
        "options": {
          "option:rtg-2026:m13:aula-06:i4:a": {
            "label": "Give the injection slowly, since someone already checked his identity",
            "explanation": "Administering it is outside the student's role. The person administering it must verify the patient's identity beforehand. Review the limits of your role."
          },
          "option:rtg-2026:m13:aula-06:i4:b": {
            "label": "Hold the shielded syringe until the imaging professional comes back",
            "explanation": "Holding the syringe counts as handling radioactive material. Review which tasks are outside your role in this department."
          },
          "option:rtg-2026:m13:aula-06:i4:c": {
            "label": "Leave the syringe alone, say you can't, and call the supervisor",
            "explanation": "That's right. Handling and administering radiopharmaceuticals is outside a student's role. The person who gives it must check identity, product, and activity first. Saying no and calling for help protects the patient."
          },
          "option:rtg-2026:m13:aula-06:i4:d": {
            "label": "Ask Mr. Jorge to confirm the dose on the prescription",
            "explanation": "A qualified professional verifies the prescription before administration. This is outside the patient's role."
          }
        }
      },
      "interaction:rtg-2026:m13:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In a PET/CT exam, the patient receives a radiopharmaceutical. The scanner also has an x-ray tube. Using the first question from the lesson, where are the sources?",
        "help": "Ask where the source is twice, once for each part of the scanner.",
        "feedback": {
          "correct": "That's right. The system combines two devices. One detects what the patient emits. The other emits x-rays from a tube.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In a PET/CT exam, the patient receives a radiopharmaceutical. The scanner also has an x-ray tube. Using the first question from the lesson, where are the sources?",
        "options": {
          "option:rtg-2026:m13:aula-06:i5:a": {
            "label": "In the patient and in the CT tube",
            "explanation": "That's right. The system combines two devices. One detects what the patient emits. The other emits x-rays from a tube."
          },
          "option:rtg-2026:m13:aula-06:i5:b": {
            "label": "Only in the tube, because the radiopharmaceutical doesn't emit radiation",
            "explanation": "The radiopharmaceutical provides emissions for the PET part of the exam. Review where the nuclear medicine signal comes from."
          },
          "option:rtg-2026:m13:aula-06:i5:c": {
            "label": "Only in the patient, because CT doesn't use radiation",
            "explanation": "CT uses x-rays emitted by the tube to make an image. Review how a CT scanner works."
          },
          "option:rtg-2026:m13:aula-06:i5:d": {
            "label": "There's no source, because a hybrid scanner only detects radiation",
            "explanation": "There are two sources in this exam. Ask where the source is for each part of the scanner."
          }
        }
      },
      "step:rtg-2026:m13:aula-06:fecho": {
        "kind": "presentation",
        "title": "Three Questions for a Safe Next Step",
        "body": "In each of the three modalities, you can now say where the source is, what to check first, and who to call. You also know what falls outside your role as a student in each department.",
        "dialogue": {
          "lines": [
            {
              "text": "You've covered all three modalities. Take these three questions with you whenever you visit a new department."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m13:aula-01:c1": {
      "prompt": "Duda compares two rooms. CT has a rotating tube, and the gamma camera has none. Where does the radiation come from during nuclear medicine imaging?",
      "options": {
        "option:rtg-2026:m13:aula-01:c1:a": "From the patient who received the radiopharmaceutical",
        "option:rtg-2026:m13:aula-01:c1:b": "From inside the gamma camera, behind the detector",
        "option:rtg-2026:m13:aula-01:c1:c": "From an x-ray tube built into the exam table",
        "option:rtg-2026:m13:aula-01:c1:d": "From behind the shielding in the imaging room walls"
      },
      "feedback": {
        "correct": "That's right. The material emits inside the body, and the camera detects the radiation.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m13:aula-01:c2": {
      "prompt": "A patient whose identity has been verified has just received the radiopharmaceutical. What comes next in the workflow taught here?",
      "options": {
        "option:rtg-2026:m13:aula-01:c2:a": "Receive discharge instructions and leave",
        "option:rtg-2026:m13:aula-01:c2:b": "Verify the patient's identity and repeat the administration",
        "option:rtg-2026:m13:aula-01:c2:c": "Wait for the material to collect in the area of interest",
        "option:rtg-2026:m13:aula-01:c2:d": "Go straight to the gamma camera without waiting"
      },
      "feedback": {
        "correct": "Right. The patient waits for uptake before the camera acquires the images.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m13:aula-02:c1": {
      "prompt": "Caio finishes his shift with no incidents. Does the department's policy still call for a check of his hands, coat, and workbench?",
      "options": {
        "option:rtg-2026:m13:aula-02:c1:a": "No. A survey is needed only if contamination is suspected",
        "option:rtg-2026:m13:aula-02:c1:b": "Yes. Survey and record the result when leaving the area",
        "option:rtg-2026:m13:aula-02:c1:c": "No. A personal dosimeter already checks for contamination",
        "option:rtg-2026:m13:aula-02:c1:d": "Yes, but only record results that aren't normal"
      },
      "feedback": {
        "correct": "That's right. Staff check people, clothing, and surfaces when leaving the controlled area and whenever contamination is suspected. They log every result.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m13:aula-02:c2": {
      "prompt": "A student feels liquid splash onto her lab coat sleeve near the workbench. Nobody saw it. What should she do?",
      "options": {
        "option:rtg-2026:m13:aula-02:c2:a": "Rinse the sleeve in the nearest sink and keep working",
        "option:rtg-2026:m13:aula-02:c2:b": "Wait until the end of the shift to see if the survey meter alerts",
        "option:rtg-2026:m13:aula-02:c2:c": "Change coats and say nothing because it was only a drop",
        "option:rtg-2026:m13:aula-02:c2:d": "Stop and notify the radiation safety officer"
      },
      "feedback": {
        "correct": "Right. The radiation safety officer can check suspected contamination with the appropriate meter and tell you what to do next.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m13:aula-03:c1": {
      "prompt": "Duda sees the radiation therapy machine run for a few minutes, but it produces no image of the tumor during that time. Why is that expected?",
      "options": {
        "option:rtg-2026:m13:aula-03:c1:a": "The detector in the machine was out of order that day",
        "option:rtg-2026:m13:aula-03:c1:b": "An image is only available after the last treatment session",
        "option:rtg-2026:m13:aula-03:c1:c": "The tumor absorbed all the radiation and erased the image",
        "option:rtg-2026:m13:aula-03:c1:d": "The radiation is being used to treat the tumor"
      },
      "feedback": {
        "correct": "Right. The beam used for treatment acts on the tumor cells.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m13:aula-03:c2": {
      "prompt": "In the simulation, a question comes up about the dose calculation for a treatment plan. Whose role is it to calculate the dose?",
      "options": {
        "option:rtg-2026:m13:aula-03:c2:a": "Medical physicists",
        "option:rtg-2026:m13:aula-03:c2:b": "The nursing team",
        "option:rtg-2026:m13:aula-03:c2:c": "The person who positions the patient",
        "option:rtg-2026:m13:aula-03:c2:d": "The radiation oncologist"
      },
      "feedback": {
        "correct": "Right. Medical physicists calculate the dose to match the prescription and check equipment quality.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m13:aula-04:c1": {
      "prompt": "Duda sees a CT scan listed as \"simulation\" on the radiation therapy schedule. How does the team use these images?",
      "options": {
        "option:rtg-2026:m13:aula-04:c1:a": "To write the diagnostic report about the tumor",
        "option:rtg-2026:m13:aula-04:c1:b": "To deliver the patient's first dose of treatment",
        "option:rtg-2026:m13:aula-04:c1:c": "As a reference for positioning and planning",
        "option:rtg-2026:m13:aula-04:c1:d": "To measure radioactive contamination on the skin"
      },
      "feedback": {
        "correct": "That's right. The CT simulation captures the patient in treatment position and gives the team a reference for planning.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m13:aula-04:c2": {
      "prompt": "On treatment day, when can the team turn on the treatment beam?",
      "options": {
        "option:rtg-2026:m13:aula-04:c2:a": "As soon as the patient lies down on the treatment table",
        "option:rtg-2026:m13:aula-04:c2:b": "After today's image confirms the reference position",
        "option:rtg-2026:m13:aula-04:c2:c": "Before positioning the patient, to save time",
        "option:rtg-2026:m13:aula-04:c2:d": "While the team is still adjusting the immobilization devices"
      },
      "feedback": {
        "correct": "That's right. The team verifies the position first, then delivers treatment with the operator outside the room.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m13:aula-05:c1": {
      "prompt": "During fluoroscopy, the beam is aimed at the patient. Where does most of the radiation that reaches staff come from?",
      "options": {
        "option:rtg-2026:m13:aula-05:c1:a": "Scatter from the patient",
        "option:rtg-2026:m13:aula-05:c1:b": "The monitor that displays the images",
        "option:rtg-2026:m13:aula-05:c1:c": "The contrast media injected through the catheter",
        "option:rtg-2026:m13:aula-05:c1:d": "The detector, which sends the beam back"
      },
      "feedback": {
        "correct": "That's right. Radiation scattered by the patient and the table is the main source of staff exposure.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m13:aula-05:c2": {
      "prompt": "Which group contains only staff shielding mentioned in the lesson?",
      "options": {
        "option:rtg-2026:m13:aula-05:c2:a": "Surgical cap, mask, shoe covers, and latex gloves",
        "option:rtg-2026:m13:aula-05:c2:b": "Catheter, contrast media, monitor, and procedure table",
        "option:rtg-2026:m13:aula-05:c2:c": "Apron, thyroid shield, lead glasses, and suspended shield",
        "option:rtg-2026:m13:aula-05:c2:d": "Dosimeter, ID badge, medical record, and room log"
      },
      "feedback": {
        "correct": "That's right. They put a barrier between scatter and the body. Use them together with distance.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m13:aula-06:c1": {
      "prompt": "You enter a room where staff wear lead aprons and stand beside the table while the physician guides a catheter by watching a monitor. Where is the radiation source?",
      "options": {
        "option:rtg-2026:m13:aula-06:c1:a": "In the catheter, which carries radioactive material",
        "option:rtg-2026:m13:aula-06:c1:b": "In the patient, who received a radiopharmaceutical",
        "option:rtg-2026:m13:aula-06:c1:c": "In the monitor, which emits radiation as it displays video",
        "option:rtg-2026:m13:aula-06:c1:d": "In the x-ray tube, with scatter in the room"
      },
      "feedback": {
        "correct": "That's right. In an interventional suite, the tube emits the beam, the patient scatters radiation, and staff use shielding.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m13:aula-06:c2": {
      "prompt": "When should you suspect contamination and call the radiation safety officer?",
      "options": {
        "option:rtg-2026:m13:aula-06:c2:a": "A radiation therapy mask fits loosely on the patient",
        "option:rtg-2026:m13:aula-06:c2:b": "Liquid on the floor near the radiopharmaceutical workbench",
        "option:rtg-2026:m13:aula-06:c2:c": "A patient feels anxious before the CT simulation",
        "option:rtg-2026:m13:aula-06:c2:d": "A monitor in an interventional suite shows no image"
      },
      "feedback": {
        "correct": "That's right. The liquid may be radioactive. Leave it alone, alert anyone approaching, and call the radiation safety officer.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m13:aula-01": {
      "hook": "Complete the thought. In nuclear medicine, the camera detects radiation emitted by ...",
      "guided": {
        "prompt": "What does the gamma camera do during image acquisition?",
        "options": {
          "option:rtg-2026:m13:aula-01:rg:a": "Sends gamma rays toward the patient",
          "option:rtg-2026:m13:aula-01:rg:b": "Warms the radiopharmaceutical so it can emit",
          "option:rtg-2026:m13:aula-01:rg:c": "Administers the material while taking images",
          "option:rtg-2026:m13:aula-01:rg:d": "Detects radiation coming from the patient"
        },
        "feedback": {
          "correct": "Exactly. It uses the energy emitted by the radiopharmaceutical to form the image.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In a PET exam, the patient also receives radioactive material before going to the scanner. What does PET have in common with the gamma camera exam from this lesson?",
        "options": {
          "option:rtg-2026:m13:aula-01:rt:a": "The scanner also sends out radiation from an x-ray tube",
          "option:rtg-2026:m13:aula-01:rt:b": "The signal also comes from inside the patient",
          "option:rtg-2026:m13:aula-01:rt:c": "The image is also taken before the material is administered",
          "option:rtg-2026:m13:aula-01:rt:d": "The detector also acts as the source of radiation"
        },
        "feedback": {
          "correct": "Right. In both PET and gamma camera imaging, the material given to the patient emits and detectors record the signal.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m13:aula-02": {
      "hook": "Complete the thought. Contamination occurs when radioactive material ...",
      "guided": {
        "prompt": "Which situation involves radioactive contamination?",
        "options": {
          "option:rtg-2026:m13:aula-02:rg:a": "A drop of radiopharmaceutical on a glove",
          "option:rtg-2026:m13:aula-02:rg:b": "A minute next to a patient who received a radiopharmaceutical",
          "option:rtg-2026:m13:aula-02:rg:c": "Getting a portable chest x-ray at the bedside",
          "option:rtg-2026:m13:aula-02:rg:d": "Walking past the door of the imaging room"
        },
        "feedback": {
          "correct": "Right. Radioactive material is on a surface where it doesn't belong.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A package containing radioactive sources arrives damaged. On receipt, staff survey the outside of the package. What is the survey checking for?",
        "options": {
          "option:rtg-2026:m13:aula-02:rt:a": "The dose each patient is scheduled to receive that day",
          "option:rtg-2026:m13:aula-02:rt:b": "Whether the delivery person's dosimeter is still valid",
          "option:rtg-2026:m13:aula-02:rt:c": "Contamination on the outside of the package",
          "option:rtg-2026:m13:aula-02:rt:d": "The name of the doctor who ordered the exams"
        },
        "feedback": {
          "correct": "Right. Material on the outside could transfer to the receiver's hands or a workbench. The result is recorded.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m13:aula-03": {
      "hook": "Finish the thought. Diagnostic imaging uses radiation to see inside the body. Radiation therapy uses it to ...",
      "guided": {
        "prompt": "What is the purpose of radiation during a treatment session?",
        "options": {
          "option:rtg-2026:m13:aula-03:rg:a": "Produce a clear image of the tumor for the radiology report",
          "option:rtg-2026:m13:aula-03:rg:b": "Destroy tumor cells or stop them from multiplying",
          "option:rtg-2026:m13:aula-03:rg:c": "Measure how much radiopharmaceutical collected in the tumor",
          "option:rtg-2026:m13:aula-03:rg:d": "Warm the skin to prepare the site for surgery"
        },
        "feedback": {
          "correct": "Right. This effect on the cells can cure disease, control it, or relieve symptoms.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Ms. Marta received a card with her treatment machine, doctor, dates, and times. She arrives without it after missing two sessions. What is within your role in the simulation?",
        "options": {
          "option:rtg-2026:m13:aula-03:rt:a": "Fit her in on the first treatment machine that is available",
          "option:rtg-2026:m13:aula-03:rt:b": "Tell her that missing two sessions won't affect treatment",
          "option:rtg-2026:m13:aula-03:rt:c": "Ask the team to check her treatment schedule",
          "option:rtg-2026:m13:aula-03:rt:d": "Suggest two sessions in one day to make up for the missed visits"
        },
        "feedback": {
          "correct": "Right. The team evaluates missed sessions and updates the schedule. Describe what happened and ask for help.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m13:aula-04": {
      "hook": "Finish the thought. The setup image tells the team whether the patient is in the right...",
      "guided": {
        "prompt": "What does the setup image help the team compare?",
        "options": {
          "option:rtg-2026:m13:aula-04:rg:a": "Today's dose with the dose from yesterday's treatment",
          "option:rtg-2026:m13:aula-04:rg:b": "Today's view of the tumor with the previous diagnostic report",
          "option:rtg-2026:m13:aula-04:rg:c": "Today's position with the reference from simulation",
          "option:rtg-2026:m13:aula-04:rg:d": "Today's machine with the one from last week"
        },
        "feedback": {
          "correct": "That's right. If the positions match, treatment can go ahead. If they differ, the team adjusts and checks again.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "For treatment to the head, the patient wears a mask fixed to the treatment table. One day, the mask looks loose. What does this observation call into question?",
        "options": {
          "option:rtg-2026:m13:aula-04:rt:a": "Whether today's position matches the simulation position",
          "option:rtg-2026:m13:aula-04:rt:b": "Whether the patient still needs to receive treatment",
          "option:rtg-2026:m13:aula-04:rt:c": "Whether the prescription should call for a lower dose",
          "option:rtg-2026:m13:aula-04:rt:d": "Whether the simulation CT scan used a contrast agent"
        },
        "feedback": {
          "correct": "That's right. The mask helps reproduce the position. Let the team know it's loose before they verify the position with imaging.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m13:aula-05": {
      "hook": "Finish the thought. In the interventional suite, the beam goes toward the patient, and the team receives radiation that the patient...",
      "guided": {
        "prompt": "Why do staff wear lead aprons if the beam isn't aimed at them?",
        "options": {
          "option:rtg-2026:m13:aula-05:rg:a": "Because the apron keeps the work area clean",
          "option:rtg-2026:m13:aula-05:rg:b": "Because the detector emits radiation backward",
          "option:rtg-2026:m13:aula-05:rg:c": "Because contrast media make staff radioactive",
          "option:rtg-2026:m13:aula-05:rg:d": "Because the patient scatters radiation into the room"
        },
        "feedback": {
          "correct": "That's right. The apron shields people beside the table from scatter radiation.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "During a long procedure, a colleague takes two steps back from the table whenever she isn't needed. Which protective measure is she using?",
        "options": {
          "option:rtg-2026:m13:aula-05:rt:a": "The ceiling-suspended shield",
          "option:rtg-2026:m13:aula-05:rt:b": "Distance from the patient",
          "option:rtg-2026:m13:aula-05:rt:c": "The thyroid shield",
          "option:rtg-2026:m13:aula-05:rt:d": "The personal dosimeter"
        },
        "feedback": {
          "correct": "That's right. Radiation drops quickly as you move away from the source of scatter. This measure requires no equipment.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m13:aula-06": {
      "hook": "Finish the thought. In a new department, I ask where the source is, what to check, and...",
      "guided": {
        "prompt": "In a simulation, you're assigned a task in an unfamiliar department. You don't know if it's part of a student's role. What do you do first?",
        "options": {
          "option:rtg-2026:m13:aula-06:rg:a": "Stop and ask the person in charge of the department",
          "option:rtg-2026:m13:aula-06:rg:b": "Do it slowly and see how the team reacts",
          "option:rtg-2026:m13:aula-06:rg:c": "Find a video and follow the steps it shows",
          "option:rtg-2026:m13:aula-06:rg:d": "Ask the patient to describe how the task is usually done"
        },
        "feedback": {
          "correct": "That's right. Asking before you act puts the third question from the lesson into practice.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In the operating room, a physician uses a handheld radiation-sensitive probe to locate a structure in a patient who received a radiopharmaceutical. Based on the source, which service is responsible for radiation safety in this scenario?",
        "options": {
          "option:rtg-2026:m13:aula-06:rt:a": "Radiation therapy",
          "option:rtg-2026:m13:aula-06:rt:b": "Interventional radiology",
          "option:rtg-2026:m13:aula-06:rt:c": "Nuclear medicine",
          "option:rtg-2026:m13:aula-06:rt:d": "General radiography"
        },
        "feedback": {
          "correct": "That's right. The radiopharmaceutical is in the patient, so in this scenario nuclear medicine is responsible for radiation safety even outside its department.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
