// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M10_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m10",
  "unitId": "unit:rtg-2026:m10",
  "contentVersion": "rtg-2026-m10-v1",
  "locale": "en-US",
  "materialSha256": "347020fef7d552a7d66a931ed102faa47e9a5055163284bc3ae124b32f3d5893",
  "presentation": {
    "title": "Cross-Sectional Anatomy and CT Basics",
    "description": "Orient an axial slice and follow CT from the scout image to the reconstructed series. Learn how windowing and slice thickness affect the image and how dose indicators describe scanner output.",
    "unitTitle": "Cross-Sectional Anatomy and CT Basics",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Cross-Sectional Anatomy and CT Basics."
    }
  },
  "activities": {
    "activity:rtg-2026:m10:aula-01": {
      "step:rtg-2026:m10:aula-01:abertura": {
        "kind": "presentation",
        "title": "Navigating Axial Slices",
        "body": "Locate an axial slice in the stack and identify which side of the patient each edge of the screen shows.",
        "dialogue": {
          "setting": "Practice workstation in the imaging lab",
          "lines": [
            {
              "text": "I opened the practice series and saw more than a hundred similar images. I scroll and things shift a little. How do I know where I am in the body?"
            },
            {
              "text": "Picture a stack of slices. Each image has its own place in the stack. Scroll to move from one end to the other."
            },
            {
              "text": "Two questions, then. What level is this slice at, and which side of the patient does each edge show?"
            }
          ]
        }
      },
      "step:rtg-2026:m10:aula-01:conceito": {
        "kind": "presentation",
        "title": "Find the level and read the markers",
        "body": "A CT axial series is a stack of slices from head to feet. Scroll through the stack by image number and position. To find your level, look for landmarks in this order: the heart between the lungs, the liver just below the diaphragm, the kidneys beside the spine, and the aortic bifurcation near L4. Axial images are usually displayed as though you're looking from the patient's feet toward their head. The patient's right appears on the left of the screen. When the patient is lying faceup, the anterior side is at the top. Check the R, L, A, and P markers.",
        "keyPoints": [
          "An axial series is a stack of slices from head to feet.",
          "Anatomic landmarks help you tell where a slice is in the body.",
          "The patient's right appears on screen left. Verify it with the markers."
        ]
      },
      "interaction:rtg-2026:m10:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In M02 you learned the usual axial CT display convention. From where do you view the patient lying faceup?",
        "help": "Where would you stand so that the patient's right is on your left?",
        "feedback": {
          "correct": "Yes. Picture yourself at the foot of the table. The patient's right is on your left.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In M02 you learned the usual axial CT display convention. From where do you view the patient lying faceup?",
        "options": {
          "option:rtg-2026:m10:aula-01:i1:a": {
            "label": "From the head toward the feet",
            "explanation": "From the head, your sides would line up with the patient's. For the usual display, picture yourself at the foot of the table."
          },
          "option:rtg-2026:m10:aula-01:i1:b": {
            "label": "From the feet toward the head",
            "explanation": "Yes. Picture yourself at the foot of the table. The patient's right is on your left."
          },
          "option:rtg-2026:m10:aula-01:i1:c": {
            "label": "From above, looking down at the patient's face",
            "explanation": "That would give you a front view of the whole body. For an axial slice, imagine looking along the length of the body."
          },
          "option:rtg-2026:m10:aula-01:i1:d": {
            "label": "From the patient's right side",
            "explanation": "From the side, you'd see front and back, as in a sagittal slice. An axial slice is displayed along the body's long axis."
          }
        }
      },
      "interaction:rtg-2026:m10:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Scroll through a practice axial series from head to feet. Put the landmarks in the order shown in this simplified model.",
        "help": "Start above the diaphragm and finish closer to the pelvis.",
        "feedback": {
          "correct": "You started in the chest, passed the diaphragm into the abdomen, and reached the aortic bifurcation. These landmarks locate the slice without its number.",
          "incorrect": "Check the level of each landmark. The heart is in the chest, the liver sits against the diaphragm, the kidneys lie lower, and the aorta divides near L4."
        },
        "prompt": "Scroll through a practice axial series from head to feet. Put the landmarks in the order shown in this simplified model.",
        "items": {
          "item:rtg-2026:m10:aula-01:i2:4": "Aorta dividing into the common iliac arteries",
          "item:rtg-2026:m10:aula-01:i2:1": "Heart between the lungs",
          "item:rtg-2026:m10:aula-01:i2:3": "Kidneys on either side of the spine",
          "item:rtg-2026:m10:aula-01:i2:2": "Dome of the liver just below the diaphragm"
        }
      },
      "interaction:rtg-2026:m10:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: A patient is lying faceup in an axial image displayed conventionally. Match each screen edge to the part of the body it shows.",
        "help": "Stand at the foot of the table in your mind. Where is the patient's sternum? Where is their right hand?",
        "feedback": {
          "correct": "The patient's right and left are reversed from yours. The front is at the top and the back is at the bottom. Check R, L, A, and P in each series.",
          "incorrect": "Picture yourself at the foot of the table, looking toward the head of a patient lying faceup. Where are the patient's right side and the front of their body?"
        },
        "prompt": "A patient is lying faceup in an axial image displayed conventionally. Match each screen edge to the part of the body it shows.",
        "pairs": {
          "pair:rtg-2026:m10:aula-01:i3:1": {
            "left": "Left edge of the screen",
            "right": "Right side of the patient"
          },
          "pair:rtg-2026:m10:aula-01:i3:2": {
            "left": "Right edge of the screen",
            "right": "Left side of the patient"
          },
          "pair:rtg-2026:m10:aula-01:i3:3": {
            "left": "Top edge of the screen",
            "right": "Anterior side of the body"
          },
          "pair:rtg-2026:m10:aula-01:i3:4": {
            "left": "Bottom edge of the screen",
            "right": "Posterior side, against the table"
          }
        }
      },
      "interaction:rtg-2026:m10:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: How should Duda scroll to reach the kidneys?",
        "help": "Decide whether the kidneys are above or below the heart. Then check which direction the numbers go.",
        "feedback": {
          "correct": "Yes. The kidneys are in the abdomen below the diaphragm. Higher image numbers move you toward the feet in this series.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How should Duda scroll to reach the kidneys?",
        "context": "Duda stops at a practice axial slice showing both lungs and the heart between them. She wants to see the kidneys. In this series, image numbers increase as you move toward the feet.",
        "options": {
          "option:rtg-2026:m10:aula-01:i4:a": {
            "label": "Go back to lower image numbers, toward the neck",
            "explanation": "Lower image numbers lead toward the neck in this series. The kidneys are below the diaphragm. Check which way the stack runs."
          },
          "option:rtg-2026:m10:aula-01:i4:b": {
            "label": "Stay on this slice and change the display brightness",
            "explanation": "Brightness changes how the current slice looks. Scroll through the stack to reach another level of the body."
          },
          "option:rtg-2026:m10:aula-01:i4:c": {
            "label": "Look for the kidneys near the top of this slice",
            "explanation": "The kidneys aren't at the level of the heart. Look lower in the stack, beside the spine."
          },
          "option:rtg-2026:m10:aula-01:i4:d": {
            "label": "Go to higher image numbers past the diaphragm",
            "explanation": "Yes. The kidneys are in the abdomen below the diaphragm. Higher image numbers move you toward the feet in this series."
          }
        }
      },
      "interaction:rtg-2026:m10:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: R is at the left edge and A is at the top of a practice axial slice. You see a structure in the lower right of the screen. Where is it on the patient?",
        "help": "Use one marker at a time. First decide front or back, then the patient's right or left.",
        "feedback": {
          "correct": "Yes. The bottom is opposite A, so it's posterior. The right edge is opposite R, so it shows the patient's left.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "R is at the left edge and A is at the top of a practice axial slice. You see a structure in the lower right of the screen. Where is it on the patient?",
        "options": {
          "option:rtg-2026:m10:aula-01:i5:a": {
            "label": "Anterior, on the patient's right side",
            "explanation": "Anterior is near the A at the top. The R is on the other edge. Check both markers before describing the location."
          },
          "option:rtg-2026:m10:aula-01:i5:b": {
            "label": "Anterior, on the patient's left side",
            "explanation": "You have the correct side. The structure is at the bottom, away from A. Which edge shows the patient's back?"
          },
          "option:rtg-2026:m10:aula-01:i5:c": {
            "label": "Posterior, on the patient's left side",
            "explanation": "Yes. The bottom is opposite A, so it's posterior. The right edge is opposite R, so it shows the patient's left."
          },
          "option:rtg-2026:m10:aula-01:i5:d": {
            "label": "Posterior, on the patient's right side",
            "explanation": "Posterior is correct. R marks the screen's left edge, and the right edge shows the patient's left."
          }
        }
      },
      "step:rtg-2026:m10:aula-01:fecho": {
        "kind": "presentation",
        "title": "Locating yourself in a CT series",
        "body": "Use landmarks to identify an axial slice's level and decide which way to scroll. Check the markers to describe a structure relative to the patient.",
        "dialogue": {
          "lines": [
            {
              "text": "Before describing a slice, find your level and locate the patient's right and front."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m10:aula-02": {
      "step:rtg-2026:m10:aula-02:abertura": {
        "kind": "presentation",
        "title": "Chest and Abdomen in Cross-Section",
        "body": "Locate chest and abdominal structures on an axial slice and find them again in another plane.",
        "dialogue": {
          "setting": "Study room with an anatomy atlas open",
          "lines": [
            {
              "text": "I can find the heart on the chest slice. When Caio switches to coronal, it looks like a different body."
            },
            {
              "text": "It's the same volume from another angle. The structures at the back on axial images stay at the back. Different screen edges show them."
            },
            {
              "text": "Before you change planes, describe where the structure is in the patient. Which side is it on? What's in front of, behind, above, or below it?"
            }
          ]
        }
      },
      "step:rtg-2026:m10:aula-02:conceito": {
        "kind": "presentation",
        "title": "Anatomic relationships stay the same",
        "body": "The heart lies in the mediastinum between the lungs, behind the sternum and in front of the spine. Its apex points toward the patient's left. The descending aorta runs beside the spine on the left. The liver occupies the right upper abdomen just below the diaphragm. The kidneys sit posteriorly on either side of the spine, with the right kidney a little lower. The inferior vena cava runs up on the patient's right, to the right of the aorta. These relationships hold in axial, coronal, and sagittal planes. This is a simplified guide, and anatomy varies among patients.",
        "keyPoints": [
          "The heart sits between the lungs and behind the sternum. Its apex points toward the patient's left.",
          "The liver is on the right. The kidneys lie posteriorly beside the spine. The aorta is on the left, and the inferior vena cava is on the right.",
          "The relationship between neighboring structures holds in every plane."
        ]
      },
      "interaction:rtg-2026:m10:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In a conventional axial display, where on the screen does the liver normally appear, given that it's on the patient's right?",
        "help": "Picture the viewer at the foot of the table. Which side shows the patient's right?",
        "feedback": {
          "correct": "Yes. The liver is on the patient's right, which appears on the left of the screen.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In a conventional axial display, where on the screen does the liver normally appear, given that it's on the patient's right?",
        "options": {
          "option:rtg-2026:m10:aula-02:i1:a": {
            "label": "At the right edge of the screen",
            "explanation": "The usual convention reverses the sides from your perspective. The patient's right appears on the left of the screen."
          },
          "option:rtg-2026:m10:aula-02:i1:b": {
            "label": "At the top of the screen",
            "explanation": "The top shows anterior anatomy. Look to the side edges for right and left."
          },
          "option:rtg-2026:m10:aula-02:i1:c": {
            "label": "At the left edge of the screen",
            "explanation": "Yes. The liver is on the patient's right, which appears on the left of the screen."
          },
          "option:rtg-2026:m10:aula-02:i1:d": {
            "label": "At the bottom of the screen",
            "explanation": "The bottom shows the posterior side against the table. Which edges show right and left?"
          }
        }
      },
      "interaction:rtg-2026:m10:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Before opening a slice at the level of the heart, predict which structure will appear just in front of the heart near the top when the patient is lying faceup.",
        "help": "One bony structure is in front of the heart and another is behind it. Which is anterior?",
        "feedback": {
          "correct": "Yes. The front surface of the heart lies just behind the sternum and costal cartilage.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Before opening a slice at the level of the heart, predict which structure will appear just in front of the heart near the top when the patient is lying faceup.",
        "options": {
          "option:rtg-2026:m10:aula-02:i2:a": {
            "label": "The sternum",
            "explanation": "Yes. The front surface of the heart lies just behind the sternum and costal cartilage."
          },
          "option:rtg-2026:m10:aula-02:i2:b": {
            "label": "The spine",
            "explanation": "The spine lies behind the heart, near the bottom of the screen. Look for another bony structure in front of it."
          },
          "option:rtg-2026:m10:aula-02:i2:c": {
            "label": "The liver",
            "explanation": "The liver lies below the diaphragm. Look for it on lower slices rather than using it at the level of the heart."
          },
          "option:rtg-2026:m10:aula-02:i2:d": {
            "label": "The kidneys",
            "explanation": "The kidneys lie behind other abdominal structures, next to the spine. They are below the level of the heart."
          }
        }
      },
      "interaction:rtg-2026:m10:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each structure to its expected location on a conventional axial slice of the upper abdomen.",
        "help": "Locate each structure on the patient before looking at the screen. Remember that the sides appear reversed.",
        "feedback": {
          "correct": "The liver is on the patient's right, and the kidneys are posterior. Beside the spine, the aorta is on the patient's left and the inferior vena cava is on the right.",
          "incorrect": "First name the side of the patient, then match it to the screen. The aorta lies to the patient's left and the inferior vena cava to the right."
        },
        "prompt": "Match each structure to its expected location on a conventional axial slice of the upper abdomen.",
        "pairs": {
          "pair:rtg-2026:m10:aula-02:i3:1": {
            "left": "Liver",
            "right": "On the left of the screen, on the patient's right"
          },
          "pair:rtg-2026:m10:aula-02:i3:2": {
            "left": "Kidneys",
            "right": "Toward the bottom, one on either side of the spine"
          },
          "pair:rtg-2026:m10:aula-02:i3:3": {
            "left": "Aorta",
            "right": "Beside the spine on the patient's left"
          },
          "pair:rtg-2026:m10:aula-02:i3:4": {
            "left": "Inferior vena cava",
            "right": "Beside the spine on the patient's right"
          }
        }
      },
      "interaction:rtg-2026:m10:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What should Duda do about the discrepancy?",
        "help": "What do you expect on the patient's right? Who can decide what to do when the image shows something different?",
        "feedback": {
          "correct": "Yes. A liver on the side marked left could reflect an orientation error or an anatomic variant. The team verifies the series and decides.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What should Duda do about the discrepancy?",
        "context": "In the simulation, Duda opens an axial series of the upper abdomen. The liver appears near the edge marked L. The practice record doesn't explain it. Caio is next door.",
        "options": {
          "option:rtg-2026:m10:aula-02:i4:a": {
            "label": "Swap the image markers so the liver is on the R side",
            "explanation": "Changing a marker on your own removes a clue and could record the wrong side. Ask the team to verify it."
          },
          "option:rtg-2026:m10:aula-02:i4:b": {
            "label": "Pause, describe the issue, and ask Caio to check",
            "explanation": "Yes. A liver on the side marked left could reflect an orientation error or an anatomic variant. The team verifies the series and decides."
          },
          "option:rtg-2026:m10:aula-02:i4:c": {
            "label": "Continue because the letter doesn't change the anatomy shown",
            "explanation": "The marker connects the image to the patient's side. Continuing would carry an unresolved laterality question into the next steps."
          },
          "option:rtg-2026:m10:aula-02:i4:d": {
            "label": "Write in the chart that the patient has reversed organs",
            "explanation": "That would be drawing a conclusion beyond the student's role. The orientation may be wrong. Describe what you see and ask for help."
          }
        }
      },
      "interaction:rtg-2026:m10:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: On a practice coronal slice, markers place the patient's right on screen left and the head at the top. The slice passes through the back of the abdomen. Where would you expect the kidneys?",
        "help": "Locate the kidneys on the patient. Then think about which sides a coronal slice shows.",
        "feedback": {
          "correct": "Yes. The kidneys lie beside the spine in the posterior abdomen. Any plane that passes through both shows that relationship.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "On a practice coronal slice, markers place the patient's right on screen left and the head at the top. The slice passes through the back of the abdomen. Where would you expect the kidneys?",
        "options": {
          "option:rtg-2026:m10:aula-02:i5:a": {
            "label": "One above the other, both on screen right",
            "explanation": "The kidneys are a pair, one on each side of the spine."
          },
          "option:rtg-2026:m10:aula-02:i5:b": {
            "label": "At the top of the screen, above the diaphragm",
            "explanation": "The chest is above the diaphragm. The kidneys are below it in the abdomen."
          },
          "option:rtg-2026:m10:aula-02:i5:c": {
            "label": "Only one, because the coronal plane separates right from left",
            "explanation": "The sagittal plane separates right from left. The coronal plane separates front from back and shows both sides together."
          },
          "option:rtg-2026:m10:aula-02:i5:d": {
            "label": "Below the diaphragm, one on each side of the spine",
            "explanation": "Yes. The kidneys lie beside the spine in the posterior abdomen. Any plane that passes through both shows that relationship."
          }
        }
      },
      "step:rtg-2026:m10:aula-02:fecho": {
        "kind": "presentation",
        "title": "Follow a structure across planes",
        "body": "Use the position in the patient to find the heart, liver, kidneys, aorta, or inferior vena cava on an axial slice. Use that same relationship to find it in another plane.",
        "dialogue": {
          "lines": [
            {
              "text": "In the exam room I start by describing where the structure is in the patient. Then I match it to the screen."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m10:aula-03": {
      "step:rtg-2026:m10:aula-03:abertura": {
        "kind": "presentation",
        "title": "How CT Acquires an Image",
        "body": "Put the steps of a CT scan in order, from the scout image to reconstructed slices.",
        "dialogue": {
          "setting": "Simulated CT control room",
          "lines": [
            {
              "text": "For a radiograph, we make one exposure. Here the table moves, the ring makes noise, and hundreds of images appear. What does each part do?"
            },
            {
              "text": "The tube and detectors rotate together inside the ring. The table moves the patient through the opening. Then the computer uses the measurements."
            },
            {
              "text": "So the detector doesn't give you a finished image. What happens between the measurements and the slice on screen?"
            }
          ]
        }
      },
      "step:rtg-2026:m10:aula-03:conceito": {
        "kind": "presentation",
        "title": "From the scout to the reconstructed slice",
        "body": "In CT, the x-ray tube and detectors face each other inside the gantry and rotate around the patient. After positioning, the first image is a scout radiograph, also called a localizer or topogram. Use it to mark where the scan starts and ends. In helical scanning, the table moves continuously while the assembly rotates. In axial scanning, the table stays still during each acquisition and moves between them. The detectors measure the beam that passes through the body at many angles. The computer uses those measurements to reconstruct slices. Each pixel represents a small volume of tissue called a voxel.",
        "keyPoints": [
          "The tube and detectors rotate together while the table positions the patient.",
          "The scout shows where to start and end the scan.",
          "The computer reconstructs slices from the measured data."
        ]
      },
      "interaction:rtg-2026:m10:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: M05 separated acquisition, processing, and display. Which stage changes when you adjust the window on screen?",
        "help": "Does the adjustment change what was measured, what was stored, or what appears on screen?",
        "feedback": {
          "correct": "Yes. Windowing changes the display while the acquired data stay the same. CT uses that same separation.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "M05 separated acquisition, processing, and display. Which stage changes when you adjust the window on screen?",
        "options": {
          "option:rtg-2026:m10:aula-03:i1:a": {
            "label": "Acquisition, because the detector measures again",
            "explanation": "Changing the window leaves the detector measurements as they were."
          },
          "option:rtg-2026:m10:aula-03:i1:b": {
            "label": "Processing, because the stored data are recalculated",
            "explanation": "The stored values stay the same. The window changes how they appear as shades of gray."
          },
          "option:rtg-2026:m10:aula-03:i1:c": {
            "label": "All three, because one stage changes the others",
            "explanation": "The stages are separate. An adjustment to the display does not change what the detector measured."
          },
          "option:rtg-2026:m10:aula-03:i1:d": {
            "label": "Display only, with stored values unchanged",
            "explanation": "Yes. Windowing changes the display while the acquired data stay the same. CT uses that same separation."
          }
        }
      },
      "interaction:rtg-2026:m10:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the steps of a helical CT scan in the order taught in this lesson.",
        "help": "What do you need to see before marking the start and end of a scan?",
        "feedback": {
          "correct": "First verify and position the patient. Then acquire the scout, set the scan range, acquire the helical data, and reconstruct the slices.",
          "incorrect": "The scout comes before the scan because it shows where to start and end. Reconstruction is the last step."
        },
        "prompt": "Put the steps of a helical CT scan in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:m10:aula-03:i2:5": "Reconstruct the slices on the computer",
          "item:rtg-2026:m10:aula-03:i2:3": "Mark the start and end of the scan on the scout",
          "item:rtg-2026:m10:aula-03:i2:4": "Rotate the tube and detectors while the table advances",
          "item:rtg-2026:m10:aula-03:i2:2": "Acquire the scout radiograph",
          "item:rtg-2026:m10:aula-03:i2:1": "Verify the patient's details and position them on the table"
        }
      },
      "interaction:rtg-2026:m10:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each part of the CT scanner to what it does during acquisition.",
        "help": "Separate the parts that produce the beam, measure it, and move the patient.",
        "feedback": {
          "correct": "The gantry houses the components, the tube emits the beam, the detectors measure it, and the table moves the patient. The computer then reconstructs the slices.",
          "incorrect": "Which components rotate inside the ring? Which measure the beam from opposite the tube? What moves the patient through the opening?"
        },
        "prompt": "Match each part of the CT scanner to what it does during acquisition.",
        "pairs": {
          "pair:rtg-2026:m10:aula-03:i3:1": {
            "left": "Gantry",
            "right": "Ring that houses the tube and detectors"
          },
          "pair:rtg-2026:m10:aula-03:i3:2": {
            "left": "X-ray tube",
            "right": "Produces the beam as it rotates around the patient"
          },
          "pair:rtg-2026:m10:aula-03:i3:3": {
            "left": "Detectors",
            "right": "Measure what passed through the body from opposite the tube"
          },
          "pair:rtg-2026:m10:aula-03:i3:4": {
            "left": "Patient table",
            "right": "Moves the patient through the gantry opening"
          }
        }
      },
      "interaction:rtg-2026:m10:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What should Duda do with this new information?",
        "help": "The chart is missing this information. Who needs to know before an injection?",
        "feedback": {
          "correct": "Yes. The team assesses kidney function before contrast. A student pauses, reports what the patient said, and waits for the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What should Duda do with this new information?",
        "context": "In the simulation, Ms. Marta is on the table for a CT with IV contrast. While Duda adjusts her head support, Ms. Marta says she has a kidney problem and hasn't been asked about it. The practice chart doesn't mention it. Caio is in the control room.",
        "options": {
          "option:rtg-2026:m10:aula-03:i4:a": {
            "label": "Pause prep and tell Caio before proceeding",
            "explanation": "Yes. The team assesses kidney function before contrast. A student pauses, reports what the patient said, and waits for the team."
          },
          "option:rtg-2026:m10:aula-03:i4:b": {
            "label": "Proceed with the exam because the chart takes priority",
            "explanation": "The chart may be incomplete. Continuing before the team evaluates the new information would take away its chance to decide."
          },
          "option:rtg-2026:m10:aula-03:i4:c": {
            "label": "Tell Ms. Marta that the exam will be done without contrast",
            "explanation": "Changing the exam is the team's decision. A student shouldn't promise the patient a different exam."
          },
          "option:rtg-2026:m10:aula-03:i4:d": {
            "label": "Ask Ms. Marta about medications and decide whether to inject",
            "explanation": "Listening to the patient helps, but evaluating and clearing contrast is the team's responsibility."
          }
        }
      },
      "interaction:rtg-2026:m10:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A protocol says the table stays still during each acquisition and moves before the next one begins. Which scan mode is this?",
        "help": "Compare the two modes by looking only at what the table does while the tube rotates.",
        "feedback": {
          "correct": "Yes. In axial mode, the table stays still during each acquisition and advances between them.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A protocol says the table stays still during each acquisition and moves before the next one begins. Which scan mode is this?",
        "options": {
          "option:rtg-2026:m10:aula-03:i5:a": {
            "label": "Helical acquisition",
            "explanation": "In helical mode, the table advances as the tube rotates. Here it stays still during each acquisition."
          },
          "option:rtg-2026:m10:aula-03:i5:b": {
            "label": "Axial acquisition",
            "explanation": "Yes. In axial mode, the table stays still during each acquisition and advances between them."
          },
          "option:rtg-2026:m10:aula-03:i5:c": {
            "label": "Scout radiograph",
            "explanation": "The scout is one planning image used to mark the range. This protocol describes a series of acquisitions."
          },
          "option:rtg-2026:m10:aula-03:i5:d": {
            "label": "Slice reconstruction",
            "explanation": "Reconstruction is a calculation. The protocol describes the table during acquisition."
          }
        }
      },
      "step:rtg-2026:m10:aula-03:fecho": {
        "kind": "presentation",
        "title": "Follow the acquisition steps",
        "body": "Put CT in order from positioning to reconstruction. Identify the roles of the gantry, tube, detectors, table, and computer, and use table motion to tell axial and helical scans apart.",
        "dialogue": {
          "lines": [
            {
              "text": "When slices appear on screen, remember what came first: rotation, measurement, and reconstruction."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m10:aula-04": {
      "step:rtg-2026:m10:aula-04:abertura": {
        "kind": "presentation",
        "title": "Reconstruction and Display",
        "body": "Predict how slice thickness, plane, and windowing change what you see while keeping the acquisition data the same.",
        "dialogue": {
          "setting": "Viewing workstation in the imaging lab",
          "lines": [
            {
              "text": "I opened the same chest series twice. One shows the lung vessels, and almost everything else is white. In the other, the lungs are black. Were there two scans?"
            },
            {
              "text": "One scan. The same numbers appear in different windows. Each window maps a range of values to shades of gray."
            },
            {
              "text": "If the numbers are the same, what does the window select? What happens to values outside the range?"
            }
          ]
        }
      },
      "step:rtg-2026:m10:aula-04:conceito": {
        "kind": "presentation",
        "title": "From CT numbers to the image you see",
        "body": "Each pixel has a value in Hounsfield units (HU). Water is 0 HU, and air is −1,000 HU. Air-filled lungs are well below zero. Fat is near −100 HU, soft tissue is tens of units above zero, and compact bone is hundreds or higher. Window level sets the center of the displayed range, and width sets its size. Values above the range appear white. Values below it appear black. Thin slices mix less tissue within a voxel but show more noise. Thick slices do the reverse. The same volume can produce coronal and sagittal images without another exposure.",
        "keyPoints": [
          "Water is 0 HU. Air is −1,000 HU.",
          "Window level is the center. Window width is the size of the range.",
          "Thin slices mix less tissue and show more noise. Other planes can come from the same volume."
        ]
      },
      "interaction:rtg-2026:m10:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Each pixel on a slice represents a small volume of tissue. What is that volume called?",
        "help": "Think of the pixel in three dimensions by adding the thickness of the slice.",
        "feedback": {
          "correct": "Yes. A voxel is a pixel with thickness. It represents the bit of tissue shown by a point on the slice.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Each pixel on a slice represents a small volume of tissue. What is that volume called?",
        "options": {
          "option:rtg-2026:m10:aula-04:i1:a": {
            "label": "Voxel",
            "explanation": "Yes. A voxel is a pixel with thickness. It represents the bit of tissue shown by a point on the slice."
          },
          "option:rtg-2026:m10:aula-04:i1:b": {
            "label": "Gantry",
            "explanation": "The gantry is the ring housing the tube and detectors. The volume represented by a pixel has a different name."
          },
          "option:rtg-2026:m10:aula-04:i1:c": {
            "label": "Matrix",
            "explanation": "The matrix is the grid of pixel rows and columns across a slice. This question asks about the volume represented by one pixel."
          },
          "option:rtg-2026:m10:aula-04:i1:d": {
            "label": "Window",
            "explanation": "A window selects the range of values shown on screen. The question asks about a volume of tissue."
          }
        }
      },
      "interaction:rtg-2026:m10:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: A window has a level of 40 and a width of 400. Which values are shown as shades of gray between black and white?",
        "help": "The level is in the middle. How much of the width goes on each side?",
        "feedback": {
          "correct": "Yes. Subtract 200 from 40 for the low end and add 200 for the high end. Below −160 is black. Above 240 is white.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "A window has a level of 40 and a width of 400. Which values are shown as shades of gray between black and white?",
        "options": {
          "option:rtg-2026:m10:aula-04:i2:a": {
            "label": "40 to 400",
            "explanation": "The level is the center, not one of the endpoints. Put half the width on either side of it."
          },
          "option:rtg-2026:m10:aula-04:i2:b": {
            "label": "−400 to 400",
            "explanation": "That range is 800 units wide and centered at zero. The width is the full span around the window level."
          },
          "option:rtg-2026:m10:aula-04:i2:c": {
            "label": "−160 to 240",
            "explanation": "Yes. Subtract 200 from 40 for the low end and add 200 for the high end. Below −160 is black. Above 240 is white."
          },
          "option:rtg-2026:m10:aula-04:i2:d": {
            "label": "−360 to 440",
            "explanation": "That adds and subtracts the entire width. Put half the width on each side of the level."
          }
        }
      },
      "interaction:rtg-2026:m10:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each material to its place on the Hounsfield scale used in this lesson.",
        "help": "Start with the two fixed reference values. Greater attenuation corresponds to a higher number.",
        "feedback": {
          "correct": "Air is at the low end, fat is below water, water is zero, and bone is well above it. Windowing displays a range on this scale.",
          "incorrect": "Start with water and air. Then place fat a little below water and bone well above it."
        },
        "prompt": "Match each material to its place on the Hounsfield scale used in this lesson.",
        "pairs": {
          "pair:rtg-2026:m10:aula-04:i3:1": {
            "left": "Air",
            "right": "−1,000, the low end of this example"
          },
          "pair:rtg-2026:m10:aula-04:i3:2": {
            "left": "Water",
            "right": "0, the reference point"
          },
          "pair:rtg-2026:m10:aula-04:i3:3": {
            "left": "Fat",
            "right": "Near −100, a little below water"
          },
          "pair:rtg-2026:m10:aula-04:i3:4": {
            "left": "Compact bone",
            "right": "Hundreds of units above zero or more"
          }
        }
      },
      "interaction:rtg-2026:m10:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which series shows the detail more clearly and has a grainier background, and why?",
        "help": "Compare a thin and a thick voxel. How much tissue and signal does each include?",
        "feedback": {
          "correct": "Yes. A thin slice averages less tissue per voxel and preserves smaller details, with more noise.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which series shows the detail more clearly and has a grainier background, and why?",
        "context": "One practice chest acquisition was reconstructed as two series: one with 1 mm slices and one with 5 mm slices. Duda views both with the same window. One series shows a small detail more clearly, with a grainier background.",
        "options": {
          "option:rtg-2026:m10:aula-04:i4:a": {
            "label": "The 5 mm series because thick slices show more noise",
            "explanation": "A thick slice combines more signal and shows less noise. It loses fine detail by averaging different tissues."
          },
          "option:rtg-2026:m10:aula-04:i4:b": {
            "label": "The 5 mm series because it uses more radiation than the 1 mm series",
            "explanation": "Both series come from the same acquisition. Changing reconstruction thickness does not change the exposure that already happened."
          },
          "option:rtg-2026:m10:aula-04:i4:c": {
            "label": "The 1 mm series because it uses a narrower window",
            "explanation": "Both series use the same window. The difference comes from slice thickness."
          },
          "option:rtg-2026:m10:aula-04:i4:d": {
            "label": "The 1 mm series because each voxel mixes less tissue",
            "explanation": "Yes. A thin slice averages less tissue per voxel and preserves smaller details, with more noise."
          }
        }
      },
      "interaction:rtg-2026:m10:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What can you do to show the lung vessels?",
        "help": "Lung values are well below zero. Where should the display range sit to include them?",
        "feedback": {
          "correct": "Yes. A wide window with a low negative level displays lung values as shades of gray from the existing acquisition.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What can you do to show the lung vessels?",
        "context": "On a practice axial chest series, the lungs are black. You can make out only the heart, larger vessels, and chest wall. Lia asks to see the vessels within the lungs. The series is already archived, and the simulated patient is off the table.",
        "options": {
          "option:rtg-2026:m10:aula-04:i5:a": {
            "label": "Schedule another acquisition with more radiation",
            "explanation": "The lung values are already in the series. This is a display adjustment, so repeating the scan would add unnecessary exposure."
          },
          "option:rtg-2026:m10:aula-04:i5:b": {
            "label": "Open the same series with a wide window and low level",
            "explanation": "Yes. A wide window with a low negative level displays lung values as shades of gray from the existing acquisition."
          },
          "option:rtg-2026:m10:aula-04:i5:c": {
            "label": "Narrow the window and raise the level until bone brightens",
            "explanation": "That shifts the range to higher values. The lungs remain black because their values are strongly negative."
          },
          "option:rtg-2026:m10:aula-04:i5:d": {
            "label": "Reconstruct the series with much thicker slices",
            "explanation": "Thickness affects detail and noise. It leaves the display range in place, so the lung values would still fall outside it."
          }
        }
      },
      "step:rtg-2026:m10:aula-04:fecho": {
        "kind": "presentation",
        "title": "Decide which adjustment you need",
        "body": "Use width and level to calculate the displayed range. Place air, fat, water, and bone on the Hounsfield scale. Predict how slice thickness changes detail and noise, and use the same volume for other planes and windows.",
        "dialogue": {
          "lines": [
            {
              "text": "Before asking for a new scan, check whether the details are already in the data and just need a different display."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m10:aula-05": {
      "step:rtg-2026:m10:aula-05:abertura": {
        "kind": "presentation",
        "title": "Image Quality and Dose Indicators",
        "body": "Explain what CTDIvol and DLP describe and distinguish them from measures of image quality.",
        "dialogue": {
          "setting": "Control room at the end of a simulation",
          "lines": [
            {
              "text": "The console shows CTDIvol and DLP. Is that the dose the simulated patient received?"
            },
            {
              "text": "They describe scanner output for the protocol using a standard reference. They help us compare protocols and monitor our practice."
            },
            {
              "text": "Those numbers can't tell you whether the image is good enough. What terms do we use for image quality?"
            }
          ]
        }
      },
      "step:rtg-2026:m10:aula-05:conceito": {
        "kind": "presentation",
        "title": "Scanner output, image quality, and display",
        "body": "CT dose reports include two indicators. CTDIvol, in mGy, describes scanner output under a protocol using a standard phantom. It does not account for patient size or give the dose a patient received. DLP, in mGy·cm, is CTDIvol multiplied by scan length. Noise, contrast, and resolution describe image quality. Less radiation reaching the detectors tends to increase noise. Optimization means getting an image that is adequate for the exam. Windowing leaves both dose indicators unchanged.",
        "keyPoints": [
          "CTDIvol is scanner output in mGy. It does not give the patient's dose.",
          "DLP is CTDIvol times scan length, in mGy·cm.",
          "Noise, contrast, and resolution describe image quality. Windowing leaves dose indicators unchanged."
        ]
      },
      "interaction:rtg-2026:m10:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: In M05 you learned that display brightness doesn't measure exposure. What happened to the data when you changed the window in the last lesson?",
        "help": "Think about the difference between the data in the file and what the monitor shows.",
        "feedback": {
          "correct": "Yes. Windowing selects the values shown as shades of gray. The stored numbers stay the same.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "In M05 you learned that display brightness doesn't measure exposure. What happened to the data when you changed the window in the last lesson?",
        "options": {
          "option:rtg-2026:m10:aula-05:i1:a": {
            "label": "The scanner reacquired the data with a different technique",
            "explanation": "Changing the window doesn't turn on the x-ray tube. The acquisition is already finished when the series is displayed."
          },
          "option:rtg-2026:m10:aula-05:i1:b": {
            "label": "The data stayed the same and only the display changed",
            "explanation": "Yes. Windowing selects the values shown as shades of gray. The stored numbers stay the same."
          },
          "option:rtg-2026:m10:aula-05:i1:c": {
            "label": "The data lost the values outside the window range",
            "explanation": "Values outside the range appear black or white but stay in the file. Change the window to see them again."
          },
          "option:rtg-2026:m10:aula-05:i1:d": {
            "label": "The stored data were filtered and had less noise",
            "explanation": "The window doesn't filter the data. The same noise may be more or less noticeable on screen."
          }
        }
      },
      "interaction:rtg-2026:m10:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Matching: Match each term you see at the end of the exam to what it describes.",
        "help": "Which one has centimeters in its units? Does each term describe the scanner, the image, or the display?",
        "feedback": {
          "correct": "Two terms describe scanner output, one describes image quality, and one describes display. Keeping them separate helps you draw the right conclusions.",
          "incorrect": "CTDIvol and DLP are dose indicators. Noise is a property of the image, and windowing is a display adjustment. Check the units: only DLP includes length."
        },
        "prompt": "Match each term you see at the end of the exam to what it describes.",
        "pairs": {
          "pair:rtg-2026:m10:aula-05:i2:1": {
            "left": "CTDIvol",
            "right": "Scanner output for the protocol, in mGy"
          },
          "pair:rtg-2026:m10:aula-05:i2:2": {
            "left": "DLP",
            "right": "CTDIvol times scan length, in mGy·cm"
          },
          "pair:rtg-2026:m10:aula-05:i2:3": {
            "left": "Noise",
            "right": "Random graininess that makes subtle differences harder to see"
          },
          "pair:rtg-2026:m10:aula-05:i2:4": {
            "left": "Window",
            "right": "Range of values displayed as shades of gray"
          }
        }
      },
      "interaction:rtg-2026:m10:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Two practice protocols have the same CTDIvol. One covers only the chest, and the other covers the chest and abdomen. How should the DLP compare?",
        "help": "DLP combines two quantities. Which one changed between the protocols?",
        "feedback": {
          "correct": "Yes. At the same CTDIvol, a longer scan gives a higher DLP. That's why scan range matters.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Two practice protocols have the same CTDIvol. One covers only the chest, and the other covers the chest and abdomen. How should the DLP compare?",
        "options": {
          "option:rtg-2026:m10:aula-05:i3:a": {
            "label": "The same in both because CTDIvol is the same",
            "explanation": "DLP depends on CTDIvol and how much of the body is scanned."
          },
          "option:rtg-2026:m10:aula-05:i3:b": {
            "label": "Lower in the second because the output spreads out",
            "explanation": "The CTDIvol stays the same. Scanning a greater length makes the product larger."
          },
          "option:rtg-2026:m10:aula-05:i3:c": {
            "label": "Impossible to tell without the display window",
            "explanation": "The window is a display setting. The scan length is the quantity that changes here."
          },
          "option:rtg-2026:m10:aula-05:i3:d": {
            "label": "Greater in the second because the scan is longer",
            "explanation": "Yes. At the same CTDIvol, a longer scan gives a higher DLP. That's why scan range matters."
          }
        }
      },
      "interaction:rtg-2026:m10:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: How should Duda respond as a student?",
        "help": "Does the number describe the person or the scanner? Who can discuss individual risk with the patient?",
        "feedback": {
          "correct": "Yes. DLP describes scanner output. Mr. Jorge's question about personal risk goes to the responsible team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How should Duda respond as a student?",
        "context": "At the end of a simulated CT, Mr. Jorge looks over Duda's shoulder at the console. He points to the DLP and asks, “Is that how much radiation I got? Could that number mean I'll get cancer?” Caio and Lia are next door.",
        "options": {
          "option:rtg-2026:m10:aula-05:i4:a": {
            "label": "Say the value is low and he has no risk at all",
            "explanation": "A student can't guarantee that an individual patient has no risk. The number on the console isn't his dose."
          },
          "option:rtg-2026:m10:aula-05:i4:b": {
            "label": "Convert the DLP to a dose and give a risk percentage",
            "explanation": "Estimating someone's dose and risk is outside the student's role. DLP describes scanner output."
          },
          "option:rtg-2026:m10:aula-05:i4:c": {
            "label": "Explain what DLP measures and ask the team to help",
            "explanation": "Yes. DLP describes scanner output. Mr. Jorge's question about personal risk goes to the responsible team."
          },
          "option:rtg-2026:m10:aula-05:i4:d": {
            "label": "Hide the screen and say the information is confidential",
            "explanation": "It's a reasonable question for someone who can answer it. Hiding the screen undermines trust and leaves the question unresolved."
          }
        }
      },
      "interaction:rtg-2026:m10:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Two practice series of the same phantom look alike on screen. The second has a much higher CTDIvol. What can you conclude from that alone?",
        "help": "Separate what the indicator measures from what you can see in the image.",
        "feedback": {
          "correct": "Yes. CTDIvol describes scanner output. If the first image was adequate, bring the comparison to the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Two practice series of the same phantom look alike on screen. The second has a much higher CTDIvol. What can you conclude from that alone?",
        "options": {
          "option:rtg-2026:m10:aula-05:i5:a": {
            "label": "The scanner output was higher in the second series",
            "explanation": "Yes. CTDIvol describes scanner output. If the first image was adequate, bring the comparison to the team."
          },
          "option:rtg-2026:m10:aula-05:i5:b": {
            "label": "The second series definitely has better image quality",
            "explanation": "Noise, contrast, and resolution describe quality. The two series looked similar on the display."
          },
          "option:rtg-2026:m10:aula-05:i5:c": {
            "label": "The second series used a wider window",
            "explanation": "Windowing isn't part of CTDIvol. The scanner records it during acquisition, and display adjustments leave it unchanged."
          },
          "option:rtg-2026:m10:aula-05:i5:d": {
            "label": "The second series used a much larger phantom",
            "explanation": "CTDIvol doesn't account for the size of the patient or phantom on the table. Both series used the same phantom."
          }
        }
      },
      "step:rtg-2026:m10:aula-05:fecho": {
        "kind": "presentation",
        "title": "Read the dose report in context",
        "body": "CTDIvol and DLP describe scanner output, and DLP increases with scan length. Noise, contrast, and resolution describe image quality. Bring questions about personal risk to the team.",
        "dialogue": {
          "lines": [
            {
              "text": "A number on the console is not a person's dose. Remember that when someone asks about their scan."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m10:aula-06": {
      "step:rtg-2026:m10:aula-06:abertura": {
        "kind": "presentation",
        "title": "Checking a CT Series",
        "body": "Today you'll learn to check a practice CT series in four steps and recognize when to stop and ask for help.",
        "dialogue": {
          "setting": "Control room, abdominal CT simulation",
          "lines": [
            {
              "text": "The series is ready. Before sending it, I always check four things. Your turn today."
            },
            {
              "text": "The order, scan range, series, and records. If anything doesn't match, I'll stop and get you."
            },
            {
              "text": "A series can look great and still be wrong. Every part has to match the rest and the exam order."
            }
          ]
        }
      },
      "step:rtg-2026:m10:aula-06:conceito": {
        "kind": "presentation",
        "title": "Four Steps for Checking a Series",
        "body": "A CT series is technically consistent when all the pieces match. Check it in four steps. First, match the identification and region on the exam order to the console. Second, confirm the range marked on the localizer covers the requested region without unnecessary coverage. Scan length affects DLP. Third, check that the series is complete and in sequence and that the orientation letters match the expected anatomy. Fourth, confirm that the required reconstructions and dose report were generated and archived. If something doesn't match, stop, describe what you found, and ask the team for help.",
        "keyPoints": [
          "Check the order, scan range, series, and records.",
          "Judge the series by whether it matches the order. Appearance alone won't tell you.",
          "If something doesn't match, stop, describe it, and ask for help."
        ]
      },
      "interaction:rtg-2026:m10:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Think back to the previous lesson. A scan covers more of the body than necessary, with the same CTDIvol. Which value increases as a result?",
        "help": "Think about how each value is calculated. Which one includes scan length?",
        "feedback": {
          "correct": "Exactly. DLP equals CTDIvol times scan length. A longer scan means a higher DLP.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Think back to the previous lesson. A scan covers more of the body than necessary, with the same CTDIvol. Which value increases as a result?",
        "options": {
          "option:rtg-2026:m10:aula-06:i1:a": {
            "label": "Window level",
            "explanation": "The window level is a display setting. It doesn't describe the acquisition or depend on scan length."
          },
          "option:rtg-2026:m10:aula-06:i1:b": {
            "label": "The Hounsfield value for water",
            "explanation": "Water is defined as zero on the scale. Scan length doesn't change that value."
          },
          "option:rtg-2026:m10:aula-06:i1:c": {
            "label": "DLP",
            "explanation": "Exactly. DLP equals CTDIvol times scan length. A longer scan means a higher DLP."
          },
          "option:rtg-2026:m10:aula-06:i1:d": {
            "label": "Slice thickness",
            "explanation": "Slice thickness is selected at reconstruction. A longer scan doesn't make the slices thicker."
          }
        }
      },
      "interaction:rtg-2026:m10:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the steps for checking a CT series in the order taught in this lesson.",
        "help": "Follow the order in which things happen: the exam order, planning, imaging, and recordkeeping.",
        "feedback": {
          "correct": "That's the order: exam order, scan range, series, and records. Each step builds on the previous one. Checking the series won't help if the order doesn't match.",
          "incorrect": "Think back to the four steps. Start with what comes before the images, the exam order, and end with what gets archived."
        },
        "prompt": "Put the steps for checking a CT series in the order taught in this lesson.",
        "items": {
          "item:rtg-2026:m10:aula-06:i2:2": "Check that the range on the localizer covers the ordered region",
          "item:rtg-2026:m10:aula-06:i2:3": "Check the slice sequence and orientation letters",
          "item:rtg-2026:m10:aula-06:i2:4": "Check the required reconstructions and dose report",
          "item:rtg-2026:m10:aula-06:i2:1": "Match the identification and ordered region to the console"
        }
      },
      "interaction:rtg-2026:m10:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What should Duda do before acquiring any images?",
        "help": "Compare the ordered region with the area marked on the localizer. Who should review the mismatch?",
        "feedback": {
          "correct": "Exactly. The scan range doesn't match the ordered region. Describe the mismatch and check it with the team before acquiring any images.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What should Duda do before acquiring any images?",
        "context": "In an abdominal CT simulation, the mock exam order calls for the upper abdomen. On the localizer, Duda sees that a colleague marked a range from above the diaphragm down to the simulator's knees. The scan hasn't started yet.",
        "options": {
          "option:rtg-2026:m10:aula-06:i3:a": {
            "label": "Start the scan as planned because extra coverage can't hurt",
            "explanation": "Extra coverage increases the scan length and DLP unnecessarily. The range also needs to match the order."
          },
          "option:rtg-2026:m10:aula-06:i3:b": {
            "label": "Point out the mismatch to Caio and ask him to check the range",
            "explanation": "Exactly. The scan range doesn't match the ordered region. Describe the mismatch and check it with the team before acquiring any images."
          },
          "option:rtg-2026:m10:aula-06:i3:c": {
            "label": "Shorten the scan range independently and start the scan",
            "explanation": "Duda is right to question the range, but changing it and scanning alone skips the review. The team needs to decide on the range."
          },
          "option:rtg-2026:m10:aula-06:i3:d": {
            "label": "Change the order on the console to say \"whole body\"",
            "explanation": "The range has to follow the order. Changing the order to match the range gets that backward. Don't change the record on your own."
          }
        }
      },
      "interaction:rtg-2026:m10:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: How should Duda handle the missing part of the series?",
        "help": "Repeating a scan means another exposure. What does the team need to know before making that decision?",
        "feedback": {
          "correct": "Right. A repeat means another exposure. Before repeating anything, the team checks what caused the gap and decides what to do.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How should Duda handle the missing part of the series?",
        "context": "While checking the abdomen series, Duda notices that the numbering jumps from image 40 to image 61. Part of the abdomen is missing. While Caio is on the phone, a colleague suggests repeating the whole scan \"just to be safe.\"",
        "options": {
          "option:rtg-2026:m10:aula-06:i4:a": {
            "label": "Tell Caio about the gap and wait for a decision",
            "explanation": "Right. A repeat means another exposure. Before repeating anything, the team checks what caused the gap and decides what to do."
          },
          "option:rtg-2026:m10:aula-06:i4:b": {
            "label": "Repeat the whole scan because an incomplete series isn't usable",
            "explanation": "Repeating the scan without knowing why may cause an unnecessary second exposure. The team decides whether a repeat is needed after finding out what happened."
          },
          "option:rtg-2026:m10:aula-06:i4:c": {
            "label": "Send the series as is and mention the gap only if someone asks",
            "explanation": "Sending a series with an undocumented gap passes the problem along. Describe the gap now."
          },
          "option:rtg-2026:m10:aula-06:i4:d": {
            "label": "Renumber the images to make the sequence look continuous",
            "explanation": "Renumbering hides the gap and changes the record without review. Part of the series would still be missing."
          }
        }
      },
      "interaction:rtg-2026:m10:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What's missing from the protocol checklist, and how can it be produced?",
        "help": "Compare each item in the protocol with the archive. Does the missing item require a new scan?",
        "feedback": {
          "correct": "Exactly. The requested coronal view is missing from the archive. It can be reconstructed from the same volume without another exposure. Let the team know so they can generate it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What's missing from the protocol checklist, and how can it be produced?",
        "context": "In a chest CT simulation, the order and scan range match, the series is complete, and the letters match the expected anatomy. The mock site's protocol calls for thin and thick axial slices, a coronal reformat, and a dose report. Duda finds both sets of axial slices and the dose report in the archive.",
        "options": {
          "option:rtg-2026:m10:aula-06:i5:a": {
            "label": "The dose report, which requires another scan",
            "explanation": "The dose report is already in the archive. It's generated as part of the acquisition and doesn't need a separate scan."
          },
          "option:rtg-2026:m10:aula-06:i5:b": {
            "label": "The localizer, which requires repositioning the simulator",
            "explanation": "The localizer was used to mark the scan range, which has already been checked. The missing item is something else, and it doesn't require a new acquisition."
          },
          "option:rtg-2026:m10:aula-06:i5:c": {
            "label": "Nothing is missing because axial slices are enough for any protocol",
            "explanation": "The series needs to match the site's protocol, which calls for one more item. Compare the list with the archive again."
          },
          "option:rtg-2026:m10:aula-06:i5:d": {
            "label": "The coronal reformat, made from the existing data",
            "explanation": "Exactly. The requested coronal view is missing from the archive. It can be reconstructed from the same volume without another exposure. Let the team know so they can generate it."
          }
        }
      },
      "step:rtg-2026:m10:aula-06:fecho": {
        "kind": "presentation",
        "title": "What You Can Do Now",
        "body": "You can check a practice series in four steps: the order, scan range, series, and records. You can point to what doesn't match and tell which issues can be resolved with the existing data and which need a team decision.",
        "dialogue": {
          "lines": [
            {
              "text": "If everything checks out, you can explain it step by step. Stuck on one of them? Stop and get me."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m10:aula-01:c1": {
      "prompt": "You scroll an axial series from head to feet and reach the aortic bifurcation. Which way do you go to see the liver again?",
      "options": {
        "option:rtg-2026:m10:aula-01:c1:a": "Back toward the head",
        "option:rtg-2026:m10:aula-01:c1:b": "Forward toward the feet",
        "option:rtg-2026:m10:aula-01:c1:c": "Stay on this slice and look for it here",
        "option:rtg-2026:m10:aula-01:c1:d": "Switch series because the liver doesn't show on axial images"
      },
      "feedback": {
        "correct": "Yes. The liver sits just below the diaphragm, well above the point where the aorta divides.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m10:aula-01:c2": {
      "prompt": "On a conventionally displayed axial slice that hasn't been flipped, a structure is at the left edge. Where is it on the patient?",
      "options": {
        "option:rtg-2026:m10:aula-01:c2:a": "At the front of the body",
        "option:rtg-2026:m10:aula-01:c2:b": "On the patient's left side",
        "option:rtg-2026:m10:aula-01:c2:c": "On the patient's right side",
        "option:rtg-2026:m10:aula-01:c2:d": "Closer to the head than to the feet"
      },
      "feedback": {
        "correct": "Yes. Looking from the feet toward the head places the patient's right on the left of the screen.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m10:aula-02:c1": {
      "prompt": "In a conventional axial chest image, which side of the screen does the apex of the heart point toward?",
      "options": {
        "option:rtg-2026:m10:aula-02:c1:a": "Screen left, the patient's right",
        "option:rtg-2026:m10:aula-02:c1:b": "Screen right, the patient's left",
        "option:rtg-2026:m10:aula-02:c1:c": "Up toward the sternum at the top of the screen",
        "option:rtg-2026:m10:aula-02:c1:d": "Down toward the spine at the bottom of the screen"
      },
      "feedback": {
        "correct": "Yes. The apex points toward the patient's left, which appears on screen right.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m10:aula-02:c2": {
      "prompt": "On an axial abdominal slice, which relationship would you expect near the spine?",
      "options": {
        "option:rtg-2026:m10:aula-02:c2:a": "The aorta lies to the patient's right of the inferior vena cava",
        "option:rtg-2026:m10:aula-02:c2:b": "The aorta and inferior vena cava are in front of the sternum",
        "option:rtg-2026:m10:aula-02:c2:c": "The aorta lies inside the liver, and the vena cava is in the left kidney",
        "option:rtg-2026:m10:aula-02:c2:d": "The aorta is left of the inferior vena cava on the patient"
      },
      "feedback": {
        "correct": "Yes. The aorta descends on the patient's left. The inferior vena cava is to its right.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m10:aula-03:c1": {
      "prompt": "Why do you acquire a scout radiograph at the start of a CT scan?",
      "options": {
        "option:rtg-2026:m10:aula-03:c1:a": "To replace the slices if the patient moves",
        "option:rtg-2026:m10:aula-03:c1:b": "To measure the dose the patient received",
        "option:rtg-2026:m10:aula-03:c1:c": "To mark the start and end of the scan",
        "option:rtg-2026:m10:aula-03:c1:d": "To choose the display window for each slice"
      },
      "feedback": {
        "correct": "Yes. Mark the body region the scan will cover on the scout.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m10:aula-03:c2": {
      "prompt": "In helical mode, what does the table do while the tube and detectors rotate?",
      "options": {
        "option:rtg-2026:m10:aula-03:c2:a": "Moves continuously through the gantry",
        "option:rtg-2026:m10:aula-03:c2:b": "Stays still and advances only between rotations",
        "option:rtg-2026:m10:aula-03:c2:c": "Rotates with the tube in the opposite direction",
        "option:rtg-2026:m10:aula-03:c2:d": "Moves up and down to bring the patient closer to the tube"
      },
      "feedback": {
        "correct": "Yes. The table moves while the assembly rotates, without pauses.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m10:aula-04:c1": {
      "prompt": "The window level is 50 and the width is 350. How does a pixel with a value of 300 appear?",
      "options": {
        "option:rtg-2026:m10:aula-04:c1:a": "Medium gray because it's close to the level",
        "option:rtg-2026:m10:aula-04:c1:b": "Black because it's below the range",
        "option:rtg-2026:m10:aula-04:c1:c": "Dark gray because it's within the range",
        "option:rtg-2026:m10:aula-04:c1:d": "White because it's above the range"
      },
      "feedback": {
        "correct": "Yes. The range is −125 to 225. All values above the upper limit appear white.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m10:aula-04:c2": {
      "prompt": "The team generates coronal images from a CT volume already acquired. What does that require from the patient?",
      "options": {
        "option:rtg-2026:m10:aula-04:c2:a": "A new scan with the patient lying on their side",
        "option:rtg-2026:m10:aula-04:c2:b": "Nothing. The new plane uses the acquired data",
        "option:rtg-2026:m10:aula-04:c2:c": "A new, longer scout radiograph",
        "option:rtg-2026:m10:aula-04:c2:d": "A second injection of IV contrast"
      },
      "feedback": {
        "correct": "Yes. Reformatting in another plane uses the same volume without another exposure.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m10:aula-05:c1": {
      "prompt": "What does the CTDIvol recorded for a CT scan describe?",
      "options": {
        "option:rtg-2026:m10:aula-05:c1:a": "Scanner output for the protocol",
        "option:rtg-2026:m10:aula-05:c1:b": "The dose the patient received",
        "option:rtg-2026:m10:aula-05:c1:c": "The cancer risk of the scan",
        "option:rtg-2026:m10:aula-05:c1:d": "The amount of noise in the slices"
      },
      "feedback": {
        "correct": "Yes. It's a standardized indicator of scanner output based on a standard phantom.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m10:aula-05:c2": {
      "prompt": "A series looks noisy. A classmate suggests narrowing the window to improve the acquisition. What's wrong with that idea?",
      "options": {
        "option:rtg-2026:m10:aula-05:c2:a": "Nothing. A narrow window reduces noise in the stored data",
        "option:rtg-2026:m10:aula-05:c2:b": "Nothing. A narrow window lowers the recorded CTDIvol",
        "option:rtg-2026:m10:aula-05:c2:c": "The window should be wider so the scan can repeat",
        "option:rtg-2026:m10:aula-05:c2:d": "Windowing changes the display after acquisition"
      },
      "feedback": {
        "correct": "Yes. It's a display adjustment. Data noise and the recorded dose indicators stay the same.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m10:aula-06:c1": {
      "prompt": "When you check a CT series, what shows that the scan range matches the exam order?",
      "options": {
        "option:rtg-2026:m10:aula-06:c1:a": "The images look sharp at any window setting",
        "option:rtg-2026:m10:aula-06:c1:b": "The marked range on the localizer covers the ordered region",
        "option:rtg-2026:m10:aula-06:c1:c": "The CTDIvol is the same as it was on the previous exam",
        "option:rtg-2026:m10:aula-06:c1:d": "The reconstructed series has more than 100 images"
      },
      "feedback": {
        "correct": "Right. Check the scan range on the localizer. It should cover the ordered region without unnecessary coverage.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m10:aula-06:c2": {
      "prompt": "Something doesn't match during one of the checks, and you don't know why. What should you do as a student?",
      "options": {
        "option:rtg-2026:m10:aula-06:c2:a": "Correct the record and continue with the series",
        "option:rtg-2026:m10:aula-06:c2:b": "Repeat the acquisition to get a new series",
        "option:rtg-2026:m10:aula-06:c2:c": "Stop, describe what you found, and ask for help",
        "option:rtg-2026:m10:aula-06:c2:d": "Send the series and make a note about the concern later"
      },
      "feedback": {
        "correct": "Exactly. If something doesn't match at any step, stop, describe it, and ask the team for help.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m10:aula-01": {
      "hook": "Finish the sentence: in an axial slice viewed from the feet, the patient's right appears on the … of the screen.",
      "guided": {
        "prompt": "On a conventionally displayed axial slice, which screen edge shows the patient's right?",
        "options": {
          "option:rtg-2026:m10:aula-01:rg:a": "At the left edge",
          "option:rtg-2026:m10:aula-01:rg:b": "At the right edge",
          "option:rtg-2026:m10:aula-01:rg:c": "At the top edge",
          "option:rtg-2026:m10:aula-01:rg:d": "At the bottom edge"
        },
        "feedback": {
          "correct": "Yes. From the foot of the table, the patient's right is on your left.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Floor plans are stacked from the top floor down to the ground floor. You're on the fifth-floor plan and need the second-floor plan. How is that like scrolling an axial series?",
        "options": {
          "option:rtg-2026:m10:aula-01:rt:a": "In both cases, you only need to change the brightness",
          "option:rtg-2026:m10:aula-01:rt:b": "In both cases, the order of the pages doesn't matter",
          "option:rtg-2026:m10:aula-01:rt:c": "In both cases, each page shows the whole building",
          "option:rtg-2026:m10:aula-01:rt:d": "In both cases, move through the stack in the correct direction"
        },
        "feedback": {
          "correct": "Yes. Each page has a place in the stack. Its order tells you which way to go through the building or the body.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m10:aula-02": {
      "hook": "Finish the sentence: the liver is in the upper abdomen on the patient's … side, just below the diaphragm.",
      "guided": {
        "prompt": "On which side of the patient's upper abdomen is the liver?",
        "options": {
          "option:rtg-2026:m10:aula-02:rg:a": "On the patient's left",
          "option:rtg-2026:m10:aula-02:rg:b": "On the patient's right",
          "option:rtg-2026:m10:aula-02:rg:c": "Behind the spine",
          "option:rtg-2026:m10:aula-02:rg:d": "In the chest, above the diaphragm"
        },
        "feedback": {
          "correct": "Yes. The liver occupies the right upper abdomen next to the diaphragm.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A practice sagittal slice passes through the middle of the chest, with A and P at opposite edges. Between which structures would you expect to see the heart?",
        "options": {
          "option:rtg-2026:m10:aula-02:rt:a": "Between the right and left lungs",
          "option:rtg-2026:m10:aula-02:rt:b": "Between the liver and kidneys",
          "option:rtg-2026:m10:aula-02:rt:c": "Between the sternum and the spine",
          "option:rtg-2026:m10:aula-02:rt:d": "Between the abdominal aorta and inferior vena cava"
        },
        "feedback": {
          "correct": "Yes. On the sagittal image, the heart lies behind the sternum and in front of the spine.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m10:aula-03": {
      "hook": "Finish the sentence: the detectors measure the beam, and the … turns those measurements into slices.",
      "guided": {
        "prompt": "Which part of CT turns detector measurements into slices?",
        "options": {
          "option:rtg-2026:m10:aula-03:rg:a": "The table as it advances through the opening",
          "option:rtg-2026:m10:aula-03:rg:b": "The tube as it turns around the patient",
          "option:rtg-2026:m10:aula-03:rg:c": "The computer during reconstruction",
          "option:rtg-2026:m10:aula-03:rg:d": "The monitor as it displays the series"
        },
        "feedback": {
          "correct": "Yes. The computer calculates each slice from measurements made at many angles.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "One label printer feeds the tape continuously while printing. Another prints on stationary tape, then advances it. Which is like a helical scan, and why?",
        "options": {
          "option:rtg-2026:m10:aula-03:rt:a": "The first, because the tape moves while it prints",
          "option:rtg-2026:m10:aula-03:rt:b": "The second, because the tape moves only between prints",
          "option:rtg-2026:m10:aula-03:rt:c": "Both, because the timing of movement makes no difference",
          "option:rtg-2026:m10:aula-03:rt:d": "Neither, because the table never moves during CT"
        },
        "feedback": {
          "correct": "Yes. In helical CT, the table advances while the tube rotates and the detectors collect measurements.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m10:aula-04": {
      "hook": "Finish the sentence: the window level is the … of the displayed range, and width is its size.",
      "guided": {
        "prompt": "What does the window level identify in the displayed range?",
        "options": {
          "option:rtg-2026:m10:aula-04:rg:a": "The highest value in the range",
          "option:rtg-2026:m10:aula-04:rg:b": "The lowest value in the range",
          "option:rtg-2026:m10:aula-04:rg:c": "The full size of the range",
          "option:rtg-2026:m10:aula-04:rg:d": "The center of the range"
        },
        "feedback": {
          "correct": "Yes. Half of the width lies above the level, and half lies below it.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A photo is printed in 1 cm blocks and then in 5 cm blocks. Each block uses the average color of the area it covers. Which comparison with CT slice thickness is correct?",
        "options": {
          "option:rtg-2026:m10:aula-04:rt:a": "Larger blocks show sharper edges",
          "option:rtg-2026:m10:aula-04:rt:b": "Block size leaves the image unchanged",
          "option:rtg-2026:m10:aula-04:rt:c": "Larger blocks average more detail together",
          "option:rtg-2026:m10:aula-04:rt:d": "Smaller blocks average more detail together"
        },
        "feedback": {
          "correct": "Yes. Like a thick slice, a large block combines more information into one value and hides small details.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m10:aula-05": {
      "hook": "Finish the sentence: DLP is CTDIvol multiplied by scan …",
      "guided": {
        "prompt": "What scan measurement does DLP combine with CTDIvol?",
        "options": {
          "option:rtg-2026:m10:aula-05:rg:a": "The window level used",
          "option:rtg-2026:m10:aula-05:rg:b": "The scan length",
          "option:rtg-2026:m10:aula-05:rg:c": "The patient's weight",
          "option:rtg-2026:m10:aula-05:rg:d": "The number of images"
        },
        "feedback": {
          "correct": "Yes. DLP in mGy·cm is CTDIvol multiplied by scan length.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A car dashboard shows the engine's average fuel use for a trip. How is that like CTDIvol?",
        "options": {
          "option:rtg-2026:m10:aula-05:rt:a": "Both tell you what each passenger felt during the trip",
          "option:rtg-2026:m10:aula-05:rt:b": "Both tell you whether the ride was enjoyable",
          "option:rtg-2026:m10:aula-05:rt:c": "Both change when you adjust the display brightness",
          "option:rtg-2026:m10:aula-05:rt:d": "Both describe what the machine did"
        },
        "feedback": {
          "correct": "Yes. The dashboard reports engine use, and CTDIvol reports CT scanner output. Neither measures the person.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m10:aula-06": {
      "hook": "Finish the sentence: each part of the series should match the others and the...",
      "guided": {
        "prompt": "According to this lesson, what does a technically consistent series need to match?",
        "options": {
          "option:rtg-2026:m10:aula-06:rg:a": "The exam order and the required protocol",
          "option:rtg-2026:m10:aula-06:rg:b": "The best-looking series ever made at the site",
          "option:rtg-2026:m10:aula-06:rg:c": "The lowest CTDIvol ever recorded",
          "option:rtg-2026:m10:aula-06:rg:d": "The reviewer's preferred window setting"
        },
        "feedback": {
          "correct": "Right. The identification, region, range, orientation, and records should all line up with the order and protocol.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A package arrives with the right label, but the packing slip lists four items and the box has three. You don't know why. What does this have in common with checking a CT series?",
        "options": {
          "option:rtg-2026:m10:aula-06:rt:a": "In both cases, you can just complete the list yourself",
          "option:rtg-2026:m10:aula-06:rt:b": "In both cases, you report the mismatch to the person who can decide",
          "option:rtg-2026:m10:aula-06:rt:c": "In both cases, the correct label means you can skip the other checks",
          "option:rtg-2026:m10:aula-06:rt:d": "In both cases, it's best to send everything back and start over"
        },
        "feedback": {
          "correct": "Right. Whether it's a package or a scan, you check what was expected against what you received and report any difference.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
