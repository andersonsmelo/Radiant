// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_S_MD_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:s-md",
  "unitId": "unit:rtg-2026:s-md",
  "contentVersion": "rtg-2026-s-md-v1",
  "locale": "en-US",
  "materialSha256": "b0558914348900431a71273eb31df821549abec652e630de4091affedb39965c",
  "presentation": {
    "title": "Mammography and Densitometry Deep Dive",
    "description": "Deepen breast anatomy, physics, positioning, criteria, technologies, and DXA in supervised simulation. Trains coverage and records without interpreting, and does not prove live operation.",
    "unitTitle": "Mammography and Densitometry Deep Dive",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Mammography and Densitometry Deep Dive."
    }
  },
  "activities": {
    "activity:rtg-2026:s-md:aula-01": {
      "step:rtg-2026:s-md:aula-01:abertura": {
        "kind": "presentation",
        "title": "Breast Anatomy and Patient Communication",
        "body": "Today you'll locate the boundaries of the breast and start the exam with respect, consent, and an agreed way to pause.",
        "dialogue": {
          "setting": "Mammography room at the clinical training site",
          "lines": [
            {
              "text": "I can point out the breast on an image. But when it came to touching someone, I froze, even with the manikin."
            },
            {
              "text": "Last time nobody told me anything. They just squeezed and that was it. I was scared to come back.",
              "name": "Ms. Celia"
            },
            {
              "text": "What would you say before you touch her? And what do you do if she asks you to stop?"
            }
          ]
        }
      },
      "step:rtg-2026:s-md:aula-01:conceito": {
        "kind": "presentation",
        "title": "There's a Person Here, Not Just a Breast",
        "body": "The breast lies over the pectoralis major and covers more area than it seems: from the sternal edge to the anterior axillary line, and from the second to sixth rib. Posterior fat on the image shows it was mobilized without losing gland tissue. So positioning requires touch, and touch requires consent. The order taught: confirm the name, ask about pregnancy and implants, explain compression, agree on a pain signal, and ask permission to touch. No false familiarity; one patient in the room at a time. If the person asks you to stop, you stop. Implants, possible pregnancy, or pain that doesn't ease: stop, tell the team, and follow protocol.",
        "keyPoints": [
          "Boundaries: sternum, anterior axillary line, second and sixth ribs.",
          "Explain, agree on a pain signal, and ask permission before touching.",
          "A request to stop is respected. Doubts go to the team."
        ]
      },
      "interaction:rtg-2026:s-md:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: You've seen how patient care begins in mammography. What needs to happen before you touch the patient?",
        "help": "Think about what the patient needs to know to be able to say yes.",
        "feedback": {
          "correct": "Yes. The patient understands what will happen and can agree before the first contact.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "You've seen how patient care begins in mammography. What needs to happen before you touch the patient?",
        "options": {
          "option:rtg-2026:s-md:aula-01:i1:a": {
            "label": "Start compression very slowly",
            "explanation": "Compressing slowly helps, but it's already touching. Review what comes before the first contact."
          },
          "option:rtg-2026:s-md:aula-01:i1:b": {
            "label": "Explain the exam and ask permission",
            "explanation": "Yes. The patient understands what will happen and can agree before the first contact."
          },
          "option:rtg-2026:s-md:aula-01:i1:c": {
            "label": "Adjust the unit's height to fit her",
            "explanation": "Adjusting the unit is part of technique, but it doesn't replace the conversation. Review the sequence for welcoming the patient."
          },
          "option:rtg-2026:s-md:aula-01:i1:d": {
            "label": "Check the image from the prior exam",
            "explanation": "A prior exam can help the team, but it doesn't clear the way to touch. The patient is the one who needs to agree."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each breast boundary to its landmark on the chest.",
        "help": "Medial points toward the center of the body. Lateral points toward the arm.",
        "feedback": {
          "correct": "The breast covers more area than its surface suggests. Knowing this explains why pulling and lifting are part of positioning.",
          "incorrect": "A boundary got switched. Review the concept: medial is the sternum side, and lateral is the axilla side."
        },
        "prompt": "Match each breast boundary to its landmark on the chest.",
        "pairs": {
          "pair:rtg-2026:s-md:aula-01:i2:1": {
            "left": "Medial boundary",
            "right": "Edge of the sternum"
          },
          "pair:rtg-2026:s-md:aula-01:i2:2": {
            "left": "Lateral boundary",
            "right": "Anterior axillary line"
          },
          "pair:rtg-2026:s-md:aula-01:i2:3": {
            "left": "Superior boundary",
            "right": "Second rib, near the clavicle"
          },
          "pair:rtg-2026:s-md:aula-01:i2:4": {
            "left": "Inferior boundary",
            "right": "Sixth rib"
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: In the order taught in this lesson, organize the start of the simulated exam.",
        "help": "If something prevents you from continuing, it's better to know before you explain compression.",
        "feedback": {
          "correct": "First, who the patient is and whether anything changes the exam. Then, what's going to happen. Touch comes last.",
          "incorrect": "Touch came too early, or identification came too late. Review the sequence in the concept."
        },
        "prompt": "In the order taught in this lesson, organize the start of the simulated exam.",
        "items": {
          "item:rtg-2026:s-md:aula-01:i3:2": "Ask about possible pregnancy and implants",
          "item:rtg-2026:s-md:aula-01:i3:1": "Confirm the patient's full name",
          "item:rtg-2026:s-md:aula-01:i3:4": "Agree on how the patient will signal pain",
          "item:rtg-2026:s-md:aula-01:i3:3": "Explain compression and how long it lasts",
          "item:rtg-2026:s-md:aula-01:i3:5": "Ask permission to touch"
        }
      },
      "interaction:rtg-2026:s-md:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do right now?",
        "help": "What could this information change in the exam, and who is responsible for that change?",
        "feedback": {
          "correct": "You pause, pass on the information, and leave the technique to the people responsible for it. Then you document what the patient reported.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do right now?",
        "context": "In the simulation, you're already adjusting the unit's height when Ms. Celia says, \"I forgot to mention, I have implants in both breasts.\" The order didn't include this information.",
        "options": {
          "option:rtg-2026:s-md:aula-01:i4:a": {
            "label": "Compress as usual and continue with the exam",
            "explanation": "That means deciding the technique on your own. Implants change the exam, and the path forward is in the facility's protocol."
          },
          "option:rtg-2026:s-md:aula-01:i4:b": {
            "label": "Displace the implant yourself before compressing",
            "explanation": "There's a maneuver for this, but it isn't your decision in the simulation. Stop and take the information to the team."
          },
          "option:rtg-2026:s-md:aula-01:i4:c": {
            "label": "Stop, tell the team, and follow protocol",
            "explanation": "You pause, pass on the information, and leave the technique to the people responsible for it. Then you document what the patient reported."
          },
          "option:rtg-2026:s-md:aula-01:i4:d": {
            "label": "Tell her she won't be able to have the exam",
            "explanation": "People with implants do have mammograms, with their own routine. Saying she can't is deciding for the team."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do in the simulation?",
        "help": "What did you agree on before starting? He just used that agreement.",
        "feedback": {
          "correct": "A request to stop always counts. After listening, the team decides how to proceed, and whatever was limited gets documented.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do in the simulation?",
        "context": "Mr. Renato has come in for a mammogram and is visibly embarrassed. In the middle of compression, he says, \"Please stop, I can't take it.\" The exposure hasn't started yet.",
        "options": {
          "option:rtg-2026:s-md:aula-01:i5:a": {
            "label": "Stop, listen to him, and call the team",
            "explanation": "A request to stop always counts. After listening, the team decides how to proceed, and whatever was limited gets documented."
          },
          "option:rtg-2026:s-md:aula-01:i5:b": {
            "label": "Keep the pressure on, since only the exposure is left",
            "explanation": "Continuing against his request breaks your agreement with him. Compression needs to be tolerable."
          },
          "option:rtg-2026:s-md:aula-01:i5:c": {
            "label": "Tell him men don't even need this exam",
            "explanation": "Male breasts are examined too. The comment embarrasses him and doesn't answer his request."
          },
          "option:rtg-2026:s-md:aula-01:i5:d": {
            "label": "Increase the force to finish faster",
            "explanation": "More force means more pain, the opposite of what he asked for. Review what you agreed about signaling pain."
          }
        }
      },
      "step:rtg-2026:s-md:aula-01:fecho": {
        "kind": "presentation",
        "title": "What You Can Do Now",
        "body": "You can locate the boundaries of the breast, start the exam in a clear order, and you know that a request to stop is respected. Implants, possible pregnancy, or pain that doesn't ease go to the team.",
        "dialogue": {
          "lines": [
            {
              "text": "A patient who feels heard relaxes. And a relaxed patient is easier to position, without you pressing harder."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-md:aula-02": {
      "step:rtg-2026:s-md:aula-02:abertura": {
        "kind": "presentation",
        "title": "Equipment, Physics, and Radiation Protection",
        "body": "Today you'll predict how thickness, compression, and energy change dose and sharpness, and say when the equipment can't be used.",
        "dialogue": {
          "setting": "Physics lab at the clinical training site",
          "lines": [
            {
              "text": "If I lower the energy to get more contrast, the dose goes down too, right? Less energy, less radiation."
            },
            {
              "text": "That math fools a lot of people. And check the paddle before you think about energy. Some days it's the first thing on your list."
            },
            {
              "text": "Let's follow the beam. What happens to what reaches the detector when the energy changes?"
            }
          ]
        }
      },
      "step:rtg-2026:s-md:aula-02:conceito": {
        "kind": "presentation",
        "title": "Relationships, Not Recipes",
        "body": "Anode heel effect: more photons on the cathode side, at the chest wall. The filter removes low-energy photons, and the paddle evens out thickness. Less thickness, less exposure and dose. Inadequate compression lengthens exposure and causes blur. Lowering kVp for contrast requires more mAs and more dose. Average glandular dose is a quality indicator tested on PMMA, not a figure for one patient. The 150 to 200 N range is the tested maximum force of motorized compression, not a clinical target. Cracked paddle or failed automatic exposure control: stop and report it. During exposure, everyone stays behind the lead glass. Daily image evaluation is done by trained facility staff.",
        "keyPoints": [
          "Less thickness means less exposure and less dose.",
          "Lowering kVp for contrast requires more mAs and more dose.",
          "Average glandular dose is a system indicator, not a patient calculation."
        ]
      },
      "interaction:rtg-2026:s-md:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: You've seen the role of compression in mammography. When it reduces breast thickness, what happens to the dose?",
        "help": "Think about how much tissue the beam has to pass through to reach the detector.",
        "feedback": {
          "correct": "Less thickness requires less exposure and, with it, less absorbed dose in the glandular tissue.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "You've seen the role of compression in mammography. When it reduces breast thickness, what happens to the dose?",
        "options": {
          "option:rtg-2026:s-md:aula-02:i1:a": {
            "label": "It rises, because the breast becomes denser",
            "explanation": "It's the other way around. Less tissue to pass through requires less exposure."
          },
          "option:rtg-2026:s-md:aula-02:i1:b": {
            "label": "It stays the same, because kVp determines it",
            "explanation": "Technique matters, but thickness also affects the exposure needed. Review the role of compression."
          },
          "option:rtg-2026:s-md:aula-02:i1:c": {
            "label": "It depends only on the paddle size",
            "explanation": "The paddle is the means, not the cause. What matters is how much tissue the beam passes through."
          },
          "option:rtg-2026:s-md:aula-02:i1:d": {
            "label": "It tends to drop, with less exposure",
            "explanation": "Less thickness requires less exposure and, with it, less absorbed dose in the glandular tissue."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In a teaching diagram, kVp is lowered to improve contrast, and the number of photons reaching the detector has to stay the same. What do you predict?",
        "help": "Does a lower-energy photon pass through the breast more easily or less easily?",
        "feedback": {
          "correct": "With less energy, the breast attenuates more. To keep the photons at the detector, you need more mAs, and the dose follows.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In a teaching diagram, kVp is lowered to improve contrast, and the number of photons reaching the detector has to stay the same. What do you predict?",
        "options": {
          "option:rtg-2026:s-md:aula-02:i2:a": {
            "label": "The mAs rises, and so does the dose",
            "explanation": "With less energy, the breast attenuates more. To keep the photons at the detector, you need more mAs, and the dose follows."
          },
          "option:rtg-2026:s-md:aula-02:i2:b": {
            "label": "The mAs drops, and so does the dose",
            "explanation": "This is the common mistake: it seems like less energy means less radiation. With more attenuation, exposure has to go up."
          },
          "option:rtg-2026:s-md:aula-02:i2:c": {
            "label": "The mAs stays the same, and only the dose drops",
            "explanation": "If nothing compensates, fewer photons reach the detector. The scenario calls for compensation."
          },
          "option:rtg-2026:s-md:aula-02:i2:d": {
            "label": "The mAs drops, but the dose ends up rising",
            "explanation": "The dose would rise only with more exposure, and here you lowered the mAs. Review the direction of the compensation."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each part of the imaging chain to its effect on the exam.",
        "help": "Start with the item whose effect you can explain most confidently.",
        "feedback": {
          "correct": "You connected each part to what it changes in the exam. That reasoning explains the protocol without memorizing values.",
          "incorrect": "One pair doesn't fit. Review the concept by following the beam path from the tube to the breast."
        },
        "prompt": "Match each part of the imaging chain to its effect on the exam.",
        "pairs": {
          "pair:rtg-2026:s-md:aula-02:i3:1": {
            "left": "Inadequate compression",
            "right": "Longer exposure and motion blur"
          },
          "pair:rtg-2026:s-md:aula-02:i3:2": {
            "left": "Metal filter",
            "right": "Removes low-energy photons that would only add dose"
          },
          "pair:rtg-2026:s-md:aula-02:i3:3": {
            "left": "Compression paddle",
            "right": "Evens out the thickness of the part being imaged"
          },
          "pair:rtg-2026:s-md:aula-02:i3:4": {
            "left": "Anode heel effect",
            "right": "More photons on the cathode side, at the chest wall"
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do during this check?",
        "help": "Is the issue the image, or the condition of the equipment?",
        "feedback": {
          "correct": "The mammography unit's safety checklist includes cracks in the compression paddle. You stop and report it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do during this check?",
        "context": "During the check before the first simulated appointment, you notice a hairline crack in the compression paddle. Patients are waiting, and a coworker says the crack doesn't even show on the image.",
        "options": {
          "option:rtg-2026:s-md:aula-02:i4:a": {
            "label": "Use the paddle carefully until the break",
            "explanation": "A damaged paddle can't be used, and being careful doesn't change that. The routine is to stop and report it."
          },
          "option:rtg-2026:s-md:aula-02:i4:b": {
            "label": "Don't use the paddle and tell the supervisor",
            "explanation": "The mammography unit's safety checklist includes cracks in the compression paddle. You stop and report it."
          },
          "option:rtg-2026:s-md:aula-02:i4:c": {
            "label": "Take a test image and decide based on it",
            "explanation": "An image doesn't prove the paddle is safe. You can't work around this defect with your own test."
          },
          "option:rtg-2026:s-md:aula-02:i4:d": {
            "label": "Reduce the force to spare the paddle",
            "explanation": "Compressing less compromises the exam and doesn't fix the defect. Review what makes equipment unusable."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: How do you respond in the simulation?",
        "help": "Where did the numbers in this spreadsheet come from?",
        "feedback": {
          "correct": "The value is a quality indicator, tested by thickness. Ms. Marta's question goes to the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How do you respond in the simulation?",
        "context": "Duda finds the physicist's spreadsheet, with average glandular dose values for several PMMA thicknesses, and suggests, \"Let's use the 4 cm row to tell Ms. Marta how much dose she got today.\"",
        "options": {
          "option:rtg-2026:s-md:aula-02:i5:a": {
            "label": "I agree, if her compressed breast measures 4 cm",
            "explanation": "The spreadsheet describes phantoms and the system, not the patient. Patient dose isn't calculated here."
          },
          "option:rtg-2026:s-md:aula-02:i5:b": {
            "label": "Only if we add up all four of her views",
            "explanation": "Adding them up doesn't turn an indicator into a patient dose. The mistake is using the table for this."
          },
          "option:rtg-2026:s-md:aula-02:i5:c": {
            "label": "The spreadsheet evaluates the system, not Ms. Marta",
            "explanation": "The value is a quality indicator, tested by thickness. Ms. Marta's question goes to the team."
          },
          "option:rtg-2026:s-md:aula-02:i5:d": {
            "label": "Only after applying the table's tolerance",
            "explanation": "Tolerance is used to judge equipment performance. It doesn't become a calculation for a person."
          }
        }
      },
      "step:rtg-2026:s-md:aula-02:fecho": {
        "kind": "presentation",
        "title": "What You Can Do Now",
        "body": "You can predict the direction of the relationships among compression, thickness, energy, dose, and blur, recognize what makes the equipment unusable, and know that parameters come from the approved protocol. This lesson doesn't certify real equipment operation.",
        "dialogue": {
          "lines": [
            {
              "text": "Here you learned to explain relationships. Operating the equipment is a separate step, with supervision, at the facility."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-md:aula-03": {
      "step:rtg-2026:s-md:aula-03:abertura": {
        "kind": "presentation",
        "title": "Mammographic Positioning",
        "body": "Today you'll put the MLO steps in order in a simulation and explain how posture changes the image.",
        "dialogue": {
          "setting": "Mammography room with a training manikin",
          "lines": [
            {
              "text": "I've seen a blurry MLO with excellent compression. The problem was the patient's feet."
            },
            {
              "text": "Her feet? But the breast doesn't even touch the floor."
            },
            {
              "text": "Before you answer, run through the sequence on the manikin. Where do you start?"
            }
          ]
        }
      },
      "step:rtg-2026:s-md:aula-03:conceito": {
        "kind": "presentation",
        "title": "From Posture to the Inframammary Fold",
        "body": "In the CC, the beam runs head to feet, covering lateral and medial tissue, not the axillary portion: inframammary fold raised, nipple in profile, you on the medial side. MLO order taught: rotate the tube so the support parallels the pectoralis major; place the Bucky corner in the posterior third of the axilla; raise the arm no higher than the shoulder and relax it; lift and pull the breast with a flat hand; open the fold and compress gradually. Angles vary by body. Fingertips create folds. Feet too far back, bent knees, a twisted hip, or a raised heel blur the image. If you can't, stop, document, and report.",
        "keyPoints": [
          "The support is parallel to the patient's pectoralis major.",
          "Use a flat hand. Fingertips create folds.",
          "Feet, knees, and hips also change the image."
        ]
      },
      "interaction:rtg-2026:s-md:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: You've already checked coverage criteria. In which view should the pectoral muscle extend down to nipple level?",
        "help": "Compare what each standard view needs to show.",
        "feedback": {
          "correct": "Yes. Rotating the tube for the MLO follows the pectoral muscle, which is why it's a criterion for this view.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "You've already checked coverage criteria. In which view should the pectoral muscle extend down to nipple level?",
        "options": {
          "option:rtg-2026:s-md:aula-03:i1:a": {
            "label": "Mediolateral oblique (MLO)",
            "explanation": "Yes. Rotating the tube for the MLO follows the pectoral muscle, which is why it's a criterion for this view."
          },
          "option:rtg-2026:s-md:aula-03:i1:b": {
            "label": "Craniocaudal (CC), always",
            "explanation": "On the CC view, the pectoral muscle appears on only some images. The nipple-level requirement belongs to another view."
          },
          "option:rtg-2026:s-md:aula-03:i1:c": {
            "label": "Both, with the same measurement",
            "explanation": "Each view has its own criteria. Review what each one needs to show."
          },
          "option:rtg-2026:s-md:aula-03:i1:d": {
            "label": "Neither: it isn't a criterion",
            "explanation": "It is a criterion. Review the list for one of the standard views."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: In the order taught in this lesson, organize the MLO on the manikin.",
        "help": "Without the unit at the right angle, none of the next steps hold up.",
        "feedback": {
          "correct": "First the unit follows the body, then the body settles and the breast is brought in. Compression completes the sequence.",
          "incorrect": "Something is out of place: compression comes last, and tube rotation comes first. Review the concept."
        },
        "prompt": "In the order taught in this lesson, organize the MLO on the manikin.",
        "items": {
          "item:rtg-2026:s-md:aula-03:i2:1": "Rotate the tube until the support is parallel to the pectoralis major",
          "item:rtg-2026:s-md:aula-03:i2:3": "Raise the arm no higher than the shoulder and relax it",
          "item:rtg-2026:s-md:aula-03:i2:2": "Place the Bucky corner in the posterior third of the axilla",
          "item:rtg-2026:s-md:aula-03:i2:4": "Lift and pull the breast with a flat hand",
          "item:rtg-2026:s-md:aula-03:i2:5": "Open the inframammary fold and compress gradually"
        }
      },
      "interaction:rtg-2026:s-md:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each item to what the lesson teaches about it.",
        "help": "Separate effects on the image from position landmarks on the body.",
        "feedback": {
          "correct": "Every detail in the room has an effect or a landmark. Knowing which helps you look for the cause before blaming the equipment.",
          "incorrect": "One pair doesn't fit. Review the concept: what hands and feet cause, and where the Bucky and arm go."
        },
        "prompt": "Match each item to what the lesson teaches about it.",
        "pairs": {
          "pair:rtg-2026:s-md:aula-03:i3:1": {
            "left": "Pulling with your fingertips",
            "right": "Unwanted folds on the image"
          },
          "pair:rtg-2026:s-md:aula-03:i3:2": {
            "left": "Heel raised during exposure",
            "right": "Lack of stability and a blurry image"
          },
          "pair:rtg-2026:s-md:aula-03:i3:3": {
            "left": "Bucky corner in the MLO",
            "right": "Posterior third of the axilla"
          },
          "pair:rtg-2026:s-md:aula-03:i3:4": {
            "left": "Arm in the MLO",
            "right": "Raised, no higher than the shoulder"
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What's your next step?",
        "help": "What does her pain tell you about continuing right now?",
        "feedback": {
          "correct": "The limitation goes on the record, and the team decides how to proceed. You don't force it or change the exam on your own.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What's your next step?",
        "context": "In the simulation, Ms. Dalva says she hasn't been able to lift her right arm since shoulder surgery. You try to position the arm for the MLO of her right side, and she winces in pain.",
        "options": {
          "option:rtg-2026:s-md:aula-03:i4:a": {
            "label": "Gently keep trying until the arm gets there",
            "explanation": "Forcing a limited arm causes injury and isn't your decision. Pain is a signal to stop."
          },
          "option:rtg-2026:s-md:aula-03:i4:b": {
            "label": "Switch to another view on your own",
            "explanation": "Switching views is part of routine practice, but the decision belongs to the team and protocol, not to you."
          },
          "option:rtg-2026:s-md:aula-03:i4:c": {
            "label": "Leave out the MLO and say nothing about it",
            "explanation": "Whatever limited the exam must be documented and reach the team. Leaving it out withholds information from the reader."
          },
          "option:rtg-2026:s-md:aula-03:i4:d": {
            "label": "Stop, document the limitation, and tell the team",
            "explanation": "The limitation goes on the record, and the team decides how to proceed. You don't force it or change the exam on your own."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A simulated MLO was described as blurry, even with the breast held firmly. Before suspecting the equipment, what do you check on the patient?",
        "help": "Think about what on the patient could move during exposure.",
        "feedback": {
          "correct": "Feet far from the unit, a bent knee, or a raised heel reduce stability, and the body moves during exposure.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A simulated MLO was described as blurry, even with the breast held firmly. Before suspecting the equipment, what do you check on the patient?",
        "options": {
          "option:rtg-2026:s-md:aula-03:i5:a": {
            "label": "Whether her hair is tied back",
            "explanation": "Hair can get into the beam, but it doesn't blur the image. Look for what moves the body."
          },
          "option:rtg-2026:s-md:aula-03:i5:b": {
            "label": "Her feet, knees, and hips",
            "explanation": "Feet far from the unit, a bent knee, or a raised heel reduce stability, and the body moves during exposure."
          },
          "option:rtg-2026:s-md:aula-03:i5:c": {
            "label": "Whether the nipple is in profile",
            "explanation": "That's an image criterion, but it doesn't make the body move. Look for what supports the patient."
          },
          "option:rtg-2026:s-md:aula-03:i5:d": {
            "label": "The color of the apron she's wearing",
            "explanation": "An apron doesn't change stability. Review what keeps a person steady on their feet."
          }
        }
      },
      "step:rtg-2026:s-md:aula-03:fecho": {
        "kind": "presentation",
        "title": "What You Can Do Now",
        "body": "You can put the MLO steps in order on the manikin, explain why a flat hand and steady feet matter, and recognize when to stop. Whatever you can't do becomes a note in the record and a conversation with the team.",
        "dialogue": {
          "lines": [
            {
              "text": "Next time an image is blurry, look at the floor before you look at the unit."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-md:aula-04": {
      "step:rtg-2026:s-md:aula-04:abertura": {
        "kind": "presentation",
        "title": "Technical Criteria",
        "body": "Today you'll check a described CC and MLO against the criteria and say which one failed.",
        "dialogue": {
          "setting": "Image review station at the clinical training site",
          "lines": [
            {
              "text": "This CC doesn't show any pectoral muscle. So it fails, right?"
            },
            {
              "text": "If that were true, I'd fail more than half of my CC views. There's another way to tell."
            },
            {
              "text": "What can a second image tell you about how much depth made it into the first?"
            }
          ]
        }
      },
      "step:rtg-2026:s-md:aula-04:conceito": {
        "kind": "presentation",
        "title": "Checking Means Comparing Against a List",
        "body": "CC: lateral and medial tissue without cutting off gland, the posterior fat layer, and symmetry. The pectoral muscle shows on only 30% to 40% of these images. Without it, compare the nipple-to-posterior distance: MLO minus CC should be no more than 1 cm. MLO: pectoralis major to nipple level or below, inframammary fold, nipple in profile, no blur, symmetric angles, pectoralis minor excluded. Missing MLO tissue is most likely from the lower inner quadrant. Skin folds, chin, hair, or a hand over the image also count. If a criterion fails, describe it and take it to the team. What the image shows is for the physician.",
        "keyPoints": [
          "A CC without the pectoral muscle doesn't fail on its own: compare depth.",
          "MLO minus CC: no more than 1 cm.",
          "You name the criterion. The team decides what to do."
        ]
      },
      "interaction:rtg-2026:s-md:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous lesson, why is the breast brought in with a flat hand rather than with the fingertips?",
        "help": "Think about what skin does when it's pulled at just a few points.",
        "feedback": {
          "correct": "Fingertips create folds, and today's check treats them as a technical problem.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous lesson, why is the breast brought in with a flat hand rather than with the fingertips?",
        "options": {
          "option:rtg-2026:s-md:aula-04:i1:a": {
            "label": "Because it makes the exposure shorter",
            "explanation": "Your hand doesn't change exposure time. The effect is on the skin and on what shows on the image."
          },
          "option:rtg-2026:s-md:aula-04:i1:b": {
            "label": "Because facility rules forbid touching with fingers",
            "explanation": "The lesson didn't mention that rule. The reason is technical: what fingertips do to the skin."
          },
          "option:rtg-2026:s-md:aula-04:i1:c": {
            "label": "Because it prevents unwanted folds on the image",
            "explanation": "Fingertips create folds, and today's check treats them as a technical problem."
          },
          "option:rtg-2026:s-md:aula-04:i1:d": {
            "label": "Because it increases the force applied to the breast",
            "explanation": "The force comes from the paddle. Review what your hand changes on the skin's surface."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In a simulation with fictional values, the CC shows no pectoral muscle. From the nipple to the back of the image, the measurement is 9.5 cm on the MLO and 9.0 cm on the CC. What does the comparison show?",
        "help": "Subtract in the order given in the concept and compare with the limit.",
        "feedback": {
          "correct": "That's 0.5 cm, under the 1 cm limit. The missing pectoral muscle alone doesn't fail this CC.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In a simulation with fictional values, the CC shows no pectoral muscle. From the nipple to the back of the image, the measurement is 9.5 cm on the MLO and 9.0 cm on the CC. What does the comparison show?",
        "options": {
          "option:rtg-2026:s-md:aula-04:i2:a": {
            "label": "A 1.5 cm difference, outside the criterion",
            "explanation": "Redo the math: 9.5 minus 9.0. You may have added something extra."
          },
          "option:rtg-2026:s-md:aula-04:i2:b": {
            "label": "A 0.5 cm difference, within the criterion",
            "explanation": "That's 0.5 cm, under the 1 cm limit. The missing pectoral muscle alone doesn't fail this CC."
          },
          "option:rtg-2026:s-md:aula-04:i2:c": {
            "label": "A 0.5 cm difference, outside the criterion",
            "explanation": "The math is right, but the reading isn't: the limit is 1 cm, and 0.5 cm is below it."
          },
          "option:rtg-2026:s-md:aula-04:i2:d": {
            "label": "Without the pectoral muscle, you can't compare",
            "explanation": "That's exactly when this comparison helps. Review the concept."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each description to the technical criterion it points to.",
        "help": "Ask what's missing or extra in each image.",
        "feedback": {
          "correct": "You named the criterion without mentioning findings. That's the description the team needs to decide.",
          "incorrect": "One pair connects a description to the wrong criterion. Review the CC and MLO lists in the concept."
        },
        "prompt": "Match each description to the technical criterion it points to.",
        "pairs": {
          "pair:rtg-2026:s-md:aula-04:i3:1": {
            "left": "MLO without the inframammary fold",
            "right": "The lower part is missing from MLO coverage"
          },
          "pair:rtg-2026:s-md:aula-04:i3:2": {
            "left": "CC without the posterior fat layer",
            "right": "Posterior tissue may have been left out"
          },
          "pair:rtg-2026:s-md:aula-04:i3:3": {
            "left": "Two MLOs at different angles",
            "right": "Symmetric angulation not met"
          },
          "pair:rtg-2026:s-md:aula-04:i3:4": {
            "left": "Chin projected over the breast",
            "right": "Another body part over the image"
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What is your course of action?",
        "help": "Do the math first. Then think about what a new CC means for the patient.",
        "feedback": {
          "correct": "The difference is 1.5 cm, above the limit. A repeat is another exposure: you describe it, and the team decides.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What is your course of action?",
        "context": "In the simulation, Ms. Marta's CC shows no pectoral muscle and no posterior fat. The distance from the nipple to the back of the image is 10.0 cm on the MLO and 8.5 cm on the CC. She's still in the room, and a coworker suggests redoing the CC right away so you don't lose time.",
        "options": {
          "option:rtg-2026:s-md:aula-04:i4:a": {
            "label": "Describe the criterion and take it to the team",
            "explanation": "The difference is 1.5 cm, above the limit. A repeat is another exposure: you describe it, and the team decides."
          },
          "option:rtg-2026:s-md:aula-04:i4:b": {
            "label": "Repeat the CC and tell the team afterward",
            "explanation": "A repeat means another exposure for the patient. That decision comes first, with the team."
          },
          "option:rtg-2026:s-md:aula-04:i4:c": {
            "label": "Delete the CC so it doesn't confuse the report",
            "explanation": "Deleting hides what happened and undermines the record. The way forward is to describe the criterion that failed."
          },
          "option:rtg-2026:s-md:aula-04:i4:d": {
            "label": "Accept it, since the pectoral muscle is rare on CC",
            "explanation": "A missing pectoral muscle is common, but the posterior fat and the measurement also failed here. Check the math."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A coworker from another facility writes, \"A CC without the pectoral muscle is always a positioning error.\" How do you respond, based on what you learned today?",
        "help": "Review what takes the place of the pectoral muscle when checking the CC.",
        "feedback": {
          "correct": "A missing pectoral muscle is common. Adequacy is checked by the distance on the MLO and the CC.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A coworker from another facility writes, \"A CC without the pectoral muscle is always a positioning error.\" How do you respond, based on what you learned today?",
        "options": {
          "option:rtg-2026:s-md:aula-04:i5:a": {
            "label": "I agree: every CC must show the pectoral muscle",
            "explanation": "The pectoral muscle appears on only some CC views because of anatomical differences. That requirement doesn't hold up."
          },
          "option:rtg-2026:s-md:aula-04:i5:b": {
            "label": "I agree, except for larger breasts",
            "explanation": "The lesson didn't include that exception. The answer comes from another comparison."
          },
          "option:rtg-2026:s-md:aula-04:i5:c": {
            "label": "I disagree: without it, the CC is always accepted",
            "explanation": "Without the pectoral muscle, the check continues. You still need to say how it's done."
          },
          "option:rtg-2026:s-md:aula-04:i5:d": {
            "label": "I disagree: you compare depth with the MLO",
            "explanation": "A missing pectoral muscle is common. Adequacy is checked by the distance on the MLO and the CC."
          }
        }
      },
      "step:rtg-2026:s-md:aula-04:fecho": {
        "kind": "presentation",
        "title": "What You Can Do Now",
        "body": "You can check CC and MLO views against a list, compare depth between them, and name the criterion that failed. Repeating and interpreting aren't your decisions: you describe it and take it to the team.",
        "dialogue": {
          "lines": [
            {
              "text": "A good technical description spares an unnecessary exposure. That's a real contribution."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-md:aula-05": {
      "step:rtg-2026:s-md:aula-05:abertura": {
        "kind": "presentation",
        "title": "Technologies and Supplemental Imaging",
        "body": "Today you'll distinguish imaging systems, tomosynthesis, and supplemental imaging, and say who orders each one.",
        "dialogue": {
          "setting": "Hallway in the imaging department",
          "lines": [
            {
              "text": "My neighbor had something called tomosynthesis. Is it better? Can I skip the squeezing with it?",
              "name": "Ms. Marta"
            },
            {
              "text": "And when they call someone back for another image? Am I the one who asks for it?"
            },
            {
              "text": "Two good questions. What changes with each technology, and who's responsible for choosing?"
            }
          ]
        }
      },
      "step:rtg-2026:s-md:aula-05:conceito": {
        "kind": "presentation",
        "title": "Knowing Isn't Ordering",
        "body": "The receptor can be screen-film, a plate read in a reader (CR), or a direct detector (DR). In tomosynthesis, the tube arcs over the compressed breast, and the projections become thin slices. It supplements mammography and may use more dose than 2D, depending on the system, within reference values. CAD marks areas for the radiologist to review. Ultrasound and MRI use no ionizing radiation. A supplemental view studies a specific area, such as exaggerated CC lateral or medial, or axillary. A maneuver changes technique, like spot compression, which spreads out a small area. Geometric magnification is a new exposure; digital magnification on the monitor isn't. The radiologist orders supplemental imaging.",
        "keyPoints": [
          "Tomosynthesis keeps compression and supplements mammography.",
          "Geometric magnification means another exposure; digital magnification doesn't.",
          "The radiologist orders supplemental imaging."
        ]
      },
      "interaction:rtg-2026:s-md:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous lesson, you checked an MLO without the inframammary fold. What happens after your check?",
        "help": "It was a technical problem, and the response is the same as in the previous lesson.",
        "feedback": {
          "correct": "That pattern continues today: you know the tool, and the decision to use it rests with whoever is responsible for it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous lesson, you checked an MLO without the inframammary fold. What happens after your check?",
        "options": {
          "option:rtg-2026:s-md:aula-05:i1:a": {
            "label": "You repeat the view and document it later",
            "explanation": "A repeat is another exposure and isn't your decision. Review the order: describe it and take it to the team."
          },
          "option:rtg-2026:s-md:aula-05:i1:b": {
            "label": "You describe it, and the team decides what to do",
            "explanation": "That pattern continues today: you know the tool, and the decision to use it rests with whoever is responsible for it."
          },
          "option:rtg-2026:s-md:aula-05:i1:c": {
            "label": "You immediately request a supplemental view",
            "explanation": "Requesting supplemental imaging is ordering it. Review who is responsible for that."
          },
          "option:rtg-2026:s-md:aula-05:i1:d": {
            "label": "You send the patient home without another word",
            "explanation": "The images need to be reviewed before the patient leaves. Review the team's role."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each technique, which you perform only with the team, to what it shows or does.",
        "help": "Read each technique's name carefully: almost all of them name the region.",
        "feedback": {
          "correct": "You recognized what each technique does. Choosing when to use it is still the radiologist's call.",
          "incorrect": "One technique got another's function. The names themselves help: lateral, medial, axillary, and spot."
        },
        "prompt": "Match each technique, which you perform only with the team, to what it shows or does.",
        "pairs": {
          "pair:rtg-2026:s-md:aula-05:i2:1": {
            "left": "Exaggerated CC, lateral",
            "right": "Shows more of the lateral quadrants"
          },
          "pair:rtg-2026:s-md:aula-05:i2:2": {
            "left": "Exaggerated CC, medial",
            "right": "Medial quadrants, including the cleavage"
          },
          "pair:rtg-2026:s-md:aula-05:i2:3": {
            "left": "Axillary view",
            "right": "Image aimed at the axillary region"
          },
          "pair:rtg-2026:s-md:aula-05:i2:4": {
            "left": "Spot compression",
            "right": "Spreads out the tissue in a small area"
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In a simulation, two ways to magnify are compared: one with the device on the mammography unit and one on the monitor. Which one exposes the patient again?",
        "help": "Which of the two needs the beam turned on again?",
        "feedback": {
          "correct": "Geometric magnification is a new acquisition. That's why it also requires a physician's order.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In a simulation, two ways to magnify are compared: one with the device on the mammography unit and one on the monitor. Which one exposes the patient again?",
        "options": {
          "option:rtg-2026:s-md:aula-05:i3:a": {
            "label": "Magnification on the monitor",
            "explanation": "On the monitor, you're working with the image that already exists. There's no new beam."
          },
          "option:rtg-2026:s-md:aula-05:i3:b": {
            "label": "Both, to the same degree",
            "explanation": "That's exactly where they differ. Ask where each one happens."
          },
          "option:rtg-2026:s-md:aula-05:i3:c": {
            "label": "Neither exposes the patient again",
            "explanation": "Using the device on the unit requires a new acquisition. Review the concept."
          },
          "option:rtg-2026:s-md:aula-05:i3:d": {
            "label": "Magnification with the device",
            "explanation": "Geometric magnification is a new acquisition. That's why it also requires a physician's order."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do with what you noticed?",
        "help": "Who can order, and who can classify? Where do you fit in that chain?",
        "feedback": {
          "correct": "The images are shown to the physician before the patient is released, and any supplemental imaging is the physician's order.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do with what you noticed?",
        "context": "In the simulation, after finishing the four views, you notice an area on the screen that catches your attention. Duda whispers, \"Do a spot compression there to get ahead. Or write a category on the form.\" The patient is waiting in the room.",
        "options": {
          "option:rtg-2026:s-md:aula-05:i4:a": {
            "label": "Do the spot compression to save time",
            "explanation": "That's a new exposure ordered by you. That order belongs to the radiologist."
          },
          "option:rtg-2026:s-md:aula-05:i4:b": {
            "label": "Write a BI-RADS category on the form",
            "explanation": "A category is a report classification. Your form gets technical details and what the patient reported."
          },
          "option:rtg-2026:s-md:aula-05:i4:c": {
            "label": "Show the images to the physician in charge",
            "explanation": "The images are shown to the physician before the patient is released, and any supplemental imaging is the physician's order."
          },
          "option:rtg-2026:s-md:aula-05:i4:d": {
            "label": "Suggest an ultrasound to the patient, just in case",
            "explanation": "Suggesting an exam is a medical decision, and it also frightens the patient. Take what you noticed to the team."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Ms. Marta asks whether tomosynthesis means she can have the exam without the squeezing. What technical information can you give without recommending an exam?",
        "help": "Remember how acquisition happens, from the tube to the breast.",
        "feedback": {
          "correct": "The tube moves in an arc over the compressed breast. Whether she'll have this exam is up to the physician.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Ms. Marta asks whether tomosynthesis means she can have the exam without the squeezing. What technical information can you give without recommending an exam?",
        "options": {
          "option:rtg-2026:s-md:aula-05:i5:a": {
            "label": "Her breast is compressed with it too",
            "explanation": "The tube moves in an arc over the compressed breast. Whether she'll have this exam is up to the physician."
          },
          "option:rtg-2026:s-md:aula-05:i5:b": {
            "label": "There's no compression, because it uses slices",
            "explanation": "The slices come from reconstruction after acquisition. The breast is still compressed."
          },
          "option:rtg-2026:s-md:aula-05:i5:c": {
            "label": "It only compresses if the breast is very dense",
            "explanation": "That condition wasn't taught, and it isn't what the source describes. Compression is part of the method."
          },
          "option:rtg-2026:s-md:aula-05:i5:d": {
            "label": "It completely replaces regular mammography",
            "explanation": "Tomosynthesis supplements mammography rather than replacing it, and that statement also sounds like a recommendation."
          }
        }
      },
      "step:rtg-2026:s-md:aula-05:fecho": {
        "kind": "presentation",
        "title": "What You Can Do Now",
        "body": "You can distinguish imaging systems, tomosynthesis, and supplemental imaging, and you know which ones mean another exposure. You also know where your role ends: recognizing them and performing them with the team. Ordering and classifying belong to the radiologist.",
        "dialogue": {
          "lines": [
            {
              "text": "Knowing the names helps you prepare the room. The order comes from whoever is responsible for it."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-md:aula-06": {
      "step:rtg-2026:s-md:aula-06:abertura": {
        "kind": "presentation",
        "title": "Bone Densitometry Principles and Instrumentation",
        "body": "Today you'll explain how scan sites, the phantom, and precision support a reliable bone densitometry measurement.",
        "dialogue": {
          "setting": "Bone densitometry room at the clinical training site",
          "lines": [
            {
              "text": "Monday morning, before anyone else: the phantom goes on the table. It's like checking a scale before you weigh someone."
            },
            {
              "text": "What about precision? The manufacturer's brochure has a great number. Can't we use that one?"
            },
            {
              "text": "Good question. Who does the positioning in the brochure? And who does it here?"
            }
          ]
        }
      },
      "step:rtg-2026:s-md:aula-06:conceito": {
        "kind": "presentation",
        "title": "A Measurement Rests on What Comes Before",
        "body": "A central DXA scanner (dual-energy x-ray absorptiometry, also called DEXA) measures spine and hip; peripheral devices, the wrist, heel, or finger. In adults, the reference calls for L1 to L4 in a PA projection and hip. The forearm, at the 33% radius of the nondominant side, is added when the team orders it. Quality control: at least weekly, scan the phantom, plot it on the chart, compare with the facility's limit, and if outside, tell the team to call for service. Check the phantom after every repair. Each facility measures its own precision, with consent: 15 people 3 times or 30 people 2 times, repositioning. Scores belong in the report.",
        "keyPoints": [
          "The spine from L1 to L4 and the hip are the reference sites in adults.",
          "Scan the phantom at least once a week and after every repair.",
          "Precision comes from your facility, never from the brochure."
        ]
      },
      "interaction:rtg-2026:s-md:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: You've seen the spine scan in bone densitometry. Why are the patient's legs raised on a block?",
        "help": "Think about the curve of the lower back when someone lies with their legs straight.",
        "feedback": {
          "correct": "The block supports the legs and flattens the area being measured. Today you'll see what supports the measurement beyond positioning.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "You've seen the spine scan in bone densitometry. Why are the patient's legs raised on a block?",
        "options": {
          "option:rtg-2026:s-md:aula-06:i1:a": {
            "label": "To flatten the pelvis and lower spine",
            "explanation": "The block supports the legs and flattens the area being measured. Today you'll see what supports the measurement beyond positioning."
          },
          "option:rtg-2026:s-md:aula-06:i1:b": {
            "label": "Only to make the patient more comfortable",
            "explanation": "Comfort helps, but the block has a technical function. Review what it does to the pelvis."
          },
          "option:rtg-2026:s-md:aula-06:i1:c": {
            "label": "To rotate the patient's hip inward",
            "explanation": "Rotating the hip is for the femur scan, with the foot in the support. Review the spine."
          },
          "option:rtg-2026:s-md:aula-06:i1:d": {
            "label": "To bring the vertebrae closer to the detector",
            "explanation": "The function taught here is different. Review what changes in the pelvis and lower back."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each item to the reference taught in this lesson.",
        "help": "Sort out the body sites first. Then see what's left for the routine.",
        "feedback": {
          "correct": "Sites, routine, and method are connected. Knowing these references helps you follow the facility's protocol.",
          "incorrect": "One pair mixed up a site with a routine. Review the concept: two rows are about where to measure and two are about how to check."
        },
        "prompt": "Match each item to the reference taught in this lesson.",
        "pairs": {
          "pair:rtg-2026:s-md:aula-06:i2:1": {
            "left": "Spine site in adults",
            "right": "L1 to L4, in a PA projection"
          },
          "pair:rtg-2026:s-md:aula-06:i2:2": {
            "left": "Forearm site, if ordered",
            "right": "33% radius on the patient's nondominant side"
          },
          "pair:rtg-2026:s-md:aula-06:i2:3": {
            "left": "Scanner phantom",
            "right": "At least once a week"
          },
          "pair:rtg-2026:s-md:aula-06:i2:4": {
            "left": "Repeat scans to measure precision",
            "right": "15 people 3 times or 30 people 2 times"
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: In the order taught in this lesson, organize the phantom routine.",
        "help": "To compare, you need a recorded value.",
        "feedback": {
          "correct": "A measurement becomes information only when it goes on the chart and meets a limit set in advance.",
          "incorrect": "A step came before there was anything to use. Review: measure, record, compare, and act."
        },
        "prompt": "In the order taught in this lesson, organize the phantom routine.",
        "items": {
          "item:rtg-2026:s-md:aula-06:i3:1": "Scan the phantom",
          "item:rtg-2026:s-md:aula-06:i3:2": "Plot the value on the control chart",
          "item:rtg-2026:s-md:aula-06:i3:4": "If it's outside the limit, tell the team so they call for service",
          "item:rtg-2026:s-md:aula-06:i3:3": "Compare it with the limit set by the facility"
        }
      },
      "interaction:rtg-2026:s-md:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you say in the simulation?",
        "help": "The patient came in for their own exam. Who is this repeat scan for?",
        "feedback": {
          "correct": "A precision assessment requires consent from those who take part, and the team organizes it according to protocol.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you say in the simulation?",
        "context": "The clinical training site is going to measure the team's precision. A coworker suggests using patients who came in for their exam and repeating the scan with repositioning, without telling them, \"because it's quick and the dose is low.\"",
        "options": {
          "option:rtg-2026:s-md:aula-06:i4:a": {
            "label": "That's fine, since the dose really is very low",
            "explanation": "Low dose doesn't remove the right to know and agree. The repeat scan has a different purpose, and the patient needs to know."
          },
          "option:rtg-2026:s-md:aula-06:i4:b": {
            "label": "Only with consent from those who take part",
            "explanation": "A precision assessment requires consent from those who take part, and the team organizes it according to protocol."
          },
          "option:rtg-2026:s-md:aula-06:i4:c": {
            "label": "That's fine, as long as it's the same scanner",
            "explanation": "Using the same scanner is part of the method, but it doesn't address whether the patient knows and agrees."
          },
          "option:rtg-2026:s-md:aula-06:i4:d": {
            "label": "I'll only repeat it if nobody else is in the room",
            "explanation": "Without witnesses, the problem remains: the patient wasn't informed. Review what the reference requires."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A new clinic buys a DXA scanner, and the manual lists an excellent precision value. For patient follow-up, which value applies?",
        "help": "Whose work does this number need to represent?",
        "feedback": {
          "correct": "Each facility determines its own precision, because it has to reflect the scanner and the team there.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A new clinic buys a DXA scanner, and the manual lists an excellent precision value. For patient follow-up, which value applies?",
        "options": {
          "option:rtg-2026:s-md:aula-06:i5:a": {
            "label": "The manual's value, since it's from the manufacturer",
            "explanation": "The reference says not to use the manufacturer's precision. It doesn't measure the team's work."
          },
          "option:rtg-2026:s-md:aula-06:i5:b": {
            "label": "The value a nearby clinic published",
            "explanation": "A different team and scanner produce a different precision. Look for who needs to measure it."
          },
          "option:rtg-2026:s-md:aula-06:i5:c": {
            "label": "The average of the manual and the nearby clinic",
            "explanation": "Averaging two outside values doesn't give you this team's measurement. Review the reference."
          },
          "option:rtg-2026:s-md:aula-06:i5:d": {
            "label": "The value the clinic measures itself",
            "explanation": "Each facility determines its own precision, because it has to reflect the scanner and the team there."
          }
        }
      },
      "step:rtg-2026:s-md:aula-06:fecho": {
        "kind": "presentation",
        "title": "What You Can Do Now",
        "body": "You can explain why the spine and hip are the reference sites, how the phantom protects the measurement, and why precision belongs to the facility. Reading scores and classification belong in the physician's report.",
        "dialogue": {
          "lines": [
            {
              "text": "Before discussing a number, ask whether the scanner and the team can stand behind it."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-md:aula-07": {
      "step:rtg-2026:s-md:aula-07:abertura": {
        "kind": "presentation",
        "title": "Positioning and Quality in Bone Densitometry",
        "body": "Today you'll prepare and position a patient in a simulation and say what prevents comparing two bone densitometry exams.",
        "dialogue": {
          "setting": "Bone densitometry room, welcoming the patient",
          "lines": [
            {
              "text": "I brought my scan from 2 years ago, from another clinic. Can you tell today if I've lost bone?",
              "name": "Ms. Neide"
            },
            {
              "text": "You just put the two numbers side by side, right? Seems simple."
            },
            {
              "text": "Before the numbers, tell me: what scanner did the first one? And what has she taken or had done in the last few days?"
            }
          ]
        }
      },
      "step:rtg-2026:s-md:aula-07:conceito": {
        "kind": "presentation",
        "title": "Measure the Same Way to Compare",
        "body": "Preparation: remove metal, jewelry, and glasses; ask about possible pregnancy, calcium in the past 24 hours, and recent contrast, barium, or radioisotope exams, which may require waiting. Doubts go to the team. Spine order taught: prepare, have the patient lie down, legs on the block, ask for stillness, document limitations. For the femur, the foot goes into the support that rotates the hip inward. Comparison requires the same scanner or cross-calibration; without it, no numerical comparison, only a new baseline. The report names the study and site compared and omits change below the facility's least significant change. Outside exam: note manufacturer and model. Deformity, spine surgery, or fracture: document it.",
        "keyPoints": [
          "Metal, calcium, contrast, and possible pregnancy are part of preparation.",
          "Legs on the block for the spine; foot in the support for the femur.",
          "Without cross-calibration, there's no numerical comparison."
        ]
      },
      "interaction:rtg-2026:s-md:aula-07:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous lesson, what does the facility scan at least once a week to check the scanner?",
        "help": "It's an object that doesn't change from one week to the next.",
        "feedback": {
          "correct": "The phantom shows whether the scanner remains stable, and that helps support comparisons between exams.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous lesson, what does the facility scan at least once a week to check the scanner?",
        "options": {
          "option:rtg-2026:s-md:aula-07:i1:a": {
            "label": "A volunteer from the team itself",
            "explanation": "Exposing someone to check the scanner isn't the routine taught here. Review what goes on the table."
          },
          "option:rtg-2026:s-md:aula-07:i1:b": {
            "label": "The manufacturer's calibration brochure",
            "explanation": "A brochure doesn't go on the table and doesn't measure your scanner. Review the routine."
          },
          "option:rtg-2026:s-md:aula-07:i1:c": {
            "label": "A phantom, with its value tracked",
            "explanation": "The phantom shows whether the scanner remains stable, and that helps support comparisons between exams."
          },
          "option:rtg-2026:s-md:aula-07:i1:d": {
            "label": "The spine from a previous exam",
            "explanation": "Reprocessing an exam doesn't test the scanner today. Review the lesson's routine."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-07:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each preparation item to what you do in the simulation.",
        "help": "Separate what you handle on the spot from what someone else needs to decide.",
        "feedback": {
          "correct": "You matched each item to the right action. Some are handled on the spot; the rest go to the team.",
          "incorrect": "One item got another's action. Review preparation in the concept."
        },
        "prompt": "Match each preparation item to what you do in the simulation.",
        "pairs": {
          "pair:rtg-2026:s-md:aula-07:i2:1": {
            "left": "Necklace and glasses",
            "right": "Remove before positioning"
          },
          "pair:rtg-2026:s-md:aula-07:i2:2": {
            "left": "Calcium supplement",
            "right": "Ask: at least 24 hours without taking it"
          },
          "pair:rtg-2026:s-md:aula-07:i2:3": {
            "left": "Recent exam with contrast or barium",
            "right": "Tell the team, since it may require waiting"
          },
          "pair:rtg-2026:s-md:aula-07:i2:4": {
            "left": "Possible pregnancy",
            "right": "Stop and report before any exposure"
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-07:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: In the order taught in this lesson, organize the spine scan in the simulation.",
        "help": "You can only document what limited the exam after acquisition has happened.",
        "feedback": {
          "correct": "Preparation comes first, because metal must be removed before acquisition. Documentation comes last, with what actually happened.",
          "incorrect": "A step is out of place. Review the sequence in the concept, from preparation to documentation."
        },
        "prompt": "In the order taught in this lesson, organize the spine scan in the simulation.",
        "items": {
          "item:rtg-2026:s-md:aula-07:i3:4": "Ask the patient to hold still during acquisition",
          "item:rtg-2026:s-md:aula-07:i3:2": "Have the patient lie on the table",
          "item:rtg-2026:s-md:aula-07:i3:3": "Rest the legs on the block",
          "item:rtg-2026:s-md:aula-07:i3:5": "Document what limited the exam",
          "item:rtg-2026:s-md:aula-07:i3:1": "Complete the preparation and listen to what the patient reports"
        }
      },
      "interaction:rtg-2026:s-md:aula-07:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: How do you answer Ms. Neide?",
        "help": "In this question, what's technical and what's a result?",
        "feedback": {
          "correct": "You don't read scores or classify. You document the prior exam, including the scanner if known, and take the question to the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How do you answer Ms. Neide?",
        "context": "In the simulation, Ms. Neide shows you the printout from the other clinic, points to a number, and asks, \"Compared with today's, have I lost bone? Is it osteoporosis?\" Today's value is visible on the screen.",
        "options": {
          "option:rtg-2026:s-md:aula-07:i4:a": {
            "label": "The physician compares and reports; I document the exam",
            "explanation": "You don't read scores or classify. You document the prior exam, including the scanner if known, and take the question to the team."
          },
          "option:rtg-2026:s-md:aula-07:i4:b": {
            "label": "Compare the two numbers and answer her question",
            "explanation": "Comparing values from different scanners may not even be valid, and answering would be interpreting. That's the report's job."
          },
          "option:rtg-2026:s-md:aula-07:i4:c": {
            "label": "Tell her the number looks good, to reassure her",
            "explanation": "Reassuring her with a reading you can't make is still giving a result. Review your role."
          },
          "option:rtg-2026:s-md:aula-07:i4:d": {
            "label": "Explain what the score means in her case",
            "explanation": "Explaining the score in her case is interpreting it for a patient. That conversation belongs to the physician."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-07:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you take to the team?",
        "help": "What needs to exist between the two scanners for their values to be comparable?",
        "feedback": {
          "correct": "Change isn't reported between scanners without cross-calibration. The new scanner starts a new baseline.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you take to the team?",
        "context": "A facility replaces its DXA scanner with one from a different manufacturer. Because of a planning error, no cross-calibration was done. A coworker wants to show the difference from the old scanner in the follow-up report.",
        "options": {
          "option:rtg-2026:s-md:aula-07:i5:a": {
            "label": "The difference is valid if it's the same patient",
            "explanation": "The same patient on scanners that weren't calibrated against each other doesn't guarantee a comparison. Review the condition."
          },
          "option:rtg-2026:s-md:aula-07:i5:b": {
            "label": "Without cross-calibration, there's no comparison",
            "explanation": "Change isn't reported between scanners without cross-calibration. The new scanner starts a new baseline."
          },
          "option:rtg-2026:s-md:aula-07:i5:c": {
            "label": "The difference is valid if the phantom is fine",
            "explanation": "The phantom checks a single scanner. The issue here is linking the two."
          },
          "option:rtg-2026:s-md:aula-07:i5:d": {
            "label": "Just add up the precision of both scanners",
            "explanation": "That sum wasn't taught, and it doesn't replace cross-calibration between the scanners."
          }
        }
      },
      "step:rtg-2026:s-md:aula-07:fecho": {
        "kind": "presentation",
        "title": "What You Can Do Now",
        "body": "You can prepare and position a patient in a simulation, you know why switching scanners without cross-calibration prevents comparison, and you document what limited the exam. Comparing results and classifying belong to the physician.",
        "dialogue": {
          "lines": [
            {
              "text": "A number without a history is misleading. Your documentation is that number's history."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:s-md:aula-08": {
      "step:rtg-2026:s-md:aula-08:abertura": {
        "kind": "presentation",
        "title": "Integrated Case",
        "body": "Today you'll evaluate technical coverage and documentation in a simulated case and take your questions to the team.",
        "dialogue": {
          "setting": "Final simulation at the clinical training site",
          "lines": [
            {
              "text": "Today's file is for Ms. Ivone, a fictional patient, with orders for mammography and bone densitometry. You lead the reasoning."
            },
            {
              "text": "I came to have both done at once. When we're done, can you tell me if everything's okay?",
              "name": "Ms. Ivone"
            },
            {
              "text": "Which part of that question is yours to answer? And what can you check, step by step?"
            }
          ]
        }
      },
      "step:rtg-2026:s-md:aula-08:conceito": {
        "kind": "presentation",
        "title": "Technique and Documentation, Start to Finish",
        "body": "Follow these five steps. Identify and welcome. Ask about pregnancy, implants, and metal. Check coverage: CC and MLO criteria and, for DXA, site and side. Document: deviations from routine, what the patient reported, skin residue, scars on the breast diagram, and prior exams with manufacturer and model. Take questions to the team. In digital mammography, the imaging professional enters the facility, patient, view, side, and their own initials; kVp and mAs come from the unit. A site without technical validity stays out of the report, and the reason is stated. You evaluate technique and documentation; you don't classify findings or order exams. This unit doesn't certify real equipment operation.",
        "keyPoints": [
          "Identify, ask, check, document, and take it to the team.",
          "You describe what's technical and what limited the exam.",
          "Results and classification belong to the physician."
        ]
      },
      "interaction:rtg-2026:s-md:aula-08:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous lesson, why does it matter to record the manufacturer and model of a bone densitometry exam done at another facility?",
        "help": "What needs to exist between two scanners for their values to be comparable?",
        "feedback": {
          "correct": "Without knowing which scanner did the exam, there's no way to know whether the two values can be compared.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous lesson, why does it matter to record the manufacturer and model of a bone densitometry exam done at another facility?",
        "options": {
          "option:rtg-2026:s-md:aula-08:i1:a": {
            "label": "To bill the previous clinic for the exam",
            "explanation": "Billing isn't the issue here. Think about what these details say about the measurement."
          },
          "option:rtg-2026:s-md:aula-08:i1:b": {
            "label": "To choose the most modern scanner",
            "explanation": "The question isn't about preference. It's about what can be done with the two values."
          },
          "option:rtg-2026:s-md:aula-08:i1:c": {
            "label": "So you can calculate bone loss right away",
            "explanation": "That calculation would be interpreting, and it isn't yours to do. The data serve whoever evaluates the comparison."
          },
          "option:rtg-2026:s-md:aula-08:i1:d": {
            "label": "So the team knows if the comparison is valid",
            "explanation": "Without knowing which scanner did the exam, there's no way to know whether the two values can be compared."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-08:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: In the order taught in this lesson, organize Ms. Ivone's case.",
        "help": "You can only check after doing, and you can only refer after knowing what to take.",
        "feedback": {
          "correct": "You went from who the patient is to who decides the next step, without skipping documentation.",
          "incorrect": "A step is out of place. Review the five steps in the concept."
        },
        "prompt": "In the order taught in this lesson, organize Ms. Ivone's case.",
        "items": {
          "item:rtg-2026:s-md:aula-08:i2:4": "Document what limited the exam",
          "item:rtg-2026:s-md:aula-08:i2:3": "Check coverage and site on the images",
          "item:rtg-2026:s-md:aula-08:i2:2": "Ask about pregnancy, implants, and metal",
          "item:rtg-2026:s-md:aula-08:i2:5": "Take your questions to the team",
          "item:rtg-2026:s-md:aula-08:i2:1": "Identify and welcome the patient"
        }
      },
      "interaction:rtg-2026:s-md:aula-08:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each situation to the documentation it requires.",
        "help": "Ask what the reader would need to know about each situation.",
        "feedback": {
          "correct": "Each situation went to the right place. That way, the reader knows what happened without having to guess.",
          "incorrect": "One entry doesn't help the reader understand that situation. Review what needs to be documented."
        },
        "prompt": "Match each situation to the documentation it requires.",
        "pairs": {
          "pair:rtg-2026:s-md:aula-08:i3:1": {
            "left": "Deodorant residue on the skin",
            "right": "A note on the mammography form"
          },
          "pair:rtg-2026:s-md:aula-08:i3:2": {
            "left": "Scar on the breast",
            "right": "Its location drawn on the breast diagram"
          },
          "pair:rtg-2026:s-md:aula-08:i3:3": {
            "left": "Change in the exam routine",
            "right": "Note the change and the reason"
          },
          "pair:rtg-2026:s-md:aula-08:i3:4": {
            "left": "Prior bone densitometry at another clinic",
            "right": "Manufacturer and model of the previous scanner"
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-08:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do about her question?",
        "help": "Separate three things: what's technical, what you noticed, and what's a result.",
        "feedback": {
          "correct": "You tell her who gives the results and describe to the team what you noticed, without giving an opinion on what it means.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do about her question?",
        "context": "At the end of the case, the description of Ms. Ivone's images meets the CC and MLO criteria but includes an area you can't explain. She asks, \"Is everything okay? Are my bones weak?\" A coworker suggests writing a category on the form to save time.",
        "options": {
          "option:rtg-2026:s-md:aula-08:i4:a": {
            "label": "Tell her everything's fine, since the criteria were met",
            "explanation": "A met criterion speaks to technique, not the result. Saying everything's fine is giving a result."
          },
          "option:rtg-2026:s-md:aula-08:i4:b": {
            "label": "Write the category on the form, as suggested",
            "explanation": "A category belongs in the report. Your form describes technical details and what the patient reported."
          },
          "option:rtg-2026:s-md:aula-08:i4:c": {
            "label": "Explain the physician evaluates it; report what you saw",
            "explanation": "You tell her who gives the results and describe to the team what you noticed, without giving an opinion on what it means."
          },
          "option:rtg-2026:s-md:aula-08:i4:d": {
            "label": "Suggest a supplemental exam of the area",
            "explanation": "Suggesting an exam is ordering one, and that isn't your role. What you noticed goes to the team."
          }
        }
      },
      "interaction:rtg-2026:s-md:aula-08:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you take to the team?",
        "help": "What would someone need to know to decide without having been in the room?",
        "feedback": {
          "correct": "You describe each deviation with the details needed to decide. The team determines whether and how to repeat.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you take to the team?",
        "context": "On another simulation day, Mr. Rui has both exams. On the MLO of his right side, the inframammary fold was left out. On the bone densitometry scan, a belt with a metal buckle was over the hip area. He's already dressed and waiting in the waiting room.",
        "options": {
          "option:rtg-2026:s-md:aula-08:i5:a": {
            "label": "Both deviations, with the side and what was done",
            "explanation": "You describe each deviation with the details needed to decide. The team determines whether and how to repeat."
          },
          "option:rtg-2026:s-md:aula-08:i5:b": {
            "label": "Only the MLO, since densitometry is in another room",
            "explanation": "The metal should have been removed during bone densitometry preparation. Both deviations need to be reported."
          },
          "option:rtg-2026:s-md:aula-08:i5:c": {
            "label": "Nothing: I'll call Mr. Rui back and repeat both myself",
            "explanation": "A repeat is another exposure and isn't your decision. First, the team needs to know."
          },
          "option:rtg-2026:s-md:aula-08:i5:d": {
            "label": "Just a note that the exam needs to be redone",
            "explanation": "That note decides for the team and doesn't say what happened. Describe the deviations."
          }
        }
      },
      "step:rtg-2026:s-md:aula-08:fecho": {
        "kind": "presentation",
        "title": "What You Can Do Now",
        "body": "You can evaluate coverage and documentation across a whole case and take your questions to the team, without classifying findings or ordering exams. This unit trains reasoning in simulation and doesn't certify real equipment operation.",
        "dialogue": {
          "lines": [
            {
              "text": "Real practice comes with supervision. What you take from here is a way of thinking through the case."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:s-md:aula-01:c1": {
      "prompt": "The description of a simulated image says the posterior fat layer was included. What does this tell you about technique?",
      "options": {
        "option:rtg-2026:s-md:aula-01:c1:a": "That the patient has more fat than glandular tissue",
        "option:rtg-2026:s-md:aula-01:c1:b": "That exposure control was set correctly",
        "option:rtg-2026:s-md:aula-01:c1:c": "That there are no findings in that area",
        "option:rtg-2026:s-md:aula-01:c1:d": "That the breast was mobilized without losing gland tissue"
      },
      "feedback": {
        "correct": "Posterior fat is a landmark. If it shows, the breast was brought in well and no glandular tissue was left out.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-md:aula-01:c2": {
      "prompt": "Which statement explains compression respectfully, without promising something you can't guarantee?",
      "options": {
        "option:rtg-2026:s-md:aula-01:c2:a": "\"It's uncomfortable and lasts a few seconds. Tell me if it hurts.\"",
        "option:rtg-2026:s-md:aula-01:c2:b": "\"Relax, sweetie, this doesn't hurt one bit.\"",
        "option:rtg-2026:s-md:aula-01:c2:c": "\"I have to squeeze pretty hard, so just hang in there.\"",
        "option:rtg-2026:s-md:aula-01:c2:d": "\"Everyone handles it. It won't be any different now.\""
      },
      "feedback": {
        "correct": "It's honest about the discomfort, says how long it lasts, and sets up how the patient can let you know.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-md:aula-02:c1": {
      "prompt": "A coworker says, \"Every breast has to be compressed between 150 N and 200 N. That's the rule.\" Based on the equipment test shown in this lesson, what is this range?",
      "options": {
        "option:rtg-2026:s-md:aula-02:c1:a": "The required force target for every patient",
        "option:rtg-2026:s-md:aula-02:c1:b": "The maximum force of automatic mode, in testing",
        "option:rtg-2026:s-md:aula-02:c1:c": "The point at which compression starts to hurt",
        "option:rtg-2026:s-md:aula-02:c1:d": "The setting each imaging professional chooses per shift"
      },
      "feedback": {
        "correct": "It's the maximum of the motorized system, checked during testing. Clinically, force varies with the breast and tolerance.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-md:aula-02:c2": {
      "prompt": "During an exposure in a simulation, where do you and the classmate observing the exam stand?",
      "options": {
        "option:rtg-2026:s-md:aula-02:c2:a": "Next to the patient, so she isn't alone",
        "option:rtg-2026:s-md:aula-02:c2:b": "At the room door, to control who comes in",
        "option:rtg-2026:s-md:aula-02:c2:c": "Behind the lead glass at the control panel",
        "option:rtg-2026:s-md:aula-02:c2:d": "Anywhere in the room, as long as they wear an apron"
      },
      "feedback": {
        "correct": "The control panel is shielded by lead glass, and anyone operating or observing stays behind it during exposure.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-md:aula-03:c1": {
      "prompt": "You're going to check a simulated CC view. Which portion is the CC not intended to include?",
      "options": {
        "option:rtg-2026:s-md:aula-03:c1:a": "The medial portion of the breast",
        "option:rtg-2026:s-md:aula-03:c1:b": "The lateral portion of the breast",
        "option:rtg-2026:s-md:aula-03:c1:c": "The axillary portion of the breast",
        "option:rtg-2026:s-md:aula-03:c1:d": "The posterior fat of the breast"
      },
      "feedback": {
        "correct": "The CC covers the glandular tissue, lateral and medial, except the axillary portion. The area near the axilla shows best on the MLO.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-md:aula-03:c2": {
      "prompt": "A coworker asks what guides tube rotation for each patient's MLO. What do you say?",
      "options": {
        "option:rtg-2026:s-md:aula-03:c2:a": "A fixed angle, the same for everyone",
        "option:rtg-2026:s-md:aula-03:c2:b": "The support parallel to the pectoralis major",
        "option:rtg-2026:s-md:aula-03:c2:c": "The angle that worked on the last exam",
        "option:rtg-2026:s-md:aula-03:c2:d": "The size of the compression paddle"
      },
      "feedback": {
        "correct": "The support follows the slope of each patient's pectoralis major, and that's what sets the angle.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-md:aula-04:c1": {
      "prompt": "In a described simulated MLO, the pectoralis minor is included in the image. How do you classify this during the check?",
      "options": {
        "option:rtg-2026:s-md:aula-04:c1:a": "A positioning criterion that wasn't met",
        "option:rtg-2026:s-md:aula-04:c1:b": "A finding for the physician to explain to the patient",
        "option:rtg-2026:s-md:aula-04:c1:c": "A sign of even better coverage than normal",
        "option:rtg-2026:s-md:aula-04:c1:d": "A detector defect for maintenance to check"
      },
      "feedback": {
        "correct": "The pectoralis minor shouldn't appear on the MLO. You name the criterion and take it to the team.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-md:aula-04:c2": {
      "prompt": "When checking an MLO, you want to know where tissue is most likely to be missing, if any is. Which area do you look at most closely?",
      "options": {
        "option:rtg-2026:s-md:aula-04:c2:a": "The upper outer quadrant",
        "option:rtg-2026:s-md:aula-04:c2:b": "The retroareolar region of the breast",
        "option:rtg-2026:s-md:aula-04:c2:c": "The extension toward the axilla",
        "option:rtg-2026:s-md:aula-04:c2:d": "The lower inner quadrant"
      },
      "feedback": {
        "correct": "If any tissue is left out on the MLO, it's most likely from this quadrant.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-md:aula-05:c1": {
      "prompt": "A facility keeps the same mammography unit, replaces film with a plate in a cassette, and reads that plate in a reader unit. What system is this?",
      "options": {
        "option:rtg-2026:s-md:aula-05:c1:a": "DR system, with a fixed detector and direct image",
        "option:rtg-2026:s-md:aula-05:c1:b": "Screen-film, with the usual chemical processing",
        "option:rtg-2026:s-md:aula-05:c1:c": "Tomosynthesis, with the tube in an arc over the breast",
        "option:rtg-2026:s-md:aula-05:c1:d": "CR system, with the plate read in a reader"
      },
      "feedback": {
        "correct": "With CR, the cassette with the plate goes into the Bucky and is read afterward, without replacing the mammography unit.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-md:aula-05:c2": {
      "prompt": "In the reading room, a coworker asks what computer-aided detection (CAD) software is for. What do you say?",
      "options": {
        "option:rtg-2026:s-md:aula-05:c2:a": "It issues the report instead of the radiologist",
        "option:rtg-2026:s-md:aula-05:c2:b": "It adjusts the paddle's compression force",
        "option:rtg-2026:s-md:aula-05:c2:c": "It marks areas for the radiologist to review",
        "option:rtg-2026:s-md:aula-05:c2:d": "It reduces the dose for the next view"
      },
      "feedback": {
        "correct": "It looks for patterns and marks areas so the radiologist can examine them more closely.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-md:aula-06:c1": {
      "prompt": "Today's schedule includes adult bone densitometry on the central scanner. Which sites does the lesson's reference call for measuring?",
      "options": {
        "option:rtg-2026:s-md:aula-06:c1:a": "Only the patient's nondominant forearm",
        "option:rtg-2026:s-md:aula-06:c1:b": "Only the spine, to reduce table time",
        "option:rtg-2026:s-md:aula-06:c1:c": "The lumbar spine and the hip",
        "option:rtg-2026:s-md:aula-06:c1:d": "The finger and heel, since they're easy to reach"
      },
      "feedback": {
        "correct": "The reference calls for the spine in a PA projection and the hip in all adult patients.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-md:aula-06:c2": {
      "prompt": "The DXA scanner is back from maintenance this morning. What needs to be checked before continuing with the routine?",
      "options": {
        "option:rtg-2026:s-md:aula-06:c2:a": "The phantom's mean density",
        "option:rtg-2026:s-md:aula-06:c2:b": "A scheduled patient's score",
        "option:rtg-2026:s-md:aula-06:c2:c": "The service technician's opinion",
        "option:rtg-2026:s-md:aula-06:c2:d": "The manufacturer's precision brochure"
      },
      "feedback": {
        "correct": "After any repair, the phantom's mean density is checked. That way, the facility knows whether the scanner has changed.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-md:aula-07:c1": {
      "prompt": "In a simulated femur scan, where does the patient's foot go, and what does that do to the hip?",
      "options": {
        "option:rtg-2026:s-md:aula-07:c1:a": "On the foam block, which flattens the hip",
        "option:rtg-2026:s-md:aula-07:c1:b": "In the support, which rotates the hip inward",
        "option:rtg-2026:s-md:aula-07:c1:c": "Free on the table, to keep the hip relaxed",
        "option:rtg-2026:s-md:aula-07:c1:d": "In the support, which rotates the hip outward"
      },
      "feedback": {
        "correct": "The support holds the foot and rotates the hip inward, as the lesson teaches.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-md:aula-07:c2": {
      "prompt": "According to the lesson's reference, what should a bone densitometry follow-up report not include?",
      "options": {
        "option:rtg-2026:s-md:aula-07:c2:a": "The manufacturer and model of the scanner used",
        "option:rtg-2026:s-md:aula-07:c2:b": "Which prior study and site are being compared",
        "option:rtg-2026:s-md:aula-07:c2:c": "The facility's least significant change",
        "option:rtg-2026:s-md:aula-07:c2:d": "Change below the least significant change"
      },
      "feedback": {
        "correct": "Change that doesn't exceed the facility's value shouldn't be reported as change.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-md:aula-08:c1": {
      "prompt": "The description reads: CC with lateral, medial, and posterior fat; MLO with the inframammary fold, and the pectoral muscle ends above nipple level. What do you point out?",
      "options": {
        "option:rtg-2026:s-md:aula-08:c1:a": "Pectoral muscle criterion not met on the MLO",
        "option:rtg-2026:s-md:aula-08:c1:b": "Missing posterior fat on the CC",
        "option:rtg-2026:s-md:aula-08:c1:c": "Criteria met on both views",
        "option:rtg-2026:s-md:aula-08:c1:d": "A finding the report will need to classify"
      },
      "feedback": {
        "correct": "On the MLO, the pectoral muscle must reach nipple level or below. You name it and take it to the team.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:s-md:aula-08:c2": {
      "prompt": "The identification on a simulated digital mammogram includes the facility, patient name, view, and side. What data entered by the imaging professional is still missing?",
      "options": {
        "option:rtg-2026:s-md:aula-08:c2:a": "The kVp and mAs used for the exam",
        "option:rtg-2026:s-md:aula-08:c2:b": "The initials of whoever did the exam",
        "option:rtg-2026:s-md:aula-08:c2:c": "The suggested category for the report",
        "option:rtg-2026:s-md:aula-08:c2:d": "The target-filter combination used"
      },
      "feedback": {
        "correct": "The initials complete what the imaging professional enters, so it's clear who performed the exam.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:s-md:aula-01": {
      "hook": "Finish the sentence: If pregnancy is possible, I stop, tell the team, and follow...",
      "guided": {
        "prompt": "Before you begin, the patient says, \"My period is late.\" How does your response end?",
        "options": {
          "option:rtg-2026:s-md:aula-01:rg:a": "The usual routine, without mentioning the delay",
          "option:rtg-2026:s-md:aula-01:rg:b": "My own assessment of the exam's risk",
          "option:rtg-2026:s-md:aula-01:rg:c": "The facility's protocol, with the team",
          "option:rtg-2026:s-md:aula-01:rg:d": "The physician's order, since it doesn't mention anything"
        },
        "feedback": {
          "correct": "That's why the pregnancy question exists. You stop before any exposure, and the team proceeds according to protocol.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "While you're preparing Ms. Celia, another patient in line asks to wait inside the room \"to save time.\" What do you do in the simulation?",
        "options": {
          "option:rtg-2026:s-md:aula-01:rt:a": "Let them in if Ms. Celia doesn't object",
          "option:rtg-2026:s-md:aula-01:rt:b": "Ask them to wait outside: one patient at a time",
          "option:rtg-2026:s-md:aula-01:rt:c": "Let them in as long as they face the wall",
          "option:rtg-2026:s-md:aula-01:rt:d": "Interrupt the exam and see the other patient first"
        },
        "feedback": {
          "correct": "The facility keeps one patient in the room at a time, which also protects the privacy of the patient being seen.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-md:aula-02": {
      "hook": "Finish the sentence: Inadequate compression lengthens exposure and can cause...",
      "guided": {
        "prompt": "In a simulated description, compression was loose. What tends to show up along with the longer exposure?",
        "options": {
          "option:rtg-2026:s-md:aula-02:rg:a": "Blur caused by motion",
          "option:rtg-2026:s-md:aula-02:rg:b": "Sharper fine edges",
          "option:rtg-2026:s-md:aula-02:rg:c": "Less absorbed dose in the gland",
          "option:rtg-2026:s-md:aula-02:rg:d": "Less scatter in the beam"
        },
        "feedback": {
          "correct": "Without good immobilization and with a longer exposure, motion matters more, and edges lose sharpness.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "At the end of a clinical rotation shift, you read that the image quality test is done daily. Who does the quality program allow to perform it at the facility?",
        "options": {
          "option:rtg-2026:s-md:aula-02:rt:a": "Anyone on the team who has some free time",
          "option:rtg-2026:s-md:aula-02:rt:b": "Only the mammography unit's manufacturer",
          "option:rtg-2026:s-md:aula-02:rt:c": "The student, since they're learning",
          "option:rtg-2026:s-md:aula-02:rt:d": "Facility staff trained to do it"
        },
        "feedback": {
          "correct": "Frequent tests are left to local staff, usually imaging professionals trained to perform them.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-md:aula-03": {
      "hook": "Finish the sentence: You lift and pull the breast with your hand held...",
      "guided": {
        "prompt": "To bring the breast in without leaving folds on the image, how do you use your hand?",
        "options": {
          "option:rtg-2026:s-md:aula-03:rg:a": "Closed, gripping the tissue firmly",
          "option:rtg-2026:s-md:aula-03:rg:b": "Using your fingertips for precision",
          "option:rtg-2026:s-md:aula-03:rg:c": "Away from the breast: the paddle brings it in",
          "option:rtg-2026:s-md:aula-03:rg:d": "Flat, supporting the whole surface"
        },
        "feedback": {
          "correct": "A flat hand brings the breast in without creating folds, and the support is spread evenly.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "During a simulated CC, you want to see the patient's face to notice any sign of pain. Which side of the breast being imaged do you stand on?",
        "options": {
          "option:rtg-2026:s-md:aula-03:rt:a": "On the medial side of the breast being imaged",
          "option:rtg-2026:s-md:aula-03:rt:b": "Behind the patient, near her back",
          "option:rtg-2026:s-md:aula-03:rt:c": "Always on the left side of the unit",
          "option:rtg-2026:s-md:aula-03:rt:d": "At the control panel, with the paddle already down"
        },
        "feedback": {
          "correct": "From there you keep eye contact without interfering with positioning.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-md:aula-04": {
      "hook": "Finish the sentence: On a CC without the pectoral muscle, MLO minus CC should be no more than...",
      "guided": {
        "prompt": "What is the limit for the difference between the MLO and CC distances taught in this lesson?",
        "options": {
          "option:rtg-2026:s-md:aula-04:rg:a": "0.1 cm",
          "option:rtg-2026:s-md:aula-04:rg:b": "1 cm",
          "option:rtg-2026:s-md:aula-04:rg:c": "3 cm",
          "option:rtg-2026:s-md:aula-04:rg:d": "5 cm"
        },
        "feedback": {
          "correct": "With a difference of up to 1 cm, the comparison shows that CC depth is adequate.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Reviewing simulated images in the lab, you find a skin fold over the axillary area on an MLO. What do you do with this observation?",
        "options": {
          "option:rtg-2026:s-md:aula-04:rt:a": "Ignore it, because the fold is far from the center",
          "option:rtg-2026:s-md:aula-04:rt:b": "Call it a skin lesion on the exercise form",
          "option:rtg-2026:s-md:aula-04:rt:c": "Describe it as a skin fold and take it to the team",
          "option:rtg-2026:s-md:aula-04:rt:d": "Crop the area on screen to make it look cleaner"
        },
        "feedback": {
          "correct": "The fold is a positioning error, and an objective description is what the team needs.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-md:aula-05": {
      "hook": "Finish the sentence: Ordering a supplemental view is the responsibility of the...",
      "guided": {
        "prompt": "Who is responsible for ordering supplemental views and maneuvers?",
        "options": {
          "option:rtg-2026:s-md:aula-05:rg:a": "The radiologist",
          "option:rtg-2026:s-md:aula-05:rg:b": "The student in the simulation",
          "option:rtg-2026:s-md:aula-05:rg:c": "The patient being examined",
          "option:rtg-2026:s-md:aula-05:rg:d": "The facility's medical physicist"
        },
        "feedback": {
          "correct": "That order belongs to the radiologist. Experienced imaging professionals can assist without making the decision.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A coworker says breast ultrasound and MRI also expose the patient to x-rays. How do you correct this?",
        "options": {
          "option:rtg-2026:s-md:aula-05:rt:a": "Only MRI uses x-rays",
          "option:rtg-2026:s-md:aula-05:rt:b": "Neither uses ionizing radiation",
          "option:rtg-2026:s-md:aula-05:rt:c": "Only ultrasound uses x-rays",
          "option:rtg-2026:s-md:aula-05:rt:d": "Both do, at a much lower dose"
        },
        "feedback": {
          "correct": "Ultrasound uses mechanical waves, and MRI uses radiofrequency. Ordering them is still the physician's role.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-md:aula-06": {
      "hook": "Finish the sentence: The phantom is scanned at least once a...",
      "guided": {
        "prompt": "How often, at minimum, does the lesson's reference call for scanning the phantom?",
        "options": {
          "option:rtg-2026:s-md:aula-06:rg:a": "Once a year",
          "option:rtg-2026:s-md:aula-06:rg:b": "Once a quarter",
          "option:rtg-2026:s-md:aula-06:rg:c": "Only after a repair",
          "option:rtg-2026:s-md:aula-06:rg:d": "Once a week"
        },
        "feedback": {
          "correct": "That's the reference minimum, in addition to the check after every repair.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In a simulation, the team orders a forearm scan because a routine site couldn't be measured. Which site does the protocol usually use?",
        "options": {
          "option:rtg-2026:s-md:aula-06:rt:a": "The distal radius on the patient's dominant side",
          "option:rtg-2026:s-md:aula-06:rt:b": "The whole arm, on both sides",
          "option:rtg-2026:s-md:aula-06:rt:c": "The 33% radius on the patient's nondominant side",
          "option:rtg-2026:s-md:aula-06:rt:d": "The hand, on whichever side is more comfortable"
        },
        "feedback": {
          "correct": "The reference uses this site. The decision to measure it rests with the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-md:aula-07": {
      "hook": "Finish the sentence: For the spine scan, the patient's legs rest on the...",
      "guided": {
        "prompt": "In the simulated spine scan, what flattens the pelvis and lower back?",
        "options": {
          "option:rtg-2026:s-md:aula-07:rg:a": "Holding the breath for a while",
          "option:rtg-2026:s-md:aula-07:rg:b": "Turning the patient's feet inward",
          "option:rtg-2026:s-md:aula-07:rg:c": "Resting the legs on the padded block",
          "option:rtg-2026:s-md:aula-07:rg:d": "Having the patient lie on their side"
        },
        "feedback": {
          "correct": "Legs raised on the block flatten the pelvis and lower back.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Before the exam, Mr. Alberto mentions he had spine surgery years ago. The order doesn't mention it. What do you do in the simulation?",
        "options": {
          "option:rtg-2026:s-md:aula-07:rt:a": "Document what he said and tell the team",
          "option:rtg-2026:s-md:aula-07:rt:b": "Switch the site on your own",
          "option:rtg-2026:s-md:aula-07:rt:c": "Continue and let the report catch it",
          "option:rtg-2026:s-md:aula-07:rt:d": "Cancel the exam and tell them later"
        },
        "feedback": {
          "correct": "Spine surgery can limit the exam. His report needs to reach the team before you continue.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:s-md:aula-08": {
      "hook": "Finish the sentence: When I have a question about the case, I describe what I saw and...",
      "guided": {
        "prompt": "In a simulation, you can't explain what you observed. What's the final step?",
        "options": {
          "option:rtg-2026:s-md:aula-08:rg:a": "I decide on the next exam",
          "option:rtg-2026:s-md:aula-08:rg:b": "I take the question to the team",
          "option:rtg-2026:s-md:aula-08:rg:c": "I share my doubt with the patient",
          "option:rtg-2026:s-md:aula-08:rg:d": "I leave it undocumented"
        },
        "feedback": {
          "correct": "Describing it and taking it to the team closes the case, without giving an opinion on what it means.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In a simulated bone densitometry exam, one of the acquired sites has no technical validity because of an artifact. What does the lesson's reference require for the report?",
        "options": {
          "option:rtg-2026:s-md:aula-08:rt:a": "Report the site's value, even with the artifact",
          "option:rtg-2026:s-md:aula-08:rt:b": "Leave out the artifact and keep the site's value",
          "option:rtg-2026:s-md:aula-08:rt:c": "Calculate the value from the average of other sites",
          "option:rtg-2026:s-md:aula-08:rt:d": "Don't report that site, and state why"
        },
        "feedback": {
          "correct": "The invalid site is left out and the reason is given. What you saw goes to the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
