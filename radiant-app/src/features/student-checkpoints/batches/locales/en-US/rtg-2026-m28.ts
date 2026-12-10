// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M28_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m28",
  "unitId": "unit:rtg-2026:m28",
  "contentVersion": "rtg-2026-m28-v1",
  "locale": "en-US",
  "materialSha256": "98931b4a1ae99828a4a2491c70d4c523522a5923ca94bad7a8a2da826bc9bcbd",
  "presentation": {
    "title": "Cross-Sectional Anatomy II: Body and Spine",
    "description": "Completes the axial map with upper abdomen, pelvis, and neck on real CT scans and a spine diagram, teaching you to recognize planes and slice level without interpreting.",
    "unitTitle": "Cross-Sectional Anatomy II: Body and Spine",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Cross-Sectional Anatomy II: Body and Spine."
    }
  },
  "activities": {
    "activity:rtg-2026:m28:aula-01": {
      "step:rtg-2026:m28:aula-01:abertura": {
        "kind": "presentation",
        "title": "Upper Abdomen in Cross-Section",
        "body": "Today you will learn to locate the liver, stomach, spleen, pancreas, kidney, and spine on an axial CT slice of the upper abdomen.",
        "dialogue": {
          "setting": "Imaging lab, study workstation",
          "lines": [
            {
              "text": "I pulled up an axial CT slice of the upper abdomen and there are so many shapes. I know the liver is huge, but what about everything else?"
            },
            {
              "text": "Go by neighbors. For each shape, ask what is in front of it, what is behind it, and which side of the patient it sits on."
            },
            {
              "text": "Remember: the patient's right side is on the left of the screen, and the front of the body is at the top."
            }
          ]
        }
      },
      "step:rtg-2026:m28:aula-01:conceito": {
        "kind": "presentation",
        "title": "Upper abdomen neighbors",
        "body": "On a real axial CT slice of the upper abdomen, viewed from the feet, the liver occupies the patient's right side, on the left of the image. The stomach sits anteriorly and crosses the midline to the patient's left; when fluid-filled, it looks large. The spleen sits posteriorly on the patient's left, against the body wall. The pancreas is a band behind the stomach ending near the spleen. The kidneys sit posteriorly on either side of the spine. Not every slice shows the entire pancreas.",
        "keyPoints": [
          "Liver on the patient's right; stomach and spleen on the left.",
          "Pancreas: a band behind the stomach reaching near the spleen.",
          "Kidneys sit posteriorly on either side of the spine."
        ]
      },
      "interaction:rtg-2026:m28:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Recall M10. Going down the landmark order in axial series, the liver appears right below which structure?",
        "help": "Think back to the head-to-toe landmark list.",
        "feedback": {
          "correct": "Right: the liver sits right below the diaphragm, which is the landmark from M10.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Recall M10. Going down the landmark order in axial series, the liver appears right below which structure?",
        "options": {
          "option:rtg-2026:m28:aula-01:i1:a": {
            "label": "The diaphragm",
            "explanation": "Right: the liver sits right below the diaphragm, which is the landmark from M10."
          },
          "option:rtg-2026:m28:aula-01:i1:b": {
            "label": "The sternum",
            "explanation": "The sternum sits at the front of the chest and does not sit directly above the liver. Revisit the M10 landmark order."
          },
          "option:rtg-2026:m28:aula-01:i1:c": {
            "label": "The heart, touching it",
            "explanation": "The heart comes earlier in the series, but the diaphragm separates it from the liver below."
          },
          "option:rtg-2026:m28:aula-01:i1:d": {
            "label": "The clavicle",
            "explanation": "The clavicle sits at the top of the chest, far above the liver."
          }
        }
      },
      "interaction:rtg-2026:m28:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label five upper abdominal structures by tapping the tag and the marker. The patient's right side is on the left of the image.",
        "help": "Start with the largest organ: it occupies the patient's right side.",
        "feedback": {
          "correct": "Nice work: you used the patient's side and neighboring structures to locate each organ.",
          "incorrect": "At least one tag is off: check the patient's side and which structure sits in front of which."
        },
        "prompt": "Label five upper abdominal structures by tapping the tag and the marker. The patient's right side is on the left of the image.",
        "points": {
          "point:rtg-2026:m28:aula-01:i2:1": "very large gray mass filling the left half of the image",
          "point:rtg-2026:m28:aula-01:i2:2": "large darker gray oval to the right of image center",
          "point:rtg-2026:m28:aula-01:i2:3": "gray mass along the far right posterior edge of the image",
          "point:rtg-2026:m28:aula-01:i2:4": "bright angled band behind the large oval near center",
          "point:rtg-2026:m28:aula-01:i2:5": "very bright oval posteriorly to the left of the spine"
        },
        "labels": {
          "label:rtg-2026:m28:aula-01:i2:3": "Spleen",
          "label:rtg-2026:m28:aula-01:i2:2": "Stomach",
          "label:rtg-2026:m28:aula-01:i2:1": "Liver",
          "label:rtg-2026:m28:aula-01:i2:4": "Pancreas",
          "label:rtg-2026:m28:aula-01:i2:6": "Bladder",
          "label:rtg-2026:m28:aula-01:i2:5": "Patient's right kidney"
        }
      },
      "interaction:rtg-2026:m28:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each structure to where it appears on the slice.",
        "help": "Two of these sit on the patient's left side, one behind the other.",
        "feedback": {
          "correct": "Exactly: you can locate each organ by the patient's side and its neighbors.",
          "incorrect": "Check which side of the patient each organ sits on and what lies in front of and behind it."
        },
        "prompt": "Match each structure to where it appears on the slice.",
        "pairs": {
          "pair:rtg-2026:m28:aula-01:i3:1": {
            "left": "Stomach",
            "right": "Anteriorly, on the patient's left side"
          },
          "pair:rtg-2026:m28:aula-01:i3:2": {
            "left": "Spleen",
            "right": "Posteriorly on the left, against the body wall"
          },
          "pair:rtg-2026:m28:aula-01:i3:3": {
            "left": "Pancreas",
            "right": "Band behind the stomach, reaching near the spleen"
          },
          "pair:rtg-2026:m28:aula-01:i3:4": {
            "left": "Vertebra",
            "right": "Posteriorly at the midline, with the spinal canal"
          }
        }
      },
      "interaction:rtg-2026:m28:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about an axial slice of the upper abdomen.",
        "help": "For each organ, ask: front or back, patient's right or patient's left?",
        "feedback": {
          "correct": "You cleanly separated anterior from posterior and right from left.",
          "incorrect": "Reread the concept: the stomach sits in front, the spleen sits behind it, and the liver fills the patient's right side."
        },
        "prompt": "Judge each statement about an axial slice of the upper abdomen.",
        "statements": {
          "statement:rtg-2026:m28:aula-01:i4:1": {
            "text": "The stomach appears anteriorly on the patient's left side.",
            "explanation": "True: on the slice, the stomach sits anteriorly on the patient's left side."
          },
          "statement:rtg-2026:m28:aula-01:i4:2": {
            "text": "The spleen sits in front of the stomach, near the anterior abdominal wall.",
            "explanation": "False: the spleen sits behind the stomach, against the posterior body wall."
          },
          "statement:rtg-2026:m28:aula-01:i4:3": {
            "text": "The pancreas appears as a band lying behind the stomach.",
            "explanation": "True: the pancreas sits behind the stomach and its tail ends near the spleen."
          },
          "statement:rtg-2026:m28:aula-01:i4:4": {
            "text": "The liver sits on the patient's left side, behind the spine.",
            "explanation": "False: the liver occupies the patient's right side and does not sit behind the spine."
          }
        }
      },
      "interaction:rtg-2026:m28:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: On an upper abdominal slice, a large organ occupies the patient's right side. On the patient's left, one organ sits in front and another sits behind it. What are they, from front to back?",
        "help": "Think about which organ rests against the posterior wall.",
        "feedback": {
          "correct": "Right: on the patient's left side, the stomach sits anteriorly and the spleen sits posteriorly.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "On an upper abdominal slice, a large organ occupies the patient's right side. On the patient's left, one organ sits in front and another sits behind it. What are they, from front to back?",
        "options": {
          "option:rtg-2026:m28:aula-01:i5:a": {
            "label": "Spleen and stomach",
            "explanation": "The order is reversed: the stomach sits anteriorly and the spleen sits posteriorly."
          },
          "option:rtg-2026:m28:aula-01:i5:b": {
            "label": "Stomach and spleen",
            "explanation": "Right: on the patient's left side, the stomach sits anteriorly and the spleen sits posteriorly."
          },
          "option:rtg-2026:m28:aula-01:i5:c": {
            "label": "Kidney and stomach",
            "explanation": "The kidney sits posteriorly beside the spine, while the stomach is anterior; that pair does not match."
          },
          "option:rtg-2026:m28:aula-01:i5:d": {
            "label": "Pancreas and spleen",
            "explanation": "The pancreas is a band behind the stomach, not the anterior organ."
          }
        }
      },
      "step:rtg-2026:m28:aula-01:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can locate the liver, stomach, spleen, pancreas, kidney, and vertebra on a real upper abdominal CT slice by naming the patient's side and each structure's neighbors. Locating is not interpreting: here you only orient and identify where structures sit.",
        "dialogue": {
          "lines": [
            {
              "text": "Patient's side first, neighbors second. With those two checks, you can orient yourself on any slice."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m28:aula-02": {
      "step:rtg-2026:m28:aula-02:abertura": {
        "kind": "presentation",
        "title": "Pelvis in Cross-Section",
        "body": "Today you will learn to locate the pubic symphysis, femoral heads, and coccyx on a real axial pelvic CT slice and order the bladder and rectum.",
        "dialogue": {
          "setting": "Imaging lab, study workstation",
          "lines": [
            {
              "text": "Now we have a pelvic slice. There are two round bones on the sides, two bony arches in front, and a bunch of shapes in the middle. Where do I even start?"
            },
            {
              "text": "Start with the bones, since they stand out clearly. Then walk from front to back right down the midline."
            },
            {
              "text": "The midline follows a clear order. What sits in front, and what sits behind?"
            }
          ]
        }
      },
      "step:rtg-2026:m28:aula-02:conceito": {
        "kind": "presentation",
        "title": "Front to back along the midline",
        "body": "On this real axial CT slice of the pelvis, viewed from the feet, the pubic symphysis sits anteriorly at the midline. Behind the pubic bone lies the bladder, and behind the bladder lies the rectum, just in front of the coccyx. On each side, the femoral head fits into the acetabulum. Because this slice is low in the pelvis, only part of the bladder and rectum appears, and the organs between them vary by sex.",
        "keyPoints": [
          "Midline, front to back: symphysis, bladder, rectum, coccyx.",
          "The femoral head fits into the acetabulum.",
          "Organs between the bladder and rectum vary by sex."
        ]
      },
      "interaction:rtg-2026:m28:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Recall M24. Which bone sits posteriorly at the pelvic midline, between the two hip bones?",
        "help": "Think of the bone that continues the spine into the pelvis.",
        "feedback": {
          "correct": "Right: the sacrum sits posteriorly at the midline between the two hip bones.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Recall M24. Which bone sits posteriorly at the pelvic midline, between the two hip bones?",
        "options": {
          "option:rtg-2026:m28:aula-02:i1:a": {
            "label": "The sacrum",
            "explanation": "Right: the sacrum sits posteriorly at the midline between the two hip bones."
          },
          "option:rtg-2026:m28:aula-02:i1:b": {
            "label": "The pubis",
            "explanation": "The pubis sits anteriorly, where the two hip bones meet at the symphysis."
          },
          "option:rtg-2026:m28:aula-02:i1:c": {
            "label": "The ischium",
            "explanation": "The ischium is part of each hip bone, not a separate midline bone."
          },
          "option:rtg-2026:m28:aula-02:i1:d": {
            "label": "The patella",
            "explanation": "The patella is at the knee, far from the pelvis."
          }
        }
      },
      "interaction:rtg-2026:m28:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label four pelvic structures by tapping the tag and the marker. The patient's right side is on the left of the image.",
        "help": "Along the midline, the first structure is bone near the top of the image.",
        "feedback": {
          "correct": "Nice work: you found the anterior bone, the posterior bone, and the lateral hip structures.",
          "incorrect": "At least one tag is off: start with the bright bones and double-check which side each one is on."
        },
        "prompt": "Label four pelvic structures by tapping the tag and the marker. The patient's right side is on the left of the image.",
        "points": {
          "point:rtg-2026:m28:aula-02:i2:1": "junction of the two bright anterior bones at top center",
          "point:rtg-2026:m28:aula-02:i2:2": "very bright round bone on the right side of the image",
          "point:rtg-2026:m28:aula-02:i2:3": "curved bone cupping the round bone on the left side",
          "point:rtg-2026:m28:aula-02:i2:4": "small bright bone at midline near the bottom edge"
        },
        "labels": {
          "label:rtg-2026:m28:aula-02:i2:1": "Pubic symphysis",
          "label:rtg-2026:m28:aula-02:i2:4": "Coccyx",
          "label:rtg-2026:m28:aula-02:i2:3": "Acetabulum",
          "label:rtg-2026:m28:aula-02:i2:2": "Femoral head",
          "label:rtg-2026:m28:aula-02:i2:5": "Liver"
        }
      },
      "interaction:rtg-2026:m28:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Complete the sentence about the pelvic midline using words from the bank.",
        "help": "What sits in front of the bladder, and what sits behind it?",
        "feedback": {
          "correct": "Right: the bladder sits between the pubic bone in front and the rectum behind.",
          "incorrect": "Walk down the midline from front to back: pubic bone, bladder, and then rectum."
        },
        "prompt": "Complete the sentence about the pelvic midline using words from the bank.",
        "segments": [
          "The bladder sits behind the ",
          " bone and in front of the ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m28:aula-02:i3:3": "sacrum",
          "token:rtg-2026:m28:aula-02:i3:5": "femur",
          "token:rtg-2026:m28:aula-02:i3:2": "rectum",
          "token:rtg-2026:m28:aula-02:i3:1": "pubic",
          "token:rtg-2026:m28:aula-02:i3:4": "ischium"
        }
      },
      "interaction:rtg-2026:m28:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about the pelvis.",
        "help": "Along the midline, what comes first going from front to back?",
        "feedback": {
          "correct": "You cleanly separated the midline order from the lateral hip structures.",
          "incorrect": "Reread the concept: bladder behind the pubis, rectum behind the bladder, femoral head in the acetabulum."
        },
        "prompt": "Judge each statement about the pelvis.",
        "statements": {
          "statement:rtg-2026:m28:aula-02:i4:1": {
            "text": "The bladder sits behind the pubic bone and in front of the rectum.",
            "explanation": "True: the bladder lies between the pubic bone and the rectum."
          },
          "statement:rtg-2026:m28:aula-02:i4:2": {
            "text": "The rectum sits in front of the bladder, close to the pubic symphysis.",
            "explanation": "False: the rectum sits behind the bladder, in front of the sacrum and coccyx."
          },
          "statement:rtg-2026:m28:aula-02:i4:3": {
            "text": "The femoral head fits into the pubic symphysis at the front.",
            "explanation": "False: the femoral head fits into the acetabulum on the lateral side of the hip bone."
          },
          "statement:rtg-2026:m28:aula-02:i4:4": {
            "text": "Between the bladder and the rectum sit organs that vary by sex.",
            "explanation": "True: the organs in that space vary by sex and are not the same in every person."
          }
        }
      },
      "interaction:rtg-2026:m28:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A description of an axial pelvic slice lists the midline from front to back: pubic bone, an oval structure, the rectum, and a small bone. Which structure is the oval?",
        "help": "Check the neighbors directly in front of and behind the oval.",
        "feedback": {
          "correct": "Right: the bladder sits between the pubic bone and the rectum.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A description of an axial pelvic slice lists the midline from front to back: pubic bone, an oval structure, the rectum, and a small bone. Which structure is the oval?",
        "options": {
          "option:rtg-2026:m28:aula-02:i5:a": {
            "label": "The acetabulum",
            "explanation": "The acetabulum is a bony socket on the side, not on the midline."
          },
          "option:rtg-2026:m28:aula-02:i5:b": {
            "label": "The femoral head",
            "explanation": "The femoral head sits laterally inside the acetabulum."
          },
          "option:rtg-2026:m28:aula-02:i5:c": {
            "label": "The bladder",
            "explanation": "Right: the bladder sits between the pubic bone and the rectum."
          },
          "option:rtg-2026:m28:aula-02:i5:d": {
            "label": "The entire sacrum",
            "explanation": "The sacrum sits behind the rectum; the oval lies between the pubis and the rectum."
          }
        }
      },
      "step:rtg-2026:m28:aula-02:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can trace the pelvic midline from front to back and locate the lateral hip bones. Between the bladder and the rectum, you note that the organs vary by sex instead of guessing which ones are present.",
        "dialogue": {
          "lines": [
            {
              "text": "When a region varies from person to person, you never guess what is sitting there."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m28:aula-03": {
      "step:rtg-2026:m28:aula-03:abertura": {
        "kind": "presentation",
        "title": "Neck in Cross-Section",
        "body": "Today you will learn to locate the trachea, major vessels, and vertebra on a real axial CT slice of the neck and orient the thyroid and esophagus.",
        "dialogue": {
          "setting": "Imaging lab, study workstation",
          "lines": [
            {
              "text": "The neck slice is small and packed with structures. There is a circle in the middle, wing-like shapes around it, and two vessels on each side."
            },
            {
              "text": "That circle in the middle is your anchor. From there, check what wraps around it, what sits behind it, and what runs alongside it."
            },
            {
              "text": "One wraps around, one sits behind, and two run side by side. Who is who?"
            }
          ]
        }
      },
      "step:rtg-2026:m28:aula-03:conceito": {
        "kind": "presentation",
        "title": "Using the trachea as a landmark",
        "body": "On a real axial CT slice of the neck, viewed from the feet, the air-filled trachea sits anteriorly at the midline. The thyroid wraps around it like a butterfly: this slice shows both lobes, one on each side, while the isthmus connecting them in front sits at another neck level. The esophagus lies discreetly behind the trachea. On each side, the carotid artery and internal jugular vein run together. Posteriorly sit the vertebra and, inside its spinal canal, the spinal cord. Here, the artery is a smaller circle and the vein is a larger oval.",
        "keyPoints": [
          "Trachea at center; thyroid around it, esophagus behind.",
          "Carotid artery and internal jugular vein run together on each side.",
          "Vertebra and spinal canal sit posteriorly."
        ]
      },
      "interaction:rtg-2026:m28:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Recall M18. How many vertebrae make up the cervical spine passing through the neck?",
        "help": "Recall the vertebral count by region: cervical, thoracic, lumbar.",
        "feedback": {
          "correct": "Right: the cervical spine has seven vertebrae.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Recall M18. How many vertebrae make up the cervical spine passing through the neck?",
        "options": {
          "option:rtg-2026:m28:aula-03:i1:a": {
            "label": "Five",
            "explanation": "Five is the number of lumbar vertebrae, not cervical vertebrae."
          },
          "option:rtg-2026:m28:aula-03:i1:b": {
            "label": "Seven",
            "explanation": "Right: the cervical spine has seven vertebrae."
          },
          "option:rtg-2026:m28:aula-03:i1:c": {
            "label": "Twelve",
            "explanation": "Twelve is the number of thoracic vertebrae, which attach to the ribs."
          },
          "option:rtg-2026:m28:aula-03:i1:d": {
            "label": "Nine",
            "explanation": "Nine does not match any region of the vertebral column."
          }
        }
      },
      "interaction:rtg-2026:m28:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label four neck structures by tapping the tag and the marker. The patient's right side is on the left of the image.",
        "help": "Start with the black circle in the middle that holds air.",
        "feedback": {
          "correct": "Nice work: you found the central landmark first, then the side vessels and the bone behind.",
          "incorrect": "At least one tag is off: start with the black air-filled circle, then check what runs laterally and what sits posteriorly."
        },
        "prompt": "Label four neck structures by tapping the tag and the marker. The patient's right side is on the left of the image.",
        "points": {
          "point:rtg-2026:m28:aula-03:i2:1": "large black circle at the midline near the top",
          "point:rtg-2026:m28:aula-03:i2:2": "small bright circle on the right beside a larger oval",
          "point:rtg-2026:m28:aula-03:i2:3": "large bright oval near the left edge of the image",
          "point:rtg-2026:m28:aula-03:i2:4": "wide bright bone at midline below the black circle"
        },
        "labels": {
          "label:rtg-2026:m28:aula-03:i2:1": "Trachea",
          "label:rtg-2026:m28:aula-03:i2:2": "Carotid artery",
          "label:rtg-2026:m28:aula-03:i2:4": "Vertebra",
          "label:rtg-2026:m28:aula-03:i2:3": "Internal jugular vein"
        }
      },
      "interaction:rtg-2026:m28:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort each structure by its position relative to the trachea.",
        "help": "The thyroid has one bridging part in front and two lobes on the sides.",
        "feedback": {
          "correct": "You cleanly separated what wraps around, what sits behind, and what runs alongside.",
          "incorrect": "For each structure, ask: does it surround the trachea, sit behind it at the midline, or run farther out on each side?"
        },
        "prompt": "Sort each structure by its position relative to the trachea.",
        "categories": {
          "group:rtg-2026:m28:aula-03:i3:a": "Wraps around the trachea",
          "group:rtg-2026:m28:aula-03:i3:b": "Sits behind, at the midline",
          "group:rtg-2026:m28:aula-03:i3:c": "Runs farther out on each side"
        },
        "items": {
          "item:rtg-2026:m28:aula-03:i3:2": "Esophagus",
          "item:rtg-2026:m28:aula-03:i3:3": "Carotid artery",
          "item:rtg-2026:m28:aula-03:i3:4": "Thyroid lobes, on the sides",
          "item:rtg-2026:m28:aula-03:i3:1": "Thyroid isthmus, in front",
          "item:rtg-2026:m28:aula-03:i3:6": "Internal jugular vein",
          "item:rtg-2026:m28:aula-03:i3:5": "Vertebral body"
        }
      },
      "interaction:rtg-2026:m28:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Select all that apply: Select all structures that sit behind the trachea along the midline.",
        "help": "Walk straight from the trachea toward the back and select everything you pass.",
        "feedback": {
          "correct": "You selected everything lined up behind the trachea and left out what wraps around or runs laterally.",
          "incorrect": "Reread the concept: the thyroid wraps around outside and the vessels run laterally; behind sit the esophagus, vertebra, and spinal canal."
        },
        "prompt": "Select all structures that sit behind the trachea along the midline.",
        "options": {
          "option:rtg-2026:m28:aula-03:i4:a": {
            "label": "Thyroid isthmus",
            "explanation": "The isthmus crosses in front of the trachea, connecting the two lobes."
          },
          "option:rtg-2026:m28:aula-03:i4:b": {
            "label": "Esophagus",
            "explanation": "The esophagus sits directly behind the trachea."
          },
          "option:rtg-2026:m28:aula-03:i4:c": {
            "label": "Carotid artery",
            "explanation": "The carotid artery runs farther out on each side, not behind the trachea."
          },
          "option:rtg-2026:m28:aula-03:i4:d": {
            "label": "Vertebral body",
            "explanation": "The vertebral body sits posteriorly, behind the esophagus."
          },
          "option:rtg-2026:m28:aula-03:i4:e": {
            "label": "Spinal canal",
            "explanation": "The spinal canal lies inside the vertebral arch, even farther posteriorly."
          },
          "option:rtg-2026:m28:aula-03:i4:f": {
            "label": "Thyroid lobes",
            "explanation": "The thyroid lobes sit on the sides of the trachea, not behind it."
          }
        }
      },
      "interaction:rtg-2026:m28:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Duda describes from memory: \"The thyroid sits behind the trachea, right next to the esophagus.\" What correction is needed?",
        "help": "Which structure wraps around the front, and which sits behind?",
        "feedback": {
          "correct": "Right: the thyroid wraps around the front and sides of the trachea, while the esophagus sits behind it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Duda describes from memory: \"The thyroid sits behind the trachea, right next to the esophagus.\" What correction is needed?",
        "options": {
          "option:rtg-2026:m28:aula-03:i5:a": {
            "label": "The thyroid sits in front; the esophagus sits behind",
            "explanation": "Right: the thyroid wraps around the front and sides of the trachea, while the esophagus sits behind it."
          },
          "option:rtg-2026:m28:aula-03:i5:b": {
            "label": "That is right: both the thyroid and esophagus sit behind",
            "explanation": "The thyroid sits in front of and beside the trachea; only the esophagus sits behind."
          },
          "option:rtg-2026:m28:aula-03:i5:c": {
            "label": "The trachea actually sits behind the esophagus instead",
            "explanation": "The esophagus sits behind the trachea, not the other way around."
          },
          "option:rtg-2026:m28:aula-03:i5:d": {
            "label": "The thyroid sits inside the lumen of the trachea",
            "explanation": "The thyroid wraps around the outside of the trachea, never inside it."
          }
        }
      },
      "step:rtg-2026:m28:aula-03:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can locate the trachea, major vessels, and vertebra on a real axial CT slice of the neck and orient the thyroid and esophagus using the trachea as your anchor. Locating is not interpreting: here you only identify each structure and its position.",
        "dialogue": {
          "lines": [
            {
              "text": "Pick one anchor and describe everything else relative to it: in front, behind, or to the side."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m28:aula-04": {
      "step:rtg-2026:m28:aula-04:abertura": {
        "kind": "presentation",
        "title": "The Spine in Two Planes",
        "body": "Today you will learn to relate the vertebral body, intervertebral disc, and vertebral canal across sagittal and axial planes.",
        "dialogue": {
          "setting": "Imaging lab, study workstation",
          "lines": [
            {
              "text": "The same spine shows up two different ways and I get lost: on the sagittal slice I see a stack, and on the axial slice I see a kidney shape."
            },
            {
              "text": "It is the exact same anatomy sliced in two directions. Sagittal cuts from top to bottom and shows the whole stack; axial cuts at a single level."
            },
            {
              "text": "If an axial slice cuts through a disc, what sits in front of the canal: bone or disc?"
            }
          ]
        }
      },
      "step:rtg-2026:m28:aula-04:conceito": {
        "kind": "presentation",
        "title": "A stack from the side, a ring from above",
        "body": "On a sagittal slice, the spine looks like a stack: vertebral bodies separated by discs, with the vertebral canal behind all of them. On an axial slice through a disc, the disc sits in front of the canal with a soft core inside. On an axial slice through a vertebral body, you see the vertebra from above, as in the diagram: body in front, opening in the middle, spinous process in back.",
        "keyPoints": [
          "Sagittal: stacked bodies and discs, canal behind.",
          "Axial at a disc: disc in front, canal behind it.",
          "Axial at a body: vertebra seen from above."
        ]
      },
      "interaction:rtg-2026:m28:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Recall M24. Which part of a vertebra lies behind the body and encloses the vertebral foramen?",
        "help": "Think of the parts of a vertebra viewed from above, front to back.",
        "feedback": {
          "correct": "Right: the arch extends back via the pedicles and closes via the laminae around the foramen.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Recall M24. Which part of a vertebra lies behind the body and encloses the vertebral foramen?",
        "options": {
          "option:rtg-2026:m28:aula-04:i1:a": {
            "label": "The intervertebral disc",
            "explanation": "The disc sits between two vertebral bodies rather than enclosing the opening behind one."
          },
          "option:rtg-2026:m28:aula-04:i1:b": {
            "label": "The vertebral arch",
            "explanation": "Right: the arch extends back via the pedicles and closes via the laminae around the foramen."
          },
          "option:rtg-2026:m28:aula-04:i1:c": {
            "label": "The transverse process",
            "explanation": "The transverse process projects laterally from the arch and does not close the opening."
          },
          "option:rtg-2026:m28:aula-04:i1:d": {
            "label": "Another vertebral body",
            "explanation": "Each vertebra encloses its own foramen with its vertebral arch behind the body."
          }
        }
      },
      "interaction:rtg-2026:m28:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Label the image: Label four parts of the lumbar spine on this sagittal slice by tapping the tag and the marker.",
        "help": "Look at the stack from the side: large blocks, blue cushions between them, and the cyan path behind.",
        "feedback": {
          "correct": "Nice work: you located each part of the spine on the sagittal slice.",
          "incorrect": "At least one tag is off: check what forms the stack, what sits between the blocks, and what runs behind."
        },
        "prompt": "Label four parts of the lumbar spine on this sagittal slice by tapping the tag and the marker.",
        "points": {
          "point:rtg-2026:m28:aula-04:i2:1": "large speckled light block in the left-hand stack",
          "point:rtg-2026:m28:aula-04:i2:2": "blue angled band sitting between two lower blocks",
          "point:rtg-2026:m28:aula-04:i2:3": "cyan vertical band behind the blocks with thin strands",
          "point:rtg-2026:m28:aula-04:i2:4": "bean-shaped light piece behind the cyan band"
        },
        "labels": {
          "label:rtg-2026:m28:aula-04:i2:3": "Vertebral canal",
          "label:rtg-2026:m28:aula-04:i2:4": "Spinous process",
          "label:rtg-2026:m28:aula-04:i2:2": "Intervertebral disc",
          "label:rtg-2026:m28:aula-04:i2:1": "Vertebral body"
        }
      },
      "interaction:rtg-2026:m28:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each spine structure and plane to how it appears on the slice.",
        "help": "In sagittal, parts repeat top to bottom; in axial, you see only one level.",
        "feedback": {
          "correct": "You matched each part to how it looks in each plane.",
          "incorrect": "Think about what the slice cuts through: the whole stack in sagittal, or a single level in axial."
        },
        "prompt": "Match each spine structure and plane to how it appears on the slice.",
        "pairs": {
          "pair:rtg-2026:m28:aula-04:i3:1": {
            "left": "Disc, sagittal slice",
            "right": "Band between two vertebral bodies in the stack"
          },
          "pair:rtg-2026:m28:aula-04:i3:2": {
            "left": "Disc, axial slice",
            "right": "Kidney-shaped pad with a soft core at the center"
          },
          "pair:rtg-2026:m28:aula-04:i3:3": {
            "left": "Canal, sagittal slice",
            "right": "Continuous passage running behind the whole stack"
          },
          "pair:rtg-2026:m28:aula-04:i3:4": {
            "left": "Canal, axial slice",
            "right": "Space behind the disc, framed by the bony arch"
          }
        }
      },
      "interaction:rtg-2026:m28:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: On an axial slice through a disc, put what you see from front to back in the order taught in this lesson.",
        "help": "The spinous process is the bony ridge you can feel along the back.",
        "feedback": {
          "correct": "Right: from front to back come the disc, vertebral canal, bony arch, and spinous process.",
          "incorrect": "Move from the front of the body toward the back: the disc comes first, and the spinous process is at the very back."
        },
        "prompt": "On an axial slice through a disc, put what you see from front to back in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:m28:aula-04:i4:2": "The vertebral canal, behind the disc",
          "item:rtg-2026:m28:aula-04:i4:3": "The bony arch, surrounding the canal",
          "item:rtg-2026:m28:aula-04:i4:1": "The disc, in front",
          "item:rtg-2026:m28:aula-04:i4:4": "The spinous process, at the posterior tip"
        }
      },
      "interaction:rtg-2026:m28:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Picture one axial slice through the middle of an intervertebral disc and another through the middle of the vertebral body just below it. On the second slice, what no longer appears in front of the canal?",
        "help": "Think about what the slice passes through at each height in the stack.",
        "feedback": {
          "correct": "Right: at the mid-body level, bone of the vertebral body takes the disc's place in front of the canal.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Picture one axial slice through the middle of an intervertebral disc and another through the middle of the vertebral body just below it. On the second slice, what no longer appears in front of the canal?",
        "options": {
          "option:rtg-2026:m28:aula-04:i5:a": {
            "label": "The spinous process",
            "explanation": "The spinous process sits behind the canal, not in front of it."
          },
          "option:rtg-2026:m28:aula-04:i5:b": {
            "label": "The disc with its soft core",
            "explanation": "Right: at the mid-body level, bone of the vertebral body takes the disc's place in front of the canal."
          },
          "option:rtg-2026:m28:aula-04:i5:c": {
            "label": "The vertebral body",
            "explanation": "The vertebral body is exactly what now appears in front of the canal."
          },
          "option:rtg-2026:m28:aula-04:i5:d": {
            "label": "Nothing: the front stays identical",
            "explanation": "It does change: the slice moved from the disc level down into the vertebral body."
          }
        }
      },
      "step:rtg-2026:m28:aula-04:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can connect the stack shown on a sagittal slice to the single level shown on an axial slice, naming what sits in front of the canal. Here you only locate the parts; interpreting an exam belongs to another professional.",
        "dialogue": {
          "lines": [
            {
              "text": "Before describing a spine image, name the plane and the slice level. Everything else follows."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m28:aula-05": {
      "step:rtg-2026:m28:aula-05:abertura": {
        "kind": "presentation",
        "title": "Three Planes, One Body",
        "body": "Today you will learn to recognize axial, coronal, and sagittal planes on real CT scans.",
        "dialogue": {
          "setting": "Imaging lab, study workstation",
          "lines": [
            {
              "text": "I got three images of the same simulated patient: one looks like the body from the front, one from the side, and one from above. How do I tell which is which?"
            },
            {
              "text": "Look at the overall shape and the spine. The spine shows up differently in each plane, and so do the lungs when they are included."
            },
            {
              "text": "Stick to what jumps right out: the slice shape, the lungs, and the spine."
            }
          ]
        }
      },
      "step:rtg-2026:m28:aula-05:conceito": {
        "kind": "presentation",
        "title": "Three planes, three distinct looks",
        "body": "The same CT volume produces slices in three planes. In the axial plane, the torso appears as an oval viewed from the feet; in the chest, the lungs form two large dark areas, one on each side, and the spine is a bright block at the back. In the coronal plane, the body appears from the front in a tall image, with a bright vertical row of vertebrae in the center and symmetric sides. In the sagittal plane, the body appears from the side, with the spine as a bright curved row off-center.",
        "keyPoints": [
          "Axial: oval torso with the spine in back.",
          "Coronal: body from the front, spine centered, similar sides.",
          "Sagittal: body from the side, spine off-center."
        ]
      },
      "interaction:rtg-2026:m28:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Recall M02. A standing anatomical model is sliced from top to bottom by a plane passing through both ears. Which plane is that?",
        "help": "Ask which two halves of the body end up on either side of the cut.",
        "feedback": {
          "correct": "Right: a plane through both ears divides the body into anterior and posterior halves.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Recall M02. A standing anatomical model is sliced from top to bottom by a plane passing through both ears. Which plane is that?",
        "options": {
          "option:rtg-2026:m28:aula-05:i1:a": {
            "label": "The sagittal plane",
            "explanation": "A sagittal plane would pass between the eyes, dividing right from left."
          },
          "option:rtg-2026:m28:aula-05:i1:b": {
            "label": "The axial plane",
            "explanation": "An axial plane is horizontal, dividing top from bottom."
          },
          "option:rtg-2026:m28:aula-05:i1:c": {
            "label": "The coronal plane",
            "explanation": "Right: a plane through both ears divides the body into anterior and posterior halves."
          },
          "option:rtg-2026:m28:aula-05:i1:d": {
            "label": "None: that cut has no standard name",
            "explanation": "It does have a name: it is one of the three anatomical planes you already learned."
          }
        }
      },
      "interaction:rtg-2026:m28:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Comparison: You received three CT scans of the same simulated patient. Which one is in the sagittal plane?",
        "help": "In the sagittal plane, the body is seen from the side and the two halves of the image are not mirror images.",
        "feedback": {
          "correct": "Right. The reference archive classifies this scan as sagittal: the body is seen from the side and the spine forms a bright curved row off-center.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "You received three CT scans of the same simulated patient. Which one is in the sagittal plane?",
        "options": {
          "option:rtg-2026:m28:aula-05:i2:a": {
            "label": "Image A",
            "explanation": "Right. The reference archive classifies this scan as sagittal: the body is seen from the side and the spine forms a bright curved row off-center.",
            "imageAlt": "Grayscale CT image in a narrow portrait format. A column of bright, rounded structures runs from top to bottom, curving at the lower end. There are no visible text markers."
          },
          "option:rtg-2026:m28:aula-05:i2:b": {
            "label": "Image B",
            "explanation": "The reference archive classifies this scan as axial: the torso forms an oval, with the lungs as two dark areas and the spine at the back.",
            "imageAlt": "Grayscale CT image on a black background, in landscape format. Two large dark areas flank a bright central region, and there is a letter P in the lower left corner. There are no other text markers."
          },
          "option:rtg-2026:m28:aula-05:i2:c": {
            "label": "Image C",
            "explanation": "The reference archive classifies this scan as coronal: the body is seen from the front in a tall image, with the spine centered and similar sides.",
            "imageAlt": "Grayscale CT image on a black background, in portrait format. A bright vertical column runs down the center of the torso between softer gray structures. There are no text markers."
          }
        }
      },
      "interaction:rtg-2026:m28:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each plane or structure to what appears on the CT scan.",
        "help": "Ask from which direction you see the body in each plane and where the spine lands.",
        "feedback": {
          "correct": "Right: each plane has a clear look, and the lungs stand out on an axial chest slice.",
          "incorrect": "Think about which angle you are viewing the body from and where the spine sits on the image."
        },
        "prompt": "Match each plane or structure to what appears on the CT scan.",
        "pairs": {
          "pair:rtg-2026:m28:aula-05:i3:1": {
            "left": "Axial plane",
            "right": "Oval torso, with the spine in back"
          },
          "pair:rtg-2026:m28:aula-05:i3:2": {
            "left": "Coronal plane",
            "right": "Body seen from the front, spine in the center"
          },
          "pair:rtg-2026:m28:aula-05:i3:3": {
            "left": "Sagittal plane",
            "right": "Body seen from the side, spine off-center"
          },
          "pair:rtg-2026:m28:aula-05:i3:4": {
            "left": "Lungs, axial chest slice",
            "right": "Two large dark areas, one on each side"
          }
        }
      },
      "interaction:rtg-2026:m28:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Judge each statement about imaging planes on CT scans.",
        "help": "Picture where the spine appears in each plane.",
        "feedback": {
          "correct": "You distinguished each plane by the spine's position and the slice's overall shape.",
          "incorrect": "Reread the concept: the spine lands in a different spot in each of the three planes."
        },
        "prompt": "Judge each statement about imaging planes on CT scans.",
        "statements": {
          "statement:rtg-2026:m28:aula-05:i4:1": {
            "text": "On an axial chest slice, the lungs appear as two dark areas, one on each side.",
            "explanation": "True: on an axial chest slice, there is a dark lung area on each side."
          },
          "statement:rtg-2026:m28:aula-05:i4:2": {
            "text": "On a coronal slice, the spine is a single round bright block at the bottom of the image.",
            "explanation": "False: that single posterior block is axial; on a coronal slice, the spine is a vertical row."
          },
          "statement:rtg-2026:m28:aula-05:i4:3": {
            "text": "On a sagittal slice, the spine stays centered and both halves mirror each other.",
            "explanation": "False: on a sagittal slice, the body is seen from the side, the spine is off-center, and the halves do not mirror each other."
          },
          "statement:rtg-2026:m28:aula-05:i4:4": {
            "text": "On an axial slice, the body appears from the side in a tall image.",
            "explanation": "False: a tall side view is sagittal; on an axial slice, the torso is an oval viewed from the feet."
          }
        }
      },
      "interaction:rtg-2026:m28:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Comparison: Another series from the same simulated patient includes two images. Which one is in the coronal plane?",
        "help": "In the coronal plane, the body is seen from the front and the spine runs down the center of a tall image.",
        "feedback": {
          "correct": "Right. The reference archive classifies this scan as coronal: the body is seen from the front, with a centered vertical spine and similar sides.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Another series from the same simulated patient includes two images. Which one is in the coronal plane?",
        "options": {
          "option:rtg-2026:m28:aula-05:i5:a": {
            "label": "Image D",
            "explanation": "The reference archive classifies this scan as axial: the torso is an oval with the spine in back and dark lung areas along the edges.",
            "imageAlt": "Grayscale CT image on a black background, in landscape format. An oval outline of the body fills the image, and there is a letter P in the lower left corner. There are no other text markers."
          },
          "option:rtg-2026:m28:aula-05:i5:b": {
            "label": "Image E",
            "explanation": "Right. The reference archive classifies this scan as coronal: the body is seen from the front, with a centered vertical spine and similar sides.",
            "imageAlt": "Grayscale CT image on a black background, in portrait format. A bright vertical column runs down the center of the torso between softer gray structures. There are no text markers."
          }
        }
      },
      "step:rtg-2026:m28:aula-05:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can tell whether a CT scan is in the axial, coronal, or sagittal plane from the slice shape and spine position. Here you only recognize the plane; interpreting what is inside a clinical image is outside what you practiced.",
        "dialogue": {
          "lines": [
            {
              "text": "Plane first, description second. Without the plane, you cannot orient the image."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m28:aula-06": {
      "step:rtg-2026:m28:aula-06:abertura": {
        "kind": "presentation",
        "title": "What Level Am I At?",
        "body": "Today you will learn to identify the body level of an axial slice using the anatomical landmarks visible on it.",
        "dialogue": {
          "setting": "Imaging lab, study workstation",
          "lines": [
            {
              "text": "I have two loose axial slices and need to tell which one is higher in the body. Without slice numbers, how do I figure it out?"
            },
            {
              "text": "Use what you can clearly see: the lungs and the spine, plus the landmarks you already know for each level."
            },
            {
              "text": "Large lungs, small lungs, no lungs at all: each clue points to a different level."
            }
          ]
        }
      },
      "step:rtg-2026:m28:aula-06:conceito": {
        "kind": "presentation",
        "title": "Finding slice level by landmarks",
        "body": "In the chest, the lungs appear as large dark areas. Because the diaphragm is dome-shaped, upper abdominal organs rise into the center of slices near it, shrinking the dark lung areas toward the edges. That rule holds from the mid-chest downward; high near the neck, the lungs are also small. Below the diaphragm, no lungs appear: the upper abdomen slice in this lesson has no dark lung areas, and its black spots are bowel gas. From head to toe: neck, chest, upper abdomen, pelvis.",
        "keyPoints": [
          "From mid-chest down: smaller lung areas mean a lower slice.",
          "Below the diaphragm, lungs vanish; other landmarks show the level.",
          "Head to toe: neck, chest, upper abdomen, pelvis."
        ]
      },
      "interaction:rtg-2026:m28:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Recall M10. Moving downward through an axial series, which landmark appears right after the heart?",
        "help": "Think back to the M10 head-to-toe landmark order.",
        "feedback": {
          "correct": "Right: after the heart comes the dome of the liver, just below the diaphragm.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Recall M10. Moving downward through an axial series, which landmark appears right after the heart?",
        "options": {
          "option:rtg-2026:m28:aula-06:i1:a": {
            "label": "The dome of the liver",
            "explanation": "Right: after the heart comes the dome of the liver, just below the diaphragm."
          },
          "option:rtg-2026:m28:aula-06:i1:b": {
            "label": "The kidneys on either side of the spine",
            "explanation": "The kidneys appear farther down, below the upper liver."
          },
          "option:rtg-2026:m28:aula-06:i1:c": {
            "label": "The aortic bifurcation into the iliac arteries",
            "explanation": "The aortic bifurcation is a much lower landmark, near L4."
          },
          "option:rtg-2026:m28:aula-06:i1:d": {
            "label": "The neck, with the thyroid gland",
            "explanation": "The neck sits above the heart, not below it as you move downward."
          }
        }
      },
      "interaction:rtg-2026:m28:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Comparison: Both of these axial CT slices come from the same series, from the mid-chest downward. Which one is higher in the body?",
        "help": "Remember what happens to the lungs as slices approach the diaphragm.",
        "feedback": {
          "correct": "Right: the two dark lung areas are much larger, meaning this slice is farther above the diaphragm and higher in the body.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Both of these axial CT slices come from the same series, from the mid-chest downward. Which one is higher in the body?",
        "options": {
          "option:rtg-2026:m28:aula-06:i2:a": {
            "label": "Image A",
            "explanation": "This slice is lower: the dark lung areas have shrunk toward the edges because the slice sits closer to the diaphragm.",
            "imageAlt": "Grayscale CT image on a black background, in landscape format. An oval outline of the body fills the image, and there is a letter P in the lower left corner. There are no other text markers."
          },
          "option:rtg-2026:m28:aula-06:i2:b": {
            "label": "Image B",
            "explanation": "Right: the two dark lung areas are much larger, meaning this slice is farther above the diaphragm and higher in the body.",
            "imageAlt": "Grayscale CT image on a black background, in landscape format. Two large dark areas flank a bright central region, and there is a letter P in the lower left corner. There are no other text markers."
          }
        }
      },
      "interaction:rtg-2026:m28:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Conversation: Duda is practicing how to tell slice level from individual slices. Help her place each one.",
        "help": "Look at which landmarks appear at each level: lungs, upper abdominal organs, or bladder?",
        "feedback": {
          "correct": "You used lung size and pelvic landmarks to identify each slice level.",
          "incorrect": "Reread the concept: large lungs indicate the chest, while the bladder and femoral heads indicate the pelvis."
        },
        "prompt": "Duda is practicing how to tell slice level from individual slices. Help her place each one.",
        "turns": {
          "turn:rtg-2026:m28:aula-06:i3:1": {
            "line": "I opened a slice and see two large dark areas, one on each side, and a bright spine in back. What level am I at?",
            "options": {
              "option:rtg-2026:m28:aula-06:i3:1a": {
                "label": "At the chest level: the dark areas are the lungs.",
                "reply": "So I am in the chest. If those areas shrink, am I moving lower?"
              },
              "option:rtg-2026:m28:aula-06:i3:1b": {
                "label": "In the pelvis, because the spine shows up in back.",
                "reply": "Wait, did we see large dark areas in the pelvis? I don't think so."
              },
              "option:rtg-2026:m28:aula-06:i3:1c": {
                "label": "At any level: every axial slice has dark areas like that.",
                "reply": "Oh, so you can't tell the level just by looking?"
              }
            }
          },
          "turn:rtg-2026:m28:aula-06:i3:2": {
            "line": "Another slice from a different series shows the bladder behind the pubic bone and both femoral heads. What level is this?",
            "options": {
              "option:rtg-2026:m28:aula-06:i3:2a": {
                "label": "In the neck, next to the trachea.",
                "reply": "Wait, I didn't see any trachea on this slice..."
              },
              "option:rtg-2026:m28:aula-06:i3:2b": {
                "label": "In the pelvis, below the abdomen.",
                "reply": "Got it, so this slice is much lower than the chest."
              },
              "option:rtg-2026:m28:aula-06:i3:2c": {
                "label": "In the upper abdomen, at the level of the spleen.",
                "reply": "Hmm, I didn't see a spleen on this slice, just the bladder and bone."
              }
            }
          }
        }
      },
      "interaction:rtg-2026:m28:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Tap the image: On a slice with no lungs, Duda is looking for the organ that sits posteriorly against the body wall on the patient's left side. Tap it.",
        "help": "Look along the posterior outer edge on the patient's left side.",
        "feedback": {
          "correct": "Right: the spleen sits posteriorly against the wall on the patient's left; the left kidney sits farther inward beside the spine.",
          "incorrect": "That structure does not sit posteriorly against the wall on the patient's left: check the side and which organ touches the wall."
        },
        "prompt": "On a slice with no lungs, Duda is looking for the organ that sits posteriorly against the body wall on the patient's left side. Tap it.",
        "regions": {
          "region:rtg-2026:m28:aula-06:i4:1": "Liver",
          "region:rtg-2026:m28:aula-06:i4:2": "Spleen",
          "region:rtg-2026:m28:aula-06:i4:3": "Patient's left kidney",
          "region:rtg-2026:m28:aula-06:i4:4": "Vertebra"
        }
      },
      "interaction:rtg-2026:m28:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the slice levels in order from head to toe, as taught in this lesson.",
        "help": "Start with the level closest to the head.",
        "feedback": {
          "correct": "Right: from top to bottom come neck, chest, upper abdomen, and pelvis.",
          "incorrect": "Move from top to bottom through the body: the neck comes right below the head, and the pelvis is last."
        },
        "prompt": "Put the slice levels in order from head to toe, as taught in this lesson.",
        "items": {
          "item:rtg-2026:m28:aula-06:i5:1": "Neck: trachea, thyroid, and cervical vertebra",
          "item:rtg-2026:m28:aula-06:i5:4": "Pelvis: bladder, rectum, and femoral heads",
          "item:rtg-2026:m28:aula-06:i5:2": "Chest: lungs as large dark areas",
          "item:rtg-2026:m28:aula-06:i5:3": "Upper abdomen: liver, stomach, and spleen"
        }
      },
      "step:rtg-2026:m28:aula-06:fecho": {
        "kind": "presentation",
        "title": "What you can do now",
        "body": "You can identify the body level of an axial slice from the lungs and anatomical landmarks: neck, chest, upper abdomen, and pelvis. Here you only orient the slice; interpreting findings on a real scan is outside what you practiced.",
        "dialogue": {
          "lines": [
            {
              "text": "Level, plane, sides: once those three come naturally, any CT series makes sense."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m28:aula-01:c1": {
      "prompt": "On an upper abdominal slice, which structure appears as a band behind the stomach that ends near the spleen?",
      "options": {
        "option:rtg-2026:m28:aula-01:c1:a": "Pancreas",
        "option:rtg-2026:m28:aula-01:c1:b": "Kidney",
        "option:rtg-2026:m28:aula-01:c1:c": "Liver",
        "option:rtg-2026:m28:aula-01:c1:d": "Vertebra"
      },
      "feedback": {
        "correct": "Right: the pancreas lies behind the stomach and its tail ends near the spleen.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m28:aula-01:c2": {
      "prompt": "On which side of the patient does most of the stomach sit anteriorly?",
      "options": {
        "option:rtg-2026:m28:aula-01:c2:a": "On the patient's right side",
        "option:rtg-2026:m28:aula-01:c2:b": "At the midline, behind the spine",
        "option:rtg-2026:m28:aula-01:c2:c": "On the patient's left side",
        "option:rtg-2026:m28:aula-01:c2:d": "Directly over the right kidney"
      },
      "feedback": {
        "correct": "Right: the stomach occupies the anterior space on the patient's left side.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m28:aula-02:c1": {
      "prompt": "Along the pelvic midline, what sits right behind the bladder?",
      "options": {
        "option:rtg-2026:m28:aula-02:c1:a": "The pubic bone",
        "option:rtg-2026:m28:aula-02:c1:b": "The rectum",
        "option:rtg-2026:m28:aula-02:c1:c": "The femoral head",
        "option:rtg-2026:m28:aula-02:c1:d": "The pubic symphysis"
      },
      "feedback": {
        "correct": "Right: the rectum sits behind the bladder, in front of the sacrum and coccyx.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m28:aula-02:c2": {
      "prompt": "Where does the femoral head fit on each side of the pelvis?",
      "options": {
        "option:rtg-2026:m28:aula-02:c2:a": "Into the pubic symphysis",
        "option:rtg-2026:m28:aula-02:c2:b": "Into the coccyx",
        "option:rtg-2026:m28:aula-02:c2:c": "Into the obturator foramen",
        "option:rtg-2026:m28:aula-02:c2:d": "Into the acetabulum"
      },
      "feedback": {
        "correct": "Right: the femoral head fits into the acetabulum.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m28:aula-03:c1": {
      "prompt": "On an axial slice of the neck, which pair of structures runs together on each side, farther out from the trachea?",
      "options": {
        "option:rtg-2026:m28:aula-03:c1:a": "The trachea and the esophagus",
        "option:rtg-2026:m28:aula-03:c1:b": "The thyroid isthmus and thyroid lobes",
        "option:rtg-2026:m28:aula-03:c1:c": "The carotid artery and internal jugular vein",
        "option:rtg-2026:m28:aula-03:c1:d": "The vertebral body and spinal cord"
      },
      "feedback": {
        "correct": "Right: the artery and vein run together on each side, lateral to the thyroid.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m28:aula-03:c2": {
      "prompt": "Which description matches the thyroid on an axial slice of the neck?",
      "options": {
        "option:rtg-2026:m28:aula-03:c2:a": "Wraps around the front and sides of the trachea",
        "option:rtg-2026:m28:aula-03:c2:b": "Sits behind the esophagus, against the vertebra",
        "option:rtg-2026:m28:aula-03:c2:c": "Is a major blood vessel running along each side",
        "option:rtg-2026:m28:aula-03:c2:d": "Sits inside the canal of the cervical vertebra"
      },
      "feedback": {
        "correct": "Right: the thyroid wraps around the trachea in a butterfly shape.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m28:aula-04:c1": {
      "prompt": "On a sagittal slice, where does the vertebral canal lie relative to the vertebral bodies?",
      "options": {
        "option:rtg-2026:m28:aula-04:c1:a": "In front of the bodies, next to the disc",
        "option:rtg-2026:m28:aula-04:c1:b": "Inside each vertebral body on its own",
        "option:rtg-2026:m28:aula-04:c1:c": "Between the bodies, where the disc sits",
        "option:rtg-2026:m28:aula-04:c1:d": "Behind the bodies, along the entire stack"
      },
      "feedback": {
        "correct": "Right: the canal runs continuously behind the stack of vertebral bodies.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m28:aula-04:c2": {
      "prompt": "On an axial slice at the level of a disc, which structure appears in front of the canal?",
      "options": {
        "option:rtg-2026:m28:aula-04:c2:a": "The spinous process",
        "option:rtg-2026:m28:aula-04:c2:b": "The disc, with a soft core at center",
        "option:rtg-2026:m28:aula-04:c2:c": "Two ribs, one on each side",
        "option:rtg-2026:m28:aula-04:c2:d": "The canal of a second vertebra"
      },
      "feedback": {
        "correct": "Right: at a disc level, the intervertebral disc sits in front of the canal.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m28:aula-05:c1": {
      "prompt": "A CT scan shows the body from the front in a tall image, with the spine running down the center and similar sides. Which plane is it?",
      "options": {
        "option:rtg-2026:m28:aula-05:c1:a": "Coronal",
        "option:rtg-2026:m28:aula-05:c1:b": "Sagittal",
        "option:rtg-2026:m28:aula-05:c1:c": "Axial",
        "option:rtg-2026:m28:aula-05:c1:d": "Midsagittal"
      },
      "feedback": {
        "correct": "Right: front view with similar sides indicates the coronal plane.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m28:aula-05:c2": {
      "prompt": "Which combination describes an axial chest CT slice?",
      "options": {
        "option:rtg-2026:m28:aula-05:c2:a": "Body from the side, curved spine off-center",
        "option:rtg-2026:m28:aula-05:c2:b": "Body from the front in a tall image, spine centered",
        "option:rtg-2026:m28:aula-05:c2:c": "One dark lung area and the spine at the front",
        "option:rtg-2026:m28:aula-05:c2:d": "Oval torso, two dark lung areas, and spine in back"
      },
      "feedback": {
        "correct": "Right: an oval torso, lungs on both sides, and spine in back identify an axial chest slice.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m28:aula-06:c1": {
      "prompt": "From the mid-chest downward, the dark lung areas shrink as slices approach the diaphragm. Why?",
      "options": {
        "option:rtg-2026:m28:aula-06:c1:a": "The patient breathes less on lower slices",
        "option:rtg-2026:m28:aula-06:c1:b": "Abdominal organs fill the center under the dome",
        "option:rtg-2026:m28:aula-06:c1:c": "The lungs end near the top of the chest",
        "option:rtg-2026:m28:aula-06:c1:d": "The spine grows larger and replaces the lungs"
      },
      "feedback": {
        "correct": "Right: the diaphragm is dome-shaped, so abdominal organs rise into the center and push the lungs toward the edges.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m28:aula-06:c2": {
      "prompt": "An axial slice with no lungs shows, along the midline from front to back, the pubic bone, bladder, and rectum. What level is it?",
      "options": {
        "option:rtg-2026:m28:aula-06:c2:a": "Neck",
        "option:rtg-2026:m28:aula-06:c2:b": "Chest",
        "option:rtg-2026:m28:aula-06:c2:c": "Pelvis",
        "option:rtg-2026:m28:aula-06:c2:d": "Upper abdomen"
      },
      "feedback": {
        "correct": "Right: the pubic bone, bladder, and rectum identify the pelvis.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m28:aula-01": {
      "hook": "Complete the sentence: the liver occupies the patient's ... side, while the stomach and spleen sit on the opposite side.",
      "guided": {
        "prompt": "Which organ occupies a large share of the slice on the patient's right side?",
        "options": {
          "option:rtg-2026:m28:aula-01:rg:a": "The spleen",
          "option:rtg-2026:m28:aula-01:rg:b": "The liver",
          "option:rtg-2026:m28:aula-01:rg:c": "The stomach",
          "option:rtg-2026:m28:aula-01:rg:d": "The pancreas"
        },
        "feedback": {
          "correct": "Right: the liver occupies the patient's right side.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "On a cross-sectional model, a classmate points to a narrow band behind the stomach and calls it the kidney. How do you correct that?",
        "options": {
          "option:rtg-2026:m28:aula-01:rt:a": "It is the spleen, crossing the entire slice",
          "option:rtg-2026:m28:aula-01:rt:b": "That is right: the kidney lies behind the stomach",
          "option:rtg-2026:m28:aula-01:rt:c": "It is the vertebra, sitting behind the stomach",
          "option:rtg-2026:m28:aula-01:rt:d": "It is the pancreas; the kidney sits by the spine"
        },
        "feedback": {
          "correct": "Right: the band behind the stomach is the pancreas.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m28:aula-02": {
      "hook": "Complete the sentence: along the midline from front to back come the pubic symphysis, the ..., and the rectum.",
      "guided": {
        "prompt": "Along the pelvic midline, which structure sits between the pubic symphysis and the rectum?",
        "options": {
          "option:rtg-2026:m28:aula-02:rg:a": "The acetabulum",
          "option:rtg-2026:m28:aula-02:rg:b": "The sacrum",
          "option:rtg-2026:m28:aula-02:rg:c": "The bladder",
          "option:rtg-2026:m28:aula-02:rg:d": "The femoral head"
        },
        "feedback": {
          "correct": "Right: the bladder sits between the pubic bone and the rectum.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In a diagram from another textbook, the space between the bladder and the rectum is left blank. Duda asks what goes there. What do you say?",
        "options": {
          "option:rtg-2026:m28:aula-02:rt:a": "Organs there vary by sex, so the diagram omits them",
          "option:rtg-2026:m28:aula-02:rt:b": "The same organ always sits there, left out by mistake",
          "option:rtg-2026:m28:aula-02:rt:c": "It is only fat tissue, so textbooks never draw it",
          "option:rtg-2026:m28:aula-02:rt:d": "The diagram is incomplete and cannot be used for study"
        },
        "feedback": {
          "correct": "Right: the blank space is intentional because the organs in that region vary by sex.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m28:aula-03": {
      "hook": "Complete the sentence: on a neck slice, the thyroid wraps around the ... and sides of the trachea.",
      "guided": {
        "prompt": "Which part of the thyroid crosses in front of the trachea?",
        "options": {
          "option:rtg-2026:m28:aula-03:rg:a": "The esophagus",
          "option:rtg-2026:m28:aula-03:rg:b": "The jugular vein",
          "option:rtg-2026:m28:aula-03:rg:c": "The lobe, behind the trachea",
          "option:rtg-2026:m28:aula-03:rg:d": "The isthmus"
        },
        "feedback": {
          "correct": "Right: the isthmus links the two lobes across the front.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "On a cross-sectional neck model, a classmate says the flattened tube behind the trachea is an artery. How do you respond?",
        "options": {
          "option:rtg-2026:m28:aula-03:rt:a": "I agree, every flattened structure is an artery",
          "option:rtg-2026:m28:aula-03:rt:b": "The structure behind the trachea is the esophagus",
          "option:rtg-2026:m28:aula-03:rt:c": "The entire thyroid gland sits behind the trachea",
          "option:rtg-2026:m28:aula-03:rt:d": "That is the spinal cord directly behind the trachea"
        },
        "feedback": {
          "correct": "Right: the tube sitting behind the trachea is the esophagus.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m28:aula-04": {
      "hook": "Complete the sentence: on a sagittal slice, the vertebral bodies and the ... form a stack.",
      "guided": {
        "prompt": "Which structure sits between two vertebral bodies like a cushion?",
        "options": {
          "option:rtg-2026:m28:aula-04:rg:a": "The intervertebral disc",
          "option:rtg-2026:m28:aula-04:rg:b": "The spinous process",
          "option:rtg-2026:m28:aula-04:rg:c": "The vertebral foramen",
          "option:rtg-2026:m28:aula-04:rg:d": "The pubic symphysis"
        },
        "feedback": {
          "correct": "Right: the disc sits between two vertebral bodies and cushions load.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Duda holds up a spine image showing a vertical stack of blocks and discs and calls it an axial slice. How do you correct her?",
        "options": {
          "option:rtg-2026:m28:aula-04:rt:a": "It is coronal, since every vertical slice is coronal",
          "option:rtg-2026:m28:aula-04:rt:b": "That is right: axial slices show the entire stack",
          "option:rtg-2026:m28:aula-04:rt:c": "It is sagittal, showing the stack from the side",
          "option:rtg-2026:m28:aula-04:rt:d": "It is axial, just reconstructed much thinner"
        },
        "feedback": {
          "correct": "Right: a stack viewed from the side is sagittal; axial shows a single level.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m28:aula-05": {
      "hook": "Complete the sentence: in the sagittal plane, the body appears from the ... and the spine sits off-center.",
      "guided": {
        "prompt": "In which plane does the body appear from the side?",
        "options": {
          "option:rtg-2026:m28:aula-05:rg:a": "Coronal",
          "option:rtg-2026:m28:aula-05:rg:b": "Sagittal",
          "option:rtg-2026:m28:aula-05:rg:c": "Axial",
          "option:rtg-2026:m28:aula-05:rg:d": "None, only on plain radiographs"
        },
        "feedback": {
          "correct": "Right: the sagittal plane shows the body from the side.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In a practice head CT series, one image shows the head from the front with both sides looking symmetric. Which plane is it in?",
        "options": {
          "option:rtg-2026:m28:aula-05:rt:a": "Sagittal",
          "option:rtg-2026:m28:aula-05:rt:b": "Axial",
          "option:rtg-2026:m28:aula-05:rt:c": "Coronal",
          "option:rtg-2026:m28:aula-05:rt:d": "None: the head has no planes"
        },
        "feedback": {
          "correct": "Right: a front view with symmetric sides is coronal, whether for the head or torso.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m28:aula-06": {
      "hook": "Complete the sentence: above the chest sits the ..., and below the upper abdomen sits the pelvis.",
      "guided": {
        "prompt": "Which body level sits directly above the chest?",
        "options": {
          "option:rtg-2026:m28:aula-06:rg:a": "The pelvis",
          "option:rtg-2026:m28:aula-06:rg:b": "The upper abdomen",
          "option:rtg-2026:m28:aula-06:rg:c": "None: the chest is the highest level",
          "option:rtg-2026:m28:aula-06:rg:d": "The neck"
        },
        "feedback": {
          "correct": "Right: the neck sits above the chest.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "At the workstation, Duda says a slice with small dark lung areas and a large organ on the patient's right must be near the diaphragm. Which answer agrees?",
        "options": {
          "option:rtg-2026:m28:aula-06:rt:a": "Near the diaphragm, between chest and abdomen",
          "option:rtg-2026:m28:aula-06:rt:b": "In the neck, because dark areas are visible",
          "option:rtg-2026:m28:aula-06:rt:c": "In the pelvis, because there is a large organ",
          "option:rtg-2026:m28:aula-06:rt:d": "In the mid-chest, where the lungs are large"
        },
        "feedback": {
          "correct": "Right: small lung areas alongside an upper abdominal organ mark the chest-to-abdomen transition.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
