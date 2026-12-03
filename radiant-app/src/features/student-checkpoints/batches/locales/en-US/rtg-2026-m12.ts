// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M12_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m12",
  "unitId": "unit:rtg-2026:m12",
  "contentVersion": "rtg-2026-m12-v1",
  "locale": "en-US",
  "materialSha256": "6fd9fa9912368d62702e5ae79bb8d60c32d16365eaf7f88a9c718f26c4b53fb1",
  "presentation": {
    "title": "Mammography and Bone Densitometry",
    "description": "Explore breast anatomy, patient communication, mammography equipment, CC and MLO coverage, documentation, and bone densitometry basics. Learn when to call the team and leave diagnosis to the physician.",
    "unitTitle": "Mammography and Bone Densitometry",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Mammography and Bone Densitometry."
    }
  },
  "activities": {
    "activity:rtg-2026:m12:aula-01": {
      "step:rtg-2026:m12:aula-01:abertura": {
        "kind": "presentation",
        "title": "Breast Anatomy and Patient Communication",
        "body": "Today you'll connect breast anatomy to the exam and explain the procedure respectfully before positioning the patient.",
        "dialogue": {
          "setting": "Mammography room in the simulation lab",
          "lines": [
            {
              "text": "This is my first mammogram. I heard it squeezes pretty hard. Will it hurt a lot?",
              "name": "Ms. Marta"
            },
            {
              "text": "You'll feel pressure. I'll explain each step before I touch you, and you can ask me anything."
            },
            {
              "text": "Before positioning, ask yourself two things. What's inside the breast, and what does this patient need to hear from you?"
            }
          ]
        }
      },
      "step:rtg-2026:m12:aula-01:conceito": {
        "kind": "presentation",
        "title": "Breast Anatomy and the Person in Front of You",
        "body": "Each breast has 15 to 20 lobes divided into lobules and linked to the nipple by ducts. Fat surrounds the glandular tissue and gives the breast volume and shape. Ligaments anchor it to the chest wall over the pectoralis major muscle. Describe the region by its four quadrants, central area, and extension toward the axilla. Start by introducing yourself and verifying the patient's identity. Explain the exam and compression, listen to what the patient tells you, ask permission before touching, and agree on how they'll tell you if it hurts. Compression should be firm and tolerable.",
        "keyPoints": [
          "Glandular tissue (lobes, lobules, and ducts), fat, and ligaments sit over the pectoralis major.",
          "Breast tissue extends toward the axilla.",
          "Explain, listen, ask permission, and agree on how the patient will report pain."
        ]
      },
      "interaction:rtg-2026:m12:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the geometry and image quality unit, you saw what motion does to an image. What helps prevent motion blur before exposure?",
        "help": "Think about what happens before the exposure starts.",
        "feedback": {
          "correct": "Patients can cooperate more easily when they know what's coming. In mammography, that conversation starts before positioning.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the geometry and image quality unit, you saw what motion does to an image. What helps prevent motion blur before exposure?",
        "options": {
          "option:rtg-2026:m12:aula-01:i1:a": {
            "label": "Increase the screen brightness after acquisition",
            "explanation": "Brightness changes the display. The motion blur is already in the image."
          },
          "option:rtg-2026:m12:aula-01:i1:b": {
            "label": "Explain the exam and ask the patient to hold still",
            "explanation": "Patients can cooperate more easily when they know what's coming. In mammography, that conversation starts before positioning."
          },
          "option:rtg-2026:m12:aula-01:i1:c": {
            "label": "Crop the image to the part that looks sharpest",
            "explanation": "Cropping only hides part of the image. Motion needs to be addressed before exposure."
          },
          "option:rtg-2026:m12:aula-01:i1:d": {
            "label": "Repeat the exposure without telling the team",
            "explanation": "A repeat is another exposure and requires the team's input. Think about what you can do before exposure."
          }
        }
      },
      "interaction:rtg-2026:m12:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each breast structure with what it is or what it does.",
        "help": "For each structure, ask what it produces, carries, shapes, or supports.",
        "feedback": {
          "correct": "You identified the glandular tissue, the route to the nipple, the tissue that gives the breast its shape, and the muscle behind it. The exam needs to show the whole region.",
          "incorrect": "Some structures are paired with the wrong jobs. Lobes produce milk, ducts carry it, and the pectoralis major lies behind the breast."
        },
        "prompt": "Match each breast structure with what it is or what it does.",
        "pairs": {
          "pair:rtg-2026:m12:aula-01:i2:1": {
            "left": "Lobes and lobules",
            "right": "Glandular tissue where milk is produced"
          },
          "pair:rtg-2026:m12:aula-01:i2:2": {
            "left": "Ducts",
            "right": "Narrow tubes that lead to the nipple"
          },
          "pair:rtg-2026:m12:aula-01:i2:3": {
            "left": "Fat",
            "right": "Surrounds the glandular tissue and gives volume and shape"
          },
          "pair:rtg-2026:m12:aula-01:i2:4": {
            "left": "Pectoralis major muscle",
            "right": "Lies behind the breast, on the chest wall"
          }
        }
      },
      "interaction:rtg-2026:m12:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the steps for welcoming a patient before mammography positioning in the order taught here.",
        "help": "What does the patient need to know before anyone touches them?",
        "feedback": {
          "correct": "Before being touched, the patient knows who you are, what will happen, and how to tell you if it hurts. Then you can start positioning.",
          "incorrect": "A step involving touch came before explaining or listening. Review the order. Start with who you are and what you'll do."
        },
        "prompt": "Put the steps for welcoming a patient before mammography positioning in the order taught here.",
        "items": {
          "item:rtg-2026:m12:aula-01:i3:4": "Ask permission before touching the patient",
          "item:rtg-2026:m12:aula-01:i3:2": "Explain the exam and the compression",
          "item:rtg-2026:m12:aula-01:i3:3": "Listen to what the patient has to tell you",
          "item:rtg-2026:m12:aula-01:i3:1": "Introduce yourself and verify the patient's identity",
          "item:rtg-2026:m12:aula-01:i3:5": "Agree on how the patient will report pain"
        }
      },
      "interaction:rtg-2026:m12:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What should you do now?",
        "help": "What did the patient just tell you that wasn't in the order?",
        "feedback": {
          "correct": "Possible pregnancy and a new symptom need the team's review before exposure. Running late doesn't change that.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What should you do now?",
        "context": "In the simulation, Ms. Marta says while getting ready that she might be pregnant and felt a lump in her left breast a month ago. The order is for a routine exam. The mammography unit is ready and the schedule is running late.",
        "options": {
          "option:rtg-2026:m12:aula-01:i4:a": {
            "label": "Continue the exam and tell the team afterward",
            "explanation": "Waiting until afterward means the team won't have the information before exposure, when it matters. Think about how to handle something the patient just reported."
          },
          "option:rtg-2026:m12:aula-01:i4:b": {
            "label": "Tell her that a lump like this usually isn't anything serious",
            "explanation": "That's a clinical judgment outside your role. Document what she said and pass it along to the team."
          },
          "option:rtg-2026:m12:aula-01:i4:c": {
            "label": "Pause, document what she reported, and tell the team before exposure",
            "explanation": "Possible pregnancy and a new symptom need the team's review before exposure. Running late doesn't change that."
          },
          "option:rtg-2026:m12:aula-01:i4:d": {
            "label": "Switch to another exam that you think is a better choice",
            "explanation": "The ordering provider and medical team decide which exam to perform. Review your role here."
          }
        }
      },
      "interaction:rtg-2026:m12:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Duda says the breast ends at the edge you see from the outside. Based on this lesson, what other region contains breast tissue and needs to be considered during the exam?",
        "help": "Recall the four quadrants, the central area, and one more part of the region.",
        "feedback": {
          "correct": "Breast tissue extends toward the axilla. One routine view is designed to include that area.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Duda says the breast ends at the edge you see from the outside. Based on this lesson, what other region contains breast tissue and needs to be considered during the exam?",
        "options": {
          "option:rtg-2026:m12:aula-01:i5:a": {
            "label": "The extension of the breast toward the axilla",
            "explanation": "Breast tissue extends toward the axilla. One routine view is designed to include that area."
          },
          "option:rtg-2026:m12:aula-01:i5:b": {
            "label": "The arm muscle, which is part of the gland",
            "explanation": "Arm muscle isn't breast tissue. Review where the gland extends."
          },
          "option:rtg-2026:m12:aula-01:i5:c": {
            "label": "The skin on the back, where the ducts are located",
            "explanation": "The ducts are inside the breast and lead to the nipple. Review the anatomy of the region."
          },
          "option:rtg-2026:m12:aula-01:i5:d": {
            "label": "The central area, which has no breast tissue",
            "explanation": "The central area includes the nipple and areola and is part of the breast. The question asks what lies beyond the visible edge."
          }
        }
      },
      "step:rtg-2026:m12:aula-01:fecho": {
        "kind": "presentation",
        "title": "Anatomy and Respectful Care",
        "body": "You can name the breast structures, describe what lies behind them and how far they extend, and welcome the patient in the right order. Document what the patient tells you and pass it along to the team.",
        "dialogue": {
          "lines": [
            {
              "text": "A patient who knows what to expect can often tolerate compression better. Good care supports image quality."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m12:aula-02": {
      "step:rtg-2026:m12:aula-02:abertura": {
        "kind": "presentation",
        "title": "The Mammography Imaging Chain",
        "body": "Today you'll explain what each part of the mammography unit does and what to check before the first patient.",
        "dialogue": {
          "setting": "Mammography room before the first appointment",
          "lines": [
            {
              "text": "It looks like a regular x-ray machine, just smaller. Why don't we use the one in the next room?"
            },
            {
              "text": "The breast is soft tissue, and the differences between its parts are subtle. Every part of this system is designed with that in mind."
            },
            {
              "text": "What do you check on the unit before your first patient of the day?"
            }
          ]
        }
      },
      "step:rtg-2026:m12:aula-02:conceito": {
        "kind": "presentation",
        "title": "A System Designed for the Breast",
        "body": "Mammography uses a dedicated x-ray tube with a low-energy beam to show small differences in soft tissue. The beam passes through the compression paddle and breast, then through the grid, which blocks scatter radiation, and reaches the detector. Compression thins and spreads out the tissue and holds it still. That means less overlap, blur, and dose. Automatic exposure control (AEC) adjusts technique for breast thickness and composition. Before seeing patients, follow protocol. Check that the paddle is intact and secure, the grid is in place, the force indicator works, and the daily image check is current. Stop and report anything unexpected.",
        "keyPoints": [
          "The beam path runs from the tube through the paddle, breast, and grid to the detector.",
          "Compression reduces tissue overlap, blur, and dose.",
          "If equipment has a defect, stop and tell the team."
        ]
      },
      "interaction:rtg-2026:m12:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: You learned in the field size and collimation lesson that some radiation scatters in the body. What does scatter radiation do to the image?",
        "help": "Picture a haze over the image. What does it hide?",
        "feedback": {
          "correct": "Scatter adds a haze that reduces contrast. That matters in breast imaging, where tissue differences are already subtle.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "You learned in the field size and collimation lesson that some radiation scatters in the body. What does scatter radiation do to the image?",
        "options": {
          "option:rtg-2026:m12:aula-02:i1:a": {
            "label": "Makes the thinnest edges appear sharper",
            "explanation": "Scatter doesn't sharpen edges. It reaches the detector where it doesn't belong and degrades the image."
          },
          "option:rtg-2026:m12:aula-02:i1:b": {
            "label": "Magnifies the image on the detector",
            "explanation": "Magnification depends on the distances between the source, object, and detector. Review what scatter does."
          },
          "option:rtg-2026:m12:aula-02:i1:c": {
            "label": "Corrects for movement by the patient",
            "explanation": "Scatter can't correct motion. Think about what it does to the differences between shades."
          },
          "option:rtg-2026:m12:aula-02:i1:d": {
            "label": "Reduces contrast between the structures",
            "explanation": "Scatter adds a haze that reduces contrast. That matters in breast imaging, where tissue differences are already subtle."
          }
        }
      },
      "interaction:rtg-2026:m12:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each part of the mammography unit to the main job described in this lesson.",
        "help": "Follow the beam. Which part produces, compresses, blocks, or adjusts?",
        "feedback": {
          "correct": "Each part addresses a different challenge: low contrast, uneven thickness, scatter, or differences from one patient to another.",
          "incorrect": "Some jobs are matched to the wrong part. Review which part produces the beam, compresses the breast, blocks scatter, and adjusts technique."
        },
        "prompt": "Match each part of the mammography unit to the main job described in this lesson.",
        "pairs": {
          "pair:rtg-2026:m12:aula-02:i2:1": {
            "left": "X-ray tube",
            "right": "Produces the low-energy beam"
          },
          "pair:rtg-2026:m12:aula-02:i2:2": {
            "left": "Compression paddle",
            "right": "Reduces breast thickness and holds the breast still"
          },
          "pair:rtg-2026:m12:aula-02:i2:3": {
            "left": "Antiscatter grid",
            "right": "Blocks scatter radiation"
          },
          "pair:rtg-2026:m12:aula-02:i2:4": {
            "left": "Automatic exposure control",
            "right": "Adjusts technique for thickness and composition"
          }
        }
      },
      "interaction:rtg-2026:m12:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the steps in the order taught here, following the beam from the tube to the image.",
        "help": "What sits above the breast, and what sits below it?",
        "feedback": {
          "correct": "Knowing the beam path helps you locate a problem before, within, or after the breast.",
          "incorrect": "A step is out of order. The paddle sits between the tube and the breast. The grid sits between the breast and the detector."
        },
        "prompt": "Put the steps in the order taught here, following the beam from the tube to the image.",
        "items": {
          "item:rtg-2026:m12:aula-02:i3:1": "The tube produces the low-energy beam",
          "item:rtg-2026:m12:aula-02:i3:5": "The detector captures the image",
          "item:rtg-2026:m12:aula-02:i3:2": "The beam passes through the compression paddle",
          "item:rtg-2026:m12:aula-02:i3:4": "The grid blocks scatter radiation",
          "item:rtg-2026:m12:aula-02:i3:3": "The beam passes through the compressed breast"
        }
      },
      "interaction:rtg-2026:m12:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What's the appropriate action?",
        "help": "The damaged part touches the patient. What does the lesson say to do when you find a problem?",
        "feedback": {
          "correct": "A damaged or loose paddle makes the unit unsuitable for use. Stop and report it. The team decides how to handle the schedule.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What's the appropriate action?",
        "context": "At the start of your shift in the simulation, you fit the compression paddle and notice a crack near the edge. It still locks onto the rail, but it wobbles a little. The first patient is already in the waiting room.",
        "options": {
          "option:rtg-2026:m12:aula-02:i4:a": {
            "label": "Take the unit out of use and tell the team",
            "explanation": "A damaged or loose paddle makes the unit unsuitable for use. Stop and report it. The team decides how to handle the schedule."
          },
          "option:rtg-2026:m12:aula-02:i4:b": {
            "label": "Use it anyway and apply less compression force",
            "explanation": "Using less force won't fix the paddle and would make the image worse. The defect is still there."
          },
          "option:rtg-2026:m12:aula-02:i4:c": {
            "label": "Tape it in place and tell the team later",
            "explanation": "Making up a fix for a part that compresses the breast puts the patient at risk. Reporting it later doesn't undo the exam. Review what to do when something is wrong."
          },
          "option:rtg-2026:m12:aula-02:i4:d": {
            "label": "See the patient without a paddle, using only the support",
            "explanation": "Compression is necessary for adequate mammography. Review the rule for faulty equipment."
          }
        }
      },
      "interaction:rtg-2026:m12:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Two breasts have very different thicknesses after compression. The exposure technique changes between them without anyone entering values. Which part of the system made that adjustment?",
        "help": "Separate the parts that act on the beam or breast from the system that controls exposure.",
        "feedback": {
          "correct": "It uses breast thickness and composition to adjust technique. It needs to work before you see patients.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Two breasts have very different thicknesses after compression. The exposure technique changes between them without anyone entering values. Which part of the system made that adjustment?",
        "options": {
          "option:rtg-2026:m12:aula-02:i5:a": {
            "label": "The antiscatter grid beneath the breast support",
            "explanation": "The grid blocks scatter. It doesn't select the exposure technique."
          },
          "option:rtg-2026:m12:aula-02:i5:b": {
            "label": "The compression paddle on its own",
            "explanation": "The paddle compresses the breast and provides a thickness reading. A different system adjusts the technique."
          },
          "option:rtg-2026:m12:aula-02:i5:c": {
            "label": "The automatic exposure control system",
            "explanation": "It uses breast thickness and composition to adjust technique. It needs to work before you see patients."
          },
          "option:rtg-2026:m12:aula-02:i5:d": {
            "label": "The monitor in the reading room",
            "explanation": "The monitor shows the finished image. Think about what acts before and during exposure."
          }
        }
      },
      "step:rtg-2026:m12:aula-02:fecho": {
        "kind": "presentation",
        "title": "From Tube to Detector",
        "body": "You can trace the beam from the tube to the detector, explain why the breast is compressed, describe what the grid and AEC do, and name the checks before the first patient. Report a defect as soon as you find it.",
        "dialogue": {
          "lines": [
            {
              "text": "A cracked paddle is enough to stop using the room and call the team."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m12:aula-03": {
      "step:rtg-2026:m12:aula-03:abertura": {
        "kind": "presentation",
        "title": "Positioning and Coverage",
        "body": "Today you'll use a description of a mammogram to check coverage on CC and MLO views.",
        "dialogue": {
          "setting": "Image review station in the simulation lab",
          "lines": [
            {
              "text": "There are no images on the screen today. I'll describe each mammogram, and you tell me which criteria it meets."
            },
            {
              "text": "Two views per breast, right? One straight down and one at an angle."
            },
            {
              "text": "Craniocaudal and mediolateral oblique. What does each view need to show to include the whole breast?"
            }
          ]
        }
      },
      "step:rtg-2026:m12:aula-03:conceito": {
        "kind": "presentation",
        "title": "Two Views to Cover the Entire Breast",
        "body": "In the craniocaudal (CC) view, the beam travels downward. The nipple is in profile and points forward, the medial and lateral tissue are included, and fat behind the gland shows that posterior tissue is included. In the angled mediolateral oblique (MLO) view, the pectoral muscle reaches at least to nipple level, the axilla and inframammary fold (the crease under the breast) are visible, and the nipple is in profile. The tissue depth measured back from the nipple should differ by no more than 1 cm between views. You check the technical criteria. The physician interprets findings.",
        "keyPoints": [
          "CC shows the nipple in profile, the medial and lateral tissue, and posterior fat.",
          "MLO shows the pectoral muscle to nipple level, the axilla, and the inframammary fold.",
          "Tissue depth differs by no more than 1 cm between CC and MLO."
        ]
      },
      "interaction:rtg-2026:m12:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the first lesson, you learned how far breast tissue extends. What region beyond the visible edge does the oblique view need to include?",
        "help": "Review the first lesson. Beyond the quadrants and central area, which way does the gland extend?",
        "feedback": {
          "correct": "The MLO angle brings this region and the pectoral muscle into the image.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the first lesson, you learned how far breast tissue extends. What region beyond the visible edge does the oblique view need to include?",
        "options": {
          "option:rtg-2026:m12:aula-03:i1:a": {
            "label": "The extension of the breast toward the axilla",
            "explanation": "The MLO angle brings this region and the pectoral muscle into the image."
          },
          "option:rtg-2026:m12:aula-03:i1:b": {
            "label": "The shoulder and the upper part of the arm",
            "explanation": "The shoulder and arm don't contain breast tissue. Review what the first lesson says about the region."
          },
          "option:rtg-2026:m12:aula-03:i1:c": {
            "label": "The upper part of the abdomen",
            "explanation": "The abdomen lies below the inframammary fold, outside the breast."
          },
          "option:rtg-2026:m12:aula-03:i1:d": {
            "label": "The region between the shoulder blades",
            "explanation": "The shoulder blades are in the back. Review which direction the gland extends."
          }
        }
      },
      "interaction:rtg-2026:m12:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Lia describes four images. Match each description with the technical criterion it misses.",
        "help": "In each description, look for the anatomical landmark it mentions.",
        "feedback": {
          "correct": "You named each positioning problem without saying anything about disease. That's how to describe a technical issue.",
          "incorrect": "Some descriptions are matched to the wrong criteria. The nipple, pectoral muscle, inframammary fold, and tissue depth are four distinct checks."
        },
        "prompt": "Lia describes four images. Match each description with the technical criterion it misses.",
        "pairs": {
          "pair:rtg-2026:m12:aula-03:i2:1": {
            "left": "Nipple points sideways on the CC view",
            "right": "Nipple in profile and pointing forward"
          },
          "pair:rtg-2026:m12:aula-03:i2:2": {
            "left": "Pectoral muscle ends above the nipple on the MLO view",
            "right": "Extent of the pectoral muscle"
          },
          "pair:rtg-2026:m12:aula-03:i2:3": {
            "left": "Crease under the breast is cut off on the MLO view",
            "right": "Inclusion of the inframammary fold"
          },
          "pair:rtg-2026:m12:aula-03:i2:4": {
            "left": "CC shows 2 cm less tissue depth than MLO",
            "right": "Maximum difference of 1 cm between views"
          }
        }
      },
      "interaction:rtg-2026:m12:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which technical criteria does this view fail to meet?",
        "help": "Compare the description with the MLO checklist, one landmark at a time.",
        "feedback": {
          "correct": "The pectoral muscle should reach nipple level, and the crease under the breast should be visible. Both coverage criteria are missing.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which technical criteria does this view fail to meet?",
        "context": "Lia describes an MLO view of a simulated patient's right breast. The pectoral muscle appears at the top and ends well above nipple level. The nipple is in profile. The crease under the breast isn't visible.",
        "options": {
          "option:rtg-2026:m12:aula-03:i3:a": {
            "label": "Nipple in profile and posterior fat included in the image",
            "explanation": "The nipple is in profile. Posterior fat is a criterion you learned for the CC view. Review the description."
          },
          "option:rtg-2026:m12:aula-03:i3:b": {
            "label": "Extent of the pectoral muscle and inclusion of the inframammary fold",
            "explanation": "The pectoral muscle should reach nipple level, and the crease under the breast should be visible. Both coverage criteria are missing."
          },
          "option:rtg-2026:m12:aula-03:i3:c": {
            "label": "Only the nipple criterion because it should point sideways",
            "explanation": "The nipple is in profile as expected in the MLO view. Check the other landmarks."
          },
          "option:rtg-2026:m12:aula-03:i3:d": {
            "label": "None because an MLO view doesn't need to show the pectoral muscle",
            "explanation": "The pectoral muscle is a key landmark on the MLO view. Review this lesson's criteria."
          }
        }
      },
      "interaction:rtg-2026:m12:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do before you answer her?",
        "help": "There's a technical problem and a report of pain. Who needs to know about both before another exposure?",
        "feedback": {
          "correct": "Describe what was missing and report her pain. Decide with the team whether and how to repeat. Explain the technical step honestly to the patient.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do before you answer her?",
        "context": "In the simulation, the CC view of Ms. Rita's left breast shows the nipple in profile, but the lateral breast tissue is outside the image. She says compression hurt and asks if the exam is over. Caio is in the next room.",
        "options": {
          "option:rtg-2026:m12:aula-03:i4:a": {
            "label": "Repeat immediately with more force without telling anyone",
            "explanation": "A repeat is another exposure, and using more force disregards her pain. That decision needs the team's input."
          },
          "option:rtg-2026:m12:aula-03:i4:b": {
            "label": "Send the image as it is without telling anyone",
            "explanation": "If you don't report the coverage issue, the physician won't know that some tissue was left out."
          },
          "option:rtg-2026:m12:aula-03:i4:c": {
            "label": "Tell her that the image showed an abnormality",
            "explanation": "Calling it an abnormality sounds like a result and may worry her. It's a technical issue. The physician discusses results."
          },
          "option:rtg-2026:m12:aula-03:i4:d": {
            "label": "Describe the missed criterion and decide what to do with Caio",
            "explanation": "Describe what was missing and report her pain. Decide with the team whether and how to repeat. Explain the technical step honestly to the patient."
          }
        }
      },
      "interaction:rtg-2026:m12:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Another department's positioning audit lists the tissue depth measured back from the nipple as 10 cm on the MLO view and 8.5 cm on the CC view. What does this comparison suggest?",
        "help": "Calculate the difference and compare it with the limit from the lesson.",
        "feedback": {
          "correct": "The difference exceeds 1 cm, and the CC shows less depth. Describe that technical issue and take it to the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Another department's positioning audit lists the tissue depth measured back from the nipple as 10 cm on the MLO view and 8.5 cm on the CC view. What does this comparison suggest?",
        "options": {
          "option:rtg-2026:m12:aula-03:i5:a": {
            "label": "The MLO view magnified the breast more than it should",
            "explanation": "The rule compares coverage. Review the limit on the difference between the two views."
          },
          "option:rtg-2026:m12:aula-03:i5:b": {
            "label": "Both views are within the acceptable difference",
            "explanation": "The difference is 1.5 cm. Check the limit you learned."
          },
          "option:rtg-2026:m12:aula-03:i5:c": {
            "label": "The CC view may have missed some posterior tissue",
            "explanation": "The difference exceeds 1 cm, and the CC shows less depth. Describe that technical issue and take it to the team."
          },
          "option:rtg-2026:m12:aula-03:i5:d": {
            "label": "The breast changed size between the two images",
            "explanation": "The breast is the same. What changes is how much tissue each image includes."
          }
        }
      },
      "step:rtg-2026:m12:aula-03:fecho": {
        "kind": "presentation",
        "title": "Describing Coverage",
        "body": "You can use a description of a CC or MLO view to check nipple position, the pectoral muscle, the inframammary fold, posterior fat, and the 1 cm rule. Once you've named the missed criterion, decide with the team whether to repeat the view.",
        "dialogue": {
          "lines": [
            {
              "text": "You describe the positioning. The physician explains what the image means for the patient."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m12:aula-04": {
      "step:rtg-2026:m12:aula-04:abertura": {
        "kind": "presentation",
        "title": "Quality and Documentation",
        "body": "Today you'll decide when to correct a technical mammography issue, document it, or call the team.",
        "dialogue": {
          "setting": "Image review station in the teaching clinic",
          "lines": [
            {
              "text": "Before I look at today's images, I ask the patient if they used deodorant, powder, or lotion."
            },
            {
              "text": "What if something shows up that I can't explain? Am I supposed to tell the patient what it is?"
            },
            {
              "text": "Good question. What can you check, and who can answer the rest?"
            }
          ]
        }
      },
      "step:rtg-2026:m12:aula-04:conceito": {
        "kind": "presentation",
        "title": "Check Technique and Report Findings to the Team",
        "body": "Ask three questions. Do the patient, side, and view match? Is there an artifact or technical issue, such as deodorant, powder, or lotion on the skin, a skin fold, motion blur, or incomplete coverage? What needs documenting, including patient reports, compression tolerance, or exam limitations? If the technical cause is clear, discuss it with the team before a repeat, which means another exposure. If identification doesn't match or you can't explain something, stop, describe it, and ask for help. The physician interprets the image and gives the patient the results.",
        "keyPoints": [
          "Check identification, artifacts or technical issues, and documentation.",
          "A repeat is another exposure. Make the decision with the team.",
          "The physician's report explains what the image shows."
        ]
      },
      "interaction:rtg-2026:m12:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the previous lesson, you checked coverage criteria. What type of issue is a missing inframammary fold on an MLO view?",
        "help": "Does the fold fail to show because of the breast itself or how it was positioned?",
        "feedback": {
          "correct": "This is a coverage issue. Part of the breast is missing from the image. Name the problem and tell the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the previous lesson, you checked coverage criteria. What type of issue is a missing inframammary fold on an MLO view?",
        "options": {
          "option:rtg-2026:m12:aula-04:i1:a": {
            "label": "A finding you should explain to the patient",
            "explanation": "A missing landmark is a technical issue. Interpreting the image for the patient is outside your role."
          },
          "option:rtg-2026:m12:aula-04:i1:b": {
            "label": "A permanent defect in the detector",
            "explanation": "The detector captured what was positioned. The problem occurred earlier."
          },
          "option:rtg-2026:m12:aula-04:i1:c": {
            "label": "A technical problem with positioning",
            "explanation": "This is a coverage issue. Part of the breast is missing from the image. Name the problem and tell the team."
          },
          "option:rtg-2026:m12:aula-04:i1:d": {
            "label": "An unimportant variation in breast anatomy",
            "explanation": "An unmet criterion matters because tissue may be missing. Review the MLO checklist."
          }
        }
      },
      "interaction:rtg-2026:m12:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each situation with the first technical question it raises.",
        "help": "For each example, think about what could have happened in the room during the exam.",
        "feedback": {
          "correct": "You started with the simplest technical cause in each case. If that doesn't explain what you saw, describe it and ask for help.",
          "incorrect": "Some questions don't explain the situations they're paired with. Review skin residue, motion, skin folds, and identification."
        },
        "prompt": "Match each situation with the first technical question it raises.",
        "pairs": {
          "pair:rtg-2026:m12:aula-04:i2:1": {
            "left": "Specks near the axilla on both breast images",
            "right": "Did the patient use deodorant, powder, or lotion?"
          },
          "pair:rtg-2026:m12:aula-04:i2:2": {
            "left": "Edges are blurred across the image",
            "right": "Did the patient move during the exposure?"
          },
          "pair:rtg-2026:m12:aula-04:i2:3": {
            "left": "A line of skin overlaps breast tissue",
            "right": "Did a skin fold get caught under the paddle?"
          },
          "pair:rtg-2026:m12:aula-04:i2:4": {
            "left": "Side marker doesn't match the order",
            "right": "Does the identification match the patient and order?"
          }
        }
      },
      "interaction:rtg-2026:m12:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the mammogram checks in the order taught here before the image goes to the physician.",
        "help": "Checking image quality doesn't help if the image is assigned to the wrong patient.",
        "feedback": {
          "correct": "First check whose image it is, then how it turned out, then what needs documenting. After that, the team decides.",
          "incorrect": "A step came before identification or after the decision. Review the three questions in their original order."
        },
        "prompt": "Put the mammogram checks in the order taught here before the image goes to the physician.",
        "items": {
          "item:rtg-2026:m12:aula-04:i3:2": "Look for artifacts and technical issues",
          "item:rtg-2026:m12:aula-04:i3:1": "Verify the patient, side, and view",
          "item:rtg-2026:m12:aula-04:i3:3": "Identify what needs to be documented",
          "item:rtg-2026:m12:aula-04:i3:4": "Take issues that need correction or support to the team"
        }
      },
      "interaction:rtg-2026:m12:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which response stays within your role?",
        "help": "She's asking about the results. Does answering that fall within your role?",
        "feedback": {
          "correct": "You tell the patient who interprets the images and how she'll get the results. Describe what you noticed to the team without offering an interpretation.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which response stays within your role?",
        "context": "In the simulation, you finish Ms. Celia's four views. One image has an area you can't explain. She sees you looking at it and asks, 'Did something show up? You can tell me. I can handle it.'",
        "options": {
          "option:rtg-2026:m12:aula-04:i4:a": {
            "label": "Say that a suspicious area appeared on one of the images",
            "explanation": "That amounts to interpreting the image for the patient. You can't tell what it means, and interpreting it is outside your role."
          },
          "option:rtg-2026:m12:aula-04:i4:b": {
            "label": "Say the physician reviews the images and gives the results",
            "explanation": "You tell the patient who interprets the images and how she'll get the results. Describe what you noticed to the team without offering an interpretation."
          },
          "option:rtg-2026:m12:aula-04:i4:c": {
            "label": "Say the image looks completely normal to calm her down",
            "explanation": "An assurance you can't give still amounts to reporting a result. Review where your role ends."
          },
          "option:rtg-2026:m12:aula-04:i4:d": {
            "label": "Show her the screen and ask what she thinks",
            "explanation": "Showing the image without a medical interpretation can increase her anxiety. Remember who can answer her question."
          }
        }
      },
      "interaction:rtg-2026:m12:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Ms. Ana couldn't tolerate full compression of the right breast even with breaks. The team decided to use the image they acquired. What should the physician receive with that image?",
        "help": "What can't the physician tell just by looking at the image?",
        "feedback": {
          "correct": "The reader needs to know that the pain the patient reported limited compression. Document that information.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Ms. Ana couldn't tolerate full compression of the right breast even with breaks. The team decided to use the image they acquired. What should the physician receive with that image?",
        "options": {
          "option:rtg-2026:m12:aula-04:i5:a": {
            "label": "Nothing because the image speaks for itself",
            "explanation": "The image doesn't explain why the breast was less compressed. Without documentation, the physician won't know the reason for the limitation."
          },
          "option:rtg-2026:m12:aula-04:i5:b": {
            "label": "An apology in the patient's chart",
            "explanation": "The record gives technical information about how the exam was done. An apology wouldn't provide that information."
          },
          "option:rtg-2026:m12:aula-04:i5:c": {
            "label": "Your personal opinion about what the image shows",
            "explanation": "Interpreting a finding is outside your role. Think about what belongs in the record."
          },
          "option:rtg-2026:m12:aula-04:i5:d": {
            "label": "Documentation of the limitation and the reason reported",
            "explanation": "The reader needs to know that the pain the patient reported limited compression. Document that information."
          }
        }
      },
      "step:rtg-2026:m12:aula-04:fecho": {
        "kind": "presentation",
        "title": "Correct, Document, or Call the Team",
        "body": "You can check identification and distinguish technical issues from findings. Recognize artifacts and coverage problems, document patient reports and exam limitations, and take anything that needs correction to the team. The physician explains the image to the patient.",
        "dialogue": {
          "lines": [
            {
              "text": "Good documentation can prevent repeats. It tells the physician what the image alone can't."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m12:aula-05": {
      "step:rtg-2026:m12:aula-05:abertura": {
        "kind": "presentation",
        "title": "Bone Densitometry Basics",
        "body": "Today you'll connect what bone densitometry measures to the positioning and preparation that make the measurement reliable.",
        "dialogue": {
          "setting": "Bone densitometry room in the teaching clinic",
          "lines": [
            {
              "text": "I'm here to have my bones measured. Is it like a spine x-ray?",
              "name": "Mr. Jorge"
            },
            {
              "text": "The machines look similar. Here we're taking a measurement, and it depends on how you're positioned on the table."
            },
            {
              "text": "If the exam gives you a number, what could affect that number?"
            }
          ]
        }
      },
      "step:rtg-2026:m12:aula-05:conceito": {
        "kind": "presentation",
        "title": "Positioning Shapes the Measurement",
        "body": "Bone densitometry uses dual-energy x-ray absorptiometry (DXA, also called DEXA). Bone and soft tissue absorb the two low-dose x-ray energies differently. The system subtracts the soft-tissue contribution to estimate bone mineral density. Common sites are the lumbar spine (L1 through L4) and proximal femur. A block raises the legs to flatten the pelvis and lower back for the spine scan. A foot support turns the foot inward for the femur scan. Metal on clothing, movement, and inconsistent positioning affect the measurement. Remove metal, limit motion, and use the same scanner for follow-up. The physician interprets the result.",
        "keyPoints": [
          "Two energy levels distinguish bone from soft tissue.",
          "Support the legs on a block for the lumbar spine. Turn the foot inward for the femur.",
          "Metal, motion, and positioning outside the standard can alter the measurement."
        ]
      },
      "interaction:rtg-2026:m12:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the preparation and contrast unit, you checked what the patient did before the exam. Mr. Jorge says he had a barium exam three days ago. What do you do with that information?",
        "help": "The team doesn't have this information yet. What did you do in this situation in the contrast unit?",
        "feedback": {
          "correct": "Recent contrast can affect the measurement. The team decides whether to wait before doing the DXA scan.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the preparation and contrast unit, you checked what the patient did before the exam. Mr. Jorge says he had a barium exam three days ago. What do you do with that information?",
        "options": {
          "option:rtg-2026:m12:aula-05:i1:a": {
            "label": "Ignore it because barium doesn't show up on x-rays",
            "explanation": "Barium does show up on x-rays. It can overlap the area being measured, so the team needs to know."
          },
          "option:rtg-2026:m12:aula-05:i1:b": {
            "label": "Document it and tell the team before starting",
            "explanation": "Recent contrast can affect the measurement. The team decides whether to wait before doing the DXA scan."
          },
          "option:rtg-2026:m12:aula-05:i1:c": {
            "label": "Cancel and reschedule the exam yourself",
            "explanation": "The information needs review, but rescheduling on your own takes the decision away from the team. Review what to do with new information about exam preparation."
          },
          "option:rtg-2026:m12:aula-05:i1:d": {
            "label": "Increase the dose to compensate for the contrast",
            "explanation": "More dose won't remove the contrast and would expose the patient for no reason. Consider what the team needs to know."
          }
        }
      },
      "interaction:rtg-2026:m12:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the DXA steps in the order taught here, from the x-ray beam to the interpretation.",
        "help": "What information does the system need before it can subtract anything?",
        "feedback": {
          "correct": "Follow the sequence: two energy levels, different absorption, subtraction, measurement, and then interpretation by the physician.",
          "incorrect": "A step is out of order. The system can subtract the soft-tissue contribution after bone and soft tissue have absorbed the two energies differently."
        },
        "prompt": "Put the DXA steps in the order taught here, from the x-ray beam to the interpretation.",
        "items": {
          "item:rtg-2026:m12:aula-05:i2:5": "The physician interprets the result",
          "item:rtg-2026:m12:aula-05:i2:3": "The system subtracts the soft-tissue contribution",
          "item:rtg-2026:m12:aula-05:i2:2": "Bone and soft tissue absorb them differently",
          "item:rtg-2026:m12:aula-05:i2:1": "X-rays at two energy levels pass through the area",
          "item:rtg-2026:m12:aula-05:i2:4": "The system estimates bone mineral density"
        }
      },
      "interaction:rtg-2026:m12:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each DXA precaution with the technical reason taught in this lesson.",
        "help": "Two precautions are about positioning, one is about preparation, and one is about follow-up.",
        "feedback": {
          "correct": "Each precaution addresses a source of variation: curvature, rotation, artifact, or a change of equipment.",
          "incorrect": "Some precautions are matched to the wrong reasons. Review positioning for the spine and femur, metal removal, and using the same scanner."
        },
        "prompt": "Match each DXA precaution with the technical reason taught in this lesson.",
        "pairs": {
          "pair:rtg-2026:m12:aula-05:i3:1": {
            "left": "Legs supported on the block",
            "right": "Flattens the pelvis and lumbar spine"
          },
          "pair:rtg-2026:m12:aula-05:i3:2": {
            "left": "Foot turned inward in the support",
            "right": "Positions the proximal femur for measurement"
          },
          "pair:rtg-2026:m12:aula-05:i3:3": {
            "left": "Clothing without a metal zipper, button, or belt",
            "right": "Prevents an artifact over the area being measured"
          },
          "pair:rtg-2026:m12:aula-05:i3:4": {
            "left": "Same scanner for follow-up",
            "right": "Lets the physician compare the exams"
          }
        }
      },
      "interaction:rtg-2026:m12:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What do you do with this new information?",
        "help": "The surgery is new information. What comes before carrying out the order as written?",
        "feedback": {
          "correct": "Metal in the area can affect the measurement, and the form didn't mention the surgery. The team decides which area to measure.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What do you do with this new information?",
        "context": "In the simulation, Mr. Antonio's order calls for DXA of the lumbar spine and right femur. He's already on the table when he mentions that he had a metal implant placed in his right hip two years ago. The form doesn't mention the surgery.",
        "options": {
          "option:rtg-2026:m12:aula-05:i4:a": {
            "label": "Pause and tell the team what he reported",
            "explanation": "Metal in the area can affect the measurement, and the form didn't mention the surgery. The team decides which area to measure."
          },
          "option:rtg-2026:m12:aula-05:i4:b": {
            "label": "Measure the right femur and tell the team afterward",
            "explanation": "Reporting it afterward could leave the team with a measurement affected by metal. Share the information before acquisition."
          },
          "option:rtg-2026:m12:aula-05:i4:c": {
            "label": "Switch to the left femur on your own",
            "explanation": "Changing the side or site is a team decision. Review what you can do in this situation."
          },
          "option:rtg-2026:m12:aula-05:i4:d": {
            "label": "Switch to a scan of the forearm instead",
            "explanation": "Choosing another site is a medical decision. Review what to do when a patient reports something missing from the form."
          }
        }
      },
      "interaction:rtg-2026:m12:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Ms. Ivone's DXA scan last year was done at another facility on a scanner from a different manufacturer. The physician will compare the two scans. What technical limitation should be documented?",
        "help": "Aside from the time between exams, what changed?",
        "feedback": {
          "correct": "Measurements from different scanners can't be directly compared. The person interpreting the exams needs to know.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Ms. Ivone's DXA scan last year was done at another facility on a scanner from a different manufacturer. The physician will compare the two scans. What technical limitation should be documented?",
        "options": {
          "option:rtg-2026:m12:aula-05:i5:a": {
            "label": "The patient aged a year between exams",
            "explanation": "Age is a patient detail. It isn't a technical limitation of comparing the exams."
          },
          "option:rtg-2026:m12:aula-05:i5:b": {
            "label": "The earlier exam used low-dose x-rays",
            "explanation": "Low dose is typical of DXA. It doesn't explain why these exams are hard to compare."
          },
          "option:rtg-2026:m12:aula-05:i5:c": {
            "label": "The exams were done on different scanners",
            "explanation": "Measurements from different scanners can't be directly compared. The person interpreting the exams needs to know."
          },
          "option:rtg-2026:m12:aula-05:i5:d": {
            "label": "The lumbar spine has five vertebrae",
            "explanation": "The anatomy is the same on both scans. Review what has to stay consistent at follow-up."
          }
        }
      },
      "step:rtg-2026:m12:aula-05:fecho": {
        "kind": "presentation",
        "title": "A Reliable Measurement Starts at the Table",
        "body": "You can explain what DXA measures, why it uses two energy levels, how the patient is positioned for the spine and femur, and what can affect the measurement. Your job is to obtain a technically reliable measurement and document what limited it. The physician interprets the number.",
        "dialogue": {
          "lines": [
            {
              "text": "Consistent positioning matters just as much as accurate positioning."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m12:aula-06": {
      "step:rtg-2026:m12:aula-06:abertura": {
        "kind": "presentation",
        "title": "Two Modalities, Different Criteria",
        "body": "Today you'll choose the technical criteria for each modality and communicate a limitation to the team.",
        "dialogue": {
          "setting": "Hallway between the mammography and bone densitometry rooms",
          "lines": [
            {
              "text": "Today you'll see patients in both rooms. They need the same care, but you'll be checking for different things."
            },
            {
              "text": "In mammography I check coverage. In bone densitometry I'm not looking for a nipple or pectoral muscle. What am I checking?"
            },
            {
              "text": "In one room you need to show all the tissue. In the other you need to take measurements the same way every time. What changes on your checklist?"
            }
          ]
        }
      },
      "step:rtg-2026:m12:aula-06:conceito": {
        "kind": "presentation",
        "title": "The Exam Determines What to Check",
        "body": "Mammography and DXA both use x-rays, but they answer different questions. Mammography needs to show all breast tissue. Check CC and MLO coverage, firm and tolerable compression, and whether the image is free of artifacts. DXA needs a comparable measurement. Check the site, standard positioning, no metal or movement, and use of the same scanner for follow-up. In either modality, if you can't meet a criterion, tell the team what you couldn't do, why, and what you tried. Document the limitation. The team decides whether to repeat, change the exam site, or proceed as planned.",
        "keyPoints": [
          "Mammography: Show all the breast tissue.",
          "DXA: Measure the same way each time.",
          "For a limitation, document what didn't work, why, and what you tried."
        ]
      },
      "interaction:rtg-2026:m12:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In the quality and documentation lesson, what did you learn to do about a limitation, such as a patient not tolerating compression?",
        "help": "What can't the physician tell by looking at the image alone?",
        "feedback": {
          "correct": "Documentation tells the reader what the image alone can't. That applies to both mammography and DXA.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In the quality and documentation lesson, what did you learn to do about a limitation, such as a patient not tolerating compression?",
        "options": {
          "option:rtg-2026:m12:aula-06:i1:a": {
            "label": "Keep it to yourself and stay on schedule",
            "explanation": "If you keep it to yourself, the person interpreting the exam won't know. Review what follows the image."
          },
          "option:rtg-2026:m12:aula-06:i1:b": {
            "label": "Explain what the image shows to the patient",
            "explanation": "The physician interprets the image. The question is about a technical limitation."
          },
          "option:rtg-2026:m12:aula-06:i1:c": {
            "label": "Delete the image that turned out worse",
            "explanation": "Deleting the image hides what happened. Write down the limitation instead."
          },
          "option:rtg-2026:m12:aula-06:i1:d": {
            "label": "Document the limitation and the reason",
            "explanation": "Documentation tells the reader what the image alone can't. That applies to both mammography and DXA."
          }
        }
      },
      "interaction:rtg-2026:m12:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each criterion with the modality that uses it and what it helps achieve.",
        "help": "Does the criterion help show tissue or make a measurement repeatable?",
        "feedback": {
          "correct": "You separated the checks for showing breast tissue from the checks for taking comparable measurements.",
          "incorrect": "A criterion was matched to the wrong modality. Check coverage and compression for mammography. Check consistency and comparability for DXA."
        },
        "prompt": "Match each criterion with the modality that uses it and what it helps achieve.",
        "pairs": {
          "pair:rtg-2026:m12:aula-06:i2:1": {
            "left": "Pectoral muscle down to nipple level",
            "right": "Mammography: MLO coverage"
          },
          "pair:rtg-2026:m12:aula-06:i2:2": {
            "left": "Legs resting on the positioning block",
            "right": "DXA: Flatter lumbar spine"
          },
          "pair:rtg-2026:m12:aula-06:i2:3": {
            "left": "Firm, tolerable compression",
            "right": "Mammography: Thinner, still breast"
          },
          "pair:rtg-2026:m12:aula-06:i2:4": {
            "left": "Same scanner for follow-up",
            "right": "DXA: Comparable measurements"
          }
        }
      },
      "interaction:rtg-2026:m12:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the steps for reporting a technical limitation to the team in the order taught here.",
        "help": "The team first needs to know which criterion you're talking about.",
        "feedback": {
          "correct": "When the team knows the criterion, the reason, and what you tried, they can decide without guessing what happened in the room.",
          "incorrect": "A step came before naming the criterion or after the decision. Review the three details: what didn't work, why, and what you tried."
        },
        "prompt": "Put the steps for reporting a technical limitation to the team in the order taught here.",
        "items": {
          "item:rtg-2026:m12:aula-06:i3:4": "Document the limitation",
          "item:rtg-2026:m12:aula-06:i3:2": "Explain why you couldn't meet it",
          "item:rtg-2026:m12:aula-06:i3:5": "Tell the team and wait for a decision",
          "item:rtg-2026:m12:aula-06:i3:1": "Name the criterion you couldn't meet",
          "item:rtg-2026:m12:aula-06:i3:3": "Describe what you've already tried"
        }
      },
      "interaction:rtg-2026:m12:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: How do you respond to Duda's suggestion?",
        "help": "The patient is in pain, and you can't meet the positioning criterion. What should you do in either modality?",
        "feedback": {
          "correct": "Name the criterion you couldn't meet, why you couldn't meet it, and what you tried. The team decides how to proceed.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How do you respond to Duda's suggestion?",
        "context": "In the simulated DXA room, Mr. Raul has hip pain and can't keep his foot turned inward in the support. After two tries with breaks, his leg still turns outward. Duda suggests securing his foot more tightly so the scan 'comes out right.'",
        "options": {
          "option:rtg-2026:m12:aula-06:i4:a": {
            "label": "Secure his foot tightly until the measurement is complete",
            "explanation": "Forcing a painful position could injure the patient. The patient's safety comes first."
          },
          "option:rtg-2026:m12:aula-06:i4:b": {
            "label": "Take the measurement as is without mentioning the position",
            "explanation": "A measurement outside the standard can look reliable if you leave out the limitation. The person interpreting it needs to know."
          },
          "option:rtg-2026:m12:aula-06:i4:c": {
            "label": "Stop, document what you tried, and call the team",
            "explanation": "Name the criterion you couldn't meet, why you couldn't meet it, and what you tried. The team decides how to proceed."
          },
          "option:rtg-2026:m12:aula-06:i4:d": {
            "label": "Switch to the spine and skip the femur measurement",
            "explanation": "The team decides whether to change the exam site. Review what to do when you encounter a limitation."
          }
        }
      },
      "interaction:rtg-2026:m12:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which pair of criteria explains the two issues?",
        "help": "Underline the word in each description that identifies what went wrong.",
        "feedback": {
          "correct": "The mammogram has incomplete coverage. The DXA scan has metal over the area being measured. Each modality has its own check.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which pair of criteria explains the two issues?",
        "context": "It's morning in the teaching clinic. Ms. Clara's MLO view shows the pectoral muscle ending well above the nipple. In the DXA room, Mr. Paulo's scan was done with a metal belt buckle over his lower back. Lia asks you to name the criterion missed in each room.",
        "options": {
          "option:rtg-2026:m12:aula-06:i5:a": {
            "label": "MLO coverage and no metal over the measurement site",
            "explanation": "The mammogram has incomplete coverage. The DXA scan has metal over the area being measured. Each modality has its own check."
          },
          "option:rtg-2026:m12:aula-06:i5:b": {
            "label": "Tolerable compression and use of the same scanner",
            "explanation": "Neither description mentions pain or a change of equipment. Review what each one says."
          },
          "option:rtg-2026:m12:aula-06:i5:c": {
            "label": "Nipple in profile and legs supported on the block",
            "explanation": "Neither description mentions the nipple's profile or the positioning block. Look for the landmark or item named in each room."
          },
          "option:rtg-2026:m12:aula-06:i5:d": {
            "label": "No artifacts and posterior fat visible on the CC view",
            "explanation": "The view described is an MLO, and the landmark is the pectoral muscle. Review each modality's checklist."
          }
        }
      },
      "step:rtg-2026:m12:aula-06:fecho": {
        "kind": "presentation",
        "title": "Choose the Right Criterion and Report the Limitation",
        "body": "You can check coverage and compression in mammography, and consistency and comparability in DXA. If you can't meet a criterion, explain what didn't work, why, and what you tried. The team makes the decision.",
        "dialogue": {
          "lines": [
            {
              "text": "The same rule applies in both rooms. Tell the team when you couldn't meet a criterion."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m12:aula-01:c1": {
      "prompt": "You rest the breast on the support and think about what's behind it. Which muscle lies there on the chest wall?",
      "options": {
        "option:rtg-2026:m12:aula-01:c1:a": "The deltoid muscle at the shoulder",
        "option:rtg-2026:m12:aula-01:c1:b": "The diaphragm below the ribs",
        "option:rtg-2026:m12:aula-01:c1:c": "The rectus abdominis muscle",
        "option:rtg-2026:m12:aula-01:c1:d": "The pectoralis major muscle"
      },
      "feedback": {
        "correct": "The breast lies over the pectoralis major. You'll use it as a landmark when checking positioning.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m12:aula-01:c2": {
      "prompt": "Partway through compression, Ms. Lucia says the pain has become too strong. What do you do first?",
      "options": {
        "option:rtg-2026:m12:aula-01:c2:a": "Stop compressing and ask her how she feels",
        "option:rtg-2026:m12:aula-01:c2:b": "Tell her you're almost done and keep compressing",
        "option:rtg-2026:m12:aula-01:c2:c": "Make the exposure quickly before she moves",
        "option:rtg-2026:m12:aula-01:c2:d": "Explain that the image won't be good unless it hurts"
      },
      "feedback": {
        "correct": "Compression has to be tolerable. Stop, listen, and adjust as needed. Document anything you couldn't complete for the team.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m12:aula-02:c1": {
      "prompt": "Ms. Vera asks why you need to compress her breast. Which explanation is correct?",
      "options": {
        "option:rtg-2026:m12:aula-02:c1:a": "It lets the unit measure the breast's weight and volume",
        "option:rtg-2026:m12:aula-02:c1:b": "It thins the breast and holds it still, which lowers dose",
        "option:rtg-2026:m12:aula-02:c1:c": "It increases the energy of the x-ray beam",
        "option:rtg-2026:m12:aula-02:c1:d": "It takes the place of the grid and detector during the exam"
      },
      "feedback": {
        "correct": "A thinner, still breast means less overlap, less blur, and less radiation needed to make the image.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m12:aula-02:c2": {
      "prompt": "The grid is missing from under the support for a routine mammogram without magnification. What does this mean for using the unit?",
      "options": {
        "option:rtg-2026:m12:aula-02:c2:a": "You can use it if you apply more compression",
        "option:rtg-2026:m12:aula-02:c2:b": "You can use it if the detector is digital",
        "option:rtg-2026:m12:aula-02:c2:c": "Stop using it and tell the team about the missing grid",
        "option:rtg-2026:m12:aula-02:c2:d": "You can use it as long as the breast isn't thick"
      },
      "feedback": {
        "correct": "The grid is part of the imaging chain. The department checks that the equipment is complete before use. Stop and report the issue.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m12:aula-03:c1": {
      "prompt": "On an MLO view, how far down does the pectoral muscle need to reach to meet the criterion from this lesson?",
      "options": {
        "option:rtg-2026:m12:aula-03:c1:a": "Only to the top of the axilla",
        "option:rtg-2026:m12:aula-03:c1:b": "To the middle of the upper arm",
        "option:rtg-2026:m12:aula-03:c1:c": "At least to the level of the nipple",
        "option:rtg-2026:m12:aula-03:c1:d": "All the way to the inframammary fold"
      },
      "feedback": {
        "correct": "When the pectoral muscle reaches nipple level, the MLO shows the expected depth.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m12:aula-03:c2": {
      "prompt": "A CC view shows the nipple in profile and pointing forward, the medial and lateral tissue included, and fat behind the gland. What can you conclude about coverage?",
      "options": {
        "option:rtg-2026:m12:aula-03:c2:a": "The inframammary fold is missing, which the CC view requires",
        "option:rtg-2026:m12:aula-03:c2:b": "The pectoral muscle doesn't reach down to nipple level",
        "option:rtg-2026:m12:aula-03:c2:c": "The axilla is missing, although the CC view always shows it",
        "option:rtg-2026:m12:aula-03:c2:d": "The view meets the criteria in the description"
      },
      "feedback": {
        "correct": "The nipple, medial and lateral tissue, and posterior fat meet the CC criteria from the lesson.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m12:aula-04:c1": {
      "prompt": "An image is blurred because the patient moved during exposure. What comes first before you repeat it?",
      "options": {
        "option:rtg-2026:m12:aula-04:c1:a": "Discuss the repeat with the team",
        "option:rtg-2026:m12:aula-04:c1:b": "Repeat right away and tell the team later",
        "option:rtg-2026:m12:aula-04:c1:c": "Send the blurred image without documenting the issue",
        "option:rtg-2026:m12:aula-04:c1:d": "Sharpen the image on the computer"
      },
      "feedback": {
        "correct": "The cause is clear, but a repeat is another exposure. The team decides, and the patient gets clear instructions again.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m12:aula-04:c2": {
      "prompt": "The side marker on an image doesn't match the side on the order. What do you do?",
      "options": {
        "option:rtg-2026:m12:aula-04:c2:a": "Change the marker on the image yourself",
        "option:rtg-2026:m12:aula-04:c2:b": "Stop, describe the mismatch, and ask for help",
        "option:rtg-2026:m12:aula-04:c2:c": "Follow the order and ignore the marker",
        "option:rtg-2026:m12:aula-04:c2:d": "Ask the patient and correct the order yourself"
      },
      "feedback": {
        "correct": "You don't know which is wrong yet. Stopping and describing the mismatch protects the patient and the record.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m12:aula-05:c1": {
      "prompt": "You're preparing Mr. Jorge for a lumbar spine measurement. How do you position his legs?",
      "options": {
        "option:rtg-2026:m12:aula-05:c1:a": "Straight, with his feet turned outward",
        "option:rtg-2026:m12:aula-05:c1:b": "Hanging off the edge of the table",
        "option:rtg-2026:m12:aula-05:c1:c": "Crossed, one over the other",
        "option:rtg-2026:m12:aula-05:c1:d": "Resting on a padded positioning block"
      },
      "feedback": {
        "correct": "With the legs on the block, the pelvis and lumbar spine lie flatter on the table.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m12:aula-05:c2": {
      "prompt": "Why does DXA use two x-ray energy levels?",
      "options": {
        "option:rtg-2026:m12:aula-05:c2:a": "To make separate images of two different organs",
        "option:rtg-2026:m12:aula-05:c2:b": "To distinguish bone from soft tissue in the measurement",
        "option:rtg-2026:m12:aula-05:c2:c": "To double the dose and brighten the image",
        "option:rtg-2026:m12:aula-05:c2:d": "To measure the spine and femur at the same time"
      },
      "feedback": {
        "correct": "Bone and soft tissue absorb the two energies differently. That lets the system subtract the soft-tissue contribution.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m12:aula-06:c1": {
      "prompt": "Lia describes legs on a block, no metal over the area, and the same scanner as last year. Which exam uses these checks?",
      "options": {
        "option:rtg-2026:m12:aula-06:c1:a": "Mammography with a CC view",
        "option:rtg-2026:m12:aula-06:c1:b": "Mammography with a mediolateral oblique (MLO) view",
        "option:rtg-2026:m12:aula-06:c1:c": "Lumbar spine DXA",
        "option:rtg-2026:m12:aula-06:c1:d": "Forearm DXA"
      },
      "feedback": {
        "correct": "A block under the legs, no metal, and the same scanner support a comparable lumbar spine measurement.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m12:aula-06:c2": {
      "prompt": "Ms. Elza's left CC view didn't include the lateral breast tissue, and she can't tolerate more compression today. What do you tell the team?",
      "options": {
        "option:rtg-2026:m12:aula-06:c2:a": "Which criterion was missed, why, and what you tried",
        "option:rtg-2026:m12:aula-06:c2:b": "Send only the image with no explanation",
        "option:rtg-2026:m12:aula-06:c2:c": "Suggest switching to a different type of exam",
        "option:rtg-2026:m12:aula-06:c2:d": "Tell them what you think the image shows"
      },
      "feedback": {
        "correct": "With those three details, the team can decide whether to reschedule, get additional images, or continue with what they have.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m12:aula-01": {
      "hook": "Finish the sentence: Compression should be firm and also...",
      "guided": {
        "prompt": "Before compression, what do you agree on with the patient to keep it within what they can tolerate?",
        "options": {
          "option:rtg-2026:m12:aula-01:rg:a": "That they'll stay quiet until it's over",
          "option:rtg-2026:m12:aula-01:rg:b": "That they'll release the compression paddle if it hurts",
          "option:rtg-2026:m12:aula-01:rg:c": "That they'll tell you if it hurts so you can adjust",
          "option:rtg-2026:m12:aula-01:rg:d": "That they'll hold their breath throughout positioning"
        },
        "feedback": {
          "correct": "Once you've agreed on a signal, increase compression gradually and stop at a level the patient can tolerate.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "During a lab with a breast anatomy model, you're asked which structures carry milk to the nipple. What do you point to?",
        "options": {
          "option:rtg-2026:m12:aula-01:rt:a": "The ligaments that attach the breast to the chest wall",
          "option:rtg-2026:m12:aula-01:rt:b": "The ducts, narrow tubes that come from the lobes",
          "option:rtg-2026:m12:aula-01:rt:c": "The fat that gives the breast volume and shape",
          "option:rtg-2026:m12:aula-01:rt:d": "The pectoral muscle behind the breast"
        },
        "feedback": {
          "correct": "The ducts connect the lobes and lobules to the nipple. They carry the milk made in the glandular tissue.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m12:aula-02": {
      "hook": "Finish the sentence: The grid sits before the detector to block ... radiation.",
      "guided": {
        "prompt": "As the beam travels to the detector, what does the antiscatter grid do?",
        "options": {
          "option:rtg-2026:m12:aula-02:rg:a": "It blocks scatter radiation",
          "option:rtg-2026:m12:aula-02:rg:b": "It compresses the breast from underneath",
          "option:rtg-2026:m12:aula-02:rg:c": "It produces the x-ray beam used for exposure",
          "option:rtg-2026:m12:aula-02:rg:d": "It selects the exposure technique for the exam"
        },
        "feedback": {
          "correct": "The grid lets the direct beam through and absorbs much of the radiation that scattered in the breast.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "You use a press to dry a thick, uneven leaf between two boards. What does the press do that resembles the mammography paddle?",
        "options": {
          "option:rtg-2026:m12:aula-02:rt:a": "Heats the leaf so it can dry much faster",
          "option:rtg-2026:m12:aula-02:rt:b": "Cuts away the thickest parts of the leaf",
          "option:rtg-2026:m12:aula-02:rt:c": "Changes the color of the leaf to improve contrast",
          "option:rtg-2026:m12:aula-02:rt:d": "Makes the thickness more even and holds everything still"
        },
        "feedback": {
          "correct": "That's what the paddle does for the breast. It keeps the thickness more uniform and prevents motion during the exposure.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m12:aula-03": {
      "hook": "Finish the sentence: On an MLO view, the pectoral muscle should reach at least to the level of the...",
      "guided": {
        "prompt": "An MLO description says the pectoral muscle reaches nipple level and the inframammary fold is visible. Does it meet these two criteria?",
        "options": {
          "option:rtg-2026:m12:aula-03:rg:a": "Only the pectoral muscle criterion was missed",
          "option:rtg-2026:m12:aula-03:rg:b": "The view meets both criteria",
          "option:rtg-2026:m12:aula-03:rg:c": "Only the inframammary fold criterion was missed",
          "option:rtg-2026:m12:aula-03:rg:d": "The view misses both criteria"
        },
        "feedback": {
          "correct": "The muscle reaches nipple level and the inframammary fold is included. Both criteria are met.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A colleague at another department will describe a left MLO view for you to check. Before you hear the description, what landmarks will you look for?",
        "options": {
          "option:rtg-2026:m12:aula-03:rt:a": "Pectoral muscle, axilla, inframammary fold, and nipple",
          "option:rtg-2026:m12:aula-03:rt:b": "Collarbone, shoulder, elbow, wrist, and fingers",
          "option:rtg-2026:m12:aula-03:rt:c": "Only the nipple because it represents the rest",
          "option:rtg-2026:m12:aula-03:rt:d": "Heart, lungs, ribs, and sternum"
        },
        "feedback": {
          "correct": "Those are the MLO landmarks taught here. Use the list to check each one.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m12:aula-04": {
      "hook": "Finish the sentence: Making a repeat image means another...",
      "guided": {
        "prompt": "Why is repeating a mammogram a team decision?",
        "options": {
          "option:rtg-2026:m12:aula-04:rg:a": "Because the equipment prevents repeats",
          "option:rtg-2026:m12:aula-04:rg:b": "Because the patient pays for each image",
          "option:rtg-2026:m12:aula-04:rg:c": "Because the first image is erased",
          "option:rtg-2026:m12:aula-04:rg:d": "Because a repeat is another exposure"
        },
        "feedback": {
          "correct": "Repeating an image exposes the patient to more radiation and, in mammography, another compression. There needs to be a reason and a team decision.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A photograph has spots, and the lens has fingerprints on it. What's a similar cause to check first when you see unexpected specks on a mammogram?",
        "options": {
          "option:rtg-2026:m12:aula-04:rt:a": "Breast disease that you should tell the patient about",
          "option:rtg-2026:m12:aula-04:rt:b": "A problem with the monitor in the waiting room",
          "option:rtg-2026:m12:aula-04:rt:c": "Residue on the skin, such as deodorant or powder",
          "option:rtg-2026:m12:aula-04:rt:d": "A misspelled name on the exam order"
        },
        "feedback": {
          "correct": "Like a mark on a lens, residue on the skin can appear in the image. If it doesn't explain the specks, describe what you see and ask for help.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m12:aula-05": {
      "hook": "Finish the sentence: Ideally, a follow-up DXA is performed on the same...",
      "guided": {
        "prompt": "What makes two DXA scans of the same patient easier to compare?",
        "options": {
          "option:rtg-2026:m12:aula-05:rg:a": "The same scanner and patient positioning",
          "option:rtg-2026:m12:aula-05:rg:b": "The same time of day and the same clothes",
          "option:rtg-2026:m12:aula-05:rg:c": "The same technologist and waiting room",
          "option:rtg-2026:m12:aula-05:rg:d": "The same calcium dose the day before"
        },
        "feedback": {
          "correct": "With the same scanner and positioning, differences in the measurements give you a clearer picture of changes in bone.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "You weigh the same suitcase on two scales and get different numbers. What DXA practice addresses the same problem?",
        "options": {
          "option:rtg-2026:m12:aula-05:rt:a": "Resting both legs on a padded positioning block",
          "option:rtg-2026:m12:aula-05:rt:b": "Turning the foot inward in the foot support",
          "option:rtg-2026:m12:aula-05:rt:c": "Removing the patient's belt before the exam",
          "option:rtg-2026:m12:aula-05:rt:d": "Using the same scanner for follow-up exams"
        },
        "feedback": {
          "correct": "Two instruments can give different numbers for the same thing. Using the same scanner makes comparison more reliable.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m12:aula-06": {
      "hook": "Finish the sentence: Mammography aims to show all breast tissue. DXA aims to measure the same...",
      "guided": {
        "prompt": "Which of these checks belongs to DXA?",
        "options": {
          "option:rtg-2026:m12:aula-06:rg:a": "The entire inframammary fold is included in the image",
          "option:rtg-2026:m12:aula-06:rg:b": "Positioning matches the previous exam",
          "option:rtg-2026:m12:aula-06:rg:c": "The nipple appears in profile on both views",
          "option:rtg-2026:m12:aula-06:rg:d": "Fat is visible behind the gland"
        },
        "feedback": {
          "correct": "Repeating the same positioning lets you compare DXA measurements.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In a simulated chest x-ray, the patient can't stand for the requested position. Using what you practiced here, what do you tell the team?",
        "options": {
          "option:rtg-2026:m12:aula-06:rt:a": "Nothing. Choose a different position on your own.",
          "option:rtg-2026:m12:aula-06:rt:b": "Tell them the patient didn't cooperate with the exam",
          "option:rtg-2026:m12:aula-06:rt:c": "Explain what couldn't be done, why, and what you tried",
          "option:rtg-2026:m12:aula-06:rt:d": "Tell them what you think the image will show"
        },
        "feedback": {
          "correct": "Report the criterion, the reason, and what you tried in any modality. The team decides how to proceed.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
