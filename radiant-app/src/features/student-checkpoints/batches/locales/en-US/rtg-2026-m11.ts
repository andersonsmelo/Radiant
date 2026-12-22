// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M11_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m11",
  "unitId": "unit:rtg-2026:m11",
  "contentVersion": "rtg-2026-m11-v1",
  "locale": "en-US",
  "materialSha256": "c0cb3b8e9dd0bbee115aceb7e2fa7b8db7c715dc4210b530291ca333a35aba90",
  "presentation": {
    "title": "MRI Foundations",
    "description": "Learn MRI safety before you enter the room and the ideas behind the magnetic field, RF, signal, relaxation, weighting, coils, and artifacts, always ready to pause and call the team.",
    "unitTitle": "MRI Foundations",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit MRI Foundations."
    }
  },
  "activities": {
    "activity:rtg-2026:m11:aula-01": {
      "step:rtg-2026:m11:aula-01:abertura": {
        "kind": "presentation",
        "title": "Safety Before Entry",
        "body": "Today you'll learn which screening findings should stop someone from entering the MRI room and how to report them to the team.",
        "dialogue": {
          "setting": "MRI reception area (simulation)",
          "lines": [
            {
              "text": "I already took my watch off. Do I really need to answer all these questions again?",
              "name": "Mr. Jorge"
            },
            {
              "text": "It's just an MRI. There's no ionizing radiation. What could go wrong before we even go in?"
            },
            {
              "text": "The magnet stays on day and night, even when no scan is running. That's why we start the safety checks out here."
            },
            {
              "text": "Here's our question for today. What would make you pause and call the team?"
            }
          ]
        }
      },
      "step:rtg-2026:m11:aula-01:conceito": {
        "kind": "presentation",
        "title": "Risk begins outside the scanner room",
        "body": "The MRI magnet produces a strong field even between scans. The field can turn ferromagnetic objects into projectiles, move implants, and disrupt electronics. Some implants can heat during scanning. MRI areas have four zones. Zone I is open to the public. Zone II is for reception, screening, and preparation. Zone III has restricted access. Zone IV houses the scanner. Screen patients, anyone accompanying them, and staff. Any implant, device, possible metal fragment, pregnancy, tattoo, or medication patch calls for a pause while the team assesses it. The team checks labels for MR Safe, MR Conditional (safe only under specified conditions), or MR Unsafe. Treat unidentified items as unsafe until evaluated.",
        "keyPoints": [
          "The magnetic field is present even when no scan is running.",
          "Follow the screening questionnaire, staff review, preparation, metal detection, and room entry in order.",
          "New screening information means pausing for the team to assess it."
        ]
      },
      "interaction:rtg-2026:m11:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the lesson on electricity and magnetism, what did you do when you found metal in your pocket at the MRI room door?",
        "help": "Think about where the magnetic field extends and who checks belongings.",
        "feedback": {
          "correct": "Stopping outside keeps the object from moving closer to the magnet. The screening team can check what you found.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the lesson on electricity and magnetism, what did you do when you found metal in your pocket at the MRI room door?",
        "options": {
          "option:rtg-2026:m11:aula-01:i1:a": {
            "label": "Hurry inside and stay away from the scanner",
            "explanation": "The field extends beyond the scanner. Think back to what you did outside the door."
          },
          "option:rtg-2026:m11:aula-01:i1:b": {
            "label": "Hold on tightly to the object during the visit",
            "explanation": "Holding an iron object won't stop the magnetic field from pulling on it. Think about where to take action."
          },
          "option:rtg-2026:m11:aula-01:i1:c": {
            "label": "Stop at the door, notify the team, and wait",
            "explanation": "Stopping outside keeps the object from moving closer to the magnet. The screening team can check what you found."
          },
          "option:rtg-2026:m11:aula-01:i1:d": {
            "label": "Leave the object on the hallway floor and go in",
            "explanation": "That skips the team's check for other objects. Review the order of the safety steps."
          }
        }
      },
      "interaction:rtg-2026:m11:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each MRI zone to its role, as described in this lesson.",
        "help": "Walk from the public hallway to the magnet in your mind. What changes at each step?",
        "feedback": {
          "correct": "Access becomes more restricted with each zone. Screening starts in Zone II to keep incompatible people and objects from reaching Zones III and IV.",
          "incorrect": "Review the route from public access to the scanner room. Each zone is more restricted than the last."
        },
        "prompt": "Match each MRI zone to its role, as described in this lesson.",
        "pairs": {
          "pair:rtg-2026:m11:aula-01:i2:1": {
            "left": "Zone I",
            "right": "Public access, such as a general reception area"
          },
          "pair:rtg-2026:m11:aula-01:i2:2": {
            "left": "Zone II",
            "right": "Reception, screening questionnaire, and preparation"
          },
          "pair:rtg-2026:m11:aula-01:i2:3": {
            "left": "Zone III",
            "right": "Restricted area next to the scanner room"
          },
          "pair:rtg-2026:m11:aula-01:i2:4": {
            "left": "Zone IV",
            "right": "Room that houses the MRI scanner"
          }
        }
      },
      "interaction:rtg-2026:m11:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the entry steps in the order taught in this lesson, from arrival to the scanner room.",
        "help": "Think about what each step depends on.",
        "feedback": {
          "correct": "Screening information comes first. Metal detection is the final check before the scanner room, and earlier checks still matter.",
          "incorrect": "Start with the screening information and the team's review. Preparation, detection, and room entry follow."
        },
        "prompt": "Put the entry steps in the order taught in this lesson, from arrival to the scanner room.",
        "items": {
          "item:rtg-2026:m11:aula-01:i3:4": "Go through metal detection",
          "item:rtg-2026:m11:aula-01:i3:2": "Have the screening team review the answers",
          "item:rtg-2026:m11:aula-01:i3:3": "Change clothes and remove belongings",
          "item:rtg-2026:m11:aula-01:i3:1": "Check in and complete the screening questionnaire in Zone II",
          "item:rtg-2026:m11:aula-01:i3:5": "Enter Zone IV with the team"
        }
      },
      "interaction:rtg-2026:m11:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do with that information?",
        "help": "Compare what she checked on the form with what she just told you.",
        "feedback": {
          "correct": "Her account conflicts with the form and suggests a possible implant. Pause and report it so the imaging professional can identify the device.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do with that information?",
        "context": "In this simulation, you're helping screen Ms. Marta in Zone II. She marked \"no\" for implants. As she puts away her earrings, she mentions surgery for a brain aneurysm years ago. \"They put in a little clip.\" The diagnostic imaging professional overseeing screening is just steps away in the control room.",
        "options": {
          "option:rtg-2026:m11:aula-01:i4:a": {
            "label": "Pause preparation and tell the imaging professional what she said",
            "explanation": "Her account conflicts with the form and suggests a possible implant. Pause and report it so the imaging professional can identify the device."
          },
          "option:rtg-2026:m11:aula-01:i4:b": {
            "label": "Continue preparation because she signed the form",
            "explanation": "New information still matters after signing. Treat an unidentified implant as unsafe until the team can evaluate it."
          },
          "option:rtg-2026:m11:aula-01:i4:c": {
            "label": "Ask for the clip model and decide if it's compatible",
            "explanation": "The team evaluates implant safety. A patient's memory alone can't verify the device."
          },
          "option:rtg-2026:m11:aula-01:i4:d": {
            "label": "Note it on the back of the form and continue to avoid a delay",
            "explanation": "The patient would be moving toward the magnet while the information sits on the form. Pause and tell the team."
          }
        }
      },
      "interaction:rtg-2026:m11:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do at that moment?",
        "help": "Who needs screening before entering? Think about the effect of the field on steel.",
        "feedback": {
          "correct": "Keeping the cylinder out of Zone IV prevents a projectile incident. The team controls entry and knows which equipment can go in.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do at that moment?",
        "context": "Mr. Jorge is on the scanner table in Zone IV, ready to start. A new patient transporter wheels a standard oxygen cylinder to the door at the inpatient unit's request. From the Zone III hallway, you hear him ask if he can take it in and leave it by the patient.",
        "options": {
          "option:rtg-2026:m11:aula-01:i5:a": {
            "label": "Open the door and ask him to leave the cylinder just inside",
            "explanation": "The field extends to the doorway. The magnet could pull a standard cylinder from his hands and turn it into a projectile."
          },
          "option:rtg-2026:m11:aula-01:i5:b": {
            "label": "Carry the cylinder in yourself, slowly and carefully",
            "explanation": "Moving carefully won't reduce the pull on a steel cylinder. It could become a projectile while the patient is on the table."
          },
          "option:rtg-2026:m11:aula-01:i5:c": {
            "label": "Say you don't know and go back to what you were doing",
            "explanation": "He might enter if you leave him at the door. Ask him to stop and call the team."
          },
          "option:rtg-2026:m11:aula-01:i5:d": {
            "label": "Ask him to stop outside and call the team in charge",
            "explanation": "Keeping the cylinder out of Zone IV prevents a projectile incident. The team controls entry and knows which equipment can go in."
          }
        }
      },
      "step:rtg-2026:m11:aula-01:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can identify the four zones and follow the screening steps. Pause for an implant, a device, a metal object, or a statement that conflicts with the form. Describe what you found and call the team.",
        "dialogue": {
          "lines": [
            {
              "text": "When in doubt, keep the door closed. You can reschedule a scan. You can't undo a projectile incident."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m11:aula-02": {
      "step:rtg-2026:m11:aula-02:abertura": {
        "kind": "presentation",
        "title": "Magnetic Fields, RF, and Scanner Components",
        "body": "Today you'll learn what the main magnet, gradients, and RF coil do and how to explain them accurately.",
        "dialogue": {
          "setting": "MRI control room (simulation)",
          "lines": [
            {
              "text": "So the magnet pulls the water in your body and the scanner takes a picture? Is the noise the magnet spinning?"
            },
            {
              "text": "Nothing spins inside this scanner, and the patient's water stays in place."
            },
            {
              "text": "Three sets of coils, three jobs. Which one makes the noise?"
            }
          ]
        }
      },
      "step:rtg-2026:m11:aula-02:conceito": {
        "kind": "presentation",
        "title": "Three fields and what they do",
        "body": "The main magnet is superconducting. Liquid helium cools its coils to about −269 °C so they can maintain a strong, steady field. Hydrogen nuclei act like tiny magnets. Slightly more point with the field than against it, with a net excess of about 9 per 2,000,000 at 1.5 T. That excess creates the magnetization MRI measures. Saying \"the protons align\" is shorthand for this effect. The radiofrequency (RF) coil sends pulses that disturb the magnetization and receives the returning signal. Weaker gradient coils vary the field with position to locate the signal. Rapid switching makes the noise.",
        "keyPoints": [
          "The main magnet maintains a strong, steady field that is always present.",
          "The RF coil sends the pulse and receives the signal. RF transfers energy and can cause heating.",
          "Gradient coils locate the signal and produce the noise during the scan."
        ]
      },
      "interaction:rtg-2026:m11:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In electricity and magnetism, you matched measurements to their units. The MRI door sign mentions tesla. What does it measure?",
        "help": "Think back to the lesson. Each unit matched a different measurement.",
        "feedback": {
          "correct": "Tesla measures the magnetic field. An MRI magnet produces a field tens of thousands of times as strong as Earth's.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In electricity and magnetism, you matched measurements to their units. The MRI door sign mentions tesla. What does it measure?",
        "options": {
          "option:rtg-2026:m11:aula-02:i1:a": {
            "label": "The voltage between the tube electrodes",
            "explanation": "Voltage is measured in volts. Think back to the measurement that went with tesla."
          },
          "option:rtg-2026:m11:aula-02:i1:b": {
            "label": "The strength of the magnetic field",
            "explanation": "Tesla measures the magnetic field. An MRI magnet produces a field tens of thousands of times as strong as Earth's."
          },
          "option:rtg-2026:m11:aula-02:i1:c": {
            "label": "The charge that passes through the circuit",
            "explanation": "Charge is measured in coulombs. Revisit the pairs from that lesson."
          },
          "option:rtg-2026:m11:aula-02:i1:d": {
            "label": "The current flowing through the coil",
            "explanation": "Current is measured in amperes. The door sign refers to another measurement."
          }
        }
      },
      "interaction:rtg-2026:m11:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each scanner component to its job, as taught in this lesson.",
        "help": "Pick which field is steady, which varies, and which delivers a pulse.",
        "feedback": {
          "correct": "The main magnet creates the magnetization. RF perturbs it and receives the signal. The gradients tell us where the signal comes from.",
          "incorrect": "Think again about which component holds the field steady, which varies it with position, and which transmits and receives."
        },
        "prompt": "Match each scanner component to its job, as taught in this lesson.",
        "pairs": {
          "pair:rtg-2026:m11:aula-02:i2:1": {
            "left": "Main magnet",
            "right": "Maintains the strong, steady field"
          },
          "pair:rtg-2026:m11:aula-02:i2:2": {
            "left": "Gradient coils",
            "right": "Vary the field with position to locate the signal"
          },
          "pair:rtg-2026:m11:aula-02:i2:3": {
            "left": "RF coil",
            "right": "Sends radiofrequency pulses and receives the signal"
          },
          "pair:rtg-2026:m11:aula-02:i2:4": {
            "left": "Liquid helium",
            "right": "Keeps the magnet's superconducting coils cold"
          }
        }
      },
      "interaction:rtg-2026:m11:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Duda wrote four statements in her notebook. Which explains where the magnetization measured in MRI comes from?",
        "help": "Does the field move matter or orient nuclei? How many point with it?",
        "feedback": {
          "correct": "At 1.5 T, the excess is about 9 in 2,000,000 nuclei. Added across the tissue, it creates the magnetization we measure.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Duda wrote four statements in her notebook. Which explains where the magnetization measured in MRI comes from?",
        "options": {
          "option:rtg-2026:m11:aula-02:i3:a": {
            "label": "The magnet drags water in the body to the center of the bore",
            "explanation": "The field orients hydrogen nuclei while the water stays in place. Think back to what the field does."
          },
          "option:rtg-2026:m11:aula-02:i3:b": {
            "label": "All hydrogen nuclei point in the same direction",
            "explanation": "Almost half point against the field. Think about the size of the excess that points with it."
          },
          "option:rtg-2026:m11:aula-02:i3:c": {
            "label": "Radiofrequency creates new nuclei, which emit the signal",
            "explanation": "RF perturbs the magnetization the field has already created. Review which component acts first."
          },
          "option:rtg-2026:m11:aula-02:i3:d": {
            "label": "A small net excess of nuclei aligns with the field",
            "explanation": "At 1.5 T, the excess is about 9 in 2,000,000 nuclei. Added across the tissue, it creates the magnetization we measure."
          }
        }
      },
      "interaction:rtg-2026:m11:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: How do you handle his request?",
        "help": "What makes the noise, and who oversees hearing protection for the patient?",
        "feedback": {
          "correct": "Explain in plain language that rapid gradient switching makes noise that can damage hearing. Tell the team so they can address the discomfort and protect his hearing.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How do you handle his request?",
        "context": "In this simulation, Mr. Jorge is on the table while the imaging professional gets the coil. He asks why he needs hearing protection \"if it's just a magnet sitting there.\" The protection bothers him, and he'd rather go without it. The scan hasn't started.",
        "options": {
          "option:rtg-2026:m11:aula-02:i4:a": {
            "label": "Agree and put the protection away because he's an adult",
            "explanation": "Gradient noise can damage hearing. Tell the imaging professional about the request before making any change."
          },
          "option:rtg-2026:m11:aula-02:i4:b": {
            "label": "Say the magnet is spinning and the noise will pass soon",
            "explanation": "The gradients switch rapidly and make the noise. Saying the magnet spins gives a false explanation and leaves his request unanswered."
          },
          "option:rtg-2026:m11:aula-02:i4:c": {
            "label": "Explain the noise and tell the imaging professional the request",
            "explanation": "Explain in plain language that rapid gradient switching makes noise that can damage hearing. Tell the team so they can address the discomfort and protect his hearing."
          },
          "option:rtg-2026:m11:aula-02:i4:d": {
            "label": "Insist he wear the protection without telling the team",
            "explanation": "That leaves the discomfort unresolved, and the team never hears his concern. Think about who can adjust his hearing protection."
          }
        }
      },
      "interaction:rtg-2026:m11:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A student in another class asks why MRI can warm the body a little during a long scan. Which explanation is physically accurate?",
        "help": "Review the jobs of the components. Which sends energy toward the body during scanning?",
        "feedback": {
          "correct": "RF pulses transfer energy to the body. Some becomes heat. The risk increases during long scans, which is why the team monitors heating.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A student in another class asks why MRI can warm the body a little during a long scan. Which explanation is physically accurate?",
        "options": {
          "option:rtg-2026:m11:aula-02:i5:a": {
            "label": "Radiofrequency pulses transfer energy to tissue",
            "explanation": "RF pulses transfer energy to the body. Some becomes heat. The risk increases during long scans, which is why the team monitors heating."
          },
          "option:rtg-2026:m11:aula-02:i5:b": {
            "label": "The main magnet heats blood by attracting the iron in it",
            "explanation": "The steady field leaves the blood in place and doesn't heat the body. Which component sends energy during the scan?"
          },
          "option:rtg-2026:m11:aula-02:i5:c": {
            "label": "Liquid helium heats the bore where the patient lies",
            "explanation": "Helium cools the magnet coils and stays isolated from the patient. Think again about the source of the energy."
          },
          "option:rtg-2026:m11:aula-02:i5:d": {
            "label": "Friction from the gradient coils warms the air in the room",
            "explanation": "Gradients produce the scan noise. Look to another component for the energy transferred to tissue."
          }
        }
      },
      "step:rtg-2026:m11:aula-02:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can explain each job. The magnet holds the main field steady. RF perturbs the magnetization and receives the signal. Gradients locate the signal and make the noise. You can explain why nothing spins and the water stays in place.",
        "dialogue": {
          "lines": [
            {
              "text": "Next we'll see what the coil picks up after the pulse."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m11:aula-03": {
      "step:rtg-2026:m11:aula-03:abertura": {
        "kind": "presentation",
        "title": "Signal and Relaxation",
        "body": "Today you'll learn to read a schematic of signal over time and explain what T1 and T2 describe for each tissue.",
        "dialogue": {
          "setting": "Teaching lab",
          "lines": [
            {
              "text": "The RF pulse is over. Now the coil just listens. What does it pick up, and for how long?"
            },
            {
              "text": "I read that protons \"stand back up\" and release energy. Is that what makes the image?"
            },
            {
              "text": "That's a helpful picture up to a point. Watch the magnetization of the whole tissue. A single proton can't tell the whole story."
            }
          ]
        }
      },
      "step:rtg-2026:m11:aula-03:conceito": {
        "kind": "presentation",
        "title": "Two clocks after the pulse",
        "body": "An RF pulse tips the magnetization away from the main field. The transverse component rotates and induces a voltage in the coil. That's the signal. Two processes happen together after the pulse. Transverse magnetization decays as the nuclei stop rotating together, and the signal fades. Its characteristic time is T2. The longitudinal magnetization along the main field recovers by exchanging energy with its surroundings. Its characteristic time is T1. In tissues, T2 is shorter than T1, and each tissue has its own pair of values. Smooth curves model the average behavior of many nuclei.",
        "keyPoints": [
          "Rotating transverse magnetization induces a voltage in the coil, creating the signal.",
          "T2 describes how quickly the signal decays. T1 describes how quickly longitudinal magnetization recovers.",
          "A shorter T1 means faster recovery. A longer T2 means the signal lasts longer."
        ]
      },
      "interaction:rtg-2026:m11:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the electricity and magnetism lab kit, when did the meter connected to the coil register a voltage?",
        "help": "Compare the magnet at rest with the magnet in motion. When did the field through the coil change?",
        "feedback": {
          "correct": "A changing field induces voltage. The same principle lets rotating magnetization produce a signal in the MRI coil.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the electricity and magnetism lab kit, when did the meter connected to the coil register a voltage?",
        "options": {
          "option:rtg-2026:m11:aula-03:i1:a": {
            "label": "While the field through the coil was changing",
            "explanation": "A changing field induces voltage. The same principle lets rotating magnetization produce a signal in the MRI coil."
          },
          "option:rtg-2026:m11:aula-03:i1:b": {
            "label": "Whenever a strong magnet sat still inside the coil",
            "explanation": "A strong, steady field produces no voltage. Think back to what had to happen to the field in the lab kit."
          },
          "option:rtg-2026:m11:aula-03:i1:c": {
            "label": "Only when a battery was connected to the circuit",
            "explanation": "A changing field can produce voltage by induction without a battery. Compare the two moments in the lab demonstration."
          },
          "option:rtg-2026:m11:aula-03:i1:d": {
            "label": "Only when the coil was far from the magnet",
            "explanation": "Far from the magnet, the field through the coil is weak. What matters for induction is a change in the field over time."
          }
        }
      },
      "interaction:rtg-2026:m11:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the changes in tissue magnetization in the order taught in this lesson for one measurement cycle.",
        "help": "For each step, ask what must happen first.",
        "feedback": {
          "correct": "The signal lasts only as long as transverse magnetization rotates. T2 is shorter than T1, so the signal fades before recovery finishes.",
          "incorrect": "Check what causes each step. The pulse creates transverse magnetization, and that magnetization creates the signal that later decays."
        },
        "prompt": "Put the changes in tissue magnetization in the order taught in this lesson for one measurement cycle.",
        "items": {
          "item:rtg-2026:m11:aula-03:i2:1": "Magnetization rests along the main field",
          "item:rtg-2026:m11:aula-03:i2:5": "Longitudinal magnetization finishes recovering at the rate described by T1",
          "item:rtg-2026:m11:aula-03:i2:4": "The signal decays at the rate described by T2",
          "item:rtg-2026:m11:aula-03:i2:3": "Transverse magnetization rotates and induces a signal in the coil",
          "item:rtg-2026:m11:aula-03:i2:2": "An RF pulse tips the magnetization"
        }
      },
      "interaction:rtg-2026:m11:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: These numbers are for illustration only. At 500 ms, longitudinal magnetization has recovered to 80% in tissue A and 40% in tissue B. At 2,000 ms, A is at 100% and B at 85%. What do the values show?",
        "help": "Compare both tissues at the same time point. Which has recovered more?",
        "feedback": {
          "correct": "At 500 ms, A has recovered twice as much as B. Faster recovery means a shorter T1.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "These numbers are for illustration only. At 500 ms, longitudinal magnetization has recovered to 80% in tissue A and 40% in tissue B. At 2,000 ms, A is at 100% and B at 85%. What do the values show?",
        "options": {
          "option:rtg-2026:m11:aula-03:i3:a": {
            "label": "Tissue B has a shorter T1 because it ends below A",
            "explanation": "A lower value at the same time point means slower recovery. Think back to what a shorter T1 means."
          },
          "option:rtg-2026:m11:aula-03:i3:b": {
            "label": "Both tissues have the same T1 because both recover",
            "explanation": "Both recover at different rates. Compare their values at 500 ms."
          },
          "option:rtg-2026:m11:aula-03:i3:c": {
            "label": "Tissue A has a shorter T1 because it recovers sooner",
            "explanation": "At 500 ms, A has recovered twice as much as B. Faster recovery means a shorter T1."
          },
          "option:rtg-2026:m11:aula-03:i3:d": {
            "label": "Tissue A loses signal sooner because it has a shorter T2",
            "explanation": "These values describe longitudinal recovery, which is governed by T1. They don't tell you about T2."
          }
        }
      },
      "interaction:rtg-2026:m11:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each term to what it describes in this lesson.",
        "help": "First identify the two components of magnetization. Then assign each its own clock.",
        "feedback": {
          "correct": "The coil detects transverse magnetization, which decays with T2. Longitudinal magnetization recovers with T1.",
          "incorrect": "Check which time constant describes a fading signal and which describes recovery."
        },
        "prompt": "Match each term to what it describes in this lesson.",
        "pairs": {
          "pair:rtg-2026:m11:aula-03:i4:1": {
            "left": "Transverse magnetization",
            "right": "The tipped component that rotates and induces the signal"
          },
          "pair:rtg-2026:m11:aula-03:i4:2": {
            "left": "Longitudinal magnetization",
            "right": "The component along the field, which recovers after the pulse"
          },
          "pair:rtg-2026:m11:aula-03:i4:3": {
            "left": "T1",
            "right": "Characteristic time for longitudinal recovery"
          },
          "pair:rtg-2026:m11:aula-03:i4:4": {
            "left": "T2",
            "right": "Characteristic time for signal decay"
          }
        }
      },
      "interaction:rtg-2026:m11:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Another illustrative example shows two tissue signals after the pulse. At 80 ms, tissue C retains 70% of its initial signal and tissue D retains 20%. What can you conclude?",
        "help": "Are you measuring recovery or decay? How fast does it happen in each tissue?",
        "feedback": {
          "correct": "C retains more signal than D at the same time point. Transverse magnetization lasting longer means a longer T2.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Another illustrative example shows two tissue signals after the pulse. At 80 ms, tissue C retains 70% of its initial signal and tissue D retains 20%. What can you conclude?",
        "options": {
          "option:rtg-2026:m11:aula-03:i5:a": {
            "label": "Tissue D has a longer T2 because it lost more signal",
            "explanation": "At the same time point, losing more signal means faster decay. Think again about what a longer T2 does."
          },
          "option:rtg-2026:m11:aula-03:i5:b": {
            "label": "Tissue C has a longer T2 because its signal lasts longer",
            "explanation": "C retains more signal than D at the same time point. Transverse magnetization lasting longer means a longer T2."
          },
          "option:rtg-2026:m11:aula-03:i5:c": {
            "label": "Tissue C has a shorter T1 because it's further along",
            "explanation": "These values show the signal fading, which T2 describes. They don't tell you about T1."
          },
          "option:rtg-2026:m11:aula-03:i5:d": {
            "label": "Both tissues have the same T2 because both lose signal",
            "explanation": "Both signals decay, but at different rates: 70% versus 20% remaining at the same time. Review the comparison."
          }
        }
      },
      "step:rtg-2026:m11:aula-03:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can explain where the signal comes from, separate transverse decay (T2) from longitudinal recovery (T1), and use a model to compare tissues. The curves describe how each process evolves.",
        "dialogue": {
          "lines": [
            {
              "text": "Remember the two clocks. Next, the scanner will choose when to check each one."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m11:aula-04": {
      "step:rtg-2026:m11:aula-04:abertura": {
        "kind": "presentation",
        "title": "Sequences and Weighting",
        "body": "Today you'll learn how TR and TE affect image contrast and how to check a series against the protocol.",
        "dialogue": {
          "setting": "Control room (simulation)",
          "lines": [
            {
              "text": "Same slice, two series. The cerebrospinal fluid is dark in one and bright in the other. The patient hasn't changed."
            },
            {
              "text": "Then what did change? Same magnet, same coil."
            },
            {
              "text": "The scanner looked at a different time. Look for two settings on the screen: TR and TE."
            }
          ]
        }
      },
      "step:rtg-2026:m11:aula-04:conceito": {
        "kind": "presentation",
        "title": "Timing changes what you see",
        "body": "Repetition time (TR) is the interval between excitation pulses. Echo time (TE) is the interval from excitation to signal readout. At a short TR, tissues with a short T1 recover more between pulses and produce more signal. This yields T1 weighting, with dark fluid and bright fat. At a long TR and long TE, tissues with a long T2 retain signal. This yields T2 weighting, with bright fluid. In a spin-echo example at 1.5 T, TR/TE are 500/20 ms for T1 and 2,000/80 ms for T2. Every image mixes contributions. Weighting makes one stand out. Use the department protocol for clinical settings.",
        "keyPoints": [
          "A sequence is a pattern of pulses and readouts with timing such as TR and TE.",
          "T1 weighting uses short TR and TE. T2 weighting uses long TR and TE.",
          "Fluid has a long T1 and T2. It appears dark on T1-weighted images and bright on T2-weighted images."
        ]
      },
      "interaction:rtg-2026:m11:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the last lesson, you identified two processes after the pulse. Which one does T1 describe?",
        "help": "One time constant tracks something fading. The other tracks something coming back.",
        "feedback": {
          "correct": "T1 describes recovery along the main field. A short TR draws out that difference between tissues.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the last lesson, you identified two processes after the pulse. Which one does T1 describe?",
        "options": {
          "option:rtg-2026:m11:aula-04:i1:a": {
            "label": "The decay of the signal received by the coil",
            "explanation": "T2 describes signal decay. Think back to which time constant describes recovery."
          },
          "option:rtg-2026:m11:aula-04:i1:b": {
            "label": "The duration of each radiofrequency pulse",
            "explanation": "Pulse duration is a scanner setting. Review the two time constants that describe tissue."
          },
          "option:rtg-2026:m11:aula-04:i1:c": {
            "label": "Rapid switching of the current in the gradients",
            "explanation": "Gradient switching explains noise and signal location. T1 describes a property of tissue."
          },
          "option:rtg-2026:m11:aula-04:i1:d": {
            "label": "Recovery of longitudinal magnetization",
            "explanation": "T1 describes recovery along the main field. A short TR draws out that difference between tissues."
          }
        }
      },
      "interaction:rtg-2026:m11:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Two tissues receive repeated pulses close together. Tissue A has a short T1 and tissue B has a long T1. Which will have recovered more magnetization by the next pulse?",
        "help": "Both tissues wait the same amount of time. Think about how quickly each recovers.",
        "feedback": {
          "correct": "With a short T1, A recovers more between pulses and produces more signal. A short TR distinguishes tissues by T1.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Two tissues receive repeated pulses close together. Tissue A has a short T1 and tissue B has a long T1. Which will have recovered more magnetization by the next pulse?",
        "options": {
          "option:rtg-2026:m11:aula-04:i2:a": {
            "label": "Tissue B, because a long T1 preserves more magnetization",
            "explanation": "A long T1 means slow recovery. B recovers little in a short interval. Review what T1 describes."
          },
          "option:rtg-2026:m11:aula-04:i2:b": {
            "label": "Tissue A, because it recovers more in the same interval",
            "explanation": "With a short T1, A recovers more between pulses and produces more signal. A short TR distinguishes tissues by T1."
          },
          "option:rtg-2026:m11:aula-04:i2:c": {
            "label": "Both equally, because the interval is the same",
            "explanation": "Both get the same interval, but their recovery rates differ. Think again about what separates A from B."
          },
          "option:rtg-2026:m11:aula-04:i2:d": {
            "label": "Neither, because a short interval wipes out the signal",
            "explanation": "A short interval limits recovery. The tissue with the shorter T1 still has time to recover more."
          }
        }
      },
      "interaction:rtg-2026:m11:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each term with its meaning in this lesson.",
        "help": "Start with the two timing abbreviations. The weighting follows from them.",
        "feedback": {
          "correct": "TR controls how much each tissue recovers. TE controls how much signal remains at readout. Together they determine which contribution stands out.",
          "incorrect": "Review what the two time settings highlight. Short times emphasize T1 differences, and long times emphasize T2 differences in this example."
        },
        "prompt": "Match each term with its meaning in this lesson.",
        "pairs": {
          "pair:rtg-2026:m11:aula-04:i3:1": {
            "left": "TR",
            "right": "Time between excitation pulses"
          },
          "pair:rtg-2026:m11:aula-04:i3:2": {
            "left": "TE",
            "right": "Time from excitation to signal readout"
          },
          "pair:rtg-2026:m11:aula-04:i3:3": {
            "left": "T1 weighting",
            "right": "Short TR and TE, with dark fluid"
          },
          "pair:rtg-2026:m11:aula-04:i3:4": {
            "left": "T2 weighting",
            "right": "Long TR and TE, with bright fluid"
          }
        }
      },
      "interaction:rtg-2026:m11:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do when you notice the difference?",
        "help": "Compare the timing on the console with the lesson example. Who resolves a protocol mismatch?",
        "feedback": {
          "correct": "The console settings fit the T1 example, while the protocol calls for T2. Describe what you saw so the imaging professional in charge can resolve it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do when you notice the difference?",
        "context": "In this simulation, the department's printed protocol calls for T2 weighting in series 3. On the console, series 3 shows a TR of 500 ms and a TE of 20 ms, the training example for T1. The imaging professional is on the phone in the same room. The scan hasn't started.",
        "options": {
          "option:rtg-2026:m11:aula-04:i4:a": {
            "label": "Hold the scan, tell the imaging professional what you see, and wait",
            "explanation": "The console settings fit the T1 example, while the protocol calls for T2. Describe what you saw so the imaging professional in charge can resolve it."
          },
          "option:rtg-2026:m11:aula-04:i4:b": {
            "label": "Change the values to 2,000 ms and 80 ms and start the series",
            "explanation": "The values are from a training example. Choosing the settings yourself means departing from the protocol. Think about who can make the adjustment."
          },
          "option:rtg-2026:m11:aula-04:i4:c": {
            "label": "Start anyway because you can repeat the series later",
            "explanation": "A series outside the protocol spends the patient's time in the scanner and may be unusable. Check what the console shows."
          },
          "option:rtg-2026:m11:aula-04:i4:d": {
            "label": "Cross out the printed protocol so it matches the console",
            "explanation": "Changing the record to fit the console hides the mismatch. You need the team to resolve it."
          }
        }
      },
      "interaction:rtg-2026:m11:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Two series show the same slice of a knee. In series X the joint fluid appears bright. In series Y it appears dark and the fat appears bright. Which description fits the lesson?",
        "help": "Use the fluid as a reference and compare the two descriptions.",
        "feedback": {
          "correct": "Bright fluid suggests T2 weighting. Dark fluid with bright fat suggests T1 weighting. You're describing image appearance here.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Two series show the same slice of a knee. In series X the joint fluid appears bright. In series Y it appears dark and the fat appears bright. Which description fits the lesson?",
        "options": {
          "option:rtg-2026:m11:aula-04:i5:a": {
            "label": "X is T1-weighted and Y is T2-weighted",
            "explanation": "Bright fluid appears with long TR and TE in this example. Think about which weighting shows dark fluid."
          },
          "option:rtg-2026:m11:aula-04:i5:b": {
            "label": "Both are T1-weighted with different brightness settings",
            "explanation": "Display brightness doesn't reverse how fluid appears relative to other tissues. Review what changes with weighting."
          },
          "option:rtg-2026:m11:aula-04:i5:c": {
            "label": "X is T2-weighted and Y is T1-weighted",
            "explanation": "Bright fluid suggests T2 weighting. Dark fluid with bright fat suggests T1 weighting. You're describing image appearance here."
          },
          "option:rtg-2026:m11:aula-04:i5:d": {
            "label": "Both are T2-weighted but acquired at different times",
            "explanation": "Fluid is bright on a T2-weighted image in this example. Check the appearance of fluid in series Y."
          }
        }
      },
      "step:rtg-2026:m11:aula-04:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can explain TR and TE, why short times emphasize T1 and long times emphasize T2 in this example, and how fluid can help identify weighting. Pause and ask the team if the settings don't match the protocol.",
        "dialogue": {
          "lines": [
            {
              "text": "The department sets the protocol. If the console shows something different, talk to the team before you press Start."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m11:aula-05": {
      "step:rtg-2026:m11:aula-05:abertura": {
        "kind": "presentation",
        "title": "Coils, Positioning, and Artifacts",
        "body": "Today you'll connect coil choice, positioning, and motion to image quality and recognize three artifacts.",
        "dialogue": {
          "setting": "Imaging room with the magnet in the background (simulation)",
          "lines": [
            {
              "text": "We're scanning Mr. Jorge's right knee. Which coil do you grab, the large coil built into the scanner or the knee coil?"
            },
            {
              "text": "The knee coil. It sits close to the area. But why does distance matter so much?"
            },
            {
              "text": "Can I cross my hands over my stomach? That's more comfortable for me.",
              "name": "Mr. Jorge"
            },
            {
              "text": "Good question for this lesson. Position affects both image quality and safety."
            }
          ]
        }
      },
      "step:rtg-2026:m11:aula-05:conceito": {
        "kind": "presentation",
        "title": "Stay Close, Stay Still, Avoid Loops",
        "body": "A receiver coil picks up more signal nearby. A good fit gives stronger signal and a less grainy image. That's why there are coils for the knee, head, and spine. Three artifacts tell you what happened during the scan. Motion causes ghosting and blurring. Comfort, clear instructions, and support help reduce it. Metal causes a signal void and distortion. Wraparound (aliasing) occurs when anatomy outside the field of view appears on the opposite side. Positioning also protects the patient. Skin-to-skin contact or a cable loop against the body can create a path for RF heating. Dry, nonconductive pads keep skin away from other skin, cables, and the bore wall.",
        "keyPoints": [
          "A coil that fits close to the area picks up more signal.",
          "Motion, metal, and wraparound leave different marks on the image.",
          "Avoid skin-to-skin contact and cable loops. Use pads to lower the risk of burns."
        ]
      },
      "interaction:rtg-2026:m11:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the scanner components lesson, what did the RF coil do after sending the pulse?",
        "help": "Remember the three jobs: hold steady, vary, and send. What comes after sending?",
        "feedback": {
          "correct": "The RF coil also listens. Today you'll see why the coil that listens should sit close to the area being scanned.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the scanner components lesson, what did the RF coil do after sending the pulse?",
        "options": {
          "option:rtg-2026:m11:aula-05:i1:a": {
            "label": "Keep the main magnet's field steady",
            "explanation": "The main magnet keeps the field steady. Recall what the RF coil does after it transmits."
          },
          "option:rtg-2026:m11:aula-05:i1:b": {
            "label": "Vary the field by position in the body",
            "explanation": "The gradients vary the field by position. Review the three jobs."
          },
          "option:rtg-2026:m11:aula-05:i1:c": {
            "label": "Pick up the signal from the magnetization",
            "explanation": "The RF coil also listens. Today you'll see why the coil that listens should sit close to the area being scanned."
          },
          "option:rtg-2026:m11:aula-05:i1:d": {
            "label": "Cool the coils with liquid helium",
            "explanation": "Cooling is part of the magnet system. Recall which component transmits and what it does next."
          }
        }
      },
      "interaction:rtg-2026:m11:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each situation during the scan with the mark it leaves on the image.",
        "help": "Think about what happens in each case. Something moves, disrupts the field, lies outside it, or sits too far away.",
        "feedback": {
          "correct": "Each mark points to a cause during the scan. Recognizing the mark is the first step in describing the problem to the team.",
          "incorrect": "Two marks are matched to the wrong causes. What blurs, what erases signal and distorts, what wraps around, and what weakens signal?"
        },
        "prompt": "Match each situation during the scan with the mark it leaves on the image.",
        "pairs": {
          "pair:rtg-2026:m11:aula-05:i2:1": {
            "left": "The patient moves during the series",
            "right": "Ghosting and blurring"
          },
          "pair:rtg-2026:m11:aula-05:i2:2": {
            "left": "A metal object is in the area",
            "right": "Signal void with distortion around it"
          },
          "pair:rtg-2026:m11:aula-05:i2:3": {
            "left": "Anatomy outside the field of view",
            "right": "A body part appears on the opposite side"
          },
          "pair:rtg-2026:m11:aula-05:i2:4": {
            "left": "The coil is far from the area",
            "right": "Weak signal and a grainy image"
          }
        }
      },
      "interaction:rtg-2026:m11:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the simulation, Mr. Jorge's first knee series shows ghosting and blurring. He says he couldn't keep his leg still. Which step addresses the cause of the artifact?",
        "help": "What did the patient say was the cause, and what would reduce it?",
        "feedback": {
          "correct": "Motion causes ghosting and blurring. Comfort, support, and clear instructions help reduce motion before the series is repeated.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the simulation, Mr. Jorge's first knee series shows ghosting and blurring. He says he couldn't keep his leg still. Which step addresses the cause of the artifact?",
        "options": {
          "option:rtg-2026:m11:aula-05:i3:a": {
            "label": "Check comfort and support with the team, then ask him to hold still",
            "explanation": "Motion causes ghosting and blurring. Comfort, support, and clear instructions help reduce motion before the series is repeated."
          },
          "option:rtg-2026:m11:aula-05:i3:b": {
            "label": "Trade the knee coil for the larger coil that's built into the scanner",
            "explanation": "Moving the coil farther away weakens the signal and won't keep the leg still. Review what caused the mark."
          },
          "option:rtg-2026:m11:aula-05:i3:c": {
            "label": "Use a larger field of view so that more anatomy fits in the image",
            "explanation": "A larger field of view addresses wraparound. Look at what the first series showed."
          },
          "option:rtg-2026:m11:aula-05:i3:d": {
            "label": "Check for metal in his clothing since the mark points to an iron object",
            "explanation": "Metal causes a signal void with distortion. The patient already told you what happened. Think back to what he said."
          }
        }
      },
      "interaction:rtg-2026:m11:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do before the table moves in?",
        "help": "Think about the contact points: skin, cable, and bore wall. Who is responsible for repositioning the patient?",
        "feedback": {
          "correct": "Crossed hands, a looped cable, and contact with the bore are the three heating risks from the lesson. Reporting them lets the team reposition her and use dry, nonconductive pads.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do before the table moves in?",
        "context": "Ms. Marta is positioned for an abdominal scan. Before the table moves in, you notice three things. Her hands are crossed over her stomach, the coil cable loops against her arm, and her elbow touches the bore wall. The imaging professional in charge has their back to you while adjusting her hearing protection.",
        "options": {
          "option:rtg-2026:m11:aula-05:i4:a": {
            "label": "Leave her as she is because she said she's comfortable that way",
            "explanation": "Comfort matters, but skin-to-skin contact and cable loops can create a path for RF heating. Review what the lesson said about loops."
          },
          "option:rtg-2026:m11:aula-05:i4:b": {
            "label": "Move the cable and uncross her arms yourself without saying anything",
            "explanation": "Repositioning her without telling anyone takes the final check away from the imaging professional. Think about who needs to know."
          },
          "option:rtg-2026:m11:aula-05:i4:c": {
            "label": "Wait for the first series to see if she feels any heat",
            "explanation": "By the time she feels heat, an injury could already be starting. Prevent RF burns before scanning. Now is the time to speak up."
          },
          "option:rtg-2026:m11:aula-05:i4:d": {
            "label": "Tell the imaging professional and describe the three things you observed",
            "explanation": "Crossed hands, a looped cable, and contact with the bore are the three heating risks from the lesson. Reporting them lets the team reposition her and use dry, nonconductive pads."
          }
        }
      },
      "interaction:rtg-2026:m11:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do when you see this image?",
        "help": "What usually causes this mark, and what would that mean inside the magnet?",
        "feedback": {
          "correct": "A signal void with distortion suggests metal that wasn't reported. Showing it to the imaging professional before continuing lets the team stop and investigate.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do when you see this image?",
        "context": "In the simulation, a patient who reported no metal in their body is having a lumbar spine scan. The first series shows an unexpected signal void with distortion near the hip. The patient is resting calmly on the table, and the imaging professional in charge is next to you in the control room.",
        "options": {
          "option:rtg-2026:m11:aula-05:i5:a": {
            "label": "Repeat the series with a different field of view to remove the mark",
            "explanation": "A larger field of view addresses wraparound. This is a different artifact. Repeating without understanding the cause leaves the patient in the scanner with an unresolved risk."
          },
          "option:rtg-2026:m11:aula-05:i5:b": {
            "label": "Point out the mark to the imaging professional before starting another series",
            "explanation": "A signal void with distortion suggests metal that wasn't reported. Showing it to the imaging professional before continuing lets the team stop and investigate."
          },
          "option:rtg-2026:m11:aula-05:i5:c": {
            "label": "Write \"artifact\" in your notes and move on to the next series",
            "explanation": "Writing it down and moving on treats a possible sign of metal in the field as a minor detail. Review what this mark suggests."
          },
          "option:rtg-2026:m11:aula-05:i5:d": {
            "label": "Go into the room and ask if the patient lied on their form",
            "explanation": "Entering without coordinating with the team and accusing the patient won't resolve the issue safely. Bring the mark to the imaging professional in charge first."
          }
        }
      },
      "step:rtg-2026:m11:aula-05:fecho": {
        "kind": "presentation",
        "title": "What You Can Do Now",
        "body": "You can explain why the coil sits close to the area, recognize signs of motion, metal, and wraparound, and check positioning for loops and contact that could cause heating. Describe unexpected marks or positioning to the team before continuing.",
        "dialogue": {
          "lines": [
            {
              "text": "A poor image tells you what happened during the scan. Your job is to read the image and tell the person who makes the decision."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m11:aula-06": {
      "step:rtg-2026:m11:aula-06:abertura": {
        "kind": "presentation",
        "title": "Safety and Technique Checks",
        "body": "Today you'll work through a simulated scan, check that it's safe and technically appropriate, and stop when something doesn't add up.",
        "dialogue": {
          "setting": "MRI department at the start of a shift (simulation)",
          "lines": [
            {
              "text": "Today you'll follow a scan from start to finish. Your job is to check each step and bring decisions to the team."
            },
            {
              "text": "It's my spine again. Everything went fine last time. We can go straight in.",
              "name": "Mr. Jorge"
            },
            {
              "text": "Every exam needs a new screening. He's the only one who can tell us what's changed since last time."
            }
          ]
        }
      },
      "step:rtg-2026:m11:aula-06:conceito": {
        "kind": "presentation",
        "title": "Five Checks Before a Scan",
        "body": "Check what's in front of you against what's planned, and stop when something doesn't match. Start with the patient's identity and exam order. Check that the team reviewed today's safety screening. Check that the patient has removed their belongings and is dressed for the scan. For positioning, check the coil, pads, hearing protection, and that the call button is within reach. Finally, check the planned series against the protocol. At each step you can say \"it matches,\" \"it doesn't match,\" or \"I'm not sure.\" For the last two, stop, describe what you saw, and ask for help. Leave implant clearance, parameter changes, and record corrections to the team.",
        "keyPoints": [
          "Screen the patient again today. A previous scan doesn't clear them for this one.",
          "If something doesn't match or you're unsure, stop, describe it, and ask for help."
        ]
      },
      "interaction:rtg-2026:m11:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the first lesson in this unit, how should you treat a device the patient reports that no one has been able to identify?",
        "help": "What does the team need before it can evaluate the device?",
        "feedback": {
          "correct": "Treat an unidentified device as unsafe. The team responsible evaluates it with the documentation in hand.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the first lesson in this unit, how should you treat a device the patient reports that no one has been able to identify?",
        "options": {
          "option:rtg-2026:m11:aula-06:i1:a": {
            "label": "Treat it as safe if the patient has been scanned before",
            "explanation": "A prior exam doesn't identify the device or tell you today's conditions. Review the rule for unidentified devices."
          },
          "option:rtg-2026:m11:aula-06:i1:b": {
            "label": "Treat it as unsafe until the team identifies and evaluates it",
            "explanation": "Treat an unidentified device as unsafe. The team responsible evaluates it with the documentation in hand."
          },
          "option:rtg-2026:m11:aula-06:i1:c": {
            "label": "Treat it as conditional as long as you shorten the exam",
            "explanation": "MR Conditional requires conditions documented for the device. Making up a change doesn't meet them. Think about what information is missing."
          },
          "option:rtg-2026:m11:aula-06:i1:d": {
            "label": "Treat it as irrelevant if the metal detector doesn't go off",
            "explanation": "The detector is a final safeguard. The device still needs to be identified. Remember who evaluates it."
          }
        }
      },
      "interaction:rtg-2026:m11:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the five checks in the order you learned in this lesson.",
        "help": "Start with who the patient is and finish with what the scanner will acquire.",
        "feedback": {
          "correct": "The order goes from the patient to the scanner. Start with who the patient is and what can come in. Then check how they lie on the table and what the scanner will acquire.",
          "incorrect": "A technical step came ahead of safety. Identity and screening come before preparation or any series."
        },
        "prompt": "Put the five checks in the order you learned in this lesson.",
        "items": {
          "item:rtg-2026:m11:aula-06:i2:4": "Positioning: coil, pads, hearing protection, and call button",
          "item:rtg-2026:m11:aula-06:i2:5": "Series checked against the department protocol",
          "item:rtg-2026:m11:aula-06:i2:1": "The patient's identity and exam order",
          "item:rtg-2026:m11:aula-06:i2:2": "Today's safety screening, reviewed by the team",
          "item:rtg-2026:m11:aula-06:i2:3": "Preparation: belongings removed and appropriate clothing"
        }
      },
      "interaction:rtg-2026:m11:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you tell the imaging professional before the table moves in?",
        "help": "Look at the table and go through the positioning checklist one item at a time.",
        "feedback": {
          "correct": "An arm against the bore wall creates a heating risk. Without the call button, he can't alert the team. Both are part of the positioning check.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you tell the imaging professional before the table moves in?",
        "context": "Mr. Jorge is here for a lumbar spine MRI. His identity matches the order. He answered \"no\" to every question on today's screening form, and the imaging professional has reviewed it. On the table, the spine coil is in place, but his arm is against the bore wall and the call button is hanging out of reach.",
        "options": {
          "option:rtg-2026:m11:aula-06:i3:a": {
            "label": "That you need to check his identity one more time",
            "explanation": "His identity already matches the order. Repeating that check doesn't address what you see on the table. Review the positioning check."
          },
          "option:rtg-2026:m11:aula-06:i3:b": {
            "label": "That the series should be replaced with a faster one",
            "explanation": "Choosing or changing the series is the imaging professional's responsibility. Look again at what's missing on the table."
          },
          "option:rtg-2026:m11:aula-06:i3:c": {
            "label": "That the pads are missing and the call button is out of reach",
            "explanation": "An arm against the bore wall creates a heating risk. Without the call button, he can't alert the team. Both are part of the positioning check."
          },
          "option:rtg-2026:m11:aula-06:i3:d": {
            "label": "That everything is fine because the spine coil is in place",
            "explanation": "The coil is one part of positioning. Review the list. What protects his skin and lets him communicate with the team?"
          }
        }
      },
      "interaction:rtg-2026:m11:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do right away?",
        "help": "Compare what he just said with today's form. Where is the patient right now?",
        "feedback": {
          "correct": "An unidentified cardiac device stops the exam. Speaking up right away keeps him out of the bore while the team identifies and evaluates it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do right away?",
        "context": "In the same simulation, everything is ready and Mr. Jorge is already lying down. He says, \"Last month they put a little device in my chest to watch my heart. It's so small you can't see it.\" Today's form says \"no\" to devices. The table is still outside the bore, and the imaging professional is at the door.",
        "options": {
          "option:rtg-2026:m11:aula-06:i4:a": {
            "label": "Ask them to hold the table. Tell the imaging professional his words",
            "explanation": "An unidentified cardiac device stops the exam. Speaking up right away keeps him out of the bore while the team identifies and evaluates it."
          },
          "option:rtg-2026:m11:aula-06:i4:b": {
            "label": "Let the exam go ahead because the team reviewed today's form",
            "explanation": "The form reflects what he said earlier. What he just said contradicts it. Review the rule for unidentified devices."
          },
          "option:rtg-2026:m11:aula-06:i4:c": {
            "label": "Ask for the device brand and look it up online yourself",
            "explanation": "Looking up and judging compatibility yourself amounts to clearing the implant. That's the team's responsibility."
          },
          "option:rtg-2026:m11:aula-06:i4:d": {
            "label": "Add a \"yes\" to the form yourself and let the exam start",
            "explanation": "Changing the record on your own and moving on hides the mismatch and leaves the risk unresolved. Stop until the team knows and can evaluate it."
          }
        }
      },
      "interaction:rtg-2026:m11:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do when you notice this?",
        "help": "Compare the order, the screen, and where the coil is placed.",
        "feedback": {
          "correct": "The order and screen say left knee, but the coil is on the right knee. Reporting the mismatch lets the team correct it before scanning.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do when you notice this?",
        "context": "On another day, Ms. Marta is here for a left knee MRI. The team reviewed today's screening and found no outstanding issues. The knee coil is on her right knee, but the series on the screen says \"left knee.\" The imaging professional is arranging pads beside the table.",
        "options": {
          "option:rtg-2026:m11:aula-06:i5:a": {
            "label": "Move the knee coil yourself without interrupting anyone",
            "explanation": "Repositioning the coil yourself takes the side check away from the imaging professional. Think about who needs to hear about the mismatch."
          },
          "option:rtg-2026:m11:aula-06:i5:b": {
            "label": "Switch the series to \"right knee\" to match the coil",
            "explanation": "Changing the series to match the setup error leads to an exam of the wrong side. Check the order again."
          },
          "option:rtg-2026:m11:aula-06:i5:c": {
            "label": "Wait for the first image to see which knee shows up",
            "explanation": "Waiting for the image keeps the patient in the scanner when an error is already visible. The mismatch is in front of you now."
          },
          "option:rtg-2026:m11:aula-06:i5:d": {
            "label": "Tell the imaging professional the coil and order disagree on side",
            "explanation": "The order and screen say left knee, but the coil is on the right knee. Reporting the mismatch lets the team correct it before scanning."
          }
        }
      },
      "step:rtg-2026:m11:aula-06:fecho": {
        "kind": "presentation",
        "title": "What You Can Do Now",
        "body": "You can check identity, screening, preparation, positioning, and the series against the plan. When something doesn't match or you're unsure, stop, describe what you saw, and ask for help. Leave clearance, adjustments, and corrections to the team.",
        "dialogue": {
          "lines": [
            {
              "text": "A good check means noticing when something doesn't add up and speaking up in time."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m11:aula-01:c1": {
      "prompt": "In Zone II, an adult accompanying a child plans to stay during the scan. She mentions an insulin pump clipped to her waist. What does that information call for?",
      "options": {
        "option:rtg-2026:m11:aula-01:c1:a": "Nothing, since only the person being scanned needs screening",
        "option:rtg-2026:m11:aula-01:c1:b": "Pause and tell the team before anyone enters",
        "option:rtg-2026:m11:aula-01:c1:c": "Ask her to stand in the corner, away from the scanner",
        "option:rtg-2026:m11:aula-01:c1:d": "Tell her to turn off the pump and go in"
      },
      "feedback": {
        "correct": "A device can malfunction or be pulled by the field. The team must assess the companion before she enters.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m11:aula-01:c2": {
      "prompt": "A patient shows you an implant card labeled \"MR Conditional.\" What does that label mean for screening?",
      "options": {
        "option:rtg-2026:m11:aula-01:c2:a": "It clears the implant for use with any MRI scanner",
        "option:rtg-2026:m11:aula-01:c2:b": "It rules out the implant in every MR environment",
        "option:rtg-2026:m11:aula-01:c2:c": "The card provides nothing the team can use",
        "option:rtg-2026:m11:aula-01:c2:d": "The implant is safe only under the stated conditions"
      },
      "feedback": {
        "correct": "The team compares the device's specified conditions with the MRI equipment before proceeding.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m11:aula-02:c1": {
      "prompt": "The practice screen says \"signal reception failed.\" Which component does the alert refer to?",
      "options": {
        "option:rtg-2026:m11:aula-02:c1:a": "The RF coil that receives the magnetization signal",
        "option:rtg-2026:m11:aula-02:c1:b": "The main magnet that captures signal in the steady field",
        "option:rtg-2026:m11:aula-02:c1:c": "The gradient coils that pick up the sound of the scan",
        "option:rtg-2026:m11:aula-02:c1:d": "The liquid helium that carries the signal to the computer"
      },
      "feedback": {
        "correct": "The RF coil sends pulses and receives the returning signal. This alert points to its receiving function.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m11:aula-02:c2": {
      "prompt": "A patient asks why MRI is so loud. Which explanation accurately describes the sound?",
      "options": {
        "option:rtg-2026:m11:aula-02:c2:a": "The main magnet spins quickly inside the bore",
        "option:rtg-2026:m11:aula-02:c2:b": "Liquid helium boils hard with every RF pulse",
        "option:rtg-2026:m11:aula-02:c2:c": "Gradient coils are switched on and off rapidly",
        "option:rtg-2026:m11:aula-02:c2:d": "Hydrogen nuclei crack as they move back into place"
      },
      "feedback": {
        "correct": "Rapid gradient switching causes noise that can be intense. That's why the exam includes hearing protection.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m11:aula-03:c1": {
      "prompt": "An illustrative longitudinal recovery curve shows tissue E reaching 90% at 600 ms and tissue F reaching 90% at 2,400 ms. Which interpretation is correct?",
      "options": {
        "option:rtg-2026:m11:aula-03:c1:a": "Tissue F has a shorter T2 than tissue E",
        "option:rtg-2026:m11:aula-03:c1:b": "Tissue E has a longer T1 than tissue F",
        "option:rtg-2026:m11:aula-03:c1:c": "Tissues E and F have the same T1",
        "option:rtg-2026:m11:aula-03:c1:d": "Tissue E has a shorter T1 than tissue F"
      },
      "feedback": {
        "correct": "E reaches the same level in one fourth of the time. A shorter T1 means faster recovery.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m11:aula-03:c2": {
      "prompt": "Just after the RF pulse, the coil detects a signal that fades. What must be present in the tissue to produce that signal?",
      "options": {
        "option:rtg-2026:m11:aula-03:c2:a": "Fully recovered longitudinal magnetization",
        "option:rtg-2026:m11:aula-03:c2:b": "Transverse magnetization rotating in sync",
        "option:rtg-2026:m11:aula-03:c2:c": "Hydrogen nuclei moving through the tissue",
        "option:rtg-2026:m11:aula-03:c2:d": "Liquid helium touching the area being scanned"
      },
      "feedback": {
        "correct": "Rotating transverse magnetization induces a voltage in the coil. The signal fades when the nuclei stop rotating together.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m11:aula-04:c1": {
      "prompt": "A training console shows a spin-echo series at 1.5 T with a TR of 2,000 ms and a TE of 80 ms. How should fluid appear in the lesson's example?",
      "options": {
        "option:rtg-2026:m11:aula-04:c1:a": "Dark, because long times bring out T1 differences",
        "option:rtg-2026:m11:aula-04:c1:b": "Absent, because fluid contains no hydrogen nuclei",
        "option:rtg-2026:m11:aula-04:c1:c": "Bright, because long times bring out T2 differences",
        "option:rtg-2026:m11:aula-04:c1:d": "Like other tissues, because a long TE erases contrast"
      },
      "feedback": {
        "correct": "Long TR and TE give T2 weighting. Fluid has a long T2, so it retains signal at readout and appears bright.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m11:aula-04:c2": {
      "prompt": "A classmate wants to make differences in tissue T1 easier to see. According to the lesson, what change to the interval between excitation pulses would help?",
      "options": {
        "option:rtg-2026:m11:aula-04:c2:a": "Use a shorter TR to emphasize recovery differences",
        "option:rtg-2026:m11:aula-04:c2:b": "Use a longer TR so every tissue can recover fully",
        "option:rtg-2026:m11:aula-04:c2:c": "Use a longer TE so all the tissues lose signal",
        "option:rtg-2026:m11:aula-04:c2:d": "Set TR to zero so the pulse and readout happen together"
      },
      "feedback": {
        "correct": "At a short TR, tissue with a short T1 recovers more than tissue with a long T1. The difference shows up in the signal. Follow the protocol in clinical practice.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m11:aula-05:c1": {
      "prompt": "On a wrist series, the fingertips appear on the opposite side of the image, overlapping the forearm. From this lesson, what is the artifact?",
      "options": {
        "option:rtg-2026:m11:aula-05:c1:a": "Motion ghosting from a hand tremor",
        "option:rtg-2026:m11:aula-05:c1:b": "Wraparound from anatomy outside the field of view",
        "option:rtg-2026:m11:aula-05:c1:c": "Metal distortion from a forgotten ring",
        "option:rtg-2026:m11:aula-05:c1:d": "Weak signal from a coil far from the wrist"
      },
      "feedback": {
        "correct": "Anatomy outside the field of view reappears on the opposite side. Increasing the field of view as specified by the protocol eliminates this mark.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m11:aula-05:c2": {
      "prompt": "Before a shoulder scan, the coil cable forms a loop on the simulated patient's chest. Why does this need to be corrected before scanning?",
      "options": {
        "option:rtg-2026:m11:aula-05:c2:a": "The loop in the cable causes wraparound in the field of view",
        "option:rtg-2026:m11:aula-05:c2:b": "The cable's weight causes ghosting from the patient's movements",
        "option:rtg-2026:m11:aula-05:c2:c": "The cable loop against the skin can heat up from the RF",
        "option:rtg-2026:m11:aula-05:c2:d": "The coiled cable weakens the field of the scanner's main magnet"
      },
      "feedback": {
        "correct": "A cable loop touching the body provides a path for RF heating and can cause a burn. The team corrects it by straightening the cable and using a pad.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m11:aula-06:c1": {
      "prompt": "In a simulated head scan, the identity and screening check out. During positioning, the patient asks if a medication patch on her shoulder \"will get in the way.\" The form doesn't mention a patch. What do you do?",
      "options": {
        "option:rtg-2026:m11:aula-06:c1:a": "Pause preparation and tell the team responsible for the exam",
        "option:rtg-2026:m11:aula-06:c1:b": "Remove the patch yourself and keep positioning the patient",
        "option:rtg-2026:m11:aula-06:c1:c": "Tell her the patch is fine because this is a head scan",
        "option:rtg-2026:m11:aula-06:c1:d": "Cover the patch with a pad and start the series"
      },
      "feedback": {
        "correct": "A medication patch is relevant screening information missing from the form. The team evaluates it and follows the department protocol.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m11:aula-06:c2": {
      "prompt": "On the training screen, the spine series shows a TR of 2,000 ms and a TE of 80 ms. The printed protocol calls for T1 weighting. What does the check tell you?",
      "options": {
        "option:rtg-2026:m11:aula-06:c2:a": "It matches because long times correspond to T1 weighting",
        "option:rtg-2026:m11:aula-06:c2:b": "It matches because a TE of 80 ms is short, as T1 weighting requires",
        "option:rtg-2026:m11:aula-06:c2:c": "You can't tell because TR and TE don't indicate weighting",
        "option:rtg-2026:m11:aula-06:c2:d": "It doesn't match because long times are consistent with T2 weighting"
      },
      "feedback": {
        "correct": "The long times are consistent with T2, and the protocol calls for T1. Handle the mismatch as you would any other: stop, describe it, and ask for help.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m11:aula-01": {
      "hook": "Complete the sentence. When new information conflicts with the screening form, the next step is to...",
      "guided": {
        "prompt": "A patient in a gown in Zone II marked \"no\" for metal objects. He now remembers years of metalwork and says, \"A metal shaving got in my eye once.\" What happens next?",
        "options": {
          "option:rtg-2026:m11:aula-01:rg:a": "Stop there and tell the team what the patient said",
          "option:rtg-2026:m11:aula-01:rg:b": "Continue because the signed form is the official record",
          "option:rtg-2026:m11:aula-01:rg:c": "Continue after telling the patient to keep both eyes shut",
          "option:rtg-2026:m11:aula-01:rg:d": "Stop only if the metal detector sounds as the patient passes"
        },
        "feedback": {
          "correct": "A possible metal fragment stops the screening pathway. The team decides how to investigate it before entry.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "The MRI room is empty at the end of the workday. A cleaner new to the department is about to enter Zone IV with a floor polisher. What does the situation call for?",
        "options": {
          "option:rtg-2026:m11:aula-01:rt:a": "Nothing, because without a scan the magnet won't pull objects",
          "option:rtg-2026:m11:aula-01:rt:b": "Have the cleaner hurry in before the field rises again",
          "option:rtg-2026:m11:aula-01:rt:c": "Keep the cleaner outside and call the team",
          "option:rtg-2026:m11:aula-01:rt:d": "Have the cleaner unplug the polisher inside the room"
        },
        "feedback": {
          "correct": "The polisher contains iron parts, and the field is present in an empty room. The team controls who and what enters Zone IV.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m11:aula-02": {
      "hook": "Complete the sentence. The main magnet supplies the steady field. The field that switches rapidly comes from...",
      "guided": {
        "prompt": "In a scanner diagram, one set of coils is labeled \"switches rapidly and varies the field with position.\" Which set is this?",
        "options": {
          "option:rtg-2026:m11:aula-02:rg:a": "The superconducting main magnet",
          "option:rtg-2026:m11:aula-02:rg:b": "The gradient coils",
          "option:rtg-2026:m11:aula-02:rg:c": "The liquid helium reservoir",
          "option:rtg-2026:m11:aula-02:rg:d": "The radiofrequency coil"
        },
        "feedback": {
          "correct": "Gradients vary the field with position and switch rapidly. Both clues point to these coils.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "An article says \"during MRI, all atoms in the body line up with the magnet.\" What change makes the statement accurate?",
        "options": {
          "option:rtg-2026:m11:aula-02:rt:a": "Replace \"line up\" with \"are pulled into the magnet\"",
          "option:rtg-2026:m11:aula-02:rt:b": "Replace \"all atoms\" with \"all electrons\"",
          "option:rtg-2026:m11:aula-02:rt:c": "Replace \"with the magnet\" with \"with radio waves\"",
          "option:rtg-2026:m11:aula-02:rt:d": "Replace \"all atoms\" with \"a small net excess of nuclei\""
        },
        "feedback": {
          "correct": "Only a small net excess of hydrogen nuclei lines up with the field. That excess creates the magnetization MRI measures.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m11:aula-03": {
      "hook": "Complete the sentence. A tissue that recovers faster after the pulse has a...",
      "guided": {
        "prompt": "In an illustrative example at 400 ms, tissue G has recovered 75% of its longitudinal magnetization and tissue H has recovered 30%. Which has the shorter T1?",
        "options": {
          "option:rtg-2026:m11:aula-03:rg:a": "Tissue H, because it has more left to recover",
          "option:rtg-2026:m11:aula-03:rg:b": "Neither one, because the example only shows T2",
          "option:rtg-2026:m11:aula-03:rg:c": "Tissue G, because it recovered faster",
          "option:rtg-2026:m11:aula-03:rg:d": "Both equally, because they received the same pulse"
        },
        "feedback": {
          "correct": "G has recovered more at the same time point. Faster recovery means a shorter T1.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A study guide says a gadolinium-based contrast agent speeds up the realignment of magnetization in the tissues it reaches. What does it change there?",
        "options": {
          "option:rtg-2026:m11:aula-03:rt:a": "It shortens T1 in the tissues it reaches",
          "option:rtg-2026:m11:aula-03:rt:b": "It increases the number of hydrogen nuclei in the tissue",
          "option:rtg-2026:m11:aula-03:rt:c": "It strengthens the main magnet's steady field in that area",
          "option:rtg-2026:m11:aula-03:rt:d": "It switches off the gradients while it circulates in the blood"
        },
        "feedback": {
          "correct": "Faster realignment means that longitudinal magnetization takes less time to recover. T1 is shorter in those tissues.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m11:aula-04": {
      "hook": "Complete the sentence. Short times emphasize T1. Long times emphasize...",
      "guided": {
        "prompt": "An example table shows series P at TR 500 ms and TE 20 ms and series Q at TR 2,000 ms and TE 80 ms. What is the weighting of each in this lesson?",
        "options": {
          "option:rtg-2026:m11:aula-04:rg:a": "P is T2-weighted and Q is T1-weighted",
          "option:rtg-2026:m11:aula-04:rg:b": "Both are T1-weighted",
          "option:rtg-2026:m11:aula-04:rg:c": "Both are T2-weighted",
          "option:rtg-2026:m11:aula-04:rg:d": "P is T1-weighted and Q is T2-weighted"
        },
        "feedback": {
          "correct": "Short times yield T1 weighting and long times yield T2 weighting in this example. These are the same settings used in the lesson.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In a clinical training report, Duda wrote, \"The T1-weighted series shows only the T1 of the tissues.\" Which edit reflects what the lesson taught?",
        "options": {
          "option:rtg-2026:m11:aula-04:rt:a": "Change \"only the T1\" to \"only the T2\"",
          "option:rtg-2026:m11:aula-04:rt:b": "Change \"only the T1\" to \"mainly differences in T1\"",
          "option:rtg-2026:m11:aula-04:rt:c": "Change \"of the tissues\" to \"of the scanner used\"",
          "option:rtg-2026:m11:aula-04:rt:d": "Keep it because it already describes weighting"
        },
        "feedback": {
          "correct": "Every image mixes contributions. Weighting makes one stand out while the others still contribute.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m11:aula-05": {
      "hook": "Finish the sentence: The receiver coil picks up more signal when it sits...",
      "guided": {
        "prompt": "The diagram shows two options for an ankle scan. One is the built-in coil, which is farther away. The other is a fitted ankle coil. What would you expect with the second option?",
        "options": {
          "option:rtg-2026:m11:aula-05:rg:a": "More signal because it's close to the area being scanned",
          "option:rtg-2026:m11:aula-05:rg:b": "Less signal because it covers a smaller area of the body",
          "option:rtg-2026:m11:aula-05:rg:c": "The same signal because it depends only on the main magnet",
          "option:rtg-2026:m11:aula-05:rg:d": "More sound because the coil sits closer to the gradients"
        },
        "feedback": {
          "correct": "The coil receives signal better at close range. A coil fitted to the area picks up more signal and produces a less grainy image.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In a simulated head scan, the series shows a signal void and distortion near the mouth. The chart lists fixed braces, which the team evaluated before the scan. How should you interpret the mark?",
        "options": {
          "option:rtg-2026:m11:aula-05:rt:a": "As wraparound because the mouth is outside the field of view",
          "option:rtg-2026:m11:aula-05:rt:b": "As motion because the patient was breathing during the scan",
          "option:rtg-2026:m11:aula-05:rt:c": "As coil failure because the coil sits too far from the mouth",
          "option:rtg-2026:m11:aula-05:rt:d": "As a metal artifact consistent with the chart"
        },
        "feedback": {
          "correct": "Metal disrupts the surrounding field, causing a signal void and distortion. Here the mark fits a known item that the team already checked.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m11:aula-06": {
      "hook": "Finish the sentence: When a step doesn't match or you're unsure, stop, describe what you noticed, and...",
      "guided": {
        "prompt": "During a simulated exam check, you aren't sure whether the hearing protection offered to the patient is the model used in the department. What should you do?",
        "options": {
          "option:rtg-2026:m11:aula-06:rg:a": "Go ahead because a small doubt doesn't justify a delay",
          "option:rtg-2026:m11:aula-06:rg:b": "Swap it for another kind of hearing protection from a drawer",
          "option:rtg-2026:m11:aula-06:rg:c": "Stop, explain what you're unsure of, and ask the team for help",
          "option:rtg-2026:m11:aula-06:rg:d": "Ask the patient whether the hearing protection seems suitable"
        },
        "feedback": {
          "correct": "Hearing protection is part of positioning. Raising the question lets someone familiar with the equipment make the check.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In a simulation, a maintenance technician arrives at the Zone IV door with a toolbox and says they're \"used to working around magnets.\" There is no patient in the room. What do you do?",
        "options": {
          "option:rtg-2026:m11:aula-06:rt:a": "Let them in because there is no patient in the room",
          "option:rtg-2026:m11:aula-06:rt:b": "Pause entry and call the team responsible",
          "option:rtg-2026:m11:aula-06:rt:c": "Ask them to leave only the heavy tools outside",
          "option:rtg-2026:m11:aula-06:rt:d": "Trust their experience and watch from a distance"
        },
        "feedback": {
          "correct": "Screening applies to every person and object. The team checks that the tools are appropriate for the environment before anyone goes in.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
