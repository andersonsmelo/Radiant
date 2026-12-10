// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_S_RT_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:s-rt",
  "unitId": "unit:rtg-2026:s-rt",
  "contentVersion": "rtg-2026-s-rt-v1",
  "locale": "en-US",
  "materialSha256": "e381a15a8a5d5379864bbdbe2d1a7580322279a62f8c9e296142d33e52428062",
  "presentation": {
    "title": "Radiation Therapy Deep Dive",
    "description": "Patient, team, physics, equipment, positioning, CT simulation, planning terms, and checks to spot discrepancies and report them to the team in supervised simulation.",
    "unitTitle": "Radiation Therapy Deep Dive",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Radiation Therapy Deep Dive."
    }
  },
  "activities": {
    "activity:rtg-2026:s-rt:aula-01": {
      "step:rtg-2026:s-rt:aula-01:abertura": {
        "kind": "presentation",
        "title": "Patient and Team",
        "body": "Today you will learn who does what in the radiation therapy department and who should hear what a patient reports.",
        "dialogue": {
          "setting": "Radiation therapy department reception",
          "lines": [
            {
              "text": "This is my first session. Can my daughter come into the room with me?",
              "name": "Ms. Marta"
            },
            {
              "text": "Prof. Lia, I froze up. I don't know what I can answer and what belongs to the team."
            },
            {
              "text": "Start here: who does what in this department, and what changes when the question comes from the patient?"
            }
          ]
        }
      },
      "step:rtg-2026:s-rt:aula-01:conceito": {
        "kind": "presentation",
        "title": "Each role covers a part of care",
        "body": "In radiation therapy, the radiation oncologist consults with the patient and prescribes the treatment type and schedule. Medical physics calculates the dose and oversees equipment quality control. Radiation therapists position the patient and operate the machine. Nursing guides supportive care, such as skin care. With the beam on, only the patient remains in the treatment room while the team monitors and speaks with them from the control room via camera and intercom. As a student, you never evaluate or minimize what a patient shares. For any symptom, outcome question, or plan to miss sessions: listen, pause, and inform the team.",
        "keyPoints": [
          "Prescribing, calculating, and positioning are separate roles.",
          "The patient stays alone in the room, seen and heard from the control room.",
          "Any patient report goes to the team in the patient's own words."
        ]
      },
      "interaction:rtg-2026:s-rt:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Recalling Unit M13: what is the role of radiation in radiation therapy?",
        "help": "Think about the difference between radiation used to image and radiation used to treat.",
        "feedback": {
          "correct": "Right. Here ionizing radiation is the treatment: it destroys tumor cells or keeps them from multiplying.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Recalling Unit M13: what is the role of radiation in radiation therapy?",
        "options": {
          "option:rtg-2026:s-rt:aula-01:i1:a": {
            "label": "To form the image sent for the radiology report",
            "explanation": "That describes radiation in diagnostic imaging. Revisit the difference between radiation used to see and radiation used to treat."
          },
          "option:rtg-2026:s-rt:aula-01:i1:b": {
            "label": "To mark the skin to guide daily alignment",
            "explanation": "Skin marks are made with ink or tattoos, not with the treatment beam. Check the purpose of the beam again."
          },
          "option:rtg-2026:s-rt:aula-01:i1:c": {
            "label": "To act directly on tumor cells themselves",
            "explanation": "Right. Here ionizing radiation is the treatment: it destroys tumor cells or keeps them from multiplying."
          },
          "option:rtg-2026:s-rt:aula-01:i1:d": {
            "label": "To measure how much the tumor changed in size",
            "explanation": "Measuring changes in tumor size is not the job of the treatment beam. Revisit what the radiation does to cells."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each radiation therapy team role to what it does.",
        "help": "Look for the action verb that describes each role before matching the pairs.",
        "feedback": {
          "correct": "Defining, calculating, positioning, and guiding: knowing these roles tells you who should receive each question.",
          "incorrect": "Revisit the concept and look for the key action verb of each role. Pay close attention to who calculates and who operates."
        },
        "prompt": "Match each radiation therapy team role to what it does.",
        "pairs": {
          "pair:rtg-2026:s-rt:aula-01:i2:1": {
            "left": "Radiation oncologist",
            "right": "Consults and defines the type and schedule of treatment"
          },
          "pair:rtg-2026:s-rt:aula-01:i2:2": {
            "left": "Medical physics",
            "right": "Calculates the dose and oversees equipment quality control"
          },
          "pair:rtg-2026:s-rt:aula-01:i2:3": {
            "left": "Radiation therapist",
            "right": "Positions the patient and operates the treatment machine"
          },
          "pair:rtg-2026:s-rt:aula-01:i2:4": {
            "left": "Nursing",
            "right": "Guides supportive patient care, such as skin care"
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do in response to her request?",
        "help": "Separate stating the room rule from addressing her fear, and think about who leads the session.",
        "feedback": {
          "correct": "Right. The rule applies, and her fear deserves attention from whoever leads the session: the therapist explains how she is seen and heard.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do in response to her request?",
        "context": "At the treatment room door, Ms. Marta asks, \"Can my daughter stay inside with me? I'm afraid of being alone.\" The radiation therapist is finishing couch prep, and you are observing as a student.",
        "options": {
          "option:rtg-2026:s-rt:aula-01:i3:a": {
            "label": "Say her daughter can come in until the beam turns on",
            "explanation": "With the beam on, only the patient stays in the room, and who enters beforehand is the radiation therapist's call. Revisit the room rule."
          },
          "option:rtg-2026:s-rt:aula-01:i3:b": {
            "label": "Say only the patient stays and call the therapist",
            "explanation": "Right. The rule applies, and her fear deserves attention from whoever leads the session: the therapist explains how she is seen and heard."
          },
          "option:rtg-2026:s-rt:aula-01:i3:c": {
            "label": "Say the fear will pass and she just needs to lie still",
            "explanation": "Minimizing her fear leaves the patient without support. Check again who should hear what she shared."
          },
          "option:rtg-2026:s-rt:aula-01:i3:d": {
            "label": "Bring her daughter to the control room to watch",
            "explanation": "Bringing someone into the control room is not a student's decision. Revisit who runs the session and call that person."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What is your action right now?",
        "help": "Ask yourself who needs this information and at what moment.",
        "feedback": {
          "correct": "Right. You do not judge the symptom: you pause, relay the report as stated, and let the team decide what to do.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What is your action right now?",
        "context": "Mr. Jorge is already on the treatment couch. While the radiation therapist checks the chart, he whispers to you, \"Since yesterday I've had a strange dizziness, but don't tell anyone or they'll stop my treatment.\"",
        "options": {
          "option:rtg-2026:s-rt:aula-01:i4:a": {
            "label": "Keep his secret, since he asked and it is quick",
            "explanation": "Withholding the report leaves the team without vital information about the patient. Revisit: reported symptoms go to the team."
          },
          "option:rtg-2026:s-rt:aula-01:i4:b": {
            "label": "Tell him dizziness is common and reassure him",
            "explanation": "That is evaluating a symptom, which is outside a student's role. Revisit the right action when a patient reports a symptom."
          },
          "option:rtg-2026:s-rt:aula-01:i4:c": {
            "label": "Write it down to tell the team after your shift",
            "explanation": "Waiting until the end of the shift delivers the information after treatment. Check again when the team needs to know."
          },
          "option:rtg-2026:s-rt:aula-01:i4:d": {
            "label": "Alert the therapist now using his exact words",
            "explanation": "Right. You do not judge the symptom: you pause, relay the report as stated, and let the team decide what to do."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the hallway, another patient asks you, \"After all of this, I'm going to be cured, right?\" Which response respects your role?",
        "help": "Separate listening with empathy from making promises about outcomes.",
        "feedback": {
          "correct": "Right. You listen without making promises, and any discussion of outcomes belongs to the physician overseeing her treatment.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the hallway, another patient asks you, \"After all of this, I'm going to be cured, right?\" Which response respects your role?",
        "options": {
          "option:rtg-2026:s-rt:aula-01:i5:a": {
            "label": "Listen and refer her to the radiation oncologist",
            "explanation": "Right. You listen without making promises, and any discussion of outcomes belongs to the physician overseeing her treatment."
          },
          "option:rtg-2026:s-rt:aula-01:i5:b": {
            "label": "Reassure her that yes, she will, to lift her spirits",
            "explanation": "Promising an outcome is outside a student's role and may not hold true. Revisit who should receive that question."
          },
          "option:rtg-2026:s-rt:aula-01:i5:c": {
            "label": "Explain what usually happens in cases like hers",
            "explanation": "Discussing expected outcomes is giving a prognosis, which is not your role. Check again what to do with her question."
          },
          "option:rtg-2026:s-rt:aula-01:i5:d": {
            "label": "Say you cannot talk about it and keep walking",
            "explanation": "Walking away leaves the patient feeling dismissed. Revisit the rule: listen and bring the question to the team."
          }
        }
      },
      "step:rtg-2026:s-rt:aula-01:fecho": {
        "kind": "presentation",
        "title": "You know who should hear it",
        "body": "You can now explain what each team role does and bring what a patient shares to the team without evaluating, minimizing, or making promises.",
        "dialogue": {
          "lines": [
            {
              "text": "Listening well is real work, too. What you hear only helps when it reaches the people who can act."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-rt:aula-02": {
      "step:rtg-2026:s-rt:aula-02:abertura": {
        "kind": "presentation",
        "title": "Physics, Radiobiology, and Protection",
        "body": "Today you will learn to order beam production, name the five Rs, and recognize treatment room safety barriers.",
        "dialogue": {
          "setting": "Hallway outside the linear accelerator vault",
          "lines": [
            {
              "text": "That wall is super thick. Why is it built like that?"
            },
            {
              "text": "This beam is high-energy. And the door is part of the safety system, not just a regular door."
            },
            {
              "text": "Let's trace the path: where does this beam come from, what does it do in the cell, and what protects everyone outside?"
            }
          ]
        }
      },
      "step:rtg-2026:s-rt:aula-02:conceito": {
        "kind": "presentation",
        "title": "From waveguide to vault door",
        "body": "In a linear accelerator, microwaves accelerate electrons down a waveguide. Striking a heavy-metal target produces high-energy x-rays, and the beam exits shaped to the target. Radiation damages DNA, including through reactive radicals formed from water. The five Rs name biological factors in the response to fractionated treatment. Protection layers multiple barriers: lead and concrete walls, a control room outside, a door interlock, and emergency stop buttons. Triggering a safety device stops irradiation immediately, and restart happens only from the console. With a sealed source, it retracts into the shielded head, including during a power outage.",
        "keyPoints": [
          "Repair: fixing DNA damage. Redistribution: shifting into a more sensitive cell-cycle phase.",
          "Repopulation: cell growth between fractions. Reoxygenation: more oxygen raises sensitivity. Radiosensitivity: response varies.",
          "Open door or pressed stop button: irradiation stops immediately."
        ]
      },
      "interaction:rtg-2026:s-rt:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Recalling Unit M13: in external beam radiation therapy, where is the radiation source located?",
        "help": "Think about the name of the modality: external relative to whom?",
        "feedback": {
          "correct": "Right. In external beam therapy the machine stays away from the patient, and today you see how it generates the beam.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Recalling Unit M13: in external beam radiation therapy, where is the radiation source located?",
        "options": {
          "option:rtg-2026:s-rt:aula-02:i1:a": {
            "label": "Inside the patient, who received a radiopharmaceutical",
            "explanation": "That describes nuclear medicine. Revisit how the machine and the patient are arranged in external beam radiation therapy."
          },
          "option:rtg-2026:s-rt:aula-02:i1:b": {
            "label": "In the machine, positioned away from the patient",
            "explanation": "Right. In external beam therapy the machine stays away from the patient, and today you see how it generates the beam."
          },
          "option:rtg-2026:s-rt:aula-02:i1:c": {
            "label": "In the alignment marks placed on the patient's skin",
            "explanation": "Skin marks only guide positioning and do not emit radiation. Check again where the beam originates."
          },
          "option:rtg-2026:s-rt:aula-02:i1:d": {
            "label": "In applicators placed directly against the tumor",
            "explanation": "Applicators placed in contact with the target belong to brachytherapy. Revisit how external beam therapy works."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the steps of x-ray beam production in a linear accelerator in the order taught in this lesson.",
        "help": "Find the step where the electron stops being the main particle in motion.",
        "feedback": {
          "correct": "That is the chain: microwave energy accelerates electrons, the target produces x-rays, and the beam leaves shaped.",
          "incorrect": "Check again: x-rays exist only after electrons hit the target, and shaping the beam comes last."
        },
        "prompt": "Put the steps of x-ray beam production in a linear accelerator in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:s-rt:aula-02:i2:4": "High-energy x-rays are produced",
          "item:rtg-2026:s-rt:aula-02:i2:1": "Microwaves enter the waveguide",
          "item:rtg-2026:s-rt:aula-02:i2:2": "Electrons are accelerated",
          "item:rtg-2026:s-rt:aula-02:i2:3": "Electrons strike the heavy-metal target",
          "item:rtg-2026:s-rt:aula-02:i2:5": "Beam is shaped as it exits the machine"
        }
      },
      "interaction:rtg-2026:s-rt:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each of these radiobiology Rs to what it names.",
        "help": "Look at the root of each word: it already points to the biological process.",
        "feedback": {
          "correct": "That is the vocabulary. It names biological factors without prescribing any dose.",
          "incorrect": "Revisit the key points: each R points to its meaning right in its name. Start with the one you are sure of."
        },
        "prompt": "Match each of these radiobiology Rs to what it names.",
        "pairs": {
          "pair:rtg-2026:s-rt:aula-02:i3:1": {
            "left": "Repair",
            "right": "Ability to fix damage to DNA"
          },
          "pair:rtg-2026:s-rt:aula-02:i3:2": {
            "left": "Redistribution",
            "right": "Cells shift into a more sensitive phase of the cycle"
          },
          "pair:rtg-2026:s-rt:aula-02:i3:3": {
            "left": "Repopulation",
            "right": "Cell proliferation between treatment fractions"
          },
          "pair:rtg-2026:s-rt:aula-02:i3:4": {
            "left": "Reoxygenation",
            "right": "Greater sensitivity in well-oxygenated tissue"
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you answer her?",
        "help": "Think about what the door interlock is for and who controls the session.",
        "feedback": {
          "correct": "Right. Whoever leads the session decides when the door opens. The notebook can wait, and a safety stop is never a shortcut.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you answer her?",
        "context": "Duda left her notebook inside the treatment room. The radiation therapist has already closed the door, and treatment is about to start. She asks, \"Can I pop it open real quick? If it opens, the machine stops on its own anyway.\"",
        "options": {
          "option:rtg-2026:s-rt:aula-02:i4:a": {
            "label": "Open it, since the door interlock handles everything",
            "explanation": "The interlock stops irradiation if the door opens, but it is not a routine doorway. Revisit who controls room access."
          },
          "option:rtg-2026:s-rt:aula-02:i4:b": {
            "label": "Slip in quickly before the therapist notices",
            "explanation": "Entering without the radiation therapist knowing removes the core safety check. Check again who to tell about the notebook."
          },
          "option:rtg-2026:s-rt:aula-02:i4:c": {
            "label": "Leave the door shut and tell the therapist",
            "explanation": "Right. Whoever leads the session decides when the door opens. The notebook can wait, and a safety stop is never a shortcut."
          },
          "option:rtg-2026:s-rt:aula-02:i4:d": {
            "label": "Wait until the beam turns on, then open the door",
            "explanation": "Opening the door during beam-on interrupts the patient's treatment, and restart requires the console. Revisit the door's role."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: During a tour, you see a sealed-source teletherapy vault. The building loses power during treatment. What must happen to the source?",
        "help": "Think about where the unit's shielding keeps the source when the beam is off.",
        "feedback": {
          "correct": "Right. Without power, the source retracts into the shielded head and only emerges from console restart, just as door interlocks and stop buttons halt irradiation.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "During a tour, you see a sealed-source teletherapy vault. The building loses power during treatment. What must happen to the source?",
        "options": {
          "option:rtg-2026:s-rt:aula-02:i5:a": {
            "label": "Stay exposed until the scheduled fraction finishes",
            "explanation": "The source cannot stay exposed during a power outage. Revisit what the shielded head is designed to do."
          },
          "option:rtg-2026:s-rt:aula-02:i5:b": {
            "label": "Be carried out of the room by on-duty staff",
            "explanation": "Nobody carries the source away during an outage. Check again where it returns automatically."
          },
          "option:rtg-2026:s-rt:aula-02:i5:c": {
            "label": "Be covered with a mobile shield inside the vault",
            "explanation": "Built-in protection does not rely on a mobile shield. Revisit where the source stays shielded."
          },
          "option:rtg-2026:s-rt:aula-02:i5:d": {
            "label": "Retract completely back into the shielded head",
            "explanation": "Right. Without power, the source retracts into the shielded head and only emerges from console restart, just as door interlocks and stop buttons halt irradiation."
          }
        }
      },
      "step:rtg-2026:s-rt:aula-02:fecho": {
        "kind": "presentation",
        "title": "Beam, cell, and barriers",
        "body": "You can now order beam production, name the five Rs as radiobiology vocabulary, and explain what happens when a safety device is triggered.",
        "dialogue": {
          "lines": [
            {
              "text": "The door stops the beam, sure. What keeps the room safe is everyone respecting the door."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-rt:aula-03": {
      "step:rtg-2026:s-rt:aula-03:abertura": {
        "kind": "presentation",
        "title": "Equipment and Modalities",
        "body": "Today you will learn to name linear accelerator parts and distinguish teletherapy from brachytherapy.",
        "dialogue": {
          "setting": "Guided tour of the treatment rooms",
          "lines": [
            {
              "text": "In this room there's a huge arm that rotates. In the next one, a box connected to catheters. Both are radiation therapy."
            },
            {
              "text": "How do I explain which is which to someone without getting tangled up?"
            },
            {
              "text": "Good question. Where is the radiation source relative to the patient in each room?"
            }
          ]
        }
      },
      "step:rtg-2026:s-rt:aula-03:conceito": {
        "kind": "presentation",
        "title": "Away from the patient or next to the tumor",
        "body": "In external beam therapy (teletherapy), the machine stays away from the patient. On a linear accelerator, the gantry rotates around the patient, the multileaf collimator in the head shapes the beam, and the couch moves while lasers aid alignment. Teletherapy can also use a sealed source in a shielded head. In brachytherapy, the source sits inside or next to the tumor. For high-dose-rate treatment, a remote afterloader stores an iridium-192 source and sends it into placed catheters while the patient stays alone, seen and heard by the team. After a temporary implant, the source is removed and the patient emits no radiation.",
        "keyPoints": [
          "Gantry rotates, multileaf collimator shapes, couch and lasers align.",
          "Teletherapy: at a distance. Brachytherapy: inside or next to the tumor.",
          "The treatment card lists unit, day, and time. If the schedule disagrees, call the team."
        ]
      },
      "interaction:rtg-2026:s-rt:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the previous lesson: what produces the x-rays inside a linear accelerator?",
        "help": "Go back to the moment when the electron hits something heavy.",
        "feedback": {
          "correct": "Right. Accelerated electrons strike a heavy-metal target, generating high-energy x-rays.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the previous lesson: what produces the x-rays inside a linear accelerator?",
        "options": {
          "option:rtg-2026:s-rt:aula-03:i1:a": {
            "label": "The gantry rotating around the patient",
            "explanation": "Rotation changes the beam direction without producing x-rays. Revisit the production chain from the last lesson."
          },
          "option:rtg-2026:s-rt:aula-03:i1:b": {
            "label": "The collimator leaves opening inside the head",
            "explanation": "The collimator shapes a beam that already exists. Check again where the x-rays are produced."
          },
          "option:rtg-2026:s-rt:aula-03:i1:c": {
            "label": "The alignment lasers mounted in the room",
            "explanation": "Lasers only assist with patient positioning. Revisit what happens after the waveguide."
          },
          "option:rtg-2026:s-rt:aula-03:i1:d": {
            "label": "Accelerated electrons striking a target",
            "explanation": "Right. Accelerated electrons strike a heavy-metal target, generating high-energy x-rays."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each part of the linear accelerator room to what it does.",
        "help": "Separate what acts on the beam from what acts on patient position.",
        "feedback": {
          "correct": "Each part has a clear verb: rotate, shape, move, and align.",
          "incorrect": "Revisit the concept: two parts act on the beam, and two act on patient positioning."
        },
        "prompt": "Match each part of the linear accelerator room to what it does.",
        "pairs": {
          "pair:rtg-2026:s-rt:aula-03:i2:1": {
            "left": "Gantry",
            "right": "Rotates around the patient, changing beam direction"
          },
          "pair:rtg-2026:s-rt:aula-03:i2:2": {
            "left": "Multileaf collimator",
            "right": "Shapes the beam to match the planned field"
          },
          "pair:rtg-2026:s-rt:aula-03:i2:3": {
            "left": "Treatment couch",
            "right": "Moves up, down, and side to side"
          },
          "pair:rtg-2026:s-rt:aula-03:i2:4": {
            "left": "Alignment lasers",
            "right": "Help verify patient alignment on the couch"
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A classmate says, \"After temporary-implant brachytherapy, the patient keeps emitting radiation at home.\" What does this lesson support?",
        "help": "Think about what the word temporary tells you about the source.",
        "feedback": {
          "correct": "Right. Once a temporary implant ends, the source is removed and the patient does not give off radiation to others.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A classmate says, \"After temporary-implant brachytherapy, the patient keeps emitting radiation at home.\" What does this lesson support?",
        "options": {
          "option:rtg-2026:s-rt:aula-03:i3:a": {
            "label": "She must stay isolated at home for months",
            "explanation": "No isolation is needed after a temporary implant because the source is gone. Revisit what happens at the end."
          },
          "option:rtg-2026:s-rt:aula-03:i3:b": {
            "label": "The source is removed and she emits no radiation",
            "explanation": "Right. Once a temporary implant ends, the source is removed and the patient does not give off radiation to others."
          },
          "option:rtg-2026:s-rt:aula-03:i3:c": {
            "label": "Only department staff may be near her afterward",
            "explanation": "No such restriction applies once the source has been removed. Check the end of treatment again."
          },
          "option:rtg-2026:s-rt:aula-03:i3:d": {
            "label": "The source stays inside until its activity decays",
            "explanation": "The word temporary already tells you the opposite: the source does not stay behind. Revisit the concept."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do about this mismatch between card and schedule?",
        "help": "Ask yourself whether you have any way to know which of the two records is right.",
        "feedback": {
          "correct": "Right. The two records disagree, and choosing between them is not your call: pause and bring both to the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do about this mismatch between card and schedule?",
        "context": "Mr. Jorge shows his treatment card, which lists Unit 2. Today's schedule places him on Unit 1, and he is already standing up to walk to the room. The card lists the site, unit, physician, day, and time for each patient.",
        "options": {
          "option:rtg-2026:s-rt:aula-03:i4:a": {
            "label": "Ask him to wait and alert the therapist to the mismatch",
            "explanation": "Right. The two records disagree, and choosing between them is not your call: pause and bring both to the team."
          },
          "option:rtg-2026:s-rt:aula-03:i4:b": {
            "label": "Walk him to Unit 1 because the schedule is newer",
            "explanation": "You cannot know which record is more current, and picking one is not your role. Revisit what to do with a discrepancy."
          },
          "option:rtg-2026:s-rt:aula-03:i4:c": {
            "label": "Walk him to Unit 2 because he holds the card",
            "explanation": "Being carried by the patient does not make the card the correct reference. Check again who resolves the mismatch."
          },
          "option:rtg-2026:s-rt:aula-03:i4:d": {
            "label": "Rewrite the card so it matches today's schedule",
            "explanation": "Changing the card hides the discrepancy from the team. Revisit: show both records without editing either one."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Based on what you learned, what equipment is this?",
        "help": "The catheters tell you where the source will sit relative to the tumor.",
        "feedback": {
          "correct": "Right. That unit stores the source and sends it into catheters already placed in the patient.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Based on what you learned, what equipment is this?",
        "context": "While visiting another facility, you step into a room without a gantry. A unit connects by tubes to catheters, and a peer there tells you it stores an iridium-192 source.",
        "options": {
          "option:rtg-2026:s-rt:aula-03:i5:a": {
            "label": "A low-energy linear accelerator",
            "explanation": "A linear accelerator produces a beam with electrons and does not store an iridium source. Revisit each modality."
          },
          "option:rtg-2026:s-rt:aula-03:i5:b": {
            "label": "A radiation therapy CT simulator",
            "explanation": "A CT simulator acquires planning images and does not send a source into catheters. Check the unit's role again."
          },
          "option:rtg-2026:s-rt:aula-03:i5:c": {
            "label": "A brachytherapy remote afterloader",
            "explanation": "Right. That unit stores the source and sends it into catheters already placed in the patient."
          },
          "option:rtg-2026:s-rt:aula-03:i5:d": {
            "label": "A shielded teletherapy treatment head",
            "explanation": "A teletherapy head stays at a distance from the patient without catheters. Revisit the concept."
          }
        }
      },
      "step:rtg-2026:s-rt:aula-03:fecho": {
        "kind": "presentation",
        "title": "Two rooms, one question",
        "body": "You can now name the linear accelerator parts, state where the source sits in each modality, and recognize that a card-and-schedule mismatch belongs to the team.",
        "dialogue": {
          "lines": [
            {
              "text": "When you're unsure about a room, come back to one question: where is the source relative to the patient?"
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-rt:aula-04": {
      "step:rtg-2026:s-rt:aula-04:abertura": {
        "kind": "presentation",
        "title": "Positioning and Immobilization",
        "body": "Today you will learn how treatment positioning is reproduced and what to do when something does not match on the couch.",
        "dialogue": {
          "setting": "Treatment room, before the patient enters",
          "lines": [
            {
              "text": "The goal here is the exact same position every day. Truly identical, not just close enough."
            },
            {
              "text": "Is this mask supposed to be this snug? It feels like it fits every little curve of my face.",
              "name": "Mr. Jorge"
            },
            {
              "text": "And what if it doesn't fit right one day? Do I adjust it, or how does that work?"
            }
          ]
        }
      },
      "step:rtg-2026:s-rt:aula-04:conceito": {
        "kind": "presentation",
        "title": "Reproducing the exact same position",
        "body": "Radiation therapy repeats the exact same position at every session. During CT simulation, the team records it: a mask or mold limits movement, small tattoos or ink marks mark the skin, and setup photos serve as references. Tattoos are permanent. Ink marks fade, so patients preserve them until treatment ends. On treatment day, in this lesson's order, the radiation therapist verifies patient identity, places the same immobilization devices, aligns skin marks with the lasers, and confirms the patient can stay still. Faded mark, poor mask fit, wrong accessory, or an unsustainable position: never adapt or redo it. Pause and report to the team.",
        "keyPoints": [
          "Immobilization devices, marks, lasers, and photos enable reproducibility.",
          "Tattoos are permanent; ink marks fade and must be preserved.",
          "Anything that disagrees on the couch goes to the team without student adjustments."
        ]
      },
      "interaction:rtg-2026:s-rt:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Recalling Unit M13: what are a mask or body mold used for during treatment delivery?",
        "help": "Think about what changes if the patient shifts out of position.",
        "feedback": {
          "correct": "Right. Today you see how these devices help reproduce the exact same position day after day.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Recalling Unit M13: what are a mask or body mold used for during treatment delivery?",
        "options": {
          "option:rtg-2026:s-rt:aula-04:i1:a": {
            "label": "To limit patient movement on the couch",
            "explanation": "Right. Today you see how these devices help reproduce the exact same position day after day."
          },
          "option:rtg-2026:s-rt:aula-04:i1:b": {
            "label": "To shield the face from the radiation beam",
            "explanation": "Immobilization devices are not shielding. Revisit what happens if the patient moves."
          },
          "option:rtg-2026:s-rt:aula-04:i1:c": {
            "label": "To acquire the daily reference image",
            "explanation": "Images come from the CT simulator or imaging system, not from the mask. Check its role again."
          },
          "option:rtg-2026:s-rt:aula-04:i1:d": {
            "label": "To display the daily dose to medical physics",
            "explanation": "A mask neither measures nor displays dose. Revisit why it is used."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Order the steps you observe the radiation therapist perform at the couch, in the sequence taught here.",
        "help": "Ask what would make no sense to align before completing an earlier step.",
        "feedback": {
          "correct": "Who they are, with what devices, aligned where, and whether they can hold it: that is the taught sequence.",
          "incorrect": "Revisit the concept: identity comes first, then immobilization, then alignment, and finally confirming comfort and stillness."
        },
        "prompt": "Order the steps you observe the radiation therapist perform at the couch, in the sequence taught here.",
        "items": {
          "item:rtg-2026:s-rt:aula-04:i2:2": "Place the same immobilization devices from simulation",
          "item:rtg-2026:s-rt:aula-04:i2:4": "Confirm the patient can hold still",
          "item:rtg-2026:s-rt:aula-04:i2:1": "Verify who the patient is",
          "item:rtg-2026:s-rt:aula-04:i2:3": "Align the skin marks with the room lasers"
        }
      },
      "interaction:rtg-2026:s-rt:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each positioning aid to what this lesson says about it.",
        "help": "Start with the two skin marks: which one lasts permanently?",
        "feedback": {
          "correct": "Each tool supports reproducibility in its own way, and all of them are documented during simulation.",
          "incorrect": "Revisit the concept: two skin marks last different lengths of time, and the other two aids hold or document the position."
        },
        "prompt": "Match each positioning aid to what this lesson says about it.",
        "pairs": {
          "pair:rtg-2026:s-rt:aula-04:i3:1": {
            "left": "Mask or mold",
            "right": "Limits movement of the body"
          },
          "pair:rtg-2026:s-rt:aula-04:i3:2": {
            "left": "Small tattoo",
            "right": "Permanent mark placed on the skin"
          },
          "pair:rtg-2026:s-rt:aula-04:i3:3": {
            "left": "Ink skin mark",
            "right": "Fades and must be preserved until treatment ends"
          },
          "pair:rtg-2026:s-rt:aula-04:i3:4": {
            "left": "Setup photo",
            "right": "Serves as a positioning reference for the team"
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do in response to Duda's suggestion?",
        "help": "Ask who can verify where the mark belongs and using which reference record.",
        "feedback": {
          "correct": "Right. The mark stays untouched, and the radiation therapist knows before proceeding. Only the team decides whether to remark.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do in response to Duda's suggestion?",
        "context": "On the couch, the ink mark on Ms. Marta's chest has almost faded away. Duda whispers, \"I remember where it was. We can trace over it with a pen before the therapist gets back.\"",
        "options": {
          "option:rtg-2026:s-rt:aula-04:i4:a": {
            "label": "Trace over the mark carefully along the faint line",
            "explanation": "Redrawing a mark alters the positioning reference without the team knowing. Revisit: never redo it, report to the team."
          },
          "option:rtg-2026:s-rt:aula-04:i4:b": {
            "label": "Have Duda trace it since she remembers the spot",
            "explanation": "Handing the task to another student creates the exact same problem. Check again who handles faded marks."
          },
          "option:rtg-2026:s-rt:aula-04:i4:c": {
            "label": "Leave it untouched and tell the therapist",
            "explanation": "Right. The mark stays untouched, and the radiation therapist knows before proceeding. Only the team decides whether to remark."
          },
          "option:rtg-2026:s-rt:aula-04:i4:d": {
            "label": "Leave it untouched and say nothing to avoid delay",
            "explanation": "Staying quiet leaves the team unaware of a change in the reference mark. Revisit what to do with what you spotted."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What is your action regarding the missing accessory?",
        "help": "Compare what is documented with what is in the room, and think about who resolves it.",
        "feedback": {
          "correct": "Right. Chart and room disagree, and the team resolves it. You describe the mismatch and wait.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What is your action regarding the missing accessory?",
        "context": "Mr. Jorge's treatment chart lists a knee support, and that support is missing from the room. Already lying down, he says, \"No worries, they didn't use it yesterday either, I think.\"",
        "options": {
          "option:rtg-2026:s-rt:aula-04:i5:a": {
            "label": "Grab a similar cushion from another room",
            "explanation": "Using a similar substitute is making your own adjustment to the documented setup. Revisit what to do when items disagree."
          },
          "option:rtg-2026:s-rt:aula-04:i5:b": {
            "label": "Go with what he recalls from yesterday",
            "explanation": "The patient cannot serve as the setup record, and he even says \"I think.\" Check again who resolves this."
          },
          "option:rtg-2026:s-rt:aula-04:i5:c": {
            "label": "Cross the support off the chart so it matches",
            "explanation": "Editing the chart erases the discrepancy, and the record is not yours to change. Revisit the right action."
          },
          "option:rtg-2026:s-rt:aula-04:i5:d": {
            "label": "Alert the therapist to the missing support",
            "explanation": "Right. Chart and room disagree, and the team resolves it. You describe the mismatch and wait."
          }
        }
      },
      "step:rtg-2026:s-rt:aula-04:fecho": {
        "kind": "presentation",
        "title": "The same every day",
        "body": "You can now explain how each tool helps reproduce positioning and report any mismatch in marks, accessories, or posture to the team without adapting anything yourself.",
        "dialogue": {
          "lines": [
            {
              "text": "Being sharp in the room means noticing what isn't identical and speaking up before beam-on."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-rt:aula-05": {
      "step:rtg-2026:s-rt:aula-05:abertura": {
        "kind": "presentation",
        "title": "Simulation, Localization, and Verification",
        "body": "Today you will learn to order daily verification and state who compares the images.",
        "dialogue": {
          "setting": "Linear accelerator control room",
          "lines": [
            {
              "text": "Look: two images overlaid on the monitor. They look pretty identical. Good to turn the beam on, right?"
            },
            {
              "text": "Hold on. Looking closely is great, but the person responsible for that match isn't the student on rotation."
            },
            {
              "text": "So tell me: where does each image come from, and who reviews them?"
            }
          ]
        }
      },
      "step:rtg-2026:s-rt:aula-05:conceito": {
        "kind": "presentation",
        "title": "From reference scan to daily setup image",
        "body": "CT simulation is acquired for planning in the treatment position and becomes the reference. Fiducial markers (marker seeds) help localize the target. On treatment day, in this lesson's order: the radiation therapist repositions with the same devices; therapists acquire the daily setup image; the team compares it with the reference (a U.S. guide cites physician and therapists; each facility defines responsibility); if needed, they reposition and repeat imaging; the therapist exits and delivers the beam from the console. Lung, liver, pancreas, and prostate tumors can move, so breath-hold may be used during imaging. You observe and report: never approve images or move the couch.",
        "keyPoints": [
          "CT simulation creates the reference. The daily setup image checks position.",
          "The team compares images per facility policy. Students observe and report.",
          "Spot a difference? State what you saw without drawing conclusions."
        ]
      },
      "interaction:rtg-2026:s-rt:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the previous lesson: why are photos taken during CT simulation?",
        "help": "Think about what the team needs to reproduce at every treatment session.",
        "feedback": {
          "correct": "Right. Today you see the other key reference created at simulation: the planning CT.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the previous lesson: why are photos taken during CT simulation?",
        "options": {
          "option:rtg-2026:s-rt:aula-05:i1:a": {
            "label": "To monitor changes in tumor size",
            "explanation": "An external photo does not track tumor size. Revisit what setup photos record."
          },
          "option:rtg-2026:s-rt:aula-05:i1:b": {
            "label": "To identify the patient on the final report",
            "explanation": "No radiology report is involved here. Check the purpose of setup photos again."
          },
          "option:rtg-2026:s-rt:aula-05:i1:c": {
            "label": "To serve as a positioning reference",
            "explanation": "Right. Today you see the other key reference created at simulation: the planning CT."
          },
          "option:rtg-2026:s-rt:aula-05:i1:d": {
            "label": "To give the patient a copy to take home",
            "explanation": "Setup photos are not patient keepsakes. Revisit why the team keeps them."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Order the daily treatment-day verification steps in the sequence taught in this lesson.",
        "help": "Find the step that depends on all the others and the one that starts the workflow.",
        "feedback": {
          "correct": "That is the lesson sequence. Beam-on comes after every check, with the radiation therapist outside the room.",
          "incorrect": "Revisit the concept: comparison requires the daily setup image first, and beam-on is always the final step."
        },
        "prompt": "Order the daily treatment-day verification steps in the sequence taught in this lesson.",
        "items": {
          "item:rtg-2026:s-rt:aula-05:i2:5": "Therapist exits and turns on the beam from the console",
          "item:rtg-2026:s-rt:aula-05:i2:2": "Acquire the daily setup image",
          "item:rtg-2026:s-rt:aula-05:i2:1": "Reposition using the same immobilization, marks, and lasers",
          "item:rtg-2026:s-rt:aula-05:i2:4": "Reposition and repeat imaging, if needed",
          "item:rtg-2026:s-rt:aula-05:i2:3": "Compare with the simulation reference image"
        }
      },
      "interaction:rtg-2026:s-rt:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each term to its role in this stage of treatment.",
        "help": "Start by separating what happens before treatment begins from what happens each day.",
        "feedback": {
          "correct": "Reference, verification, localization, and a breathing cue during imaging: each term has its own job.",
          "incorrect": "Revisit the concept. Two entries are images taken at different stages, and the other two support localization and acquisition."
        },
        "prompt": "Match each term to its role in this stage of treatment.",
        "pairs": {
          "pair:rtg-2026:s-rt:aula-05:i3:1": {
            "left": "CT simulation",
            "right": "Creates the planning reference in the treatment position"
          },
          "pair:rtg-2026:s-rt:aula-05:i3:2": {
            "left": "Daily setup image",
            "right": "Allows position verification right before beam-on"
          },
          "pair:rtg-2026:s-rt:aula-05:i3:3": {
            "left": "Fiducial marker",
            "right": "Helps localize the target on verification images"
          },
          "pair:rtg-2026:s-rt:aula-05:i3:4": {
            "left": "Breath-hold",
            "right": "May be requested while setup images are acquired"
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do before the therapist turns on the beam?",
        "help": "Separate two actions: comparing to approve versus stating what you noticed.",
        "feedback": {
          "correct": "Right. You draw no conclusions about the image: you state what you noticed, and comparison stays with whoever is responsible.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do before the therapist turns on the beam?",
        "context": "In the control room, Ms. Marta's daily setup image appears over the reference scan. To your eyes, one contour looks shifted. The radiation therapist is looking at another screen and says, \"Turning the beam on in a minute.\"",
        "options": {
          "option:rtg-2026:s-rt:aula-05:i4:a": {
            "label": "State what you saw now and ask them to check",
            "explanation": "Right. You draw no conclusions about the image: you state what you noticed, and comparison stays with whoever is responsible."
          },
          "option:rtg-2026:s-rt:aula-05:i4:b": {
            "label": "Shift the couch a few millimeters from the console",
            "explanation": "Moving the couch alters patient position without authorization. Revisit what a student does when spotting a difference."
          },
          "option:rtg-2026:s-rt:aula-05:i4:c": {
            "label": "Stay quiet since image review is not your role",
            "explanation": "Not approving images does not mean staying silent. Check again: reporting what you noticed is your role."
          },
          "option:rtg-2026:s-rt:aula-05:i4:d": {
            "label": "Tell the therapist the setup position looks approved",
            "explanation": "Students never approve setup images, and here you actually spotted a question. Revisit who compares the images."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A peer from the CT department asks whether a CT simulation is the same as a routine diagnostic CT. What do you answer?",
        "help": "Think about what happens to that scan right after it is acquired.",
        "feedback": {
          "correct": "Right. The difference lies in its purpose and position: it becomes the reference scan for treatment planning.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A peer from the CT department asks whether a CT simulation is the same as a routine diagnostic CT. What do you answer?",
        "options": {
          "option:rtg-2026:s-rt:aula-05:i5:a": {
            "label": "It is identical; only the exam order name differs",
            "explanation": "Both the purpose and the patient position differ. Revisit why CT simulation is performed."
          },
          "option:rtg-2026:s-rt:aula-05:i5:b": {
            "label": "It is a scan for the radiologist to measure tumor size",
            "explanation": "Simulation CT is not acquired for diagnostic follow-up. Check its purpose again."
          },
          "option:rtg-2026:s-rt:aula-05:i5:c": {
            "label": "It is performed without a patient, using only a phantom",
            "explanation": "The patient is on the table during simulation in the treatment position. Revisit the concept."
          },
          "option:rtg-2026:s-rt:aula-05:i5:d": {
            "label": "It is acquired for planning in the treatment position",
            "explanation": "Right. The difference lies in its purpose and position: it becomes the reference scan for treatment planning."
          }
        }
      },
      "step:rtg-2026:s-rt:aula-05:fecho": {
        "kind": "presentation",
        "title": "Observing is part of the work",
        "body": "You can now place CT simulation and daily setup imaging in context, order the verification workflow, and report what you noticed without approving images or moving the couch.",
        "dialogue": {
          "lines": [
            {
              "text": "A good observation can be as simple as: \"I noticed this contour here, could you take a look?\""
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-rt:aula-06": {
      "step:rtg-2026:s-rt:aula-06:abertura": {
        "kind": "presentation",
        "title": "Introduction to Planning and Dosimetry",
        "body": "Today you will learn treatment planning vocabulary and why each step exists, without performing any calculations.",
        "dialogue": {
          "setting": "Medical physics room during a guided visit",
          "lines": [
            {
              "text": "GTV, CTV, PTV... sounds like alphabet soup. Do I have to know how to build these plans?"
            },
            {
              "text": "Build them, no. But you'll hear those terms all day long, so it helps to know what people mean."
            },
            {
              "text": "So today's question is simpler: what does each name stand for?"
            }
          ]
        }
      },
      "step:rtg-2026:s-rt:aula-06:conceito": {
        "kind": "presentation",
        "title": "Names and purposes, without math",
        "body": "On the simulation CT, the tumor and normal structures are contoured. Medical physics creates or supervises the computerized plan, and a second person runs a double-check. In many facilities, a medical dosimetrist helps build the plan; for IMRT, physics verifies it on the machine with a phantom. Only then do treatments start. GTV is what is seen, felt, or shown on imaging. CTV adds a margin for microscopic disease. PTV adds a margin for uncertainties. An organ at risk is normal tissue whose sensitivity affects the plan. Dose is given in gray (Gy), divided into fractions. Never calculate patient doses.",
        "keyPoints": [
          "From GTV to PTV, each volume adds a margin for a specific reason.",
          "Every treatment plan passes a check before the first fraction.",
          "Conflicting numbers between records: show the team without choosing."
        ]
      },
      "interaction:rtg-2026:s-rt:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Recalling the first lesson of this unit: which role defines the treatment type and schedule?",
        "help": "Go back to the verb define in the first lesson.",
        "feedback": {
          "correct": "Right. Today you see how that prescription becomes a treatment plan with medical physics.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Recalling the first lesson of this unit: which role defines the treatment type and schedule?",
        "options": {
          "option:rtg-2026:s-rt:aula-06:i1:a": {
            "label": "The therapist operating the machine",
            "explanation": "The radiation therapist positions and operates according to the plan. Revisit who defines the treatment."
          },
          "option:rtg-2026:s-rt:aula-06:i1:b": {
            "label": "The student working under supervision",
            "explanation": "That decision never belongs to a student. Check the team roles again."
          },
          "option:rtg-2026:s-rt:aula-06:i1:c": {
            "label": "Nursing after the initial consult",
            "explanation": "Nursing guides supportive patient care. Revisit which role consults and prescribes."
          },
          "option:rtg-2026:s-rt:aula-06:i1:d": {
            "label": "The department's radiation oncologist",
            "explanation": "Right. Today you see how that prescription becomes a treatment plan with medical physics."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each term to what it names in treatment planning.",
        "help": "Order the three target volumes from smallest to largest before matching.",
        "feedback": {
          "correct": "That is the vocabulary: nested volumes expanding for distinct reasons, plus nearby normal tissues that shape the plan.",
          "incorrect": "Revisit the concept: target volumes expand from what is visible to what accounts for uncertainties, while an organ at risk is not a target."
        },
        "prompt": "Match each term to what it names in treatment planning.",
        "pairs": {
          "pair:rtg-2026:s-rt:aula-06:i2:1": {
            "left": "GTV",
            "right": "What can be seen, palpated, or shown on imaging"
          },
          "pair:rtg-2026:s-rt:aula-06:i2:2": {
            "left": "CTV",
            "right": "Adds a margin for microscopic disease"
          },
          "pair:rtg-2026:s-rt:aula-06:i2:3": {
            "left": "PTV",
            "right": "Adds a margin for planning and delivery uncertainties"
          },
          "pair:rtg-2026:s-rt:aula-06:i2:4": {
            "left": "Organ at risk",
            "right": "Normal tissue whose sensitivity affects the plan"
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Order the steps leading up to the first treatment session, in the sequence taught in this lesson.",
        "help": "Ask what each step needs in hand before it can happen.",
        "feedback": {
          "correct": "That is the sequence: scan, contour, plan, double-check, and only then begin treatments.",
          "incorrect": "Revisit the concept: you cannot contour without the scan, and no session starts before the plan is double-checked."
        },
        "prompt": "Order the steps leading up to the first treatment session, in the sequence taught in this lesson.",
        "items": {
          "item:rtg-2026:s-rt:aula-06:i3:2": "Contouring of the tumor and normal structures",
          "item:rtg-2026:s-rt:aula-06:i3:1": "CT simulation in the treatment position",
          "item:rtg-2026:s-rt:aula-06:i3:3": "Computerized treatment plan creation",
          "item:rtg-2026:s-rt:aula-06:i3:5": "Start of treatment sessions",
          "item:rtg-2026:s-rt:aula-06:i3:4": "Independent double-check of the plan"
        }
      },
      "interaction:rtg-2026:s-rt:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do with the two conflicting numbers you spotted?",
        "help": "Ask who is authorized to determine which record is valid.",
        "feedback": {
          "correct": "Right. Any plan discrepancy goes to the team exactly as found. Therapist, physics, and radiation oncologist resolve it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do with the two conflicting numbers you spotted?",
        "context": "During rotation, you notice Ms. Marta's printed sheet lists one number of fractions, while the console screen shows another. The radiation therapist is on the phone, and she has just checked in at reception.",
        "options": {
          "option:rtg-2026:s-rt:aula-06:i4:a": {
            "label": "Follow the screen number since it is newer",
            "explanation": "You cannot know which record is right, and picking one is not your role. Revisit what to do with conflicting numbers."
          },
          "option:rtg-2026:s-rt:aula-06:i4:b": {
            "label": "Show the therapist both without choosing one",
            "explanation": "Right. Any plan discrepancy goes to the team exactly as found. Therapist, physics, and radiation oncologist resolve it."
          },
          "option:rtg-2026:s-rt:aula-06:i4:c": {
            "label": "Edit the printout in pen to match the screen",
            "explanation": "Altering the sheet erases the trail of the discrepancy. Check again: students report, never edit."
          },
          "option:rtg-2026:s-rt:aula-06:i4:d": {
            "label": "Calculate total dose to see which makes sense",
            "explanation": "Calculating patient doses is outside a student's role. Revisit the action for a plan mismatch."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the waiting area, a patient asks, \"Why does my neighbor have more sessions than me? Is my dose right?\" What do you do?",
        "help": "Think about who prescribed his treatment and what you can say without discussing anyone's chart.",
        "feedback": {
          "correct": "Right. Questions about an individual treatment deserve answers from whoever prescribed it, and you pass them along.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the waiting area, a patient asks, \"Why does my neighbor have more sessions than me? Is my dose right?\" What do you do?",
        "options": {
          "option:rtg-2026:s-rt:aula-06:i5:a": {
            "label": "Explain that dose depends on a patient's age",
            "explanation": "This lesson did not teach that, and explaining an individual dose is not your role. Revisit who should hear his question."
          },
          "option:rtg-2026:s-rt:aula-06:i5:b": {
            "label": "Compare his chart against his neighbor's chart",
            "explanation": "Comparing charts breaches another patient's privacy and does not answer his concern. Check what to do instead."
          },
          "option:rtg-2026:s-rt:aula-06:i5:c": {
            "label": "Listen and bring his question to the team",
            "explanation": "Right. Questions about an individual treatment deserve answers from whoever prescribed it, and you pass them along."
          },
          "option:rtg-2026:s-rt:aula-06:i5:d": {
            "label": "Calculate his dose to prove it is accurate",
            "explanation": "Calculating a patient's dose is never your role under any circumstances. Revisit your boundaries."
          }
        }
      },
      "step:rtg-2026:s-rt:aula-06:fecho": {
        "kind": "presentation",
        "title": "You can follow the conversation",
        "body": "You can now recognize planning terms, explain why each step exists, and show the team any conflicting numbers without calculating or choosing.",
        "dialogue": {
          "lines": [
            {
              "text": "Following the conversation already helps a lot. Doing the math belongs to the people accountable for it."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-rt:aula-07": {
      "step:rtg-2026:s-rt:aula-07:abertura": {
        "kind": "presentation",
        "title": "Techniques, Quality Checks, and Deviations",
        "body": "Today you will learn to recognize techniques and quality checks and state what to do when a test fails.",
        "dialogue": {
          "setting": "Linear accelerator vault, before the first patient",
          "lines": [
            {
              "text": "Before the first patient comes in, the machine takes a test. If it doesn't pass, the schedule waits."
            },
            {
              "text": "Even if the waiting room is packed? Nobody makes an exception?"
            },
            {
              "text": "Great question for today. Who decides what happens when a quality check fails?"
            }
          ]
        }
      },
      "step:rtg-2026:s-rt:aula-07:conceito": {
        "kind": "presentation",
        "title": "Checks have a schedule, failures have a path",
        "body": "Techniques include 3D conformal, IMRT, and VMAT. In IMRT, beam intensity is modulated. In VMAT, collimator leaves move as the gantry rotates. Selecting the technique belongs to the radiation oncologist. The facility's quality program sets each check's schedule: source safety tests, absorbed dose to water in teletherapy, sealed-source head integrity, and independent audits. Out-of-tolerance test: stop and report. A safety defect or major deviation takes the unit out of service until repaired and released by physics. Any treatment differing from the plan is logged, investigated, and reported through the system; significant events go to the regulator, and the patient is informed.",
        "keyPoints": [
          "Technique names are vocabulary: choosing one is never a student's role.",
          "Source safety, dose, head integrity, and audits form layered controls.",
          "Out-of-tolerance test: stop and alert the therapist and medical physics."
        ]
      },
      "interaction:rtg-2026:s-rt:aula-07:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the previous lesson: what happens to a treatment plan before sessions begin?",
        "help": "Go back to the next-to-last step before the first treatment session.",
        "feedback": {
          "correct": "Right. Today you see that machines, just like plans, also go through regular quality checks.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the previous lesson: what happens to a treatment plan before sessions begin?",
        "options": {
          "option:rtg-2026:s-rt:aula-07:i1:a": {
            "label": "It undergoes an independent double-check",
            "explanation": "Right. Today you see that machines, just like plans, also go through regular quality checks."
          },
          "option:rtg-2026:s-rt:aula-07:i1:b": {
            "label": "The therapist rewrites it before each day",
            "explanation": "The radiation therapist follows the approved plan without rewriting it. Revisit the step before the first session."
          },
          "option:rtg-2026:s-rt:aula-07:i1:c": {
            "label": "It is sent home for the patient to approve",
            "explanation": "The lesson does not say that; plan verification belongs to the team. Check the verification step again."
          },
          "option:rtg-2026:s-rt:aula-07:i1:d": {
            "label": "It is replaced by the daily reference scan",
            "explanation": "Images and plans are separate and do not replace one another. Revisit the planning sequence."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-07:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each quality check to what it verifies.",
        "help": "Start with the check that protects every session and the one that comes from outside.",
        "feedback": {
          "correct": "Those are the layers: session safety checks, dose verification, source containment, and an independent outside review.",
          "incorrect": "Revisit the concept: each check verifies a distinct aspect, on the schedule set by the facility's quality program."
        },
        "prompt": "Match each quality check to what it verifies.",
        "pairs": {
          "pair:rtg-2026:s-rt:aula-07:i2:1": {
            "left": "Safety test of every source",
            "right": "Confirms before treatment that safety devices respond"
          },
          "pair:rtg-2026:s-rt:aula-07:i2:2": {
            "left": "Absorbed dose to water in teletherapy",
            "right": "Measures the output the beam delivers to patients"
          },
          "pair:rtg-2026:s-rt:aula-07:i2:3": {
            "left": "Sealed-source head monitoring",
            "right": "Checks that the housing stays intact and shielded"
          },
          "pair:rtg-2026:s-rt:aula-07:i2:4": {
            "left": "Independent external audit",
            "right": "Review performed by specialists outside the facility"
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-07:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: You observe a treatment whose chart lists VMAT. What matches what this lesson taught?",
        "help": "Revisit the concept for what changes between IMRT and VMAT.",
        "feedback": {
          "correct": "Right. In VMAT, modulation happens continuously as the gantry rotates. You recognize it without recommending or changing anything.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "You observe a treatment whose chart lists VMAT. What matches what this lesson taught?",
        "options": {
          "option:rtg-2026:s-rt:aula-07:i3:a": {
            "label": "The couch spins around a stationary unit",
            "explanation": "The gantry rotates around the patient, not the couch spinning around the unit. Revisit the concept."
          },
          "option:rtg-2026:s-rt:aula-07:i3:b": {
            "label": "The collimator leaves are removed for it",
            "explanation": "Collimator leaves remain central to this technique. Check again how VMAT works."
          },
          "option:rtg-2026:s-rt:aula-07:i3:c": {
            "label": "The gantry rotates while the leaves move",
            "explanation": "Right. In VMAT, modulation happens continuously as the gantry rotates. You recognize it without recommending or changing anything."
          },
          "option:rtg-2026:s-rt:aula-07:i3:d": {
            "label": "The leaves stay locked throughout rotation",
            "explanation": "In VMAT the collimator leaves change position during rotation. Revisit what the lesson says about it."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-07:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do with this out-of-tolerance result?",
        "help": "Think about what today's reading means and who is accountable for the machine.",
        "feedback": {
          "correct": "Right. A failed check means stop and report. Deciding what to do with the machine belongs to those responsible for it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do with this out-of-tolerance result?",
        "context": "Before the first patient, you help read out the daily quality check value. The reading falls outside the facility form's tolerance. Someone remarks, \"It was fine yesterday, let's get started before we fall behind.\"",
        "options": {
          "option:rtg-2026:s-rt:aula-07:i4:a": {
            "label": "Repeat the test until an acceptable value appears",
            "explanation": "Re-running tests to hunt for a passing number hides what happened. Revisit the path for a failed check."
          },
          "option:rtg-2026:s-rt:aula-07:i4:b": {
            "label": "Log yesterday's passing value to avoid delays",
            "explanation": "Recording a different value falsifies the log. Check again: results must be reported exactly as measured."
          },
          "option:rtg-2026:s-rt:aula-07:i4:c": {
            "label": "Call in the first patient since yesterday passed",
            "explanation": "Yesterday's reading does not vouch for the machine today. Revisit what a failed check requires."
          },
          "option:rtg-2026:s-rt:aula-07:i4:d": {
            "label": "Alert the therapist and physics, then wait",
            "explanation": "Right. A failed check means stop and report. Deciding what to do with the machine belongs to those responsible for it."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-07:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do about what you noticed on the chart?",
        "help": "Separate what you know for sure from what you simply do not recall seeing.",
        "feedback": {
          "correct": "Right. Without judging whether a deviation occurred, you report what you noticed. Any investigation belongs to the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do about what you noticed on the chart?",
        "context": "At shift end while filing charts, you notice Mr. Jorge's chart lists an accessory you do not recall seeing on the couch today. He has already left, and his next session is tomorrow.",
        "options": {
          "option:rtg-2026:s-rt:aula-07:i5:a": {
            "label": "Note on the chart that the accessory was used",
            "explanation": "Documenting something you did not witness creates a false record. Revisit what to do when a question arises later."
          },
          "option:rtg-2026:s-rt:aula-07:i5:b": {
            "label": "Tell the therapist today without editing the chart",
            "explanation": "Right. Without judging whether a deviation occurred, you report what you noticed. Any investigation belongs to the team."
          },
          "option:rtg-2026:s-rt:aula-07:i5:c": {
            "label": "Cross the accessory off the chart so it matches",
            "explanation": "Crossing it out erases the trail, and the chart is not yours to edit. Check the right action again."
          },
          "option:rtg-2026:s-rt:aula-07:i5:d": {
            "label": "Wait until tomorrow to see if it shows up",
            "explanation": "Waiting delays information the team may need today. Revisit when to report what you noticed."
          }
        }
      },
      "step:rtg-2026:s-rt:aula-07:fecho": {
        "kind": "presentation",
        "title": "The schedule waits",
        "body": "You can now recognize technique names, place quality checks in context, and report a failed test or possible deviation to the team without repeating or rewriting anything.",
        "dialogue": {
          "lines": [
            {
              "text": "Calling out a failure right away is how a safe department works. Nobody ever loses points for speaking up."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-rt:aula-08": {
      "step:rtg-2026:s-rt:aula-08:abertura": {
        "kind": "presentation",
        "title": "Verification and Communication",
        "body": "Today you will learn to spot a discrepancy across records and report it to the team in the taught order.",
        "dialogue": {
          "setting": "Control room, final day of the module",
          "lines": [
            {
              "text": "Today we put it all together. You'll see cases where something doesn't match, and your part stays the same every time."
            },
            {
              "text": "Stop and alert, I've got that down. But what do I actually say? Sometimes I freeze when speaking to the therapist."
            },
            {
              "text": "Then let's practice the phrasing along with the decision: what you saw, where it appeared, and what you need from the team."
            }
          ]
        }
      },
      "step:rtg-2026:s-rt:aula-08:conceito": {
        "kind": "presentation",
        "title": "Five checks and one clear sequence",
        "body": "In this lesson, five items are checked before every session: identity, plan, positioning, accessories, and patient report. The facility identifies patients with more than one independent method, such as name, date of birth, and a chart photo when available. If anything disagrees, communicate in this lesson's order: pause; call who runs the session; state the fact you saw without interpreting; state where it appeared; wait for the team's response. The team resolves it. You never edit records or choose between conflicting data. Staff working in the room notify the facility's radiation safety officer of any event that could affect exposure or risk.",
        "keyPoints": [
          "Identity, plan, positioning, accessories, and report: the five checks.",
          "State the fact and where it appeared, without drawing conclusions.",
          "The team resolves it. You show the discrepancy without editing."
        ]
      },
      "interaction:rtg-2026:s-rt:aula-08:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the previous lesson: what does a failed quality check require from you?",
        "help": "Go back to the response path for a failed check in the previous lesson.",
        "feedback": {
          "correct": "Right. Today you bring that same habit to patient records and reports, and practice how to phrase it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the previous lesson: what does a failed quality check require from you?",
        "options": {
          "option:rtg-2026:s-rt:aula-08:i1:a": {
            "label": "Repeat it until the reading looks better",
            "explanation": "Re-running tests for a better number hides what occurred. Revisit the rule from the last lesson."
          },
          "option:rtg-2026:s-rt:aula-08:i1:b": {
            "label": "Copy down the value from the day before",
            "explanation": "Copying an older number falsifies the record. Check again what to do."
          },
          "option:rtg-2026:s-rt:aula-08:i1:c": {
            "label": "Stop and alert whoever is responsible",
            "explanation": "Right. Today you bring that same habit to patient records and reports, and practice how to phrase it."
          },
          "option:rtg-2026:s-rt:aula-08:i1:d": {
            "label": "Wait until the next external audit",
            "explanation": "Audits are periodic and never replace reporting a failure right now. Revisit the rule."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-08:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each situation to the verification point it affects.",
        "help": "For each situation, ask what does not match: the person, the number, the alignment, or the item?",
        "feedback": {
          "correct": "Naming the check helps you state the fact clearly, and in all four cases the action stays the same: bring it to the team.",
          "incorrect": "Revisit the five check points in the concept: for each situation, ask what exactly disagrees."
        },
        "prompt": "Match each situation to the verification point it affects.",
        "pairs": {
          "pair:rtg-2026:s-rt:aula-08:i2:1": {
            "left": "Console photo does not look like the patient",
            "right": "Identity"
          },
          "pair:rtg-2026:s-rt:aula-08:i2:2": {
            "left": "Chart and screen show different fraction counts",
            "right": "Plan"
          },
          "pair:rtg-2026:s-rt:aula-08:i2:3": {
            "left": "Skin marks do not line up with the lasers",
            "right": "Positioning"
          },
          "pair:rtg-2026:s-rt:aula-08:i2:4": {
            "left": "Support listed on the chart is not on the couch",
            "right": "Accessories"
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-08:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Order how to report a discrepancy in the sequence taught in this lesson.",
        "help": "Start and end with the two steps where you are not speaking.",
        "feedback": {
          "correct": "That is the sequence practiced in this lesson: pause, call, fact, location, and wait.",
          "incorrect": "Revisit the concept: first pause and call, the team's response comes last, and the fact comes before where it appeared."
        },
        "prompt": "Order how to report a discrepancy in the sequence taught in this lesson.",
        "items": {
          "item:rtg-2026:s-rt:aula-08:i3:4": "State where the data appeared",
          "item:rtg-2026:s-rt:aula-08:i3:1": "Pause what you are doing",
          "item:rtg-2026:s-rt:aula-08:i3:5": "Wait for the team's response",
          "item:rtg-2026:s-rt:aula-08:i3:3": "State the fact you saw, without interpreting",
          "item:rtg-2026:s-rt:aula-08:i3:2": "Call whoever is leading the session"
        }
      },
      "interaction:rtg-2026:s-rt:aula-08:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do before the beam turns on?",
        "help": "Think about which verification point is affected and when the therapist needs to know.",
        "feedback": {
          "correct": "Right. Before beam-on, an identity discrepancy is stated clearly, and the session does not proceed until the team resolves it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do before the beam turns on?",
        "context": "Today's schedule includes two patients with similar names. Mr. Jorge is already on the couch. The console photo shows a different face, and the name on screen is nearly identical to his. The radiation therapist is preparing to turn on the beam.",
        "options": {
          "option:rtg-2026:s-rt:aula-08:i4:a": {
            "label": "Ask his name and continue if he confirms it",
            "explanation": "Similar names are the exact trap here, and proceeding is not your call. Revisit what to do about the photo."
          },
          "option:rtg-2026:s-rt:aula-08:i4:b": {
            "label": "Assume it is fine since the photo may be old",
            "explanation": "Explaining away the difference judges something you cannot verify. Check the right action again."
          },
          "option:rtg-2026:s-rt:aula-08:i4:c": {
            "label": "Switch to the other patient's chart on screen",
            "explanation": "Changing records yourself fixes it alone without knowing which is right. Revisit: you report, the team resolves."
          },
          "option:rtg-2026:s-rt:aula-08:i4:d": {
            "label": "Alert the therapist now about the different photo",
            "explanation": "Right. Before beam-on, an identity discrepancy is stated clearly, and the session does not proceed until the team resolves it."
          }
        }
      },
      "interaction:rtg-2026:s-rt:aula-08:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do as soon as you hear Ms. Marta?",
        "help": "Ask who is able to act right now and what they still need to know.",
        "feedback": {
          "correct": "Right. You do not evaluate how she feels: you report what you heard immediately, and the therapist leads what comes next.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do as soon as you hear Ms. Marta?",
        "context": "Treatment delivery is underway. Over the intercom, Ms. Marta says, \"I don't feel well.\" The radiation therapist is looking at another monitor and appears not to have heard her.",
        "options": {
          "option:rtg-2026:s-rt:aula-08:i5:a": {
            "label": "Reply that it is almost done and tell her to relax",
            "explanation": "Telling her to relax without alerting anyone keeps a symptom from the team. Revisit who needs to hear her words."
          },
          "option:rtg-2026:s-rt:aula-08:i5:b": {
            "label": "Alert the therapist right now in her exact words",
            "explanation": "Right. You do not evaluate how she feels: you report what you heard immediately, and the therapist leads what comes next."
          },
          "option:rtg-2026:s-rt:aula-08:i5:c": {
            "label": "Wait until the beam finishes to tell the therapist",
            "explanation": "Waiting delays information the team needs right now. Check again when to speak up."
          },
          "option:rtg-2026:s-rt:aula-08:i5:d": {
            "label": "Tell her that feeling is common and passes quickly",
            "explanation": "Saying it is common evaluates a symptom, and this lesson does not support that reply. Revisit your role."
          }
        }
      },
      "step:rtg-2026:s-rt:aula-08:fecho": {
        "kind": "presentation",
        "title": "You know what to say",
        "body": "You can now spot a discrepancy across the five check points and report it to the team in the trained sequence. This unit does not train you to plan, deliver treatment, or act as a dosimetrist: it trains you to notice and speak up.",
        "dialogue": {
          "lines": [
            {
              "text": "Whoever pauses and speaks up protects the patient. That is your part in keeping this room safe."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:s-rt:aula-01:c1": {
      "prompt": "A classmate asks who is responsible for equipment quality control in the department. What do you answer?",
      "options": {
        "option:rtg-2026:s-rt:aula-01:c1:a": "Nursing, which guides supportive care",
        "option:rtg-2026:s-rt:aula-01:c1:b": "Medical physics, which also calculates dose",
        "option:rtg-2026:s-rt:aula-01:c1:c": "The radiation oncologist, who defines treatment",
        "option:rtg-2026:s-rt:aula-01:c1:d": "The therapist, who positions the patient on the couch"
      },
      "feedback": {
        "correct": "Right. Calculating dose and overseeing equipment quality control are responsibilities of medical physics.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-rt:aula-01:c2": {
      "prompt": "During treatment delivery, the patient stays alone in the room. What must the team have to monitor her?",
      "options": {
        "option:rtg-2026:s-rt:aula-01:c2:a": "A trained companion staying inside the room",
        "option:rtg-2026:s-rt:aula-01:c2:b": "A radiation therapist beside the couch during beam-on",
        "option:rtg-2026:s-rt:aula-01:c2:c": "Tools to see and speak with her from the control room",
        "option:rtg-2026:s-rt:aula-01:c2:d": "A nursing visit during every treatment fraction"
      },
      "feedback": {
        "correct": "Right. The team needs camera and intercom systems to observe and speak with the patient from the control room.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-rt:aula-02:c1": {
      "prompt": "A classmate asks what the five Rs are used for in this lesson. What do you answer?",
      "options": {
        "option:rtg-2026:s-rt:aula-02:c1:a": "They name biological factors in treatment response",
        "option:rtg-2026:s-rt:aula-02:c1:b": "They tell you what dose to prescribe each patient",
        "option:rtg-2026:s-rt:aula-02:c1:c": "They list the console steps to operate a LINAC",
        "option:rtg-2026:s-rt:aula-02:c1:d": "They classify the shielding barriers of a vault"
      },
      "feedback": {
        "correct": "Right. They are vocabulary for the biological response to fractionated treatment, without setting any patient dose.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-rt:aula-02:c2": {
      "prompt": "An emergency stop button is pressed inside the treatment room. What must happen to irradiation?",
      "options": {
        "option:rtg-2026:s-rt:aula-02:c2:a": "It continues until the programmed fraction ends",
        "option:rtg-2026:s-rt:aula-02:c2:b": "It lowers the dose rate and sounds a console alarm",
        "option:rtg-2026:s-rt:aula-02:c2:c": "It stops and restarts on its own after one minute",
        "option:rtg-2026:s-rt:aula-02:c2:d": "It stops at once and restarts only from the console"
      },
      "feedback": {
        "correct": "Right. Irradiation halts immediately, and restart can happen only from the control console.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-rt:aula-03:c1": {
      "prompt": "You are explaining the vault to a classmate. Which component in the treatment head shapes the beam to the planned field?",
      "options": {
        "option:rtg-2026:s-rt:aula-03:c1:a": "The rotating gantry",
        "option:rtg-2026:s-rt:aula-03:c1:b": "The room's treatment couch",
        "option:rtg-2026:s-rt:aula-03:c1:c": "The multileaf collimator",
        "option:rtg-2026:s-rt:aula-03:c1:d": "The alignment laser"
      },
      "feedback": {
        "correct": "Right. The collimator leaves inside the treatment head shape the beam.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-rt:aula-03:c2": {
      "prompt": "Which statement correctly separates teletherapy from brachytherapy?",
      "options": {
        "option:rtg-2026:s-rt:aula-03:c2:a": "One treats at a distance; the other, next to the tumor",
        "option:rtg-2026:s-rt:aula-03:c2:b": "One uses x-rays; the other uses only electrons",
        "option:rtg-2026:s-rt:aula-03:c2:c": "One uses a team; the other, only the oncologist",
        "option:rtg-2026:s-rt:aula-03:c2:d": "One has a control room; the other has none"
      },
      "feedback": {
        "correct": "Right. In teletherapy the machine stays away from the patient; in brachytherapy the source sits inside or next to the tumor.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-rt:aula-04:c1": {
      "prompt": "A patient asks if he can scrub off the skin ink because it stains his shirt. What aligns with proper guidance?",
      "options": {
        "option:rtg-2026:s-rt:aula-04:c1:a": "Wash it off, since marks are redrawn every day",
        "option:rtg-2026:s-rt:aula-04:c1:b": "Switch the ink for a tattoo later this same week",
        "option:rtg-2026:s-rt:aula-04:c1:c": "Apply lotion over the ink until the next checkup",
        "option:rtg-2026:s-rt:aula-04:c1:d": "Preserve the marks and refer his concern to the team"
      },
      "feedback": {
        "correct": "Right. Skin marks stay until treatment ends, and guidance on skin and clothing care comes from the team.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-rt:aula-04:c2": {
      "prompt": "With his arm in the documented position, Mr. Jorge says his left shoulder hurts and he cannot stay still. What do you do?",
      "options": {
        "option:rtg-2026:s-rt:aula-04:c2:a": "Lower his arm until the shoulder pain eases",
        "option:rtg-2026:s-rt:aula-04:c2:b": "Alert the therapist without changing his position",
        "option:rtg-2026:s-rt:aula-04:c2:c": "Ask him to hang in there since delivery is quick",
        "option:rtg-2026:s-rt:aula-04:c2:d": "Slide an extra cushion beneath his left shoulder"
      },
      "feedback": {
        "correct": "Right. Both the pain and an unsustainable position belong to the team, and you report both right away.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-rt:aula-05:c1": {
      "prompt": "According to the guide cited in this lesson, who compares the daily setup image with the simulation reference?",
      "options": {
        "option:rtg-2026:s-rt:aula-05:c1:a": "The physician and therapists, as a team",
        "option:rtg-2026:s-rt:aula-05:c1:b": "Nursing, right before the session starts",
        "option:rtg-2026:s-rt:aula-05:c1:c": "The student, to practice image reading",
        "option:rtg-2026:s-rt:aula-05:c1:d": "Medical physics, during an external audit"
      },
      "feedback": {
        "correct": "Right. The guide cites the physician and radiation therapists, and facility protocol defines who holds sign-off responsibility.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-rt:aula-05:c2": {
      "prompt": "Why does image verification matter so much for tumors in the lung, liver, pancreas, and prostate?",
      "options": {
        "option:rtg-2026:s-rt:aula-05:c2:a": "Because those sites always get the highest dose",
        "option:rtg-2026:s-rt:aula-05:c2:b": "Because thermoplastic masks are used only there",
        "option:rtg-2026:s-rt:aula-05:c2:c": "Because those tumors can shift in position",
        "option:rtg-2026:s-rt:aula-05:c2:d": "Because no prior CT simulation is done for them"
      },
      "feedback": {
        "correct": "Right. Those targets can move, and daily imaging helps track where they are before delivery.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-rt:aula-06:c1": {
      "prompt": "While reviewing, a classmate mixes up the margins. Which volume includes the margin for planning and delivery uncertainties?",
      "options": {
        "option:rtg-2026:s-rt:aula-06:c1:a": "The GTV volume",
        "option:rtg-2026:s-rt:aula-06:c1:b": "The PTV volume",
        "option:rtg-2026:s-rt:aula-06:c1:c": "The CTV volume",
        "option:rtg-2026:s-rt:aula-06:c1:d": "The organ at risk"
      },
      "feedback": {
        "correct": "Right. PTV adds a geometric margin around CTV to account for planning and delivery uncertainties.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-rt:aula-06:c2": {
      "prompt": "For an IMRT case, you see medical physics run the beam onto a phantom on the couch with no patient present. What is the purpose?",
      "options": {
        "option:rtg-2026:s-rt:aula-06:c2:a": "To train therapists on moving the couch",
        "option:rtg-2026:s-rt:aula-06:c2:b": "To test the mask before CT simulation",
        "option:rtg-2026:s-rt:aula-06:c2:c": "To capture the daily verification image",
        "option:rtg-2026:s-rt:aula-06:c2:d": "To verify the planned dose on the machine"
      },
      "feedback": {
        "correct": "Right. The phantom mimics the body and measures delivered output, verifying the plan before patient treatment.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-rt:aula-07:c1": {
      "prompt": "A classmate asks whether you, as students, can recommend VMAT for a patient being seen today. What do you answer?",
      "options": {
        "option:rtg-2026:s-rt:aula-07:c1:a": "Students may recommend it if physics approves",
        "option:rtg-2026:s-rt:aula-07:c1:b": "That belongs to the therapist running the unit",
        "option:rtg-2026:s-rt:aula-07:c1:c": "That belongs to whoever positions the patient",
        "option:rtg-2026:s-rt:aula-07:c1:d": "That belongs to the radiation oncologist"
      },
      "feedback": {
        "correct": "Right. Selecting the technique belongs to the radiation oncologist, while students use the names as vocabulary.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-rt:aula-07:c2": {
      "prompt": "An incident caused a treatment to differ from the plan. What is expected of the facility afterward?",
      "options": {
        "option:rtg-2026:s-rt:aula-07:c2:a": "Investigate and report the deviation",
        "option:rtg-2026:s-rt:aula-07:c2:b": "Erase the log and repeat the fraction",
        "option:rtg-2026:s-rt:aula-07:c2:c": "Report it only at the next external audit",
        "option:rtg-2026:s-rt:aula-07:c2:d": "Tell the patient nothing so they stay calm"
      },
      "feedback": {
        "correct": "Right. It is logged, investigated, and reported through facility channels; significant events go to the regulator per local rules, and the patient is informed.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-rt:aula-08:c1": {
      "prompt": "Before beam-on, you notice the date of birth on the chart differs from the one on the patient's ID. What do you do?",
      "options": {
        "option:rtg-2026:s-rt:aula-08:c1:a": "Update the chart with the date from the ID",
        "option:rtg-2026:s-rt:aula-08:c1:b": "Ask the patient which date is right and log it",
        "option:rtg-2026:s-rt:aula-08:c1:c": "Pause and show the therapist both records",
        "option:rtg-2026:s-rt:aula-08:c1:d": "Continue since the name and photo both match"
      },
      "feedback": {
        "correct": "Right. Any identity mismatch goes to the team with both records shown exactly as they stand.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-rt:aula-08:c2": {
      "prompt": "When reporting a discrepancy to the therapist, which statement describes the fact without interpreting?",
      "options": {
        "option:rtg-2026:s-rt:aula-08:c2:a": "I think the system mixed up the patients",
        "option:rtg-2026:s-rt:aula-08:c2:b": "The console photo does not match the patient",
        "option:rtg-2026:s-rt:aula-08:c2:c": "His position is wrong and needs to be moved",
        "option:rtg-2026:s-rt:aula-08:c2:d": "It is probably just a silly chart typo"
      },
      "feedback": {
        "correct": "Right. That phrasing states what you observed and where it appeared, leaving the conclusion to the team.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:s-rt:aula-01": {
      "hook": "Finish the sentence: when a patient tells me about a symptom, I do not evaluate it, I report it to...",
      "guided": {
        "prompt": "On the treatment couch, Ms. Marta mentions a new pain. What do you do with that information?",
        "options": {
          "option:rtg-2026:s-rt:aula-01:rg:a": "Report it to the team now, in her exact words",
          "option:rtg-2026:s-rt:aula-01:rg:b": "Decide whether the pain is serious before telling anyone",
          "option:rtg-2026:s-rt:aula-01:rg:c": "Suggest she bring it up at next week's visit",
          "option:rtg-2026:s-rt:aula-01:rg:d": "Tell her the pain is unrelated to the beam"
        },
        "feedback": {
          "correct": "Right. Any reported symptom goes to the team immediately and in the patient's own words.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A patient says he plans to skip next week's treatments because of work. What do you do?",
        "options": {
          "option:rtg-2026:s-rt:aula-01:rt:a": "Say skipping is fine because sessions can be moved",
          "option:rtg-2026:s-rt:aula-01:rt:b": "Mark him absent on the chart to save the team time",
          "option:rtg-2026:s-rt:aula-01:rt:c": "Listen and relay what he said to the team",
          "option:rtg-2026:s-rt:aula-01:rt:d": "Warn him he will be dropped if he misses a day"
        },
        "feedback": {
          "correct": "Right. Missing sessions can affect treatment, and the team is the one who talks it through with him.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-rt:aula-02": {
      "hook": "Finish the sentence: when the vault door opens during irradiation, the door interlock makes irradiation...",
      "guided": {
        "prompt": "What does the door interlock do to irradiation when the vault door opens?",
        "options": {
          "option:rtg-2026:s-rt:aula-02:rg:a": "Keeps the beam on and lights a console warning",
          "option:rtg-2026:s-rt:aula-02:rg:b": "Stops irradiation at that exact moment",
          "option:rtg-2026:s-rt:aula-02:rg:c": "Lowers the dose scheduled for the next fraction",
          "option:rtg-2026:s-rt:aula-02:rg:d": "Closes the door again after a few seconds"
        },
        "feedback": {
          "correct": "Right. Opening the door stops irradiation immediately, and restart depends on the control console.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A student from another program asks if radiation damages DNA in only one way. What does this lesson support?",
        "options": {
          "option:rtg-2026:s-rt:aula-02:rt:a": "Also through reactive radicals formed from water",
          "option:rtg-2026:s-rt:aula-02:rt:b": "Radiation cannot reach DNA, only the cell membrane",
          "option:rtg-2026:s-rt:aula-02:rt:c": "Damage only happens in cells that are resting",
          "option:rtg-2026:s-rt:aula-02:rt:d": "DNA is damaged only when contrast media is used"
        },
        "feedback": {
          "correct": "Right. Beyond direct DNA hits, radiation forms reactive radicals from water that also damage DNA.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-rt:aula-03": {
      "hook": "Finish the sentence: in high-dose-rate brachytherapy, the source is stored inside the...",
      "guided": {
        "prompt": "Where is the iridium-192 source stored in high-dose-rate brachytherapy?",
        "options": {
          "option:rtg-2026:s-rt:aula-03:rg:a": "Inside the linear accelerator head",
          "option:rtg-2026:s-rt:aula-03:rg:b": "Inside the remote afterloader unit",
          "option:rtg-2026:s-rt:aula-03:rg:c": "Inside the catheters before arrival",
          "option:rtg-2026:s-rt:aula-03:rg:d": "On the couch beside the room lasers"
        },
        "feedback": {
          "correct": "Right. That unit stores the source and delivers it into the catheters during treatment.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A high-dose-rate brachytherapy patient says he is afraid of being alone in the room. What is accurate to tell him?",
        "options": {
          "option:rtg-2026:s-rt:aula-03:rt:a": "A therapist stays beside him during delivery",
          "option:rtg-2026:s-rt:aula-03:rt:b": "Delivery is too quick to feel afraid at all",
          "option:rtg-2026:s-rt:aula-03:rt:c": "Family can stay since there is no external beam",
          "option:rtg-2026:s-rt:aula-03:rt:d": "The team sees and hears him, and he can talk"
        },
        "feedback": {
          "correct": "Right. He stays alone in the room, yet the team sees, hears, and speaks with him through the intercom.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-rt:aula-04": {
      "hook": "Finish the sentence: if the mask does not fit as it did in simulation, I do not adapt it, I...",
      "guided": {
        "prompt": "Mr. Jorge's mask is not snapping shut the way it usually does. What is your action?",
        "options": {
          "option:rtg-2026:s-rt:aula-04:rg:a": "Press the latches harder until it clicks shut",
          "option:rtg-2026:s-rt:aula-04:rg:b": "Loosen it slightly and move on with setup",
          "option:rtg-2026:s-rt:aula-04:rg:c": "Pause and call the therapist to check it",
          "option:rtg-2026:s-rt:aula-04:rg:d": "Ask him to hold his head extra still instead"
        },
        "feedback": {
          "correct": "Right. Anything that does not fit as documented in simulation goes to the team before any next step.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In the CT simulation suite, a classmate asks why photos of Ms. Marta were taken in the treatment position. What do you answer?",
        "options": {
          "option:rtg-2026:s-rt:aula-04:rt:a": "The photos serve as a positioning reference",
          "option:rtg-2026:s-rt:aula-04:rt:b": "The photos are needed for the CT scan report",
          "option:rtg-2026:s-rt:aula-04:rt:c": "The photos track how much the tumor shrinks",
          "option:rtg-2026:s-rt:aula-04:rt:d": "The photos replace skin tattoos and ink marks"
        },
        "feedback": {
          "correct": "Right. Setup photos help the team reproduce the exact same position in future sessions.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-rt:aula-05": {
      "hook": "Finish the sentence: if I spot a difference on the daily setup image, I state what I saw and...",
      "guided": {
        "prompt": "You notice a difference between the daily setup image and the reference scan. What completes your action?",
        "options": {
          "option:rtg-2026:s-rt:aula-05:rg:a": "Wait until the session ends to mention it",
          "option:rtg-2026:s-rt:aula-05:rg:b": "Adjust the position from the control console",
          "option:rtg-2026:s-rt:aula-05:rg:c": "Ask the therapist to double-check the image",
          "option:rtg-2026:s-rt:aula-05:rg:d": "Write on the chart that the image is wrong"
        },
        "feedback": {
          "correct": "Right. You draw no conclusion: you report what you noticed, and verification stays with whoever is responsible.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "During daily imaging, the therapist asks the patient over the intercom to hold their breath. Duda asks why. What does this lesson support?",
        "options": {
          "option:rtg-2026:s-rt:aula-05:rt:a": "Breath-hold can be part of image acquisition",
          "option:rtg-2026:s-rt:aula-05:rt:b": "Holding a breath lowers the total prescribed dose",
          "option:rtg-2026:s-rt:aula-05:rt:c": "It tests whether the patient can hear the intercom",
          "option:rtg-2026:s-rt:aula-05:rt:d": "It signals that treatment delivery has finished"
        },
        "feedback": {
          "correct": "Right. Holding a breath may be requested while setup images are acquired, guided by the radiation therapist.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-rt:aula-06": {
      "hook": "Finish the sentence: GTV is what is visible; CTV adds a margin for microscopic disease; PTV adds a margin for...",
      "guided": {
        "prompt": "Which word completes the sentence about PTV?",
        "options": {
          "option:rtg-2026:s-rt:aula-06:rg:a": "Prescribed dose",
          "option:rtg-2026:s-rt:aula-06:rg:b": "Uncertainties",
          "option:rtg-2026:s-rt:aula-06:rg:c": "Daily fractions",
          "option:rtg-2026:s-rt:aula-06:rg:d": "Follow-up scans"
        },
        "feedback": {
          "correct": "Right. The PTV margin accounts for uncertainties in planning and treatment delivery.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A classmate asks for help: \"Calculate Ms. Marta's total dose for me, it's just simple multiplication.\" What do you do?",
        "options": {
          "option:rtg-2026:s-rt:aula-06:rt:a": "Do the math since it is just multiplication",
          "option:rtg-2026:s-rt:aula-06:rt:b": "Do the math and cross-check it with them",
          "option:rtg-2026:s-rt:aula-06:rt:c": "Pull up her plan to inspect how it was built",
          "option:rtg-2026:s-rt:aula-06:rt:d": "Decline and direct the question to physics"
        },
        "feedback": {
          "correct": "Right. Any dose question belongs to medical physics. Here you learn the terms without doing patient calculations.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-rt:aula-07": {
      "hook": "Finish the sentence: a quality check that fails means stop and...",
      "guided": {
        "prompt": "The daily safety check failed. What is your part in that moment?",
        "options": {
          "option:rtg-2026:s-rt:aula-07:rg:a": "Redo it until an acceptable number shows up",
          "option:rtg-2026:s-rt:aula-07:rg:b": "Alert the therapist and medical physics",
          "option:rtg-2026:s-rt:aula-07:rg:c": "Jot it down to mention at shift end",
          "option:rtg-2026:s-rt:aula-07:rg:d": "Clear the room for use after a short break"
        },
        "feedback": {
          "correct": "Right. Stop and report: whoever is accountable for the machine decides the next step.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "During a non-patient check, the therapist shows that one wall's emergency stop button failed to halt the unit. A peer says, \"There are other buttons, we can use the room.\" What does this lesson support?",
        "options": {
          "option:rtg-2026:s-rt:aula-07:rt:a": "The remaining buttons are enough until service",
          "option:rtg-2026:s-rt:aula-07:rt:b": "Logging it is enough until the external audit",
          "option:rtg-2026:s-rt:aula-07:rt:c": "It stays out of service until repaired",
          "option:rtg-2026:s-rt:aula-07:rt:d": "The closed door makes up for the faulty button"
        },
        "feedback": {
          "correct": "Right. A safety defect or major deviation takes the unit out of service until repaired and released by physics. The team leads that process.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-rt:aula-08": {
      "hook": "Finish the sentence: if something does not match, I pause and call...",
      "guided": {
        "prompt": "In the taught sequence, who do you call right after pausing?",
        "options": {
          "option:rtg-2026:s-rt:aula-08:rg:a": "Whoever is leading the session",
          "option:rtg-2026:s-rt:aula-08:rg:b": "Another classmate on rotation",
          "option:rtg-2026:s-rt:aula-08:rg:c": "The patient on the couch",
          "option:rtg-2026:s-rt:aula-08:rg:d": "The department front desk"
        },
        "feedback": {
          "correct": "Right. Whoever leads the session takes the report and brings in the rest of the team if needed.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A peer asks you to sign off that you witnessed a check you did not see: \"It's just so the chart is complete.\" What do you do?",
        "options": {
          "option:rtg-2026:s-rt:aula-08:rt:a": "Sign it because you trust your peer's work",
          "option:rtg-2026:s-rt:aula-08:rt:b": "Sign in pencil so it can be erased later",
          "option:rtg-2026:s-rt:aula-08:rt:c": "Ask your peer to sign on your behalf",
          "option:rtg-2026:s-rt:aula-08:rt:d": "Refuse to sign and report it to the therapist"
        },
        "feedback": {
          "correct": "Right. You never record what you did not witness, and the request is brought clearly to whoever leads the shift.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
