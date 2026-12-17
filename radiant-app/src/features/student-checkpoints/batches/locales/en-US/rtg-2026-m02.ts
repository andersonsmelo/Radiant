// Gerado por scripts/content/build-rtg-batches.mjs a partir de content-manifest/rtg-2026/aulas.
// Não edite à mão: mude a aula-fonte e rode o gerador.
import type { RtgUnitLocaleOverlay } from '../../rtgLocaleOverlay';

export const RTG_2026_M02_EN_US: RtgUnitLocaleOverlay = {
  "batchId": "batch:rtg-2026:m02",
  "unitId": "unit:rtg-2026:m02",
  "contentVersion": "rtg-2026-m02-v1",
  "locale": "en-US",
  "materialSha256": "5ab7fde127d792e3f093753b9cf1cb25fd5d668e0b9e5f6be9f46c02d9529a62",
  "presentation": {
    "title": "Body Orientation and Imaging Language",
    "description": "Learn to use anatomical position, laterality, side markers, body planes, cavities, and regions so you can orient an unfamiliar image on your own.",
    "unitTitle": "Body Orientation and Imaging Language",
    "reward": {
      "title": "Unit complete",
      "description": "You completed the unit Body Orientation and Imaging Language."
    }
  },
  "activities": {
    "activity:rtg-2026:m02:aula-01": {
      "step:rtg-2026:m02:aula-01:abertura": {
        "kind": "presentation",
        "title": "Anatomical Position and Front and Back Views",
        "body": "By the end, you'll know where each side of the body appears on the screen when viewed from the front or back.",
        "dialogue": {
          "setting": "Teaching lab with an anatomy manikin",
          "lines": [
            {
              "text": "Lia, I raised the manikin's right hand, but it's on my left. Whose right are we talking about?"
            },
            {
              "text": "Good question. First, is the manikin facing you or facing away?"
            },
            {
              "text": "Let's figure out whose right it is and what changes when you look from the other side."
            }
          ]
        }
      },
      "step:rtg-2026:m02:aula-01:conceito": {
        "kind": "presentation",
        "title": "Whose right?",
        "body": "Anatomy uses a standard reference called anatomical position: standing upright, facing forward, with the arms at the sides and the palms facing forward. These terms still apply when the person is lying down. Right and left always belong to the body you're describing. Start by checking the view. From the front, the person's right appears on your left. From behind, you face the same direction as the person, so your sides line up.",
        "keyPoints": [
          "Use anatomical position as the reference in any posture.",
          "Right and left belong to the body you're describing.",
          "From the front, the sides are reversed from yours. From behind, they line up."
        ]
      },
      "interaction:rtg-2026:m02:aula-01:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Think back to M01. In the simulation, how do you verify the patient's identity before you do anything else?",
        "help": "Where should the identifiers come from: the person, the paperwork, or the room?",
        "feedback": {
          "correct": "You asked the person to state their identifiers and checked them against the record. That verifies identity before care begins.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Think back to M01. In the simulation, how do you verify the patient's identity before you do anything else?",
        "options": {
          "option:rtg-2026:m02:aula-01:i1:a": {
            "label": "Check the bed number on the unit map.",
            "explanation": "A bed number tells you where someone is. Ask them to state their identifiers and compare them with the record."
          },
          "option:rtg-2026:m02:aula-01:i1:b": {
            "label": "Ask for full name and birth date. Check the record.",
            "explanation": "You asked the person to state their identifiers and checked them against the record. That verifies identity before care begins."
          },
          "option:rtg-2026:m02:aula-01:i1:c": {
            "label": "Ask whether he's Mr. Jorge and listen for a yes.",
            "explanation": "Giving him a name first makes it easy to agree by mistake. Ask him to tell you his name."
          },
          "option:rtg-2026:m02:aula-01:i1:d": {
            "label": "Read the name on the label above the stretcher.",
            "explanation": "The label may be in the wrong place. Check it against what the person tells you."
          }
        }
      },
      "interaction:rtg-2026:m02:aula-01:i2": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Duda faces you and raises her right hand. Decide whether each statement about the view is true before you check.",
        "help": "Picture shaking someone's right hand while they face you. Which way do you reach?",
        "feedback": {
          "correct": "You used the view to orient yourself. Your sides reverse when you're face-to-face and line up when you look from behind. The hand is hers; the field of view is yours.",
          "incorrect": "Check the view again. From the front, the person's right is on your left. From behind, the sides line up. Handedness makes no difference."
        },
        "prompt": "Duda faces you and raises her right hand. Decide whether each statement about the view is true before you check.",
        "statements": {
          "statement:rtg-2026:m02:aula-01:i2:1": {
            "text": "When Duda faces you, her right hand appears on your left.",
            "explanation": "Yes. Facing each other reverses sides from the viewer's perspective, so her right is on your left."
          },
          "statement:rtg-2026:m02:aula-01:i2:2": {
            "text": "When Duda faces you, her right hand appears on your right, just as it does on your own body.",
            "explanation": "Your sides only line up when you face the same direction, as in a view from behind. When you face each other, they're reversed."
          },
          "statement:rtg-2026:m02:aula-01:i2:3": {
            "text": "When Duda faces away, her sides line up with yours.",
            "explanation": "Yes. When you look from behind, you both face the same way and your sides line up."
          },
          "statement:rtg-2026:m02:aula-01:i2:4": {
            "text": "The side her hand appears on depends on whether you're right- or left-handed.",
            "explanation": "Your writing hand makes no difference. Use Duda's side and the direction she's facing."
          }
        }
      },
      "interaction:rtg-2026:m02:aula-01:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Use the word bank to complete the sentence about the body's sides.",
        "help": "Start with the sides of the body itself. Then think about how each view shows them.",
        "feedback": {
          "correct": "Right and left belong to the body you're describing. The view determines where each side appears on the screen. The body's side stays the same.",
          "incorrect": "Read it again: use the sides of the body you're describing, in any posture. Moving the viewer leaves the body's sides in place."
        },
        "prompt": "Use the word bank to complete the sentence about the body's sides.",
        "segments": [
          "Right and left belong to the body being ",
          ". They belong to that body regardless of who is ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m02:aula-01:i3:4": "drawing",
          "token:rtg-2026:m02:aula-01:i3:1": "described",
          "token:rtg-2026:m02:aula-01:i3:5": "sleeping",
          "token:rtg-2026:m02:aula-01:i3:2": "looking",
          "token:rtg-2026:m02:aula-01:i3:3": "lying down"
        }
      },
      "interaction:rtg-2026:m02:aula-01:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the steps for finding a side of the body on screen in order.",
        "help": "For each card, ask yourself what you need to know first.",
        "feedback": {
          "correct": "Start with the view. It determines where each side of the body appears to the viewer.",
          "incorrect": "Go back to the first step. You need to know the view before you can match the body to the screen. Answer last."
        },
        "prompt": "Put the steps for finding a side of the body on screen in order.",
        "items": {
          "item:rtg-2026:m02:aula-01:i4:2": "Find the indicated side on the person's body",
          "item:rtg-2026:m02:aula-01:i4:1": "Read the view named in the diagram",
          "item:rtg-2026:m02:aula-01:i4:3": "Locate that side on the left or right of the screen",
          "item:rtg-2026:m02:aula-01:i4:4": "Name the body's side and the view in your answer"
        }
      },
      "interaction:rtg-2026:m02:aula-01:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: On which side of your field of view is Mr. Jorge's right knee?",
        "help": "His sides stay the same whether he's standing or lying down. Picture tipping the head of the table up until he stands. Would he face you or face away?",
        "feedback": {
          "correct": "When you look from the feet toward the head of someone lying faceup, their sides are reversed from yours, just as when they face you.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "On which side of your field of view is Mr. Jorge's right knee?",
        "context": "Mr. Jorge is a simulated patient lying faceup on the lab table. You're standing at his feet, looking toward his head. Caio says, “Put the support next to his right knee.”",
        "options": {
          "option:rtg-2026:m02:aula-01:i5:a": {
            "label": "On your left, as in a view from the front.",
            "explanation": "When you look from the feet toward the head of someone lying faceup, their sides are reversed from yours, just as when they face you."
          },
          "option:rtg-2026:m02:aula-01:i5:b": {
            "label": "On your right, because he's lying down.",
            "explanation": "Lying down leaves his right and left where they were. Check where you're standing and which way he's facing."
          },
          "option:rtg-2026:m02:aula-01:i5:c": {
            "label": "On your right, as in a view from behind.",
            "explanation": "Your sides would line up if he faced away from you. Here he's lying faceup. Check your view again."
          },
          "option:rtg-2026:m02:aula-01:i5:d": {
            "label": "You can't tell with the patient lying down.",
            "explanation": "The terms still apply when the patient is lying down. Use anatomical position as your reference and the stated viewpoint to locate his knee."
          }
        }
      },
      "step:rtg-2026:m02:aula-01:fecho": {
        "kind": "presentation",
        "title": "Same body, different view on screen",
        "body": "You can now use the stated view to find where each side of the body appears. The body's sides stay the same even when their positions on the screen change.",
        "dialogue": {
          "lines": [
            {
              "text": "If you get turned around, start with the question “Whose right?”"
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m02:aula-02": {
      "step:rtg-2026:m02:aula-02:abertura": {
        "kind": "presentation",
        "title": "Laterality and Side Markers",
        "body": "By the end of this lesson, you'll be able to check whether a side marker matches the patient's side in the stated view.",
        "dialogue": {
          "setting": "Simulated control room",
          "lines": [
            {
              "text": "See the R in the corner of this practice image? That's the first thing I check."
            },
            {
              "text": "R for right. But the patient's right or the right side of the screen?"
            },
            {
              "text": "Hold on to that question. We'll use it to check the marker."
            }
          ]
        }
      },
      "step:rtg-2026:m02:aula-02:conceito": {
        "kind": "presentation",
        "title": "Read the marker from the patient's side",
        "body": "A side marker identifies which side of the body the image shows. R stands for right and L for left. Images from other countries can use local conventions. A radiopaque marker goes in the field before exposure. A digital annotation is added afterward. Use the view to locate the patient's side on the screen. If the marker is missing or doesn't match the order, describe the discrepancy and tell the team. Leave the image as it is during this exercise.",
        "keyPoints": [
          "R indicates the right side of the body; L, the left.",
          "Use the view to find the patient's side before you check the marker.",
          "If a marker is missing or inconsistent, pause, explain what you see, and ask for help."
        ]
      },
      "interaction:rtg-2026:m02:aula-02:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Review the previous lesson. In a diagram from the front, on which side of the screen does the person's right hand appear?",
        "help": "Think back to shaking hands with someone who is facing you.",
        "feedback": {
          "correct": "From the front, the person's right appears on the viewer's left. That's the basis for checking markers.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Review the previous lesson. In a diagram from the front, on which side of the screen does the person's right hand appear?",
        "options": {
          "option:rtg-2026:m02:aula-02:i1:a": {
            "label": "On the right of the screen.",
            "explanation": "That's where it would appear in a view from behind. From the front, the sides are reversed. Check the view again."
          },
          "option:rtg-2026:m02:aula-02:i1:b": {
            "label": "On the left of the screen.",
            "explanation": "From the front, the person's right appears on the viewer's left. That's the basis for checking markers."
          },
          "option:rtg-2026:m02:aula-02:i1:c": {
            "label": "In the upper half of the screen.",
            "explanation": "The top and bottom do not say anything about right and left. Double-check the frontal view."
          },
          "option:rtg-2026:m02:aula-02:i1:d": {
            "label": "On any side, depending on the zoom.",
            "explanation": "The zoom changes the size, not the side. The relationship comes from the stated view."
          }
        }
      },
      "interaction:rtg-2026:m02:aula-02:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort the four marker examples by the side of the body they identify.",
        "help": "Check the letter on each example. Does it refer to the right or left side of the body?",
        "feedback": {
          "correct": "R identifies the right side of the body. L identifies the left. Both lead markers and digital annotations name the patient's side.",
          "incorrect": "R stands for right and L stands for left. A lead marker and a digital annotation with the same letter both identify the same side."
        },
        "prompt": "Sort the four marker examples by the side of the body they identify.",
        "categories": {
          "group:rtg-2026:m02:aula-02:i2:a": "Right side",
          "group:rtg-2026:m02:aula-02:i2:b": "Left side"
        },
        "items": {
          "item:rtg-2026:m02:aula-02:i2:4": "Digital marker L",
          "item:rtg-2026:m02:aula-02:i2:3": "Digital marker R",
          "item:rtg-2026:m02:aula-02:i2:1": "Lead marker R",
          "item:rtg-2026:m02:aula-02:i2:2": "Lead marker L"
        }
      },
      "interaction:rtg-2026:m02:aula-02:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Two diagrams show the same person from the front. In diagram A, the R is on the left of the screen. In diagram B, the R is on the right of the screen. Which one places the R on the right side of the body?",
        "help": "Find the person's right first, and then look for the R.",
        "feedback": {
          "correct": "From the front, the person's right is on the left of the screen, which is where diagram A has the R.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Two diagrams show the same person from the front. In diagram A, the R is on the left of the screen. In diagram B, the R is on the right of the screen. Which one places the R on the right side of the body?",
        "options": {
          "option:rtg-2026:m02:aula-02:i3:a": {
            "label": "Diagram B.",
            "explanation": "In B, the R is on the right of the screen. From the front, that's where the left side of the body appears. Find the person's right first."
          },
          "option:rtg-2026:m02:aula-02:i3:b": {
            "label": "Both diagrams.",
            "explanation": "In the same view, the right side of the body only appears in one place on the screen. Double-check which one it is."
          },
          "option:rtg-2026:m02:aula-02:i3:c": {
            "label": "Neither diagram.",
            "explanation": "One of them is consistent. Think again: from the front, where is the person's right?"
          },
          "option:rtg-2026:m02:aula-02:i3:d": {
            "label": "Diagram A.",
            "explanation": "From the front, the person's right is on the left of the screen, which is where diagram A has the R."
          }
        }
      },
      "interaction:rtg-2026:m02:aula-02:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: What should you do about the mismatch?",
        "help": "Does a busy lab change the order or the marker?",
        "feedback": {
          "correct": "You reported the mismatch and asked for help. A mislabeled side can lead to a wrong-side error. The team decides what to do next.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "What should you do about the mismatch?",
        "context": "In the simulation, the order says “left wrist.” The practice image shows a wrist with an R marker. The lab is backed up, and Duda suggests changing the letter on the screen to save time.",
        "options": {
          "option:rtg-2026:m02:aula-02:i4:a": {
            "label": "Change the R to L on the screen and keep the line moving.",
            "explanation": "Changing the letter hides the discrepancy and alters the information in the image. In this exercise, you don't fix it on your own."
          },
          "option:rtg-2026:m02:aula-02:i4:b": {
            "label": "Pause, describe the discrepancy, and call Prof. Lia.",
            "explanation": "You reported the mismatch and asked for help. A mislabeled side can lead to a wrong-side error. The team decides what to do next."
          },
          "option:rtg-2026:m02:aula-02:i4:c": {
            "label": "Proceed, because the two wrists look alike.",
            "explanation": "Proceeding sends an image with a questionable side down the workflow. Think again: the order and the marker don't match."
          },
          "option:rtg-2026:m02:aula-02:i4:d": {
            "label": "Erase the marker and leave the image without a letter.",
            "explanation": "Without a marker, no one can check the side afterward. What does the team need to know?"
          }
        }
      },
      "interaction:rtg-2026:m02:aula-02:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Mr. Jorge is lying on his back. You look from his feet, and the L marker is on the right of the screen. Decide whether each statement is true.",
        "help": "Before you look at the letter, say where the body's left is from this viewing position.",
        "feedback": {
          "correct": "You checked the marker against the body side and the viewing position, not the screen side.",
          "incorrect": "A marker identifies a side in any posture. When you look from the feet of someone lying faceup, their sides are reversed from yours."
        },
        "prompt": "Mr. Jorge is lying on his back. You look from his feet, and the L marker is on the right of the screen. Decide whether each statement is true.",
        "statements": {
          "statement:rtg-2026:m02:aula-02:i5:1": {
            "text": "To verify the L, use the side of the screen, not the side of the patient's body.",
            "explanation": "Wrong: the marker identifies the patient's body side. Use the view and the body side, not the screen side."
          },
          "statement:rtg-2026:m02:aula-02:i5:2": {
            "text": "Viewed from his feet, his left appears on the right of the screen, so the L is consistent.",
            "explanation": "Yes. From the feet of someone lying faceup, the sides are reversed from yours. His left appears on the right of the screen."
          },
          "statement:rtg-2026:m02:aula-02:i5:3": {
            "text": "The radiopaque marker is annotated on the image after the exposure.",
            "explanation": "Wrong: the radiopaque marker is a physical marker placed in the field before the exposure; the digital annotation is added afterward, on the image."
          },
          "statement:rtg-2026:m02:aula-02:i5:4": {
            "text": "When the patient lies down, the body no longer has a right or left side, and the marker loses its meaning.",
            "explanation": "Wrong: the marker still identifies a side of the body in any posture. Check the view."
          }
        }
      },
      "step:rtg-2026:m02:aula-02:fecho": {
        "kind": "presentation",
        "title": "Report a marker mismatch",
        "body": "Now you can link the marker to the body side in the stated view and recognize when it's missing or doesn't match. In that case, you describe the problem and report it to the team, without altering the image.",
        "dialogue": {
          "lines": [
            {
              "text": "Small letter, big check. It's worth the ten seconds."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m02:aula-03": {
      "step:rtg-2026:m02:aula-03:abertura": {
        "kind": "presentation",
        "title": "Body Planes and Slices",
        "body": "By the end of the lesson, you'll be able to name the plane of a slice and say which parts of the body it separates.",
        "dialogue": {
          "setting": "Teaching lab with a dissectible torso model",
          "lines": [
            {
              "text": "Imagine a loaf of bread. It can be sliced in three different ways, and each slice shows something different."
            },
            {
              "text": "In the body too? I always mix up coronal with sagittal."
            },
            {
              "text": "Forget the names for a second. Ask yourself which two parts the plane separates."
            }
          ]
        }
      },
      "step:rtg-2026:m02:aula-03:conceito": {
        "kind": "presentation",
        "title": "What each plane separates",
        "body": "A plane is an imaginary flat surface through the body. A sagittal plane runs vertically and separates right from left. At the midline, it's the midsagittal plane. A coronal, or frontal, plane is also vertical and separates anterior from posterior. A transverse, or axial, plane runs horizontally and separates superior from inferior. A slice shows a flat section through one of these planes. CT shows virtual slices. Knowing the plane helps you tell which parts of the body you're seeing.",
        "keyPoints": [
          "Sagittal: right and left.",
          "Coronal or frontal: front and back.",
          "Transverse or axial: upper and lower."
        ]
      },
      "interaction:rtg-2026:m02:aula-03:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Think back to the start of the unit. In anatomical position, which direction do the palms face?",
        "help": "Think about the reference posture used for all terms: where is the entire body facing?",
        "feedback": {
          "correct": "In anatomical position, the person stands upright, faces forward, and turns their palms forward.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Think back to the start of the unit. In anatomical position, which direction do the palms face?",
        "options": {
          "option:rtg-2026:m02:aula-03:i1:a": {
            "label": "Backward.",
            "explanation": "In the standard position, the whole body faces forward, including the palms."
          },
          "option:rtg-2026:m02:aula-03:i1:b": {
            "label": "Toward the thighs.",
            "explanation": "That's a relaxed everyday posture. Think about the hand position in the standard reference posture."
          },
          "option:rtg-2026:m02:aula-03:i1:c": {
            "label": "Forward.",
            "explanation": "In anatomical position, the person stands upright, faces forward, and turns their palms forward."
          },
          "option:rtg-2026:m02:aula-03:i1:d": {
            "label": "Upward.",
            "explanation": "The arms rest at the sides in anatomical position. Check which way the palms face."
          }
        }
      },
      "interaction:rtg-2026:m02:aula-03:i2": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Decide whether each statement about body planes is true. Then check the model.",
        "help": "Imagine a sheet of paper standing up, entering through the nose and exiting through the back of the neck.",
        "feedback": {
          "correct": "Sagittal planes separate right from left, with the midsagittal plane at the midline. The coronal plane separates front from back, and the transverse plane separates top from bottom.",
          "incorrect": "Come back to Prof. Lia's question: Which parts does the plane separate? A sagittal and a coronal plane both run vertically, so look for what lies on either side."
        },
        "prompt": "Decide whether each statement about body planes is true. Then check the model.",
        "statements": {
          "statement:rtg-2026:m02:aula-03:i2:1": {
            "text": "The midsagittal plane runs through the midline.",
            "explanation": "Yes. The midsagittal plane is vertical and divides the body at the midline into right and left halves."
          },
          "statement:rtg-2026:m02:aula-03:i2:2": {
            "text": "The coronal, or frontal, plane is the one that separates the upper part of the body from the lower part.",
            "explanation": "Incorrect: the coronal plane is vertical and separates anterior from posterior. The transverse plane separates top from bottom."
          },
          "statement:rtg-2026:m02:aula-03:i2:3": {
            "text": "The transverse plane is horizontal and separates top from bottom.",
            "explanation": "Correct: the transverse, or axial, plane is horizontal and separates the upper part from the lower part."
          },
          "statement:rtg-2026:m02:aula-03:i2:4": {
            "text": "A sagittal plane is vertical and separates the right side from the left.",
            "explanation": "Correct: the sagittal plane is vertical and divides the body into right and left sides."
          }
        }
      },
      "interaction:rtg-2026:m02:aula-03:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Classify each plane by the pair of body parts it separates.",
        "help": "Two planes are vertical and one is horizontal. Start with the horizontal.",
        "feedback": {
          "correct": "The sagittal and midsagittal planes separate left from right. Coronal and frontal are two names for the plane that separates anterior from posterior. Transverse and axial both separate superior from inferior.",
          "incorrect": "Double-check: for each plane, ask what lies on either side of it. The two vertical planes are the easiest to mix up."
        },
        "prompt": "Classify each plane by the pair of body parts it separates.",
        "categories": {
          "group:rtg-2026:m02:aula-03:i3:a": "Right and left",
          "group:rtg-2026:m02:aula-03:i3:b": "Anterior and posterior",
          "group:rtg-2026:m02:aula-03:i3:c": "Superior and inferior"
        },
        "items": {
          "item:rtg-2026:m02:aula-03:i3:2": "Coronal plane",
          "item:rtg-2026:m02:aula-03:i3:3": "Transverse plane",
          "item:rtg-2026:m02:aula-03:i3:6": "Axial plane",
          "item:rtg-2026:m02:aula-03:i3:5": "Frontal plane",
          "item:rtg-2026:m02:aula-03:i3:4": "Midsagittal plane",
          "item:rtg-2026:m02:aula-03:i3:1": "Sagittal plane"
        }
      },
      "interaction:rtg-2026:m02:aula-03:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: An upright body model is shown in transverse slices from superior to inferior. Put the regions the slices pass through in order.",
        "help": "Start with the region closest to the top of the head and work your way down.",
        "feedback": {
          "correct": "Transverse slices form a stack from top to bottom. Each slice lies inferior to the one before it.",
          "incorrect": "Think about the direction of the stack. Superior is toward the head. Inferior is toward the feet."
        },
        "prompt": "An upright body model is shown in transverse slices from superior to inferior. Put the regions the slices pass through in order.",
        "items": {
          "item:rtg-2026:m02:aula-03:i4:4": "Abdomen",
          "item:rtg-2026:m02:aula-03:i4:3": "Thorax",
          "item:rtg-2026:m02:aula-03:i4:1": "Head",
          "item:rtg-2026:m02:aula-03:i4:5": "Pelvis",
          "item:rtg-2026:m02:aula-03:i4:2": "Neck"
        }
      },
      "interaction:rtg-2026:m02:aula-03:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which plane does this slice follow?",
        "help": "Which parts are missing from the slice? Look for the two parts it separates.",
        "feedback": {
          "correct": "The slice leaves out everything above and below that level. The transverse plane separates superior from inferior.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which plane does this slice follow?",
        "context": "Caio shows you a slice of the torso model without naming the plane. It shows structures on both sides of the body and at both the front and back. Every structure is at the same level of the chest.",
        "options": {
          "option:rtg-2026:m02:aula-03:i5:a": {
            "label": "In the transverse plane (axial).",
            "explanation": "The slice leaves out everything above and below that level. The transverse plane separates superior from inferior."
          },
          "option:rtg-2026:m02:aula-03:i5:b": {
            "label": "In the sagittal plane.",
            "explanation": "A sagittal slice would show upper and lower structures. It would not put the right and left sides next to each other. Check what the slice leaves out."
          },
          "option:rtg-2026:m02:aula-03:i5:c": {
            "label": "In the coronal plane (frontal).",
            "explanation": "A coronal slice would show upper and lower structures. It would not show the front and back together. Think about the height of the slice."
          },
          "option:rtg-2026:m02:aula-03:i5:d": {
            "label": "In the midsagittal plane.",
            "explanation": "The midsagittal plane runs down the midline, with right and left on opposite sides. Check which structures the slice shows together."
          }
        }
      },
      "step:rtg-2026:m02:aula-03:fecho": {
        "kind": "presentation",
        "title": "Name the plane by what it separates",
        "body": "Look at what a slice separates to name its plane: sagittal, coronal, or transverse. You can use the same reasoning with body models and medical images.",
        "dialogue": {
          "lines": [
            {
              "text": "Ask what the plane separates before you try to name it."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m02:aula-04": {
      "step:rtg-2026:m02:aula-04:abertura": {
        "kind": "presentation",
        "title": "Organs and Body Systems",
        "body": "Learn to locate an organ by its cavity, its body system, and its position relative to a nearby structure.",
        "dialogue": {
          "setting": "Study room with an open anatomy atlas",
          "lines": [
            {
              "text": "I learned that the heart is in the middle of the chest. The middle of what, exactly?"
            },
            {
              "text": "In the imaging room, we describe its cavity, its body system, and the structures nearby."
            },
            {
              "text": "Three questions, then. Where is it, what does it work with, and what's next to it?"
            }
          ]
        }
      },
      "step:rtg-2026:m02:aula-04:conceito": {
        "kind": "presentation",
        "title": "An organ's location and role",
        "body": "An organ contains two or more tissues. A body system is a group of organs that work together. The heart is part of the cardiovascular system, the lungs are part of the respiratory system, and the kidneys are part of the urinary system. The cranial cavity holds the brain. The thoracic cavity holds the heart and lungs. The diaphragm separates it from the abdominopelvic cavity, which contains most digestive organs. Use directional terms for nearby structures: superior and inferior, anterior and posterior, and medial and lateral. Medial means closer to the midline. Lateral means farther away. The lungs are lateral to the heart.",
        "keyPoints": [
          "A body system is a group of organs that work together.",
          "The diaphragm separates the thoracic and abdominopelvic cavities.",
          "Use pairs of directional terms to describe how nearby structures relate."
        ]
      },
      "interaction:rtg-2026:m02:aula-04:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Think back to the lesson on planes. Which horizontal plane separates superior from inferior?",
        "help": "Only one of these planes is horizontal.",
        "feedback": {
          "correct": "The transverse, or axial, plane is horizontal. It helps you describe what lies above and below a structure.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Think back to the lesson on planes. Which horizontal plane separates superior from inferior?",
        "options": {
          "option:rtg-2026:m02:aula-04:i1:a": {
            "label": "The sagittal plane.",
            "explanation": "The sagittal plane is vertical and separates right from left. Which plane runs horizontally?"
          },
          "option:rtg-2026:m02:aula-04:i1:b": {
            "label": "The coronal (frontal) plane.",
            "explanation": "The coronal plane runs vertically and separates front from back. Look for the horizontal plane."
          },
          "option:rtg-2026:m02:aula-04:i1:c": {
            "label": "The transverse (axial) plane.",
            "explanation": "The transverse, or axial, plane is horizontal. It helps you describe what lies above and below a structure."
          },
          "option:rtg-2026:m02:aula-04:i1:d": {
            "label": "The midsagittal plane.",
            "explanation": "The midsagittal plane is the vertical sagittal plane that runs through the midline."
          }
        }
      },
      "interaction:rtg-2026:m02:aula-04:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Use the word bank to match each organ to its body system.",
        "help": "Think about each organ's function: circulation, breathing, making urine, or digestion.",
        "feedback": {
          "correct": "Each organ works with others in a system. The heart is part of the cardiovascular system, and the kidneys are part of the urinary system.",
          "incorrect": "Think about the main job of each organ and which group of organs does that work together."
        },
        "prompt": "Use the word bank to match each organ to its body system.",
        "segments": [
          "The heart works in the ",
          ", and the kidneys work in the ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m02:aula-04:i2:4": "digestive system",
          "token:rtg-2026:m02:aula-04:i2:5": "nervous system",
          "token:rtg-2026:m02:aula-04:i2:3": "respiratory system",
          "token:rtg-2026:m02:aula-04:i2:2": "urinary system",
          "token:rtg-2026:m02:aula-04:i2:1": "cardiovascular system"
        }
      },
      "interaction:rtg-2026:m02:aula-04:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: In anatomical position, order these structures from most superior to most inferior.",
        "help": "Locate the diaphragm first. Then place the organs above or below it.",
        "feedback": {
          "correct": "You moved down from the cranial cavity to the thoracic cavity, then across the diaphragm into the abdominopelvic cavity.",
          "incorrect": "Use the diaphragm as a dividing line. Thoracic structures are above it, and abdominopelvic structures are below it."
        },
        "prompt": "In anatomical position, order these structures from most superior to most inferior.",
        "items": {
          "item:rtg-2026:m02:aula-04:i3:4": "Stomach",
          "item:rtg-2026:m02:aula-04:i3:3": "Diaphragm",
          "item:rtg-2026:m02:aula-04:i3:2": "Lungs",
          "item:rtg-2026:m02:aula-04:i3:1": "Brain",
          "item:rtg-2026:m02:aula-04:i3:5": "Rectum"
        }
      },
      "interaction:rtg-2026:m02:aula-04:i4": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: Decide whether each statement about the heart's position is true.",
        "help": "Use the distance from the body's midline to distinguish medial from lateral.",
        "feedback": {
          "correct": "Medial means closer to the midline, and lateral means farther away. The heart lies between the lungs.",
          "incorrect": "Medial means closer to the midline. Lateral means farther away. The heart and lungs lie in the thoracic cavity above the diaphragm."
        },
        "prompt": "Decide whether each statement about the heart's position is true.",
        "statements": {
          "statement:rtg-2026:m02:aula-04:i4:1": {
            "text": "The heart is lateral to the lungs, farther from the midline.",
            "explanation": "Lateral means farther from the midline. The heart is in the middle of the chest."
          },
          "statement:rtg-2026:m02:aula-04:i4:2": {
            "text": "The heart is medial to the lungs, closer to the midline.",
            "explanation": "Yes. The heart lies between the lungs and closer to the midline, so it is medial to them."
          },
          "statement:rtg-2026:m02:aula-04:i4:3": {
            "text": "The lungs are lateral to the heart, in the thoracic cavity.",
            "explanation": "Yes. The lungs sit on either side of the heart, farther from the midline."
          },
          "statement:rtg-2026:m02:aula-04:i4:4": {
            "text": "The heart is inferior to the diaphragm, in the abdominopelvic cavity.",
            "explanation": "The diaphragm forms the floor of the thoracic cavity. The heart is above it."
          }
        }
      },
      "interaction:rtg-2026:m02:aula-04:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: Which structure fits the full description?",
        "help": "Each choice must match all three clues: cavity, position, and system.",
        "feedback": {
          "correct": "The kidneys lie in the abdominal part of the abdominopelvic cavity, below the diaphragm. They are part of the urinary system.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which structure fits the full description?",
        "context": "In the simulation, Caio describes an organ without naming it. “It's in the abdominopelvic cavity below the diaphragm, and it's part of the urinary system.” Find the structure in the atlas that fits all three clues.",
        "options": {
          "option:rtg-2026:m02:aula-04:i5:a": {
            "label": "The stomach.",
            "explanation": "The cavity and position fit, but the stomach belongs to the digestive system. Check that third clue."
          },
          "option:rtg-2026:m02:aula-04:i5:b": {
            "label": "The kidneys.",
            "explanation": "The kidneys lie in the abdominal part of the abdominopelvic cavity, below the diaphragm. They are part of the urinary system."
          },
          "option:rtg-2026:m02:aula-04:i5:c": {
            "label": "The lungs.",
            "explanation": "The lungs are part of the respiratory system and lie in the thoracic cavity, above the diaphragm."
          },
          "option:rtg-2026:m02:aula-04:i5:d": {
            "label": "The heart.",
            "explanation": "The heart belongs to the cardiovascular system and lies above the diaphragm. Go through the three clues one at a time."
          }
        }
      },
      "step:rtg-2026:m02:aula-04:fecho": {
        "kind": "presentation",
        "title": "Three clues to an organ's location",
        "body": "You can now locate a structure by its cavity and body system. Use directional terms to describe where it lies relative to a nearby structure.",
        "dialogue": {
          "lines": [
            {
              "text": "Keep those three questions handy. Where is it, what does it work with, and what's next to it?"
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m02:aula-05": {
      "step:rtg-2026:m02:aula-05:abertura": {
        "kind": "presentation",
        "title": "From Anatomy to the Imaging Order",
        "body": "Read the name of a region on a practice order and identify the specific body segment and side it describes.",
        "dialogue": {
          "setting": "Simulation lab reception",
          "lines": [
            {
              "text": "The paper says “right lower leg,” but it hurts up here in my thigh.",
              "name": "Ms. Marta"
            },
            {
              "text": "Let's pause and look at the order. In anatomy, the lower leg and the thigh are separate areas."
            },
            {
              "text": "Let's check exactly which part of the body each term on the order describes."
            }
          ]
        }
      },
      "step:rtg-2026:m02:aula-05:conceito": {
        "kind": "presentation",
        "title": "What the order means anatomically",
        "body": "In everyday speech, arm and leg often mean the whole limb. Anatomy uses specific names. The arm runs from shoulder to elbow. The forearm runs from elbow to wrist, followed by the wrist and hand. The thigh runs from hip to knee. The lower leg runs from knee to ankle, followed by the ankle and foot. Proximal means nearer the trunk, and distal means farther away. Two lines through the navel divide the abdomen into four quadrants. Use the patient's side. If the order and the patient's account differ, pause and tell the team.",
        "keyPoints": [
          "The arm, forearm, thigh, and lower leg are distinct segments.",
          "Proximal: closer to the trunk. Distal: farther away.",
          "If the patient's account differs from the order, pause and ask the team for help."
        ]
      },
      "interaction:rtg-2026:m02:aula-05:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Which pair of terms describes structures higher or lower in the body?",
        "help": "Think about the pair you used to order brain, lungs, and stomach.",
        "feedback": {
          "correct": "Superior means toward the head and inferior means toward the feet. This lesson adds another pair for the extremities.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Which pair of terms describes structures higher or lower in the body?",
        "options": {
          "option:rtg-2026:m02:aula-05:i1:a": {
            "label": "Superior and inferior.",
            "explanation": "Superior means toward the head and inferior means toward the feet. This lesson adds another pair for the extremities."
          },
          "option:rtg-2026:m02:aula-05:i1:b": {
            "label": "Medial and lateral.",
            "explanation": "This pair measures the distance to the midline of the body. Look for the pair that describes higher and lower."
          },
          "option:rtg-2026:m02:aula-05:i1:c": {
            "label": "Anterior and posterior.",
            "explanation": "This pair separates front and back. Double-check which pair refers to height."
          },
          "option:rtg-2026:m02:aula-05:i1:d": {
            "label": "Superficial and deep.",
            "explanation": "This pair refers to the distance to the surface of the body, not height."
          }
        }
      },
      "interaction:rtg-2026:m02:aula-05:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Order the parts of the upper extremity from most proximal to most distal.",
        "help": "Start with the segment that attaches to the trunk and end at the tip of the limb.",
        "feedback": {
          "correct": "Proximal means closer to the trunk. From arm to hand, each segment is farther from the trunk than the one before it.",
          "incorrect": "Proximal means closer to the trunk. Start with the segment next to the shoulder."
        },
        "prompt": "Order the parts of the upper extremity from most proximal to most distal.",
        "items": {
          "item:rtg-2026:m02:aula-05:i2:4": "Hand",
          "item:rtg-2026:m02:aula-05:i2:3": "Wrist",
          "item:rtg-2026:m02:aula-05:i2:1": "Arm",
          "item:rtg-2026:m02:aula-05:i2:2": "Forearm"
        }
      },
      "interaction:rtg-2026:m02:aula-05:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Use the word bank to identify the landmarks that bound each segment on the order.",
        "help": "Each limb has one segment above and one below the middle joint: elbow or knee.",
        "feedback": {
          "correct": "Each term refers to a single segment. The arm runs from shoulder to elbow, and the lower leg runs from knee to ankle.",
          "incorrect": "Check where one segment ends and the next begins. The elbow divides the arm and forearm. The knee divides the thigh and lower leg."
        },
        "prompt": "Use the word bank to identify the landmarks that bound each segment on the order.",
        "segments": [
          "The arm runs from the shoulder to the ",
          ", and the lower leg runs from the knee to the ",
          "."
        ],
        "tokens": {
          "token:rtg-2026:m02:aula-05:i3:1": "elbow",
          "token:rtg-2026:m02:aula-05:i3:3": "wrist",
          "token:rtg-2026:m02:aula-05:i3:5": "forearm",
          "token:rtg-2026:m02:aula-05:i3:2": "ankle",
          "token:rtg-2026:m02:aula-05:i3:4": "hip"
        }
      },
      "interaction:rtg-2026:m02:aula-05:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: How should you handle the mismatch?",
        "help": "The order names one segment, and the patient points to another. Who can clarify the discrepancy?",
        "feedback": {
          "correct": "You pointed out that the order and the patient's account describe different segments and told the team. The team decides which region to image.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How should you handle the mismatch?",
        "context": "In the simulation, Ms. Marta's order says “right lower leg.” She points to her right thigh and says that's where it hurts. You've verified her identity. Duda says, “Isn't that all just the leg?” and suggests going ahead.",
        "options": {
          "option:rtg-2026:m02:aula-05:i4:a": {
            "label": "I go ahead with the lower leg as ordered.",
            "explanation": "Proceeding leaves the mismatch unresolved. Does the order match where Ms. Marta says it hurts?"
          },
          "option:rtg-2026:m02:aula-05:i4:b": {
            "label": "I switch to the thigh, where she feels the pain.",
            "explanation": "Switching regions means deciding the exam on your own. In this exercise, the discrepancy goes to the team."
          },
          "option:rtg-2026:m02:aula-05:i4:c": {
            "label": "I image both regions to cover everything.",
            "explanation": "Imaging the extra region adds something the order doesn't request. Think about who can make that decision."
          },
          "option:rtg-2026:m02:aula-05:i4:d": {
            "label": "I stop, describe the difference, and call the team.",
            "explanation": "You pointed out that the order and the patient's account describe different segments and told the team. The team decides which region to image."
          }
        }
      },
      "interaction:rtg-2026:m02:aula-05:i5": {
        "kind": "interaction",
        "accessibilityLabel": "True or false: A script mentions the right upper quadrant of the abdomen, and the simulated patient is standing, facing you. Evaluate each statement.",
        "help": "Solve in two steps: first above or below the umbilicus, then the patient's side.",
        "feedback": {
          "correct": "You combined the two clues: superior is above the line through the umbilicus, and the side is the patient's side, which appears on your left from the front.",
          "incorrect": "Review the two clues, height and side: the quadrant side is the patient's side, and from the front, the patient's sides are reversed from yours."
        },
        "prompt": "A script mentions the right upper quadrant of the abdomen, and the simulated patient is standing, facing you. Evaluate each statement.",
        "statements": {
          "statement:rtg-2026:m02:aula-05:i5:1": {
            "text": "When the patient faces you, the patient's right side appears on your right.",
            "explanation": "Wrong: when the patient faces you, the sides are reversed, and the patient's right appears on your left."
          },
          "statement:rtg-2026:m02:aula-05:i5:2": {
            "text": "The right upper quadrant is above the line through the umbilicus.",
            "explanation": "Correct: the abdomen is divided by two lines that cross at the umbilicus, and superior is the part above."
          },
          "statement:rtg-2026:m02:aula-05:i5:3": {
            "text": "If the patient faces you, the right upper quadrant is above the umbilicus, on your left.",
            "explanation": "Correct: above the umbilicus in the upper quadrant, and on your left because when the patient faces you, their right side is reversed from yours."
          },
          "statement:rtg-2026:m02:aula-05:i5:4": {
            "text": "The quadrant side is the patient's side, not the viewer's.",
            "explanation": "Correct: the side is always the patient's side, and that is why the view must be verified."
          }
        }
      },
      "step:rtg-2026:m02:aula-05:fecho": {
        "kind": "presentation",
        "title": "From the order to the right body region",
        "body": "You can now match a region on a practice order to the correct segment and body side. Pause and tell the team when the order and the patient's account differ.",
        "dialogue": {
          "lines": [
            {
              "text": "Lower leg, thigh, arm, forearm. Those little differences matter when you read an order."
            }
          ]
        }
      }
    },
    "activity:rtg-2026:m02:aula-06": {
      "step:rtg-2026:m02:aula-06:abertura": {
        "kind": "presentation",
        "title": "Orienting an Unfamiliar Image",
        "body": "Use the view, plane, and markers to orient an image you haven't seen before.",
        "dialogue": {
          "setting": "Simulated control room at the end of practice",
          "lines": [
            {
              "text": "Last one today. You haven't seen this image, and nobody's telling you what it is."
            },
            {
              "text": "No hints at all? Where do I start?"
            },
            {
              "text": "Start with the questions you've been using in this unit. Which ones are they?"
            }
          ]
        }
      },
      "step:rtg-2026:m02:aula-06:conceito": {
        "kind": "presentation",
        "title": "Three questions for any image",
        "body": "Start with your viewpoint. From the front, the patient's right appears on the left of the screen. From behind, the sides line up. Next, decide whether you're looking at the body or a slice. An axial CT slice is usually displayed as though you're looking from the feet toward the head of a patient lying faceup. Their right appears on the left of the screen. Then read the markers. R and L mean right and left. A and P mean anterior and posterior. If anything conflicts with another clue or the order, pause, describe the discrepancy, and ask for help.",
        "keyPoints": [
          "View, plane, and marker, in this order.",
          "On a typical axial CT slice, the patient's right appears on the left of the screen.",
          "If the clues conflict, pause and ask for help."
        ]
      },
      "interaction:rtg-2026:m02:aula-06:i1": {
        "kind": "interaction",
        "accessibilityLabel": "Multiple choice: Think back to the last lesson. What is the anatomical name for the segment between the shoulder and elbow?",
        "help": "In anatomy, the everyday name applies to only one segment.",
        "feedback": {
          "correct": "The arm is only the segment between the shoulder and the elbow. Naming the correct region is part of orienting an image.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "Think back to the last lesson. What is the anatomical name for the segment between the shoulder and elbow?",
        "options": {
          "option:rtg-2026:m02:aula-06:i1:a": {
            "label": "Forearm.",
            "explanation": "The forearm is between the elbow and the wrist. Double-check the segment connected to the shoulder."
          },
          "option:rtg-2026:m02:aula-06:i1:b": {
            "label": "Arm.",
            "explanation": "The arm is only the segment between the shoulder and the elbow. Naming the correct region is part of orienting an image."
          },
          "option:rtg-2026:m02:aula-06:i1:c": {
            "label": "Upper extremity.",
            "explanation": "The upper extremity includes the whole limb, from the arm to the hand. This question asks about one part."
          },
          "option:rtg-2026:m02:aula-06:i1:d": {
            "label": "Wrist.",
            "explanation": "The wrist is between the forearm and the hand, much more distal."
          }
        }
      },
      "interaction:rtg-2026:m02:aula-06:i2": {
        "kind": "interaction",
        "accessibilityLabel": "Ordering: Put the questions for orienting an unfamiliar image in order.",
        "help": "The last question depends on all the others.",
        "feedback": {
          "correct": "Start with the view, then check the plane and marker. Finally, compare what you see with the order. Each answer helps you reach the next one.",
          "incorrect": "Start with your viewpoint. It gives you a reference for the plane and marker."
        },
        "prompt": "Put the questions for orienting an unfamiliar image in order.",
        "items": {
          "item:rtg-2026:m02:aula-06:i2:2": "Is it a view of the body or a slice? Which plane?",
          "item:rtg-2026:m02:aula-06:i2:3": "What do the markers indicate?",
          "item:rtg-2026:m02:aula-06:i2:1": "Where am I looking from?",
          "item:rtg-2026:m02:aula-06:i2:4": "Do the clues agree with the practice order?"
        }
      },
      "interaction:rtg-2026:m02:aula-06:i3": {
        "kind": "interaction",
        "accessibilityLabel": "Categorize: Sort the orientation letters by what they tell you about the image.",
        "help": "Two letters come from right and left. The other two, from anterior and posterior.",
        "feedback": {
          "correct": "R and L identify the patient's right and left. A and P identify the front and back.",
          "incorrect": "Double-check: two letters indicate the patient's sides, and two indicate front or back."
        },
        "prompt": "Sort the orientation letters by what they tell you about the image.",
        "categories": {
          "group:rtg-2026:m02:aula-06:i3:a": "Patient's right or left",
          "group:rtg-2026:m02:aula-06:i3:b": "Patient's front or back"
        },
        "items": {
          "item:rtg-2026:m02:aula-06:i3:1": "Letter R",
          "item:rtg-2026:m02:aula-06:i3:2": "Letter A",
          "item:rtg-2026:m02:aula-06:i3:4": "Letter P",
          "item:rtg-2026:m02:aula-06:i3:3": "Letter L"
        }
      },
      "interaction:rtg-2026:m02:aula-06:i4": {
        "kind": "interaction",
        "accessibilityLabel": "Case decision: How should you handle these conflicting clues?",
        "help": "First work out which side of the patient the text describes and which side the arrow indicates.",
        "feedback": {
          "correct": "The text and the arrow point to different sides of the patient. You stopped, reported the mismatch, and left the decision to the team.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        },
        "prompt": "How should you handle these conflicting clues?",
        "context": "A practice axial CT slice shows R on the left edge of the screen as usual. The exercise says a structure is on the patient's left, but its arrow points near the R on the left edge. Caio stepped out for a minute.",
        "options": {
          "option:rtg-2026:m02:aula-06:i4:a": {
            "label": "I move the arrow to the other side of the screen and continue.",
            "explanation": "Moving the arrow would change the exercise on your own. You don't yet know whether the arrow or the text is wrong."
          },
          "option:rtg-2026:m02:aula-06:i4:b": {
            "label": "I conclude that the R is swapped and continue.",
            "explanation": "Assuming the marker is wrong means picking a side without confirmation. Revisit: who resolves the discrepancy?"
          },
          "option:rtg-2026:m02:aula-06:i4:c": {
            "label": "I ignore the text and go with the arrow.",
            "explanation": "Picking one clue doesn't resolve the conflict between them. Double-check what the team needs to know."
          },
          "option:rtg-2026:m02:aula-06:i4:d": {
            "label": "I stop and describe the discrepancy to the team.",
            "explanation": "The text and the arrow point to different sides of the patient. You stopped, reported the mismatch, and left the decision to the team."
          }
        }
      },
      "interaction:rtg-2026:m02:aula-06:i5": {
        "kind": "interaction",
        "accessibilityLabel": "Fill in the blank: Use the word bank to complete the sentence that finds the patient's side from the L marker and the edge of the screen.",
        "help": "A marker on an edge also tells you what is on the opposite edge.",
        "feedback": {
          "correct": "L marks the patient's left. The opposite edge shows the patient's right.",
          "incorrect": "Double-check what the L says: it marks the left side of the patient. The structure on the opposite edge is on the other side of the body."
        },
        "prompt": "Use the word bank to complete the sentence that finds the patient's side from the L marker and the edge of the screen.",
        "segments": [
          "The L is on the right edge of the screen, so the structure on the left edge is on the ",
          " side of the patient."
        ],
        "tokens": {
          "token:rtg-2026:m02:aula-06:i5:3": "anterior",
          "token:rtg-2026:m02:aula-06:i5:2": "left",
          "token:rtg-2026:m02:aula-06:i5:4": "posterior",
          "token:rtg-2026:m02:aula-06:i5:1": "right"
        }
      },
      "step:rtg-2026:m02:aula-06:fecho": {
        "kind": "presentation",
        "title": "Orient the Image Before Reading It",
        "body": "Now you can take an unfamiliar image and orient it with three questions: view, plane, and marker. When the answers don't match, you describe the discrepancy and ask for help.",
        "dialogue": {
          "lines": [
            {
              "text": "You've got a set of questions to use on the next image you see."
            }
          ]
        }
      }
    }
  },
  "checkpoint": {
    "checkpoint-item:rtg-2026:m02:aula-01:c1": {
      "prompt": "A diagram shows a person from the front. On which side of the screen is the person's left?",
      "options": {
        "option:rtg-2026:m02:aula-01:c1:a": "On the left of the screen.",
        "option:rtg-2026:m02:aula-01:c1:b": "In the middle of the screen.",
        "option:rtg-2026:m02:aula-01:c1:c": "On the right of the screen.",
        "option:rtg-2026:m02:aula-01:c1:d": "It depends on the size of the drawing."
      },
      "feedback": {
        "correct": "From the front, the sides are reversed: the person's left appears on the viewer's right.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m02:aula-01:c2": {
      "prompt": "Another diagram shows the person from behind. On which side of the screen is the person's left?",
      "options": {
        "option:rtg-2026:m02:aula-01:c2:a": "On the right of the screen.",
        "option:rtg-2026:m02:aula-01:c2:b": "In the middle of the screen.",
        "option:rtg-2026:m02:aula-01:c2:c": "On the left of the screen.",
        "option:rtg-2026:m02:aula-01:c2:d": "You can't tell from the view."
      },
      "feedback": {
        "correct": "From behind, the person and the viewer face the same way, so the person's left appears on the left of the screen.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m02:aula-02:c1": {
      "prompt": "A diagram shows a person from the front, with an L marker on the right of the screen. Does the marker match the body side it identifies?",
      "options": {
        "option:rtg-2026:m02:aula-02:c1:a": "Yes: the left side of the body is there.",
        "option:rtg-2026:m02:aula-02:c1:b": "No: the L should be on the left of the screen.",
        "option:rtg-2026:m02:aula-02:c1:c": "No: only an R marker can be used.",
        "option:rtg-2026:m02:aula-02:c1:d": "Yes: the screen defines the body side."
      },
      "feedback": {
        "correct": "From the front, the left side of the body appears on the right of the screen, where the L is.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m02:aula-02:c2": {
      "prompt": "In the simulation, a practice image arrives without any side marker. What should you do in this situation?",
      "options": {
        "option:rtg-2026:m02:aula-02:c2:a": "Add a letter that seems correct.",
        "option:rtg-2026:m02:aula-02:c2:b": "Describe what's missing and alert the team.",
        "option:rtg-2026:m02:aula-02:c2:c": "Determine the side based on the position of an organ.",
        "option:rtg-2026:m02:aula-02:c2:d": "Proceed, because the image looks good."
      },
      "feedback": {
        "correct": "You documented what was missing and reported it to the decision-maker, without adding information on your own.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m02:aula-03:c1": {
      "prompt": "A slice of the model separates the front from the back of the body. Which plane makes this separation?",
      "options": {
        "option:rtg-2026:m02:aula-03:c1:a": "The sagittal plane.",
        "option:rtg-2026:m02:aula-03:c1:b": "The transverse plane.",
        "option:rtg-2026:m02:aula-03:c1:c": "The midsagittal plane.",
        "option:rtg-2026:m02:aula-03:c1:d": "The coronal plane."
      },
      "feedback": {
        "correct": "The coronal, or frontal, plane is the vertical plane that separates anterior from posterior.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m02:aula-03:c2": {
      "prompt": "A practice CT image shows an axial slice. Which parts of the body does that plane separate?",
      "options": {
        "option:rtg-2026:m02:aula-03:c2:a": "Right from left.",
        "option:rtg-2026:m02:aula-03:c2:b": "Superior from inferior.",
        "option:rtg-2026:m02:aula-03:c2:c": "Anterior from posterior.",
        "option:rtg-2026:m02:aula-03:c2:d": "Superficial from deep."
      },
      "feedback": {
        "correct": "Axial is another name for the transverse plane, which is horizontal and separates superior from inferior.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m02:aula-04:c1": {
      "prompt": "In the practice atlas, which structure separates the thoracic and abdominopelvic cavities?",
      "options": {
        "option:rtg-2026:m02:aula-04:c1:a": "The mediastinum.",
        "option:rtg-2026:m02:aula-04:c1:b": "The heart.",
        "option:rtg-2026:m02:aula-04:c1:c": "The stomach.",
        "option:rtg-2026:m02:aula-04:c1:d": "The diaphragm."
      },
      "feedback": {
        "correct": "The diaphragm forms the floor of the thoracic cavity and separates it from the abdominopelvic cavity.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m02:aula-04:c2": {
      "prompt": "A practice diagram highlights the lungs. Which body system do they belong to?",
      "options": {
        "option:rtg-2026:m02:aula-04:c2:a": "The respiratory system.",
        "option:rtg-2026:m02:aula-04:c2:b": "The cardiovascular system.",
        "option:rtg-2026:m02:aula-04:c2:c": "The digestive system.",
        "option:rtg-2026:m02:aula-04:c2:d": "The urinary system."
      },
      "feedback": {
        "correct": "The lungs belong to the respiratory system along with the nasal cavity and trachea.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m02:aula-05:c1": {
      "prompt": "In a practice scenario, the area of interest is between the knee and ankle. What's the anatomical name for this segment?",
      "options": {
        "option:rtg-2026:m02:aula-05:c1:a": "Thigh.",
        "option:rtg-2026:m02:aula-05:c1:b": "Foot.",
        "option:rtg-2026:m02:aula-05:c1:c": "Lower extremity.",
        "option:rtg-2026:m02:aula-05:c1:d": "Lower leg."
      },
      "feedback": {
        "correct": "In anatomy, the lower leg runs from the knee to the ankle.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m02:aula-05:c2": {
      "prompt": "Where is the wrist in relation to the elbow?",
      "options": {
        "option:rtg-2026:m02:aula-05:c2:a": "Proximal.",
        "option:rtg-2026:m02:aula-05:c2:b": "Distal.",
        "option:rtg-2026:m02:aula-05:c2:c": "Medial.",
        "option:rtg-2026:m02:aula-05:c2:d": "Posterior."
      },
      "feedback": {
        "correct": "The wrist is farther from the trunk than the elbow, so it is distal to the elbow.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m02:aula-06:c1": {
      "prompt": "A new practice image shows a person from behind, with the R on the left of the screen. Does the marker match the view?",
      "options": {
        "option:rtg-2026:m02:aula-06:c1:a": "Yes: the R always stays on the left of the screen.",
        "option:rtg-2026:m02:aula-06:c1:b": "Yes: from the back, the sides reverse.",
        "option:rtg-2026:m02:aula-06:c1:c": "No: from the back, the right side stays on the right.",
        "option:rtg-2026:m02:aula-06:c1:d": "No: from the back, no marker is used."
      },
      "feedback": {
        "correct": "From behind, the body's sides match the screen's sides. An R on the left doesn't match that view.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    },
    "checkpoint-item:rtg-2026:m02:aula-06:c2": {
      "prompt": "A practice axial CT slice uses the usual display convention. Where should you picture yourself standing?",
      "options": {
        "option:rtg-2026:m02:aula-06:c2:a": "From the head, toward the feet.",
        "option:rtg-2026:m02:aula-06:c2:b": "From the right side of the table.",
        "option:rtg-2026:m02:aula-06:c2:c": "From the feet, toward the head.",
        "option:rtg-2026:m02:aula-06:c2:d": "From above, looking at their face."
      },
      "feedback": {
        "correct": "Picture yourself at the foot of the table. The patient's right appears on the left of the screen.",
        "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
      }
    }
  },
  "recovery": {
    "competency:rtg-2026:m02:aula-01": {
      "hook": "Finish this sentence: the person faces … so their right appears …",
      "guided": {
        "prompt": "A classmate says, “The body's right is always on the right of the screen.” The diagram shows a person from the front. What clears up the mistake?",
        "options": {
          "option:rtg-2026:m02:aula-01:rg:a": "The view determines where the side appears.",
          "option:rtg-2026:m02:aula-01:rg:b": "The viewer's right always determines the body's right.",
          "option:rtg-2026:m02:aula-01:rg:c": "The letter on the region determines the body's side.",
          "option:rtg-2026:m02:aula-01:rg:d": "The body's side changes with every view."
        },
        "feedback": {
          "correct": "Use the stated view to locate each side of the body on screen.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "A practice screen shows a person from behind, with an arrow on the right of the screen. Which side of the body does it point to?",
        "options": {
          "option:rtg-2026:m02:aula-01:rt:a": "The left side of the body.",
          "option:rtg-2026:m02:aula-01:rt:b": "It depends on who's looking at the screen.",
          "option:rtg-2026:m02:aula-01:rt:c": "You can't tell how the sides line up.",
          "option:rtg-2026:m02:aula-01:rt:d": "The right side of the body."
        },
        "feedback": {
          "correct": "From behind, the right of the screen matches the body's right.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m02:aula-02": {
      "hook": "Finish the sentence: R identifies the person's … side, not the … side of the screen.",
      "guided": {
        "prompt": "A person faces you. A classmate says the R marker is in the right place because it appears on the right of the screen. What should you check?",
        "options": {
          "option:rtg-2026:m02:aula-02:rg:a": "The screen side where the R appears.",
          "option:rtg-2026:m02:aula-02:rg:b": "The size of the R in relation to the drawing.",
          "option:rtg-2026:m02:aula-02:rg:c": "The usual position of an organ.",
          "option:rtg-2026:m02:aula-02:rg:d": "The person's side in the stated view."
        },
        "feedback": {
          "correct": "Use the view to see where the marker falls relative to the person's side.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In another simulation, the person is shown from behind and the R appears on the right of the screen. Is the marker consistent?",
        "options": {
          "option:rtg-2026:m02:aula-02:rt:a": "Yes. From behind, the sides line up.",
          "option:rtg-2026:m02:aula-02:rt:b": "No: the R always stays to the left.",
          "option:rtg-2026:m02:aula-02:rt:c": "No: from the back, it loses its meaning.",
          "option:rtg-2026:m02:aula-02:rt:d": "Yes: any position works for the R."
        },
        "feedback": {
          "correct": "From behind, the right side of the body appears on the right of the screen, where the R is.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m02:aula-03": {
      "hook": "Complete the sentence: the sagittal plane separates… from…, and the coronal plane separates… from…",
      "guided": {
        "prompt": "Duda calls a slice that separates the body's right and left sides a coronal slice. Which plane actually makes that separation?",
        "options": {
          "option:rtg-2026:m02:aula-03:rg:a": "The coronal plane.",
          "option:rtg-2026:m02:aula-03:rg:b": "The transverse plane.",
          "option:rtg-2026:m02:aula-03:rg:c": "The oblique plane.",
          "option:rtg-2026:m02:aula-03:rg:d": "The sagittal plane."
        },
        "feedback": {
          "correct": "The sagittal plane is the vertical plane that separates the right side from the left side.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In another exercise, a horizontal slice of an abdomen model separates what is above it from what is below. What is this plane called?",
        "options": {
          "option:rtg-2026:m02:aula-03:rt:a": "Sagittal or midsagittal.",
          "option:rtg-2026:m02:aula-03:rt:b": "Transverse or axial.",
          "option:rtg-2026:m02:aula-03:rt:c": "Coronal or frontal.",
          "option:rtg-2026:m02:aula-03:rt:d": "Anterior or posterior."
        },
        "feedback": {
          "correct": "The horizontal plane that separates superior from inferior is the transverse plane, also called axial.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m02:aula-04": {
      "hook": "Finish the sentence: the heart lies in the … cavity, and the stomach lies … the diaphragm.",
      "guided": {
        "prompt": "Duda says the stomach is in the thoracic cavity. Use the diaphragm as a reference. Where is the stomach?",
        "options": {
          "option:rtg-2026:m02:aula-04:rg:a": "Above the diaphragm with the heart and lungs.",
          "option:rtg-2026:m02:aula-04:rg:b": "Next to the diaphragm in the cranial cavity.",
          "option:rtg-2026:m02:aula-04:rg:c": "Below the diaphragm in the abdominopelvic cavity.",
          "option:rtg-2026:m02:aula-04:rg:d": "Inside the diaphragm between the lungs."
        },
        "feedback": {
          "correct": "The stomach is a digestive organ in the abdominopelvic cavity below the diaphragm.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "Another atlas highlights the brain. Which description matches it?",
        "options": {
          "option:rtg-2026:m02:aula-04:rt:a": "Thoracic cavity, nervous system.",
          "option:rtg-2026:m02:aula-04:rt:b": "Cranial cavity, skeletal system.",
          "option:rtg-2026:m02:aula-04:rt:c": "Cranial cavity, nervous system.",
          "option:rtg-2026:m02:aula-04:rt:d": "Vertebral cavity, muscular system."
        },
        "feedback": {
          "correct": "The brain lies in the cranial cavity and is part of the nervous system.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m02:aula-05": {
      "hook": "Finish the sentence: the lower leg runs from the … to the …, and the forearm runs from the … to the ….",
      "guided": {
        "prompt": "Mr. Jorge says he hurt his arm. He points between his elbow and wrist. What's the anatomical name for that area?",
        "options": {
          "option:rtg-2026:m02:aula-05:rg:a": "Arm.",
          "option:rtg-2026:m02:aula-05:rg:b": "Wrist joint.",
          "option:rtg-2026:m02:aula-05:rg:c": "Forearm.",
          "option:rtg-2026:m02:aula-05:rg:d": "Elbow."
        },
        "feedback": {
          "correct": "Between the elbow and the wrist is the forearm, even though in everyday talk it is called the arm.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In a diagram of the abdomen viewed from the front, an arrow marks the area below the navel, on the right of the screen. Which quadrant is this?",
        "options": {
          "option:rtg-2026:m02:aula-05:rt:a": "Left lower quadrant.",
          "option:rtg-2026:m02:aula-05:rt:b": "Right lower quadrant.",
          "option:rtg-2026:m02:aula-05:rt:c": "Left upper quadrant.",
          "option:rtg-2026:m02:aula-05:rt:d": "Right upper quadrant."
        },
        "feedback": {
          "correct": "The arrow is below the navel. From the front, the right side of the screen shows the patient's left.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    },
    "competency:rtg-2026:m02:aula-06": {
      "hook": "Complete the sentence: first I check the…, then the…, and finally the…",
      "guided": {
        "prompt": "Duda looks for the heart to work out the side of a new image. Which of the three questions should she start with?",
        "options": {
          "option:rtg-2026:m02:aula-06:rg:a": "Where she's looking from.",
          "option:rtg-2026:m02:aula-06:rg:b": "Where the organs usually sit.",
          "option:rtg-2026:m02:aula-06:rg:c": "How large the image looks on screen.",
          "option:rtg-2026:m02:aula-06:rg:d": "Which letter is larger."
        },
        "feedback": {
          "correct": "The viewing position gives you a reference for the plane and markers.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      },
      "transfer": {
        "prompt": "In another simulation, a diagram shows the patient lying on their back, as you would view them from the foot of the table, looking toward their head. The R appears on the right of the screen. Is the marker consistent?",
        "options": {
          "option:rtg-2026:m02:aula-06:rt:a": "Yes: lying down, the sides match.",
          "option:rtg-2026:m02:aula-06:rt:b": "Yes: the R applies to any edge.",
          "option:rtg-2026:m02:aula-06:rt:c": "No, a patient lying down has no right side.",
          "option:rtg-2026:m02:aula-06:rt:d": "No: from there, their right is on the left."
        },
        "feedback": {
          "correct": "Looking from the feet puts the patient's right on the left of the screen. An R on the right doesn't match.",
          "incorrect": "Not yet. Reread the question and compare each option with the lesson concept."
        }
      }
    }
  }
};
