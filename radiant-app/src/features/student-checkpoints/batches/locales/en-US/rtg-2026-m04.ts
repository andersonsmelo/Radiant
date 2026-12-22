// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M04_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m04",
  "unitId": "unit:rtg-2026:m04",
  "contentVersion": "rtg-2026-m04-v1",
  "locale": "en-US",
  "materialSha256": "69f7c89db3d5a098415babcc40c0cc758656141c5eaef1aaff59c5e98720ac06",
  "presentation": {
    "title": "Radiation, Interaction, and Protection",
    "description": "From x-ray production to the detector: matter interactions, biological effects, radiation protection principles, and when to pause and call the team.",
    "unitTitle": "Radiation, Interaction, and Protection",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Radiation, Interaction, and Protection."
    }
  },
  "activities": {
    "activity:rtg-2026:m04:aula-01": {
      "step:rtg-2026:m04:aula-01:abertura": {
        "kind": "presentation",
        "title": "X-ray Production and Detection",
        "body": "Put the steps in order from the x-ray tube's filament to the detector.",
        "dialogue": {
          "setting": "Teaching lab with the control panel off",
          "lines": [
            {
              "text": "I press the button and an image pops up. What happens in between?"
            },
            {
              "text": "A lot in a fraction of a second. It starts at a hot filament and ends at the detector."
            },
            {
              "text": "Let's follow the steps. Where do you think the electrons gain energy?"
            }
          ]
        }
      },
      "step:rtg-2026:m04:aula-01:conceito": {
        "kind": "presentation",
        "title": "From Filament to Detector",
        "body": "In an x-ray tube, a heated filament at the cathode releases electrons. High voltage accelerates them toward the anode, where they strike a target usually made of tungsten. As the electrons slow down, they produce x-rays. Most of their energy becomes heat. The beam travels through the body, and the detector records what makes it through. In an indirect flat-panel detector, x-rays become light, and then the light becomes electrical charge. The detector reads that charge pixel by pixel. This diagram shows the general sequence for x-ray imaging.",
        "keyPoints": [
          "The filament releases electrons. High voltage accelerates them. X-rays form at the target.",
          "Less than 1% of the electrons' energy becomes x-rays. The rest becomes heat.",
          "The detector records the radiation that makes it through the body."
        ]
      },
      "interaction:rtg-2026:m04:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: You compared visible light and x-rays when you studied waves and the spectrum. How do x-rays differ from visible light?",
        "help": "Which end of the spectrum has enough energy to get through the body?",
        "feedback": {
          "correct": "Exactly. X-rays are higher-energy electromagnetic radiation, so they can pass through most objects, including the body.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "You compared visible light and x-rays when you studied waves and the spectrum. How do x-rays differ from visible light?",
        "options": {
          "option:rtg-2026:m04:aula-01:i1:a": {
            "label": "They're particles with mass, like electrons",
            "explanation": "X-rays are electromagnetic radiation, just like light. Think about where each falls on the spectrum."
          },
          "option:rtg-2026:m04:aula-01:i1:b": {
            "label": "They carry more energy than visible light",
            "explanation": "Exactly. X-rays are higher-energy electromagnetic radiation, so they can pass through most objects, including the body."
          },
          "option:rtg-2026:m04:aula-01:i1:c": {
            "label": "They need a medium to travel through",
            "explanation": "Electromagnetic waves can travel through a vacuum. Think about what changes from one end of the spectrum to the other."
          },
          "option:rtg-2026:m04:aula-01:i1:d": {
            "label": "They have less energy than radio waves",
            "explanation": "Radio waves are at the low-energy end of the spectrum."
          }
        }
      },
      "interaction:rtg-2026:m04:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the steps of x-ray production inside the tube in order.",
        "help": "Start with what has to heat up. End with what comes out of the tube.",
        "feedback": {
          "correct": "You followed the sequence. Each step depends on the one before it.",
          "incorrect": "Start with the filament. Heat releases electrons, and high voltage gives them the energy they lose at the target."
        },
        "prompt": "Put the steps of x-ray production inside the tube in order.",
        "items": {
          "item:rtg-2026:m04:aula-01:i2:4": "The electrons slow down at the target",
          "item:rtg-2026:m04:aula-01:i2:1": "The filament in the cathode is heated",
          "item:rtg-2026:m04:aula-01:i2:3": "High voltage accelerates the electrons toward the anode",
          "item:rtg-2026:m04:aula-01:i2:5": "The interaction produces x-rays and a lot of heat",
          "item:rtg-2026:m04:aula-01:i2:2": "The filament releases electrons"
        }
      },
      "interaction:rtg-2026:m04:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each part of the diagram to its role.",
        "help": "Which part releases electrons, accelerates them, converts their energy, or records the beam?",
        "feedback": {
          "correct": "You matched each job to its part of the system, from releasing electrons to recording the beam.",
          "incorrect": "Follow the beam from where it starts to where it arrives. Each part has a different job."
        },
        "prompt": "Match each part of the diagram to its role.",
        "pairs": {
          "pair:rtg-2026:m04:aula-01:i3:1": {
            "left": "Filament (cathode)",
            "right": "Releases electrons when heated"
          },
          "pair:rtg-2026:m04:aula-01:i3:2": {
            "left": "High voltage",
            "right": "Accelerates electrons toward the target"
          },
          "pair:rtg-2026:m04:aula-01:i3:3": {
            "left": "Target (anode)",
            "right": "Slows the electrons and produces x-rays"
          },
          "pair:rtg-2026:m04:aula-01:i3:4": {
            "left": "Detector",
            "right": "Records radiation that passes through the body"
          }
        }
      },
      "interaction:rtg-2026:m04:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What is the first conversion in this indirect detector?",
        "help": "The word “indirect” tells you there's an intermediate step at the start.",
        "feedback": {
          "correct": "Exactly. The scintillator converts x-rays to light. Photodiodes turn the light into charge, and the readout array reads each pixel.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What is the first conversion in this indirect detector?",
        "context": "In the lab, Prof. Lia shows an indirect flat-panel detector with a scintillator, a photodiode array, and a readout array. She asks Duda what happens first when x-rays reach it.",
        "options": {
          "option:rtg-2026:m04:aula-01:i4:a": {
            "label": "Electrical charge is read pixel by pixel",
            "explanation": "Readout is the final step. Two conversions happen before it."
          },
          "option:rtg-2026:m04:aula-01:i4:b": {
            "label": "Photodiodes convert light into charge",
            "explanation": "That's the second conversion. Where does the light reaching the photodiodes come from?"
          },
          "option:rtg-2026:m04:aula-01:i4:c": {
            "label": "X-rays turn straight into charge",
            "explanation": "That's how a direct detector works. An indirect detector starts with a light-producing step."
          },
          "option:rtg-2026:m04:aula-01:i4:d": {
            "label": "The scintillator converts x-rays into light",
            "explanation": "Exactly. The scintillator converts x-rays to light. Photodiodes turn the light into charge, and the readout array reads each pixel."
          }
        }
      },
      "interaction:rtg-2026:m04:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In a simplified model, the tube voltage increases from 60 kVp to 100 kVp. What happens to the beam's maximum photon energy?",
        "help": "Think about how much energy each electron gains as it accelerates.",
        "feedback": {
          "correct": "Exactly. An electron accelerated through 100 kV can transfer up to 100 keV to one photon. This model illustrates the physics of the tube.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In a simplified model, the tube voltage increases from 60 kVp to 100 kVp. What happens to the beam's maximum photon energy?",
        "options": {
          "option:rtg-2026:m04:aula-01:i5:a": {
            "label": "It rises with the applied voltage",
            "explanation": "Exactly. An electron accelerated through 100 kV can transfer up to 100 keV to one photon. This model illustrates the physics of the tube."
          },
          "option:rtg-2026:m04:aula-01:i5:b": {
            "label": "It falls because faster electrons slow down less",
            "explanation": "Higher-energy electrons can produce higher-energy photons. Think about what the voltage does to the electrons."
          },
          "option:rtg-2026:m04:aula-01:i5:c": {
            "label": "It stays the same because only current changes energy",
            "explanation": "Maximum energy depends on how much energy each electron gains. Voltage is what accelerates the electrons."
          },
          "option:rtg-2026:m04:aula-01:i5:d": {
            "label": "It stays the same because only the filament matters",
            "explanation": "The filament releases electrons. The voltage determines how much energy they have when they hit the target."
          }
        }
      },
      "step:rtg-2026:m04:aula-01:fecho": {
        "kind": "presentation",
        "title": "The Full Sequence",
        "body": "A hot filament releases electrons. They accelerate and slow down at the target. The x-ray beam passes through the body and reaches the detector. You can now name the stage where most energy becomes heat.",
        "dialogue": {
          "lines": [
            {
              "text": "If something goes wrong with an image, first ask where you are in the sequence."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m04:aula-02": {
      "step:rtg-2026:m04:aula-02:abertura": {
        "kind": "presentation",
        "title": "Interactions With Matter",
        "body": "Compare the photoelectric effect and Compton scattering by how they affect the image.",
        "dialogue": {
          "setting": "Teaching lab",
          "lines": [
            {
              "text": "If the beam goes through the body, why does bone look so different from muscle?"
            },
            {
              "text": "Some photons get absorbed, and others change direction. How does each affect the image?"
            },
            {
              "text": "Two interactions account for most of what happens at diagnostic energies. Let's compare them."
            }
          ]
        }
      },
      "step:rtg-2026:m04:aula-02:conceito": {
        "kind": "presentation",
        "title": "Absorption or Scatter",
        "body": "Two interactions dominate at diagnostic energies. In the photoelectric effect, an inner-shell electron absorbs the photon. This is much more likely in materials with high atomic numbers and less likely at higher photon energies. That helps distinguish bone from soft tissue. In Compton scattering, a photon interacts with a loosely bound electron, loses some energy, and changes direction. This interaction depends little on atomic number and is the main source of scatter radiation. In soft tissue, photoelectric absorption dominates up to about 30 keV. Compton scattering dominates above that range.",
        "keyPoints": [
          "Photoelectric absorption removes the photon and depends strongly on atomic number.",
          "Compton scattering changes the photon's direction and produces scatter radiation.",
          "Higher energy favors Compton scattering over photoelectric absorption."
        ]
      },
      "interaction:rtg-2026:m04:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Last lesson, you followed the beam from the tube to the detector. What does the detector record?",
        "help": "Which side of the patient is the detector on?",
        "feedback": {
          "correct": "Exactly. The image comes from what remains of the beam after it passes through the body.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Last lesson, you followed the beam from the tube to the detector. What does the detector record?",
        "options": {
          "option:rtg-2026:m04:aula-02:i1:a": {
            "label": "The energy that became heat at the target",
            "explanation": "The heat stays in the tube. Think about what reaches the other side of the body."
          },
          "option:rtg-2026:m04:aula-02:i1:b": {
            "label": "The electrons accelerated by the high voltage",
            "explanation": "The electrons stop at the target. X-rays leave the tube."
          },
          "option:rtg-2026:m04:aula-02:i1:c": {
            "label": "The radiation that passed through the body",
            "explanation": "Exactly. The image comes from what remains of the beam after it passes through the body."
          },
          "option:rtg-2026:m04:aula-02:i1:d": {
            "label": "Visible light reflected by the skin",
            "explanation": "That describes a photograph. A radiograph records the part of the x-ray beam that gets through."
          }
        }
      },
      "interaction:rtg-2026:m04:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each interaction to what happens to the photon and which type of electron is involved.",
        "help": "Complete absorption involves an electron that's tightly bound to the atom.",
        "feedback": {
          "correct": "You've compared the two interactions. One absorbs the photon and the other scatters it. Each involves a different type of electron.",
          "incorrect": "Ask whether the photon disappears or travels in another direction. Then think about which electron it interacts with."
        },
        "prompt": "Match each interaction to what happens to the photon and which type of electron is involved.",
        "pairs": {
          "pair:rtg-2026:m04:aula-02:i2:1": {
            "left": "Photoelectric effect: photon",
            "right": "Is absorbed completely"
          },
          "pair:rtg-2026:m04:aula-02:i2:2": {
            "left": "Compton scattering: photon",
            "right": "Loses some energy and changes direction"
          },
          "pair:rtg-2026:m04:aula-02:i2:3": {
            "left": "Photoelectric effect: electron",
            "right": "Is tightly bound in an inner shell"
          },
          "pair:rtg-2026:m04:aula-02:i2:4": {
            "left": "Compton scattering: electron",
            "right": "Is free or loosely bound to the atom"
          }
        }
      },
      "interaction:rtg-2026:m04:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the steps of a photoelectric interaction in order.",
        "help": "One electron has to leave before another can take its place.",
        "feedback": {
          "correct": "You followed the sequence from the photon's arrival through absorption, ejection, and the release of energy.",
          "incorrect": "The vacancy opens when the inner electron is ejected. Then another electron can fill it."
        },
        "prompt": "Put the steps of a photoelectric interaction in order.",
        "items": {
          "item:rtg-2026:m04:aula-02:i3:3": "An electron from an outer shell fills the vacancy",
          "item:rtg-2026:m04:aula-02:i3:1": "The photon reaches an inner-shell electron",
          "item:rtg-2026:m04:aula-02:i3:4": "The atom releases the energy from the transition",
          "item:rtg-2026:m04:aula-02:i3:2": "The photon is absorbed and the electron is ejected"
        }
      },
      "interaction:rtg-2026:m04:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you tell Caio about the blocks?",
        "help": "Which property of the material makes complete absorption more likely?",
        "feedback": {
          "correct": "Exactly. A higher atomic number makes photoelectric absorption much more likely.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you tell Caio about the blocks?",
        "context": "In a teaching model, the same low-energy beam hits two blocks of equal thickness. One has a high atomic number and the other a low one. Caio asks which absorbs more photons through the photoelectric effect.",
        "options": {
          "option:rtg-2026:m04:aula-02:i4:a": {
            "label": "The one with the higher atomic number. Photoelectric absorption is more likely there.",
            "explanation": "Exactly. A higher atomic number makes photoelectric absorption much more likely."
          },
          "option:rtg-2026:m04:aula-02:i4:b": {
            "label": "The one with the lower atomic number. Its electrons are more loosely bound.",
            "explanation": "Loosely bound electrons are involved in Compton scattering. Photoelectric absorption involves inner-shell electrons."
          },
          "option:rtg-2026:m04:aula-02:i4:c": {
            "label": "Both the same, because they're equally thick",
            "explanation": "The blocks have the same thickness but are made of different materials. Which property matters most for photoelectric absorption?"
          },
          "option:rtg-2026:m04:aula-02:i4:d": {
            "label": "Neither, because the beam has low energy",
            "explanation": "Lower photon energies favor photoelectric absorption."
          }
        }
      },
      "interaction:rtg-2026:m04:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In a diagram of barium contrast in the GI tract, the filled structure stands out from the surrounding tissue. What explains this?",
        "help": "What happens differently as the beam passes through barium and the surrounding tissue?",
        "feedback": {
          "correct": "Exactly. Contrast agents with high atomic numbers absorb more photons and make the structures they fill stand out.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In a diagram of barium contrast in the GI tract, the filled structure stands out from the surrounding tissue. What explains this?",
        "options": {
          "option:rtg-2026:m04:aula-02:i5:a": {
            "label": "Barium scatters the photons without absorbing any",
            "explanation": "Scatter alone wouldn't explain why the structure stands out. Think about atomic number."
          },
          "option:rtg-2026:m04:aula-02:i5:b": {
            "label": "Barium emits its own x-rays during the exam",
            "explanation": "Barium changes how much of the beam is absorbed. The tube is still the source of the x-rays."
          },
          "option:rtg-2026:m04:aula-02:i5:c": {
            "label": "Barium is less dense than soft tissue",
            "explanation": "In this example, a less dense material would absorb less. What makes barium absorb more?"
          },
          "option:rtg-2026:m04:aula-02:i5:d": {
            "label": "Barium has a high atomic number and absorbs more photons",
            "explanation": "Exactly. Contrast agents with high atomic numbers absorb more photons and make the structures they fill stand out."
          }
        }
      },
      "step:rtg-2026:m04:aula-02:fecho": {
        "kind": "presentation",
        "title": "Two Interactions, Two Outcomes",
        "body": "Photoelectric absorption removes photons from the beam and helps distinguish materials. Compton scattering changes the photons' direction and produces scatter radiation. You can also explain how beam energy shifts the balance between them.",
        "dialogue": {
          "lines": [
            {
              "text": "Absorbed or scattered? Keep that question in mind for the next lesson."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m04:aula-03": {
      "step:rtg-2026:m04:aula-03:abertura": {
        "kind": "presentation",
        "title": "Attenuation and Scatter",
        "body": "Use a model to predict how object thickness, field size, and a grid affect attenuation and scatter.",
        "dialogue": {
          "setting": "Simulated imaging room with a phantom",
          "lines": [
            {
              "text": "Today our patient is a phantom. I'll open the field wider than we need. What do you expect?"
            },
            {
              "text": "A larger area gets exposed. Does that mean more scatter?"
            },
            {
              "text": "Before we check, where do you think the scatter radiation goes?"
            }
          ]
        }
      },
      "step:rtg-2026:m04:aula-03:conceito": {
        "kind": "presentation",
        "title": "Where the Beam Loses Intensity",
        "body": "Attenuation is the loss of beam intensity as radiation passes through matter. Both absorption and scatter contribute. Thicker or denser material attenuates more, creating differences in the image. Scatter radiation travels in all directions and reduces contrast. Scatter increases with irradiated tissue volume, field size, and tube voltage. Tighter collimation reduces scatter. A grid blocks some scatter before it reaches the detector. It also absorbs some primary radiation, increasing patient dose. In fluoroscopy, scatter from the patient is the main source of staff dose. These relationships describe general trends and do not specify technique settings.",
        "keyPoints": [
          "Thicker or denser material increases attenuation.",
          "A larger field produces more scatter and reduces contrast.",
          "Scatter travels in all directions, including toward the staff."
        ]
      },
      "interaction:rtg-2026:m04:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the last lesson, which interaction did you identify as the main source of scatter radiation?",
        "help": "Ask whether the photon is absorbed or redirected.",
        "feedback": {
          "correct": "Exactly. Compton scattering redirects photons, producing scatter radiation.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the last lesson, which interaction did you identify as the main source of scatter radiation?",
        "options": {
          "option:rtg-2026:m04:aula-03:i1:a": {
            "label": "The photoelectric effect, because it absorbs the photon",
            "explanation": "An absorbed photon can't scatter. Which interaction changes the photon's direction?"
          },
          "option:rtg-2026:m04:aula-03:i1:b": {
            "label": "Electrons slowing down at the tube target",
            "explanation": "Electrons slowing down produce the beam inside the tube. Scatter occurs in the object the beam hits."
          },
          "option:rtg-2026:m04:aula-03:i1:c": {
            "label": "Light turning into charge in the detector",
            "explanation": "That conversion is part of detector readout. Think about what happens while the beam is in the body."
          },
          "option:rtg-2026:m04:aula-03:i1:d": {
            "label": "Compton scattering, because it redirects the photon",
            "explanation": "Exactly. Compton scattering redirects photons, producing scatter radiation."
          }
        }
      },
      "interaction:rtg-2026:m04:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Before checking the results, match each change in the model to its expected effect.",
        "help": "For each change, ask whether more or less tissue is inside the beam.",
        "feedback": {
          "correct": "Larger fields and volumes produce more scatter. Collimation and a grid reduce scatter at the detector. A grid also increases patient dose.",
          "incorrect": "Take one change at a time. Does it change the irradiated volume, remove scatter, or put more material in the beam's path?"
        },
        "prompt": "Before checking the results, match each change in the model to its expected effect.",
        "pairs": {
          "pair:rtg-2026:m04:aula-03:i2:1": {
            "left": "Open the field wider",
            "right": "More scatter and lower contrast"
          },
          "pair:rtg-2026:m04:aula-03:i2:2": {
            "left": "Collimate more tightly",
            "right": "Less scatter in the image"
          },
          "pair:rtg-2026:m04:aula-03:i2:3": {
            "left": "Increase object thickness",
            "right": "More beam attenuation"
          },
          "pair:rtg-2026:m04:aula-03:i2:4": {
            "left": "Use a grid",
            "right": "Less scatter, with a higher patient dose"
          }
        }
      },
      "interaction:rtg-2026:m04:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the steps in the path of scatter radiation in order using the phantom model.",
        "help": "Follow a photon from the moment it enters the phantom to wherever it might end up.",
        "feedback": {
          "correct": "You traced the beam into the phantom and followed scatter out in all directions, including toward the detector.",
          "incorrect": "Scatter is produced when the beam encounters the object. Only then can it reach the detector."
        },
        "prompt": "Put the steps in the path of scatter radiation in order using the phantom model.",
        "items": {
          "item:rtg-2026:m04:aula-03:i3:2": "Some of the photons change direction inside it",
          "item:rtg-2026:m04:aula-03:i3:4": "Some reaches the detector and reduces contrast",
          "item:rtg-2026:m04:aula-03:i3:1": "The primary beam enters the phantom",
          "item:rtg-2026:m04:aula-03:i3:3": "Scatter radiation leaves in all directions"
        }
      },
      "interaction:rtg-2026:m04:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: You're in the booth with Caio. What do you do?",
        "help": "Who needs to be in the room when the exposure is made?",
        "feedback": {
          "correct": "Exactly. Speak up before the exposure. Only people who need to be there should stay in the room, and they need protection from scatter.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "You're in the booth with Caio. What do you do?",
        "context": "During a simulated exposure with a phantom, Caio is about to expose from the control booth. Duda is still next to the table without protective apparel. Caio is looking at the panel and hasn't seen her.",
        "options": {
          "option:rtg-2026:m04:aula-03:i4:a": {
            "label": "Wait for the exposure and tell Prof. Lia afterward",
            "explanation": "Telling someone afterward can't prevent exposure. Scatter would reach Duda while the beam is on."
          },
          "option:rtg-2026:m04:aula-03:i4:b": {
            "label": "Tell Caio to hold the exposure and ask Duda to step out",
            "explanation": "Exactly. Speak up before the exposure. Only people who need to be there should stay in the room, and they need protection from scatter."
          },
          "option:rtg-2026:m04:aula-03:i4:c": {
            "label": "Go into the room and stand next to Duda during exposure",
            "explanation": "That would expose two people unnecessarily. Think about who needs to be in the room."
          },
          "option:rtg-2026:m04:aula-03:i4:d": {
            "label": "Have Duda take just one step back",
            "explanation": "Scatter travels in all directions. A step back cannot replace leaving the room or using the required protection."
          }
        }
      },
      "interaction:rtg-2026:m04:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What should you tell the team before the exposure?",
        "help": "Who else is in the room besides the patient who's being imaged?",
        "feedback": {
          "correct": "Exactly. Report both. The team decides how to use a barrier or distance for the other patients and how far away the visitor needs to be.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What should you tell the team before the exposure?",
        "context": "In a simulated inpatient unit, the imaging professional is preparing a portable radiograph at the bedside. The occupied bed next to it can't be moved, and a visitor is standing near the door. The imaging professional asks what you noticed.",
        "options": {
          "option:rtg-2026:m04:aula-03:i5:a": {
            "label": "There's no barrier at the next bed, and a visitor is nearby",
            "explanation": "Exactly. Report both. The team decides how to use a barrier or distance for the other patients and how far away the visitor needs to be."
          },
          "option:rtg-2026:m04:aula-03:i5:b": {
            "label": "Nothing. The beam points only at the patient being imaged.",
            "explanation": "The primary beam is directed at that patient. Scatter travels in all directions."
          },
          "option:rtg-2026:m04:aula-03:i5:c": {
            "label": "The visitor could hold the detector in place",
            "explanation": "That would put the visitor next to the beam. In this exercise, nobody should hold the image receptor by hand during exposure."
          },
          "option:rtg-2026:m04:aula-03:i5:d": {
            "label": "The patient in the next bed can just turn away",
            "explanation": "Turning away doesn't provide shielding. Think about what protects people who can't leave the room."
          }
        }
      },
      "step:rtg-2026:m04:aula-03:fecho": {
        "kind": "presentation",
        "title": "Predict the Effect Before Exposing",
        "body": "You can use a model to predict how thickness, field size, and a grid affect attenuation and scatter. Scatter can reach both the detector and people nearby.",
        "dialogue": {
          "lines": [
            {
              "text": "Keep the field tight to the area you need. That helps the image and the people in the room."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m04:aula-04": {
      "step:rtg-2026:m04:aula-04:abertura": {
        "kind": "presentation",
        "title": "Biological Effects",
        "body": "Distinguish tissue reactions from stochastic effects and explain what risk means for a population.",
        "dialogue": {
          "setting": "Simulated waiting room",
          "lines": [
            {
              "text": "Is this x-ray going to make me sick?",
              "name": "Ms. Marta"
            },
            {
              "text": "I… I'm not sure what I'm allowed to say."
            },
            {
              "text": "You can't predict what will happen to her. You can explain risk and call the imaging professional. How is a possible effect different from a sure thing?"
            }
          ]
        }
      },
      "step:rtg-2026:m04:aula-04:conceito": {
        "kind": "presentation",
        "title": "Dose Thresholds and Probability",
        "body": "Ionizing radiation can cause two types of effects. Tissue reactions, also called deterministic effects, occur above a dose threshold. Their severity increases with dose. Examples include skin burns and injury to the lens of the eye. Stochastic effects, including cancer and hereditary effects, are described in terms of probability. For radiation protection, the model assumes no dose threshold. A higher dose raises the probability. Severity does not depend on dose. Even small doses are assumed to carry a small increase in risk. This describes populations, not what will happen to one individual. As a student, explain the general concept and refer questions about individual cases to the team.",
        "keyPoints": [
          "A tissue reaction has a threshold. Its severity increases with dose.",
          "For stochastic effects, the model assumes probability rises with dose, with no threshold.",
          "Risk describes probability across a population, not an individual prognosis."
        ]
      },
      "interaction:rtg-2026:m04:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: At the start of the study path, you separated technical tasks from clinical decisions. Which action is a clinical decision outside your role in the simulation?",
        "help": "Look for the action that makes a decision about someone's care.",
        "feedback": {
          "correct": "Exactly. Deciding whether an exam is appropriate is a clinical decision. Call the team if someone asks you this.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "At the start of the study path, you separated technical tasks from clinical decisions. Which action is a clinical decision outside your role in the simulation?",
        "options": {
          "option:rtg-2026:m04:aula-04:i1:a": {
            "label": "Decide if the patient needs the exam",
            "explanation": "Exactly. Deciding whether an exam is appropriate is a clinical decision. Call the team if someone asks you this."
          },
          "option:rtg-2026:m04:aula-04:i1:b": {
            "label": "Tell the team what you observed",
            "explanation": "Describing what you saw is part of your role as a student."
          },
          "option:rtg-2026:m04:aula-04:i1:c": {
            "label": "Speak up before an unsafe exposure",
            "explanation": "Speaking up protects people and is part of your role. Which decision belongs to the clinical team?"
          },
          "option:rtg-2026:m04:aula-04:i1:d": {
            "label": "Explain a concept in general terms",
            "explanation": "You can explain a general concept. Send questions about an individual case to the team."
          }
        }
      },
      "interaction:rtg-2026:m04:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each term to its description or example.",
        "help": "One type is about how severe an effect can get. The other is about how likely it is.",
        "feedback": {
          "correct": "You separated threshold and severity from probability in a model without a threshold.",
          "incorrect": "Ask whether there is a dose below which the effect doesn't occur."
        },
        "prompt": "Match each term to its description or example.",
        "pairs": {
          "pair:rtg-2026:m04:aula-04:i2:1": {
            "left": "Tissue reaction",
            "right": "Has a threshold, with severity rising as dose increases"
          },
          "pair:rtg-2026:m04:aula-04:i2:2": {
            "left": "Stochastic effect",
            "right": "Probability rises with dose, with no threshold in the model"
          },
          "pair:rtg-2026:m04:aula-04:i2:3": {
            "left": "Skin burn",
            "right": "Example of a tissue reaction"
          },
          "pair:rtg-2026:m04:aula-04:i2:4": {
            "left": "Cancer",
            "right": "Example of a stochastic effect"
          }
        }
      },
      "interaction:rtg-2026:m04:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A study guide says, “The effect doesn't occur below a certain dose. Above that dose, severity rises as dose increases.” Which type of effect is it describing?",
        "help": "Look for wording that tells you the effect has a threshold and can become more severe.",
        "feedback": {
          "correct": "Exactly. A dose threshold and increasing severity are hallmarks of a tissue reaction.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A study guide says, “The effect doesn't occur below a certain dose. Above that dose, severity rises as dose increases.” Which type of effect is it describing?",
        "options": {
          "option:rtg-2026:m04:aula-04:i3:a": {
            "label": "Stochastic effect, because it's about probability",
            "explanation": "The guide describes a threshold and increasing severity. Look for those two clues."
          },
          "option:rtg-2026:m04:aula-04:i3:b": {
            "label": "Hereditary effect, because it passes to offspring",
            "explanation": "Hereditary effects are treated as stochastic. The radiation protection model assumes no threshold."
          },
          "option:rtg-2026:m04:aula-04:i3:c": {
            "label": "Tissue reaction, because of its threshold and severity",
            "explanation": "Exactly. A dose threshold and increasing severity are hallmarks of a tissue reaction."
          },
          "option:rtg-2026:m04:aula-04:i3:d": {
            "label": "Compton scattering, because it involves scatter",
            "explanation": "Compton scattering is a physical interaction between a photon and matter."
          }
        }
      },
      "interaction:rtg-2026:m04:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which response stays within your role as a student?",
        "help": "Are you explaining a general idea or predicting what will happen to Ms. Marta?",
        "feedback": {
          "correct": "Exactly. You heard her concern and brought it to the person responsible for the exam.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which response stays within your role as a student?",
        "context": "Ms. Marta is waiting for a chest radiograph in a simulation. A neighbor told her x-rays cause cancer. She asks whether today's exam will make her sick. The imaging professional is in the next room.",
        "options": {
          "option:rtg-2026:m04:aula-04:i4:a": {
            "label": "Guarantee that today's exam carries zero risk",
            "explanation": "You can't guarantee zero risk. That answer also cuts off her chance to speak with the team."
          },
          "option:rtg-2026:m04:aula-04:i4:b": {
            "label": "Listen and call the imaging professional",
            "explanation": "Exactly. You heard her concern and brought it to the person responsible for the exam."
          },
          "option:rtg-2026:m04:aula-04:i4:c": {
            "label": "Estimate her risk from the number of exams she's had",
            "explanation": "Estimating individual risk is outside the student's role. Recall what the lesson said about populations."
          },
          "option:rtg-2026:m04:aula-04:i4:d": {
            "label": "Tell her the neighbor is right and suggest canceling",
            "explanation": "That could scare her and interfere with a decision that belongs to the clinical team."
          }
        }
      },
      "interaction:rtg-2026:m04:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which concept from the lesson fits the effect described in the case study?",
        "help": "Does the case focus on probability or on dose building up in one place?",
        "feedback": {
          "correct": "Exactly. Skin injury from a high dose is a tissue reaction. It's rare, but it can occur in complex medical procedures.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which concept from the lesson fits the effect described in the case study?",
        "context": "A case study describes a long interventional procedure with fluoroscopy over the same patch of skin. The fictional patient had redness there days later. A classmate says that's just “bad luck.”",
        "options": {
          "option:rtg-2026:m04:aula-04:i5:a": {
            "label": "Stochastic effect, because it comes down to chance",
            "explanation": "The case study links the effect to a high dose in one patch of skin. Think about the role of a dose threshold."
          },
          "option:rtg-2026:m04:aula-04:i5:b": {
            "label": "Hereditary effect, because it appeared days later",
            "explanation": "Hereditary means it can affect offspring. It says nothing about how long the effect takes to appear."
          },
          "option:rtg-2026:m04:aula-04:i5:c": {
            "label": "No radiation effect, because there was no pain",
            "explanation": "Pain isn't the criterion. Recall the example of a tissue reaction from the lesson."
          },
          "option:rtg-2026:m04:aula-04:i5:d": {
            "label": "Tissue reaction, because of the high dose in that area",
            "explanation": "Exactly. Skin injury from a high dose is a tissue reaction. It's rare, but it can occur in complex medical procedures."
          }
        }
      },
      "step:rtg-2026:m04:aula-04:fecho": {
        "kind": "presentation",
        "title": "How to Explain Effects and Risk",
        "body": "You can distinguish tissue reactions from stochastic effects and explain risk as a probability in populations. If someone asks about an individual case, listen to the concern and call the team.",
        "dialogue": {
          "lines": [
            {
              "text": "Explaining the concept is your role. Predicting any individual's future isn't anyone's role here."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m04:aula-05": {
      "step:rtg-2026:m04:aula-05:abertura": {
        "kind": "presentation",
        "title": "Justification, Optimization, and Monitoring",
        "body": "Explain who is responsible for radiation protection and which principles apply to different types of exposure.",
        "dialogue": {
          "setting": "Meeting room at the simulated facility",
          "lines": [
            {
              "text": "Here's your dosimeter. It's assigned to you at this site. Put it back on the rack when you leave."
            },
            {
              "text": "So there's a dose limit for me. What's the limit for the patient?"
            },
            {
              "text": "Before you answer, ask yourself why you and the patient are in the room."
            }
          ]
        }
      },
      "step:rtg-2026:m04:aula-05:conceito": {
        "kind": "presentation",
        "title": "Three Principles of Radiation Protection",
        "body": "Radiation protection rests on three principles. Justification means an exposure should do more good than harm. Optimization means keeping doses as low as reasonably achievable while obtaining the information needed for the exam. Dose limits apply to occupational and public exposures, not to patients' medical exposures. Accident prevention supports all three principles. Facility management provides resources and appoints a radiation safety officer. Staff follow procedures, wear their dosimeters, and report anything that increases risk. Depending on the facility, dosimeters are exchanged every one to three months.",
        "keyPoints": [
          "Dose limits do not apply to patients; justification and optimization do.",
          "Effective dose limits in ICRP 103 and IAEA GSR Part 3 are 20 mSv per year averaged over five years for workers, with a 50 mSv maximum in any one year. The public limit is 1 mSv per year.",
          "Facility management is accountable for radiation protection. Every staff member reports hazards."
        ]
      },
      "interaction:rtg-2026:m04:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous lesson, how did the radiation protection model treat small doses?",
        "help": "Think about the precaution used in the model for low doses.",
        "feedback": {
          "correct": "Exactly. This precaution is one reason to justify and optimize every exposure.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous lesson, how did the radiation protection model treat small doses?",
        "options": {
          "option:rtg-2026:m04:aula-05:i1:a": {
            "label": "As harmless below a fixed threshold",
            "explanation": "Thresholds apply to tissue reactions. For stochastic effects, the radiation protection model assumes no threshold."
          },
          "option:rtg-2026:m04:aula-05:i1:b": {
            "label": "As a small increase in risk",
            "explanation": "Exactly. This precaution is one reason to justify and optimize every exposure."
          },
          "option:rtg-2026:m04:aula-05:i1:c": {
            "label": "As certain to cause a tissue reaction",
            "explanation": "A tissue reaction requires a dose above a threshold. A small dose doesn't guarantee an effect."
          },
          "option:rtg-2026:m04:aula-05:i1:d": {
            "label": "As a benefit to the tissue that's exposed",
            "explanation": "Think again about what the radiation protection model assumes about low doses."
          }
        }
      },
      "interaction:rtg-2026:m04:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each radiation protection principle or measure to the question it answers.",
        "help": "Only one principle sets a numerical cap on dose.",
        "feedback": {
          "correct": "You matched each idea to its purpose: weigh the benefit, minimize the dose, observe the limits, and plan for what could go wrong.",
          "incorrect": "Which question is about benefit? Which is about minimizing dose? Which is about a maximum dose for workers or the public?"
        },
        "prompt": "Match each radiation protection principle or measure to the question it answers.",
        "pairs": {
          "pair:rtg-2026:m04:aula-05:i2:1": {
            "left": "Justification",
            "right": "Does this exposure do more good than harm?"
          },
          "pair:rtg-2026:m04:aula-05:i2:2": {
            "left": "Optimization",
            "right": "Is the dose as low as reasonably achievable for the task?"
          },
          "pair:rtg-2026:m04:aula-05:i2:3": {
            "left": "Dose limitation",
            "right": "Is the worker's or public dose within the limit?"
          },
          "pair:rtg-2026:m04:aula-05:i2:4": {
            "left": "Accident prevention",
            "right": "What could go wrong, and how can we prevent it?"
          }
        }
      },
      "interaction:rtg-2026:m04:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the steps for using your personal dosimeter in order for a simulated shift.",
        "help": "Think about where the dosimeter stays when you aren't wearing it.",
        "feedback": {
          "correct": "You followed the routine from pickup and placement to wearing it during the shift and returning it to the rack.",
          "incorrect": "Pick up the dosimeter before the shift. When you're done, return it to the rack with the control dosimeter."
        },
        "prompt": "Put the steps for using your personal dosimeter in order for a simulated shift.",
        "items": {
          "item:rtg-2026:m04:aula-05:i3:4": "Return it to the rack beside the control dosimeter",
          "item:rtg-2026:m04:aula-05:i3:1": "Pick up your dosimeter from the rack in the unrestricted area",
          "item:rtg-2026:m04:aula-05:i3:2": "Wear it where the dosimetry service directs",
          "item:rtg-2026:m04:aula-05:i3:3": "Keep it on during the shift and in controlled areas"
        }
      },
      "interaction:rtg-2026:m04:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Who is responsible for each issue under good radiation protection practice?",
        "help": "Who has the authority to provide resources? Who is close enough to notice the fault?",
        "feedback": {
          "correct": "Exactly. Management provides resources and appoints the radiation safety officer. Anyone who notices an increased risk should report it right away.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Who is responsible for each issue under good radiation protection practice?",
        "context": "At the simulated facility, some rooms lack protective apparel, no radiation safety officer has been appointed, and an imaging professional spots a fault that could increase dose. Prof. Lia asks who handles each issue.",
        "options": {
          "option:rtg-2026:m04:aula-05:i4:a": {
            "label": "Resources and radiation safety officer appointment: management. Fault report: the imaging professional.",
            "explanation": "Exactly. Management provides resources and appoints the radiation safety officer. Anyone who notices an increased risk should report it right away."
          },
          "option:rtg-2026:m04:aula-05:i4:b": {
            "label": "Resources and radiation safety officer appointment: the imaging professional. Fault report: the patient.",
            "explanation": "Management is responsible for resources and for appointing the radiation safety officer. The staff member who spots the fault reports it."
          },
          "option:rtg-2026:m04:aula-05:i4:c": {
            "label": "The patient provides resources. A student appoints the radiation safety officer and handles the fault.",
            "explanation": "Facility management is accountable for resources and for appointing the radiation safety officer. Who noticed the fault?"
          },
          "option:rtg-2026:m04:aula-05:i4:d": {
            "label": "The radiation safety officer handles everything. Everyone else waits for instructions.",
            "explanation": "Management appoints the officer. Each staff member is responsible for reporting issues they notice."
          }
        }
      },
      "interaction:rtg-2026:m04:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What type of exposure applies to each of the four people?",
        "help": "Why is each person near the radiation?",
        "feedback": {
          "correct": "Exactly. The patient and the person volunteering to help him fall under medical exposure. Caio is working, and the person waiting is a member of the public.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What type of exposure applies to each of the four people?",
        "context": "During Mr. Jorge's simulated radiograph, his adult daughter wears protective apparel and helps him hold his position. Caio operates the equipment from the booth. Another person is in the waiting room.",
        "options": {
          "option:rtg-2026:m04:aula-05:i5:a": {
            "label": "Mr. Jorge: medical. His daughter and Caio: occupational. Person in the waiting room: public.",
            "explanation": "His daughter is volunteering to help the patient. Think about which category applies to her."
          },
          "option:rtg-2026:m04:aula-05:i5:b": {
            "label": "All four: medical, because it's a healthcare procedure.",
            "explanation": "The category depends on why each person is exposed."
          },
          "option:rtg-2026:m04:aula-05:i5:c": {
            "label": "Mr. Jorge and his daughter: medical. Caio: occupational. Person in the waiting room: public.",
            "explanation": "Exactly. The patient and the person volunteering to help him fall under medical exposure. Caio is working, and the person waiting is a member of the public."
          },
          "option:rtg-2026:m04:aula-05:i5:d": {
            "label": "Mr. Jorge: medical. His daughter and the person in the waiting room: public. Caio: occupational.",
            "explanation": "Close. The daughter volunteered to assist the patient, which places her exposure in the medical category."
          }
        }
      },
      "step:rtg-2026:m04:aula-05:fecho": {
        "kind": "presentation",
        "title": "Who Is Responsible?",
        "body": "You can explain the three principles, identify who is subject to dose limits, and say who is responsible for resources, appointing a radiation safety officer, and reporting. You can also classify exposures as medical, occupational, or public.",
        "dialogue": {
          "lines": [
            {
              "text": "Put the badge back on the rack. If something seems off, bring it up with the team."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m04:aula-06": {
      "step:rtg-2026:m04:aula-06:abertura": {
        "kind": "presentation",
        "title": "A Radiation Safety Decision",
        "body": "Spot an unsafe action before exposure and give the team a clear account of what you saw.",
        "dialogue": {
          "setting": "Simulated imaging room on the night shift",
          "lines": [
            {
              "text": "A restless child, a worried mom, and a long line. That's when someone suggests a shortcut."
            },
            {
              "text": "What if the shortcut seems harmless?"
            },
            {
              "text": "Tell us what you see before anyone makes the exposure. What do you look for first?"
            }
          ]
        }
      },
      "step:rtg-2026:m04:aula-06:conceito": {
        "kind": "presentation",
        "title": "Pause, Describe, and Call the Team",
        "body": "Spot unsafe actions before exposure. Use time, distance, and shielding. Doubling the distance from a point source reduces dose to one-fourth. A companion stays in the room only when essential. They must be a willing adult, informed of the risk, wearing protective apparel, and not pregnant. Avoid asking minors if someone else is available. Follow facility policy. Mechanical immobilizers are available. Outside intraoral dental radiography, nobody holds the image receptor by hand. Before exposing, confirm who stays, check their protection, and take a last look from the booth. When unsure, pause, describe what you see, and call the team.",
        "keyPoints": [
          "Use time, distance, and shielding.",
          "A companion stays only when essential. They must be a willing, informed adult with protection who isn't pregnant.",
          "When in doubt, pause, say what you see, and call the team."
        ]
      },
      "interaction:rtg-2026:m04:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous lesson, who was responsible for reporting something that could increase risk?",
        "help": "Who is close enough to spot the problem first?",
        "feedback": {
          "correct": "Exactly. Whoever notices a problem reports it right away. You'll practice that today.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous lesson, who was responsible for reporting something that could increase risk?",
        "options": {
          "option:rtg-2026:m04:aula-06:i1:a": {
            "label": "Facility management alone",
            "explanation": "Management has overall responsibility. Staff also report issues they notice."
          },
          "option:rtg-2026:m04:aula-06:i1:b": {
            "label": "Only the patient who spots the problem",
            "explanation": "A patient can speak up, and the team remains responsible for reporting the problem."
          },
          "option:rtg-2026:m04:aula-06:i1:c": {
            "label": "Any team member who notices it",
            "explanation": "Exactly. Whoever notices a problem reports it right away. You'll practice that today."
          },
          "option:rtg-2026:m04:aula-06:i1:d": {
            "label": "Only an outside inspector who's visiting",
            "explanation": "An inspection doesn't replace immediate reporting within the facility."
          }
        }
      },
      "interaction:rtg-2026:m04:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the pre-exposure checks in the order taught in this lesson.",
        "help": "Start by checking who's in the room. End with one last look before the exposure.",
        "feedback": {
          "correct": "You checked who stays, checked their protection, stepped into the booth, and took a final look. Facility policy requires protection. The sequence here is a study guide.",
          "incorrect": "Confirm who needs to stay before checking their protection. Then go to the booth for the final look."
        },
        "prompt": "Put the pre-exposure checks in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:m04:aula-06:i2:3": "Go to the control booth",
          "item:rtg-2026:m04:aula-06:i2:1": "Confirm who needs to stay in the room",
          "item:rtg-2026:m04:aula-06:i2:2": "Check the protective apparel of anyone staying",
          "item:rtg-2026:m04:aula-06:i2:4": "Look at the patient and room through the viewing window"
        }
      },
      "interaction:rtg-2026:m04:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each situation to the protective measure that addresses it.",
        "help": "Three measures protect people nearby. One helps avoid having someone hold the patient.",
        "feedback": {
          "correct": "You matched each situation to distance, time, shielding, or mechanical immobilization.",
          "incorrect": "Does the measure move you away, shorten exposure, put material in the beam's path, or help the patient stay still?"
        },
        "prompt": "Match each situation to the protective measure that addresses it.",
        "pairs": {
          "pair:rtg-2026:m04:aula-06:i3:1": {
            "left": "Standing farther from the source",
            "right": "Distance: dose falls with the inverse square of the distance"
          },
          "pair:rtg-2026:m04:aula-06:i3:2": {
            "left": "Spending less time near the source",
            "right": "Time: less exposure accumulates"
          },
          "pair:rtg-2026:m04:aula-06:i3:3": {
            "left": "Using a barrier or lead apparel",
            "right": "Shielding: material between you and the source"
          },
          "pair:rtg-2026:m04:aula-06:i3:4": {
            "left": "A patient who can't hold their position",
            "right": "The facility's mechanical immobilization devices"
          }
        }
      },
      "interaction:rtg-2026:m04:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: As a student, what do you do now?",
        "help": "Who in this scenario should be kept out of the room during exposure?",
        "feedback": {
          "correct": "Exactly. You stop the shortcut and explain that the child can't stay still and the pregnant mother offered to hold them. The team decides what to do.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "As a student, what do you do now?",
        "context": "During a simulated shift, a 4-year-old can't stay still for a radiograph. The child's mother is visibly pregnant and offers to hold them. A classmate says, “Let her do it. It'll be quick.” The imaging professional is getting the detector from the next room.",
        "options": {
          "option:rtg-2026:m04:aula-06:i4:a": {
            "label": "Let the mother hold the child because it will be quick",
            "explanation": "A short exposure doesn't change the rule. Someone helping to hold the child must not be pregnant, and the team still has to decide."
          },
          "option:rtg-2026:m04:aula-06:i4:b": {
            "label": "Hold the child yourself without telling anyone",
            "explanation": "You'd expose yourself before the team could review the situation. What do you do when you're unsure?"
          },
          "option:rtg-2026:m04:aula-06:i4:c": {
            "label": "Ask the mother to hold only the detector",
            "explanation": "The facility prohibits holding the image receptor by hand during this exposure. The mother would still be exposed."
          },
          "option:rtg-2026:m04:aula-06:i4:d": {
            "label": "Pause, tell the imaging professional, and describe what you saw",
            "explanation": "Exactly. You stop the shortcut and explain that the child can't stay still and the pregnant mother offered to hold them. The team decides what to do."
          }
        }
      },
      "interaction:rtg-2026:m04:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What should you do before anyone makes an exposure?",
        "help": "Compare what you see with the precautions for people near the beam.",
        "feedback": {
          "correct": "Exactly. Explain that someone without protection has a hand near the beam. The imaging professional and team will decide what to do next.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What should you do before anyone makes an exposure?",
        "context": "In a simulated operating room, you're helping the imaging professional prepare a portable x-ray unit. A surgical team member without protective apparel rests a hand near the patient in the field and says they're staying there. The imaging professional hasn't noticed.",
        "options": {
          "option:rtg-2026:m04:aula-06:i5:a": {
            "label": "Wait and mention it afterward to avoid a delay",
            "explanation": "Speaking up after the exposure comes too late to protect the person in the beam."
          },
          "option:rtg-2026:m04:aula-06:i5:b": {
            "label": "Tell the imaging professional immediately what you saw",
            "explanation": "Exactly. Explain that someone without protection has a hand near the beam. The imaging professional and team will decide what to do next."
          },
          "option:rtg-2026:m04:aula-06:i5:c": {
            "label": "Ask the team member to sign a risk waiver",
            "explanation": "A waiver provides no protection. Arranging one is outside your role."
          },
          "option:rtg-2026:m04:aula-06:i5:d": {
            "label": "Make the exposure yourself to save time",
            "explanation": "As a student, you don't make the exposure on your own, especially when someone near the field lacks protection."
          }
        }
      },
      "step:rtg-2026:m04:aula-06:fecho": {
        "kind": "presentation",
        "title": "Knowing When to Pause",
        "body": "You can spot an unsafe action before exposure, use time, distance, and shielding to understand the risk, and tell the team exactly what you saw so they can decide what to do.",
        "dialogue": {
          "lines": [
            {
              "text": "Speaking up before exposure helps protect the patient, the team, and you."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m04:aula-01:c1": {
      "prompt": "Duda says almost all the electrons' energy becomes x-rays at the target. What does the lesson's diagram show?",
      "options": {
        "option:rtg-2026:m04:aula-01:c1:a": "Half becomes x-rays and half becomes visible light",
        "option:rtg-2026:m04:aula-01:c1:b": "High voltage turns all the energy into x-rays",
        "option:rtg-2026:m04:aula-01:c1:c": "More than 99% becomes heat and less than 1% becomes x-rays",
        "option:rtg-2026:m04:aula-01:c1:d": "The filament stores the energy"
      },
      "feedback": {
        "correct": "Exactly. X-ray production is inefficient, and the target has to withstand a lot of heat.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m04:aula-01:c2": {
      "prompt": "In a diagram, the beam has left the tube and passed through the body. What happens next?",
      "options": {
        "option:rtg-2026:m04:aula-01:c2:a": "The filament heats up and releases electrons",
        "option:rtg-2026:m04:aula-01:c2:b": "The detector records the radiation that reaches it",
        "option:rtg-2026:m04:aula-01:c2:c": "High voltage accelerates electrons toward the target",
        "option:rtg-2026:m04:aula-01:c2:d": "The electrons slow down at the tungsten target"
      },
      "feedback": {
        "correct": "Exactly. The detector records what remains of the beam after it passes through the body.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m04:aula-02:c1": {
      "prompt": "A photon interacts with tissue, loses some energy, and travels in a different direction. Which interaction is this?",
      "options": {
        "option:rtg-2026:m04:aula-02:c1:a": "Photoelectric effect, with complete absorption",
        "option:rtg-2026:m04:aula-02:c1:b": "Compton scattering, with a scattered photon",
        "option:rtg-2026:m04:aula-02:c1:c": "Bremsstrahlung at the tube target",
        "option:rtg-2026:m04:aula-02:c1:d": "Light emission from the detector's scintillator"
      },
      "feedback": {
        "correct": "Exactly. In Compton scattering, the photon loses energy and changes direction.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m04:aula-02:c2": {
      "prompt": "In a soft-tissue model, the photon energy increases substantially. What happens to the probability of photoelectric absorption?",
      "options": {
        "option:rtg-2026:m04:aula-02:c2:a": "It rises because higher-energy photons are absorbed more readily",
        "option:rtg-2026:m04:aula-02:c2:b": "It stays the same because only atomic number matters",
        "option:rtg-2026:m04:aula-02:c2:c": "It falls as photon energy rises",
        "option:rtg-2026:m04:aula-02:c2:d": "It drops to zero above 30 keV"
      },
      "feedback": {
        "correct": "Exactly. As energy rises, photoelectric absorption becomes less likely and Compton scattering starts to dominate.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m04:aula-03:c1": {
      "prompt": "In the model, the field is narrowed to cover only the area of interest. What do you expect to see in the image?",
      "options": {
        "option:rtg-2026:m04:aula-03:c1:a": "More scatter because the beam is concentrated",
        "option:rtg-2026:m04:aula-03:c1:b": "No change because the field doesn't affect scatter",
        "option:rtg-2026:m04:aula-03:c1:c": "Less scatter and better contrast",
        "option:rtg-2026:m04:aula-03:c1:d": "Less attenuation because the object gets thinner"
      },
      "feedback": {
        "correct": "Exactly. Irradiating a smaller volume produces less scatter that can reach the detector.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m04:aula-03:c2": {
      "prompt": "In the model, a grid is placed between the phantom and detector. What trade-off does that introduce?",
      "options": {
        "option:rtg-2026:m04:aula-03:c2:a": "The grid absorbs part of the primary beam, increasing dose",
        "option:rtg-2026:m04:aula-03:c2:b": "More scatter reaches the detector",
        "option:rtg-2026:m04:aula-03:c2:c": "Bone attenuates less relative to muscle",
        "option:rtg-2026:m04:aula-03:c2:d": "The grid completely blocks the primary beam from the detector"
      },
      "feedback": {
        "correct": "Exactly. The grid removes some scatter and also attenuates the primary beam, which increases patient dose.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m04:aula-04:c1": {
      "prompt": "You're reviewing a classmate's notes. Which statement about stochastic effects is accurate?",
      "options": {
        "option:rtg-2026:m04:aula-04:c1:a": "They only occur above a dose threshold",
        "option:rtg-2026:m04:aula-04:c1:b": "Their severity increases as dose goes up",
        "option:rtg-2026:m04:aula-04:c1:c": "They always appear within hours of exposure",
        "option:rtg-2026:m04:aula-04:c1:d": "Probability rises with dose without a threshold"
      },
      "feedback": {
        "correct": "Exactly. In the model, probability increases as dose rises. Severity does not depend on dose.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m04:aula-04:c2": {
      "prompt": "A handout says, “For radiation protection, even low doses are assumed to carry a small increase in risk.” What does that mean?",
      "options": {
        "option:rtg-2026:m04:aula-04:c2:a": "Every exam causes a case of cancer",
        "option:rtg-2026:m04:aula-04:c2:b": "Below a certain dose, the risk is zero",
        "option:rtg-2026:m04:aula-04:c2:c": "It's a precaution that helps guide protection",
        "option:rtg-2026:m04:aula-04:c2:d": "A low dose causes a more severe effect than a high dose"
      },
      "feedback": {
        "correct": "Exactly. It's a precaution for radiation protection. It doesn't predict an individual outcome.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m04:aula-05:c1": {
      "prompt": "Duda asks what annual dose limit applies to the patient. What do radiation protection principles say?",
      "options": {
        "option:rtg-2026:m04:aula-05:c1:a": "The same 20 mSv limit that applies to a worker",
        "option:rtg-2026:m04:aula-05:c1:b": "The same 1 mSv limit that applies to the public",
        "option:rtg-2026:m04:aula-05:c1:c": "A limit the imaging professional sets for each exam",
        "option:rtg-2026:m04:aula-05:c1:d": "No dose limit: justification and optimization apply"
      },
      "feedback": {
        "correct": "Exactly. Dose limits do not apply to patients' medical exposures. Exams must be justified and optimized.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m04:aula-05:c2": {
      "prompt": "An imaging professional at the simulated facility learns she is pregnant. Which step lets the facility review her working conditions?",
      "options": {
        "option:rtg-2026:m04:aula-05:c2:a": "Notify facility management",
        "option:rtg-2026:m04:aula-05:c2:b": "Stop wearing her dosimeter until delivery",
        "option:rtg-2026:m04:aula-05:c2:c": "Keep working as usual without telling anyone",
        "option:rtg-2026:m04:aula-05:c2:d": "Ask a colleague to wear her dosimeter"
      },
      "feedback": {
        "correct": "Exactly. Notifying management is not grounds for removal from work. It lets the facility review and adapt working conditions to protect the embryo or fetus.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m04:aula-06:c1": {
      "prompt": "In the simulated room, which situation should make you pause and call the team before exposure?",
      "options": {
        "option:rtg-2026:m04:aula-06:c1:a": "A 16-year-old holds their younger sibling still",
        "option:rtg-2026:m04:aula-06:c1:b": "The imaging professional watches the patient through the viewing window",
        "option:rtg-2026:m04:aula-06:c1:c": "The patient is alone in the room with the door closed",
        "option:rtg-2026:m04:aula-06:c1:d": "A mechanical immobilizer helps the child stay still"
      },
      "feedback": {
        "correct": "Exactly. A companion is an informed adult with appropriate protection. Avoid asking a minor when an adult is available. Pause, report what you saw, and let the team decide.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m04:aula-06:c2": {
      "prompt": "An adult father needs to stay in the room to comfort his child during a simulated radiograph. What must he do during exposure?",
      "options": {
        "option:rtg-2026:m04:aula-06:c2:a": "Wear a personal dosimeter from the facility",
        "option:rtg-2026:m04:aula-06:c2:b": "Wear appropriate protective apparel",
        "option:rtg-2026:m04:aula-06:c2:c": "Hold the image receptor by hand",
        "option:rtg-2026:m04:aula-06:c2:d": "Sign the exam record for the imaging professional"
      },
      "feedback": {
        "correct": "Exactly. Anyone who needs to stay with the patient wears protective equipment appropriate for the procedure.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m04:aula-01": {
      "hook": "What gives the electrons energy on their way to the target?",
      "guided": {
        "prompt": "What accelerates electrons from the cathode to the anode?",
        "options": {
          "option:rtg-2026:m04:aula-01:rg:a": "The high voltage between the cathode and anode",
          "option:rtg-2026:m04:aula-01:rg:b": "Heat that builds up at the tungsten target",
          "option:rtg-2026:m04:aula-01:rg:c": "Light from the scintillator in the detector",
          "option:rtg-2026:m04:aula-01:rg:d": "The patient's body in the path of the beam"
        },
        "feedback": {
          "correct": "Exactly. The voltage difference accelerates electrons from the filament toward the target.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A direct flat-panel detector has no scintillator. How does that change the conversion sequence?",
        "options": {
          "option:rtg-2026:m04:aula-01:rt:a": "X-rays turn into light twice in a row",
          "option:rtg-2026:m04:aula-01:rt:b": "The pixel-by-pixel readout goes away",
          "option:rtg-2026:m04:aula-01:rt:c": "The detector starts producing x-rays",
          "option:rtg-2026:m04:aula-01:rt:d": "X-rays turn into charge without a light step"
        },
        "feedback": {
          "correct": "Exactly. A photoconductive layer converts x-rays directly into charge, which the detector then reads.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m04:aula-02": {
      "hook": "What do we call the interaction where an inner-shell electron absorbs the photon completely?",
      "guided": {
        "prompt": "In which interaction does an atom absorb the entire photon?",
        "options": {
          "option:rtg-2026:m04:aula-02:rg:a": "Compton scattering",
          "option:rtg-2026:m04:aula-02:rg:b": "Scattering at the grid",
          "option:rtg-2026:m04:aula-02:rg:c": "Electrons slowing down at the anode",
          "option:rtg-2026:m04:aula-02:rg:d": "Photoelectric effect"
        },
        "feedback": {
          "correct": "Exactly. An inner-shell electron absorbs the photon completely.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A classmate sees more scatter radiation in a model with higher tube voltage. Which interaction mainly produces that scatter?",
        "options": {
          "option:rtg-2026:m04:aula-02:rt:a": "Compton scattering, the main source of scatter",
          "option:rtg-2026:m04:aula-02:rt:b": "Photoelectric absorption, which absorbs the entire photon",
          "option:rtg-2026:m04:aula-02:rt:c": "Target heating, which uses up the beam's energy",
          "option:rtg-2026:m04:aula-02:rt:d": "Detector readout, which combines the signals"
        },
        "feedback": {
          "correct": "Exactly. Compton scattering changes the direction of photons. It's the main source of scatter radiation in a material.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m04:aula-03": {
      "hook": "As more tissue lies inside the beam, what type of radiation increases?",
      "guided": {
        "prompt": "What increases when the field covers more tissue than necessary?",
        "options": {
          "option:rtg-2026:m04:aula-03:rg:a": "The beam's maximum photon energy",
          "option:rtg-2026:m04:aula-03:rg:b": "Scatter radiation in the model",
          "option:rtg-2026:m04:aula-03:rg:c": "Flat-panel detector resolution",
          "option:rtg-2026:m04:aula-03:rg:d": "The temperature of the cathode filament"
        },
        "feedback": {
          "correct": "Exactly. Exposing a larger volume gives more photons a chance to scatter.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In a fluoroscopy model, a staff member stands beside the patient during exposure. What accounts for most of their dose?",
        "options": {
          "option:rtg-2026:m04:aula-03:rt:a": "The primary beam directly from the tube",
          "option:rtg-2026:m04:aula-03:rt:b": "The detector sending the beam back into the room",
          "option:rtg-2026:m04:aula-03:rt:c": "Scatter from the patient",
          "option:rtg-2026:m04:aula-03:rt:d": "Heat that builds up in the tube anode"
        },
        "feedback": {
          "correct": "Exactly. In fluoroscopy, scatter from the patient is the main source of staff dose.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m04:aula-04": {
      "hook": "What kind of reaction occurs only above a certain dose and gets more severe as the dose increases?",
      "guided": {
        "prompt": "Which type of effect has a dose threshold and increasing severity?",
        "options": {
          "option:rtg-2026:m04:aula-04:rg:a": "Stochastic effect",
          "option:rtg-2026:m04:aula-04:rg:b": "Photoelectric effect",
          "option:rtg-2026:m04:aula-04:rg:c": "Tissue reaction",
          "option:rtg-2026:m04:aula-04:rg:d": "Hereditary effect"
        },
        "feedback": {
          "correct": "Exactly. A tissue reaction is also called a deterministic effect.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "At a simulated reception desk, a family member asks how many exams his mother “can have in a year without getting sick.” What do you do?",
        "options": {
          "option:rtg-2026:m04:aula-04:rt:a": "Tell him how many exams per year are safe",
          "option:rtg-2026:m04:aula-04:rt:b": "Explain that it's outside your role and call the team",
          "option:rtg-2026:m04:aula-04:rt:c": "Tell him imaging exams never carry any risk",
          "option:rtg-2026:m04:aula-04:rt:d": "Recommend switching to a different imaging method"
        },
        "feedback": {
          "correct": "Exactly. It's a reasonable concern. Bring it to the people responsible for her care.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m04:aula-05": {
      "hook": "What is the principle that asks whether the exposure does more good than harm?",
      "guided": {
        "prompt": "Which principle weighs the benefit of an exposure against the harm?",
        "options": {
          "option:rtg-2026:m04:aula-05:rg:a": "Optimization",
          "option:rtg-2026:m04:aula-05:rg:b": "Dose limitation",
          "option:rtg-2026:m04:aula-05:rg:c": "Individual monitoring",
          "option:rtg-2026:m04:aula-05:rg:d": "Justification"
        },
        "feedback": {
          "correct": "Exactly. The expected benefit has to outweigh the harm before an exposure is justified.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "At the simulated facility, you notice a colleague's dosimeter spent the weekend in a lab coat pocket inside the imaging room. What do you do?",
        "options": {
          "option:rtg-2026:m04:aula-05:rt:a": "Put it back on the rack and say nothing to avoid a conflict",
          "option:rtg-2026:m04:aula-05:rt:b": "Wear your colleague's dosimeter instead of your own that week",
          "option:rtg-2026:m04:aula-05:rt:c": "Tell the person responsible and leave the record as it is",
          "option:rtg-2026:m04:aula-05:rt:d": "Enter a dose of zero in the log on your own"
        },
        "feedback": {
          "correct": "Exactly. Tell the person who oversees the dosimeters what you saw. The team can assess the record.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m04:aula-06": {
      "hook": "When you see an unsafe action, pause and explain what you saw. What comes next?",
      "guided": {
        "prompt": "Once you've paused and described what you saw, what's the next step?",
        "options": {
          "option:rtg-2026:m04:aula-06:rg:a": "Change the record on your own",
          "option:rtg-2026:m04:aula-06:rg:b": "Make the exposure to avoid a delay",
          "option:rtg-2026:m04:aula-06:rg:c": "Call the team",
          "option:rtg-2026:m04:aula-06:rg:d": "Open the room to the public"
        },
        "feedback": {
          "correct": "Exactly. Pause, say what you saw, and call the team so they can decide what to do.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In a simulated x-ray room, a family member offers to hold the image receptor behind the patient by hand. What do you do?",
        "options": {
          "option:rtg-2026:m04:aula-06:rt:a": "Pause and tell the imaging professional",
          "option:rtg-2026:m04:aula-06:rt:b": "Let them hold it if they wear regular gloves",
          "option:rtg-2026:m04:aula-06:rt:c": "Let them hold it if the exposure is very short",
          "option:rtg-2026:m04:aula-06:rt:d": "Hold it yourself to spare the family member"
        },
        "feedback": {
          "correct": "Exactly. Under the simulated facility's policy, nobody holds the image receptor by hand during exposure outside intraoral dental radiography. The team finds another way to support it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
