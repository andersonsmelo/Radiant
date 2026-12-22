// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_S_MN_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:s-mn",
  "unitId": "unit:rtg-2026:s-mn",
  "contentVersion": "rtg-2026-s-mn-v1",
  "locale": "en-US",
  "materialSha256": "c8e6eec79883512efa76208d359b724e42aecf6cc5b1e9d2fa9813213abd3008",
  "presentation": {
    "title": "Nuclear Medicine Deep Dive",
    "description": "Physics, the radiopharmaceutical's path, detection, protection, patient prep, quality, hybrid imaging, and traceability, in supervised simulation. It does not qualify you to handle or administer radiopharmaceuticals.",
    "unitTitle": "Nuclear Medicine Deep Dive",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Nuclear Medicine Deep Dive."
    }
  },
  "activities": {
    "activity:rtg-2026:s-mn:aula-01": {
      "step:rtg-2026:s-mn:aula-01:abertura": {
        "kind": "presentation",
        "title": "Unstable Atoms, Half-Life, and Damage",
        "body": "Today you'll explain half-life as physics and tell the direct action of radiation on the cell from the indirect action.",
        "dialogue": {
          "setting": "Study room in the nuclear medicine department",
          "lines": [
            {
              "text": "In the overview I got that the patient is the source. But what makes that atom emit, and why does the emission keep dropping?"
            },
            {
              "text": "Here every material has its own clock. One counts in hours, another in minutes, and that changes the whole routine."
            },
            {
              "text": "Before the clock, one question: when radiation enters a cell, what does it run into?"
            }
          ]
        }
      },
      "step:rtg-2026:s-mn:aula-01:conceito": {
        "kind": "presentation",
        "title": "Unstable, Decays, Ionizes",
        "body": "A radionuclide is an unstable atom: it breaks down spontaneously and releases its excess energy as ionizing radiation. Half-life is the time it takes for activity to drop by half through decay. Technetium-99m has a 6-hour half-life; fluorine-18, 110 minutes. Activity is measured in becquerels, one decay per second; absorbed dose, in grays; effective dose, in sieverts. In the cell, the action is direct when ionization occurs in the DNA or very close to it, and indirect when radiation acts on water and forms free radicals. Acute effects appear only above a threshold; long-term effects are not certain, but become more likely as dose increases.",
        "keyPoints": [
          "With each half-life, activity drops by half.",
          "Direct: in or near the DNA. Indirect: through water and free radicals.",
          "Acute effects have a threshold; for long-term effects, dose changes the probability."
        ]
      },
      "interaction:rtg-2026:s-mn:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the nuclear medicine overview: during image acquisition, where does the radiation recorded by the gamma camera come from?",
        "help": "Think about what the source is in this modality, compared with radiography.",
        "feedback": {
          "correct": "Yes. The radiopharmaceutical emits from inside the body. Now let's see why that atom emits.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the nuclear medicine overview: during image acquisition, where does the radiation recorded by the gamma camera come from?",
        "options": {
          "option:rtg-2026:s-mn:aula-01:i1:a": {
            "label": "From an x-ray tube inside the camera",
            "explanation": "That's how radiography works. Review: in this modality the equipment only detects."
          },
          "option:rtg-2026:s-mn:aula-01:i1:b": {
            "label": "From the shielded walls of the imaging room",
            "explanation": "Shielding contains radiation; it doesn't produce the signal. Check again where the radioactive material is."
          },
          "option:rtg-2026:s-mn:aula-01:i1:c": {
            "label": "From the material given to the patient",
            "explanation": "Yes. The radiopharmaceutical emits from inside the body. Now let's see why that atom emits."
          },
          "option:rtg-2026:s-mn:aula-01:i1:d": {
            "label": "From the crystal, which emits and then collects",
            "explanation": "The camera doesn't emit the signal for the image. Review the difference between what emits and what detects."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A teaching vial, outside any patient care, holds a fictional radionuclide with a 2-hour half-life and 80 units of activity. How much is left after 6 hours, from decay alone?",
        "help": "Count how many half-lives fit in the interval and divide by two, one step at a time.",
        "feedback": {
          "correct": "Yes. Six hours holds three 2-hour half-lives: 80, 40, 20, and 10. This applies only to this teaching example.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A teaching vial, outside any patient care, holds a fictional radionuclide with a 2-hour half-life and 80 units of activity. How much is left after 6 hours, from decay alone?",
        "options": {
          "option:rtg-2026:s-mn:aula-01:i2:a": {
            "label": "5 units",
            "explanation": "Five units equals four half-lives, or 8 hours. Redo the count for 6 hours."
          },
          "option:rtg-2026:s-mn:aula-01:i2:b": {
            "label": "10 units",
            "explanation": "Yes. Six hours holds three 2-hour half-lives: 80, 40, 20, and 10. This applies only to this teaching example."
          },
          "option:rtg-2026:s-mn:aula-01:i2:c": {
            "label": "20 units",
            "explanation": "Twenty units equals two half-lives, or 4 hours. One more step is needed to reach 6 hours."
          },
          "option:rtg-2026:s-mn:aula-01:i2:d": {
            "label": "40 units",
            "explanation": "Forty units equals one half-life, or 2 hours. Check how many fit into 6 hours."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each term to what it tells you.",
        "help": "Only one of the terms is a measure of time. Two of them are about dose.",
        "feedback": {
          "correct": "Each term is in its place: the becquerel describes the decaying material; the gray and sievert describe dose; half-life describes time.",
          "incorrect": "Review the concept: start by separating what describes the material, what describes dose, and what describes time."
        },
        "prompt": "Match each term to what it tells you.",
        "pairs": {
          "pair:rtg-2026:s-mn:aula-01:i3:1": {
            "left": "Becquerel",
            "right": "Activity: one decay per second"
          },
          "pair:rtg-2026:s-mn:aula-01:i3:2": {
            "left": "Gray",
            "right": "Absorbed dose"
          },
          "pair:rtg-2026:s-mn:aula-01:i3:3": {
            "left": "Sievert",
            "right": "Effective dose, which estimates the potential for harm"
          },
          "pair:rtg-2026:s-mn:aula-01:i3:4": {
            "left": "Half-life",
            "right": "Time for activity to drop by half"
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: How should the two diagrams be classified, according to the lesson?",
        "help": "Ask for each diagram: did the ionization happen in the DNA or in an intermediate chemical species?",
        "feedback": {
          "correct": "Yes. Ionization on the strand is direct action; damage caused by a free radical formed in water is indirect action.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How should the two diagrams be classified, according to the lesson?",
        "context": "During review, Duda compares two diagrams. In the first, an electron set in motion ionizes an atom on the DNA strand itself. In the second, radiation acts on the cell's water and forms a free radical, and that radical breaks a bond in the strand.",
        "options": {
          "option:rtg-2026:s-mn:aula-01:i4:a": {
            "label": "Both are direct, because the DNA was hit",
            "explanation": "The result is similar, but the pathway is different. Check again what acts in the second diagram."
          },
          "option:rtg-2026:s-mn:aula-01:i4:b": {
            "label": "Both are indirect, because electrons are involved",
            "explanation": "The classification doesn't depend on that. Review the role of water in the second diagram."
          },
          "option:rtg-2026:s-mn:aula-01:i4:c": {
            "label": "The first is indirect and the second is direct",
            "explanation": "The classification is reversed. Review: which diagram needs water to cause the damage?"
          },
          "option:rtg-2026:s-mn:aula-01:i4:d": {
            "label": "The first is direct and the second is indirect",
            "explanation": "Yes. Ionization on the strand is direct action; damage caused by a free radical formed in water is indirect action."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A coworker from radiography says, \"Every radiation effect has a threshold. Below it, the risk is zero.\" What does the lesson let you answer?",
        "help": "Separate the two types of effect before you answer.",
        "feedback": {
          "correct": "Yes. Acute effects appear above a threshold. Long-term effects are not certain, and the probability rises with dose.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A coworker from radiography says, \"Every radiation effect has a threshold. Below it, the risk is zero.\" What does the lesson let you answer?",
        "options": {
          "option:rtg-2026:s-mn:aula-01:i5:a": {
            "label": "True for acute effects; for long-term effects, dose changes the chance",
            "explanation": "Yes. Acute effects appear above a threshold. Long-term effects are not certain, and the probability rises with dose."
          },
          "option:rtg-2026:s-mn:aula-01:i5:b": {
            "label": "True for long-term effects; acute effects appear at any dose",
            "explanation": "The relationship is flipped. Review which type of effect has a threshold."
          },
          "option:rtg-2026:s-mn:aula-01:i5:c": {
            "label": "True for all effects, whether acute or long-term",
            "explanation": "That statement ignores long-term effects. Check again what dose changes for them."
          },
          "option:rtg-2026:s-mn:aula-01:i5:d": {
            "label": "True for none, because no effect depends on dose",
            "explanation": "Dose matters in both cases, in different ways. Review the last part of the concept."
          }
        }
      },
      "step:rtg-2026:s-mn:aula-01:fecho": {
        "kind": "presentation",
        "title": "Clock and Cell",
        "body": "Now you can explain half-life in a physics example, read the basic units, and describe how radiation damages the cell directly or indirectly.",
        "dialogue": {
          "lines": [
            {
              "text": "Half-life here is study physics. Each patient's activity is a matter for the nuclear medicine physician's prescription."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-mn:aula-02": {
      "step:rtg-2026:s-mn:aula-02:abertura": {
        "kind": "presentation",
        "title": "The Radiopharmaceutical's Path",
        "body": "Today you'll put the radiopharmaceutical's path in order, from its source to administration, and say who does each step.",
        "dialogue": {
          "setting": "Hallway between the front desk and the lab",
          "lines": [
            {
              "text": "The morning package is here. Before anything gets opened, there's an inspection and there's a log entry."
            },
            {
              "text": "Can I take it to the lab? Just to help, everyone's rushing today."
            },
            {
              "text": "Wanting to help is good. But on this path, who is authorized to touch what?"
            }
          ]
        }
      },
      "step:rtg-2026:s-mn:aula-02:conceito": {
        "kind": "presentation",
        "title": "From Source to Patient",
        "body": "A radiopharmaceutical is a carrier molecule bound to a radioactive atom. Technetium-99m comes from a generator: molybdenum-99, with a 66-hour half-life, decays into it, and saline washes it out: this is elution. Fluorine-18 comes from a cyclotron and goes into FDG; because it decays quickly, FDG must be within about two hours of a cyclotron. In the department, the order taught here is: inspect and log the package, prepare it in the lab, assay it in the dose calibrator, check quality control, the prescription, and identification, then administer and wait. Every step belongs to trained, authorized staff. Students observe; if you see something wrong, don't touch it and speak up.",
        "keyPoints": [
          "Generator and elution for technetium-99m; cyclotron for fluorine-18.",
          "Activity is assayed before administration.",
          "Students observe and speak up: they don't handle or administer."
        ]
      },
      "interaction:rtg-2026:s-mn:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the previous lesson: technetium-99m has a 6-hour half-life and fluorine-18, 110 minutes. Which one loses half its activity in less time?",
        "help": "Put both times in the same unit before you compare.",
        "feedback": {
          "correct": "Yes. That's under two hours versus six. That time pressure explains much of today's path.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the previous lesson: technetium-99m has a 6-hour half-life and fluorine-18, 110 minutes. Which one loses half its activity in less time?",
        "options": {
          "option:rtg-2026:s-mn:aula-02:i1:a": {
            "label": "Technetium-99m, at 6 hours",
            "explanation": "Six hours is a longer interval than 110 minutes. Convert to the same unit and compare."
          },
          "option:rtg-2026:s-mn:aula-02:i1:b": {
            "label": "Both take the same amount of time",
            "explanation": "Each radionuclide has its own half-life. Review the two values in the question."
          },
          "option:rtg-2026:s-mn:aula-02:i1:c": {
            "label": "Neither decays before the exam",
            "explanation": "Decay doesn't wait for the exam: it happens all the time. Review the definition of half-life."
          },
          "option:rtg-2026:s-mn:aula-02:i1:d": {
            "label": "Fluorine-18, at 110 minutes",
            "explanation": "Yes. That's under two hours versus six. That time pressure explains much of today's path."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each term to its role in where the radiopharmaceutical comes from.",
        "help": "Think of two routes: one starts with molybdenum and the other with fluorine.",
        "feedback": {
          "correct": "That's it: inside the generator, molybdenum-99 decays, elution removes the technetium-99m, and the cyclotron produces the fluorine-18 used in FDG.",
          "incorrect": "Review the concept: two terms belong to the technetium-99m route and two to the fluorine-18 route. Separate the routes first."
        },
        "prompt": "Match each term to its role in where the radiopharmaceutical comes from.",
        "pairs": {
          "pair:rtg-2026:s-mn:aula-02:i2:1": {
            "left": "Generator",
            "right": "Molybdenum-99 decays into technetium-99m"
          },
          "pair:rtg-2026:s-mn:aula-02:i2:2": {
            "left": "Elution",
            "right": "Saline solution washes the technetium-99m out"
          },
          "pair:rtg-2026:s-mn:aula-02:i2:3": {
            "left": "Cyclotron",
            "right": "Produces fluorine-18"
          },
          "pair:rtg-2026:s-mn:aula-02:i2:4": {
            "left": "FDG",
            "right": "The main PET radiopharmaceutical, made with fluorine-18"
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the path through the department, done by authorized staff, in the order taught in this lesson.",
        "help": "For each step, ask what must have happened before it.",
        "feedback": {
          "correct": "The lesson's order: it arrives, is prepared, is assayed, is checked, and only then is administered. The check stands at the door to administration.",
          "incorrect": "Check again: nothing is prepared before inspection, and nothing is administered before it's assayed and checked."
        },
        "prompt": "Put the path through the department, done by authorized staff, in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:s-mn:aula-02:i3:5": "Administer and wait for uptake",
          "item:rtg-2026:s-mn:aula-02:i3:2": "Prepare the radiopharmaceutical in the lab",
          "item:rtg-2026:s-mn:aula-02:i3:4": "Check quality control, prescription, and identification",
          "item:rtg-2026:s-mn:aula-02:i3:1": "Inspect and log the package received",
          "item:rtg-2026:s-mn:aula-02:i3:3": "Assay the activity in the dose calibrator"
        }
      },
      "interaction:rtg-2026:s-mn:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What should you do now?",
        "help": "Think about who is authorized for each action on this path.",
        "feedback": {
          "correct": "Yes. Package integrity and contamination are checked by authorized staff, and the radiation safety officer needs to know.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What should you do now?",
        "context": "During the simulation, a package arrives with a dented box and a damp stain in one corner. Caio is on the phone across the hall. Duda gets curious and says, \"Let's open it and see if the vial is intact.\"",
        "options": {
          "option:rtg-2026:s-mn:aula-02:i4:a": {
            "label": "Open it on the bench, wearing gloves, to look at the vial",
            "explanation": "Opening it is handling it, and that task belongs to trained, authorized staff. Review your role on this path."
          },
          "option:rtg-2026:s-mn:aula-02:i4:b": {
            "label": "Don't touch it, keep back, and alert Caio and the person in charge",
            "explanation": "Yes. Package integrity and contamination are checked by authorized staff, and the radiation safety officer needs to know."
          },
          "option:rtg-2026:s-mn:aula-02:i4:c": {
            "label": "Wipe the stain with absorbent paper and note the time",
            "explanation": "Cleaning up takes training and technique, and it isn't a student's task. Check again what to do when you see something wrong."
          },
          "option:rtg-2026:s-mn:aula-02:i4:d": {
            "label": "Move the box to a corner where it won't be in anyone's way",
            "explanation": "Moving the package is also a task for authorized staff. Review: seeing something wrong means don't touch it and speak up."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A fictional clinic plans to offer FDG PET in a town very far from any cyclotron. Based on this lesson, what is the problem with the plan?",
        "help": "Think about the material's clock during transport.",
        "feedback": {
          "correct": "Yes. With a 110-minute half-life, FDG must be within about two hours of a cyclotron.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A fictional clinic plans to offer FDG PET in a town very far from any cyclotron. Based on this lesson, what is the problem with the plan?",
        "options": {
          "option:rtg-2026:s-mn:aula-02:i5:a": {
            "label": "The molybdenum-99 generator won't fit in the room",
            "explanation": "The generator belongs to the technetium-99m route, not the FDG route. Review where fluorine-18 comes from."
          },
          "option:rtg-2026:s-mn:aula-02:i5:b": {
            "label": "FDG only works with fresh saline solution",
            "explanation": "Saline solution is used for technetium-99m elution. Check the fluorine-18 route again."
          },
          "option:rtg-2026:s-mn:aula-02:i5:c": {
            "label": "Fluorine-18 decays quickly during the trip",
            "explanation": "Yes. With a 110-minute half-life, FDG must be within about two hours of a cyclotron."
          },
          "option:rtg-2026:s-mn:aula-02:i5:d": {
            "label": "The gamma camera never accepts fluorine",
            "explanation": "The problem the lesson points out is transport time, not the equipment. Review the half-life of fluorine-18."
          }
        }
      },
      "step:rtg-2026:s-mn:aula-02:fecho": {
        "kind": "presentation",
        "title": "Every Step Has an Owner",
        "body": "Now you can explain where technetium-99m and fluorine-18 come from, put the path through the department in order, and say that your role is to observe and speak up.",
        "dialogue": {
          "lines": [
            {
              "text": "Seeing the whole path is what lets you notice when a step didn't happen."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-mn:aula-03": {
      "step:rtg-2026:s-mn:aula-03:abertura": {
        "kind": "presentation",
        "title": "From Photon to Signal",
        "body": "Today you'll put the gamma camera's detection chain in order and tell apart the department's measuring instruments.",
        "dialogue": {
          "setting": "Imaging room, with the gamma camera in scheduled maintenance",
          "lines": [
            {
              "text": "With the cover off you can see the layers of the detector head. Why so many parts, if it just records what arrives?"
            },
            {
              "text": "Because the photon doesn't become an image directly. And some equipment in the room doesn't make images at all: each one answers a question."
            },
            {
              "text": "Let's follow a photon: what does it pass through first, and what happens to it in each layer?"
            }
          ]
        }
      },
      "step:rtg-2026:s-mn:aula-03:conceito": {
        "kind": "presentation",
        "title": "A Detection Chain",
        "body": "In the gamma camera, the collimator, usually a parallel-hole design, lets through only photons at certain angles, which limits sensitivity. The scintillation crystal converts the photon's energy into light. The photomultiplier tubes convert that light into an electrical signal. The system calculates position from their signals and energy from their sum; the energy window rejects photons that lost energy in scatter. The department also has other instruments: the dose calibrator assays the material, the dose rate meter measures radiation in work areas, and the contamination survey meter looks for material where it shouldn't be.",
        "keyPoints": [
          "Collimator, crystal, photomultiplier tubes, then position and energy calculation.",
          "The energy window rejects the scattered photon.",
          "Each instrument answers a different question."
        ]
      },
      "interaction:rtg-2026:s-mn:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From earlier lessons: what leaves the patient and reaches the gamma camera in an exam with technetium-99m?",
        "help": "Recall what the unstable atom releases when it decays.",
        "feedback": {
          "correct": "Yes. Technetium-99m emits gamma photons that leave the body. Today we follow that photon inside the camera.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From earlier lessons: what leaves the patient and reaches the gamma camera in an exam with technetium-99m?",
        "options": {
          "option:rtg-2026:s-mn:aula-03:i1:a": {
            "label": "X-rays from a tube under the table",
            "explanation": "No tube forms this image. Review what the source is in nuclear medicine."
          },
          "option:rtg-2026:s-mn:aula-03:i1:b": {
            "label": "Light produced inside the body",
            "explanation": "The light appears later, inside the crystal. Check again what leaves the body."
          },
          "option:rtg-2026:s-mn:aula-03:i1:c": {
            "label": "Gamma photons emitted by the material",
            "explanation": "Yes. Technetium-99m emits gamma photons that leave the body. Today we follow that photon inside the camera."
          },
          "option:rtg-2026:s-mn:aula-03:i1:d": {
            "label": "Droplets of radiopharmaceutical that evaporate",
            "explanation": "The material stays in the body; what reaches the detector is radiation. Review what the unstable atom releases."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the signal's path through the gamma camera in the order taught in this lesson.",
        "help": "Ask what form the information takes at each step: photon, light, or electrical signal.",
        "feedback": {
          "correct": "That's the path: first the photon is selected by angle, then it becomes light, the light becomes an electrical signal, and the signal becomes position and energy.",
          "incorrect": "Check again: the crystal only receives what passed through the collimator, and nothing is calculated before an electrical signal exists."
        },
        "prompt": "Put the signal's path through the gamma camera in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:s-mn:aula-03:i2:4": "The photomultiplier tubes produce the electrical signal",
          "item:rtg-2026:s-mn:aula-03:i2:1": "The gamma photon leaves the patient",
          "item:rtg-2026:s-mn:aula-03:i2:2": "The collimator lets through only certain angles",
          "item:rtg-2026:s-mn:aula-03:i2:5": "The system calculates position and energy",
          "item:rtg-2026:s-mn:aula-03:i2:3": "The crystal converts the photon's energy into light"
        }
      },
      "interaction:rtg-2026:s-mn:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each item to the question or task it handles.",
        "help": "Two items are tied to the camera; the other two are used outside of acquisition.",
        "feedback": {
          "correct": "Right: two items are part of image formation, and two are instruments that support the routine and protection.",
          "incorrect": "Review the concept: separate what works inside the camera from what is a separate instrument. Then match by function."
        },
        "prompt": "Match each item to the question or task it handles.",
        "pairs": {
          "pair:rtg-2026:s-mn:aula-03:i3:1": {
            "left": "Collimator",
            "right": "Limits the angle at which photons enter"
          },
          "pair:rtg-2026:s-mn:aula-03:i3:2": {
            "left": "Energy window",
            "right": "Rejects photons that lost energy in scatter"
          },
          "pair:rtg-2026:s-mn:aula-03:i3:3": {
            "left": "Dose calibrator",
            "right": "Assays the activity before administration"
          },
          "pair:rtg-2026:s-mn:aula-03:i3:4": {
            "left": "Contamination survey meter",
            "right": "Looks for radioactive material where it shouldn't be"
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do about this reading?",
        "help": "There are two possible explanations, and neither one is yours to decide alone.",
        "feedback": {
          "correct": "Yes. Suspected malfunction or contamination goes to the radiation safety officer, and the department's program defines what to test.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do about this reading?",
        "context": "In the simulation, a surface contamination survey meter shows a higher reading than the one recorded earlier at the same clean spot, and the display is blinking. No one on duty is nearby. The student next to you says, \"It must be broken. Turn it off and on again.\"",
        "options": {
          "option:rtg-2026:s-mn:aula-03:i4:a": {
            "label": "Restart the meter and use the new reading if it drops",
            "explanation": "Restarting could hide a real problem, either contamination or equipment. Review who evaluates this kind of doubt."
          },
          "option:rtg-2026:s-mn:aula-03:i4:b": {
            "label": "Log the lower reading so you don't alarm the department",
            "explanation": "Picking the most convenient value erases information the team needs. Check again what to describe."
          },
          "option:rtg-2026:s-mn:aula-03:i4:c": {
            "label": "Wipe the spot with paper and measure until the reading drops",
            "explanation": "Cleaning up takes training and technique, and it isn't a student's task. Review what to do when in doubt."
          },
          "option:rtg-2026:s-mn:aula-03:i4:d": {
            "label": "Stop using the meter, describe what you saw, and call the team",
            "explanation": "Yes. Suspected malfunction or contamination goes to the radiation safety officer, and the department's program defines what to test."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: At the end of the shift, a question comes up: \"Could this lab coat have radioactive material on it?\" Which department instrument answers that question?",
        "help": "Compare the question about the lab coat with the question each instrument answers.",
        "feedback": {
          "correct": "Yes. Clothing that may be contaminated is included in contamination monitoring, done with this type of meter.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "At the end of the shift, a question comes up: \"Could this lab coat have radioactive material on it?\" Which department instrument answers that question?",
        "options": {
          "option:rtg-2026:s-mn:aula-03:i5:a": {
            "label": "The surface contamination survey meter",
            "explanation": "Yes. Clothing that may be contaminated is included in contamination monitoring, done with this type of meter."
          },
          "option:rtg-2026:s-mn:aula-03:i5:b": {
            "label": "The lab's dose calibrator",
            "explanation": "That instrument assays the material to be administered. Review the question each one answers."
          },
          "option:rtg-2026:s-mn:aula-03:i5:c": {
            "label": "The gamma camera, in a quick acquisition",
            "explanation": "The camera images the patient; it isn't the instrument for clothing. Check the lesson's list again."
          },
          "option:rtg-2026:s-mn:aula-03:i5:d": {
            "label": "The collimator, removed from the gamma camera",
            "explanation": "The collimator only selects angles and doesn't measure anything on its own. Review the detection chain."
          }
        }
      },
      "step:rtg-2026:s-mn:aula-03:fecho": {
        "kind": "presentation",
        "title": "Following the Photon",
        "body": "Now you can follow the photon through the gamma camera until it becomes position and energy, and say which instrument answers which question in the department's routine.",
        "dialogue": {
          "lines": [
            {
              "text": "Before you look at a piece of equipment, ask: what question does it answer?"
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-mn:aula-04": {
      "step:rtg-2026:s-mn:aula-04:abertura": {
        "kind": "presentation",
        "title": "Protection, Contamination, and Waste",
        "body": "Today you'll act on suspected contamination and explain how radioactive waste is segregated and labeled.",
        "dialogue": {
          "setting": "Administration room, at the end of the simulated routine",
          "lines": [
            {
              "text": "There's a drop left on the floor, near the cart. If I wipe it with a paper towel, nobody has to stop the shift, right?"
            },
            {
              "text": "Easy, Duda. A drop where it shouldn't be isn't something you fix in a rush."
            },
            {
              "text": "What would you do first, and who else is in this room right now?"
            }
          ]
        }
      },
      "step:rtg-2026:s-mn:aula-04:conceito": {
        "kind": "presentation",
        "title": "Stop, Clear, Call",
        "body": "Anyone who handles or administers wears gloves, a long-sleeved lab coat, and torso and extremity dosimeters. Body, clothing, and surfaces are monitored routinely and whenever contamination is suspected. If a spill is suspected: stop, warn people nearby, move uninvolved people away, limit traffic, and call the team and the radiation safety officer. The department's plan applies. Trained staff clean and survey. Waste is segregated by half-life, physical and chemical form, and the hazard of its contents, then labeled with contents, radionuclide, storage date, and expected release date, in a posted area. It is held until it decays (technetium-99m: about 10 half-lives) and surveyed before release. Students don't decide on disposal.",
        "keyPoints": [
          "Stop, warn, clear the area, and call the team and the safety officer.",
          "Routine monitoring, and again whenever contamination is suspected.",
          "Waste follows segregation, labeling, and the department's plan."
        ]
      },
      "interaction:rtg-2026:s-mn:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the overview: a drop of radiopharmaceutical fell on the sleeve of a lab coat. What kind of situation is this?",
        "help": "Ask whether there is radioactive material on the clothing or only energy passing through it.",
        "feedback": {
          "correct": "Yes. Radioactive material in contact with clothing is contamination.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the overview: a drop of radiopharmaceutical fell on the sleeve of a lab coat. What kind of situation is this?",
        "options": {
          "option:rtg-2026:s-mn:aula-04:i1:a": {
            "label": "Exposure only, as in any radiograph",
            "explanation": "A radiograph leaves no material on the person. Review what defines the drop on the sleeve."
          },
          "option:rtg-2026:s-mn:aula-04:i1:b": {
            "label": "Contamination: material where it shouldn't be",
            "explanation": "Yes. Radioactive material in contact with clothing is contamination."
          },
          "option:rtg-2026:s-mn:aula-04:i1:c": {
            "label": "Neither exposure nor contamination",
            "explanation": "There is radioactive material on the clothing, and that has a name. Check the difference taught again."
          },
          "option:rtg-2026:s-mn:aula-04:i1:d": {
            "label": "Normal background radiation in the room",
            "explanation": "Background is what exists without this event. Review what changes when material ends up where it shouldn't be."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put your actions as a student in the order taught in this lesson, when a spill is suspected.",
        "help": "Think about who might step there while help is on the way.",
        "feedback": {
          "correct": "That's the lesson's order: stop, warn, clear, and call, without delay. Trained staff handle cleanup, and in the department its plan applies.",
          "incorrect": "Review the concept: first you stop. Then come the people around you, and the call completes the sequence, without delay."
        },
        "prompt": "Put your actions as a student in the order taught in this lesson, when a spill is suspected.",
        "items": {
          "item:rtg-2026:s-mn:aula-04:i2:2": "Warn the people nearby",
          "item:rtg-2026:s-mn:aula-04:i2:3": "Move uninvolved people away and limit traffic",
          "item:rtg-2026:s-mn:aula-04:i2:4": "Call the team and the radiation safety officer",
          "item:rtg-2026:s-mn:aula-04:i2:1": "Stop what you're doing"
        }
      },
      "interaction:rtg-2026:s-mn:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each waste segregation criterion to the groups it separates.",
        "help": "Think about what each criterion looks at in the material.",
        "feedback": {
          "correct": "Right. Segregating this way helps the department control storage and decay time for each group.",
          "incorrect": "Review the four criteria: time, physical form, chemical form, and hazard of the contents. Match each one to the word that fits."
        },
        "prompt": "Match each waste segregation criterion to the groups it separates.",
        "pairs": {
          "pair:rtg-2026:s-mn:aula-04:i3:1": {
            "left": "Physical half-life",
            "right": "Short or long"
          },
          "pair:rtg-2026:s-mn:aula-04:i3:2": {
            "left": "Physical form",
            "right": "Solid, liquid, linens"
          },
          "pair:rtg-2026:s-mn:aula-04:i3:3": {
            "left": "Chemical form",
            "right": "Aqueous or organic"
          },
          "pair:rtg-2026:s-mn:aula-04:i3:4": {
            "left": "Hazard of the contents",
            "right": "Infectious or toxic"
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do first?",
        "help": "Look at who is nearby before you look at the puddle.",
        "feedback": {
          "correct": "Yes. People stay away from the spot, and the team and the radiation safety officer take over surveying and cleanup.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do first?",
        "context": "In the simulation, you see a small clear puddle under the cart in the administration room, next to a dropped syringe. A fellow student is walking toward the cart, and Ms. Marta, the simulated patient, is sitting two steps away. Caio is in another room.",
        "options": {
          "option:rtg-2026:s-mn:aula-04:i4:a": {
            "label": "Cover the puddle with paper and wipe it with gloves on",
            "explanation": "Cleaning up takes training and technique, and it isn't a student's task. Review the lesson's sequence."
          },
          "option:rtg-2026:s-mn:aula-04:i4:b": {
            "label": "Get the meter and survey alone before warning anyone",
            "explanation": "Surveying without warning leaves people in the way. Review who needs to know first."
          },
          "option:rtg-2026:s-mn:aula-04:i4:c": {
            "label": "Stop, warn, move people away, and call the team",
            "explanation": "Yes. People stay away from the spot, and the team and the radiation safety officer take over surveying and cleanup."
          },
          "option:rtg-2026:s-mn:aula-04:i4:d": {
            "label": "Pick up the syringe and report it all at the end of the shift",
            "explanation": "Touching the syringe is handling it, and waiting leaves the risk open. Check again what comes first."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do about this syringe?",
        "help": "Think about who controls what goes in and out as waste in the department.",
        "feedback": {
          "correct": "Yes. Where this material came from and where it goes are decisions for the team and the radiation safety officer, not you.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do about this syringe?",
        "context": "At the end of the simulated shift, you find a syringe in a regular trash bag in the exit hallway. No one can say whether it was used, or with what material. A fellow student suggests sorting it out so no one gets in trouble.",
        "options": {
          "option:rtg-2026:s-mn:aula-04:i5:a": {
            "label": "Leave it, move others away, and tell the safety officer",
            "explanation": "Yes. Where this material came from and where it goes are decisions for the team and the radiation safety officer, not you."
          },
          "option:rtg-2026:s-mn:aula-04:i5:b": {
            "label": "Move the syringe to the waste container with tongs",
            "explanation": "It looks careful, but it means deciding a waste item's fate on your own. Review whose decision that is."
          },
          "option:rtg-2026:s-mn:aula-04:i5:c": {
            "label": "Close the bag and take it to the department's regular trash",
            "explanation": "That lets possible radioactive waste leave the department's control. Check again what the department requires."
          },
          "option:rtg-2026:s-mn:aula-04:i5:d": {
            "label": "Leave it as is, since an unmarked syringe isn't waste",
            "explanation": "Without knowing what it is, you can't rule it out. Review what to do when in doubt."
          }
        }
      },
      "step:rtg-2026:s-mn:aula-04:fecho": {
        "kind": "presentation",
        "title": "People First",
        "body": "Now you can act on suspected contamination without trying to fix it alone, and recognize how waste is segregated, labeled, and stored.",
        "dialogue": {
          "lines": [
            {
              "text": "Speaking up early never slows the shift down. A hidden drop does."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-mn:aula-05": {
      "step:rtg-2026:s-mn:aula-05:abertura": {
        "kind": "presentation",
        "title": "Patient Prep, Instructions, and Positioning",
        "body": "Today you'll gather patient prep information, pass it to the team, and tell the patient what to expect while positioned.",
        "dialogue": {
          "setting": "Front desk and prep room of the department",
          "lines": [
            {
              "text": "My doctor mentioned fasting, but I took a little pill with a sip of juice. And I'm picking up my grandson afterward. Is that a problem?",
              "name": "Ms. Marta"
            },
            {
              "text": "I don't know how to answer that. But I feel like I need to say something to her."
            },
            {
              "text": "What can you do well right now, without answering for the nuclear medicine physician?"
            }
          ]
        }
      },
      "step:rtg-2026:s-mn:aula-05:conceito": {
        "kind": "presentation",
        "title": "Listen, Note, Pass It On",
        "body": "The department instructs patients, companions, and breastfeeding patients in writing and verbally. You help gather: known or possible pregnancy, breastfeeding, medications, vitamins, herbal products, allergies, and recent illness. The sequence: ask, note without interpreting, pass it to the team, and wait for instructions. The team decides; pregnancy goes to the nuclear medicine physician. Whole-body PET usually requires a few hours of fasting, water only, nothing sugary or caloric, because eating can change the material's distribution; patients with diabetes get special instructions. Jewelry and accessories come off, since they can interfere; the patient stays still; the camera may come very close. Fear of enclosed spaces goes to the imaging professional.",
        "keyPoints": [
          "Ask, write it down, pass it to the team, wait.",
          "Pregnancy, breastfeeding, and fasting: you don't judge.",
          "Jewelry comes off, the patient stays still, and fear is reported."
        ]
      },
      "interaction:rtg-2026:s-mn:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the overview: after receiving the radiopharmaceutical, where does the patient wait until imaging time?",
        "help": "Remember that after administration, the patient starts emitting radiation.",
        "feedback": {
          "correct": "Yes. The department sets aside a dedicated, marked waiting area for injected patients.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the overview: after receiving the radiopharmaceutical, where does the patient wait until imaging time?",
        "options": {
          "option:rtg-2026:s-mn:aula-05:i1:a": {
            "label": "At the front desk, with people waiting to be seen",
            "explanation": "After administration, the patient is already a source. Review the dedicated space for injected patients."
          },
          "option:rtg-2026:s-mn:aula-05:i1:b": {
            "label": "In the waiting room reserved for injected patients",
            "explanation": "Yes. The department sets aside a dedicated, marked waiting area for injected patients."
          },
          "option:rtg-2026:s-mn:aula-05:i1:c": {
            "label": "In the lab, next to the sources in use",
            "explanation": "The lab is for handling and storing sources. Check again where the patient stays."
          },
          "option:rtg-2026:s-mn:aula-05:i1:d": {
            "label": "In any hallway, with no defined space",
            "explanation": "The department provides a dedicated space for this wait. Review what comes after administration."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each prep instruction to the reason or follow-up taught.",
        "help": "Look first for the pair about objects on the body.",
        "feedback": {
          "correct": "Right. Each instruction has a reason, and that helps you explain what the team defined without improvising.",
          "incorrect": "Review the concept: two pairs are about food and drink, one is about a health condition, and one is about objects on the body."
        },
        "prompt": "Match each prep instruction to the reason or follow-up taught.",
        "pairs": {
          "pair:rtg-2026:s-mn:aula-05:i2:1": {
            "left": "Fasting before whole-body PET",
            "right": "Eating can change where the material goes"
          },
          "pair:rtg-2026:s-mn:aula-05:i2:2": {
            "left": "Drinking only water during prep",
            "right": "Avoids sugary or caloric drinks"
          },
          "pair:rtg-2026:s-mn:aula-05:i2:3": {
            "left": "Patient with diabetes",
            "right": "Gets special instructions from the department"
          },
          "pair:rtg-2026:s-mn:aula-05:i2:4": {
            "left": "Jewelry and accessories",
            "right": "Can interfere and are removed"
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the steps for gathering prep information in the order taught in this lesson.",
        "help": "Think about who needs the information before any next step.",
        "feedback": {
          "correct": "That's the sequence: the report reaches the team in the patient's own words, and the decision stays with whoever is responsible for it.",
          "incorrect": "Check again: the team can only decide well with what was written down, and nothing moves forward before its instructions."
        },
        "prompt": "Put the steps for gathering prep information in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:s-mn:aula-05:i3:4": "Wait for the team's instructions before moving on",
          "item:rtg-2026:s-mn:aula-05:i3:1": "Ask about pregnancy, breastfeeding, medications, and allergies",
          "item:rtg-2026:s-mn:aula-05:i3:3": "Pass the information to the responsible team",
          "item:rtg-2026:s-mn:aula-05:i3:2": "Write down what the patient said, without interpreting"
        }
      },
      "interaction:rtg-2026:s-mn:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do with what she told you?",
        "help": "Think about who needs to know this before administration.",
        "feedback": {
          "correct": "Yes. Possible pregnancy goes to the team before moving on: justifying the procedure is up to the nuclear medicine physician, with the patient's consent.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do with what she told you?",
        "context": "Ms. Marta, age 41, is having a scintigraphy scan. While you review the form with her, she says quietly, \"My period is late, but it's probably nerves. I haven't told anyone.\" The administration is scheduled for ten minutes from now.",
        "options": {
          "option:rtg-2026:s-mn:aula-05:i4:a": {
            "label": "Reassure her that the dose is small and let it proceed",
            "explanation": "Assessing the risk isn't your part, and the team would be left in the dark. Review who this information goes to."
          },
          "option:rtg-2026:s-mn:aula-05:i4:b": {
            "label": "Ask her to reschedule once she's sure about the delay",
            "explanation": "Rescheduling is the team's decision, not yours. Check again what to do with what she said."
          },
          "option:rtg-2026:s-mn:aula-05:i4:c": {
            "label": "Ask the date and decide whether the delay seems relevant",
            "explanation": "Judging the chance of pregnancy isn't the student's role. Review the order taught."
          },
          "option:rtg-2026:s-mn:aula-05:i4:d": {
            "label": "Write it down, tell the team, and wait for instructions",
            "explanation": "Yes. Possible pregnancy goes to the team before moving on: justifying the procedure is up to the nuclear medicine physician, with the patient's consent."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: On the way out, a patient asks whether they can hold their 2-year-old son today, after the exam. What is the appropriate response?",
        "help": "Ask yourself who has the duty to give instructions about precautions with family members.",
        "feedback": {
          "correct": "Yes. The department gives instructions in writing and verbally, with special attention to children and pregnant women.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "On the way out, a patient asks whether they can hold their 2-year-old son today, after the exam. What is the appropriate response?",
        "options": {
          "option:rtg-2026:s-mn:aula-05:i5:a": {
            "label": "Yes, the material will already be out of their body",
            "explanation": "Clearance takes hours or days, and that answer belongs to the team. Review what to do with the question."
          },
          "option:rtg-2026:s-mn:aula-05:i5:b": {
            "label": "Take the question to the team, who will instruct them",
            "explanation": "Yes. The department gives instructions in writing and verbally, with special attention to children and pregnant women."
          },
          "option:rtg-2026:s-mn:aula-05:i5:c": {
            "label": "No, and they should avoid the child for a month",
            "explanation": "You'd be making up a time frame and a rule the lesson didn't give. Check again who gives instructions."
          },
          "option:rtg-2026:s-mn:aula-05:i5:d": {
            "label": "Suggest they look up the answer online later",
            "explanation": "Giving instructions is the department's duty, not the patient's. Review where the instructions come from."
          }
        }
      },
      "step:rtg-2026:s-mn:aula-05:fecho": {
        "kind": "presentation",
        "title": "You Carry the Information",
        "body": "Now you can gather what matters, pass it to the team without judging, and explain what the patient will feel and do during acquisition.",
        "dialogue": {
          "lines": [
            {
              "text": "No one expects you to know the answer. They expect the information not to get lost along the way."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-mn:aula-06": {
      "step:rtg-2026:s-mn:aula-06:abertura": {
        "kind": "presentation",
        "title": "Scintigraphy, SPECT, and Quality",
        "body": "Today you'll explain what each test is for, when the department's program calls for it, and what to do if a result is out of tolerance.",
        "dialogue": {
          "setting": "Imaging room, before the first patient",
          "lines": [
            {
              "text": "In this department, the daily test comes before the schedule. The first thing here is testing the camera."
            },
            {
              "text": "But the test passed yesterday. What could have changed since yesterday?"
            },
            {
              "text": "Good question. Each test answers a question. And if the answer comes back bad, what do you do with it?"
            }
          ]
        }
      },
      "step:rtg-2026:s-mn:aula-06:conceito": {
        "kind": "presentation",
        "title": "Each Test, One Question",
        "body": "In SPECT, unlike planar imaging, the heads rotate, collect projections at many angles, and the computer reconstructs them in 3D. The department's program defines when to run each test, and each test has its question. Low-count uniformity: does the camera respond the same across the whole field? Energy window: is it centered for each radionuclide? Background radiation: what are the counts? Center of rotation: is the SPECT rotation aligned? The dose calibrator also has tests, such as repeatability. Out of tolerance, don't adjust: stop, record, and tell the team and the radiation safety officer. After a repair, the medical physicist defines which tests to repeat, according to the program.",
        "keyPoints": [
          "SPECT: projections at many angles, reconstructed in 3D.",
          "Each test answers a question; the department's program says when to run it.",
          "Out of tolerance: stop, record, report."
        ]
      },
      "interaction:rtg-2026:s-mn:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the detection lesson: what does the energy window do in the gamma camera?",
        "help": "Recall what happens to a photon that has scattered.",
        "feedback": {
          "correct": "Yes. It selects the right range and removes scattered photons. Today you'll see how it's tested.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the detection lesson: what does the energy window do in the gamma camera?",
        "options": {
          "option:rtg-2026:s-mn:aula-06:i1:a": {
            "label": "Adjust the image brightness on the screen",
            "explanation": "The name is misleading: it isn't a screen adjustment. Review the detection chain."
          },
          "option:rtg-2026:s-mn:aula-06:i1:b": {
            "label": "Limit the angle at which photons enter",
            "explanation": "Angle is the collimator's job. Check again what the window selects."
          },
          "option:rtg-2026:s-mn:aula-06:i1:c": {
            "label": "Rotate the heads around the patient",
            "explanation": "Rotation is the equipment's movement in SPECT. Review the window's function."
          },
          "option:rtg-2026:s-mn:aula-06:i1:d": {
            "label": "Reject photons that lost energy",
            "explanation": "Yes. It selects the right range and removes scattered photons. Today you'll see how it's tested."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: What does SPECT do that planar scintigraphy, fixed at a single angle, doesn't?",
        "help": "Compare what the detector head does in each case.",
        "feedback": {
          "correct": "Yes. The heads rotate, collect projections, and the computer reconstructs the distribution in three dimensions.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What does SPECT do that planar scintigraphy, fixed at a single angle, doesn't?",
        "options": {
          "option:rtg-2026:s-mn:aula-06:i2:a": {
            "label": "Reconstructs in 3D from many angles",
            "explanation": "Yes. The heads rotate, collect projections, and the computer reconstructs the distribution in three dimensions."
          },
          "option:rtg-2026:s-mn:aula-06:i2:b": {
            "label": "Emits a beam that passes through the patient",
            "explanation": "The camera still only detects, even while rotating. Review what emits."
          },
          "option:rtg-2026:s-mn:aula-06:i2:c": {
            "label": "Skips the radiopharmaceutical, using only rotation",
            "explanation": "With no material in the body, there is no signal to detect. Check again where the image comes from."
          },
          "option:rtg-2026:s-mn:aula-06:i2:d": {
            "label": "Removes the collimator and the whole signal chain",
            "explanation": "The chain is the same; what changes is collecting at many angles. Review the concept."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each quality test to the question it answers.",
        "help": "One of the tests only makes sense for equipment that rotates. Start with that one.",
        "feedback": {
          "correct": "Right. Knowing each test's question helps you understand what a bad result is telling you.",
          "incorrect": "Review the concept: read the test's name and look for the question that uses the same idea: field, energy, room, or rotation."
        },
        "prompt": "Match each quality test to the question it answers.",
        "pairs": {
          "pair:rtg-2026:s-mn:aula-06:i3:1": {
            "left": "Uniformity",
            "right": "Is the response the same across the field of view?"
          },
          "pair:rtg-2026:s-mn:aula-06:i3:2": {
            "left": "Energy window",
            "right": "Is it centered for the radionuclide in use?"
          },
          "pair:rtg-2026:s-mn:aula-06:i3:3": {
            "left": "Background radiation",
            "right": "What are the room's counts?"
          },
          "pair:rtg-2026:s-mn:aula-06:i3:4": {
            "left": "Center of rotation",
            "right": "Is the SPECT rotation aligned?"
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do with this result?",
        "help": "Think about who needs to know the result before the schedule starts.",
        "feedback": {
          "correct": "Yes. The result stays as it appeared, and the team and the radiation safety officer decide the next steps.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do with this result?",
        "context": "Before the first patient in the simulation, the uniformity test screen shows a result outside the tolerance recorded on the log sheet. Caio stepped out to answer a call, and the front desk has already said the schedule is running late. A fellow student mentions that the test passed yesterday.",
        "options": {
          "option:rtg-2026:s-mn:aula-06:i4:a": {
            "label": "Repeat the test until it passes and record only the last one",
            "explanation": "Keeping only the best one erases what the team needs to see. Review what to do when a test fails."
          },
          "option:rtg-2026:s-mn:aula-06:i4:b": {
            "label": "Adjust the reference value to accept today's result",
            "explanation": "Changing the reference hides the failure and isn't your decision. Check again what to do."
          },
          "option:rtg-2026:s-mn:aula-06:i4:c": {
            "label": "Stop, record what you saw, and tell the team now",
            "explanation": "Yes. The result stays as it appeared, and the team and the radiation safety officer decide the next steps."
          },
          "option:rtg-2026:s-mn:aula-06:i4:d": {
            "label": "Proceed with the schedule, since yesterday's result still counts",
            "explanation": "Yesterday's result doesn't vouch for today's camera. Review what to do when a test fails."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What is the right course of action?",
        "help": "Compare this with what you'd do with the gamma camera.",
        "feedback": {
          "correct": "Yes. The rule is the same for all equipment: out of tolerance, stop, record what you saw, and report it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What is the right course of action?",
        "context": "In the simulated lab, the dose calibrator's log sheet shows a repeatability tolerance of plus or minus 5%. Today's reading with the reference source fell outside that range. You are shadowing the coworker in charge, who left the room for a few minutes.",
        "options": {
          "option:rtg-2026:s-mn:aula-06:i5:a": {
            "label": "Correct the math in your head and keep using it",
            "explanation": "Compensating on your own hides the problem. Review what to do with an out-of-tolerance result."
          },
          "option:rtg-2026:s-mn:aula-06:i5:b": {
            "label": "Record the value closest to the range, to avoid delays",
            "explanation": "That changes the record, and the record must show what happened. Check the course of action again."
          },
          "option:rtg-2026:s-mn:aula-06:i5:c": {
            "label": "Use another calibrator and don't tell anyone",
            "explanation": "The problem would still be there for the next use. Review who needs to know."
          },
          "option:rtg-2026:s-mn:aula-06:i5:d": {
            "label": "Don't use it; report to the coworker and the safety officer",
            "explanation": "Yes. The rule is the same for all equipment: out of tolerance, stop, record what you saw, and report it."
          }
        }
      },
      "step:rtg-2026:s-mn:aula-06:fecho": {
        "kind": "presentation",
        "title": "Tests Are Meant to Be Heard",
        "body": "Now you can say what each test asks, when the department's program calls for it, and what to do when the answer comes back bad: stop, record, and report.",
        "dialogue": {
          "lines": [
            {
              "text": "A test out of range is the equipment warning us. We listen and pass it on."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-mn:aula-07": {
      "step:rtg-2026:s-mn:aula-07:abertura": {
        "kind": "presentation",
        "title": "PET/CT and SPECT/CT",
        "body": "Today you'll explain what CT does in hybrid exams and recognize what can misalign the two series.",
        "dialogue": {
          "setting": "PET/CT room, during preparation",
          "lines": [
            {
              "text": "If PET already shows the signal, why do a CT with it? Isn't that extra radiation for no reason?"
            },
            {
              "text": "Without it, this image has nothing to stand on. And look at the uptake room: whoever has been in there for half an hour barely talks or moves."
            },
            {
              "text": "Two questions for today: what does CT do here, and what happens if the two series don't line up?"
            }
          ]
        }
      },
      "step:rtg-2026:s-mn:aula-07:conceito": {
        "kind": "presentation",
        "title": "Two Series, One Alignment",
        "body": "In PET, each positron meets an electron; the two annihilate and produce two gamma photons traveling in opposite directions, which the detectors record. In hybrid exams, CT does two jobs: attenuation correction and anatomical localization. The two series must line up: the department tests coregistration. Breathing can misalign them; metal, such as an implant, pacemaker, or chemotherapy catheter, can cause artifacts in the correction. For FDG PET, there is usually a 30- to 60-minute rest, avoiding movement and talking; the CT takes under 2 minutes and the PET, 20 to 30. Raised arms reduce truncation, when the body extends beyond the smaller CT field.",
        "keyPoints": [
          "CT corrects for attenuation and places the signal in the anatomy.",
          "Breathing and metal can disrupt the hybrid exam.",
          "Saw misalignment or heard about metal? Tell the team."
        ]
      },
      "interaction:rtg-2026:s-mn:aula-07:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the previous lesson: what do the SPECT heads collect as they rotate around the patient?",
        "help": "Recall what the computer needs to reconstruct a volume.",
        "feedback": {
          "correct": "Yes. The computer then reconstructs them in 3D. Today a CT joins that same session.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the previous lesson: what do the SPECT heads collect as they rotate around the patient?",
        "options": {
          "option:rtg-2026:s-mn:aula-07:i1:a": {
            "label": "Projections at many angles",
            "explanation": "Yes. The computer then reconstructs them in 3D. Today a CT joins that same session."
          },
          "option:rtg-2026:s-mn:aula-07:i1:b": {
            "label": "CT images of the patient",
            "explanation": "CT is another modality; the SPECT detector records what the material emits. Review what the rotation makes it possible to get."
          },
          "option:rtg-2026:s-mn:aula-07:i1:c": {
            "label": "X-rays coming from the crystal itself",
            "explanation": "The crystal doesn't emit x-rays. Check again what reaches it."
          },
          "option:rtg-2026:s-mn:aula-07:i1:d": {
            "label": "New doses of radiopharmaceutical",
            "explanation": "The camera doesn't administer anything. Review the role of rotation in SPECT."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-07:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put what happens before PET records an event in the order taught in this lesson.",
        "help": "What PET detects isn't the positron itself.",
        "feedback": {
          "correct": "That's the path: from the positron to annihilation, and from there to the two photons the detectors record.",
          "incorrect": "Check again: without meeting the electron there's no annihilation, and without it there's no photon pair."
        },
        "prompt": "Put what happens before PET records an event in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:s-mn:aula-07:i2:5": "The detectors record both photons",
          "item:rtg-2026:s-mn:aula-07:i2:4": "Two gamma photons travel in opposite directions",
          "item:rtg-2026:s-mn:aula-07:i2:2": "The positron meets an electron",
          "item:rtg-2026:s-mn:aula-07:i2:1": "The radionuclide emits a positron",
          "item:rtg-2026:s-mn:aula-07:i2:3": "The two annihilate"
        }
      },
      "interaction:rtg-2026:s-mn:aula-07:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each hybrid exam term to what it means.",
        "help": "One of the terms only comes up when the body doesn't fit in the field.",
        "feedback": {
          "correct": "Right. Two terms are CT functions; the other two are about how the series fit together, or don't.",
          "incorrect": "Review the concept: separate what CT does from what can go wrong when fitting the series together."
        },
        "prompt": "Match each hybrid exam term to what it means.",
        "pairs": {
          "pair:rtg-2026:s-mn:aula-07:i3:1": {
            "left": "Attenuation correction",
            "right": "CT provides the basis for adjusting the PET or SPECT signal"
          },
          "pair:rtg-2026:s-mn:aula-07:i3:2": {
            "left": "Anatomical localization",
            "right": "Places the signal in the structures seen on CT"
          },
          "pair:rtg-2026:s-mn:aula-07:i3:3": {
            "left": "Coregistration",
            "right": "Matching up the images from the two modalities"
          },
          "pair:rtg-2026:s-mn:aula-07:i3:4": {
            "left": "Truncation",
            "right": "Part of the body falls outside the smaller CT field"
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-07:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do with this information?",
        "help": "Ask who needs this information and until when it can still help.",
        "feedback": {
          "correct": "Yes. A pacemaker is information the team needs beforehand, and the decision on what to do is theirs.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do with this information?",
        "context": "Mr. Jorge is already lying down for the simulated PET/CT. While you adjust the sheet, he says, \"Oh, and I've had a pacemaker for two years. I think I forgot to mention it.\" The form says nothing about it, and Caio is in the control room.",
        "options": {
          "option:rtg-2026:s-mn:aula-07:i4:a": {
            "label": "Continue, since metal only matters in MRI",
            "explanation": "Metal can matter here too: it can affect the CT and the attenuation correction. Review the concept."
          },
          "option:rtg-2026:s-mn:aula-07:i4:b": {
            "label": "Note it for the team to read after acquisition",
            "explanation": "After acquisition, the information no longer helps with preparation. Review when the team needs to know."
          },
          "option:rtg-2026:s-mn:aula-07:i4:c": {
            "label": "Tell Caio now, before acquisition starts",
            "explanation": "Yes. A pacemaker is information the team needs beforehand, and the decision on what to do is theirs."
          },
          "option:rtg-2026:s-mn:aula-07:i4:d": {
            "label": "Ask the model and decide if the metal is too small to matter",
            "explanation": "Judging the size of the metal isn't your decision. Check again who this information goes to."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-07:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What is the right course of action?",
        "help": "Remember that you don't need to know the cause to act well.",
        "feedback": {
          "correct": "Yes. The team assesses the cause and decides the next step, including while the patient is still nearby.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What is the right course of action?",
        "context": "On a simulated SPECT/CT display, you notice that the SPECT series looks shifted relative to the CT. The fictional patient has already gotten off the table and is heading to the changing room. You have no way of knowing the cause.",
        "options": {
          "option:rtg-2026:s-mn:aula-07:i5:a": {
            "label": "Drag the series on screen until the two line up",
            "explanation": "Moving the series hides what happened and isn't your task. Review what to do when in doubt."
          },
          "option:rtg-2026:s-mn:aula-07:i5:b": {
            "label": "Describe what you saw and tell the team right away",
            "explanation": "Yes. The team assesses the cause and decides the next step, including while the patient is still nearby."
          },
          "option:rtg-2026:s-mn:aula-07:i5:c": {
            "label": "Tell the patient the exam failed and must be repeated",
            "explanation": "Communicating results or repeats isn't your part. Check again who decides."
          },
          "option:rtg-2026:s-mn:aula-07:i5:d": {
            "label": "Delete the series and set up a new acquisition yourself",
            "explanation": "Deleting destroys the evidence, and repeating an exam is the team's decision. Review the course of action."
          }
        }
      },
      "step:rtg-2026:s-mn:aula-07:fecho": {
        "kind": "presentation",
        "title": "Two Series, One Story",
        "body": "Now you can explain why CT accompanies PET or SPECT, what can misalign the series, and what to bring to the team without trying to fix it on screen.",
        "dialogue": {
          "lines": [
            {
              "text": "In a hybrid exam, the CT here works for the other series: it corrects and localizes."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-mn:aula-08": {
      "step:rtg-2026:s-mn:aula-08:abertura": {
        "kind": "presentation",
        "title": "Traceability: Finding the Failure",
        "body": "Today you'll compare fictional records, pinpoint the step where the process failed, and bring the finding to the team.",
        "dialogue": {
          "setting": "Records desk in the simulated department",
          "lines": [
            {
              "text": "Today you won't see any patients. You'll read two fictional records and tell me where the path broke down."
            },
            {
              "text": "What if I find a blank field? Can't I just fill in what would have been right?"
            },
            {
              "text": "A record says what happened, not what should have happened. Hold on to that difference."
            }
          ]
        }
      },
      "step:rtg-2026:s-mn:aula-08:conceito": {
        "kind": "presentation",
        "title": "Every Step Leaves a Trail",
        "body": "Each step leaves a record, in order: package inspection; camera quality tests, with date, result, and person responsible; radiopharmaceutical quality control, before administration; prescribed and administered activity, with patient identification; waste, with dates and sign-off. To find the failure, look for the first step with no record, out of order, or with a mismatched value. If you suspect the wrong patient, wrong organ, or an activity other than the one prescribed, you don't correct anything: describe it and tell the team and the radiation safety officer. Department leadership and the team investigate, document, and inform the patient and physician, and a significant event goes to the regulator under local rules.",
        "keyPoints": [
          "A record tells what happened, not what should have happened.",
          "Look for the first step with no record, out of order, or mismatched.",
          "The student points it out; those responsible investigate and document."
        ]
      },
      "interaction:rtg-2026:s-mn:aula-08:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the lesson on the path: what check does the authorized professional do right before administering the radiopharmaceutical?",
        "help": "Think about what must be correct about the material and about the person.",
        "feedback": {
          "correct": "Yes. It's the check that ties together the material, the prescription, and the person. Today you'll look for it in the records.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the lesson on the path: what check does the authorized professional do right before administering the radiopharmaceutical?",
        "options": {
          "option:rtg-2026:s-mn:aula-08:i1:a": {
            "label": "Collimator, crystal, and photomultiplier tubes",
            "explanation": "Those are camera components. Review the step that comes right before administration."
          },
          "option:rtg-2026:s-mn:aula-08:i1:b": {
            "label": "Front desk time and type of companion",
            "explanation": "These details don't ensure the right material goes to the right person. Check the path again."
          },
          "option:rtg-2026:s-mn:aula-08:i1:c": {
            "label": "Quality control, prescription, and identity",
            "explanation": "Yes. It's the check that ties together the material, the prescription, and the person. Today you'll look for it in the records."
          },
          "option:rtg-2026:s-mn:aula-08:i1:d": {
            "label": "Waste location, dates, and supervisor sign-off",
            "explanation": "That's the waste record, at the end of the path. Review what comes before administration."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-08:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the workflow records in the order taught in this lesson.",
        "help": "Ask what needs to be recorded before any administration takes place.",
        "feedback": {
          "correct": "That's the lesson's order: from the material that arrives to the waste that stays in storage. Reading in this order helps you find the first break.",
          "incorrect": "Review the concept: start with what arrives at the department and end with what's left over. The patient appears after the checks."
        },
        "prompt": "Put the workflow records in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:s-mn:aula-08:i2:4": "Prescribed and administered activity, with identification",
          "item:rtg-2026:s-mn:aula-08:i2:5": "Waste, with dates and sign-off",
          "item:rtg-2026:s-mn:aula-08:i2:1": "Package inspection",
          "item:rtg-2026:s-mn:aula-08:i2:2": "Camera quality tests",
          "item:rtg-2026:s-mn:aula-08:i2:3": "Radiopharmaceutical quality control"
        }
      },
      "interaction:rtg-2026:s-mn:aula-08:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Compare the findings in the fictional records and match each one to the step where the record failed.",
        "help": "Look for the word in the finding that points to the moment on the path.",
        "feedback": {
          "correct": "Right. Naming the step makes the report useful: the team knows exactly where to look.",
          "incorrect": "Review the concept: read the finding and ask at what point on the path that information should have been recorded."
        },
        "prompt": "Compare the findings in the fictional records and match each one to the step where the record failed.",
        "pairs": {
          "pair:rtg-2026:s-mn:aula-08:i3:1": {
            "left": "Dented box, with no note at all",
            "right": "Package inspection"
          },
          "pair:rtg-2026:s-mn:aula-08:i3:2": {
            "left": "Today's uniformity with no date or person responsible",
            "right": "Camera quality tests"
          },
          "pair:rtg-2026:s-mn:aula-08:i3:3": {
            "left": "Administered activity left blank",
            "right": "Administration record"
          },
          "pair:rtg-2026:s-mn:aula-08:i3:4": {
            "left": "Container with no storage date",
            "right": "Waste record"
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-08:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do the two of you do now?",
        "help": "Think about what happens to the investigation if the paperwork changes before it starts.",
        "feedback": {
          "correct": "Yes. A suspected wrong patient is investigated by those responsible for the department, and the record stays as it is.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do the two of you do now?",
        "context": "On a fictional record, the syringe is logged under Ms. Marta's name, but the patient who just left the administration room is wearing a wristband with a different name. On the same sheet, there's a blank field that could be used to fix the name. Duda looks at you.",
        "options": {
          "option:rtg-2026:s-mn:aula-08:i4:a": {
            "label": "Change the name on the record to match the wristband",
            "explanation": "Correcting it on your own erases the trail of a possibly serious event. Review what the student does."
          },
          "option:rtg-2026:s-mn:aula-08:i4:b": {
            "label": "Stop, describe it, and call the team and the safety officer",
            "explanation": "Yes. A suspected wrong patient is investigated by those responsible for the department, and the record stays as it is."
          },
          "option:rtg-2026:s-mn:aula-08:i4:c": {
            "label": "Find the patient and ask them to come back so you can check",
            "explanation": "Approaching the patient like this, on your own, bypasses the team. Check again who takes the lead."
          },
          "option:rtg-2026:s-mn:aula-08:i4:d": {
            "label": "Wait until the end of the shift, since it may just be a mix-up",
            "explanation": "A wrong patient is a failure that needs an immediate response. Review the lesson's course of action."
          }
        }
      },
      "interaction:rtg-2026:s-mn:aula-08:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which record shows the process failure, and what do you do?",
        "help": "Read the times on both records and compare them with the order taught.",
        "feedback": {
          "correct": "Yes. Quality control must be done and recorded before administration. You point out the finding without touching the paperwork.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which record shows the process failure, and what do you do?",
        "context": "Two fictional records sit side by side. Record A: radiopharmaceutical quality control logged at 7:50 a.m. and administration at 8:20 a.m. Record B: administration at 8:10 a.m. and radiopharmaceutical quality control logged at 9 a.m. Both have identification and activity filled in.",
        "options": {
          "option:rtg-2026:s-mn:aula-08:i5:a": {
            "label": "Record A: 30 minutes is a long gap; redo the times",
            "explanation": "The problem isn't the gap between the times, and redoing times means altering a record. Review the order taught."
          },
          "option:rtg-2026:s-mn:aula-08:i5:b": {
            "label": "Both: times can't be recorded; erase them",
            "explanation": "The time is part of the trail, and erasing is never the answer. Check again what to compare."
          },
          "option:rtg-2026:s-mn:aula-08:i5:c": {
            "label": "Neither: having both entries on the sheet is enough",
            "explanation": "Having both entries isn't enough: order matters here. Review what comes before administration."
          },
          "option:rtg-2026:s-mn:aula-08:i5:d": {
            "label": "Record B: QC after administration; bring it to the team",
            "explanation": "Yes. Quality control must be done and recorded before administration. You point out the finding without touching the paperwork."
          }
        }
      },
      "step:rtg-2026:s-mn:aula-08:fecho": {
        "kind": "presentation",
        "title": "Whoever Points It Out Also Protects",
        "body": "Now you can read a record in the order of the path, find the first failure, and bring the finding to the team without changing anything that's written.",
        "dialogue": {
          "lines": [
            {
              "text": "Finding the break is work for someone who pays attention. Fixing the paperwork isn't."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:s-mn:aula-01:c1": {
      "prompt": "In a teaching example, a fictional lab sample has a 30-minute half-life. After 1 hour, what fraction of the initial activity is left, from decay alone?",
      "options": {
        "option:rtg-2026:s-mn:aula-01:c1:a": "Half of the activity",
        "option:rtg-2026:s-mn:aula-01:c1:b": "One quarter of the activity",
        "option:rtg-2026:s-mn:aula-01:c1:c": "One eighth of the activity",
        "option:rtg-2026:s-mn:aula-01:c1:d": "No activity at all"
      },
      "feedback": {
        "correct": "Yes. One hour holds two half-lives: half of a half is one quarter.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-mn:aula-01:c2": {
      "prompt": "Why does the cell's water come into the explanation of radiation damage?",
      "options": {
        "option:rtg-2026:s-mn:aula-01:c2:a": "It shields the DNA and cancels the ionization",
        "option:rtg-2026:s-mn:aula-01:c2:b": "It collects the radionuclide in the nucleus",
        "option:rtg-2026:s-mn:aula-01:c2:c": "Radiation forms highly reactive radicals in it",
        "option:rtg-2026:s-mn:aula-01:c2:d": "It emits the gamma rays that reach the camera"
      },
      "feedback": {
        "correct": "Yes. Free radicals formed in water can break bonds in the DNA strand: that is indirect action.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-mn:aula-02:c1": {
      "prompt": "Before administration, the authorized professional checks a set of items. Which set matches the lesson?",
      "options": {
        "option:rtg-2026:s-mn:aula-02:c1:a": "Quality control, prescription, and identification",
        "option:rtg-2026:s-mn:aula-02:c1:b": "Vial weight, syringe brand, and label color",
        "option:rtg-2026:s-mn:aula-02:c1:c": "Collimator, energy window, and background radiation",
        "option:rtg-2026:s-mn:aula-02:c1:d": "Waiting room, companion, and appointment time"
      },
      "feedback": {
        "correct": "Yes. These three items are checked by the person administering, before administration.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-mn:aula-02:c2": {
      "prompt": "Which instrument is used to assay the radiopharmaceutical's activity before it is given to the patient?",
      "options": {
        "option:rtg-2026:s-mn:aula-02:c2:a": "The surface contamination survey meter",
        "option:rtg-2026:s-mn:aula-02:c2:b": "The personal dosimeter worn on the chest",
        "option:rtg-2026:s-mn:aula-02:c2:c": "The gamma camera, during acquisition",
        "option:rtg-2026:s-mn:aula-02:c2:d": "The department's dose calibrator"
      },
      "feedback": {
        "correct": "Yes. Activity is assayed beforehand in the dose calibrator, using the proper geometry.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-mn:aula-03:c1": {
      "prompt": "A photon scattered in the body and reaches the camera with less energy than expected. What does the energy window do with it?",
      "options": {
        "option:rtg-2026:s-mn:aula-03:c1:a": "Restores the missing energy",
        "option:rtg-2026:s-mn:aula-03:c1:b": "Changes its angle so it can enter",
        "option:rtg-2026:s-mn:aula-03:c1:c": "Rejects that event from the image",
        "option:rtg-2026:s-mn:aula-03:c1:d": "Adds the event to another photon"
      },
      "feedback": {
        "correct": "Yes. The energy window removes photons that lost energy in scatter.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-mn:aula-03:c2": {
      "prompt": "Duda asks why not all photons reach the crystal, if the patient emits in every direction. What is the explanation?",
      "options": {
        "option:rtg-2026:s-mn:aula-03:c2:a": "The collimator blocks those outside the angle",
        "option:rtg-2026:s-mn:aula-03:c2:b": "The photomultiplier tubes absorb the photons",
        "option:rtg-2026:s-mn:aula-03:c2:c": "The energy window acts before the collimator",
        "option:rtg-2026:s-mn:aula-03:c2:d": "The crystal sends the photons back to the patient"
      },
      "feedback": {
        "correct": "Yes. The collimator restricts entry angles; that is the trade-off it imposes on sensitivity.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-mn:aula-04:c1": {
      "prompt": "A fellow student asks when body, clothing, and surfaces that may be contaminated are monitored. What did the lesson teach?",
      "options": {
        "option:rtg-2026:s-mn:aula-04:c1:a": "After the spill has been confirmed",
        "option:rtg-2026:s-mn:aula-04:c1:b": "At year's end, when the report is due",
        "option:rtg-2026:s-mn:aula-04:c1:c": "When the personal dosimeter is swapped",
        "option:rtg-2026:s-mn:aula-04:c1:d": "Routinely, and whenever it's suspected"
      },
      "feedback": {
        "correct": "Yes. Monitoring is systematic, on the schedule the department sets, and also happens whenever contamination is suspected, with a record.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-mn:aula-04:c2": {
      "prompt": "A waste container label shows the contents and the radionuclide. What other information taught in this lesson should appear on it?",
      "options": {
        "option:rtg-2026:s-mn:aula-04:c2:a": "Storage date and expected release date",
        "option:rtg-2026:s-mn:aula-04:c2:b": "Phone number of the molybdenum-99 supplier",
        "option:rtg-2026:s-mn:aula-04:c2:c": "Brand of gloves used in the procedure",
        "option:rtg-2026:s-mn:aula-04:c2:d": "Name of the student who watched the disposal"
      },
      "feedback": {
        "correct": "Yes. The dates make it possible to track storage time until the expected release.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-mn:aula-05:c1": {
      "prompt": "Mr. Jorge, with PET scheduled for 9 a.m., tells you at 8 a.m. that he had coffee with sugar first thing this morning. What do you do?",
      "options": {
        "option:rtg-2026:s-mn:aula-05:c1:a": "Tell him a little sugar won't change anything",
        "option:rtg-2026:s-mn:aula-05:c1:b": "Cancel the exam and reschedule it for tomorrow",
        "option:rtg-2026:s-mn:aula-05:c1:c": "Write it down and tell the team first",
        "option:rtg-2026:s-mn:aula-05:c1:d": "Ask for a one-hour wait and say nothing"
      },
      "feedback": {
        "correct": "Yes. Eating or drinking something caloric can change where the material goes, and the team decides what to do.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-mn:aula-05:c2": {
      "prompt": "During acquisition, the camera moves down very close to a patient's face, and they say they're short of breath from fear. How do you act, in the simulation?",
      "options": {
        "option:rtg-2026:s-mn:aula-05:c2:a": "Ask them to hang on, since it's almost over",
        "option:rtg-2026:s-mn:aula-05:c2:b": "Move the camera away with your own hands",
        "option:rtg-2026:s-mn:aula-05:c2:c": "Tell them to get up and walk out",
        "option:rtg-2026:s-mn:aula-05:c2:d": "Tell the imaging professional now and stay nearby"
      },
      "feedback": {
        "correct": "Yes. The person running the exam needs to know about fear of enclosed spaces, to support the patient and adjust with the team.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-mn:aula-06:c1": {
      "prompt": "Why can't today's uniformity test be skipped because yesterday's test passed?",
      "options": {
        "option:rtg-2026:s-mn:aula-06:c1:a": "It shows today's status; the department's program sets when",
        "option:rtg-2026:s-mn:aula-06:c1:b": "Yesterday's result counts as long as nobody complains about the exam",
        "option:rtg-2026:s-mn:aula-06:c1:c": "Each imaging professional on duty decides alone what to test and when",
        "option:rtg-2026:s-mn:aula-06:c1:d": "Repeating the test only delays the day's schedule"
      },
      "feedback": {
        "correct": "Yes. The test checks the equipment's status at that moment, and the department's quality assurance program defines when it's done.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-mn:aula-06:c2": {
      "prompt": "After a repair on the camera, who determines which relevant tests must be done before it returns to routine use?",
      "options": {
        "option:rtg-2026:s-mn:aula-06:c2:a": "The student who shadowed the service technician",
        "option:rtg-2026:s-mn:aula-06:c2:b": "The front desk, based on how full the day's schedule is",
        "option:rtg-2026:s-mn:aula-06:c2:c": "The medical physicist, under the department's program",
        "option:rtg-2026:s-mn:aula-06:c2:d": "The manufacturer, without telling the department anything"
      },
      "feedback": {
        "correct": "Yes. After a repair or suspected malfunction, the medical physicist, under the department's quality program, determines the relevant tests.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-mn:aula-07:c1": {
      "prompt": "Why does the patient's breathing concern anyone assisting with a PET/CT exam?",
      "options": {
        "option:rtg-2026:s-mn:aula-07:c1:a": "It makes the radiopharmaceutical leave through the lungs",
        "option:rtg-2026:s-mn:aula-07:c1:b": "It makes the CT tube stop rotating instantly",
        "option:rtg-2026:s-mn:aula-07:c1:c": "It cuts the photons' energy in half",
        "option:rtg-2026:s-mn:aula-07:c1:d": "It can misalign the exam's two series"
      },
      "feedback": {
        "correct": "Yes. Respiratory motion can cause misalignment between the CT and PET slices.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-mn:aula-07:c2": {
      "prompt": "The CT field is smaller than the PET field. Why does the patient usually keep their arms raised for PET/CT?",
      "options": {
        "option:rtg-2026:s-mn:aula-07:c2:a": "To shorten the wait for uptake",
        "option:rtg-2026:s-mn:aula-07:c2:b": "To reduce truncation in the image",
        "option:rtg-2026:s-mn:aula-07:c2:c": "To lower background radiation in the room",
        "option:rtg-2026:s-mn:aula-07:c2:d": "So the material leaves the body sooner"
      },
      "feedback": {
        "correct": "Yes. With the arms raised, fewer body parts fall outside the smaller CT field. The department's protocol defines the position.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-mn:aula-08:c1": {
      "prompt": "On a fictional record, there's a prescription and identification, but the administered activity is blank, and the exam is already over. What is the right course of action?",
      "options": {
        "option:rtg-2026:s-mn:aula-08:c1:a": "Point out the blank field to the team and don't fill it in",
        "option:rtg-2026:s-mn:aula-08:c1:b": "Copy the prescribed value into the field to close the record",
        "option:rtg-2026:s-mn:aula-08:c1:c": "Estimate the value and pencil it in until someone checks",
        "option:rtg-2026:s-mn:aula-08:c1:d": "Leave it as is, since records aren't a student's job"
      },
      "feedback": {
        "correct": "Yes. The gap is information for the team, and whoever is responsible for the record decides what to do with it.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-mn:aula-08:c2": {
      "prompt": "When a medical exposure differs from what was intended, who is responsible for the investigation, according to the lesson?",
      "options": {
        "option:rtg-2026:s-mn:aula-08:c2:a": "The carrier that delivered the material",
        "option:rtg-2026:s-mn:aula-08:c2:b": "The student who found the discrepancy",
        "option:rtg-2026:s-mn:aula-08:c2:c": "Department leadership and the team",
        "option:rtg-2026:s-mn:aula-08:c2:d": "The front desk, when confirming the day's schedule"
      },
      "feedback": {
        "correct": "Yes. They investigate, document, prevent a recurrence, and inform the patient and the physician.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:s-mn:aula-01": {
      "hook": "Complete the sentence: with each half-life, the material's activity drops…",
      "guided": {
        "prompt": "A teaching sample starts with 100 units of activity. How much is left after exactly one half-life?",
        "options": {
          "option:rtg-2026:s-mn:aula-01:rg:a": "25 units",
          "option:rtg-2026:s-mn:aula-01:rg:b": "75 units",
          "option:rtg-2026:s-mn:aula-01:rg:c": "90 units",
          "option:rtg-2026:s-mn:aula-01:rg:d": "50 units"
        },
        "feedback": {
          "correct": "Yes. One half-life cuts activity in half: from 100 to 50.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A physics text says iodine-131 has a half-life of 8 days. In a lab sample, outside any patient care, what fraction of the activity is left after 24 days?",
        "options": {
          "option:rtg-2026:s-mn:aula-01:rt:a": "One eighth",
          "option:rtg-2026:s-mn:aula-01:rt:b": "One third",
          "option:rtg-2026:s-mn:aula-01:rt:c": "One quarter",
          "option:rtg-2026:s-mn:aula-01:rt:d": "One half"
        },
        "feedback": {
          "correct": "Yes. Twenty-four days hold three 8-day half-lives: one half, one quarter, one eighth.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-mn:aula-02": {
      "hook": "Complete the sentence: technetium-99m leaves the generator by elution, using…",
      "guided": {
        "prompt": "How is technetium-99m removed from the generator when the department needs it?",
        "options": {
          "option:rtg-2026:s-mn:aula-02:rg:a": "A saline solution washes it out",
          "option:rtg-2026:s-mn:aula-02:rg:b": "A cyclotron separates it from molybdenum",
          "option:rtg-2026:s-mn:aula-02:rg:c": "The vial is heated until it evaporates",
          "option:rtg-2026:s-mn:aula-02:rg:d": "The molybdenum is filtered by the collimator"
        },
        "feedback": {
          "correct": "Yes. Elution uses saline solution to remove the technetium-99m formed in the generator.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "On a busy shift, a fellow student suggests, \"I'll split this dose to get ahead. I'll just follow what I saw yesterday.\" What does the lesson support?",
        "options": {
          "option:rtg-2026:s-mn:aula-02:rt:a": "It's fine, as long as another student watches",
          "option:rtg-2026:s-mn:aula-02:rt:b": "Only trained, authorized staff handle sources",
          "option:rtg-2026:s-mn:aula-02:rt:c": "It's fine if the shift is really running late",
          "option:rtg-2026:s-mn:aula-02:rt:d": "It's fine if they wear gloves and a long lab coat"
        },
        "feedback": {
          "correct": "Yes. The department must ensure that only trained, authorized staff handle sources. Tell the team about the suggestion.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-mn:aula-03": {
      "hook": "Complete the sentence: in the gamma camera, the crystal converts the photon's energy into…",
      "guided": {
        "prompt": "In which gamma camera component does the photon's energy become light?",
        "options": {
          "option:rtg-2026:s-mn:aula-03:rg:a": "The parallel-hole collimator",
          "option:rtg-2026:s-mn:aula-03:rg:b": "The energy window",
          "option:rtg-2026:s-mn:aula-03:rg:c": "The scintillation crystal",
          "option:rtg-2026:s-mn:aula-03:rg:d": "The patient exam table"
        },
        "feedback": {
          "correct": "Yes. The scintillation crystal converts absorbed energy into light.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In the periodic survey, the radiation safety officer wants to know how much radiation there is at a spot in the room where sources are stored. Which instrument answers that question?",
        "options": {
          "option:rtg-2026:s-mn:aula-03:rt:a": "The dose calibrator",
          "option:rtg-2026:s-mn:aula-03:rt:b": "The dose rate meter",
          "option:rtg-2026:s-mn:aula-03:rt:c": "The gamma camera's crystal",
          "option:rtg-2026:s-mn:aula-03:rt:d": "The camera's collimator"
        },
        "feedback": {
          "correct": "Yes. The radiation survey uses this type of meter to measure radiation in work areas.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-mn:aula-04": {
      "hook": "Complete the sentence: a drop where it shouldn't be is cleaned up by…",
      "guided": {
        "prompt": "In a simulation, there is a drop on the floor of the administration room. Who takes care of cleanup?",
        "options": {
          "option:rtg-2026:s-mn:aula-04:rg:a": "Whoever saw it first, to save time",
          "option:rtg-2026:s-mn:aula-04:rg:b": "The building's general cleaning crew",
          "option:rtg-2026:s-mn:aula-04:rg:c": "The student, wearing disposable gloves",
          "option:rtg-2026:s-mn:aula-04:rg:d": "Trained staff, with the safety officer"
        },
        "feedback": {
          "correct": "Yes. Cleanup and surveying belong to trained staff, according to the department's plan.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A fellow student says, \"This glove touched technetium-99m, but the half-life is short. I can toss it in the regular trash because it'll be gone anyway.\" What does the lesson support?",
        "options": {
          "option:rtg-2026:s-mn:aula-04:rt:a": "It's fine if they wait six hours first",
          "option:rtg-2026:s-mn:aula-04:rt:b": "It's fine, because a short half-life needs no control",
          "option:rtg-2026:s-mn:aula-04:rt:c": "Disposal follows the plan; tell the team",
          "option:rtg-2026:s-mn:aula-04:rt:d": "It's fine if they note it on their own sheet"
        },
        "feedback": {
          "correct": "Yes. Segregation, storage time, and release follow the department's procedure, not an individual decision.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-mn:aula-05": {
      "hook": "Complete the sentence: for breastfeeding and pregnancy, the student gathers the information and…",
      "guided": {
        "prompt": "While filling out the form, a patient says she is breastfeeding her three-month-old. What is your part in this?",
        "options": {
          "option:rtg-2026:s-mn:aula-05:rg:a": "Pass it to the team, which instructs her",
          "option:rtg-2026:s-mn:aula-05:rg:b": "Tell her how many days to pause breastfeeding",
          "option:rtg-2026:s-mn:aula-05:rg:c": "Tell her to pump and store milk now",
          "option:rtg-2026:s-mn:aula-05:rg:d": "Not note it, since breastfeeding changes nothing"
        },
        "feedback": {
          "correct": "Yes. The department must instruct the breastfeeding patient in writing and verbally, before, during, and after the procedure.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Mr. Jorge arrives for his scintigraphy scan wearing a watch and a silver chain. Before he enters the room, what do you explain to him, in the simulation?",
        "options": {
          "option:rtg-2026:s-mn:aula-05:rt:a": "That metal only matters in MRI",
          "option:rtg-2026:s-mn:aula-05:rt:b": "That he can keep everything on if he stays still",
          "option:rtg-2026:s-mn:aula-05:rt:c": "That accessories come off, since they can interfere",
          "option:rtg-2026:s-mn:aula-05:rt:d": "That the exam must be postponed to another day"
        },
        "feedback": {
          "correct": "Yes. Jewelry and accessories are usually removed because they can interfere with the exam. Follow the department's protocol.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-mn:aula-06": {
      "hook": "Complete the sentence: we don't adjust an out-of-tolerance result; we stop, record, and…",
      "guided": {
        "prompt": "In the simulation, today's energy window test comes out of range. What do you do?",
        "options": {
          "option:rtg-2026:s-mn:aula-06:rg:a": "Tell the team and the radiation safety officer",
          "option:rtg-2026:s-mn:aula-06:rg:b": "Change the range on the screen so the test passes",
          "option:rtg-2026:s-mn:aula-06:rg:c": "Ignore it, since another test passed today",
          "option:rtg-2026:s-mn:aula-06:rg:d": "Wait until the schedule ends to mention it"
        },
        "feedback": {
          "correct": "Yes. After stopping and recording what you saw, the information goes to the people who decide.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Today the department will use a radionuclide different from the usual one. What does the energy window test need to verify in this case?",
        "options": {
          "option:rtg-2026:s-mn:aula-06:rt:a": "Whether the patient has been fasting longer",
          "option:rtg-2026:s-mn:aula-06:rt:b": "Whether the collimator in use is undamaged",
          "option:rtg-2026:s-mn:aula-06:rt:c": "Whether the room has less background radiation",
          "option:rtg-2026:s-mn:aula-06:rt:d": "Whether the window is centered for this material"
        },
        "feedback": {
          "correct": "Yes. The window is checked for every radionuclide used in routine work.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-mn:aula-07": {
      "hook": "Complete the sentence: in annihilation, the two photons leave in…",
      "guided": {
        "prompt": "How do the two gamma photons leave after the positron and electron annihilate?",
        "options": {
          "option:rtg-2026:s-mn:aula-07:rg:a": "In the same direction, one behind the other",
          "option:rtg-2026:s-mn:aula-07:rg:b": "In opposite directions, at the same time",
          "option:rtg-2026:s-mn:aula-07:rg:c": "At a right angle, one to each side",
          "option:rtg-2026:s-mn:aula-07:rg:d": "In any direction, with no relationship"
        },
        "feedback": {
          "correct": "Yes. The pair leaves in opposite directions, and the PET detectors record those photons.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A fellow student asks what the CT is for in SPECT/CT, since scintigraphy alone also produces images. What do you answer?",
        "options": {
          "option:rtg-2026:s-mn:aula-07:rt:a": "It's used to administer the material",
          "option:rtg-2026:s-mn:aula-07:rt:b": "It's used to rotate the SPECT detector heads",
          "option:rtg-2026:s-mn:aula-07:rt:c": "It corrects attenuation and localizes the signal",
          "option:rtg-2026:s-mn:aula-07:rt:d": "It replaces SPECT entirely"
        },
        "feedback": {
          "correct": "Yes. CT provides the basis for attenuation correction and places the signal in the anatomy.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-mn:aula-08": {
      "hook": "Complete the sentence: when a record is missing, the student doesn't fill it in; instead, they…",
      "guided": {
        "prompt": "On a fictional record, today's surface monitoring isn't there. What do you do?",
        "options": {
          "option:rtg-2026:s-mn:aula-08:rg:a": "Write \"no contamination\" to bring it up to date",
          "option:rtg-2026:s-mn:aula-08:rg:b": "Copy yesterday's result over to today",
          "option:rtg-2026:s-mn:aula-08:rg:c": "Do the survey yourself and fill in the field",
          "option:rtg-2026:s-mn:aula-08:rg:d": "Point out the gap to the team and fill in nothing"
        },
        "feedback": {
          "correct": "Yes. The gap is a finding: you describe it and take it to whoever is responsible for monitoring.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In the fictional waste log, two containers have the same date, but one of them doesn't list the radionuclide. What does the comparison show, and what do you do?",
        "options": {
          "option:rtg-2026:s-mn:aula-08:rt:a": "Nothing serious: the matching date lets you infer it",
          "option:rtg-2026:s-mn:aula-08:rt:b": "A waste detail is missing; point it out to the team",
          "option:rtg-2026:s-mn:aula-08:rt:c": "A detail is missing; copy it from the next container",
          "option:rtg-2026:s-mn:aula-08:rt:d": "There's an extra container; take it for disposal"
        },
        "feedback": {
          "correct": "Yes. The radionuclide is part of the record, and the gap goes to whoever is responsible for it, without you filling it in.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
