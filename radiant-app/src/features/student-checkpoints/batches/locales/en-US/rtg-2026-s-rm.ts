// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_S_RM_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:s-rm",
  "unitId": "unit:rtg-2026:s-rm",
  "contentVersion": "rtg-2026-s-rm-v1",
  "locale": "en-US",
  "materialSha256": "6371dd099da9a8cc301c9a9da66d045c4cbc1e211179876f58442463f5fa89ee",
  "presentation": {
    "title": "MRI Deep Dive",
    "description": "Deepen MRI physics, equipment, safety, sequences, parameters, positioning, and artifacts in supervised simulation. Does not clear implants or prove live operation.",
    "unitTitle": "MRI Deep Dive",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit MRI Deep Dive."
    }
  },
  "activities": {
    "activity:rtg-2026:s-rm:aula-01": {
      "step:rtg-2026:s-rm:aula-01:abertura": {
        "kind": "presentation",
        "title": "MRI Physics: Frequency and Dephasing",
        "body": "Today you will learn to explain why an RF pulse needs the right frequency and why T2* is shorter than T2.",
        "dialogue": {
          "setting": "Physics classroom, away from the scanner",
          "lines": [
            {
              "text": "I know the RF pulse tips the magnetization. But why won't it work at just any frequency?"
            },
            {
              "text": "On shift, the 1.5 T scanner and the 3 T scanner don't use the same RF. That's not just a vendor quirk."
            },
            {
              "text": "Let's build on what you already learned about T1 and T2. The new question is: what makes signal fade faster than T2 predicts?"
            },
            {
              "text": "And here is my question: if the magnetic field shifts slightly from one spot to another, what shifts right along with it?"
            }
          ]
        }
      },
      "step:rtg-2026:s-rm:aula-01:conceito": {
        "kind": "presentation",
        "title": "Resonance means matching the frequency",
        "body": "Protons precess around the magnetic field at a frequency proportional to field strength, the Larmor frequency: 42.6 MHz per tesla, or about 64 MHz at 1.5 T. Only at this frequency do they absorb energy from the RF pulse. The flip angle depends on the pulse's amplitude and duration; 90° tips all magnetization into the transverse plane. T1 measures longitudinal recovery, up to 63% of equilibrium. T2 measures irreversible transverse decay, down to 37%, from interactions between nuclei. T2* adds dephasing from a nonuniform magnetic field, so it is shorter than T2. That extra dephasing can be reversed.",
        "keyPoints": [
          "Larmor frequency: proportional to magnetic field strength.",
          "Flip angle: set by the amplitude and duration of the RF pulse.",
          "T2* is shorter than T2 because it adds magnetic field nonuniformity."
        ]
      },
      "interaction:rtg-2026:s-rm:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the MRI foundations unit, you learned where the signal detected by the coil comes from. What produces it?",
        "help": "Think about what has to be rotating in order to induce voltage in a coil.",
        "feedback": {
          "correct": "The tipped component rotates in the transverse plane and creates the oscillating field that the receiver coil detects as signal.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the MRI foundations unit, you learned where the signal detected by the coil comes from. What produces it?",
        "options": {
          "option:rtg-2026:s-rm:aula-01:i1:a": {
            "label": "Longitudinal magnetization standing still along the field",
            "explanation": "The longitudinal component stays aligned with the field and is not what the coil picks up as signal. Revisit what happens after tipping."
          },
          "option:rtg-2026:s-rm:aula-01:i1:b": {
            "label": "Transverse magnetization rotating near the receiver coil",
            "explanation": "The tipped component rotates in the transverse plane and creates the oscillating field that the receiver coil detects as signal."
          },
          "option:rtg-2026:s-rm:aula-01:i1:c": {
            "label": "Noise from the gradient coils switching on and off",
            "explanation": "That noise is acoustic sound made by the gradient coils, not the imaging signal. Check again what the receiver coil detects."
          },
          "option:rtg-2026:s-rm:aula-01:i1:d": {
            "label": "Heat that RF energy deposits in the patient's tissues",
            "explanation": "Heat is an RF safety effect to control, not the source of the signal. Revisit the role of tipped magnetization."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Comparing a 3 T scanner to a 1.5 T scanner, what do you predict for the Larmor frequency of protons?",
        "help": "Use the constant from this lesson: how many MHz does each tesla add?",
        "feedback": {
          "correct": "Frequency is proportional to field strength: 42.6 MHz per tesla times 3 T gives about 128 MHz, double the value at 1.5 T.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Comparing a 3 T scanner to a 1.5 T scanner, what do you predict for the Larmor frequency of protons?",
        "options": {
          "option:rtg-2026:s-rm:aula-01:i2:a": {
            "label": "It stays the same, at about 64 MHz",
            "explanation": "That value applies at 1.5 T. Frequency tracks field strength, so it cannot stay the same in a different field."
          },
          "option:rtg-2026:s-rm:aula-01:i2:b": {
            "label": "It drops by half, to about 32 MHz",
            "explanation": "That flips the relationship. A stronger field gives a higher frequency; check the direction of the proportion."
          },
          "option:rtg-2026:s-rm:aula-01:i2:c": {
            "label": "It rises slightly, to about 66 MHz",
            "explanation": "The proportion is direct, so doubling the field produces more than a tiny increase. Redo the math using 42.6 MHz per tesla."
          },
          "option:rtg-2026:s-rm:aula-01:i2:d": {
            "label": "It doubles, to about 128 MHz",
            "explanation": "Frequency is proportional to field strength: 42.6 MHz per tesla times 3 T gives about 128 MHz, double the value at 1.5 T."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each quantity to what characterizes it, as taught in this lesson.",
        "help": "Separate what happens during the pulse from what happens after it.",
        "feedback": {
          "correct": "Each quantity answers a distinct question: which frequency, how far it tips, how it recovers, and how signal actually fades.",
          "incorrect": "At least one quantity is out of place. Separate what happens during the RF pulse from what happens after it ends."
        },
        "prompt": "Match each quantity to what characterizes it, as taught in this lesson.",
        "pairs": {
          "pair:rtg-2026:s-rm:aula-01:i3:1": {
            "left": "Larmor frequency",
            "right": "Proportional to field strength: 42.6 MHz per tesla"
          },
          "pair:rtg-2026:s-rm:aula-01:i3:2": {
            "left": "Flip angle",
            "right": "Depends on the amplitude and duration of the RF pulse"
          },
          "pair:rtg-2026:s-rm:aula-01:i3:3": {
            "left": "T1",
            "right": "Recovery of longitudinal magnetization"
          },
          "pair:rtg-2026:s-rm:aula-01:i3:4": {
            "left": "T2*",
            "right": "Transverse decay that includes a nonuniform field"
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which explanation matches what this lesson taught?",
        "help": "Compare the frequency of the pulse with the frequency of the protons in that field.",
        "feedback": {
          "correct": "Resonance requires the right frequency. Without it, pulse energy is not absorbed and magnetization does not tip.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which explanation matches what this lesson taught?",
        "context": "At the physics bench, Duda uses a teaching simulator. She applies an RF pulse at a frequency far from the model's Larmor frequency, and the magnetization barely moves. She thinks the program froze.",
        "options": {
          "option:rtg-2026:s-rm:aula-01:i4:a": {
            "label": "Off the Larmor frequency, protons do not absorb energy",
            "explanation": "Resonance requires the right frequency. Without it, pulse energy is not absorbed and magnetization does not tip."
          },
          "option:rtg-2026:s-rm:aula-01:i4:b": {
            "label": "The simulator swapped T2 for T2*, erasing the flip angle",
            "explanation": "T2 and T2* describe decay after tipping, and here no tipping happened. Revisit what the pulse needs in order to act."
          },
          "option:rtg-2026:s-rm:aula-01:i4:c": {
            "label": "The model's T1 was too short and canceled the whole RF pulse",
            "explanation": "T1 measures recovery after the pulse and does not cancel the pulse itself. Check again what governs energy absorption."
          },
          "option:rtg-2026:s-rm:aula-01:i4:d": {
            "label": "The main magnetic field shuts off when frequency is wrong",
            "explanation": "The main field stays steady and does not depend on pulse frequency. What failed here was tuning the pulse."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In a diagram, a gradient makes the magnetic field slightly stronger on the patient's right side than on the patient's left side. What happens to the protons?",
        "help": "The proportion from this lesson holds at every single point in the field.",
        "feedback": {
          "correct": "Frequency follows field strength. That turns position into a frequency difference, which is how gradients help localize signal.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In a diagram, a gradient makes the magnetic field slightly stronger on the patient's right side than on the patient's left side. What happens to the protons?",
        "options": {
          "option:rtg-2026:s-rm:aula-01:i5:a": {
            "label": "Protons on the patient's right side precess more slowly",
            "explanation": "This option reverses the relationship. A stronger field gives a higher frequency; revisit the direction of the proportion."
          },
          "option:rtg-2026:s-rm:aula-01:i5:b": {
            "label": "Protons on the patient's right side precess faster",
            "explanation": "Frequency follows field strength. That turns position into a frequency difference, which is how gradients help localize signal."
          },
          "option:rtg-2026:s-rm:aula-01:i5:c": {
            "label": "All protons keep the same frequency, since gradients are weak",
            "explanation": "Even a small field difference shifts frequency with position. That is how a gradient helps localize the signal."
          },
          "option:rtg-2026:s-rm:aula-01:i5:d": {
            "label": "T1 on the patient's left side stops existing completely",
            "explanation": "A gradient does not erase T1, which is a recovery property of tissue. Check again what the gradient changes."
          }
        }
      },
      "step:rtg-2026:s-rm:aula-01:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You connect field strength and frequency, state what sets the flip angle, and separate T1, T2, and T2*. That sets up the next lesson on the scanner's magnetic fields and the precaution each one requires.",
        "dialogue": {
          "lines": [
            {
              "text": "Frequency follows the field. Keep that line handy: it comes back throughout this unit."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-rm:aula-02": {
      "step:rtg-2026:s-rm:aula-02:abertura": {
        "kind": "presentation",
        "title": "Equipment, Fields, and Helium",
        "body": "Today you will learn to match each scanner field to its hazard and describe what a quench is.",
        "dialogue": {
          "setting": "Teaching lab with a scale model of the scanner",
          "lines": [
            {
              "text": "This model opens in layers. Each layer creates a different field. What precaution does each one require?"
            },
            {
              "text": "And that pipe running from the scanner to the outside of the building? It looks like ordinary plumbing."
            },
            {
              "text": "Not plumbing at all: that's the helium vent path. You hope never to need it, but I know the emergency plan by heart."
            },
            {
              "text": "Today we stay at the model, with no imaging room. Before any simulated entry, you need to know what sits behind the wall."
            }
          ]
        }
      },
      "step:rtg-2026:s-rm:aula-02:conceito": {
        "kind": "presentation",
        "title": "Three fields, three precautions",
        "body": "From outside to inside: main magnet, gradients, and RF transmission. The main field attracts magnetic objects. Gradients cause loud noise and can stimulate nerves. RF can heat tissue. In a superconducting magnet, a quench drops the field and vents liquid helium through a pipe outside the building. If helium leaks into the room, pressure rises and the gas displaces oxygen, so rooms have pressure relief and emergency exhaust. Everyone exits and returns only when the team clears the room. Triggering a quench is not a student task. If the door must stay open, a warning barrier blocks the entrance.",
        "keyPoints": [
          "Main field: attraction. Gradients: noise and nerve stimulation. RF: heating.",
          "Helium in the room: exit, follow the facility plan, and return only when the team clears it.",
          "The magnet room door stays closed and, when unmonitored, preferably locked, but it must open from the inside."
        ]
      },
      "interaction:rtg-2026:s-rm:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the MRI foundations unit, which component localizes the signal and creates the loud knocking noise during a scan?",
        "help": "Look for the component that changes rapidly during the series.",
        "feedback": {
          "correct": "Gradient coils vary the magnetic field by position to localize signal, and their rapid switching creates the knocking sounds.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the MRI foundations unit, which component localizes the signal and creates the loud knocking noise during a scan?",
        "options": {
          "option:rtg-2026:s-rm:aula-02:i1:a": {
            "label": "The main magnet, with its strong static field",
            "explanation": "The main magnet's field is constant: it neither makes the knocking noise nor localizes signal. Revisit what switches rapidly."
          },
          "option:rtg-2026:s-rm:aula-02:i1:b": {
            "label": "The receiver coil, placed next to the body part",
            "explanation": "That coil picks up signal, but it does not localize it or create the knocking sounds. Check the other coils again."
          },
          "option:rtg-2026:s-rm:aula-02:i1:c": {
            "label": "The gradient coils, switching rapidly on and off",
            "explanation": "Gradient coils vary the magnetic field by position to localize signal, and their rapid switching creates the knocking sounds."
          },
          "option:rtg-2026:s-rm:aula-02:i1:d": {
            "label": "The liquid helium circulating inside the magnet",
            "explanation": "Liquid helium cools the superconducting magnet; it is not the source of the knocking during a series. Revisit each part's role."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each part of the system to the effect it can cause, as taught in this lesson.",
        "help": "Ask of each part: is it steady, switching fast, or delivering RF energy?",
        "feedback": {
          "correct": "Each part brings its own hazard. Knowing those sources explains why MRI barriers differ from one another.",
          "incorrect": "At least one effect was matched to the wrong part. Recall: steady attracts, fast switching makes noise, and RF heats."
        },
        "prompt": "Match each part of the system to the effect it can cause, as taught in this lesson.",
        "pairs": {
          "pair:rtg-2026:s-rm:aula-02:i2:1": {
            "left": "Constant main magnetic field",
            "right": "Attracts magnetic objects, which can become projectiles"
          },
          "pair:rtg-2026:s-rm:aula-02:i2:2": {
            "left": "Rapidly switching gradients",
            "right": "Loud noise and peripheral nerve stimulation"
          },
          "pair:rtg-2026:s-rm:aula-02:i2:3": {
            "left": "RF pulse",
            "right": "Body heating and thermal burns"
          },
          "pair:rtg-2026:s-rm:aula-02:i2:4": {
            "left": "Helium leaking into the room instead of the vent pipe",
            "right": "Displaces oxygen in the room air"
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Order the magnet and coils from the outermost layer to the one closest to the patient, as taught in this lesson.",
        "help": "Picture opening the scale model layer by layer, starting from the outer shell.",
        "feedback": {
          "correct": "Gradient coils sit inside the magnet, and the transmit coil sits inside the gradients. The receiver coil sits as close to the anatomy as possible.",
          "incorrect": "At least one layer is out of order. Picture the model: the largest shell encloses the others, and what detects signal sits next to the patient."
        },
        "prompt": "Order the magnet and coils from the outermost layer to the one closest to the patient, as taught in this lesson.",
        "items": {
          "item:rtg-2026:s-rm:aula-02:i3:3": "RF transmit coil",
          "item:rtg-2026:s-rm:aula-02:i3:1": "Main magnet",
          "item:rtg-2026:s-rm:aula-02:i3:4": "Receiver coil next to the anatomy",
          "item:rtg-2026:s-rm:aula-02:i3:2": "Gradient coils"
        }
      },
      "interaction:rtg-2026:s-rm:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What is your action in the drill?",
        "help": "Think about who leads the emergency plan.",
        "feedback": {
          "correct": "Staying outside protects you from oxygen-depleted air. The team leads the response and authorizes re-entry under the facility plan.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What is your action in the drill?",
        "context": "During an emergency drill, the scenario describes helium leaking into the scanner room and the oxygen monitor alarming. The supervising imaging professional orders everyone out to follow the facility plan. You are just outside the door, and no one remains inside.",
        "options": {
          "option:rtg-2026:s-rm:aula-02:i4:a": {
            "label": "Step in briefly to shut off the room ventilation",
            "explanation": "Entering exposes you to low-oxygen air, and changing ventilation is not your decision. Revisit what the plan calls for."
          },
          "option:rtg-2026:s-rm:aula-02:i4:b": {
            "label": "Press the room's quench button on your own",
            "explanation": "Triggering a quench is not a student decision: follow the facility plan and ask the team for guidance. Check who leads."
          },
          "option:rtg-2026:s-rm:aula-02:i4:c": {
            "label": "Go back inside as soon as the alarm stops, just to check",
            "explanation": "A silent alarm does not clear anyone to re-enter. Only the team clears re-entry under the plan; revisit that point."
          },
          "option:rtg-2026:s-rm:aula-02:i4:d": {
            "label": "Follow the team and stay out until they clear re-entry",
            "explanation": "Staying outside protects you from oxygen-depleted air. The team leads the response and authorizes re-entry under the facility plan."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do with this observation?",
        "help": "Recall how access to the magnet room doorway must be controlled.",
        "feedback": {
          "correct": "An open door with no monitoring or barrier is an access control failure. Describing what you saw to the supervisor is your role.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do with this observation?",
        "context": "During a clinical site tour, you notice the scanner room door stands open with no one watching the entrance and no warning barrier across it, while people walk past in the hallway. Your tour supervisor is nearby talking with department staff.",
        "options": {
          "option:rtg-2026:s-rm:aula-02:i5:a": {
            "label": "Treat it as normal, since the door is open just briefly",
            "explanation": "An unmonitored open door lets magnetic objects pass into the room. Revisit how the magnet room entrance is controlled."
          },
          "option:rtg-2026:s-rm:aula-02:i5:b": {
            "label": "Describe what you saw to the supervisor",
            "explanation": "An open door with no monitoring or barrier is an access control failure. Describing what you saw to the supervisor is your role."
          },
          "option:rtg-2026:s-rm:aula-02:i5:c": {
            "label": "Ignore it, because doors are not a safety concern",
            "explanation": "The magnet room entrance is the most critical access control point. Check again what is expected of that door."
          },
          "option:rtg-2026:s-rm:aula-02:i5:d": {
            "label": "Take over guarding the doorway on your own",
            "explanation": "Controlling room access belongs to department staff, not a visiting student. Your role is to describe it to the supervisor."
          }
        }
      },
      "step:rtg-2026:s-rm:aula-02:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You place the scanner layers in order, link each field to its hazard, and describe a quench and the danger of helium in the room. If the emergency plan is triggered, you follow the team. They make the decisions.",
        "dialogue": {
          "lines": [
            {
              "text": "You read the emergency plan calmly ahead of time. When the moment comes, you just follow it."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-rm:aula-03": {
      "step:rtg-2026:s-rm:aula-03:abertura": {
        "kind": "presentation",
        "title": "Risks, Screening, and Barriers",
        "body": "Today you will learn to identify the limits of each MRI safety barrier and escalate every safety question to the team.",
        "dialogue": {
          "setting": "Zone II of the MRI department (simulation)",
          "lines": [
            {
              "text": "I walked past the detector and it didn't beep. So everything is fine, right?",
              "name": "Ms. Celia"
            },
            {
              "text": "I was about to say yes. If the detector stayed quiet, what else is left?"
            },
            {
              "text": "A detector helps a lot, but it can't talk with the patient or read anyone's medical history."
            },
            {
              "text": "Before thinking about entry: what does each barrier catch, and what can slip past it?"
            }
          ]
        }
      },
      "step:rtg-2026:s-rm:aula-03:conceito": {
        "kind": "presentation",
        "title": "Every barrier has limits",
        "body": "Projectiles, burns, noise, and device failure share the same environment, and no single barrier suffices alone. Zone II covers patient history and raises safety questions. Door signage warns of hazards. An unmonitored magnet room stays locked. Detection systems monitor access to Zones III and IV, yet a ferromagnetic detector may miss silver, copper, or carbon fiber. Any device with unknown safety status is treated as MR Unsafe; the team evaluates it. When in doubt, follow this order: stop, keep the person out, describe what you heard, call the team, wait for their answer. Pregnant staff stay outside Zone IV during scanning.",
        "keyPoints": [
          "A quiet detector does not prove safety.",
          "Noise is intense, and protection must bring it below 99 dB(A): offer hearing protection to the patient and anyone staying in the room.",
          "This unit is a simulation: it does not prove live operation or clear implants."
        ]
      },
      "interaction:rtg-2026:s-rm:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the foundations unit, you learned how to treat a device with no safety labeling. How is it treated?",
        "help": "Think about what is still unknown about that device.",
        "feedback": {
          "correct": "Unknown status is treated as MR Unsafe. Evaluation belongs to the responsible team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the foundations unit, you learned how to treat a device with no safety labeling. How is it treated?",
        "options": {
          "option:rtg-2026:s-rm:aula-03:i1:a": {
            "label": "As safe, if it is small and lightweight",
            "explanation": "Size does not determine safety in a magnetic field. Without labeling, a stricter rule applies; revisit the presumed label."
          },
          "option:rtg-2026:s-rm:aula-03:i1:b": {
            "label": "As conditional, inside any MRI scanner",
            "explanation": "Conditional requires specific, known operating conditions. Without labeling, there are no conditions to verify."
          },
          "option:rtg-2026:s-rm:aula-03:i1:c": {
            "label": "As safe, if the detector does not beep",
            "explanation": "A detector has limits and cannot identify a device. Check again what must be presumed when labeling is missing."
          },
          "option:rtg-2026:s-rm:aula-03:i1:d": {
            "label": "As unsafe, until the team evaluates it",
            "explanation": "Unknown status is treated as MR Unsafe. Evaluation belongs to the responsible team."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each barrier to what it does or to its limitation, as taught in this lesson.",
        "help": "Ask of each barrier: does it interview, warn, lock, or detect?",
        "feedback": {
          "correct": "Each barrier covers part of the risk. Together they reduce gaps, but none replaces evaluation by the team.",
          "incorrect": "At least one barrier got another barrier's role. Separate what asks questions, what warns, what locks, and what senses metal."
        },
        "prompt": "Match each barrier to what it does or to its limitation, as taught in this lesson.",
        "pairs": {
          "pair:rtg-2026:s-rm:aula-03:i2:1": {
            "left": "Ferromagnetic detector",
            "right": "Helps, but may miss silver, copper, or carbon fiber"
          },
          "pair:rtg-2026:s-rm:aula-03:i2:2": {
            "left": "History screening in Zone II",
            "right": "Gathers health history and raises safety questions"
          },
          "pair:rtg-2026:s-rm:aula-03:i2:3": {
            "left": "Door signage",
            "right": "Warns of hazards and restricted entry with implants"
          },
          "pair:rtg-2026:s-rm:aula-03:i2:4": {
            "left": "Scanner room door",
            "right": "Stays locked whenever it is not monitored"
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: A safety question comes up during screening. Put your response in the order taught in this lesson.",
        "help": "What must be guaranteed before you even start explaining the situation?",
        "feedback": {
          "correct": "Stopping and keeping the person out come before any explanation. Then the full information reaches the people who can evaluate it.",
          "incorrect": "At least one step came too early. First the person stays out of danger; only then come describing and calling the team."
        },
        "prompt": "A safety question comes up during screening. Put your response in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:s-rm:aula-03:i3:3": "Describe what you heard or saw, without interpreting",
          "item:rtg-2026:s-rm:aula-03:i3:2": "Keep the person out of Zones III and IV",
          "item:rtg-2026:s-rm:aula-03:i3:1": "Stop what you are doing",
          "item:rtg-2026:s-rm:aula-03:i3:5": "Wait for the team's answer",
          "item:rtg-2026:s-rm:aula-03:i3:4": "Call the responsible team"
        }
      },
      "interaction:rtg-2026:s-rm:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What is your action right now?",
        "help": "'MR Conditional' lists specific conditions. Who verifies them?",
        "feedback": {
          "correct": "The patient stays out, and the team receives both the card and his exact words. Evaluating the implant belongs to them, not you.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What is your action right now?",
        "context": "In Zone II, Mr. Nelson hands over an implant card labeled 'MR Conditional' and says, 'I had an MRI with it last year and nothing happened.' Duda reads the card beside you and thinks the conditions match the department's scanner. The responsible team is in the next room.",
        "options": {
          "option:rtg-2026:s-rm:aula-03:i4:a": {
            "label": "Check the card with Duda and bring Mr. Nelson to Zone III",
            "explanation": "Checking conditions and clearing an implant is not a student role, even in pairs. Revisit who handles that evaluation."
          },
          "option:rtg-2026:s-rm:aula-03:i4:b": {
            "label": "Keep Mr. Nelson out and bring the card and quote to the team",
            "explanation": "The patient stays out, and the team receives both the card and his exact words. Evaluating the implant belongs to them, not you."
          },
          "option:rtg-2026:s-rm:aula-03:i4:c": {
            "label": "Accept last year's exam as proof and continue prep",
            "explanation": "A prior exam does not prove safety today: the scanner and conditions can differ. Check the rule again."
          },
          "option:rtg-2026:s-rm:aula-03:i4:d": {
            "label": "Have him sign the form, note the card, and move on",
            "explanation": "Signing and jotting notes do not evaluate the implant, and he would still head toward the room. Revisit your first step."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What does this discrepancy require from you?",
        "help": "What happens to the workflow when two answers do not match?",
        "feedback": {
          "correct": "A possible implant and conflicting answers stop the workflow. The team receives both accounts without you choosing between them.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What does this discrepancy require from you?",
        "context": "An 8-year-old child answered 'no' to every screening question in Zone II. When his mother arrives and the questions are repeated, she says he 'has a little plate in his arm from a surgery.' The child does not remember it and says he is in a hurry to finish.",
        "options": {
          "option:rtg-2026:s-rm:aula-03:i5:a": {
            "label": "Go with the child's answer, since he is having the scan",
            "explanation": "The mother's detail may be the exact safety information missing from screening. Discrepancies are never solved by picking one side."
          },
          "option:rtg-2026:s-rm:aula-03:i5:b": {
            "label": "Go with the mother's word and continue with the arm covered",
            "explanation": "Covering the arm does not change how magnetic fields affect metal. Check again what to do for a possible implant."
          },
          "option:rtg-2026:s-rm:aula-03:i5:c": {
            "label": "Let the metal detector decide, then talk to the team",
            "explanation": "A detector does not replace team evaluation and has limits. Revisit the order: the team comes before any doorway."
          },
          "option:rtg-2026:s-rm:aula-03:i5:d": {
            "label": "Keep the child out and report both answers to the team",
            "explanation": "A possible implant and conflicting answers stop the workflow. The team receives both accounts without you choosing between them."
          }
        }
      },
      "step:rtg-2026:s-rm:aula-03:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You state what each barrier covers and what it can miss. Whenever doubt arises, you stop, keep the person out, describe, and call the team. This unit is a simulation: it does not prove live operation or clear implants.",
        "dialogue": {
          "lines": [
            {
              "text": "Your job when in doubt is getting the full facts to us. Evaluating them belongs to the team."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-rm:aula-04": {
      "step:rtg-2026:s-rm:aula-04:abertura": {
        "kind": "presentation",
        "title": "Image Formation and Sequences",
        "body": "Today you will learn to order image formation steps and distinguish sequence families by what happens inside them.",
        "dialogue": {
          "setting": "Study station with text-described series",
          "lines": [
            {
              "text": "I know gradients localize the signal. But how does a pile of echoes turn into an image?"
            },
            {
              "text": "At the console, sequence names look totally unrelated. Still, most belong to the same families, or close."
            },
            {
              "text": "Let's take it step by step: how does each echo get an address, and what changes from one sequence family to another?"
            },
            {
              "text": "And my question is: what changes when there is no 180° pulse?"
            }
          ]
        }
      },
      "step:rtg-2026:s-rm:aula-04:conceito": {
        "kind": "presentation",
        "title": "From echo to image",
        "body": "A gradient switched on during the RF pulse selects the slice. Next, phase encoding changes with each repetition, and the number of steps sets the pixels in that direction. Frequency encoding runs during echo readout. Data fill k-space: the center governs contrast, and the edges govern fine detail. The Fourier transform builds the image. In spin-echo, a 90° pulse and a 180° pulse reverse dephasing from a nonuniform field. In fast spin-echo, multiple 180° pulses generate an echo train, each echo filling a line. In gradient-echo, without a 180° pulse, the signal is sensitive to T2* and metal.",
        "keyPoints": [
          "Slice, phase, frequency, k-space, transform: that is the order of acquisition.",
          "A FLAIR sequence resembles T2, with very long times and dark cerebrospinal fluid (CSF).",
          "Choosing a sequence belongs to the facility protocol, not the student."
        ]
      },
      "interaction:rtg-2026:s-rm:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the first lesson of this unit, you saw which part of signal decay can be reversed. Which one is it?",
        "help": "Go back to the difference between T2 and T2*.",
        "feedback": {
          "correct": "That dephasing can be reversed, and it is exactly what the 180° pulse you will study today acts upon.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the first lesson of this unit, you saw which part of signal decay can be reversed. Which one is it?",
        "options": {
          "option:rtg-2026:s-rm:aula-04:i1:a": {
            "label": "Decay from interactions between nearby nuclei",
            "explanation": "That is the T2 portion, which is random and irreversible. Revisit what T2* adds on top of T2."
          },
          "option:rtg-2026:s-rm:aula-04:i1:b": {
            "label": "Longitudinal recovery of the tissue itself",
            "explanation": "Recovery is T1, not a transverse signal loss to be reversed. Check the difference again."
          },
          "option:rtg-2026:s-rm:aula-04:i1:c": {
            "label": "Dephasing caused by a nonuniform magnetic field",
            "explanation": "That dephasing can be reversed, and it is exactly what the 180° pulse you will study today acts upon."
          },
          "option:rtg-2026:s-rm:aula-04:i1:d": {
            "label": "Signal creation produced by the 90° pulse",
            "explanation": "The 90° pulse creates maximum transverse signal rather than a loss. Revisit what separates T2 from T2*."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the steps for acquiring a slice in the order taught in this lesson.",
        "help": "Ask of each step: what must already have happened before it?",
        "feedback": {
          "correct": "First the slice is selected, then the signal receives spatial addresses. Data fill k-space, and the transform builds the image.",
          "incorrect": "At least one step came too soon. No data can be stored before readout, and no image forms before data are stored."
        },
        "prompt": "Put the steps for acquiring a slice in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:s-rm:aula-04:i2:3": "Frequency encoding during echo readout",
          "item:rtg-2026:s-rm:aula-04:i2:4": "Filling of k-space",
          "item:rtg-2026:s-rm:aula-04:i2:5": "Fourier transform, which forms the image",
          "item:rtg-2026:s-rm:aula-04:i2:1": "Slice-selection gradient during the RF pulse",
          "item:rtg-2026:s-rm:aula-04:i2:2": "Phase encoding, changing with each repetition"
        }
      },
      "interaction:rtg-2026:s-rm:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each sequence family to its defining feature, as taught in this lesson.",
        "help": "Start each family with one question: what about the 180° pulse?",
        "feedback": {
          "correct": "What distinguishes each family is what happens between the pulse and readout, and that changes what the image shows.",
          "incorrect": "At least one family got another's feature. Ask: is there a 180° pulse? Is there one or several?"
        },
        "prompt": "Match each sequence family to its defining feature, as taught in this lesson.",
        "pairs": {
          "pair:rtg-2026:s-rm:aula-04:i3:1": {
            "left": "Spin-echo",
            "right": "90° pulse followed by a 180° pulse"
          },
          "pair:rtg-2026:s-rm:aula-04:i3:2": {
            "left": "Fast spin-echo",
            "right": "Echo train, with each echo filling a line of k-space"
          },
          "pair:rtg-2026:s-rm:aula-04:i3:3": {
            "left": "Gradient-echo",
            "right": "No 180° pulse, with sensitivity to T2*"
          },
          "pair:rtg-2026:s-rm:aula-04:i3:4": {
            "left": "FLAIR sequence",
            "right": "Very long times, with dark CSF"
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you predict for the exercise image?",
        "help": "Recall what each region of k-space governs.",
        "feedback": {
          "correct": "The center governs contrast, and the edges govern fine detail. Without the edges, contrast stays while fine definition fades.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you predict for the exercise image?",
        "context": "At the study station, an exercise displays k-space for a teaching series. The program keeps only the central region and erases the outer edges. Duda bets the image will look the same because 'the center holds all the signal.'",
        "options": {
          "option:rtg-2026:s-rm:aula-04:i4:a": {
            "label": "Sharper fine detail, with image contrast lost",
            "explanation": "The two roles are flipped here. Outer edges hold fine detail; revisit what the center governs."
          },
          "option:rtg-2026:s-rm:aula-04:i4:b": {
            "label": "An identical image, since edges hold no data",
            "explanation": "The edges do hold data: they govern fine detail. Check again what each region contributes."
          },
          "option:rtg-2026:s-rm:aula-04:i4:c": {
            "label": "No image at all, since the center holds no signal",
            "explanation": "The center holds the contrast information itself. Revisit what remains when only the center is kept."
          },
          "option:rtg-2026:s-rm:aula-04:i4:d": {
            "label": "Contrast preserved, with loss of fine detail",
            "explanation": "The center governs contrast, and the edges govern fine detail. Without the edges, contrast stays while fine definition fades."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What is your action right now?",
        "help": "Do the sheet and the screen match? Who answers when they do not?",
        "feedback": {
          "correct": "The sheet and the screen do not match. Resolving that belongs to the team, based on your description, not the student.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What is your action right now?",
        "context": "On a simulated study screen, the case protocol sheet calls for T2 fast spin-echo, yet the loaded series shows gradient-echo. Caio stepped away for a moment. Duda suggests swapping the sequence before he gets back to save time.",
        "options": {
          "option:rtg-2026:s-rm:aula-04:i5:a": {
            "label": "Do not swap it; show the discrepancy to the team",
            "explanation": "The sheet and the screen do not match. Resolving that belongs to the team, based on your description, not the student."
          },
          "option:rtg-2026:s-rm:aula-04:i5:b": {
            "label": "Swap the sequence, since the sheet is clear",
            "explanation": "Even with a clear sheet, changing a series is not a student task, and there may be a reason you do not know."
          },
          "option:rtg-2026:s-rm:aula-04:i5:c": {
            "label": "Run the loaded series and mention it afterward",
            "explanation": "Running a mismatched series pushes the problem until later. Revisit: discrepancies are reported before proceeding."
          },
          "option:rtg-2026:s-rm:aula-04:i5:d": {
            "label": "Adjust only TE to bring the image closer to T2",
            "explanation": "Changing a parameter to compensate still alters the protocol. Check again who handles adjustments."
          }
        }
      },
      "step:rtg-2026:s-rm:aula-04:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You order slice acquisition, explain what the center and edges of k-space govern, and tell sequence families apart by the 180° pulse. When the screen does not match the protocol sheet, you describe it to the team.",
        "dialogue": {
          "lines": [
            {
              "text": "Memorizing sequence names won't get you far. The underlying logic is what sticks."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-rm:aula-05": {
      "step:rtg-2026:s-rm:aula-05:abertura": {
        "kind": "presentation",
        "title": "Parameters, Contrast, and Scan Time",
        "body": "Today you will learn to predict, in a model, how each parameter affects contrast, signal, detail, and scan time.",
        "dialogue": {
          "setting": "Study station with a parameter tradeoff table",
          "lines": [
            {
              "text": "Today's question isn't which number to pick. It's: when one setting goes up, what rises with it and what drops?"
            },
            {
              "text": "I want an image with sharp detail, strong signal, and a fast scan. Why can't we get all three at once?"
            },
            {
              "text": "If we could, nobody would spend half an hour in the scanner. The facility protocol is already a balance among those tradeoffs."
            },
            {
              "text": "So compare only the relationships. Actual values come from the approved protocol, and changing them is not a student task."
            }
          ]
        }
      },
      "step:rtg-2026:s-rm:aula-05:conceito": {
        "kind": "presentation",
        "title": "Every gain has a cost",
        "body": "All else equal: TR controls T1 weighting, and TE controls T2 weighting. Longer TR gives more signal and longer time; shorter TE gives more signal. A larger voxel, from a thicker slice, wider field of view, or smaller matrix, gives more signal and less detail. More signal averages give more signal and longer time. Narrower bandwidth reduces noise. More phase-encoding steps, with a fixed field of view, give more detail, longer time, and less signal. In the simplest model, with one average, scan time equals TR times phase-encoding steps. These are relationships: actual values come from the approved protocol.",
        "keyPoints": [
          "More signal usually costs scan time or detail.",
          "Long TR and long TE weight T2; short TR and short TE weight T1.",
          "The time formula applies only to this model. Students do not change parameters."
        ]
      },
      "interaction:rtg-2026:s-rm:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the foundations unit, you saw the timing pair that produces T1 weighting. Which pair is it?",
        "help": "Recall how fluid looks and the spin-echo timing examples.",
        "feedback": {
          "correct": "Short times highlight T1. Today you will see how those same timings affect signal strength and series duration.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the foundations unit, you saw the timing pair that produces T1 weighting. Which pair is it?",
        "options": {
          "option:rtg-2026:s-rm:aula-05:i1:a": {
            "label": "Short TR and short TE",
            "explanation": "Short times highlight T1. Today you will see how those same timings affect signal strength and series duration."
          },
          "option:rtg-2026:s-rm:aula-05:i1:b": {
            "label": "Long TR and long TE",
            "explanation": "That combination highlights T2. Revisit what happens to longitudinal recovery during a short TR."
          },
          "option:rtg-2026:s-rm:aula-05:i1:c": {
            "label": "Long TR and short TE",
            "explanation": "That is not the T1 combination taught, where both times are short. Check TR again."
          },
          "option:rtg-2026:s-rm:aula-05:i1:d": {
            "label": "Short TR and long TE",
            "explanation": "A long TE adds T2 weighting, so that mix is not the T1 weighting taught. Revisit both intervals."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: With a fixed field of view and all else equal, in the simple time model, what do you predict if phase-encoding steps double?",
        "help": "Write down the model's formula and double one of its terms.",
        "feedback": {
          "correct": "Time equals TR times steps in this model: doubling steps doubles time. In return, the phase direction gains detail.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "With a fixed field of view and all else equal, in the simple time model, what do you predict if phase-encoding steps double?",
        "options": {
          "option:rtg-2026:s-rm:aula-05:i2:a": {
            "label": "Time drops by half, and phase-direction detail drops",
            "explanation": "This option flips the relationship. More steps mean more repetitions; redo TR times phase-encoding steps."
          },
          "option:rtg-2026:s-rm:aula-05:i2:b": {
            "label": "Time stays unchanged, and phase-direction detail rises",
            "explanation": "Detail increases, but not for free: more steps require more repetitions. Revisit the model's formula."
          },
          "option:rtg-2026:s-rm:aula-05:i2:c": {
            "label": "Time doubles, and phase-direction detail rises",
            "explanation": "Time equals TR times steps in this model: doubling steps doubles time. In return, the phase direction gains detail."
          },
          "option:rtg-2026:s-rm:aula-05:i2:d": {
            "label": "Time doubles, and phase-direction detail drops",
            "explanation": "The time math is right, but detail does not fall: with a fixed field of view, more steps give finer detail."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: With all else equal, match each change to the effect taught in this lesson.",
        "help": "Look at one parameter at a time: does it change signal, time, or noise?",
        "feedback": {
          "correct": "You read each change by both its gain and its cost. That lens helps explain why protocols use the settings they do.",
          "incorrect": "At least one change got another's effect. Revisit the lesson list one parameter at a time, all else equal."
        },
        "prompt": "With all else equal, match each change to the effect taught in this lesson.",
        "pairs": {
          "pair:rtg-2026:s-rm:aula-05:i3:1": {
            "left": "Thicker slice",
            "right": "More signal, with a larger voxel"
          },
          "pair:rtg-2026:s-rm:aula-05:i3:2": {
            "left": "Longer TE",
            "right": "Less signal and more T2 weighting"
          },
          "pair:rtg-2026:s-rm:aula-05:i3:3": {
            "left": "More signal averages",
            "right": "More signal, with a longer series"
          },
          "pair:rtg-2026:s-rm:aula-05:i3:4": {
            "left": "Narrower bandwidth",
            "right": "Less noise during readout"
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What is your action right now?",
        "help": "Who is responsible for the series settings?",
        "feedback": {
          "correct": "The imaging professional knows what the protocol allows. Your role is to pass along Ms. Iara's question without touching parameters.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What is your action right now?",
        "context": "On the simulated screen, Ms. Iara's series is running long, and she asks over the intercom how much longer it will take. Duda spots the number of signal averages on screen and suggests lowering it to finish sooner. The supervising imaging professional is right beside you checking another monitor.",
        "options": {
          "option:rtg-2026:s-rm:aula-05:i4:a": {
            "label": "Lower the averages, since it only saves scan time",
            "explanation": "Fewer averages also lower signal, and changing parameters is not a student role. Revisit the cost of that tradeoff."
          },
          "option:rtg-2026:s-rm:aula-05:i4:b": {
            "label": "Raise the averages to make up for the patient's wait",
            "explanation": "More averages make the series even longer. Besides, changing settings is not yours to do; check the direction."
          },
          "option:rtg-2026:s-rm:aula-05:i4:c": {
            "label": "Stop the series and tell Ms. Iara to get off the table",
            "explanation": "Stopping a series and moving the patient off the table is not a student decision. The team leads; revisit whom to tell."
          },
          "option:rtg-2026:s-rm:aula-05:i4:d": {
            "label": "Tell the imaging professional her request. Keep the series as is",
            "explanation": "The imaging professional knows what the protocol allows. Your role is to pass along Ms. Iara's question without touching parameters."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In a study table, series A and B have the same matrix and slice thickness, while B has a wider field of view. All else equal, what do you expect from series B?",
        "help": "Walk through three checks: detail, signal, and time.",
        "feedback": {
          "correct": "With the same matrix, a wider field enlarges the voxel: more signal and less detail. TR and phase steps did not change, so time stays equal.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In a study table, series A and B have the same matrix and slice thickness, while B has a wider field of view. All else equal, what do you expect from series B?",
        "options": {
          "option:rtg-2026:s-rm:aula-05:i5:a": {
            "label": "Less signal and more detail, in less scan time",
            "explanation": "A wider field of view enlarges the voxel, not the reverse. Also, the time formula does not include it; revisit both rules."
          },
          "option:rtg-2026:s-rm:aula-05:i5:b": {
            "label": "More signal and less detail, in the same scan time",
            "explanation": "With the same matrix, a wider field enlarges the voxel: more signal and less detail. TR and phase steps did not change, so time stays equal."
          },
          "option:rtg-2026:s-rm:aula-05:i5:c": {
            "label": "More signal and more detail, in the same scan time",
            "explanation": "Signal rises, but a larger voxel does not increase detail. Every gain carries a cost; check that relationship again."
          },
          "option:rtg-2026:s-rm:aula-05:i5:d": {
            "label": "More signal and less detail, in longer scan time",
            "explanation": "Signal and detail are right, yet scan time is TR times phase-encoding steps, and neither changed. Check that math again."
          }
        }
      },
      "step:rtg-2026:s-rm:aula-05:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You predict, in a model, how TR, TE, voxel size, phase-encoding steps, and signal averages affect contrast, signal, detail, and time. Actual values still come from the approved protocol, and you do not change them.",
        "dialogue": {
          "lines": [
            {
              "text": "Understanding the tradeoff helps you describe a problem clearly. Changing a setting still belongs to the team."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-rm:aula-06": {
      "step:rtg-2026:s-rm:aula-06:abertura": {
        "kind": "presentation",
        "title": "Positioning, Coils, and Anatomy",
        "body": "Today you will learn to check coil, cables, pads, and communication on a manikin and flag anything that does not match.",
        "dialogue": {
          "setting": "Positioning lab with a manikin and no magnet",
          "lines": [
            {
              "text": "There's no magnet here, just a manikin and practice coils. In a real department, none of this starts until the team reviews screening."
            },
            {
              "text": "Knee coil, head coil, spine coil. Why not just use one big coil for everything?"
            },
            {
              "text": "I've seen poor images from a coil sitting too far away and patients feeling heat from a cable. Both start with positioning."
            },
            {
              "text": "Let's test it: what happens to the signal as a coil moves farther away?"
            }
          ]
        }
      },
      "step:rtg-2026:s-rm:aula-06:conceito": {
        "kind": "presentation",
        "title": "Close, insulated, and connected",
        "body": "The receiver coil sits close to the patient because sensitivity drops with depth: for a single-loop coil, reach is typically 50% to 75% of its diameter. Cables run down the center of the bore, unlooped and off the patient's skin. Dry, nonconductive pads separate legs, hands, and thighs, and keep skin off the bore wall. Any damaged coil is taken out of service. The patient has hearing protection and the call button in hand. Any monitoring cable not verified by the team counts as unsafe.",
        "keyPoints": [
          "This lesson's order: screening reviewed by the team, coil integrity, coil close to anatomy, cables, pads with hearing protection and call button.",
          "Skin-to-skin contact, sweat, and damp towels can close a conductive path.",
          "Anything that does not check out goes to the team, with no improvising."
        ]
      },
      "interaction:rtg-2026:s-rm:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the barriers lesson in this unit, a doubt about an implant comes up during prep. What is your first action?",
        "help": "Where does the person stay while any doubt remains?",
        "feedback": {
          "correct": "Stopping and keeping the person out comes first. That rule holds at every stage of positioning.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the barriers lesson in this unit, a doubt about an implant comes up during prep. What is your first action?",
        "options": {
          "option:rtg-2026:s-rm:aula-06:i1:a": {
            "label": "Finish prep and let the team know afterward",
            "explanation": "Telling them later leaves the person heading toward the room with an open doubt. Revisit the first step on the list."
          },
          "option:rtg-2026:s-rm:aula-06:i1:b": {
            "label": "Stop and keep the person outside the room",
            "explanation": "Stopping and keeping the person out comes first. That rule holds at every stage of positioning."
          },
          "option:rtg-2026:s-rm:aula-06:i1:c": {
            "label": "Look up the implant model on the implant card",
            "explanation": "Reading and judging the card is not your task. Check again what your first action is when doubt arises."
          },
          "option:rtg-2026:s-rm:aula-06:i1:d": {
            "label": "Walk the person past the metal detector first",
            "explanation": "A detector has limits and cannot evaluate an implant. Revisit what comes before any screening device."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each checklist item to the precaution taught in this lesson.",
        "help": "Ask of each item: does it conduct, insulate, alert, or have damage?",
        "feedback": {
          "correct": "Each step breaks a burn pathway or ensures an alert gets through. That is what you verify on the manikin.",
          "incorrect": "At least one precaution landed on the wrong item. Recall: what runs down the center, what separates skin, what alerts, and what leaves service?"
        },
        "prompt": "Match each checklist item to the precaution taught in this lesson.",
        "pairs": {
          "pair:rtg-2026:s-rm:aula-06:i2:1": {
            "left": "Coil cable",
            "right": "Runs down the bore center, unlooped and off the skin"
          },
          "pair:rtg-2026:s-rm:aula-06:i2:2": {
            "left": "Padding",
            "right": "Stays dry and nonconductive between skin surfaces"
          },
          "pair:rtg-2026:s-rm:aula-06:i2:3": {
            "left": "Call button",
            "right": "Stays in hand to report discomfort right away"
          },
          "pair:rtg-2026:s-rm:aula-06:i2:4": {
            "left": "Damaged coil",
            "right": "Taken out of service until repaired"
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the manikin positioning check in the order taught in this lesson.",
        "help": "What must be confirmed before you even touch the coil?",
        "feedback": {
          "correct": "Safety opens the check, and integrity comes before using a coil. Padding and communication complete the prep.",
          "incorrect": "At least one step came too early. Nothing starts before team-reviewed screening, and no damaged coil goes into use."
        },
        "prompt": "Put the manikin positioning check in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:s-rm:aula-06:i3:5": "Place pads, hearing protection, and call button",
          "item:rtg-2026:s-rm:aula-06:i3:2": "Check integrity of the coil and cables",
          "item:rtg-2026:s-rm:aula-06:i3:3": "Place the coil close to the body region",
          "item:rtg-2026:s-rm:aula-06:i3:4": "Route cables down the center, unlooped and off skin",
          "item:rtg-2026:s-rm:aula-06:i3:1": "Confirm screening was reviewed by the team"
        }
      },
      "interaction:rtg-2026:s-rm:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do with this coil?",
        "help": "Does this hazard affect only your practice, or anyone who grabs the coil next?",
        "feedback": {
          "correct": "Damaged equipment leaves service until repaired. Reporting the damage to the team keeps anyone else from grabbing it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do with this coil?",
        "context": "At the positioning bench, you notice the outer jacket of a practice coil cable is cracked with bare wire showing. The scenario says the next simulated patient is already waiting. Duda suggests wrapping electrical tape around it so practice stays on schedule.",
        "options": {
          "option:rtg-2026:s-rm:aula-06:i4:a": {
            "label": "Wrap it with tape and proceed, since the crack is small",
            "explanation": "A damaged coil or insulation goes out of service until repaired, and tape does not fix it. Revisit the lesson rule."
          },
          "option:rtg-2026:s-rm:aula-06:i4:b": {
            "label": "Use the coil while keeping the cable off the patient",
            "explanation": "Moving the cable away does not repair the damage. Damaged equipment stays out of service; check the rule again."
          },
          "option:rtg-2026:s-rm:aula-06:i4:c": {
            "label": "Swap it for another fitting coil without telling anyone",
            "explanation": "Swapping quietly leaves the damaged coil waiting for the next person, and choosing coils is not your role."
          },
          "option:rtg-2026:s-rm:aula-06:i4:d": {
            "label": "Take it out of service and describe the damage now",
            "explanation": "Damaged equipment leaves service until repaired. Reporting the damage to the team keeps anyone else from grabbing it."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: How do you handle this step in the practice?",
        "help": "Look for every spot where skin touches skin.",
        "feedback": {
          "correct": "Skin contact and sweat promote heating. Dry, nonconductive pads separate skin surfaces, placed with the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How do you handle this step in the practice?",
        "context": "During practice with a classmate acting as the patient, she says she feels more comfortable with her legs touching and her hands resting on her thighs. The lab is warm, and she mentions she is sweating. No pads have been placed yet.",
        "options": {
          "option:rtg-2026:s-rm:aula-06:i5:a": {
            "label": "Allow it, as long as she stays still during the series",
            "explanation": "Holding still does not break skin-to-skin contact, which can close a loop and heat up. Revisit what separates legs and hands."
          },
          "option:rtg-2026:s-rm:aula-06:i5:b": {
            "label": "Place a damp towel between her legs and under her hands",
            "explanation": "A damp towel can form a conductive path. The lesson teaches a different barrier; check what condition it must be in."
          },
          "option:rtg-2026:s-rm:aula-06:i5:c": {
            "label": "Explain the risk and ask the team for dry pads",
            "explanation": "Skin contact and sweat promote heating. Dry, nonconductive pads separate skin surfaces, placed with the team."
          },
          "option:rtg-2026:s-rm:aula-06:i5:d": {
            "label": "Allow it, because skin contact does not conduct RF",
            "explanation": "Skin-to-skin contact can form a conductive loop: it is a documented cause of burns. Revisit the mechanism."
          }
        }
      },
      "step:rtg-2026:s-rm:aula-06:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You explain why the coil sits close to the region, check cables, pads, and communication in a clear order, and know how to handle damaged gear. Anything that does not check out, you describe to the team.",
        "dialogue": {
          "lines": [
            {
              "text": "Two minutes of careful positioning check can save an entire series, and sometimes prevent a burn."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-rm:aula-07": {
      "step:rtg-2026:s-rm:aula-07:abertura": {
        "kind": "presentation",
        "title": "Artifacts: Reading the Mark and Alerting",
        "body": "Today you will learn to describe an artifact's mark, connect it to a likely cause, and alert the team.",
        "dialogue": {
          "setting": "Study station with text-described images",
          "lines": [
            {
              "text": "A black hole showed up on a shoulder series. Before any theory, my first question is: what was sitting right there?"
            },
            {
              "text": "Isn't an artifact just an image flaw? Repeat the series and move on, right?"
            },
            {
              "text": "The image tells you something about the acquisition. And sometimes about the safety of the person on the table."
            },
            {
              "text": "Let's start with the easy part: what mark do you see, and where is it?"
            }
          ]
        }
      },
      "step:rtg-2026:s-rm:aula-07:conceito": {
        "kind": "presentation",
        "title": "The mark points to the cause",
        "body": "Motion creates ghosting and blur. Wraparound (aliasing) folds anatomy outside the field of view onto the opposite edge. Metal causes signal void and distortion, worse on gradient-echo than short-TE spin-echo. Chemical shift creates bright or dark bands at fat-water interfaces. Truncation creates alternating lines along high-contrast borders. Spike noise creates a checkerboard pattern linked to static from clothing and blankets. An unexpected mark can signal a foreign body, conductive material, or coil failure. Follow this lesson's order: describe the mark, locate it, compare with what is expected, and alert the team.",
        "keyPoints": [
          "An unexpected mark is a safety matter until the team says otherwise.",
          "An artifact can mimic a lesion. Interpreting images belongs to the medical team.",
          "Deciding to repeat a series is not a student decision."
        ]
      },
      "interaction:rtg-2026:s-rm:aula-07:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the sequences lesson in this unit, which sequence family is most sensitive to metal?",
        "help": "Think of which family does not reverse dephasing from a nonuniform field.",
        "feedback": {
          "correct": "Without a 180° pulse, dephasing from a nonuniform field is not reversed. Today you will see the mark it leaves.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the sequences lesson in this unit, which sequence family is most sensitive to metal?",
        "options": {
          "option:rtg-2026:s-rm:aula-07:i1:a": {
            "label": "Fast spin-echo, with its echo train",
            "explanation": "Fast spin-echo uses multiple 180° pulses. Revisit which family uses none at all."
          },
          "option:rtg-2026:s-rm:aula-07:i1:b": {
            "label": "Conventional spin-echo, with 90° and 180° pulses",
            "explanation": "Spin-echo includes a 180° pulse that reverses part of the dephasing. Check again which family lacks it."
          },
          "option:rtg-2026:s-rm:aula-07:i1:c": {
            "label": "A FLAIR sequence, with very long timings",
            "explanation": "What this unit taught about FLAIR was dark CSF, not that metal sensitivity. Revisit the absence of a 180° pulse."
          },
          "option:rtg-2026:s-rm:aula-07:i1:d": {
            "label": "Gradient-echo, with no 180° pulse",
            "explanation": "Without a 180° pulse, dephasing from a nonuniform field is not reversed. Today you will see the mark it leaves."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-07:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each artifact to the mark it leaves, as taught in this lesson.",
        "help": "Check where the mark appears: edge, interface, border, or whole image.",
        "feedback": {
          "correct": "You matched name and mark. That description, not just the label, is what helps the team figure out what happened.",
          "incorrect": "At least one mark landed on the wrong artifact. Review one mark at a time and ask where on the image it appears."
        },
        "prompt": "Match each artifact to the mark it leaves, as taught in this lesson.",
        "pairs": {
          "pair:rtg-2026:s-rm:aula-07:i2:1": {
            "left": "Wraparound",
            "right": "Anatomy outside the field of view appears on the opposite edge"
          },
          "pair:rtg-2026:s-rm:aula-07:i2:2": {
            "left": "Chemical shift",
            "right": "Bands at the interface between fat and water"
          },
          "pair:rtg-2026:s-rm:aula-07:i2:3": {
            "left": "Truncation",
            "right": "Alternating lines along a high-contrast border"
          },
          "pair:rtg-2026:s-rm:aula-07:i2:4": {
            "left": "Spike noise",
            "right": "Checkerboard pattern across the image"
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-07:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: You spot a mark on a described series. Put your response in the order taught in this lesson.",
        "help": "What details do you need in hand to give a clear report?",
        "feedback": {
          "correct": "Describing and locating before explaining prevents jumping to conclusions, and the team gets what you actually saw.",
          "incorrect": "At least one step jumped ahead. First what you see and where; next the comparison; alerting the team closes the sequence."
        },
        "prompt": "You spot a mark on a described series. Put your response in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:s-rm:aula-07:i3:1": "Describe the mark",
          "item:rtg-2026:s-rm:aula-07:i3:2": "Locate where it appears on the image",
          "item:rtg-2026:s-rm:aula-07:i3:4": "Alert the responsible team",
          "item:rtg-2026:s-rm:aula-07:i3:3": "Compare it with what is expected for the series"
        }
      },
      "interaction:rtg-2026:s-rm:aula-07:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do right now?",
        "help": "Do the image mark and the screening form tell the same story?",
        "feedback": {
          "correct": "A metal mark where the form says 'no metal' is a safety alert. The team needs to know now while the patient is still on the table.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do right now?",
        "context": "In simulation, the scenario describes a knee series for Mr. Otavio showing a signal void and distortion in the thigh, away from the joint. His screening form says 'no metal.' He is still on the table, and the next series is already queued on screen.",
        "options": {
          "option:rtg-2026:s-rm:aula-07:i4:a": {
            "label": "Start the next series and write 'artifact' on the form",
            "explanation": "Continuing leaves a possible piece of metal unevaluated while the patient stays in the field. Revisit unexpected marks."
          },
          "option:rtg-2026:s-rm:aula-07:i4:b": {
            "label": "Alert the team now and hold the next series",
            "explanation": "A metal mark where the form says 'no metal' is a safety alert. The team needs to know now while the patient is still on the table."
          },
          "option:rtg-2026:s-rm:aula-07:i4:c": {
            "label": "Repeat the series, since he likely moved during it",
            "explanation": "Motion causes ghosting and blur, not a signal void with distortion. Repeating is also not a student decision."
          },
          "option:rtg-2026:s-rm:aula-07:i4:d": {
            "label": "Ask him about metal and edit the screening form yourself",
            "explanation": "Editing the record on your own is not a student role, and the team stays unaware. Check the proper action again."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-07:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: On a teaching pelvic series, a dark band outlines part of the urinary bladder along the border between fat and fluid. Which artifact does this lesson link to that mark?",
        "help": "Look at what two tissues sit right against each other in that area.",
        "feedback": {
          "correct": "Bright or dark bands at fat-water interfaces are the mark of chemical shift, and the bladder is a classic example.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "On a teaching pelvic series, a dark band outlines part of the urinary bladder along the border between fat and fluid. Which artifact does this lesson link to that mark?",
        "options": {
          "option:rtg-2026:s-rm:aula-07:i5:a": {
            "label": "Wraparound, from anatomy outside the field of view",
            "explanation": "Wraparound folds outside anatomy onto the opposite edge. Here the mark follows an interface; revisit that detail."
          },
          "option:rtg-2026:s-rm:aula-07:i5:b": {
            "label": "Truncation, from a sharp high-contrast border",
            "explanation": "Truncation creates multiple alternating lines, not a single band at a fat interface. Check the description again."
          },
          "option:rtg-2026:s-rm:aula-07:i5:c": {
            "label": "Chemical shift, from fat sitting next to water",
            "explanation": "Bright or dark bands at fat-water interfaces are the mark of chemical shift, and the bladder is a classic example."
          },
          "option:rtg-2026:s-rm:aula-07:i5:d": {
            "label": "Spike noise, from static electricity in clothing",
            "explanation": "Spike noise creates a checkerboard pattern across the image. The mark here is different; revisit what happens at interfaces."
          }
        }
      },
      "step:rtg-2026:s-rm:aula-07:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You describe each artifact's mark, connect it to a likely cause, and know an unexpected mark can be a safety concern. Interpreting images and deciding what to repeat still belong to the team.",
        "dialogue": {
          "lines": [
            {
              "text": "A good alert states what, where, and since when. The team handles the rest with you right there."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-rm:aula-08": {
      "step:rtg-2026:s-rm:aula-08:abertura": {
        "kind": "presentation",
        "title": "Safe Integrative Case",
        "body": "Today you will learn to work through a simulated case putting safety first and pausing at every doubt.",
        "dialogue": {
          "setting": "Simulated MRI department with a study case guide",
          "lines": [
            {
              "text": "I'm here for my knee MRI. They said it's quick, and I already answered all these questions last time.",
              "name": "Mr. Anselmo"
            },
            {
              "text": "Today we bring it all together? Physics, coil, parameters, artifacts?"
            },
            {
              "text": "Yes, and the case starts before any doorway. Here, safety comes before any simulated entry."
            },
            {
              "text": "And here you can pause as many times as you need. In fact, you should."
            }
          ]
        }
      },
      "step:rtg-2026:s-rm:aula-08:conceito": {
        "kind": "presentation",
        "title": "Safety first, everything else second",
        "body": "In this case, the order is: today's screening reviewed by the team; keep the person out while any doubt remains; coil, cables, pads, hearing protection, and call button; series per protocol; unexpected mark or complaint reported to the team. Take any complaint of warmth during a series seriously: report it right away and never dismiss it. In a Zone IV emergency, when the condition allows, the team moves the patient to a magnetically safe area; your role is to call the team and follow the facility plan. Students do not clear implants, choose exams or sequences, decide on contrast, or lead emergencies alone.",
        "keyPoints": [
          "Every doubt has the same answer: stop, keep the person out, describe, and call the team.",
          "A prior exam does not clear today's exam.",
          "This unit does not prove live operation."
        ]
      },
      "interaction:rtg-2026:s-rm:aula-08:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: From the barriers lesson in this unit, a patient shows an implant card labeled 'MR Conditional.' Who evaluates the case?",
        "help": "Who can match the card's conditions against the scanner?",
        "feedback": {
          "correct": "'MR Conditional' lists specific conditions, and verifying them belongs to the team. Until then, the patient stays out.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "From the barriers lesson in this unit, a patient shows an implant card labeled 'MR Conditional.' Who evaluates the case?",
        "options": {
          "option:rtg-2026:s-rm:aula-08:i1:a": {
            "label": "The responsible team, with the patient outside",
            "explanation": "'MR Conditional' lists specific conditions, and verifying them belongs to the team. Until then, the patient stays out."
          },
          "option:rtg-2026:s-rm:aula-08:i1:b": {
            "label": "The student, if the conditions look simple",
            "explanation": "Evaluating an implant is never a student role, no matter how simple the card looks. Revisit that rule."
          },
          "option:rtg-2026:s-rm:aula-08:i1:c": {
            "label": "The patient, who knows their own implant",
            "explanation": "The patient's account is valuable information, not an evaluation. Check again who is responsible for evaluating it."
          },
          "option:rtg-2026:s-rm:aula-08:i1:d": {
            "label": "The metal detector, when passing the doorway",
            "explanation": "A detector cannot read conditions or evaluate an implant. Revisit that barrier's limitation."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-08:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the case workflow in the order taught in this lesson.",
        "help": "Start with what must be settled before crossing any doorway.",
        "feedback": {
          "correct": "Safety opens the workflow and returns at the end. Anything you notice during the series also goes straight to the team.",
          "incorrect": "At least one step moved ahead of safety. No coil or series begins before today's screening is reviewed by the team."
        },
        "prompt": "Put the case workflow in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:s-rm:aula-08:i2:5": "Unexpected mark or complaint reported to the team",
          "item:rtg-2026:s-rm:aula-08:i2:2": "Keep the person out while any doubt remains",
          "item:rtg-2026:s-rm:aula-08:i2:4": "Series acquired per the facility protocol",
          "item:rtg-2026:s-rm:aula-08:i2:1": "Today's screening reviewed by the team",
          "item:rtg-2026:s-rm:aula-08:i2:3": "Coil, cables, pads, hearing protection, and call button"
        }
      },
      "interaction:rtg-2026:s-rm:aula-08:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What is your action right now?",
        "help": "Compare what he checked on the form with what he just said.",
        "feedback": {
          "correct": "His comment contradicts the form and points to a possible implant. He stays out, and the team receives the full account.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What is your action right now?",
        "context": "On today's screening form, Mr. Anselmo checks 'no' for implants. While taking off his watch, he mentions that last month 'they put a stimulator in my back for pain.' Duda remembers he has a prior exam in the system and says that should clear up the doubt.",
        "options": {
          "option:rtg-2026:s-rm:aula-08:i3:a": {
            "label": "Use the prior exam as proof that it is safe",
            "explanation": "A prior exam does not evaluate the device he just mentioned today. Revisit the action when doubt arises."
          },
          "option:rtg-2026:s-rm:aula-08:i3:b": {
            "label": "Ask the device brand and verify the conditions",
            "explanation": "Gathering the brand to judge on your own is evaluating an implant, which is not your role. Check whom to alert."
          },
          "option:rtg-2026:s-rm:aula-08:i3:c": {
            "label": "Keep Mr. Anselmo out and report his words to the team",
            "explanation": "His comment contradicts the form and points to a possible implant. He stays out, and the team receives the full account."
          },
          "option:rtg-2026:s-rm:aula-08:i3:d": {
            "label": "Go to the detector and alert the team if it beeps",
            "explanation": "The detector does not evaluate implants and comes after the interview. Revisit: his comment alone is enough to stop."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-08:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do right now?",
        "help": "Think about what happens to the patient while the series keeps running.",
        "feedback": {
          "correct": "A complaint of warmth can signal a burn in progress. Passing her exact words to the imaging professional lets them act immediately.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do right now?",
        "context": "In another part of the scenario, the team runs a series for Ms. Rosa after clearing her. Over the intercom, Ms. Rosa says, 'My leg is starting to feel warm, though that's probably normal, right?' You are the one listening, and the imaging professional is two steps away.",
        "options": {
          "option:rtg-2026:s-rm:aula-08:i4:a": {
            "label": "Alert the imaging professional now, using Ms. Rosa's words",
            "explanation": "A complaint of warmth can signal a burn in progress. Passing her exact words to the imaging professional lets them act immediately."
          },
          "option:rtg-2026:s-rm:aula-08:i4:b": {
            "label": "Tell her it is normal and ask her to hold still",
            "explanation": "Dismissing the complaint is the exact error flagged in the literature: warnings have been ignored. Revisit what it calls for."
          },
          "option:rtg-2026:s-rm:aula-08:i4:c": {
            "label": "Wait for the series to finish so the image is saved",
            "explanation": "Waiting keeps exposure running while her leg heats up. An image can be repeated; a burn cannot."
          },
          "option:rtg-2026:s-rm:aula-08:i4:d": {
            "label": "Enter the scanner room alone to check her leg",
            "explanation": "Entering on your own bypasses the team and risks your safety. Check again who runs the series."
          }
        }
      },
      "interaction:rtg-2026:s-rm:aula-08:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do in the drill?",
        "help": "Think about what the coworker is bringing and where the patient is.",
        "feedback": {
          "correct": "Standard equipment stays out of Zone IV. The team moves the patient to a magnetically safe area under the facility plan.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do in the drill?",
        "context": "In an emergency plan drill, the scenario says the patient on the table stopped responding. The team has already been called and is on the way. A coworker from another unit rushes to the scanner room door with a standard stretcher and a standard oxygen cylinder, asking you to open the door.",
        "options": {
          "option:rtg-2026:s-rm:aula-08:i5:a": {
            "label": "Open the door, since the field does not matter now",
            "explanation": "The magnetic field is still on during an emergency, and standard stretchers or cylinders can become projectiles. Revisit what stays out."
          },
          "option:rtg-2026:s-rm:aula-08:i5:b": {
            "label": "Enter alone and start moving the patient yourself",
            "explanation": "Evacuation belongs to trained staff following the facility plan. Leading it alone is not your role."
          },
          "option:rtg-2026:s-rm:aula-08:i5:c": {
            "label": "Press the quench button so the gear can come inside",
            "explanation": "Triggering a quench is not a student decision: follow the facility plan and ask the team for support. Check your role again."
          },
          "option:rtg-2026:s-rm:aula-08:i5:d": {
            "label": "Keep the gear outside and follow the team's plan",
            "explanation": "Standard equipment stays out of Zone IV. The team moves the patient to a magnetically safe area under the facility plan."
          }
        }
      },
      "step:rtg-2026:s-rm:aula-08:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You work through a simulated case with safety first and know when to pause. This unit does not prove live operation or clear implants: in supervised clinical training and in practice, the team leads.",
        "dialogue": {
          "lines": [
            {
              "text": "Knowing when to stop is also a technical skill. Carry that into your clinical rotation."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:s-rm:aula-01:c1": {
      "prompt": "In a diagram, the signal drops faster than T2 alone would predict. Which part of the signal loss accounts for that difference?",
      "options": {
        "option:rtg-2026:s-rm:aula-01:c1:a": "Longitudinal recovery of the tissue",
        "option:rtg-2026:s-rm:aula-01:c1:b": "The 90° flip angle of the RF pulse",
        "option:rtg-2026:s-rm:aula-01:c1:c": "Dephasing from a nonuniform magnetic field",
        "option:rtg-2026:s-rm:aula-01:c1:d": "Random interactions between nearby nuclei"
      },
      "feedback": {
        "correct": "T2* adds dephasing caused by magnetic field nonuniformity onto T2, which is why the signal drops faster.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-rm:aula-01:c2": {
      "prompt": "In a simulator, you want to see what sets how far the RF pulse tips the magnetization. What sets it?",
      "options": {
        "option:rtg-2026:s-rm:aula-01:c2:a": "The amplitude and duration of the RF pulse",
        "option:rtg-2026:s-rm:aula-01:c2:b": "The tissue's T1 value in the simulator",
        "option:rtg-2026:s-rm:aula-01:c2:c": "The slice thickness shown on the screen",
        "option:rtg-2026:s-rm:aula-01:c2:d": "The loudness of the gradient coil noise"
      },
      "feedback": {
        "correct": "The pulse switches off once the target angle is reached: amplitude and duration determine how far magnetization tips.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-rm:aula-02:c1": {
      "prompt": "In a simulation, a patient reports mild twitching in their legs during a series. In this lesson's model, which part of the system is linked to that sensation?",
      "options": {
        "option:rtg-2026:s-rm:aula-02:c1:a": "The constant main magnetic field",
        "option:rtg-2026:s-rm:aula-02:c1:b": "The rapidly switching gradient coils",
        "option:rtg-2026:s-rm:aula-02:c1:c": "The receiver coil over the body part",
        "option:rtg-2026:s-rm:aula-02:c1:d": "The liquid helium inside the magnet"
      },
      "feedback": {
        "correct": "Rapidly changing magnetic fields can stimulate peripheral nerves and muscles. You report the patient's sensation to the team.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-rm:aula-02:c2": {
      "prompt": "During a quench, when the vent path works as designed, what happens to the helium?",
      "options": {
        "option:rtg-2026:s-rm:aula-02:c2:a": "It stays sealed inside the magnet without leaving",
        "option:rtg-2026:s-rm:aula-02:c2:b": "It enters the room to cool the air around the patient",
        "option:rtg-2026:s-rm:aula-02:c2:c": "It disperses in the room air with no safety risk",
        "option:rtg-2026:s-rm:aula-02:c2:d": "It vents rapidly through a pipe outside the building"
      },
      "feedback": {
        "correct": "The vent pipe carries the gas outside the building. If that vent fails, helium can enter the room and displace oxygen.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-rm:aula-03:c1": {
      "prompt": "The ferromagnetic detector stayed silent for a patient who says she is wearing a silver-containing dressing. What does that silence prove?",
      "options": {
        "option:rtg-2026:s-rm:aula-03:c1:a": "Nothing about silver: that detector may not catch it",
        "option:rtg-2026:s-rm:aula-03:c1:b": "That the dressing is safe to take into the scanner room",
        "option:rtg-2026:s-rm:aula-03:c1:c": "That the silver has already been removed from the dressing",
        "option:rtg-2026:s-rm:aula-03:c1:d": "That the team has already cleared this dressing before"
      },
      "feedback": {
        "correct": "Silver is nonferrous, so a ferromagnetic detector may miss it. Report the dressing to the team and keep her out until they answer.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-rm:aula-03:c2": {
      "prompt": "A fellow trainee tells you she is pregnant and noticed she is scheduled to stay inside Zone IV during a scan. What should happen?",
      "options": {
        "option:rtg-2026:s-rm:aula-03:c2:a": "She enters, because Zone IV is just another department room",
        "option:rtg-2026:s-rm:aula-03:c2:b": "She enters only for the quieter series of that exam",
        "option:rtg-2026:s-rm:aula-03:c2:c": "She stays outside Zone IV and brings the schedule to a supervisor",
        "option:rtg-2026:s-rm:aula-03:c2:d": "She swaps shifts on her own with another classmate"
      },
      "feedback": {
        "correct": "Pregnant staff stay outside Zone IV during scanning. Bringing the schedule to the supervisor resolves it with the right authority.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-rm:aula-04:c1": {
      "prompt": "In a described exercise, a gradient-echo and a spin-echo series are acquired near a metallic clip. Which series tends to show a larger metal effect, and why?",
      "options": {
        "option:rtg-2026:s-rm:aula-04:c1:a": "Spin-echo, because it uses a 180° pulse",
        "option:rtg-2026:s-rm:aula-04:c1:b": "Spin-echo, because the echo arrives later",
        "option:rtg-2026:s-rm:aula-04:c1:c": "Gradient-echo, because its field is stronger",
        "option:rtg-2026:s-rm:aula-04:c1:d": "Gradient-echo, because it has no 180° pulse"
      },
      "feedback": {
        "correct": "Without a 180° pulse, dephasing from a nonuniform field is not reversed, so gradient-echo is more sensitive to metal.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-rm:aula-04:c2": {
      "prompt": "In a teaching series, what sets the number of image pixels along the phase-encoding direction?",
      "options": {
        "option:rtg-2026:s-rm:aula-04:c2:a": "The duration of the 180° pulse",
        "option:rtg-2026:s-rm:aula-04:c2:b": "The number of phase-encoding steps",
        "option:rtg-2026:s-rm:aula-04:c2:c": "The magnet's Larmor frequency",
        "option:rtg-2026:s-rm:aula-04:c2:d": "The tissue's T2 relaxation value"
      },
      "feedback": {
        "correct": "Each repetition uses a different phase-encoding step, and the number of steps sets the pixels in that direction.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-rm:aula-05:c1": {
      "prompt": "In a study table, TR increases and nothing else changes. What happens to signal and series scan time?",
      "options": {
        "option:rtg-2026:s-rm:aula-05:c1:a": "Signal drops, and scan time also drops",
        "option:rtg-2026:s-rm:aula-05:c1:b": "Signal rises, and scan time drops",
        "option:rtg-2026:s-rm:aula-05:c1:c": "Signal rises, and scan time also rises",
        "option:rtg-2026:s-rm:aula-05:c1:d": "Signal drops, and scan time rises"
      },
      "feedback": {
        "correct": "A longer TR yields more signal, and scan time grows with TR. Here the signal gain is paid for in series duration.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-rm:aula-05:c2": {
      "prompt": "A study protocol compares two series, and the second uses a thinner slice, all else equal. According to this lesson, what is the tradeoff?",
      "options": {
        "option:rtg-2026:s-rm:aula-05:c2:a": "Less signal, with finer detail",
        "option:rtg-2026:s-rm:aula-05:c2:b": "More signal, with finer detail",
        "option:rtg-2026:s-rm:aula-05:c2:c": "More signal, with less detail",
        "option:rtg-2026:s-rm:aula-05:c2:d": "Less signal, with less detail"
      },
      "feedback": {
        "correct": "A thinner slice creates a smaller voxel: detail improves, while the smaller voxel collects less signal.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-rm:aula-06:c1": {
      "prompt": "In a diagram, a single-loop receiver coil has a 20 cm diameter. Using this lesson's range, how deep does it typically reach? Applies only to this model.",
      "options": {
        "option:rtg-2026:s-rm:aula-06:c1:a": "About 2 to 4 cm",
        "option:rtg-2026:s-rm:aula-06:c1:b": "About 10 to 15 cm",
        "option:rtg-2026:s-rm:aula-06:c1:c": "About 20 to 40 cm",
        "option:rtg-2026:s-rm:aula-06:c1:d": "About 5 to 7 cm"
      },
      "feedback": {
        "correct": "50% to 75% of 20 cm is 10 to 15 cm. Deeper than that, sensitivity has already dropped sharply.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-rm:aula-06:c2": {
      "prompt": "During practice, the call button ended up beside your classmate acting as the patient, and she cannot reach it with her hand. What matches this lesson?",
      "options": {
        "option:rtg-2026:s-rm:aula-06:c2:a": "Say the intercom alone is already enough",
        "option:rtg-2026:s-rm:aula-06:c2:b": "Leave it there so she will not move her arm",
        "option:rtg-2026:s-rm:aula-06:c2:c": "Clip the call button onto her patient gown",
        "option:rtg-2026:s-rm:aula-06:c2:d": "Return the button to her hand and tell the team"
      },
      "feedback": {
        "correct": "Keeping the call button in hand ensures she can alert about heat or discomfort, and the team knows about the adjustment.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-rm:aula-07:c1": {
      "prompt": "On a described shoulder series, a body part that should not be in the image appears on the opposite edge. Which cause does this lesson link to that mark?",
      "options": {
        "option:rtg-2026:s-rm:aula-07:c1:a": "Anatomy outside the field of view",
        "option:rtg-2026:s-rm:aula-07:c1:b": "Metal close to the scanned region",
        "option:rtg-2026:s-rm:aula-07:c1:c": "Static from clothing or blankets",
        "option:rtg-2026:s-rm:aula-07:c1:d": "An interface between fat and water"
      },
      "feedback": {
        "correct": "Wraparound: anatomy lying outside the field of view folds onto the opposite edge of the image.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-rm:aula-07:c2": {
      "prompt": "A classmate sees alternating lines next to the spinal cord on a described series and says, 'Looks like a lesion; I will write that in the chart.' What is the right action?",
      "options": {
        "option:rtg-2026:s-rm:aula-07:c2:a": "Write in the chart that there is a spinal cord lesion",
        "option:rtg-2026:s-rm:aula-07:c2:b": "Tell the patient that the scan found something abnormal",
        "option:rtg-2026:s-rm:aula-07:c2:c": "Describe the mark to the team without interpreting it",
        "option:rtg-2026:s-rm:aula-07:c2:d": "Delete the series to prevent confusion later on"
      },
      "feedback": {
        "correct": "Alternating lines along borders can be truncation and mimic a lesion. You describe, and the medical team interprets.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-rm:aula-08:c1": {
      "prompt": "Mr. Anselmo asks whether his exam will need contrast and mentions he has a 'kidney problem.' What do you do?",
      "options": {
        "option:rtg-2026:s-rm:aula-08:c1:a": "Say MRI contrast is always safe for everyone",
        "option:rtg-2026:s-rm:aula-08:c1:b": "Say he cannot receive contrast with a kidney problem",
        "option:rtg-2026:s-rm:aula-08:c1:c": "Check the order and decide if contrast is needed",
        "option:rtg-2026:s-rm:aula-08:c1:d": "Bring his question and kidney history to the team"
      },
      "feedback": {
        "correct": "Kidney disease is part of what safety screening captures. Bringing both his question and his history to the team is your role.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-rm:aula-08:c2": {
      "prompt": "On the simulated screen, the case series shows TR and TE values that do not match the protocol sheet. What is your action?",
      "options": {
        "option:rtg-2026:s-rm:aula-08:c2:a": "Adjust TR and TE to match the sheet values",
        "option:rtg-2026:s-rm:aula-08:c2:b": "Do not edit them; show the mismatch to the team",
        "option:rtg-2026:s-rm:aula-08:c2:c": "Run the series and ask to repeat if it looks poor",
        "option:rtg-2026:s-rm:aula-08:c2:d": "Adjust only TE, which is what changes contrast"
      },
      "feedback": {
        "correct": "You describe what the screen and sheet show, and the team decides. That is the same response for every discrepancy.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:s-rm:aula-01": {
      "hook": "Finish the sentence: the RF pulse transfers energy to protons only when it arrives at the right ...",
      "guided": {
        "prompt": "At 1.5 T, near what frequency must the RF pulse be so that protons absorb its energy?",
        "options": {
          "option:rtg-2026:s-rm:aula-01:rg:a": "About 42 MHz",
          "option:rtg-2026:s-rm:aula-01:rg:b": "About 128 MHz",
          "option:rtg-2026:s-rm:aula-01:rg:c": "About 64 MHz",
          "option:rtg-2026:s-rm:aula-01:rg:d": "About 6 MHz"
        },
        "feedback": {
          "correct": "42.6 MHz per tesla times 1.5 T gives about 64 MHz: that is the frequency where protons absorb pulse energy.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A classmate says that all signal loss after the RF pulse can be reversed. What corrects that statement?",
        "options": {
          "option:rtg-2026:s-rm:aula-01:rt:a": "Only dephasing from a nonuniform field can be reversed",
          "option:rtg-2026:s-rm:aula-01:rt:b": "Only the T2 portion can be reversed, and the rest is lost",
          "option:rtg-2026:s-rm:aula-01:rt:c": "No part of signal loss can ever be reversed for any cause",
          "option:rtg-2026:s-rm:aula-01:rt:d": "All loss reverses as long as the main field is stronger"
        },
        "feedback": {
          "correct": "Dephasing from a nonuniform magnetic field can be reversed. The T2 portion comes from random interactions and is irreversible.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-rm:aula-02": {
      "hook": "Finish the sentence: the loud knocking sounds during a series come from the ...",
      "guided": {
        "prompt": "Which part of the scanner explains the loud knocking sounds a patient hears during a series?",
        "options": {
          "option:rtg-2026:s-rm:aula-02:rg:a": "Helium circulating inside the magnet",
          "option:rtg-2026:s-rm:aula-02:rg:b": "The receiver coil warming up",
          "option:rtg-2026:s-rm:aula-02:rg:c": "The rapidly switching gradient coils",
          "option:rtg-2026:s-rm:aula-02:rg:d": "The main field turning on for each slice"
        },
        "feedback": {
          "correct": "Switching rapidly on and off, the gradient coils produce the knocking noise, which is why hearing protection is used.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "At the scale model, a classmate asks: once a series ends and the knocking stops, does the main magnet stop attracting objects?",
        "options": {
          "option:rtg-2026:s-rm:aula-02:rt:a": "No: the main field is constant, and gradients make the noise",
          "option:rtg-2026:s-rm:aula-02:rt:b": "Yes: once the knocking stops, attraction drops until the next scan",
          "option:rtg-2026:s-rm:aula-02:rt:c": "Yes: attraction exists only while the RF pulse is turned on",
          "option:rtg-2026:s-rm:aula-02:rt:d": "No: however, attraction affects only the patient on the table"
        },
        "feedback": {
          "correct": "The knocking comes from the gradients, while the main magnetic field is always on. Silence does not mean attraction is gone.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-rm:aula-03": {
      "hook": "Finish the sentence: any device with unknown safety status is treated as ...",
      "guided": {
        "prompt": "A patient wears a monitor stuck to her arm and does not know its model. How is this resolved?",
        "options": {
          "option:rtg-2026:s-rm:aula-03:rg:a": "She removes the monitor herself and proceeds to prep",
          "option:rtg-2026:s-rm:aula-03:rg:b": "She stays out, and the team evaluates the device",
          "option:rtg-2026:s-rm:aula-03:rg:c": "You look up the model online and make the call",
          "option:rtg-2026:s-rm:aula-03:rg:d": "She proceeds, since the monitor is small and on her arm"
        },
        "feedback": {
          "correct": "An unknown device is treated as unsafe. The patient stays out while the team evaluates it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "The team evaluated the case and cleared a companion to stay in the scanner room during the series. What protection does good MR safety practice call for offering them?",
        "options": {
          "option:rtg-2026:s-rm:aula-03:rt:a": "A lead apron, just like in radiography",
          "option:rtg-2026:s-rm:aula-03:rt:b": "None, because the noise affects only the patient",
          "option:rtg-2026:s-rm:aula-03:rt:c": "Hearing protection, just like the patient receives",
          "option:rtg-2026:s-rm:aula-03:rt:d": "Insulated gloves, because of RF inside the room"
        },
        "feedback": {
          "correct": "Noise is intense, and protection must reduce it below 99 dB(A); good practice offers hearing protection to everyone staying in the room.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-rm:aula-04": {
      "hook": "Finish the sentence: in spin-echo, the 180° pulse reverses dephasing caused by ...",
      "guided": {
        "prompt": "Why does spin-echo recover part of the signal that gradient-echo loses?",
        "options": {
          "option:rtg-2026:s-rm:aula-04:rg:a": "The 180° pulse removes all signal loss from T2",
          "option:rtg-2026:s-rm:aula-04:rg:b": "The 90° pulse prevents nuclei from ever dephasing",
          "option:rtg-2026:s-rm:aula-04:rg:c": "The 180° pulse reverses effects of a nonuniform field",
          "option:rtg-2026:s-rm:aula-04:rg:d": "The echo train increases the main magnetic field"
        },
        "feedback": {
          "correct": "The 180° pulse reverses dephasing from a nonuniform field, bringing nuclei back into phase at echo time.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A classmate asks why fast spin-echo is usually shorter than conventional spin-echo in the same setup. What answers that?",
        "options": {
          "option:rtg-2026:s-rm:aula-04:rt:a": "Each repetition fills more than one line of k-space",
          "option:rtg-2026:s-rm:aula-04:rt:b": "It skips the 180° pulse during every repetition",
          "option:rtg-2026:s-rm:aula-04:rt:c": "It raises the Larmor frequency during the series",
          "option:rtg-2026:s-rm:aula-04:rt:d": "It uses only the center of k-space and drops the edges"
        },
        "feedback": {
          "correct": "In an echo train, each echo fills a different line. Filling multiple lines per repetition shortens total scan time.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-rm:aula-05": {
      "hook": "Finish the sentence: a thicker slice means a larger voxel and, all else equal, more ...",
      "guided": {
        "prompt": "A study table compares two slice thicknesses, all else equal. What changes in the thicker-slice series?",
        "options": {
          "option:rtg-2026:s-rm:aula-05:rg:a": "Less signal, with a smaller voxel",
          "option:rtg-2026:s-rm:aula-05:rg:b": "More noise, with a larger voxel",
          "option:rtg-2026:s-rm:aula-05:rg:c": "The same signal, with an equal voxel",
          "option:rtg-2026:s-rm:aula-05:rg:d": "More signal, with a larger voxel"
        },
        "feedback": {
          "correct": "A thicker slice enlarges the voxel, and a larger voxel gives more signal. Actual values still come from the protocol.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Comparing two teaching series, only TE gets shorter. What should you expect for signal and T2 weighting?",
        "options": {
          "option:rtg-2026:s-rm:aula-05:rt:a": "Less signal and more T2 weighting",
          "option:rtg-2026:s-rm:aula-05:rt:b": "More signal and less T2 weighting",
          "option:rtg-2026:s-rm:aula-05:rt:c": "More signal and more T2 weighting",
          "option:rtg-2026:s-rm:aula-05:rt:d": "Less signal and less T2 weighting"
        },
        "feedback": {
          "correct": "A shorter TE yields more signal, and because TE controls T2 weighting, T2 weighting decreases.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-rm:aula-06": {
      "hook": "Finish the sentence: the deeper the anatomy sits from the coil, the more sensitivity ...",
      "guided": {
        "prompt": "Why is the coil in a knee exercise placed right against the knee instead of farther away?",
        "options": {
          "option:rtg-2026:s-rm:aula-06:rg:a": "Sensitivity drops as distance from the coil increases",
          "option:rtg-2026:s-rm:aula-06:rg:b": "The main magnetic field exists only near the coil",
          "option:rtg-2026:s-rm:aula-06:rg:c": "The coil needs to warm up in order to detect signal",
          "option:rtg-2026:s-rm:aula-06:rg:d": "Gradient coil noise gets louder as distance grows"
        },
        "feedback": {
          "correct": "Sensitivity falls as distance grows. Placing the coil close to the anatomy captures more signal.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "During practice, a monitoring cable appears with no MRI compatibility labeling. How must it be treated?",
        "options": {
          "option:rtg-2026:s-rm:aula-06:rt:a": "As safe, provided it does not form any loop",
          "option:rtg-2026:s-rm:aula-06:rt:b": "As safe, if routed down the center of the bore",
          "option:rtg-2026:s-rm:aula-06:rt:c": "As unsafe, until the team verifies it",
          "option:rtg-2026:s-rm:aula-06:rt:d": "As conditional, inside any MRI scanner"
        },
        "feedback": {
          "correct": "Monitoring gear is treated as unsafe until verified. Verification belongs to the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-rm:aula-07": {
      "hook": "Finish the sentence: metal typically leaves a signal void and ...",
      "guided": {
        "prompt": "Which description matches the mark of metal on a teaching series?",
        "options": {
          "option:rtg-2026:s-rm:aula-07:rg:a": "A checkerboard pattern across the whole image",
          "option:rtg-2026:s-rm:aula-07:rg:b": "A signal void with distortion around it",
          "option:rtg-2026:s-rm:aula-07:rg:c": "Bands appearing only along fat interfaces",
          "option:rtg-2026:s-rm:aula-07:rg:d": "Anatomy repeated along the opposite edge"
        },
        "feedback": {
          "correct": "Metal wipes out signal and distorts the surrounding area, and the mark is usually larger on gradient-echo.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "During a morning shift, two described series show a checkerboard pattern across the entire image. Which cause does this lesson link to that mark?",
        "options": {
          "option:rtg-2026:s-rm:aula-07:rt:a": "Anatomy outside the field of view",
          "option:rtg-2026:s-rm:aula-07:rt:b": "Metal inside the patient's pocket",
          "option:rtg-2026:s-rm:aula-07:rt:c": "Patient motion on the scanner table",
          "option:rtg-2026:s-rm:aula-07:rt:d": "Static from clothing or blankets"
        },
        "feedback": {
          "correct": "A checkerboard pattern links to spike noise from static in clothing or blankets. Report what you saw to the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-rm:aula-08": {
      "hook": "Finish the sentence: whenever there is doubt about an implant, device, metal, or pregnancy, the person stays ...",
      "guided": {
        "prompt": "A patient remembers, already in a gown, that she might be pregnant. What does the right action call for?",
        "options": {
          "option:rtg-2026:s-rm:aula-08:rg:a": "She enters, because the form was already filled out",
          "option:rtg-2026:s-rm:aula-08:rg:b": "You decide with her if the exam is safe today",
          "option:rtg-2026:s-rm:aula-08:rg:c": "She stays outside the room, and the team is alerted",
          "option:rtg-2026:s-rm:aula-08:rg:d": "You jot down the weeks and continue with prep"
        },
        "feedback": {
          "correct": "Possible pregnancy must be reported to the team, who evaluate the exam. The patient stays out until they answer.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "During an emergency plan drill, the oxygen monitor alarms and helium is in the room. Everyone has exited. Duda wants to turn off ventilation so the gas will not spread. What matches the quench lesson?",
        "options": {
          "option:rtg-2026:s-rm:aula-08:rt:a": "Do not touch ventilation and follow the team",
          "option:rtg-2026:s-rm:aula-08:rt:b": "Turn off ventilation, just as Duda suggested",
          "option:rtg-2026:s-rm:aula-08:rt:c": "Open the door and step in to check oxygen levels",
          "option:rtg-2026:s-rm:aula-08:rt:d": "Return to the room once the alarm stops sounding"
        },
        "feedback": {
          "correct": "Touching ventilation and deciding on re-entry are not student tasks. Stay outside and follow the facility plan with the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
